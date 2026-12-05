---
id: "imp_warlord_feral_encounter"
npc: "imps"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1700"
todo: 0
---
A large corrupted feral imp crosses your path.  He is wearing armor, unlike most of the imps.  He is also wielding a sword in his right hand.  He flashes a cruel smile your way while flexing his massive muscles.  No way around it, you ready your [weapon] for the fight.[do flag TIMES_ENCOUNTERED_IMP_WARLORD += 1][do goto @ext:camp.codex.unlockEntry][do flag FERAL_EXTRAS = 3][do combat FeralImps]
