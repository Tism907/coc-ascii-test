---
id: "imp_victory"
npc: "imps"
image: null
gates: []
effects: ["goto add_kill_petrify_buttons"]
choices: [{"label": "(pc.isTaur() ? \"Centaur Rape\" : \"Male Rape\")", "goto": "@camp", "if": "(false) && (false) && !(cockThatFits(40) == -1)"}, {"label": "Use Condom", "goto": "rape_imp_with_dick", "if": "(false) && (false) && !(cockThatFits(40) == -1) && (false)"}, {"label": "Fuck & Piss", "goto": "piss_dom", "if": "(false) && (false) && (false)"}, {"label": "Group Vaginal", "goto": "centaur_girl_on_imps", "if": "(false) && (false) && (false)"}, {"label": "Female Rape", "goto": "rape_imp_with_pussy", "if": "(false) && (false) && !(false)"}, {"label": "NippleFuck", "goto": "noogais_nipple_rape", "if": "(false) && (false)"}, {"label": "B.Titfuck", "goto": "@camp", "if": "(false) && (false)"}, {"label": "Breastfeed", "goto": "are_imps_lactose_intolerant", "if": "(false)"}, {"label": "Oviposite", "goto": "put_bee_eggs_in_an_imp_you_monster", "if": "(false)"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:27"
todo: 12
---

You smile in satisfaction as the group of [monster name] collapses and begins masturbating feverishly.[if (false)]  Sadly you realize your own needs have not been met.  Of course you could always rape the poor thing...[else]

**You aren't horny enough to rape him.**[/if]
