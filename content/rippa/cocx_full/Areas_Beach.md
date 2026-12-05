<<<PACK>>>
<<<SCENE>>>
---
id: "arigean_omnibus_abomination_scene.arigean_omnibus_abomination_encounter"
npc: "arigean_omnibus_abomination_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/ArigeanOmnibusAbominationScene.as:20"
todo: 0
---
Surely finding your target shouldn’t be this hard? An Arigean would definitely stand out against the sand, and you’ve been at it for what’s felt like hours in this smoldering heat. It feels like your skin is effectively burning to a crisp, even a decent amount of shade to allow you a moment of respite would be enough to satisfy you. Hell you wouldn’t even mind letting a cancer have her way with you if it meant even a moment of refreshment.

Suddenly a tentacle bursts forth from the sand, and grabs your ankle effectively tripping you before you're able to wrench your limb away, the attacker taking this moment to surface.

"*Hahaha! You’ve certainly decided to make this much harder than it needs to be Onee-chan~*" A Albino woman being supported and violated by many different tentacles and mouths looks to be your aggressor. Judging from the various tentacles and mouths leaking sticky white fluids and violating every available orifice besides her face, as well as the intelligible idle babbling she produces, this would be your target.

[do combat ArigeanOmnibusAbomination]

<<<SCENE>>>
---
id: "arigean_omnibus_abomination_scene.arigean_omnibus_abomination_encounter_win"
npc: "arigean_omnibus_abomination_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/ArigeanOmnibusAbominationScene.as:28"
todo: 0
---
You're barely able to keep yourself from touching yourself as you finally give into the heat.

"*Finally, you’ve decided to submit Onee-chan~ now we’re gonna have lots of fun for the rest of eterni-*" Her monologue is interrupted by a sudden explosion of sand from underneath her. It seems your fight somehow angered a nearby cancer.[if (flag.SILLY_MODE_ENABLE_FLAG)] All hail the holy Crab![/if]

You can see your target angrily retreating into the distance. Clearly she’s in no condition to fight your mysterious savior after your fight. Said cancer seems to be looking you over as she looks you over with her eyes, Well you suppose you did say you wouldn’t mind earlier…

[do goto cancer_attack_scene.rape]

<<<SCENE>>>
---
id: "arigean_omnibus_abomination_scene.arigean_omnibus_abomination_encounter_loss"
npc: "arigean_omnibus_abomination_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/ArigeanOmnibusAbominationScene.as:36"
todo: 0
---
You walk over to your fallen target, who’s finally gone still and silent, and prepare one of your symbiotic partners to quickly break her neck for a quick mercy kill.

"*T-thank you..*" her voice weakly calls out, It seems she knows what your intention is. Best to get this over with quickly, before you lose the will to.

[do flag THE_TRENCH_ENTERED = 10][do goto @camp]

<<<SCENE>>>
---
id: "cancer_attack_scene.encounter"
npc: "cancer_attack_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/CancerAttackScene.as:24"
todo: 3
---
[if ((player.lowerBody == todo("LowerBody.CANCER")))]As you explore the beach you begin to feel the sand rumble under your feet… just what the hell is going on?

You indeed are answered shortly afterward as a huge pincers surge out of the sand beneath you and try to grab you, however your large chitinous lower body proves to big for the pincer of your attacker which simply dig itself up to see what is going on. At the other end of the pincer which attempted to grab you is the massive chitinous body of a cancer, still partially covered in sand, a smaller form atop it with the physiognomy of a young human from the waist up. It would seem [monster he] is a [if ((roll("cancer_attack_scene.encounter#0:0", 2) == 0))]female[else]male[/if]. [monster He] looks at you with the classic gaze devoid of emotion and flatly declares [monster his] intentions.

*"Hey... you are hunting in my ground go away."*

Annoyed you declare equally flatly that you are not hunting as much as exploring the beach and that you have full right to go wherever you want. The other cancer legs and pincers move in annoyance to pass on the message [monster his] face won’t, it sure didn’t like getting disturbed over nothing but now that you are here and ruined [monster his] ambush [monster he] might as well just deal with it. You stutter an apology in the same way and proceed to skitter away. This exchange actually proved somewhat enlightening for you in a way as you manage to keep some interesting social experience from this.[do goto @camp][else][if ((player.lowerBody == todo("LowerBody.GOO")))]As you explore the beach you begin to feel the sand rumble under your feet… just what the hell is going on?

You indeed are answered shortly afterward as a huge pincers surge out of the sand before you and try to grab you! It does indeed grab you for a second before you just simply slide out of its grip thanks to your fluid form. At the other end of the pincer that tried to hold you is the massive chitinous body of a crab, still partially covered in sand, a smaller form atop it with the physiognomy of a young human from the waist up. [monster He] looks at you with a gaze devoid of emotion and flatly declares.

*"Damn It… had to be a slime… not worth the effort."*

[monster His] flat tone and somewhat blank stare couldn’t make this sentence sound more boring. The cancer simply digs back in its hole out of your reach. A victory is a victory though and in its haste to escape the crab person left gems on the ground wich you hastily take before leaving. That and you do gain the experience that crabs aren’t fans of things with a fluid body.[do goto @camp][else]As you explore the beach you begin to feel the sand rumble under your feet… just what the hell is going on?

You indeed are answered shortly afterward as a huge pincers surge out of the sand before you and try to grab you [if ((player.spe < 150))]wich it does manage to. You begin to struggle as the rest of the creature’s body moves out of the sand and you are lifted up into the air along with the pincer. At the other end of the pincer that tried to hold you is the massive chitinous body of a crab, still partially covered in sand, a smaller form atop it with the physiognomy of a young human from the waist up. [monster He] looks at you with a gaze devoid of emotion and flatly declares.

*"Ah…so I caught a [man]."*

Despite [monster his] flat tone and somewhat blank stare it's clear that what [monster he] intends to do with you will result into nothing good.

*"Don’t struggle… the mating will be both swift and nice."*

You sure would struggle but the way [monster he]’s squeezing you right now left you gasping for air and begging for mercy. Gosh, [monster he]’s totally going to have [monster his] way with you.[do goto cancer_attack_scene.rape][else]Thankfully your peerless reflexes allows you to move out of range just in time. The creature follows you as it moves out of the sand, revealing the massive chitinous body of a crab, a smaller form atop it with the physiognomy of a young [if ((roll("cancer_attack_scene.encounter#0:0", 2) == 0))]woman[else]men[/if] from the waist up. [monster He] looks at you with a gaze devoid of emotion and flatly declares.

*"Ah…so I caught a [man]."*

Despite [monster his] flat tone and somewhat blank stare it's clear that what [monster he] intends to do with you will result into nothing good.

*"Don’t struggle… the mating will be both swift and nice."*

At that [monster he] passively lick [monster his] lip. Yea no way you are letting [monster him] do that! [do combat monster][/if][/if][/if]

<<<SCENE>>>
---
id: "cancer_attack_scene.rape"
npc: "cancer_attack_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/CancerAttackScene.as:82"
todo: 4
---
[if (monster_hasCock())]The cancer looks at you for a full minute and considers your body for a moment before smiling, except his eyes kept the same blank expression of earlier which makes the small smile only more awkward.

*"I’m going to enjoy this…"*

He grabs you in his pincer and pulls you closer. The mandibula at the junction between his human and cancer body parting away to reveal a literal foaming penis. Wow you didn’t expect from the look of his face that he was getting off already, or maybe it's how he is at all times?[if ((!(hasVagina()) || ((roll("cancer_attack_scene.rape#0:0", 2) == 0) && todo("sceneHunter.uniHerms"))))]He move you all the way to him[if (((!(isNaga()) && (!(player.lowerBody) != todo("LowerBody.MELKIE"))) && (!(player.lowerBody) != todo("LowerBody.GOO"))))] and proceeds to pull one of your leg away with his free pincer[/if]  slowly and forcefully shoving you into his cock like a sleeve. You gasp as he begins to use you like a sex toy denying your movement in favor of simply sliding you up and down his cock. Its still sex albeit not on your own terms this guy is controlling the entire event spearing you at his leisure.[if ((todo("player.looseness()") < 2))] Thankfully his rod isn’t too small or you wouldn’t be getting off at all from this, to be honest you have begun to enjoy yourself as well despite your predicament.[/if]

*"Ahhh… cumming…"*

Unsurprisingly, even his orgasmic expression is barely different from his normal pleasured one but you can feel in his bodily movement and the massive bubbling splash in your hole that he's enjoying himself. Your pussy also did achieve orgasm through yours was way louder than his. Satisfied with this he simply drops you on the sand still in the afterglow and dig himself back into the hole he came from. Still panting, you proceed to slowly redress as you make your way back to camp.[do fx sexReward("cum", "Vaginal")][else]He turns you over and pulls you all the way to him slowly and forcefully shoving his cock into your butt hole. You gasp as he begins to use you like a sex toy denying your movement in favor of simply sliding you up and down his cock. This guy is controlling the entire event, spearing and stretching you at his leisure. He barely relent a minute later so to speak.

*"Ahhh… cumming…"*

Unsurprisingly, even his orgasmic tone is barely different from his normal pleasured one but you can feel in his bodily movement and the massive bubbling splash in your hole that he's enjoying himself. Satisfied with this he simply let you fall prone on the sand and dig himself back into the hole he came from. Ugh what a bugger. You proceed to slowly redress as you make your way back to camp.
[do fx sexReward("cum", "Anal")][/if][else][do goto cancer_attack_scene.rape__female_rape][/if][do goto @camp]

<<<SCENE>>>
---
id: "cancer_attack_scene.defeat"
npc: "cancer_attack_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/CancerAttackScene.as:165"
todo: 0
---
The cancer, defeated, escapes by digging [monster his] way underground. Wow what a sore loser![if (flag.SILLY_MODE_ENABLE_FLAG)]You ought to tell this stupid show producer miss Liadri about how her crabs dig their escapes instead of calmly letting themselves be raped![/if][do goto @camp]

<<<SCENE>>>
---
id: "cancer_attack_scene.rape__female_rape"
npc: "cancer_attack_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/CancerAttackScene.as:123"
todo: 1
---
[if ((!(hasVagina()) && !(hasCock())))]The cancer looks at you for a full minute and considers your body for a moment before shrugging.*"Know what? I’m not interested anymore. See ya."*

Wait... seriously, [monster he] let you off like that? [monster He]’s gives this little of a fuck that [monster he] won't even bother raping you? Something tells you this luck won’t last and so you hurry and scram[if (flag.SILLY_MODE_ENABLE_FLAG)] while the cancer discusses with a man in a black suit how [monster he]'s not paid enough by producer Liadri to perform a proper raping job[/if].[else]The cancer looks at you for a full minute and considers your body for a moment before smiling, except her eyes kept the same blank expression of earlier which makes the small smile only more awkward.

*"I’m going to enjoy this…"*

She grabs you in her pincer and pulls you closer. The mandibula at the junction between her human and cancer body parting away to reveal a literally foaming pussy. Wow you didn’t expect from the look of her face that she was this wet already. She pulls you all the way to her and proceeds to hug your body with her human arms as she forcefully shoves your nethers against her wet soaping hole. You consider for a moment to deny her then realise she's still holding you in her pincer which means you could probably crush you at a moment's notice if she wanted.[if ((hasVagina() && ((!(hasCock()) || !(todo("sceneHunter.uniHerms"))) || (roll("cancer_attack_scene.rape__female_rape#1:0", 2) == 0))))] You gently begin to rub your pussy against the girl's bubbling mess making her gasp in delight. She thankfully control her pincers well enough not to squeeze you to death while in the middle of a mating session something you are very relieved off. Her pussy keeps on gushing everytime you rub yourself against her and to be honest you have begun to enjoy yourself as well despite your predicament.

*"Ahhh… cumming…"*

Unsurprisingly even her orgasmic expression is barely different from her normal pleasured one but you can feel in her bodily movement and the massive bubbling splash on your bottom half that she's enjoying herself. Your own pussy also did achieve orgasm through yours was way louder than hers. Satisfied with this she simply drops you on the sand still in the afterglow and dig herself back into the hole she came from. Still panting, you proceed to slowly redress as you make your way back to camp.
[do fx sexReward("vaginalFluids", "Vaginal")][else][if (hasCock())]You gently begin to insert your hardening cock inside the girl bubbling mess making her gasp in delight, her pussy squeezing your cock like a vice. She thankfully controls her pincers and pussy well enough not to squeeze you to death while in the middle of a mating session something you are very relieved off. Aware that staying immobile could spell something very bad for you you proceed to methodically fuck her bubbling hole something she rewards by weakening the death grip of her claw on you merely holding you in place now. Her cunt gushes everytime you insert yourself in her, and to be honest, you have begun to enjoy yourself as well despite your predicament.

*"Ahhh… cumming…"*

Unsurprisingly even her orgasmic expression is barely different from her normal pleasured one but you can feel in her bodily movement and the massive bubbling splash on your bottom half that she's enjoying herself. Your penis also does achieve orgasm, your cum mixing in with her foam as you fertilize her hole thoroughly, though your own moan was way louder than hers. Satisfied with this she simply drops you on the sand still in the afterglow and dig herself back into the hole she came from. Still panting, you proceed to slowly redress as you make your way back to camp.[do fx sexReward("vaginalFluids", "Dick")][/if][/if][/if]

<<<SCENE>>>
---
id: "demon_pack_beach_scene.demonspack_encounter"
npc: "demon_pack_beach_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "demon_pack_beach_scene.choose_to_fight"}, {"label": "Leave", "goto": "demon_pack_beach_scene.beach_run_away"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/DemonPackBeachScene.as:18"
todo: 0
---
You wander in the beach for what seems like hours, sweating profusely in the sweltering heat. Eventually you come across a small bay surrounded by scrappy trees and shrubs. It would be foolish not to take this opportunity to rest for a moment and paddle your [legs] in the cooling water, so you settle into what little shade you can find for a quick break.

After a while sitting in the sparse shade provided by one of the bushes around the bay you see figures shimmering into view across the beach sands.  As you watch the figures they grow more defined and more numerous until finally a group of vaguely humanoid shapes emerges from the heat haze.  The closer these figures become the more detail they take on, and as they near the edge of your small bay you are able to make out most of their features.

The group is composed of roughly fifty tan skinned demons, mostly humanoid in shape with many and varied corruptions across the group. You see demonic high heels, twisting horns and swinging cocks of all shapes and sizes. There even seems to be a shark head in there somewhere. You also make out plenty of breasts ranging from tiny ones to a pair that require a second person to carry them, and with those breasts a wide range of pussies, dripping and dry, sometimes nestled below some form of demonic dick. The small group carry no weapons and what little clothing they wear is well shredded, except for one hefty male wearing a cloak of what appears to be snakeskin across his broad shoulders. You assume from his clothing and the size of his equipment that this male is the leader. He, along with the others, is in good spirits and they all look fairly non-threatening, although you've learned not to trust anything that looks non-threatening in this place. Especially if it can carry its cock over its shoulder.

The demons don't notice you until they are quite close, the glare of the surrounding sand making you very difficult to see in the shade of your scrappy bush. They ignore you, intent on the rest here, but you can't stay hidden forever. A small keen eyed demon eventually spots you and lets out a  cry of alarm, pointing you out to the others. More eyes than fifty heads should really possess are now pointed straight at you.

**What do you do?**

<<<SCENE>>>
---
id: "demon_pack_beach_scene.choose_to_fight"
npc: "demon_pack_beach_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/DemonPackBeachScene.as:30"
todo: 0
---
[do combat DemonPackBeach][do goto @camp]

<<<SCENE>>>
---
id: "demon_pack_beach_scene.beach_run_away"
npc: "demon_pack_beach_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/DemonPackBeachScene.as:36"
todo: 0
---
[if (((player.spe > 30) && ((player.spe / 2) > roll("demon_pack_beach_scene.beach_run_away#0:0", 80))))]You bolt out from under your bush and scramble away over the sand. Before long the swishing sounds of pursuit fade away and looking back you see the few demons with the gusto to follow you tramping back to the bay.[else]You scramble away from the demons, but are too late. A swift demon with canine features tackles you to the ground.  Luckily he loses his grip as you tumble onto the sand and you slither free, stand up and wheel to face the host of leering demons which begin to advance with malicious intent.[do combat DemonPackBeach][do goto @camp][/if]

<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.encountering_pinchou_first"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: [{"label": "consumables.ORCASUN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BUBBLEG.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BLACKIN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "weapons.TRIDENT.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.AIRWEED.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "necklaces.MCPNECK.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "shields.BATTNET.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "headjewelries.AQBREATH.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.KBDRESS.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Bikini", "goto": "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_bikini_menu"}, {"label": "armors.G_DIVES.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Leave", "goto": "pinchous_waterwear_and_tools.leave_pinchous_waterwear_and_tools_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:18"
todo: 0
---
As you wander the beach you come upon a weird stall with clothes on it. As you touch the items ,out of curiosity, a small voice grabs your attention.

"*Hey! No taking things from the shop without paying! Stealing is bad, [if (gender() != 2)]mister[else]miss[/if].*"

At first glance, it looks like a little girl half burrowed in the sand. You shrug and put back the item you were examining on the stall, then ask what are these.

"*My name is Pinchou and this is my shop: ‘Pinchou’s waterwear and tools’.*"

She doesn’t look very expressive, but her shopkeeper’s line is fine, albeit lacking in enthusiasm. Just as you're about to question her, she starts to lift out of the sand, making you quite glad that you didn’t steal from her! While her juvenile upper body looks like that of a kid, her lower one is that of a giant crab, with menacing pincers that could easily tear steel plated armor to shreds. She skitters behind her counter, easily as tall as you are, and with a bored look, she encourages you to browse through her merchandise.

"*So...wanna buy anything? Browse to your heart's content, but if I find you stealing I'ma cut your hand.*"

[do flag PINCHOU_SHOP = 1]

<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.encountering_pinchou_repeat"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: [{"label": "consumables.ORCASUN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BUBBLEG.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BLACKIN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "weapons.TRIDENT.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.AIRWEED.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "necklaces.MCPNECK.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "shields.BATTNET.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "headjewelries.AQBREATH.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.KBDRESS.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Bikini", "goto": "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_bikini_menu"}, {"label": "armors.G_DIVES.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Leave", "goto": "pinchous_waterwear_and_tools.leave_pinchous_waterwear_and_tools_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:30"
todo: 0
---
You spot the Cancer lazily sleeping at her stall. She wakes up just in time to give you her usual greeting, somewhat void of emotions as always.

"*This is my shop: ‘Pinchou’s waterwear and tools’, my name is... oh it’s you again... well? Stop gawking, are you here to buy something or not?*"

<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_menu"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: [{"label": "consumables.ORCASUN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BUBBLEG.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BLACKIN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "weapons.TRIDENT.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.AIRWEED.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "necklaces.MCPNECK.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "shields.BATTNET.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "headjewelries.AQBREATH.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.KBDRESS.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Bikini", "goto": "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_bikini_menu"}, {"label": "armors.G_DIVES.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Leave", "goto": "pinchous_waterwear_and_tools.leave_pinchous_waterwear_and_tools_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:38"
todo: 0
---


<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_bikini_menu"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: [{"label": "armors.SAQBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SBABIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SBUBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SGRBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SPIBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SREBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SWHBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.SYEBIKNI.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Leave", "goto": "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:54"
todo: 0
---


<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_menu2"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: [{"label": "consumables.ORCASUN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BUBBLEG.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.BLACKIN.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "weapons.TRIDENT.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "consumables.AIRWEED.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "necklaces.MCPNECK.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "shields.BATTNET.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "headjewelries.AQBREATH.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "armors.KBDRESS.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Bikini", "goto": "pinchous_waterwear_and_tools.pinchous_waterwear_and_tools_shop_bikini_menu"}, {"label": "armors.G_DIVES.shortName", "goto": "pinchous_waterwear_and_tools.confirm_buy"}, {"label": "Leave", "goto": "pinchous_waterwear_and_tools.leave_pinchous_waterwear_and_tools_shop"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:66"
todo: 0
---
"*This is my shop: ‘Pinchou’s waterwear and tools’, my name is... oh it’s you again... Well sure go ahead and browse you know my inventory already.*"

<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.leave_pinchous_waterwear_and_tools_shop"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:97"
todo: 0
---
You wave her goodbye and head back to camp.

<<<SCENE>>>
---
id: "pinchous_waterwear_and_tools.confirm_buy"
npc: "pinchous_waterwear_and_tools"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Beach/PinchousWaterwearAndTools.as:71"
todo: 1
---

