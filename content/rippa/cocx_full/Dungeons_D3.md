<<<PACK>>>
<<<SCENE>>>
---
id: "d3.discover_d3"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Enter", "goto": "d3.enter_d3"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:239"
todo: 0
---
[do flag D3_DISCOVERED = 1]During your exploration, you come across a familiar looking patch of ground. In fact... you pull out Zetaz’s map, your eyes widening as they realize what you’ve just found: Lethice’s Keep. You follow a concealed trail past several harpy nests directly to an almost invisible cave entrance. You never would’ve found it without the map.

**You’ve discovered a hidden entrance to Lethice’s lair. It can be accessed from the Dungeons submenu in the future.**

Do you step inside, or wait until you’re better prepared?

<<<SCENE>>>
---
id: "d3.enter_d3"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "North", "goto": "@ext:navigateToRoom", "if": "((null != null))"}, {"label": "South", "goto": "@ext:navigateToRoom", "if": "((null != null))"}, {"label": "West", "goto": "@ext:navigateToRoom", "if": "((null != null))"}, {"label": "East", "goto": "@ext:navigateToRoom", "if": "((null != null))"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\"))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "((!(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "((!(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}, {"label": "Inventory", "goto": "inventory.inventory_menu"}, {"label": "Map", "goto": "@ext:map.displayMap"}, {"label": "North", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.NorthExit\") != null) && (todo(\"tRoom.NorthExit.length\") > 0)))) && (((todo(\"tRoom.NorthExitCondition\") == null) || todo(\"tRoom.NorthExitCondition()\"))))"}, {"label": "East", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.EastExit\") != null) && (todo(\"tRoom.EastExit.length\") > 0)))) && (((todo(\"tRoom.EastExitCondition\") == null) || todo(\"tRoom.EastExitCondition()\"))))"}, {"label": "South", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.SouthExit\") != null) && (todo(\"tRoom.SouthExit.length\") > 0)))) && (((todo(\"tRoom.SouthExitCondition\") == null) || todo(\"tRoom.SouthExitCondition()\"))))"}, {"label": "West", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.WestExit\") != null) && (todo(\"tRoom.WestExit.length\") > 0)))) && (((todo(\"tRoom.WestExitCondition\") == null) || todo(\"tRoom.WestExitCondition()\"))))"}, {"label": "Exit", "goto": "d3.exit_d3", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && ((todo(\"tRoom.RoomName\") == \"entrance\")))"}, {"label": "Inventory", "goto": "inventory.inventory_menu", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Map", "goto": "dungeon_maps.display_map", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:251"
todo: 37
---
[do fx stopExploring()][if ((todo("rooms(roomName)") == null))]Error: Couldn't find the room indexed as: [$ "entrance"][else][if ((todo("tRoom.RoomFunction") == null))]Error: Room entry function for room indexed as '[$ "entrance"]' was not set.[else][if (!(todo("tRoom.RoomFunction()")))][do goto camp.set_level_button__True][/if][/if][/if]

<<<SCENE>>>
---
id: "d3.exit_d3"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:261"
todo: 4
---
[if ((((flag.MITZI_RECRUITED == 1) && status.CampRathazul) || ((flag.EXCELLIA_RECRUITED == 1) && (!(todo("camp.followerShouldra()")) || status.ShouldraOff))))][if (((flag.EXCELLIA_RECRUITED == 1) && (!(todo("camp.followerShouldra()")) || status.ShouldraOff)))]Before you go, you look for where you left the former cow queen. You find her laying in an imp nest covered in cum. She appears to have fallen asleep sometime during the battle. Shaking your head, you wipe most of the mess from her body then drag her back to camp, leaving the stronghold behind.

[/if][if (((flag.MITZI_RECRUITED == 1) && status.CampRathazul))]With the threat of the demon queen taken care of, you head back outside where you told Mitzi to wait. When you open the doors, you look around and spot the goblin laying against the wall struggling to stay awake. You head over and barely manage to catch her as she slumps to the side. She shivers and shakes in your arms and a heavy blush is plastered on her face. Fearing something else could be wrong with her, you pick up the drug addled goblin then carry her back to your camp. She mumbles and moans faintly as you carry her. With the amount of mind numbing lust inducing drugs pumped into her, you're not sure if she can simply shake this herself. Maybe Rathazul can help in that regard. Once you reach camp, you head right to the elder rat's lab. He notices you coming over with the barely conscious goblin in your arms.

*"[name]! It's good to see you return safe and sound. Hm? Is that a goblin you have there?"*

You elaborate what occurred in Lethice's stronghold and how you saved the diminutive woman from the drider incubus. Rathazul nods his head in understanding then motions for you to lay her on his examination table. After a quick inspection, he turns to you with a concerned look on his face.

*"Whatever drugs she was given were pretty powerful. They seem to be having a rather profound effect on her body and mind."*

You figured that much. However, you wonder if there's anything he can do for her. Is there a way to counteract the drugs pumped into her? The elder rat strokes his beard in thought.

*"I might be able to create a brew that could help restore her. However, I can not guarantee that it will restore her to the way she used to be."*

You suppose it's better than nothing. You ask him what exactly he needs to make the brew.

*"I would need five scholar teas, five vitality tinctures, one bottle of pure spring water, and one vial of pure honey should be enough for the mixture. Bring them to me once you have them. I'll keep an eye on the poor girl until you return."*

[do flag MITZI_RECRUITED = 2][/if][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "d3.gargoyle_bad_end_d3"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:284"
todo: 0
---
You wake up chained to a pedestal in the fortress’ garden. It seems the demons prefered to revise your enchantments and keep you as a guardian and show you off as a prize instead of destroying you… heck a succubus is using your tail as a makeshift dildo to sate her lust... You've been designated the rank of decorative sex toy and the odds of you leaving this place ever again are very slim.[do fx gameOver()]

<<<SCENE>>>
---
id: "d3.generate_room_menu"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "North", "goto": "d3.move", "if": "((((todo(\"tRoom.NorthExit\") != null) && (todo(\"tRoom.NorthExit.length\") > 0))) && (((todo(\"tRoom.NorthExitCondition\") == null) || todo(\"tRoom.NorthExitCondition()\"))))"}, {"label": "East", "goto": "d3.move", "if": "((((todo(\"tRoom.EastExit\") != null) && (todo(\"tRoom.EastExit.length\") > 0))) && (((todo(\"tRoom.EastExitCondition\") == null) || todo(\"tRoom.EastExitCondition()\"))))"}, {"label": "South", "goto": "d3.move", "if": "((((todo(\"tRoom.SouthExit\") != null) && (todo(\"tRoom.SouthExit.length\") > 0))) && (((todo(\"tRoom.SouthExitCondition\") == null) || todo(\"tRoom.SouthExitCondition()\"))))"}, {"label": "West", "goto": "d3.move", "if": "((((todo(\"tRoom.WestExit\") != null) && (todo(\"tRoom.WestExit.length\") > 0))) && (((todo(\"tRoom.WestExitCondition\") == null) || todo(\"tRoom.WestExitCondition()\"))))"}, {"label": "Exit", "goto": "d3.exit_d3", "if": "((todo(\"tRoom.RoomName\") == \"entrance\"))"}, {"label": "Inventory", "goto": "inventory.inventory_menu"}, {"label": "Map", "goto": "dungeon_maps.display_map"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\"))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "((!(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "((!(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:296"
todo: 37
---


<<<SCENE>>>
---
id: "d3.move"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "North", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.NorthExit\") != null) && (todo(\"tRoom.NorthExit.length\") > 0)))) && (((todo(\"tRoom.NorthExitCondition\") == null) || todo(\"tRoom.NorthExitCondition()\"))))"}, {"label": "East", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.EastExit\") != null) && (todo(\"tRoom.EastExit.length\") > 0)))) && (((todo(\"tRoom.EastExitCondition\") == null) || todo(\"tRoom.EastExitCondition()\"))))"}, {"label": "South", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.SouthExit\") != null) && (todo(\"tRoom.SouthExit.length\") > 0)))) && (((todo(\"tRoom.SouthExitCondition\") == null) || todo(\"tRoom.SouthExitCondition()\"))))"}, {"label": "West", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.WestExit\") != null) && (todo(\"tRoom.WestExit.length\") > 0)))) && (((todo(\"tRoom.WestExitCondition\") == null) || todo(\"tRoom.WestExitCondition()\"))))"}, {"label": "Exit", "goto": "d3.exit_d3", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && ((todo(\"tRoom.RoomName\") == \"entrance\")))"}, {"label": "Inventory", "goto": "inventory.inventory_menu", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Map", "goto": "dungeon_maps.display_map", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:344"
todo: 43
---
[if ((todo("rooms(roomName)") == null))]Error: Couldn't find the room indexed as: [$ 0][else][if ((todo("tRoom.RoomFunction") == null))]Error: Room entry function for room indexed as '[$ 0]' was not set.[/if][/if]

<<<SCENE>>>
---
id: "d3.entrance_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:376"
todo: 0
---
**<u>Entrance Room</u>**
The inside of this cave is damp and dark, but it bears signs of frequent use. The map you got from Zetaz matches the curves of this winding passage exactly. There can be no doubt that this is the place, even though his map ends a short distance into the tunnel. Either he knew it would be a linear path or was so familiar with the territory that he didn’t think it was worth writing down. You can go east, deeper into the mountain towards Lethice’s fortress, or leave to the west.[if ((flag.MITZI_RECRUITED == 1))]

**Mitzi is waiting outside the entrance where you told her. With all the drugs pumped into her you know she'll need help purging her system of them. Perhaps someone with the knowledge of brewing potions can help.**[/if]

<<<SCENE>>>
---
id: "d3.tunnel1_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:384"
todo: 0
---
**<u>Tunnel 1</u>**
Winding back and forth, the tunnel gradually arcs west and north from here, sloping steeply upward in the latter direction. The upward sloping side must lead to Lethice’s fortress, supposedly at the top of the mountain. You’ll have to be careful down here. You doubt that such an entrance would be completely unguarded. As a matter of fact... you think you can see signs of worked stone to the north. You’re getting close to something.

<<<SCENE>>>
---
id: "d3.antechamber_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:391"
todo: 0
---
**<u>Antechamber</u>**
You are standing in a large, gloomy lobby, lit by the drear yellow pulse of gas lamps. The walls, floor and distant ceiling are uniformly built from a dark, aged stone which serves to make the vault-like space shadowy and oppressive, despite its size. The floor has been polished a dull bronze by years of use and the distant sound of activity permeates the air; it has the atmosphere of a place which is thronged with people during rush hour but is for now as deserted as a school corridor during class hours. Something to be grateful for perhaps, but you should get a move on.

Ahead is a large archway. Through it you can see some sort of dark screen set into a wall. On the right is a much smaller metal door, which looks like it might be a storage room.

<<<SCENE>>>
---
id: "d3.roomofmirrors_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Glasses", "goto": "doppleganger_scenes.get_dem_glasses", "if": "(!((keyItem(\"Laybans\") >= 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:400"
todo: 0
---
**<u>Room of Mirrors</u>**
The metal door opens soundlessly onto a fairly large, unlit room, shabby and grey with disuse. It is cluttered with a great quantity of mirrors. Round hand mirrors are stacked on shelves, square wall mirrors are leant against walls, a large,[if ((flag.D3_MIRRORS_SHATTERED == 1))] now shattered,[/if] ornate standing mirror dominates the center of the room, and a number of broken, jagged specimens are stacked near the back. They reflect the dull trappings of this place back at you emptily. You guess as self-centred a race as the demons probably has quite a large use for these.[if ((keyItem("Laybans") >= 0))]

The place feels hollow and creepy, even after the ad hoc exorcism you performed here. There is no reason to linger.[else]

Near the back, next to the broken stack is a white stand, displaying what appear to be a number of dark shades.[if ((flag.D3_ENTERED_MAGPIEHALL == 1))]  Your spirits rise. They look like they may very well be made of the same material as the screen in the basilisk hall.[/if][if (((player.inte >= 70) || (player.sens >= 70)))]  Disquiet edges down your spine. Something about this place doesn’t feel right. The room seems faded at the corners, as if it’s not quite there.[/if][/if]

<<<SCENE>>>
---
id: "d3.magpiehalls_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Go!", "goto": "jean_claude_scenes.gogo_fuck_these_basilisks", "if": "((flag.D3_JEAN_CLAUDE_DEFEATED == 0))"}, {"label": "Fall Back", "goto": "d3.fallback_from_magpie_hall_s", "if": "((flag.D3_JEAN_CLAUDE_DEFEATED == 0))"}, {"label": "Eggs", "goto": "d3.go_to_egg_pile", "if": "((!((flag.D3_JEAN_CLAUDE_DEFEATED == 0))) && ((((fn(\"d3.eggsAvailable\") >= 0) || (flag.D3_DEMONIC_SCYTHE == 0)) || (flag.D3_GOBLIN_MECH_PRIME == 0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:423"
todo: 1
---
**<u>Magpie Hall</u>**
[if ((flag.D3_JEAN_CLAUDE_DEFEATED == 0))][if ((flag.D3_ENTERED_MAGPIEHALL == 0))][do flag D3_ENTERED_MAGPIEHALL = 1]You creep through the archway. The sound of movement and bustle is closer here; it seems to be coming from directly below you. Ahead is the screen, a large window made from tinted glass. Cautiously you peer through it. You have entered a vast hall, near the very top of it; this seems to be some sort of observation booth set high in the stone wall. It’s designed in the grand, classical tradition, fluted balustrades flanking the walls, each decorated at the top by a carved magpie in flight. Below is - well. You blink, trying to take it all in.

Many feet below the hall swarms with activity: tall, thin, grey-green reptiles sliding sinuously around each other and the long tables that run the length of the room. There must be hundreds, no, at least a thousand basilisks down there, carrying, analyzing, sorting the vast amount of junk the tables are heaped with.[if ((flag.BENOIT_AFFECTION == 100))]  This can only be the hall that [$ fn("benoit.benoitMF", "Benoit", "Benoite")] once worked in.[/if]  You get the fright of your life when you think you see a number of depthless pools of grey revolve up to meet yours- but they don’t freeze you, you note as you reflexively turn away. The tinted glass must carry some sort of anti-petrifying charm, and further it must be reflective on the other side, because no one below seems to realize you’re standing there. Relaxing a bit, you continue to absorb the massive room. At the end furthest away from you two huge piles have been created- one of eggs, a massed assortment of every color and size imaginable, and one of pure junk, presumably everything the basilisks have found whilst scavenging and considered worth keeping. The detritus of a dozen collapsed civilizations must be down there, collected for the demons’ perusal by their scaly custodians. Directly below you, you can see archways like the one you just passed under, through which the basilisks ebb and flow.

Your heartbeat quickens as you consider. There is a grid gantry running from where you are right around the room to the other side, where you can see a matching observation booth, presumably containing another exit. But it’s quite a distance, there are stairs leading down to the ground level, and outside the protective glass you would surely be spotted and apprehended[if (todo("player.canFly()"))], even if you tried to fly it[/if]. Wouldn’t you? You can’t outrun the gaze of a thousand basilisks... could you?[if ((keyItem("Laybans") >= 0))]  You take the Laybans out of your pouch and hold them up against the glass. It’s exactly as you hoped - they are made of the same material, and are almost certainly what the demons wear when they themselves interact with the basilisks. They would surely help you get across the hall, if you were crazy enough to try.[/if][else]Again you creep up to the tinted glass, again you take in the vast hall with the army of basilisks below hard at work, and again you stare out at the metal gantry, with the exit tantalizingly visible on the other side.[if ((keyItem("Laybans") < 0))]  Are you going to try this?[else]  You take the Laybans out of your pocket, turning them around in your hands as you consider. Are you going to try this?[/if][/if][else]You are back in the southern end of the Magpie Hall.  Without the bustle of activity below it is a gapingly empty and quiet place, the only sound the murmur of activity from elsewhere. There is a vast amount of collected junk below but it would take, well, an army of basilisks to sort through it to find anything worthwhile. You could check out the massive pile of eggs, though.[/if]

<<<SCENE>>>
---
id: "d3.go_to_egg_pile"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Black", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & BLACK\")))"}, {"label": "Blue", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & BLUE\")))"}, {"label": "White", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & WHITE\")))"}, {"label": "Pink", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & PINK\")))"}, {"label": "Brown", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & BROWN\")))"}, {"label": "Purple", "goto": "d3.take_egg", "if": "(!(todo(\"flagNum & PURPLE\")))"}, {"label": "Scythe", "goto": "d3.take_scythe", "if": "((flag.D3_DEMONIC_SCYTHE == 0))"}, {"label": "Mech", "goto": "d3.take_mech", "if": "((flag.D3_GOBLIN_MECH_PRIME == 0))"}, {"label": "Back", "goto": "d3.resume_from_fight"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:484"
todo: 12
---
You head down the stairs into the hall proper to inspect the ramble hoard of eggs the basilisks collected. They’re mostly unfertilised harpy ovum, but you quickly pick out a number of differently coloured transformative eggs stolen from Gods know who.[if ((flag.D3_DEMONIC_SCYTHE == 0))] When searching you even finds something that looks like scythe. Where does it come frome among all those eggs?[/if]

<<<SCENE>>>
---
id: "d3.take_egg"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:505"
todo: 13
---
You pluck out [$ todo("item.longName")] [do flag D3_EGGS_AVAILABLE += 0][do fx takeItem("item")]

<<<SCENE>>>
---
id: "d3.take_scythe"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:526"
todo: 2
---
You pluck out [$ todo("item.longName")] [do flag D3_DEMONIC_SCYTHE = 1][do fx takeItem("item")]

<<<SCENE>>>
---
id: "d3.take_mech"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:537"
todo: 1
---
A large goblin mech similar to the one you own but of a way better quality is parked amongst the pile of trash the basilisk’s gathered. [if (status.PCDaughtersWorkshop)]You decide to haul it back home and call on the walkie-talkie system in your mech to tell your daughters to come and pick it up for you. It should be at camp the next time you're there and ready to install any and all upgrades you already own.[do flag D3_GOBLIN_MECH_PRIME = 1][do fx takeItem("item")][do goto @camp][else]Sadly you don't have the resources or the personnel to haul back this new mech at the time.[do goto @camp][/if]

<<<SCENE>>>
---
id: "d3.fallback_from_magpie_hall_s"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "d3.move"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:554"
todo: 0
---
No, there has to be a better way.[if (((keyItem("Laybans") < 0) && (player.inte >= 50)))]  Surely the demons themselves are not immune to the basilisks’ glares - the darkened screen is proof of that. How do they interact with the creatures, then? Maybe if you keep poking around, you might find an answer.[/if]

You head back through the archway into the gloomy antechamber.

<<<SCENE>>>
---
id: "d3.magpiehalln_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Go!", "goto": "jean_claude_scenes.gogo_fuck_these_basilisks_north", "if": "((flag.D3_JEAN_CLAUDE_DEFEATED == 0))"}, {"label": "Stronghold", "goto": "d3.move", "if": "((flag.D3_JEAN_CLAUDE_DEFEATED == 0))"}, {"label": "Eggs", "goto": "d3.go_to_egg_pile", "if": "((!((flag.D3_JEAN_CLAUDE_DEFEATED == 0))) && ((fn(\"d3.eggsAvailable\") >= 0)))"}, {"label": "Scythe", "goto": "d3.take_scythe", "if": "((!((flag.D3_JEAN_CLAUDE_DEFEATED == 0))) && ((flag.D3_DEMONIC_SCYTHE == 0)))"}, {"label": "Mech", "goto": "d3.take_mech", "if": "((!((flag.D3_JEAN_CLAUDE_DEFEATED == 0))) && ((flag.D3_GOBLIN_MECH_PRIME == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:565"
todo: 0
---
**<u>Magpie Hall</u>**
[if ((flag.D3_JEAN_CLAUDE_DEFEATED == 0))]You find yourself back in the small booth, with the locked door leading out into the Magpie Hall. Just like the one on the opposite side, there is a darkened screen here through which you can see hundreds of basilisks milling down below, sorting through the vast amount of junk and eggs they have collected from the mountainside. They don’t seem to have taken any extra precautions following your narrow escape of them- the gantry remains free of any guards, and the door on the other side looks open.[else]You are back in the northern end of the Magpie Hall. Without the bustle of activity below it is a gapingly empty and quiet place, the only sound the murmur of activity from elsewhere. There is a vast amount of collected junk below but it would take, well, an army of basilisks to sort through it to find anything worthwhile. You could check out the massive pile of eggs, though.[/if]

<<<SCENE>>>
---
id: "d3.tunnel2_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:592"
todo: 0
---
**<u>Tunnel 2</u>**
Light trickles in from the east. After all the trekking through these subterranean holes, you’ve got to be close to the mountain’s summit. You know that down the steeply sloped passage will take you back through the basilisks’ chamber if you want to leave the way you came, but a second trip through that crowded hall might be ill-advised. It’d be best to move forward into the sun.

<<<SCENE>>>
---
id: "d3.edgeofkeep_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:599"
todo: 0
---
**<u>Edge of Keep</u>**
Standing on the edge of the mountain's summit, you can see Mareth for miles in all direction. It's fairly disconcerting to focus on long with the constant shifting and twisting of the wasted areas, but here and there you can pick out islands of stability in the ephemeral terrain. You blink your eyes to clear the nauseating landscape from your view and turn back to the way ahead. Lethice's fortress lies a short distance to the north, its walls tall and stout. The gates themselves hang open. Likely she didn't expect anyone to make it this far.

<<<SCENE>>>
---
id: "d3.northentry_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:606"
todo: 0
---
**<u>North Entry</u>**
You now stand in the archway that is the southern entrance to Lethice's headquarters. The place is built like a castle. You can't see too much from your shaded position, but the bricks that surround you are individual as big as horses. The gates themselves are crafted of wood that looks at least a century old, reinforced with bands of gleaming metal that you doubt will ever rust. A barren cliffside can be seen to the south, the demon queen's lair to the north.

<<<SCENE>>>
---
id: "d3.southcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:613"
todo: 0
---
**<u>South Courtyard</u>**
Lethice's courtyard is surprisingly well-groomed for a place that's supposedly home to neverending debauchery and depravity. The paths are laid with interconnecting sandstone bricks that reflect the sun to give the place a gentle, amber glow, and lush, green grass lines the sides along with well-trimmed hedges. You could almost mistake this place for a churchyard if it wasn't for the faint sound of moans on the wind. The courtyard paths lead away east and west, while the gateway out hangs open to the south.

<<<SCENE>>>
---
id: "d3.southwestcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:620"
todo: 0
---
**<u>Southwest Courtyard</u>**
Some of the nearby bushes are blooming, filling the air with their sweet scent, unlike any flowers you’ve encounter before. Their petals are a multitude of colors, and their scents, though laced with corruption, are as sweet and pleasant as anything you've had the pleasure of smelling. The path you're treading upon curves north and east from here along the thick, red walls. Vines seem to crowd the way to the north. There are no signs of any ramps or ladders to get to the battlements, but there is a doorway to the west marked as 'Forge Wing'. You hear the sound of metal clanking and see a lot of workers in the distance. Better not stay here too long - they can notice your presence.

<<<SCENE>>>
---
id: "d3.southwestwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "((flag.D3_GARDENER_DEFEATED == 0))"}, {"label": "Surrender", "goto": "succubus_gardener_scenes.surrender_to_the_gardener", "if": "((flag.D3_GARDENER_DEFEATED == 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:627"
todo: 0
---
**<u>Southwest Walk</u>**
The bushes surrounding the path have given way here to a mass of tentacles, some still bedecked in the flowers that surround the air. They twist and writhe but seem content to stay in their place for now. Besides, if you hang back along the edge of the walk, you should be out of their reach. The path heads north and south... if the wall of oily-looking tendrils leaves you alone.[if ((flag.D3_GARDENER_DEFEATED == 0))]

The slick foilage parts just ahead, revealing a lissom leg clad in green hosiery that resembles the spiderwork patterns of leafy veins more than any garment. Its owner follows but a moment later, so perfectly, wonderfully shapely that you freeze in place, compelled by biology to take notice. Her expansive bosom, womanly hips, and gentle, soft curves invite you to fall into her embrace. Her lips, full and pouting, beckon for you to taste them. Her hair's lustrous shine glitters like an angler fish's lure, just out of reach and oh so foolish to pursue. The smooth, twists of her ram-like horns keep her coiffure stylish while simultaneously jolting you out of your reverie.

You shake your head to regain your focus. This is a demon, and you won't fall for her tricks this easily[if ((player.lust <= 75))]![else].... You grope yourself absentmindedly as you consider just how long you'll hold out before submitting. It won't be long.[/if]

*"Why hello there,"* the corrupt temptress says with a tone that's the auditory equivalent to a pat on the head. *"You must be [name]. Did you come all this way just to join my garden?"* The corner of the succubus' mouth curls ever so slightly, her lips gleaming invitingly. *"Or perhaps you could be my first non-floral pet. Would you like that?"* She arches her back to present her breasts to you, held aloft by their own incredible, perfect shape and framed by a skimpy underbust covering that only serves to highlight her hard, perky nipples. They gleam with moisture - milk you suppose.

She smiles encouragingly. *"What'll it be?"*[/if]

<<<SCENE>>>
---
id: "d3.westwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:662"
todo: 0
---
**<u>West Walk</u>**
Pollen clings to you, released by the many flowering bushes in the area. They only grow thicker to the south, too. To the east, you can[if ((flag.D3_STATUE_DEFEATED == 0))] see a massive statue with an immense hammer[else] a mound of rubble, the scattered remains of the animated statue that you slew[/if]. The warm, sandstone bricks underfoot fork in a T-intersection, leading north, east, and south. The thick castle walls prevent passage to the west.

<<<SCENE>>>
---
id: "d3.northwestwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:673"
todo: 0
---
**<u>Northwest Walk</u>**
A narrow path splits from the sandstone thoroughfare towards a pair of double doors to the west. The craftsmanship of the carpenter who made them is on full display; intricate designs of dragons engaged in sexual positions of all kinds are carved around the outer edges of the frame while more mundane, eye-pleasing patterns decorate the center panels. Above, a sign designates this area as the library. Unfortunately the doors are sealed closed. The library seems abandoned for a long time - demons care only for sex and conquest...

The courtyard itself continues much as it has elsewhere. The bushes to the south appear more unruly than elsewhere, but to the north there appears to be nothing but pleasant walking through this botanical paradise.

<<<SCENE>>>
---
id: "d3.northwestcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:681"
todo: 0
---
**<u>Northwest Courtyard</u>**
The courtyard comes to an abrupt end here, hemmed in by a impressively high stone wall to the north, high enough to shame the walls in the other cardinal directions. The path is also bounded in by stonework to the west, forcing it to curve to the east and south around a bush that has been tastelessly shaped to resemble a turgid prick. The demons even went so far as to trim ivory flowers into a contiguous path along one side, very much looking like a stream of arboreal spunk.

<<<SCENE>>>
---
id: "d3.northcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:688"
todo: 0
---
**<u>North Courtyard</u>**
You stand before what can only be the entrance to Lethice’s throne room. It is unlabelled, but the immense door is unlike any you’ve seen in this world or the last. Constructed from some kind of pink-tinged metal and polished to a mirror sheen, this portal has had a lifetime of care poured into it. What’s more, intricate locking mechanisms overlap the edges of it, each one culminating in an intricately worked seal. Fortunately, each of the seals has been left opened. Security must not be much of a concern for the demon queen at this point in time. [if ((((flag.D3_GARDENER_DEFEATED > 0) && (flag.D3_CENTAUR_DEFEATED > 0)) && (flag.D3_STATUE_DEFEATED > 0)))]The seal appears to be broken. You could move north and attempt to defeat Lethice for once and for all. Or you can move east and west through the courtyard, if you like.[else]If only the door would open. For some reason, it’s still closed. You can still move east and west through the courtyard, if you like.[/if]

<<<SCENE>>>
---
id: "d3.northeastcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:703"
todo: 0
---
**<u>Northeast Courtyard</u>**
This particular corner of the courtyard feels remarkably cramped, even a little claustrophobic. To the north, a stone wall rises, dwarfing the smaller one to the east, and to make matters worse, the hedges to the southwest are high and square, virtually a wall in their own right. The only avenues of travel available are to the south or west, following the red sandstone bricks as they bend around the corner.[if ((flag.D3_CENTAUR_DEFEATED == 0))]

A gigantic, demonic centaur is here!  She grins down at your sudden arrival and gestures at the mammoth dong between her thighs as she taunts, "*You are not prepared.*"[if (((vaginalCapacity() < 100) || (analCapacity() < 100)))]

Not prepared to take that beast perhaps, but certainly prepared to take this over-grown abomination down![else]

Nope!  You could probably handle her elephantine she-cock, but you've no plans on losing this fight![/if][do combat HermCentaur][/if]

<<<SCENE>>>
---
id: "d3.northeastwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:717"
todo: 0
---
**<u>Northeast Walk</u>**
The air is pleasant and free here. Not even the corrupt nature of this place can stop you from enjoying this moment in the demon queen’s garden. Still, there is an aura of lingering danger here. The flowers smell pleasant but somehow off, and every now and again the breezes carry the sounds of whorish moans. An entryway in the east wall leads towards the barracks and mess, identified by a simple sign to the left of the imposing iron door frame. Fortunately, the door is barred and sealed. It seems you’ve come at a time when Lethice’s fortress is near empy. How fortunate for you.

<<<SCENE>>>
---
id: "d3.eastwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:724"
todo: 0
---
**<u>East Walk</u>**
The smooth, almost flawlessly laid stones split into a T-intersection here, heading north, south, and west. The bushes that hem in the paths are likewise split, though they have been maintained with the same sense of care you’ve seen elsewhere in the garden. One particularly interesting shrub has been trimmed into the shape of a large bust, complete with erect nipples. You shake your head and glance west, where you can spot[if ((flag.D3_STATUE_DEFEATED == 0))] a massive statue with an immense hammer.[else] a mound of rubble, the scattered remains of the animated statue that you slew.[/if]

<<<SCENE>>>
---
id: "d3.southeastwalk_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:733"
todo: 0
---
**<u>Southeast Walk</u>**
Swarms of butterflies congregate on the flowering bushes here. At first, the sight seems beautiful, almost pristine. Then, you spot the endemic corruption that Lethice has spread through the lands. They aren’t just swarms of butterflies - they’re swarms of mating butterflies, crawling all over each other in a swarm of sweet-smelling pollen and fluttering wings. You had best move on. The path leads north and south.

<<<SCENE>>>
---
id: "d3.southeastcourtyard_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:740"
todo: 0
---
**<u>Southeast Courtyard</u>**
Walking along the sandstone path, you're treated to a remarkably peaceful view. Up here, above the clouds the ring the mountain, it's almost too easy to let your guard down. A small hole in the southern wall of Lethice's fortress appears to the south. Peeking through, you can see machinery and some kind of lift suspended over the cliffside. That must be how the demons can come and go safely. You can continue to walk among the bushes to the north and west. An iron door to the east bears lettering denoting it as 'recreation'. You don't have any need in it though - your goal is ahead, and the demons can raise the alarm at any moment!

<<<SCENE>>>
---
id: "d3.courtyardsquare_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "living_statue_scenes.encounter", "if": "((flag.D3_STATUE_DEFEATED == 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:747"
todo: 0
---
**<u>Courtyard Square</u>**
A circle of polished stone wraps around a colossus here in the center of the courtyard, ringed by cushioned benches that would be a delight to sit on were they not stained with bodily fluids of all colors and sexes. You didn’t think pink cum was possible, but the demons’ endless sexual creativity doesn’t seem to be bound by such notions. You can leave east and west from here.[if ((flag.D3_STATUE_DEFEATED == 0))]

Wait... what’s that?[else]

Two disembodied, marble feet and a field of rubble are all that remains of the once proud statue that stood in the center of the courtyard. You dealt with the animated monstrosity but can’t help but feel a little shame at the destruction you’ve so openly wrought. Many of the bushes are torn in half by two ton slabs, and the path is scarred in a dozen places by chips and smashed divots. You can go east and west from here, if you move carefully around the more jagged pieces of stone.[/if]

<<<SCENE>>>
---
id: "d3.greatlift_room_func"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Pay Toll", "goto": "@ext:payDaToll", "if": "((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\"))) && ((player.gems >= 500))"}, {"label": "Suck Dick", "goto": "@ext:suckIncubusDick", "if": "((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))"}, {"label": "Suck Dick", "goto": "@ext:suckIncubusDick", "if": "((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\"))))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\"))))"}, {"label": "Pay Toll", "goto": "@ext:payDaToll", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && !((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_PAID\")))) && ((player.gems >= 500))"}, {"label": "Suck Dick", "goto": "@ext:suckIncubusDick", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && !((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_PAID\"))))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && !((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_PAID\"))))"}, {"label": "Lift", "goto": "@ext:useLiftPostDefeat", "if": "((((!((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHNIC_NO_SELECTION\")))) && !((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_SUCKED\")))) && !((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_PAID\")))) && ((flag.D3_MECHANIC_LAST_GREET == todo(\"MECHANIC_FOUGHT\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:767"
todo: 7
---
**<u>Great Lift</u>**
Intricate stonework supports this precarious platform as it juts from the side of Lethice's fortress, hanging over a sheer cliff that must go down for hundreds of feet. The harpies appear to have moved away from the area immediately below, whether by choice or by demonic action, though you can still spot a few of their nests in other places on the mountainside. A complicated looking machine sits on the side of the platform, attached to a cage that dangles over the edge, supported by a lowly metal cable. It must be some kind of mechanical lift - a way to come and go as one would please.[if ((flag.D3_MECHANIC_LAST_GREET == todo("MECHNIC_NO_SELECTION")))]

A[if (todo("metIncubusMechanicInD1()"))] familiar,[/if] demonic mechanic lounges against a gleaming, metallic control panel[if ((flag.FACTORY_INCUBUS_BRIBED > 0))], a rolled-up hentai magazine tucked neatly into the chest-pocket of his overalls[/if][if (todo("metIncubusMechanicInD1()"))]. This is the same incubus you met back in the factory! He still sports his familiar, stained coveralls, and the crotch is as torn as ever, revealing a cock that looks like an odd hybrid of a tentacle, a bumpy demon-dong, and a stinger-ringed anemone cock. While you watch, it idly divides into two... four... eight narrow, writhing tendrils before merging back together into a three-inch-thick monster-cock.[else]. He sports a pair of stained coveralls, with the crotch torn open, revealing a cock that looks like an odd hybrid of tentacle, a bumpy demon-dong, and a stinger-ringed anemone cock. While you watch, it idly divides into two... four... eight narrow, writhing tendriles before merging back together into a three-inch-thick monster-cock.[/if] It stiffens under your ocular attentions, and a timeless voice with the smoothness of silk, yet an undercurrent of rumbling gravel calls, "*Eyes up here, Champion.*"

Scowling a little at being caught so openly studying his erection, you level your gaze at the haughty incubus.

[if (todo("metIncubusMechanicInD1()"))]"*Once more, you bumble[else]"<i>You've bumbled[/if] into a hornet's nest, none the wiser for your previous experience. Did you expect not to get stung? Did you expect that you'd simply meander up to the queen without being torn apart by her loyal drones?*" He smirks at the word 'drone,' one corner of his mouth twisting in a way that stretches his infernal face into a handsome, sardonic smile. Smiling wider, he admits, "*Well, you did get this far, and I'd rather not risk bruising my fantastic body in a fight, so how about this: I let you ride the lift down to safety, and you suck my cock - or give me 500 gems, I guess.*"

He's offering you a deal?

The incredulity must be plain on your [face], because his smile parts with an edge of worry. "*Listen, I just like to get paid, slack off, and fuck. I'd rather not risk my life if I can help it. So how about it? You get a safe exit, and I get my dick sucked... or get a little richer, maybe.*"

The mechanic doesn't seem like he'd stop you from turning around and walking back into the complex, but if you want to use the lift, you're going to need to accede to his demands or fight him. What do you do?[else][if ((flag.D3_MECHANIC_LAST_GREET == todo("MECHANIC_SUCKED")))]

As soon as the incubus mechanic spots you approaching, his wriggling, exotic cock settles slightly, growing longer and thicker in anticipation. The demonic, corrupted nubs that encircle its girth pulsate as the whole of his dong floods with arousal, and you cannot help but imagine the feel and taste of it on your tongue once more, the corrupted flavor making your mouth salivate with such intensity that you're forced to swallow to keep yourself from drooling all over yourself. Why is his dick so goddamn delicious?

The grinning demon offers, "*If you want to use the lift, you'll need to pay the toll.*" He strokes himself enticingly, no longer offering you a more standard form of payment; only the musky aroma of his tumescent cock.

It appears that your only options are to walk away, suck his cock, or fight him.[do fx takeLustDamage(10, true)][else][if ((flag.D3_MECHANIC_LAST_GREET == todo("MECHANIC_PAID")))]

"*Back again?*" the incubus queries while he reclines against the softly thrumming machinery. "*I was just calibrating my baby here. Now she purrs like a kitten.*" He affectionately pats the metal devices that power the lift. "*If you want to use her, you're going to need to pay up, [name]. 500 gems seems fitting recompense, but between you and me, I'd rather have you on your knees polishing my python here.*" The mechanic's cock suddenly rears up, swaying back and forth in a decidedly snake-like motion, the light glistening off his purple-hued pecker as it stiffens encouragingly.

The very air seems to thicken with the scent of it. His musky aroma is powerful and potent, and you nearly comply with the latter portion of his request before common sense surfaces.

Do you leave, pay him for the lift, suck his dick, or just fight him and be done with it?[do fx takeLustDamage(10, true)][/if][/if][/if]

<<<SCENE>>>
---
id: "d3.throne_room"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "@ext:goFight", "if": "((((!((flag.DRIDERINCUBUS_DEFEATED == 0))) && !((flag.MINOTAURKING_DEFEATED == 0))) && ((flag.LETHICE_DEFEATED == 0))) && !((player.cor < (90 - player.corruptionTolerance))))"}, {"label": "Consort", "goto": "@ext:joinHer", "if": "((((!((flag.DRIDERINCUBUS_DEFEATED == 0))) && !((flag.MINOTAURKING_DEFEATED == 0))) && ((flag.LETHICE_DEFEATED == 0))) && !((player.cor < (90 - player.corruptionTolerance))))"}, {"label": "Take Armor", "goto": "lethice_scenes.take_lethicite_armor", "if": "((((!((flag.DRIDERINCUBUS_DEFEATED == 0))) && !((flag.MINOTAURKING_DEFEATED == 0))) && !((flag.LETHICE_DEFEATED == 0))) && (((flag.LETHICITE_ARMOR_TAKEN <= 0) && (todo(\"player.newGamePlusMod()\") > 0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:777"
todo: 2
---
[if ((flag.DRIDERINCUBUS_DEFEATED == 0))][do goto drider_incubus_scenes.encounter_drider_incbutt][else][if ((flag.MINOTAURKING_DEFEATED == 0))][do goto minotaur_king_scenes.encounter_minotaur_king][else][if ((flag.LETHICE_DEFEATED == 0))][else]**<u>Throne Room</u>**
The throne room is intricately designed. Purple carpet with red highlights line the floor from the door to the throne. The throne appears to be carved in marble and dotted with lethicite. Along the way, there are beautifully carved marble columns and cum fountains. You blush just by looking at the fountains. [if (((flag.LETHICITE_ARMOR_TAKEN <= 0) && (todo("player.newGamePlusMod()") > 0)))]

There is still a suit of lethicite armor Lethice worn when you battled her, in good condition. You could take it if you like. [/if][/if][/if][/if]

<<<SCENE>>>
---
id: "d3.resume_from_fight"
npc: "d3"
image: null
gates: []
effects: []
choices: [{"label": "North", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.NorthExit\") != null) && (todo(\"tRoom.NorthExit.length\") > 0)))) && (((todo(\"tRoom.NorthExitCondition\") == null) || todo(\"tRoom.NorthExitCondition()\"))))"}, {"label": "East", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.EastExit\") != null) && (todo(\"tRoom.EastExit.length\") > 0)))) && (((todo(\"tRoom.EastExitCondition\") == null) || todo(\"tRoom.EastExitCondition()\"))))"}, {"label": "South", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.SouthExit\") != null) && (todo(\"tRoom.SouthExit.length\") > 0)))) && (((todo(\"tRoom.SouthExitCondition\") == null) || todo(\"tRoom.SouthExitCondition()\"))))"}, {"label": "West", "goto": "d3.move", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"tRoom.WestExit\") != null) && (todo(\"tRoom.WestExit.length\") > 0)))) && (((todo(\"tRoom.WestExitCondition\") == null) || todo(\"tRoom.WestExitCondition()\"))))"}, {"label": "Exit", "goto": "d3.exit_d3", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && ((todo(\"tRoom.RoomName\") == \"entrance\")))"}, {"label": "Inventory", "goto": "inventory.inventory_menu", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Map", "goto": "dungeon_maps.display_map", "if": "(((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\"))))"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && (((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "(((((!((todo(\"rooms(roomName)\") == null))) && !((todo(\"tRoom.RoomFunction\") == null))) && (!(todo(\"tRoom.RoomFunction()\")))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/D3.as:291"
todo: 31
---
[if ((todo("rooms(roomName)") == null))]Error: Couldn't find the room indexed as: [$ todo("_currentRoom")][else][if ((todo("tRoom.RoomFunction") == null))]Error: Room entry function for room indexed as '[$ todo("_currentRoom")]' was not set.[else][if (!(todo("tRoom.RoomFunction()")))][do goto camp.set_level_button__True][/if][/if][/if]

<<<SCENE>>>
---
id: "doppleganger_scenes.get_dem_glasses"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: []
next: "doppleganger_scenes.before_fight"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:23"
todo: 0
---
You step into the room and move across to the optician stand. The metal door clicks shut behind you. A feeling of unease grows in your gut as you walk further into the room; the place seems gloomier and larger than it did from the door. You almost jump out of your skin as somebody suddenly emerges to your right- but of course it’s just you, reflected in the intricately decorated, oval-shaped mirror which centers the room. You smile at your own silliness, before watching your expression change to a frown. You seem very sharply focused in it; the room behind you barely seems there at all. Some kind of enchantment to refine a demon’s appearance, you guess.

You turn away and head over to the upright display of dark shades, pulling a pair out of their indents. They are completely reflective on the side facing away from your eyes, and the word 'Laybans' is engraved down one arm. Whatever they are used for, you know one thing for certain: you are going to look ice cool wearing them. Pleased, you turn back towards the door- and get a start. Was the standing mirror facing this way when you came in here? Maybe it is double-sided, but... you grin uneasily at your own reflection. It grins back. It looks a great deal more confident than you think your smile should look, given the circumstances. You find it difficult to look away now you are confronted with a clear, full length image of what you look like; for so long now you’ve relied on the vague, faltering surface of the stream near your camp it’s almost startling to be given such a clear picture of yourself.[if (isRace("HUMAN", 1))]  It is honestly surprising, given everything you have encountered since you stepped through that portal what seems years ago, that you are still recognizably human. You wonder if your parents would be able to recognize the battle-hardened [if (gender() != 2)]man[else]woman[/if] clad in [if (gender() != 2)]his[else]her[/if] [armor] standing in front of you to be the wide-eyed youth they bade their heartfelt goodbyes to all that time ago, though.[else]  The last time you looked into such a sharp reflection you were human; a pang of regret steals through you as you consider probably not even your parents would be able to recognize the strange [race] clad in [if (gender() != 2)]his[else]her[/if] [armor] standing in front of you now.[/if]

You continue to stare at yourself, transfixed. The image is so vivid, and yet you cannot shake the feeling that it isn’t really you - the more you look, the more you pick out details which don’t seem right. It has to be you, right? But do you really look that intense? Where did that wild look in your eye come from? Unreality washes over you as the mirror and the room seem to swim. Everything is vague except your image in the mirror, still staring back at you, seeming to move independently of you, perspective causing it to bend and distort bizarrely. When the image’s mouth splits into a grin, opens and speaks whilst yours remains shut, it is no longer surprising. It is not you.

"*I was expecting an imp,*" it says. The voice sounds like it is coming from some distance away, but a cold sensation spreads itself over your shoulders as you recognize it. It’s what you would sound like to someone standing a couple of rooms away from you. It looks down and clenches your... *[his]* fists with an expression of wild wonder, before turning [if (gender() != 2)]his[else]her[/if] eyes back to you. "*That would be the fitting thing, wouldn’t it? Robbed of my form by Lethice, bound to a glass prison for a decade, forced to seize and use the first thing stupid enough to be transfixed by it. It would have to be an imp, wouldn’t it? But this...*" The doppelganger walks slowly towards you, [if (gender() != 2)]his[else]her[/if] voice, your voice heard through a bottleneck of madness, getting louder all the time. As [if (gender() != 2)]he[else]she[/if] comes [if (gender() != 2)]he[else]she[/if] stretches [if (gender() != 2)]his[else]her[/if] limbs luxuriously, examining the form [if (gender() != 2)]he[else]she[/if] has stolen, running [if (gender() != 2)]his[else]her[/if] hands down your trunk to touch the top of your [hips], marvelling. You feel violated in a way you never thought possible. "*... This, I could get used to. This, I could use. Who are you?*"

Right at the front of the mirror now, [if (gender() != 2)]he[else]she[/if] flicks [if (gender() != 2)]his[else]her[/if] borrowed fingers at the air, as if coaxing the answer out of it. As [if (gender() != 2)]he[else]she[/if] does so, [if (gender() != 2)]he[else]she[/if] casually steps through the surface of the mirror, as if it were an open window. The feeling of unreality intensifies; you can’t shake the sensation of being mired in vagueness, at how vivid the mirror demon looks in comparison to how you feel.

<<<SCENE>>>
---
id: "doppleganger_scenes.before_fight"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:41"
todo: 0
---
"*[Name]. There we go. Not what I would choose to describe this business...*" [if (gender() != 2)]he[else]she[/if] pats [if (gender() != 2)]his[else]her[/if] [butt] mockingly, "*but then I’m not you, right? Not yet, anyway.*" [if (gender() != 2)]He[else]She[/if] laughs, suddenly, madly, and you cringe inwardly. It is what you would sound like if you were completely, utterly insane.[if (perk.Insanity)]
Then again, perhaps your own insanity compounded on top of her own?[/if]

"*Do you know what it is like to spend ten years without a form? To spend ten years imitating an empty room? Well, don’t worry, [name]. When I have taken your place and bound you to this thing I’ll make sure to put it somewhere nice and busy, so you will never have to know that torment!*" [if (gender() != 2)]He[else]She[/if] draws the mirror image of your [weapon] and advances upon you, your own features hiked into a rictus of madness.

You must fight yourself![do combat Doppleganger]

<<<SCENE>>>
---
id: "doppleganger_scenes.punch_yourself_in_the_balls"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Oh, Really?", "goto": "doppleganger_scenes.fuck_yourself", "if": "(!(isTaur()))"}, {"label": "End It", "goto": "doppleganger_scenes.kill_yourself"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:54"
todo: 0
---
[do flag D3_DOPPLEGANGER_DEFEATED = 1][do fx createKeyItem("Laybans", 0, 0, 0, 0)]**New scene is unlocked in 'Recall' menu!**

The doppelganger falls to the floor, sobbing and broken. For one long moment you feel the nagging pull to exactly replicate [his] actions... and then it’s gone. The world comes back sharply into focus. You have won.

"*No...*" your mirror image snivels in front of you. "*Ten years, ten years I waited for this. You can’t put me back in there, you can’t!*" You gaze down at what you look like when you are defeated: mouth open, eyes glazed, [hair] muddled, your flesh trembling and clenching, the very picture of a bitch awaiting further subjugation. No wonder 90% of Mareth is so keen on wanting to make this sight happen. The doppelganger chances a look-up, catches your expression, and freezes. "*You... you wouldn’t.*"

<<<SCENE>>>
---
id: "doppleganger_scenes.fuck_yourself"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:72"
todo: 2
---
This, you feel, is an opportunity which is not likely to arise again.[if (todo("player.hasVirginVagina()"))]  You smile widely at your clone as you undress. Now neither of you will be virgins.[else]  You smile widely at your clone as you begin to shake off your [armor].[/if]  [He] moans lowly in miserable disbelief, but [he]’s not capable of resisting you as, butt naked, you sit yourself down and methodically repeat the action, sliding your hands over and into [his] replicated clothing, finding [his] warm flesh, clutching and testing it curiously. Obviously you’ve laid your fingers upon this many times before, but touching it now second hand causes an emotion you cannot name to rise in your breast. Is this getting you hot? Yes. In the strangest, most perverse way imaginable, it is.[if ((!(hasCock()) && !(hasVagina())))]

Strangely, the more you think about fucking this strange creature, the hotter your groin becomes. In moments, you find your fingers pushing against a dampening slit with feather-light caresses. **Somehow this place's magic has given you a vagina to match your duplicate!** You pull away with a shuddering breath and marvel at the glittering wetness oozing down your fingertips. This is going to be fun.[do fx createVagina()][/if]

<<<SCENE>>>
---
id: "doppleganger_scenes.kill_yourself"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:218"
todo: 0
---
You hold its gaze for a moment more, and then with a single, fluid movement turn and smash your [weapon] into the engraved mirror. A shrill scream mingles with the sound of breaking glass, but by the time the shards begin to tinkle and chime to the floor it’s keened away, and when you turn back the doppelganger is gone. The shrill sound could have been the sound of the mirror itself when you hit it, you suppose. This could all have been a very strange fugue. Certainly, standing here now in this dishevelled storage room, it’s difficult to believe what just happened. Shaking your head, you make sure the protective glasses you came here for are still in your pocket before heading to the door and leaving.[do flag D3_MIRRORS_SHATTERED = 1][do goto @camp][do goto @camp]

<<<SCENE>>>
---
id: "doppleganger_scenes.in_soviet_co_c_self_fucks_you"
npc: "doppleganger_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DopplegangerScenes.as:231"
todo: 0
---
Everything feels so vague, so inconstent; your body and mind shimmer like a lake hit by rain, incapable of focusing, incapable of holding onto a shape, a slave to any force that wants to form you. Who are you? It is obvious, isn’t it. Your image floats in front of you, the only clear thing you can perceive. It grins triumphantly, and you grin back: it is all you can do. Its movements define you, dominate you utterly, within and without. When it steps forward and puts its hand out, it isn’t by choice you mimic the action - it is all you can do. Your fingers stretch out to meet their mirror image, but before they meet they touch a cold, invisible barrier. Glass. True understanding of your situation permeates you like spreading oil, but you cannot gasp, scream in horror, pull at your hair. You slowly pull away from the mirror’s surface, your grin widening, because that is what the demon who has taken your form is doing.

"*Beautiful,*" you and [he] breathe. "*I will do great things with this body, [name], things you couldn’t have imagined, poor soulful innocent that you were. I will take my revenge with it, but first...*" [He] stares at [his] reflection smoulderingly as [he] raises [his] hands to [his] armor. [He] forces you to take off your clothes with [him], and you feel it just as clearly as if you were controlling the actions; the way your underclothes whisper off you, the way your naked flesh goose bumps in the coolness of the room[if (hasCock())], the way your turgid [cock] feels when you grasp it at the base.[else][if (hasVagina())], the way your [vagina] feels when you slide your fingers along its lips.[else], the way your[do fx createVagina()] [vagina] feels when you slide your fingers against your... Wait, where did that come from? You push your fingers in more forcefully, determined to see through this illusion, but all you manage to do is arouse yourself beyond all reasonable measure. Somehow, **you've grown a tight, wet pussy to match your duplicate's!**[/if][/if][if ((hasCock() && !(hasVagina())))]

You masturbate with [him], forced to stand there and repeat [his] every pleasurable stroke, growing less gloating and more urgent with each jerk of the wrist as ten years of chastity step into the room and set their weight upon his groin. You feel that weight, terrible for an incubus to endure, and you cannot possibly last long against it. Your face contorts into one of unspeakable joy and release as you tap that urge, your cock contracting and then unleashing a font of cum, your body caught in orgasm for what seems like an eternity.[if ((cockTotal() > 1))]  Your other cocks deliriously tighten and spurt their own loads at the same time, an uncontrollable storm of a high.[/if][else][if ((hasCock() && hasVagina()))]

You masturbate with [him], forced to stand there and repeat [his] every pleasurable stroke, growing less gloating and more urgent with each jerk of the wrist as ten years of chastity step into the room and set their weight upon [his] groin. You feel that weight, terrible for an omnibus to endure, and you cannot possibly last long against it- your female sex, caught in the impetus, softens and drips to the movement of your hand. Your face contorts into one of unspeakable joy and release as you tap the urge, your cock contracting and then unleashing a font of cum. Your [vagina] quivers, tightens and wets itself at the same time, your whole body caught in orgasm for what seems like an eternity.[if ((cockTotal() > 1))]  Your other cocks deliriously tighten and spurt their own loads at the same time, an uncontrollable storm of a high.[/if][else][if ((!(hasCock()) && hasVagina()))]

You masturbate with her, forced to stand there and repeat her every pleasurable schlick, growing less gloating and more urgent with each flick of the finger as ten years of chastity step into the room and set their weight upon her groin. You feel that weight, terrible for a succubus to endure, and you cannot possibly last long against it. Your face contorts into one of unspeakable joy and release as you tap that urge, your [vagina] quivering, contracting and then wetting itself, your body caught in orgasm for what seems like an eternity. [/if][/if][/if]

"*Ahh...*" your mouth says finally, as you step back from the mirror, your eyes half-lidded with contentment. "*I really needed that.*" [Name] turns away from the surface you now embody to put [his] [armor] back on and you follow suit, gazing dumbly at the reflection of the room behind you. You want to shout and scream at [him] now, begging [him] to give you your body back, for [him] not to do what you know comes next, but you can’t- you can’t stop turning back around, you can’t stop yourself touching the surface of your mirror one last time and, smirking, stride out of the room. You mimic your body exiting out of sight of the mirror’s edge, and then... then you mimic a grey, empty room. Staring back at you hollowly, inert and empty. Listening to a metal door shutting behind you with a terrible finality.

With your body and brain full of memory of how to defeat demons, coupled with [his] own knowledge and thirst for revenge, your impostor surprises Lethice and manages to destroy her, taking her place and ruling the mountains and beyond with a mania born of horizons and insanity she never knew. You know all this because [Name] is true to [his] promise not to inflict the same suffering [he] endured upon you, and you don’t have to stand in the mirror room for very long (although being a deserted storage chamber, you quickly learn, makes a mockery of concepts like "very long"). [He] has your glass prison brought to [his] lavish inner chambers and installs you there- nailed to the ceiling above [his] bed, specifically. From your vantage point you mimic [his] orgies, each more deranged than the last. You experience sensation even the doppelganger [him]self never knows, because you are forced to embody everything in the room. Not just every slave girl, boy and favored demon there, every bulging prick and tight, eager hole, not just your old body bucking, slithering and glorying in it all, but every dildo, butt-plug, whip, bead, chain, every satin sheet upon which soft flesh is urgently pressed. You encompass everyone’s thoughts, the slavering succulence of total submission, the coursing power and glory of [Name]’s maddened domineering, every mind-wiping orgasm and sensation bordering between screaming pain and ecstatic pleasure is yours to endure. 

You quickly go completely insane, just like your bodysnatcher did, although not in a way [he] ever knew. You will never be able to express that insanity though. Every hour there is a new scene of complete depravity for you to reflect, personify and act out. A demon’s dearest wish - an eternity of constantly changing, mind-boggling sex - is your final fate.[do fx gameOver()]

<<<SCENE>>>
---
id: "drider_incubus_scenes.encounter_drider_incbutt"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:23"
todo: 0
---
The door swings freely from the slightest touch, allowing you to push the well-worked portal open with ease. The view is astonishing. An open chamber big enough to house your entire village stretches away, filled with cavorting, glistening slaves of all shapes and races, locked in displays of unending, licentious delights. Lethice’s throne rises above it all, located at the back end of the room - the peak of this plane’s perversion. The corrupt queen hasn’t noticed you yet, but an eight-legged spider-man has, turning from a captive bee-girl with cruel pleasure in his eyes.

*"Whoah there, Champion. Did you really think you could waltz into Lethice’s throne room unopposed?"* He clicks his teeth, almost chittering. *"I’m going to beat you. I’m going to bind you. And I’m going to drop you at her feet and bask in the glory of watching her transform you into a mindless, rutting beast."* He skitters closer, abandoning his captive and raising a spear, malice glittering in his eyes.

The torchlight glitters on his coal-black skin, revealing another captive - this one strapped to his humanoid half’s middle. She’s a typical goblin by the looks of her, presently impaled on a writhing, demonic shaft that sprouts from where the drider’s chitin transforms into skin. He seems to pay her no regard as he advances. *"Why not surrender and spare your tender flesh from my spear?"*

As if. Looks like you’ll have to fight past him.[do combat DriderIncubus]

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:34"
todo: 3
---
The floor of Lethice’s throne room isn’t as cold as you would have thought against your[if (0)] wounded[else] flushed[/if] cheek.[if (0)] You don’t even remember dropping. One moment you were fighting an eight-legged demonic aberration, and the next you were face-down on polished granite, your head throbbing.

Kinariel’s insectile legs clatter noisily as he circles you. *"I told you this would happen. It would have been better if you hadn’t struggled. The Demon Queen does not like her prey to bear bruises from capture."* He clicks his jaw closed in consternation. *"There’s no helping it, I suppose. Cease your struggles and accept your fate."*[else] You were too turned on to care when you started slinking down to the polished granite.[if (!(player.weapon.isNothing))] Your [weapon] clattered dully next to you, forgotten next to your all-consuming need.[/if]

Kinariel’s insectile legs clatter noisily as he circles you. *"A shame you resisted. I do regret driving you to such a state. The Demon Queen prefers to do so herself, you see."* He clicks his jaw closed noisily. *"Cease your squirming. If you ever want to orgasm again, you’ll need to earn the reward from *her*."*[/if]

A sound somewhere between a hiss and tearing fabric follows the declaration from above and behind you. Those menacing legs curl beneath your hapless body and spin you with dizzying speed. You try to struggle, but your [legs] are pinned together by something, bound up in some kind of inelastic fabric that might as well be coils of steel. You look down and immediately wish you hadn’t. The lower half of your body is already wrapped in white fibers spun from the drider’s arachnid half. The wrappings creep higher with each casual spin of your body.

You’re surrounded by a cage of ivory webbing before you know it. The ends stick to your neck irritatingly, but thankfully the demonic drider did not choose to envelop your head. You couldn’t[if (0)] breath through such a thick covering.[else] pant needily under such a thick covering.[/if] If only you could move!

Kinarial easily passes you to his human hands, tucking you under a shoulder[if ((!(isTaur()) && !(todo("player.isDrider()"))))] and across the top portion of his spidery back[/if][if (todo("m.goblinFree"))] while his goblin slave remounts his dick[/if]. *"I must confess, I wondered what Lethice would choose to do with such a prize. Would she try to turn you into a loyal demonic footsoldier or break you into a beast of burden, suitable only to serve our whims and salacious desires?"* He skitters through the throng of spectating demons. *"Time to find out."*

A deathly silence falls over the assembled corruptors and their slaves, while you are carried to the throne at the end of the hall. A gigantic minotaur and his big-breasted cow-slave even make way for Kinariel.

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_ii"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_iii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:74"
todo: 0
---
The way you’re being held, you can’t get a proper look at the Demon Queen. You can barely see anything past the dick-mounted goblin’s heaving tits and slow-grinding body, and what you can see is mostly floor, a little bit of throne, and petite pink feet with black-painted nails. Those toes wiggle happily. The owner clicks her heels together, revealing bone-spikes that keep her soles arched like high-heels.

*"I must say, I’m surprised, Kinariel. I did not think you’d manage to vanquish such a troublemaker all by your lonesome."* Long-nailed fingers dig into your chin and twist your head around for a better view. *"And I’m disappointed. I had hoped you would prove a decent challenge. It has been so long since I’ve gotten to let loose in a fight."* She tuts at you. *"Such a shame. Still, you have the aura of a breeder about you. You may yet serve me. Kinariel, put [if (gender() != 2)]him[else]her[/if] down."*

*"As you wish my Queen,"* the handsome drider responds with a bow low enough to click his horns against the floor. He drops you at the same time, leaving you to hit the ground heavily. *"Is there anything else I can do for you, Mistress?"*

Lethice’s voice lilts pleasantly. *"No. The offer and your service are appreciated. Once I finish with this one I shall see you suitably rewarded. You will return to your people a king."* A weighty pause hangs over the assembled demons. *"And if you like, you may have first pick of the slaves from Tel’Adre once the invasion is over. I understand you had designs upon a pair or fox-girls."*

*"You are most gracious my Queen."*

*"Indeed I am."* Soft fingers stroke your hair. *"You are free to go, Kinariel. I will send word for you shortly."*

The bowing demon lord’s shadow falls across you. You can’t see much, but you swear he’s smiling. He skitters away with astounding rapidity after three or four seconds, leaving you alone with the Queen of Corruption, Lethice.

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_iii"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_iv"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:90"
todo: 1
---
Your bindings are cut from you by something short and sharp, the point pressing hard enough that you worry it will score your [skin][if (todo("player.hasCoat()"))] through your [skinFurScales][/if]. It doesn’t. Lethice is too skilled to physically damage what she sees as her future property. To think, you believed you’d be able to defeat her all by yourself, and now you’re on the floor, unable to stop her from handling your supine form as she will.

The webbing falls away, and a firm hand rolls you to your back for your first good look at your captor. She’s beautiful. You want to hate her. You want her to be an ugly, wretched hag, but she isn’t. Her face is perfectly proportioned and topped with luxurious purple hair. Curling demonic crowns grow from her temples like two halves of a majestic, white crown while smaller, nubbier growths protrude cutely from her forehead.

Her eyes capture your own inside their inky, black-rimmed depths, stopping your searching gaze from wandering any farther down her form. They’re beautiful and terrible, like the eyes of a great hunting beast, yellow and vertically split. When you look into them, it’s obvious that you’re seeing a predator - something whose entire purpose is preying upon mankind[if (isRace("HUMAN", 1))], no matter how mutated[/if]. You’re drowning in those infinitely deep eyes, aware for once that even a champion cannot hold a candle to an immortal devourer of souls.

The pink-skinned queen lazy jostles her chalice of pink crystals, nodding. *"You see now, don’t you? The truth of it... You never had a chance against me. Your foolish crusade was as unimportant as the scrabbling of an ant, destined only to carry you to your inevitable fate."* She smiles a smile that never quite reaches those ink-wrapped eyes of hers. *"Now that you’re here, I can begin your education."*

You want to deny her, desperately so, but she’s right, isn’t she? Your elders sold you out to the demons. For all your fighting and struggling[if ((player.cor >= 50))], you’ve let yourself become corrupted[else], you’ve been sorely tempted by the rampant corruption of these lands[/if].[if (status.FactoryOverload)] You couldn’t even save one of the last pure spirits in this place, Marae.[/if] It’s only a matter of time until Tel’Adre falls,[if ((flag.FARM_CORRUPTION_STARTED == 0))] Whitney’s farm is consumed[else] Lethice thanks you for preparing Whitney’s farm[/if], or worse. You go limp, defeated[if ((player.lust >= 90))] and horny[/if], but unwilling to admit as much to your long-time foe.

*"Good [if (gender() != 2)]boy[else]girl[/if]."* Lethice strokes your hair, ignoring the tears at the corners of your eyes. *"You deserve a reward I rarely give."* She breaks your gaze, allowing you to watch her lift long black skirt, almost like something a nun would wear, if a nun had holes cut in the top to display her rigid, pierced nipples. Higher and higher, the fabric ascends up her perfectly smooth legs until a dewy, pink slit is revealed. *"You will be permitted to lick me as a free [if (gender() != 2)]man[else]woman[/if], before you go in the submission tanks."*

You look back up at her in shock, accidentally meeting her gaze once more. It’s even easier to fall into her trapped eyes than the last time.

*"If you do a good job, I’ll instruct them to maintain as much of your personality as possible."* Lethice’s voice rings with as much truth as it does authority. *"Displease me, and you shall be an empty-headed husk, fit only for reproduction."* She giggles, *"But there’s no way a *good [if (gender() != 2)]boy[else]girl[/if]* like you would fail to please, is there?"*

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_iv"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_v"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:121"
todo: 0
---
Lethice’s will presses on you like a physical thing.[if ((player.cor < 50))] No matter how repugnant the idea of eating her out might have seemed a moment ago, you find your thoughts increasingly turning to her pussy.[else] No matter what objections you might have had to the idea, you’re too horny to make even a token effort at resistance.[/if] What will she taste like? She’s a demon; it could be anything. Her pussy could be flavored with the sweetest strawberries or contain flavors your mortal tongue could barely comprehend.

You struggle up and wipe the drool from the side of your mouth. When did that start?

*"Oh, look at you, on your knees and drooling. You flatter me, Champion, you really do."* Lethice spreads her lips. Wetness drips from them in thick rivulets. *"See? You’re getting me all wet."*

She’s way wetter now than she was a moment ago, and[if ((vaginaCount() > 0))] judging by the way your [armor] is clinging to your crotch, she’s not the only one.[if (flag.SILLY_MODE_ENABLE_FLAG)] You could probably drown someone in your panties.[/if][else][if ((cockTotal() > 0))] judging by the way pre is pouring out of your [cocks], she’s not the only one.[else][if ((player.lust >= 95))] judging by how much you’re salivating, she’s not the only one.[else] judging by how hot your [skin] feels, she’s not the only one overcome with randiness.[/if][/if][/if] With each droplet that spills from her feminine crevice, your curiosity and instinctive desire spikes. The splatter of a droplet on the floor is like a lightning bolt of erotic energy to your brain.

You do the only thing you can when kneeling before a demon queen’s dripping snatch. You moan and extend your tongue, leaning forward with rapacious hunger. Lethice’s eyes slip away, and your gaze is filled with her puffy mons and purple-flushed lips. The dribbles journeying down her legs seem to slide against your very soul. The pink center of it all beckons for you to touch it, to taste it. Your [legs] quiver as you close in.

The smell hits you first, warm and sweet as apple pie yet perniciously and overwhelmingly sexual. You can’t really describe it. It’s beyond the scope of your understanding, and you have the feeling that if you smelled her a thousand times you still couldn’t adequately describe the sublime aroma of her perfect, blossoming cunt. There’s something inherently </i>wrong<i> about how good it smells, inhuman even, but you want more all the same. When you finish, you’re going to want more. Her scent is a whip that flagellates your better reason until it retreats into the darkest corners of your mind like a beaten dog.

You don’t try to wipe the drool from your chin this time. You close your eyes to better focus on the wonderful sensations she engenders in you. A single thought of concern surfaces only to be swiftly locked away by your rampaging need.

Your tongue fizzes on contact with her ambrosial quim, tastebuds seeming to detonate like fireworks tossed into a bonfire by a careless hand. It doesn’t taste like strawberries, and it damned sure doesn’t resemble an apple pie. It’s something else, wet and syrupy, clinging as thickly to your soul as to your tongue. You surge forward on wings built of naked, demonic desire, determined to have as much of her in your mouth as possible, to taste every fold, savor every drop, and devour the fruits of your sinful labors.

Lethice giggles like a girl with her first lover before transitioning into full-bodied moans. Thunderous applause rises around you, and though the locked-away part of you wants to feel shame, the pussy-licking whore slavishly worshipping Lethice’s cunt thrills at the compliment. You noisily slurp and suck, determined to please your audience as well as the source of the sensuous nutrients you deserve.

Your cheeks, nose, and chin soon gleam with excess lubricant. You look up with feverish eyes, aware of how you must look and yet incapable of caring. Your [tongue] slithers around her gumball-pink clitoris, making the Corrupt Queen shudder and buck against your face. Then, you slip your oral muscle deeper into her crevice and seal your upper lip against her swollen nub. The ensuing moan is loud enough to make your ears ring.

A river of honey gushes into your mouth, splashes off your tonsils, and runs down your hungry maw. The pink lips gently flutter against your mouth as you double-down on Lethice’s clit, sucking gently upon it while rhythmically spearing your tongue deeper into her quivering folds. Your body quivers right along with hers; you can taste her ecstasy like a physical thing, absorbing her pleasure into yourself through a wildly thrusting tongue.

You smell pussy, you taste pussy, and you shiver through the vicarious bliss until the echoes of ecstasy have you pushed to the edge of your endurance. Your mouth slackens as Lethice grinds against it. Your voice rises into a screaming moan, an imperfect clone of her demoness’s own orgasmic exhortations.[if ((cockTotal() > 0))] Your [cocks] spurt[if ((cockTotal() > 1))]s[/if] uselessly into your [armor].[/if][if ((vaginaCount() > 0))] Your [vagina][if ((cockTotal() == 0))] drenches your undergarments[else] mixes right in with all that waste cum[/if].[/if]

You feel like a guitar string being tuned tighter and tighter, vibrating at a higher and higher pitch of pleasure until it’s about to snap.

Lethice’s hand abruptly pushes your forehead away before you shut down entirely, and even then, you lie on the floor, tongue extending to hunt for more.

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_v"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_vi"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:180"
todo: 0
---
You come to when a pair of demonic minotaurs loop their furry arms under your elbows and begin to drag you away. Lethice is watching with hunger in her inhuman eyes. Her dress has been lowered, but there’s no hiding the puddle your efforts created beneath her. Your jaw aches from the effort. Just how long were you eating her out?

Exhausted, blissful sleep claims you before you leave the chamber.

<<<SCENE>>>
---
id: "drider_incubus_scenes.spooderbutt_gets_a_new_cock_sleeve_vi"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:191"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]True to [his] words, Lethice conquered Tel’Adre that same year, and the rest of Mareth fell in short order. The Champion came to understand the truth of Lethice’s words[if ((vaginaCount() == 0))], and after being outfitted with suitable genitalia,[else] and[/if] served in the breeding pits, endlessly fornicating to maintain an army of expendable imps.

The Dark Queen did not forget her favorite prize. At least once a week, time permitting, she would visit the former champion and allow [him] to tend to her endless, corrupted needs. Hours would pass with little more than the friction of a tongue against a slick slit, and the former champion had never been happier.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "drider_incubus_scenes.beat_the_spooderbutt"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:208"
todo: 4
---
[do flag DRIDERINCUBUS_DEFEATED = 1]**New scene is unlocked in 'Recall' menu!**

*"No!"* the corrupted drider cries before collapsing to the floor, writhing widly. He’s too aroused for any kind of proper coordination[if (!(todo("m.goblinFree")))], but he pushes the goblin off his cock all the same[else], but he grabs hold of his cock all the same[/if], masturbating like wild. *"H-h-how could a mortal stand against Lethice and win? H-h-how!?"*

A thudding voice somewhere between an avalanche and a rockslide answers, laughing, *"Not Lethice, but certainly you. You never belonged here, Kinarial."*

Another voice, this one high-pitched, agrees, *"Well said."*

Silence hangs over the assembled demons and their playthings for a pregnant moment. The female voice - Lethice’s - adds, *"Go ahead, Champion. Claim your reward if you wish. I would delight in seeing what kind of lover you are."*

[if (!(todo("m.goblinFree")))]The goblin slowly separates from her fallen master.[else]The goblin drops to her knees.[/if] Her eyes are full and luminous. She laces her fingers together and begs, *"Please don’t kill Mitzi, Champion! She can be yours."* She drops to her hands and knees, crawling toward you. A petite hand tugs at your [armor]. *"Mitzi will be a good slave."*

Mitzi[if ((cockTotal() > 0))] wiggles her[if (todo("m.goblinOiled"))] oiled-up[/if] butt at you[else] unspools a three-foot long tongue from between her plump lips[/if], winking. *"Be mitzi’s [master], and mitzi will help you!"*

It looks like the demons intend to let you relieve yourself of any lusts you might have. You’ve got a willing goblin right there, but Kinarial may be of use as well...[do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.drider_defeat_menu"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:262"
todo: 0
---
[do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.after_driderbutt_fight"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:299"
todo: 0
---
[do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.kill_drider"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:304"
todo: 0
---
You laugh at Lethice and the goblin. *"This is all the reward I need."* You press your[if ((player.lowerBody == 5))] heel[else] [foot][/if] down on the corrupted drider’s neck until you hear a sickening ‘pop’. He doesn’t move after that.[if (perk.Purifier)][do fx purifyDemonBonus()][/if][do flag DRIDERINCUBUS_KILLED = 1][do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.fuck_mitzi"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Recruit Mitzi", "goto": "drider_incubus_scenes.recruit_mitzi"}, {"label": "Next", "goto": "drider_incubus_scenes.drider_defeat_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:318"
todo: 0
---
[do flag MITZI_FUCKED = 1]You shrug and start stripping out of your [armor] while you have the chance. Demons aren’t exactly known for their trustworthiness, but she’s doing this as a show of strength. Resorting to trickery to beat a simple mortal might lower her subordinates’ opinions of her. If there’s one thing you’ve learned to count on with demons[if (flag.SILLY_MODE_ENABLE_FLAG)] and smut writers[/if], it’s hubris.

Mitzi gapes at the sight of your [cocks] springing free. Her master looks on, stroking his own with a forlorn look in his eyes, unable to stop jacking it even when you’re about to claim his playtoy as your own.

*"You like that?"* you ask the goblin, pivoting to swing your [cock biggest] under her nose.[if ((cockTotal() > 1))] *"Or maybe this one?"* You grab your[if ((cockTotal() == 2))] second[else] smallest[/if] dick and shake it at her.[/if]

The green-skinned girl shivers. Her knees audibly knock together from the rich, musky scent your maleness[if ((cockTotal() > 1))]es[/if] exude. Biting her lower lip, she meekly nods. Her breeding instincts, augmented by demonic magics, must be going wild. The only thing keeping her from jumping your dick this very second is her ingrained submissiveness. Her eyes are wide and pleading, backed up by a high-pitch whine from somewhere inside her throat. Mitzi rubs between her legs, instantly soaking her fingers with incredibly liberal secretions. *"...yesssss. Please... fuck mitzi."*

You grab a lock of purple hair and pull the mindbroken goblin’s face against your [cock biggest], smearing her cheek with your pre-cum, leaving her skin glistening with fuckscent. She doesn’t protest or complain. Instead, she grows more aroused by the second. Flushing hot, her face radiates heat and desire. Her nipples are as thick as pencil erasers and hard against your roving palm. She can’t even stop her pussy from absolutely drizzling. The off-beat spattering of cunt-juice on the floor is music to your ears.

Mitzi licks her purple-painted lips a few times and opens wide, her bright-pink organ laid out like a landing strip for your pre-oozing sex-engine. You’ve seen some slutty goblins in the wild, but none have managed to look quite so brazenly whorish as this demonic pet. Her mouth looks made for sucking dick, capped with lush angel-bows under a layer of fuck-me paint. Her breasts are huge and shapely without a hint of sag. Even her pussy is primed for fucking, so plush and full that it’d feel like it’s kissing your crotch while you take her.

You lay your pipe across her salivating tongue, but as you’re admiring the sight of it there, backlit by hungry goblin, she pulls it inside, wrapping you in the tight heat of her hungry mouth before you can possibly react. Mitzi’s cheeks hollow from establishing a fevered suction. Her eyes flick up, meeting yours while she gently begins to bob back and forth, establishing a gentle, face-fucking rhythm that soon has you freely dribbling condensed anticipation onto her constantly wiggling tongue.

There wouldn’t be a need for you to move, if you didn’t want to. You could let mitzi work your [cock biggest] for hours[if ((biggestCockArea() > 100))], her throat bulging with its unholy size[/if], polishing your knob perfectly. You’ve no doubt she could bring you off quicker if she wanted to, but the little sex slave is treating this blowjob like a job application; she wants to make you last. She wants to make you wallow in pleasure until it becomes so overwhelming that you would fountain even without the back-and-forth bobbing of her head.

You don’t have the time to let her treat your cock like an oral gymnasium, and you certainly didn’t want to make do with a blowjob when the real deal is on the menu. Grabbing her by the scruff of the neck, you pull the gasping creature off your [cock biggest]. A purple ring is evident on the bottom third of your prick, rubbed off by the immaculate seal her puffy cockpillows left behind.

*"D-did Mitzi do bad?"* The goblin looks like she could cry. The girl must really, really love cock.

*"No,"* you answer. *"I’d just rather fuck you right now."* You guide her down onto her hands and knees. A spaded tail flicks back and forth above her full moon. She’s definitely sampled a few bottles of succubi milk.

Mitzi’s elfin ears perk right up at your words, and she even[if (hasBalls())] wraps her tail around your [sack], giving eager little tugs.[else] wraps her tail around your [leg], giving you eager little tugs.[/if] She doesn’t need to pull you in - you can handle that all on your own. Grabbing her petite waist one-handed, you pull her down onto your [cock biggest] using your free hand to keep your aim true.

Knowing that a girl’s pussy is overflowing is one thing; experiencing the sodden reality is another. Her pumped-up petals kiss your [cockHead biggest], slowly giving as you try to thread yourself between them. Ribbons of wetness run down the underside of your [cock biggest], thickening the longer you’re in contact with the fountaining love-slave. The obscene plushness of her labia majora actually holds you back, but at a certain amount of force, they bow around you, allowing you to slip your first few inches into Mitzi’s silken vice.

With what she looks like on the outside, falling somewhere between high class call-girl and short, stacked succubus, you expected her slit to be equally pleasing. The slippery, heated heaven into which you now sheath yourself is beyond any expectations. She feels molded to you, her entrance designed to welcome cocks deep inside its deepest recesses. Even compared to other goblins and succubi, Mitzi’s cunt is exceptional. Her silky folds squeeze down on you the further you thrust in, tending to your budding pleasure with excess of slickened sensation.[if ((biggestCockArea() > 250))]

The best part is that she doesn’t seem to care about how enormous the cock you’re forcing into her is. Her belly is bulging out, displaying an imprint of your [cock biggest]’s shape, and all she does is moan harder. The muscles of her girlcum-drizzling slit never stop squeezing you encouragingly, demanding that you bury the whole thing inside.[/if]

[if ((biggestCockArea() <= 250))]Bottoming out[else]Filling her with as much as she can take[/if] is too much for little Mitzi. Her slender arms buckle, dropping her onto her tits. Her head lays sideways against the floor, her exquisitely long tongue hanging out, drooling. She’s not really talking anymore, just kind of idly grunting with every movement you make. Her brain cells are either too busy controlling the fluttering muscles in her cunt or routing pleasure signals to form cogent thoughts.

You don’t see any point in giving her any warning. Grabbing hold of her plump ass with both hands, you pull yourself back until she’s almost entirely empty. A disappointed little mewl escapes her lips. Then, you thrust back in, letting your veiny mass revel in its slick back-and-forth journey. Your [cock biggest] twitches happily within the living dicksheath, dumping a few hot globs of pre-seed into her furthest recesses with every pump.

The demons in the area have either gone back to their own hedonistic pleasures or started masturbating to the show you and Mitzi are giving. Kinarial isn’t even visible anymore. There’s only a puddle of cum amongst a few discarded webs where you left him. You’ve missed your chance to deal with him permanently, but who cares? Lethice isn’t too far away, and you’re getting the fuck of a lifetime.

Just looking at the goblin’s smiling face as you smear it back and forth through puddles of demon-cum has you almost ready to go off. You swat her cushy heiny in between rapid-fire thrusts, wondering if you should keep her while your orgasm rises up like a slumbering beast.[if ((fn("camp.companionsCount") > 0))]

Your other follower[if ((fn("camp.companionsCount") > 1))]s[/if] wouldn’t mind having a well-practiced goblin cooze around, would they? You certainly wouldn’t.[else]

You certainly wouldn’t mind having a well-practiced goblin cooze around. She’s too obedient to be a problem.[/if]

[if ((player.cor <= 33))] You could even try to help her cope with her excessive sexual desires, maybe see what she’s like when she doesn’t want to be plugged with dick.[/if] There’s no harm in waking up with a sexpot milking every drop from your [cocks]. You’d be way more resistant to the demons that way.[if ((cumQ() >= 15000))] The thought that you produce cum far too fast for that to matter doesn’t even occur to you.[/if] Maybe she’d even give you some daughters. You could raise up an army of petite greenskins to rebuild the land.

The thought of Mitzi, pregnant with a half-dozen of your daughters, riding on your dick in the morning flips your switch. You couldn’t stop yourself from cumming if the entire council of elders were there scolding you.[if ((flag.PC_FETISH >= 1))] Actually, that thought’s probably just going to make you blow that much harder. Damn you, Ceraph![/if]

With another victorious slap on Mitzi’s ass, you bottom out.[if (hasBalls())] Your [balls] quake, pulling your [sack] taut against your body as they disgorge their creamy relief.[/if] You hold yourself there, pumping incessantly against your chosen cum-dump. Her face radiates absolute bliss. Goblins must have some kind of sense of when cum is splattering against their cervix, because you’ve never seen Mitzi happier, not even when she was mounted on her drider lord’s dick.

Pulling out[if (hasKnot())] with a wet sounding pop after solid knotting[/if], satisfied, you grab your [armor] and consider your options. Mitzi is still laying there[if ((cumQ() >= 5000))] with a cum-pregnant belly[/if][if ((cumQ() >= 1000))], spooge dripping down her thighs from her overfilled snatch[/if]. She’s slowly rousing back to consciousness, but do you really need a goblin distracting you? You could tell her to wait for you outside, or forget about her and move on.

<<<SCENE>>>
---
id: "drider_incubus_scenes.recruit_mitzi"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:399"
todo: 0
---
You give Mitzi a friendly pat once she’s ready to go and tell her to wait for you outside.

She beams ecstatically and bows. *"Thankyousomuchyouwon’tregretthis!"*

The excitable thing is gone the next moment.[do flag MITZI_RECRUITED = 1][do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.mitzi_eats_pussy"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.mitzi_eats_pussy_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:410"
todo: 0
---
You shrug and start stripping out of your [armor] while you have the chance. Demons aren’t exactly known for their trustworthiness, but she’s doing this as a show of strength. Resorting to trickery to beat a simple mortal might lower her subordinates’ opinions of her. If there’s one thing you’ve learned to count on with demons, it’s hubris.

This goblin, like most of her kind, is obsessed with cock[if ((cockTotal() > 0))] and while you do have one for her to lavish her attention upon[else] and while you may lack such bulgy organs[/if], that tongue you saw is just too much to pass up. You spread your legs[if (hasBalls())] and lift your balls before[else],[/if] stretching your cunny with a pair of fingers. *"Get over here and put that tongue of yours to work; if you do a good job, maybe I’ll take you away from here"*

*"Mitzi is the best slave, you’ll see."* The little love-slave crawls her way to you, her eyes locked on your [vagina]. Her tongue slithers from her plump lips down... and down to her pillowy tits, wrapping around one sinfully thick nipple. The extensive organ flicks to the other, repeating the action before retreating into her smiling mouth. Mitzi’s small hands slide up your [hips] as she leans in to plant small kisses up your inner thighs. Her eyes look up at you, mesmerized by the sight of your horny slit as only a sex-addled slut can be.

The little greenskin tart worshipfully licks and kisses her way up your body, inching closer and closer to the nexus of your sexuality. You grin down at her and run your hands over her head, your fingers threading through her purple hair as you guide her closer and closer. Just another inch, so close you can feel her breath against your [vagina]. You bite your lower lip in anticipation as you pull her in the final distance and press her pillowy lips against your nethers.

The simple contact of flesh is the final straw for the barely restrained goblin, her lips seal against your cunt in a lewd kiss, her tongue lashing out to lick along your oozing entrance before darting inside like a serpentine tentacle. The sudden penetration brings a moan of pleasure to your lips as your nerves light up with delicious fire. You grip your playmate’s head tighter and pull her against your crotch. The goblins lips mash against your cunt, her tongue making love to the horny hole as her hands clutch at your hips. She delves deep within you, her writhing tongue slithering back and forth, sliding incessantly against every surface it can get at.

Eager to please you, Mitzi lets out a whorish moan, her plump lips pressing harder against your entrance as she plunges her tongue into your body, thrusting the thick oral tentacle like a rutting lover. The tip teases your cervix, ticking the entrance to your womb at the apex of each deep, ecstatic plunge. Your legs quiver under the pressure of your sexual need. Your lips part in throaty moan; your own tongue darts out to lick your parched lips as you hold your little lover against you, forcing her to please your feminine sex.

Mitzi might as well be a creature born of sapphic desire. She doesn’t show any sign of needing to breath or talk. It’s like her whole world is composed of vaginas, clits, and the fluids within. Her single mindedness is reflected in the motions of her unholy tongue, prowling around every sensitive fold to press on the most sensitive nerves, channeling your[if ((wetness() >= 3))] copious[/if] lubrication down the crease in the middle of pussy-pleaser to collect in her mouth.

She swallows noisily, making sure you can hear the sound of her gulp.

It’s too much. You drop down to the ground, [legs] spread, never letting go of the enthusiastic goblin’s hair on your way down. Her own tits cushion the fall just as your tingling netherlips muffle her sounds of surprise. If anything, the change in locale makes her even more determined in the motions of her tongue. She flexes the whiplike organ in ways that make your eyes cross and your [nipples] ache.

Your fingers slowly drift from her hair as the pleasure mounts, finding their way to your unmolested chest. There, they do their damnedest to augment the ecstasy radiating out from your core, supplementing it with none-too-gentle tugs on your [nipples] and eager fingering. You moan again, whorishly declaring your love for the emerald slut’s tongue for anyone who’s listening to hear. Her twinkling eyes watch you excitedly while her tongue shifts its frenzied licking, bending up and out to encircle your [clit].

You melt against your body’s own lava-hot sensations, incapable of controlling your own motions, aware that you’re [hips] twist and thrust against Mitzi’s oral onslaught but unable to do anything but ride it like a ship caught in a tsunami. Somehow, the pleasure continues to grow inside you, stoked by the perpetual slithering of the goblin’s tongue, fed to the blissful beast now possessing your form. Your sweating body writhes like so many nearby demons, gradually going limper and limper until you can only manage a few exhausted twitches.

<<<SCENE>>>
---
id: "drider_incubus_scenes.mitzi_eats_pussy_ii"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Recruit Mitzi", "goto": "drider_incubus_scenes.recruit_mitzi"}, {"label": "Next", "goto": "drider_incubus_scenes.drider_defeat_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:444"
todo: 0
---
When your vision clears, Mitzi is sitting on your lap and gently massaging your [chest]. Only a few seconds have passed, but the nearby demons seem closer than you remember. You push the slut off and rise up onto your [feet], well and truly sated.

*"What should Mitzi do now, [Master]?"* The harlot with the too-long tongue asks, licking her lips. *"Want another cum?"*

You don’t have time to join in on the debauchery here, but you’ve got to come to a decision about this goblin now. Otherwise, she might distract you while you confront Lethice. Do you tell her that you’ll keep her and send her back to camp?

<<<SCENE>>>
---
id: "drider_incubus_scenes.titfuck_mitzi"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Quick", "goto": "drider_incubus_scenes.titfuck_mitzi_quick"}, {"label": "Slow", "goto": "drider_incubus_scenes.titfuck_mitzi_slow"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:456"
todo: 0
---
You grin at the goblin and push your [armor] out of the way to expose your [cocks], explaining that you’d like to see her please your [cock biggest] with her tits before you make any decisions about taking her as a slave of your own. After all, her and her master are responsible for your current, rigid state[if ((hasBalls() && (player.lust >= 75)))] and too-full feeling balls[/if]. It’s only fitting that she make recompense for the irredeemable demon’s actions.

Mitzi wastes no time in dropping to her knees and half crawling, half waddling over, her hard, purplish teats dragging on the ground whenever she tips too far forward, making her sweat-oiled breasts jiggle and bounce against one another. She blushes deeper from the stimulation, leaving a trail of fuck-me-juice on the floor behind her. When her nose finally reaches [oneCock], she nuzzles against it, kissing softly against the veins while her nostrils flare excitedly.

*"Ohhh, it really needs a good cum, doesn’t it?"* Mitzi purrs after one particularly slobbery kiss. *"Do you want Mitzi to make you squirt fast or slow? She knows you’re in a hurry."* The goblin wraps both her small hands around you and gently strokes. *"Please [master], tell Mitzi how."*

She thinks she can get you off fast and let you return to your mission, but is also offering to make love to your [cock biggest] until the pleasure gradually overwhelms you. Which do you prefer?

<<<SCENE>>>
---
id: "drider_incubus_scenes.titfuck_mitzi_slow"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "drider_incubus_scenes.titfuck_mitzi_slow_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:472"
todo: 0
---
A quick look around the assembled demons confirms your suspicions. They’ll be too busy getting off to the show to interfere. *"Nice and slow, please."* You grab her by her mane of purple hair and press her face more firmly into your dick. *"Milk out every drop. There can’t be a single squirt left for the demons or their cronies."*

Mitzi coos delightedly, *"Oooh, you’ll be sure to take Mitzi now! Your dick will love Mitzi after this!"* She kisses your [cock biggest] with inflated lips so pillowy you could lie down on them for a nap. Her thick-painted, purple gloss allows them to slide up and down with the briefest nod to friction, planting wet, slobbery kisses across the underside. Your [legs] go weak, to say nothing of your grip on her hair. She slides out of your nerveless fingers as you try to stay upright, giving her full range to please your phallus, feeling her tongue uncoil to coat the trunk in enough spit to dilute a goo-girl.

You moan. There’s no point in holding it in, not here, surrounded by demons engaged in acts so lascivious they make a tit-fuck look like meditation. Even if you wanted to, you doubt you could resist the sheer carnality of this place, the way it reeks of sex, the very walls embedded with the sights and sounds of drizzling slits and turgid, cum-hosing boners.

*"Don’t cum, [master],"* the greenskin slut pleads, *"You have to cum slowly. Mitzi promised."* She deftly wraps a hand around your base to steady your quivering[if ((biggestCockArea() <= 20))], tiny[/if] tower of meat[if ((biggestCockArea() <= 20))], nearly obscuring the whole thing[else][if ((biggestCockArea() >= 100))], barely able to support it[/if][/if].[if ((cockTotal() > 1))] She keeps the other[if ((cockTotal() > 2))]s[/if] angled out of the way, though from time to time she favors[if ((cockTotal() == 2))] it[else] them[/if] with a gentle, encouraging stroke. Her attention remains fixated squarely on the largest.[/if] *"Though she’s never made someone come with kisses before..."* Mitzi brushes purple-dyed hair from her eyes and bends down press her lips against your [cockHead biggest].

The kiss is slow yet searing, a declaration of the kind of sinful dicklust that can only come from a goblin, one whose desire for spunk has been augmented past any modicum of reason by demonic magics. Mitzi’s lips make love to your [cockHead biggest]. They worship it, smacking wetly from her repeated oral forays. Her tongue sometimes slides back and forth across your still-sealed urethra. Other times it roams out on lusty excursions to locate and lick every available vein.

Giggling, the viridian vixen collects your pre-cum on her tongue and spreads it across her puffy, purple cocksuckers until they shine like amethyst, glossed over by your own leaking desire. *"‘Course Mitzi’d never disobey [master]'s command."* She kisses the bare flesh above your insistent loins. *"Only the best titfucks for [master]."*

Arching her back, Mitzi drags her oversized bosom[if (hasBalls())] over your [balls] and[/if] up to either side of your [cock biggest], swaddling it in flesh that feels a little too cushy to be real. Her manicured fingertips press down from either side, tightening her vise until you feel her heartbeat hammering back against your boner, sending pleasant sensations thundering through the all-too-sensitive organ.[if ((hasBalls() && (player.ballSize > 5)))] You dribble yet more pre-cum onto the sweat-shined swells. Big as they are, they can’t quite ensconce your entire length, letting you watch it happen in lurid detail.[else] You dribble yet more pre-cum into her swampy cleavage. You can feel it getting slicker and slicker but can’t quite see it happen. You’ve nothing to go on but the feel against your [cockHead biggest].[/if]

*"You like that?"* a voice somewhere above those two magnificent orbs asks.

Your acknowledgement comes out as half a groan and half a sublime sigh. Rocking back your head, you push your [hips] a bit further forward, properly seating you inside the quaking cleavage.

Mitzi asks, *"Do you want this slow or not?"* She slowly forces her breasts to bounce in pendulous, alternating motions, sliding and squelching around your drooling fuckstick. *"If you hump my tits, it won’t be as good. Promise."* She winks pinching her nipples between her thumbs and index fingers.

You lazily nod and grab a nearby column for support, trying to ignore the obscene artwork that has been carved beneath your fingers. It doesn’t work that well; even you can tell that your hands are brushing dozens of tiny teats and jutting nipples. Mitzi’s look like bigger versions of what you feel, capped with obscene areolae and rigid tips that must be incredibly sensitive. She certainly seems to enjoy them, judging by the way she’s moaning as she massages your [cock biggest].

Little by little, the sensations assaulting you are overwhelming you. The feel of Mitzi’s exquisite tits on you could have you spurting in short order by themselves, but you aren’t by yourself. You’re surrounded by cavorting forms of all manner of sensuality: succubi with over-sized jugs and flawless faces, muscular minotaurs with cocks that may as well be baseball bats, incubi so devilishly handsome that a nun would rebuke her faith for a single kiss, and a hundred more. You see them all. You smell their passion, redolent in the air, pervasive and encouraging. How could you do anything but cum? How could you do anything but paint Mitzi’s ecstatic features in a thick layer of white?

And just like that, the squeezing warmth vanishes, replaced by air that feels a little too cold to be comfortable. Your [cock biggest] hangs in the air, exposed and twitching, on the edge of blowing and yet unable to without a hand from the greenskin.

*"Please,"* you gasp, feeling the moment start to pass. *"I need to cum!"*

Mitzi chews her bottom lip, still caked with a veneer of your juices. *"Nope! You told me to make slow. Besides, everybody knows that [if (gender() != 2)]masters[else]mistresses[/if] say things they don’t mean when they’re all jizz-crazy! The last time I got someone off early, I didn’t get any dick for a whole day!"* She shakes her head. *"Just hold on, and you’ll go off like a cannon. I pussy-promise."*

Pussy-promise? What the hell is that?

*"Oh, you’re ready for more! Yay!"* Mitzi’s plush dick-massagers roll back into place before you can get a word in edgewise, turning your queries into a drawn-out moan. An undercurrent of the electric pleasure you’ve already felt lies beneath this new sensation, enhancing it further. If she gave you a few quick up and down jacks, she could have you frosting her boobs white in seconds, but she doesn’t. She keeps it nice and slow, a gentle massage that slides its way back and forth your entire length.[if ((biggestCockArea() >= 100))] Sometimes she even plants a few more kisses on your [cockHead biggest] or just below. Other times she licks you like a lollipop - at least the parts not buried in bust.[/if]

Your head is swimming. No wonder that drider demon kept this girl around! She’s so good with her breasts that they may as well be infused with black magic, transformed into tanks so overloaded with eroticism that they spark and fizz with it.

The worst (or best) part is that she was right. You’re already feeling better than when you were at your peak. The desire to climax is still there, clawing at the back of your mind, but it’s buried behind a thicker wall of pleasure, numbed by the knowledge that her cutting you off once more might lead to further bliss.

Mitzi’s dusky eyes flick up at you as she works, favoring you with a smile. *"Somebody’s getting into it now, isn’t [if (gender() != 2)]he[else]she[/if]?"* She bounces her boobs around a little faster, thrilling you with more excitement than you can handle. *"Yeah, you’re so close to blowing it, aren’t you?"* She smushes them down on either side, twisting her torso to drag them laterally across your overfull cock, surrounding you in a vortex that threatens to wring every drop of cum from your body. *"So close to just giving in."*

Muscles in your abdomen twitch.[if (hasBalls())] Your [balls] feel like they’re going to burst, clenching tight beneath your [cocks].[/if] The edge is right there. You could go over now - just one hard thrust, and you could do it.

Once again, Mitzi pulls back before you can get there, leaving your angry shaft there to quiver impotently in the air, still webbed to her strings of pre-cum that never seems to run out. Her tits are glossy and wet with a mixture of it and her sweat. She extends one finger, glistening with sweat or girlcum or something else entirely, and gently taps your [cock biggest].

*"No."* She taps it again. *"No cummies yet!"* The purple-haired tart squats in a puddle of her own pussy juices and repeats, *"No cumming for either of us."* Her tongue licks her lips. *"It’ll be so good when we both get off, though won’t it?"* She almost moans the last half of it, rocking her hips back and forth across her heel. A seriously engorged clit bumps and grinds with each pass, threatening to detonate and set off an explosion of bliss in the poor goblin’s brain.

Gradually, the involuntary contractions running through your frame fade, leaving you still hard, still unsatisfied, and still standing there with your dick out in front of the sluttiest goblin you’ve seen[if ((flag.TAMANI_MET > 0))] since meeting Tamani[/if]. Even the breezes feel good on your dick.

You look over where an oiled up succubus with pert C-cups and wide-open pussy is winking at you. It’d be so easy to take her, to sink into the hilt and unload again and again until your [balls] ran dry and your exhaustion overcame you.

Mitzi actually snarls at the corrupted hussy, baring her own miniature fangs. A tail much like the succubus’s own has risen above her head, somehow making the little green girl look larger and more imposing. *"This is **my** cum,"* she hisses, grabbing your [cock biggest] and squeezing none too gently. *"**Mitzi’s new [master].**"*

Amazingly, the demon backs off, fading into the arms of a nearby satyr.

Then her breasts are compressing about you once more, wringing more ecstasy from your [cock biggest] than you knew it could give short of an orgasm. Echoes of your past almost-gasms combine with the swelteringly slick embrace enfolding you, making it difficult to do anything but moan for the miniature slut. Part of you wonders what her pussy must feel like if her tits can wring this much excitement from you. No wonder this emerald treasure has been locked away in Lethice’s throne room.

*"Ohh, someone’s quivering!"* Mitzi announces with delight. *"All hot and sticky in momma Mitzi’s titties!"* She jogs her jugs up and down a little quicker. Your [cockHead biggest] balloons between them, threatening to go off. It’s so much more sensitive than normal, so achingly hard and ready to go. *"It’s building up again, isn’t it?"*

If it wasn’t before, it is now. You can feel your climax crawling through the haze of overwhelming pleasure, your body pushing your spunk closer and closer to the bursting point. If Mitzi pulled off right now, you’d probably still wind up dripping ribbons of the white stuff.

*"Are you going to do it this time?"* Mitzi moans. *"It feels like you might."* Her skin feels so hot against yours, blushing dark from her toes to the tips of her hair. Her eyes are luminous and searching, like she’s as ready to cum as you are. *"Do you think you can hold another in?"* She gives you a quick pump and backs off once more, exposing your pre-oiled length to the air - and her lusty gaze.

It’s twitching powerfully[if ((cockTotal() > 1))] - they[if ((cockTotal() == 2))] both[else] all[/if] are, even the one[if ((cockTotal() > 2))]s[/if] not getting much of her attention[else], flinging ropes of pre against your belly and Mitzi’s face[/if]. You’re so close; you can feel it, can feel that hot load bubbling up your urethra[if ((cockTotal() > 1))]s[/if], on the cusp of firing everywhere. Mitzi’s licking her lips and tugging on her ardor-distended nipples, her jaw open so that you can admire the ridiculous plushness of her lower lip and just how good it would look coated in a layer of virile love.

*"Mmmm,"* the green slut moans. Gingerly, she extends that same wet digit in your direction. It smells heavily of feminine arousal. At some point, she must have found time to rub it around inside her gushing box. Slowly - too slowly - she presses her soft fingertip against the underside of your [cockHead biggest]. *"You’re ready, finally. I could take you over the edge just by exhaling on you, couldn’t I?"*

Gods, she’s right. Your eyes roll back as you nod, the feeling of a single digit against your pulsating shaft taking you to the teetering edge of explosive orgasm.

Mitzi husks, *"Good. Now let Mitzi give it to you."* She drags her fingertip down your flexing urethra, closer and closer to where the cum is bubbling within you, setting off explosions of heat and lust within your mind. A yawning, infinite abyss of ejaculation and relief stares back at you, and can do naught but fall into it. Powerful contractions wrack your body, increasing your desire and pleasure exponentially. You couldn’t stop yourself if you wanted to.

Giggling, Mitzi slips you right back into her dick-slicked tits, wrapping one arm around them to pin your [cockHead biggest] deep inside, buried in so much boob that your [legs] nearly give out from the wondrous sensation. Her other hand briefly reaches down, then diverts upward to fondle a nipple, the feeling of grinding her weeping slit against her own foot enough to bring her off unaided.

Jizz bubbles out of your [cock biggest] in fits and starts, turning the slippery cleavage into a sordid swamp. Bubbles of the white stuff spurt up out the top while runnels of spunk gild the goblin’s middle, pooling in her belly-button. Your [hips] jerk and spasm, forcing you to hump her on instinct, breeding her boobs like a [if (gender() != 2)]man[else]woman[/if] possessed, equal parts amazed and determined to fill them to overflowing.[if ((cumQ() >= 5000))]

Little does Mitzi know just how capable a breeder you are. You fill the space between her tits with a sea of thick goo long before you finish jizzing. Her thighs and dusky slit are drenched soon after, painted in a sheen of ivory. The quivering greenskin recovers from her own pleasure long before you even finish, staring in confusion and delirious desire at the ever-greater quantities of jism you produce. Sliding her cum-slick melons down, she pops your [cockHead biggest] out to drench her face and hair with the last of your issue, greedily catching fragrant globs on her too-long tongue.[/if]

<<<SCENE>>>
---
id: "drider_incubus_scenes.titfuck_mitzi_slow_ii"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Recruit Mitzi", "goto": "drider_incubus_scenes.recruit_mitzi"}, {"label": "Next", "goto": "drider_incubus_scenes.drider_defeat_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:563"
todo: 0
---
When you finally exhaust yourself, your [legs] give out, and you collapse, sliding your still-hard shaft from betwixt those heavenly globes one last time. Mitzi falls away from you in the other direction, breathing heavily and idly masturbating herself with your cum as her lube. Her high-pitched voice moans, *"Keep me, nice [master]!"* or some variation of it again and again.

You sit up, noting that she’s positioned herself so that her lust-engorged quim is spread before you. You could take her for another go right this very moment without anyone batting an eye. Most of the demons are still too distracted by their own fucking.

But... you’ve got a demon queen to face down. If you want to have the goblin as your own, all you have to do is tell her to wait for you outside... Do you keep her?

<<<SCENE>>>
---
id: "drider_incubus_scenes.titfuck_mitzi_quick"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Recruit Mitzi", "goto": "drider_incubus_scenes.recruit_mitzi"}, {"label": "Next", "goto": "drider_incubus_scenes.drider_defeat_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:576"
todo: 0
---
*"Do it quick, if you really can,"* you answer the petite green slut.

Mitzi presses your [cock biggest] against the side of her face and looks up at you, her eyes wide and excitement and lust. *"You’re going to love this [Master]. You won’t be able to resist taking Mitzi home with you after."*

The confident slut rises up, arching her back to bring her pendulous breasts up against your [cocks][if (hasBalls())], her nipples dragging over the skin of your [sack][/if]. Matter-of-factly, she grabs her own tits and pulls them apart, revealing an expanse of green flesh made slippery by her own sweat. [EachCock] sinks right into the welcoming valley a second before she brings her girls back to close around you, enveloping your length[if ((cockTotal() > 1))]s[/if] in slick, soft boobflesh. Her chest feels almost molded to your [cocks], designed to press evenly on every sensitive place. You can’t help but give a little throb of excitement.

The keen little slut picks up on it and flashes you another knowing smile, following it up by dropping to her knees and sliding [eachCock] through her love-pillows until the tip[if ((cockTotal() > 1))]s are[else] is[/if] exposed to her purple-painted lips and drooling tongue. She gobbles [oneCock] up in a hurry, easily wrapping her spit-soaked tongue around its circumference while her cheeks hollow from her near-constant sucking.

You tremble a little bit. You didn’t expect she’d have your [cocks] so hard so fast, and you certainly didn’t expect she’d have your hips quivering and ready to thrust.

Mitzi moves to the next stage of her tittyfuck while you’re still trying to come to grips with the way her tongue curls and presses on the sensitive spot below your [cockHead biggest]. She expertly drags her jugs down, bouncing them off your crotch in order to slide them back up without a second of downtime. Fuck, this greenskin knows how to make a [if (gender() != 2)]guy[else]girl[/if] blow his load!

You can feel the pleasure spasms in your gut starting already, and she’s only been touching your [cocks] for thirty seconds or so! Mitzi mischievously meets your gaze and works her breasts faster, wetly slapping them against your [hips] to a regularly building rhythm. By the time you begin to twitch and moan, her voluptuous tits are a blur of green around your [cocks], but when you start to erupt, she slows to match the orgasmic throbs running through your body, milking you for every drop.[if ((cumQ() <= 500))]

Her lips never leave your tip; she swallows every drop with the kind of pleased expression that can only come from experiencing something extremely fulfilling.[else]

She tries to keep her lips glued to your tip, her throat gulping noisily in an attempt to swallow every drop of your gushing cum, but she just can’t keep up. The volume of spermy fluid pushes her off your [cock biggest] just throwing a tremendously thick rope across her face. She dazedly drools spunk from her purple-painted lips while you coat her hair and face in a mask. Somehow, she looks extremely fulfilled.[/if][if ((cockTotal() > 1))] She only has one mouth, so the rest of your load spills across her bouncing tits, building to a milky froth between the quivering, dick-milking mounds. One of her hands starts smearing it around before you’ve even finished.[/if]

The cock-hungry goblin never completely stops either, attacking your oversensitive member[if ((cockTotal() > 1))]s[/if] with the kind of reckless abandon that could only come from a goblin fuckslave. Your [legs] wobble and [eachCock] bulges obscenely, unsure if it should wilt or start shooting a whole ‘nother load.

Lucky for you, you manage to stumble back before she has you ready to go again. Mitzi bats her[if (((cockTotal() > 1) || (cumQ() > 500)))] cummy[/if] eyelashes at you and pushes a stray droplet of spooge past her puffy cocksuckers, swallowing noisily.

You should probably decide if you’re going to keep her before moving on. Do you want a goblin slave at camp? She could wait outside for you. It’d be easy. [EachCock] tingles with aftershocks, subtly agreeing.

<<<SCENE>>>
---
id: "drider_incubus_scenes.ride_drider"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Him", "goto": "drider_incubus_scenes.actually_ride_drider_dick"}, {"label": "Use Goblin", "goto": "drider_incubus_scenes.ride_drider_to_goblin"}, {"label": "Never mind", "goto": "drider_incubus_scenes.drider_defeat_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:625"
todo: 1
---
You push the goblin aside and[if (isNaga())] slither[else][if ((player.lowerBody == todo("LowerBody.HOOFED")))] clop[else] stride[/if][/if] victoriously toward your prize, still hard and jutting, polished to a mirror sheen by the goblin’s vigorous, mid-fight fucking. Trickles of pearlescent pre-cum spill from the tip the moment your eyes fix upon it. The mere sight is enough to conjure the taste to your tongue, and the needy whines from the fallen goblin whore beside you spur you forward.[if ((player.cor <= 33))] You feel a little guilty, about to copulate with a demon to better slay another. You’re supposed to be a force of purity, not stuffing a hot, throbbing, demonic dick inside yourself in Lethice’s throneroom, but you can’t see any better way to ensure you’re fully sated before the next confrontation.[else][if ((player.cor <= 75))] You’ve only got this one chance to get your rocks off before confronting the slut queen. You’ll need to hurry.[else] This drider and his glorious cock are yours to use and abuse now, no one else’s. Even Lethice can see the truth of it.[/if][/if]

*"Hey, Champion, please... use the goblin. Let me save face. I won’t oppose you again,"* Kinariel pleads. *"Let me save face."*

Kneeling over him, you consider him and his desperately pulsating member. You could change your mind and use the goblin if you wanted him to owe you a favor... or you could force him to indulge the obvious fetish he has for his own humiliation by riding him into the ground in front of his peers and superiors. Your call.

<<<SCENE>>>
---
id: "drider_incubus_scenes.ride_drider_to_goblin"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Mitzi", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "((cockTotal() > 0))"}, {"label": "MitziTitfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "((cockTotal() > 0))"}, {"label": "Mitzi Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "((vaginaCount() > 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:646"
todo: 0
---
You grin outlandishly at the demon’s quiet begging and answer, *"Sure thing, but you owe me once I take down your boss. Got it?"*

Kinariel nods almost too enthusiastically. Coward.

Now... about this goblin. She looks at you eagerly once more, cupping her own breasts excitedly. *"Let Mitzi show you what she can do, and you’ll never want to fuck anyone else!"*

Quite the claim. What do you do with her?

<<<SCENE>>>
---
id: "drider_incubus_scenes.actually_ride_drider_dick"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:663"
todo: 2
---
*"Fat chance,"* You hiss in the drider demon’s ear. *"[if ((player.cor <= 33))]You deserve worse than a little humiliation, but I’m so turned on that this’ll have to do.[else]I’m going to work your dick better than that goblin hussy ever could. You’re going to beg like a bitch to the pathetic *mortal* in front of all your cohorts. They’ll never respect you again.[/if]"*

Kinariel looks up with a mix of terror and arousal, suddenly aware of just how precarious his position in the demonic hierarchy was. He trembles while you loop his own silk around his wrists, and his cock weeps liquid excitement. You smear some of it down the length of his cock, making him gasp and twitch on the floor, writhing in forced ecstasy while his peers laugh, jeer, and masturbate to his humiliation.

No amount of heckling seems to diminish the rigidness of his phallus against your palm. If anything, it’s having the opposite effect. You can feel his heartbeat pumping him bigger and firmer after a particularly lewd insult from a four-breasted nun, or what was once a nun. He throbs with unspoken delight, his eyes half rolled back in their sockets. High-pitched whines slip from his suddenly vocal throat. You wrap your fingers tightly around his quivering boner and give it a few rewarding pumps to reward him for letting out his inner slut.

*"That’s my good little spider,"* you coo in his ear, *"It feels good not to fight, doesn’t it - to give in?"* You kiss his cheek when he whimpers something to the affirmative. *"I’m going to fuck you sooo good, but you’ve got to let me know how much you like it, okay?"*

Kinarial shudders and moans louder. Atta boy.

You stroke his underside from base to tip before breaking contact, playfully eyeing the strand of sticky juice that momentarily connects his bloated phallus to your wiggling digit. Once it snaps, you playfully lick yourself clean, hollowing your cheeks with the force of the suction. His vocalizations turn plaintive and whiny from the lack of contact, but you silence him by bringing the exterior of your [vagina] to rest against him. There’s no way he can ignore the feeling of your slick,[if ((wetness() >= 3))] soaked[else] aroused[/if] lips spreading against him, the way your petals push open to reveal the delicate smoothness of your inner flower.[if ((player.clitLength > 3))]

The best part is the way your [clit] is smashed up against the upper half of his dick, rubbing against the thick, veiny shaft in the most delicious way. You can barely stand the avalanche of sensations coming from your oversized button while you frot it against the needy demon, but isn’t that what you wanted? To get off so powerfully that Lethice would have nothing left to tempt you with?

The mounting hunger in your channel for some kind of penetration jars you from your surprisingly heterosexual frottage. You want him inside you. He can always manage your cock-sized clitty with one of his hands while you mount him again and again, trading a little corruption for the kind of[if (!(canGetPregnant()))] cunt[else] womb[/if]-stuffing satisfaction that you can only get from real sex.[else][if ((cockTotal() > 0))]

The best part is the way your [cocks][if ((cockTotal() == 1))] is[else] are[/if] smashed up against his, rubbing thick, veiny shaft against rigid length in the most sinfully delicious way. You can barely keep yourself from humping away at his cock until you cum, but isn’t that what you wanted? To use this demon until your base urges were wholly satisfied?

The mounting hunger in your channel for some kind of penetration jars you from stirring[if ((cockTotal() == 1))] your[else] a[/if] dick against his. You want him inside you. He can always manage [oneCock] with a hand while you’re riding him again and again, trading a little corruption for the kind of[if (!(canGetPregnant()))] cunt[else] womb[/if]-stuffing satisfaction that you can only get from real sex.[/if][/if]

Lifting your [hips], you edge your [vagina] closer and closer to the incubus drider’s demonic length. You swear you can smell the corruption pouring off it in waves, a rich musk that makes you dizzy and eager to have it inside you. It’s so big and thick and yet oh so very wrong. The head spears your lips while you’re still trying to digest all this, your body acting on autopilot, concerned only with the act of filling the overwhelming need.

He slips in so easily.[if (todo("player.hasVirginVagina()"))] Your virginity seems an afterthought, torn away from you before you know it. It didn’t even hurt. Why weren’t you fucking before? A whole new world of fucking is open to you now, your [vagina] loudly and perniciously declaring that it wants to feel this again and again. Maybe you can take down the minotaur and ride him as well before getting to Lethice.[else] You almost regret fighting him all this time. A wonderful dick like this deserves to be ridden, holstered within a pair of wet and willing folds until it can spill its powerful, corrupting load deep into your innermost recesses again and again. A girl could fall in love with feelings like this.[/if]

You grab hold of his shoulders and push down ferociously, taking him in one fluid, wet-sounding push. You moan right alongside your tainted boy-toy, suddenly and immensely glad that you didn’t let him beg you off onto the goblin. You would’ve missed the mating of a lifetime. The way your nerves sing with delight, you’re barely able to remember to properly humiliate Kinariel. You bounce your [hips], rubbing up against his smooth, well-muscled neck and listening to him cry in delight. Your [vagina] squeezes tight around him, pitching him up an octave, playing him like an instrument, albeit one that you find yourself increasingly enamored with.

The jeers from your perverse audience barely register to you by now, but your partner is certainly still aware, judging by the way his eyes flick from demoness to fuckslave to incubus. He’s going to the one that got humiliated by the Champion, no doubt about it, and his body fucking loves it. You grab him by the hair and make him look you in the eyes, slowing your fucking enough that you’ll be able to manage a complete sentence.

*"Don’t fight it. You’re not an incubus anymore, just a slut that’ll whore out his dick for anyone and everyone to use, right?"* You bounce up and down, squeezing tight for emphasis. *"Even a mortal... or a goblin."* You gesture at Mitzi, who even now is trying to work beneath you to lick at his balls. You let her. *"Just let go. Moan for your audience and let yourself enjoy it."* Your juices are puddling thick below you. It’s getting harder and harder to keep this line of thought together. *"Be my slut."*

That does it. His insect legs splay wide as the tension leaves them, and the demon himself throws back his head, groaning, *"Yessssssss..."* loud enough to be heard over the din. Chuckles of mirth surround you, but your corrupt toy wallows in it this time, twisting to expose the immense drider-cock beneath the spidery portion of his body. The goblin, Mitzi, is on it in a second, abandoning her sloppy seconds for a cut of the real deal. Shivers wrack the drider’s form from the simultaneous fuck from both ends, his cock jerking wildly inside you, slamming aggressively against your g-spot as if it knows exactly where to push to set you off.

Butterslick heat slams into the wall of your sensitive slit a half-second later as the slut-drider erupts, squirting and moaning, aggressively twisting[if (((player.clitLength > 3) || (cockTotal() > 0)))] one of[/if] his nipples[if (((player.clitLength > 3) || (cockTotal() > 0)))] while still trying to[if ((player.clitLength > 3))] pump your [clit][else] give you a handjob[/if][/if]. He floods you with his tainted seed, stuffing your passage until every nook and cranny is chock full of demonspunk, bathed in his reproductive corruption.

You go off with him, unsubtly triggered by the feeling of being so suitably and powerfully filled, not just by a wonderful, cunt-stroking cock but by the sinfully slippery love juice he pours into you, seemingly without end. You close your eyes and turn your [hips] loose to buck as wildly as they wish, even if the violent spasm force torrential gouts of ivory goo to squirt from between your fluttering lips. It’s a[if ((((flag.PC_FETISH < 1) || todo("player.hasVirginVagina()")) || (player.cor <= 33)))]n unexpectedly[/if] wonderful feeling, getting to cum in front of an audience like this.

You ride the waves of ecstasy just as you ride the gnarly pussy-pleaser that gave gave them to you. The sweaty, orgasmically writhing whore that you’ve become may be a long way from the[if ((!(perk.HistorySlut) && !(perk.HistoryWhore)))] chaste[else] determined[/if] champion that entered Mareth so long ago, but it feels too good to stop, like your pussy is aflame and the only way to put it out is to hose it down with even more drider goo.

It’s only when your newly minted slut comes down that you follow suit. His dick must have finally gone dry, though not before his other one managed to significantly expand Mitzi’s belly. The goblin looks about at dazed as you feel, rubbing her tummy excitedly while half-heartedly trying to reach her master’s dick for a few more kisses.[if ((player.cor <= 33))]

You stagger up feeling more than a little dirty. Demonic seed slides down your thighs in thick streams, but at least you’re not horny anymore. You should be ready for whatever comes next so long as you can keep yourself from scoping out all the other hard cocks in the room. They seem to call to you...[else][if ((player.cor <= 75))]

You stagger up feeling better than ever. Sure, there’s demonic cum streaming down your thighs, and you’re surrounded by Lethice’s lieutenants, but at least  you’re wonderfully, totally sated. All you have to do is keep it together until you defeat the Demon Queen, and then you can have all the cocks you want. That’s what you came here for right? It’s getting hard to remember.[else]

You make sure to give the drider a full, french kiss on the lips before standing back up. He performed above and beyond the call of duty, filling your [vagina] so full that you can hear it slosh whenever you move. Now that you can think straight, you should be able to take down your next foe. Hopefully you’ll get a chance to fuck them too.[/if][/if][do flag DRIDERINCUBUS_FUCKED = 1][do stat cor += 20][do fx sexReward("cum", "Vaginal")][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do goto @camp]

<<<SCENE>>>
---
id: "drider_incubus_scenes.buttfuck_drider"
npc: "drider_incubus_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Drider", "goto": "drider_incubus_scenes.kill_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1)))"}, {"label": "Ride Drider", "goto": "drider_incubus_scenes.ride_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasVagina())"}, {"label": "Buttfuck Drider", "goto": "drider_incubus_scenes.buttfuck_drider", "if": "(((flag.DRIDERINCUBUS_KILLED != 1) && (flag.DRIDERINCUBUS_FUCKED != 1))) && (hasCock())"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(((flag.MITZI_RECRUITED != 1)) && ((flag.MITZI_FUCKED != 1))) && (hasVagina())"}, {"label": "Recruit Goblin", "goto": "drider_incubus_scenes.recruit_mitzi", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Leave Goblin", "goto": "drider_incubus_scenes.after_driderbutt_fight", "if": "((flag.MITZI_RECRUITED != 1))"}, {"label": "Fuck Goblin", "goto": "drider_incubus_scenes.fuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Tittyfuck", "goto": "drider_incubus_scenes.titfuck_mitzi", "if": "(hasCock())"}, {"label": "Goblin Licks", "goto": "drider_incubus_scenes.mitzi_eats_pussy", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/DriderIncubusScenes.as:755"
todo: 3
---
[do flag DRIDERINCUBUS_FUCKED = 1]You look the defeated drider over, contemplating what *"reward"* you intend to take from him. Your eyes trace over his semi-human form, a twisted cavalcade of humanity and pitch-black demonic corruption. Your hands trace over his curling, razor-edged horns, making the defeated spider-man recoil in... not fear, but something else. Anticipation, maybe?[if (todo("monster.goblinFree"))] You can see his turgid rod hanging between his legs jump at your touch, spurting a thick, viscous trickle of corrupted spunk across the marble floor.[else] The goblin slung under his insectile abdomen yelps as the cock buried balls-deep in her gash twitches, blowing a load of corrupted pre into her womb.[/if][if ((player.cor > 75))] What a magnificent creature. You look forward to seeing what this... Kinarial can do.[/if]

You make your way behind the demon drider, observing the twitching, drooling masses of his many spinnerets. The strange, insectile orifices twitch and drool wet-looking silk from his engorged backside, making rivulets that run stickily along the floor under your [feet]. Once you’re around behind him, you eye the sleek black carapace of his insectile half, and the curve of his back up to his human half. The drider glances over his shoulder at you, scowling.

*"Get on with it,"* he growls, glancing between you and Lethice upon her throne. *"As the Mistress wills it."*

You follow his gaze up to the throne, to the Demon Queen sat there. *"You want to see what kind of lover I am?"* you shout to her, over the cacophonous voices of her demon court. The voices hush to a low murmur at a slight flick of Lethice’s wrist.[if ((player.cor > 75))] *"Watch closely - this is what *you*’re in for, too, bitch!"*[else] *"Enjoy this show - you’re next!"*[/if] you shout,[if (isTaur())] lunging up onto the drider’s back, your bestial lower body carrying you up to mount him like your bitch. He lets out an alarmed shout as your massive weight slams down onto him, making his spidery legs buckle. Your [hips] hammer against him, bringing your [cock] to attention and slamming it against his undercarriage, probing for a hole to fuck.[else] clambering up into the drider’s back, lunging up onto him and grabbing his humanoid body. He lets out an alarmed cry as you shove his upper body forward, thrusting his face against one of the walls and grabbing a handful of his upper body’s asscheeks. You splay his cheeks apart and divest yourself of your [armor], bringing your [cock] to bear on him.[/if] With a shift of your hips, you press your [cock] against the drider-demon’s hole and thrust yourself in.

*"And so, a virgin hole deflowered,"* Lethice laughs, voice echoing against the cold stone walls. All the demon voices have fallen silent in the moment of your penetration, enraptured by your anal assault. The only sound is Lethice’s laughing, and the sound of your body hammering against Kinarial’s. You sneer at the Demon Queen, grabbing the drider’s demonic horns and yanking them back, curling the creature’s back against you as you thrust into his tight, hot hole.

And it is *tight*. There’s no other word for it.[if ((biggestCockArea() >= 1200))] You feel like your mammoth member is going to tear him apart at this rate! The drider’s mouth twists into a silent ring of shock, unable to give voice to his reaction as you bury yourself inside him.[else][if ((biggestCockArea() >= 500))] Your animalistically-proportioned prick stretches the virginal passage to its limit, making the drider roar in a mix of surprise and unexpected pleasure.[else] Your prick sinks deep into the drider’s ass, gliding through his virginal hole.[/if][/if] It’s surprisingly moist as you plunge in, naturally lubed - of course a demon would be. It’s hard to be surprised by these sorts of things anymore, after all you’ve been through. You[if (todo("player.isDrider()"))] reach down from your bestial position overtop him and[/if] slap the drider’s ass, digging your fingers into his charcoal skin. A cheer goes up through you demonic audience as you hilt yourself inside the drider’s ass, the wet sounds of flesh slapping against flesh echoing sickly through the corrupted throne room.

*"How vigorous!"* one demon wails, grabbing her throbbing erection.

*"How *savage*!"* another calls, and you hear a startled cry as the assembled demons’ willpower crumbles in light of your sexual escapades. Bodies undulate in the stands, mirroring your savage assault on the drider’s asshole.

Your hands roam over his humanoid half, grabbing nipples and slapping taut flesh. But your grasp keeps straying back to the drider’s horns. They make perfect handlebars, letting you steady yourself overtop his carapaced back. Every thrust makes him unsteadily wobble forward, pressing himself tight to the marble wall, clutching futilely at the stonework. Unable to find purchase, her merely goes limp against the wall, pressed between it and your thrusting weight.[if (todo("monster.goblinFree"))]

Left to her own devices, the goblin slave that had been firmly affixed to the drider’s dick seems lost, her one purpose wrent away from her by your sudden blessing of freedom. She looks between you, her former master, and the writhing bodies in the stands, and her tiny green fingers just disappear between her thighs.

With a grunt, Kinarial breaks free of your grasp, just long enough to grab the goblin slut’s dyed hair and shove her back where she belongs. His spidery legs take hold of her, shifting her down to the cock mounted beneath him.

As the goblin’s muffled cries turn to moans of pleasure and sated little mewls, you start to think that’s probably right where she wants to be...[else]

The goblin firmly mounted on Kinarial's cock makes a shrill, pleasured cry as her master's cock throbs to the beat of your anal assault. His shaft swells inside her, visibly straining the tiny greenskin's belly as it rises to full mast... and lets loose. You're treated to the wet squelching sounds of the goblin being pumped full of spunk as your spiderly victim is coaxed to climax by the sensation of your [cock] hammering his over-sized, demon-tainted prostate.[/if]

You let the drider have his fun for now - after all, when he’s getting off at the goblin’s expense, his tight little hole just clenches all the more, squeezing your [cock] fiercely. You hammer your hips faster in response[if (isTaur())], which has the added bonus of carrying through from your bestial backside to his, and down to the cock-goblin mounted on Kinarial’s dick.[/if] The green slut screams in ecstatic, mindless pleasure. Her voice carries through the throne room, drowning out the moans and cries of the demon court with a shriek of ecstasy.

You follow the over-sexed goblin into the throes of climax a few moments later, adding a roar of pleasure to her own wild screams. You turn to Lethice, sitting calmly on her throne, and lock eyes with the Demon Queen while you slam yourself to the hilt in Kinarial’s ass and unleash your seed into the drider’s ass.[if ((cumQ() <= 1000))] You squirt your load deep into the drider’s asshole, packing his virginal hole with sticky white spooge.[else][if ((cumQ() <= 5000))] You pump a thick, creamy load into the demon-spider’s behind, filling his virginal hole with hot spunk until it’s drooling out around your hammering member.[else] You flood the drider’s ass with a torrential wave of seed, bloating the demon’s gut with your spunk. Cum spurts out of his ass around your thrusting member, pouring out with every motion.[/if][/if]

Moaning weakly, the spunk-bloated demon slumps forward. You withdraw from him with a wet *pop* the echoes throughout the court, silencing the demon host. You make eye contact with Lethice, holding her gaze as you gather your [armor]. Behind you, the drider is helpless but to moan and leak spooge from his well-fucked ass.[if ((player.cor >= 75))] You can't wait to see how the Demon Queen feels when she's skewered on your rod![/if][do stat cor += 20][do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "herm_centaur_scenes.encounter_the_pony"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:22"
todo: 0
---
A gigantic, demonic centaur is here!  She grins down at your sudden arrival and gestures at the mammoth dong between her thighs as she taunts, "*You are not prepared.*"[if (((vaginalCapacity() < 100) || (analCapacity() < 100)))]

Not prepared to take that beast perhaps, but certainly prepared to take this over-grown abomination down![else]

Nope!  You could probably handle her elephantine she-cock, but you've no plans on losing this fight![/if][do combat HermCentaur]

<<<SCENE>>>
---
id: "herm_centaur_scenes.beat_the_pony"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "herm_centaur_scenes.male_fuck_her", "if": "(hasCock())"}, {"label": "Get Fucked", "goto": "herm_centaur_scenes.fem_fuck_her", "if": "(hasVagina())"}, {"label": "Release", "goto": "herm_centaur_scenes.let_her_go"}, {"label": "Kill", "goto": "herm_centaur_scenes.kill_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:36"
todo: 0
---
**New scene is unlocked in 'Recall' menu!**

With a heavy 'thud', the demonic red-head slumps onto her side in the grass.  Her tail flails fitfully as she tries to stretch for her pulsating, cum-dripping member, but it's a futile gesture.  She doesn't have the power to face you on her own terms anymore, and she watches you with a lustful glare once she realizes she's utterly spent.[if ((player.lust >= 33))]

After her cock-teasing, she's sitting right there with two very large, alluring sexes presented to you.  Do you sate yourself on them?[/if]

Of course, she is a demon; perhaps you should simply end the threat she represents to the people of Mareth.  Do you finish her?

<<<SCENE>>>
---
id: "herm_centaur_scenes.kill_her"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:60"
todo: 0
---
Sighing, you advance on the downed demon, trying to ignore the horrified look in her eyes as you end her.[do flag D3_CENTAUR_DEFEATED = 1][do goto @camp]

<<<SCENE>>>
---
id: "herm_centaur_scenes.let_her_go"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:71"
todo: 0
---
You dust off your [armor] and wave nonchalantly at the equine demoness.  She slowly staggers up, watching you warily.  Dismissively, you tell her to leave before she earns your ire - her queen will be dealt with soon enough.  She clops off in a huff towards the exit.[do flag D3_CENTAUR_DEFEATED = 2][do goto @camp]

<<<SCENE>>>
---
id: "herm_centaur_scenes.male_fuck_her"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:82"
todo: 0
---
[do flag D3_CENTAUR_DEFEATED = 3]You shrug out of your [armor] as you close with the defeated beast-woman.  Looking at her like this, she almost seems more animal than woman.  Her hundreds of pounds of muscular equine flesh twist and contort as you approach, shifting her bulk to allow you unimpeded access to either of her trembling, moist genitals.  Glancing up to her pale, freckled face, you trap her green eyes with your own and say, "*[if ((player.cor > 50))]I'm gonna wreck it![else]We do this my way.[/if]*"

Reduced a whimpering mare, the demon-taur can do naught but eagerly nod and lift her tail at the sight of your encroaching erection[if ((cockTotal() > 1))]s[/if].  [EachCock] is a hard, throbbing mess by the time you're aligned behind her, so close to her drooling gash that the waves hot, slippery heat rolling off it make [eachCock] glisten, shining dully in the light.  It feels so good that it makes your head swim, and you haven't even pushed inside that black-lipped vice yet!  Almost of their own volition, your [hips] surge forward to bury your [$ desc('cock', smallestCockIndex())] into the demon's channel, a gush of fresh fluids splattering out to soak your loins as the unholy warmth shrouds your member in bliss.

Your unholy companion's human-half sighs into a relaxed stupor, moaning happily at the forceful plowing of her folds.[if (hasBalls())] Slapping wetly against hers, your [balls] ring in an increasing torrent of fleshy slaps.[/if] She props herself up on the crook of her arm and lifts a breast to her mouth, hungry for her own aphrodisiac milk.  You can't help but smile at the surge of tension and heat it brings to her steamy sex.  Even more amusing, her enormous cock starts bouncing up against her belly, flinging long ropes of liquid pre everywhere in the demon's throes of passion.  Still, she hasn't come, not yet.

Slapping at her quivering hindquarters, you begin to truly ride your captive mare, mounting her over and over, your cock slipping and squishing through the plush, juice-drooling gash.  The black lips of her pouty pussy are drenched in a veritable ocean of estrus, soaked in liquid arousal that's already forming into a slick puddle beneath her bulk.  Her snatch moulds perfectly to your [hips] with every mighty thrust and warms your loins with own bestial fervor.  Your head in swimming from the sensations and scents, and you know you can't hold back in such circumstances for long.

As your inhibitions slowly come unglued and moans begin to slide from your mouth with the same ease your dick finds below, a wicked idea comes to your mind.  This demon seems to have incredibly potent female pheromones - they've already gotten you jumping to empty your [balls] inside her.  However, she also has a very prominent and very erect maleness of her own, one that matches her female half perfectly.

You reluctantly withdraw yourself from the hot horse-hole, thick drizzles of lube hanging in wet webs that cling to your flesh as they snap, one by one.  Perfect - you smell like a mare in heat from the navel down.  Ignoring the plaintive, needy moans, you stalk around her clydesdale-sized bulk to view her human half.  As soon as she sees you, her green eyes widen and she gasps loudly, nipple popping free of her mouth as she inhales deeply in surprise.  Her pupils dilate in seconds, and her nose begins twitching, the button bouncing as her nostrils widen to inhale more of her own fuck-scent.

Glancing back, you can see a puddle of white forming beneath her flaring cock-tip.  Her pre is coming out so thick that it's become indistinguishable from cum at this point.  As encouragement, you slap [eachCock] into her cheek, slowly dragging it across her face.  Of course, you slow down when you slide over her lips and across her nose, giving her a few more nice long drags of her own fertile pheromones.  Her hind legs begin to twitch and buck, clawing at the air in a frenzy but only managing to drag her spunk-splorting prick back and forth through her own puddled spunk.  The demoness moans, "Fffffuuuck yooooouuuu,</i>" in a voice that's more lusty than furious.

"*No,*" you answer, "*I'm fucking you.*"  You push your [$ desc('cock', smallestCockIndex())] at her parted mouth, and they yield immediately, pleasantly opening to gratefully accept the taste of the mixed juices that soak it.  Her fair, freckled cheeks go so red that her freckles are actually lighter than the skin around them as she begins to suck, slurping lewdly at you with the skills of a professional cocksucker.  You compliment her for being such a good mare and make sure to remind her that she's no stud.  Her dick flexes tightly at your words, flooding with so much blood that its skin shines from being stretched taut.  The masochistic cunt is getting off on sniffing her own fem-spunk and being humiliated!

You take her onyx horns in your hands and adjust the angle of her head before pumping forward again, stuffing your [$ desc('cock', smallestCockIndex())] into her gullet with a forceful thrust.  She gurgles messily, still trying to breathe through her nose while her tongue lashes madly across the sensitive underside of your dick.  This suits your purpose perfectly, as it keeps her so high on her own fuck-odor that she can't think straight, let alone slow the fevered pumping of her bloated sausage.  While fucking her throat raw, you feel the familiar tingling of your budding orgasm, and this time, you don't try to step it.  In fact, you pick up the pace, reaching down to tweak at the cherry-sized nipples below.

The centaur's eyes roll back as she squirts pink milk from her abused teat.  It's all you can do to hold her still with the horns in your other hand while she begins to cum, thrashing and kicking, the sheer size of her warhorse-like body threatening to take you along with it.  Somehow, you hold on, and ride out her frenzied shakes.  Her tongue, wild and unrestrained, assaults your cock in a flurry of convulsive lucks.  It's just what you need to get off with her, finally letting her spurting tit free to grab hold of her red hair as your cum begins to well up from your [balls].

With a mighty shove, you deeply penetrate her throat and begin to cum.  Your dick-slit opens as the first wave of pearlescent goo surges forth, and it flows unimpeded into the centaur's accepting belly.  At the same time, her cockhead has flared to twice the thickness of its shaft, and her balls are literally bouncing up and down in her taut sack.  Thick waves of horse-cum are pouring out of her distended cum-slit with alarming frequency, and for a few feet behind her, the grasses are soaked in a clear, feminine shine.[if ((cumQ() >= 1000))] You quake at the sensation of dumping so much of your creamy batter into her stomach, nearly closing your eyes in bliss.  Luckily, you hold onto your wits.[/if][if ((cumQ() >= 5000))] It doesn't make much difference to the demon beneath you, as her belly slowly rounds from the obscene deposit you're plugging her with.[/if][if ((cumQ() >= 15000))] Bigger and bigger, she bloats until she looks fat or pregnant, jiggling with your thick spooge.[/if]

Trickles of cum leak from the corners of her mouth when you finally finish and withdraw.  Your conquest is gasping for air, but the corners of her mouth are upturned in a dopey, air-headed smile.  Getting dressed proves a bit difficult with all the juices soaking you, but you manage.  Unfortunately, by the time you're finishing, you hear hooves on pavement.  You spin to see her galloping away to the south[if ((cumQ() >= 15000))], practically dragging her gut on the stones as she runs[/if].  Well, she might have gotten away, but she won't be able to stop you from getting to Lethice.  Indeed, it seems she was running for the exit.[do fx orgasm()][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "herm_centaur_scenes.fem_fuck_her"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Horsecock", "goto": "herm_centaur_scenes.fem_fuck_her_ii"}, {"label": "Dog Dick", "goto": "herm_centaur_scenes.fem_fuck_her_ii"}, {"label": "Tentacles", "goto": "herm_centaur_scenes.fem_fuck_her_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:136"
todo: 0
---
[do flag D3_CENTAUR_DEFEATED = 3]Tossing aside your [armor], you close in on the defeated equine with a lusty gaze on your [face].  The defeated demon looks up at you with the reluctant anticipation of one who's getting what they want in EXACTLY the wrong way.  You swat the rebellious mare's flank, disdainfully sliding your [foot] across her gushing gash to watch her twitch and moan like the beast she is.  Of course the demontaur would enjoy such debasement.  You prace forward, being sure to jostle her gurgling balls, and enjoy the spurts of lurid white liquid that escape her tremendous, pulsating member.

Hungry green eyes look up questioningly.  "*Are you going to do this?  Are you going to fuck me... breed me?  I can change my cock... I can make it any size or shape you want!  Just, please don't crush my balls!*"

Finally, a demon with some common sense!  You idly trace your [foot] along the underside of her leaky horse-cock while pondering this newest development.  She'll need to match her size to your [vagina] for sure, but what kind of cock do you want her to have?

<<<SCENE>>>
---
id: "herm_centaur_scenes.fem_fuck_her_ii"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:153"
todo: 1
---
[if ((0 == 2))]You give her throbbing maleness an affection pat and proclaim, "*Make it a tentacle, one that will fit me properly.  Then we can fuck.*"

The light in the room seems to dim, drawn into the demon's onyx-black horns, accompanied by the sound of flesh slithering through wetness.  A warm, slick presence brushes through your [legs], slowly coiling up and around as it lengthens.  Abruptly, the light returns, and you see that your foe has remained true to her words.  In place of the mammoth horse-cock, there's now a lengthy, undulating vine-cock.  The black equine skin of her balls fades into a dusky green tone across her sheath, and from that same sheath, a tentacle-penis is steadily extending, letting loose more and more inches of cock with every passing second.

A purple, roughly human-looking crown caps off this inhuman invader, though it is largely shrouded in verdant foreskin.  The tip of it rises up in front of you, waving back and forth like a snake-charmer's cobra, just inches away.  Hesitantly, you stroke the undulating shaft, pulling back the vine-skin to expose the vibrant cock-tip.  A clear bubble of precum slides from the narrow cum-slit in response, and in a moment of weakness, you give the planty prick a quick kiss.  It throbs and tries to push forward into your mouth with all the finesse of an idiot animal.  You choke off its feeble attempt with a firm grip and yank it down to your [hips], where it belongs.

The demon-vine immediately thrusts forward, but in its eagerness, it misses your [vagina] entirely, instead grinding along your inner thighs.  You get a steady buzz of pleasure from the contact that makes your twat wet and your body shiver.  Involuntarily, you start to rock back and forth on it, working your soaked lips over the snake-like shaft until your [clit] is hard and poking free.  A plaintive voice whines, "*I can't... -AH! ...can't control it!  Lethice's tits this is good... I might have to grow some more...*"[if ((player.clitLength >= 6))] A coil of cock loops around your gigantic buzzer, effectively frotting it like another cock and chance at protest from your lips.[else] A bend in the cock grinds against your buzzer with particular intensity, effectively robbing any chance at protest from your lips.[/if]

In an instant, two more vegatative pricks are unspooled from the centaur's crowded crotch to prod at your openings.  The first one unceremoniously slips past its brother's confused wriggling to pierce your [asshole].  You gasp at the suddenness of the unexpected penetration, which is all the third dick needs to find its home in your mouth.  The smooth length easily rams a solid nine or ten inches into your throat, and before you can gag, your throat tingles.  The uncomfortable reflex dies away as fast as it began, and with a happy wiggle, the two new cocks start to fuck your [face] and [butt]. Sliding deeper and deeper, the twin members pass to the point where can hear them wriggling through your guts more than feel them.[do fx buttChange(analCapacity(), true, true, false)]

You would probably be screaming at this, if you weren't effectively plugged with cock.  The first dick, the one that was grinding in such a confused manner, it pulls down, then rears up and tries again.  This time, its aim is true.  The hot, shape-shifted tool plows through your achingly hungry gates with a complete lack of skill and finesse.  Its passage does a fine job of battering the lips to either side.  The writhing tentacle seems utterly aimless its predations, slamming about your box and writhing madly[if ((player.clitLength >= 6))] - you swear it spends as much time caressing your [clit] as squeezing it off[/if].  You buck your hips, dragging the butt-piercing wang along for the ride as you start to fuck in earnest.[do fx cuntChange(vaginalCapacity(), true, true, false)]

The trio of tentacle dongs burrow deeper inside you with each passing moment.  Sure, they'll pull an inch or two out at a time, in some semblance of a good fucking rhythm, but they always thrust deeper and faster.  The one in your [vagina] seems intent on cramming its whole length into your womb, but your cervix steadfastly resists the intrusion.  The hard fucking soon lifts your body clear of the ground, suspending you in a web of verdant, iron-hard spears that never stop their violation of your form.

The pleasure and pain thrusting through your body nearly overwhelms your other needs.  Almost...  Blackness starts to swim at the edges of your vision as the need to breathe reasserts itself.  With your heart hammering in a panic, you try thrash like a woman possessed, but it's a futile gesture.  The plant-cocks are so deep inside you they may as well be a part of you.

Just when you resign yourself to blacking out from what started as a simple fuck, a thick bulge works down the vine, nearly dislocating your jaw, then stretching your abused throat.  Matching distentions slide up your [vagina] and [asshole], stretching both wider to handle their steadily-progressing liquid loads. The three cocks go wild at this, moving wildly within you, the parts outside waving about in crazy motions as dozens of similar bulges round out their shapes.  You cum to the feeling of cum-load after cum-load being passed into all three of your holes, and then you lose consciousness.

You wake to the feel of your body landing hard in the grass, coughing up huge gobs of thick sperm as you cradle your distended belly reflexively.  Blinking the cum from your eyes, you watch the three green shafts twining together into one, slowly darkening to a black, equine tool.  The centauress gets up while you catch your breath and takes off running, calling over her shoulder, "*You won the battle but lost the war!  Thanks for the fuck, but if you don't mind, I'll come back once Lethice has you bent over her knee.*"

It takes a few minutes for enough cum to drain from your sore orifices to let you stand, and when you do, your belly gurgles uncomfortably.  It was undignified, but gods are you satisfied![else][if ((0 == 1))]You give her throbbing maleness an affection pat and proclaim, "*Make it a dog-cock, one that fit to knot properly.  Then we can fuck.*"

The light in the room seems to dim, drawn into the demon's onyx-black horns, accompanied by the sound of flesh shifting, creaking and thrumming as it takes on new shape.  You feel something pointy and hot brush your [foot], and as the light returns, you're treated to the sight of a swollen dog-cock leaking its thick pre-creme onto you.  Where once an equine cock jutted from a horse-like sheath, now there is the rounded bulb of a distinctly canine cock.  Above the deliciously thick knot, the rest of the shaft is blessedly thick, tapering only near the very tip.  Best of all, it looks able to be faced in any direction, so taking it should be no problem.

You lay down under the centaur, your torso nestled firmly between her forelegs.  Her animalistic body's muscles and heavy heartbeats are surprisingly soothing to you as you position yourself, aligning the doggie dick to take you from behind.  Breathy heavy with anticipation and lust, you fairly ooze with lady-lube, your [vagina] drizzling the bitch-cock with your lusty lubricants.  You rub that hot member around your outer lips to tease yourself, only growing wetter with each passing press, prod, and near-penetration.

The demoness cries out, "*Quit playing with it and fuck it already!*"

Well, that simply won't do.  You break from your fevered self-pleasure to punish the ungrateful bitch a few minutes.  First, you gather up a palmful of her salty puppy-cum and slather it over her shaft.  Then, you jack her off quickly, making sure to squeeze over the knot with gentle pressure each time.  However, as soon as you feel even the faintest twitch from the canine orb, you release it and wait for the swelling to go down.  The haughty centauress is soon readied into malleable fuckmeat by your skilled teases, a literal herm-bitch in heat.  

"*P-please... just... fuck it!  Fuck me!  Anything!  Just stop teasing me, damn it!*"

Smirking, you reply, "*That's more like it,*" even as you shift down, letting the pointed crown of her cock finally taste the juicy vulva of your pussy.  From then on, you let your box do the talking, slowly sliding down and squeezing each freshly devoured inch with deliberate cuntractions.  The knot stops you when it presses on your labia, your unready pussy not quite ready to take it.  Small dollops of warm dick-juice slowly roll out inside you, mixing with your own copious lube as it soaks into the centaur's underfur.[do fx cuntChange(vaginalCapacity(), true, true, false)]

Rocking your [hips] slowly, you begin to properly ride your mount.  The demoness's cock slips almost the whole way out with ease, lubricated as it is, and it goes back in with a delicious squish of slippery pleasure.  You bounce upon your mastiff-endowed sex-toy with glee, listening with rapt attention to the hammering equine heart just above your head.  Reaching down, your hands find their way down to the swollen ballsack, and you roll the hefty orbs across your fingers as you ride their twitching spout.

At last, your frantic fucking hits the doggie-dick hard enough to pop the slowly-swelling knot inside your snatch.[do fx cuntChange((vaginalCapacity() * 1.2), true, true, false)]  The pleasure of being so fully stretched is enough to overwhelm any pain at such an act, and you switch over to smaller, faster strokes the leave most of the animal-cock inside you.  Bouncing atop the centaur's balls with a dopey grin on your [face], you sigh and moan.  This is how you're going to take down these demons, one fuck at a time!  The thought gives your [skin] a fresh flush, and you pinch your nipple while imaging mounting a demon queen atop an orgy of her defeated lieutenants.

Inside you, the knot stretches, interrupting your daydreams with its orgasm.  By the time you react, it's already dilated your cunt obscenely, rounding it into more of a sphere than a passage.  A second after, you feel the first splashes of dog-jizz spurting into your tunnel.  The first gushes of sperm effectively flood the love-canal, and those that follow just force the sealed juices deeper inside you, into your womb.  The heavy balls in your hand expand mid-orgasm, nearly doubling in size.  The taut scrotum skin is forced to stretch drum-tight while the prodigious orbs swell, the whole time somehow still pumping cum inside you.

You cannot endure such a powerful insemination, and with a cunt-clenching crescendo, you cum around the orgasmically-thick doggie dong.  It twitches powerfully as it unloads thicker and thicker blasts of tainted animal-cum into your uterus, flooding your abdomen with unholy spunk.  Your belly slowly rounds from the spooge-injections, every fresh wave forcing it to balloon bigger.  The pressure grows and grows.  Your belly button even becomes an outie as the pressurized semen does its work, held deep in your fecund femininity by the tight cock-seal at your entrance.  Rolling back in your head, your eyes flutter into uselessness, the exposed whites testament to how much you're enjoying being so thoroughly bred.

Eventually, the semen stops squirting into your willing depths, but the knot holds you firm, forcing you to adapt to being cum-pregnant for what seems like hours.  You lounge with the demon still inside you, half-conscious and cumming with every sudden shift while you wait on the expanded knot to contract.  The tainted centaur tires of this in time and tries to rise, lifting you into the air by your [butt] for a few seconds until she pops free.

You drop into the dirt, cum spewing from your poor, abused pussy and drizzling from the thick dong above.  The rush of slick fluids is surprisingly pleasurable, and it leaves you writhing in bliss while your body drains.  You barely notice the centauress clopping away, or her taunts at your state.

Once you recover, you compose yourself and get dressed, feeling equal parts humiliation and satisfaction.  At least your itch got scratched.[else]You give her throbbing maleness an affection pat and proclaim, "*Keep it equine, the flare looks delicious.  Just make sure that it will fit, and then we can fuck.*"

The light in the room seems to dim, drawn into the demon's onyx-black horns, accompanied by the sound of flesh slithering and shaping.  A warm, slick presence brushes you, spongy cock-flesh brushing against you as it dribbles a rope of pre-cum onto your [leg].  As the light returns, you get to see the changes, noting that now the demon's member is perfectly sized for your penetration, though the head looks like it could be a bit challenging to take.

You lower yourself down beneath the centaur's horse-half to get a better look at the beast you intend to fuck.  The cock seems big for your hands, a swollen meat-tube that flexes in response to your touches and flares slightly with each smooth caress.  It dribbles off-white pre-spunk over your hand almost immediately.  Giggling, you smear it back over the shaft and admire the thick cock as you lubricate it.

A remarkably masculine scent emanates the cock or its copious pre-cum, filling your nostrils with the musky, groin-lubricating scent.  Your [vagina] drenches itself in anticipation as you give the horse-cock a slow hand-job, painting it with its own juices.  Without meaning to, you lean in closer for another sniff and wind up giving the fat flare a slow lick, swallowing the bubble of jizz it deposits on your tongue unthinkingly.  The cock pulsates happily in your grip as if thanking you for the kiss, and you decide to play with it for just a little longer.

Looking at the fold of skin that is the beast's sheath, you curiously begin to probe at it, sliding your fingers under the warm cock-blanket to feel the whole of the centaur's member.  The action intensifies the crotch-dampening scent that's working to soak your [legs], and with a dopey grin in your face, you shift one hand back to your [vagina], making sure to diddle your soaking clit on the way.[if ((player.clitLength >= 6))] The hard, feminine pole twitches nicely at your touch, a far more sensitive rod than any cock.[/if] Your fingers sink into your gash with ease and set to work with ease.  Of course, they're soaked in a second.

With your other hand, you jack off the horse-cock from inside its sheath, reveling in the delicious pheromones as you fellate the flaring cock-head.  They make you feel a little dizzy, but then you open your mouth wider and slide the wide, outstretching crown through your lips, fanning your tongue along the underside at your maximum speed.  The balls beneath the turgid shaft bob ominously, and you figure as big as they are, you can let the pony blow off a little 'steam' before you take it for a ride.  You delicately caress the sensitive, sheath-bound underside of the cock while assaulting the crown with suckling licks, working the beast into a pleasured frenzy.

The expanding head opens your jaw to your limits just in time to blast a hot wad of cum onto your tongue and throat with tremendous force.  You happily swallow, it, savoring the slightly salty taste of the demon's horse-jism as it paints your mouth white.  Pumping her on her shaft and your cooch, you milk her slick dick expertly even while your fingers are working your sopping box into a climax of its own.  You gurgle out a moan from the pleasure, but somehow manage to stifle it and go back to swallowing down the alabaster juices, lest you drown.  Eventually the explosion of spooge over-pressurizes your maw, back-blasting the outstretched horse-dong free from its oral imprisonment to erupt unrestrained, gushing whiteness into your [hair] and face.

Wiping the showing spunk from your eyes, you give the throbbing member an affectionate pat, which only succeeds in coating your hand with a fresh layer of gooey glaze.  The centauress breathily exhales a satisfied sigh, at least, until you give her scrotum another encouraging squeeze.  Her flagging erection surges back to rock-hard life, and you quickly pivot, aligning the swollen tip with your ever-hungry muff.  Pressing back at it, you try to impale yourself upon the bestial girth but find it still thicker than you can easily handle.

You're not going to give up that easy!  The dick presses harder against your [vagina] as you shift your body weight into it, the rubbery flesh of the flare flexing as it starts to part your lips at last.  Grunting, you try to relax, hoping it will ease the penetration, and to your delight, it does.  The veiny shaft pops into your waiting folds with surprising easy once the crown is inside you, sinking deeply into the well of feminine fluids.  You give up an unlady-like scream of pleasure at the feel of being filled so fully, that wonderful thick tip massaging every nerve ending along your walls as it plows deeper.[do fx cuntChange(vaginalCapacity(), true, true, false)]

After taking all that, you begin to bounce up and down atop it, even though your [legs] are shaking and your [vagina] is[if ((wetness() < 4))] practically[else] liberally[/if] squirting fluids. The mare... or is that stallion?  Whatever, her legs are kicking feebly, twitching from the abuse her still-sensitive organ is forced to endure in your tight twat's tremendous grip.  You work your muscles to squeeze that thick equine rod, milking it with your pussy's slick walls until it yields up another fresh bounty of cum to fill your womb.  Squealing in absolute rapture, you quake about your lover's perfectly-sized cock, blissed from the fireworks each of your nerves is setting off.

You nervelessly slide off the pole into the ground, earning a fresh bukkake of creamy cum to plaster your [$ todo("player.skinFurScales()")].  While you recover, your demonic lover's bulk shifts away, and you soon here the telltale clopping of her moving away.  It sounds like she's heading towards the south - the exit.  You missed your chance to do anything about that demon...[/if][/if][do fx orgasm()][do stat cor += 5][do fx sexReward("vaginalFluids")][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do goto @camp]

<<<SCENE>>>
---
id: "herm_centaur_scenes.fem_loss"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: "herm_centaur_scenes.fem_loss_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:272"
todo: 0
---
Dropping down, you[if (0)] try to pull yourself up with on your palms, utterly defeated in spite of the centaur's complete lack of physical attacks.[else]put your rump up in the air, fully exposing your[if (hasVagina())] [vagina][else]self[/if][if (hasCock())] and[if (hasBalls())] [sack][else] [cocks][/if][/if] to the pervy, sexy equine.[/if] She smirks as she trots up, commenting, "*That's more like it, slut.  I don't know how you got this far, but your quest ends here.*"  She casually reaches down and grabs you by the scruff of the neck, hauling you bodily up until your head nestles between her tits[if ((player.tallness >= (7 * 12)))], even though your [feet] still touch the ground[/if].  Brushing through your hair, a hand gently caresses your back as its owner coos, "*You'll make a fine mare for my stable, but lets you get in the right mindset first...*"

You're shifted to the side, your face dragged along the side of a pale, freckled breast as you're moved into position.  A thick nipple, almost as wide as your finger, pushes at your lips, smelling faintly of sugary sweetness and sex all blended together.  When you don't gratefully accept it, your jaw is forced open, and the nearly inch-long teat is firmly inserted.  As soon as it's seated in your maw, the hard milk-nozzle immediately begins to leak its tasty treat - a sweet fluid that seems to fizz on your tongue and light your mouth up with pleasure.  You savor the taste as long as you can, but pleasure-inducing juice soon has your cheeks bulging.  You gulp it down reluctantly, if only to make room for more.

Your eyes open wide when the delicious demon-milk hits your stomach.  It fills your core with such warmth that you think you might melt, at least until the heat begins to diffuse outward, bringing with it a tingling sensitivity that makes the tit in your mouth taste that much better.  You draw deeply on the rosy, pink nipple, sucking down even more 'milk' with every passing second, if only to kindle even more of that pleasant sensation.  The hands release you, but you stay firmly attached to your teat.  You need more.

That burgeoning heat that's soothing away your worries builds hotter and higher with every swallow, but it isn't until the lactation slows to a trickle that you notice something else - it's gathering in your groin.[if (!(hasVagina()))] The pleasant warmth builds with alarming speed, the diffused sensation pooling toward a focused point in your crotch. The heat seems to tunnel deeper into your core before returning to the surface, and with each iteration, the pulsating, almost liquid sensation feels hotter. The warmth quickly makes way to raw, unadulterated heat, which in turn rapidly transforms into a deeply rooted, scalding fire- but it takes on a subtly different tone; a different kind of heat. It’s only when the first traces of wetness begins to roll down the inside of your thigh that you put all the pieces together. **The centaur's milk has rooted a cunt into your previously genitalia-void crotch.**[do fx createVagina()]

[else] [/if]Your [vagina] is so puffy and inflamed with passion that it feels ready to burst out of your [armor], even as the drooling fem-cum makes it squish wetly with your every motion.[if (hasCock())] [EachCock] fares little better, a turgid mess of pre-cum leaking lust that seems to grow harder and more sensitive by the moment.[/if] That wonderful warmth excites you sexually, a deepening puddle of lust in your loins that makes you so hot and wet that you swear it must be what's dripping out onto the cobble below.

You're moved to the other side, with a fresh, juicy nipple for you to nuzzle.  You do so without thought, effortlessly clasping your lips in a tight seal around the heavenly nub and suckling, even as you rest your cheek against the pale, freckled skin of the melon-sized tit.  The fluid begins to flow almost effortlessly, flooding out in response to the slightest hint of suction from your hungry mouth.  Bubbling, almost boiling over, your lust mounts to higher and higher levels, your loins seeming to simmer with molten desire to be bred.  In response, you begin peeling away your [armor].  You know this delicious milk will be gone soon, and when you finish, you want to be mounted, hard.

With your [vagina][if (hasCock())] and [cocks][/if] freed, your hands unabashedly dive into your folds, spreading them as wide as possible, heedless to the discomfort.  You drink and stretch, swallow and tug.  Over and over, you give into the artificial, hedonistic desires your dual - endowed mistress's milk instills in you.  There's no fighting it, only giving in utterly as you prepare yourself to be filled, speared upon your mistress's mighty member and filled with her hot cum until your body turns into a quivering, orgasmic wreck.

The tainted centaur pulls you back even as your lips stretch forward in desperation, but at last, you pop off the nipple, disappointed.  She tilts your head to look up at her green eyes and glittering, black horns.  She's a terrible demon, a beautiful maiden, and a monstrously large, giant-like centaur, all at once.  You pant, whining with your exhalations until she gently releases you.  Flopping down nervelessly, you catch yourself before you smack off the hard stone.  You rise up again, ready to fuck, only to come up into a face full of slime-lubed horse-cunt.

The warm, rubbery lips squish down wetly as your nose slips between them, nestled deeply into that moist, bestial crevasse.  Runnels of slick fluid soak the whole of your [face] and drip from your chin in thick ribbons.  At first, this shocks you, but as soon as you realize what's going on, you do as expected an open up to taste her wetness.  She's hot, practically steaming, and her hard nub is a deliciously wet, throbbing target for your questing tongue to squeeze up to.  You lash your mouth-muscle across the sensitive buzzer, orally spanking it while you wiggle your face and lips to caress the sensitive entrance.  Just as you finally start to get into it, the giant, hot hole pulls away, joined to you only by glimmering bands of lady-spunk that soon snap.

Turning around, the demoness gives you a knowing smile even as she deigns to caress your woman-soaked visage with surprisingly gentle fingers.  She commands, "*Present yourself, my sweet little filly.*"  You do so without question, shaking like a leaf in the wind with anticipation.  By now, your copious drippings have turned your quivering [legs] in a glossy mess, soaked in liquid, feminine arousal that only entices your mistress to clop closer as you lift your [butt] high and make your [vagina] ready to be taken.  You grab hold of nearby stones with trembling fingers and fearfully look back over your shoulder as the nine-foot equine monstrosity's shadow looms closer.[if (isPregnant())]

A tingle runs through your belly as something changes, and a powerful voice smirks, "*One of my other mares will finish bearing that runt for you.  Now, that fertile womb belongs to ME.*"  You... you're no longer pregnant![/if]

Shaggy, fur-shrouded hooves stamp down to either side of your hands.  You can see the powerful muscles that drive her massive body above you, shifting beautifully under her fur-clad skin while she positions herself properly.  Her scent, still clinging to your nose and mouth and characteristic stubbornness, only grows stronger in her direct presence, mixed with a salty, masculine musk that radiates from the throbbing shaft above and behind.  Drops of her liquid desire spatter off your [butt], fairly sizzling with the heat of her need, and you feed the flared head tip lower to smear the white goop across your crack and down your lips.  You shake and nearly fall from the avalanche of pleasure, but somehow, you hold your pussy up, craving the cream filling it's so eager for.

"*Hold... still,*" the demon grumbles as she fidgets, steel-shod feet cracking noisily against the pave-stones.  Her flat tip batters up against a different part of your anatomy with near bruising force every time she tries to hit your target, but she's as awkward as the beasts her lower body resembles.  You nearly scream in surprise when she smashes it into your [asshole], but thankfully, the heavy head is withdrawn, searching for more fertile pastures.  Again, she tries to spear your pussy, but misses, sliding beneath and glossing your [clit] with a heavy coating of horse-slime.

A hand reaches down to grab your [hair] and pull back sharply.  "*Stay... put...*" its owner pants.  You have been staying put!  At least, when you haven't been shaking with barely-contained need.  The angle is somewhat painful, flexing your spine into a dangerous arch even as the force of her tug shoots needles of discomfort into your abused crown.  Then, the horse-like lower body steps forward, and you're seeing stars and smiling dopily. The flared head smashed into your semi-stretched pussy for only the briefest moment before its body's momentum carried it through your entrance and deep into your canal.  Even now, you can feel the medial ring thrumming with each beat of the centaur's heart, just inside your entrance while the fat tip butts up against your cervix.[do fx cuntChange(monster_biggestCockArea(), true, true, false)]

You sag into the welcoming penetration, pushing back against the intruding maleness in a drug-fueled stupor.  Only after a few moments of fervent grinding do you realize that you truly want to push that beast the whole way into your womb - to feel it sliding wholly and completely inside you.  "*Greedy little mare, aren't you*" the confident centaur herm asks as she begins to rock with you, the soft flare stretching wider to scrape along every sensitive nerve of your interior with surprising tenderness.  She lets go of your hair, and you meekly look up and nod, pushing your body back hard with each thrust.

The demon's horns casts a black shadow on the cobbles before you.  You curiously watch it bob with every slow drag out and inhumanly powerful thrust back in.  Each hip-jarring penetration bears pleasant fruits, in the form of heavy globs of precum that squish through your cervix and into your womb.  Small spurts of it splatter out of your well-stretched cunt as the thick cock fills every available crevice of your canal, mixed in with the clear dribbles of your own need.  By now you've begun to moan like a whore in heat, rutting with this demonic beast as hard as your body will allow, yet it still will not gratefully accept the beast's crown - you're just too small!

Smirking, the demoness asks, "*Not happy only getting half of my cock in there, are you, slut?  Let's make that troublesome cervix a bit more accepting, shall we?*"  She pushes in until her tip is smashed flat on your womb's entrance once again, but this time, she holds still.  Soft murmurs echo down from above, incoherent to your unpracticed ears but undeniably magic.  The constant trickles of demon-spooge of thicken, flowing hot and hard enough to baste your innards with, and as soon as she finishes her chanting, you 'bloom' internally, for lack of a better word.  It's almost as if your entire reproductive system is relaxing, opening gratefully to allow your mistress to more properly ravish you.  Of course, she does.

That hot horsecock is rammed into you, until you feel the folded skin of her sheath on your lips, and the heavy weight of her squirming testes bouncing off your [butt].  The proud shape of her flare is clearly visible on your stretched-out tummy, but it doesn't hurt.  All you feel is glorious fullness and the ache of so much pleasure that you fear you'll cum and pass out, all at the same time.  The delicious thickness inside you bubbles and grows, thickening with each beat of the demon's heart, and you realize she's as close as you, perhaps closer.  Timidly, you caress her thick flare through your taut skin, garnering a spurt of hot pre and a matched moan of contentment from your gargantuan lover.

"*I think I might have a new favorite mare*," the demoness pants while gleefully pounding your over-stuffed snatch, "*We just met and you've already accepted your role.  I hope you don't mind birthing dozens of imps for my personal army and helping us research more proper reproduction.*"  She's going to fuck you more?  You gleefully moan out an affirmative, and she rewards you by pounding your box harder, stuffing it full of her thick, hot member, all the way to the top of your hungry, pre-stuffed womb.

You wriggle and wail, feeling the mounting pleasure growing into an unstoppable wave of bliss, bolstered by the fevered thrusts of your horny mistress.  She moans with you and bottoms out, her pussy spraying behind her while her soaked balls slap into you with brutal force, quivering once and then suddenly shrinking.  Her flare distends your poor body further, and then a thick wave of jizm is pouring out into your uterus, filling every empty cavity with demonic virility.  Your body seizes, then goes limp, all except for you the ripples of contractions churning through your [vagina] as it milks every drop from your demonic lover.  The next jizz-bomb bloats your abdomen to purely pregnant proportions and as you scream in absolute rapture, the pressure slowly forces you off, leaving you to lie in a pile of sperm while it fountains from your abused twat.

Darkness takes you while you shiver in knocked-up bliss.[do stat lib += 50][do stat cor += 50]

<<<SCENE>>>
---
id: "herm_centaur_scenes.fem_loss_ii"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: "herm_centaur_scenes.fem_loss_iii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:350"
todo: 0
---
Later, you wake when something hard digs into your back, and as you crack your eyes open, the first thing you see is a set of equine hindquarters and prodigiously large testes.  Your next realization is that you're moving... not just moving, being dragged!  You glance downward and see that you're joined with the centauress once again, only this time, you can't see any distortion in your middle.  Your belly is stuffed so full of cum that you can't see the fleshy spear, but you can certainly feel it.  It's different now... narrower at the tip, but obscenely bloated at the base.  Even now, you can feel it stretching you to your limits to make a tight seal and slowly leaking a fresh river of jism to assault your ovaries.

The demon has you knotted on a giant dog-cock!  When did she get one of those!?  You gasp in surprise, pain, and pleasure in equal measure.  She hears you and looks over her shoulder, still slowly walking, and she smiles as she says, "*Welcome back.  I'm just taking you to your stall and making sure my devilish little children get a proper foothold in your womb.  Relax and enjoy - we'll get you fixed up once you're secured in your stall.*"

You slump down as you're dragged through dirt, over carpets, and through halls.  Various demons leer at you as you pass, snickering at the fallen champion, now little more than a willing mare.  The humiliation makes your cheeks go red, but your [vagina] drools. Some part of you is clearly enjoying it, though you aren't sure if it's a natural enjoyment or something this creature has done to you.  You sigh and shrug, raising your hands to fondle your breasts as you're dragged to your new home.  You may as well enjoy yourself.

<<<SCENE>>>
---
id: "herm_centaur_scenes.fem_loss_iii"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:362"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]**Months later...**

You sigh as your latest litter of imps clamor around your nipples, hungry for their mother's milk.  They're such greedy, ceaselessly ravenous creatures.  Having their clutching mouths on your nipples all the time makes it so hard to sleep, and it doesn't help that the 'father' insists on rutting with you and knotting you for hours until she's 'sure' your pregnant.

The rest of your days are lived out like that, interrupted only for fresh injections of demonic chemicals and thick centaur-cum.  Amazingly, the demon's experiments bear fruit, and you have the honor of birthing the first true demon offspring - the first of many.  Though you're eventually traded to a new owner once you're well-used and other sluts have been similar prepared, you keep a sense of a perverse pride through it all.  You were the first demon mother.  You helped the new species propagate and assure their dominance over lesser forms of life, like yourself.[do stat lust = maxOverLust()][do stat lib += 50][do stat cor += 50][do fx gameOver()][/if]

<<<SCENE>>>
---
id: "herm_centaur_scenes.male_loss"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: "herm_centaur_scenes.male_loss_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:379"
todo: 0
---
Dropping down, you[if (0)] try to pull yourself up with on your palms, utterly defeated in spite of the centaur's complete lack of physical attacks.[else] try to pull [oneCock] out of your [armor] in an attempt to masturbate.  You're beaten, you just want to fuck or be fucked until you're both covered in a sheen of lady-spunk or your own thick cum.[/if] She smirks as she trots up, commenting, "*That's more like it, slut.  I don't know how you got so far thinking you were some kind of [if (gender() != 2)]stud[else]queen bitch[/if].*"  She casually reaches down and grabs you by the scruff of the neck, hauling you bodily up until your head nestles between her tits[if ((player.tallness >= (7 * 12)))], even though your [feet] still touch the ground[/if].  Brushing through your hair, a hand gently caresses your back as its owner coos, "*I'm not sure you have what it takes to be one of my stallions...*"

You're shifted to the side, your face dragged along the side of a pale, freckled breast as you're moved into position.  A thick nipple, almost as wide as your finger, pushes at your lips, smelling faintly of sugary sweetness and sex all blended together.  When you don't gratefully accept it, your jaw is forced open, and the nearly inch-long teat is firmly inserted.  As soon as it's seated in your maw, the hard milk-nozzle immediately begins to leak its tasty treat - a sweet fluid that seems to fizz on your tongue and light your mouth up with pleasure.  You savor the taste as long as you can, but pleasure-inducing juice soon has your cheeks bulging.  You gulp it down reluctantly, if only to make room for more.

Your eyes open wide when the delicious demon-milk hits your stomach.  It fills your core with such warmth that you think you might melt, at least until the heat begins to diffuse outward, bringing with it a tingling sensitivity that makes the tit in your mouth taste that much better.  You draw deeply on the rosy, pink nipple, sucking down even more 'milk' with every passing second, if only to kindle even more of that pleasant sensation.  The hands release you, but you stay firmly attached to your teat.  You need more.

"*Ahh, you can be taught,*" your captor sighs.

That burgeoning heat that's soothing away your worries builds hotter and higher with every swallow, but it isn't until the lactation slows to a trickle that you notice something else - the warmth is gathering in your groin.  [EachCock] is so hard, so throbbingly turgid, that it presses painfully at your [armor], dribbling so much pre-cum that feel it'll start to run down your [legs] any second now.[if (hasVagina())] Your [vagina] fares no better, puffing up and drooling like its big brother while your [clit] grows taut and sensitive.[/if] That wonderful warmth excites you sexually, moulding your loins into a simmering blaze of desire just looking for a something to cool its ache.

You're moved to the other side, with a fresh, juicy nipple for you to nuzzle.  You do so without thought, effortlessly clasping your lips in a tight seal around the heavenly nub and suckling, even as you rest your cheek against the pale, freckled skin of the melon-sized tit.  The fluid begins to flow almost effortlessly, flooding out in response to the slightest hint of suction from your hungry mouth.  Bubbling, almost boiling over, your lust mounts to higher and higher levels, your loins seeming to simmer with molten desire to breed.  In response, you begin peeling away your [armor].  You know this delicious milk will be gone soon, and when you finish, you'll need to mount something... hard.

With your hands and body freed, you unabashedly dive down in an instant to get at your needy hardness.  You drink and squeeze, swallow and stroke.  Over and over, you give in to the artificial, hedonistic desires your dual-endowed mistress's milk instills in you.  There's no fighting it, only giving in utterly as you prepare yourself to be used as a sperm-pump, ridden mercilessly until you spew your molten lust into her fertile nethers, a helpless stud only alive to knock her up over and over again.

The tainted centaur pulls you back even as your lips stretch forward in desperation, but at last, you pop off the nipple, disappointed.  She tilts your head to look up at her green eyes and glittering, black horns.  She's a terrible demon, a beautiful maiden, and a monstrously large, giant-like centaur, all at once.  You pant, whining with your exhalations until she gently releases you.  Dropping nervelessly in the grass, you twist and writhe, trying to rise and jerk off all at once.  Of course, it fails, and by the time you get your hands down to push up, a shadow falls across your view.

The equine half of your oppressor is directly above you, dripping strands of thick, female cum onto your face while her hard cock rains its pre-jizz over [eachCock] in a show of supreme dominance.  Still, you try to rise - perhaps due to foolish pride, desire, or just sheer instinct.  The centaur drops down before you get a few inches up, smashing her cunny into your face and bearing you to the ground.  Her weight is immense, and though some is kept on her forelegs and little spread to the haunches on either side of your face, you still get buried nose-deep in sloppy, black-lipped snatch.

Thick balls settle over your neck, and you can feel the shaft of her gigantic horse-dong stretching across your [chest] towards your waist, pulsing fitfully.  With her heavy, furred body in the way, you can't get to your own loins.  Hell, you can barely breathe, and what little breath you do suck in is so filled with pheromones that your[if (hasBalls())] [balls] feel fit to burst![else] manhood feels swollen to bursting![/if]  Realizing the only way out will be with your tongue, you open wide[if ((player.tongue.type != 0))] and uncoil your inhuman length to spear[else] and begin to lap[/if] at her inhuman entrance.  She whinnies in delight, grinding her clydesdale-sized bulk back and forth on your face as you start to get into her eating her out.

Moisture drizzles down your cheeks as her already-swollen vulva gets fatter with need.  Her fluids seem to be coming faster and faster, and you have to swallow some of them just to keep from drowning.  Surprisingly, it has a remarkably mild, palatable flavor.  If anything, she tastes slightly sweet, which isn't quite what you would have expected from her potent scent alone.  As turned on as you are, it doesn't take long for you to forget your dire straight and focus on tending to the inhuman woman's needs, licking, slurping, and sucking at her clit with gusto.  She's soon trembling and gushing across your [face], matting your hair with a final, explosive burst of fem-spunk.

At last, your moist, feminine prison is removed.  Rather than lifted, it's simply dragged south.  [OneCock] nearly catches on her fleshy sack, but it bounces up and over, stroking you with the smooth, sweaty skin as it asses south.  The motion is made all the more awkward by the sight of the centaur's hind legs trying to assist her locomotion, but soon enough she's just on your [legs], the heat of her gash steaming [eachCock] with drizzles of fem-lube. The demoness looks over her shoulder, pale cheeks stained pink with her body's lust as she asks, "Are you [if (gender() != 2)]man[else]herm[/if] enough to mount me?  Or do I need to peg you for encouragement?</i>" 

That gets you to sit up quick.  You aren't sure anyone could take something like that without rupturing something.  Besides, you'd be jumping that twat in a heartbeat as worked up as you are, thread or no.  You stretch forward and aim your [cock [$ smallestCockIndex()]] into her slobbering twat.  Her fur twists between your fingers as you drag yourself up and in, pulling your torso up onto her back and with such desperation that you nestle deeper inside her, your [legs] partially escaping their weighty imprisonment.  It's an agonizing position to be in, but you will NOT be denied access to the slick caresses of her gushing slit.

The pressure on your lower body vanishes, your [feet] raking through the grass before clearing it entirely.  The demon-taur stood up, taking you with her!  You stretch your hands forward for a better grip, securing yourself just in time for her to give a little buck, bouncing you out and in with inertia alone.  Shuddering, you nearly lose your grip as pleasure wracks your body.  Your [cock [$ smallestCockIndex()]] is getting exactly what it wants, but you're having to work damned hard to maintain your position.

The buxom redhead snickers, "*If you can't even stay in my pussy, you're worthless as a mate.  I guess I could use you as a cock-sleeve, but after a few fucks I'd  probably just toss you out.  I don't like my toys once they start to gape, and they start to gape fast.*"  Her balls jiggle against your [legs] as if to emphasize her point.  You whine but wordlessly cling tight.  Her pussy is divine, and your drooling, dribbling dick won't give it up without a fight!  You throb inside her passage, the muscular tunnel rippling and squeezing with every movement she makes.

Looking back, the demon gives you a knowing smile, while her horns seems to drink the very light around her.  Abruptly, she begins to trot down the path towards an archway.  You hang on, fucking her to the rhythm of her movements.  It isn't even through your own volition that you get to pound at her pussy - her movements utterly control the tempo of the fuck.  Your only choices are whether to hold on and fuck her or let go and be her anal cocksleeve.  With all the aphrodisiacs she fed you, your dick isn't even giving you that choice.

In light of your hapless situation, you cling tight and watch as you're given a rampant, dick-squeezingly tight tour of the demons' headquarters. You're taken past masturbating succubi, fapping incubi, and even snickering imps.  All manner of demons sneer at you, the once champion, now a slave to a centaur's sodden snatch.  The sheer, debauched exhibition of it sends a spike of pleasure to your [balls], the upwelling of desire burning with wet heat that seems to dwarf the roaring furnace that is the demon's thighs.  Your burgeoning orgasmic sensation is brought to a screeching halt along with your mistress when she comes to an abrupt stop.

Then, someone else joins you on the centaur's back - it's an omnibus[if ((flag.D1_OMNIBUS_KILLED != 1))], and a familiar one at that[/if].  She wears a black reflective bra, though you swear you can see pink protrusions under the shiny fabric, wriggling around constantly.  As expected with such dress, her nipples are hard as bullets.  A bulbous, ten-inch penis bobs between her thighs, thickening nicely as it fills to its full size, kissing your lips with a moist bead of pre as it fully erects.  The omnibus[if ((flag.D1_OMNIBUS_KILLED != 1))] overseer asks, "*Remember me?  I thought it only proper that I thank you for letting me live.  Now, be a good boy and suck my dick - show all everyone just what a horny, helplessly fuckable toy you are.*"[else] asks, "*I hope you don't mind slurping down a little cock, because you're going to anyway.*"[/if]

The second herm grabs you by the[if ((player.horns.type != 0))] horns[else] head[/if] and sidles forward, ramming her glans into your mouth and down the back of your throat.  You can feel her glans pulsing deep inside you, and as soon as the herm starts moaning, the centaur starts trotting forward again.  Amazingly, having her holding you up makes it easy to maintain your position and keep your dick bouncing in that hot twat. Fuck it! You're too horny to care anymore.

Slurping hard, you lick and suck the dick in your throat, so busy tending to the omnibus that you barely the notice the throbbing ache in your loins.  You cast lusty, inviting eyes around at every feminine form you see during journey to the stables, located in some backwater, seemingly forgotten part of the fortress.  You quiver with need and explode in passion, moaning into the Omnibus's cock as your [$ desc('cock', smallestCockIndex())] spends its lust into the oozing horse-pussy, wasting your champion-seed to father nothing more than a batch of shiftless imps.

The vibrations of your moans of pleasure set the omnibus alight with delight, and her dick surges deeper down your throat, releasing a thick batch of creamy seed to fill your belly.  Shuddering in bliss, you swallow and cum over and over, spunking up the equine cunt happily while swallowing an equal measure orally.  Locked in cunt and on cock and finally allowed orgasm after an endlessly long tease, you feel as if you're atop an orgasmic wave, riding the spooge all the way into shore.  The hot vice around your dick quivers and squirts thanks to your donation.

As your climax-contractions slow, the omnibi withdraws with a smirk.  "*Thanks, maybe I'll come back to try some of that champion-spunk once my big friend is tired of you.  Then again, maybe I'll just ride your face like the fuckable cunt-hole it is while the centaurs take turns getting knocked up on your worthless fuck-tool.*"

The centauress backs you into a wall, clamps snapping shut over your [legs] to hold you in place.  In a panic, you try to wriggle free, but the omnibus easily wrangles your arms into a matching set of restraints.  Once suitably immobilized, she kisses you hard, her ruby lips burning hot against yours for the briefest moment.  It's at this moment that you realize your dick is still rock-solid and ready to go again.  Then, the kiss breaks, and the omnibus wings away.

At the same time, your centaur mate steps away, still joined to you by webs of sexual fluid that gradually snap.  As she departs, you realize you're bound up in a stall, tied to a wall, and you swear you can see lines of hooves waiting their turn from under the wood frame.  An albino woman with ivory horns clops in next.  She pivots, and you're given your first glimpse of your second 'wife'.  You've got a lot of demons to inseminate.

<<<SCENE>>>
---
id: "herm_centaur_scenes.male_loss_ii"
npc: "herm_centaur_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/HermCentaurScenes.as:464"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]As the years roll by, you see lots of pussy, and lots of injections.  They test all kinds of cocktails on you.  Ones that makes your balls swell, or your seed runny, or thick, or even black.  Eventually, one of your children comes out as something other than an imp.  The first proper demon infant.  Too fucked up to feel anything but pride, you can only marvel at your amazing virility as you seed the birth of a new species, knocking up every demon with a cunt in a month-long orgy.  Your jism fuels the ascendency of an entire race, dooming Mareth.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.meet_at_elevator"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Pay Toll", "goto": "incubus_mechanic_scenes.pay_da_toll", "if": "((flag.D3_MECHANIC_LAST_GREET == 0)) && ((player.gems >= 500))"}, {"label": "Suck Dick", "goto": "incubus_mechanic_scenes.suck_incubus_dick", "if": "((flag.D3_MECHANIC_LAST_GREET == 0))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "((flag.D3_MECHANIC_LAST_GREET == 0))"}, {"label": "Suck Dick", "goto": "incubus_mechanic_scenes.suck_incubus_dick", "if": "((!((flag.D3_MECHANIC_LAST_GREET == 0))) && ((flag.D3_MECHANIC_LAST_GREET == 2)))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "((!((flag.D3_MECHANIC_LAST_GREET == 0))) && ((flag.D3_MECHANIC_LAST_GREET == 2)))"}, {"label": "Pay Toll", "goto": "incubus_mechanic_scenes.pay_da_toll", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == 0))) && !((flag.D3_MECHANIC_LAST_GREET == 2))) && ((flag.D3_MECHANIC_LAST_GREET == 1))) && ((player.gems >= 500))"}, {"label": "Suck Dick", "goto": "incubus_mechanic_scenes.suck_incubus_dick", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == 0))) && !((flag.D3_MECHANIC_LAST_GREET == 2))) && ((flag.D3_MECHANIC_LAST_GREET == 1)))"}, {"label": "Fight", "goto": "@ext:startCombatImmediate", "if": "(((!((flag.D3_MECHANIC_LAST_GREET == 0))) && !((flag.D3_MECHANIC_LAST_GREET == 2))) && ((flag.D3_MECHANIC_LAST_GREET == 1)))"}, {"label": "Lift", "goto": "incubus_mechanic_scenes.use_lift_post_defeat", "if": "((((!((flag.D3_MECHANIC_LAST_GREET == 0))) && !((flag.D3_MECHANIC_LAST_GREET == 2))) && !((flag.D3_MECHANIC_LAST_GREET == 1))) && ((flag.D3_MECHANIC_LAST_GREET == 3)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:43"
todo: 0
---
[if ((flag.D3_MECHANIC_LAST_GREET == 0))]

A[if (fn("incubus_mechanic_scenes.metIncubusMechanicInD1"))] familiar,[/if] demonic mechanic lounges against a gleaming, metallic control panel[if ((flag.FACTORY_INCUBUS_BRIBED > 0))], a rolled-up hentai magazine tucked neatly into the chest-pocket of his overalls[/if][if (fn("incubus_mechanic_scenes.metIncubusMechanicInD1"))]. This is the same incubus you met back in the factory! He still sports his familiar, stained coveralls, and the crotch is as torn as ever, revealing a cock that looks like an odd hybrid of a tentacle, a bumpy demon-dong, and a stinger-ringed anemone cock. While you watch, it idly divides into two... four... eight narrow, writhing tendrils before merging back together into a three-inch-thick monster-cock.[else]. He sports a pair of stained coveralls, with the crotch torn open, revealing a cock that looks like an odd hybrid of tentacle, a bumpy demon-dong, and a stinger-ringed anemone cock. While you watch, it idly divides into two... four... eight narrow, writhing tendriles before merging back together into a three-inch-thick monster-cock.[/if] It stiffens under your ocular attentions, and a timeless voice with the smoothness of silk, yet an undercurrent of rumbling gravel calls, "*Eyes up here, Champion.*"

Scowling a little at being caught so openly studying his erection, you level your gaze at the haughty incubus.

[if (fn("incubus_mechanic_scenes.metIncubusMechanicInD1"))]"*Once more, you bumble[else]"<i>You've bumbled[/if] into a hornet's nest, none the wiser for your previous experience. Did you expect not to get stung? Did you expect that you'd simply meander up to the queen without being torn apart by her loyal drones?*" He smirks at the word 'drone,' one corner of his mouth twisting in a way that stretches his infernal face into a handsome, sardonic smile. Smiling wider, he admits, "*Well, you did get this far, and I'd rather not risk bruising my fantastic body in a fight, so how about this: I let you ride the lift down to safety, and you suck my cock - or give me 500 gems, I guess.*"

He's offering you a deal?

The incredulity must be plain on your [face], because his smile parts with an edge of worry. "*Listen, I just like to get paid, slack off, and fuck. I'd rather not risk my life if I can help it. So how about it? You get a safe exit, and I get my dick sucked... or get a little richer, maybe.*"

The mechanic doesn't seem like he'd stop you from turning around and walking back into the complex, but if you want to use the lift, you're going to need to accede to his demands or fight him. What do you do?[else][if ((flag.D3_MECHANIC_LAST_GREET == 2))]

As soon as the incubus mechanic spots you approaching, his wriggling, exotic cock settles slightly, growing longer and thicker in anticipation. The demonic, corrupted nubs that encircle its girth pulsate as the whole of his dong floods with arousal, and you cannot help but imagine the feel and taste of it on your tongue once more, the corrupted flavor making your mouth salivate with such intensity that you're forced to swallow to keep yourself from drooling all over yourself. Why is his dick so goddamn delicious?

The grinning demon offers, "*If you want to use the lift, you'll need to pay the toll.*" He strokes himself enticingly, no longer offering you a more standard form of payment; only the musky aroma of his tumescent cock.

It appears that your only options are to walk away, suck his cock, or fight him.[do fx takeLustDamage(10, true)][else][if ((flag.D3_MECHANIC_LAST_GREET == 1))]

"*Back again?*" the incubus queries while he reclines against the softly thrumming machinery. "*I was just calibrating my baby here. Now she purrs like a kitten.*" He affectionately pats the metal devices that power the lift. "*If you want to use her, you're going to need to pay up, [name]. 500 gems seems fitting recompense, but between you and me, I'd rather have you on your knees polishing my python here.*" The mechanic's cock suddenly rears up, swaying back and forth in a decidedly snake-like motion, the light glistening off his purple-hued pecker as it stiffens encouragingly.

The very air seems to thicken with the scent of it. His musky aroma is powerful and potent, and you nearly comply with the latter portion of his request before common sense surfaces.

Do you leave, pay him for the lift, suck his dick, or just fight him and be done with it?[do fx takeLustDamage(10, true)][/if][/if][/if]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.pay_da_toll"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: "d3.exit_d3"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:104"
todo: 0
---
[do flag D3_MECHANIC_LAST_GREET = 1][do stat gems -= 500]

You unceremoniously fill a small pouch with 500 gems and toss it to the incubus.

He lamely says, "*You know, I wasn't really serious about the gems. Are you sure you don't want to suck my dick instead?*" The demon offers you your bag full of money back.

You shake your head. If you wanted to suck his dick, you would've said so. "*A deal is a deal.*"The male sighs. "*Fine, fine. You've gotta run out of gems sometime anyway, right?*" You smirk and step onto the platform, chuckling at the incubus as his visage vanishes behind the lip of a sheer cliff. There's a railing to hold onto as you're lowered down to the mountains. While the platform does rock from side to side along the slow trip down, its motions are not erratic enough to put you in any significant danger. Even better, you aren't bothered by a single harpy along the way. This section of the high mountains seems to have been cleansed of them.

The platform touches down roughly thirty minutes after your departure, and you head back to camp with all due haste.

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.use_lift_post_defeat"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: "d3.exit_d3"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:125"
todo: 0
---
You spend a minute or two fiddling with the lift controls, trying to understand how, exactly, to control the contraption. When you think you've got a handle on the system, you tug on a lever with authority and hastily step onto the platform.

There's a railing to hold onto as you're lowered down to the mountains. While the platform does rock from side to side along the slow trip down, its motions are not erratic enough to put you in any significant danger. Even better, you aren't bothered by a single harpy along the way. This section of the high mountains seems to have been cleansed of them.

The platform touches down roughly thirty minutes after your departure, and you head back to camp with all due haste.

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.suck_incubus_dick"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: "d3.exit_d3"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:136"
todo: 0
---
[do flag D3_MECHANIC_LAST_GREET = 2][if ((player.gems < 500))]You spare a glance to your depleted pouches and admit, "*I guess I'll suck your dick then.*"[else]You shrug and smile. "*I guess now is as good a time as any to suck some dick, huh?*"[/if]

Stiffening further at your declaration, the demon agrees. "*It's probably the best idea you've had since coming through the portal. Come on then.*" He slumps down against a bare spot on the console, edging his narrow hips forward to place his large cock at the perfect height for you to kneel and pleasure. "*It ain’t gonna suck itself.*"

Scowling a little, you go ahead and get down off your [feet], bringing your [face] level with the pulsating, sexual monstrosity that seems to be growing larger by the second. This close, you can make out every fast-pumping vein. His tumescent crown pulsates, the helmet thickening and darkening with pleased engorgement. The demonic nodules that line the head fill, becoming more distinct: so hard, sensitive, and ready to stimulate you with their exotic texture.[if (hasVagina())] You find your crotch becoming[if ((wetness() <= 2))] even more soaked than normal[else][if ((wetness() <= 4))] wet with fresh lust[else] sticky with lust[/if][/if] at his masculine scent and appearance.[else][if (hasCock())] You feel a heady, turgid warmth growing in your own crotch, mirroring the ardor displayed by the cock you're about to service.[/if][/if] A patch of neatly trimmed pubic hairs lead up his abdomen to a set well-defined muscles, half-hidden under his loose not-so-coveralls.

It's so close, you could just reach out... and touch it. Your hand is so close now, stretching out, fingers trembling while your other hand fidgets nervously at your belly. Your nostrils flare as you drag in a fresh breath of his pheromones, and your lips part. Your tongue slips out, licking to moisten them. A good blowjob needs lubrication, after all. Eyes crossing to watch the stiff shaft, you press your tongue to the underside, sampling its slightly salty flavor, the taste of skin and sweat intermingling into a potent, undeniably masculine flavor. It bounces on your taste buds, oozing out a stream of clear, sweet fluid.

A hand rubs through your [hair], and an affectionate voice encourages, "*Ohhhh, that hits the spot.*" With the corners of your mouth curling upward excitedly, you close your lips around that heady member, just behind the nubby tips, slipping down its length slowly, letting it ooze its pre-ejaculate in a line down the center of your tongue on its way into your throat. You get about four inches before pulling back, gasping in a quick breath and swallowing his juice. It's so delicious that you find your tongue slipping back out to circle the head, lapping up the excess from his crown; it truly does seem to be a crown with the way the nubs adorn its perimeter, protruding like ornamental designs for your tongue to weave and slide around, sloppily polishing each to a mirrored spit-shine.

The incubus sighs, slouching a bit lower in his impromptu seat, his hooved feet spreading a little wider to allow you better access. "*Now this is the life,*" he muses, with an affectionate pat. The very air around him seems to thicken, making it harder to breathe. You find yourself taking big, deep breaths just stay comfortable. The scent his partially polished rod exudes seems just so... potent, headier than it was a moment ago, and you sway drunkenly, tongue hanging out. Gods, you want to taste him!

You lean in toward him once more, taking the incubus's first four inches in with almost feverish eagerness, his throbbing thickness filling your mouth with its sinful heat, leaking its sticky lust into your throat. You whimper and move forward a bit, slowly pushing the head of his cock towards your throat. It would normally be difficult to take so much dick into your mouth, but he slides in easily. He's so wet and slick with spit. So very slippery. He doesn't bother your gag reflex at all, honestly. It’s like his cock was meant to fill your face, to slip through your lips and touch to your throat... to slide into your tight, constricting esophagus. You gulp another inch in, drawing him into your throat. It's so easy that you begin to do it almost reflexively, swallowing inch after inch of dripping demon cock.

No matter how many times you do it, there always seems to be more dick just waiting to fill your face, and it's getting thicker every time. The pulsating nodules scrape your tongue and cheeks as they slide past. Your jaw stretches around its throat-filling passenger, struggling with the increasing thickness. A heat is building in your belly, separate from the fires of arousal that rage in your loins. So pleasant and yet so right, that warmth spreads more and more, and it takes you a little while to realize that the incubus must be releasing quite a lot of pre to fill you so. With a mighty push, you thrust yourself forward until balls rest on your chin and your nose is buried in the demon's pubes. You hold the pose for a bit, extending your tongue to slather the mechanic's balls in spit, wanting him to feel how completely you've taken him, to revel in the tightness and shameful eagerness his cock has excited in you.

After a few breathless moments, you start to let him out, sliding back, dragging those nodules over your tongue. His head swells inside you, making the parting a little more difficult and leaving a trail of cockslime down your throat. Once nearly a foot of cock is glistening in the air, you realize just how long he's become. The swollen tip emerges from your throat, and you lick it with your tongue as it passes, gathering a huge, cheek-bulging batch of pre-cum in your mouth as it exits.

You grab him by the balls with one hand and start to jack him off with the other, your spent spit starting to froth and bubble from your vigorous jacking. You swallow and start gasping, trying to catch your breath after holding it during the quality deepthroating, only hungry for oxygen so that you can take him again without worrying about passing out on his gloriously sensual phallus. You can taste him everywhere: in your mouth, in your throat, and even coating your teeth.

Nuzzling the incubus's sloppy cock, you grind your cheek on the head, letting it mark you with its leaky fuck-slime. Gods above, it's so hot and wet and right. You can't take it anymore! Yanking it over, you jam it back in your mouth and swallow it with practiced ease, gobbling the immense cock, now so thick that its whole length makes your jaw creak as it passes through your 'o'-ring of a mouth. It slips and slides on the lubricant it left behind last time, and in no time flat, you're back to nuzzling his pubes and licking his balls. This time, you don't content yourself with that.

You wrench your head back, dragging eight inches of corrupted fuck-pole out of your slippery throat, and slam your face back into his abdomen, fucking his twitching demon-cock with your eager mouth and tight throat. You bounce right back off to repeat the action again. Spit is flying from the corners of your mouth; your belly is now nearly filled with drizzling pre-seed, and the cock is convulsing in your lips so hard that it may as well be having a seizure. The incubus's grip, once calm and reassured, has gone shaky and uncertain. His hips twitch wildly, and he moans, "*Ohhhhh... ready, slut?*"

You would nod if you weren't so busy face-humping the demon's sexy groin. He doesn't seem to care one way or the other, because you see his balls twitch in his sack and lift, tightening snugly against his crotch as they churn and unload. Not a split-second later, you feel the whole of his rod thicken, fat with undelivered cum. The nodules dig into the walls of your throat, and your belly abruptly gurgles, rounding a little from the sheer volume of incubus batter your gut was just inseminated with. A second surge follows an instant later, pressurizing your stomach with spunk. You're so stuffed with spooge that three inches of cock slide back out your mouth, and when the third pulse of jism fires, it pushes him the rest of the way out, filling your esophagus as it exits. The fourth bulges your cheeks before the still-shooting crown escapes your lips and paints your face. You cough and sputter, spunk spraying over your [chest] as you catch your breath. Rope after rope of alabaster goo splatters across your hair as the incubus finishes cumming.[do fx refillHunger(80)]

You both sag back, sated in entirely different ways. He looks more than a little drained, shuddering in bliss and gasping, "*I, ung... I was a little pent-up.*" In spite of that, his balls begin to swell up almost immediately, becoming a little bit larger than they were a moment ago. You have a hunch that if you sucked him again, he'd cum just as hard, and while the thought sends a shiver of pleasure through your well-stuffed body, you remember that you wanted to get back to camp.

Stumbling onto the elevator, you cradle your cum-pregnant middle and gesture for him to lower you. He does so, a smile that would shame a cheshire cat plastered on his face as he disappears behind the lip of a cliff. **Damn, that was hot.** You wind up masturbating most of the way down the elevator before stumbling into your camp as a pent-up, sexually fixated wreck.[do stat lib += 5][do stat cor += 5][do stat lust += 100]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.beat_da_mechanic"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill", "goto": "incubus_mechanic_scenes.kill_mechanic"}, {"label": "Let Go", "goto": "incubus_mechanic_scenes.let_mechanic_go"}, {"label": "Buttfuck", "goto": "incubus_mechanic_scenes.buttfuck_the_mechanic__hpVictory", "if": "((cockThatFits(200) >= 0))"}, {"label": "Ride Cock", "goto": "incubus_mechanic_scenes.ride_mechanics_cock", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:192"
todo: 0
---
[do flag D3_MECHANIC_LAST_GREET = 3]The mechanic collapses, his overalls hanging open as he reaches down for his exposed, dangling cock to wildly masturbate. He seems surprisingly human like that, just as mortal as anyone. You could let him go, play with him some, or cleanse the world of another demon.

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.kill_mechanic"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:210"
todo: 0
---
[do flag D3_MECHANIC_FIGHT_RESULT = 1]He proves blessedly easy to kill, and you roll the body off the cliffs to avoid alerting any of Lethice's other ilk.[pg][if (perk.Purifier)][do fx purifyDemonBonus()][/if][do goto @camp]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.let_mechanic_go"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:223"
todo: 0
---
[do flag D3_MECHANIC_FIGHT_RESULT = 2]Feeling merciful, you point off the side of the cliff. *"Leave this place and never return. If you do, I might have to kill you. I'd rather not shed any more blood than necessary, but I will do what I have to in order to cleanse this land. Leave and never return. Maybe you can find your own peace without driving everything around you to corruption."*

The incubus[if (0)] slowly struggles to his feet[else] reluctantly stops masturbating[/if], nodding. His skin cracks as two leathery wings unfurl. *"If that's how it has to be.... For what it's worth, I hope you win. Lethice is a bitch."* Slowly walking towards the cliff, he beats his wings and lifts off the ground. "*Come visit me sometime. Maybe I can show you a good time as thanks.*"

The incubus mechanic flies away for good, though you can’t can say whether he will wreak havoc or live quietly.[do goto @camp]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.buttfuck_the_mechanic"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:240"
todo: 0
---
[do flag D3_MECHANIC_FIGHT_RESULT = 3]

The incubus may have done his best to seduce you with his[if (!(0))] throbbing hard[else] gently bobbing[/if] dick, but you've got a better idea. You got more than one look at the curvature of his butt while you were fighting, tempting your burgeoning bulge to the point of distraction. You hastily remove your [armor] and smile. [EachCock] springs up, full and hard. You take[if ((cockTotal() > 1))] one[else] it[/if] in hand, pumping slowly as you eye your tainted prey. He whimpers[if (0)] in need, and[else], but[/if] his cock seems to get even bigger and harder. The poor guy doesn't realize what a reaming he's in for.

Grabbing hold of him by the denim of his overalls, you forcefully lift and twist, forcing him onto his hands and knees. His tail limply thrashes and finds its way around your waist, as if feigned affection could somehow improve his position. It doesn't make a difference to you. You give his taut sack a playful flick, making him wince, and grab the edges of his crotch hold. With a mighty yank, you tear the offending hole open into a revealing chasm. The incubus' pucker clenches as it's exposed to air. It looks tight enough to pleasure a toothpick.

"*Wouldn't you rather I fuck you?*" he offers, a last-ditch attempt to sway you from your current course.

Smack! Your hand falls across his purple ass. A reddish handprint slowly blossoms there. You give his bubbly boy-butt a few more swats for good measure, admiring the way his ass practically glows from your attentions. The demon is close to tears, but his cock is more erect than ever. It's practically stabbing into his chest with how hard it is, and the tip is weeping long strands of pre-cum onto the floor. It appears your choice of fucktoy has a masochistic side. Good for him; it'll make what's coming a little more pleasant for him.

You grab [onecock] with one hand and the incubus' waist with the other. Your heart is hammering in anticipation. Growling in the back of your throat, you align[if (flag.SILLY_MODE_ENABLE_FLAG)] tab C with slot buttfuck[else] your eager tool with the corrupted anus[/if] and steadily push. At first, his asshole shuts you out. The sphincter is just too tightly clenched for anything, let alone something so full and thick, to fit inside. You give up on the push and begin rocking your [hips] back and forth, getting his soon-to-be-stretched hole used to the idea of having you inside him. A droplet of pre-cum escapes your [cockhead] as you work, smearing over him.

The incubus's now-slickened pucker quivers, and that's all the opening you need. Your [cockhead] slips in during a moment of looseness. In that second, you turn his crinkly rosebud into a smoothly stretched o-ring. The incubus moans, though whether in pleasure or pain, you cannot tell. You slap his ass and feel him clamp down on you with renewed vigor, briefly arresting your progress, but he can't squeeze that hard all the time. His asshole relaxes after a few seconds and lets another inch in.

"*Just relax and let it happen,*" you instruct as you slowly squeeze another inch inside him. The incubus' insides are just so... so tight around your length and so warm compared to the outside air. You lean down over him, listening to him grunt, enjoying the feel of his entrance slowly slackening as he obeys. A huge blob of pre or cum (you can't be sure, which) splatters into the growing puddle below him as your [cockhead] inexpertly milks his prostate. The incubus shakes from head to toe, and you feed yourself in to the halfway point.

You enjoy the muscular tightness of the demon's tainted anus for a moment, but he has ideas of his own. An inch of cock vanishes inside him, pulled inside by contractions a human could never manage. Gods, it feels good, and he's just getting started. He's pulling you inside him like some kind of sucking vacuum, drawing the entirety of your length inside him in seconds. You gasp, barely having the presence of mind to paddle his rosy asscheeks for his disobedience, but that only encourages him. Muscular ripples roll around your [$ desc('cock', cockThatFits(200))] in a way that conjures up the image of the inside of a tornado - a suckling, insatiable vortex that's twisting and stroking until it pulls everything inside it.

The demon has the audacity to smile back over his shoulder at you. "*You didn't honestly think I wouldn't find the pleasure in a little buttlove, did you?*" He smirks and squeezes you so expertly that you feel ready to explode.

No! He's not going to win, even if him 'winning' is just making you cum into his asshole. You put your hands on his near-bruised bottom and pull away, struggling with all your might to extract your [$ desc('cock', cockThatFits(200))] from his hungry asshole. It's slow-going, and tremendously pleasurable, but you manage to extract yourself with a noisy 'schliiiiiiiiick' that never seems to end. When you finally pop your [cockhead] out, you adjust your positioning and thrust with all your might, slapping your [hips] into his curvy backside with enough force to audibly slap. You hear the echo of your dominance rebound off the walls of Lethice's fortress, washing over her prone lieutenant.

You can actually feel your [cockhead] nearly mashing his prostate flat as it grinds past. Shuddering, the incubus loses his focus, and his butthole slackens. You don't give him a chance for a second wind, bouncing back off and immediately starting your next thrust. Your hold is firm, and your strokes sure. His ass bounces beautifully with each prick-hilting slam against it. Down below, the demon's nubby phallus is bobbing back and forth like a pendulum, practically pissing out streams of pre-cum each time you bottom out. He's getting awful close, and all he can do is gasp and drool.

Switching to a one-handed grip, you lavish him with more swats and slaps, paddling one side, then the other, raining blows down upon his crimson cheeks in between punishing thrusts. His asshole feels looser with each stroke, more like a personal, well-used onahole. You can't wait to finish and watch your cum drizzle out of his gaped entrance.

"*S-slow down,*" the demon stutters between shudders of pleasure.

Your own pleasure rising, you start fuck him even faster. "*No.*"

The incubus's dick-flopping diminishes as it begins to properly engorge once more, aiming higher with each beat of the demon's heart as he nears his orgasm. You push him down a bit so that your [$ desc('cock', cockThatFits(200))] will press more powerfully across his prostate, panting from your own exertion. It's enough. The demon mewls out a long, high-pitched moan and erupts, painting a line of white up his overalls all the way to his chin. The next blobs of cum splatter off his chin. Each new ejaculation seems a little larger than the one before. You're doing your best to milk him from behind, and he's doing his best to whimper like a bitch and paint his face. A smile breaks across your face. It's more than a fair trade.

Eventually, the spent demon finishes, dribbling semen so weak that it's practically clear into a salty puddle between his knees. You don't slow or stop. In fact, your [$ desc('cock', cockThatFits(200))] feels bigger and harder than it was a few seconds. The velvety folds of the demon's pre-slickened asshole are caressing you wonderfully, slowly egging you towards a climax of your own. You fuck him hard enough to knock him off-balance, dropping his cheek into his own spooge-puddle. Then, you cum, flooding your toy's asshole with its reward for a job well done.[if ((cumQ() <= 250))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out after depositing your meager load into your demonic fuck-hole. One slick strand of creamy spunk is leaking out over the demon's ballsack.[else][if ((cumQ() <= 1000))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out of the demon's creampied fuck-hole with a smile. His stretched-out ass looks virtually glazed with cum, and you can see small rivers of it trickling down over his balls and slowly shrinking cock.[else][if ((cumQ() <= 2500))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out of the demon's well-fucked asshole with a smile. As soon as the bulk of your dick unplugs him, a river of white spills out, washing over his balls and cock to drip down into his puddle. You smirk at the white-glazed demon. His butt is still full of your spunk.[else]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out after depositing a massive, belly-bulging load directly into the demon's guts. A tidal wave of goo bursts out of his over-pressurized asshole to fall on the ground, and as it dies off, small rivers of ivory spunk escape the lake in his ass to run down his balls and cock. His belly is[if ((cumQ() <= 5000))] pudgy[else][if ((cumQ() <= 10000))] swollen[else] absolutely gravid[/if][/if] with the distended weight of the cum packing his body. From time to time, fresh streamers of sperm squirt out of his thoroughly cream-pied backdoor.[/if][/if][/if]The incubus slumps down into the puddled semen, gasping in exhaustion.

You wipe your [$ desc('cock', cockThatFits(200))] off on his practically glowing bottom before turning to re-dress. When you turn back, he's gone, though a trail of white drops indicates the direction of his flight. It looks like he fled towards the cliff, perhaps growing wings. Oh well, that's one less obstacle between you and Lethice.[do fx sexReward("no", "Dick")][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.ride_mechanics_cock"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Demon", "goto": "incubus_mechanic_scenes.ride_mechanics_cock_ii"}, {"label": "Horse", "goto": "incubus_mechanic_scenes.ride_mechanics_cock_ii"}, {"label": "Dog", "goto": "incubus_mechanic_scenes.ride_mechanics_cock_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:339"
todo: 0
---
[do flag D3_MECHANIC_FIGHT_RESULT = 4]Well, he does have quite the thick, throbbing piece of male genitalia on display for you.... There's no sense in letting a good cock go to waste, right? You stalk over to him, looming over the defeated demon with a predatory grin. Your tongue flicks out to lick your lips. Meanwhile, your lower ones go suddenly and irrevocably slick, excited and instantly ready for a helping of thick demon-cock. Your [vagina] is getting warmer and warmer as you tease the poor demon, leaving him to wonder if you're going to kill him or fuck him. The worry is as obvious on his face as the upraised tumescence that jabs spear-like out from his crotch, aimed straight at you.

Abruptly, you drop your [butt] down on top of him, sitting square on top of his chest[if ((player.tailType != 0))], tail draped across his face[/if], and casually begin to undress. Looking over your shoulders, you see hope in his soulless eyes. You tease, "*I wouldn't want to stain my clothes when I finish you off, would I?*" His dick wilts a little at that, and he looks about to faint. Giggling, you toss aside your [armor] and grab hold of his mostly-hard cock, feeling the corrupted, textured nodules that encircle his shaft flaring up at your gentle squeeze. He firms up nicely in your grip, filling back to a pulsating, rigid hardness in seconds.

"*Hey, you can transform your dick, right?*" you call over your shoulder.

The demons voice comes back as a dry, irritated rumble. "*That and more, mortal. Would it please you to shape my cock for your pleasure?*"[if ((perk.BimboBrains || perk.FutaFaculties))]

Giggling, you answer, "*Like totally! Let's give you a cock makeover!*"[else]

Nodding and languidly stroking his fantastically useful phallus, you answer, "*Maybe. I still haven't decided what to do with you.*"[/if]

What kind of dick would you like the incubus to have when you fuck him?

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.ride_mechanics_cock_ii"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:370"
todo: 7
---
[do flag D3_MECHANIC_COCK_TYPE_SELECTION = 0][if ((0 == 0))]Giving the incubus's sweaty cock an affectionate squeeze, you decide, "*I think I like this just the way it is."* With your hand, you cup his balls and tenderly stroke his surprisingly smooth, supple sack for emphasis, rewarding him for not struggling any further. He moans and releases a dollop of pre-cum from his tip, coating his own glans is liquid excitement. Around his swollen crown, the bumps flare and expand out to reach their full size. You can't help but wonder what it would feel like to have his dick inside you, pulsating, sliding, and dragging its many stimulating knobs all over your slick, sensitive inner walls.[else][if ((0 == 1))]Giving the incubus's sweaty tool an affectionate squeeze, you decide, "*Make it a horse-cock. If I'm going to play with you, I want you to have the biggest, strongest, most inhumanly virile cock to put inside me.*" He starts twitching and leaking pre-cum halfway through your explanation.

A little breathlessly, the incubus says, "*And so, the predator becomes the accommodating servant. Your wish is my command.*" He closes his eyes and focuses, dick lurching hard enough to wrench itself out of your grip. It shrinks downward, the skin at its base bunching up, fold after fold. You didn't want him to get smaller! The surface of the miniature demon-cock smoothes to become fleshy and mottled, patterned black and pink. Its human-like glans flattens out as if it was being stepped on, widening until its blunt tip hangs over the edges of his tiny shaft.

The incubus squirms under you and lashes his tail to and fro. His whole body is quaking. Suddenly, his cock stops shrinking. There's so much skin at the base that it actually bulges out from his body in a decidedly equine sheath! He grunts, twisting this way and that, his movements mostly arrested by the weight of your [butt] atop him, and grows. The once-demonic member swells, pouring inch after inch of additional length out of his sheath. You gasp when you see a textured ring emerge from hiding. It's his medial ring.... which means the eleven-inch monster sticking out is only half of his total length! While the rest of him lazily sprouts from the musky-smelling sheath, the width of his tool begins to expand, noticeably bulging and retracting, each time keeping a little bit more of its bulged-out size.

With a final whimper of relief, the demon completes his transformation by doubling the size of his balls. His sack grows taut and heavy, and the space between his legs is rapidly filled by the heavy orbs. He groans, leaking a solid strand of pre-cum all the way down to his belly as the cock juts up away from him, bobbing in the air and ready to sate your desire.[else][if ((0 == 2))]Giving the incubus's sweaty tool an affectionate squeeze, you decide, "*Grow a dog-cock. Let's see if I can take the knot, shall we, pet?*"

A little breathlessly, the incubus responds, "*Your wish is my command. How fitting that the former predator take on such a wolf-like aspect.*" He closes his eyes to focus, and his dick lurches so hard that it wrenches itself out of your grip. Before you can snatch it up again, it begins to shrink, withdrawing back into itself; the only evidence of its former size is a growing bundle of folded skin at its base. It's almost like some of his length is being converted into the swelling, canine-looking sheath, not stopping until his tip vanishes into the recessed entrance.

You frown at him, looking over your shoulder so that he can see your displeasure writ large across your face. He doesn't. His eyes are closed, and he's grunting with effort, obviously concentrating hard on something. You look back down to his crotch and immediately notice a welcome change. His small, wolf-like sheath has practically tripled in size. It dominates his crotch, covered in a thin layer of gray fur that extends down to cover his sack, now stretched by nuts that look to have grown half again their original size.

Smiling, you reach down to the fuzzy bulge and rub it. You move your hand in slow, circular motions around the canine cock-cozy, teasing it while slowly murmuring, "*Good puppy... come out and play, pet....*" Your encouraging coos and gentle strokes soon have the incubus whining like a naughty puppy, and the crimson tip of his wolfish phallus emerges from hiding. It's bright red and covered with so many veins! You cradle the exposed portion, feeling it jump out into your hand. The more dick that slides out, the thicker it gets. It stops once you have ten inches of thick, throbbing dock-cock in your grip, pulsing and ready. It seems like more is trying to come out, but it just can't make it.

You give your pet an encouraging tug, grinning as a huge knot slips out and stretches the sheath on the way. Your demonic slut-puppy moans happily, leaking ropes of pre onto his belly as his immense dog-cock points skyward, ready to be used.[/if][/if][/if]

You dare not delay any further. Your [vagina] is so hot and slick with lube that it feels almost like it's steaming. It aches for penetration. Lifting yourself up off your [legs], you guide your wanton honeypot up until it's poised just above the [monster cockshort][if ((wetness() <= 2))], letting your free-flowing pussyjuice wash over it, lubricating it with your glorious girlcum[else][if ((wetness() <= 3))], letting your oh-so-juicy vagina drip and dribble, soaking it with your copious girlcum[else], letting your lubricant drip over it[/if][/if]. You stuff two fingers inside and stroke deep before pulling them out and using them to spread you wide open. The [monster cockshort] pulsates with every beat of its demonic owner's heart, needing you every bit as much as you now need it.

Letting your [legs] go slack, you press down upon the incubus' length. His [monster cockhead] presses poignantly at your entrance, throbbing gently. Small blooms of warm tickle over your lips, warm and wet as he leaks his liquid excitement into your nethers, lubricating you further. You relax a bit more[if ((vaginalCapacity() >= (monster_cockArea(0) * 1.5)))] and feel the girthy boner start to slide deeper inside you. Your capacitative cunt hugs and squeezes tightly about its new best friend, guiding it deep into your heated channel. You slide on down, reveling in the blissful sensation of being properly filled for once, ecstatic as you realize just how hard this demon's dick is going to make you cum. You're so busy riding the thrill of pleasure that you barely notice when you bottom out above his balls[if ((0 == 1))], your belly bulging with his equine shape[else][if ((0 == 2))], your lips slurping noisily about his knot[/if][/if].[else][if ((vaginalCapacity() >= (monster_cockArea(0) * 0.95)))] and feel the girthy boner slowly start to slide through your clinging lips. He's so big and yet fits so well. It's like his [monster cockshort] was made to violate your channel - to slip and to slide through you while keeping you oh-so-pleasantly full. You're so busy enjoying the agonizingly slow pleasure that you barely notice when you bottom out above his balls[if ((0 == 1))], your belly bulging with his equine shape[else][if ((0 == 2))], your lips slurping noisily about his knot[/if][/if].[else][if ((vaginalCapacity() >= (monster_cockArea(0) * 0.5)))] and feel the girthy boner slowly pry your lips further apart. He's so goddamn big that it feels like it's barely fitting inside. The first inch eventually slips into your tightly-clinging lips, forcing an inadvertent clench to run up the length of your channel. Your [vagina] noisily squelches around the slowly inserting member. You're stretched so full, and you're loving every moment of it. His [$ 'demon-cock'] is so goddamn filling, and you've only taken the first few inches! The feel of him sliding through you is so fulfilling, so all-consuming, that you barely notice your [butt] touching down against his crotch[if ((0 == 1))], your belly bulging with his equine shape[else][if ((0 == 2))], your lips slurping noisily about his knot[/if][/if].[else] and feel the immensely girthy boner butt up against your lips, too wide to slip even the tiniest bit inside. Grunting in frustration, you grind against him, slicking his head further and applying more force. You push harder and harder, actually bending his rigid shaft slightly from the force. He groans in pain and pleasure. Suddenly, your voice joins his. His [monster cockhead] finally powers through your sopping gates and into your tunnel, stretching it painfully wide as it goes. The intensity of the combined pain and pleasure shocks you so badly that you nearly faint, and your [legs] go limp, forcing your body to slide down the belly-stretching meat-pole. You quiver and cry, sobbing words that sometimes sound like no and sometimes sound like yes, filled with more cock than you ever hoped to handle.[/if][/if][/if][do fx cuntChange(monster_cockArea(0), false, false, false)]

You hold yourself atop him and let your abdominal muscles flutter around the incubus' [$ 'demon-cock'] like an organic sextoy, getting used to holding him inside you. Turning to look back over your shoulders, you place a hand upon his chest feel his well-defined muscles. You stop to admire his nipple, tugging at it a little bit. He growls in irritation, but you just squeeze his dick with your well-stretched twat to silence him.

"*Are all demons controlled this easily?*" you muse out loud. "*A few squeezes from a cunt and you're content to let me do whatever I want to you. I could probably slap a collar around your neck and take you back to camp without hearing a word of complaint. Perhaps 'please fuck me,' but I doubt I'd hear any legitimate desire to come back here.*" You lift yourself up an inch and glide back down, teasing him. "*Poor boy, they keep you so pent-up, don't they?[if ((flag.FACTORY_INCUBUS_BRIBED > 0))] Nothing but hentai mags for you to drain your balls with....[/if]*"

The incubus sighs and nods. "*It isn't easy to get off when the bitches make you fix their machinery all day long. Are a few hours with a succubus every day too much to ask for?*" You feel his cock twitch inside you at the word succubus, and you give his poor boner another squeeze from your cunt for being so honest.

"*I really did consider ending your life, demon, but you were just doing your job.*" Your pussy spasms with pleasure, and you begin sliding up once more, this time going most of the way up before slowly sliding back down. You settle into a nice slow rhythm as you talk, interrupting your own words the occasional pleasured moan or breathless [if (gender() != 2)]gasp[else]giggle[/if]. "*With a talented cock like this, I might have to keep you around.*" You feel your [vagina] gush its approval around his girth. His [$ 'demon-cock'] feels too good not to keep around. Riding it would be the perfect way to clear your head in the morning or settle down for a nice, well-fucked sleep.

The demon grunts, "*I... I would accept that.*" His dick swells a little inside you, expanding with his ardor. "*If you have any machines, I would gladly keep them working for you. Just... ung... right there, baby... uh... just let me do this with you every day.*" His hips shudder slightly underneath you. They start to thrust until you push them down with your hand, holding them in place. You're in charge here, and this [$ 'demon-cock'] is going to have to stay in your [vagina], making you feel good until you feel you've gotten your feel of pussy-pleasing pleasure.

Gods, your clit is so hard right now![if ((player.clitLength >= 5))] You grab hold of it in your hand and start to stroke it to the tempo your rising and falling body is setting, pumping the oversensitive organ like a dick. Every stroke sends your walls into fits of fluttering ecstasy. It feels so good that you don't think you'll be able to stop until you're cumming and gushing all over your demonic lover.[else] You thumb at it, rubbing in slow circles around it. Sometimes you push on its hood. Other times you oh-so-gently squeeze at it. It feels so good that the touches drive you crazy with ecstasy, and your walls flutter excitedly around your demonic lover.[/if] His only reaction is to gasp and groan, balls lurching in his sack.

"*Getting close?*" you ask. The question could have easily been directed to you. It's getting hard to hold back, even if you want this perfect, cunt-filling fullness to remain with you forever. Tainted demon pre is running out with your juices in steady trickles as you climb them to the peak of orgasm together, your sweat-slicked bodies writhing against one each other. Your mask of composure slips, and moan like a whore, begging the incubus to nut inside you, to pump you full of his hot, creamy seed. You don't mind a little corruption, after all, but you'll always be the champion - just a champion who really likes getting her pussy fucked full of succulent demon-cum.

His dick suddenly expands even more, stretching you tight[if ((0 == 1))], the head flaring to seal itself against your cervix[else][if ((0 == 2))], the knot popping in just in time to start bloating, locking you in place[/if][/if], and jism begins to shoot out in waves.[if (!(isPregnant()))] Your empty womb drinks up the virile, seed-filled sludge with abandon.[if ((0 == 1))] After all, that bestial horse-cock doesn't really leave it anywhere else to go. The demonic animal-cunt just continues spurting straight on in to have its way with your eggs, and you're sure there isn't a contraceptive this side of Mareth that could stop you from having his imps.[else][if ((0 == 2))] After all, that immense knot doesn't really leave it anywhere else to go. Once every fold is bathed in alabaster doggie-cream, the continued ejaculations start pouring in after your eggs. His knot is so big and stretching you so wide; you don't think he would pop out even if he filled your belly to look nine months pregnant. Worse, or perhaps better, you're sure with how thick and virile his seed feels that you'll be getting pregnant with his imps from this.[/if][/if][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][else] Your blocked womb deflects the seed, forcing it all to stay in your channel[if ((0 != 2))] and drip out over his balls, much to his chagrin.[else] and stretch you further.[/if][/if]

The feeling triggers your own climax. Your [vagina] clenches down around his [$ 'demon-cock'] and gushes out around it, splattering the demon's crotch and legs the whole way down to his hooves. Arcs of femcum actually jet across the air[if ((wetness() < 4))], even though you aren't normally a squirter[/if]. The pleasure is so great that you can feel electric impulses arcing between neurons, short-circuiting your throughs into involuntary ecstasy. Your eyes roll back, and your [hips] twitch and shake, vibrating around the object that brough you to this perfect[if (!(isPregnant()))] insemination[else] tryst[/if].

You both cum for what feels like hours. Yet, all good things must come to an end. You do have a queen bitch to depose, after all.[if ((0 == 2))] When you try to rise, you find that his knot is still stubbornly inflated, trying to hold all his fertile sperm deep inside you. It won't come out! Glaring at him, you put as much of your gear on as possible and start dragging him through the dungeon after you until he has the good sense to shift his cock into another shape. He weakly slides out, panting something about seeing you at your camp. He's gone by the time your gear is properly settled.[else] When you rise, it amazes you just how many inches of cock are sliding out of your well-used snatch. The [monster cockhead] eventually slips free, and you watch in awe at how his musky semen runs out from your gaped, thoroughly creamed lips. By the time you dress, he's vanished, but you recall hearing him panting something about seeing you at camp.[/if]

He's a demon. Maybe he'll actually find his way to your camp to be your fucktoy. More likely he was just saying whatever would save his hide and sharing his excessive perversions with you. You wouldn't mind him fucking you every morning, would you?

Shaking your head, you clear away the errant thoughts and focus on the battles to come.[do fx sexReward("cum", "Vaginal")][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.male_loss_to_mechanic"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: "incubus_mechanic_scenes.male_loss_to_mechanic_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:529"
todo: 6
---
[if (!(0))]Your [legs] are quivering too wildly to support you anymore, and you collapse, splaying yourself out so that your rigid cock[if ((cockTotal() > 1))]s[/if] are jutting out enticingly, hard and ready. You shudder, too aroused to fight and certainly too turned on to think straight. Looking longingly at the demon's throbbing-hard member, you unconsciously lick your lips, finding yourself craving its touch unconditionally. Your hands remove your [armor] before falling to your crotch, grabbing, squeezing, and tugging, but in the back of your mind, you realize you'll need his help to orgasm.

The inubus leers, smiling down at you.[if ((biggestCockLength() < 6))]

"*That's it? You expect to please anyone with such a pitiful endowment? I suppose there may be someone into that, somewhere.*" The incubus sighs. *"Your flaws only make my job harder.*"[else][if ((biggestCockLength() < 12))]"*You're so... average. I suppose you'll do, if the succubi feel like having a drab, everyday orgasm.*" The incubus shrugs. "*A dick will do...*"[else][if ((biggestCockLength() < 18))]

"*Huh....*" The incubus seems pleasantly surprised by your endowment. "*I gotta say, that'll probably work good for what I have in mind. Maybe you'll even be popular with the succubi.*" He laughs.[else]"*Seriously?*" the incubus asks. "*How am I supposed to work with something so gargantuan?*" He disdainfully pulls a vial from his pocket and upends it over your crotch. The effect is immediate. [Eachcock] shrinks from ridiculously large down to horse-sized. *"There, that's better."*[/if][/if][/if]

You hump against your palm and lick your lips encouragingly. The sheer need thrumming through your veins will allow nothing less. You want to fuck and be fucked. To be used and abused. To sink[if ((cockTotal() == 1))] your[else] a[/if] length inside any hole and thrust until you're quivering in orgasmic release. That gorgeous demon-cock taunts you, swaying just out of reach.[else]Dropping prone, you gasp for breath, struggling against your injured body to rise. Your muscles burn with the effort, exhausted from the fight, and ultimately, you fail to stand. Slumping down on the ground, you're forced to come to terms with your defeat. The incubus has won. You came all this way, gave your best, and got smacked down by a lower demon for all your troubles. Some champion you are.

Leering down at you, the incubus swiftly tears away your [armor], his fingers suddenly razor-sharp claws. He is precise in his attentions, leaving your [skin] pristine and unbroken. You get the impression he doesn't want damaged goods. He regards your [cocks] with interest, judging them.[if ((biggestCockLength() < 6))]

"*That's it? You expect to please anyone with such a pitiful endowment? I suppose there may be someone into that, somewhere.*" The incubus sighs. *"Your flaws only make my job harder.*"[else][if ((biggestCockLength() < 12))]

"*You're so... average. I suppose you'll do, if the succubi feel like having a drab, everyday orgasm.*" The incubus shrugs. "*A dick will do...*"[else][if ((biggestCockLength() < 18))]

"*Huh....*" The incubus seems pleasantly surprised by your endowment. "*I gotta say, that'll probably work good for what I have in mind. Maybe you'll even be popular with the succubi.*" He laughs.[else]

"*Seriously?*" the incubus asks. "*How am I supposed to work with something so gargantuan?*" He disdainfully pulls a vial from his pocket and upends it over your crotch. The effect is immediate. [Eachcock] shrinks from ridiculously large down to horse-sized. *"There, that's better."*[/if][/if][/if]

The incubus strokes his finely-groomed goatee while considering you further. He comes to a decision a moment later, though he does not bother to explain his thoughts to you, his fallen foe. Holding his hand aloft, he inhales deeply and utters words of nonsense - words that make your head hurt just listening to them. A swirling vortex of incandescent pink appears in his hand, glowing with a light all its own, growing bigger with every uttered word. When it is as big as a basketball, the demon gestures towards you, and the ball flies as true as an arrow, impacting you square in the chest.

Pure, biological need overwhelms you. The ache from your wounds is nothing next to the mountains of lust crushing your crotch with fuck-driven impetus. You forget your attempts at resistance. Though there are no pussies present, there is a hard, musky cock being dangled a scant few feet away, its nubby, corruption-textured surface promising you a long, slow cum of your own if you only give into it. You lick your lips without meaning to, already falling to the idea.[/if]

"*Now, you may have been a champion before, but by right of battle, you're little more than my property. It's time to make your appearance match your new station,*" the tainted mechanic explains.

First, he reaches into his pocket and produces a shining, golden ring. It gleams with unnatural brightness in his hand, far too thick to be worn on a finger and yet far too narrow to be a collar of any kind. The demon twirls it over his knuckles and kneels beside you, letting his member flop against your cheek. A trickle of corrupted pre-seed oozes out onto your cheek, and you cannot help but turn your head to suck his crown into your mouth. As you suckle and polish the phallus, your throat works to swallow everything he gives you, and he feeds you plenty.[if ((cockTotal() > 1))]

The incubus gathers your [cocks] together in his hands, pressing them together into a column of compressed cock. His touch feels so nice that you piston your [hips] against him, trying to fuck his hands, but he holds you firmly. A warm tightness, pleasant and yet entirely unyielding presses down against your tips, so tight that whimper at the slight pinch of pain. You crane your head, careful not to lose your mouth's grip on its leaking fixation. What you see nearly makes you spit it out.

The ring is being forced down your bundled shafts. Below, your dicks remain as they are. Above, they're being merged together into one impressive tool. The incubus chuckles, easily pushing the ring the rest of the way down, smiling at the way your demonic tip pulsates and leaks pre-cum. Once it's nestled firmly against your groin, your new master withdraws his hands (and his cock). **Your singular, demonic cock is impossibly hard.**[else]

The incubus grabs your [cock] in his hand, holding it steady, not really intending to bring you much pleasure. His touch feels so nice that you piston your [hips] against him anyway, but he holds you firm and steady. A warm tightness, pleasant and unyielding presses down against your [cockHead], so tight that you whimper at the slight touch of pain. You crane your head for a better look, careful not to lose your mouth's grip on its leaking fixation. What you see nearly makes you swoon.[if ((todo("player.demonCocks()") == 0))]

The gleaming ring is sliding down your length, and every inch that passes through it is turning... changing into a purple-hued monstrosity - a pale imitation of the cock currently plugging your hungry lips. It feels... surprisingly good to transform, and the sensation of your dick's nubs growing in is wonderfully divine. You blissfully sigh as the ring touches down against your crotch, **completing your transformation into a demon-cocked toy.**[else]

The gleaming ring is sliding down your length, and every inch that passes through it seems to grow more impressive: darker purple, bigger nubs, bulgier veins. Your length is becoming more tainted with every passing second, more firmly encased in corruption, steeped so deeply in it that you doubt it'll ever look like anything else. That cock-ring is making your demonic tool so powerfully and completely tainted that you can feel it transmitting a desire for demon-pussy up your spine.[/if][/if]

Rather than let you play with your enhanced member, the incubus grabs you by the neck and hauls you to your feet, dragging you towards a doorway. "*Now to put you to work.*" His grip feels so powerful that you don't bother to resist. Instead, you just grab your extremely hard length and begin to masturbate in earnest, hoping to get at least one good cum in before you arrive at whatever destination the demon has planned for you. Ropes of pre-cum thicker than jizz spill out of your distended cumslit as you passionately milk your shaft. You convulse in near orgasm, using your own cock-syrup as lube, but release never comes. All that you accomplish is bringing your need to a new, quivering peak before backsliding, the summit of pleasure a few steps beyond your reach.

"*Oh, toys don't cum without permission.*" The incubus reaches down to stroke you, laughing as the flow of pre thickens to a steady stream. "*If you want to let out all the cum that's building up inside you, you'll need to do your job.*" He laughs. "*That cock-ring is a marvellously enchanted piece of metal. It'll keep you hard and at peak production, but it'll also stop you from cumming except on command from others."* He gathers up your leaking pre and forces you to swallow it. Your only response is to pant in wanton abandon. *"Yes, I suppose holding back this much is quite the strain. The ring has another property. You can will it to make your beautiful new dick vibrate. You won't feel the vibrations yourself, but you can control the strength and speed of the vibrations with a thought. A talent you'll find quite useful in your new station.*"

At this point, you're tossed down into a box. Instead of slamming into the hard wood, your back lands in a supple leather harness, your arms pressed to your sides. The incubus works quickly above your stunned form, securing you into place with more of the straps, disdainfully wrangling your cock into a support that has it pointing straight up. He steps back to admire his work. Then, a moment later, bends over to grab a thick, wooden board with two holes in it. He grunts as he hefts it into place, lowering it down so that your cock sticks out of one pre-cut hole and your face is exposed in the other. Then, he disappears from view.

You hear and feel a rumbling as your box is wheeled out into another room, and though you don't see them, you become aware of the presense of succubi. Lots of them, judging by the amount of wet, aching pussy you can smell. Your augmented cock twitches.

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.male_loss_to_mechanic_ii"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: "incubus_mechanic_scenes.male_loss_to_mechanic_iii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:657"
todo: 0
---
An agonizingly perfect pussy is suddenly pressing down on your cock, subsuming it in slick, hot depths that cling and squeeze with undulations so skillful you'd be cumming already if it weren't for the magic ring.

You gasp, "*Please! Let me cum! I need it!*"

Laughing, the fair voice of a less-than-fair demon coos, "*If you do a good job getting me off, maybe.*" She stuffs her spaded tail into your mouth, effectively gagging you and forcing you to breathe through your nostrils. "*Now hush up or I'll get rid of that noisy little hole. Momma's gonna have some nice, long cums on you, toy."* She begins to bounce in a slow up-and-down movement. Ordinarily such an experience would be marvellous, but to you, it's sexual torture. Your demonically-charged member aches with need, so close and yet forever so far.

Weeping openly, you focus on your twitching tool and mentally command it to vibrate. An audible hum picks up as your cock tends to its duty, shaking with mechanical precision inside the demon-woman's twat. Her pussy-juice spatters over the boards above you and drips through the cracks, bathing you in her ardor. Encouraged by this, you hone your command of your cock, trying more forceful but slower vibrations, then changing up to small, super-fast twitches. Every change is met with a coo of pleasure. Sometimes you even hear a slight applause from the rest of the room, but you're too busy to care.

She cums, splattering you with hot fuckjuice, thrashing and whimpering for two solid minutes. There's wild cheering at that, followed by a high-pitched call, "*Who's next?*" The girl you got off staggers up off of you, withdrawing her tail from your mouth, and she steps over to blow you a kiss before leaving.

You protest, "*Let me cum! You promised!"*

She stops in her tracks and turns. "*No, I said I might let you cum. You still need practice. Maybe you can do well enough with my sister to earn some release?*"

Another velvety tunnel wraps around you, and you are subsumed in sex once more. Succubus after succubus mounts you, each using you as little more than a fucktoy. You get increasingly desperate with every twat you satisfy, but they never allow you to cum. For days, you are the toast of the demon town, never left to sleep or rest, held on the edge until you break.

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.male_loss_to_mechanic_iii"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:680"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]The champion finally got to cum once Lethice had her turn, but by that point, pussy was all [he] could think about. Release came more frequently with the demon queen's permission. It didn't really matter, though. The champion was addicted to riding on the edge of climax, broken into nothing more than a demonic vibrator.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.errybodyelse_loss_to_mechanic"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:692"
todo: 2
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else][if ((!(hasVagina()) && !(0)))]You stagger about drunkenly, stuffing your hand down your [armor] to get at your needy, aching [asshole]. You feel like a molten-hot font of lust and a delirious, jizz-craving slut all at the same time. Nothing short of hours of endlessly rutting on a virile, demonic cock for hours will quench the flames of your ardor and give you the pleasure you now crave. You whimper, looking up at the incubus imploringly as you try to get him to take you, yanking open your [armor] to show off your ready sphincter and busily pumping fingers. You even spread yourself open, beckoning him to stuff you.

The demon uncaps a bottle of something and presses it into your spread-open sphincter, pouring something into you. Before you try to push it out, you feel buzzing heat in your groin, so strong that it's practically disabling. Slowly, that heat focusing into an incredible, wet sensation. **You've grown a pussy!** The empty bottle falls to the ground.[do fx createVagina()]

[else][if ((!(hasVagina()) && 0))]Collapsing onto the ground, you look up at the demonic aggressor with hate in your eyes, unwilling to admit defeat even when staring full-on into its face. The incubus, for his part, simply smiles down at you as he steps closer, claws clicking noisily on the smooth, tiled pavement.

"*Is that all the mighty champion is capable of? Feeble resistance that ends itself before lust can be properly awakened? I am... disappointed in you,*" the incubus admits as he kneels down to look at conquered prize. "*Still, Lethice will be pleased to have you at hand at last. I think I might get to keep you.*" He playfully manhandles his foot-long meat to smack against your [face], forcing you to get a good feel for his tainted cock, to smell lurid, sexual scent.

It makes your [asshole] tingle hungrily. More hungrily than it's ever felt.

Smiling, the overall-clad corruptor drags his thick tool up your cheek and across your lips, leaking his slime as he goes, and he gleefully watches you try to maintain your disdain in the face of his lascivious influence.

While you are distracted, he unhooked your [armor], casting it aside, already forgotten. Like this... he can take you more easily. No! You've got to fight this. He gently strokes your [hair] and laughs. You clench needily, aching to feel him inside you. Acting while you're distracted, the incubus suddenly presses something smooth and cold against your exposed ass. Something flows out of it into you! It was a bottle. You squeeze down, trying to force it out, but it stays stubbornly inside you. The incubus pulls it out a moment later, but the damage is done. Increadible warmth gathers in your crotch. With it comes arousal. In seconds, you're panting, and lurid wetness spreads out from your crotch, leaking from **your new vagina.**[do fx createVagina()]

Gods, your pussy is wet, but you've got to fight it! You have to hold on, maybe bite him or something to give you the time to recover and get back on the offensive! Yeah... biting might do the trick. You inhale to steel yourself for the oral assault, getting a nice, long whiff of his supremely potent pheromones in the process. Your [clit] gets so stiff that you start writhing your [hips] in order to squish your cunt-lips tight around. *Mmmm, gotta attack...* you think, but your heart just isn't in it anymore. You open your mouth, letting him push his tip inside, so that you can bite him, of course. Oh, the flavor is so intense... so strong and masculine and perfect on your tongue that you decide NOT to chomp down. Not yet. You can spend a little time recovering first, with his wonderfully tasty, throbbing-hot demon-cock on your happily licking tongue.

Soon, those licks turn to sucks, and those sucks into a devilishly pleasurable blowjob. One hand winds to your steaming box while the other gropes at your [fullChest],[if (hasFuckableNipples())] slipping inside a [nipple] to thrust just like your other hand. You work your upper and lower pussies like a woman possessed.[else] pinching and tugging on[if ((totalNipples() > todo("player.totalBreasts()")))] nipple after nipple, your myriad breastly endowments providing you with oh so many buttons to tend to[else]your [nipples] one after another[/if][/if] Alas, all good things must come to an end, and your lovely, lovely little lollipop is rudely pulled from your questing lips with a noisy pop.

You give a mewl of disappointment and open your eyes to see the incubus standing back a few feet, smirking at you, his cock hard, jutting, and leaking. That simply won't do! A dick like that... it needs to be sucked... tended to... until it can cum! You struggle out of your [armor] and up onto your [feet], staggering towards it with your hand still firmly lodged in your [vagina]. You've got to tempt him back to you, or catch him at the very least.[else][if ((hasVagina() && !(0)))]You stagger about drunkenly, stuffing your hand down your [armor] to get at your needy, aching [vagina]. You feel like a molten-hot font of lust and a delirious, jizz-craving slut all at the same time. Nothing short of hours of endlessly rutting on a virile, demonic cock for hours will quench the flames of your ardor and give you the pleasure you now crave. You whimper, looking up at the incubus imploringly as you try to get him to take you, yanking open your [armor] to show off your splayed-open twat and busily pumping fingers. You even pull them out lick clean, hoping he'll enjoy the show as much as you enjoy your own taste.[else]Collapsing onto the ground, you look up at the demonic aggressor with hate in your eyes, unwilling to admit defeat even when staring full-on into its face. The incubus, for his part, simply smiles down at you as he steps closer, claws clicking noisily on the smooth, tiled pavement.

"*Is that all the mighty champion is capable of? Feeble resistance that ends itself before lust can be properly awakened? I am... disappointed in you,*" the incubus admits as he kneels down to look at conquered prize. "*Still, Lethice will be pleased to have you at hand at last. I think I might get to keep you.*" He playfully manhandles his foot-long meat to smack against your [face], forcing you to get a good feel for his tainted cock, to smell lurid, sexual scent.

It makes your [vagina] wet. Wetter than it really should be.

Smiling, the overall-clad corruptor drags his thick tool up your cheek and across your lips, leaking his slime as he goes, and he gleefully watches you try to maintain your disdain in the face of his lascivious influence. 

Gods, your pussy is wet, but you've got to fight it! You have to hold on, maybe bite him or something to give you the time to recover and get back on the offensive! Yeah... biting might do the trick. You inhale to steel yourself for the oral assault, getting a nice, long whiff of his supremely potent pheromones in the process. Your [clit] gets so stiff that you start writhing your [hips] in order to squish your cunt-lips tight around. *Mmmm, gotta attack...* you think, but your heart just isn't in it anymore. You open your mouth, letting him push his tip inside, so that you can bite him, of course. Oh, the flavor is so intense... so strong and masculine and perfect on your tongue that you decide NOT to chomp down. Not yet. You can spend a little time recovering first, with his wonderfully tasty, throbbing-hot demon-cock on your happily licking tongue.

Soon, those licks turn to sucks, and those sucks into a devilishly pleasurable blowjob. One hand winds under your [armor] to tend to your steaming box while the other gropes at your [fullChest],[if (hasFuckableNipples())] slipping inside a [nipple] to thrust just like your other hand. You work your upper and lower pussies like a woman possessed.[else] pinching and tugging on[if ((totalNipples() > todo("player.totalBreasts()")))] nipple after nipple, your myriad breastly endowments providing you with oh so many buttons to tend to[else]your [nipples] one after another[/if][/if] Alas, all good things must come to an end, and your lovely, lovely little lollipop is rudely pulled from your questing lips with a noisy pop.

You give a mewl of disappointment and open your eyes to see the incubus standing back a few feet, smirking at you, his cock hard, jutting, and leaking. That simply won't do! A dick like that... it needs to be sucked... tended to... until it can cum! You struggle out of your [armor] and up onto your [feet], staggering towards it with your hand still firmly lodged in your [vagina]. You've got to tempt him back to you, or catch him at the very least.[/if][/if][/if]

"*Come along now, girl. I'll give you all the dick you can suck, but not here,*" the twisted creature promises as he backs away, holding his member in one hand and shaking it before you like a treat for a dog. You stagger after, knowing that a male, even a demonic one, won't deny you the throbbing-hard relief you seek, even if he makes you work for a bit first. The light from outside dims as you clear an open doorway, ignoring everything but the deliciously enticing sway of the member before you. Gods, you **need** that thing inside you.

Luckily, he stops backing up not long after entering the building and patiently awaits you. He's even courteous enough to lengthen his cock when you knee before him so that you may more easily slip it into your mouth.

"*That's my good slut,*" he sighs in whispery pleasure. "*You just keep sucking while I get the machinery into position.*" Whatever. After a little more rod-polishing, you're sure he'll give you a fucking for the ages, the one your cunny deserves. You've just got to focus on getting his musky member so perfectly aroused that he has no other choice. The sound of unspooling chains and clanking metal doesn't bother you. Not even when a set of wooden stocks are fastened around your hands and neck, holding you in place. You regret the inability to cup his balls, but when he pushes wholly inside, you're able to lick them all the same.

The source of your lust is soon bending double to fasten more bindings around your waist and [hips], attacking them to more chains by the sounds of it. Soon after, the devices lift you up off the ground such that you[if (isNaga())]r coils don't get sore[else][if (!(isBiped()))] don't even need to support yourself anymore[else] knees don't get sore[/if][/if]. How wonderful! If you move just right, you can make the whole contraption sway slightly to get a proper dick-sucking rhythm going. His pearly pre-cream oozes onto your tongue, and you swallow as much of it as you can.

With such skillful oral service being given, it comes as some surprise to you when the incubus removes his dick from your suckling maw. Of course, he must be just changing position to fuck you, hence the elaborate bondage rig! You close your eyes and focus your attentions lower on your body, awaiting the inevitable pentration, but your loins remain completely and totally unmolested. Something cool and rubbery is pressed against your mouth instead. You accept it, letting what you discover to be a faux phallus push the whole way to the back of your mouth before it is sealed on by a band the mechanic fastens to you.

He smiles and affectionately tussles your [hair]. "*Silly girl. Your pussy wasn't meant to be fucked and filled.*"

You plead with red-rimmed eyes, imploring him to fuck your [vagina]. Of course it is! It's all you want right now! It'll be all you ever want if he does it right!

Shaking his head slowly, the incubus says, "*No, girl. Your pussy isn't meant to be filled. It's meant to lust emptily - to ache for a good firm filling with such passion that you drip unendingly, quivering in need, able to climb to the cusp of cumming at the barest scent of cock.*" He flips a switch, causing the transparent tube attached to the dildo in your mouth to fill with something whitish. It leaks onto the back of your tongue, causing you to instinctively swallow. "*You see, you've got just the right kind of lubricant for some of my machines. This little draught is going to help you produce enough for my uses, and then you'll get to hang here, endlessly horny and leaking into a funnel, only able to cum once you get so used to your situation that you allow sucking off to become your penultimate pleasure.*"

W-what!? So this... this... delicious goo... it's going to make you even wetter down there?

The demon must be able to read the question in your eyes, because he nods understandingly. "*Yes, little mortal, this draught is going to make you wetter and hornier than you can possibly image. That cute little twat you've got is going to be my own personal lubricant-fountain. I suspect you may even manage to learn how to bring yourself off by shifting your [hips] to make your lips rub your [clit] just right.*" He shrugs. "*I don't really care, so long as that cunt of yours stays wet enough to shame the goo-girls at the lake.*" His hand ruffles your hair once more before he steps back to watch you drink this the milky, medicinal goo.

You can already feel the first few swallows affecting you. Your [skin] is flushing, worse than before, and your nether-lips are getting so wonderfully slippery that you can feel your moisture beading on your mons. Your [clit] fares little better, swelling up nearly double its old size[if ((player.clitLength > 5))], even if that makes it truly monstrous indeed[/if]. It drips long, sticky strands of girlish lust as you swallow, only becoming more soaked as time passes as your body becomes even more productive. A plaintive whimper escapes around the edges of your phallic gag, but your cry falls on deaf ears. The incubus is too busy fitting pipes together beneath you to care.

When you hear your pussy juices spattering against metallic funnel like torrential rain, you realize you've lost, truly and completely. You thought with your slit, and now you're nothing more than a whimpering, leaky cunt, leashed to a demon's whims. The thought rocks you to your core, and tears briefly bead at the corners of your eyes, though you aren't sure if it's due to your humiliating defeat or the knowledge that you're not going to get fucked. You drink the last of your medicine, still crying and trying to cum when the dildo goes dry.

"*Oh no,*" the incubus cruelly says, "*I can't let you get dehydrated.*" He steps back before you, cock smearing against your chin. "*I have just the thing for that.*" His abdominal muscles press against you through the thin denim of his overalls as he undoes the dildo-gag, and he smells... surprising clean, a little smokey... but clean. You twist your face to nuzzle him, already desperate for attention despite your short time in this predicament. Blessedly, he does exactly as you hope, pulling out the dildo and letting it hang suspended by its tube while he wrangles his twitching, corruption-leaking cock up into place in front of your face.

"*Was this what you wanted?*" the demon asks.

You open your mouth into an 'o' with the corners quirked up into a fuck-doll's smile and nod.

"*Good.*"

The large, mushroom-like crown of that glorious, corrupted cock presses between your lips, already sloppy with spit and pre-cum, and glides deeper. A shiver of delight runs down your spine as you feel the nodules that ring the underside of his head pass through your glossy, cum-hungry gates, and you hear the splatters of your pussy-juices nearly double in frequency. You let your tongue out to roll over across his underside, slipping out over your bottom lip even as additional inches pour into your slutty little mouth.

Soon, the incubus' thick tool is pressing against the back of your throat, and you're squeezing your [legs] as much as your position will allow to grind your [clit] between your thighs. It feels good, but there's no way to crank things up a notch and really get yourself off. He's right, really. There's nothing you can do but suck, ache, and hope that this latest debauchery will arouse you enough to give you the spontaneous orgasm you NEED. You suck him deeper and try to suppress your gag reflex as his long tool slips into your throat. Your cheeks hollow as you provide him with suction, and you're treated to the feeling of his demonic ooze leaking into your belly in long, thick strands of pre-ejaculate.

He fondly runs his fingers through your hair as he explains, "*You're part of the demonic war-machine now, pretty.*" He shifts his hips to thrust into your throat savagely as he works his way towards his own relief. "*You aren't even a person any more. You're a literal cog, or oil-applicator, I guess, at this point.*" He presses his balls against your chin, and you lick them, still dripping with such unbelievable fierceness that you wonder where it all comes from. "*I admit, you're a fine piece of work.*"

The demon's nuts are sweaty and twitching on your tongue, and his tool is shifting in changing in your mouth, growing a thick bulge near the base that stretches your jaw wide while simultaneously blocking your throat.

"*Gonna cum!*" the mechanic announces as he ruts against your [face].

You suck harder, [legs] quivering from how hard you're trying to squeeze your button, and feel a sudden warmth explode in the back of your throat. It pours a thick, rich load of cum into your belly's wanton stomach. You can feel its corruptive influence acting on you already, helping you come to terms with your new station. Your tongue worships the underside of his knot, the tip tickling his quaking, emptying balls. This is your place after all, to pleasure with your mouth and drip with your cunt, always horny and willing, always delirious with the pleasant, corrupted buzz of an insatiable need.

You'll do anything to keep yourself pleasantly slick for your masters. You don't even protest when the plug is forced back into your mouth and hooked to a nutrient solution.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "incubus_mechanic_scenes.buttfuck_the_mechanic__hpVictory"
npc: "incubus_mechanic_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/IncubusMechanicScenes.as:240"
todo: 0
---
[do flag D3_MECHANIC_FIGHT_RESULT = 3]

The incubus may have done his best to seduce you with his[if (!("hpVictory"))] throbbing hard[else] gently bobbing[/if] dick, but you've got a better idea. You got more than one look at the curvature of his butt while you were fighting, tempting your burgeoning bulge to the point of distraction. You hastily remove your [armor] and smile. [EachCock] springs up, full and hard. You take[if ((cockTotal() > 1))] one[else] it[/if] in hand, pumping slowly as you eye your tainted prey. He whimpers[if ("hpVictory")] in need, and[else], but[/if] his cock seems to get even bigger and harder. The poor guy doesn't realize what a reaming he's in for.

Grabbing hold of him by the denim of his overalls, you forcefully lift and twist, forcing him onto his hands and knees. His tail limply thrashes and finds its way around your waist, as if feigned affection could somehow improve his position. It doesn't make a difference to you. You give his taut sack a playful flick, making him wince, and grab the edges of his crotch hold. With a mighty yank, you tear the offending hole open into a revealing chasm. The incubus' pucker clenches as it's exposed to air. It looks tight enough to pleasure a toothpick.

"*Wouldn't you rather I fuck you?*" he offers, a last-ditch attempt to sway you from your current course.

Smack! Your hand falls across his purple ass. A reddish handprint slowly blossoms there. You give his bubbly boy-butt a few more swats for good measure, admiring the way his ass practically glows from your attentions. The demon is close to tears, but his cock is more erect than ever. It's practically stabbing into his chest with how hard it is, and the tip is weeping long strands of pre-cum onto the floor. It appears your choice of fucktoy has a masochistic side. Good for him; it'll make what's coming a little more pleasant for him.

You grab [onecock] with one hand and the incubus' waist with the other. Your heart is hammering in anticipation. Growling in the back of your throat, you align[if (flag.SILLY_MODE_ENABLE_FLAG)] tab C with slot buttfuck[else] your eager tool with the corrupted anus[/if] and steadily push. At first, his asshole shuts you out. The sphincter is just too tightly clenched for anything, let alone something so full and thick, to fit inside. You give up on the push and begin rocking your [hips] back and forth, getting his soon-to-be-stretched hole used to the idea of having you inside him. A droplet of pre-cum escapes your [cockhead] as you work, smearing over him.

The incubus's now-slickened pucker quivers, and that's all the opening you need. Your [cockhead] slips in during a moment of looseness. In that second, you turn his crinkly rosebud into a smoothly stretched o-ring. The incubus moans, though whether in pleasure or pain, you cannot tell. You slap his ass and feel him clamp down on you with renewed vigor, briefly arresting your progress, but he can't squeeze that hard all the time. His asshole relaxes after a few seconds and lets another inch in.

"*Just relax and let it happen,*" you instruct as you slowly squeeze another inch inside him. The incubus' insides are just so... so tight around your length and so warm compared to the outside air. You lean down over him, listening to him grunt, enjoying the feel of his entrance slowly slackening as he obeys. A huge blob of pre or cum (you can't be sure, which) splatters into the growing puddle below him as your [cockhead] inexpertly milks his prostate. The incubus shakes from head to toe, and you feed yourself in to the halfway point.

You enjoy the muscular tightness of the demon's tainted anus for a moment, but he has ideas of his own. An inch of cock vanishes inside him, pulled inside by contractions a human could never manage. Gods, it feels good, and he's just getting started. He's pulling you inside him like some kind of sucking vacuum, drawing the entirety of your length inside him in seconds. You gasp, barely having the presence of mind to paddle his rosy asscheeks for his disobedience, but that only encourages him. Muscular ripples roll around your [$ desc('cock', cockThatFits(200))] in a way that conjures up the image of the inside of a tornado - a suckling, insatiable vortex that's twisting and stroking until it pulls everything inside it.

The demon has the audacity to smile back over his shoulder at you. "*You didn't honestly think I wouldn't find the pleasure in a little buttlove, did you?*" He smirks and squeezes you so expertly that you feel ready to explode.

No! He's not going to win, even if him 'winning' is just making you cum into his asshole. You put your hands on his near-bruised bottom and pull away, struggling with all your might to extract your [$ desc('cock', cockThatFits(200))] from his hungry asshole. It's slow-going, and tremendously pleasurable, but you manage to extract yourself with a noisy 'schliiiiiiiiick' that never seems to end. When you finally pop your [cockhead] out, you adjust your positioning and thrust with all your might, slapping your [hips] into his curvy backside with enough force to audibly slap. You hear the echo of your dominance rebound off the walls of Lethice's fortress, washing over her prone lieutenant.

You can actually feel your [cockhead] nearly mashing his prostate flat as it grinds past. Shuddering, the incubus loses his focus, and his butthole slackens. You don't give him a chance for a second wind, bouncing back off and immediately starting your next thrust. Your hold is firm, and your strokes sure. His ass bounces beautifully with each prick-hilting slam against it. Down below, the demon's nubby phallus is bobbing back and forth like a pendulum, practically pissing out streams of pre-cum each time you bottom out. He's getting awful close, and all he can do is gasp and drool.

Switching to a one-handed grip, you lavish him with more swats and slaps, paddling one side, then the other, raining blows down upon his crimson cheeks in between punishing thrusts. His asshole feels looser with each stroke, more like a personal, well-used onahole. You can't wait to finish and watch your cum drizzle out of his gaped entrance.

"*S-slow down,*" the demon stutters between shudders of pleasure.

Your own pleasure rising, you start fuck him even faster. "*No.*"

The incubus's dick-flopping diminishes as it begins to properly engorge once more, aiming higher with each beat of the demon's heart as he nears his orgasm. You push him down a bit so that your [$ desc('cock', cockThatFits(200))] will press more powerfully across his prostate, panting from your own exertion. It's enough. The demon mewls out a long, high-pitched moan and erupts, painting a line of white up his overalls all the way to his chin. The next blobs of cum splatter off his chin. Each new ejaculation seems a little larger than the one before. You're doing your best to milk him from behind, and he's doing his best to whimper like a bitch and paint his face. A smile breaks across your face. It's more than a fair trade.

Eventually, the spent demon finishes, dribbling semen so weak that it's practically clear into a salty puddle between his knees. You don't slow or stop. In fact, your [$ desc('cock', cockThatFits(200))] feels bigger and harder than it was a few seconds. The velvety folds of the demon's pre-slickened asshole are caressing you wonderfully, slowly egging you towards a climax of your own. You fuck him hard enough to knock him off-balance, dropping his cheek into his own spooge-puddle. Then, you cum, flooding your toy's asshole with its reward for a job well done.[if ((cumQ() <= 250))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out after depositing your meager load into your demonic fuck-hole. One slick strand of creamy spunk is leaking out over the demon's ballsack.[else][if ((cumQ() <= 1000))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out of the demon's creampied fuck-hole with a smile. His stretched-out ass looks virtually glazed with cum, and you can see small rivers of it trickling down over his balls and slowly shrinking cock.[else][if ((cumQ() <= 2500))]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out of the demon's well-fucked asshole with a smile. As soon as the bulk of your dick unplugs him, a river of white spills out, washing over his balls and cock to drip down into his puddle. You smirk at the white-glazed demon. His butt is still full of your spunk.[else]

You pull[if (hasKnot(cockThatFits(200)))], popping your knot[/if] out after depositing a massive, belly-bulging load directly into the demon's guts. A tidal wave of goo bursts out of his over-pressurized asshole to fall on the ground, and as it dies off, small rivers of ivory spunk escape the lake in his ass to run down his balls and cock. His belly is[if ((cumQ() <= 5000))] pudgy[else][if ((cumQ() <= 10000))] swollen[else] absolutely gravid[/if][/if] with the distended weight of the cum packing his body. From time to time, fresh streamers of sperm squirt out of his thoroughly cream-pied backdoor.[/if][/if][/if]The incubus slumps down into the puddled semen, gasping in exhaustion.

You wipe your [$ desc('cock', cockThatFits(200))] off on his practically glowing bottom before turning to re-dress. When you turn back, he's gone, though a trail of white drops indicates the direction of his flight. It looks like he fled towards the cliff, perhaps growing wings. Oh well, that's one less obstacle between you and Lethice.[do fx sexReward("no", "Dick")][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "jean_claude_scenes.gogo_fuck_these_basilisks_north"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "d3.move", "if": "(perk.BasiliskResistance)"}, {"label": "Next", "goto": "jean_claude_scenes.captured_by_basilisks", "if": "(!(perk.BasiliskResistance))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:24"
todo: 1
---
You [if ((keyItem("Laybans") >= 0))]put your Laybans back on[else]steel yourself[/if], carefully unlock the door and then, as quietly as you can, creep back out onto the wire gantry. The throng of greyish green below seems oblivious. It’s only when you get halfway across that you realize that you’ve been had. As soon as you are as far away from one exit as the other, two big groups of the lizards near the stairs immediately jump up and climb upwards determinedly. You speed as fast as you can to the door ahead, but the team of basilisks are ready and plough into you, grabbing your body as they reach for your shades. You desperately push and elbow them away from you, but you cannot stop one from [if ((keyItem("Laybans") >= 0))]deftly hooking your Laybans off with his sickle claw[else]grabbing you with his clawed hand[/if].[if (perk.BasiliskResistance)]

Despite your naked eyes gazing into a dozen basilisk eyes, they have no effect on you! You [if (todo("player.canFly()"))]fly[else]run[/if] as fast as you can, being careless of glancing over the basilisk eyes thanks to your immunity. In no time, you manage to open the door and lock it as soon as you enter! You laugh as you hear the basilisks cursing about.[else]

A horrible leaden weight settles upon your bones as your naked eyes gaze into a dozen basilisk eyes, your body turning into rapidly solidifying cement. You reach for your [weapon], but it’s as if it were a continent away, and the lizards press into you, grabbing your hands and [hips], forcing you to stare deeper and deeper into the ocean of depthless grey, which surrounds you on all sides, and encompasses you, and where you were and what you were doing no longer matters, because the grey permeates your body and soul, and you are just an atom in a sky of peaceful, dove coloured submission, and whether you’re up or down or sideways or down doesn’t matter...[/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.gogo_fuck_these_basilisks"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "d3.move", "if": "((!((keyItem(\"Laybans\") < 0))) && !(((player.spe < 90) && !(perk.BasiliskResistance))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:40"
todo: 1
---
You breathe deep, steel yourself[if ((keyItem("Laybans") >= 0))], put your shades on[/if] and stride out onto the gantry. The plan is simple. You’ll keep your eyes up and march across as if you belong there, as if you are on official business.[if ((isRace("DEMON", 1) || isRace("IMP", 1)))]  You can’t be mistaken for anything but a demon, after all.[/if]  If or when the lizards realize who you are, you’ll make a break for it, and hopefully by then you’ll be in reach of the exit. It’s straight-forward, it’s elegant, it will work, whatever your hammering pulse has to say on the matter.

You try and not look down as you proceed, back straight and as aloof as you can.[if (isNaga())]  You’re probably imagining things, but the passage of your sinuous form over the wire surface seems absurdly loud, an endless rubbing of sandpaper which seems to fill the hall.[else][if (isGoo())]  Godsdamn this form... you try not to think as you slide across the wire surface, intensely aware of the slimy sound you make as you go, of the steady drip of your fluids through the mesh, trying not to think of it splashing down on curious, blunt heads.[else]  Clack, clack, clack. You are intensely aware of the sound of your [feet] on the wire surface. You close your eyes and tell yourself you’re only imagining that it’s loud, that it echoes around the hall, that the basilisks would have to be deaf not to hear you.[/if][/if]

You are almost half of the way there when the hush descends. You keep your eyes fixed determinedly upon the exit, trying to wish away the spreading silence, the meadow of deathly grey flowers which has gradually blossomed below you.

*"Attention, un intrus!"*

*"Attrapez-le!"*[if ((keyItem("Laybans") < 0))]

Immediately you break into a run, pelting for the other side, as below you there’s a general rush for the stairs. Your heart feels like it’s going to burst out of your chest as the gantry bounces to your frantic motion, and to the beat of many feet climbing it. The booth is in reach... a sickle claw catches you in the thigh, and you stagger. Growling, you frantically right yourself only to find yourself staring directly into the face of a basilisk. You punch that one in the nose, wildly tearing your eyes away... to another. And another. They surround you as horrible leaden weights settle on your bones, your body turning into rapidly solidifying cement. You reach for your [weapon], but it’s as if it were a continent away, and the basilisks press into you, grabbing your hands and [hips], forcing you to stare deeper and deeper into the ocean of depthless grey, which surrounds you on all sides, and encompasses you, and where you were and what you were doing no longer matters, because the grey permeates your body and soul, and you are just an atom in a sky of peaceful, dove coloured submission, and whether you’re up or down or sideways or down doesn’t matter....[do goto jean_claude_scenes.captured_by_basilisks][else]

Immediately you break into a run, pelting for the other side, as below you there’s a general rush for the stairs. Your heart feels like it’s going to burst out of your chest as the gantry bounces to your frantic motion, and to the beat of many feet climbing it.[if (((player.spe < 90) && !(perk.BasiliskResistance)))]

The booth is in reach... a sickle claw catches you in the thigh, and you stagger. Growling, you frantically right yourself only to find yourself staring directly into the face of a basilisk. You punch that one in the nose, wildly tearing your eyes away... to another. And another. They surround you and though you wheel around, desperately pushing and elbowing them away from you, you cannot stop one deftly hooking your Laybans off with his sickle claw. A horrible leaden weight settles itself upon your bones as your naked gaze is trapped by a dozen basilisk eyes, your body turning into rapidly solidifying cement. You reach for your [weapon], but it’s as if it were a continent away, and the lizards press into you, grabbing your hands and [hips], forcing you to stare deeper and deeper into the ocean of depthless grey, which surrounds you on all sides, and encompasses you, and where you were and what you were doing no longer matters, because the grey permeates your body and soul, and you are just an atom in a sky of peaceful, dove coloured submission, and whether you’re up or down or sideways or down doesn’t matter...[do goto jean_claude_scenes.captured_by_basilisks][else]

The booth is in reach... your panic unlocks a final reserve in your straining muscles and you[if (!(todo("player.canFly()")))] almost[else] literally[/if] fly towards the door. A solitary basilisk manages to clamber onto the catwalk ahead of you- and you simply bull-rush straight through him, his deathly eyes useless against your screened vision. You think you feel the passage of sickle claws scything fruitlessly through the air inches away from your back as you bundle through the exit and into the empty observation booth. In an ecstasy of terror you fumble with the door and manage to slam it shut, just as several heavy bodies thud into the other side. You breathe a huge sigh of relief as your hands find a deadbolt and slide it across, sealing the basilisks off from you. They hammer at it for a while longer, shouting and hissing angrily, but eventually, whilst you’re still gathering your breath, they get fed up with it and leave.

You’re free to continue- but you will have to find an alternative route if you want to go back, unless you’re crazy enough to unlock the door and try the catwalk dash again.[/if][/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.captured_by_basilisks"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Taunt", "goto": "jean_claude_scenes.capturedby_basilisks_taunt", "if": "(((player.inte >= 80) || perk.BasiliskResistance))"}, {"label": "Run", "goto": "jean_claude_scenes.captured_by_basilisks_run", "if": "(((player.inte >= 80) || perk.BasiliskResistance))"}, {"label": "Next", "goto": "jean_claude_scenes.basilisk_bad_ends", "if": "(!(((player.inte >= 80) || perk.BasiliskResistance)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:95"
todo: 0
---
Down. You’re staring up at the ceiling of the magpie hall, from your position upon your back. Your limbs are seized up, are not responding to any of your brain’s frantic demands, and you can only see what is in the corner of your frozen gaze, which is lots and lots of basilisks standing over you staring back.

"*Et maintenant, que devrions-nous faire?*" says one.

"*Faites venir le Roi,*" says another, after a heavy pause. A murmur ripples through the hall at that. You have no idea what they’re saying in their raspy, fluid tongue, but you can’t imagine it’s anything good. One in the corner of your vision darts out of sight, and you are left to wait, a statue frozen in the stance of a running struggle. You feel dense apprehension weight steadily more and more upon you as a heavy footstep thuds towards you.

"*J'ose espérer que vous avez une bonne raison de me déranger, soldat, car il me brûle d'envie de vous écorcher vif et de violer votre cadavre. Oh! ma foi, qu'avons-nous là?*" Dry, smooth hands grip you and winch you up so you may see the owner of the thick, rich voice. It’s a basilisk- but bigger, at least a foot taller than those that surround him, heavier built, and obviously simmering deep in corruption. Purple scales slather his shoulders and back like an imperial cloak, and he is clad in a military tunic and ornate brass cuirass. The former does absolutely nothing to disguise his two thick, purple pricks, which unlike those of his brethren swing freely and imposingly between his muscled legs. His long, tapering face gives him a toothy sneer of epic proportions, and his proud head is crowned with a helmet, resplendent with a long, black ponytail. His eyes... you renew your frantic efforts to look away. Leering, the basilisk rex steps closer to you, bathing you in their hungry glare. They are a seething yellow, pupil-less, two eternal, burning suns of depthless corruption.

"*Peux-tu me comprendre, intrus? Non? Sprechen de Gnollen? How about now? Ah, yes. Human. The language of masters... and slaves.*" His widening sneer leaves you in no doubt which camp he considers you as belonging to. "*I am Jean-Claude, the Rude King, if you please. You are the interloper, if you please. Ah, yes! Yes you are! Do not try to deny it!*" He laughs richly, his slow, velvety voice rolling around you as he goes on. "*You have beat up enough of my scouts that you have left, eh, an impression, shall we say? We do not need orders from the demons to watch out for such a rough player as you!*" He moves as fast as a snake, belying his size and frame, to grab you tight around the jaw. His claws dig into your skin as he stares deep into your eyes, encompassing you in their rich, bottomless glow. It glows like your blood glows, rising to the surface of your skin, coursing inexorably to your groin,[if (hasCock())] [eachCock] stiffening[/if][if ((hasCock() && hasVagina()))] and[/if][if (hasVagina())] your [vagina] beading with excitement[/if][if ((!(hasCock()) && !(hasVagina())))] your loins aflame with excitement[/if] as you sink further into the yellow warmth, immersing yourself in it, so small and pliant and willing to be shaped by that fathomless, over-arching will, this huge masculine creature with a body of carved strength, with his feral, demanding smell surrounding you, with his big, luscious cocks....  The other basilisk’s spell is fading from your limbs, allowing you to move, but it is no respite at all- the more you stare into the eyes in front of you now, the weaker you feel, the more you want to puddle onto the floor and supplicate yourself before their power.

"*But now the ball is in the basilisk court, is it not, interloper?*" Jean-Claude growls softly, holding your face close, pulling you deeper and deeper into his glow, bathing you in heat. "*And the only question now is how I am going to serve you.*"[if (((player.inte >= 80) || perk.BasiliskResistance))]

The last of the petrifying curse slips from your limbs, and a thought leaps lightning fast through your mind, cutting through the warm haze for a moment. It tells you that you have to act now - with your body free of the grey and your mind still resisting the gold. What do you do in this one, free, desperate moment?[/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.captured_by_basilisks_run"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "jean_claude_scenes.basilisk_bad_ends"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:134"
todo: 0
---
With all your willpower you tear away from the monster’s lidless gaze. His sharp claws graze your cheeks as you throw yourself backwards, turn and charge with a defiant cry into the ranks of reptiles which surround you. You have your [weapon] loose, and you swing it this way and that, adrenaline and desperation lending you strength as you send basilisks flying... but there are hundreds of them, and one of you, and too many places not to look. You strike, you punch, you scratch, you bite, but eventually your limbs tire; they seize up as you tear yourself away from one grey gaze only to find another, and the basilisks simply have to surround you, pack you tight with their bodies while one of them stares deep into your eyes, flooding your mind with a blaring, hypnotic wash. There’s a sound coming from somewhere: a strange, staccato bark. It’s only when the lizards return you frozen to the feet of their king that you realize what it is. The Rude King is laughing, sat on a table and doubled up with gulping mirth.

"*You’re fast, interloper! And you fight good! But not so bright, eh? I think you think fast, but a stupid thought is a stupid thought, whether it takes a second or an hour to arrive.*" He reaches forward and almost tenderly takes you by the cheek again, rubbing the lines he left there with his smooth thumb, forcing you to look back into his eyes. "*See? All you managed was to damage yourself. That’s no good to anyone, is it?*" It occurs to you that since you were captured none of the basilisks have used their claws or teeth against you, and you realize why that is- they want you whole. You groan deep in your still throat as the hot, yellow glow of Jean-Claude’s eyes encompasses you.

<<<SCENE>>>
---
id: "jean_claude_scenes.capturedby_basilisks_taunt"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:146"
todo: 0
---
You stare into the yellow, hypnotic eyes and for a moment see beyond them, see them as part of this being rather than the whole, see the arrogance that sits behind them, see, perhaps, a way out of this. With all your willpower you force your mouth to open, work your vocal cords- and make a 'pfft' noise.

"*Some king you are,*" you manage. Jean-Claude draws back, looking slightly surprised, and emboldened you press on. "*Your servants did all the hard work- you just came out to claim all the credit at the end. Is that how it works for basilisks? You get the day-glo eyes for sucking demon dick, and then sit on your ass whilst everybody else does the thinking and fighting for you?*"

"*You dare...*" the rex whispers, deep in his throat. His eyes have turned a yellowish white. You raise your voice, so every basilisk in the hall can hear.

"*I haven’t been here five minutes, and I can already tell what kind of ruler you are. Doesn’t matter how many extra inches you’ve given yourself by kissing imp ass - you’re the smallest lizard in this room. Your kind will fight and die for you whilst you, with your fancy armor, will cower in the corner and wait for it to be over. You think you frighten me, that you impress me? You wouldn’t dare fight me, and everybody here knows it!*" A deathly silence ensues. Jean-Claude stares at you, fury clenching his long face, and for a moment you think he might just bite your head off. Then he looks up, blinks, and roars with laughter.

"*Ahahaha! I like it interloper, I like it a lot. Being rude to the Rude King! You think to make me angry so I make a mistake, yes? Even when it is all over for you, you are being clever, you are fighting.*" He turns away, snorting. The monstrous basilisk might be affecting bonhomie, but in the fractious swish of his tail and the whiteness of his eyes, you see that you have succeeded - you’ve pissed him off. He barks something to one of his brethren. The others murmur, and there’s a hushed sound as they fall back, forming a ring around the two of you. Something is thrown to Jean-Claude; he catches it and swishes it thoughtfully, before turning back to you.

*"Here’s the problem, interloper,"* he says, sneering at you as he points the huge, bronze cutlass down. *"I don’t make mistakes. You can. By the end, you will appreciate just how serious a mistake it was to fight me. How much better it would have been to simply accept your fate."*

You scramble to your feet, draw your weapon and set your jaw. You’ve gotten your one shot, and you can’t waste it.[do combat JeanClaude]

<<<SCENE>>>
---
id: "jean_claude_scenes.beat_da_fuckhuge_basilisk"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Go Away", "goto": "jean_claude_scenes.go_away"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:166"
todo: 0
---
[do flag D3_JEAN_CLAUDE_DEFEATED = 1][if (0)]Jean-Claude makes a sound like a tree in a gale as he falls to one knee. Breathing heavily and foaming at the mouth, he attempts to stand back up- and promptly gives at the knees, falling to the floor with a heavy thump. There is a mighty intake of breath in the room. Ignoring the spectators, you step carefully towards the shuddering mound of scales and brass, kicking away his cutlass as you do.[else]"*Gods,*" Jean-Claude curses with a kind of horrified wonder as he stares at you. He seems almost oblivious to the fact that he is masturbating furiously, the cock in his hand bulging needily, his yellow, endlessly aroused attention fixed entirely upon you. "*What... what even are you? How is it even possible... oh, Gods...*" he drops his cutlass and sinks to his knees, almost sobbing curses, unable to do anything but pump his meat. There is a mighty intake of breath in the room. Ignoring the spectators, you step carefully towards the shuddering mound of scales and brass, kicking away his weapon as you do.[/if][if ((player.cor >= 60))]

The defeated rex stares at you with white-hot hate as you reach his head.

"*You have defeated me intrus, but you will not disgrace me,*" he snarls, his rich voice heavy with exertion and humiliation. "*I have heard what you do to your victims, you who would have the demon throne for yourself, and I’d sooner... I’d sooner.*" He reaches for his throat with his sharp claws. You are grateful that he no longer has the power to hold your gaze- unfortunately there is no way of closing your ears.

"You really had nothing to worry about, you ugly bastard," you murmur, under the wet choke and gurgle.[else]

The defeated rex stares at you with white-hot hate as you reach his head.

"*Épargne-moi ta miséricorde, intrus,*" he snarls, his rich voice heavy with exertion and humiliation. "*Spare me of your forgiveness and spare me of your mercy kill. I will see my own way out. Trust me- once the bitch queen has got her hands on you, you will wish you did the same thing.*" He reaches for his throat with his sharp claws. You are grateful that he no longer has the power to hold your gaze- unfortunately there is no way of closing your ears. You turn away as, with a wet choke and gurgle, a small part of the evil holding this place departs forever.[/if]

There’s an echoing silence as the ranks of basilisks stare at their dead king. Then, with a shifting sound that spreads out like a tidal wave through the huge room, they drop one by one to a knee, their eyes closed and spiked heads pointed towards you. Elation inflates in your breast and fills out to the very tips of your digits as you take in the reptile horde bowing before you, the significance of it dawning brilliantly.[if ((((isMale() ? "m" : "f") == "f") && flag.SILLY_MODE_ENABLE_FLAG))]  You raise your fists in glee and crow "*I AM THE LIZARD QUEEN!*" at the ceiling.[/if]

There’s a bit of scuffling and shoving at the front, and finally a smaller-than-average basilisk is pushed out towards you. He almost trips over the flagstones in his attempts to keep his eyes squeezed shut and head bowed in deference to you.

"*Que- quels sont vos ordres, [if (gender() != 2)]mon roi[else]ma reine[/if]?*" he whispers.

<<<SCENE>>>
---
id: "jean_claude_scenes.go_away"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:209"
todo: 0
---
You draw yourself up to your full height, calm your slightly giddy emotions and make your voice as cold and commanding as possible. You say you aren’t anyone’s new king, but since they ask, your orders are that any basilisk still within half a mile of this place in five minutes time is going to get twice the ass-whupping you just handed out to this one. You indicate with an airy wave what was, until recently, Jean-Claude. There’s a pause, followed by a minor earthquake, as the horde of reptiles pours towards the exit. You climb onto the table and watch them go, assuring that they all do indeed vamoose. If they display any emotion at all during their mass exodus, it’s one of distinct relief.

Within a minute the huge hall is echoingly empty, the forgotten corpse of the rex and the tables of jetsam and eggs the only signs the basilisks were ever here. You are free to get up onto the gantry again and leave.[do flag D3_BASILISKS_REMOVED_FROM_MAGPIE_HALL = 1][do goto @camp]

<<<SCENE>>>
---
id: "jean_claude_scenes.fuckhuge_basilisk_fucked_you_up"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "jean_claude_scenes.basilisk_bad_ends"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:222"
todo: 0
---
[if (!(0))]You look down at the [weapon] in your hand in bleary confusion. Why are you holding it? Everything feels slow and close, your body almost painful with arousal and sensitivity, and you can’t push beyond it, can’t fathom where you are, what is happening, who you are. It’s the golden glow- it surrounds you and blots everything else out. When Jean-Claude steps in and almost kindly grabs your [weapon] out of your unresisting hands and takes you by the chin, you almost groan. So big, so powerful, so in control - everything you are not. You gladly stare into his maddening yellow eyes, gladly intensifying the feeling of delicious helplessness they give you.

"*I told you it was a mistake, interloper,*" he husks. "*But a good one, as far as mistakes go. It got my blood pumping. You cannot enjoy something you haven’t properly earned, eh?*"[else]You fall, battered, to the stone floor. With one last herculean effort you attempt to shield yourself with your [weapon] as Jean-Claude strides towards you; he knocks it out of your hands with casual ease. You can’t stop him as he grabs you by the chin, draws you up to his face and makes you stare deep into his yellow eyes.

"*I told you it was a mistake, interloper,*" he husks, as the golden glow encompasses your tired, dazed mind. "*But a good one, as far as mistakes go. It got my blood pumping. You cannot enjoy something you haven’t properly earned, eh?*"[/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.regular_bad_end"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:249"
todo: 1
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]The Rex’s yellow glow encompasses you, glaring out everything - your purpose, your memories, your sense of self, replaced only by the need to stare deeper and deeper into the pits of gold, the depthless lava of his will, which rolls over you, heating you within and without. When he steps into you and puts his warm, smooth hand on your waist you almost flinch, you are that sensitive to his presence. He grins with the exhilaration of a conqueror as he draws you further into himself. The nagging undercurrents of your own body rise to the surface as you feel his warmth and smell his powerful musk;[if (hasVagina())] your [vagina] beads with excitement[/if][if ((hasCock() && hasVagina()))] and[/if][if (hasCock())] [eachCock] hardens[/if][if ((hasCock() || hasVagina()))] as[/if] your body reacts uncontrollably to the presence of the being whose claws reach deeper and deeper into your mind, touching and triggering your basest desires.[if (status.RemovedArmor)]  You realize vaguely you already have taken your clothes off, undoubtedly your own subconscious preparing you for this moment.[else]  You really are uncomfortably hot underneath the glare of those eyes. Hardly even aware you’re doing it, you begin to take off your [armor]. Piece after piece falls to the floor until you are naked before him.[/if]

Jean-Claude breathes your own smell deeply, his smile widening as he stares into your unfocused, helpless eyes.

"*Lethice will set us high in her service for bringing her you, interloper,*" he murmurs. "*But it is lacking, eh, the personal touch, n’est ce pas?*"[if ((((player.skinAdj != "smooth") || (player.skinAdj != "latex")) || (player.skinAdj != "rubber")))]

He turns, snaps his fingers and raps out some instructions, too fast for you to follow, and a number of basilisks break off to hurry towards the back of the hall. His eyes are away from yours for a moment, but it doesn’t matter; your mind is floating in the vast golden sea, your body submerged in its radiance. When an object is pushed into your hands, it takes you a while to focus upon it, a while longer to recognise what it is. An egg- a black egg. You look up in dozy confusion to find Jean-Claude staring back deep into your eyes, amusement curling his long mouth. Why have they given you this? You must have asked for it. Yes- it’s obvious now, what you have to do. You crack the egg’s shell and greedily gulp down its contents.[if (todo("player.isFurCovered()"))]  Your fur drops away in ragged clumps as you drink.[/if]  Once you are finished another black egg is pushed into your hands, then another... you sigh as the viscous gloop slides down your throat, and your flesh begins to thrum, your pores puckering and then shrinking into themselves as your skin begins to gleam with the clean starkness of rubber. You slowly examine yourself once the transformation is complete, marvelling at your living, latex flesh. Yes. This feels right.

Jean-Claude watches, sharing in your admiration of your new body before stepping in to casually touch you himself. He slides his hand down your flank, rounding your [butt] before suddenly digging his claws cruelly into your rubber flesh. This time you do flinch, unable to stop yourself gasping as the pain trades with your heavy arousal.[else]

He slides his hand down your flank, rounding your [butt] before suddenly digging his claws cruelly into your rubber flesh. This time you do flinch, unable to stop yourself gasping as the pain trades with your heavy arousal.[/if]

"*You like this?*" the monstrous basilisk growls. "*The feeling of synthetic flesh? You like the remove, the lack of feature it gives you? Ah... you were a pervert before you even came here, interloper. Well. You will learn that what your new masters will always do is give you exactly what you want.*" You are deep in the heat of his golden will, and you cannot tell where his words end and where your thoughts begin. Why did you eat those black eggs? He’s right, there cannot be any other reason other than the masochistic thrill you feel from being dehumanized, of looking like a shiny sex doll. The thought sends deep, shameful tingles through your body, which feels increasingly hard to move. But why would you want to move it? It feels so much better to act like what you look like, frozen in supplication, ready to be taken and used whenever your masters desire- a state of true submission. You manage a groan as fireworks of arousal go off in your head,[if (hasVagina())] your [vagina] dribbling excitement[/if][if ((hasVagina() && hasCock()))] and[/if][if (hasCock())] your [cock] straining helplessly[/if] to this depth of slutty surrender you have plumbed, your neck muscles seizing up and your limbs tightening as the thoughts sink into you.

Smirking, Jean-Claude gives you a small push. You teeter for a moment and then fall onto your back. Although your paralyzed body was unable to brace itself, you don’t feel much pain; your rubber flesh does cause you to bounce a bit, drawing a flutter of chuckles from the crowd.[if (isBiped())]  The transformation isn’t quite complete; your mouth opens as a will not your own forces your arms and legs to open, leaving you completely exposed. It takes you a few seconds to realize that your mouth opening wasn’t your doing, either. It won’t close.[else]  The transformation isn’t quite complete; your mouth opens as a will not your own forces your arms to open and your monstrous bottom half to take on a stance as close to complete submission as it will allow, your [hips] flared to the world. It takes you a few seconds to realize that your mouth opening wasn’t your doing, either. It won’t close.[/if]

Jean-Claude circles you, admiring his handiwork with a flaming connoisseur’s eye. One last tiny spark inside the molten glow of your mind struggles to the surface and makes you try to force your limbs to move; you may as well try to lift a house. They are locked into position, your mind a prisoner in the sex doll your body has become.

"*I wish to congratulate whoever it was who created black eggs,*" he says at last, with a barked laugh. "*They do amazing things, with the right magic. Here slave, let me show you.*"[if (hasCock())]

He reaches down and grasps your [cock]- fiercely erect, as it will always be, now. You still feel everything, and you cannot flinch or turn away, cannot do anything but helplessly bask in the sensation as Jean-Claude rubs your cock at its base, making it warmer and wetter and gooier until with a slimy sound, he pulls the whole thing away from you. With a kind of horror, you find you can still feel it as he turns around and, to a chorus of dry laughter, presents your ragingly hard erection to his brethren.

"*Isn’t black sorcery wonderful?*" he roars, waggling his new-found dildo to escalating hilarity, his hot, smooth hand rubbing down your length. "*Whilst you could be down here getting a good fucking from me, this little number could be shoved up the ass of a demon’s gutter slut three floors away. You’ll feel both just as much, and either way you will never. Find. Release!</I>"[else][if (hasVagina())]

He reaches down and, bending his claws away, puts his warm, smooth hand to your [vagina]. Already aroused beyond measure, you seep femcum ardently as he circles your [clit] and moves his digit down your channel. Grinning, he moves his hand upward, sliding over a nipple teasingly before pressing his finger against your mouth, wiping the black fluid onto your frozen lips, making you taste it.

"<i>Isn’t black sorcery wonderful?*" he says. "*Self-lubricating sex dolls! With nice, elastic holes that will never get loose, no matter how much dick they take in a day! Which will be a lot for a pretty thing like you, trust me. But don’t worry - you’ll always want it, because the way you are now, you will never. Find. Release!*"[else]

He reaches down and, bending his claws away, places his warm smooth hand over the featureless mound where your sex once was.

"*Did you think that taking this away would shield you from a slave’s fate, interloper?*" The Rex says, almost kindly. As he speaks, he moves his fingers, rubbing your mound gently up and down, as if he were removing a smear. You feel warmth spread through your groin, your latex flesh becoming wetter and gooier where he touches. "*Foolish. It just means whoever catches you gets to choose what kind of slave you are.*" He slides his finger up the gooey slit he has given you, twisting a small wad of your sensitive form into a little nub, stopping for a moment to admire the oozing, needy pussy he has given you. You pray he leaves you alone now at the same time as you desperately want him to touch you again - your new anatomy throbs and simmers with excitement. You almost force a groan past your lips as he returns his fingers to your cunt. Already aroused beyond measure, you seep femcum ardently as he circles your clit and moves his digit down your channel. Grinning, he moves his hand upward, sliding over a nipple teasingly before pressing his finger against your mouth, wiping the [skincolor] fluid onto your frozen lips, making you taste it.

"*Isn’t black sorcery wonderful?*" he says. "*Self-lubricating sex dolls! With nice, elastic holes that will never get loose, no matter how much dick they take in a day! Which will be a lot for a pretty thing like you, trust me. But don’t worry- you’ll always want it, because the way you are now, you will never. Find. Release!*"[/if][/if]

Once he has finished his gloating, Jean-Claude once again considers your frozen form.

"*I suppose I should deliver you to the throne room pristine,*" he says. He snaps his claws. "*Here, you two- ah, you know what? Fuck it. I deserve this.*" He stamps forward and flips you onto your back, ripping off his tunic as he does. Throughout all of this a tiny voice in your mind cries out for you to feel horror at your situation, at the fate which has befallen you. It is drowning though, drowning in a bottomless pit of molten arousal, and as the basilisk rex’s bulging purple prick[if (hasVagina())]s[/if] push roughly against your [asshole][if (hasVagina())] and [vagina][/if], it disappears into the depths forever. Your mind is a blank canvas of pure, submissive pleasure and it, like your limitless future, is golden.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.bwomb_bad_end"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:320"
todo: 1
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]The Rex’s yellow glow encompasses you, glaring out everything - your purpose, your memories, your sense of self, replaced only by the need to stare deeper and deeper into the pits of gold, the depthless lava of his will, which rolls over you, heats you within and without. When he steps into you and puts his warm, smooth hand on your waist you almost flinch, you are that sensitive to his presence. He grins with the exhilaration of a conqueror as he draws you further into himself. The nagging undercurrents of your own body rise to the surface as you feel his warmth and smell his powerful musk; your [vagina] beads with excitement, and the bubble, which sits in front of your stomach seems to expand, flooding your system with pheromones, which make your heart pump faster and your skin turn red as your body reacts to the presence of this alpha male. Jean-Claude breathes your own smell deeply, his smile widening as he stares into your unfocused, helpless eyes.

"*So,*" he husks, "*that is true, too. Do you know I had six of my scouts beaten for telling lies? For bringing back the story about a wanderer of the mountains who smells exactly like a female basilisk? Wishful thinking, I thought- I had heard it a hundred times before. And yet here we are, interloper. Here we are. The answer to our curse. How did you do it? Why did you do it?*" He is fretful with excitement, his breathing heavy and tail lashing as he slides his hand down to squeeze your [butt], handling you like a choice cut of meat. You wish you could step away from your body and his, feel disgust at the deep excitement and anticipation your modified womb is pressing on you, remember the reason why you changed yourself in this way, but you can’t. You can’t tear yourself away from the golden glow, how hot and soft it makes you feel bathed in its radiance, and you can’t remember the reason. You struggle. You wanted to help the basilisks. That can be the only reason. And you’re here now, with their leader, and... you sigh. Everything suddenly feels right, your horny body and frustrated mind clicking into sync. You wanted to help the basilisks, you changed your body to do it, and now you’re here, ready to begin. You return Jean-Claude’s smile gladly, pleased with your breakthrough.

"*Ah, you’ve remembered the why of it,*" he murmurs, his rich voice resonating deep in your bones as his hypnosis rolls over your unresisting mind, like soft, unceasing fingers on your [clit]. "*The how of it does not really matter, does it? Not anymore. Undress me.*" Happily you get to work, stretching to undo the clasps of his breastplate, your hands sliding over his hot, smooth scales, glorying in his size and strength as you denude him of his tunic and helmet.[if (status.RemovedArmor)] You already have taken your clothes off, undoubtedly your own subconscious preparing you for this moment, and you require no direction from Jean-Claude to sit yourself down and eagerly[if (isBiped())] spread your [hips][else] position yourself[/if] for him, your breeder’s body aching to be taken.[else] You require no direction from Jean-Claude to take off your [armor] once you are done. Piece after piece falls to the floor until you are naked before him. Anticipation thrumming through you, you sit yourself down and eagerly[if (isBiped())] spread your [hips][else] position yourself[/if] for him, your breeder’s body aching to be taken.[/if]

In front of your huge audience, who for once are the ones who can’t tear their eyes away, the basilisk rex mounts you, pinning your arms down with his hands; his hot, agitated breath rolls over your face as with one powerful thrust, he spears into your sopping cunt with one of his bulging pricks. You arch your back to the sensation, opening your mouth as he pushes into your wet, sensitive tunnel, fucking you with the roughness of bestial urgency.[if ((todo("player.averageVaginalLooseness()") < 2))]

"*Ungh! Tight little bitch,*" he gasps. He thrusts into you with wicked force, and you gasp, grasping at his scaled shoulders, upon the threshold of pain and exquisite pleasure as he spreads your [vagina] wide with his huge girth. "*Been saving yourself for this? Good girl.*"[do fx cuntChange(24, true, true, false)][else]

He grunts with satisfaction as, after just a few thrusts, you take his huge girth right down to his muscled hips. You gasp as he begins to fuck you harder, pressing into your tunnel forcefully. "*Been preparing yourself for this, have you?*" He growls, his breathing coming heavier as he bucks his heavy body into you. "*Few test runs, with my soldiers? Or maybe you’re the kind of girl who sits down and spreads them for anything that might have a big, fat dick. No matter. You belong to me now, body and soul.*"[/if][if (!(hasCock()))]  His other dick bats into your stomach, thrusting upwards towards your [chest] as he speaks, his eyes transfixing you, drawing you further into his savage, potent, golden dreams of lust and conquest as he speaks.[else]  His other dick thrusts against your own [cock], hardening it with incessant rubbing as he speaks, his eyes transfixing you, drawing you further into his savage, potent, golden dreams of lust and conquest as he speaks.[/if]

"*The demons were scared of you, thought you might bring their empire down. And you shall. I will fill you full of my eggs. You will give me dozens, hundreds of loyal soldiers and eager breeders. Whilst Lethice’s fodder fret and furrow over how to produce anything from their cursed seed except fucking imps, we will procreate, we will create an army underneath them, and then, then we shall tear them apart from within. We shall set ourselves above everyone, bring back the old ways, walk Mareth the way our ancestors did, feared by all. A Tyrannosauracy!*" He laughs richly as he thrusts himself deep into you, enjoying every inch of your [cunt] as you moan, and he goes on in a lower tone. "*My genes are good, but if this is to work I guess I will have to spread our bets a little. Loan you out some. You’d like that, wouldn’t you? Sleep with the crew some nights?*"

An excited, breathless murmur spreads through the hall to these words, whilst yellow tinted images push their way into your head, of being surrounded by tight, smooth lizard flesh, of hard, hot dick pushing urgently into every hole you have, all night long... you can’t help it. Your [vagina] convulses around Jean-Claude’s thick dick, surges of helpless pleasure pulsing through your body, and he roars with renewed laughter even as he continues to drive into you. "*She DOES like the sound of that! So behave yourself, boys. If you do real good for me, who knows? Maybe I’ll let you have some quality time with the queen!*" So saying, he thrusts himself upwards to his own orgasm, burying himself deep into you as he fills you full of his hot spunk. You buck your [hips] into him happily, unable to think of anything but of getting more of his seed, of being packed full of new life, of serving your new master. Your mind is a blank canvas of pure, submissive pleasure and it, like your future, is golden.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "jean_claude_scenes.basilisk_bad_ends"
npc: "jean_claude_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/JeanClaudeScenes.as:243"
todo: 0
---
[if (perk.BasiliskWomb)][do goto jean_claude_scenes.bwomb_bad_end][else][do goto jean_claude_scenes.regular_bad_end][/if]

<<<SCENE>>>
---
id: "lethice_scenes.save_export"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Continue", "goto": "lethice_scenes.post_ending_return", "if": "(!(((flag.GAME_END == 2) || (flag.GAME_END == 9))))"}, {"label": "Quit", "goto": "lethice_scenes.quit_to_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:25"
todo: 0
---
What would you like to do?

<<<SCENE>>>
---
id: "lethice_scenes.post_ending_return"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:38"
todo: 0
---
You may have defeated Lethice and completed the main story, but the fun isn't over! It's time for you to return to the game and begin a new era of Mareth.[if ((flag.LETHICE_DEFEATED <= 0))][do flag LETHICE_DEFEATED = 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "lethice_scenes.encounter_lethice"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "lethice_scenes.go_fight", "if": "(!((player.cor < (90 - player.corruptionTolerance))))"}, {"label": "Consort", "goto": "lethice_scenes.join_her", "if": "(!((player.cor < (90 - player.corruptionTolerance))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:56"
todo: 4
---
[if ((player.cor < (90 - player.corruptionTolerance)))]*"So be it."* Lethice rises from her throne, pacing pensively back and forth. Wings unfurl from behind her back, casting you into the darkness of her demonic shadow. *"You seek a fight with the Queen of Mareth, and you shall have one."* With feline grace, she launches herself dozens of feet into the air, flips forward, and snaps her wings out to catch her midair. *"My pets! My lovelies! Watch what this mortal’s foolishness earns [if (gender() != 2)]him[else]her[/if]!"*

Scattered applause breaks out as Lethice wings around to engage you.[if (!(todo("player.canFly()")))] Good thing she’s not the only one that can fly![/if]

**It’s a fight!**[if ((flag.MINOTAURKINGS_TOUCH == 1))][do fx createStatusEffect("MinotaurKingsTouch", 0, 0, 0, 0)][/if][do combat m][/if]

<<<SCENE>>>
---
id: "lethice_scenes.go_fight"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:68"
todo: 4
---
*"So be it."* Lethice rises from her throne, pacing pensively back and forth. Wings unfurl from behind her back, casting you into the darkness of her demonic shadow. *"You seek a fight with the Queen of Mareth, and you shall have one."* With feline grace, she launches herself dozens of feet into the air, flips forward, and snaps her wings out to catch her midair. *"My pets! My lovelies! Watch what this mortal’s foolishness earns [if (gender() != 2)]him[else]her[/if]!"*

Scattered applause breaks out as Lethice wings around to engage you.[if (!(todo("player.canFly()")))] Good thing she’s not the only one that can fly![/if]

**It’s a fight!**[if ((flag.MINOTAURKINGS_TOUCH == 1))][do fx createStatusEffect("MinotaurKingsTouch", 0, 0, 0, 0)][/if][do combat m]

<<<SCENE>>>
---
id: "lethice_scenes.plow_her"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Pussy", "goto": "lethice_scenes.plow_her_pussy"}, {"label": "Fuck Butt", "goto": "lethice_scenes.plow_her_butt"}, {"label": "Double", "goto": "lethice_scenes.plow_her_double", "if": "(!((cockTotal() == 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:112"
todo: 0
---
After all you’ve been through, after everything you’ve fought and every enemy you’ve made... it all has come down to this: Lethice, the so-called Demon Queen, on her knees before you like any corrupted slut, helpless but to be just another sheathe for your cock. The realization fills your heart with a sense of pride and joy. Your quest is over, and now it’s time to reap your rewards.

You [if (!(isNaga()))]step[else]slither[/if] forward, looming over the demoness’s defeated body, and grin down at her. She knows how this goes - who knows how many poor, innocent people have been in this same position before her? Now that the tables are turned, the demon just eyes the floor, refusing to meet your eyes until you reach down and grab her chin, forcing her to look at you.

All the hatred, resentment, and indignation in her dragon’s eyes just makes you harder. She sneers at you, some last measure of defiance - so you pick her up and hurl her against the throne, putting her face-first where her ass was sat just a few minutes ago, thinking she was the biggest, baddest thing in Mareth. Lethice yelps, thrusting her wings around and grabbing at her arm rests to steady herself, try and stand back up. You put a stop to that in a hurry, planting a firm hand on her back between her draconic wings, and using the other to grab at the sheer fabric of her nun’s habit. It rips away easily, like it was designed to be torn away at a moment’s notice, leaving her flawless pink flesh bare to your inspection. Her small little breasts bob as the clothing supporting them is torn off, swaying and jiggling as you roughly position their owner just as you want her.

Lethice turns, regarding you contemptuously over her shoulder. *"What are you waiting for, *Champion*?"* she spits. *"Can’t get it up?"*

You reward her weak insult with a slap on the ass, as hard as you can make it. The demoness yelps, rocking forward with the impact; her ass jiggles and sways hypnotically, reddening where you hit her until you can see your hand print glistening on her ass. Practically a mark of ownership! Grinning to yourself, you do it again on the other cheek, swatting the queen hard enough that she can’t hold back a cry of... of pleasure?

Glancing down between her legs, you can see clear as day that her puffy pink pussy is glistening with moisture. Oh-ho, for such a haughty queen, Lethice might just have a hidden fetish deep down there... You give her another swat, and another, alternating cheeks as you make the Demon Queen croons with agonizing ecstasy. She fucking loves it! Ten spanks in, and her crotch is a swamp, thighs bathed in glistening rivulets of her excitement. Ten more, and you’re fairly sure she orgasms, giving off a shrill cry of pleasure that echoes through the throne room. Every other demon in the place is silent for once, locked in a rapture of confusion and arousal.

And Lethice? Lethice is panting and gasping, whining with the lingering sting you’ve left on her bubble butt. You’re half sure she’s used her shapeshifting powers to pad her rump out, making her ass as full and soft as a cow-girl’s - and as sensitive as a clit, if the way just running your fingers across her bare behind makes her gasp and bite at her lip, wings batting weakly under your firm grasp.

You’re already hard as a rock, your[if ((cockTotal() == 1))] [cock][else] cocks[/if] [cocks] pushing uncomfortably against your [armor]. Deciding she’s had enough of an ass-beating, you shrug out of your gear and grab your prick, letting it flop mightily between Lethice’s up-turned cheeks. She gasps, clawing her fingers into the seat of her throne but finding no purchase as your [hips] bear down on her. After the spanking you’ve given her, though, Lethice is too lust-addled and weak-kneed to do anything but whimper and lift her spaded tail like a bitch in heat, all but inviting you to plow your cock into her sweet demon’s cunny.[if ((cockTotal() == 1))]

Unless you have better plans...[else]

Of course, with more than one cock, you can easily take advantage of everything the queen bitch has to offer...[/if]

<<<SCENE>>>
---
id: "lethice_scenes.plow_her_pussy"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "lethice_scenes.kill_her"}, {"label": "Leave Her", "goto": "lethice_scenes.leave_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:145"
todo: 0
---
Lethice is primed and ready, spanked into submission twice over and drooling with her eagerness for a victorious fucking. You have to wonder when the last time this haughty bitch was put on the bottom - how long has she gotten to play top dog, with nobody to tell her otherwise?

Grinning to yourself, you decide it’s high time you put Lethice in her place. You grab your [cock] and drag it through the sodden valley between her legs, slathering yourself in the steaming fuck-juice her first orgasm’s left behind before bringing your [cockHead] to rest firmly between the puffy lips of Lethice’s pink fuckhole.

Before you can do anything else, Lethice manages one final act of defiance and thrusts her hips back against your tumescent shaft, taking you to the hilt in one sudden swoop. You gasp with a mix of surprise and absolute, overwhelming pleasure, having to grab her red flanks to keep from being pushed off the dias - or pushed over the edge to orgasm. You punish her would-be transgression with a firm spank, sending her ass-cheeks quaking around your buried shaft and making the sodden, silky sheath around your prick squeeze wonderfully tight.

Lethice’s wings beat weakly against the throne, but her tail swishes around your [chest] - a clear sign she likes everything you’re doing to her. You grin and give the slender appendage a good yank, just enough to make its owner moan and grind her hips firmly against your crotch. Keeping the other hand on her shining-red rump to steady her, you start to pull back out, slowly taking your shaft back through every inch of her inhumanly wet twat. You withdraw all the way back, until just your [cockHead] is spreading her pussy open. Her cavernous hole seems to be sucking you back in before you can blink, though, and before you know it you’re starting pound away at the demoness’s upraised ass with abandon.

You just can’t resist Lethice’s sex - she’s positively addictive, so tight yet so soft and welcoming inside that you could positively lose yourself in fucking her, day and night, forever and ever. Her pussy is magic around your member, so much so that you can barely restrain yourself from just hilting inside her and spilling your seed. You grab at Lethice’s hips, trying to anchor yourself, to hold back from the brink... but as if she knows what you’re trying to do, the demoness wails and throws back her head, sable locks tossed across your hands as she gives voice to her absolute, climactic ecstasy.

Lethice’s orgasm treats you to a whole new kind of sensation. A wave of feminine slime floods past your [cock], lubing the demon’s slit up like never before and squirting a thick, musky feminine slime across her crotch and your pistoning hips. Your cock instantly finds itself in a firm, lube-slicked grip, being massaged and milking you for all you’re worth as the fallen queen surrenders to your sexual prowess. You try and hold back with all your might, determined not to let the defeated demon dictate when you cum.

Riding out her climax takes every ounce of willpower you have left, but in the end, it’s worth the strain just to make sure that only when Lethice has completely and totally given in, surrendered her body to you in a cascade of fem-cum... only then do you slam your hips hard against her battered ass, driving your [cock] to the hilt in her quivering quim before unleashing your load deep in Lethice’s womb, flooding her twat with every last drop of cum you’ve got.

When you’re done, you stagger back with a victorious howl of triumph. Cum drools in languid rivulets from Lethice’s thoroughly-bred pussy, pooling on the ground and intermixing with her own vast release of fem-cum. She’s completely motionless on the throne, save for ragged breaths and gasps of echoing pleasure. One of her hands absently tugs at her clit, stirring up the cascade of juices plastering her sex.

With a smirk, you grab Lethice by the hips and yank her off the throne once and for all, letting the well-fucked slut marinate in the pool of cum you’ve left on the floor. She gives a final gasp of unexpected pleasure, collapsing beside the throne with a mighty beat of her wings. Content in your final victory, you swing yourself into her throne in her stead, letting Lethice’s half-conscious head rest against your leg. The other demons look positively[if ((player.cor >= 66))] gleeful[else] shocked[/if] at what you’ve done, but none dare challenge the Champion in [his] moment of victory.

And now, you’ve got a choice to make...[do fx sexReward("vaginalFluids", "Dick")]

<<<SCENE>>>
---
id: "lethice_scenes.plow_her_butt"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "lethice_scenes.kill_her"}, {"label": "Leave Her", "goto": "lethice_scenes.leave_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:176"
todo: 0
---
As tempting as that drooling slit might be, you’ve got other plans for the Demon Queen. You grind your hips through the reddened, sensitive valley of her rump, making sure to slather up in the drenched swamp of her eager pussy. Lethice actually tries to push back against you, to take your throbbing cock when your crown parts her lips, but another rough spank and a push down into the throne stops that. This is *your* victory, and you’re not letting her decide how it goes down!

Instead, you grab your schlong and press the [cockHead] into the dark, tight ring of the demoness’s pert behind. She gasps and squirms, tail flicking weakly at you in protest, but there’s not a damn thing she can do to stop you now. Slowly, steadily, you push your [hips] forward against the resistant but weakened grip of Lethice’s ass. She tries to push you out on basic instinct, but a few extra spanks have her opening up and screaming your name as you drive your shaft on home.

She cries out in pain and pleasure as she’s speared on your [cock], ass forced wide open to accept your throbbing manhood. Her mouth hangs open in a contorted look of shock and boundless pleasure, not even capable of screaming anymore by the time you bottom out inside her. Even the sultry shapeshifter seems unable, or perhaps unwilling, to adapt her ass to better suit your cock - she’s no different from a whimpering human virgin.

You give her ass another appreciative spank, gasping at the way her asshole crunches down on your cock so hard even you can’t help but grunt with rising pleasure. Slowly, her body recovers, relaxing enough for you to move a little. You slowly piston your hips back out until just your cockhead remains buried in her ass, keeping her spread open. Another spank nearly pops you out of her, squeezed out by how hard she contracts - and this time she screams again, burying her face in the cushions of the throne as if to hide her shame and pleasure from her followers.

Content in Lethice’s complete and utter humiliation, you pick up the pace, starting to really fuck that demonic hole. Your [cock] slides eagerly back inside her, spreading those tight, silken walls back out before they can recover from the last thrust.

*"How do you like your queen now?"* you shout to the demon horde around you as you sodomize Lethice in full view of them all. Some of them actually cheer, but most take that as encouragement to start fucking each other, surrendering to the building lust that’s permeating the air around their defeated queen. You just laugh and jackhammer your hips, pounding away at the spasming demonic hole until its owner’s cries fade to a constant, wordless moan.

Her ass is like a silken vice around your [cock], so tight and yet so warm and hungry for more that you can barely restrain yourself from just hilting inside her and spilling your seed. You grab at Lethice’s hips, trying to anchor yourself, to hold back from the brink... but as if she knows what you’re trying to do, the demoness wails and throws back her head, sable locks tossed across your hands as she gives voice to her absolute, climactic ecstasy.

Lethice’s orgasm treats you to a whole new kind of sensation. A flood of feminine slime slathers your thighs as she orgasms, squirting a thick, musky feminine slime across her crotch and your pistoning hips. Your cock, meanwhile, is massaged and groped with feverish ferocity, milking you for all you’re worth as the fallen queen surrenders to your sexual prowess. You try and hold back with all your might, determined not to let the defeated demon dictate when you cum.

Riding out her climax takes every ounce of willpower you have left, but in the end, it’s worth the strain just to make sure that only when Lethice has completely and totally given in, surrendered her body to you in a cascade of fem-cum... only then do you slam your hips hard against her battered ass, driving your [cock] to the hilt in her quivering asshole before unleashing your load deep in the demoness’s bowels, flooding her butt with every last drop of cum you’ve got.

When you’re done, you stagger back with a victorious howl of triumph. Cum drools in languid rivulets from Lethice’s thoroughly-fucked ass, pooling on the ground and intermixing with her own vast release of fem-cum. She’s completely motionless on the throne, save for ragged breaths and gasps of echoing pleasure.

With a contemptuous smirk, you push Lethice off her throne once and for all, letting the sodomized slut marinate in the pool of cum you’ve left on the floor. Content in your final victory, you swing yourself into her throne{ and prop your feet up on the Demon Queen’s prostrate back, smearing her face down in your seed}. The demons look positively[if ((player.cor >= 66))] gleeful[else] shocked[/if] at what you’ve done, but none dare challenge the Champion in [his] moment of victory.

And now, you’ve got a choice to make...[do fx sexReward("no", "Dick")]

<<<SCENE>>>
---
id: "lethice_scenes.plow_her_double"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "lethice_scenes.kill_her"}, {"label": "Leave Her", "goto": "lethice_scenes.leave_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:211"
todo: 0
---
You smirk down at Lethice’s winged back and reddened ass, letting your multiple cocks tell her what’s in store. Your [cock] presses against the tight, dark ring of her asshole while the[if ((cockTotal() == 2))] other[else] next[/if] member sloppily nestles between the lips of her pussy, slathering its crown with demonic juices. Lethice can only groan and weakly struggle against your firm, dominant hand when she realizes what you intend.

Relentlessly, remorselessly, you push your [hips] forward against the desperate resistance of Lethice’s tight ass, and into the sloppy, welcoming embrace of her pussy. With a final, sudden release, you find yourself almost falling forward into her, slapping your hips against her sore rump. She cries out in pain and pleasure as she’s speared in both holes, spread wide open around your throbbing manhoods. Her mouth hangs open in a contorted look of shock and boundless pleasure, not even capable of screaming anymore by the time you bottom out inside her. Even the sultry shapeshifter seems unable, or perhaps unwilling, to adapt her body to the sudden double penetration.

For now, at least, Lethice is taking this like a mere human. You give her ass another appreciative spank, gasping at the way her holes crunch down on your cocks, slathering the lower one with slick juices and squeezing the top so hard even you can’t help but grunt with rising pleasure. Slowly, her body recovers, relaxing enough for you to move a little, slowly pistoning your hips back out until just your cockheads remain buried in her holes. Another spank nearly pops you out of her, squeezed out by how hard she contracts - and this time she screams again, burying her face in the cushions of the throne as if to hide her shame and pleasure from her followers.

Content in Lethice’s complete and utter humiliation, you pick up the pace, starting to really fuck those demonic holes. One tight and resistant, one so eager for cock it almost swallows you in - the dichotomy is glorious, bathing you in a mix of sensations that drive your lusts absolutely wild. You grab at Lethice’s hips, trying to anchor yourself, to hold back from the brink... but as if she knows what you’re trying to do, the demoness wails and throws back her head, sable locks tossed across your hands as she gives voice to her absolute, climactic ecstasy.

Lethice’s orgasm treats you to a whole new kind of sensation. A flood of feminine slime slathers your lower cock, while your upper is massaged and groped with feverish ferocity, both holes milking you for all you’re worth as their owner surrenders to your sexual prowess. You try and hold back with all your might, determined not to let the defeated demon dictate when you cum.

Riding out her climax takes every ounce of willpower you have left, but in the end, it’s worth the strain just to make sure that only when Lethice has completely and totally given in, surrendered her body to you in a cascade of fem-cum... only then do you slam your hips hard against her battered ass, driving your twin rods to the hilt in her body before letting loose a pent-up flood of cum.

When you’re done, you stagger back with a victorious howl of triumph. Two creamy white floods of spunk bubble up from her abused holes, splattering onto the ground between Lethice’s shaking legs. Even if she wanted to fight back any more, you know the demon’s completely at your mercy. She’s thoroughly broken, helpless to be anything but your personal cock-sock if you wanted.

With a contemptuous smirk, you push Lethice off her throne once and for all, letting the well-fucked slut marinate in the pool of cum you’ve left on the floor. Content in your final victory, you swing yourself into her throne[if (isBiped())] and prop your feet up on the Demon Queen’s prostrate back, smearing her face down in your seed[/if].

And now, you’ve got a choice to make...[do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("no", "Dick")]

<<<SCENE>>>
---
id: "lethice_scenes.queen_her"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "lethice_scenes.kill_her"}, {"label": "Leave Her", "goto": "lethice_scenes.leave_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:245"
todo: 0
---
The Demon Queen is defeated. Some part of you knew this was where it had to end ever since you first heard of Lethice: with one of you on her knees, completely at the mercy of the other. Now, though... She looks almost... normal, in a way. Her default form, such as it is, seems like nothing more than a tall, lanky girl with horns - she doesn’t even sport the huge, drooling cock and tits of most of her slack-jawed minions standing around. If she closed her eyes and furled back her wings, you could almost imagine her as any of the priestesses from Ingnam.

But she’s not. Queen Lethice is a sick mockery of their purity - the purity of the world you left behind. At least now she’ll never hurt anyone again. Not much of a queen, lying on her knees and reeling from the fight. She’s a plaything for you to use and discard, a living promise of one final climactic victory before you complete your quest. Smiling to yourself at the thought, you[if (!(isNaga()))] step[else] slither[/if] forward, pulling your [armor] off as you loom over the defeated demoness.

*"So that’s it?"* Lethice manages to groan, even as you push her over. She rolls onto her back, draconic wings spreading out around her like pools of midnight. *"You’re not so different from us after all. Go ahead, take me! Show just how far you’ve fallen!"*

[if ((player.cor < 66))]Scowling at the haughty bitch’s implications[else]Laughing right in the bitch’s face[/if], you swing a [leg] over her and straddle her shoulders, shutting her up with a face-full of [cunt]. Lethice splutters and squirms under you, kicking her legs up in a pitiful show of resistance. Using your [legs], you pin her arms and wings to the flagstone floor while you grab her by the horns, forcing her face up into your crotch. After a few moments, the demoness’s resistance falters, and you feel her full lips start to move. Some demonic instinct to just give in to sex, you think to yourself... that, or Lethice might just have a subby streak under all that bravado!

Either way, you’re treated to a kiss right on your lower lips, spreading them ever-so-slightly apart so that Lethice’s slender tongue can slide inside. You moan,[if ((biggestTitSize() >= 2))] cupping a tit[else] pinching one of your nipples[/if] and arching your back as you feel her long, sinuous muscle slithering inside you like a snake - or a tentacle! Her talents as a shapeshifter become readily apparent as her tongue grows thicker and thicker, yet no less dexterous, spreading your pussy-lips and straining your slit with growing girth.

You croon your approval, telling Lethice what a good little bottom bitch she is as you stroke her huge, curling horns. She shivers and moans into your twat like you’re giving her a handjob - from the hornplay or you putting her in her place, you don’t know. Maybe both! You just keep going, chewing on your lip to bite back little moans and gasps of pleasure. She’s good with her tongue... very, very good; thrusting in and our, wiggling it around your g-spot, flicking the sinfully soft tip around every inch of your vaginal walls.

Letting her continue on her way, you glance up to the remaining demons in the stands, and the horde flopping around the floor more towards the door. They hoot and holler, stroking their cocks or brazenly fingering themselves, urging you to claim your conquest any way you want. Clearly Lethice isn’t too well-loved, it seems - or demons just value voyeurism more than loyalty. Not surprising, but your heart still hammers all the harder for the added encouragement.

Your [hips] rock back and forth, smearing the demon’s chin with musky slime[if (hasCock())] and dragging your [cock] across her face, smearing pre all through her hair[/if]. She keeps wriggling under you, trying to rest herself free of your pin, but you’re relentless in your determination: she’s not moving from this spot until you cum all over her face!

*"Lick harder, bitch!"* you shout, giving in to your dominant side and bucking your hips against Lethice’s demonic tongue.

She does, and you instantly regret your command. The tongue buried inside you suddenly changes in texture, growing rings of concentric, rounded nubs all along its length that rub viciously against your walls with even the slightest motion, and she’s more than happy the thrust deep inside you, pounding away like a proper cock... but with all the flexibility of a tentacle, coiling around itself and exploring every inch of pussy it can get. Under that kind of pressure, you can’t help but moan and gasp, putting a hand on your belly and able to feel her tongue-cock inside yourself. Your flesh bulges obscenely, straining to contain Lethice’s immense cock.

Under that kind of treatment, it doesn’t take long for you to reach your limit. With a shrill cry that echoes thunderously through the throne room, you give voice to your climax. Femcum pours freely down your thighs, drenching Lethice’s face and leaving her gasping for breath! The erstwhile queen’s long since given up struggling, surrendering to her fate as you positively drown her in your [cunt]. Her tongue stays buried to the hilt inside you, letting you bounce and grind on the nubby shaft to your heart’s content.

When the last shivering vestiges of orgasm finally pass, you sigh with satisfaction and stagger[if (isBiped())] to your feet[else] off[/if]. Lethice is lying stunned on the ground, eyes rolled back in her head and face utterly smeared with your orgasmic juices. That’s a good look for you, you decide. Content in your final victory, you swing yourself into her throne[if (isBiped())] and prop your feet up on the Demon Queen’s prostrate back, smearing her face down in your seed[/if].

And now, you’ve got a choice to make...[do fx sexReward("vaginalFluids", "Vaginal")]

<<<SCENE>>>
---
id: "lethice_scenes.boob_play"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:295"
todo: 1
---
So this is the great and powerful Demon Queen, brought low[if (!(0))] by your superior sexual acumen[else] by the might of your [weapon][/if]. She looks almost... normal, in a way. Her default form, such as it is, seems like nothing more than a tall, lanky girl with horns - she doesn’t even sport the huge, drooling cock and tits of most of her slack-jawed minions standing around. Strange, for a shapeshifter... maybe you can force her to fix that before you reap the fruits of your conquest!

You grab the defeated demoness’s shoulders and[if ((player.cor >= 66))] throw her roughly onto her back[else] push her onto her back[/if]. The way she’s dressed, the way she looks so unsettlingly human... Lethice reminds you of an innocent maiden, locking her legs together and lying unresistant before you - like a girl on her wedding night. You lick your lips and tear away the tainted churchwear she’s clad herself in, revealing in full the pert mounds of her small breasts, and the puffy pink nipples at their peaks.

*"Well then, Champion?"* Lethice coos, her dark eyes fixed on you with a mix of apprehension and anticipation. *"I wonder what you-"*

You cut her off, tired of hearing the self-righteous bitch talk. Your hands lock around her teats, pinching and pulling at the vulnerable peaks until their owner’s back arches, voice twisting into a shrill scream of pleasure and pain. The more you savage her perky little tits, though, you start to feel Lethice’s demonic flesh shiver and prickle under your fingers. And then it starts to grow. The Demon Queen’s titflesh starts to expand in your hands, filling out like a pair of balloons. Her nipples swell up too, the once compact little points expanding rapidly across her smooth flesh.

Your eyes go wide, staring at Lethice’s rapidly-growing chest. Your fallen foes gives you a teasing look, fluttering her eyelashes like an innocent maiden - she’s not even taking this seriously! Giving her a fearsome scowl, you rear back and give one of her swelling teats a rough slap. The sound echoes throughout the throne room, a thunderous sound that lays a hush over the crowd of demons. Lethice gasps, but her chest seems to hop up a whole cup size the moment you strike her alabaster flesh.[if (hasCock())] They’re easily big enough to fuck now![/if]

You’re half sure now that Lethice is just trying to entice you, but after all you’ve been through... everything you’ve done to get here... you don’t really care. You’re going to take your just rewards from the queen, whether she likes it or not.

<<<SCENE>>>
---
id: "lethice_scenes.redemption"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.redemption_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:378"
todo: 0
---
Looking down at the[if (0)] battered and beaten demon, once so full of haughty pride and self-assured in her power, fills you with a sense of pity.[else] horny, desperate demon before you fills you with a sense of pity.[/if] She’s defenseless now - the greatest of the demons has fallen at your hand, but to what end? What about all the other countless demons swarming the vast palace, and the world outside. Merely killing Lethice accomplishes precious little. Another will rise in her place, won’t they?

But if you could purify her, stop the corruption taking hold of her as you did with Marae...

Grinning to yourself with the dawning thought, you take a suddenly all the more confident step towards the demonic queen. She looks up to you with a snarl on her lips, spite written clearly across her regal features. *"Do what you will, *Champion*,"* she all but spits, though even you can hear the wavering surety in her voice. You’d almost say she’s afraid, if you didn’t know any better. She knows she’s beaten, and that her life is completely in your hands. It wouldn’t be any effort at all to finish the job, kill her dead where she stands and send her minions running; to speak nothing of the many, many ways a weaker soul than yours would use and abuse her svelte, once-proud body for their own lusts.

Instead, you grab her by the shoulder and drag her up to her feet, forcing her to stand before you. She looks at you incredulously, as if you’re defying every one of her expectations yet again by not claiming your victory on her here and now. You have much, much more important things in mind for the Demon Queen, and tell her as much. She’s your prisoner now.

The demons in the stands hiss and boo, but a shout from you silences them - sends many of them running for their lives, too. If even their all-powerful queen can’t defeat you, what hope do they have?

Taking Lethice by the shoulder, you march the defeated demon out of the grandiose hall and out towards the winding path down the mountain. You’ve got an important meeting with a certain tree-goddess.

<<<SCENE>>>
---
id: "lethice_scenes.redemption_ii"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.redemption_iii_select_name"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:400"
todo: 0
---
**A day of travel later...**

*"You return, my Champion,"* the sweet, ethereal voice of the realm’s mother goddess coos, even as you’re just beaching your boat on Marae’s island. You disembark, taking in a deep breath of the sweet, fresh air. Even now, the island seems fresher, brighter... more pure... than when you last left it. Slowly but surely, you know that the goddess is fighting back the corruption that had nearly claimed her great soul.

Hauling a bound and gagged Lethice behind you, you approach the great tree in the middle of the island. Marae’s humanoid incarnation, half buried in the ancient oak’s bark, turns to greet you with a beneficent smile on her full lips, matronly breasts bobbing freely in the wind. *"My Champion!"* she gasps, eyes widening as you present the erstwhile Demon Queen to your goddess, forcing the succubus to her knees. *"You... you’ve done it! Even I had hesitated to hope..."*

You smile at Marae, saying that human perseverance should never be underestimated. Though your trials were long and hard, taking you far and wide through the corrupted landscape of her world, no force could stop you from saving Mareth so long as you held onto the purity in your heart. The goddess beams, smiling with such joy as you’ve never seen from her before, and reaches out a hand to you. Taking it, you find yourself drawn into a long embrace, with Marae burying her face in your [chest]. A ragged, gasping sound escapes her, all but muffled in your clothing. You’d almost say she’s struggling to hide tears from the demoness, though of joy or sheer relief you cannot say.

Marae recovers in but a moment, composing herself back into the serene deity of motherly grace she always was, and turns her attentions towards Lethice. *"I recognize your hostage. Why have you brought her, Champion? Though long have I wished for a chance to see the wicked queen of demons brought low, why does she yet live?"*

You imagine a great many people can’t wait to see Lethice dead. But, you say, you have another option in mind. Some way to make the Demon Queen do a little good for once in her life; to bring a little hope of her own back to this tainted world. You explain your plan to Marae, such as it is, and implore the goddess to help you. Even as mighty as you’ve become, restoring the soul of a demon is far and away beyond your abilities.

Marae listens, nodding slowly as you lay out your request. When you’ve finished, she falls silent for a moment, thinking over what you’ve said.

*"It might be possible,"* Marae eventually concedes, locking eyes with you. *"But she would not be the same. A soul, once lost, can never be regained... only replaced, and at great cost of power."*

*"Power?"* you query, reaching into your bag. From it, you produce a crystal of lethicite, darkly radiant and glowing pink. *"Like this?"*

Marae shivers, drawing back from the brandished soul-stone. *"Yes... yes. These crystals are mortal souls made manifest, drawn out by the demons through their horrid deprivations. It is awful what they do, but you’re right. A potent enough crystal could be used to wipe clean the corruption in her, implant a new and untainted soul."*

Could Marae do that to other demons? To all of them that you capture and return?

She smiles, *"So long as there is Lethicite, yes. Though I fear there is less than there are demons."*

Still, every demon you redeem is another life saved in your eyes.

Marae nods approvingly at your sentiment and takes the proffered pink crystal. You drag Lethice forward, depositing her at the goddess’s roots and yanking out her gag. The fallen queen spits and curses, struggling against the restraints you’ve secured her in.

*"This will change nothing!"* she sneers, even as several mighty roots grasp her arms and legs, holding her firm. *"My followers will-"*

*"Shh,"* Marae whispers, holding up the pink crystal in her humanoid hands. A soft, green glow spreads up the tree-maiden’s arms, growing in intensity as it reaches towards her hands. In the blink of an eye, Marae’s power has grown to a sun-bright flare, cutting the demon’s utterances off in a wail of divine power. You recoil, shielding your eyes for a moment as the flash washes past you, blasting the air around the island into a shockwave. You’re sure they could feel that all the way on the shore!

When you’ve recovered from the outburst of radiance, you see Lethice has fallen on her side, lying motionless on the sand. Marae looms above her, titanic and regal as ever... yet looking suddenly exhausted, her bare chest heaving with the effort of what she’s done. The crystal she held is nothing more than a cracked piece of glass in the goddess’s green fingers, slowly crumbling to dust and flittering away in the breeze.

*"Is it..."* you start to ask,[if (isBiped())] kneeling[else] leaning[/if] over the fallen demoness. Already, you can see her body changing: her bright pink skin is flushing out, becoming a more human hue, the bone spikes are slowly retreating into her heels, and the black roses interwoven in her now-viridian hair are blooming anew, becoming verdant, brilliant shades of crimson. Slowly but surely, the Demon Queen is beginning to look much less... well, demonic.

*"I’ve done all within my power,"* Marae murmurs, putting a hand over her heart. *"The rest is up to you. And... to her, as well. I am sorry, my Champion. I’m very tired, now."*

The goddess reaches back to the great tree she’s buried in at the hips, and in a shimmer of magic, disappears within herself. Your attentions return to Lethice, in time to see the sprawling cavalcade of demonic horns crumble from her brow, leaving only the curling goat-like ones behind. Her wings, once huge and draconic, a dark imitation of the great wyrms of legend, twist and writhe within themselves. They fold back into themselves, melding back into their owner’s flesh until nothing remains beneath her churchwear’s torn back but a pair of smooth, slender shoulder blades.

You’d barely recognize her now, save the unchanging, statuesque form of her slender body. That, at least, remains unchanged - perhaps this is really how Lethice appeared even before her demonic transformation. With beauty like hers, then, she’d have had no reason to change her appearance.

Warily, you[if (player.weapon.isNothing)] flip a knife out of your pack[else] take your [weapon][/if] and cut her bonds, trusting in the goddess’s power. With a soft, almost girlish moan, Lethice rolls onto her back and cradles her wrists, still reddened from the merciless grip of the rope. After a long moment, her eyes slowly open, groggily blinking away what seems like a hundred years of sleep. The once-golden irises, split like a drake’s, are now a soft, alluring golden brown, utterly human in shape and radiant with intelligence, compassion, and warmth. Traits so rare in Mareth that your breath catches in your throat a moment as you take in the change.

*"Who..."* she moans, struggling unsteadily to a sitting position beside you. You’re about to answer her, to give your name again, when she utterly surprises you: *"Who am I?"*

The question takes you aback; leaves you struggling for an answer. Though she may once have been Lethice, the nefarious Demon Queen, now she’s... what? Who? Marae said this was not her original soul, but a new one altogether. The incredible shock of her transformation must have muted her memories. You don’t doubt that they’re still there, somewhere, but for now, she is free to forge a new path.

A second chance, perhaps.

What do you tell her?

<<<SCENE>>>
---
id: "lethice_scenes.redemption_iii_select_name"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.redemption_iii_go_name"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:466"
todo: 5
---
What name do you give the new woman you and Marae have made?

<<<SCENE>>>
---
id: "lethice_scenes.redemption_iii_go_name"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:480"
todo: 5
---
[if ((todo("mainView.nameBox.text") == ""))]**You must select a name.**[do goto lethice_scenes.redemption_iii][else][do flag LETHICE_NAME = todo("mainView.nameBox.text")][do goto lethice_scenes.redemption_iii][/if]

<<<SCENE>>>
---
id: "lethice_scenes.redemption_iii"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.redemption_iv"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:495"
todo: 0
---
[if ((flag.LETHICE_NAME == "Lethice"))]You decide to tell her the truth - to give her back the name she bore as the Demon Queen. Trying to hide who and what she was from her - and from the world - will do you no good. The rest of the demons, and those who fight against them, deserve to see that there is hope. That even the Demon Queen could be made whole again.

At least, that’s what you hope. So you tell her that, slowly and in great detail explaining to the confused-looking girl that she is Lethice, the ruler of the demons who even now plague the realm of Mareth. Though she and her minions have committed atrocities beyond imagining, brought ruin to the world, you showed her mercy. You’re giving her a second chance.

Even before you finish your explanation, the poor thing bursts into tears, clutching at you and insisting she has no idea - that she’s so, so sorry for what she’s done, but that she remembers nothing. That, you think, might just be for the best.[else]You decide it’s better not to tell the erstwhile Demon Queen who she was, and what she’s done. If she doesn’t remember anything, then... well, you did intend to give her a second chance, didn’t you? Reminding her of what her horde has done to the world can only lead to misery, and her drawing the ire of those she’s hurt.

So you give her the name of [$ flag.LETHICE_NAME], and tell her that she’s a creation of the goddess Marae, a redeemed soul made manifest. She stares at you with wide eyes as you half-explain and half-lie about her origins, who she is now and what world she’s been born into. The very mention of demons, creatures running wild across the tainted realm, sends shivers through her, and recounting their deeds to destroy her *"mother"* and the pure beings of Mareth brings tears to her eyes.[/if]

<<<SCENE>>>
---
id: "lethice_scenes.redemption_iv"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:516"
todo: 0
---
You spend some time there on the beach, comforting [$ flag.LETHICE_NAME]. Eventually, as the hazy sky begins to darken, you take her hand and board your small boat, pushing off towards land. A new day will soon dawn on Mareth, and with it, you introduce a new hope: a way to fight back against the demons.

It soon comes to light just why [$ flag.LETHICE_NAME]’s rebirth was so costly, so tiring, to your patron goddess. Not a week after your victory at the mountain fortress, you and your new companion are ambushed by demons - assassins, bent on exacting vengeance for their queen’s humiliation. Instead, they end up on their knees before you, beaten as all who stood before you always are. This time it’s different, though. This time, rather than the choice of carnal punishment or death, you find yourself given a third option.

The demons carried a few shards of Lethicite, which [$ flag.LETHICE_NAME] quickly finds, drawn to the power of it like a moth to flame. Before you have time to realize what she intends, [$ flag.LETHICE_NAME] grabs the brilliant pink stones and raises one of them aloft. Her arms and hands begin to glow, radiating that same awesome viridian power that Marae had shown you before, and in a flash of light one of the demons crumples to the ground, orgasming and writhing as the seething corruption in his veins is torn from his body in one last demonic ejaculation. The pool of cum he leaves catches flame, burning away to smoke and cinders a moment later. Corruption eradicated, utterly and completely.

She repeats the process for each of the defeated maledictors. One by one, their taint is burned away, leaving confused, virgin souls in their wake. Pure souls, in bodies burned incandescent by holy flame.

When she’s finished, [$ flag.LETHICE_NAME] collapses to her knees, gasping, chest heaving against her comfortable clothes - she has long since abandoned the twisted habit of her demonic reign. You put a hand on her shoulder, expecting her to be almost ready to collapse as Marae was... but instead, she turns to you with a huge smile. [$ flag.LETHICE_NAME] throws her arms around you, laughing like a giddy child.

*"I did it!"* she cries, even as the other erstwhile demons slowly stagger around, gaping at the pair of you or looking shame-faced about their nudity. *"**We** did it!"*

She certainly did. With power like that... as long as you have lethicite, you can take the fight to the demons. Push them back, purify them one by one.

Somehow, you get the impression Marae’s smiling back on her island at the sheer irony of it all. The woman that was once this world’s greatest threat might just be the one to help you save it.

You’ve got a long, hard crusade ahead of you, though. But now, at least, you’re not going it alone.

**THE END**[do flag GAME_END = 1][do fx createStatusEffect("LethiceRedemed", 0, 0, 0, 0)][do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.join_her"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.join_her_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:548"
todo: 0
---
Stepping towards the infamous Demon Queen, you[if (player.weapon.isNothing)] raise your empty hands[else] set aside your [weapon][/if] and smile. Lethice cocks a bemused brow, crossing her legs and tracing her slender fingers around the rim of her Lethicite-filled goblet. None of her remaining minions move to stop you, allowing you to approach their queen, right to the foot of her throne.

*"Well, well,"* Lethice purrs, mighty wings twitching expectantly behind her. *"What’s going through your mind, I wonder. Shouldn’t you be raising your hackles and telling me how you’re going to topple me off my throne and put an end to my reign of lust about now?"*

No, no. You have a very different speech in mind right about now. You sweep an arm back towards the defeated bodies of the Demon Queen’s most elite servants, her own personal guard and the very king of the minotaurs. Both[if (((flag.DRIDERINCUBUS_KILLED == 0) || (flag.MINOTAURKING_KILLED == 0)))] humiliated[else] slain[/if] by your hand back to back. Compared to you, they were nothing. Pathetic, really. Are they the best the mighty demons have to offer?

Your words seem to take the Demon Queen aback, actually leaving the haughty slut speechless for a moment. Keeping the momentum, you say that she clearly needs replacements for those useless weaklings. A mighty, beautiful queen like Lethice *deserves* someone who can properly defend her. Someone whose power is rival only to her own.

Slowly, a smile spreads across the demon’s face. *"Someone like you?"* she smirks, flicking a small crystal into her mouth. The resounding crunch of a soul being devoured echoes through the grand chamber, to the delight of the demonic courtiers in the stands. *"Perhaps I underestimated you, ‘Champion.’ You’ve certainly proved yourself most capable. And *most* arousing."*

Lethice stands, high heels clicking on the stone floor and wings unfurling behind her. You notice with keen appreciation the way her dark churchware clings to every lush mound and shapely curve. She even has a regal walk, one leg sensuously slipping in front of the other until she’s within arm’s reach; then closer still, tracing a pale finger around your chin.

*"So. You’ve resisted my poor imps and demons at every turn.[if (((flag.DRIDERINCUBUS_KILLED == 1) || (flag.MINOTAURKING_KILLED == 1)))] Carved a bloody swathe[else] Fucked your way[/if] through my keep. And all this to... what? Become my new bodyguard?"*

*"Something like that,"* you answer, grabbing the demoness by the hips and yanking her close, tight against your chest so that you can feel her pert breasts hot against your [armor]. She gasps with surprise, but the moment of weakness is just that: momentary. In the blink of an eyes, she’s right back to unflappable, regal dominatrix. One of her legs hikes up around your hip, pressing her crotch against yours, and her hands reach up to cup your cheeks.

*"My, my,"* Lethice smirks, *"You continue to surprise... and delight. I see every one of the stories I’d heard about this so-called Champion seems to be true."*

Every one of them and more, you assure her, running your hands down her back. You grab a handful of demonic ass, squeezing until she moans.

*"Let’s not get ahead of ourselves,"* she chuckles, brushing your hand off. *"Even you can’t just waltz in here and simply... demand my power. No, there will be tests. I must assure your loyalty, my new Champion, and there’s so much I simply can’t wait to extract from that precious body of yours. Your soul, for starters."*

She smiles and steps back from you, slipping like a spirit out of your arms and back towards her throne. As she does, her fingers play across her tarnished garb and in the blink of an eye, pulls it away in tatters to reveal a pristine body. She’s ghostly pale, with long hair spilling down around her slender shoulders and small, high breasts. A pink, silken slit sits proudly between her legs, so small and pretty that you’d easily mistake it for a princess’s - not the gaping, lustful orifice you might have expected. Even her wings and horns seem somehow less threatening now, almost cute.

She walks backwards to her throne, swinging into it with peerless grace and legs spread wide open like the lewdest of wantons. *"Some queens might make their new vassals kneel before her, but as you might imagine, my court has a different take on things."*

As if to punctuate her point, Lethice runs a single slender digit around the pink left lip of her pussy, spreading her slit open for your inspection. A little gasp of pleasure escapes her full lips as her finger slides inside, completely enveloped by rosy walls that hug it perfectly. It pops out a moment later, polished to a shine that the queen is all too eager to lick clean with a moan of relish.

*"Come now, Champion,"* she purrs, bringing that same finger back down to caress the hooded rosebud over her petite slit. *"Show your loyalty to your new monarch to the whole court. Cement in all our minds your utter and complete dedication to corruption."*

It’s an easy choice. One that will pay out a thousand times over, earning you every pleasure of the flesh you’ve become so utterly addicted to since your first arrived in this tainted world. What do you need a soul for anyway, if that’s what’s holding you back. Trading it away is a small price for the power and pleasure that Lethice’s court commands with such mastery. The knowledge you’ll soon be just like these creatures fills you with a mix of dread and excitement, wondering just what it must feel like to be a creature whose entire existence is nothing but sex, and the search for more and more extreme and hedonistic expressions of it.

You approach the throne and slink down to your knees, placing your hands firmly on the Demon Queen’s creamy thighs. She smiles regally, hungrily, down upon you while you explore the gulf between her legs, moving ever closer to her alluring hole. Eventually, your lips close with hers, gently teasing your way until you taste the first sweet droplets of corrupted, feminine excitement.

An explosion of sensation erupts through your [tongue], spreading as a tingling warmth all through your mouth, throat, and beyond. You’ve barely gotten your tongue out of your mouth before the alien feeling has spread through your entire body, infusing you with renewed lust above and beyond anything you’ve felt for the statuesque demoness. Like a [if (gender() != 2)]man[else]woman[/if] starving, you dig in with desperate abandon, munching that demonic rug with everything you have.

*"Mmm, intent on making a sterling first impression, aren’t you?"* Lethice murmurs, wrapping her thighs around your [face]. Turning her gaze upwards to the demons in the stands, she shouts, *"Do you see, my dears? Another would-be Champion reduced to nothing more than a fuck-hungry animal like us, even without the help of the factory. Our plans are quite on track! Humans, beast-morphs, even the so-called gods of this realm all end just as this one has: on their knees, worshipping my twat like the perverse altar of our wonderful Demon Realm."*

You feel Lethice’s satin-soft hand on your [hair], caressing you. *"More importantly, though, I’ve gained a very, very promising new stalwart. Someone who might just be strong enough to help us finish off our conquest. Oh, I have so many questions before you forget yourself to pleasure. Like where your friends and companions are, and the location of the last cities I’ve heard so many rumors of. You’ll tell me these things, won’t you?"*

Of course you will. Even if there were an ounce of resistance left in you, any fleeting desire to save your soul and hold to your duty, some small part of your mind realizes that the Demon Queen’s very sex has ensorcelled you, sinking talons of magic deep into your spirit. You’re hers, utterly and completely, body and mind and soul.

You wouldn’t have it any other way.

<<<SCENE>>>
---
id: "lethice_scenes.join_her_ii"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:608"
todo: 0
---
**Time passes in Mareth...**

You spare little thought to the passage of time. Weeks, months, perhaps years have gone by in your carnal service to Queen Lethice. Each day blends into the next, swamped in pleasures of the flesh known only to the race of shapeshifters and boundless hedonists you’ve joined with. In more ways than one.

The legend of the *"Demon’s Champion"* spread through Mareth like wildfire soon after your falling in with the demonic host. With Lethice’s power, and the near-limitless capabilities of her demons, at your back, there seemed nothing you could not do. Your trek across the Demon Realm had seen you come across all manner of folk and places secluded and safe from the steady reach of your patron’s corruption.

No more.

Though your memories from before your triumphant ascent are nothing more than a vague haze, your alluring consort assures you that before she milked your soul from your body in an orgiastic affair like none the realm had ever seen before, she had extracted oh so much information from your willing mind. Everywhere you had visited, everyone you had ever spoken to in your adventures... all were carefully recorded by Queen Lethice before your soul was quite literally fucked from your once-mortal flesh, and you were made perfect and powerful beyond your wildest dreams.

And now... now the Demon’s Champion stands victorious on the ramparts of the last free city in your realm, looking over the carnal chaos you’ve let loose. The streets of Tel’Adre are overrun with demons of every shape and form, fucking like mad as the screaming, struggling defenders drown in a sea of corrupted cum and milk and every other sexual fluid they could imagine.

The sight of such a magnificent, victorious orgy sends shivers of delight through you almost as sexual as the wet, tight hug of your consort’s sex around your[if (hasCock())] [cock][else] newwgrown cock. Just another side benefit of demonhood: molding your body on the fly to suit whatever takes your fancy moment to moment.[/if] The thrill of victory simply and utterly overwhelmed your queen when she arrived to survey the scene of your victory, and you soon found yourself with Lethice bent over the sandy stone walls, breasts bared to the growing crowd of demons in the streets as you plow her from behind, hips pistoning hard against her lush, soft rump.

Something clicks inside you as you unleash yet another potent load into the queen’s womb. Already, her stomach grows with the freshest clutch of soulless, pleasure-hungry imps inside her. Realization dawns to the beat of Lethice’s pussy clenching around your tainted member and accepting your virile seed once more.

You’re right where you belong. For the first time, maybe ever, you are completely and utterly sure in the realization that you are exactly where you were always meant to be. Every moment in your life, every battle and every victory that led you to Queen Lethice’s throne, to surrendering your soul to the vacuous, mind-breaking pleasure only a true demon could command - all of it has led you here, right now, leading the last and greatest victory of the demonic horde.

And thus ends purity in Mareth, crushed under your heel and stamped out in a tidal wave of cum.

*"Ah, my Champion,"* Lethice coos, propping herself up on her hands and gazing out over the ruined city. *"This was a hard-fought victory for you. I could not be more proud."*

She smiles over her shoulder, slowly turning so that your prick slides out of her in a tidal-wave of pent-up semen. Spunk stains her alabaster thighs, drooling down in thick, creamy rivulets as she slips into your arms and plants a kiss on your lips.

*"Your work is done, if you so choose,"* she smiles. Behind her, your eyes are drawn to a four-dicked demonic minotaur stampeding out of the city guardhouse, several morphic soldiers mounded on his shafts. Cum sprays from them and him, and the screams of pleasure echo through the streets, completely drowning out all other sound for a moment. When he’s turned a corner and left, leaving a sea of spooge in his wake, Lethice chuckles. *"But I know you, now, my dear Champion. I know you’ll never be satisfied with victory. No, no, even now your spirit yearns for adventure and conflict more than it yearns for even my bed. Isn’t that right?"*

Perhaps, you have to admit. Though passion swells in your heart now, you wonder what you’ll do in the future. You’d thought you could be sated by endless days spent entwined with your queen and her endless harem, indulging in your fantasies day in and day out.

But some part of you, however small, will always be the Champion. A warrior, destined to fight. You just happen to fight for the demons now.

*"I know,"* Lethice chuckles, wrapping her arms around your waist, smearing your mixed cum between your bodies. *"That’s why I have one more job for you."*

Donning a wicked smirk, Lethice whispers *"We’ve finally got enough souls to open another portal. A way out of this cursed, trapped realm. And an all but infinite supply of new sluts to milk for their souls. Imagine: power beyond everything we already have, scattered on many worlds ripe for the taking. And you... my Champion... are so very, very good at taking what you want."*

You nod. *"Where to first, then?"*

Lethice just smiles, brushes past you to look out over the ramparts and into the Marethian wasteland.

*"A realm of traitorous souls. A little village that dared to send a wolf instead of a lamb. I think it’s time we thanked Ingnam."*

**THE END**[do flag GAME_END = 2][do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.woofwoof"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.woofwoof_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:697"
todo: 1
---
**Time passes...**

*"Heel, Champ!"*

You look up with a start, blinking away the haze of lust that has fallen over you. Your [hips] are still pistoning like a jackhammer, but you wrest your attentions up to the glorious throne high above you where Mistress reclines, casually consuming the glowing soul-crystals that bear her name. The black-skinned dragoness beneath you moans and shudders, cum gushing from her corrupted cock and splattering onto the floor. Her whole body convulses in mindless pleasure, making a mess of your mistress’s throne dais.

*"Tsk! Now look what you’ve done, Champ,"* Mistress chides, tracing one of her lush fingers across the rim of her goblet. Slowly, sensuously, she drops her hand down to the side of her throne and coils her slender digits around a leather strap hooked there. Mistress coils her hand around it and gives the strap a harsh pull, yanking you by the neck off of the prostrate woman. Cum sprays from your[if ((todo("player.dogCocks()") == 0))] newly-grown doggy cock[else] thick, throbbing dog-member[/if] as your swollen knot is yanked from the dragon-girl’s hole. You tumble across the floor with a pathetic whine, drooling spunk from your twitching member. Your beloved Mistress gives you a disapproving scowl as you recover.

*"When I tell you to heel, you heel,"* Mistress says, tugging on your leash. She sighs, *"I suppose I can’t blame you for wanting to go back into the training pits. I’m sure Syrena can... correct that behavior."*

You shudder at the unbidden memory, of the shark-like demon *"bitch breaker’s"* ministrations. You’ve never felt pleasure like that before... of course, you can’t exactly remember *"before"* much anymore. Just your name: Champ. And of course, who your mistress is. That’s the most important thing in world. You know who your mistress is, that obeying her gives you more pleasure that pumping your tainted seed into a thousand whorish cunnies. You whimper under your owner’s withering gaze, as apologetic as you can be without words. She tuts at you before turning her attention to the thoroughly creampied dragoness who was, mere moments ago, ready to accept your... tenth load? Twelfth? You lost count an hour ago, mindlessly pumping away at her twat as hard and fast as you could, just imagining it was your mistress’s hole you had to pleasure.

The dragoness is almost totally still, on all fours with her ass in the air, drooling her cum and yours into a growing pool on the floor between her dark, scaly legs. Her reptilian cock dangles down, still spasming with the aftershocks. Mistress leans back in her throne, eyeing the dragoness. *"As for you, captain... I think my precious little Champ here has given you an adequate reprimand for your failings. I put quite a lot of effort into you and my other new guards, and after all of that, you let some wet-eared outlander barely old enough to know a man’s touch almost make it to my palace. Again."*

Your mistress snaps her fingers, and the huge doors to the throne room slide open. Another pair of armored dragon-morphed women stride in, dragging a human girl between them. She’s beaten, once comfortable clothes all but shredded, letting a pair of palmable breasts bounce with every step her captors take. Dirty blonde hair fringes her face, hiding her features until the two guards throw their charge down, mashing her face into cum-puddle you left behind. She moans, gasping for breath as tainted seed clings hotly to her fair, uncorrupted cheeks. The guards grab their chastised captain and drag her off, retreating to the edge of the throne room beneath the stands, now devoid of demons. Mistress isn’t holding court right now: this is her private time. Otherwise, you’d be full of demon cock with your own buried in tainted loins every second you weren’t busy tending to Mistress’s many, fiery needs.

*"So, this is the next so-called ‘Champion,’ hmm?"* Mistress murmurs, tugging on your leash.

Obedient dog that you are, you bound up to your lovely owner, taking your rightful place wiggling and dripping cum at her feet. She reaches down, caressing your [hair]. You pant happily, nuzzling against her leg, waiting for your next command. But for now, Mistress’s attention is elsewhere: on the girl. The Champion.

A silent, salient moment passes before the Champion looks up, gritting her teeth, staring up at you and your Mistress with burning blue eyes alive with hatred unlike anything you’ve ever seen. She grits her teeth, wiping the fluids from her face and flicking them to the ground.

Mistress laughs. A noble, lyrical laugh, like one a queen might make at a gala. She deposits a crystal onto her tongue and crunches it, sending the cracking sound of a soul being devoured throughout the barren chamber.

*"Another Champion of Ingnam. My, my, how long has it been?"* Mistress smirks, still rubbing you lovingly. *"Are your village elders doing well - are they enjoying their immortality?"*

The girl blinks, the rage on her face replaced by confusion. *"W-what are you talking about, demon?"* she murmurs, looking up for the first time. You glance down at her from your place at Mistress’s side, really looking at this... this *"Champion"* for the first time. You feel a vague sense of recognition when you look at her, even as dirty and cum-slathered as she is, though you can’t place her. You squint, but trying to think more about it just makes your head hurt, and so you instead look down at those perky tits of hers, letting yourself get hard again at the thought of grabbing onto them and fucking her as your next bitch.

*"You’re lucky,"* Mistress smirks, standing. *"[if (status.DungeonShutDown)]Your predecessor destroyed our welcoming facility. Otherwise I’m sure a certain imp would have revealed the truth to you long ago, before joining you with our breeding machines."*[else]How did you escape from the factory, I wonder? And so clean and pure, too... you’re belly’s not yet swollen with imps, and your breasts are so small. Did you slip through[if ((flag.ZETAZ_DEFEATED_AND_KILLED == 0))] Zetaz[else] the new Warden[/if]}’s fingers, I wonder? Tsk, more punishments to deal out, I suppose. Isn’t that right, [if (gender() != 2)]boy[else]girl[/if]?"</i>[/if]

<<<SCENE>>>
---
id: "lethice_scenes.woofwoof_ii"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:745"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]You bark excitedly, ready to be your loving, forgiving mistress’s means of meeting out punishment. The Champion’s eyes turn to you, and her jaw drops like an anchor.

*"No... [name]? [name] is that you?"* she gasps, staring wide-eyed. *"Oh, gods, no..."*

You cock your head aside, confused. That’s not your name. You’re Champ. You’re Mistress’s favorite puppy-[if (gender() != 2)]stud[else]slut[/if].

*"Aw, don’t confuse the poor thing,"* Mistress chides, patting your head. *"This is Champ. Champ, say hello."*

You bark, rising up on all fours and wagging your tail a hundred miles a minute. Your throbbing, wet canid cock swings between your legs, restrained only by Mistress’s firm hold on your leash. You can practically smell the virgin womanhood before you, begging to be deflowered and bred.

*"My dear,"* Mistress smiles, coiling her hand around your leash. *"You’ve been duped. You’re nothing but another sacrificial lamb. Or a sacrificial dog, like Champ here."*

Sacrificial? You don’t really know what Mistress means, but you guess that doesn’t matter. Mistress is so much smarter than you after all. Whatever she wants you to be, that’s what you are!

The Champion girl stares at you with wide eyes, ignoring Mistress’s words. You can smell the fear on her now, intermixing with the scent that truly has your heart hammering: the scent of a bitch ready to be bred. *"[name], listen to me,"* she mewls. *"I don’t know what they’ve done to you, but you have to snap out of it. Please! Don’t... don’t you recognize me?"*

Your nose twitches as you stare down the strange woman. Why would you recognize her - and why does your head hurt? You give yourself a vigorous shake before glancing up at Mistress. She’s smiling down at you, her rosy lips looking so lush and loving that you’d give anything just to touch them. The thought of ramming yourself between them, shooting your seed into Mistress’s beautiful mouth tonight, when she’s had done with this random human, makes you shiver in anticipation.

*"[name], come on!"* the girl cries. *"You can fight this! You’re still... still human on this inside, I know it!"*

Why is she still talking to you!? Your head is starting to hurt with all her blabbering. You’re not a human, you’re a dog! A good, obedient dog. Mistress’s favorite dog.

Mistress gives your leash a gentle tug, drawing your attention back. *"Poor thing. My precious Champ’s starting to get confused. I think we need to shut this pretty little bitch up, don’t we [if (gender() != 2)]boy[else]girl[/if]? Or better yet, make her scream."*

You bark, feeling yourself harden at your Mistress’s words. Making bitches scream is what she and her friends made you for. There’s nobody in the world better at it than you, and everyone in Mistress’s palace knows it now.

*"Have fun, Champ. I’ll be watching,"* Mistress purrs, dropping your leash.

You’re on the bitch in a heartbeat, leaping forward and slamming your full weight into her. The so-called Champion screams, her limbs flailing weakly as you send her toppling into the pool of seed you’d left on the stones. What little is left of the girl’s clothes are easily rent apart by your bestial claws, leaving her breasts easy targets for your hungry mouth while you tear apart of her skirt and panties, leaving her virginal hole defenseless.

*"Go get her, Champ,"* Mistress coos behind you, munching on her snacks while you defile her prisoner.

Your lips lock around a pink teat, sucking hard; fingers scour her flesh, pulling the girl’s pert cheeks apart to expose a rosy hole so tight you can barely get a finger in before she squeals. *"[name], get off! Get off!"* she yelps, but her body practically begs you to keep going: her teat stiffens between your teeth, and her pussy slathers your furred digit with juices: she’s desperate to get ready for you, to welcome your alpha’s member inside and soak up your seed. Your legs spread hers out, hiking her knees around her shoulders as you align your veiny, throbbing canid member with her breed-hungry hole.

The girl’s struggling stops the moment your ram your hips in, spreading her slick, hot walls wide open around a pillar of dominant meat big enough to make even Mistress’s pet dragons mewl. The Champion’s gut bulges between your bodies and her womb spreads open around your pointed crown, taking you like any of Mistress’s other breeding cows. You just know this one will make a perfect new toy!

*"[name]..."* she gasps, voice ragged and husky, barely able to form the alien, unfamiliar word. *"Please..."*

Please fuck her harder? Please fill her womb with virile seed until she’s bloated with your pups? You grin ear to floppy ear and piston your hips, hammering into the juicy honeypot between the would-be champion’s legs with renewed vigor. Her voice breaks, no longer able to form words - she descends into incoherent cries and moans, squirming helplessly beneath you.

*"Good [if (gender() != 2)]boy[else]girl[/if], Champ,"* your Mistress murmurs, and as you give a glance over your shoulder, you’re deeply, deeply pleased to see that one of her hands has slipped beneath her priestly garb to pleasure herself. She approves!

Seeing your beloved Mistress enjoying your vigorous domination of her prisoner drives you to finish for her. Your swollen canid knot presses hard against the girl’s cunny, stretching her open around the bulbous bitch-breaker. As strong as you are now, it doesn’t take long before you do break her, forcing her slutty sex to open wide and accept your masculine rod in its entirely. Her body convulses, orgasming in ways you imagine she’s never done before. Then she goes limp, her body surrendering to you utterly and completely. Sweet-smelling feminine slime drools down her thighs and ass, pooling on the floor between your legs. The second your knot submerges into the sultry-wet embrace of her quivering sex, locking the two of you together in primal sexual bliss. There’s nothing left but animal lust, the bestial drive to breed the pathetic, broken vixen.

You cum like a fire hose, loosing yourself inside her. No matter how many times you cum in a day, Mistress’s magics have made sure you’re always so swollen with seed that you leave your bitches’ bellies bloated, drooling sticky whiteness from their twats. And that’s just what you leave this hapless whore doing, spraying your own corrupted seed into her virginal womb until you can feel the rising tide of you cum sloshing against your buried knot. Panting like the dog you are, you flop down overtop the broken *"champion,"* pinning her to the ground and bottling your seed inside her, making sure it takes.

*"That’s what I like to see, Champ,"* your mistress smiles, standing. You feel the leash around your neck tighten, gently encouraging you to get off of the ravaged woman. It takes a few minutes for your knot to deflate enough to let you slip out, letting loose a deluge of spunk that splatters down her rounded ass and onto the flagstone. You trot happily back to Mistress’s side, wagging your tail as your well-used doggy-dong starts to soften back into its sheath. *"Good [if (gender() != 2)]boy[else]girl[/if]. Very good... so good, in fact, I think I’ll keep this would-be heroine. Perhaps I’ll give her to your trainer first. All you poor Ingnam sluts should stick together after all... perhaps I’ll breed myself a whole little village of humans. Well, of *dogs*, more like."*

Mistress smiles and strokes your hair, watching as her draconic guardswomen return and cart your bred bitch away for her first training session, still leaking cum as she goes.

*"As for you,"* Mistress adds, tugging your leash as she reclines back in her throne, *"I expect you to make me cum even harder. Right now."*

You bark eagerly and lunge up into her lap, burying your face between your loving Mistress’s thighs as the doors slam closed behind you, sealing the Champion of Ingnam’s fate...[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "lethice_scenes.the_choice_dun_dun_dun"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "lethice_scenes.kill_her"}, {"label": "Leave Her", "goto": "lethice_scenes.leave_her"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:812"
todo: 0
---


<<<SCENE>>>
---
id: "lethice_scenes.kill_her"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Go Home", "goto": "lethice_scenes.go_home"}, {"label": "ClaimFort", "goto": "lethice_scenes.claim_fortress"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:822"
todo: 0
---
[do flag LETHICE_KILLED = 1]Lethice probably deserves the worst sorts of torture imaginable, but you don’t have time to dawdle. You snap her neck and drop her twitching body to the ground. The assembled demons scatter at the sight, fearful they’ll fall next - and rightly so. So long as they remain, there’s always the chance another will take her place.[if (perk.Purifier)][do fx purifyDemonBonus()][/if]

Now that you’re alone in an empty citadel, the world’s is seemingly your oyster. Doubtless the demons had experiments into interdimensional travel. You could search the place for a way home, or claim it as your own. For all this land’s harshness, it is a place of magic and love too. Surely staying here would not be too great a burden?

<<<SCENE>>>
---
id: "lethice_scenes.leave_her"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Go Home", "goto": "lethice_scenes.go_home"}, {"label": "ClaimFort", "goto": "lethice_scenes.claim_fortress"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:834"
todo: 0
---
[do flag LETHICE_LEFT_ALIVE = 1]*"Begone."* You kick her in the ribs hard enough to roll her down the stairs. Looking over the assembled host, you repeat the command as a shout. *"Leave this place and never return. You deserve no power over this land or its peoples. Dare to resist me, and I will shatter your power as easily as your former queen’s."*

Lethice attempts to crawl away, but her battle-wearied limbs barely support a slow crawl. How fortunate for her that a daring shark-demon scoops her up and carries her away. Somehow, you don’t think she’ll be commanding anyone ever again, not if the look in that shark’s eyes are anything to go by.

Now that you’re alone in an empty citadel, the world’s is seemingly your oyster. Doubtless the demons had experiments into interdimensional travel. You could search the place for a way home, or claim it as your own. For all this land’s harshness, it is a place of magic and love too. Surely staying here would not be too great a burden?

<<<SCENE>>>
---
id: "lethice_scenes.post_the_choice"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Go Home", "goto": "lethice_scenes.go_home"}, {"label": "ClaimFort", "goto": "lethice_scenes.claim_fortress"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:846"
todo: 0
---
Now that you’re alone in an empty citadel, the world’s is seemingly your oyster. Doubtless the demons had experiments into interdimensional travel. You could search the place for a way home, or claim it as your own. For all this land’s harshness, it is a place of magic and love too. Surely staying here would not be too great a burden?

<<<SCENE>>>
---
id: "lethice_scenes.go_home"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "lethice_scenes.go_home_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:855"
todo: 0
---
This place is huge. You had no idea there were so many wings with so many different occupants. More than a few demons missed their chance to escape in the initial confusion and slither out of your way at the sight of you, leaving their possessions and experiments unguarded. Priceless artifacts, forgotten slaves, and endless walls of advanced machinery. It’s all yours for the taking, and yet none of it is what you came here to seek.

Hours pass while you fruitlessly search. Who knew demons would keep so much junk. It isn’t until you find the Research and Development wing that you catch a break. One of Lethice’s scientists spent decades trying to crack the mystery of how to open a stable portal between Mareth and another plane - any plane, by the looks of it. The demons considered themselves trapped here, evidence backed up by tomes you found in your search of their library.

They weren’t always demons. They were a large party of interdimensional explorers whose expedition became mired in Mareth. Dark, demonic arts weren’t even considered at first, but after endless years of isolation, even the most pure-hearted of wizards were willing to risk burning out their own souls.

You’d almost feel bad for them if they weren’t responsible for so much pain and death, but you’ve more to worry about than your foes’ origins. Arcane diagrams and portal construction techniques are everywhere. Sorting them out is going to take weeks.

Sighing, you grab a book and sit down to study it. Maybe they figured it out before you drove them out?

<<<SCENE>>>
---
id: "lethice_scenes.go_home_ii"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Vengeance", "goto": "lethice_scenes.go_home_veng"}, {"label": "Justice", "goto": "lethice_scenes.go_home_justice"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:867"
todo: 2
---
**Weeks later...**
They had it. The damned bastards had it. Syrena, the head researcher had figured out how to open a stable portal months ago, but for whatever reason, she kept it from Lethice. There’s a shortage of evidence about what she was actually scheming, but you’d guess she was planning to take a cadre of loyal demons to an untainted plane and set herself up as a queen.

No room for loyalty among demons, you suppose. Still, with the information in these books, you can go home. Taking them back to your camp, you work the rituals on the portal to Ingnam[if ((todo("camp.followersCount()") > 0))], assisted by your follower[if ((todo("camp.followersCount()") > 1))]s[/if][/if], and before you know it, the portal’s hazy mists resolve into a perfectly circular opening, one that leads to a familiar cave.

Will you seek vengeance or justice or with your return?

<<<SCENE>>>
---
id: "lethice_scenes.go_home_veng"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:879"
todo: 0
---
**Later...
**Tales of the Champion’s return are rarely told, not in the open anyway. [if (gender() != 2)]He[else]She[/if] blew into town with all the subtlety of a cyclone, laying waste to the village’s elders and all who dared defend them. Every villager remembers that night, the night that their leadership was put to the torch - literally. Each of them was left to die inside his own burning men, bathed in the scorching heat until naught remained but ashes and memories.

After that night, there wasn’t a rebellious soul left alive to oppose to the Champion’s rule. [if (gender() != 2)]He[else]She[/if] became the defacto [if (gender() != 2)]King[else]Queen[/if] of the village, the breaker of the old ways and forger of the new.[if ((player.cor <= 33))] Despite the fear and terror of [if (gender() != 2)]his[else]her[/if] arrival, [if (gender() != 2)]he[else]she[/if] proved a fair and wise monarch. The village soon became a town, and that town a city. Prosperity came to those who lived in the valley, guided by the strength of its unshakable ruler.[else][if ((player.cor <= 66))] Despite the fear and terror of [if (gender() != 2)]his[else]her[/if] arrival, [if (gender() != 2)]he[else]she[/if] proved a competent, if harsh monarch. The village’s prosperity was marred only by its limited liberties. Still, it was soon a town, and later a city. Most folk were willing to sacrifice their freedoms for the safety [if (gender() != 2)]he[else]she[/if] provided.[else] Despite the fear and terror of [if (gender() != 2)]his[else]her[/if] arrival, [if (gender() != 2)]he[else]she[/if] proved a capable monarch in spite of [if (gender() != 2)]his[else]her[/if] rapacious tastes. The villagers dared not protest when their once-Champion treated their sons and daughters as little more than slaves. They feared to question where the fruits [if (gender() != 2)]he[else]she[/if] provided came from, and why they felt so strange after eating them. Of course, these concerns did not stop them from breeding. Soon, nothing could. As the population of the valley swelled, the Champion amassed an army, one large enough to rival the nearby countries that had ignored it for so long.[/if][/if][do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.go_home_justice"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:892"
todo: 0
---
**Later...**
Tales of the Champions arrival spread far and wide. None expected [if (gender() != 2)]his[else]her[/if] return, and yet [if (gender() != 2)]he[else]she[/if] arrived all the same, weapon in hand before the council chambers, demanding the corrupt old men who once lead to face justice for their betrayal. At [if (gender() != 2)]his[else]her[/if] feet were strange creatures, beings the Champion faced and defeated, brought to Ingnam’s world to testify to just how rotten the village’s core had become. Once they said their piece, [if (gender() != 2)]he[else]she[/if][if ((player.cor >= 50))] put an end to their rank existence right there.[else] sent them through a glowing portal of [if (gender() != 2)]his[else]her[/if] own creation, never to be seen again.[/if]

Elder Nomur protested hardest, but his treachery had been laid bare. Not even the most silver-tongued liar could stand against the living proof that the Champion offered.[if ((player.cor < 50))] In [if (gender() != 2)]his[else]her[/if] wisdom, [if (gender() != 2)]he[else]she[/if] stopped the townsfolk from lynching their traitorous leaders right there. Instead, they were banished, forever expelled from the lands of Ingnam on pain of death.[else] The townsfolk lynched their traitorous leaders right there and then under the watchful eyes of the Champion. [if (gender() != 2)]He[else]She[/if] nodded approvingly when they gave their last twitches, seemingly happy to let small-town justice run its course.[/if]

Life continued on. A new council was chosen, but it was Champion [name] that most people followed. [if (gender() != 2)]He[else]She[/if] had left on the cusp of adulthood and returned a grizzled warrior. With a seemingly infallable champion there to defend it[if ((fn("camp.companionsCount") > 0))] to say nothing of [his] bizarre friends[/if], Ingnam prospered. The tiny village soon grew into a bustling town, and later a city.

When age finally claimed the unexpected [if (gender() != 2)]hero[else]heroine[/if], a stone statue of immense proportions was erected so that future generations could forever live under the protection of their greatest hero.[do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.claim_fortress"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Purge", "goto": "lethice_scenes.purge_shit"}, {"label": "Conquer", "goto": "lethice_scenes.conquer"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:913"
todo: 0
---
This fortress would be a fitting seat to your power. But the question remains, what would you do from such a fortress? You could gather the pure forces of the land together into one army, and from here purge the demon’s corrupted taint from the land, or you could set yourself up in Lethice’s place. Many demons could be turned to serve you, now that you think about it. Surely you could rule better than she!

<<<SCENE>>>
---
id: "lethice_scenes.purge_shit"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:1049"
todo: 1
---
You gather an army of friends, companions[if (fn("lethice_scenes.hasChildren"))], offspring[/if], and the last pure forces in the land. Even those of questionable purity are gathered into the fold. With Lethice deposed, the remaining free peoples of Mareth flock to your leadership. The enchantment binding the pure waters of the world into cloud are broken, and the world has its first real rainfall in years, clearing the air of residual corruption and washing the taint from the soil into recessed cesspits.[if ((todo("HowFuckedIsThePlayerOMeter()") <= 50))]

By necessity, your campaign is brutal. So long as demons yet live, they’ll sow their corruption into those around them, who will in turn carry it inside them, like a plague. But you aren’t alone in this endeavor. Corruption can be cleansed by magic or will, and those fetid abominations that spread it can be killed once and for all.

The campaign wages on for the better part of a year, but inevitably, the demons crumble before your forces. You singlehandedly claimed their fortress, leaving them no strong points save for a few factories - structures that were never really built to stand up to a siege. They could not trick your armies, for you would not make the mistake of negotiating with them, as you learned the goblins did.

In time, peace came to Mareth.[if (!(status.FactoryOverload))] Marae reclaimed the full network of her roots and single-handedly purged the last holdouts of corruption from the lands, choking it out of her world like weeds from a garden.[else] Marae fought for a time, but even corrupted goddesses cannot hold back your tide of purity. Her fall was the biggest blight on your campaign, a sad footnote on an otherwise successful reclamation.[/if]

**You ended the demon threat forever and saved Mareth.**[do flag GAME_END = 3][else][if ((todo("HowFuckedIsThePlayerOMeter()") <= 100))]

By necessity, your campaign is brutal. There are so many demons, and they’re so skilled at sowing their corruption into everything around them that wiping them out seems an impossible task. Even with the return of the rains, this world is still filled with hundreds of festering blights. Yes, you can cleanse corruption with your magic or your will, but there’s so much of it. The world is so infected that the task before you seems almost impossible at times.

You do not let that deter you, not when your campaign drags into its tenth season or even its twentieth. You may have been a champion in name only, but you live up to the title. Again and again, you break the demon’s fortresses and holds. You burn what cannot be purified and wipe clean those few things that can. They run and rebuild, but you chase them, tirelessly scouring them from the face of this warped planet.

[if (!(status.FactoryOverload))]Marae is a wonderful aid in your quest, always able to manifest in her newly purified roots and offer words of wisdom or encouragement. Her magical might is a rock you can lean upon when times are tough. You aren’t sure how long you could keep this up without her.[else]Marae is always there, always lending her power to the demons, even when you dig her roots out of the ground with shovels and axes, burning the greasy lumber into nothingness. This task would be so much easier if the goddess was on your side, but still, you persevere.[/if]

Slowly but steadily, you make headway. On your fortieth birthday, you receive word that Tel’Adre has been restored to its full strength. On your forty-fifth, you realize that you’re close to winning. Those few demons that remain are madly spawning imps, but the flimsy fliers are no match for a hail of flaming arrows or arcs of magic.

You are well into your fifties by the time you’re ready to declare victory.[if (!(status.FactoryOverload))] Those few pockets that escaped your armies could not escape Marae’s all-encompassing roots. Mareth is purified once more.[else] A few places are tainted still, but it’s impossible to cleanse every cave. Instead, you make instructions to maintain the army. Should evidence of corruption arise anywhere, your forces will swiftly put it to flame.[/if] Peace returns to the land. You did it. You saved this world.

The champions that followed you through the portal year after year find a way home in the abandoned texts inside your keep. You go with them, for a time, but you’ve lived too long in Mareth to stay anywhere else. The twisted reality of the once-demonic realm is your home. Besides, you’ve made too many friends here to abandon them.[do flag GAME_END = 4][else]

By necessity, your campaign is brutal. There are so many demons, and they’re so skilled at sowing their corruption into everything around them that wiping them out seems an impossible task. Even with the return of the rains, this world is still filled with endless festering blights. Yes, you can cleanse corruption with your magic or your will, but there’s so much of it. The task seems impossible, but still, you attempt it.

The demons were once able to exploit the naivete of Mareth’s inhabitants, but no longer. Every living creature on this plane has had ample time to suffer firsthand at the yoke of their infernal treachery. Without their trickery, the demonic armies are forced to survive by the strength of their magic and their arms alone. Both are mighty, but so are you.

You fight them in a seemingly endless war. For every victory, a battalion is enveloped in a swarm of imps. For every inch of ground you gain, the earth is soaked in blood, sweat, and cum. Fresh faced recruits from Tel’Adre arrive only to be matched by hulking, demonic minotaurs. The sand witches lend covens only to be countered by the steel-eyed gazes of basilisks.

You grow old to the sound of steel on steel. Mareth becomes a bloodbath fueled by its own insane fertility, a host for the never ending battle between the last bastion of good and a rape-happy horde. Some good comes of your war, at least. The demons cannot do any more damage. The world behind your lines can recover, even if the world you oppose steeps itself ever deeper in despair.

Eventually, you die. Not of wounds in battle, but from old age. Your whole life was a war for this realm, one that could not be won in your allotted years. Perhaps if you had been more aggressive in dealing with the demons in your youth, this would have ended differently.[do flag GAME_END = 5][/if][/if]

**THE END**[do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.conquer"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:1100"
todo: 0
---
[if ((player.cor <= 33))]You could definitely run this place better than Lethice, and though she had many corrupted lieutenants, surely their worst depredations could be reigned in by your steady hand. You[if ((fn("camp.companionsCount") > 0))] gather your follower[if ((fn("camp.companionsCount") > 1))]s[/if] in the citadel itself and[/if] familiarize yourself with the place. Rather than driving off the few remaining demons you find, you place them into your service, explaining that so long as they serve you loyally they may yet live.

Word gets out over the coming days about the new [if (gender() != 2)]King[else]Queen[/if] of the demons, and little by little, the masterless hordes find their way back.[if ((flag.LETHICE_KILLED == 0))] Lethice herself is even brought back, though this time securely leashed and empty-eyed.[/if] You order the worst of their factories shut down and put an end to attempts to locate Tel’Adre. No more will the demons be all-consuming force.

Under your heel, they’ll loose the rains they’ve kept magically bound in the clouds for so long. Ruined places will be rebuilt to their former glories. Demonic scientists will work to tame the base urges they’ve engendered in the goblins, harpies, and minotaurs. It’ll be like a utopia, the kind of utopia that Lethice could have created if she had used her power properly instead of selfishly hoarding it.

So what if there’s an excess of mind-broken demons and former slaves lazing about your mountaintop castle? You treat them better than their former owners ever did, and besides, it’d be cruel not to let them service you. It’s practically all they live for nowadays.

You get used to it after a while - the constant pleasures, armies of slaves fawning over you. Your temper with your subordinates shortens. The longer you rule, the less it seems like you’re surrounded by competent individuals and the more you feel like you’re the zookeeper in a sea of animals. Ordering your chief enforcer to orally service you after a particularly terrible failure seems like it might be too far until her tongue presses into your aching flesh.

Then you wonder why you didn’t do this sooner.

You tighten your rule, but the tighter you close your grip on Mareth, the more often you need to dispense punishments. The more punishments you dispense, the more you find yourself looking forward to the next one. How did you get by before you had a dozen succubi to provide you orgasms on the hour and a squad of incubi musicians ceaseless singing your praises?

The changes are slow. Years pass, but inevitably, you see the wisdom in becoming an immortal demon. How else will you save the poor wretches of this plane from themselves?

**You’ve won, but at what cost?**

**THE END**[do flag GAME_END = 6][else][if ((player.cor <= 66))]Lethice truly didn’t know what she was doing. She had one of the mightiest armies Mareth had ever seen at her beck and call. Her scientists and magicians worked never-before-seen wonders at her behest. The technology on display in one of her factories alone could advance the civilizations of the realm by decades. Yet she squandered it all on pointless armies and perverse devices with little practical use.

Sure, you can see the appeal of having a few fuck-addled sluts to tend to your baser needs, but there’s no need to transform the whole world into them. Surely there’s a middle ground. You set out to find it.

The first step is moving[if ((fn("camp.companionsCount") > 0))]your followers from[/if] your camp away from the old portal and into the fortress. With their organization broken, the demons will hardly be in any position to mount an organized invasion into your world, and once you cow them into submission, they’ll work for you. Luckily, a few hung around after the fight. Either they weren’t close enough to the throne to hear the commotion or they didn’t care.

Convincing them to work for you isn’t easy as you hoped, but they cave all the same. They have friends too, or at least what passes for friends amongst the soulless abominations. Word gets out fast, and your horde swells. Those who disobey you are swiftly brought in line by your loyal troops, acknowledging your power in spite of your less-corrupted ways.

One of your first orders is to let loose the rains that have been suspended in the clouds around your mountain for so long. Torrential downpours scour the landscape in the wake of your order, washing the residual corruption from the air the ground. And with the factories shut down, everyone should breathe a little easier.

All goes well for a time. Hungry succubi are there to wake you with their unearthly tongues every morning. Food is plentiful, provided by magic. Tel’Adre and the other free places are safe. You even have some of the ruined cities rebuilt.

So what if you collect steep taxes for protection from the demons, or that your decide slave-breaking is more efficient than capital punishment. At least this way the worst criminals have a use. You even get to take them for a spin after they’ve been ‘reformed.’

You get used to it after a while - the constant pleasures, armies of slaves fawning over you. Your temper with your subordinates shortens. The longer you rule, the less it seems like you’re surrounded by competent individuals and the more you feel like you’re the zookeeper in a sea of animals. Ordering your chief enforcer to orally service you after a particularly terrible failure seems like it might be too far... until her tongue presses into your aching flesh.

Then you wonder why you didn’t do this sooner.

You tighten your rule, but the tighter you close your grip on Mareth, the more often you need to dispense punishments. The more punishments you dispense, the more you find yourself looking forward to the next one. How did you get by before you had a dozen succubi to provide you orgasms on the hour and a squad of incubi musicians ceaseless singing your praises?

The changes are slow. Years pass, but inevitably, you see the wisdom in becoming an immortal demon. How else will you save the poor wretches of this plane from themselves?

**You’ve won, but at what cost?**

**THE END**[do flag GAME_END = 7][else]For all her might, Lethice had no idea what she was doing. She subsumed herself in corruption to no effect, washing away her reason in order to consistently and constantly overindulge in pleasure.

You won’t make the same mistake. You scour the castle’s every hallway, rooting out those demons that remain. Those smart enough to surrender join you, while those who dare to oppose your rule fall. Next, you set a watch and return to camp, gathering your things[if ((fn("camp.companionsCount") > 0))] and follower[if ((fn("camp.companionsCount") > 1))]s[/if][/if]. With Lethice’s rule broken, there’s no danger of a demonic invasion of your homeland, and you’ll have any surviving rogues in hand soon enough.

That night, you send word through the land of Lethice’s loss. Your demonic agents tell their fellows of your power and strength, gathering more to your cause. Those free peoples with an ounce of sense pledge their loyalty to you, and those with more pride than the fallen Queen unwittingly sign the orders for their own invasion.

The only way to keep the world from falling into ruin once more is to have one kingdom under absolute rule. You make full use of the Lethice’s facilities to enforce your laws. Her submission tanks break malcontents into willing, eager servants. Her factories provide fluids unending to taint those who dare to hide from you. The magic that trapped the rain in the clouds about the citadel is yours to command, allowing your farmers to easily grow crops while your enemies’ wilt in the sun.

In the short span of a few years, you achieve control over nearly all the peoples of Mareth. Tel’Adre, the sand witches, the giant bees of the forest: they all answer to you. Even the demons are bound to your yoke, though you have to make an example of them from time to time in order to maintain order. They try to tempt you, of course. Their sensuous lures and slow-burning corruption are a waste of effort, of course. You were already corrupted when you defeated Lethice. If you were going to fall into debauchery, you would have already.

Age is your only problem, but your servants devise draughts to keep you young, treatments to keep your flesh as firm and vigorous as the day you stepped through the portal. **You rule Mareth as its ageless [if (gender() != 2)]King[else]Queen[/if], a harsh monarch whose word is law and whose whims are made manifest.**

GAME OVER![do flag GAME_END = 8][/if][/if][do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.sorotity_takeover"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:1169"
todo: 0
---
You kick Lethice to the ground, walking amongst the demons assembled in the throne room who now look at you with a sentiment they thought they had long-lost… fear. Standing in the middle of the room you smirk as you declare your intentions.

”*Lethice, your reign is over and for the best. You demons thought that we were forgotten… extinct. You pushed us to the edges of the world, hiding from view, but we survived and we multiplied. You might be immortal and soulless, but don’t think for ONE second that we can’t infest your bodies, let alone change you into obedient little sisters and brothers. Sister Kaerb-Dnim and I will now bring this world into a new era of perfect depravity, starting with this fortress.*”

You launch a telepathic call to tell your sisters waiting outside to move in, according to the plan hearing a quick mental response. Lethice watches you in horror as the sorority enters the room and proceeds to rape the demons inside one by one. The demons, being creatures of lust, give in quickly and before long, nearly everyone in the fortress is either a servant or a new mindbreaker. You sit on Lethice's throne, your first mission finally accomplished as the last demon falls prey to the sorority. You ponder your next move having finally accomplished what you came to Mareth for, and realize you have a new mission… every single creature in this world and beyond shall know the enlightenment of your sister’s tentacles! 

You turn your eyes to the few remaining pockets of purity in this world. You are amazed how gullible the people of Tel’Adre are, you thought by now they would check the corruption of people each time they enter. While the town wards were created to repel the demonic forces, the center of the city is quite vulnerable to corruptive influence and you plot to secretly corrupt the minds of the citizens from the inside to the ignorance of the watch. Not so long after, Tel'Adre is ready for assimilation as the townsfolk fight against each other. Amidst the chaos, you single-handedly take down the mage council that kept the city out of reach and you let your sisters enter, enslaving the city to the will of the sorority. You watch with glee as the townsfolk scream, first in horror, then in pleasure, their bodies and minds being warped into new, perfect forms. For many years, you and the sorority scour Mareth of all life. Infesting everything in your path until even the gods themselves yields to your combined, unstoppable might.

Having conquered this world, now an eternal carnal pit, you turn your gaze back to the portal… back towards Ingnam. You lick your lips in perverted anticipation as you prepare your next unholy crusade.


**THE END**[do flag GAME_END = 9][do goto lethice_scenes.save_export]

<<<SCENE>>>
---
id: "lethice_scenes.take_lethicite_armor"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "d3.resume_from_fight"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:1185"
todo: 0
---
[do flag LETHICITE_ARMOR_TAKEN = 1]Thankfully, the armor is still there. [do fx takeItem("LTHCARM")]

<<<SCENE>>>
---
id: "lethice_scenes.put_back_lethicite_armor"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: "d3.resume_from_fight"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:1191"
todo: 0
---
[do flag LETHICITE_ARMOR_TAKEN = 0]Unfortunately, you don't have enough space in your inventory, so you put the armor back where it was.

<<<SCENE>>>
---
id: "lethice_scenes.quit_to_menu"
npc: "lethice_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LethiceScenes.as:46"
todo: 2
---


<<<SCENE>>>
---
id: "living_statue_scenes.encounter"
npc: "living_statue_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LivingStatueScenes.as:18"
todo: 0
---
The immense statue gives a mighty groan as you near and shudders, shaking loose years of dust and grime. A few ravens cry in distress as they're shaken loose from their roosts. Taking a step back, you watch as the mammoth figure pushes itself up to a standing position. It towers above, at least thirty feet tall, and easily lifts a hammer carved from the same marble as its gleaming muscles.[if (flag.SILLY_MODE_ENABLE_FLAG)] On the plus side, it seems to lack knees. That should make dodging its attacks a bit easier.[/if]Moss clings to its chin an age-gifted beard. Bits of it shake loose as it speaks. *"Tresspasser!"*

Striding towards you, the behemoth raises its hammer overhead. Dust cascades from its seamless joints, and it's only as it closes distance that you spot a pockmarks and near-invisible surface cracks, the hallmarks of its age. You'll have to fight this alabaster destroyer if you want to live![do combat LivingStatue]

<<<SCENE>>>
---
id: "living_statue_scenes.beat_up_da_statue"
npc: "living_statue_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Take Stone", "goto": "living_statue_scenes.take_the_stone"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LivingStatueScenes.as:30"
todo: 0
---
Cracks spiderweb out from the point of your last strike, spreading like wildfire across the surface of the stone giant. It groans in pain as its face slowly freezes, locked in a grimace of inhuman suffering before the whole of it comes apart. Chunks of marble fall, kicking up a cloud of white dust and dirt. When it clears, there's nothing left but two marble feet, amputated at the ankle, standing amidst a field of rubble.

A gleaming, purple stone in the center catches your eye.

<<<SCENE>>>
---
id: "living_statue_scenes.take_the_stone"
npc: "living_statue_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LivingStatueScenes.as:40"
todo: 0
---
You carefully step through the cratered rubble to claim your prize. It's a chunk of lethicite,[if ((keyItem("Marae's Lethicite") >= 0))] easily as big as Marae's.[else] like the purple crystals in the factory, only this one is three times as big.[/if]

**Lethicite acquired!**[do fx createKeyItem("Stone Statue Lethicite", 0, 0, 0, 0)][do goto @camp]

<<<SCENE>>>
---
id: "living_statue_scenes.fuckin_marble_op"
npc: "living_statue_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/LivingStatueScenes.as:52"
todo: 0
---
You slump to your knees, overwhelmed and unable to see the shadow of the falling hammer. Your last thoughts are of regret.[do fx gameOver()]

<<<SCENE>>>
---
id: "minotaur_king_scenes.encounter_minotaur_king"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:19"
todo: 1
---
The moment you step away from the defeated demon, Lethice’s assembled host parts like some kind of tentacled sea, revealing a path that would lead directly to the Queen of Corruption were it not barred by a form out of nightmares. A minotaur like none you’ve ever seen bars your path - the last obstacle before a face-to-face encounter with the cause of so much discontent.

Even for one of the bovine beast-men, he’s a giant among giants. His broad shoulders seem ready to scrape the gilding from the cavernous chamber. His crimson-rimmed eyes glare down like a pair of low-burning coals. Stretching from end to end, a cow-girl could barely touch each end of his wide-spread horns. If it weren’t for the three feet of glistening, freshly-fucked maleness jutting from between his legs, he’d look almost regal.

*"You’re strong, Champion, but your quest ends here,"* the brute promises. He snorts and extends a hand toward the crowd. *"Excellia, my weapon."*

A vision of curves and ripe sexuality emerges from the curtain of wet and wiggling flesh. She’s at least part cow, with upraised horns and a happily flicking tail - to say nothing of her egregiously supple breasts, still leaking milk from a recent suckle or their own overtly-abundant production. In her hands is a massive axe; it’s too large to be wielded by human hands.[if ((flag.ISABELLA_FOLLOWER_ACCEPTED != 0))] Even Isabella would struggle to wield such a weapon.[else][if (status.CampMarble)] Even Marble would struggle to wield such a weapon[else][if ((todo("SceneLib.helFollower.followerHel()") && !(status.HeliaOff)))] Even Helia would struggle to wield such a weapon.[/if][/if][/if] This poor cow-slut, this ‘Excellia’ can barely to bring it to her lord without tipping forward onto her too-large tits.

Taking the gleaming metal shaft from his smaller slave, the proud beast stamps the butt-end into the worked stone floor, creating a spiderweb of cracks from brute strength alone.

*"Careful not to damage my property, oh King of the Minotaurs. Remember within whose feast-hall you dwell,"* a chilly, yet feminine voice calls.

Ears twitching in irritation, the royal brute inclines his head ever so slightly. *"Your property, yes. I’ll not damage your precious floors, but this one... this Champion... [if (gender() != 2)]he[else]she[/if] will be mine."* The corners of the minotaur’s lips quirk upward in time with his tremendous erection. *"Do not make this more painful than it has to be."*

You’ve got a metric fuckton of muscle in between you, and the end of this sick, twisted journey. Once more, you’ll have to fight.[do fx createStatusEffect("MinotaurKingMusk", 0, 0, 0, 0)][do combat MinotaurKing]

<<<SCENE>>>
---
id: "minotaur_king_scenes.the_king_is_dead_long_live_the_king"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Docking", "goto": "minotaur_king_scenes.dockucocku__smallCockIdx", "if": "(!(flag.MINOTAURKING_FUCKED)) && ((todo(\"player.findCock(-1, -1, 12, 'length')\") >= 0))"}, {"label": "Buttfuck", "goto": "minotaur_king_scenes.buttufucku", "if": "(!(flag.MINOTAURKING_FUCKED)) && (hasCock())"}, {"label": "Ride Him", "goto": "minotaur_king_scenes.mechanicalbullhue", "if": "(!(flag.MINOTAURKING_FUCKED)) && (hasVagina())"}, {"label": "Titfuck", "goto": "minotaur_king_scenes.titfuck_cowslut", "if": "((!(flag.EXCELLIA_RECRUITED) && !(flag.MINOTAURKINGSSLUT_FUCKED))) && (hasCock())"}, {"label": "SloppySeconds", "goto": "minotaur_king_scenes.sloppy_seconds", "if": "((!(flag.EXCELLIA_RECRUITED) && !(flag.MINOTAURKINGSSLUT_FUCKED))) && (hasCock())"}, {"label": "RecruitHer", "goto": "minotaur_king_scenes.recruit_excellia", "if": "(!(flag.EXCELLIA_RECRUITED))"}, {"label": "Kill Him", "goto": "minotaur_king_scenes.murderhobo", "if": "((flag.EXCELLIA_RECRUITED))"}, {"label": "Kill Them", "goto": "minotaur_king_scenes.murderhobo", "if": "(!(flag.EXCELLIA_RECRUITED))"}, {"label": "Leave Him", "goto": "minotaur_king_scenes.leavethem", "if": "((flag.EXCELLIA_RECRUITED))"}, {"label": "Leave Them", "goto": "minotaur_king_scenes.leavethem", "if": "(!(flag.EXCELLIA_RECRUITED))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:39"
todo: 1
---
[do flag MINOTAURKING_DEFEATED = 1]**New scene is unlocked in 'Recall' menu!**

The King’s axe clatters on noisily on the ground. A gasp runs through the corrupt host as one of their mightiest champions drops to his knees, staring at his dick and furiously pumping it with both hands. Nearly insensate with need, he topples over, humping his own hands with so much enthusiasm that he’s lost interest in anything but immediate sexual gratification.

A slow, quiet clap begins from the rear of the room. *"Well done, Champion... quite well done."* The Queen herself is smiling at you, though her eyes are as cold as dark ice on a winter’s eve. *"Avail yourself of your prizes. It wouldn’t be sporting to take you on while you’re all worked up. My underling’s loyal retainers might get the wrong idea about my strength."* Her eyes flash dangerously.

Of course. If she preyed on you while you were still recovering from the minotaur, her subordinates might think her weak or afraid. You have a semi-conscious royal and his cow-slut to use as you will. Or you could just put them out of their misery.[if ((player.cor <= 33))] The poor things are so corrupted.[/if][if (flag.EXCELLIA_RECRUITED)]

**Excellia will be recruited after the final fight.**[/if]

<<<SCENE>>>
---
id: "minotaur_king_scenes.recruit_excellia"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: "minotaur_king_scenes.the_king_is_dead_long_live_the_king"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:74"
todo: 2
---
[if ((fn("shouldra_follower.followerShouldra") && !(status.ShouldraOff)))]You ask your ghostly partner to take care of the cow slut and help her find her way to the camp. This place will become a huge mess soon.

*"But... I wanted to watch your fight with Lettice! Maybe you'll even got a chance to... ah, never mind."*

Shouldra clearly doesn't want to leave you, but you insist - someone has to show the way to the poor cowgirl. And you obviously can't do it right now.

[if (fn("marble_scene.marbleFollower"))]

*"But... How will I explain this to Marble? 'Hey, look, there's another cow who will live here. And she's aso a mindless milk-leaking corrupted bitch. Deal with it.'"* The ghost girl even exits your body to imitate your lover.[else][if (((fn("hel_scene.followerHel") && !(status.HeliaOff)) || todo("SceneLib.kihaScene.followerKiha()")))]

*"But... I won't be able to even enter your camp without getting her killed! She smells of corruption for miles!"*[else][if ((todo("camp.followersCount()") > 1))]

*"But... How will I explain this to others? You handle the talking most of the time, not me!"*[/if][/if][/if]  You bicker for several minutes. Lethice is so amazed by the situation that she doesn't even interrupt you, smiling from her throne.

...
*Look at her, this slut can't even talk properly! Why do you need to take everyone to your camp... Uh, fine. At least she's got these funny milk-udders. Come back soon until I get bored, Champ!*[else]You quickly throw the disoriented cowgirl away from her king - you don't have time to help her right now, but can't allow her to stay in your way and get hurt.[/if]

After dealing with Excellia, you return your attention to the beaten minotaur.  [do flag EXCELLIA_RECRUITED = 1]

<<<SCENE>>>
---
id: "minotaur_king_scenes.murderhobo"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:97"
todo: 0
---
You make it quick, then straighten to stare Lethice in the eye. You’ll purge every single ounce of corruption from this world by any means necessary.[do flag MINOTAURKING_KILLED = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.dockucocku"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "minotaur_king_scenes.dockucockuknotu", "if": "(!(!(hasKnot(0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:105"
todo: 1
---
With a dick that big and that hard at your disposal... you could do something that some might consider crazy, something with enough erotic potential that it makes your [cocks] even harder than the fuck-scent in the air and the nude, well-endowed figures before you.

The wildly flaring tip of the Minotaur King’s dick is neatly adorned with a nice, big cumslit, one that’s spread wide by pre-cum even now. It’s big enough to be a pussy. Bigger than some goblins’ pussies, you bet, and twice as wet looking. The three medial rings that stud the length between sheath and tip would make great grips for your hands, the better to hold onto while you literally fuck the exotic minotaur-dick. You briefly wonder if those extra rings make such cocks even more pleasurable to ride than[if ((todo("player.horseCocks()") > 0))] a horse-dick like yours[else] the average equine prick[/if], but you discard the thought as irrelevant.

You’ll be the one doing the fucking this time.

You grab the monarch’s masturbating hands and pull them from your prize, a task made easier by his physical exhaustion. He grumbles weakly, but when your fingers make contact, he abruptly goes quiet, realizing that someone else may do him the favor of bringing him off. Little does he know just what you have planned. His jet-black member is slicker than you would have thought possible, coated with layer upon layer of jism. Your hands feel buttery after the briefest contact, like you’ve dipped them in a vat of grease.

His bulging flare and unique anatomy helps you to wrangle the rebelliously twitching boner, aiding you in holding still while you line [cock [$ (0 + 1)]] up with the dribbling slit. His flesh is hot in your hands, and his free-flowing fluids feel like bathing warm oil on your [cockHead [$ (0 + 1)]]. You tremble, awash in the delirious desire to thrust it home all at once, to impale this massive beast-cock on your smaller length in one massive stroke.

But you hold back for now, starting by gently easing your [cockHead [$ (0 + 1)]] into the welcoming embrace of the Minotaur King’s larger erection. He grunts in discomfort at the sensation, weakly craning his head up to watch you, but after a second he slumps right back down on the ground, moaning. He’s too turned on to care that you’re feeding inch after inch of your penis into his own; he’d accept anything that would get him off at this point. What a slut.

You waver momentarily, bathing your [cock [$ (0 + 1)]][if (hasBalls())] and [balls][/if] in the steady flow of pre that leaks around your dong, savoring this moment for what it is. You might not get another chance to do something like this once you take down Lethice, and you want it to be memorable. Grinning up at her, you mouth, *"You’re next,"* and resume feeding the rest of yourself into your cylindrical fucktube.

The inside is tight, blessedly tight, but so wet that you could probably slide two of yourself in side-by-side and still manage to enjoy yourself. You squeeze down with your fingers the moment you hilt yourself, cranking the pressure up another notch. The defeated beast-man’s heart is hammering, sending rolling waves of pneumatic pleasure through his cock-pussy, massaging you with his own excitement.

Feeling generous, or at least turned on enough not to care, you catch some of the drooling pre in your hand and slather it over the hulk’s glistening prong. A beast like this deserves to be rewarded for being so complacent, so you begin to fuck him and stroke him, working him to a simultaneous beat, stimulating his gigantic cock from inside and out. You swear, the sweltering fuck-tube is getting warmer, or at the very least wetter, like your [cock] could just melt into a puddle of ecstatic bliss.

Or maybe that’s just some of the royal brute’s druggy pre-cum backflowing into your own urethra. It’s hard to tell. You fuck him faster, grunting with the effort, plowing the rigid horse-dick with your own so hard that the cum-slut gapes sloppily when you accidentally pull out. You feed yourself right back in and resume humping, plowing this magnificent-smelling slut for all your worth. He’s so big and so virile, but with your smaller dick inside him, he’s little more than willing whore, desperate to be fucked.

You inhale deeply, filling your lungs with his potent pheromones, riddling your body with corrupted arousal as you pass the point of no return. You’re going to blow inside this beast-man’s cock and backfill his balls with a spunky surprise. There’s no avoiding it. Orgasmic pleasure is flooding your mind, demanding your hips slap hard into the blunted tip of your fuck-toy, urging you to impregnate the wet-and-willing orifice you’ve been presented with.[if ((cumQ() <= 500))]

You cum in one moment of pure, beatific release, unloading every drop of spunk directly into the minotaur’s urethra. His face screws up from the feeling of foreign fluids flowing backwards through his body. You can only imagine where your jizz is flowing, what parts of the minotaur’s body is being assaulted by sperm. You hope some made it to his bloated balls.[else][if ((cumQ() <= 2500))]

Impregnate is a mild term for what you do. You flood the powerful monster’s most masculine places with thick spurts of your virile cream, spending it so deeply in his body that it has nowhere to flow but deep into his form. You swear you even see his balls bulge slightly. Still blissed-out and squirting into him, you heft one of the swollen orbs and feel it twitch an influx of new, fluid weight.[else]

You cum like a firehose, spraying a deluge of sticky spunk straight down the minotaur’s cock. His body may have been ready to expel such flows, but never to take one in. He grunts in what you take for discomfort and stares in horror at the bulges of fluid disappearing into his sheath, spreading through his body and collecting in his balls. You can actually see his nuts swelling up with all the pumped-in sperm, absolutely bloated with the fruit of your loins. Hefting one, you feel the extra fluid slosh as you fill it, marvelling at your own virility.[/if][/if][if (!(hasKnot(0)))]

Satisfied at last, you pull out with lurid ‘schliiiick’ sound. A few of the assembled demons clap and catcall, but most surprising of all is the monarch’s own roar of bliss, followed shortly after by his powerful hips lifting up off the floor. The well-fucked horse-cock erupts like a long-dormant volcano, spraying jizz from its sloppy, stretched slit until minotaur spunk is raining over the assembled crowd. Many of the demons immediately fall into fucking one another, but you have the good sense to avoid the bulk of it.

Again and again, those powerful, shaggy hips lift, and each time, more cow-cream explodes into the air, mixed with something else. Something better. Champion cum. Excellia is revitalized by erotic monsoon and manages to climb on top before he finishes, riding him like the bucking bronco that he is.

Neither of them will be standing in your way any time soon. Time to deal with Lethice.[do fx sexReward("cum", "Dick")][do flag MINOTAURKING_FUCKED = 1][do goto @camp][/if]

<<<SCENE>>>
---
id: "minotaur_king_scenes.dockucockuknotu"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:158"
todo: 0
---
When you try to pull out, there’s a problem: your knot. It inflated while you were cumming, and now that you’ve finished, it has expanded to lock you inside your unusual mate. No matter how you tug or pull, you can’t seem to extricate yourself from the cream-filled cow-man, and worse still, he’s starting to moan and squirm. Getting filled full of your spunk must have been more enjoyable for him than you thought.

The Minotaur King is moaning, and his cock is getting still harder in your hands, making it even harder to pull yourself free. Panicked now, you tug in vain, anything to get free before your cum, and a wave of bovine beast-cum flows back into you. Your [feet] slip in the puddled juices, and the surging bull’s member pulls you over onto his chest, still joined at the crotch. He catches you, holding you an angle so as not to damage either of your members, and then you feel it: pre-cum mixed with your liquid relief pushing back into your [cock [$ 0]].

Orgasmic pressure has reversed the liquid flow, and the moment his hips lift from the floor, carrying you with them, the pressure redoubles, turning your urethra into a minotaur cum pipeline. Some of your own is mixed in of course, but you’ve never had the alabaster jism applied to your body so directly. You sag bonelessly into the brute’s grip as he turns you into his personal twinkie[if ((balls() == 0))], fat with bull-cream.[else]. Your [sack] swells larger and larger, complete with the realization that your [balls] are being transformed into spooge-filled balloons.[/if]

You should be alarmed or worried, but mostly you’re amazed by how good it feels. How great it feels to go limp in his powerful arms. How wonderfully warm and content his narcotic spooge makes your body feel. You drool on his chest, then lick it back up, savoring the salty, sweaty tang of it. Your mouth feels empty without his cock, but then you realize you can suck his nipple until his cock is free.

Minotaurs are so great. A fuzzy memory of some other desire tries to make itself known, but another buck of your bull’s hips has your head swimming and your body cumming. The pressure of your own ejaculation is nothing next to his of course. You doubt you could squirt anything out ever again. Your insides must be all stretched out with your lord’s love, but that’s fine so long as he uses you again. You can be his dribbly little spunksleeve.[do fx sexReward("cum", "Dick")][do flag MINOTAURKING_FUCKED = 1][do fx gameOver()]

<<<SCENE>>>
---
id: "minotaur_king_scenes.buttufucku"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:177"
todo: 1
---
Why fuck the spoiled tart when you’ve got such a virile, muscular specimen at your beck and call? He’s pumping his cock with wild, frenetic strokes, spurting bullet-sized bursts of pre-cum over his musky balls and abdominal fur, but no matter how he tugs or squeezes, he doesn’t seem to be getting any closer to release.

How perfect. You shed your [armor], intent on a little relief yourself. Normally a brute like this might take offense to the forceful claiming of his backdoor. Now, when he’s writhing and bleating, begging the demons in the audience to mount him and provide relief? He’ll accept anything you give him, even if it’s a thorough prostate pounding. Your [cocks] swell[if ((cockTotal() == 1))]s[/if] at the thought, growing hard and firm, ready to batter through the bull’s clenching ring. This is going to be fun.

You kick the minotaur King’s legs apart for better access and sidle in close, one hand idly pumping at [cock biggest] while you do your damnedest not to give in to the delicious scent. No matter how pernicious the desire to indulge in his aroma, how wonderful it would be to press your cheek against that pillar of masculinity and lick, you know you have to resist it or you’ll forget all about getting yourself off and taking down Lethice.

She’s watching you too. Her hungry, soulless eyes are watching you stroke your cock, watching you line it up with the angry pucker of the minotaur King’s asshole. The corrupt Queen licks her lips when you push forward. You rub your [cockHead biggest] against her most trusted servant’s entrance, slowly splitting his derriere, reshaping it into a vessel for your pleasure. He’s tight, tighter than you would expect from such a massive creature. His asshole clutches at every inch of cock you feed it, almost like it wants to squeeze you off, to massage you with rapt enthusiasm.

The royal minotaur’s pained moo tells quite the different story. His horned visage stares down at you in disbelief, but his cock perceptibly plumps between his fingers, displaying a network of bulging veins all too happy to have you stimulate him from behind. Slapping his ass, you give him more of what his body so unsubtly craves. You thrust[if ((biggestCockLength() >= 24))] until his belly bulges with the clear outline of your [cock biggest], displaying just how fully he has been taken to the entire assemblage. You’ve claimed this once noble beast, turned his body into a fuzzy, pleasant-smelling condom for your excessively-large cock.[else][if ((biggestCockLength() >= 12))] until you’ve fed his ass the whole of your girthy rod[if (hasKnot())], knot and all[/if]. A visible bulge presents itself on the once-noble beast’s belly, declaring your dominion over him for all to see. Whatever he was before, he’s your cock-sleeve now.[else] until you’ve buried the entirety of your [cock biggest] inside his snugly squeezing intestines, repurposing his digestive system into your own personal, phallus playground.[/if][/if]

This really is a first class asshole. It’s elastic enough to take anything you could offer it and strong enough to provide the perfect amount of friction. Whenever that friction flags, you can just slap him on the ass, and he tightens right up. Best of all, his constantly-dribbling pre-spunk inevitably drips down onto your member as you saw it between his buttcheeks, lubricating you with enough of the sticky to stuff to making fucking him an absolute breeze.

What a waste of perfectly good muscle. All this time, this big, slutty minotaur has been free to wander around ramming his cock inside of everyone else when he had a treasure like this packed between his tight, toned buttcheeks. Grabbing hold of his thighs, you snarl and pound his ass harder. Your heartbeat is hammering in your ears. Your dick is hard enough to chisel stone, and you’re having a really hard time seeing anything past the swaying horse-cock a few inches in front of you.

The King’s cock stands straight upright, three feet of heavenly member with a flare that seems wider by the second. You delight in drilling into him, humping inward and upward to rub against the edge of his prostate. Whenever you hit it, his dick’s dribbles turn into squirts. Some falls on your [hair] and nose, but you wear it as a badge of honor, proof of just how much you’re making this once-proud minotaur a slave to the anal pleasures you’ve given him.

He wriggles and twists, on the edge of a no-doubt impressive orgasm. You’re right there with him too. His ass is a cock heaven[if ((cockTotal() > 1))], and the feeling of your other member[if ((cockTotal() > 2))]s[/if] slipping and sliding past his quivering balls certainly doesn’t hurt[/if]. If you didn’t have better things to do, or his scent toying with your mind, driving your ardor higher and higher the longer you breath it in, you could savor this for hours. But you’re dizzy with need and in a hurry.

Deciding to give yourself a little reward, you lean forward and slip your tongue against the pre-soaked surface of the King’s majestic cock, trembling in orgiastic ecstasy as the taste pushes you over the edge.[if ((todo("player.horseCocks()") > 0))] Your flare expands right on cue, matching the one pressing back against your tongue.[else][if (hasKnot())] Your knot balloons.[else] His flare blooms with all the force of a mushroom cloud, nearly pushing your tongue back into your mouth.[/if][/if] You erupt a split-second before he does, squirting thick ropes of jism into his sucking asshole. Then he goes off, shooting a torrent of spunk twenty feet into the air. Horned goblins dance in the deluge, tongues extended and hands cupped to catch as much as possible.

Some lands in your mouth while you’re moaning and cumming, hot and fresh, somehow making your orgasm hotter still, juicier than you can truly comprehend.[if ((cumQ() > 2500))] The King’s belly swells[if ((biggestCockLength() >= 18))] even bigger[/if][if ((cumQ() > 5000))], but you’re far from done. You pressurize his entire digestive system. The last few ejaculations backblast out over[if (hasBalls())] your balls[else] your crotch[/if], creating a sticky, salty puddle on the floor[/if].[/if]

The beaten brute squirms and writhes long after you both of you finish cumming, lost in barely understood pleasure. You pull out before his over-eager motions carry you with him, noisily licking his residue from your lips and preparing to get on with your business. The taste might be keeping you hard, but you feel more than sated enough to take on a demon queen.[do fx sexReward("no", "Dick")][do stat lust += 10][do flag MINOTAURKING_FUCKED = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.mechanicalbullhue"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:237"
todo: 8
---
Well, you’ve been handed a prize bull on a silver platter, why not help yourself to his delectable meat? It’s right there, trembling with need and polished to perfection by his erstwhile lover’s affections. It’d slip right in[if ((todo("player.averageVaginalLooseness()") <= 3))], probably[/if].[if ((todo("player.averageVaginalLooseness()") == 4))] One of the perks of having experience with well-endowed lovers is not having to second-guess yourself when you come upon a real treat like this one.[else][if ((todo("player.averageVaginalLooseness()") < 4))] You’re not the most experienced at handling such well-endowed studs, but even if you’re wrong, nothing beats trying.[else] A big thing like that would stretch you so wonderfully. You barely manage to swallow before you start to drool.[/if][/if] All you have to do is climb on. Excellia doesn’t look like she’d mind.

And the King still smells like sex filtered through an angel’s veil, like endless hours of bareback plowing in a pristine, flowering field. You nose twitches as you approach, and your cunny[if ((wetness() >= 4))] gushes, drenching your thighs[else][if ((wetness() >= 3))] drools rivulets of desire down your thighs[else] drenches itself anew[/if][/if]. Part of you is tempted to drop to[if ((!(isNaga()) && !(isGoo())))] your knees[else] the ground[/if] and take him into your mouth, to see if he tastes as good as he smells. You could take him deep into your throat until your nose nestles deep into the curly brush of his pubic hairs, fully immersed in the taste and scent of this bastion of masculinity.

A taste just won’t do. The empty ache of your throbbing quim won’t abide you wasting your time with senseless oral, not when a ribbed column of pussy-pleasing fuckmeat is this close at hand. Droplets of feminine leakage spatter the monarch’s shaggy fur behind you while you climb into position above the mountainous member. Your lips are so inflamed that you swear you can feel them squishing and sliding against the hard nub of your clit with every shift of your hips.[if (hasCock())] Your dick[if ((cockTotal() > 1))]s[/if] twitch[if ((cockTotal() == 1))]es[/if] along with the eager beats of your heart, and in a moment of weakness, you lean down to drag your [cockHead biggest] along the Minotaur King’s length. It is but a brief dalliance - foreplay before you put him where he belongs. With a regretful sigh, you stop frotting and line him back up.[/if][if ((todo("player.averageVaginalLooseness()") >= 3))]

Easing his tremendous dick into your gaping cunt feels like the most natural thing in the world. All your previous encounters were nothing more than practice to take this bestial rod deep inside yourself. It’s flaring too, imbued with more lust than any mere mortal was meant to handle, swelling to push and stroke against your straining walls as it nestles its way inside of you. It’s perfect. To find such a perfectly-shaped lover so close to your goal... you couldn’t have planned it any better.[else][if ((todo("player.averageVaginalLooseness()") >= 2))]

The first attempt to guide the King’s cock into your anxious slit is nearly a failure. The flaring, flat-headed tip spreads you open, but not nearly far enough for it to slide into your honey-coated cavern. Grunting in distress, you give it a little wiggle, slipping the left side of the horse-like cock inside before working in the other. You have to stop, gasping and panting at the raw sensation of it, struggling to come to grips with it before you can continue your delectable descent. Never before have you been so wholly filled with cock, and you’re just now lowering yourself down the rest of the way.[else]

Your first attempt to force the fleshy totem into your virginal[if (!(todo("player.hasVirginVagina()")))]-looking[/if] gates meets with about as much success as one could expect. Despite the almost hilarious mismatch in the sizes of your genitalia, you’re determined to take it all. Holding it in both hands, you press against the flared tip, gyrating your lips against the blunt crown until his pre and your juices are intermingled into a fuck-happy slurry. Then, one of your lips catches on the edge of his beastly flesh, pulled apart with surprising elasticity.

You repeat the action on the other side and gasp in delight as your entrance blooms like an exotic flower, opening up to reveal its pink-tinged interior to its mate. Somehow, your [vagina] is opening wider and wider, and it doesn’t hurt in the slightest. Perhaps the bath of royal pre-spunk is loosening it up, or maybe the Minotaur King is blessed with some sort of inherent magic that allows him to claim even the smallest of willing females as his own. Either way, it’s for the best.

You go from a needful vacuum of sensuous hunger to more stuffed than a Christmas turkey in all of about five seconds, and you couldn’t be happier. The torment of an empty, unfilled pussy has been replaced with a seductive pleasure that steals your breath and addles your reason. You wish you could somehow be even wetter, even hotter, to wring still greater surges of bliss from your sex.[/if][/if]

Three rings are the next challenge standing between you and total impalement. Equidistant along the Minotaur King’s shaft, those medial rings are small but significant obstacles along your erotic journey. The first actually bumps against your [clit][if (hasCock())], stimulating the base of your jutting she-dick[/if]. You reverse direction and slide up, filling the air with the sloppy sound of withdrawing phallus, then drop back down, using the momentum to spread your buttery lips over the first obstruction. Your eyes actually roll back from the raw sensation of it.

Splashes of warm pre-cum splatter off of your cervix. The big boy likes it.

It’s hard to think about much right now. Whether it’s his pheromone-laced scent pushing you into an artificial heat[if ((player.lust >= 80))] - not that you needed much help -[/if] or his unbelievably potent fluids addling your mind, you find it hard to care. The heat burning[if ((isBiped() || isTaur()))] between your legs[else] in your loins[/if] is too demanding, too all-consuming to mind one way or the other. Why should it matter anyway? You’re going to bounce on this lordly stud’s prick until your pussy is raw and flooded, bathed in spunk.

You hear the quiet pop of another ring entering your pussy. Drizzles of excitement slide out around him, and in between moans, you’re shocked to realize that you nearly came. Your hand winds down to your [clit] to finish the job.

Below, the bull king is groaning and grunting. One meaty hand cradles your [butt][if (!(isTaur()))] in its entirety[/if] while his hips lift to meet your downward strokes. A cylindrical bulge distends your belly. The assembled audience can actually watch the progress of his member into your canal. They can see the head flare wider when your cunt pleases him[if (((player.tallness <= 50) && (player.thickness <= 4)))], stretching your skin until it shines[/if].

When the hand on your [butt] abruptly firms its grip and begins to pull you down, you lose it. Your eyes cross. Your back arches. Girlcum erupts from your pussy, soaking into the sensitive skin of the brute’s sheath just in time for your quivering folds to kiss it. You’ve taken his third ring, slid the whole way down to his base, all without any awareness of it. Like finding a needle in a haystack, picking apart the individual notes of pleasure thrumming through your mind is impossible. It’s like a white wave of bliss that slashes back and forth between your ears, yoked to the tempo of the up-and-down slide of your [vagina].

You slap your spasming fingertips down against the beast-man’s sweat-oiled chest, needing the leverage to hold yourself upright. Your muscles aren’t working quite like they should. None of them are, same for the ones listening to your pussy’s siren song. Those are working like a vice, rolling up and down along surprisingly winsome member. Your voice is screaming and gasping, faltering breathlessly when the ecstasy becomes too overwhelming.

No respite is given to your beleaguered body. Just as you start to come down, your traitorous nerves wrack you with a whole new orgasmic high[if (isLactating())], tricking your full nipples into spraying their milk everywhere[else], denying you even the chance to climb off[/if]. Your body has given itself over to this hedonistic relief. So long as the minotaur’s hips saw in and out of your soaked delta, you’re going to keep cumming.

Then you feel it. The swollen crown of the King’s equine phallus palpably expands inside you, arresting your motions. Somehow it doesn’t[if (canGetPregnant())] force its way past your cervix[else] tear open your womb[/if]. Your insides stretch like they’re made of rubber[if ((todo("player.averageVaginalLooseness()") >= 5))], which isn’t far from the truth,[/if] in order to accommodate the swelling intrusion. The beast below roars. You can feel the bass rumble in your bones - and your [clit].[if (hasCock())] Hell, you can feel it surging through your [cocks], vibrationally expelling the last few unspent drops from your urethra[if ((cockTotal() > 1))]s[/if].[/if]

His cum is unbelievable. It comes out like water from a pipe, only warm and gooey inside you. Your belly expands from the erupting beast-spunk, filling out into an idol of perverse fertility. One of your hands reaches over to cradle it, feeling your increasingly gravid dome swell until the edge of the minotaur’s flare is no longer visible. Torrents of white pour out from your lips. The scent of his alabaster cream is so strong that you feel dizzy - or maybe that’s all the druggy, narcotic-laced bullspunk soaking your insides. Either way, it’s a fantastic rush completely at odds with your spooge-gifted immobility.

The Minotaur King’s touches fall away the moment your belly stops inflating. The poor brute has passed out, literally fucked into unconsciousness by your teasing and subsequent ride, and while his cock doesn’t go soft in the slightest, his flare does shrink down, allowing your body to slowly vent a tide of animalistic sperm. Once you are no longer encumbered by your own inflation, you doggedly rise, dragging your [vagina] off the rigid cunt-buster with agonizing slowness.

You nearly don’t make it. You’re all dizzy from the minotaur cum and multiple orgasms, and the crossing over three rings and a flare nearly takes you back to the peak. When the fat head finally pops free from your labia, you breathe a ragged sigh of relief and tumble off[if (isBiped())], [legs] akimbo[/if]. The artificial euphoria this has brought you makes it difficult not to crawl over to the nearest incubus and offer your body up, but you still have to deal with Lethice. Maybe you can make her lick the drippings from your slit after you take her down.

With that fantasy firmly in mind, you stand up and fix your [armor]. You can still do this, right?[do fx sexReward("cum", "Vaginal")][do stat lust += 5][do fx createStatusEffect("MinotaurKingsTouch", 0, 0, 0, 0)][if ((todo("player.isGargoyle()") && perk.GargoyleCorrupted))][do fx refillGargoyleHunger(60)][/if][do flag MINOTAURKINGS_TOUCH = 1][do flag MINOTAURKING_FUCKED = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.titfuck_cowslut"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:335"
todo: 0
---
Forget that beefcake; there’s a primo slut close at hand with a set of tits that’d be worth damnation to fuck. It’s a good thing Lethice is giving you this chance to sate yourself. You might have had to risk giving them a good fucking even if she didn’t. Pulling [oneCock] out of your [armor], you advance on the fallen slut, feeling momentarily sorry for her.

Excellia is barely conscious. Her pussy is gaped wide open and still drooling her master’s excess spunk. Her eyes are glassy and a little unfocused. When you climb atop her though, she manages to smile at you and grab hold of her boobs. The touch alone sends her into a moaning fit with her eyes half rolled back and her tongue hanging out. Her tits are *sensitive*. You aren’t sure if she’s naturally a perfect tit-fuck-slut or if it’s an effect of her master’s druggy cum, but it really doesn’t matter to you.

The quivering cow moans once you place your [cock] into her canyon-like cleavage and props her tits up with her elbows, sealing you inside the mountains of mammary flesh. Her fingers nearly disappear into the soft pillows, squeezing jets of uncontrolled milk from her chocolate-brown nipples. Remembering what it did to your fallen foe, you avoid drinking it yourself, letting it cascade back over the bouncy tits and into the oh-so-pleasant crevasse between.

Her milk isn’t a perfect lubricant, but it slickens her skin enough to let her milky mounds glide across your [cock] almost as well as a sodden pussy. Ever the slut, Excellia moves her enormous tits for you, sliding them back and forth along your length with a gentle but  arousing rhythm. The real delight is in the show this motion provides, jiggling her melons delightfully, allowing you to enjoy the play of light across their gleaming curvature.

You twitch in her velvety embrace, and Excellia manages to smile.

The slut is loving this even more than you are, no two ways about her. Her full lips are almost always parted by moans. Her face is flushed. Heck, she’s still squirting milk. The flow is stronger when your cock is fully embedded in her chesty embrace, pressing back against the fluid-reservoirs in countersync to her busily kneading hands. A body like this... it’s made to be fucked and used. No wonder the Minotaur King claimed her as a concubine.

No more. As of this moment, she’s yours to enjoy. Your’s to climb on board and ride until you’re milked of every drop. When your [cockHead] clears her cleavage, Excellia even remembers to suck it. She doesn’t always. Sometimes her lips are busy releasing a joyous moo or inarticulate screech of bliss, but most of the time, she’s all too happy to wrap her gold-gilt lips around your [cock].

Wait... gold lips? Like the harpies?

Desire wells up inside you potent and uncompromising. No wonder your opponent was always rock-hard. Your own dick throbs angrily against the pillowy embrace of the cow-slut’s tits. delirious with the need for release and yet craving nothing more than endless breeding by the nearest female. Fuck!

You grab hold of one of her horns and pin her head back before she can dose you with any more of her arousing drug. You’re going to win this, and you can’t do that if this slut gets her lips on you again. Pinching one nipple, you cut off the flow of milk and begin to powerfully thrust your way between her sensitive breasts, rudely plowing Excellia’s tits with no considerations for her enjoyment.

It doesn’t matter. The moment you start to use her more aggressively, you can actually hear her slutty slit leaking onto the floor behind you. She’s clearly used to being used and abused like this. Maybe she even enjoys it. You pinch a nipple and listen to her scream another moo of delight, then you grab hold of the other and repeat the action. Whenever she seems to be considering going for your cock again, you pinch down on both sides, denying her with nothing more than her body’s own too-raw sensation.

You lose track of how many times the eager fuckslut gets her rocks off, but you’re not far yourself. The residual effects of her lipstick are a constantly rising crescendo of erotic energy inside you, to say nothing of the delightful squish of her tits on your [cock]. Howling in delight, you redouble your pace, determined to wring every ounce of pleasure from this slut’s whorish boobs. Her broad, cow-like tongue is hanging out in a blissed-out expression. You wonder if you can paint it white.

When you go off, you slam yourself home and savor the tight, titty-squeeze, squirting thick ropes of jizz at your target.[if ((cumQ() <= 500))] Most fall short, but one daring squirt manages to coat Excellia’s tongue.[else][if ((cumQ() <= 1500))] Most manage to fall on Excellia’s tongue, painting it a nearly white save for a few off-color splotches. The rest puddles in the nape of her neck, giving you time to enjoy the cow-print tongue you’ve created.[else] Excellia’s tongue never stood a chance. You cover most of it in the first shot alone, pouring much of the rest down her throat. Bits of sperm fleck her cheeks, and a deep puddle forms at the nape of her neck, complete with dribbling tributaries along her collarbones.[if ((cumQ() >= 5000))] And her breasts? They’re basically white save for their peaks.[/if][/if][/if]

Regrettably, you’ve got work to do. You extricate yourself from the cum-and-milk splattered cow-girl and stand up, regarding the awaiting demoness.[do fx sexReward("milk", "Dick")][do stat HP = maxHP()][do flag MINOTAURKINGSSLUT_FUCKED = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.sloppy_seconds"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:370"
todo: 0
---
Why resort to making use of the brutal minotaur when there’s a puddle of wet trollop so close at hand? It’s a good thing that all the spunk leaking from between her legs actually smells[if (perk.MinotaurCumAddict)] wonderful[else] sort of... nice... sexy even[/if], or you might have had second thoughts. Her creampied honeypot ought to feel like teflon-treated silk against your [cock [$ (biggestCockIndex() + 1)]]. It glitters in the flickering, bedroom light of Lethice’s throne room, beckoning you to plunge inside and see just how good it will feel.

*"Hrmmm, again?"* Excellia dreamily coos, lifting her ass up into position. *"...yes sir, I’m always rarin’ for a fuck."* She happily sighs and wiggles her ass in your direction, completely unaware that you’re the one advancing toward her ass with a aching cock[if (hasBalls())] and [$ balls()] balls full of cum[else] and a load of backed-up cum[/if]. You don’t see much point in correcting her, not when she’s presenting so enthusiastically. Grabbing hold of her tail, you yank her into position, positioning your [cockHead [$ (biggestCockIndex() + 1)]] just outside the cream-drizzling gates of her cunt.

Excellia moans, *"So gentle, Lord! Please, don’t make me wait!"*

Savagely tugging on her tail, you bury yourself into well-stuffed quim, unable to believe that this passes for gentle in the service of the Minotaur King. Each[if (hasBalls())] ball[else] ass[/if]-slapping impact ripples through the plush cow-slave’s derriere like waves through a pond. She exhales blissful little moos, pushing back against you to the same tempo, ever the faithful cock-milker.[if ((biggestCockLength() < 18))] You don’t think she could possibly confuse your less-impressive erection for her minotaur master’s, but she doesn’t give any sign of caring. Perhaps all the minotaur jism stuffed in her twat has left her beyond caring, or maybe she’s just happy to serve a dick - any dick.[else][if ((biggestCockLength() <= 30))] You didn’t think she’d confuse your prick for her master’s, but she’s happily fucking it all the same. It probably stretches her cunt just about as much.[else] You don’t think she could possibly confuse your slab of cock for a smaller sample like her minotaur master’s, but she doesn’t show much sign of caring. Perhaps all the minotaur jism stuffed in her twat has left her so inundated with pleasure that worry is beyond her. So long as she’s split with a massive shaft, what’s the difference?[/if][/if] You can see why the overgrown beast-man keeps her around.

The quivering cow-slut’s cunt is fucking magic too. It feels like her muscles are pulling you deeper with every thrust, coaxing your [cock [$ (biggestCockIndex() + 1)]] to sprout another inch if only to better fill. Gods, you’re getting harder and harder. She feels so damned good that it’s making your head spin, making it impossible to do anything but grab hold of her ass and squeeze like your life depends on it. At this moment, bereft of anything but the sinful squelches emanating from Excellia’s too-moist muff, you feel like you love her, or at least her pussy.

Fuck, you could love almost anyone right now. If the crowd around you wasn’t composed of soulless abominations, you’d probably love them too. You knead her ass some more, watching it give beneath your fingers. Your digits nearly disappear into the cushy, fuckable asscheeks, and you grunt in approval. It’s hypnotic. You’re still fucking her, of course. You couldn’t stop if you wanted to, but there’s a strange disconnect between your hips and the rest of your awareness, like there’s so much pleasure that you’ve gone with numb it.

Arcs of electric bliss hum and sizzle through your [cock] from second to second, popping in starbursts behind your eyes that make it hard to focus on anything but the swaying ass in front of you. You ravage Excellia on autopilot, groaning in delight as realization finally dawns on you - all the minotaur cum inside of her is affecting you, somehow. And there’s so much of the stuff! Creamy white blobs slop out whenever you pull out or thrust in, but there’s always more inside her to bathe your member, cocooning it in layer after layer of narcotic aphrodisiac.

Part of you wants to stop, but that part of you is getting smaller with every thrust. This is wonderful, the raw, almost feral feeling of an athletic fuck unbounded by civilization or decency. Excellia’s pussy was designed to glove your [cock [$ (biggestCockIndex() + 1)]] perfectly, to match its ravenous thrusting with a sordid massage. Faintly, you hear cheering and the greedy slut begging for more. She wants you to cum inside of her; you can tell. Everything from her body-language to the pitch of her delirious voice is begging you to feed her overactive ovaries their second meal of the hour. Her body is ravenous for cum, even when she’s so stuffed with it that it won’t stop pouring out.

You need to get off more than you ever thought possible. Logically, you want this over quickly so that you can fu- face Lethice in all her naked glory. You bet you’ll even get to squeeze her tits at least once before you take her down... Those purple orbs beckon for your fingertips. But then there’s the ecstatic undulations wreathing you in fleshy heaven, caressing your nerves with individualized attention, playing your body like a harp. How could you possibly want this to end? You’ve grown so addicted to this pleasure in such a short time that ever leaving it seems an alien concept to your cunt-obsessed mind. You want to fuck this pussy *forever.*

The light shimmers across Excellia’s sweat-shined ass hypnotically from the hard-fucking you’re giving her. You swat it, just to watch it ripple - and to feel the way Excellia clenches down around you, her voice lilting into an almost musical, blissful moo. It’s fascinating, how her body reacts to your thrusts, the way she seems to wrap her whole self around you. You barely register than you’re panting or that your [cock] is hard enough to cut diamonds.[if ((cockTotal() == 2))] Your other penis is enjoying sliding between her perspiring thighs almost as much.[else][if ((cockTotal() > 2))] Your other penises are enjoying sliding between her perspiring thighs nearly as much.[/if][/if]

It isn’t desire that brings you off. It’s your body’s simple, biological imperative to breed. No matter how much you may want to endlessly rut against this avatar of fertility, your body eventually reaches the point where the cum it’s churning out is too voluminous to contain any more. The upwelling of your seed triggers blissful contractions inside your body, and like the flipping of a lightswitch, you’re abruptly cumming, spewing your load into this living spooge-sinkhole.

Excellia moos ear-splittingly loudly, clenching down on you as you climax, sealing your rapidly ejaculating load inside herself.[if (hasKnot())] There’s not much point in it; your knot does that much and more, trapping your load inside as effectively as the remainder of the Minotaur King’s.[/if] Your[if ((isBiped() || isTaur()))] [legs] wobble[else] [leg] wobbles[/if] weakly beneath you, dumping you and your jiggly concubine to the floor mid-orgasm, but it doesn’t slow your ejaculation in the slightest. You feel like you could keep cuming forever, clenching and releasing, feeding wave after wave into the happily mooing bovine temptress.

[if ((hasKnot() && (cumQ() >= 5000)))] Excellia’s belly bulges into an exceedingly pregnant state, stuffed with so much of your cum that she looks nine months pregnant and then some. Her belly button pops out just before you finish squirting into her, diluting the bestial brute’s druggy load with the seed of a Champion.[else][if (((cumQ() >= 5000) && !(hasKnot())))] Excellia’s muscular control is no match for the sheer virility of your load. The gates of her cunt give out in short order, releasing a flood of Champion-diluted minotaur spunk onto the ground. She whimpers and cries out in ecstasy, driven to the peak again and again by the continuous flooding of her womb with your seed.[/if][/if]

Pivoting on your prick, dragging her velvety dicksleeve in a delightful 180 on your length, Excellia crawls atop you, still shaking. Her pussy is still squeezing and clenching down around your [cock [$ (biggestCockIndex() + 1)]], keeping your attention focused solely on the itch between your thighs. Your overstimulated crotch has no choice but to climax once more, orgasming to the insatiable mynx’s demands. There’s not much to left to give her, but that doesn’t stop you from writhing in ecstasy, or groping her tits in wild excitement.

You aren’t sure how many more times you give it to her, but by the time you finally manage to extract yourself from her wanton lips, the Minotaur King has been dragged into the crowd.

Lethice looks bored, drumming her fingers on the edge of her throne. Time to deal with her.[do fx sexReward("saliva", "Dick")][do stat HP = maxHP()][do flag MINOTAURKINGSSLUT_FUCKED = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.hail_to_the_king_baby"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "minotaur_king_scenes.gurglegurgle"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:425"
todo: 2
---
[if (!(0))]Your determination burns away in the fires of your desire, nothing against molten need burning through your brain. How could you ever resist this magnificent beast? His magnificent cock is so big... so hard[if ((todo("mk.orgasms") > 0))]... so wet with the juices of his slut[/if]. It fills your vision and your thoughts. It would be so easy to bend over for him, to lift your [butt] up in the air and wiggle it in his direction until the big brute forced himself on you. Gods, he could stuff you so well. It’s be so perfect, him inside you, the head of his gigantic monster-cock clearly outlined on your belly.

*"Are you giving in already?"* The minotaur king grabs hold of your head, nearly enveloping your entire skull in the palm of his head. *"No matter how well they fight, they all wind up like you. If you could see yourself right now... you’d want to fuck you too."*[else]You’ve been beaten. Staying upright has become an almost impossible task, and the idea of fighting little more than a pipe dream. Still wobbling in place, you look up in time to see the brute approach, laughing jovially.

*"There we go. Just accept it."* The minotaur king grabs hold of your head, nearly enveloping your entire skull in the palm of his head. *"You fought well, for a human, but you don’t need to fight any more."*[/if] He drags you up against his crotch, smearing his sweat and sex-soaked balls against your face. It feels thick and oily on your cheek but smells like getting fucked bareback until your eyes roll back and your tongue lolls out.

You wanted to fight this, you’re sure. You didn’t come here to lean against his comforting warmth and breathe in more of his salt and tang musk. Powerful veins bulge against your forehead, and pre-cum drizzles down into your [hair]. There’s no escape now. No matter what you do or where you go, that scent is going to cling to you. The scent of royal... powerful cock. Girls will drench their panties just from being close to you, and you’ll never be able to think of anything else. The next breath you take is punctuated by a whimpering moan.

His cock drags past your temple to your cheek as the King lifts you higher. Your lips brush the edge of his meaty shaft, and your tongue snakes out unbidden. *Just a taste*, you tell yourself. *Just a taste.*

Pre-cum, sweat, and skin blend together into an ambrosial feast. Your taste buds are overwhelmed by the flavor. Torrents of red-hot, chemically-assisted pleasure seem to wash your other senses away, leaving you little more than a wiggling tongue and a hungry, empty mouth. How much better would it be to capture the tip? Would you forget the shame of your defeat? Could you live the rest of your life like this, wiggling happily on the end of a royal rod?

Only one way to find out.

You push back against the hand holding you back, grabbing hold of the oozing cock in both hands to pull the blunted tip to your mouth. Spongy flare brushes your lower lip, glazing in a layer of spunky cockdrool. Rather than lick it off, you leave it there and open wide, letting the lubricating juices do what they were meant to do: help ease a dick into a too-small hole. Just getting the tip inside has your jaw aching and your mouth stretched into an impossibly slutty ‘O,’ but once you get past that, the going gets easier.

*"Atta [if (gender() != 2)]boy[else]girl[/if],"* the triumphant beast-man croons. *"This is where you belong."*

You can hardly disagree. With his cock captive, no pre-cum will be wasted. The freely-spilling droplets have no choice but to slip down the length of your tongue and into your throat, where they can be swallowed. Your head might as well be filled with thick, pink cotton balls at this point, and every swallow, every eager gulp, adds more, blotting out worry and concern. Those anxious thoughts have no room to form, not when your head is so full of cock, literally and figuratively. Just thinking about it makes you want to smile and giggle, but there’s no room for that in a maw increasingly stuffed with phallus.

Whether you’re leaning forward to slide it deeper or the hand on the back of your head is gently but inexorably force-fucking your face is a matter of debate. With a lascivious lick, you wonder why it can’t be both? It takes two to fuck, after all. You open wider, bathing your tonsils in a fresh spurt of the minotaur’s musky gunk, not even flinching when his cockhead flatters your uvula against your palate.[if (((perk.BimboBrains || perk.FutaFaculties) || (player.cor >= 66)))] You’re long past the point of having a gag reflex and glad for it.[else] Miraculously, your gag reflex is completely absent. Maybe it’s too drenched in his heavenly pre to protest?[/if]

Flaring your nostrils, you take in a huge gulp of air, just in time to fortify you before that giant slab of dickmeat blocks your lungs off completely. You tip your head back and lift your ass to straighten your esophagus, the better to accept more of this brute’s gorgeous fuckpipe. It’s just in time too. The moment he senses an opening, he plows right in, distending your throat, packing you full of more cock than you ever imagined possible.

The head of the minotaur’s mighty member flares as it travels through your body, pushing against you with painful urgency. It would probably hurt if he wasn’t practically pissing pre-cum directly into your body, hosing the raw parts of your throat down with more of his heavenly goo. Pleasure replaces pain, and tingles of delight radiate upward from everything between your gut and your mouth. When his flaring tip finally breaches the top of your stomach, you nearly cum on the spot.

No longer feeling the pressure of his expanding crown is an immense relief and accomplishment you feel bizarrely proud of. Your nose is pressed deep into sticky folds of the minotaur’s sheath, your lips liberally slimed with half-dried pre. The tops of his swollen, excessively virile nuts slap your chin as the brutish monarch roars in pleasure. You close your eyes and hum, perfectly content to sit here and vibrate around his cock until he dumps his prodigious load directly into your hungry belly.

You aren’t left waiting long.

The minotaur King lurches forward powerfully[if ((biggestTitSize() >= 5))], jiggling your tits wildly[else][if (hasCock())], making your oozing, half-hard prick[if ((cockTotal() > 1))]s[/if] flail around comically, sliming the floor[else], shaking your whole body with the force of his passion[/if][/if]. His flare somehow grows even fatter, wide enough to be visible through the [skinFurScales] of your belly and hard enough for you to stroke through the intervening flesh.

His orgasm rocks your entire world. The first squirt alone fills your stomach to capacity, giving you a nicely-rounded cum paunch. The second stretches your tummy into gravid obscenity. Your eyes roll back, both from lack of oxygen and the super-sized load of druggy, mind-obliterating minotaur spunk. You barely register the feeling of his cannon-like ejaculations pushing you off his spasming member. You definitely don’t remember opening wide and letting him paint your face and hair in a mask of it.

Everything is too hazy to clearly piece together, just flashes of memories, sensations, and an all-consuming bliss. Excellia’s hands on your [chest], stroking and squeezing, massaging her lord’s copious ejaculation into your [skinFurScales] until you gleam with it. Imps jacking off high above, mixing their tainted spooge in with the pure love of your majestic master. Lethice may have even fucked your ass. Somebody definitely did.

<<<SCENE>>>
---
id: "minotaur_king_scenes.gurglegurgle"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:475"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]You wind up being grateful for that half-forgotten assfucking later, when the minotaur King finally lays claim to your other end. That little bit of extra gape and lubrication is enough to help him lodge his humongous pecker deep into your asshole. Just like with your throat, you find him easier to handle than his size alone would suggest, but that does nothing to diminish the obscene fullness occupying your mind.

It’s wonderful. Even when he’s not fucking your ass, he’s rock hard and dribbling, giving you a constant feed of the fluid you’ve fallen in love with. You let him carry you around like that. That’s what you tell yourself, anyway. The big lug would probably pin you in place if you tried to struggle, but you can’t imagine yourself fighting this.

So what if you’re a dick-cozy, mounted on a minotaur’s beastly cock like some kind of trophy? Who cares if sometimes you have to lick out the Demon Queen while being reamed from behind? Everything is great. You never worry about anything, and there’s always someone filling you, fucking you full of liquid happiness.

You smile and request someone fuck your mouth. It always feels better with one in each end.[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "minotaur_king_scenes.leavethem"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:491"
todo: 0
---
You square yourself off at the demon queen[if (!(player.weapon.isNothing))], [weapon] in hand[else], balled fists raised[/if] and reject her offer out of hand. *"[if ((perk.BimboBrains || perk.FutaFaculties))]Ummm, like, I’m not *that* horny. Besides, I can fuck all I want once I take you out, cutie![else][if ((player.cor >= 66))]Oh, come on. If you’re going to give me something to fuck, at least make it something worth my time. How about your ass, after I beat you?[else][if ((player.cor <= 20))]Why would I debase myself in front of you like that? The pure need no such indulgence.[else]Not all of us are as enslaved by our desires as you.[/if][/if][/if]"*[do flag MINOTAURKING_ALIVE = 1][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_king_scenes.dockucocku__smallCockIdx"
npc: "minotaur_king_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "minotaur_king_scenes.dockucockuknotu", "if": "(!(!(hasKnot(\"smallCockIdx\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/MinotaurKingScenes.as:105"
todo: 1
---
With a dick that big and that hard at your disposal... you could do something that some might consider crazy, something with enough erotic potential that it makes your [cocks] even harder than the fuck-scent in the air and the nude, well-endowed figures before you.

The wildly flaring tip of the Minotaur King’s dick is neatly adorned with a nice, big cumslit, one that’s spread wide by pre-cum even now. It’s big enough to be a pussy. Bigger than some goblins’ pussies, you bet, and twice as wet looking. The three medial rings that stud the length between sheath and tip would make great grips for your hands, the better to hold onto while you literally fuck the exotic minotaur-dick. You briefly wonder if those extra rings make such cocks even more pleasurable to ride than[if ((todo("player.horseCocks()") > 0))] a horse-dick like yours[else] the average equine prick[/if], but you discard the thought as irrelevant.

You’ll be the one doing the fucking this time.

You grab the monarch’s masturbating hands and pull them from your prize, a task made easier by his physical exhaustion. He grumbles weakly, but when your fingers make contact, he abruptly goes quiet, realizing that someone else may do him the favor of bringing him off. Little does he know just what you have planned. His jet-black member is slicker than you would have thought possible, coated with layer upon layer of jism. Your hands feel buttery after the briefest contact, like you’ve dipped them in a vat of grease.

His bulging flare and unique anatomy helps you to wrangle the rebelliously twitching boner, aiding you in holding still while you line [cock [$ ("smallCockIdx" + 1)]] up with the dribbling slit. His flesh is hot in your hands, and his free-flowing fluids feel like bathing warm oil on your [cockHead [$ ("smallCockIdx" + 1)]]. You tremble, awash in the delirious desire to thrust it home all at once, to impale this massive beast-cock on your smaller length in one massive stroke.

But you hold back for now, starting by gently easing your [cockHead [$ ("smallCockIdx" + 1)]] into the welcoming embrace of the Minotaur King’s larger erection. He grunts in discomfort at the sensation, weakly craning his head up to watch you, but after a second he slumps right back down on the ground, moaning. He’s too turned on to care that you’re feeding inch after inch of your penis into his own; he’d accept anything that would get him off at this point. What a slut.

You waver momentarily, bathing your [cock [$ ("smallCockIdx" + 1)]][if (hasBalls())] and [balls][/if] in the steady flow of pre that leaks around your dong, savoring this moment for what it is. You might not get another chance to do something like this once you take down Lethice, and you want it to be memorable. Grinning up at her, you mouth, *"You’re next,"* and resume feeding the rest of yourself into your cylindrical fucktube.

The inside is tight, blessedly tight, but so wet that you could probably slide two of yourself in side-by-side and still manage to enjoy yourself. You squeeze down with your fingers the moment you hilt yourself, cranking the pressure up another notch. The defeated beast-man’s heart is hammering, sending rolling waves of pneumatic pleasure through his cock-pussy, massaging you with his own excitement.

Feeling generous, or at least turned on enough not to care, you catch some of the drooling pre in your hand and slather it over the hulk’s glistening prong. A beast like this deserves to be rewarded for being so complacent, so you begin to fuck him and stroke him, working him to a simultaneous beat, stimulating his gigantic cock from inside and out. You swear, the sweltering fuck-tube is getting warmer, or at the very least wetter, like your [cock] could just melt into a puddle of ecstatic bliss.

Or maybe that’s just some of the royal brute’s druggy pre-cum backflowing into your own urethra. It’s hard to tell. You fuck him faster, grunting with the effort, plowing the rigid horse-dick with your own so hard that the cum-slut gapes sloppily when you accidentally pull out. You feed yourself right back in and resume humping, plowing this magnificent-smelling slut for all your worth. He’s so big and so virile, but with your smaller dick inside him, he’s little more than willing whore, desperate to be fucked.

You inhale deeply, filling your lungs with his potent pheromones, riddling your body with corrupted arousal as you pass the point of no return. You’re going to blow inside this beast-man’s cock and backfill his balls with a spunky surprise. There’s no avoiding it. Orgasmic pleasure is flooding your mind, demanding your hips slap hard into the blunted tip of your fuck-toy, urging you to impregnate the wet-and-willing orifice you’ve been presented with.[if ((cumQ() <= 500))]

You cum in one moment of pure, beatific release, unloading every drop of spunk directly into the minotaur’s urethra. His face screws up from the feeling of foreign fluids flowing backwards through his body. You can only imagine where your jizz is flowing, what parts of the minotaur’s body is being assaulted by sperm. You hope some made it to his bloated balls.[else][if ((cumQ() <= 2500))]

Impregnate is a mild term for what you do. You flood the powerful monster’s most masculine places with thick spurts of your virile cream, spending it so deeply in his body that it has nowhere to flow but deep into his form. You swear you even see his balls bulge slightly. Still blissed-out and squirting into him, you heft one of the swollen orbs and feel it twitch an influx of new, fluid weight.[else]

You cum like a firehose, spraying a deluge of sticky spunk straight down the minotaur’s cock. His body may have been ready to expel such flows, but never to take one in. He grunts in what you take for discomfort and stares in horror at the bulges of fluid disappearing into his sheath, spreading through his body and collecting in his balls. You can actually see his nuts swelling up with all the pumped-in sperm, absolutely bloated with the fruit of your loins. Hefting one, you feel the extra fluid slosh as you fill it, marvelling at your own virility.[/if][/if][if (!(hasKnot("smallCockIdx")))]

Satisfied at last, you pull out with lurid ‘schliiiick’ sound. A few of the assembled demons clap and catcall, but most surprising of all is the monarch’s own roar of bliss, followed shortly after by his powerful hips lifting up off the floor. The well-fucked horse-cock erupts like a long-dormant volcano, spraying jizz from its sloppy, stretched slit until minotaur spunk is raining over the assembled crowd. Many of the demons immediately fall into fucking one another, but you have the good sense to avoid the bulk of it.

Again and again, those powerful, shaggy hips lift, and each time, more cow-cream explodes into the air, mixed with something else. Something better. Champion cum. Excellia is revitalized by erotic monsoon and manages to climb on top before he finishes, riding him like the bucking bronco that he is.

Neither of them will be standing in your way any time soon. Time to deal with Lethice.[do fx sexReward("cum", "Dick")][do flag MINOTAURKING_FUCKED = 1][do goto @camp][/if]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.fuck_up_the_gardener"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "End Her", "goto": "succubus_gardener_scenes.end_her"}, {"label": "Leave", "goto": "succubus_gardener_scenes.leave_her"}, {"label": "Fuck Her", "goto": "succubus_gardener_scenes.tenta_fail__1_True"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:26"
todo: 0
---
The succubus drops to her knees, grabbing a tentacle and thrusting it into wanton sex forcefully enough to make you wince. She doesn't seem to mind, in fact, her lips spread into a wordless 'o' of pleasure as she begins rocking back and forth atop, lost to her own lusts. She's in no state to stop you from moving on. Hell, she's probably going to be busy with the tentacles for a long, long time. You suppose you could try and put her mouth to use, but there are a LOT of tentacles awfully close. It might be best to move on or end her quickly.

<<<SCENE>>>
---
id: "succubus_gardener_scenes.tenta_fail"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:42"
todo: 0
---
[do flag D3_GARDENER_DEFEATED = 2]There's no way you're going to pass up an opportunity to put a succubus's lips to use. Pillowy[if ((0 < 0))] cunt-kissers[else] cock-suckers[/if] like those are one in a million.[if ((flag.NUMBER_OF_TIMES_MET_SCYLLA > 0))] Perhaps Scylla's ruby mouth could give her a run for her money, but there's only one way to be sure.[else][if ((fn("dominika.fellatrixSucked") > 0))] Perhaps Dominika's all-consuming mouth could give her a run for her money, but there's only one way to be sure.[/if][/if] You grab hold of the blubbering slut by her curled horns, admiring the way the tentacle-juice on her lips shines in the light, and pull her against your crotch, pressing her against[if ((0 >= 0))] [oneCock][else] your [vagina][/if]. She eagerly goes to work, moaning from the attentions of the tentacle down below, and licking with such fervor that you'd think this is what she wanted all along.

Rocking your [hips] to the pace of her short, frenzied lips, you lose yourself in the moment. Here in the garden with a succubus to serve your every whim, it's easy to just stop and enjoy the little things in life. Lethice can sit on her throne for the few minutes it will take you to[if ((0 >= 0))] blow a wad down this slut's throat[else] cream yourself on this slut's face[/if]. None-too-quiet slurps hang in the steamy air, accompanied by your own [if (gender() != 2)]grunts[else]coos[/if] of enjoyment. You reach down to cup one of her breasts, ignorant of the shadows creeping nearer.

A flash of green obscures your vision for a moment. Before you can react, it has looped around your neck as strongly as a bar of iron and is pulling back, dragging you to the ground while your muscles are still focused on limply thrusting forward. It presses you flat, and in spite of your struggles, a dozen similarly powerful tendrils emerge. They wrap your limbs up in pale green cocoons of squirming plant life. The only parts of you remaining exposed are your crotch and your face, but even the latter has narrow bands encircling it, holding you still.

The lusty demoness, still fucking one of her pets, looks dumbly in your directly, her gaze somewhat vacant and her jaw slackened. You can see the tentacle in her sopping wet cunt pulsating, and rivulets of sappy moisture are running from her over-engorged looks. She doesn't seem to be in any state to take advantage of you, but then again, she doesn't need to. A large, orange tentacle is hovering above you.[if ((0 < 0))] Its outline is clearly phallic, but how could such a huge thing ever fit inside you, let alone anyone?[else] Its tip oozes lubricants, but the gaping pussy at its tip is big enough to hold six minotaurs' monster-cocks.[if ((cockLength(0) < 36))] How could you ever hope to fill it?[else] How long were they preparing this for you?[/if][/if][if ((0 < 0))]

The new arrival descends towards your already well-lubricated pussy, dripping neon orange goo as it goes. Where the stuff lands on you, you alight with raw, deviously pleasurable sensation, particularly on your pussy lips. They burn with raw, unfiltered sensation, both pleasure and pain all in one. Then, that column of pulsating, phallic meat presses down against you, too fat for any normal pussy to take, and yet somehow, it's ramming itself into you. You spread to accept it... and then spread some more, blossoming.[/if][if ((0 < 0))]

You can feel your entrance giving around the girthy monstrosity with each passing second. Wider and wider, your flesh opens up. It feels so big that you wonder if you're going to rip in half, but there is no discomfort, only the pleasure of accepting its tumescent, inhuman length. You groan as your own fluids make themselves known, soaking your gaped lips in girlish cum. There's no way that you should be able to take this, let alone enjoy it, but you are. Oh gods, how you are!

You can feel your belly moving, stretching around the thick intruder. You wish you could look down, to see it outlined in your body, but your head is held fast. It pushes deeper, and finally, you feel as if you're reaching your limit. Somehow, that huge tentacle must know, because it stops right there and reverses direction. It yanks out far faster than it thrusted in, and you're left ultimately and completely empty. The feeling of cool air inside you is alien... uncomfortable, even. You don't like it. In dawning horror, you realize just how empty you feel, and how badly you need that tentacle inside you.

You cum when it thrusts back in, loosening you further, moulding your twat into the perfectly shaped receptacle for its unending, monstrous needs. Gushing, your pussy gratefully clings to its massive, orange-colored master, getting more and more elastic with every second. Your eyes roll back around your third cunt-clenching climax. You miss the sky vanishing behind clouds of green, writhing stalks, but at least you'll never miss that feeling of *fullness* ever again.[do goto succubus_gardener_scenes.tenta_fail_ii][else]

That monstrous, hungry-looking pussy wastes no time in descending towards your [cocks].[if ((cockLength(0) < 12))] The ease with which you slide inside is no surprise, given the disparity in size.[else][if ((cockLength(0) < 30))] The ease with which you enter is no real surprise, given that even your bloated length[if ((cockTotal() > 1))]s are[else] is[/if] small by comparison.[else][if ((cockLength(0) < 48))] You slide in with ease, perfectly matched to the hungry fuck-tunnel in size.[else] Sliding in must take quite the effort. The orange-hued twat is drooling around you, slowly working down an inch at a time. It takes all of you, even if it has to stretch beyond all reason to do so.[/if][/if][/if] It feels good, better[if ((cockLength(0) < 12))] than a giant that looks that loose should. You'd swear it was tight little twat from how firmly it's squeezing you![else][if ((cockLength(0) < 30))] than you had thought at a glance. Not only is it the perfect size, but it seems to hug and touch every part of your maleness[if ((cockTotal() > 1))]es[/if] just right.[else][if ((cockLength(0) >= 48))] than you would expect given how tightly-stretched it looks. You'd think it'd be pressing down painfully, but it feels tailor made to take you instead.[/if][/if][/if][if ((cockLength(0) < 30))]

Glowing orange goo leaks from the oversized slit in thick beads. You briefly wonder what purpose the odd coloration could serve when the feeling of your cock[if ((cockTotal() > 1))]s[/if] stretching answers. It's making you grow bigger, somehow! The sensation is akin to stretching long-dormant muscles... an subtle flexing of unrealized potential that makes you aware of just how much you can do, or in this case, how big you can get. Your vision swims as your body works to keep up with the sudden change, and you close your eyes to keep from sicking up.

The tentacle starts sliding up and down. At first, it's motions are slow and languid, giving you plenty of time to feel the supple slickness of its interior texture against you, but as your mass increases, so too does the speed of its up-and-down pumping motion. Even when it's pushing down, it somehow maintains a gentle suction that the velvety walls are tight against you, allowing you to subsume yourself in slippery cunt. The bigger you get, the better it feels. You aren't sure whether you're simply feeling more and more pussy at once or if you're somehow getting more sensitive, but it's enough to make your eyes roll back and your [cocks] practically piss pre-cum.

Whimpering from more ecstasy than you know what to do with, you feel yourself surge in size again. It's impossible to tell just how big you've gotten with your view forced to look straight ahead. All you can be sure of is that it's getting bigger, and you're feeling a LOT of pussy. By comparison, the dozens of other tentacles surrounding you are barely there. It's like your cock[if ((cockTotal() > 1))]s are[else] is[/if] the only part of you worth feeling, and the rest of you is just floating in a void - a sensation that strengthens with every inch of length and girth that you gain.

Cumming almost comes as a surprise to you, but there's only so much pleasure a body can receive before it helplessly and completely cumming, spraying thick wads of jism into the tentacle's hungry folds with instinctive convulsions. Every squirt leaves you a few inches longer and a good deal thicker. Only after emptying every ounce of cum from your [balls] does the feverish expansion finally halt.

Unfortunately, the sensations don't. Even though the tentacle has stopped moving to digest its meal, you're still hyper-aware of the feeling of its slick folds against you. There's enough sensitivity in your enhanced package that unmoving pressure is giving your nervous system more feedback than your old dick's most vigorous fuck. The glowing, orange goo wasn't just making you bigger! It was stimulating nerve growth in your [cocks], making you so sensitive that you can't help but stay hard, even after cumming.

A few seconds later, the tentacle starts its slow, up-and-down stroking. You moan, giving a nearby vine the opening it needs to force itself into your mouth. It's tough to notice or care compared to the cacophony of signals coming from your crotch. Even your vision seems wasted and useless, the tactile resolution of your dickskin many times greater than your eyes' meager output.[do goto succubus_gardener_scenes.tenta_fail_ii][else]

Glowing orange goo leaks out around your base[if ((cockTotal() > 1))]s[/if]. That must be what passes for the tentacle's girlcum. It feels like normal lubricant, at least. It doesn't burn or numb you, and it certainly doesn't seem to be making you grow anymore. Wait... you close your eyes and focus on the feel of it. It's... it's better than normal lubricant! You're not sure why or how, but it feels subtly slicker than a normal pussy, and not in a bad 'no friction' kind of way. Every fold and silken caress still rubs your nerves just right. How can it be so slick and yet so powerfully soft and gripping?

The inside of the tentacle contracts slightly, yet the accompanying pleasure is anything but slight. It feels like the whole world tightens against your [cocks], cradling them in cotton softness girded with velvet silk. You moan and cum, flooding the tube with the creamy goo of your release. Your body tries to thrust, but you're held completely immobile, forced to climax to the tentacle's tune. The ropes of pure pleasure are soon squirting to the timing of the gloriously textured fuck-tunnel, and it is only when your orgasm ends that you realize what the orange goo is doing to you; it's making you more sensitive.

You don't go soft after you finish squirting. You don't even get to catch your breath. The orange channel might be holding still as it digests your load, but your dick[if ((cockTotal() > 1))]s are[else] is[/if] still getting more sensitive. You don't even need motion for the clutching walls to arouse you anymore, and once it starts moving... you're not sure you'll be able to handle it.

A few seconds later, you find out that you can't handle it when the tentacle strokes you. The wave of skittering, electric pleasure overloads your mind, and breakers for your consciousness shut it down while your dick[if ((cockTotal() > 1))]s throb[else]throbs[/if], loving every moment of it.

Sometime later, you come to in between orgasms, surrounded in green, but there is so much sensory data coming from your crotch that your eyes might as well be blind by comparison. You marvel at this new life and wonder if you'll ever tire of admiring the texture of these walls. The next orgasm blasts those thoughts away, answering the question for you. Raw, unfiltered pleasure. That's what matters to you now.[do goto succubus_gardener_scenes.tenta_fail_ii][/if][/if]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.tenta_fail_ii"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:145"
todo: 0
---
You're held in the garden, overwhelmed by your own senses, and brought to nirvana ceaselessly. The demons never even try to free your fate, held captive as you are by one of the eldest tentacle beasts. You spend the rest of your life feeding it, incapable of focusing on anything but your own feelings of ecstasy.[do fx gameOver()]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.end_her"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:154"
todo: 0
---
You circle behind her and put and end to her evil while she is busy with her pet, then turn to walk away. When you look back over your shoulder, her body is gone. Nothing remains but an empty pathway.[do flag D3_GARDENER_DEFEATED = 3][do goto @camp]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.leave_her"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:166"
todo: 0
---
Figuring that the succubus's pets can keep her busy indefinitely, you turn away. A shriek of pleasure draws your attention back, and you turn in time to see dozens of coiling, leafy masses encircling her every limb, bodily carrying her into a wall of twisting, leaking cocks and pussies. Her orifices are stuffed with pumping lengths that froth with spit and girlcum, and her eyes, equal parts alarmed and aroused, widen before disappearing into the forest of green.[do flag D3_GARDENER_DEFEATED = 1][do goto @camp]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.fem_genderless_loss"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "succubus_gardener_scenes.fem_genderless_loss_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:192"
todo: 0
---
You drop to the ground, defeated and degraded[if (0)], not even able to push your bruised body up onto its [feet].[else], too turned on to try and stop your hands from diving into your needy crotch.[/if]

*"Fallen already? Has the once mighty champion finally lost herself to the corruption of this land? Who would have thought that the one to[if ((flag.FACTORY_SHUTDOWN == 2))] destroy[else] shut down[/if] our factory would fall to a simple succubus and her lowly garden?"* She strides over to you, hips wiggling in pleasure, and kneels alongside you, running her hand over your abdomen like a girl handling a new pet for the first time. *"You're going to be so useful in my garden!"*

Her garden?[if (!(0))] You cast a furtive glance towards the writhing vines.[if (hasVagina())] Your underthings were already swampy with need, but the sight of watching those eager vines squirm elicits fresh trickles of lube to course down your [legs].[else] You were already horny, but you find yourself wishing you had a pussy, just so you could take even more of them inside you.[/if][else] You cast a worried look towards the writhing vines. They seem so eager, yet they hold back for now, perhaps waiting for their mistress to finish. No... you can't go down like this![/if]

Gently removing your [armor] a piece at a time, the succubus coos, *"Are you looking forward to it yet, [name]? Being wholly, totally embraced, every hole filled with pulsing, eager lengths?"* She strokes your cheek in a gesture that you would mistake for affection from anyone but a demon.[if (hasVagina())] Against your better judgment, you're starting to get wet from the promises of her words. You know you're being given to a neverending hell of sexual stimulation, but you can't stop your body's libido from responding to the idea.[/if] *"Yeah, you want it, doncha?"* Slim fingers deftly press at your[if (!(hasVagina()))] bare crotch, sinking into a crease that didn't exist a moment before. Her skilled touches and dark powers mold your body like a sculptor's clay, crafting a magnificent cunt on your crotch while simultaneously bringing it to a dripping wet state.[do fx createVagina()][else][if ((wetness() <= 2))] moistening[else] soaked[/if] crease, and it's all you can do not to cry out and thrust back against her.[/if]

The succubus idly toys with your [vagina], sometimes rubbing her thumb[if (hasBalls())] across your [sack],[else][if (hasCock())] across the underside of your [cock],[else] against your [clit],[/if][/if] confiding aloud, *"To be honest, I'm a little jealous of you."*

Her fingers dip deeply into your slickness, and you moan in answer.

*"You're going to get to go to a place where there is no worry... no angst... just... pleasure."* The last part escapes her lips as a breathy whisper. *"No worry or fear either. I've watched them take other slaves. It's like watching a master bard strum on his favorite lute. Instead of deft fingers across taut strings, it will be slippery tentacles coaxing every ounce of bliss from your nubile form."* She sighs. *"Oh to be free of my obligations. I would join you in a heartbeat."*

A whimpering, *"Yes,"* squeezes past your lips as you arch back against her palm.

Smiling sadly, the succubus pulls her fingers away. A web of your own clear lubricant hangs suspended between her fingers and your moistened box for a moment, then snaps. *"You're going to be a wonderful mother my for pets, I just know it."* She loops an arm under your shoulder and lifts you to your [feet]. *"Now, lets get you what you want, dear."*

You're led up to the very edge of the wall of vines. The writhe and twist against one another, in constant, aching motion, signalling their feverish want for you, but they hold back all the same. Their mistress has certainly trained them to act like gentlemen... for now at least.

Suddenly, the supportive arm vanishes, and you're pushed forward, falling straight into the mesh of vines....

<<<SCENE>>>
---
id: "succubus_gardener_scenes.fem_genderless_loss_ii"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:251"
todo: 0
---
Your fall doesn't take you very far. A cushion of interceding plants stops you long before any harm could befall you, holding you nearly horizontally above the rich, loamy earth. There's a bit of a salty-sweat scent in the air. You can't quite identify it, but then again, you don't really have time to. Bands of floral flesh are circling around your arms and [legs]. They aren't constrictive. As a matter of fact, they're kind of comforting - like being surrounded in a lovers arms. Of course, these arms conform perfectly to your flesh, pressing down on you from all sides.

It grows dark as the tentacles adjust to your presence within their midst. Those not actively engaged in sliding across your [skinFurScales] are straightening once more, blocking the light and warmth of the sun out for what is perhaps the last time. Bands of slick, wet plant roll across your shoulders and [chest], enveloping them much like your limbs a moment before. A narrow band slides over your collarband and worms around your neck into an impromptu collar, tight enough that it's impossible to ignore but loose enough to allow you to breathe.

Wetness drizzles your [vagina][if (hasCock())] and [cocks][/if] with foreign wetness. The vines' lubricant is surprisingly warm on your skin, and the feeling of rivulets of it running down the crack of your [butt] and over your [asshole] is surprisingly pleasant.[if (isBiped())] Your [legs] are eased open, but who are you to stop them? You're as wet as anything, and if spreading wide is the next step towards scratching your itch, so be it.[/if] Your [clit] must look like a[if ((player.clitLength > 6))] glistening, cum-soaked shaft[else][if ((player.clitLength > 3))] tiny, cum-soaked cock[else][if ((player.clitLength > 1))] swollen, lube-lacquered gumball[else] glistening, pink target[/if][/if][/if] by now. You roll your [hips] as much as your position will allow. Your passion inflamed pussy has thus far avoided the tentacles' affections, though it's the one part that wants them more than anything.

Bands of verdant iron hook around your wiggling hips to steady them. These are not like the soft cushioning bands that bind you elsewhere. Where those are only modestly firm, these are unforgiving bondage. They immobilize rather than guide. Your crotch's squirming is stilled and your need unquenched. A cry of displeasure erupts from your mouth, but it too is stilled, this time by a thick, lip-stretching tendril that locks your jaw open. You can't talk. You can't even hump. All you can do is hang there and drip while your mouth slowly fills.

The taste on your tongue, both of the stalk plugging you and its fluid, is just as salty and sweet as the scent coming from the ground. If you weren't thinking with the achingly empty hole you call a cunt, you might have realized just how cum-soaked the soil is here, but instead, you're swallowing a mouthful of tainted tentacle juice and dripping. The more you swallow, the more your [vagina] drips, and the less capable of rational thought you become. You're a font of girlcum, a drippy, wet sponge of a girl who is going to spill her juices until her fragrant sex enticing someone to give her the filling she clearly needs.

Your [vagina] erupts in a long overdue gout of pleasure, squirting juices into the air as something thick and warm slams past its welcoming gates deep into its cum-starved channel.[do fx cuntChange((vaginalCapacity() * 1.25), true, true, false)] The change from complete emptiness to total fullness rocks the very foundations of you world. There's something so very right about stuffed with cock, crammed full of dick, that you can't imagine existing any other way. Throat bobbing while you swallow, you happily gurgle and relax. Muscles that were coiled tighter than steel springs go slack. There's no need to take action; your gushing hole is finally filled, and the whole of your body is cradled by your inhuman lover's seemingly infinite arms.

Your [vagina] clinges tightly to the girthy intruder. The size of the glistening, girlspunk-stained stalk seems perfectly suited to keeping your lips your comfortably stretched. Perhaps it's all the aphrodisiac-laced spooge you're guzzling, but you don't feel an ounce of pain. Your pussy is incandescent with ecstasy. Letting your eyes drift closed, you voluntarily abandon you other senses in order to focus on the rhythmic strumming of your vaginal nerves. The pleasure is so right... so perfect, that you feel compelled to play your tongue along the tentacle in your mouth and work forgotten, vaginal muscles, trying to say thank you in the only way you're capable of.[if (hasCock())]

[EachCock], long ignored and pulsing ribbons of off-white lust, is snapped up by what feels like a custom-made sleeve. You can hear the noisy slurp of it vacuuming up your length[if ((cockTotal() > 1))]s[/if] over the lurid squishing sounds coming from your cunt, and the two sensations combine into a riot of overwhelming sensory data. You're fucking and being fucked to two different, incongruent tempos and unable to make sense of it in the slightest.[/if]

More cum splatters across the exterior of your womanhood a moment before an enclosure envelops your [clit].[if ((player.clitLength > 6))] It stretches some around the cock-sized button[else][if ((player.clitLength > 3))] It has no trouble handling your plus-sized button[else] Your tiny button seems dwarfed by the tube enveloping it[/if][/if], but that doesn't make it feel heavenly. It gently pulsates around your buzzer, rippling and squeezing, rhythmically whipping electric lashes of sensation into your fuck-crazed body one after another.

The fleshy spear ravaging your honeypot quivers and slows, then thrusts hard enough to rock your body[if ((biggestTitSize() > 2))] and jiggle your tits[/if], pressing itself flat against your cervix before finally exploding, creaming your insides with a thick layer of molten-hot seed. You would groan or whimper if your throat wasn't crammed so full of plantcock. Instead, your eyes roll back under their fluttering lids, revealing a narrow band of white as you lose all control. Your body shakes like a seizure victim's, all except for the muscles down south. They're too busy clenching and squeezing the lengthy intrudor, wringing every drop of lust-imbued cum[if (isPregnant())] to splatter against your occupied womb.[else] to fill your womb, to make it round with life so that others can feel what you're feeling.[/if]

Your girlhoney squirts, splattering over the ground.[if ((wetness() < 4))] You may not normally be capable of such soaking orgasms, but that seems of little concern to you.[/if] You're a fountain of wetness now, fit only for cumming and taking cum in. The thought triggers a second orgasm on the back of the first while the spent tentacle exits.

Another, larger tentacle takes its place, sealing most of the first's load inside. There's no waiting, only fucking and climbing to one orgasm after another. The space between climaxes narrows with each one until your world becomes a constant, irresistible tide of bliss.[do fx gameOver()]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Pet", "goto": "succubus_gardener_scenes.male_loss_pet"}, {"label": "Feeder", "goto": "succubus_gardener_scenes.male_loss_feeder"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:308"
todo: 0
---
You drop to the ground, defeated and degraded[if (0)], not even able to push your bruised body up onto its [feet].[else], too turned on to try and stop your hands from rushing to your crotch. Why bother?[/if]

*"Oooh, has the mighty champion finally fallen? To think, the one who wiped out our factory installation would fall prey to simple tentacle shrubs and a lowly succubus."* She strides over to you, her hips wiggling with pleasure. Her foot presses down on your crotch, rubbing your [cock] through your [armor], her eyes twinkling as you writhe at her touches. *"Hmmm... would you rather be my little pet doggie? Following me around on a leash for walkies in the garden, or do you think that this-"* She presses down harder on your crotch. *"-would be a good source of protein for my other pets?"* Gesturing at a nearby tendril's slobbering slit, she smiles. *"Either is good for me."*

You whine, the unwelcome lust obliterating any other considerations as she plays with you, not even bothering to use her hands or mouth. Both ideas have their own appeal. You're quite sure that any pet of hers is going to get to be allowed to breed quite frequently, but then again, being given to the tentacles to be bound and milked for the rest of your life would take your mind off your failure here. To be honest, here, under her heel, you have a hard time even remembering why you came here in the first place. You're just glad to feel her flawless skin rubbing you, dismissively or not.

The succubus stops, looking at you questioningly. It's obvious that she's waiting on a reply. What do you choose?

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss_pet"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: "succubus_gardener_scenes.male_loss_pet_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:327"
todo: 3
---
*"I'll be your doggie,"* you gasp with an accompanying needy arch of your back.

Pressing down on your [cock] once more, the succubus giggles, *"Oh, you've chosen wisely, my little pet. Oh... oh my, has pet got a bone?"* She bends over, stripping your [armor] with effortless efficiency to expose the eagerly pulsating length.[if ((biggestCockLength() >= 18))] *"Oh, it's quite the big bone, isn't it? You're going to have an awful hard time dragging that around on all fours, [puppy]. Why, I bet the moment you see a bitch, you're going to be humping the ground, practically immobilized by it.[else][if ((biggestCockLength() >= 8))] <i>"Oh, that's quite the nice bone you've got there, isn't it? Why, everyone is going to see how big you are down there, even while you're walking on all fours. I suppose you'd be good for breeding the bitches[if ((cockType(biggestCockIndex()) != "DOG"))], once you have an appropriately-shaped cock[/if].[else] Oh, that's quite the well-formed bone you've got there, isn't it? I could probably take you to shows, and the judges would comment on how well it matches your form. You'd like that, wouldn't you? Rolling over on your back and letting some official-looking demon measure your cock.[/if][/if]"*

A high-pitched whine of agreement automatically slips off your tongue - anything to get her to continue her ministrations on your crotch. You hold your hands up like paws and splay your [legs] for easier access, humping the 'v' between her big and index toes, rubbing yourself off on the bottom of her foot, knowing full well that's the best the demon is likely to give you.

*"Goood [if (gender() != 2)]boy[else]girl[/if],"* she coos, twisting her foot to rub her heel against your [sheath]. *"You're just so eager to cum that you'll do anything, won't you?"*

*"Yessss,"* you hiss, forgetting your role in the heat of the moment.

Stars erupt in your vision as you're kicked in the head, and you're not sure which is worse - the ache of her none-to-subtle reprimand or the void of sensation on your throbbing tool. The phantom memeory of her warm, soft toes cradling your veiny fuckstick teases you worse than anything she could say, and you look up at her, a hurtful look plain on your face.

Her visage is painted with displeasure, but hints of possessive affection as well. It would be easy to confirm it for a kind of motherly displeasure were it not for the glint of prideful ownership in her eyes. *"Pets don't talk,"* she explains. *"I'll fix that later, but for right now, you can be my good little puppy, right?"*

You open your mouth, about to answer, when you remember what happened last time. Slowly, you shape your mouth to make a new sound. "</i>...arf?"</i>

The succubus' heel rubs at your [sheath][if (hasBalls())], just above your [balls],[/if] once more, cooing, *"I knew you'd train well. Now, I'm going to lead you to your new home, and then you'll get to blow all that nasty, pent-up spunk all over my hand. But you have to be good until then, okay?"*

You... you're not sure you can! You're so hot and so close! Pearls of clear pre are oozing out of your [cocks] like water from a leaky faucet, and all you'd need to do is grab hold of her leg and just hump away.

Perhaps sensing this or simply because she intends to lead you away, she pulls away. *"I suppose you can have a treat before you go."* The blue-hued demon turns to a depression in the ground and leans over, holding you down with her foot to keep you from mischief. After all, you haven't been properly trained. Her tremendous breasts hang down in elongated teardrops, only sagging slightly in spite of their huge size. When her fingers grab her pebbly, hardened nipples and begin to tug, a ripple passes back the creamy skin of her teats, and a torrent of amber-white sap erupts.

The first flows splatter on impact. You're lucky enough to have a few flecks land on your lips, and you tentatively test them with your tongue. They're delicious! You lick and lap at every stray drop[if (!(hasMuzzle()))], heedless of the fact that you seem to be able to reach a little farther with every one you consume[/if], slobbering some in your vigor to get more. All the while, the depression fills higher. The sound of gushing fluid tapers down to pitter-patters of the last droplets impacting the impromptu bowl, accompanied by a moan from the demon. She's clearly enjoyed preparing your little treat.

*"Eat up, doggy."* Her foot disappears.

You look down at your drooling rod[if ((cockTotal() > 1))]s[/if], then at the puddle of sap-laced milk, then at your rod again, then finally back at the puddle before getting up onto all[if (isNaga())] threes[else][if (isTaur())] your hooves[else] fours[/if][/if].[if (!(isTaur()))] You scrabble over, unusued to having to move in such a way,[else] You gallop over and drop down on your forelegs[/if] and plant your [face] right into the succubus' milk. It's a little thicker than milk normally is and stickier too, like honey, but it's also sweeter. The ambrosial fluid fills your mouth with scintillating, indescribable flavor that sets[if ((player.tailType != 0))] your tail[if (((player.tailType == 13) && (player.tailCount > 1)))]s[/if][else] your stubby, new tail[/if] wagging.[if ((player.tailType != 2))] Never mind that it gets longer and fuzzier with every gulp or that your[else] Never mind that your[/if] tongue is swelling up, wide, flat, and perfect for panting, licking, and lapping up a drink.

Perhaps best, and worst, of all, you aren't going soft in spite of the lack of attention to your bone. It merely hangs under your[if (isPregnant())] pregnant[/if] belly, dripping and drooling[if (hasVagina())], lubricated with a sheen vaginal juices from your forgotten sex organ[/if], more ready for use than ever but obedient... waiting for someone, perhaps a mistress, to allow you to use it. Most of the milk is gone now, but your tongue is perfect for prizing the last of the honeyed amber from its muddy bowl. Having such a useful muscle allows you the perfect chance to look up at her while you drink.

Why are her hands glowing? Coronas of amber energy are flicking around her hands. There's even flashes of the stuff at the corners of your eyes. Maybe it's just too bright. Whatever the case, she's smiling, so you must be doing well. You never thought a succubus could be this nice! The pain of the kick has already faded, and you're feeling very 'in the moment.' She's most definitely in a position of power over you. Perhaps owner is the right word. The corners of your mouth quirk up at how right that sounds. Yes, she's definitely your owner... your mistress.

The glow emanating from her fingertips flashes and fades as you lick the last bits of mistress' gooey goodness out of the dirt. You lick at your chops, savoring every stray drop before picking yourself up and panting. You're so lucky that you gave yourself to her! You give a happy bark to tell her. If only you had a way to make her understand you.

*"Good [boy],"* she coos again, and you hear the tone more than the words, hear the praise layered into them, understand that you've made her happy. Your tail flails back and forth in excitement, and your obedient cock[if ((cockTotal() > 1))]s thrum[else] thrums[/if] with ready excitement. A thin trail of pre-spooge rolls out of you, trailing on the ground behind you with each happy twitch of your bitch-[if ((biggestCockLength() >= 12))]breaker[else]boner[/if]. You hope she doesn't mind, but you have a hunch that she won't mind you being THAT kind of messy puppy.

The succubus turns and whistles, patting her hip. *"Come along now, I'm gonna show you your new home."*

Yay! You plod along after her, low to the ground and sniffing at the air. Mistress has a very unique aroma, now that you take a chance to appreciate it, like earth and berries and sex all mixed up into one scent. You've never sampled its ilk before. Other aromas bring themselves to your attention, some wafting from side passages and other mere traces on the ground, but you're aware of them all, intrigued by them all and wishing that you could run off to see what every single one was. Maybe after you discover your new home, she'll let you go for a run.[if ((isTaur() || todo("player.isDrider()")))]

The longer you follow, the more you bow over, submissively, and at some point, you even start putting your hands on the path, moving your weight onto them. Elsewhere, your middle is raising up, and your body is changing, you're sure of that. The change slows you at first, but soon enough you're plodding along just fine, the[if (!(todo("player.isDrider()")))] clip-clop of your hooves[else] sharp clacks of your spidery claws[/if] fading into the near silent pats of padded paws. Your hands are changing too: the fingers are shortening, but your nails are growing. Fur grows out over them, and your spine shifts, all so that you can follow on all fours that much easier.[else]

The longer you follow, the easier it gets to stay on her heels.[if (isGoo())] Your gooey undercarriage easily divides into two hind legs, slapping wetly with regularity as you plod along.[else][if (isNaga())] Your slithering tail twitches, stopping you for a second, but then it splits into two limbs, each firmer and more canine than the snake-like appendage you once had. They wobble unsteadily for a second before jumping into action.[else] Your [legs] shorten as you plod along, slowing you momentarily as they change. You lift your knees up so that you can stand on your [feet] once more, only they're soft, padded paws now, tipped with short nails.[/if][/if] Your hands follow suit. First, pads form on your palms, making it easier to support your weight. Then, your fingers shorten. It's not entirely an unpleasant sensation, as it makes moving towards your home that much easier.

By the time you pass into a structure, you're prancing along quite spryly on your four legs. Several other demons and creatures are around now. Many point at you and speak, but the words are beyond you. The tones in their voices imply derision or jealousy of Mistress, but a smile from her stills your worries. She's pleased! Your tail, which had gone flat a moment ago, begins slapping back and forth again, dumbly smacking into the wall as you follow.[/if]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss_pet_ii"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: "succubus_gardener_scenes.male_loss_pet_iii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:431"
todo: 1
---
Your kennel is amazing! It's the perfect size for you to crawl into, there's holes in it so that you don't get too hot while you wait to be let out. There's even one big enough for you to slip[if ((cockTotal() > 1))] a[else] your[/if] cock through. That hole is on the back wall. You can't see what's over there, but your nose can smell pussies - some of them bitch-pussies, and lots of spilled cum. Your old mind would've identified it as a glory-hole, but it's harder to focus on concepts like that now. 

There's just too much physical sensation going on for you to focus on coherent thoughts. Every part of your body feels like it's screaming its awareness at you. Your tail is a little itchy, for instance. Your legs are a little tired, but it's that good kind of 'just went for walkies' tired. Your nose can smell soooo much. And best of all, your cock feels like it's three times as sensitive. It's so much easier to just think in emotions and images instead of abstract concepts like words.

Mistress clasps a collar around your furry neck.[if ((player.skinType != todo("Skin.FUR")))] Was that there before?[/if] It feels very right, and in your excitement, it's hard not to hump her leg. It must be obvious to her, because your dick[if ((cockTotal() > 1))]s are[else] is[/if] bobbing beneath you, and she gestures for you to roll onto your back.

*"You've listened so well today, doggie. Time for your treat."*

Ohhhh, she sounds so happy! You roll over, panting in excitement, your pre oozing into your fur in reckless drops, and look up at her. She ruffles your belly, making you wiggle in happiness, before reach down to [oneCock] and wrapping her hand around it. Ohhh, it's so smooth and soft. You can feel every crease in her hand as it slides around you, and the wetness of your eagerness has you irrevocably lubricated. She doesn't stroke just yet, instead rubbing her thumb back and forth beneath your [cockhead biggest] while cradling your tool.

Mistress asks, *"Who's a good puppy?"*

You bark, and her other hand ruffles your [hair], playfully scratching behind your ears. She squeezes while stroking slowly and repeats the question.

*"Who's a good puppy?"*

Your bark comes quicker and easier this time. At the same time, Mistress' hand moves a little faster. The pleasure is overwhelming, like the entirety of your consciousness is down between your hindlegs and being playfully caressed by her beautiful, shapely fingers, spellbound and held between them so that they can eke ever-greater flows of pleasure from your pliant nerves. In this moment, you're happier than you ever remember being, euphoric even. This must be what true love feels like. You marvel at how love feels like being owned, your cock[if ((cockTotal() > 1))]s[/if] trembling and spurting out ribbons of pre. Whining in the back of your throat, you look at her, hoping she can read the affection in your eyes, wanting her to see just how completely contented you are with this state of affairs.

*"Who's a good doggie?"*

You bark and cum at the same time, shooting ropes all over your belly. Mistress is so nice; she keeps stroking while you shoot, encouraging her pet to shoot every drop of [if (gender() != 2)]his[else]her[/if] sperm out. You must have been really good! Lances of white goop splatter off your chest, still somewhat human in shape, and tag your chin.[if ((cumQ() >= 2500))] A few thick ropes shoot past your head to cream the wall, eliciting a pleased giggle from your owner as she squeezes yet more from your length.[/if] You yip with glee as you cream for Mistress' fingers, but eventually, your climax trails off into a dribbly white mess, some of which clings to the demoness' nails like beads of ivory dew.

The tentacle gardener holds her hand to your mouth for you to clean. You don't hesitate for a moment, licking the salty treat off her with gusto before being led into your kennel for a nap.

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss_pet_iii"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:474"
todo: 0
---
The champion, more canine than [man], became little more than one mutt among many that the demons had tamed, used for everything from breeding to hunting escaped slaves, and [if (gender() != 2)]he[else]she[/if] loved it, delighted in it even. Eventually, [if (gender() != 2)]his[else]her[/if] owner bred her numerous times, creating a bloodline of strong, loyal servants that eventually helped keep all of Mareth under the demon's heels.[do fx gameOver()]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss_feeder"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: "succubus_gardener_scenes.male_loss_feeder_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:481"
todo: 0
---
*"I'll... I'll play with the tentacles,"* you gasp out, as much to yourself as the succubus, finally coming to terms with your shameful predicament. Somehow, being forced to endlessly climax seems subtly more dignified than crawling around on a leash. You tell yourself that you'll simply bide your time - wait for a chance to slip free of the vines' ceaseless squirming. You resolve not to give up even though you've lost this battle.

The succubus's lips curl cruelly. *"Oh. You still think you'll get a chance to escape, don't you?"* She throws her head back and laughs. *"How wrong you are, Champion. How wrong you are..."* Turning to the botanical wall, the enchanting gardener at you, giving you quite the view of her well-formed backside.

Something slick and smooth wraps around your [leg], moving slowly and patiently but with great strength. You can feel the firmness of its grip tightening while a second latches on. The twinned tentacles circle up your body in alternating corkscrew patterns, gliding across your [skinFurScales] with self-lubricated ease. You try to scrabble away, but the tendrils merely lift you aloft like a child would a toy. Meanwhile, the succubus merely flicks[if ((cockTotal() > 1))] [oneCock].[else] your dick.[/if]

*"It's funny that you seem to think you'll have any agency over your life at this point."* She laughs. *"This next part will go easier if you relax."*

The appearance of a green-hued vine answers your question before you can ask it. It's so close that you have to cross your eyes to focus on it, and the slightly bulbous, rounded tip is but curled towards your lips. Syrupy wetness covers the whole of its tip, dripping down its length. There's no visible opening that you can see; perhaps it secrets the sweet-smelling sap? Before you can consider the implications of such a thing, it presses into your mouth with enough force to force your jaw open. It certainly doesn't help that you were totally unprepared for its thrust.

The taste... oh gods, the taste! It isn't what expected at all! The flavor is sweeter than a lover's kiss, more flavorful than the finest chocolate. Your mouth is awash in ambrosial bliss, and you suckle from the bulbous intruder immediately, sucking down as much of the honeyed goo as possible. Your tongue affectionately lashes the underside of the tendril, and on cue, it produces more. It feels like there is a place that opens up to release more of the delicious goo after all. With every slurping suckle, more squirts onto your palate.

The succubus strokes her fingertips down your neck and jawline, softly explaining, *"The fluids you're enjoying so much? It goes without saying that they're corruptive... but would you really want to go without them now, after tasting them?"* She playfully strokes the tentacle, earning you a nice, thick spurt of goo. *"Could you really stop sucking on this?"*

You... you're not sure. You noisily gulp down the proffered, delectable goo to buy time to think. It doesn't just taste good; it feels good in your belly as well. It fills you up in ways that food never could. Trickles of that delight radiate out from your slowly-filling gut. They make your [skin] seem to fizzle with raw energy, particularly in your crotch. It's impossible to ignore the way that [eachCock] is swelling or how wonderful the currents of moist air against it feel. 

Running her finger down[if ((cockTotal() == 1))] its[else] one's[/if] twitching length, the succubus giggles. *"Can you feel it? Can you feel your body just welling up with cum? I suppose I should have mentioned that, huh?"* She runs her finger back the other way, and your muscles clench, squeezing out a big, fat drop of pre from your cock, dripping down to hit[if ((biggestTitSize() >= 3))] the underside of your breasts[else] your chin[/if]. You whimper with need. It's impossible not to. Hell, your [cocks][if ((cockTotal() == 1))] is[else] are[/if] flexing, and if you had anything to brace off of, you'd be thrusting into the first orifice you could find.

You look at up at the gorgeous woman pleadingly, bound and dripping, helpless and aroused beyond measure. More tentacles wrap your arms tightly to your sides while she considers your situation. Her hands withdraw from your length, but the tentacle in your mouth is starting to pump in and out, squirting ropes of heavenly sap down your throat. There's something so indescribably erotic about the situation - you hanging there, suspended and helpless, pumped full of corruptive, cock-engorging chemicals that make every part of you so wonderfully sensitive.

A breeze caresses your [leg] as the succubus casually removes your [armor]. It feels like oiled fingertips sliding over your flesh. Your [nipples] are like live wires, and your [cocks].... Well, you're leaking pre in thick, solid ropes now, an act that feels like halfway between a good tonguing and orgasm itself. Your lips are slick with the tentacle's fluid and tingling like sex-organs of their own. Sealing them tight, you moan, gurgle, and swallow. Attempts to beg for more have fallen away. This is enough, and if it keeps up, you're going to cum, touches or no.[if ((balls() == 0))]

The familiar tightness in your core is there, but rather than climaxing immediately, the sensation intensifies. It grows like an itch you can't scratch, driving you to distraction. Your body tightens like a watchspring being cranked before eventually snapping, sending your muscles into uncontrollable convulsions, squeezing and grinding against something swelling up inside you. Clenching down against it feels unconscionably good and earns you a thicker drizzle of pre. You twist in your bindings while the flow thickens and your spasms turn into a steady fluttering. It's clear that your prostate is getting bigger, but it feels too good to worry about.[else]

The tightness in your [balls] is there, your [sack] drawing close against your crotch, but rather than climaxing immediately, the sensation intensifies. The feeling of tautness relaxes after a moment, but in its place comes an unfamiliar weightiness, one that only serves to remind you of the payload building inside them. As a matter of fact, you swear you can feel a certain liquid churning there, like every beat of your heart is somehow pumping more and more cum into your [balls]. Your mind knows it impossible, but the incredibly fullness of your swelling sack argues otherwise.[if ((player.ballSize > 15))] Thankfully, a few tentacles loop under the gigantic orbs to help support them.[/if][/if]

You happily gurgle into the tentacle in your mouth and arch your back, blowing the first huge rope of your enhanced load[if ((biggestTitSize() >= 3))] all over your body[else] directly onto the soil below[/if]. It isn't enough! You're so full, and you need to cum so much. The next spurt is more like a firehose of seed, but it isn't enough either. Yes, you're orgasming, but it isn't satisfying you. You need to cum more! Harder! Each successive blast of creamy spunk makes a bigger mess, yet there always seems to be more inside you waiting to come out. Looking more like a waterfall of sperm than a hero, you gurgle for more once more.

The tentacle in your mouth pulls out, though not before you manage one last slurp. You're not even aware of how obscenely the sap has bloated your belly - your attention is far too firmly focused elsewhere. One thing you are aware of is the gasping, plaintive sound of your own voice, and you put it to work, gibbering for more.

The succubus laughs, cupping a hand under your fountaining length[if ((cockTotal() > 1))]s[/if]. *"Oh, you'll have more soon enough: more pleasure... more sap... and more orgasms than you'll know what to do with. You're going to make fine fertilizer for my pets. Lethice will be pleased."* She laps at the alabaster treat and sighs. *"Pleased indeed. It is more rich than I thought."* She pauses as if considering something, then shakes her head. *"Perhaps I will use you later. For now, I think you are eager for my pets' attentions. Why don't you get acquainted?"*

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss_feeder_ii"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:542"
todo: 0
---
Trapped in a hellish loop of constant yet unsatisfied orgasm, you're pulled into the sea of tentacles. Your eyes have rolled back too far to see the grinning demoness or her confidently swaggering derrière, but if they could, they'd grow wide with worry once the twisting, dripping vines blocked her out. Hunger and thirst soon compete with pleasure for your attention. The swelling of your belly has already receeded, the fluid inside long side converted to ivory jets of release.

A stalk as thick as your leg rises up, its tip nearly divided by a gash big enough to swallow a man whole, and[if ((biggestCockLength() < 6))] swiftly engulfs your meager offering[if ((cockTotal() > 1))]s[/if][else][if ((biggestCockLength() < 12))] rapidly devours your plus-sized length[if ((cockTotal() > 1))]s[/if][else][if ((biggestCockLength() < 24))] devours your immense offering[if ((cockTotal() > 1))]s[/if] with steady determination[else] slowly encircles your cum-spouting length[if ((cockTotal() > 1))]s[/if] with inhuman elasticity[/if][/if][/if]. The interior is covered with tiny, wiggling nubs that wiggle into action on contact with your trembling member[if ((cockTotal() > 1))]s[/if]. It's like every single nerve has its own skilled masseuse giving it a rubdown, coaxing more pleasure from every square inch of skin than you thought it capable of producing. You cry out, totally overwhelmed, only to be silenced by a familiar presense in your mouth.

This new tentacle is already cumming, though. Using its own sappy spooge for lube, it slithers past your unresisting tonsils to provide its life-giving moisture directly. It can't quite compete with the huge, stalk-distending blobs of jism you're pouring out, at least not alone. A second tendril winds its way[if ((player.tailType != 0))] past your tail to slither[/if] between your cheeks.[if ((analLooseness() == 0))] The virginal tightness of your pucker holds the tentacle at bay at first. Still, it's no match for the combination of slippery plant fluid and constant pressure.[else][if ((analLooseness() <= 3))] The tentacle has little problem slipping through your tight backdoor, slick as it is with fluid and backed by constant pressure.[else] The tentacle has little difficulty squeezing into your well-loosened ass. Even without its constant, firm pressure and slippery fluid, it could enter with ease.[/if][/if] You gasp at the odd, room-temperature feel of an intruder squirming through your rearmost passage. It's entirely unexpected, but once its mass slithers across your prostate, squeezing even bigger blobs of cum from your rapt, attentive body, you forgive its intrusion.

Timed perfectly with the tentacle in your mouth, the one in your ass unleashes its own sappy payload. This, of course, only pushes your pleasure to new heights, all while providing you with what you need to keep churning out fresh,[if ((balls() == 0))] prostate[else] ball[/if]-draining spurts of plant-food. The cradling vines squirm over your touch-heightened skin, grinding the whole of your body. It's like your entire being is being fucked[if (hasVagina())], and once a thick, cock-shaped plant slides inside your [vagina], you truly are[/if].[if (hasFuckableNipples())]

The vines rubbing against your [nipples] soon discover their leaking, capacitive secrets and burrow in. If your mouth wasn't completely stuffed, you'd scream your love for this wonderful creature to the heavens. Instead, you merely whimper and cum against, a tiny boobgasm riding atop an ocean of squirting need. Your chest is taken for a ride by tentacle after tentacles. Sometimes one will withdraw to allow another entrance. Sometimes two will fuck your tits at once, sliding against each other inside of you. But you are never left empty for more than a second, your nipples like toys for the insatiable abominations.[else][if (isLactating())]

A pair of suckers descend on your [nipples] once your milk lets down and set to tugging. Their insides are soft and squishy, kind of like little mouths, which serves to set you squirting even harder, feeding them heavy flows of lactic excitement. Unfortunately, your teats aren't effected by the tentacles' juices and eventually go dry. That doesn't stop them from trying to suckle though, and in time, your jugs become properly accustomed to their new duties.[/if][/if]

Thoughts of escape float away on the tides of pleasure washing over you. Your other thoughts and worries aren't far behind either. The corruptive elements and ceaseless orgasms see to it that you don't bother trying to think or worry ever again. Luckily, the human brain is an adaptive thing, and parts that once handled things like math or reading restructure to handle the additional input from your nervous system. The longer you stay there, the better it feels.

You never want to leave. In fact, you never want again.[do fx gameOver()]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.surrender_to_the_gardener"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Dick", "goto": "succubus_gardener_scenes.male_loss__hpVictory", "if": "(!(isAlraune()))"}, {"label": "player.hasVagina() ? \"Vagina\" : \"???\"", "goto": "succubus_gardener_scenes.fem_genderless_loss__hpVictory", "if": "(!(isAlraune())) && (hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:178"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]Well, shit. Your adventure is over. But at least you are in good hands - the succubus will treat you nice and definitely find some uses for your dick... or do you want her to use your other parts instead?

[/if]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.tenta_fail__1_True"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:42"
todo: 0
---
[do flag D3_GARDENER_DEFEATED = 2]There's no way you're going to pass up an opportunity to put a succubus's lips to use. Pillowy[if (("-1" < 0))] cunt-kissers[else] cock-suckers[/if] like those are one in a million.[if ((flag.NUMBER_OF_TIMES_MET_SCYLLA > 0))] Perhaps Scylla's ruby mouth could give her a run for her money, but there's only one way to be sure.[else][if ((fn("dominika.fellatrixSucked") > 0))] Perhaps Dominika's all-consuming mouth could give her a run for her money, but there's only one way to be sure.[/if][/if] You grab hold of the blubbering slut by her curled horns, admiring the way the tentacle-juice on her lips shines in the light, and pull her against your crotch, pressing her against[if (("-1" >= 0))] [oneCock][else] the sensitive skin of your groin[/if]. She eagerly goes to work, moaning from the attentions of the tentacle down below, and licking with such fervor that you'd think this is what she wanted all along.

Rocking your [hips] to the pace of her short, frenzied lips, you lose yourself in the moment. Here in the garden with a succubus to serve your every whim, it's easy to just stop and enjoy the little things in life. Lethice can sit on her throne for the few minutes it will take you to[if (("-1" >= 0))] blow a wad down this slut's throat[else] teach this bitch how to pleasure an asshole[/if]. None-too-quiet slurps hang in the steamy air, accompanied by your own [if (gender() != 2)]grunts[else]coos[/if] of enjoyment. You reach down to cup one of her breasts, ignorant of the shadows creeping nearer.

A flash of green obscures your vision for a moment. Before you can react, it has looped around your neck as strongly as a bar of iron and is pulling back, dragging you to the ground while your muscles are still focused on limply thrusting forward. It presses you flat, and in spite of your struggles, a dozen similarly powerful tendrils emerge. They wrap your limbs up in pale green cocoons of squirming plant life. The only parts of you remaining exposed are your crotch and your face, but even the latter has narrow bands encircling it, holding you still.

The lusty demoness, still fucking one of her pets, looks dumbly in your directly, her gaze somewhat vacant and her jaw slackened. You can see the tentacle in her sopping wet cunt pulsating, and rivulets of sappy moisture are running from her over-engorged looks. She doesn't seem to be in any state to take advantage of you, but then again, she doesn't need to. A large, orange tentacle is hovering above you.[if (("-1" < 0))] Its outline is clearly phallic, but how could such a huge thing ever fit inside you, let alone anyone?[else] Its tip oozes lubricants, but the gaping pussy at its tip is big enough to hold six minotaurs' monster-cocks.[if ((cockLength("-1") < 36))] How could you ever hope to fill it?[else] How long were they preparing this for you?[/if][/if]

Interestingly, the new arrival descends towards your featureless cross, dripping neon orange goo as it goes. Where the stuff lands on you, your flesh alights with tingles of raw, pure sensation, somewhere stuck between pain and pleasure and yet neither. Then, that column of pulsating, phallic meat is pressing down against you, ramming itself into you, and there is not you nor your flesh can do but yield to its touches. You gasp, opening... no, *blossoming*, revealing sensitive lips and folds.

**This thing is turning you into woman!**[do fx createVagina()][if (("-1" < 0))]

You can feel your new entrance giving around the girthy monstrosity with each passing second. Wider and wider, your flesh opens up. It feels so big that you wonder if you're going to rip in half, but there is no discomfort, only the pleasure of accepting its tumescent, inhuman length. You groan as your own fluids make themselves known, soaking your gaped lips in girlish cum. There's no way that you should be able to take this, let alone enjoy it, but you are. Oh gods, how you are!

You can feel your belly moving, stretching around the thick intruder. You wish you could look down, to see it outlined in your body, but your head is held fast. It pushes deeper, and finally, you feel as if you're reaching your limit. Somehow, that huge tentacle must know, because it stops right there and reverses direction. It yanks out far faster than it thrusted in, and you're left ultimately and completely empty. The feeling of cool air inside you is alien... uncomfortable, even. You don't like it. In dawning horror, you realize just how empty you feel, and how badly you need that tentacle inside you.

You cum when it thrusts back in, loosening you further, moulding your twat into the perfectly shaped receptacle for its unending, monstrous needs. Gushing, your pussy gratefully clings to its massive, orange-colored master, getting more and more elastic with every second. Your eyes roll back around your third cunt-clenching climax. You miss the sky vanishing behind clouds of green, writhing stalks, but at least you'll never miss that feeling of *fullness* ever again.[do goto succubus_gardener_scenes.tenta_fail_ii][else]

That monstrous, hungry-looking pussy wastes no time in descending towards your [cocks].[if ((cockLength("-1") < 12))] The ease with which you slide inside is no surprise, given the disparity in size.[else][if ((cockLength("-1") < 30))] The ease with which you enter is no real surprise, given that even your bloated length[if ((cockTotal() > 1))]s are[else] is[/if] small by comparison.[else][if ((cockLength("-1") < 48))] You slide in with ease, perfectly matched to the hungry fuck-tunnel in size.[else] Sliding in must take quite the effort. The orange-hued twat is drooling around you, slowly working down an inch at a time. It takes all of you, even if it has to stretch beyond all reason to do so.[/if][/if][/if] It feels good, better[if ((cockLength("-1") < 12))] than a giant that looks that loose should. You'd swear it was tight little twat from how firmly it's squeezing you![else][if ((cockLength("-1") < 30))] than you had thought at a glance. Not only is it the perfect size, but it seems to hug and touch every part of your maleness[if ((cockTotal() > 1))]es[/if] just right.[else][if ((cockLength("-1") >= 48))] than you would expect given how tightly-stretched it looks. You'd think it'd be pressing down painfully, but it feels tailor made to take you instead.[/if][/if][/if][if ((cockLength("-1") < 30))]

Glowing orange goo leaks from the oversized slit in thick beads. You briefly wonder what purpose the odd coloration could serve when the feeling of your cock[if ((cockTotal() > 1))]s[/if] stretching answers. It's making you grow bigger, somehow! The sensation is akin to stretching long-dormant muscles... an subtle flexing of unrealized potential that makes you aware of just how much you can do, or in this case, how big you can get. Your vision swims as your body works to keep up with the sudden change, and you close your eyes to keep from sicking up.

The tentacle starts sliding up and down. At first, it's motions are slow and languid, giving you plenty of time to feel the supple slickness of its interior texture against you, but as your mass increases, so too does the speed of its up-and-down pumping motion. Even when it's pushing down, it somehow maintains a gentle suction that the velvety walls are tight against you, allowing you to subsume yourself in slippery cunt. The bigger you get, the better it feels. You aren't sure whether you're simply feeling more and more pussy at once or if you're somehow getting more sensitive, but it's enough to make your eyes roll back and your [cocks] practically piss pre-cum.

Whimpering from more ecstasy than you know what to do with, you feel yourself surge in size again. It's impossible to tell just how big you've gotten with your view forced to look straight ahead. All you can be sure of is that it's getting bigger, and you're feeling a LOT of pussy. By comparison, the dozens of other tentacles surrounding you are barely there. It's like your cock[if ((cockTotal() > 1))]s are[else] is[/if] the only part of you worth feeling, and the rest of you is just floating in a void - a sensation that strengthens with every inch of length and girth that you gain.

Cumming almost comes as a surprise to you, but there's only so much pleasure a body can receive before it helplessly and completely cumming, spraying thick wads of jism into the tentacle's hungry folds with instinctive convulsions. Every squirt leaves you a few inches longer and a good deal thicker. Only after emptying every ounce of cum from your [balls] does the feverish expansion finally halt.

Unfortunately, the sensations don't. Even though the tentacle has stopped moving to digest its meal, you're still hyper-aware of the feeling of its slick folds against you. There's enough sensitivity in your enhanced package that unmoving pressure is giving your nervous system more feedback than your old dick's most vigorous fuck. The glowing, orange goo wasn't just making you bigger! It was stimulating nerve growth in your [cocks], making you so sensitive that you can't help but stay hard, even after cumming.

A few seconds later, the tentacle starts its slow, up-and-down stroking. You moan, giving a nearby vine the opening it needs to force itself into your mouth. It's tough to notice or care compared to the cacophony of signals coming from your crotch. Even your vision seems wasted and useless, the tactile resolution of your dickskin many times greater than your eyes' meager output.[do goto succubus_gardener_scenes.tenta_fail_ii][else]

Glowing orange goo leaks out around your base[if ((cockTotal() > 1))]s[/if]. That must be what passes for the tentacle's girlcum. It feels like normal lubricant, at least. It doesn't burn or numb you, and it certainly doesn't seem to be making you grow anymore. Wait... you close your eyes and focus on the feel of it. It's... it's better than normal lubricant! You're not sure why or how, but it feels subtly slicker than a normal pussy, and not in a bad 'no friction' kind of way. Every fold and silken caress still rubs your nerves just right. How can it be so slick and yet so powerfully soft and gripping?

The inside of the tentacle contracts slightly, yet the accompanying pleasure is anything but slight. It feels like the whole world tightens against your [cocks], cradling them in cotton softness girded with velvet silk. You moan and cum, flooding the tube with the creamy goo of your release. Your body tries to thrust, but you're held completely immobile, forced to climax to the tentacle's tune. The ropes of pure pleasure are soon squirting to the timing of the gloriously textured fuck-tunnel, and it is only when your orgasm ends that you realize what the orange goo is doing to you; it's making you more sensitive.

You don't go soft after you finish squirting. You don't even get to catch your breath. The orange channel might be holding still as it digests your load, but your dick[if ((cockTotal() > 1))]s are[else] is[/if] still getting more sensitive. You don't even need motion for the clutching walls to arouse you anymore, and once it starts moving... you're not sure you'll be able to handle it.

A few seconds later, you find out that you can't handle it when the tentacle strokes you. The wave of skittering, electric pleasure overloads your mind, and breakers for your consciousness shut it down while your dick[if ((cockTotal() > 1))]s throb[else]throbs[/if], loving every moment of it.

Sometime later, you come to in between orgasms, surrounded in green, but there is so much sensory data coming from your crotch that your eyes might as well be blind by comparison. You marvel at this new life and wonder if you'll ever tire of admiring the texture of these walls. The next orgasm blasts those thoughts away, answering the question for you. Raw, unfiltered pleasure. That's what matters to you now.[do goto succubus_gardener_scenes.tenta_fail_ii][/if][/if]

<<<SCENE>>>
---
id: "succubus_gardener_scenes.male_loss__hpVictory"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Pet", "goto": "succubus_gardener_scenes.male_loss_pet"}, {"label": "Feeder", "goto": "succubus_gardener_scenes.male_loss_feeder"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:308"
todo: 0
---
You drop to the ground, defeated and degraded[if ("hpVictory")], not even able to push your bruised body up onto its [feet].[else], too turned on to try and stop your hands from rushing to your crotch. Why bother?[/if]

*"Oooh, has the mighty champion finally fallen? To think, the one who wiped out our factory installation would fall prey to simple tentacle shrubs and a lowly succubus."* She strides over to you, her hips wiggling with pleasure. Her foot presses down on your crotch, rubbing your [cock] through your [armor], her eyes twinkling as you writhe at her touches. *"Hmmm... would you rather be my little pet doggie? Following me around on a leash for walkies in the garden, or do you think that this-"* She presses down harder on your crotch. *"-would be a good source of protein for my other pets?"* Gesturing at a nearby tendril's slobbering slit, she smiles. *"Either is good for me."*

You whine, the unwelcome lust obliterating any other considerations as she plays with you, not even bothering to use her hands or mouth. Both ideas have their own appeal. You're quite sure that any pet of hers is going to get to be allowed to breed quite frequently, but then again, being given to the tentacles to be bound and milked for the rest of your life would take your mind off your failure here. To be honest, here, under her heel, you have a hard time even remembering why you came here in the first place. You're just glad to feel her flawless skin rubbing you, dismissively or not.

The succubus stops, looking at you questioningly. It's obvious that she's waiting on a reply. What do you choose?

<<<SCENE>>>
---
id: "succubus_gardener_scenes.fem_genderless_loss__hpVictory"
npc: "succubus_gardener_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "succubus_gardener_scenes.fem_genderless_loss_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/D3/SuccubusGardenerScenes.as:192"
todo: 0
---
You drop to the ground, defeated and degraded[if ("hpVictory")], not even able to push your bruised body up onto its [feet].[else], too turned on to try and stop your hands from diving into your needy crotch.[/if]

*"Fallen already? Has the once mighty champion finally lost herself to the corruption of this land? Who would have thought that the one to[if ((flag.FACTORY_SHUTDOWN == 2))] destroy[else] shut down[/if] our factory would fall to a simple succubus and her lowly garden?"* She strides over to you, hips wiggling in pleasure, and kneels alongside you, running her hand over your abdomen like a girl handling a new pet for the first time. *"You're going to be so useful in my garden!"*

Her garden?[if (!("hpVictory"))] You cast a furtive glance towards the writhing vines.[if (hasVagina())] Your underthings were already swampy with need, but the sight of watching those eager vines squirm elicits fresh trickles of lube to course down your [legs].[else] You were already horny, but you find yourself wishing you had a pussy, just so you could take even more of them inside you.[/if][else] You cast a worried look towards the writhing vines. They seem so eager, yet they hold back for now, perhaps waiting for their mistress to finish. No... you can't go down like this![/if]

Gently removing your [armor] a piece at a time, the succubus coos, *"Are you looking forward to it yet, [name]? Being wholly, totally embraced, every hole filled with pulsing, eager lengths?"* She strokes your cheek in a gesture that you would mistake for affection from anyone but a demon.[if (hasVagina())] Against your better judgment, you're starting to get wet from the promises of her words. You know you're being given to a neverending hell of sexual stimulation, but you can't stop your body's libido from responding to the idea.[/if] *"Yeah, you want it, doncha?"* Slim fingers deftly press at your[if (!(hasVagina()))] bare crotch, sinking into a crease that didn't exist a moment before. Her skilled touches and dark powers mold your body like a sculptor's clay, crafting a magnificent cunt on your crotch while simultaneously bringing it to a dripping wet state.[do fx createVagina()][else][if ((wetness() <= 2))] moistening[else] soaked[/if] crease, and it's all you can do not to cry out and thrust back against her.[/if]

The succubus idly toys with your [vagina], sometimes rubbing her thumb[if (hasBalls())] across your [sack],[else][if (hasCock())] across the underside of your [cock],[else] against your [clit],[/if][/if] confiding aloud, *"To be honest, I'm a little jealous of you."*

Her fingers dip deeply into your slickness, and you moan in answer.

*"You're going to get to go to a place where there is no worry... no angst... just... pleasure."* The last part escapes her lips as a breathy whisper. *"No worry or fear either. I've watched them take other slaves. It's like watching a master bard strum on his favorite lute. Instead of deft fingers across taut strings, it will be slippery tentacles coaxing every ounce of bliss from your nubile form."* She sighs. *"Oh to be free of my obligations. I would join you in a heartbeat."*

A whimpering, *"Yes,"* squeezes past your lips as you arch back against her palm.

Smiling sadly, the succubus pulls her fingers away. A web of your own clear lubricant hangs suspended between her fingers and your moistened box for a moment, then snaps. *"You're going to be a wonderful mother my for pets, I just know it."* She loops an arm under your shoulder and lifts you to your [feet]. *"Now, lets get you what you want, dear."*

You're led up to the very edge of the wall of vines. The writhe and twist against one another, in constant, aching motion, signalling their feverish want for you, but they hold back all the same. Their mistress has certainly trained them to act like gentlemen... for now at least.

Suddenly, the supportive arm vanishes, and you're pushed forward, falling straight into the mesh of vines....
