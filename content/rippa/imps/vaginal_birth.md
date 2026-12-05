---
id: "vaginal_birth"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "flag.coc_status_birthed_imps", "then": [], "else": ["flag coc_status_birthed_imps = 1"]}, "stat lust = 0", "field coc_hoursSinceCum = 0", {"op": "if", "cond": "false", "then": ["field coc_butt += 1"], "else": [{"op": "if", "cond": "player.coc_hips < 10", "then": ["field coc_hips += 1"], "else": []}]}]
choices: []
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/pregnancies/PlayerImpPregnancy.as:104"
todo: 17
---

A sudden gush of fluids erupts from your vagina - your water just broke.  You grunt painfully as you feel wriggling and squirming inside your belly, muscle contractions forcing it downwards.  [if (player.cor < 50)]You rue the day you encountered that hateful imp.  [/if]The pain begins to subside as your delivery continues... replaced with a building sensation of pleasure.  Arousal spikes through you as the contractions intensify, and as you feel something pass you have a tiny orgasm.

Yet you feel more within you, and the contractions spike again, pushing you to orgasm as you pass something else.  It repeats, over and over, nearly a dozen times you birth and orgasm.  After an eternity of procreation and pleasure, you sense your ordeal is over and collapse, unconscious.[if (false)]

**Your cunt is painfully stretched from the ordeal, permanently enlarged.**[/if]

When you wake you find a large number of tiny imp tracks... and a spattering of cum on your clothes and body.  They must be born fully-formed.[if (false)]  Your breasts won't seem to stop dribbling milk, lactating more heavily than before.[/if][if (false)]  As you ponder the implications, **you realize your breasts have been slowly lactating**.  You wonder how much longer it will be before they stop.[/if][if (false)]  **Your breasts have grown to C-cups!**[/if][if (false)]  **Your breasts have grown to B-cups!**[/if][if (false)]

You notice your [butt] feeling larger and plumper after the ordeal.[else][if (player.coc_hips < 10)]

After the birth your [armor] fits a bit more snugly about your [hips].[/if][/if]
