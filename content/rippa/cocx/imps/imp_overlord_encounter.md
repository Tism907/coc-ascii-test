---
id: "imp_overlord_encounter"
npc: "imps"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1679"
todo: 0
---
A large corrupted imp crosses your path but he is no ordinary imp.  Glowing veins line his body.  He is clad in bee-chitin armor and he's wearing a shark-tooth necklace.  He is also wielding a scimitar in his right hand.  He must be an Imp Overlord!  He flashes a cruel smile your way.  No way around it, you ready your [weapon] for the fight.[do flag TIMES_ENCOUNTERED_IMP_OVERLORD += 1][do combat ImpOverlord][do goto @ext:camp.codex.unlockEntry]
