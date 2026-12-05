---
id: "centaur_on_imp_male"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Small", "goto": "c_oim_small", "if": "((cockThatFits(15) >= 0))"}, {"label": "Soft", "goto": "c_oim_low_cor", "if": "((player.cor <= (66 + player.corruptionTolerance)))"}, {"label": "Rough", "goto": "c_oim_hi_cor", "if": "((player.cor >= (66 - player.corruptionTolerance)))"}, {"label": "Tentacles", "goto": "c_oim_tenta", "if": "((countCocksWithType(\"TENTACLE\", 24, -(1), \"length\") > 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:312"
todo: 0
---
As your shadow falls over the imp, it looks between your [legs] with a hint of fear.
