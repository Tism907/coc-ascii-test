---
id: "add_kill_petrify_buttons"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "kill_imp", "if": "(0 >= 0 && flag.combat_result == 'victory')"}, {"label": "Petrify Him", "goto": "petrify_imp", "if": "(false)"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:2071"
todo: 4
---


