/**
 * OPEN values. Each is a labeled placeholder so a later ruling is a one-line swap.
 * Not rulings.
 *
 * PH_IMP_CUM_LUST_MIN / MAX were removed (Arash 2026-11-24): beat-3 lust
 * is now impBumpLust(lib, cor) = Math.ceil(lib/10 + cor/10) + 10.
 *
 * * NOT FINAL: cum on PC gives no corruption for now.
 *
 * Feral grapple numbers marked PLACEHOLDER (v4) are not rulings.
 * Strafe target 20-40 and time limit 15-40s are Arash's v4 contest ranges.
 */

/** Steps (successful player moves) after beat 4 before the imp can bump again. OPEN. */
export const PH_IMP_BUMP_COOLDOWN_STEPS = 10;

/** Minutes advanced when taking a map exit (border walk or Actions → Leave). */
export const PH_EXIT_TRAVEL_MINUTES = 5;

/**
 * Prototype clock start. Arash ruling 2026-11-23: Day 1 18:00.
 * Matches Fenoxo first-camp hour (doEvent.as event 2000 sets hours=18).
 * Fenoxo displays days=0 at that point; this test still shows Day 1.
 */
export const PH_START_DAY = 1;
export const PH_START_HOUR = 18;
export const PH_START_MINUTE = 0;

/** Inclusive strafe-count target rolled at the start of each feral grapple. Arash 2026-11-26. */
export const PH_FERAL_STRAFE_MIN = 20;
export const PH_FERAL_STRAFE_MAX = 40;

/** Inclusive time-limit seconds rolled at the start of each feral grapple. Arash 2026-11-26. */
export const PH_FERAL_TIME_MIN_S = 15;
export const PH_FERAL_TIME_MAX_S = 40;

/** PLACEHOLDER: lust gained on each lust tick while grappled. */
export const PH_FERAL_GRAPPLE_LUST = 2;

/** PLACEHOLDER: fatigue gained on each lust tick while grappled. */
export const PH_FERAL_GRAPPLE_FATIGUE = 1;

/** PLACEHOLDER: real-time gap between lust ticks during a feral grapple, in ms. */
export const PH_FERAL_LUST_TICK_MS = 2500;

/**
 * PLACEHOLDER cadence for band lines during a feral grapple: fire after this
 * many completed strafes or this many ms since the last band line, whichever
 * comes first.
 */
export const PH_FERAL_BAND_EVERY_STRAFES = 4;
export const PH_FERAL_BAND_EVERY_MS = 4000;

/** PLACEHOLDER: real-time step interval for other wanderers during a grapple, in ms. */
export const PH_FERAL_WANDER_MS = 1000;

/** PLACEHOLDER: turns the feral is stunned after the player breaks free. */
export const PH_FERAL_STUN_TURNS = 2;

/** PLACEHOLDER: corruption gained on a feral grapple win (clamped 0..100). */
export const PH_FERAL_WIN_COR = 3;

/** PLACEHOLDER: lust is set to this after a feral win (clamped 0..lustMax). */
export const PH_FERAL_WIN_LUST_RESET = 15;

/** PLACEHOLDER: turns the feral is sated/stunned after a grapple win, then it wanders again. */
export const PH_FERAL_SATED_TURNS = 4;

/**
 * Battle subscene (v6). ALL of these are PLACEHOLDERS in standard CoC-ish
 * ranges, not rulings. Player HP / lust / fatigue come from the normal stats.
 */
export const PH_BATTLE_IMP_HP = 40;
export const PH_BATTLE_FERAL_HP = 50;
export const PH_BATTLE_ENEMY_LUST_MAX = 100;
export const PH_BATTLE_ENEMY_START_LUST = 10;
export const PH_BATTLE_ENEMY_FATIGUE_MAX = 100;
/** Enemy fatigue gained per enemy action. At max the enemy is winded: its damage is halved. */
export const PH_BATTLE_ENEMY_FATIGUE_PER_TURN = 4;
/** Flat damage reduction on player attacks (imp "armor"). */
export const PH_BATTLE_ENEMY_ARMOR = 2;

/** Player attack: hit chance %, damage = floor(str * MULT) + rand(0..RAND) - armor (min 1). */
export const PH_BATTLE_ATTACK_HIT_PCT = 85;
export const PH_BATTLE_ATTACK_STR_MULT = 0.8;
export const PH_BATTLE_ATTACK_RAND = 4;

/** Player tease: fatigue cost, hit chance %, lust dealt = BASE + ceil(lib/10) + rand(0..RAND). */
export const PH_BATTLE_TEASE_FATIGUE = 5;
export const PH_BATTLE_TEASE_HIT_PCT = 85;
export const PH_BATTLE_TEASE_BASE = 8;
export const PH_BATTLE_TEASE_RAND = 4;

/** Flee: chance % to get away. A failed flee costs your turn. */
export const PH_BATTLE_FLEE_PCT = 50;

/** Regular imp: chance % it uses a lust spell instead of a claw. Spell lust = impBumpLust(lib, cor). */
export const PH_BATTLE_IMP_SPELL_PCT = 50;
export const PH_BATTLE_IMP_HIT_PCT = 80;
export const PH_BATTLE_IMP_DMG_MIN = 3;
export const PH_BATTLE_IMP_DMG_MAX = 7;

/** Feral (CoCX FeralImps): claw hit chance. Grapple interrupt removed — normal combat only. */
export const PH_BATTLE_FERAL_HIT_PCT = 85;
export const PH_BATTLE_FERAL_DMG_MIN = 5;
export const PH_BATTLE_FERAL_DMG_MAX = 9;

/** Rewards on a win. */
export const PH_BATTLE_IMP_XP = 10;
export const PH_BATTLE_FERAL_XP = 15;
export const PH_BATTLE_GEMS_MIN = 1;
export const PH_BATTLE_GEMS_MAX = 5;

/** After a win, a feral is stunned this many turns; the regular imp gets the normal bump cooldown. */
export const PH_BATTLE_WIN_STUN_TURNS = 4;
/** After a flee, a feral is stunned this many turns. */
export const PH_BATTLE_FLEE_STUN_TURNS = 3;

/** After a loss, HP is raised to at least this fraction of max, and lust is capped. */
export const PH_BATTLE_LOSS_HP_FRAC = 0.25;
export const PH_BATTLE_LOSS_LUST_CAP = 75;

/** Chance (0–100) that sleep-until-dawn at camp opens imp_gangabanga_explosions. */
export const PH_CAMP_IMP_GANG_SLEEP_PCT = 20;
