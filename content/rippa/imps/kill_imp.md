---
id: "kill_imp"
npc: "imps"
image: null
gates: []
effects: ["flag coc_imps_killed += 1", {"op": "if", "cond": "player.cor < 25", "then": ["stat cor += -0.5"], "else": []}]
choices: [{"label": "Take Skull", "goto": "take_skull"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:2184"
todo: 0
---

You make a quick work of the imp before dragging the corpse away. That's one less foul creature prowling the realms.
