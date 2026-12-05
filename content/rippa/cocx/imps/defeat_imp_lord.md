---
id: "defeat_imp_lord"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "kill_imp"}, {"label": "Leave", "goto": "@camp"}, {"label": "Sex", "goto": "sex_an_imp_lord", "if": "((player.lust >= 33))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1715"
todo: 0
---
[if ((monster.hp <= 0))]The greater imp falls to the ground panting and growling in anger.  He quickly submits however, the thoroughness of his defeat obvious.[else]The muscular imp groans in pained arousal, his loincloth being pushed to the side by his thick, powerful dick.  Grabbing the useless clothing, he rips it from his body, discarding it.  The imp's eyes lock on his cock as he becomes completely ignorant of your presence.  His now insatiable lust has completely clouded his judgment.  Wrapping both of his hands around his pulsing member he begins to masturbate furiously, attempting to relieve the pressure you've caused.[/if][if ((player.lust >= 33))][else]

You are not aroused enough to rape him.[/if]
