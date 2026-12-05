<<<PACK>>>
<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_encounter"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:17"
todo: 1
---
As you row around on the ocean; tentacles surge around your boat, grabbing your leg and pulling you to the watery deeps under! As you scan the water to find your pseudo attacker, you end up face to face with what looks to be a mix between an octopus and a woman. Eight long tentacles grow at the place where her legs should be, each easily twice her length. She’s clearly intent on using them on you as she pulls you closer to her and opens her arms wide to welcome you in. That and the fact she's smirking like she’s about to have dinner tells you that you're clearly on the menu.

You are fighting a Scylla![if (!(todo("player.canSwimUnderwater()")))][do fx createStatusEffect("UnderwaterOutOfAir", 0, 0, 0, 0)][/if][do combat Scylla]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_win"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "scylla_scene.ocean_scylla_win2", "if": "(todo(\"player.canSwimUnderwater()\"))"}, {"label": "Fuck Her", "goto": "scylla_scene.ocean_scylla_win3", "if": "((todo(\"player.canSwimUnderwater()\")) && (((player.lust >= 33) && (gender() > 0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:25"
todo: 1
---
The scylla is defeated, weakly trying to get back to the lightless depths below. [if (todo("player.canSwimUnderwater()"))]You could take advantage of her and punish her for trying to impose herself on you. Do you rape her?

[if (((player.lust >= 33) && (gender() > 0)))][else]You're not aroused enough to rape her.[/if][else]You could rape her but, sadly, you would have trouble fucking anything underwater without drowning in the first place. Therefore, you head back to your boat and row back to the beach.[do goto @camp][/if]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_win2"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:43"
todo: 0
---
You are not interested in fucking the tentacle bitch at the time and so you swim back to your boat.

[do goto @camp]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_win3"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:48"
todo: 1
---
Sadly for her, you are as good a swimmer as you are a fighter and as you close the distance, she is unable to deny you anymore. You smirk and slowly pull her tentacles out of the way, exposing her massive pussy

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Vagina", "goto": "scylla_scene.ocean_scylla_loss__vag_f", "if": "(!((gender() == 0))) && (hasVagina())"}, {"label": "Dick", "goto": "scylla_scene.ocean_scylla_loss__dick_f", "if": "(!((gender() == 0))) && (hasCock())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:72"
todo: 1
---
As you collapse in the water, unable to continue fighting, the scylla grapples you with a sultry smile[if (todo("player.canSwimUnderwater()"))][else]. She force-feeds you a strange kelp like plant and to your surprise you can now manage to breath underwater. Likely until the girl is done with you[/if].

[if ((gender() == 0))]This doesn't take long though - the tentacle bitch quickly discovers that you don't have any genitalia to play with. Grumbling, she leaves, taking some of your gems.

[do goto @camp][else]The scylla anchors your boat, preventing it from moving away as she brings you to what looks like an underwater cave. Once there, her intentions becomes clear as she begins to strip you.

Since you're not going anywhere, maybe you could enjoy the situation a bit? If you promise not to struggle, she might even let you choose the part to play with.

[/if]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss2"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: [{"label": "Vagina", "goto": "scylla_scene.ocean_scylla_loss2__vag_f", "if": "(!((gender() == 0))) && (hasVagina())"}, {"label": "Dick", "goto": "scylla_scene.ocean_scylla_loss2__dick_f", "if": "(!((gender() == 0))) && (hasCock())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:76"
todo: 1
---
As you collapse in the water, unable to continue fighting, the scylla grapples you with a sultry smile[if (todo("player.canSwimUnderwater()"))][else]. She force-feeds you a strange kelp like plant and to your surprise you can now manage to breath underwater. Likely until the girl is done with you[/if].

[if ((gender() == 0))]This doesn't take long though - the tentacle bitch quickly discovers that you don't have any genitalia to play with. Grumbling, she leaves, taking some of your gems.

[do goto @camp][else]The scylla anchors your boat, preventing it from moving away as she brings you to what looks like an underwater cave. Once there, her intentions becomes clear as she begins to strip you.

Since you're not going anywhere, maybe you could enjoy the situation a bit? If you promise not to struggle, she might even let you choose the part to play with.

[/if]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss__vag_f"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:92"
todo: 0
---
The scylla starts by pulling your head between her tentacles right into her massive cunt. She doesn't need words to tell what she wants, and you begin to lick her insides thoroughly.

You feel something pushing its way down into your [pussy] and gasp in delight as it reaches deeper and deeper up to your cervix. You don't have much time to think about it as the scylla’s tentacle starts to squirm inside of you, driving you insane with pleasure. The scylla, however, isn't satisfied with one hole and soon inserts a second tentacle right into your [asshole] fucking both of your holes with honed expertise. Gods above, her suckers feels like bumps on a cock, and they keep massaging your entire canal!

Your brain starts to turn to mush from the intense penetrations as her vagina clamps and unload a thick cloud of ink right into your face. The taste isn't really that bad for something normally used for calligraphy. As the scylla orgasms, your eyes roll back as her tentacle completely loses any semblance of restraint, finishing you off. You lay still on the seafloor completely messed up as you lose consciousness.

[do fx sexReward("no", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss__dick_f"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:99"
todo: 1
---
The scylla forces you down on the seabed, sitting on your chest as she goes straight for the kiss. Surprised by her straightforward actions, you don't see one of her tentacles wrapping around your [cock] and slowly begin to stroke you as you both exchange saliva. You moan in her mouth as the makeshift onahole begins to slowly milk you, one of the tentacle tips caressing your tip for the best hand job you’ve ever felt. As your cock hardens, she moves her enormous vagina to engulf your [cock], her face taking on a pleased expression as she impales herself on you. Her pussy is like a gigantic mouth as it closes around your dick perfectly, sucking you in with a vacuum and making you jerk upwards, unable to stop fucking those wondrous walls. Soon you’re cumming as her vagina sucks the semen out of you, massaging it perfectly and creating naughty noises underwater. Not wanting to be useless, you start to grope her breasts, making her moan deliriously as she keeps eating you.

After continuously cumming for a fair few hours, you lose consciousness, only to wake up back in your boat. Weirdly, you got 20 more gems than before. Did the girl just pay for raping you? You look down by the side of the boat just in time to see the Scylla wave a goodbye before diving back into the deeps.

[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss2__vag_f"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:92"
todo: 0
---
The scylla starts by pulling your head between her tentacles right into her massive cunt. She doesn't need words to tell what she wants, and you begin to lick her insides thoroughly.

You feel something pushing its way down into your [pussy] and gasp in delight as it reaches deeper and deeper up to your cervix. You don't have much time to think about it as the scylla’s tentacle starts to squirm inside of you, driving you insane with pleasure. The scylla, however, isn't satisfied with one hole and soon inserts a second tentacle right into your [asshole] fucking both of your holes with honed expertise. Gods above, her suckers feels like bumps on a cock, and they keep massaging your entire canal!

Your brain starts to turn to mush from the intense penetrations as her vagina clamps and unload a thick cloud of ink right into your face. The taste isn't really that bad for something normally used for calligraphy. As the scylla orgasms, your eyes roll back as her tentacle completely loses any semblance of restraint, finishing you off. You lay still on the seafloor completely messed up as you lose consciousness.

[do fx sexReward("no", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "scylla_scene.ocean_scylla_loss2__dick_f"
npc: "scylla_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Ocean/ScyllaScene.as:99"
todo: 1
---
The scylla forces you down on the seabed, sitting on your chest as she goes straight for the kiss. Surprised by her straightforward actions, you don't see one of her tentacles wrapping around your [cock] and slowly begin to stroke you as you both exchange saliva. You moan in her mouth as the makeshift onahole begins to slowly milk you, one of the tentacle tips caressing your tip for the best hand job you’ve ever felt. As your cock hardens, she moves her enormous vagina to engulf your [cock], her face taking on a pleased expression as she impales herself on you. Her pussy is like a gigantic mouth as it closes around your dick perfectly, sucking you in with a vacuum and making you jerk upwards, unable to stop fucking those wondrous walls. Soon you’re cumming as her vagina sucks the semen out of you, massaging it perfectly and creating naughty noises underwater. Not wanting to be useless, you start to grope her breasts, making her moan deliriously as she keeps eating you.

After continuously cumming for a fair few hours, you lose consciousness, only to wake up back in your boat. Weirdly, you got 20 more gems than before. Did the girl just pay for raping you? You look down by the side of the boat just in time to see the Scylla wave a goodbye before diving back into the deeps.

[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]
