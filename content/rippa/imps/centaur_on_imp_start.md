---
id: "centaur_on_imp_start"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "cockThatFits(40) >= 0 && !(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt')", "then": ["goto centaur_on_imp_male"], "else": [{"op": "if", "cond": "(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt') && cockThatFits(40) < 0", "then": ["goto centaur_on_imp_female"], "else": []}]}]
choices: [{"label": "Male", "goto": "@camp", "if": "!(cockThatFits(40) >= 0 && !(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt')) && !((player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt') && cockThatFits(40) < 0)"}, {"label": "Female", "goto": "@camp", "if": "!(cockThatFits(40) >= 0 && !(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt')) && !((player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt') && cockThatFits(40) < 0)"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:267"
todo: 3
---

As the imp collapses in front of you, [if (false)]panting in exhaustion[else]masturbating furiously[/if], you advance toward the poor creature.  The demon's eyes run over your powerful equine muscles as you tower above it.  It is difficult to hide your smile as you look at the tiny creature's engorged cock and the perpetual lust filling its beady eyes.[if (player.cor < 50)]  You lick your lips slightly as you begin to approach the small figure.[else]You lick your lips obscenely as you approach the small figure.

[/if][if (cockThatFits(40) >= 0 && !(player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt'))][else][if ((player.genital1.kind == 'cunt' || player.genital2.kind == 'cunt') && cockThatFits(40) < 0)][else]Do you focus on your maleness or girl-parts?[/if][/if]
