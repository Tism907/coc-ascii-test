<<<PACK>>>
<<<SCENE>>>
---
id: "abstract_pill_crafting_content.print_refinement_chances"
npc: "abstract_pill_crafting_content"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AbstractPillCraftingContent.as:56"
todo: 3
---
**Refinement chances**:<ul></ul>[if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit")))]

You can't fit more spirit stones in the furnace![if (flag.SILLY_MODE_ENABLE_FLAG)] The pile emits an eerie blue glow and you hear a chaotic, intermittent clicking noise.[/if][/if]

<<<SCENE>>>
---
id: "abstract_pill_crafting_content.print_stones_in_furnace"
npc: "abstract_pill_crafting_content"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AbstractPillCraftingContent.as:86"
todo: 4
---
**Spirit Stones**: [$ todo("furnaceStones")]/[$ fn("abstract_pill_crafting_content.stoneSafeLimit")]. [if ((flag.SILLY_MODE_ENABLE_FLAG && (todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit"))))]**WARNING: Prepare for unforeseen consequences. **[else][if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneSafeLimit")))]This is maximum safe value.[else][if ((todo("furnaceStones") > fn("abstract_pill_crafting_content.stoneSafeLimit")))]**WARNING: Too many spirit stones. **[/if][/if][/if]

<<<SCENE>>>
---
id: "abstract_pill_crafting_content.clean_the_furnace"
npc: "abstract_pill_crafting_content"
image: null
gates: []
effects: []
choices: []
next: "abstract_pill_crafting_content.crafting_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AbstractPillCraftingContent.as:115"
todo: 5
---
[if ((todo("furnaceStones") > 0))]
You take [$ todo("numberOfThings(furnaceStones, 'spirit stone', 'spirit stones")] out and store them back in your pocket.[do flag SPIRIT_STONES += todo("furnaceStones")][/if]

<<<SCENE>>>
---
id: "abstract_pill_crafting_content.crafting_menu"
npc: "abstract_pill_crafting_content"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AbstractPillCraftingContent.as:31"
todo: 0
---


<<<SCENE>>>
---
id: "alchemy_extraction.extraction_menu"
npc: "alchemy_extraction"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AlchemyExtraction.as:88"
todo: 43
---
[if ((todo("alembicItemCount") > 0))]You have [$ todo("alembicItemCount")] x [$ todo("alembicItem.longNameBase")][if (todo("alembicCatalyst"))] and [$ todo("alembicCatalyst.longName")][/if] in your [$ fn("alchemy_extraction.alembicName")]. [else][if (todo("alembicCatalyst"))]Your [$ fn("alchemy_extraction.alembicName")] is empowered by [$ todo("alembicCatalyst.longName")], but doesn't contain any processable material. [else]Your [$ fn("alchemy_extraction.alembicName")] is empty. [/if][/if]

**Tool quality**: [$ fn("alchemy_extraction.alembicName")]
**Catalyst**: [if (todo("alembicCatalyst"))][$ todo("alembicCatalyst.longName")][else]*none*[/if]
**Ingredient**: [if (todo("alembicItem"))][$ todo("alembicItemCount")] x [$ todo("alembicItem.longNameBase")][else]*none*[/if]
**Skill**: [$ player.alchemySkillLevel]
**Refinement chances**:<ul>[if ((todo("chances(0)") > 0))]<li>Failure: [$ todo("floor(chances(0))")]%</li>[/if][if ((todo("chances(1)") > 0))]<li>Substance: [$ todo("floor(chances(1))")]%</li>[/if][if ((todo("chances(2)") > 0))]<li>Essence: [$ todo("floor(chances(2))")]%</li>[/if][if ((todo("chances(3)") > 0))]<li>Residue: [$ todo("floor(chances(3))")]%</li>[/if][if ((todo("chances(4)") > 0))]<li>Pigment: [$ todo("floor(chances(4))")]%</li>[/if]</ul>**Yield**: x[$ floor(fn("alchemy_extraction.alembicYield"))][if ((fn("alchemy_extraction.alembicYield") != floor(fn("alchemy_extraction.alembicYield"))))] ([$ round(((fn("alchemy_extraction.alembicYield") - floor(fn("alchemy_extraction.alembicYield"))) * 100))]% for x[$ floor(fn("alchemy_extraction.alembicYield"))]1)[/if][if (todo("alembicItem"))]
**Output:**<ul></ul>[/if]

<<<SCENE>>>
---
id: "alchemy_extraction.do_extract"
npc: "alchemy_extraction"
image: null
gates: []
effects: []
choices: []
next: "alchemy_extraction.extraction_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/AlchemyExtraction.as:194"
todo: 26
---
You dissolve the [$ todo("alembicItem.longNameBase")] in the mixture and start the fire. You calmly watch the fumes raise and condense...

[if ((0 == 0))]Unfortunately, the refining process resulted in a **complete failure**!
You've 'refined' [if ((todo("alembicItemCount") > 1))][$ todo("alembicItemCount")] x [$ todo("alembicItem.longNameBase")][else][$ todo("alembicItem.longName")][/if] into [$ todo("numberOfThings(failures, 'blob', 'blobs')")] of stinky goo...[else][do fx giveAlchemyXP(0)][if ((0 == 0))]The refining process was a **complete success**!
[/if]You've refined [$ todo("alembicItemCount")] x [$ todo("alembicItem.longNameBase")] into[if ((todo("list.length") == 1))] [$ todo("numberOfThings(list(0)(1), ac.name())")][if ((fn("crafting.addAlchemyReagent", todo("ac"), todo("list(0)(1)")) >= fn("crafting.maxReagentCount")))] (MAX)[/if][else]:<ul></ul>[/if][if ((0 > 0))][if ((todo("list.length") == 1))] [else]...[/if]and [$ todo("numberOfThings(failures, 'blob', 'blobs')")] of stinky goo[/if][if ((todo("list.length") == 1))].[/if][/if]

<<<SCENE>>>
---
id: "mutagen_pill_crafting.crafting_menu"
npc: "mutagen_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/MutagenPillCrafting.as:22"
todo: 27
---
**Tool quality**: [$ fn("abstract_pill_crafting_content.furnaceName")]
**Substance**: [if (todo("furnaceSubstance"))][$ todo("AlchemyLib.Substances(furnaceSubstance).name")][else]*none*[/if]
**Essence**: [if (todo("furnaceEssence"))][$ todo("AlchemyLib.Essences(furnaceEssence).name")][else]*none*[/if]
**Spirit Stones**: [$ todo("furnaceStones")]/[$ fn("abstract_pill_crafting_content.stoneSafeLimit")]. [if ((flag.SILLY_MODE_ENABLE_FLAG && (todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit"))))]**WARNING: Prepare for unforeseen consequences. **[else][if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneSafeLimit")))]This is maximum safe value.[else][if ((todo("furnaceStones") > fn("abstract_pill_crafting_content.stoneSafeLimit")))]**WARNING: Too many spirit stones. **[/if][/if][/if]
**Skill**: [$ player.alchemySkillLevel]
**Result**: [if ((todo("debug") || fn("crafting.isTfPillKnown", todo("furnaceSubstance"), todo("furnaceEssence"))))][if (todo("Transformation.findSETf(furnaceSubstance, furnaceEssence)"))][$ todo("tf.alchemyLongName")][else]**Impossible combination!**[/if][else]???[/if]
**Refinement chances**:<ul></ul>[if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit")))]

You can't fit more spirit stones in the furnace![if (flag.SILLY_MODE_ENABLE_FLAG)] The pile emits an eerie blue glow and you hear a chaotic, intermittent clicking noise.[/if][/if]

<<<SCENE>>>
---
id: "mutagen_pill_crafting.do_refine_pill"
npc: "mutagen_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/MutagenPillCrafting.as:74"
todo: 36
---
The soulforce-powered furnace roars and dissolves the ingredients into tiny particles. They circle in complicated orbits, intertwine and recombine in seemingly chaotic ways until forming a turbulent cloud. [if ((todo("furnaceStones") > 0))]The [if ((todo("furnaceStones") > 1))]spirit stones[else]spirit stone[/if] crumble and release the soulforce, fueling the process and empowering the mixture. [/if][pg][if ((todo("pillPower") == 0))]The cloud slows down then suddenly **collapses in violent implosion**, covering the area in smoke and soot. Unfortunately, the refining had failed.

Cleaning this mess would take some time...[do fx giveAlchemyXP(todo("AlchemyLib.PillPowerTiers(0).xp"))][do goto @camp][else]The whirling cloud slows down, then shrinks into [$ todo("numberOfThings(npills, 'cherry-sized orb', 'cherry-sized orb")] at the bottom of the furnace.

[if (todo("Transformation.findSETf(furnaceSubstance, furnaceEssence)"))]**You've successfully refined [if ((1 > 1))][$ 1] x [else]a [/if][$ todo("pill.longNameBase")]!**[do fx giveAlchemyXP(todo("AlchemyLib.PillPowerTiers(pillPower).xp"))][do fx takeItem("pill")][do goto mutagen_pill_crafting.crafting_menu][else]However, [if ((1 > 1))]they crumble[else]it crumbles[/if] into gray dust due to incompatibility. **It seems that you can't refine [$ todo("AlchemyLib.Essences(furnaceEssence).name")] essence with [$ todo("AlchemyLib.Substances(furnaceSubstance).name")] substance!**[do fx giveAlchemyXP(todo("AlchemyLib.PillPowerTiers(0).xp"))][do goto mutagen_pill_crafting.crafting_menu][/if][/if]

<<<SCENE>>>
---
id: "mutagen_pill_crafting.clean_the_furnace"
npc: "mutagen_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/MutagenPillCrafting.as:134"
todo: 27
---
[if ((todo("furnaceSubstance") != 0))]
You carefully collect the [$ todo("AlchemyLib.Substances(furnaceSubstance).name")] substance and put it back in into your alchemical storage.[/if][if ((todo("furnaceEssence") != 0))]
You carefully collect the [$ todo("AlchemyLib.Essences(furnaceEssence).name")] essence and put it back in into your alchemical storage.[/if]

<<<SCENE>>>
---
id: "stat_pill_crafting.crafting_menu"
npc: "stat_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/StatPillCrafting.as:46"
todo: 32
---
**Tool quality**: [$ fn("abstract_pill_crafting_content.furnaceName")]
**Ingredient 1**: [if (todo("furnaceIngredient1"))][$ todo("furnaceIngredient1.longNameBase")][else]*none*[/if]
**Ingredient 2**: [if (todo("furnaceIngredient2"))][$ todo("furnaceIngredient2.longNameBase")][else]*none*[/if]
**Residue**: [if (todo("furnaceResidue"))][$ todo("AlchemyLib.Residues(furnaceResidue).name")][else]*none*[/if]
**Spirit Stones**: [$ todo("furnaceStones")]/[$ fn("abstract_pill_crafting_content.stoneSafeLimit")]. [if ((flag.SILLY_MODE_ENABLE_FLAG && (todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit"))))]**WARNING: Prepare for unforeseen consequences. **[else][if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneSafeLimit")))]This is maximum safe value.[else][if ((todo("furnaceStones") > fn("abstract_pill_crafting_content.stoneSafeLimit")))]**WARNING: Too many spirit stones. **[/if][/if][/if]
**Skill**: [$ player.alchemySkillLevel]
**Result**: [if ((todo("currentRecipe()") == "StatBonus"))][$ todo("AlchemyLib.Residues(furnaceResidue).name")] enhancing pill[else]Stinky goo[/if]
**Refinement chances**:<ul></ul>[if ((todo("furnaceStones") == fn("abstract_pill_crafting_content.stoneLimit")))]

You can't fit more spirit stones in the furnace![if (flag.SILLY_MODE_ENABLE_FLAG)] The pile emits an eerie blue glow and you hear a chaotic, intermittent clicking noise.[/if][/if]

<<<SCENE>>>
---
id: "stat_pill_crafting.do_refine_pill"
npc: "stat_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/StatPillCrafting.as:112"
todo: 20
---
The soulforce-powered furnace roars and dissolves the ingredients into tiny particles. They circle in complicated orbits, intertwine and recombine in seemingly chaotic ways until forming a turbulent cloud. [if ((todo("furnaceStones") > 0))]The [if ((todo("furnaceStones") > 1))]spirit stones[else]spirit stone[/if] crumble and release the soulforce, fueling the process and empowering the mixture. [/if][pg][if (!(todo("itemTemplates.createStatBonusPill(furnaceResidue, pillPower)")))]The cloud slows down then suddenly **collapses in violent implosion**, covering the area in smoke and soot. Unfortunately, the refining had failed.

Cleaning this mess would take some time...[do fx giveAlchemyXP(todo("AlchemyLib.PillPowerTiers(0).xp"))][do goto @camp][else]The whirling cloud slows down, then shrinks into [$ todo("numberOfThings(npills, 'cherry-sized orb', 'cherry-sized orb")] at the bottom of the furnace.

**You've successfully refined [if ((1 > 1))][$ 1] x [else]a [/if][$ todo("pill.longNameBase")]!**[do fx giveAlchemyXP(todo("AlchemyLib.PillPowerTiers(pillPower).xp"))][do fx takeItem("pill")][do goto stat_pill_crafting.crafting_menu][/if]

<<<SCENE>>>
---
id: "stat_pill_crafting.clean_the_furnace"
npc: "stat_pill_crafting"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Crafting/StatPillCrafting.as:194"
todo: 26
---
[if (todo("furnaceIngredient1"))][if ((todo("inventory.tryAddItemToPlayer(furnaceIngredient1)") > 0))]
You carefully collect the [$ todo("furnaceIngredient1.longNameBase")] and put it back into your inventory[else][do fx takeItem("furnaceIngredient1")][do goto stat_pill_crafting.clean_the_furnace][/if][/if][if (todo("furnaceIngredient2"))][if ((todo("inventory.tryAddItemToPlayer(furnaceIngredient2)") > 0))]
You carefully collect the [$ todo("furnaceIngredient2.longNameBase")] and put it back into your inventory[else][do fx takeItem("furnaceIngredient2")][do goto stat_pill_crafting.clean_the_furnace][/if][/if][if ((todo("furnaceResidue") != 0))]
You carefully collect the [$ todo("AlchemyLib.Substances(furnaceResidue).name")] substance and put it back in into your alchemical storage.[/if]
