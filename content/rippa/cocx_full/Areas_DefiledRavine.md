<<<PACK>>>
<<<SCENE>>>
---
id: "demon_soldier_scene.encounter_the_soldierz"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:15"
todo: 7
---
[if ((flag.DEMON_SOLDIERS_ENCOUNTERED < 1))]As you pick your way through the terrain a shadow passes overhead, looking up you spot a large flying shape silhouetted against the sun. At first you think it might be some sort of bird, but as the shape swoops closer you see that the wings are more like those of a bat, with a long, spaded tail trailing out behind. Uh-oh...

The Demon lands in front of you with an almost liquid grace. [monster He] folds [monster his] wings behind [monster his] back, and [monster his] tail whips back and forth as a truly malevolent grin splits the infernal creature's face.[if (!(todo("player.isAnyRaceCached(Races.DEMON, Races.IMP)")))]*"Well well, it looks like I've found some sport to liven up a dull patrol!"*[else]"*Hmm... you may look like one of us, but I can smell your soul from here; I shall enjoy fucking it out of you!"*[/if] The [$ todo("monster.demonTitle(0)")] purrs. 

The demon draws [monster his] wickedly serrated scimitar and adopts an aggressive combat stance. It's a fight! [do flag DEMON_SOLDIERS_ENCOUNTERED = 1][else]Another of Lethice's demonic soldiers swoops down out of the sky and attacks, announcing "*I'll enjoy turning you into a fuck-toy, mortal!"*

This time, the demon is [$ todo("monster.demonTitle(1)")] and [monster he] draws [monster his] scimitar. It's a fight! [do flag DEMON_SOLDIERS_ENCOUNTERED += 1][/if][do combat monster]

<<<SCENE>>>
---
id: "demon_soldier_scene.victory_over_soldier"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: [{"label": "Get Oral", "goto": "demon_soldier_scene.give_the_demon_good_facial", "if": "((player.lust >= 33))"}, {"label": "\"Kill \" + monster.mf(\"Him\", \"Her\")", "goto": "demon_soldier_scene.kill_the_soldier", "if": "(0)"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:34"
todo: 2
---
[if (0)]The [$ todo("monster.demonTitle()")] sprawls on ground before you, weakened and dazed, you're quite sure [monster he] couldn’t put up even the slightest resistance to anything you might want to do...[else]The [$ todo("monster.demonTitle()")] can take no more of your relentless sexual stimulation, and gasps as [monster he] drops to [monster his] knees, frantically masturbating with both of [monster his] hands *and* [monster his] tail. *"Unngh... Holy Mother of Fuck, Ahh... what manner of mortal **are** you?"*[/if][if ((player.lust >= 33))]

**What (if anything) do you want to do to the Demon Soldier, and with what part of your body?**[else]

**Unfortunately, you're not horny enough to consider sating your urges.**[/if]

<<<SCENE>>>
---
id: "demon_soldier_scene.give_the_demon_good_facial"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:59"
todo: 5
---
You approach the vanquished [$ todo("monster.demonTitle()")] [if ((player.cor < 40))]hesitantly[else][if ((player.cor < 75))]with a wicked grin on your face[else]positively salivating at the prospect of raping [monster him] senseless[/if][/if], and quickly set about stripping [$ todo("player.clothedOrNakedLower('both yourself and ', '')")]your victim naked.

Taking the belt from the Demon's scabbard, you bind [monster his] hands behind [monster him] (making sure to trap [monster his] wings as you do so), and roll the creature over onto [monster his] back, then stand back to look over your helpless victim.

The [$ todo("monster.demonTitle()")] squirms and moans on the ground as you squat down beside [monster him] and slowly run your fingertip around [monster his] [if (monster_hasCock())]cock head[else]pussy lips[/if] before leisurely drawing [monster him] up the infernal beast's midriff, over [monster his] [chest] and up to [monster his] lips, where the Demon begins to suckle enthusiastically at the intruding digit.

You decide to take advantage of the hellish monster's willing mouth.

<<<SCENE>>>
---
id: "demon_soldier_scene.kill_the_soldier"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "demon_soldier_scene.kill_the_soldier_leave"}, {"label": "Harvest", "goto": "demon_soldier_scene.kill_the_soldier_harvest", "if": "(perk.PrestigeJobNecromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:191"
todo: 1
---
You make quick work of the demon before hauling the now-lifeless corpse away.[if (perk.Purifier)][do fx purifyDemonBonus()][/if][do flag DEMON_SOLDIERS_KILLED += 1][do stat cor += -(1)]

<<<SCENE>>>
---
id: "demon_soldier_scene.kill_the_soldier_leave"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:203"
todo: 0
---
[if ((roll("demon_soldier_scene.kill_the_soldier_leave#0:0", 8) == 0))]

As you're about to [if (isNaga())]slither[else]walk[/if] away in satisfaction, you spot a glowing, pink crystal and a closer examination reveals it to be a lethicite. Why the demon hasn't even eaten it remains a mystery but either way, you're in luck to have recovered it before it gets eaten (and irreversibly absorbed) and you pocket it. [do fx takeItem("LETHITE")][do goto @camp][/if][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.defeated_by_soldier"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dick", "goto": "demon_soldier_scene.demon_loss_scene_pussied_selected__1", "if": "(!((monster_hasCock() && ((roll(\"demon_soldier_scene.defeated_by_soldier#3:0\", 2) == 0) || !(monster_hasVagina()))))) && (hasCock())"}, {"label": "Vagina", "goto": "demon_soldier_scene.demon_loss_scene_pussied_selected__2", "if": "(!((monster_hasCock() && ((roll(\"demon_soldier_scene.defeated_by_soldier#3:0\", 2) == 0) || !(monster_hasVagina()))))) && (hasVagina())"}, {"label": "Ass", "goto": "demon_soldier_scene.demon_loss_scene_pussied_selected__0", "if": "(!((monster_hasCock() && ((roll(\"demon_soldier_scene.defeated_by_soldier#3:0\", 2) == 0) || !(monster_hasVagina()))))) && ((todo(\"sceneHunter.uniHerms\") || isGenderless()))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:216"
todo: 14
---
Lying prostrate at the Demon Soldier's feet, you are barely even aware of the [$ todo("monster.demonTitle()")][$ todo("player.clothedOrNakedLower('stripping off your ' + player.ar")]. [monster He] takes the opportunity to run [monster his] hands across your helpless body, murmuring to [monster him]self, "*Very nice, I can certainly work with this...*"[if ((monster_hasCock() && ((roll("demon_soldier_scene.defeated_by_soldier#3:0", 2) == 0) || !(monster_hasVagina()))))]

Grabbing hold of your [hips], the Demon yanks your ass into the air. Pushing [monster his] face [if (isNaga())]into[else]between[/if] your [if (hasVagina())][if (isNaga())]groin[else]thighs[/if], the [$ todo("monster.demonTitle()")] presses [monster his] mouth into your [vagina][else][if (isNaga())]serpentine groin[else]butt-cheeks[/if], the [$ todo("capitalizeFirstLetter(monster.demonTitle(2))")] seals [monster his] lips over your [butthole][/if] and snakes [monster his] demonic tongue inside you. You squirm at the sensation of the inhumanly long, slippery tendril of flesh probing the innermost recesses of your [vagOrAss], and soon your [if (hasVagina())][vag] is dripping with a combination of demonic saliva and your own lubrication.[else][asshole] is sopping with demonic saliva. [/if]

The relentless stimulation of the deepest, most intimate folds of your internal reaches has you biting your lower lip to keep yourself from crying out. Just as the tonguing really gets going, the Demon kneels upright, causing you to shudder as inch after inch of infernal tongue is whipped out of your wet hole. *"That seems to be enough, I think,"* the corrupted beast says.

All you can do is lie there and take it as you feel your demonic assailant shift [monster his] position and press the tip of [monster his] throbbing demon-cock to your [if (hasVagina())]well-prepared pussy lips[else]spit-lubed sphincter[/if], pause for a brief moment, then lunge forward to ram [monster his] entire length into you, launching into a brutal slam-fucking. Both you and [$ todo("monster.demonTitle(2)")] gasp and grunt as the creature pounds remorselessly at your [vagOrAss]. The rapid, drumbeat slapping of [if (isGoo())]flesh-on-slime[else]flesh-on-flesh[/if] is overlaid with the wet, squelching of the Demon Soldier mercilessly punishing your hole.[if (hasVagina())][do fx cuntChange(monster_cockArea(0), true, true, false)][else][do fx buttChange(monster_cockArea(0), true, true, false)][/if]

Your eyes roll up into your head as the Demon's pelvis wallops into your [if (isNaga())]pubic mound[else]buttocks[/if] over and over again with such force that you are actually pushed along the ground, groaning in pain and pleasure at the frenzied [if (hasVagina())]raping[else]ass-raping[/if] you're receiving.[if (hasVagina())][if (hasCock())]

The Demon Soldier reaches underneath you and alternates between rubbing at your [clit], and pumping [monster his] clasped fist along your [cocks], making you cry out involuntarily.[else]

The Demon Soldier reaches underneath you to strum [monster his] dexterous fingers against your [clit], drawing an involuntary squeal from you.[/if][else][if (hasCock())][if ((cockTotal() == 1))]

The Demon Soldier reaches underneath you to wrap [monster his] fingers tightly around your [$ desc('cock', 0)] and begins to pump hard.[else][if ((cockTotal() == 2))]

The Demon Soldier reaches underneath you and begins pumping hard at your [cocks], alternating between them.[else]

The Demon Soldier reaches underneath you and entwines [monster his] fingers in amongst your pulsating cocks, teasing and stimulating them.[/if][/if][/if][/if]

The tempo of the hellish beast's pistoning becomes more erratic, and spits and spurts of demonic pre-cum spray out around the creature's infernal cock.

"*Aaahhhnnn... yeeesss, cum for me... unf... CUM FOR ME, FUCKSLUT!! AAAAHHHHH!!!!*" The Demon shrieks, [monster his] tongue lolling from [monster his] mouth as [monster his] orgasm comes thundering up. The [if ((hasCock() || hasVagina()))]constant manhandling of your genitalia reaches fever pitch, as [themonster]'s skilful manipulation combined with the [/if]vigorous power fucking you're taking has you very close to cumming, yourself.

You feel the Demon's infernal prick twitching and spasming within you, finally gushing a torrent of hellish sperm inside your [if (hasVagina())][if (isPregnant())]womb. The Demon leans close to your ear and murmurs; *"That's it, let me soak the mewling spawn growing inside you with my demon spunk! If only I could get you double-pregnant!"*[else]womb. The Demon leans close to your ear and murmurs; *"Yes, take my corrupt seed into your belly. Grow fat with my spawn, brood-cow! It's all you pitiful mortals are good for!"*[/if][else][if (todo("player.isButtPregnant()"))]bowels. The Demon leans close to your ear and murmurs; *"That's it, let me soak the mewling spawn growing inside you with my demon spunk! If only I could get you double-pregnant!"*[else]bowels. The Demon leans close to your ear and murmurs; *"Take it, bitch. Yeah, you like being my little fuck-toy, don't you, you cock-hungry buttslut?"*[/if][/if]

Demonic spunk sprays out around the Infernal monster's cock as [monster he] continues thrusting into you, splattering sexual fluids all over the place, and triggering your own climax.

[if (hasVagina())]Your pussy contracts, pulsing around the intruding phallus, [if ((todo("player.averageVaginalWetness()") >= 4))]squirting a waterfall of fem-spunk onto the Demon Soldier's thighs.[else]spurting female sex-fluids from your cock-stuffed hole.[/if] [/if][if (hasCock())]Your [cocks] [if ((cockTotal() == 1))]bucks[else]buck[/if] beneath you, [if ((cumQ() < 50))]squirting gouts of pearlescent jizm into the soil under you. [else][if ((cumQ() < 250))]spitting out long ropes of sticky cum into the dirt under you. [else][if ((cumQ() < 1000))]disgorging jets of spooge, mingling with the sex-juices already soaking the earth under you.[else][if ((cumQ() < 2500))]pouring a flood of sperm onto the ground under you, saturating the already soaked earth with your seed.[else]your pulsating [if ((cockTotal() == 1))]cum-vein[else]cum-veins[/if] blasting a seemingly endless cascade of cum into the surrounding soil [if (hasBalls())]as your balls drain themselves of their own volition[/if], spooge gushes out of you faster than the soil can absorb it, leaving you and the Demon kneeling in a large pool of spunk.[/if][/if][/if][/if] [/if][if (isGenderless())]Your sperm-filled anus twitches and pulses around the violating pillar of demon meat as your ass-gasm shudders through you.[/if]

The [$ todo("capitalizeFirstLetter(monster.demonTitle())")] pulls [monster his] now semi-flaccid dick from your thoroughly-fucked [if (hasVagina())]cunt[else]asshole[/if] with a loud, obscene slurp and makes an attempt to wipe [monster him]self off on your [$ todo("player.clothedOrNaked(player.armorDescript(), 'body')")].

You can just about manage a groan before you flopping onto the cum-splattered earth as infernal sperm flows freely from your ruined orifice.[if (hasVagina())][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do fx sexReward("cum", (hasVagina() ? "Vaginal" : "Anal"))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp][else]Why not help the demoness decide how exactly she should please you?

[/if]

<<<SCENE>>>
---
id: "demon_soldier_scene.defeated_by_soldier_end"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:226"
todo: 0
---
*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.demon_loss_scene_dicked"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:234"
todo: 10
---
Grabbing hold of your [hips], the Demon yanks your ass into the air. Pushing [monster his] face [if (isNaga())]into[else]between[/if] your [if (hasVagina())][if (isNaga())]groin[else]thighs[/if], the [$ todo("monster.demonTitle()")] presses [monster his] mouth into your [vagina][else][if (isNaga())]serpentine groin[else]butt-cheeks[/if], the [$ todo("capitalizeFirstLetter(monster.demonTitle(2))")] seals [monster his] lips over your [butthole][/if] and snakes [monster his] demonic tongue inside you. You squirm at the sensation of the inhumanly long, slippery tendril of flesh probing the innermost recesses of your [vagOrAss], and soon your [if (hasVagina())][vag] is dripping with a combination of demonic saliva and your own lubrication.[else][asshole] is sopping with demonic saliva. [/if]

The relentless stimulation of the deepest, most intimate folds of your internal reaches has you biting your lower lip to keep yourself from crying out. Just as the tonguing really gets going, the Demon kneels upright, causing you to shudder as inch after inch of infernal tongue is whipped out of your wet hole. *"That seems to be enough, I think,"* the corrupted beast says.

All you can do is lie there and take it as you feel your demonic assailant shift [monster his] position and press the tip of [monster his] throbbing demon-cock to your [if (hasVagina())]well-prepared pussy lips[else]spit-lubed sphincter[/if], pause for a brief moment, then lunge forward to ram [monster his] entire length into you, launching into a brutal slam-fucking. Both you and [$ todo("monster.demonTitle(2)")] gasp and grunt as the creature pounds remorselessly at your [vagOrAss]. The rapid, drumbeat slapping of [if (isGoo())]flesh-on-slime[else]flesh-on-flesh[/if] is overlaid with the wet, squelching of the Demon Soldier mercilessly punishing your hole.[if (hasVagina())][do fx cuntChange(monster_cockArea(0), true, true, false)][else][do fx buttChange(monster_cockArea(0), true, true, false)][/if]

Your eyes roll up into your head as the Demon's pelvis wallops into your [if (isNaga())]pubic mound[else]buttocks[/if] over and over again with such force that you are actually pushed along the ground, groaning in pain and pleasure at the frenzied [if (hasVagina())]raping[else]ass-raping[/if] you're receiving.[if (hasVagina())][if (hasCock())]

The Demon Soldier reaches underneath you and alternates between rubbing at your [clit], and pumping [monster his] clasped fist along your [cocks], making you cry out involuntarily.[else]

The Demon Soldier reaches underneath you to strum [monster his] dexterous fingers against your [clit], drawing an involuntary squeal from you.[/if][else][if (hasCock())][if ((cockTotal() == 1))]

The Demon Soldier reaches underneath you to wrap [monster his] fingers tightly around your [$ desc('cock', 0)] and begins to pump hard.[else][if ((cockTotal() == 2))]

The Demon Soldier reaches underneath you and begins pumping hard at your [cocks], alternating between them.[else]

The Demon Soldier reaches underneath you and entwines [monster his] fingers in amongst your pulsating cocks, teasing and stimulating them.[/if][/if][/if][/if]

The tempo of the hellish beast's pistoning becomes more erratic, and spits and spurts of demonic pre-cum spray out around the creature's infernal cock.

"*Aaahhhnnn... yeeesss, cum for me... unf... CUM FOR ME, FUCKSLUT!! AAAAHHHHH!!!!*" The Demon shrieks, [monster his] tongue lolling from [monster his] mouth as [monster his] orgasm comes thundering up. The [if ((hasCock() || hasVagina()))]constant manhandling of your genitalia reaches fever pitch, as [themonster]'s skilful manipulation combined with the [/if]vigorous power fucking you're taking has you very close to cumming, yourself.

You feel the Demon's infernal prick twitching and spasming within you, finally gushing a torrent of hellish sperm inside your [if (hasVagina())][if (isPregnant())]womb. The Demon leans close to your ear and murmurs; *"That's it, let me soak the mewling spawn growing inside you with my demon spunk! If only I could get you double-pregnant!"*[else]womb. The Demon leans close to your ear and murmurs; *"Yes, take my corrupt seed into your belly. Grow fat with my spawn, brood-cow! It's all you pitiful mortals are good for!"*[/if][else][if (todo("player.isButtPregnant()"))]bowels. The Demon leans close to your ear and murmurs; *"That's it, let me soak the mewling spawn growing inside you with my demon spunk! If only I could get you double-pregnant!"*[else]bowels. The Demon leans close to your ear and murmurs; *"Take it, bitch. Yeah, you like being my little fuck-toy, don't you, you cock-hungry buttslut?"*[/if][/if]

Demonic spunk sprays out around the Infernal monster's cock as [monster he] continues thrusting into you, splattering sexual fluids all over the place, and triggering your own climax.

[if (hasVagina())]Your pussy contracts, pulsing around the intruding phallus, [if ((todo("player.averageVaginalWetness()") >= 4))]squirting a waterfall of fem-spunk onto the Demon Soldier's thighs.[else]spurting female sex-fluids from your cock-stuffed hole.[/if] [/if][if (hasCock())]Your [cocks] [if ((cockTotal() == 1))]bucks[else]buck[/if] beneath you, [if ((cumQ() < 50))]squirting gouts of pearlescent jizm into the soil under you. [else][if ((cumQ() < 250))]spitting out long ropes of sticky cum into the dirt under you. [else][if ((cumQ() < 1000))]disgorging jets of spooge, mingling with the sex-juices already soaking the earth under you.[else][if ((cumQ() < 2500))]pouring a flood of sperm onto the ground under you, saturating the already soaked earth with your seed.[else]your pulsating [if ((cockTotal() == 1))]cum-vein[else]cum-veins[/if] blasting a seemingly endless cascade of cum into the surrounding soil [if (hasBalls())]as your balls drain themselves of their own volition[/if], spooge gushes out of you faster than the soil can absorb it, leaving you and the Demon kneeling in a large pool of spunk.[/if][/if][/if][/if] [/if][if (isGenderless())]Your sperm-filled anus twitches and pulses around the violating pillar of demon meat as your ass-gasm shudders through you.[/if]

The [$ todo("capitalizeFirstLetter(monster.demonTitle())")] pulls [monster his] now semi-flaccid dick from your thoroughly-fucked [if (hasVagina())]cunt[else]asshole[/if] with a loud, obscene slurp and makes an attempt to wipe [monster him]self off on your [$ todo("player.clothedOrNaked(player.armorDescript(), 'body')")].

You can just about manage a groan before you flopping onto the cum-splattered earth as infernal sperm flows freely from your ruined orifice.[if (hasVagina())][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do fx sexReward("cum", (hasVagina() ? "Vaginal" : "Anal"))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.demon_loss_scene_pussied_selected"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:316"
todo: 20
---
[if ((0 == 1))][if ((cockTotal() < 3))][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and points at [eachCock] and laughs, mockingly. *"Bwaahh hahahaha *snort* aahhaha... What the fuck [if ((cockTotal() == 1))]is **that**[else]are **those**[/if] supposed to be? Come on, you might as well just chug a Succubi Draft and be done with it! Pffthahaha!!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and indifferently appraises [eachCock]. *"Hmm, [if ((cockTotal() == 1))]this[else]these[/if] will do, I suppose, but [if ((cockTotal() == 1))]it's[else]they're[/if] hardly a challenge to one of **my** abilities."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and quirks an eyebrow at your [cocks]. *"Nice, [if ((cockTotal() == 1))]this[else]these[/if] will do very nicely..."*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and licks [monster his] lips at the sight of your [cocks]. *"Oooh... I think I'm going to enjoy you."*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and begins to salivate at the sight of your massive meat. *"Yum, yum, now [if ((cockTotal() == 1))]**that's** a **real** cock[else]**those** are **real** cocks[/if]!*"[else]

Your demonic assailant moves down to your groin, eyeing up your ludicrously over-sized [if ((cockTotal() == 1))]column[else]columns[/if] of phallic flesh. *"Holy shit! [if ((cockTotal() == 1))]That's[else]Those are[/if] the biggest [if ((cockTotal() == 1))]cock[else]cocks[/if] I've seen all week! Well, let no-one say I ever backed down from a challenge..."*[/if][/if][/if][/if][/if][else][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and smirks at your stubby cock-cluster. *"Pfftt ahhahaha... So, what? you thought you could make up for lack of quality with quantity, maybe? Ha!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and cooly regards your cluster of dicks. *"Could be worse, I suppose. Still, hardly a stretch for me, so to speak."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and smiles at the sight of [cocks]. *"Oh, a buffet? I like it!"*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and grins from ear to ear at the sight of your [cocks]. *"Oh my, they all look so good. I'll have to sample each one!"*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and squeals with glee at sight of your outsized clump of fuck-sticks. *"Eeee... I can see you and I are going to get along **very** well indeed! Oh my, yes!"*[else]

Your demonic assailant moves down to your groin, mouth agape at the sight of your thicket of mega-cocks. *"Fucking hell! Someone's been having some fun with Incubus Drafts, eh? [$ todo("player.clothedOrNakedLower('How the ever-loving fuckballs di")]"*[/if][/if][/if][/if][/if][/if][if (hasVagina())]

[if ((hasBalls() && (player.ballSize > 0)))]Shifting your [balls] to one side[else]Sliding [monster his] hands down to your [vag][/if], the infernal beast continues: *"Oooh, and what have we here? looks like someone has a little something extra..."*[/if][else][if ((0 == 2))]

Your demonic assailant moves down your body, leaning in closer to your [vag], cooing *"Let's see what we have here: [if ((vaginalCapacity() < 5))]Oooh, what a cute, tight little snatch, [else][if ((vaginalCapacity() >= 15))]Mmm, now here's a slut's cunt if ever I saw one, [/if][/if]I'll bet it tastes so sweet..."*[else][if ((gender() == 0))]

Your demonic assailant moves down to your groin. Finding only a smooth patch, a puzzled look passes across [monster his] face before resolving into a sly grin: *"A challenge eh? I love a challenge! Let's see here..."*[else]

Your demonic assailant moves down to your groin. A sly grin appears on [monster his]: *"A challenge eh? I love a challenge! Let's see here..."*[/if][/if][/if][if ((0 == 1))]

The Demon [if ((thickestCockThickness() < 3))]slips [monster his] mouth over the end of your [cock biggest],[else][if ((thickestCockThickness() < 4.5))]stretches [monster his] mouth over the end of your [$ desc('cock', biggestCockIndex())],[else]places a series of sloppy kisses long the length of your [$ desc('cock', biggestCockIndex())] to suckle at your piss-slit[/if][/if] and swirls [monster his] tongue around your [cockhead].The stimulation causes you to sharply exhale involuntarily, and your [cocks] to begin to swell. The [$ todo("monster.demonTitle()")] withdraws, releasing your cock from suction, a glistening spider-web of saliva linking the [cockhead] of your [$ desc('cock', biggestCockIndex())] with the infernal monster's lips.[else][if ((0 == 2))]

The Demon traces around the edges of your pussy lips with the tip of [monster his] infernal tongue, before flickering the end of the slimy appendage across your [clit], making you gasp in pleasure as your sex fluids begin to flow freely. Strands of pussy juice and demon spit stretch between your moistened sex-hole and the Demon's lips as [monster he] withdraws from the tonguing.[else]

The Demon [if (isNaga())]pushes [monster his] face into your [butt], and [/if]presses [monster his] lips to your [butthole]. You feel a pressure at your sphincter, and the beast's inhuman tongue burrows its way into your bowels. The sensation of the slimy appendage questing into the inner folds of your rectum forces a moan from your lips. The hellish creature withdraws with an audible slurp, yanking over a foot of tongue from your ass, and making you gasp, sharply.[/if][/if]

*"Mmmmm, delicious."* [monster He] hisses *"Now, let's put that pretty little mouth of yours to good use."* [if ((isTaur() || (player.tallness >= 90)))]On all fours, the [$ todo("monster.demonTitle()")] slinks up to your head, and, with[else]With[/if] a smooth swivel, the [$ todo("monster.demonTitle()")] straddles your face.

Your mouth is smooshed into the Demonic monster's drooling cock-socket, [if (todo("monster.hasBalls()"))][monster his] plump balls resting on your chin [/if][$ todo("monster.mf('he', 'she')")] begins to rock [monster his] hips back and forth, rubbing [monster his] slippery snatch across your lips. *"Come on, mortal; get licking. Don't pretend you don't want to."* The irresistibly sweet, spicy scent of infernal cunt slime fills your nostrils, inflaming your lusts, and soon [if ((player.tongue.type == todo("Tongue.DEMONIC")))]your own demonic tongue is delving and swirling through the hot, slick depths of the Demon's fuck-hole. [else]you're lapping hungrily at the Demon's fuck-hole, probing at the hot, slick interior. [/if]

The Demon clamps [monster his] thighs to the sides of your head and squeals. *"Eeeee... Now you're getting the idea! Ooooh, work the clit! Work the clit!"*

Responding to the hell-beast's urgings almost against your own will [if ((player.tongue.type == todo("Tongue.DEMONIC")))]the tip of your infernal tongue doubles back on [monster him]self, slipping out from between the Demon's wet cunt lips to begin circling [monster his] throbbing bitch-button.[else]you begin alternating between ramming your tongue as deep as you can into [monster his] gooeyie snatch, and circling [monster his] throbbing bitch-button.[/if]

As demonic fem-juices begin to dribble across your [face][if (monster_hasCock())] and hot pre-cum starts spitting onto your [chest] from the end of [monster his] pulsating cock,[else],[/if] the [$ todo("monster.demonTitle()")] grinds [monster his] hips down in response to your efforts and groans in pleasure.

*"Hhhhnnnnyyyyyeeeessssss... Good, nnngooood, hhhaaaahhh... Now... I want to... unf... taste you..."*[if ((isTaur() || (player.tallness >= 90)))]

Your infernal attacker lashes out [monster his] tongue, [if (hasCock())][if ((cockTotal() == 1))]wrapping[else]snaking[/if] it around your [cocks][if ((cockTotal() == 1))]a few times[/if][/if][if ((isHerm() || (0 > 0)))], and [/if][if ((hasVagina() && (0 > 0)))]plunging the end down into your [vag], wriggling [monster his] way into your [if ((todo("player.averageVaginalWetness()") < 2))]moist[else][if ((todo("player.averageVaginalWetness()") < 4))]slippery[else][if (isGoo())]liquid[else]sopping[/if][/if][/if] depths[/if][if ((0 == 0))]plunging the end into your butt-hole and corkscrewing the soft, wet tendril deep, deep inside your colon[/if].[else]

Your infernal attacker leans forward, [if ((hasCock() && (0 > 0)))][if ((thickestCockThickness() < 4.5))][if ((thickestCockThickness() < 3))]engulfing the end of your [cock biggest] in [monster his] hot, wet mouth[else]forcing the end of your [cock biggest] past [monster his] stretched jaw[/if] and easily swallowing down [if ((biggestCockLength() > 14))]over a foot of your throbbing length[else]your entire throbbing length down to the [sheath], burying [monster his] nose in your [if (hasBalls())][sack][else][if (hasVagina())][vagina][else]taint[/if][/if][/if].[else] messily licks [monster his] way along the length of your [cock biggest] to encircle the [cockHead biggest] with [monster his] tongue. [if (((cockTotal() >= 2) && (cockTotal() < 4)))][if ((cockTotal() == 2))]Your other cock rubs[else]Both of your other cocks rub[/if] up against the Demon's [if ((cockTotal() > 2))]cheeks[else]cheek[/if] as [monster he] bobs [monster his] head along your dick. [/if][if ((cockTotal() >= 4))] The Demon plunges face-first into your [mutiCockDescriptLight()] as [monster he] [if ((thickestCockThickness() < 4.5))]bobs [monster his] head [else] slides [monster his] tongue-lasso [/if] along yours the length of your dick. [/if][/if][/if][if ((hasVagina() && (0 > 0)))]The monster slips [monster his] tongue[if (hasCock())][if ((thickestCockThickness() < 4.5))] from [monster his] cock-stuffed mouth, circling your [sheath] [else] further and further from [monster his] mouth, causing the noose around your dick to spin pleasurably[/if][/if] [if (hasBalls())] and surging around your [sack], before corkscrewing [else] before slithering [/if] into your [vag]. The rope of demon-flesh wriggles its way into your [if ((todo("player.averageVaginalWetness()") < 2))]damp[else][if ((todo("player.averageVaginalWetness()") < 4))]wet[else][if (isGoo())]slimy[else]gushing[/if][/if][/if] pussy. [/if][if ((0 == 0))]The monster slips [monster his] tongue out, jamming the end deep into your ass-hole and writhing its way right up inside you.[/if]

The Hellish Beast's frenetic oral stimulation has you moaning into the girl-jizz soaked folds of [monster his] cunt, driving you wild and sending your tongue swirling faster and faster through [monster his] sodden recesses. In turn this feeds the creature's sexual frenzy, causing [monster him] to [if (((cockTotal() > 1) && (0 == 1)))]reach out[if ((cockTotal() == 2))]with both [monster his] hands to grasp your [$ desc('cock', smallestCockIndex())][else][if ((cockTotal() == 3))]and grab hold of both of your other cocks[else]and grab hold of two of your other cocks[/if][/if] and begins to pump hard and fast.[else][if (((cockTotal() == 1) && (0 == 1)))][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasBalls())]caressing your [balls] with one hand whilst, with the other, [/if][if (hasVagina())][monster he] thrusts [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue.[else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate[else][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasVagina())] and thrust [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue. [else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate.[/if][/if][/if]

You lie beneath the Demon Soldier, sucking, licking, bucking and writhing. Tongue whirling and twirling as the [$ todo("monster.demonTitle()")] gropes and suckles at your flesh. The overwhelming musk of the abomination's sloppy fuck-hole and the mounting pleasure drive you rapidly towards your imminent orgasm. Judging by the way the Demon's soaking cunt is splashing infernal sex-fluids across your face the [$ todo("monster.demonTitle()")] must be nearing [monster his] own climax.

The Demon moans in [monster his] orgasm, [monster his] tongue [if (hasCock())]ripples around your [if ((cockTotal() == 1))]cock[else]cocks[/if], [/if][if (isHerm())]and [/if][if (hasVagina())]quivers all along the length buried in your snatch, [/if][if (isGenderless())]quivers all along the length buried in your ass, [/if][if ((isTaur() || (player.tallness >= 90)))][else][if ((0 == 1))][if ((thickestCockThickness() < 4.5))][monster his] throat vibrating around your phallic meat, [else][monster his] infernal mouth vibrating around your phallic meat, [/if][else][if ((0 == 2))]as [monster he] murrmurs incoherant groans of ecstasy into your pussy, [else][if ((0 == 0))]momentarily breaking the seal of [monster his] lips over your ass-hole to utter incoherent groans of ecstasy, [/if][/if][/if]building to a shuddering peak. Your hellish attacker's cooch spasms around your tongue, and a cascade of femme-jizz blasts you in the [face][if (monster_hasCock())], [monster his] bulging, bouncing demon-prick disgorging an almost continuous stream of pre-cum, giving way to a series of powerful jets of infernal sperm.[/if][/if]

The Demon Soldier jerks back [monster his] head, [if ((0 == 1))][if (((isTaur() || (player.tallness >= 90)) || (thickestCockThickness() >= 4.5)))]and the long ribbon of demonic tongue whips [if ((cockTotal() == 1))]around your cock[else]between your cocks[/if] [else]your dick slides from the Demon's throat, [if ((cockTotal() <= 2))]and the long ribbon of demonic tongue whips[if ((cockTotal() == 2))] around the base of your other cock[/if][else]between your other cocks[/if] [if (hasVagina())]slipping from your sodden cunt as it retracts into the hell-beast's mouth [/if][/if][else][if ((0 == 2))][monster his] tongue whips from your soaking hole, [else][monster his] tongue whips from your spit-slimed butt-hole, [/if][/if]as the sex-crazed monster shrieks with climactic release.

The sudden sensation of the demonic tongue [if (hasCock())]flashing around your cock[else]being snatched from your hole[/if] drives you past your limit, triggering your orgasm. Your [if ((hasCock() && (0 > 0)))][cocks][if ((cockTotal() > 1))] quiver and flail[else] quivers and flails[/if], [if ((cumQ() < 50))]spitting out long strands of sticky cum[else][if ((cumQ() < 250))]squirting gouts of pearlescent jizm[else][if ((cumQ() < 1000))]disgorging great, twirling ropes of spooge[else][if ((cumQ() < 2500))]fountaining a flood of sperm high[else]blasting a seemingly endless cascade of cum[/if][/if][/if][/if] into the air[if (hasBalls())] as your balls drain themselves of their own volition[/if][/if][if ((hasVagina() && (0 > 0)))][if (hasCock())] while at the same time, your [/if][if ((todo("player.averageVaginalWetness()") >= 4))]gushing cunt flutters as it erupts with a waterfall of girl-cum[else]soaking pussy flutters as it spurts and splatters girl-cum[/if][/if][if ((0 == 0))]quivering anus winks and flutters [/if]while your orgasm stampedes through you.

Almost unnoticed as you ride out the last of your climax, the [$ todo("monster.demonTitle()")] staggers to [monster his] feet as [monster his] own thunderous apex winds down and tries to wipe the sticky, sex-fluids smeared over [monster his] skin onto your [$ todo("player.clothedOrNaked(player.armorDescript(), player.skinDes")].[do fx sexReward("saliva", ((0 == 1) ? "Dick" : ((0 == 2) ? "Vaginal" : "Anal")))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.kill_the_soldier_harvest"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:211"
todo: 0
---
You take your time to harvest material. You acquired [$ (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1))] bones![do fx addPerkValue("PrestigeJobNecromancer", 1, (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1)))][if ((roll("demon_soldier_scene.kill_the_soldier_harvest#0:2", 8) == 0))]

As you're about to [if (isNaga())]slither[else]walk[/if] away in satisfaction, you spot a glowing, pink crystal and a closer examination reveals it to be a lethicite. Why the demon hasn't even eaten it remains a mystery but either way, you're in luck to have recovered it before it gets eaten (and irreversibly absorbed) and you pocket it. [do fx takeItem("LETHITE")][do goto @camp][/if][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.demon_loss_scene_pussied_selected__1"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:316"
todo: 20
---
[if ((1 == 1))][if ((cockTotal() < 3))][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and points at [eachCock] and laughs, mockingly. *"Bwaahh hahahaha *snort* aahhaha... What the fuck [if ((cockTotal() == 1))]is **that**[else]are **those**[/if] supposed to be? Come on, you might as well just chug a Succubi Draft and be done with it! Pffthahaha!!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and indifferently appraises [eachCock]. *"Hmm, [if ((cockTotal() == 1))]this[else]these[/if] will do, I suppose, but [if ((cockTotal() == 1))]it's[else]they're[/if] hardly a challenge to one of **my** abilities."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and quirks an eyebrow at your [cocks]. *"Nice, [if ((cockTotal() == 1))]this[else]these[/if] will do very nicely..."*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and licks [monster his] lips at the sight of your [cocks]. *"Oooh... I think I'm going to enjoy you."*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and begins to salivate at the sight of your massive meat. *"Yum, yum, now [if ((cockTotal() == 1))]**that's** a **real** cock[else]**those** are **real** cocks[/if]!*"[else]

Your demonic assailant moves down to your groin, eyeing up your ludicrously over-sized [if ((cockTotal() == 1))]column[else]columns[/if] of phallic flesh. *"Holy shit! [if ((cockTotal() == 1))]That's[else]Those are[/if] the biggest [if ((cockTotal() == 1))]cock[else]cocks[/if] I've seen all week! Well, let no-one say I ever backed down from a challenge..."*[/if][/if][/if][/if][/if][else][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and smirks at your stubby cock-cluster. *"Pfftt ahhahaha... So, what? you thought you could make up for lack of quality with quantity, maybe? Ha!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and cooly regards your cluster of dicks. *"Could be worse, I suppose. Still, hardly a stretch for me, so to speak."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and smiles at the sight of [cocks]. *"Oh, a buffet? I like it!"*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and grins from ear to ear at the sight of your [cocks]. *"Oh my, they all look so good. I'll have to sample each one!"*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and squeals with glee at sight of your outsized clump of fuck-sticks. *"Eeee... I can see you and I are going to get along **very** well indeed! Oh my, yes!"*[else]

Your demonic assailant moves down to your groin, mouth agape at the sight of your thicket of mega-cocks. *"Fucking hell! Someone's been having some fun with Incubus Drafts, eh? [$ todo("player.clothedOrNakedLower('How the ever-loving fuckballs di")]"*[/if][/if][/if][/if][/if][/if][if (hasVagina())]

[if ((hasBalls() && (player.ballSize > 0)))]Shifting your [balls] to one side[else]Sliding [monster his] hands down to your [vag][/if], the infernal beast continues: *"Oooh, and what have we here? looks like someone has a little something extra..."*[/if][else][if ((1 == 2))]

Your demonic assailant moves down your body, leaning in closer to your [vag], cooing *"Let's see what we have here: [if ((vaginalCapacity() < 5))]Oooh, what a cute, tight little snatch, [else][if ((vaginalCapacity() >= 15))]Mmm, now here's a slut's cunt if ever I saw one, [/if][/if]I'll bet it tastes so sweet..."*[else][if ((gender() == 0))]

Your demonic assailant moves down to your groin. Finding only a smooth patch, a puzzled look passes across [monster his] face before resolving into a sly grin: *"A challenge eh? I love a challenge! Let's see here..."*[else]

Your demonic assailant moves down to your groin. A sly grin appears on [monster his]: *"A challenge eh? I love a challenge! Let's see here..."*[/if][/if][/if][if ((1 == 1))]

The Demon [if ((thickestCockThickness() < 3))]slips [monster his] mouth over the end of your [cock biggest],[else][if ((thickestCockThickness() < 4.5))]stretches [monster his] mouth over the end of your [$ desc('cock', biggestCockIndex())],[else]places a series of sloppy kisses long the length of your [$ desc('cock', biggestCockIndex())] to suckle at your piss-slit[/if][/if] and swirls [monster his] tongue around your [cockhead].The stimulation causes you to sharply exhale involuntarily, and your [cocks] to begin to swell. The [$ todo("monster.demonTitle()")] withdraws, releasing your cock from suction, a glistening spider-web of saliva linking the [cockhead] of your [$ desc('cock', biggestCockIndex())] with the infernal monster's lips.[else][if ((1 == 2))]

The Demon traces around the edges of your pussy lips with the tip of [monster his] infernal tongue, before flickering the end of the slimy appendage across your [clit], making you gasp in pleasure as your sex fluids begin to flow freely. Strands of pussy juice and demon spit stretch between your moistened sex-hole and the Demon's lips as [monster he] withdraws from the tonguing.[else]

The Demon [if (isNaga())]pushes [monster his] face into your [butt], and [/if]presses [monster his] lips to your [butthole]. You feel a pressure at your sphincter, and the beast's inhuman tongue burrows its way into your bowels. The sensation of the slimy appendage questing into the inner folds of your rectum forces a moan from your lips. The hellish creature withdraws with an audible slurp, yanking over a foot of tongue from your ass, and making you gasp, sharply.[/if][/if]

*"Mmmmm, delicious."* [monster He] hisses *"Now, let's put that pretty little mouth of yours to good use."* [if ((isTaur() || (player.tallness >= 90)))]On all fours, the [$ todo("monster.demonTitle()")] slinks up to your head, and, with[else]With[/if] a smooth swivel, the [$ todo("monster.demonTitle()")] straddles your face.

Your mouth is smooshed into the Demonic monster's drooling cock-socket, [if (todo("monster.hasBalls()"))][monster his] plump balls resting on your chin [/if][$ todo("monster.mf('he', 'she')")] begins to rock [monster his] hips back and forth, rubbing [monster his] slippery snatch across your lips. *"Come on, mortal; get licking. Don't pretend you don't want to."* The irresistibly sweet, spicy scent of infernal cunt slime fills your nostrils, inflaming your lusts, and soon [if ((player.tongue.type == todo("Tongue.DEMONIC")))]your own demonic tongue is delving and swirling through the hot, slick depths of the Demon's fuck-hole. [else]you're lapping hungrily at the Demon's fuck-hole, probing at the hot, slick interior. [/if]

The Demon clamps [monster his] thighs to the sides of your head and squeals. *"Eeeee... Now you're getting the idea! Ooooh, work the clit! Work the clit!"*

Responding to the hell-beast's urgings almost against your own will [if ((player.tongue.type == todo("Tongue.DEMONIC")))]the tip of your infernal tongue doubles back on [monster him]self, slipping out from between the Demon's wet cunt lips to begin circling [monster his] throbbing bitch-button.[else]you begin alternating between ramming your tongue as deep as you can into [monster his] gooeyie snatch, and circling [monster his] throbbing bitch-button.[/if]

As demonic fem-juices begin to dribble across your [face][if (monster_hasCock())] and hot pre-cum starts spitting onto your [chest] from the end of [monster his] pulsating cock,[else],[/if] the [$ todo("monster.demonTitle()")] grinds [monster his] hips down in response to your efforts and groans in pleasure.

*"Hhhhnnnnyyyyyeeeessssss... Good, nnngooood, hhhaaaahhh... Now... I want to... unf... taste you..."*[if ((isTaur() || (player.tallness >= 90)))]

Your infernal attacker lashes out [monster his] tongue, [if (hasCock())][if ((cockTotal() == 1))]wrapping[else]snaking[/if] it around your [cocks][if ((cockTotal() == 1))]a few times[/if][/if][if ((isHerm() || (1 > 0)))], and [/if][if ((hasVagina() && (1 > 0)))]plunging the end down into your [vag], wriggling [monster his] way into your [if ((todo("player.averageVaginalWetness()") < 2))]moist[else][if ((todo("player.averageVaginalWetness()") < 4))]slippery[else][if (isGoo())]liquid[else]sopping[/if][/if][/if] depths[/if][if ((1 == 0))]plunging the end into your butt-hole and corkscrewing the soft, wet tendril deep, deep inside your colon[/if].[else]

Your infernal attacker leans forward, [if ((hasCock() && (1 > 0)))][if ((thickestCockThickness() < 4.5))][if ((thickestCockThickness() < 3))]engulfing the end of your [cock biggest] in [monster his] hot, wet mouth[else]forcing the end of your [cock biggest] past [monster his] stretched jaw[/if] and easily swallowing down [if ((biggestCockLength() > 14))]over a foot of your throbbing length[else]your entire throbbing length down to the [sheath], burying [monster his] nose in your [if (hasBalls())][sack][else][if (hasVagina())][vagina][else]taint[/if][/if][/if].[else] messily licks [monster his] way along the length of your [cock biggest] to encircle the [cockHead biggest] with [monster his] tongue. [if (((cockTotal() >= 2) && (cockTotal() < 4)))][if ((cockTotal() == 2))]Your other cock rubs[else]Both of your other cocks rub[/if] up against the Demon's [if ((cockTotal() > 2))]cheeks[else]cheek[/if] as [monster he] bobs [monster his] head along your dick. [/if][if ((cockTotal() >= 4))] The Demon plunges face-first into your [mutiCockDescriptLight()] as [monster he] [if ((thickestCockThickness() < 4.5))]bobs [monster his] head [else] slides [monster his] tongue-lasso [/if] along yours the length of your dick. [/if][/if][/if][if ((hasVagina() && (1 > 0)))]The monster slips [monster his] tongue[if (hasCock())][if ((thickestCockThickness() < 4.5))] from [monster his] cock-stuffed mouth, circling your [sheath] [else] further and further from [monster his] mouth, causing the noose around your dick to spin pleasurably[/if][/if] [if (hasBalls())] and surging around your [sack], before corkscrewing [else] before slithering [/if] into your [vag]. The rope of demon-flesh wriggles its way into your [if ((todo("player.averageVaginalWetness()") < 2))]damp[else][if ((todo("player.averageVaginalWetness()") < 4))]wet[else][if (isGoo())]slimy[else]gushing[/if][/if][/if] pussy. [/if][if ((1 == 0))]The monster slips [monster his] tongue out, jamming the end deep into your ass-hole and writhing its way right up inside you.[/if]

The Hellish Beast's frenetic oral stimulation has you moaning into the girl-jizz soaked folds of [monster his] cunt, driving you wild and sending your tongue swirling faster and faster through [monster his] sodden recesses. In turn this feeds the creature's sexual frenzy, causing [monster him] to [if (((cockTotal() > 1) && (1 == 1)))]reach out[if ((cockTotal() == 2))]with both [monster his] hands to grasp your [$ desc('cock', smallestCockIndex())][else][if ((cockTotal() == 3))]and grab hold of both of your other cocks[else]and grab hold of two of your other cocks[/if][/if] and begins to pump hard and fast.[else][if (((cockTotal() == 1) && (1 == 1)))][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasBalls())]caressing your [balls] with one hand whilst, with the other, [/if][if (hasVagina())][monster he] thrusts [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue.[else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate[else][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasVagina())] and thrust [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue. [else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate.[/if][/if][/if]

You lie beneath the Demon Soldier, sucking, licking, bucking and writhing. Tongue whirling and twirling as the [$ todo("monster.demonTitle()")] gropes and suckles at your flesh. The overwhelming musk of the abomination's sloppy fuck-hole and the mounting pleasure drive you rapidly towards your imminent orgasm. Judging by the way the Demon's soaking cunt is splashing infernal sex-fluids across your face the [$ todo("monster.demonTitle()")] must be nearing [monster his] own climax.

The Demon moans in [monster his] orgasm, [monster his] tongue [if (hasCock())]ripples around your [if ((cockTotal() == 1))]cock[else]cocks[/if], [/if][if (isHerm())]and [/if][if (hasVagina())]quivers all along the length buried in your snatch, [/if][if (isGenderless())]quivers all along the length buried in your ass, [/if][if ((isTaur() || (player.tallness >= 90)))][else][if ((1 == 1))][if ((thickestCockThickness() < 4.5))][monster his] throat vibrating around your phallic meat, [else][monster his] infernal mouth vibrating around your phallic meat, [/if][else][if ((1 == 2))]as [monster he] murrmurs incoherant groans of ecstasy into your pussy, [else][if ((1 == 0))]momentarily breaking the seal of [monster his] lips over your ass-hole to utter incoherent groans of ecstasy, [/if][/if][/if]building to a shuddering peak. Your hellish attacker's cooch spasms around your tongue, and a cascade of femme-jizz blasts you in the [face][if (monster_hasCock())], [monster his] bulging, bouncing demon-prick disgorging an almost continuous stream of pre-cum, giving way to a series of powerful jets of infernal sperm.[/if][/if]

The Demon Soldier jerks back [monster his] head, [if ((1 == 1))][if (((isTaur() || (player.tallness >= 90)) || (thickestCockThickness() >= 4.5)))]and the long ribbon of demonic tongue whips [if ((cockTotal() == 1))]around your cock[else]between your cocks[/if] [else]your dick slides from the Demon's throat, [if ((cockTotal() <= 2))]and the long ribbon of demonic tongue whips[if ((cockTotal() == 2))] around the base of your other cock[/if][else]between your other cocks[/if] [if (hasVagina())]slipping from your sodden cunt as it retracts into the hell-beast's mouth [/if][/if][else][if ((1 == 2))][monster his] tongue whips from your soaking hole, [else][monster his] tongue whips from your spit-slimed butt-hole, [/if][/if]as the sex-crazed monster shrieks with climactic release.

The sudden sensation of the demonic tongue [if (hasCock())]flashing around your cock[else]being snatched from your hole[/if] drives you past your limit, triggering your orgasm. Your [if ((hasCock() && (1 > 0)))][cocks][if ((cockTotal() > 1))] quiver and flail[else] quivers and flails[/if], [if ((cumQ() < 50))]spitting out long strands of sticky cum[else][if ((cumQ() < 250))]squirting gouts of pearlescent jizm[else][if ((cumQ() < 1000))]disgorging great, twirling ropes of spooge[else][if ((cumQ() < 2500))]fountaining a flood of sperm high[else]blasting a seemingly endless cascade of cum[/if][/if][/if][/if] into the air[if (hasBalls())] as your balls drain themselves of their own volition[/if][/if][if ((hasVagina() && (1 > 0)))][if (hasCock())] while at the same time, your [/if][if ((todo("player.averageVaginalWetness()") >= 4))]gushing cunt flutters as it erupts with a waterfall of girl-cum[else]soaking pussy flutters as it spurts and splatters girl-cum[/if][/if][if ((1 == 0))]quivering anus winks and flutters [/if]while your orgasm stampedes through you.

Almost unnoticed as you ride out the last of your climax, the [$ todo("monster.demonTitle()")] staggers to [monster his] feet as [monster his] own thunderous apex winds down and tries to wipe the sticky, sex-fluids smeared over [monster his] skin onto your [$ todo("player.clothedOrNaked(player.armorDescript(), player.skinDes")].[do fx sexReward("saliva", ((1 == 1) ? "Dick" : ((1 == 2) ? "Vaginal" : "Anal")))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.demon_loss_scene_pussied_selected__2"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:316"
todo: 20
---
[if ((2 == 1))][if ((cockTotal() < 3))][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and points at [eachCock] and laughs, mockingly. *"Bwaahh hahahaha *snort* aahhaha... What the fuck [if ((cockTotal() == 1))]is **that**[else]are **those**[/if] supposed to be? Come on, you might as well just chug a Succubi Draft and be done with it! Pffthahaha!!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and indifferently appraises [eachCock]. *"Hmm, [if ((cockTotal() == 1))]this[else]these[/if] will do, I suppose, but [if ((cockTotal() == 1))]it's[else]they're[/if] hardly a challenge to one of **my** abilities."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and quirks an eyebrow at your [cocks]. *"Nice, [if ((cockTotal() == 1))]this[else]these[/if] will do very nicely..."*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and licks [monster his] lips at the sight of your [cocks]. *"Oooh... I think I'm going to enjoy you."*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and begins to salivate at the sight of your massive meat. *"Yum, yum, now [if ((cockTotal() == 1))]**that's** a **real** cock[else]**those** are **real** cocks[/if]!*"[else]

Your demonic assailant moves down to your groin, eyeing up your ludicrously over-sized [if ((cockTotal() == 1))]column[else]columns[/if] of phallic flesh. *"Holy shit! [if ((cockTotal() == 1))]That's[else]Those are[/if] the biggest [if ((cockTotal() == 1))]cock[else]cocks[/if] I've seen all week! Well, let no-one say I ever backed down from a challenge..."*[/if][/if][/if][/if][/if][else][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and smirks at your stubby cock-cluster. *"Pfftt ahhahaha... So, what? you thought you could make up for lack of quality with quantity, maybe? Ha!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and cooly regards your cluster of dicks. *"Could be worse, I suppose. Still, hardly a stretch for me, so to speak."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and smiles at the sight of [cocks]. *"Oh, a buffet? I like it!"*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and grins from ear to ear at the sight of your [cocks]. *"Oh my, they all look so good. I'll have to sample each one!"*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and squeals with glee at sight of your outsized clump of fuck-sticks. *"Eeee... I can see you and I are going to get along **very** well indeed! Oh my, yes!"*[else]

Your demonic assailant moves down to your groin, mouth agape at the sight of your thicket of mega-cocks. *"Fucking hell! Someone's been having some fun with Incubus Drafts, eh? [$ todo("player.clothedOrNakedLower('How the ever-loving fuckballs di")]"*[/if][/if][/if][/if][/if][/if][if (hasVagina())]

[if ((hasBalls() && (player.ballSize > 0)))]Shifting your [balls] to one side[else]Sliding [monster his] hands down to your [vag][/if], the infernal beast continues: *"Oooh, and what have we here? looks like someone has a little something extra..."*[/if][else][if ((2 == 2))]

Your demonic assailant moves down your body, leaning in closer to your [vag], cooing *"Let's see what we have here: [if ((vaginalCapacity() < 5))]Oooh, what a cute, tight little snatch, [else][if ((vaginalCapacity() >= 15))]Mmm, now here's a slut's cunt if ever I saw one, [/if][/if]I'll bet it tastes so sweet..."*[else][if ((gender() == 0))]

Your demonic assailant moves down to your groin. Finding only a smooth patch, a puzzled look passes across [monster his] face before resolving into a sly grin: *"A challenge eh? I love a challenge! Let's see here..."*[else]

Your demonic assailant moves down to your groin. A sly grin appears on [monster his]: *"A challenge eh? I love a challenge! Let's see here..."*[/if][/if][/if][if ((2 == 1))]

The Demon [if ((thickestCockThickness() < 3))]slips [monster his] mouth over the end of your [cock biggest],[else][if ((thickestCockThickness() < 4.5))]stretches [monster his] mouth over the end of your [$ desc('cock', biggestCockIndex())],[else]places a series of sloppy kisses long the length of your [$ desc('cock', biggestCockIndex())] to suckle at your piss-slit[/if][/if] and swirls [monster his] tongue around your [cockhead].The stimulation causes you to sharply exhale involuntarily, and your [cocks] to begin to swell. The [$ todo("monster.demonTitle()")] withdraws, releasing your cock from suction, a glistening spider-web of saliva linking the [cockhead] of your [$ desc('cock', biggestCockIndex())] with the infernal monster's lips.[else][if ((2 == 2))]

The Demon traces around the edges of your pussy lips with the tip of [monster his] infernal tongue, before flickering the end of the slimy appendage across your [clit], making you gasp in pleasure as your sex fluids begin to flow freely. Strands of pussy juice and demon spit stretch between your moistened sex-hole and the Demon's lips as [monster he] withdraws from the tonguing.[else]

The Demon [if (isNaga())]pushes [monster his] face into your [butt], and [/if]presses [monster his] lips to your [butthole]. You feel a pressure at your sphincter, and the beast's inhuman tongue burrows its way into your bowels. The sensation of the slimy appendage questing into the inner folds of your rectum forces a moan from your lips. The hellish creature withdraws with an audible slurp, yanking over a foot of tongue from your ass, and making you gasp, sharply.[/if][/if]

*"Mmmmm, delicious."* [monster He] hisses *"Now, let's put that pretty little mouth of yours to good use."* [if ((isTaur() || (player.tallness >= 90)))]On all fours, the [$ todo("monster.demonTitle()")] slinks up to your head, and, with[else]With[/if] a smooth swivel, the [$ todo("monster.demonTitle()")] straddles your face.

Your mouth is smooshed into the Demonic monster's drooling cock-socket, [if (todo("monster.hasBalls()"))][monster his] plump balls resting on your chin [/if][$ todo("monster.mf('he', 'she')")] begins to rock [monster his] hips back and forth, rubbing [monster his] slippery snatch across your lips. *"Come on, mortal; get licking. Don't pretend you don't want to."* The irresistibly sweet, spicy scent of infernal cunt slime fills your nostrils, inflaming your lusts, and soon [if ((player.tongue.type == todo("Tongue.DEMONIC")))]your own demonic tongue is delving and swirling through the hot, slick depths of the Demon's fuck-hole. [else]you're lapping hungrily at the Demon's fuck-hole, probing at the hot, slick interior. [/if]

The Demon clamps [monster his] thighs to the sides of your head and squeals. *"Eeeee... Now you're getting the idea! Ooooh, work the clit! Work the clit!"*

Responding to the hell-beast's urgings almost against your own will [if ((player.tongue.type == todo("Tongue.DEMONIC")))]the tip of your infernal tongue doubles back on [monster him]self, slipping out from between the Demon's wet cunt lips to begin circling [monster his] throbbing bitch-button.[else]you begin alternating between ramming your tongue as deep as you can into [monster his] gooeyie snatch, and circling [monster his] throbbing bitch-button.[/if]

As demonic fem-juices begin to dribble across your [face][if (monster_hasCock())] and hot pre-cum starts spitting onto your [chest] from the end of [monster his] pulsating cock,[else],[/if] the [$ todo("monster.demonTitle()")] grinds [monster his] hips down in response to your efforts and groans in pleasure.

*"Hhhhnnnnyyyyyeeeessssss... Good, nnngooood, hhhaaaahhh... Now... I want to... unf... taste you..."*[if ((isTaur() || (player.tallness >= 90)))]

Your infernal attacker lashes out [monster his] tongue, [if (hasCock())][if ((cockTotal() == 1))]wrapping[else]snaking[/if] it around your [cocks][if ((cockTotal() == 1))]a few times[/if][/if][if ((isHerm() || (2 > 0)))], and [/if][if ((hasVagina() && (2 > 0)))]plunging the end down into your [vag], wriggling [monster his] way into your [if ((todo("player.averageVaginalWetness()") < 2))]moist[else][if ((todo("player.averageVaginalWetness()") < 4))]slippery[else][if (isGoo())]liquid[else]sopping[/if][/if][/if] depths[/if][if ((2 == 0))]plunging the end into your butt-hole and corkscrewing the soft, wet tendril deep, deep inside your colon[/if].[else]

Your infernal attacker leans forward, [if ((hasCock() && (2 > 0)))][if ((thickestCockThickness() < 4.5))][if ((thickestCockThickness() < 3))]engulfing the end of your [cock biggest] in [monster his] hot, wet mouth[else]forcing the end of your [cock biggest] past [monster his] stretched jaw[/if] and easily swallowing down [if ((biggestCockLength() > 14))]over a foot of your throbbing length[else]your entire throbbing length down to the [sheath], burying [monster his] nose in your [if (hasBalls())][sack][else][if (hasVagina())][vagina][else]taint[/if][/if][/if].[else] messily licks [monster his] way along the length of your [cock biggest] to encircle the [cockHead biggest] with [monster his] tongue. [if (((cockTotal() >= 2) && (cockTotal() < 4)))][if ((cockTotal() == 2))]Your other cock rubs[else]Both of your other cocks rub[/if] up against the Demon's [if ((cockTotal() > 2))]cheeks[else]cheek[/if] as [monster he] bobs [monster his] head along your dick. [/if][if ((cockTotal() >= 4))] The Demon plunges face-first into your [mutiCockDescriptLight()] as [monster he] [if ((thickestCockThickness() < 4.5))]bobs [monster his] head [else] slides [monster his] tongue-lasso [/if] along yours the length of your dick. [/if][/if][/if][if ((hasVagina() && (2 > 0)))]The monster slips [monster his] tongue[if (hasCock())][if ((thickestCockThickness() < 4.5))] from [monster his] cock-stuffed mouth, circling your [sheath] [else] further and further from [monster his] mouth, causing the noose around your dick to spin pleasurably[/if][/if] [if (hasBalls())] and surging around your [sack], before corkscrewing [else] before slithering [/if] into your [vag]. The rope of demon-flesh wriggles its way into your [if ((todo("player.averageVaginalWetness()") < 2))]damp[else][if ((todo("player.averageVaginalWetness()") < 4))]wet[else][if (isGoo())]slimy[else]gushing[/if][/if][/if] pussy. [/if][if ((2 == 0))]The monster slips [monster his] tongue out, jamming the end deep into your ass-hole and writhing its way right up inside you.[/if]

The Hellish Beast's frenetic oral stimulation has you moaning into the girl-jizz soaked folds of [monster his] cunt, driving you wild and sending your tongue swirling faster and faster through [monster his] sodden recesses. In turn this feeds the creature's sexual frenzy, causing [monster him] to [if (((cockTotal() > 1) && (2 == 1)))]reach out[if ((cockTotal() == 2))]with both [monster his] hands to grasp your [$ desc('cock', smallestCockIndex())][else][if ((cockTotal() == 3))]and grab hold of both of your other cocks[else]and grab hold of two of your other cocks[/if][/if] and begins to pump hard and fast.[else][if (((cockTotal() == 1) && (2 == 1)))][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasBalls())]caressing your [balls] with one hand whilst, with the other, [/if][if (hasVagina())][monster he] thrusts [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue.[else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate[else][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasVagina())] and thrust [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue. [else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate.[/if][/if][/if]

You lie beneath the Demon Soldier, sucking, licking, bucking and writhing. Tongue whirling and twirling as the [$ todo("monster.demonTitle()")] gropes and suckles at your flesh. The overwhelming musk of the abomination's sloppy fuck-hole and the mounting pleasure drive you rapidly towards your imminent orgasm. Judging by the way the Demon's soaking cunt is splashing infernal sex-fluids across your face the [$ todo("monster.demonTitle()")] must be nearing [monster his] own climax.

The Demon moans in [monster his] orgasm, [monster his] tongue [if (hasCock())]ripples around your [if ((cockTotal() == 1))]cock[else]cocks[/if], [/if][if (isHerm())]and [/if][if (hasVagina())]quivers all along the length buried in your snatch, [/if][if (isGenderless())]quivers all along the length buried in your ass, [/if][if ((isTaur() || (player.tallness >= 90)))][else][if ((2 == 1))][if ((thickestCockThickness() < 4.5))][monster his] throat vibrating around your phallic meat, [else][monster his] infernal mouth vibrating around your phallic meat, [/if][else][if ((2 == 2))]as [monster he] murrmurs incoherant groans of ecstasy into your pussy, [else][if ((2 == 0))]momentarily breaking the seal of [monster his] lips over your ass-hole to utter incoherent groans of ecstasy, [/if][/if][/if]building to a shuddering peak. Your hellish attacker's cooch spasms around your tongue, and a cascade of femme-jizz blasts you in the [face][if (monster_hasCock())], [monster his] bulging, bouncing demon-prick disgorging an almost continuous stream of pre-cum, giving way to a series of powerful jets of infernal sperm.[/if][/if]

The Demon Soldier jerks back [monster his] head, [if ((2 == 1))][if (((isTaur() || (player.tallness >= 90)) || (thickestCockThickness() >= 4.5)))]and the long ribbon of demonic tongue whips [if ((cockTotal() == 1))]around your cock[else]between your cocks[/if] [else]your dick slides from the Demon's throat, [if ((cockTotal() <= 2))]and the long ribbon of demonic tongue whips[if ((cockTotal() == 2))] around the base of your other cock[/if][else]between your other cocks[/if] [if (hasVagina())]slipping from your sodden cunt as it retracts into the hell-beast's mouth [/if][/if][else][if ((2 == 2))][monster his] tongue whips from your soaking hole, [else][monster his] tongue whips from your spit-slimed butt-hole, [/if][/if]as the sex-crazed monster shrieks with climactic release.

The sudden sensation of the demonic tongue [if (hasCock())]flashing around your cock[else]being snatched from your hole[/if] drives you past your limit, triggering your orgasm. Your [if ((hasCock() && (2 > 0)))][cocks][if ((cockTotal() > 1))] quiver and flail[else] quivers and flails[/if], [if ((cumQ() < 50))]spitting out long strands of sticky cum[else][if ((cumQ() < 250))]squirting gouts of pearlescent jizm[else][if ((cumQ() < 1000))]disgorging great, twirling ropes of spooge[else][if ((cumQ() < 2500))]fountaining a flood of sperm high[else]blasting a seemingly endless cascade of cum[/if][/if][/if][/if] into the air[if (hasBalls())] as your balls drain themselves of their own volition[/if][/if][if ((hasVagina() && (2 > 0)))][if (hasCock())] while at the same time, your [/if][if ((todo("player.averageVaginalWetness()") >= 4))]gushing cunt flutters as it erupts with a waterfall of girl-cum[else]soaking pussy flutters as it spurts and splatters girl-cum[/if][/if][if ((2 == 0))]quivering anus winks and flutters [/if]while your orgasm stampedes through you.

Almost unnoticed as you ride out the last of your climax, the [$ todo("monster.demonTitle()")] staggers to [monster his] feet as [monster his] own thunderous apex winds down and tries to wipe the sticky, sex-fluids smeared over [monster his] skin onto your [$ todo("player.clothedOrNaked(player.armorDescript(), player.skinDes")].[do fx sexReward("saliva", ((2 == 1) ? "Dick" : ((2 == 2) ? "Vaginal" : "Anal")))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_soldier_scene.demon_loss_scene_pussied_selected__0"
npc: "demon_soldier_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine/DemonSoldierScene.as:316"
todo: 20
---
[if ((0 == 1))][if ((cockTotal() < 3))][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and points at [eachCock] and laughs, mockingly. *"Bwaahh hahahaha *snort* aahhaha... What the fuck [if ((cockTotal() == 1))]is **that**[else]are **those**[/if] supposed to be? Come on, you might as well just chug a Succubi Draft and be done with it! Pffthahaha!!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and indifferently appraises [eachCock]. *"Hmm, [if ((cockTotal() == 1))]this[else]these[/if] will do, I suppose, but [if ((cockTotal() == 1))]it's[else]they're[/if] hardly a challenge to one of **my** abilities."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and quirks an eyebrow at your [cocks]. *"Nice, [if ((cockTotal() == 1))]this[else]these[/if] will do very nicely..."*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and licks [monster his] lips at the sight of your [cocks]. *"Oooh... I think I'm going to enjoy you."*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and begins to salivate at the sight of your massive meat. *"Yum, yum, now [if ((cockTotal() == 1))]**that's** a **real** cock[else]**those** are **real** cocks[/if]!*"[else]

Your demonic assailant moves down to your groin, eyeing up your ludicrously over-sized [if ((cockTotal() == 1))]column[else]columns[/if] of phallic flesh. *"Holy shit! [if ((cockTotal() == 1))]That's[else]Those are[/if] the biggest [if ((cockTotal() == 1))]cock[else]cocks[/if] I've seen all week! Well, let no-one say I ever backed down from a challenge..."*[/if][/if][/if][/if][/if][else][if ((biggestCockArea() < 6))]

Your demonic assailant moves down to your groin, and smirks at your stubby cock-cluster. *"Pfftt ahhahaha... So, what? you thought you could make up for lack of quality with quantity, maybe? Ha!"*[else][if ((biggestCockArea() < 16))]

Your demonic assailant moves down to your groin, and cooly regards your cluster of dicks. *"Could be worse, I suppose. Still, hardly a stretch for me, so to speak."*[else][if ((biggestCockArea() < 30))]

Your demonic assailant moves down to your groin, and smiles at the sight of [cocks]. *"Oh, a buffet? I like it!"*[else][if ((biggestCockArea() < 90))]

Your demonic assailant moves down to your groin, and grins from ear to ear at the sight of your [cocks]. *"Oh my, they all look so good. I'll have to sample each one!"*[else][if ((biggestCockArea() < 200))]

Your demonic assailant moves down to your groin, and squeals with glee at sight of your outsized clump of fuck-sticks. *"Eeee... I can see you and I are going to get along **very** well indeed! Oh my, yes!"*[else]

Your demonic assailant moves down to your groin, mouth agape at the sight of your thicket of mega-cocks. *"Fucking hell! Someone's been having some fun with Incubus Drafts, eh? [$ todo("player.clothedOrNakedLower('How the ever-loving fuckballs di")]"*[/if][/if][/if][/if][/if][/if][if (hasVagina())]

[if ((hasBalls() && (player.ballSize > 0)))]Shifting your [balls] to one side[else]Sliding [monster his] hands down to your [vag][/if], the infernal beast continues: *"Oooh, and what have we here? looks like someone has a little something extra..."*[/if][else][if ((0 == 2))]

Your demonic assailant moves down your body, leaning in closer to your [vag], cooing *"Let's see what we have here: [if ((vaginalCapacity() < 5))]Oooh, what a cute, tight little snatch, [else][if ((vaginalCapacity() >= 15))]Mmm, now here's a slut's cunt if ever I saw one, [/if][/if]I'll bet it tastes so sweet..."*[else][if ((gender() == 0))]

Your demonic assailant moves down to your groin. Finding only a smooth patch, a puzzled look passes across [monster his] face before resolving into a sly grin: *"A challenge eh? I love a challenge! Let's see here..."*[else]

Your demonic assailant moves down to your groin. A sly grin appears on [monster his]: *"A challenge eh? I love a challenge! Let's see here..."*[/if][/if][/if][if ((0 == 1))]

The Demon [if ((thickestCockThickness() < 3))]slips [monster his] mouth over the end of your [cock biggest],[else][if ((thickestCockThickness() < 4.5))]stretches [monster his] mouth over the end of your [$ desc('cock', biggestCockIndex())],[else]places a series of sloppy kisses long the length of your [$ desc('cock', biggestCockIndex())] to suckle at your piss-slit[/if][/if] and swirls [monster his] tongue around your [cockhead].The stimulation causes you to sharply exhale involuntarily, and your [cocks] to begin to swell. The [$ todo("monster.demonTitle()")] withdraws, releasing your cock from suction, a glistening spider-web of saliva linking the [cockhead] of your [$ desc('cock', biggestCockIndex())] with the infernal monster's lips.[else][if ((0 == 2))]

The Demon traces around the edges of your pussy lips with the tip of [monster his] infernal tongue, before flickering the end of the slimy appendage across your [clit], making you gasp in pleasure as your sex fluids begin to flow freely. Strands of pussy juice and demon spit stretch between your moistened sex-hole and the Demon's lips as [monster he] withdraws from the tonguing.[else]

The Demon [if (isNaga())]pushes [monster his] face into your [butt], and [/if]presses [monster his] lips to your [butthole]. You feel a pressure at your sphincter, and the beast's inhuman tongue burrows its way into your bowels. The sensation of the slimy appendage questing into the inner folds of your rectum forces a moan from your lips. The hellish creature withdraws with an audible slurp, yanking over a foot of tongue from your ass, and making you gasp, sharply.[/if][/if]

*"Mmmmm, delicious."* [monster He] hisses *"Now, let's put that pretty little mouth of yours to good use."* [if ((isTaur() || (player.tallness >= 90)))]On all fours, the [$ todo("monster.demonTitle()")] slinks up to your head, and, with[else]With[/if] a smooth swivel, the [$ todo("monster.demonTitle()")] straddles your face.

Your mouth is smooshed into the Demonic monster's drooling cock-socket, [if (todo("monster.hasBalls()"))][monster his] plump balls resting on your chin [/if][$ todo("monster.mf('he', 'she')")] begins to rock [monster his] hips back and forth, rubbing [monster his] slippery snatch across your lips. *"Come on, mortal; get licking. Don't pretend you don't want to."* The irresistibly sweet, spicy scent of infernal cunt slime fills your nostrils, inflaming your lusts, and soon [if ((player.tongue.type == todo("Tongue.DEMONIC")))]your own demonic tongue is delving and swirling through the hot, slick depths of the Demon's fuck-hole. [else]you're lapping hungrily at the Demon's fuck-hole, probing at the hot, slick interior. [/if]

The Demon clamps [monster his] thighs to the sides of your head and squeals. *"Eeeee... Now you're getting the idea! Ooooh, work the clit! Work the clit!"*

Responding to the hell-beast's urgings almost against your own will [if ((player.tongue.type == todo("Tongue.DEMONIC")))]the tip of your infernal tongue doubles back on [monster him]self, slipping out from between the Demon's wet cunt lips to begin circling [monster his] throbbing bitch-button.[else]you begin alternating between ramming your tongue as deep as you can into [monster his] gooeyie snatch, and circling [monster his] throbbing bitch-button.[/if]

As demonic fem-juices begin to dribble across your [face][if (monster_hasCock())] and hot pre-cum starts spitting onto your [chest] from the end of [monster his] pulsating cock,[else],[/if] the [$ todo("monster.demonTitle()")] grinds [monster his] hips down in response to your efforts and groans in pleasure.

*"Hhhhnnnnyyyyyeeeessssss... Good, nnngooood, hhhaaaahhh... Now... I want to... unf... taste you..."*[if ((isTaur() || (player.tallness >= 90)))]

Your infernal attacker lashes out [monster his] tongue, [if (hasCock())][if ((cockTotal() == 1))]wrapping[else]snaking[/if] it around your [cocks][if ((cockTotal() == 1))]a few times[/if][/if][if ((isHerm() || (0 > 0)))], and [/if][if ((hasVagina() && (0 > 0)))]plunging the end down into your [vag], wriggling [monster his] way into your [if ((todo("player.averageVaginalWetness()") < 2))]moist[else][if ((todo("player.averageVaginalWetness()") < 4))]slippery[else][if (isGoo())]liquid[else]sopping[/if][/if][/if] depths[/if][if ((0 == 0))]plunging the end into your butt-hole and corkscrewing the soft, wet tendril deep, deep inside your colon[/if].[else]

Your infernal attacker leans forward, [if ((hasCock() && (0 > 0)))][if ((thickestCockThickness() < 4.5))][if ((thickestCockThickness() < 3))]engulfing the end of your [cock biggest] in [monster his] hot, wet mouth[else]forcing the end of your [cock biggest] past [monster his] stretched jaw[/if] and easily swallowing down [if ((biggestCockLength() > 14))]over a foot of your throbbing length[else]your entire throbbing length down to the [sheath], burying [monster his] nose in your [if (hasBalls())][sack][else][if (hasVagina())][vagina][else]taint[/if][/if][/if].[else] messily licks [monster his] way along the length of your [cock biggest] to encircle the [cockHead biggest] with [monster his] tongue. [if (((cockTotal() >= 2) && (cockTotal() < 4)))][if ((cockTotal() == 2))]Your other cock rubs[else]Both of your other cocks rub[/if] up against the Demon's [if ((cockTotal() > 2))]cheeks[else]cheek[/if] as [monster he] bobs [monster his] head along your dick. [/if][if ((cockTotal() >= 4))] The Demon plunges face-first into your [mutiCockDescriptLight()] as [monster he] [if ((thickestCockThickness() < 4.5))]bobs [monster his] head [else] slides [monster his] tongue-lasso [/if] along yours the length of your dick. [/if][/if][/if][if ((hasVagina() && (0 > 0)))]The monster slips [monster his] tongue[if (hasCock())][if ((thickestCockThickness() < 4.5))] from [monster his] cock-stuffed mouth, circling your [sheath] [else] further and further from [monster his] mouth, causing the noose around your dick to spin pleasurably[/if][/if] [if (hasBalls())] and surging around your [sack], before corkscrewing [else] before slithering [/if] into your [vag]. The rope of demon-flesh wriggles its way into your [if ((todo("player.averageVaginalWetness()") < 2))]damp[else][if ((todo("player.averageVaginalWetness()") < 4))]wet[else][if (isGoo())]slimy[else]gushing[/if][/if][/if] pussy. [/if][if ((0 == 0))]The monster slips [monster his] tongue out, jamming the end deep into your ass-hole and writhing its way right up inside you.[/if]

The Hellish Beast's frenetic oral stimulation has you moaning into the girl-jizz soaked folds of [monster his] cunt, driving you wild and sending your tongue swirling faster and faster through [monster his] sodden recesses. In turn this feeds the creature's sexual frenzy, causing [monster him] to [if (((cockTotal() > 1) && (0 == 1)))]reach out[if ((cockTotal() == 2))]with both [monster his] hands to grasp your [$ desc('cock', smallestCockIndex())][else][if ((cockTotal() == 3))]and grab hold of both of your other cocks[else]and grab hold of two of your other cocks[/if][/if] and begins to pump hard and fast.[else][if (((cockTotal() == 1) && (0 == 1)))][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasBalls())]caressing your [balls] with one hand whilst, with the other, [/if][if (hasVagina())][monster he] thrusts [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue.[else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate[else][if (isNaga())] reach out to your groin,[else] shove [monster his] hands between your legs, [/if][if (hasVagina())] and thrust [monster his] fingers past your pussy lips, wiggling and wriggling inside you alongside [monster his] tongue. [else][if (isNaga())] [monster he] runs [monster his] hands over your serpentine hips, before [else] [monster he] gropes roughly at your buttocks, [/if][/if]poking several fingers into your [butthole], searching out your prostate.[/if][/if][/if]

You lie beneath the Demon Soldier, sucking, licking, bucking and writhing. Tongue whirling and twirling as the [$ todo("monster.demonTitle()")] gropes and suckles at your flesh. The overwhelming musk of the abomination's sloppy fuck-hole and the mounting pleasure drive you rapidly towards your imminent orgasm. Judging by the way the Demon's soaking cunt is splashing infernal sex-fluids across your face the [$ todo("monster.demonTitle()")] must be nearing [monster his] own climax.

The Demon moans in [monster his] orgasm, [monster his] tongue [if (hasCock())]ripples around your [if ((cockTotal() == 1))]cock[else]cocks[/if], [/if][if (isHerm())]and [/if][if (hasVagina())]quivers all along the length buried in your snatch, [/if][if (isGenderless())]quivers all along the length buried in your ass, [/if][if ((isTaur() || (player.tallness >= 90)))][else][if ((0 == 1))][if ((thickestCockThickness() < 4.5))][monster his] throat vibrating around your phallic meat, [else][monster his] infernal mouth vibrating around your phallic meat, [/if][else][if ((0 == 2))]as [monster he] murrmurs incoherant groans of ecstasy into your pussy, [else][if ((0 == 0))]momentarily breaking the seal of [monster his] lips over your ass-hole to utter incoherent groans of ecstasy, [/if][/if][/if]building to a shuddering peak. Your hellish attacker's cooch spasms around your tongue, and a cascade of femme-jizz blasts you in the [face][if (monster_hasCock())], [monster his] bulging, bouncing demon-prick disgorging an almost continuous stream of pre-cum, giving way to a series of powerful jets of infernal sperm.[/if][/if]

The Demon Soldier jerks back [monster his] head, [if ((0 == 1))][if (((isTaur() || (player.tallness >= 90)) || (thickestCockThickness() >= 4.5)))]and the long ribbon of demonic tongue whips [if ((cockTotal() == 1))]around your cock[else]between your cocks[/if] [else]your dick slides from the Demon's throat, [if ((cockTotal() <= 2))]and the long ribbon of demonic tongue whips[if ((cockTotal() == 2))] around the base of your other cock[/if][else]between your other cocks[/if] [if (hasVagina())]slipping from your sodden cunt as it retracts into the hell-beast's mouth [/if][/if][else][if ((0 == 2))][monster his] tongue whips from your soaking hole, [else][monster his] tongue whips from your spit-slimed butt-hole, [/if][/if]as the sex-crazed monster shrieks with climactic release.

The sudden sensation of the demonic tongue [if (hasCock())]flashing around your cock[else]being snatched from your hole[/if] drives you past your limit, triggering your orgasm. Your [if ((hasCock() && (0 > 0)))][cocks][if ((cockTotal() > 1))] quiver and flail[else] quivers and flails[/if], [if ((cumQ() < 50))]spitting out long strands of sticky cum[else][if ((cumQ() < 250))]squirting gouts of pearlescent jizm[else][if ((cumQ() < 1000))]disgorging great, twirling ropes of spooge[else][if ((cumQ() < 2500))]fountaining a flood of sperm high[else]blasting a seemingly endless cascade of cum[/if][/if][/if][/if] into the air[if (hasBalls())] as your balls drain themselves of their own volition[/if][/if][if ((hasVagina() && (0 > 0)))][if (hasCock())] while at the same time, your [/if][if ((todo("player.averageVaginalWetness()") >= 4))]gushing cunt flutters as it erupts with a waterfall of girl-cum[else]soaking pussy flutters as it spurts and splatters girl-cum[/if][/if][if ((0 == 0))]quivering anus winks and flutters [/if]while your orgasm stampedes through you.

Almost unnoticed as you ride out the last of your climax, the [$ todo("monster.demonTitle()")] staggers to [monster his] feet as [monster his] own thunderous apex winds down and tries to wipe the sticky, sex-fluids smeared over [monster his] skin onto your [$ todo("player.clothedOrNaked(player.armorDescript(), player.skinDes")].[do fx sexReward("saliva", ((0 == 1) ? "Dick" : ((0 == 2) ? "Vaginal" : "Anal")))]

*"Well, this was an amusing enough diversion,"* muses the Demon Soldier, casually tossing your soiled [armor] to the ground. *"However, the last time I was late back from patrol the Captain gave me two days in the barrel. Not that it wasn't fun, in its own way, but still, I'd best get going. I don't want to give him an excuse to think up something more... creative. See you soon, I hope, heh heh heh."*

So saying, the Demon [if ((player.gems == 1))]pulls a classic dick move by taking your last gem, then[else][if ((player.gems > 1))]helps [monster him]self to a handful of Gems from your pouch, then[else]pouts as [monster he]notices how empty your gem pouch currently is, then[/if][/if] spreads [monster his] wings and, with a mighty heave, launches [monster him]self into the air. You raise your head just long enough to see the hell beast rise until [monster he]'s little more than a dot in the sky, then slump back into the dirt and finally pass out.[do stat cor += 1][do goto @camp]
