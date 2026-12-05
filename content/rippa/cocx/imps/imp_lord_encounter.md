---
id: "imp_lord_encounter"
npc: "imps"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1649"
todo: 1
---
[if ((flag.IMP_LORD_MALEHERM_PROGRESS != 1))]A large corrupted imp crosses your path. He flashes a cruel smile your way.  No way around it, you ready your [weapon] for the fight.[do goto @ext:camp.codex.unlockEntry][do combat ImpLord][else]As you're minding your own business, you spot a large imp.  He is playing with himself, loincloth discarded next to him.  You could make out his cunt, as the result of your breastfeeding session.  However, you notice some difference.  He has a cock instead of clit, perhaps he has partially recovered.  Clearly, he's a maleherm now.  You blush as the imp finally reaches orgasm, his cum and femspunk splattering everywhere.[do stat lust += 20][do flag IMP_LORD_MALEHERM_PROGRESS = 10][do goto @ext:camp.codex.unlockEntry][/if]
