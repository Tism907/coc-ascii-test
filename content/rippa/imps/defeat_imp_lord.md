---
id: "defeat_imp_lord"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "flag.combat_result == 'victory'", "then": [{"op": "if", "cond": "false", "then": ["goto @camp"], "else": []}], "else": ["goto add_kill_petrify_buttons"]}]
choices: [{"label": "Leave", "goto": "@camp", "if": "(flag.combat_result == 'victory')"}, {"label": "FuckHisAss", "goto": "imp_lord_bum_plug", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && ((player.genital1.kind == 'cock' || player.genital2.kind == 'cock')) && (cockThatFits(40) >= 0)"}, {"label": "Get Blown", "goto": "get_blown_by_an_imp_lord", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && ((player.genital1.kind == 'cock' || player.genital2.kind == 'cock'))"}, {"label": "Fuck & Piss", "goto": "piss_dom", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && ((player.genital1.kind == 'cock' || player.genital2.kind == 'cock')) && (false)"}, {"label": "Ride Cock", "goto": "female_vag_rape", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && ((player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt'))"}, {"label": "Breastfeed", "goto": "feeder_breastfeed_rape", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && (false)"}, {"label": "B.Titfuck", "goto": "@camp", "if": "!(flag.combat_result == 'victory') && (flag.coc_sfw_mode <= 0) && (player.lust >= 33) && (false)"}, {"label": "Leave", "goto": "@camp", "if": "!(flag.combat_result == 'victory')"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:1567"
todo: 6
---

[if (flag.combat_result == 'victory')]The greater imp falls to the ground panting and growling in anger.  He quickly submits however, the thoroughness of his defeat obvious.  You walk towards the imp who gives one last defiant snarl before slipping into unconsciousness.[else]The muscular imp groans in pained arousal, his loincloth being pushed to the side by his thick, powerful dick.  Grabbing the useless clothing, he rips it from his body, discarding it.  The imp's eyes lock on his cock as he becomes completely ignorant of your presence.  His now insatiable lust has completely clouded his judgment.  Wrapping both of his hands around his pulsing member he begins to masturbate furiously, attempting to relieve the pressure you've caused.[if (flag.coc_sfw_mode <= 0)][if (player.lust >= 33)][else]

**You aren't horny enough to rape him.**[/if][/if][/if]
