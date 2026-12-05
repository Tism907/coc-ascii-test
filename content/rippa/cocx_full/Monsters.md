<<<PACK>>>
<<<SCENE>>>
---
id: "angel_scene.angeloid_group_encounter"
npc: "angel_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/AngelScene.as:18"
todo: 0
---
Your wanderings lead you nowhere in particular, but as you begin to think about heading back, you suddenly hear sound of many wings flapping.  Turning around you notice a large group of angeloids flying toward you. They're closing in with supernatural speed, and before you can take more than a few steps, they're surrounding you. "*Don't be afraid!!!*"  No way around it, you ready your [weapon] for the fight.[do combat AngeloidGroup]

<<<SCENE>>>
---
id: "angel_scene.angel_encounter"
npc: "angel_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/AngelScene.as:26"
todo: 0
---
[do combat AngelLR]

<<<SCENE>>>
---
id: "dark_elf_scene.intro_dark_e_lf_scout"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:18"
todo: 0
---
As you explore, an arrow passes by your elbow, and misses you by an inch. You look for your aggressor and spot a dark-skinned woman with pointed ears, purple eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*Come quietly. Uninjured slaves sell better.*"

[do combat DarkElfs]

<<<SCENE>>>
---
id: "dark_elf_scene.intro_dark_e_lf_slaver"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:25"
todo: 0
---
As you explore the area an arrow passes by your elbow, and misses you by an inch. You look for your aggressor and spot a dark-skinned woman with pointed ears, purple eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently. A coiled rope sways, dangling from her ass.

"*Not bad. This one at least has some reflexes.*" Her gaze rakes up and down your body. "*I might just keep this one...*"

[do combat DarkElfs]

<<<SCENE>>>
---
id: "dark_elf_scene.intro_dark_e_lf_ranger"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:32"
todo: 0
---
As you explore the area an arrow passes by your elbow, shaft scraping your [skin] as it passes. You look for your aggressor and spot a dark-skinned woman with pointed ears, purple eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*Now, that's unusual. I missed?*" She scowls, drawing another arrow. "* Filthy [race], submit to serving your better...You'll grow to enjoy it.*"

[do combat DarkElfs]

<<<SCENE>>>
---
id: "dark_elf_scene.intro_dark_e_lf_sniper"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:39"
todo: 0
---
As you explore the area an arrow passes by your elbow, missing you by a hair's width. You look for your aggressor and spot a dark-skinned woman with pointed ears, purple eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*So, you were able to see your mistress coming.*" She smirks, looking you up and down. "*Chains will suit you. Maybe I'll even keep you as my pet.*

[do combat DarkElfs]

<<<SCENE>>>
---
id: "dark_elf_scene.intro_dark_e_lf_ranger_caves"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:46"
todo: 0
---
As you explore the tunnels an arrow flies out of the shadows and passes by your elbow, missing you by a mere inch. You look for your aggressor and spot a dark-skinned woman with pointed ears, purple eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows.

"*It's not the place you should venture in unprepared.*"

[do combat DarkElfRangerCaves]

<<<SCENE>>>
---
id: "dark_elf_scene.lost_to_dark_elf"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:54"
todo: 0
---
You fall to the ground defeated and the elf grabs you by the chin, examining you for a few seconds before declaring.

"*So weak! You really weren’t worth my time.*"

She’s clearly as disappointed as relieved. You look at her in stupor as she runs off and disappears in the nearby tunnel.

[do goto @camp]

<<<SCENE>>>
---
id: "dark_elf_scene.won_with_dark_elf"
npc: "dark_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/DarkElfScene.as:66"
todo: 0
---
You manage to force the dark skinned bitch on her back, so she falls to the ground defeated, yet smirking. Just as you are about to grab her, she throws a smoke bomb on the ground and uses the screen to cover her escape. Blast! She’s fast, there is no way you will catch her now.

[do goto @camp]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_basic_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:17"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_basic_flesh_golem_s#0:0", 2) == 0))]You pass several bodies, strewn throughout your path. You look away, but as you turn, several crude-looking figures rise, hidden among the bodies. They look too crude to be permanent, probably left behind by a depraved golemmancer. You ready your [weapon] for a fight![do combat GolemsDummyImproved][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_improved_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:27"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_improved_flesh_golem_s#0:0", 2) == 0))]You pass several bodies, strewn throughout your path. You look away, but as you turn, several disgusting, fleshy figures rise, hidden among the bodies. They look rushed, probably left behind by a novice golemmancer. You ready your [weapon] for a fight![do combat GolemsDummyImproved][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_advanced_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:37"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_advanced_flesh_golem_s#0:0", 2) == 0))]You pass several bodies, strewn throughout your path. You look away, but as you turn, several fleshy figures rise, hidden among the bodies. These ones are more advanced, the work of a seasoned golemmancer. You ready your [weapon] for a fight![do combat GolemsDummyImproved][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_superior_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:47"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_superior_flesh_golem_s#0:0", 2) == 0))]You pass several bodies, strewn throughout your path. You look away, but as you turn, several lifelike figures rise, hidden among the bodies. They're reinforced with heavy bone and grafted muscle. Someone put effort into these monstrous creations. You ready your [weapon] for a fight![do combat GolemsDummyImproved][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_corrupted_basic_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:58"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_corrupted_basic_flesh_golem_s#0:0", 2) == 0))]Your wanderings bring you past an old outpost. Several tents, canvas rotten and wood splintered, sit around a broken flagpole. As you stop, this sight catching your attention, a single mount of dirt erupts. A single golem claws its way out from the ground, odd-colored flesh partly covered by white shards, bits of armour either hanging from, or embedded into the creature's flesh. It looks straight at you, and to your disgust, the creation has genitalia, and functioning ones at that! You ready your [weapon] for a fight, as the creature lumbers towards you.[do combat CorruptedFleshGolemBasic][else]Your wanderings bring you past an old outpost. Several old wooden buildings, long-since broken, burnt or destroyed, sit inside what was once a trench. In the center, a broken flagpole stands, a tattered, half-burnt flag still waving in the breeze. As you stop, this sight catching your attention, several mounds nearby erupt, tossing dirt every which way. Golems force their way out from the ground, odd-colored flesh mostly covered by white shards, bits of what once had been armour either hanging from, or embedded into the creatures' flesh. They turn towards you, and to your disgust, they have genitalia, and functioning ones at that! They lumber towards you, and you ready your [weapon] for a fight![do combat CorruptedFleshGolemsBasic][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.intro_corrupted_improved_flesh_golem_s"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:69"
todo: 0
---
[if ((roll("flesh_golem_scene.intro_corrupted_improved_flesh_golem_s#0:0", 2) == 0))]Your wanderings bring you past an old outpost. Several old wooden buildings, long-since broken, burnt or destroyed, sit inside what was once a trench, lined with now-rotten stakes. There once was a small wooden wall, but there was a clear fight here, and most of the wall now sits in pieces, strewn throughout this former outpost. In the center, a broken flagpole stands, a tattered, half-burnt flag still waving in the breeze. As you stop, this sight catching your attention, the ground begins to shake underneath you. You leap forward, and a crude hand barely misses you. You turn to face it, and as you watch, a golem begins to claw its way from the ground, its odd-colored flesh mostly covered by white shards, bits of what once had been armour either hanging from, or embedded into the creatures' flesh. To your disgust, the thing has genitalia, and functioning ones at that! The golem lumbers towards you, and you ready your [weapon] for a fight![do combat CorruptedFleshGolemImproved][else]Your wanderings bring you past an old outpost. Several old wooden buildings, long-since broken, burnt or destroyed, sit inside what was once a trench. In the center, a broken flagpole stands, a tattered, half-burnt flag still waving in the breeze. As you stop, this sight catching your attention, several mounds nearby erupt, tossing dirt every which way. Golems force their way out from the ground, odd-colored flesh mostly covered by white shards, bits of what once had been armour either hanging from, or embedded into the creatures' flesh. They turn towards you, and to your disgust, they have genitalia, and functioning ones at that! They lumber towards you, and you ready your [weapon] for a fight![do combat CorruptedFleshGolemsImproved][/if]

<<<SCENE>>>
---
id: "flesh_golem_scene.lost_to_flesh_golem"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:81"
todo: 0
---
You fall to the ground defeated and the elf grabs you by the chin, examining you for a few seconds before declaring.

"*Pah, worthless! Even for slavery that’s the lowest quality product. You really weren’t worth my time. You’re lucky my slave cart is already filled with prisoners more precious than you.*"

She’s clearly as disappointed as you’re relieved. You look at her in stupor as she runs off and disappears in the nearby bushes, did you just escape slavery by a hair strand of luck?

[do goto @camp]

<<<SCENE>>>
---
id: "flesh_golem_scene.won_with_flesh_golem"
npc: "flesh_golem_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/FleshGolemScene.as:89"
todo: 0
---
You manage to force the dark skinned bitch on her back, so she falls to the ground defeated, yet smirking. Just as you are about to grab her, she throws a smoke bomb on the ground and uses the screen to cover her escape. Blast! She’s fast, there is no way you will catch her now.

[do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:55"
todo: 1
---
A goblin saunters out of the bushes with a dangerous glint in her eyes.

[if ((gender() > 0))]She says, "*Time to get fucked, [if (gender() != 2)]stud[else]slut[/if].*"[else]She says, "*Time to get fuc-oh shit, you don't even have anything to play with!  This is for wasting my time!*"[/if][do combat Goblin]

<<<SCENE>>>
---
id: "goblin_scene.goblin_assassin_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:68"
todo: 1
---
[if ((flag.TIMES_ENCOUNTERED_GOBLIN_ASSASSIN == 0))]A needle whizzes through the air and lands next to your foot. The fine craftsmanship along the side of the glass tube only brings you to one conclusion - its owner has access to precision machinery and manufacturing capabilities uncommon in this land.

You ready your [weapon] as the needle's owner makes herself known, jumping down from on high into the dirt. It's a goblin, but one with an air of confidence and poise, obviously an experienced fighter. Whether you planned on fighting or not, the goblin has no intention of letting you leave unspoiled.[else]A familiar sight catches your attention as a shadowy blur lands in front of you - another goblin assassin appears to be lurking around these parts. You ready your [weapon] as she straps on a belt loaded with various types of needles and assumes a combat stance.[/if][do flag TIMES_ENCOUNTERED_GOBLIN_ASSASSIN += 1][do combat GoblinAssassin]

<<<SCENE>>>
---
id: "goblin_scene.goblin_adventurers_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:82"
todo: 1
---
[if ((flag.TIMES_ENCOUNTERED_GOBLIN_ASSASSIN == 0))]A needle whizzes through the air and lands next to your foot. The fine craftsmanship along the side of the glass tube only brings you to one conclusion - its owner has access to precision machinery and manufacturing capabilities uncommon in this land.

You ready your [weapon] as the needle's owner makes herself known, jumping down from on high. Several more follow, spreading out to flank you. They're goblins, but ones with an air of confidence and poise. These shortstacks are clearly experienced fighters. Whether you planned on fighting or not, the goblins has no intention of letting you leave unspoiled.[else]A familiar sight catches your attention as a shadowy blur lands in front of you - another group of goblin adventurers, lurking around these parts. You ready your [weapon] as they drop their hands to their belts, each loaded with various types of needles. The group assume combat stances.[/if][do flag TIMES_ENCOUNTERED_GOBLIN_ASSASSIN += 1][do combat GoblinAdventurers]

<<<SCENE>>>
---
id: "goblin_scene.goblin_shaman_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:98"
todo: 1
---
[if ((flag.TIMES_ENCOUNTERED_GOBLIN_SHAMAN == 0))]As you take a stroll, a goblin jumps out of nearby bushes! Unlike most of the goblins you've seen so far, the goblin is wearing loincloth and a necklace seemingly made with shark teeth. She wields a wooden staff. She's clearly a shaman!

"*I'm going to cast you into submission,*" she says.[else]As you walk, the familiar sight of a mystical goblin catches your eye. You have encountered the goblin shaman again! You ready your [weapon] for a fight!

"*I'm going to cast you into submission,*" she says.[/if][do flag TIMES_ENCOUNTERED_GOBLIN_SHAMAN += 1][do combat GoblinShaman]

<<<SCENE>>>
---
id: "goblin_scene.goblin_warrior_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:115"
todo: 1
---
[if ((flag.TIMES_ENCOUNTERED_GOBLIN_WARRIOR == 0))]As you take a stroll, a goblin jumps out of nearby bushes! Unlike most of the goblins you've seen so far, the goblin is wearing armor. She wields a sword in her right hand and a shield in her left hand.

"*I'm going to beat you just so I can fuck you,*" she says.[else]As you walk, the familiar sight of an armored goblin catches your eye.  You ready your [weapon] for a fight!

"*I'm going to beat you just so I can fuck you,*" she says.[/if][do flag TIMES_ENCOUNTERED_GOBLIN_WARRIOR += 1][do combat GoblinWarrior]

<<<SCENE>>>
---
id: "goblin_scene.goblin_warriors_encounter"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:130"
todo: 1
---
[if ((flag.TIMES_ENCOUNTERED_GOBLIN_WARRIOR == 1))]As you take a stroll, a group of goblin jumps out from behind nearby pile! Unlike most of the goblins you've seen so far, those goblins are wearing armor. They wield a sword in right hand and a shield in left hand.

"*We going to beat you just so we can fuck you,*" says the tallest goblin among them.[else]As you walk, the familiar sight of an armored goblins catches your eye.  You ready your [weapon] for a fight!

"*We going to beat you just so we can fuck you,*" says the tallest goblin among them.[/if][do flag TIMES_ENCOUNTERED_GOBLIN_WARRIOR += 1][do combat GoblinWarriors]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_special_beat_ya_up"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dick", "goto": "goblin_scene.gobbo_special_beat_ya_up__dick_fit_f", "if": "(!((gender() == 0))) && ((todo(\"player.findCock(1, -1, monster.vaginalCapacity())\") >= 0))"}, {"label": "BigDick", "goto": "goblin_scene.gobbo_special_beat_ya_up__dick_nofit_f", "if": "(!((gender() == 0))) && ((todo(\"player.findCock(1, monster.vaginalCapacity(), -1)\") >= 0))"}, {"label": "Vagina", "goto": "goblin_scene.gobbo_special_beat_ya_up__vag_f", "if": "(!((gender() == 0))) && (hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:146"
todo: 8
---
[if ((gender() == 0))][if (todo("monster.plural"))]You collapse in front of the goblins, too wounded to fight. They growl and kick you in the head, making your vision swim. As your sight fades, you hear them murmur, "*Fucking dicks can't even bother to grow a dick or cunt.*"[else]You collapse in front of the goblin, too wounded to fight.  She growls and kicks you in the head, making your vision swim. As your sight fades, you hear her murmur, "*Fucking dicks can't even bother to grow a dick or cunt.*"[/if][do goto @camp][else][if (todo("monster is GoblinAdventurers"))]After you collapse on the ground, the goblins hold a short huddle to try and figure out what to do. It ends pretty quickly with the tallest one walking towards you. You don't have to be a genius to know she's going to have you all to herself. To make sure you'll be easier to handle, the victorious assassin saunters up, a pair of fluid filled needles in her hands. She jams them into your [player.legs], emptying the contents into you before you can so much as stammer a protest. Burning lust pours through your veins unbidden, and you moan out loud as the chemicals have their way with you as easily as the goblin soon will.

[else][if (todo("monster is GoblinAssassin"))][if ((player.lust < maxOverLust()))]You collapse, utterly beaten. To make sure you'll be easier to handle, the victorious assassin saunters up, a pair of fluid filled needles in her hands. She jams them into your [player.legs], emptying the contents into you before you can so much as stammer a protest. Burning lust pours through your veins unbidden, and you moan out loud as the chemicals have their way with you as easily as the goblin soon will.

[/if][else][if (todo("monster is GoblinShaman"))][if ((player.lust < maxOverLust()))]You collapse, utterly beaten. To make sure you'll be easier to handle, the victorious [$ fn("goblin_scene.goblinClass")] saunters up, pink arousing flames glow in her left hand. She exposes your nether regions and throws the pink flames right into your groin! You are unable to fight back.

[/if][else][if (todo("monster is GoblinWarriors"))][if ((player.lust < maxOverLust()))]You collapse, utterly beaten. To make sure you'll be easier to handle, the victorious warrior, picked by leader goblin, saunters up, a pair of fluid filled potions in her hands. She forcibly jams the Lust Drafts, emptying the contents into you before you can so much as stammer a protest. Burning lust pours through your veins unbidden, and you moan out loud as the chemicals have their way with you as easily as the goblin soon will. After that you hear short discussion what to do with you, ended by larger goblin order to give you to the best warrior in group to handle.

[/if][else][if (todo("monster is GoblinWarrior"))][if ((player.lust < maxOverLust()))]You collapse, utterly beaten. To make sure you'll be easier to handle, the victorious warrior saunters up, a pair of fluid filled potions in her hands. She forcibly jams the Lust Drafts, emptying the contents into you before you can so much as stammer a protest. Burning lust pours through your veins unbidden, and you moan out loud as the chemicals have their way with you as easily as the goblin soon will.

[/if][/if][/if][/if][/if][/if]

Although she's not going to back off, the goblin might want to play with you. Maybe you could direct the green girl to the bodypart of your choice?[/if]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_alraune"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:296"
todo: 0
---
The goblin saunters up to you, wiggling her hips with a needy, sexual sway. She opens a small pouch and pulls out a tube of lipstick, pausing to apply it to her lips. She caps off the tube and blows you a kiss with a wet smacking sound as she steps up to your lusty form. She leaps in the nectar bath without any hesitation, making her ass and well-rounded tits jiggle as she splashes in.  She reaches up to twist her nipple-studs, grinding the sopping wetness of her crotch up and down your belly.[if (isLiliraune())]Your twin can’t help but comment.

"*What an eager slut, I think we might as well give her exactly what she wants.*"

"*I tend to agree with that. Kind of wish all females were so willing.*"

[/if]It is only natural that the next step would be to pull your bulges to press between her soft ass-cheeks. Your nipples already poke upwards, giving the goblin easy targets. She grabs hold of them twisting and tweaking, granting you pain and pleasure.

The goblin says, "*Baby we’re both horny, but fingers and tongues just aren’t enough for me. Lucky for you, I’ve got just the thing*[if (isLiliraune())]*even for a triple girl party*[/if]."

She reaches into a tiny bulging pouch on her hip and pulls out a [if (isLiliraune())]triple ended[else]doubled ended[/if] dildo that flops about in her hand as if it was glad to be free. Slapping you on the cheek with it and grinning impishly, she offers, "*Why don’t we bury one end in each of our cunts? Just open your mouth and help me get it warmed up for us, OK?*."

You[if (isLiliraune())]*even for a triple girl party*[/if][if (isLiliraune())]both [/if]shake your head eagerly and swiftly get to lubing the dildo, your lips swiftly plugged with the bulging sex-toy. It 'plumps' up somehow - perhaps in reaction to your spit - forcing your jaw open and pinning your tongue to the bottom of your mouth. A trickle of fluid escapes its tip, nearly gagging you before your throat reflexively drinks it down. What did you just swallow?

"*Yummy-yummy, isn’t it? I made this myself. It’s made up of the best stuff – it reacts with fluids to puff up and fill ANY hole perfectly. Even better, it has a reservoir stuffed with aphrodisiacs that’ll slowly leak out. Do you feel warm yet hun?*" she asks.

You sputter a bit when she pulls the thick spit-soaked dong out of your [if (isLiliraune())]mouths[else]mouth[/if]. The part that was stuffed down your [if (isLiliraune())]throats[else]throat[/if] is swollen up nearly twice as wide as the half in her hand. The goblin slurps the other free half into her throat, taking at least eight inches into her mouth with no sign of discomfort. She pulls it out, watches it puffing up and blushes, turning her slightly-dimpled cheeks purple.  The dildo slaps your twat cruelly as she drops part of it onto your mons. With a few expert motions, she shoves it inside you, stuffing you [if (isLiliraune())]both[/if] full of artificial cock. The goblin giggles again and slaps the outer half of the dong, making it flop about and sending vibrations directly to your [if (isLiliraune())]communal [/if]core.

The green slut stands up, positioning herself in front of you as the warm wetness of her readiness splashes in your nectar when she works the free end of the [if (isLiliraune())]triple[else]double[/if]-dong into her own aching twat. She slides its length in, easily taking the remaining length up her juicy cunt. Your [if (isLiliraune())]two[/if]eager nectar drooling muff[if (isLiliraune())]s[/if] squelches against hers wetly as they meet in the middle. The goblin twists, making the toy quake and transfer all the nice vibrations so the[if (isLiliraune())]three[else]both[/if] can enjoy it.

By now your passage[if (isLiliraune())]s[/if] feel[if (isLiliraune())]s[/if] as stuffed as [if (isLiliraune())]they[else]it[/if] ever [if (isLiliraune())]have[else]has[/if] been, crammed totally full of the squishy expanded [if (isLiliraune())]triple[else]double[/if]-dong. Every motion the tiny slut makes is amplified directly into the fuck-stick plugging your [if (isLiliraune())]two[/if] slavering pussy. Judging by how wonderful it feels rubbing and twisting against your sensitive walls, the aphrodisiac is definitely having an effect. You moan and spread your legs wide, trying to insert more in. The goblin wiggles against you harder, throwing her head back and running her fingers through her purple hair, shouting out encouragement all the while, "*Mmmm, you like this, don’t you slut*[if (isLiliraune())]*s*[/if]*? Doesn’t my dildo just fill you up perfectly? Just don’t cum before me hun, I want to feel release with you.*."

You lose yourself to the sweet sensations of the bloated dildo that joins your simmering groins. Rocking back and forth, scissoring relentlessly against your green mistress, you moan, drowning yourself in a sea of drug-enhanced pleasure. The goblin cries out and thrashes in sudden orgasm.  The juices of her orgasm react with the toy, stretching you almost painfully and pushing you past the point of no return. Your bodies thrash together, wracked by [if (isLiliraune())]a pair of[/if] orgasms that leave you smeared with a mixture of sweat, nectar, and girl-cum.

Later, the wet goblin audibly pops off the dildo. She stumbles, bow-legged, before teasing your pleasure-buzzer and yanking her toy free. Your lips gape apart momentarily.

She plants a kiss on your lips and mutters, "*Can’t forget this.*" as she puts her dildo away. You find yourself smiling, watching her strap-covered form jiggle pleasantly as she bounds away from you into the distance. Your eyelids drift close and your lips go numb as her drugged lipstick puts you out.[do fx sexReward("vaginalFluids", "Vaginal")][if (isLiliraune())][do fx sexReward("vaginalFluids", "Vaginal")][/if][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_bimbo"
npc: "goblin_scene"
image: "goblin-loss-female-bimbodildo"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:372"
todo: 0
---
The goblin saunters up to you, wiggling her hips with a sensual desire. She opens a small pouch, the sight of which instantly bombards your easy mind with thoughts of your lower lips being opened similarly, and pulls out a tube of lipstick, pausing to apply it to her lips. She caps off the tube and blows you a kiss with a wet smacking sound as she steps up to your trembling form. Your breath is knocked from your body as she drops all her weight onto your middle, making her ass and well-rounded tits jiggle just like yours do when you are bouncing on a cock. She reaches up to twist her nipple-studs, grinding the wetness of her crotch up and down your belly. You can't help but envy her piercings. Like, they totally turn you on!

Your body is already hot and your [nipple]s harden involuntarily in response to the tiny slut's totally understandable display of desire. Your [vag] leaks enough girl-juice to form a puddle beneath you, doing its best to show your fellow slut how ready you are. You 'subtly' (at least in your little mind) push your chest forward, making your [nipple]s easy targets for the goblin. She grabs hold of your breasts[if (hasFuckableNipples())], fingering your wet nipplecunts and pinching the now-puffy areolas tightly, sending uncontrollable waves of pleasure from your chest to your groin.[else] and slides her fingers up to your nipples, pinching and twisting them, torturing you with pain and pleasure.[/if]

The goblin, almost drooling, says "*Baby, we're both horny, but fingers and tongues just aren't enough for me. Lucky for you, I've got just the thing.*"

For a moment, your dumb, bimbo mind struggles to think of whatever she could, like, mean by that. Oh well, you giggle airheadedly and just let it happen.

The goblin reaches into another one of her pouches and pulls out a dildo that flops about in her hand as if it were glad to be free of the pouch. Slapping you on the cheek and grinning mischeviously, she offers, "*Why don't we bury one end in each of our cunts? Just open your mouth and help me get it warmed up for us, okay?*"

For a moment, you blink dumbly, trying to think why for, like, one tiny second you wanted to say 'no', but then you forget about it, let the horniness flow, and naturally pop your mouth open into a perfect-lip lined 'O', shooting her a involuntarily slutty look.

She instantly plugs your sex-doll-like mouth with the bulging dildo.  It plumps up somehow, forcing your jaw open and pinning your tongue to the bottom of your mouth – this is like, so much easier than having to hold it open yourself. A trickle of fluid escapes its tip. You swallow it reflexively – oh wait, was that like cum or like what? Your little brain is confused for a moment, at least 'til the smarter slut explains it to you.

"*Yummy isn't it? I made this myself. It's made of the best stuff – it reacts with fluids to puff up and fill ANY hole perfectly. Which, by the looks of you, will probably be helpful.  You look like you've taken a few in your day.*" She winks, "*Oh, and even better... it has a little tube inside full of aphrodisiacs that'll slowly leak out into your wet body!*"

Saliva coats your lips and dribbles down onto your boobs when the goblin pulls the thick, soaked dong out of your mouth. The part that was stuffed down your throat is swollen up to nearly twice as wide as the half still in her hand. The goblin quickly corrects that, slurping the second half down into her throat, taking at least eight inches into her mouth with no sign of gagging. She's like, totally good at this! She pulls it out, watching it puff up. She blushes, turning her slightly-dimpled, green cheeks a shade of purple. The dildo slaps your twat cruelly as she drops part of it onto your mons. With a few practiced motions, she shoves it inside you, stuffing you full of artificial cock, bringing your mind back to all the times you'd fucked yourself just like this. Your easy, wandering mind is brought back to the present by a small slap on the dildo, which sends vibrations right into your [vag].

Your green slut counterpart stands up and steps over your crotch, positioning herself perpendicular to you. The warm wetness of her dripping cunt splashes your thighs when she works the free end of the double-dong into her own slick twat. Your pussy squelches against hers wetly as they meet in the middle, your [clit] pressed on by her nether lips. The goblin twists, grinding and scissoring her thighs, the hard bud of her clit rubbing against your [clit] again and again.

By now your passage feels, like, more stuffed than ever! Every motion the tiny slut makes is amplified directly into the fuck-stick plugging your drooling pussy. Judging by how wonderful it feels rubbing and twisting against your well-experienced vaginal walls, the aphrodisiac is definitely working. You moan and spread your legs wide, giving the tiny dominatrix free reign over your body in its natural position – open and ready.

She wiggles against you harder, throwing her head back and running her fingers through her purple hair, shouting out encouragement all the while, "*Mmm, you like this, don't you slut? My dildo fits your slutty cunt well, doesn't it? I bet that's rare. Keep wiggling those hips – the aphrodisiac is gravity fed, and with you on the bottom you'll be blissed into unconsciousness soon. Just don't cum before me hun, I want to feel release WITH you.*"

It isn't hard these days, but you lose yourself in the sweet sensations of the bloated dildo that joins your simmering groins, pleasure whisking away whatever little intelligence you have left. Rocking back and forth, scissoring relentlessly against your green mistress, you moan, drowning yourself in a sea of drug-enhanced pleasure. The goblin cries out and thrashes in sudden orgasm, twisting the fat dildo violently around inside your slut-hole. The juices of her orgasm react with the toy, stretching you to a perfect level of vaginal gape – it's sooooo rare to, like, find someone who can stretch you out! Your bodies thrash together, wracked by twin orgasms that leave you smeared with a mixture of sweat and girl-cum.

Later, the wet goblin audibly pops off the dildo. She stumbles, bow-legged, before teasing your bimbo-clit and yanking her toy free of your needy pussy. Your lips gape wider than ever, but you've gotten used to your pussy getting stretched by now...[do fx cuntChange(vaginalCapacity(), true, true, false)]

She plants a kiss on your lips and mutters, "*Can't forget this,*" as she puts her dildo away. You find yourself smiling and watching her strap-covered form jiggle pleasantly as she bounds away from you into the distance. Your eyelids drift closed and your lips go numb as her drugged lipstick begins to put you out.

Your eyes roll up into your head, leaving you looking dumber than ever. Damn, like, that was, like, totally fucking amazing![do fx sexReward("no", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_player"
npc: "goblin_scene"
image: "goblin-loss-female-bimbodildo"
gates: []
effects: []
choices: [{"label": "Dick", "goto": "goblin_scene.goblin_rapes_player__dick_fit_f", "if": "((!(isAlraune())) && !(((perk.BimboBrains || perk.FutaFaculties) && hasVagina()))) && ((todo(\"player.findCock(1, -1, monster.vaginalCapacity())\") >= 0))"}, {"label": "BigDick", "goto": "goblin_scene.goblin_rapes_player__dick_nofit_f", "if": "((!(isAlraune())) && !(((perk.BimboBrains || perk.FutaFaculties) && hasVagina()))) && ((todo(\"player.findCock(1, monster.vaginalCapacity(), -1)\") >= 0))"}, {"label": "Vagina", "goto": "goblin_scene.goblin_rapes_player__vag_f", "if": "((!(isAlraune())) && !(((perk.BimboBrains || perk.FutaFaculties) && hasVagina()))) && (hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:415"
todo: 2
---
[if (isAlraune())][do goto goblin_scene.goblin_rapes_alraune][else][if (((perk.BimboBrains || perk.FutaFaculties) && hasVagina()))]The goblin saunters up to you, wiggling her hips with a sensual desire. She opens a small pouch, the sight of which instantly bombards your easy mind with thoughts of your lower lips being opened similarly, and pulls out a tube of lipstick, pausing to apply it to her lips. She caps off the tube and blows you a kiss with a wet smacking sound as she steps up to your trembling form. Your breath is knocked from your body as she drops all her weight onto your middle, making her ass and well-rounded tits jiggle just like yours do when you are bouncing on a cock. She reaches up to twist her nipple-studs, grinding the wetness of her crotch up and down your belly. You can't help but envy her piercings. Like, they totally turn you on!

Your body is already hot and your [nipple]s harden involuntarily in response to the tiny slut's totally understandable display of desire. Your [vag] leaks enough girl-juice to form a puddle beneath you, doing its best to show your fellow slut how ready you are. You 'subtly' (at least in your little mind) push your chest forward, making your [nipple]s easy targets for the goblin. She grabs hold of your breasts[if (hasFuckableNipples())], fingering your wet nipplecunts and pinching the now-puffy areolas tightly, sending uncontrollable waves of pleasure from your chest to your groin.[else] and slides her fingers up to your nipples, pinching and twisting them, torturing you with pain and pleasure.[/if]

The goblin, almost drooling, says "*Baby, we're both horny, but fingers and tongues just aren't enough for me. Lucky for you, I've got just the thing.*"

For a moment, your dumb, bimbo mind struggles to think of whatever she could, like, mean by that. Oh well, you giggle airheadedly and just let it happen.

The goblin reaches into another one of her pouches and pulls out a dildo that flops about in her hand as if it were glad to be free of the pouch. Slapping you on the cheek and grinning mischeviously, she offers, "*Why don't we bury one end in each of our cunts? Just open your mouth and help me get it warmed up for us, okay?*"

For a moment, you blink dumbly, trying to think why for, like, one tiny second you wanted to say 'no', but then you forget about it, let the horniness flow, and naturally pop your mouth open into a perfect-lip lined 'O', shooting her a involuntarily slutty look.

She instantly plugs your sex-doll-like mouth with the bulging dildo.  It plumps up somehow, forcing your jaw open and pinning your tongue to the bottom of your mouth – this is like, so much easier than having to hold it open yourself. A trickle of fluid escapes its tip. You swallow it reflexively – oh wait, was that like cum or like what? Your little brain is confused for a moment, at least 'til the smarter slut explains it to you.

"*Yummy isn't it? I made this myself. It's made of the best stuff – it reacts with fluids to puff up and fill ANY hole perfectly. Which, by the looks of you, will probably be helpful.  You look like you've taken a few in your day.*" She winks, "*Oh, and even better... it has a little tube inside full of aphrodisiacs that'll slowly leak out into your wet body!*"

Saliva coats your lips and dribbles down onto your boobs when the goblin pulls the thick, soaked dong out of your mouth. The part that was stuffed down your throat is swollen up to nearly twice as wide as the half still in her hand. The goblin quickly corrects that, slurping the second half down into her throat, taking at least eight inches into her mouth with no sign of gagging. She's like, totally good at this! She pulls it out, watching it puff up. She blushes, turning her slightly-dimpled, green cheeks a shade of purple. The dildo slaps your twat cruelly as she drops part of it onto your mons. With a few practiced motions, she shoves it inside you, stuffing you full of artificial cock, bringing your mind back to all the times you'd fucked yourself just like this. Your easy, wandering mind is brought back to the present by a small slap on the dildo, which sends vibrations right into your [vag].

Your green slut counterpart stands up and steps over your crotch, positioning herself perpendicular to you. The warm wetness of her dripping cunt splashes your thighs when she works the free end of the double-dong into her own slick twat. Your pussy squelches against hers wetly as they meet in the middle, your [clit] pressed on by her nether lips. The goblin twists, grinding and scissoring her thighs, the hard bud of her clit rubbing against your [clit] again and again.

By now your passage feels, like, more stuffed than ever! Every motion the tiny slut makes is amplified directly into the fuck-stick plugging your drooling pussy. Judging by how wonderful it feels rubbing and twisting against your well-experienced vaginal walls, the aphrodisiac is definitely working. You moan and spread your legs wide, giving the tiny dominatrix free reign over your body in its natural position – open and ready.

She wiggles against you harder, throwing her head back and running her fingers through her purple hair, shouting out encouragement all the while, "*Mmm, you like this, don't you slut? My dildo fits your slutty cunt well, doesn't it? I bet that's rare. Keep wiggling those hips – the aphrodisiac is gravity fed, and with you on the bottom you'll be blissed into unconsciousness soon. Just don't cum before me hun, I want to feel release WITH you.*"

It isn't hard these days, but you lose yourself in the sweet sensations of the bloated dildo that joins your simmering groins, pleasure whisking away whatever little intelligence you have left. Rocking back and forth, scissoring relentlessly against your green mistress, you moan, drowning yourself in a sea of drug-enhanced pleasure. The goblin cries out and thrashes in sudden orgasm, twisting the fat dildo violently around inside your slut-hole. The juices of her orgasm react with the toy, stretching you to a perfect level of vaginal gape – it's sooooo rare to, like, find someone who can stretch you out! Your bodies thrash together, wracked by twin orgasms that leave you smeared with a mixture of sweat and girl-cum.

Later, the wet goblin audibly pops off the dildo. She stumbles, bow-legged, before teasing your bimbo-clit and yanking her toy free of your needy pussy. Your lips gape wider than ever, but you've gotten used to your pussy getting stretched by now...[do fx cuntChange(vaginalCapacity(), true, true, false)]

She plants a kiss on your lips and mutters, "*Can't forget this,*" as she puts her dildo away. You find yourself smiling and watching her strap-covered form jiggle pleasantly as she bounds away from you into the distance. Your eyelids drift closed and your lips go numb as her drugged lipstick begins to put you out.

Your eyes roll up into your head, leaving you looking dumber than ever. Damn, like, that was, like, totally fucking amazing![do fx sexReward("no", "Vaginal")][do goto @camp][else]The goblin saunters up to you, wiggling her hips with a needy, sexual sway.  She opens a small pouch and pulls out a tube of lipstick, pausing to apply it to her lips.  She caps off the tube and blows you a kiss with a wet smacking sound as she steps up to your [if ((player.hp < 1))]defeated[else]trembling[/if] form.  Your breath is knocked from your body as she drops all her weight onto your middle, making her ass and well-rounded tits jiggle enticingly.   She reaches up to twist her nipple-studs, grinding the sopping wetness of her crotch up and down your belly.

Your body grows hot, responding to the tiny fetish-slut's outrageous display of desire.  [if ((cockTotal() > 0))]The warmth spreads, growing larger [if ((cockLength(0) <= 7))]as your bulge begins to press between her soft ass-cheeks[else][if ((cockLength(0) <= 14))]as your bulge grows upwards between her ass-cheeks and lays against the small of her back[else]as your bulge grows up her back and creeps towards her shoulders steadily[/if][/if].  [/if][if (hasVagina())][if ((vaginalWetness(0) <= 1))]The lips of your sex engorge, becoming almost as puffy as the goblin's.  [else][if ((vaginalWetness(0) < 4))]Feminine lubricant soaks into the back of your [armor].  [else]It rapidly forms into a puddle as your [vag] does its best to show just how ready you are.  [/if][/if][/if]Your [nipple]s poke upwards, giving the goblin easy targets.  She grabs hold of them [if (hasFuckableNipples())]slipping her thumbs inside the tender cunts and pinching against them tightly[else]twisting and tweaking[/if], torturing you with pain and pleasure.



Although she's not going to back off, the goblin might want to play with you. Maybe give the horny bitch a hint?[/if][/if]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_rape_intro"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: [{"label": "Pussies", "goto": "goblin_scene.gobbo_gets_raped_fem", "if": "((hasVagina() && (player.lust >= 33)))"}, {"label": "CorruptDick", "goto": "goblin_scene.rape_a_goblin_corrupt_too_big", "if": "(((hasCock() && (player.lust >= 33))) && (((cockArea(biggestCockIndex()) > monster_vaginalCapacity()) && ((player.cor >= (80 - player.corruptionTolerance)) || perk.Sadist))))"}, {"label": "DickTooBig", "goto": "goblin_scene.man_rapes_goblin_too_big", "if": "(((hasCock() && (player.lust >= 33))) && ((cockArea(biggestCockIndex()) > monster_vaginalCapacity())))"}, {"label": "Dick Fuck", "goto": "goblin_scene.gats_goblin_boners", "if": "(((hasCock() && (player.lust >= 33))) && ((cockThatFits(monster_vaginalCapacity()) >= 0)))"}, {"label": "Jog Fuck", "goto": "goblin_scene.gobbo_gets_raped_male_fits", "if": "(((hasCock() && (player.lust >= 33))) && ((cockThatFits(monster_vaginalCapacity()) >= 0)))"}, {"label": "Dick In Ass", "goto": "goblin_scene.gobbo_butt_secks", "if": "(((hasCock() && (player.lust >= 33))) && (((cockThatFits(monster_analCapacity()) >= 0) && ((player.cor >= (70 - player.corruptionTolerance)) || perk.Sadist))))"}, {"label": "Web Condom", "goto": "goblin_scene.goblin_condomed", "if": "(((hasCock() && (player.lust >= 33))) && (((player.tail.type == todo(\"Tail.SPIDER_ADBOMEN\")) && (cockThatFits(monster_vaginalCapacity()) >= 0))))"}, {"label": "Use Condom", "goto": "goblin_scene.goblin_condomed", "if": "((((hasCock() && (player.lust >= 33))) && !(((player.tail.type == todo(\"Tail.SPIDER_ADBOMEN\")) && (cockThatFits(monster_vaginalCapacity()) >= 0)))) && ((item.CONDOM && (cockThatFits(monster_vaginalCapacity()) >= 0))))"}, {"label": "Facefuck & Piss", "goto": "goblin_scene.facefuck_piss", "if": "(((hasCock() && (player.lust >= 33))) && (((flag.WATERSPORTS_ENABLED >= 1) && (cockThatFits(60) >= 0))))"}, {"label": "Lay Eggs", "goto": "goblin_scene.lay_some_drider_eggs_in_gobbo_twat", "if": "(todo(\"player.canOvipositSpider()\"))"}, {"label": "Breastfeed", "goto": "goblin_scene.give_goblin_a_milk_mustache", "if": "(status.Feeder)"}, {"label": "Goo In", "goto": "goblin_scene.goo_in", "if": "(isGoo())"}, {"label": "Leave", "goto": "@camp"}, {"label": "Mindbreak", "goto": "goblin_scene.mindbreak_goblin", "if": "(!(todo(\"monster is Priscilla\"))) && (!((todo(\"Mindbreaker.MindBreakerQuest\") != 2)))"}, {"label": "Convert Elf", "goto": "wood_elves.capture_goblin", "if": "(!(todo(\"monster is Priscilla\"))) && (!(!(todo(\"player.isWoodElf()\"))))"}, {"label": "Kill", "goto": "goblin_scene.kill_goblin", "if": "(!(todo(\"monster is Priscilla\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:536"
todo: 12
---
[if (todo("monster is GoblinAdventurers"))]The adventurers fall on the ground, desperately trying to regain their composure but ultimately caving into the exhaustion of defeat. The leather belt wrapped around their pillowy breasts now hangs unfastened around their waist. The syringes once adorning it are now littered around them. Several shattered needles emit a sweet-smelling vapor that soon reaches their nose, causing the goblins to blush fervently as lust quickly overcomes their senses. Still, most of them manage to run away, leaving only a single goblin that has quaffed too much of the vapor.[do stat lust += 20][else][if (todo("monster is GoblinAssassin"))]The assassin falls to her feet, desperately trying to regain her composure but ultimately caving in to the exhaustion of defeat. The leather belt that was once wrapped around her pillowy breasts now hangs unfastened around her waist, the syringes once adorning it now littered around her. A shattered needle by her side emits a sweet-smelling vapor that soon reaches her nose, causing the girl to blush furiously as lust begins to overcome her senses.[do stat lust += 20][else][if ((todo("monster is GoblinShaman") || todo("monster is Priscilla")))][if ((monster.hp < 1))]The [$ fn("goblin_scene.goblinClass")] falls to her feet, smashing her titties against the ground while her wooden staff slips from her grasp, clattering against the ground. She looks up at you and sniffles.[else]Unable to contain her arousal anymore, the magic-wielding goblin drops onto her back and releases her grip on the staff. Her legs spread wide, displaying amazing flexibility as one hand pulls her loincloth away before diving into her cunt and the other begins twisting her pierced nipples, one at a time. The display manages to stir your loins.[do stat lust += 20][/if][else][if (todo("monster is GoblinWarriors"))][if ((monster.hp < 1))]The warriors fall to their feet, smashing titties against the confines of their breastplate. But during moment you think what to do to them or maybe.... with them, after some sort of signal of leading larger goblin all of them run into all direction leawving one pressumable weakest of them to face you. She looks up at you and sniffles.[else]Unable to contain her arousal anymore, the armor-clad goblins drop onto their backs. But during moment you think what to do to them or maybe.... with them, after some sort of signal of leading larger goblin all of them run into all direction leawving one pressumable weakest of them to face you. Her legs spread wide, displaying amazing flexibility as one hand dives into her cunt and the other begins twisting her pierced nipples, one at a time. The display manages to stir your loins.[do stat lust += 20][/if][else][if (todo("monster is GoblinWarrior"))][if ((monster.hp < 1))]The warrior falls to her feet, smashing her titties against the confines of her breastplate while her sword slips from her grasp, landing on the ground with a thud. She looks up at you and sniffles.[else]Unable to contain her arousal anymore, the armor-clad goblin drops onto her back and releases her grip on the sword. Her legs spread wide, displaying amazing flexibility as one hand dives into her cunt and the other begins twisting her pierced nipples, one at a time. The display manages to stir your loins.[do stat lust += 20][/if][else][if ((monster.hp < 1))]The goblin falls down, smashing her tits flat on the ground and crying softly from the pain.  She looks up at you and sniffles.[else]The goblin groans and drops onto her back.  Her legs spread wide, displaying amazing flexibility as one hand dives into her cunt and the other begins twisting her pierced nipples, one at a time.  The display manages to stir your loins.[do stat lust += 20][/if][/if][/if][/if][/if][/if][if ((player.lust < 33))]

**You aren't horny enough to rape her.**[/if]

<<<SCENE>>>
---
id: "goblin_scene.rape_menu"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: [{"label": "Pussies", "goto": "goblin_scene.gobbo_gets_raped_fem", "if": "((hasVagina() && (player.lust >= 33)))"}, {"label": "CorruptDick", "goto": "goblin_scene.rape_a_goblin_corrupt_too_big", "if": "(((hasCock() && (player.lust >= 33))) && (((cockArea(biggestCockIndex()) > monster_vaginalCapacity()) && ((player.cor >= (80 - player.corruptionTolerance)) || perk.Sadist))))"}, {"label": "DickTooBig", "goto": "goblin_scene.man_rapes_goblin_too_big", "if": "(((hasCock() && (player.lust >= 33))) && ((cockArea(biggestCockIndex()) > monster_vaginalCapacity())))"}, {"label": "Dick Fuck", "goto": "goblin_scene.gats_goblin_boners", "if": "(((hasCock() && (player.lust >= 33))) && ((cockThatFits(monster_vaginalCapacity()) >= 0)))"}, {"label": "Jog Fuck", "goto": "goblin_scene.gobbo_gets_raped_male_fits", "if": "(((hasCock() && (player.lust >= 33))) && ((cockThatFits(monster_vaginalCapacity()) >= 0)))"}, {"label": "Dick In Ass", "goto": "goblin_scene.gobbo_butt_secks", "if": "(((hasCock() && (player.lust >= 33))) && (((cockThatFits(monster_analCapacity()) >= 0) && ((player.cor >= (70 - player.corruptionTolerance)) || perk.Sadist))))"}, {"label": "Web Condom", "goto": "goblin_scene.goblin_condomed", "if": "(((hasCock() && (player.lust >= 33))) && (((player.tail.type == todo(\"Tail.SPIDER_ADBOMEN\")) && (cockThatFits(monster_vaginalCapacity()) >= 0))))"}, {"label": "Use Condom", "goto": "goblin_scene.goblin_condomed", "if": "((((hasCock() && (player.lust >= 33))) && !(((player.tail.type == todo(\"Tail.SPIDER_ADBOMEN\")) && (cockThatFits(monster_vaginalCapacity()) >= 0)))) && ((item.CONDOM && (cockThatFits(monster_vaginalCapacity()) >= 0))))"}, {"label": "Facefuck & Piss", "goto": "goblin_scene.facefuck_piss", "if": "(((hasCock() && (player.lust >= 33))) && (((flag.WATERSPORTS_ENABLED >= 1) && (cockThatFits(60) >= 0))))"}, {"label": "Lay Eggs", "goto": "goblin_scene.lay_some_drider_eggs_in_gobbo_twat", "if": "(todo(\"player.canOvipositSpider()\"))"}, {"label": "Breastfeed", "goto": "goblin_scene.give_goblin_a_milk_mustache", "if": "(status.Feeder)"}, {"label": "Goo In", "goto": "goblin_scene.goo_in", "if": "(isGoo())"}, {"label": "Leave", "goto": "@camp"}, {"label": "Mindbreak", "goto": "goblin_scene.mindbreak_goblin", "if": "(!(todo(\"monster is Priscilla\"))) && (!((todo(\"Mindbreaker.MindBreakerQuest\") != 2)))"}, {"label": "Convert Elf", "goto": "wood_elves.capture_goblin", "if": "(!(todo(\"monster is Priscilla\"))) && (!(!(todo(\"player.isWoodElf()\"))))"}, {"label": "Kill", "goto": "goblin_scene.kill_goblin", "if": "(!(todo(\"monster is Priscilla\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:578"
todo: 6
---


<<<SCENE>>>
---
id: "goblin_scene.give_goblin_a_milk_mustache"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:630"
todo: 1
---
You slowly walk up to the downed goblin, gently telling her that everything will be all right now. She looks at you a bit incredulously and spreads her legs, obviously hoping that you will satisfy the urges that she has. You shake your head at her and instead cup your hands under your [breasts] and tell her that it's feeding time. The goblin looks at you annoyed and says, "*I don't want your breasts! I want your naughty bits!*" You laugh at her and grab her arms, pulling them behind her head.

She struggles against your grip, trying to get something, anything inside her needy pussy while yelling "*Come on [if (gender() != 2)]slut[else]stud[/if], you know you want to - mmph!*"  You cut her off by shoving her mouth onto your [nipple]. She gasps involuntarily, filling her mouth with your milk. In an instant she freezes, then slowly swallows the milk in her mouth. She relaxes in your arms a moment later, gently suckling at your nipple. Her old lust-filled self is gone, replaced with a pliant girl who now wants nothing but your milk. You slowly lower your hand and start rubbing at her still-slick pussy. In response, she puts her hand on your other [nipple], playing with it and teasing you.

After a while, you feel the goblin fall asleep in your arms. Even then, she still continues suckling gently on your [nipple]. You smile, satisfied, and gently lift the goblin off your chest. You pat her shoulder softly, and she stirs awake again. She gives you a bit of a dazed look before you give her a gentle push, and she starts walking away with a vacant, drooling stare.[do stat lib += 0.2][do stat lust += -(50)][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_butt_secks"
npc: "goblin_scene"
image: "goblin-win-male-buttsex"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:645"
todo: 0
---
As usual, you easily defeat another slutty goblin. Was there any doubt you could? Knowing what's about to happen, the goblin braces herself for the inevitable. Her face is flushed from arousal as she licks her lips. To goad you even further, she spreads her legs, revealing more of her sopping cunt.

"*Fuck me, stud!*" she begs. Though defeated, she has to gall to make demands. "*Pump me full of your baby batter!*" Her defeat doesn't seem to do much to silence her tongue.

You're insulted. Who emerged victorious from the prior battle? You could have left her there to wallow in a pool of her own juices if you weren't so damn horny yourself. So what do you do? After some silent pondering, you get a deliciously wicked idea.

After quickly removing your [armor], you tear off what little clothing the green-skinned woman is wearing.  With ease, you lift her off the ground and position her over your [$ desc('cock', 0)]. The little goblin whore is so enthralled with you that her body quivers from excitement.

With a sneer, you take the crown of your [$ desc('cock', 0)] and press it not against her drenched pussy lips, but her asshole!

"*Not there!*" she begs, her lips trembling and eyes watering. "*I need your spunk to make my own tribe!*" she explains.

You say nothing to the trembling woman in your grasp. No words could describe the joy you feel from crushing her dreams. By the elders, this world has truly corrupted you, and you love it!

Without any reservations, you slam the goblin whore onto your [$ desc('cock', 0)], virtually impaling her! The immediate tightness of her asshole nearly drives you over the edge! The more she squirms, the tighter her ass muscles squeeze you. You stand frozen in ecstasy for a moment, your tongue drooping out of your mouth and eyes rolling into the back of your head.

Protesting, the goblin squirms more, even going as far as to beat her fists into your chest; she's so feeble at the moment that her strikes actually tickle. Her puny assault is enough to knock you out of your carnal daze. You grin manically as you grasp her tiny waist and hammer her! Your [$ desc('cock', 0)] quickly adjusts to her stretching asshole as you thrust harder and deeper!

"*This isn't what I wanted!*" she cries, "*This isn't what I wanted!*" If your [$ desc('cock', 0)] expanding her ass wasn't enough, she can feel your [if (hasBalls())][sack][else][hips][/if] smacking her plump rump with each thrust, as if to tease her.

The tight confines of the goblin's asshole prove too much for you. Your body convulses wildly as you unload a massive load in her. Spent, you throw the little whore onto the ground; you have no further use for her at the moment.

As you pick up your [armor] and begin to get dressed, you glance at the goblin. Her hands began to dig in her now stretched out anus, desperately trying to gather the cum you deposited in her. Smirking, you walk away nonchalantly, quite pleased with yourself.[do goto @camp][do fx sexReward("no", "Dick")]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_gets_raped_fem"
npc: "goblin_scene"
image: "goblin-win-female-taur-rapedfem"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:670"
todo: 1
---
[if (isTaur())]You pick up the goblin, holding her tightly against your side with your arm. You tear a piece of supple leather off of her slutty garments and use it to bind her arms behind her back, just to be sure she can't do anything. She looks up at you, her eyes wide and frightened at the thought of being at the mercy of a much larger creature. In spite of it all, she seems more than a little turned on, if the juices staining your flank are any indication. You look down at her and remark, "*So the little skank has a submissive streak huh?*"

She blushes red and the flow of feminine fluid thickens as she nods. You know she'll probably enjoy whatever sexual act you could perform with her, so you may as well surprise her. A cruel idea forms in the back of your mind – getting revenge for her attempts to drug you. You easily rip the pouches from her belt and pull out a few random bottles. The goblin, understanding your intent, begins struggling to free herself, but you easily restrain the smaller woman and force the drugs into her mouth, one after the another. When she tries to spit them out, you massage her throat, triggering her instinct to swallow.

By the third bottle she's given up on struggling free and is instead attempting to find some part of your body to grind against. Her mouth is open wide and her entire face is flushed reddish-purple with desire. You finish force-feeding her the remaining bottles and release her, catching her ankles just before she hits the ground. The scent of her arousal and the vapors from all the drugs and aphrodisiacs give you a bit of a 'contact high', at least in the sense that your [vag] drips with feminine moisture. Your arousal can wait. This slut needs to be punished.

You flip the creature back into the crux of your arm, this time with her facing the opposite direction. *THWACK!* Your hand smacks her nicely rounded ass. You pull back, feeling drops of wetness thanks to her prominent pussy-lips. The little bitch's cunt is so inflamed with need that she's practically squirting from a simple spank. You swat her again, watching her entire body tense and feeling her fluids splatter you. "*YOU GOT ME WET, YOU CUNT!! BAD BITCH!*" you scold, slapping her even harder.

The goblin squeals, though in delight or pain you can't be sure. You start spanking her harder and harder, turning her ass from green to red with the repeated abuse. Her entire body begins convulsing and squirting, splattering your arm with her honey. She got off on it! Well, after that kind of show, she's going to get you off too - or else!

You drop her for real this time but don't give her the opportunity to stand, roughly shoving your [vag] on top of her. She thrashes against you, too lost to her own pleasure to realize what's going on. Her tiny fists beating weakly against your haunches feels surprisingly good, and you allow it to continue for a while until you've had enough 'foreplay' and start to roughly rub your box against her face, letting her tongue slip into your folds.

You can't see what she's doing but her struggling soon stops as the flavor and scent trigger her to lick. You tremble; it feels WAY better than it should. Perhaps some of her potions have left a residue on her lips and tongue, but you don't care. You put even more of your considerable weight onto the little slut as your hind legs go weak from pleasure. She reacts by sliding her hands up and pounding on your [clit], trying to get you off of her.

Her efforts are rewarded as you cum on the drugged green bitch, leaving the taste of pussy on her tongue. Her face has a strange dopey smile on it, and she looks like she's in some strange state in between consciousness and sleep. You watch as she twitches and writhes on the ground, gasping for air and orgasming repeatedly. While at first you're worried, the convulsions start to slow down; the little twat ought to be fine.

You casually dress, ignoring the pants and moans from the blissed-out goblin, and prepare to leave. Taking one last look over your shoulder, you realize her fluids have made a puddle bigger than her. She'll probably have a hell of a hangover when she wakes up. You sigh and trot off, feeling a bit guilty about overdoing it.[else][if (isNaga())]You slither over to the helpless goblin, who watches you half in fear, half in curiosity. [if ((player.faceType == todo("Face.SNAKE_FANGS")))]You bare your fangs at her and the curiosity disappears. She turns to run, but your tail is faster than she is.[else]You smile at her and the fear disappears. She's still wary though, and you make sure to grab her with your tail before she changes her mind about you.[/if]

You wrap yourself tightly around your struggling prey, in the process removing her slutty 'clothes'. The incapacitated goblin whimpers plaintively at you and you respond by giving her cunt a smack with your hand. Pulling your hand away, you're surprised at how wet it is. You wipe it dry on her face and bring your head down to her ear.

[if ((player.cor > 60))]You hiss something incoherent to the terrified woman, who starts to quiver in your grip. Laughing, your fingers slide into her mouth and she begins to suck on them in an attempt to appease you. Her tiny tongue feels wonderful; clearly she's very experienced at this.  Using your fingers, you spread open her mouth. She's confused but can't resist as you fiddle with something beside you. She realizes what's about to happen too late, as you pull off a number of shiny flasks from her pouches. As punishment for trying to poison you, you start emptying bottle after bottle into her mouth, stroking her throat and forcing her to drink them down.

[else]You ask her if she's sorry for trying to poison you as your fingers slide around her face. She nods vehemently at you, too constricted or afraid to answer. You smile pleasantly at her and feel her body relax a little in your grip.  Your fingers slide into her mouth and she sucks on them eagerly, clearly not wanting to anger you. Her tongue is talented and you enjoy the experience for a little until you decide you've toyed with her enough.

Opening your fingers, you open her mouth and prevent it from closing. The confused goblin tries to see what you're doing beside her but can't. When you bring up a handful of shiny flasks from her pouches though, her body tenses again and she whimpers at you.

Your pity for the creature doesn't extend quite far enough to prevent you from punishing her though, and you pick out some of the less potent looking concoctions from the bunch. While stroking her throat gently to make sure she swallows you pour in vial after vial.

[/if]The effects don't take long to materialize, and soon the slut is a purplish hue and desperately trying to grind against your coils. She pants and moans in frustration as her dripping cunt can't get enough pleasure from your smooth underbelly, while you wait, enjoying the sensations.

You slide your tail up to her cunt and tweak her clit with the tip. She immediately releases a gush of fluids, thoroughly coating your already slick and sticky coils in more of her cum. You waggle your finger in front of her face to tell her off; you're not done with her yet.

With a smooth motion your tail slides inside her, causing her to moan in pleasure and buck her hips. You squirm about inside, stretching her so wide you suspect she'll be gaping for quite a while. The tip of your tail hits the end of her love canal and you're surprised to find her uterus is pulsating, trying to grip at something that's not there. Curious, you move your tail up to the opening, which grabs you and drags you inside her womb. You smile at the pleasure-overloaded goblin and begin stroking at the walls. She clamps down hard on you and screams out in ecstasy as her eyes roll back into her head.

With no warning you pull out your entire tail, feeling a massive gush of fluids sliding out behind you. The goblin is barely conscious, so you look around inside her pouch for something to help. Nothing seems to look like it would help your cause though, and you're beginning to regret being so vicious, when you notice a particularly tiny flask at the very bottom.

You pull it out and examine it. Not much more than a centimeter long, it's filled with a white fluid. There's a label, but the lettering is far too small to read. You think you can make out the word "*wake*", but aren't entirely sure.

Shrugging, you dump the contents into the goblin's mouth, little more than a drop that's quickly absorbed into her tongue. For a moment nothing happens, then the tiny figure starts to shake violently. Not sure what to do, you simply stay as you are, holding her tight. The shaking stops as suddenly as it started though, and you think you might have killed her.

That's proven very false in a moment though, as her eyes fly open and she yells out "*WHOOOOOO!*". You're startled at the sudden change in demeanor, but decide to roll with it, shoving your [vag] into the evidently very energetic little creature.

You hear a muffled yell of "*YOU GOT IT BOSS!*" as she starts licking and gently chewing at you. The feeling is wonderful and you can't help but wonder what was in the vial, but the thought is wiped from your mind as you cum, spraying all over her.

You orgasm repeatedly, the goblin not tiring and the residue of the various substances you poured into her still coating her lips and tongue, making you not feel like stopping. Eventually you grow tired, releasing the goblin from your coils. She lands on her feet, does a pirouette, runs about the clearing for a bit (all while giggling like a madwoman), then collapses face first onto her 'clothes'.

Thoroughly confused about what just happened, you decide not to test fate by sticking around near the heavily drugged creature and make for camp as soon as you've grabbed your things.[else]You pick up the goblin, sitting her onto your knee and restraining both her arms behind her back with your left hand.  You tear a piece of supple leather off of her slutty garments and use it to bind her arms there.  She looks up at you, her eyes wide and frightened at the thought of being at the mercy of a larger creature.  In spite of it all, she seems more than a little turned on, if the juices staining your knee are any indication.  You look down at her and remark, "*So the little skank has a submissive streak huh?*"

She blushes red and the flow of feminine fluid thickens as she nods.  You know she'll probably enjoy whatever sexual act you could perform with her, so you may as well surprise her.  A cruel idea forms in the back of your mind – getting revenge for her attempts to drug you.  You easily rip the pouches from her belt and pull out a few random bottles.  The goblin, understanding your intent, begins struggling to free herself, but you easily restrain the smaller woman and force the drugs into her mouth, one after the another.  When she tries to spit them out, you massage her throat, triggering her instinct to swallow.

By the third bottle she's given up on struggling and is instead trying to grind her cunt into your knee.  Her mouth is open wide and her entire face is flushed reddish-purple with desire.  You finish force-feeding her the remaining bottles and shove her, catching her ankles to hold her over your leg with her ass in the air.  The scent of her arousal and the vapors from all the drugs and aphrodisiacs give you a bit of a 'contact high', at least in the sense that your [vag] [if ((vaginalWetness(0) < 2))]grows puffy and moist[else][if ((vaginalWetness(0) < 4))]drips with feminine moisture[else][if ((vaginalWetness(0) < 5))]slowly begins to soak your thighs[else]drools with need, puddling under you[/if][/if][/if].  Your arousal can wait.  This slut needs to be punished.

***THWACK**!* Your hand smacks her nicely rounded ass.  You pull back, feeling drops of wetness thanks to her prominent pussy-lips.  The little bitch's cunt is so inflamed with need that she's practically squirting from a simple spank.  You swat her again, watching her entire body tense and feeling her fluids splatter you.

"*YOU GOT ME WET, YOU CUNT!!  BAD BITCH!*" you scold, slapping her even harder.

The goblin squeals, though in delight or pain you can't be sure.  You start spanking her harder and harder, turning her ass from green to red with the repeated abuse.  Her entire body begins convulsing and squirting, splattering your arm with her honey.  She got off on it!  Well, after that kind of show, she's going to get you off too - or else!

You pull her off your leg and shove her face into your [vag].  She thrashes against you, too lost to her own pleasure to realize what's going on.   Forcefully you put her plump little lips on your box and grind, letting her tongue slip into your folds.  Her eyes are little white slits, her pupils rolled up out of view, but there's enough of something in there that her tongue recognizes the taste and starts licking.  You tremble; it feels WAY better than it should.  Perhaps some of her potions have left a residue on her lips and tongue, but you don't care.

You cum on the drugged green bitch, [if ((vaginalWetness(0) > 4))]splattering her with your fluids[else][if ((vaginalWetness(0) > 3))]coating her face with the proof of your pleasure[else][if ((vaginalWetness(0) > 2))]leaving her sticky with your nether-juices[else]leaving the taste of pussy on her tongue[/if][/if][/if].  [if ((biggestLactation() >= 3.5))]Milk explodes from your nipples, soaking the petite slut.  [else][if ((biggestLactation() > 2))]Twin streams of milk soak the slut's hair, running down her face like white tears.  [else][if ((biggestLactation() >= 1))]Milk dribbles from your nipples, falling into the little slut's hair.  [/if][/if][/if]Her face has a strange dopey smile on it, and she looks like she's in some strange state in between consciousness and sleep.  You grab her by the hair and toss her on the ground, watching her body twitch and jump as her orgasm continues to rack her body.  It looks like it's starting to slow down, the little twat ought to be fine.

You casually dress, ignoring the pants and moans from the blissed-out goblin, and prepare to leave.   Taking one last look over your shoulder, you realize her fluids have made a puddle bigger than her.  She'll probably have a hell of a hangover when she wakes up.  You [if ((player.cor > 50))]smirk[else]sigh[/if] and saunter off, feeling [if ((player.cor < 50))]a bit guilty about overdoing it.[else]thoroughly satisfied with your revenge.[/if][/if][/if][do fx sexReward("saliva", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_gets_raped_fem_taur"
npc: "goblin_scene"
image: "goblin-win-female-taur-rapedfem"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:680"
todo: 0
---
You pick up the goblin, holding her tightly against your side with your arm. You tear a piece of supple leather off of her slutty garments and use it to bind her arms behind her back, just to be sure she can't do anything. She looks up at you, her eyes wide and frightened at the thought of being at the mercy of a much larger creature. In spite of it all, she seems more than a little turned on, if the juices staining your flank are any indication. You look down at her and remark, "*So the little skank has a submissive streak huh?*"

She blushes red and the flow of feminine fluid thickens as she nods. You know she'll probably enjoy whatever sexual act you could perform with her, so you may as well surprise her. A cruel idea forms in the back of your mind – getting revenge for her attempts to drug you. You easily rip the pouches from her belt and pull out a few random bottles. The goblin, understanding your intent, begins struggling to free herself, but you easily restrain the smaller woman and force the drugs into her mouth, one after the another. When she tries to spit them out, you massage her throat, triggering her instinct to swallow.

By the third bottle she's given up on struggling free and is instead attempting to find some part of your body to grind against. Her mouth is open wide and her entire face is flushed reddish-purple with desire. You finish force-feeding her the remaining bottles and release her, catching her ankles just before she hits the ground. The scent of her arousal and the vapors from all the drugs and aphrodisiacs give you a bit of a 'contact high', at least in the sense that your [vag] drips with feminine moisture. Your arousal can wait. This slut needs to be punished.

You flip the creature back into the crux of your arm, this time with her facing the opposite direction. *THWACK!* Your hand smacks her nicely rounded ass. You pull back, feeling drops of wetness thanks to her prominent pussy-lips. The little bitch's cunt is so inflamed with need that she's practically squirting from a simple spank. You swat her again, watching her entire body tense and feeling her fluids splatter you. "*YOU GOT ME WET, YOU CUNT!! BAD BITCH!*" you scold, slapping her even harder.

The goblin squeals, though in delight or pain you can't be sure. You start spanking her harder and harder, turning her ass from green to red with the repeated abuse. Her entire body begins convulsing and squirting, splattering your arm with her honey. She got off on it! Well, after that kind of show, she's going to get you off too - or else!

You drop her for real this time but don't give her the opportunity to stand, roughly shoving your [vag] on top of her. She thrashes against you, too lost to her own pleasure to realize what's going on. Her tiny fists beating weakly against your haunches feels surprisingly good, and you allow it to continue for a while until you've had enough 'foreplay' and start to roughly rub your box against her face, letting her tongue slip into your folds.

You can't see what she's doing but her struggling soon stops as the flavor and scent trigger her to lick. You tremble; it feels WAY better than it should. Perhaps some of her potions have left a residue on her lips and tongue, but you don't care. You put even more of your considerable weight onto the little slut as your hind legs go weak from pleasure. She reacts by sliding her hands up and pounding on your [clit], trying to get you off of her.

Her efforts are rewarded as you cum on the drugged green bitch, leaving the taste of pussy on her tongue. Her face has a strange dopey smile on it, and she looks like she's in some strange state in between consciousness and sleep. You watch as she twitches and writhes on the ground, gasping for air and orgasming repeatedly. While at first you're worried, the convulsions start to slow down; the little twat ought to be fine.

You casually dress, ignoring the pants and moans from the blissed-out goblin, and prepare to leave. Taking one last look over your shoulder, you realize her fluids have made a puddle bigger than her. She'll probably have a hell of a hangover when she wakes up. You sigh and trot off, feeling a bit guilty about overdoing it.

<<<SCENE>>>
---
id: "goblin_scene.gobbo_gets_raped_fem_naga"
npc: "goblin_scene"
image: "goblin-win-female-naga-rapedfem"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:701"
todo: 1
---
You slither over to the helpless goblin, who watches you half in fear, half in curiosity. [if ((player.faceType == todo("Face.SNAKE_FANGS")))]You bare your fangs at her and the curiosity disappears. She turns to run, but your tail is faster than she is.[else]You smile at her and the fear disappears. She's still wary though, and you make sure to grab her with your tail before she changes her mind about you.[/if]

You wrap yourself tightly around your struggling prey, in the process removing her slutty 'clothes'. The incapacitated goblin whimpers plaintively at you and you respond by giving her cunt a smack with your hand. Pulling your hand away, you're surprised at how wet it is. You wipe it dry on her face and bring your head down to her ear.

[if ((player.cor > 60))]You hiss something incoherent to the terrified woman, who starts to quiver in your grip. Laughing, your fingers slide into her mouth and she begins to suck on them in an attempt to appease you. Her tiny tongue feels wonderful; clearly she's very experienced at this.  Using your fingers, you spread open her mouth. She's confused but can't resist as you fiddle with something beside you. She realizes what's about to happen too late, as you pull off a number of shiny flasks from her pouches. As punishment for trying to poison you, you start emptying bottle after bottle into her mouth, stroking her throat and forcing her to drink them down.

[else]You ask her if she's sorry for trying to poison you as your fingers slide around her face. She nods vehemently at you, too constricted or afraid to answer. You smile pleasantly at her and feel her body relax a little in your grip.  Your fingers slide into her mouth and she sucks on them eagerly, clearly not wanting to anger you. Her tongue is talented and you enjoy the experience for a little until you decide you've toyed with her enough.

Opening your fingers, you open her mouth and prevent it from closing. The confused goblin tries to see what you're doing beside her but can't. When you bring up a handful of shiny flasks from her pouches though, her body tenses again and she whimpers at you.

Your pity for the creature doesn't extend quite far enough to prevent you from punishing her though, and you pick out some of the less potent looking concoctions from the bunch. While stroking her throat gently to make sure she swallows you pour in vial after vial.

[/if]The effects don't take long to materialize, and soon the slut is a purplish hue and desperately trying to grind against your coils. She pants and moans in frustration as her dripping cunt can't get enough pleasure from your smooth underbelly, while you wait, enjoying the sensations.

You slide your tail up to her cunt and tweak her clit with the tip. She immediately releases a gush of fluids, thoroughly coating your already slick and sticky coils in more of her cum. You waggle your finger in front of her face to tell her off; you're not done with her yet.

With a smooth motion your tail slides inside her, causing her to moan in pleasure and buck her hips. You squirm about inside, stretching her so wide you suspect she'll be gaping for quite a while. The tip of your tail hits the end of her love canal and you're surprised to find her uterus is pulsating, trying to grip at something that's not there. Curious, you move your tail up to the opening, which grabs you and drags you inside her womb. You smile at the pleasure-overloaded goblin and begin stroking at the walls. She clamps down hard on you and screams out in ecstasy as her eyes roll back into her head.

With no warning you pull out your entire tail, feeling a massive gush of fluids sliding out behind you. The goblin is barely conscious, so you look around inside her pouch for something to help. Nothing seems to look like it would help your cause though, and you're beginning to regret being so vicious, when you notice a particularly tiny flask at the very bottom.

You pull it out and examine it. Not much more than a centimeter long, it's filled with a white fluid. There's a label, but the lettering is far too small to read. You think you can make out the word "*wake*", but aren't entirely sure.

Shrugging, you dump the contents into the goblin's mouth, little more than a drop that's quickly absorbed into her tongue. For a moment nothing happens, then the tiny figure starts to shake violently. Not sure what to do, you simply stay as you are, holding her tight. The shaking stops as suddenly as it started though, and you think you might have killed her.

That's proven very false in a moment though, as her eyes fly open and she yells out "*WHOOOOOO!*". You're startled at the sudden change in demeanor, but decide to roll with it, shoving your [vag] into the evidently very energetic little creature.

You hear a muffled yell of "*YOU GOT IT BOSS!*" as she starts licking and gently chewing at you. The feeling is wonderful and you can't help but wonder what was in the vial, but the thought is wiped from your mind as you cum, spraying all over her.

You orgasm repeatedly, the goblin not tiring and the residue of the various substances you poured into her still coating her lips and tongue, making you not feel like stopping. Eventually you grow tired, releasing the goblin from your coils. She lands on her feet, does a pirouette, runs about the clearing for a bit (all while giggling like a madwoman), then collapses face first onto her 'clothes'.

Thoroughly confused about what just happened, you decide not to test fate by sticking around near the heavily drugged creature and make for camp as soon as you've grabbed your things.

<<<SCENE>>>
---
id: "goblin_scene.gobbo_gets_raped_fem_other"
npc: "goblin_scene"
image: "goblin-win-female-rapedfem"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:747"
todo: 0
---
You pick up the goblin, sitting her onto your knee and restraining both her arms behind her back with your left hand.  You tear a piece of supple leather off of her slutty garments and use it to bind her arms there.  She looks up at you, her eyes wide and frightened at the thought of being at the mercy of a larger creature.  In spite of it all, she seems more than a little turned on, if the juices staining your knee are any indication.  You look down at her and remark, "*So the little skank has a submissive streak huh?*"

She blushes red and the flow of feminine fluid thickens as she nods.  You know she'll probably enjoy whatever sexual act you could perform with her, so you may as well surprise her.  A cruel idea forms in the back of your mind – getting revenge for her attempts to drug you.  You easily rip the pouches from her belt and pull out a few random bottles.  The goblin, understanding your intent, begins struggling to free herself, but you easily restrain the smaller woman and force the drugs into her mouth, one after the another.  When she tries to spit them out, you massage her throat, triggering her instinct to swallow.

By the third bottle she's given up on struggling and is instead trying to grind her cunt into your knee.  Her mouth is open wide and her entire face is flushed reddish-purple with desire.  You finish force-feeding her the remaining bottles and shove her, catching her ankles to hold her over your leg with her ass in the air.  The scent of her arousal and the vapors from all the drugs and aphrodisiacs give you a bit of a 'contact high', at least in the sense that your [vag] [if ((vaginalWetness(0) < 2))]grows puffy and moist[else][if ((vaginalWetness(0) < 4))]drips with feminine moisture[else][if ((vaginalWetness(0) < 5))]slowly begins to soak your thighs[else]drools with need, puddling under you[/if][/if][/if].  Your arousal can wait.  This slut needs to be punished.

***THWACK**!* Your hand smacks her nicely rounded ass.  You pull back, feeling drops of wetness thanks to her prominent pussy-lips.  The little bitch's cunt is so inflamed with need that she's practically squirting from a simple spank.  You swat her again, watching her entire body tense and feeling her fluids splatter you.

"*YOU GOT ME WET, YOU CUNT!!  BAD BITCH!*" you scold, slapping her even harder.

The goblin squeals, though in delight or pain you can't be sure.  You start spanking her harder and harder, turning her ass from green to red with the repeated abuse.  Her entire body begins convulsing and squirting, splattering your arm with her honey.  She got off on it!  Well, after that kind of show, she's going to get you off too - or else!

You pull her off your leg and shove her face into your [vag].  She thrashes against you, too lost to her own pleasure to realize what's going on.   Forcefully you put her plump little lips on your box and grind, letting her tongue slip into your folds.  Her eyes are little white slits, her pupils rolled up out of view, but there's enough of something in there that her tongue recognizes the taste and starts licking.  You tremble; it feels WAY better than it should.  Perhaps some of her potions have left a residue on her lips and tongue, but you don't care.

You cum on the drugged green bitch, [if ((vaginalWetness(0) > 4))]splattering her with your fluids[else][if ((vaginalWetness(0) > 3))]coating her face with the proof of your pleasure[else][if ((vaginalWetness(0) > 2))]leaving her sticky with your nether-juices[else]leaving the taste of pussy on her tongue[/if][/if][/if].  [if ((biggestLactation() >= 3.5))]Milk explodes from your nipples, soaking the petite slut.  [else][if ((biggestLactation() > 2))]Twin streams of milk soak the slut's hair, running down her face like white tears.  [else][if ((biggestLactation() >= 1))]Milk dribbles from your nipples, falling into the little slut's hair.  [/if][/if][/if]Her face has a strange dopey smile on it, and she looks like she's in some strange state in between consciousness and sleep.  You grab her by the hair and toss her on the ground, watching her body twitch and jump as her orgasm continues to rack her body.  It looks like it's starting to slow down, the little twat ought to be fine.

You casually dress, ignoring the pants and moans from the blissed-out goblin, and prepare to leave.   Taking one last look over your shoulder, you realize her fluids have made a puddle bigger than her.  She'll probably have a hell of a hangover when she wakes up.  You [if ((player.cor > 50))]smirk[else]sigh[/if] and saunter off, feeling [if ((player.cor < 50))]a bit guilty about overdoing it.[else]thoroughly satisfied with your revenge.[/if]

<<<SCENE>>>
---
id: "goblin_scene.rape_a_goblin_corrupt_too_big"
npc: "goblin_scene"
image: "goblin-win-male-corruptedfuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:780"
todo: 0
---
You begin to remove your [armor], looking down on your helpless would-be-attacker and soon-to-be victim while licking your lips hungrily. Your [cocks][if ((cockTotal() == 1))] is[else] are all[/if] far more aware of the situation than she is as you stoop down and strip her of every scrap of her admittedly sparse clothing. While you look her over, [if ((cockTotal() > 1))]one of your [cocks] comes to rest on top of her and the fact that it's [else]your [$ desc('cock', biggestCockIndex())] comes to rest on top of her and the fact that it's [/if][if ((cockLength(0) < 20))]about as long as her entire torso[else]bigger than she is[/if] gives you a wicked idea.

You have a seat, legs wide, on the ground and hold the little goblin whore with her relatively tiny slit resting at the tip of your [$ desc('cock', biggestCockIndex())]. Finally out of her stupor a look of extreme conflict crosses her face as her need for cock and cum goes to war with her survival instincts. On the brink of defeat, those instinct suddenly regroup and beat back her lust once she feels the pain of just the [cockhead] of your [$ desc('cock', biggestCockIndex())] starting to stretch out her [monster vagina]. She does all she can to resist, but with the way you're holding this is little more than flailing wildly and pushing against your [$ desc('cock', biggestCockIndex())] with her feet, practically climbing it like the tree trunk it must look like from her perspective.

Both of you dripping with sweat from your respective exertions, you slowly begin to realize the combination of her furious struggling and the tightness of her [monster vagina] is going to keep you from the penetration you were so looking forward to. However, as you begin to consider finishing off in her throat, a darkness stirs and another idea crosses your mind.

The goblin relaxes a little when she feels you no longer pressing her down onto your [$ desc('cock', biggestCockIndex())]. She absolutely thrills when you bring her tiny pussy to your lips and begin to have at it. Your tongue plays around both on the inside and outside of her [monster vagina] until you coax her little nub out from hiding. You wrap your lips around it and begin putting your corruption to task. As you drive the goblin slut closer and closer to orgasm, working over her clit with an expertise rarely found outside the infernal ranks, bolts of corrupt energies travel from your tongue, through her clit, and deep into her core. As she cums, screaming, you pull off of her, admiring the outward signs of your demonic handiwork. What before was an average sized love button has swollen five times its size into a proud, engorged clit... and that's not the only thing you enlarged.

You reposition your fucktoy so that now she's facing away from you and again bring your [$ desc('cock', biggestCockIndex())] into contact with her [monster vagina]. Again she struggles, but after her orgasm she doesn't have the strength to put up a decent fight; all her resistance does is arouse you further, now that she's fighting the inevitable. You begin to press her down onto yourself.

"*Too much...*" she says, weakly. The tip of the head pops in.

"*You'll kill me...*" she pleads. The rest of the head follows.

"*Stop...*" she begs. The shaft starts to sink in.

"*Don't...*" More enters her small body.

"*Please...*" She fills to capacity.

"*Please...*" And beyond.

"*... Fuck me.*"

You ram home the rest of your [$ desc('cock', biggestCockIndex())] left outside of your newly christened dick jockey. It's enough to orgasm the bitch, and you haven't even gotten started. You [if ((cockLength(0) < 20))]can feel the massive bulge in her midsection[else]stretch her so much that you can see the bulge even from this angle[/if] and it drives your lust even higher. You withdraw more cock from the hole than your cum starved slut has body, causing her eyes to roll into the back of her head as her [monster vagina] clamps down on you and she cums again. Every time you pull out or hammer home brings her off to the point that by the time you've both gotten down on all fours, rutting like a pair of wild animals, she can only lie there, practically foaming at the wide open mouth[if ((biggestTitSize() >= 1))], her head resting between your [breasts][if ((biggestLactation() >= 1))] as your [nipple] [if ((biggestLactation() < 2))]occasionally drip milky tears onto her face[/if][if ((biggestLactation() < 3))]weep streams of milk onto her features[else]plaster her with gouts of fluid[/if][/if][/if]. Her hair is matted with[if ((biggestLactation() >= 1))] milk and[/if] the sweat of both of you, and the only sound she makes is an occasional gurgle of ecstasy every few orgasms.

"*Alright, whore. You wanted my babies? Here. They. CUM!*" you yell. However, [if (hasVagina())]while your [vag] [if ((vaginalWetness(0) <= 3))]juices [else][if ((vaginalWetness(0) <= 4))]floods [else]explodes [/if][/if][if ((cockTotal() > 1))]and the rest of your [cocks] drench her, [/if][else][if ((cockTotal() > 1))]while your other cock[if ((cockTotal() > 2))] drench her, [else] drenches her, [/if][/if][/if]the bitch is too tight! Like a natural cock-ring! [if ((balls() >= 2))]Your [balls] are trying but, h[else]H[/if]er spasming [monster vagina] is clamping down so hard on your [$ desc('cock', biggestCockIndex())] that it can't release.

The moment passes and you're left unsatisfied.  This only serves to piss you off as your cum receptacle fails in its one duty. You, however, are undaunted. In fact, you redouble your efforts. If this size queen slut wants to deny you your pay-off while getting off herself, well, you'll just have to cum her into oblivion the next go-round.

For what seems like hours you almost literally screw the brains out of her little green head, working yourself back up to the brink. You consider pulling out this time, but decide against it. At least two loads worth at once; it'll work, and the bitch has it coming.

"*Let's. Try. This. AGAIN!*" you shout, pulling the two of you back into a sitting position and arching both of your backs.

Your [$ desc('cock', biggestCockIndex())] is pressed so firmly against her skin that you can see the cum working its way up and out of your shaft and bloating your goblin toy with only the first shot. [if ((cockTotal() > 2))]Your remaining [cocks] blast geysers into the air, coating you both in your spunk. [/if][if ((cockTotal() == 2))]Your remaining penis blasts geysers into the air, coating you both with spunk. [/if]The same tightness that prevented your cumming the first time now ensures that none of the copious amount of seed you blast into her escapes until you pull out. It's a good thing your corruption was so effective, as she is beginning to look pregnant enough to hold a beach ball.

Finally you blow your last wad into this latest piece of ass, shoving her off of your [$ desc('cock', biggestCockIndex())] and letting her fall to the ground. The impact sends torrents of cum sluicing out of her.

You stand and prepare to leave, looking down at the goblin slut you just finished with.

"*I hope my daughters are a better fuck than their bitch mother,*" you say. "*Tell'em to find me if they want to get split like a log too.*"

She absolutely will.[do fx sexReward("vaginalFluids", "Dick")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.man_rapes_goblin_too_big"
npc: "goblin_scene"
image: "goblin-win-male-corruptedbj"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:856"
todo: 0
---
You whip out your stiffening maleness, revealing its [if ((cockArea(biggestCockIndex()) < 80))]nearly [/if] absurd size to your victim.  The goblin-girl's eyes grow to the size of dinner plates in shock as she takes in the view.   Knowing you'll try regardless of the size-mismatch, she spreads her legs and settles herself more comfortably on the ground.

You [if ((player.cor < 50))]shrug and guess you may as well try since she's ready[else]grin, happy to try and stretch her around yourself[/if].  The [if ((cockType(0) == "HORSE"))]flare[else]head[/if] of your [$ desc('cock', biggestCockIndex())] visibly pulses in excitement as you brush it against her already-slick folds.  She squirms under you, clearly enjoying the feeling of you pushing against her opening.  With painful slowness, you begin pushing forward, feeling her body stretch around your [if ((cockType(0) == "HORSE"))]flare[else]crown[/if], but after a moment or two of progress the tiny passage will stretch no more, and you're sure you can't force any more in without hurting her.

Disgruntled with the tease, you pull out and slide it onto her torso, pinning her underneath your [$ desc('cock', biggestCockIndex())] and smearing her face and body with her juices.  Her tits squish down enough that her erect little purple nipples barely poke out on each side.  The little slut looks relieved and more than a little turned on.  She licks her lips and speaks happily, "*Thanks hun, I think you would have torn me in half!  Don't worry, I'm more than happy to get soaked with your cum,*" as she wraps her arms and legs around you[if (hasKnot(0))] hooking the heels of her feet just behind your knot[/if].

"*She's good at this,*" you muse as she begins grinding underneath you, using her legs to piston her entire body up and down your length, her arms and hands rubbing and caressing you with surprising passion.  The feeling is intense – these goblins know how to please a [if ((gender() == 3))]herm[else]man[/if], that's for sure!  You start dripping with excitement, soaking the goblin's face with an errant drop.  Her smile only broadens when she blinks it away.   A trail of warm wetness licks its way up your tip as the goblin greedily begins to devour your pre, going so far as to lick it from your urethra.  Your [hips] twitch, lifting her off the ground as she clings to your member.

You'd never think such an act would be so enjoyable, but it's just too good.  You lose control, blasting a load of hot seed over the goblin's face.  She sputters and tries to wipe the spunk from her eyes when your next blast hits her square in the forehead, unbalancing the sprightly woman.   She thumps down hard on the ground after losing her grip on your spasming [$ desc('cock', biggestCockIndex())].  You step back, dick bobbling in the air as your orgasm finishes, [if ((cumQ() < 75))]splattering her a few more times with potent seed.  [else][if ((cumQ() < 250))]painting her with a thick layer of seed.  [else]soaking her and leaving her in a thick puddle of seed. [/if][/if]The green slut seems to handle it pretty well, even going so far as to scoop up your spunk and rub it into her cunt as she masturbates.  She licks her lips as she watches you redress, a sultry smile on her cum-painted face, "*You tasted as good as I thought stud!  Maybe shrink that bad-boy down and come visit me for a better visit next time ok?  Hopefully by then all this baby batter I'm cramming into my box will give me a nice belly for you to rub!*"

You shake your head and leave, somewhat drained and relieved by the experience.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_gets_raped_male_fits"
npc: "goblin_scene"
image: "goblin-win-male-getridden"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:891"
todo: 0
---
[if ((cockArea(biggestCockIndex()) > (monster_vaginalCapacity() * 0.8)))]You pick up the defeated goblin, looking her over. She crosses her arms across her chest pitifully and asks, "*What now?*" with her eyes darting down when she thinks you won't notice. A grimace temporarily crossing her face at the size of your [$ desc('cock', biggestCockIndex())]. You get the idea of giving her more cock than she can handle, and lower her down towards your [$ desc('cock', biggestCockIndex())]. The tip slips between her moist and folds, stretching her and taking some of her weight off your arms. She winces slightly, wrapping her legs as far around your [hips] as possible.

You start walking, letting your movements work with gravity, allowing you to penetrate her with little difficulty. Those puffy wet walls clench you tightly as she slides down[if ((cockType(0) == "DEMON"))], rubbing painfully against your demonic nubs[else][if ((cockType(0) == "HORSE"))], feeling painfully tight around you[else][if (hasKnot(0))], stretching painfully around your knot[/if][/if][/if]. With each and every step she slides down further, stretching her to capacity, until she sits almost completely impaled on you, grabbing your [if ((biggestTitSize() >= 1))][allbreasts][else]torso[/if] to help support herself.  A steady pulse of motion massages you in time with the green girl's breathing.  You realize just how much of her body must be devoted to accommodating monstrous members, no wonder goblins are so fragile in a fight!

She pants happily, her tongue rolling free from her mouth as she comments, "*So full. . .*"  Still wincing from the monster inside her, she begins to cheer you on, "*oooh go-ah-faster! I wanna bounce!*"

It's all the encouragement you need, and you break into a run, feeling her lithe form bounce on your [$ desc('cock', biggestCockIndex())], drawing out a cacophony of cries ranging from happy wails and moans to slight yelps of pain.[else]You pick up the defeated goblin, looking her over.  She crosses her arms across her chest pitifully and asks, "*What now?*" with her eyes darting down when she thinks you won't notice.  You muse to yourself 'great minds think alike' and lower her down towards your [$ desc('cock', biggestCockIndex())].  The tip slips between her moist and parted folds, brushing against her entrance and taking some of her weight for you.  She goes cross-eyed and smiles happily, wrapping her legs as far around your [hips] as possible.

You start walking, letting the movements work with gravity to allow you to effortlessly penetrate her.  Those puffy wet walls clench you tightly as she slides down[if ((cockType(0) == "DEMON"))], rubbing perfectly against your demonic nubs[else][if ((cockType(0) == "HORSE"))], feeling absolutely perfect around you[else][if (hasKnot(0))], stretching tightly around your knot[/if][/if][/if].  With each and every step you take, she slides down further, until she sits fully impaled on you, grabbing your [if ((biggestTitSize() >= 1))][allbreasts][else]torso[/if] to help support herself.   A steady pulse of motion massages you in time with the green girl's breathing, making you realize just how much of her body must be devoted to accommodating monstrous members.

She pants happily, her tongue rolling free from her mouth as she cheers you on, "*oooh go-ah-faster!  I wanna bounce!*"

It's all the encouragement you need, and you break into a run, feeling her lithe form bounce on your [$ desc('cock', biggestCockIndex())], drawing out a cacophony of happy wails and moans.[/if]  Her tiny fists dig into your [if ((biggestTitSize() >= 1))]tits[else]skin[/if] as she hangs on, clenching and smashing her ample tits against you.  You run hard, feeling her bounce and wriggle as her cunt and rapid breathing begin squeezing and milking you like never before.  You're sure if you could feel like this every time you took a jog, you'd be in great shape.

"*Ooh fuck stud, bounce me! Yeah just like that,*" she moans, "*Are you gonna cum? Omigod please cum, I need you to fill me like this!*"

The familiar tightness of a coming orgasm grows in your groin, tightening as you near release.  You pick the pace, full out sprinting, letting the girl bounce and jiggle as she clings to you, supported entirely by your [$ desc('cock', biggestCockIndex())].  [if (hasBalls())]Your [balls] tighten, releasing the seed of your orgasm.  [/if]The howl of a powerful orgasm fills your ears as your cumming sets off the little green cock-sleeve.  One of her hands lets go, and starts rubbing her belly while she kisses and licks your belly-button.[if ((cumQ() >= 250))]  Your enhanced body easily stuffs her full of cream, pudging her belly out slightly and dripping down your [if (hasBalls())][balls][else]legs[/if].[/if][if ((cumQ() >= 500))]  The orgasm is so potent that by the time you wind down, she looks heavily pregnant and your cum squirts out of any gap it can find between her walls and your [$ desc('cock', biggestCockIndex())].[/if]

You pant and stop, pulling the stuffed goblin off you and setting her on the ground, smiling in satisfaction as your cum [if ((cumQ() >= 250))]pours out in a river[else]leaks[/if] from her now-gaping twat.  She rubs her belly and blows you a kiss, still trying to catch her breath.  You smirk and begin redressing.  Once finished, you start walking away, but she calls out one last time to you, "*Ummm I hope you don't mind if I find you again.  I need more of your baby batter so I can give you lots of beautiful sluts to fuck!*"

[if ((player.cor > 50))]Chuckling[else]Shuddering[/if], you make your way back to camp, satisfied.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_condomed"
npc: "goblin_scene"
image: "goblin-win-male-goblincondomed"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:953"
todo: 1
---
Defeated, the goblin girl's knees give out and she sinks backward, lying on her back with her emerald ankles suspended above her head. "Use me," she begs, "humiliate, degrade, and debase me! Just, whatever you do, fill me!" As you strip off your [armor], she spreads her legs as wide as she can, the wanton girl presenting her drooling pussy to you, puffy green lips already dripping with beads of anxious sweat and eager lubrication. She wiggles in the dirt, gripping her plump rear with both hands and lifting her ass into the air for you, hopefully. You can practically feel the heat pouring off the small slut's cum-hungry cunt, her breeding-fever leaving her eyes glassy and unfocused. Standing over her, it's clear that the only things she's even aware of are the pulsing pussy between her legs and your burgeoning erection.

Impatiently, she thrusts her legs out and hooks her toes around your lower body, trying to pull you closer while still keeping her needy hole accessible. Her olive feet clench around your flesh, her soles firm and muscular on your [$ todo("player.skinFurScales()")] as she slides up and down the outsides of your [hips]. Dragging her heels across your thighs, the goblin pushes her feet together on either side of your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], the balls of her jade skin pressing against [if (hasBalls())]your throbbing sack[else]the base of your shaft[/if] while her digits curl around your member like thick fingers. Stroking you slowly at first, the lime-hued girl picks up her tempo and alternates to the soft embrace of the silken skin between her instep and her calf, using the firmness of her ankles to massage your dick to full-mast. Quivering between her feet, blobs of pre-cum begin to leak from your tip, nearly transparent globules rolling down your glans. The goblin uses her big toes to gather up the warm fluid reverently, letting it flow between each digit gleefully before spreading it back onto your shaft with firm caresses, kneading the seedless ejaculate into your flesh like oil, her feet glistening like sea-green beryl with your fluid.

By now, a widening lake of over-stimulated honey has pooled under the lascivious girl. Moaning lewdly, her fingers still digging into her ass cheeks, you realize the goblin is cumming just from giving you a footjob. She needs your dick so badly that it's almost pathetic and a wicked idea crosses your mind.  Taking hold of her pre-cum slick feet, you run your fingers along her ejaculate-softened skin, tickling and rubbing her soles until the girl squeals in ecstasy, clenching her eyes shut as her panting desire becomes too much for her to keep her hands away from her cunt any longer. With a warm splash of overflowing honey, she digs the fingers of her right hand into her verdant slit, her left hand rubbing her jade clit in widening circles so quickly the vibrations jiggle her butt in the mud she's made of the forest floor. While she's distracted, [if ((0 == 0))]you work your spinnerets, the delicate organ weaving a long, thin sheath of finely meshed spider silk, taking care to leave the sticky strands between the inert layers of the flexible condom. Sliding it over your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], you marvel at how light it is! You can even feel the wind's breeze through the silken covering.[else][do fx destroyItems("CONDOM", 1)]you tear open the packet and slide the latex condom over your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], marveling at how transparent and shiny it is. You don't think the goblin will be able to notice that until it's too late![/if] Time to give the goblin what she asked for, if not what she wanted.

Still holding her wriggling feet, you bend down and pull her legs apart as far as you can, muscles stretching almost wider and wider as her inner thighs clench against the tugging. The added pressure along with her own frantic jilling crests the girl into another orgasm, this time her gushing lube squirting upwards in crystal streams of depraved lust that patter against your abdomen warmly. Her arms fall at her sides, palms up and fingers twitching, clearing the path for your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] to the quivering green pussy she has so kindly prepared for you. Pushing against her engorged lips, you find she's so wet that you practically slip right in, her climax-racked muscles spasming irregularly as you fill her with your stiff manhood. "Oh yesss, you finally found your cock" she pants, drool bubbling in her mouth. "Pump me like you hate me, you fucker" she demands and you haul her upward by the ankles, pulling her further onto your pulsing dick, her dribbling cunny sucking at your shaft as her deep green inner folds part before your thrusting length. "I'm not a glass doll, you pussy, just fucking jam it in!" she screams, fingers clawing at the ground as she bucks upward to get more of you inside her.

The mouthy bitch apparently forgot who lost the fight, it seems, so you decide to remind her. Using her legs like a lever, you twist her around on your dick, spinning her 180 degrees, leaving her lying on her tits, her ass jutting up as you slam your cock the rest of the way into the olive-skinned nympho. She grunts and starts to say something else, but you push forward and grind her face into the mud before she can get it out, her mouth filling with her own lubrication-soaked dirt with an ecstatic gurgle. Her legs fight against your grip, jerking this way and that, her slick feet nearly slipping out of your hands. You grit your teeth and begin screwing her slavering twat as hard as you can, eager to tame the thrashing cunt of a girl. Slamming her sweat-soaked thighs against your [hips], your thrusts become almost savage, bringing a deep flush to her backside as you slap her snatch against your groin, the secret condom working perfectly, as thin as skin on your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))].

As you feel the tickling heat of your orgasm worming its way into your veins, you lean down, putting your weight into every uterus-filling movement while the goblin sputters and screeches her approval, toes curling in your hands. You release her legs to grab the goblin slut's thin waist with both hands and slam against her jutting ass one last time before liquid heat pours from your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] in thick streams of potent seed. At the cresting grunt, she wraps her legs around your [butt], locking her ankles and using her sore legs to pull your gushing prick as deeply into her fertile loins as possible and keep you there. Rocking against her, you rub her head and breasts through the mud one last time as your loads fill her tummy with the ejaculate she so craved, her narrow belly bulging at the weight of your jizz. You take a moment longer to enjoy the clenching, pulsing depths of the cum dumpster before sliding out an inch and taking hold of the [if ((0 == 0))]loose strand you left in your secret cock-shawl. Pulling carefully, you unravel the delicate outer layer, leaving only the sticky strands covering the inner, juice-filled sheath. With a short bark of laughter, you pull out of the whorish girl, the spider silk condom sealing as your tip slides out. [else]rim of your latex cock-sheath. Pulling carefully, you slowly remove your used condom and tie the open end shut. You look at it and you can see your cum inside the condom. [/if]Then, wresting her feet apart, you unceremoniously dump her to the ground.

Squirming right-side up, covered in sweat and mud, the emerald girl's face screws into an expression of confusion as she pokes at the bulge of her abdomen. "What... that doesn't feel right," she mumbles, pushing at her skin with both hands. Checking her cunny with a long, middle finger, she pulls it out clean, devoid of the ivory cream she expected. "The fuck? A condom?" she screeches. "You bastard!" Pushing at her belly with increasingly frantic motions, her mouth gapes when the seed-loaded balloon bounces right back, still intact. "Why won't it burst?" she demands. [if ((0 == 0))]You politely inform her that spider silk is terribly strong and oh so sticky. Reaching her fingers into her slit, she tries to pull it out and gasps at the feeling of her inner walls being pulled by the clinging webbing. Despite her best effort, the silk bubble stays right where you left it, snugly glued in place by your binding webbing. You laugh and wish her luck trying to get it out as you gather your clothes and walk away. So full of cum and yet unable to get any of it into her womb, the goblin girl moans helplessly, fingering herself in desperation, as if her orgasm could dislodge the treasure you've left inside of her.[else]You politely inform her that latex is strong and effective at preventing pregnancy. You laugh and wish her luck trying to get it out as you gather your clothes and walk away. So full of cum and yet unable to get any of it into her womb, the goblin girl moans helplessly, fingering herself in desperation, as if her orgasm could dislodge the treasure you've left inside her.[/if][do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gats_goblin_boners"
npc: "goblin_scene"
image: "goblin-win-male-goblinboners"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:996"
todo: 0
---
The goblin lies strewn across the ground upon her stomach, exhausted from the battle. Her plump legs are unintentionally spread open while her ass pokes up into the air, giving you a clear view of her wet pussy as she tries to get herself off.  It seems as if the green-skinned slut has already forgotten about you - too many fruitless encounters might've caused her to give up hope on finding a virile specimen to pump her full of cum.

Luckily for her, you have every intention of changing that.

You begin to fondle your cock[if ((cockTotal() > 1))]s[/if] as you walk towards the unsuspecting goblin girl, taking in the sight of her perfectly round cheeks as they jiggle against her hurried movements, her soft thighs clenched against the eager hand between them.  Bending down, you quickly grab the goblin's ample hips, causing the girl to squeak in surprise as she turns around to catch the sight of your erect length[if ((cockTotal() > 1))]s[/if].

"*W-woah!  Hey stud, whaddya think you're doing back there?*" she yelps, more surprised than scared at your sudden appearance.  Instead of answering, you decide to grab your cock[if ((cockTotal() > 1))]s[/if] and slap [if ((cockTotal() == 1))]it[else]them[/if] against the bare flesh of her ass, whilst your victim anxiously awaits your next move.  You take your time massaging the goblin's slutty ass with your bare hands before sliding your [$ desc('cock', smallestCockIndex())] in between her soft cheeks.  Your horny victim appears impatient, attempting to grind against you as she spreads her moist lips open, enthusiastic that she's found someone willing to mate with her.  You slap her ass firmly as you quicken your thrusting - seconds before finally plunging [if ((cockTotal() == 1))]your dick inside the panting whore, pushing her forwards violently as you enter her tight snatch[else][if ((cockTotal() == 2))]both of your dicks inside the panting whore, pushing her forwards violently as you enter her tight snatch and asshole[else]two of your dicks inside the panting whore, pushing her forwards violently as you enter her tight snatch and asshole - your other cock[if ((cockTotal() >= 4))]s[/if] remaining sandwiched in between her asscheeks[/if][/if].

You roughly pound against the goblin girl, maintaining a firm grip on her hips while she squeals with delight.  The sound of your groin slapping against her echoes throughout the area, followed by your grunting and the goblin's moans of ecstasy.  Your victim struggles to lift herself up by her arms, only to collapse back down from the feeling of you invading her insides.

Eventually you begin to feel yourself coming to a climax, your movements getting faster and faster as you build up to your release.  The goblin below you has already lost herself to the pleasure of your [$ desc('cock', smallestCockIndex())], her eyes rolled upwards and her tongue drooling out of her mouth while her slutty face rubs against the ground you're currently pounding her on.  With a final thrust, your hips lurch forward as you paint her insides with your thick spunk, relishing in the feeling of your ejaculate filling her up to the brim and plugging her entrance[if ((cockTotal() == 2))]s[/if].  You slowly release yourself from her tight body, finishing off by covering her curved back and pert rump with the rest of your seed.

You pick yourself back up, jerking yourself slowly as cum dribbles from your [$ desc('cock', smallestCockIndex())] onto the collapsed body of the goblin.  It'll be awhile before she comes back to consciousness, but you're certain she'll have a better appreciation for sex when she does.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.lay_some_drider_eggs_in_gobbo_twat"
npc: "goblin_scene"
image: "goblin-win-drider-egged"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:1037"
todo: 0
---
The pitiful struggling of the little green-skinned creature as she tries to scramble away from you gives you a rather generous view of her drooling box.  While you feel yourself [if (hasCock())]harden[else][if (hasVagina())]moisten[else]twitch[/if][/if] slightly,  you can't help but register the growing weight of your spider half.  Looking down at the goblin again, you decide that maybe you can both get something... *similar* to what you want.

You quickly undress and skitter over to the sniffling slut, reaching down to pull her up and turning her to face you as you do.  Looping one arm under her armpits, you prod at her soft stomach with your free hand, inquiring about the state of her children.[if ((player.femininity > 50))]

"*W-what?  You- I haven't got any, you stupid bitch!  This your idea of fun, jackass?  Kicking people when they're down?!*"[else]

"*W-what?  You- I haven't got any, you stupid bastard!  This your idea of fun, jackass?  Kicking people when they're down?!*"[/if]  She lashes out with her feet, but there's no strength behind it, and her pout deepens as tears begin to gather at the corners of her eyes.

"*Lemme go, lemme go!*"  She squirms around, and you slip your other hand under her arm to help restrain her.  You hold her out further from you as you begin to curl your spider abdomen underneath yourself.  Already, you can see your egg-chute poking free of your carapace, twitching in time with your heartbeat, drooling green lube all over your undercarriage.

Your goblin plaything has fallen silent, staring at the thickening rod between your many legs.

"*What?  What is that?  What's it for?*"  Her nervous tone does nothing to conceal the interest sliding down her thighs.  You pull her closer, holding her just above your ovipositor, and kiss her on her forehead, promising her all the children she could ever dream of.  Her conflicted smile and heavy panting makes your heart beat just a little faster, and any reply is cut off as you impale the purpled-haired woman on your slippery shaft.

Stifled gasps and grunts escape her lips as you work her up and down like a living sex toy, stuffing as much of yourself into as you can.  A deep blush spreads across your goblin whore's face; one of her hands twists and pulls at her nipple as she bites down on her lip while her free hand massages excitedly at the bulge you make with every thrust.  Your carapace is slick with a mixture of her juices and the slow leak of your arachnid egg lube.

You finally bottom out, working the green cum-sleeve all the way down as you feel your thickness brush against her cervix.  You slide your hands out from under her arms and reposition them on her shoulders, pinning her in place for what's about to come.  Her stomach pushes out slightly when the first wave of lube forces its way inside her and she gasps in bliss, rubbing her hands across her 'pregnancy'.  Your own smile grows wider as you feel your bottom half clench and shiver, as the first of many eggs forces its way up your ovipositor.

You feel its slow path up into the goblin, your egg-tube flaring out around it, until it stops just short of her womb's entrance.  She looks up from her stomach, her wide-eyed stare meeting yours for only a second before a powerful spasm forces the egg past her clenched cervix.  The miniature whore convulses, her eyes rolling back, tongue lolling as she cums hard, a torrent of girlcum spraying across your chitin.[if (hasCock())]  Your own orgasm is just as strong, [eachCock] spraying powerfully across your torso[if (hasVagina())]and y[/if][else][if (hasVagina())]  Y[/if][/if][if (hasVagina())]our [vagina] clenching in time with hers as your copious fluids drench your spider half.[/if]

Then the next egg rolls forward, and the next, and the next...

You keep her pinned against your body as you fill her up, one orb at a time, each sphere bloating her stretched stomach a little further, until she's so full you can feel your eggs through the taut skin of her belly.  The goblin is nearly unconscious, insensibly gurgling as the pleasure of her instant pregnancy numbs her mind.  You pull her off with a loud wet plop, her twitching snatch leaking an unending stream of her own clear fluids as well as a sticky string of your green egg-mucus.

Laying her down in the shade, you put your clothes back on, glad to be free of the extra weight and ready to continue your adventure.[do fx dumpEggs()][do fx orgasm("Ovi")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.facefuck_piss"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:1083"
todo: 0
---
The goblin, depleted from the fight, drops down to her knees. A sheen of sweat glimmers on her green skin. She's panting rapidly, and each inhale presses the flesh of her breasts tight against the leather straps of her outfit. She turns away from you and lowers her head to the forest floor, presenting herself to you. She waits a moment, her head cocked to the side, with a wide eye cast toward you in surruptitious hope that you'll come to claim your prize. Her thighs quiver as little beads of moisture collect around the outer lips of her well-used pussy.

After a few moments, the goblin grows impatient. She growls and turns toward you. Still weary from the fight, she stumbles a few steps toward you, her eyes locked on the package between your legs. She licks her lips hungrily as she reaches you, catching herself around one of your [legs].

You smirk to yourself and grab the girl by her hair, pulling her to the side by her head. Mumbling feebly in protest, her footing begins to give way as you hold her upright. You loosen the clasp on your [armor] and allow your [cock] to swing free. The goblin's expression brightens and she lets out an intemperate moan as she begins to paw down your thighs, as if to encourage you to drop her into the mud and slake her thirst for your seed.
The urge to fuck the little goblin grows within you, but a lecherous grin crosses your face; she won't be getting what she wants right away.

Your right hand still grasps the girl's short purple hair. You give it a forceful tug and bring her face to meet your half-erect [cock]. She takes the hint and goes to work with her hands, working her palms up and down your shaft. A bead of precum forms at the tip of your cock, which she greedily laps up with an outstretched tongue. She runs her slavering mouth over your dick, and little rivulets of her spit send a tingling sensation as they travel toward your [balls]. Her hands slow down as her head begins to bob rhythmically down your manhood, the tip moving further down the bitch's throat with each repetition. Fully erect now, you place your hands over each of her pointed ears and begin to rock your hips, increasing the pace of the face-fucking: before long, she's taking the full length of your [cock], her lips brushing against your pelvis.

Spittle runs down your ballsack and collects on the goblin's chin as she sputters for breath at every opportunity. Your heart rate, still heightened from the battle, quickens as the lust builds in you, and your [skinfurscales] shines in the light as you pound your cock down the green slut's throat. You feel contractions on the head of your member as the goblin's attempts to breathe and cough contort her neck muscles around you.[if ((player.tallness >= 80))] Attempting to keep the voracious pace of your thrusting, you readjust your footing. In doing so, you raise up the goblin girl until her feet are off the ground entirely, her bodly limply swinging back and forth in the air by your knees as she half-consciously receives your abuse.[/if]

Soon, you reach your peak and your balls begin to tighten. You let out a low groan as thick cum spurts from your shaft and down the goblin girl's throat. Your grip loosens from the goblin's head, and she slips about two-thirds of your length from her insides, but greedily swallows each spurt of seed. As your orgasm subsides, you feel her tongue lazily swirl around your tip as your shaft begins to relax.

Your sexual urge dims down, but you feel another urge as your bladder presses against your pelvis. A wicked grin crosses your face once more, and you place your hands around her head again, forcing your cock down the goblin's well-fucked throat once more. You feel a hum as she protests, her hands pressing weakly against your thighs in an attempt to push you back. The opposition slows as you begin to relieve yourself, warm urine flowing from your [cock] and into the goblin. Once again you feel her throat muscles contract as she attempts to swallow your piss. She sputters, and a few spurts of the salty liquid leak from around her lips and nose, spattering your legs and her face with piss. The stimulation to your still-sensitive cock overwhelms you and your knees begin to shake.
As the last of your bladder empties into the green cock-sleeve, you collapse back into a patch of lush grass, pulling the goblin girl down with you. Your hands fall to your sides and the goblin's lips pop free of your dick. Unconscious from the rough treatment, her mouth hangs open as a crude mixture of cum, piss and spit flows out and clings to a patch of grasses.

You catch your breath for a bit. Feeling utterly satisfied and relieved, you gather your equipment and redress. As you move to leave, you see the goblin girl's tongue lewdly lapping at a few of the blades of grass.[do fx sexReward("saliva", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.mindbreak_goblin"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:1101"
todo: 5
---
[if (flag.SILLY_MODE_ENABLE_FLAG)]**ASSUMING DIRECT CONTROL**

[/if]You muse about what you will do to the annoying little wretch when you remember your sister Kaerb-Dnim's wishes and grin. You approach the defeated slut, your mind already going wild with excitement as you grab her and proceed to fuck her in a way she would have never predicted. You insert your tentacles and prod for the part of her brain which processes reasoning. The sensation of fucking her mind is very pleasurable to you. Your tentacles tingle as you grope and violate the goblin. You cum from the constant assault of stimuli passing through your brain, your snatch producing light green fluid as you ride this cerebral orgasm. However, you have better things to do than just enjoy yourself.

"*Ah what are you ding-dong! Stop soaping my carrot spider soup augh...uuuh..ahh…*"

You give an amused smile. This is just like you when Kaerb-Dnim was helping you to become perfect. The goblin cums several times as you toy with the nerves which process pleasure and pain, sending shocks through her small body as it is wracked with several consecutive orgasms. Her mouth drooling with the tell-tale sign of complete mental breakdown only serves to put you even more in the mood. You're going to make the girl live in a state of constant dependence on your tentacles, producing in her the latent desire to abandon herself to every man and woman she encounters until she is a proper slut. Then… maybe you will consider rewarding her. The goblin babbles incoherently and laughs as her cunt constantly drips with fluid. You insert your finger in and playfully pinch her clitoris watching in amazement as the ground is instantly drenched with the girl cum of the broken girl. Satisfied with what you saw, you lock an image of Kaerb-Dnim's cave within her mind and let her go, knowing full well she will head there at the first opportunity.[if ((todo("Mindbreaker.MindBreakerConvert") >= todo("Mindbreaker.MindBreakerConvertGoal")))]

As you finish converting this new recruit to the sisterhood you are suddenly rocked to the core by a spike of pleasure, your mind expanding with new psychic powers. Your body convulses, spontaneously splashing the ground beneath you green with eldritch slime. Fully overcome by desire you order your newest disciple to kneel in front of you as you begin to fiercely masturbate, cumming over and over again and covering the convert with so much fluid one might mistake them for a slime monster. All the while, your newest disciple smiles in awe and pleasure. You baptise your newest adept with your blighted juices, their eyes rolling back in ecstasy. The psychic feedback overwhelms it's addled brain, and they convulse, spraying the floor with their love-juices. In need of more you firmly shove your[if (hasCock())] cock[/if][if (hasVagina())] cunt[/if] into the adept mouth, letting your new pet do wonders with its tongue and flooding its throat with green sludge.

Only as you reach your tenth orgasm do you relent, ordering your dazed toy to head to the cave where Kaerb Dnim will provide it with further training. 

Your overloaded brain seems to have changed, improved as your thoughts are now more lewd, more obscene, more perfect. You are getting closer to the truth. [if (!(perk.MindbreakerBrain1toX))]**You acquired the Perk Mindbreaker Brain**.[do fx createPerk("MindbreakerBrain1toX", 1, 0, 0, 0)][else]**Your psionic powers have expanded!**.[do fx setPerkValue("MindbreakerBrain1toX", 1, (perkv('MindbreakerBrain1toX', 1) + 1))][/if]

Thoroughly satisfied by this new change you head back to camp.[else]

You drop the unconscious goblin on the ground heading back to your camp, still giggling at your new acquisition.[/if][do fx sexReward("no")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.kill_goblin"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:1127"
todo: 0
---
[do flag GOBLINS_KILLED += 1]You slowly stalk towards your defeated foe. The goblin looks at you, lust filling her eyes as she believes you're going to use her. That lust quickly changes to fear as you pull a small knife out of its holster, the blade gleaming dangerously.

The goblin tries to run, but in her tired state, only manages to stumble around as you draw closer. You grab her by the hair and hoist her up, placing the sharp edge of the knife against her ear. The goblin wails in pain as you cut her ear off, blood spurting out as you quickly slit her throat to put the thing out of its misery. [if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if][do fx takeItem("GOBOEAR")]

<<<SCENE>>>
---
id: "goblin_scene.goo_in"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:1140"
todo: 0
---
You consider the goblin on the ground, her eyes staring up at you waiting for what you are going to do with her. Leather straps torn and revealing the curves of her body to the world, visible moisture permeates the delta of her thighs. This little slut was turned on by getting beaten! 

Sliding over the ground you inspect the little harlot, tossing her weapons and alchemical concoctions so she is fully displayed for you. A ripple in your form draws the goblins eyes, growing wider as you produce a large dick from your slimy surface. Her pink tongue dragging over those plush soft cock-pillowy lips. Sliding the length over her body as you lean forward to press your lips to her with a hunger. Tingling suddenly you pull away, a coy grin plastered on the gobbos sluts face as she looks up at you.

“*I don’t expect to get knocked up by you but I want to be fucked stupid!*” She declares as the trail connecting your lips shines the same color as her lipstick. The tingling of your lips travels down to your core causing your entire body to throb and shake nearly losing cohesion, the source all known to you as she had just drugged you with her lips!

The pulsing in your core surges into your self-made goo dick, pushing over your stomach and into her cleavage, forcing through the goblins mouth to fill her throat. A yelp from her quickly silences as her tight mouth and throat fill to the brim with you. The flexing of her mons and the arching of her back are all the tells you need that she wants it. As if drugging you wasn’t enough of a tell, her thick thighs part to reveal that drenched, emerald pussy, just aching to be fucked.

Catching you briefly by surprise her legs splay out completely and wrap around to try and pull you over her. An annoyed grunt from her as her legs sink through your slime body causing a shudder to rip through you. Your eyes narrowed into slits as you glare down at her. She wasn’t going to control this so before her legs fully pass through you, you trapped them within your body. Your [skin color] rippling once more as you impale the goblin on a second goo cock. Molding it perfectly to the shape that gets the most ecstatic reaction. Her body goes rigid for a second before arching painfully and clenching down nearly enough to crush you. If you weren't a slime it might have been painful.

The goblins eyes are rolled back long before you started to fuck her, pumping into both her mouth and pussy with reckless abandon. Climax after climax takes the goblin as she tries to draw you in deeper. At one point you even started making your molecules inside the dick trapped in her pussy to vibrate and heat up her womb causing her to squirt like a fire hose splattering the ground with femcum, her mind now most likely broken by all the pleasure you just forced through her mind.

Goo dicks now pump roughly into her as your own climax finally hits, her legs finally released from your waist, you lose your cohesion. Drawing out of her, your chest heaving and panting trying to catch your breath. The small green woman now completely passed out and unmoving. You think she will wake up before someone comes along to use her again.

Collecting your belongings before taking a few gems from her, you move along back to camp, feeling rather sated even if somewhat tingly from the drugs.
[do fx sexReward("vaginalFluids", "Default")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_special_beat_ya_up__dick_fit_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:176"
todo: 0
---
You tear through your [armor] in a rush, anything to release [eachCock] from its hellish confinement.  You’re so aroused, so horny.  Any passing thoughts of modesty are immediately discarded and forgotten, washed away under the wave of your all-consuming lust as your fingers slide home around [oneCock] and begin to play with the turgid tool.  You immediately buck from the sensation of incredible, pent-up need, nearly cumming on the spot.  Looking up, you meet the emerald-skinned woman’s eyes pleadingly.

The goblin [$ fn("goblin_scene.goblinClass")] watches impassively for a moment, but as your need intensifies, her attitude softens while your member hardens.  "*Oh, I think I’m gonna regret this, but [if ((cockTotal() == 1))]that thing[else]those things[/if] look mighty tasty.  You don’t mind if I sample just a little bit of your seed do you?*"  The sapphire-maned beauty kneels down next to you and lets her tiny, delicate digits dance across the underside of [oneCock], drawing a lurid moan from your lips as she wonders out loud, “I don’t hear a no, [if (gender() != 2)]stud[else]sexy[/if].  That’s good... I’m just going to take a little bit of cum... just a few squirts.  Surely a [if ((player.tallness >= 60))]big, [/if][if (gender() != 2)]strapping young man[else]sexy breeder[/if] will have enough jizz to pay for [if (gender() != 2)]his[else]her[/if] trespass?</i>"  Those delightful, dancing fingers pirouette down to your [if (hasBalls())][sack], giving it a gentle caress before vanishing.[else][if (hasVagina())][vag], the tips giving your soaked mound only the barest ghost of a touch.[else]taint, the tips giving your sensitive skin only the barest ghost of a touch.[/if][/if]

She explains, "*I won’t help with that until you give me an answer.  Be honest with yourself - you don’t care about other girls at all.  You just came up here to fuck a goblin [$ fn("goblin_scene.goblinClass")].  Am I right?*"

You try to answer ‘no’, but it trails off into a weak, [if ((player.femininity < 40))]almost [/if]girlish moan.  The need thrumming through [eachCock] is telling you - no, demanding - that you do what she says and fuck her.  Like a beast in rut, you groan.  You look the short-but-stacked aggressor in her big, liquid blue eyes and make a decision entirely rationalized by your aching, drug-fueled needs.  Still pumping your shaft like a man possessed, you whimper, "*Yes... I... I came to have sex with you.*"

Veridian skin caresses you just above[if (hasSheath())] the sheath[else]your base[/if]for a brief moment but vanishes before you can gain any satisfaction from the act.  "*I’m sorry, that was too slow,*" the diminutive [if ((fn("goblin_scene.goblinClass") != "shaman"))]fighter[else]spellcaster[/if] teases, a moment before she [$ fn("goblin_scene.goblinClass", "slams a pair of needles into your [legs]", "casts another Arouse spell towards your nether regions", "slams another Lust Draft into your mouth and forcibly making you swallow the sweet-tasting liquid")].  [EachCock] rises and immediately spurts a trickle of white pre-cum, unable to resist the potent [$ fn("goblin_scene.goblinClass", "chemical concoction flooding your bloodstream", "potent spell muddling your mind", "chemical concoction flooding your bloodstream", "potent spell muddling your mind")], so perfectly tailored to inflame your passions past the point of reason.  You fail to notice the removal of the spent plungers, but you sure as hell notice the return of the lithe green woman’s probing caresses.  She whispers, "*Now tell me how other girls don’t matter.  This was all just a ruse to get you some green love, wasn’t it?*"

Your response is as immediate as it is enthusiastic.  You tell her exactly what she wants and then some more, panting and moaning as the [$ fn("goblin_scene.goblinClass")]’s nimble fingers tickle every throbbing-hard inch of your over-filled fuck-tool.  It spews another rope of pre so thick and white it may as well be the real deal as you finish, begging, "*Yes, I came here for your delicious, juicy cunny.  Please, fuck my cock.  I need it so bad!  I’ll do anything!*"

"*Awww, you’re squirting for me already.  I just hope there’s enough left to pay your fine.  If not, I can always [$ fn("goblin_scene.goblinClass", "put some succubi\u2019s delight in a few of these needles", "cast more of these arousing spells", "put some succubi\u2019s delight in a few of these potions", "cast more of these arousing spells")],*" muses the emerald slut.  She steps over you, the jiggly, rounded curves of her ass hanging over you for a moment before she drops her musky, squishing box straight down onto your nose and lips.  Droplets of fem-spunk roll down your cheeks as the goblin grinds her swollen mound against you, her fragrant pussy driving your neglected cock[if ((cockTotal() > 1))]s[/if] wild with need.  Thankfully, as soon as you submit to her puffy mound and give it a lick, a pair of soft, wrinkled feet wrap around your [$ desc('cock', smallestCockIndex())], drawing out a thick flood of your pre-cum.

Toes smear your precum around your [cockhead] before the warm soles drag them down the [$ round(cockLength(smallestCockIndex()))] inches of your length, basting your [$ desc('cock', smallestCockIndex())] in a mixture of goblin sweat and your personal juices.  You moan in delight, your sounds of rapture muted by the puffy, soaked lips that obscure your mouth, your cock spurting helpless trails of white submissively onto her feet.  Every brush of your lips is rewarded with caresses from the goblin’s tiny toes.  Every lick sends those squeezing, cum-lubed feet sliding up and down.  Every suck on her clit causes her pace to increase.  With encouragement like that, you cannot stop yourself from attending to the goblin’s syrupy box, worshipping her womanhood like a slave before an altar of a glorious god.

The short, stacked woman moves her legs to lay your cock on her left foot while the entirety of her right foot presses down on your [$ desc('cock', smallestCockIndex())]’s underside, squeezing a thick flow of your pent-up jism from the cum-slit at its tip.  Her sole rocks up and down your length, milking dollop after dollop of jizz onto the goblin’s toes.  After a while, she switches her legs to let her now-soaked foot do the rest of the squeezing.  You happily squirt and squirm, dripping like a sieve but not yet achieving true release.  The goblin, having no such problem, cums noisily atop you, numerous times.  Each successive squirt of girl-fluid soaks your face more than the one before, and by the time she’s done, your [hair] is sticky with it, half-buried in a puddle of goblin-lust.  You’re so close.  So very close.  Just a little bit more... a few more strokes.

"*[if (flag.SILLY_MODE_ENABLE_FLAG)]Stop right there, criminal scum.[else]Hold your horses.[/if]*"  The emerald [$ fn("goblin_scene.goblinClass")] glances over her shoulder at you and urges, "*Come on now.  Fill me up.  Let out all that spunk I’ve been making build up [if (hasBalls())]in your balls[else]inside you[/if].  Pay your ‘fine’, and I might let you go.*"[if (hasBalls())]  A hand squeezes your [sack] encouragingly[else]  Hands squeeze your [butt] encouragingly[/if] as the goblin impales herself to the hilt with a sloppy squelch.  You orgasm, cumming hard inside her.  Your back arches, your body clenches, and rope after rope of seed sprays inside the goblin’s baby-hungry womb.  Her pussy seems to drink it down, wicking the jizz away from you just as fast as you can put it out.[if ((cumQ() >= 750))]  Even her near-supernatural fertility can’t keep up with your fantastic virility, and soon the goblin is sporting a small bump on her belly.[if ((cumQ() >= 2000))]  It swells to a rounded, pregnant dome by the time you finish.[/if][/if]  All of your passion spends itself in the glorious climax, leaving you feeling like an empty, wasted husk.

Standing up with your white goo dripping from her nethers, the goblin gives you a wink and disappears around a corner, leaving you alone to slumber.[do fx sexReward("vaginalFluids", "Lips")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_special_beat_ya_up__dick_nofit_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:227"
todo: 0
---
You tear through your [armor] in a rush, anything to release [eachCock] from its hellish confinement.  You’re so aroused, so horny.  Any passing thoughts of modesty are immediately discarded and forgotten, washed away under the wave of your all-consuming lust as your fingers slide home around [oneCock] and begin to play with the turgid tool.  You immediately buck from the sensation of incredible, pent-up need, nearly cumming on the spot.  Looking up, you meet the emerald-skinned woman’s eyes pleadingly.

The [$ fn("goblin_scene.goblinClass")] sighs and grumbles, "*Another one with a fucking tree-trunk for a cock.*"  She begrudgingly slips out of her straps, perky, dark-green nipples popping free from their confinement to jut proudly from her chest.  “The downside of being a goblin,” explains the athletic green-skinned beauty, '*is that around a dick like that... a heaving, pulsating tower of cock-flesh like that... I’ve just gotta TRY it.*"  Now nude, your captor saunters up, wide hips shaking from side to side with every step.  "*Being a size-queen is suffering,*" she finishes with a wry smile.

You watch her tirade with confused indifference, comprehending little beyond the petite slut’s desire to mount your member.  Tracing your hands over the pulsating veins on your [$ desc('cock', biggestCockIndex())], your body continues on autopilot, masturbating hard and fast for the emerald beauty as she climbs atop you.  Her juicy gash spreads over the bulge of your urethra as the goblin sinks down atop you, her legs splaying to the sides obscenely.  She commands, "*Hands off bub.  You lost to a goblin, and that means you get to be a dad, whether you want to or not.*"

The puffy emerald curtains drape your dick in elastic goblin pussy and brush your feverishly pumping fingers away.  Your captor lets a lewd moan slip through her lips as she begins grinding along your mammoth pole, dragging dark-hued genitalia back and forth on your massive dong.  A perky, hard little clit pops out of the top of the goblin’s glittery pussy-folds, visibly twitching in a display of supreme enjoyment.  Driven by your own insatiable desire, you shift under her, trying to slide your [$ desc('cock', biggestCockIndex())] even faster through her pussy.[if ((biggestCockLength() > (player.tallness / 2)))]  Your incredibly long phallus blocks your view of the sultry goblin, and you never see the blow coming.[/if]  A none-too-tender swat connects with your [if (hasBalls())][balls][else]cock[/if] as the goblin grunts, "*Stop squirming!*"

You hesitantly obey, too startled by the sudden pain to risk movement again.  You’ll just have to wait until the short, stacked woman decides she’s had her fun and lets you get off.

"*Oh, you finally figured it out?  You’re just livestock to me - just a cum-nozzle for me to play with until I tire of you and put you up in a pen.  Maybe if your cum is thick enough, I’ll take you back and chain you up with our other animals.  Of course, if I did that you’d have to pump out enough spunk to keep a few dozen matrons pregnant,*" says the viridian tart in between the lurid squelches of her flexible pussy on your dick.  No... if she takes you back, you’ll never get to do what you came here for!  She drags herself forward until she’s [if ((biggestCockLength() < (player.tallness / 2)))]sitting on your face, the [cockhead] of your maleness jutting against her drooling lips.[else]sitting on the ground ‘above’ you, your [cockhead] reaching all the way up to spear her moist box, judging by what you’re feeling anyway.[/if]

Her soft feet clasp your dick from each side, displaying a level of flexibility you would not have expected from the girl.  The supple soles slide and caress your length.  Her toes curl around to stroke the sensitive sides of your urethral bulge.  Even the hard knobs of her heels cradle your [$ desc('cock', biggestCockIndex())] underside as she masturbates you with her feet.

Lubricated as they are by the copious vaginal drippings, the [$ fn("goblin_scene.goblinClass")]'s feet have an easy time bringing you to the very edge of orgasm.  Every squishy, delicate step she takes brings you closer and closer, and soon you are trembling beneath her sweat and fem-spunk lubricated soles.  [if ((cumQ() >= 1000))]You spurt huge dollops of pre-cum into her waiting twat thanks to your prodigious virility, though it is only a hint of things to come.  [else][if ((cumQ() >= 250))]You drool a steady flow of pre-cum into her waiting twat, though it’s only a hint of things to come.  [/if][/if]  "*It won’t be long now.  Yeah, I’m an [$ fn("goblin_scene.goblinClass")], but I take care of myself too.  I keep these puppies nice and moisturized, just in case I need to use them on a freak-cock like yours.*"

You try to grunt in protest, but it’s muffled by your [if ((biggestCockLength() >= (player.tallness / 2)))]pulsating, iron-hard cock[else]captor’s pillowy asscheeks[/if].  The goblin pulls hard with her feet, and her sloppy, stretched cunt just barely slurps in your entire [cockhead].  You shiver in delight from the tight, vise-like grip constricting your maleness, and nearly erupt from sensation when the little green minx manages to pull another inch inside herself.  She trembles and shudders, her feet suddenly going wild along your length.  The goblin’s cushy soles smear along your [$ desc('cock', biggestCockIndex())] with the wild abandon of one lost to pleasure, her juices squirting out from her slit as she climaxes.  The onslaught of touches is too much for your straining member, and with a tight, hot clench, you feel your imminent release has arrived.  A fat bulge appears at the base of your shaft, coupled with an explosion of warm pleasure from within you.  It travels from your base all the way towards the tip, before disappearing into the goblin with a cunt-stretching squirt.  She moans out loud, clearly enjoying the sensation of being stuffed with cream, and the two of you sigh together while your dick finishes pumping [if ((cumQ() <= 10))]dribbles[else][if ((cumQ() <= 100))]squirts[else][if ((cumQ() <= 250))]thick wads[else][if ((cumQ() <= 1750))]waves of gooey spooge[else]rivers of cum[/if][/if][/if][/if] into the goblin’s box.[if ((cumQ() >= 2500))] Her belly rounds up nicely under your voluminous attentions.[/if]

The green girl gives your [$ desc('cock', biggestCockIndex())] a few last affectionate squeezes before she disentangles herself from you.  You slump down, still feeling a little turned on, and return to masturbating.  The goblin laughs, "*A few more performances like that and I just might have to keep you.*"  You play with yourself until you fall asleep, and even then, you dream of the feel of that silken pussy back on top of your dick.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.gobbo_special_beat_ya_up__vag_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:270"
todo: 0
---
Defeated by your own needs, your fingers dart to your [armor], rapidly disassembling it in your hurry to expose your aching, tender puss to the goblin’s eyes.  The [$ fn("goblin_scene.goblinClass")] watches you with an unimpressed, bemused expression, though she remains rooted in place, her gaze locked onto you as you succumb to your lusts.  Knowing that you have an audience, you twist and contort your body to present your [chest] and [vagina] to the petite greenskin.  Glistening moisture forms on your exposed nether-lips, tempting you to slide your fingers into their slick warmth.  As if you could resist.

You begin masturbating, violently and unabashedly ravishing your form, forgetting entirely about the one who put you in such a state.  Parting your slippery flesh with questing digits, you lose yourself to the pleasant, warm explosions firing through your nerves with every caress of your honeypot.  At the same time, the fingers on your free hand [if (hasFuckableNipples())]piston in and out of your [nipple], masturbating it just as hard as the real thing.[else]squeeze around a taut nipple, twisting and pulling on it unthinkingly.[/if]  Your masturbatory reverie is interrupted sudden impacts against both your wrists.

Looking on in confusion, you can only stare as the goblin steps over you, straddling your prone form and easily batting away every attempt you make to touch yourself.  [$ fn("goblin_scene.goblinClass", "She pulls off her belt of needles and casually removes a set of small leather thongs from its inner lining.", "She carefully moves her fur loincloth to expose her cunny.", "She carefully moves her leather straps to expose her cunny, not even bothering to take her armor off.")]  With practiced skill, she binds your hands together with a narrow leather leash.  You don’t resist, expecting the kinky viridian bitch is planning some perverse sex game to get you both off that much harder.  She smirks down and says, "*I don’t see much point in fucking a two-bit twat like yourself, but you got me horny, so by Lethice’s drippy tits, you’re gonna get me off.*"

Before you can mutter a protest, the goblin pivots and drops atop your face, plugging your mouth-hole with her wet gash.  Musky fem-drool slimes over your cheeks, running down to the nape of your neck where it drips on the ground.  The goblin utters a quiet, appreciative moan, rocking her hips ever so slightly to drag the bump of her clitty across your parted lips.  She doesn’t do anything for your needs at all!  You try to protest, but all that gets you is a mouth full of slime, tangy and arousing though it may be.  The [$ fn("goblin_scene.goblinClass", "leather thong", "fur loincloth", "leather thong")] binding your hands goes taut as you try to pull your fingers back into your aching cunt, but in your compromised position, you cannot will up the strength to overpower the tiny, dominating minx.

"*Oh, you wanna cum too?  Then you better lick faster, slut.  You’re not getting anything until you get me off,*" taunts the face-fucking box’s owner.  Determined to convince her to tend to you, you close your mouth and hide away your tongue, bargaining with the only thing you can still control.

An irritated slap cracks against the [skin] of your [chest] with stinging force.  The explosion of pain sends stars through your cunt-clouded vision, but you hold fast, only giving a tiny muffle of discomfort.  Sighing, the goblin fiddles with her bandolier.  You can’t see what she’s doing, but you know she’s up to no good!  There’s a brief sting of pain in your arm, followed by a rush of ecstatic, burning euphoria.  Your [vagina] juices itself, and you moan uncontrollably.  Lust thrums through your veins.  Desire mounts to new levels.  You can’t resist this... not anymore.  You open wide and start to lick, assaulting the lush green pussy with your tongue, anything to get her off and bring you the relief you ACHE for.

There’s a momentary pain in your other arm, followed by a wave of vertigo.  In its wake, your arousal seems to double, climbing so high that your previous levels of sexual need seem insignificant by comparison.  Your [hips] lift from the ground of their own accord, the electric sensation of every air current over your engorged mons too delicious to resist.  The goblin, clearly enjoying your efforts, comments, "*Oh my, are you fucking the air?  Are you seriously getting off on feeling the breeze on your bare, exposed cunt?  And you’re so wet down there!  Honey, I’m a fucking goblin, but you’d put me to shame right now.*"

You suck on her clit to shut her up while sliding your [butt] on the ground.  Every hump, every movement, and every pointless undulation against your phantasmal lover seems more fevered and desperate than the last.  Already, the dirt beneath you has turned into fragrant, soupy mud.  Your ass is painted brown with it, and the wet squishes it makes as you drag your bottom through the mud-puddle only serve to arouse you and your captor further.  She moans, "*Want some more?  Mmm... I don’t think you’ll be able to get off like you are now.*"

Panting into the goblin’s green, leaky cunt, you can’t do anything to answer except to hum against her lips and trace your tongue in circles over her clit.  You’re so turned on that you feel like your sense your orgasm, lurking over a hill that you can’t quite mount.  Your desperate, obscene motions bring you pleasure, but it just isn’t enough, even with the flood of accursed goblin drugs flooding your system.

A pinprick on your tender, engorged nipple is the only warning you have before another wave of narcotic aphrodisiacs assault your system.  Your muscles locks as your pussy seems to come alive, practically fountaining fem-slime.  The puddle beneath you is up your shoulders, but you’re too lost in fantasies of sex and the tasty cunt atop your face to care.  The goblin’s thick, well-rounded thighs squeeze on your head as she begins panting, "*Fuck yes, lick it there you hungry slut, lick my birth-hole you insignificant tongue-slut.  I ought to bring you inside our city.  I’m sure we could put you in a stall, maybe lock everything but your mouth behind a wall and make you chain-lick dozens of pregnant green cunnies until you’re living on nothing but sticky-sweet girl-cum.*"

Your eyes roll back, not that they had anything to look at besides curvy veridian buttocks, and your tongue goes absolutely nuts, whipping back and forth through the curtains of slime that drool down into your open, moaning maw.  The goblin grinds atop you, moaning loudly as she reaches her own peak, barely caring about your pleasure.  Thankfully, with the latest injection, your [vagina] has grown so sensitive that every whisper of air over your red, swollen folds feels like an individual tongue.  You squirm, complete, irressistable need controlling your body from the waist down.  The torrent of lady-jizz that suddenly fills your mouth startles you for a moment, and then you too are cumming, your [vagina] climaxing from nothing more than faint air currents.

Passing out in a puddle of mixed juices, you barely notice the goblin’s departure.[do fx sexReward("vaginalFluids", "Lips")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_player__dick_fit_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:489"
todo: 0
---
The goblin-girl doesn't waste time with any more foreplay, she just arches her back like a cat about to get the cream, and slides her plush ass towards your [cock smallest] with deliberate slowness.  Her eyes watch you with an intent expression as the slightly parted lips of her sex brush against your [if ((cockType(0) == "HORSE"))]flare[else]cock-head[/if], spreading around you ever-so-slowly as she sinks further and further down.  She licks her glossy lips and blows you a kiss as she violently pushes the rest of the way down, impaling herself on every inch of your length.

She arches her back further, proudly displaying the bulge your manhood has made in her tight little tummy.  She coos while fiddling with her clit, "*Mmmm I'm so glad that fit.  The last mate I found was too big to stuff my greedy hole, and that's never as fun.*"  She looks wistful for a moment as her hips begin grinding up and down, "*He did fill me fit to burst though.  Can you do that for me?  Can you fuck me pregnant?*" she asks.

You're too turned on to do anything besides groan and nod, imprisoned by desire and her tight wet pussy.  You can feel it rippling around you, squeezing and milking in rhythmic motions as if it's trying to drain you dry.  Girlish giggles erupt from the goblin when your hips start grinding back against her, bouncing her up and down and making her leather-wrapped tits jiggle for you.  Light reflects off her piercings with hypnotic intensity as they bounce to and fro.

The sultry slut pulls out a flask from somewhere behind her and uncorks it, releasing a puff of red smoke that smells of cherries.

"*Drink your medicine for me stud, I need to make sure you've got a full load for me,*" she orders, stretching to press the flask to your lips.  [if ((player.cor < 50))]You shake your head, trying to get away from the sweet-smelling drug, but she tilts it up, pouring most of it into your throat.[else]You lick your lips and open your mouth, happily taking in the cherry-flavored drug.[/if]  A sensation of dizziness flows through you, along with relaxing waves of gentle warmth that make it easy to relax and let that cute green whore take your shaft.

She reaches down to [if (hasBalls())]cup your [balls] in one hand, squeezing gently as the drug begins to affect them[else]squeeze your taint in her hand, giggling as your prostate suddenly begins to swell from the drug[/if]. In no time your crotch is feeling tight and full.  You feel fit to burst, and you're surely dripping pre into the goblin's hungry cunt.  She pats your chest knowingly, rocking back and forth slowly and sighing contentedly.  "*Feel that hun?  That's my special alchemical creation, designed to put your body into an incredibly potent rut.  In a few seconds you'll have too much jizz to hold in, and you'll have to cum for me.  Are you ready baby?  Don't hold back now, my cunt's waiting,*" she coos.

Your dick obeys happily, thickening slightly as your abdominal muscles clench with the force of your orgasm.  The goblin's pupils shrink and her eyes roll back as the first torrent of cum splatters against her cervix.  She quivers when the pressure builds up and begins to fill her womb.  You clench again, this time pressing against her as the drug's effects begin wearing off.  Her belly stretches out slightly from all the cum packed inside her, but you know you aren't done.   She drools, her tongue hanging lewdly from her mouth as you pump load after load into her fertile womb, but like all good things, it does come to an end.

The goblin regains consciousness, and flops off of you, grabbing her belly and smiling blissfully, before staggering up to her feet.  She thanks you, "*Mmmm, good job stud.  I'll have to let my daughters know how to find you once they're born.  I think you've got what it takes for me to start my own tribe!*"  Patting your still-dripping member, the pregnant goblin leans down and gives you a wet kiss with her glossy lips.  You smile contentedly and close your eyes, barely realizing her lipstick was drugged before you pass out.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_player__dick_nofit_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:461"
todo: 1
---
She lifts her body up high, grabbing your [cock biggest] with both her petite hands.  Your mind somehow makes note of the shiny black of her fingernails as she struggles to part her dripping wet womanhood around your massive member.  Though her body stretches to an absurd degree, she just can't get you inside. She pouts and drops your tool back onto you, promising you, "*I'll find a way to get every ounce of your cum inside me, don't you worry.*"

The little slut jumps back onto you, wrapping her arms and legs tightly around your member.  Her tongue slithers over [if (hasBalls())]your [balls][else]the base of your [$ desc('cock', 0)][/if] before she buries it deep into your [$ todo("player.assholeOrPussy()")].  Her thighs, breasts, and body surround you with a shroud of warm green flesh that wriggles and twists around you with feverish lust.  The lips of her still-partially stretched cunt do their best to devour your member's head when the flexible little minx curves her hips back down to grind on it.

The lewd little creature body-fucking your titanic tool is just so passionate and sensual that you can't hold the budding pressure in your loins.  You're sure you must be leaking pre-cum, but the squishing wet cunt wrapped around your cock-tip has you so slathered in fuck-juice you'd never be able to tell.  You tremble, struggling to hold back and [if ((player.cor > 50))]prolong your pleasure[else]prevent the monstrous girl from getting what she wants[/if].  The goblin looks back over her shoulder, narrows her eyes, and pulls back to say, "*Don't even think about holding back stud.*"

She works her fingers into the void her tongue left behind, [if (hasVagina())]caressing your [clit][else]pressing tightly against your prostate[/if] as she whispers, "*Go ahead, make my twat a swollen cum-dump.  I NEED you to FILL me with ALL of your cream.  Stuff me full of your fuck-juice and I promise I'll give you a dozen slutty daughters to fill with jizz every night.*"

Her fingers and words have the desired effect, drawing out a tremendously pleasurable orgasm.  Your hips rock and buck against her lithe body, forcing her to cling on to your spasming form as globules of cum force their way up your massive urethra.  You can feel them explode into the tiny girl's sopping tunnel, immediately soaking into her womb.[if ((cumQ() > 100))]  Your loads keep coming, until the jism begins to backwash out of her love tunnel to soak her body and your midsection.[/if][if ((cumQ() >= 250))]  Her belly distorts visibly as her uterus is packed full of cum, making her look heavily pregnant already.  She coos in delight at the sight of her swollen abdomen.[/if]  Satisfied, your orgasm tapers off into tiny dribbles.  The goblin slips off you, looking a bit bowlegged, but utterly pleased.

She waves, "*Thanks for the spunk hun!  It [if ((cumQ() < 100))]wasn't much, but I'll make do[else][if ((cumQ() < 250))]should be plenty to make a few new wet-behind-the-ears sluts for you to fuck[else]was better than I could have dreamed.  I'm going to find you again stud[/if][/if]!*"

She giggles again and leans over to kiss you on the lips, smearing her thick bubbly lips across your own and leaving you tasting the bubble-gum of her lipstick.  You find yourself smiling dreamily and slipping into unconsciousness... there must have been something in that lipstick![do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goblin_scene.goblin_rapes_player__vag_f"
npc: "goblin_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/GoblinScene.as:511"
todo: 1
---
The goblin says, "*Baby we're both horny, but fingers and tongues just aren't enough for me. Lucky for you, I've got just the thing.*"

She reaches into a tiny bulging pouch on her hip and pulls out a dildo that flops about in her hand as if was glad to be free.  Slapping you on the cheek and grinning impishly, she offers, "*Why don't we bury one end in each of our cunts?  Just open your mouth and help me get it warmed up for us, OK?*"

[if ((player.cor < 33))]You shake your head violently, clearly indicating 'No', but when you open your mouth to vocalize your complaint, your lips are swiftly plugged with bulging sex-toy.[else][if ((player.cor < 66))]You open your mouth to stammer out your concerns, but she plugs the hole with the floppy artificial dong, turning your speech into surprised muffles.[else]You lick your lips coyly then open your mouth into a welcoming 'O'.  The sex-toy slips straight into the hole, muffling the sounds of your happiness with the arrangement.[/if][/if]  It 'plumps' up somehow - perhaps in reaction to your spit - forcing your jaw open and pinning your tongue to the bottom of your mouth.  A trickle of fluid escapes its tip, nearly gagging you before your throat reflexively drinks it down.  What did you just swallow?

"*Yummy yummy isn't it?  I made this myself.  It's made up of the best stuff – it reacts with fluids to puff up and fill ANY hole perfectly.  Even better, it has a reservoir stuffed with aphrodisiacs that'll slowly leak out.  Do you feel warm yet hun?*" she asks.

You sputter a bit when she pulls the thick spit-soaked dong out of your mouth.  The part that was stuffed down your throat is swollen up nearly twice as wide as the half in her hand.  The goblin slurps the other half into her throat, taking at least eight inches into her mouth with no sign of discomfort.  She pulls it out, watching it begin to puff up and blushing, turning her slightly-dimpled cheeks purple.   The dildo slaps your twat cruelly as she drops part of it onto your mons.  With a few expert motions, she shoves it inside you, stuffing you full of artificial cock.  The goblin giggles again and slaps the outer half of the dong, making it flop about and sending vibrations directly to your core.

The green slut stands up and steps over your crotch, positioning herself at a ninety degree angle to you.   The warm wetness of her readiness splashes your thighs when she works the free end of the double-dong into her own aching twat.  She slides down its length, easily taking the remaining length up her juicy cunt.  Your [vag] squelches against hers wetly as they meet in the middle.  The goblin twists, grinding and scissoring her thighs, the hard bud of her clit rubbing back and forth over your [clit].

[if ((player.clitLength >= 7))]Of course, the sheer size of your clit makes it difficult for the goblin to handle in the normal way - it keeps slipping between up her breasts.  The tiny green tart's eyes light up with a devilish idea.  She pulls out a vial of pink slime and dumps it over her breasts, pushing them around your clit and smothering them in slippery flesh.   You cry out in delight, overwhelmed by the feelings radiating from your over-sized pleasure-buzzer as it is mercilessly worked by the tiny woman.

[/if]By now your passage feels as stuffed as it ever has been, crammed totally full of the squishy expanded double-dong.  Every motion the tiny slut makes is amplified directly into the fuck-stick plugging your [vag].  Judging by how wonderful it feels rubbing and twisting against your sensitive walls, the aphrodisiac is definitely having an effect.  You moan and spread your legs wide, giving the tiny dominatrix free rein over your body.  She wiggles against you harder, throwing her head back and running her fingers through her [$ todo("monster.hairColor")] hair, shouting out encouragement all the while, "*Mmmm, you like this, don't you slut?  Doesn't my dildo just fill you up perfectly?  Keep wiggling those hips – the aphrodisiac is gravity fed, and with you on the bottom you'll be blissed into unconsciousness soon.  Just don't cum before me hun, I want to feel release with you.*"

You lose yourself to the sweet sensations of the bloated dildo that joins your simmering groins.  Rocking back and forth, scissoring relentlessly against your green mistress, you moan, drowning yourself in a sea of drug-enhanced pleasure. The goblin cries out and thrashes in sudden orgasm, twisting the fat dildo violently around inside your [vag].   The juices of her orgasm react with the toy, stretching you almost painfully and pushing you past the point of no return.  Your bodies thrash together, wracked by twin orgasms that leave you smeared with a mixture of sweat and girl-cum.

Later, the wet goblin audibly pops off the dildo.  She stumbles, bow-legged, before teasing your [clit] and yanking her toy free.  Your lips [if ((vaginalLooseness(0) <= 3))]gape apart momentarily[else]gape wider than ever, but only for a moment[/if].

She plants a kiss on your lips and mutters, "*Can't forget this,*" as she puts her dildo away.  You find yourself smiling and watching her strap-covered form jiggle pleasantly as she bounds away from you into the distance.  Your eyelids drift closed and your lips go numb as her drugged lipstick puts you out.  [do fx cuntChange(vaginalCapacity(), true)][do fx sexReward("vaginalFluids", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_victory"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Breastfeed", "goto": "imp_scene.are_imps_lactose_intolerant", "if": "(status.Feeder)"}, {"label": "Kill Him", "goto": "imp_scene.kill_imp"}, {"label": "Leave", "goto": "@camp"}, {"label": "Male Rape", "goto": "imp_scene.rape_imp_with_dick", "if": "(((player.lust > 33)) && (!(isTaur()))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Rape", "goto": "imp_scene.rape_imp_with_pussy", "if": "(((player.lust > 33)) && (!(isTaur()))) && (hasVagina())"}, {"label": "Use Condom", "goto": "imp_scene.rape_imp_with_dick__1", "if": "(((player.lust > 33)) && (!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) && item.CONDOM))"}, {"label": "Centaur Rape", "goto": "imp_scene.centaur_on_imp_start", "if": "(((player.lust > 33)) && !(!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) || hasVagina()))"}, {"label": "Group Vaginal", "goto": "imp_scene.centaur_girl_on_imps", "if": "(((player.lust > 33)) && !(!(isTaur()))) && (hasVagina())"}, {"label": "Male Dom", "goto": "imp_scene.dominate_m", "if": "(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Dom", "goto": "imp_scene.dominate_f", "if": "(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && (hasVagina())"}, {"label": "Oral Give", "goto": "imp_scene.oral_give", "if": "((player.lust > 33))"}, {"label": "AnalReceive", "goto": "imp_scene.anal_receive", "if": "((player.lust > 33))"}, {"label": "NippleFuck", "goto": "imp_scene.nip_fuck_router", "if": "((player.lust > 33)) && (hasFuckableNipples())"}, {"label": "Fuck & Piss", "goto": "imp_scene.piss_dom", "if": "((player.lust > 33)) && ((((flag.WATERSPORTS_ENABLED >= 1) && hasCock()) && !(isTaur())))"}, {"label": "Oviposit", "goto": "imp_scene.put_bee_eggs_in_an_imp_you_monster", "if": "((player.lust > 33)) && (canOvipositBee())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:22"
todo: 1
---
You smile in satisfaction as [themonster] collapses [if ((monster.hp <= 0))]from his injuries.[else]and begins masturbating feverishly.
[/if][if (status.Feeder)][if ((player.lust >= 33))]  Sadly you realize your own needs have not been met.  Of course, you could always rape the poor thing, but it might be more fun to force it to guzzle your breast-milk.

What do you do?[else]  You're not really turned on enough to rape it, but it might be fun to force it to guzzle your breast-milk.

Do you breastfeed it?[/if][else][if (((player.lust >= 33) || canOvipositBee()))]  Sadly you realize your own needs have not been met.  Of course, you could always rape the poor thing...

Do you rape him?[/if][/if][if ((player.lust > 33))][else]You aren't aroused enough to rape him.[/if]

<<<SCENE>>>
---
id: "imp_scene.imp_rape_menu"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Breastfeed", "goto": "imp_scene.are_imps_lactose_intolerant", "if": "(status.Feeder)"}, {"label": "Kill Him", "goto": "imp_scene.kill_imp"}, {"label": "Leave", "goto": "@camp"}, {"label": "Male Rape", "goto": "imp_scene.rape_imp_with_dick", "if": "(((player.lust > 33)) && (!(isTaur()))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Rape", "goto": "imp_scene.rape_imp_with_pussy", "if": "(((player.lust > 33)) && (!(isTaur()))) && (hasVagina())"}, {"label": "Use Condom", "goto": "imp_scene.rape_imp_with_dick__1", "if": "(((player.lust > 33)) && (!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) && item.CONDOM))"}, {"label": "Centaur Rape", "goto": "imp_scene.centaur_on_imp_start", "if": "(((player.lust > 33)) && !(!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) || hasVagina()))"}, {"label": "Group Vaginal", "goto": "imp_scene.centaur_girl_on_imps", "if": "(((player.lust > 33)) && !(!(isTaur()))) && (hasVagina())"}, {"label": "Male Dom", "goto": "imp_scene.dominate_m", "if": "(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Dom", "goto": "imp_scene.dominate_f", "if": "(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && (hasVagina())"}, {"label": "Oral Give", "goto": "imp_scene.oral_give", "if": "((player.lust > 33))"}, {"label": "AnalReceive", "goto": "imp_scene.anal_receive", "if": "((player.lust > 33))"}, {"label": "NippleFuck", "goto": "imp_scene.nip_fuck_router", "if": "((player.lust > 33)) && (hasFuckableNipples())"}, {"label": "Fuck & Piss", "goto": "imp_scene.piss_dom", "if": "((player.lust > 33)) && ((((flag.WATERSPORTS_ENABLED >= 1) && hasCock()) && !(isTaur())))"}, {"label": "Oviposit", "goto": "imp_scene.put_bee_eggs_in_an_imp_you_monster", "if": "((player.lust > 33)) && (canOvipositBee())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:37"
todo: 1
---
[if ((player.lust > 33))][else]You aren't aroused enough to rape him.[/if]

<<<SCENE>>>
---
id: "imp_scene.nip_fuck_router"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Regular", "goto": "imp_scene.noogais_nipple_rape"}, {"label": "BigBoobs", "goto": "imp_scene.nip_fuck_big", "if": "((biggestTitSize() >= 7))"}, {"label": "Back", "goto": "imp_scene.imp_rape_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:77"
todo: 0
---


<<<SCENE>>>
---
id: "imp_scene.imp_victory2"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "imp_scene.kill_feral_imp"}, {"label": "Capture", "goto": "imp_scene.capture_feral_imp", "if": "((((flag.GALIA_LVL_UP > 0) && (flag.GALIA_LVL_UP < 0.5))) && !((flag.GALIA_AFFECTION > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:84"
todo: 0
---
[if ((flag.FERAL_EXTRAS == 4))]The feral imps fall to the ground, still panting and growling in anger. Despite their efforts, they quickly submit. Most of the feral imps leave, scurrying away in desperate flight. That leaves only the weakest among the pack, trampled by his brethren. As you walk towards the imp, he tries to carry himself only to fall into unconsciousness.[else]The feral imp falls to the ground panting and growling in anger.  He quickly submits however, the thoroughness of his defeat obvious.  You walk towards the imp who gives one last defiant snarl before slipping into unconsciousness.[/if]

<<<SCENE>>>
---
id: "imp_scene.rape_imp_with_dick"
npc: "imp_scene"
image: "imp-win-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:95"
todo: 0
---
[if ((cockTotal() == 1))]With a demonic smile you grab the insensible imp and lift him from the ground by his neck.  The reduced airflow doesn't seem to slow his feverish masturbation at all, and only serves to make him harder.[if (!(isTaur()))]  You casually unclasp your [armor] and reveal your [$ desc('cock', 0)], [if (((breastRows() > 0) && (breastRating(0) > 2)))]smashing him against your [breasts] while you jerk hard on your [$ desc('cock', 0)], bringing it to a full, throbbing erection.[else]stroking it to full hardness languidly.[/if][/if]

With no foreplay, you press your [$ desc('cock', 0)] against his tight little pucker and ram it in to the hilt.  The imp's eyes bulge in surprise even as a thick stream of pre leaks from his [monster cockshort].  You grab him by his distended waist and brutally rape the little demon, whose claws stay busy adding to his pleasure.[if ((cockType(0) == "CAT"))]  The tiny creature's claws dig into your sides at the feeling of soft, hooked barbs stroking his sensitive insides.[/if][if (((cockLength(0) >= 7) && (cockLength(0) <= 12)))]  Each thrust obviously distorts the imp's abdomen.  It amazes you that it doesn't seem to be hurting him.[/if][if ((cockLength(0) > 12))]  Each plunge into the imp's tight asshole seems to distort its entire body, bulging obscenely from its belly and chest.  Amazingly he doesn't seem to mind, his efforts focused solely on his sorely throbbing demon-dick.[/if]

The tight confines of the imp's ass prove too much for you, and you feel your orgasm build.[if (((balls() == 0) && (vaginaCount() > 0)))]  The cum seems to boil out from inside you as your [vag] soaks itself.  With delicious slowness you fire rope after rope of cum [if (false)]inside your condom.[else]deep into the imp's rectum.[/if][/if][if (((balls() == 0) && (vaginaCount() == 0)))]  The cum seems to boil out from inside you, flowing up your [$ desc('cock', 0)].  With delicious slowness, you fire rope after rope of cum [if (false)]inside your condom.[else]deep into the imp's rectum.[/if][/if][if (((cumQ() >= 14) && (cumQ() <= 30)))]  Your orgasm drags on and on, until your slick jism is dripping out around your [$ desc('cock', 0)].[/if][if (((cumQ() > 30) && (cumQ() <= 100)))]  Your orgasm seems to last forever, jizz dripping out of [if (false)]your condom[else]the imp's asshole[/if] around your [$ desc('cock', 0)] as you plunder him relentlessly.[/if][if ((cumQ() > 100))]  Your orgasm only seems to grow more and more intense as it goes on, each spurt more powerful and copious than the last.  [if (false)]Your condom swells nearly to the point of bursting, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[else]The imp begins to look slightly pregnant as you fill him, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[/if][/if]

Satisfied at last, you pull him off just as he reaches his own orgasm, splattering his hot demon-cum all over the ground.   You drop the imp hard, and he passes out, dripping [if (false)]semen[else]mixed fluids[/if] that seem to be absorbed by the dry earth as fast as they leak out.[/if][if ((cockTotal() >= 2))]With a demonic smile you grab the insensible imp and lift him from the ground by his neck.  The reduced airflow doesn't seem to slow his feverish masturbation at all, and only serves to make him harder.[if (!(isTaur()))]  You casually unclasp your [armor] and reveal your [cocks], [if (((breastRows() > 0) && (breastRating(0) > 2)))]smashing him against your [breasts] while you jerk hard on one of your [$ desc('cock', 0)]s, bringing it to a full, throbbing erection.[else]stroking one of your members to full hardness languidly.[/if][/if]

With no foreplay, you press a [$ desc('cock', 0)] against his tight little pucker and ram it in to the hilt.  The imp's eyes bulge in surprise even as a thick stream of pre leaks from his [monster cockshort].  You grab him by his distended waist and brutally rape the little demon, whose claws stay busy adding to his pleasure.[if (((cockLength(0) >= 7) && (cockLength(0) <= 12)))]  Each thrust obviously distorts the imp's abdomen.  It amazes you that it doesn't seem to be hurting him.[/if][if (((cockLength(0) > 12) && (cockLength(0) <= 18)))]  Each plunge into the imp's tight asshole seems to distort its entire body, bulging obscenely from its belly and chest.  Amazingly he doesn't seem to mind, his efforts focused solely on his sorely throbbing demon-dick.[/if]

The tight confines of the imp's ass prove too much for you, and you feel your orgasm build.[if (hasBalls())]The cum seems to boil in your balls, sending heat spreading through your [$ desc('cock', 0)] as your muscles clench reflexively, propelling hot spurts of jism deep into the imp's rectum.  Your other equipment pulses and dripples steady streams of its own cum.[/if][if (((balls() == 0) && (vaginaCount() > 0)))]The cum seems to boil out from inside you as your [vag] soaks itself.  With delicious slowness you fire rope after rope of cum [if (false)]inside your condom.[else]deep into the imp's rectum.[/if]  Your other equipment drizzles small streams of jizz in sympathy.[/if][if (((balls() == 0) && (vaginaCount() == 0)))]The cum seems to boil out from inside you, flowing up your [$ desc('cock', 0)].  With delicious slowness, you fire rope after rope of cum [if (false)]inside your condom.[else]deep into the imp's rectum.[/if]  Your other equipment drizzles small streams of jizz in sympathy.[/if][if (((cumQ() >= 14) && (cumQ() <= 30)))]  Your orgasm drags on and on, until your slick jism is dripping out around your [$ desc('cock', 0)].[/if][if (((cumQ() > 30) && (cumQ() <= 100)))]  Your orgasm seems to last forever, jizz dripping out of [if (false)]your condom[else]the imp's asshole[/if] around your [$ desc('cock', 0)] as you plunder him relentlessly.[/if][if ((cumQ() > 100))]  Your orgasm only seems to grow more and more intense as it goes on, each spurt more powerful and copious than the last.  [if (false)]Your condom swells nearly to the point of bursting, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[else]The imp begins to look slightly pregnant as you fill him, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[/if][/if]

Satisfied at last, you pull him off just as he reaches his own orgasm, splattering his hot demon-cum all over the ground.   You drop the imp hard, and he passes out, dripping mixed fluids that seem to be absorbed by the dry earth as fast as they leak out.[/if][do fx sexReward("Default", "Dick", true, false)][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.rape_imp_with_pussy"
npc: "imp_scene"
image: "imp-win-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:150"
todo: 0
---
You shed your [armor] without a thought and approach the masturbating imp, looming over him menacingly.  Your [vag] moistens in anticipation as you gaze down upon his splendid rod. With no hesitation, you lower yourself until your lips are spread wide by his demon-head, the hot pre-cum tingling deliciously.[if ((vaginalCapacity() < monster_cockArea(0)))]  You frown as you push against him, but his demonic tool is too large for your [vag].  With a sigh, you shift position and begin grinding your [vag] against his [monster cockshort], coating it with fluids of your gender.  Your clit tingles wonderfully as it bumps against every vein on his thick appendage.[if (((breastRows() > 0) && (breastRating(0) > 1)))]  You happily tug and pinch on your erect nipples, adding to your pleasure and nearly driving yourself to orgasm.[/if]

You lose track of time as you languidly pump against the imp's [monster cockshort].  At long last you feel your [vag] ripple and quiver.  Your [legs] give out as you lose your muscle control and collapse against the small demon.  You gasp as his [monster cockshort] erupts against you, splattering your chest with hot demonic cum that rapidly soaks into your skin.  You giggle as you rise up from the exhausted imp, feeling totally satisfied.[else]  You sink down his [monster cockshort] slowly, delighting in the gradual penetration and the tingling feeling of his dripping hot pre-cum.  At last, you bottom out on his balls.[do fx cuntChange(monster_cockArea(0), true)]  Your lust and desire spurs you into movement, driving you to bounce yourself up and down on the [monster cockshort].  His exquisite member pushes you to the very height of pleasure, your [vag] clenching tightly of its own accord each time you bottom out.  The tensing of the little demon's hips is the only warning you get before he cums inside you, hot demonic jizz pouring into your womb.  Your [legs] give out, pushing him deeper as he finishes filling you.

The two of you lay there a moment while you recover, at last separating as you rise up off his [monster cockshort].  Spunk drips down your legs, quickly wicking into your skin and disappearing.[do stat cor += 1][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do fx cuntChange(monster_cockArea(0), true, true, false)][/if][do fx sexReward("cum", "Vaginal")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.sprocket_imp"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:179"
todo: 0
---
You fall to your knees, lost in thoughts of what you want the imp to do to you.  Your body burns with desire, ready for the anal assault to come.  At least that's what you think.  You reach a hand out to the imp, wanting to pull him to you, to make him take you the way you need to be taken.  But he doesn't, not this time.

Much to your surprise, the imp flutters upward on his small leathery wings and rushes toward you.  [if ((player.hairLength > 0))]His claws dig into your hair [else]His claws dig into your wrists [/if]and you find yourself dragged upward with him, soaring over the tops of the trees.  The cool rush of air does nothing to abate your arousal.  If anything, the cold shock only makes your body more aware of its own need.  After just a few seconds that feel like an eternity to your lust-filled being, the imp hurls you down into a tree.  You flail as you fall, barely catching yourself on the upper branches.  Your hands and [legs] are tangled in the smooth wooden spiderweb below you, your mind torn between desire for the imp above and fear of the fall below.  You can see from the gleam in the horned creature's red eyes that he has you right where he wants you.

The imp pulls the loincloth from his waist, revealing his red throbbing cock.  It is certainly large, even though it stands smaller than your own erection.  He tosses the cloth aside, and you see him fluttering down toward you just before the rough fabric lands on your face.  His clawed fingers grasp [if ((cockType(0) == "HORSE"))]your [cock], rubbing the tip of his prick against your flared head, [else][if ((cockType(0) == "TENTACLE"))]your huge green dick, rubbing the tip of his prick against your purplish cock-head, [else][if (hasKnot(0))]your [cock], rubbing the tip of his prick against your point, [else]your [cock], rubbing the tip of his prick against your own, [/if][/if][/if]smearing your pre-cum together.  You wonder if he is planning on just jerking both of you off as you shake the cloth from your face.  He flashes you an evil smile, making your eyes widen in terror as you realize what he is planning. Before you can even think to make a move to stop him, the imp [if ((cockType(0) == "HORSE"))]seats his dick in the flared head of your prick, and then pushes farther. His shaft plunges into yours, filling your cock more than any cum load ever could.  [else][if ((cockType(0) == "TENTACLE"))]shoves his dick deeply into the slit in the head of your vine-like cock.  [else][if (hasKnot(0))]finds the hole in the pointed head of your cock and plunges his shaft deeply into it, literally fucking your urethra.  [else]shoves his shaft deeply into the slit in the head of your dick.  [/if][/if][/if]

He grips your cock tightly as he fucks you, treating you like a [if ((player.skinDesc == "fur"))]furry cock-sleeve[else][if ((((player.bodyColor == "purple") || (player.bodyColor == "blue")) || (player.bodyColor == "shiny black")))]demonic cock-sleeve[else]human cock-sleeve[/if][/if][if (((breastRows() > 0) && (biggestTitSize() > 2)))], fucking you so hard that your [allbreasts] bounce with each thrust.  [else].  [/if]It briefly crosses your mind that this should be painful, but something about either his lubrication or yours makes it comfortable enough to have you writhing in pleasure.  He thrusts roughly into you for several minutes, your hips bucking upward to meet him, [if ((cockTotal() == 2))]your other cock finding pleasure in rubbing against his body [/if][if ((cockTotal() > 2))]your other cocks finding pleasure in rubbing against his body [/if]while copious amounts of sweat runs off of both your exposed forms, before he shivers and sinks deeply into you.  He cums hard, the heat of his demon seed burning your loins. His orgasm lasts longer than you think possible, forcing your own climax. Your seed mixes within your body, becoming more than you can handle and spilling out from your urethra around his intruding member.  [if ((cockTotal() == 2))]Your other cock cums at the same time, liberally splattering your spunk up his back.  [/if][if ((cockTotal() > 2))]The rest of your [cocks] twitch and release their seed at the same time, creating a shower of spunk that rains down on both you and the imp, coating both of your bodies.  [/if][if ((biggestLactation() >= 1))]At the same time, milk bursts from your [nipple]s, splattering him in the face.  You feel a sick sort of triumph as you get him back for cumming inside you.  [/if][if ((vaginaCount() > 0))]Your pussy quivers, contracting furiously as your orgasm hits you - like it's trying to milk a phantom dick dry.  [/if]Satisfied, his dick slides from you, and he flies away as mixed seed continues to spill from your abused body. Your limbs grow weak, and you fall from the tree with a hard thud before losing consciousness.  [do stat HP -= 10][if ((player.hp < 1))][do stat HP = 1][/if][do fx sexReward("cum")][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.centaur_girl_on_imps"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:233"
todo: 0
---
You stand over the thoroughly defeated demon and get an amusing idea. The tiny creatures are far from a threat, but their features seem like they might be useful. You pick the imp up and place him in a tree with explicit orders to him to stay, much to his confusion. Once you're sure he won't move, you wolf whistle and wait.

A goblin appears from the underbrush behind you, but a swift kick sends her flying; she's not what you're after. You're soon rewarded with a trio of imps, who fly up to you, cocks at the ready.  Grabbing the defeated imp by the head, you explain your need to the group and waft a bit of your scent over to them with your tail. They confer among themselves only briefly, clear on the decision, as you toss their weaker fellow underneath them. The largest of the three, evidently the leader, smiles lewdly at you and agrees to your 'demands'.

[if (hasVagina())]The imps approach you, their various genitalia glistening in the sun and drawing your attention. Their cocks swing lewdly with every flap of their wings, but you turn around, wanting their ministrations to be a surprise.

Hands slide over you, stroking and patting your equine form. The roving fingers find their way to your rear quickly, and begin teasing around your [vag] and [asshole]. They probe around but don't penetrate, and you stamp your hoof in frustration. There's a chuckle from behind you and all but a handful of the hands disappear.

A slightly larger hand smacks your [ass] then slides up and pops a thick finger inside. Your [asshole] tries to suck it in deeper, but loses the opportunity as it's extracted before doing anything. Instead, the hand returns to your flank and slides slowly forward to your torso.

The 'head' imp comes around into your vision, hovering in front of you and letting you get a good look at his long member. He pulls on it, extracting a large bead of pre onto his other hand. Opening your mouth, he wipes the salty substance onto your tongue. You swallow it happily and feel your mouth watering and your [vag] pumping out fluid.

The leader looks past you and gives a signal to someone you can't see, but you don't have time to turn as a huge dog cock is slipped into your slavering cunt, and an even larger spined prick is inserted into your [asshole]. They begin pumping into you hard, and you whinny in satisfaction while the demon before you watches, jerking on himself.[do fx cuntChange(monster_cockArea(0), true, true, false)][do fx buttChange(monster_cockArea(0), true, true, false)]

He disappears behind you and gives you a slap on the haunches, yelling, "*Giddyup!*" and laughing heartily. Whether he expected you to or not, you decide to go for it and push off the ground with your forelegs, kicking them about in the air and feeling the demons aboard you scrabble to stay attached, before setting off at as fast a run as you can. You tear about in the dirt, clumps of mud and weeds flung behind you.

At the edge of the clearing is the leader, laughing as he watches you and still jerking himself. As if realizing that there's a better option available, he grabs the defeated imp and inserts himself into him, using him like a living cock sleeve who appears to not mind the position and cries out repeatedly as his ass is abused.

Your unexpected running momentarily paused the cocks inside you as their owners groped for holds on your [hips] and [ass]. With their positions relatively well established, they begin pounding at you again, causing you to nearly stumble in pleasure.

Managing to steady yourself, you run faster, feeling the frenetic cocks inside you explode. The hot spunk sprays about inside, and you scream in ecstasy.[if ((biggestTitSize() > 1))]  Your hands reflexively grab your [chest] and mash them about.[/if]

The owner of the dog-cock in your [vag] manages to insert his knot as his balls empty inside you, but the cat-cock's body has no such luck, and his grip on you falters. He slides out of your [asshole] but manages to grasp the fur of your back and straddle you, all while his cock continues to spray you down with jism.

[if ((biggestTitSize() > 1))]He slides up to your torso and grasps your wildly flailing [allbreasts], massaging them harshly. His ministrations are surprisingly crude, and you wonder how many times he's attempted to pleasure a woman.[if (hasFuckableNipples())]  His fingers slide inside your [nipple]s and start spreading and squishing them. Your femcum leaks out over his hands and soon your front is slick and shiny.[else]  His fingers grope and grab at your nipples, stretching them uncomfortably. Before you can complain he seems to realize his mistake and releases them.[/if][if (((biggestLactation() >= 1) && (lactationQ() < 50)))]  Milk dribbles and squirts from you as his desperate squishing continues, forming small puddles on the ground.[else][if ((biggestLactation() >= 1))]  Milk sprays from you as his desperate squishing continues, creating massive puddles of milk that you splash through as you continue moving.[/if][/if]

[/if]You stop running, spraying dirt in a massive fan and sending the imp on your back flying into a tree, where he crumples to the ground unceremoniously. The doggy-dicked imp collapses out of you and is sprayed down with your orgasm, coating him in femcum and his own semen.

You trot over to the leader, still using the nearly unconscious imp as a cock sleeve, and pull the abused creature off of him. He looks shocked as you grab his cock and squeeze his balls, causing him to orgasm hard and spray you down in white hot seed. He collapses onto the ground, spent, as you wipe yourself down as best you can.  Collecting your things, you give the assorted bodies one last look and stumble back to camp.[do fx sexReward("cum", "Vaginal")][do stat cor += 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.centaur_on_imp_start"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Small", "goto": "imp_scene.c_oim_small", "if": "(((gender() == 1)) && ((cockThatFits(15) >= 0)))"}, {"label": "Soft", "goto": "imp_scene.c_oim_low_cor", "if": "(((gender() == 1)) && ((player.cor <= (66 + player.corruptionTolerance))))"}, {"label": "Rough", "goto": "imp_scene.c_oim_hi_cor", "if": "(((gender() == 1)) && ((player.cor >= (66 - player.corruptionTolerance))))"}, {"label": "Tentacles", "goto": "imp_scene.c_oim_tenta", "if": "(((gender() == 1)) && ((countCocksWithType(\"TENTACLE\", 24, -(1), \"length\") > 0)))"}, {"label": "Male", "goto": "imp_scene.centaur_on_imp_male", "if": "((!((gender() == 1))) && !((gender() == 2))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Rape", "goto": "imp_scene.rape_imp_with_pussy", "if": "((!((gender() == 1))) && !((gender() == 2))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "((!((gender() == 1))) && !((gender() == 2)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:288"
todo: 0
---
As the imp collapses in front of you, [if ((monster.hp == 0))]panting in exhaustion[else]masturbating furiously[/if], you advance toward the poor creature.  The demon's eyes run over your powerful equine muscles as you tower above it.  It is difficult to hide your smile as you look at the tiny creature's engorged cock and the perpetual lust filling its beady eyes.
[if (status.BirthedImps)]A part of you wonders idly if this is one of the offspring that you added to this world, [if ((player.cor < 80))]but you quickly banish the thought.[else]and the thought fills you with excitement.
[/if][/if][if ((player.cor < 50))]You lick your lips slightly as you begin to approach the small figure.[else]You lick your lips obscenely as you approach the small figure.

[/if][if ((gender() == 1))]As your shadow falls over the imp, it looks between your [legs] with a hint of fear.  [else][if ((gender() == 2))][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if]As the imp lays beaten its hands stroke its [monster cockshort] as its eyes look over you in the hope that you might abuse it in some manner.  You lick your lips as you stare at the large member and turn around to display your [vag].  [if ((vaginalLooseness(0) <= 3))]With a lascivious grin the imp hops forward, gripping your flanks as it drives its member forward into your [vag].  [if (isVirgin(0))]You cry out as your virginal pussy is torn open by the massive member, and the creature cries out in pleasure as it realizes what it has taken from you.  [else][if ((vaginalCapacity() < monster_cockArea(0)))]It groans in delight at your incredible tightness and shoves itself forward even harder.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() <= (monster_cockArea(0) * 1.25))))]It makes a pleased sound as it slides deeply into your [vag].  [/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.25)))]Its dick slides easily and slopping noises start sounding from your backside.  Part of you wishes that its large member was larger still, as your mind drifts to some of the monstrous cocks that have penetrated you in the past.  [/if][/if]When the creature completely bottoms out inside of you, you begin trotting forward with a wicked grin.  The creature's hands grasp your flanks desperately, and its [monster cockshort] bounces inside your [vag], adding to your sensation.  The movement is causing the imp to push himself even harder against you as it tries to not fall off, and it is all you can do to keep an eye on where you are going.  Soon you can feel the imp's sperm filling your [vag] and overflowing even as your cunt-muscles try to milk it of all of its seed. Unsatisfied you begin to speed up as you use its [monster cockshort] to bring about your own orgasm.  The small creature is unable to let go without hurting itself.  It hangs on desperately while you increase the pace and begin making short jumps to force it deeper into you.  The feeling of sperm dripping out and over your [clit] pushes you over and cry out in intense pleasure.  When you finally slow down and clear your head the imp is nowhere to be seen.  Trotting back along the trail of sperm you left behind you find only its small satchel.[do fx cuntChange(monster_cockArea(0), true, true, false)][do fx sexReward("cum", "Vaginal")][do goto @camp][else]With a lascivious grin the imp hops forward, gripping your flanks as it drives its member forward into your [vag].  While you might have considered him large before you came to this place, the sensation is now merely pleasant, and you can't help but groan in slight disappointment.  [if ((player.cor >= 50))]You take comfort in knowing that at least there is a cock inside of you, and that soon it will be filling you with its seed.  Perhaps it might even impregnate you!  [/if]The imp seems to have shared your initial annoyance, and suddenly you feel strange and harsh objects prodding your [vag] near where you are being penetrated.  Suddenly you feel yourself being forced open even wider, and you feel almost as if you are getting kicked inside of your pussy.  A second object touches near where the first had entered, and you quickly brace yourself against a nearby tree.  The second jolt is even harder, feeling as if your cervix is getting stomped.  You howl out in pain as your pussy is virtually torn open, the imp using your tail to leverage not only his [monster cockshort] but also his legs inside your [vag].  [if ((player.cor < 80))]Tears pour out of your eyes, and you are sure you must be bleeding slightly, [/if][if ((player.cor < 50))]and you hang on to the tree, afraid of the pain from even the slightest movement.  [else]and you hang on to the tree, grunting like a rutting animal as you delight in the intense pain.  [/if][if ((player.cor >= 80))]You howl out in pain and pleasure, bucking and hoping to intensify the sensation, hurling enticements and insults at the imp like a slut.  [/if][if (((player.cor >= 50) && (biggestTitSize() >= 2)))]You release the tree as you begin playing with your [allbreasts][if (hasFuckableNipples())] and shoving your fingers into your [nipple].  [else].  [/if][/if]The imp is pushing deeper and deeper and in moments you cry out again as you feel first its hooves and then its [monster cockshort] tearing open your cervix and bottoming out in your womb.  [if ((analCapacity() >= 35))]When the imp realizes it cannot go any further you feel its hands against your asshole, and your eyes go wide in realization of what it is planning on doing.  Lubed up by your now drooling juices, the fist pushes hard into your [asshole], shoving past your ring-muscles.  [if (((analLooseness() < 4) && (player.cor < 80)))]Your howl of pain leaves your throat raw.  [else]Your howl of perverse pleasure leaves your throat raw.  [/if][/if]

It is a relief when you feel the creature's sperm filling your womb and lubricating your raw cervix, your own body is wrecked by an intense orgasm while it breeds you.  You pass out, waking up to find that the imp has slipped out of you and is lying unconscious and coated completely in a mixture of your juices and his own. After looking for anything you might be able to take away from him, you limp away and [if ((player.cor < 80))]promise to yourself that you will not do that again.[else]find your cunt juices already dripping down your legs in anticipation of doing this again.[/if][do fx sexReward("cum", "Vaginal")][do goto @camp][/if][else]Do you focus on your maleness or girl-parts?[/if][/if]

<<<SCENE>>>
---
id: "imp_scene.centaur_on_imp_male"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Small", "goto": "imp_scene.c_oim_small", "if": "((cockThatFits(15) >= 0))"}, {"label": "Soft", "goto": "imp_scene.c_oim_low_cor", "if": "((player.cor <= (66 + player.corruptionTolerance)))"}, {"label": "Rough", "goto": "imp_scene.c_oim_hi_cor", "if": "((player.cor >= (66 - player.corruptionTolerance)))"}, {"label": "Tentacles", "goto": "imp_scene.c_oim_tenta", "if": "((countCocksWithType(\"TENTACLE\", 24, -(1), \"length\") > 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:312"
todo: 0
---
As your shadow falls over the imp, it looks between your [legs] with a hint of fear.

<<<SCENE>>>
---
id: "imp_scene.c_oim_small"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:337"
todo: 0
---
Relief washes over it followed by intense lust as is throws itself onto a mossy rock and eagerly presents its [monster asshole].   The sound of your hooves moving on either side of its body seems to send the creature into a frenzy as it begins humping the air while small mewling sounds escape its lips.  [if ((player.cor < 50))]You slowly rub your [$ desc('cock', cockThatFits(15))] between the creature's cheeks, letting your pre-cum oil the small hole, before slowly beginning the insertion.  Before you can get half-way the creatures drives its self back against you, impaling its [monster asshole] around your [$ desc('cock', cockThatFits(15))] and making inhuman sounds of ecstasy. The [monster asshole] relaxes around your [$ desc('cock', cockThatFits(15))], taking it all in while its practiced muscles grip and jerk you off internally.

[else]You position your [$ desc('cock', cockThatFits(15))] against its dry anus and drive yourself inside of it using your powerful equine legs.  The creature gives a loud shriek as its insides are forced open, and you feel the raw tightness trying to resist your intrusion.  Giving the creature no chance to relax you begin pistoning into it, grinning as the sounds of pain give way to grunts and yelps of pleasure. You cannot last long in the creature's hole, and soon spurts of cum begin shooting out and filling its bowels.

[/if][if ((1 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((1 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((1 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.c_oim_low_cor"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:351"
todo: 0
---
The imp's eyes widen, and you see its apprehension as it attempts to turn and flee.  You make soothing sounds as you approach the skittish creature, while easily keeping pace with it.  Seeing little chance for escape, the creature turns toward you again and carefully begins making its way between your [legs], eyes wide in supplication.  Your smile seems to relax it, and lust fills its eyes again as it slowly starts massaging your [$ desc('cock', biggestCockIndex())].  Getting more and more confident, the creature is soon using both of its hands on your [$ desc('cock', biggestCockIndex())], and its wet and serpentine tongue is moving all over the length of your erection.  There is little chance of your [$ desc('cock', biggestCockIndex())] fitting into its small mouth, but it does its best to pleasure you as it goes more and more wild.  [if ((cockThickness(0) > 3))]It is not long before you feel its tongue slipping into your urethra, and cum rushes from your [if (hasBalls())][balls][else]prostate[/if] as you feel the foreign invader wiggling inside.  [/if]You cannot take the attention for long before your hooves are scraping at the ground and jets of sperm shoot out of your [$ desc('cock', biggestCockIndex())] and down its waiting throat.

[if ((2 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((2 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((2 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.c_oim_hi_cor"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:370"
todo: 0
---
The imp's eyes widen, and you see apprehension as it tries to turn around and get away.  It does not make it far before you run it down, knocking it over with your muscled flank.  Before it can try to run again you pin it down and position your [$ desc('cock', biggestCockIndex())] against its [monster asshole].  It feels far too small to handle your girth, but a push of your powerful legs gets you in with the first inches.  The imp squeals out in pain, and you wince slightly in the vice-like grip.  Gritting your teeth you push in the remaining length, the sounds of pain only serving to drive you forward all the harder.  Soon your [$ desc('cock', biggestCockIndex())] is moving in and out with more ease, though the imp's tender asshole is distending abnormally to accommodate the invading member.  As much as you long to extend your pleasure, the sensation and the unnatural sounds of the penetration prove too much for you to last long.

[if ((1 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((1 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((1 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.c_oim_tenta"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "One", "goto": "imp_scene.c_oim_tenta_1"}, {"label": "Two", "goto": "imp_scene.c_oim_tenta_2", "if": "((countCocksWithType(\"TENTACLE\", 24, -(1), \"length\") >= 2))"}, {"label": "Three", "goto": "imp_scene.c_oim_tenta_3", "if": "((countCocksWithType(\"TENTACLE\", 24, -(1), \"length\") >= 3))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:380"
todo: 0
---
As your shadow falls over it, it looks with a hint of fear between your legs, and then its eyes widen in a mixture of apprehension and lust.  Before you can even more the little creatures scrambles forward between your hooves and wraps its hands around your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))].  Its tongue begins to trail all along the length of it as its small hands stroke it intensely.

<<<SCENE>>>
---
id: "imp_scene.c_oim_tenta_1"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:397"
todo: 0
---
You slowly undulate your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] against the creature's mouth, delighting in its eager tongue.  [if ((3 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((3 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((3 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if]The sounds beneath you quickly take on a more intense note, and you feel massive amounts of cum splashing liberally over your hooves, belly, and [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))].  The hot sensation sends you over the edge as you begin spilling yourself into the creature's eager mouth.

[if ((2 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((2 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((2 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.c_oim_tenta_2"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:410"
todo: 0
---
With an evil smile you wait for your [$ desc('cock', findCockWithType("TENTACLE", 2, 24, -(1), "length"))] to be at its lips before you slide it forward into its waiting mouth.  Giving it little more than a moment to catch its breath you slide your [$ desc('cock', findCockWithType("TENTACLE", 2, 24, -(1), "length"))] further and down the creature's throat.  Though you cannot see the obscene bulge it is making in the creature's mouth-pussy, you delight in the intense tightness beneath you.  The throat muscles are massaging your [$ desc('cock', findCockWithType("TENTACLE", 2, 24, -(1), "length"))] as the imp desperately scrambles for air, pulling at the tentacles you have forced into it.  It cannot even begin to close its jaw as you thrust deeper and deeper, as you try to intensify the sensations.

As the imp is focused on the tentacles cutting off its air, you position your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] against its [monster asshole].  Pausing only for a second for the pleasure of anticipation, you shove yourself deep inside the imp's [monster asshole], only making it a few inches before having to pull back and try again.  The creature's throat seems to be working overtime now as it tries to divide its attention between the two invaders.  Each thrust of your [$ desc('cock', findCockWithType("TENTACLE", 2, 24, -(1), "length"))] makes it a little bit deeper inside of the creature, and you wonder passionately if you can get the two to meet in the middle.

It is not long before you begin to feel the creature's struggles slowing down.  [if ((player.cor < 80))]Feeling merciful you extract yourself from the creature, flipping it unto a nearby rock as it begins to regain consciousness.  Before it realizes what you are doing your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] is prodding at its [monster asshole], then sliding quickly between its cheeks.  The amount of slobber over you is more than enough lubricant.  You groan in pleasure as it gives a slight squeal, then proceed to finish yourself off in the once-tight orifice.

[if ((1 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((1 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((1 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp][else]You groan in pleasure and slide your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] even deeper down the creature's throat, until you can feel its head against your [if (hasBalls())][balls].

[else]groin.

[/if][if ((3 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((3 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((3 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if]A guttural moan escapes your mouth as you realize the creature has completely passed out underneath you.  [if (hasFuckableNipples())]Shoving your fingers deep into your [nipple]s[else]With a fierce tug on your [nipple]s[/if]you begin to cum deep and directly into the imp's stomach and [monster asshole].  [if ((cumQ() > 250))]Beneath you the creature's belly is distending more and more, and you can feel some of the overflowing cum filling back out until it is pouring out of the creature's unconscious mouth and overstretched ass, forming a spermy pool beneath it.[/if]With on last grunt you begin extracting the tentacles back out, almost cumming again from the tightness around them.  You give your [$ desc('cock', findCockWithType("TENTACLE", 2, 24, -(1), "length"))] one last shake over the creature's face before trotting away satisfied and already thinking about the next creature you might abuse.[do fx sexReward("Default", "Dick", true, false)][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.c_oim_tenta_3"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:445"
todo: 0
---
With an evil smile you wait for the creature's mouth to touch one of your tentacles before the other two snake their way down and wrap themselves around the imp's thighs.  With a tug the creature is pulled off of its feet and upside down, its eyes widening in a mixture of fear and debased lust as it sees your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] undulating in front of it.  You slowly move the tentacle up as your other cocks forcefully tug its legs apart, and then playfully begin sliding yourself over the imp's small cheeks.

Licking your lips in anticipation you begin pushing your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] into the imp's [monster asshole] while listening to the mewling sounds coming from beneath you.  You take your time as you push in, seeing no need to rush yourself as you feel the creature gaping more and more.  Once you bottom out you reach down and grab the creature's arms, securing it firmly against your belly as you break into a trot.  The sensation of the imp's [monster asshole] bouncing around your [$ desc('cock', findCockWithType("TENTACLE", 1, 24, -(1), "length"))] is intense, and you ride harder until you know you are close to the edge.  Quickly, you slow down and drape the creature over a nearby boulder, using your hands and tentacles to pin it to the harsh surface, and then your mighty legs push you forward even deeper into the creature's bowels.  The shriek should be audible pretty far in this area, and you groan in debased pleasure thinking it might draw someone else for you to rape or be raped by.  Grunting slightly you begin pushing into the imp even harder just to generate more loud sex-noise.  [if ((biggestTitSize() >= 0))]One of your hands releases it and begins playing with your [allbreasts][if (hasFuckableNipples())] and fingering your [nipple]s[/if] as you drool slightly in absolute pleasure.  [/if]When the creature's noises lessen and all you can hear is the sloppy sounds of its ass being fucked you push yourself in a single mighty heave, grinding the creature into the rock and eliciting one last scream that pushes you over.

[if ((1 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((1 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((1 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if][do fx sexReward("Default", "Dick", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.centaur_on_imp_female"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:466"
todo: 0
---
[if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if]As the imp lays beaten its hands stroke its [monster cockshort] as its eyes look over you in the hope that you might abuse it in some manner.  You lick your lips as you stare at the large member and turn around to display your [vag].  [if ((vaginalLooseness(0) <= 3))]With a lascivious grin the imp hops forward, gripping your flanks as it drives its member forward into your [vag].  [if (isVirgin(0))]You cry out as your virginal pussy is torn open by the massive member, and the creature cries out in pleasure as it realizes what it has taken from you.  [else][if ((vaginalCapacity() < monster_cockArea(0)))]It groans in delight at your incredible tightness and shoves itself forward even harder.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() <= (monster_cockArea(0) * 1.25))))]It makes a pleased sound as it slides deeply into your [vag].  [/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.25)))]Its dick slides easily and slopping noises start sounding from your backside.  Part of you wishes that its large member was larger still, as your mind drifts to some of the monstrous cocks that have penetrated you in the past.  [/if][/if]When the creature completely bottoms out inside of you, you begin trotting forward with a wicked grin.  The creature's hands grasp your flanks desperately, and its [monster cockshort] bounces inside your [vag], adding to your sensation.  The movement is causing the imp to push himself even harder against you as it tries to not fall off, and it is all you can do to keep an eye on where you are going.  Soon you can feel the imp's sperm filling your [vag] and overflowing even as your cunt-muscles try to milk it of all of its seed. Unsatisfied you begin to speed up as you use its [monster cockshort] to bring about your own orgasm.  The small creature is unable to let go without hurting itself.  It hangs on desperately while you increase the pace and begin making short jumps to force it deeper into you.  The feeling of sperm dripping out and over your [clit] pushes you over and cry out in intense pleasure.  When you finally slow down and clear your head the imp is nowhere to be seen.  Trotting back along the trail of sperm you left behind you find only its small satchel.[do fx cuntChange(monster_cockArea(0), true, true, false)][do fx sexReward("cum", "Vaginal")][do goto @camp][else]With a lascivious grin the imp hops forward, gripping your flanks as it drives its member forward into your [vag].  While you might have considered him large before you came to this place, the sensation is now merely pleasant, and you can't help but groan in slight disappointment.  [if ((player.cor >= 50))]You take comfort in knowing that at least there is a cock inside of you, and that soon it will be filling you with its seed.  Perhaps it might even impregnate you!  [/if]The imp seems to have shared your initial annoyance, and suddenly you feel strange and harsh objects prodding your [vag] near where you are being penetrated.  Suddenly you feel yourself being forced open even wider, and you feel almost as if you are getting kicked inside of your pussy.  A second object touches near where the first had entered, and you quickly brace yourself against a nearby tree.  The second jolt is even harder, feeling as if your cervix is getting stomped.  You howl out in pain as your pussy is virtually torn open, the imp using your tail to leverage not only his [monster cockshort] but also his legs inside your [vag].  [if ((player.cor < 80))]Tears pour out of your eyes, and you are sure you must be bleeding slightly, [/if][if ((player.cor < 50))]and you hang on to the tree, afraid of the pain from even the slightest movement.  [else]and you hang on to the tree, grunting like a rutting animal as you delight in the intense pain.  [/if][if ((player.cor >= 80))]You howl out in pain and pleasure, bucking and hoping to intensify the sensation, hurling enticements and insults at the imp like a slut.  [/if][if (((player.cor >= 50) && (biggestTitSize() >= 2)))]You release the tree as you begin playing with your [allbreasts][if (hasFuckableNipples())] and shoving your fingers into your [nipple].  [else].  [/if][/if]The imp is pushing deeper and deeper and in moments you cry out again as you feel first its hooves and then its [monster cockshort] tearing open your cervix and bottoming out in your womb.  [if ((analCapacity() >= 35))]When the imp realizes it cannot go any further you feel its hands against your asshole, and your eyes go wide in realization of what it is planning on doing.  Lubed up by your now drooling juices, the fist pushes hard into your [asshole], shoving past your ring-muscles.  [if (((analLooseness() < 4) && (player.cor < 80)))]Your howl of pain leaves your throat raw.  [else]Your howl of perverse pleasure leaves your throat raw.  [/if][/if]

It is a relief when you feel the creature's sperm filling your womb and lubricating your raw cervix, your own body is wrecked by an intense orgasm while it breeds you.  You pass out, waking up to find that the imp has slipped out of you and is lying unconscious and coated completely in a mixture of your juices and his own. After looking for anything you might be able to take away from him, you limp away and [if ((player.cor < 80))]promise to yourself that you will not do that again.[else]find your cunt juices already dripping down your legs in anticipation of doing this again.[/if][do fx sexReward("cum", "Vaginal")][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.centaur_on_imp_results"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:536"
todo: 0
---
[if ((0 == 1))][if ((cumQ() >= 250))][if ((cockType(0) != "DOG"))]Soon the amount is overflowing from the abused [monster asshole], dripping between you with no sign of stopping as you continue thrusting yourself into the imp.  [else]Soon the abused [monster asshole] is full to the brim, though your knot keeps any from escaping while more and more pumps in.  Soon the creature's belly is distending, and the imp is gasping wordlessly. [/if]When your [$ desc('cock', 0)] finally emerges a torrent of cum follows out of the distended hole and covering the back of the creature's legs.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and lapping at a pool of your semen.[else]With a last thrust into the cum receptacle you begin slowing down, even as its own [monster cockshort] spills its seed over the ground.  [if ((cockTotal() == 2))]Your other cock drenches the imp's back with its own secretions that immediately start dripping down its sides.  [/if][if ((cockTotal() > 2))]Your other cocks release their cum all over the creature's back and sides, leaving it a glazed mess.  [/if]You leave him panting and draped over the mossy boulder in a pool of your joint cum.[/if][else][if ((0 == 2))][if ((cumQ() >= 250))]The imp's eyes widen in at the amount pouring in, and gobs of sperm begin overflowing down its chin.  [if ((cumQ() >= 500))]No matter how fast it is swallowing it does not seem to be enough, and soon its belly is distended and its skin is covered in a thick coating of cum.  [/if][/if]Sated you trot away and leave the creature licking its lips and fingers, its eyes following you with lustful cunning.[else][if ((0 == 3))][if ((biggestTitSize() >= 2))]As the sensations intensify you reach up and begin massaging your [breasts] and playing with your [nipple]s.  [if (hasFuckableNipples())][if ((biggestLactation() >= 1))]Milk streams out from your [nipple]s as if they had been recently filled with dripping cum.  [else]Your fingers slide faster and faster into your [nipple]s even as the imp begins to stroke itself under you.  [/if][else][if ((biggestLactation() > 0))][if ((biggestLactation() <= 1))]Beads of milk begin to drip down your chest and occasionally spurt outward.  [else]Milk pours out of your [breasts] and streams down your body.  [/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "imp_scene.oral_give"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:607"
todo: 0
---
[if ((player.cor < 30))]You look furtively at the imp's [monster cock] as the creature masturbates shamelessly on the ground in front of you.  Unable to help yourself, you trot closer and closer, leaning in to get a better look at his giant member.  A lustful part of you wonders what the dripping pre-cum would taste like against your tongue.[else][if ((player.cor < 50))]You look lustfully at the imp's [monster cock] as the creature masturbates shamelessly on the ground in front of you.  Licking your lips in anticipation you walk closer, lowering your head to better inspect it.[else]Your grin betrays your lust as you watch the imp masturbate his [monster cock] shamelessly on the ground.  Your hands already drift over your body as you trot over and grab a hold of his [monster cock], bringing it to your eager lips.[/if][/if]

The imp's eyes shoot open as his hands grab a hold of your [hair], and he pulls his member against your lips.  With your guard down, images of fellating the [monster cock] fill your mind with overwhelming intensity.  The visions cause your jaw to fly open without any trace of your own volition, and suddenly the [monster cock] is forcing his way to the back of your throat.  [if ((player.cor < 40))]Your gag reflexes are trying desperately to kick in, serving only to massage the [monster cock] as the creature makes guttural noises and pushes his self even deeper.[else][if ((player.cor < 70))]Though it takes you a moment to get adjusted to the intrusion, soon you are able to relax your throat like an expert cock-swallower, taking it even deeper.[else]You moan around the creature's [monster cock], opening your throat as your eyes plead with it to fuck your mouth-hole even deeper.[/if][/if]

The creature's pre-cum tastes more like brimstone than salt, and yet something about it inflames you as it pools in your mouth and pours down your throat.  [if ((player.cor < 30))]It is disgusting to let this substance inside your body, but the images keep you from resisting.[else][if ((player.cor < 60))]The corrupt fluids seem unusual, but something about the lewd act makes them more than worthwhile, and you take some delight in knowing they are filling your body.[else][if ((hasCock() || hasVagina()))][if (hasVagina())]Your [pussy] starts drooling juices [if (hasCock())], and your [cock] grow[if ((cockTotal() == 1))]s[/if] rock hard [/if][else]Your [cock] grow[if ((cockTotal() == 1))]s[/if] rock hard [/if]as you feel the corrupt fluids flowing throughout your body.[/if][/if][/if]

Without even having to think about it, you reach out and [if ((player.str < 80))]stroke his [monster cock], trying to milk more of it into you[if ((player.cor >= 80))] as you shove a finger into his [monster asshole][/if][else]pick up the imp with one hand, your other hand stroking his [monster cock] and trying to milk more of it into you[if ((player.cor >= 80))] then shoving a finger into his [monster asshole] and using the new form of grip to move the creature into and out of your mouth-hole[/if][/if].

In only a few minutes the creature begins to lose his ability to resist your [if ((player.cor < 30))]tight[else][if ((player.cor < 60))]skilled[else]eager[/if][/if] throat and begins to pour massive amounts of corrupt cum into your stomach.  [if (((player.cor >= 60) && (player.cor < 79)))]As much as you love having your stomach filled with sperm, you quickly pull the imp back so that some of it might land on your tongue for you to savor.  The excessive cum is soon dripping down your lips, no matter how fast you try to swallow.[else][if ((player.cor >= 80))]As much as you love having your stomach filled with sperm, a perverse thought fills you, and you pull the creature out, [if ((player.str < 80))]holding the creature over your head as [else]you guide his [monster cock] to liberally coat your face [if (hasBreasts())]and [allbreasts] [/if][/if][/if][/if]you lick your lips clean of the creamy mess as you put down the now unconscious Imp and give it a look-over for valuables.[if ((player.cor >= 80))]  As you trot back the way you have come you idly trace a finger through the dangling sperm, hoping someone might see what a slut you have become. Though if you have to clean it off, you can always get more.. perhaps from an even more copious source.[/if][do fx sexReward("cum", "Lips")][do fx refillHunger(50)][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.anal_receive"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:673"
todo: 0
---
As you watch the imp stroking his [monster cock], you find it difficult to resist the urge to feel that massive member sliding into your body.  Slowly you trot closer, turning around to display your rear to the creature.  [if (hasVagina())][if ((player.cor < 30))]Your [pussy] is already drooling in anticipation of the cum it is about to receive, though to your surprise you feel the imp's [monster cock] bumping slightly above it.  You try to turn and stop it, but the creature pushes deep past your anal muscles before you have a chance.[else][if ((player.cor < 50))]Your [pussy] is already drooling in anticipation of the cum it is about to receive, though to your surprise you feel the imp's [monster cock] bumping slightly above it. You brace yourself in anticipation and slight trepidation, delighting in the perversion you are about to take part in.[else]Though your [pussy] is dripping at the chance at being bred, you feel like you would like somehing a lot more raw.  Breathlessly you beg it to fuck your [asshole], debasing yourself and lowering yourself to the ground so you can be as accessile as possible. You moan like a slut in anticipation of feeling a cock shoved deep into your [asshole], [if (hasBreasts())]gripping your nipples hard[else]raking your body with your nails[/if]as you try to keep from biting through your lips.[/if][/if][else][if (hasCock())]Your [cocks] harden in anticipation[else]You rake your nails over your sides in anticipation[/if] as you feel the creature prepare to mount you, his [monster cock] pressing up against your [asshole].[/if]

[if (((player.cor >= 30) && (player.cor < 50)))]As the imp slowly pushes into your [asshole], you moan in animalistic pleasure.  [else][if ((player.cor >= 50))]When you begin to feel your [asshole] being distended you cry out and beg it to shove it harder, faster, to take your asshole as roughly as it can!  [/if][/if][if ((analCapacity() < monster_cockArea(0)))]The sheer size of the [monster cock] tears your anus open, sending streams of pain into you as you cry out in agony.  [do fx buttChange(monster_cockArea(0), true)][/if]The imp grunts as it ruts your [asshole], and you can feel it bumping deeply against your bowels.  After a few minutes the initial pain is gone, and you find yourself making bestial sounds along-side the overly-endowed creature.  You long to feel his cum filling you to overflowing, and break into a slight trot that causes the small imp to bounce around inside of your tightening asshole.  The combination of movement, grip, and his own furious thrusting seems to push it over the edge, and you can feel jets of sperm shooting deeply into you, sending you into your own anal orgasm.  Used to the limit, the imp slides out of you and drops to the ground, barely conscious.[if ((player.cor >= 80))]

Grinning at the perversity, you lower yourself down and take his dirty [monster cock] into your mouth, cleaning it thoroughly as you enjoy the mixture of your juices.  Your intense sucking and stroking causes a few last spurts of cum to fly out, and you pull the imp out lock enough to shoot the gouy mess over your face and hair while you swallow what was already in your mouth.[/if][do fx sexReward("cum", "Anal")][do stat cor += 3][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.nip_fuck_big"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:707"
todo: 0
---
As the imp falls to the ground, furiously masturbating his [monster cock] you smile in delight, your [nipples] already beginning to grow wet[if ((biggestLactation() > 2))] with the massive flow of milk pouring out of them.[else].[/if]

You approach the little Imp at an eager trot, lowering yourself down and encasing his [monster cock] in your [breasts].  His eyes fly open and stare in wicked delight at what it sees, quickly reaching out and beginning to fondle and finger your [nipples].  Unable to resist anymore, you press the opening of one of your [breasts] against the tip of the [monster cock].  If the creature is confused it does not show it, shoving his dick quickly and hard into your tit.

Pain shoots through you as you feel the [nipples] being forced to widen by the imp's massive tool, and you let out a slight scream.  Without missing a beat the creature wraps his hands around your [breasts] and begins thrusting liberally into it as if your tit was nothing more than a giant and perverted fuck-toy.  Seeing no point in arguing with the perception, you reach over and start shoving your own finger into your other [nipples], crying out as you urge the imp to use your [breasts].  Part of you longs to feel the imp's thick and corrupted cream filling your tit-hole, [if ((player.cor < 80))]and you begin moving your breast in circles around the thrusting member.[else] and you lower your breast against a rock, letting the imp squish your breast under his weight, grinding it into the rough stone as it continues to fuck it.[/if]

The imp seems to really enjoy this and after a few more minutes of intense pleasure it begins pouring his cum inside of your chest.  Without anywhere to go the cum pours back out, mixed with torrents of milk that are being stimulated out of you. Exhausted the imp falls to the ground, [if ((player.cor < 30))]leaving you frustrated.[do fx slimeFeed()][do stat cor += 3][do goto @camp][else][if ((player.cor < 50))]before it can see you bringing your nipples to your mouth and sucking on the spermy mixture until you bring yourself to orgasm.[else]before it can see you bringing your nipples to your mouth.  You suck hard to get to as much of his sperm as you can, shoving your tongue deep into yourself and digging around wih your fingers.  When this is not enough to bring you to orgasm you slap and bite your [nipples], crying out as the intensity and perversion finally proves enough to push you over the edge.[/if][do fx sexReward("cum", "Lips")][do fx refillHunger(20)][do stat cor += 5][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.are_imps_lactose_intolerant"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:739"
todo: 0
---
You advance on the masturbating imp, baring your [allbreasts] and swinging them from side to side. The little creature watches them, mesmerized as he masturbates his foot-long erection.

You sit down in front of the little creature and grab ahold of his hair. The imp squeals slightly in pain before his cries are silenced with a [nipple].  It fills his mouth as he yields, defeated. At once, he starts to drink down as much of your milk as he can.

After a moment, he takes one of his hands off his large member and puts it against your [breasts] to steady himself as he continues to nurse. You give a pleased sigh and simply bask in the sensations of pleasure that being nursed gives you.  You ruffle the little imp's hair affectionately. "*These creatures are so much nicer to be around when they just take their minds off their cocks,*" you think as you see his other hand relax and stop rubbing his swollen, demonic member.

You feel the imp's mighty gulps start to slow down until he lets out a sigh of relief. While imps may be small, they're very hungry creatures. Your [nipple] slips out of the imp's mouth, and you gently lay it down on the ground. It gives a few gentle burps before dozing off; you can see that the imp's erection has retracted, and its belly has expanded significantly. You smile to yourself and, feeling fully satisfied, you stand up.[do stat lib += 0.2][do stat lust += -(50)][do fx sexReward("Default", "Tits", true, false)][do fx sexReward("Default", "Nipples", true, false)][do fx milked()][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_gang_gets_whooped"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:756"
todo: 1
---
With the imps defeated, you check their bodies for any gems before you go back to sleep.[do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_gangabanga_explosions"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Get Swarmed", "goto": "imp_scene.imp_gangabanga_explosions__get_swarmed", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_scene.imp_gangabanga_explosions#1:0\", 16)) || (roll(\"imp_scene.imp_gangabanga_explosions#1:1\", 3) == 0)))) && ((!(isTaur()) && hasVagina()))"}, {"label": "Tag Team", "goto": "imp_scene.imp_gangabanga_explosions__tag_team", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_scene.imp_gangabanga_explosions#1:0\", 16)) || (roll(\"imp_scene.imp_gangabanga_explosions#1:1\", 3) == 0)))) && (!(isTaur()))"}, {"label": "Get Pinned", "goto": "imp_scene.imp_gangabanga_explosions__get_pinned", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_scene.imp_gangabanga_explosions#1:0\", 16)) || (roll(\"imp_scene.imp_gangabanga_explosions#1:1\", 3) == 0)))) && ((isTaur() && hasVagina()))"}, {"label": "Tied To Log", "goto": "imp_scene.imp_gangabanga_explosions__tied_to_the_tree", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_scene.imp_gangabanga_explosions#1:0\", 16)) || (roll(\"imp_scene.imp_gangabanga_explosions#1:1\", 3) == 0)))) && (isTaur())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:763"
todo: 1
---
[do fx slimeFeed()]
**You sleep uneasily. A small sound near the edge of your camp breaks into your rest, and you awaken suddenly to find yourself surrounded by [themonster]**!

[if (fn("camp.sleepInCabin"))]You look at the door to see that it's open. Shit. You've forgottten to lock the door before you went to sleep!

[/if][if (((sqrt((player.inte + player.spe)) >= roll("imp_scene.imp_gangabanga_explosions#1:0", 16)) || (roll("imp_scene.imp_gangabanga_explosions#1:1", 3) == 0)))]The imps stand anywhere from two to four feet tall, with scrawny builds and tiny demonic wings. Their red and orange skin is dirty, and their dark hair looks greasy. Some are naked, but most are dressed in ragged loincloths that do little to hide their groins. They all have a [monster cock] as long and thick as a man's arm, far oversized for their bodies. Watching an imp trip over its [monster cock] would be funny, if you weren't surrounded by a horde of leering imps closing in from all sides...

You quickly get up in time to ready your [weapon]! It's a fight![do combat monster][else]Well, this is bad. Each **member of the horde will take his reward anyway... if so, maybe you could enjoy this too?**

[/if]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_alraune"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1370"
todo: 0
---
You sink to the ground, too overcame by lust and desire to fight. The imp smiles, a wicked look glinting in his eyes. He drops his loincloth to reveal a hardening cock. Your eyes bulge a bit as it grows... and grows... and grows! That imp has a twelve-inch cock... and he’s walking towards you.[if (isLiliraune())] Your twin sister can’t help but rub her pussy in anticipation the moment she sees this.

"*Woah sis, he looks well-equipped. You get fucked or I get fucked?*"

"*What are you saying we obviously BOTH get fucked, there’s no way I’m missing on this!*"

[/if]Your [if (isLiliraune())]two muffs [else]muff [/if]practically [if (isLiliraune())]juice themselves [else]juices itself [/if]in anticipation, and you find yourself spreading away your 12 vine-like tentacle stamens in preparation so to properly give enough space for the tiny walking cumpump to jump into your [if (isLiliraune())]communal [/if]bath.

[if (isLiliraune())]At first, he’s unsure who to fuck first then [else]He [/if]smiles as he presses his cock against your twat. Your lust-driven mind is speechless, leaving you panting and moaning like a whore. He plunges in violently, ramming his demonic dong into the hilt, leaving you gasping in pain and surprise. He leaves it there, giving you a second to get used to him, and then begins fucking you hard, slapping your ass every few thrusts to remind you who is in charge.[if (isLiliraune())]Your frustrated twin, unable to join in on the action, sticks to masturbating to the show until it’s her turn.[/if]

The rough fucking becomes more and more pleasurable as time passes and [if (isLiliraune())]your twin finally gets an idea as she begins[else]you begin[/if] to also stroke your pre-slicked, squirming cock-stamens along with each plunge he takes in your fuck-hole, in order to increase the pleasure. You feel yourself clench around him as your many sexual organs achieve release, erupting spurts of cum as your cunt gets to milking the demon’s cock like your life depended on it. The imp’s unholy cock explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption. You swoon, feeling it fill your womb and distend your belly as the imp’s orgasm fills you with an unnatural quantity of corrupted semen.[if (isLiliraune())]Your twin seeing a signal there, grabs him and takes her turn.[/if]

[if (isLiliraune())]Several minutes of fucking later, he[else]He[/if] pulls his dick free, and you[if (isLiliraune())]r sister[/if] flop[if (isLiliraune())]s[/if] back on[if (isLiliraune())] her[else] your[/if] back, cum flowing out into the nectar from[if (isLiliraune())] your[else] her[/if] well-fucked hole.[if (isLiliraune())] You’ve been masturbating your vine all the while and cum has splashed everywhere.[/if] You hope you will [if (isLiliraune())] both[/if] become pregnant but promptly lose consciousness before you can contemplate the prospect any further.[do fx knockUp("PREGNANCY_ALRAUNE", "INCUBATION_ALRAUNE")][do fx sexReward("cum", "Vaginal")][if (isLiliraune())][do fx sexReward("cum", "Vaginal")][/if][do fx sexReward("Default", "Dick")][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_bimbo"
npc: "imp_scene"
image: "imp-loss-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1429"
todo: 0
---
You sink to the ground, assuming a position that feels all too natural to you now, leaning forward to let your [allbreasts] hang down slightly. The imp looks you up and down, wickedly eyeing your ready, slightly open lips. He drops his loin-cloth to reveal a hardening cock. Your eyes bulge as it grows larger... and larger... and larger! The imp's cock finally bulges to a full twelve inches... and it's moving closer. You struggle to think... but you just can't! You want that in your mouth, like, so bad!

Your [vag] drips in anticipation, and you find yourself involuntarily moving your knees farther apart to prepare yourself to be filled. He smiles and presses his cock against your [vag], pushing you back to get a better angle. You try to make words, but your brain can only think of so much at once! Right now, it's thinking of cock, which, naturally, makes you open your mouth and let out a slutty moan.

The imp pushes into you violently, ramming his cock in to the hilt, leaving you gasping in pain and surprise. He leaves it in your slutty pussy, giving you a second to... oh who is he kidding... he can tell by your air-headed look that you've done nothing but take cocks your whole life. He fucks you hard, slapping your [butt] to remind you who is in charge. You can't help but think about, like, how you just love it when a man takes charge. Less thinking![do fx cuntChange(12, true, true, false)]

The rough fucking becomes more and more pleasurable as time goes on. You moan air-headedly with each thrust, hips squeezing around the demon-cock- loving the feeling of his fullness. Before long you can't help but cum all over him, your vagina locking around his cock like a vice, muscles rippling, milking him for his cum. The imp's prick explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption. You swoon, feeling it fill your womb and distend your belly as the imp's orgasm fills you with insane amounts of cum.

With a sigh, he pulls his dick free, and you flop down, cum leaking out onto the ground from your well-fucked hole. If you could, like, focus at all, you'd totally be worrying about being, like, pregnant or whatever. But you lose consciousness.[if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][do fx sexReward("cum")][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_you"
npc: "imp_scene"
image: "imp-loss-female-fuck"
gates: []
effects: []
choices: [{"label": "Vaginal", "goto": "imp_scene.imp_rapes_you__vaginal", "if": "(((!(isAlraune())) && !((((perk.BimboBrains || perk.FutaFaculties) && !(isTaur())) && hasVagina()))) && ((player.lust >= maxOverLust()))) && (hasVagina())"}, {"label": "SuckHim", "goto": "imp_scene.imp_rapes_you__suck_him_male", "if": "(((!(isAlraune())) && !((((perk.BimboBrains || perk.FutaFaculties) && !(isTaur())) && hasVagina()))) && ((player.lust >= maxOverLust()))) && (hasCock())"}, {"label": "Anal", "goto": "imp_scene.imp_rapes_you__ass_fuck", "if": "(((!(isAlraune())) && !((((perk.BimboBrains || perk.FutaFaculties) && !(isTaur())) && hasVagina()))) && ((player.lust >= maxOverLust())))"}, {"label": "UrethraFuck", "goto": "imp_scene.sprocket_imp", "if": "(((!(isAlraune())) && !((((perk.BimboBrains || perk.FutaFaculties) && !(isTaur())) && hasVagina()))) && ((player.lust >= maxOverLust()))) && (((cockTotal() >= 1) && (thickestCockThickness() >= 4)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1444"
todo: 0
---
[if (isAlraune())]You sink to the ground, too overcame by lust and desire to fight. The imp smiles, a wicked look glinting in his eyes. He drops his loincloth to reveal a hardening cock. Your eyes bulge a bit as it grows... and grows... and grows! That imp has a twelve-inch cock... and he’s walking towards you.[if (isLiliraune())] Your twin sister can’t help but rub her pussy in anticipation the moment she sees this.

"*Woah sis, he looks well-equipped. You get fucked or I get fucked?*"

"*What are you saying we obviously BOTH get fucked, there’s no way I’m missing on this!*"

[/if]Your [if (isLiliraune())]two muffs [else]muff [/if]practically [if (isLiliraune())]juice themselves [else]juices itself [/if]in anticipation, and you find yourself spreading away your 12 vine-like tentacle stamens in preparation so to properly give enough space for the tiny walking cumpump to jump into your [if (isLiliraune())]communal [/if]bath.

[if (isLiliraune())]At first, he’s unsure who to fuck first then [else]He [/if]smiles as he presses his cock against your twat. Your lust-driven mind is speechless, leaving you panting and moaning like a whore. He plunges in violently, ramming his demonic dong into the hilt, leaving you gasping in pain and surprise. He leaves it there, giving you a second to get used to him, and then begins fucking you hard, slapping your ass every few thrusts to remind you who is in charge.[if (isLiliraune())]Your frustrated twin, unable to join in on the action, sticks to masturbating to the show until it’s her turn.[/if]

The rough fucking becomes more and more pleasurable as time passes and [if (isLiliraune())]your twin finally gets an idea as she begins[else]you begin[/if] to also stroke your pre-slicked, squirming cock-stamens along with each plunge he takes in your fuck-hole, in order to increase the pleasure. You feel yourself clench around him as your many sexual organs achieve release, erupting spurts of cum as your cunt gets to milking the demon’s cock like your life depended on it. The imp’s unholy cock explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption. You swoon, feeling it fill your womb and distend your belly as the imp’s orgasm fills you with an unnatural quantity of corrupted semen.[if (isLiliraune())]Your twin seeing a signal there, grabs him and takes her turn.[/if]

[if (isLiliraune())]Several minutes of fucking later, he[else]He[/if] pulls his dick free, and you[if (isLiliraune())]r sister[/if] flop[if (isLiliraune())]s[/if] back on[if (isLiliraune())] her[else] your[/if] back, cum flowing out into the nectar from[if (isLiliraune())] your[else] her[/if] well-fucked hole.[if (isLiliraune())] You’ve been masturbating your vine all the while and cum has splashed everywhere.[/if] You hope you will [if (isLiliraune())] both[/if] become pregnant but promptly lose consciousness before you can contemplate the prospect any further.[do fx knockUp("PREGNANCY_ALRAUNE", "INCUBATION_ALRAUNE")][do fx sexReward("cum", "Vaginal")][if (isLiliraune())][do fx sexReward("cum", "Vaginal")][/if][do fx sexReward("Default", "Dick")][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp][else][if ((((perk.BimboBrains || perk.FutaFaculties) && !(isTaur())) && hasVagina()))]You sink to the ground, assuming a position that feels all too natural to you now, leaning forward to let your [allbreasts] hang down slightly. The imp looks you up and down, wickedly eyeing your ready, slightly open lips. He drops his loin-cloth to reveal a hardening cock. Your eyes bulge as it grows larger... and larger... and larger! The imp's cock finally bulges to a full twelve inches... and it's moving closer. You struggle to think... but you just can't! You want that in your mouth, like, so bad!

Your [vag] drips in anticipation, and you find yourself involuntarily moving your knees farther apart to prepare yourself to be filled. He smiles and presses his cock against your [vag], pushing you back to get a better angle. You try to make words, but your brain can only think of so much at once! Right now, it's thinking of cock, which, naturally, makes you open your mouth and let out a slutty moan.

The imp pushes into you violently, ramming his cock in to the hilt, leaving you gasping in pain and surprise. He leaves it in your slutty pussy, giving you a second to... oh who is he kidding... he can tell by your air-headed look that you've done nothing but take cocks your whole life. He fucks you hard, slapping your [butt] to remind you who is in charge. You can't help but think about, like, how you just love it when a man takes charge. Less thinking![do fx cuntChange(12, true, true, false)]

The rough fucking becomes more and more pleasurable as time goes on. You moan air-headedly with each thrust, hips squeezing around the demon-cock- loving the feeling of his fullness. Before long you can't help but cum all over him, your vagina locking around his cock like a vice, muscles rippling, milking him for his cum. The imp's prick explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption. You swoon, feeling it fill your womb and distend your belly as the imp's orgasm fills you with insane amounts of cum.

With a sigh, he pulls his dick free, and you flop down, cum leaking out onto the ground from your well-fucked hole. If you could, like, focus at all, you'd totally be worrying about being, like, pregnant or whatever. But you lose consciousness.[if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][do fx sexReward("cum")][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp][else][if ((player.lust >= maxOverLust()))]The imp is going to use his gigantic dick anyway, but you probably can provide a hint *where* he can put it.

[else]
**You fall, defeated by the imp!**
The last thing you see before losing consciousness is the creature undoing its crude loincloth to reveal a rather disproportionately-sized member.[/if][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_you2"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1550"
todo: 0
---
**You fall, defeated by the imp!**
The last thing you see before losing consciousness is the creatures stating to argue over something, after undoing their crude loincloth to reveal a rather disproportionately-sized members.[do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.noogais_nipple_rape"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1557"
todo: 0
---
You slowly walk over to the masturbating imp, your [hips] and [butt] swaying suggestively with every step.

Shedding your clothes you push the imp to the ground and straddle him, keeping his hands away from his twitching pecker while you quickly tie him up with his own loincloth.  The lust-addled demon utterly incapacitated, you start to use both of your hands to toy freely with your slimy nipple-holes, as well as your [if (hasCock())][$ desc('cock', 0)][/if][if ((hasCock() && hasVagina()))] and [/if][if (hasVagina())][vag][else][if ((gender() == 0))][asshole][/if][/if].

You gently insert a single digit into one of your nipple-cunts, [if ((lactationQ() >= 1000))]unleashing a torrent of thick, creamy milk and [else][if (((lactationQ() >= 50) && (biggestLactation() >= 1)))]releasing a steady trickle of warm milk and [/if][/if]lust-induced sex juice onto the imp's lap; your other hand instinctively moves down to stroke your [if (hasCock())]rock-hard cock[if (hasVagina())] and [/if][/if][if (hasVagina())]dripping wet pussy[/if][if ((gender() == 0))][asshole][/if], teasing him with a lewd moan as your head rolls back in sexual ecstasy.[if (flag.SILLY_MODE_ENABLE_FLAG)]  The imp is sickened, but curious.[/if]

You continue finger-fucking your nipple, becoming more and more aroused as the imp gets harder and harder from watching the exotic display before him.  You soon tire of watching the imp squirm beneath you, desperate for sexual relief; you slowly move your hand away from your groin, reaching down towards his crotch, and start to toy with his apple-sized balls, fondling and squeezing them roughly.  You casually slip a second finger into your wet nipple-hole, stretch it out teasingly, and hold the gaping orifice in front of the imp's face, giving him a good view of the inside of your freakish, wet nipple-cunt.

[if ((player.cor >= 66))]"*Mmm, wouldn't you just love to stick your fat cock into this sopping wet hole, and cum deep inside my [chest]?*"  You whisper huskily into his ear, sliding your fingers away from his balls and up along the underside of his aching dick, teasing every inch of it until you reach his swollen head and start rubbing your finger around his glans in small circles.  The imp is panting heavily, his eyes firmly locked on your [if ((biggestLactation() < 1))]wet[else]milky[/if], bucking his hips upwards in desperation.

[/if]Deciding that the poor bastard has suffered enough, you guide your stretched [nipple] down to his quivering member and hold it over the tip for a moment.  The imp groans in frustration, feeling the heat of your slutty juices dripping down onto his aching rod and overfull testes, making him even more desperate to drive deep into your waiting breast.  Without warning, you forcefully shove your breast onto his swollen fuckstick, [if ((biggestTitSize() <= 4))]bottoming out halfway on his immense dick.[else]only stopping when the flesh of your immense mammary bumps into his quaking ballsack.[/if]

You shudder in ecstasy as you rise off of his drenched girth; your nipple-hole is slick with arousal, making it easier for you to slide back down until [if ((biggestTitSize() <= 4))]you feel his swollen cock bottom out, your petite breast unable to swallow any more of his throbbing maleness[else]his swollen cock and desperately filled balls are entirely engulfed in tit-flesh[/if].  Eventually the imp starts timing his thrusts with your movements, and soon the two of you are working in a steady rhythm - thrust, retract, thrust, retract.  Minutes go by as the rhythm slowly builds towards a crescendo, with the only sounds being the lewd schlicking noise of your breast servicing the imp's rod, and the odd moan escaping your lips.  While one hand is furiously jilling off your vacant nipple-slit, the other one is furiously[if (hasCock())] pumping your [$ desc('cock', 0)][else][if (hasVagina())] fingering your hungry baby tunnel[else] fingering your tingling anus[/if][/if].

Eventually the rhythm becomes more sporadic as you, and the imp approach climax; your tongue rolls out of your open mouth, and your toes curl as you feel the imp spasm violently inside you, letting an endless stream of his searing spunk pour directly into your [chest].  The intense heat pushes you over the edge and [if (hasCock())]a [if ((cumQ() < 500))]jet [else][if ((cumQ() < 1000))]geyser [else]volcano [/if][/if]of cum sprays from your [cock] and splatters over both you and the hapless imp[if (hasVagina())], while [/if][/if][if (hasVagina())]your pussy juices spurt out as your [vag] twitches in orgasm[/if][if ((gender() == 0))]your asshole clenches tight on your finger[/if].

You collapse heavily on top of the imp, once again impaling your breast on his still-erect cock.  You lie like this for a few moments until you notice that the imp has dozed off, exhausted by the whole ordeal.  You stand up woozily as a mixture of [if (((biggestLactation() >= 1) && (lactationQ() < 40)))]milk, [/if]fem-spunk and hot demon cum leaks out from your gaping nipple-cunt.

[if ((player.cor > 60))]You thrust your digits into your [nipple] once more, scooping out as much imp jizz as you can reach.  You happily drink up the thick goo, savoring the cloying taste before quickly getting dressed and leaving the imp to slumber.[else]You quickly get dressed and leave the imp to his slumbering, his hands still tied together by his loincloth.[/if][do fx sexReward("cum")][do stat sens += -(3)][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_lord_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1649"
todo: 2
---
[if ((flag.IMP_LORD_MALEHERM_PROGRESS != 1))]A large corrupted imp crosses your path. He flashes a cruel smile your way.  No way around it, you ready your [weapon] for the fight.[do combat ImpLord][else]As you're minding your own business, you spot a large imp.  He is playing with himself, loincloth discarded next to him.  You could make out his cunt, as the result of your breastfeeding session.  However, you notice some difference.  He has a cock instead of clit, perhaps he has partially recovered.  Clearly, he's a maleherm now.  You blush as the imp finally reaches orgasm, his cum and femspunk splattering everywhere.[do stat lust += 20][do flag IMP_LORD_MALEHERM_PROGRESS = 10][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_warlord_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1668"
todo: 1
---
A large corrupted imp crosses your path.  He is wearing armor, unlike most of the imps.  He is also wielding a sword in his right hand.  He flashes a cruel smile your way.  No way around it, you ready your [weapon] for the fight.[do flag TIMES_ENCOUNTERED_IMP_WARLORD += 1][do combat ImpWarlord]

<<<SCENE>>>
---
id: "imp_scene.imp_overlord_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1679"
todo: 1
---
A large corrupted imp crosses your path but he is no ordinary imp.  Glowing veins line his body.  He is clad in bee-chitin armor and he's wearing a shark-tooth necklace.  He is also wielding a scimitar in his right hand.  He must be an Imp Overlord!  He flashes a cruel smile your way.  No way around it, you ready your [weapon] for the fight.[do flag TIMES_ENCOUNTERED_IMP_OVERLORD += 1][do combat ImpOverlord]

<<<SCENE>>>
---
id: "imp_scene.imp_lord_feral_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1690"
todo: 1
---
A large corrupted feral imp crosses your path. He flashes a cruel smile your way while flexing his massive muscles.  No way around it, you ready your [weapon] for the fight.[do flag FERAL_EXTRAS = 2][do combat FeralImps]

<<<SCENE>>>
---
id: "imp_scene.imp_warlord_feral_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1700"
todo: 1
---
A large corrupted feral imp crosses your path.  He is wearing armor, unlike most of the imps.  He is also wielding a sword in his right hand.  He flashes a cruel smile your way while flexing his massive muscles.  No way around it, you ready your [weapon] for the fight.[do flag TIMES_ENCOUNTERED_IMP_WARLORD += 1][do flag FERAL_EXTRAS = 3][do combat FeralImps]

<<<SCENE>>>
---
id: "imp_scene.defeat_imp_lord"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "imp_scene.kill_imp"}, {"label": "Leave", "goto": "@camp"}, {"label": "Sex", "goto": "imp_scene.sex_an_imp_lord", "if": "((player.lust >= 33))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1715"
todo: 0
---
[if ((monster.hp <= 0))]The greater imp falls to the ground panting and growling in anger.  He quickly submits however, the thoroughness of his defeat obvious.[else]The muscular imp groans in pained arousal, his loincloth being pushed to the side by his thick, powerful dick.  Grabbing the useless clothing, he rips it from his body, discarding it.  The imp's eyes lock on his cock as he becomes completely ignorant of your presence.  His now insatiable lust has completely clouded his judgment.  Wrapping both of his hands around his pulsing member he begins to masturbate furiously, attempting to relieve the pressure you've caused.[/if][if ((player.lust >= 33))][else]

You are not aroused enough to rape him.[/if]

<<<SCENE>>>
---
id: "imp_scene.lose_to_an_imp_lord"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "getRapedAsAGirl", "goto": "imp_scene.get_raped_as_a_girl", "if": "((!((gender() == 0))) && !(isAlraune())) && (hasVagina())"}, {"label": "Anal", "goto": "imp_scene.lose_to_imp_lord", "if": "((!((gender() == 0))) && !(isAlraune())) && (hasCock())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1733"
todo: 0
---
[if ((gender() == 0))]Taking a look at your defeated form, [themonster] snarls, "*Useless,*" before kicking you in the head, knocking you out cold.[do fx takePhysDamage(9999)][do goto @camp][else][if (isAlraune())]You sink to the ground, too overcame by lust and desire to fight. The imp smiles, a wicked look glinting in his eyes. He drops his loincloth to reveal a hardening cock. Your eyes bulge a bit as it grows... and grows... and grows! That imp has a twelve-inch cock... and he’s walking towards you.[if (isLiliraune())] Your twin sister can’t help but rub her pussy in anticipation the moment she sees this.

"*Woah sis, he looks well-equipped. You get fucked or I get fucked?*"

"*What are you saying we obviously BOTH get fucked, there’s no way I’m missing on this!*"

[/if]Your [if (isLiliraune())]two muffs [else]muff [/if]practically [if (isLiliraune())]juice themselves [else]juices itself [/if]in anticipation, and you find yourself spreading away your 12 vine-like tentacle stamens in preparation so to properly give enough space for the tiny walking cumpump to jump into your [if (isLiliraune())]communal [/if]bath.

[if (isLiliraune())]At first, he’s unsure who to fuck first then [else]He [/if]smiles as he presses his cock against your twat. Your lust-driven mind is speechless, leaving you panting and moaning like a whore. He plunges in violently, ramming his demonic dong into the hilt, leaving you gasping in pain and surprise. He leaves it there, giving you a second to get used to him, and then begins fucking you hard, slapping your ass every few thrusts to remind you who is in charge.[if (isLiliraune())]Your frustrated twin, unable to join in on the action, sticks to masturbating to the show until it’s her turn.[/if]

The rough fucking becomes more and more pleasurable as time passes and [if (isLiliraune())]your twin finally gets an idea as she begins[else]you begin[/if] to also stroke your pre-slicked, squirming cock-stamens along with each plunge he takes in your fuck-hole, in order to increase the pleasure. You feel yourself clench around him as your many sexual organs achieve release, erupting spurts of cum as your cunt gets to milking the demon’s cock like your life depended on it. The imp’s unholy cock explodes inside you, pumping huge loads of hot demon-seed inside you with each eruption. You swoon, feeling it fill your womb and distend your belly as the imp’s orgasm fills you with an unnatural quantity of corrupted semen.[if (isLiliraune())]Your twin seeing a signal there, grabs him and takes her turn.[/if]

[if (isLiliraune())]Several minutes of fucking later, he[else]He[/if] pulls his dick free, and you[if (isLiliraune())]r sister[/if] flop[if (isLiliraune())]s[/if] back on[if (isLiliraune())] her[else] your[/if] back, cum flowing out into the nectar from[if (isLiliraune())] your[else] her[/if] well-fucked hole.[if (isLiliraune())] You’ve been masturbating your vine all the while and cum has splashed everywhere.[/if] You hope you will [if (isLiliraune())] both[/if] become pregnant but promptly lose consciousness before you can contemplate the prospect any further.[do fx knockUp("PREGNANCY_ALRAUNE", "INCUBATION_ALRAUNE")][do fx sexReward("cum", "Vaginal")][if (isLiliraune())][do fx sexReward("cum", "Vaginal")][/if][do fx sexReward("Default", "Dick")][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp][else]The imp is going to use his gigantic dick anyway, but you probably can provide a hint *where* he can put it.

[/if][/if]

<<<SCENE>>>
---
id: "imp_scene.sex_an_imp_lord"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "FuckHisAss", "goto": "imp_scene.imp_lord_bum_plug", "if": "((player.lust >= 33)) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Get Blown", "goto": "imp_scene.get_blown_by_an_imp_lord", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "Ride Cock", "goto": "imp_scene.female_vag_rape", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Male Dom", "goto": "imp_scene.dominate_m", "if": "(((player.lust >= 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Female Dom", "goto": "imp_scene.dominate_f", "if": "(((player.lust >= 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && (hasVagina())"}, {"label": "Breastfeed", "goto": "imp_scene.feeder_breastfeed_rape", "if": "(((player.lust >= 33)) && (((monster.name != \"imp overlord\") && (monster.name != \"imp warlord\")))) && (!(!(perk.Feeder)))"}, {"label": "...", "goto": "imp_scene.imp_rape_menu", "if": "(((player.lust >= 33)) && (todo(\"sceneHunter.other\")))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1755"
todo: 2
---
You grin evilly and walk towards the defeated corrupted creature.  He doesn't take notice of you even though you're only inches away from him.  You remove your [armor] slowly, enjoying the show the imp is giving you.  But soon it's time for you to have fun too.[if (!(isTaur()))]  You grab his hands, removing them from his [monster cockshort]. This gets his attention immediately, and you grin widely, pinning him to the ground.[else]  You place one of your front hooves on his chest, knocking him onto his back.  He attempts to get back up, but you apply more pressure to his thick, manly chest, until he gasps.  The imp gets the idea quickly and stops masturbating, all of his focus now on you.[/if]

<<<SCENE>>>
---
id: "imp_scene.imp_lord_bum_plug"
npc: "imp_scene"
image: "implord-win-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1781"
todo: 0
---
You grab the muscular creature by one of his long pointed ears, pulling him to his feet. He protests slightly, and gives a slightly defiant snarl of discomfort.  Lucky for him you're in a forgiving mood and ignore his whining.[if ((player.tallness < 72))]  You give a powerful shove and push the imp to his knees.[/if]  You pull the imp's head towards your [hips], forcing his lips against the base of your [$ desc('cock', smallestCockIndex())].  The imp quickly gets the idea and begins to lick and suckle at your [cockhead] expertly.

You pet the top of his smooth head encouragingly, his tongue quickly soaking your length in saliva.  With little encouragement, the imp begins to take your [$ desc('cock', smallestCockIndex())] into his mouth, focusing on milking the head of its delicious precum.  You soon remember what you'd intended to do with the little cock slut, and push him away from your length.  You could swear the imp whimpered in response to this, which makes you grin.

You spin your finger around, signaling the imp to turn around.  His eyes widen in response, clearly understanding what you have intended.  He nervously obeys, spinning around and even crouching forward. The invitation looks incredibly tempting, his hole looks fairly well-used but your arousal keeps you from complaining.

You drape your [$ desc('cock', smallestCockIndex())] between the imp's butt cheeks.  Teasingly you begin thrusting between the muscular cleft of his ass, much to the creature's dismay.  The greater imp whines submissively, desperate for you to enter him.  His [monster cockshort] drools as you tease his ass, creating a small puddle of pre between his hooves.  The poor creature becomes so desperate that he reaches back and spreads his muscular cheeks with his hands.  You catch a small glimpse of his now gaping hole as your cock continues to slide between his cheeks.  You tease him with one last empty thrust, before grabbing his shoulders and forcing your [$ desc('cock', smallestCockIndex())] deep inside the poor creature.

The imp loses control immediately and nearly collapses from the massive orgasm.  His large, corruption-bloated balls clench up, and semen floods out of his [monster cockshort] like a fountain.  The hot demon seed puddles around his feet, soaking the ground in his thick boy-goo.

His orgasm also cause his anus to tighten and spasm around your [$ desc('cock', smallestCockIndex())], as if he was milking you of your seed.  Unable to resist, you start plunging yourself rapidly in and out of the spasming hole.[if (hasBalls())]  You feel the slapping of your [balls] against the imp's, a sensation that only spurs you on, causing you to slam into him over and over wildly.[/if][if (((biggestTitSize() >= 1) && (lactationQ() >= 200)))]  You give a desperate groan, and grab one of your [chest] roughly.  You pinch and massage your [if ((averageNipplesPerBreast() > 1))][nipples][else][nipple][/if], making you moan in ecstasy and leak milk, quickly soaking your chest.[/if][if ((balls() >= 4))]

As much as you would love to continue the pleasure you can't last any longer.  You howl in intense pleasure and cum.  Your [balls] tighten against your body, and empty their contents. Your [$ desc('cock', smallestCockIndex())] pulses and spasms, releasing wave and wave of semen into the greater imp's belly.  The pleasure is intense, and almost painful as your cum.[if ((gender() == 3))]

As your [$ desc('cock', smallestCockIndex())] erupts, your [vag] tenses up tightly, spasming, desperate to be filled.  After a moment, your girl juice begins to soak your inner thighs.  Your legs begin to tremble from the intensity of it all, and you question if you'll be able to make it back to your camp after this.[/if]

The imp howls as his ass is flooded with cum.  His stomach begins to expand from the sheer amount of fluid you pump into him, and the sensation of being over filled causes the poor creature to cum a second time, spilling more semen into the already massive puddle.  His [monster cockshort] pumps wave after wave of corrupt seed onto the ground, soaking his hooves even further.

You're sure you must have blacked out at some point as you feel the last of your seed force its way out of your [$ desc('cock', smallestCockIndex())] and into the imp's demon belly.  You wobble slightly and lean down, grabbing the ragged remains of the imp's loincloth.  Weakly you pull out of the demon's hole, and quickly stuff the cloth in its place as a makeshift plug.

The imp collapses face-first into his thick cum puddle before rolling over.  Now soaked in his own cum the imp gently rubs his bulging belly, feeling your seed slosh around inside him.  He gives a contented sigh and passes out in his puddle of cum.[else]

Slamming your [hips] into the imp's muscular ass a few more times is all it takes you send you over the edge. Thinking quickly, you pull out completely.  Smashing your hips together one last time, you hot dog your [$ desc('cock', smallestCockIndex())] between the two muscular mounds.  You let out a howl of pleasure as you spill your seed across the imp's backside.  The orgasm is so intense that several ropes of semen land across the imp's bald skull.

At the end of your orgasm, the poor creature is coated with your seed, marking him as the slut he is.  You release the exhausted imp, and he falls forward into the puddle of his own semen.  The imp doesn't seem finished however, his [monster cockshort] is still hard, throbbing and drooling pre like a faucet.  The poor thing begins to jerk himself off feverishly, using his earlier spilled cum as a lubricant.  You consider staying for another round, but decide against it when your [legs] begin to wobble from exhaustion.[/if]

You stumble slightly as you gather up your [armor], and begin to get dressed.[do fx sexReward("no", "Dick")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.get_blown_by_an_imp_lord"
npc: "imp_scene"
image: "implord-win-male-bj"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1839"
todo: 0
---
You lay your [cock biggest] along the demon's muscular chest.  Thrusting experimentally, your [cock biggest] leaves a thick trail of precum across the imp's cheek.  You begin to moan as you continue your casual thrusting across the imp's body.  The defeated creature squirms under you in protest, oblivious to the fact that the squirming is only increasing your stimulation.  It doesn't take you long to coat the imp's face and part of his chest in your thick precum.  Casually stepping back, you look at the imp from top to bottom, and back again.  You can't help but chuckle at what you see.

Your scent has overwhelmed the imp, his thick red dick is painfully hard and dripping, while he pants like a dog.  No longer being pinned down seems to have improved his mood however as he gets to his knees and crawls back towards your [cock biggest].  The imp sits between your [feet] and looks up at you nervously.

You let yourself stare at the imp coldly for several long moments before smirking and giving a nod of approval.  Approval that the imp is more than happy to have. He places both his clawed hands around your [cock biggest] and pulls your [cockHead biggest] into his mouth, expertly suckling the tip.  His hands work up and down your length, rubbing and massaging all the right places. You moan happily as the demon works his magic.

[if ((cockThickness(biggestCockIndex()) < 7))]The imp begins to swallow more and more of your length, taking several inches before pulling back.  He twists his head and tongue worships your [cock biggest] with his mouth.  His tight mouth tightens more and relaxes as he swallows more of your precum.[if (hasBalls())]  His hands move down towards your [balls].[/if]

[if (hasBalls())]The demon gropes and massages your [sack] roughly, forcing a large squirt of precum to shoot down his throat.  He swallows the treat happily and continues his cruel groping of your [balls].  His hands work wonders of your [sack], milking your [balls] in a way you didn't know possible.  It's clear he's done this many times before and is an expert of pleasuring males.  You chuckle between your moans, you definitely made a good choice with this one.

[else]The demon seems to be searching for your testicles, but when he doesn't find anything, he moves his hand a bit further.

[/if][if (hasVagina())]A pair of fat red fingers slip into your [vagina] making you gasp in surprise, and clench your walls around the intruders.  After a moment, you relax as those clawed fingers scratch and rub your walls in a way you didn't know possible.  You groan loudly as you draw closer and closer to orgasm.[else]Two fat red fingers force their way into your [asshole] making you yelp in surprise.  The surprise turns quickly to pleasure as those fingers dance along your insides, massaging places you didn't know you had.  You might have been annoyed at the imp for the advancements if it hadn't felt so good.  You can't help but pant in ecstasy while those clawed fingers gently scratch at your prostate, drawing you closer and closer to orgasm.[/if][else]Though you're far too thick to fit any further into the imp's mouth, it doesn't stop him from trying.  The crimson demon works your length in every way he can.  His hands rub up and down your length.  You admire the effort as the little demon tries to fit more of your [cockHead biggest] into his mouth.  It soon becomes clear to the imp however, that that's not possible.  He pulls back off your length, his hands still rubbing up and down your shaft.  He looks at your cock slit, and presses his lips to it, forcing his tongue into your leaking urethra.  You yelp in surprise as the wet muscle makes its way shockingly deep into your [cock biggest].  His muscular hands work your length furiously while his tongue abuses your insides.  It doesn't take a lot of that treatment to have you teetering on the edge of orgasm.[/if]

The little demon continues to work your length for a few moments before you reach your limit. You howl in ecstasy, thrusting forward into the imp's tight mouth.[if ((cumQ() < 500))]  You cum hard, easily filling the imp's hot mouth.  He swallows your load just as easily, grinning as he suckles your [cockHead biggest] happily.  He suckles for a few minutes, getting the last few drops of seed before letting your [cock biggest] drop from his mouth with a soft pop.[else][if ((cumQ() < 1000))]  You cum painfully hard, filling the demon's mouth beyond what it can hold.  Surprisingly the imp manages to swallow almost all of your spunk anyways, only allowing a little bit of his meal to dribble past his lips.  He pulls back and gives your [cock biggest] a few last licks, cleaning up any left over seed.[else]  Cum floods out of your urethra like a faucet, quickly filling the imp's tight mouth regardless of how fast he tries to swallow.  You step back, your length popping out of the demon's mouth.  The imp acts quickly, shutting his eyes and opening his mouth wide, as your seed splatters his face, chest and tongue.  Your [cock biggest] spasms from the powerful orgasm, quickly coating the imp in your hot spunk.  It takes several minutes for your orgasm to end, you manage to look at the cum soaked imp as he begins wiping your cum up with his hands.  His muscular hands don't stay cum soaked for long as he begins suckling each finger and licking his palms.[/if][/if]

You gather your things and put your [armor] back on before turning to leave.  You chance one last glance back at the defeated imp. You notice him laying down on his back, his hands working his own still hard length furiously.  You head back for camp and allow the imp to enjoy the afterglow of his meal.[do fx sexReward("no", "Dick")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.female_vag_rape"
npc: "imp_scene"
image: "implord-win-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1887"
todo: 0
---
With little ceremony you grab the imp's [monster cockshort] and begin to jerk your hand up and down roughly.  The little muscular beast begins to whine loudly, in protest to the rough and likely painful mistreatment of his [monster cockshort].  In spite of the protests, the rough treatment goes over well, as the creature begins to leak hot demon pre across your hand, which you smear across the shaft as a natural hot lube.

Licking your lips, you squat above the little demon, positioning your [vag] above the thick log of meat.  You stay still for a moment, and question if this was a good idea.  The demon was so thick you hadn't even been able to fit your hand around his shaft.  There was little chance you'd get out of this without some rather rough stretching, but the scent of the demon's arousal, and your corrupt lust spur you onwards.

You lower yourself, slowly, watching as the head of the demon's [monster cockshort] begins to spread your [vag].  You begin to pant as you're stretched wide; you can hardly believe you can take him.  It takes you several minutes of steady, shallow, downward thrusts before the imp is completely hilted inside of your body.  You sit still for a moment to adjust to the intense sensation. The muscular creature doesn't seem to mind, as his tongue is hanging slightly out of the side of his mouth, panting like a dog.[do fx cuntChange(monster_cockArea(0), true, true, false)]

As you adjust, you get a devilish idea.  Both your hands gently begin to massage the imp's muscular abs and chest; before taking each of his fertite-pierced nipples between your fingers.  You pinch and tug upwards, roughly playing with his sensitive nipples.  The imp instinctively bucks his hips, slamming into you roughly, making you yelp and clench your [vagina] around his [monster cockshort].

It takes a moment, but the pleasure of that begins to wash over you in a heavenly wave.  You continue to roughly tease the imp's nipples, causing him to buck upwards into your waiting womb instinctively.  Neither of you complain as the sensation is incredibly intense, and well worth the slight bit of discomfort.[if ((cockTotal() == 1))][if ((cockLength(0) < 8))]

The intense stimulation causes your [cock] to begin leaking pre across the imp's stomach.  You remove one hand from the imp's nipples to pay attention to your aching cock.  As you begin jerking yourself off, more and more pre puddles on the imp's abs.  Your pre begins to pool in and overflow from the imp's tight belly button.[else][if ((cockLength(0) <= 16))]

The intense stimulation causes your [cock] to begin leaking pre across the imp's chest.  You remove one hand from the imp's nipples to pay attention to your aching [cock].  As you begin jerking yourself off, more and more pre drips across the imp's aching nipples, your pre a warm relief for the tender abused teats.  The warmth of your juice across his chest makes the little demon moan and buck harder into your [vag].[else]

As your [vag] is pounded relentlessly, your rock hard [cock] slaps the imp in the face, each time leaving another trail of pre in its wake.  The imp's arousal only intensifies from this, and he's soon lapping and suckling at your [cock], expertly trying to get you off.

It's not long before the imp's face is soaked in your pre, and thanks to the imp's oral ministrations your [cock] is now leaking pre continually. It's only a matter of time before you blow now.[/if][/if][else][if ((cockTotal() > 1))]

As you continue your cruel torture of the imp's now bruised nipples, he reaches up both of his hands and takes hold of your [cocks].  The imp feverishly masturbates your [cock] and [$ desc('cock', 1)] as he thrusts into your [vag].  The intense stretching of your [vag] by the [monster cockshort] sends waves of pleasure coursing through you, straight into your [cocks], which are now leaking precum profusely onto the imp's muscular body.[/if][/if]

You give one final rough tug on the imp's nipples, and that's all he can handle.  His cock spasms inside your [vag] and erupts, sending wave after wave of hot, demon cum into your womb. His tainted testes spasm in their taut sack, continuing to pour their contents into you, until your belly is swollen and full of the hot seed.  You gasp in pleasure, unable to fight the pleasure of being filled so thoroughly.  Your [vag] spasms, and you clench around the [monster cockshort] inside of you, as your girl juices begin to flow out of you with your earth-shattering orgasm.[if ((cockTotal() == 1))]

With your orgasm, your [cock] erupts, sending waves of boy goo across the imp's already drenched body.  The imp mewls as your seed spills across his masculine body, marking him as the bitch he is.  He leans forward and takes your cock into his mouth, suckling what's left of your orgasm out of you.  The imp drinks down all the cum he can. His mouth feels so hot, you don't really want it to end, but soon the orgasm settles down, and you come back to reality from your lust induced euphoria.

The imp gives you a lewd smirk and licks his lips of your boy cum.  You chuckle and give the imp a light smack on his cum soaked chest.[else][if ((cockTotal() > 1))]

As you ride out your orgasm the crafty imp pulls your [cock] and [$ desc('cock', 1)] towards his mouth. Locking his lips around the tips of your two cocks, he suckles down every last drop of your jizz they offer.  You begin to mewl and whine in desperation as your orgasm seems to last an eternity.  The imp's skilled tongue and cock manage to work all of your favorite and most sensitive spots, sending you into complete euphoria.  Once your orgasm begins to settle, the imp pulls back allowing the last few strings of semen to splatter across his face.[/if][/if]

After a few moments of recovery, you slowly lift yourself off the imp.  Cum rushes out of your [vag], and you clamp your muscles down as best as you can to keep the warm substance inside of you.  You give your swollen, cum-filled belly a motherly rub, before gathering your [armor].[do fx sexReward("cum", "Vaginal")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.feeder_breastfeed_rape"
npc: "imp_scene"
image: "implord-win-female-breastfeed"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1932"
todo: 0
---
Standing over the fallen creature you lean forward and grab him by the horns, forcing his face against your [chest].  He protests wildly for a few moments, until you tire of this game.  Pushing him back to the ground, you step on his chest, keeping him pinned.  You start massaging your [nipple] and quickly feel your corrupt milk building up.  Timing things just right, you pinch your [nipple] one last time, causing a small eruption of milk to shoot out, just as you give the imp a swift kick to the gut.

The kick knocks the wind out of the little demon, causing him to gasp.  His mouth opens just long enough and wide enough for the corrupt milk to go straight down his throat.  The reaction is almost instant; his eyes go wide with horror and disgust, but quickly change to awe and desire.  The poor thing tries to get up from under you but can't escape.[if ((((player.tallness > 48) && (player.tallness < 60)) && !(isTaur())))]

You allow the creature to stand, and lay back on the ground, patting your [chest] gently.  The aroused greater imp takes the hint, and crawls on top of you.  He quickly takes a [nipple] into his hungry waiting mouth.  He suckles gently, expertly milking you of your corrupt milk.  He's so good at it, you suspect he's done this several times before.  After a few minutes, he moves over to your next breast.  As he does you can feel his still rock hard, [monster cockshort] poking at your nether regions.

You grin, getting a wicked idea likely due to the pleasurable haze breastfeeding has given you.  You wrap your lower body around the imp's toned hips.  He looks up questioningly, unsure of your intentions.  You simply smirk and nod at him. The little demon's eyes lit up like Christmas, and he immediately thrusts his [monster cockshort] into your [asshole] with no hesitation.  The sudden stretching would've been painful; luckily the breastfeeding euphoria numbed much of the pain.[do fx buttChange(monster_cockArea(0), true, true, false)]

The imp wildly thrusts in and out of you, while simultaneously suckling your [nipple].  He uses both his hands to simultaneously massage your [chest], as well as keep himself steady.  He's making the massage a little rougher than you'd have liked, but you really can't complain about all the stimulation.  It's truly like nothing you've experienced before.[if (hasCock())]  [EachCock] twitches violently from the stimulation of your [asshole].  Pre-cum begins to dribble out of your [cock].  You can't help but pant desperately as the warm pleasurable sensation of arousal fills your whole being.[/if][if (hasVagina())]  The intense stimulation of your [chest] is causing your [vagina] to become wet with girl juice... so much so that your femcum has started to seep down your taint towards your ass.  It's probably a good thing, as it's now become a lubricant for the greater imp's [monster cockshort].[/if]

As the little demon suckles your second breast dry, you notice he's picked up the pace significantly.  You know what that means, and gently pull his head towards your [chest].  Cradling and petting his head, you clench your [asshole] encouragingly.  It only takes a few more thrusts for the imp to cum.  He floods your insides with his hot boy cream, and moans into your [chest].

After riding out his orgasm, the imp flops backwards onto the ground, his cock now semi-hard and coated in his juices.  He gives his slightly bloated belly a gentle, content rub.  You chuckle at him as he falls asleep contentedly.

You pick yourself up, gather up your equipment and put your [armorName] back on.[do stat lust += 50][do stat cor += 1][else]

You lean down, and allow the imp to stand back up.  He immediately throws himself against your breast, and begins to suckle on the closest [nipple].  You give a gentle moan and bask in the sensation of nursing the imp's insatiable hunger.  You notice the imp's member slowly shifting to a semi-hard state, and chuckle, gently patting his bald head encouragingly.

As the milk-flow from your first breast slows, the imp moves to the second, continuing to suckle gently.  You feel two clawed hands reach up and begin massaging your chest, trying to stimulate more milk flow.  You decide to help, and begin massaging yourself as well.  The added stimulation seems to work, and the imp can hardly keep up with the flow, as some of the corrupt milk begins dribbling from the corner of his mouth.

You notice the imp's once muscular belly has developed into a small round bulge, as if a layer of baby fat had formed over those toned muscles.[if ((bRows() == 1))][if ((lactationQ() >= 1000))]

You chuckle at the still very hungry imp, and continue to massage your [breasts], occasionally pinching your [nipple]s, drawing a few beads of milk from them.  

"*So eager to please, aren't you?*" you say teasingly, though not expecting an answer from the imp's nipple filled mouth.  As you suspected, the imp is far to busy feeding to answer. You debate punishing him for his rudeness.  However, the pleasure of nursing is far too enjoyable to interrupt unnecessarily.

The imp's belly has swollen much larger; his chest is also developing a thin layer of fat.  You wonder how much more the little beast will feed, as he moves to your fourth breast.

You moan softly as the imp continues his work, although you do notice that he's starting to have trouble keeping up with your flow, as a fair amount of your milk has ended up on your chest and the ground, rather than the imp's belly.  Giving him a small swat on his bald head, you point to the milk on the ground, which causes him to whimper in apology.

Nodding your acceptance, he continues his work much more carefully.  He's taking his time again instead of just sucking wildly.  You reach down curiously, and tug on the imp's [monster cock] but find that it's shrinking.  As you hold it, it shrinks more and more. You wonder what will happen to him if he continues to nurse.[if ((lactationQ() < 2000))]

Unfortunately it looks like you won't find out, as the last of your [breasts] runs dry.  The imp wobbles and falls over, clearly not used to the added weight.  Now that you get a good look at him, you see some very serious changes.  He's got a very full belly, his chest has a pair of soft male breasts, and his cock and balls have shrunk significantly.  It's a damn shame you ran out of milk for the creature.  It would've interesting to see what happened if he'd continued.

The imp on the other hand looks a little sick to the stomach now, and flops backwards, passing out completely.  You look at him for a moment and decide he'll be fine.[else]

You massage your breasts for the final time, fascinated by the idea of what will become of the imp when he milks you of all your corrupt milk.  You feel the fluid flow begin, and the imp keeps on suckling your [breasts].  He nurses passionately at your [nipple], slurping down every drop of your milk.

Before you can even fully begin to enjoy the rest of the milking, it's over.  The imp takes one last, long gulp and falls backwards onto the ground.  You watch, fascinated as the imp groans loudly in discomfort. His belly gurgles and visibly shifts as if his belly was full of large worms wiggling around.  "*Weird.*" The imp begins to desperately claw at his testicles as they shrink so far that they vanish back inside of him.  The apparent itching sensation he's experiencing doesn't seem to stop however, as he begins clawing out small patches of fur, until he reveals a new, moist virgin cunt.

The imp quickly penetrates his new orifice with two clawed fingers, gasping in the foreign ecstasy.  As he plays with his new tool, his former cock vanishes inside of his body, just as his testicles did.  The imp is crying out in the newfound pleasure, and it seems like he's enjoying his new form.

The gurgling of his stomach seems to have ceased, and his former muscular torso and abs are revealed again.  However, his nipples are now drooling an excessive amount of milk.  The imp now appears to be a cunt-boy of some sort.  You feel yourself grow flush with arousal as the imp experiences his final changes.  Mooing loudly, the greater imp's new clit quickly begins to expand, growing larger and fuller the more he fingers his virgin fuck hole.

It takes several minutes, but the imp reaches his orgasm. His clit is as large as an average cock (and appears to have stopped growing).  He's taken to using one hand to stroke off his clit like a cock, while his other hand fingers his new delicate pussy.  He moos loudly as his new fuck hole leaks its girl goo all over the ground and his hand.

The imp weakly smiles at you one last time as he passes out, clearly very happy with how the events unfolded.  You're very pleased with the event as well.  Picking yourself up, you gather your equipment and put your [armor] back on.[do flag IMP_LORD_MALEHERM_PROGRESS = 1][/if][else]

As your milk flow begins to slow, the imp curls up against you contently.  You cradle him for a moment, before laying the creature down, where he burps and falls asleep.  You chuckle at how cute these creatures are when they're passive.[/if][else]

You chuckle at the still very hungry imp, and begin massaging your second row of [breasts], occasionally pinching your [nipple]s, drawing a few beads of milk from them.  The imp makes short work of your first row of breasts and has moved towards your second.

"*So eager to please, aren't you?*" you say teasingly, though not expecting an answer from the imp's nipple filled mouth.  As you suspected, the imp is far too busy feeding to answer. You debate punishing him for his rudeness.  However, the pleasure of nursing is far too enjoyable to interrupt unnecessarily.

The imp's belly has swollen much larger; his chest is also developing a thin layer of fat.  You wonder how much more the little beast will feed, as he moves to your fourth breast.

You moan softly as the imp continues his work, although you do notice that he's starting to have trouble keeping up with your flow, as a fair amount of your milk has ended up on your chest and the ground, rather than the imp's belly.  Giving him a small swat on his bald head, you point to the milk on the ground, which causes him to whimper in apology.

Nodding your acceptance, he continues his work much more carefully.  He's taking his time again instead of just sucking wildly.  You reach down curiously, and tug on the imp's [monster cockshort] but find that it's shrinking.  As you hold it, it shrinks more and more. You wonder what will happen to him if he continues to nurse.[if (((bRows() == 2) || (player.cor < 80)))][if (((bRows() > 2) && (player.cor < 80)))]

Unfortunately it looks like you won't find out, as the last of your [breasts] runs dry.  The imp wobbles and falls over, clearly not used to the added weight.  Now that you get a good look at him, you see some subtle changes.  He's got a very full belly.  It's a shame as your milk is not potent enough.

The imp on the other hand looks a little sick to the stomach now, and flops backwards, passing out completely.  You look at him for a moment and decide he'll be fine.[else]

Unfortunately it looks like you won't find out, as the last of your [breasts] runs dry.  The imp wobbles and falls over, clearly not used to the added weight.  Now that you get a good look at him, you see some very serious changes.  He's got a very full belly, his chest has a pair of soft male breasts, and his cock and balls have shrunk significantly.  It's a damn shame you ran out of milk for the creature.  It would've interesting to see what happened if he'd continued.

The imp on the other hand looks a little sick to the stomach now, and flops backwards, passing out completely.  You look at him for a moment and decide he'll be fine.[/if][else]

You begin massaging your lowest row of breasts, fascinated by the idea of what will become of the imp when he milks you of all your corrupt milk.  You feel the fluid flow begin, and the imp moves on to your [breasts].  He nurses passionately at your [nipple], slurping down every drop of your milk.

Before you can even fully begin to enjoy the rest of the milking, it's over.  The imp takes one last, long gulp and falls backwards onto the ground.  You watch, fascinated as the imp groans loudly in discomfort. His belly gurgles and visibly shifts as if his belly was full of large worms wiggling around.  "*Weird.*" The imp begins to desperately claw at his testicles as they shrink so far that they vanish back inside of him.  The apparent itching sensation he's experiencing doesn't seem to stop however, as he begins clawing out small patches of fur, until he reveals a new, moist virgin cunt.

The imp quickly penetrates his new orifice with two clawed fingers, gasping in the foreign ecstasy.  As he plays with his new tool, his former cock vanishes inside of his body, just as his testicles did.  The imp is crying out in the newfound pleasure, and it seems like he's enjoying his new form.

The gurgling of his stomach seems to have ceased, and his former muscular torso and abs are revealed again.  However, his nipples are now drooling an excessive amount of milk.  The imp now appears to be a cunt-boy of some sort.  You feel yourself grow flush with arousal as the imp experiences his final changes.  Mooing loudly, the greater imp's new clit quickly begins to expand, growing larger and fuller the more he fingers his virgin fuck hole.

It takes several minutes, but the imp reaches his orgasm. His clit is as large as an average cock (and appears to have stopped growing).  He's taken to using one hand to stroke off his clit like a cock, while his other hand fingers his new delicate pussy.  He moos loudly as his new fuck hole leaks its girl goo all over the ground and his hand.

The imp weakly smiles at you one last time as he passes out, clearly very happy with how the events unfolded.  You're very pleased with the event as well.  Picking yourself up, you gather your equipment and put your [armor] back on.[do flag IMP_LORD_MALEHERM_PROGRESS = 1][/if][/if][do stat cor += 1][/if][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do fx boostLactation(0.1)][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.lose_to_imp_lord"
npc: "imp_scene"
image: "impoverlord-loss-male"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2035"
todo: 1
---
Unable to control your lust you fall to the ground, remove your [armor] and begin masturbating furiously.  The powerful imp saunters over to you smirking evilly as he towers over your fallen form. You look up at him nervously.  He grabs your chin with one of his clawed hands, while the other digs through his satchel.  He pulls out a vial filled with glowing green liquid, and pops the cork stopper off with his thumb. Before you can react, the demon forces open your mouth and pours the liquid in.  Instinct reacts faster than logic, and you swallow the substance as it's poured down your throat.

You cough and splutter, grabbing your gut, as a hot pain fills your stomach.  The imp laughs as you roll around in agony for several long moments, before the burning turns to an arousing warmth that spreads to your [hips] and [asshole].  Groaning, you feel your cheeks flush with arousal, and your eyes glaze over once more with insatiable lust.[if ((cockTotal() == 1))]

You feel your [cock] grow harder than usual and throb.  You go to stroke yourself, but it's far too sensitive. Any stroking you can do is far too little stimulation and anything else is too painful to withstand.  You whimper and curse in desperation.  Your lust clouded mind can only think of one solution; you bend over and reveal your [asshole] to the grinning imp.  The humiliation keeps you from looking back to see the imp's reaction, but you can tell by his chuckle that this is exactly what he wanted.[else][if ((cockTotal() > 1))]

You feel your [cocks] grow harder than usual and throb.  You go to stroke yourself, but they are far too sensitive. Any stroking you can do is far too little stimulation and anything else is too painful to withstand.  You whimper and curse in desperation.  Your lust clouded mind can only think of one solution; you bend over and reveal your [asshole] to the grinning imp.  The humiliation keeps you from looking back to see the imp's reaction, but you can tell by his chuckle that this is exactly what he wanted.[/if][/if]

The imp gets behind you; his corrupt presence makes the air feel heavy and hard to breathe.  You notice his satchel and loincloth get carelessly tossed to the ground.  Chancing a glance back, you look in aroused horror at the [monster cockshort] between the imp's legs as well as his matching cum-filled balls.  Two clawed, red hands spread your [butt] revealing your [asshole].  Mercifully, the demon decides you'll need some form of lubrication and relaxation before he continues.  He leans forward and presses his tongue between your [butt] and begins lapping at your [asshole] viciously.  You can't help but mewl from the merciless attack on your tender rectum.[if (hasVagina())]

The imp takes a moment to pleasure your [vagina], forcing his tongue and two clawed fingers inside.  The claws scratch and tease painfully at your inner walls.  You mewl and cry out from the stimulation, as the imp's tongue moves from your [vagina] to your [clit].  You cry out in desperation as the powerful demon attacks your [clit] with his tongue.[else][if ((hasBalls() && hasCock()))]

The imp moves away from your [asshole], and begins to focus on your [balls].  He pulls one into his hand, and squeezes it cruelly while he licks and bites at your [sack].  He gives a painfully tight squeeze to the orb in his hand, which makes you cry out in painful ecstasy.  A single bead of precum gets forced out of your [cock].[/if][/if]  You watch as the imp stands up and removes his loincloth to reveal his demonic member.  He doesn't even have to remove his armor!

The imp finally backs off from his brutal attack on your sensitive backside.  Whatever was in that vial has made your body incredibly sensitive... each caress feels like an orgasm, and each scratch feels like a stab wound.  You hope that's the only effect of the green liquid, but don't get much chance to ponder it as you feel the muscular demon press the head of his [monster cockshort] against your [asshole].

You whimper in fear as you look back towards the devilish imp behind you.  He simply grins at you in response as he thrusts forward.  You yell out in pain as the [monster cockshort] forces its way into your [asshole].  You try to struggle away, but the imp gives you a very rough slap on the ass.  He then roughly grabs your [hips], making sure to dig his claws in just enough to deter you from struggling.[do fx buttChange(monster_cockArea(0), true, true, false)]

Though the entry was rough, the imp's thrusts are incredibly gentle.  He carefully thrusts in and out of your [asshole], and even begins licking and delicately kissing your back.  The horrible stretching of your [asshole] is still incredibly painful, but made tolerable by the contrasting caresses.  You quickly lose track of time as the pain and pleasure spark across your overly sensitive body.  The imp continues to be oddly affectionate now that you've fully submitted to his will.  He even releases his painful, clawed grip on your [hips].

After longer than you hoped for, the painful stretching sensation begins to disappear; and the pleasurable sensation of the imp's [monster cockshort] thrusting in and out of your [asshole] becomes entirely pleasurable.  The way his [monster cockshort] fills every inch of your ass, and rubs all your most sensitive spots.  The weird sensation his warm, demonic pre-cum coats your insides.  You find your lust-blinded mind has become lost in the sensations - so lost that you don't even notice the imp increasing his pace.

Within moments the beast is wildly thrusting in and out of your [asshole].  Pre-cum is pumping out of his [monster cockshort] like a faucet. The hot demon pre begins to spill back out of your abused [asshole], coating your [hips], and dripping to the ground beneath.  The imp gives you a few more rough thrusts before cumming hard into your [asshole].  The little demon's [monster cockshort] spasms as he continues to roughly thrust and pump you full of his burning hot demon seed.[if (hasCock())]

The hot seed filling your belly wakes you from your lust induced daydream, and you howl in discomfort.  Your belly begins to swell with the thick seed, coating every inch of your insides with the burning, arousing sensation.  This pushes you over the edge, and you orgasm.  [if (hasBalls())]Your [balls] clench up against your body, desperate to finally expel their contents.  [/if]Your seed spills across the ground, mixing with the copious amount of demon pre that had sloshed to the ground earlier.  You howl loudly in pleasure, as you're finally given release.[/if]

The imp pulls out, but is quick to stuff a soft unknown object into your [asshole] to plug all of his delicious, corrupt seed inside of you.  You stay in position, though you're wobbling slightly from the intense experience.  The short, muscular demon looks down at you, and you look up at him concerned.  He chuckles, "*Don't worry my bitch, that thing will dissolve on its own in a day or so,*" the demon assures you.  He grips his [monster cockshort], which is soaked with his own juices, and holds it out towards you.

You take the hint and nervously lick the cock clean.  You can taste the corruption, and it sends sparks through your mind.  You almost wish it didn't have to end, but soon the imp is satisfied with your cleaning job, gathers his things and turns to leave you to recover from your ordeal.  Within minutes of him leaving you pass out, collapsing to the ground.  You lay there, in a puddle of sexual fluids for a long time before you wake up.  After gathering your equipment, you begin to make your way back to camp.  Hopefully that green stuff's effects will have worn off once you get back.[do fx sexReward("cum, Lips")][if (hasCock())][do fx sexReward("no", "Dick")][/if][do stat sens += 2][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.get_raped_as_a_girl"
npc: "imp_scene"
image: "impoverlord-loss-female"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2086"
todo: 1
---
You collapse from exhaustion, your [vagina] beginning to soak your [armor].  You groan loudly, desperately trying to continue the fight, or flee, but the exhaustion is too much.  You close your eyes for a moment, but hearing a loud thud near your face causes you to painfully open your eyes.  You see a large bestial hoof near your face, while the other hoof is used to roll you onto your back.

You try to move, but before you can even begin to squirm a hoof presses hard between your [breasts].  You gasp as the air is temporarily knocked out of your lungs.  The demon chuckles at your last feeble attempt to free yourself.  He holds his [monster cockshort] stroking it lewdly, a cruel smirk stretching across his face.  You watch as several beads of pre begin to drip from his tip onto your stomach.

The imp steps between your legs, gently kicking them apart, until the wet spot on your [armor] is painfully obvious.  He chuckles, and leans down, ripping your [armor] off.  He casually tosses it to the side, and leans towards your [vagina].[if (hasBalls())]

The imp pulls your [balls] up, revealing your [vagina].  Unceremoniously, he presses his lips towards your crotch forcing his tongue into your [vagina], making you gasp in pleasure.  He gives your [balls] a rough squeeze, making your [vagina] even wetter than it was.  The imp moans in delight, licking up all your girl juices.[else]

The imp roughly forces his tongue into your [vagina] making you gasp in pleasure.  Your [vagina] clenches around the demonic tongue, squirting some of your girl juices around the wet flesh as it delves deeper into you.  You writhe and squirm trying to fight against the forced pleasure.[/if]

You mewl pitifully as the imp removes his tongue. He smirks at your [vagina] and kneels[if (isBiped())] between your legs[else] before you[/if], draping his [monster cockshort] across your wet crotch.  You groan, and unintentionally thrust against the magnificent tool between your legs.  The imp chuckles evilly as you coat his [monster cockshort] in your girl juice, but he doesn't wait long before he slowly presses his head down against your [vagina].  His head slowly spreads your lips; the pleasure is unmistakable, and forces a loud moan from your lips.

With a soft pop, the [monster cockshort] pops into your [vagina], and both of you moan in unison, the demon beginning to thrust wildly into you.  His hips pump back and forth into you.  The loud slapping sound of flesh on flesh echoes around you, drowning out the grunts of the vicious demon above you.[do fx cuntChange(monster_cockArea(0), true, true, false)]

You mewl softly as you're viciously fucked by the beast above you.  It doesn't take long before your [vagina] clenches tightly around the [monster cockshort] as you orgasm.  You scream in pleasure as your inner walls begin to milk the imp's [monster cockshort] of its seed.  The imp quickly succumbs and cums, his swollen balls tightening up against his crotch.  The hot jizz continues to pump into you for what feels like several painfully long minutes, until your belly bulges slightly, and your [vag] begins to leak the white demonic fluid.

The imp pulls out, and gives himself a few final strokes, sending one last shot of cum across your face.  You blush in embarrassment and wipe the sticky seed from your nose and lips.  Standing up, the imp presses a hoof down hard on your distended stomach, making you gasp loudly as the demon's thick cum is forced back out of your [vagina], pooling between your legs. The imp gives a satisfied smirk and flies off, leaving you to clean up.

You stand up weakly after several moments, and gather your [armor].  It takes you a while to get dressed in your defeated state, but you manage to crawl back towards your camp.  Your [vagina] is still leaking some of the demonic cum, but you try not to worry about it as you arrive, collapsing almost immediately.[do fx sexReward("cum", "Vaginal")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.put_bee_eggs_in_an_imp_you_monster"
npc: "imp_scene"
image: "imp-egg"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2123"
todo: 0
---
You glance down at the masturbating imp, feeling a twitch in your swollen, insectile abdomen.  As the red-skinned homunculus writhes on the ground, beating his meat, you smile, feeling a globule of sweet nectar oozing out of your ovipositor.

He’s too busy humping the air and stroking himself to notice you hooking the tip of one of your [feet] under him.  You kick up one of your [legs], flipping the fapping imp over.  He gasps as he lands face-down on the ground, startled enough to stop jerking his tool.

You grin, straddling his surprisingly perky ass, resting your [hips] on his small, round cheeks.  With your arms pinning down his shoulders, he can’t stroke himself, and he whimpers at the restraint.

"*Wait - what’s going on?*" he gasps.

You deign not to answer him, lost in the unique sensation of your abdomen curling behind you.  You toss your head back, luxuriating in the pleasure of your black ovipositor emerging against smooth, glossy skin of the imp’s ass.

"*No, nooooooo...*" whimpers the imp as you bite your lip, pushing the tip of your organ into his surprisingly pliant hole.

You and the imp shudder in tandem as your sweet honey smears between his cheeks, oozing down his crack as you squeeze your throbbing ovipositor further and further into him.  Buried deep in his bowels, you feel the first of your eggs push through your rubbery organ, stretching out your tube along with his asshole.

As you lay your first egg inside the imp, he gurgles, face-down against the ground, and you feel him tighten around your ovipositor.  The imp wriggles beneath your body and by the slowly-spreading pool of steaming cum; you guess that he just climaxed.

The imp pants, trying to catch his breath as you twitch your abdomen, adjusting your ovipositor inside him.  Before he can recover, you push another egg down your tube, implanting it deep in the imp alongside the first egg.

"*Suh-stop...*" groans the imp even as you push a third egg into his tiny body.  But you’re beyond stopping.  Egg after egg, you fill his twitching body.  The pool of cum grows, and it oozes around your [if (isGoo())]rippled goo edges[else][if (isNaga())]trembling coils[else]straddling knees[/if][/if] as you turn the imp into your own, private incubator.

After a handful of eggs, you grunt, realizing that you’ve run out of room inside the imp.  Tilting your head to one side, you consider that the imp is face-down, and that his stomach might need more room to stretch.  You rise halfway up and flip him over beneath you, careful to leave your ovipositor still buried inside him.

The imp’s eyes are almost completely rolled back in his head, his flat chest smothered with his own spunk.  His breathing is ragged, and his hard, massive cock is slathered with thick, white cum.  His belly already bulges slightly with your eggs, and his small hands move to clutch at his stomach, giving him the look of a debased, pregnant mother.

That realization is enough to stimulate your ovipositor again.  With a groan, you plant your hands on the ground to either side of his head, on your knees as your ovipositor pumps another egg into the imp’s bowels.  The imp shudders as his belly swells, filling with your brood.

"*More... more!*" moans the imp beneath you.  You oblige, and [if ((biggestTitSize() >= 1))]his tiny claws grab your [if ((bRows() > 1))]first row of [/if][breasts], squeezing your tits as you fuck him full.[if ((lactationQ() >= 500))]  Rivulets of your milk run down his forearms as he inexpertly milks you.[/if][else][if (hasCock())]the rise of his swollen belly soon presses against [oneCock] and the rhythm of your thrusts strokes his shiny red stomach against your sensitive organ.[else][if (hasVagina())]the imp’s tiny, clawed feet scrabble against you as he flails in pleasure.  By mistake, one slips between the lips of your pussy, small toes wriggling against your inner walls, and you instinctively push down against the small limb, fucking yourself with his foot.[else]you feel a firm pressure at your [asshole] as the tip of the imp’s lashing tail prods frantically against you, manically shoving in and out of your [asshole].[/if][/if][/if]

You groan, climaxing against the imp, just as he lets out another gout of hot seed from his cum-smeared dick.  He spatters your front, his spunk mingling with your fluids, shuddering as he takes the last of your eggs inside him, his belly swollen to the size of a beach ball.

You pant heavily, and with a messy squelching, you pull yourself out of the imp, pushing yourself up from your crouched position.  A gush of honey pours from the imp’s ass, cutting off quickly as an egg rolls into place from the inside, stopping up your imp-cubator.

You hear a strange noise from the imp, one that sounds strangely like a giggle.  You glance down at him, instinctively evaluating him as a bearer of your eggs.  The imp is still panting, looking up at you from under his messy, black hair.  With a flushed, submissive expression and swollen, pregnant belly, the imp seems almost... cute?  He cradles his massive, egg-filled belly, caressing it, then looks back to you, blushing.

You blink then stand up.  You shake your head as you walk away, chalking the odd thoughts up to your egg-laying instincts.  Some of these mutations have some weird effects, after all...[do fx sexReward("no")][do stat sens += -(1)][do fx dumpEggs()][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.piss_dom"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2182"
todo: 0
---
The imp, defeated, lies spread out wide as his little hands grip his cock. Tugging the skin of his demonic shaft up and down with his strokes, the pint-sized demon has utterly forgotten about you as his mind clouds with lust. Feeling your urges building within you, blood surges to your [cock] as you approach the diminuitive creature. His eyes roll back in his head as his strokes begin to quicken, still completely unaware of your presence.

**THWHACK!** You deliver a swift kick to his face, sending the imp tumbling the other direction. Caught unaware, the imp sputters and groans, removing his hands from his throbbing, twitching demon cock to nurse his fresh wound. You take your cock in your hand, half-erect now, and point it to his face. Sensing your approach, he looks up as you let your bladder loose and piss in his face. The imp flinches as your hot urine coats his face, rivulents and streams running down his chin and across his body.

You swing the head of your [cock] around and soak his back. Piss runs down his back, between his tight ass cheeks, and begins to collect in a puddle around him. With your free hand, you grab the little creature by one of his horns to hold him in place as you spray his face with the last of your stream. The imp shrieks and howls in protest; you release your cock and backhand him, before casting him face-first into the warm piss puddle between your feet.

The demon's cock still twitches beneath him, left unsatisfied from his earlier masturbation. The sight causes your dick to swell to full mast. You see your victim, facing away from you, begin to get his footing; you eye his puckered red asshole between his ass cheeks, still shimmering from the golden shower. You grasp the creature by his ankles and position your cock head up to his back door. The pressure makes his cock twitch again, and he quiets down a bit. You push the imp down again, face first into the pissy mud puddle as you bury your cock deep in his ass.

You continue the buttfuck at a languid pace, feeling the imp's asshole grip your manhood tight with each thrust. The smell of your piss lingers in the air and mixes with the stink of sweat and sex. After several minutes, the imp's insides clench as his orgasm takes hold, spattering a few strands of demon seed into the mud. The rhythm of your buttfucking increases as the imp's groans of protest are matched with the sloppy sloshes of the mud.
Your senses overwhelm you as your orgasm arrives in turn. Your [if (hasBalls())]ballsack[else]prostate[/if] clenches as you empty your seed into the demon's well-fucked asshole. You shudder from the sensation as you pull your cock free, the last of your seed lewdly dripping down the imp's thighs.

You redress and leave the creature, nearly unconscious from the abuse.[do fx sexReward("no", "Dick")][do stat cor += 3][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.dominate_f"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2197"
todo: 0
---
As you approach the defeated imp, towering over his penis with your threatening but somewhat tiny stature, you give the new plaything an impish smirk. He backs away sweating profusely.[pg]"*Hey what's with that face?! If you're going to rape me get down to it!*"[pg]Oh, sure, you're going to rape him. Just not in the way he thought. [if(hasarmor) You nonchalantly toss your gear to the side before| With nothing in the way between the two of you,] you align his erection to your labia, sliding inch after inch of his meaty rod down your snatch. It would be comical how his member, at least a foot in length, somehow manages to slide in your body if not for the fact that it was made for it. You're the female counterpart of this midget after all. Your equally tiny body managing to accommodate his freakishly large prick is a simple matter of biology mixed with a tinge of black magic.[pg]You gasp in delight as the tip finally bottoms in and begins forcefully humping up and down, the sound of your shapely ass slamming against his churning balls filling the air. Pressure quickly builds up within you as you clench tighter against his dick. You're on the verge of an orgasm when you notice the dimwit's cock begin to tense up. No way, is this idiot cumming before you, let alone without your permission? You grab his balls with your hands and unleash a spell closing the valve just as he's about to ejaculate. The imp now looks at you with stupor mixed with terror.[pg]"*Nooo! Please, anything but this!*"[pg]Pets don't get to argue or plead, just who does he think he is?! He should be grateful to be allowed to taste your pussy with his unworthy dick.[if (((keyItem("Dildo") < 0) && (keyItem("Deluxe Dildo") < 0)))] Annoyed, you fetch your backpack grab a dildo and cut short his pitiful cry by forcing the toy into his mouth. With the moron now properly gaged, you[else] You[/if] resume your ride, the imp’s balls increasing in volume after each trust as a buildup of cum is sealed within. You reach your first orgasm and keep on raping him until his balls are big enough to act as pillows for you to rest on.Thoroughly satisfied, you unplug from the tormented imp, his cock sliding out of your cunt with a wet pop before you take several steps as he seems on the verge of eruption, yet still bound by your magic. [if (((keyItem("Dildo") < 0) && (keyItem("Deluxe Dildo") < 0)))] You remove the toy from his mouth only when your sure he won't protest further. [/if]The tormented imp gives you a pleading stare, his mouth foaming from the accumulated pleasure.[pg]Well, he did fulfill his purpose but keeping him around as a lackey to do your bidding wouldn't be so bad. You tell him that if he pledges fealty to you and the book, you will allow him the right to cum. Otherwise, you're not beyond leaving him here to agonize forever.[pg]"*Please [if (gender() != 2)]master[else]mistress[/if], don't leave me like this! Please let me cum I can't..I can't keep up like this! Make it stop!*"[pg]Staring at your book you confirm that the imp indeed willingly surrendered his being to your care as a new inky note appears in the tome of imp. Satisfied with this you undo the spell, his cock unleashing a lovely fountain of white cream all around him. You almost get painted yourself but flap your tiny wings to evade the jet moving out of reach.[pg][do fx sexReward("cum", "Vaginal")][do fx addPerkValue("ImpNobility", 1, 1)]Done here you open your book which promptly pulls the spent imp form inside for reeducation and your later perusage. Satisfied with the result, you head back to camp. **You now have [$ perkv('ImpNobility', 1)] imp cohorts.**[do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.dominate_m"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2219"
todo: 0
---
You loom over the defeated imp, the weight of your throbbing erection only serving to entice you of the prize that awaits.[pg]He looks back at you warily, "*Well? Just get on with it already.*"[pg]You grin in delight, baring your teeth. Oh, you plan on giving him what he's asking for, but perhaps not quite how he wants it.[pg][if (hasarmor)You disrobe immediately, not giving a moment's hesitation.[pg]]Looming over him, you force him on his stomach before pressing his face into the dirt. The imp below you grunts, yet still raises his ass toward you for easier access.[pg]The slut wants it, but you want to make sure he knows his place beneath you.[pg]Now that you've positioned yourself behind him properly, your pre-leaking [cock] throbs with greater intensity as you circle the tip of your erection around his hole. He's already wet himself, the more to toy with.[pg]He grunts eagerly as you begin to drive your [cock] in. You have to put your entire weight into it as you keep your other hand rubbing his face into the earth beneath you.[pg]He reaches down to begin jerking himself off but you're not so willing to let him enjoy himself yet. You reach your other hand down as your weight collapses onto him.[pg]You grin wickedly as you force a vice grip onto his meaty shaft. He's not going to cum until you let him. Otherwise, how will he learn his place beneath you?[pg]The imp grunts with need, "*No, please! Please let me cum, anything but this, I'll do anything.*"[pg]Anything? Then he'll just have to learn how to cum when you let him.[pg]The imp lets loose a pitiful whine but slowly submits his place as you continue pounding at him. You tighten your grip on him as his member desperately tries to swell, forcing seed past your grip, yet you hold tight, not wanting him to get the slightest amount of release.[pg]Your [balls] slap against his rear as your thrusts grow in intensity. The imp seems to be getting accustomed to his place as he leans back into you, desperate for more of your length. Perhaps he's trying to get you off quicker for himself[pg]You press his face harder against the ground again, not wanting him to forget who's in control here.[pg]Your length begins pulsating with a greater rhythm as a familiar heat builds up deep within you. Your thrusts grow frantic as his sphincter grips onto you tighter, ready to milk you for everything you're worth.	[pg]"*Please cum in me. Make me yours, I'll do anything for you!*"[pg]Your grip tightens as you demand he pledge his allegiance to you. Beg for mercy as he forfeits his ownership to you.[pg]"*Pleasepleaseplease master! Let me cum, I'll do it!*"[pg]Staring at your book you confirm that the imp indeed willingly surrendered his being to your care as a new inky note appears in the tome of imp. Now that he's surrendered to you, you're all the more ready to heed his demand. With a loud moan, you hit your climax, unloading wave after wave of seed into him as you finally loosen your grip on him.[pg]The imp howls in pleasure as he cums, drenching the ground beneath him with his corrupted cum.[pg][do fx sexReward("Default", "Dick", true, false)][do fx addPerkValue("ImpNobility", 1, 1)]Done here you open your book which promptly pulls the spent imp form inside for reeducation and your later perusage. Satisfied with the result, you head back to camp. **You now have [$ perkv('ImpNobility', 1)] imp cohorts.**[do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_pack_encounter"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2247"
todo: 1
---
During your searching thou current location you suddenly hear sound of many wings flapping.  Turning around you notice a large group of imps flying toward you.  In no time they catch up to you and surrounds.  No way around it, you ready your [weapon] for the fight.[do combat ImpPack]

<<<SCENE>>>
---
id: "imp_scene.imp_pack_encounter2"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2254"
todo: 1
---
During your searching thou current location you suddenly hear sound of many wings flapping.  Turning around you notice a large group of feral imps flying toward you.  In no time their catch up to you and surrounds.  No way around it, you ready your [weapon] for the fight.[do flag FERAL_EXTRAS = 4][do combat FeralImps]

<<<SCENE>>>
---
id: "imp_scene.defeat_imp_pack"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "M. Rape", "goto": "imp_scene.imp_pack_gets_raped_by_male", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 1)))"}, {"label": "F. Rape", "goto": "imp_scene.imp_pack_gets_raped_by_female", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 2)))"}, {"label": "M. Rape", "goto": "imp_scene.imp_pack_gets_raped_by_male", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 3)))"}, {"label": "F. Rape", "goto": "imp_scene.imp_pack_gets_raped_by_female", "if": "((((player.lust >= 33) && (gender() > 0))) && ((gender() == 3)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2263"
todo: 0
---
[if ((monster.hp <= 0))]The last of the imps collapses into the pile of his defeated comrades.  You're not sure how you managed to win a lopsided fight, but it's a testament to your new-found prowess that you succeeded at all.[else]The last of the imps collapses, pulling its demon-prick free from the confines of its loincloth.  Surrounded by masturbating imps, you sigh as you realize how enslaved by their libidos the foul creatures are.[/if][if (((player.lust >= 33) && (gender() > 0)))]

Feeling a bit horny, you wonder if you should use them to sate your budding urges before moving on.  Do you rape them?[/if]

<<<SCENE>>>
---
id: "imp_scene.imp_pack_gets_raped_by_male"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2280"
todo: 0
---
You walk around and pick out three of the demons with the cutest, girliest faces.  You set them on a ground and pull aside your [armor], revealing your [cocks].  You say, "*Lick,*" in a tone that brooks no argument.  The feminine imps nod and open wide, letting their long tongues free.   Narrow and slightly forked at the tips, the slippery tongues wrap around your [cock], slurping wetly as they pass over each other in their attempts to please you.

Grabbing the center one by his horns, you pull him forwards until your shaft is pressed against the back of his throat.  He gags audibly, but you pull him back before it can overwhelm him, only to slam it in deep again.  The girly imp to your left, seeing how occupied your [cock] is, shifts his attention down to your [if (hasBalls())][balls][else][if (hasVagina())][vag][else]ass[/if][/if], licking with care[if ((balls() == 0))] and plunging deep inside[/if].  The imp to the right wraps his tongue around the base [if (hasSheath())]just above your sheath [/if] and pulls it tight, acting as an organic cock-ring.

Fucking the little bitch of a demon is just too good, and you quickly reach orgasm.  [if (hasBalls())]Cum boils in your balls, ready to paint your foe white.  [/if]With a mighty heave, you yank the imp forward, ramming your cock deep into his throat.  He gurgles noisily as you unload directly into his belly.   Sloshing wet noises echo in the room as his belly bulges slightly from the load, and his nose dribbles cum.   You pull him off and push him away.  He coughs and sputters, but immediately starts stroking himself, too turned on to care.[if ((cumQ() > 1000))]  You keep cumming while the other two imps keep licking and servicing you.   By the time you finish, they're glazed in spooge and masturbating as well.[/if]

Satisfied, you redress and prepare to continue with your exploration.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_pack_gets_raped_by_female"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2306"
todo: 0
---
You walk around to one of the demons and push him onto his back.  Your [armor] falls to the ground around you as you disrobe, looking over your tiny conquest.  A quick ripping motion disposes of his tiny loincloth, leaving his thick demon-tool totally unprotected. You grab and squat down towards it, rubbing the corrupted tool between your legs [if ((vaginalWetness(0) >= 3))]and coating it with feminine drool [/if]as you become more and more aroused.  It parts your lips and slowly slides in.  The ring of tainted nodules tickles you just right as you take the oddly textured member further and further into your willing depths.[do fx cuntChange(15, true, true, false)]

At last you feel it bottom out, bumping against your cervix with the tiniest amount of pressure.  Grinning like a cat with the cream, you swivel your hips, grinding your [clit] against him in triumph.  [if ((player.clitLength > 3))]You stroke the cock-like appendage in your hand, trembling with delight.  [/if]You begin riding the tiny demon, lifting up, and then dropping down, feeling each of the nodes gliding along your sex-lubed walls.   As time passes and your pleasure mounts, you pick up the pace, until you're bouncing happily atop your living demon-dildo.

The two of you cum together, though the demon's pleasure starts first.  A blast of his tainted seed pushes you over the edge.  You sink the whole way down, feeling him bump your cervix and twitch inside you, the bumps on his dick swelling in a pulsating wave in time with each explosion of fluid.  [if ((vaginalWetness(0) >= 5))]Cunt juices splatter him as you squirt explosively, leaving a puddle underneath him.  [else]Cunt juices drip down his shaft, oozing off his balls to puddle underneath him.  [/if]The two of you lie together, trembling happily as you're filled to the brim with tainted fluids.

Sated for now, you rise up, your body dripping gooey whiteness.  Though in retrospect it isn't nearly as much as was pumped into your womb.[if (canGetPregnant())]  You'll probably get pregnant.[/if][do fx sexReward("cum", "Vaginal")][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14), 50)][/if][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.lose_to_an_imp_pack"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2330"
todo: 0
---
[if ((player.hp < 1))]Unable to handle your myriad wounds, you collapse with your strength exhausted.

[else]Unable to handle the lust coursing through your body, you give up and collapse, hoping the mob will get you off.

[/if]In seconds, the squirming red bodies swarm over you, blotting the rest of the room from your vision.  You can feel their scrabbling fingers and hands tearing off your [armor], exposing your body to their always hungry eyes.   Their loincloths disappear as their growing demonic members make themselves known, pushing the tiny flaps of fabric out of the way or outright tearing through them.   You're groped, touched, and licked all over, drowning in a sea of long tongues and small nude bodies.

You're grabbed by the chin, and your jaw is pried open to make room for a swollen dog-dick.   It's shoved in without any warmup or fan-fare, and you're forced to taste his pre in the back of your throat.  You don't dare bite down or resist in such a compromised position, and you're forced to try and suppress your gag reflex and keep your teeth back as he pushes the rest of the way in, burying his knot behind your lips.

[if ((biggestTitSize() > 1))]A sudden weight drops onto your chest as one of the demons straddles your belly, allowing his thick, tainted fuck-stick to plop down between your [allbreasts].  The hot fluid leaking from his nodule-ringed crown  swiftly lubricates your cleavage.  In seconds the little devil is squeezing your [breasts] around himself as he starts pounding his member into your tits.  The purplish tip peeks out between your jiggling flesh mounds, dripping with tainted moisture.[if ((biggestLactation() > 1))]  Milk starts to squirt from the pressure being applied to your [breasts], which only encourages the imp to squeeze even harder.[/if]

[/if][if (hasFuckableNipples())]A rough tweak on one of your nipples startles you, but your grunt of protest is turned into a muffled moan when one of the imp's tiny fingers plunges inside your [nipple].  He pulls his hand out, marveling at the sticky mess, and wastes no time grabbing the top of your tit with both hands and plunging himself in.[if ((biggestTitSize() < 7))]  He can only get partway in, but it doesn't seem to deter him.[else]  Thanks to your massive bust, he is able to fit his entire throbbing prick inside you.[/if]  The demon starts pounding your tit with inhuman vigor, making the entire thing wobble enticingly.  The others, seeing their brother's good time, pounce on [if ((totalNipples() > 2))]each of [/if]your other [nipple][if ((totalNipples() > 2))]s[/if], fighting over the opening[if ((totalNipples() > 2))]s[/if].  A victor quickly emerges, and in no time [if ((totalNipples() == 2))]both[else]all the[/if] openings on your chest are plugged with a tumescent demon-cock.

[/if][if (!(hasVagina()))]Most of the crowd centers itself around your lower body, taking a good long look at your [asshole].  An intrepid imp steps forwards and pushes his member into the unfilled orifice.  You're stretched wide by the massive and unexpectedly forceful intrusion.  The tiny corrupted nodules stroke every inch of your interior, eliciting uncontrollable spasms from your inner muscles.  The unintentional dick massage gives your rapist a wide smile, and he reaches down to smack your ass over and over again throughout the ordeal.[do fx buttChange(12, true, true, false)]

[else]Most of the crowd centers itself around your lower body, taking a good long look at your pussy and asshole.  Two intrepid imps step forward and push their members into the unplugged orifices.  You're stretched wide by the massive, unexpectedly forceful intrusions.  The tiny corrupted nodules stroke every inch of your interiors, eliciting uncontrollable spasms from your inner walls.  The unintentional dick massage gives your rapists knowing smiles, and they go to town on your ass, slapping it repeatedly as they double-penetrate you.[do fx buttChange(12, true, true, false)][do fx cuntChange(12, true, true, false)]

[/if][if ((cockTotal() > 0))]Some of the other imps, feeling left out, fish out your [cocks].  They pull their own members alongside yours and begin humping against you, frotting as their demonic lubricants coat the bundle of cock with slippery slime.   Tiny hands bundle the dicks together, and you find yourself enjoying the stimulation in spite of the brutal fucking you're forced to take.  Pre bubbles up, mixing with the demonic seed that leaks from your captors members until your crotch is sticky with frothing pre.

[/if]As one, the crowd of demons orgasms.  Hot spunk gushes into your ass, filling you with uncomfortable pressure.  [if (hasVagina())]A thick load bastes your pussy with whiteness, and you can feel it seeping deeper inside your fertile womb.  [/if]Your mouth is filled with a wave of thick cream.  Plugged as you are by the demon's knot, you're forced to guzzle down the stuff, lest you choke on his tainted baby-batter.[if ((biggestTitSize() > 1))]  More and more hits your chin as the dick sandwiched between your tits unloads, leaving the whitish juice to dribble down to your neck.[if (hasFuckableNipples())][if ((totalNipples() == 2))]  The pair[else]  The group[/if] of cocks buried in your [nipple] pull free before they cum, dumping the spooge into the gaping holes they've left behind.  It tingles hotly, making you quiver with pleasure.[/if][/if]  Finally, your own orgasm arrives, [if ((cockTotal() == 0))]and you clench tightly around the uncomfortable intrusion.[else]and [eachcock] unloads, splattering the many demons with a bit of your own seed.  You'd smile if your mouth wasn't so full of cock.  At least you got to make a mess of them![/if][if (hasVagina())]  Your cunt clenches around the invading cock as orgasm takes you, massaging the demonic tool with its instinctual desire to breed.  Somehow you get him off again, and take another squirt of seed into your waiting cunt.[/if]

Powerless and in the throes of post-coital bliss, you pass out.[if (hasCock())][do fx sexReward("no", "Dick")][/if][do fx sexReward("cum")][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.capture_feral_imp"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2404"
todo: 0
---
[do flag GALIA_AFFECTION = 10]You proceed to stow the weakened body of the crazed imp into the enchanted bag.

<<<SCENE>>>
---
id: "imp_scene.kill_imp"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Take Skull", "goto": "imp_scene.take_skull"}, {"label": "Harvest", "goto": "imp_scene.harvest_bones", "if": "(perk.PrestigeJobNecromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2410"
todo: 0
---
[do flag IMPS_KILLED += 1]You make a quick work of the imp before dragging the corpse away. That's one less foul creature prowling the realms. [if (perk.Purifier)][do fx purifyDemonBonus()][/if][if (perk.QueenOfTheFairies)][do fx QueenOfTheForestDemonBonus()][/if][if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "imp_scene.kill_feral_imp"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Take Skull", "goto": "imp_scene.take_skull2"}, {"label": "Harvest", "goto": "imp_scene.harvest_bones", "if": "(perk.PrestigeJobNecromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2427"
todo: 0
---
[do flag IMPS_KILLED += 1]You make a quick work of the feral imp before dragging the corpse away. That's one less foul creature prowling the realms. [if (perk.Purifier)][do fx purifyDemonBonus()][/if][if (perk.QueenOfTheFairies)][do fx QueenOfTheForestDemonBonus()][/if][if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "imp_scene.harvest_bones"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2450"
todo: 0
---
You take your time to harvest material. You acquired [$ (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1))] bones![do fx addPerkValue("PrestigeJobNecromancer", 1, (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1)))][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.recruit_imp"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2459"
todo: 0
---
[do fx addPerkValue("ImpNobility", 1, 1)]Done here you open your book which promptly pulls the spent imp form inside for reeducation and your later perusage. Satisfied with the result, you head back to camp. **You now have [$ perkv('ImpNobility', 1)] imp cohorts.**[do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.rape_imp_with_dick__1"
npc: "imp_scene"
image: "imp-win-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:95"
todo: 0
---
[if (1)][do fx destroyItems("CONDOM", 1)]You first unwrap the condom wrapper and slide the latex all evenly all over your [$ desc('cock', 0)] until it's fully covered.[/if][if ((cockTotal() == 1))]With a demonic smile you grab the insensible imp and lift him from the ground by his neck.  The reduced airflow doesn't seem to slow his feverish masturbation at all, and only serves to make him harder.[if (!(isTaur()))]  You casually unclasp your [armor] and reveal your [$ desc('cock', 0)], [if (((breastRows() > 0) && (breastRating(0) > 2)))]smashing him against your [breasts] while you jerk hard on your [$ desc('cock', 0)], bringing it to a full, throbbing erection.[else]stroking it to full hardness languidly.[/if][/if]

With no foreplay, you press your [$ desc('cock', 0)] against his tight little pucker and ram it in to the hilt.  The imp's eyes bulge in surprise even as a thick stream of pre leaks from his [monster cockshort].  You grab him by his distended waist and brutally rape the little demon, whose claws stay busy adding to his pleasure.[if ((cockType(0) == "CAT"))]  The tiny creature's claws dig into your sides at the feeling of soft, hooked barbs stroking his sensitive insides.[/if][if (((cockLength(0) >= 7) && (cockLength(0) <= 12)))]  Each thrust obviously distorts the imp's abdomen.  It amazes you that it doesn't seem to be hurting him.[/if][if ((cockLength(0) > 12))]  Each plunge into the imp's tight asshole seems to distort its entire body, bulging obscenely from its belly and chest.  Amazingly he doesn't seem to mind, his efforts focused solely on his sorely throbbing demon-dick.[/if]

The tight confines of the imp's ass prove too much for you, and you feel your orgasm build.[if (((balls() == 0) && (vaginaCount() > 0)))]  The cum seems to boil out from inside you as your [vag] soaks itself.  With delicious slowness you fire rope after rope of cum [if (1)]inside your condom.[else]deep into the imp's rectum.[/if][/if][if (((balls() == 0) && (vaginaCount() == 0)))]  The cum seems to boil out from inside you, flowing up your [$ desc('cock', 0)].  With delicious slowness, you fire rope after rope of cum [if (1)]inside your condom.[else]deep into the imp's rectum.[/if][/if][if (((cumQ() >= 14) && (cumQ() <= 30)))]  Your orgasm drags on and on, until your slick jism is dripping out around your [$ desc('cock', 0)].[/if][if (((cumQ() > 30) && (cumQ() <= 100)))]  Your orgasm seems to last forever, jizz dripping out of [if (1)]your condom[else]the imp's asshole[/if] around your [$ desc('cock', 0)] as you plunder him relentlessly.[/if][if ((cumQ() > 100))]  Your orgasm only seems to grow more and more intense as it goes on, each spurt more powerful and copious than the last.  [if (1)]Your condom swells nearly to the point of bursting, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[else]The imp begins to look slightly pregnant as you fill him, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[/if][/if]

Satisfied at last, you pull him off just as he reaches his own orgasm, splattering his hot demon-cum all over the ground.   You drop the imp hard, and he passes out, dripping [if (1)]semen[else]mixed fluids[/if] that seem to be absorbed by the dry earth as fast as they leak out.[/if][if ((cockTotal() >= 2))]With a demonic smile you grab the insensible imp and lift him from the ground by his neck.  The reduced airflow doesn't seem to slow his feverish masturbation at all, and only serves to make him harder.[if (!(isTaur()))]  You casually unclasp your [armor] and reveal your [cocks], [if (((breastRows() > 0) && (breastRating(0) > 2)))]smashing him against your [breasts] while you jerk hard on one of your [$ desc('cock', 0)]s, bringing it to a full, throbbing erection.[else]stroking one of your members to full hardness languidly.[/if][/if]

With no foreplay, you press a [$ desc('cock', 0)] against his tight little pucker and ram it in to the hilt.  The imp's eyes bulge in surprise even as a thick stream of pre leaks from his [monster cockshort].  You grab him by his distended waist and brutally rape the little demon, whose claws stay busy adding to his pleasure.[if (((cockLength(0) >= 7) && (cockLength(0) <= 12)))]  Each thrust obviously distorts the imp's abdomen.  It amazes you that it doesn't seem to be hurting him.[/if][if (((cockLength(0) > 12) && (cockLength(0) <= 18)))]  Each plunge into the imp's tight asshole seems to distort its entire body, bulging obscenely from its belly and chest.  Amazingly he doesn't seem to mind, his efforts focused solely on his sorely throbbing demon-dick.[/if]

The tight confines of the imp's ass prove too much for you, and you feel your orgasm build.[if (hasBalls())]The cum seems to boil in your balls, sending heat spreading through your [$ desc('cock', 0)] as your muscles clench reflexively, propelling hot spurts of jism deep into the imp's rectum.  Your other equipment pulses and dripples steady streams of its own cum.[/if][if (((balls() == 0) && (vaginaCount() > 0)))]The cum seems to boil out from inside you as your [vag] soaks itself.  With delicious slowness you fire rope after rope of cum [if (1)]inside your condom.[else]deep into the imp's rectum.[/if]  Your other equipment drizzles small streams of jizz in sympathy.[/if][if (((balls() == 0) && (vaginaCount() == 0)))]The cum seems to boil out from inside you, flowing up your [$ desc('cock', 0)].  With delicious slowness, you fire rope after rope of cum [if (1)]inside your condom.[else]deep into the imp's rectum.[/if]  Your other equipment drizzles small streams of jizz in sympathy.[/if][if (((cumQ() >= 14) && (cumQ() <= 30)))]  Your orgasm drags on and on, until your slick jism is dripping out around your [$ desc('cock', 0)].[/if][if (((cumQ() > 30) && (cumQ() <= 100)))]  Your orgasm seems to last forever, jizz dripping out of [if (1)]your condom[else]the imp's asshole[/if] around your [$ desc('cock', 0)] as you plunder him relentlessly.[/if][if ((cumQ() > 100))]  Your orgasm only seems to grow more and more intense as it goes on, each spurt more powerful and copious than the last.  [if (1)]Your condom swells nearly to the point of bursting, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[else]The imp begins to look slightly pregnant as you fill him, and tiny jets of cum squirt out around your [$ desc('cock', 0)] with each thrust.[/if][/if]

Satisfied at last, you pull him off just as he reaches his own orgasm, splattering his hot demon-cum all over the ground.   You drop the imp hard, and he passes out, dripping mixed fluids that seem to be absorbed by the dry earth as fast as they leak out.[/if][do fx sexReward("Default", "Dick", true, false)][if (!(1))][do stat cor += 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.imp_gangabanga_explosions__get_swarmed"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1099"
todo: 0
---
[if (!(status.ImpGangBang))]The imps stand anywhere from two to four feet tall, with scrawny builds and tiny demonic wings. Their red and orange skin is dirty, and their dark hair looks greasy. Some are naked, but most are dressed in ragged loincloths that do little to hide their groins. They all have a [monster cockshort] as long and thick as a man's arm, far oversized for their bodies. Watching an imp trip over its [monster cockshort] would be funny, if you weren't surrounded by a horde of leering imps closing in from all sides...

[do fx createStatusEffect("ImpGangBang", 0, 0, 0, 0)][/if]The imps leap forward just as you start to ready your [weapon], one sweaty imp clinging to your arm[if ((player.weaponName != "fists"))] while another kicks your weapon out of reach[/if]. [Themonster] surges forward and grapples you. Imps grope your body and hump their [monster cockshort] against your legs, smearing their sweat and pre-cum into your [skin.type]. The rest of [themonster], a dozen or more imps, all leer at you and laugh as they slap and pinch your body. The imps have sharp claws, tiny sharp teeth, and short horns on their heads. They scratch, claw, and bite at you with all of these weapons as they try to pull you down to the ground. One bold imp leaps forward and grabs your [if ((cockTotal() > 0))][$ desc('cock', 0)][else][nipple][/if], twisting and pinching hard enough to make you yelp in pain. [Themonster] stinks of sweat and pre-cum, and their moist grips and obscene smirks leave you with no doubts about what they will do to you if you lose this fight.

[Themonster] overwhelms you, dragging you to the ground with sheer numbers. There are at least two imps on each limb, holding you spread-eagled on the cold ground while other imps stroke your body. [if ((biggestTitSize() > 0))]Imps surround your chest, slapping their [monster cockshort]s on your [allbreasts] and rubbing their slippery pre-cum into your [nipple].  [/if]Others stand over your head, their cocks bobbing inches from your face as they jack off. A thick musk wafts off their cocks, and the smell of it makes your sinuses tingle. Two more imps take position between your legs, sliding their cocks along your thighs while stroking your [vag] and flicking your [clit].[if ((cockTotal() > 0))]An imp rubs his hand across his cock-head, smearing it with his pre-cum. He rubs his hand over your [cocks], making your cock-skin tingle as his fluid soaks into you.[/if]

[Themonster] snickers lewdly as your nipples harden and your pussy moistens. One of the imps between your legs slides his shaft along your pussy lips, teasing your [clit] with the tip of his cock.  [if ((player.cor < 50))]You renew your struggles, trying to break free of your captors. They only laugh and bear down harder on you.  [else]You buck your hips, trying to capture his [monster cockshort] with your [vag].  [/if]Before he can thrust into you, the imp is shoved aside by the biggest imp you've ever seen.

Four feet tall and broader and healthier looking than any imp you've seen before, with a face as much bull as imp, this new imp has mottled grey skin, broad purple demon wings, two curving bullhorns on his head, and a horse-cock big enough to choke a minotaur. The mushroom-like head of it bobs just below his mouth, and his snake-tongue darts out to flick a bit of pre-cum off the head and onto your groin. You shudder as the hot fluid stings the sensitive skin of your [vag][if ((cockTotal() > 0))] and [cocks][/if]. His [balls] are each the size of your fist and slick with sweat. He slaps his sweaty balls against your [vag] nearly scalding you with the heat.  [if ((player.cor < 33))]You yelp and buck your hips to escape the heat.  [/if]He grabs your hips and slowly drags his shaft down your pussy, each ridge of his demonically-hot horse-cock hitting your clit and pulling at your lips. Finally the broad horse-like head of his shaft catches on your [clit], and the hot pre-cum dribbles over your sensitive flesh. The big imp sneers as you whimper, and drags his cock-head down to the opening of your [vag]. The other imps watch and stroke themselves as their master pulls his hips back to push into you.

[if ((player.cor < 50))]You scream for help[else]You moan with lust[/if] as the inhumanly hot cock-head stretches your pussy lips, your cries vanishing into the dark skies above. Two imps grab your hair and pull your head up, forcing you to watch as their master pushes his corrupted cock into you. Other imps spread your [legs] even wider, leaving you helpless as the big imp slides his swollen meat into your [vag]. You squirm and twist against the imps holding you down as the hot flesh almost burns your sensitive cunt. You can smell the hot sweat steaming off his shaft, and your pussy-fluids start to steam as well as he forces his cock-head into your [vag]. His huge cock-head bulges your groin, and you watch [if ((player.cor < 50))]in helpless terror as the bulge inches up from the base of your groin towards your stomach. You let out a shuddering moan of pain as inch after inch of monstrous horse-cock stretches your belly[else]panting in lust as the monstrous horse-cock pushes your flesh aside to make room for itself[/if]. [do fx cuntChange(monster_cockArea(1), true)]

You can feel every ridge and pulsing vein of his cock pulling on the lining of your stretched cunt. You tremble helplessly around the huge shaft, fully impaled on the imp's mutated bull-cock.

Every pulse of his heart makes his cock twitch, making you shake in time to the shaft pulsing in your cunt. The imps jeer at you, masturbating over your shaking body. The big imp flexes his thighs, and the bulge of his cock-head bounces high in your belly. The other imps laugh as you [if ((player.cor < 50))]whimper, spasming as the hot shaft presses against new areas[else]moan in pleasure, rotating your hips around this incredible cock[/if] in your stuffed [vag]. The big imp sneers and bounces his cock again, watching [if ((biggestTitSize() >= 3))]your [allbreasts] roll on your chest as you squirm[else]your eyes roll back as you squirm[/if].  [if ((cockTotal() > 0))]Your [cocks] slaps against your distended belly as you shake.[/if]

Finally the big imp pulls back his horse-cock, each ridge pulling on your pussy flesh as he slides out. An imp reaches out and slaps the bulge as it withdraws, making you yelp and buck.  [if ((cockTotal() > 0))]Your [cocks] bounces as the bulge passes under it.  [/if]You moan as the mushroom-head reaches the entrance of your [vag], your stretched pussy-flesh slowly returning to normal. The master imp pushes forward again, reclaiming your pussy for his monstrous cock. [if ((player.cor < 50))]You try to pull your hips back, fighting to break free as the bulge of his cock-head works its way high up into your belly. You're held down by too many imps. You can only writhe around the hot shaft stretching out your [vag]. Your head is held steady by two imps, you can't even look away as their master rapes you. The big imp grunts as his cock-head pops past your cervix, and you moan and shake in pain.[else]You moan in ecstasy as the hot horse-cock pushes deep into your [vag], turning every inch of your pussy into a pleasure-sheath for the big imp. You know you're nothing but a fuck-toy for this corrupt creature, just a wet pussy for him to fill with cum, and the thought almost makes you orgasm as he forces his huge cock-head past your cervix.[/if]Finally, the corrupt cock bottoms out against your womb. The imp pulls back again, and starts to fuck you slowly.

The big imp grinds his hips as he thrusts and pulls, rubbing his cock-ridges against every part of your [vag].  While sliding his mutated horse-cock in and out of you the imp rubs his hands along your mound, pulling it open or forcing it tight as he takes you. Your pussy juices steam off his cock as he pumps, and hot pre-cum dribbles down your crack to your [asshole]. [if ((player.cor < 50))]The pain as this huge cock stretches you is overwhelming, but every thrust rubs more corrupted pre-cum into your pussy walls. You start to pant as the imp rapes you, using your body for his own pleasure. Your nipples swell as the heat of his pre-cum soaks through your body. The huge shaft forces your [clit] out, and the steaming fluids splashing on it make it tingle almost painfully. Your whimpers and moans of pain start to take on a different tone, and the master imp starts to fuck you faster.[else]Pain and pleasure blend into one as the huge horse-cock stretches you, rubbing pre-cum into steaming pussy. You moan as the big imp fucks you, turning you into a mindless fuck-puppet. Your [clit] swells painfully as hot juices splash over it. Your [nipple] tingle almost painfully as the heat of his pre-cum spreads through your body.[/if]

The other imps continue to jerk-off over you as the big imp impales you again and again on his shaft. Their pre-cum starts to splatter down on your body, and they pant as they watch you build towards your orgasm.  [if ((biggestTitSize() >= 3))]Your [allbreasts] bounce and jiggle back and forth as the master imp roughly fucks you.  [/if][if ((cockTotal() > 0))]Your [cocks] swell painfully as the rough fucking pumps blood into your groin.  [/if]The big imp's snake tongue lashes out to incredible length and wraps around one of your [nipple]s, pulling at it and stretching the flesh under it. He moves his tongue back and forth between your nipples, alternating between stretching and flicking them. [if ((cockTotal() > 0))]He draws his tongue back and wraps it around your [cock], sliding its length along your shaft and flicking his tongue over your cock-head.[else]His tongue flicks down to your [clit], the split ends of it teasing your clit.[/if]  You gasp in time to the big imp's thrusts, whimpering when his cock or tongue hit a sensitive point.  [if ((player.cor < 50))]You're being raped by a demon, forced to take an inhuman cock, and you're about to cum hard. This corrupted land has left its mark on you.[else]This corrupted land has left its mark on you. You could never have taken a cock this big before you arrived here.[/if]  You moan as you rise towards your orgasm.

The master imp pounds at you as hard as he can, driving his [$ 'demon-cock'] deeper into you. His grunts come closer and closer together. Your head still held up, you watch as the imps around you start to cum. They spray your body with thick globs of cum, splattering it across your belly[if ((biggestTitSize() >= 3))] and [allbreasts][/if]. The master imp pounds into you and you can see his [balls] swell. Through the haze of your approaching orgasm you realize what's about to happen. Those oversized balls are about to pump more cum into you than any normal man could ever produce. They're going to pump demonic cum right into your womb.  [if ((player.cor < 50))]You scream as the base of his horse-cock bloats with corrupted jism, the thick bulge stretching your pussy even more as it pumps along the imp's shaft. The bulge swells your belly, and you watch as it moves towards your womb. Another thick bulge forms at the base of the master imp's cock, and you thrash wildly, yelling in protest. "*NOO - O - O - OOOOHhh!*" The hot cum floods into your womb, and you hit your own orgasm, shaking as your [vag] clamps down on his cock and milks it of waves of cum. Another orgasm hits on the heels of the first one, and you buck as more demon-cum floods your womb. Gasping for air, you continue to come as your belly swells. Even as he pumps more corrupt cum into you the big imp keeps raping you, forcing you to another peak before you've come down from the last one.[else]The thought of all that demon-jism in your womb pushes you over the edge. You cum hard, bucking your hips against the horse-cock pumping hot cum into your belly. Your eyes roll back in your head, and you scream out your ecstasy as thick jets of cum fill your pussy. The imp keeps thrusting into his fuck-toy even as he fills your womb with his cum, forcing you to another peak before you've come down from the last one. The big imp is your master now.[/if]  You nearly black out as the orgasm blasts through you,  arching your back off the ground as the orgasm wracks your body, eyes rolling back in your head as your womb swells.

Imp-jism rains down on your helpless spasming body. The imps spew cum into your hair, across your swollen belly, over your face[if ((cockTotal() > 0))], and cum-dripping [cock][/if][if ((biggestTitSize() >= 3))], and bouncing [allbreasts][/if]. [Themonster] is no longer holding you down. They masturbate over you as you claw at the ground with your hands, toes curling as you clamp your thighs tight around the big imp. Another pulse of demonic cum hits your womb. You wrap your legs around your master, forcing as much of his cock into you as possible. Arching your back, your eyes roll back in your head and you shriek as your womb stretches painfully, a final orgasm crashing through your cum-bloated body. You spasm around the cock that impales you, thrashing against the ground as [if (((biggestTitSize() >= 3) && (biggestLactation() > 1)))]milk spurts from your [nipple] and [/if]steaming fluids spew from your over-filled pussy. Unconsciousness follows close on the heels of this last orgasm, your mind shutting down even as your body still shudders.

You wake up later, body still twitching as tiny orgasms spark in your [vag]. It's still dark out. You lie in a pool of cooling cum and pussy juice. Your body is covered in long ropes of drying imp-cum, and your hair is plastered to the ground. There's no sign of the horde of imps or their big master. Your belly is as tight and distended as a woman on the verge of giving birth. It quivers as the flesh of your [vag] spasms. Over the swollen curve of your belly you can see steam rising from between your legs. You start to slip back into unconsciousness. [if ((player.cor < 50))]Your last coherent thought is to find a way to better hide your camp, so this never happens again.[else]Your last coherent thought is to find a way to make your own mutated master imp, one you can keep as a fuck-toy...[/if][do fx sexReward("cum")][do stat lib += 2][do stat cor += 3][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][if (combat.active)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_gangabanga_explosions__tag_team"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1227"
todo: 2
---
[if (status.ImpGangBang)][if ((player.cor < 50))]You can't tell if this is the same [monster name] as last time or not - all imps look alike to you.  The [monster name] surges forward, grabbing at your [legs] and arms and running their hands over your body. You struggle, but there are just too many to fight. The result is the same as last time...

[else]It's about time they showed up. It's not like there's a lot to do in these rocks, and you were getting bored. You grab an imp dick in either hand and spread your legs as other imps grope your thighs...

[/if][/if]The [monster name] swarms over you, dragging you to the ground as [if ((player.cor < 50))]you punch and kick wildly, determined not to let them take you[else]you twist and struggle in their grips, determined to make them work for their fun[/if]! They pull you down over a fallen log, ass resting above your head. Two imps sit on your arms, their gonads rubbing against your biceps, and rub their hands over your shoulders and chest. Others stretch your [if (isNaga())]coils out, twisting them around a log to hold you still.

[else][legs] wide apart, holding them against the log.

[/if][Themonster] makes short work of your [armor], unbuckling straps and stripping you quickly. [if ((biggestTitSize() > 0))]An imp mounts your chest and slaps his [monster cockshort] between your [allbreasts], squeezing them tight over his cock as he rubs back and forth.  [/if][if ((cockTotal() == 1))]Your [cock] is seized by an imp, who licks the tip with his inhumanly nimble tongue while he strokes the shaft.  [/if][if ((cockTotal() > 1))]Two imps seize your [cocks], licking the tips with their inhumanly nimble tongues while they stroke the shafts.  [/if][if ((player.cor < 50))]You fight to free your arms and shake the imp off your chest while tiny hands slide over your face. They tug at your lips and try to pry your jaws open[else]You writhe in the grasp of the imps, reveling in the sensations of being spread open and completely at the mercy of these demons. Tiny hands slide over your face, and you lick and suck at the fingers[/if].

[if ((biggestTitSize() > 0))]Hands slide over your [allbreasts], pinching and pulling at your nipples. The imp riding your [breasts] licks your tit-flesh, slowly working his tongue up towards your [nipple]. Finally, the imp's tongue reaches your nipple, wrapping around and pulling at the tingling flesh. [if ((player.cor < 50))]You can't escape the tongue lapping and pulling at your [nipple]. You shake your head to deny the pleasure, but your breathing comes faster and faster as lust invades your body.[else]The tongue squeezing and tugging your nipple floods your body with lust. You moan and arch your back, offering your tits to the imp riding your chest. You can hear your pulse pounding in your ears as you pant in desire.[/if]  Suddenly you feel tiny needle-sharp teeth pierce your nipple. You scream as venom pumps into your tits, red-hot poison that makes your [allbreasts] feel as though they were being stung by bees. You moan in pain as your breasts start to swell, the imp rider biting into your other nipple to pump demon-taint into it.[if (hasFuckableNipples())]With the imp's taint seeping into your [nipple], each one's cunt-like shape begins swelling. The fuckable orifices engorge into larger and fatter looking labia, becoming fuller cunts each with an engorged clitoral nub the size of a golf ball. Their color deepens as the skin of your nipple-cunts becomes tighter and smoother.  The imp giggles and continues nibbling the newly swollen sensitive flesh, injecting further doses of venom.[/if]

[do fx growTits(2, breastRows(), false, 1)][do fx boostLactation(0.5)][/if]The master of this [monster name] steps up [if (isNaga())]alongside your taut tail[else]between your [legs][/if], leering down at your trapped body. Four feet tall and broader and stronger than any imp in the pack, with a face as much dog as imp, this new imp has grey fur, broad black demon wings, two long demon-horns on his head, and a dog-cock big enough to choke a minotaur. Pre-cum drips from the broad tip of it, dripping down onto your [if ((cockTotal() > 0))][cocks][else][vag][/if].  The heat stings your flesh. The imps licking your groin lap up the hot fluid, cooling you with their saliva. The big imp sneers as you whimper, and drags the head of his dog-cock down to your [vagorass].  He thrusts brutally, shoving the head of his [$ 'demon-cock'] into your [vagorass]. [if ((player.cor < 50))]You screech in agony as the big imp forces his mutated wolf-cock into your hole, brutally shoving thick inch after inch of painfully hot dog-cock deeper into you than anything should ever go.  [else]The master imp's painfully hot dog-cock stretches your hole wider than it ever should be, and you moan in perverse ecstasy.  [/if]His huge dick-knot bumps against the entrance of your [vagorass].

[if ((biggestTitSize() > 0))]The big imp reaches past your tit-rider and grabs one of your painfully distended breasts in each hand, mauling and bouncing the flesh as if weighing them. You gasp in pain as your [allbreasts] swell further at his touch.  [/if]Your mouth gapes open, and an imp takes the chance to stuff it full of cock.  The master imp grabs your hips and starts to fuck you hard, pistoning his steaming cock in and out of your [vagorass]. [if ((biggestTitSize() > 1))]The rough fucking shakes your breasts, and the imp sucking your nipples clings tightly to your monstrously swollen [allbreasts]. Your [breasts] have grown three cup sizes since the imp pumped his venom into you.  [/if]The imp fucking your face grabs your [hair] and jaw, forcing your head back so he can ram his cock into your throat. The obscene bulge sliding in your throat matches the bulge in your belly. The smaller imp pulls back just enough to let you gasp for air, then thrusts into your throat again. The big imp pounds the knot of his dog-cock against your [vagorass], not caring that he's stretching you beyond normal human endurance. [if ((player.cor < 50))]You're being raped again by demons, impaled on cocks like a roast pig on a spit, and you can feel your lust rising.  This corrupted land has left its mark on you.[else]This corrupted land has left its mark on you. You could never have taken a cock this big before you arrived here.[/if]

[if ((biggestTitSize() > 0))]An ache starts deep in the base of your tits and works its way to your sore [nipple]. Your already bloated nipples swell as your rider suckles, and you gasp as the first rush of milk spills into his mouth. Your rider milks your udders, moving his hands between your [allbreasts] and forcing out more milk than he could ever drink. Other imps lick the milk from the shiny skin of your swollen breasts.

[/if]The smaller imp slams his cock as deep into your throat as it will go, slapping his [balls] against your face. He cums, balls twitching as they pump spunk down your throat. You can feel your stomach stretching, but you're more worried about breathing. The imp cums for an impossibly long time, streams of jism pouring into you. The edge of your vision starts to go red, and your chest heaves as you fight for air. Finally, the imp draws his cock out of your throat, spraying his last gobs of cum over your face as you gasp in huge lungfuls of air. The sudden rush of oxygen pushes you over the edge, and you cum hard. Your body arches and your eyes roll back in your head as you twist around the demonic dog-cock pounding into you. You shriek as your [vagorass] spasms on the steaming pole that impales it. Another imp shoves his cock in your mouth as you scream, throat convulsing around his cock-head.[if ((cockTotal() > 0))]  Your [cocks] shoots cum across your belly and into the waiting mouths of the imps licking your crotch.[/if]

[if ((biggestTitSize() > 0))]Imps lick milk from your bloated [breasts] as your rider milks you.  As one imp drinks his fill, staggering away with a sloshing belly, another steps up to guzzle from your milk-spewing udders.

[if (hasFuckableNipples())]The imp rider grabs the fat folds of one of your nipplecunt's 'labia' and grins mischeviously. He rubs his obscene erection all over the milk stained surface of your nipple-cunt's clit and begins to press the head of his bulbous imp cock into the swollen orifice against the flow of milk. You know no woman in your village could have handled an aroused cock this big, and yet now this imp on your [allbreasts] is about to ram just such an erection into one of your [nipple]s. He tugs and pulls and pulls again on your nipple-cunt's sensitive labia, forcing his cock to push into the flesh of your [breasts]. Your taut flesh burns with his venom already, and is now violated by the presence of his demonic flesh rod.  [if ((biggestTitSize() <= 5))]You feel the bulbous head of his cock squeeze further and deeper until it pushes up against your ribs.[else]You feel the unnaturally large erection spear the fat filled depths of your [breasts] until at last the imp has shoved himself in to his hilt. He smiles at the sensation of having his manhood completely engulfed in your [breasts].[/if]  Back and forth he begins fucking your tit as if it were a regular pussy, and it occurs to you that such a description isn't far from the truth. You gasp in pleasure as a strange kind of minor orgasm ripples through your tit and the taut skin of your mammary feels tighter as the [breasts] momentarily spasms around the imp's manhood. The horny little demon slaps your nipplecunt's clit in gleeful victory and jumps to the next breast to repeat his lewd fucking on a fresh hole.

[/if][/if]The imp-cock in your throat spasms and its owner rams as deep into you as he can get. He floods your already swollen stomach with inhuman amounts of cum. Again you feel yourself about to black out as the demon pumps jism into you. He pulls out, and again you orgasm as you wheeze for air. Another imp forces his cock down your throat as you moan and gasp. Your body shakes in pleasure on the big imp's dog-cock.  Tightening his grip on your [hips] the master imp howls and slams his shaft into your [vagorass]. His unnaturally huge knot stretches the entrance of your hole, and he hammers into you again. [if ((player.cor < 50))]You howl around the imp-cock stretching your throat. The bloated knot opens your hole far beyond anything you've endured before. Your violent thrashing throws the imps off your [legs], and you kick uselessly, thrashing and bucking as the swollen dog-cock plunges deeper into you.[else]The master imp's bloated knot stretches your entrance and plunges into your hole with a loud *pop*. Another orgasm hits you as the dog-cock rams even deeper into you. You howl around the imp-cock stretching your throat, thrashing and bucking as your orgasm shakes you. Your violent thrashing throws the imps off your legs, and you wrap your legs around the big imp, pulling him further into your hole.[/if] The big imp howls again as he cums, each wave of steaming demon-cum stretching his knot and shaft even more. His cum-pumping dog-cock is bottomed out deep in your [if (hasVagina())]womb[else]guts[/if] and he pumps more jism into you than his balls could possibly hold. Your belly stretches with every blast of cum and you shriek around yet another cock in your throat.

[if ((biggestTitSize() > 0))]The imp riding your [breasts] finally cums, painting your distended fuck-udders with his massive load.  [/if]Your master isn't done with you yet, churning his dog-cock knot in your [vagorass] as he continues to cum. You're pumped full of demon-cum from both ends as one imp shoots his load in your throat and another steps up to take his place. You shake and tremble in your own endless orgasm as the pleasure in your stretched hole blends with the pain of your swollen belly. Your [legs] thrash as the master imp shifts his massive knot within your monstrously stretched [vagorass]. Your toes curl as you feel more pulses of demon-cum work their way up his shaft and into your already-huge belly.

You pass out as another load of imp-cum pours down your throat, another tidal wave of corrupted jism spews into your hole, to meet somewhere in the middle...

You wake up later, still trembling with small orgasms. Cum burbles in your mouth as you breathe. You haven't moved since you passed out. Your hips are still propped up over the log, and you rest in a cooling pool of cum, your [hair] plastered to the ground with drying jism. You couldn't move even if your [legs] felt stronger. Your hideously bloated belly weighs you down, [if ((biggestTitSize() > 0))]and your milk-filled udders are still swollen with imp-venom, [/if]quivering with every orgasmic twitch that passes through you. The skin of your distended belly [if ((biggestTitSize() > 3))]and massive tits [/if]is drum-tight and shiny, and your belly-button has popped out into an outie. As you slip back into unconsciousness, one last thought flits across your mind. [if ((player.cor < 50))]How long can you last in this corrupted land, when your body can be so horribly twisted for the sick pleasures of its denizens?

[else]Why bother with your silly quest, when you've only scratched the surface of the pleasures this land offers you?

[/if][do fx sexReward("cum")][do stat lib += 2][do stat cor += 3][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][if (hasVagina())][if (todo("player.cuntChange(monster.cockArea(2), true)"))]
[/if][else][if (todo("player.buttChange(monster.cockArea(2), true)"))]
[/if][/if][if (combat.active)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_gangabanga_explosions__get_pinned"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:789"
todo: 0
---
[if (!(status.ImpGangBang))]The imps stand anywhere from two to four feet tall, with scrawny builds and tiny demonic wings. Their red and orange skin is dirty, and their dark hair looks greasy. Some are naked, but most are dressed in ragged loincloths that do little to hide their groins. They all have a [monster cockshort] as long and thick as a man's arm, far oversized for their bodies. Watching an imp trip over its [monster cockshort] would be funny, if you weren't surrounded by a horde of leering imps closing in from all sides...

[do fx createStatusEffect("ImpGangBang", 0, 0, 0, 0)]The imps leap forward just as you start to ready your [weapon], one sweaty imp clinging to your arm[if ((player.weaponName != "fists"))] while another kicks your weapon out of reach[/if].  [Themonster] surges forward and grapples you. Imps grope your body and hump their [monster cockshort] against your horse legs, smearing their sweat and pre-cum into your [skin.type]. The rest of [themonster], a dozen or more imps, all leer at you and laugh as they slap and pinch your body. The imps have sharp claws, tiny sharp teeth, and short horns on their heads. They scratch, claw, and bite at you with all of these weapons as they try to pull you down to the ground. One bold imp leaps forward and grabs your [if ((cockTotal() > 0))][$ desc('cock', 0)][else][nipple][/if], twisting and pinching hard enough to make you yelp in pain. An imp leaps up and mounts you, grabbing your [hair] like reins. The long flesh of his [monster cockshort] rubs against the small of your back. [Themonster] stinks of sweat and pre-cum, its moist grip and obscene smirk leaves you with no doubt as to what they will do to you if you lose this fight.

[/if]The horde drags you to your knees, grappling your legs and crawling over your horse-body to pin you down. You try to buck them off but there are too many to fight. The imps drag your arms behind your back, wrapping them around your rider. Another imp whips off his loincloth to reveal his pre-cum drooling [monster cockshort] and tosses the cloth to the imps holding your arms. They quickly tie your arms back with the sweat-damp loincloth.  [if ((biggestTitSize() > 1))]Having your arms tied behind your back forces your chest out, making your [allbreasts] stand out. They bounce as you struggle.  [/if][Themonster] stroke themselves and rub their hands over your outstretched chest, smearing their pre-cum into your skin. The imp riding you bounces up and down, rubbing his sweaty [balls] against your [skin.type] while he yanks your hair.  [if ((player.cor < 50))]Your face flushes with humiliation. Your imp rider twists your [hair] hard and you whimper in pain. Imps rub their cocks along your [hips] while others stroke themselves and jeer at your helplessness.  [else]The  swarms over your body, some stroking themselves as they watch you squirm while others rub their cocks over your flanks. Your imp rider twists your hair, pulling your head back, and you moan in pleasure at the rough handling. Your [skin.type] tingles as you start to flush with desire.  [/if]You yelp in shock as you feel a sharp slap on your ass. You look back to see an imp pulling your tail up. He grins at you and slaps your [hips] again. He yanks your tail and slaps your ass one last time, then dives down to plant his face in your [vag]. His inhumanly nimble tongue teases the folds of your pussy and flicks at your [clit].  [if (hasBalls())]The tongue slides over your [sack], coating it with warm drool.  [/if][if ((player.cor < 50))]You shake your hips, trying to escape the demonic tongue. The imp grips your [hips] and pulls his face further into your cunt, sliding his nimble tongue over your lips. You grit your teeth, trying to ignore the warmth spreading from your [vag].[else]You let out a shuddering sigh as the heat from your cunt spreads into the rest of your body. Your [hips] tremble as the tongue slides over the folds of your [vag]. The imp grips your flanks harder and dives his nimble tongue into your fuck-hole.[/if]

[if ((biggestTitSize() > 1))]Hands slide over your [allbreasts], dragging your attention back to the front of the mob. Two imps grope your [breasts], mauling your flesh as they drag your tits around your chest. They lick your tit-flesh, slowly working their way up towards your [nipple]. The imp rider drops your hair and reaches around you, shoving his cock against your back as he squeezes your [breasts]. Finally, the imps reach your nipples, their tongues wrapping around and pulling at the tingling flesh.  [if ((player.cor < 50))]You can't escape the tongues lapping and pulling at your [nipple], matching the one in your cunt. You shake your head to deny the pleasure, but your breathing comes faster and faster as lust invades your body.[else]The tongues squeezing and tugging your nipples match the tongue working your [vag], flooding your body with lust. You moan and arch your back, offering your tits to the imps. You can hear your pulse pounding in your ears as you pant with desire.[/if]  Suddenly you feel tiny needle-sharp teeth pierce your [nipple]. You scream as venom pumps into your tits, red-hot poison that makes your [allbreasts] feel as though they were being stung by bees. You moan in pain as your breasts start to swell, the imps continuing to pump demon-taint into them.

[do fx growTits(2, breastRows(), false, 1)][do fx boostLactation(0.3)][/if]Dimly through your haze of lust and pain you see a large imp step forward from the mob. Four feet tall and broader and stronger looking than any imp you've seen before, with a face as much bull as imp, this new imp has mottled grey skin, broad purple demon wings, two curving bullhorns on his head, and a horse-cock big enough to choke a minotaur. The mushroom-like head of it bobs just below his mouth, and his snake-tongue darts out to flick a bit of pre-cum off the head and onto your face. You shudder as the hot fluid stings the sensitive skin of your lips. His [balls] are each the size of your fist and slick with sweat. He slaps his sweaty cock-head against your cheek, nearly scalding you with the heat.  [if ((player.cor < 50))]You yelp and twist your head to escape the heat.  [/if]He slowly rubs his shaft over your cheeks and along your lips, each ridge of his demonically-hot horse-cock tugging at your lips. The hot pre-cum dribbles over your sensitive flesh, and the musk makes your sinuses tingle. The big imp sneers as you whimper, and whips his bull-shaft back to slap your face. The other imps watch and stroke themselves as their master cock-whips you.

[if ((biggestTitSize() > 2))]The big imp grabs one of your painfully distended breasts in each hand, mauling and bouncing the flesh as if weighing them. You gasp in pain as your [allbreasts] swell further at his touch. [/if]Hot pre-cum dribbles through your lips and onto your tongue. The steaming salty goo is almost too hot to stand, and you stick your tongue out to cool it. The imps jerk their cocks harder as you pant, tongue hanging out of your mouth. The master imp steps back and looks you up and down, admiring his handiwork. His snake-tongue darts out to an incredible length and wraps itself around your tongue. He licks his pre-cum from you, then forces his tongue into your mouth. The master imp's tongue curves back into your mouth, pressing the glob of pre-cum into your throat. [if ((player.cor < 50))]It's either swallow or have that demon-tongue forced all the way down your throat. Against your will you gulp back the glob.[else]You swallow the glob of pre-cum eagerly, trying to suck the demon's tongue into your throat.[/if]

The big imp walks around you, casting his gaze over your pinned body.  [if ((biggestTitSize() > 2))]The other imps reclaim your aching breasts, sucking your [nipple] and mauling your [allbreasts] so hard their fingers disappear into your swelling flesh. [/if]The imp rubs his hands over your sides and flanks, his horse-cock bobbing as he walks. The other imps watch their master as he moves around you. Only the imp sucking your [vag] doesn't notice, his tongue thrusting deeply into your folds. The big imp grabs him by the neck and easily tosses him aside, his tongue dragging through your cunt as he's pulled away from you. The master imp takes position behind you and grabs his horse-cock, bringing the mushroom-head of it down to your pussy. You shake, knowing what's coming next. The other imps watch and stroke themselves as their master readies his hips to push into you.

[if ((player.cor < 50))]You scream for help[else]You moan with lust[/if] as the inhumanly hot cock-head stretches your pussy lips, your cries vanishing into the dark skies above. Your rider grabs your hair to pull your head back, and you cry out as his master pushes his corrupted cock into you.  [if ((biggestTitSize() > 1))]The imps working your breasts suck harder, kneading your tit-flesh as though trying to milk you. [/if]You squirm and twist against the imps holding you down as the hot horse-cock almost burns your sensitive cunt. You can smell the sweat steaming off his shaft, and your pussy-fluids start to steam as well as he forces his cock-head into your [vag]. His huge cock-head bulges your groin, and you moan[if ((player.cor < 50))] in helpless terror as you feel the bulge work up from the base of your groin towards your stomach. You let out a shuddering moan of pain as inch after inch of monstrous horse-cock stretches your belly[else], panting in lust as the monstrous horse-cock pushes your flesh aside to make room for itself[/if]. [do fx cuntChange(monster_cockArea(1), true)]You can feel every ridge and pulsing vein of his cock pulling on the lining of your stretched cunt. You tremble helplessly around the huge shaft, fully impaled on the imp's mutated bull-cock.

Every pulse of his heart makes his cock twitch, making you shake in time to the shaft pulsing in your cunt. The imps jeer at you, masturbating over your shaking body. The big imp flexes his thighs, and his cock-head throbs deep in your belly. The other imps laugh as you [if ((player.cor < 50))]whimper, spasming as the hot shaft presses against new areas[else]moan in pleasure, rotating your hips around this incredible cock[/if] in your stuffed [vag]. The big imp sneers and flexes his cock again, watching [if ((biggestTitSize() >= 2))]your [allbreasts] roll on your chest as you squirm[else]your eyes roll back as you squirm[/if].

Finally, the big imp pulls back his horse-cock, each ridge pulling on your pussy flesh as he slides out. You yelp and buck as the mushroom-head catches on your folds. [if ((cockTotal() > 0))]Your [cocks] bounces as the bulge passes over it.  [/if]You moan as the mushroom-head reaches the entrance of your [vag], your stretched pussy-flesh slowly returning to normal. The master imp pushes forward again, reclaiming your pussy for his monstrous cock. [if ((player.cor < 50))]You try to buck your [hips], fighting to break free as the bulge of his cock-head works its way high up into your belly. You're held down by too many imps. You can only writhe around the hot shaft stretching out your [vag]. The big imp grunts as his cock-head pops past your cervix, and you moan and shake in pain.  [else]You moan in ecstasy as the hot horse-cock pushes deep into your [vag], turning every inch of your pussy into a pleasure-sheath for the big imp. You know you're nothing but a fuck-toy for this corrupt creature, just a wet pussy for him to fill with cum, and the thought almost makes you orgasm as he forces his huge cock-head past your cervix.  [/if]Finally, the corrupt cock bottoms out against your womb. The imp pulls back again, and starts to fuck you slowly.

[if ((biggestTitSize() >= 2))]The slow fucking shakes your breasts, and the imps sucking at your nipples cling tightly to your monstrously swollen [allbreasts]. Your [breasts] have grown three cup sizes since the imps pumped their venom into you. An ache starts deep in the base of your tits and works its way to your sore [nipple]. Your already bloated nipples swell as the imps suckle, and you gasp as the first rush of milk spills into their mouths. Your rider reaches around and starts to milk your udders, moving his hands between your [allbreasts] and forcing out more milk for his gangmates.

[/if]The big imp grinds his hips as he thrusts and pulls, rubbing his cock-ridges against every part of your [vag]. While sliding his mutated horse-cock in and out of you, the imp rubs his hands along your mound, pulling it open or forcing it tight as he takes you. Your pussy juices steam off his cock as he pumps, and hot pre-cum dribbles down your crack and [if ((cockTotal() > 0))]over your [cocks] where it [/if]drips onto the ground. [if ((player.cor < 50))]The pain as this huge cock stretches you is overwhelming, but every thrust rubs more corrupt pre-cum into your pussy walls. You start to pant as the imp rapes you, using your body for his own pleasure. You tremble as the heat of his pre-cum soaks through your body. The huge shaft forces your [clit] out, and the steaming fluids splashing on it make it tingle almost painfully. Your whimpers and moans of pain start to take on a different tone, and the master imp starts to fuck you faster.[else]Pain and pleasure blend into one as the huge horse-cock stretches you, rubbing pre-cum into your steaming pussy. You moan as the big imp fucks you, turning you into a mindless fuck-puppet. Your [clit] swells painfully as hot juices splash over it. Your shaking body only adds to the master imp's pleasure.[/if]

The other imps continue to jerk-off over you as the big imp impales you again and again on his shaft. Their pre-cum starts to splatter down on your body, and they pant as they watch your orgasm build. [if ((biggestTitSize() > 1))]Imps gulp milk from your bloated [breasts]. As one imp drinks his fill and staggers away with a sloshing belly, another steps up to pump your milk-spewing udders.  [/if][if ((cockTotal() > 0))]Your [cocks] swell painfully as the rough fucking pumps blood into your groin.  [/if]The big imp's snake tongue flicks out and slides around your [vag], pulling at your pussy lips. He moves his tongue back and forth along the sides of your steaming cunt, alternating between stretching and flicking the lips. [if ((cockTotal() > 0))]He draws his tongue back and wraps it around your [cock], sliding its length along your shaft and flicking his tongue over your cock-head.  [/if]You gasp in time to the big imp's thrusts, whimpering when his cock or tongue hit a sensitive point. [if ((player.cor < 50))]You're being raped by a demon, milked like a cow, and you're about to cum hard. This corrupted land has left its mark on you.[else]This corrupted land has left its mark on you. You could never have taken a cock this big before you arrived here.[/if] You moan as you rise towards your orgasm.

[if ((biggestTitSize() > 3))]Your udders shake back and forth under your chest in time to the rough fucking. You arch your back to press your [nipple] into eager mouths, moaning as your rider milks your distended [allbreasts]. [/if][if ((player.cor < 50))]Some part of you can still feel shame, and you whine and clench your teeth as the urge to *moo* rises in you.[else]You moan shamelessly as you're fucked and milked, and the moans turn to long *mooos* of ecstasy.[/if]

The master imp pounds into you as hard as he can, driving his [$ 'demon-cock'] deeper into your cunt. His grunts come closer and closer together. Your rider grinds his cock into your back, rubbing his cock-head in your hair. He nips at your neck and shoulder as he pants. The master imp pounds into you, and you can feel his [balls] swell as they slap against you. Through the haze of your approaching orgasm you realize what's about to happen. Those oversized balls are about to pump more cum into you than any normal man could ever produce. They're going to pump demonic cum right into your womb. [if ((player.cor < 50))]You scream as the base of his horse-cock bloats with corrupted jism, the thick bulge stretching your pussy even more as it pumps along the imp's shaft. The bulge swells your belly, and you can feel it move through your stretched cunt towards your womb. Another thick bulge forms at the base of the master imp's cock, and you thrash wildly, yelling in protest. "*NOO - O - O - OOOOHhh!*" The hot cum floods into your womb, and you reach your own orgasm, shaking as your [vag] clamps down on his cock and milks it of waves of cum. Another orgasm hits on the heels of the first one, and you buck as more demon-cum floods your womb. Gasping for air, you continue to come as your belly swells. Even as he pumps more corrupt cum into you the big imp keeps raping you, forcing you to another peak before you've come down from the last one.[else]The thought of all that demon-jism in your womb pushes you over the edge. You cum hard, bucking your hips against the horse-cock pumping hot cum into your belly. Your eyes roll back in your head, and you scream out in ecstasy as thick jets of cum fill your pussy. The imp keeps thrusting into his fuck-toy even as he fills your womb with his cum, forcing you to another peak before you've come down from the last one. The big imp is your master now.[/if]  You nearly black out as the orgasm blasts through you,  shrieking yourself hoarse as the orgasm wracks your body, eyes rolling back in your head as your womb swells.

[if ((biggestTitSize() > 2))]As orgasms wrack your body your breasts pump out even more milk, too much for the imps below to handle. Milk pours down your chest in great streams, soaking the imps and splashing onto the ground below you. The milk gushing through your tender [nipple] pushes you to another orgasm. You shake your tits as you cum, mooing in mindless pleasure, spraying jets of milk everywhere. Your rider cums, soaking your [hair] with jets of imp-jism that run down your scalp and over your cheeks. [/if][if ((player.cor >= 50))]You lap eagerly at the salty cum, licking up and drinking as much as you can.[/if]

Imp-jism rains down on your helpless spasming body. The imps spew cum into your hair, across your back and [hips], over your face[if ((biggestTitSize() > 2))], and bouncing [allbreasts][/if]. [Themonster] is no longer holding you down. They masturbate over you as you claw at the ground with your hands, hooves scraping the earth as you clamp your thighs tight around the big imp. Another pulse of demonic cum hits your womb. You push back against your master, forcing as much of his cock into you as possible. Arching your back, your eyes roll back in your head, and you moo as your womb stretches painfully, a final orgasm crashing through your cum-bloated body. You spasm around the cock that impales you, thrashing as [if ((biggestTitSize() > 2))]milk spurts from your [nipple] and [/if]steaming fluids spew from your over-filled pussy. Unconsciousness follows closely on the heels of this last orgasm, your mind shutting down even as your body still shudders.

You wake up later, body still twitching as tiny orgasms spark in your [vag]. It's still dark out. You lie on your side in a pool of cooling cum, milk, and pussy juice. Your body is covered in long ropes of drying imp-cum, and your hair is plastered to the ground. There's no sign of the horde of imps or their big master. Your skin is stretched and shiny over your still milk-bloated tits. Your belly is as tight and distended as a mare on the verge of giving birth. It quivers as the flesh of your [vag] spasms. Over the swollen curve of your belly you can see steam rising from between your legs. You start to slip back into unconsciousness. [if ((player.cor < 50))]Your last coherent thought is to find a way to better hide your camp, so this never happens again.[else]Your last coherent thought is to find a way to make your own mutated master imp, maybe even a stable full of them...[/if][do fx sexReward("cum", "Vaginal")][do stat lib += 2][do stat cor += 3][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][if (combat.active)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_gangabanga_explosions__tied_to_the_tree"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:958"
todo: 2
---
[if (status.ImpGangBang)][if ((player.cor < 50))]You can't tell if this is the same [monster name] as last time or not. You're not racist, but all imps look alike to you. The [monster name] surges forward, grabbing at your legs and arms and running their hands over your body. You struggle, but there are just too many to fight. The result is the same as last time...

[else]It's about time they showed up. It's not like there's a lot to do in these rocks, and you were getting bored. You grab an imp dick in either hand and spread your legs as other imps grope your thighs...

[/if][/if]The imp mob tackles you, grabbing at your arms as you [if ((player.cor < 50))]swing your [weapon] wildly, determined not to let them take you[else]twist and struggle in their grips, determined to make them work for their fun[/if]! You kick back and feel your hooves smash into an imp's chest, sending him flying. But [themonster] has your legs and more imps grab your arms. The pack drags you thrashing and bucking over to an old log lying on the ground.

Your human torso is dragged down to the log by [themonster] while two more leap onto your back. [Themonster] makes short work of your [armor], unbuckling straps and stripping you quickly. [if ((biggestTitSize() > 0))]Your unbound [breasts] bounce out over the weathered log. [/if]The imps spread your arms wide, forcing your chest out, and tie them to the log with sweaty loincloths. Your [hips] are stuck high in the air. Imps rub their sweaty cocks and [balls] over your legs and grope your crotch. The two imps riding your back start stroking and licking each other. [if ((player.cor < 50))]Your face flushes with humiliation as they turn their attentions on each other, each working their hands and tongue over the other's dick. How dare these demons use you as a bed to sate their lusts?![else]Your face flushes with anger as they turn their attentions on each other, each working their hands and tongue over the other's dick. You worked hard for this magnificent body, and now they're not using it?![/if]

An imp quickly climbs up your body, planting his feet on your shoulders and grabbing your [hair] with one hand for support. He rubs his [balls] over your mouth, smearing your lips with musky sweat, while he pries at your jaw with his other hand. [if ((biggestTitSize() > 2))]An imp mounts the log and slaps his [monster cockshort] between your [allbreasts], squeezing them tight over his cock as he rubs back and forth. He mauls your breasts cruelly, squeezing his fingers deep into your soft flesh.  [/if][if ((cockTotal() == 1))]An imp ducks under your body and grabs your [cock]. His nimble tongue flicks over your cock-head while he pricks the shaft with his tiny claws.  [/if][if ((cockTotal() > 1))]Two imps duck under your body and seize your [cocks], licking the tips with their inhumanly flexible tongues while they stroke the shafts.  [/if][if ((player.cor < 50))]You fight to free your hind legs and buck the imps off your back, while sweaty hands slide over your crotch. You whine through clenched teeth as sharp claws jab at your sensitive flesh.

[else]You writhe in the grasp of the imps, reveling in the sensations as tiny claws and teeth nip at your sensitive crotch. You lick salty musk off the swollen balls dangling above your mouth.

[/if]

[if ((biggestTitSize() > 2))]The imp fucking your [breasts] handles your soft flesh roughly, pressing and pulling your tits into a fuck-canal for his demon cock. Other imps slap your [allbreasts] and laugh as you cry out.  [/if][if ((player.cor < 50))]You whimper as your mistreated flesh stings with dozens of pin-prick scratches and bites, and [themonster] slaps your chest and flanks. The abuse falls on you from all sides, leaving you with no escape. The imp on your shoulders pries your jaws open, and you gag on his [balls].[else]You suckle eagerly at the musky balls in your mouth. Abuse falls on you from all sides, imps leaving tiny marks on your skin as they nip and scratch at you. You whimper in delight as tiny hands slap your chest and flanks.[/if]

With a loud sucking sound, the imp pulls his balls out of your mouth. Spit and ball-sweat drip over your cheeks as he repositions himself, bending almost completely over on your shoulders to rub his cock-head against your lips. You nearly choke as pre-cum dribbles into your mouth and runs down the back of your throat. The [monster cockshort] blocks most of your vision, but in the corners of your eyes you see the master of this imp horde step forward. Four feet tall and broader and stronger than any imp in the pack, with a face as much dog as imp, this new imp has black fur, broad red demon wings, two long demon-horns on his head, and a dog-cock big enough to choke a minotaur. He leers at your helpless body and grabs [if ((biggestTitSize() > 2))]one of your sore [breasts] in his calloused hand, brutally pressing his fingers into your flesh[else]your tail and yanks, brutally pulling on it[/if] until you shriek. The imp riding your shoulders plunges his [monster cockshort] into your mouth, pounding at the top of your throat.

The master imp walks back to your hips, lightly dragging his sharp claws over your flanks. He kicks another imp out of the way and takes position behind your [hips]. He pulls his monstrously long dog-cock down and rubs the tip over your [vagorass].  [if ((cockTotal() > 0))]Pre-cum drips from the broad tip of it, dripping down to the base of your [cocks].  [/if]The big imp's hot pre-cum stings your flesh. The imps licking your crotch lap up the hot fluid, cooling you with their saliva. The big imp sneers as you whimper, and presses the head of his dog-cock against your [vagorass].[if ((player.cor < 50))]You try to pull away from the hot cock-head rubbing against your hole, but [themonster] holds you tight.[else]The scent of musk steaming off thedog-cock drives you wild, and you push back to try and capture the cock-tip.[/if]

The pointed tip of the master imp's dog-cock plunges into your hole, splitting your [vagorass] wide open. You moan around the cock fucking your throat as the corrupted wolf-cock pushes deeper into your hole. The painfully hot shaft claims inch after inch of your flesh, forcing its way deeper into you than any normal human could bear. Bound to the log you can only shake in agony as the big imp's thick dog-knot hits your [vagorass].[if ((biggestTitSize() > 2))]  The imp fucking your aching [breasts] paints your tits with a massive load of cum. He falls off the log and another imp jumps up to take his place.[/if]

The big imp fucks you roughly, clenching your [hips] in his clawed hands as he hammers his dog-cock into you. The head of his mutated shaft pounds [if (hasVagina())]the entrance of your womb[else]depths of your bowels[/if] as the knot slams against your [vagorass]. Each hard thrust pounds you against the log, and you grunt in time to the shaft pistoning in your hole.

The master imp fucks you for what seems like hours, beating his dog-knot against your sore [vagorass] and slapping your ass every few thrusts to remind you who is in charge. Imp after imp stretches your throat with their cocks and your belly with demon-seed as the pack rapes your face. [if ((biggestTitSize() > 2))]The rough fucking shakes your cum-stained breasts, and the imp fucking your [allbreasts] clings tightly to your red and swollen tit flesh. Your [breasts] burn with agony as [themonster] slaps your tits like drums.  [/if][if ((player.cor < 50))]You're being raped again by demons, impaled on cocks like a roast pig on a spit, and you can feel your lust rising. This corrupted land has left its mark on you.[else]This corrupted land has left its mark on you. You could never have taken a cock this big before you arrived here.[/if]

[if ((player.cor < 50))]You gurgle helplessly as the cock raping your throat pours thick wads of[else]You eagerly chug thick wads of cum from the cock stretching your throat, working your throat to force more[/if] cum into your swelling belly. The imp slams his cock as deep into your throat as it will go, slapping his [balls] against your face. He cums for an impossibly long time, streams of jism pouring into you. You can feel your stomach stretching, but you're more worried about breathing. The edge of your vision starts to go red, and your chest heaves as you fight for air. Finally, the imp draws his cock out of your throat, spraying his last gobs of cum over your face as you gasp in huge lungfuls of air. The sudden rush of oxygen pushes you over the edge, and you cum hard. Your hands clench at the air, and your eyes roll back in your head as you twist around the demonic dog-cock pounding into you. You shriek as your [vagorass] spasms on the steaming pole that impales it. Another imp shoves his cock in your mouth as you scream, throat convulsing around his cock-head.[if ((cockTotal() > 0))]  Your [cocks] shoots cum across the ground and into the waiting mouths of the imps licking your crotch.[/if]

Another imp-cock spasms in your throat as its owner rams deep into you. He floods your already swollen stomach with inhuman amounts of cum. Again you feel yourself about to black out as the demon pumps jism into you. He pulls out and again you orgasm as you wheeze for air. Another imp forces his cock down your throat as you moan and gasp. Your body shakes in pleasure on the big imp's dog-cock.  Tightening his grip on your [hips] the master imp howls and slams his shaft into your [vagorass]. His unnaturally huge knot stretches the entrance of your hole, and he hammers into you again. [if ((player.cor < 50))]You howl around the imp-cock stretching your throat. The bloated knot opens your hole far beyond anything you've endured before. Your violent thrashing throws the imps off your back, and you buck uselessly, thrashing as the swollen dog-cock plunges deeper into you.[else]The master imp's bloated knot stretches your entrance and plunges into your hole with a loud *pop*. Another orgasm hits you as the dog-cock rams even deeper into you. You howl around the imp-cock stretching your throat, bucking as your orgasm shakes you. Your violent thrashing throws the imps off your back and slams your hips against the big imp, pushing him further into your hole.[/if]  The big imp howls again as he cums, each wave of steaming demon-cum stretching his knot and shaft even more. His cum-pumping dog-cock is bottomed out deep in your [if (hasVagina())]womb[else]guts[/if] and he pumps more jism into you than his balls could possibly hold. Your belly stretches with every blast of cum, and you shriek around yet another cock in your throat.

[if ((biggestTitSize() > 2))]The imp riding your [breasts] cums, his load lost in the flood of jism dripping off your abused fuck-udders. [/if]Your master isn't done with you yet, churning his dog-cock knot in your [vagorass] as he continues to cum. You're pumped full of demon-cum from both ends as one imp shoots his load in your throat and another steps up to take his place. You shake and tremble in your own endless orgasm as the pleasure in your stretched hole blends with the pain of your swollen belly. Your fingers claw at the log as the master imp shifts his massive knot within your monstrously stretched [vagorass]. Your legs give out as you feel more pulses of demon-cum work their way up his shaft and into your already-huge belly.

You pass out as another tidal wave of corrupted jism spews into your hole, another load of imp-cum pours down your throat, to meet somewhere in the middle...

You wake up later, still trembling with small orgasms. Cum burbles in your mouth as you breathe, and your [hair] is soaked with jism. You haven't moved since you passed out. Your arms are still tied to the log, [if ((biggestTitSize() > 0))]your bruised and throbbing tits pressed against the rough wood, [/if]and your body rests in a cooling pool of cum. You couldn't move even if your [legs] felt stronger. Your hideously bloated belly weighs you down, quivering with every orgasmic twitch that passes through you. The skin of your distended belly is drum-tight and shiny. As you slip back into unconsciousness, one last thought flits across your mind. [if ((player.cor < 50))]How long can you last in this corrupted land, when your body can be so horribly twisted by the sick pleasures of its denizens?[else]Why bother with your silly quest, when you've only scratched the surface of the pleasures this land offers you?
[/if][do fx sexReward("cum")][do stat lib += 2][do stat cor += 3][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14))][/if][if (hasVagina())][if (todo("player.cuntChange(monster.cockArea(2), true)"))]
[/if][else][if (todo("player.buttChange(monster.cockArea(2), true)"))]
[/if][/if][if (combat.active)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_you__vaginal"
npc: "imp_scene"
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

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_you__suck_him_male"
npc: "imp_scene"
image: "imp-loss-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1512"
todo: 0
---
Your eyes glaze over with lust as the imp's dark magic destroys your will to continue fighting. You sink to your [if (isTaur())]hocks and knees, your [cock] hurting from the massive blood pressure caused by your unbridled lust. He approaches you and stops about two feet in front of you, watching with delight your helpless state[else]knees, pull out your [cock] and begin mindlessly stroking yourself as the imp approaches you, a wicked grin on his face. Your mind races with thoughts and images of sucking the imp's cock. He approaches you and stops about two feet in front of you, watching with delight as you succumb to your own lust[/if]. Your eyes glance down to his waist and see a massive bulge form under his loincloth, the sight of which causes your [cock] to twitch and begin leaking pre-cum.

The imp drops his loincloth, revealing his huge 12-inch penis, and then forcefully grabs your head and pulls you down on to his hard throbbing demon dick. He shoves his cock past your lips and deep down your throat in one slow, forceful push. You can barely accommodate his huge cock, and yet your lust makes you hunger for more. You cough and gag while the imp proceeds to fuck your mouth hard, slapping his hot balls against your chin, disregarding your need to breathe.  [if (isTaur())]Dropping down to the ground, your [cock] trembles against your body to the rhythm of the imp's thrusts, leaving your underbelly smeared with its own pre-cum.

[else]On all fours now, your [cock] bounces up and down against you to the rhythm of the imp's thrusts, leaving your belly smeared in your own pre-cum.

[/if][if ((player.ballSize >= 5))]Your huge [balls] swing heavily against you as well, responding to the force of the imp's thrusts, slapping your own ass and driving your [cock] even stiffer with lust, the pre-cum pulsing out of your cock in time with the slapping.

[/if]You begin to feel light-headed from lack of air just as the imp grips your head firmly and begins making rapid, shallow thrusts down your throat, nearing his orgasm. Suddenly he clenches tight, his claws digging into your head and thrusts down your throat as far as he can, holding his massive cock deep in your stomach. Your eyes go wide as you feel the imp's balls on your chin spasm violently.  His cock pulses in your mouth as the thick demon cum is pumped violently down your throat. It feels like an eternity as the imp continues to fill your guts with his hot cum, his orgasm lasting far longer than any human's. [do fx refillHunger(40)]He slowly withdraws his still-pumping cock from you, coating your throat and then mouth with an almost continual spray of his unnaturally hot and sticky demon seed. The imp pulls out of your mouth just in time to splatter your face with his cum before his orgasm stops, coating your lips, nose, eyes, and hair with his incredibly thick and sticky cum.

You fall to the ground gasping, exhausted and unable to move, the demon cum on your face and inside you still burning with intense heat and corruption. You lose consciousness, your [cock] still firmly erect, your lust not sated.[do stat lust += 20][do stat cor += 2][do goto @camp][do fx sexReward("cum", "Lips")]

<<<SCENE>>>
---
id: "imp_scene.imp_rapes_you__ass_fuck"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:1532"
todo: 0
---
You sink to the ground, too overcame by lust and desire to fight.  The imp smiles and circles you, dropping his loincloth as he goes.  You are roughly shoved to the ground, your backside slapped hard.  You're too horny to do anything but moan from the pain [if (!(isTaur()))]as you are disrobed[/if].  As the imp presses a large bulk against your backside, you realize he has a massive penis!

The imp pushes his [monster cockshort] into your ass and fucks you hard, with little regard to your pleasure.  After a rough fucking, he cums, stuffing your ass full of hot demon cum.  His orgasm lasts far longer than any human's, leaving your belly slightly distended.[do fx buttChange(monster_cockArea(0), true, true, false)][do stat lib += 1][do stat sens += 1][do stat lust += 1][do stat cor += 1][if ((player.sens > 40))]  You manage to orgasm from the feeling of being filled by hot cum.[if (hasCock())]  You jizz all over the ground in front of you, spraying cum in huge squirts in time with the demon's thrusts.[/if][do stat cor += 1][/if][do fx sexReward("cum", "Anal")]

You drop to the ground when he's done with you, cum spilling from your abused ass all over the ground, too exhausted to move.  Consciousness fades.  [do goto @camp]

<<<SCENE>>>
---
id: "imp_scene.take_skull"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2444"
todo: 0
---
[do fx takeItem("IMPSKLL")]

<<<SCENE>>>
---
id: "imp_scene.take_skull2"
npc: "imp_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:2447"
todo: 0
---
[do fx takeItem("FIMPSKL")]

<<<SCENE>>>
---
id: "ivory_succubus_scene.encounter_succubus"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "ivory_succubus_scene.fight_against_succubus", "if": "(hasCock())"}, {"label": "Accept", "goto": "ivory_succubus_scene.lose_to_succubus", "if": "(hasCock())"}, {"label": "Leave", "goto": "ivory_succubus_scene.try_to_flee", "if": "(hasCock())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:17"
todo: 0
---
While you're minding your own business, you spot a figure in the distance. It appears to be a succubus with ivory skin and she glares at you.

[if (hasCock())]She's expressing interest in your [cock] and says, "*Hello dearie. You've got that wonderful cock of yours and I'd like to offer my pussy to you. It'll be very pleasurable. What do you say?*"[else]She starts to close the distance by charging at you! It's a fight![do combat IvorySuccubus][/if]

<<<SCENE>>>
---
id: "ivory_succubus_scene.win_against_succubus"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "ivory_succubus_scene.win_against_succubus_rape", "if": "((hasCock() && (player.lust >= 33)))"}, {"label": "No", "goto": "@camp", "if": "((hasCock() && (player.lust >= 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:39"
todo: 0
---
The succubus falls to her knees, too badly [if ((monster.hp <= 0))]beaten[else]aroused[/if] to continue fighting.

[if ((hasCock() && (player.lust >= 33)))]Sadly, your desires have not been met. Of course, you can always rape the poor thing. Do you?[else][if (hasCock())]You're not aroused enough to rape her.[else]You lack the required parts to fuck her.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "ivory_succubus_scene.win_against_succubus_rape"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:53"
todo: 4
---
Seeing the succubus in such a vulnerable state, you move over to her[$ todo("player.clothedOrNakedLower(', stripping out of your ' + play")].

Lost in the moment, you grind your pelvic region into hers, feeling around for her fuckhole with your erect member[if ((cockTotal() > 1))]s. When you feel at least one of them sink in a bit, you thrust in her hard, the others splaying out in all directions. The succubus screams at you, obviously violated. But that only serves to drive you on further, fucking her faster and harder. One of your cocks slips out, slathered in her own juices and someone else's cum, and another takes its place.

[else] When you feel yourself sink in a bit, you thrust in her hard. The succubus screams at you, obviously violated. But that only serves to drive you on further, fucking her faster and harder.

[/if]Her tight cunt, combined with your crazed lust, has you shooting a huge load into her deepest reaches. But just once isn't enough right now. You keep going, staying hard the whole time.[if ((cockTotal() > 1))]She only wears herself out trying to wriggle away from you, and you use the chance to carefully cram another of your cocks into her. You can feel her getting stretched out. [/if]With the glint of a pervert in your eye, you look down on her, drinking in the anguish in her face as you rape her slowly this time. She gets increasingly wet as you keep fucking her, and you mock her openly for supposedly enjoying this. You lick the tears rolling down her face and continue for some time. When you decide she's been broken, you decide to finish and change suddenly to much faster strokes. The succubus howls, ruffling your hair as you cum all over her insides yet again. Satisfied, you pull out and leave her there panting and wasted, evidence of the incursion leaking from her snatch. [do fx sexReward("vaginalFluids", "Dick")][do stat cor += 3][do fx addCurse("lib", 2, 2)][do goto @camp]

<<<SCENE>>>
---
id: "ivory_succubus_scene.lose_to_succubus"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:68"
todo: 0
---
Too badly [if ((player.hp <= 0))]beaten[else]aroused[/if] by the succubus, you give in and let the succubus do whatever she wants to you.

[if (hasCock())]She saunters toward you, swaying her hips the whole way. When she gets within your reach she kisses you instantly, shoving her tongue into your mouth as far as it can go. At the same time, she wraps a leg around you and hooks it behind you, grabbing your stiff cock and guiding it to her nethers.

Her insides and warm and wet already, squeezing around you and twisting eagerly. The succubus moans into your mouth as she caresses your body with her hands. She expertly lowers both of you from standing to the ground, with her staying on top of you. She switches to bouncing on your cock, taking it as far as she can. Her powerful legs bounce at a pace few human women could match. She coaxes you to shoot inside her quite easily, and the feeling of this ejaculation is so powerful you feel like you could die of pleasure right there. The succubus moans erotically as she accepts your seed inside her, and leans over to kiss you on the forehead as if to wish you good night.

Strangely, the kiss is the last thing you remember, and you awaken on the cold ground, feeling completely exhausted. It feels like she took part of your soul with her...but it felt so good.[do fx sexReward("vaginalFluids", "Dick")][else]She saunters toward you, swaying her hips the whole way. When she gets within your reach, she caresses your cheeks and pulls your face in close to hers, sliding her tongue deep into your mouth. You [if (((player.lib + player.cor) < 80))]reluctantly[else]eagerly[/if] engage in the kiss, dueling her tongue with your own, trying to pin it down. She expertly laps your tongue and crushes it against the floor of your mouth. She swings one leg up to your head to scissor against your pubic region, and grinds against it hard despite there being nothing there. She flits her gaze down, then back up to yours, her eyes filled with lust regardless. She makes out with you longer, going on to lick all around your lips. All the way she pushes against you hard enough to let you feel her pubic bone crushing against yours, along with her considerable wetness.

When it's finally over she leaves you wordlessly. Suddenly on the ground there's a bottle that wasn't there before. You pick it up and examine it. It's a viscous white fluid labeled '*Incubus Draft*'.[do stat lust += 50][do fx takeItem("INCUBID")][do goto @camp][/if][do stat cor += 3][do fx addCurse("lib", 2, 2)][do fx stopExploring()][do goto @camp]

<<<SCENE>>>
---
id: "ivory_succubus_scene.try_to_flee"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:92"
todo: 0
---
[do combat IvorySuccubus][do goto @ext:combat.runAway]

<<<SCENE>>>
---
id: "ivory_succubus_scene.fight_against_succubus"
npc: "ivory_succubus_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/IvorySuccubusScene.as:35"
todo: 1
---


<<<SCENE>>>
---
id: "light_elf_scene.intro_light_e_lf_scout"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:17"
todo: 0
---
As you explore, an arrow passes by your elbow, and misses you by an inch. You look for your aggressor and spot a light-skinned woman with pointed ears, blue eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*Come quietly. Uninjured slaves sell better.*"

[do flag DARK_OR_LIGHT_ELF_SUBTYPE = 10][do combat LightElfs]

<<<SCENE>>>
---
id: "light_elf_scene.intro_light_e_lf_slaver"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:25"
todo: 0
---
As you explore the area an arrow passes by your elbow, and misses you by an inch. You look for your aggressor and spot a light-skinned woman with pointed ears, blue eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently. A coiled rope sways, dangling from her ass.

"*Not bad. This one at least has some reflexes.*" Her gaze rakes up and down your body. "*I might just keep this one...*"

[do flag DARK_OR_LIGHT_ELF_SUBTYPE = 11][do combat LightElfs]

<<<SCENE>>>
---
id: "light_elf_scene.intro_light_e_lf_ranger"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:33"
todo: 0
---
As you explore the area an arrow passes by your elbow, shaft scraping your [skin] as it passes. You look for your aggressor and spot a light-skinned woman with pointed ears, blue eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*Now, that's unusual. I missed?*" She scowls, drawing another arrow. "* Filthy [race], submit to serving your better...You'll grow to enjoy it.*"

[do flag DARK_OR_LIGHT_ELF_SUBTYPE = 12][do combat LightElfs]

<<<SCENE>>>
---
id: "light_elf_scene.intro_light_e_lf_sniper"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:41"
todo: 0
---
As you explore the area an arrow passes by your elbow, missing you by a hair's width. You look for your aggressor and spot a light-skinned woman with pointed ears, blue eyes, and a bow. Having realised her quarry spotted her, she jumps down from her hiding spot toward you and draws a few arrows, smiling malevolently.

"*So, you were able to see your mistress coming.*" She smirks, looking you up and down. "*Chains will suit you. Maybe I'll even keep you as my pet.*

[do flag DARK_OR_LIGHT_ELF_SUBTYPE = 13][do combat LightElfs]

<<<SCENE>>>
---
id: "light_elf_scene.lost_to_light_elf"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:50"
todo: 0
---
You fall to the ground defeated and the elf grabs you by the chin, examining you for a few seconds before declaring.

"*Pah, worthless! You really weren’t worth my time. Mine-fodder, that's what you are, the worst possible product. What a disappointing end to the run.*"

She’s clearly as disappointed as you’re relieved. You look at her in stupor as she runs off and disappears in the nearby bushes, did you just escape slavery by a hair strand of luck?

[do goto @camp]

<<<SCENE>>>
---
id: "light_elf_scene.won_with_light_elf"
npc: "light_elf_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/LightElfScene.as:62"
todo: 0
---
You manage to force the light skinned bitch on her back, so she falls to the ground defeated, yet smirking. Just as you are about to grab her, she throws a smoke bomb on the ground and uses the screen to cover her escape. Blast! She’s fast, there is no way you will catch her now.

[do goto @camp]

<<<SCENE>>>
---
id: "mimic_scene.mimic_tentacle_start"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "mimic_scene.mimic_tentacle1", "if": "(!(((roll(\"mimic_scene.mimic_tentacle_start#4:0\", 18) + (player.inte / 2)) < 15)))"}, {"label": "No", "goto": "@camp", "if": "(!(((roll(\"mimic_scene.mimic_tentacle_start#4:0\", 18) + (player.inte / 2)) < 15)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:14"
todo: 10
---
[if ((0 == 1))]The wind howls through the tall pillars of rock that thrust out of the sand on both sides [else][if ((0 == 2))]Thunder rumbles overhead [else][if ((0 == 3))]The peaceful sounds of nature are everywhere [/if][/if][/if]as you explore deeper into this strange land. The relative monotony of your journey is interrupted as you see [if ((todo("mimicAppearance") == 1))]a huge block of grey stone covered in bizarre runes and symbols [else][if ((todo("mimicAppearance") == 2))]what can only be described as an enormous, disembodied… boob [else][if ((todo("mimicAppearance") == 3))]what is unmistakably an enormous, flaccid penis, complete with gigantic balls, [else]a large wooden box with a hinged lid and tarnished brass fittings [/if][/if][/if]nestled in a shady alcove.

[if (((roll("mimic_scene.mimic_tentacle_start#4:0", 18) + (player.inte / 2)) < 15))]You are entranced by the sight of [if ((todo("mimicAppearance") == 1))]a magic rock[else][if ((todo("mimicAppearance") == 2))]a giant boob[else][if ((todo("mimicAppearance") == 3))]a huge penis[else]what is clearly a treasure chest[/if][/if][/if]. Ignoring the sad remnants of your better judgment, you walk over. [do goto mimic_scene.mimic_tentacle1][else][if ((todo("mimicAppearance") == 1))]While a magic rock [else][if ((todo("mimicAppearance") == 2))]While a giant boob [else][if ((todo("mimicAppearance") == 3))]While a huge penis [else]While what is clearly a treasure chest [/if][/if][/if]certainly warrants further investigation, you aren’t absolutely sure that this is the best idea. Do you choose to investigate? [/if]

<<<SCENE>>>
---
id: "mimic_scene.mimic_tentacle1"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: [{"label": "TakeCareful", "goto": "mimic_scene.take_careful", "if": "((((roll(\"mimic_scene.mimic_tentacle1#3:0\", 100) + floor((player.inte / 1.5))) >= 80)) && (((roll(\"mimic_scene.mimic_tentacle1#3:1\", player.inte) + floor((player.inte / 3))) >= (50 + (todo(\"player.newGamePlusMod()\") * 10)))))"}, {"label": "Attack it!", "goto": "mimic_scene.attack_it", "if": "((((roll(\"mimic_scene.mimic_tentacle1#3:0\", 100) + floor((player.inte / 1.5))) >= 80)) && (((roll(\"mimic_scene.mimic_tentacle1#3:1\", player.inte) + floor((player.inte / 3))) >= (50 + (todo(\"player.newGamePlusMod()\") * 10)))))"}, {"label": "Fight", "goto": "mimic_scene.mimic_tentacle1__anon74", "if": "((((roll(\"mimic_scene.mimic_tentacle1#3:0\", 100) + floor((player.inte / 1.5))) >= 80)) && !(((roll(\"mimic_scene.mimic_tentacle1#3:1\", player.inte) + floor((player.inte / 3))) >= (50 + (todo(\"player.newGamePlusMod()\") * 10)))))"}, {"label": "Leave", "goto": "@camp", "if": "((((roll(\"mimic_scene.mimic_tentacle1#3:0\", 100) + floor((player.inte / 1.5))) >= 80)) && !(((roll(\"mimic_scene.mimic_tentacle1#3:1\", player.inte) + floor((player.inte / 3))) >= (50 + (todo(\"player.newGamePlusMod()\") * 10)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:49"
todo: 10
---
You approach within a few feet of the [if ((todo("mimicAppearance") == 1))]stone [else][if ((todo("mimicAppearance") == 2))]huge tit [else][if ((todo("mimicAppearance") == 3))]giant dick [else]chest [/if][/if][/if][if (((roll("mimic_scene.mimic_tentacle1#3:0", 100) + floor((player.inte / 1.5))) >= 80))][if (((roll("mimic_scene.mimic_tentacle1#3:1", player.inte) + floor((player.inte / 3))) >= (50 + (todo("player.newGamePlusMod()") * 10))))]and begin to reach towards it. However, just as you begin to move your hand, the… thing gives a strange shudder and emits a bizarre, snorting sound. You quickly realize that not only is this some kind of creature, but you have somehow come upon it while it sleeps! As you begin to slowly back away, you notice a [if ((roll("mimic_scene.mimic_tentacle1#4:2", 4) == 0))]glinting silver vial [/if][if ((roll("mimic_scene.mimic_tentacle1#4:2", 4) == 1))]small sack [/if][if ((roll("mimic_scene.mimic_tentacle1#4:2", 4) == 2))]large glass bottle [/if][if ((roll("mimic_scene.mimic_tentacle1#4:2", 4) == 3))]small clay jar [/if]in a pile of rubbish off to one side of the alcove. What will you do?[else]and slowly reach towards it with one hand. As your fingers hover within inches of touching it, you feel a sudden sense of danger, and leap back just as dozens of tentacles sprout from the thing's surface. The strange creature lunges for you again, but you have already escaped its reach and, to your great relief, it appears to be immobile.  Do you want to fight this creature? You can try to attack from a safe distance, but it would have the first strike should you try to approach for a melee strike.[/if][else]and slowly reach out to touch it with one hand. You get a sense that something is terribly wrong when you realize that your hand is stuck fast to the [if ((todo("mimicAppearance") == 1))]stone's surface! [else][if ((todo("mimicAppearance") == 2))]enormous boob's skin! [else][if ((todo("mimicAppearance") == 3))]enormous cock's skin! [else]box's surface! [/if][/if][/if]As you struggle to pull your hand free, the monster, for that is clearly what it is, opens its beady little eyes and stares at you hungrily. 

[if ((todo("mimicAppearance") == 1))]An enormous maw opens in front of you, lined with huge rocky teeth. Dozens of tentacles shoot out of the things gaping mouth, and you scream with terror as they begin to drag you into its rocky gullet. [else][if ((todo("mimicAppearance") == 2))]The enormous nipple opens wide to reveal a lamprey like mouth lined with hundreds of tiny pointy teeth and thin, whippy tongues shoot out and splatter milky saliva everywhere as they flail back and forth. Dozens of tentacles sprout from its quivering bulk and wrap around your limbs and waist, lifting you into the air. [else][if ((todo("mimicAppearance") == 3))]The monstrous cock rears up like a snake and emits a horrible hissing garble as what would be its urethral opening splits open to reveal row after row of tiny, pointy teeth. Thin, whippy tongues shoot out and splatter gooey cum-spit everywhere as they flail back and forth. Dozens of tentacles sprout from its shaft and wrap around your limbs and waist, lifting you into the air. [else]The lid of the chest opens to reveal a giant mouth, filled with hundreds of tiny pointy teeth and a huge slavering tongue that lashes about wildly. Dozens of tentacles shoot out of the thing's gaping jaws, and you scream with terror as they begin to drag you into its gullet. [/if][/if][/if]

You shake and break free from the tentacles. It's a fight![do combat Mimic][/if]

<<<SCENE>>>
---
id: "mimic_scene.take_careful"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:99"
todo: 0
---
Careful not to disturb the... whatever it is, you grab the [if ((0 == 0))]vial [/if][if ((0 == 1))]sack [/if][if ((0 == 2))]bottle [/if][if ((0 == 3))]jar [/if]and leave the monster to its slumber. [if ((0 == 0))][do fx takeItem("PPHILTR")][do goto @camp][/if][if ((0 == 1))][do stat gems += (((roll("mimic_scene.take_careful#0:0", 30) + 10) + player.level) * (1 + (perkv('AscensionFortune', 1) * 0.1)))]Upon opening the small bag, you find [$ (((roll("mimic_scene.take_careful#0:0", 30) + 10) + player.level) * (1 + (perkv('AscensionFortune', 1) * 0.1)))] gems inside![/if][if ((0 == 2))][do fx takeItem("NUMBOIL")][do goto @camp][/if][if ((0 == 3))][do fx takeItem("HUMMUS_")][do goto @camp][/if]

<<<SCENE>>>
---
id: "mimic_scene.attack_it"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:112"
todo: 0
---
[do combat Mimic][do goto @camp]

<<<SCENE>>>
---
id: "mimic_scene.mimic_tentacle2"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: "mimic_scene.mimic_tentacle_end"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:118"
todo: 51
---
[if (((todo("mimicAppearance") != 2) && (todo("mimicAppearance") != 3)))]

With you collapsing from being unable to put up any further fight, you are unable to prevent yourself from being dragged into the thing’s enormous maw. You are pulled deeper and deeper into the monster’s surprisingly vast innards, and the light streaming in through its jaws grows more and more faint, until with a final **snap**, the light is cut off completely. Surrounded by total darkness and gripped by what must be hundreds of tentacles, you let loose an involuntary moan of terror as the finality of your fate sinks home. [/if]You feel hundreds of tiny tendrils begin gently stroking and teasing your whole body. They seem to seek out every erogenous zone you have with unnatural precision. In a matter of minutes, you are quaking with arousal, [if ((gender() == 0))]but your crotch remains smooth and featureless. You sense that the creature is becoming angry with your genderless state, [if (hasFuckableNipples())]but before it does something rash, the [if ((vaginalLooseness(0) < 2))]small openings [/if][if (((vaginalLooseness(0) >= 2) && (vaginalLooseness(0) < 4)))]puckered openings [/if][if ((vaginalLooseness(0) >= 4))]engorged lips [/if]on your nipples to ease open and begin [if ((vaginalWetness(0) < 2))]dripping [/if][if (((vaginalWetness(0) >= 2) && (vaginalWetness(0) < 4)))]drooling [/if][if ((vaginalWetness(0) >= 4))]spurting [/if][if ((lactationMultiplier(0) > 0))]milky [/if]fluids. The monster makes a surprised but appreciative gurgle as it begins to use its [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]long, whippy tongues [else]gigantic tongue[/if]to slurp at this new bounty.

Your mind reels as [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]the seemingly uncountable number of tongues and tendrils slurp, stroke, and suck at your breasts. [else]the monster’s huge tongue covers the entire front of your body, dragging its bumpy, slick surface over your [if ((todo("player.totalBreasts()") > 2))][$ todo("player.totalBreasts()")] [/if]breasts in long strokes. [/if]You orgasm again and again, far beyond the limits of your endurance. Yet you still hold on to some last shred of consciousness. The creature’s ministrations become more forceful, but you’re too far gone to care. Even when the creature shoves [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]what must be two dozen of its wriggling tongues deep into each of your tortured nippples, exploring every nook and crevice[else]its huge tongue deep into each of your tortured nipples one by one[/if], your reaction is only a weak moan. As the thing continues to alternate between scouring your body for any last traces of nectar and attempting to coax you to further orgasm, you eventually slip into unconsciousness. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]

Just before you black out, you look up to see yourself being lifted towards the beast’s suddenly huge, gaping maw. [/if][/if][if (!(hasFuckableNipples()))][if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]and its eyes narrow, giving it a singularly furious expression. [else]and the tentacles holding you seem to quiver with a palpable fury. [/if]

Without warning, hundreds of tentacles begin whipping and beating you violently. You try to scream, but your shouts are cut off by a punishing series of blows to the stomach. Your ears are filled with the monster's burbling roars of fury as you are pummeled into unconsciousness. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]

Just before you black out, you look up to see yourself being lifted towards the beast’s suddenly huge, gaping maw. [/if][/if][/if][if ((gender() == 1))]and your [if ((cockTotal() == 1))][$ desc('cock', 0)] is [else][cocks] are [/if]soon rock hard. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]The tentacles move your crotch towards the thing’s toothy maw, and with mounting terror, you realize that it intends to suck your throbbing dick[if ((cockTotal() > 1))]s[/if] into its nightmare hole of a mouth! As the echoes of your screams finally die away, you realize that your junk is still intact, and that the horrible looking teeth are actually fairly soft. However, you quickly understand their purpose when they dig painfully into your cock[if ((cockTotal() == 1))] as you attempt to pull it free. [else]s as you attempt to pull them free. [/if][else]You feel some kind of orifice enveloping [if ((cockTotal() == 1))]your [$ desc('cock', 0)]. [else]all of your cocks at once. [/if][/if]

The [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]creature's mouth begins [else]mouth-tentacle begins [/if]to suck and massage your cock[if ((cockTotal() > 1))]s[/if] with a sort of spinning motion. The combined sensations from that and the countless other tendrils quickly bring you to orgasm, causing you to spew unusually large amounts of cum deep into the creatures hungry mouth. Unfortunately, the beast doesn’t seem satisfied with just one emission, and its ministrations become more forceful as you are made to cum again and again. Far beyond the limits of your endurance, you still manage to hold on to some last shred of consciousness. Even as dozens of small tendrils are forced down your urethra[if ((cockTotal() > 1))]s[/if] in search of more cum, your only reaction is a weak moan. As the thing continues to alternate between scouring your body for any last traces of semen and attempting to coax you to further orgasm, you eventually slip into unconsciousness. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]

Just before you black out, you look up to see yourself being lifted towards the beast’s suddenly huge, gaping maw. [/if][/if][if ((gender() == 2))]and your [vag][if ((vaginaCount() > 1))]s are [else] is [/if][if ((vaginalWetness(0) < 2))]dripping [/if][if (((vaginalWetness(0) >= 2) && (vaginalWetness(0) < 4)))]drooling [/if][if ((vaginalWetness(0) >= 4))]spurting [/if]juices everywhere. The thing's [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]thin, whippy tongues run[else]huge tongue runs[/if] across your [vag][if ((vaginaCount() > 1))]s[/if], and you hear the creature burble with satisfaction. It clearly likes the taste. [if (hasFuckableNipples())]

Meanwhile, the tiny tendrils continue to stimulate the rest of your body, causing the [if ((vaginalLooseness(0) < 2))]small openings [/if][if (((vaginalLooseness(0) >= 2) && (vaginalLooseness(0) < 4)))]puckered openings [/if][if ((vaginalLooseness(0) >= 4))]engorged lips [/if]on your nipples to ease open and begin [if ((vaginalWetness(0) < 2))]dripping [/if][if (((vaginalWetness(0) >= 2) && (vaginalWetness(0) < 4)))]drooling [/if][if ((vaginalWetness(0) >= 4))]spurting [/if][if ((todo("player.averageLactation()") > 0))]milky [/if]fluids. The monster makes a surprised but appreciative gurgle as it begins to use its [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]cluster of newly sprouted tongues [else]seemingly *even larger* tongue [/if]to slurp at this new bounty. [/if]

Your mind reels as [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]the seemingly uncountable number of tongues and tendrils slurp, stroke, and suck at your [vag][if ((vaginaCount() > 1))]s[/if] and [if ((todo("player.totalBreasts()") > 2))][$ todo("player.totalBreasts()")] [/if]breasts. [else]the monster’s huge tongue covers your crotch and the entire front of your body, dragging its bumpy, slick surface over [if ((vaginaCount() == 1))]your [vag][else]all of your [vag]s[/if] and [if ((todo("player.totalBreasts()") > 2))][$ todo("player.totalBreasts()")] [/if]breasts in long strokes. [/if]You orgasm again and again, far beyond the limits of your endurance. Yet you still hold on to some last shred of consciousness. The creature’s ministrations become more forceful, but you’re too far gone to care. Even when the creature shoves [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]what must be two dozen of its wriggling tongues deep into [if ((vaginaCount() == 1))]your [vag][else]each of your [vag]s[/if], exploring every nook and crevice[else]its huge tongue deep into [if ((vaginaCount() == 1))]your [vag][else]each of your [vag]s one by one[/if][/if], your reaction is only a weak moan. [if (hasFuckableNipples())]Your moan drags out a bit longer as your poor nipples receive the same treatment. [/if]As the thing continues to alternate between scouring your body for any last traces of nectar and attempting to coax you to further orgasm, you eventually slip into unconsciousness. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]

Just before you black out, you look up to see yourself being lifted towards the beast’s suddenly huge, gaping maw. [/if][/if][if ((gender() == 3))] your [vag][if ((vaginaCount() > 1))]s[/if][if ((vaginalWetness(0) < 2))] dripping [/if][if (((vaginalWetness(0) >= 2) && (vaginalWetness(0) < 4)))] drooling [/if][if ((vaginalWetness(0) >= 4))] spurting [/if]juices everywhere while your [if ((cockTotal() == 1))][$ desc('cock', 0)] rapidly becomes [else][cocks] rapidly become [/if]rock hard. Your eyes roll back in your head as the thing's [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]thin, whippy tongues run[else]huge tongue runs[/if] across your [vag][if ((vaginaCount() > 1))]s[/if]. You feel some kind of orifice enveloping [if ((cockTotal() == 1))]your [$ desc('cock', 0)]. [else]all of your cocks at once. [/if][if (hasFuckableNipples())]

Meanwhile, the tiny tendrils continue to stimulate the rest of your body, causing [/if][if (hasFuckableNipples())][if ((vaginalLooseness(0) < 2))]the small openings [/if][if (((vaginalLooseness(0) >= 2) && (vaginalLooseness(0) < 4)))]the puckered openings [/if][if ((vaginalLooseness(0) >= 4))]the engorged lips [/if]on your nipples to ease open and begin [if ((vaginalWetness(0) < 2))]dripping [/if][if (((vaginalWetness(0) >= 2) && (vaginalWetness(0) < 4)))]drooling [/if][if ((vaginalWetness(0) >= 4))]spurting [/if][if ((lactationMultiplier(0) > 0))]milky [/if]fluids. The monster makes a surprised but appreciative gurgle as it begins to use its [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]cluster of newly sprouted tongues [else]seemingly *even larger* tongue [/if]to slurp at this new bounty. [/if]

Your mind reels as [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]the seemingly uncountable number of tongues and tendrils slurp, stroke, and suck at your [vag][if ((vaginaCount() > 1))]s[/if] and [if ((todo("player.totalBreasts()") > 2))][$ todo("player.totalBreasts()")] [/if]breasts while the creature's mouth begins [else]the monster’s huge tongue slithers over your crotch, around your [if (((cockTotal() == 1) && !(hasSheath())))]cock, [else][if (!(hasSheath()))]bundle of cocks, [else]sheath, [/if][/if]and up the entire front of your body, dragging its bumpy, slick surface over [if ((vaginaCount() == 1))]your [vag][else]all of your [vag]s[/if] and [if ((todo("player.totalBreasts()") > 2))][$ todo("player.totalBreasts()")] [/if]breasts in long strokes while the mouth-tentacle begins [/if]to suck and massage your cock[if ((cockTotal() > 1))]s[/if] with a sort of spinning motion.You orgasm again and again, far beyond the limits of your endurance. Yet you still hold on to some last shred of consciousness. The creature’s ministrations become more forceful, but you’re too far gone to care. Even when the creature shoves [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]what must be two dozen of its wriggling tongues deep into [if ((vaginaCount() == 1))]your [vag][else]each of your [vag]s[/if], exploring every nook and crevice, [else]its huge tongue deep into [if ((vaginaCount() == 1))]your [vag][else]each of your [vag]s one by one[/if][/if] while dozens of small tendrils are forced down your urethra[if ((cockTotal() > 1))]s[/if] in search of more cum, your reaction is only a weak moan. [if (hasVagina())][do fx cuntChange(60, true)][/if][if (hasFuckableNipples())]Your moan drags out a bit longer as your poor nipples receive the same treatment. [/if]As the thing continues to alternate between scouring your body for any last traces of fluid and attempting to coax you to further orgasm, you eventually slip into unconsciousness. [if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))]

Just before you black out, you look up to see yourself being lifted towards the beast’s suddenly huge, gaping maw. [/if][/if]

<<<SCENE>>>
---
id: "mimic_scene.mimic_tentacle_end"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:422"
todo: 4
---
Much to your surprise, you wake up some time later. You aren’t sure where you are, or how you got there, but you are certainly glad to be alive. You are covered in some kind of slime, and your body seems strangely sensitive. [if (hasVagina())][do fx sexReward("saliva", "Vaginal")][if (((todo("mimicAppearance") == 2) || (todo("mimicAppearance") == 3)))][if ((roll("mimic_scene.mimic_tentacle_end#2:0", 5) > vaginalWetness(0)))]**Strangely, even after that ordeal, your vagina seems wetter than usual.** [/if][else][if ((roll("mimic_scene.mimic_tentacle_end#3:1", 5) > vaginalLooseness(0)))]**Your cunt is painfully stretched from the ordeal, temporarily enlarged.** [/if][/if][/if][if (hasCock())][do fx sexReward("saliva", "Dick")][/if][do stat cor += 2][do fx addCurse("int", 2, 2)][do fx addCurse("sen", 5, 2)]

<<<SCENE>>>
---
id: "mimic_scene.kill_the_mimic"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:446"
todo: 0
---
The monster collapses, too brutally beaten to even harm you. You search the contents of the monster before heading off.

<<<SCENE>>>
---
id: "mimic_scene.find_some_gems"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:452"
todo: 0
---
[do stat gems += (((roll("mimic_scene.find_some_gems#0:0", 30) + 10) + player.level) * (1 + (perkv('AscensionFortune', 1) * 0.1)))]Upon opening the small bag, you find [$ (((roll("mimic_scene.find_some_gems#0:0", 30) + 10) + player.level) * (1 + (perkv('AscensionFortune', 1) * 0.1)))] gems inside!

<<<SCENE>>>
---
id: "mimic_scene.mimic_tentacle1__anon74"
npc: "mimic_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/MimicScene.as:74"
todo: 0
---
[do fx createStatusEffect("KnockedBack", 0, 0, 0, 0)][do combat Mimic]

<<<SCENE>>>
---
id: "priscilla_scene.goblin_elder_encounter"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "priscilla_scene.start_fight"}, {"label": "Talk", "goto": "priscilla_scene.talk_to_goblin_elder", "if": "((flag.PRISCILLA_TALK_COUNTER < 2))"}, {"label": "Sex Anyway", "goto": "priscilla_scene.startffaction", "if": "(((hasVagina() && (player.lust >= 33)) && (player.cor < (60 + player.corruptionTolerance))))"}, {"label": "Sex", "goto": "priscilla_scene.startforeplay", "if": "((((hasVagina() && (player.lust >= 33)) && (player.cor < (60 + player.corruptionTolerance)))) && (((flag.PRISCILLA_AFFECTION >= 3) || (cockThatFits(monster_vaginalCapacity()) >= 0))))"}, {"label": "Sex", "goto": "priscilla_scene.startforeplay", "if": "((((hasCock() && (player.lust >= 33)) && (player.cor < (60 + player.corruptionTolerance)))) && ((cockThatFits(monster_vaginalCapacity()) >= 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:10"
todo: 2
---
[if ((flag.TIMES_ENCOUNTERED_PRISCILLA == 0))]As you take a stroll, you catch the glimpse of an imposing goblin.  Unlike most of the goblins you've seen so far, she's clad in primitive bone armor, wielding a metal sword lined with lethicite crystal, and holding a metal greatshield.  Her hair is crimson and black.  She walks over to you in a peaceful manner.

[if (hasCock())][if ((player.cor < (60 + player.corruptionTolerance)))]"*Hey, my name is Priscilla. Would you like to fuck me?  I'll promise to teach my newborn goblins the values of pre-corruption lifestyle.*"[else]"*Please don't fuck me!  You're too corrupt!*"[/if][else]"*You don't have anything to knock me up but I'm always up for the challenge.*"[/if][else][if (((hasVagina() && !(hasCock())) && ((flag.PRISCILLA_AFFECTION == 1) || (flag.PRISCILLA_AFFECTION == 2))))][do goto priscilla_scene.startffaction][else]As you walk, the familiar sight of a powerful goblin catches your eye.  You have encountered [if ((flag.PRISCILLA_TALK_COUNTER > 0))]Priscilla[else]the goblin elder[/if] again!

[if (hasCock())][if ((player.cor < (60 + player.corruptionTolerance)))]"*Hello again[if (hasCock())], [if (gender() != 2)]stud[else]slut[/if].  Ready to knock me up with your cum?  Or are you here to duel?[else],[/if]*"[else]"*Please don't fuck me!  You're too corrupt!*"[/if][else]"*You don't have anything to knock me up but I'm always up for the challenge,*".[/if][/if][/if][do flag TIMES_ENCOUNTERED_PRISCILLA += 1][if (((hasCock() && (player.lust >= 33)) && (player.cor < (60 + player.corruptionTolerance))))][if ((cockThatFits(monster_vaginalCapacity()) >= 0))][else]

**There is no way you can fit your cock into her cunt!**[/if][/if]

<<<SCENE>>>
---
id: "priscilla_scene.start_fight"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:53"
todo: 0
---
[do combat Priscilla][do goto @camp]

<<<SCENE>>>
---
id: "priscilla_scene.talk_to_goblin_elder"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:71"
todo: 0
---
You ask the goblin if she wouldn't mind talking.  [if ((flag.PRISCILLA_TALK_COUNTER == 0))]What is she anyway?  How is she unusual from the other goblins?  Of all the goblins you've seen, she isn't as sexually inclined.

"*Of course.  I've travelled a lot and I have slain a lot of imps, hellhounds, and minotaurs.  The demons must pay for the damage caused to my race and I worked hard to keep my mind off constant sexual desires.  I gave birth to hundreds of goblins but I keep my boobs normal with Reducto.  I still have unfinished business,*" she says.

What are her current goals then?

"*I'm seeking out someone who's not corrupt so I can give birth to less-tainted goblin.  My tribe is isolated from the corrupted Goblin societies and I tried to brew a purifying potion but to no avail[if ((flag.LETHICE_DEFEATED > 0))].  I did hear the news that you have defeated Lethice.  You're my saviour and I'll be forever grateful at you for causing a major blow against the demons[/if],*" the goblin says.[else][if ((flag.PRISCILLA_TALK_COUNTER == 1))]Where did she originally come from?  How did she escape corruption?

"*I came from the old goblin city.  Before the demons came, we were the technological leaders.  When the demons came, they offer us a treaty guaranteeing the peace and safety.  But they lied and they corrupted the water supply.  I knew there was something wrong with the water supply so I escaped and hid in the Deepwoods, where no demons would find me.*"[/if][/if]

You thank the goblin for telling you and wave her off.[do flag PRISCILLA_TALK_COUNTER += 1]

<<<SCENE>>>
---
id: "priscilla_scene.startffaction"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@camp", "if": "((flag.PRISCILLA_AFFECTION == 0))"}, {"label": "No", "goto": "priscilla_scene.not_forget", "if": "((flag.PRISCILLA_AFFECTION == 0))"}, {"label": "Check", "goto": "priscilla_scene.checkonher", "if": "((!((flag.PRISCILLA_AFFECTION == 0))) && ((flag.PRISCILLA_AFFECTION == 1)))"}, {"label": "Leave", "goto": "priscilla_scene.leaveher", "if": "((!((flag.PRISCILLA_AFFECTION == 0))) && ((flag.PRISCILLA_AFFECTION == 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:89"
todo: 0
---
[if ((flag.PRISCILLA_AFFECTION == 0))]You smile seductively and ask aloud if Priscilla wouldn’t mind keeping you company even without a dick.  Priscilla’s ear twitches at this, but to your surprise she frowns, and waits a moment before responding.

"*I’m sure you don’t get told ‘no’ often, but I don’t fuck just for the fun of it.*"  Priscilla started.  "*Everything I do is to restore my people, so if you don’t have a penis, you’re just wasting my time.*"

You start to protest, but Priscilla had already started walking away. You try to think about what she said, but you find yourself glued the sway of her thighs in that tight spider-silk loincloth. You’re parched, and not from a lack of water.  But unless you have a dick, she’s not interested.  Maybe you should just forget about her?[else][if ((flag.PRISCILLA_AFFECTION == 1))]As you walk, exploring for new places and potential opponents, you see Priscilla, and she doesn’t look too good.  Her sword is embedded into the skull of a recently deceased imp overlord, and her bone armor is strewn everywhere in pieces.  As for Priscilla herself, she’s not beaten up too bad, but she’s leaning up against a stump, spasming violently and moaning lewdly as she squeezes her breasts.  Looking back towards the imp, you see in his hands were a vial dripping a pink liquid, and a succubi whip.  It’s obvious now what the imp tried to do, and Priscilla is suffering from that attack.  What do you do?  [else][if ((flag.PRISCILLA_AFFECTION == 2))]"*Hey you...*"  Priscilla says awkwardly.  You smile and walk towards her.  She looks at the ground, a bit embarrassed.  "*The other day you saw me at a weak moment, and I wasn’t myself.  I drove you away when you tried to help me, and I’m...s...s...I was a fucking bitch.*" Priscilla finally says.  You mention it’s no problem, and that you’re happy to help out a friend.  Hearing that word brings Priscilla to look into your eyes again.

"*Friend?  I don’t think I’ve had a friend since the demons attacked.*"  Priscilla says.  "*And...me and my girlfriends, we used to get into all kinds of... fun.  Priscilla says, the way she says it, with the slight grin on her face and blush on her cheeks, give you an idea of what kind of fun she and her goblin girls were into.  And I do owe you for that time. So...friend, ready for some fun?*" You eagerly nod.  [do goto priscilla_scene.scissorscene][/if][/if][/if]

<<<SCENE>>>
---
id: "priscilla_scene.checkonher"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Help", "goto": "priscilla_scene.helpher", "if": "((item.PURHONY || item.PPHILTR))"}, {"label": "Seduce", "goto": "priscilla_scene.seduceher"}, {"label": "Rape", "goto": "goblin_scene.gobbo_gets_raped_fem"}, {"label": "Leave", "goto": "priscilla_scene.leaveher2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:117"
todo: 0
---
You walk out of where you were hidden. Priscilla didn’t even notice you until you cleared your throat while in front of her. Before you could ask what you could do to help, Priscilla started an angry verbal assault: "*Damn you you’re worse than vultures! What, now that I’m weak and horny you think you can take advantage of me?  Get out of here dyke!*"  She yells at you with all of her strength as she covers her breasts, and tries to stifle her gasps as even covering her melons made her almost cum.

How rude. You only had the best intentions for the goblin elder but screw that now. You could just leave her to stew in her wet sticky bitterness.  A dark thought then enters your head-she is in no shape to fight back, you could teach her a lesson in respecting others. Or better yet, its obvious she has you on her mind, which is why she on the defensive when she’s her most horny. Why not give her a show? But then again she looks awful, and is only trying to protect herself the only way she knows how... [if ((item.PURHONY || item.PPHILTR))] and you just happen to have the right item.  Should you give it to her?[/if]

<<<SCENE>>>
---
id: "priscilla_scene.helpher"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:131"
todo: 2
---
[do fx consumeItem((item.PPHILTR ? "PPHILTR" : "PURHONY"))][do flag PRISCILLA_AFFECTION += 1]You take out your vial, and hold it out in front of Priscilla, she glances at it, then at you.

"*You think I need your charity!*"  Priscilla whispers, beads of sweat forming on her forehead.  "*Who the hell do you think I am, you bitch?!*"  It’s obvious she won’t listen to reason, but you’re not going to force the issue-you place the [$ todo("item.longName")] on the ground slowly, back up a meter, and walk away towards camp.  Before you left the area completely you look behind you.  Priscilla as well as the [$ todo("item.longName")] is gone.

<<<SCENE>>>
---
id: "priscilla_scene.leaveher"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:141"
todo: 0
---
Hey, she’s a big girl, this can’t be the first time she got drugged, she’ll be fine.  Pushing Priscilla out of your mind, you head back to camp

<<<SCENE>>>
---
id: "priscilla_scene.leaveher2"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:147"
todo: 0
---
Without even a backwards glance, you step away from Priscilla and head back to camp, ignoring the choking sobs as you left the clearing.

<<<SCENE>>>
---
id: "priscilla_scene.seduceher"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:154"
todo: 0
---
"*No, I’m not going anywhere.*" You say with a smile, as you strip out of your [armor], as slowly and shamelessly as possible, starting off with the top, jiggling your [breasts] from side to side.  Priscilla pretended she didn’t care, but her eyes reflected the lust as she honed in on your [nipple] and started to lap up some spittle from her wide open mouth.

"*S-stop!*"  Priscilla moans, trying to reach for her weapon, or a means to escape, but you just continued.  Next was your bottoms.  As you discarded that portion of your [armor] you squat right in front of Priscilla, giving her a full view of your pink, bare, pussy.  As you raised a hand towards Priscilla, she gasped as she unconsciously started to squeeze her breasts again.  No!  Don’t touch me, or Marae help me- but her words died as she saw you take the index finger of that hand, and thrust it along with your middle finger, into your happy hole.  You moan sensually, and slowly thrust your fingers farther and deeper, a wave of arousal wafts the air.  Priscilla is fidgeting now, the hem of her loincloth she’s ready to throw away.  You decide now is the time for the coup de grâce:

You stop playing with yourself and you turn around, showing your [butt] to Priscilla, whose breath quickens, and a bright green flush enters her cheeks, and she breaks out in a cold sweat.  You lift your [butt] into the air, and start shaking it up down and around in front of Priscilla, the smell of your arousal wafting through thunderous intense clapping is all she notices.  As you start bouncing faster, you look behind yourself, enjoying the sight of Priscilla’s walls finally breaking, as she tears off her spider-silk loincloth and throws it aside, and plunges two of her fingers right into her slop hungry vagina, exalting a crushing wail of her defeat, but she no longer cares, as with an inhuman pace, she attacks her clit and vagina, rubbing them for dear life.  You bounce faster and faster, wiggling your perfect [butt] for Priscilla, who has finally reached the throes of passion.

With a cry, Priscilla arches her back as she cums, a tangy sour flow of juices squirts out of her pussy, all over your back and ass.  You blush at the thought of another woman cumming on you, and realize your needs haven’t been met yet.  You turn around expecting Priscilla to fly into your arms, but all you see is that she has passed out.  You remember that Priscilla was drugged, and now that she came, she’s not going to be receptive.  Accepting your defeat this time, you walk back to camp, but not before placing Priscilla’s sword within reach of her.

<<<SCENE>>>
---
id: "priscilla_scene.scissorscene"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:163"
todo: 0
---
[do flag PRISCILLA_AFFECTION += 1]Eagerly, Priscilla went towards her supplies, rummages through her bag, and throws you a vial.  Inside was a purple highly viscous liquid.  "*Rub it on your pussy.*"  Priscilla said, walking back towards you.  The liquid was cold told to the touch, especially when you massaged it on your vagina.  You pass the vial back to Pricilla, who sat down and applied to liquid to herself.  As you watched Priscila, you felt a heat slowly coming from your nether region.  You bit your lip as the heat started to burn, and could literally feel all your blood moving towards your pussy, until it’s engorged and puffy-It didn’t hurt, but you definitely wished for the burning to extinguish.

"*Alright, I’m ready.*"  Priscilla moans, watching you with a smile.  "*You feel that heat?  Don’t worry baby, that’s supposed to happen.  Now come here, there’s the only way to make it stop.*"  Priscilla opens her legs and waits on you.  You quickly move on to Priscilla, putting one of your legs under Priscilla’s and the other above Priscilla’s legs, and the two of you lean back, to now that you are both pussy to pussy.  Priscilla reaches a hand towards you - you grab hers, and when you do so, Priscilla pulls you towards her so that with a clap, your swollen pussies smack into each other.

It felt like electricity shooting through you.  You gasp in shock, in contrast to Priscilla’s sweet moans, and the two of you slam each other again and again.  First it was slow, but you and Priscilla go faster and faster, until All is heard is pussy clapping and feminine squeals of joys as you slide and gyrate between each other.  It was so hot.  The burning, the heat was intense.  You mash against each other, shuddering as you and Priscilla bump and clap, your asses and tittiess jiggling with sweat.  [if (hasCock())]Your [$ desc('cock', 0)] flops noisily on you and Priscilla, smearing and shooting pre everywhere.  [/if]In desperation Priscilla takes her other hand and grabs your outstretched hand, and jerks you hard enough that you are now looking at each other face to face, panting in each other's face, inching closer and closer.  Priscilla breaks first, thrusting her tongue into your mouth, at which you happily accommodate.  You suck on her tongue, the sour smell of her pussy and sour taste of her mouth was everyone in your senses.  Your pussies have long stop bumping into each other, and it seemed as you two were conjoined by the crotch, as all that was happening was grinding.

"*I'm going to cum, fucking bitch I'm gonna cum!*"  Priscilla grunts, as she breaks the kiss and pulls into your neck, kissing it.  Unable to stop the heat, you grab Priscilla body from her ass and push her into your twat.  She bites into your neck as she starts thrusting into you as if she had a cock and was getting ready to give you a sloppy finish.  You fall back, gasping and grunting, with Priscilla, now slave to lust, on top of you, bashing your pussy like crazy, her face twisting into an uncontrollable whore.  You can barely move as you took the assault as you screamed, your pussy contracting and shaking as you squirted all over Priscilla's sopping pussy, who herself can no longer hold back.  Grabbing your breasts to prop herself[if (hasCock())]and your [$ desc('cock', 0)] jerking you as hard as she could[/if], she thrust into you one last time, before with a shriek her fluids gushed all over your pussy and onto the ground.  You moan under Priscilla, the burning finally put out by her fire-fighting.  Priscilla holds the position arching above you shaking slowly for what felt like an eternity before looking at you with a smile on your face.

"*Almost as good as cock, right?*"  Priscilla said.  You're only response was pulling Priscilla into a passionate kiss, before the two of you cuddled on the ground, enjoying the closeness and warmth between you two.  After almost an hour, the two of you got up and got dressed and left, but not before kissing each other fully one last time, and promising to meet up again real soon.

[do fx sexReward("vaginalFluids", "Vaginal")]

<<<SCENE>>>
---
id: "priscilla_scene.startforeplay"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dick (Sub)", "goto": "priscilla_scene.startforeplay__dick_f_sub", "if": "((cockThatFits(monster_vaginalCapacity()) >= 0))"}, {"label": "Dick (Dom)", "goto": "priscilla_scene.startforeplay__dick_f_dom", "if": "(((flag.PRISCILLA_FOREPLAY_COUNTER > 0) || (flag.PRISCILLA_AFFECTION >= 3))) && ((cockThatFits(monster_vaginalCapacity()) >= 0))"}, {"label": "Vagina", "goto": "priscilla_scene.startforeplay__vag_f", "if": "(((((flag.PRISCILLA_FOREPLAY_COUNTER > 0) || (flag.PRISCILLA_AFFECTION >= 3))) && (hasVagina())) && ((flag.PRISCILLA_AFFECTION >= 3))) && (hasVagina())"}, {"label": "HermWay", "goto": "priscilla_scene.startforeplay__herm_f", "if": "(((((flag.PRISCILLA_FOREPLAY_COUNTER > 0) || (flag.PRISCILLA_AFFECTION >= 3))) && (hasVagina())) && ((flag.PRISCILLA_AFFECTION >= 3))) && (isHerm())"}, {"label": "Lesbi?", "goto": "priscilla_scene.startforeplay__herm_f_no_fp", "if": "((((((flag.PRISCILLA_FOREPLAY_COUNTER > 0) || (flag.PRISCILLA_AFFECTION >= 3))) && (hasVagina())) && !((flag.PRISCILLA_AFFECTION >= 3))) && (hasVagina()))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:179"
todo: 0
---
How would you like to start this?

[do flag PRISCILLA_FOREPLAY_COUNTER += 1]

<<<SCENE>>>
---
id: "priscilla_scene.unleashthekraken"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:269"
todo: 0
---
Priscilla goes towards her armor and supplies and pulls out what looked like to be a flesh colored penis shaped whistle.  Before you can ask what it was for, she blew on it, and then grabbed you by the hands, and pulled you behind a rock formation.  Not even half a minute went by before a loud roar was heard, and a tentacle beast was in the clearing.

"*Attack!*"  Priscilla shouted as she rushed the beast.  Momentarily surprised, you jumped out from behind the rock and before the tentacle beast could even react, you and Priscilla deck the tentacle monster as hard as you both could.  It wails, dazed.  Taking your hand, Priscilla guides you to sit on the beast, whose body looked like a giant shrub.  As you sit on it, grimacing as what felt like a twig was poking your inner thigh, Priscilla kicked the tentacle beast, waking it up.  She then moves to you, straddling you on your lap.  The tentacle beast stirs, notices two nubile, and powerful females on top of him, and doesn’t take long to figure out what he’s there for.

"*There we go~...*"  Priscilla says as a tentacle slides from under you, and pulls through you and Priscilla’s legs.  You shudder as the tentacle slides past your crotch, and moan along with Priscilla as it starts thrusting through your thighs slow and rough.

[if ((flag.PRISCILLA_THREESOME_COUNTER == 0))]You ask if the beast can be trusted as you feel a tentacle going through your hands and arms, binding.  "*If it tries to go overboard with us, it will die. And it knows that.*"  Priscilla laughs, allowing the beast to do the same to her.  [else]You ask Priscilla how she learned to call the beasts as you feel a tentacle going through your hands and arms, binding.  "*Goblin sex hunters.*" Priscilla said as the beast bound her as well.  "*4 of them at a time would gather around, blow a beast whistle, and rape whatever comes.*"  [/if]You both are becoming bound, but still you two bounce and slide along the tentacle between the two of you, your juices slicking the beast.  You almost feel ready to cum, but the beast stops, and pulls you both into the air suspending you bound between one tentacle.

[if ((flag.PRISCILLA_THREESOME_COUNTER == 0))]"*Get Ready to rock!*"  Priscilla says gleefully.  Before you can ask what she means, two of the beasts tentacle, one for each of you, springs forwards into your wet pussies.  [do flag PRISCILLA_THREESOME_COUNTER += 1][else]"*Yes!  Here it comes!*"  Priscilla yells, a look of mania in her eyes.  You close your eyes, anticipating the tentacles, coming for you and for Priscilla.  [/if]You suppress a scream as the beast pushes itself deep into your caverns as far as it could, kissing your cervix, before jettisoning out of your entrance, and busting into your hole again and again.  [if (hasCock())]your [$ desc('cock', 0)] instantly goes erect, the pain was excruciating, but exciting.  [/if]

"*Yes!  Yes!*"  Priscilla screams, going wild as her tentacle was sliding in and out of her, and thrust deeper and rougher in side of her.  You could easily see her stomach distend to take the tentacle, it bulged out through her as if she was bubblegum being blown into.  You try to hang on, and then, you felt a painful swat, on your ass!  You scream out, taking note of the tentacle’s fourth tentacle, swiping at you, then at Priscilla.  Tears started streaming freely from your eyes, but yet, the tentacles plowing you, as well as Priscilla’s ecstatic roar, started to really turn you on, as pain turned to pleasure.  Just when you couldn’t take it anymore, the swatting tentacle stopped spanking you and Priscilla, and thrust itself into your [asshole] just when your pussy was fully stuffed.  You couldn’t even cry out in pain, just whimper as your body spasms, [if (hasCock())]your [$ desc('cock', 0)] starts cumming everywhere, shooting your nut on to the tentacles and all over Priscilla’s face, [/if]being overtaken by the orgasm.  "*Me next!  Me next!*"  Priscilla cries watching you take the tentacles crazy assault on your holes pushing deep and hard inside you.  Oddly enough it did not cum, after you finally went limp, exhausted, the beasts’ tentacles pulled out of you, and started ravishing Priscilla.  You dimly watched as Priscilla receives both tentacles in her ass, and all three tear her in breakneck speed.

"*Right there!  Right there!  Yes!  Yes!*"  Priscilla squealed, as she and the tentacle beast fulfilled their innermost desires.  Priscilla, to have her walls broken down and gangbanged with no way to fight back, and the tentacle beast, letting loose all of its frustration on the goblin who summoned it here.  It wasn’t much longer as with a cry, Priscilla screamed an orgasmic pitch, and her pussy juices squirted everywhere, on the tentacles, on the beast, on you... Still struggling to stay awake, the tentacle beast dropped you and Priscilla to the ground gently, and pulled out of the babbling Priscilla, and all four tentacles pointed out at you both before the tentacle beast did finally cum.  What felt like loads and loads of cream coated you and Priscilla both, caking you in sticky love.

You awake an hour later.  Both Priscilla and the Tentacle Beast are gone.  Still aching from before, you gather your gear and head to camp.  [do fx sexReward("cum", "Vaginal")]

<<<SCENE>>>
---
id: "priscilla_scene.wrestle"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: "priscilla_scene.wrestle2"
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:295"
todo: 0
---
[if ((flag.PRISCILLA_WRESTLE_COUNTER == 0))]You and Priscilla grab a stick from a tree, and create a circle with a 5-meter diameter.  You chuckle at what you’re doing, without clothes even, but with Priscilla the two of you form the circle and get in, being on the edges. Both of you widen your stance and circle around each other before charging at each other with great speed.[else]As the two of you form the circle again, You say that this time, Priscilla will be the one eating your juicy cunt.

[/if]"*Sure Babe, sure.*"  Priscilla laughs,.  The two of you get into your set circle and wrestling stances.  The two of you watch each other for any tells, unmoving and silent.  It’s not until you hear a twig snap, probably a squirrel, that the two you charge at each other.

<<<SCENE>>>
---
id: "priscilla_scene.wrestle2"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:305"
todo: 0
---
[do flag PRISCILLA_WRESTLE_COUNTER += 1]You and Priscilla arm lock, then after a bit of pushing and pulling between you two, you pull her into a headlock.  She grunts as you squeeze her head between your underarms, at which you pull her over your body, flipping her over.  You let her go and she falls on to the ground with an ‘oomph’ but she rolls away from and charges.  You throw a punch at Priscilla’s, but Priscilla ducks under the strike and chains into a tackle.  You are astounded at Priscilla’s raw power when you barely withstood the blow, but then your astonishment went to horror as Priscilla picked you up by your lower body and suplexed you, falling back.

You roll off the ground, and when Priscilla jumped at you headbutted her in the face.  As she reeled from the strike you dashed towards Priscilla to take her down to the ground, but as if she had wings on her feet, Priscilla jumped incredible hight and ejected her feet into your face.  You jerked back, face smarting, and slightly dazed.  The goblin waited for you to recover, smugly.  You shake your head in frustration, and the two of you circled each other again.

You charged Priscilla again, but she was ready for.  She rolled under your attempt to grab her and with her unbelievable strength hooks you in the side.  You bow over pained, allowing Priscilla to grab you by your head in an armlock, and fall back, driving your head into the ground.  Before you could recover from (as your friend back home called it) the Death Drop Takedown, Priscilla jumps on your back like a crazed monkey, tearing out your hair, and clawing on your back, you scream out in pain, and you fall backwards, attempting to get her off you.  She jumps off your back before you land [if ((((((player.str + player.tou) + player.spe) + (player.inte / 2)) + roll("priscilla_scene.wrestle2#0:0", 50)) > 230))]**but you are faster.** Before she lands you grab her by the sides and push her to the ground, head down and ass up.  Priscilla wheeze, and gasp, clearly exhausted.

"*Grrr...*"  Priscilla grunted, pushing back on you, but you held firm.  Priscilla tried pulling you towards her, and then pushing you away, but you still you were steadfast.  She then tried to break away from you.  With a smile, you shake your head, still holding on to her.  What the hell?  Priscilla shouted, before trying to kick at your ankles, but she couldn’t move.  It was then You set up your final attack.  Grabbing her by the arms, you spin her in the air like a rag doll, before hoisting her into the air, and while she was still processing what was happening, you easily tossed her and sent her flying.  With a scream she flew into the air and hit the ground outside the wrestling circle with a thud.  She bounced once, and tumbled on the ground before stopping, and just laid where she landed looking like a crumpled heap.  After a minute She groaned out in pain, as she slowly got herself up.  You inquired if she was alright.  "*Shut up!*"  She said while you laughed.  You walk towards her and waited until she got back her breath.  When she recomposed herself, you pointed at the ground, still smiling.  "*Next time...*"  Priscilla mumbled.  [do goto priscilla_scene.dompriscilla][else].  You try to grab her, **but you’re too slow.** Priscilla and you arm lock.  You wheeze and gasp, clearly exhausted.

"*I’m going to be honest babe.*"  Priscilla said.  "*I expected better-far better.*"  You exclaim that both of you are still evenly matched, all you received was a chuckle for your trouble.  It was then Priscilla broke out of your grip and grabbed your arm, and wrenched you to the ground.  With all of your strength you swing your twisted arm wildly, throwing Priscilla who rolled to the ground, but then barrelled back at you, forcing you to the ground with a tackle, and before you could fight back, Priscilla twisted her entire body around your arm, and started twisting back hard, just enough to make you slam your other hand on the ground, crying in pain.  Priscilla relents, leaving you for a moment to breathe.  You pull yourself up to your feet, holding your arm, and gasping large breaths of air, but as the Priscilla steps over to you, hands on her hips with an evil grin on her face, it dawns on you you have no idea what it means to be truly short of breath-not yet.  [do goto priscilla_scene.priscilladom][/if]

<<<SCENE>>>
---
id: "priscilla_scene.dompriscilla"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:323"
todo: 0
---
Priscilla lies on the ground, looking slightly more demure than usual.  You blow a kiss to the submissive goblin, before standing over her head.  You slowly guide your self down, squatting your love box in front of Priscilla’s face.  [if (hasCock())]you start pulling on [$ desc('cock', 0)] slowly, getting it hard.[/if]

Priscilla’s hand start to rub your butt and your sides, pulling you closer towards her face as you spread her thighs.  Priscilla parts your entrance with her tongue, licking them slowly and flicking your clitoris.  You exhale loudly, grabbing your breasts and squeezing them in response to Priscilla’s ministrations.  Your pussy starts to queeze on Priscilla’s face as her tongue swirls inside you.  You spasm at the feeling, and you hold back, trying to stave off an orgasm.

"*MMMMmmmm!*"  Priscilla moans, dining on your snatch.  You laugh to yourself thinking about for someone who doesn’t like pussy, she sure loves the taste.  You grind and rub on Priscilla’s face.  She licks and sucks, moving faster and faster as she slurps on your juices as you quiver and gyrate.  You smush Priscilla’s face as hard as you could.  Eventually with a scream you paint Priscilla’s with your juices.  Shaking all over her.  You slowly pull up over her.  Priscilla has a wide smile on her face, as if your pussy juices were a new ale she’s drunk on.  [if (hasCock())]kneeling down you slowly push your [$ desc('cock', 0)] in front of Priscilla’s face, who immediately opens her mouth, ready for meat any time-however with a chuckle, you pull away.  [/if]You chuckle to yourself as you grab your things, watching as an annoyed Priscilla get hers.  

"*I’ll be the one to take you down next time.*"  Priscilla said as she walks away with a wave.  "*Just you wait!*"  You head back to camp, thinking of the next time you’ll get to dominate Priscilla again.[do fx sexReward("saliva", "Vaginal")]

<<<SCENE>>>
---
id: "priscilla_scene.priscilladom"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:336"
todo: 0
---
Being ordered to lay on the ground, you do as you’re told.  Priscilla smirks as she stands above your head, before she pivots and drops on top of your face.  All you could see is green delectable cheeks, and a drippy wet pussy smush on your nose and then on your lips.  you stick your tongue out at the folds, licking them clean before darting your tongue into her sugar walls, taking her sweaty dirty pussy in full.  Priscilla utters a loud, moan, as she rocks her hips, grinding her clitoris along your lips.  Tastes definitely like pickle: You open your mouth as wide as you could and started to swirl and your tongue in the crevices of Priscilla’s greedy hole.  Gasps and squirms are your rewards as you dine on your meal, you grasp Priscilla along the arches of her sides and thrust upward.  [if (hasCock())]Your [$ desc('cock', 0)] twirls around, aching for contact, but whether Priscilla didn’t care, or didn’t want you to enjoy this (too late), she didn’t touch you.  [/if]Yeah, you love being my bottom bitch, don’t you?  Priscilla moans between gasps.  All you could answer with was a "*mmph!*" and dive in further.  Eventually Priscilla started grinding faster and faster on your face, more bestial groans coming out of her, before finally releasing a flow of tangy snatch cream, almost drowning you.  You quickly start gulping, quite unable to shake the goblin off as she’s crossed her legs under you and is holding on.  Priscilla squeals and shakes above you.  Priscilla slowly gets up, allowing you to breathet, but then you grow silent as she looks at you, blushing furiously as she bites her bottom lip with a serious look.  Stick your tongue in here.  Priscilla murmurs as she spreads her cheeks and her butthole open and comes back down, aligning your lips to her back door.  You obediently prod her asshole, before going all the way in, as well as grabbing her breasts.  [if (hasCock())]At this, your cock becomes fully erect, the clean but lewd taste of her asshole exciting you.  [/if]"*Yes!  Oh Marae, Yes!*"  Priscilla shouts, riding your face as she starts rubbing her clit furiously.  One of your hands grab her sides and while still holding one of her breasts and start pushing your tongue in farther, her caverns squeezed and gripped you , but in response you fought back, going wild in her taint.  As you kneaded her breasts roughly until she finally exploded in a cry, jumping off your tongue and falling onto your stomach, squirting juices on your chest.  You watch, satisfied as her asshole quivers, slowly opening and closing in pleasure.  When she recomposes herself, Priscilla gets up, not giving you a second glance.  "*Thanks babe, you’re a doll.*"  Priscilla says happily, going towards her armor and weapons.  "*I do hope we can do this again.*"  Before she puts on her loincloth, you get up quite dissatisfied, inquiring about your needs.  Priscilla just laughs.  "*Sorry, honey, maybe next time.  Claim dominance over me and you get to call the shots.*"  You watch as the goblin elder blows you a kiss and walks away smugly.  You tell yourself you’ll get her next time as you head back to camp [do fx sexReward("vaginalFluids", "Lick")]

<<<SCENE>>>
---
id: "priscilla_scene.pussyfuck"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:348"
todo: 0
---
Grabbing your shaft, you sit up and point a finger at Priscilla in a beckoning motion, jerking your manhood slowly.  "*Let’s try to put a bun in that oven.*"

In an instant, Priscilla was all over your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], kissing your glans with sloppy, wet kisses and gripping your [balls] roughly, causing you to elicit a muffled moan.  She danced her lips down your shaft, going down slowly towards your abused fruits, at which she nuzzles against, caringly, sniffing them as one would an intoxicating flower.  You watch her closely as she goes back up to your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] - your eyes meet once she’s stood up.

"*I’m so wet for you.  See for yourself.*"  You take one of your free hands and reach towards Priscilla’s crevice, and you shudder at how slick her womanhood is.  You easily plunge your fingers into her hole as Priscilla arches her back, sighing sensually amidst the squelching sounds of her sex.  You take your sloppy fingers and bring them to her gaping mouth, and as you watch her greedily lick the taste and inhale the scent of her sour arousal, you guide her muff box to your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))].

She doesn’t even hesitate, falling on your spear like a pro, garnering a sweet moan from your lips, and a gasp from hers.  Her pussy was so warm and unbelievably tight you almost want to release your cum into her womb right now, but you took ahold of her sides, and with a grunt, pulled her down towards your base as you started thrusting upwards.  In response Priscilla matches you slamming down, her body quivering as she does so.

"*Yes!  Fuck me.  Fuck me pregnant!*"  Priscilla coos between gasps, seesawing up and down your shaft, a smile on her lips, as your hands went towards gripping her by her waist.  For added stability, she rests her hands on your shoulders, and in the throes of passion the two of you start colliding into each other faster and faster.

As Priscilla bounces on your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], You eagerly move one of your hands towards her clitoris, and started to flick her clitoris with a finger, causing Priscilla to erupt in a cry.  As she leans back away from you, you pepper her neck and breasts with kisses, and with your other hand, you slap the goblin’s ass repeatedly, causing her to squeak and cry out your name, begging you to keep going.  Her pussy starts tightening and churning on your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], demanding your cream, but you press on further, mashing her bean as the parted lips of her flower devoured your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] with no resistance.

You start moving faster, and you force yourself into Priscilla further, your [balls] slapping on the bottom of her ass with each jerk.  Priscilla’s sour fragrance spread everywhere with each squeal that came from her lips.  You pull yourself to her left breast, and then her right, slurping on her lethicite pierced nipples, the taste of the red minotaur blood exciting your loins, and igniting your spirit.  Breed me!  Fucking breed me you bastard!  Priscilla roars as she starts to cum her head off, her body shaking violently, and the sour scent of her pussy overpowering your senses..  Each slam into her pussy causes the goblin to cry out, every smash on her clit overpowering her will, and each nom on her nipples causing her to shiver.  You’ve started to feel your seed coming, and with one last thrust, you take Priscilla’s left breast into your mouth, biting deep and hard.  With a shriek, Priscilla arched her back and convulsed intensely, her pussy squeezing your cock good and tight, begging for the hot sticky load she always wanted.  It is then you feel you can no longer contain your juice.  Still biting Priscilla’s nipple, your eyes lose focus, as you feel your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] enlarging as your semen shot out into Priscilla’s greedy womb.

"*Ah!  Oh yes breed me!*"  Priscilla cried out, grasping your head closer into her breast.  "*I’m going to be a mommy!*" She starts swiveling on your dick, her pussy felt like an endless motion of contracting, and strangling more of your life creating liquid into her.  [if ((cumQ() >= 750))]Amidst your nipple suckling, you watched as Priscilla’s stomach started to slowly inflate as if she already was pregnant, and you felt a large gush of your flow squeeze itself out of Priscilla’s pussy onto your balls.[/if]Priscilla holds you onto her until the flow of semen finally stops.  You let go of Priscilla breasts-red with bite marks-dazed, yet satisfied.  You lay back on the ground, unable to move.

"*Mmmm...*" Priscilla moaned as she stood up above you, and walked towards her armor, loincloth, and weapons.  [if ((cumQ() >= 750))]"*You’re such an amazing breeder baby!  Maybe so good, I shouldn’t let you go...*"[else]"*Stay safe out there, [if (gender() != 2)]stud[else]slut[/if].  I’m going to need more of that sticky cream later.  Find me again okay?*"[/if]She gives you a devious look, the glance made you gulp and almost reach for your [weapon] ... "*Whenever you’re done being champion, me and my daughters would love a permanent home [if (gender() != 2)]stud[else]slut[/if] to keep us company. Non-stop sex for the rest of your life - don’t say no now, just think about it.*" She blows you a kiss, and walks away.  With a small smile on your face, you sleepily head back to camp for rest.

[do fx sexReward("vaginalFluids", "Dick")]

<<<SCENE>>>
---
id: "priscilla_scene.assfuck"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:369"
todo: 0
---
Priscilla huffs at your request for butt fun, but goes towards her supplies, rummages through her bag, and throws you a vial-lubricant.  "*Babies aren’t made like this you know.*"  She calls out, but the slight blush on her cheeks tells you that even so, she won’t mind the fun that will be had.

Priscilla gets on all fours, slowly swaying her body invitingly: her toned ass has a delicious jiggle to it that makes your rod stiffen so hard it hurts.  You kneel behind her, watching with an intense gaze as Priscilla spread her green cheeks and asshole open.  With the lube Priscilla gave you, you coat your first two fingers and slowly thrust your fingers inside her asshole, eliciting a sharp gasp from her.

"*Your fingers are so cold!*"  Priscilla whispers, taken in by this foreign and taboo pleasure.  You chuckle at her shaking and quivering, and with an evil thought, started lubricating the rest of your hand.  You force a third finger in, followed by a fourth, and finally your thumb.  Priscilla grit her teeth as you had your whole fist pumping in and out the rim , faster and faster until with a cry Priscilla collapses onto the ground, a puddle of her freshly squeezed pussy juice spread all over the ground.  You slip your fingers out of Priscilla’s now dilated asshole.  It just can’t quite close fully, meaning it's ready for service.

"*Wait, wait!*"  Priscilla slurred, dazed, and laying on her stomach with her gaping hole winking at you like a slut, but you take your [$ round(cockLength(cockThatFits(monster_vaginalCapacity())))] hard cock and push it in past her rim.  Her eyes widen larger than the size of dinner plates as you grab her by the waist and thrust deep and hard!  Priscilla’s mouth opens to exclaim "*G-gah!*"  As her body spasms, as you pull her onto and off your throbbing [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], using her as a living clocksleeve[if ((cockLength(cockThatFits(monster_vaginalCapacity())) > 14))]Slamming her into your meat, you took delight not only in her tightness, but at how her stomach bulged out when forced to take your cock.  [/if]A large moan escapes your lips, as your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] started to throb, painfully inside Priscilla.  You felt yourself unconsciously thrusting upwards, as your eyes rolled into the back of your head, the feeling of this goblin’s tight sweaty lube stained asshole leaving you unable to think coherently, except you needed to push farther, push deeper inside, until finally, the wave of pleasure overwhelms you.

A shrieking cry comes out from you as well as Priscilla, you feel your baby batter jettisoning out past Priscilla’s sphincter.  "*Yes Champion, yes!  Paint my shitter white!*"  Priscilla greedily shouts, eyes rolled up to the back of her head and mouth wide open and slobbering.  You grunt and moan as you hold the goblin in place, as each wave and ml of your semen left your body-you never felt so alive anywhere else, pumping cum into this goblin whore’s back door, but all good things must come to an end.  You pull your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] out of Priscilla, you shudder in pleasure, and a big grin appears on your face as [if ((cumQ() >= 750))]a pure white flow of your baby jism shamelessly torrents out of Priscilla’s gaping brown star, a hole which doesn’t look like it’s going to fully close any time soon.[else]a thin trail of your man milk leaks subtly out of Priscilla’s quivering but closing asshole.  [/if]Priscilla for her credit is still conscious, but other than the goofy look on her face, and murmurings of her asshole being pregnant, she wasn’t all there for the moment.  Utterly satisfied, you blow Priscilla a kiss, and head towards your camp.

[do fx sexReward("no", "Dick")]

<<<SCENE>>>
---
id: "priscilla_scene.mouthfuck"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:386"
todo: 0
---
Grabbing your shaft, you sit up and point a finger at Priscilla in a come beckon motion, jerking your manhood slowly.  "*Come over here and taste this sausage.*" You chuckle immaturely at your joke, but you almost yelp at how quickly Priscilla was kneeling in front of your cock, a flash of desire in her eyes, made you a bit uneasy.

Grasping your [balls] firmly, Priscilla slowly went towards the base of your shaft, and with the edge of her tongue, deftly licked and tasted you from your glans to the bottom of your member’s road, moaning in pleasure as she did so, as if just tasting your organ gave her the greatest orgasm.  She looked utterly enraptured, licking her lips as she stared at your member.  You’ve never seen anyone stare at you with such a hunger before, not even the shark girls.

[if ((cockLength(cockThatFits(monster_vaginalCapacity())) > 14))]"*So much meat...And it’s all mine!*"  [else]"*Oh, this is going to be a treat.*"  [/if]Priscilla whispered, as she grasped your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] and placed her lips to the head of your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] There was no attempt at foreplay.  Without even an ‘itadakimasu’ Priscilla had already downed half of your cock, causing you to yelp painfully as going down, her teeth awkwardly nipped your penis’ opening, though a wave of pleasure washed over you as Priscilla’s throat started to squeeze your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] like a vice, begging for your cum.

You start to moan as you look into your lovers eyes, enthralled by how several [$ round(cockLength(0))] of your meat has already disappeared into her throat.  You shudder at the feeling of your precum already leaving your shaft, and almost feel ready to release early as you can feel the tightening of Priscilla's throat, as each dollop of pre causes her to spasm with need, begging for a taste.  Priscilla looks to be in utter bliss as one of her hands wrapped around your shaft, her other hand, went towards her slicken womanhood, and her head started struggling towards your crotch, using your pre as a lubricant.  Just when you thought you were going to explode, Priscilla’s throat slackened, as she slowly pulled her self off of your cock

"*Oh I can’t believe this is all mine!  My girls will be so jealous!*"  Priscilla moaned, as her lips went towards your balls, slurping and sucking on them like they were sugary jawbreakers, as her hands jerked, squeezed and milked your shaft as much as it was truly worth.  You bit your bottom lip in anguished pleasure as a slight masochistic streak developed within you as the constant edging of your cock and [balls] made you want to honestly die in a puddle of liquid bliss.  And then, almost as if you displeased her, Priscilla released your cock and grabbed your balls, wringing them taut and squeezing them to death.  You yelp and look at her in fear, and you see the whore grin an evil, evil grin: "*Such a naughty dick must have the tastiest throat glue, right?  Don’t even hold back, Fill my throat with your gooey seed Champion!*"  Visions of the utterly insatiable, utterly greedy Tamani entered your mind as without a word Priscilla went facedown in your crotch, taking all of your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] with one gulp.

Priscilla’s tits jiggle and sway as she slams her head down to your base.  A moan escapes you as Priscilla looks into your eyes, and you felt ready to melt nut something was keeping you to hang on.  As you find yourself enthralled by Priscilla’s mouth pussy, you feel your need to cum rising.  You mutter Priscilla’s name, which only spurs her faster.  Throughout all this, Priscilla never broke eye contact, mesmerizing you with the lust in her eyes, and the warmth of her tongue.  Slowly she releases your squeezed genitals, and she reaches towards her own.  Amidst her gagging and slurping, you can hear her shlicking her pussy while she goes "*no hands*" as your head doctor, going up and down again on your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], her eyes rolling up into the back of her head in delight.

It was then that you lost control, utterly giving in to your better, this goblin elder.  "*Oh Priscilla!*" you cry out sensually, and you start thrusting up, matching her downward slams.  Priscilla started bobbing her head faster and closer on your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], frigging her pussy fast and rough as her inhuman goblin whore throat starts unconsciously milking your cock.  No longer able to hold back, you use the last of your failing strength to grasp her head to push Priscillia down to the base of your cock.  You let out a howling scream as you arched your back and started to attack Priscilla's throat with three short thrusts, before you feel your seed, jetting out through your cock.  Priscilla's eyes rolled into the back of her head as she screamed into your cock, spasming violently as her pussy sprayed her hand and the parched dirt with her sour womanly flavor and scent.

You feel Priscilla’s hands on your balls again, making them slippery with her juices as she massaged your of your batter out of your shaft in tandem with her sweet lock jaw skills.  You cry out again as you even felt a three fingers reach into your bunghole, jabbing your prostate clumsily to claim even more of your nut - it works.  You groan outward in pain, as you feel the dregs of your semen finally leave your body, to be vacuumed into Priscilla’s mouth.  You weakly watch as she chews your load as she wipes her hands off on to the ground, and did nothing, as after she swallowed, she went up to you, and placed a sloppy, wet, semen tasted kiss on your lips, giving you a taste of her meal.  You moan weakly, so exhausted, that you find you’re unable to even stay awake.

You wake up an hour later, dazed, but satisfied.  Fantasies of you and Priscilla engage your mind as you gather your things, count to make sure none of your gems are missing, and walk back to camp.[do fx sexReward("saliva", "Dick")]

<<<SCENE>>>
---
id: "priscilla_scene.not_forget"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:112"
todo: 0
---
[do flag PRISCILLA_AFFECTION += 1][do goto @camp]

<<<SCENE>>>
---
id: "priscilla_scene.startforeplay__dick_f_sub"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:212"
todo: 1
---
You tell Priscilla you’re here to fuck.  A big, wide grin grows on her face as she starts to shed out of her spider silk loincloth and bone armor, watching you intently as you strip off your [armor].  Fully nude, Priscilla’s tiny hands dart towards her breasts, kneading them slowly as you walk towards her, fondling your [$ desc('cock', 0)] at the sight of her exotic body.  Her ears perk up in excitement as she sees your [$ desc('cock', 0)], now completely hardened, reach its fully erect size of [$ round(cockLength(0))].  Priscilla starts to seductively sway her body towards you, her ample hips and round ass cheeks jiggling slightly, as her fingers thread from her breasts to her soft thighs.

[if ((player.tallness >= 60))]You kneel down and scoop Priscilla into your arms for a kiss[else]You pull Priscilla into a kiss[/if], halfway expecting her to instantly swoon, but as soon as your lips touch, you find her foreign tongue swimming in your mouth; A sour taste overcomes your senses.  You suppress a moan as her tongue glides along your own, her hands grabbing your [$ desc('cock', 0)] firmly as one of your hands grabs a firm breast, and the other, reaching towards the small of Priscilla’s back before gripping the cheeks of her soft ass.  Feeling your hands invade her skin, Priscilla breaks the kiss and leans in towards your neck, placing butterfly kisses as she traced your collarbone with her lips, fervently jerking your [$ desc('cock', 0)] upon her shaved yellow green mound, daring you to soak her blood-stained body with your fresh seed.  You squeeze Priscilla’s peach bottom even harder and attack her nipple, pinching and pulling it hard enough to elicit a sharp gasp from the goblin.  With a chuckle, Priscilla pushes away from you, breaking your hold on her thighs, and before you could even react, she shoves you onto ground quite easily.  

"*Naughty boy...*"  Priscilla purrs, placing her hands on your knees with an ardent gleam in her eye, and a slight drool slithering away from her bottom lip.  "*No more foreplay – it’s fuck time.*"  She puts up a tough front as if she’s dominating you, but even now she awaits on you to take charge – how do you want her?

<<<SCENE>>>
---
id: "priscilla_scene.startforeplay__dick_f_dom"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:220"
todo: 1
---
You tell Priscilla there’s a thick, creamy load with her name on it, and her spider silk loincloth had already been discarded onto the ground.  She didn’t even take off the rest of her armor as she sat down, spread her legs, and started fingering her pussy and squeezing her breasts.  As you walked towards her fully free from your [armor], you stroke your [$ desc('cock', 0)] to her, finding amusement as Priscilla starts rubbing her wet slit at breakneck speed as she watches your [$ desc('cock', 0)] harden, her gasps quickening and her skin blushing a bright shade of green as a bit of pre-cum oozes out of your rod.  By the time you’re fully erect she howls loudly as she arches her back, squirting her juices all over the ground.  The sour fragrance is in the air again.

You pick Priscilla up gently and doesn’t bother lifting her off the ground before you pull her in for a forceful kiss, shoving your tongue into her mouth, and it’s almost a test of wills once again.  As before, the intoxicating, seemingly drugged taste of her tongue fights and swims with yours; you literally tear Priscilla’s bone armor off of her as you grab a breast and her ass, gripping and pinching to stay in control of this "*battle.*" Priscilla’s hands roam towards your own nipples in response and twists and squeezes them with a level of strength that definitely would leave you bruised.  When you yelp, you release Priscilla, who continues her attack by pushing you to ground, quite easily once again.

"*Alright, [if (gender() != 2)]stud[else]slut[/if], no more games, I have places to go, demons to kill...*"  Priscilla starts, placing her hands on your knees with a fierce stare in her eye, and a ravenous smile on her lips.  "*...Champions to fuck, babies to make.*"  Of course, as a goblin, she has a one-track mind, but you know Priscilla - procreation is necessary, but she likes your seed in other places too - how are you going to give it to her?

<<<SCENE>>>
---
id: "priscilla_scene.startforeplay__vag_f"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:226"
todo: 2
---


<<<SCENE>>>
---
id: "priscilla_scene.startforeplay__herm_f"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:201"
todo: 1
---
You tell Priscilla you’re here to lez out.  A big, wide grin grows on her face as she starts to shed out of her spider silk loincloth and bone armor, watching you intently as you strip off your [armor].  Fully nude, Priscilla’s tiny hands dart towards her breasts, kneading them slowly as you walk towards her, fondling your [$ desc('cock', 0)] at the sight of her exotic body.  You lick your lips at the sight of the goblin, and [if ((player.tallness >= 60))]kneel down and scoop Priscilla into your arms for a kiss.  [else]pull Priscilla into a kiss.  [/if]She thrusts her sour tasting tongue into your mouth as soon as your lips touched, and one of her hands reach towards your breasts, and the other, to your pussy.  You moan as her fingers plunge into you making a sloppy sound.  You break the kiss and start kissing on Priscilla’s neck slowly, and while she paws at your tits, and finger-fuck your pussy, you grip her side with one of your hands, and with your other hand you reach towards her firm but jiggable butt, and you take your middle finger and prod her asshole, before going inside.  Her hole was springy and stretched to accommodate you, and you felt your knees shake as Priscilla cried out, sounding almost orgasmic, as wave a pleasure came over her.  her hands grabbing your [$ desc('cock', 0)] and started rubbing you as rough as you're treating her hole.

"*Yes, finger my ass!*"  Priscilla squeals as she simutanously jerks and fingerfuck you.  You find the dual attack too much and you start shooting out your spunk, spraying Priscilla on her thighs, her shaved pussy mound, her stomach, and breasts.  You ignored Priscilla's look of disappointment however, you told her cock wasn’t on the menu today after all.

"*Yeah...we're definitely focusing on vag today.*"  Priscilla muttered, as she brought a bit of your spooge to her lips, a smile appears as she moans at the taste.  [if ((cumQ() >= 750))]"*Think you can help me out [if (gender() != 2)]stud[else]slut[/if]?*"  Getting on your knees, you start lapping up your cum, trying not to swallow too much, cleaning Priscilla's body from wherever she was stained.  The taste of the minotaur and imp blood she stains herself with was sweet, tangy, yet bitter, in contrast with her oily, sour skin.  She moaned as she dined on your seed trapped in her breasts, as your tongue slurped and glided up and down her body, fighting every urge to locate all of your work between her legs.  When you were finished, you pulled Priscilla into another kiss, depositing the remaining amounts of your sticky cream that you didn't swallow as you cleaned Priscilla.  "*Thank you.*"  Priscilla said, licking her lips and savoring the taste.

[/if]Placing her hands on your now softened [$ desc('cock', 0)] as she looked up at you.  "*Now let’s get down to business.*"  Her hands move from your [$ desc('cock', 0)] to your sides.  "*I’m following your lead on this one.  How do you want me?*"

<<<SCENE>>>
---
id: "priscilla_scene.startforeplay__herm_f_no_fp"
npc: "priscilla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/PriscillaScene.as:196"
todo: 1
---
"*I thought we understood each other.*" Priscilla pouts.  "*I need daughters, I need to restore Goblins to their rightful place!  Pussy eating doesn’t help me one bit!*" She starts to walk away, but you remind her that dicks like yours are scarce these days, which causes her to stop in her tracks.  Grabbing her by the waist and turning her around you tell her that if she does a good job lezzing out, you’ll be forever grateful.  She sighs at this, but a sly grin grows on her face as you start detailing a vision of you paying your gratefulness by breeding her another 100 daughters, and she’s game.[do flag PRISCILLA_AFFECTION = 3]

<<<SCENE>>>
---
id: "werefox_scene.werefox_inner_desert_encounter"
npc: "werefox_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerefoxScene.as:18"
todo: 1
---
As you explore the sleeping land of Mareth, you begin to feel as if something was stalking you, a presence just out of your line of sight.[if (todo("player.hasDarkVision()"))]Your night-adapted eyes allow you to quickly notice a white-furred female figure skulking towards you, the shadows doing a decent job at concealing her...But not from you. She pounces at you, but you saw her coming. You easily dodge her attack, readying for battle.[else]Out of nowhere a fur-covered figure hits you from the side, bringing you down to the ground. You quickly shove it off, you manage to shove her back, and you see your assailant clearly for the first time. She appears to be a fox girl of some sort.[/if]She growls at you as she circles your position, claws and fangs out in a menacing display as she looks for an opening. This She-fox seems intent on fighting you.[do flag WEREFOX_EXTRAS = 1][do combat Werefox]

<<<SCENE>>>
---
id: "werefox_scene.werefox_outer_deep_desert_encounter"
npc: "werefox_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerefoxScene.as:26"
todo: 1
---
As you explore the sleeping land of Mareth, you begin to feel as if something was stalking you, a presence just out of your line of sight.[if (todo("player.hasDarkVision()"))]Your night-adapted eyes allow you to quickly notice a white-furred female figure skulking towards you, the shadows doing a decent job at concealing her...But not from you. She pounces at you, but you saw her coming. You easily dodge her attack, readying for battle.[else]Out of nowhere a shadowy pounce on you and it’s barely if you manage to shove her back after overcoming the surprise attack. You focus your vision on your opponent and determine it to be a fox girl of some sort.[/if]She growls at you as she circles your position, claws and fangs out in a menacing display as she looks for an opening. This She-fox seems intent on fighting you.[do flag WEREFOX_EXTRAS = 2][do combat Werefox]

<<<SCENE>>>
---
id: "werefox_scene.lost_to_werefox"
npc: "werefox_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerefoxScene.as:34"
todo: 0
---
As you hit the ground, the werefox approaches you with a vicious smile.

"*It's your lucky night, intruder. My elders aren't around at the moment, so I have you all to myself. Sweet dreams...*" She laughs and, without warning, knocks you out.

You awaken a few minutes later and assess the damage. [if ((flag.SPIRIT_STONES > 0))][do flag SPIRIT_STONES -= flag.SPIRIT_STONES]Your spirit stones pouch seems suspiciously light. Checking inside you note the she-fox took [$ flag.SPIRIT_STONES] spirit stones. Angry and poorer up you drag your sorry self back to camp.

[else][if ((player.gems > 0))][do stat gems -= player.gems]Your gems pouch seems suspiciously light. Checking inside you note the she-fox took [$ player.gems] gems. Angry and poorer up you drag your sorry self back to camp.

[else]There are marks drawn all over your face! It take about thirty minutes to completely scrub off in the nearby oasis. You could swear you heard some mirthful snickering among the trees while you were cleaning yourself off. Then you drag your sorry self back to camp.

[do stat lust += -((maxLust() * 0.2))][/if][/if][do goto @camp]

<<<SCENE>>>
---
id: "werefox_scene.won_with_werefox"
npc: "werefox_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerefoxScene.as:60"
todo: 0
---
The werefox falls to the ground, thoroughly defeated. It snarls defiantly at you, but you know this is a facade and that if you wanted to have your way with [monster him], all you need to do is push [monster him] on [monster his] back and get to work. Suddenly, she throws a runed scroll at you. As it flies towards you, it forms a small dome forms around you, trapping you inside. When the dome fades away, there is no sign of werefox.

[do goto @camp]

<<<SCENE>>>
---
id: "werefox_scene.werefox_encounter"
npc: "werefox_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerefoxScene.as:68"
todo: 0
---
"**"



[do combat Werefox]

<<<SCENE>>>
---
id: "wereshark_scene.wereshark_encounter"
npc: "wereshark_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WeresharkScene.as:21"
todo: 0
---
As you steadily row your boat through the moonlit ocean, you spot a figure looming close to the surface in the distance. Before you can assess the situation, the figure seemingly disappears deeper into the water.

With your guard raised, you slow down, preparing for anything that could happen. In moments, something erupts from beneath you, knocking you out of the boat as your vessel capsizes. The ocean's cool embrace envelops you as you plunge into the water. You're met with several rows of teeth from a creature in the water before you.

You struggle to regain your composure, trying not to give it an advantage over you. Rubbing your eyes as you resurface, you prepare for a fight against the shark-like creature!

[do flag WERESHARKS_EXTRAS = 1][do combat Wereshark]

<<<SCENE>>>
---
id: "wereshark_scene.lost_to_wereshark"
npc: "wereshark_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WeresharkScene.as:29"
todo: 35
---
[if (isRace(todo("Races.WERESHARK"), 1))][if ((player.hp <= todo("player.minHP()")))]Your injuries are mounting, your fins slowly give up support as you’re caught by the ocean. The current surrounds you as you’re unable to withstand his assault any longer. [else]Your body stiffens, heat growing in your loins. The cool water around you is like a gentle caress from a tender lover as you find yourself caught by the current. [/if]The wereshark swims up to you, teeth barred eagerly as he inspects your form on a deeper level.

[if (hasVagina())]As you’re carried by the waves, he draws closer, nostrils flaring as he bars his teeth in a deviously malicious grin. Your vision falls beneath the ocean’s surface as the shadow of his underside crawls over you, pushing you down with him. His limbs crawl over your body, the smoothness of his scales brushing against you fervently as he locks you within an eager embrace.

[if (todo("player.isNaked()"))][else]He wastes no time tearing apart your [armor] until your body is left exposed to the cool ocean. [/if]With nothing left to protect you from him, you can feel the dual erections split from him, brushing against your loins as he carries you with the current. The faint ridges of his abdominals grind against you as he shakily aligns his member with your folds, only letting the surrounding water suffice as any sense of lubrication.

[if ((vaginalCapacity() < 79))]He slowly rubs his member against your labia, testing your resistance before he finally pulls you in tighter, his erection pushing into you as you adjust to his presence.[else]He slowly rubs his member against your labia, testing your resistance only to bring himself closer to you, allowing his twin erections to push into you as you adjust to his presence.[/if] He moans softly as he begins bucking his hips, your waist held in his ravenous clutch as he bites your shoulder endearingly, lost in his infatuated state. Streams of blood flow out in your peripheral, but you don’t feel any pain, just immense pleasure while he crashes his hips against yours with each thrust.

You can almost taste the faint iron in your mouth as much as you can smell it. He brings his face up to yours, pupils dilated as he pants softly before rushing in for an abrupt kiss, his tongue lapping up your face, his warmth contrasting the cool ocean on your cheek. His intensity grows in voracity, thrusts losing any semblance of care, only a desperate need to get off as he bucks into you with almost complete abandon, shoving in every inch he can into you with each pump. You wrap your legs around him in desperation, holding onto him is your only option. It’s as if he’s in a futile attempt to take your breath away from you as his messy kiss practically inhales your face.

You tense tighter around him as he continues to fill you, pushing his length deeper into you with each thrust. You can feel yourself getting closer to the edge as you clamp down on him eagerly, returning the kiss with what remnants of strength you have as you sink into his grasp before you reach your climax.

Spurned by your grasp on him, you can feel his thrusts grow even more desperate as he bucks into you harder. His presence within you twitches and throbs repeatedly as he shoves every last inch he can force into you until he cums. With a heavy grunt as he presses his pecs against you, he pulls out of the kiss to bite your lip softly. You can feel the warmth of his load within you, filling you with more than you expected he could offer until he finally slips out, the cum slowly spilling out to mingle with the ocean.

Spent, he slowly loosens his grasp on you, allowing you to drift with the ocean’s current beneath the surface. He gives you a final, affectionate lick across the face before he darts off, leaving you alone with the fading memories of him.

[else]As you’re carried by the waves, he draws closer, nostrils flaring as he bars his teeth in a deviously malicious grin. Your vision falls beneath the ocean’s surface as the shadow of his underside crawls over you, pushing you down with him. His limbs crawl over your body, the smoothness of his scales brushing against you fervently as he locks you within an eager embrace.

[if (todo("player.isNaked()"))][else]He wastes no time tearing apart your [armor] until your body is left exposed to the cool ocean. [/if]With nothing left to protect you from him, you can feel the dual erections split from him, brushing against your backside as he carries you with the current. The faint ridges of his abdominals grind against you as he shakily aligns his member with your ass, only letting the surrounding water suffice as any sense of lubrication.

[if ((analCapacity() < 56))]He urgently rubs his growing erections against your ass, prodding for entry and testing your limits teasingly. He seems slightly frustrated with you as he brushes against you more, pressing his pecs against you as his grasp on you tightens. Finally, he brings himself to insert a single erection into you.[else]He urgently rubs his growing erections against your ass, prodding for entry and testing your limits teasingly. He seems slightly frustrated with you as he brushes against you more, pressing his pecs against you as his grasp on you tightens. Finally, he lines himself up as he thrusts both of his dicks into your hole.[/if]He lifts himself up to gaze mockingly into your weary eyes with his familiar grin before he lowers his face to your throat, sinking his teeth in to draw blood. In your slightly dazed state, there’s not as much pain as you’d expect, yet in your peripherals, you can still see the streams of blood spilling out into the open water. You can nearly taste the iron as much as you can smell the blood. His intensity grows as he bucks into you with greater vigor, spurned on by your scent as he fills your ass more and more with each thrust. His claws dig into your hips as he brings you tighter into the embrace, pressing you against his body further.

His thrusts are starting to tremble as you can feel his presence inside you twitching and throbbing intensely. Unable to take it any longer, he bites into you again, clutching you tightly as he offers you one final thrust, pushing himself as deep as he possibly can into you. You clench your ass tightly around him as you can feel your orgasm wash over you as well.[if (hasCock())] Your [cock] twitches and throbs as you cum, unloading everything you have to offer onto his chest.[if ((cumQ() > 1999))] The water around you is starting to turn white just as the ocean relents to your virility.[/if][/if]

Spent, he slowly loosens his grasp on you, allowing you to drift with the ocean’s current beneath the surface. He doesn’t bother with anything else before he darts off, leaving you alone with the fading memories of him.

[/if][else][if ((player.hp <= todo("player.minHP()")))]Your injuries are mounting, your cuts growing too deep as the saltwater pours into your wounds. You're caught by the current around you, unable to withstand his assault any longer. [else]Your body stiffens, heat growing in your loins. The cool water around you is like a gentle caress from a tender lover as you find yourself caught by the current. [/if]The wereshark swims up to you, teeth barred eagerly as he inspects your form on a deeper level.

As you're carried by the waves, you see a twinge of disappointment in his eyes, but his grin betrays nothing aside from ferocity. With a lurch forward, his teeth sink into your shoulder, clamping down, but not enough to make you bleed... any more than you already are. His hands wrap tightly around you, pulling you deeper into his embrace, locking your limbs into place. Your strength is lost, you can't fight back even if you wanted to against his advances.

His body is smooth [if (flag.SILLY_MODE_ENABLE_FLAG)]only smooth, not even the slightest hint of roughness. The way a shark should be, smooth in every which way. You're almost slipping because of how smooth he is![else]but as you rub against him in the other direction, you feel the coarseness of his denticles, much like sandpaper, it's a strange feeling.[/if] The faint ridges of his abdominals compliment his body as he gropes you tighter, rubbing you against his abs. His toned arms wrap tighter around you, pulling you deeper into the water. You try to take a deep breath before the plunge before you find yourself submerged in his grasp as his legs lock around your waist.

He pulls back from your shoulder as his eyes graze your face until his razor-like grin seems to fade for the first time. Mercifully, he takes you back to the surface to hold you from drowning, but he hardly loosens his grip upon you. You can feel his hips sway beneath you as his tails propel himself against the surface, keeping you just above the ocean’s grace as he holds you locked in his limbs.

[if (hasVagina())]You feel something stir beneath you as his erections rub against your loins, prodding against your labia. He grins lewdly before leaning forward to bite your other shoulder, marking you as his whilst he aligns his growing erection to your nether lips, prodding for entry as he braces himself against you again. Your body is pulled tighter against him as he manages to slip into your walls, his free erection rubbing against your underside as he grinds against you, bucking fervently into you, bubbles forming from his head just below the water as he growls lightly.

Relenting, you shrink into his embrace, holding back onto him for support as you allow him to have his way with you. His thrusts are ragged, he’s practically pulling you in for each thrust against him. Your mind begins to spin as he constantly bobs up and down beneath the water. You’re left trying to gasp for air between his thrusts as you sink just below the ocean surface before rising again. You try to keep from asphyxiating as you clench against him desperately, holding onto him for dear life as he’s completely unaware of your struggle, only bothering to claim you for himself.

His erection is pulsating within you as he picks up the tempo eagerly to catch his release. Unable to take it any longer, your thoughts swimming in the lack of air, you clench down fervently.[if (hasCock())] Your erection thrums as it grinds against his abs before you cum, shooting several ropes of your seed into the open water.[/if] With a soft cry, you clamp down on his member as your orgasm rocks through you, coating him in your girlcum to further lubricate him. He heaves a low growl as his chest heaves, brushing up against you as he cums while you take in wave after wave of his warm seed, contrasting the cool ocean.

[else]You feel something stir along your underside as his erections rub against your ass, prodding against your hole. He grins lewdly before leaning forward to bite your other shoulder, marking you as his whilst he aligns his growing erection to your ass, prodding for entry as he braces himself against you again. Your body is pulled tighter against him as he manages to slip past your sphincter, his free erection rubbing against your underside as he grinds against you, bucking fervently into you, bubbles forming from his head just below the water as he growls lightly.

You brush up against him, giving him easier access to your hole whilst trying to keep your head above the water.[if (hasCock())] Your [cock] grinds against his abs, the ridges of his abdominals are almost pleasurable within the water as your erection stirs against his smooth yet coarse, cool body.[/if] He clenches tighter against you as he thrusts deeper into your ass, grinding against your body eagerly.

You relent, allowing him to have his way with you as you try to keep your head above the surface. He seems to lose interest in you, lost in his pleasure as he slowly sinks with you tightly wound in his embrace. Every thrust has him sink, taking you below the ocean’s surface before he brings you above again. You struggle and gasp for air, holding onto him for dear life as he remains unaware of your struggle, only bothered about claiming you for himself.

His erection is pulsating within you as he picks up the tempo eagerly to catch his release. Unable to take it any longer, your thoughts swimming in the lack of air, you clench down fervently.[if (hasCock())] With a heavy moan, your erection thrums as it grinds against his abs before you cum, shooting several ropes of your seed into the open water.[/if] You clench your ass tighter on his member as the height of your orgasm rocks through you. He heaves a low growl as his chest heaves, brushing up against you as he cums, forcing you to take in wave after wave of his warm seed, contrasting the cool ocean.

[/if][if (!(todo("player.blockingBodyTransformations()")))]You feel your body being overcome by a strange sensation as the bite wound in your shoulder begins to heat up… at first tingling then with a pleasurable sensation. You sink into the water bathing in moonlight as your face and nose take on triangular features, your mouth filling in with rows of sharp teeths as strands of silvers run across your[if ((player.hairType == todo("Hair.NORMAL")))][else] now very[/if] human hairs. Your skin begins to feel strange as [if (todo("player.hasCoat()"))]your [if (todo("player.isFurCovered()"))]fur[/if][if (todo("player.isChitinCovered()"))]chitin[/if][if (todo("player.isScaleCovered()"))]scales(end of cut)[/if]falls out replaced with[else]you grow a full coat of[/if] shark scales with a lighter underbelly and a rough side. Your arms bone structures change as your hands gain webbed fingers and your forearms extend themselves into a pair of large blade-like fins. [if (hasCock())]Your [if ((todo("player.normalCocks()") == 0))]now fully human [/if]cock fattens and grows in size and length[if ((balls() <= 2))], a sloshing quartet of gonads forming beneath your twitching shaft[else], a second pair of orbs falling into your ballsack and sloshing with fresh cum[/if] as you harden to full mast shooting your semen into the moonlit water. [/if][if (hasVagina())]Your vaginal lips begins to quiver uncontrollably opening and closing like a fish mouth as your walls tingle with pleasure covering with feelers like those of sharks that causes you to almost lose your mind. [/if]You roar to the moon, your mouthful of shark tooth glistening in the silvery light into a powerful almighty orgasm, your legs finally merging together into a powerful shark tail, your transformation into a fearsome wereshark complete!

[if ((hasCock() && (todo("player.normalCocks()") < 1)))][if ((-(1) != -(1)))][do fx thickenCock(-(1), 2)][/if][/if][if (perk.Vulpesthropy)][do fx createPerk("VulpesthropyDormant", 0, 0, 0, 0)][do fx removePerk("Vulpesthropy")][/if][if (perk.Lycanthropy)][do fx createPerk("LycanthropyDormant", 0, 0, 0, 0)][do fx removePerk("Lycanthropy")][/if][if (!(perk.Selachimorphanthropy))][do fx createPerk("Selachimorphanthropy", ((((0 + 10) + 20) + 30) + 40), 0, 0, 0)][/if][if (perk.SelachimorphanthropyDormant)][do fx removePerk("SelachimorphanthropyDormant")][/if][if (perk.Selachimorphanthropy)][if (!(status.HumanForm))][do fx createStatusEffect("HumanForm", 1, 0, 0, 0)][/if][/if][do fx trainStat("str", 5, 100)][do fx trainStat("tou", 5, 100)][do fx trainStat("spe", 5, 100)][do fx trainStat("lib", 5, 100)][do stat cor += 20][/if]Spent, he slowly loosens his grasp on you, allowing you to float back to the surface. Not without giving you a final, mocking lick across your face, he swims away, leaving you to float back to shore.

[/if][do goto @camp]

<<<SCENE>>>
---
id: "wereshark_scene.tf_into_wereshark"
npc: "wereshark_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WeresharkScene.as:92"
todo: 29
---
You feel your body being overcome by a strange sensation as the bite wound in your shoulder begins to heat up… at first tingling then with a pleasurable sensation. You sink into the water bathing in moonlight as your face and nose take on triangular features, your mouth filling in with rows of sharp teeths as strands of silvers run across your[if ((player.hairType == todo("Hair.NORMAL")))][else] now very[/if] human hairs. Your skin begins to feel strange as [if (todo("player.hasCoat()"))]your [if (todo("player.isFurCovered()"))]fur[/if][if (todo("player.isChitinCovered()"))]chitin[/if][if (todo("player.isScaleCovered()"))]scales(end of cut)[/if]falls out replaced with[else]you grow a full coat of[/if] shark scales with a lighter underbelly and a rough side. Your arms bone structures change as your hands gain webbed fingers and your forearms extend themselves into a pair of large blade-like fins. [if (hasCock())]Your [if ((todo("player.normalCocks()") == 0))]now fully human [/if]cock fattens and grows in size and length[if ((balls() <= 2))], a sloshing quartet of gonads forming beneath your twitching shaft[else], a second pair of orbs falling into your ballsack and sloshing with fresh cum[/if] as you harden to full mast shooting your semen into the moonlit water. [/if][if (hasVagina())]Your vaginal lips begins to quiver uncontrollably opening and closing like a fish mouth as your walls tingle with pleasure covering with feelers like those of sharks that causes you to almost lose your mind. [/if]You roar to the moon, your mouthful of shark tooth glistening in the silvery light into a powerful almighty orgasm, your legs finally merging together into a powerful shark tail, your transformation into a fearsome wereshark complete!

[if ((hasCock() && (todo("player.normalCocks()") < 1)))][if ((-(1) != -(1)))][do fx thickenCock(-(1), 2)][/if][/if][if (perk.Vulpesthropy)][do fx createPerk("VulpesthropyDormant", 0, 0, 0, 0)][do fx removePerk("Vulpesthropy")][/if][if (perk.Lycanthropy)][do fx createPerk("LycanthropyDormant", 0, 0, 0, 0)][do fx removePerk("Lycanthropy")][/if][if (!(perk.Selachimorphanthropy))][do fx createPerk("Selachimorphanthropy", ((((0 + 10) + 20) + 30) + 40), 0, 0, 0)][/if][if (perk.SelachimorphanthropyDormant)][do fx removePerk("SelachimorphanthropyDormant")][/if][if (perk.Selachimorphanthropy)][if (!(status.HumanForm))][do fx createStatusEffect("HumanForm", 1, 0, 0, 0)][/if][/if][do fx trainStat("str", 5, 100)][do fx trainStat("tou", 5, 100)][do fx trainStat("spe", 5, 100)][do fx trainStat("lib", 5, 100)][do stat cor += 20]

<<<SCENE>>>
---
id: "wereshark_scene.won_with_wereshark"
npc: "wereshark_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WeresharkScene.as:164"
todo: 0
---
Seeing [if (fn("wereshark_scene.wsG"))]his[else]her[/if] impending defeat your opponent smacks your face momentarily dazing you with [if (fn("wereshark_scene.wsG"))]his[else]her[/if] tail and suddenly makes a turn to swim away at high speed vanishing into the dark water before you can regain your composure. Guess you won’t be dining on that fish tonight. Somewhat frustrated you grab the loot your opponent left behind in [if (fn("wereshark_scene.wsG"))]his[else]her[/if] quick retreat.

[do goto @camp]

<<<SCENE>>>
---
id: "werespider_scene.werespider_encounter"
npc: "werespider_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerespiderScene.as:15"
todo: 0
---
"**"



[do combat Werespider]

<<<SCENE>>>
---
id: "werespider_scene.tf_into_were_spider"
npc: "werespider_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerespiderScene.as:22"
todo: 0
---


<<<SCENE>>>
---
id: "werewolf_female_scene.intro_werewolf_female"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:20"
todo: 1
---
As you explore the sleeping land of Mareth, you begin to feel as if something was stalking you, a presence just out of your line of sight.[if (todo("player.hasDarkVision()"))]Your night-adapted eyes allow you to quickly notice a silver-furred female figure skulking towards you, the shadows doing a decent job at concealing her...But not from you. She pounces at you, but you saw her coming. You easily dodge her attack, readying for battle.[else]Out of nowhere a fur-covered figure hits you from the side, bringing you down to the ground. You quickly shove it off, you manage to shove her back, and you see your assailant clearly for the first time. She appears to be a wolf girl of some sort.[/if]She growls at you as she circles your position, claws and fangs out in a menacing display as she looks for an opening. This She-wolf seems intent on fighting you.[do combat WerewolfFemale]

<<<SCENE>>>
---
id: "werewolf_female_scene.intro_werewolf_huntress"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:30"
todo: 1
---
As you explore the sleeping land of Mareth, you begin to feel as if something was stalking you, a presence just out of your line of sight.[if (todo("player.hasDarkVision()"))]Your night-adapted eyes allow you to quickly notice a silver-furred female figure skulking towards you, the shadows doing a decent job at concealing her...But not from you. She pounces at you, but you saw her coming. You easily dodge her attack, readying for battle.[else]Out of nowhere a shadowy pounce on you and it’s barely if you manage to shove her back after overcoming the surprise attack. You focus your vision on your opponent and determine it to be a wolf girl of some sort.[/if]She growls at you as she circles your position, claws and fangs out in a menacing display as she looks for an opening. This She-wolf seems intent on fighting you.[do combat WerewolfHuntress]

<<<SCENE>>>
---
id: "werewolf_female_scene.lost_to_werewolf"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:40"
todo: 0
---
As you hit the ground, the werewolf approaches you with a vicious smile.

"*It's your lucky night intruder. My alpha happens to be too lazy to leave the den and claim his prizes himself. He might want to claim another bitch like you...*" She scowls, shaking her head. "*But I have no need of a new bitch begging and competing with me for my man's dick. He's MINE.*"

Relieved, you begin to relax. You begin to get off your back, but she growls, pinning your chest down with one foot. You freeze, instinctively, and she nods, firmly stepping over your chest, positioning her wolf-like cunt above your face.

"*Who said I was done with you slut? You want your freedom? Well, my man isn't here. You get to service me instead, bitch.*" She slams her cunt down onto your mouth, growling slightly."* Get to it...Oh. And don't get any ideas. Bite anything, slack off...If you do ANYthing other than give me a proper tonguing, I'll rip your fucking arms off.*"

Knowing the crazies on Mareth, she's serious! You don't second guess her, extending your [tongue] and diving into her needy pussy like your life depends on it. She almost asphyxiates you three times through the process, threatening you every time you relent, but your efforts are eventually rewarded as the werewolf cum into your dazed face. You barely register her lifting up and taking distance as she leaves a last warning.

"*By the way, loser... If my lazy Alpha somehow ever manages to acquire you, I've already marked your face as my sub. Don't you ever get the crazy idea that you could get ahead of me. I'll use your subby face as my toilet as many times as it takes until I get that through your skull if I have to.*"

You barely register her departure as you slowly lift up and drag your sorry self back to camp.

[do goto @camp]

<<<SCENE>>>
---
id: "werewolf_female_scene.won_with_werewolf"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dominate", "goto": "werewolf_female_scene.dom_with_cock", "if": "(hasCock())"}, {"label": "Femdom", "goto": "werewolf_female_scene.fem_dom", "if": "(hasVagina())"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:55"
todo: 0
---
The werewolf falls back to the ground thoroughly defeated. It keeps snarling defiantly at you but you know this is a facade and that if you wanted to have your way with [monster him] all you need to do would be to push [monster him] on [monster his] back and get to work. Do you rape [monster him]?

<<<SCENE>>>
---
id: "werewolf_female_scene.rape_menu"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dominate", "goto": "werewolf_female_scene.dom_with_cock", "if": "(hasCock())"}, {"label": "Femdom", "goto": "werewolf_female_scene.fem_dom", "if": "(hasVagina())"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:64"
todo: 0
---


<<<SCENE>>>
---
id: "werewolf_female_scene.dom_with_cock"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:74"
todo: 22
---
You pin the werewolf to the ground as your erect shaft drools in anticipation.

"*Ugh, I won't yield!*"

Yeah yeah, we’ll see about that. You're way too horny to stop now. You will use [monster him] however you want, and that starts with satisfying your desires.

You're going to start by getting a taste of that doggy hole right now. The werewolf begins to protest as you grab [monster his] hips forcing [monster him] on all fours. You move behind [monster him] and shove your [$ desc('cock', biggestCockIndex())] right into [monster his] welcoming ass[if (hasKnot())], your knot expanding, trapping your shaft inside them[/if].

"*Ugh…Get that thing out… I won't be..!!!*"

You're just beginning however, and start to pound the cub in earnest. You're going to teach [monster his] hole who owns it. The cub pants, drool falling on the dirt as you fuck [monster him], your crotch slapping against [monster his] well shaped backside with each thrust. [monster His] ass is constricting you like a vice. Before long [monster his] tail starts wagging from side to side as you fuck [monster him] for several minutes establishing your dominion over [monster his] body.

Finally you reach your climax howling in tandem with [monster him] as you fill [monster his] hole with your hot seed.

You keep painting [monster his] ass several times under the moonlight, once in a while switching to [monster his] mouth[if (hasKnot())] or [monster his] cunt[/if], using and abusing all of [monster his] holes until dawn finally breaks, your cock still dripping cum on your defeated foe’s face. You took your sweet time to mark [monster him] over and over again as your playtoy.[if (((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")) && (todo("LunaFollower.WerewolfPackMember") < (5 * perkv('AlphaHowlIM', 1)))))][if (((roll("werewolf_female_scene.dom_with_cock#8:0", 100) >= 80) || (flag.WEREWOLF_PACK_PITY_SYSTEM > 3)))]The exhausted werewolf, now a broken mess, is merely able to pitifully wag [monster his] tail. Knowing theres still space for loyal bitches in your pack you order [monster him] to stand up and follow you back to your camp. Unable to refuse the compulsion of their new alpha, your newest pack member complies with the order, joining your team permanently. Luna will also takes care to establish a proper hierarchy so that the pup stays beneath her in rank. How she does this is up to her but you know your toy is going to be used for a little longer.

[if ((flag.WEREWOLF_PACK_PITY_SYSTEM > 3))][do flag WEREWOLF_PACK_PITY_SYSTEM = 0][/if][else][do flag WEREWOLF_PACK_PITY_SYSTEM += 1][/if][else]Perhaps as a last display of [monster his] fast breaking pride the defeated werewolf runs away[if ((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")))], preferring escape over subservience. Well it looks like you didn't get that one, maybe next time.

[/if].

[/if]Thoroughly satisfied by this nightly encounter you head back to camp.[if ((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")))] Your werewolf pack is currently [$ todo("LunaFollower.WerewolfPackMember")] member strong.[/if]

[do goto @camp]

<<<SCENE>>>
---
id: "werewolf_female_scene.fem_dom"
npc: "werewolf_female_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/WerewolfFemaleScene.as:119"
todo: 23
---
You sure are making this pup your toy tonight, you're the bigger female here and as such you deserve proper tribute! You begin by brutally shoving [monster him] down on the ground to assert your dominance and make your positions clear. Now that [monster he]'s on [monster his] back you sit on [monster his] face and yip your first order..

"*Lick me clean*[if (hasCock())]* and get to pumping my tool*[/if]!"

The cub, overwhelmed, doesn’t protest and swiftly gets to it making you growl in satisfaction as [monster his] dog tongue slithers in[if (hasCock())] and [monster his] paws jerks your [$ desc('cock', biggestCockIndex())][/if]. Your toy will have to get off on the satisfaction of you cumming, something which seems to be possible for [monster him]. The both of you are panting in desire like beasts growling between gasps of pleasure.Finally you cum, marking [monster his] thirsty mouth with your girl juices[if (hasCock())] as your [$ desc('cock', biggestCockIndex())] unloads, covering [monster his] chest up to [monster his] belly in semen[/if][if (isRace(todo("Races.WEREWOLF"), 1))] while you howl to the moon, savoring your mind blowing orgasm[/if].

That said, you are far from done. The moment you recover, you resume using [monster him] several times until dawn finally breaks.

[if (((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")) && (todo("LunaFollower.WerewolfPackMember") < (5 * perkv('AlphaHowlIM', 1)))))][if (((roll("werewolf_female_scene.fem_dom#9:0", 100) >= 80) || (flag.WEREWOLF_PACK_PITY_SYSTEM > 3)))]The exhausted werewolf, now a broken mess, is merely able to pitifully wag [monster his] tail. Knowing theres still space for loyal bitches in your pack you order [monster him] to stand up and follow you back to your camp. Unable to refuse the compulsion of their new alpha, your newest pack member complies with the order, joining your team permanently. Luna will also takes care to establish a proper hierarchy so that the pup stays beneath her in rank. How she does this is up to her but you know your toy is going to be used for a little longer.

[if ((flag.WEREWOLF_PACK_PITY_SYSTEM > 3))][do flag WEREWOLF_PACK_PITY_SYSTEM = 0][/if][else][do flag WEREWOLF_PACK_PITY_SYSTEM += 1][/if][else]Perhaps as a last display of [monster his] fast breaking pride the defeated werewolf runs away[if ((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")))], preferring escape over subservience. Well it looks like you didn't get that one, maybe next time.

[/if].

[/if]Thoroughly satisfied by this nightly encounter you head back to camp.[if ((todo("player.isAnyRaceCached(Races.WEREWOLF, Races.WOLF, Races.CER") && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")))] Your pack is currently [$ todo("LunaFollower.WerewolfPackMember")] member strong.[/if]

[do goto @camp]
