---
id: "imp_rapes_you__vaginal"
npc: "imps"
image: "imp-loss-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1473"
todo: 0
---
You sink to the ground, too overcame by lust and desire to fight.  The imp smiles, a wicked look glinting in his eyes.  He drops his loincloth to reveal a hardening cock.  Your eyes bulge a bit as it grows... and grows... and grows!  That imp has a twelve-inch cock... and he's walking towards you.   Your [vag] practically juices itself in anticipation, and you find yourself spreading your [legs] in preparation.

He smiles and presses his cock against your [vag].  Your lust-driven mind is speechless, leaving you panting and moaning like a whore.[if ((vaginalCapacity() < monster_cockArea(0)))][if (isVirgin(0))]  He plunges in hard, breaking your hymen and stealing your virginity.  A look of surprise crosses his face, chased away by ecstasy.  If you had a rational bit left in your mind, you'd notice he looks... stronger somehow, but you're too horny to care.[do fx loseVirginity('cunt')][else]  He pushes against your tight little pussy, struggling to penetrate you.[/if]  His cock only sinks a few inches in, but he begins fucking you hard, each time claiming a bit more of your pussy for his demonic tool.  You feel a painful stretching as he gets half of it inside you, ruining your [vag] for most humans.  He fucks you like this for what seems like forever, never getting much further. [do fx cuntChange(monster_cockArea(0), true)][else]  He plunges in violently, ramming his [monster cockshort] in to the hilt, leaving you gasping in pain and surprise.  He leaves it there, giving you a second to get used to him, and then begins fucking you hard, slapping your ass every few thrusts to remind you who is in charge.[do fx cuntChange(12, true, true, false)][/if][if ((gender() == 3))]

The rough fucking becomes more and more pleasurable as time passes, until you cannot help but stroke your [cock] along with each plunge he takes in your [vag].  You feel yourself clench around him as your sexual organs release, erupting spurts of cum and milking the demon's cock like your life depended on it.[/if][if ((gender() == 2))]

The rough fucking becomes more and more pleasurable as time passes.  You moan loudly and lewdly with each thrust, hips squeezing around the demon-cock, relishing the feeling of fullness.  Before long you cannot help but cum all over him, [vag] locking around his cock like a vice, muscles rippling, milking him for his cum.[/if]  The imp's [monster cockshort] explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption.  You swoon, feeling it fill your womb and distend your belly as the imp's orgasm fills you with an unnatural quantity of corrupted semen.

With a sigh, he pulls his dick free, and you flop back on your back, cum surging out onto the ground from your well-fucked hole.  [if (hasVisiblePregnancy())]You wonder what this will do to whatever is growing in your womb...  [else][if (player.inHeat)]You find yourself hoping you're pregnant as you swiftly lose consciousness.[else][if (canGetPregnant())][if ((player.cor > 75))]With an appreciative moan, you bury your fingers in its slimy warmth, hoping you are pregnant with some fiendish offspring, and lose consciousness.[else]You hope you don't become pregnant, but promptly lose consciousness before you can contemplate the prospect any further.[/if][/if][/if][/if][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][do stat lib += 1][do stat sens += 1][do stat lust += 1][do stat cor += 1][do fx sexReward("cum", "Vaginal")][do goto @camp]
