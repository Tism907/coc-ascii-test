---
id: "imp_pack_encounter2"
npc: "imps"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2254"
todo: 0
---
During your searching thou current location you suddenly hear sound of many wings flapping.  Turning around you notice a large group of feral imps flying toward you.  In no time their catch up to you and surrounds.  No way around it, you ready your [weapon] for the fight.[do flag FERAL_EXTRAS = 4][do combat FeralImps][do goto @ext:camp.codex.unlockEntry]
