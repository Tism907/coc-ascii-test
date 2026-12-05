---
id: "defeat_imp_pack"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "M. Rape", "goto": "imp_pack_gets_raped_by_male", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 1)))"}, {"label": "F. Rape", "goto": "imp_pack_gets_raped_by_female", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 2)))"}, {"label": "M. Rape", "goto": "imp_pack_gets_raped_by_male", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 3)))"}, {"label": "F. Rape", "goto": "imp_pack_gets_raped_by_female", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 3)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2263"
todo: 0
---
[if ((monster.hp <= 0))]The last of the imps collapses into the pile of his defeated comrades.  You're not sure how you managed to win a lopsided fight, but it's a testament to your new-found prowess that you succeeded at all.[else]The last of the imps collapses, pulling its demon-prick free from the confines of its loincloth.  Surrounded by masturbating imps, you sigh as you realize how enslaved by their libidos the foul creatures are.[/if][if (((player.lust >= 33) && (gender() > 0)))]

Feeling a bit horny, you wonder if you should use them to sate your budding urges before moving on.  Do you rape them?[/if]
