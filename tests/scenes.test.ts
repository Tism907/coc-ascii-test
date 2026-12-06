import { describe, expect, it } from "vitest";
import { createGame } from "../src/game";
import { battleAction, startBattle } from "../src/battle";
import { evaluate, parseExpr, type ExprEnv } from "../src/scenes/expr";
import { library } from "../src/scenes/library";
import { chooseScene, openScene, runScene } from "../src/scenes/runner";
import { parseScene, type Effect } from "../src/scenes/scene";

function env(vars: Record<string, unknown> = {}): ExprEnv {
  return {
    unresolved: new Set(),
    get: (p) => vars[p.join(".")] as never,
    call: (n, a) => (n === "twice" ? Number(a[0]) * 2 : undefined),
  };
}

describe("expression language", () => {
  it("handles precedence, ternaries, strings and calls", () => {
    expect(evaluate("1 + 2 * 3", env())).toBe(7);
    expect(evaluate("(1 + 2) * 3", env())).toBe(9);
    expect(evaluate("a == 'cock' ? 1 : 0", env({ a: "cock" }))).toBe(1);
    expect(evaluate("!(x >= 3) && y || z", env({ x: 1, y: 0, z: "ok" }))).toBe("ok");
    expect(evaluate("twice(4) > 7", env())).toBe(true);
    expect(evaluate("-x + 1", env({ x: 2 }))).toBe(-1);
  });

  it("reports unknown names and helpers instead of throwing", () => {
    const e = env();
    expect(evaluate("ghost + mystery(1)", e)).toBe(0);
    expect([...e.unresolved]).toEqual(["ghost", "mystery()"]);
  });
});

describe("ripped scene library", () => {
  it("parses every ripped file with no errors", () => {
    expect(library.errors).toEqual([]);
    expect(library.scenes.size).toBe(105);
    for (const id of [
      "imp_victory", "imp_victory2", "imp_rapes_you", "kill_imp", "kill_feral_imp",
      "gobbo_rape_intro", "goblin_rapes_player",
      "item_use_incubid", "item_use_p_draft", "item_use_sucmilk", "item_use_p_s_mlk",
      "item_use_sdelite", "item_use_l_draft", "item_use_reducto", "item_use_ovielix",
    ]) {
      expect(library.scenes.has(id)).toBe(true);
    }
  });

  it("no choice points outside the library (no dangling gotos)", () => {
    const dangling: string[] = [];
    for (const s of library.scenes.values()) {
      for (const c of s.choices) {
        if (!c.goto.startsWith("@") && !library.scenes.has(c.goto)) dangling.push(`${s.id} -> ${c.goto}`);
      }
      if (s.next && !s.next.startsWith("@") && !library.scenes.has(s.next)) dangling.push(`${s.id} next ${s.next}`);
    }
    expect(dangling).toEqual([]);
  });

  it("every condition in every scene is valid syntax", () => {
    const conds: string[] = [];
    const walk = (effects: Effect[]) => {
      for (const e of effects) {
        if (typeof e !== "string") {
          conds.push(e.cond);
          walk(e.then);
          walk(e.else);
        }
      }
    };
    for (const s of library.scenes.values()) {
      conds.push(...s.gates);
      walk(s.effects);
      for (const c of s.choices) if (c.if) conds.push(c.if);
      for (const m of s.body.matchAll(/\[(?:else)?if \(/g)) {
        let depth = 0;
        let q: string | null = null;
        let i = m.index! + m[0].length - 1;
        const start = i;
        for (; i < s.body.length; i++) {
          const ch = s.body[i];
          if (q) {
            if (ch === "\\") i++;
            else if (ch === q) q = null;
            continue;
          }
          if (ch === '"' || ch === "'") q = ch;
          else if (ch === "(") depth++;
          else if (ch === ")" && --depth === 0) break;
        }
        conds.push(s.body.slice(start + 1, i));
      }
    }
    expect(conds.length).toBeGreaterThan(400);
    const bad = conds.filter((c) => {
      try {
        parseExpr(c);
        return false;
      } catch {
        return true;
      }
    });
    expect(bad).toEqual([]);
  });

  it("every scene runs against a fresh game without throwing", () => {
    for (const s of library.scenes.values()) {
      const { state, rng } = createGame({ seed: 5, openingLog: false });
      expect(() => runScene(state, rng, s)).not.toThrow();
    }
  });
});

describe("kill_feral_imp", () => {
  it("applies its effects, hides the perk text and gates Harvest", () => {
    const { state, rng } = createGame({ seed: 1, openingLog: false });
    state.stats.cor = 10;
    expect(openScene(state, rng, "kill_feral_imp")).toBe(true);
    const v = state.scene!;
    expect(v.text).toContain("You make a quick work of the feral imp");
    expect(v.text).not.toContain("Killing Intent");
    expect(v.choices.map((c) => c.label)).toEqual(["Leave", "Take Skull"]);
    expect(state.flags.IMPS_KILLED).toBe(1);
    expect(state.stats.cor).toBe(9.5);
    expect(v.todo).toBe(0);
    expect(v.unresolved).toEqual([]);
  });

  it("shows Harvest when the necromancer perk flag is set", () => {
    const { state, rng } = createGame({ seed: 1, openingLog: false });
    state.flags["perk.PrestigeJobNecromancer"] = true;
    openScene(state, rng, "kill_feral_imp");
    expect(state.scene!.choices.map((c) => c.label)).toContain("Harvest");
  });

  it("Leave returns to camp", () => {
    const { state, rng } = createGame({ seed: 1, openingLog: false });
    openScene(state, rng, "kill_feral_imp");
    chooseScene(state, rng, 0);
    expect(state.scene).toBeNull();
  });

  it("grants Killing Intent at 10 kills", () => {
    const { state, rng } = createGame({ seed: 1, openingLog: false });
    state.flags.IMPS_KILLED = 8; // this kill makes 9: no perk yet
    openScene(state, rng, "kill_feral_imp");
    expect(state.scene!.text).not.toContain("Killing Intent");
    expect(state.flags["perk.KillingIntent"]).toBeUndefined();
    openScene(state, rng, "kill_feral_imp");
    expect(state.scene!.text).toContain("Killing Intent");
    expect(state.flags["perk.KillingIntent"]).toBe(true);
  });

  it("battle win against a feral opens impVictory2, whose Kill Him leads here", () => {
    const { state, rng, clock } = createGame({ seed: 3, openingLog: false });
    const feral = {
      id: "test-feral",
      kind: "feral",
      voice: "third" as const,
      pos: { x: state.player.x + 1, y: state.player.y },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    state.imps.push(feral);
    expect(startBattle(state, feral)).toBe(true);
    for (let i = 0; i < 40 && state.battle; i++) {
      state.battle.enemyHp = 1;
      state.stats.hp = state.stats.hpMax;
      state.grapple = null;
      battleAction(state, rng, "attack", clock.now());
    }
    expect(state.scene?.id).toBe("imp_victory2");
    const kill = state.scene!.choices.findIndex((c) => c.label === "Kill Him");
    chooseScene(state, rng, kill);
    expect(state.scene?.id).toBe("kill_feral_imp");
  });
});

describe("CoCX imp flow", () => {
  function fightImp(seed: number, win: boolean) {
    const g = createGame({ seed, openingLog: false });
    const { state, rng, clock } = g;
    const imp = {
      id: "test-imp",
      kind: "imp",
      pos: { x: state.player.x + 1, y: state.player.y },
      stunBeatsLeft: 0,
      timesWon: 0,
    };
    state.imps.push(imp);
    expect(startBattle(state, imp)).toBe(true);
    for (let i = 0; i < 60 && state.battle; i++) {
      state.grapple = null;
      if (win) {
        state.battle.enemyHp = 1;
        state.stats.hp = state.stats.hpMax;
      } else {
        state.stats.hp = 1;
        state.battle.enemyHp = state.battle.enemyHpMax;
      }
      battleAction(state, rng, "attack", clock.now());
    }
    return g;
  }

  it("winning opens impVictory with lust-gated rape options", () => {
    const { state } = fightImp(4, true);
    expect(state.scene?.id).toBe("imp_victory");
    const labels = state.scene!.choices.map((c) => c.label);
    expect(labels).toContain("Kill Him");
    expect(labels).toContain("Leave");
    if (state.stats.lust <= 33) {
      expect(labels).not.toContain("Male Rape");
      expect(state.scene!.text).toContain("You aren't aroused enough to rape him.");
    }
  });

  it("with lust > 33 and the default cock, Male Rape shows and plays", () => {
    const { state, rng } = fightImp(4, true);
    state.stats.lust = 60;
    openScene(state, rng, "imp_victory");
    const i = state.scene!.choices.findIndex((c) => c.label === "Male Rape");
    expect(i).toBeGreaterThanOrEqual(0);
    chooseScene(state, rng, i);
    expect(state.scene?.id).toBe("rape_imp_with_dick");
    expect(state.scene!.text).toContain("insensible imp");
    expect(state.stats.lust).toBe(0);
  });

  it("HP or lust loss opens the imp position sim, not the ripped paragraph", () => {
    const { state } = fightImp(4, false);
    expect(state.scene).toBeNull();
    expect(state.lossSim?.position).toBe("prone");
    expect(state.lossSim?.driver).toBe("imp");
    expect(state.stats.lust).toBeGreaterThanOrEqual(state.stats.lustMax);
  });

  it("imp_rapes_you still plays when opened directly", () => {
    const { state, rng } = createGame({ seed: 4, openingLog: false });
    state.stats.lust = state.stats.lustMax;
    expect(openScene(state, rng, "imp_rapes_you")).toBe(true);
    expect(state.scene?.id).toBe("imp_rapes_you");
    const labels = state.scene!.choices.map((c) => c.label);
    expect(labels).toContain("Anal");
    expect(labels).toContain("SuckHim");
    expect(state.scene!.text).not.toContain("You fall, defeated by the imp!");

    const anal = labels.indexOf("Anal");
    chooseScene(state, rng, anal);
    expect(state.scene?.id).toBe("imp_rapes_you__ass_fuck");
    chooseScene(state, rng, state.scene!.choices.length - 1);
    expect(state.scene).toBeNull();
    expect(state.stats.lust).toBe(0);
  });

  it("imp_victory offers B.Titfuck when Lusty Maidens armor is equipped", () => {
    const { state, rng } = createGame({ seed: 2, openingLog: false });
    state.stats.lust = 60;
    state.body.fields.coc_armorName = "Lusty Maiden's armor";
    openScene(state, rng, "imp_victory");
    expect(state.scene!.choices.map((c) => c.label)).toContain("B.Titfuck");
    const i = state.scene!.choices.findIndex((c) => c.label === "B.Titfuck");
    chooseScene(state, rng, i);
    expect(state.scene?.id).toBe("lusty_maiden_paizuri");
    expect(state.scene!.todo).toBe(0);
  });

  it("imp rip TODO sum is zero", () => {
    let sum = 0;
    for (const s of library.scenes.values()) if (s.npc === "imps") sum += s.todo;
    expect(sum).toBe(0);
  });
});

describe("text tags", () => {
  const scene = (body: string) =>
    parseScene(`---\nid: "t"\nnpc: "feral_imps"\nimage: null\ngates: []\neffects: []\nchoices: []\nnext: null\nsource: "x"\ntodo: 0\n---\n${body}`);

  it("renders block, elseif, else, inline and expression tags", () => {
    const { state, rng } = createGame({ seed: 1, openingLog: false });
    state.stats.cor = 60;
    const v = runScene(
      state,
      rng,
      scene(
        "A[if (player.cor < 50)]pure[elseif (player.cor < 80)]tainted[else]lost[/if]B " +
          "[if (player.cor > 10) yes|no] [$ desc('cock', 0)] [monster] [winText]",
      ),
    )!;
    expect(v.text).toBe("AtaintedB yes 5.5-inch cock the feral imp [winText?]");
    expect(v.unresolved).toEqual(["[winText]"]);
    expect(v.choices).toEqual([{ label: "Back to camp", goto: "@camp" }]);
  });
});
