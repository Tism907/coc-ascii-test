<<<PACK>>>
<<<SCENE>>>
---
id: "cabin_progress.initiate_cabin"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "North", "goto": "@ext:navigateToRoom", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && ((null != null)))"}, {"label": "South", "goto": "@ext:navigateToRoom", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && ((null != null)))"}, {"label": "West", "goto": "@ext:navigateToRoom", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && ((null != null)))"}, {"label": "East", "goto": "@ext:navigateToRoom", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && ((null != null)))"}, {"label": "Masturbate", "goto": "@ext:masturbateGo", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && (((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && (!((player.lust < 33)))"}, {"label": "Meditate", "goto": "@ext:meditate", "if": "((((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && ((todo(\"canMeditate()\") && (player.lust < 33)))) && (!(fn(\"exgartuan.anyAwake\")))"}, {"label": "Masturbate", "goto": "@ext:masturbateMenu", "if": "((((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && !(((todo(\"inDungeon\") || todo(\"inRoomedDungeon\")) || todo(\"explorer.isActive\")))) && !((todo(\"canMeditate()\") && (player.lust < 33)))) && (!((player.lust < 33)))"}, {"label": "Inventory", "goto": "inventory.inventory_menu", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Map", "goto": "@ext:map.displayMap", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Study", "goto": "@ext:menuStudy", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && ((((flag.CAMP_CABIN_FURNITURE_BOOKSHELF > 0) && (flag.CAMP_CABIN_FURNITURE_DESK > 0)) && (flag.CAMP_CABIN_FURNITURE_DESKCHAIR > 0))))"}, {"label": "Set Alarm", "goto": "@ext:menuAlarm", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && (((flag.CAMP_CABIN_FURNITURE_NIGHTSTAND > 0) && (flag.BENOIT_CLOCK_BOUGHT > 0))))"}, {"label": "Stash", "goto": "inventory.stash", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Furniture", "goto": "@ext:menuFurniture", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Wait", "goto": "camp.do_wait", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Rest", "goto": "camp.rest", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && (((player.fatigue > 40) || ((player.hp / maxHP()) <= 0.9))))"}, {"label": "Sleep", "goto": "camp.do_sleep", "if": "(((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1))) && (((time.hours >= 21) || (time.hours < 6))))"}, {"label": "South (Exit)", "goto": "@ext:exitCabin", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Codex", "goto": "codex.access_codex_menu", "if": "((!((flag.CAMP_CABIN_PROGRESS == 1))) && ((flag.CAMP_BUILT_CABIN == 1)))"}, {"label": "Yes", "goto": "cabin_progress.do_cabin_work1", "if": "((((((((((((!((flag.CAMP_CABIN_PROGRESS == 1))) && !((flag.CAMP_BUILT_CABIN == 1))) && ((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && !((flag.CAMP_CABIN_PROGRESS == 1))) && !((flag.CAMP_CABIN_PROGRESS == 2))) && !((flag.CAMP_CABIN_PROGRESS == 3))) && !((flag.CAMP_CABIN_PROGRESS == 4))) && !((flag.CAMP_CABIN_PROGRESS == 5))) && ((flag.CAMP_CABIN_PROGRESS == 6))) && !((keyItem(\"Carpenter's Toolbox\") < 0))) && ((keyItem(\"Carpenter's Toolbox\") >= 0))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}, {"label": "No", "goto": "cabin_progress.no_thanks2", "if": "((((((((((((!((flag.CAMP_CABIN_PROGRESS == 1))) && !((flag.CAMP_BUILT_CABIN == 1))) && ((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && !((flag.CAMP_CABIN_PROGRESS == 1))) && !((flag.CAMP_CABIN_PROGRESS == 2))) && !((flag.CAMP_CABIN_PROGRESS == 3))) && !((flag.CAMP_CABIN_PROGRESS == 4))) && !((flag.CAMP_CABIN_PROGRESS == 5))) && ((flag.CAMP_CABIN_PROGRESS == 6))) && !((keyItem(\"Carpenter's Toolbox\") < 0))) && ((keyItem(\"Carpenter's Toolbox\") >= 0))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:20"
todo: 16
---
[if ((flag.CAMP_CABIN_PROGRESS >= 10))][do flag CAMP_BUILT_CABIN = 1][/if][if ((flag.CAMP_CABIN_PROGRESS == 1))]You wander around your camp for a good few moments when suddenly, something crosses your mind. Yes, that's it! A cabin! Just what you would need to live comfortably instead of your tent. You wander for a good while until you find a suitable location to build your cabin. You memorize the location.[do flag CAMP_CABIN_PROGRESS = 2][do goto @camp][else][if ((flag.CAMP_BUILT_CABIN == 1))]**<u>Your Cabin</u>**
You are in your cabin.  Behind you is a door leading back to your camp.  Next to the door is a window to let the sunlight in. 

[if ((flag.CAMP_CABIN_FURNITURE_BED > 0))]Your bed is located at one of the corners. It's constructed with wood frame and a mattress is laid on the frame. It's covered in sheet. A pillow leans against the headboard.  [if ((todo("inventory.itemStorageDirectGet().length") > 0))]Your storage [if (((((0 + 1) + 1) + 1) == 1))]chest is[else]chests are[/if] located in front of your bed.[/if]

[/if][if ((flag.CAMP_CABIN_FURNITURE_NIGHTSTAND > 0))]A nightstand is situated next to your bed. [if ((flag.BENOIT_CLOCK_BOUGHT > 0))]An alarm clock rests on your nightstand. It's currently set to go off at [$ flag.BENOIT_CLOCK_ALARM]am. [/if][if (((keyItem("Equipment Storage - Jewelry Box") >= 0) && (flag.CAMP_CABIN_FURNITURE_DRESSER <= 0)))]A jewelry box sits on your nightstand.[/if]

[/if][if ((flag.CAMP_CABIN_FURNITURE_DRESSER > 0))]Your dresser is located at side opposite from your bed. [if ((keyItem("Equipment Storage - Jewelry Box") >= 0))]A jewelry box sits on your dresser.[/if]

[/if][if ((flag.CAMP_CABIN_FURNITURE_TABLE > 0))]A table is located right near the window. [if (((flag.CAMP_CABIN_FURNITURE_CHAIR1 > 0) && (flag.CAMP_CABIN_FURNITURE_CHAIR2 <= 0)))]A chair is set near the table. [/if][if (((flag.CAMP_CABIN_FURNITURE_CHAIR1 > 0) && (flag.CAMP_CABIN_FURNITURE_CHAIR2 > 0)))]Two chairs are set at opposite sides of the table. [/if]

[/if][if ((flag.CAMP_CABIN_FURNITURE_BOOKSHELF > 0))]Located at the corner opposite the door is a bookshelf.  It currently holds [$ (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)] book[if (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) > 1))]s[/if].

[/if][if ((flag.CAMP_CABIN_FURNITURE_DESK > 0))][if ((flag.CAMP_CABIN_FURNITURE_BOOKSHELF > 0))]A desk is located right next to your bookshelf. [else]Located at the corner opposite the door is a desk. [/if]It has a drawer to store supplies for writing and studying.  [if ((flag.CAMP_CABIN_FURNITURE_DESKCHAIR > 0))]A nicely constructed chair is tucked under the desk. It provides a place for you to sit on and study.[/if]

[/if]What would you like to do?[else][if ((player.fatigue <= (todo("player.maxOverFatigue()") - fn("cabin_progress.gatherWoodsORquarrySiteMineCost"))))][if ((flag.CAMP_CABIN_PROGRESS == 1))]You wander around your camp for a good few moments when suddenly, something crosses your mind. Yes, that's it! A cabin! Just what you would need to live comfortably instead of your tent. You wander for a good while until you find a suitable location to build your cabin. You memorize the location.[do flag CAMP_CABIN_PROGRESS = 2][do goto @camp][else][if ((flag.CAMP_CABIN_PROGRESS == 2))]You finally decide to begin your project: a cabin.  A comfortable cabin, come complete with a bed and nightstand along with some furniture. 

You begin clearing away loose debris by picking up loose rocks and sticks and move them somewhere. It takes one hour and you feel a bit exhausted but you've finished creating a space.[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"))][do flag CAMP_CABIN_PROGRESS = 3][else][if ((flag.CAMP_CABIN_PROGRESS == 3))]Now that you have cleared an area for your cabin, you'll have to figure out how to get the resources you need. You look at the trees in the distance. Clearly, you'll need something to cut down trees. Maybe there's a shop somewhere?[if ((item.L__AXE || (player.weaponName == "large axe")))]

Your large axe will suffice for the daunting task of gathering materials.[else][if ((keyItem("Carpenter's Toolbox") >= 0))]

Happily, you have already bought it![else]

You realize something; you need an axe![if (todo("camp.followerKiha()"))]

Your dragoness lover, Kiha, might be able to assist you.[/if][/if][/if][do flag CAMP_CABIN_PROGRESS = 4][else][if ((flag.CAMP_CABIN_PROGRESS == 4))][if (((keyItem("Carpenter's Toolbox") >= 0) && (flag.CAMP_CABIN_PROGRESS == 4)))]You should be able to work on your cabin as you have toolbox. 

You take out the book included in your toolbox. It's titled "Carpenter's Guide" and you open the book. There are hundreds of pages, most of them have illustrations on how to use tools and how to build projects. You read through the book, page by page. 

[do stat inte += 1][do flag CAMP_CABIN_PROGRESS = 5][else]You are missing a toolbox. Maybe one of the shops sell these? 

[/if][else][if ((flag.CAMP_CABIN_PROGRESS == 5))]You take out a paper, feather pen, and ink quill to draw some plans and diagrams. You spend one hour editing and perfecting your plans, reviewing and making some final changes to your plan before you fold the paper and put it away.[do flag CAMP_CABIN_PROGRESS = 6][else][if ((flag.CAMP_CABIN_PROGRESS == 6))][if ((keyItem("Carpenter's Toolbox") < 0))]You realize you don't have the toolbox to work on your cabin. You let out a sigh.[do goto @camp][else]Now that you have the carpenter's toolbox and your finished plans, you can work on building. Do you start work on framing your cabin? (Cost: 100 nails and 50 wood.)
Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
[if ((keyItem("Carpenter's Toolbox") >= 0))][if ((("NailsResc" >= 100) && ("WoodResc" >= 50)))][else]

**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**[do goto @camp][/if][else]

**You do not have the tools to build.**[do goto @camp][/if][/if][else][if ((flag.CAMP_CABIN_PROGRESS == 7))][do goto cabin_progress.build_cabin_part2][else][if ((flag.CAMP_CABIN_PROGRESS == 8))][do goto cabin_progress.build_cabin_part3][else][if ((flag.CAMP_CABIN_PROGRESS == 9))][do goto cabin_progress.build_cabin_part4][else][if ((flag.CAMP_CABIN_PROGRESS == 10))][do goto cabin_progress.enter_cabin_first_time][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][else]You are too exhausted to work on your cabin![do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "cabin_progress.error_not_enough"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:59"
todo: 0
---
**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**

<<<SCENE>>>
---
id: "cabin_progress.error_not_have"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:62"
todo: 0
---
**You do not have the tools to build.**

<<<SCENE>>>
---
id: "cabin_progress.start_work"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:68"
todo: 0
---
You wander around your camp for a good few moments when suddenly, something crosses your mind. Yes, that's it! A cabin! Just what you would need to live comfortably instead of your tent. You wander for a good while until you find a suitable location to build your cabin. You memorize the location.[do flag CAMP_CABIN_PROGRESS = 2]

<<<SCENE>>>
---
id: "cabin_progress.start_layout"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:75"
todo: 0
---
You finally decide to begin your project: a cabin.  A comfortable cabin, come complete with a bed and nightstand along with some furniture. 

You begin clearing away loose debris by picking up loose rocks and sticks and move them somewhere. It takes one hour and you feel a bit exhausted but you've finished creating a space.[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"))][do flag CAMP_CABIN_PROGRESS = 3]

<<<SCENE>>>
---
id: "cabin_progress.start_thinking_of_materials"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:83"
todo: 1
---
Now that you have cleared an area for your cabin, you'll have to figure out how to get the resources you need. You look at the trees in the distance. Clearly, you'll need something to cut down trees. Maybe there's a shop somewhere?[if ((item.L__AXE || (player.weaponName == "large axe")))]

Your large axe will suffice for the daunting task of gathering materials.[else][if ((keyItem("Carpenter's Toolbox") >= 0))]

Happily, you have already bought it![else]

You realize something; you need an axe![if (todo("camp.followerKiha()"))]

Your dragoness lover, Kiha, might be able to assist you.[/if][/if][/if][do flag CAMP_CABIN_PROGRESS = 4]

<<<SCENE>>>
---
id: "cabin_progress.gather_woods"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Axe", "goto": "cabin_progress.cut_tree_timber", "if": "((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (((item.L__AXE || (player.weapon == \"DL_AXE_\")) || (player.weaponName == \"large axe\"))))"}, {"label": "Axe", "goto": "cabin_progress.cut_tree_timber", "if": "((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && ((keyItem(\"Carpenter's Toolbox\") >= 0)))"}, {"label": "Kiha", "goto": "cabin_progress.get_help_from_kiha", "if": "((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (todo(\"camp.followerKiha()\")))"}, {"label": "Punch Tree", "goto": "cabin_progress.punch_tree_minecraft_style", "if": "((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && ((flag.SILLY_MODE_ENABLE_FLAG && (player.str >= 70))))"}, {"label": "Ripper 2.0", "goto": "cabin_progress.cut_tree_mech_timber", "if": "(((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (((((((player.weapon == \"MACGRSW\") || (player.weapon == \"TMACGRSW\")) || (player.weapon == \"RIPPER1\")) || (player.weapon == \"TRIPPER1\")) || (player.weapon == \"RIPPER2\")) || (player.weapon == \"TRIPPER2\")))) && (((player.weapon == \"RIPPER2\") || (player.weapon == \"TRIPPER2\"))))"}, {"label": "Ripper 1.0", "goto": "cabin_progress.cut_tree_mech_timber", "if": "((((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (((((((player.weapon == \"MACGRSW\") || (player.weapon == \"TMACGRSW\")) || (player.weapon == \"RIPPER1\")) || (player.weapon == \"TRIPPER1\")) || (player.weapon == \"RIPPER2\")) || (player.weapon == \"TRIPPER2\")))) && !(((player.weapon == \"RIPPER2\") || (player.weapon == \"TRIPPER2\")))) && (((player.weapon == \"RIPPER1\") || (player.weapon == \"TRIPPER1\"))))"}, {"label": "Mach.Greatsword", "goto": "cabin_progress.cut_tree_mech_timber", "if": "((((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (((((((player.weapon == \"MACGRSW\") || (player.weapon == \"TMACGRSW\")) || (player.weapon == \"RIPPER1\")) || (player.weapon == \"TRIPPER1\")) || (player.weapon == \"RIPPER2\")) || (player.weapon == \"TRIPPER2\")))) && !(((player.weapon == \"RIPPER2\") || (player.weapon == \"TRIPPER2\")))) && !(((player.weapon == \"RIPPER1\") || (player.weapon == \"TRIPPER1\"))))"}, {"label": "Sawblade", "goto": "cabin_progress.cut_tree_mech_timber", "if": "((!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\"))))) && (todo(\"player.isInGoblinMech()\")))"}, {"label": "Leave", "goto": "cabin_progress.no_thanks", "if": "(!((player.fatigue > (todo(\"player.maxOverFatigue()\") - fn(\"cabin_progress.gatherWoodsORquarrySiteMineCost\")))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:104"
todo: 8
---
[if ((status.ResourceNode1 && (statusv("ResourceNode1", 1) >= 5)))]You return to the forest where you found a good thick trees ready to be cut down.[else]While exploring the forest, you survey the trees. The trees are at the right thickness. You could cut down the trees.

[/if][if (!(status.ResourceNode1))][do fx createStatusEffect("ResourceNode1", 0, 0, 0, 0)][/if][if ((statusv("ResourceNode1", 1) < 5))][if ((statusv("ResourceNode1", 1) == 4))]You have found this type of logging area enough times to be able to find them in the future without trouble. ('Woodcutting' option has been unlocked in Places menu)

[/if][do fx addStatusValue("ResourceNode1", 1, 1)][/if][if ((player.fatigue > (todo("player.maxOverFatigue()") - fn("cabin_progress.gatherWoodsORquarrySiteMineCost"))))]**You are too tired to consider cutting down the trees. Perhaps some rest will suffice?**[else][if (((item.L__AXE || (player.weapon == "DL_AXE_")) || (player.weaponName == "large axe")))]You are carrying a large axe with you.[/if][if ((keyItem("Carpenter's Toolbox") >= 0))]You are carrying carpenter's box with you. It contains an axe.
[/if][if (todo("camp.followerKiha()"))]You have someone who might help you. Kiha might be able to assist you.
[/if][if ((flag.SILLY_MODE_ENABLE_FLAG && (player.str >= 70)))]You suddenly have the strange urge to punch trees. Do you punch the tree? 
[/if][if (((((((player.weapon == "MACGRSW") || (player.weapon == "TMACGRSW")) || (player.weapon == "RIPPER1")) || (player.weapon == "TRIPPER1")) || (player.weapon == "RIPPER2")) || (player.weapon == "TRIPPER2")))][if (((player.weapon == "RIPPER2") || (player.weapon == "TRIPPER2")))]You are carrying a Ripper 2.0 with you.
[else][if (((player.weapon == "RIPPER1") || (player.weapon == "TRIPPER1")))]You are carrying a Ripper 1.0 with you.
[else]You are carrying a Machined greatsword with you.
[/if][/if][/if][if (todo("player.isInGoblinMech()"))]You are in goblin mech that have sawblade as melee weapon.
[/if][if (!(((((todo("buttonIsVisible(0)") || todo("buttonIsVisible(1)")) || todo("buttonIsVisible(2)")) || todo("buttonIsVisible(3)")) || todo("buttonIsVisible(4)"))))]**Unfortunately, there is nothing you can do right now.**[/if][/if]

<<<SCENE>>>
---
id: "cabin_progress.punch_tree_minecraft_style"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:159"
todo: 3
---
[if ((player.str >= 90))]Who needs axes when you've got pure strength? Bracing yourself, you crack your knuckles and punch the tree with your mighty strength. Crack begins to form and you keep punching. As soon as the crack gets big enough, a block of wood breaks off. Strangely, the tree floats. [else]Who needs axes when you've got pure strength? Bracing yourself, you crack your knuckles and punch the tree with all your strength. It takes effort and while you're punching the tree, crack appears. It grows bigger as you keep punching. When the crack gets big enough, the log just broke off and the tree strangely floats. [/if]You shrug and pick up the wood block when you hear crashing sound as the tree falls over and splits into many wooden blocks! Surprisingly, they clump together into one bunch. You pick the bunch of wood, noting how easy it is to carry. You return to your camp. 

[do flag ACHIEVEMENT_PROGRESS_DEFORESTER += (10 + floor((player.str / 8)))]**(+[$ (10 + floor((player.str / 8)))] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"), todo("USEFATG_PHYSICAL"))]

<<<SCENE>>>
---
id: "cabin_progress.cut_tree_timber"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:177"
todo: 3
---
[if ((player.weaponName == "large axe"))]You ready your oversized axe. [else][if ((player.weapon == "DL_AXE_"))]You ready your oversized axes. [else]You ready your axe. [/if][/if]With your strength, you hack away at the tree, making wedge-shaped cuts. After ten strikes, you yell "*TIMMMMMMMMBER!*" as the tree falls and lands on the ground with a loud crash. You are quite the fine lumberjack! You then cut the felled tree into pieces and you haul the wood back to your camp.

[do flag ACHIEVEMENT_PROGRESS_DEFORESTER += round(((10 + floor((player.str / 8))) * 1.5))]**(+[$ round(((10 + floor((player.str / 8))) * 1.5))] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"), todo("USEFATG_PHYSICAL"))]

<<<SCENE>>>
---
id: "cabin_progress.cut_tree_mech_timber"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:191"
todo: 8
---
You rev up your [if (todo("player.isInGoblinMech()"))]chainsaw[else][if ((player.weapon == "RIPPER2"))]Ripper 2.0[else][if ((player.weapon == "TRIPPER2"))]Twin Ripper 2.0[else][if ((player.weapon == "RIPPER1"))]Ripper 1.0[else][if ((player.weapon == "TRIPPER1"))]Twin Ripper 1.0[else][if ((player.weapon == "TMACGRSW"))]chainsaw swords[else]chainsaw sword[/if][/if][/if][/if][/if][/if] as the metal teeth begin to spin. [if (todo("player.isInGoblinMech()"))]Pressing the joystick on your command board you move [else]Grabbing a hold of the handle, you press [/if]the blade into the trunk of the tree, watching it cut straight through as wood chips fly all over the place. Eventually you reach the other side of the trunk, and the tree falls over with a mighty thud. You then proceed to cut the trunk into smaller pieces and haul them back to your camp.

[if (todo("player.isInGoblinMech()"))][do flag ACHIEVEMENT_PROGRESS_DEFORESTER += (22 + floor((player.str / 4)))]**(+[$ (22 + floor((player.str / 4)))] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**[else][do flag ACHIEVEMENT_PROGRESS_DEFORESTER += round(((13 + floor((player.str / 7))) * 1.5))]**(+[$ round(((13 + floor((player.str / 7))) * 1.5))] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"), todo("USEFATG_PHYSICAL"))][/if]

<<<SCENE>>>
---
id: "cabin_progress.quarry_site"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Pickaxe", "goto": "cabin_progress.quarry_site_pickaxe", "if": "((keyItem(\"Old Pickaxe\") < 0))"}, {"label": "Mine (N)", "goto": "cabin_progress.quarry_site_mine", "if": "((!((keyItem(\"Old Pickaxe\") < 0))) && (((time.hours <= 5) || (time.hours >= 21))))"}, {"label": "Mine (D)", "goto": "cabin_progress.quarry_site_mine", "if": "((!((keyItem(\"Old Pickaxe\") < 0))) && !(((time.hours <= 5) || (time.hours >= 21))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:222"
todo: 0
---
[if ((status.ResourceNode1 && (statusv("ResourceNode1", 2) >= 5)))]You return to the mountain area where you found before a very good mineral formation.[else]As you explore the mountain area you run into what appears to be a very good mineral formation.[/if][if ((keyItem("Old Pickaxe") < 0))] Next to it is an old pickaxe and leather bag with runic engraving left by a native who likely met an unfortunate end.[/if][if (!(status.ResourceNode1))][do fx createStatusEffect("ResourceNode1", 0, 0, 0, 0)][/if][if ((statusv("ResourceNode1", 2) < 5))][if ((statusv("ResourceNode1", 2) == 4))]You have found this quarry enough times to be able to find it in the future without trouble. ('Quarry' option has been unlocked in Places menu)

[/if][do fx addStatusValue("ResourceNode1", 2, 1)][/if]

<<<SCENE>>>
---
id: "cabin_progress.quarry_site_pickaxe"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "cabin_progress.quarry_site"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:243"
todo: 4
---
You pick up the old mining tool. This should prove useful when digging up gems, ore or stone from the landscape. Also inspecting leather bag it turns oput to be some lowest quality bag enchanted to store ores and other crafting materials in it. (It can store up to 5 pieces of 4 types of crafting materials)[do fx createKeyItem("Old Pickaxe", 0, 0, 0, 0)][do fx createKeyItem("Tarnished Ore Bag (Lowest grade)", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "cabin_progress.quarry_site_mine"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:261"
todo: 11
---
[if ((player.fatigue > (todo("player.maxOverFatigue()") - fn("cabin_progress.gatherWoodsORquarrySiteMineCost"))))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the stone, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"), todo("USEFATG_PHYSICAL"))][do flag ACHIEVEMENT_PROGRESS_YABBA_DABBA_DOO += ((40 + (2 * player.miningLevel)) + (20 * todo("player.newGamePlusMod()")))]**(+[$ ((40 + (2 * player.miningLevel)) + (20 * todo("player.newGamePlusMod()")))] stone[if ((((40 + (2 * player.miningLevel)) + (20 * todo("player.newGamePlusMod()"))) > 1))]s[/if]! [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")] total![if (("StonesResc" >= fn("camp_upgrades.checkMaterialsCapStones")))] Your stone capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((roll("cabin_progress.quarry_site_mine#7:0", 10) == 0))] Along with the stone you managed to dig up [$ (1 + roll("cabin_progress.quarry_site_mine#7:1", (1 + player.miningLevel)))] gems![do stat gems += (1 + roll("cabin_progress.quarry_site_mine#7:1", (1 + player.miningLevel)))][/if][if ((player.miningLevel > 0))][if ((roll("cabin_progress.quarry_site_mine#7:2", 4) == 0))][if ((roll("cabin_progress.quarry_site_mine#7:3", (2 + 1)) == 0))][else][if ((roll("cabin_progress.quarry_site_mine#7:3", (2 + 1)) == 1))][else][if ((roll("cabin_progress.quarry_site_mine#7:3", (2 + 1)) == 2))][else][if ((roll("cabin_progress.quarry_site_mine#7:3", (2 + 1)) == 3))][else]Something bugged! Please report this bug to Ormael/Aimozg.[/if][/if][/if][/if][do fx takeItem("itype")][do goto @camp][else] After attempting to mine an Ore Vein, you ended up with unusable pieces.[/if][else] Your mining skill is too low to find any ore.[/if][/if]

<<<SCENE>>>
---
id: "cabin_progress.find_ore"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:287"
todo: 4
---
[if ((player.miningLevel > 0))][if ((roll("cabin_progress.find_ore#0:0", 4) == 0))][if ((roll("cabin_progress.find_ore#0:1", (2 + 1)) == 0))][else][if ((roll("cabin_progress.find_ore#0:1", (2 + 1)) == 1))][else][if ((roll("cabin_progress.find_ore#0:1", (2 + 1)) == 2))][else][if ((roll("cabin_progress.find_ore#0:1", (2 + 1)) == 3))][else]Something bugged! Please report this bug to Ormael/Aimozg.[/if][/if][/if][/if][do fx takeItem("itype")][do goto @camp][else] After attempting to mine an Ore Vein, you ended up with unusable pieces.[/if][else] Your mining skill is too low to find any ore.[/if]

<<<SCENE>>>
---
id: "cabin_progress.check_toolbox"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:324"
todo: 0
---
[if (((keyItem("Carpenter's Toolbox") >= 0) && (flag.CAMP_CABIN_PROGRESS == 4)))]You should be able to work on your cabin as you have toolbox. 

You take out the book included in your toolbox. It's titled "Carpenter's Guide" and you open the book. There are hundreds of pages, most of them have illustrations on how to use tools and how to build projects. You read through the book, page by page. 

[do stat inte += 1][do flag CAMP_CABIN_PROGRESS = 5][else]You are missing a toolbox. Maybe one of the shops sell these? 

[/if]

<<<SCENE>>>
---
id: "cabin_progress.get_help_from_kiha"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:340"
todo: 3
---
You recall Kiha wields an oversized axe. You call out for her. After a minute, she walks over to you and says "*Yes, my idiot?*" You tell her that you would like her to cut down some trees so you can haul the wood. She nods and yells "*Stand back!*" as you stand back while you watch her easily cut down not one but two trees! With the trees cut down, you and Kiha haul the wood back to your camp. [if ((player.str < 33))]It's a daunting task as you can only carry few of the wood at a time. Even Kiha is far superior to your carrying capacity as she can carry a lot of wood.[/if][if (((player.str >= 33) && (player.str < 66)))]It's quite the chore. Though you can carry several pieces of wood at a time, Kiha is still superior to you when it comes to carrying wood.[/if][if ((player.str >= 66))]You easily tackle the task of carrying wood. You even manage to carry five pieces of wood at a time![/if]

It takes some time but you eventually bring the last of wood back to your camp.

[do flag ACHIEVEMENT_PROGRESS_DEFORESTER += (20 + floor((player.str / 5)))]**(+[$ (20 + floor((player.str / 5)))] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**[do fx fatigue(fn("cabin_progress.gatherWoodsORquarrySiteMineCost"), todo("USEFATG_PHYSICAL"))]

<<<SCENE>>>
---
id: "cabin_progress.no_thanks"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:353"
todo: 0
---
Deciding not to cut down the tree at the moment, you return to your camp.

<<<SCENE>>>
---
id: "cabin_progress.no_thanks2"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:357"
todo: 0
---
Deciding not to work on your cabin right now, you return to the center of your camp.

<<<SCENE>>>
---
id: "cabin_progress.increment_wood_supply"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:362"
todo: 2
---
**(+[$ 0] wood! [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")] total![if (("WoodResc" >= fn("camp_upgrades.checkMaterialsCapWood")))] Your wood capacity is full.[/if])**

<<<SCENE>>>
---
id: "cabin_progress.increment_stone_supply"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:372"
todo: 2
---
**(+[$ 0] stone[if ((0 > 1))]s[/if]! [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")] total![if (("StonesResc" >= fn("camp_upgrades.checkMaterialsCapStones")))] Your stone capacity is full.[/if])**

<<<SCENE>>>
---
id: "cabin_progress.start_cabin_part2"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:383"
todo: 0
---
You take out a paper, feather pen, and ink quill to draw some plans and diagrams. You spend one hour editing and perfecting your plans, reviewing and making some final changes to your plan before you fold the paper and put it away.[do flag CAMP_CABIN_PROGRESS = 6]

<<<SCENE>>>
---
id: "cabin_progress.build_cabin_part1"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "cabin_progress.do_cabin_work1", "if": "(((!((keyItem(\"Carpenter's Toolbox\") < 0))) && ((keyItem(\"Carpenter's Toolbox\") >= 0))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}, {"label": "No", "goto": "cabin_progress.no_thanks2", "if": "(((!((keyItem(\"Carpenter's Toolbox\") < 0))) && ((keyItem(\"Carpenter's Toolbox\") >= 0))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:390"
todo: 3
---
[if ((keyItem("Carpenter's Toolbox") < 0))]You realize you don't have the toolbox to work on your cabin. You let out a sigh.[do goto @camp][else]Now that you have the carpenter's toolbox and your finished plans, you can work on building. Do you start work on framing your cabin? (Cost: 100 nails and 50 wood.)
Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
[if ((keyItem("Carpenter's Toolbox") >= 0))][if ((("NailsResc" >= 100) && ("WoodResc" >= 50)))][else]

**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**[do goto @camp][/if][else]

**You do not have the tools to build.**[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "cabin_progress.do_cabin_work1"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:420"
todo: 4
---
Today is the day you'll actually work on building your own cabin! You clear a space and set up some rocks. You take the book from your toolbox and open it. You turn pages until you come across an instruction on how to construct frame. 

You start to construct a wooden frame according to the instructions. Using your hammer and nails, you put the wood frame together and put it up. You then add temporary supports to ensure it doesn't fall down. You make two more frames of the same shape. Lastly, you construct one more frame, this time the frame is designed to have door and window.

[if (status.CampRathazul)]"*My, my. What are you building?*" Rathazul asks. 

[/if][if (status.PureCampJojo)]"*You're building something?*" Jo[if ((flag.JOJO_BIMBO_STATE == 3))]y[else]jo[/if] asks. 

[/if][if (todo("camp.marbleFollower()"))]"*Sweetie, you're building a cabin? That's nice,*" Marble says. 

[/if][if ((fn("camp.companionsCount") > 0))]You announce that yes, you're building a cabin.

[/if]You nail the frames together and finally you secure the frame to the foundation.

Finally, you construct a wooden frame for the roof. This takes few hours.

[if ((todo("player.canFly()") && (player.str >= 80)))]You use your wings, lift the roof frame and carefully place it on the frame. [else]You construct a temporary ramp to push the roof frame into place. [/if]You then hammer nails in place to secure the roof frame.

**You have finished framing the cabin! You can work on constructing wall.**

[if ((fn("camp.companionsCount") == 1))]Your lone camp follower comes to see what you've been working on. They nod in approval, impressed by your handiwork.[else][if ((fn("camp.companionsCount") > 1))]Your camp followers come to see what you've built so far. Most of them are even impressed.[/if][/if][do flag CAMP_CABIN_PROGRESS = 7][do fx fatigue((fn("cabin_progress.gatherWoodsORquarrySiteMineCost") * 2))]

<<<SCENE>>>
---
id: "cabin_progress.build_cabin_part2"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "cabin_progress.do_cabin_work2", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125))))"}, {"label": "No", "goto": "cabin_progress.no_thanks2", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:445"
todo: 3
---
You can continue working on your cabin. Do you start working on walls and roof? (Cost: 200 nails and 125 wood.)
Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
[if ((keyItem("Carpenter's Toolbox") >= 0))][if ((("NailsResc" >= 200) && ("WoodResc" >= 125)))][else]

**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**[do goto @camp][/if][else]

**You do not have the tools to build.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "cabin_progress.do_cabin_work2"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:468"
todo: 2
---
You walk back to your cabin construction site and resume working. You take out the book and flip pages until you come across instructions on how to finish walls and roof. 

Segment by segment, you nail more wood on one side of the cabin. You move on to the next until the frame is covered. There is a hole where the window and door will be. You then climb up the ladder you have constructed from previous session. You then nail down the wood on roof frame. 

Several hours flew by as you've managed to complete the walls and roof. Finally, you apply paint on the roof and walls to ensure that it's waterproof and protected from the elements. 

**You have finished constructing the walls and roof!**

[do flag CAMP_CABIN_PROGRESS = 8][do fx fatigue((fn("cabin_progress.gatherWoodsORquarrySiteMineCost") * 2))]

<<<SCENE>>>
---
id: "cabin_progress.build_cabin_part3"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "cabin_progress.do_cabin_work3", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}, {"label": "No", "goto": "cabin_progress.no_thanks2", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:482"
todo: 3
---
You can continue working on your cabin. Do you start work on installing door and window for your cabin? (Cost: 100 nails and 50 wood.)
Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
[if ((keyItem("Carpenter's Toolbox") >= 0))][if ((("NailsResc" >= 100) && ("WoodResc" >= 50)))][else]

**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**[do goto @camp][/if][else]

**You do not have the tools to build.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "cabin_progress.do_cabin_work3"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:505"
todo: 2
---
You walk back to your cabin construction site and resume working. You take out the book and flip pages until you come across instructions on how to construct a door.

Following the instructions, you construct a wooden door that comes complete with a window. You frame the doorway and install the door into place.

Next, you flip the book pages until you come across instructions on how to construct a window with functional shutters. You measure and cut the wood into the correct sizes before you nail it together into a frame. Next, you construct two shutters and install the shutters into window frame. Finally, you install the window into place.

**You have finished installing the door and window!**

[do flag CAMP_CABIN_PROGRESS = 9][do fx fatigue((fn("cabin_progress.gatherWoodsORquarrySiteMineCost") * 2))]

<<<SCENE>>>
---
id: "cabin_progress.build_cabin_part4"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "cabin_progress.do_cabin_work4", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 50))))"}, {"label": "No", "goto": "cabin_progress.no_thanks2", "if": "(((keyItem(\"Carpenter's Toolbox\") >= 0)) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:519"
todo: 3
---
You can continue working on your cabin. Do you start work on installing flooring for your cabin? (Cost: 200 nails and 50 wood.)
Nails: [$ "NailsResc"]/[$ todo("checkMaterialsCapNails()")]
Wood: [$ "WoodResc"]/[$ todo("checkMaterialsCapWood()")]
Stone: [$ "StonesResc"]/[$ todo("checkMaterialsCapStones()")]
[if ((keyItem("Carpenter's Toolbox") >= 0))][if ((("NailsResc" >= 200) && ("WoodResc" >= 50)))][else]

**You do not have sufficient resources. You may buy more nails from the carpentry shop in Tel'Adre, get more wood from either the Forest or the Deepwoods and get more stones from some quarry or if you found someone to help you dig some from underground.**[do goto @camp][/if][else]

**You do not have the tools to build.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "cabin_progress.do_cabin_work4"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "cabin_progress.enter_cabin_first_time"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:542"
todo: 2
---
You walk back to your cabin construction site and resume working. You take out the book and flip pages until you come across instructions on how to install wooden flooring.

Following the instructions, you lay some wood on the ground and measure the gap between each wood to be consistent.

Next, you lay the wood and nail them in place. This takes time and effort but by the time you've finished putting the flooring into place, your cabin has wooden flooring ready to be polished. You spend the next few hours painting and polishing your floor.

After spending time painting, you leave the floor to dry.

**You have finished installing the flooring!**

**Congratulations! You have finished your cabin structure! You may want to construct some furniture though.**

[do flag CAMP_CABIN_PROGRESS = 10][do flag CAMP_BUILT_CABIN = 1][do fx fatigue((fn("cabin_progress.gatherWoodsORquarrySiteMineCost") * 2))]

<<<SCENE>>>
---
id: "cabin_progress.enter_cabin_first_time"
npc: "cabin_progress"
image: null
gates: []
effects: []
choices: []
next: "your_cabin.enter_cabin"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CabinProgress.as:559"
todo: 0
---
You enter your newly-constructed cabin. You are proud of what you've built. Except that your cabin is empty.

[do flag CAMP_BUILT_CABIN = 1]

<<<SCENE>>>
---
id: "camp_make_winions.access_make_winions_main_menu"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "T.S.Golem", "goto": "camp_make_winions.make_temporal_stone_golem", "if": "(perk.JobGolemancer)"}, {"label": "P.S.Golem", "goto": "camp_make_winions.make_permanent_stone_golem", "if": "(perk.MasterGolemMaker)"}, {"label": "M.Golem", "goto": "camp_make_winions.make_permanent_steel_golem", "if": "(perk.AdvancedGolemancyTheory)"}, {"label": "T.S.Golem(5x)", "goto": "camp_make_winions.make_temporal_stone_golems", "if": "(perk.TemporalGolemsRestructuration)"}, {"label": "I.P.S.Golem", "goto": "camp_make_winions.make_permanent_improved_stone_golem", "if": "(perk.EpicGolemMaker)"}, {"label": "I.M.Golem", "goto": "camp_make_winions.make_permanent_improved_steel_golem", "if": "(perk.LegendaryGolemMaker)"}, {"label": "T.S.Golem(20x)", "goto": "camp_make_winions.make_temporal_stone_golems_more", "if": "(perk.TemporalGolemsRestructurationEx)"}, {"label": "PutInCore", "goto": "camp_make_winions.put_in_golem_core_into_golem_bag", "if": "((item.GOLCORE && (flag.REUSABLE_GOLEM_CORES_BAG < todo(\"maxReusableGolemCoresBagSize()\"))))"}, {"label": "TakeOutCore", "goto": "camp_make_winions.take_out_golem_core_from_golem_bag", "if": "((flag.REUSABLE_GOLEM_CORES_BAG > 0))"}, {"label": "Upgrades", "goto": "camp_make_winions.upgrades_for_permanent_golems", "if": "(((keyItem(\"Golems, Animations and You\") >= 0)) && ((fn(\"camp_make_winions.counterOfPermanentGolems\") > 0)))"}, {"label": "Back", "goto": "camp.camp_winions_army_sim"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:163"
todo: 6
---
What helper would you like to make?

**Stored golem cores for future reuse when making new golems:** [$ flag.REUSABLE_GOLEM_CORES_BAG] / [$ todo("maxReusableGolemCoresBagSize()")]
[if ((perk.AdvancedGolemancyTheory || perk.EpicGolemMaker))]**Energy Cores:** [$ "EnergyCoreResc"]
[/if]**Stones:** [$ "StonesResc"]
[if (perk.AdvancedGolemancyTheory)]**Metal Pieces:** [$ "MetalPieces"]
**Mechanisms:** [$ "MechanismResc"]
[/if][if (perk.JobGolemancer)]
**Temporal Golems Bag:** [$ flag.TEMPORAL_GOLEMS_BAG] / [$ todo("maxTemporalGolemsBagSize()")] golems
[/if][if (perk.MasterGolemMaker)]**Stone Golems Bag:** [$ flag.PERMANENT_GOLEMS_BAG] / [$ todo("maxPermanentStoneGolemsBagSize()")] golems
[/if][if (perk.EpicGolemMaker)]**Improved Stone Golems Bag:** [$ flag.IMPROVED_PERMANENT_GOLEMS_BAG] / [$ todo("maxPermanentImprovedStoneGolemsBagSize()")] golems
[/if][if (perk.AdvancedGolemancyTheory)]**Steel Golems Bag:** [$ flag.PERMANENT_STEEL_GOLEMS_BAG] / [$ todo("maxPermanentSteelGolemsBagSize()")] golems
[/if][if (perk.LegendaryGolemMaker)]**Improved Steel Golems Bag:** [$ flag.IMPROVED_PERMANENT_STEEL_GOLEMS_BAG] / [$ fn("camp_make_winions.maxPermanentImprovedSteelGolemsBagSize")] golems
[/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_temporal_stone_golem"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:206"
todo: 2
---
[if ((player.mana < fn("camp_make_winions.temporalGolemMakingCost")))]Your mana runs dry halfway through the golem creation process. The rocks you were using crumble, falling apart as the magic binding them together fails.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG == 0)))]You lack a golem core to finish the creation of a golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.TEMPORAL_GOLEMS_BAG == todo("maxTemporalGolemsBagSize()")))]You try to place your new golem into your bag, but it's already full. You groan, annoyed at your embarassing mistake.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 0))][do flag REUSABLE_GOLEM_CORES_BAG -= 1][else][do fx destroyItems("GOLCORE", 1)][/if]You draw a seal in the ground, placing a ring of stones along the inside edge. Next, you put the golem core in the middle of the seal, with another line of smaller stones around the core. With the groundwork done, you stand back and begin to chant, mana flowing from your hands into the seal. The stones glow, the smaller ring coating the core as it rises from the ground. One by one, the stones on the outer ring leap from the earth, attaching to the core and forming a rough bumanoid shape, just over six feet tall. The golem stands, the seal vanishing from the earth. You order the newly created golem to come to you, storing it in your golem bag.[if ((flag.TEMPORAL_GOLEMS_BAG < 1))][do flag TEMPORAL_GOLEMS_BAG = 1][else][do flag TEMPORAL_GOLEMS_BAG += 1][/if][do goto camp_make_winions.access_make_winions_main_menu][if (perk.TemporalGolemsRestructuration)][do fx advanceMinutes(5)][else][do fx advanceMinutes(10)][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_temporal_stone_golems"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:234"
todo: 2
---
[if ((player.mana < (fn("camp_make_winions.temporalGolemMakingCost") * 5)))]Your mana runs dry halfway through the golem creation process. The rocks you were using crumble, falling apart as the magic binding them together fails.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 5)))]You lack golem cores to finish the creation of the golems.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.TEMPORAL_GOLEMS_BAG > (todo("maxTemporalGolemsBagSize()") - 5)))]You try to place your new golem into your bag, but it's already full. You groan, annoyed at your embarassing mistake.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 4))][do flag REUSABLE_GOLEM_CORES_BAG -= 5][else][do fx destroyItems("GOLCORE", 5)][/if]You draw five seals in the ground, each with a ring of stones, golem core in the middle and another line of smaller stones. With the groundwork done, you stand back and begin to chant, mana flowing from your hands into the seals. The stones glow, the smaller rings coating the five cores as they rise from the ground. One by one, the stones cover the cores, forming five rough bumanoid shapes. The golems stand, the seals vanishing from the earth. You order the newly created golems to come to you, storing them in your golem bag.[do flag TEMPORAL_GOLEMS_BAG += 5][do goto camp_make_winions.access_make_winions_main_menu][if (perk.TemporalGolemsRestructurationEx)][do fx advanceMinutes(15)][else][do fx advanceMinutes(20)][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_temporal_stone_golems_more"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:261"
todo: 2
---
[if ((player.mana < (fn("camp_make_winions.temporalGolemMakingCost") * 20)))]Your mana runs dry halfway through the golem creation process. The rocks you were using crumble, falling apart as the magic binding them together fails.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 20)))]You lack golem cores to finish the creation of the golems.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.TEMPORAL_GOLEMS_BAG > (todo("maxTemporalGolemsBagSize()") - 20)))]Your golem bag may be able to store 20 golems, but you still have too many.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 19))][do flag REUSABLE_GOLEM_CORES_BAG -= 20][else][do fx destroyItems("GOLCORE", 20)][/if]You draw a complex seal on the ground with 20 node points, complete with golem core and a pile of stones. Once done, you stand back and begin to seep your mana into the seal. Each pile becomes a 6 feet tall golem. Finishing the work on your creations, you store them in your 'golem bag'.[do flag TEMPORAL_GOLEMS_BAG += 20][do goto camp_make_winions.access_make_winions_main_menu][do fx advanceMinutes(40)][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_permanent_stone_golem"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:287"
todo: 3
---
[if ((player.mana < fn("camp_make_winions.permanentStoneGolemMakingCost")))]Your mana is too low to finish golem creation.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 1)))]You lack a golem core to finish the creation of a golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && !(item.ELSHARD)))]You don't have the elemental shards you need to upgrade your golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("StonesResc" < 10))]You lack high quality stones to use as the body for your new golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.PERMANENT_GOLEMS_BAG == todo("maxPermanentStoneGolemsBagSize()")))]There's no more space in your golem bag.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 0))][do flag REUSABLE_GOLEM_CORES_BAG -= 1][else][do fx destroyItems("GOLCORE", 1)][/if][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && item.ELSHARD))][do fx destroyItems("ELSHARD", 1)][/if]You draw a seal in the ground around the pile of high quality stones that will soon be your servant. Once done you put golem core in pile, stand back and begin to seep your mana inside of the pile till it form 6 feet tall shape. Finishing the work on your creation you store it in your 'golem bag'.[if ((flag.PERMANENT_GOLEMS_BAG < 1))][do flag PERMANENT_GOLEMS_BAG = 1][else][do flag PERMANENT_GOLEMS_BAG += 1][/if][do goto camp_make_winions.access_make_winions_main_menu][do fx advanceMinutes(20)][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_permanent_improved_stone_golem"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:326"
todo: 4
---
[if ((player.mana < fn("camp_make_winions.permanentImprovedStoneGolemMakingCost")))]Your mana runs dry halfway through the golem creation process. The rocks you were using crumble, falling apart as the magic binding them together fails.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 3)))]You lack golem cores.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("EnergyCoreResc" < 1))]You don't have an energy core. No power, no golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && !(item.ELSHARD)))]You lack the elemental shard you need.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("StonesResc" < 50))]You lack high quality stones to use as body for your new golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.IMPROVED_PERMANENT_GOLEMS_BAG == todo("maxPermanentImprovedStoneGolemsBagSize()")))]There's no more space in your golem bag.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 3))][do flag REUSABLE_GOLEM_CORES_BAG -= 3][else][do fx destroyItems("GOLCORE", 3)][/if][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && item.ELSHARD))][do fx destroyItems("ELSHARD", 1)][/if]You draw a seal in the ground around the pile of high quality stones, which were arranged in the form of a gigantic four armed shape. Once done you put the energy core in the upper section of the torso and golem cores in a pile at the golem's future chest in a triangle formation. You stand back and begin to seep your mana toward the laying stones. Slowly all the stones and cores connect with threads of magic, forming a hulking, 12 foot tall shape. Making some last adjustments to the cores, you store it in your 'golem bag'.[if ((flag.IMPROVED_PERMANENT_GOLEMS_BAG < 1))][do flag IMPROVED_PERMANENT_GOLEMS_BAG = 1][else][do flag IMPROVED_PERMANENT_GOLEMS_BAG += 1][/if][do goto camp_make_winions.access_make_winions_main_menu][do fx advanceMinutes(40)][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_permanent_steel_golem"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:372"
todo: 5
---
[if ((player.mana < fn("camp_make_winions.permanentSteelGolemMakingCost")))]Your mana is too low to make another golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 1)))]You need more golem cores.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("EnergyCoreResc" < 2))]You lack energy cores.[do goto camp_make_winions.access_make_winions_main_menu][else][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && !(item.ELSHARD)))]You lack the elemental shards for this work.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("MetalPieces" < 10))]You don't have enough metal to make a new golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("MechanismResc" < 4))]You lack mechanisms for your new golem body.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.PERMANENT_STEEL_GOLEMS_BAG == todo("maxPermanentSteelGolemsBagSize()")))]Your golem bag is already full.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 0))][do flag REUSABLE_GOLEM_CORES_BAG -= 1][else][do fx destroyItems("GOLCORE", 1)][/if][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && item.ELSHARD))][do fx destroyItems("ELSHARD", 1)][/if]You draw a seal in the ground, and inside, you delicately place a golem core, wrapping it in metal pieces. Mechanisms branch out, forming a rough torso, and you attach golem cores throughout the frame, ending with humanoid arms and legs, wrapped in solid metal. You stand back, examining your handiwork for a moment, before splaying your fingers out over it. You pull mana through your body, tendrils of power lancing into the now clattering metal frame.One by one, the cores you placed by the limbs light up, making your creation glow from within. A powerful humming noise sounds, and the mechanisms on the limbs begin to move. As you watch, with bated breath, your lumbering creation bends its legs, levering itself to its spiked feet. Standing over seven feet tall, with glowing red sensory units covered with blackened steel, your creation is imposing, at the very least. It marches itself to you, and you store it in your golem bag[if ((flag.PERMANENT_STEEL_GOLEMS_BAG < 1))][do flag PERMANENT_STEEL_GOLEMS_BAG = 1][else][do flag PERMANENT_STEEL_GOLEMS_BAG += 1][/if][do goto camp_make_winions.access_make_winions_main_menu][do fx advanceMinutes(20)][/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.make_permanent_improved_steel_golem"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:424"
todo: 4
---
[if ((player.mana < fn("camp_make_winions.permanentImprovedSteelGolemMakingCost")))]You don't have the mana to make another golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((!(item.GOLCORE) && (flag.REUSABLE_GOLEM_CORES_BAG < 3)))]Upon closer inspection of your supplies, you realize you don't have enough golem cores![do goto camp_make_winions.access_make_winions_main_menu][else][if (("EnergyCoreResc" < 6))]Your new creation will need power, and you don't have enough cores for it![do goto camp_make_winions.access_make_winions_main_menu][else][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && !(item.ELSHARD)))]You lack elemental shard to finish golem creation.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("MetalPieces" < 50))]Your metal reserves are low. You'll need to find some more before you can make more golems.[do goto camp_make_winions.access_make_winions_main_menu][else][if (("MechanismResc" < 12))]You lack the mechanisms for your new golem.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.IMPROVED_PERMANENT_STEEL_GOLEMS_BAG == fn("camp_make_winions.maxPermanentImprovedSteelGolemsBagSize")))]Your golem bag is full. You cannot store any more.[do goto camp_make_winions.access_make_winions_main_menu][else][if ((flag.REUSABLE_GOLEM_CORES_BAG > 3))][do flag REUSABLE_GOLEM_CORES_BAG -= 3][else][do fx destroyItems("GOLCORE", 3)][/if][if (((status.GolemUpgrades1 && (statusv("GolemUpgrades1", 3) > 0)) && item.ELSHARD))][do fx destroyItems("ELSHARD", 1)][/if]You draw a seal in the ground around the body of your future servant. All parts are put in precise place be it mechanisms or each energy cores hidden beneath metal plates. Once done you put golem cores at the golem's future chest in a triangle formation and cover them with last two metal plates. You stand back and begin to seep your mana toward the laying parts as it begin to connect each part of the future golem body. After few moments mechanisms comes alive supplied with energy from inserted energy cores under main cores control. It slowly rising up reaching a bit over 14 feet tall with six arms and whole body covered by metal plates and glowing red eyes. Finishing the work on your creation you store it in your 'golem bag'.[if ((flag.IMPROVED_PERMANENT_STEEL_GOLEMS_BAG < 1))][do flag IMPROVED_PERMANENT_STEEL_GOLEMS_BAG = 1][else][do flag IMPROVED_PERMANENT_STEEL_GOLEMS_BAG += 1][/if][do goto camp_make_winions.access_make_winions_main_menu][do fx advanceMinutes(40)][/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.put_in_golem_core_into_golem_bag"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_make_winions_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:477"
todo: 0
---
In order to have some free space in your backpack you put one of golem cores into your bag.

[do fx destroyItems("GOLCORE", 1)][do flag REUSABLE_GOLEM_CORES_BAG += 1]

<<<SCENE>>>
---
id: "camp_make_winions.take_out_golem_core_from_golem_bag"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_make_winions_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:484"
todo: 0
---
In order to not overload your bag for reusable golem cores you take one out, putting it in your backpack.

[do flag REUSABLE_GOLEM_CORES_BAG -= 1][do fx takeItem("GOLCORE")]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "MultiAtks", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks"}, {"label": "I.M.Circ.", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit"}, {"label": "Elem.Weapons", "goto": "camp_make_winions.upgrades_for_permanent_golems_elemental_weaponry", "if": "(((status.GolemUpgrades1 && (statusv(\"GolemUpgrades1\", 3) == 0)) || !(status.GolemUpgrades1)))"}, {"label": "Back", "goto": "camp_make_winions.access_make_winions_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:491"
todo: 0
---
You takes out the 'Golems, Animations and You' manual from your bag and opening it at index. Which one upgrade should you apply to your golems?

**Stones:** [$ "StonesResc"]
[if (perk.AdvancedGolemancyTheory)]**Metal Pieces:** [$ "MetalPieces"]
[/if]
<u>Index of upgrades:</u>

-Multi Attacks (Rank: [if (status.GolemUpgrades1)][$ statusv("GolemUpgrades1", 1)][else]0[/if]) (Passive)
-Improved Mana Circuit (Rank: [if (status.GolemUpgrades1)][$ statusv("GolemUpgrades1", 2)][else]0[/if]) (-[if (status.GolemUpgrades1)][$ (statusv("GolemUpgrades1", 2) * 15)][else]0[/if]% req. mana for activation, +[if (status.GolemUpgrades1)][$ (statusv("GolemUpgrades1", 2) * 25)][else]0[/if]% base dmg) (Passive)
-Elemental Weaponry ([$ "Inactive"])

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "MultiAtks(1)", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank1", "if": "((statusv(\"GolemUpgrades1\", 1) == 0))"}, {"label": "MultiAtks(2)", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank2", "if": "((!((statusv(\"GolemUpgrades1\", 1) < 1))) && ((statusv(\"GolemUpgrades1\", 1) == 1)))"}, {"label": "Back", "goto": "camp_make_winions.upgrades_for_permanent_golems"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:525"
todo: 0
---


<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank1_yes", "if": "((player.mana >= (100 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}, {"label": "No", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks", "if": "((player.mana >= (100 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:536"
todo: 0
---
You decided to work on multi attack upgrade of your golem.

Checking the page for this upgrade, you see it would req. 100 mana for each permanent golem to make that modification.

[if ((player.mana >= (100 * fn("camp_make_winions.counterOfPermanentGolems"))))][else]It seems you're too low on mana to proceed with this upgrade.

[do goto camp_make_winions.upgrades_for_permanent_golems_multi_attacks][/if]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank1_yes"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:546"
todo: 1
---
Focusing on the instructions, you take each permanent golem out of your bag and start engraving new mana pathways. It's slow work, but you know that a 2nd attack is worth the time. Each attack will drain more mana from you, but you deem the cost worth it.
[do fx addStatusValue("GolemUpgrades1", 1, 1)][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank2"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank2_yes", "if": "((player.mana >= (100 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}, {"label": "No", "goto": "camp_make_winions.upgrades_for_permanent_golems_multi_attacks", "if": "((player.mana >= (100 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:553"
todo: 0
---
You decided to work on multi attack upgrade of your golem.

Checking page for this upgrade you see it would req. 100 mana per each possesed permanent golem to make that modification.

[if ((player.mana >= (100 * fn("camp_make_winions.counterOfPermanentGolems"))))][else]It seems you're too low on mana to proceed with this upgrade.

[do goto camp_make_winions.upgrades_for_permanent_golems_multi_attacks][/if]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks_rank2_yes"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.upgrades_for_permanent_golems_multi_attacks"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:563"
todo: 1
---
Focusing on the instructions, you take each permanent golem out of your bag and start engraving new mana pathways. It's slow work, but you know that a 3rd attack is worth the time. Each attack will drain more mana from you, but you deem the cost worth it.
[do fx addStatusValue("GolemUpgrades1", 1, 1)][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "I.M.Circ.(1)", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_rank1", "if": "((statusv(\"GolemUpgrades1\", 2) == 0))"}, {"label": "I.M.Circ.(2)", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuits", "if": "((!((statusv(\"GolemUpgrades1\", 2) < 1))) && ((statusv(\"GolemUpgrades1\", 2) == 1)))"}, {"label": "I.M.Circ.(3)", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuits", "if": "(((perk.EpicGolemMaker) && !((statusv(\"GolemUpgrades1\", 2) < 2))) && ((statusv(\"GolemUpgrades1\", 2) == 2)))"}, {"label": "I.M.Circ.(4)", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuits", "if": "(((perk.EpicGolemMaker3rdCircle) && !((statusv(\"GolemUpgrades1\", 2) < 3))) && ((statusv(\"GolemUpgrades1\", 2) == 3)))"}, {"label": "I.M.Circ.(5)", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuits", "if": "(((perk.LegendaryGolemMaker2ndCircle) && !((statusv(\"GolemUpgrades1\", 2) < 4))) && ((statusv(\"GolemUpgrades1\", 2) == 4)))"}, {"label": "Back", "goto": "camp_make_winions.upgrades_for_permanent_golems"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:570"
todo: 0
---


<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_rank1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_rank1_yes", "if": "((player.mana >= (150 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}, {"label": "No", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit", "if": "((player.mana >= (150 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:605"
todo: 0
---
You decided to work on mana circuits upgrade of your golem.

Checking page for this upgrade you see it would req. 150 mana per each possesed permanent golem to make that modification.

[if ((player.mana >= (150 * fn("camp_make_winions.counterOfPermanentGolems"))))][else]It seems you're too low on mana to proceed with this upgrade.

[do goto camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit][/if]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_rank1_yes"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:615"
todo: 1
---
Focusing on the instructions, you take out each permanent golem out of your bag. You sit down beside each golem, removing the old mana circuits. Once that's done, you engrave new, more efficient pathways. Once you're done, these new and improved golems will not only be more effective in combat, but also be much easier on your mana reserves.
[do fx addStatusValue("GolemUpgrades1", 2, 1)][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuits"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_yes", "if": "((player.mana >= (150 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}, {"label": "No", "goto": "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit", "if": "((player.mana >= (150 * fn(\"camp_make_winions.counterOfPermanentGolems\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:622"
todo: 0
---
You decided to work on mana circuits upgrade of your golem.

Checking the page for this upgrade, you see it would req. 150 mana for each permanent golem to make that modification.

[if ((player.mana >= (150 * fn("camp_make_winions.counterOfPermanentGolems"))))][else]It seems you're too low on mana to proceed with this upgrade.

[do goto camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit][/if]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit_yes"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.upgrades_for_permanent_golems_improved_mana_circuit"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:632"
todo: 1
---
Focusing on the instructions, you take out each permanent golem out of your bag. You sit down beside each golem, removing the old mana circuits. Once that's done, you engrave new, more efficient pathways. Once you're done, these new and improved golems will not only be more effective in combat, but also be much easier on your mana reserves.\n[do fx addStatusValue("GolemUpgrades1", 2, 1)][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_elemental_weaponry"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.upgrades_for_permanent_golems_elemental_weaponry_yes", "if": "(((player.mana >= (25 * fn(\"camp_make_winions.counterOfPermanentGolems\"))) && item.ELSHARD))"}, {"label": "No", "goto": "camp_make_winions.upgrades_for_permanent_golems", "if": "(((player.mana >= (25 * fn(\"camp_make_winions.counterOfPermanentGolems\"))) && item.ELSHARD))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:639"
todo: 0
---
You decided to work on mana circuits upgrade of your golem.

Checking page for this upgrade you see it would req. 25 mana and 1 elemental shard per each possesed permanent golem to make that modification.

[if (((player.mana >= (25 * fn("camp_make_winions.counterOfPermanentGolems"))) && item.ELSHARD))][else]It seems you're too low on mana or lacking elemental shards to proceed with this upgrade.

[do goto camp_make_winions.upgrades_for_permanent_golems][/if]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_elemental_weaponry_yes"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.upgrades_for_permanent_golems"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:649"
todo: 1
---
[do fx destroyItems("ELSHARD", fn("camp_make_winions.counterOfPermanentGolems"))]Focusing on the instruction you take out each permanent golem out of your bag and start slow process of engraving patchways using elemental shards as material and mana as medium to do allow shards become engraving. After finished process each golem have new multicolor shining think patterns over their arms that would allow to convert pure mana into specific elemental mana.
[if (status.GolemUpgrades1)][do fx addStatusValue("GolemUpgrades1", 3, 1)][else][do fx createStatusEffect("GolemUpgrades1", 0, 0, 1, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.upgrades_for_permanent_golems_poisoned_weaponry"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:658"
todo: 0
---


<<<SCENE>>>
---
id: "camp_make_winions.post_fight_golem_options1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Scavenge", "goto": "camp_make_winions.golem_scavenge1"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:675"
todo: 0
---
What you gonna do now?

<<<SCENE>>>
---
id: "camp_make_winions.post_fight_golem_options2"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Scavenge", "goto": "camp_make_winions.golem_scavenge2"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:682"
todo: 0
---
[if (!(status.GolemScavenge))][do fx createStatusEffect("GolemScavenge", (2 + roll("camp_make_winions.post_fight_golem_options2#0:0", 2)), 0, 0, 0)][/if]What you gonna do now?

Amount of golems you can scavenge: [$ statusv("GolemScavenge", 1)]

<<<SCENE>>>
---
id: "camp_make_winions.post_fight_golem_options3"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Scavenge", "goto": "camp_make_winions.golem_scavenge3"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:690"
todo: 0
---
What you gonna do now?

<<<SCENE>>>
---
id: "camp_make_winions.post_fight_golem_options4"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Scavenge", "goto": "camp_make_winions.golem_scavenge4"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:697"
todo: 0
---
[if (!(status.GolemScavenge))][do fx createStatusEffect("GolemScavenge", (2 + roll("camp_make_winions.post_fight_golem_options4#0:0", 2)), 1, 0, 0)][/if]What you gonna do now?

Amount of golems you can scavenge: [$ statusv("GolemScavenge", 1)]

<<<SCENE>>>
---
id: "camp_make_winions.golem_scavenge1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:705"
todo: 1
---
You sit down by the golem and begin extracting the core from the big chunk that remains of its chest. [if ((((roll("camp_make_winions.golem_scavenge1#0:0", 4) == 0) || perk.JobGolemancer) || todo("player.isTechSavvyPC()")))]At first the core resists, but after a few tries you successfully manage to harvest the golem core.[do goto camp_make_winions.take_core][else]Sadly despite your best efforts the core is damaged during the extraction and rendered useless.[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_make_winions.golem_scavenge2"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:717"
todo: 1
---
You sit down by the golem and begin extracting the core from the big chunk that remains of its chest. [do fx addStatusValue("GolemScavenge", 1, -(1))][if (((((roll("camp_make_winions.golem_scavenge2#0:0", 4) == 0) || (statusv("GolemScavenge", 1) == 0)) || perk.JobGolemancer) || todo("player.isTechSavvyPC()")))]At first the core resists, but after a few tries you successfully manage to harvest the golem core.[do goto camp_make_winions.take_core][else]Sadly despite your best efforts the core is damaged during the extraction and rendered useless.[if (status.GolemScavenge)][do goto camp_make_winions.golem_scavenge2][else][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.golem_scavenge3"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:731"
todo: 3
---
You sit down by the golem and begin extracting the core from the big chunk that remains of its chest. [if ((((roll("camp_make_winions.golem_scavenge3#0:0", 4) == 0) || perk.JobGolemancer) || todo("player.isTechSavvyPC()")))]At first the core resist but after a few tries you successfully manage to harvest the golem core. Not one to waste spare material you gather the remaining stone. (+2 stones)[do goto camp_make_winions.take_core][else]Sadly despite your best efforts the core is damaged during the extraction and rendered useless. Not one to waste spare material you gather the remaining stone. (+5 stones)[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_make_winions.golem_scavenge4"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:745"
todo: 3
---
You sit down by the golem and begin extracting the core from the big chunk that remains of its chest. [do fx addStatusValue("GolemScavenge", 1, -(1))][if (((((roll("camp_make_winions.golem_scavenge4#0:0", 4) == 0) || (statusv("GolemScavenge", 1) == 0)) || perk.JobGolemancer) || todo("player.isTechSavvyPC()")))]At first the core resist but after a few tries you successfully manage to harvest the golem core. Not one to waste spare material you gather the remaining stone. (+2 stones)[do goto camp_make_winions.take_core][else]Sadly despite your best efforts the core is damaged during the extraction and rendered useless. Not one to waste spare material you gather the remaining stone. (+5 stones)[if (status.GolemScavenge)][do goto camp_make_winions.golem_scavenge4][else][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.access_summon_elementals_main_menu"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Summon(N)", "goto": "camp_make_winions.summoning_elementals_submenu", "if": "((perk.JobElementalConjurer && (fn(\"camp_make_winions.currentSizeOfElementalsArmy\") < todo(\"maxSizeOfElementalsArmy()\"))))"}, {"label": "ElementUp", "goto": "camp_make_winions.elementa_lvl_up", "if": "((fn(\"camp_make_winions.currentSizeOfElementalsArmy\") > 0))"}, {"label": "Summon(E)", "goto": "camp_make_winions.summoning_epic_elementals_submenu", "if": "((perk.JobElementalConjurer && ((fn(\"camp_make_winions.currentSizeOfElementalsArmy\") + 1) < todo(\"maxSizeOfElementalsArmy()\"))))"}, {"label": "ElementUp(E)", "goto": "camp_make_winions.elementa_lvl_up_epic", "if": "((statusv(\"SummonedElementals\", 2) > 0))"}, {"label": "Explore", "goto": "exploration.go_search_for_pearls", "if": "(fn(\"camp_make_winions.canSearchForPearls\"))"}, {"label": "E.S.Conv.", "goto": "camp_make_winions.elemental_shards_conversion", "if": "((statusv(\"ElementalEnergyConduits\", 3) >= 1))"}, {"label": "EvocationTome", "goto": "camp_make_winions.evocation_tome"}, {"label": "Back", "goto": "camp.camp_winions_army_sim"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:827"
todo: 3
---
Which one elemental would you like to summon or promote to higher rank?

[if (perk.JobElementalConjurer)]Current limit for elemental summons: [$ todo("maxSizeOfElementalsArmy()")] different types of elementals
Current summoned elementals count
*[if (status.SummonedElementals)]-Normal: [$ statusv("SummonedElementals", 1)] ([$ statusv("SummonedElementals", 1)])
-Epic: [$ statusv("SummonedElementals", 2)] ([$ (statusv("SummonedElementals", 2) * 2)])
[/if]-Unique: ? (?)*

[/if][if (status.ElementalEnergyConduits)]Elemental Energy Stored in Conduits: *[$ statusv("ElementalEnergyConduits", 1)] / [$ statusv("ElementalEnergyConduits", 2)]*

[/if]**Currently summoned elementals:***[if (status.SummonedElementalsAir)]
Air[if ((statusv("SummonedElementalsAir", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsAir", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsAir", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsAir", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsAir", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsAir", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsAir", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsAir", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsAir", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsAir", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsAir", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 32))] ((Peak) Viscount Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 33))] ((Low) Earl Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 34))] ((Mid) Earl Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 35))] ((Advanced) Earl Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 36))] ((Peak) Earl Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 37))] ((Low) Marquess Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 38))] ((Mid) Marquess Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 39))] ((Advanced) Marquess Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 40))] ((Peak) Marquess Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 41))] ((Low) Duke Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 42))] ((Mid) Duke Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 43))] ((Advanced) Duke Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 44))] ((Peak) Duke Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 45))] ((Low) Prince Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 46))] ((Mid) Prince Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 47))] ((Advanced) Prince Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 48))] ((Peak) Prince Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 49))] ((Low) King Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 50))] ((Mid) King Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 51))] ((Advanced) King Rank)[/if][if ((statusv("SummonedElementalsAir", 2) == 52))] ((Peak) King Rank)[/if][/if][if (status.SummonedElementalsEarth)]
Earth[if ((statusv("SummonedElementalsEarth", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsEarth", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsEarth", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsEarth", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsEarth", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsEarth", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsEarth", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsEarth", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsEarth", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsEarth", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsEarth", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsEarth", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsFire)]
Fire[if ((statusv("SummonedElementalsFire", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsFire", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsFire", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsFire", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsFire", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsFire", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsFire", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsFire", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsFire", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsFire", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsFire", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsFire", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsWater)]
Water[if ((statusv("SummonedElementalsWater", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsWater", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsWater", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsWater", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsWater", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsWater", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsWater", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsWater", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsWater", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsWater", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsWater", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsWater", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsEther)]
Ether[if ((statusv("SummonedElementalsEther", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsEther", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsEther", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsEther", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsEther", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsEther", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsEther", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsEther", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsEther", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsEther", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsEther", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsEther", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsWood)]
Wood[if ((statusv("SummonedElementalsWood", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsWood", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsWood", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsWood", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsWood", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsWood", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsWood", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsWood", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsWood", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsWood", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsWood", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsWood", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsMetal)]
Metal[if ((statusv("SummonedElementalsMetal", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsMetal", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsMetal", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsMetal", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsMetal", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsMetal", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsMetal", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsMetal", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsMetal", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsMetal", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsMetal", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsMetal", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsIce)]
Ice[if ((statusv("SummonedElementalsIce", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsIce", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsIce", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsIce", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsIce", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsIce", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsIce", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsIce", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsIce", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsIce", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsIce", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsIce", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsLightning)]
Lightning[if ((statusv("SummonedElementalsLightning", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsLightning", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsLightning", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsLightning", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsLightning", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsLightning", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsLightning", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsLightning", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsLightning", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsLightning", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsLightning", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsLightning", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsDarkness)]
Darkness[if ((statusv("SummonedElementalsDarkness", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsDarkness", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsPoison)]
Poison[if ((statusv("SummonedElementalsPoison", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsPoison", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsPoison", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsPoison", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsPoison", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsPoison", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsPoison", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsPoison", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsPoison", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsPoison", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsPoison", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsPoison", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsPurity)]
Purity[if ((statusv("SummonedElementalsPurity", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsPurity", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsPurity", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsPurity", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsPurity", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsPurity", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsPurity", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsPurity", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsPurity", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsPurity", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsPurity", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsPurity", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsCorruption)]
Corruption[if ((statusv("SummonedElementalsCorruption", 2) == 1))] (Rank 0)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 2))] (Rank 1)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 3))] (Rank 2)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 4))] (Rank 3)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 5))] (Rank 4)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 6))] (Rank 5)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 7))] (Rank 6)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 8))] (Rank 7)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 9))] (Rank 8)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 10))] (Rank 9)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 11))] (9th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 12))] (8th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 13))] (7th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 14))] (6th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 15))] (5th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 16))] (4th Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 17))] (3rd Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 18))] (2nd Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 19))] (1st Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 20))] (Grand Elder Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 21))] ((Low) Lord Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 22))] ((Mid) Lord Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 23))] ((Advanced) Lord Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 24))] ((Peak) Lord Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 25))] ((Low) Baron Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 26))] ((Mid) Baron Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 27))] ((Advanced) Baron Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 28))] ((Peak) Baron Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 29))] ((Low) Viscount Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 30))] ((Mid) Viscount Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 31))] ((Advanced) Viscount Rank)[/if][if ((statusv("SummonedElementalsCorruption", 2) == 32))] ((Peak) Viscount Rank)[/if][/if][if (status.SummonedElementalsAirE)]
Air **(Elite)**[if ((statusv("SummonedElementalsAirE", 2) == 1))] (Rank 1)[/if][if ((statusv("SummonedElementalsAirE", 2) == 2))] (Rank 2)[/if][if ((statusv("SummonedElementalsAirE", 2) == 3))] (Rank 3)[/if][if ((statusv("SummonedElementalsAirE", 2) == 4))] (Rank 4)[/if][if ((statusv("SummonedElementalsAirE", 2) == 5))] (Elder Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 6))] (Lord Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 7))] (Baron Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 8))] (Viscount Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 9))] (Earl Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 10))] (Marquess Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 11))] (Duke Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 12))] (Prince Rank)[/if][if ((statusv("SummonedElementalsAirE", 2) == 13))] (King Rank)[/if][/if][if (status.SummonedElementalsEarthE)]
Earth **(Elite)**[if ((statusv("SummonedElementalsEarthE", 2) == 1))] (Rank 1)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 2))] (Rank 2)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 3))] (Rank 3)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 4))] (Rank 4)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 5))] (Elder Rank)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 6))] (Lord Rank)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 7))] (Baron Rank)[/if][if ((statusv("SummonedElementalsEarthE", 2) == 8))] (Viscount Rank)[/if][/if][if (status.SummonedElementalsFireE)]
Fire **(Elite)**[if ((statusv("SummonedElementalsFireE", 2) == 1))] (Rank 1)[/if][if ((statusv("SummonedElementalsFireE", 2) == 2))] (Rank 2)[/if][if ((statusv("SummonedElementalsFireE", 2) == 3))] (Rank 3)[/if][if ((statusv("SummonedElementalsFireE", 2) == 4))] (Rank 4)[/if][if ((statusv("SummonedElementalsFireE", 2) == 5))] (Elder Rank)[/if][if ((statusv("SummonedElementalsFireE", 2) == 6))] (Lord Rank)[/if][if ((statusv("SummonedElementalsFireE", 2) == 7))] (Baron Rank)[/if][if ((statusv("SummonedElementalsFireE", 2) == 8))] (Viscount Rank)[/if][/if][if (status.SummonedElementalsWaterE)]
Water **(Elite)**[if ((statusv("SummonedElementalsWaterE", 2) == 1))] (Rank 1)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 2))] (Rank 2)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 3))] (Rank 3)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 4))] (Rank 4)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 5))] (Elder Rank)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 6))] (Lord Rank)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 7))] (Baron Rank)[/if][if ((statusv("SummonedElementalsWaterE", 2) == 8))] (Viscount Rank)[/if][/if]*

<<<SCENE>>>
---
id: "camp_make_winions.elementa_lvl_up"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1391"
todo: 16
---


<<<SCENE>>>
---
id: "camp_make_winions.elemental_lvl_up_cost_check"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "btnName", "goto": "@camp", "if": "((!(((fn(\"camp_make_winions.rankUpElementalManaCost\") * 0) > player.mana))) && !((todo(\"player.maxOverFatigue()\") <= (player.fatigue + (fn(\"camp_make_winions.rankUpElementalFatigueCost\") * 0)))))"}, {"label": "Back", "goto": "camp_make_winions.elementa_lvl_up"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1446"
todo: 1
---
It will cost you [$ (fn("camp_make_winions.rankUpElementalManaCost") * 0)] mana and [$ (fn("camp_make_winions.rankUpElementalFatigueCost") * 0)] fatigue. Are you sure you want to proceed?[if (perk.ElementalConjurerKnowledgeEx)]

You could also replace mana and fatigue by elemental energy ([$ ((fn("camp_make_winions.rankUpElementalElementalEnergyCost") * 0) / 4)]) stored into energy conduits. (Elemental energy would have priority on what resources are gonna be used)

[if (status.ElementalEnergyConduits)]Elemental Energy Stored in Conduits: *[$ statusv("ElementalEnergyConduits", 1)] / [$ statusv("ElementalEnergyConduits", 2)]*

[/if][/if]

<<<SCENE>>>
---
id: "camp_make_winions.elementa_lvl_up_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Air", "goto": "camp_make_winions.rank_up_elemental_air_epic", "if": "((((status.SummonedElementalsAirE && (statusv(\"SummonedElementalsAirE\", 2) < 8))) && ((statusv(\"ElementalEnergyConduits\", 1) >= (statusv(\"SummonedElementalsAirE\", 2) * fn(\"camp_make_winions.rankUpElementalElementalEnergyCost\"))))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE > statusv(\"SummonedElementalsAirE\", 2))))"}, {"label": "Earth", "goto": "camp_make_winions.rank_up_elemental_earth_epic", "if": "((((status.SummonedElementalsEarthE && (statusv(\"SummonedElementalsEarthE\", 2) < 8))) && ((statusv(\"ElementalEnergyConduits\", 1) >= (statusv(\"SummonedElementalsEarthE\", 2) * fn(\"camp_make_winions.rankUpElementalElementalEnergyCost\"))))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE > statusv(\"SummonedElementalsEarthE\", 2))))"}, {"label": "Fire", "goto": "camp_make_winions.rank_up_elemental_fire_epic", "if": "((((status.SummonedElementalsFireE && (statusv(\"SummonedElementalsFireE\", 2) < 8))) && ((statusv(\"ElementalEnergyConduits\", 1) >= (statusv(\"SummonedElementalsFireE\", 2) * fn(\"camp_make_winions.rankUpElementalElementalEnergyCost\"))))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE > statusv(\"SummonedElementalsFireE\", 2))))"}, {"label": "Water", "goto": "camp_make_winions.rank_up_elemental_water_epic", "if": "((((status.SummonedElementalsWaterE && (statusv(\"SummonedElementalsWaterE\", 2) < 8))) && ((statusv(\"ElementalEnergyConduits\", 1) >= (statusv(\"SummonedElementalsWaterE\", 2) * fn(\"camp_make_winions.rankUpElementalElementalEnergyCost\"))))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE > statusv(\"SummonedElementalsWaterE\", 2))))"}, {"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1468"
todo: 0
---


<<<SCENE>>>
---
id: "camp_make_winions.elemental_shards_conversion"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_make_winions.elemental_shards_conversion_go", "if": "(item.ELSHARD)"}, {"label": "Yes", "goto": "camp_make_winions.elemental_shards_conversion_go", "if": "(item.LELSHARD)"}, {"label": "Yes", "goto": "camp_make_winions.elemental_shards_conversion_go", "if": "(item.ELCRYST)"}, {"label": "Yes", "goto": "camp_make_winions.elemental_shards_conversion_go", "if": "(item.EL_CORE)"}, {"label": "1K", "goto": "camp_make_winions.soulforce_conversion_go", "if": "((perk.ElementalConjurerKnowledgeSu) && ((player.soulforce >= 10000)))"}, {"label": "2K", "goto": "camp_make_winions.soulforce_conversion_go", "if": "((perk.ElementalConjurerKnowledgeSu) && ((player.soulforce >= 20000)))"}, {"label": "5K", "goto": "camp_make_winions.soulforce_conversion_go", "if": "((perk.ElementalConjurerKnowledgeSu) && ((player.soulforce >= 10000)))"}, {"label": "10K", "goto": "camp_make_winions.soulforce_conversion_go", "if": "((perk.ElementalConjurerKnowledgeSu) && ((player.soulforce >= 20000)))"}, {"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1504"
todo: 0
---
Elemental Energy Stored in Conduits: *[$ statusv("ElementalEnergyConduits", 1)] / [$ statusv("ElementalEnergyConduits", 2)]*

Do you like to convert elemental shard into energy stored in conduit? (Excess energy will be lost)

<<<SCENE>>>
---
id: "camp_make_winions.elemental_shards_conversion_go"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elemental_shards_conversion"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1537"
todo: 0
---
You remove the elemental shard from your pack, taking it in both hands. You sit in the middle of your circle, the shard resting in your palms. You close your eyes, letting your mana spread into the crystal. As you focus your power, the crystal shatters, little pieces floating around your head. You can’t see, but you feel it as the shards liquify, crystal bits becoming globes, shimmering with power. With a thought, you will the globes down, into the leylines you’ve made in the ground, into the engravings of your circle. You feel the power settle, a magical pulse that you feel, ready to be unleashed.

[if ((0 == 0))][do fx destroyItems("ELSHARD", 1)][/if][if ((0 == 1))][do fx destroyItems("LELSHARD", 1)][/if][if ((0 == 2))][do fx destroyItems("ELCRYST", 1)][/if][if ((0 == 3))][do fx destroyItems("EL_CORE", 1)][/if][if ((0 == 10))][do fx destroyItems("ELSHARD", 5)][/if][if ((0 == 11))][do fx destroyItems("LELSHARD", 5)][/if][if ((0 == 12))][do fx destroyItems("ELCRYST", 5)][/if][if ((0 == 13))][do fx destroyItems("EL_CORE", 5)][/if][do fx addStatusValue("ElementalEnergyConduits", 1, ((0 + (statusv("ElementalEnergyConduits", 2) - statusv("ElementalEnergyConduits", 1))) + ((((((((0 + 400) + 1200) + 4000) + 8000) + 2000) + 6000) + 20000) + 40000)))]

<<<SCENE>>>
---
id: "camp_make_winions.soulforce_conversion_go"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elemental_shards_conversion"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1579"
todo: 1
---
Information Noona informing your on exchanging some soulforce into elemental energy.

[do fx addStatusValue("ElementalEnergyConduits", 1, ((0 + (statusv("ElementalEnergyConduits", 2) - statusv("ElementalEnergyConduits", 1))) + 0))]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Air", "goto": "camp_make_winions.evocation_tome_air"}, {"label": "Earth", "goto": "camp_make_winions.evocation_tome_earth"}, {"label": "Fire", "goto": "camp_make_winions.evocation_tome_fire"}, {"label": "Water", "goto": "camp_make_winions.evocation_tome_water"}, {"label": "Ether", "goto": "camp_make_winions.evocation_tome_ether", "if": "((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))"}, {"label": "Wood", "goto": "camp_make_winions.evocation_tome_wood", "if": "((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))"}, {"label": "Metal", "goto": "camp_make_winions.evocation_tome_metal", "if": "((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))"}, {"label": "Ice", "goto": "camp_make_winions.evocation_tome_ice", "if": "((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))"}, {"label": "Lightning", "goto": "camp_make_winions.evocation_tome_lightning", "if": "((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))"}, {"label": "Darkness", "goto": "camp_make_winions.evocation_tome_darkness", "if": "((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))"}, {"label": "Poison", "goto": "camp_make_winions.evocation_tome_poison", "if": "((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))"}, {"label": "Purity", "goto": "camp_make_winions.evocation_tome_purity", "if": "((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))"}, {"label": "Corruption", "goto": "camp_make_winions.evocation_tome_corruption", "if": "((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))"}, {"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1589"
todo: 0
---
Which element would you like to read about?

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_air"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1630"
todo: 1
---
**Air Elemental**

-When attacking, it has an increased critical damage chance by 10%.
-When attacking, it has an increased critical damage multiplied from 150% to 175%.
-When attacking, it will ignore enemy damage reduction.
-When attacking, it will deal Wind type damage.
-M. Special: [$ todo("CombatAbilities.EAspectAir.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_earth"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1640"
todo: 1
---
**Earth Elemental**

-When attacking, it has an increased damage by 100%.
-When attacking, it will deal Earth type damage.
-M. Special: [$ todo("CombatAbilities.EAspectEarth.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_fire"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1648"
todo: 1
---
**Fire Elemental**

-When attacking, it will deal Fire type damage.
-M. Special: [$ todo("CombatAbilities.EAspectFire.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_water"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1655"
todo: 1
---
**Water Elemental**

-When attacking, it has an increased critical damage chance by 10%.
-When attacking, it will deal Water type damage.
-M. Special: [$ todo("CombatAbilities.EAspectWater.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_ether"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1663"
todo: 1
---
**Ether Elemental**

-When attacking, it has an increased critical damage chance by 10%.
-When attacking, it has an increased critical damage multiplied from 150% to 200%.
-When attacking, it will ignore enemy damage reduction.
-M. Special: [$ todo("CombatAbilities.EAspectEther.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_wood"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1672"
todo: 1
---
**Wood Elemental**

-When attacking, it has an increased damage by 100%.
-M. Special: [$ todo("CombatAbilities.EAspectWood.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_metal"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1679"
todo: 1
---
**Metal Elemental**

-When attacking, it has an increased critical damage chance by 10%.
-When attacking, it has an increased critical damage multiplied from 150% to 175%.
-When attacking, it has an increased damage by 30%.
-M. Special: [$ todo("CombatAbilities.EAspectMetal.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_ice"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1688"
todo: 1
---
**Ice Elemental**

-When attacking, it will deal Ice type damage.
-M. Special: [$ todo("CombatAbilities.EAspectIce.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_lightning"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1695"
todo: 1
---
**Lightning Elemental**

-When attacking, it will deal Lightning type damage.
-M. Special: [$ todo("CombatAbilities.EAspectLightning.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_darkness"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1702"
todo: 1
---
**Darkness Elemental**

-When attacking, it will deal Darkness type damage.
-M. Special: [$ todo("CombatAbilities.EAspectDarkness.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_poison"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1709"
todo: 1
---
**Poison Elemental**

-When attacking, it will deal Poison type damage.
-M. Special: [$ todo("CombatAbilities.EAspectPoison.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_purity"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1716"
todo: 1
---
**Purity Elemental**

-When attacking, it will deal increased damage based on enemy corruption. The higher the corruption the higher bonus to damage. (60%-300%)
-M. Special: [$ todo("CombatAbilities.EAspectPurity.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome_corruption"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1723"
todo: 1
---
**Corruption Elemental**

-When attacking, it will deal increased damage based on enemy corruption. The lower the corruption the higher bonus to damage. (60%-300%)
-M. Special: [$ todo("CombatAbilities.EAspectCorruption.description")]

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome4"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1730"
todo: 0
---
**1 Elemental**

-M. Special:

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome3"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1736"
todo: 0
---
**1 Elemental**

-M. Special:

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome2"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1742"
todo: 0
---
**1 Elemental**

-M. Special:

<<<SCENE>>>
---
id: "camp_make_winions.evocation_tome1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.evocation_tome"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1748"
todo: 0
---
**1 Elemental**

-M. Special:

<<<SCENE>>>
---
id: "camp_make_winions.summoning_elementals_submenu"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Air", "goto": "camp_make_winions.summon_elemental_air", "if": "((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsAir\", 1) < 1)))"}, {"label": "Earth", "goto": "camp_make_winions.summon_elemental_earth", "if": "((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsEarth\", 1) < 1)))"}, {"label": "Fire", "goto": "camp_make_winions.summon_elemental_fire", "if": "((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsFire\", 1) < 1)))"}, {"label": "Water", "goto": "camp_make_winions.summon_elemental_water", "if": "((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsWater\", 1) < 1)))"}, {"label": "Ether", "goto": "camp_make_winions.summon_elemental_ether", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))) && ((statusv(\"SummonedElementalsEther\", 1) < 1)))"}, {"label": "Wood", "goto": "camp_make_winions.summon_elemental_wood", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))) && ((statusv(\"SummonedElementalsWood\", 1) < 1)))"}, {"label": "Metal", "goto": "camp_make_winions.summon_elemental_metal", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfTheOrtodoxPath || perk.DaoOfTheElements))) && ((statusv(\"SummonedElementalsMetal\", 1) < 1)))"}, {"label": "Ice", "goto": "camp_make_winions.summon_elemental_ice", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))) && ((statusv(\"SummonedElementalsIce\", 1) < 1)))"}, {"label": "Lightning", "goto": "camp_make_winions.summon_elemental_lightning", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))) && ((statusv(\"SummonedElementalsLightning\", 1) < 1)))"}, {"label": "Darkness", "goto": "camp_make_winions.summon_elemental_darkness", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethBasics || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 1))))) && ((statusv(\"SummonedElementalsDarkness\", 1) < 1)))"}, {"label": "Poison", "goto": "camp_make_winions.summon_elemental_poison", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))) && ((statusv(\"SummonedElementalsPoison\", 1) < 1)))"}, {"label": "Purity", "goto": "camp_make_winions.summon_elemental_purity", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))) && ((statusv(\"SummonedElementalsPurity\", 1) < 1)))"}, {"label": "Corruption", "goto": "camp_make_winions.summon_elemental_corruption", "if": "(((((player.mana >= 100) && ((player.fatigue + 50) <= todo(\"player.maxOverFatigue()\")))) && ((perk.ElementsOfMarethAdvanced || (perk.DaoOfTheElements && (perkv('DaoOfTheElements', 1) > 2))))) && ((statusv(\"SummonedElementalsCorruption\", 1) < 1)))"}, {"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1754"
todo: 1
---
If you don't have enough mana (100+) and fatigue (50+) it will be impossible to summon any elementals.

<<<SCENE>>>
---
id: "camp_make_winions.summoning_epic_elementals_submenu"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "Air", "goto": "camp_make_winions.summon_elemental_air_epic", "if": "(((item.ELSHARD && ((player.fatigue + 200) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsAirE\", 1) < 1)))"}, {"label": "Earth", "goto": "camp_make_winions.summon_elemental_earth_epic", "if": "(((item.ELSHARD && ((player.fatigue + 200) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsEarthE\", 1) < 1)))"}, {"label": "Fire", "goto": "camp_make_winions.summon_elemental_fire_epic", "if": "(((item.ELSHARD && ((player.fatigue + 200) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsFireE\", 1) < 1)))"}, {"label": "Water", "goto": "camp_make_winions.summon_elemental_water_epic", "if": "(((item.ELSHARD && ((player.fatigue + 200) <= todo(\"player.maxOverFatigue()\")))) && ((statusv(\"SummonedElementalsWaterE\", 1) < 1)))"}, {"label": "Back", "goto": "camp_make_winions.access_summon_elementals_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1782"
todo: 1
---
If you don't have matching item, two elemental shards and enough fatigue (200+) it will be impossible to summon any epic elementals.

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_air"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1804"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning an air elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The air elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own air elemental!**"[do fx createStatusEffect("SummonedElementalsAir", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_earth"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1814"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning an earth elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The earth elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own earth elemental!**"[do fx createStatusEffect("SummonedElementalsEarth", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_fire"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1824"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a fire elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The fire elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own fire elemental!**"[do fx createStatusEffect("SummonedElementalsFire", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_water"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1834"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a water elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The water elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own water elemental!**"[do fx createStatusEffect("SummonedElementalsWater", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_ice"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1844"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning an ice elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The ice elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own ice elemental!**"[do fx createStatusEffect("SummonedElementalsIce", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_lightning"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1854"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a lightning elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The lightning elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own lightning elemental!**"[do fx createStatusEffect("SummonedElementalsLightning", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_darkness"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1864"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a darkness elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The darkness elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own darkness elemental!**"[do fx createStatusEffect("SummonedElementalsDarkness", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_wood"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1874"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a wood elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The wood elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own wood elemental!**"[do fx createStatusEffect("SummonedElementalsWood", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_metal"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1884"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a metal elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The metal elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own metal elemental!**"[do fx createStatusEffect("SummonedElementalsMetal", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_ether"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1894"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning an ether elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The ether elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own ether elemental!**"[do fx createStatusEffect("SummonedElementalsEther", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_poison"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1904"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a poison elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The poison elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own poison elemental!**"[do fx createStatusEffect("SummonedElementalsPoison", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_purity"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1914"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a purity elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The purity elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own purity elemental!**"[do fx createStatusEffect("SummonedElementalsPurity", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_corruption"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1924"
todo: 1
---
[do fx fatigue(50)]As it will be your first time summoning a corruption elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The corruption elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own corruption elemental!**"[do fx createStatusEffect("SummonedElementalsCorruption", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.finishing_summoning_elemental"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1934"
todo: 0
---
[if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 1, 1)][else][do fx createStatusEffect("SummonedElementals", 1, 0, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_air_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1940"
todo: 0
---
[if ((keyItem("Air Sylph Core") >= 0))][do fx removeKeyItem("Air Sylph Core")][do fx destroyItems("ELSHARD", 2)][do fx fatigue(200)]As it will be your first time summoning an epic air elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. In centre you place Air Sylph Core. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The air elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. During decreasing size it shape also morph into masculine humanoid form of sylph instead of generic shape of all elementals. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own epic air elemental!**"[do fx createStatusEffect("SummonedElementalsAirE", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 2, 1)][else][do fx createStatusEffect("SummonedElementals", 0, 1, 0, 0)][/if][do goto camp_make_winions.access_summon_elementals_main_menu][do fx advanceMinutes(30)][else]Looks like you lack most important part 'Air Sylph Core'. Without it there is no point to attempt summoning epic air elemental.[do goto camp_make_winions.access_summon_elementals_main_menu][/if]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_earth_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1958"
todo: 0
---
[if ((keyItem("Earth Golem Core") >= 0))][do fx removeKeyItem("Earth Golem Core")][do fx destroyItems("ELSHARD", 2)][do fx fatigue(200)]As it will be your first time summoning an epic earth elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. In centre you place Earth Golem Core. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The earth elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. During decreasing size it shape also morph into feminine humanoid form of golem instead of generic shape of all elementals. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own epic earth elemental!**"[do fx createStatusEffect("SummonedElementalsEarthE", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 2, 1)][else][do fx createStatusEffect("SummonedElementals", 0, 1, 0, 0)][/if][do goto camp_make_winions.access_summon_elementals_main_menu][do fx advanceMinutes(30)][else]Looks like you lack most important part 'Earth Golem Core'. Without it there is no point to attempt summoning epic earth elemental.[do goto camp_make_winions.access_summon_elementals_main_menu][/if]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_fire_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1976"
todo: 0
---
[if ((keyItem("Fire Ifrit Core") >= 0))][do fx removeKeyItem("Fire Ifrit Core")][do fx destroyItems("ELSHARD", 2)][do fx fatigue(200)]As it will be your first time summoning an epic fire elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. In centre you place Fire Ifrit Core. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The fire elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. During decreasing size it shape also morph into feminine humanoid form of ifrit instead of generic shape of all elementals. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own epic fire elemental!**"[do fx createStatusEffect("SummonedElementalsFireE", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 2, 1)][else][do fx createStatusEffect("SummonedElementals", 0, 1, 0, 0)][/if][do goto camp_make_winions.access_summon_elementals_main_menu][do fx advanceMinutes(30)][else]Looks like you lack most important part 'Fire Ifrit Core'. Without it there is no point to attempt summoning epic fire elemental.[do goto camp_make_winions.access_summon_elementals_main_menu][/if]

<<<SCENE>>>
---
id: "camp_make_winions.summon_elemental_water_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:1994"
todo: 0
---
[if ((keyItem("Water Undine Core") >= 0))][do fx removeKeyItem("Water Undine Core")][do fx destroyItems("ELSHARD", 2)][do fx fatigue(200)]As it will be your first time summoning an epic water elemental, you begin the ritual by drawing a small circle of rune inside the larger arcane circle you already built, including runes for binding, and directive. In centre you place Water Undine Core. That done you initiate the most dangerous part of the ritual, invoking the primal might of the elemental. The water elemental appear within the circle. At first huge and terrifying, it fight against its binding trying to break through. The binding circle holds however acting as a mighty barrier the creature cannot breach. As the restraint rune takes hold it slowly shrink in size to something you can properly control. During decreasing size it shape also morph into masculine humanoid form of undine instead of generic shape of all elementals. Their duty fulfilled the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is finally complete congratulation is in order as you bound your very own epic water elemental!**"[do fx createStatusEffect("SummonedElementalsWaterE", 1, 1, 0, 0)][if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 2, 1)][else][do fx createStatusEffect("SummonedElementals", 0, 1, 0, 0)][/if][do goto camp_make_winions.access_summon_elementals_main_menu][do fx advanceMinutes(30)][else]Looks like you lack most important part 'Water Undine Core'. Without it there is no point to attempt summoning epic water elemental.[do goto camp_make_winions.access_summon_elementals_main_menu][/if]

<<<SCENE>>>
---
id: "camp_make_winions.finishing_summoning_epic_elemental"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.access_summon_elementals_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2012"
todo: 0
---
[if (status.SummonedElementals)][do fx addStatusValue("SummonedElementals", 2, 1)][else][do fx createStatusEffect("SummonedElementals", 0, 1, 0, 0)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_air"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2019"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsAir", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_air#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsAir", 2))) + 25)) > 5))]The outraged elemental starts by struggling but is unable to defeat its binding, letting go and standing still, awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsAir", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_earth"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2044"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsEarth", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_earth#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsEarth", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsEarth", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_fire"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2069"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsFire", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_fire#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsFire", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsFire", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_water"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2094"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsWater", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_water#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsWater", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsWater", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_ice"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2119"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsIce", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_ice#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsIce", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsIce", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_lightning"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2144"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsLightning", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_lightning#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsLightning", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsLightning", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_darkness"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2169"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsDarkness", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_darkness#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsDarkness", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsDarkness", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_wood"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2194"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsWood", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_wood#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsWood", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsWood", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_metal"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2219"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsMetal", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_metal#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsMetal", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsMetal", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_ether"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2244"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsEther", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_ether#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsEther", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsEther", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_poison"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2269"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsPoison", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_poison#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsPoison", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsPoison", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_purity"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2294"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsPurity", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_purity#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsPurity", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsPurity", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_corruption"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2319"
todo: 7
---
[if ((perk.ElementalConjurerKnowledgeEx && (statusv("ElementalEnergyConduits", 1) >= todo("elecost"))))][do fx addStatusValue("ElementalEnergyConduits", 1, -(todo("elecost")))][else][do fx fatigue((fn("camp_make_winions.rankUpElementalFatigueCost") * statusv("SummonedElementalsCorruption", 2)))][/if]It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.[if ((roll("camp_make_winions.rank_up_elemental_corruption#5:0", (((0 + 25) + (player.wis / statusv("SummonedElementalsCorruption", 2))) + 25)) > 5))]The outraged elemental start by struggling but unable to defeat its binding let go and stand still awaiting your commands. Their duty fulfilled, the binding runes fades disappearing into the elemental until you call upon them again. "**The ritual is complete and your elemental empowered as such!**"[do fx addStatusValue("SummonedElementalsCorruption", 2, 1)][else] The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && todo("elecostr")))][do fx addStatusValue("ElementalEnergyConduits", 1, (todo("elecost") * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_part1"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2358"
todo: 0
---
It has been a while and your mastery of summoning has increased as a consequence. Now confident that you can contain it you head to the arcane circle and set up the ritual to release some of your servant restraints. You order your pet to stand still as you release the binding rune containing it. At first it thrashes in its prison with the clear intention to break free, kill and consume you but the ward holds. You write an additional arcane circle [if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 2))]around the first [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 3))]around the previous one [/if][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE == 4))]around the previous two [/if]and add new directive and containment runes to the formula. Satisfied with the result you incant a final word of power.

<<<SCENE>>>
---
id: "camp_make_winions.fail_to_rank_up_elemental"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2366"
todo: 0
---
The enraged elemental struggle against its containment and to your horror find a breach beginning to grow to its full power and striking you in the process with a powerful barrage of energy.

"*You pitiful mortal... you though you could contain me forever! I’m going to make you regret ever summoning me by...*"The elemental screams in dismay as your larger arcane circle unleash the full might of its last resort rune. Powerful discharge of energy strikes the wayward servants buying you enough time to rewrite its seal and force it back into servitude.

"*Someday you will attempt this ritual again and when you do I will..*"Its final curse is silenced as its power are sealed again reducing it back to its former size. "**Well this ritual is a failure you will have to try again when you achieved better control.**"[if ((perk.ElementalConjurerKnowledgeSu && 0))][do fx addStatusValue("ElementalEnergyConduits", 1, (0 * 0.5))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_air_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up_epic"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2380"
todo: 0
---
[do fx addStatusValue("ElementalEnergyConduits", 1, -((statusv("SummonedElementalsAirE", 2) * fn("camp_make_winions.rankUpElementalElementalEnergyCost"))))]Finally feeling like you could coax a little more power out of your Epic Air elemental, you begin drawing runes in your magic circle, far more intricate than your older, lesser rituals.

You start with three circles, offset from the very center of the magic circle. Each with a slightly different color of light-blue. Each circle consists of the "Control" rune, of uniform size, each running into the next with no space between them.

Spiraling runes of black, white and grey come next, coming out from the center and wrapping around the group of three circles, binding them together. "Power" forms the majority of them, but you throw in "flow" and "wind" periodically, each of those runes forming their own miniature swirl of runes. Finally, at the edge, "Movement", and "Freedom" runes adorn the outside edge. With that last step completed, you sit, mentally calling for your Epic Air elemental.

A swirl of air, barely more than a breeze, forms into solid mass, your epic air elemental, its arms folded, stares at you.

"*What is the meaning of this containment?*" It looks down at the clearly magical circle. You explain that it’s time to upgrade its power.

"*So even the most abhorrent creations serve a purpose. Very well.*"

You call to your power, magic enfusing the runes in the middle. Your three circles shoot up, growing larger at the top, and shrinking down into the three small circles at the ground. Your waves of spiralling runes are taken with them, the trails of different colored runes bleeding into each other, lashing in dizzying, chaotic flows. In the center, in the middle of those three runic tornadoes, your epic air elemental raises its hands, calm in the eye of your storm.

*Winds howl, the sky’s fury made will. Land and Sea bow before it.* Lightning strikes your runes, and the wind howls, nearly picking you up off the ground. *Breath of life, storm of Death, the line between them ragged and torn.*

[if ((roll("camp_make_winions.rank_up_elemental_air_epic#0:0", (((0 + 25) + (player.wis / (statusv("SummonedElementalsAirE", 2) * 4))) + 25)) > 5))]Your storm, as quickly as it had formed, is drawn into the center. The three howling tornadoes shrink into one, then are pulled down, down further, back towards the ground. Your runes wrap around the wrists of your epic air elemental, and are absorbed, bit by bit, into the creature’s body.

"*But in that uncertainty lies power, for the bold...or the foolish.*" Your epic air elemental begins to fade into ethereality, a bit bigger than before. "*Call upon me soon, [master].*"

[do fx addStatusValue("SummonedElementalsAirE", 2, 1)][else]Your magic circle groans, your control runes warping. You watch in horror as one of your runes is pulled in between two of the three swirling vortexes...and is promptly torn to shreds. As if a switch had been pulled, the winds explode in a howling, screaming force, throwing you away from the circle. You hit a rock back-first, and as you sit there, dazed, the figure of your epic air elemental lowers itself in front of you.

"*The storm seems to have failed to claim you. Good. Call upon the winds once more, once you have recovered.*" Your epic air elemental fades from view, a light warm breeze blowing past your face.

[if (perk.ElementalConjurerKnowledgeSu)][do fx addStatusValue("ElementalEnergyConduits", 1, ((statusv("SummonedElementalsAirE", 2) * 0.5) * fn("camp_make_winions.rankUpElementalElementalEnergyCost")))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(45)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_earth_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up_epic"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2412"
todo: 0
---
[do fx addStatusValue("ElementalEnergyConduits", 1, -((statusv("SummonedElementalsEarthE", 2) * fn("camp_make_winions.rankUpElementalElementalEnergyCost"))))]Finally feeling like you could coax a little more power out of your Epic Earth elemental, you begin drawing runes in your magic circle, far more intricate than your older, lesser rituals.

First, you coat the outside of the circle in green ink, stenciling in "Control". Nodes of brown and grey runes, clumped into seemingly random spots along the summoning circle, spell "Power". On completion, each rune shakes a little before stopping, in a slightly different place than you drew it in.

"Ground", "Earth" and "Stone" runes line the inner layers, painted in red, blue and green. As you finish each one, it begins to shine from within, and you can see the stone you painted it on, underneath.

Finally, a layer of gold-colored runes in the very center, spiraling out. The runes shine, glittering as if a spotlight was shone on a gold bar.

Encouraged, you call out to your epic earth elemental.

"*You called?*" Rising from within the circle, your epic earth elemental pops from the ground. Her eyes are gemstones, red and green, and a simple ring of sapphires adorn what would be her ‘neck’. Other than that, your elemental looks like a well-made statue of a nubile young woman. She sits in the circle, feminine legs crossed, and tilts her head as your elemental considers you.

"*What needs to be swallowed?*" You tell your epic earth elemental that you are preparing to draw out more of its power. Its gem eyes light up, and you swear you could see a smile on its face.

"*Let us begin, then!*" Your earth elemental stands, folding her arms over her ample chest and looking down at the runes below.

You call out to your power, mana visibly clumping into pieces, then latching themselves onto your runes. As you pour more mana into the ritual, a gold band forms, rising from the inner circle and spinning rapidly. Your control runes shoot up, carried by crude spikes of stone that curve inwards, forming a mountainous cocoon around your circle and blocking out the light.

Your flickering, glowing runes in the inner circle are the next to rise, floating in midair. Despite the darkness, they shine with an inner light, almost like enchanted gemstones. The rocks around you stop shaking, and for a moment, all is still.

"*Gold, Gems, Plant, Animal: All come from the cradle of the earth. And to Earth they all return...*"

[if ((roll("camp_make_winions.rank_up_elemental_earth_epic#0:0", (((0 + 25) + (player.wis / (statusv("SummonedElementalsEarthE", 2) * 4))) + 25)) > 5))]"*And the earth hungers.*" The mountain crumbles, showering you and your elemental in stone. Your gemstone runes fade, and your epic earth elemental stands, arching its back as the last light from the runes shoot into its body. "*Well done, [master].*"

[do fx addStatusValue("SummonedElementalsEarthE", 2, 1)][else]"*Some sooner than most.*" Your mountain caves inward, spikes of stone forming on the inside. You charge one side of your magic circle, and the thin spire of stone explodes outwards. Finally disrupted, the gemstones shatter, pelting you in painful shards. As the dust settles, cuts on your [skin] gushing blood, your elemental frowns, shaking its head. "*A disappointment, to be sure.*"

[if (perk.ElementalConjurerKnowledgeSu)][do fx addStatusValue("ElementalEnergyConduits", 1, ((statusv("SummonedElementalsEarthE", 2) * 0.5) * fn("camp_make_winions.rankUpElementalElementalEnergyCost")))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(45)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_fire_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up_epic"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2443"
todo: 0
---
[do fx addStatusValue("ElementalEnergyConduits", 1, -((statusv("SummonedElementalsFireE", 2) * fn("camp_make_winions.rankUpElementalElementalEnergyCost"))))]Finally feeling like you could coax a little more power out of your Epic Fire elemental, you begin drawing runes in your magic circle, far more intricate than your older, lesser rituals. In red ink, you stencil runes reading "power", in thin, curving lines inside the circle. As you complete each section of the fiery pattern, you can feel the air around you heat up slightly.

Inside of each line, you stencil curls of "control" runes in orange. Each rune flickers as you complete it, making each rune slightly harder to create.

Yellow ink comes next: you write "Heat" in waves, rising from between the orange curls towards the center of the circle. As you draw each one, the center of the circle begins to shimmer, distorting what you can see through it.

You draw wavy lines from the center of your circle, where the heat is, twelve in total, in a white color.

Upon completion, the runes shift, beginning to move, flickering like the flames their design suggests. Encouraged by this, you sit in your magic circle, and call upon your Epic Fire Elemental. At your call, you feel a stirring, rising heat in your head.

"*What shall we turn to ash, [master]?*" The womanly form of your Elemental appears in the summoning circle, her face featureless except for burning yellow eyes.

You tell your elemental that the time has come to draw upon more of her power.

"*How bold...Calling so much heat into the world...Very well. So it shall be...If you can handle more of me.*"

As your elemental settles in, the flickering runes rise from the ground, the red splitting, mixing. Your elemental leans back, womanly curves setting the runes ablaze. Strings of runic power mix with the flames, the mixture wrapping around the edges of the circle. A pillar of flame and text sear the edges of the circle, reaching skyward with hungry intent.

"*All fires wish to grow, to consume…So it has always been...*"

[if ((roll("camp_make_winions.rank_up_elemental_fire_epic#0:0", (((0 + 25) + (player.wis / (statusv("SummonedElementalsFireE", 2) * 4))) + 25)) > 5))]Your elemental floats up, into the center of the circle. Your runes float towards her, sticking to her body, the text slowly merging with the writhing flames of her body. Quicker and quicker, the flames enter, whipping past your body. The heat rises, rises...You close your eyes as a flash of light envelops the area.

When you open your eyes, your epic flame elemental is lounging in midair. She seems slightly bigger than before, her flames brighter.

"*And so it shall be. Show this world our heat. Consume what you will.*" Your elemental vanishes, leaving your [skin] looking like you’d spent a week in the sun.

[do fx addStatusValue("SummonedElementalsFireE", 2, 1)][else]The flames roar, and your elemental winces, vanishing from the circle. You watch in horror as the flames roar out of control, consuming your runes, turning them black before they vanish. The lines of your magic circle whine, barely containing the raging inferno. You wince, enduring the flames as best you can, but before it dies down, you’ve taken a lot of damage.

"*...And it will consume those who underestimate its power. Perhaps another time, [master].*"

[if (perk.ElementalConjurerKnowledgeSu)][do fx addStatusValue("ElementalEnergyConduits", 1, ((statusv("SummonedElementalsFireE", 2) * 0.5) * fn("camp_make_winions.rankUpElementalElementalEnergyCost")))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(45)]

<<<SCENE>>>
---
id: "camp_make_winions.rank_up_elemental_water_epic"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: "camp_make_winions.elementa_lvl_up_epic"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2475"
todo: 0
---
[do fx addStatusValue("ElementalEnergyConduits", 1, -((statusv("SummonedElementalsWaterE", 2) * fn("camp_make_winions.rankUpElementalElementalEnergyCost"))))]Finally feeling like you could coax a little more power out of your Epic Water elemental, you begin drawing runes in your magic circle, far more intricate than your older, lesser rituals. You start with rolling lines of "control" runes, in a dark, almost black blue, then a line of lighter blue waves of "Power" runes, all along the outside of the circle. In the middle, you draw a single circle of "Tide" runes in white, with smaller circles inside.

As you complete the last of the "Tide" runes, you notice your white runes in the middle spin, slow at first, but picking up speed. As it does, the runes along the outside begin to move, colors mixing and flowing like water. The white keeps spinning, seemingly pulling the outer ‘waves’ along with it.

You know that the time to call upon your epic water elemental has come. You feel your mana drain, and a deep, masculine voice sounds in your head.

"*So you call me.*" Very well. Water erupts from the ground below you, quickly forming into a masculine form. Your epic water elemental stands, body shifting visibly as the tide runes below him rotate. He sits, shifting with the tides below.

You explain to your elemental that you can draw more power, and it nods. "*So it would seem. I will not attempt to stop you.*"

You call upon your power, and a roaring sound fills your ears. Your runes whip around inside the circle, and your waves rise, spraying up around the edges. Your white moon below begins to glow, and the water moves faster, still faster.

"*Mighty is the great flow: For none can stand forever. The rivers flow, the oceans roar...*"

[if ((roll("camp_make_winions.rank_up_elemental_water_epic#0:0", (((0 + 25) + (player.wis / (statusv("SummonedElementalsWaterE", 2) * 4))) + 25)) > 5))]Your epic elemental grabs hold of the white orb in the center of the circle. It begins to glow, and as it does, the spiraling flow of runic water comes in, closer and closer...and as it nears the orb, it vanishes, absorbed into the fluids of your epic elemental. The water roars, faster...Faster…It stings your everything, and keeping your eyes open is impossible.

The roaring stops. You open your eyes to see your masculine water elemental, arms crossed, and as you see it, the creature nods.

"*But the water’s flow can be beneficial, to those who can bend.*" The elemental closes its eyes. "*We are more powerful. Wash away those who defy us.*" It vanishes, leaving you soaking wet.

[do fx addStatusValue("SummonedElementalsWaterE", 2, 1)][else]The moon-runes underneath you warp and groan, the white-whipped waters thrash harder. A single rune in the thrashing waves shudders...and shatters. This unleashes a wave of power that shatters your control runes. Stuck in the magic circle, you hunker down as the roaring water strikes you from every side. For what feels like hours, you sit in your circle, enduring the waves you unleashed until your power runes are spent.

"*...and wash away those foolish enough to think they can weather the storm.*" Your epic water elemental stands. "*A pity, that more of my power cannot be unleashed in this realm.*"

[if (perk.ElementalConjurerKnowledgeSu)][do fx addStatusValue("ElementalEnergyConduits", 1, ((statusv("SummonedElementalsWaterE", 2) * 0.5) * fn("camp_make_winions.rankUpElementalElementalEnergyCost")))][/if][do fx HPChange(-(round((player.hp * fn("camp_make_winions.failToRankUpHPCost")))), true)][/if][do fx advanceMinutes(45)]

<<<SCENE>>>
---
id: "camp_make_winions.access_make_skeleton_winions_main_menu"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: [{"label": "C.Skeleton(W)", "goto": "camp_make_winions.create_skeleton_warrior", "if": "(((perkv('PrestigeJobNecromancer', 1) >= 20) && (player.soulforce >= 5000)))"}, {"label": "C.Skeleton(A)", "goto": "camp_make_winions.create_skeleton_archer", "if": "((((((perkv('PrestigeJobNecromancer', 1) >= 20) && (player.soulforce >= 5000))) && (perk.GreaterHarvest)) && ((perkv('PrestigeJobNecromancer', 1) > 0))) && ((perkv('PrestigeJobNecromancer', 2) > 0)))"}, {"label": "C.Skeleton(M)", "goto": "camp_make_winions.create_skeleton_mage", "if": "((((((perkv('PrestigeJobNecromancer', 1) >= 20) && (player.soulforce >= 5000))) && (perk.GreaterHarvest)) && ((perkv('PrestigeJobNecromancer', 1) > 0))) && ((perkv('GreaterHarvest', 1) > 0)))"}, {"label": "Back", "goto": "camp.camp_winions_army_sim"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2555"
todo: 3
---
What skeleton would you like to make?

**Stored Demon Bones:** [$ perkv('PrestigeJobNecromancer', 1)] / [$ fn("camp_make_winions.maxDemonBonesStored")]
**Skeleton Warriors:** [$ perkv('PrestigeJobNecromancer', 2)] / [$ todo("maxSkeletonWarriors()")]
[if (perk.GreaterHarvest)]**Skeleton Archers:** [$ perkv('GreaterHarvest', 1)] / [$ todo("maxSkeletonArchers()")]
**Skeleton Mages:** [$ perkv('GreaterHarvest', 2)] / [$ todo("maxSkeletonMages()")]
[/if]

<<<SCENE>>>
---
id: "camp_make_winions.create_skeleton_warrior"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2595"
todo: 2
---
[if ((perkv('PrestigeJobNecromancer', 2) == todo("maxSkeletonWarriors()")))]You already got as many Skeleton Warriors as you could realistically control.[do goto camp_make_winions.access_make_skeleton_winions_main_menu][else][do fx addPerkValue("PrestigeJobNecromancer", 1, -(20))]You draw a seal in the ground around the pile of bone that will soon be your servant. Once done you stand back and begin to seep your soulforce inside of the pile aligning joints together into a large 10 feet tall shape. Finishing the link on your creation you begin to feel its every movement on your fingertips. Satisfied you admire your brand new Skeleton Warrior, ready to fight things and do anything your finger will request.[do fx addPerkValue("PrestigeJobNecromancer", 2, 1)][do goto camp_make_winions.access_make_skeleton_winions_main_menu][do fx advanceMinutes(10)][/if]

<<<SCENE>>>
---
id: "camp_make_winions.create_skeleton_archer"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2610"
todo: 2
---
[if ((perkv('GreaterHarvest', 1) == todo("maxSkeletonArchers()")))]You already got as many Skeleton Archers as you could realistically control.[do goto camp_make_winions.access_make_skeleton_winions_main_menu][else][do fx addPerkValue("PrestigeJobNecromancer", 1, -(20))]You draw a seal in the ground around the pile of bone that will soon be your servant. Once done you stand back and begin to seep your soulforce inside of the pile aligning joints together into a large 10 feet tall shape. Finishing the link on your creation you begin to feel its every movement on your fingertips. Satisfied you admire your brand new Skeleton Archer, ready to fight things and do anything your finger will request.[do fx addPerkValue("GreaterHarvest", 1, 1)][do goto camp_make_winions.access_make_skeleton_winions_main_menu][do fx advanceMinutes(10)][/if]

<<<SCENE>>>
---
id: "camp_make_winions.create_skeleton_mage"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:2625"
todo: 2
---
[if ((perkv('GreaterHarvest', 2) == todo("maxSkeletonMages()")))]You already got as many Skeleton Mages as you could realistically control.[do goto camp_make_winions.access_make_skeleton_winions_main_menu][else][do fx addPerkValue("PrestigeJobNecromancer", 1, -(20))]You draw a seal in the ground around the pile of bone that will soon be your servant. Once done you stand back and begin to seep your soulforce inside of the pile aligning joints together into a large 10 feet tall shape. Finishing the link on your creation you begin to feel its every movement on your fingertips. Satisfied you admire your brand new Skeleton Mage, ready to fight things and do anything your finger will request.[do fx addPerkValue("GreaterHarvest", 2, 1)][do goto camp_make_winions.access_make_skeleton_winions_main_menu][do fx advanceMinutes(10)][/if]

<<<SCENE>>>
---
id: "camp_make_winions.take_core"
npc: "camp_make_winions"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampMakeWinions.as:761"
todo: 0
---
[if ((statusv("GolemScavenge", 1) > 0))][if ((statusv("GolemScavenge", 2) > 0))][do fx takeItem("GOLCORE")][do goto camp_make_winions.golem_scavenge4][else][do fx takeItem("GOLCORE")][do goto camp_make_winions.golem_scavenge2][/if][else][do fx removeStatusEffect("GolemScavenge")][do fx takeItem("GOLCORE")][do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_scenes.kitsune_shrine"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_scenes.ayane_stay_at_camp", "if": "(((todo(\"SceneLib.kitsuneScene.meditateAtKitsuneShrine()\") == 9) && todo(\"flags(kFLAGS.AYANE_FOLLOWER == 0)\")))"}, {"label": "No", "goto": "camp_scenes.ayane_go_back_to_shrine", "if": "(((todo(\"SceneLib.kitsuneScene.meditateAtKitsuneShrine()\") == 9) && todo(\"flags(kFLAGS.AYANE_FOLLOWER == 0)\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:21"
todo: 2
---
[if (((todo("SceneLib.kitsuneScene.meditateAtKitsuneShrine()") == 9) && todo("flags(kFLAGS.AYANE_FOLLOWER == 0)")))]

You see a form surging from the shadow of the shrine. It’s Ayane. How did she find your camp?

The kitsune approaches and bows to you in reverence. "*You have acquired a near deific status [name]. As a priestess of Taoth it would be an honor to serve as your attendant. That is, if you would allow me to follow and assist you.*"

A little surprised, you ask Ayane why she wants to serve you.

"*Nine-tailed kitsunes are, in every aspect, divine messengers of Taoth in the mortal world. By serving you I follow the fox god's teachings and uphold his will. It would be the highest honor for me.*"

Do you take her as your attendant?[else][do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_scenes.ayane_stay_at_camp"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:36"
todo: 0
---
"*Thank you [if (gender() != 2)]lord[else]lady[/if] [name]. Please allow me to tend to your every need from now on.*"

Ayane bows her head, then heads back to the forest to gather her things. You follow, and she packs up her possessions in a weird bag. As you watch, she packs her bedroll up and puts it in...And the bag doesn't seem to change at all. She smiles at your surprise. "* Surprised? This bag is much larger on the inside. Convienient, is it not?"* She finishes, and you lead your new acolyte back to camp.

(**Ayane has been added to the Followers menu!**)

[do flag AYANE_FOLLOWER = 2]

<<<SCENE>>>
---
id: "camp_scenes.ayane_go_back_to_shrine"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:44"
todo: 0
---
Ayane looks disappointed but nods regardless. "*I accept your choice... maybe I was too hasty. Come back and see me again, should you be in need of counsel or a servant, my [if (gender() != 2)]lordship[else]ladyship[/if].*"[do flag AYANE_FOLLOWER = 1]

<<<SCENE>>>
---
id: "camp_scenes.hot_spring"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Bath (F)", "goto": "camp_scenes.have_a_girl_bath", "if": "(((gender() == 0) || (gender() == 2)))"}, {"label": "Bath (M)", "goto": "camp_scenes.have_a_boys_bath", "if": "((!(((gender() == 0) || (gender() == 2)))) && ((gender() == 1)))"}, {"label": "Peep", "goto": "camp_scenes.peeping_tom2", "if": "(((!(((gender() == 0) || (gender() == 2)))) && ((gender() == 1))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS >= 5)))"}, {"label": "Bath (F)", "goto": "camp_scenes.have_a_girl_bath", "if": "((((!(((gender() == 0) || (gender() == 2)))) && !((gender() == 1))) && ((gender() == 3))) && ((((player.femininity >= 60) || ((player.femininity >= 30) && (breastRating(0) > 1))) || (breastRating(0) >= 4))))"}, {"label": "Bath (M)", "goto": "camp_scenes.have_a_boys_bath", "if": "((((!(((gender() == 0) || (gender() == 2)))) && !((gender() == 1))) && ((gender() == 3))) && ((((player.femininity <= 30) || ((player.femininity <= 60) && (breastRating(0) < 2))) || (todo(\"player.longestCockLength()\") > 20))))"}, {"label": "Peep", "goto": "camp_scenes.peeping_tom2", "if": "((((!(((gender() == 0) || (gender() == 2)))) && !((gender() == 1))) && ((gender() == 3))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS >= 5)))"}, {"label": "Back", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:51"
todo: 1
---


<<<SCENE>>>
---
id: "camp_scenes.have_a_boys_bath"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "camp_scenes.leave_after_male_bath", "if": "((todo(\"camp.loversHotBathCount()\") > 0))"}, {"label": "PeepingTom", "goto": "camp_scenes.peeping_tom1", "if": "((todo(\"camp.loversHotBathCount()\") > 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:78"
todo: 4
---
You decide to take a bath to rest your weary body.

[if ((gender() == 3))]Although you have some 'parts' unusual for males [if ((player.femininity >= 60))]and *clearly* look like a girl[/if][if ((breastRating(0) > 0))], not to mention your noticeable [breasts][/if][if ((todo("player.longestCockLength()") > 20))], your [cock biggest] makes it clear that you have the right to be amongst them.
[else], they allow you to stay.
[/if]

The bath hasn't started yet, but the boys are giving you odd looks. Some boys look slightly ucomfortable, others steal glances at your curves.[if ((player.cor < 33))]  You feel slightly nervous yourself under their hungry gazes, but try not to show your nervousness.

[else]You quickly notice their glances, giving your boys a show of your [breasts] and [butt].

[/if][/if][if ((status.PureCampJojo && (flag.JOJO_BIMBO_STATE != 3)))]Jojo isn’t exactly what you would call muscular, but his size and lean frame fits his mouse appearance.

[/if][if (status.CampRathazul)]You're almost glad you don’t see any part of Rathazul’s body below the hips. Though, you’re not particularly interested anyway.

[/if][if (((fn("arian_scene.arianFollower") && (flag.ARIAN_VAGINA < 1)) && (flag.ARIAN_COCK_SIZE > 0)))]Arian doesn’t seem to hate the water. He's likely cold blooded and is probably enjoying it.

[/if][if ((flag.IZMA_BROFIED == 1))]Since Izmael is a true guy now, he was allowed to bathe with the boys.

[/if][if (((flag.KONSTANTIN_FOLLOWER >= 2) && !(status.KonstantinOff)))]Sitting near you, Konstantin relaxes and stretches his limbs. His large and thick build dwarf those from the other guys. While chit-chatting, he friendly puts one arm around you, and with the other he shamelessly washes his gigantic manhood, earning no few stares and some blushes from the other boys.

[/if][if ((flag.SIEGWEIRD_FOLLOWER > 3))]Siegweird is at the edge of the hotspring, he's stripped down to his padded leather pants and only has his feet in the bubbling water[if ((todo("camp.maleNpcsHotBathCount()") > 1))], he seems extremely nervous around all the other people[/if]. Maybe he's not one for the heat.

[/if][if (((flag.ZENJI_PROGRESS == 8) || (flag.ZENJI_PROGRESS == 9)))]Zenji rests in the hot spring, his short fur carried by the bubbling water.

[/if][if (todo("ZenjiScenes.isLover()"))]Zenji rests in the hot spring, his short fur carried by the bubbling water.

[/if][if ((fn("ember_scene.followerEmber") && (flag.EMBER_GENDER == 1)))]Ember’s body and maleness could easily give all the other boys an inferiority complex.

[/if][if ((todo("camp.loversHotBathCount()") > 0))]You discuss your goals with the other guys when a girl's voice ring out from outside the spring.

"*Ok boys, time's up it’s our turn.*"

The lot of you hurry and dress back up before the girls get to the bath. It then comes to mind that you could peep on them... do you?

[/if]

<<<SCENE>>>
---
id: "camp_scenes.leave_after_male_bath"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:119"
todo: 0
---
[if ((statusv("BathedInHotSpring", 1) < 73))][do fx removeStatusEffect("BathedInHotSpring")][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][else][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "camp_scenes.peeping_tom1"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:128"
todo: 3
---
As usual, your many female lovers and followers head for their daily bath and you search the wooden wall for a hole to peep through. Now that's what you wanted to see!

[if ((statusv("BathedInHotSpring", 1) < 73))][do fx removeStatusEffect("BathedInHotSpring")][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][else][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][/if][if ((flag.CAMP_UPGRADES_HOT_SPRINGS < 5))][do flag CAMP_UPGRADES_HOT_SPRINGS += 1][/if][if ((fn("amily_scene.amilyFollower") && !(fn("amily_scene.amilyCorrupt"))))]Amily is sitting in the left corner. Naturally, she’s a little shy about her modest breasts.

[/if][if (((flag.JOJO_BIMBO_STATE == 3) && (flag.JOY_COCK_SIZE < 1)))]Joy is quite silent for once, you expected her to constantly blabber lewd comments about everyone's nudity.

[/if][if (fn("npc_aware_content.followerKiha"))]Kiha definitely doesn’t have a size complex, with her huge breasts leaving most of the other girls in the shade.

[/if][if ((((flag.CHI_CHI_FOLLOWER > 2) && (flag.CHI_CHI_FOLLOWER != 5)) && !(status.ChiChiOff)))]Chi Chi, while small, easily sports a bigger cup than Amily.

[/if][if ((flag.ALVINA_FOLLOWER > 12))]Alvina does not seem to care about her breast size. Her dark charms and unholy attraction aura does everything for her. Naturally nobody but you can see she’s there as usual. Suddenly she gives you a subtle, yet coy wink. Clearly she knows you are looking but as you expected of the demoness she really does not care.

[/if][if ((status.CampMarble && (flag.FOLLOWER_AT_FARM_MARBLE == 0)))]Marble easily has the largest pair here, beating all of the other girls without contest. They’re probably the milkiest too.

[/if][if ((fn("npc_aware_content.isabellaFollower") && (flag.FOLLOWER_AT_FARM_ISABELLA == 0)))]Isabella sings as she bathes, which is not surprising. You assume they’re folk songs from her home.

[/if][if (((fn("npc_aware_content.sophieFollower") && (flag.FOLLOWER_AT_FARM_SOPHIE == 0)) && !(status.SophieOff)))]Sophie, while not having the largest breasts, easily outshines every other girl when it comes to her hips. Her matronly build and egg bearing hips fit her stern confidence as she bathes[if ((flag.SOPHIE_DAUGHTER_MATURITY_COUNTER > 0))], her daughter sitting at her side[/if].

[/if][if ((fn("npc_aware_content.followerHel") && !(status.HeliaOff)))]Helia is lazily sitting in the bath, not saying a word.

[/if][if ((todo("CelessScene.instance.isCompanion()") && todo("CelessScene.instance.isAdult")))][$ todo("CelessScene.instance.Name")] is relaxing letting her equine half soak in the deeper watery area.

[/if][if ((flag.KINDRA_FOLLOWER >= 1))]Kindra’s wool doesn't seem to prevent her from enjoying the bath.

[/if][if (((flag.ETNA_FOLLOWER > 0) && !(status.EtnaOff)))]Etna isn’t far from your hiding spot, her tail tip covered with a towel for everyone else's safety.

[/if][if ((flag.AYANE_FOLLOWER >= 2))]Ayane is enjoying some time off duty in the other corner, tending to her fur.

[/if][if (((flag.IZMA_FOLLOWER_STATUS == 1) && (flag.FOLLOWER_AT_FARM_IZMA == 0)))][if ((flag.IZMA_NO_COCK == 0))]While not entirely a girl, Izma is womanly enough that she was still accepted in the bath, her crotch well hidden behind a cloth.

[else]While she was not always a girl, Izma is womanly enough that she was still accepted in the bath.

[/if][/if][if ((flag.SAMIRAH_FOLLOWER > 9))]As a naga, Samirah takes a lot of space in the bath. You're glad you made it big enough to hold as many people.

[/if][if (((flag.NADIA_FOLLOWER >= 6) && !(status.NadiaOff)))]Nadia is resting next to a set of medicinal and aromatic oils she regularly spray in the bath.

[/if][if ((flag.MITZI_RECRUITED >= 4))]Your resident goblin Mitzi saunters over, looking excited. She strips what little clothing she wears then climbs into the warm waters. Her large tits help her stay afloat as she lays back and relaxes, letting out a sigh of relief.

[/if][if ((flag.THE_TRENCH_ENTERED > 14))]You can see Grayda staying close to you. However, she seems to be fighting the urge to fall asleep in the comfort of the warm water.

[/if][if ((flag.EXCELLIA_RECRUITED >= 33))]Excellia comes over to enjoy the soothing waters. She climbs in, letting out a content [exc moo] as she lays back letting the warm waters wash over her.

[/if][if (((flag.LUNA_FOLLOWER >= 4) && !(status.LunaOff)))]Luna is enjoying a break relaxing for once as she is not on duty[if ((flag.LUNA_FOLLOWER > 6))], though for a few split second you imagined her doing doggy paddle in the water[/if].

[/if][if (((fn("arian_scene.arianFollower") && (flag.ARIAN_VAGINA > 0)) && (flag.ARIAN_COCK_SIZE == 0)))]Arian while formerly a male seems to get along with the other girls.

[/if][if ((flag.SIDONIE_FOLLOWER >= 1))]Sitting on a side of the spring that is spacious enough to accommodate her larger frame, Sidonie lies relaxed, among the girls. Most of them give her not-so subtle glances, some of them at her hefty bosom, but the most directed at the thick equine member dangling from the legs. Not caring too much about their looks, she simply lies and enjoy the bath.

[/if]The girls are discussing womanly topics, giving you a nice display of their assets.

[if ((fn("ember_scene.followerEmber") && ((flag.EMBER_GENDER == 2) || (flag.EMBER_GENDER == 3))))]Something suddenly grabs you and lifts you by the leg. You peer up at Ember and she’s angry.

"*Hey! What the hell are you doing [name]! I saw all of it, you were peeping!*"

All the girls leap out of the hot spring and rush toward you, calling you a jerk and a voyeur as they glare. One of them craftily suggests you deserve a proper punishment.

"*Since [name] wants to see us naked that badly, let’s offer him a show he won’t forget!*"

You are shoved to the ground, each of your angry lovers taking turns raping you. It’s gonna take a full day for your cock to stop burning from the abuse your lovers gave it.

[do fx orgasm()][if ((statusv("Dysfunction", 1) < 25))][do fx removeStatusEffect("Dysfunction")][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][else][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][/if][else]You grin as you watch them for hours, masturbating in the background, and leave without anyone knowing.[do fx orgasm()][/if]

<<<SCENE>>>
---
id: "camp_scenes.peeping_tom2"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:139"
todo: 3
---
As usual, your many female lovers and followers head for their daily bath. This time around, you don't feel like simply waiting your turn, and search the wooden wall for a hole to peep through.

[if ((fn("amily_scene.amilyFollower") && !(fn("amily_scene.amilyCorrupt"))))]Amily is sitting in the left corner. Naturally, she’s a little shy about her modest breasts.

[/if][if (((flag.JOJO_BIMBO_STATE == 3) && (flag.JOY_COCK_SIZE < 1)))]Joy is quite silent for once, you expected her to constantly blabber lewd comments about everyone's nudity.

[/if][if (fn("npc_aware_content.followerKiha"))]Kiha definitely doesn’t have a size complex, with her huge breasts leaving most of the other girls in the shade.

[/if][if ((((flag.CHI_CHI_FOLLOWER > 2) && (flag.CHI_CHI_FOLLOWER != 5)) && !(status.ChiChiOff)))]Chi Chi, while small, easily sports a bigger cup than Amily.

[/if][if ((flag.ALVINA_FOLLOWER > 12))]Alvina does not seem to care about her breast size. Her dark charms and unholy attraction aura does everything for her. Naturally nobody but you can see she’s there as usual. Suddenly she gives you a subtle, yet coy wink. Clearly she knows you are looking but as you expected of the demoness she really does not care.

[/if][if ((status.CampMarble && (flag.FOLLOWER_AT_FARM_MARBLE == 0)))]Marble easily has the largest pair here, beating all of the other girls without contest. They’re probably the milkiest too.

[/if][if ((fn("npc_aware_content.isabellaFollower") && (flag.FOLLOWER_AT_FARM_ISABELLA == 0)))]Isabella sings as she bathes, which is not surprising. You assume they’re folk songs from her home.

[/if][if (((fn("npc_aware_content.sophieFollower") && (flag.FOLLOWER_AT_FARM_SOPHIE == 0)) && !(status.SophieOff)))]Sophie, while not having the largest breasts, easily outshines every other girl when it comes to her hips. Her matronly build and egg bearing hips fit her stern confidence as she bathes[if ((flag.SOPHIE_DAUGHTER_MATURITY_COUNTER > 0))], her daughter sitting at her side[/if].

[/if][if ((fn("npc_aware_content.followerHel") && !(status.HeliaOff)))]Helia is lazily sitting in the bath, not saying a word.

[/if][if ((todo("CelessScene.instance.isCompanion()") && todo("CelessScene.instance.isAdult")))][$ todo("CelessScene.instance.Name")] is relaxing letting her equine half soak in the deeper watery area.

[/if][if ((flag.KINDRA_FOLLOWER >= 1))]Kindra’s wool doesn't seem to prevent her from enjoying the bath.

[/if][if (((flag.ETNA_FOLLOWER > 0) && !(status.EtnaOff)))]Etna isn’t far from your hiding spot, her tail tip covered with a towel for everyone else's safety.

[/if][if ((flag.AYANE_FOLLOWER >= 2))]Ayane is enjoying some time off duty in the other corner, tending to her fur.

[/if][if (((flag.IZMA_FOLLOWER_STATUS == 1) && (flag.FOLLOWER_AT_FARM_IZMA == 0)))][if ((flag.IZMA_NO_COCK == 0))]While not entirely a girl, Izma is womanly enough that she was still accepted in the bath, her crotch well hidden behind a cloth.

[else]While she was not always a girl, Izma is womanly enough that she was still accepted in the bath.

[/if][/if][if ((flag.SAMIRAH_FOLLOWER > 9))]As a naga, Samirah takes a lot of space in the bath. You're glad you made it big enough to hold as many people.

[/if][if (((flag.NADIA_FOLLOWER >= 6) && !(status.NadiaOff)))]Nadia is resting next to a set of medicinal and aromatic oils she regularly spray in the bath.

[/if][if ((flag.MITZI_RECRUITED >= 4))]Your resident goblin Mitzi saunters over, looking excited. She strips what little clothing she wears then climbs into the warm waters. Her large tits help her stay afloat as she lays back and relaxes, letting out a sigh of relief.

[/if][if ((flag.THE_TRENCH_ENTERED > 14))]You can see Grayda staying close to you. However, she seems to be fighting the urge to fall asleep in the comfort of the warm water.

[/if][if ((flag.EXCELLIA_RECRUITED >= 33))]Excellia comes over to enjoy the soothing waters. She climbs in, letting out a content [exc moo] as she lays back letting the warm waters wash over her.

[/if][if (((flag.LUNA_FOLLOWER >= 4) && !(status.LunaOff)))]Luna is enjoying a break relaxing for once as she is not on duty[if ((flag.LUNA_FOLLOWER > 6))], though for a few split second you imagined her doing doggy paddle in the water[/if].

[/if][if (((fn("arian_scene.arianFollower") && (flag.ARIAN_VAGINA > 0)) && (flag.ARIAN_COCK_SIZE == 0)))]Arian while formerly a male seems to get along with the other girls.

[/if][if ((flag.SIDONIE_FOLLOWER >= 1))]Sitting on a side of the spring that is spacious enough to accommodate her larger frame, Sidonie lies relaxed, among the girls. Most of them give her not-so subtle glances, some of them at her hefty bosom, but the most directed at the thick equine member dangling from the legs. Not caring too much about their looks, she simply lies and enjoy the bath.

[/if]The girls are discussing womanly topics, giving you a nice display of their assets.

[if ((fn("ember_scene.followerEmber") && ((flag.EMBER_GENDER == 2) || (flag.EMBER_GENDER == 3))))]Something suddenly grabs you and lifts you by the leg. You peer up at Ember and she’s angry.

"*Hey! What the hell are you doing [name]! I saw all of it, you were peeping!*"

All the girls leap out of the hot spring and rush toward you, calling you a jerk and a voyeur as they glare. One of them craftily suggests you deserve a proper punishment.

"*Since [name] wants to see us naked that badly, let’s offer him a show he won’t forget!*"

You are shoved to the ground, each of your angry lovers taking turns raping you. It’s gonna take a full day for your cock to stop burning from the abuse your lovers gave it.

[do fx orgasm()][if ((statusv("Dysfunction", 1) < 25))][do fx removeStatusEffect("Dysfunction")][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][else][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][/if][else]You grin as you watch them for hours, masturbating in the background, and leave without anyone knowing.[do fx orgasm()][/if]

<<<SCENE>>>
---
id: "camp_scenes.peeping_tom3"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:144"
todo: 3
---
[if ((fn("amily_scene.amilyFollower") && !(fn("amily_scene.amilyCorrupt"))))]Amily is sitting in the left corner. Naturally, she’s a little shy about her modest breasts.

[/if][if (((flag.JOJO_BIMBO_STATE == 3) && (flag.JOY_COCK_SIZE < 1)))]Joy is quite silent for once, you expected her to constantly blabber lewd comments about everyone's nudity.

[/if][if (fn("npc_aware_content.followerKiha"))]Kiha definitely doesn’t have a size complex, with her huge breasts leaving most of the other girls in the shade.

[/if][if ((((flag.CHI_CHI_FOLLOWER > 2) && (flag.CHI_CHI_FOLLOWER != 5)) && !(status.ChiChiOff)))]Chi Chi, while small, easily sports a bigger cup than Amily.

[/if][if ((flag.ALVINA_FOLLOWER > 12))]Alvina does not seem to care about her breast size. Her dark charms and unholy attraction aura does everything for her. Naturally nobody but you can see she’s there as usual. Suddenly she gives you a subtle, yet coy wink. Clearly she knows you are looking but as you expected of the demoness she really does not care.

[/if][if ((status.CampMarble && (flag.FOLLOWER_AT_FARM_MARBLE == 0)))]Marble easily has the largest pair here, beating all of the other girls without contest. They’re probably the milkiest too.

[/if][if ((fn("npc_aware_content.isabellaFollower") && (flag.FOLLOWER_AT_FARM_ISABELLA == 0)))]Isabella sings as she bathes, which is not surprising. You assume they’re folk songs from her home.

[/if][if (((fn("npc_aware_content.sophieFollower") && (flag.FOLLOWER_AT_FARM_SOPHIE == 0)) && !(status.SophieOff)))]Sophie, while not having the largest breasts, easily outshines every other girl when it comes to her hips. Her matronly build and egg bearing hips fit her stern confidence as she bathes[if ((flag.SOPHIE_DAUGHTER_MATURITY_COUNTER > 0))], her daughter sitting at her side[/if].

[/if][if ((fn("npc_aware_content.followerHel") && !(status.HeliaOff)))]Helia is lazily sitting in the bath, not saying a word.

[/if][if ((todo("CelessScene.instance.isCompanion()") && todo("CelessScene.instance.isAdult")))][$ todo("CelessScene.instance.Name")] is relaxing letting her equine half soak in the deeper watery area.

[/if][if ((flag.KINDRA_FOLLOWER >= 1))]Kindra’s wool doesn't seem to prevent her from enjoying the bath.

[/if][if (((flag.ETNA_FOLLOWER > 0) && !(status.EtnaOff)))]Etna isn’t far from your hiding spot, her tail tip covered with a towel for everyone else's safety.

[/if][if ((flag.AYANE_FOLLOWER >= 2))]Ayane is enjoying some time off duty in the other corner, tending to her fur.

[/if][if (((flag.IZMA_FOLLOWER_STATUS == 1) && (flag.FOLLOWER_AT_FARM_IZMA == 0)))][if ((flag.IZMA_NO_COCK == 0))]While not entirely a girl, Izma is womanly enough that she was still accepted in the bath, her crotch well hidden behind a cloth.

[else]While she was not always a girl, Izma is womanly enough that she was still accepted in the bath.

[/if][/if][if ((flag.SAMIRAH_FOLLOWER > 9))]As a naga, Samirah takes a lot of space in the bath. You're glad you made it big enough to hold as many people.

[/if][if (((flag.NADIA_FOLLOWER >= 6) && !(status.NadiaOff)))]Nadia is resting next to a set of medicinal and aromatic oils she regularly spray in the bath.

[/if][if ((flag.MITZI_RECRUITED >= 4))]Your resident goblin Mitzi saunters over, looking excited. She strips what little clothing she wears then climbs into the warm waters. Her large tits help her stay afloat as she lays back and relaxes, letting out a sigh of relief.

[/if][if ((flag.THE_TRENCH_ENTERED > 14))]You can see Grayda staying close to you. However, she seems to be fighting the urge to fall asleep in the comfort of the warm water.

[/if][if ((flag.EXCELLIA_RECRUITED >= 33))]Excellia comes over to enjoy the soothing waters. She climbs in, letting out a content [exc moo] as she lays back letting the warm waters wash over her.

[/if][if (((flag.LUNA_FOLLOWER >= 4) && !(status.LunaOff)))]Luna is enjoying a break relaxing for once as she is not on duty[if ((flag.LUNA_FOLLOWER > 6))], though for a few split second you imagined her doing doggy paddle in the water[/if].

[/if][if (((fn("arian_scene.arianFollower") && (flag.ARIAN_VAGINA > 0)) && (flag.ARIAN_COCK_SIZE == 0)))]Arian while formerly a male seems to get along with the other girls.

[/if][if ((flag.SIDONIE_FOLLOWER >= 1))]Sitting on a side of the spring that is spacious enough to accommodate her larger frame, Sidonie lies relaxed, among the girls. Most of them give her not-so subtle glances, some of them at her hefty bosom, but the most directed at the thick equine member dangling from the legs. Not caring too much about their looks, she simply lies and enjoy the bath.

[/if]The girls are discussing womanly topics, giving you a nice display of their assets.

[if ((fn("ember_scene.followerEmber") && ((flag.EMBER_GENDER == 2) || (flag.EMBER_GENDER == 3))))]Something suddenly grabs you and lifts you by the leg. You peer up at Ember and she’s angry.

"*Hey! What the hell are you doing [name]! I saw all of it, you were peeping!*"

All the girls leap out of the hot spring and rush toward you, calling you a jerk and a voyeur as they glare. One of them craftily suggests you deserve a proper punishment.

"*Since [name] wants to see us naked that badly, let’s offer him a show he won’t forget!*"

You are shoved to the ground, each of your angry lovers taking turns raping you. It’s gonna take a full day for your cock to stop burning from the abuse your lovers gave it.

[do fx orgasm()][if ((statusv("Dysfunction", 1) < 25))][do fx removeStatusEffect("Dysfunction")][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][else][do fx createStatusEffect("Dysfunction", 25, 0, 0, 0)][/if][else]You grin as you watch them for hours, masturbating in the background, and leave without anyone knowing.[do fx orgasm()][/if]

<<<SCENE>>>
---
id: "camp_scenes.have_a_girl_bath"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:198"
todo: 3
---
You sigh in relief as you remove your clothes and head to the bath along with the other girls.

[if ((gender() == 3))]Although you have an extra endowment [if ((player.femininity <= 30))]and *clearly* look like a male[/if][if ((breastRating(0) < 0))], not to mention your small [breasts][/if][if ((breastRating(0) >= 4))], the sheer size of your [breasts] makes it clear your can stay with them.
[else], nobody objects.
[/if]

While relaxing in warm water, you notice that girls pay *really* close attention to your [cock].[if ((player.cor < 33))]  You feel shy under their hungry gazes, but try not to show your stress, trying to cover your dick with your hands.

[else]  You quickly notice their looks and even give a few occasional strokes to your dick to make it rise to its full mast. Your efforts pay off — some girls stopped chatting to each other to openly stare at you.

[/if][/if][if ((fn("amily_scene.amilyFollower") && !(fn("amily_scene.amilyCorrupt"))))]Amily is sitting in the left corner. Naturally, she’s a little shy about her modest breasts.

[/if][if (((flag.JOJO_BIMBO_STATE == 3) && (flag.JOY_COCK_SIZE < 1)))]Joy is quite silent for once, you expected her to constantly blabber lewd comments about everyone's nudity.

[/if][if (fn("npc_aware_content.followerKiha"))]Kiha definitely doesn’t have a size complex, with her huge breasts leaving most of the other girls in the shade.

[/if][if ((((flag.CHI_CHI_FOLLOWER > 2) && (flag.CHI_CHI_FOLLOWER != 5)) && !(status.ChiChiOff)))]Chi Chi, while small, easily sports a bigger cup than Amily.

[/if][if ((flag.ALVINA_FOLLOWER > 12))]Alvina does not seem to care about her breast size. Her dark charms and unholy attraction aura does everything for her. Naturally, nobody but you can see she’s there.

[/if][if ((status.CampMarble && (flag.FOLLOWER_AT_FARM_MARBLE == 0)))]Marble easily has the largest pair here, beating all of the other girls without contest, They’re probably the milkiest too.

[/if][if (((fn("npc_aware_content.isabellaFollower") && (flag.FOLLOWER_AT_FARM_ISABELLA == 0)) && !(status.SophieOff)))]Isabella sings as she bathes, which is not surprising. You assume they’re folk songs from her home.

[/if][if ((fn("npc_aware_content.sophieFollower") && (flag.FOLLOWER_AT_FARM_SOPHIE == 0)))]Sophie, while not having the largest breasts, easily outshines every other girl when it comes to her hips.Her matronly build and egg bearing hips fit her stern confidence as she bathes[if ((flag.SOPHIE_DAUGHTER_MATURITY_COUNTER > 0))], her daughter sittings at her side[/if].

[/if][if ((fn("npc_aware_content.followerHel") && !(status.HeliaOff)))]Helia is lazily sitting in the bath, not saying a word.

[/if][if ((todo("CelessScene.instance.isCompanion()") && todo("CelessScene.instance.isAdult")))][$ todo("CelessScene.instance.Name")] is relaxing letting her equine half soak in the deeper watery area.

[/if][if ((flag.KINDRA_FOLLOWER >= 1))]Kindra’s wool doesn't seem to prevent her from enjoying the bath.

[/if][if (((flag.ETNA_FOLLOWER > 0) && !(status.EtnaOff)))]Etna isn’t far from you, her tail tip covered with a towel for everyone else's safety.

[/if][if ((flag.AYANE_FOLLOWER >= 2))]Ayane is enjoying some quality time in the other corner, tending to her fur[if (isRace("KITSUNE", 1))] and yours[/if].

[/if][if ((flag.SAMIRAH_FOLLOWER > 9))]As a naga Samirah takes a lot of space in the bath. You're glad you made your pool as large as you could.

[/if][if (((flag.NADIA_FOLLOWER >= 6) && !(status.NadiaOff)))]Nadia is resting next to a set of medicinal and aromatic oils she regularly spray in the bath. Can’t say this is not welcome.

[/if][if ((flag.MITZI_RECRUITED >= 4))]Your resident goblin Mitzi saunters over, looking excited. She strips what little clothing she wears then climbs into the warm waters. Her large tits help her stay afloat as she lays back and relaxes, letting out a sigh of relief.

[/if][if ((flag.EXCELLIA_RECRUITED >= 33))]Excellia comes over to enjoy the soothing waters. She climbs in, letting out a content [exc moo] as she lays back letting the warm waters wash over her.

[/if][if (((flag.LUNA_FOLLOWER >= 4) && !(status.LunaOff)))]Luna is enjoying a break, relaxing for once as she is not on duty[if ((flag.LUNA_FOLLOWER > 6))]. You notice that she kicks off when she thinks nobody's watching, doing a doggy paddle in the water for a few moments. As she does, a childlike smile grows on her face.[/if].

[/if][if (((flag.IZMA_FOLLOWER_STATUS == 1) && (flag.FOLLOWER_AT_FARM_IZMA == 0)))][if ((flag.IZMA_NO_COCK == 0))]While not entirely a girl, Izma is womanly enough that she was still accepted in the bath, her crotch well hidden behind a cloth.

[else]While she was not always a girl, Izma is womanly enough that she was still accepted in the bath.

[/if][/if][if ((fn("ember_scene.followerEmber") && (flag.EMBER_GENDER == 2)))]While Ember's size is impressive, her breasts are, simply put, intimidating[if ((status.CampMarble && (flag.FOLLOWER_AT_FARM_MARBLE == 0)))]. You still can’t help but wonder how Marble can sit right next to her and act like everything is ok[/if].

[/if][if ((fn("amily_scene.amilyFollower") && !(fn("amily_scene.amilyCorrupt"))))]Amily laughs as she notices you're comparing everyone's cup size to your own, gently reminding you that [if ((biggestTitSize() >= 2))]she is off course the smallest[else]you are of course the smallest[/if]. This friendly competition continues for a few minutes, before escalating as everyone starts groping each other to compare their relative size. Perhaps it’s the water temperature, but soon groping is no longer enough, with caresses and kisses beginning to be exchanged all over the pool. A hand trails to your pussy and, in the confusion of the moment, you join in starting to finger your neighbor. Your communal bath quickly takes a lewder turn when everyone starts playing with each other, devolving into a heated orgy. Amidst this confusion, you kiss your nearest neighbor and abandon yourself to the heat of the moment.

[/if][if (((flag.FUCK_FLOWER_LEVEL >= 4) || (flag.FLOWER_LEVEL >= 4)))]At some point during the orgy, you hear Holli yelling that it’s unfair she’s rooted in place at the other edge of the camp while everyone is enjoying themselves.

[/if][if (status.CampRathazul)]You can hear a half muffled chuckle from behind the wall. You could swear it was Rathazul, but you’re sure the old rat wouldn’t stoop so low as to peep on the lot of you, right?

[/if]An hour later you all get out of the hot spring, still giggling.[if ((statusv("BathedInHotSpring", 1) < 73))][do fx removeStatusEffect("BathedInHotSpring")][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][else][do fx createStatusEffect("BathedInHotSpring", 73, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "camp_scenes.heaven_tribulation_thunder_doom"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:271"
todo: 0
---
You failed. It wasn't even a struggle, having been defeated by a simple heavenly strike. Lightning courses through your body, wrecking untold destruction on your five viscera and six bowels.

Whatever the reason was, you not failed this tribulation. If you ever reincarnate you might have a second chance.

[do fx gameOver()]

<<<SCENE>>>
---
id: "camp_scenes.hclass_h_tintro"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:278"
todo: 0
---
An expanse of ink-black clouds form from nowhere, engulfing the land in near-total darkness. You stand, looking up into the artificial night. You see a part of the clouds, directly above you, and from it, crimson lightning splits the sky, carving a trench in the ground in front of you. The unnatural lightning spreads, jagged webs across the black sky, the thunder roaring constantly in your ears. Your heart beats faster, your [skin] crawling with each crack. The wind howls, and you break into a cold sweat. Your first tribulation starts now.
[do combat HclassHeavenTribulation]

<<<SCENE>>>
---
id: "camp_scenes.hclass_h_tbeaten"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:283"
todo: 1
---
After your attack, the clouds part, the clear sky showing through. The hole widens, clouds scattered every which way by your counterattacks. Looking upward with contempt, you feel pride welling up within you. Your body feels lighter, stronger, your SoulForce pumping like blood through you. You've broken your limits.

**You're now Early Soul Sprite.
You can now cultivate Daos of Elements.
[if ((statusv("HeavenTribulationCR", 1) > 0))](Gained Perk: Body Tempering)
[do fx createPerk("BodyTempering", ((1 + 2) + 3), 0, 0, 0)][/if](Gained Perk: H class Heaven Tribulation Survivor)**
[do fx removeKeyItem("Heavenly Tribulation: Myths and Facts")][do fx createPerk("HclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulSprite", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(2))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 10][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.hclass_h_tsurvived"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:304"
todo: 0
---
You survived. You can feel the shocks coursing through you, your ears ringing with heavenly thunder, but things could've gone much worse. The Tribulations clouds disperse. You're battered and bruised, but your trial has ended. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul Sprite.
You can now cultivate Daos of Elements.
(Gained Perk: H class Heaven Tribulation Survivor)**
[do fx removeKeyItem("Heavenly Tribulation: Myths and Facts")][do fx createPerk("HclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulSprite", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(2))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 10][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.gclass_h_tintro"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:317"
todo: 0
---
An expanse of ink-black clouds form from nowhere, engulfing the land in near-total darkness. You stand, looking up into the artificial night. You see a part of the clouds, directly above you, and from it, crimson lightning splits the sky, carving a trench in the ground in front of you. The unnatural lightning spreads, jagged webs across the black sky, the thunder roaring constantly in your ears. Your heart beats faster, your [skin] crawling with each crack. The wind howls, and you break into a cold sweat. Your second tribulation starts now.
[do combat GclassHeavenTribulation]

<<<SCENE>>>
---
id: "camp_scenes.gclass_h_tbeaten"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:322"
todo: 1
---
After your attack, the clouds part, the clear sky showing through. The hole widens, clouds scattered every which way by your counterattacks. Looking upward with contempt, you feel pride welling up within you. Your body feels lighter, stronger, your SoulForce pumping like blood through you. You kneel, feeling your SoulForce breaking through blockages in your body[if ((statusv("HeavenTribulationCR", 1) > 3))] and soul[/if]. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul Elder.
You can now freely fly.
[if ((statusv("HeavenTribulationCR", 1) > 0))][if (perk.BodyTempering)]Your Body Tempering has progressed.
[do fx addPerkValue("BodyTempering", 1, (((1 + 2) + 3) + 4))][else](Gained Perk: Body Tempering)
[do fx createPerk("BodyTempering", (((1 + 2) + 3) + 4), 0, 0, 0)][/if][/if][if ((statusv("HeavenTribulationCR", 1) > 3))](Gained Perk: Soul Tempering)
[do fx createPerk("SoulTempering", 4, 0, 0, 0)][/if](Gained Perk: G class Heaven Tribulation Survivor)**
[do fx createPerk("GclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulElder", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(2))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 19][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.gclass_h_tsurvived"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:353"
todo: 0
---
You survived. You're in rough shape, but things could be worse. The Tribulation clouds disperse now that your trial has ended. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul Elder.
You can now freely fly.
(Gained Perk: G class Heaven Tribulation Survivor)**
[do fx createPerk("GclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulElder", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(2))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 19][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.fclass_h_tintro"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:365"
todo: 0
---
An expanse of ink-black clouds form from nowhere, engulfing the land in near-total darkness. You stand, looking up into the artificial night. You see a part of the clouds, directly above you, and from it, crimson lightning splits the sky, carving a trench in the ground in front of you. The unnatural lightning spreads, jagged webs across the black sky, the thunder roaring constantly in your ears. Your heart beats faster, your [skin] crawling with each crack. The wind howls, and you break into a cold sweat. Your third tribulation starts now.
[do combat FclassHeavenTribulation]

<<<SCENE>>>
---
id: "camp_scenes.fclass_h_tbeaten"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:370"
todo: 1
---
After your attack clouds starts to disperce. Not from sending all their attacks against but due to been forcefully scattered by your counterattacks. Looking upward with contempt, you feel pride welling up within you. Your body feels lighter, stronger, your SoulForce pumping like blood through you. You kneel, feeling your SoulForce breaking through blockages in your body[if ((statusv("HeavenTribulationCR", 1) > 3))] and soul[/if]. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul Overlord.
You can now create a clone, which could serve as main body replacement in case something bad happen to main body.
[if ((statusv("HeavenTribulationCR", 1) > 0))][if (perk.BodyTempering)]Your Body Tempering have progressed.
[do fx addPerkValue("BodyTempering", 1, ((((1 + 2) + 3) + 4) + 5))][else](Gained Perk: Body Tempering)
[do fx createPerk("BodyTempering", ((((1 + 2) + 3) + 4) + 5), 0, 0, 0)][/if][/if][if ((statusv("HeavenTribulationCR", 1) > 3))][if (perk.SoulTempering)]Your Soul Tempering have progressed.
[do fx addPerkValue("SoulTempering", 1, (4 + 6))][else](Gained Perk: Soul Tempering)
[do fx createPerk("SoulTempering", (4 + 6), 0, 0, 0)][/if][/if](Gained Perk: F class Heaven Tribulation Survivor)**
[do fx createPerk("FclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulOverlord", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 27][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.fclass_h_tsurvived"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:410"
todo: 0
---
You survived. You're in rough shape, but things could be worse. The Tribulation clouds disperse now that your trial has ended. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul Overlord.
You can now create a clone. While this soulless husk can't be used now, should something happen to your main body, you can escape to this empty vessel.
(Gained Perk: F class Heaven Tribulation Survivor)**
[do fx createPerk("FclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulOverlord", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 27][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.f_fclass_h_tintro"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:422"
todo: 0
---
An expanse of ink-black clouds form from nowhere, engulfing the land in near-total darkness. You stand, looking up into the artificial night. You see a part of the clouds, directly above you, and from it, crimson lightning splits the sky, carving a trench in the ground in front of you. The unnatural lightning spreads, jagged webs across the black sky, the thunder roaring constantly in your ears. Your heart beats faster, your [skin] crawling with each crack. The wind howls, and you break into a cold sweat. Your fourth tribulation starts now.
[do combat FFclassHeavenTribulation]

<<<SCENE>>>
---
id: "camp_scenes.f_fclass_h_tbeaten"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:427"
todo: 1
---
After your attack clouds starts to disperce. Not from sending all their attacks against but due to been forcefully scattered by your counterattacks. Looking upward with contempt, you feel pride welling up within you. Your body feels lighter, stronger, your SoulForce pumping like blood through you. You kneel, feeling your SoulForce breaking through blockages in your body[if ((statusv("HeavenTribulationCR", 1) > 3))] and soul[/if]. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul King.
You can now create three additional clones.
[if ((statusv("HeavenTribulationCR", 1) > 0))][if (perk.BodyTempering)]Your Body Tempering have progressed.
[do fx addPerkValue("BodyTempering", 1, (((((1 + 2) + 3) + 4) + 5) + 6))][else](Gained Perk: Body Tempering)
[do fx createPerk("BodyTempering", (((((1 + 2) + 3) + 4) + 5) + 6), 0, 0, 0)][/if][/if][if ((statusv("HeavenTribulationCR", 1) > 3))][if (perk.SoulTempering)]Your Soul Tempering have progressed.
[do fx addPerkValue("SoulTempering", 1, ((4 + 6) + 7))][else](Gained Perk: Soul Tempering)
[do fx createPerk("SoulTempering", ((4 + 6) + 7), 0, 0, 0)][/if][/if](Gained Perk: FF class Heaven Tribulation Survivor)**
[do fx createPerk("FFclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulKing", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 35][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.f_fclass_h_tsurvived"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:469"
todo: 0
---
You survived. You're in rough shape, but things could be worse. The Tribulation clouds disperse now that your trial has ended. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

**You're now Early Soul King.
You can now create three additional clones.
(Gained Perk: FF class Heaven Tribulation Survivor)**
[do fx createPerk("FFclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulKing", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 35][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.eclass_h_tintro"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:481"
todo: 0
---
An expanse of ink-black clouds form from nowhere, engulfing the land in near-total darkness. You stand, looking up into the artificial night. You see a part of the clouds, directly above you, and from it, crimson lightning splits the sky, carving a trench in the ground in front of you. The unnatural lightning spreads, jagged webs across the black sky, the thunder roaring constantly in your ears. Your heart beats faster, your [skin] crawling with each crack. The wind howls, and you break into a cold sweat. Your fifth tribulation starts now.
[do combat EclassHeavenTribulation]

<<<SCENE>>>
---
id: "camp_scenes.eclass_h_tbeaten"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:486"
todo: 1
---
After your attack clouds starts to disperce. Not from sending all their attacks against but due to been forcefully scattered by your counterattacks. Looking upward with contempt, you feel pride welling up within you. Your body feels lighter, stronger, your SoulForce pumping like blood through you. You kneel, feeling your SoulForce breaking through blockages in your body[if ((statusv("HeavenTribulationCR", 1) > 3))] and soul[/if]. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

[if ((statusv("HeavenTribulationCR", 1) > 0))][if (perk.BodyTempering)]Your Body Tempering have progressed.
[do fx addPerkValue("BodyTempering", 1, ((((((1 + 2) + 3) + 4) + 5) + 6) + 7))][else](Gained Perk: Body Tempering)
[do fx createPerk("BodyTempering", ((((((1 + 2) + 3) + 4) + 5) + 6) + 7), 0, 0, 0)][/if][/if][if ((statusv("HeavenTribulationCR", 1) > 3))][if (perk.SoulTempering)]Your Soul Tempering have progressed.
[do fx addPerkValue("SoulTempering", 1, (((4 + 6) + 7) + 8))][else](Gained Perk: Soul Tempering)
[do fx createPerk("SoulTempering", (((4 + 6) + 7) + 8), 0, 0, 0)][/if][/if](Gained Perk: E class Heaven Tribulation Survivor)</b>
[do fx createPerk("EclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulAncestor", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 43][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.eclass_h_tsurvived"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:530"
todo: 0
---
You survived. You're in rough shape, but things could be worse. The Tribulation clouds disperse now that your trial has ended. You also feel silent 'pop' inside your body as cultivation base makes a breakthrough.

(Gained Perk: E class Heaven Tribulation Survivor)</b>
[do fx createPerk("EclassHeavenTribulationSurvivor", 0, 0, 0, 0)][do fx createPerk("SoulAncestor", 0, 0, 0, 0)][do fx addPerkValue("JobSoulCultivator", 1, -(3))][do fx addPerkValue("JobSoulCultivator", 2, 1)][do flag SOUL_CULTIVATION = 43][do goto @camp]

<<<SCENE>>>
---
id: "camp_scenes.goblins_birth_scene"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "camp_scenes.name_eldest_gobo__womb", "if": "((flag.PC_GOBLIN_DAUGHTERS == 0))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:543"
todo: 17
---
A sudden gush of fluids erupts from your vagina - your water just broke. You moan in pleasure as you feel wriggling and squirming inside your belly, muscle contractions forcing it downwards.

The pleasure only increase as your delivery continues... Arousal spikes through you as the contractions intensify, and as you feel something begin to pass you have a tiny orgasm. Yet this is only the beginning, and the contractions spike again, pushing you to orgasm as your daughter keeps moving forward. It repeats, over and over, nearly a dozen times she causes you to orgasm... this is even better then getting fucked! [if ((todo("daughtersCount") > 1))]Each new baby you pop is a new orgasm and by the end of it your tongue is panting out from pleasure. [/if]After an eternity of procreation and pleasure, you sense your ordeal is over and look for your newborn daughter[if ((todo("daughtersCount") > 1))]s[/if]. [if ((todo("daughtersCount") > 1))]One of t[else]T[/if]he green skinned cutie is thankfully right there between your legs. You grab the newborn and cradle her against your breast. [if ((flag.PC_GOBLIN_DAUGHTERS == 0))]Still, since she is your firstborn, what will you name her?

[else]That solved, you doze off with your daughter against you, supremely happy.[do fx cuntChange(60, true, true, false)]

When you wake up you are no longer holding a baby but what looks like a teenage goblin.

[do flag PC_GOBLIN_DAUGHTERS += todo("daughtersCount")][if ((flag.PC_GOBLIN_DAUGHTERS == todo("daughtersCount")))][$ flag.ELDEST_GOBLIN_DAUGHTER] is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I was considering your setup here and decided, instead of running about aimlessly in the wild I might as well stay around your camp. You might actually need my help to get your work running.*"

[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]She licks her lips glancing sideways at your camp.

"*Also because you have a [if ((todo("camp.maleNpcsHotBathCount()") > 1))]few studs[else]stud[/if] available in the place. Gotta think ahead, y'know? Once I'm ready to set out...*" She licks her lips. *"Pretty smart of you to keep them around you like this*" 

[/if][else]Your new daughter is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I might as well stay around the camp with everyone. Big sister [$ flag.ELDEST_GOBLIN_DAUGHTER] is here too. Pretty sure I'm better off staying close to you[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]. Not to mention the [if ((todo("camp.maleNpcsHotBathCount()") > 1))]many studs[else]stud[/if] available around the place[/if].*"

[/if]Aw... She’s fully grown up now but hey, that's another pair of hands around the workshop, right?

[if ((breastRows() == 0))][do fx createBreastRow(1)][/if][do fx orgasm()][do stat tou += -(2)][do stat spe += 3][do stat lib += 1][do stat sens += 0.5][do fx addCurse("str", 1, 2)][do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_scenes.name_eldest_gobo"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:559"
todo: 21
---
[if ((todo("mainView.nameBox.text") == ""))]**You must name her.**[do goto camp_scenes.name_eldest_gobo][else][do flag ELDEST_GOBLIN_DAUGHTER = todo("mainView.nameBox.text")][$ flag.ELDEST_GOBLIN_DAUGHTER] now that's a name worthy of a future genius! That solved, you doze off with your daughter against you, supremely happy.[do fx cuntChange(60, true, true, false)]

When you wake up you are no longer holding a baby but what looks like a teenage goblin.

[do flag PC_GOBLIN_DAUGHTERS += todo("daughtersCount")][if ((flag.PC_GOBLIN_DAUGHTERS == todo("daughtersCount")))][$ flag.ELDEST_GOBLIN_DAUGHTER] is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I was considering your setup here and decided, instead of running about aimlessly in the wild I might as well stay around your camp. You might actually need my help to get your work running.*"

[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]She licks her lips glancing sideways at your camp.

"*Also because you have a [if ((todo("camp.maleNpcsHotBathCount()") > 1))]few studs[else]stud[/if] available in the place. Gotta think ahead, y'know? Once I'm ready to set out...*" She licks her lips. *"Pretty smart of you to keep them around you like this*" 

[/if][else]Your new daughter is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I might as well stay around the camp with everyone. Big sister [$ flag.ELDEST_GOBLIN_DAUGHTER] is here too. Pretty sure I'm better off staying close to you[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]. Not to mention the [if ((todo("camp.maleNpcsHotBathCount()") > 1))]many studs[else]stud[/if] available around the place[/if].*"

[/if]Aw... She’s fully grown up now but hey, that's another pair of hands around the workshop, right?

[if ((breastRows() == 0))][do fx createBreastRow(1)][/if][do fx orgasm()][do stat tou += -(2)][do stat spe += 3][do stat lib += 1][do stat sens += 0.5][do fx addCurse("str", 1, 2)][do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_scenes.goblins_birth_scene2"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:578"
todo: 12
---
That solved, you doze off with your daughter against you, supremely happy.[do fx cuntChange(60, true, true, false)]

When you wake up you are no longer holding a baby but what looks like a teenage goblin.

[do flag PC_GOBLIN_DAUGHTERS += todo("daughtersCount")][if ((flag.PC_GOBLIN_DAUGHTERS == todo("daughtersCount")))][$ flag.ELDEST_GOBLIN_DAUGHTER] is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I was considering your setup here and decided, instead of running about aimlessly in the wild I might as well stay around your camp. You might actually need my help to get your work running.*"

[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]She licks her lips glancing sideways at your camp.

"*Also because you have a [if ((todo("camp.maleNpcsHotBathCount()") > 1))]few studs[else]stud[/if] available in the place. Gotta think ahead, y'know? Once I'm ready to set out...*" She licks her lips. *"Pretty smart of you to keep them around you like this*" 

[/if][else]Your new daughter is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I might as well stay around the camp with everyone. Big sister [$ flag.ELDEST_GOBLIN_DAUGHTER] is here too. Pretty sure I'm better off staying close to you[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]. Not to mention the [if ((todo("camp.maleNpcsHotBathCount()") > 1))]many studs[else]stud[/if] available around the place[/if].*"

[/if]Aw... She’s fully grown up now but hey, that's another pair of hands around the workshop, right?

[if ((breastRows() == 0))][do fx createBreastRow(1)][/if][do fx orgasm()][do stat tou += -(2)][do stat spe += 3][do stat lib += 1][do stat sens += 0.5][do fx addCurse("str", 1, 2)]

<<<SCENE>>>
---
id: "camp_scenes.pc_goblin_daughters"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Engineering", "goto": "lumi.lumi_workshop", "if": "((((flag.PC_GOBLIN_DAUGHTERS > 9) && status.PCDaughtersWorkshop)) && (isGoblinoid()))"}, {"label": "Spare parts", "goto": "camp_scenes.pc_goblin_daughters_builing_workshop_spare_parts", "if": "((((flag.PC_GOBLIN_DAUGHTERS > 9) && status.PCDaughtersWorkshop)) && (status.PCDaughtersWorkshopSpareParts))"}, {"label": "Back", "goto": "camp.camp_followers"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:611"
todo: 0
---
[if (((flag.PC_GOBLIN_DAUGHTERS > 9) && status.PCDaughtersWorkshop))]You check up on your goblin daughters at the workshop. [$ flag.ELDEST_GOBLIN_DAUGHTER] sees you approaching, and screams an order at her younger sisters. They scramble, and she comes over to greet you.

"*Sup Mom, how ya doin. Can I interest you into our newest projects? Or are you looking for something else?*"

[else][if ((flag.PC_GOBLIN_DAUGHTERS > 1))]You check up on your goblin daughters. [$ flag.ELDEST_GOBLIN_DAUGHTER] comes over to greet you.

"*Sup Mom, how ya doin. Can I interest you into our newest projects? You know… if there were more of us we could actually build a workshop.*"

[else]You check up on what [$ flag.ELDEST_GOBLIN_DAUGHTER] is doing.

"*Sup Mom! How ya doin? I’m designing somethin' new, wanna have a look?*"

[/if][/if]

<<<SCENE>>>
---
id: "camp_scenes.pc_goblin_daughters_builing_workshop"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:634"
todo: 0
---
You wake up this morning and notice a new structure in your camp you didn’t see before. You can hear the sounds of hammering and drilling inside. Upon closer inspection, you realise your daughters finally built that workshop they were talking about. Inside, your daughters are busy, tinkering with inventions or disassembling scrap metal. [$ flag.ELDEST_GOBLIN_DAUGHTER] looks up from a nearby workbench, and she walks over to greet you.

"*Good morning Ma! we finally built that workshop we were all dreaming of! Heh, it didn't take long, once we all pitched in. We all run our own private projects here. You see that scrap pile there? Any parts you want, you can take some. It's the least we can do. *"

Well, how nice of them! You sure will dig in for spare parts every now and then, not to mention, this place is a clean and productive area to work on your own projects. You make sure to thank your eldest for setting this up for everyone.

[do fx createStatusEffect("PCDaughtersWorkshop", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "camp_scenes.pc_goblin_daughters_builing_workshop_spare_parts"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:642"
todo: 4
---
You look on your daily set of spare parts and happily notice you acquired the following items: **[$ statusv("PCDaughtersWorkshopSpareParts", 1)] nails[if ((statusv("PCDaughtersWorkshopSpareParts", 2) > 0))], [$ statusv("PCDaughtersWorkshopSpareParts", 2)] metal pieces[/if][if ((statusv("PCDaughtersWorkshopSpareParts", 3) > 0))], [$ statusv("PCDaughtersWorkshopSpareParts", 3)] mechanism[/if][if ((statusv("PCDaughtersWorkshopSpareParts", 4) > 0))], [$ statusv("PCDaughtersWorkshopSpareParts", 4)] energy core[/if]**[do fx removeStatusEffect("PCDaughtersWorkshopSpareParts")][do fx advanceMinutes(5)]

<<<SCENE>>>
---
id: "camp_scenes.name_eldest_gobo__womb"
npc: "camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampScenes.as:559"
todo: 21
---
[if ((todo("mainView.nameBox.text") == ""))]**You must name her.**[do goto camp_scenes.name_eldest_gobo][else][do flag ELDEST_GOBLIN_DAUGHTER = todo("mainView.nameBox.text")][$ flag.ELDEST_GOBLIN_DAUGHTER] now that's a name worthy of a future genius! That solved, you doze off with your daughter against you, supremely happy.[do fx cuntChange(60, true, true, false)]

When you wake up you are no longer holding a baby but what looks like a teenage goblin.

[do flag PC_GOBLIN_DAUGHTERS += todo("daughtersCount")][if ((flag.PC_GOBLIN_DAUGHTERS == todo("daughtersCount")))][$ flag.ELDEST_GOBLIN_DAUGHTER] is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I was considering your setup here and decided, instead of running about aimlessly in the wild I might as well stay around your camp. You might actually need my help to get your work running.*"

[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]She licks her lips glancing sideways at your camp.

"*Also because you have a [if ((todo("camp.maleNpcsHotBathCount()") > 1))]few studs[else]stud[/if] available in the place. Gotta think ahead, y'know? Once I'm ready to set out...*" She licks her lips. *"Pretty smart of you to keep them around you like this*" 

[/if][else]Your new daughter is looking at you with an adoring gaze.

"*Morning Mom. Hey, say I might as well stay around the camp with everyone. Big sister [$ flag.ELDEST_GOBLIN_DAUGHTER] is here too. Pretty sure I'm better off staying close to you[if (((todo("camp.maleNpcsHotBathCount()") > 0) && !(status.PureCampJojo)))]. Not to mention the [if ((todo("camp.maleNpcsHotBathCount()") > 1))]many studs[else]stud[/if] available around the place[/if].*"

[/if]Aw... She’s fully grown up now but hey, that's another pair of hands around the workshop, right?

[if ((breastRows() == 0))][do fx createBreastRow(1)][/if][do fx orgasm()][do stat tou += -(2)][do stat spe += 3][do stat lib += 1][do stat sens += 0.5][do fx addCurse("str", 1, 2)][do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.buildmisc1_menu"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Wood Storage", "goto": "camp_upgrades.materialgatheringstorageupgrade", "if": "(((flag.MATERIALS_STORAGE_UPGRADES == 1) || (flag.MATERIALS_STORAGE_UPGRADES == 2)))"}, {"label": "Stone Storage", "goto": "camp_upgrades.materialgatheringstorageupgrade", "if": "((flag.MATERIALS_STORAGE_UPGRADES == 3))"}, {"label": "1st Warehouse", "goto": "camp_upgrades.warehousegranary", "if": "(((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0) || (flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1)))"}, {"label": "Granary", "goto": "camp_upgrades.warehousegranary", "if": "(((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2) || (flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3)))"}, {"label": "2nd Warehouse", "goto": "camp_upgrades.warehousegranary", "if": "(((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4) || (flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 5)))"}, {"label": "Shrine", "goto": "camp_upgrades.kitsuneshrine", "if": "(((isRace(\"KITSUNE\", 1) || isRace(\"KITSHOO\", 1)) && (((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1) || (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)) || (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 2))))"}, {"label": "Shrine", "goto": "camp_upgrades.kitsuneshrine2", "if": "(((flag.CAMP_UPGRADES_KITSUNE_SHRINE == 3)) && ((perk.StarSphereMastery && item.GLDSTAT)))"}, {"label": "Hot Spring", "goto": "camp_upgrades.hotspring", "if": "(((flag.CAMP_UPGRADES_HOT_SPRINGS == 2) || (flag.CAMP_UPGRADES_HOT_SPRINGS == 3)))"}, {"label": "Sparring Ring", "goto": "camp_upgrades.sparring_ring", "if": "(((flag.CAMP_UPGRADES_SPARING_RING > 0)) && ((flag.CAMP_UPGRADES_SPARING_RING < 5)))"}, {"label": "Sparring Ring", "goto": "camp_upgrades.sparring_ring", "if": "(((flag.CAMP_UPGRADES_SPARING_RING > 0)) && ((flag.CAMP_UPGRADES_SPARING_RING < 4)))"}, {"label": "Sparring Ring", "goto": "camp_upgrades.sparring_ring", "if": "(((flag.CAMP_UPGRADES_SPARING_RING > 0)) && ((flag.CAMP_UPGRADES_SPARING_RING < 3)))"}, {"label": "Sparring Ring", "goto": "camp_upgrades.sparring_ring", "if": "(((flag.CAMP_UPGRADES_SPARING_RING > 0)) && ((flag.CAMP_UPGRADES_SPARING_RING < 2)))"}, {"label": "Arcane Circle", "goto": "camp_upgrades.arcane_circle", "if": "((perk.JobElementalConjurer && (flag.CAMP_UPGRADES_ARCANE_CIRCLE < 8)))"}, {"label": "Elemental E. C.", "goto": "camp_upgrades.arcane_circle_upgrade", "if": "((flag.CAMP_UPGRADES_ARCANE_CIRCLE >= 1))"}, {"label": "Magic Ward", "goto": "camp_upgrades.magic_ward", "if": "(((player.inte >= 50) && (flag.CAMP_UPGRADES_MAGIC_WARD == 1)))"}, {"label": "Dam", "goto": "camp_upgrades.dam", "if": "((flag.CAMP_UPGRADES_DAM < 3))"}, {"label": "Fishery", "goto": "camp_upgrades.fishery", "if": "(((flag.CAMP_UPGRADES_DAM >= 1) && (flag.CAMP_UPGRADES_FISHERY < 2)))"}, {"label": "Back", "goto": "camp.camp_building_sim"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:108"
todo: 0
---


<<<SCENE>>>
---
id: "camp_upgrades.check_materials"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:138"
todo: 0
---
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]

<<<SCENE>>>
---
id: "camp_upgrades.build_with_helpers"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:194"
todo: 10
---
[do fx fatigue(10)][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.materialgatheringstorageupgrade"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_wood_storage_work", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))) && !((flag.MATERIALS_STORAGE_UPGRADES == 1))) && ((flag.MATERIALS_STORAGE_UPGRADES == 2))) && ((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 250)) && (\"StonesResc\" >= 100))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))) && !((flag.MATERIALS_STORAGE_UPGRADES == 1))) && ((flag.MATERIALS_STORAGE_UPGRADES == 2))) && ((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 250)) && (\"StonesResc\" >= 100))))"}, {"label": "Yes", "goto": "camp_upgrades.do_stone_storage_work", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))) && !((flag.MATERIALS_STORAGE_UPGRADES == 1))) && !((flag.MATERIALS_STORAGE_UPGRADES == 2))) && ((flag.MATERIALS_STORAGE_UPGRADES == 3))) && ((((\"NailsResc\" >= 350) && (\"WoodResc\" >= 400)) && (\"StonesResc\" >= 200))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))) && !((flag.MATERIALS_STORAGE_UPGRADES == 1))) && !((flag.MATERIALS_STORAGE_UPGRADES == 2))) && ((flag.MATERIALS_STORAGE_UPGRADES == 3))) && ((((\"NailsResc\" >= 350) && (\"WoodResc\" >= 400)) && (\"StonesResc\" >= 200))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:252"
todo: 1
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 150, true))))][if ((flag.MATERIALS_STORAGE_UPGRADES == 1))]When you opening book from your toolbox on the page describing how to build properly storage for wood you realize amount of nails that will be needed is much more than your toolbox can keep.  Damn if you would like to build this structure you would spend much of the time on walking to the carpenter shop in Tel'Adre to buy missing nails unless... there is some way to be able to store more than 200 nails.  With thoughts that maybe carpenter shopkeeper will help with this issue, you put back book.[do goto @camp][else][if ((flag.MATERIALS_STORAGE_UPGRADES == 2))]Do you start work on building wood storage? (Cost: 250 nails, 250 wood and 100 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 250) && ("WoodResc" >= 250)) && ("StonesResc" >= 100)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.MATERIALS_STORAGE_UPGRADES == 3))]Do you start work on building stone storage? (Cost: 350 nails, 400 wood and 200 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 350) && ("WoodResc" >= 400)) && ("StonesResc" >= 200)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][/if][/if][/if][else]You are too exhausted to work on expanding your materials' storage![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.neednailsbox"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:264"
todo: 0
---
When you opening book from your toolbox on the page describing how to build properly storage for wood you realize amount of nails that will be needed is much more than your toolbox can keep.  Damn if you would like to build this structure you would spend much of the time on walking to the carpenter shop in Tel'Adre to buy missing nails unless... there is some way to be able to store more than 200 nails.  With thoughts that maybe carpenter shopkeeper will help with this issue, you put back book.

<<<SCENE>>>
---
id: "camp_upgrades.start_wood_storage"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_wood_storage_work", "if": "((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 250)) && (\"StonesResc\" >= 100)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 250)) && (\"StonesResc\" >= 100)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:269"
todo: 0
---
Do you start work on building wood storage? (Cost: 250 nails, 250 wood and 100 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 250) && ("WoodResc" >= 250)) && ("StonesResc" >= 100)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_wood_storage_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:280"
todo: 13
---
You pull out "Carpenter's Guide" and flip pages until you come across instructions on how to build storage for woods. You spend few minutes looking at the instructions.[do flag MATERIALS_STORAGE_UPGRADES += 1]

You take the wood, saw it and then cut into planks. You put four long and thick wood posts as base, then you connect them with nails. Next you cut few posts into short fragments and impale at the edges. Inside of prepared frame you put few large wood logs that you fix in place with a few short wood desks and stones. After that last part of building is to put all rest wood planks on prepared base and nail them in place.[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.start_stone_storage"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_stone_storage_work", "if": "((((\"NailsResc\" >= 350) && (\"WoodResc\" >= 400)) && (\"StonesResc\" >= 200)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 350) && (\"WoodResc\" >= 400)) && (\"StonesResc\" >= 200)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:291"
todo: 0
---
Do you start work on building stone storage? (Cost: 350 nails, 400 wood and 200 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 350) && ("WoodResc" >= 400)) && ("StonesResc" >= 200)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_stone_storage_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:302"
todo: 13
---
You pull out "Carpenter's Guide" and flip pages until you come across instructions on how to build storage for stones. You spend few minutes looking at the instructions.[do flag MATERIALS_STORAGE_UPGRADES += 1]

You take the wood, saw it and then cut into planks. Like before you put four long and thick wood posts as base, then you connect them with nails. Next you cut few posts into short fragments and impale at the edges. Inside of prepared frame you put few large wood logs that you fix in place with a few short wood desks and stones. Rest of the stones fill the space inside due to need in future support weight of stones stored above. After that prelast part of building is to put all most of remaining wood planks on prepared base and nail them in place. Final thing to do is use remain wood and nails to make protective barrier around the whole storage.[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

Now you can safely store a larger amount of stones!

<<<SCENE>>>
---
id: "camp_upgrades.warehousegranary"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_warehouse1_work", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 100)) && (\"StonesResc\" >= 40))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 100)) && (\"StonesResc\" >= 40))))"}, {"label": "Yes", "goto": "camp_upgrades.do_warehouse2_work", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && ((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && ((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140))))"}, {"label": "Yes", "goto": "camp_upgrades.do_granary1_work", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125)) && (\"StonesResc\" >= 30))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125)) && (\"StonesResc\" >= 30))))"}, {"label": "Yes", "goto": "camp_upgrades.do_granary2_work", "if": "(((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && ((((\"NailsResc\" >= 300) && (\"WoodResc\" >= 225)) && (\"StonesResc\" >= 105))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && ((((\"NailsResc\" >= 300) && (\"WoodResc\" >= 225)) && (\"StonesResc\" >= 105))))"}, {"label": "Yes", "goto": "camp_upgrades.do_warehouse1_work", "if": "((((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4))) && ((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 150)) && (\"StonesResc\" >= 40))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4))) && ((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 150)) && (\"StonesResc\" >= 40))))"}, {"label": "Yes", "goto": "camp_upgrades.do_warehouse2_work", "if": "(((((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 5))) && ((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 250, true)))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))) && !((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4))) && ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 5))) && ((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:316"
todo: 1
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 250, true))))][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 0))]Do you start work on building warehouse frame and walls? (Cost: 200 nails, 100 wood and 40 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 100)) && ("StonesResc" >= 40)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))]Do you start work on building warehouse roof and floor? (Cost: 400 nails, 300 wood and 140 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 400) && ("WoodResc" >= 300)) && ("StonesResc" >= 140)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 2))]Do you start work on building granary frame and walls? (Cost: 200 nails, 125 wood and 30 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 125)) && ("StonesResc" >= 30)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 3))]Do you start work on building granary roof and floor? (Cost: 300 nails, 225 wood and 105 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 300) && ("WoodResc" >= 225)) && ("StonesResc" >= 105)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 4))]Do you start work on building warehouse frame and walls? (Cost: 250 nails, 150 wood and 40 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 250) && ("WoodResc" >= 150)) && ("StonesResc" >= 40)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 5))]Do you start work on building warehouse roof and floor? (Cost: 400 nails, 300 wood and 140 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 400) && ("WoodResc" >= 300)) && ("StonesResc" >= 140)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][/if][/if][/if][/if][/if][/if][else]You are too exhausted to work on constructing your storage building![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.start1st_warehouse1"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_warehouse1_work", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 100)) && (\"StonesResc\" >= 40)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 100)) && (\"StonesResc\" >= 40)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:331"
todo: 0
---
Do you start work on building warehouse frame and walls? (Cost: 200 nails, 100 wood and 40 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 100)) && ("StonesResc" >= 40)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.print_lazy_writing"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:342"
todo: 0
---
You pull out "Carpenter's Guide" and finds instructions on how to build a [$ 0]. You spend few minutes looking at the instructions.

You pick up a log from a nearby pile and saw it into a rectangular plank, fit to be used for the base of your future [$ 0].  You lay out the foundation, rooting in planks, and leaving open corners for the thick logs that will be the corners of the building.
As you begin to connect their tops to make the floor the real work begins, nailing planks together, fitting everything into place.  After a few hours of hard labor the foundation is complete and you wipe the sweat off your brow, tapping a foot on your work and letting out a breath of air.
For the last bit of work you get the frame of the building itself into place with a lot of elbow grease and brute strength, they don't call you the champion for nothing!
Rapping a knuckle against the walls you're filled with pride of your hard work, though it still needs a roof and actual flooring, but that can wait until tomorrow, you're pretty beat…

<<<SCENE>>>
---
id: "camp_upgrades.do_warehouse1_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:350"
todo: 13
---
[do flag CAMP_UPGRADES_WAREHOUSE_GRANARY += 1]You pull out "Carpenter's Guide" and finds instructions on how to build a [$ "warehouse"]. You spend few minutes looking at the instructions.

You pick up a log from a nearby pile and saw it into a rectangular plank, fit to be used for the base of your future [$ "warehouse"].  You lay out the foundation, rooting in planks, and leaving open corners for the thick logs that will be the corners of the building.
As you begin to connect their tops to make the floor the real work begins, nailing planks together, fitting everything into place.  After a few hours of hard labor the foundation is complete and you wipe the sweat off your brow, tapping a foot on your work and letting out a breath of air.
For the last bit of work you get the frame of the building itself into place with a lot of elbow grease and brute strength, they don't call you the champion for nothing!
Rapping a knuckle against the walls you're filled with pride of your hard work, though it still needs a roof and actual flooring, but that can wait until tomorrow, you're pretty beat…[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.start_warehouse2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_warehouse2_work", "if": "((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 400) && (\"WoodResc\" >= 300)) && (\"StonesResc\" >= 140)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:360"
todo: 0
---
Do you start work on building warehouse roof and floor? (Cost: 400 nails, 300 wood and 140 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 400) && ("WoodResc" >= 300)) && ("StonesResc" >= 140)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.print_lazy_writing2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:371"
todo: 0
---
You pull out "Carpenter's Guide" and finds instructions on how to build a [$ 0]. You spend a few minutes looking at the instructions.As before, you prepare some wood planks. Constructing temporally ladder, you use it to get on top of the construction. Here, one by one, you nail the prepared wood pieces to form a simple roof. After it's finished, you get down and entering inside. Putting wood logs in places, you fill rest of the space with stones to make sure that floor will be able to deal with heavy weight. At last, you use the leftover planks to make a floor. After the work, you go out to look at your brand-new [$ 0].

<<<SCENE>>>
---
id: "camp_upgrades.do_warehouse2_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:376"
todo: 13
---
[do flag CAMP_UPGRADES_WAREHOUSE_GRANARY += 1]You pull out "Carpenter's Guide" and finds instructions on how to build a [$ "warehouse"]. You spend a few minutes looking at the instructions.As before, you prepare some wood planks. Constructing temporally ladder, you use it to get on top of the construction. Here, one by one, you nail the prepared wood pieces to form a simple roof. After it's finished, you get down and entering inside. Putting wood logs in places, you fill rest of the space with stones to make sure that floor will be able to deal with heavy weight. At last, you use the leftover planks to make a floor. After the work, you go out to look at your brand-new [$ "warehouse"].[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

**You've built the [if ((flag.CAMP_UPGRADES_WAREHOUSE_GRANARY == 1))]first[else]second[/if] warehouse and gained 12 inventory slots.**

<<<SCENE>>>
---
id: "camp_upgrades.start_granary1"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_granary1_work", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125)) && (\"StonesResc\" >= 30)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 125)) && (\"StonesResc\" >= 30)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:388"
todo: 0
---
Do you start work on building granary frame and walls? (Cost: 200 nails, 125 wood and 30 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 125)) && ("StonesResc" >= 30)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_granary1_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:399"
todo: 13
---
[do flag CAMP_UPGRADES_WAREHOUSE_GRANARY += 1]You pull out "Carpenter's Guide" and finds instructions on how to build a [$ "granary"]. You spend few minutes looking at the instructions.

You pick up a log from a nearby pile and saw it into a rectangular plank, fit to be used for the base of your future [$ "granary"].  You lay out the foundation, rooting in planks, and leaving open corners for the thick logs that will be the corners of the building.
As you begin to connect their tops to make the floor the real work begins, nailing planks together, fitting everything into place.  After a few hours of hard labor the foundation is complete and you wipe the sweat off your brow, tapping a foot on your work and letting out a breath of air.
For the last bit of work you get the frame of the building itself into place with a lot of elbow grease and brute strength, they don't call you the champion for nothing!
Rapping a knuckle against the walls you're filled with pride of your hard work, though it still needs a roof and actual flooring, but that can wait until tomorrow, you're pretty beat…[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.start_granary2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_granary2_work", "if": "((((\"NailsResc\" >= 300) && (\"WoodResc\" >= 225)) && (\"StonesResc\" >= 105)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 300) && (\"WoodResc\" >= 225)) && (\"StonesResc\" >= 105)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:409"
todo: 0
---
Do you start work on building granary roof and floor? (Cost: 300 nails, 225 wood and 105 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 300) && ("WoodResc" >= 225)) && ("StonesResc" >= 105)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_granary2_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:420"
todo: 13
---
[do flag CAMP_UPGRADES_WAREHOUSE_GRANARY += 1]You pull out "Carpenter's Guide" and finds instructions on how to build a [$ "granary"]. You spend a few minutes looking at the instructions.As before, you prepare some wood planks. Constructing temporally ladder, you use it to get on top of the construction. Here, one by one, you nail the prepared wood pieces to form a simple roof. After it's finished, you get down and entering inside. Putting wood logs in places, you fill rest of the space with stones to make sure that floor will be able to deal with heavy weight. At last, you use the leftover planks to make a floor. After the work, you go out to look at your brand-new [$ "granary"].[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

**You've built a granary and gained 9 inventory slots for consumable items.**

<<<SCENE>>>
---
id: "camp_upgrades.start2nd_warehouse1"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_warehouse1_work", "if": "((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 150)) && (\"StonesResc\" >= 40)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 250) && (\"WoodResc\" >= 150)) && (\"StonesResc\" >= 40)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:432"
todo: 0
---
Do you start work on building warehouse frame and walls? (Cost: 250 nails, 150 wood and 40 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 250) && ("WoodResc" >= 150)) && ("StonesResc" >= 40)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.kitsuneshrine"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_structure", "if": "(((!((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1))) && (((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 300))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 500)) && (\"StonesResc\" >= 100))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((!((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1))) && (((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 300))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)))) && ((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 500)) && (\"StonesResc\" >= 100))))"}, {"label": "Yes", "goto": "camp_upgrades.do_build_altar", "if": "((((!((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1))) && !(((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 300))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)))) && (((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 2)))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 200))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((!((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1))) && !(((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 300))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)))) && (((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 2)))) && (((\"NailsResc\" >= 100) && (\"WoodResc\" >= 200))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:444"
todo: 2
---
[if ((flag.CAMP_UPGRADES_KITSUNE_SHRINE < 1))]Unsatisfied with having to go up to the Deepwoods to offer your prayers, you decide to build a shrine next to your camp. You look for a spot and mark it, planning to come back later with the materials.[do flag CAMP_UPGRADES_KITSUNE_SHRINE = 1][do goto @camp][else][if (((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 300))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 1)))]Do you start work on building the structure? (Cost: 500 wood, 200 nails, 100 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 500)) && ("StonesResc" >= 100)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 200))) && (flag.CAMP_UPGRADES_KITSUNE_SHRINE == 2)))]Do you start work on building the structure? (Cost: 200 wood and 100 nails)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 100) && ("WoodResc" >= 200)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You are too exhausted to work on constructing shrine![do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.find_spot_for_shrine"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:455"
todo: 0
---
Unsatisfied with having to go up to the Deepwoods to offer your prayers, you decide to build a shrine next to your camp. You look for a spot and mark it, planning to come back later with the materials.[do flag CAMP_UPGRADES_KITSUNE_SHRINE = 1]

<<<SCENE>>>
---
id: "camp_upgrades.build_structure"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_structure", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 500)) && (\"StonesResc\" >= 100)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"NailsResc\" >= 200) && (\"WoodResc\" >= 500)) && (\"StonesResc\" >= 100)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:461"
todo: 0
---
Do you start work on building the structure? (Cost: 500 wood, 200 nails, 100 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("NailsResc" >= 200) && ("WoodResc" >= 500)) && ("StonesResc" >= 100)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_structure"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:472"
todo: 13
---
You proceed to build the structure of the shrine. You lose track of time as you work at building Taoth a proper place of prayer. [do flag CAMP_UPGRADES_KITSUNE_SHRINE += 1]

Several hours later the building is finally ready, although you are completely exhausted.[do fx fatigue(10)][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_altar"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_altar", "if": "(((\"NailsResc\" >= 100) && (\"WoodResc\" >= 200)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 100) && (\"WoodResc\" >= 200)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:483"
todo: 0
---
Do you start work on building the structure? (Cost: 200 wood and 100 nails)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 100) && ("WoodResc" >= 200)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_altar"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:494"
todo: 12
---
You build an altar for your shrine. [do flag CAMP_UPGRADES_KITSUNE_SHRINE += 1][do fx fatigue(10)][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.kitsuneshrine2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:503"
todo: 0
---
You place the statue on the altar, already feeling Taoth's powers coalescing around the shrine like a thick fog.[do fx consumeItem("GLDSTAT")][do flag CAMP_UPGRADES_KITSUNE_SHRINE += 1]

<<<SCENE>>>
---
id: "camp_upgrades.hotspring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_dig_a_pool_work", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 100, true)))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS == 2))) && ((\"StonesResc\" >= 500)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 100, true)))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS == 2))) && ((\"StonesResc\" >= 500)))"}, {"label": "Yes", "goto": "camp_upgrades.do_add_a_wooden_walls_work", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 100, true)))) && !((flag.CAMP_UPGRADES_HOT_SPRINGS == 2))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS == 3))) && ((\"WoodResc\" >= 500)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 100, true)))) && !((flag.CAMP_UPGRADES_HOT_SPRINGS == 2))) && ((flag.CAMP_UPGRADES_HOT_SPRINGS == 3))) && ((\"WoodResc\" >= 500)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:512"
todo: 1
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 100, true))))][if ((flag.CAMP_UPGRADES_HOT_SPRINGS == 2))]Do you start work on digging the pool? (Cost: 500 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("StonesResc" >= 500))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_HOT_SPRINGS == 3))]Do you start work on addine wooden walls? (Cost: 500 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 500))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][/if][/if][else]You are too exhausted to work on hot spring![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.dig_apool"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_dig_a_pool_work", "if": "((\"StonesResc\" >= 500))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"StonesResc\" >= 500))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:523"
todo: 0
---
Do you start work on digging the pool? (Cost: 500 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("StonesResc" >= 500))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_dig_a_pool_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:534"
todo: 11
---
You proceed to dig a proper pool and line it and the border with rocks.[do flag CAMP_UPGRADES_HOT_SPRINGS += 1]

A few hour later the bathing area is steamy and ready for use.[do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

The bathing area is steamy and ready for use.

<<<SCENE>>>
---
id: "camp_upgrades.add_a_wooden_walls"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_add_a_wooden_walls_work", "if": "((\"WoodResc\" >= 500))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"WoodResc\" >= 500))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:545"
todo: 0
---
Do you start work on addine wooden walls? (Cost: 500 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 500))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_add_a_wooden_walls_work"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:556"
todo: 11
---
You start building some cover, so you can actually enjoy bathing without having to worry about potential voyeurs.[do flag CAMP_UPGRADES_HOT_SPRINGS += 1][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.sparring_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_small_ring", "if": "((((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true))))) && ((\"WoodResc\" >= 50)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true))))) && ((\"WoodResc\" >= 50)))"}, {"label": "Yes", "goto": "camp_upgrades.do_build_large_ring", "if": "(((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && ((\"WoodResc\" >= 150)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && ((\"WoodResc\" >= 150)))"}, {"label": "Yes", "goto": "camp_upgrades.do_build_massive_ring", "if": "((((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 3) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 450, true)))))) && ((\"WoodResc\" >= 450)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 3) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 450, true)))))) && ((\"WoodResc\" >= 450)))"}, {"label": "Yes", "goto": "camp_upgrades.do_build_ring_wood_floor", "if": "(((((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 3) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 450, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 4) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 1350, true)))))) && ((\"WoodResc\" >= 1200)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((!(((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 50, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 150, true)))))) && !(((flag.CAMP_UPGRADES_SPARING_RING == 3) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 450, true)))))) && (((flag.CAMP_UPGRADES_SPARING_RING == 4) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 1350, true)))))) && ((\"WoodResc\" >= 1200)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:565"
todo: 4
---
[if (((flag.CAMP_UPGRADES_SPARING_RING == 1) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 50, true)))))]Do you start work on making sparring ring? (Cost: 50 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 50))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((flag.CAMP_UPGRADES_SPARING_RING == 2) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 150, true)))))]Do you start work on expanding sparring ring? (Cost: 150 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 150))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((flag.CAMP_UPGRADES_SPARING_RING == 3) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 450, true)))))]Do you start work on expanding your sparring ring again? (Cost: 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 450))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((flag.CAMP_UPGRADES_SPARING_RING == 4) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 1350, true)))))]Do you start work on adding wood floor to your sparring ring? (Cost: 1200 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 1200))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You are too exhausted to work on sparring ring![do goto @camp][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_small_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_small_ring", "if": "((\"WoodResc\" >= 50))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"WoodResc\" >= 50))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:577"
todo: 0
---
Do you start work on making sparring ring? (Cost: 50 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 50))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_small_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:588"
todo: 11
---
You consider the many people who reside in the camp and realise you could spar with them if you had a ring for it. You proceed to get a rope and some wooden sticks, then build a small provisory ring for your daily sparring matches.[do flag CAMP_UPGRADES_SPARING_RING += 1]

You even moved to its border that training dummy you've found in camp upon your arrival.[do fx createStatusEffect("TrainingNPCsTimersReduction", 6, 0, 0, 0)][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_large_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_large_ring", "if": "((\"WoodResc\" >= 150))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"WoodResc\" >= 150))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:598"
todo: 0
---
Do you start work on expanding sparring ring? (Cost: 150 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 150))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_large_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:609"
todo: 11
---
Looking at your sparing ring seems a bit small for your and your camp members use, so you decide to make it larger. Getting more ropes than last time and many wooden sticks, you start to work on making sparing place bigger and better prepared to handle larger groups of fighters using it at once. And not forgetting about make the training dummy better and more durable.[do flag CAMP_UPGRADES_SPARING_RING += 1]

You work without rest on this project but by the end the ring is expanded to large size![do fx addStatusValue("TrainingNPCsTimersReduction", 1, -(1))][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_massive_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_massive_ring", "if": "((\"WoodResc\" >= 450))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"WoodResc\" >= 450))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:619"
todo: 0
---
Do you start work on expanding your sparring ring again? (Cost: 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 450))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_massive_ring"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:630"
todo: 11
---
That large sparing ring looks for some reason... too small for your settlement needs. Letting out a barely heard sigh you proceed to go fetch many wooden stick and lots of ropes. Now it will be no longer called merely large ring. With even more durable looking training dummies and small stand on one of the sides it will serve it purpose on much grander scale.[do flag CAMP_UPGRADES_SPARING_RING += 1]

You work without rest on this project but by the end the ring is expanded to massive size![do fx addStatusValue("TrainingNPCsTimersReduction", 1, -(1))][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_ring_wood_floor"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_ring_wood_floor", "if": "((\"WoodResc\" >= 1200))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"WoodResc\" >= 1200))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:640"
todo: 0
---
Do you start work on adding wood floor to your sparring ring? (Cost: 1200 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("WoodResc" >= 1200))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_ring_wood_floor"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:651"
todo: 11
---
Your massive sparing ring looks pretty fine but you feel it still lacking... floor, that is. Without proper wood floor it only allow fight comfortably only when weeather is good. Letting out a barely heard sigh you proceed to go fetch many wooden planks. While you work on cover whole area with wood you also turn attention to lonely dummy. Maybe it would be mroe use if there will be more of them.[do flag CAMP_UPGRADES_SPARING_RING += 1]

You work without rest on this project but by the end the ring get it floor made of wood planks and on one side around previosly lone dummy stands four more similar looking dummies.[do fx addStatusValue("TrainingNPCsTimersReduction", 1, -(1))][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.arcane_circle"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_arcane_circle__newTier", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE < 1))) && ((((\"StonesResc\" >= (1 * 4)) && (player.hp >= (75 * 1))) && (player.mana >= (100 * 1)))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && ((flag.CAMP_UPGRADES_ARCANE_CIRCLE < 1))) && ((((\"StonesResc\" >= (1 * 4)) && (player.hp >= (75 * 1))) && (player.mana >= (100 * 1)))))"}, {"label": "Yes", "goto": "camp_upgrades.do_build_arcane_circle__newTier", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && !((flag.CAMP_UPGRADES_ARCANE_CIRCLE < 1))) && ((statusv(\"ArcaneCircle\", 1) > (flag.CAMP_UPGRADES_ARCANE_CIRCLE - 1)))) && ((((\"StonesResc\" >= ((flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1) * 4)) && (player.hp >= (75 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1)))) && (player.mana >= (100 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1))))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && !((flag.CAMP_UPGRADES_ARCANE_CIRCLE < 1))) && ((statusv(\"ArcaneCircle\", 1) > (flag.CAMP_UPGRADES_ARCANE_CIRCLE - 1)))) && ((((\"StonesResc\" >= ((flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1) * 4)) && (player.hp >= (75 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1)))) && (player.mana >= (100 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1))))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:662"
todo: 3
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - 50)))][if ((flag.CAMP_UPGRADES_ARCANE_CIRCLE < 1))]Do you start work on making the [$ todo("NUMBER_WORDS_POSITIONAL(newTier)")] arcane circle? (Cost: [$ (1 * 4)] stones, [$ (75 * 1)] HP and [$ (100 * 1)] mana.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("StonesResc" >= (1 * 4)) && (player.hp >= (75 * 1))) && (player.mana >= (100 * 1))))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((statusv("ArcaneCircle", 1) > (flag.CAMP_UPGRADES_ARCANE_CIRCLE - 1)))]Do you start work on making the [$ todo("NUMBER_WORDS_POSITIONAL(newTier)")] arcane circle? (Cost: [$ ((flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1) * 4)] stones, [$ (75 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1))] HP and [$ (100 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1))] mana.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("StonesResc" >= ((flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1) * 4)) && (player.hp >= (75 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1)))) && (player.mana >= (100 * (flag.CAMP_UPGRADES_ARCANE_CIRCLE + 1)))))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You lack the proper knowledge and skill to work on the new ritual circle yet![do goto @camp][/if][/if][else]You are too exhausted to work on the new ritual circle yet![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_arcane_circle"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_build_arcane_circle__newTier", "if": "((((\"StonesResc\" >= (0 * 4)) && (player.hp >= (75 * 0))) && (player.mana >= (100 * 0))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"StonesResc\" >= (0 * 4)) && (player.hp >= (75 * 0))) && (player.mana >= (100 * 0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:679"
todo: 1
---
Do you start work on making the [$ todo("NUMBER_WORDS_POSITIONAL(newTier)")] arcane circle? (Cost: [$ (0 * 4)] stones, [$ (75 * 0)] HP and [$ (100 * 0)] mana.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("StonesResc" >= (0 * 4)) && (player.hp >= (75 * 0))) && (player.mana >= (100 * 0))))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_arcane_circle"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:693"
todo: 3
---
[if ((0 == 1))][do fx createStatusEffect("ArcaneCircle", 0, 0, 0, 0)]You get to building your arcane circle. You set a stone at each of the four cardinal points and draw a perfect circle with the blood. That done, you inscribe the runes meant to facilitate the chosen entity passage to Mareth, punctuating each scribing with a word of power. After several hours of hard work, your arcane circle is finally done, ready to be used to summon various entities to Mareth.[else]You decide to upgrade your circle in order to contain a stronger being should the binding ritual fail. You draw the [$ todo("NUMBER_WORDS_POSITIONAL(newTier)")] larger circle, inscribing additional protections and wards. As you finish, you look them over, checking for any imperfections in the writing. Satisfied. you nod at the result.

**You can now perform the rituals to release more of your minions powers!**[/if][do flag CAMP_UPGRADES_ARCANE_CIRCLE = 0][do fx fatigue(10)][do fx HPChange((-(75) * 0), true)]

<<<SCENE>>>
---
id: "camp_upgrades.arcane_circle_upgrade"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_upgrade_elemental_energy_conduit", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && ((!(status.ElementalEnergyConduits) || (statusv(\"ElementalEnergyConduits\", 3) < 10)))) && !((((!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)) + 1) > flag.CAMP_UPGRADES_ARCANE_CIRCLE))) && ((((\"StonesResc\" >= (3 + (!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)))) && item.ELSHARD) && (player.mana >= (150 + ((!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)) * 50))))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 50))) && ((!(status.ElementalEnergyConduits) || (statusv(\"ElementalEnergyConduits\", 3) < 10)))) && !((((!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)) + 1) > flag.CAMP_UPGRADES_ARCANE_CIRCLE))) && ((((\"StonesResc\" >= (3 + (!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)))) && item.ELSHARD) && (player.mana >= (150 + ((!(status.ElementalEnergyConduits) ? 0 : (statusv(\"ElementalEnergyConduits\", 3) / 2)) * 50))))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:711"
todo: 3
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - 50)))][if ((!(status.ElementalEnergyConduits) || (statusv("ElementalEnergyConduits", 3) < 10)))][if ((((!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)) + 1) > flag.CAMP_UPGRADES_ARCANE_CIRCLE))]You lack the [$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] ritual circle![do goto @camp][else]Do you start [if ((status.ElementalEnergyConduits && ((statusv("ElementalEnergyConduits", 3) % 2) > 0)))]expanding your [else]making the [/if][$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] elemental energy conduit? (Cost: [$ (3 + (!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)))] stones, [$ (3 + (!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)))] Elemental Shards and [$ (150 + ((!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)) * 50))] mana.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("StonesResc" >= (3 + (!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)))) && item.ELSHARD) && (player.mana >= (150 + ((!(status.ElementalEnergyConduits) ? 0 : (statusv("ElementalEnergyConduits", 3) / 2)) * 50)))))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][/if][else]You can't add a new elemental energy conduit! (Due to having all arcane circles having them or reaching the last possible conduit.)[do goto @camp][/if][else]You are too exhausted to work on ritual circle elemental energy conduits![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_or_upgrade_elemental_energy_conduit"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.do_upgrade_elemental_energy_conduit", "if": "((((\"StonesResc\" >= (3 + 0)) && item.ELSHARD) && (player.mana >= (150 + (0 * 50)))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((\"StonesResc\" >= (3 + 0)) && item.ELSHARD) && (player.mana >= (150 + (0 * 50)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:733"
todo: 1
---
Do you start [if (0)]expanding your [else]making the [/if][$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] elemental energy conduit? (Cost: [$ (3 + 0)] stones, [$ (3 + 0)] Elemental Shards and [$ (150 + (0 * 50))] mana.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (((("StonesResc" >= (3 + 0)) && item.ELSHARD) && (player.mana >= (150 + (0 * 50)))))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.do_build_elemental_energy_conduit"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:746"
todo: 4
---
[if ((0 == 0))]You decide to upgrade your first arcane circle in order to better utilise elemental shards. You reach to the shards, enfusing them with your mana and changing them from the inside. You liquify the crystals, pouring them into a stone bowl. You then engrave an intricate series of runes onto three flat stones, carefully pouring the liquid crystal into the engravings, making them shine with power. All three stones are then placed in a triangular formation inside your circle, runes lining up to form veins of magic, conduits pulsing with elemental energy. Each stone is now an elemental node! You can feel that the power is now directly stored in the arcane circle, ready to use.[do fx createStatusEffect("ElementalEnergyConduits", 0, (900 + (0 * 300)), 1, 0)]

**You can now convert elemental shards into pure elemental energy.**[else]You decide to engrave conduict in second circle. You draw complicated engraving on prepared stones using liquidified elemental shards. Then you place all [$ todo("NUMBER_WORDS_NORMAL(stoneShardCost)")] prepared nodes in the [$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] circle, forming a basic elemental conduit in it.[do fx addStatusValue("ElementalEnergyConduits", 2, (900 + (0 * 300)))][do fx addStatusValue("ElementalEnergyConduits", 3, 1)]

**Your arcane circles can store now more elemental energy! (+[$ (900 + (0 * 300))])**[/if][do fx fatigue(10)][do fx destroyItems("ELSHARD", (3 + 0))]

<<<SCENE>>>
---
id: "camp_upgrades.do_upgrade_elemental_energy_conduit"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:768"
todo: 7
---
[if ((0 == 0))]You decide that you need more elemental energy on hand, and for that, you need to expand your first energy conduit. You reach to the shards, enfusing them with your mana and changing them from the inside. You liquify the crystals, pouring them into a stone bowl. You then engrave an intricate series of runes onto [$ todo("NUMBER_WORDS_NORMAL(stoneShardCost)")] flat stones, carefully pouring the liquid crystal into the engravings, making them shine with power. All [$ todo("NUMBER_WORDS_NORMAL(stoneShardCost)")] stones are then placed around one of your pre-existing nodes, runes lining up to form veins of magic, conduits pulsing with elemental energy. One of your basic nodes has been enhanced, and can now store more power.[else]You decide to expand your [$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] energy conduit in order to store more elemental energy in circle until it will be needed. You draw a complicated engraving on prepared stones using liquidified elemental shards. Then you place all [$ todo("NUMBER_WORDS_NORMAL(stoneShardCost)")] prepared nodes in the [$ todo("NUMBER_WORDS_POSITIONAL(currentTier + 1)")] circle, upgrading one of your elemental conduits.[/if][do fx addStatusValue("ElementalEnergyConduits", 2, (900 + (0 * 300)))][do fx addStatusValue("ElementalEnergyConduits", 3, 1)]

**Your arcane circles can store now more elemental energy! (+[$ (900 + (0 * 300))])**[do fx fatigue(10)][do fx destroyItems("ELSHARD", (3 + 0))]

<<<SCENE>>>
---
id: "camp_upgrades.magic_ward"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.set_up_magic_ward2", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 200)) && (flag.CAMP_UPGRADES_MAGIC_WARD == 1))) && ((\"StonesResc\" >= 30)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - 200)) && (flag.CAMP_UPGRADES_MAGIC_WARD == 1))) && ((\"StonesResc\" >= 30)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:788"
todo: 1
---
[if (((player.fatigue <= (todo("player.maxOverFatigue()") - 200)) && (flag.CAMP_UPGRADES_MAGIC_WARD == 1)))]You’re confident that with the warding tome as reference, you could build a ward to help keep your camp safe from lesser threats, possibly even demons.  Shall you construct the ward? (Cost: 30 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("StonesResc" >= 30))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You are too exhausted to work on magic ward![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.set_up_magic_ward"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.set_up_magic_ward2", "if": "((\"StonesResc\" >= 30))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((\"StonesResc\" >= 30))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:797"
todo: 0
---
You’re confident that with the warding tome as reference, you could build a ward to help keep your camp safe from lesser threats, possibly even demons.  Shall you construct the ward? (Cost: 30 stones.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if (("StonesResc" >= 30))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.set_up_magic_ward2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:808"
todo: 1
---
You flip through the tome, and begin to sketch copies of the required glyphs in the dirt.  Yes, this is definitely possible.  You have something [if ((statusv("TelAdre", 1) >= 1))]Tel’Adre doesn’t;[else]most mages wouldn’t;[/if] the portal.  The ambient energy radiating from it could power the ward, as long as you get the web of magic working properly.  It takes hours, a great deal of stress and a lot of channeling to get the stones to their positions, carved into shape and infused with the requisite runes.  [do flag CAMP_UPGRADES_MAGIC_WARD += 1][if ((time.hours >= 12))]By the time you’re done, it's already dark.[else]By the time you’re done, the sun is beginning to droop in the sky.[/if]  But with these warding stones up and running, nothing should chance upon your camp unless it has business there.[do fx removeKeyItem("Warding Tome")][do fx fatigue(10)]

<<<SCENE>>>
---
id: "camp_upgrades.dam"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_minor_wood_dam2", "if": "((((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true))))) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true))))) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300))))"}, {"label": "Yes", "goto": "camp_upgrades.build_up_wood_dam2", "if": "(((!(((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))))) && (((flag.CAMP_UPGRADES_DAM == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 400, true)))))) && (((\"NailsResc\" >= 250) && (\"WoodResc\" >= 375))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((!(((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))))) && (((flag.CAMP_UPGRADES_DAM == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 400, true)))))) && (((\"NailsResc\" >= 250) && (\"WoodResc\" >= 375))))"}, {"label": "Yes", "goto": "camp_upgrades.build_up_major_wood_dam2", "if": "((((!(((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))))) && !(((flag.CAMP_UPGRADES_DAM == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 400, true)))))) && (((flag.CAMP_UPGRADES_DAM == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 600, true)))))) && (((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((!(((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))))) && !(((flag.CAMP_UPGRADES_DAM == 1) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 400, true)))))) && (((flag.CAMP_UPGRADES_DAM == 2) && (player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 600, true)))))) && (((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:826"
todo: 3
---
[if (((flag.CAMP_UPGRADES_DAM < 1) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 200, true)))))]Do you start work on building small wood dam? (Cost: 200 nails, 300 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 200) && ("WoodResc" >= 300)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((flag.CAMP_UPGRADES_DAM == 1) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 400, true)))))]Do you start work on upgrading your small wood dam? (Cost: 250 nails, 375 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 250) && ("WoodResc" >= 375)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if (((flag.CAMP_UPGRADES_DAM == 2) && (player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 600, true)))))]Do you start work on upgrading your wood dam? (Cost: 300 nails, 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 300) && ("WoodResc" >= 450)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You are too exhausted to work on dam![do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_minor_wood_dam"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_minor_wood_dam2", "if": "(((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:838"
todo: 0
---
Do you start work on building small wood dam? (Cost: 200 nails, 300 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 200) && ("WoodResc" >= 300)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_minor_wood_dam2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:849"
todo: 12
---
You get down to work building the dam plank by plank. At first, it proves to be a challenge, given the running water. But you eventually manage to build the structure in full your dam allowing to increase the stream size.[do flag CAMP_UPGRADES_DAM = 1][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_wood_dam"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_wood_dam2", "if": "(((\"NailsResc\" >= 250) && (\"WoodResc\" >= 375)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 250) && (\"WoodResc\" >= 375)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:858"
todo: 0
---
Do you start work on upgrading your small wood dam? (Cost: 250 nails, 375 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 250) && ("WoodResc" >= 375)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_wood_dam2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:872"
todo: 12
---
You get down to work expanding the dam plank by plank starting from sides. At first, it goes slowly, but you eventualy speed up, to slow down again near end of the work. New taller and wider dam starts to accumulative water to form something between stream and miniature narrow shaped lake.[do flag CAMP_UPGRADES_DAM = 2][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_major_wood_dam"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_major_wood_dam2", "if": "(((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:881"
todo: 0
---
Do you start work on upgrading your wood dam? (Cost: 300 nails, 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 300) && ("WoodResc" >= 450)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_major_wood_dam2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:894"
todo: 12
---
You get down to work on expanding the dam for the second time like the last time putting planks on the sides first. It progress slowly until you put last ones on the top of dam. Tired but satisfied with your work you look how previous widened stream due to higher water accumulation turn into proper miniature yet very narrow mini lake.[do flag CAMP_UPGRADES_DAM = 3][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.fishery"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_fishery1_yes", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))) && ((flag.CAMP_UPGRADES_FISHERY < 1))) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))) && ((flag.CAMP_UPGRADES_FISHERY < 1))) && (((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300))))"}, {"label": "Yes", "goto": "camp_upgrades.build_up_fishery2_yes", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))) && !((flag.CAMP_UPGRADES_FISHERY < 1))) && ((flag.CAMP_UPGRADES_FISHERY == 1))) && ((flag.CAMP_UPGRADES_DAM >= 2))) && (((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450))))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "((((((player.fatigue <= (todo(\"player.maxOverFatigue()\") - fn(\"camp_upgrades.usedFatigue\", 200, true)))) && !((flag.CAMP_UPGRADES_FISHERY < 1))) && ((flag.CAMP_UPGRADES_FISHERY == 1))) && ((flag.CAMP_UPGRADES_DAM >= 2))) && (((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:904"
todo: 1
---
[if ((player.fatigue <= (todo("player.maxOverFatigue()") - fn("camp_upgrades.usedFatigue", 200, true))))][if ((flag.CAMP_UPGRADES_FISHERY < 1))]Do you start work on building fishery? (Cost: 200 nails, 300 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 200) && ("WoodResc" >= 300)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else][if ((flag.CAMP_UPGRADES_FISHERY == 1))][if ((flag.CAMP_UPGRADES_DAM >= 2))]Do you start work on building fishery? (Cost: 300 nails, 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 300) && ("WoodResc" >= 450)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if][else]You need to expand your dam more before you can expand your fishery![do goto @camp][/if][/if][/if][else]You are too exhausted to work on fishery![do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_fishery1"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_fishery1_yes", "if": "(((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 200) && (\"WoodResc\" >= 300)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:925"
todo: 0
---
Do you start work on building fishery? (Cost: 200 nails, 300 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 200) && ("WoodResc" >= 300)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_fishery1_yes"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:936"
todo: 12
---
You spend some time building your fishery. At the end of it, you look at the result with pride. Time to have someone on fishing duty.[do flag CAMP_UPGRADES_FISHERY = 1][do flag FISHES_STORED_AT_FISHERY = 0][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_fishery2"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "camp_upgrades.build_up_fishery2_yes", "if": "(((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450)))"}, {"label": "No", "goto": "camp_upgrades.no_thanks", "if": "(((\"NailsResc\" >= 300) && (\"WoodResc\" >= 450)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:946"
todo: 0
---
Do you start work on building fishery? (Cost: 300 nails, 450 wood.)
Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]
Wood: [$ "WoodResc"]/[$ fn("camp_upgrades.checkMaterialsCapWood")]
Stone: [$ "StonesResc"]/[$ fn("camp_upgrades.checkMaterialsCapStones")]
[if ((("NailsResc" >= 300) && ("WoodResc" >= 450)))][else]

**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**[do goto @camp][/if]

<<<SCENE>>>
---
id: "camp_upgrades.build_up_fishery2_yes"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:957"
todo: 12
---
You spend some time building your fishery. At the end of it, you look at the result with pride. Now you can have two people on fishing duty.[do flag CAMP_UPGRADES_FISHERY = 2][do fx fatigue(round((0 * (1 / perkv('MummyLord', 1)))))][if ((todo("helpers.count") > 0))]

[$ todo("helpers.names")] [if ((todo("helpers.count") == 1))]assists[else]assist[/if] you, helping to speed up the process and make it less fatiguing.[/if][if ((todo("helpers.count") >= 2))]

Thanks to your assistants, the construction takes only [$ todo("formatTime(timeWithMore)")]![do goto @camp][else][if ((todo("helpers.count") == 1))]

Thanks to your assistant, the construction takes only [$ todo("formatTime(timeWithOne)")].[do goto @camp][else]

It's a daunting task but you eventually manage to finish it in [$ todo("formatTime(timeWithout)")].[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "camp_upgrades.error_not_enough"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:966"
todo: 0
---
**You do not have sufficient resources. You may buy more nails, wood, stones from the carpentry shop in Tel'Adre or find other sources of these materials. It's also possible you lack some of more exotic things.**

<<<SCENE>>>
---
id: "camp_upgrades.no_thanks"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:970"
todo: 0
---
Deciding not to work on building a new structure right now, you return to the center of your camp.

<<<SCENE>>>
---
id: "camp_upgrades.do_build_arcane_circle__newTier"
npc: "camp_upgrades"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/CampUpgrades.as:693"
todo: 3
---
[if (("newTier" == 1))][do fx createStatusEffect("ArcaneCircle", 0, 0, 0, 0)]You get to building your arcane circle. You set a stone at each of the four cardinal points and draw a perfect circle with the blood. That done, you inscribe the runes meant to facilitate the chosen entity passage to Mareth, punctuating each scribing with a word of power. After several hours of hard work, your arcane circle is finally done, ready to be used to summon various entities to Mareth.[else]You decide to upgrade your circle in order to contain a stronger being should the binding ritual fail. You draw the [$ todo("NUMBER_WORDS_POSITIONAL(newTier)")] larger circle, inscribing additional protections and wards. As you finish, you look them over, checking for any imperfections in the writing. Satisfied. you nod at the result.

**You can now perform the rituals to release more of your minions powers!**[/if][do flag CAMP_UPGRADES_ARCANE_CIRCLE = "newTier"][do fx fatigue(10)][do fx HPChange((-(75) * "newTier"), true)]

<<<SCENE>>>
---
id: "garden.access_garden"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Put Herb In", "goto": "garden.put_in_herb_into_herb_bag0"}, {"label": "Put Herb Out", "goto": "garden.put_out_herb_from_herb_bag0"}, {"label": "Seed", "goto": "garden.seed"}, {"label": "Harvest", "goto": "garden.harvest"}, {"label": "Back", "goto": "camp.camp_actions"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:644"
todo: 51
---
You move over to your gardening fields. You can plant and grow herbs here.

**Herbs Bag**
Healing herb: [$ todo("IngrediantBagSlot01")]/[$ todo("IngrediantBagSlot01Cap")]
Moon grass: [$ todo("IngrediantBagSlot02")]/[$ todo("IngrediantBagSlot02Cap")]
Snakebane flower: [$ todo("IngrediantBagSlot03")]/[$ todo("IngrediantBagSlot03Cap")]
Ironweed: [$ todo("IngrediantBagSlot04")]/[$ todo("IngrediantBagSlot04Cap")]
Blade fern: [$ todo("IngrediantBagSlot05")]/[$ todo("IngrediantBagSlot05Cap")]
Alraune nectar: [$ todo("IngrediantBagSlot06")]/[$ todo("IngrediantBagSlot06Cap")]
[if ((todo("IngrediantBagSlot07Cap") > 0))]Ginseng: [$ todo("IngrediantBagSlot07")]/[$ todo("IngrediantBagSlot07Cap")]
[/if]
**Fields**
-01-: [if ((todo("GardenSlot01") != ""))][$ todo("GardenSlot01")] (Time until harvest: [$ todo("GardenSlot01Time")] hours)[else]empty[/if]
-02-: [if ((todo("GardenSlot02") != ""))][$ todo("GardenSlot02")] (Time until harvest: [$ todo("GardenSlot02Time")] hours)[else]empty[/if][if ((player.farmingLevel >= 5))]
-03-: [if ((todo("GardenSlot03") != ""))][$ todo("GardenSlot03")] (Time until harvest: [$ todo("GardenSlot03Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 10))]
-04-: [if ((todo("GardenSlot04") != ""))][$ todo("GardenSlot04")] (Time until harvest: [$ todo("GardenSlot04Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 15))]
-05-: [if ((todo("GardenSlot05") != ""))][$ todo("GardenSlot05")] (Time until harvest: [$ todo("GardenSlot05Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 20))]
-06-: [if ((todo("GardenSlot06") != ""))][$ todo("GardenSlot06")] (Time until harvest: [$ todo("GardenSlot06Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 25))]
-07-: [if ((todo("GardenSlot07") != ""))][$ todo("GardenSlot07")] (Time until harvest: [$ todo("GardenSlot07Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 30))]
-08-: [if ((todo("GardenSlot08") != ""))][$ todo("GardenSlot08")] (Time until harvest: [$ todo("GardenSlot08Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 35))]
-09-: [if ((todo("GardenSlot09") != ""))][$ todo("GardenSlot09")] (Time until harvest: [$ todo("GardenSlot09Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 40))]
-10-: [if ((todo("GardenSlot10") != ""))][$ todo("GardenSlot10")] (Time until harvest: [$ todo("GardenSlot10Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 45))]
-11-: [if ((todo("GardenSlot11") != ""))][$ todo("GardenSlot11")] (Time until harvest: [$ todo("GardenSlot11Time")] hours)[else]empty[/if][/if][if ((player.farmingLevel >= 50))]
-12-: [if ((todo("GardenSlot12") != ""))][$ todo("GardenSlot12")] (Time until harvest: [$ todo("GardenSlot12Time")] hours)[else]empty[/if][/if]

<<<SCENE>>>
---
id: "garden.put_in_herb_into_herb_bag0"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Healing herb", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.HEALHERB) && !((todo(\"IngrediantBagSlot01\") >= todo(\"IngrediantBagSlot01Cap\"))))"}, {"label": "Moon grass", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.MOONGRASS) && !((todo(\"IngrediantBagSlot02\") >= todo(\"IngrediantBagSlot02Cap\"))))"}, {"label": "Snakebane", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.SNAKEBANE) && !((todo(\"IngrediantBagSlot03\") >= todo(\"IngrediantBagSlot03Cap\"))))"}, {"label": "Ironweed", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.IRONWEED) && !((todo(\"IngrediantBagSlot04\") >= todo(\"IngrediantBagSlot04Cap\"))))"}, {"label": "Blade fern", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.BLADEFERN) && !((todo(\"IngrediantBagSlot05\") >= todo(\"IngrediantBagSlot05Cap\"))))"}, {"label": "Alraune nectar", "goto": "garden.put_in_herb_into_herb_bag", "if": "((item.RAUNENECT) && !((todo(\"IngrediantBagSlot06\") >= todo(\"IngrediantBagSlot06Cap\"))))"}, {"label": "Ginseng", "goto": "garden.put_in_herb_into_herb_bag", "if": "(((item.GINSENG && (todo(\"IngrediantBagSlot07Cap\") > 0))) && !((todo(\"IngrediantBagSlot07\") >= todo(\"IngrediantBagSlot07Cap\"))))"}, {"label": "Back", "goto": "garden.access_garden"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:679"
todo: 15
---


<<<SCENE>>>
---
id: "garden.put_in_herb_into_herb_bag"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.put_in_herb_into_herb_bag0"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:711"
todo: 14
---
In order to have some free space in your backpack you put one of the herbs into your bag.

[do fx destroyItems(0, 1)]

<<<SCENE>>>
---
id: "garden.put_out_herb_from_herb_bag0"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Healing herb", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot01\") > 0))"}, {"label": "Moon grass", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot02\") > 0))"}, {"label": "Snakebane", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot03\") > 0))"}, {"label": "Ironweed", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot04\") > 0))"}, {"label": "Blade fern", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot05\") > 0))"}, {"label": "Alraune nectar", "goto": "garden.put_out_herb_from_herb_bag", "if": "((todo(\"IngrediantBagSlot06\") > 0))"}, {"label": "Ginseng", "goto": "garden.put_out_herb_from_herb_bag", "if": "(((todo(\"IngrediantBagSlot07Cap\") > 0)) && ((todo(\"IngrediantBagSlot07\") > 0)))"}, {"label": "Back", "goto": "garden.access_garden"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:725"
todo: 8
---


<<<SCENE>>>
---
id: "garden.put_out_herb_from_herb_bag"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.put_out_herb_from_herb_bag0"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:745"
todo: 14
---
In order to have some free space in your bag you put one of the herbs into your backpack.

[do fx takeItem("ItemID")]

<<<SCENE>>>
---
id: "garden.seed"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Healing herb", "goto": "garden.seed1", "if": "(!((todo(\"IngrediantBagSlot01\") == 0)))"}, {"label": "Moon grass", "goto": "garden.seed1", "if": "(!((todo(\"IngrediantBagSlot02\") == 0)))"}, {"label": "Snakebane", "goto": "garden.seed1", "if": "(!((todo(\"IngrediantBagSlot03\") == 0)))"}, {"label": "Ironweed", "goto": "garden.seed1", "if": "(!((todo(\"IngrediantBagSlot04\") == 0)))"}, {"label": "Blade fern", "goto": "garden.seed1", "if": "(!((todo(\"IngrediantBagSlot05\") == 0)))"}, {"label": "Ginseng", "goto": "garden.seed1", "if": "(((todo(\"IngrediantBagSlot07Cap\") > 0)) && !((todo(\"IngrediantBagSlot07\") == 0)))"}, {"label": "Back", "goto": "garden.access_garden"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:773"
todo: 7
---
What kind of herb would you like to grow?

<<<SCENE>>>
---
id: "garden.seed1"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "-01-", "goto": "garden.seed2__Item_1", "if": "(!((todo(\"GardenSlot01\") != \"\")))"}, {"label": "-02-", "goto": "garden.seed2__Item_2", "if": "(!((todo(\"GardenSlot02\") != \"\")))"}, {"label": "-03-", "goto": "garden.seed2__Item_3", "if": "(((player.farmingLevel >= 5)) && !((todo(\"GardenSlot03\") != \"\")))"}, {"label": "-04-", "goto": "garden.seed2__Item_4", "if": "(((player.farmingLevel >= 10)) && !((todo(\"GardenSlot04\") != \"\")))"}, {"label": "-05-", "goto": "garden.seed2__Item_5", "if": "(((player.farmingLevel >= 15)) && !((todo(\"GardenSlot05\") != \"\")))"}, {"label": "-06-", "goto": "garden.seed2__Item_6", "if": "(((player.farmingLevel >= 20)) && !((todo(\"GardenSlot06\") != \"\")))"}, {"label": "-07-", "goto": "garden.seed2__Item_7", "if": "(((player.farmingLevel >= 25)) && !((todo(\"GardenSlot07\") != \"\")))"}, {"label": "-08-", "goto": "garden.seed2__Item_8", "if": "(((player.farmingLevel >= 30)) && !((todo(\"GardenSlot08\") != \"\")))"}, {"label": "-09-", "goto": "garden.seed2__Item_9", "if": "(((player.farmingLevel >= 35)) && !((todo(\"GardenSlot09\") != \"\")))"}, {"label": "-10-", "goto": "garden.seed2__Item_10", "if": "(((player.farmingLevel >= 40)) && !((todo(\"GardenSlot10\") != \"\")))"}, {"label": "-11-", "goto": "garden.seed2__Item_11", "if": "(((player.farmingLevel >= 45)) && !((todo(\"GardenSlot11\") != \"\")))"}, {"label": "-12-", "goto": "garden.seed2__Item_12", "if": "(((player.farmingLevel >= 50)) && !((todo(\"GardenSlot12\") != \"\")))"}, {"label": "Back", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:794"
todo: 12
---
Which plot would you like to use?

<<<SCENE>>>
---
id: "garden.seed2"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed3"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:851"
todo: 24
---
[if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else][if ((0 == 7))][else][if ((0 == 8))][else][if ((0 == 9))][else][if ((0 == 10))][else][if ((0 == 11))][else][if ((0 == 12))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][do goto garden.seed4]

<<<SCENE>>>
---
id: "garden.seed4"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.seed"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:914"
todo: 7
---
You begin carefully planting the[if ((0 == 1))]healing herb[/if][if ((0 == 2))]moon grass[/if][if ((0 == 3))]snakebane[/if][if ((0 == 4))]ironweed[/if][if ((0 == 5))]bladefern[/if][if ((0 == 6))]ginseng[/if]into the fertile soil. It should grow back into several or more plants within a few days. Sometime you ponder if you shouldve just became a farmer back home you definitively have a knack for this.[do fx farmXP(((20 + player.level) * todo("player.FarmingMulti()")))]

<<<SCENE>>>
---
id: "garden.harvest"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "-01-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot01\") != \"\"))"}, {"label": "-02-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot02\") != \"\"))"}, {"label": "-03-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot03\") != \"\"))"}, {"label": "-04-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot04\") != \"\"))"}, {"label": "-05-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot05\") != \"\"))"}, {"label": "-06-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot06\") != \"\"))"}, {"label": "-07-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot07\") != \"\"))"}, {"label": "-08-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot08\") != \"\"))"}, {"label": "-09-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot09\") != \"\"))"}, {"label": "-10-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot10\") != \"\"))"}, {"label": "-11-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot11\") != \"\"))"}, {"label": "-12-", "goto": "garden.harvest2", "if": "((todo(\"GardenSlot12\") != \"\"))"}, {"label": "Back", "goto": "garden.access_garden"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:948"
todo: 36
---
You take a tour of your garden and survey your crops for readied harvests.[if (((((((((((((todo("GardenSlot01") == "") && (todo("GardenSlot02") == "")) && (todo("GardenSlot03") == "")) && (todo("GardenSlot04") == "")) && (todo("GardenSlot05") == "")) && (todo("GardenSlot06") == "")) && (todo("GardenSlot07") == "")) && (todo("GardenSlot08") == "")) && (todo("GardenSlot09") == "")) && (todo("GardenSlot10") == "")) && (todo("GardenSlot11") == "")) && (todo("GardenSlot12") == "")))]

 There is no crops left to harvest you will need to plan new seeds.[/if]

<<<SCENE>>>
---
id: "garden.harvest2"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.harvest"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1004"
todo: 37
---
[if ((0 == 0))]**You can't store all seeds in bag. Harvest this plot when you have enough space for storing this herb.**[else][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else][if ((0 == 7))][else][if ((0 == 8))][else][if ((0 == 9))][else][if ((0 == 10))][else][if ((0 == 11))][else][if ((0 == 12))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][if ((0 > 0))]You've collected all of the ingredients.[do fx farmXP(((20 + player.level) * todo("player.FarmingMulti()")))][/if]

<<<SCENE>>>
---
id: "garden.herbalism_menu"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Poultice", "goto": "garden.herbalism_craft_item", "if": "(!((todo(\"IngrediantBagSlot01\") == 0)))"}, {"label": "Energy drink", "goto": "garden.herbalism_craft_item"}, {"label": "Cure", "goto": "garden.herbalism_craft_item"}, {"label": "Painkiller", "goto": "garden.herbalism_craft_item"}, {"label": "Stimulant", "goto": "garden.herbalism_craft_item"}, {"label": "Perfume", "goto": "garden.herbalism_craft_item"}, {"label": "Back", "goto": "camp.camp_actions"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1102"
todo: 46
---
You move to Rathazul’s side alchemy equipment. Using these tools you can process raw natural materials into poultices and medicines.

What would you like to craft?

**<u>Available potions:</u>**
[if ((todo("PotionsBagSlot01Cap") > 0))]Slot 1 - [if ((todo("PotionsBagSlot01Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot01Potion")] [$ todo("PotionsBagSlot01")] / [$ todo("PotionsBagSlot01Cap")][/if]
[/if][if ((todo("PotionsBagSlot02Cap") > 0))]Slot 2 - [if ((todo("PotionsBagSlot02Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot02Potion")] [$ todo("PotionsBagSlot02")] / [$ todo("PotionsBagSlot02Cap")][/if]
[/if][if ((todo("PotionsBagSlot03Cap") > 0))]Slot 3 - [if ((todo("PotionsBagSlot03Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot03Potion")] [$ todo("PotionsBagSlot03")] / [$ todo("PotionsBagSlot03Cap")][/if]
[/if][if ((todo("PotionsBagSlot04Cap") > 0))]Slot 4 - [if ((todo("PotionsBagSlot04Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot04Potion")] [$ todo("PotionsBagSlot04")] / [$ todo("PotionsBagSlot04Cap")][/if]
[/if][if ((todo("PotionsBagSlot05Cap") > 0))]Slot 5 - [if ((todo("PotionsBagSlot05Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot05Potion")] [$ todo("PotionsBagSlot05")] / [$ todo("PotionsBagSlot05Cap")][/if]
[/if][if ((todo("PotionsBagSlot06Cap") > 0))]Slot 6 - [if ((todo("PotionsBagSlot06Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot06Potion")] [$ todo("PotionsBagSlot06")] / [$ todo("PotionsBagSlot06Cap")][/if]
[/if]

<<<SCENE>>>
---
id: "garden.herbalism_craft_item"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Craft (x1)", "goto": "garden.herbalism_craft_item2"}, {"label": "Craft (x5)", "goto": "garden.herbalism_craft_item3"}, {"label": "Cancel", "goto": "garden.herbalism_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1143"
todo: 0
---
Refine [$ 0] into a [$ 0]?

<<<SCENE>>>
---
id: "garden.herbalism_craft_item2"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "-01-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot01\") + 1) > todo(\"PotionsBagSlot01Cap\"))) && !(((todo(\"PotionsBagSlot01Potion\") != 0) && (todo(\"PotionsBagSlot01Potion\") != \"\")))))"}, {"label": "-02-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot02\") + 1) > todo(\"PotionsBagSlot02Cap\"))) && !(((todo(\"PotionsBagSlot02Potion\") != 0) && (todo(\"PotionsBagSlot02Potion\") != \"\")))))"}, {"label": "-03-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot03\") + 1) > todo(\"PotionsBagSlot03Cap\"))) && !(((todo(\"PotionsBagSlot03Potion\") != 0) && (todo(\"PotionsBagSlot03Potion\") != \"\")))))"}, {"label": "-04-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot04\") + 1) > todo(\"PotionsBagSlot04Cap\"))) && !(((todo(\"PotionsBagSlot04Potion\") != 0) && (todo(\"PotionsBagSlot04Potion\") != \"\")))))"}, {"label": "-05-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot05\") + 1) > todo(\"PotionsBagSlot05Cap\"))) && !(((todo(\"PotionsBagSlot05Potion\") != 0) && (todo(\"PotionsBagSlot05Potion\") != \"\")))))"}, {"label": "-06-", "goto": "garden.herbalism_craft_item2a", "if": "((!(((todo(\"PotionsBagSlot06\") + 1) > todo(\"PotionsBagSlot06Cap\"))) && !(((todo(\"PotionsBagSlot06Potion\") != 0) && (todo(\"PotionsBagSlot06Potion\") != \"\")))))"}, {"label": "Back", "goto": "garden.herbalism_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1151"
todo: 24
---
In which slot you want to store crafted potion?

<<<SCENE>>>
---
id: "garden.herbalism_craft_item2a"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.herbalism_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1175"
todo: 25
---
[if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if]You spend the better part of the next hour refining the [$ "alraune nectar"] into a [$ 0] adding it to your potion bag.[if (perk.NaturalHerbalism)]Your natural knowledge of herbalism allowed you to craft two additionnal [$ 0].[/if][do fx herbXP(((20 + player.level) * todo("player.HerbalismMulti()")))][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "garden.herbalism_craft_item3"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "-01-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot01\") + 5) > todo(\"PotionsBagSlot01Cap\"))) && !(((todo(\"PotionsBagSlot01Potion\") != 0) && (todo(\"PotionsBagSlot01Potion\") != \"\")))))"}, {"label": "-02-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot02\") + 5) > todo(\"PotionsBagSlot02Cap\"))) && !(((todo(\"PotionsBagSlot02Potion\") != 0) && (todo(\"PotionsBagSlot02Potion\") != \"\")))))"}, {"label": "-03-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot03\") + 5) > todo(\"PotionsBagSlot03Cap\"))) && !(((todo(\"PotionsBagSlot03Potion\") != 0) && (todo(\"PotionsBagSlot03Potion\") != \"\")))))"}, {"label": "-04-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot04\") + 5) > todo(\"PotionsBagSlot04Cap\"))) && !(((todo(\"PotionsBagSlot04Potion\") != 0) && (todo(\"PotionsBagSlot04Potion\") != \"\")))))"}, {"label": "-05-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot05\") + 5) > todo(\"PotionsBagSlot05Cap\"))) && !(((todo(\"PotionsBagSlot05Potion\") != 0) && (todo(\"PotionsBagSlot05Potion\") != \"\")))))"}, {"label": "-06-", "goto": "garden.herbalism_craft_item3a", "if": "((todo(\"IngrediantBagSlot06\") >= 5)) && ((!(((todo(\"PotionsBagSlot06\") + 5) > todo(\"PotionsBagSlot06Cap\"))) && !(((todo(\"PotionsBagSlot06Potion\") != 0) && (todo(\"PotionsBagSlot06Potion\") != \"\")))))"}, {"label": "Back", "goto": "garden.herbalism_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1218"
todo: 30
---
In which slot you want to store crafted potion?[if ((0 == "healing herb"))][else][if ((0 == "moon grass"))][else][if ((0 == "snakebane flower"))][else][if ((0 == "ironweed"))][else][if ((0 == "blade ferns"))][else][if ((0 == "alraune nectar"))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][if ((todo("IngrediantBagSlot06") >= 5))][else]

**You not have enough ingrediants to make this potions!!!**[/if]

<<<SCENE>>>
---
id: "garden.herbalism_craft_item3a"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.herbalism_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1271"
todo: 25
---
[if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if]You spend the better part of the next hour refining the [$ "alraune nectar"] into multiple [$ 0] adding them to your bag.[if (perk.NaturalHerbalism)]Your natural knowledge of herbalism allowed you to craft thrice as many [$ 0].[/if][do fx herbXP((((20 + player.level) * 5) * todo("player.HerbalismMulti()")))][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "garden.herbalism_craft_item4"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "garden.herbalism_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1314"
todo: 18
---
[if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "garden.just_for_test_builds_adjusting_bags_capacity_cuz_i_not_wanna_waste_save_update_for_that"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "camp.camp_actions"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1372"
todo: 16
---
[if ((((todo("IngrediantBagSlot01Cap") == 3) || (todo("PotionsBagSlot01Cap") == 3)) && (player.gems >= 150)))][if (((todo("IngrediantBagSlot01Cap") == 3) && (player.gems >= 150)))]Ingredients Bag Expansion COMPLETED!!!

[do stat gems -= 150][/if][if (((todo("PotionsBagSlot01Cap") == 3) && (player.gems >= 150)))]Potions Bag Expansion COMPLETED!!![do stat gems -= 150][/if][/if]

<<<SCENE>>>
---
id: "garden.potion_menu"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "\"\" + PotionsBagSlot01Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot01\") > 0))"}, {"label": "\"\" + PotionsBagSlot02Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot02\") > 0))"}, {"label": "\"\" + PotionsBagSlot03Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot03\") > 0))"}, {"label": "\"\" + PotionsBagSlot04Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot04\") > 0))"}, {"label": "\"\" + PotionsBagSlot05Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot05\") > 0))"}, {"label": "\"\" + PotionsBagSlot06Potion + \"\"", "goto": "garden.potion_menu_use", "if": "((todo(\"PotionsBagSlot06\") > 0))"}, {"label": "Back", "goto": "@ext:SceneLib.combat.combatMenu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1399"
todo: 37
---
**<u>Available potions:</u>**
[if ((todo("PotionsBagSlot01Cap") > 0))]Slot 1 - [if ((todo("PotionsBagSlot01Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot01Potion")] [$ todo("PotionsBagSlot01")] / [$ todo("PotionsBagSlot01Cap")][/if]
[/if][if ((todo("PotionsBagSlot02Cap") > 0))]Slot 2 - [if ((todo("PotionsBagSlot02Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot02Potion")] [$ todo("PotionsBagSlot02")] / [$ todo("PotionsBagSlot02Cap")][/if]
[/if][if ((todo("PotionsBagSlot03Cap") > 0))]Slot 3 - [if ((todo("PotionsBagSlot03Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot03Potion")] [$ todo("PotionsBagSlot03")] / [$ todo("PotionsBagSlot03Cap")][/if]
[/if][if ((todo("PotionsBagSlot04Cap") > 0))]Slot 4 - [if ((todo("PotionsBagSlot04Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot04Potion")] [$ todo("PotionsBagSlot04")] / [$ todo("PotionsBagSlot04Cap")][/if]
[/if][if ((todo("PotionsBagSlot05Cap") > 0))]Slot 5 - [if ((todo("PotionsBagSlot05Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot05Potion")] [$ todo("PotionsBagSlot05")] / [$ todo("PotionsBagSlot05Cap")][/if]
[/if][if ((todo("PotionsBagSlot06Cap") > 0))]Slot 6 - [if ((todo("PotionsBagSlot06Potion") == ""))]EMPTY[else][$ todo("PotionsBagSlot06Potion")] [$ todo("PotionsBagSlot06")] / [$ todo("PotionsBagSlot06Cap")][/if]
[/if]

Potion Effects:
Poultice - Apply a healing salve to your wounds in order to recover health
Energy drink - Use an energy drink to recover your ressources
Cure - Negate status ailments
Painkiller - Greatly reduce damage taken
Stimulant - Increase physical attack power
Perfume - Empower teases throught scent components

Which item will you use?

<<<SCENE>>>
---
id: "garden.potion_menu_use"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:1429"
todo: 18
---
[if ((0 == 1))][else][if ((0 == 2))][else][if ((0 == 3))][else][if ((0 == 4))][else][if ((0 == 5))][else][if ((0 == 6))][else]**This text should not appear. Please let Ormael/Aimozg know.**[/if][/if][/if][/if][/if][/if][if ((0 == "Poultrice"))][do goto @ext:SceneLib.combat.Poultice][else][if ((0 == "Energy drink"))][do goto @ext:SceneLib.combat.EnergyDrink][else][if ((0 == "Cure"))][do goto @ext:SceneLib.combat.Cure][else][if ((0 == "Painkiller"))][do goto @ext:SceneLib.combat.Painkiller][else][if ((0 == "Stimulant"))][do goto @ext:SceneLib.combat.Stimulant][else][if ((0 == "Perfume"))][do goto @ext:SceneLib.combat.Perfume][else]**This text should not appear. Please let Ormael/Aimozg know.**[/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "garden.seed2__Item_1"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_2"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_3"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_4"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_5"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_6"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_7"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_8"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_9"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_10"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_11"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed2__Item_12"
npc: "garden"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "garden.seed3__Item_plot"}, {"label": "No", "goto": "garden.seed"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:845"
todo: 0
---
Planting a new herb will consume one of your herb items, proceed anyway?

<<<SCENE>>>
---
id: "garden.seed3__Item_plot"
npc: "garden"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/Garden.as:851"
todo: 24
---
[if (("plot" == 1))][else][if (("plot" == 2))][else][if (("plot" == 3))][else][if (("plot" == 4))][else][if (("plot" == 5))][else][if (("plot" == 6))][else][if (("plot" == 7))][else][if (("plot" == 8))][else][if (("plot" == 9))][else][if (("plot" == 10))][else][if (("plot" == 11))][else][if (("plot" == 12))][else]**This text should not appear. Please let Ormael/Aimozg know.**[do goto @camp][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][do goto garden.seed4]

<<<SCENE>>>
---
id: "unique_camp_scenes.manageyourgarden"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Play", "goto": "unique_camp_scenes.playwithyourplantdaughters", "if": "((flag.ALRAUNE_GROWING > 14))"}, {"label": "Water", "goto": "unique_camp_scenes.wateryourgarden", "if": "((flag.ALRAUNE_DAILY_WATERING < 1))"}, {"label": "Back", "goto": "inventory.stash"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:21"
todo: 0
---
Your daughters are busy bickering. Who is the most beautiful flower of them all? You don't think they'll ever agree.

<<<SCENE>>>
---
id: "unique_camp_scenes.wateryourgarden"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:31"
todo: 0
---
You water your sprouts, then spend some time tending their garden. Weeding, pruning and fertilizing, you do it all. Nothing will harm your private garden

[do flag ALRAUNE_DAILY_WATERING = 1][if ((flag.ALRAUNE_GROWING < 22))][do flag ALRAUNE_GROWING += 1][/if]

<<<SCENE>>>
---
id: "unique_camp_scenes.playwithyourplantdaughters"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:40"
todo: 0
---
You decide to set some time aside to play with your sprouts. You tell them as much, and with a flourish, you pull water toys you bought in Tel'Adre out of your pack. The happiness on their little faces warms your heart.

"*Wow, really mom? You are the best!*"

Your daughters all cheer up as they pick up the toys and rush to the rivers to fill them up. Soon you’re all splashing each other. The experience is refreshing and soothing. You never thought you would appreciate having children this much. Perhaps parenting comes included in the whole "being a child of a fertility goddess" deal, you ponder, before being splashed in the face by one of your daughters, breaking you out of your reverie, and dragging you back into the game.

<<<SCENE>>>
---
id: "unique_camp_scenes.plays_rathazul_and_soulgem_scene"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:49"
todo: 0
---
As you pass by Rathazul considers you, then asks "*May I ask what you’re planning to do with that soul gem of yours?*" as you look at the elder in surprise, he shakes his head at you.  * " Yes, [name], I know what that dangerous crystal is*"

When you mention you want to create a golem, Rathazul seems to lose himself in thought, as if trying to remember something.

"*Years ago, when I was younger, I knew a woman who specialised in such constructs. She was obsessed with creating the perfect servant. However when the demons came, hungry for power, she embraced them instead of fleeing and became one of those aberrations. Her laboratory is likely still located in the same area as before - hidden somewhere in the place now called the blighted ridges. If you go there, be careful. Losing her humanity likely didn't do any good to her already fragile sanity. None can say  what you will find.*"

You thank Rathazul for telling you this as this might just be the information you need.[do flag DEN_OF_DESIRE_QUEST = 1]

<<<SCENE>>>
---
id: "unique_camp_scenes.dropping_to_zero_satiety_as_gargoyle"
npc: "unique_camp_scenes"
image: "goblin-win-male-goblinboners"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:62"
todo: 0
---
[if (perk.GargoylePure)]Unable to sustain your movement any longer, you slow to a stop. Despite your best efforts, you shut down. You open your eyes, looking up at the sky to judge the time. You've been asleep for eight hours. At least now, you've absorbed enough energy to regain movement.

[do goto @camp][else]Your reserves are running low. Your body begins to shake. you are unable to control yourself. you need sex NOW!

[if (hasVagina())]You rush into the mountain starved for energy and seduce the first minotaur you can find putting your drooling pussy on display. The minotaur, used to having to fight for a hole to fuck, does not complain and lies down for you to take him in.  Your eyes zero in as a dollop of pre escapes his ribbed horse-like member, locating the source of the scent.

[if ((vaginalCapacity() < monster_cockArea(0)))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  Oblivious to the apparent size difference, your body pushes downwards, your knees giving out, forcing his flared head against your [vag] roughly.  The need to be speared on the beast's meat is overwhelming urged on by the constantly leaking pre-cum currently pumping into your love-canal.  With strength born of unnatural lust, you grip his flanks and drive yourself downwards, feeling yourself stretch painfully as you take in his length.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() < (monster_cockArea(0) * 1.5))))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  You push downwards eagerly, happily noting that you should be able to accommodate his length and girth.  The overly wide head slips inside, easily lubricated with his copious fluids, musky pre-spunk lubricating your passage with its intoxicating sensation.  With deliberate slowness, you sink down along his shaft, shuddering once, twice, then three times as you pass each of the thick fleshy rings along his length.  Eventually, you bottom on him.  [/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.5)))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  With a lusty giggle you slip his head inside your [vag], allowing him to drool his musky pre-seed deep inside your wide love-canal.  Sinking down slowly, you easily encompass all of his equine-like member, enjoying the feeling of his three thick cock-ridges as they slip through your lips.  Eventually you take all of him, wishing he was just a bit bigger...[/if]

At last you feel the minotaur's meaty hands grab you by the [hips], forcefully grinding up and down his length like a cheap sex-toy.  [if ((vaginalCapacity() < monster_cockArea(0)))]Every ridge of his [monster cockshort] presses tightly against your walls, smearing more of his wondrous pre-seed into your body with every stroke.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && ((vaginalCapacity() * 1.5) < monster_cockArea(0))))]Every stroke of his [monster cockshort] deposits a bit more of his wondrous preseed into your body, spreading a relaxing warmth throughout your groin.  [/if][if (((vaginalCapacity() * 1.5) >= monster_cockArea(0)))]Every stroke of his [monster cockshort] slides easily into your [vag], allowing him to slowly build up a puddle of his wondrous druggy pre-seed into your aching womb.  [/if]The minotaur picks up the pace, heartbeat thudding through his rigid meat, making it convulse and vibrate as he slams you down on it over and over again.  You feel his balls twitching against your ass as his cock visibly thickens, bulging out at the base and slowly fattening inside you until it feels fit to burst.  With a throaty roar he cums at last, fountaining seed directly into your womb.  Your eyes roll back as it fills you, swooning as you feel the liquid pleasure seeping into you.  Your [vag] clamps down, trapping his seed inside, his orgasm dragging on as his balls begin to shrink.  The copious fluid fills your womb, distending your belly painfully.  The minotaur gives one last powerful spurt, the force pushing you off his [monster cockshort], just as you both reach total sexual satisfaction.

He passes out with a contented sigh, balls shrunk down to the size of baseballs and his cock still dribbling cum.  You pull yourself to your feet unsteadily, drunk with pleasure as you stagger away, clamping your [vag] down unconsciously to hold in his wonderful seed.[if ((vaginalCapacity() < monster_cockArea(0)))]

Mixed with the sheer sexual pleasure, you feel a diffuse pain and numbness coming from your much-abused [vag], but decide with a smile that it was well worth it as his cum numbs away the last of the pain.[/if][do fx orgasm()][do stat spe += -(0.5)][do stat inte += -(0.5)][do stat sens += 1.5][do stat cor += 1][else]You rush into the forest, starved for energy and forcefully grab the first goblin you can find. You pin her down, wiping your rock hard cock against her face. The goblin, getting the idea that you're pretty much ready to kill to get laid, decides against resisting.

You begin to fondle your cock as you walk towards the unsuspecting goblin girl, taking in the sight of her perfectly round cheeks as they jiggle against her hurried movements, her soft thighs clenched against the eager hand between them.  Bending down, you quickly grab the goblin's ample hips, causing the girl to squeak in surprise as she turns around to catch the sight of your erect length.

"*W-woah!  Hey stud, whaddya think you're doing back there?*" she yelps, more surprised than scared at your sudden appearance.  Instead of answering, you decide to grab your cock and slap it against the bare flesh of her ass, whilst your victim anxiously awaits your next move.  You take your time massaging the goblin's slutty ass with your bare hands before sliding your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] in between her soft cheeks.  Your horny victim appears impatient, attempting to grind against you as she spreads her moist lips open, enthusiastic that she's found someone willing to mate with her.  You slap her ass firmly as you quicken your thrusting - seconds before finally plunging your dick inside of the panting whore, pushing her forwards violently as you enter her tight snatch.

You roughly pound against the goblin girl, maintaining a firm grip on her hips while she squeals with delight.  The sound of your groin slapping against her echoes throughout the area, followed by your grunting and the goblin's moans of ecstasy.  Your victim struggles to lift herself up by her arms, only to collapse back down from the feeling of you invading her insides.

Eventually you begin to feel yourself coming to a climax, your movements getting faster and faster as you build up to your release.  The goblin below you has already lost herself to the pleasure of your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))], her eyes rolled upwards and her tongue drooling out of her mouth while her slutty face rubs against the ground you're currently pounding her on.  With a final thrust, your hips lurch forward as you paint her insides with your thick spunk, relishing in the feeling of your ejaculate filling her up to the brim and plugging her entrance.  You slowly release yourself from her tight body, finishing off by covering her curved back and pert rump with the rest of your seed.

You pick yourself back up, jerking yourself slowly as cum dribbles from your [$ desc('cock', cockThatFits(monster_vaginalCapacity()))] onto the collapsed body of the goblin.  It'll be awhile before she comes back to consciousness, but you're certain she'll have a better appreciation for sex when she does.[/if][do fx refillGargoyleHunger(30)][do goto @camp][/if]

<<<SCENE>>>
---
id: "unique_camp_scenes.badend_manticore_ouroboros"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:119"
todo: 0
---
You eye your penis, then your tail pussy, then back at your penis. The smell of precum dripping from your maleness...You shouldn't...Should you?

 Without thinking any further you curl your tail between your legs and plug it to your own twitching cock. The pleasure is instantaneous as you instinctively sting yourself, [cock] twitching as you unleash a deluge of cum into your tail. Your [legs] spasm, making you fall to the ground hard. You try to pull yourself off, but your arms aren't responding, your eyes rolling back as the pleasure overwhelms your mind. Your thoughts fade away, replaced by the need. The endless thirst and satiation, cumming and feeding. You let out a worldess moan, your own fluids fueling you with the endless supply of stamina needed to never stop cumming.

 Even if you tried to stop now, you wouldn't be able to. Your will is nonexistent, your own body betraying you. Your tail instinctively tries to milk your dick to a last drop that will never come. Unable to form coherent thoughts anymore, you become a creature of pure basest instinct. Months and years will pass before ultimately you die of old age... Not that you know, or care, having long lost the ability to process rational thought.[do fx gameOver()]

<<<SCENE>>>
---
id: "unique_camp_scenes.hellhound_capture"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Get Me Out", "goto": "unique_camp_scenes.hellhound_capture_get_out"}, {"label": "Fuck Everyone", "goto": "unique_camp_scenes.hellhound_capture_fuck_everyone"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:127"
todo: 0
---
You wake up, your [hands] and [feet] bound by metal chains. You glance around warily as you shake yourself from the unconscious stupor; it seems like you're trapped in a holding pen. You notice a succubus several feet away from you, blocked off by a large glass observation window. She's jotting down notes on a piece of parchment before slowly approaching you like you're stir awake.[pg]She stands right next to the window, glowering at you intently, "*So, you're the so-called 'champion' who ruined our factory?*" She scoffs, "*You don't look like much of a threat. I suppose those workers were simply slacking off.*" She shakes her head softly, "*You may call me Minuvi*"[pg]She gives a small laugh, pressing her fingertips to her full lips before speaking, "*Since you've caused so much trouble, I think perhaps we should have you... let's say pay for it in a very special way.*"[pg]You glare at her questioningly as she chuckles once more, "*Don't be silly, fucking the experiments is so beneath me. Not to mention dirty... I suppose some of my less-than-stellar colleagues aren't against such a concept.*"[pg]She sashays to your right as you keep your eyes on her. She stops at a cell containing a pair of hellhounds. They sit up eagerly, their red eyes bulging in excitement.[pg]"*See those two in the cell next to you? They should have been on duty, right beside the front desk. Had they not been slacking, they would've been at your throat the moment you walked in. You are a threat and could've taken down many workers here.*"
[pg]She shifts her scornful gaze back to the hounds as she snaps at them, "*Good guard dogs are meant to guard, not to fuck during their shifts.*"[pg]The hellhounds whine at her anger, and she puts a serene smile on her face...but the anger in her eyes remains, pointed squarely at you.[pg]Minuvi's tone causes the hellhounds to whimper and shake in fear. She masks her face behind a serene smile. You are nearly attacked from the unfiltered scorn in her eyes as she fixates her glower upon you.[pg]"*Thankfully, you lack a proper sense of subtlety. I mean, the portal you came through is the first place we'd look. Staying there after all this time? Is that bravery to you? Determination? Oh, little dog... That's just idiocy.*”[pg]Your captor rests upon her chair, her demonic tail slowly whipping around as she picks up her note-filled parchments. "*With a little planning, capturing you was only a matter of time... Even the most vigilant of guard dogs must rest, after all.*" She gives another chuckle as she lifts a finger to her lips, you can tell she's enjoying herself. "*I know that you were a human once, quite rare to see those around here, though. Yet, of all the wonders in this land, you've decided to become a dog.*"[pg]She stands again, striding back to the cell holding the hellhounds. The eager hounds nearly leap up in excitement to meet her. They're just as happy to see her as if she had never scolded them. She gives them a small smile as she pets the tip of their noses.[pg]She turns her gaze back to you, "*How fortunate for me, right? My pets here could use a fresh bitch.*"[pg]The two hellhounds follow her gaze toward you. One barks ravenously as the other slams his paws against the fence keeping you separated. The demoness presses a button, causing your chains to loosen slightly. You remain tense as a gnawing dread grows within your stomach.[pg]You notice the hellhounds are already fully erect, knots throbbing in anticipation.[pg]You instinctively try to pull away, but the chains keep you tightly bound to the area. Your legs are shaking as you keep trying to pull away. Your tail stands up on end. You know exactly what will happen if you fail to escape.[pg]“*Come on, little bitch! Wag your tail some more! You should be happy to be part of this historical moment!*"[pg]The succubus leans back, shifting her bikini bottom enough to reveal her moist cunt. "*Your new mates are raring to go. They've been so long without a playtoy, can't you see how eager they are? I mean, all the better for my little... experiment, right?*"[pg]She begins to finger herself, pressing a button on her desk. The bars slowly begin to part, the grinding of metal exciting the hellhounds even more. They jump at the bars, cocks almost touching the ground as they land. Eyes wide, you look back at the Succubus as she watches her pets try to slip under the bars. You only have a few more seconds before they pounce on you![pg]"*I’ve made some adjustments to these two. You know, just some lust enhancements, and some... well, you don’t need to know everything they're capable of.*” The Succubus giggles again, lifting her finger to her full lips while the smaller of the two hellhounds slip under the fence. You turn, facing it, baring your teeth, but you know you can't fend them off for long. [if (player.vaginas.length > 0) “*Oh, bear their litters well, bitch. I’ll need them healthy!*”|][pg]The first hound ignores any signs of your approval as he pushes you to your stomach, mounting you from behind as he forces its twin cocks into your ass. The telltale burning sensation of its precum covers your anal walls as it pistons in and out. It merely takes seconds for the other to join in, grabbing your face as he forces his twin lengths straight into your throat.[pg]You struggle, getting one hellhound in the muzzle with a paw, but he forces your limbs back, slamming you hard into the other. Your struggles only last for a few seconds, however. The burning sensation spreads through your body, and you cough, trying to clear the burning pre from your throat. As the precum spreads, your muscles seize up, not following your commands. The cock in your throat slams to the base, the musk of the hellhound heady in your nose. You choke, head swimming with the scent of the flaming pre, and you feel the one in your ass expand, locking the hellhound in place as it rapes you. Despite your initial unwillingness, you instinctively begin rocking about, deepthroating the hound in front of you as you repeatedly jam your ass back into the other. You feel the second cock behind you run along the crack of your ass, looking for another hole. [if (player.vaginas.length >0) It’s only a matter of time before it finds your [vagina]!|][pg]The Succubus would have long since left your mind, but she’s watching with wide eyes, making lewd remarks as you pleasure your attackers. She’s touching herself openly, moaning softly, almost taunting you with the single finger pressed against her lips in the background.[pg]You lose track of time as you get mindlessly fucked by your abusers, your mind racing as you try to find a way to escape this awful situation. Amidst the mess of the ravenous orgy, a pink glint catches your eye. Marae’s Lethicite just fell from your bag and is warmly resting right next to you. You reach out, barely keeping your balance, leaning against the one in front as it fills your throat with cum. You cough it out, the second cock spurting streams of white onto your face. Blind, you reach for the Lethicite.[pg]Your knuckles hit it, and you grab onto the Remains of Marae’s soul. A weird clarity fills your mind. Lethicite is power, after all. With this back in your grasp, you reel as the hellhound behind you grabs your ass, leaving claw marks down your cheeks as it humps you with even more ferocity. Your mind grows weary, your body battered, you know this Lethicite is your only way out. You don't have long before you succumb to the idea of being their bitch... What thoughts fill your mind?[pg]

<<<SCENE>>>
---
id: "unique_camp_scenes.hellhound_capture_get_out"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:160"
todo: 0
---
As if heeding your silent call for help, the lethicite begins to shine brilliantly. You close your eyes as the blinding shimmer coats the room in light.[pg]When you open your eyes, you're shocked to find yourself back in your camp, still sitting on your bed. You might've been able to dismiss the ordeal as a nightmare if it weren't for Marae's lethicite sitting right in front of you, slightly, yet noticeably smaller than before as its light slowly fades away. You don't think you're going to sleep peacefully for a few days...[pg]

<<<SCENE>>>
---
id: "unique_camp_scenes.hellhound_capture_fuck_everyone"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:167"
todo: 1
---
Perhaps out of anger or delirious with pleasurable corruption, your mind comes to the one forgone conclusion: You want to make all those assholes your bitches. Starting with that jerk pumping your ass full of burning spunk.[pg]He hardly has what it takes to be on top. YOU should be on top! The same goes for that little shit using your throat as a cocksleeve. As for that succubus back there, she should be worshiping that pair of dicks you're sporting, considering the slut she is. Your spunk should be in her throat! Weak-ass bitches like her aren't worthy of bearing your offspring. Your twin dicks suddenly harden at the prospect of putting her back into her place. You feel angry, powerful, only serving to heighten your lust.[pg]With a primal roar, you spontaneously cum as Marae’s Lethicite begins shining, its power filling your body with strength and heat far surpassing the paltry flames of the hellhound’s fluids. The two hounds that were fucking you up until now suddenly are drawn to you. The one in your ass pulls, sending silver shocks of pain as it tries to rip itself out of your asshole. You grab the one in your throat, biting down on him as his body begins to melt.[pg]Your former tormentors yip in terror as their bodies are distorted and warped, their forms melting into yours. This hurts, your body now writhing uncontrollably as your fur bristles, the hellhound’s flesh spreading your pores as it covers you. You howl as a hot, sharp pain fills your mind. Your frame widens, your muscles bulge up with added mass. Your bones crunch as the hellhound’s pale skeleton turns to powder, drawn in as well.[pg]When you open your eyes again, you realize that you’ve gained several new inches in size, your body now towering above the terrified succubus behind the observation window, but also in cock length, the masses of your combined pricks fusing into one. A few seconds later, the only thing remaining of the two little shits rests squarely on your shoulders… or so you thought. As you feel a slightly painful ripping near your throbbing cocks, you look down to see an additional set of balls is added to your own. You howl as, as if unable to sustain the newly accumulated semen from your three separated orgasms, your dicks explode into a torrent of burning cum, covering the observation glass with still-steaming, white hellhound seed.[pg]Regaining your countenance, you stare at the pair of confused hellhound heads now attached to your shoulders. A quick check reveals the three of you are not only capable of independent thoughts but capable of controlling the main body, at least to an extent.[pg]It seems the left head can only control the left side while the right controls the right side. You, on the other hand, got control of everything. Your left head moves your arm, and you jerk it back, startled. You take control back, the left head whining its submission. Your right leg moves, and you turn to your right head, snapping at it with your teeth. The right head subsides, giving you proper control again. The pleasure of leading gives you a new high. You lean back, howling in pleasure as your twin cocks are brought to another orgasm. You leave a trail of smoking precum on the ground as you stride forward, getting the hang of your new body.[pg]These assholes thought to tame you? Dominate you? What a joke! You are the only one worthy of being dominant, your own and only master, and NO ONE gets to order you around. Coming back from the overwhelming distraction of your newfound power, you look for Marae’s Lethicite and find it on the ground where you left it. The lethicite is tiny, compared to what it used to be, a fact that gives you pause. Making this wish took much of its former power.[pg]Your three heads all wince as a massive noise fills your six ears. Harsh and loud, accompanied by flashing red lights. The noise is disorienting to your newly combined senses. The familiar sound of footsteps brings you out of your disorientation, and you hear various voices crying out in confusion. It looks like your sudden outburst caused a panic in the facility. As if it was the only natural course of action, you make a groundbreaking step toward the locked door of your cell and punch it. To your surprise, the blow is more than enough to shatter the hinges and send it flying across the corridor. You slowly and decisively walk out of the building.[pg]Demons in lab coats barge in as they confront you, leading groups of armor-clad warriors in an attempt to stop you. The demons are but rabble, poorly prepared for the new you.[pg]You easily send them flying, like small rocks across the corridor. A small group of guards stands before you, but you let out a laugh before filling the corridor with fire, forcing those weak fools back. As you force your way through the demon’s ranks, you grab a violet-skinned succubus. She wails, struggling to get free, but you roughly pin her between your body and the wall, your two other heads biting her shoulders, drawing blood. You rip her scant clothing off, spread her legs by force and impale her, pussy and ass, on your dicks.[pg]Pain and pleasure mix on the whore’s face, and she stops struggling, eyes rolling back into her head. Your heads keep their jaws clamped down on the luckless whore as you keep walking, carrying her around like a portable onahole and jerking yourself off before tossing the used demon toy to the side. Finding another bitch among the demons, you slam the so-called warriors among them aside with brute force, taking yourself another victim as you trek through the building.[pg]Each room you find is torn to shreds by your claws, ripped apart by your teeth, or burned to ashes by your corrupting hellfire. Demons flee before you. Demons that are foolish enough to fight are torn to shreds or used to briefly sate your ravenous lust.[pg]Only when you’ve destroyed every room twice, torn every Incubus you can find to shreds, and sent over two dozen Succubi to the ground in a gaping, pleasure-soaked heap is your rage satiated. You gather the bitches into one pile, covering them in a veritable shell of white spooge before finally looking for an exit.[pg]The final obstacle is a steel door with a large exit sign written in red on a panel. A gentle push from you slams the door open as you head back to your camp.[pg][do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("vaginalFluids", "Dick")]

<<<SCENE>>>
---
id: "unique_camp_scenes.imp_tome_scene"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: [{"label": "Give In", "goto": "unique_camp_scenes.imp_tome_give_in"}, {"label": "Resist", "goto": "unique_camp_scenes.imp_tome_resist"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:194"
todo: 0
---
You moan as you spontanously cum. Your impish body has absorbed so much energy from the many victims you violated that it’s ready to be expunged. [pg]Thanks to the tome your tiny body feels almost bathed in unholy power but as a result of it your arousal has reached inhuman levels. An idea comes to you out of nowhere. Fuck… the book? You should just fuck the book! It would be so simple to give in to your deviant urges but who's to tell what might happen if you use the cursed tome to pleasure yourself?![pg]

<<<SCENE>>>
---
id: "unique_camp_scenes.imp_tome_resist"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:202"
todo: 0
---
You resist the strange urge, and wonder how such a strange though came to be, how would you even fuck a book?

<<<SCENE>>>
---
id: "unique_camp_scenes.imp_tome_give_in"
npc: "unique_camp_scenes"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Camp/UniqueCampScenes.as:206"
todo: 1
---
You give in to your urges, letting the unholy power of the book wash over you for better or worse. The black inked text suddenly animates, turning into black tentacles that wrap around your limbs, pulling you toward the pages. Before you can issue a word of protest a single tendril[if (hasCock())] wraps around your [cocks] jerking you off vigorously[/if][if ((hasCock() && hasVagina()))] while another[/if][if (hasVagina())] inserts itself into your welcoming pussy, rushing past your cervix as it causes your stomach to bulge with the shape of the foreign flesh ravaging your insides[/if].[pg]You feel your orgasm coming through like a tidal wave breaching through the barriers of rational thought you erected in your mind and turning everything to mush as you cum out your essence in the form of purple fluids unto the pages the letter of your name now forming as the newly versed ink dries up. As if on cue, your body is suddenly pulled in further, you're being dragged right into the pages! First your feet, then your legs and before you know it you're in up to your torso. The tome is eating you up! You try a final time to pull yourself out of the book as a third orgasm rocks you by causing you to release your hold and being dragged right into the tome![pg]Surrounded by darkness, you have no idea where you are. You try moving, but you are firmly stuck in a caged prison, of which the only exit seems to be currently closed. You don't even have enough space to masturbate, talk about inconvenience! Just as you're about to go back to sleep you're suddenly pulled down by the hair into a very tight fleshy passage.[pg]Seeing your way to freedom, you go onward wiggling your way toward the light and fresh air. As your head finally forces its way out you see a scene you weren't expecting. A luxurious room filled with blankets and cushions awaits you. It looks like a comfortable, well-lit living space save for the fact it lacks any windows. You look around noticing several additional features including magical research tools and a lectern with an open book. Last but not least above your head on the ceiling floats a swirling vortex of purple magic at the center of which floats the shape of a disjoined pussy, gaping wide and still drooling from your recent passage. Did you just fall through a cunt portal?[pg]With not much else to do, you walk over to the lectern and check on the book. As you approach, ink forms onto the paper and takes on the shape of distincts letters.[pg]"*Dear [name], congratulations! I am the librarian demon Nalcanthet[if (silly)Herma Moira] and the creator of the Tome of Imps. By signing your name into my book and trading off your soul you have formally entered a contract with me. As the contractor you are now the official owner of this book I created (Take care of it, your life depends on that!).[pg]With the deal sealed and through the unholy power of my womb you were reborn as an Arch Imp (Yes I have a fetish for shortstacks). I created this item as a device so that I could enjoy the pleasure of my body being used for eternity, call it a weird kink of mine. As a reward you may now use this extradimensional space and its 'gate' for the storage and displacement of imps. Please use this book to your hearts content. Absorbing new souls and imps into these pages may grow the power of the contract.*"[pg]Looks like you got cursed, although come to think of it, is that really a curse? You're now possibly the most powerful imp in the world and you still own the tome. The depraved image of legions of lesser imps[if (hasCock())] servicing your cock as you order them to bring the next bitch to break[/if][if ((hasCock() && hasVagina()))], while a tied up manslut serves as your personnal throne[/if][if (hasVagina())] fucking your fertile imp cunt to birth the new legion of servants obediant to your royal will[/if] comes to your mind and makes you smirk wickedly.[pg]Yea the idea of taking over the world by storm as the strongest imp gives you chills of pleasure,[if (hasock) your cock hardening][if (hascock && hasvagina) and][if (hasvagina) your snatch drooling] at the prospect, the thought nearly bringing you to a spontaneous orgasm.[pg]Done examining your new personal abode, you exit by the way you came parting the vaginal gate and leaving the book more or less the same way you got in.[pg]Back in your camp you prepare your battle plans for world domination. First, you will need more imps.[pg]
