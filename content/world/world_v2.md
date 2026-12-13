# World layout v2 - CoC ASCII prototype (private)

Replaces the v1 ring draft (rejected: too small, wrong shape). Map image: `world_v2.png`. Nothing here is built; this is a spec. Every placement marked *proposal* is my call, not Arash's ruling.

## How to read it

- **Unit U = 400x280 tiles** = one minotaur camp = one Gobboree beta 115 Small camp (200x140 base x2). One screen is 32x16 tiles, so U = 12.5 x 17.5 screens.
- Zone sizes are in tiles (w x h). Tile aspect is treated as 1:1, and the image keeps that aspect.
- Layers are connected only by the arrows in `world_v2.png` / the Links table. Two zones that touch with no link share an **impassable edge** (cliff, deep water, lava or wall). No fast travel; the camp is movable with supplies.
- Hops = number of links from the portal along the shortest path.

## Totals

- **World bounding box: 15,200 x 6,160 tiles** (475 x 385 screens). Zones cover 45,808,000 tiles (409 units) of that; the rest is void and impassable rim.
- **Zones: 62** = 1 portal clearing + 28 wilderness + 17 towns/places/temples + 16 dungeons. Extra markers that are not counted as zones: 4 minotaur camps, 3 NPC homes, the Factory fluid seep.
- Wilderness is 28, not 25: the source has three "deep" areas (Deep Desert, Deep Caves, Deep Sea) beyond the 25 Arash counted. `Jungle.as` and `Plateau.as` are dead code (`isDiscovered()` returns false) and are left out.
- Deepest zone: Glacial Rift, 11 hops from the portal. Longest walk is the Rift or Deep Sea; no shortcuts, so that is the intended cost.

## Wilderness zones

| ID | Zone | Chain / layer | Hops | areaLevel | Size (tiles) | Links (exits) | Gate to enter | Contents | Source |
|---|---|---|---|---|---|---|---|---|---|
| P | **Portal Clearing** | Portal root | 0 | 0 | 400x280 (12x17 scr) | to Lake; to Forest Outer | none | Fixed spawn and Arash's fixed portal. North and south rims are cliffs. Camp is movable, portal is not. | fixed spawn |
| FO | **Forest Outer** | Forest F1 | 1 | 0 | 1200x840 (37x52 scr) | from Portal Clearing; to Forest Inner; to Desert Outer | none | Burnt forest (ridge, Grebial) (NPC home, new) - Burnt chunk: the ridge, Grebial's old camp and the goblin camp. Nothing grows, imp-heavy. Marked as a sub-area, not a zone. | Forest.as:47 |
| FI | **Forest Inner** | Forest F2 | 2 | 3 | 1200x840 (37x52 scr) | from Forest Outer; to Deepwoods | Lv3 | Wood Elves grove (town/place); Bee Hive (dungeon) | Forest.as:66 |
| DW | **Deepwoods** | Forest F3 | 3 | 7 | 1600x840 (50x52 scr) | from Forest Inner | Lv7 | Zetaz's Deep Cave (dungeon); Kitsune Shrine (town/place); Twilight Grove (dungeon, new); Troll Village (town/place) | Forest.as:77 |
| LK | **Lake** | Lake L1 | 1 | 0 | 2000x840 (62x52 scr) | from Portal Clearing | none | Marae's Island (town/place); Temple of Marae (town/place, new); Whitney's Farm (town/place); Amily's Town (fixed) (town/place); Factory fluid seep (feature) - Needs a boat for the island (Boat.as:28, Lv1). East shore faces the Mountain across a 400-tile narrows (deep water + cliff). Factory is visible from here, not reachable. Izma meets you on the shore (Lake.as:218). | Lake.as:32 |
| DO | **Desert Outer** | Desert D1 | 2 | 1 | 1600x840 (50x52 scr) | from Forest Outer; to Desert Inner; to Battlefield Boundary | Lv1, dunes (open) | Tel'Adre (town/place); Sand Witch Cave (dungeon) - Hidden city behind a veil (Tel'Adre). Sarah Helida is NOT here, she is in the Inner Desert. | Desert.as:34 |
| DI | **Desert Inner** | Desert D2 | 3 | 10 | 1600x840 (50x52 scr) | from Desert Outer; to Deep Desert | Lv10 + waterskin/desert veil | Lucia's camp (NPC home, new) - Lucia's camp sits over a dune crest. Imps from Grebial's line have spread here (world-state.md). | Desert.as:57 |
| DD | **Deep Desert** | Desert D3 | 4 | 65 | 2400x1120 (75x70 scr) | from Desert Inner | Lv65 + sandstorm goggles + veil | Ancient Pyramid (dungeon, new) | DeepDesert.as:32 |
| BB | **Battlefield Boundary** | Battlefield B1 | 3 | 16 | 1200x840 (37x52 scr) | from Desert Outer; to Battlefield Outer; to Hills | Lv16, trench line (open) | Dilapidated Shrine (town/place) | BattlefieldBoundary.as:189 |
| BO | **Battlefield Outer** | Battlefield B2 | 4 | 19 | 1600x1120 (50x70 scr) | from Battlefield Boundary; to Battlefield Inner | Lv19 |  | BattlefieldOuter.as:26 |
| BI | **Battlefield Inner** | Battlefield B3 | 5 | 25 | 1600x1120 (50x70 scr) | from Battlefield Outer | Lv25 (inferred) + shield/armor vs bone-field | Canon Inner Battlefield has no areaLevel const; 25 is inferred from Outer (19) and Bog/Beach (23/25). | inferred (no const in BattlefieldInner.as) |
| HL | **Hills** | Mountain M1 | 4 | 5 | 1600x840 (50x52 scr) | from Battlefield Boundary; to Low Mountains; to Plains | Lv5 | He'Xin Dao (town/place, new); River Dungeon (dungeon, new); Hidden Cave (dungeon, new) - River crosses the zone, He'Xin Dao sits on its islands. | Mountain.as:44 |
| LM | **Low Mountains** | Mountain M2 | 5 | 15 | 1600x840 (50x52 scr) | from Hills; to Mountain | Lv15 | Goblin Origin City (town/place, new); Minotaur camp (minotaur camp, new) - Minotaur camp #1 (first one a player meets). | Mountain.as:62 |
| MT | **Mountain** | Mountain M3 | 6 | 30 | 2000x1120 (62x70 scr) | from Low Mountains; to High Mountains | Lv30 + rope/climbing kit (scree cliff) | Factory (dungeon); Demon Laboratory (dungeon); Mindbreaker cave (town/place); Minotaur camp (minotaur camp, new); Minotaur camp (minotaur camp, new) - Factory pipes climb the west face toward the lake. Minotaur camps #2 and #3. | Mountain.as:73 |
| HM | **High Mountains** | Mountain M4 | 7 | 55 | 2400x1120 (75x70 scr) | from Mountain; to Volcanic Crag | Lv55 + climbing kit (sheer face) | Temple of the Divine (town/place); Phoenix Tower (dungeon); Lethice's Keep (D3) (dungeon); Minotaur camp (minotaur camp, new) - Harpy nests. Lethice's Keep is its own sub-city. Minotaur camp #4. | HighMountains.as:24 |
| CR | **Volcanic Crag** | Mountain / Hot M5 = H4 | 8 | 65 | 2000x1400 (62x87 scr) | from High Mountains; from Ashlands | Lv65 + fire resistance (lava flats); Lv65 + fire resistance (lava flats) | Reached from the High Mountains OR from the Ashlands. Both gates are the same lava flats. | VolcanicCrag.as:28 |
| PL | **Plains** | Plains P1 | 5 | 9 | 2000x840 (62x52 scr) | from Hills; to Swamp | Lv9 | Bizarre Bazaar (town/place); Owca (town/place) | Plains.as:25 |
| SW | **Swamp** | Plains P2 | 6 | 13 | 1200x840 (37x52 scr) | from Plains; to Bog; to Blight Ridge | Lv13 | Sonia Dalton's creek cave (NPC home, new) - Canon: spider-morphs, drider, Kiha. Sonia's remnants are in a creek cave. | Swamp.as:26 |
| BG | **Bog** | Plains P3 | 7 | 23 | 1200x840 (37x52 scr) | from Swamp | Lv23 |  | Bog.as:138 |
| BR | **Blight Ridge** | Plains P3 | 7 | 21 | 1200x840 (37x52 scr) | from Swamp; to Defiled Ravine; to Beach | Lv21 | Den of Desire (dungeon) | BlightRidge.as:152 |
| DR | **Defiled Ravine** | Plains P4 | 8 | 36 | 1600x840 (50x52 scr) | from Blight Ridge | Lv36 + rope descent, respirator/purity item | Defiled Temple (town/place, new) | DefiledRavine.as:26 |
| BE | **Beach** | Plains P4 | 8 | 25 | 2400x560 (75x35 scr) | from Blight Ridge; to Ocean; to Caves | Lv25 |  | Beach.as:34 |
| OC | **Ocean** | Sea S1 | 9 | 25 | 2400x840 (75x52 scr) | from Beach; to Deep Sea | Lv25 + boat | The Trench (town/place, new); Sunken City (dungeon, new) | Ocean.as:29 |
| DS | **Deep Sea** | Sea S2 | 10 | 45 | 2400x840 (75x52 scr) | from Ocean | Lv45 (inferred) + seaworthy ship | Canon DeepSea.as has no areaLevel const; 45 is inferred. | inferred (DeepSea.as has no const) |
| CV | **Caves** | Caves C1 | 9 | 30 | 1600x840 (50x52 scr) | from Beach; to Tundra; to Ashlands; to Deep Caves | Lv30 | Ebon Labyrinth (dungeon); Mine (dungeon) | Caves.as:168 |
| DC | **Deep Caves** | Caves C2 (z-link) | 10 | 65 | 1600x1120 (50x70 scr) | from Caves | Lv65 + rope + light (vertical shaft) | Underground layer of the Caves. Shown to the east for drawing only; the way in is the shaft, not an edge. | DeepCaves.as:33 |
| TU | **Tundra** | Caves / Cold C2 | 10 | 35 | 2000x840 (62x52 scr) | from Caves; to Glacial Rift | Lv35 + cold gear |  | Tundra.as:24 |
| GR | **Glacial Rift** | Caves / Cold C3 | 11 | 65 | 2000x1120 (62x70 scr) | from Tundra | Lv65 + ice axes + cold immunity | Anzu's Palace (dungeon) - Proposed placement: far east end of the cold branch, 11 hops from the portal. | GlacialRift.as:35 |
| AS | **Ashlands** | Caves / Hot C2 | 9 | 35 | 1600x1120 (50x70 scr) | to Volcanic Crag; from Caves | Lv35 + heat protection |  | Ashlands.as:114 |

Band rule: `areaLevel // 10`. Every link that jumps more than one band is gated (listed below).

## Links and gates

| From | To | Type | Requirement | Source |
|---|---|---|---|---|
| Portal Clearing | Lake | open | none | - |
| Portal Clearing | Forest Outer | open | none | - |
| Forest Outer | Forest Inner | lvl | Lv3 | Forest.as:66,154 |
| Forest Inner | Deepwoods | lvl | Lv7 | Forest.as:77,161 |
| Forest Outer | Desert Outer | lvl | Lv1, dunes (open) | Exploration.as:183 |
| Desert Outer | Desert Inner | gear | Lv10 + waterskin/desert veil | Desert.as:57; Exploration.as:190 |
| Desert Inner | Deep Desert | gear | Lv65 + sandstorm goggles + veil (band jump 5, gated) | DeepDesert.as:32 (gear = proposal) |
| Desert Outer | Battlefield Boundary | lvl | Lv16, trench line (open) | Exploration.as:198 |
| Battlefield Boundary | Battlefield Outer | lvl | Lv19 | Exploration.as:206 |
| Battlefield Outer | Battlefield Inner | gear | Lv25 (inferred) + shield/armor vs bone-field | BattlefieldBoundary/Outer discoverInner (level inferred) |
| Battlefield Boundary | Hills | lvl | Lv5 | Exploration.as:213 |
| Hills | Low Mountains | lvl | Lv15 | Exploration.as:220 |
| Low Mountains | Mountain | gear | Lv30 + rope/climbing kit (scree cliff) (band jump 2, gated) | Exploration.as:227 (gear = Arash ruling 4) |
| Mountain | High Mountains | gear | Lv55 + climbing kit (sheer face) (band jump 2, gated) | HighMountains.as:24; Exploration.as:234 |
| High Mountains | Volcanic Crag | gear | Lv65 + fire resistance (lava flats) | Arash ruling 3 (crag on top of mountains) |
| Ashlands | Volcanic Crag | gear | Lv65 + fire resistance (lava flats) (band jump 3, gated) | Exploration.as:318 (canon: crag found from Ashlands) |
| Hills | Plains | lvl | Lv9 | Exploration.as:241 |
| Plains | Swamp | lvl | Lv13 | Exploration.as:248 |
| Swamp | Bog | lvl | Lv23 | Exploration.as:255 |
| Swamp | Blight Ridge | lvl | Lv21 | Exploration.as:262 |
| Blight Ridge | Defiled Ravine | gear | Lv36 + rope descent, respirator/purity item | Exploration.as:269 (gear = proposal) |
| Blight Ridge | Beach | lvl | Lv25 | Exploration.as:276 |
| Beach | Ocean | boat | Lv25 + boat | Exploration.as:283 |
| Ocean | Deep Sea | boat | Lv45 (inferred) + seaworthy ship (band jump 2, gated) | DeepSea.as (level inferred) |
| Beach | Caves | lvl | Lv30 | Exploration.as:290 |
| Caves | Tundra | gear | Lv35 + cold gear | Exploration.as:297 |
| Tundra | Glacial Rift | gear | Lv65 + ice axes + cold immunity (band jump 3, gated) | Exploration.as:304 |
| Caves | Ashlands | gear | Lv35 + heat protection | Exploration.as:311 |
| Caves | Deep Caves | z | Lv65 + rope + light (vertical shaft) (band jump 3, gated) | DeepCaves.as:33 (shaft = proposal) |

Impassable edges (touching, no link): Desert Outer / Forest Inner; Battlefield Boundary / Forest Outer; Battlefield Boundary / Lake; Battlefield Outer / Desert Inner; Battlefield Outer / Hills; Hills / Lake; Low Mountains / Plains; Low Mountains / Swamp; Bog / Low Mountains; Bog / Mountain; Blight Ridge / Ocean; Defiled Ravine / Plains; Beach / Tundra; Deep Caves / Tundra; Ashlands / Bog.

## Settlements, dungeons, NPC homes

| Marker | Kind | Zone | Size | Source | Note |
|---|---|---|---|---|---|
| Marae's Island | town/place | Lake | 400x280 (1 camp) | Boat.as:39; Marae.as | boat only; steady flow of Factory fluid is on the lake east shore |
| Temple of Marae *(new / proposed)* | town/place | Lake | interior / point | new (Arash: temples) | on the island |
| Whitney's Farm | town/place | Lake | interior / point | Farm.as:63 | lake shore |
| Amily's Town (fixed) | town/place | Lake | interior / point | Lake.as:70 (discoverAmilyVillage); TownRuins/RuinedTownRebuilt.as | was a random lake roll; now a fixed place on the north-east shore |
| Factory fluid seep | feature | Lake | interior / point | Factory.as:34 (pipes run toward lake); Arash canon note | steady flow, not a gush |
| Burnt forest (ridge, Grebial) *(new / proposed)* | NPC home | Forest Outer | 400x280 (1 camp) | rp/world-state.md; rp/bad-end-npcs.md | Grebial + imp brood, goblin camp, ridge; nothing grows |
| Wood Elves grove | town/place | Forest Inner | interior / point | WoodElves.as:138 |  |
| Bee Hive | dungeon | Forest Inner | interior / point | Camp.as:4672 (found in the forest) | dungeon |
| Zetaz's Deep Cave | dungeon | Deepwoods | interior / point | Forest.as:796; DeepCave.as:24 |  |
| Kitsune Shrine | town/place | Deepwoods | interior / point | Forest.as:572 |  |
| Twilight Grove *(new / proposed)* | dungeon | Deepwoods | interior / point | TwilightGrove.as (no discovery text; placement = proposal) |  |
| Troll Village | town/place | Deepwoods | interior / point | TrollVillage.as:113; Exploration.as (needs Factory shut down) | "jungle" clearing; Jungle.as is dead code |
| Tel'Adre | town/place | Desert Outer | 400x280 (1 camp) | Exploration.as:1219; TelAdre.as:57 | Grenda lives at Urta's house |
| Sand Witch Cave | dungeon | Desert Outer | interior / point | Desert.as:166; DesertCave.as |  |
| Lucia's camp *(new / proposed)* | NPC home | Desert Inner | interior / point | rp/bad-end-npcs.md | Sarah Helida + Liaza, over a dune crest |
| Ancient Pyramid *(new / proposed)* | dungeon | Deep Desert | interior / point | AncientPyramid.as (no discovery text; placement = proposal) |  |
| Dilapidated Shrine | town/place | Battlefield Boundary | interior / point | BattlefieldBoundary.as:107 |  |
| He'Xin Dao *(new / proposed)* | town/place | Hills | 400x280 (1 camp) | HeXinDao.as; Exploration.as:1375 (discoverHXD, no area given) | river with islands; placement = proposal |
| River Dungeon *(new / proposed)* | dungeon | Hills | interior / point | RiverDungeon.as; JourneyToTheEast.as | reached through He'Xin Dao |
| Hidden Cave *(new / proposed)* | dungeon | Hills | interior / point | Exploration.as:1561 (generic explore, Lv6+; placement = proposal) |  |
| Goblin Origin City *(new / proposed)* | town/place | Low Mountains | 400x280 (1 camp) | new (Arash) | proposal: low mountains |
| Minotaur camp *(new / proposed)* | minotaur camp | Low Mountains | 400x280 (1 camp) | Arash ruling 6 | 1 camp = 400x280 |
| Factory | dungeon | Mountain | interior / point | Factory.as:32 | visible from the lake across the narrows |
| Demon Laboratory | dungeon | Mountain | interior / point | DemonLab.as:127; Mountain.as:522 |  |
| Mindbreaker cave | town/place | Mountain | interior / point | Mountain.as:462; Mindbreaker.as |  |
| Minotaur camp *(new / proposed)* | minotaur camp | Mountain | 400x280 (1 camp) | Arash ruling 6 |  |
| Minotaur camp *(new / proposed)* | minotaur camp | Mountain | 400x280 (1 camp) | Arash ruling 6 |  |
| Temple of the Divine | town/place | High Mountains | interior / point | HighMountains.as:99; TempleOfTheDivine.as |  |
| Phoenix Tower | dungeon | High Mountains | interior / point | HelDungeon.as:176; coc-world-locations.md s23 |  |
| Lethice's Keep (D3) | dungeon | High Mountains | 400x280 (1 camp) | HighMountains.as:54 (discoverD3); D3.as | own sub-city; Zetaz's map + climbing kit |
| Minotaur camp *(new / proposed)* | minotaur camp | High Mountains | 400x280 (1 camp) | Arash ruling 6 |  |
| Bizarre Bazaar | town/place | Plains | 400x280 (1 camp) | Bazaar.as:34; BazaarGatekeeper.as |  |
| Owca | town/place | Plains | interior / point | Plains.as:192; Owca.as |  |
| Sonia Dalton's creek cave *(new / proposed)* | NPC home | Swamp | interior / point | rp/bad-end-npcs.md | remnants only |
| Den of Desire | dungeon | Blight Ridge | interior / point | BlightRidge.as:48 |  |
| Defiled Temple *(new / proposed)* | town/place | Defiled Ravine | interior / point | new (Arash: temples) |  |
| The Trench *(new / proposed)* | town/place | Ocean | interior / point | TheTrench.as (no area given; placement = proposal) | Arigean home |
| Sunken City *(new / proposed)* | dungeon | Ocean | interior / point | SunkenCity.as (no area given; placement = proposal) |  |
| Ebon Labyrinth | dungeon | Caves | interior / point | Caves.as:62 |  |
| Mine | dungeon | Caves | interior / point | Caves.as:95; Mine.as |  |
| Anzu's Palace | dungeon | Glacial Rift | interior / point | GlacialRift.as:114; AnzuPalace.as |  |

Settlement scale: minotaur camp, Bazaar, He'Xin Dao, Tel'Adre, goblin city, Lethice's Keep and Marae's island are each about one camp (400x280). Smaller places (Owca, Whitney's farm, shrines) are points inside a zone; each can still be a Gobboree-style camp interior if wanted. Dungeons stay room-based interiors.

## Arash's rulings, how v2 meets them

1. Portal touches only Lake and Forest Outer (checked by script: no other box shares an edge with it).
2. Every biome is a chain; tree depth 0 to 11 hops. Chains follow `Exploration.as:146-319`.
3. Crag: reachable from High Mountains **and** Ashlands (see proposals).
4. Gates carry a level and, where terrain demands it, gear: rope/climbing kit, fire resistance, cold gear, goggles, boat or ship.
5. No fast travel in the data. Camp can move anywhere with supplies.
6. Scale: minotaur camp = 1 unit. Largest zone (Deep Desert) is 6x4 units = 2400x1120.
7. Factory sits on the Mountain's west face, sight line to the lake across the narrows; the steady fluid seep is a marked spot on the lake's east shore; Marae's island is boat-only.
8. Goblin city (Low Mountains), Amily's town (fixed, lake shore), Temple of the Divine plus Temple of Marae and the Defiled Temple, Lethice's Keep as its own sub-city.
9. Neighbour band jumps over one band are all gated (script-checked).

## Choices where canon and Arash's rules conflicted or were silent (all proposals)

- **Crag is reachable from both the High Mountains and the Ashlands.** Canon only has Caves to Ashlands to Crag; Arash wants it on top of the mountains. One zone, two lava-flat gates (Lv65 + fire resistance).
- **Glacial Rift sits at the far east end of the cold branch** (Caves to Tundra to Rift), the mirror of the Crag in the hot branch. Canon chain kept; placement is mine.
- **Desert Outer hangs off Forest Outer, and the mountain chain wraps around the lake's east side** so the Factory can be seen from the lake. Canon only says 'explore more', so the geography is invented.
- **Deep Caves is a vertical shaft link from Caves** (not a side edge), since the source only says it opens at Lv65.
- **Placements the source does not give:** He'Xin Dao and River Dungeon (Hills), Hidden Cave (Hills), Trench and Sunken City (Ocean), Twilight Grove (Deepwoods), Ancient Pyramid (Deep Desert), Troll Village (Deepwoods), Goblin city (Low Mountains), Defiled Temple (Ravine).
- **Amily's town is a fixed shore place on the lake** (canon finds it by a lake roll at `Lake.as:70`); remove that roll from the explore table.
- **Level-gap gates:** gear gates at Low Mountains to Mountain (rope), Mountain to High Mountains (climbing kit) and the Deep Desert / Ravine entries are mine; canon only has level checks.
- **Inferred levels:** Battlefield Inner = 25 and Deep Sea = 45 (no consts in source).

## Open items
- Imp hunting the PC and wanderers stay deferred, not cut.
- Camp rule: portal screen is fixed; camp relocation needs a supplies cost (not specced).
- Chunked generation with stamped set pieces is still required: at this size one hand-drawn map file will not work.
