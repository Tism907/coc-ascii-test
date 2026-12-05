<<<PACK>>>
<<<SCENE>>>
---
id: "brigid_scene.pc_defeats_brigid"
npc: "brigid_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/HelDungeon/BrigidScene.as:17"
todo: 1
---
The harpy jailer collapses, [if ((monster.lust >= todo("monster.maxOverLust()")))]too turned on[else]too badly beaten[/if] to continue the fight.  You quickly snatch the keys from inside her shield, and hook them onto your own belt.[do fx createKeyItem("Harpy Key A", 0, 0, 0, 0)][do goto @camp][do flag HEL_BRIGID_DEFEATED = 1]

<<<SCENE>>>
---
id: "brigid_scene.pc_defeated_by_brigid"
npc: "brigid_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/HelDungeon/BrigidScene.as:30"
todo: 0
---
[if ((flag.HEL_HARPY_QUEEN_DEFEATED == 0))]"*Tsk tsk tsk,*" the harpy jailer croons, looming over you as you slump to the ground. "*You shouldn't have messed with me, bitch!*" she snaps, giving you a rough kick to the side. "*Now, let's see what Mother has to say about this...*"[do goto hel_dungeon.harpy_queen_beats_up_pc_bad_end][else]"*That's it?!*" Brigid screams, as you collapse in front of her.  "*A weak little piece of trash like you took out our queen?*"

"*[name]!*" calls a voice from behind you.  Hel bounds down the stairs, summoned by the sound of the fight; when she spies your defeated form, she draws her sword and throws herself at the harpy jailer, completely clearing the ground in her rage.  The scene that plays out next passes through your dazed mind agonizingly, like a nightmare.

As Hel launches herself over your body, weapon raised over her head, Brigid turns and raises a taloned foot.  It catches the salamander right in the stomach, bending her double, and the scimitar flies out of her hands to skitter across the stone floor.  You can see the light leave Hel's eyes as she coughs violently, and a small fan of blood and flame is ejected from her mouth.  The man on the table winces as Brigid lowers your partner to the ground.

"*Completely PATHETIC!*" rants the dyke jailer.  "*Neither of you is anything more than garbage!*"  She turns to her torture rack, holding it steady with one foot as she searches for and discards items from it.

"*Where the fu- AHA!*" she cries in triumph, tossing a dangerous-looking knife aside and claiming something from behind it.  Turning again, Brigid advances on you and Hel with a smouldering smile, carrying two small vials of thick, white liquid.  "*Garbage you may be, but even garbage can be recycled.*"

An alarm blares in your mind and you reach out sluggishly to try and grab her slim ankle, but she kicks you in the head and your vision goes mazy.  The last thing you make out before slipping into unconsciousness is the harpy standing over Hel, pinning her fiery tail under a shield held down with one claw as she forces the contents of a vial down the salamander's gullet...[do goto brigid_scene.brigit_post_queen_death_bad_end_ii][/if]

<<<SCENE>>>
---
id: "brigid_scene.brigit_post_queen_death_bad_end_ii"
npc: "brigid_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@ext:dickF", "if": "((!(isAlraune())) && ((todo(\"sceneHunter.lossSelect\") && hasVagina())))"}, {"label": "No", "goto": "@ext:vagF", "if": "((!(isAlraune())) && ((todo(\"sceneHunter.lossSelect\") && hasVagina())))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/HelDungeon/BrigidScene.as:53"
todo: 3
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else][if ((todo("sceneHunter.lossSelect") && hasVagina()))]Before falling, you've been able to hide your vagina so phoenixes won't try to fuck you in it. Have you taken this chance?

[/if][/if]
