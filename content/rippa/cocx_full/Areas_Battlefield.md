<<<PACK>>>
<<<SCENE>>>
---
id: "battlefield_enemies_scenes.encounter_vengeful_apparitions"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:17"
todo: 0
---
You wander through the battlefield and into an ancient encampment of some sort, broken timbers and rusted weapons littering the ground. You feel a vague, crawling sensation making its way up your spine, and the air around you grows cold.

"*Life…Begone…*" You hear a hissing sound from below the ground, and you jump back as a violet spectre launches up from the ground, elongated claws slashing through where your groin had been. You ready your [weapon], tensing up, but you quickly notice another rise up beside the first.

"*Leave…*" The second spirit hisses, as several more rise. You back up, but they glide towards you, glowing eyes crackling with power.

"*Kill…*" More are rising, surrounding you. It seems these vengeful spirits won’t let you leave without a fight.[do combat VengefulApparitions]

<<<SCENE>>>
---
id: "battlefield_enemies_scenes.defeat_vengeful_apparitions"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:28"
todo: 0
---
Finaly it's over. With the last of apparitions defeated you can catch your breath. But your victory seems to looks empty as they all starts to disperse nearly the same way they appeared before. Only thing that was left behind is a bottle with some green-tinded substance.[do fx takeItem("ECTOPLS")]

<<<SCENE>>>
---
id: "battlefield_enemies_scenes.lose_to_a_vengeful_apparitions"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:35"
todo: 3
---
You fall to your knees out of steam to keep fighting your adversaries. Without delay they all pounce at you starting to ripping pieces of you. Suprisingly it's not your flesh but something more etheral but before you can think more on this you loose consciousness...[do stat fatigue = todo("player.maxOverFatigue()")][do goto @camp]

<<<SCENE>>>
---
id: "battlefield_enemies_scenes.encounter_zombies"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:48"
todo: 0
---
As you explore the battlefield you hear what sounds like pleading moans. Confused, you head toward the sound and find what appears to be several beautiful naked human men and women with pale blue skin. They slowly turn toward you revealing a strange paper tag stuck to their foreheads.

[if ((flag.CURSE_OF_THE_JIANGSHI > 3))]You recognize these creatures...You used to be one of them, after all. But they've noticed you now.[else]At first you ask one of them if it needs help, but the way it's salivating...You look into their eyes, and know they're not going to listen. You ready your [weapon][/if]

With a dim-witted moan, their eyes shining with a disturbing hunger, they slowly begin to hop toward you. They hold their hands out as if to embrace you, glowing purple nails shimmering with an odd, sinister light.[do combat Zombies]

<<<SCENE>>>
---
id: "battlefield_enemies_scenes.defeat_zombies"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:58"
todo: 0
---
The last of the undead creatures fall, unable to stand. Looking back, you see a variety of bodies...That still move faintly. You haven't killed them, they're just down for now. You decide to grab what loot you can and get out before they get back up[do fx takeItem("L_DRAFT")]

<<<SCENE>>>
---
id: "battlefield_enemies_scenes.lose_to_zombies"
npc: "battlefield_enemies_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/BattlefieldEnemiesScenes.as:64"
todo: 4
---
You try to crawl away but, despite its innate slowness, the zombie moves at about the same speed you do. Inevitably, the thing grabs your leg and reels you back so it can have its way with you. With a dim-witted moan, the zombie shoves your defeated form to the ground and begins to pull your gear out of the way. Before you know it [if ((roll("battlefield_enemies_scenes.lose_to_zombies#0:0", 2) == 0))]s[/if]he's aggressively [if (hasVagina())][if (hasCock())]grabbing and sucking your cock[/if]lapping at your exposed slit[else]forcing you into a kiss[/if].

Try as you might, the thing is unbelievably strong and you just can't manage to push it off, something your unrequited growing pleasure only makes harder. As the undead quite literally forces you toward your impending orgasm, you feel your life energy being sucked out by the ravenous dead, leaving you increasingly drained, which only drives you closer to orgasm as your will and ability to resist dies out[if ((hasCock() || hasVagina()))]. You spasm helplessly as you cum into the mouth of the zombie, your energy being forcefully extracted along the way. Too weak to go on you pass out as the zombie mouth and ravenous tongue unplug from your [if ((gender() == 3))][cock] and [vagina][else][if ((gender() == 2))][vagina][else][cock][/if][/if][/if].

You wake up several hours later, feeling empty and weak. Whatever the thing took from you, it left you worse for the wear.

[do fx addCurse("tou", 40, 1)][do stat HP = (todo("player.minHP()") + 1)][do stat fatigue = todo("player.maxOverFatigue()")][do goto @camp]

<<<SCENE>>>
---
id: "dilapidated_shrine.firstvisitshrineintro"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "West", "goto": "dilapidated_shrine.west_section"}, {"label": "South", "goto": "dilapidated_shrine.south_section"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:19"
todo: 0
---
[do flag DILAPIDATED_SHRINE_UNLOCKED = 2]As you explore the battlefield, you notice a gravel path, curiously well-maintained, unlike everything else in this crater-ridden wasteland. You decide to follow the path, and it leads to a decently sized green space. In the middle of this surprisingly calm place, a large square building stands. At first glance, it's a majestic old wooden structure, radiating old grandeur and spirituality. You cautiously approach, the sparse trees and ancient building still calming compared to the wasteland around it. 

How could such a thing survive in such a war-torn place?

 You push open the chipped, charred wooden door as quietly as you can, but the soft scraping of the wood on the stone floor seems to carry throughout the place. The vermillion hued gates are remarkably built, damage unable to hide the craftsmanship. As you step in, you notice two statues of strange beings, on either side of you. They seem to be half-lion and half-dog, a creature the likes of which you've never seen. You marvel at their almost life-like features. One stands with its jaw agape, the other with its lips sealed.

Deeper into the shrine is a large plaza with statues located on each of your cardinal directions. Between the statues, the stones of the floor are carved, inlaid with ceramic, each tile depicting two or more of the statues, locked in combat or ordering smaller, less defined stick figures into battle. 

A voice echoes through the sanctum, breaking your thoughts, "*What brings you here, young one?*" Its voice is slightly raspy, clearly aged.[if (flag.SILLY_MODE_ENABLE_FLAG)] That or they seriously need to stop smoking.[/if]

You turn to face an odd person. They stand a little less than six feet tall, slumped over slightly and leaning on an old, worn broom. You can't make out anything beyond their height. The monk shows no skin, everything is completely sealed within dark layers of fabric.

You stare for a moment, taken aback, and the old monk waves you off with one hand. "*Oh, Don't mind me, traveller. I'm merely cleaning up here and there. I can't let the shrine of the four gods grow dusty, can I?*" They shuffle their feet, sending a small bit of Dust up from the floor.

You blink and when you open your eyes, they've vanished. An apparition? Illusion? You ready yourself for combat, backing away. Perhaps it's best to leave for now. 

**You have discovered Dilapidated Shrine. You can visit it from Places menu.**

<<<SCENE>>>
---
id: "dilapidated_shrine.repeatvisitshrineintro"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "West", "goto": "dilapidated_shrine.west_section"}, {"label": "South", "goto": "dilapidated_shrine.south_section"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:33"
todo: 0
---
You decide to make a trip to the shrine. Entering the sacred grounds, you walk through the vermillion gates, passing the guardian statues.

[if (fn("dilapidated_shrine.shinshoku"))]As you reach the yard, you hear a voice again, "*Oh, is that you again? I apologize for the dust...This place isn't the easiest to care for.*" As you notice them, the old person that greeted you returns to sweeping the shrine like you aren't even here.

[/if]Upon reaching the main plaza, you see four major sections located on each cardinal direction. There are three smaller rooms located between the major wings.

You consider where to go or what you should do.

<<<SCENE>>>
---
id: "dilapidated_shrine.shrinemainmenu"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "West", "goto": "dilapidated_shrine.west_section"}, {"label": "South", "goto": "dilapidated_shrine.south_section"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:41"
todo: 0
---
You're at the open plaza, large statues situated at each cardinal direction watch over you. Behind each statue are several small buildings decorated with braded ropes, strips of paper and smaller lion-dog statues at the sides.At the opposide side of the entrace is a path leading to small building with several manuscripts stored.At your left is a set of stairs that seem to lead into an underground chamber.At your right, you can see a small garden area.You consider what you should do or where to go.

<<<SCENE>>>
---
id: "dilapidated_shrine.mainmenu"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "West", "goto": "dilapidated_shrine.west_section"}, {"label": "South", "goto": "dilapidated_shrine.south_section"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:50"
todo: 0
---


<<<SCENE>>>
---
id: "dilapidated_shrine.west_section"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "Offering", "goto": "dilapidated_shrine.west_section_offering", "if": "(item.CHILLYP)"}, {"label": "Back", "goto": "dilapidated_shrine.shrinemainmenu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:82"
todo: 0
---
Westward within the building, you see a statue in an open clearing. The towering figure portrays a hideously mesmerizing creature frozen in an aggressive pose, eyes dark and lips curled into a frown. Each limb comes from a different animal you have seen in this realm, yet all together seems to create a harmonious whole despite the statues' chaotic nature.

Each arm extends into sharp points, much like a blade. Its left arm resembles what appears to be a mantis scythe, while the right arm is a kamaitachi blade. The statue brandishes each arm, ready to strike. You get a vague sense of impatience from the statue, like a sparring instructor waiting for a pupil to make the first move.

Its eyes seem oddly human-like, except for the pupils, which are x shaped.

At the base of the statue lies a metallic plaque. Given the rust coating it, the text is hard to decipher. You can only make out, 'E.e.ie.'.

Below the plaque lies two ornate wooden bowls, presumably used to put offerings in a time when this was a place people actively visited.

A soft voice rings not far from behind you, "*Sometimes all you need is a small token of goodwill. Chilly peppers were his favorite, in bunches of three...*"

You turn around, expecting to see the old monk you've seen before. As you peer about, nobody is around. Are you hearing voices or was he truly here?

<<<SCENE>>>
---
id: "dilapidated_shrine.west_section_offering"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: []
next: "dilapidated_shrine.west_section"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:100"
todo: 1
---
[do fx destroyItems("CHILLYP", 3)]You place the peppers in one of the bowls, and wait for a bit. You hear a rasping sound, like steel on stone, and you turn to face the noise. When you turn back, the peppers are gone, [if ((flag.E_ICHOR_PITY_SYSTEM > 9))][do flag E_ICHOR_PITY_SYSTEM = 0]and in the other bowl sits a small, glowing syringe.[do fx takeItem("E_ICHOR")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:0", 10) == 1))][do flag E_ICHOR_PITY_SYSTEM = 0]and in the other bowl sits a small, glowing syringe.[do fx takeItem("E_ICHOR")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:1", 10) == 2))][do flag E_ICHOR_PITY_SYSTEM += 1]and a single Desert Berry rests in the other bowl.[do fx takeItem("DESERTB")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:2", 10) == 3))][do flag E_ICHOR_PITY_SYSTEM += 1]and a single Wolf Pepper rests in the other bowl.[do fx takeItem("WOLF_PP")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:3", 10) == 4))][do flag E_ICHOR_PITY_SYSTEM += 1]replaced by a bottle of Nocello sitting in front of the statue.[do fx takeItem("NOCELIQ")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:4", 10) == 5))][do flag E_ICHOR_PITY_SYSTEM += 1]and a single Storm Seed rests in the other bowl.[do fx takeItem("SRMSEED")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:5", 10) == 7))][do flag E_ICHOR_PITY_SYSTEM += 1]replaced by a familiar looking bottle of Enigmanium.[do fx takeItem("ENIGMANIUM")][do goto dilapidated_shrine.west_section][else][if ((roll("dilapidated_shrine.west_section_offering#0:6", 10) == 9))][do flag E_ICHOR_PITY_SYSTEM += 1]instead, a bottle of Infernal Wine sits before the statue.[do fx takeItem("INFWINE")][do goto dilapidated_shrine.west_section][else][do flag E_ICHOR_PITY_SYSTEM += 1]and the other bowl is empty. Disappointing.[/if][/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "dilapidated_shrine.south_section"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "Offering", "goto": "dilapidated_shrine.weapons_x_ptrader"}, {"label": "Back", "goto": "dilapidated_shrine.shrinemainmenu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:157"
todo: 0
---
Southward within the building, you see a group of statues in an open clearing. The largest one portrays a being with bulging muscles, wearing fine armor.

The marble statue shimmers, polished stone and chiseled muscle radiating power and strength. 

The surrounding statuettes depict a wide variety of warriors of a wide variety of Marethian races. Each one holds a different pair of weapons. Axes, blades, warhammers...You could fill several armories with the blades in those statuettes' hands.

At the base of the largest statue lies a metallic plaque. Given the rust coating it, the text is hard to decipher. You can only make out 'Krat..' within the text.

Below the plaque lies an ornate wooden bowl, several rusted coins inside.

From behind, you hear a whisper of a voice, like rasping steel. *"Every weapon is treasured by the God of War. Offer him your tools of destruction, and share in the battles they've seen."* You turn your head, to face the speaker...But there's nobody there.

<<<SCENE>>>
---
id: "dilapidated_shrine.weapons_x_ptrader"
npc: "dilapidated_shrine"
image: null
gates: []
effects: []
choices: [{"label": "Back", "goto": "dilapidated_shrine.south_section"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Battlefield/DilapidatedShrine.as:170"
todo: 4
---
Welcome. Here, you can offer your weapons to the god of war, consuming the weapon to gain knowledge of the battles its seen.
