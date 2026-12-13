# World layout v3: area sizes per zone and everything inside it

Revision of v2 (v2 files untouched). Arash's ask: "Area sizes for each. Anything inside them needs to fit, so Whitney's farm is about 1/4th the size of a small Gobboree map." Nothing here is built. Anything not from CoCX canon or an Arash ruling is marked **proposal**.

## Scale anchors

- Gobboree beta 115 Small map = **400x280 tiles** = one minotaur camp = Bazaar = He'Xin Dao.
- **Whitney's farm = 1/4 of a Small map by area = 200x140 tiles** (half the width and half the height). Anchor from Arash.
- 1 screen = 32x16 tiles. Small map = 12.5 x 17.5 screens. Farm = 6.25 x 8.75 screens.
- Tile aspect treated as 1:1; the images keep that aspect.

## Size classes used for the rest (all proposals unless noted)

| Class | Size (tiles) | vs Small map | Examples |
|---|---|---|---|
| Tiny spot | 20x20 to 40x30 | < 1% | seep, fountain, Sonia's cave, salon |
| Small site | 60x40 to 80x60 | ~2% | shrines, hidden cave, NPC camp |
| Dungeon entrance | 80x60 to 120x80 | ~3-9% | Bee Hive, Sand Witch Cave, Den of Desire |
| Large dungeon entrance / mine | 120x80 to 200x160 | ~9-29% | Factory, Demon Lab, Ebon Labyrinth, quarry |
| Farm-size town | 200x140 | 25% (farm = ruling) | Wood Elves grove, Owca, Troll Village, Temple of the Divine |
| Big dungeon / pyramid | 300x200 to 300x240 | 54-64% | Ancient Pyramid, Anzu's Palace, Sunken City |
| Village | 300x210 | 56% | Amily's town |
| Small-map settlement | 400x280 | 100% (ruling) | minotaur camps, Bazaar, He'Xin Dao, goblin city, burnt forest chunk, Marae's island |
| Big city | 600x420 | 225% (Gobboree Medium) | Tel'Adre, Lethice's Keep |

## Zone table: the 29 surface zones (each with fill)

Fill = sum of sub-location footprints / zone area. Nested items (Temple of Marae inside Marae's island) are not counted twice. Target: mostly open wilderness, under about 25%.

| ID | Zone | Chain / layer | areaLevel | Size (tiles) | Screens (32x16) | Sub-locations | Sub-location tiles | Fill % |
|---|---|---|---|---|---|---|---|---|
| P | **Portal Clearing** | Portal root | 0 | 400x280 | 12.5x17.5 | none in source | 0 | 0.0% |
| FO | **Forest Outer** | Forest F1 | 0 | 1,200x840 | 37.5x52.5 | Burnt forest chunk (ridge, Grebial, goblin camp) | 112,000 | 11.1% |
| FI | **Forest Inner** | Forest F2 | 3 | 1,200x840 | 37.5x52.5 | Wood Elves grove; Bee Hive | 35,000 | 3.5% |
| DW | **Deepwoods** | Forest F3 | 7 | 1,600x840 | 50x52.5 | Zetaz's Deep Cave; Kitsune Shrine; Twilight Grove; Troll Village | 59,200 | 4.4% |
| LK | **Lake** | Lake L1 | 0 | 2,000x840 | 62.5x52.5 | Marae's Island; Temple of Marae (nested); Whitney's Farm; Amily's Town (fixed); Factory fluid seep; Rathazul's lakeside camp | 206,200 | 12.3% |
| DO | **Desert Outer** | Desert D1 | 1 | 1,600x840 | 50x52.5 | Tel'Adre; Sand Witch Cave; Oasis; Ant Colony; Corrupting fountain | 283,400 | 21.1% |
| DI | **Desert Inner** | Desert D2 | 10 | 1,600x840 | 50x52.5 | Lucia's camp (over the dune crest); Desert ruins | 37,600 | 2.8% |
| DD | **Deep Desert** | Desert D3 | 65 | 2,400x1,120 | 75x70 | Ancient Pyramid | 72,000 | 2.7% |
| BB | **Battlefield Boundary** | Battlefield B1 | 16 | 1,200x840 | 37.5x52.5 | Dilapidated Shrine | 2,400 | 0.2% |
| BO | **Battlefield Outer** | Battlefield B2 | 19 | 1,600x1,120 | 50x70 | none in source | 0 | 0.0% |
| BI | **Battlefield Inner** | Battlefield B3 | 25 | 1,600x1,120 | 50x70 | none in source | 0 | 0.0% |
| HL | **Hills** | Mountain M1 | 5 | 1,600x840 | 50x52.5 | He'Xin Dao; River Dungeon; Hidden Cave | 136,000 | 10.1% |
| LM | **Low Mountains** | Mountain M2 | 15 | 1,600x840 | 50x52.5 | Goblin Origin City; Minotaur camp; Lynnette's Salon (cave); Quarry | 253,200 | 18.8% |
| MT | **Mountain** | Mountain M3 | 30 | 2,000x1,120 | 62.5x70 | Factory; Demon Laboratory; Mindbreaker cave; Minotaur camp; Minotaur camp | 319,000 | 14.2% |
| HM | **High Mountains** | Mountain M4 | 55 | 2,400x1,120 | 75x70 | Temple of the Divine; Phoenix Tower; Lethice's Keep (D3); Minotaur camp; Nekobake Inn; Avian Cave | 408,000 | 15.2% |
| CR | **Volcanic Crag** | Mountain / Hot M5 = H4 | 65 | 2,000x1,400 | 62.5x87.5 | none in source | 0 | 0.0% |
| PL | **Plains** | Plains P1 | 9 | 2,000x840 | 62.5x52.5 | Bizarre Bazaar; Owca | 140,000 | 8.3% |
| SW | **Swamp** | Plains P2 | 13 | 1,200x840 | 37.5x52.5 | Sonia Dalton's creek cave | 1,200 | 0.1% |
| BG | **Bog** | Plains P3 | 23 | 1,200x840 | 37.5x52.5 | none in source | 0 | 0.0% |
| BR | **Blight Ridge** | Plains P3 | 21 | 1,200x840 | 37.5x52.5 | Den of Desire | 9,600 | 1.0% |
| DR | **Defiled Ravine** | Plains P4 | 36 | 1,600x840 | 50x52.5 | Defiled Temple; Ravine mine | 37,600 | 2.8% |
| BE | **Beach** | Plains P4 | 25 | 2,400x560 | 75x35 | Beach mine | 9,600 | 0.7% |
| OC | **Ocean** | Sea S1 | 25 | 2,400x840 | 75x52.5 | The Trench; Sunken City | 88,000 | 4.4% |
| DS | **Deep Sea** | Sea S2 | 45 | 2,400x840 | 75x52.5 | none in source | 0 | 0.0% |
| CV | **Caves** | Caves C1 | 30 | 1,600x840 | 50x52.5 | Ebon Labyrinth; Mine | 41,600 | 3.1% |
| DC | **Deep Caves** | Caves C2 (z-link) | 65 | 1,600x1,120 | 50x70 | none in source | 0 | 0.0% |
| TU | **Tundra** | Caves / Cold C2 | 35 | 2,000x840 | 62.5x52.5 | Tundra mine | 9,600 | 0.6% |
| GR | **Glacial Rift** | Caves / Cold C3 | 65 | 2,000x1,120 | 62.5x70 | Anzu's Palace; Ruined Shrine | 74,400 | 3.3% |
| AS | **Ashlands** | Caves / Hot C2 | 35 | 1,600x1,120 | 50x70 | Ashlands mine | 9,600 | 0.5% |

## Zone table: the 33 interior zones (17 towns/places/temples + 16 dungeons, same list as v2)

These sit inside a surface zone; the size is the interior zone's own footprint. The 4 minotaur camps, the NPC homes and the small sites (mines, oasis, ruins...) are sub-locations, not counted in the 62, exactly as in v2.

| # | Zone | Kind | Inside | Size (tiles) | Screens (32x16) | Status | Source |
|---|---|---|---|---|---|---|---|
| 1 | Marae's Island | town/village | Lake | 400x280 | 12.5x17.5 | canon | Boat.as:39; Marae.as |
| 2 | Temple of Marae | temple | Lake | 100x70 | 3.125x4.375 | proposal | new (Arash: temples) |
| 3 | Whitney's Farm | farm | Lake | 200x140 | 6.25x8.75 | ruling | Farm.as:63; Arash ruling |
| 4 | Amily's Town (fixed) | town/village | Lake | 300x210 | 9.375x13.125 | proposal | Lake.as:70 (village); TownRuins |
| 5 | Wood Elves grove | town/village | Forest Inner | 200x140 | 6.25x8.75 | canon | WoodElves.as:138 |
| 6 | Bee Hive | dungeon entrance | Forest Inner | 100x70 | 3.125x4.375 | canon | Camp.as:4672 |
| 7 | Zetaz's Deep Cave | dungeon entrance | Deepwoods | 120x80 | 3.75x5 | canon | Forest.as:796; DeepCave.as:24 |
| 8 | Kitsune Shrine | shrine | Deepwoods | 60x40 | 1.875x2.5 | canon | Forest.as:572 |
| 9 | Twilight Grove | dungeon entrance | Deepwoods | 160x120 | 5x7.5 | proposal | TwilightGrove.as (no discovery text) |
| 10 | Troll Village | town/village | Deepwoods | 200x140 | 6.25x8.75 | canon | TrollVillage.as:113 |
| 11 | Tel'Adre | city | Desert Outer | 600x420 | 18.75x26.25 | canon | Exploration.as:1219; TelAdre.as:57 |
| 12 | Sand Witch Cave | dungeon entrance | Desert Outer | 100x70 | 3.125x4.375 | canon | Desert.as:166; DesertCave.as |
| 13 | Ancient Pyramid | dungeon entrance | Deep Desert | 300x240 | 9.375x15 | proposal | AncientPyramid.as (no discovery text) |
| 14 | Dilapidated Shrine | shrine | Battlefield Boundary | 60x40 | 1.875x2.5 | canon | BattlefieldBoundary.as:107 |
| 15 | He'Xin Dao | city | Hills | 400x280 | 12.5x17.5 | ruling | HeXinDao.as; Exploration.as:1375 |
| 16 | River Dungeon | dungeon entrance | Hills | 160x120 | 5x7.5 | proposal | RiverDungeon.as; JourneyToTheEast.as |
| 17 | Hidden Cave | dungeon entrance | Hills | 80x60 | 2.5x3.75 | proposal | Exploration.as:1561 (Lv6+) |
| 18 | Goblin Origin City | city | Low Mountains | 400x280 | 12.5x17.5 | ruling | new (Arash) |
| 19 | Factory | dungeon entrance | Mountain | 300x200 | 9.375x12.5 | canon | Factory.as:32 |
| 20 | Demon Laboratory | dungeon entrance | Mountain | 200x140 | 6.25x8.75 | canon | DemonLab.as:127; Mountain.as:522 |
| 21 | Mindbreaker cave | dungeon entrance | Mountain | 100x70 | 3.125x4.375 | canon | Mountain.as:462 |
| 22 | Temple of the Divine | temple | High Mountains | 200x140 | 6.25x8.75 | canon | HighMountains.as:99 |
| 23 | Phoenix Tower | dungeon entrance | High Mountains | 80x80 | 2.5x5 | canon | HelDungeon.as:176 |
| 24 | Lethice's Keep (D3) | city | High Mountains | 600x420 | 18.75x26.25 | canon | HighMountains.as:54; D3.as |
| 25 | Bizarre Bazaar | city | Plains | 400x280 | 12.5x17.5 | ruling | Bazaar.as:34 |
| 26 | Owca | town/village | Plains | 200x140 | 6.25x8.75 | canon | Plains.as:192; Owca.as |
| 27 | Den of Desire | dungeon entrance | Blight Ridge | 120x80 | 3.75x5 | canon | BlightRidge.as:48 |
| 28 | Defiled Temple | temple | Defiled Ravine | 200x140 | 6.25x8.75 | proposal | new (Arash: temples) |
| 29 | The Trench | town/village | Ocean | 200x140 | 6.25x8.75 | proposal | TheTrench.as (no area given) |
| 30 | Sunken City | dungeon entrance | Ocean | 300x200 | 9.375x12.5 | proposal | SunkenCity.as (no area given) |
| 31 | Ebon Labyrinth | dungeon entrance | Caves | 200x160 | 6.25x10 | canon | Caves.as:62 |
| 32 | Mine | dungeon entrance | Caves | 120x80 | 3.75x5 | canon | Caves.as:95 |
| 33 | Anzu's Palace | dungeon entrance | Glacial Rift | 300x240 | 9.375x15 | canon | GlacialRift.as:114 |

Interior zones listed: 33.


## Per-zone sub-location tables

### Forest Outer

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Burnt forest chunk (ridge, Grebial, goblin camp) | NPC home | sub-location | 400x280 | 12.5x17.5 | 11.1% | canon | rp/world-state.md; rp/bad-end-npcs.md (place is campaign canon) | size is a proposal |

### Forest Inner

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Wood Elves grove | town/village | yes | 200x140 | 6.25x8.75 | 2.8% | canon | WoodElves.as:138 | = farm |
| Bee Hive | dungeon entrance | yes | 100x70 | 3.125x4.375 | 0.7% | canon | Camp.as:4672 | entrance only |

### Deepwoods

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Zetaz's Deep Cave | dungeon entrance | yes | 120x80 | 3.75x5 | 0.7% | canon | Forest.as:796; DeepCave.as:24 |  |
| Kitsune Shrine | shrine | yes | 60x40 | 1.875x2.5 | 0.2% | canon | Forest.as:572 |  |
| Twilight Grove | dungeon entrance | yes | 160x120 | 5x7.5 | 1.4% | proposal | TwilightGrove.as (no discovery text) | placement proposal |
| Troll Village | town/village | yes | 200x140 | 6.25x8.75 | 2.1% | canon | TrollVillage.as:113 | = farm |

### Lake

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Marae's Island | town/village | yes | 400x280 | 12.5x17.5 | 6.7% | canon | Boat.as:39; Marae.as | boat only; includes Temple of Marae |
| Temple of Marae | temple | yes | 100x70 | 3.125x4.375 | (nested in Marae's Island, not counted) | proposal | new (Arash: temples) | on the island, inside LK1 footprint; not counted twice |
| Whitney's Farm | farm | yes | 200x140 | 6.25x8.75 | 1.7% | ruling | Farm.as:63; Arash ruling | 1/4 of a Small Gobboree map, anchor |
| Amily's Town (fixed) | town/village | yes | 300x210 | 9.375x13.125 | 3.8% | proposal | Lake.as:70 (village); TownRuins | fixed place; size proposal |
| Factory fluid seep | feature | sub-location | 40x20 | 1.25x1.25 | 0.0% | canon | Factory.as:34; Arash canon note | steady flow, not a gush |
| Rathazul's lakeside camp | NPC home | sub-location | 60x40 | 1.875x2.5 | 0.1% | proposal | Lake.as:252 (Rathazul encounter) | size + placement proposal |

### Desert Outer

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Tel'Adre | city | yes | 600x420 | 18.75x26.25 | 18.8% | canon | Exploration.as:1219; TelAdre.as:57 | big city; Gobboree Medium footprint; Grenda at Urta's house |
| Sand Witch Cave | dungeon entrance | yes | 100x70 | 3.125x4.375 | 0.5% | canon | Desert.as:166; DesertCave.as |  |
| Oasis | feature | sub-location | 160x120 | 5x7.5 | 1.4% | canon | Desert.as:230 | demon oasis |
| Ant Colony | feature | sub-location | 80x60 | 2.5x3.75 | 0.4% | canon | Desert.as:148 |  |
| Corrupting fountain | feature | sub-location | 20x20 | 0.625x1.25 | 0.0% | canon | Desert.as:216 |  |

### Desert Inner

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Lucia's camp (over the dune crest) | NPC home | sub-location | 120x80 | 3.75x5 | 0.7% | canon | rp/bad-end-npcs.md | Sarah + Liaza |
| Desert ruins | feature | sub-location | 200x140 | 6.25x8.75 | 2.1% | canon | Desert.as:392 (place canon) | size is a proposal |

### Deep Desert

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Ancient Pyramid | dungeon entrance | yes | 300x240 | 9.375x15 | 2.7% | proposal | AncientPyramid.as (no discovery text) | placement proposal |

### Battlefield Boundary

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Dilapidated Shrine | shrine | yes | 60x40 | 1.875x2.5 | 0.2% | canon | BattlefieldBoundary.as:107 |  |

### Hills

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| He'Xin Dao | city | yes | 400x280 | 12.5x17.5 | 8.3% | ruling | HeXinDao.as; Exploration.as:1375 | 1 Small map; placement proposal |
| River Dungeon | dungeon entrance | yes | 160x120 | 5x7.5 | 1.4% | proposal | RiverDungeon.as; JourneyToTheEast.as | reached through He'Xin Dao |
| Hidden Cave | dungeon entrance | yes | 80x60 | 2.5x3.75 | 0.4% | proposal | Exploration.as:1561 (Lv6+) | placement proposal |

### Low Mountains

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Goblin Origin City | city | yes | 400x280 | 12.5x17.5 | 8.3% | ruling | new (Arash) | 1 Small map; location proposal |
| Minotaur camp | minotaur camp | sub-location | 400x280 | 12.5x17.5 | 8.3% | ruling | Arash ruling 6 |  |
| Lynnette's Salon (cave) | NPC home | sub-location | 40x30 | 1.25x1.875 | 0.1% | canon | Mountain.as:297 | low mountains |
| Quarry | mine/quarry | sub-location | 200x140 | 6.25x8.75 | 2.1% | canon | Mountain.as:428 | low mountains; = farm |

### Mountain

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Factory | dungeon entrance | yes | 300x200 | 9.375x12.5 | 2.7% | canon | Factory.as:32 | visible from the lake |
| Demon Laboratory | dungeon entrance | yes | 200x140 | 6.25x8.75 | 1.2% | canon | DemonLab.as:127; Mountain.as:522 |  |
| Mindbreaker cave | dungeon entrance | yes | 100x70 | 3.125x4.375 | 0.3% | canon | Mountain.as:462 |  |
| Minotaur camp | minotaur camp | sub-location | 400x280 | 12.5x17.5 | 5.0% | ruling | Arash ruling 6 |  |
| Minotaur camp | minotaur camp | sub-location | 400x280 | 12.5x17.5 | 5.0% | ruling | Arash ruling 6 |  |

### High Mountains

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Temple of the Divine | temple | yes | 200x140 | 6.25x8.75 | 1.0% | canon | HighMountains.as:99 |  |
| Phoenix Tower | dungeon entrance | yes | 80x80 | 2.5x5 | 0.2% | canon | HelDungeon.as:176 |  |
| Lethice's Keep (D3) | city | yes | 600x420 | 18.75x26.25 | 9.4% | canon | HighMountains.as:54; D3.as | own sub-city; size proposal |
| Minotaur camp | minotaur camp | sub-location | 400x280 | 12.5x17.5 | 4.2% | ruling | Arash ruling 6 |  |
| Nekobake Inn | town/village | sub-location | 80x60 | 2.5x3.75 | 0.2% | canon | HighMountains.as:141 |  |
| Avian Cave | dungeon entrance | sub-location | 80x60 | 2.5x3.75 | 0.2% | canon | HighMountains.as:108 |  |

### Plains

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Bizarre Bazaar | city | yes | 400x280 | 12.5x17.5 | 6.7% | ruling | Bazaar.as:34 | 1 Small map |
| Owca | town/village | yes | 200x140 | 6.25x8.75 | 1.7% | canon | Plains.as:192; Owca.as | = farm |

### Swamp

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Sonia Dalton's creek cave | NPC home | sub-location | 40x30 | 1.25x1.875 | 0.1% | canon | rp/bad-end-npcs.md | remnants only |

### Blight Ridge

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Den of Desire | dungeon entrance | yes | 120x80 | 3.75x5 | 1.0% | canon | BlightRidge.as:48 |  |

### Defiled Ravine

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Defiled Temple | temple | yes | 200x140 | 6.25x8.75 | 2.1% | proposal | new (Arash: temples) | size proposal |
| Ravine mine | mine/quarry | sub-location | 120x80 | 3.75x5 | 0.7% | canon | DefiledRavine.as:89 |  |

### Beach

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Beach mine | mine/quarry | sub-location | 120x80 | 3.75x5 | 0.7% | canon | Beach.as:220 |  |

### Ocean

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| The Trench | town/village | yes | 200x140 | 6.25x8.75 | 1.4% | proposal | TheTrench.as (no area given) | placement proposal; Arigean home |
| Sunken City | dungeon entrance | yes | 300x200 | 9.375x12.5 | 3.0% | proposal | SunkenCity.as (no area given) | placement proposal |

### Caves

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Ebon Labyrinth | dungeon entrance | yes | 200x160 | 6.25x10 | 2.4% | canon | Caves.as:62 |  |
| Mine | dungeon entrance | yes | 120x80 | 3.75x5 | 0.7% | canon | Caves.as:95 |  |

### Tundra

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Tundra mine | mine/quarry | sub-location | 120x80 | 3.75x5 | 0.6% | canon | Tundra.as:97 |  |

### Glacial Rift

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Anzu's Palace | dungeon entrance | yes | 300x240 | 9.375x15 | 3.2% | canon | GlacialRift.as:114 |  |
| Ruined Shrine | shrine | sub-location | 60x40 | 1.875x2.5 | 0.1% | canon | GlacialRift.as:129 |  |

### Ashlands

| Sub-location | Kind | In the 62? | Size (tiles) | Screens | % of zone | Status | Source | Note |
|---|---|---|---|---|---|---|---|---|
| Ashlands mine | mine/quarry | sub-location | 120x80 | 3.75x5 | 0.5% | canon | Ashlands.as:91 |  |

Surface zones with no fixed sub-location in the source: Portal Clearing, Battlefield Outer, Battlefield Inner, Volcanic Crag, Bog, Deep Sea, Deep Caves. (Encounters there are wandering monsters/NPCs, not places.)

## Totals

- **World bounding box: 15,200 x 6,160 tiles** (475x385 screens). Same as v2; no surface zone was resized.
- Surface land inside the 29 surface zones: 45,808,000 tiles.
- Sub-location footprints total 2,345,200 tiles = 5.1% of surface land. Fullest zone: Desert Outer 21.1%.

- **Zones: 62** = 29 surface zones (portal clearing + 28 wilderness) + 17 towns/places/temples + 16 dungeons, unchanged from v2. The 22 extra sub-locations (4 minotaur camps, NPC homes, mines, oasis, ruins, shrines, fountains) are listed inside their zones but are not counted as zones.

## Zones grown

- **None.** Every zone's sub-locations fit with room to spare. Surface zone sizes are the same as v2.

## Proposals (all sizes other than the two anchors, plus new placements)

- **Size classes:** everything except Whitney's farm (200x140), the minotaur camps, the Bazaar and He'Xin Dao (400x280) is a proposal sized relative to those anchors.
- **Tel'Adre and Lethice's Keep are 600x420** (Gobboree Medium footprint), bigger than a Small map as asked. Goblin Origin City stays at one Small map.
- **Amily's town 300x210**, village-size; it was a random lake roll in canon and is fixed here (v2 proposal kept).
- **Dungeon sizes are entrance footprints on the overworld;** the dungeon interiors are separate room maps and are not counted in the fill.
- **New sub-locations found in the source** (mines in the Ashlands, Beach, Tundra and Defiled Ravine; quarry and salon in the Low Mountains; Nekobake Inn and Avian Cave in the High Mountains; oasis, ant colony and fountain in Desert Outer; ruins in Desert Inner; ruined shrine in the Glacial Rift; Rathazul's lakeside camp at the lake). Sizes and spots are proposals.
- **Burnt forest chunk = 1 Small map (400x280)** inside Forest Outer. Canon gives no size.
- **Placements carried over from v2** that the source does not give (He'Xin Dao, River Dungeon, Hidden Cave, Twilight Grove, Ancient Pyramid, Trench, Sunken City, Goblin city) stay proposals.
