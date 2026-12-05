---
id: "lose_to_an_imp_lord"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "flag.coc_sfw_mode > 0", "then": ["stat hp -= 9999", "goto @camp"], "else": [{"op": "if", "cond": "(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt') && (!(player.genital1.kind == 'cock' || player.genital2.kind == 'cock') || roll('ImpScene.as:1607#7', 2))", "then": ["goto imp_lord_rape_female"], "else": ["goto imp_lord_rape_male"]}]}]
choices: []
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:1607"
todo: 0
---

[if (flag.coc_sfw_mode > 0)]Taking a look at your defeated form, the [monster name] snarls, "*Useless,*" before kicking you in the head, knocking you out cold.[/if]
