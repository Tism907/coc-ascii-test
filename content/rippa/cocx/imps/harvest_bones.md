---
id: "harvest_bones"
npc: "imps"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2450"
todo: 2
---
You take your time to harvest material. You acquired [$ (todo("SceneLib.camp.campMake.maxDemonBonesStored()") - perkv('PrestigeJobNecromancer', 1))] bones![do fx addPerkValue("PrestigeJobNecromancer", 1, (todo("SceneLib.camp.campMake.maxDemonBonesStored()") - perkv('PrestigeJobNecromancer', 1)))][do goto @camp]
