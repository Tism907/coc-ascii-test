---
id: "kill_feral_imp"
npc: "feral_imps"
image: null
gates: []
effects: ["flag coc_imps_killed += 1", {"op": "if", "cond": "player.cor < 25", "then": ["stat cor += -0.5"], "else": []}]
choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Take Skull", "goto": "@camp"}, {"label": "Harvest", "goto": "@camp", "if": "(flag.coc_perk_prestige_job_necromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2427"
todo: 7
---

You make a quick work of the feral imp before dragging the corpse away. That's one less foul creature prowling the realms. [if (false)]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [/if]
