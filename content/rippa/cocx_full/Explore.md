<<<PACK>>>
<<<SCENE>>>
---
id: "explore_debug.do_explore_debug"
npc: "explore_debug"
image: null
gates: []
effects: []
choices: [{"label": "Monsters", "goto": "explore_debug.explore_debug_monsters"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/ExploreDebug.as:32"
todo: 0
---
**Monsters** &nbsp; combat each monster.

<<<SCENE>>>
---
id: "explore_debug.explore_debug_monsters"
npc: "explore_debug"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "explore_debug.explore_debug_monsters__anon170", "if": "(!((0 >= todo(\"allMonsters.length\"))))"}, {"label": "Skip", "goto": "explore_debug.explore_debug_monsters", "if": "(!((0 >= todo(\"allMonsters.length\"))))"}, {"label": "Heal", "goto": "explore_debug.explore_debug_monsters__anon175", "if": "(!((0 >= todo(\"allMonsters.length\"))))"}, {"label": "Go Back", "goto": "explore_debug.explore_debug_monsters", "if": "((0 > 1))"}, {"label": "Enough", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/ExploreDebug.as:131"
todo: 7
---
[if ((0 == 0))]**WARNING.** You are going to fight (probably) all the monsters. You won't be penalized for defeat or awarded for victory. Even though the monsters' victory and defeat events are removed, fighting certain quest monsters/NPCs through this debug scene may put their scenes into inconsistent state. 

[/if][if ((0 >= todo("allMonsters.length")))]You have fought every monster.[else]You are going to fight [$ todo("m.a")] [$ todo("m.short")].[/if]

<<<SCENE>>>
---
id: "explore_debug.explore_debug_monsters__anon170"
npc: "explore_debug"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/ExploreDebug.as:170"
todo: 0
---
Starting combat...[do combat m]

<<<SCENE>>>
---
id: "explore_debug.explore_debug_monsters__anon175"
npc: "explore_debug"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/ExploreDebug.as:175"
todo: 0
---
[do stat HP = maxHP()][do stat lust = 0]

<<<SCENE>>>
---
id: "gargoyle.gargoyles_the_show_now_on_wb_network"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "gargoyle.gargoyle_meeting2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:36"
todo: 1
---
You set off in search of new horizons, setting off from camp in a completely new direction than you've ever tried before.  Away from the parts of Mareth you have thus far discovered, much of the world seems to be a barren wasteland[if ((fn("desert.isDiscoveredOuter") > 0))], making even the desert seem healthy and full of life[/if].  Your trip soon begins to seem unproductive, having found no new areas of Mareth or any contact with its inhabitants.  You sigh and turn back towards camp.

However, soon you catch the faintest glimpse of **something** in the distance!  Squinting, you shield your eyes from the sun and try to discern the strange glint on the horizon, but it's simply too far away.  Well, whatever it is, it certainly merits a check – it could be anything, perhaps a city, [if ((statusv("TelAdre", 1) >= 1))]or the ruins of one of Tel'Adre's more distant neighbors, [/if]or (even) some demon enclave that needs destroying.  With a quick check of your [weapon], you begin the long trek towards the shimmer in the distance.

<<<SCENE>>>
---
id: "gargoyle.gargoyle_meeting2"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Don't Break", "goto": "gargoyle.dont_break_that_shit"}, {"label": "Break Chains", "goto": "gargoyle.break_ze_chains"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:56"
todo: 0
---
You finally close the distance between yourself and the strange structure, which begins to take shape ahead.  Though it's half-buried under what must be years of built-up sand and debris, you can clearly make out high stone walls supported by vaulted arches, broken every so often by the shattered remains of stained-glass windows and a pair of utterly destroyed oaken doors nearly hidden behind a row of tall marble pillars, many of which have long since crumbled.  High above the ground, you can see a pair of tall, slender towers reaching up to the heavens, one of which has been nearly obliterated by some unimaginably powerful impact, leaving it a stump compared to its twin.  From the rooftops, strange shapes look down upon you – stone statues made in the image of demons, dragons, and other monsters.

You arrive at the grounds around the ruins, cordoned off by a waist-high wrought-iron fence that surrounds the building and what once might have been a beautiful, pastoral garden, now rotting and wilted, its trees chopped down or burned, twig-like bushes a mere gale's difference from being tumbleweeds.  A few dozen tombstones outline the path to a gaping maw that was once the great wooden doors.  Seeing no obvious signs of danger, you make your way inside, stepping cautiously over the rubble and rotting debris that litters the courtyard.

It's quite dark inside, illuminated only by thin shafts of light streaming in from the shattered windows and sundered doors.  You can make out a few dozen wooden pews, all either thrown aside and rotting or long-since crushed, leading up to a stone altar and an effigy of a great green tree, now covered in graffiti and filth.  Stairs beside the altar lead up to the towers, and down to what must be catacombs or dungeons deep underground.

However, what most catches your eye upon entering the sanctuary are the statues that line the walls.  Beautifully carved gray stone idols of creatures, chimeras, and nearer to the altar, god-like beings, are each set into their own little alcove.  Unfortunately most have been destroyed along with the cathedral, each lying in a pile of its own shattered debris; some having whole limbs or other extremities broken off and carried away by looters, leaving them mere shadows of their former glory.

All of them but one.  In the farthest, darkest alcove you see a single statue that still seems intact. It is of a woman – well, more like a succubus than a human woman.  Though posed in a low, predatory crouch, she would normally stand nearly six feet tall, hair sculpted to fall playfully about her shoulders.  A pair of bat-like wings protruding from her back curl back to expose the lush, smooth orbs of her breasts, easily DD's on a human.  A spiked, mace-like tail curls about her legs that are attached to the pedestal upon which she's placed.  As you stand marveling at the statue's beauty, you cannot help but notice the slit of her pussy nearly hidden beneath her.  Oddly, it seems to have been carved hollow so that you could easily stick a few fingers inside if you so choose.[if ((player.lib >= 40))]  Maybe you could take this with you as a life-sized sex toy?[/if]

However, your attention is soon drawn from her body to the pedestal upon which she stands.  A pair of solid gold chains extend from the pedestal to her wrists, binding the statue.  You notice a plaque has been bolted to the pedestal, a feature not present on any of the other statues here.  Leaning down, you blow a sizable amount of dust from the plaque, revealing the following short inscription:

"*Break my bonds to make me tame.*"

You suppose you could break the chains on the statue.  But who knows what will happen if you do?[do flag FOUND_CATHEDRAL = 1]

**You have discovered the cathedral. You can return here in the future by selecting it from the 'Places' menu in your camp.**

<<<SCENE>>>
---
id: "gargoyle.dont_break_that_shit"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:85"
todo: 0
---
Oh, no.  Nope.  Nuh-uh.  Not going to happen.  You're not falling for that trick!  No, siree.  As soon as you chop those chains, it'll probably just come to life and try to kill - or rape - you.  Feeling rather smart, you turn on a heel and exit the cathedral – there's nothing else to see right now.

If you change your mind, you can always come back.  The statue's been here for decades, it can wait a while longer.

<<<SCENE>>>
---
id: "gargoyle.break_ze_chains"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "gargoyle.name_ze_gargoyle"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:95"
todo: 1
---
You swing your [weapon] up over your head and strike the chains.[if ((player.weaponName == "fists"))]  "*OW! Dammit, that hurt!*"  What the hell were you thinking!?  Still, looks like you got results...[/if]  An ear-splitting *SCHING!* echoes through the cathedral as shards of gold go flying.  You recoil, shielding your face from the surprisingly explosive force of the chains' shattering.  When the dust settles you cautiously lower your arms, giving you a good view of what lies – or rather, kneels – before you:

The gargoyle has stepped down from her pedestal, and now kneels as a supplicant before a king, forehead near the ground and weight rested upon her stone knuckles even as her massive wingspan unfolds behind her and her mace-like tail swishes rapidly behind her.  Slowly, the gargoyle raises her head to gaze upon you, her now ruby-red eyes staring into yours. Her smooth, nippleless breasts heave, once-stone hair falling forward in strands, fringing her smooth, angular face.  Her thin, gray lips slowly curl into a small, sultry smile as she says, just on the edge of hearing...

"*Master. My... Master.*"

You glance over your shoulder, but there's no one else here.  She must be referring to you!

"*What would you have of this one, Master?*" she asks, looking up at you expectantly.

Still cautious, you ask her what she is exactly.  Clearly she's no ordinary statue!

"*I am your humble servant, Master.  Your tool.  Your plaything.  Your toy.  Ask, and I shall obey.*"  She seems to pause for a moment, and adds in an emotionless whisper, "*this one would be honored to pleasure Master, if [if (gender() != 2)]he[else]she[/if] desires.*"

That raised more questions than it answered.  Taking things slow for now, you ask her name.

"*I... I am... I simply am.  What would Master call me?*"

<<<SCENE>>>
---
id: "gargoyle.name_ze_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "gargoyle.name_ze_gargoyle", "if": "((!(todo(\"CoC.instance.testingBlockExiting\"))) && (((todo(\"mainView.nameBox.text\") == \"\") || (todo(\"mainView.nameBox.text\") == \"0\"))))"}, {"label": "Funny Order", "goto": "gargoyle.give_gargoyle_a_funny_order"}, {"label": "Carnal Order", "goto": "gargoyle.carnal_order"}, {"label": "Talk", "goto": "gargoyle.first_gargoyle_talk"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:123"
todo: 12
---
[if (todo("CoC.instance.testingBlockExiting"))][else][if (((todo("mainView.nameBox.text") == "") || (todo("mainView.nameBox.text") == "0")))]**You must name her.**[/if][/if][do flag GAR_NAME = todo("mainView.nameBox.text")]"*[$ flag.GAR_NAME],*" she purrs, "*[$ flag.GAR_NAME], [$ flag.GAR_NAME].  Master has interesting taste.*"

She continues to kneel before you expectantly.  You suppose you could give her an order – perhaps something humorous, or perhaps something carnal – or maybe just talk to her, though as yet she seems a bit... odd.

<<<SCENE>>>
---
id: "gargoyle.gargoyle_starter_menu"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Funny Order", "goto": "gargoyle.give_gargoyle_a_funny_order"}, {"label": "Carnal Order", "goto": "gargoyle.carnal_order"}, {"label": "Talk", "goto": "gargoyle.first_gargoyle_talk"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:157"
todo: 0
---


<<<SCENE>>>
---
id: "gargoyle.give_gargoyle_a_funny_order"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Funny Order", "goto": "gargoyle.give_gargoyle_a_funny_order"}, {"label": "Carnal Order", "goto": "gargoyle.carnal_order"}, {"label": "Talk", "goto": "gargoyle.first_gargoyle_talk"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:166"
todo: 0
---
If she's so intent on playing the servant, you suppose you can play along.  Summoning up your most commanding voice, you snap, "*ROLL OVER!*"

To her credit, [$ flag.GAR_NAME] hesitates only for a moment before dropping to the floor and rolling belly-up, limbs upraised like a puppy in training.  Stifling a chuckle, you lean down and do just that, giving her a quick belly rub.  Her skin is cool to the touch, and impeccably smooth, as you might expect from a marble statue.  Seemingly pleased, [$ flag.GAR_NAME] scrambles back to a low crouch before you, awaiting your next command.

<<<SCENE>>>
---
id: "gargoyle.carnal_order"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Funny Order", "goto": "gargoyle.give_gargoyle_a_funny_order"}, {"label": "Carnal Order", "goto": "gargoyle.carnal_order"}, {"label": "Talk", "goto": "gargoyle.first_gargoyle_talk"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:174"
todo: 0
---
Well, well. [$ flag.GAR_NAME] seems willing to follow any order you give, no matter how carnal, and you could not help but notice her rather *arousing* attributes earlier.  Smirking wickedly, you command your new gargoyle to finger herself.

"*Master reminds me of the last master,*" she says quietly, almost coldly, but does not hesitate to flop onto her taut butt and spread her legs wide for you.  Easily, she slips three fingers into her slit, which stretches slightly to accommodate the insertion.  Watching you intently, she begins to rapidly piston her fingers in and out, masturbating to a rhythm near that to your [if ((player.cor < 40))]flustered[else]excited[/if] heartbeat.  The way she watches you, unblinking, as she fingers herself is rather unnerving, and you soon command her to stop.  She does so immediately, though with what you think might have been a sigh, and assumes a low crouch to await your next command.

<<<SCENE>>>
---
id: "gargoyle.first_gargoyle_talk"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Berate", "goto": "gargoyle.berate_the_gargoyle"}, {"label": "Reassure", "goto": "gargoyle.reassure_the_gargoyle"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:186"
todo: 0
---
You decide against giving [$ flag.GAR_NAME] an order for now.  Instead, you right a nearby toppled pew and seat yourself across from the crouching gargoyle, returning her intense stare with one of your own.

"*Why were you chained up?*" you finally ask, glancing at the shattered bonds on the ground.

"*Master found a new toy and soon grew tired of me.  Still, she did not want me stolen.*"

"*Your last master?*"

"*That is correct.*"

"*Who was. . . she?*"

"*She was. . . Master.*"[if (flag.SILLY_MODE_ENABLE_FLAG)]

"*You know 'master' is masculine, right?*"

"*Indeed.  Master was male, too.*"

"*But you just. . . Never mind.*"[/if]

"*Fine,*" you sigh.  Apparently she doesn't want to tell you, and you don't feel like pressing the issue just yet.  "*In that case, what happened here?*"

Suddenly, [$ flag.GAR_NAME] breaks the stare and looks away, as if in shame.  "*The demons' doom that even now blights Mareth took its toll here, too.  The people of a town no longer here believed they were safe under Marae's roof.  Protected.  Their faith was. . . Misplaced.*"

It seems the events that led to the cathedral's destruction weigh heavily on [$ flag.GAR_NAME]'s heart.  What do you do?

<<<SCENE>>>
---
id: "gargoyle.berate_the_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:209"
todo: 0
---
[if ((-(10) != 0))][do flag GAR_CONFIDENCE += -(10)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]A pillar of rage boils up inside you.  You are [name], Champion of Ingnam, you tell her, rising to your feet, fists clenched.  Your duty is the same as hers was, to protect your home.  And she failed.  She let all those people down.  You tell her that she's worthless, disgusting, a failure.

[$ flag.GAR_NAME] recoils, flinching from you in expectation of assault. Instead, you spit on the ground and start for the exit.  You shout over your shoulder for her to stay here and wallow in her failure until you deign to use her.

You storm out of the cathedral with a knot of disdain in your gut.  From behind you, you're not quite sure, but perhaps you heard "*I couldn't leave here if I wanted to.*"

<<<SCENE>>>
---
id: "gargoyle.reassure_the_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:221"
todo: 0
---
[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You can't help but feel sorry for the poor gargoyle.  It isn't hard to figure out what happened, and in truth, she reminds you a bit of yourself – and of the consequences if you ever fail.  You reach over and put a hand on her smooth, cold shoulder.  As reassuringly as you can, you tell her that you are [name], the Champion of Ingnam.  Your duty isn't entirely dissimilar to what hers was, while you hope you'll never know what she's gone through, you can certainly sympathize.

[$ flag.GAR_NAME] looks up at you, her ruby-red eyes shining in the dim hit of light in the cathedral.  You cup her cheek and give her a smile.  "*Come on, now,*" you reply, offering her a hand up.  "*Let's get out of here.*"

"*Master. . . I cannot.*" she says, again looking away from you.  "*Please, do not ask that of me.  I. . . I am still bound to this place.  Please, Master.  I shall never ask anything of you again.  Please.*"

Slowly, you nod, and ask her if she'll be all right here all by herself.  She gives you a little smile and says, "*Of course, Master.  Especially if... if you return.  You will return, Master?  Won't you?*"  She looks deeply into your eyes and huskily purrs, "*I can make it... pleasurable... if you do...*"

You rustle [$ flag.GAR_NAME]'s hair and assure her you will before you take your leave and return to camp.

<<<SCENE>>>
---
id: "gargoyle.return_to_cathedral"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((((time.hours <= 9) || (time.hours >= 18))) && ((player.lust >= 33)))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle", "if": "(((time.hours <= 9) || (time.hours >= 18)))"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((time.hours <= 9) || (time.hours >= 18))) && ((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3))))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance", "if": "(((time.hours <= 9) || (time.hours >= 18)))"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "((((time.hours <= 9) || (time.hours >= 18))) && (((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0))))"}, {"label": "Wake Her", "goto": "gargoyle.return_to_cathedral", "if": "(!(((time.hours <= 9) || (time.hours >= 18))))"}, {"label": "Use Her", "goto": "gargoyle.use_gargoyle_male_herm", "if": "(((!(((time.hours <= 9) || (time.hours >= 18)))) && ((player.lust >= 33))) && (hasCock()))"}, {"label": "Use Her", "goto": "gargoyle.use_her_gargoyle_female", "if": "((((!(((time.hours <= 9) || (time.hours >= 18)))) && ((player.lust >= 33))) && !(hasCock())) && (hasVagina()))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance", "if": "(!(((time.hours <= 9) || (time.hours >= 18))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:240"
todo: 4
---
[do flag FOUND_CATHEDRAL = 1][if ((roll("gargoyle.return_to_cathedral#0:0", 3) == 0))]You make your way back to the ruined Cathedral in the wastelands.  You notice some of the debris has been cleared away from the courtyard, and some of the windows have been boarded up.  [$ flag.GAR_NAME]'s obviously been working since you last left, trying to make the building more habitable.  With your path less obstructed than before, you enter.[else][if ((roll("gargoyle.return_to_cathedral#0:1", 2) == 0))]You spot the Cathedral in the distance, and see plumes of smoke rising. Alarmed, you ready your [weaponName] and rush over.  To your relief, however, you discover the burning objects are just a few dead imps that were looking for easy pillage, but found the Cathedral's newly-awoken protector instead.  Stepping around their charred corpses, you enter.[else]You wander into the Cathedral grounds, and are rather alarmed to see a pair of little green goblin sluts poking around outside, trying to cart off some of the stone tombstones for their nefarious schemes.  They see you approaching, however, and quickly flee – more interested in salvage than fighting or fucking today.  Chuckling to yourself, you enter.[/if][/if][if (((time.hours <= 9) || (time.hours >= 18)))]

In the dim [if ((time.hours <= 9))]early morning[else]late evening[/if] light streaming in from the broken windows, you see [$ flag.GAR_NAME] poking around some of the rubble, slowly but surely making efforts to repair the damage done to the Cathedral.  Seeing you, however, she immediately drops what she was doing and [if ((todo("gargoyleConfidence()") < 70))]kneels before you, head bowed low.[else][if ((todo("gargoyleConfidence()") < 99))]bows low before you, a small smile on her stone lips.[else]with a sexy sway of her hips, approaches you and lays a small but tender kiss upon your cheek before bowing her head to you.[/if][/if]

"*Master has returned,*" [$ flag.GAR_NAME] says [if ((todo("gargoyleConfidence()") > 50))]happily.[else]solemnly.[/if]  "*What would you have of me?*"[else]

Within the ruins, you can see [$ flag.GAR_NAME] perched atop her pedestal in a low, predatory crouch, much as you found her.  Waving a hand in front of her eyes, you confirm she's in some sort of dormant mode.  A simple touch from her Master could revive her[if ((player.lust >= 33))], or you could use her to satisfy your own urges, not unlike a life-size sex toy[/if].[/if]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_sex_menu"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Anal", "goto": "gargoyle.gargoyle_anal", "if": "((gender() == 1))"}, {"label": "Vaginal", "goto": "gargoyle.gargoyle_coochii_gets_plowed", "if": "((gender() == 1))"}, {"label": "Titfuck", "goto": "gargoyle.tit_fuck_the_gargoyle", "if": "((gender() == 1))"}, {"label": "Strap-On", "goto": "gargoyle.strap_on_gargoyle", "if": "((gender() == 1))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral", "if": "((gender() == 1))"}, {"label": "Tail Fuck", "goto": "gargoyle.tail_fuck_gargoyle_scene", "if": "((gender() == 2))"}, {"label": "Strap-On", "goto": "gargoyle.strap_on_gargoyle", "if": "((gender() == 2))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral", "if": "((gender() == 2))"}, {"label": "Anal", "goto": "gargoyle.gargoyle_anal", "if": "((gender() == 3))"}, {"label": "Vaginal", "goto": "gargoyle.gargoyle_coochii_gets_plowed", "if": "((gender() == 3))"}, {"label": "Titfuck", "goto": "gargoyle.tit_fuck_the_gargoyle", "if": "((gender() == 3))"}, {"label": "Strap-On", "goto": "gargoyle.strap_on_gargoyle", "if": "((gender() == 3))"}, {"label": "Tail Fuck", "goto": "gargoyle.tail_fuck_gargoyle_scene", "if": "((gender() == 3))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral", "if": "((gender() == 3))"}, {"label": "Strap-On", "goto": "gargoyle.strap_on_gargoyle", "if": "((gender() == 0))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral", "if": "((gender() == 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:294"
todo: 1
---
You approach [$ flag.GAR_NAME] and tell her you have some... pressure that needs relieving.[if ((todo("gargoyleConfidence()") <= 69))]  The gargoyle bows low before you, her face expressionless.  "*By your command, Master.  How would you have me?*"[else]  Her ruby-red eyes lock with yours and a sultry grin plays across her gray marble features.  She slides an arm around your waist and presses her sizable, surprisingly soft breasts against your chest.  "*How would Master have me?*"[/if]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_anal"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:332"
todo: 0
---
You tell her to get on all fours as you shed your [armor], unleashing your already-hardening cock.  Nervously, the gargoyle does as you command, quickly finding a clear bit of floor and getting on her hands and knees.  You kneel down behind her, peeling her taut ass-cheeks apart to reveal her tight slit and the marble ring of her tiny asshole.  Grinning, you slather up your forefinger with your tongue, lubing it up as best you can before pressing it to her backdoor.

[$ flag.GAR_NAME] makes a sharp little gasp as you push your finger into her.  You slide into her with surprising ease, reveling in how *cold* her interior is.  She's like ice inside!  You start thrusting your finger faster, trying to get her warmed up a little as your prepare her anus.  [$ flag.GAR_NAME] squirms and moans softly as you finger-fuck her bum, slowly changing from moans of discomfort to little gasps of pleasure.

Deciding you've gotten her more than ready, you grasp your [cock biggest] and push the head against her still-tight ass.  Her mouth forms a sharp "O" of pleasure as you grab her hips and push into her.  Though you've lubed her up plenty, her passage is still incredibly tight, and so cool inside it takes a force of will to keep your cock from wilting.  But all it takes is one look at her face over her shoulder, eyes rolled back in pleasure, to keep you thrusting in at full mast.[if ((cockLength(biggestCockIndex()) >= 50))]

Knowing full well the living statue doesn't have much in the way of anatomy, you continue to push more and more of monstrous manhood into [$ flag.GAR_NAME]'s asshole, watching with glee as her stomach begins to distend with the massive size of your prick.  Then her chest bulges, making her gasp in pain and clutch at her breast; that doesn't stop you, though.  With one mighty, massive thrust, you slam yourself up to the hilt in [$ flag.GAR_NAME]'s ass, and watch with glee as the head bursts out of her mouth, squirting pre and drool all over the floor.  The poor gargoyle makes a muffled scream and starts flailing around helplessly, trying to do *something* about the massive member now protruding from her mouth.

With gusto, you start hammering away at your living cock-sleeve, using her entire body as one great big ona-hole to take your gargantuan girth.  Resigned to her fate, [$ flag.GAR_NAME] slumps forward and grasps the head of your [cock biggest], giving you a handy through her mouth as her innards milk the rest of your shaft.

The sensation of fucking straight through the gargoyle proves to be too much, however, and you give yourself up to orgasm with one last, mighty thrust.  You cry out as your cum jets through her body and out her mouth, blasting across the floor just in front of her and leaving huge globs splattered across her face and chest.

Now sated, you put your hands on her butt and push her off your giant cock, causing her to go face-first into the sprawling pool of your cum on the floor.  With a chuckle, you pat the insensate gargoyle on the head and head back to camp.[else]

You spend a few minutes making short, slow thrusts into the gargoyle's ass, slowly working your way further and further inside her until you bottom out[if (hasBalls())], your balls slapping against her butt[/if].  "*M-Master,*" she pants, chest heaving after the experience.  You give her a playful push, leaving her face on the cold stone floor as you withdraw your cock to the tip from her cold stone insides.  She clenches up tight as you slam yourself back in, nearly making you cum on the spot.  Now you're the one moaning, and so decide to reward her with a sharp slap on the ass.  She makes a little squeak when you strike her, but she tightens up wonderfully, her anal passage trying to milk you as you withdraw.  You give her another swat as you push back in, and are treated to the same results.  Grinning, you pick up your pace, alternating between pounding her tight asshole and slapping her taut butt cheeks.

Soon, she's moaning again, this time all in pleasure, utterly enthralled in the assault you're laying onto her behind.  Her spiked tail and wings spasm and twitch wildly around you, a sure sign of her having given over to the pleasure of your rough buttfucking.  She's only able to keep up for a few minutes, however, before you feel her ass contracting hard upon your shaft, her muscles clamping down as her body prepares for a massive anal orgasm.  Pleased that your ministrations are close to bringing her to orgasm, you let yourself go, and quickly feel the tell-tale rush of seed up your shaft.  You hold out for just a moment more, until [$ flag.GAR_NAME] cries out with pleasure, letting loose a scream that echoes to the rafters.  You cum, too, shooting your jism up her ass in thick spurts that only serve to provide you further lubrication, letting you pound her hard until you've shot off every last bit of cum.

Utterly sated, you gently push [$ flag.GAR_NAME] off your cock.  She collapses on the floor, insensate, and soon is surrounded by a pool of your spooge leaking from her ass.  With a grin, you pat her on the head and collect your [armor] before heading back to camp.[/if][do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_coochii_gets_plowed"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:367"
todo: 1
---
You gently push [$ flag.GAR_NAME] onto her back and spread her long, marble legs, giving you a clear view of her tight little pussy.  You brush your hand along her thighs, making her gasp with the sensation as your knuckles run along her smooth, cool flesh.  Your fingers come to her small clit, and you caress her tiny pleasure buzzer, eliciting a tiny moan from the gargoyle.  Grinning, you give it another flick; [$ flag.GAR_NAME] squirms, trying to either enhance or end the sensation, you can't be sure.  You start to finger her clitty harder, creating little circles around it as you slip another finger into her tight passage.

You're rewarded for your efforts by [$ flag.GAR_NAME] bucking her hips into your hands, moaning, "*M-Master... please...*"  Not done teasing her yet, you put your other hand on her flat belly and start to crawl it up, tickling her as you make your way toward her sizable breasts.  You glomp onto one of them, giving it a rough squeeze as you drive your finger into her a little further than before.  "*Masterrrrr...*" [$ flag.GAR_NAME] whines, reaching up to stroke your cheek.  Deciding you've teased the poor girl enough, you prepare for the main course.

You pull your [$ desc('cock', smallestCockIndex())] from your [armor], letting it flop down atop her crotch.  Embarrassed, [$ flag.GAR_NAME] looks away as you rub the underside of your cock across her mons, spitting on it for a bit of extra lubricant.  You lean back, lining the tip of your cockhead with the gargoyle's tight slit, and press forward.  She lets out a sharp gasp as your cock presses against her, pushing it past her lips and finally slipping into her depths.

Though her opening was painfully tight, her inner passage expands easily around your cock, letting you slip in more and more of your dickmeat until you're buried [if ((cockArea(smallestCockIndex()) > 60))]as far as she can take you.[else]up to the hilt inside her.[/if]  Now that you're so deep in the gargoyle, you can see her visibly trembling, panting with pleasure.  Leaning down, you cup her cheek and plant a kiss on her thin lips.  She returns it eagerly, letting your probing tongue in to play with hers.  Mid-kiss, she wraps her arms and legs around you, holding you close against her heaving chest.

You start to thrust against her, making short, fast strokes in and out of her cool passage.  Soon, you're both moaning with pleasure as you change the tempo, switching to long and hard pumps that make the Cathedral echo with the sound of your hips slapping into [$ flag.GAR_NAME]'s raised asscheeks.  She can only hold on to you tighter, biting her lower lip, eyes closed, as you start to well and truly pound her.

To your dismay, you feel the tell-tale clenching in your gut, signaling your impending orgasm.  You clutch at [$ flag.GAR_NAME]'s shoulders as you slam into her one last time, as far as you'll go, and shoot out the first of your load.  The sensation of your thick, hot jizz exploding into her sets the gargoyle off as well: she rolls her head back and lets out a soft scream, crunching down on your cock until you're afraid it's going to burst.  You bury your face in her neck and let her milk your cock for all it's worth, until your spooge threatens to overflow and pool on the ground.

The two of you lay there for a while after, until your [$ desc('cock', smallestCockIndex())] has deflated and you've both stopped panting from exertion and pleasure.  Giving her another kiss, you pull out of her cold depths – now significantly warmer thanks to your passion – and stuff your dick back into your armor.[if ((todo("gargoyleConfidence()") >= 70))]  Before you can stand, though, [$ flag.GAR_NAME] hugs her arms tightly around you pulling you down on top of her and mashing your face between her soft tits.[/if]

"*Thank you, Master,*" she says, running a hand through your [hair].  "*That was wonderful.*"

You give her a pat on the head and head on back to camp.[do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.tit_fuck_the_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:398"
todo: 1
---
You situate yourself on a pew and spread your legs.  You pat your thighs, telling [$ flag.GAR_NAME] to sit between your legs as you fish out your [cock biggest].  She approaches, hesitantly placing herself on the floor between your legs as you recline and stroke your shaft to full hardness.  You let the gargoyle sit there, watching you wide-eyed as you continue to masturbate.  Though you're only preparing for the main act, you can't help but enjoy the sensation of such a basic sexual act, made all the more pleasurable by the creature at your feet, her face barely an inch from your cock's head as you stroke yourself.

Once you're satisfied at your cock's rigid hardness, you tell [$ flag.GAR_NAME] to put those big, soft tits of hers to work.  "*M-Master?*" she gasps, making a cute little "o" with her mouth just an inch from your shaft.  You repeat the order, and giver her a thump on the nose with your cock for emphasis.  Shyly, she cups her D-cups and leans into you, squeezing your [cock biggest] between them.

With a little encouragement, [$ flag.GAR_NAME] starts to rise and fall on her knees, dragging your shaft through her soft, cool mounds.  With a pleasured sigh, you reach down and stroke her hair, petting the girl as she begins to slowly but steadily titfuck you.  Still mumbling encouragements, you sit back and let the pleasure run over you, reveling in the incredible softness of her sizable chest massaging your cock, making steady progress toward stroking the cum out of you.

Suddenly, you feel an overwhelming wetness on your cock.  You look down, expecting to see pre flowing freely from you, but are instead greeted with the sight of [$ flag.GAR_NAME] sliding the tip of your cock into her mouth, starting to fellate you on top of the tittyfuck.  You give her a few more words of encouragement and press her head down further onto your shaft, forcing her to take all that's left over from her breasts.  Despite her marble nature, her mouth is moist and surprisingly warm, and her long tongue is quick to wrap around your [cock biggest], wringing it in time with her chest-thrusts.

Seeing no reason to hold back, you relax as much as possible and lose your mind in the pleasure of dual stimulation.  You soon find yourself gasping softly as she works her soft tits around your cock and teases your now-dilating urethra with her tongue.  You soon feel your guts churning and your dick stiffening even more – here it comes!

You grab [$ flag.GAR_NAME] and push her down hard, slamming your cock down her throat as you cum.  A human would surely have choked with this maneuver – instead, [$ flag.GAR_NAME] squirms and flails, but you can see and feel her swallow your cum as it pours into her mouth, her throat massaging your flaring head, milking it harder than any tit-job ever could have.  Once her face has been ground into your pubes, you buck your hips sharply, thrusting into her throat as the last of your jizz spurts out and down her gizzard.

By the time you're done, [$ flag.GAR_NAME]'s face is an utter mess, with white lines trickling down her cheeks.  You drag your [cock biggest] out of her with a wet POP, unleashing a dam of jizz that quickly leaks out of her agape mouth to stain her breasts and belly.  You chuckle at the sight[if ((todo("gargoyleConfidence()") >= 70))], and to your surprise, so does [$ flag.GAR_NAME][/if].

"*Was that... pleasing, Master?*" she asks innocently.

You give her a little pat on the head and tell her it was more than pleasing.  Gratified, the little gargoyle sets to slurping up your cum as your clean yourself up and head back to camp.[do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.strap_on_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:426"
todo: 1
---
Giving a quick look around the ruins, you tell [$ flag.GAR_NAME] to go find something that can bring you two a little *closer*.

"*Closer?*" she asks, confused.  You roll your eyes and tell her to grab the holy rod sitting on the altar and put it through a leather strap.  She hesitates for a moment, but dutifully does as you ask, returning a moment later with the smooth, silver cylinder and a leather thong.  With a bit of work, you've created a simple strap-on out of the holy rod, and instruct [$ flag.GAR_NAME] to put it on.  Now she's getting it!  The gargoyle slips into the leather, giving a cute little shiver as one end of the rod slips inside her.  Before she has a chance to recompose herself, you grab her rod-cock in one hand and give her a gentle push with the other.

She lays down with you atop her, straddling her waist as you stroke her rod, rewarded with sharp pleasure-gasps from the statue-girl.  You're hardly stimulating her pussy with these actions – she must be able to feel *through* the rod, as if it were a real cock.  Amused, you start to jerk the rod off, sliding it through your clenched fist with slow, measured strokes.  [$ flag.GAR_NAME] squirms under the pleasurable attention, and is soon groping her big breasts and bucking her hips into your fists, shoving more of her rod-cock into your hand with each of your jerks.

"*Well, someone's enjoying herself,*" you tease, and immediately [$ flag.GAR_NAME] freezes, her mouth agape with embarrassment.  With a little laugh, you give her a pat on the thigh and start to strip out of your [armor].  But you can't just leave [$ flag.GAR_NAME] without SOME stimulation: [if ((((!(isTaur()) && !(isGoo())) && !(todo("player.isDrider()"))) && !(isNaga())))]you reveal your leg first, moving slowly and sensually, giving her a tantalizing look at your nethers before hiding them again.  With a wide grin, you creep your foot up to her thighs and gently run your heel along her smooth, tender flesh.  You come to the base of her rod, standing stark straight in the air like a flag-pole.  As you strip, you grasp her cock between your big and second toe, sliding them up the smooth shaft to the tip.  [$ flag.GAR_NAME] moans, rolling her head back as you start to foot-fuck her cock, slowly putting more and more pressure on the steel member until it's pressed against her belly.  Your heel takes over, running quickly along the underside of her cock as you finally rid yourself of your [armor].[else]you giver her a good show, putting on a brief striptease for the gargoyle.  You strip your [armor] slowly, sensually, showing only the barest hints of your privates until the last moment, when the last piece of your clothing falls to the floor.[/if][if (hasVagina())]

[$ flag.GAR_NAME] is panting with lust by the time you're done teasing and stripping for her. Now nude, you drop back to your knees over her holy rod-cock, straddling her hips and lining her up with your [vagina]. You lower yourself until the tip of the rod is pressing against your lower lips – you're pleasantly surprised by the warm tingling sensation that quickly spreads out around the point of contact, and your cunny responds immediately by letting loose a little trickle of moisture that beads down on the gargoyle's shaft.

Without further ado, you drop down on the strap-on, lowering yourself onto the tingling metal rod until your groin is pressed against [$ flag.GAR_NAME]'s.  She, all the while, is biting her lower lip and whimpering with pleasure as your [vagina] swallows her length. Once you've taken all she has to offer, you begin grinding your hips against her, rocking back and forth atop the gargoyle.  To your surprise, [$ flag.GAR_NAME] grabs you, squeezing her long fingers into your [hips] and pulling you up, almost off her rod. You decide to go with it; you grab her tits for support and start to bounce on her cock.[do fx cuntChange(15, true, true, false)]

Soon, you're both moaning with pleasure, bucking and thrusting your hips to meet each other as you continue to ride [$ flag.GAR_NAME]'s strap-on.  However, you can feel the clenching sensation of a coming orgasm building in your gut, and if the strained panting of your partner is any indication, she isn't far behind.  You start bouncing faster, increasing to a wild pace as your cunt contracts on the metal rod inside it, trying to milk the fake cock as waves of pleasure roll over you.  You don't let up throughout the orgasm, quite literally riding it out until [$ flag.GAR_NAME] lets out a high-pitched shriek and grabs your back, smashing your face into her tits and holding you tight as she, too cums.  Suddenly she's the one pounding you, thrusting her hips into your [vagina].

By the time she's done, both your hips and thighs are spattered with your sweat and girlcum. Still panting from the ordeal, you slowly drag yourself off of [$ flag.GAR_NAME]'s cock and roll onto your back, exhausted. By the time you've recovered enough to stumble to your feet, [$ flag.GAR_NAME] is fast asleep beside you, snoring cutely, her metal cock still standing straight up in the air.  You give her a gentle pat on the thigh and get dressed, leaving the gargoyle snoozing peacefully as you head back to camp.[else]

[$ flag.GAR_NAME] is panting with lust by the time you're done teasing and stripping for her. Now nude, you drop back to your knees over her holy rod-cock, straddling her hips and lining her up with your [asshole].  You lower yourself until the tip of the rod is pressing against your clenched backdoor – and you're pleasantly surprised by the warm tingling sensation that quickly spreads out around the point of contact. Your anus responds immediately by utterly relaxing, letting just the tip of [$ flag.GAR_NAME]'s strap-on slide inside you.

Without further ado, you drop down on the strap-on, lowering yourself onto the tingling metal rod until your ass is pressed against [$ flag.GAR_NAME]'s thighs.  She, all the while, is biting her lower lip and whimpering with pleasure as your ass swallows her length.  Once you've taken all she has to offer, you begin grinding your hips against her, rocking back and forth atop the gargoyle.  To your surprise, [$ flag.GAR_NAME] grabs you, squeezing her long fingers into your [hips] and pulling you up, almost off her rod.  You decide to go with it; you grab her tits for support and start to bounce on her cock.[do fx buttChange(15, true, true, false)]

Soon, you're both moaning with pleasure, bucking and thrusting your hips to meet each other as you continue to ride [$ flag.GAR_NAME]'s strap-on.  However, you can feel the clenching sensation of a coming anal orgasm building in your gut, and if the strained panting of your partner is any indication, she isn't far behind.  You start bouncing faster, increasing to a wild pace as your hole contracts on the metal rod inside it, instinctively trying to force out the intruder, but only serving to let waves of pleasure roll over you.  You don't let up throughout the orgasm, quite literally riding it out until [$ flag.GAR_NAME] lets out a high-pitched shriek and grabs your back, smashing your face into her tits and holding you tight as she, too cums.  Suddenly she's the one pounding you, thrusting her hips into your [asshole] until you've both cum, hard, clutching each other as orgasmic pleasure slams through you.

Still panting from the ordeal, you slowly drag yourself off of [$ flag.GAR_NAME]'s cock and roll onto your back, exhausted. By the time you've recovered enough to stumble to your feet, [$ flag.GAR_NAME] is fast asleep beside you, snoring cutely, her metal cock still standing straight up in the air.  You give her a gentle pat on the thigh and get dressed, leaving the gargoyle snoozing peacefully as you head back to camp.[/if][do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.tail_fuck_gargoyle_scene"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:466"
todo: 1
---
Without warning, you grab [$ flag.GAR_NAME]'s thick, spiked tail and give it a playful yank.  She lets out a surprised "*EEP,*" but settles down after you tell her to cop a squat and stiffen it up.  Obediently, she assumes a low crouch and stiffens her tail into a "U" shape between her legs, its tip pointed straight up between your belly and her face.  You ruffle her hair and strip out of your [armor], soon standing nude before the gargoyle.  At a command from you, the brutal stone spikes protruding from her tail's tip retract, leaving the appendage a smooth, cool surface.

With a little balancing help from a nearby pew, you balance yourself over the narrow tip of her tail and slowly lower yourself down upon it.  The tip slips through your lower lips easily, its stone cold surface sending a chill up your spine as you slide down the gargoyle's shaft.[do fx cuntChange(15, true, true, true)]You shudder as you finally bottom out on her tail, taking it until your cunt is almost painfully stretched by her ever - thickening tail and you can feel the tip pressing against the entrance to your womb.

Now firmly inside your depths, [$ flag.GAR_NAME] begins to wiggle her tail inside you, slithering a few inches in and out of your [vagina].  Encouraging her, you grasp her shoulders for support and push your cunt a little closer to her face.  Taking the hint, she snakes out her long tongue and gives your clitty a little flick, eliciting an immediate gasp of pleasure from you.  She's soon engaging in a double-assault on you, suckling on your [clit] one moment, and ramming her tail into your [vagina] the next.

Just as you feel your body begin to tense up in preparation for orgasm, the gargoyle slips her hands around your waist.  You're about to ask what she's doing when you feel a finger pressing up against your [asshole].  With her oral ministrations, it's hard to relax your sphincter to allow her entrance, but when she does finally get in, the feeling of her cold, smooth finger traveling up your rectal passage is incredible.

Before you can get used to the anal intruder, your eyes have rolled back in your head with pleasure.  Girlcum spurts from your cunt, splattering [$ flag.GAR_NAME]'s face with your juices as you cum.  Your holes squeeze down on her appendages, trapping them inside you as your ride out the orgasm, bouncing on her rigid, rapidly-moistening tail until your body settles down.

When you've finished, you carefully extricate yourself from the gargoyle's tail and, a bit bow-legged, gather up your [armor].  By the time you're dressed, [$ flag.GAR_NAME]'s cleaned herself off and is eagerly awaiting some token of your approval.

"*Was Master satisfied?*" she asks[if ((todo("gargoyleConfidence()") > 70))] with just a hint of a smile[/if].

You rub her head and tell her that oh, yes you were. You leave her with a gratified smile on her thin lips.[do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.use_gargoyle_male_herm"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:494"
todo: 0
---
You approach the motionless statue with a lustful look in your eye. Quickly, you strip out of your [armor] and circle around the frozen girl.  With some effort, you're able to lift her heavy, spiked tail out of the way, revealing the tight cunt hidden between her legs.  You drop to your knees behind the gargoyle and bury your face in her crack, slurping at her vag, getting it nice and moist in preparation for your cock.

To your surprise, the gargoyle does not even respond to your tongue as you slide it inside her.  She's completely motionless – even the walls of her love canal are still as you spread your saliva around inside her.  After a few minutes of preparation, you grab your [cock biggest] and slide on home.  Despite her natural tightness, it's relatively easy going thanks to the liberal lubrication you applied moments ago, and soon you're buried up to the hilt inside the gargoyle.  You give a few quick thrusts into her tight, smooth hole that quickly build up to a fast, hard fucking.

But you aren't quite satisfied just pounding an insensate hole.  Knowing that you have the power to "revive" [$ flag.GAR_NAME] through touch, you decide to put this to rather devious use.  You reach around her body and grab one of her breasts, giving it a few hard squeezes until you hear the faintest gasp from the little gargoyle.  You release it immediately.  Your hand switches down to her taut ass and gives it a loud swat.  You repeat the action twice, and finally feel her cunt contract – just a bit – around your shaft.  You switch your attentions down to her thighs, gently running your hands along both expanses of gray skin beneath your thrusting [cock biggest].  You feel her shudder, ever so slightly, but just as she's on the verge of reviving, you pull back your hands.

You return to thrusting into her, going fast and furious as your pleasure climbs steadily towards climax.  Only when you're bursting over the threshold of orgasm do you lay your hands on [$ flag.GAR_NAME] again, grabbing her ass and giving one last massive thrust into her, shoving your [cock biggest] in to the hilt.  You cum inside her just as she awakens, moaning lustily into her ear as spunk drizzles out around your member.

"*M-Master?*" [$ flag.GAR_NAME] gasps, giving a full-body shudder as you slowly pull out from inside her.  Your cum drools out of her snatch and pools beneath her.  Playfully, you jam your fingers up between her legs, damming your sperm inside her.  To your glee, this simple act sends [$ flag.GAR_NAME] right over the edge: convulsing, she collapses on the floor with a heavy THUNK!

You give the gargoyle a little pat on the head for a job well done before heading on out.[do fx orgasm()][do stat sens += -(1)]

<<<SCENE>>>
---
id: "gargoyle.use_her_gargoyle_female"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:511"
todo: 0
---
You casually strip out of your [armor] and start to tease your cunt as you circle around the crouching gargoyle.  You lament her lack of male genitalia, but that will by no means stop you from sating your lust on the gargoyle.  You grab her tail, itself only just flexible enough to reposition thanks to her rigor-mortis-like state, and bend its tip to face straight up.

With a harsh squeeze, the heavy stone spikes on the tip of her tail retract, leaving her tail as unnaturally smooth as the rest of her.  You adjust her tail to just the right height for you, and slide down onto her.  It's easy going, thanks to her tail's sculpted smoothness, and soon you're bottomed out deep enough to feel the pointed tip trying to force its way into your womb.  You moan lewdly as you buck your hips on her appendage, starting to ride it like a big, fat cock.

Completely insensate, [$ flag.GAR_NAME] remains in her low crouch ahead of you, not so much as breathing.  Still, she stretches you nice and wide as your bounce on her tail, spearing yourself over and over again on her smooth appendage.  By way of reward, you reach forward and slip a few fingers into her cool, tight cunny.  She can't respond as such, but you're confident she can still feel you sliding your fingers inside her, pushing in for each bounce you make atop her meaty tail.

You're pleased to note that the gargoyle's tail is now dark and wet thanks to the liberal streams of lubricant pouring from your [vagina].  Now you're practically sliding on [$ flag.GAR_NAME]'s tail, riding toward inevitable orgasm.  You cum at the apex of a bounce, slamming yourself down hard upon [$ flag.GAR_NAME]'s tail until her tip breaches the entrance to your womb.  You scream in ecstasy, squirting your girl-cum freely onto the gargoyle's tail, back, and legs until you're completely and utterly spent.

Contented, you spend a few minutes recovering before slowly dressing back up into your [armor]. You head on out, making sure to give [$ flag.GAR_NAME] a little pat on the head on your way out.[do fx orgasm()]

<<<SCENE>>>
---
id: "gargoyle.ritual_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Body", "goto": "gargoyle.body_ritual"}, {"label": "Mind", "goto": "gargoyle.mind_gargoyle_ritual"}, {"label": "Banish", "goto": "gargoyle.banishment_gargoyle_ritual", "if": "((status.Infested || fn(\"exgartuan.anyPresent\")))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:527"
todo: 1
---
[if ((flag.RITUAL_INTRO == 0))][do flag RITUAL_INTRO = 1]You note that the sanctuary's altar has been cleared of rubble, and a number of candles have been lit upon it. Resting atop the flat stone surface is a simple iron bowl filled with what appears to be water. Curious, you ask [$ flag.GAR_NAME] what she's been up to.

"*Long before Master came, I watched over the parishioners and their faith. They performed strange sacraments and rituals to purify the body and dispel evils. [if ((todo("gargoyleConfidence()") < 50))] Forgive my impertinence, but[/if] I thought perhaps Master might someday have need of these rites, and prepared them for you.  I know a ritual to purify the body, another to purify the mind, and a third that banishes evil creatures and spirits, though I warn you: cleansing the body can best be done through pain, and banishment may be as... invasive... as the possession itself.  Does Master have need of these?*"[else]You walk to the church's alter, shortly followed by [$ flag.GAR_NAME].  You ask her if she's still able to perform the church's Rituals, to which she replies "*Of course, Master.  Do you have need of one?*"[/if]

<<<SCENE>>>
---
id: "gargoyle.body_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Nothing", "goto": "gargoyle.no_reaction_to_body_ritual"}, {"label": "Cuddle", "goto": "gargoyle.gargoyle_cuddle_after_body_ritual"}, {"label": "Revenge", "goto": "gargoyle.gargoyle_revenge_after_body_ritual"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:551"
todo: 2
---
You tell [$ flag.GAR_NAME] that you could stand to reverse some of the corruption that has affected your body.  With an solemn nod, she takes you to a side alcove near the altar and instructs you to spread your arms and legs.  Hesitantly, you do so, and from the floor and ceiling [$ flag.GAR_NAME] produces leather straps with rough looped straps.  Before you can react, she binds your arms and legs, spreading you eagle against the cold stone wall.

"*With pain comes purity,*" [$ flag.GAR_NAME] says, so quietly you can barely hear her.  "*Prepare yourself, Master,*" she adds, and your heart nearly skips a beat when you hear the crack of a whip behind you.  Oh, shit, this is going to hu-CRACK!  You see stars as white-hot pain arcs through your body, making you scream into the wall.  You can feel the burning streak left across your back by the bullwhip, throbbing mercilessly in the moments before CRACK!  She hits you again, throwing you forward against your bonds with the force of the blow.

Over your ragged, pained breathing, you can just hear [$ flag.GAR_NAME] chanting: "*With pain comes purity... CRACK!  With agony comes enlightenment... CRACK!  Through torment comes holiness... CRACK!*"  The last crack of the whip leaves you groaning, breathless, sagging in your bonds. Somehow, though, you do feel... cleaner?  Like a weight was just lifted from your heart.  And you know you're going to be thicker-skinned after that!  Quietly, reservedly, [$ flag.GAR_NAME] releases you from your bonds, and you stagger into her waiting arms.  She helps you over to the altar and lays you down, letting you rest after your ordeal.  She stands over you, watching you pant and gasp.  You suppose you could get some vengeance for her brutality – or you could be kind.  What do you do?[do stat sens += -(2)][do fx takePhysDamage(round((maxHP() / 2)))]

<<<SCENE>>>
---
id: "gargoyle.no_reaction_to_body_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:581"
todo: 0
---
You simply lie still and try to recover from [$ flag.GAR_NAME]'s "gentle ministrations."  After a few minutes, you've caught your breath and, gathering your possessions, make your way out of the Cathedral without another word.  Damn, you're sore.

<<<SCENE>>>
---
id: "gargoyle.gargoyle_revenge_after_body_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:590"
todo: 0
---
Seeing [$ flag.GAR_NAME] just standing over you, gloating, causes you to sneer and lash out.  You strike her dead-center in the chest, throwing her back against the tree-idol at the church's head.  She slumps to the floor, looking meekly away from you.  While she's stunned, you gather your [armor] and stagger out of the Cathedral.[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_cuddle_after_body_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:600"
todo: 0
---
Despite the pain she's caused you, you know [$ flag.GAR_NAME] did it at your command – and hell, it could only have helped you.  Before she can react, you reach up and pull the gray gargoyle down into a kiss, pressing firmly against her soft, cold lips.  She makes a cute little gasp, but soon relaxes into your hold, allowing you to shift her weight so that she's nearly lying atop you.  You sigh contentedly and wrap your gargoyle in a tight hug, holding her close for the few minutes it takes you to recover.  When you're feeling up to it, you rustle her hair and thank her for her... gentle ministrations.  If she could blush, you're sure she would be as she looks upon you with gleaming fiery eyes.  You gather your belongings and exit the Cathedral.[if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.mind_gargoyle_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:610"
todo: 0
---
You tell [$ flag.GAR_NAME] that you've been plagued with dirty thoughts, and would like to undo some of the corruption that's spread to your mind.  [$ flag.GAR_NAME] nods respectfully and tells you to kneel before the altar. You do so, assuming a low, supplicating stance before the tree-idol at the Cathedral's head as the gargoyle picks up the bowl of water and raises it on high.

"*Blessed is [if (gender() != 2)]he[else]she[/if] who seeks purity,*" she says, closing her eyes and bowing her head, "*Blessed is [if (gender() != 2)]he[else]she[/if] who seeks wisdom; and blessed is [if (gender() != 2)]he[else]she[/if] who lusts after holiness and virtue before pleasures of the flesh.*"  [$ flag.GAR_NAME] brings the invocation to a quiet close, and rests the bowl back upon the altar. "*Drink of this, Master,*" she says, offering you the bowl, "*and be healed of mind.*"

You do so, taking a long draught of the holy water.  By the time you've set the bowl down, you feel light-headed, as if a fog has receded from your mind.  You gasp happily, able to think more clearly than you have in days.  You thank [$ flag.GAR_NAME], give her a pat on the head, and head back to camp with a skip in your step.[do stat lust += -(10)][do stat cor += -(0.5)][do fx fatigue(50)]

<<<SCENE>>>
---
id: "gargoyle.banishment_gargoyle_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Nothing", "goto": "gargoyle.dont_freak_out_after_banishment"}, {"label": "Cuddle", "goto": "gargoyle.cuddle_for_banishments"}, {"label": "Revenge", "goto": "gargoyle.get_revenge_for_banishments"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:625"
todo: 4
---
Talking about [$ flag.GAR_NAME]'s rituals, you explain that you seem to have picked up [if (fn("exgartuan.anyPresent"))]a hitchhiker[else]some hitchhikerss[/if] in your travels, and would like to rid yourself of them.  She tells you to strip and brace yourself against the altar.  "*Unfortunately, as you have been invaded, so too is this a very... invasive ritual.*"  You nod your assent – you really want to get [if (fn("exgartuan.anyPresent"))]this bastard[else]these bastards[/if] out of your system.

From beneath the altar, [$ flag.GAR_NAME] withdraws what looks like a perfectly cylindrical dildo, covered with dozens of dark, dimly-glowing blue runes.  Slowly, she makes her way around you and kneels behind your [butt].  "*Take a deep breath, Master, and relax yourself.  It will be better this way.*"

You try your best to relax yourself, though as soon as you make any headway, you feel an intense, invasive pressure against your [asshole].  You take a deep breath, grit your teeth, and force yourself to relax.  The smooth holy rod slips in, forcing its way inexorably into your anus.  You feel a burning sensation begin to spread throughout your body, creeping outward from your asshole like little tendrils of fire.

"*Do not worry, Master,*" [$ flag.GAR_NAME] says[if ((todo("gargoyleConfidence()") >= 50))] soothingly, using her free hand to stroke your thighs[/if].  "*The pain is necessary.  Everything will be all right.*"

Still, you can't help but hiss in agony as the holy burn spreads through you, seeping into your vulnerable gentials and sensitive chest.[if (fn("exgartuan.anyPresent"))]  Booming from within you, you hear the demon's voice: "*Hey!  What the shit is this!?  What're you doing? Fucking stop, you ingrate!*"[else]  Gratifyingly, however, you can feel the infestation within you squirming and writhing, desperately seeking escape.[/if]

Suddenly, the holy rod jammed up your [asshole] makes a loud hissing sound, and withdraws.  Panting, you collapse to the ground, gripping your gut.  It's over, and you feel... alone.  The [if (fn("exgartuan.anyPresent"))]creature within you has[else]creatures within you have[/if] been absorbed and purged by the rod, which [$ flag.GAR_NAME] proceeds to chuck out a window.  Hopefully she has more, in case you ever get [if (fn("exgartuan.anyPresent"))]possessed[else]infested[/if] again.

Still panting and gasping from your ordeal, you notice [$ flag.GAR_NAME] looming over you, smiling.  You could be a dick for all that pain she caused you, or thank her for helping you.[if (fn("exgartuan.dickPresent"))][if (!(todo("boobsPresent()")))][do fx removeStatusEffect("Exgartuan")][else][do fx addStatusValue("Exgartuan", 1, -(1))][/if][else][if (fn("exgartuan.boobsPresent"))][if (!(todo("dickPresent()")))][do fx removeStatusEffect("Exgartuan")][else][do fx addStatusValue("Exgartuan", 1, -(2))][/if][else][do fx removeStatusEffect("Infested")][/if][/if][do fx takePhysDamage(round((maxHP() / 3)))][do fx fatigue(10)]

<<<SCENE>>>
---
id: "gargoyle.dont_freak_out_after_banishment"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:672"
todo: 0
---
You simply lie still and try to recover from [$ flag.GAR_NAME]'s "gentle ministrations. " After a few minutes, you've caught your breath and, gathering your possessions, make your way out of the Cathedral without another word. Damn, you're sore.

<<<SCENE>>>
---
id: "gargoyle.get_revenge_for_banishments"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:681"
todo: 0
---
Seeing [$ flag.GAR_NAME] just standing over you, gloating, causes you to sneer and lash out.  You strike her dead-center in the chest, throwing her back against the tree-idol at the church's head.  She slumps to the floor, looking meekly away from you.  While she's stunned, you gather your [armor] and stagger out of the Cathedral.[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.cuddle_for_banishments"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:691"
todo: 0
---
Despite the pain she's caused you, you know [$ flag.GAR_NAME] did it at your command – and hell, it could only have helped you.  Before she can react, you reach up and pull the gray gargoyle down into your lap, hugging her around the waist and putting a quick kiss into the nape of her neck.  Giggling, she wraps her tail around you, giving you a gentle squeeze as she nuzzles into your chest.  You stay like that for a few minutes, cuddling the cute gargoyle, but eventually you know you need to check on things back at camp.  When you're feeling up to it, you rustle her hair and thank her for her... gentle ministrations.  If she could blush, you're sure she would be as she looks upon you with gleaming fiery eyes.  You gather your belongings and exit the Cathedral.[if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_kinky_rituals"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Body", "goto": "gargoyle.kinky_body_ritual"}, {"label": "Mind", "goto": "gargoyle.mind_ritual_pervy"}, {"label": "Banish", "goto": "gargoyle.banish_perv_ritual", "if": "((fn(\"exgartuan.anyPresent\") || status.Infested))"}, {"label": "Leave", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:700"
todo: 0
---
[if ((flag.KINKY_RITUALS_SPOKEN == 0))]You broach the subject of rituals to your gargoyle and are met with a surprisingly coy smile from her.  You ask her what's on her mind, to which [$ flag.GAR_NAME] chuckles and says, "*I've been thinking, Master. If you so desire, it may be possible to... enhance... the rituals that I've been using.*"

You ask her exactly what she has in mind.

"*The last Master was obsessed with pleasures of the flesh, and when she learned I was able to perform spiritual rituals, designed corrupted versions of them to fit her tastes.  If you'll allow it, I believe I can strike a middle-ground – making the rituals more pleasurable to us both, without the corrupting influence.  Would Master be interested in attempting one with me?*"[else]You walk to the church's alter, shortly followed by [$ flag.GAR_NAME].  You tell her you need one of her holy rituals, but that you'd prefer to have some fun as well.  Grinning, she says, "*It would be my pleasure, my Master. What shall we do?*"[/if]

<<<SCENE>>>
---
id: "gargoyle.kinky_body_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:722"
todo: 0
---
You tell [$ flag.GAR_NAME] that you could stand to reverse some of the corruption that has affected your body.  With an eager nod, she strips you down, takes you to a side alcove near the altar and instructs you to spread your arms and legs.  Putting your trust in your little gargoyle, you do so, allowing her to bind you spread-eagle with long leather straps.

You watch over your shoulder as she retrieves a small riding crop from her altar and, giving it an experimental crack in her palm, saunters back over to you.  Still grinning, she presses herself up against your bare back[if ((biggestTitSize() >= 1))], cupping your [chest] in her cold stone hands[/if].  Your [nipples] go rock hard from her cold touch, and you shudder as she gently nips your ear and drags the length of the crop along your thighs.

"*You've been a very naughty [if (gender() != 2)]boy[else]girl[/if], to have a body so warped,*" she says, again running the crop along your incredibly sensitive inner thighs, making you tremble with the sensation.  You're acutely aware of her large, soft breasts pressing into your sweat-slicked back.  Huskily, [$ flag.GAR_NAME] whispers, "*Don't worry, Master. I'll take good care of you...*"  CRACK!  She lays on with the crop, a short, stinging stoke across your thigh.  You gasp, as much in pleasure as in pain, still reveling in the sensation of her embrace.

As if reading your thoughts, she releases you and steps back, giving herself room for another CRACK!  She leaves a mark on your back this time, and you gasp at the sting of her crop.  But not a second later, she's up against you, her long, cool tongue running across the red streak she's left upon you.  She leans back and makes a tsk sound, patting your [butt].  "*With pain comes purity,*" she whispers, rising to nestle her chin in your neck.  "*With agony comes enlightenment.*"  CRACK!  She gives you a swat right on the ass, making you gasp – before you can close your mouth, she locks you in a deep kiss, easily slipping her long, slender tongue into your mouth.

She plays easily within you, running her cool appendage over your own tongue, letting it slide across your teeth and cheeks as she slides a hand down to your [if (hasCock())][$ desc('cock', 0)][else][if (hasVagina())][vag][else]barren crotch[/if][/if].  She breaks the kiss and steps back, laying on one last time – CRACK! with the crop, stinging you again with an intense mix of pain and pleasure.  Gasping and panting from stimulation, you nearly collapse when [$ flag.GAR_NAME] unbinds you, though she's quick to catch you before you fall.

She guides you over to the altar and helps you lie atop it to rest.  Once you're comfortably situated, [$ flag.GAR_NAME] slips up beside you, resting her cheek [if ((biggestTitSize() < 1))]on your chest[else]between your [chest][/if].  Already, you feel more thick-skinned and less lusty, and so give an appreciative grin to your cute little gargoyle.  In response, she nuzzles against you and wraps her bat-like wings protectively around the two of you.

You spend a few minutes cuddling with [$ flag.GAR_NAME], but sadly, you know you can't leave your camp unattended for too long.  Giving her a pat on the head and a kiss on the brow, you gather up your clothes and head on back to camp.[do stat tou += 0.5][do stat sens += -(2)][if ((2 != 0))][do flag GAR_CONFIDENCE += 2][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if][do fx takePhysDamage(round((maxHP() / 2)))]

<<<SCENE>>>
---
id: "gargoyle.mind_ritual_pervy"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:758"
todo: 0
---
[if ((2 != 0))][do flag GAR_CONFIDENCE += 2][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You tell [$ flag.GAR_NAME] that you've been plagued with dirty thoughts, and would like to undo some of the corruption that's spread to your mind.  With a deep nod conveying both a respect for your choice and an eagerness to engage in the ritual, [$ flag.GAR_NAME] tells you to kneel before the altar.  You do so, assuming a low, supplicating stance before the tree-idol at the Cathedral's head as the gargoyle clears off the altar save for the humble bowl of water.

[$ flag.GAR_NAME] lifts herself to perch atop the alter with a single beat of her wings, coming to rest cross-legged before you.  Grinning a sexy grin, she picks up the small waterbasin and lifts it up to her lips, taking a small drink of it.  "*Blessed is [if (gender() != 2)]he[else]she[/if] who seeks the pure,*" she begins to chant, lowering the bowl from her thin lips. As she does so, she slowly raises her left leg, resting her toes upon your chin.  Locking eyes with you, [$ flag.GAR_NAME] lowers the basin to her thigh and begins to pour, letting the water trickle sensually down her stone-smooth leg.  "*Blessed is [if (gender() != 2)]he[else]she[/if] who seeks wisdom,*" she purrs as you instinctively open your mouth, allowing the holy water to trickle in from her foot.

[$ flag.GAR_NAME] quickly slips her small toes into your mouth, letting you suckle the holy water from them like an infant.  She lets you remain like that for nearly a minute, nursing from the rivulets that come your way, before pulling her leg back and taking your head with it.  She leans backwards as you approach, balancing upon her bat-like wings as she finishes the chant: "*And blessed is [if (gender() != 2)]he[else]she[/if] who lusts after holiness and virtue before pleasures of the flesh.*"  She pours from the basin once again, releasing the holy water directly onto the large, shapely mounds of her breasts.  The water runs down her chest and belly, creating a tiny waterfall over the nub of her clitoris to which she guides you.

You do as she so obviously wishes, and spread her legs to get a good look at her now-sopping wet slit. Her vagina seems small, but an experimental touch proves it to be quite malleable – and your single touch causes [$ flag.GAR_NAME] to arch her back, gasping with the sudden pleasure.  Smiling at the adorable, enraptured look on her face, you start lapping with a vengeance, grasping her thighs and burying your face between her legs.  You flick your tongue into her smooth, cool slit, lapping up a few drops of water with each flick of your dexterous tongue, and eliciting a gasp or moan each time.

Soon, [$ flag.GAR_NAME] is clutching at her breasts and quickly fingering her cherry-nub clit as you lick her out, trying her best to keep an even rhythm with you, even as the waterfall comes to an end and you begin to feel light-headed, as if a fog has lifted from your mind.  By way of thanks, you redouble your efforts to pleasure her, ramming your tongue into her depths and fucking her mercilessly.  Quickly, she begins to tense, stopping her own actions to grasp at your [hair] and shove your face further into her crotch, locking her legs and tail around your back as she approaches orgasm.

Screaming, [$ flag.GAR_NAME] arches her back and thrusts out her bat-wings to their full expanse, clamping down on your tongue as she cums.  You slow your pace, giving her a last few licks as she pants, gasps, and moans, slowly coming down from an orgasmic high.  She collapses backwards, clutching her chest and staring into the rafters.  Chuckling, you stand and give her a pleased pat on the inner thigh, letting her know she did a good job for you.  You leave her smiling atop the altar, slowly getting her breath under control.[do stat inte += 0.5][do stat lust += -(10)][do stat cor += -(0.5)][do fx fatigue(50)]

<<<SCENE>>>
---
id: "gargoyle.banish_perv_ritual"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:780"
todo: 3
---
You explain to [$ flag.GAR_NAME] that you seem to have picked up [if (fn("exgartuan.anyPresent"))]a hitchhiker[else]some hitchhikers[/if] in your travels, and you're tired of [if (fn("exgartuan.anyPresent"))]it[else]them[/if].  She gives you an understanding nod and tells you to strip.  As you do so, she dips beneath the altar, reappearing with a silver, blue-rune covered rod nestled into what looks like a leather thong.  [$ flag.GAR_NAME] slips the thong on, letting a slight gasp escape her lips as the inner end of the rod enters her.

She gives the shaft of the strap-on a few experimental strokes and, satisfied, says, "*I've turned down the power of the runes, so it will not hurt you so much... though it will take longer than normal.  I suggest you lubricate it, Master.*"  Smiling, she sits herself atop the alter and presents her silver "cock" to you.  You kneel and slip your face between her spread legs, giving the rod a quick lick.  It's incredibly smooth and quite cold, much like its wearer, but your tongue comes away with a warm tingle spreading through it – not pain, but more like numbness.  You take the rod into your mouth, running your tongue across its length and thrusting your face against it, blowing it like a cock while getting it sopping wet with your saliva.  You've only been at it for a minute when you notice [$ flag.GAR_NAME] is bucking her hips slightly and moaning quietly, obviously getting more than a little enjoyment from the sensation.  Perhaps she can feel through it, like a real dick?  Grinning, you redouble your efforts to suck her off.

"*Enough, Master,*" she gasps, pushing you back.  Breathing heavily, she takes you by the hand and gets you to brace yourself against the altar.  Your entire mouth is numb now, tingling from the strange sensation given off by the holy rod-cock.  [$ flag.GAR_NAME] slips behind you, putting a cool, soft hand on your [hips] as she lines up for penetration.  You grip down hard on the edge of the altar, and try your best to relax your sphincter as you begin to feel a tingling pressure against your back door.[if ((player.ass.analWetness > 0))]  She slips in easily, sliding her tingling holy rod into you until her hips are pressed against your [butt][else]  She slowly but surely coaxes the holy rod into your asshole, making long and slow thrusts into you until she finally bottoms out[/if].

With her rod firmly inside you, [$ flag.GAR_NAME] puts her hands on your [hips] for leverage and begins to pull out again, leaving a hot, intense tingling sensation in your rectum.  She thrusts in, this time much more quickly than you were expecting, making you gasp and moan as her hips slam into yours.[if (!(fn("exgartuan.anyPresent")))]  You can feel her cock ram against your prostate, and shudder as the writhing mass of worms begin to panic as her cock pushes against them, obviously causing the creatures great pain.[/if]  [$ flag.GAR_NAME] begins to fuck you in earnest, hammering your [asshole] with the strap-on until you're both panting and gasping, nearly overwhelmed by sensation.[if (fn("exgartuan.dickPresent"))]  You can hear the demonic voice of Exgartuan inside your mind, yelling and cursing as he is rapidly drained from your body and sealed into the holy rod within you.[/if][if (fn("exgartuan.boobsPresent"))]  You can hear the demonic voice of Xenora inside your mind, yelling and cursing as she is rapidly drained from your body and sealed into the holy rod within you.[/if][if (hasCock())]

[$ flag.GAR_NAME] suddenly releases your hips and, pressing her soft breasts into your sweat-slicked back, grabs your [cock biggest] in her cold hand.  You let out a little gasp as she begins to jerk you off, rapidly pistoning your cock as she continues to pound your ass.  Between the dual stimulation, you feel a pressure begin to swell up inside your abused prostate, a tell-tale sign of orgasm.  She gives you a few last thrusts before you cum, splattering the altar with thick ropes of cum as you both yell in ecstasy.[else]

[$ flag.GAR_NAME] reaches the peak of her speed, utterly reaming you as [if (fn("exgartuan.anyPresent"))]Exgartuan is[else]the worms are[/if] sucked from your body. Suddenly, she leans in and presses her lips to yours, thrusting her tongue against yours, letting you feel her begin to convulse and shake with release. Cupping her cheek, you return the kiss with gusto, willing yourself toward an anal orgasm. Within moments, the incredible tingling and the rapid ass-fucking combine toward your own climax, and you squeeze down hard upon the rod inside you as you cum, shaking and shuddering in the gargoyle's grasp.[/if]

Suddenly, the holy rod jammed up your [asshole] makes a loud hissing sound, and withdraws. Panting, you collapse to the ground, gripping your gut.  It's over, and though a part of you feels suddenly very empty, it's soon forgotten as [$ flag.GAR_NAME] slips down beside you, having already tossed the holy rod out the window.  The creature[if (fn("exgartuan.anyPresent"))] within you has[else]s within you have[/if] been absorbed and purged by the rod; and you can't help but hope she has more... just in case.

Still panting and gasping from your ordeal, you slip an arm around [$ flag.GAR_NAME]'s shoulders, bringing her into a tight embrace.  Smiling cutely, she nuzzles her cheek against your chest, and winds her large bat-wings around the two of you, wrapping you together.  You give her a long, tender kiss on the brow, and let her remain like that for a good long while, basking in each others' presence.

Eventually, though, you know you need to get back to camp.  You try to tell [$ flag.GAR_NAME], but to your surprise, she's fast asleep, snoring softly.  With a grin, you untangle yourself from her embrace and find something to cover her with before giving her another kiss and making your way home.[if (fn("exgartuan.dickPresent"))][if (!(todo("boobsPresent()")))][do fx removeStatusEffect("Exgartuan")][else][do fx addStatusValue("Exgartuan", 1, -(1))][/if][else][if (fn("exgartuan.boobsPresent"))][if (!(todo("dickPresent()")))][do fx removeStatusEffect("Exgartuan")][else][do fx addStatusValue("Exgartuan", 1, -(2))][/if][else][do fx removeStatusEffect("Infested")][/if][/if][do fx takePhysDamage(round((maxHP() / 3)))][do fx fatigue(10)][if ((2 != 0))][do flag GAR_CONFIDENCE += 2][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.talk_to_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:838"
todo: 2
---
You take a seat on one of the sanctuary's pews, motioning for [$ flag.GAR_NAME] to join you.[if ((todo("gargoyleConfidence()") < 50))]  She meekly approaches her Master and kneels before you, head bowed submissively.[else][if ((todo("gargoyleConfidence()") < 70))]  She nearly skips to follow you, assuming her low crouch at your feet and looking up at your expectantly.[else]  Happily, she takes a seat beside you and slips an arm around your shoulders, locking you in companionable closeness.[/if][/if]  You tell her you'd like to talk for a few minutes, which immediately causes her eyes to brighten excitedly.  "*Master honors me...  What would you like to talk about?*"

<<<SCENE>>>
---
id: "gargoyle.talk_to_gargoyle_history_a"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Berate", "goto": "gargoyle.berate_gargoyle_for_being_dumb"}, {"label": "Comfort", "goto": "gargoyle.comfort_gargoyle_dumbness"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:874"
todo: 0
---
You ask [$ flag.GAR_NAME] what she can tell you about the history of Mareth.  She shrugs lightly.  "*I can't tell you much, Master.  I've spent my entire life on these grounds.  Most of what I know was doctrine taught by the church. Is that acceptable?*"

You tell her that, sure, you'd like to hear it.  "*The church-folk believe – believed – that the goddess Marae created intelligent life here many generations ago, long before the demons came.  She was the highest goddess amongst many, an embodiment of the natural world.  She brought forth the animal-morphs who created this cathedral in her honor.  Using magical knowledge, the priests of this church sought to mirror Marae's power, creating creatures such as myself.  Eventually, though, the demons came, I know not from where, and began to spread their corruption.  The priests... tried to resist... t-to ward against...  I'm sorry, Master,*" she says, sniffling.  You notice that she's turned away from you, trying to hide her shame.  "*I don't want to think about this anymore.  Please,*" she begs.  The memory of her failure to protect the people of the church still weighs heavily upon her.  You suppose you could berate her for her emotionality, or try and comfort her.

<<<SCENE>>>
---
id: "gargoyle.berate_gargoyle_for_being_dumb"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:888"
todo: 0
---
[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

You attempt to give [$ flag.GAR_NAME] a none-too-gentle swat on the head, and tell her off for presuming to refuse you information.  The harshness of your voice only causes her to sob openly, however, and recoil away from you before you can hit her.  You sigh with frustration, and storm out of the cathedral before you have to listen to a moment more of your servant's cries.

<<<SCENE>>>
---
id: "gargoyle.comfort_gargoyle_dumbness"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:898"
todo: 1
---
[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You sigh and reach over to [$ flag.GAR_NAME]; [if ((todo("gargoyleConfidence()") < 50))]she recoils, but [/if]you cup her cheek, and turn her to face you.  If she could produce tears, you're sure they'd be streaming down her cheeks.  You give her your most reassuring smile and lean in to give her a quick kiss on the brow.  She gasps, but before you know it, she has leapt into your lap and has buried her face into your chest, holding onto you as if for dear life.  You put your arms around her and hold her close while she cries, spending the next few minutes either whispering reassurances to her or stroking her back and hair.  Eventually, she calms down.  Ever so shyly, [$ flag.GAR_NAME] returns the kiss you'd given her.  "*I'm sorry, Master,*" she whispers, curling up beside you.  "*I should have been strong enough to protect my people.  I know that.  That it's my fault they've all been dragged off to some unholy carnal pit.  I just...*"  You stop her before she can go on and tell her that no, it wasn't her fault.  She couldn't have done anything to stop it.  She tries to give you a brave smile and says, "*I know. Can we... talk about something else, Master?*"

<<<SCENE>>>
---
id: "gargoyle.history_of_gargoyles_b"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:911"
todo: 2
---
You ask [$ flag.GAR_NAME] to tell you a little bit about the demons coming to Mareth[if ((todo("gargoyleConfidence()") >= 70))] if she's up to it[/if].  Hesitantly, she nods her assent, though she says, "*I'm sorry, Master, but I must warn you: I was greatly abused by the demons.  They are responsible for everything that is wrong with my world[if ((todo("gargoyleConfidence()") > 70))], and I despise them with every fiber of my being[/if].  I may not be the most fair nor most balanced source of information.*"

You tell her that's fine.  She steels herself, then begins to speak: "*The demons arrived decades ago.  I can't remember how long, exactly; I spent most of that time chained and dormant until you found me, and time blurred.  When they arrived, it was like a tidal wave of corruption...  They swept down from the mountains and stormed through the fields.  They took the world by surprise, capturing... capturing much of it in short order.  There was little the people could do to stop them.  Some people fled, some people died, many more were captured and turned into-into sex toys o-or worse...*" she trails off, shaking visibly.  The memory must be horrible for her.  "*I'm sorry, Master.  It's just... those corrupt monsters came here near the end of the first year.  We'd held off so long... but it wasn't enough.*"  She falls silent, looking shamefully away.  You suppose that's all you'll get out of her for now.[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_history_c"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Dodge", "goto": "gargoyle.izma_and_isabella_dodge", "if": "((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))"}, {"label": "Slave", "goto": "gargoyle.gargoyles_are_slaves_yo", "if": "((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))"}, {"label": "Girlfriend", "goto": "gargoyle.gargoyles_are_girlfriends", "if": "((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))"}, {"label": "Not Exclusive", "goto": "gargoyle.marble_aint_exclusive_biatch", "if": "((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && (status.CampMarble))"}, {"label": "Doesn'tCount", "goto": "gargoyle.gargoyle_doesnt_count_as_a_waifu", "if": "((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && (status.CampMarble))"}, {"label": "Not Exclusive", "goto": "gargoyle.sharkgirls_arent_exclusive_biatch", "if": "(((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && (fn(\"izma_scene.izmaFollower\")))"}, {"label": "Doesn'tCount", "goto": "gargoyle.gargoyles_dont_count_as_shark_waifus", "if": "(((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && (fn(\"izma_scene.izmaFollower\")))"}, {"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\"))) && ((player.lust >= 33)))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle", "if": "(((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\")))"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\"))) && ((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3))))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance", "if": "(((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\")))"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "((((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\"))) && (((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0))))"}, {"label": "Leave", "goto": "@camp", "if": "(((!((fn(\"izma_scene.izmaFollower\") && fn(\"isabella_follower_scene.isabellaFollower\")))) && !(status.CampMarble)) && !(fn(\"izma_scene.izmaFollower\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:927"
todo: 2
---
[if ((fn("izma_scene.izmaFollower") && fn("isabella_follower_scene.isabellaFollower")))]You ask [$ flag.GAR_NAME] to tell you a little bit about the world of Mareth.  Giving it a few moments of quiet thought, she answers: "*I do not have any experience outside of the church grounds, Master, but I remember the words of the last Master, and the parishioners before her.  There are... the world has a vast expanse of plains and woodlands, broken up by a mountain range and lake.  Those last two are populated by savage beasts, minotaurs, cow-girls, anemone, and shark-people, both of whom will rend your flesh or rape you half to death.*"

Whoa, there. You stop [$ flag.GAR_NAME] and explain to her that some of your lovers – mates, even – are just such beasts.  You tell her a little bit about Izma and Isabella, enforcing the fact that they're both not only quite friendly, but sweet as well.  They're just regular people[if ((todo("gargoyleConfidence()") > 50))] just like her[/if].  If she could, you're sure [$ flag.GAR_NAME] would be blushing bright crimson as you educate her on a little inter-special tolerance and understanding.  Chastened, she nods her comprehension when you're finished and, after a long pause, asks, "*I-If Master really has many... girlfriends... does... no, it's silly, of course not...*"

Giving her a pat on the head, you encourage her to speak her mind.  Meekly she whimpers, "*If master has many girlfriends... what am I?*"

Oh shit.  Here we go.  You suppose you could dodge the bullet, or you could tell her what you really think: is she just a slave you wandered into owning, or do you think something more of her?[else][if (status.CampMarble)]You ask [$ flag.GAR_NAME] to tell you a little bit about the world of Mareth.  Giving it a few moments of quiet thought, she answers: "*I do not have any experience outside of the church grounds, Master, but I remember the words of the last Master, and the parishioners before her.  I believe there is a lake not far from here.  Beyond that, the world has a vast expanse of plains and woodlands, broken up by a great mountain range – strange monsters live there, but worst of all are savage bull-like beasts called Minotaurs.  And the cow-girls... Lacta-Bovines, I think they're called, who're just as nasty.*"

You cut [$ flag.GAR_NAME] off right there, and explain that one of those 'savage beasts' is your lover, Marble, who's really quite sweet.  The gargoyle makes a horrified gasp and covers her mouth.  "*I'm so sorry, Master! I didn't know...  All I'd heard were stories, years ago.  I didn't mean... but...  I-I didn't know Master had a girlfriend,*" she whines pitifully.  Obviously, knowing that she's not your only lady-friend has upset the poor thing.

Well.  What do you say to that: that you're not exclusive with Marble, or that [$ flag.GAR_NAME] doesn't count, being a statue and all?[else][if (fn("izma_scene.izmaFollower"))]You ask [$ flag.GAR_NAME] to tell you a little bit about the world of Mareth.  Giving it a few moments of quiet thought, she answers: "*I do not have any experience outside of the church grounds, Master, but I remember the words of the last Master, and the parishioners before her.  There are... the world has a vast expanse of plains and woodlands, broken up by a great mountain range.  There is a lake not far from here, if I recall; a race of very dangerous shark-folk live there.*"  With a chuckle, you tell [$ flag.GAR_NAME] that you're more than well aware of that; indeed, you consider one such creature to be your mate, your beta.  She makes a slight gasp, and gushes out an apology.  "*I'm so sorry, Master!  I hadn't realized... I thought...*" she falls silent for a moment, then says shyly, "*I wasn't aware Master had a girlfriend.*"  Obviously, knowing that she's not your only lady-friend has upset the poor thing.

Well. What do you say to that: that you're not exclusive with Izma, or that she doesn't count, being a statue and all?[else]You ask [$ flag.GAR_NAME] to tell you a little bit about the world of Mareth.  Giving it a few moments of quiet thought, she answers: "*I do not have any experience outside of the church grounds, Master, but I remember the words of the last Master, and the parishioners before her.  There are... the world has a vast expanse of plains and woodlands, broken up by a great mountain range.  There is a lake not far from here, if I recall...*" she goes on to tell you about some of the more common Marethian monsters, though she's short on details except about those that regularly bother the church – imps and goblins, mostly.  You thank her for the talk and turn toward another subject...[if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if][do flag FOUND_CATHEDRAL = 1][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.marble_aint_exclusive_biatch"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:974"
todo: 1
---
You run a hand through [$ flag.GAR_NAME]'s hair and reassure her that being with Marble won't affect the way you interact with her – you're more than able to be fond of many girls at once.  This doesn't seem to entirely please her, but neither does she throw a tantrum, so you suppose that's good enough.[do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_doesnt_count_as_a_waifu"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:982"
todo: 1
---
You scoff and tell her not to worry – it's not like you're cheating on Marble by being around her, after all.  She's just a statue – a toy, really. Her head sinks low, and the little gargoyle lets out a shudder that might just have been a sob.  You shake your head and change the subject.[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if][do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.sharkgirls_arent_exclusive_biatch"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:991"
todo: 1
---
You run a hand through [$ flag.GAR_NAME]'s hair and reassure her that being with Izma won't affect the way you interact with her – you're more than able to be fond of many girls at once.  This doesn't seem to entirely please her, but neither does she throw a tantrum, so you suppose that's good enough.[do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.gargoyles_dont_count_as_shark_waifus"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:998"
todo: 1
---
[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You scoff and tell her not to worry – it's not like you're cheating on Izma by being around her, after all.  She's just a statue – a toy, really.  Her head sinks low, and the little gargoyle lets out a shudder that might just have been a sob.  You shake your head and change the subject.[do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.izma_and_isabella_dodge"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1010"
todo: 1
---
[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You make a shitty joke and laugh awkwardly, trying to avoid the topic altogether.  [$ flag.GAR_NAME] makes a pitiful little sniffle, but takes the hint and falls silent, allowing you to change the subject.[do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.gargoyles_are_slaves_yo"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1021"
todo: 0
---
[if ((-(15) != 0))][do flag GAR_CONFIDENCE += -(15)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]Well, really, what is she but a slave?  She's just a toy when you want sexual release, a servant to perform rituals at your demand, and a bit of eye-candy besides.  She's not even a real person – not really.  You tell her that, quite bluntly.  She makes no response, verbally at least, but she does give off a sob-like shudder and curls up into a little ball where she sits, hiding her face from you.

Since you've temporarily broken the gargoyle, you mosey on back to camp.

<<<SCENE>>>
---
id: "gargoyle.gargoyles_are_girlfriends"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Vaginal", "goto": "gargoyle.gargoyle_coochii_gets_plowed", "if": "(hasCock())"}, {"label": "Strap-on", "goto": "gargoyle.strap_on_gargoyle", "if": "(!(hasCock()))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1030"
todo: 0
---
[if ((15 != 0))][do flag GAR_CONFIDENCE += 15][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You smile at [$ flag.GAR_NAME] and tussle her hair.  Warmly, you tell her that, if she wants, she can be your girlfriend too.  Polyamory is just your thing, you suppose.  With a happy gasp, the little gargoyle leaps into your lap and wraps her arms around you, hugging you so tight you almost can't breathe.  She gives you a flurry of little kisses all along your neck and cheek before planting a long, deep one on your lips.  You kiss her back, soon laughing amicably as you return her embrace.  Once she's calmed down, [$ flag.GAR_NAME] settles into your lap, resting her cheek against your chest and wrapping her tail and wings lovingly around you.  You give her a little peck on the forehead and nuzzle your chin into her hair, content to stay like this forever.

Yet, you're soon surprised when [$ flag.GAR_NAME] withdraws slightly from you, though her arms are still hooked about your neck.  "*Master... if you want me to be your girlfriend, then... we should – if you want, Master, of course – maybe...  Master, will you make love to me?*" she blurts, suddenly taken aback by her own forwardness.

<<<SCENE>>>
---
id: "gargoyle.talk_cathedral_a"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Pointless", "goto": "gargoyle.pointless_gargoyles_are_pointless"}, {"label": "Encourage", "goto": "gargoyle.encourage_gargoyle_waifu_to_act"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1064"
todo: 0
---
You ask [$ flag.GAR_NAME] to tell you a little about the Cathedral around you.  She visibly brightens at the idea.  "*This is the greatest structure for miles around,*" she claims proudly, motioning toward the vaulted ceiling and the remaining stained glass windows.  "*Well, it isn't much to look at now, Master, but it was magnificent.  People came from all around to pray here.  It was wonderful...*" she trails off, looking misty-eyed into the distance, remembering.

"*Master?*" she asks, looking you in the eye.  "*I...  I want to rebuild the Cathedral.  I know there... there's no one to return to it, but...  I don't know.  It feels like repairing the damage that's been done would be a victory.  Just a little tiny one, but still a victory.*"  [$ flag.GAR_NAME] makes a sudden little gasp and says, "*I-If that's all right with you, Master?*"

You could tell her it's pointless or encourage her.

<<<SCENE>>>
---
id: "gargoyle.pointless_gargoyles_are_pointless"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1079"
todo: 0
---
[if ((-(5) != 0))][do flag GAR_CONFIDENCE += -(5)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You roll your eyes and try to explain how foolish that is.  It's a building in the middle of nowhere; the demons sure as hell don't care about it, especially when there are no people around to corrupt or enslave.  You command her not to waste her time repairing the building any more than is necessary to make it bearable for you when you're there; anything more than that is effort wasted.

"*I...Of course, Master.  H-How silly of me.*"

You nod, and change the subject.

<<<SCENE>>>
---
id: "gargoyle.encourage_gargoyle_waifu_to_act"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1093"
todo: 0
---
[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You give [$ flag.GAR_NAME] a pat on the head and tell her it's a wonderful idea.  She makes a happy squeak and immediately flutters over to a pile of debris and starts cleaning it up.  Before you know it, the little gargoyle's on a roll, whistling a jaunty tune as she starts repairing some of the more obvious damage.  Seeing her so engrossed, you can't help but smile.  You wander over and start to give her a hand.

Within the hour, the two of you have made a sizable dent in the debris of the Cathedral, and [$ flag.GAR_NAME] has even managed to hang one of the candelabras back up in the rafters.  Exhausted, you say goodbye to the happy little gargoyle and head on back to camp.[do fx fatigue(10)]

<<<SCENE>>>
---
id: "gargoyle.cathedral_b_talk"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1105"
todo: 0
---
You ask [$ flag.GAR_NAME] to tell you a little bit more about the religion that called the Cathedral its home.  Happily, this seems to be an engaging topic for the little gargoyle, who eagerly explains: "*They worshiped a pantheon of gods – the beings that inhabited this world before the animal-morphs were raised up, and long before the demons came.  Marae was the chief goddess,*" she says, nodding to the tree-shaped icon at the head of the sanctuary.  "*She taught the people rituals to better their lives, rituals to purify their minds and bodies, and even helped them learn the basics of life.  These gods were creators, raising up the animals of the world to intelligence, mirroring that of the humans.  For that, they were worshiped and... in some cases, imitated.*"

You ask her if she means herself, and she nods.  "*The high priests of the church created me and many others to be their protectors.  We were carved of stone and animated by magic - powerful magic.  We were the perfect servants and guardians... and now I'm the only one left.*"

She falls into a deep, melancholy silence.  You soon try to change the subject.[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.cathedral_c"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Berate", "goto": "gargoyle.berate_dat_gargoyle4_some_savin"}, {"label": "Comfort", "goto": "gargoyle.comfort_gargoyle"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1117"
todo: 1
---
As you sit down with [$ flag.GAR_NAME] to talk, you remember her words when you first met indicating that she could not – or would not – leave the Cathedral, even if you asked her to.   You ask her about that.

"*Master,*" [$ flag.GAR_NAME] says, now looking you straight in the eye, "*the Cathedral is my home, the only home I've ever known.  Even if I could leave, I would not want to[if ((todo("gargoyleConfidence()") > 69))] unless it were to be with you, that is[/if].  But I am bound to this place, Master. I could not leave even if I wanted to.  My makers were wary of their creation, and chose to bind me here; they thought that if I ever rebelled, I would not do much harm if contained within the Cathedral.*"

You ask her if any of the other gargoyles ever rebelled.  This causes her to look away quickly, hiding her face.  "*Yes,*" she whispers.  "*One.  When the demons came, a single gargoyle saw his chance to escape his fetters and threw open the doors when all the parish was gathered within taking shelter from the attack.  They were helpless to resist the demons, no matter how hard the rest of us fought to protect them....*"

"*And,*" she whimpers, "*I was helpless, too.  This holy place became a carnal pit.  We were raped and raped and raped again until even the demons were sated.  Then they dragged the villagers away and destroyed the gargoyles.*"

All but her, you're quick to point out.  "*All but me,*" she echoes.  "*One of the demons took a liking to me, and wanted to keep me as a pet.  I suppose I was lucky; the bonds the priests put upon me saved me from being dragged off and abused until the end of days... by him, at least. And without them, I never would have met you,*" she adds sweetly, once again looking up at you expectantly.  You can see the sadness in her eyes, but also hope.

You could comfort the little gargoyle, or you could remind her of the ramifications of her failure.

<<<SCENE>>>
---
id: "gargoyle.comfort_gargoyle"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1140"
todo: 0
---
You pick [$ flag.GAR_NAME] up and wrap her in a tight hug, telling her that's everything's going to be all right and that you're here for her.  She makes a happy, girlish squeal and hugs you back, quickly wrapping her legs around your waist and planting a kiss on your cheek.  You sit back down, resting her on your lap, and ruffle her hair.  She grins and hugs you tighter until you're almost struggling to breathe.

"*Thank you, Master,*" she whispers into your ear, giving it a little kiss.  "*I'll always be here for you, too.  I swear it.*"

You spend a few more minutes with your little gargoyle, patting her head and hugging on her.  But, eventually, you know it's time to head back to camp.  You say your goodbyes and head for the door.

To your surprise, [$ flag.GAR_NAME] follows you, running to catch up with you.  She takes your hand in hers and wraps one of her wings around you as you walk, holding you close as you make your way out the doors and onto the grounds.  Soon, though, you see [$ flag.GAR_NAME] slowing and grimacing – approaching the edge of her boundary.  The two of you stop at the wrought-iron fence surrounding the Cathedral, and face each other.

You realize this is the first time you've ever seen her outside the sanctuary, and proudly give her a kiss on the lips at the gate.  When you part, she shyly tells you to take care on the way back, and that she'll be here waiting for you when you return.[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.berate_dat_gargoyle4_some_savin"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1157"
todo: 0
---
Right.  Because becoming a living footstool for you was TOTALLY worth everyone she ever knew being raped out of their minds.  You give [$ flag.GAR_NAME] a hard swat and remind her exactly how moronic she's being.  She recoils, shying away from you as you stand up and head for the door.  Over your shoulder, you tell her you're glad she's bound here – that way she can't fuck up and get you killed, too.[if ((-(10) != 0))][do flag GAR_CONFIDENCE += -(10)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gar_name_a"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1183"
todo: 3
---
Curious about your gargoyle, you ask [$ flag.GAR_NAME] to tell you a little bit about her life before you arrived.  She makes a nervous chuckle at the request, and shyly says, "*Master is too kind...  I am no one special...*"

You urge her on, adding that you can make it a command if you have to.  She fidgets awkwardly for a moment, but finally says, "*If Master insists.  I was sculpted in a village not far from here.  The high priest ordered me and a dozen others from the finest sculptor in the land.  We were perfect, in a way.  Each of us was unique, complete, made to be as human as you [if (isRace("HUMAN", 1))]are[else]once were[/if], Master, and more.  We were to be their guardians, protectors – their perfect servants.*"

"*When the demons came...I survived, the others didn't.  I was here alone for a while after that.  Then, perhaps ten years ago, the last Master came.  She came here seeking shelter from a great horde of demons; what she found was me, all alone.*"

You ask her to tell you a little about the "*last Master.*"  Hesitantly, she agrees: "*Master came here seeking refuge.  Bound as I was, I could not help but to protect the Cathedral – and her – from the imps that pursued her.  She was a sorceress of some skill, however, and when I told her of my bonds, she manipulated the magics that control me so that I was forced to serve her.  Those same magics are why I am bound to serve you, Master.*"[if ((todo("gargoyleConfidence()") > 69))]  She continues, "*though even were I not compelled to, I would still serve you,*" she says with a playful wink.[/if]

"*When the last Master found me, I was not myself, however.  The coming of the demons was still vivid in my mind; the scars of their abuse weigh heavily upon me even now, yet they were crippling when she bound me.  I suppose it could have been worse – I could have been taken by a demon or a true sadist, but my time with her nearly destroyed my mind.[if ((todo("gargoyleConfidence()") <= 69))]

After what she did to me, I cannot enjoy sex; just the thought of it makes me shudder.*"[else]After what she did to me, I never thought I'd enjoy sex again.</i>"  With a loving smile, [$ flag.GAR_NAME] takes your hand in hers and brushes it against her cheek.  "*But for you, Master, I think I could make an exception.*"[/if]

You can't help but ask... what is it that her last Master did that was so awful, that made her fear you when you first met her, and now makes her terrified of the most intimate of contact?[if ((todo("gargoyleConfidence()") <= 69))]  "*I'm sorry, Master, I can't... it hurts too much to think about it.*"[else]  "*Sorry, Master. I just....Don't want to talk about it right now.  Ask me again some time.*"[/if]

You consider pressing the issue, but remember that you've been away from camp a bit too long.  You resolve to ask her next time, and take your leave of the gargoyle.[if ((10 != 0))][do flag GAR_CONFIDENCE += 10][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gar_name_b"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "History", "goto": "gargoyle.history_go", "if": "((flag.GAR_HISTORY < 3))"}, {"label": "Cathedral", "goto": "gargoyle.cathedral_talks", "if": "((flag.GAR_CATHEDRAL < 3))"}, {"label": "Her", "goto": "gargoyle.talk_about_gar_name", "if": "((flag.GAR_NAME_TALKS < 3))"}, {"label": "Back", "goto": "gargoyle.return_to_cathedral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1214"
todo: 0
---
Settling in for what could be a long talk, you ask [$ flag.GAR_NAME] if she's finally ready to tell you about her last Master.  She sighs heavily, but with a bit of encouragement, she begins to speak: "*Master was... an unusual specimen, I should think.  She was so very beautiful, so very gentle,*" the gargoyle says, almost wistfully.

But her voice changes, hardening into a cold whisper, "*And so very cruel.  To her, I was a living toy, nothing more than a way to sate her lusts when she desired.  And she was sadistic, using some sort of shock magic on me if I so much as hesitated at her commands.  I came to dread her every word, especially her demands for pleasure – she got off on pain, I think, and thoroughly enjoyed inflicting it on me.*"

You gently shift the conversation as she trails off, asking her for, say, her master's name, or appearance.  "*Ah. Master was a woman, perhaps a hair beneath six feet tall.  She was beautiful, in a dark sort of way.  It was as if she always had a kind of storm-cloud around her.  I remember... I remember she had the softest skin.  Thick, golden hair that was so smooth, so...*"

Confused, you have to ask if she's still talking about the same person.  "*Oh.  Yes, I suppose I am.  I'm sorry, Master.  I just... looking back, I get confused. I remember the pain so well, but there was so much pleasure, too.  I hated her, with every fiber of my being.  But I loved her too.  I don't miss her, and I don't dwell on the years I was her toy, but some part of me did love her, I think.  Yet I do not regret her leaving.*"

You don't need to prompt [$ flag.GAR_NAME] this time.  "*She left, perhaps ten years ago.  One day I was following orders to Master's pleasure, and the next I was bound to my pedestal, wearing the chains that Master broke to set me free.*"

While she still hasn't answered the whole of your question, you nod and move on.[if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.gar_name_c"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Comfort", "goto": "gargoyle.comfort_gar_name_c"}, {"label": "Berate", "goto": "gargoyle.berate_gargoyle_c"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1232"
todo: 0
---
[if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You ask [$ flag.GAR_NAME] if she's finally ready to talk to you about what happened to her previous Master, and what happened to her since.  Hesitantly, she agrees to your request.  "*Master was a dark sorceress, gifted with the skill of manipulating the bodies of others, though it caused them incredible pain.  I think... perhaps her fascination with me came from my immutability, that she couldn't change my body to her whims through her magic.  So she sought to change my mind, breaking my will and shaping me to her desires.*"  With a rueful smile, she adds, "*You could say that she made me the creature I am today.*"

She continues, "*After Master had lived here two, maybe three years – all the while experimenting on and manipulating the monsters that came near – we were eventually visited by a demon.  Not an imp or minor monster, but a true demon of great power.  An omnibus who fancied herself a master of magic, who'd heard of Master's skill through the mangled imps that managed to crawl away after Master had had her fun.  He challenged her to a duel for her magic and her body.  Fueled by hubris, she accepted.*"

[$ flag.GAR_NAME] pauses in her story, sniffling and wiping the back of her hand across her eye, even though she can produce no tears.  "*I knew what would happen.  I tried to tell her.  I'd seen what demons can do, experienced their cruelty firsthand.  But I'm not even a person; my opinions don't matter.  We both knew that.  She even chained me, left me, so that I would not interfere.  And so out she went, all arrogance and bravado.*"

She continues, "*She never stood a chance.  Master was obliterated, utterly and completely beaten.  The last I saw of her, she was being dragged away by the hair, kicking and screaming, begging for my help.  But I could do nothing.  I was helpless, I was powerless.  As always.*"

She falls silent, heaving a heavy, hopeless sigh.  You could reassure her that she isn't a helpless non-person, or perhaps you'd be better served by berating her about her emotional weakness?

<<<SCENE>>>
---
id: "gargoyle.comfort_gar_name_c"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1252"
todo: 1
---
You pull [$ flag.GAR_NAME] onto your lap and run your hand through her hair.  You tell her that she's wrong – dead wrong.  She is a person, and she is not helpless.  She's anything but.

The little gargoyle curls up on your lap and gives you a shy little smile.  "*Thank you, Master.  I-I-I...*" she stutters off, visibly trembling.  "*I wish you were right, Master.  I really do.  But, I'm not.  I'm not a person, and I don't have free will.  It's a nice dream, but...*"

You cut her off right there.  You COMMAND her to stop thinking like that, telling her that you've never met anyone more human than she is.  She does have free will – and someday, perhaps she can get it back.  Until then, you promise that you would never give her an order that she didn't want to go through with, and that you would never abandon her like her last Master did.

She smiles weakly, and rests her head on your chest.  "*As you command, Master,*" she says, and falls silent.  You sit there for a long while, stroking the gargoyle's soft hair and hoping you have made an impression on her.  But, eventually, you know you have to part.  You give [$ flag.GAR_NAME] a little kiss on the forehead and tell her to do whatever she wants while you're gone.

"*Wha—Whatever I w-want?*" she stammers, confused.  You affirm yourself, but she is slow in responding.  "*I just... I only want to be with Master. I... Master, please don't go!  Just, just for a little while.  Please?  That's what I want, more than anything.*"

Sighing, you pat [$ flag.GAR_NAME] on the head and tell her you'd be happy to stay for a while longer.  Beaming, she asks you what you'd like to do.[if ((15 != 0))][do flag GAR_CONFIDENCE += 15][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if][do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.berate_gargoyle_c"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1273"
todo: 1
---
You laugh, and tell [$ flag.GAR_NAME] exactly what you think about her – that for a talking lump of rock, she's too damn talkative and way the hell too emotional about everything.  She sits there, very quietly, listening to your every word.  She even nods, from time to time, agreeing with you!  You're not sure if that makes you angrier or not.

When you're done explaining exactly what the fuck is wrong with her, you lean back and ask her what she's going to do about it.

"*Be less emotional, Master,*" she says, as evenly as she can.  "*I won't dwell on the past anymore, Master.  I live only to serve you, of course.  What else could I do?  Please, Master, give me any command you desire.  I await them eagerly, without hesitation, my Master.*"

Nodding appreciatively, you think of what to tell her to do.[if ((-(10) != 0))][do flag GAR_CONFIDENCE += -(10)][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if][do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.gargoyle_appearance"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "gargoyle.gargoyle_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Rituals", "goto": "gargoyle.ritual_gargoyle"}, {"label": "Talk", "goto": "gargoyle.talk_to_gargoyle", "if": "((((flag.GAR_HISTORY < 3) || (flag.GAR_CATHEDRAL < 3)) || (flag.GAR_NAME_TALKS < 3)))"}, {"label": "Appearance", "goto": "gargoyle.gargoyle_appearance"}, {"label": "Kinky Rituals", "goto": "gargoyle.gargoyle_kinky_rituals", "if": "(((todo(\"gargoyleConfidence()\") >= 70) && (flag.RITUAL_INTRO > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1289"
todo: 3
---
[$ flag.GAR_NAME] is a gray marble statue that, through magics you can't quite grasp, has been animated.

She stands roughly six feet tall, with a slender, girly frame.  She wears no clothes, seemingly possessing no modesty at all, and uses her brutally spiked tail as a weapon.  She has a cute, somewhat angular face that is very feminine.  Her skin and hair are a light shade of gray, though she has solid, ruby-red eyes which [if ((todo("gargoyleConfidence()") < 70))]glow timidly, reflecting a submissive and servile nature in the gargoyle.[else]have a cool fire in them, showing her steadily-growing confidence and warmth toward you.[/if]  Her skin is cold and smooth to the touch, a consequence of her marble material, yet she is quite soft, almost squishy.  [$ flag.GAR_NAME] has a pair of cute little horns upon her brow, and has bat-like wings sprouting from her back which give a gentle flap every few seconds, an unconscious gesture on her part as you stare at her.  She has a long, spiked tail that curls [if ((todo("gargoyleConfidence()") < 70))]timidly[else]playfully[/if] about her thighs.  She has two normal human legs sculpted to end in normal human feet.

She has a pair of big, pleasingly soft D-cup breasts.  They are without nipples.

She has a small yet easily stretched pussy between her legs, with a .2 inch clitoris.

She has a tight asshole between her soft butt cheeks, right where it belongs.[do flag FOUND_CATHEDRAL = 1]

<<<SCENE>>>
---
id: "gargoyle.history_go"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:858"
todo: 0
---
[if ((flag.GAR_HISTORY == 0))][do flag GAR_HISTORY = 1][do goto gargoyle.talk_to_gargoyle_history_a][else][if ((flag.GAR_HISTORY == 1))][do goto gargoyle.history_of_gargoyles_b][else][do flag GAR_HISTORY = 3][do goto gargoyle.gargoyle_history_c][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.cathedral_talks"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1047"
todo: 0
---
[if ((flag.GAR_CATHEDRAL == 0))][do flag GAR_CATHEDRAL += 1][do goto gargoyle.talk_cathedral_a][else][if ((flag.GAR_CATHEDRAL == 1))][do goto gargoyle.cathedral_b_talk][else][do goto gargoyle.cathedral_c][/if][/if]

<<<SCENE>>>
---
id: "gargoyle.talk_about_gar_name"
npc: "gargoyle"
image: null
gates: []
effects: []
choices: [{"label": "Comfort", "goto": "gargoyle.comfort_gar_name_c", "if": "((!((flag.GAR_NAME_TALKS == 0))) && !((flag.GAR_NAME_TALKS == 1)))"}, {"label": "Berate", "goto": "gargoyle.berate_gargoyle_c", "if": "((!((flag.GAR_NAME_TALKS == 0))) && !((flag.GAR_NAME_TALKS == 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Gargoyle.as:1165"
todo: 0
---
[if ((flag.GAR_NAME_TALKS == 0))][do flag GAR_NAME_TALKS = 1][do goto gargoyle.gar_name_a][else][if ((flag.GAR_NAME_TALKS == 1))][do flag GAR_NAME_TALKS = 2][do goto gargoyle.gar_name_b][else][do flag GAR_NAME_TALKS = 3][if ((5 != 0))][do flag GAR_CONFIDENCE += 5][if ((flag.GAR_CONFIDENCE > 100))][do flag GAR_CONFIDENCE = 100][else][if ((flag.GAR_CONFIDENCE < 0))][do flag GAR_CONFIDENCE = 0][/if][/if][/if]You ask [$ flag.GAR_NAME] if she's finally ready to talk to you about what happened to her previous Master, and what happened to her since.  Hesitantly, she agrees to your request.  "*Master was a dark sorceress, gifted with the skill of manipulating the bodies of others, though it caused them incredible pain.  I think... perhaps her fascination with me came from my immutability, that she couldn't change my body to her whims through her magic.  So she sought to change my mind, breaking my will and shaping me to her desires.*"  With a rueful smile, she adds, "*You could say that she made me the creature I am today.*"

She continues, "*After Master had lived here two, maybe three years – all the while experimenting on and manipulating the monsters that came near – we were eventually visited by a demon.  Not an imp or minor monster, but a true demon of great power.  An omnibus who fancied herself a master of magic, who'd heard of Master's skill through the mangled imps that managed to crawl away after Master had had her fun.  He challenged her to a duel for her magic and her body.  Fueled by hubris, she accepted.*"

[$ flag.GAR_NAME] pauses in her story, sniffling and wiping the back of her hand across her eye, even though she can produce no tears.  "*I knew what would happen.  I tried to tell her.  I'd seen what demons can do, experienced their cruelty firsthand.  But I'm not even a person; my opinions don't matter.  We both knew that.  She even chained me, left me, so that I would not interfere.  And so out she went, all arrogance and bravado.*"

She continues, "*She never stood a chance.  Master was obliterated, utterly and completely beaten.  The last I saw of her, she was being dragged away by the hair, kicking and screaming, begging for my help.  But I could do nothing.  I was helpless, I was powerless.  As always.*"

She falls silent, heaving a heavy, hopeless sigh.  You could reassure her that she isn't a helpless non-person, or perhaps you'd be better served by berating her about her emotional weakness?[/if][/if]

<<<SCENE>>>
---
id: "giacomo.giacomo_encounter"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.worm_removal", "if": "(((!((flag.GIACOMO_MET == 0))) && ((!(status.WormOffer) && status.Infested))) && !((player.gems < 175)))"}, {"label": "No", "goto": "giacomo.giacomo_encounter", "if": "(((!((flag.GIACOMO_MET == 0))) && ((!(status.WormOffer) && status.Infested))) && !((player.gems < 175)))"}, {"label": "Potions", "goto": "giacomo.potion_menu"}, {"label": "Books", "goto": "giacomo.book_menu"}, {"label": "Erotica", "goto": "giacomo.erotica_menu"}, {"label": "Misc", "goto": "giacomo.misc_menu"}, {"label": "Trade", "goto": "giacomo.trade_menu"}, {"label": "Worm Cure", "goto": "giacomo.worm_removal_offer", "if": "((status.WormOffer && status.Infested))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:75"
todo: 0
---
[if ((flag.GIACOMO_MET == 0))]As you travel, you see another person on the road.  He is tethered to a small cart that is overloaded with a hodgepodge of items.  He is dressed in a very garish manner, having a broad, multicolored hat, brocaded coat and large, striped pantaloons.  His appearance is almost comical and contrasts with his severe and hawkish facial features.  The man sees you, smiles and stops his cart.
"*Greetings, traveler! My name is Giacomo.  I am, as you can see, a humble purveyor of items, curios and other accoutrements.  While I am not in a position to show you my full wares as my shop is packed on this push-cart, I do offer some small trinkets for travelers I meet.*"

The merchant looks at you sharply and cracks a wide, toothy smile you find... unnerving.  The merchant twists his way around to access a sack he has around his back.  After a moment, he swings the sack from his back to have better access to its contents.  Inquisitively, the merchant turns back to you.
"*So stranger, be you interested in some drafts to aid you in your travels, some quick pamphlets to warn you of dangers on journeys or...*"

Giacomo pauses and turns his head in both directions in a mocking gesture of paranoid observation.  His little bit of theatrics does make you wonder what he is about to offer.
"*...maybe you would be interested in some items that enhance the pleasures of the flesh?  Hmmm?*"

Giacomo's grin is nothing short of creepy as he offers his wares to you.  What are you interested in?[do flag GIACOMO_MET = 1][else][if ((!(status.WormOffer) && status.Infested))]Upon walking up to Giacomo's wagon, he turns to look at you and cocks an eyebrow in curiosity and mild amusement.

"*Been playing with creatures best left alone, I see*," he chuckles.  "*Infestations of any kind are annoying, yet your plight is quite challenging given the magnitude of corrupt creatures around here.  It is not the first time I have seen one infested with THOSE worms.*"

You ask how he knows of your change and the merchant giggles heartily.

"*Do not look at me as if I am a mystic,*" Giacomo heckles lightly.  "*Your crotch is squirming.*"

Looking down, you realize how right he is and attempt to cover yourself in embarrassment.

"*Fear not!*" the purveyor jingles.  "*I have something that will cure you of those little bastards.  Of course, there is also a chance that it will purge your system in general.  This potion is not cheap.  I will trade it for 175 gems.*"

[do fx createStatusEffect("WormOffer", 0, 0, 0, 0)][if ((player.gems < 175))]You realize you don't have enough gems for such a pricey potion, but perhaps there is something else in his inventory you can buy.[else]Do you purchase his cure?[/if][else]You spy the merchant Giacomo in the distance.  He makes a beeline for you, setting up his shop in moments.  Giacomo's grin is nothing short of creepy as he offers his wares to you. What are you interested in?[/if][/if]

<<<SCENE>>>
---
id: "giacomo.first_encounter"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:114"
todo: 0
---
As you travel, you see another person on the road.  He is tethered to a small cart that is overloaded with a hodgepodge of items.  He is dressed in a very garish manner, having a broad, multicolored hat, brocaded coat and large, striped pantaloons.  His appearance is almost comical and contrasts with his severe and hawkish facial features.  The man sees you, smiles and stops his cart.
"*Greetings, traveler! My name is Giacomo.  I am, as you can see, a humble purveyor of items, curios and other accoutrements.  While I am not in a position to show you my full wares as my shop is packed on this push-cart, I do offer some small trinkets for travelers I meet.*"

The merchant looks at you sharply and cracks a wide, toothy smile you find... unnerving.  The merchant twists his way around to access a sack he has around his back.  After a moment, he swings the sack from his back to have better access to its contents.  Inquisitively, the merchant turns back to you.
"*So stranger, be you interested in some drafts to aid you in your travels, some quick pamphlets to warn you of dangers on journeys or...*"

Giacomo pauses and turns his head in both directions in a mocking gesture of paranoid observation.  His little bit of theatrics does make you wonder what he is about to offer.
"*...maybe you would be interested in some items that enhance the pleasures of the flesh?  Hmmm?*"

Giacomo's grin is nothing short of creepy as he offers his wares to you.  What are you interested in?[do flag GIACOMO_MET = 1]

<<<SCENE>>>
---
id: "giacomo.trade_menu"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:125"
todo: 20
---


<<<SCENE>>>
---
id: "giacomo.potion_menu"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "ManUp B.", "goto": "giacomo.pitch_man_up_beer"}, {"label": "Vitality T.", "goto": "giacomo.pitch_vitailty_tincture"}, {"label": "Scholars T.", "goto": "giacomo.pitch_scholars_tea"}, {"label": "Cerulean P.", "goto": "giacomo.pitch_cerulean_potion", "if": "(((gender() != 2) || (gender() != 0)))"}, {"label": "consumables.SAPILL_.shortName", "goto": "giacomo.item_buy2"}, {"label": "consumables.MAPILL_.shortName", "goto": "giacomo.item_buy2", "if": "((player.level >= 24))"}, {"label": "consumables.BAPILL_.shortName", "goto": "giacomo.item_buy2", "if": "((player.level >= 42))"}, {"label": "Back", "goto": "giacomo.giacomo_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:151"
todo: 0
---
Which potion or tincture will you examine?

<<<SCENE>>>
---
id: "giacomo.book_menu"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Dangerous Plants", "goto": "giacomo.pitch_dangerous_plants_book"}, {"label": "Traveler's Guide", "goto": "giacomo.pitch_travellers_guide"}, {"label": "Hentai Comic", "goto": "giacomo.pitch_hentai_comic"}, {"label": "Yoga Guide", "goto": "giacomo.pitch_yoga_guide", "if": "((flag.COTTON_UNUSUAL_YOGA_BOOK_TRACKER > 0))"}, {"label": "E. Tome", "goto": "giacomo.pitch_elementalists_tome"}, {"label": "White Book", "goto": "giacomo.pitch_white_book"}, {"label": "Black Book", "goto": "giacomo.pitch_black_book"}, {"label": "Grey Book", "goto": "giacomo.pitch_grey_book"}, {"label": "Red Manuscript", "goto": "giacomo.pitch_red_manuscript"}, {"label": "Crimson Jade", "goto": "giacomo.pitch_crimson_jade"}, {"label": "TelAdreMagI2", "goto": "giacomo.pitch_tel_adre_magazine_issue2"}, {"label": "TelAdreMagI5", "goto": "giacomo.pitch_tel_adre_magazine_issue5"}, {"label": "TelAdreMagI8", "goto": "giacomo.pitch_tel_adre_magazine_issue8"}, {"label": "TelAdreMagI10", "goto": "giacomo.pitch_tel_adre_magazine_issue10"}, {"label": "Back", "goto": "giacomo.giacomo_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:169"
todo: 0
---
Which book are you interested in perusing?

<<<SCENE>>>
---
id: "giacomo.erotica_menu"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Dildo", "goto": "giacomo.pitch_dildo"}, {"label": "Stim-Belt", "goto": "giacomo.pitch_self_stimulation_belt", "if": "(hasVagina())"}, {"label": "AN Stim-Belt", "goto": "giacomo.pitch_all_natural_self_stimulation_belt", "if": "(hasVagina())"}, {"label": "Onahole", "goto": "giacomo.pitch_onahole", "if": "(hasCock())"}, {"label": "D Onahole", "goto": "giacomo.pitch_deluxe_onahole", "if": "(hasCock())"}, {"label": "Dual Belt", "goto": "giacomo.pitch_dual_stimulation_belt", "if": "((hasCock() && hasVagina()))"}, {"label": "AN Onahole", "goto": "giacomo.pitch_all_natural_onahole", "if": "((hasCock() && hasVagina()))"}, {"label": "Condom", "goto": "giacomo.pitch_condom"}, {"label": "Back", "goto": "giacomo.giacomo_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:192"
todo: 0
---
Giacomo's grin is nothing short of creepy as he offers his wares to you.  What are you interested in?

<<<SCENE>>>
---
id: "giacomo.misc_menu"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Herb Bag (LLowG)", "goto": "giacomo.pitch_ll_herbs_bag", "if": "((todo(\"Garden.IngrediantBagSlot01Cap\") == 0))"}, {"label": "Herb Bag (LowG)", "goto": "giacomo.pitch_l_herbs_bag", "if": "(((todo(\"Garden.IngrediantBagSlot07Cap\") == 0)) && ((player.farmingLevel >= 5)))"}, {"label": "Pot Bag (LowG)", "goto": "giacomo.pitch_potions_bag", "if": "((todo(\"Garden.PotionsBagSlot01Cap\") == 0))"}, {"label": "Ore Bag (LowG)", "goto": "giacomo.pitch_ore_bag", "if": "((keyItem(\"Tarnished Ore Bag (Lowest grade)\") >= 0))"}, {"label": "Mysterious Seed", "goto": "giacomo.pitch_mysterious_seed", "if": "((todo(\"Holidays.nieveHoliday()\")) && ((flag.CHRISTMAS_TREE_LEVEL == 0)))"}, {"label": "Decorations", "goto": "giacomo.pitch_decorations", "if": "((todo(\"Holidays.nieveHoliday()\")) && ((flag.CHRISTMAS_TREE_LEVEL == 5)))"}, {"label": "Torch", "goto": "giacomo.pitch_torch"}, {"label": "Back", "goto": "giacomo.giacomo_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:209"
todo: 4
---


<<<SCENE>>>
---
id: "giacomo.pitch_man_up_beer"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_man_up_beer"}, {"label": "No", "goto": "giacomo.potion_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:229"
todo: 0
---
Giacomo holds up the item and says, "*Ahh so you're interested into this beverage eh? It is rumored to help weight lifters grow bigger muscles. Only a handful of gems!  Yes [if (gender() != 2)]sir[else]madam[/if], this is liquid gold for pilgrim and adventurer alike.  Interested?  It is **15 gems***."

<<<SCENE>>>
---
id: "giacomo.buy_man_up_beer"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:236"
todo: 1
---
[if ((player.gems < 15))]

Giacomo sighs, indicating you need [$ todo("String(15 - player.gems)")] more gems to purchase this item.[do goto giacomo.potion_menu][else][do stat gems -= 15][do fx takeItem("MANUP_B")][do goto giacomo.potion_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_vitailty_tincture"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_vitailty_tincture"}, {"label": "No", "goto": "giacomo.potion_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:249"
todo: 0
---
Giacomo holds up the item and says, "*Ah, yes!  The quintessential elixir for all travelers, this little bottle of distilled livelihood will aid you in restoring your energy on your journey and, should you be hurt or injured, will aid the body's ability to heal itself.  Yes [if (gender() != 2)]sir[else]madam[/if], this is liquid gold for pilgrim and adventurer alike.  Interested?  It is **15 gems***."

<<<SCENE>>>
---
id: "giacomo.buy_vitailty_tincture"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:256"
todo: 1
---
[if ((player.gems < 15))]

Giacomo sighs, indicating you need [$ todo("String(15 - player.gems)")] more gems to purchase this item.[do goto giacomo.potion_menu][else][do stat gems -= 15][do fx takeItem("VITAL_T")][do goto giacomo.potion_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_scholars_tea"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_scholars_tea"}, {"label": "No", "goto": "giacomo.potion_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:269"
todo: 0
---
Giacomo holds up a pouch of dried, fragrant leaves and begins his spiel, "*Have you ever wondered how scholars and other smart folk keep up such a mental effort for so long?  They make a tea out of this fine mixture of quality plants and herbs.  Nothing but the best, this mysterious mixture of herbs in its Orange Pekoe base makes anyone, short of a lummox, as brainy as the finest minds of the land.  All you do is steep the leaves in some water and drink up!  Hot or cold, straight or sweetened with honey, your mind will run circles around itself once it has this for fuel.  Buy it now and I will throw in the strainer for free!  Interested?  Only **15 gems**!*"

<<<SCENE>>>
---
id: "giacomo.buy_scholars_tea"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:276"
todo: 1
---
[if ((player.gems < 15))]

Giacomo sighs, indicating you need [$ todo("String(15 - player.gems)")] more gems to purchase this item.  [do goto giacomo.potion_menu][else][do stat gems -= 15][do fx takeItem("SMART_T")][do goto giacomo.potion_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_cerulean_potion"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_cerulean_potion"}, {"label": "No", "goto": "giacomo.potion_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:289"
todo: 0
---
Giacomo makes his comical over-the-shoulder search and holds up a sky-blue bottle.  He grins widely as he begins his pitch, "*My friend, you truly have a discerning eye.  Even the most successful of men seek to attract more women for pleasure and status.  This, my friend, will attract the most discerning and aroused of women.  Women attracted by this fine unction will NEVER say no.  I GUARANTEE that she will want pleasure every time you demand pleasure!  A bit of a caution to you, brother.  Some say this works TOO well.  If you aren't man enough to handle the women this urn draws to you, you'd best say so now and I will offer something more to your liking.  However, if you have the heart for it, I can sell you this little gem for **75 gems***!"

<<<SCENE>>>
---
id: "giacomo.buy_cerulean_potion"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:296"
todo: 1
---
[if ((player.gems < 75))]

Giacomo sighs, indicating you need [$ todo("String(75 - player.gems)")] more gems to purchase this item.[do goto giacomo.potion_menu][else][do fx takeItem("CERUL_P")][do goto giacomo.potion_menu][do stat gems -= 75][/if]

<<<SCENE>>>
---
id: "giacomo.item_buy2"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.debit_weapon2__itype", "if": "(!((player.gems < todo(\"itype.value\"))))"}, {"label": "No", "goto": "giacomo.potion_menu", "if": "(!((player.gems < todo(\"itype.value\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:309"
todo: 2
---
"*Interested? It’s yours for only [$ todo("itype.value")] gems.*"[if ((player.gems < todo("itype.value")))]

You count out your gems and realize it's beyond your price range.[do goto giacomo.potion_menu][else]

Do you buy it?

[/if]

<<<SCENE>>>
---
id: "giacomo.pitch_condom"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_condom"}, {"label": "No", "goto": "giacomo.erotica_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:327"
todo: 0
---
Giacomo holds up the packet and says, "*Ah, yes! This is a condom. Just slip it on any cocks and have it penetrate any holes. It's guaranteed to prevent the spread of STDs and it will help to prevent pregnancy. I must warn you that it does not completely prevent pregnancy. Rarely, it will fail. However, it will work most of the time. So, **ten gems**. What do you say?*"

<<<SCENE>>>
---
id: "giacomo.buy_condom"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:334"
todo: 1
---
[if ((player.gems < 10))]

Giacomo sighs, indicating you need [$ todo("String(10 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else][do stat gems -= 10][do fx takeItem("CONDOM")][do goto giacomo.erotica_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_dangerous_plants_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_dangerous_plants_book", "if": "(!((keyItem(\"Dangerous Plants\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Dangerous Plants\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:349"
todo: 0
---
[if ((keyItem("Dangerous Plants") >= 0))]**You already own the book 'Dangerous Plants'.**[do goto giacomo.book_menu][else]Giacomo proudly holds up a small text.  The cover is plain and unadorned with artwork.  "*According to the scholars,*" Giacomo begins, "*knowledge is power.  It is one of the few things that scholars say that I agree with.  You cannot survive in today's world without knowing something of it.  Beasts and men are not your only problems.  This book specializes in the dangerous plants of the realm.  There exists flora the likes of which will chew you up and spit you out faster than any pack of wolves or gang of thieves.  For the small price of 10 gems, you can benefit from this fine book on the nastiest blossoms in existence.  Care to broaden your learning?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_dangerous_plants_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:361"
todo: 1
---
[if ((player.gems < 10))]Giacomo sighs, indicating you need [$ todo("String(10 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You consider yourself fortunate to be quite literate in this day and age.  It certainly comes in handy with this book.  Obviously written by well-informed, but women-starved men, the narrative drearily states the various types of poisonous and carnivorous plants in the world.  One entry that really grabs you is the chapter on 'Violation Plants'.  The chapter drones on about an entire classification of specially bred plants whose purpose is to torture or feed off a human being without permanently injuring and killing them.  Most of these plants attempt to try breeding with humans and are insensitive to the intricacies of human reproduction to be of any value, save giving the person no end of hell.  These plants range from massive shambling horrors to small plant-animal hybrids that attach themselves to people.  As you finish the book, you cannot help but shiver at the many unnatural types of plants out there and wonder what sick bastard created such monstrosities. [do goto giacomo.book_menu][do stat gems -= 10][do fx createKeyItem("Dangerous Plants", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_travellers_guide"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_travellers_guide", "if": "(!((keyItem(\"Traveler's Guide\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Traveler's Guide\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:376"
todo: 0
---
[if ((keyItem("Traveler's Guide") >= 0))]**You already own the book 'Traveler's Guide'.**[do goto giacomo.book_menu][else]Giacomo holds up a humble pamphlet.  "*While you may not find value in this as a seasoned traveler,*", Giacomo opens, "*you never know what you may learn from this handy, dandy information packet!  Geared to the novice, this piece of work emphasizes the necessary items and some good rules of thumb for going out into the world.  You may not need it, but you may know someone who does.  Why waste your time when the answers could be in this handy pamphlet!  I will offer the super-cheap price of 1 gem!*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_travellers_guide"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:388"
todo: 0
---
[if ((player.gems < 1))]

Giacomo sighs, indicating you need 1 gem to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant said you might not need this and he was right.  Written at a simple level, this was obviously intended for a city-dweller who never left the confines of their walls.  Littered with childish illustrations and silly phrases, the book is informative in the sense that it does tell a person what they need and what to do, but naively downplays the dangers of the forest and from bandits.  Were it not so cheap, you would be pissed at the merchant.  However, he is right in the fact that giving this to some idiot ignorant of the dangers of the road saves time from having to answer a bunch of stupid questions.[do goto giacomo.book_menu][do stat gems -= 1][do fx createKeyItem("Traveler's Guide", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_hentai_comic"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_hentai_comic", "if": "(!((keyItem(\"Hentai Comic\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Hentai Comic\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:403"
todo: 1
---
[if ((keyItem("Hentai Comic") >= 0))]**You already own a Hentai Comic!**[do goto giacomo.book_menu][else]Giacomo takes out a colorfully written magazine from his bag.  The cover contains well-drawn, overly-endowed women in sexual poses.  "*Perhaps your taste in reading is a bit more primal, my good [$ todo("player.mfn('man', 'lady', '...err, whatever you are')")]*," says Giacomo.  "*Taken from the lands far to the east, this is a tawdry tale of a group of ladies seeking out endless pleasures.  With a half a dozen pictures on every page to illustrate their peccadilloes, you will have your passions inflamed and wish to join these fantasy vixens in their adventures!  Collectable and in high demand, and even if this is not to your tastes, you can easily turn a profit on it!  Care to adventure into the realm of fantasy?  It's only 10 gems and I am doing YOU a favor for such a price.*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_hentai_comic"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:416"
todo: 1
---
[if ((player.gems < 10))]

Giacomo sighs, indicating you need [$ todo("String(10 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You peruse the erotic book.  The story is one of a group of sisters who are all impossibly heavy-chested and equally horny getting into constant misadventures trying to satisfy their lust.  While the comic was entertaining and erotic to the highest degree, you cannot help but laugh at how over-the-top the story and all of the characters are.  Were the world as it was in the book, nothing would get done as humanity would be fucking like jackrabbits in heat for the rest of their lives.  While certainly a tempting proposition, everyone gets worn out sometime.  You place the book in your sack, well entertained and with a head filled with wilder perversions than what you woke up with this morning.[do goto giacomo.book_menu][do stat gems -= 10][do stat lib += 2][do stat lust += 20][do fx createKeyItem("Hentai Comic", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_yoga_guide"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_yoga_guide"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:432"
todo: 0
---
Giacomo holds up the book with a small degree of reverence.  The cover is leather, with the lettering stitched in by hand.  "*This, my friend,*" begins Giacomo, "*is a strange book indeed.  I traded for it in the east, where they practice a form of exercise known as yoga.  This volume in particular deals with those of, shall we say, unusual body shapes.  Because of its rarity and usefulness, I simply cannot let it go for less than 100 gems and believe me, at this price I'm practically cutting my own throat.  Care to broaden your horizons?*"

<<<SCENE>>>
---
id: "giacomo.buy_yoga_guide"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "giacomo.book_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:439"
todo: 0
---
[if ((keyItem("Yoga Guide") >= 0))]**You already own a yoga guide!**[else][if ((player.gems < 100))]You cannot afford a yoga guide![else]You exchange 100 gems for the tome.  Now you can finally enjoy a workout with Cotton![do fx createKeyItem("Yoga Guide", 0, 0, 0, 0)][do stat gems -= 100][/if][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_tel_adre_magazine_issue2"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_tel_adre_magazine_issue2", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 2\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 2\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:455"
todo: 0
---
[if ((keyItem("Tel'Adre Magazine Issue 2") >= 0))]**You already own the magazine 'Tel'Adre Magazine Issue 2'.**[do goto giacomo.book_menu][else]Giacomo holds up the magazine with a small degree of reverence.  "*This, my friend,*" begins Giacomo, "*is a 2nd issue of Tel'Adre Magazine.  It dive into matters of distilling moonshine and mixing dyes... I mean, refining alchemical ingredients and medicine-crafting.  Because of its rarity and usefulness, I simply cannot let it go for less than 100 gems and believe me, at this price I'm practically cutting my own throat.  Care to broaden your alchemic horizons?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_tel_adre_magazine_issue2"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:467"
todo: 1
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need [$ todo("String(100 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You consider yourself fortunate to be quite literate in this day and age.  It certainly comes in handy with this magazine.  Obviously written by well-informed, would help you in producing stinky goo... and sometimes, alchemical products. [do goto giacomo.book_menu][do stat gems -= 100][do fx createKeyItem("Tel'Adre Magazine Issue 2", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_tel_adre_magazine_issue5"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_tel_adre_magazine_issue5", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 5\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 5\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:482"
todo: 0
---
[if ((keyItem("Tel'Adre Magazine Issue 5") >= 0))]**You already own the magazine 'Tel'Adre Magazine Issue 5'.**[do goto giacomo.book_menu][else]Giacomo holds up the magazine with a small degree of reverence.  "*This, my friend,*" begins Giacomo, "*is a 5th issue of Tel'Adre Magazine.  It dive into matters of so called fifth finger or green thumb.  Because of its rarity and usefulness, I simply cannot let it go for less than 100 gems and believe me, at this price I'm practically cutting my own throat.  Care to broaden your herbalism horizons?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_tel_adre_magazine_issue5"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:494"
todo: 1
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need [$ todo("String(100 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You consider yourself fortunate to be quite literate in this day and age.  It certainly comes in handy with this magazine.  Obviously written by well-informed, would help you in herb cultivation. [do goto giacomo.book_menu][do stat gems -= 100][do fx createKeyItem("Tel'Adre Magazine Issue 5", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_tel_adre_magazine_issue8"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_tel_adre_magazine_issue8", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 8\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 8\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:509"
todo: 0
---
[if ((keyItem("Tel'Adre Magazine Issue 8") >= 0))]**You already own the magazine 'Tel'Adre Magazine Issue 8'.**[do goto giacomo.book_menu][else]Giacomo holds up the magazine with a small degree of reverence.  "*This, my friend,*" begins Giacomo, "*is a 8th issue of Tel'Adre Magazine.  It dive into matters of so benefits of having all ten fingers... err well sometimes just eight to hold your farming tools.  Because of its rarity and usefulness, I simply cannot let it go for less than 100 gems and believe me, at this price I'm practically cutting my own throat.  Care to broaden your farming horizons?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_tel_adre_magazine_issue8"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:521"
todo: 1
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need [$ todo("String(100 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You consider yourself fortunate to be quite literate in this day and age.  It certainly comes in handy with this magazine.  Obviously written by well-informed, would help you in.... not cutting any of your fingers when you try to use farming tools. [do goto giacomo.book_menu][do stat gems -= 100][do fx createKeyItem("Tel'Adre Magazine Issue 8", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_tel_adre_magazine_issue10"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_tel_adre_magazine_issue10", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 10\") >= 0)))"}, {"label": "No", "goto": "giacomo.book_menu", "if": "(!((keyItem(\"Tel'Adre Magazine Issue 10\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:536"
todo: 0
---
[if ((keyItem("Tel'Adre Magazine Issue 10") >= 0))]**You already own the magazine 'Tel'Adre Magazine Issue 10'.**[do goto giacomo.book_menu][else]Giacomo holds up the magazine with a small degree of reverence.  "*This, my friend,*" begins Giacomo, "*is a 10th issue of Tel'Adre Magazine.  It dive into matters of so benefits of having all ten fingers... like to hold your pickaxe.  Because of its rarity and usefulness, I simply cannot let it go for less than 100 gems and believe me, at this price I'm practically cutting my own throat.  Care to broaden your mining horizons?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_tel_adre_magazine_issue10"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:548"
todo: 1
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need [$ todo("String(100 - player.gems)")] more gems to purchase this item.[do goto giacomo.book_menu][else]You consider yourself fortunate to be quite literate in this day and age.  It certainly comes in handy with this magazine.  Obviously written by well-informed, would help you in diggin the hole.... err mining to your heart content. [do goto giacomo.book_menu][do stat gems -= 100][do fx createKeyItem("Tel'Adre Magazine Issue 10", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_ll_herbs_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_ll_herbs_bag"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:563"
todo: 0
---
"*I see you keep herbs between your other stuff. Why not you buy this one bag that is much better to keep them in one place? Only 300 gems and i assure you not gonna find such good offer anywhere else...*"

<<<SCENE>>>
---
id: "giacomo.buy_ll_herbs_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:570"
todo: 6
---
[if ((player.gems < 300))]

Giacomo sighs, indicating you need 300 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the bag. **You acquired Herbs Bag (Lowest grade).**[do stat gems -= 300][do fx createKeyItem("Herbs Bag (Lowest grade)", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_l_herbs_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_l_herbs_bag"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:591"
todo: 0
---
"*I see you keep herbs between your other stuff. Why not you buy this one bag that is much better then the one you already have to keep them in one place? Only 500 gems and i assure you not gonna find such good offer anywhere else...*"

<<<SCENE>>>
---
id: "giacomo.buy_l_herbs_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:598"
todo: 8
---
[if ((player.gems < 500))]

Giacomo sighs, indicating you need 400 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the bag. **You acquired Herbs Bag (Low grade).**[do stat gems -= 500][do fx removeKeyItem("Herbs Bag (Lowest grade)")][do fx createKeyItem("Herbs Bag (Low grade)", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_potions_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_potions_bag"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:622"
todo: 0
---
"*I see you keep potions between your other stuff. Why not you buy this one bag that is much better to organize them? Only 300 gems and i assure you not gonna find such good offer anywhere else...*"

<<<SCENE>>>
---
id: "giacomo.buy_potions_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:629"
todo: 6
---
[if ((player.gems < 300))]

Giacomo sighs, indicating you need 300 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the bag. **You acquired Potions Bag (Lowest grade).**[do stat gems -= 300][do fx createKeyItem("Potions Bag (Lowest grade)", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_ore_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_ore_bag"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:650"
todo: 0
---
"*I see you have some pretty tarnished bag to store ores. Why not you buy this new one bag that is much better even if it's not better grade than the one you have now? Only 600 gems and i even gonna take your current bag. I assure you not gonna find such good offer anywhere else...*"

<<<SCENE>>>
---
id: "giacomo.buy_ore_bag"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:657"
todo: 6
---
[if ((player.gems < 600))]

Giacomo sighs, indicating you need 600 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the bag. It looking much better the one you had and checking inside it appears to have bit more space. As part of the deal you hand over current one to Giacomo. **You acquired Ore Bag (Lowest grade).**[do stat gems -= 600][do fx removeKeyItem("Tarnished Ore Bag (Lowest grade)")][do fx createKeyItem("Ore Bag (Lowest grade)", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_mysterious_seed"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_mysterious_seed"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:679"
todo: 0
---
"*Ah, that. That's just a seed I acquired from someone on my travels. They said planting it will result in something truly extraordinary to happen but I haven't really had the time to get around to it. Perhaps it'll be better suited for someone with more time on their hands? Maybe for let's say… 30 gems?*"

<<<SCENE>>>
---
id: "giacomo.buy_mysterious_seed"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:686"
todo: 0
---
[if ((player.gems < 30))]

Giacomo sighs, indicating you need 30 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the seed. It’s actually fairly large and light brown in color. Other than that it just looks like an ordinary seed. Maybe you'll plant it later to see what it'll grow into. **You acquired the Mysterious Seed.**[do stat gems -= 30][do flag CHRISTMAS_TREE_LEVEL = 1][do fx createKeyItem("Mysterious Seed", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_decorations"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_decorations"}, {"label": "No", "goto": "giacomo.misc_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:702"
todo: 0
---
"*Ah, yes! I make sure to keep these in stock for the season! Though not many people around here really buy these anymore… I can sell these to you for a decent price. Let's say about 100 gems?*"

<<<SCENE>>>
---
id: "giacomo.buy_decorations"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:709"
todo: 0
---
[if ((player.gems < 100))]

Giacomo sighs, indicating you need 100 gems to purchase this item.[do goto giacomo.misc_menu][else]

You decided to buy the seed. It’s actually fairly large and light brown in color. Other than that it just looks like an ordinary seed. Maybe you'll plant it later to see what it'll grow intoYou buy the package filled with holiday decorations. Inside are shiny, colorful ornaments, garland, and lights. You can't help but think this will be perfect for decorating the tree back at camp. **You acquired Holiday Decorations.**[do stat gems -= 100][do flag CHRISTMAS_TREE_LEVEL = 7][do fx createKeyItem("Decorations", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_torch"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_torch", "if": "(!((keyItem(\"Torch\") > 0)))"}, {"label": "No", "goto": "giacomo.misc_menu", "if": "(!((keyItem(\"Torch\") > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:725"
todo: 0
---
[if ((keyItem("Torch") > 0))]**Trying to cope with that pyromania? You already have a torch!**[do goto giacomo.misc_menu][else]Giacomo shrugs.  "*You may think this item to be unnecessary but it’s in the kit of any smart adventurers wishing to explore nowadays, who knows it might even save your life. Only 100 gems, I recommend it, really.*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_torch"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:737"
todo: 0
---
[if ((player.gems < 100))]

Giacomo sighs, indicating you need 100 gems to purchase this item.[do goto giacomo.misc_menu][else]The crazy merchant nods satisfied when you hand him over hundred gems and in exchange gives you a torch.[do stat gems -= 100][do fx createKeyItem("Torch", 0, 0, 0, 0)][do goto giacomo.misc_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_white_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_white_book"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:752"
todo: 0
---
Giacomo holds up a white book.  "*While you may not find value in this as a simple book,*", Giacomo opens, "*you never know what you may learn from it!  Maybe even some useful spell!  I will offer the super-cheap price of 100 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_white_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:759"
todo: 0
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need 100 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over a hundred gems and in exchange gives you a white book.[do stat gems -= 100][do fx takeItem("W__BOOK")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_grey_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_grey_book"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:773"
todo: 0
---
Giacomo holds up a grey book.  "*While you may not find value in this as a simple book,*", Giacomo opens, "*you never know what you may learn from it!  Maybe even some useful spell!  I will offer the super-cheap price of 500 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_grey_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:780"
todo: 0
---
[if ((player.gems < 500))]Giacomo sighs, indicating you need 500 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over five hundred gems and in exchange gives you a grey book.[do stat gems -= 500][do fx takeItem("G__BOOK")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_black_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_black_book"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:794"
todo: 0
---
Giacomo holds up a black book.  "*While you may not find value in this as a simple book,*", Giacomo opens, "*you never know what you may learn from it!  Maybe even some useful spell!  I will offer the super-cheap price of 100 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_black_book"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:801"
todo: 0
---
[if ((player.gems < 100))]Giacomo sighs, indicating you need 100 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over a hundred gems and in exchange gives you a black book.[do stat gems -= 100][do fx takeItem("B__BOOK")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_red_manuscript"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_red_manuscript"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:815"
todo: 0
---
Giacomo holds up a red manuscript.  "*While you may not find value in this as a simple manuscript,*", Giacomo opens, "*you never know what you may learn from it!  Maybe even some useful spell!  I will offer the super-cheap price of 125 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_red_manuscript"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:822"
todo: 0
---
[if ((player.gems < 125))]Giacomo sighs, indicating you need 125 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over a one hundred twenty five gems and in exchange gives you a red manuscript.[do stat gems -= 125][do fx takeItem("RMANUSC")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_crimson_jade"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_crimson_jade"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:836"
todo: 0
---
Giacomo holds up a crimson jade.  "*While you may not find value in this as a simple jade,*", Giacomo waves, "*you never know what you may learn from it!  Maybe even some useful soulskill!  I will offer the super-cheap price of 125 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_crimson_jade"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:843"
todo: 0
---
[if ((player.gems < 125))]Giacomo sighs, indicating you need 125 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over a one hundred twenty five gems and in exchange gives you a Crimson Jade.[do stat gems -= 125][do fx takeItem("CRIMS_J")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_elementalists_tome"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_elementalists_tome"}, {"label": "No", "goto": "giacomo.book_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:857"
todo: 0
---
Giacomo holds up an Elementalist’s Tome.  "*While you may not find value in this as a simple tome,*", Giacomo opens, "*you never know what you may learn from it!  I will offer the super-cheap price of 1,000 gems!*"

<<<SCENE>>>
---
id: "giacomo.buy_elementalists_tome"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:864"
todo: 0
---
[if ((player.gems < 1000))]Giacomo sighs, indicating you need 1,000 gems to purchase this item.[do goto giacomo.book_menu][else]The crazy merchant nods satisfied when you hand him over thousand gems and in exchange gives you an Elementalist’s Tome.[do stat gems -= 1000][do fx takeItem("E_TOME_")][do goto giacomo.book_menu][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_dildo"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_dildo", "if": "(!((keyItem(\"Dildo\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"Dildo\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:878"
todo: 0
---
[if ((keyItem("Dildo") >= 0))]**You already own a Dildo!**[do goto giacomo.erotica_menu][else]Giacomo takes out a slender tube roughly over half a foot in length.  "*Since you seek pleasure, this is as simple and effective as it gets.  This dildo is a healthy seven inches long and is suitable for most women and even adventurous men.  Pick a hole, stick it in and work it to your heart's content or your partner's pleasure.  The single-piece construction makes it solid, sturdy and straightforward.  For 20 gems, you can take matters into your own hands.  How about it?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_dildo"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:890"
todo: 1
---
[if ((player.gems < 20))]

Giacomo sighs, indicating you need [$ todo("String(20 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the Dildo[do goto giacomo.erotica_menu][do stat gems -= 20][do fx createKeyItem("Dildo", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_self_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_self_stimulation_belt", "if": "(!((keyItem(\"Self-Stimulation Belt\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"Self-Stimulation Belt\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:905"
todo: 0
---
[if ((keyItem("Self-Stimulation Belt") >= 0))]**You already own a Self-Stimulation Belt!**[do goto giacomo.erotica_menu][else]Giacomo holds up what appears to be a chastity belt.  However, this device has a dildo attached to the inside.  There is a small gearbox on the outside and a wind-up key is tethered to it.  The crazed merchant holds the contraption up and begins his liturgy.  "*Ah! Someone who both appreciates pleasure AND the wonders of artifice.  This naughty little piece of jewelry is designed to pleasure any woman all at the push of a button!  All you do is take this key, wind up the gear box...*"  Giacomo takes the key and inserts it into the box and winds it like a watch.  He then points to a switch.  "*...you then press this button and enjoy yourself!*"  Giacomo flips the switch and the dildo vibrates rapidly.  The distinct hum from the toy and the whirring of gears stirs your imagination.  Giacomo pipes up, breaking your train of thought.  "*This belt is not cheap, but it is most certainly worth the investment of 30 gems!*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_self_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:917"
todo: 1
---
[if ((player.gems < 30))]

Giacomo sighs, indicating you need [$ todo("String(30 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the Self-Stimulation Belt[do fx createKeyItem("Self-Stimulation Belt", 0, 0, 0, 0)][do goto giacomo.erotica_menu][do stat gems -= 30][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_all_natural_self_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_all_natural_self_stimulation_belt", "if": "(!((keyItem(\"All-Natural Self-Stimulation Belt\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"All-Natural Self-Stimulation Belt\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:931"
todo: 0
---
[if ((keyItem("All-Natural Self-Stimulation Belt") >= 0))]**You already own an All-Natural Self-Stimulation Belt!**[do goto giacomo.erotica_menu][else]The merchant places his bag on the ground.  He reaches into one of his purses and pulls out a pair of gloves.  After putting them on, he reaches into his bag and pulls out what appears to be a chastity belt.  The device has a clearly organic look to it.  In the center of the front cover is a nodule.  You have heard of similar devices.  They normally have a dildo attached to them to pleasure women.  "*This device is quite intriguing,*" Giacomo begins, "*This pleasure engine is NOT for the faint-of-heart.  Being constructed of materials from the workshops of biomechanical artificers, this device outperforms its mechanical cousin in every way.  Guaranteed to last longer than you do, this machine will give you as many mind-shattering orgasms as you can handle.  Unlike the mechanical belt, you do not need to wind it up.  It soaks up the power of the sun itself in an amazing feat of engineering.  Four hours a day is all it needs!  Keep in mind that if there is no sun for a couple of days, it will not work without a full day's sunshine.  You may wonder why I am wearing gloves.  Well, that is because of the pads on the belt.*"  Giacomo points to a couple of small, amber pads on the belt.  "*They are sensitive to human touch and activate the belt.  This is all yours for 40 gems and you get the gloves for free!  Again, this device offers ultimate pleasure.  If you can't handle it, I will not be offended if you turn it down.*"[if (((keyItem("Dangerous Plants") >= 0) && (player.inte > 39)))]

The nodule and the base of the stimulator look vaguely like some of the things you have seen in the Dangerous Plant book.  You wonder if there is not something devious about this item.  Giacomo is also sweating.  It is too cool for that, this time of year.[else][if ((player.inte > 29))]

You notice a change in Giacomo's attitude.  He REALLY wants to sell you this sex toy.  Something this exotic should cost much more than what he is offering.[/if][/if]

Do you buy the All-Natural Self-Stimulation Belt?[/if]

<<<SCENE>>>
---
id: "giacomo.buy_all_natural_self_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:953"
todo: 1
---
[if ((player.gems < 40))]

Giacomo sighs, indicating you need [$ todo("String(40 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the All-Natural Self-Stimulation Belt[do fx createKeyItem("All-Natural Self-Stimulation Belt", 0, 0, 0, 0)][do goto giacomo.erotica_menu][do stat gems -= 40][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_onahole", "if": "(!((keyItem(\"Plain Onahole\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"Plain Onahole\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:967"
todo: 0
---
[if ((keyItem("Plain Onahole") >= 0))]**You already own a Plain Onahole!**[do goto giacomo.erotica_menu][else]Giacomo takes out a pink cylinder from his bag.  It appears to be sealed at one end and the cap is topped with a piece of rubber that has a vertical slit.  "*Friend*," Giacomo starts, "*when you do not want to go through all of the shit to bag a woman, this is the thing for you.  It never says no, it never bitches and it never takes everything you own in a divorce.  All you do is get hard, slip your cock in the slit, work it at your pace and unload.  Simple is as simple does.  Take the top off for easy clean up and there you go!  As you can see it is portable and is much safer than risking some social disease from an errant barmaid.  I have plenty of these in stock and I can let it go for 20 gems.  What say you?*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:979"
todo: 1
---
[if ((player.gems < 20))]

Giacomo sighs, indicating you need [$ todo("String(20 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the Plain Onahole[do fx createKeyItem("Plain Onahole", 0, 0, 0, 0)][do goto giacomo.erotica_menu][do stat gems -= 20][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_deluxe_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_deluxe_onahole", "if": "(!((keyItem(\"Deluxe Onahole\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"Deluxe Onahole\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:993"
todo: 0
---
[if ((keyItem("Deluxe Onahole") >= 0))]**You already own a Deluxe Onahole!**[do goto giacomo.erotica_menu][else]Giacomo holds up a weirdly shaped lump of rubber.  One end is shaped and contoured like a woman's genitalia while the rest stretches out to almost a foot long.  "*This thing right here is excellent!  While a standard onahole will get you off, this has the look and feel of the real thing!  As you can see, the outside orifice looks just like a woman's privates and,*" Giacomo pauses to open the inside for you to view.  You see the inner folds and curves that are typical to the inside of a woman's womb, "*as you can see, great care has been taken to make the inside feel as much like a real pussy as possible.  You hammer your cock with this thing a few times and you may never want the real thing again!  If nothing else, it won't whine about you running out the door first thing in the morning.  50 gems is more than reasonable for all of the satisfaction this will bring.*"[/if]

<<<SCENE>>>
---
id: "giacomo.buy_deluxe_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1005"
todo: 1
---
[if ((player.gems < 50))]

Giacomo sighs, indicating you need [$ todo("String(50 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the Deluxe Onahole[do fx createKeyItem("Deluxe Onahole", 0, 0, 0, 0)][do goto giacomo.erotica_menu][do stat gems -= 50][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_all_natural_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_all_natural_onahole", "if": "(!((keyItem(\"All-Natural Onahole\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"All-Natural Onahole\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1019"
todo: 0
---
[if ((keyItem("All-Natural Onahole") >= 0))]**You already own an All-Natural Onahole!**[do goto giacomo.erotica_menu][else]Giacomo reaches into his bag and pulls out what looks like an oblong coconut.  It is roughly seven inches in diameter.  There is a distinctive opening in one end that is just large enough for an erect penis.  Inside the opening you see what looks like two pink cushions.  There are multiple symmetrical depressions surrounding the outside hole of the thing.  Giacomo's smile fades and he takes on a much more serious attitude befitting his aquiline face.  "*Miss,*" Giacomo states, "*without sounding too bold, it is no secret that members of the third gender are capable of sexual feats that force the other two genders into jealous fits.  Having bigger cocks than men, cumming more than an elephant and a pussy with the strength and coordination of a human hand, regular toys do not last long for you folk.  Hence, this little beasty.  I will tell you straightaway, only the third sex can handle this toy.  The other two genders simply do not have the stamina for it.  This thing is all-natural, meaning that it powers itself and is made with the Artificers' organic methods.  It will cease functioning if it is not used or you fail to give the opening a few drops of this fluid once every three days.*"  Giacomo pauses to hold up a small bottle.  He places the bottle down and continues his sales pitch, "*If you plan on not using this thing regularly, do not buy it.  These items are very rare and this one will probably be the only one you'll ever see.  Normally I pitch my products like crazy.  However, with this I do not need to.  This thing DOES work too well, and you WILL cum, period.  It will work you until you do not want it to work anymore.  It will not stop until IT decides to stop.  However, for the extreme needs of a lovely example of the dual-sex, it may be the very thing you need.  Again, this is for the ultimate hardcore pleasure seeker amongst the ultimate hardcore.  It costs a humble 150 gems, but for superhuman thrills, who can put a price tag on that?*[if (((keyItem("Dangerous Plants") >= 0) && (player.inte > 35)))]

While skillfully avoiding Giacomo's suspicion, you correctly surmise that the toy is not a toy at all.  It is the outer shell for a hybrid animal-plant.  The creature is very much alive.  While the technical name for this beast is in the usual unpronounceable scholastic gibberish, the common nickname for this is the "All-Day Sucker".  It gets its name due to the fact that its diet consists of high nutrient fluids, especially semen.  It was used both as a torture device and as a pleasure pet of the snobbish elite because it would clamp down upon the member of a person and not release until it has stimulated the person enough to ejaculate sufficiently to feed.  However, the All-Day Sucker swells up like fleas and ticks do, thus requiring hours of stimulation to have its fill.  There was something else about these things, but you cannot remember exactly what it was.[if ((player.inte > 65))]After a moment, you remember what it was you read.  Unlike many simple beasts, this creature has a male and a female gender.  The creature itself is similar to a tubeworm.  While the males are considered reasonably "safe", the females have a nasty habit of injecting its young inside the sex organs of the person using the thing, leaving the hapless person to convulse in endless, painful orgasms as the beasties wriggle around their insides until they are ready for birth.  The process takes about a week and recorded victims normally make full recoveries after a period of blindingly painful orgasms as they shoot out the young.  It is not a surprise to have people's hearts give out at the endless stimulation from the young.  The recovery time is quite long due to the stress on the body such overwhelming stimulus would generate.  Some ultra-extreme pleasure seekers actively look for these things just for this experience.

However, the problem is there is NO WAY to tell if this is male or female by looking at it.[/if][/if][/if]

<<<SCENE>>>
---
id: "giacomo.buy_all_natural_onahole"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1038"
todo: 1
---
[if ((player.gems < 150))]

Giacomo sighs, indicating you need [$ todo("String(150 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]After making the payment, Giacomo hands you the All-Natural Onahole[do fx createKeyItem("All-Natural Onahole", 0, 0, 0, 0)][do goto giacomo.erotica_menu][do stat gems -= 150][/if]

<<<SCENE>>>
---
id: "giacomo.pitch_dual_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.buy_dual_stimulation_belt", "if": "(!((keyItem(\"Dual Belt\") >= 0)))"}, {"label": "No", "goto": "giacomo.erotica_menu", "if": "(!((keyItem(\"Dual Belt\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1052"
todo: 0
---
[if ((keyItem("Dual Belt") >= 0))]**You already own a Dual Belt!**[do goto giacomo.erotica_menu][else]Giacomo smiles widely as you look through his wares seeing a strange looking device sitting there.  "*Ahh, I see you have spotted our latest piece of equipment.  Members of the third gender had a hard time finding enough pleasure to suit their special needs.  With this little device, you will never have to worry about satisfying your needs ever again.*"  He grins widely at you.  "*The deluxe dual belt will have you shaking in the throes of orgasm hours after a simple stim belt would leave you dry.  You will cum in this thing, and it will leave you running back to it anytime you need sexual gratification.  Everything else may as well be sandpaper on your skin.  Simply flick this switch here on the side to start it up and send yourself to heaven.  And you can have it for the low price of 50 gems.*"  He smiles again at you.  "*So, shall I hand it over to you?*" he asks.[/if]

<<<SCENE>>>
---
id: "giacomo.buy_dual_stimulation_belt"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1064"
todo: 1
---
[if ((player.gems < 50))]

Giacomo sighs, indicating you need [$ todo("String(50 - player.gems)")] more gems to purchase this item.[do goto giacomo.erotica_menu][else]You are a bit dubious at the pleasure it could offer you, but it would be better than being raped by the creatures constantly... maybe to even work out some excess lusts... hesitantly, you reach into your bag and grab 50 gems, handing it to him.  He greedily snatches it from your palm and hands you with the belt with a smile.  "*I promise you won't be disappointed.*"  He counts the gems and waves goodbye.

(**Dual Belt acquired!**)[do fx createKeyItem("Dual Belt", 0, 0, 0, 0)][do stat gems -= 50][do goto giacomo.erotica_menu][/if]

<<<SCENE>>>
---
id: "giacomo.worm_removal"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1080"
todo: 1
---
You toss the gems at the merchant, who calmly hands you the bottle. Gulping down the liquid, your guts light up as if you swallowed fire. Pain overwhelms your body and you drop to your knees convulsing. You curse the merchant for poisoning you, yet you can only choke out gibberish through your groans. The pain quickly focuses from your stomach to your crotch as the worms inside you are clearly NOT happy with what you have done. You fall onto your back as the thrashing overwhelms you. With an unexpected climax, every worm in your body fights to escape your gonads. The fat worm that resided deep in your sex lazily pushes itself out last.

Upon seeing the fat worm, Giacomo displays a freakish celerity by jumping off his cart, grabbing an empty container and collecting the fat worm. Regaining your senses, you look at him with inquisitive shock at what he just did.

"*You have to realize that I AM a merchant, after all.*", he calmly replies. "*Hell for you is heaven for someone else. This bugger will easily fetch 10,000 gems to some noble looking for a quick buzz. Don't WE know better!*"

The merchant puts away his prize and comes back to help you up. "*Here.*", he says as he shoves a couple of bottles into your hand. "*This is on the house. You probably need it after the shock of getting those things out.*"

[if ((player.hp > floor((maxHP() * 0.15))))][do stat HP = floor((maxHP() * 0.15))][/if][do fx removeStatusEffect("Infested")][do stat lust += -(99)][do stat cor += -(4)][do stat gems -= 175][do fx takeItem("VITAL_T")]

<<<SCENE>>>
---
id: "giacomo.worm_removal_offer"
npc: "giacomo"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "giacomo.worm_removal", "if": "(!((player.gems < 175)))"}, {"label": "No", "goto": "giacomo.giacomo_encounter", "if": "(!((player.gems < 175)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1099"
todo: 0
---
"*Been playing with creatures best left alone, I see*", he chuckles, "*Infestations of any kind are annoying, yet your plight is quite challenging given the magnitude of corrupt creatures around here. It is not the first time I have seen one infested with THOSE worms.*"

You ask how he knows of your change and the merchant giggles heartily.

"*Do not look at me as if I am a mystic.*", Giacomo heckles lightly. "*Your crotch is squirming.*"

Looking down, you realize how right he is and attempt to cover yourself in embarrassment.

"*Fear not!*", the purveyor jingles. "*I have something that will cure you of those little bastards. Of course, there is also a chance that it will purge your system in general. This potion is not cheap. I will trade it for 175 gems.*"

[if ((player.gems < 175))]You realize you don't have enough gems for such a pricey potion, but perhaps there is something else in his inventory you can buy.[do goto giacomo.giacomo_encounter][else]Do you purchase his cure?[/if]

<<<SCENE>>>
---
id: "giacomo.night_succubi_first_time"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1121"
todo: 0
---
As you sleep, your rest becomes increasingly disturbed.  You feel a great weight on top of you and you find it difficult to breathe.  Stirred to consciousness, your eyes are greeted by an enormous pair of blue tinged breasts.  The nipples are quite long and thick and are surrounded by large, round areola.  A deep, feminine voice breaks the silence.  "*I was wondering if you would wake up.*"  You turn your head to the voice to see the visage of a sharp-featured, attractive woman.  The woman grins mischievously and speaks again.  "*I was hoping that idiot, Giacomo, did not dilute the 'potion' again.*"  Your campfire reflects off the woman's face and her beauty contains some sharply contrasting features.  The pupils of her eyes are slit like a cat's.  As she grins, she bares her teeth, which contain two pairs of long and short fangs.  This woman is clearly NOT human!  In shock, you attempt to get up, only prompting the woman to prove her inhuman nature by grabbing your shoulders and pinning you to the ground.  You see that each finger on her hand also contains a fourth joint, further proving her status.  Before you can speak a word, the woman begins mocking your fear and places her face in front of yours.  Her face is almost certainly demonic in nature.

[if ((gender() == 0))]She quickly moves down to your crotch... only to discover no organs down there.

*record scratch*

"*Wait a fucking minute,*" the Succubus says, "*Where's your dick?!*"

As you state your genderless nature, the succubus hops off and from nowhere pulls out a large folder marked "*Corruption of Champions-Script*" and begins thumbing through the pages.  After finding the page she is looking for, she reads it and looks off into the distance in disgust.

"*Hey Fenoxo and Dxasmodeus!!!!!!*" the Succubus crows, "*The goddamn script says that I should be milking someone's DICK!!!  Man, futa, herm, I don't give a shit.  YOUR OWN FUCKING SCRIPT SAYS I SHOULD BE MOUNTING AND MILKING A COCK!!!!  THIS IS A SEX GAME!!!!!!  THAT MEANS FUCKING!  WHAT THE HELL AM I SUPPOSED TO FUCK???!!!*"

The Succubus looks at you with utter contempt, "*THIS motherfucker doesn't have a DAMN thing!  What am I supposed to do?!  I can't exactly order a fucking Happy Meal!!!!!*"

Throwing the script down in an utter rage, the tantrum continues, "*Goddammit!  I can't believe this shit!  HEY!!!!!  INTERN!!!!  Bring me my robe, aspirins and cancer sticks!!!!*"

The Succubus walks a few paces away where a plain-dressed woman with a clipboard hands the Succubus a pack of cigarettes and a small bottle of aspirin.  She takes a fistful of the painkillers and immediately lights up a smoke.  The Succubus takes a couple of drags off the cig and rubs her temples.

"*You two are killing me!*" she groans in clear frustration, "*I come to work for you perverts based off the promise of MORE perverts to feed from and you do THIS to me!  I can't work like this!*"

The plain woman hands the Succubus a robe, which she crudely puts on as she storms off into the night.

"*I will discuss this horseshit with my agent,*" the Succubus continues bitching, "*THIS was NOT in my contract.*"

The Succubus stops, turns and points to you in derision.  "*And YOU!  You no-cock, no-cunt having pissant!  Take your ass back to the lab before they find out you escaped!!!!!*"

The Succubus resumes her stormy exit.  You look at the bottle of Cerulean Potion and wonder if it REALLY had some psychotropics in it.  What the hell just happened?![do flag CERULEAN_POTION_NEUTER_ATTEMPTED = 1][do goto @camp][else][if ((gender() == 1))]"*Awwww!  Did my blue skin and pointy teeth scare you?*" she says in a childish voice.  "*Believe me stud, if I wanted to harm you, I would not have let you wake up at all.  I am here because you have 'called' me.*"  She teases you with the empty blue bottle you bought from the merchant.  "*My essence is in this bottle.  Any man who drinks this, I am compelled to return the pleasure by drinking his.*"  The demon woman reaches her skinny hand down to your crotch where you see you have become fiercely erect.  The demon gently strokes your cock until you begin oozing generous amounts of your own natural lubricants.  The demon takes one of her massive breasts and teases you with her fat nipples.  "*Open your mouth,*" she demands.  "*Take me into your mouth as I will soon take you into mine.*"

[else][if ((gender() == 3))][do flag CERULEAN_HERM_TIMES_USED += 1]
It is obvious that you have been confronted by a succubus.  As the fire illuminates your captor, her grin widens broadly.

"*Well, well, well!*" the Succubus jingles.  "*What have we here?!  A little girl with a big cock!*"

As the Succubus looks down at your [cock], you have quickly achieved one of the healthiest erections you have ever had.  The succubus quickly poises her hairy hole over your member and allows her weight to force your dick into her womb.  The demoness rests her weight in her lap as she allows you to fully penetrate her.  Her womb is hot and wet and her muscles have your prick in one of the strongest grips imaginable.  Even if you went totally limp, withdrawal would be an impossibility.  Wincing at the sudden crushing force of her vaginal muscles, the succubus giggles inhumanly.

"*Quit whimpering,*" the Succubus orders.  "*I hope the rumors about you futas are true.  I need a good, fiery load of cum to get me going.  I haven't had one in a while and as much as I LOVE men, they can only feed me so much.*"

You quickly try to struggle, but find the Succubus to be utterly dominating.  She wraps her arms around your back and entwines her lean legs around your hips.  The Succubus playfully licks your lips and grins.

"*You are getting your dick milked,*" the Succubus says flatly, "*Accept it.  Trust me, when I am done, you will want more of me, anyway.*"

As the Succubus finishes her ultimatum, you feel churning vaginal contractions stroking your massive cock.  Heavy, powerful, coordinated undulations work your dick as surely as the best handjob.  You quickly moan in shock and pleasure at such rough treatment.[/if][/if][do stat lust += 35][do goto giacomo.cerulean_succubus_encounter_part2][/if]

<<<SCENE>>>
---
id: "giacomo.cerulean_succubus_encounter_part2"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "giacomo.cerulean_succubus_encounter_part3"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1158"
todo: 0
---
[if ((gender() == 1))]Your natural instincts immediately take over and you open your mouth and allow her nipple inside.  Immediately, your mouth has a mind of its own as you press your head firmly into her breast and begin suckling the unnaturally long teat like a starving baby.  The demon-woman laughs in satisfaction.  "*To think, that you believed me to do you harm!*" she taunts.  "*Drink, little man.  Feed your lust as you will soon feed mine.*"  Immediately, you feel her milk flood your mouth.  Its taste immediately reminds you of the potion you got from Giacomo.  You realize the potion was not a potion at all, but this demon's breast milk!  Concerned only for your blind libido, the suction of your mouth coaxes torrents of the devil's fluid into your mouth and down your throat.  She continues teasing your cock only enough to maintain your erection.  In time, your stomach signals that you are full and you break the seal from her tit, making a loud 'pop'.  She briefly hoses you down with milk, soaking you.

The demon has a satisfied look on her face.  "*Did I taste good?  Was I wholesome and fulfilling?*" she asks.  "*Since you have fed from my life-milk, it is only fair that I do the same.  To be fair, 'yes', I am as fierce as I look and I will leave you sore and insensible.  However, I do so to pleasure you and feed myself.  Accept it and be happy.*"  She gives you another inhumanly toothy grin and kisses you deeply.  A small pang of fear still shoots through you as you feel the sharpness of her teeth.  She breaks away from your lips and sighs in excitement.  "*Now, I FEED!*" she utters jubilantly.[else]"*See,*" the Succubus says triumphantly, "*You are already enjoying it.  You don't even have to hump.  My cunt does all the work.  Try THAT with a human woman.  Good fucking luck.  Half of them don't even know how to keep a prick hard once it's inside them and then they bitch because THEY didn't cum.*"

The fierce milking continues for several minutes until you reflexively buck your hips as your inner organs fill with the white, milky life-water the demoness demands in order to slake her thirst.  Quick to take notice of your muscular reaction, the succubus snickers.

"*Ready to burst, are you?*" the Succubus playfully challenges.  "*Well, then.  No reason for you to hold back.*"[/if][do stat tou += 0.3][do stat lib += 0.5][do stat sens += 0.5][do stat lust += 5][do stat cor += 1]

<<<SCENE>>>
---
id: "giacomo.cerulean_succubus_encounter_part3"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "giacomo.cerulean_succubus_encounter_part4"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1174"
todo: 0
---
[if ((gender() == 1))]Rotating herself into a 69 position, she seizes your throbbing member and effortlessly begins deep throating.  Her thighs wrap around your head and confront you with her surprisingly hairy pussy.  Her clitoris is long and erect, begging for attention and the smell of her pheromones enslaves you.  You bury your face into her furry mound, ignoring your normal revulsion to such an unshaved state and begin eating her as well as any woman you have ever pleased.  The demon takes your cock out of her mouth to cry in delight.  "*YES, LITTLE MAN!*" she screams.  "*LICK ME!  TEASE ME!  LOVE MY WOMB WITH YOUR TONGUE!*"  She responds by clamping her mouth around the head of your penis and sucking smartly.  A sharp pain in your ass signals the entry of her bony fingers working their way to your inner manhood.  Finding the root of your sex easily, she mashes down to force you to cum.

Finding it impossible to resist such pleasure, you immediately begin cumming.  Glob after glob, stream after stream of your semen shoots into the woman's mouth.  Her timed sucking ensures that she swallows each drop as you launch it into her.  While you have been proud of the ability to cum in a woman for over a minute, you are wracked with both pain and pleasure as your ejaculations continue for almost ten.  Once you have spent your last, the demon releases your penis to bear down on your face with her thighs and unloads a massive squirting orgasm.  Your face is soaked with pussy juice as you see her cunt spasm from the force of her pleasure.  The sight of her rhythmic muscles is hypnotic.  She then promptly removes her finger from your ass.[else]The Succubus rears up and pins your shoulders firmly to the ground.  The speed of her vaginal contractions becomes impossibly fast.  As you look down at the Succubus' crotch, you can clearly see her contractions working your penis despite the massive growth of fur between your legs.  The pressure deep behind your cock is crushing.  With one last spasmodic push, you release a thick, superhuman gout of semen deep in the Succubus' cunt.  She lets out an inhuman howl of pleasure as her womb clamps down upon you like a vise.  She literally squeezes each stream and drop of cum out of you.

After a couple of minutes, you feel your dick weaken and begin going limp.  Satisfied, you feel the Succubus' grip on your prick release and you quickly fall out of her womb.  Much to your surprise, despite the massive load you released, not a single drop of cum falls out or is left on your prick.  The Succubus begins rubbing herself all over, clearly in post-orgasmic ecstasy from absorbing your fluids.  After a couple of chain-orgasms, the Succubus sits down next to the empty jar.

She places the mouth of the jar next to one of her fat nipples and begins milking her tit into the jar, filling it back up with her fluids.  She places the jar next to you and stands up.

"*It has been a long time since I soaked up a load that good,*" she says, "*Anytime you want more of that, just drink my milk again.  It's only fair.  I take your milk, you take mine.*"

She smiles and flies off, leaving you with a fresh bottle of "Cerulean Potion".  As pleasing as the experience was, it has left you thoroughly exhausted.[/if][do fx fatigue(20)][do fx orgasm()][do stat lib += 0.5]

<<<SCENE>>>
---
id: "giacomo.cerulean_succubus_encounter_part4"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1195"
todo: 0
---
[if ((gender() == 1))]She stands up and helps you to your feet.  While dazed, [if ((player.tallness < 80))]you see that she towers over you.  She must stand well over seven feet in height.  [/if][if (((player.tallness >= 80) && (player.tallness < 90)))]you see she is about as tall as you - around seven feet in height.  [/if][if ((player.tallness >= 90))]you see she's definitely shorter than you, only about seven feet tall.  [/if]She braces you against a tree and picks up the empty potion bottle.  Grabbing the tit you ignored during the unholy tryst, she pokes her nipple into the bottle and squeezes for about a minute.  Satisfied, she corks the bottle and hands it to you.  She begins licking her nectar off your face.  "*You have pleased me, little man,*" she coos.  "*It is a rare thing indeed for one of my meals to pleasure me so.  If you ever desire for me again, all you need is to drink my milk.  I will appear forthwith to let you suckle me and I will suckle you! We will feed each other and grow stronger for the effort!*"  She gives a giggle and disappears before your eyes.  At that moment the fatigue from the massive fucking you received catches up with you and you pass out in a slump.[do stat str += 0.5][do stat lust += 4][/if][do fx takeItem("CERUL_P")]

<<<SCENE>>>
---
id: "giacomo.night_succubi_repeat"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:1213"
todo: 15
---
[if ((gender() == 0))][if ((flag.CERULEAN_POTION_NEUTER_ATTEMPTED == 0))]
As you sleep, your rest becomes increasingly disturbed. You feel a great weight on top of you and you find it difficult to breathe. Stirred to consciousness, your eyes are greeted by an enormous pair of blue-tinged breasts. The nipples are quite long and thick and are surrounded by large, round areola. A deep, feminine voice breaks the silence, "*I was wondering if you would wake up.*" You turn your head to the voice to see the visage of a sharp featured, attractive woman. The woman grins mischievously and speaks again, "*I was hoping that idiot, Giacomo, did not dilute the 'potion' again.*" Your campfire reflects off the woman's face and her beauty contains some sharply contrasting features. The pupils of her eyes are slit like a cat's. As she grins, she bares her teeth, which contain two pairs of long and short fangs. This woman is clearly NOT human! In shock, you attempt to get up, only prompting the woman to prove her inhuman nature by grabbing your shoulders and pinning you to the ground. You see that each finger on her hand also contains a fourth joint, further proving her status. Before you can speak a word, the woman begins mocking your fear and places her face in front of yours. Her face is almost certainly demonic in nature.

She quickly moves down to your crotch...only to discover no organs down there.

*record scratch*

"*Wait a fucking minute.*", the Succubus says, "*Where's your dick?!*"

As you state your genderless nature, the succubus hops off and from nowhere pulls out a large folder marked "*Corruption of Champions-Script*" and begins thumbing through the pages. After finding the page she is looking for, she reads it and looks off into the distance in disgust.

"*Hey Fenoxo and Dxasmodeus!!!!!!*", the Succubus crows, "*The goddamn script says that I should be milking someone's DICK!!! Man, futa, herm, I don't give a shit. YOUR OWN FUCKING SCRIPT SAYS I SHOULD BE MOUNTING AND MILKING A COCK!!!! THIS IS A SEX GAME!!!!!! THAT MEANS FUCKING! WHAT THE HELL AM I SUPPOSED TO FUCK???!!!*"

The Succubus looks at you with utter contempt, "*THIS motherfucker doesn't have a DAMN thing! What am I supposed to do?! I can't exactly order a fucking Happy Meal!!!!!*"

Throwing the script down in an utter rage, the tantrum continues, "*Goddammit! I can't believe this shit! HEY!!!!! INTERN!!!! Bring me my robe, aspirins and cancer sticks!!!!*"

The Succubus walks a few paces away where a plain-dressed woman with a clipboard hands the Succubus a pack of cigarettes and a small bottle of aspirin. She takes a fistful of the painkillers and immediately lights up a smoke. The Succubus takes a couple of drags off the cig and rubs her temples.

"*You two are killing me!*", she groans in clear frustration, "*I come to work for you perverts based off the promise of MORE perverts to feed from and you do THIS to me! I can't work like this!*"

The plain woman hands the Succubus a robe, which she crudely puts on as she storms off into the night.

"*I will discuss this horseshit with my agent.*", the Succubus continues bitching, "*THIS was NOT in my contract.*"

The Succubus stops, turns and points to you in derision. "*And YOU! You no-cock, no-cunt having pissant! Take your ass back to the lab before they find out you escaped!!!!!*"

The Succubus resumes her stormy exit. You look at the bottle of Cerulean Potion and wonder if it REALLY had some psychotropics in it. What the hell just happened?![do flag CERULEAN_POTION_NEUTER_ATTEMPTED = 1][else]
As you begin to relax, you hear footsteps behind you, expecting the unholy interloper and pray for a better... and more understanding... encounter.

You turn around, hoping for an exciting encounter only to find a rather short, plain-faced woman with horned-rim glasses and a purple dress on. She appears to be holding a stack of papers in her hand.

"*Ahem.*", the woman says meekly, "*I hate to bother you, but I was sent by the CoC writers and staff to hand you this.*"

Scratching your head, you inquire what the document is. The woman smiles shyly and hands it to you.

"*This is the script and production notes for Corruption of Champions,*" she says with a small bit of pride, "*Apparently, you need to read the highlighted sections. They are important.*"

You take the script, scratching your head at the surreal nature of the moment. You thumb through the pages, finding virtually every aspect of your life and encounters written as if foreseen by great mystics. The accuracy is nothing short of horrifying. You find a highlighted section that appears to be what the woman is referring to. The note is terse and outright blunt.

"*GENDER NEUTRAL CHARACTERS ARE BUTT-MONKEYS. IF THE ENCOUNTER INVOLVES SEX, EXPECT SOMETHING FUCKED UP TO HAPPEN INSTEAD. ACTORS WHO PLAY NEUTER CHARACTERS SHOULD EXPECT TO PLAY ONLY FOR LULZ*."

The shock is overwhelming. The script basically says that you will never catch a break. As this reality drapes about you, the script disappears and you hear a cacophony of mocking laughter in all directions. The woman is nowhere to be found.

As the cacophony fades, you only hear one facetiously toned word,

"***Problem?***"[/if][do goto @camp][else][do fx orgasm()][do stat cor += 2][if ((gender() == 1))][if ((player.cor < 66))]
Against your better judgment, you've again partaken of the cerulean elixir and fallen asleep. You are quickly awakened by a thick nipple being thrust into your mouth and torrents of breast milk gushing down your throat as the succubus returns to have her way with you. Looking up, your eyes meet hers as a hungry manipulative grin stretches across her blue face. Unable to control your lust, your prick jumps to attention, which prompts the demoness to [if (isTaur())] crouch between your legs and impale herself on your [cock] with a wet sound caused by her well-lubricated vulva. Y[else] open her womb and quickly consume your [cock]. She embraces you, entrapping your head in her cleavage as y[/if]ou quickly feel her superhuman vaginal muscles work and stroke your [cock] better than any human woman or pair of hands could ever hope to accomplish. You are helpless as your unholy embrace milks both of you in an infernal symphony of debauchery. The familiar cramp of an impending ejaculation grips you and your twitching signals the succubus of your approaching climax.

[if (isTaur())]Pushing on your forelegs, she engulfs even more of your [$ desc('cock', 0)][else]Almost crushing your pelvis, she wraps her legs around your body[/if] and her muscles churn mercilessly demanding that you release your 'milk' as freely as she has released hers into you. Stimulated beyond any human ability to maintain control, you bear down and release a milky flood of your own inside the succubus. Moaning in ecstasy, she [if (isTaur())]arches under your belly as you feel your [cock] bending pleasurably inside her, and[else]releases you from her grip, allowing you to finally breathe deeply, and leans back, arching high to reveal your joined genitals in the moonlight. You visibly see[/if] her contractions milking your [cock] as fiercely as a maid milks a cow! Another torrent of cum pushes its way out of your body and you let out a moan of pleasure and exhaustion.

As you are passing out, you feel a deep kiss upon your lips from the succubus. "You taste better each time we join. Call upon me soon, lest I take what I want from you anyway,", says the lustful creature.

Fatigue takes you and you collapse into a deep sleep.  [else]
Knowing the succubus will come, you do not even bother trying to sleep. Instead, you prepare a little surprise for her. You briefly jerk off and start edging yourself, preparing a massive batch to unload inside her. Hopefully, she will be the one to get more than she bargained for.

The succubus comes, as you predicted. Despite her obvious strength and size difference to you, you grab her and push her down to the ground and immediately push your angry cock into her hairy hole. The succubus, surprised and enthralled, laughs at your aggression.

"*I thought I was the hungry one.*", she chuckles. "I am all yours, little man. FEED ME!"

You begin bucking your [if (isTaur())]flanks[else]hips[/if] in the all-too-familiar rhythm, hammering away at the succubus' cunt. Impressed with your initiative, she chooses to remain submissive as you work up an impressive load of spunk. Trying with all of your might, you continue to hold off your orgasm, painfully, as you continue stimulating your inhuman lover.

However, she senses your control and immediately brings her own muscles into the little love game. With one good squeeze, she breaks down any control and resistance you have. Sensing you are about to explode, she [if (isTaur())]pushes on your forelegs, impaling herself even deeper on your [$ desc('cock', 0)][else]wraps her legs around your hips and bears down[/if]. You feel the head of your prick push past the dilated opening in her cervix, which immediately contracts around your head. Your penis is literally trapped and caught in her womb!

Groaning loudly, long muscle spasms release the painfully stored semen into the deepest parts of the succubus. The sensation of your hot cum so deep inside her body triggers her peak. [if (isTaur())]She moans inhumanly, and reflexively digs her claws into your forelegs. Searing with lust, the pain means little to you as you only feel the sensation of your body forcing your fluids out of your body and into hers. You press your [cock] into her[else]She embraces you, moaning inhumanly, and reflexively digs her claws into your back. Searing with lust, the pain means little to you as you only feel the sensation of your body forcing your fluids out of your body and into hers. You slam your pelvis into hers[/if], as if to force yourself to cum harder than you already are capable of, prompting an equally pleasurable reaction from her.

For the first time since you have had your 'visits', the succubus appears winded. Without another word, her muscles release your manhood, which she quickly licks clean of your intermingled juices.  She tongues your face in lustful approval and flies away. You quickly fall asleep, utterly spent.  [/if][else][if ((gender() == 3))][if (((flag.CERULEAN_POTION_BAD_END_FUTA_COUNTER > 10) && (player.cor > 50)))]
As the Succubus mounts you, an uncontrollable urge takes over your mind and body. Without any thought, you quickly thrust one of her nipples in your mouth and begin suckling wildly like a newborn child. The Succubus cries in shock and pleasure as you begin feeding from her and quickly begins her ritualistic milking of your dong. The warm milk passes into your mouth and down your throat, where it settles peacefully in your stomach. The sensation of fulfillment from her tits is only eclipsed by the massive load of semen you feel cramping your prostate.[if (hasBalls())]  Even your nuts are unbearably sore.[/if]  As the milk begins to dry out of the Succubus' tit, you release it from your control and launch an impossible load of cum into the succubus. The demoness releases her hold of your cock and hops off your crotch and jumps to place her mouth over your erupting penis. Reflexively grabbing her head, you push your cock as deep as you can in her mouth and for minutes, pump stream after stream of hot lust into her gullet. After the last load leaves your dong, you pass out.

After a short time, you wake up sore from head to toe. The Succubus is sitting next to you with an utterly satisfied look on her face.

"*Well, this was unexpected.*", she says, "*I did not expect you to change. Normally, men are susceptible to my milk, but apparently it works on herms, too.*"

As you stand, you feel awkward as your body does not feel right. You look at the Succubus and she no longer appears as large as she once was. Quick to realize a problem, you look at your reflection in a small bucket at your campsite. Other than your own unique facial features, you see ANOTHER Cerulean Succubus looking back at you! You ARE a Cerulean Succubus![if ((((((((todo("player.racialScore(Races.HORSE, false)") + todo("player.racialScore(Races.DOG, false)")) + todo("player.racialScore(Races.NAGA, false)")) + todo("player.racialScore(Races.GOBLIN, false)")) + todo("player.racialScore(Races.SHARK, false)")) + todo("player.racialScore(Races.MINOTAUR, false)")) + todo("player.racialScore(Races.COW, false)")) > 5))]  All of the other corruptions and changes to your body have faded away as your new form has taken shape.[/if]  As the reality soaks in, you feel a sharp pain in your stomach and your cock. You NEED to feed. Cum, milk, it doesn't matter. Likewise, your dick is hard and you need to cum. Despite your need, you cannot bring yourself to masturbate. You want ANOTHER'S attention.

Without further acknowledgement, you take up your on your demonic wings to find your first "meal". The Succubus left behind simply giggles as she sees another of her kind take up the night in search for more meals and pleasure.[do fx gameOver()][else][do flag CERULEAN_HERM_TIMES_USED += 1][do flag CERULEAN_POTION_BAD_END_FUTA_COUNTER += 1]
As you begin to relax from a long day of adventuring, the succubus returns and lands squarely in your lap, just missing your throbbing erection. The succubus growls in arousal as she thrusts one of her fat nipples into your mouth. Reflexively, you begin suckling the teat with neither shame nor restraint. Milk floods into your mouth as you sense the weight of the succubus descend upon your cock. The familiar warmth and snugness of her cunt greet your hungry prick as her muscles begin the savory churning to coax your body into producing the 'milk' she needs to sate her own hunger. Your eyes roll back into your head as the torrent of milk pouring down your throat increases the sensitivity in all of your organs, compelling your hips to reflexively buck to press your dick deeper.

The Succubus restrains you without missing a stroke or disrupting your breastfeeding as the pangs of orgasmic pleasure swell up at the base of your cock. You wrap your arms forcefully around the succubus as you bear down upon your crotch, releasing the painfully stockpiled load of lust into the demoness' cunt for her own sustenance. The succubus lets out an inhuman howl of pleasure as her own orgasm begins to crush your cock, draining every last drop out of you.

Your consciousness begins to fade as the orgasm subsides. The succubus pops her tit out of your mouth and squeezes more of her essence into the empty bottle. She licks your lips and flies away just in time for you to pass out.  [if ((flag.CERULEAN_POTION_BAD_END_FUTA_COUNTER > 10))][do fx removeStatusEffect("SuccubiNight")][/if][do fx fatigue(20)][/if][/if][/if]
[do fx orgasm()][do stat str += roll("giacomo.night_succubi_repeat#15:0", 2)][do stat tou += roll("giacomo.night_succubi_repeat#15:1", 2)][do stat spe += roll("giacomo.night_succubi_repeat#15:2", 2)][do stat inte += roll("giacomo.night_succubi_repeat#15:3", 2)][do stat cor += 1][do fx takeItem("CERUL_P")][do goto @camp][/if]

<<<SCENE>>>
---
id: "giacomo.debit_weapon2__itype"
npc: "giacomo"
image: null
gates: []
effects: []
choices: []
next: "giacomo.potion_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Giacomo.as:321"
todo: 1
---
[do stat gems -= todo("itype.value")][do fx takeItem("itype")]

<<<SCENE>>>
---
id: "lumi.lumi_encounter"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_lab_choices", "if": "((flag.LUMI_MET == 0))"}, {"label": "No", "goto": "@camp", "if": "((flag.LUMI_MET == 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:15"
todo: 0
---
[if ((flag.LUMI_MET == 0))]You spot an anomaly in the barren wastes; a door that seems to be standing out in the middle of nowhere. Somehow, you figure that it must lead to some other part of the world, and the only reason it's here is because you can't get to where the door should be right now.

Do you open it?[else]You spot the door standing in the middle of nowhere again, and you guess that it will lead you back to Lumi's laboratory.  It swings open easily...[do goto lumi.lumi_lab_choices][/if]

<<<SCENE>>>
---
id: "lumi.lumi_lab_choices"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Enhance", "goto": "lumi.lumi_enhance0", "if": "(todo(\"lumiEnhance0(true)\"))"}, {"label": "Enhance", "goto": "lumi.lumi_enhance1", "if": "(todo(\"lumiEnhance1(true)\"))"}, {"label": "Shop", "goto": "lumi.lumi_shop"}, {"label": "Engineering", "goto": "lumi.lumi_engineering", "if": "(status.LumiWorkshop)"}, {"label": "Workshop", "goto": "lumi.lumi_workshop", "if": "(status.LumiWorkshop)"}, {"label": "GoblinMech", "goto": "lumi.lumi_garage_retry", "if": "((status.LumiWorkshop) && ((statusv(\"LumiWorkshop\", 2) < 1)))"}, {"label": "Garage", "goto": "lumi.lumi_garage", "if": "(!(status.LumiWorkshop))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:32"
todo: 2
---
[if ((flag.LUMI_MET == 0))][do flag LUMI_MET += 1]You open the door and carefully check inside for any enemies that may be trying to ambush you. The room seems to be some kind of alchemical lab, with shelves full of apparatuses all along the walls, a desk on one side of the room, and a long table across the room from you that is full of alchemical experiments in progress, many give off lots of smoke, and others are bottles of bubbling fluids.  A goblin wearing an apron and some kind of headband is sitting on a tall, wheeled stool; she is otherwise nude and seems to be watching at least 3 experiments right now. She suddenly turns around and looks straight in your direction.  It's hard to tell thanks to the dark goggles that hide her eyes from view, but you're fairly certain she's watching you.  After a few seconds she yells "*Cuths-tohmer!*" in a thick lisp. She looks harmless enough, so you step inside while she fiddles with her experiments, reducing the bubbling smoke.  She jumps down from her stool, tears off her apron, bounds over to the desk, and scrambles on top of it.

She's about 3 feet tall, with yellow-green skin, and wears her orange hair in a long ponytail that reaches to her knees.  Her breasts are about B cup, with average nipples that have been colored orange. All of her nails have been painted orange to match. She doesn't seem to ever stop moving, and while the majority of her face looks cute, it's a little hard to be sure while she's wearing those thick goggles.  The solid black lenses of her goggles make her look quite unsettling, stifling any appeal her form could inspire in you.

"*Stho, what can Lumi, Gobin Aochomist Extwaordinaire, do fo you today?*" asks the unusual goblin.

You explain that it's a little hard to understand her.  She sticks her tongue out at you, showing a VERY large stud in the middle of it, instantly explaining her lisp.  Rather than pushing the point, you ask her what she can do for you.  She pulls open a hatch on the top of the desk and pulls out a bottle of something and shakes it, "*Lumi can sell you some of her finely cwafted poetions fo a good pwice, ore, if you've alweady got some nice poetions or reagents, Lumi can make them even bettar. But tha cost a whole lot. If you were one of dee Followers, den maybe Lumi could make a special deal wit you; but the boss don't want me playin wit outsiders. Wat will it be?*"

[else]Once more, you step into Lumi's lab.  She's still working on her experiments. Before you even have a chance to call out to her, she has already pivoted to watch you.  In a flash her apron hits the floor and she is standing on her desk, asking,"*Stho, what can Lumi the Aochomist Extwaordinaire do fo you today?*"[/if]

<<<SCENE>>>
---
id: "lumi.lumi_enhance0"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Back", "goto": "lumi.lumi_lab_choices", "if": "(!((player.gems < 100)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:62"
todo: 2
---
"*Do you have 100 gems for de enhancement?*" asks Lumi.

[if ((player.gems < 100))]You shake your head no, and Lumi gives you a disappointed look and says, "*Den Lumi can do no enhancement for you. Anyfing else?*"

[do goto lumi.lumi_lab_choices][else]You nod and Lumi gives an excited yell, "*Yay! Lumi loves to do enhancement, what you want to be bettar?*"

[/if]

<<<SCENE>>>
---
id: "lumi.lumi_enhance_go0"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_enhance0"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:101"
todo: 5
---
[do stat gems -= 100][do fx consumeItem(0)]Lumi grabs the item from you and runs over to her table, stopping for only a second to put her apron on.  [if ((0 == "GLDSEED"))]She fiddles with it, coating it in exotic powders before she tosses the whole mess onto a hotplate.  It explodes, knocking the goblin flat on her ass.  She sits bolt upright and snatches up the now-glowing seed with a gloved hand.

[else][if ((0 == "FOXJEWL"))]Lumi stares wide-eyed into the fathoms of its depths.  She remains like that for several moments before you clear your throat, and then hurries off to work.  Flitting back and forth between the various beakers and test tubes that litter the workshop, she mixes chemicals seemingly at random, many of which bubble or explode rather violently.

After several minutes of this, she pours all of the reagents into a large beaker over an open flame.  The contents boil up through the neck of the flask and drip slowly down the condenser.  A ponderously large drop of black liquid builds up at the tip of the condenser, wobbling precipitously for a moment before finally falling onto the jewel with a splash.

The jewel soaks up the black fluid like a sponge, veins of sickening purple spreading across the surface like a spider's web.  A few moments later, the jewel is entirely purple, the mystic flames inside glowing a bright violet.

You reach out hesitantly and place the mystically enhanced teardrop-shaped jewel into your pouch.

[else][if ((0 == "KANGAFT"))]She fiddles with it, coating it in exotic powders before she tosses the whole mess onto a hotplate.  It explodes, knocking the goblin flat on her ass.  She sits bolt upright and snatches up the now-glowing fruit with a gloved hand.

[else][if ((roll("lumi.lumi_enhance_go0#0:0", 3) == 0))]She starts grabbing things from around the table, seemingly at random, and adds them to [$ todo("itype.longName")].  To your alarm, there is soon a large cloud of smoke coming off it! There is a strong smell to the smoke and it makes it hard to breathe.  Lumi grabs a mask out of a drawer and puts it on, continuing with her work unperturbed.  She suddenly stops and you wonder if she is done, but she takes off her mask and inhales deeply of the smoke, then keels over!  As you go over to help her she suddenly stands up, waves away some of the smoke, and says, "*All dun!*"

[else][if ((roll("lumi.lumi_enhance_go0#1:1", 3) == 1))]Taking hold of one of the bottles that were sitting where she put the tray, she seems to think for a moment before tossing the bottle into one of the corners of the room.  It shatters just behind the table, and a small puff of smoke goes up into the air.  You're a little nervous about that bottle, but before you have a chance to say anything, two more bottles fly off and join it; this time causing a small explosion. You ask her what she is thinking tossing those aside, and she simply responds, "*Dey were in my way.*"

"*What?!  So you just toss things that explode to the side?*"

*"Don worry, I'll put counter agents in dere at de end of de day.  An I never throw stuff da'll do any damage.  Done!*"

[else][if ((roll("lumi.lumi_enhance_go0#1:2", 3) == 2))]She adds a few things to the tray before moving down the table.  She adds some reagents to a bubbling chemical reaction, and then adds some more ingredients to that.  You wonder why she just left [$ todo("itype.longName")] there to work on something else.  Then Lumi moves back across the table, past where [$ todo("itype.longName")] sits, to start adding things to something else.  Before you have a chance to complain, she moves back to [$ todo("itype.longName")] and continues.  You decide that it's probably best not to ask about her work ethic and just let her do her thing; she has more experience than you, after all.

POP! You look over in surprise as the first thing she worked on makes a small explosion.  POW! Now the second experiment has blown up!  You start to move in alarm, wondering if Lumi really knows what she's doing; just before [$ todo("itype.longName")] seems to explode with an incredible BOOM.  Lumi stops moving for a moment, looking straight ahead before saying, "*Dat was a gud one, Lumi dun!*"

[/if][/if][/if][/if][/if][/if][do fx takeItem("nextItem")]

<<<SCENE>>>
---
id: "lumi.lumi_enhance1"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Back", "goto": "lumi.lumi_lab_choices", "if": "(!((player.gems < 100)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:128"
todo: 2
---
"*Do you have 100 gems for de enhancement?*" asks Lumi.

[if ((player.gems < 100))]You shake your head no, and Lumi gives you a disappointed look and says, "*Den Lumi can do no enhancement for you. Anyfing else?*"

[do goto lumi.lumi_lab_choices][else]You nod and Lumi gives an excited yell, "*Yay! Lumi loves to do enhancement, what you want to be bettar?*"

[/if]

<<<SCENE>>>
---
id: "lumi.lumi_enhance_go1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_enhance1"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:164"
todo: 5
---
[do stat gems -= 100][do fx consumeItem(0)]Lumi grabs the item from you and runs over to her table, stopping for only a second to put her apron on.  [if ((roll("lumi.lumi_enhance_go1#0:0", 3) == 0))]She starts grabbing things from around the table, seemingly at random, and adds them to [$ todo("itype.longName")].  To your alarm, there is soon a large cloud of smoke coming off it! There is a strong smell to the smoke and it makes it hard to breathe.  Lumi grabs a mask out of a drawer and puts it on, continuing with her work unperturbed.  She suddenly stops and you wonder if she is done, but she takes off her mask and inhales deeply of the smoke, then keels over!  As you go over to help her she suddenly stands up, waves away some of the smoke, and says, "*All dun!*"

[else][if ((roll("lumi.lumi_enhance_go1#1:1", 3) == 1))]Taking hold of one of the bottles that were sitting where she put the tray, she seems to think for a moment before tossing the bottle into one of the corners of the room.  It shatters just behind the table, and a small puff of smoke goes up into the air.  You're a little nervous about that bottle, but before you have a chance to say anything, two more bottles fly off and join it; this time causing a small explosion. You ask her what she is thinking tossing those aside, and she simply responds, "*Dey were in my way.*"

"*What?!  So you just toss things that explode to the side?*"

*"Don worry, I'll put counter agents in dere at de end of de day.  An I never throw stuff da'll do any damage.  Done!*"

[else][if ((roll("lumi.lumi_enhance_go1#1:2", 3) == 2))]She adds a few things to the tray before moving down the table.  She adds some reagents to a bubbling chemical reaction, and then adds some more ingredients to that.  You wonder why she just left [$ todo("itype.longName")] there to work on something else.  Then Lumi moves back across the table, past where [$ todo("itype.longName")] sits, to start adding things to something else.  Before you have a chance to complain, she moves back to [$ todo("itype.longName")] and continues.  You decide that it's probably best not to ask about her work ethic and just let her do her thing; she has more experience than you, after all.

POP! You look over in surprise as the first thing she worked on makes a small explosion.  POW! Now the second experiment has blown up!  You start to move in alarm, wondering if Lumi really knows what she's doing; just before [$ todo("itype.longName")] seems to explode with an incredible BOOM.  Lumi stops moving for a moment, looking straight ahead before saying, "*Dat was a gud one, Lumi dun!*"

[/if][/if][/if][do fx takeItem("nextItem")]

<<<SCENE>>>
---
id: "lumi.lumi_shop"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Lust Draft", "goto": "lumi.lumi_lust_draft_pitch"}, {"label": "Goblin Ale", "goto": "lumi.lumi_pitch_gobbo_ale"}, {"label": "Ovi Elixir", "goto": "lumi.lumi_pitch_ovi_elixer"}, {"label": "G.Tech.C.", "goto": "lumi.lumi_pitch_goblin_technomancer_clothes"}, {"label": "Tech.Bra", "goto": "lumi.lumi_pitch_technomancer_bra"}, {"label": "Tech.Pan", "goto": "lumi.lumi_pitch_technomancer_panties"}, {"label": "SellMats", "goto": "lumi.lumi_sell"}, {"label": "Leave", "goto": "lumi.lumi_lab_choices"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:187"
todo: 0
---
You ask Lumi if you can see her potions.  She smiles at you and pulls out several bottles from her desk and shows them to you.

"*Gawantied qwality, made by Lumi herself,*" she says proudly.

Lust Draft - 15 gems
Goblin Ale - 20 gems
Oviposition Elixir - 45 gems
Goblin Technomancer clothes - 400 gems
Technomancer bra - 600 gems
Technomancer panties - 600 gems

<<<SCENE>>>
---
id: "lumi.lumi_lust_draft_pitch"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__consumablesL_DRAFT"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:204"
todo: 0
---
You point at the bottle filled with bubble-gum pink fluid.

"*De lust dwaft? Always a favowite, with it you nevar have to worwy about not bein weady for sexy time; one of my fiwst creations. 15 gems each.*"

Will you buy the lust draft?

<<<SCENE>>>
---
id: "lumi.lumi_pitch_gobbo_ale"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__consumablesGOB_ALE"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:212"
todo: 0
---
You point at the flagon. "*Oh? Oh thats Lumi's... actually no, dat tispsy stuff for 20 gems. You'll like if you want to be like Lumi. Do you like it?*"

Will you buy the goblin ale?

<<<SCENE>>>
---
id: "lumi.lumi_pitch_ovi_elixer"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__consumablesOVIELIX"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:220"
todo: 0
---
You point at the curious hexagonal bottle. "*De Oviposar Elixir? Made baithsed on da giant bee's special stuff dey give deir queen. It will help make de burfing go faster, an if you dwink it while you awen pweggy, iw will give you some eggs to burf later. More dwinks, eqwals more and biggar eggs. Lumi charges 45 gems for each dose.*"

Will you buy the Ovi Elixir?

<<<SCENE>>>
---
id: "lumi.lumi_pitch_goblin_technomancer_clothes"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__armorsGTECHC_"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:228"
todo: 0
---
Lumi nods at your pick. "*Buyin dese? Smart move. Nevar ouant ta work ouit stuff dats gunna gat ruined if some oil drips on it. Dese are true mechanist clothes. Sturdy, durable and best ov all, adaptable ta any gadget ya may plug ta dem.*"

Will you buy the Goblin Technomancer clothes? (for 400 gems)

<<<SCENE>>>
---
id: "lumi.lumi_pitch_technomancer_bra"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__undergarmentsTECHBRA"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:236"
todo: 0
---
Lumi nods at your pick. "*Buyin dese? Smart move. Nevar ouant ta work ouit stuff dats gunna gat ruined if some oil drips on it. Dese are true mechanist clothes. Sturdy, durable and best ov all, adaptable ta any gadget ya may plug ta dem.*"

Will you buy the Technomancer bra? (for 600 gems)

<<<SCENE>>>
---
id: "lumi.lumi_pitch_technomancer_panties"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_purchase__undergarmentsT_PANTY"}, {"label": "No", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:244"
todo: 0
---
Lumi nods at your pick. "*Buyin dese? Smart move. Nevar ouant ta work ouit stuff dats gunna gat ruined if some oil drips on it. Dese are true mechanist clothes. Sturdy, durable and best ov all, adaptable ta any gadget ya may plug ta dem.*"

Will you buy the Technomancer panties? (for 600 gems)

<<<SCENE>>>
---
id: "lumi.lumi_purchase"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_sell"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Metal Plates", "goto": "lumi.lumi_sell_mats_metal_plates"}, {"label": "Leave", "goto": "lumi.lumi_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:282"
todo: 0
---
"*Aye [if (gender() != 2)]lad[else]lass[/if] what ya got for trade today?*"

<<<SCENE>>>
---
id: "lumi.lumi_sell_mats_metal_plates"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Sell 1", "goto": "lumi.lumi_sell_mats_metal_plates_amount", "if": "((\"MetalPieces\" >= 1))"}, {"label": "Sell 5", "goto": "lumi.lumi_sell_mats_metal_plates_amount", "if": "((\"MetalPieces\" >= 5))"}, {"label": "Sell 10", "goto": "lumi.lumi_sell_mats_metal_plates_amount", "if": "((\"MetalPieces\" >= 10))"}, {"label": "Sell 50", "goto": "lumi.lumi_sell_mats_metal_plates_amount", "if": "((\"MetalPieces\" >= 50))"}, {"label": "No", "goto": "lumi.lumi_sell"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:291"
todo: 0
---
"*Ya want to sell me this thing? Sure I will take it from you but only for 20 gem. I ain't running a pawn shop or charity booth here, this is a lab and I need parts and fundings. So in what quantity are we speaking?*"

<<<SCENE>>>
---
id: "lumi.lumi_sell_mats_metal_plates_amount"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_sell_mats_metal_plates"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:303"
todo: 3
---
[do stat gems += (((todo("metal_pieces") * 20) * 2) * 2)][if ((perk.Greedy || perk.TravelingMerchantOutfit))]Thanks to a little magic and a lot of hard bargaining you managed to sell your items for more than normal.

[/if]You shake hands with Lumi and trade off the parts.

"*Happy doing business with you… anything else or can I get back to work?*"

<<<SCENE>>>
---
id: "lumi.lumi_sell_mats_metal_plates_no"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_sell_mats_metal_plates"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:316"
todo: 0
---
You would rather think it through first. This here is prime quality material after all.

"*Hardly but if you wanna keep it and think it over then no skin off my back i'll obtain myself the thing the same way I do normally. So anything else you wanted [name]?*"

<<<SCENE>>>
---
id: "lumi.lumi_garage"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_garage_yes", "if": "(isGoblinoid(false))"}, {"label": "No", "goto": "lumi.lumi_garage_no", "if": "(isGoblinoid(false))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:322"
todo: 0
---
[do fx createStatusEffect("LumiWorkshop", 0, 0, 0, 0)]In the corner of Lumi’s weird shop, there is a large door to a room filled with similarly weird items, you ask Lumi about them.

"*Oh ya lookin fer goblin tech? It's not fer sale but I sell pieces and tools fer engineers. Perhaps ya would be interested into a Cock axial resonator or a vibrafronics spinning battery?*"

You didn’t understand half of what she said and admit as much.

"*Ah, go fegures. True genius is dyin thase days. Sure, I make sex toys and poetions but I think the true arft still is in a functional goblin mech!*"

A goblin mech?

"*I often forget fome people especially non goblin don’t exactly know what a mech is…basically it’s a sort ov combat confraption a goblin can drive. I have an alpha version jast right dere[if (isGoblinoid(false))]if you have da gems fer it.*"

She points at what looks like a goblin sized seat mounted on a weird six legged contraption.

"*It can ba customised in dozens of ways if yer smart enough and have da time fer it. Fer only 500 gem it’s yours... Interested?*"

[else]but there's no way I'd sell that ta a non goblin, who knows, ya common folks could hurt yeerself badly just tryin ta drive it.</i>"

[/if]

<<<SCENE>>>
---
id: "lumi.lumi_garage_yes"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:346"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]You hand over the gems to Lumi who nods.

"*Good deal [if (gender() != 2)]stud[else]girl[/if] ya won’t regret it. In da events ya need bluefrints for new gadgets and upgrades I can sell ya a fopy of mines, fer a price. Speafing of which ya will need a proper workshap to craft. Ya are free ta use mine until you have somehow built yer own.*"

[do fx addStatusValue("LumiWorkshop", 2, 1)][do fx takeItem("GOBMALP")][do goto @camp][else]You would love to purchase the mech but you are somewhat low on gems.

"*Well that’s a shame but nonetheless ya can always just come back lafer right?*"

[/if]

<<<SCENE>>>
---
id: "lumi.lumi_garage_no"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:360"
todo: 0
---
You tell the goblin you will think it over and leave the shop.

<<<SCENE>>>
---
id: "lumi.lumi_garage_retry"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "lumi.lumi_garage_yes", "if": "(isGoblinoid())"}, {"label": "No", "goto": "lumi.lumi_garage_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:364"
todo: 0
---
You inquire on the goblin mech.

"*Oh ya came back on your decision? Sure I still have it in the backroom. 500 gems as before.*"

<<<SCENE>>>
---
id: "lumi.lumi_engineering"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Metal pieces", "goto": "lumi.lumi_engineering_buy_metal_pieces"}, {"label": "EnergyCore BP", "goto": "lumi.lumi_engineering_buy_blueprint_energy_core", "if": "((keyItem(\"Blueprint - Energy Core\") < 0))"}, {"label": "Mechanism BP", "goto": "lumi.lumi_engineering_buy_blueprint_mechanism", "if": "((keyItem(\"Blueprint - Mechanism\") < 0))"}, {"label": "Toolbelt", "goto": "lumi.lumi_engineering_buy_blueprint_toolbelt", "if": "(((keyItem(\"Toolbelt\") < 0) && (keyItem(\"Blueprint - Toolbelt\") < 0)))"}, {"label": "Potent Drug injectors", "goto": "lumi.lumi_engineering_buy_blueprint_potent_drug_injectors", "if": "(((keyItem(\"Potent Drug injectors\") < 0) && (keyItem(\"Blueprint - Potent Drug injectors\") < 0)))"}, {"label": "Improved Drug injectors", "goto": "lumi.lumi_engineering_buy_blueprint_improved_drug_injectors", "if": "((((keyItem(\"Improved Drug injectors\") < 0) && (keyItem(\"Potent Drug injectors\") < 0)) && (keyItem(\"Blueprint - Improved Drug injectors\") < 0)))"}, {"label": "Drug injectors", "goto": "lumi.lumi_engineering_buy_blueprint_drug_injectors", "if": "(((((keyItem(\"Drug injectors\") < 0) && (keyItem(\"Improved Drug injectors\") < 0)) && (keyItem(\"Potent Drug injectors\") < 0)) && (keyItem(\"Blueprint - Drug injectors\") < 0)))"}, {"label": "Gun Scope with Aimbot", "goto": "lumi.lumi_engineering_buy_blueprint_gun_scope_with_aimbot", "if": "(((keyItem(\"Gun Scope with Aimbot\") < 0) && (keyItem(\"Blueprint - Gun Scope with Aimbot\") < 0)))"}, {"label": "Gun Scope with Aim tech", "goto": "lumi.lumi_engineering_buy_blueprint_gun_scope_with_aim_tech", "if": "((((keyItem(\"Gun Scope with Aim tech\") < 0) && (keyItem(\"Gun Scope with Aimbot\") < 0)) && (keyItem(\"Blueprint - Gun Scope with Aim tech\") < 0)))"}, {"label": "Gun Scope", "goto": "lumi.lumi_engineering_buy_blueprint_gun_scope", "if": "(((((keyItem(\"Gun Scope\") < 0) && (keyItem(\"Gun Scope with Aim tech\") < 0)) && (keyItem(\"Gun Scope with Aimbot\") < 0)) && (keyItem(\"Blueprint - Gun Scope\") < 0)))"}, {"label": "S.A Tech Goggles", "goto": "lumi.lumi_engineering_buy_blueprint_sa_tech_goggle", "if": "(((keyItem(\"Blueprint - S.A Tech Goggle\") < 0) && (keyItem(\"Blueprint - Scanner goggle\") >= 0)))"}, {"label": "Scanner goggles", "goto": "lumi.lumi_engineering_buy_blueprint_scanner_goggle", "if": "(((keyItem(\"Blueprint - Scanner goggle\") < 0) && (keyItem(\"Blueprint - Machinist Goggles\") >= 0)))"}, {"label": "Machinist Goggles", "goto": "lumi.lumi_engineering_buy_blueprint_machinist_goggles", "if": "((keyItem(\"Blueprint - Machinist Goggles\") < 0))"}, {"label": "Nitro Boots", "goto": "lumi.lumi_engineering_buy_blueprint_nitro_boots", "if": "(((keyItem(\"Nitro Boots\") < 0) && (keyItem(\"Blueprint - Nitro Boots\") < 0)))"}, {"label": "Rocket Boots", "goto": "lumi.lumi_engineering_buy_blueprint_rocket_boots", "if": "((((keyItem(\"Rocket Boots\") < 0) && (keyItem(\"Nitro Boots\") < 0)) && (keyItem(\"Blueprint - Rocket Boots\") < 0)))"}, {"label": "Spring Boots", "goto": "lumi.lumi_engineering_buy_blueprint_spring_boots", "if": "(((((keyItem(\"Spring Boots\") < 0) && (keyItem(\"Rocket Boots\") < 0)) && (keyItem(\"Nitro Boots\") < 0)) && (keyItem(\"Blueprint - Spring Boots\") < 0)))"}, {"label": "M.G.S. bracer", "goto": "lumi.lumi_engineering_buy_blueprint_mgs_bracer", "if": "(((keyItem(\"M.G.S. bracer\") < 0) && (keyItem(\"Blueprint - M.G.S. bracer\") < 0)))"}, {"label": "Powboy", "goto": "lumi.lumi_engineering_buy_blueprint_powboy", "if": "((((keyItem(\"Powboy\") < 0) && (keyItem(\"M.G.S. bracer\") < 0)) && (keyItem(\"Blueprint - Powboy\") < 0)))"}, {"label": "Power bracer", "goto": "lumi.lumi_engineering_buy_blueprint_power_bracer", "if": "(((((keyItem(\"Power bracer\") < 0) && (keyItem(\"Powboy\") < 0)) && (keyItem(\"M.G.S. bracer\") < 0)) && (keyItem(\"Blueprint - Power bracer\") < 0)))"}, {"label": "Ripper 2.0", "goto": "lumi.lumi_engineering_buy_blueprint_ripper2", "if": "(((keyItem(\"Blueprint - Ripper 2.0\") < 0) && (keyItem(\"Blueprint - Ripper 1.0\") >= 0)))"}, {"label": "Ripper 1.0", "goto": "lumi.lumi_engineering_buy_blueprint_ripper1", "if": "(((keyItem(\"Blueprint - Ripper 1.0\") < 0) && (keyItem(\"Blueprint - Machined greatsword\") >= 0)))"}, {"label": "Mach. greatsword", "goto": "lumi.lumi_engineering_buy_blueprint_machined_greatsword", "if": "((keyItem(\"Blueprint - Machined greatsword\") < 0))"}, {"label": "Mech UPGR", "goto": "lumi.lumi_engineering_mech_upgrades", "if": "((keyItem(\"Toolbelt\") >= 0))"}, {"label": "MechanicWrench", "goto": "lumi.lumi_engineering_buy_set1", "if": "(((keyItem(\"Mechanic's Wrench\") < 0)) && ((player.gems >= 50)))"}, {"label": "EngineersToolbox", "goto": "lumi.lumi_engineering_buy_set2", "if": "(((keyItem(\"Engineer's Toolbox\") < 0)) && ((player.gems >= 100)))"}, {"label": "Back", "goto": "lumi.lumi_lab_choices"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:373"
todo: 0
---
I will ask Lia to write smth for this section.

<<<SCENE>>>
---
id: "lumi.lumi_engineering_mech_upgrades"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "UpgrArmor 3.0", "goto": "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating3", "if": "(((keyItem(\"Upgraded Armor plating 3.0\") < 0) && (keyItem(\"Blueprint - Upgraded Armor plating 3.0\") < 0)))"}, {"label": "UpgrArmor 2.0", "goto": "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating2", "if": "((((keyItem(\"Upgraded Armor plating 2.0\") < 0) && (keyItem(\"Upgraded Armor plating 3.0\") < 0)) && (keyItem(\"Blueprint - Upgraded Armor plating 2.0\") < 0)))"}, {"label": "UpgrArmor 1.0", "goto": "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating1", "if": "(((((keyItem(\"Upgraded Armor plating 1.0\") < 0) && (keyItem(\"Upgraded Armor plating 2.0\") < 0)) && (keyItem(\"Upgraded Armor plating 3.0\") < 0)) && (keyItem(\"Blueprint - Upgraded Armor plating 1.0\") < 0)))"}, {"label": "Taser O.B.", "goto": "lumi.lumi_engineering_buy_blueprint_taser_overcharge_battery", "if": "(((keyItem(\"Taser with an overcharged battery\") < 0) && (keyItem(\"Blueprint - Taser with an overcharged battery\") < 0)))"}, {"label": "Taser", "goto": "lumi.lumi_engineering_buy_blueprint_taser", "if": "((((keyItem(\"Taser\") < 0) && (keyItem(\"Taser with an overcharged battery\") < 0)) && (keyItem(\"Blueprint - Taser\") < 0)))"}, {"label": "Safety bubble", "goto": "lumi.lumi_engineering_buy_blueprint_safety_bubble", "if": "(((keyItem(\"Safety bubble\") < 0) && (keyItem(\"Blueprint - Safety bubble\") < 0)))"}, {"label": "Machine Gun MK3", "goto": "lumi.lumi_engineering_buy_blueprint_machine_gun_mk3", "if": "(((keyItem(\"Machine Gun MK3\") < 0) && (keyItem(\"Blueprint - Machine Gun MK3\") < 0)))"}, {"label": "Machine Gun MK2", "goto": "lumi.lumi_engineering_buy_blueprint_machine_gun_mk2", "if": "((((keyItem(\"Machine Gun MK2\") < 0) && (keyItem(\"Machine Gun MK3\") < 0)) && (keyItem(\"Blueprint - Machine Gun MK2\") < 0)))"}, {"label": "Machine Gun MK1", "goto": "lumi.lumi_engineering_buy_blueprint_machine_gun_mk1", "if": "(((((keyItem(\"Machine Gun MK1\") < 0) && (keyItem(\"Machine Gun MK2\") < 0)) && (keyItem(\"Machine Gun MK3\") < 0)) && (keyItem(\"Blueprint - Machine Gun MK1\") < 0)))"}, {"label": "Repeater Gun", "goto": "lumi.lumi_engineering_buy_blueprint_repeater_gun", "if": "((((((keyItem(\"Repeater Gun\") < 0) && (keyItem(\"Machine Gun MK1\") < 0)) && (keyItem(\"Machine Gun MK2\") < 0)) && (keyItem(\"Machine Gun MK3\") < 0)) && (keyItem(\"Blueprint - Repeater Gun\") < 0)))"}, {"label": "Dynapunch G.", "goto": "lumi.lumi_engineering_buy_blueprint_dynapunch_glove", "if": "(((keyItem(\"Dynapunch Glove\") < 0) && (keyItem(\"Blueprint - Dynapunch Glove\") < 0)))"}, {"label": "Whitefire B.C.", "goto": "lumi.lumi_engineering_buy_blueprint_whitefire_beam_cannon", "if": "(((keyItem(\"Whitefire Beam Cannon\") < 0) && (keyItem(\"Blueprint - Whitefire Beam Cannon\") < 0)))"}, {"label": "Snowball G.", "goto": "lumi.lumi_engineering_buy_blueprint_snowball_generator", "if": "(((keyItem(\"Snowball Generator\") < 0) && (keyItem(\"Blueprint - Snowball Generator\") < 0)))"}, {"label": "Raijin blaster", "goto": "lumi.lumi_engineering_buy_blueprint_raijin_blaster", "if": "((((keyItem(\"Raijin blaster\") < 0) && (keyItem(\"Blueprint - Raijin blaster\") < 0)) && (keyItem(\"Taser with an overcharged battery\") >= 0)))"}, {"label": "Gravity shots", "goto": "lumi.lumi_engineering_buy_blueprint_gravity_shots", "if": "((((keyItem(\"Gravity shots\") < 0) && (keyItem(\"Blueprint - Gravity shots\") < 0)) && (keyItem(\"MK2 Jetpack\") >= 0)))"}, {"label": "Medical Dispenser 2.0", "goto": "lumi.lumi_engineering_buy_blueprint_medical_dispenser2", "if": "(((keyItem(\"Medical Dispenser 2.0\") < 0) && (keyItem(\"Blueprint - Medical Dispenser 2.0\") < 0)))"}, {"label": "Stimpack Dispenser 1.0", "goto": "lumi.lumi_engineering_buy_blueprint_stimpack_dispenser1", "if": "((((keyItem(\"Stimpack Dispenser 1.0\") < 0) && (keyItem(\"Medical Dispenser 2.0\") < 0)) && (keyItem(\"Blueprint - Stimpack Dispenser 1.0\") < 0)))"}, {"label": "Omni Missile", "goto": "lumi.lumi_engineering_buy_blueprint_omni_missile", "if": "(((keyItem(\"Omni Missile\") < 0) && (keyItem(\"Blueprint - Omni Missile\") < 0)))"}, {"label": "Missile launcher", "goto": "lumi.lumi_engineering_buy_blueprint_missile_launcher", "if": "((((keyItem(\"Missile launcher\") < 0) && (keyItem(\"Omni Missile\") < 0)) && (keyItem(\"Blueprint - Missile launcher\") < 0)))"}, {"label": "Lustnade Launcher", "goto": "lumi.lumi_engineering_buy_blueprint_lustnade_launcher", "if": "(((keyItem(\"Lustnade Launcher\") < 0) && (keyItem(\"Blueprint - Lustnade Launcher\") < 0)))"}, {"label": "Aphrodigas Gun", "goto": "lumi.lumi_engineering_buy_blueprint_aphrodigas_gun", "if": "((((keyItem(\"Aphrodigas Gun\") < 0) && (keyItem(\"Lustnade Launcher\") < 0)) && (keyItem(\"Blueprint - Aphrodigas Gun\") < 0)))"}, {"label": "Impregnator 1.0", "goto": "lumi.lumi_engineering_buy_blueprint_impregnator1", "if": "(((keyItem(\"Impregnator 1.0\") < 0) && (keyItem(\"Blueprint - Impregnator 1.0\") < 0)))"}, {"label": "SPMK1", "goto": "lumi.lumi_engineering_buy_blueprint_spmk1", "if": "((((keyItem(\"SPMK1\") < 0) && (keyItem(\"Impregnator 1.0\") < 0)) && (keyItem(\"Blueprint - SPMK1\") < 0)))"}, {"label": "Cum Reservoir", "goto": "lumi.lumi_engineering_buy_blueprint_cum_reservoir", "if": "(((((keyItem(\"Cum Reservoir\") < 0) && (keyItem(\"SPMK1\") < 0)) && (keyItem(\"Impregnator 1.0\") < 0)) && (keyItem(\"Blueprint - Cum Reservoir\") < 0)))"}, {"label": "MK2 Jetpack", "goto": "lumi.lumi_engineering_buy_blueprint_mk2_jetpack", "if": "(((keyItem(\"MK2 Jetpack\") < 0) && (keyItem(\"Blueprint - MK2 Jetpack\") < 0)))"}, {"label": "Jetpack", "goto": "lumi.lumi_engineering_buy_blueprint_jetpack", "if": "((((keyItem(\"Jetpack\") < 0) && (keyItem(\"MK2 Jetpack\") < 0)) && (keyItem(\"Blueprint - Jetpack\") < 0)))"}, {"label": "Back", "goto": "lumi.lumi_engineering"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:417"
todo: 0
---


<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_toolbelt"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:447"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Toolbelt!**[do fx createKeyItem("Blueprint - Toolbelt", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_potent_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:460"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Potent Drug injectors!**[do fx createKeyItem("Blueprint - Potent Drug injectors", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_improved_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:473"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Improved Drug injectors!**[do fx createKeyItem("Blueprint - Improved Drug injectors", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:486"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Drug injectors!**[do fx createKeyItem("Blueprint - Drug injectors", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_gun_scope_with_aimbot"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:499"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Gun Scope with Aimbot!**[do fx createKeyItem("Blueprint - Gun Scope with Aimbot", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_gun_scope_with_aim_tech"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:512"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Gun Scope with Aim tech!**[do fx createKeyItem("Blueprint - Gun Scope with Aim tech", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_gun_scope"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:525"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Gun Scope!**[do fx createKeyItem("Blueprint - Gun Scope", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_sa_tech_goggle"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:538"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - S.A Tech Goggle!**[do fx createKeyItem("Blueprint - S.A Tech Goggle", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_scanner_goggle"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:551"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Scanner goggle!**[do fx createKeyItem("Blueprint - Scanner goggle", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_machinist_goggles"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:564"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Machinist Goggles!**[do fx createKeyItem("Blueprint - Machinist Goggles", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_nitro_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:577"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Nitro Boots!**[do fx createKeyItem("Blueprint - Nitro Boots", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_rocket_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:590"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Rocket Boots!**[do fx createKeyItem("Blueprint - Rocket Boots", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_spring_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:603"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Spring Boots!**[do fx createKeyItem("Blueprint - Spring Boots", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_mgs_bracer"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:616"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - M.G.S. bracer!**[do fx createKeyItem("Blueprint - M.G.S. bracer", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_powboy"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:629"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Powboy!**[do fx createKeyItem("Blueprint - Powboy", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_power_bracer"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:642"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Power bracer!**[do fx createKeyItem("Blueprint - Power bracer", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_ripper2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:655"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Ripper 2.0!**[do fx createKeyItem("Blueprint - Ripper 2.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_ripper1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:668"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Ripper 1.0!**[do fx createKeyItem("Blueprint - Ripper 1.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_machined_greatsword"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:681"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Machined greatsword!**[do fx createKeyItem("Blueprint - Machined greatsword", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating3"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:694"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Upgraded Armor plating 3.0!**[do fx createKeyItem("Blueprint - Upgraded Armor plating 3.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:707"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Upgraded Armor plating 2.0!**[do fx createKeyItem("Blueprint - Upgraded Armor plating 2.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_upgraded_armor_plating1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:720"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Upgraded Armor plating 1.0!**[do fx createKeyItem("Blueprint - Upgraded Armor plating 1.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_taser_overcharge_battery"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:733"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Taser with an overcharged battery!**[do fx createKeyItem("Blueprint - Taser with an overcharged battery", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_taser"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:746"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Taser!**[do fx createKeyItem("Blueprint - Taser", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_safety_bubble"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:759"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Safety bubble!**[do fx createKeyItem("Blueprint - Safety bubble", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_machine_gun_mk3"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:772"
todo: 0
---
[if ((player.gems >= 2000))][do stat gems -= 2000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Machine Gun MK3!**[do fx createKeyItem("Blueprint - Machine Gun MK3", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_machine_gun_mk2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:785"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Machine Gun MK2!**[do fx createKeyItem("Blueprint - Machine Gun MK2", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_machine_gun_mk1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:798"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Machine Gun MK1!**[do fx createKeyItem("Blueprint - Machine Gun MK1", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_repeater_gun"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:811"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Repeater Gun!**[do fx createKeyItem("Blueprint - Repeater Gun", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_dynapunch_glove"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:824"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Dynapunch Glove!**[do fx createKeyItem("Blueprint - Dynapunch Glove", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_whitefire_beam_cannon"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:837"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Whitefire Beam Cannon!**[do fx createKeyItem("Blueprint - Whitefire Beam Cannon", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_snowball_generator"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:850"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Snowball Generator!**[do fx createKeyItem("Blueprint - Snowball Generator", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_raijin_blaster"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:863"
todo: 0
---
[if ((player.gems >= 1500))][do stat gems -= 1500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Raijin blaster!**[do fx createKeyItem("Blueprint - Raijin blaster", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_gravity_shots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:876"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Gravity shots!**[do fx createKeyItem("Blueprint - Gravity shots", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_medical_dispenser2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:889"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Medical Dispenser 2.0!**[do fx createKeyItem("Blueprint - Medical Dispenser 2.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_stimpack_dispenser1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:902"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Stimpack Dispenser 1.0!**[do fx createKeyItem("Blueprint - Stimpack Dispenser 1.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_missile_launcher"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:915"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Missile launcher!**[do fx createKeyItem("Blueprint - Missile launcher", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_omni_missile"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:928"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Omni Missile!**[do fx createKeyItem("Blueprint - Omni Missile", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_aphrodigas_gun"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:941"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Aphrodigas Gun!**[do fx createKeyItem("Blueprint - Aphrodigas Gun", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_lustnade_launcher"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:954"
todo: 0
---
[if ((player.gems >= 1000))][do stat gems -= 1000]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Lustnade Launcher!**[do fx createKeyItem("Blueprint - Lustnade Launcher", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_cum_reservoir"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:967"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Cum Reservoir!**[do fx createKeyItem("Blueprint - Cum Reservoir", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_spmk1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:980"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - SPMK1!**[do fx createKeyItem("Blueprint - SPMK1", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_impregnator1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:993"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Impregnator 1.0!**[do fx createKeyItem("Blueprint - Impregnator 1.0", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_jetpack"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1006"
todo: 0
---
[if ((player.gems >= 500))][do stat gems -= 500]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Jetpack!**[do fx createKeyItem("Blueprint - Jetpack", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_mk2_jetpack"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1019"
todo: 0
---
[if ((player.gems >= 100))][do stat gems -= 100]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - MK2 Jetpack!**[do fx createKeyItem("Blueprint - MK2 Jetpack", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_energy_core"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1045"
todo: 0
---
[if ((player.gems >= 50))][do stat gems -= 50]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Energy Core!**[do fx createKeyItem("Blueprint - Energy Core", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_mechanism"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1058"
todo: 0
---
[if ((player.gems >= 50))][do stat gems -= 50]Lumi seals the blueprint in a tube and displays it on the counter.

"*Greaf far you that ya starting a new project. Ya tell me the result in a few days gotcha?*"

**Gained Key Item: Blueprint - Mechanism!**[do fx createKeyItem("Blueprint - Mechanism", 0, 0, 0, 0)][do goto lumi.lumi_engineering][else]You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

[do goto lumi.lumi_engineering][/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_blueprint_not_enough_gems"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_engineering"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1071"
todo: 0
---
You would like to buy this item but you're short on gems...

"*Forry friend but I don't give my fhings far free. Ya get the gems you need then come back here ta buy it.*"

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_metal_pieces"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Buy 1", "goto": "lumi.lumi_engineering_buy_metal_pieces_amount", "if": "((player.gems >= 100))"}, {"label": "Buy 5", "goto": "lumi.lumi_engineering_buy_metal_pieces_amount", "if": "((player.gems >= 500))"}, {"label": "Buy 10", "goto": "lumi.lumi_engineering_buy_metal_pieces_amount", "if": "((player.gems >= 1000))"}, {"label": "Buy 15", "goto": "lumi.lumi_engineering_buy_metal_pieces_amount", "if": "((player.gems >= 1500))"}, {"label": "Buy 20", "goto": "lumi.lumi_engineering_buy_metal_pieces_amount", "if": "((player.gems >= 2000))"}, {"label": "Back", "goto": "lumi.lumi_engineering"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1076"
todo: 0
---
"*Metal plate ya say? Ya it'l only be 100 gems each hun.*"

Metal Pieces: [$ "MetalPieces"]/200

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_metal_pieces_amount"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_engineering_buy_metal_pieces"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1098"
todo: 4
---
[do stat gems -= (todo("metal_pieces") * 100)]Lumi get you a box of those from her backroom.

"*Ta craft stuff ya need metal fortunately fer you I got plenty of dese.*"

[if (("MetalPieces" > 200))]Unfortunately, your metal pieces supply seem to be full. You inform her. She refunds you the gems.

[do stat gems += (("MetalPieces" - 200) * 100)]Metal Pieces: [$ "MetalPieces"]/200[/if]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_set1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_engineering"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1121"
todo: 0
---
[do stat gems -= 50]Lumi shrugs.

"*I'm surprised ya don'f gat one of dese already. Its used in next to everything in everyday goblin life. Y'all need one to craft anything of note.*"

**Gained Key Item: Mechanic's Wrench!**[do fx createKeyItem("Mechanic's Wrench", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "lumi.lumi_engineering_buy_set2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: "lumi.lumi_engineering"
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1131"
todo: 0
---
[do stat gems -= 100]Lumi shrugs.

"*'m surprised ya don'f gat one of dese already. Yall need one to craft.*"

**Gained Key Item: Engineer's Toolbox!**[do fx createKeyItem("Engineer's Toolbox", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "lumi.lumi_workshop"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "Energy Core", "goto": "lumi.lumi_workshop_energy_core", "if": "(((isGoblinoid(false)) && ((((keyItem(\"Blueprint - Energy Core\") >= 0) && (\"MetalPieces\" >= 5)) && item.GOLCORE))) && !((\"EnergyCoreResc\" >= 200)))"}, {"label": "Mechanism", "goto": "lumi.lumi_workshop_mechanism", "if": "(((isGoblinoid(false)) && ((((keyItem(\"Blueprint - Mechanism\") >= 0) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 200)))) && !((\"MechanismResc\" >= 200)))"}, {"label": "Toolbelt", "goto": "lumi.lumi_workshop_toolbelt", "if": "((isGoblinoid(false)) && ((((keyItem(\"Blueprint - Toolbelt\") >= 0) && (player.inte >= 25)) && (\"MetalPieces\" >= 1))))"}, {"label": "P.D.Injectors", "goto": "lumi.lumi_workshop_potent_drug_injectors", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Potent Drug injectors\") >= 0) && (player.inte >= 100)) && (keyItem(\"Improved Drug injectors\") >= 0)) && (\"MetalPieces\" >= 3)) && (\"NailsResc\" >= 30)) && item.L_DRAFT)))"}, {"label": "I.D.Injectors", "goto": "lumi.lumi_workshop_improved_drug_injectors", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Improved Drug injectors\") >= 0) && (keyItem(\"Drug injectors\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 2)) && (\"NailsResc\" >= 20)) && item.L_DRAFT)))"}, {"label": "D,Injectors", "goto": "lumi.lumi_workshop_drug_injectors", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Drug injectors\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 1)) && (\"NailsResc\" >= 10)) && item.L_DRAFT)))"}, {"label": "G.S./w Aimbot", "goto": "lumi.lumi_workshop_gun_scope_with_aimbot", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Gun Scope with Aimbot\") >= 0) && (keyItem(\"Gun Scope with Aim tech\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 1))))"}, {"label": "G.S./w Aim tech", "goto": "lumi.lumi_workshop_gun_scope_with_aim_tech", "if": "((isGoblinoid(false)) && ((((((keyItem(\"Blueprint - Gun Scope with Aim tech\") >= 0) && (keyItem(\"Gun Scope\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 300))))"}, {"label": "Gun Scope", "goto": "lumi.lumi_workshop_gun_scope", "if": "((isGoblinoid(false)) && ((((((keyItem(\"Blueprint - Gun Scope\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 1)) && (\"NailsResc\" >= 100))))"}, {"label": "Mach.Goggles", "goto": "lumi.lumi_workshop_machinist_goggles", "if": "((isGoblinoid(false)) && ((((((keyItem(\"Blueprint - Machinist Goggles\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 1)) && (\"NailsResc\" >= 100))))"}, {"label": "Scan.goggles", "goto": "lumi.lumi_workshop_scanner_goggle", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Scanner goggle\") >= 0) && (player.inte >= 75)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 200)) && (\"EnergyCoreResc\" >= 2)) && item.MACHGOG)))"}, {"label": "S.A.T.Goggles", "goto": "lumi.lumi_workshop_sa_tech_goggle", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - S.A Tech Goggle\") >= 0) && (player.inte >= 100)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 300)) && (\"EnergyCoreResc\" >= 5)) && item.SCANGOG)))"}, {"label": "Nitro Boots", "goto": "lumi.lumi_workshop_nitro_boots", "if": "((isGoblinoid(false)) && ((((((((keyItem(\"Blueprint - Nitro Boots\") >= 0) && (player.inte >= 100)) && (keyItem(\"Rocket Boots\") >= 0)) && (\"MetalPieces\" >= 15)) && (\"NailsResc\" >= 300)) && (\"MechanismResc\" >= 3)) && item.SALAMFW)))"}, {"label": "Rocket Boots", "goto": "lumi.lumi_workshop_rocket_boots", "if": "((isGoblinoid(false)) && ((((((((keyItem(\"Blueprint - Rocket Boots\") >= 0) && (player.inte >= 75)) && (keyItem(\"Spring Boots\") >= 0)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 200)) && (\"MechanismResc\" >= 2)) && item.SALAMFW)))"}, {"label": "Spring Boots", "goto": "lumi.lumi_workshop_spring_boots", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Spring Boots\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 100)) && (\"MechanismResc\" >= 1))))"}, {"label": "M.G.S. bracer", "goto": "lumi.lumi_workshop_mgs_bracer", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - M.G.S. bracer\") >= 0) && (player.inte >= 100)) && (keyItem(\"Powboy\") >= 0)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 300)) && (\"EnergyCoreResc\" >= 4))))"}, {"label": "Powboy", "goto": "lumi.lumi_workshop_powboy", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Powboy\") >= 0) && (player.inte >= 75)) && (keyItem(\"Power bracer\") >= 0)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 200)) && (\"EnergyCoreResc\" >= 1))))"}, {"label": "Power bracer", "goto": "lumi.lumi_workshop_power_bracer", "if": "((isGoblinoid(false)) && (((((((keyItem(\"Blueprint - Power bracer\") >= 0) && (((keyItem(\"Drug injectors\") >= 0) || (keyItem(\"Improved Drug injectors\") >= 0)) || (keyItem(\"Potent Drug injectors\") >= 0))) && (player.inte >= 50)) && (\"MetalPieces\" >= 3)) && (\"NailsResc\" >= 100)) && (\"EnergyCoreResc\" >= 1))))"}, {"label": "Mach. greatsword", "goto": "lumi.lumi_workshop_machined_greatsword", "if": "((isGoblinoid(false)) && (((((((((keyItem(\"Blueprint - Machined greatsword\") >= 0) && (((keyItem(\"Power bracer\") >= 0) || (keyItem(\"Powboy\") >= 0)) || (keyItem(\"M.G.S. bracer\") >= 0))) && perk.JobWarrior) && (player.inte >= 50)) && (\"MetalPieces\" >= 3)) && (\"NailsResc\" >= 200)) && (\"EnergyCoreResc\" >= 1)) && (\"MechanismResc\" >= 2))))"}, {"label": "Ripper 1.0", "goto": "lumi.lumi_workshop_ripper1", "if": "((isGoblinoid(false)) && ((((((((keyItem(\"Blueprint - Ripper 1.0\") >= 0) && (player.inte >= 75)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 2)) && (\"MechanismResc\" >= 5)) && item.MACGRSW)))"}, {"label": "Ripper 2.0", "goto": "lumi.lumi_workshop_ripper2", "if": "((isGoblinoid(false)) && ((((((((keyItem(\"Blueprint - Ripper 2.0\") >= 0) && (player.inte >= 100)) && (\"MetalPieces\" >= 30)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 5)) && (\"MechanismResc\" >= 10)) && item.RIPPER1)))"}, {"label": "Mech UPGR", "goto": "lumi.lumi_workshop_mech_upgrades", "if": "((isGoblinoid(false)) && ((((player.vehiclesName == \"Goblin Mech Alpha\") || (player.vehiclesName == \"Goblin Mech Prime\")) || (player.vehiclesName == \"Giant Slayer Mech\"))))"}, {"label": "Back", "goto": "@camp", "if": "((isGoblinoid(false)) && (status.PCDaughtersWorkshop))"}, {"label": "Back", "goto": "lumi.lumi_lab_choices", "if": "((isGoblinoid(false)) && !(status.PCDaughtersWorkshop))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1142"
todo: 3
---
[if (isGoblinoid(false))][if (status.PCDaughtersWorkshop)]You reply that you're here to perform some tinkering of your own.

[if ((statusv("PCDaughtersWorkshop", 1) > 1))]"*Well sure Ma, we left your work desk untouched so anything you may have started is still there.*"

[else]"*Just pick any work desk you want Mom, we’re all looking forward to see what ya'll create.*"

[do fx addStatusValue("PCDaughtersWorkshop", 1, 2)][/if]You wave her a 'See you later' then move over to your table. Time to get to work.

[else][if ((statusv("LumiWorkshop", 1) > 0))]"*Well sure I laft yer worf desk untouched so anything ya may have started is ftill there.*"

Lumi hands you a key and you use it to get inside the workshop.

[else]"*Ga ahead then, jast don’t break anyfhing that is not yours. Ya may use da table in the left corner though obviously ya use yer own tools and materials, nof mines.*"

Lumi hands you a key and you use it to get inside the workshop. It’s actually neat inside with ample space to craft. As told you find a work desk on the left which will likely be where you will make most of your contraptions. There is even the proper area to park your mech for upgrades.

[do fx addStatusValue("LumiWorkshop", 1, 1)][/if][/if]Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
Metal Pieces: [$ "MetalPieces"]/200
Mechanisms: [$ "MechanismResc"]/200
Energy Cores: [$ "EnergyCoreResc"]/200

Which blueprints will you work on today?

[if ((keyItem("Blueprint - Potent Drug injectors") >= 0))]Potent Drug injectors - Req. 100+ int, Improved Drug injectors, 3 metal pieces, 30 nails, 15 Lust Drafts.
[/if][if ((keyItem("Blueprint - Improved Drug injectors") >= 0))]Improved Drug injectors - Req. 75+ int, Drug injectors, 2 metal pieces, 20 nails, 10 Lust Drafts.
[/if][if ((keyItem("Blueprint - Drug injectors") >= 0))]Drug injectors - Req. 50+ int, Toolbelt, 1 metal piece, 10 nails, 5 Lust Drafts.
[/if][if ((keyItem("Blueprint - Gun Scope with Aimbot") >= 0))]Gun Scope with Aimbot - Req. 100+ int, Toolbelt, 10 metal pieces, 500 nails, 1 energy core.
[/if][if ((keyItem("Blueprint - Gun Scope with Aim tech") >= 0))]Gun Scope with Aim tech - Req. 75+ int, Gun Scope, 5 metal pieces, 300 nails.
[/if][if ((keyItem("Blueprint - Gun Scope") >= 0))]Gun Scope - Req. 50+ int, Toolbelt, 1 metal piece, 100 nails.
[/if][if ((keyItem("Blueprint - Nitro Boots") >= 0))]Nitro Boots - Req. 100+ int, Rocket Boots, 15 metal pieces, 300 nails, 3 mechanism, 5 firemander whiskey.
[/if][if ((keyItem("Blueprint - Rocket Boots") >= 0))]Rocket Boots - Req. 75+ int, Spring Boots, 10 metal pieces, 200 nails, 1 firemander whiskey, 2 mechanism.
[/if][if ((keyItem("Blueprint - Spring Boots") >= 0))]Spring Boots - Req. 50+ int, Toolbelt, 5 metal pieces, 100 nails, 1 mechanism.
[/if][if ((keyItem("Blueprint - M.G.S. bracer") >= 0))]M.G.S. bracer - Req. 100+ int, Powboy, 10 metal pieces, 500 nails, 4 energy core.
[/if][if ((keyItem("Blueprint - Powboy") >= 0))]Powboy - Req. 75+ int, Power bracer, 5 metal pieces, 200 nails, 1 energy core.
[/if][if ((keyItem("Blueprint - Power bracer") >= 0))]Power bracer - Req. 50+ int, any Drug injector, 3 metal pieces, 100 nails, 1 energy core.
[/if][else]Lumi answers by the negative when you ask for the key to the workshop.

"*Engineering is a goblin craft [name]. Its made **by** goblins **fer** goblins. Ya want in my workshop? Ya will have to look the part. I don't want to be responsible for some big oaf blowing [if (gender() != 2)]him[else]herself[/if] up with [his] own explosives or shocking [if (gender() != 2)]him[else]herself[/if] to death with live wires.*"

[/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_mech_upgrades"
npc: "lumi"
image: null
gates: []
effects: []
choices: [{"label": "UpgrArmor 3.0", "goto": "lumi.lumi_workshop_upgraded_armor_plating3", "if": "((((((keyItem(\"Blueprint - Upgraded Armor plating 3.0\") >= 0) && (keyItem(\"Upgraded Armor plating 2.0\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)))"}, {"label": "UpgrArmor 2.0", "goto": "lumi.lumi_workshop_upgraded_armor_plating2", "if": "((((((keyItem(\"Blueprint - Upgraded Armor plating 2.0\") >= 0) && (keyItem(\"Upgraded Armor plating 1.0\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 300)))"}, {"label": "UpgrArmor 1.0", "goto": "lumi.lumi_workshop_upgraded_armor_plating1", "if": "((((((keyItem(\"Blueprint - Upgraded Armor plating 1.0\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 200)))"}, {"label": "Tazer O.B.", "goto": "lumi.lumi_workshop_taser_overcharge_battery", "if": "((((((((keyItem(\"Blueprint - Taser with an overcharged battery\") >= 0) && (keyItem(\"Taser\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 15)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 5)) && (\"MechanismResc\" >= 2)))"}, {"label": "Tazer", "goto": "lumi.lumi_workshop_taser", "if": "((((((((keyItem(\"Blueprint - Taser\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 300)) && (\"EnergyCoreResc\" >= 1)) && (\"MechanismResc\" >= 1)))"}, {"label": "Safety bubble", "goto": "lumi.lumi_workshop_safety_bubble", "if": "((((((keyItem(\"Blueprint - Safety bubble\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (\"EnergyCoreResc\" >= 1)) && (\"MetalPieces\" >= 1)) && (\"NailsResc\" >= 100)))"}, {"label": "Machine Gun MK3", "goto": "lumi.lumi_workshop_machine_gun_mk3", "if": "(((((((keyItem(\"Blueprint - Machine Gun MK3\") >= 0) && (keyItem(\"Machine Gun MK2\") >= 0)) && (player.inte >= 125)) && (\"MetalPieces\" >= 15)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 10)))"}, {"label": "Machine Gun MK2", "goto": "lumi.lumi_workshop_machine_gun_mk2", "if": "(((((((keyItem(\"Blueprint - Machine Gun MK2\") >= 0) && (keyItem(\"Machine Gun MK1\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 5)))"}, {"label": "Machine Gun MK1", "goto": "lumi.lumi_workshop_machine_gun_mk1", "if": "(((((((keyItem(\"Blueprint - Machine Gun MK1\") >= 0) && (keyItem(\"Repeater Gun\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 200)) && (\"MechanismResc\" >= 5)))"}, {"label": "Repeater Gun", "goto": "lumi.lumi_workshop_repeater_gun", "if": "((((((keyItem(\"Blueprint - Repeater Gun\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 2)) && (\"NailsResc\" >= 100)))"}, {"label": "Dynapunch G.", "goto": "lumi.lumi_workshop_dynapunch_glove", "if": "(((((((keyItem(\"Blueprint - Dynapunch Glove\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 2)) && (\"NailsResc\" >= 100)) && (\"MechanismResc\" >= 1)))"}, {"label": "Whitefire B.C.", "goto": "lumi.lumi_workshop_whitefire_beam_cannon", "if": "((((((((keyItem(\"Blueprint - Whitefire Beam Cannon\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 5)) && status.KnowsWhitefire))"}, {"label": "Snowball G.", "goto": "lumi.lumi_workshop_snowball_generator", "if": "((((((((keyItem(\"Blueprint - Snowball Generator\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 5)) && status.KnowsIceSpike))"}, {"label": "Raijin blaster", "goto": "lumi.lumi_workshop_raijin_blaster", "if": "((((((((((keyItem(\"Blueprint - Raijin blaster\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 15)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 2)) && (\"EnergyCoreResc\" >= 5)) && item.RPLASMA) && status.KnowsLightningBolt))"}, {"label": "Gravity shots", "goto": "lumi.lumi_workshop_gravity_shots", "if": "(((((((((keyItem(\"Blueprint - Gravity shots\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 15)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 2)) && (\"EnergyCoreResc\" >= 5)) && status.KnowsDarknessShard))"}, {"label": "Medical Dispenser 2.0", "goto": "lumi.lumi_workshop_medical_dispenser2", "if": "((((((((keyItem(\"Blueprint - Medical Dispenser 2.0\") >= 0) && (keyItem(\"Stimpack Dispenser 1.0\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)) && (\"EnergyCoreResc\" >= 5)) && item.H_PILL))"}, {"label": "Stimpack Dispenser 1.0", "goto": "lumi.lumi_workshop_stimpack_dispenser1", "if": "((((((((keyItem(\"Blueprint - Stimpack Dispenser 1.0\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 200)) && item.H_PILL) && status.KnowsHeal))"}, {"label": "Omni Missile", "goto": "lumi.lumi_workshop_omni_missile", "if": "(((((((keyItem(\"Blueprint - Omni Missile\") >= 0) && (keyItem(\"Missile launcher\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 10)))"}, {"label": "Missile launcher", "goto": "lumi.lumi_workshop_missile_launcher", "if": "(((((((keyItem(\"Blueprint - Missile launcher\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 500)) && (\"MechanismResc\" >= 5)))"}, {"label": "Lustnade Launcher", "goto": "lumi.lumi_workshop_lustnade_launcher", "if": "((((((((keyItem(\"Blueprint - Lustnade Launcher\") >= 0) && (keyItem(\"Aphrodigas Gun\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 20)) && (\"NailsResc\" >= 500)) && item.L_DRAFT) && (\"MechanismResc\" >= 10)))"}, {"label": "Aphrodigas Gun", "goto": "lumi.lumi_workshop_aphrodigas_gun", "if": "(((((((keyItem(\"Blueprint - Aphrodigas Gun\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 25)) && (\"MetalPieces\" >= 2)) && (\"NailsResc\" >= 100)) && item.L_DRAFT))"}, {"label": "Impregnator 1.0", "goto": "lumi.lumi_workshop_impregnator1", "if": "((((((keyItem(\"Blueprint - Impregnator 1.0\") >= 0) && (keyItem(\"SPMK1\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 100)))"}, {"label": "SPMK1", "goto": "lumi.lumi_workshop_spmk1", "if": "(((((keyItem(\"Blueprint - SPMK1\") >= 0) && (keyItem(\"Cum Reservoir\") >= 0)) && (player.inte >= 75)) && (\"MetalPieces\" >= 1)))"}, {"label": "Cum Reservoir", "goto": "lumi.lumi_workshop_cum_reservoir", "if": "(((((((keyItem(\"Blueprint - Cum Reservoir\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (flag.FACTORY_MILKER_BUILT > 0)) && (\"MetalPieces\" >= 5)) && (\"NailsResc\" >= 100)))"}, {"label": "MK2 Jetpack", "goto": "lumi.lumi_workshop_mk2_jetpack", "if": "(((((((keyItem(\"Blueprint - MK2 Jetpack\") >= 0) && (keyItem(\"Jetpack\") >= 0)) && (player.inte >= 100)) && (\"MetalPieces\" >= 10)) && (\"NailsResc\" >= 300)) && (\"EnergyCoreResc\" >= 2)))"}, {"label": "Jetpack", "goto": "lumi.lumi_workshop_jetpack", "if": "(((((((keyItem(\"Blueprint - Jetpack\") >= 0) && (keyItem(\"Toolbelt\") >= 0)) && (player.inte >= 50)) && (\"MetalPieces\" >= 3)) && (\"NailsResc\" >= 100)) && (\"EnergyCoreResc\" >= 1)))"}, {"label": "Back", "goto": "lumi.lumi_workshop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1232"
todo: 0
---
[if ((keyItem("Blueprint - Upgraded Armor plating 3.0") >= 0))]Upgraded Armor plating 3.0 - Req. 100+ int, Upgraded Armor plating 2.0, 20 metal pieces, 500 nails.
[/if][if ((keyItem("Blueprint - Upgraded Armor plating 2.0") >= 0))]Upgraded Armor plating 2.0 - Req. 75+ int, Upgraded Armor plating 1.0, 10 metal pieces, 300 nails.
[/if][if ((keyItem("Blueprint - Upgraded Armor plating 1.0") >= 0))]Upgraded Armor plating 1.0 - Req. 50+ int, 5 metal pieces, 200 nails.
[/if][if ((keyItem("Blueprint - Taser with an overcharged battery") >= 0))]Taser with an overcharged battery - Req. 100+ int, Tazer, 15 metal pieces, 500 nails, 2 mechanism, 5 energy core.
[/if][if ((keyItem("Blueprint - Taser") >= 0))]Taser - Req. 75+ int, Toolbelt, 10 metal pieces, 300 nails, 1 mechanism, 1 energy core.
[/if][if ((keyItem("Blueprint - Safety bubble") >= 0))]Safety bubble - Req. 1 metal pieces, 100 nails, 1 energy core.
[/if][if ((keyItem("Blueprint - Machine Gun MK3") >= 0))]Machine Gun MK3 - Req. 125+ int, 15 metal pieces, 500 nails, 10 mechanism.
[/if][if ((keyItem("Blueprint - Machine Gun MK2") >= 0))]Machine Gun MK2 - Req. 100+ int, 10 metal pieces, 500 nails, 5 mechanism.
[/if][if ((keyItem("Blueprint - Machine Gun MK1") >= 0))]Machine Gun MK1 - Req. 75+ int, 10 metal pieces, 200 nails, 5 mechanism.
[/if][if ((keyItem("Blueprint - Repeater Gun") >= 0))]Repeater Gun - Req. 50+ int, 2 metal pieces, 100 nails.
[/if][if ((keyItem("Blueprint - Dynapunch Glove") >= 0))]Dynapunch Glove - Req. 50+ int, 2 metal pieces, 100 nails, 1 mechanism.
[/if][if ((keyItem("Blueprint - Whitefire Beam Cannon") >= 0))]Whitefire Beam Cannon - Req. 75+ int, knowing Whitefire spell, 20 metal pieces, 500 nails, 5 energy core.
[/if][if ((keyItem("Blueprint - Snowball Generator") >= 0))]Snowball Generator - Req. 75+ int, knowing Ice Spike spell, 20 metal pieces, 500 nails, 5 energy core.
[/if][if ((keyItem("Blueprint - Raijin blaster") >= 0))]Raijin blaster - Req. 100+ int, knowing Lightning Bolt spell, 15 metal pieces, 500 nails, 2 mechanism, 5 energy core, 5 raiju plasma.
[/if][if ((keyItem("Blueprint - Gravity shots") >= 0))]Gravity shots - Req. 100+ int, knowing Darkness Shard spell, 15 metal pieces, 500 nails, 2 mechanism, 5 energy core.
[/if][if ((keyItem("Blueprint - Medical Dispenser 2.0") >= 0))]Medical Dispenser 2.0 - Req. 100+ int, Stimpack Dispenser 1.0, 20 metal pieces, 500 nails, 5 healing pills, 5 energy cores.
[/if][if ((keyItem("Blueprint - Stimpack Dispenser 1.0") >= 0))]Stimpack Dispenser 1.0 - Req. 50+ int, knowing Heal spell, Toolbelt, 10 metal pieces, 200 nails, 5 healing pills.
[/if][if ((keyItem("Blueprint - Omni Missile") >= 0))]Omni Missile - Req. 100+ int, Missile launcher, 20 metal pieces, 500 nails, 10 mechanism.
[/if][if ((keyItem("Blueprint - Missile launcher") >= 0))]Missile launcher - Req. 75+ int, Toolbelt, 10 metal pieces, 500 nails, 5 mechanisms.
[/if][if ((keyItem("Blueprint - Lustnade Launcher") >= 0))]Lustnade Launcher - Req. 100+ int, Aphrodigas Gun, 20 metal pieces, 500 nails, 10 mechanism, 10 lust drafts.
[/if][if ((keyItem("Blueprint - Aphrodigas Gun") >= 0))]Aphrodigas Gun - Req. 25+ int, Toolbelt, 2 metal pieces, 100 nails, 5 lust drafts.
[/if][if ((keyItem("Blueprint - Impregnator 1.0") >= 0))]Impregnator 1.0 - Req. 100+ int, SPMK1, 5 metal pieces, 100 nails.
[/if][if ((keyItem("Blueprint - SPMK1") >= 0))]SPMK1 - Req. 75+ int, Cum Reservoir, 1 metal piece.
[/if][if ((keyItem("Blueprint - Cum Reservoir") >= 0))]Cum Reservoir - Req. 50+ int, Toolbelt, taken Cock Milker or Breast Pump from Factory, 5 metal pieces, 100 nails.
[/if][if ((keyItem("Blueprint - MK2 Jetpack") >= 0))]MK2 Jetpack - Req. 100+ int, Jetpack, 10 metal pieces, 300 nails, 2 energy core.
[/if][if ((keyItem("Blueprint - Jetpack") >= 0))]Jetpack - Req. 50+ int, Toolbelt, 3 metal pieces, 100 nails, 1 energy core.
[/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_energy_core"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1288"
todo: 2
---
[do fx destroyItems("GOLCORE", 4)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Energy Core is ready.

[if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_mechanism"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1298"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Mechanism is ready.

[if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_toolbelt"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1308"
todo: 1
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Toolbelt is ready.

[do fx createKeyItem("Toolbelt", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Toolbelt")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_potent_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1318"
todo: 3
---
[do fx destroyItems("L_DRAFT", 15)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Potent Drug injectors is ready.

[do fx createKeyItem("Potent Drug injectors", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Potent Drug injectors")][do fx removeKeyItem("Improved Drug injectors")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_improved_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1332"
todo: 3
---
[do fx destroyItems("L_DRAFT", 10)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Improved Drug injectors is ready.

[do fx createKeyItem("Improved Drug injectors", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Improved Drug injectors")][do fx removeKeyItem("Drug injectors")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_drug_injectors"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1346"
todo: 3
---
[do fx destroyItems("L_DRAFT", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Drug injectors is ready.

[do fx createKeyItem("Drug injectors", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Drug injectors")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_gun_scope_with_aimbot"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1359"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Gun Scope with Aimbot is ready.

[do fx createKeyItem("Gun Scope with Aimbot", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Gun Scope with Aimbot")][do fx removeKeyItem("Gun Scope with Aim tech")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_gun_scope_with_aim_tech"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1372"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Gun Scope with Aim tech is ready.

[do fx createKeyItem("Gun Scope with Aim tech", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Gun Scope with Aim tech")][do fx removeKeyItem("Gun Scope")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_gun_scope"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1384"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Gun Scope is ready.

[do fx createKeyItem("Gun Scope", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Gun Scope")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_sa_tech_goggle"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1395"
todo: 3
---
[do fx destroyItems("SCANGOG", 1)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new S.A Tech Goggles is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("SATGOG")][do goto @camp][else][do fx takeItem("SATGOG")][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_scanner_goggle"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1406"
todo: 3
---
[do fx destroyItems("MACHGOG", 1)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand-new Scanner goggles is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("SCANGOG")][do goto @camp][else][do fx takeItem("SCANGOG")][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_machinist_goggles"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1417"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Machinist Goggles is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("MACHGOG")][do goto @camp][else][do fx takeItem("MACHGOG")][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_nitro_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1426"
todo: 3
---
[do fx destroyItems("SALAMFW", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Nitro Boots is ready.

[do fx createKeyItem("Nitro Boots", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Nitro Boots")][do fx removeKeyItem("Rocket Boots")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_rocket_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1440"
todo: 3
---
[do fx destroyItems("SALAMFW", 1)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Rocket Boots is ready.

[do fx createKeyItem("Rocket Boots", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Rocket Boots")][do fx removeKeyItem("Spring Boots")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_spring_boots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1454"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Spring Boots is ready.

[do fx createKeyItem("Spring Boots", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Spring Boots")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_mgs_bracer"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1466"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new M.G.S. bracer is ready.

[do fx createKeyItem("M.G.S. bracer", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - M.G.S. bracer")][do fx removeKeyItem("Powboy")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_powboy"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1480"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Powboy is ready.

[do fx createKeyItem("Powboy", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Powboy")][do fx removeKeyItem("Power bracer")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_power_bracer"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1494"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Power bracer is ready.

[do fx createKeyItem("Power bracer", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Power bracer")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_ripper2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1507"
todo: 4
---
[do fx destroyItems("RIPPER1", 1)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Ripper 2.0 is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("RIPPER2")][do goto @camp][else][do fx takeItem("RIPPER2")][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_ripper1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1519"
todo: 4
---
[do fx destroyItems("MACGRSW", 1)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Ripper 1.0 is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("RIPPER1")][do goto @camp][else][do fx takeItem("RIPPER1")][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_machined_greatsword"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1531"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Machined greatsword is ready.

[if (status.PCDaughtersWorkshop)][do fx takeItem("MACGRSW")][do goto @camp][else][do fx takeItem("MACGRSW")][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_upgraded_armor_plating3"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1542"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Upgraded Armor plating 3.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Upgraded Armor plating 3.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Upgraded Armor plating 3.0")][do fx removeKeyItem("Upgraded Armor plating 2.0")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_upgraded_armor_plating2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1554"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Upgraded Armor plating 2.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Upgraded Armor plating 2.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Upgraded Armor plating 2.0")][do fx removeKeyItem("Upgraded Armor plating 1.0")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_upgraded_armor_plating1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1566"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Upgraded Armor plating 1.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Upgraded Armor plating 1.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Upgraded Armor plating 1.0")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_taser_overcharge_battery"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1577"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Taser with an overcharged battery is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Taser with an overcharged battery", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Taser with an overcharged battery")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_taser"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1590"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Taser is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Taser", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Taser")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_safety_bubble"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1603"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Safety bubble is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Safety bubble", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Safety bubble")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_machine_gun_mk3"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1615"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Machine Gun MK3 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Machine Gun MK3", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Machine Gun MK3")][do fx removeKeyItem("Machine Gun MK2")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_machine_gun_mk2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1628"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Machine Gun MK2 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Machine Gun MK2", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Machine Gun MK2")][do fx removeKeyItem("Machine Gun MK1")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_machine_gun_mk1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1641"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Machine Gun MK1 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Machine Gun MK1", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Machine Gun MK1")][do fx removeKeyItem("Repeater Gun")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_repeater_gun"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1654"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Repeater Gun is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Repeater Gun", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Repeater Gun")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_dynapunch_glove"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1665"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Dynapunch Glove is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Dynapunch Glove", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Dynapunch Glove")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_whitefire_beam_cannon"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1677"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Whitefire Beam Cannon is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Whitefire Beam Cannon", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Whitefire Beam Cannon")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_snowball_generator"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1689"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Snowball Generator is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Snowball Generator", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Snowball Generator")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_raijin_blaster"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1701"
todo: 4
---
[do fx destroyItems("RPLASMA", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Raijin blaster is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Raijin blaster", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Raijin blaster")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_gravity_shots"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1715"
todo: 4
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Gravity shots is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Gravity shots", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Gravity shots")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_medical_dispenser2"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1728"
todo: 3
---
[do fx destroyItems("H_PILL", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Medical Dispenser 2.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Medical Dispenser 2.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Medical Dispenser 2.0")][do fx removeKeyItem("Stimpack Dispenser 1.0")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_stimpack_dispenser1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1742"
todo: 2
---
[do fx destroyItems("H_PILL", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Stimpack Dispenser 1.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Stimpack Dispenser 1.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Stimpack Dispenser 1.0")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_omni_missile"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1754"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]eight[else]twelve[/if] hours your brand new Omni Missile is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Omni Missile", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Omni Missile")][do fx removeKeyItem("Missile launcher")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto camp.return_to_camp_use_twelve_hours][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_missile_launcher"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1767"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new Missile launcher is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Missile launcher", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Missile launcher")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_lustnade_launcher"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1779"
todo: 3
---
[do fx destroyItems("L_DRAFT", 10)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Lustnade Launcher is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Lustnade Launcher", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Lustnade Launcher")][do fx removeKeyItem("Aphrodigas Gun")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_aphrodigas_gun"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1793"
todo: 2
---
[do fx destroyItems("L_DRAFT", 5)]You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Aphrodigas Gun is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Aphrodigas Gun", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Aphrodigas Gun")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_impregnator1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1805"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Impregnator 1.0 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Impregnator 1.0", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Impregnator 1.0")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_spmk1"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1816"
todo: 1
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new SPMK1 is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("SPMK1", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - SPMK1")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_cum_reservoir"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1826"
todo: 2
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Cum Reservoir is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Cum Reservoir", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Cum Reservoir")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_mk2_jetpack"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1837"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]four[else]eight[/if] hours your brand new MK2 Jetpack is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("MK2 Jetpack", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - MK2 Jetpack")][do fx removeKeyItem("Jetpack")][if (status.PCDaughtersWorkshop)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_workshop_jetpack"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:1850"
todo: 3
---
You get to work spending the necessary time to craft your newest toy. After [if (status.PCDaughtersWorkshop)]an hour[else]four hours[/if] your brand new Jetpack is ready and installed up your [$ player.vehiclesName].

[do fx createKeyItem("Jetpack", 0, 0, 0, 0)][do fx removeKeyItem("Blueprint - Jetpack")][if (status.PCDaughtersWorkshop)][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__consumablesL_DRAFT"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__consumablesGOB_ALE"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__consumablesOVIELIX"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__armorsGTECHC_"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__undergarmentsTECHBRA"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]

<<<SCENE>>>
---
id: "lumi.lumi_purchase__undergarmentsT_PANTY"
npc: "lumi"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Explore/Lumi.as:251"
todo: 1
---
[if ((player.gems >= 600))]You pay Lumi the gems, and she hands you [$ todo("itype.longName")] saying, "*Here ya go!*"

[do stat gems -= 600][do fx takeItem("itype")][do goto lumi.lumi_shop][else]You go to pay Lumi the gems, but then you realize that you don't have enough. Lumi seems to know what happened and tells you "*Ok, is dere somefing you want to buy that you can affowd?*"

[do goto lumi.lumi_shop][/if]
