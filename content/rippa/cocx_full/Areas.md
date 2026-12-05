<<<PACK>>>
<<<SCENE>>>
---
id: "ashlands.discover_crags"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:137"
todo: 1
---
You walk for some time, roaming the ashlands. As you progress, you can feel the air getting warm. It gets hotter as you progress until you finally stumble across a blackened landscape. You reward yourself with a sight of the endless series of a volcanic landscape. Crags dot the landscape.

**You've discovered the Volcanic Crag!**

<<<SCENE>>>
---
id: "ashlands.find_nothing"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:145"
todo: 2
---
You spend one hour exploring ashlands but you don't manage to find anything interesting.[if (todo("player.trainStat('tou', +1, player.trainStatCap('tou', 50))"))]But on your way back you feel you're a little more used to traveling through this harsh area.[/if][do stat tou += 0.5]

<<<SCENE>>>
---
id: "ashlands.find_granite"
npc: "ashlands"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "ashlands.ahslands_site_mine"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:155"
todo: 0
---
You stumble across a vein of Granite, this looks like suitable material for your gargoyle form.
Do you wish to mine it?

<<<SCENE>>>
---
id: "ashlands.fire_golem_encounter_fn"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:164"
todo: 0
---
As you take a stroll, from behind nearby ash pile emerge huge golem. Looks like you have encountered 'true fire golem'! You ready your [weapon] for a fight![do combat GolemTrueFire]

<<<SCENE>>>
---
id: "ashlands.partsof_tripxi_double_barreled_dragon_gun"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:170"
todo: 0
---
As you explore the ashlands you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Double barreled dragon gun in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Double barreled dragon gun", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "ashlands.alraune_encounter_fn"
npc: "ashlands"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@camp", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"ashlands.alraune_encounter_fn#0:0\", 50))))"}, {"label": "No", "goto": "alraune_scene.alraune_volcanic_crag", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"ashlands.alraune_encounter_fn#0:0\", 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:179"
todo: 3
---
[if (((keyItem("Dangerous Plants") >= 0) && ((player.inte / 2) > roll("ashlands.alraune_encounter_fn#0:0", 50))))]You can smell the thick scent of particularly strong pollen in the air. The book mentioned something about this but you don’t recall exactly what. Do you turn back to camp?

[else][if (isAlraune())][else][if (perk.TransformationImmunityBeeHandmaiden)][else][if (todo("isHalloween()"))]As you wander the area, you come across a rather large pumpkin growing in the ashlands. You ponder how plants even manage to grow this big to begin with. While you are busy examining it, large vines surge out at you, binding your arms and legs and reeling you toward the pumpkin as it opens up, revealing a beautiful woman with pale orange skin and light green eyes.

"*Boo!!! Trick or treat?! Well you don’t seem very keen on giving me treats, so I guess I will have to collect.*"

There's no way you will let this thing pull you in!

[else]As you wander the ashlands, you come across a rather large flower growing in the ashes. You ponder how plants even manage to grow in this inhospitable landscape. The flower has petals the same color as lava, and a pitcher like center. While you are busy examining it, large vines surge out at you, binding your arms and legs and reeling you toward the flower as it opens up, revealing a beautiful woman with chocolate skin and deep red eyes.

"*Mmmmmm such a nice catch... Come closer into my pitcher.*"

There's no way you will let this thing pull you in!

[/if][do combat Cinderbloom][/if][/if][/if]

<<<SCENE>>>
---
id: "ashlands.ahslands_site_mine"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:192"
todo: 9
---
[if ((todo("Forgefather.materialsExplained") != 1))][else][if ((player.fatigue > (todo("player.maxOverFatigue()") - 50)))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the granite, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(50, todo("USEFATG_PHYSICAL"))]**(+[$ round((13 + floor((player.str / 20))))] granite![if ((todo("granite") >= todo("matCap")))] Your granite capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((player.miningLevel > 4))][if ((roll("ashlands.ahslands_site_mine#8:0", 4) == 0))][do fx takeItem("RBYGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Rubies, you ended up with only unusable pieces.[/if][else] Your mining skill is too low to find any Rubies.[/if][/if][/if]

<<<SCENE>>>
---
id: "ashlands.find_gem"
npc: "ashlands"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ashlands.as:210"
todo: 1
---
[if ((player.miningLevel > 4))][if ((roll("ashlands.find_gem#0:0", 4) == 0))][do fx takeItem("RBYGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Rubies, you ended up with only unusable pieces.[/if][else] Your mining skill is too low to find any Rubies.[/if]

<<<SCENE>>>
---
id: "battlefield_boundary.discover"
npc: "battlefield_boundary"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldBoundary.as:199"
todo: 1
---
While exploring you run into the sight of endless field, littered with the remains of fallen soldiers from what appears to have been the demon war, this much do the horned skeletons tells. You can see some golem husk on the ground as well. It’s very plausible the war is still ongoing.

**You've discovered the Battlefield (Boundary)!**

<<<SCENE>>>
---
id: "battlefield_boundary.find_item"
npc: "battlefield_boundary"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldBoundary.as:225"
todo: 1
---
You spot something on the ground among various items remains. Taking a closer look, it's [$ todo("item.longName")]. [do fx takeItem("item")]

<<<SCENE>>>
---
id: "battlefield_boundary.find_metal_scrap_boundary"
npc: "battlefield_boundary"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldBoundary.as:232"
todo: 1
---
While exploring the battlefield you find the remains of some metal scraps. At first you think you won't find anything useful there but a metal plates draws your attention, it could be useful later. You put the item in your backpack and head back to camp.

**You found [$ (2 + roll("battlefield_boundary.find_metal_scrap_boundary#0:0", 2))] metal plates.****(Metal plates: [$ "MetalPieces"]/200 total)**

<<<SCENE>>>
---
id: "battlefield_boundary.find_nothing"
npc: "battlefield_boundary"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldBoundary.as:242"
todo: 0
---
[if ((roll("battlefield_boundary.find_nothing#0:0", 4) == 0))]You spend almost hour exploring this deserted battlefield but you don't manage to find anything interesting. After checking another pile of weapons you hear some noise coming from nearby. Intrigued you cautiously approach source of it, which turns to be... [if ((roll("battlefield_boundary.find_nothing#0:1", 2) == 0))]demons[else]imps[/if]. Whole group of them running straight at you. As they approach you ready your [weapon] but... the first ones after reaching you jsut give you a short glance and just pass by. Then another one and one more pass you by almost looking like they just seen you as merely obstacle to avoid during their run. Then you hear some fragments of the words they seems to talks form time to time.

"*...ster or the fog will catch up to u...*", "*...ut there is **SOMETHING** insid...*", "*...us..t reeee....port b...*"

After last one of them pass you by they soon vanish into distance behind you. What just happened? Usualy laidback and horny [if ((roll("battlefield_boundary.find_nothing#0:2", 2) == 0))]demons[else]imps[/if] was actualy running away? From fog? As you thinking over it you notice something moving slightly in the direction they came. Some grey, maybe black colored shape seemly wiggling as it like moving in your direction.[if (flag.SILLY_MODE_ENABLE_FLAG)] Oh are you approaching me?[/if] Bit tired and on the edge due to meeting potential enemies moments ago you decide to return this time. Maybe next time you will check out closer that 'fog' or whatever it's.[else]You spend an hour exploring this deserted battlefield but you don't manage to find anything interesting, yet this trip had made you a little wiser.[/if][do stat wis += 0.5]

<<<SCENE>>>
---
id: "battlefield_boundary.partsof_twin_grakaturd"
npc: "battlefield_boundary"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldBoundary.as:255"
todo: 0
---
As you explore the battlefield (boundary), you run into what appears to be the half buried remains of an old contraption. This might just be what that gun vendor was talking about! You proceed to dig up the items realizing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Twin Grakaturd in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Twin Grakaturd", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "battlefield_inner.explore_inner_battlefield"
npc: "battlefield_inner"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldInner.as:100"
todo: 1
---
[do flag DISCOVERED_INNER_BATTLEFIELD += 1]

<<<SCENE>>>
---
id: "battlefield_inner.find_nothing"
npc: "battlefield_inner"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldInner.as:114"
todo: 0
---
You spend one hour exploring this deserted battlefield but you don't manage to find anything interesting. Yet this trip made you become a little bit more wise.[do stat wis += 1]

<<<SCENE>>>
---
id: "battlefield_inner.find_items"
npc: "battlefield_inner"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldInner.as:121"
todo: 1
---
[if ((roll("battlefield_inner.find_items#0:0", 2) == 0))]While exploring the battlefield you find the remains of some metal scraps. At first you think you won't find anything useful there but a metal plate draws your attention, it could be useful later. You put the item in your backpack and head back to camp.

**You found a metal plate.**[do goto @camp][else]You spot something on the ground among various items remains. Taking a closer look, it's [if ((roll("battlefield_inner.find_items#1:1", 2) == 0))][if (((player.level >= 48) && (roll("battlefield_inner.find_items#1:2", 3) == 0)))]a high-grade Soulforce Recovery Pill. [do fx takeItem("HG_SFRP")][do goto @camp][else]a mid-grade Soulforce Recovery Pill. [do fx takeItem("MG_SFRP")][do goto @camp][/if][else][if (((player.level >= 48) && (roll("battlefield_inner.find_items#1:3", 3) == 0)))]an Arcane Regen Concotion. [do fx takeItem("AREGCON")][do goto @camp][else]a diluted Arcane Regen Concotion. [do fx takeItem("D_ARCON")][do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "battlefield_outer.discover"
npc: "battlefield_outer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldOuter.as:180"
todo: 1
---
As you explore the boundary of the endless field, you cautiously step over countless remains of fallen and golem husks littered across the ground. Treading further, you reach a part of the battlefield you haven't seen yet. The air is thick, and it constantly feels like you're being watched by something. Perhaps the war isn't quite finished yet...

**You've discovered the (Outer) Battlefield!**

<<<SCENE>>>
---
id: "battlefield_outer.find_nothing"
npc: "battlefield_outer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldOuter.as:206"
todo: 0
---
[if ((roll("battlefield_outer.find_nothing#0:0", 4) == 0))]You spend almost an hour exploring this deserted battlefield but you don't manage to find anything interesting. After checking another pile of weapons you hear some noise coming from nearby. Intrigued you cautiously approach source of it, which turns to be... [if ((roll("battlefield_outer.find_nothing#0:1", 2) == 0))]demons[else]imps[/if]. Whole group of them running straight at you. As they approach you ready your [weapon] but... the first ones after reaching you jsut give you a short glance and just pass by. Then another one and one more pass you by almost looking like they just seen you as merely obstacle to avoid during their run. Then you hear some fragments of the words they seems to talks form time to time.

"*...ster or the fog will catch up to u...*", "*...ut there is **SOMETHING** insid...*", "*...us..t reeee....port b...*"

After last one of them pass you by they soon vanish into distance behind you. What just happened? Usualy laidback and horny [if ((roll("battlefield_outer.find_nothing#0:2", 2) == 0))]demons[else]imps[/if] was actualy running away? From fog? As you thinking over it you notice something moving slightly in the direction they came. Some grey, maybe black colored shape seemly wiggling as it like moving in your direction.[if (flag.SILLY_MODE_ENABLE_FLAG)] Oh are you approaching me?[/if] Bit tired and on the edge due to meeting potential enemies moments ago you decide to return this time. Maybe next time you will check out closer that 'fog' or whatever it's.[else]You spend an hour exploring this deserted battlefield but you don't manage to find anything interesting, yet this trip had made you a little wiser.[/if][do stat wis += 0.5]

<<<SCENE>>>
---
id: "battlefield_outer.discover_inner"
npc: "battlefield_outer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldOuter.as:226"
todo: 0
---
[do flag DISCOVERED_INNER_BATTLEFIELD = 1]As you explore the boundary of the endless field, you cautiously step over countless remains of fallen and golem husks littered across the ground. Treading further, you reach a part of the battlefield you haven't seen yet. The air is thick, and it constantly feels like you're being watched by something. Perhaps the war isn't quite finished yet...

**You've discovered the (Outer) Battlefield!**[do fx stopExploring()]

<<<SCENE>>>
---
id: "battlefield_outer.take_wrath_mech"
npc: "battlefield_outer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldOuter.as:234"
todo: 1
---
As you explore the battlefield, you come up on what appears to be the wreckage of several gigantic metal armors. At least it would seem so initially. Further inspection reveals that the armor is of mechanical origin. Thanks to your goblin knowledge, you quickly identify this as a a mech model, but not one you're typically used to. A notable difference is that this suit is bipedal. It's highly damaged but with some material from the scrapyard, and a little work, you could put it back into working shape! [if (status.PCDaughtersWorkshop)]You grab a walkie-talkie and contact your Eldest to borrow, and call her out for backup. Soon all of your kids are there with machinery and retrieval equipment, assisting in moving the large mech back to the workshop. You can't wait to get started on this project![do flag WRATH_GIANT_SLAYER_GOBLIN_MECH = 1][do fx takeItem("item")][do goto @camp][else]Sadly, there's no way you could bring this back to camp by yourself without dismantling it. It's far too clunky, and without care, you could easily cause irreparable damage. You leave it be for the time being, perhaps there'll be an opportunity in the future.[do goto @camp][/if]

<<<SCENE>>>
---
id: "battlefield_outer.find_metal_scrap_outer"
npc: "battlefield_outer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BattlefieldOuter.as:251"
todo: 1
---
While exploring the battlefield you find the remains of some metal scraps. At first you think you won't find anything useful there but a metal plates draws your attention, it could be useful later. You put the item in your backpack and head back to camp.

**You found [$ (3 + roll("battlefield_outer.find_metal_scrap_outer#0:0", 3))] metal plates.****(Metal plates: [$ "MetalPieces"]/200 total)**

<<<SCENE>>>
---
id: "beach.discover"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:44"
todo: 1
---
You hear seagulls in the distance and run on the grass to look what is beyond. There is a few dunes of sand with patch of grass that you eagerly cross over as you discover what you hoped to find.

Finally, after stepping over another dune, in the distance before you a shore of water spreads. Its surely way bigger than the lake you found some time ago. As far as you look to the side you can't see the shores end.  Mesmerized by the view you continue walking towards the ocean until you stand in the shallow water with waves passing by around your waist. Despite the corruption of Mareth this water turns out to be quite clear and who knows, maybe it’s not even that much tainted... yet. But that would probably require submerging deeper to check it out.

**You've discovered the Beach and the Ocean!**

<<<SCENE>>>
---
id: "beach.orca_sunscreen_found"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:278"
todo: 0
---
As you walk on the beach you find a weird black bottle with a white line and a cap. You pick it up and read the tag. It claims to be 'Orca sunscreen'. [do fx takeItem("ORCASUN")]

<<<SCENE>>>
---
id: "beach.nothing_happened"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:284"
todo: 0
---
You walk through the sunny beach for an hour, finding nothing.

[if ((roll("beach.nothing_happened#0:0", 2) == 0))][if (((roll("beach.nothing_happened#0:1", 2) == 0) && (player.str < 100)))]The effort of struggling with the sand has made you stronger.[do stat str += 0.5][else][if ((player.tou < 100))]The effort of struggling with the sand has made you tougher.[do stat tou += 0.5][/if][/if][/if]

<<<SCENE>>>
---
id: "beach.partsof_harpoon_gun"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:303"
todo: 0
---
As you explore the beach you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Harpoon gun in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Harpoon gun", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "beach.find_beach_site"
npc: "beach"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "beach.beach_site_mine"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:312"
todo: 0
---
You stumble across a vein of Sandstone, this looks like suitable material for your gargoyle form.
Do you wish to mine it?

<<<SCENE>>>
---
id: "beach.beach_site_mine"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:321"
todo: 9
---
[if ((todo("Forgefather.materialsExplained") != true))][do goto beach.nothing_happened][else][if ((player.fatigue > (todo("player.maxOverFatigue()") - 50)))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the sandstone, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(50, todo("USEFATG_PHYSICAL"))]**(+[$ round((13 + floor((player.str / 20))))] sandstone![if ((todo("sandstone") >= todo("matCap")))] Your sandstone capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((player.miningLevel > 4))][if ((roll("beach.beach_site_mine#8:0", 4) == 0))][do fx takeItem("EMDGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Emeralds, you ended with only unusable pieces.[/if][else] Your mining skill is too low to find any Emeralds.[/if][/if][/if]

<<<SCENE>>>
---
id: "beach.find_gem"
npc: "beach"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach.as:340"
todo: 1
---
[if ((player.miningLevel > 4))][if ((roll("beach.find_gem#0:0", 4) == 0))][do fx takeItem("EMDGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Emeralds, you ended with only unusable pieces.[/if][else] Your mining skill is too low to find any Emeralds.[/if]

<<<SCENE>>>
---
id: "blight_ridge.discover"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:162"
todo: 1
---
You wander around the mountain area thinking over this whole ‘demonic’ realm affair.  You're not sure how widespread this entire thing is, everything seems to be isolated to certain areas, you've only really seen the demons in small groups or alone, and even then it's usually comprised of imps.  As far as you know it IS a demonic realm so there should be some area where demons live normally, they can't all be hold up in lethice's stronghold right?  You question whether or not the demons could even hold together a city long enough before 'water' damage ruined the place.[if ((flag.BAZAAR_ENTERED > 0))]  Then again you have been to that Bizarre Bazaar, they seem to exist there to an extent without any trouble...[/if]  As you think the random topic over in your head you spy a path you've never noticed before.

Being the adventurous champion you are you start down the path, as you walk down this sketchy path, carved through a section of the mountain a ridge comes into view.  Walking onwards until you're at the ridge a somewhat would-be beautiful sight lies before you.

[if ((player.cor < 66))]That would be if it wasn't corrupted to all hell, the scent of sweat, milk and semen invade your nose as you peer across the corrupted glade.  And you thought that the main forest was bad.[if ((flag.MET_MARAE >= 1))]  Gods... If Marae could see this.[/if]

[else][if ((player.cor >= 66))]And it is!  Lush fields of corrupted glades consume the land, giving the heavy scent of sweat, milk and semen as you take a deep breath.  Taking it all in and relishing in the corruption.  Truly this is how the world should be.[if ((flag.MET_MARAE >= 1))]  Heh, if Marae could see this she'd flip her shit.[/if]

[/if][/if]**You've discovered the Blight Ridge!**

<<<SCENE>>>
---
id: "blight_ridge.find_nothing"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:201"
todo: 0
---
You spend one hour exploring the tainted ridge but you don't manage to find anything interesting, unless feeling like you are becoming slightly more horny counts.[do stat lib += 0.5]

<<<SCENE>>>
---
id: "blight_ridge.find_imp_food"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:208"
todo: 0
---
You spot something on the ground. Taking a closer look, it's one of those imps food packages. [do fx takeItem("IMPFOOD")]

<<<SCENE>>>
---
id: "blight_ridge.ignis_intro"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:214"
todo: 0
---
As you walk through blight ridge, you come across a small valley. An unremarkable locale, except for the fact that the moment you step foot in the valley, demons emerge from the ridges surrounding and swarming you from their vantage points.

"**It’s an ambush!**"

You raise your [weapon], only to feel a weight crushing down on you, pinning you to the floor. The line of demons surrounding you laugh and taunt you, but make no effort to approach.  You struggle, but your [if ((player.str > 50))]considerable [/if]strength is not enough to overcome this unseen force! The line of demons parts in unison as a robed incubus walks towards you.  The incubus leers at you from above, a globe of crackling darkness floating above his outstretched hand. "*Gravity magic.  Isn’t it marvelous?*" The incubus laughs darkly. "*Even Lethice’s court sorcerers don’t have this yet.  It hasn’t gone through enough...*" He gestures towards you, speaking in a calm but superior tone, "*...experimentation.  But i’m being rude!  You’re the so called ‘champion’ that destroyed the factory, are you not?  Heh...  Welcome to my territory.  My name is-*"

Something flashes at the corner of your eye, and as you twist your head to look for the source, the demon mage collapses and the force holding you dissipates. You stand and raise your [weapon], much to the surprise of the demons watching from the circle they form around you. You glance at the incubus mage, seeing an ugly purple welt forming on his forehead. "*Sorry to interrupt the party*" comes a cheerful voice from behind you. You turn around to see a robed figure vaulting over the line of demons. The mysterious mage gestures, "*You deal with your half, i’ll deal with mine!*" You nod, turning to face the other demon mob.

[do combat DemonPackBlightRidge]

<<<SCENE>>>
---
id: "blight_ridge.find_den_of_desire"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "den_of_desire.enter_dungeon"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:227"
todo: 0
---
You come across a set of old ruins, their grounds littered with statues, with an underground entrance leading deeper inside. [if ((flag.DEN_OF_DESIRE_QUEST > 0))]This looks to be the lair of the golemancer Rathazul mentioned. [/if]Do you enter?[do flag DEN_OF_DESIRE_BOSSES = 1]

<<<SCENE>>>
---
id: "blight_ridge.discover_defiled_ravine"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: [{"label": "Venture forth", "goto": "blight_ridge.find_defiled_ravine_yes"}, {"label": "Fall back", "goto": "blight_ridge.find_defiled_ravine_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:238"
todo: 0
---
As you tread through Blight Ridge, you come across a small valley, one you've never noticed before. Where does this place go? How deep does the valley go? Judging by the usual inhabitants of this place, it's not implausible to assume that it would be nothing but more demons up to no good.

You pause for a moment, debating if you should go into the valley.

<<<SCENE>>>
---
id: "blight_ridge.find_defiled_ravine_yes"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:247"
todo: 1
---
What's the worst that could happen? Treading through the valley, the faint sound of flowing water hits your ears. The sound is quickly followed by the scent of sweat, milk and semen. This is not unlike the usual smells you get in the Blight Ridge, but it's far more condensed and sour here. One step closer to the source.

**You've discovered the Defiled Ravine!**

<<<SCENE>>>
---
id: "blight_ridge.find_defiled_ravine_no"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:254"
todo: 0
---
Not everything needs to be your problem anyway. Who knows what could happen if you stick your face into somewhere it doesn't belong.

<<<SCENE>>>
---
id: "blight_ridge.partsof_dart_pistol"
npc: "blight_ridge"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge.as:259"
todo: 0
---
As you explore the blight ridge you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Dart pistol in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Dart pistol", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "bog.discover"
npc: "bog"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Bog.as:148"
todo: 1
---
While exploring the swamps, you find yourself into a particularly dark, humid area of this already fetid biome.  You judge that you could find your way back here pretty easily in the future, if you wanted to.  With your newfound discovery fresh in your mind, you return to camp.

(**Bog exploration location unlocked!**)

<<<SCENE>>>
---
id: "bog.find_nothing"
npc: "bog"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Bog.as:175"
todo: 0
---
You wander around through the humid muck, but you don't run into anything interesting.

<<<SCENE>>>
---
id: "bog.find_chest"
npc: "bog"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Bog.as:180"
todo: 3
---
While you're minding your own business, you spot a waterlogged chest. You wade in the murky waters until you finally reach the chest. As you open the chest, you find [$ todo("String(gemsFound)")] gems inside the chest! You pocket the gems and haul the chest home. It would make a good storage once you clean the inside of the chest.[do fx createKeyItem("Camp - Murky Chest", 0, 0, 0, 0)][do stat gems += (350 + roll("bog.find_chest#0:0", 150))]

**You now have [$ todo("inventory.itemStorageDirectGet().length")] storage item slots at camp.**

<<<SCENE>>>
---
id: "caves.discover"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:178"
todo: 1
---
As you explore the area you run into a somewhat big hole in the landscape. You look inside unsure as it seems to lead into the depths of Mareth. Resolving yourself to chase the demons wherever they go you decide to still enter the hole discovering a full world of linked tunnels beneath Mareth ground.

**You've discovered the Caves!**

<<<SCENE>>>
---
id: "caves.discover_tundra"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:205"
todo: 1
---
While exploring one of the many tunnels you begin to see a bluish light, curious as to where this opens you take it all the way to the surface and begin to feel chilly, it's definitely cold out there. What awaits you beyond the exit is the sight of endless tundra and icebound mountains.

**You've discovered the Tundra!**[do fx stopExploring()]

<<<SCENE>>>
---
id: "caves.discover_ashlands"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:214"
todo: 1
---
While exploring one of the many tunnels you begin to see a red light, curious as to where this opens you take it all the way to the surface as the heat starts to increase dramatically the cool fresh air of the tunnel replaced by a warm and smoky air, it's definitely very hot out there. What awaits you beyond the exit is the sight of a field of ashes and lava with volcanoes in the backside.

**You've discovered the Ashlands!**[do fx stopExploring()]

<<<SCENE>>>
---
id: "caves.find_ebon_bloom"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:224"
todo: 0
---
You're exploring the vast cave system when you come across a small cavern. As you head further into the cavern you spot something glinting just up ahead. A small crack in the ceiling lets a sliver of light shine down on a dark metallic looking flower growing on top of a stone pillar. Your eyes widen in surprise when you recognize it to be a rare Ebonbloom. Seeing that nothing else is around, you make your way over to the flower then try to pluck it. It doesn't budge at first but with a little more effort you manage to pull the flower free. [if (flag.SILLY_MODE_ENABLE_FLAG)]You suddenly hear dramatic music play as the cavern around you begins to cave in. You don your brown explorer's hat and whip as you make your way out of the collapsing cavern, dodging falling rocks in the process. By the skin of your teeth you escape from the cavern with your treasure in hand. [/if][do fx takeItem("EBONBLO")]

<<<SCENE>>>
---
id: "caves.find_crystal"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:232"
todo: 0
---
As you explore the cave, you run into a weird neon blue crystal that glow in the dark. You pack it in your backpack in case it could be sold for a decent amount[if (flag.SILLY_MODE_ENABLE_FLAG)], perhaps to a drug dealer[/if]. [do fx takeItem("METHIRC")]

<<<SCENE>>>
---
id: "caves.find_eye_drops"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:238"
todo: 0
---
As you explore the cave, you run into a bottle of eye drops. You pack it in your backpack in case it could be sold for a decent amount. [do fx takeItem("EYEDROP")]

<<<SCENE>>>
---
id: "caves.find_nothing"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:244"
todo: 0
---
You spend one hour exploring the caves but you don't manage to find anything interesting, unless feeling like you are becoming slightly tougher counts.[do stat tou += 0.5]

<<<SCENE>>>
---
id: "caves.partsof_touhouna_m3"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:261"
todo: 0
---
As you explore the caves you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Touhouna M3 in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Touhouna M3", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "caves.caves_mine"
npc: "caves"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "caves.caves_site_mine"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:270"
todo: 0
---
You stumble across a vein of Ebony, this looks like suitable material for your gargoyle form.
Do you wish to mine it?

<<<SCENE>>>
---
id: "caves.caves_site_mine"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:279"
todo: 9
---
[if ((todo("Forgefather.materialsExplained") != 1))][else][if ((player.fatigue > (todo("player.maxOverFatigue()") - 50)))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the ebony, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(50, todo("USEFATG_PHYSICAL"))]**(+[$ round((13 + floor((player.str / 20))))] ebony![if ((todo("ebony") >= todo("matCap")))] Your ebony capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((player.miningLevel > 4))][if ((roll("caves.caves_site_mine#8:0", 4) == 0))][do fx takeItem("AMEGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Amethysts, you ended up with only unusable pieces.[/if][else] Your mining skill is too low to find any Amethysts.[/if][/if][/if]

<<<SCENE>>>
---
id: "caves.find_gem"
npc: "caves"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Caves.as:297"
todo: 1
---
[if ((player.miningLevel > 4))][if ((roll("caves.find_gem#0:0", 4) == 0))][do fx takeItem("AMEGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Amethysts, you ended up with only unusable pieces.[/if][else] Your mining skill is too low to find any Amethysts.[/if]

<<<SCENE>>>
---
id: "deep_caves.explore_caves"
npc: "deep_caves"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DeepCaves.as:45"
todo: 2
---


<<<SCENE>>>
---
id: "deep_desert.explore_deep_desert"
npc: "deep_desert"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DeepDesert.as:43"
todo: 2
---


<<<SCENE>>>
---
id: "deep_sea.explore_deep_sea"
npc: "deep_sea"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DeepSea.as:53"
todo: 2
---


<<<SCENE>>>
---
id: "deep_sea.find_nothing"
npc: "deep_sea"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DeepSea.as:61"
todo: 0
---
You swim through the depths of the sea barely seeing anything for over an hour, finding nothing before you decied to give up and return to the shore.

[if ((roll("deep_sea.find_nothing#0:0", 2) == 0))][if (((roll("deep_sea.find_nothing#0:1", 3) == 0) && (player.str < 200)))]The effort of struggling in the ocean depths has made you stronger.[do stat str += 0.5][else][if (((roll("deep_sea.find_nothing#0:2", 3) == 1) && (player.tou < 200)))]The effort of struggling in the ocean depths has made you tougher.[do stat tou += 0.5][else][if (((roll("deep_sea.find_nothing#0:3", 3) == 2) && (player.spe < 200)))]The effort of struggling in the ocean depths has made you faster.[do stat tou += 0.5][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "defiled_ravine.find_nothing"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:146"
todo: 0
---
You spend one hour exploring the tainted ravine but you don't manage to find anything interesting, unless feeling like you are becoming slightly more horny counts.[do stat lib += 1]

<<<SCENE>>>
---
id: "defiled_ravine.find_imp_food"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:153"
todo: 0
---
You spot something on the ground. Taking a closer look, it's one of those imps food packages. [do fx takeItem("IMPFOOD")]

<<<SCENE>>>
---
id: "defiled_ravine.mine_ravine"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "defiled_ravine.defiled_ravine_site_mine"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:159"
todo: 0
---
You stumble across a vein of Marble, this looks like suitable material for your gargoyle form.
Do you wish to mine it?

<<<SCENE>>>
---
id: "defiled_ravine.partsof_twin_dart_pistol"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:168"
todo: 0
---
As you explore the blight ridge you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Twin Dart pistol in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Twin Dart pistol", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "defiled_ravine.defiled_ravine_site_mine"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:177"
todo: 9
---
[if ((todo("Forgefather.materialsExplained") != 1))][else][if ((player.fatigue > (todo("player.maxOverFatigue()") - 50)))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the marble, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(50, todo("USEFATG_PHYSICAL"))]**(+[$ round((13 + floor((player.str / 20))))] marble![if ((todo("marble") >= todo("matCap")))] Your marble capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((player.miningLevel > 4))][if ((roll("defiled_ravine.defiled_ravine_site_mine#8:0", 4) == 0))][do fx takeItem("TPAZGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Topaz, you ended up with unusable pieces.[/if][else] Your mining skill is too low to find any Topaz.[/if][/if][/if]

<<<SCENE>>>
---
id: "defiled_ravine.find_gem"
npc: "defiled_ravine"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/DefiledRavine.as:196"
todo: 1
---
[if ((player.miningLevel > 4))][if ((roll("defiled_ravine.find_gem#0:0", 4) == 0))][do fx takeItem("TPAZGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Topaz, you ended up with unusable pieces.[/if][else] Your mining skill is too low to find any Topaz.[/if]

<<<SCENE>>>
---
id: "desert.discover_outer"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:44"
todo: 3
---
You stumble as the ground shifts a bit underneath you.  Groaning in frustration, you straighten up and discover the rough feeling of sand [if ((player.lowerBody == todo("LowerBody.HOOFED")))]in your hooves[else][if ((player.lowerBody == todo("LowerBody.DOG")))]in your paws[else][if (isNaga())]in your scales[else]inside your footwear, between your toes[/if][/if][/if].

**You've discovered the Desert (Outer)!**

<<<SCENE>>>
---
id: "desert.discover_inner_desert"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:443"
todo: 1
---
While exploring the desert you notice that the sandy dunes begins to grow larger and more intimidating. The heat has also ramped up you will have to carry some waterskins on you. **It would seem you found the inner desert area!**

<<<SCENE>>>
---
id: "desert.chest_encounter"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:456"
todo: 1
---
While wandering the trackless sands of the desert, you break the silent monotony with a loud 'thunk'.
You look down and realize you're standing on the lid of an old chest, somehow intact and buried in the sand. Overcome with curiosity, you dig it out, only to discover that it's empty.

You decide to bring it back to your campsite.[do fx createKeyItem("Camp - Chest", 0, 0, 0, 0)]

**You now have six storage item slots at camp.**[do fx stopExploring()]

<<<SCENE>>>
---
id: "desert.nails_encounter"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:486"
todo: 2
---
[do flag ACHIEVEMENT_PROGRESS_SCAVENGER += (((((5 + roll("desert.nails_encounter#0:0", (player.inte / 5))) + roll("desert.nails_encounter#0:1", (player.str / 10))) + roll("desert.nails_encounter#0:2", (player.tou / 10))) + roll("desert.nails_encounter#0:3", (player.spe / 20))) + 5)]While exploring the desert, you find the wreckage of a building. Judging from the debris, it's the remains of the library that was destroyed by the fire.

You circle the wreckage for a good while and you can't seem to find anything to salvage until something shiny catches your eye. There are exposed nails! You take your hammer out of your toolbox and you spend time extracting [$ (((((5 + roll("desert.nails_encounter#0:0", (player.inte / 5))) + roll("desert.nails_encounter#0:1", (player.str / 10))) + roll("desert.nails_encounter#0:2", (player.tou / 10))) + roll("desert.nails_encounter#0:3", (player.spe / 20))) + 5)] nails. Some of them are bent but others are in incredibly good condition. You could use these for construction.

Nails: [$ "NailsResc"]/[$ fn("camp_upgrades.checkMaterialsCapNails")]

<<<SCENE>>>
---
id: "desert.wstaff_encounter"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:500"
todo: 0
---
While exploring the desert, you see a plume of smoke rising in the distance.  You change direction and approach the soot-cloud carefully.  It takes a few moments, but after cresting your fourth dune, you locate the source.  You lie low, so as not to be seen, and crawl closer for a better look.

A library is burning up, sending flames dozens of feet into the air.  It doesn't look like any of the books will survive, and most of the structure has already been consumed by the hungry flames.  The source of the inferno is curled up next to it.  It's a naga!  She's tall for a naga, at least seven feet if she stands at her full height.  Her purplish-blue skin looks quite exotic, and she wears a flower in her hair.  The naga is holding a stick with a potato on the end, trying to roast the spud on the library-fire.  It doesn't seem to be going well, and the potato quickly lights up from the intense heat.

The snake-woman tosses the burnt potato away and cries, "*Hora hora.*"  She suddenly turns and looks directly at you.  Her gaze is piercing and intent, but she vanishes before you can react.  The only reminder she was ever there is a burning potato in the sand.   Your curiosity overcomes your caution, and you approach the fiery inferno.  There isn't even a trail in the sand, and the library is going to be an unsalvageable wreck in short order.   Perhaps the only item worth considering is the stick with the burning potato.  It's quite oddly shaped, and when you reach down to touch it you can feel a resonant tingle.  Perhaps it was some kind of wizard's staff?

[do flag FOUND_WIZARD_STAFF += 1][do fx takeItem("W_STAFF")]

<<<SCENE>>>
---
id: "desert.partsof_desert_eagle"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:509"
todo: 0
---
As you explore the desert you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Desert Eagle in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Desert Eagle", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "desert.mirage_desert"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:518"
todo: 0
---
While exploring the desert, you see a shimmering tower in the distance.  As you rush towards it, it vanishes completely.  It was a mirage!   You sigh, depressed at wasting your time.[do stat lust += -(15)]

<<<SCENE>>>
---
id: "desert.walking_desert_stat_boost"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:526"
todo: 6
---
You walk through the shifting sands for an hour, finding nothing.

[if ((roll("desert.walking_desert_stat_boost#0:0", 2) == 0))][if (((roll("desert.walking_desert_stat_boost#0:1", 2) == 0) && todo("player.canTrain('str', player.trainStatCap('str', 50))")))]The effort of struggling with the uncertain footing has made you stronger.[do fx trainStat("str", 1, todo("player.trainStatCap('str', 50)"))][do stat str += 0.5][else][if (todo("player.canTrain('tou', player.trainStatCap('tou', 50))"))]The effort of struggling with the uncertain footing has made you tougher.[do fx trainStat("tou", 1, todo("player.trainStatCap('tou', 50)"))][do stat tou += 0.5][/if][/if][/if]

<<<SCENE>>>
---
id: "desert.find_desert_loot1"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:548"
todo: 0
---
Miraculously, you spot a lone pouch lying in the sand. Opening it, you find a neatly wraped cake!
[do fx takeItem("HDEWCAK")]

<<<SCENE>>>
---
id: "desert.find_desert_loot2"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:553"
todo: 0
---
While exploring the desert you walk into an oasis with clear fresh water and the some date tree. It seems to be your lucky day as this is no mirage.
[do fx takeItem("JACKALD")]

<<<SCENE>>>
---
id: "desert.find_desert_loot3"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:558"
todo: 0
---
While exploring the desert you walk into an oasis with clear fresh water and the some spiny, sprawling shrub plants. It seems to be your lucky day as this is no mirage.
[do fx takeItem("DESERTB")]

<<<SCENE>>>
---
id: "desert.find_desert_ruins"
npc: "desert"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert.as:564"
todo: 1
---
While exploring the desert you find some old sandy ruins battered by time. Inside is a half buried treasure chest filled with some gems. ([$ todo("String(gemsFound)")])[do stat gems += (150 + roll("desert.find_desert_ruins#0:0", 50))]

<<<SCENE>>>
---
id: "forest.discover_outer"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:58"
todo: 1
---
You walk for quite some time, roaming the hard-packed and pink-tinged earth of the demon-realm.  Rust-red rocks speckle the wasteland, as barren and lifeless as anywhere else you've been.  A cool breeze suddenly brushes against your face, as if gracing you with its presence.  You turn towards it and are confronted by the lush foliage of a very old-looking forest.  You smile as the plants look fairly familiar and non-threatening.  Unbidden, you remember your decision to test the properties of this place, and think of your campsite as you walk forward.  Reality seems to shift and blur, making you dizzy, but after a few minutes you're back, and sure you'll be able to return to the forest with similar speed.

**You've discovered the Forest!**

<<<SCENE>>>
---
id: "forest.deepwoods_walk_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:88"
todo: 0
---
You enjoy a peaceful walk in the deepwoods.  It gives you time to think over the recent, disturbing events.[do stat tou += 0.5][do stat inte += 1]

<<<SCENE>>>
---
id: "forest.tentacle_beast_deepwoods_encounter_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: [{"label": "Continue", "goto": "tentacle_beast_scene.encounter", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_deepwoods_encounter_fn#0:0\", 50))))"}, {"label": "Leave", "goto": "@camp", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_deepwoods_encounter_fn#0:0\", 50))))"}, {"label": "Fight", "goto": "@ext:startTentacleBeastCombat", "if": "((((!(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_deepwoods_encounter_fn#0:0\", 50))))) && !((((((gender() == 0) && (roll(\"forest.tentacle_beast_deepwoods_encounter_fn#2:1\", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))) && !(status.Infested)) && ((player.cor > (50 - player.corruptionTolerance))))"}, {"label": "Submit", "goto": "@ext:tentacleLossRape", "if": "((((!(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_deepwoods_encounter_fn#0:0\", 50))))) && !((((((gender() == 0) && (roll(\"forest.tentacle_beast_deepwoods_encounter_fn#2:1\", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))) && !(status.Infested)) && ((player.cor > (50 - player.corruptionTolerance))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:94"
todo: 0
---
[if ((gender() > 0))][do flag TENTABEAST_CENT_GLESS_MET = 0][/if][if (((keyItem("Dangerous Plants") >= 0) && ((player.inte / 2) > roll("forest.tentacle_beast_deepwoods_encounter_fn#0:0", 50))))]Using the knowledge contained in your 'Dangerous Plants' book, you determine a tentacle beast's lair is nearby, do you continue?  If not you could return to camp.

[else][if ((((((gender() == 0) && (roll("forest.tentacle_beast_deepwoods_encounter_fn#2:1", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))]You see a massive, shambling form emerge from the underbrush. While first appearing to be a large shrub, it shifts its bulbous mass and reveals a collection of thorny tendrils and cephalopodic limbs. Sensing your presence, it lumbers at you, full speed, tentacles outstretched.

[if (((player.cor > 50) && (player.cor <= 75)))]You debate the merits of running from such a creature, and realize it's now too late to escape.  [/if][if ((player.cor > 75))]You smile and stride forward, welcoming the pleasure you expect from such a monster.  [/if][if ((player.cor < 75))]While you attempt to resist the abomination, its raw muscle mass is too much. [/if]It pins you to the ground easily. You feel slimy tentacles run up and down your groin as the creature searches for whatever gonads it expected you to have. When it realizes that you have neither penis nor vagina, it smartly casts you to the ground in apparent disgust.

"*WHAT THE FUCK IS THIS SHIT?!!*" The creature speaks in an unnervingly human voice.

Completely confused, all you can do is sit there in shock.

"*Where are your naughty bits, goddammit!*" the creature bellows. "*Us tentacle creatures need to FEED!*"

You sheepishly state that you are gender-neutral and have no genitalia.

"*You gotta be shitting me!!*" the monster bellows in contempt. "*Of all the motherfuckers I ambush, it has to be the ONE bastard I can't feed from! What am I supposed to do now, asshole?! I gotta eat!*"At a loss for words, you meekly offer the creature some of your food you have packed for your journey. The creature slaps it out of your hand, almost breaking your wrist.

"*I can't eat that shit!*" roars the abomination. "*Do I look like I have a fucking mouth to chew that with?! NOOOOOO! I feed off dicks and wayward women! Cum and tit milk! YOU have NEITHER!!!*"  The beast slaps you squarely on the ass as if to push you along. "*Get the fuck out of here!*" it screams. "*Get lost, so I can hunt myself a REAL meal!!!*"You walk away from the creature, which hides back in the brush. After you trek a bit, you wonder if what happened really DID happen...[do stat lust += -(5)][else]You see a massive, shambling form emerge from the underbrush.  While it resembles a large shrub, a collection of thorny tendrils and cephalopodic limbs sprout from its bulbous mass.  Sensing your presence, it lumbers at you, full speed, tentacles outstretched.

[if (((player.cor > 50) && (player.cor <= 75)))]You debate the merits of running from such a creature.

[/if][if ((player.cor > 75))]You smile and stride forward, welcoming the pleasure you expect from such a monster.

[/if][if (status.Infested)]It stops itself completely in a moment and twitches, as if sniffing the air, before turning around and disappearing into the underbrush.[else][if ((player.cor > (50 - player.corruptionTolerance)))]Do you joyfully submit or fight back?

[else][if (((roll("forest.tentacle_beast_deepwoods_encounter_fn#4:2", 2) == 0) && (player.level >= 3)))][do combat TentacleBeastRaging][else][do combat TentacleBeast][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "forest.trip_on_a_root"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:879"
todo: 2
---
[if ((todo("explorer.inEncounter") && todo("explorer.getCurrentEntry().isFullyRevealed")))]You carefully step over an exposed root.[else]You trip on an exposed root, scraping yourself somewhat, but otherwise the hour is uneventful.[do fx takePhysDamage(10)][/if]

<<<SCENE>>>
---
id: "forest.find_healingherb"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:888"
todo: 0
---
You spot something unusual. Taking a closer look, it's definitely a healing herb.[do fx takeItem("HEALHERB")]

<<<SCENE>>>
---
id: "forest.find_snakebaneflower"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:892"
todo: 0
---
You spot something unusual. Taking a closer look, it's definitely a snakebane flower.[do fx takeItem("SNAKEBANE")]

<<<SCENE>>>
---
id: "forest.find_ginseng"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:896"
todo: 0
---
You spot something unusual. Taking a closer look, it's definitely a ginseng.[do fx takeItem("GINSENG")]

<<<SCENE>>>
---
id: "forest.find_truffle"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:900"
todo: 0
---
You spot something unusual. Taking a closer look, it's definitely a truffle of some sort.[do fx takeItem("PIGTRUF")]

<<<SCENE>>>
---
id: "forest.find_h_pill"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:904"
todo: 0
---
You find a pill stamped with the letter 'H' discarded on the ground.[do fx takeItem("H_PILL")]

<<<SCENE>>>
---
id: "forest.find_chitin"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:908"
todo: 0
---
You find a large piece of insectile carapace obscured in the ferns to your left. It's mostly black with a thin border of bright yellow along the outer edge. There's still a fair portion of yellow fuzz clinging to the chitinous shard. It feels strong and flexible - maybe someone can make something of it.[do fx takeItem("B_CHITN")]

<<<SCENE>>>
---
id: "forest.forest_walk_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:913"
todo: 4
---
[if ((player.cor < 80))]You enjoy a peaceful walk in the woods, it gives you time to think.[do stat tou += 0.5][do stat inte += 1][else]As you wander in the forest, you keep[if ((gender() == todo("Gender.GENDER_NONE")))]daydreaming about sex-demons with huge sexual attributes, and how you could please them.[else][if ((gender() == todo("Gender.GENDER_MALE")))]stroking your half-erect [cocks] as you daydream about fucking all kinds of women, from weeping tight virgins to lustful succubi with gaping, drooling fuck-holes.[else][if ((gender() == todo("Gender.GENDER_FEMALE")))]idly toying with your [vagina] as you daydream about getting fucked by all kinds of monstrous cocks, from minotaurs' thick, smelly dongs to demons' towering, bumpy pleasure-rods.[else][if ((gender() == todo("Gender.GENDER_HERM")))]stroking alternatively your [cocks] and your [vagina] as you daydream about fucking all kinds of women, from weeping tight virgins to lustful succubi with gaping, drooling fuck-holes, before, or while, getting fucked by various monstrous cocks, from minotaurs' thick, smelly dongs to demons' towering, bumpy pleasure-rods.[/if][/if][/if][/if][do stat tou += 0.5][do stat lib += 0.25][do stat lust += (player.lib / 5)][/if]

<<<SCENE>>>
---
id: "forest.marble_vs_imp"
npc: "forest"
image: "monster-marble"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:937"
todo: 0
---
While you're moving through the trees, you suddenly hear yelling ahead, followed by a crash and a scream as an imp comes flying at high speed through the foliage and impacts a nearby tree.  The small demon slowly slides down the tree before landing at the base, still.  A moment later, a familiar-looking cow-girl steps through the bushes brandishing a huge two-handed hammer with an angry look on her face.

She goes up to the imp and kicks it once.  Satisfied that the creature isn't moving, she turns around to face you and gives you a smile.  "*Sorry about that, but I prefer to take care of these buggers quickly.  If they get the chance to call on their friends, they can actually become a nuisance.*"  She disappears back into the foliage briefly before reappearing holding two large bundles of logs under her arms, with a fire axe and her hammer strapped to her back.  "*I'm gathering firewood for the farm, as you can see; what brings you to the forest, sweetie?*"  You inform her that you're just exploring.

She gives a wistful sigh. "*I haven't really explored much since getting to the farm.  Between the jobs Whitney gives me, keeping in practice with my hammer, milking to make sure I don't get too full, cooking, and beauty sleep, I don't get a lot of free time to do much else.*"  She sighs again.  "*Well, I need to get this back, so I'll see you later!*"

<<<SCENE>>>
---
id: "forest.big_junk_forest_scene"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:984"
todo: 2
---
Walking along the various paths of the forest, you find yourself increasingly impeded by the bulk of your [$ desc('cock', todo("player.longestCock()"))] dragging along the earth behind you.[if ((cockTotal() == 1))]  As it drags across the grass, twigs, and exposed tree roots, the sensation forces you to imagine the fingers of a giant hand sliding along the head of your [$ cockNoun(cockType(todo("player.longestCock()")))], gently jerking it off.[else][if ((cockTotal() >= 2))]  With all of your [cocks] dragging across the grass, twigs, and exposed tree roots, they begin feeling as if the rough fingers of [$ cockTotal()] different monstrous hands were sliding over each shaft, gently jerking them off.[/if][/if]

[if (!(isTaur()))]The impending erection can't seem to be stopped.  Your sexual frustration forces stiffness into your [cocks], which forces your torso to the ground.  Normally your erection would merely raise itself skyward, but your genitals have grown too large and heavy for your [hips] to hold them aloft.  Instead, you feel your body forcibly pivoting at the hips until your torso is compelled to rest face down atop your [cocks].[if ((biggestTitSize() >= 35))]  Your [chest] hang lewdly off your torso to rest on the twings and dirt, covering up much of the ground to either side of you.  Their immense weight anchors your body, further preventing your torso from lifting itself up.  The rough texture of the bark on various tree roots teases your [nipple]s mercilessly.[/if][if (hasBalls())]  Your [color] [sack] rests beneath your raised [butt].  Your [balls] pulse with the need to release their sperm through your [cocks] and onto the fertile soil of the forest.[/if][if ((vaginaCount() >= 1))]  Your [vag] and [clit] are thoroughly squashed between the bulky flesh where your male genitals protrude from between your hips and the [butt] above.[if ((vaginalWetness(0) >= 4))]  Juices stream from your womanhood and begin pooling on the dirt and twigs beneath you.  The sticky fem-spunk immediately soaks down into the rich soil.[/if][/if][else][if (isTaur())]  The impending erection can't seem to be stopped.  Your sexual frustration forces stiffness into your [cocks], which forces the barrel of your bestial torso to the ground.  Normally your erection would merely hover above the ground in between your legs, but your genitals have grown too large and heavy for your [hips] to hold them aloft.  Instead, you feel your body being forcibly pulled down at your hind legs until your bestial body is resting on top of your [cocks].[if ((biggestTitSize() >= 35))]  Your [chest] pull your human torso forward until it also is forced to face the ground, obscured as it is in boob-flesh.  Your tits rest on the dirt and twigs to either side of you.  Their immense weight anchors you, further preventing any part of your equine body from lifting itself up.  The rough texture of the bark on various tree roots teases your [nipple]s mercilessly.[/if][if (hasBalls())]  Your [skin color][sack] rests beneath your raised [butt].  Your [balls] pulse with the need to release their sperm through your [cocks] and onto the fertile soil of the forest floor.[/if][if ((vaginaCount() >= 1))]  Your [vag] and [clit] are thoroughly squashed between the bulky flesh where your male genitals protrude from between your hips and the [butt] above.[if ((vaginalWetness(0) >= 4))]  A leaf falls from a tree and lands on the wet lips of your cunt, its light touch teasing your sensitive skin.  Like a mare or cow in heat, your juices stream from your womanhood and pool in the dirt and twigs beneath you.[/if][/if][/if][/if]

You realize you are effectively trapped here by your own body.[if ((player.cor < 33))]  Panic slips into your heart as you realize that if any dangerous predator were to find you in this state, you'd be completely defenseless.  You must find a way to regain your mobility immediately![else][if ((player.cor < 66))]  You realize that if any dangerous predator were to find you in this state, you'd be completely defenseless!  You must find a way to regain your mobility... yet there is a certain appeal to imagining how pleasurable it would be for a sexual predator to take advantage of your obscene body.[else]  Your endowments have rendered you completely helpless should any predators find you.  Somewhere in your heart, you find this prospect almost exhilarating.  The idea of being a helpless fucktoy for a wandering beast is unusually inviting to you.  Were it not for the thought that you might starve to death, you'd be incredibly tempted to remain right where you are.[/if][/if][if (todo("player.canFly()"))]  You extend your wings and flap as hard as you can, until at last, you manage to lighten the bulk of your body.  It helps just enough to let you drag your genitals out of the forest and back to camp.  The ordeal takes nearly an hour for you to return and deal with.[else][if (isTaur())]  You struggle and work your multiple legs against the soft dirt.  Your [feet] have consistent trouble finding footing as the ground fails to provide enough leverage to lift your bulk.  You breath in deeply and lean side to side, until eventually, your feet brace against the various roots of the trees around you.  With a crude crawl, your legs manage to shuffle your body and genitals out of the forest and back to camp.[else]  You struggle and push with your [legs] as hard as you can, but it's no use.  You do the only thing you can and begin stroking your [cocks] with as much vigor as you can muster.  Eventually, your body tenses and a light load of jizz erupts from your loins, but the orgasm is truly mild compared to what you need.  You're far too weary from struggling to give yourself the masturbation you truly need, but you continue to try.  Nearly an hour later, [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] has softened enough to allow you to stand again, and you make your way back to camp, still dragging your genitals across the forest floor.[/if][/if][do stat lust += (25 + roll("forest.big_junk_forest_scene#2:0", (player.cor / 5)))][do fx fatigue(5)]

<<<SCENE>>>
---
id: "forest.partsof_alakablam"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1086"
todo: 0
---
As you explore the inner forest you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Alakablam in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Alakablam", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "forest.jojo_encounter"
npc: "forest"
image: null
gates: []
effects: []
choices: [{"label": "Never mind", "goto": "@camp", "if": "((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))"}, {"label": "Yes", "goto": "@ext:acceptJojosApology", "if": "(((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && (((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && ((player.cor < 25)))"}, {"label": "No", "goto": "@ext:refuseJojosApology", "if": "(((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && (((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && ((player.cor < 25)))"}, {"label": "Accept", "goto": "jojo_scene.meditate_in_forest", "if": "(((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && (((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && !((player.cor < 25)))"}, {"label": "Decline", "goto": "@camp", "if": "(((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && (((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && !((player.cor < 25)))"}, {"label": "Meditate", "goto": "jojo_scene.meditate_in_forest", "if": "((((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && !(((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && (((todo(\"JojoScene.monk\") == 1) || (todo(\"JojoScene.monk\") < 0)))) && (status.Infested))"}, {"label": "Purge", "goto": "jojo_scene.worm_removal", "if": "((((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && !(((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && (((todo(\"JojoScene.monk\") == 1) || (todo(\"JojoScene.monk\") < 0)))) && (status.Infested))"}, {"label": "Leave", "goto": "@camp", "if": "((((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && !(((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && (((todo(\"JojoScene.monk\") == 1) || (todo(\"JojoScene.monk\") < 0)))) && (status.Infested))"}, {"label": "Yes", "goto": "jojo_scene.meditate_in_forest", "if": "((((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && !(((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && (((todo(\"JojoScene.monk\") == 1) || (todo(\"JojoScene.monk\") < 0)))) && !(status.Infested))"}, {"label": "No", "goto": "@camp", "if": "((((!((todo(\"SceneLib.alvinaFollower.JojoDevilPurification\") == 1))) && !(((todo(\"JojoScene.monk\") == 0) && !(status.PureCampJojo)))) && (((todo(\"JojoScene.monk\") == 1) || (todo(\"JojoScene.monk\") < 0)))) && !(status.Infested))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1094"
todo: 22
---
[if ((todo("SceneLib.alvinaFollower.JojoDevilPurification") == 1))]As you venture into  the woods you run into jojo who nods at you.[pg]"*So you came after all [name] I was worried you would lose this near impossible battle with yourself. I can sense the pure item. Place it down here and I will prepare for the ceremony.*"[pg]This consumable requires the use of a Legendary artifact. Which artifact will you use?

<u>Available artifacts in inventory:</u>
[else][if (((todo("JojoScene.monk") == 0) && !(status.PureCampJojo)))][if ((player.cor < 25))]Tired of exploring the forest for the moment, you decide to head back to camp.  Not feeling like taking the scenic route, you move to step through some bushes, but immediately your mind registers a yelp.  The instant you move to look at the source of the noise, a white blur smacks you right on your head.[if (((player.tou >= 50) && isBiped()))]  You take a few steps back, momentarily dazed.  Shaking it off, you ready your [weapon] and assume a fighting stance.

[else][if (((player.tou < 50) && !(isBiped())))]The force of the blow knocks you flat on your [ass].  Shaking it off, you immediately climb to your feet and take on a fighting stance.

[else][if (isTaur())]The blow does little more than leave you momentarily dazed but isn’t enough to knock you over.  You shake it off and ready your [weapon] as you assume a fighting stance.

[else]You recoil as you are struck, but the force of the blow does little more than leave you momentarily dazed. You assume a fighting stance, ready to defend yourself.

[/if][/if][/if]To your surprise you are greeted with the visage of a rather surprised mouse.

"*Oh... erm... I’m sorry.  You spooked me,*" he says apologetically, rubbing the back of his neck in embarrassment.

Do you accept his apology?

[else]While marvelling at the strange trees and vegetation of the forest, the bushes ruffle ominously.  A bush seems to explode into a flurry of swirling leaves and movement.  Before you can react you feel your [feet] being swept out from under you, and land hard on your back.

The angry visage of a lithe white mouse gazes down on your prone form with a look of confusion.

"*I'm sorry, I sensed a great deal of corruption, and thought a demon or monster had come to my woods,*" says the mouse, "*Oh, where are my manners!*"

He helps you to your feet and introduces himself as Jojo.  Now that you have a good look at him, it is obvious this mouse is some kind of monk, dressed in robes, holy symbols, and draped with prayer beads.

He smiles knowingly, "*Yes I am a monk, and yes this is a strange place for one such as I... this world was not always this way.  Long ago this world was home to many villages, including my own.  But then the demons came.  I'm not sure if they were summoned, created, or simply a perversion of magic or breeding, but they came swarming out of the mountains to destroy everything in their path.*"

Jojo sighs sadly, "*Enough of my woes.  You are very corrupted.  If you cannot be sufficiently purified you WILL become one of them in time.  Will you let me help you?*"[/if][else][if (((todo("JojoScene.monk") == 1) || (todo("JojoScene.monk") < 0)))][if (status.Infested)]As you approach the serene monk, you see his nose twitch, disturbing his meditation.

"*It seems that the agents of corruption have taken residence within the temple that is your body.*", Jojo says flatly. "*This is a most unfortunate development. There is no reason to despair as there are always ways to fight the corruption. However, great effort will be needed to combat this form of corruption and may leave lasting impressions upon you. If you are ready, we can purge your being of the rogue creatures of lust.*"

[else]Jojo the monk appears before you, robes and soft white fur fluttering in the breeze.  He asks, "*Are you ready for a meditation session?*"[/if][else][if ((todo("JojoScene.monk") >= 2))]You are enjoying a peaceful walk through the woods when Jojo drops out of the trees ahead, [if ((todo("monk") == 2))]his mousey visage twisted into a ferocious snarl.  "YOU!" he screams, launching himself towards you, claws extended.[/if][if ((todo("monk") == 3))]unsteady on his feet, but looking for a fight![/if][if ((todo("monk") == 4))]visibly tenting his robes, but intent on fighting you.[/if][if ((todo("monk") == 5))]panting and nude, his fur rustling in the breeze, a twitching behemoth of a cock pulsing between his legs.[/if][do combat Jojo][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "forest.encounter_tamanis_daughters_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "@ext:fightTamanisDaughters", "if": "(((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0)))"}, {"label": "Fuck Them", "goto": "@ext:fuckYoDaughtersHomie", "if": "((((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0))) && (hasCock()))"}, {"label": "Let Them", "goto": "@ext:legTamanisDaughtersRAEPYou", "if": "((((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0))) && (hasCock()))"}, {"label": "Fight", "goto": "@ext:fightTamanisDaughters", "if": "(!(((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0))))"}, {"label": "Fuck Them", "goto": "@ext:fuckYoDaughtersHomie", "if": "((!(((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0)))) && (hasCock()))"}, {"label": "Let Them", "goto": "@ext:legTamanisDaughtersRAEPYou", "if": "((!(((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0)))) && (hasCock()))"}, {"label": "Play Dumb", "goto": "@ext:playDumbToTamanisDaughters", "if": "((!(((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll(\"forest.encounter_tamanis_daughters_fn#0:0\", 10) == 0)))) && ((flag.TIMES_FUCKED_TAMANIS_DAUGHTERS == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1107"
todo: 4
---
[do flag TIMES_ENCOUNTED_TAMANIS_DAUGHTERS += 1][if (((flag.TIMES_ENCOUNTED_TAMANIS_DAUGHTERS > 0) && (roll("forest.encounter_tamanis_daughters_fn#0:0", 10) == 0)))]While roaming along, you find your path ahead blocked by [$ floor((flag.TAMANI_NUMBER_OF_DAUGHTERS / 3))] goblins.  At the forefront of the mob is Tamani[if ((flag.TAMANI_TIMES_HYPNOTISED >= 10))], your wife[/if].  You realize now that the other goblins must be your daughters.  Another crowd of small women emerges from the bushes, closing in a ring around you, preventing any chance of escape.  The largest of the younger goblin-women steps forwards, her [$ todo("tdCup()")] breasts jiggling, barely contained by the bondage ropes she has tied around herself.  She stops once she's next to her mother and Tamani explains, "*I just can't keep their aching cunts at home anymore!  They're fertile adults now and they're wanting to get some experience with real dicks.  I figured you wouldn't mind helping them out a little.*"

What do you do? (Fight them off, Fuck them willingly, Let them fuck you)[else]While roaming along, you find your path ahead blocked by [$ floor((flag.TAMANI_NUMBER_OF_DAUGHTERS / 3))] goblins.  You [if ((player.weaponName == "fists"))]ready your fists [else]draw your weapon [/if]and glance around evaluating your options.   Another crowd of small women emerges from the bushes, closing in a ring around you, preventing any chance of escape.  The largest of the goblin-women steps forwards, her [$ todo("tdCup()")]-breasts jiggling, barely contained by the bondage ropes she has tied around herself.

[if ((flag.TIMES_FUCKED_TAMANIS_DAUGHTERS == 0))]She calls out, "*We're tired of getting leftovers, so we're coming to the source.  Are you going to give us what we want?*"

[else]She calls out, "*We came back for more cream!  Come on, let's fuck again!*"

It doesn't look like 'no' is a word they understand.  What do you do?</i>[/if][/if]

<<<SCENE>>>
---
id: "forest.tentacle_beast_encounter_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: [{"label": "Continue", "goto": "tentacle_beast_scene.encounter", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_encounter_fn#0:0\", 50))))"}, {"label": "Leave", "goto": "@camp", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_encounter_fn#0:0\", 50))))"}, {"label": "Fight", "goto": "@ext:startTentacleBeastCombat", "if": "((((!(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_encounter_fn#0:0\", 50))))) && !((((((gender() == 0) && (roll(\"forest.tentacle_beast_encounter_fn#2:1\", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))) && !(status.Infested)) && ((player.cor > (50 - player.corruptionTolerance))))"}, {"label": "Submit", "goto": "@ext:tentacleLossRape", "if": "((((!(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.tentacle_beast_encounter_fn#0:0\", 50))))) && !((((((gender() == 0) && (roll(\"forest.tentacle_beast_encounter_fn#2:1\", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))) && !(status.Infested)) && ((player.cor > (50 - player.corruptionTolerance))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1111"
todo: 0
---
[if (((keyItem("Dangerous Plants") >= 0) && ((player.inte / 2) > roll("forest.tentacle_beast_encounter_fn#0:0", 50))))]Using the knowledge contained in your 'Dangerous Plants' book, you determine a tentacle beast's lair is nearby, do you continue?  If not you could return to camp.

[else][if ((((((gender() == 0) && (roll("forest.tentacle_beast_encounter_fn#2:1", 3) == 0)) && !(isNaga())) && !(isTaur())) && !(isGoo())))]You see a massive, shambling form emerge from the underbrush. While first appearing to be a large shrub, it shifts its bulbous mass and reveals a collection of thorny tendrils and cephalopodic limbs. Sensing your presence, it lumbers at you, full speed, tentacles outstretched.

[if (((player.cor > 50) && (player.cor <= 75)))]You debate the merits of running from such a creature, and realize it's now too late to escape.  [/if][if ((player.cor > 75))]You smile and stride forward, welcoming the pleasure you expect from such a monster.  [/if][if ((player.cor < 75))]While you attempt to resist the abomination, its raw muscle mass is too much. [/if]It pins you to the ground easily. You feel slimy tentacles run up and down your groin as the creature searches for whatever gonads it expected you to have. When it realizes that you have neither penis nor vagina, it smartly casts you to the ground in apparent disgust.

"*WHAT THE FUCK IS THIS SHIT?!!*" The creature speaks in an unnervingly human voice.

Completely confused, all you can do is sit there in shock.

"*Where are your naughty bits, goddammit!*" the creature bellows. "*Us tentacle creatures need to FEED!*"

You sheepishly state that you are gender-neutral and have no genitalia.

"*You gotta be shitting me!!*" the monster bellows in contempt. "*Of all the motherfuckers I ambush, it has to be the ONE bastard I can't feed from! What am I supposed to do now, asshole?! I gotta eat!*"At a loss for words, you meekly offer the creature some of your food you have packed for your journey. The creature slaps it out of your hand, almost breaking your wrist.

"*I can't eat that shit!*" roars the abomination. "*Do I look like I have a fucking mouth to chew that with?! NOOOOOO! I feed off dicks and wayward women! Cum and tit milk! YOU have NEITHER!!!*"  The beast slaps you squarely on the ass as if to push you along. "*Get the fuck out of here!*" it screams. "*Get lost, so I can hunt myself a REAL meal!!!*"You walk away from the creature, which hides back in the brush. After you trek a bit, you wonder if what happened really DID happen...[do stat lust += -(5)][else]You see a massive, shambling form emerge from the underbrush.  While it resembles a large shrub, a collection of thorny tendrils and cephalopodic limbs sprout from its bulbous mass.  Sensing your presence, it lumbers at you, full speed, tentacles outstretched.

[if (((player.cor > 50) && (player.cor <= 75)))]You debate the merits of running from such a creature.

[/if][if ((player.cor > 75))]You smile and stride forward, welcoming the pleasure you expect from such a monster.

[/if][if (status.Infested)]It stops itself completely in a moment and twitches, as if sniffing the air, before turning around and disappearing into the underbrush.[else][if ((player.cor > (50 - player.corruptionTolerance)))]Do you joyfully submit or fight back?

[else][if (((roll("forest.tentacle_beast_encounter_fn#4:2", 2) == 0) && (player.level >= 3)))][do combat TentacleBeastRaging][else][do combat TentacleBeast][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "forest.alraune_encounter_fn"
npc: "forest"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@camp", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.alraune_encounter_fn#0:0\", 50))))"}, {"label": "No", "goto": "alraune_scene.alraune_deepwoods", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"forest.alraune_encounter_fn#0:0\", 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1125"
todo: 4
---
[if (((keyItem("Dangerous Plants") >= 0) && ((player.inte / 2) > roll("forest.alraune_encounter_fn#0:0", 50))))]You can smell the thick scent of particularly strong pollen in the air. The book mentioned something about this but you don’t recall exactly what. Do you turn back to camp?

[else][if (isAlraune())][else][if (perk.TransformationImmunityBeeHandmaiden)][else][if (todo("isHalloween()"))]As you wander the area, you come across a rather large pumpkin growing in the forest. You ponder how plants even manage to grow this big to begin with. While you are busy examining it, large vines surge out at you, binding your arms and legs and reeling you toward the pumpkin as it opens up, revealing a beautiful woman with pale orange skin and light green eyes.

"*Boo!!! Trick or treat?! Well you don’t seem very keen on giving me treats, so I guess I will have to collect.*"

There's no way you will let this thing pull you in!

[else]As you wander the forest you come across a rather large flower, easily twice your size. You ponder how plants even manage to grow this big even on Mareth. The flower has pink petals and a pitcher-like center. While you are busy examining it, several large vines surge out at you, binding your arms and legs and reeling you toward the flower as it opens up, revealing a beautiful woman with light green skin and deep green eyes.

"*Mmmmmm such a nice catch... Come closer into my pitcher.*"

There's no way you will let this thing pull you in!

[/if][do combat Alraune][/if][/if][/if]

<<<SCENE>>>
---
id: "forest.liliraune_ingrediant_event"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1138"
todo: 0
---
You spot a weird looking flower on a patch of grass that is ripe with corruption. It looks pretty normal save for it having two pistils instead of just one. You feel oddly drawn to it, deciding to bag it just in case.

[do fx takeItem("STRFLOW")]

<<<SCENE>>>
---
id: "forest.discover_deepwoods"
npc: "forest"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Forest.as:1143"
todo: 1
---
After exploring the forest so many times, you decide to really push it, and plunge deeper and deeper into the woods.  The further you go the darker it gets, but you courageously press on.  The plant-life changes too, and you spot more and more lichens and fungi, many of which are luminescent.  Finally, a wall of tree-trunks as wide as houses blocks your progress.  There is a knot-hole like opening in the center, and a small sign marking it as the entrance to the 'Deepwoods'.  You don't press on for now, but you could easily find your way back to explore the Deepwoods.

**Deepwoods exploration unlocked!**

<<<SCENE>>>
---
id: "glacial_rift.discover"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:45"
todo: 1
---
You walk for some time, roaming the tundra. As you progress, a cool breeze suddenly brushes your cheek, steadily increasing in intensity and power until your clothes are whipping around your body in a frenzy. Every gust of wind seems to steal away part of your strength, the cool breeze having transformed into a veritable arctic gale. You wrap your arms around yourself tightly, shivering fiercely despite yourself as the dirt slowly turns to white; soon you’re crunching through actual snow, thick enough to make you stumble with every other step. You come to a stop suddenly as the ground before you gives way to a grand ocean, many parts of it frozen in great crystal islands larger than any city.

**You've discovered the Glacial Rift!**

<<<SCENE>>>
---
id: "glacial_rift.encounter_nothing"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:252"
todo: 3
---
You spend an hour trudging through the bleak and bitingly cold glaciers but you don’t find anything interesting. [if (todo("player.canTrain('tou', player.trainStatCap('tou', 50))"))]But on your way back you feel you're a little more used to traveling through this harsh area.[do fx trainStat("tou", 1, todo("player.trainStatCap('tou', 50)"))][/if][do stat tou += 0.5]

<<<SCENE>>>
---
id: "glacial_rift.encounter_chest"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:263"
todo: 6
---
[if ((keyItem("Camp - Ornate Chest") < 0))]While you're minding your own business, you spot an ornately-decorated chest somewhat buried in the snow. You walk on the snowy grounds you finally reach the chest. As you open the chest, you find [$ todo("String(gemsFound)")] gems inside the chest! You pocket the gems and haul the chest home. It looks nice and would make a good storage.[do fx createKeyItem("Camp - Ornate Chest", 0, 0, 0, 0)][do stat gems += (400 + roll("glacial_rift.encounter_chest#0:0", 400))]

**You now have [$ todo("inventory.itemStorageDirectGet().length")] storage item slots at camp.**[else][if ((roll("glacial_rift.encounter_chest#3:1", 2) == 0))]You find a big amount of stone rubble in the rift and begin to harvest them for your constructions. [if ((fn("ember_scene.followerEmber") || fn("kiha_follower.followerKiha")))][if ((fn("ember_scene.followerEmber") && fn("kiha_follower.followerKiha")))]Kiha and Ember[else][if (fn("ember_scene.followerEmber"))]Ember[if (fn("kiha_follower.followerKiha"))] and [/if][else]Kiha[/if][/if] assist you into bringing as many as possible back to camp. [/if][else]As you wander the rift your foot hits something burrowed under the snow. It is a treasure chest and it looks packed to the brim.

 Inside was [$ todo("String(gemsFound)")] gems! [do stat gems += (40 + roll("glacial_rift.encounter_chest#5:2", 160))][/if][/if]

<<<SCENE>>>
---
id: "glacial_rift.encounter_item"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:301"
todo: 0
---
[if ((roll("glacial_rift.encounter_item#0:0", 2) == 0))]As you cross one of the floating ice sheets that make up the bulk of the rift, your eyes are drawn to a bright glint amidst the white backdrop.  As you eagerly approach the gleam, you discover a single tiny spire of ice, jutting from the surrounding snow.  You pluck it gently from the ground, give it a quick glance over and, satisfied that it won’t try and kill you, drop it in your bag. [do fx takeItem("ICICLE_")][do goto @camp][else][if ((roll("glacial_rift.encounter_item#0:0", 2) == 1))]As you make your way across the icy wastes, you notice a small corked ivory horns half-buried under the snow, filled with a thick sweet-looking liquor. You stop and dig it up, sniffing curiously at the liquid. The scent reminds you of the honey secreted by the bee-girls of Mareth, though with hints of alcohol and... something else. You place the horns of mead in your bag and continue on your way. [do fx takeItem("GODMEAD")][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "glacial_rift.encounter_valeria"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "glacial_rift.fight_valeria"}, {"label": "Submit", "goto": "valeria_scene.pc_wins_valeria_spar_defeat"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:318"
todo: 0
---
[do flag VALERIA_FOUND_IN_GLACIAL_RIFT = 1]As you make your way across the Rift's icy extremities, you hear a metallic CLANK CLANK approaching through the snow flurries. You turn in time to see a suit of plated mail charging toward you, its helm and limbs filled with bright blue goo. It skids to a stop a few yards away, a greatsword forming from the goo of its hand. A beautiful, feminine face appears beneath the armor’s visor grinning at you. You suddenly recognize her face!

"*This is my territory!*" she shouts, bringing her two-handed sword to bare. "*You’ll give me your fluids, or I’ll take them.*"

<<<SCENE>>>
---
id: "glacial_rift.encounter_golems"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:333"
todo: 1
---
As you take a stroll, out of the nearby glaciers emerge a group of golems. Looks like you have encountered some true ice golems! You ready your [weapon] for a fight![if ((!(player.headJewelry) == "SKIGOGG"))][do fx createStatusEffect("Snowstorms", 0, 0, 0, 0)][/if][if ((todo("player.countMiscJewelry(miscjewelries.SNOWBOA)") == 0))][do fx createStatusEffect("Snow", 0, 0, 0, 0)][/if][if (!(perk.ColdAffinity))][do fx createStatusEffect("SubZeroConditions", 0, 0, 0, 0)][/if][do combat GolemsTrueIce]

<<<SCENE>>>
---
id: "glacial_rift.encounter_winter_wolf"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:340"
todo: 1
---
A titanic howling sound is heard nearby as an enormous shape jump off a nearby cliff into the snow right in front of you. As the flying snow clear off you see a wolf of immaculate pelt and size bordering the absurd. You likely accidentally stepped into its hunting territory and to clearly show its displeasure the ten feet tall monster growl at you showing its dagger-like teeth then start running in your direction howling what sounds to be a challenge.

[if ((!(player.headJewelry) == "SKIGOGG"))][do fx createStatusEffect("Snowstorms", 0, 0, 0, 0)][/if][if ((todo("player.countMiscJewelry(miscjewelries.SNOWBOA)") == 0))][do fx createStatusEffect("Snow", 0, 0, 0, 0)][/if][if (!(perk.ColdAffinity))][do fx createStatusEffect("SubZeroConditions", 0, 0, 0, 0)][/if][do combat WinterWolf]

<<<SCENE>>>
---
id: "glacial_rift.encounter_frost_giant"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:348"
todo: 1
---
You wander the frozen landscape of the Rift, frozen rocks, frosted hills and forested mountains your only landmarks. As you cross the peak of a rather large, lightly forested hill, you come face to gigantic face with a Frost Giant! He belches fiercely at you and you tumble back down the hill. He mostly steps over it as you come to your senses. You quickly draw your [weapon] and withdraw from the hill to prepare for battle.

[if ((!(player.headJewelry) == "SKIGOGG"))][do fx createStatusEffect("Snowstorms", 0, 0, 0, 0)][/if][if ((todo("player.countMiscJewelry(miscjewelries.SNOWBOA)") == 0))][do fx createStatusEffect("Snow", 0, 0, 0, 0)][/if][if (!(perk.ColdAffinity))][do fx createStatusEffect("SubZeroConditions", 0, 0, 0, 0)][/if][do combat FrostGiant]

<<<SCENE>>>
---
id: "glacial_rift.encounter_yeti"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: [{"label": "Snu-Snu", "goto": "@ext:SnuSnu", "if": "(((isRace(\"YETI\", 1) && hasVagina()) && (player.femininity > 40)))"}, {"label": "No", "goto": "@ext:NoSnuSnu", "if": "(((isRace(\"YETI\", 1) && hasVagina()) && (player.femininity > 40)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:355"
todo: 1
---
You grow tired trudging through the hard-packed snow under you, shielding your face with an arm as the wind lashes against you, slowing your progress. The whistle of the wind rings in your ears, only broken with the dull crunch of snow compacting underfoot. You can’t help but regret wandering into this storm and wish for shelter and warmth. Your body freezes at the sound of a loud crack, and turning your head to see the source of the noise, you notice too late that your lower body is sinking in the snow floor. You flail your limbs as your body is swept under by the moving snow, and you feel yourself sliding down some sort of shaft: it’s too dark to see where you are going. With a thump, you come to a stop.

[if ((flag.MET_YETI_FIRST_TIME <= 0))]Quickly wiping the snow off your body, you take in your surroundings. There are torches overhead that provide light and a small amount of warmth, making the ice cavern almost beautiful to be in, the light reflecting and shimmering off the polished ice walls, ceiling, and large icicles. There are a number of holes like the one you must have came out of, like a network of chutes that all lead to your location. You are surprised to find something under you, a large pile of white furs broke your fall. Though you are unnerved to find a large collection of bones lining the sides of the ice cavern, all white like snow, cleaned to a shine. Taking all this in, it’s obvious you are in someone’s or something’s residence. [if (flag.SILLY_MODE_ENABLE_FLAG)]You notice the bodies of a number of strange, bipedal horse-like creatures, all covered in thick white fur hanging from the nearby wall; laying beneath one is a strange metallic cylinder, not unlike a sword hilt, that gives off a strange, soft heat. [/if]You brush off the snow and get to your feet, turning your head as you notice a passageway.

[do flag MET_YETI_FIRST_TIME = 1][else]Taking in the familiar surroundings, you realize you must have fallen through one of those chutes again. You begin to wonder if they are for the Yeti’s use, or if they are meant to bring in unsuspecting travelers. A meal delivery service set up with their limited ice magic? You shake off the snow on you and get to your feet. Looking to the passage, sure enough shadows dance along the walls as the thumps reach your ears.

[/if]Hearing a thunderous roar, you ready yourself for a fight[if ((player.weaponName != "fists"))], holding your [weapon] at the ready[/if][if (((isRace("YETI", 1) && hasVagina()) && (player.femininity > 40)))]. A massive hulking creature barrels around the corner and sets its gaze on you, its clawed hands and feet launching its body over the iced caverns with ease as you stare the beast down. The white blur of an ice yeti heads for you but stops his charge midway, curious.[if ((flag.MET_YETI_FIRST_TIME == 1))] Looks like this tough male mistook you for something else and aware of his mistake has already started softening his stance.

[else] To your surprise the thing you at first identified as a stupid beast speaks up.

[do flag MET_YETI_FIRST_TIME = 1][/if]"*Thought some other dumb intruder got in home but me lucky today, female must've come here by accident so will patch roof later. Female alone, no male scent on her so may forgive intrusion and let out if snu-snu. No fun in days and gal look like could use warmth.*"

He makes you what you imagine and know instinctively is a seductive yet fanged smile, offering his massive hand forward in invitation. This here is yeti courtship if you've seen one before. You have to admit that by yeti standards this guy is quite handsome. How are you going to handle him? [else]. A massive hulking creature barrels around the corner and sets its gaze on you, its clawed hands and feet launching its body over the iced caverns with ease as you stare the beast down. The white blur of an ice yeti attacks you![if ((!(player.headJewelry) == "SKIGOGG"))][do fx createStatusEffect("Snowstorms", 0, 0, 0, 0)][/if][if ((todo("player.countMiscJewelry(miscjewelries.SNOWBOA)") == 0))][do fx createStatusEffect("Snow", 0, 0, 0, 0)][/if][if (!(perk.ColdAffinity))][do fx createStatusEffect("SubZeroConditions", 0, 0, 0, 0)][/if][do combat Yeti][/if]

<<<SCENE>>>
---
id: "glacial_rift.sub_zero_conditions_tick"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:386"
todo: 0
---
Cold environment slowly seeps into your body. [do fx takeIceDamage(round(((0.05 * 2) * maxHP())), true)]

<<<SCENE>>>
---
id: "glacial_rift.fight_valeria"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:396"
todo: 1
---
You ready your [weapon] for a fight![if ((!(player.headJewelry) == "SKIGOGG"))][do fx createStatusEffect("Snowstorms", 0, 0, 0, 0)][/if][if ((todo("player.countMiscJewelry(miscjewelries.SNOWBOA)") == 0))][do fx createStatusEffect("Snow", 0, 0, 0, 0)][/if][if (!(perk.ColdAffinity))][do fx createStatusEffect("SubZeroConditions", 0, 0, 0, 0)][/if][do combat Valeria]

<<<SCENE>>>
---
id: "glacial_rift.fenrir_ruined_shrine"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: [{"label": "Take It", "goto": "glacial_rift.put_the_collar", "if": "((flag.FENRIR_COLLAR == 2))"}, {"label": "Leave", "goto": "glacial_rift.leave_shrine", "if": "((flag.FENRIR_COLLAR == 2))"}, {"label": "Take It", "goto": "glacial_rift.put_the_collar", "if": "((!((flag.FENRIR_COLLAR == 2))) && ((flag.FENRIR_COLLAR == 1)))"}, {"label": "Leave", "goto": "glacial_rift.leave_shrine", "if": "((!((flag.FENRIR_COLLAR == 2))) && ((flag.FENRIR_COLLAR == 1)))"}, {"label": "Wear It", "goto": "glacial_rift.put_the_collar", "if": "((!((flag.FENRIR_COLLAR == 2))) && !((flag.FENRIR_COLLAR == 1)))"}, {"label": "Leave", "goto": "glacial_rift.leave_shrine", "if": "((!((flag.FENRIR_COLLAR == 2))) && !((flag.FENRIR_COLLAR == 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:403"
todo: 0
---
[if ((flag.FENRIR_COLLAR == 2))]Once more you are drawn into the Temple of Fenrir, and the collar stands before you on Fenrir's petrified form. The god does not speak, but you feel him watching you, silently posing his dreadful question again.

Will you take the collar and inherit the dark god's will, or will you refuse, for now?

[else][if ((flag.FENRIR_COLLAR == 1))]Wandering the Glacial Rift you find yourself drawn once more to the ruins of the Temple of Fenrir. You enter it again, drawn by the thread of Urdr, and the menacing voice of Fenrir echoes in your mind.

"*Welcome, feeble one. You see my words were true, as they always are. Shall you reconsider my offer? So long as you bear the shape of my fallen children the choice shall remain open to you.*"

The chained collar still sits around the neck of Fenrir's petrified form. Will you take the collar and inherit the dark god's will, or will you refuse, for now?

[do flag FENRIR_COLLAR += 1][else]As you explore the frigid wasteland at the foot of the icy mountains, you realize that for the last few minutes your steps have been guided by something; not a smell of the kind you've found so vibrantly part of your new lupine awareness, but some sort of call that reaches similarly into you and pulls you onward with the weight of destiny, or doom. You attempt to redirect yourself several times, but somehow the minute your mind wanders again from conscious resistance you find yourself facing the same way again, and after a time you give up, submitting yourself to the mysterious attraction and whatever awaits you at its source.

Cresting a small hill, the ice beneath you suddenly cracks, and you tumble down a steep slope; fortunately you come to rest without harm, and when you regain your footing you find yourself at the bottom of a small well in the ice. The air here is clear, cold, and still; you can see the perpetual ice-storm blowing dozens of feet above your head, obscuring your view of the sky and the mountains, but straight ahead you can see clear to the other side of the depression, hundreds of feet. There, standing from the frozen ground in ghastly relief you can see a ruined building. In fact, you can see little else; your eyes are drawn magnetically to it, and before you even gather your thoughts you are standing nearly at the threshold, your feet having carried you there on their own. It is a building of gray stone, with cruel, brutal lines, as if the twisted peak of an unclimbable mountain were snapped off by a malevolent giant and placed here in the realm of the earthbound as a mockery, or a warning. A yawning archway, symmetrical and carved with an unfamiliar, harshly angular script opens into darkness, and you step inside.

Somehow, beyond the forbidding entryway the interior is not dark; or perhaps your eyes have somehow adjusted to the gloom. There is only one way forward, and you follow the smooth, stone passage into a great gallery, much larger than the structure's appearance would have indicated; perhaps you have descended and are underneath the frozen surface? Certainly the walls appear coated with a thick layer of ice-cold enough to have acquired dust, and a muted, chilly luminescence drifts down from the ceiling, making it difficult to tell exactly how high the room goes. The floor, too, is coated in ice, but some feet below you can see a stone floor, gouged and cracked from some terrible movement of the earth, or perhaps some other violence of similar power. Carved pillars of stone stretch up around the perimeter, some shattered similarly to the floor.

At the far end of the room there is a statue of pale, faintly marbled stone carven in the shape of a wolf. Or, not *a* wolf, surely *the* wolf, you think; the form of all that is lupine. Its lips are parted and peeled in a feral snarl, revealing sharp fangs that seem dripping with hunger even in this lifeless form. Its eyes are open and focused forward with all the intensity of the most terrifying predator, and draw you in with shuddering magnetism despite being only a shape carved in the statue's surface. Its lean, haggard, but ruggedly muscled form is half-turned sideways, as if it were circling you, cutting off any escape, and ready to pounce on your exhausted spirit. You approach it in a mixture of fear and reverence; something in your wolfish instincts resonates to this terrible form, and you approach it despite your misgivings.

The only part of the statue not carved of the same pale stone is a great collar of black leather, lined with great white spikes jutting outward, each several inches long, wickedly sharp, and scored with runes similar to those lining the entrance of this place and the pillars. Thick chains trail down from it, anchoring the wolf's neck to something below the ice; glancing down, you realize the raised bed of stone on which the statue sits is really the top of an imposing dais or altar. Moved by a strange impulse to reach out and touch the collar.



"*Hold, feeble one!*" A voice, seemingly without source, cuts through your body like a chill wind. It sounds infinitely distant, but somehow all around you, and something in its quality suggests the same curled-back, snarling lips and knife-like fangs of the gaping mouth in front of you.

You stop your paw, unable to resist the command; the voice takes hold of your body from the inside-out, nearly driving your own will and consciousness from you. By an intense act of will you keep yourself conscious enough to listen as the voice continues its icy proclamation."*Full many ages has it been since aught but ghosts trod these cursed, forbidden halls. You, mortal, you are of the tribe of men, yet by some magic you wear the form of my lost children, long scattered and reduced to mere beasts. Willingly, it would seem; I smell no geas upon you. What drew you to my prison, my grave? Speak, I command you, and do not remain silent, for I am Fenrir!*"

You speak, and do not remain silent, humbly introducing yourself and explaining your quest to free Mareth of its demonic oppressors. Fenrir's voice does not interrupt you, yet you feel the pressure of his judgment against your body all the same. When you have finished your explanation, Fenrir gives a scornful chuckle.

"*Heh heh heh... to think, those who came after I slaughtered my ancient enemies, to rebuild the ruins of the old world, who feared my strength yet were strong enough to chain me here for all their age, have fallen so far as to fear mere vermin? These false immortals, cursed bodies kept alive only by the loss of that which would carry them beyond death? Would a great warrior cast away his weapons and save his life at the cost of his lasting glory? What poets would sing of him, save in mockery, until his very name were a shape of laughter? Would not his fall rob even his children of that which would grant them immortality? Such fools could be a threat only to the weakest of the weak. Ha ha ha... HAAA HAAAAA HAAAAAAAA!*"

You shudder at the malice dripping from the voice's cruel, vindictive speech, and the harsh, mocking laughter with which he dismisses all the pain and suffering you've seen during your travels. Yet, somehow, you also find it attractive; surely this is the voice of true strength, laughing at the weak and their struggles? You ask the voice who it really is. Is the wolf on the alter him? You have not heard the name Fenrir before, in any of the stories from your own world nor here in Mareth.

"*It is no surprise that the usurpers have buried my name, as they buried my prison, terrified as they were of my prowess. Know this, feeble one: I am Fenrir! The Deadly Bite of Winter's Chill, Son of Giants, the God-Beast most feared by the Aesir behind the All-Devouring Serpent himself. At the last I swallowed the Sun and plunged the world of men into eternal darkness, and proved the bane of the Chief of the Aesir, whose one eye could not follow my speed nor his magical spear find my hide. With his blood I whetted my appetite for death, and on death did I feast until nought remained, and the world went silent save for my howling, until the usurpers arose to begin the great cycle anew.*

Somehow despite the obvious boasts coming from the voice, which seems to crawl into your skin and dance up your spine with cold claws until you are left rattling with a cold that your fur cannot protect you from, you are left with absolutely no doubt that every word it speaks is the ungarnished truth. Surely you have uncovered an ancient evil that must not be released upon the world? You turn to leave, but the voice commands you once more.

"*Halt, mortal. I am not finished.*" Once more you obey despite yourself; again it is all you can manage just to keep your mind mostly in charge of your body. The voice continues. "*What I have spoken is true, but it is also true that my confinement has done what no god's spear or ancient warrior's blade could do, and my true strength has waned far from what it was. I will never again take form in this world, even if you were to release me from Gleipnir, this cursed chain forged of the sound of cat's silent steps and other falsities, against which I am powerless. But... I could let the last of my power into those chains, and the collar that binds me. Those you could take, and inherit my will and my power; you could unleash the wild howl of winter across this world once more, and sweep the Demons you so fear away like the last leaves of autumn before the blizzard! Come, will you take my offer? My power, the power of a god, yours to command?*"

You ask if this would not mean his death.

"*Ha ha ha! Fool! I am a god! I fear no death, for my being lies in my power, not in my thoughts, memory, or shape. Those can pass away into the forgotten past, yet if my power continues to shape the world whoever wields it will be but writing the new chapter of my saga, and their deeds will carry me forward into the immortal future. But I am not my father; no weaver of pleasant lies or cunning traps am I. My power is in strength, cruelty, the ferocity of the hunter who tears the throat of its prey from the front. See what is before you with my eyes, and decide for yourself what you wish to do. I will not trick you or force you; an unwilling vessel for my power would write but a poor tale to glorify me.*"

With a rush of cold you feel something take hold of your body, and suddenly you see the wolf statue, the collar, and the chain in front of you with eyes that understand. The wolf statue seems blurred, overlaid with itself in a wavering fashion, and you realize that, far from a statue, it is truly all that remains of Fenrir as he once was; his spirit weakly clings to it but cannot shake free of the chains that bind him.

The chain glows with a ghostly, pale light, and it is nearly transparent; what looked to your mortal eyes like heavy metal links now looks more like rings of air coated in thinly laid spidersilk. Surely they must be light as a feather, weightless, yet you understand that it is their very ephemerality that makes them strong: how can you break what never held together in the first place? You cannot grapple with smoke, so what if smoke grappled with you? You shudder at the thought of being bound with those chains. The spikes on the collar with their runic carvings you can now read and understand; they are curses of finality, of inescapability. You know that once you put on that collar your fate will be irrevocably changed. There will be no going back from this decision. And yet, for all that, you see, or at least feel, the sheer vastness of the power you are being offered. It is a violent, cruel power; the power to destroy, to devour, to drive the life and light from the world. You doubt that your use of that power can lead to a truly happy end... and yet, you can easily see Lethice and her Demon army scattering before it, so vast is its potential even in this diminshed state.

You hear Fenrir's voice chuckle one more time as he tempts you, yet you do not doubt that what you have seen is the truth of the matter. Will you assume the mantle of the evil god of winter and darkness, or will you retain what is left of your humanity?

[/if][/if]

<<<SCENE>>>
---
id: "glacial_rift.put_the_collar"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:444"
todo: 4
---
Moving with the weight of destiny, you pull on the chains where they emerge from the icy floor. Strangely, they break easily in your hands, shattering like the shell of ice over a frozen puddle, then hanging limply from the collar. Fenrir remains silent, but you feel his presence pounding with expectation as you approach the statue's gaping mouth to pull the collar over it. You try to remove the chains, but for whatever reason what remains of them feels as unyielding as the hardest steel, even though they are, as you expected, nearly weightless. The collar is supple even after however many hundreds or thousands of years it has sat in this frozen, forgotten place, and it slips over the wolf's head easily, as if its size were a matter of context. Indeed, as you slip it over your own head in your final act of acceptance of the dark god's offer, you find that once it is around your neck it fits you as if it were made for you, and by no effort can you get it back off again. You will not be removing this collar, perhaps ever.

"*IT IS DONE!!!!!*" echoes Fenrir's voice, with such force that patches of ice on the walls and floor around you begin to shatter and crumble. The room trembles ominously, and you run quickly to the exit, the rumbling increasing in intensity behind you. Something prevents you from looking back, but you strongly suspect that no one, mortal or otherwise, will be entering that chamber ever again.

You feel power flowing into your limbs and, somehow, into your soul. The black god speaks up once more. "*So you see, I spoke no lie to you, feeble one... no, little godling. You shall not hear my voice again; henceforth your voice shall be the voice of Fenrir, bringing terror to the weak, drawing to fierce battle the courageous who dare stand against you. You shall write the story of my glory for the new age, and ages to come. Rejoice, godling, **you are the Fenrir**. Go forth and hunt, and taste deeply of death. With my last words I give you my blessing, before I pass beyond time and memory: your enemies shall know the bite of winter's chill.*"

Fenrir's last act, or the old god's last act, is a mighty howl that surely must echo across all of the Glacial Rift and beyond; you see the mountaintops shaking and hear the sound of a hundred avalanches as the dread sound disturbs the frozen peace of this place; and then, like a passing dream, it is gone, and you hear no more. Then you feel many strange sensations hit you all at once, beginning with your eyes, which suddenly begin to freeze over in an amazingly painful way. You try to blink, to rub them, to claw the ice away, but nothing works, and you collapse to your knees howling in agony until suddenly the pain ceases, and once more you can see and blink. Your eyes still feel cold, but the sensation no longer registers as pain, as if it were your natural state. **You now have glowing icy eyes!**

The feeling then sprouts along the back of your neck and down your spine, and you pitch forward in simliar agony as you feel something pierce through your skin outward, freezing and burning its way out and down all the way to the base of your lupine tail. Once more you howl in pain, then once more the pain abruptly ceases, but not the feeling of the cold. Indeed, you notice that even the cold of the air and the frozen ground no longer feel painful; they feel comfortable, in fact. The chill air is bracing and energizing, and you are filled with the urge to race forward and chase, corner, bite, devour, kill. The frozen wastes of the world belong to **you**. They are **your** hunting ground, **your** kingdom, and let all who dare to trespass fear your wrath! **Your back is now covered with sharp ice spike constantly cooling the air around you and protecting you from the cold. (Gained Frozen Waste and Cold Mastery perks)**

Then, suddenly, you feel even the warmth inside your own body die out, replaced by a creeping chill that starts at your extremities and creeps inward, killing the heat of life, the palpable kindness of living warmth, and replacing it with the cruel chill of the dead, still air of a lightless winter night. As it spreads up your torso something forces its way up and out, and you howl one last time, not in pain but in exultation, and the very air before you stills its movement as your voice saps the life and warmth from it. **You can now use Freezing Breath and Frostbite.**

With a new sense of purpose and the thrill of the coming hunt you return to your camp. Let Lethice and her Demons tremble in the cold of the coming winter; Mareth has something far greater to fear now. Your ice will spread and cover the world of the living until all know and shiver at the name of **Fenrir**.

[do fx createPerk("ColdMastery", 0, 0, 0, 0)][do fx createPerk("FreezingBreath", 0, 0, 0, 0)][do fx createPerk("FromTheFrozenWaste", 0, 0, 0, 0)][do fx createPerk("FenrirSpikedCollar", 0, 0, 0, 0)][do fx createKeyItem("Gleipnir Collar", 0, 0, 0, 0)][do stat cor += 100]

<<<SCENE>>>
---
id: "glacial_rift.leave_shrine"
npc: "glacial_rift"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/GlacialRift.as:465"
todo: 0
---
[if ((flag.FENRIR_COLLAR == 1))]You turn to leave, still refusing Fenrir's offer. His voice echoes softly behind you. "*Until next time, feeble one. May you live until the thread of Urdr draws you here once more.*"[else][if ((flag.FENRIR_COLLAR < 1))]This seems like a bad idea. You don't doubt that the dark god has shown you the truth, but you've come this far without making choices you can't take back, and this choice in particular doesn't feel like the place to start. You return your paw to your side and move to leave the cavern, and Fenrir's voice echoes around you one more time.

"*Your choice is your own, feeble one. I speak the truth; I shall not force you. You will be a fitting vessel for my power only if you take it willingly, and knowing full well what it entails. Until you decide differently I will wait here, patiently. But know this: it was the weight of Urdr's thread that brought you to this place, and you may find resisting it as hard a burden as the one you already bear. Make no mistake, so long as you bear the shape of my scattered children we will meet here again, and you will have to choose once more.*"

On these words Fenrir falls silent again as you make your way back to your camp.[do flag FENRIR_COLLAR = 1][/if][/if]

<<<SCENE>>>
---
id: "high_mountains.discover"
npc: "high_mountains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/HighMountains.as:161"
todo: 1
---
While exploring the mountain, you come across a relatively safe way to get at its higher reaches.  You judge that with this route you'll be able to get about two thirds of the way up the mountain.  With your newfound discovery fresh in your mind, you return to camp.

(**High Mountain exploration location unlocked!**)

<<<SCENE>>>
---
id: "high_mountains.cave_scene"
npc: "high_mountains"
image: null
gates: []
effects: []
choices: [{"label": "Gryphon", "goto": "high_mountains.cave_scene_gryphon", "if": "(!(!(isRace(\"AVIAN\", 1))))"}, {"label": "Peacock", "goto": "high_mountains.cave_scene_peacock", "if": "(!(!(isRace(\"AVIAN\", 1))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/HighMountains.as:187"
todo: 0
---
Wandering once more around the rocky cliffs on the higher area of the mountains, you find yourself increasingly bores, as you spend the most of the hour tossing aside pebbles and rocks that fell on the path, or crushing the solidified snow with your footwear.

On the middle of your careless, and surprisingly peaceful stroll, you happen to find an alcove carved on the cliff’s stone. It’s not very big, maybe three or four feet tall, five feet wide and two feet deep, resting one feet above the path ground, so you’re forced to get on your knees to examine it better.

The alcove itself is seemingly empty, though after a better examination, the back has engraved on the cliff rock a long, detailed inscription. Sadly, you can’t get a word from it, since it’s written in a strange, old language that’s doesn’t barely resemble anything that you’ve found in Mareth. Carved on each side there area stylized figures of avian creatures, the most noticeable ones being a gryphon with the wings spread, and in the other side, a peacock doing the same with its tail. As you put your hands on them, you notice a that a shape vaguely resembling a hand forming in the floor of the alcove.

Tentatively you put one hand on place[if (!(isRace("AVIAN", 1)))], but absolutely nothing happens. Maybe the magic or whatever that thing was supposed to do stopped working long ago? In any case, you had enough looking for a while, and since you’re not getting anything useful from there, you resume your walk.

[else] and gasp in surprise as the figures depicting the creatures at the sides of the alcove recede as you do so, leaving in place two smaller alcoves with two statuettes on them.

The first one, made on brass and bronze, depicts a fierce looking gryphon in an assault stance. Every bit of the artifact emanates an unnatural strength. On the other side, a statue made of alabaster and ruby gemstones is shaped as a graceful peacock. Strangely, besides being pretty, the way it’s crafted gives you a weird, mystic feel.

You try to grab both, but as soon as you put your hands in one of them, the alcove with the other starts closing. Seems like you’ll have only one choice here.

[/if]

<<<SCENE>>>
---
id: "high_mountains.cave_scene_gryphon"
npc: "high_mountains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/HighMountains.as:207"
todo: 0
---
Picking the brass-forged statuette, you immediately feel how its energy rushes through your avian body, invigorating it with an unknown force. Carefully putting it on your bag, you see how the other one is stored away by the hidden mechanism.

With nothing useful left to you here, you resume your walk and return to your camp with the gryphon idol on your bag.

[do fx createKeyItem("Gryphon Statuette", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "high_mountains.cave_scene_peacock"
npc: "high_mountains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/HighMountains.as:214"
todo: 0
---
Picking the alabaster statuette, you immediately feel how its energy rushes through your avian body, invigorating it with an unknown force. Carefully putting it on your bag, you see how the other one is stored away by the hidden mechanism.

With nothing useful left to you here, you resume your walk and return to your camp with the peacock idol on your bag.

[do fx createKeyItem("Peacock Statuette", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "high_mountains.explore_high_mountain"
npc: "high_mountains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/HighMountains.as:169"
todo: 7
---


<<<SCENE>>>
---
id: "jungle.explore_jungle"
npc: "jungle"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Jungle.as:37"
todo: 1
---


<<<SCENE>>>
---
id: "lake.discover"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:42"
todo: 1
---
Your wanderings take you far and wide across the barren wasteland that surrounds the portal, until the smell of humidity and fresh water alerts you to the nearby lake.  With a few quick strides, you find a lake so massive that the distant shore cannot be seen.  Grass and a few sparse trees grow all around it.

**You've discovered the Lake!**

<<<SCENE>>>
---
id: "lake.green_slime"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:376"
todo: 1
---
[do flag TIMES_MET_OOZE += 1][if ((player.inte >= 25))]A soft shuffling sound catches your attention and you turn around, spotting an amorphous green mass sliding towards you!  Realizing it's been spotted, the ooze's mass surges upwards into a humanoid form with thick arms and wide shoulders.  The beast surges forward to attack![do combat GreenSlime][if ((flag.FACTORY_SHUTDOWN == 1))]

**You are amazed to encounter a slime creature with the factory shut down - most of them have disappeared.**[/if][else][if ((player.spe >= 30))]You feel something moist brush the back of your ankle and instinctively jump forward and roll, coming up to face whatever it is behind you.  The nearly silent, amorphous green slime that was at your feet surges vertically, its upper body taking the form of a humanoid with thick arms and wide shoulders, which attacks![do combat GreenSlime][if ((flag.FACTORY_SHUTDOWN == 1))]

**You are amazed to encounter a slime creature with the factory shut down - most of them have disappeared.**[/if][else][if ((player.str >= 40))]Without warning, you feel something moist and spongy wrap around your ankle, nearly pulling you off balance.  With a ferocious tug, you pull yourself free and turn to face your assailant.  It is a large green ooze that surges upwards to take the form of humanoid with wide shoulders and massive arms.  It shudders for a moment, and its featureless face shifts into a green version of your own! The sight gives you pause for a moment, and the creature strikes![if ((flag.FACTORY_SHUTDOWN == 1))]

**You are amazed to encounter a slime creature with the factory shut down - most of them have disappeared.**[/if][do combat GreenSlime]

[else]Without warning, you feel something moist and spongy wrap around your ankle, pulling you off balance!  You turn and try to pull your leg away, struggling against a large green ooze for a moment before your foot comes away with a *schlorp* and a thin coating of green fluid.  The rest of the ooze rises to tower over you, forming a massive green humanoid torso with hugely muscled arms and wide shoulders.  Adrenaline rushes into your body as you prepare for combat, and you feel your heart skip a beat as your libido begins to kick up as well![if ((flag.FACTORY_SHUTDOWN == 1))]

**You are amazed to encounter a slime creature with the factory shut down - most of them have disappeared.**[/if][do stat lib += 1][do stat lust += 10][do combat GreenSlime][/if][/if][/if]

<<<SCENE>>>
---
id: "lake.fetish_cultist"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:412"
todo: 0
---
[if (!(status.FetishOn))][do fx createStatusEffect("FetishOn", 0, 0, 0, 0)]While exploring, you notice something unusual on the lake.  This something is quickly moving towards you at a surprising rate, much faster than anything you've ever seen before.  Wary of meeting new things in this world after your previous experiences, you decide to slip behind a nearby hill and watch it while hidden.  Soon the object comes into view and you can see that it is a boat of some kind.  It looks almost like a large open box on the water with some kind of gazebo on it.  Despite how fast it is moving, you can't see any oars or means of moving the boat.  It slows somewhat when it gets close to the shore, but is still going about as fast as you can run when it hits the shore and extends some kind of gangplank onto the lake shore.  With a close up view, you estimate that it is six feet across, ten feet long, and doesn't actually seem to have very much of it underwater.  You guess that it must be magic in some way.  There are several robe-clad figures on board.

After a moment, a number of the figures disembark down the gangplank and immediately go off in different directions.  You count half a dozen of them, and guess that they are female when one of them passes by close to you and you see the hole in her outfit over her naughty bits.  You look back at the boat to see it close the gangplank, and move back onto the lake, with only one of the figures still on board.  Surprised to hear a sudden yell, you look to the side and see the clothing of the one who passed you earlier shift and twist before becoming some pink outfit that clings to her backside.  You are stunned for a moment as she disappears from sight before you shake your head and move on.  It seems there are new residents to the lake.

**(Fetish Cultists can now be encountered!)**[do stat lust += 5][else][do goto fetish_cultist_scene.fetish_cultist_encounter][/if]

<<<SCENE>>>
---
id: "lake.walk_around_lake"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:426"
todo: 3
---
Your quick walk along the lakeshore feels good.[if (todo("player.canTrain('spe', player.trainStatCap('spe', 50))"))]  You bet you could cover the same distance even faster next time.
[do fx trainStat("spe", 1, todo("player.trainStatCap('spe', 50)"))][/if][do stat spe += 0.75]

<<<SCENE>>>
---
id: "lake.find_equinum"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:437"
todo: 0
---
You find a long and oddly flared vial half-buried in the sand.  Written across the middle band of the vial is a single word: 'Equinum'.
[do fx takeItem("EQUINUM")]

<<<SCENE>>>
---
id: "lake.find_w_fruit"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:441"
todo: 0
---
You find an odd, fruit-bearing tree growing near the lake shore.  One of the fruits has fallen on the ground in front of you.  You pick it up.
[do fx takeItem("W_FRUIT")]

<<<SCENE>>>
---
id: "lake.find_nothing"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:446"
todo: 0
---
Your stroll around the lake increasingly bores you, leaving your mind to wander.  [if ((((player.cor > 30) || (player.lust100 > 60)) || (player.lib100 > 40)))]Your imaginings increasingly seem to turn [if ((((player.cor < 60) || ((player.lust100 > 60) && (player.lust100 < 90))) || ((player.lib100 > 40) && (player.lib100 < 75))))]to thoughts of sex.[do stat lust += (5 + (player.lib / 10))][else]into daydreams of raunchy perverted sex, flooding your groin with warmth.[do stat lust += ((player.cor / 10) + (player.lib / 10))][/if][else][do stat inte += 1][/if]

<<<SCENE>>>
---
id: "lake.egg_choose_fn"
npc: "lake"
image: null
gates: []
effects: []
choices: [{"label": "Blue", "goto": "lake.egg_choose"}, {"label": "Pink", "goto": "lake.egg_choose"}, {"label": "White", "goto": "lake.egg_choose"}, {"label": "Black", "goto": "lake.egg_choose"}, {"label": "Purple", "goto": "lake.egg_choose"}, {"label": "Brown", "goto": "lake.egg_choose"}, {"label": "Escape", "goto": "lake.egg_choose_escape"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:464"
todo: 0
---
While wandering along the lakeshore, you spy beautiful colored lights swirling under the surface.  You lean over cautiously, and leap back as they flash free of the lake's liquid without making a splash.  The colored lights spin in a circle, surrounding you.  You wonder how you are to fight light, but they stop moving and hover in place around you.  There are numerous colors: Blue, Pink, White, Black, Purple, and Brown.  They appear to be waiting for something; perhaps you could touch one of them?

<<<SCENE>>>
---
id: "lake.egg_choose"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:477"
todo: 1
---
You reach out and touch the [if ((0 == 0))]brown[else][if ((0 == 1))]purple[else][if ((0 == 2))]blue[else][if ((0 == 3))]pink[else][if ((0 == 4))]white[else]black[/if][/if][/if][/if][/if] light.  Immediately it flows into your skin, glowing through your arm as if it were translucent.  It rushes through your shoulder and torso, down into your pregnant womb.  The other lights vanish.

<<<SCENE>>>
---
id: "lake.egg_choose_escape"
npc: "lake"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake.as:493"
todo: 0
---
You throw yourself into a roll and take off, leaving the ring of lights hovering in the distance behind you.

<<<SCENE>>>
---
id: "mountain.discover_hills"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:54"
todo: 1
---
As you walk the large open wasteland of mareth you begin to notice an elevation in the ground. Far in the distance you can see a mountain chain but from where you stand is a hillside. Well you got tired of the monotony of the flat land anyway maybe going up will yield new interesting discoveries.

**You found the Hills!**

<<<SCENE>>>
---
id: "mountain.minotaur_router"
npc: "mountain"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@ext:minoAddictionBadEnd2", "if": "((((perk.MinotaurCumAddict && !(perk.LactaBovineImmunity)) && (roll(\"mountain.minotaur_router#0:0\", 16) == 0))) && !(((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60))))"}, {"label": "No", "goto": "@camp", "if": "((((perk.MinotaurCumAddict && !(perk.LactaBovineImmunity)) && (roll(\"mountain.minotaur_router#0:0\", 16) == 0))) && !(((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60))))"}, {"label": "Join", "goto": "mountain.join_being_a_mino_cum_slut", "if": "((((!(((perk.MinotaurCumAddict && !(perk.LactaBovineImmunity)) && (roll(\"mountain.minotaur_router#0:0\", 16) == 0)))) && !((!(status.TF2) && (player.str <= 40)))) && ((!(status.MinoPlusCowgirl) || (roll(\"mountain.minotaur_router#2:1\", 10) == 0)))) && ((((((flag.HAS_SEEN_MINO_AND_COWGIRL == 1) && (todo(\"player.racialScore(Races.COW, false)\") >= 4)) && (lactationQ() >= 200)) && (biggestTitSize() >= 3)) && (todo(\"player.minotaurAddicted()\") || perk.LactaBovineImmunity))))"}, {"label": "Watch", "goto": "mountain.watch_a_mino_cum_slut", "if": "((((!(((perk.MinotaurCumAddict && !(perk.LactaBovineImmunity)) && (roll(\"mountain.minotaur_router#0:0\", 16) == 0)))) && !((!(status.TF2) && (player.str <= 40)))) && ((!(status.MinoPlusCowgirl) || (roll(\"mountain.minotaur_router#2:1\", 10) == 0)))) && ((((((flag.HAS_SEEN_MINO_AND_COWGIRL == 1) && (todo(\"player.racialScore(Races.COW, false)\") >= 4)) && (lactationQ() >= 200)) && (biggestTitSize() >= 3)) && (todo(\"player.minotaurAddicted()\") || perk.LactaBovineImmunity))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:757"
todo: 9
---
[if (((perk.MinotaurCumAddict && !(perk.LactaBovineImmunity)) && (roll("mountain.minotaur_router#0:0", 16) == 0)))]While exploring the mountains you catch a strong whiff of your favorite scent.  Tipping your head to the side, you take in a few deep lungfuls and sigh.   Judging by the strength of the smell, there must be MANY minotaurs gathered together.   Immediate visions of being surrounded by the muscly monsters fill your mind.   In your fantasy your holes are plugged and you're soaked in their wondrous stuff.  You desperately want it to be a reality, and all you need to do is follow your nose...

[if (((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60)))]So great is your need that you don't even think about it, you just start following.[do goto @ext:minoAddictionBadEnd2][else][if ((player.inte > 40))]A tiny voice speaks up, warning you that it would be hard to get away from such a gathering.  [/if]Do you follow the minotaur-scent like the addict that you are?[/if][else][if ((!(status.TF2) && (player.str <= 40)))][if (flag.SILLY_MODE_ENABLE_FLAG)]Crossing over the treacherous mountain paths, you walk past an ominous cave.  The bones and the smell of death convince you to hasten your pace.  However, as you walk by, you hear a deep bellow and a snort as a monstrous man with a bull's head steps out.  With hell in his eyes and a giant ax in his hand, he begins to approach you in clear rage.  As he comes out into the light, you see that he is completely naked and sports a monstrous erection as angry as the minotaur himself, freely leaking a steady stream of pre-cum as he stalks you.

You stumble in your attempt to escape and realize that you are completely helpless.  The minotaur towers over you and heaves his ax for a *coup de grâce*.  As he readies the blow, a monstrous explosion rocks the entire mountainside, causing the bull-man to stumble before he can finish you off. You look around, bewildered, trying to understand this strange new turn of events, and notice a group of maybe half a dozen people approaching from further up the path.  They appear to be a motley crew clad in blue and carrying monstrous weapons.  The tallest man holds a weapon made of multiple rotating tubes, and begins spinning the barrels.  A second later, while screaming in a language you do not understand, a rain of lead begins shredding the minotaur into a cloud of blood and flesh.

An equally imposing black man with a patch over one eye begins firing canisters at the beast, which explode violently.  "*Ya ragged-arsed beast man!*" he taunts.  "*Ye should pick on someone yer own size, BOY-O! HEHEHE!*"

Coming up the path next is a freak of a person clad in a contained shiny suit with a weapon that burns with flame.  He freely walks into the explosions and gunfire and begins igniting the beast.

"*MRPHHUMFHRUFH!!!!! HUMFHUFMMRUF!*" the freak mumbles through his mask.

"*I like me steak well done, ye crazy bugger!*" yells the black man.

The beast collapses in a charred and bloody heap.   As you stand back up, you hear a strange noise behind you.  You turn around to find a well-dressed man wearing a ski mask and smoking a cigarette.  "*Don't you know ze mountains are dangereuse,*" the man says with a thick accent.  "*You will get FUCKED up here if you are not careful.*"

You thank the man and his team, but they brush off your gratitude.  "*Non, non!*" the man with the accent says.  "*As zey say, everyone gets ONE.*" With that, he touches the watch on his wrist and disappears.  The rest of the group continues on their way.

As they leave, the giant with the chain gun yells in a horribly accented manner, "*YOU LEAVE SANDVICH ALONE! SANDVICH IS MINE!*"

With that, another hail of bullets break the scene as they walk away, leaving you safe from the minotaur, but utterly baffled as to what in hell just happened.[else]Crossing over the treacherous mountain paths, you walk past an ominous cave.  The bones and the smell of death convince you to hasten your pace.  However, as you walk by, you hear a deep bellow and a snort as a monstrous man with a bull's head steps out.  With hell in his eyes and a giant ax in his hand, he begins to approach you in clear rage.  As he comes out into the light, you see that he is completely naked and sports a monstrous erection as angry as the minotaur himself, freely leaking a steady stream of pre-cum as he stalks you.

You stumble in your attempt to escape and realize that you are completely helpless.  The minotaur towers over you and heaves his ax for a *coup de grâce*.  As he readies the blow, another beast-man slams into him from the side.  The two of them begin to fight for the honor of raping you, giving you the opening you need to escape.  You quietly sneak away while they fight – perhaps you should avoid the mountains for now?

[/if][do fx createStatusEffect("TF2", 0, 0, 0, 0)][else][if ((!(status.MinoPlusCowgirl) || (roll("mountain.minotaur_router#2:1", 10) == 0)))][if ((((((flag.HAS_SEEN_MINO_AND_COWGIRL == 1) && (todo("player.racialScore(Races.COW, false)") >= 4)) && (lactationQ() >= 200)) && (biggestTitSize() >= 3)) && (todo("player.minotaurAddicted()") || perk.LactaBovineImmunity)))]As you pass a shadowy cleft in the mountainside, you hear the now-familiar call of a cowgirl echoing from within.  Knowing what's in store, you carefully inch closer and peek around the corner.

Two humanoid shapes come into view, both with pronounced bovine features - tails, horns and hooves instead of feet.  Their genders are immediately apparent due to their stark nudity.  The first is the epitome of primal femininity, with a pair of massive, udder-like breasts and wide child-bearing hips. The other is the pinnacle of masculinity, with a broad, muscular chest, a huge horse-like penis and a heavy set of balls more appropriate on a breeding stud than a person.  You have once again stumbled upon a cow-girl engaging in a not-so-secret rendezvous with her minotaur lover.

You settle in behind an outcropping, predicting what comes next.  You see the stark silhouettes of imps and goblins take up similar positions around this makeshift theatre, this circular clearing surrounded on the edge by boulders and nooks where all manner of creatures might hide. You wonder if they're as eager for the upcoming show as you are.  The heady scent of impending sex rises in the air... and with it comes something masculine, something that makes your stomach rumble in anticipation.  The mouth-watering aroma of fresh minotaur cum wafts up to your nose, making your whole body quiver in need.  Your [vagOrAss] immediately [if (hasVagina())]dampens[else]twinges[/if], aching to be filled[if (hasCock())], while [eachCock] rises to attention, straining at your [armor][/if].

You can barely see it from your vantage point, but you can imagine it: the semi-transparent pre-cum dribbling from the minotaur's cumslit, oozing down onto your tongue.  Your entire body shivers at the thought, whether from disgust or desire you aren't sure.  You imagine your lips wrapping around that large equine cock, milking it for all of its delicious cum.  Your body burns hot like the noonday sun at the thought, hot with need, with envy at the cow-girl, but most of all with arousal.

Snapping out of your imaginative reverie, you turn your attention back to the show. You wonder if you could make your way over there and join them, or if you should simply remain here and watch, as you have in the past.[else][do flag HAS_SEEN_MINO_AND_COWGIRL = 1][if (!(status.MinoPlusCowgirl))][do fx createStatusEffect("MinoPlusCowgirl", 0, 0, 0, 0)][else][do fx addStatusValue("MinoPlusCowgirl", 1, 1)][/if]As you pass a shadowy cleft in the mountainside, you hear the sounds of a cow coming out from it. Wondering how a cow got up here, but mindful of this land's dangers, you cautiously sneak closer and peek around the corner.

What you see is not a cow, but two large human-shaped creatures with pronounced bovine features -- tails, horns, muzzles, and hooves instead of feet. They're still biped, however, and their genders are obvious due to their stark nudity. One has massive, udder-like breasts and wide hips, the other a gigantic, horse-like dong, and a heavy set of balls more appropriate to a breeding stud than a person. You've stumbled upon a cow-girl and a minotaur.

A part of your mind registers bits of clothing tossed aside and the heady scent of impending sex in the air, but your attention is riveted on the actions of the pair. The cow-girl turns and places her hands on a low ledge, causing her to bend over, her ample ass facing the minotaur. The minotaur closes the distance between them in a single step.

She bellows, almost moaning, as the minotaur grabs her cushiony ass-cheeks with both massive hands. Her tail raises to expose a glistening wet snatch, its lips already parted with desire. She moos again as his rapidly hardening bull-cock brushes her crotch. You can't tear your eyes away as he positions himself, his flaring, mushroom-like cock-head eliciting another moan as it pushes against her nether lips.

With a hearty thrust, the minotaur plunges into the cow-girl's eager fuck-hole, burying himself past one -- two of his oversized cock's three ridge rings. She screams in half pain, half ecstasy and pushes back, hungry for his full length. After pulling back only slightly, he pushes deeper, driving every inch of his gigantic dick into his willing partner who writhes in pleasure, impaled exactly as she wanted.

The pair quickly settles into a rhythm, punctuated with numerous grunts, groans, and moans of sexual excess. To you, it's almost a violent assault sure to leave both of them bruised and sore, but the cow-girl's lolling tongue and expression of overwhelming desire tells you otherwise. She's enjoying every thrust as well as the strokes, gropes, and seemingly painful squeezes the minotaur's powerful hands deliver to her jiggling ass and ponderous tits. He's little better, his eyes glazed over with lust as he continues banging the fuck-hole he found and all but mauling its owner.[do goto mountain.continue_mino_voyeurism][/if][else][if ((((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (roll("mountain.minotaur_router#11:2", 2) == 0)) && (((player.inte / 10) + roll("mountain.minotaur_router#11:3", 20)) < 15)))]While exploring the mountains, a familiar musky scent works its way into your nostrils.   Sniffing hungrily, you begin shaking, nearly convulsing with need.   You don't think, you act, sprinting heedlessly around the rock obstructions that litter the jagged mountain-side, chasing down your need.  Rounding a sharp bend, you sigh happily as the smell noticably increases in strength.  A few feet away is a minotaur, covered in shaggy fur and snacking on fruit.  Ecstatic, you scrabble forwards, sending tiny rocks everywhere.   The minotaur looks up, at first with a frown, then with a gradually widening grin as he recognizes the look in your eyes.

He tosses aside the fruit, forgotten as his veiny shaft forces aside his loincloth, proud and dripping.   You NEED him, and you drop to your knees and masturbate, knowing that soon he'll be filling you full of what you need.   The blatant sexual show does the trick, and you shudder as the drooling horse-cock gets closer and closer to you.   At the last moment the minotaur picks you up, and tosses you backwards, into a cave.  Your hope sinks, but then he starts to advance upon you again, and you know the time for waiting is over...[do stat lust += 3000][do goto @ext:SceneLib.combat.endLustLoss][else][if (((roll("mountain.minotaur_router#12:4", 5) == 0) && (player.level >= 10)))][if (isRace(todo("Races.CERBERUS"), 1))][do goto minotaur_scene.minotaur_encounter_as_cerberus__True][else]Minding your own business, you walk along the winding paths.  You take your time to enjoy the view until you see a shadow approaching you.  You turn around to see a minotaur!  However, he is much bigger than the other minotaurs you've seen.  You estimate him to be eleven feet tall and he's wielding a chain-whip.  He's intent on raping you![do combat MinotaurLord][/if][else][do goto minotaur_scene.minotaur_autorape][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "mountain.partsof_derpnade_launcher"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:848"
todo: 0
---
As you explore the low mountains you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Derpnade Launcher in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Derpnade Launcher", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "mountain.partsof_lacto_blasters"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:856"
todo: 0
---
As you explore the hills you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Lactoblasters in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Lactoblasters", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "mountain.discover_lm"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:864"
todo: 1
---
While exploring the hill you come upon a particular trail. It looks to lead deeper into the mountain range. Having met the many unsavory denizens of the hill already you clench your fist ready for a new challenge as you take up the trail toward the mountain. The atmosphere changes quickly as plants become scarcer and rocky formation more common. Caves previously a rare occurrence now are a regular sight. You have found the way to the low mountain range area.

(**Low Mountain exploration location unlocked!**)

<<<SCENE>>>
---
id: "mountain.discover_m"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:871"
todo: 1
---
As you explore the low mountain range you hear thunder booming overhead, shaking you out of your thoughts.  High above, dark clouds encircle a distant mountain peak.  You get an ominous feeling in your gut as you gaze up at it. Forward is a path leading deeper higher into the mountains and possibly harder trials.

**You've discovered the Mountain!**

<<<SCENE>>>
---
id: "mountain.hike"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:877"
todo: 0
---
[if ((player.cor < 90))]Your hike in the mountains, while fruitless, reveals pleasant vistas and provides you with good exercise and relaxation.[do stat tou += 0.25][do stat spe += 0.5][do stat lust += ((player.lib / 10) - 15)][else]During your hike into the mountains, your depraved mind keeps replaying your most obcenely warped sexual encounters, always imagining new perverse ways of causing pleasure.

It is a miracle no predator picked up on the strong sexual scent you are emitting.[do stat tou += 0.25][do stat spe += 0.5][do stat lib += 0.25][do stat lust += (player.lib / 10)][/if]

<<<SCENE>>>
---
id: "mountain.hikeh"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:889"
todo: 0
---
[if ((player.cor < 90))]Your hike in the hills, while fruitless, reveals pleasant vistas and provides you with good exercise and relaxation.[do stat tou += 0.2][do stat spe += 0.4][do stat lust += ((player.lib / 12) - 15)][else]During your hike into the hills, your depraved mind keeps replaying your most obcenely warped sexual encounters, always imagining new perverse ways of causing pleasure.

It is a miracle no predator picked up on the strong sexual scent you are emitting.[do stat tou += 0.2][do stat spe += 0.4][do stat lib += 0.2][do stat lust += (player.lib / 12)][/if]

<<<SCENE>>>
---
id: "mountain.chicken_harpy"
npc: "mountain"
image: null
gates: []
effects: []
choices: [{"label": "Give Two", "goto": "mountain.give_two_ovi_elix", "if": "(item.OVIELIX)"}, {"label": "Give Three", "goto": "mountain.give_three_ovi_elix", "if": "(item.OVIELIX)"}, {"label": "Leave", "goto": "mountain.leave_chickenx"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:903"
todo: 0
---
[if ((flag.TIMES_MET_CHICKEN_HARPY == 0))]Taking a stroll along the mountains, you come across a peculiar-looking harpy wandering around with a large wooden cart in tow.  She's far shorter and bustier than any regular harpy you've seen before, reaching barely 4' in height but managing to retain some semblance of their thick feminine asses.  In addition to the fluffy white feathers decorating her body, the bird-woman sports about three more combed back upon her forehead like a quiff, vividly red in color.

Having a long, hard think at the person you're currently making uncomfortable with your observational glare, you've come to a conclusion - she must be a chicken harpy!

As you take a look inside of the cart you immediately spot a large hoard of eggs stacked clumsily in a pile.  The curious collection of eggs come in many colors and sizes, protected by a sheet of strong canvas to keep it all together.

The chicken harpy - rather unnerved by the unflattering narration of her appearance you've accidentally shouted out loud - decides to break the ice by telling you about the cart currently holding your interest.

"*Heya traveller, I noticed you were interested in my eggs here - they're not for sale, but perhaps we can come to some sort of agreement?*"

You put a hand to your chin and nod.  You are travelling, that's correct. The chicken harpy takes the gesture as a sign to continue.

"*Well you see, these eggs don't really grow from trees - in fact, I've gotta chug down at least two or three ovi elixirs to get a good haul with my body, y'know?  Since it's tough for a lil' gal like me to find a few, I like to trade an egg over for some elixirs to those willing to part with them.*"

Sounds reasonable enough, you suppose.  Two or three elixirs for an egg? Doable for sure.

"*So whaddya say, do y'have any elixirs you can fork over?*"[else]Taking a stroll along the mountains, you come across a familiar-looking shorty wandering around with a large wooden cart in tow.

Having a long, hard think at the person you're currently making uncomfortable with your observational glare, you've come to a conclusion - she must be the chicken harpy!

You run towards her as she waves a 'hello', stopping the cart to allow you to catch up.  Giving out her usual spiel about the eggs, she giggles and thrusts out a hand.

"*Hey sunshine, do y'have any elixirs you can give me today?*"[/if][do flag TIMES_MET_CHICKEN_HARPY += 1]

<<<SCENE>>>
---
id: "mountain.give_two_ovi_elix"
npc: "mountain"
image: null
gates: []
effects: []
choices: [{"label": "Black", "goto": "mountain.get_harpy_egg"}, {"label": "Blue", "goto": "mountain.get_harpy_egg"}, {"label": "Brown", "goto": "mountain.get_harpy_egg"}, {"label": "Pink", "goto": "mountain.get_harpy_egg"}, {"label": "Purple", "goto": "mountain.get_harpy_egg"}, {"label": "White", "goto": "mountain.get_harpy_egg"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:932"
todo: 0
---
[do fx consumeItem("OVIELIX")][do fx consumeItem("OVIELIX")]You hand over two elixirs, the harpy more than happy to take them from you.  In return, she unties a corner of the sheet atop the cart, allowing you to take a look at her collection of eggs.

<<<SCENE>>>
---
id: "mountain.give_three_ovi_elix"
npc: "mountain"
image: null
gates: []
effects: []
choices: [{"label": "Black", "goto": "mountain.get_harpy_egg"}, {"label": "Blue", "goto": "mountain.get_harpy_egg"}, {"label": "Brown", "goto": "mountain.get_harpy_egg"}, {"label": "Pink", "goto": "mountain.get_harpy_egg"}, {"label": "Purple", "goto": "mountain.get_harpy_egg"}, {"label": "White", "goto": "mountain.get_harpy_egg"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:948"
todo: 0
---
[do fx consumeItem("OVIELIX", 3)]You hand over three elixirs, the harpy ecstatic over the fact that you're willing to part with them.  In return, she unties a side of the sheet atop the cart, allowing you to take a look at a large collection of her eggs.

<<<SCENE>>>
---
id: "mountain.get_harpy_egg"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: "mountain.chicken_harpy"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:963"
todo: 1
---
[do flag EGGS_BOUGHT += 1]You take [$ todo("itype.longName")], and the harpy nods in regards to your decision.  Prepping her cart back up for the road, she gives you a final wave goodbye before heading back down through the mountains.

[do fx takeItem("itype")]

<<<SCENE>>>
---
id: "mountain.leave_chickenx"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:971"
todo: 0
---
At the polite decline of her offer, the chicken harpy gives a warm smile before picking her cart back up and continuing along the path through the mountains.

You decide to take your own path, heading back to camp while you can.

<<<SCENE>>>
---
id: "mountain.join_being_a_mino_cum_slut"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:978"
todo: 9
---
The prospect of getting a huge dose of that fresh minotaur cum is just too much to bear.  Before you realize what's happening, you're moving out of your rocky hiding spot and making your way down to the two bovine creatures, stripping your [armor] as you go.  By the time you reach the two figures, you're as naked as they are.  You shiver softly, whether due to some chill in the air or desperate anticipation, you can't say.

The cow-girl is bent over, her hands on a low ledge with the minotaurs hands on either side of her ample ass.  She moans, more like a moo than a human groan, as the minotaur plunges into her quaking depths.  As you step forward, suddenly unsure of yourself, both the bull and the cow turn their sharp gazes on to you.  You feel very small[if ((player.tallness <= 96))] despite your immense height[/if] as they look you up and down.  The entire area goes silent, even the goblins and the imps that are no doubt watching seem to be holding their breath, wondering what will happen to you.

The minotaur grunts, finally, as if he finds you acceptable, and turns back to the plush ass before him, plowing into it once more.  The cow-girl, however, motions for you to move forward, and latches onto a [nipple] when you do.  Her soft lips encircle your areola, while her tongue dances over the rapidly hardening flesh of your teat.  Your breasts tingle with the slightest bit of suction, making you gasp as small droplets of milk escape your nipple and roll over the cow-girl's tongue.  She sucks more and more, eagerly gulping down your refreshing lactic beverage.

All the while the minotaur continues grunting, thrusting his massive member into the woman's hungry cunt.  The two rock back and forth, pushing her face right into your breast before pulling back again.  The cow-girl's legs tremble, and you suddenly find her arm grasping your shoulder for support.  Her other hand drifts down between your own naked legs, [if (hasCock())]ignoring your cock[if ((cockTotal() > 1))]s[/if] entirely, [/if]slipping a finger into your moistening [if (hasVagina())]pussy[else]asshole[/if].  A low moan escapes your lips as a second finger slips in while the busty bovine woman's thumb [if (hasVagina())]swirls around your clitoris[else]presses against your perineum[/if].

The broad-shouldered minotaur urges his mate onto her knees while he does the same, his dick never leaving its temporary home.  The cow-girl pulls you along, bringing you to your knees and then onto your back.  You have a moment of sudden modesty as you fold your legs, trying to block your crotch from view.  The bovine woman simply chuckles in between moans and lightly presses your knees apart.  Your legs spread wide, lewdly showing off your nether region to the cow-girl, and anyone else that's watching.

Without wasting any time, the girl leans down and[if (hasCock())], once again ignoring your manhood completely[/if], dives tongue first into your wet [if (hasVagina())]quim[else]back door[/if].  The movement is so quick that you can't even suppress the sudden, perverted moan that leaves your lips... a moan that sounds shockingly like a cow's moo.  The surprise at your sudden bovine outburst quickly dissipates as the cow-girl's large tongue dips in and out of your [if (hasVagina())]sodden box[else]moist butthole[/if].  Any remaining fears of joining this very public sex show are gone, and you wonder why you didn't join in sooner.

The tongue lavishes your hole, paying homage to your crotch in the only way it knows how.  Your breath comes shorter while your arms and legs tingle, fingers and toes curling against your will.  The cow-girl laps and licks, her broad mouth muscle slipping in and out, curving in and around to hit every tender part of your insides.  You run your fingers through the woman's long red hair, forcing her head even deeper into your crotch.  With her head down like this, you have an easy view of her ass high up in the air, getting fucked senseless by the minotaur.  Every thrust makes the cow-girl moan into your lap, the added vibrations causing you to squirm even more.

The bull thrusts in to the hilt, letting out one final bellow of pleasure.  The cow-girl brings her head up, her mouth and chin slick and dripping with your juices.  She lets out a moo-like bellow along with the minotaur, whose balls churn, no doubt depositing a heavy load of that delicious cum directly into her waiting womb.  You lick your lips, wishing you could just wrap them around that cock right now, to get your fix and feel the blissful sensations of relief run across your body.

The girl gibbers incoherently as she slides off the minotaur's still-rigid cock, a small spurt of pearly white spunk running down her thighs.  The minotaur smirks, smacking the cow's ass and casually pushing her to the side.  A goofy grin is plastered on her face, eyes rolled up into their sockets like she's just experienced the most divine fuck imaginable. He then looks you dead in the eyes and says, in a deep, masculine and very dominant voice, "*You get to ride my cock next, cow.*"

His rough, strong hands grasp your legs and draw you closer.  You squirm half-heartedly, not really trying to get away.  Though your mind tries to fight it, you know all you really want is that warm, sticky cum inside you one way or another.  You want to be just like the half-unconscious girl beside you, stuffed with cock and turned into this rugged man's breeding bitch.

"*Eager for a fucking, huh slut?*" he taunts, his turgid member resting along your stomach.  You nod slowly.  You feel a deep burning in your core. You want that cock inside you.  You want to be filled to bursting with this bull's seed, to feel it churn [if (hasVagina())]within your womb, knocked up by this manly beast[else]within your bowels[/if].  "*That's a good slut,*" he grunts, pulling his cock off your belly and rubbing the slick, flat head against your awaiting [vagOrAss].  He teases you with the slight contact until you open your mouth to voice your complaints, then he suddenly thrusts inside.  Any words forming on your tongue fly away, replaced by a whine of relief as your hole gets stretched wide by the invading member.[if (hasVagina())][do fx cuntChange(todo("new Minotaur().cockArea(0)"), true)][else][do fx buttChange(todo("new Minotaur().cockArea(0)"), true)][/if]

"*Ahh, yeah.  That's some good [if (hasVagina())]cow-pussy[else]ass[/if] right there,*" he groans, more of his bombastic cock slipping deep inside you.  The minotaur hooks an arm under each of your knees, lifting up your lower body, pressing even deeper.  Powerful sensations drift up from your [if (hasVagina())]g-spot[else]prostate[/if] as the minotaur's wide flare strokes it through your [if (hasVagina())]vaginal[else]anal[/if] walls.  Biting your lip with barely contained pleasure, you bring your hands to your breasts, playing with your milk-sodden nipples in between each orgasmic thrust of the bull's hips.

A giggle comes from your side, as you see the cow-girl is back up onto her knees, having recovered from her exalted orgasm.  She crawls forward, kneeling just over your head and leaning in to kiss her minotaur lover.  The two whisper sweet nothings to each other, too vague and indistinct to hear, but it doesn't matter.  All you can focus on is the dick lodged firmly inside of you... that, and the soaking cunt of the cow-girl just inches from your face.  Alabaster droplets drip down her legs, one even landing on your lips.  Before you can stop yourself, you lick them clean, savoring the taste of the second-hand cum.

Some part of your mind voices a complaint at what comes next, a voice that's quickly squelched inside the addiction-fueled haze of your brain.  You pull your head upwards and extend your tongue, slurping a large glob of cum from the cow-girl's snatch.  There's a surprised yelp from above you, followed by a coo of pleasure.  To your surprise, the cow-girl actually lowers her cunt down onto your face, giggling madly, filling your nostrils with the scent of her muff, with the scent of recent sex.  Not letting this opportunity go to waste, you repay her actions from earlier, slipping your [if ((player.tongue.type == todo("Tongue.SNAKE")))]serpentine [else][if ((player.tongue.type == todo("Tongue.DEMONIC")))]demonic [else][if ((player.tongue.type == todo("Tongue.DRACONIC")))]draconic [else][if (todo("player.hasLongTongue()"))]inhumanly long [/if][/if][/if][/if]tongue inside her, eagerly licking out and guzzling down the remnants of the minotaur's present.

The minotaur, for his part, is in no rush to give you a cream pie of your own. His thrusts are slow and deliberate, with a rhythm that has you writhing with pleasure.  The three of you moan together like some kind of erotic pyramid.  The bull's assault on your [if (hasVagina())]womb[else]back door[/if] increases slowly, and you can feel your limbs tingling at the prospect of your mino-cum-induced orgasm.

It starts in your fingers, where your nerves seethe, gathering up fistfuls of grass like one might grab a sheet.  The heat continues down your arms and strikes your body like a lightning bolt, your belly suddenly spiking up, back arching as the orgasmic thunderstorm rolls over you.  The flames don't stop there, however.  They travel down into your crotch, suddenly lighting up every nerve in your [if (hasVagina())][vagina][else][asshole][/if] like a Christmas tree.  You're acutely aware of every single movement, every pulse, every little bit of contact between you and the huge cock living inside you.

Your muscles spasm and clench as the minotaur lets loose a powerful roar.  His own member twitches, suddenly releasing a flood of hot cum into your awaiting [if (hasVagina())]womb[else]bowels[/if].  The moment that long-awaited jism hits your walls, it's like another lightning bolt hits.  It travels up your spine and sets your entire brain aglow.  Ecstasy wrapped in bliss with a side of euphoric rapture consumes your thoughts.  Your vision goes white, pearly white like the seed filling your body, and your lips part as a primal "*moo*" slips out.

For the longest time, the only thing your cum-addled mind can think about is cocks and cunts, of pregnant bellies and stomachs filled to capacity.  You mind fills itself with visions of yourself on your knees, servicing this minotaur daily, hoping to please him enough that he might grace your [if (!(hasVagina()))]new [/if]womb with his divine dick.

It takes several minutes for you to come down from this orgasmic high, and when you do, you see your minotaur lover has yet to recover from his.  He lays on his back in the midst of this clearing, his still-rock-hard cock jutting upwards, coating in a mixture of various juices.  The cow-girl sits beside him, carefully licking the towering pillar of cock clean.  You sit up, wobbly and clutch your stomach.  Filled with cum in two ends, you can't help but feel oddly unsatisfied.  Perhaps guzzling down some second-hand cum isn't quite enough to sate your hunger.  Perhaps you need it straight from the tap, as it were.

You gingerly sit up, your body still quaking with pleasure.  Every movement sends another luxurious aftershock rippling through your body.  You crawl over to the splayed out minotaur, opposite your cow-girl partner, and join her in licking the man's cock clean.  It takes some work, but soon it glistens in the light of the red sky above you.

As if you both possess some kind of bovine telepathy, you both lean forward, wrapping your [if ((bRows() > 1))]uppermost [/if]breasts around his monolithic shaft.  Your faces meet, and her soft lips press against yours, each of you earnestly pressing your tongues into the other's mouths, swapping the juices you've collected over the past hour or so.  The bull beneath you groans, awakening to the feeling of four breasts surrounding his love muscle.

The two of your pump your breasts up and down, your lips barely leaving each other long enough to give his member the occasional kiss, lick or slurp.  Up and down you go, and this time it's the minotaur's body that's wracked with bliss, writhing on the ground.  Milk dribbles from your breasts, coating you, the cow-girl and the minotaur in a fine white sheen and creating a sweet-smelling aroma that permeates the air.

The bull groans, biting his lip as a third, and likely final, orgasm rips through him.  His hips buck upwards, his cock flaring up and out of your mammaries.  Ropes of immaculate silver seed jet from his cumslit, arcing up into the air several feet before splattering down on your heads.  Wasting no time, you slip your lips around the flare, gulping down mouthful after mouthful of the sweet man-milk.  Even though it's his third load of the hour, it's just as big as the others, and soon your find you can't swallow any more; your cum-laden belly just won't allow it.

Sadly, you relinquish your hold on his cock and sit back, watching the cow-girl opposite you pick up where you left off, slurping up whatever you missed with a dedicated fervor.

**Now** you feel satisfied.  Filled with that precious, precious minotaur spunk in both ends, fresh from the source.  You slump onto your back and drift off into a hazy, bull-filled dream world....

You awaken several hours later.  The minotaur and the cow-girl are nowhere to be seen, but your [armor] is left neatly folded next to you, along with a small bottle filled with some white liquid, most likely a gift from your "bull".

You quickly re-dress and head back to camp, spying the occassional goblin or imp scurrying from its hiding spot, no doubt recovering from their own self-inflicted orgasms.[do fx sexReward("cum", "VaginalAnal")][do stat lib += 0.5][do stat sens += -(3)][do stat cor += 1][if ((flag.PC_FETISH > 0))]  A thrill runs through you.  Even though you were brought to such a satisfying climax, the whole thought that goblins and imps were watching you and getting off on it... it just makes you hornier than you were before.[do stat lust = maxOverLust()][/if][do fx minoCumAddiction(10)][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR")][/if][if ((todo("player.isGargoyle()") && perk.GargoyleCorrupted))][do fx refillGargoyleHunger(60)][/if][if (status.Feeder)][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][/if][do fx takeItem("MINOCUM")]

<<<SCENE>>>
---
id: "mountain.watch_a_mino_cum_slut"
npc: "mountain"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "mountain.watch_mino_cum_slut_ii"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:1084"
todo: 0
---
Deciding not to risk it, you settle back into your nook in the rocks and watch on eagerly.  The cow-girl turns and places her hands on a low ledge, causing her to bend over, her ample ass facing the minotaur.  The minotaur closes the distance between them in a single step.

She bellows, almost moaning, as the minotaur grabs her cushiony ass-cheeks with both massive hands.  Her tail raises to expose a glistening wet snatch, its lips already parted with desire.  She moos again as his rapidly hardening bull-cock brushes her crotch. You can't tear your eyes away as he positions himself, his flaring, mushroom-like cock-head eliciting another moan as it pushes against her nether lips.

With a hearty thrust, the minotaur plunges into the cow-girl's eager fuck-hole, burying himself past one -- two of his oversized cock's three ridge rings.  She screams in half pain, half ecstasy and pushes back, hungry for his full length.  After pulling back only slightly, he pushes deeper, driving every inch of his gigantic dick into his willing partner who writhes in pleasure, impaled exactly as she wanted.

The pair quickly settles into a rhythm, punctuated with numerous grunts, groans, and moans of sexual excess.  To you, it's almost a violent assault sure to leave both of them bruised and sore, but the cow-girl's lolling tongue and expression of overwhelming desire tells you otherwise.  She's enjoying every thrust as well as the strokes, gropes, and seemingly painful squeezes the minotaur's powerful hands deliver to her jiggling ass and ponderous tits.  He's little better, his eyes glazed over with lust as he continues banging the fuck-hole he found and all but mauling its owner.[do stat lust += 10]

<<<SCENE>>>
---
id: "mountain.watch_mino_cum_slut_ii"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:1097"
todo: 0
---
They go at it for nearly an hour, oblivious to you watching them, before their intensity heightens as they near orgasm.  The results are almost explosive, both of them crying out as they begin twitching uncontrollably.  Clinging desperately to the cow-girl's ass, the minotaur pumps so much cum into her depths that it begins spurting out.  This accidental lubrication releases his grip, and the pair collapse to the ground.  Yet the minotaur isn't finished, his man-milk spraying into the air almost like his still-erect dick is a hose and splattering down onto both of them.

As you look at the two cum-covered creatures laying there in their exhausted sex-induced stupors, the minotaur's thick horse-cock now slowly deflating, you realize that you've been touching yourself.  You make yourself stop in disgust.

Only now do you notice other faces peeking over ledges and ridges.  You count at least two goblins and one imp who quickly pull back.  From the sounds, they were busy getting themselves off.  Apparently this isn't an uncommon show, and the locals enjoy it immensely.[do stat lust += 25]

<<<SCENE>>>
---
id: "mountain.continue_mino_voyeurism"
npc: "mountain"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain.as:1107"
todo: 4
---
They go at it for nearly an hour, oblivious to you watching them, before their intensity heightens as they near orgasm. The results are almost explosive, both of them crying out as they begin twitching uncontrollably. Clinging desperately to the cow-girl's ass, the minotaur pumps so much cum into her depths that it begins spurting out. This accidental lubrication releases his grip and the pair collapse to the ground. Yet the minotaur isn't finished, his man-milk spraying into the air almost like his still-erect dick is a hose and splattering down onto both of them.

As you look at the two cum-covered creatures laying their in their exhausted sex-induced stupors, the minotaur's thick horse-cock now slowly deflating, you realize that you've been touching yourself.  You make yourself stop [if ((player.cor < 33))]in disgust.[else][if ((player.cor < 66))]in confusion.[else]reluctantly.[/if][/if]

Only now do you notice other faces peeking over ledges and ridges. You count at least two goblins and one imp who quickly pull back. From the sounds, they were busy getting themselves off.[if ((statusv("MinoPlusCowgirl", 1) == 0))]  Apparently this isn't an uncommon show, and the locals enjoy it immensely.[/if][do stat lust += (((5 + (player.lib / 20)) + todo("player.racialScore(Races.MINOTAUR, false)")) + todo("player.racialScore(Races.COW, false)"))]

<<<SCENE>>>
---
id: "ocean.discover"
npc: "ocean"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean.as:40"
todo: 1
---
You journey around the beach, seeking demons to fight[if ((player.cor > 60))] or fuck[/if].  The air is fresh, and the sand is cool under your feet.   Soft waves lap against the muddy sand of the sea-shore.   You pass around a few dunes carefully, being wary of hidden 'surprises', and come upon a small dock.  The dock is crafted from old growth trees lashed together with some crude rope.  Judging by the appearance of the rope, it is very old and has not been seen to in quite some time.  Tied to the dock is a small rowboat, only about seven feet long and three feet wide.   The boat appears in much better condition than the dock, and appears to be brand new.

**You have discovered the sea boat!**

<<<SCENE>>>
---
id: "ocean.find_nothing"
npc: "ocean"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean.as:181"
todo: 0
---
You row for over an hour, until your arms practically burn with exhaustion from all the rowing.

[if ((roll("ocean.find_nothing#0:0", 2) == 0))][if (((roll("ocean.find_nothing#0:1", 2) == 0) && (player.str < 150)))]Despite the exaustion, you feel like you have become stronger.[do stat str += 0.5][else][if ((player.spe < 150))]Despite the exaustion, you feel like you have become faster.[do stat spe += 0.5][/if][/if][/if]

<<<SCENE>>>
---
id: "ocean.fishing"
npc: "ocean"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean.as:199"
todo: 0
---
This is a calm day on the ocean, you managed to hold your boat just a mile or two away from the brewing storm that constantly rage over the area and, while you found nothing of note, couldn’t help yourself but to enjoy a few hour using your newly acquired fishing pole.

**You got a fish!**[do fx takeItem("FREFISH")]

<<<SCENE>>>
---
id: "plains.discover"
npc: "plains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Plains.as:35"
todo: 1
---
You find yourself standing in knee-high grass, surrounded by flat plains on all sides.  Though the mountain, forest, and lake are all visible from here, they seem quite distant.

**You've discovered the plains!**

<<<SCENE>>>
---
id: "plains.partsof_snippler"
npc: "plains"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Plains.as:339"
todo: 0
---
As you explore the plains you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Snippler in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Snippler", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "plains.find_kanga_fruit"
npc: "plains"
image: "item-kFruit"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Plains.as:347"
todo: 0
---
While exploring the plains you come across a strange-looking plant.  As you peer at it, you realize it has some fruit you can get at.  [do fx takeItem("KANGAFT")]

<<<SCENE>>>
---
id: "plains.find_ovi_elix"
npc: "plains"
image: "item-oElixir"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Plains.as:352"
todo: 0
---
While exploring the plains you nearly trip over a discarded, hexagonal bottle.  [do fx takeItem("OVIELIX")]

<<<SCENE>>>
---
id: "plateau.explore_plateau"
npc: "plateau"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Plateau.as:38"
todo: 1
---


<<<SCENE>>>
---
id: "swamp.discover"
npc: "swamp"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Swamp.as:36"
todo: 1
---
All things considered, you decide you wouldn't mind a change of scenery.  Gathering up your belongings, you begin a journey into the wasteland.  The journey begins in high spirits, and you whistle a little traveling tune to pass the time.  After an hour of wandering, however, your wanderlust begins to whittle away.  Another half-hour ticks by.  Fed up with the fruitless exploration, you're nearly about to head back to camp when a faint light flits across your vision.  Startled, you whirl about to take in three luminous will-o'-the-wisps, swirling around each other whimsically.  As you watch, the three ghostly lights begin to move off, and though the thought of a trap crosses your mind, you decide to follow.

Before long, you start to detect traces of change in the environment.  The most immediate difference is the increasingly sweltering heat.  A few minutes pass, then the will-o'-the-wisps plunge into the boundaries of a dark, murky, stagnant swamp; after a steadying breath you follow them into the bog.  Once within, however, the gaseous balls float off in different directions, causing you to lose track of them.  You sigh resignedly and retrace your steps, satisfied with your discovery.  Further exploration can wait.  For now, your camp is waiting.

**You've discovered the Swamp!**

<<<SCENE>>>
---
id: "swamp.partsof_m1_cerberus"
npc: "swamp"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Swamp.as:217"
todo: 0
---
As you explore the swamp you run into what appears to be the half sunken remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to pull up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the M1 Cerberus in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("M1 Cerberus", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "tundra.nothing_encounter"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:135"
todo: 3
---
You spend one hour exploring tundra but you don't manage to find anything interesting.[if (todo("player.canTrain('tou', player.trainStatCap('tou', 50))"))]But on your way back you feel you're a little more used to traveling through this harsh area.[do fx trainStat("tou", 1, todo("player.trainStatCap('tou', 50)"))][/if][do stat tou += 0.5]

<<<SCENE>>>
---
id: "tundra.alabaster_encounter"
npc: "tundra"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "tundra.tundra_site_mine"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:146"
todo: 0
---
You stumble across a vein of Alabaster, this looks like suitable material for your gargoyle form.
Do you wish to mine it?

<<<SCENE>>>
---
id: "tundra.golem_encounters"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:155"
todo: 0
---
As you take a stroll, from nearby trees emerge huge golem. Looks like you have encountered 'true ice golem'! You ready your [weapon] for a fight![do combat GolemTrueIce]

<<<SCENE>>>
---
id: "tundra.snow_lily_encounter"
npc: "tundra"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@camp", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"tundra.snow_lily_encounter#0:0\", 50))))"}, {"label": "No", "goto": "alraune_scene.alraune_glacial_rift", "if": "(((keyItem(\"Dangerous Plants\") >= 0) && ((player.inte / 2) > roll(\"tundra.snow_lily_encounter#0:0\", 50))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:161"
todo: 3
---
[if (((keyItem("Dangerous Plants") >= 0) && ((player.inte / 2) > roll("tundra.snow_lily_encounter#0:0", 50))))]You can smell the thick scent of particularly strong pollen in the air. The book mentioned something about this but you don’t recall exactly what. Do you turn back to camp?

[else][if (isAlraune())][else][if (perk.TransformationImmunityBeeHandmaiden)][else][if (todo("isHalloween()"))]As you wander the area, you come across a rather large pumpkin growing in the tundra. You ponder how plants even manage to grow this big to begin with. While you are busy examining it, large vines surge out at you, binding your arms and legs and reeling you toward the pumpkin as it opens up, revealing a beautiful woman with pale orange skin and light green eyes.

"*Boo!!! Trick or treat?! Well you don’t seem very keen on giving me treats, so I guess I will have to collect.*"

There's no way you will let this thing pull you in!

[else]As you wander the tundra, you come across a rather large flower growing in the snow. You ponder how plants even manage to grow in this cold landscape. The flower has petals the same color as the snow and a pitcher like center. While you are busy examining it, large vines surge out at you, binding your arms and legs and reeling you toward the flower as it opens up, revealing a beautiful woman with sky blue skin and light blue eyes.

"*Mmmmmm such a nice catch... Come closer into my pitcher.*"

There's no way you will let this thing pull you in!

[/if][do combat SnowLily][/if][/if][/if]

<<<SCENE>>>
---
id: "tundra.frost_giant_encounter"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:173"
todo: 0
---
You wander the chilling landscape of the Tundra. As you cross the peak of a rather large, lightly forested hill, you come face to gigantic face with a Young Frost Giant! He belches fiercely at you and you tumble back down the hill. He mostly steps over it as you come to your senses. You quickly draw your [weapon] and withdraw from the hill to prepare for battle.

[do combat YoungFrostGiant]

<<<SCENE>>>
---
id: "tundra.valkyrie_encounter"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:179"
todo: 0
---
Making your way across the tundra, you’re surprised to see the thick gray clouds part overhead.  You see a beautiful woman descend from on high, her snow-white wings flapping powerfully behind her back.  Armed with a long spear and shield, and clad in a bronze cuirass and a winged helm, she looks every bit the part of a mighty warrior.

She touches down gently a few feet before you, her shield and spear raised.  "*You seem a worthy sort to test my skills against, wanderer.  Prepare yourself!*" she shouts, bearing down on you.  She doesn’t look like she’s going to back down -- you ready your [weapon] for a fight![do combat Valkyrie]

<<<SCENE>>>
---
id: "tundra.tundra_site_mine"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:187"
todo: 9
---
[if ((todo("Forgefather.materialsExplained") != 1))][else][if ((player.fatigue > (todo("player.maxOverFatigue()") - 50)))]

**You are too tired to consider mining. Perhaps some rest will suffice?**[else]

You begin slamming your pickaxe against the alabaster, spending the better part of the next two hours mining. This done, you bring back your prize to camp. [do fx fatigue(50, todo("USEFATG_PHYSICAL"))]**(+[$ round((13 + floor((player.str / 20))))] alabaster![if ((todo("alabaster") >= todo("matCap")))] Your alabaster capacity is full.[/if])**[do fx mineXP(todo("player.MiningMulti()"))][if ((player.miningLevel > 4))][if ((roll("tundra.tundra_site_mine#8:0", 4) == 0))][do fx takeItem("SAPPGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Sapphires, you ended with only unusable pieces.[/if][else] Your mining skill is too low to find any Sapphires.[/if][/if][/if]

<<<SCENE>>>
---
id: "tundra.find_a_tear"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:206"
todo: 0
---
While exploring the tundra you spot a peculiar white flower. It glows feintly as if from some magical residue.[do fx takeItem("F_TEAR")]

<<<SCENE>>>
---
id: "tundra.find_gem"
npc: "tundra"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra.as:211"
todo: 1
---
[if ((player.miningLevel > 4))][if ((roll("tundra.find_gem#0:0", 4) == 0))][do fx takeItem("SAPPGEM")][do goto @camp][do fx mineXP((todo("player.MiningMulti()") * 2))][else]After attempting to mine Sapphires, you ended with only unusable pieces.[/if][else] Your mining skill is too low to find any Sapphires.[/if]

<<<SCENE>>>
---
id: "volcanic_crag.find_nothing"
npc: "volcanic_crag"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag.as:194"
todo: 3
---
You spend one hour exploring the infernal landscape but you don't manage to find anything interesting.[if (todo("player.canTrain('spe', player.trainStatCap('spe', 50))"))] Despite this you this time you managed walk a little further inside this place than the last time.[do fx trainStat("spe", 1, todo("player.trainStatCap('spe', 50)"))][/if][do stat spe += 0.5]

<<<SCENE>>>
---
id: "volcanic_crag.find_drake_heart"
npc: "volcanic_crag"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag.as:205"
todo: 0
---
While you're minding your own business, you spot a flower. You walk over to it, pick it up and smell it. By Marae, it smells amazing! It looks like Drake's Heart as the legends foretold. [do fx takeItem("DRAKHRT")]

<<<SCENE>>>
---
id: "volcanic_crag.fire_golem_encounter"
npc: "volcanic_crag"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag.as:211"
todo: 0
---
As you take a stroll, from nearby cracks emerge group of golems. Looks like you have encountered some true fire golems! You ready your [weapon] for a fight![if ((!(perk.FireAffinity) && !(perk.AffinityIgnis)))][do fx createStatusEffect("ConstantHeatConditions", 0, 0, 0, 0)][/if][do combat GolemsTrueFire]

<<<SCENE>>>
---
id: "volcanic_crag.constant_heat_conditions_tick"
npc: "volcanic_crag"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag.as:222"
todo: 0
---
Hot environment slowly seeps into your body. [do fx takeFireDamage(round(((0.05 * 2) * maxHP())), true)]

<<<SCENE>>>
---
id: "volcanic_crag.partsof_tripxi_fatbilly"
npc: "volcanic_crag"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag.as:232"
todo: 0
---
As you explore the vulcanic crag you run into what appears to be the half buried remains of some old contraption. Wait this might just be what that gun vendor was talking about! You proceed to dig up the items releasing this to indeed be the remains of a broken firearm.

You carefully put the pieces of the Tripxi Fatbilly in your back and head back to your camp.

[do fx addStatusValue("TelAdreTripxi", 2, 1)][do fx createKeyItem("Tripxi Fatbilly", 0, 0, 0, 0)]
