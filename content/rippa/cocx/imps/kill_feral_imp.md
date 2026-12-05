---
id: "kill_feral_imp"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Take Skull", "goto": "take_skull2"}, {"label": "Harvest", "goto": "harvest_bones", "if": "(perk.PrestigeJobNecromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2427"
todo: 0
---
[do flag IMPS_KILLED += 1]You make a quick work of the feral imp before dragging the corpse away. That's one less foul creature prowling the realms. [if (perk.Purifier)][do fx purifyDemonBonus()][/if][if (perk.QueenOfTheFairies)][do fx QueenOfTheForestDemonBonus()][/if][if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if]
