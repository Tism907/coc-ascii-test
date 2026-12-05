---
id: "imp_gangabanga_explosions"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Get Swarmed", "goto": "imp_gangabanga_explosions__get_swarmed", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_gangabanga_explosions#2:0\", 16)) || (roll(\"imp_gangabanga_explosions#2:1\", 3) == 0)))) && ((!(isTaur()) && hasVagina()))"}, {"label": "Tag Team", "goto": "imp_gangabanga_explosions__tag_team", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_gangabanga_explosions#2:0\", 16)) || (roll(\"imp_gangabanga_explosions#2:1\", 3) == 0)))) && (!(isTaur()))"}, {"label": "Get Pinned", "goto": "imp_gangabanga_explosions__get_pinned", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_gangabanga_explosions#2:0\", 16)) || (roll(\"imp_gangabanga_explosions#2:1\", 3) == 0)))) && ((isTaur() && hasVagina()))"}, {"label": "Tied To Log", "goto": "imp_gangabanga_explosions__tied_to_the_tree", "if": "(!(((sqrt((player.inte + player.spe)) >= roll(\"imp_gangabanga_explosions#2:0\", 16)) || (roll(\"imp_gangabanga_explosions#2:1\", 3) == 0)))) && (isTaur())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:763"
todo: 0
---
[do fx slimeFeed()][do flag monster.cls = "ImpGang"][do flag monster.kind = "ImpGang"][do flag monster.name = "mob of imps"]
**You sleep uneasily. A small sound near the edge of your camp breaks into your rest, and you awaken suddenly to find yourself surrounded by [themonster]**!

[if (sleepInCabin())]You look at the door to see that it's open. Shit. You've forgottten to lock the door before you went to sleep!

[/if][if (((sqrt((player.inte + player.spe)) >= roll("imp_gangabanga_explosions#2:0", 16)) || (roll("imp_gangabanga_explosions#2:1", 3) == 0)))]The imps stand anywhere from two to four feet tall, with scrawny builds and tiny demonic wings. Their red and orange skin is dirty, and their dark hair looks greasy. Some are naked, but most are dressed in ragged loincloths that do little to hide their groins. They all have a [monster cock] as long and thick as a man's arm, far oversized for their bodies. Watching an imp trip over its [monster cock] would be funny, if you weren't surrounded by a horde of leering imps closing in from all sides...

You quickly get up in time to ready your [weapon]! It's a fight![do combat ImpGang][else]Well, this is bad. Each **member of the horde will take his reward anyway... if so, maybe you could enjoy this too?**

[/if]
