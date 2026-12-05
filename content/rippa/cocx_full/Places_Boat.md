<<<PACK>>>
<<<SCENE>>>
---
id: "anemone_scene.mortal_anemoneeeeee"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Give", "goto": "anemone_scene.give_mino", "if": "((((flag.TIMES_MET_ANEMONE == 0) || item.MINOCUM)) && (item.MINOCUM))"}, {"label": "Don't Give", "goto": "anemone_scene.dont_give_mino", "if": "((((flag.TIMES_MET_ANEMONE == 0) || item.MINOCUM)) && (item.MINOCUM))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:19"
todo: 10
---
[if (((flag.TIMES_MET_ANEMONE == 0) || item.MINOCUM))][do flag TIMES_MET_ANEMONE += 1]You step into the boat and begin to slip off the mooring rope when you are distracted by a swirl of bright colors under the surface of the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if].  As you peer over the side to get a better look at the oscillating mass of greens and purples, the swirl begins drawing closer to the boat as if reciprocating your interest; it grows larger and brighter as it closes the distance.  The cloud parts to reveal an attractive feminine face cast in a deep blue shade.  It lightens responsively as its gaze takes you in from the depths of two opaque eyes.  The confusing mass of colors resolves itself into tresses of two-inch-thick anemone tentacles sprouting from the head in place of hair!

The anemone girl smiles at you flirtatiously as she bobs up to the surface.  More out of politeness than anything you smile back, not sure of what to make of her and unused to such unaggressive approaches by the denizens of this place.  A bloom of vibrant color offset by the blue outline of her body causes you to lean farther out as your attention refocuses below her waist, where you perceive a smaller ring of tentacles waving at you from behind the head of a hardening penis!  Turned on by the attention, the anemone grabs onto the saxboard in an attempt to pull herself up to you, but her added weight on the side overbalances you and pitches you overboard into her waiting tentacles!

[if (item.MINOCUM)]The initial surprise subsides to wooly-headedness and a feeling of mild arousal as the stingers in her tentacles find exposed flesh.  In panic of drowning you pull free of the ropy mass and backpaddle away from the girl until your [feet] reassuringly touch the shallows of the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed.  As you shake your head to clear the haze, you notice a few of your items have fallen out of your pouches and are floating in the water.  The anemone has picked one in particular up and is examining it; a bottle of minotaur cum.  Her eyes light up in recognition as the fluid sloshes back and forth and she looks beseechingly at you, cradling it next to her cheek.  "*Gimme?*" she asks, trying to look as sweet as possible.

[if ((flag.MINOTAUR_CUM_ADDICTION_STATE == 0))]Do you want to make a present of the bottle?[else][if ((flag.MINOTAUR_CUM_ADDICTION_STATE == 1))]You're still riding high from your last dose; do you want to share your buzz with the girl? It might lead to something fun...[else]Oh hell no, you're not going to give that bottle away when you haven't even gotten your own fix yet! You raise your [weapon] and advance on the girl with a wild look in your eyes. She shivers a bit at your expression and drops the bottle with a splash, then recovers her composure and backs up a few steps. You grab the floating bottle, and the rest of your stuff, quickly.[do combat anemone][do stat lust += 4][/if][/if][else]The initial surprise subsides to wooly-headedness and a feeling of mild arousal as the stingers in her tentacles find exposed flesh.  In panic of drowning you pull free of the ropy mass and backpaddle away from the girl until your [feet] reassuringly touch the shallows of the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed once again and you're far enough above water to be able to fight.

[/if][else][do flag TIMES_MET_ANEMONE += 1]As you unmoor the boat and cast off, you hear a soft bubbling sound coming from amidships.  You look around only to see several green tentacles slip over the saxboard and pull down suddenly, pitching the boat and sending you overside into the welcoming embrace of a grinning anemone!  She swims alongside and gives you several playful caresses as you struggle back toward shore, already woozy and aroused from the venomous contact.

[/if]You are fighting an anemone![if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))][do combat anemone][do stat lust += 4][/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))][do combat seaanemone][do stat lust += 8][/if]

<<<SCENE>>>
---
id: "anemone_scene.defeat_anemone"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Your Cock", "goto": "anemone_scene.rape_anemone_with_dick", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "Your Vagina", "goto": "anemone_scene.rape_anemone_with_pussy", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Your Ass", "goto": "anemone_scene.victory_butthole_rape", "if": "((player.lust >= 33))"}, {"label": "Leave", "goto": "@camp", "if": "((player.lust >= 33))"}, {"label": "Her Butt", "goto": "anemone_scene.her_butt_router", "if": "((player.lust >= 33)) && (((cockThatFits(48) >= 0) || (hasVagina() && (player.clitLength >= 4))))"}, {"label": "LayEggs(Bee)", "goto": "anemone_scene.anemone_gets_layed_by_bee_positor", "if": "((player.lust >= 33)) && (canOvipositBee())"}, {"label": "LayEggs(Dri)", "goto": "anemone_scene.spider_oviposit_an_anemone", "if": "((player.lust >= 33)) && (todo(\"player.canOvipositSpider()\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:62"
todo: 2
---
[if ((monster.hp < 1))]The anemone's knees buckle and she collapses, planting her hands behind her with a splash.  You stand over her, victorious.

[else]The anemone slumps down and begins masturbating, stroking her cock furiously.  You think you can detect something like desperation in her opaque eyes.  It doesn't look like she'll trouble you anymore.

[/if][if ((player.lust >= 33))]You could always have your way with her.  If you do, which parts do you use to do the deed?[else]You're not aroused enough to fuck her.[do goto @camp][/if]

<<<SCENE>>>
---
id: "anemone_scene.sex_menu"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Your Cock", "goto": "anemone_scene.rape_anemone_with_dick", "if": "(hasCock())"}, {"label": "Your Vagina", "goto": "anemone_scene.rape_anemone_with_pussy", "if": "(hasVagina())"}, {"label": "Your Ass", "goto": "anemone_scene.victory_butthole_rape"}, {"label": "Leave", "goto": "@camp"}, {"label": "Her Butt", "goto": "anemone_scene.her_butt_router", "if": "(((cockThatFits(48) >= 0) || (hasVagina() && (player.clitLength >= 4))))"}, {"label": "LayEggs(Bee)", "goto": "anemone_scene.anemone_gets_layed_by_bee_positor", "if": "(canOvipositBee())"}, {"label": "LayEggs(Dri)", "goto": "anemone_scene.spider_oviposit_an_anemone", "if": "(todo(\"player.canOvipositSpider()\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:77"
todo: 2
---


<<<SCENE>>>
---
id: "anemone_scene.her_butt_router"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Use Dick", "goto": "anemone_scene.anemone_butt_plugginz__True", "if": "((cockThatFits(48) >= 0))"}, {"label": "Use Clit", "goto": "anemone_scene.anemone_butt_plugginz__False", "if": "((hasVagina() && (player.clitLength >= 4)))"}, {"label": "Back", "goto": "anemone_scene.sex_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:96"
todo: 0
---


<<<SCENE>>>
---
id: "anemone_scene.victory_butthole_rape"
npc: "anemone_scene"
image: "anemone-getanal"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:106"
todo: 1
---
You look over the anemone in front of you.  Your attention focuses on her blue shaft; those smaller tentacles should have plenty of pleasing venom in them as well.  Stripping off your [armor], you approach her and push her backwards.  Her gills slide off her breasts and float at her sides. revealing a pair of cute nipples.  You take the opportunity to stroke the shaft of her penis and rub her vagina a bit, soaking up some venom and making your hands tingle.

Quite soon you can hardly stand your own arousal and your lover's cock is nice and hard.  Straddling the anemone, you position your [asshole] over her colorful shaft and gradually lower yourself towards it.  The florid crown slips into your hole, delivering the expected shock, and a gasp from behind you is accompanied by the anemone's hands moving to your hips.[if (!(todo("player.buttChange(monster.cockArea(0), true)")))]  [/if]Despite your anticipatory stiffening you find yourself trembling and your muscles weakening, but by a superb effort you manage to concentrate and lower yourself gently, savoring the slow crawl of the warmth up your [asshole].  You reach the base of the anemone's short shaft soon, and pause for a minute; looking over your shoulder at the anemone, you notice her biting her lower lip impatiently.  Making a mental note of her cute expression to fuel your imagination, you turn forward and, putting your hands down for support, you begin to rise and fall on her erect penis.

With your [asshole] heated up from the aphrodisiac already, the friction is enough to warm it to fever pitch.  Over and over you impale yourself on the girl's rod, dragging trails of venom and heat up and down your rectum.[if ((cockTotal() > 0))]  One hand involuntarily moves to your [cock] and begins stroking, smearing the copious pre-cum forced out by the prostate stimulation over [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')].[/if][if (hasVagina())]  You lift [if (hasCock())]another[else]one[/if] hand up to your [vag] and begin jilling yourself off.  This works to satisfy you for a while, but eventually you want more and grab a brace of tentacles floating in the water beside you, shoving them into your greedy pussy and smearing them around. This provokes a lusty moan from you and a giggle from your lover.[/if]  As you work your [asshole] on the tool, something happens to push your peak closer at a startling pace...

Your blue lover, restless now and uncontent to simply lie there anymore, begins to use her own hands and hips to pump in time with you, doubling the pace of the fuck.  The fervid intensity of her strokes doesn't leave any time for the venom to disperse before the next thrust arrives, making it feel as though your [asshole] is filled with one huge, hot cock that nevertheless slides in and out even as it remains motionless.  The sensation pushes you to orgasm quickly, your [asshole] clamping down on the anemone's penis[if ((cockTotal() > 0))] as [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] twitches and ejaculates in a [if ((cumQ() < 50))]squirt[else][if ((cumQ() < 250))]spray[else]torrent[/if][/if] of semen[/if][if (hasVagina())] and your [vag] spasms around the tentacles and your fingers[/if].  The anemone must have been right on the edge with you, because after a few more thrusts in your hungry asshole she achieves her own climax and shoots several strings of cool, thick semen into you.  You collapse backward against your partner and she idly caresses your [nipple].  After several minutes of relaxing in the warm water, you sit up and push yourself off of the anemone's limp penis, which drags a string of semen out of your [asshole] and prompts [if (((cockTotal() > 0) || (gender() == 0)))]a [else][if (hasVagina())]another [/if][/if] giggle from the blue girl.  Standing up, you gather your gear and blow her a kiss before you leave.  She darkens in color, her camouflage reflex causing her to 'blush' in discomfort at this display of affection.[do fx sexReward("cum", "Anal")][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.rape_anemone_with_dick"
npc: "anemone_scene"
image: "anemone-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:147"
todo: 1
---


<<<SCENE>>>
---
id: "anemone_scene.rape_anemone_with_pussy"
npc: "anemone_scene"
image: "anemone-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:260"
todo: 2
---
As you review your handiwork, the stirrings in your feminine side focus your attention on the anemone's penis.  Those smaller tentacles on it should have plenty of pleasing venom in them as well.  You make up your mind to put them to use for you.

The anemone looks vacantly up at you as you approach.  Reaching forward, you take her cock in your hand[if ((monster.lust >= todo("monster.maxOverLust()")))] after brushing hers aside[/if] and begin to fondle the crown, with its slippery tentacles.  As expected, her venom flows into your hand, imparting a sensation of heat that slides up your arm and diffuses into a gentle warmth.  After a few rubs, you lean down and carefully take her penis into your mouth.  It tastes of the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water and heats your mouth as it did your hand; [if ((monster.hp < 1))]you can feel it harden as [/if]you caress it with your tongue before pulling it out and giving it a squeeze.  The blue girl shivers as a drop of pre-cum is forced out.

Next, you take the time to strip off your [armor], making sure to give a good show; the anemone entertains herself by stroking her erect prick and smearing around the pre-cum, grinning as she watches you.[if ((biggestTitSize() > 2))]  You give special attention to the presentation of your [breasts], removing your top with tantalizing slowness, letting each breast slip out and hang between you like fruit ripe to be taken, then making sure to rub them seductively to arouse both of you further.[/if][if ((player.hips.type > 6))]  You make good use of your [hips], too, giving a little shimmy to show off your pronounced curves.[/if]  By the time you're finished, the anemone's crotch glistens with fluid from both her sexes; it's probably as wet as it was when she was underwater.  You lean into the anemone and give her a deep kiss, [if ((biggestTitSize() > 2))]making sure to let your [allbreasts] rub up against hers, [/if]then pull apart from her and [if (isTaur())]turn away, kneeling down to display your animalistic pussy readily.[else]recline back on your [legs]. Spreading your thighs, you reach down with two fingers and pull apart your [vag] welcomingly; it's the last act in your sexual performance.[/if]

The anemone wastes no time in assessing your intention and crawls forward onto you, returning your kiss with equal passion.  [if (!(isTaur()))]You take her by the upper arms and pull her on top of you as you lie back in the sun-warmed shallows.  [/if]Her hair drapes over you as she lines her penis up with your [vag], delivering heat to your body, but this is dwarfed by the sensation of her entry as she pushes her cock in for the first time.  [do fx cuntChange(monster_cockArea(0), true)]The penetration combines with the aphrodisiac being injected straight into your hungry pussy to produce a feeling like euphoria.  Unable to focus your thoughts any longer, you allow the anemone to take the lead as she begins pumping into you, coating your labia with a mixture of her pre-cum and your own secretion.  Soon you're moaning lustily with complete disregard for anything except the pleasure between you as your lover ups the pace; [if (!(isTaur()))]as she thrusts hard and fast, her hair whips back and forth over your [if ((biggestTitSize() >= 1))][breasts] and [/if][nipple]s,[else]as she pushes deeply into your cunt, her hair flies forward past your upper body, brushing along your skin.  On one pass you grab some and use it as a pleasure tool, rubbing it vigorously on your [if ((biggestTitSize() >= 1))][breasts] and [/if][nipple]s,[/if] spreading heat along your chest to nearly match your vagina's.

The overwhelming sensations drive you over the edge and your [vag] contracts hungrily around the heat radiating from the anemone's cock.  As your orgasming pussy [if ((vaginalWetness(0) >= 4))]soaks her crotch with juice and [/if]wrings her penis, the blue shaft responds enthusiastically; she pushes deeply into you as it begins spasming and squirting its load.  Your partner's mouth hangs open as you squeeze the cum out of her; with all her muscle control taken away, her head hangs limply[if (isTaur())] on your back[else][if ((biggestTitSize() < 1))] on your chest[else] between your breasts[/if][/if] as she gives up several streams of semen into your womb.  Finally, her cock empties out with a few last spurts; she came quite a lot and your womanhood feels pleasantly filled.  The two of you lie there for some time before she can recover enough to slip out of you.  When she does, a string of semen drips out of your abused pussy and mixes with the water below.

Having scratched your itch, you give her another kiss, catching her by surprise.  She smiles shyly at you as you gather up your clothes, then slips into the water as you start to dress again.[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_ANEMONE", "INCUBATION_ANEMONE", 101)][/if][do fx sexReward("cum", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.lose_to_anemone"
npc: "anemone_scene"
image: "anemone-male-fuck"
gates: []
effects: []
choices: [{"label": "Dick", "goto": "anemone_scene.lose_to_anemone__fit_f", "if": "(((!((player.hp < 1))) && !((gender() == 0))) && !(!(todo(\"sceneHunter.uniHerms\")))) && ((todo(\"player.findCock(1, -1, 36)\") >= 0))"}, {"label": "Big Dick!", "goto": "anemone_scene.lose_to_anemone__nofit_f", "if": "(((!((player.hp < 1))) && !((gender() == 0))) && !(!(todo(\"sceneHunter.uniHerms\")))) && ((todo(\"player.findCock(1, 36, -1)\") >= 0))"}, {"label": "Vagina", "goto": "anemone_scene.lose_to_anemone__vag_f", "if": "(((!((player.hp < 1))) && !((gender() == 0))) && !(!(todo(\"sceneHunter.uniHerms\")))) && ((hasVagina() && (!(hasCock()) || todo(\"sceneHunter.uniHerms\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:332"
todo: 5
---
[if ((player.hp < 1))]You collapse face-first into the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if], weakened by your damage.  The last thing you hear before passing out is a faint *"What?"*

Several minutes later you awake to feel yourself washed onto the sand and hurting all over.  *"You... dead?"* The anemone is still with you; she must have found a stick from somewhere and is sitting next to you, judiciously poking you with it.  As you force your eyes open in answer she drops the stick with a startled yelp and hugs her knees to her chest.  Too beat-up to say anything, you can only stare at her, which unnerves her further. *"Umm... bye,"* she says, getting to her feet.  She heads for the water again, leaving you alone to recover.[do goto @camp][else][if ((gender() == 0))]Shivering, you slump before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and pulls them free of you... and then stops.  You look the girl in the face uncomprehendingly and she answers your gaze with a look of equal confusion.  Your head turns to follow her as she looks you up and down and even makes a circle around you, inspecting every inch and chewing her lip anxiously.[if ((biggestLactation() > 1))]  For a moment the examination stops at the dribble of milk leaking from your [nipple]s.  With one finger she collects a bit and tastes it, only to grimace and stick her tongue out.[/if]  Back at the front, the anemone motions questioningly toward your ornament-free groin with open palms.  You follow her gesture down to your spartan nethers, then look back up.  Her bottom lip is quivering and -- yes, it looks like water is beginning to well up in her eyes.

Hurriedly you begin to compose an explanation for your anatomy, and you get as far as telling her that you have no genitalia thanks to events since your arrival before she bursts into tears.  [if ((player.cor < 33))]You reach out instinctively to comfort her, but [else]You smirk, amused by the turnabout, until [/if]the anemone lashes out with a slap that knocks the expression off your face and makes your eardrums sing.  *"Dumb!"* she shouts, turning sharply; her tentacles lash past you as she about-faces.  She dives down below the surface and kicks water into your face spitefully as she swims away.  You sputter and rub your jaw a bit, then stand up and walk dizzily back to camp.[do fx takePhysDamage(10)][do stat lust += -(20)][do goto @camp][else][if (!(todo("sceneHunter.uniHerms")))][if ((cockThatFits(36) >= 0))]Shivering, you slump before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and pulls them free of you, taking the opportunity to run a hand up your [$ desc('cock', cockThatFits(36))].  [if ((cumQ() < 50))]A droplet[else][if ((cumQ() < 250))]A squirt[else]A steady flow[/if][/if] of pre-cum follows up the inside in the wake of her stroke.  She touches her finger to the tip of your sensitive urethra and draws it away, stretching a string of your fluid through the air.  Putting the finger in her mouth, she savors the taste of you; the string manages to transfer to her bottom lip before she breaks it with a flick of her tongue.

She pushes you back on your haunches and leans over your groin.  Her hair-tentacles slither forward over her shoulders and drop[if (!(isTaur()))] into your lap,[else] downwards, onto your hams,[/if] delivering lances of venom into your lower body.  The tingle warms your groin and more pre-cum leaks out of [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')].  Her eyes lock onto a glistening dollop and she drops down quickly, enfolding the head of your [$ desc('cock', cockThatFits(36))] in her cool mouth.  Her tongue dances around the crown of your cock, relieving it of the sticky pre.  Looking [if ((player.tallness > 48))]up[else]down[/if] at you, you can see a smile in the lines around her eyes even though her mouth is locked around your cock.  [if ((cockTotal() > 1))][if ((cockTotal() == 2))]Your other dick rubs[else]The rest of your [cocks] rub[/if] against her cheek, smearing slick wetness on her blue face.[/if]

Her hands come up from the water and push two sheaves of her long, dangling hair into your [cocks].  Wrapping these bundles of tentacles around your [$ desc('cock', cockThatFits(36))], she clasps them in place with one hand and begins sliding them up and down your length.  Your cock begins feeling hotter and hotter from the injections and the friction of her hair, secreting more pre-cum into her obliging mouth.[if (hasVagina())]  Her other hand slips[if ((vaginalCapacity() < 15))] a few fingers[else][if ((vaginalCapacity() < 30))] partway[else] all the way[/if][/if] into your [vag], sending a tingle through your lower lips and exposing your clitoris.[if ((player.clitLength > 5))]  Having achieved this, she pulls her hand out and wraps another bundle of tentacles around your [clit], then begins jerking it off in time to her efforts on your cock.  Your eyes roll back in your head and your mouth gapes involuntarily at the rough stimulation of your swollen chick-stick.[/if][/if]

The heat rubbing on your cock[if (hasVagina())] and clit[/if] quickly gets to you, and the first orgasm begins to work its way up your [cocks].  Your [$ desc('cock', cockThatFits(36))] lets fly into the anemone girl's mouth[if ((cumQ() > 500))], bowing out her cheeks[/if][if ((cumQ() > 2000))] and squirting out her nose in thick ribbons[/if][if ((cockTotal() > 1))] as [if ((cockTotal() == 2))]your cocks shoot[else]the rest of your [cocks] shoot[/if] all over her face and hair, [if ((cumQ() < 500))]drawing a pattern like a musical score on her blue skin[else][if ((cumQ() < 2000))]painting her skin white as she flinches and shuts her eyes tightly[else]whitewashing her entire upper body and running off until a fan of milky color spreads through the water around you[/if][/if][/if].  The anemone swallows greedily as she pumps each stroke into her mouth[if ((cumQ() >= 500))], her taut blue belly distending as it fills[/if].

After a grateful moment of rest as the anemone swallows your issue, her hands begin pumping once again.  Oh, god!  Your cock quickly returns to erectness under the renewed siege of aphrodisiac[if ((cockTotal() > 1))][if ((cockTotal() == 2))] and your other [$ desc('cock', 1)] follows suit[else] and your other pricks follow suit[/if][/if].  The blue girl continues to stroke your privates with her tentacle hair, flicking your urethra with her tongue, until you've come twice more.  Nor does she display any intention of stopping there, but mercifully you black out and collapse into the water.  Half-frowning, the anemone shrugs and pushes your insensible form up onto the sandy shore.[do fx sexReward("saliva", "Dick")][do goto @camp][else][if (hasCock())]Shivering, you slump before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and begins to pull them free of you, but your [cocks] flops out and bops her in the nose!  As you fumble the rest of the fastenings and finish removing your gear, the blue girl watches mesmerized at the bobbing flesh in front of her, slick pre-cum leaking from the tip[if ((cumQ() > 500))] in a steady stream[/if].

Almost reverently, she caresses the shaft of your [cock biggest], stroking lightly up its enormous length.  She pulls it down to her eye level, inspecting the head from several angles.  Tentatively, she opens her mouth and pulls your cock into it, trying to fit your expansive dickflesh into a hole that even to your lust-crazed mind looks much too small.  Despite her best efforts, she can't get more than the crown past her lips, though the reflexive motions of her tongue poking around and inside the opening make you shiver and push out more pre-cum.  The anemone eventually pops your [cock biggest] out of her mouth and frowns in frustration.  After a few seconds, she seems to reach a decision.  Moving your shaft out of the way, she walks around behind you.  She places one hand on your [if (!(isTaur()))]waist[else]flank[/if][if (!(isTaur()))] and pushes your shoulders down with the other[/if].  As she draws you backwards, you're forced to put your own [if (!(isTaur()))]hands [else]forelegs knee-[/if]down in front of you to keep from falling face-first.  [if (!(isTaur()))]The head of your [cock biggest] dips into the lukewarm [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water, sending a tingle down the shaft.  Behind you, the anemone has taken her blue, tentacled penis into her hand and is stroking it and fondling the tip, forcing her own pre-cum out and smearing it along her length.  Satisfied with its slipperiness, she edges forward until her cock is resting on your [butt].  Drawing her hips back, she lines it up with your [asshole], then thrusts forward while pulling back on your waist.  The wriggly feelers slip past your butthole and light up your insides with her potent venom.[do fx buttChange(monster_cockArea(0), true)]

Taking a moment to transfer her now-free hand to your other hip, the anemone girl then begins to pump her stiff pecker into your [asshole], pausing after every few strokes to gyrate her hips a bit, massaging your prostate with her feelers and smearing venom into it.  The stimulation brings you to your limit in minutes; your dick twitches spastically[if (hasBalls())] and your [sack] tightens up[/if].  This doesn't escape your blue lover's notice, and she quickly stops pumping.  Left at the edge of orgasm, you panic and look over your shoulder at her.  Judging by her grinning demeanour, she seems to be up to something diabolical.  You stare at her confusedly until you feel a new heat at the base of your [cocks]. Glancing down, you see that her tentacle-hair has wrapped around [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] and is squeezing tightly!  Pleased with the arrangement, the anemone begins pumping and rubbing your prostate again, spreading new warmth through your [asshole].  Your delayed climax finally arrives, but the *de facto* cockring[if ((cockTotal() > 1))]s[/if] prevent[if ((cockTotal() == 1))]s[/if] any semen from escaping!  The sensations swell and fade as your orgasm passes fruitlessly, your blue partner fucking away as merrily as ever.

For nearly an hour the anemone continues her performance, even going so far as to caress your swollen [cocks] with her unoccupied tentacles.  Several more orgasms arrive and desert you without bringing any relief from the pressure on your [if (hasBalls())][balls] and [/if][cocks].  Eventually you get to the point where you can't take it anymore, and when you feel the next orgasm drawing close you straighten up and begin [if (!(isTaur()))]clawing at your tormentor's tentacles, trying to pry them from [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] by main force.[else]bucking and stamping the ground, wanting to shake the tentacles loose but unable to reach them with your hands.[/if]  Looking a bit irritated that you want to bring her fun to an end, the anemone nevertheless relents and releases her visegrip on your [cocks].  As the joy of seeing the way to your release cleared overtakes you, the anemone avails herself of your distraction to grab your arms and pull you toward her while pushing your [legs] out from under you.  The two of you fall backward into the shallow water as [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] begins unloading its immense backup of semen in a high arc.  The [if ((cumQ() < 500))]strings[else][if ((cumQ() < 2000))]streams[else]gouts[/if][/if] of jism [if (((player.tallness < 48) && !(isTaur())))]fly over your head, and turning behind you, you see the anemone trying to catch them with an open mouth and her tongue out.[else][if (((player.tallness < 84) && !(isTaur())))]catch the air and rain down on both your faces, splashing quietly where they hit water.[else] land right on your[if ((biggestTitSize() >= 1))] breasts and[/if] face.  You hear the anemone giggling as you flinch from the white shower.[/if][/if]  After several minutes of climax with you shooting more jism than you thought possible and the anemone banging out an accompaniment on your [asshole], you finally begin to wind down.  The anemone, clearly turned on by the impressive amount of ejaculate, unloads her own blue cock into your asshole.  Her semen, lower in temperature than yours, forms a little pocket of cool inside your [butt].  She idly swishes her tentacles in the[if ((cumQ() >= 500))] semen-colored[/if] water around her as you push out your last load and slip into a doze.

Pushing your inert form off of her dick, she slips out from under you and sits up beside.  [if (((player.tallness < 48) && !(isTaur())))]She looks you over, then bends down and drinks up as much of the semen floating in the water as she can find nearby.[else]She leans over you and begins licking the semen off your body, not stopping until you're clean (if slightly sticky).[/if]  Having fed, she grins mischievously and grabs your [cock biggest], then tows your floating body to the shoreline with it.  She rolls you onto the sand and then swims for deep water, vanishing.[do fx orgasm()][do stat lib += -(1)][do goto @camp][else]Shivering, you fall to your knees before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and pulls them free of you, but her bright expression dims a bit when she sees only your [vag].[if ((biggestLactation() > 1))]  For a moment it brightens again when she notices the dribble of milk leaking from your [nipple]s. With one finger she collects a bit and tastes it, only to grimace and stick her tongue out.[/if]  *"No food..."* she muses, disappointment playing smally over her face.  You look up at her, frowning sympathetically.  She thinks for a minute, staring at your crotch, and then assumes a rakish smile[if ((player.tallness < 48))], pulling you upright[/if].

Sitting down in the shallow water with her face toward yours, she takes your hand and pulls you forward until you're over her lap.  Her long tentacles settle into neat, straight rows and drape down her back and over one eye, giving her a sly, debonair look.  She rolls her gaze down your torso, and her free hand follows in short order as she caresses your[if ((biggestTitSize() > 1))] [breasts] and[/if] [nipple]s and drifts down past your navel.  It makes a stop at your vulva, tickling your most sensitive area and causing your [clit] to swell with proof of your pleasure.  The hand begins its return trip, delivering one upward stroke to your now-engorged button and shooting a spark up your spine.  It comes to rest on your hip, and the anemone presses you downward, slowly but insistently, until your [vag] comes to rest above her hard, blue shaft.  Two of her longer tentacles reach up from the water and touch themselves to your lower lips, pulling them apart and delivering jolts of aphrodisiac that make your [vag] clench and release convulsively.  Her hand resumes downward pressure, guiding your twitching pussy toward her erect blue shaft; its small tentacles bend upward in the manner of a flower turning to face the sun.  In a breathless moment the head and then the shaft push past the boundary of your open lips, the first intrusion sending home its own venom and tipping you over the teetering precipice of your control.  [do fx cuntChange(monster_cockArea(0), true)]*"O-oh!"* the anemone exclaims as the intensifying contractions in your orgasming vagina cause the walls to lap at her penis.

The anemone releases your hand and transfers hers to your other hip just as the last of your willpower evaporates; you begin bucking your hips up and down her twitching blue shaft, painting the walls of your pussy with her venom like a mad virtuoso.  As the spasms in your [vag] ebb and flow with each new orgasm, the anemone's cool affectation changes to a mask of faltering determination, matching her attempt to hold out as long as possible while your demented pussy does its best to wring her dry.  From the looks on your faces it's unclear now who was intending to ravish whom!  Eventually the poor girl can take no more of it and her pulsing dick, swollen almost an inch more than when it went in with frenzied tentacles whipping this way and that, twitches and unleashes the first jet of her semen.  Her ejaculate is actually colder than your venom-teased cunt by a significant amount, creating a sharply-felt contrast as she shoots several more strings against the walls of your [vag] and the mouth of your womb.  The dichotomy couples with the satisfaction of finally getting what your pussy wanted to trigger the biggest orgasm yet and the gobsmacked anemone's jaw practically falls off her face as your [vag] squeezes faster than ever on her sensitive dick right after her own climax.

After several minutes of this final orgasm you fall backwards into the shallow water with a splash and pass out with a look of bliss, floating on a surface made choppy by your hectic ride.  The poor anemone takes a while longer to collect herself, then slowly pulls her limp dick out of your [vag] and tugs you up the beach past the tideline so you won't roll facedown in the water while you're unconscious.  She bends down and kisses you, tracing your [nipple]; too spent to hold up her hair, it drapes over your prone form as she leans and releases a last shot of her drug to ensure that your dreams will be of her.[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_ANEMONE", "INCUBATION_ANEMONE", 101)][/if][do fx sexReward("cum", "Vaginal")][do stat lib += 1][do stat lust += 10][do goto @camp][/if][/if][else]Overcome by lust, you can't stand her anymore. The girl clearly won't mind... so what parts are you going to use?

[/if][/if][/if]

<<<SCENE>>>
---
id: "anemone_scene.mino_cum_for_anemonieeeeez"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Give", "goto": "anemone_scene.give_mino"}, {"label": "Don't Give", "goto": "anemone_scene.dont_give_mino"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:559"
todo: 3
---
The initial surprise subsides to wooly-headedness and a feeling of mild arousal as the stingers in her tentacles find exposed flesh.  In panic of drowning you pull free of the ropy mass and backpaddle away from the girl until your [feet] reassuringly touch the shallows of the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed.  As you shake your head to clear the haze, you notice a few of your items have fallen out of your pouches and are floating in the water.  The anemone has picked one in particular up and is examining it; a bottle of minotaur cum.  Her eyes light up in recognition as the fluid sloshes back and forth and she looks beseechingly at you, cradling it next to her cheek.  "*Gimme?*" she asks, trying to look as sweet as possible.

[if ((flag.MINOTAUR_CUM_ADDICTION_STATE == 0))]Do you want to make a present of the bottle?[else][if ((flag.MINOTAUR_CUM_ADDICTION_STATE == 1))]You're still riding high from your last dose; do you want to share your buzz with the girl? It might lead to something fun...[else]Oh hell no, you're not going to give that bottle away when you haven't even gotten your own fix yet! You raise your [weapon] and advance on the girl with a wild look in your eyes. She shivers a bit at your expression and drops the bottle with a splash, then recovers her composure and backs up a few steps. You grab the floating bottle, and the rest of your stuff, quickly.[do combat anemone][do stat lust += 4][/if][/if]

<<<SCENE>>>
---
id: "anemone_scene.dont_give_mino"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:589"
todo: 3
---
You look sternly at the blue girl and hold out your hand.  As she realizes you don't intend to let her have the bottle, her face changes to a half-pout, half-frown.  When you don't react, she throws the bottle at your feet and shouts, "*Mean!*"  You bend down to pick it, and the other items, up, and when you straighten back up, she looks quite angry and her tentacles are waving all over the place.  Uh-oh.  You raise your weapon as the anemone giggles sadistically and attacks!

[do combat anemone][do stat lust += 4]

<<<SCENE>>>
---
id: "anemone_scene.give_mino"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "Your Cock", "goto": "anemone_scene.rape_anemone_with_dick", "if": "(!((player.lust < 30))) && (hasCock())"}, {"label": "Your Vagina", "goto": "anemone_scene.rape_anemone_with_pussy", "if": "(!((player.lust < 30))) && (hasVagina())"}, {"label": "Your Ass", "goto": "anemone_scene.victory_butthole_rape", "if": "(!((player.lust < 30)))"}, {"label": "Leave", "goto": "@camp", "if": "(!((player.lust < 30)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:602"
todo: 0
---
[do fx consumeItem("MINOCUM")]You nod at the girl and she smiles and responds with a very quiet "*Yay.*"  As you pick up the rest of your stuff, she takes the top off of the bottle and chugs it like a champ, without even stopping to breathe.  Her eyes widen a bit as the drug hits her system, then narrow into a heavy-lidded stare.  Dropping the bottle with a splash, she falls to her knees with another.  She looks at you and licks her lips as she begins playing with her nipples. Obviously, she's feelin' good.  [if ((player.lust < 30))]Watching as her fondling devolves into outright masturbation, your own [if ((cockTotal() > 0))][$ desc('cock', 0)] becomes a little erect[else][if (hasVagina())][vag] aches a bit with need[else][asshole] begins to tingle with want[/if][/if].  You shake off the feeling and head back to camp, leaving her to her fun.[else]As her fondling devolves into genuine masturbation you realize this would be a good opportunity to take care of your own lusts.  If you do, how will you do it?[/if]

<<<SCENE>>>
---
id: "anemone_scene.anemone_butt_plugginz"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "FUCK IT", "goto": "anemone_scene.anemone_quote_unquote_anal"}, {"label": "Hotdog", "goto": "anemone_scene.hotdog_the_anemone__dick", "if": "(!(isTaur()))"}, {"label": "Fuck Off", "goto": "anemone_scene.fucking_assholeless_anemoneeeez"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:626"
todo: 1
---
Imagining your climax already, you look over the anemone.  Your gaze lingers on her breasts; she sticks them out enticingly, trying to catch your interest[if ((monster.lust >= todo("monster.maxOverLust()")))] as she plays with herself[/if].  Nice, but not what you're looking for...  [if (!(isTaur()))]Opening your [armor] a bit, you stroke [if (hasCock())][oneCock][else]your [vag][/if] as y[else]Y[/if]ou circle around behind her.  The anemone looks over her shoulder at you as you size her up.  There... that's what you wanted to see.  Tilting the girl forward with a hand on her shoulder, you lower yourself to get a better look at her backside.

The rounded blue cheeks stick out as you slide your hand up her back and press gently to lean her over further.  You rub your other hand over them, giving a squeeze and, eventually, a smack.  She lets out a cute yelp at the blow and shakes her backside at you, as if to tempt you further.  It works; [if (0)][if (!(isTaur()))]you fish your [cockFit 48] out of your garments and rub it[else]you rub your [cockFit 48][/if] between the smooth blue curves[else][if (!(isTaur()))]you finger your pussy[else]you imagine the tightness of her hole[/if] until your [clit] starts to fill with blood and peeks from its hood[/if], prompting a giggle from her[if (0)] as you smear a dribble of pre-cum into the crack of her ass[/if].  Putting her hands down, she tries to angle her rear up to bring you in line with her pussy; you give her a harder smack and force her back down, much to her confusion.  The blue profile appears over her shoulder again, this time with a worried expression.  Squeezing her ass once with open palms, you lean down and plant a kiss on it. A nervous titter issues from the blue girl as you pull open her cheeks.

You find... nothing.  There's no asshole, none at all.  Just a pair of smooth blue curves with nothing between them!  It's like a children's cartoon back here!  "*What the hell...?*" you blurt.

Alarmed by the noise and the sudden stillness, she shivers under you, even more at a loss for words than usual.  "*Hey!*" you bark, your half-deflated [if (0)]cock[else]clit[/if] already drooping indolently toward the water.  She turns and looks at you out of the corner of her eye, her face a rictus of suspense.

"*Where's the hole?*" you demand, pointing at your own [butt] for an example.

She lights up as she understands your meaning, then lapses back into confusion when she remembers you're asking about hers, not your own.  Finally, she raises her shoulders a bit as if to shrug and shakes her head.

"*Dammit, you have to have one!*" you retort.  "*Where does... where does your food come back out once you're done with it?*"

At this, she looks thoughtful for a few seconds, then points at her mouth.

"*No... where does it come *out*?  You know, *after* you've eaten!*"

She blushes blue, then points at her mouth again and spits into the water by way of explanation.  Your jaw slackens as you take in her meaning.

Well, you've located her anus... what do you do now?

<<<SCENE>>>
---
id: "anemone_scene.anemone_quote_unquote_anal"
npc: "anemone_scene"
image: "anemone-bj"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:682"
todo: 0
---
You're in the mood for anal and anal you shall have.  [if (!(isTaur()))]Ever a purist, you stroke your [if (0)][$ desc('cock', cockThatFits(48))][else][clit][/if] until it protrudes from the hole in your [armor], returned to full erectness.  [/if]The anemone regards you intently as you approach her and [if (!(isTaur()))]seize her head[else]mount her head[if (!(0))], angling your clit forward along your stomach by pinning it against the anemone's forehead[/if][/if]; her hair delivers tingles of venom where it brushes your skin even as her own hands dawdle playfully along your [skin].  Without another word, you force her head into your groin as you ram your distended [if (!(0))]chick-[/if]prick into her eager face.

Her moist mouth welcomes the rapid advent your [if (0)]dick[else]clit[/if] first with surprise, then with relish.  As you slide past her lips, your [if (0)][cockHead [$ cockThatFits(48)]1][else]tip[/if] is embraced by the rippling walls of her throat, already trying to milk you for spunk[if (!(0))] that won't come[/if].  The tightness seems to adjust to the [if (0)]girth of your prick[else]girl-th of your swollen button[/if]; the anemone looks up at you with [if (isTaur())]unseen [/if]eyes a-twinkle[if (hasBalls())], and her hair reaches forward to caress your [sack], delivering lancets of venom through the thin skin that send your arousal, and your production, into overdrive[if (!(hasCock()))].  As your [balls] swell with blood and seed, you can't help but groan; there'll be nowhere for the largess to go, and it will be with you until your body reabsorbs it - or you make an outlet[/if][/if].  Your hips take over, thrusting into her brutally and knocking her head back and forth.  Her tentacles fly wildly, brushing all along your stomach and hips as you pound her mouth, leaving little stripes of heat on your [skin] that seep into your body and only make you want to come even more.

It doesn't take long for the accommodating, self-adjusting passage to bring you to climax, aided by the touch of her stingers... you try to reduce the pace of your hips, to prolong the fun, but your lover is having none of it.  As you pull out slowly to ease yourself in again, her hair wraps around the shaft of your [if (0)]dick[else]clit[/if] suddenly, stroking vigorously even as it smears a burning wave of arousal along your length.  "*F-fuck,*" you moan, pushed beyond your control by the coup.[if (0)]  Your [cockFit 48] begins to ejaculate, filling the blue girl's mouth with your seed; she sucks it down greedily, swallowing every drop.[if ((cumQ() >= 1000))]  You push so much cum into her that her belly actually rounds from the volume, transforming from a sleek, flat midriff into a barely-contained ball of sloshing liquid[/if][if ((cumQ() >= 2000))]; even when her stomach skin can stretch no further, your body won't stop filling her, and the bulge expands up her esophagus, pushing out her chest and throat until she's full to the brim and rather reminiscent of a big, blue pear[/if][if ((cumQ() >= 1000))].[/if]

Satisfied, you pull out of the anemone's throat, dragging a line of semen with you that drools from the corner of her mouth.  She hiccups and giggles drunkenly, then wipes it away and licks it off of her hand.  "*Thanks!*" she chirps; she purses her lips for a kiss, but you push her away.

"*Don't mention it...*"  You leave her there, [if ((cumQ() >= 1000))]bobbing roundly in the water as she tries to make her way from the shallows, [/if]and head back to camp.[else]  Your clit, packed with nerves, shivers and sets off your orgasm as she strokes, and you bury it into her throat as your head rolls back.  The anemone flinches, unnoticed by you, as your vagina [if ((wetness() < 4))]drools its lube along your length.  [else]squirts obscenely, coating your length and her face with your female orgasm.  [/if]Your body shivers as near-painful sensations wrack you, engulfed in the anemone's questing passage[if (hasBalls())].  Your lover, hopeful, watches and waits for your testicles to rise into your groin and unload their cargo[/if][if ((cockTotal() == 0))]; she even tries to push them up herself with her hands, as if that would make your clit produce the semen inside them[/if].[if (hasCock())]  Your clit remains unproductive; your male orgasm squirts out uselessly around her head, mingling with the [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if] water.  The girl's expression upon seeing this is pained, and she tries but fails to get free to follow the arcing white ropes, sending further spasms of pleasure through your sensitive distaff staff.  Eventually your body calms enough to respond to your impulses, and you carefully draw your [clit] out of your lover's throat.

"*No food,*" she whines, pouting.  Negligent and uncaring, you shake your head[if (hasCock())], pointing to the squiggles of your seed floating lazily in the [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water, and leave her.[/if][do fx sexReward("no")][do stat sens += -(0.5)][do fx addCurse("lib", 0.5, 2)][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.hotdog_the_anemone"
npc: "anemone_scene"
image: "anemone-doggy"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:769"
todo: 0
---
Well... it's the spirit of the thing that counts, right?  That blue butt still does look pretty tempting.  You force the anemone forward again and squeeze them together; she giggles and tries once more to push her vagina toward you, but you push it down again and jam your [if (0)][cockFit 48][else][clit][/if] between her small, round cheeks, seizing one in each hand and forcing them to sleeve as much of your length as possible.  The girl looks back at you, her face a picture of confusion, but you do not even care.  Her cool ass feels otherworldly as you thrust through it, poking your tip out of the crack and then pulling back again; [if (0)]pre-cum[else]your juice[/if] drools onto her at one end of your motion, filling your little canyon of fun with a river of hot lubrication that you smear liberally throughout.

"*Hey,*" you call, "*you could be helping.  Use your tentacles or something.*"

The anemone, [if (0)]excited by the feel and sight of your pre-cum[else]looking almost bored[/if], obliges and snakes several toward you; they stop just inside the range of your furthest stroke, flitting tantalizingly as if begging you to push into them.  Wary at first, you do so and they gently caress [if (0)]your [cockHead [$ cockThatFits(48)]1][else]the nerve-packed end of your [clit][/if], responding almost autonomously to wrap around it.  The grip is not enough to keep you from pulling back out, though, and they relinquish your shaft, leaving the tip covered in a warm lattice of venom that soaks through you.  A shudder wracks you, and you eagerly push in again, sliding first into her cheeks, then down the slick passageway made by your lube, and finally into the body-heating embrace of her tentacles.  As your [if (0)]now-throbbing prick[else]swollen, red clit[/if] wicks more of her venom into you, your hips begin to disobey your will, thrusting faster with each dose and pushing the anemone's face into the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed; elbows crooked and fingers splayed, she still can't raise her head against the vigor of your onslaught.

Before you can rub the very skin off your [if (0)]cock[else]clit[/if], you come.  Your body shakes and you nearly fall atop your lover; [if (0)]your swollen, painfully hard prick fountains with cum, coating the anemone's back and hair in white.  The venom in your system draws out your orgasm to incredible lengths, and [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] ejaculates over and over until you feel lightheaded and woozy.[if ((cumQ() >= 500))]  When you've finished, not a single place on the anemone's backside is still blue; the giddy girl is shoving your semen into her mouth with her tentacles and hands, swallowing almost as much [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water as jizz.[else]your pussy clamps down, trying and failing to find something to squeeze and [if ((wetness() < 4))]drooling its lube down your thighs.[else]squirting cum behind you to rain onto your partner's calves and the surface of the [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if].  The anemone sighs impatiently as you twitch atop her, waiting for you to finish.[/if]

You slip from between the blue girl's asscheeks, tucking your still-sensitive length away with a flinch, and leave her behind.  The anemone [if (0)]dares not move from her knees, balancing your freshly-shot load on her back as she tries to push it toward her face with her tentacles.[else]looks indolently at you as you go.[/if][do fx sexReward("no")][do stat sens += -(0.5)][do fx addCurse("lib", 0.5, 2)][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.fucking_assholeless_anemoneeeez"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:828"
todo: 0
---
Dammit all.  Your fun is completely ruined and you're limp as toast in milk now.  You abruptly pull yourself upright, tucking away your goodies.

"*No food?*" she says, turning around and fixing a pout on you.

"*Don't worry, I've got something for you.*"  You place a hand behind your back and watch her face light up, then pull it out with the middle finger extended skyward.  "*Eat it.*"  As the rejection sinks in, you kick wet sand from the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed into her stricken face and stomp off, mad as hell.[do stat lust += -(20)][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.anemone_gets_layed_by_bee_positor"
npc: "anemone_scene"
image: "anemone-egg"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:844"
todo: 5
---
The tentacles on this girl sing a siren song and beg you to sample their venomous, greedy caresses as you plunge your egg-layer into her... even the small, blue feelers around the [if ((monster.hp < 1))]reclining[else]vigorously masturbating[/if] girl's pussy call to you.  Your insectile abdomen pulses as eggs shift, lining up for deposition, and your long, black ovipositor slides out, pulsing in time with your heartbeat.  The idea of having those feelers stroke your strange organ while you unload your pent-up eggs sounds so good that a drop of honey oozes out, filling the air with a sweet scent that makes your[if ((player.antennae.type > todo("Antennae.NONE")))] antennae.type[else]nose[/if] tingle.  The anemone's eyes light up as your black shaft drools, and she leans forward, catching the nectar on a finger and raising it to her lips.

You watch with mounting arousal as she rolls your nectar on her tongue; her eyes widen at the taste and she smiles ingratiatingly at you.  "*Sweet... more?*" she coos, pursing her lips at you.

"*As long as you stop making that stupid [if (flag.SILLY_MODE_ENABLE_FLAG)]duck [/if]face,*" you reply.

The anemone looks quizzical, but wraps a hand around your egg-laying organ, pulling it closer.  You allow her to draw you in and press the black, wet tip to her mouth, and she raises her other hand to it and begins to stroke.  You shiver in pleasure as another gob of honey forms, and the anemone, watching your reaction, smiles slyly.  She slides two of her tentacles into each palm, adding the caressing, sticky sensation of her stingers to the handjob!  Your [legs] wobble as your blood vessels loosen and your ovipositor fills with warm, fluttering heat; it feels so fuzzy that you don't even notice when it begins oozing your nectar constantly.  You do notice, however, when she lifts your prong to her lips and brashly sticks her tongue right down the hole!

A wordless groan drops from your mouth as the girl's small, cool muscle probes the inside of your ovipositor.  She strokes the base eagerly, forcing more of your honey to the end to be lapped up; every time a glob rises to the top, her tongue greedily scoops it up, tracking a tingling, ticklish trail along the nerves on the inside of your black bee-prick.  Fuck, there's no way you can hold back... the first of your eggs is pushed from you, forcing the anemone's lips apart as it enters her mouth.

"*Lumpy... ?*"  Your intended receptacle pulls away grimacing as several more spurt from your organ, and deposits the one from her mouth into the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water alongside them.  The ovipositor in her grip squirms, wrapped in hands and tentacles, dropping spheres slowly and unsatisfyingly into the water as she decides what to do.[if ((isTaur() || (player.lust >= (0.5 * maxLust()))))]

"*Weird,*" she says tersely, and starts jerking your ovipositor off with both hands once again; you shudder and try to will your arms to stop her onslaught of pleasure, but they can't.  As she smears her tentacles along the length of your black pseudo-cock, your resolve evaporates, and soon your tube is forcing out eggs into the open air, lulled by the enveloping warmth of anemone venom.  The brazen girl continues to stroke with four tentacles and one hand as she cherry-picks choice globs of your honey from your flow, spitting out any of the eggs she gets with them.  Your body does not even care, adding sphere after sphere to the spreading film floating on the choppy water.[if (hasCock())]

You hurriedly open your armor as your [if ((cockTotal() == 1))]male part erupts[else]male parts erupt[/if] in sympathy, lancing semen over your partner.  Surprisingly, the anemone doesn't even notice, so absorbed is she in experimenting with your modified stinger.[/if][if ((todo("player.eggs()") > 40))]  Eventually there are so many eggs [if ((hasCock() && (cumQ() > 1000)))]and so much cum [/if]that they begin to collect around her, clumping and layering around her midriff like white, slimy algae on a pier post.[/if]  As the last rolls from you, the anemone raises your wilting ovipositor to her lips once again, eagerly drinking the final sweet secretions that fall out in long, slimy strings.

"*Weird,*" she repeats, tugging at the shriveling organ as it tries to recede into your slit."*Ugh...*" you respond, weak in the [legs].  With a jerk, you pull your abdomen away from her grasp, flinching as her skin rubs your sensitive slit, then turn to leave.  She catches your hand, looking almost concerned.

"*Chunks...*" the anemone says, gesturing to your wasted eggs.  "*See... doctor?*"[else]

You have no such vacillations; you're gonna violate her.  As good as the tongue felt, your body wants to put these eggs in something.  Boneless, you'll never make it to her pussy, but... any hole's a goal.  Grabbing the anemone's face in both hands, you stuff your black organ into her mouth, right to the hilt.

"*Mmmf!*"  The blue girl struggles and tries to pull away as the next batch of eggs slides into her; her hands dart to yours, trying to pry fingers loose, but your grip is vice-like with renewed intensity as you focus on your release.  The slippery spheres barrel down her throat like marbles as the madness washes over you and settle heavily on her stomach.  [if ((todo("player.eggs()") < 20))]It doesn't take long before you finish, pushing your cargo down her passageway in a neat, orderly line.[else]So many come that you can see them under her skin, a myriad of tiny bumps[if ((todo("player.eggs()") >= 40))]; these same bumps multiply upward as your long-suffering abdomen pushes out line upon line of eggs, and soon you can feel them pressing back against the tip of your ovipositor.  You squeeze the girl's head in your hands, holding her against the base, and concentrate; slowly, the deposited eggs give way to their siblings, stretching her elastic stomach and chest wide[/if].[/if]

Relieved, you pull your shrinking tube from the wet mouth; a few straggling eggs fall from it, dropping into the water.  The anemone looks plainly queasy as she rubs her stomach.

"*Hard...*" she moans, pressing down on her midriff and frowning.  "*Yucky...*"

That's too bad.[if ((flag.SILLY_MODE_ENABLE_FLAG && (todo("player.fertilizedEggs()") > 1)))]  You briefly amuse yourself imagining her carrying your eggs to term and having them hatch in her mouth, so that when she talks, she shoots bees.  Nicolas Cage would be proud.[/if]  Gathering your things, you [if (gender() != 2)]laugh[else]giggle[/if] at her and depart.[/if][do fx dumpEggs()][do fx sexReward("no")][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.spider_oviposit_an_anemone"
npc: "anemone_scene"
image: "anemone-egg"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:919"
todo: 1
---
As the girl's resistance ebbs, [if ((player.hp < 1))]eyes unfocused with fatigue[else]two fingers plunging eagerly into her pussy[/if], you advance on her.  Your abdomen bends forward and your egg-laying organ slides out, dripping slime into the water with little 'plit' noises; the girl, fascinated despite the strangeness of it, sits up and creeps forward to touch it.

When her cool, wet fingers connect with the sensitive end of your ovipositor, you can't help but push out a heady glob of lubrication.  Curious, she catches it on her palm, then raises it to her lips, nipping at it with her tongue.  Her face pinches into a grimace, and the little periwinkle triangle sticks out of her mouth as she childishly shakes her head back and forth and cries, "*Eww!*"

Not really the answer you wanted to hear.  As you tilt your drooling tube toward her, she tries to get away, turning over and splashing on hands and knees.  Not having any of that, you reach down and grab her foot.  She shrieks and lashes at you with her tentacles, catching your arm with one tingling swipe of venom - the rest land harmlessly on hard chitin.  However, they'll be trouble when you pull in close to actually deposit your eggs... there's little to do about it but get the hard part out of the way.

Grasping the nettle, you gather her squirming, writhing hair in your hands and pull it taut, then lasso it with a spray of silk, directing it with your foremost legs.  The feeling of your spinnerets weaving long criss-crossing strands down her hair to restrain it - of spewing white, sticky strings all over it - becomes increasingly sexual as her venom suffuses your bloodstream through your hands[if (hasCock())], and your [armor] tightens as [eachCock] swells[else][if (hasVagina())], and the inside of your [armor] dampens with the lube your [vagina] leaves as it clenches around empty air[/if][/if]; you have to push yourself to finish working before you can lose yourself to it.  Completing your restraints, you release her tentacles.  They bob behind her in one mass like a long, cute ponytail, and only the ends are free to wiggle.  When she realizes this, her behavior changes dramatically.

"*Off,*" whimpers the anemone, thrashing the water, turning her head and trying reach the silk tie.  "*Off!*"

Even with her arms and legs free, having her hair tied seems to be traumatic for the anemone... experimentally, you restrain her hands and she looks at you with wet eyes; a tear actually falls from one, rolling down her cheek.  "*Off...*" she begs, pouting.  "*Please?*"

"*Soon,*" you answer.  The first order of business is to clear out the uncomfortable pressure in your abdomen unhindered[if ((player.cor < 60))], even though her adorable and slightly surreal puppy dog eyes implore you otherwise[/if].  "*Let me just finish what I need to do first.*"

Frowning, the girl shakes her head.  "*No...*" she insists, "*off first!*"  Well, that's definitely not happening; she'll just overwhelm you with venom and [if ((gender() > 0))]go for your [if (hasCock())]cock[else]cunt[/if], leaving[else]leave[/if] you holding the bag... of eggs, as it were.  Your steel your resolve and stride atop her, pinning the loose, wiggling end of her ponytail harmlessly against your chitinous underside and forcing her hands underneath her by lowering some of your weight onto her back.

"*Be just a minute,*" you grunt, searching out her pussy with your egg-laying tool.  A caress and a tingle of venom from its feelers tell you that you've found it, and you thrust forward, impaling the blue girl's cunt.

She starts in surprise at this, moaning, and you reach down to wrap your hands under her chin, pulling her face up to look at you.  "*Not so bad, eh?*" you tease her.  The anemone's mouth hangs open wordlessly as you thrust your ovipositor against her entrance, and the nubby blue feelers of her vulva bend inward toward it, tracing lines as you draw out and sending shivers through your twined bodies.

"*Oooh...*" she sighs, relaxing under you.  "*M-more...*"  The girl has completely forgotten about her hair now, consumed by arousal.  Her pussy clings wetly to your egg-laying tube as you pump her; not strong enough to clamp the slime-slicked organ in place, her squeezes only serve to tighten the passage you thrust through and tickle the tip as you rub it against her insides.  The sensation is beyond you, and the first of your eggs pushes into position, sliding smoothly down your oviduct and into her snatch.

"*Ah-ahh!*" she cries, as it enters her.  The anemone's passageway ripples around you in climax, and below her body, unseen by you, her little blue cock drools its seed into the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if].  Her elbows buckle as your egg-bloated prong plugs her tight vagina, but your grip on her chin prevents her from falling facefirst into the water; she looks up at you adoringly, eyes alight with affection.

"*Don't worry,*" you murmur, [if ((gender() > 0))]while unfastening your [armor] with one hand, [/if]"*there is definitely more.*"  The next two eggs slip into her as you speak, sending convulsions through her body.  Her pussy spasms again and enfolds your ovipositor even more tightly; you're ready for the sensation this time, and allow it to resonate through you, forcing out your own wet orgasm.  You hold her face as you unburden yourself[if (hasCock())] and cover her hair with yet more white strings from your twitching manhood[if ((cockTotal() > 1))]s[/if][/if][if ((todo("player.eggs()") >= 40))]; so many eggs pump into her that she gives a little start when her distended belly touches the lukewarm water below[/if]... finally you let her go when you're completely empty, pulling your stalk from her with a lewd sucking noise.  A little bit of green goo drools from her pussy as she slumps over on her side, and you make ready to leave her there - bloated and pregnant, with a squiggle of her semen floating in the water next to her.

"*W-wait,*" she pants, and you turn back.  "*Off...*"  The begging anemone fixes you with a desperate, pleading gaze, trying to reach around her body to her hair.[if ((player.cor < 75))]

Well, you did say you would.  Bending over her, you cut the string tying her tentacles with one pointed leg, allowing them free play once again.

"*Thank... you...*" she pants, and closes her eyes in sleep.[else]

"*Oh, that?  I lied,*" you say.  "*But really, it's a good look for you.  Very cute.  Just keep it.*"

The girl graces your retreating back with a look of horror, struggling to pull her suddenly-heavy body upright and reach her hair, and you can hear her plaintive whines for quite a while as you walk.[/if][do fx dumpEggs()][do fx sexReward("no")][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.anemone_butt_plugginz__True"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "FUCK IT", "goto": "anemone_scene.anemone_quote_unquote_anal"}, {"label": "Hotdog", "goto": "anemone_scene.hotdog_the_anemone__dick", "if": "(!(isTaur()))"}, {"label": "Fuck Off", "goto": "anemone_scene.fucking_assholeless_anemoneeeez"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:626"
todo: 1
---
Imagining your climax already, you look over the anemone.  Your gaze lingers on her breasts; she sticks them out enticingly, trying to catch your interest[if ((monster.lust >= todo("monster.maxOverLust()")))] as she plays with herself[/if].  Nice, but not what you're looking for...  [if (!(isTaur()))]Opening your [armor] a bit, you stroke [if (hasCock())][oneCock][else]your [vag][/if] as y[else]Y[/if]ou circle around behind her.  The anemone looks over her shoulder at you as you size her up.  There... that's what you wanted to see.  Tilting the girl forward with a hand on her shoulder, you lower yourself to get a better look at her backside.

The rounded blue cheeks stick out as you slide your hand up her back and press gently to lean her over further.  You rub your other hand over them, giving a squeeze and, eventually, a smack.  She lets out a cute yelp at the blow and shakes her backside at you, as if to tempt you further.  It works; [if (!(isTaur()))]you fish your [cockFit 48] out of your garments and rub it[else]you rub your [cockFit 48][/if] between the smooth blue curves, prompting a giggle from her as you smear a dribble of pre-cum into the crack of her ass.  Putting her hands down, she tries to angle her rear up to bring you in line with her pussy; you give her a harder smack and force her back down, much to her confusion.  The blue profile appears over her shoulder again, this time with a worried expression.  Squeezing her ass once with open palms, you lean down and plant a kiss on it. A nervous titter issues from the blue girl as you pull open her cheeks.

You find... nothing.  There's no asshole, none at all.  Just a pair of smooth blue curves with nothing between them!  It's like a children's cartoon back here!  "*What the hell...?*" you blurt.

Alarmed by the noise and the sudden stillness, she shivers under you, even more at a loss for words than usual.  "*Hey!*" you bark, your half-deflated cock already drooping indolently toward the water.  She turns and looks at you out of the corner of her eye, her face a rictus of suspense.

"*Where's the hole?*" you demand, pointing at your own [butt] for an example.

She lights up as she understands your meaning, then lapses back into confusion when she remembers you're asking about hers, not your own.  Finally, she raises her shoulders a bit as if to shrug and shakes her head.

"*Dammit, you have to have one!*" you retort.  "*Where does... where does your food come back out once you're done with it?*"

At this, she looks thoughtful for a few seconds, then points at her mouth.

"*No... where does it come *out*?  You know, *after* you've eaten!*"

She blushes blue, then points at her mouth again and spits into the water by way of explanation.  Your jaw slackens as you take in her meaning.

Well, you've located her anus... what do you do now?

<<<SCENE>>>
---
id: "anemone_scene.anemone_butt_plugginz__False"
npc: "anemone_scene"
image: null
gates: []
effects: []
choices: [{"label": "FUCK IT", "goto": "anemone_scene.anemone_quote_unquote_anal"}, {"label": "Hotdog", "goto": "anemone_scene.hotdog_the_anemone__dick", "if": "(!(isTaur()))"}, {"label": "Fuck Off", "goto": "anemone_scene.fucking_assholeless_anemoneeeez"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:626"
todo: 1
---
Imagining your climax already, you look over the anemone.  Your gaze lingers on her breasts; she sticks them out enticingly, trying to catch your interest[if ((monster.lust >= todo("monster.maxOverLust()")))] as she plays with herself[/if].  Nice, but not what you're looking for...  [if (!(isTaur()))]Opening your [armor] a bit, you stroke [if (hasCock())][oneCock][else]your [vag][/if] as y[else]Y[/if]ou circle around behind her.  The anemone looks over her shoulder at you as you size her up.  There... that's what you wanted to see.  Tilting the girl forward with a hand on her shoulder, you lower yourself to get a better look at her backside.

The rounded blue cheeks stick out as you slide your hand up her back and press gently to lean her over further.  You rub your other hand over them, giving a squeeze and, eventually, a smack.  She lets out a cute yelp at the blow and shakes her backside at you, as if to tempt you further.  It works; [if (!(isTaur()))]you finger your pussy[else]you imagine the tightness of her hole[/if] until your [clit] starts to fill with blood and peeks from its hood, prompting a giggle from her.  Putting her hands down, she tries to angle her rear up to bring you in line with her pussy; you give her a harder smack and force her back down, much to her confusion.  The blue profile appears over her shoulder again, this time with a worried expression.  Squeezing her ass once with open palms, you lean down and plant a kiss on it. A nervous titter issues from the blue girl as you pull open her cheeks.

You find... nothing.  There's no asshole, none at all.  Just a pair of smooth blue curves with nothing between them!  It's like a children's cartoon back here!  "*What the hell...?*" you blurt.

Alarmed by the noise and the sudden stillness, she shivers under you, even more at a loss for words than usual.  "*Hey!*" you bark, your half-deflated clit already drooping indolently toward the water.  She turns and looks at you out of the corner of her eye, her face a rictus of suspense.

"*Where's the hole?*" you demand, pointing at your own [butt] for an example.

She lights up as she understands your meaning, then lapses back into confusion when she remembers you're asking about hers, not your own.  Finally, she raises her shoulders a bit as if to shrug and shakes her head.

"*Dammit, you have to have one!*" you retort.  "*Where does... where does your food come back out once you're done with it?*"

At this, she looks thoughtful for a few seconds, then points at her mouth.

"*No... where does it come *out*?  You know, *after* you've eaten!*"

She blushes blue, then points at her mouth again and spits into the water by way of explanation.  Your jaw slackens as you take in her meaning.

Well, you've located her anus... what do you do now?

<<<SCENE>>>
---
id: "anemone_scene.lose_to_anemone__fit_f"
npc: "anemone_scene"
image: "anemone-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:377"
todo: 0
---
Shivering, you slump before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and pulls them free of you, taking the opportunity to run a hand up your [$ desc('cock', cockThatFits(36))].  [if ((cumQ() < 50))]A droplet[else][if ((cumQ() < 250))]A squirt[else]A steady flow[/if][/if] of pre-cum follows up the inside in the wake of her stroke.  She touches her finger to the tip of your sensitive urethra and draws it away, stretching a string of your fluid through the air.  Putting the finger in her mouth, she savors the taste of you; the string manages to transfer to her bottom lip before she breaks it with a flick of her tongue.

She pushes you back on your haunches and leans over your groin.  Her hair-tentacles slither forward over her shoulders and drop[if (!(isTaur()))] into your lap,[else] downwards, onto your hams,[/if] delivering lances of venom into your lower body.  The tingle warms your groin and more pre-cum leaks out of [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')].  Her eyes lock onto a glistening dollop and she drops down quickly, enfolding the head of your [$ desc('cock', cockThatFits(36))] in her cool mouth.  Her tongue dances around the crown of your cock, relieving it of the sticky pre.  Looking [if ((player.tallness > 48))]up[else]down[/if] at you, you can see a smile in the lines around her eyes even though her mouth is locked around your cock.  [if ((cockTotal() > 1))][if ((cockTotal() == 2))]Your other dick rubs[else]The rest of your [cocks] rub[/if] against her cheek, smearing slick wetness on her blue face.[/if]

Her hands come up from the water and push two sheaves of her long, dangling hair into your [cocks].  Wrapping these bundles of tentacles around your [$ desc('cock', cockThatFits(36))], she clasps them in place with one hand and begins sliding them up and down your length.  Your cock begins feeling hotter and hotter from the injections and the friction of her hair, secreting more pre-cum into her obliging mouth.[if (hasVagina())]  Her other hand slips[if ((vaginalCapacity() < 15))] a few fingers[else][if ((vaginalCapacity() < 30))] partway[else] all the way[/if][/if] into your [vag], sending a tingle through your lower lips and exposing your clitoris.[if ((player.clitLength > 5))]  Having achieved this, she pulls her hand out and wraps another bundle of tentacles around your [clit], then begins jerking it off in time to her efforts on your cock.  Your eyes roll back in your head and your mouth gapes involuntarily at the rough stimulation of your swollen chick-stick.[/if][/if]

The heat rubbing on your cock[if (hasVagina())] and clit[/if] quickly gets to you, and the first orgasm begins to work its way up your [cocks].  Your [$ desc('cock', cockThatFits(36))] lets fly into the anemone girl's mouth[if ((cumQ() > 500))], bowing out her cheeks[/if][if ((cumQ() > 2000))] and squirting out her nose in thick ribbons[/if][if ((cockTotal() > 1))] as [if ((cockTotal() == 2))]your cocks shoot[else]the rest of your [cocks] shoot[/if] all over her face and hair, [if ((cumQ() < 500))]drawing a pattern like a musical score on her blue skin[else][if ((cumQ() < 2000))]painting her skin white as she flinches and shuts her eyes tightly[else]whitewashing her entire upper body and running off until a fan of milky color spreads through the water around you[/if][/if][/if].  The anemone swallows greedily as she pumps each stroke into her mouth[if ((cumQ() >= 500))], her taut blue belly distending as it fills[/if].

After a grateful moment of rest as the anemone swallows your issue, her hands begin pumping once again.  Oh, god!  Your cock quickly returns to erectness under the renewed siege of aphrodisiac[if ((cockTotal() > 1))][if ((cockTotal() == 2))] and your other [$ desc('cock', 1)] follows suit[else] and your other pricks follow suit[/if][/if].  The blue girl continues to stroke your privates with her tentacle hair, flicking your urethra with her tongue, until you've come twice more.  Nor does she display any intention of stopping there, but mercifully you black out and collapse into the water.  Half-frowning, the anemone shrugs and pushes your insensible form up onto the sandy shore.[do fx sexReward("saliva", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.lose_to_anemone__nofit_f"
npc: "anemone_scene"
image: "anemone-male-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:456"
todo: 0
---
Shivering, you slump before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and begins to pull them free of you, but your [cocks] flops out and bops her in the nose!  As you fumble the rest of the fastenings and finish removing your gear, the blue girl watches mesmerized at the bobbing flesh in front of her, slick pre-cum leaking from the tip[if ((cumQ() > 500))] in a steady stream[/if].

Almost reverently, she caresses the shaft of your [cock biggest], stroking lightly up its enormous length.  She pulls it down to her eye level, inspecting the head from several angles.  Tentatively, she opens her mouth and pulls your cock into it, trying to fit your expansive dickflesh into a hole that even to your lust-crazed mind looks much too small.  Despite her best efforts, she can't get more than the crown past her lips, though the reflexive motions of her tongue poking around and inside the opening make you shiver and push out more pre-cum.  The anemone eventually pops your [cock biggest] out of her mouth and frowns in frustration.  After a few seconds, she seems to reach a decision.  Moving your shaft out of the way, she walks around behind you.  She places one hand on your [if (!(isTaur()))]waist[else]flank[/if][if (!(isTaur()))] and pushes your shoulders down with the other[/if].  As she draws you backwards, you're forced to put your own [if (!(isTaur()))]hands [else]forelegs knee-[/if]down in front of you to keep from falling face-first.  [if (!(isTaur()))]The head of your [cock biggest] dips into the lukewarm [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water, sending a tingle down the shaft.  Behind you, the anemone has taken her blue, tentacled penis into her hand and is stroking it and fondling the tip, forcing her own pre-cum out and smearing it along her length.  Satisfied with its slipperiness, she edges forward until her cock is resting on your [butt].  Drawing her hips back, she lines it up with your [asshole], then thrusts forward while pulling back on your waist.  The wriggly feelers slip past your butthole and light up your insides with her potent venom.[do fx buttChange(monster_cockArea(0), true)]

Taking a moment to transfer her now-free hand to your other hip, the anemone girl then begins to pump her stiff pecker into your [asshole], pausing after every few strokes to gyrate her hips a bit, massaging your prostate with her feelers and smearing venom into it.  The stimulation brings you to your limit in minutes; your dick twitches spastically[if (hasBalls())] and your [sack] tightens up[/if].  This doesn't escape your blue lover's notice, and she quickly stops pumping.  Left at the edge of orgasm, you panic and look over your shoulder at her.  Judging by her grinning demeanour, she seems to be up to something diabolical.  You stare at her confusedly until you feel a new heat at the base of your [cocks]. Glancing down, you see that her tentacle-hair has wrapped around [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] and is squeezing tightly!  Pleased with the arrangement, the anemone begins pumping and rubbing your prostate again, spreading new warmth through your [asshole].  Your delayed climax finally arrives, but the *de facto* cockring[if ((cockTotal() > 1))]s[/if] prevent[if ((cockTotal() == 1))]s[/if] any semen from escaping!  The sensations swell and fade as your orgasm passes fruitlessly, your blue partner fucking away as merrily as ever.

For nearly an hour the anemone continues her performance, even going so far as to caress your swollen [cocks] with her unoccupied tentacles.  Several more orgasms arrive and desert you without bringing any relief from the pressure on your [if (hasBalls())][balls] and [/if][cocks].  Eventually you get to the point where you can't take it anymore, and when you feel the next orgasm drawing close you straighten up and begin [if (!(isTaur()))]clawing at your tormentor's tentacles, trying to pry them from [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] by main force.[else]bucking and stamping the ground, wanting to shake the tentacles loose but unable to reach them with your hands.[/if]  Looking a bit irritated that you want to bring her fun to an end, the anemone nevertheless relents and releases her visegrip on your [cocks].  As the joy of seeing the way to your release cleared overtakes you, the anemone avails herself of your distraction to grab your arms and pull you toward her while pushing your [legs] out from under you.  The two of you fall backward into the shallow water as [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] begins unloading its immense backup of semen in a high arc.  The [if ((cumQ() < 500))]strings[else][if ((cumQ() < 2000))]streams[else]gouts[/if][/if] of jism [if (((player.tallness < 48) && !(isTaur())))]fly over your head, and turning behind you, you see the anemone trying to catch them with an open mouth and her tongue out.[else][if (((player.tallness < 84) && !(isTaur())))]catch the air and rain down on both your faces, splashing quietly where they hit water.[else] land right on your[if ((biggestTitSize() >= 1))] breasts and[/if] face.  You hear the anemone giggling as you flinch from the white shower.[/if][/if]  After several minutes of climax with you shooting more jism than you thought possible and the anemone banging out an accompaniment on your [asshole], you finally begin to wind down.  The anemone, clearly turned on by the impressive amount of ejaculate, unloads her own blue cock into your asshole.  Her semen, lower in temperature than yours, forms a little pocket of cool inside your [butt].  She idly swishes her tentacles in the[if ((cumQ() >= 500))] semen-colored[/if] water around her as you push out your last load and slip into a doze.

Pushing your inert form off of her dick, she slips out from under you and sits up beside.  [if (((player.tallness < 48) && !(isTaur())))]She looks you over, then bends down and drinks up as much of the semen floating in the water as she can find nearby.[else]She leans over you and begins licking the semen off your body, not stopping until you're clean (if slightly sticky).[/if]  Having fed, she grins mischievously and grabs your [cock biggest], then tows your floating body to the shoreline with it.  She rolls you onto the sand and then swims for deep water, vanishing.[do fx orgasm()][do stat lib += -(1)][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.lose_to_anemone__vag_f"
npc: "anemone_scene"
image: "anemone-female-fuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:530"
todo: 1
---
Shivering, you fall to your knees before the anemone and begin trying to remove your [armor].  She claps and peals happily, splashing over to you.  Pushing your trembling hands out of the way, she unfastens your garments and pulls them free of you, but her bright expression dims a bit when she sees only your [vag].[if ((biggestLactation() > 1))]  For a moment it brightens again when she notices the dribble of milk leaking from your [nipple]s. With one finger she collects a bit and tastes it, only to grimace and stick her tongue out.[/if]  *"No food..."* she muses, disappointment playing smally over her face.  You look up at her, frowning sympathetically.  She thinks for a minute, staring at your crotch, and then assumes a rakish smile[if ((player.tallness < 48))], pulling you upright[/if].

Sitting down in the shallow water with her face toward yours, she takes your hand and pulls you forward until you're over her lap.  Her long tentacles settle into neat, straight rows and drape down her back and over one eye, giving her a sly, debonair look.  She rolls her gaze down your torso, and her free hand follows in short order as she caresses your[if ((biggestTitSize() > 1))] [breasts] and[/if] [nipple]s and drifts down past your navel.  It makes a stop at your vulva, tickling your most sensitive area and causing your [clit] to swell with proof of your pleasure.  The hand begins its return trip, delivering one upward stroke to your now-engorged button and shooting a spark up your spine.  It comes to rest on your hip, and the anemone presses you downward, slowly but insistently, until your [vag] comes to rest above her hard, blue shaft.  Two of her longer tentacles reach up from the water and touch themselves to your lower lips, pulling them apart and delivering jolts of aphrodisiac that make your [vag] clench and release convulsively.  Her hand resumes downward pressure, guiding your twitching pussy toward her erect blue shaft; its small tentacles bend upward in the manner of a flower turning to face the sun.  In a breathless moment the head and then the shaft push past the boundary of your open lips, the first intrusion sending home its own venom and tipping you over the teetering precipice of your control.  [do fx cuntChange(monster_cockArea(0), true)]*"O-oh!"* the anemone exclaims as the intensifying contractions in your orgasming vagina cause the walls to lap at her penis.

The anemone releases your hand and transfers hers to your other hip just as the last of your willpower evaporates; you begin bucking your hips up and down her twitching blue shaft, painting the walls of your pussy with her venom like a mad virtuoso.  As the spasms in your [vag] ebb and flow with each new orgasm, the anemone's cool affectation changes to a mask of faltering determination, matching her attempt to hold out as long as possible while your demented pussy does its best to wring her dry.  From the looks on your faces it's unclear now who was intending to ravish whom!  Eventually the poor girl can take no more of it and her pulsing dick, swollen almost an inch more than when it went in with frenzied tentacles whipping this way and that, twitches and unleashes the first jet of her semen.  Her ejaculate is actually colder than your venom-teased cunt by a significant amount, creating a sharply-felt contrast as she shoots several more strings against the walls of your [vag] and the mouth of your womb.  The dichotomy couples with the satisfaction of finally getting what your pussy wanted to trigger the biggest orgasm yet and the gobsmacked anemone's jaw practically falls off her face as your [vag] squeezes faster than ever on her sensitive dick right after her own climax.

After several minutes of this final orgasm you fall backwards into the shallow water with a splash and pass out with a look of bliss, floating on a surface made choppy by your hectic ride.  The poor anemone takes a while longer to collect herself, then slowly pulls her limp dick out of your [vag] and tugs you up the beach past the tideline so you won't roll facedown in the water while you're unconscious.  She bends down and kisses you, tracing your [nipple]; too spent to hold up her hair, it drapes over your prone form as she leans and releases a last shot of her drug to ensure that your dreams will be of her.[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_ANEMONE", "INCUBATION_ANEMONE", 101)][/if][do fx sexReward("cum", "Vaginal")][do stat lib += 1][do stat lust += 10][do goto @camp]

<<<SCENE>>>
---
id: "anemone_scene.hotdog_the_anemone__dick"
npc: "anemone_scene"
image: "anemone-doggy"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/AnemoneScene.as:769"
todo: 0
---
Well... it's the spirit of the thing that counts, right?  That blue butt still does look pretty tempting.  You force the anemone forward again and squeeze them together; she giggles and tries once more to push her vagina toward you, but you push it down again and jam your [if ("dick")][cockFit 48][else][clit][/if] between her small, round cheeks, seizing one in each hand and forcing them to sleeve as much of your length as possible.  The girl looks back at you, her face a picture of confusion, but you do not even care.  Her cool ass feels otherworldly as you thrust through it, poking your tip out of the crack and then pulling back again; [if ("dick")]pre-cum[else]your juice[/if] drools onto her at one end of your motion, filling your little canyon of fun with a river of hot lubrication that you smear liberally throughout.

"*Hey,*" you call, "*you could be helping.  Use your tentacles or something.*"

The anemone, [if ("dick")]excited by the feel and sight of your pre-cum[else]looking almost bored[/if], obliges and snakes several toward you; they stop just inside the range of your furthest stroke, flitting tantalizingly as if begging you to push into them.  Wary at first, you do so and they gently caress [if ("dick")]your [cockHead [$ cockThatFits(48)]1][else]the nerve-packed end of your [clit][/if], responding almost autonomously to wrap around it.  The grip is not enough to keep you from pulling back out, though, and they relinquish your shaft, leaving the tip covered in a warm lattice of venom that soaks through you.  A shudder wracks you, and you eagerly push in again, sliding first into her cheeks, then down the slick passageway made by your lube, and finally into the body-heating embrace of her tentacles.  As your [if ("dick")]now-throbbing prick[else]swollen, red clit[/if] wicks more of her venom into you, your hips begin to disobey your will, thrusting faster with each dose and pushing the anemone's face into the [if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]bed; elbows crooked and fingers splayed, she still can't raise her head against the vigor of your onslaught.

Before you can rub the very skin off your [if ("dick")]cock[else]clit[/if], you come.  Your body shakes and you nearly fall atop your lover; [if ("dick")]your swollen, painfully hard prick fountains with cum, coating the anemone's back and hair in white.  The venom in your system draws out your orgasm to incredible lengths, and [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] ejaculates over and over until you feel lightheaded and woozy.[if ((cumQ() >= 500))]  When you've finished, not a single place on the anemone's backside is still blue; the giddy girl is shoving your semen into her mouth with her tentacles and hands, swallowing almost as much [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if]water as jizz.[else]your pussy clamps down, trying and failing to find something to squeeze and [if ((wetness() < 4))]drooling its lube down your thighs.[else]squirting cum behind you to rain onto your partner's calves and the surface of the [/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 1))]lake[/if][if ((flag.ANEMONE_OR_SEA_ANEMONE == 2))]ocean[/if].  The anemone sighs impatiently as you twitch atop her, waiting for you to finish.[/if]

You slip from between the blue girl's asscheeks, tucking your still-sensitive length away with a flinch, and leave her behind.  The anemone [if ("dick")]dares not move from her knees, balancing your freshly-shot load on her back as she tries to push it toward her face with her tentacles.[else]looks indolently at you as you go.[/if][do fx sexReward("no")][do stat sens += -(0.5)][do fx addCurse("lib", 0.5, 2)][do goto @camp]

<<<SCENE>>>
---
id: "kaiju.kaiju_meeting"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "kaiju.meet_dat_kaiju_yo", "if": "((flag.KAIJU_MEETINGS == 0))"}, {"label": "No", "goto": "kaiju.no_meeting_kaijus", "if": "((flag.KAIJU_MEETINGS == 0))"}, {"label": "No", "goto": "kaiju.dont_get_futa_turtles_off_today", "if": "((!((flag.KAIJU_MEETINGS == 0))) && (((flag.FACTORY_SHUTDOWN == 2) && !(fn(\"kaiju.kaijuCock\")))))"}, {"label": "Yes", "goto": "kaiju.help_new_futa_kaiju_get_off", "if": "((!((flag.KAIJU_MEETINGS == 0))) && (((flag.FACTORY_SHUTDOWN == 2) && !(fn(\"kaiju.kaijuCock\")))))"}, {"label": "Mock", "goto": "kaiju.mock_dat_turtle_girl", "if": "((!((flag.KAIJU_MEETINGS == 0))) && (((flag.FACTORY_SHUTDOWN == 2) && !(fn(\"kaiju.kaijuCock\")))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:28"
todo: 0
---
[if ((flag.KAIJU_MEETINGS == 0))]Your explorations take you to a small island you haven't seen before.  It appears to be a large, smooth rock hill jutting out of the water.  Do you explore it?[else][if (((flag.FACTORY_SHUTDOWN == 2) && !(fn("kaiju.kaijuCock"))))][do flag KAIJU_COCK = 1]**New scene is unlocked in 'Recall' menu!**

While rowing across the lake, you come across a familiar green face emerging from the tainted waters.  It's Venus, the gigantic turtle girl from before.  Spotting you with lust filled eyes she waves you over and begins speaking, "*You wouldn't believe what happened to me!  It was the oddest thing, I was bathing at the spot where the fluid corruption first enters the lake when suddenly I heard a loud noise and then WHOOSH!  An incredible torrent of the tainted stuff poured into the lake.  I've never witnessed anything like it!*"  You nod your head in understanding, explaining to the green girl about your recent activities at the demons’ factory.

"*Wow, you did that?  I'm impressed,*" she says, appraising you with her eyes, the usual lust in them replaced by a different kind of curiosity, even if only for a moment before once more going back to the haze of desire.  "*Well, since you're the one responsible, maybe you would like to help me with something?*" she asks as she slowly begins to rise from the lake, her flowing locks of red hair clinging wetly to her head and the back of her neck, with a few red curls coming down to cling around her large bountiful tits, her perky pink nipples stiff and hard from the cold water.  She continues to rise, drops of moisture sliding down the smooth green skin of her torso as her body ascends from the lake until she's up only to her waist, then up further so that her well trimmed pubic hair is on display, the red carpet clearly matching the curtains.  Then finally her sex emerges from the lake, dripping with water and sexual fluids, and you can clearly see that where once she had only the normal, albeit giant sized, sex of the female gender she now also has a lewd, throbbing dick above her vaginal opening, placed exactly where her pink clitoris once rested.  "*What do you think?  Isn't it great?  I can't believe it just grew there.  It must have been all that excess corruption that was released.  And it's been making me so horny I can hardly walk straight!  Hey, want to help me give my brand-new cock a test drive?*" she eagerly asks you, her new member starting to bounce a little as she shivers with desire.

You never expected your actions in the factory to have such a perverse effect.  Do you help get her off?[else][if ((flag.KAIJU_BAD_END_COUNTER >= 5))][do goto kaiju.kaiju_bad_end_toy_boosh][else][do goto kaiju.repeat_kaiju_encounter][/if][/if][/if]

<<<SCENE>>>
---
id: "kaiju.no_meeting_kaijus"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:48"
todo: 0
---
You continue rowing on, away from the hilly island.

<<<SCENE>>>
---
id: "kaiju.meet_dat_kaiju_yo"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Compliment", "goto": "kaiju.compliment_kaiju"}, {"label": "Flirt", "goto": "kaiju.flirt_with_kaiju", "if": "((gender() > 0))"}, {"label": "Insult", "goto": "kaiju.insult_the_kaiju_first_meeting"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:54"
todo: 0
---
[do flag KAIJU_MEETINGS = 1][if ((flag.FACTORY_SHUTDOWN == 2))][do flag KAIJU_COCK = 1][/if]You step up onto the hill and slowly make your way to the top.  The rock seems to be unnaturally symmetrical, more like a large upside down oval.  Walking around, there seems to be little of interest to explore here.  You decide to head back for the boat when suddenly the island shifts, and you are nearly knocked off your feet.  You look around, wondering if it was an earthquake or an attack, when suddenly the island begins shaking violently.  You run for the boat, practically falling in as you almost lose your footing.  The island seems to be rising out of the water rapidly, until towering above you is a massive terrapin girl!  What you had mistaken for an island was really a large turtle shell!

She takes in a tremendous gulp of air before stretching, arching her back as far her shell will let her while her green hands flutter near her monumental rack.  You take in the sight of the green giantess, from her wet yet curly red locks of hair, to her dark green, her almost black lips, her massive mammaries, which she’s currently fondling quite lewdly, to the hard turtle shell, the front of which covers her belly yet supports her exposed breasts like some kind of perverse hard corset.  She pinches a pert nipple, cooing in pleasure before finally opening her eyes and taking notice of you.

"*Oh my, a visitor?  Or just a sneaky voyeur?*" she asks, cupping her breasts and laughing.  "*What a little thing you are. Or maybe it's all this dreadful weight I've gained.  I was of a much smaller, petite stature before the demons began pumping all those yummy liquids into the lake.  I'm afraid I got a little gluttonous and gained a few pounds.  What do you think? Has little Venus gone overboard?*"

Whatever weight she gained, it seemed to all go up.  Despite the green skin and turtle shell, she appears completely humanoid, save for her giant size and proportions.  She looks to be kneeling in the lake, making her exact height hard to estimate.  Though her breasts are a bit larger than proportional, the rest of her matches what would be fit and trim for a person for her rather extreme stature.  Beyond size, it would seem the corrupt fluids poured into the lake have heightened her lust as well, judging by how she tugs and pulls on her shapely tits while staring ever intensely at you.  It appears she expects an answer.  What do you do?

<<<SCENE>>>
---
id: "kaiju.insult_the_kaiju_first_meeting"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "kaiju.yes_burn_dat_clit", "if": "((fn(\"kaiju.kaijuCock\")) && ((status.KnowsWhitefire && !((!(perk.BloodMage) && (player.mana < todo(\"combat.spellCostWhite(40)\")))))))"}, {"label": "No", "goto": "kaiju.corrupt_kaiju_insertion", "if": "((fn(\"kaiju.kaijuCock\")) && ((status.KnowsWhitefire && !((!(perk.BloodMage) && (player.mana < todo(\"combat.spellCostWhite(40)\")))))))"}, {"label": "Next", "goto": "kaiju.corrupt_kaiju_insertion", "if": "((fn(\"kaiju.kaijuCock\")) && !((status.KnowsWhitefire && !((!(perk.BloodMage) && (player.mana < todo(\"combat.spellCostWhite(40)\")))))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:75"
todo: 1
---
[if (fn("kaiju.kaijuCock"))]In perhaps not your brightest idea, you decide to make fun of the giant green girl in front of you, mocking her obvious insecurity over her figure.  The word 'fat' barely exits your mouth before her face goes red in anger and you realize your mistake.

"*You are too rude,*" she says in a huff.  "*But I know how to fix you!*" she begins to rise, standing to her full towering height.  Though much of her legs are still beneath the waves, her genitalia are in full display.  The lips of her feminine sex are moist, dripping with lake water and substantial moisture of their own.  They are surprisingly pink against the almost olive green of the rest of her.  But most shocking of all is that where a clit should be is instead a massive, gigantic green dong!

"*How about you put that mean mouth of yours to some good,*" she tells you as she roughly picks you up between two large fingers and brings you to her stiffening cock.[if ((status.KnowsWhitefire && !((!(perk.BloodMage) && (player.mana < todo("combat.spellCostWhite(40)"))))))]

Sensing her desires, you try to quickly think of how to avoid pleasing the giant's large cock.  It occurs to you that you could use the spell whitefire to attack her.  Do you cast it?[/if][else]Perhaps not the smartest thing to do towards such a giant, you decide to mock her obvious insecurities over her body image.  The word 'fat' barely has time to leave your lips when in a rage she puffs up her lips and blows, sending you and your boat racing through the lake out of sight.  Sometime later the boat crashes back on shore, your hair and nerves a little windswept from the fast ride.[do flag KAIJU_DISABLED = 1][/if]

<<<SCENE>>>
---
id: "kaiju.yes_burn_dat_clit"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:105"
todo: 1
---
[do fx fatigue(30, todo("USEFATG_MAGIC"))]You narrow your eyes, focusing your mind with deadly intent.  You snap your fingers, and the green girl's finger is enveloped in a flash of white flames!  She drops you back into the boat as she cries out and plunges her hand into the lake water.  "*Ow! That was so mean!*" she says before placing her singed finger into her mouth and sucking on it.  It doesn't take too long before her natural reflex to pain becomes clouded by her unnatural lust, and she begins sucking on her finger erotically, her other hand reaching for her cock and pussy.  She seems to have lost interest in you as she tries to bring herself to orgasm.  You take this opportunity to quietly sneak away.[do stat lust += 15][do flag KAIJU_DISABLED = 1]

<<<SCENE>>>
---
id: "kaiju.corrupt_kaiju_insertion"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:117"
todo: 0
---
She practically shoves your face into her dark green cock-head, your nose snug against the long slit.  It smells of the sexual corruption of the lake, of demonic jizz and tainted aphrodisiacs.  "*Well go on,*" she says, "*lick it!*"

There's no fighting against a woman of this size.  You stick out your tongue and lick along the slit at the tip of her dick.  It tastes of sex and strangely of sweet watermelon.  She begins rubbing your face around her cock tip, rubbing you up against every inch of the head of her sex.  As she grinds your face into her cock, she begins stroking her shaft with her other hand.  Before long her green rod is fully erect and throbbing, and a single giant bead of pre-cum bubbles up from the tip.  "*Drinky drinky,*" she mocks, placing your face well into the sticky liquid.  You try to hold your breath, but it seems your tormentor won't let up until you've made a show of drinking down her pre.  You begin gulping down the thick cream until your lungs nearly burst, and she takes you out for a breath.  You take in huge lungfuls of air before being shoved back into the sticky mess.  The process of drinking and then breathing repeats four more times before you've swallowed down that batch of pre.

"*Mmm, you're good at this,*" the green terrapin girl says, "*my own little cum guzzler.  I feel a sudden urge coming on.  Thirsty?*" she asks before shoving your head completely into the slit and letting you go, leaving you dangling off of her swollen member, head stuck within her wide cock head.  She begins pumping her shaft with both her hands, picking up the pace and going faster and faster until suddenly she erupts, and you go flying through the air, lodged within a truly tremendous glob of sperm.  You black out from the sudden vertigo.

You come to your senses almost an hour later, unsure of how you survived such an aerial trip.  Perhaps she snatched you out of the air?  You find yourself in your boat back on shore, hair matted down and sticky with cum.[do stat lust += 50][do stat cor += 1][do flag KAIJU_DISABLED = 1]

<<<SCENE>>>
---
id: "kaiju.compliment_kaiju"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Let Her", "goto": "kaiju.hug_boobs"}, {"label": "Stop It", "goto": "kaiju.stop_it_please"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:135"
todo: 0
---
You decide to compliment her figure, stating it is proportional and very pleasing.

"*Aw, that's so sweet of you to say!*" she says as a smile forms on her face.  "*You're just so small and sweet I want to pick you up and give you a great big hug,*" she continues as she reaches down to pick you up.

<<<SCENE>>>
---
id: "kaiju.stop_it_please"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:148"
todo: 0
---
You cry out and wave the inquisitive hand away.  You tell her that you mean no offense, but at such a size and strength disparity you are afraid of what a grip from such a woman could do accidentally.  She seems a bit saddened at that, but makes no further attempt to grab you.

<<<SCENE>>>
---
id: "kaiju.hug_boobs"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:156"
todo: 1
---
[if (0)]You decide it would be fun to play with her titanic titties for a while.

"*Oh, so you like my boobies, huh?*" she says as a smile forms on her face.  "*I always wanted tits as big as mountains, so now that I got them why not have fun with them?  Let’s ‘hug’!*" she continues as she reaches down to pick you up.

[/if]You make no moves as the hand firmly but gently picks you up and brings you upwards towards her ample bosom.  She holds you tightly to a breast, nearly smothering you in tit flesh.  Her perky nipple seems massive up close as it practically bounces off your head as she begins grinding you up and down her gargantuan breast[if (hasCock())], [eachCock] stiffening in your [armor] from the stimulation as your whole body is used in what seems more and more like a massive boob job[/if].[if (hasVagina())]  Your [vagina] moistens from your body's growing arousal.[/if]

"*Oh my, it seems someone is enjoying my special hug,*" the giant beauty says noticing your rising arousal.  The lusty giant removes the lower half of your [armor] revealing your [if (hasCock())][cocks][/if][if ((gender() == 3))] and [/if][if (hasVagina())][vagina][/if][if ((gender() == 0))]bare groin[/if].  "*Let's have some fun!*"

<<<SCENE>>>
---
id: "kaiju.flirt_with_kaiju"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:212"
todo: 1
---
You decide to try and flirt up the giantess.  You tell her that her figure is perfect and statuesque, and that her curves are quite magnificent to behold.  It seems to work if her spreading look of pleasure is any indication.

"*Well now, aren't you just too sweet?  You know I don't get too many admirers these days.  Everyone seems so... intimidated by me.  They leave me all alone and frustrated,*" the curvy tortoise says as she slowly emerges fully from the water.

[if (fn("kaiju.kaijuCock"))]You are surprised to see she has an enormous cock right where a clitoris would be.  It is already stiff and throbbing with arousal as corrupted lake water drips off it.  [/if]Her moist pussy is large and pink while a steady stream of feminine slime leaks from it, soaking her green thighs.  "*It's so nice when a cute [if (gender() != 2)]stud[else]gal[/if] takes an interest, don't you think?*" she continues, gently picking you up in her tremendous hand.  Though you imagine it would be difficult for such large fingers to nimbly handle the clasps and straps of normal size clothing, she soon has you naked.  "*Now, it may have been a while, but I know what flirting is for.  And you're just too cute to play 'hard to get,' with...*"

She begins to push you towards her gargantuan slit as she spreads her legs.  "*Now don't worry about protection, no normal sperm can hope to break through the above average walls of my eggs.  So you just relax and enjoy the fuck,*" she tells you before plopping you head first past the lips and into the slick, warm walls of her mammoth cunt.  You are given a moment to examine your surroundings.  At first there's a small rising fear of claustrophobia, but it quickly passes, and you begin inhaling her scent, and the warm fluids of her sex seep into your [$ todo("player.skinFurScales()")].  Obviously her corrupt twat juices double as an aphrodisiac.  Beginning to feel lusty, you notice her vaginal muscles tightening around you, gently squeezing and releasing you as if you were receiving a full body massage.  It's actually rather pleasant in here, albeit strange.[do stat lust += 33]

She still has your [leg] held gently between two fingers, and she begins to steadily push you deeper and deeper inside her wet honeypot, coating you liberally in more of the lust inducing wetness.  "*Oh that's it baby, slow and steady wins the race,*" she moans, her voice sounding muffled from where you are.  Her vaginal walls continue their rhythmic massage of your body, relaxing your own muscles as the tension of your adventures seem to evaporate.[if ((biggestTitSize() >= 1))]  Your [fullChest] slide across the slick yet firm vaginal flesh of her surprisingly dexterous cunt, your [nipples] stiffening from the constant teasing massage.[/if][if (hasCock())]  [EachCock] [if ((cockTotal() > 1))]are[else]is[/if] throbbing from the sexual stimulants of her aphrodisiac moisture and the pressing walls of her cunt flesh, pre forming at your tip[if ((cockTotal() > 1))]s[/if].[/if]

Just when you begin to think you can see her womb her hand drags you back down her slippery passage, before pushing you back up again.  Her fingers push you up and down, in and out of her trembling pussy, her wet and skillful muscles helping to speed you along as she steadily picks up her pace.  The closer she seems to get to climax, the more her pussy walls tremble and push, the more her juices gather, and the faster she sends you on your dizzying roller coaster ride through her female sex.[if ((player.sens > 50))]

The sensations of the giant's masterful cunt sends you into orgasm.[if (hasCock())]  [EachCock] spasms as you release your load onto her pussy walls, making them just a bit more slick with your contribution.[/if][if (hasVagina())]  Your own pussy releases its own feminine juices, soaking your thighs even further in wetness.[/if][do fx sexReward("Default", "Default", true, false)][/if]

Her vaginal muscles clamp down on you tightly as she finally orgasms, the intense pressure and moistness sending you flying downwards, and you slide out of her slick twat, slipping past her pink pussy lips and crashing into her waiting hand.[if (fn("kaiju.kaijuCock"))]

"*Oh my, that was GOOD!  But we're not done just yet dear,*" the luscious green hermaphrodite proclaims as she gently places you on top of her large shaft.  "*As much pent-up lust as I have to work through, it'll take more than one orgasm to finish the job.  So... mind giving me a hand or two?*" she asks, indicating she wishes for you to give her a hand job.  It might be best not to argue with a lustful giant.  Still slick from her vaginal juice, and horny as hell, you begin stroking her giant cock with your body, kneading with your hands and rubbing with your legs.[if ((gender() > 0))]

You grind your privates against her member, determined to get yourself off as well.[if ((biggestTitSize() >= 1))]  You press your [chest] against her cock flesh as well, giving her penis as much a boob job as such a behemoth prick can be given.[/if][if ((lactationQ() >= 200))]  Milk spurts and flows from your [nipples], making your breast slick and shiny and helping you slide more easily along the throbbing meat-pole.[/if][/if]

"*By Marae you're good at this!*" the moaning giantess says as her cock begins to bounce in anticipation.  It nearly bucks you off your precarious perch!  "*I'm...I'm going to cum!*" she shouts as you redouble your efforts.  In another moment she makes good her statement, as a titanic load squirts out.[if ((gender() > 0))]  Undeterred, you continue grinding upon the spurting pole until you reach your own smaller, far less impressive orgasm, releasing your own [if (hasVagina())]feminine juices[/if][if ((gender() == 3))] and [/if][if (hasCock())]thick cum[/if].  You look out upon the lake to see much of it has taken on a remarkably more milky white color.  Even for a giant that was a prodigious amount of cum she unleashed![do fx sexReward("Default", "Default", true, false)][/if][/if]

The giant's knees seem to give way beneath her, and she falls on her shapely yet massive ass.  "*Wow,*" she says as she puts you back in the boat with your clothes.  Her green cheeks have surprisingly turned red from her exertions.  "*That's much better than when I'm with myself.  Visit me again sometime, kay?*" she asks.

You wave goodbye to the giant green girl as you begin to row away.[do stat cor += 1]

<<<SCENE>>>
---
id: "kaiju.repeat_kaiju_encounter"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Give Cock", "goto": "kaiju.incubi_drafts_dat_kaiju", "if": "((((todo(\"player.itemCount(consumables.INCUBID)\") + todo(\"player.itemCount(consumables.P_DRAFT)\")) >= 10) && !(fn(\"kaiju.kaijuCock\"))))"}, {"label": "Peek", "goto": "kaiju.peek_at_some_phat_ass_kaiju_butt"}, {"label": "Hug Boobs", "goto": "kaiju.hug_boobs"}, {"label": "Fuck", "goto": "kaiju.fuck_this_giant_you_dumb_cunt"}, {"label": "UrethraFuck", "goto": "kaiju.urethra_fuck_dat_giant_cock", "if": "(fn(\"kaiju.kaijuCock\"))"}, {"label": "Talk", "goto": "kaiju.talk_to_kaiju"}, {"label": "Leave", "goto": "kaiju.leave_repeat_kaiju"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:285"
todo: 2
---
As you row through the lake,, you encounter the familiar sight of a giant shell large enough to be considered an island. As you row near it, the terrapin giantess, Venus, emerges from the corrupted waters.  One giant green hand plays with her titanic jugs as the other remains in the water, playing with her unseen sex.  It takes several moments before she notices you.  "*Oh my, it's you again, my favorite voyeur!  Did you come back for a little peek, or do you want to have some real fun?*"[if ((((todo("player.itemCount(consumables.INCUBID)") + todo("player.itemCount(consumables.P_DRAFT)")) >= 10) && !(fn("kaiju.kaijuCock"))))]

It occurs to you that you have enough Incubi Drafts on you to even affect someone of the turtle girl’s great size.  Maybe you could give her a cock?[/if]

<<<SCENE>>>
---
id: "kaiju.fuck_this_giant_you_dumb_cunt"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:305"
todo: 1
---
You decide it’d be fun to fuck the giantess, even if at her size you’re really more of a living dildo than a rutting stud.  She seems pretty happy with the thought if her spreading look of pleasure is any indication.

"*Well now, aren't you just the bravest little champion?  You know I don't get too many offers these days.  Everyone else seems so... intimidated by me.  They leave me all alone and frustrated,*" the curvy tortoise says as she slowly emerges fully from the water.

[if (fn("kaiju.kaijuCock"))]You are surprised to see she has an enormous cock right where a clitoris would be.  It is already stiff and throbbing with arousal as corrupted lake water drips off it.  [/if]Her moist pussy is large and pink while a steady stream of feminine slime leaks from it, soaking her green thighs.  "*But you aren’t intimidated by all this, are you?*" she continues, gently picking you up in her tremendous hand.  Though you imagine it would be difficult for such large fingers to nimbly handle the clasps and straps of normal size clothing, she soon has you naked.  "*Now let’s fuck!*"

She begins to push you towards her gargantuan slit as she spreads her legs.  "*Now don't worry about protection, no normal sperm can hope to break through the above average walls of my eggs.  So you just relax and enjoy the fuck,*" she tells you before plopping you head first past the lips and into the slick, warm walls of her mammoth cunt.  You are given a moment to examine your surroundings.  At first there's a small rising fear of claustrophobia, but it quickly passes, and as you begin inhaling her scent, the warm fluids of her sex seeps into your [$ todo("player.skinFurScales()")].  Obviously her corrupt twat juices double as an aphrodisiac.  Beginning to feel lusty, you notice her vaginal muscles tightening around you, gently squeezing and releasing you as if you were receiving a full body massage.  It's actually rather pleasant in here, albeit strange.[do stat lust += 33]

She still has your [leg] held gently between two fingers, and she begins to steadily push you deeper and deeper inside her wet honeypot, coating you liberally in more of the lust inducing wetness.  "*Oh that's it baby, slow and steady wins the race,*" she moans, her voice sounding muffled from where you are.  Her vaginal walls continue their rhythmic massage of your body, relaxing your own muscles as the tension of your adventures seem to evaporate.[if ((biggestTitSize() >= 1))]

Your [chest] slide across the slick yet firm vaginal flesh of her surprisingly dexterous cunt, your [nipples] stiffening from the constant teasing massage.[/if][if (hasCock())]

Your hard cock[if ((cockTotal() > 1))]s are[else] is[/if] throbbing from the sexual stimulants of her aphrodisiac moisture and the pressing walls of her cunt flesh, pre forming at your tip[if ((cockTotal() > 1))]s[/if].[/if]

Just when you begin to think you can see her womb her hand drags you back down her slippery passage, before pushing you back up again.  Her fingers push you up and down, in and out of her trembling pussy, her wet and skillful muscles helping to speed you along as she steadily picks up her pace.  The closer she seems to get to climax, the more her pussy walls tremble and push, the more her juices gather, and the faster she sends you on your dizzying roller coaster ride through her female sex.[if (((player.sens >= 50) && (player.lib < 50)))]

The sensations of the giant's masterful cunt sends you into orgasm.[if (hasCock())]  [EachCock] spasms as you release your load onto her pussy walls, making them just a bit more slick with your contribution.[/if][if (hasVagina())]  Your own pussy releases its own feminine juices, soaking your thighs even further in wetness.[/if][do fx sexReward("Default", "Default", true, false)][else]

Her vaginal muscles clamp down on you tightly as she finally orgasms, the intense pressure and moistness sending you flying downwards, and you slide out of her slick twat, slipping past her pink pussy lips and crashing into her waiting hand.[if (fn("kaiju.kaijuCock"))]

"*Oh my, that was GOOD!  But we're not done just yet dear,*" the luscious green hermaphrodite proclaims as she gently places you on top of her large shaft.  "*As much pent-up lust as I have to work through, it'll take more than one orgasm to finish the job.  So... mind giving me a hand or two?*" she asks, indicating she wishes for you to give her a hand job.  It might be best not to argue with a lustful giant.  Still slick from her vaginal juice and horny as hell, you begin stroking her giant cock with your body, kneading with your hands and rubbing with your legs.

[if ((gender() > 0))]You grind your privates against her member, determined to get yourself off as well.  [/if][if ((biggestTitSize() >= 1))]You press your [fullChest] against her cock flesh as well, giving her penis as much a boob job as such a behemoth prick can be given.[/if][if ((lactationQ() >= 200))]  Milk spurts and flows from your [nipples], making your breast slick and shiny and helping you slide more easily along the throbbing meat-pole.[/if]

"*By Marae you're good at this!*" the moaning giantess says as her cock begins to bounce in anticipation.  It nearly bucks you off your precarious perch!  "*I'm...I'm going to cum!*" she shouts as you redouble your efforts.  In another moment she makes good her statement, as a titanic load squirts out.[if ((gender() > 0))]  Undeterred, you continue grinding upon the spurting pole until you reach your own smaller, far less impressive orgasm, releasing your own [if (hasVagina())]feminine juices[/if][if ((gender() == 3))] and [/if][if (hasCock())]thick cum[/if].[do fx sexReward("Default", "Default", true, false)][/if]  You look out upon the lake to see much of it has taken on a remarkably more milky white color. Even for a giant that was a prodigious amount of cum she unleashed![/if][/if]

The giant's knees seem to give way beneath her, and she falls on her shapely yet massive ass.  "*Wow,*" she says as she puts you back in the boat with your clothes.  Her green cheeks have surprisingly turned red from her exertions.  "*That's much better than when I am with myself.  Visit me again sometime, kay?*" she asks.

You wave goodbye to the giant green girl as you begin to row away.[do flag KAIJU_BAD_END_COUNTER += 1][do stat cor += 1]

<<<SCENE>>>
---
id: "kaiju.urethra_fuck_dat_giant_cock"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:383"
todo: 0
---
You look at her with an inquisitive stare.  You’re interested in that big green cock of hers, but how can you use such a giant tool?

Venus takes a moment to think about it before her lust-filled eyes light up with an obviously delightful and perverse idea.  "*How about a little urethra play?  I’ve seen a minotaur stick a pinkie finger in his cock before, I think you’ll fit.*"

Wait, she wants you in her dick?  The hell kind of minotaur was she spying on?

Before you can comment or protest or even question the logic of her plan she has already stripped you of your [armor] and positioned you in front of her crotch, face to face with her cum-slit.  A giant-sized glob of pre has already formed at the head of her dick, her thick cock apparently a bit of a leaky faucet.  "*Geronimo!*" she yells as she pushes you face-first into her goo drizzling tip, your head sliding into her dick with surprising ease, though your shoulders seem to be a different manner.  She pushes and twists you about, gently adding pressure until you finally pop right in all the way to your waist.  It’s surprisingly slippery in her cock, lubed by sweat and precum, and you slide with some ease even further into her dick until you are in up to your ankles despite the tightness of her passage, keeping your arms pinned to your sides.  You wiggle your feet a bit outside her dick before the perverted giant uses them to pull you most of the way back out before shoving you in there once more.  From your vantage point you can almost see all the way into her balls, and to your horror you see a new giant glob of pre heading your way!  You try to shout or move about to get the green herm’s attention, but your voice is muffled, and your body is constrained by the tight cock flesh all around you.  You take a deep breath and hold it right before getting a face full of musky sweet precum, the scent in your nose reminding you of salty... watermelon?  You barely have time to register the scent before you are yanked out of her cock and can breathe again, her pre dripping off your face.

"*Sorry about that, it only just occurred to me that might pose a problem.  But I have an even better idea, and this way I can see your cute face!*" she says, blushing in delight at the view of your precum dripping face.

"*Gods above, [name], but you look like a whore!  By Marae, you’re turning me on!*"

She quickly has you positioned in front of her cock once more, this time feet first so she can keep your head free.  You can see your legs slowly slide down into her green cock, her cum-slit swallowing you up to your [hips].  You can feel the walls of her cock head push in all around you, squeezing your [butt][if (hasCock())] and your [cocks][/if].  "*Wow, you look absolutely gorgeous in my cock!*" the giantess says with glee, perverse desire in her eyes as she shoves you in further up to your [chest], her trembling, squeezing cock seeming to give you an almost relaxing massage.  You can barely believe it, but this unnatural giantess has as much control over her urethral walls as the most whorish succubus has over her cunt!  Only your arms and head are free of her cock as her unusual member starts squeezing and rippling all along your body.  It seems her dick wants to give you a happy ending.

Judging by the lustful cooing sounds, the jolly green girl is nearing her limit, her free hand snaking down to gently stroke her giant cock.  "*Going to cum I’m going to cum going to cum!*" she shouts as she reaches her own orgasm before you.  Suddenly her dick widens at the base as her cum shot heads your way!  With your body lodged tightly in the way, the corrupted turtle sperm has nowhere to go but in, your [asshole] suddenly filling up as your bowels are flooded with cum![if (hasCock())]  So much jizz fills your ass it can’t help but to press in on your prostate, making [eachCock] stiffen with a seriously growing urge.[/if][if (hasVagina())]  Your ass isn’t alone in the feeling of being flooded as your [vagina] and womb are packed with the hermaphrodite’s sperm.[/if]  You manage to reach your own orgasmic climax right before the pressure finally pops you out of her cock like a cork from a wine bottle.  You black out somewhere above the lake.

You wake up about an hour later, dressed and in your boat, already docked back at shore.  The green giant Venus must have caught you.[do flag KAIJU_BAD_END_COUNTER += 1][do fx sexReward("cum")][do stat cor += 1]

<<<SCENE>>>
---
id: "kaiju.leave_repeat_kaiju"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:418"
todo: 0
---
You politely decline any options and bid the green girl goodbye as you row away.

<<<SCENE>>>
---
id: "kaiju.talk_to_kaiju"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:426"
todo: 1
---
[do flag KAIJU_TALK_CYCLE += 1][do flag KAIJU_BAD_END_COUNTER -= 1]"*Oh?  You want to talk?*" she says, a bit taken by surprise, "*What about?*"[if ((flag.KAIJU_TALK_CYCLE == 1))]

You ask her to talk about herself and who she is.

"*Well, I'm not really sure what to say.  I was born the youngest of my family shortly after the demons first took over.  Mother was once a shaman of our tribe, a beauteous woman famed for her dances that could call down the rain or predict small pieces of the future.  I never knew my father, but mother claimed he was a demon.  Though, whether he really was, or she was just insulting him for not sticking around and raising his child, I do not know.  My elder half sisters all took the path of becoming priestesses, and my big brother became a warrior.  Eventually he went off to fight the demons, and I never saw him again,*" she says, a note of sadness creeping into her voice.

"*I grew up happily in the swamp.  I'd play with the other girls my age and my sisters, and occasionally we would even go to the lake and play with the shark girls, though even then they were well into the corruption, and they always teased us.  Once or twice, an imp would try to rape me, having come down from the mountain or forest, but I just curled up into my shell like I was taught and couldn't be touched.  I took some fighting lessons from my brother after that, before he left.  I may be large and in charge now, but even when I was small I had a mean left hook!*" Venus seems happy recounting this bit of her life story, a pleasant smile curling her lips for a moment as her eyes seem to glaze over warmly, but it doesn't last long.

"*Not much seemed to happen after that. Slowly, my family and friends began to drift apart as the lands became more and more corrupt, and I was left mostly alone.  Shortly thereafter, the corruption reached the lake, and I slowly became addicted to whatever it is the demons began spewing into the water from pipes and hoses, and I began to grow... and grow... and grow.  Now, what few who are around seem terrified of me. Even the demons steer clear of someone my size.*"

She seems to grow silent and draws inward as she finishes her story.  She thanks you for listening before sending you on your way.[else][if ((flag.KAIJU_TALK_CYCLE == 2))]

You decide to ask her a very delicate question that has been bothering you for a while.  How did she become such a giant?

"*I thought you would ask eventually,*" the big green gal says, tapping a finger on her bottom lip for a few seconds as she considers what she'll say.  "*Well, it all began well after the demons took over the land.  I've always tended to go back and forth between the lake and swamp ever since I can remember.  One day I was bathing in the lake all alone when it suddenly... changed.  I couldn't put my finger on it at the time, but the more I bathed the dirtier I felt. I soon left, deciding that I should stay away for a while... but I had such intense dreams that night, unlike any I ever had before.  I kept thinking of naked bodies rubbing up and down against my own body, of large cocks of every shape and description teasing my pussy or my plump rear, sliding between my cunt lips or my buttocks.  After that I just couldn't seem to help myself, I had to go back to the lake and take another dip, and another, and another.  As the waters became more corrupt, and my dreams more intense I had to find the source of my pleasures.  So I began to explore every inch of the lake, until I finally came to a spot where the lake meets the mountains.*"

Her body seems to quiver in delight as she continues on.  "*I'm not sure why they want to taint the waters or what it is they use, but I found the spot where the corruption enters the lake and is the strongest.  I go there daily to absorb the warmth and delicious taint of those chemicals.  It increased my lust, and over time my size.*"[if ((flag.FACTORY_SHUTDOWN == 1))]  But the flow of yummy fluids seems to have been stopped.[else][if (fn("kaiju.kaijuCock"))]  But the pouring of liquids has been stopped for some reason, but not before there was one final, huge burst of tainted fluids. It was so strong and changed me even further, making me grow this,</i>" she says as she rises further out of the lake's waters, revealing a large green cock.[/if][/if]

You thank the giantess for her explanation as you row away.[else][if ((flag.KAIJU_TALK_CYCLE == 3))]

You decide to ask if there are any other turtle people.

"*Oh yes, lots,*" she says, "*though we’re all scattered about and hard to find these days.  Actually, there are two groups of us.  The freshwater turtles are a bit more reptilian, bald with no ears, and they have no nipples, though they still have boobs.  I admit I spend a lot of time swimming in the lake, but I’m a land turtle. Hair, ears, pert nipples to tug and play with...*" she says, demonstrating just that as she pulls on one massive pink nub.  "*The water turtles teased us all the time, saying we look more like goblins with shells than turtles, but I think they’re just jealous.*"

"*Turtle society is nice and simple.  The high priestess and her daughter priestesses are in charge of village life, the men are warriors or farmers, and we generally live unmolested.  Once we go in our shells no one can mess with us, at least until the demons came with their lust magic.  Can’t hide in a shell when you’re orgasming.*"

She sighs, the conversation seeming to be at an end.[do flag KAIJU_TALK_CYCLE = 0][/if][/if][/if][do fx trainStat("int", 1, todo("player.trainStatCap('int', 50)"))]

<<<SCENE>>>
---
id: "kaiju.peek_at_some_phat_ass_kaiju_butt"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "kaiju.yes_kaiju_gimme_peep_shows_moar", "if": "(fn(\"kaiju.kaijuCock\"))"}, {"label": "No", "goto": "kaiju.no_kaiju_peep_shows", "if": "(fn(\"kaiju.kaijuCock\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:469"
todo: 0
---
[do flag KAIJU_BAD_END_COUNTER += 1]"*Oh you are a naughty one,*" the green titan of a woman says as a seductive smile plays across her face.  "*So you want to watch me bring myself to lewd orgasm after filthy lewd orgasm?  You're just in luck, I love nothing more than to have someone watch,*" she explains, seemingly quite the exhibitionist. She lifts your boat up with one hand and takes you to a nearby grassy island.  After setting the boat down on shore she then leads you to a large hill, so you'll have a perfect view as she lies down on her back, her massive shell almost flattening a whole field of small blue flowers.  "*Now enjoy the show,*" she says with a light laugh before her hands reach for her most intimate places, her left snaking down to her slavering cunt while her right begins pinching a pert milky nipple.

She begins to probe at her loose fuck hole, her middle finger sliding past her pussy lips with ease[if (!(fn("kaiju.kaijuCock")))] while her thumb begins to rub her clit[else] while her thumb begins rubbing up and down her slowly stiffening cock[/if].  Her other hand is busy holding her giant nipple between forefinger and thumb as she tugs with surprising fierceness at her tit.  She begins moaning and slowly panting as sweat begins to form on her body.  She quickly slips another finger into her gaping twat, and then another.  Her right hand flits about from boob to boob, pinching her nipples or kneading a tit as she fondles her gargantuan jugs.  She seems to be giving it her all as her speed increases along with her shameless depravity.  Soon she has four fingers stretching out her cunt, and then her thumb and knuckles follow suit as she begins to fist herself.  "*Oh yes, oh by Marae yes!*" she squeals, moaning in delirious bliss as her feminine fluids soak her massive hand.  "*Please, look at me,*" she says, turning her attention to you. You have no intention of looking away as her hand slips in and out of her soaking stretched cunt.[if (!(fn("kaiju.kaijuCock")))]

Her other hand moves away from her breasts, moving down to stimulate her clitoris[else]

Her other hand darts away from her breasts to her now throbbing cock, slowly stroking it and squeezing it tightly[/if].  She pumps her clenched fist furiously as deep into herself as she can reach, going faster and faster as she quickly reaches orgasm, her pussy juices squirting out around her fist, soaking her forearm in the feminine fluid.  She slowly pulls her hand out with an audible 'Plop' and brings both hands back to her breasts, massaging her giant sized fuck pillows until two thick steady streams of milk begin flowing out her nipples and down her breasts.[do stat lust += (10 + (player.lib / 3))][if (fn("kaiju.kaijuCock"))]

Though she appears to be ending the show, you know you can encourage her to go even further.  Do you egg her on?[else][do goto kaiju.no_kaiju_peep_shows][/if]

<<<SCENE>>>
---
id: "kaiju.yes_kaiju_gimme_peep_shows_moar"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:500"
todo: 0
---
[do flag KAIJU_BAD_END_COUNTER += 1]You make your appreciation of her exhibition known, indicating that you would like her to continue on.  Smiling at your suggestion, and more than willing to give an encore performance, she brings her hands down to her trembling cock, slowly tracing a finger up the length of her shaft before grabbing onto it with one hand while the other begins to rub the tip of the head with her palm.  Her hand, still slick with her own cunt juice, slides easily across her cock.  She begins to moan again, even more lewdly than last time.  Her hips begin to buck as she practically begins to fuck her hand.  Beads of precum begin to bubble up from her cock head, and she quickly wipes it on the palm of her free hand before bringing it towards her face to lick the mess off her palm, her body trembling from the sheer delight of drinking her own pre.  "*Oh that's good!*" she pants, bringing her hand back down to begin stroking her throbbing dick with both hands.  "*Please, please watch me cum!*" the giantess begs of you as she goes into high gear, giving her cock everything she's got left.  It isn't much longer before she erupts like a geyser, spraying hermy turtle girl cum high into the air, only for it to rain back down on the green girl.  Her hands begin to slide across her torso, gently massaging the sperm into her skin.[do stat lib += 1][do stat lust += 33]

<<<SCENE>>>
---
id: "kaiju.no_kaiju_peep_shows"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:511"
todo: 0
---
"*My goodness, it's so much better with a captivated audience!*" she says, breathing heavily.  You thank her for the show as she places you back into your boat and giving it a push.  You row away, considering perhaps coming back for another show.[do stat lib += 1]

<<<SCENE>>>
---
id: "kaiju.kaiju_grows_wangus"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "No", "goto": "kaiju.dont_get_futa_turtles_off_today"}, {"label": "Yes", "goto": "kaiju.help_new_futa_kaiju_get_off"}, {"label": "Mock", "goto": "kaiju.mock_dat_turtle_girl"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:523"
todo: 0
---
[do flag KAIJU_COCK = 1]**New scene is unlocked in 'Recall' menu!**

While rowing across the lake, you come across a familiar green face emerging from the tainted waters.  It's Venus, the gigantic turtle girl from before.  Spotting you with lust filled eyes she waves you over and begins speaking, "*You wouldn't believe what happened to me!  It was the oddest thing, I was bathing at the spot where the fluid corruption first enters the lake when suddenly I heard a loud noise and then WHOOSH!  An incredible torrent of the tainted stuff poured into the lake.  I've never witnessed anything like it!*"  You nod your head in understanding, explaining to the green girl about your recent activities at the demons’ factory.

"*Wow, you did that?  I'm impressed,*" she says, appraising you with her eyes, the usual lust in them replaced by a different kind of curiosity, even if only for a moment before once more going back to the haze of desire.  "*Well, since you're the one responsible, maybe you would like to help me with something?*" she asks as she slowly begins to rise from the lake, her flowing locks of red hair clinging wetly to her head and the back of her neck, with a few red curls coming down to cling around her large bountiful tits, her perky pink nipples stiff and hard from the cold water.  She continues to rise, drops of moisture sliding down the smooth green skin of her torso as her body ascends from the lake until she's up only to her waist, then up further so that her well trimmed pubic hair is on display, the red carpet clearly matching the curtains.  Then finally her sex emerges from the lake, dripping with water and sexual fluids, and you can clearly see that where once she had only the normal, albeit giant sized, sex of the female gender she now also has a lewd, throbbing dick above her vaginal opening, placed exactly where her pink clitoris once rested.  "*What do you think?  Isn't it great?  I can't believe it just grew there.  It must have been all that excess corruption that was released.  And it's been making me so horny I can hardly walk straight!  Hey, want to help me give my brand-new cock a test drive?*" she eagerly asks you, her new member starting to bounce a little as she shivers with desire.

You never expected your actions in the factory to have such a perverse effect.  Do you help get her off?

<<<SCENE>>>
---
id: "kaiju.dont_get_futa_turtles_off_today"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: "@ext:recallWakeUp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:541"
todo: 0
---
You shake your head no, politely responding that you do not want to get her off right now.  "*Oh, okay. I understand,*" the giantess states, looking somewhat crestfallen.  You row away, leaving her and her new addition to themselves for the time being.

<<<SCENE>>>
---
id: "kaiju.mock_dat_turtle_girl"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:549"
todo: 0
---
You laugh at the giant, asking her what kind of girl has a cock.  A rage overtakes her, her blue eyes suddenly glowing bright red as she grips you firmly in one massive hand, keeping your arms pinned to your sides so tightly you can't move.  "*How dare you!*" she tells you as two demonic horns creep up out of her red locks.  The factory's corruption has obviously given her more than a large male member.  "*All you had to do was say no, you didn't have to be so rude about it! Maybe this will teach you a few manners,*" she says, opening her hand to allow her new green cock to fall onto you before closing her hand again, firmly gripping you and her erect member.  All you can see is the green of her twitching cock flesh.  "*I want to see if this thing is fully functional, so hang on tight!*"

She begins to move her hand back and forth, slowly sliding you against the bottom of her green shaft.  Though the mammoth penis resting on you is heavy and you are squeezed tightly against it, you are seemingly in no danger of being crushed as she strokes her massive herm meat-pole from top to bottom.  You can actually smell the salty pre forming at her tip.  [if ((hasBalls() && (player.ballSize >= 6)))]Your [balls] rest on the hermaphrodite's hand, bouncing loudly with each thunderous stroke from the speed and force she is employing to get herself off.  [/if][if (hasCock())]You can feel your [armor] getting tighter as [eachCock] begins to stiffen under your clothing from all the constant pressure of the cock squeezing down on your member.  [/if][if (hasVagina())]You begin to feel a wetness between your legs as your cunt begins leaking as your arousal spikes from the intense rubbing the herm's penis is giving your whole body.  [/if][if ((gender() == 0))]Your cheeks blush in arousal from all this heavy rubbing.  [/if][if ((player.cor < 33))]You can't believe that you're being aroused by this.  Aren't you supposed to be a champion?[else][if ((player.cor < 66))]Wow, this is arousing you.  You wonder if you really are a champion.[else]You just want to get off now.[/if][/if]

"*See?  You make such a good little cock toy,*" the giantess coos as she begins to stroke faster and faster.  "*You’re making my dick feel so good!*"

Craning your neck you can see more pre bubbling forth from her cock tip, a strong smell of sex issuing forth.  Does her precum contain pheromones?  The thought is quickly shaken out of your head as you’re forced faster and tighter along her cock's massive length.  The warmth radiating out from her member forces the stiffness out of your muscles momentarily until they stiffen again, this time from the throes of orgasm[if (hasCock())] as you cum in your [armor][/if].  You can feel the spasming of the giant's cock as you feel the pressure from her shaft increase as a load of cum rushes through it, erupting out of her tip like a volcano with globs of white lava.  "*Well, that's a hell of a load,*" she says, seeming quite proud of herself.  She sets you back down in your boat and roughly shoves it out further into the lake.  "*Learn some manners you meanie!*" she calls out.[do fx sexReward("cum", "Default")][do stat cor += 1][do flag KAIJU_DISABLED = 1]

<<<SCENE>>>
---
id: "kaiju.help_new_futa_kaiju_get_off"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:583"
todo: 0
---
[do flag KAIJU_BAD_END_COUNTER += 1]You smile up at the green hermaphrodite, saying that you would love to help her test out her new fleshy member.  Venus claps her hands and squeals in glee, obviously happy at your decision and the anticipation of getting off with her maleness for the first time.  You follow her to a nearby island in the lake before putting your boat to shore and finding a nice, large patch of land for her to sit comfortably in, before finally stripping off your [armor].  She plops down on her round firm ass, spreads her legs, and picks you up gently in one hand.  "*Thanks for this,*" she says quietly before delicately placing you on top of her already throbbing dick, right at the base.  The dick is actually quite small when compared to the rest of the girl, and you imagine that proportionally it would only be around seven inches on a normal-sized person.  Still, it is far larger than any other dick you imagine this world has seen, the dark veins running up along it as wide as your forearms.

Ending your inspection and deciding to get down to work, you get down on your knees and begin rubbing your hands in gentle circles right at her cock's base.  Despite her enormous size Venus seems to be quite sensitive, and it isn't long before she begins cooing in pleasure.  You start rubbing the green cock more roughly, kneading the dick flesh with your hands as you slowly start to move up the herm's shaft.  "*Oh... I didn't know this would feel so good,*" the giant moans, tugging on a tit with one hand as another snakes past you towards her wet gash, a finger probing into the depths of her cunt and leaving you to continue your work on her erect cock.  You massage the throbbing member with your hands, stroking and kneading it to the rhythm of the green girl’s moaning and cooing.  As you crawl further up her cock you get off your knees and lie on the twitching beast, freeing up your legs to better stroke her with your entire body.[if (hasCock())]  [EachCock] quickly hardens now as it is rubbed up against the giant's massive shaft.[/if][if (hasVagina())]  The warm heat that radiates off of the titanic member seems to seep into your nether region, making your [vagina] leak out moisture onto the massive prick.[/if]  She squirms under your touch, falling on her back and wriggling almost uncontrollably.  You're quite surprised at the power you hold over such a behemoth.

You finally reach the dark green head of her massive meat stick, treating it to your tender ministrations.  Pre-cum bubbles up from the tip, smelling potently of sex and arousal.  You're sure it contains pheromones and aphrodisiacs.[if (((player.cor < 50) && (player.lib < 75)))]  You knead the cock head with your hands, massaging it quickly and roughly as you grind up against it, rock back and forth on the giant member.  Some of the pre dribbles down, and you begin to use it as sticky massage oil, working it into the cock flesh.  The cooing and lustful moaning coming from the giantess increases in intensity with your every movement.[else]  You climb further up the head to the tip before leaning in to take a gulp of the creamy liquid.  It tastes salty yet sweet, and surprisingly very much like watermelon.  You take another sip, lapping it up on your tongue and swishing it in your mouth before sending it down your throat.  Relaxing warmth spreads through you, sending your arousal shooting up like an arrow.  You begin to massage and drink, settling into a steady yet intense back and forth motion, the moaning from the giantess increasing in volume with almost every move.[/if][if ((lactationQ() >= 200))]  Milk begins to dribble from your [nipples], making the cock head slick and allowing you to wriggle your body against it more smoothly.[/if]  "*Oh by Marae!  I'm cumming!*" she shouts before a thick load shoots out like a tidal wave, narrowly missing your face.  The massive white globs rise high beyond the tree tops before falling back to the earth as goopy rain.  She continues to cum undaunted, and you begin rubbing yourself vigorously against her cock head until you reach your own smaller orgasm.

Eventually the torrent of white cream subsides, leaving you both soaked in hermy cock milk.  "*Wow... just wow,*" Venus says, seemingly pleased with her green dick.  "*And to think I've been missing out on this!*"

You clean yourself up, get dressed, and wave goodbye before leaving the giantess, who's still blissed out from her intense orgasm.[do fx sexReward("cum", "Default")][do stat cor += 1]

<<<SCENE>>>
---
id: "kaiju.incubi_drafts_dat_kaiju"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "kaiju.yes_turn_kaiju_futa"}, {"label": "No", "goto": "kaiju.repeat_kaiju_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:616"
todo: 0
---
You ask the big green slut if she’d be open to growing a new toy between her legs to play with.

Her eyes go wide in surprise at the suggestion, a deep red blush spreading across her cheeks. "*I admit, I have thought about it. Something long and hard to stroke, but I really don’t know,*" she says, obviously excited yet embarrassed by the idea. "*Would you really be okay with it?*"

<<<SCENE>>>
---
id: "kaiju.yes_turn_kaiju_futa"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: "kaiju.urethra_fuck_dat_giant_cock"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:627"
todo: 1
---
[do flag KAIJU_COCK = 1][do flag KAIJU_BAD_END_COUNTER += 1]You wouldn’t have offered if you didn’t want to see a giant green futa-cock dangling between her legs.  Your declaration seems to have deepened her blush to almost beet red, but the lustful look in her eyes betrays her desire.

Since her hands are too large to fiddle with the small containers she has you stand on her bottom lip while she lies down, you pouring draft after draft into her open mouth.  By the time the tenth draft has been emptied the green girl can barely keep still, writhing in sexual pleasure and excitement.  She picks you up into one hand as she sits up spread legged, her other hand clasped to her pink nether regions, her palm rubbing furiously at her clit.  "*Oh my goddess it feels too good!  I’m going to cum, I got to cum,*" she cries out as her hand is pushed out away from her crotch by her expanding clitoris, the pink nub taking on a green color and a much more phallic shape.  As her clit-cock expands and changes she grabs it with her hand, getting in two good strokes before the change is complete, and she ejaculates for the first time with her new green turtle herm cock!

"*Oh gods above, is that what it’s like for men? I got to get me more of that!*" she exclaims, looking at you expectantly.  "*Well, giving me a cock was your idea, so you won’t mind helping me use it, right?*"

You look at her with a raised eyebrow.  Use how?

"*Oh don’t look so concerned, I know it can’t fit in you.  Well, not without some major corrupt magic on my part and a crazy willingness on your part, but we could always discuss that later.  But how about a little urethra play?  I’ve seen a minotaur stick a pinkie finger in his cock before, I think you’ll fit.*"

<<<SCENE>>>
---
id: "kaiju.kaiju_bad_end_toy_boosh"
npc: "kaiju"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "kaiju.fly_away_from_bad_end", "if": "(todo(\"player.canFly()\"))"}, {"label": "No", "goto": "kaiju.bad_end_part_two", "if": "(todo(\"player.canFly()\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:649"
todo: 1
---
As you are rowing through the lake you once more stumble upon the jolly green giantess Venus, who seems to be in the throes of pleasure as she masturbates furiously in some shallow waters, rubbing her large [if (!(fn("kaiju.kaijuCock")))]clitoris[else]cock[/if] with the palm of her hand as her pussy gushes corrupt cunt juice in waves.  Her other hand is tugging and pinching one of her nipples for all it is worth, milk spurting out of the giant pink nub as she moans to a degree to make a whore blush.  You can feel your own cheeks redden as you view the erotic display.  You have been pleasuring the giant girl a lot lately, maybe you spiked her already high libido to the breaking point?  Her panting gets heavier as she seems to near climax, a litany of dirty sex talk flowing from her lewd mouth as she rocks in pleasure, much of it incomprehensible, but you could swear you heard her moan out your name.  Whatever she's imagining, she hasn't seemed to notice you yet as she finally reaches a loud and wet climax.

You're unsure whether you should speak up or sneak away when one of her eyes opens lazily, and she spots you sitting there red faced.  "*Oh, has my sneaky voyeur come to play?*" she asks with a sultry moan, using both hands to mash her mammoth mammaries together and lean towards you, posing provocatively.  "*I was hoping you'd show up cutie,*" she says when a sudden errant spurt of milk flies from one of her much abused tits to douse you and practically flood your boat with the delicious white liquid.  "*Oh my,*" she continues, raising a hand to stifle the laughter as she giggles at your suddenly milky white form.  She reaches to pick your boat up out of the water, her eyes glazing over in lust.  You get the bad feeling that she'll be far more insatiable today than she's been in the past, and for this hyper-sexed lusty giant that's saying something![if (todo("player.canFly()"))]

It is not too late to fly to safety if you so choose.  Do you make a go of it?[else][do goto kaiju.bad_end_part_two][/if]

<<<SCENE>>>
---
id: "kaiju.fly_away_from_bad_end"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:670"
todo: 0
---
Flapping your wings at max speed you beat a hasty retreat!

<<<SCENE>>>
---
id: "kaiju.bad_end_part_two"
npc: "kaiju"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/Kaiju.as:678"
todo: 3
---
The horny giantess makes short work of your [armor] and soon the green gal has you mashed against her puckered lips, doing her best to give a passionate kiss despite the size barrier.  Pulling you up towards eye level, her voice growls with lust as she says, "*By Marae you get me so hot and bothered.  We've just been fucking so much lately I can't get you out of my mind!  You naughty, wonderful, glorious, perverted [if (gender() != 2)]boy[else]girl[/if]!  I just don't think I can stand it without you any longer!*"  Without further comment she places you at the tip of one of her great big green milk machines, shoving your face into a pink colossal nipple.  "*Drink up now.*"  It's apparent she wants to feed you her corrupted milk, and there doesn't appear to be much of a choice in the matter now.  Her nipple is larger than even some of the more massive cocks you've seen in this land, yet you manage to get your mouth around the very tip of it and begin to suck mercilessly at the milky teat as you bring your hands up to stroke and pinch at the base of the overly sensitive large nub.  "*Oh goddess!*" the giant slut moans above you.[if ((player.tongue.type == todo("Tongue.SNAKE")))]  Your snaky forked tongue begins lashing about, flicking at the nipple tip in your mouth while rubbing at the underside of it, urging the tender spot to give up a drop of the heavenly white liquid.[else][if ((player.tongue.type == todo("Tongue.HUMAN")))]

You suck at the prodigious nipple, teasing more and more of it into yourself until you're massaging much of its length with your throat.  The pink flesh stiffens from the green slut's pleasure as you service the slowly leaking teat, licking at the base while your hands massage the puffy areola.  The giantess squirms in delight as you work on the dribbling milk nozzle before she brings her other hand up to tease the nipple you aren't connected to.  "*Oh, don't stop babe,*" she tells you as you force out one large gushing 'drop' of milk from her mammoth mammary after another.  After you have your milky fill, you slowly draw the teat out from your throat until it plops out of your mouth with a popping sound.

Deciding to tease the lusty girl further, you continue to flick your tongue over the gushing nip, letting the refreshing taste roll right off your tongue. You begin to pump at the nipple with both your hands, watching as the milk geyser continually shoots past your head to mix with the lake water below, making the area a cloudy white around the giant girl's knees.  You pump and lick in a rhythm, determined to empty her tit for all it’s worth.  The moaning turtle girl can barely stand as she sways from your administrations.  "*So good!*" she pants out, starting to use her thumb to rub your back in encouragement.  It takes a while, but eventually her titanic tit finally empties out.[else]  The long tongue in your mouth slowly crawls around the nipple tip clenched between your lips, wrapping around the milky nip and squeezing to urge a dollop of milk out.

The pink tip refuses to give up a drop, however, as your tongue begins to stroke up and down what small length of nipple flesh you have managed to gather up in your mouth.  Un-sated, the tongue pulls at the tender nipple flesh, forcing more into your oral sex hole as your head is pushed up further onto the moaning girl's unwieldy pink nub.  With the aid of your determined tongue you manage to get a few more inches into you.  Before the nipple can slide down into your throat however, a wicked idea comes over you.  Unwrapping your cursed tongue from the lusty girl's nipple, you aim the tip of your oral muscle and jam it at the head of the milky member in your mouth, your tongue slowly working its way into the nipple, inch by inch, until all of it has bottomed out, the giantess giving a sudden scream of ecstasy.

With determined strength, you begin working more of the nipple into your mouth, finally bringing it to the entrance of your throat before sliding it down your gullet.  How often do you get to deep throat a nipple?  You begin humming, trying your best to get the nipple to vibrate in your mouth as your tongue undulates and wiggles in the green breast, the very tip of your tongue tasting the liquid gold of her milk.  Your hands at the base of her nipple begin kneading the milky teat firmly with spurred on fury, massaging the much abused areola until the green girl is panting in short lusty breaths.  "*My goodness!*" she moans, milk suddenly pushing at the tip of your tongue, trying to leak around it to get to your mouth.  "*Pull it out pull it out pull it out I gotta release!*" she screams, desperately needing to release the milk that's backed up, your [$ todo("tongueDescript()")] acting as some kind of nipple plug.  With a smile, or as much a smile as your mouth is capable of wrapped around a milk engorged nipple, you withdraw your tongue from her teat, a rather swift process as the pressure of her milk forces your corrupted tongue backwards.

Remembering you have the end of her teat deep within your throat, and not wanting to have your tongue shot down into your own belly, you begin to pull the nipple out as quickly as you can.  Luckily at the last few inches her milk manages to flow around your tongue, covering every taste bud in white calcium rich fluid, pouring out into your sorely taxed throat and coating it in white as the milk sloshes into your belly, gallons of the stuff filling you up till you look nine months pregnant with triplets.  You finally manage to disengage the nipple from your mouth, your tongue finally popping out as you are once again splashed head to toe in the creamy white of the green girl's milk.  Your tongue just hangs out of your mouth as your milk bath slowly dwindles down to a shower, then a drizzle, and a slight dribble before tapping off.[/if][/if]

"*Oh babe, you really know how to work a tit, don’t you?*" the lusty giant says before moving you towards her crotch.  "*It’s good you had all that milk to drink, I wouldn’t want you to get dehydrated during the next task at hand.*"  It seems her heightened lusts haven’t been dimmed just yet![if (fn("kaiju.kaijuCock"))]

You find yourself face to face with her giant green dick, which is already leaking a copious amount of pre in her arousal.  "*You know, growing up in the village I was expected to follow in my mother’s priestly footsteps, but I never really had the restraint for the work.  You know what they say about the high priestess’s daughter right?  But I did learn a bit about holy spell-work.  Well, with this corrupted body you’re going to see some decidedly unholy spell-work,*" she says before stroking her cock with her free hand, the giant dong inflating to its full size as she begins to mutter strange and incoherent words under her breath.  Suddenly her bubbling pre takes on a decidedly pink color as some kind of magic takes effect, the bright pink pre-jizz dimly glowing before your eyes.

"*Alright cupcake, drinky drinky,*" she says, pushing your head deep into the bubbly goo.  She leaves you there to drink or drown, so drink you do, until your belly is fit to burst and your lungs are aching.  Then she gives you a chance to catch your breath before rubbing you on her cock tip, bathing you in the pink cum until your skin is shiny with it all over.  You suddenly feel a tingling all over your skin and in your belly, then slowly the tingling spreads as if your body is absorbing it into every part of yourself.

"*Do you feel it working yet?  Can you guess what it did?  I’ll give you a hint,*" the giantess says, a mad look of lust in her eyes as she gazes at your nude, helpless form.  It appears the turtle girl you know is gone, completely taken over by her libido.  She turns you around, and you suddenly feel the giant head of her dick resting on your [butt].  Why is she rubbing your ass with her dick, she knows it won’t fit right?  It’s bigger and wider than your whole body!

And that’s when you feel the impossible.  Your asshole expands, gently giving ground to the leviathan at your backdoor as you feel your hips part and stretch away from each other.  Her magic pink cum has turned you into the most elastic fuck toy in the land!  Oh, this is just too wrong.[do fx buttChange(500, true, true, false)]

Suddenly her entire cockhead enters your ass, stretching you out obscenely.  You orgasm instantly.  You might handle anal better than this under normal conditions, but then there’s nothing normal about taking something this huge.[if (hasCock())]  Your prostate is pressed down like a button, and there’s just no letting up![/if][if (hasVagina())]  Even if your cunt is empty, there is no free space left there, your cunt walls forced together like glue.[/if]

Despite the impossible intruder stretching out every part of yourself into a cockhead shaped condom with waving arms and legs your skin doesn’t even feel tight yet.  Just how stretchy are you?  You begin to find out as the green girl’s hand goes down the full length of her cock, your bottom half going down every inch of the way as your middle stretches like a rubber band.  "*Oh gods [name]!  You feel incredible!  You’re so tight!*" Venus says, her lust fueled mind even forgetting about the spell she placed on you, all non-essential thoughts and memories pushed out by her fiery need to fuck.  "*Fuck, fuck, fuck, fuckfuckfuckfuckfuck!*" she continues, language becoming the next casualty as she pumps her dick faster and faster with her hand, using you as an all natural elastic onahole!  You’d be amazed at how painless the experience is if you could form coherent thoughts, but that big dick in you has driven out all rational thought, your mind more blissed and fucked out than even the sultry giant’s!

"*Cum!  Cumcumcumcum!  Cumcum!  Cum!*" shouts the giant herm, her words falling on your dim mind with a tugging familiarity.  You feel like you should be afraid for some reason... understanding suddenly crashes in on you as your body suddenly expands further, bloating out like some impossible cum balloon.  You can’t even see the ground for your cum stretched belly.  Sperm flows out of your mouth like a waterfall, her massive ejaculation finally finding a way out.

Some minutes pass before she finally takes you off her dick.  A veritable river of spunk flows out your back end as you shrink and snap back to your former size.  Well, almost your former size, you still look pregnant with minotaur triplets, and your asshole is stretched beyond repair.[/if]

Without further comment the lusty turtle girl shoves you up her cunt, her vaginal walls crashing in on you as her cunt juice soaks you all the way through. "*That’s right babe,*" comes her muffled voice, "*you hit all the right spots.*"

You’re drenched in the turtle girl’s love juices as she near instantly cums from pleasure, but you know it’s far from over as she keeps thrusting you up and down, in and out of her colossal cunt.  "*Oh gods! So good!*" she moans, her voice soft and muffled from your vantage point inside of her.  "*I need more!  I need more in me!*"  Well, considering you’re all the way in that’s going to be kind of hard, there’s nothing more to shove i... wait, what is that below you? Green foliage spreads out underneath you as she shoves a tree up her titanic twat!  Even for her impressive size you can tell this is almost too much for the giantess, as it stretches her cunt out.  But there’s something more, something almost hard to see in the dark, pink depths of her sex, but you manage to make out long, slithering tendrils sliding up from the tree towards you.  She’s fucking herself with a tentacle tree from a corrupted glade!  You’re not exactly in a position to walk away from the corrupted foliage as the tree’s long vine-cocks begin to climb up your legs with lustful intent.  Whether you want it or not, you’re about to get fucked inside this cunt.

The first planty-cock hits your ass like a switch, spanking your [butt] till your cheeks are blushing red before the tip snuggles up to your puckered sphincter.  It wriggles wildly, working itself up in ecstatic anticipation, or at least the plant-like version of anticipation, drippy vine-pre-seed lubing up your hole before pushing forth with all its might, meeting only a little resistance before the pressure and fluid mixture eases it into your [butt].[do fx buttChange(30, true, true, false)]  Inches slide in at a time as it spasms inside of you, attempting to hit every sensitive spot your ass may have as it slowly tries to stretch you out.

[if (hasCock())][EachCock] stiffens as the tree tendril pushes against your prostate, forcing a thick glob of pre up your shaft.  [/if][if (hasVagina())]As the first vine-cock works its way up your rectum a second has found its way up to your snatch!  The plant-like head rubs against your folds almost lovingly, tenderly, before the head starts to prod past your pink lips, butting up against your cunt as part of the shaft rears up to rub against your clit, sending shockwaves through your body, and the vine-cock chooses this moment to plunge into your [vagina].  Now you have two cocks ramming into your holes, pressing up against your walls as if to feel each other through you.  The plant dick in your pussy slides up and down through your folds, each thrust out going ever so slowly, only to ram back in at full speed, more inches sliding in every time until the head is bumping up against your cervix, leaky pre-seed slowly filling up your cunt to leak out between your thighs.  [/if]  The next sinuous cock threads itself between your legs, up your belly, past your chest to lightly poke at your lips.  You open your mouth to shout when the cock in your [asshole] hits a sensitive spot, and the cock at your mouth slides right in, dripping seed into your mouth, your tongue suddenly awash in a salty, yet pleasantly sweet flavor.[if ((biggestTitSize() >= 1))]  Another tendril snakes its way up your abdomen to nestle between your [chest], slicking your mounds with pre as it slides between your tits, giving itself a titty-fuck with your titties![/if]

More tentacles squirm up, wrapping around your limbs bondage fashion, while others rub and knead against you in a lewd massage, all while the giant’s pussy flesh wrings around you, soaking you and massaging you and the tentacles as the green girl screams like a whore in the throes of the best sex of her life.[if (hasCock())]  More tentacles arrive and begin to wrap around your [cocks], slowly jacking you off to the tempo set by the cocks in your ass and mouth, wracking you with further pleasure.[/if]  All this intense pleasure is too much for you, and you reach one of the hardest, messiest orgasms of your life, and by the way the green giant’s pussy clenches and soaks you even further in her fluids you know she has reached yet another climax as well, and yet she doesn’t stop thrusting that tree in and out of her abused turtle snatch, taking you for a further ride as you get pulled along with the corrupt foliage, attached by the tireless vines.

It is many hours before the pressure and pleasure becomes too much for even the slutty giant, but rather than end it she merely ratchets her sexual perversion down a peg, taking the tree out of her soaked cunt for now, but still diddling herself off to smaller orgasms with you.  You’re helpless as she uses you as a living dildo, pushing you as far into her dripping cunt as you will go, smacking you repeatedly into her G-spot and bringing herself to orgasm after orgasm.  Her massaging walls and inquisitive fingers bring you to orgasm almost as much.  Even in the haze of her lust, she still cares enough to get you off.  But that doesn’t seem to stop her from pumping you into her pussy for hours, only taking you out to feed you more of her milk to keep you going.  Finally, her arms grow tired, and even her impossible libido wanes. Hopefully you’ll be able to leave her and head back to camp soon... or so you thought.

Whether through magic or gods only know how, she seems to have formed a boulder into a smooth, wide, bulbous yet short (relatively speaking) vaginal plug, which she uses to plug up her hole with you still trapped inside.  It appears you’re to now call her vagina home, and live as a sex toy, only taken out to be fed milk and pleasure her in various ways.[do fx sexReward("vaginalFluids", "Default")][do stat lib += 5][do stat sens += 30][do stat cor += 4][do fx gameOver()]

<<<SCENE>>>
---
id: "marae_scene.encounter_marae"
npc: "marae_scene"
image: "marae-first-encounter"
gates: []
effects: []
choices: [{"label": "Boob", "goto": "marae_scene.grab_her_boob", "if": "(((((flag.FACTORY_SHUTDOWN <= 0)) && (((flag.MET_MARAE <= 0) && (flag.MARAE_QUEST_START <= 0)))) && !((player.cor > (66 + player.corruptionTolerance)))) && (((player.lib + player.cor) > 80)))"}, {"label": "Leave", "goto": "@camp", "if": "(((((flag.FACTORY_SHUTDOWN <= 0)) && (((flag.MET_MARAE <= 0) && (flag.MARAE_QUEST_START <= 0)))) && !((player.cor > (66 + player.corruptionTolerance)))) && (((player.lib + player.cor) > 80)))"}, {"label": "Boob", "goto": "marae_scene.grab_her_boob", "if": "((((((flag.FACTORY_SHUTDOWN <= 0)) && !(((flag.MET_MARAE <= 0) && (flag.MARAE_QUEST_START <= 0)))) && !((player.cor > (66 + player.corruptionTolerance)))) && !((flag.MARAE_QUEST_START >= 1))) && (((player.lib + player.cor) > 80)))"}, {"label": "Leave", "goto": "@camp", "if": "((((((flag.FACTORY_SHUTDOWN <= 0)) && !(((flag.MET_MARAE <= 0) && (flag.MARAE_QUEST_START <= 0)))) && !((player.cor > (66 + player.corruptionTolerance)))) && !((flag.MARAE_QUEST_START >= 1))) && (((player.lib + player.cor) > 80)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:85"
todo: 6
---
Like a hidden emerald jewel, a small island appears in the distance.  You wager that you're somewhere near the center of this lake.  How coincidental.   You row closer, eager to get out of the boat and stretch your [legs].  The rowboat grounds itself in the moist earth of the island, coming to a dead stop.   You climb out, noting that this island is little more than a raised mound of earth and grass, with a small tree perched atop its apex.  [if ((flag.FACTORY_SHUTDOWN <= 0))][if (((flag.MET_MARAE <= 0) && (flag.MARAE_QUEST_START <= 0)))][do flag MET_MARAE = 1][do flag MARAE_ISLAND = 1]You approach the tree and note that its bark is unusually smooth.  Every leaf of the tree is particularly vibrant, bright green with life and color.   You reach out to touch the bark and circle around it, noting a complete lack of knots or discoloration.  As you finish the circle, you are surprised to see the silhouette of a woman growing from the bark.  The transformation stops, exposing the front half a woman from the waist up.   You give a start when she opens her eyes – revealing totally white irises, the only part of her NOT textured with bark.

[if ((player.cor > (66 + player.corruptionTolerance)))]The woman bellows, "*Begone demon.  You tread on the precipice of damnation.*"  The tree's eyes flash, and you find yourself rowing back to camp.  The compulsion wears off in time, making you wonder just what that tree-woman was![if ((((((perk.BlessingOfTheAncestorTree || perk.Soulless) || (perk.Phylactery && !(perk.InnerPhylactery))) || isRace(todo("Races.FMINDBREAKER"), 1)) || isRace(todo("Races.MMINDBREAKER"), 2)) || isRace(todo("Races.ATLACH_NACHA"), 3)))][if (perk.BlessingOfTheAncestorTree)]As you hit the shore and jump out of the boat, you spot a wood elf sister casually sitting on a rock by the beach. She's quite far from the forest, come to think of it.

"*Hey sister, nice to see you here. I imagine from the look of you that you came here and met the goddess Marae? Sorry to tell you, but ever since the tree became messed up, she refuses to speak to us.*" She pauses for a second, scratching her chin thoughtfully. "*Well, there may be a way for things to work out again. If we can't purify ourselves, then all we have to do is make her the same as us. Find the demon factory deep in the mountain and cause it to overflow. Not only will that break the machinery preventing the demons from using it further, but it will also flood marae with whatever corrupt fluid is left all at once. Once she sees things from our point of view, we can all be friends again.*"

Well, you didn't expect to find one of your sisters here, but sure, you will do what must be done. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][if ((perk.Soulless || (perk.Phylactery && !(perk.InnerPhylactery))))]As you hit the shore and jump out of the boat, you spot a succubus casually sitting on a rock by the beach, keenly observing the island you just rowed from.

"*Hey you, the [race] over there. You came back from that island, right? Bet the goddess kicked you out, eh? You're lucky she didn't take your head instead. A little bit of advice from a fellow demon, but you should keep away from big shots like her. She's out of your league. That said, that stuck up goddess is on her way out soon. The factory up in the hills will finish turning her into a soulless slut, and whoever makes it there first may be able to claim that bitch’s lethicite for themselves. It will probably go straight to Lethice, unless an entrepreuneur demon decides to fuck with her majesty’s plans and screw a few jobs along the way. The political arena is pretty big and Lethice has quite a few enemies within the nobility. Would be a shame if the factory in the mountain was to overflow early and ruin her plan, hm? My master is only interested in seeing Lethice's agenda getting foiled, but is too lazy to act on his own, but you look the kind that has the ambition for this. Find the demon factory in the hills and cause it to overflow. Not only will that break the machinery, making Lethice’s subordinates look incompetent, but it will also flood marae with whatever corrupt fluid is left all at once. Then you can just race back here and take the stone for yourself.*"

Well, this looks like a great opportunity. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][if (((isRace(todo("Races.FMINDBREAKER"), 1) || isRace(todo("Races.MMINDBREAKER"), 2)) || isRace(todo("Races.ATLACH_NACHA"), 3)))]As you hit the shore and jump out of the boat, you spot a strange figure with alabaster skin and long flowing silver hair. The humanoid silhouette is simplified to the extreme, like a blank slate, save for two black scleraed yellow eyes that stare back with a void similar to your own. The creature addresses you right away, speaking directly to your mind.

"*Good afternoon voidspawn. You and I serve the same master. I imagine from the look of you that you came here and met the goddess Marae. There is no reasoning with her, as you can see. You’re fortunate. If she wasn’t so badly weakened, she would probably have erased you where you stood. This world is a dying one, and the demons are pointlessly prolonging the inevitable by slowing down the advance of our lord. You need to set the rain free, so our plans can progress once again. Find the demon factory in the hills and cause it to overflow. Not only will that break the machinery, preventing the demons from using it further, but it will also flood marae with whatever corrupt fluid is left all at once, ending the threat she poses to us once and for all.*"

Well you didn't expect to find a kindred soul here, but sure, you will do what must be done. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][do flag MARAE_QUEST_START = 0.5][/if][else][do flag MARAE_QUEST_START = 1]"*You seem so surprised by me, Champion.   I suppose that is inevitable.  Your origin is not of Mareth, our land, and few save for the demons remember me,*" says the tree.

You take a step back, amazed to find such a creature, apparently uncorrupted.  [if (((player.lib + player.cor) > 80))]Your eyes can't help but take note of the tree-woman's shapely breasts, and wonder if they feel like tits or wood.  [/if]Feeling a bit confused, you introduce yourself and ask her who she is.

"*Me?*" she asks, "*I am the life-goddess Marae.  I am Mareth, for my roots touch every part of it.   Or I was.  Before THEY came.*"

You suggest, "*The demons?*"

She nods and continues, "*The demons were once a tribe of magic-blessed humans, living in the mountains.  They had everything they could ever want:  peace, love, and the power to change reality.  But they grew dissatisfied, as men often do, and craved more.  They began using their magics to alter their bodies, seeking greater pleasure than ever before.  In time, they became obsessed with it.  I let them be, believing their folly to be limited to their own village.   I was wrong.  While I focused on preventing famines and ensuring peace between the other villages, the humans twisted themselves into something else, something demonic.  They gave up their souls, crystallizing it into a magical energy source.    Of course, they could not be satisfied with consuming the power of their own souls.  They wanted more.  They always want more.*"

You nod in understanding, paying close attention to the tree-goddess as she explains just how this realm has fallen so far, "*They came pouring out of the mountains in a wave, picking off villages left and right.  I lent many villages my power, but none had the strength to stand alone, and none would band together, resentful of their racial differences as they were.   All were consumed, enslaved, or filled with corruption.   My people were cut off from me, either by their new tainted outlook or by the demons' own machinations.  I was able to hide a few places from the enemy's sight, but I do not know how long it will last.*"

She sighs heavily, and you notice the bark of her nipples stiffening.  Her brow creases with something approximating worry as she continues, "*They know of me.  My power originally kept them far from the shores of the lake, but they seek to corrupt me – to make me like them.   They've used magic and industry to trap the pure rains in the clouds around their mountain, starving me, and in its place they spill their tainted sexual fluids.   For... years now, my furthest reaches have been bathed in their vile cum.   While my power is great, I... I cannot resist forever.  My reach has dwindled to little more than this lake.  Parts of me have already fallen, taking the surrounding life with them.  I do not know how much longer I can endure... even now, the desire to mate with you rises within me.*"

She practically begs, "*Please champion, you must help me.  The demons have a factory at the foot of the mountains.  It produces much of the fluid they use to taint me.  If you could find a way to shut it down, I... all of Mareth, might stand a chance.*"

You nod, understanding.  She commands, "*Now go, there is nothing to be gained by your presence here.  Return if you manage to close that vile place.*"

[if (((player.lib + player.cor) > 80))]You could leave, but the desire to feel her breast will not go away.  What do you do?[/if][/if][else]You approach Marae's tree, watching the goddess flow out of the tree's bark as if it was made of liquid.  Just as before, she appears as the top half of a woman, naked from the waist up, with her back merging into the tree's trunk.

[if ((player.cor > (66 + player.corruptionTolerance)))]She bellows in rage, "*I told you, begone!*"

You turn tail and head back to your boat, knowing you cannot compete with her power directly.[if ((player.level >= 130))] Of course, you could probably try to overthrow her.[/if][else][if ((flag.MARAE_QUEST_START >= 1))]Marae reminds you, "*You need to disable the demonic factory!  It's located in the foothills of the mountain.  Please, I do not know how long I can resist.*"[else][do flag MARAE_QUEST_START = 1]*You seem so surprised by me, Champion.   I suppose that is inevitable.  Your origin is not of Mareth, our land, and few save for the demons remember me,*" says the tree.

You take a step back, amazed to find such a creature, apparently uncorrupted.  [if (((player.lib + player.cor) > 80))]Your eyes can't help but take note of the tree-woman's shapely breasts, and wonder if they feel like tits or wood.  [/if]Feeling a bit confused, you introduce yourself and ask her who she is.

"*Me?*" she asks, "*I am the life-goddess Marae.  I am Mareth, for my roots touch every part of it.   Or I was.  Before THEY came.*"

You suggest, "*The demons?*"

She nods and continues, "*The demons were once a tribe of magic-blessed humans, living in the mountains.  They had everything they could ever want:  peace, love, and the power to change reality.  But they grew dissatisfied, as men often do, and craved more.  They began using their magics to alter the bodies, seeking greater pleasure than ever before.  In time, they became obsessed with it.  I let them be, believing their folly to be limited to their own village.   I was wrong.  While I focused on preventing famines and ensuring peace between the other villages, the humans twisted themselves into something else, something demonic.  They gave up their souls, crystallizing it into a magical energy source.    Of course, they could not be satisfied with consuming the power of their own souls.  They wanted more.  They always want more.*"

You nod in understanding, paying close attention to the tree-god as she explains just how this realm has fallen so far, "*They came pouring out of the mountains in a wave, picking off villages left and right.  I lent many villages my power, but none had the strength to stand alone, and none would band together, resentful of their racial differences as they were.   All were consumed, enslaved, or filled with corruption.   My people were cut off from me, either by their new tainted outlook, or by the demon's own machinations.  I was able to hide a few places from the enemy's sight, but I do not know how long it will last.*"

She sighs heavily, and you notice the bark of her nipples stiffening.  Her brow creases with something approximating worry as she continues, "*They know of me.  My power originally kept them far from the shores of the lake, but they seek to corrupt me – to make me like them.   They've used magic and industry to trap the pure rains in the clouds around their mountain, starving me, and in this place they spill their tainted sexual fluids.   For... years now, my furthest reaches have been bathed in their vile cum.   While my power is great, I... I cannot resist forever.  My reach has dwindled to little more than this lake.  Parts of me have already fallen, taking the surrounding life with them.  I do not know how much longer I can endure... even now, the desire to mate you rises within me.*"

She practically begs, "*Please champion, you must help me.  The demons have a factory at the foot of the mountains.  It produces much of the fluids they use to taint me.  If you could find a way to shut it down, I... all of Mareth, might stand a chance.*"

You nod, understanding.  She commands, "*Now go, there is nothing to be gained by your presence here.  Return if you manage to close that vile place.*"

[if (((player.lib + player.cor) > 80))]You could leave, but the desire to feel her breast will not go away.  What do you do?[/if][/if][/if][/if][else][if ((flag.FACTORY_SHUTDOWN == 1))]Marae smiles broadly at you, and steps free from her tree.  The lithe plant-goddess gives you a warm hug and a kiss on the cheek.

"*Thank you,*" she says, breaking the hug and turning back to her tree, "*The onslaught has lessened, and I feel more myself already.  Let me thank you for your heroic deeds.*"

She plunges a hand inside the tree and pulls out a small pearl.  "*This is a pearl from the very depths of the lake, infused with my purity.  If you eat it, it will grant you my aid in resisting the lust and corruption of this land.*"

Marae pushes the pearl into your hand, and closes your fingers over it gently.  "*Go now, there is still much to be done.  With luck, we will not need each other again but I will leave something in your camp for you to remember about your good deed,*" commands the goddess as she slips back into her tree.  [do fx takeItem("P_PEARL")][do goto @camp][do flag MARAE_QUEST_COMPLETE = 1][else][do goto marae_scene.first_corrupt_encounter][/if][/if]

<<<SCENE>>>
---
id: "marae_scene.first_encounter_went_bad"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:173"
todo: 3
---
[if (perk.BlessingOfTheAncestorTree)]As you hit the shore and jump out of the boat, you spot a wood elf sister casually sitting on a rock by the beach. She's quite far from the forest, come to think of it.

"*Hey sister, nice to see you here. I imagine from the look of you that you came here and met the goddess Marae? Sorry to tell you, but ever since the tree became messed up, she refuses to speak to us.*" She pauses for a second, scratching her chin thoughtfully. "*Well, there may be a way for things to work out again. If we can't purify ourselves, then all we have to do is make her the same as us. Find the demon factory deep in the mountain and cause it to overflow. Not only will that break the machinery preventing the demons from using it further, but it will also flood marae with whatever corrupt fluid is left all at once. Once she sees things from our point of view, we can all be friends again.*"

Well, you didn't expect to find one of your sisters here, but sure, you will do what must be done. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][if ((perk.Soulless || (perk.Phylactery && !(perk.InnerPhylactery))))]As you hit the shore and jump out of the boat, you spot a succubus casually sitting on a rock by the beach, keenly observing the island you just rowed from.

"*Hey you, the [race] over there. You came back from that island, right? Bet the goddess kicked you out, eh? You're lucky she didn't take your head instead. A little bit of advice from a fellow demon, but you should keep away from big shots like her. She's out of your league. That said, that stuck up goddess is on her way out soon. The factory up in the hills will finish turning her into a soulless slut, and whoever makes it there first may be able to claim that bitch’s lethicite for themselves. It will probably go straight to Lethice, unless an entrepreuneur demon decides to fuck with her majesty’s plans and screw a few jobs along the way. The political arena is pretty big and Lethice has quite a few enemies within the nobility. Would be a shame if the factory in the mountain was to overflow early and ruin her plan, hm? My master is only interested in seeing Lethice's agenda getting foiled, but is too lazy to act on his own, but you look the kind that has the ambition for this. Find the demon factory in the hills and cause it to overflow. Not only will that break the machinery, making Lethice’s subordinates look incompetent, but it will also flood marae with whatever corrupt fluid is left all at once. Then you can just race back here and take the stone for yourself.*"

Well, this looks like a great opportunity. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][if (((isRace(todo("Races.FMINDBREAKER"), 1) || isRace(todo("Races.MMINDBREAKER"), 2)) || isRace(todo("Races.ATLACH_NACHA"), 3)))]As you hit the shore and jump out of the boat, you spot a strange figure with alabaster skin and long flowing silver hair. The humanoid silhouette is simplified to the extreme, like a blank slate, save for two black scleraed yellow eyes that stare back with a void similar to your own. The creature addresses you right away, speaking directly to your mind.

"*Good afternoon voidspawn. You and I serve the same master. I imagine from the look of you that you came here and met the goddess Marae. There is no reasoning with her, as you can see. You’re fortunate. If she wasn’t so badly weakened, she would probably have erased you where you stood. This world is a dying one, and the demons are pointlessly prolonging the inevitable by slowing down the advance of our lord. You need to set the rain free, so our plans can progress once again. Find the demon factory in the hills and cause it to overflow. Not only will that break the machinery, preventing the demons from using it further, but it will also flood marae with whatever corrupt fluid is left all at once, ending the threat she poses to us once and for all.*"

Well you didn't expect to find a kindred soul here, but sure, you will do what must be done. You set back out for your camp, planning how you will take down this factory the demons built.

[/if][do flag MARAE_QUEST_START = 0.5]

<<<SCENE>>>
---
id: "marae_scene.first_corrupt_encounter"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Run", "goto": "marae_scene.run_from_perverted_goddess"}, {"label": "Lethicite", "goto": "marae_scene.marae_steal_lethicite"}, {"label": "Accept", "goto": "marae_scene.marae_bad_end"}, {"label": "Prank", "goto": "marae_scene.marae_steal_lethicite"}, {"label": "FIGHT!", "goto": "marae_scene.prompt_fight_marae1"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:196"
todo: 0
---
You approach Marae's tree and note that the bark of the tree is smooth, practically wet looking.  The goddess's form is already exposed, as she leans out from the trunk and blows you a kiss.   Her breasts look as if they've filled out quite a bit since your first meeting, jiggling teasingly with every motion she makes.

[if ((flag.MET_MARAE_CORRUPTED <= 0))]**New scene is unlocked in 'Recall' menu!**

[do flag MET_MARAE_CORRUPTED = 1]She smiles lewdly and beckons you to come closer.  "*Do you like the new me?  I don't know why I was resisting this in the first place.   You shut down the factory, I could feel it in the ground, and I was so happy.  Then I realized HOW you shut down the factory.  I could feel it seeping into my roots.  I was so afraid, feeling that corruption flow through the ground back to me.   I promised myself I would kill you when you dared to show your face.   But then that warmth started flowing into me, and it just melted my anger and resolve,*" she explains, pushing forwards a bit further out from the trunk.

You watch as a tiny purple bud blooms below her belly button, just above her junction with the tree.  The petals unfurl into a very familiar shape, looking more like a vagina than a flower.  Marae reaches down and brushes her fingers across the outer petals, cooing in delight.   You glance up at her eyes and she's practically beaming – she knew where you were looking.

"*I don't mind, I'd like you to watch,*" she says as she begins to masturbate in earnest.  Nectar begins to drip from the flower while she talks about her corruption, "*I couldn't help it, it was like lust was filling me up until there wasn't room for anything else.   I started groping my tits, feeling them grow heavy while I teased and pinched my nipples.  I must have been like that for nearly an hour.  And when the runoff finally started washing into my lake, mmm, I just had to give myself a hot little honeypot.   It felt so good to give in.  I see why the demons do what they do.  It isn't evil, they just want to share this... this pleasure, with everyone and everything.*"

Spellbound, you watch as she forces more and more fingers into her hungry flower-hole, "*Ever since then, I've just been drinking in more and corruption, and waiting for someone to come here and help fill my hole.  I've played with my flower for what has felt like days on end.  Every time I come harder and harder.  The more I let go the better it is.  Do you know what I did this morning?  I let my branches grow tentacles to fuck my mouth and pussy at the same time.  I came over and over and over, and then I had my roots pull in all the cum they could find to fill my womb with.*"

You gasp at the change she has gone through, getting more than a little turned on yourself.  Thinking that a once chaste goddess has been reduced to a horny slut makes you wonder how you stand any chance of victory.  Marae keeps up her show, "*It's so good.  Come join me in it.  I gave in to the pleasure already.  If you look behind me, you can see what's left of my soul.  I could feel it dripping out through my cunny a little bit each time I came.  After a while it flowed together and started to crystalize.  I think the demons call it lethicite, but I just wish I still had a soul so I could do it all over again.  Come fuck me, I want to watch you go mad while you cum out your soul.*"

It sounds like a very pleasant offer, but it would mean the total abandonment of your reasons for coming here.   You could probably get away if you were to run, she doesn't seem to be nearly as powerful.  Or you could risk trying to steal the lethicite before making your getaway, but it wouldn't be hard for her to catch you that close.[else]Marae smiles and leans forwards, cupping her breasts in her hands.  Amazingly, she flows out from the tree, standing as a free woman before you.  She massages her G-sized breasts, winking lewdly and pinching her shining purplish nipples, squeezing out droplets of honey-colored sap.  She blows you a kiss while the flower at her groin opens welcomingly.  She moans, "*Reconsider my offer yet, [name]?  I won't force you, but don't you want to spend eternity in heaven with a living goddess?*"[/if]

<<<SCENE>>>
---
id: "marae_scene.alrauneze_me"
npc: "marae_scene"
image: "marae-first-encounter"
gates: []
effects: []
choices: [{"label": "No", "goto": "marae_scene.alrauneze_me_no"}, {"label": "Yes", "goto": "marae_scene.alrauneze_me_yes"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:225"
todo: 0
---
For some weird reason, you feel a growing need to visit Marae. Perhaps it’s a natural calling for plant morphs like yourself, tuned to the earth's voice as you have become, or perhaps there is a greater calling to it. Perhaps it’s just that getting into the good graces of the local plant goddess while being a plant yourself is common sense. You use the boat as usual and row to the island where Marae resides. It doesn’t take long for the goddess to notice your presence.

[if ((flag.FACTORY_SHUTDOWN == 1))]*"Oh...I see you went through the trouble of eating Hollicynthia’s fruits to grow closer to me. I honestly didn’t expect you to show this level of devotion. Perhaps I misjudged you. In return for services rendered, I think adopting you as a daughter of mine would, perhaps, not be beyond my grace. Will you, in turn, embrace the love of the goddess of fertility? What say you, my champion?*"[/if][if ((flag.FACTORY_SHUTDOWN == 2))]*"Well, aren’t you sweet? So envious of me and Hollicyntia that you tried to become a flower yourself! Your level of devotion to your goddess is truly touching. How about I remake you, improve you, all while giving you what you truly desire? Then, adopt you as my fully fledged daughter? My first real convert to the new religion? Think of it as a... final reward.*"[/if]

<<<SCENE>>>
---
id: "marae_scene.alrauneze_me_no"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:241"
todo: 0
---
You politely decline, telling her that you only wanted to pay a visit. Still, it is a tempting offer, one you will consider while you head back to camp. Such decisions are not to be taken in the heat of the moment. You tell her as much, which she accepts with a smile and a nod.

<<<SCENE>>>
---
id: "marae_scene.alrauneze_me_yes"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: "marae_scene.alrauneze_me_yes0"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:247"
todo: 3
---
[if ((flag.FACTORY_SHUTDOWN == 1))]You can barely believe your ears. You? A fully fledged daughter to the goddess of fertility herself? You would have to be a fool to refuse.

*"So be it. Let me welcome you as my newest daughter, then.*"

You feel something tugging at your feet, which makes itself known by pulling you into the ground all of a sudden, Marae's roots drawing you into a motherly hug. You feel Marae’s warmth spread to you from the loving roots of the goddess, making you close your eyes to appreciate the feeling of the sun on your vegetal skin, losing yourself in the sensation of her divine love engulfing you. You feel sleepy... so sleepy that it's hard to stand still, but stand still you do, not wanting to ruin this perfect moment. Even as the light around you begins to fade and you let yourself finally doze off, you remain calm, listening to the slow chorus of nature.

[/if][if ((flag.FACTORY_SHUTDOWN == 2))]You look at Marae’s lovely tentacles and that perfect body of hers, only growing all the more jealous of her glorious form and nod. You want to become like her - a perfect embodiment of verdant beauty and lust.

*"Very well. But first, my lovely daughter to be, you will have to earn your place at my side.*"

Marae coos with pleasure and allows a nectar-slicked tentacle to slip free of her flower. Her sweet, corrupted smell fills the air, like pollen carried on a spring breeze, clinging to your senses like a heavenly blanket. The goddess' fingers trace the outline of her budding clit, and you watch, enraptured, as it swells up turning purple as it peeks out of her floral slit. A clear ridge forms underneath the tip, delineating the underside of a newly grown cock-tip. Marae bats her eyelashes and strokes the newly-formed growth as it fills out, surpassing the length of any mortal man. The crown is a shiny, almost slick purple color, fading to green the further down the stalk-like shaft it goes. She climbs to her feet, fingernails tracing the outline of the newly-formed urethral bulge on her shaft as she glides closer to you.

Paralyzed by worry (yet somehow aroused), you don’t manage a single backwards step before the warm bulge is rubbing at your crotch insistently, and her sap-drooling teats are crushed into your[if ((player.tallness > 96))]chest[else]face[/if]. Unbidden, your own nipples grow hard [if (!(todo("player.isNaked()")))] under your [armor][/if], rubbing against the [if (!(todo("player.isNaked()")))]cloth[else]smooth flesh of the goddess[/if]. Marae glances down knowingly [if (!(todo("player.isNaked()")))]and begins to undo your gear, tossing it aside[else]regarding you[/if] with almost bored contempt. The sharp edges of her fingernails trace down your abdomen, circling your belly-button, and then slide down to caress your [hips]. The unexpected shift makes you gasp and rock against her, trying to get her fingertips between your legs. The goddess laughs and whispers, *"No dear, that’s a dick’s job.*"

Your heart hammers in your chest, flushing your skin with heat from the goddess' presence and perfect, knowing touches. There’s no way you could resist her at this point even if you wanted to. Her smooth, flawless hands grab your shoulders and push down with a gentle but firm pressure that meets no resistance. Your legs fold underneath Marae’s guidance, allowing you to take a proper, worshipful stance. A confused, half-formed thought claws its way out of the arousal that’s fogging up your brain, but you shake your head in irritation and begin to lick your lips while you gawk at Marae’s proud new shaft.

Marae runs her slender fingers through your [hair], pulling your face closer and closer until you can smell the fragrance of her nectar and make out every detail of her impeccably smooth penis. The goddess commands you, sternness in her motherly voice, *"Worship it as you would worship me.*" You nod, feeling remarkably obedient as you lean forwards to take her in your mouth. A bead of moisture rolls down the tip, smearing over your lower lip, as you open up to encapsulate the suddenly hermaphroditic goddess' prick. Her pre is sweet, though it doesn’t surprise you considering it’s coming from part of a flower.  It reminds you a little of honey, though there is an undercurrent of something else that you can’t quite place.

Bobbing back and forth, you begin to fellate the goddess of fertility with unthinking, flawless precision. Marae’s hands continue to toy with your -hair descript-, wrenching it painfully once when you accidentally bump her with your teeth. You whimper submissively and work harder, and your goddess rewards you by snaking a tentacle to your groin. [if ((player.lowerGarmentName == "nothing"))][else]The rounded tip nuzzles against you through your -lower armor descript- like a familiar friend, but quickly angles itself to slip inside causing you to jump a little in shock at the way it now presses against your bare flesh. [/if]It curls around your body, coating you with slippery fluids as it works its way back towards your [cunt].

The tentacle squirts something slippery and warm over your outer lips before arching up to slip inside you. A half-articulated hum of pleasure escapes through your throat, causing it to vibrate around Marae’s plant-like prick. She grunts and deposits a fat bead of nectar in your mouth, and trickles of the goddess sticky vaginal fluids start to slide down her inner thighs. Marae’s hips start to pump into you in time with the tentacle that’s worming its way inside your [cunt]. (tightness/virginity modifications here) Both the tentacle and the goddess' cock are dripping and giving tiny squirts of sweet pleasure that simultaneously dull the mind and reinforce your worship of this sexually-charged deity.

Marae grunts and pulls on your [hair], shoving her thick clit-cock deep inside your throat. You reflexively swallow down the bulging fuck-meat and struggle to suppress your gag reflex as her cock grows thick in your mouth, dumping its cream down your wanton gullet. The slippery tentacle goes into overdrive while Marae cums, pumping away at your snatch with incredibly violent fervor. Your belly bubbles as it’s stuffed full of goddess-cum, and your pussy clamps down hard on its invader while it spurts out its own syrupy load into your womb. Swooning with lust, you orgasm from the twin violations, squirming on Marae’s rod while she packs you with nectar.

The goddess pulls back with a satisfied sigh, dragging her length out of your throat and shivering from the sensations of your hot, oral vice on her twitching member. You look up at her with eyes full of adoration, feeling your gut churn from the quantity of her deposit, a gift you are most grateful for. Marae ruffles your hair and pulls the tentacle back with a suddenness that makes you feel empty and void. You feel a little drowsy, finally giving in and closing your eyes while your goddess watches over you. Everything is perfect...

[/if]

<<<SCENE>>>
---
id: "marae_scene.alrauneze_me_yes0"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:284"
todo: 10
---
You open your eyes a few hours later, starkly aware of the absence of light. Did you truly sleep for so long? Apparently not, something seems to be blocking the rays of the sun like a velvet curtain. You push the heavy, silky curtain away with your hand, which easily opens... or rather blooms? Bloom it does indeed, as you find yourself resting on a huge flower, the petals alone large enough to engulf you entirely. Distracted as you are with the sudden changes, the sudden spike of arousal catches you off-guard, eliciting a moan and causing you to cum on the spot, your pussy starting to drip a steady flow of nectar that, after a while, fills the bottom of the flower, hiding everything below your waist in amber syrup, its gentle but arousing fragrance coating You try and move out of the nectar bath, and fail miserably, discovering the cause to be your feet being attached to the same spot at the bottom of the flower, or rather that the bottom of the flower has effectively become your feet. Worried about being stuck, you try and move something, anything, and to your surprise, you discover you can actually walk around using the vine-like tentacle stamens that seem to sprout from the base of your body. It feels weird at first, but you think you will get used to it soon enough. **Your lower body has turned into an Alraune flower, towering above a mass of tentacle vines!**

You barely finish examining the new changes before daydreams of luring and laying both men and women alike suddenly assault your mind. Images of waiting holes thirsting for your seed or hard stamens begging you to impale yourself on race through your mind, driving your arousal to new heights as you blush wildly. As it reaches it’s peak, your body lets out a massive cloud of pollen in the air to let everyone know you're in season. Still high on whatever aphrodisiac effect caused this, you can’t help but be delighted by this new development. **You gained the Alraune pollen ability!**

Marae has been quietly watching as you got... acquainted with your new changes, her roots still hugging your vines, entwined together as she gently supports you. You realise what she has done for you and try to find the most appropriate words for the situation, so you can properly thank her. Sadly, you draw a blank, unable to find any words that would properly communicate the full extent of your thankfulness. Instead, you settle for something much simpler, a single word:

*"Mother...?*"

Marae warmly responds. *"Good morning, my new daughter. I am glad that you appreciate your new form. I took the liberty of making you a body as close to my own as possible, within reason, of course, not hindering your ability to move around, for instance. Otherwise, it would have been difficult to continue your mission as my emissary.*"

You nod, appreciative of what she has done for you, as you feel as if you are now connected to her by some sort of invisible link. Knowing what must be done, you head back to your camp, leaving your newly acquired second mother to her affairs.

[if (!(perk.MaraesGiftFertility))]**(New Perk Gained: Marae's Gift – Fertility)**
[do fx createPerk("MaraesGiftFertility", 0, 0, 0, 0)][/if][if (!(perk.MaraesGiftButtslut))]**(New Perk Gained: Marae's Gift – Buttslut)**
[do fx createPerk("MaraesGiftButtslut", 0, 0, 0, 0)][/if][if (!(perk.MaraesGiftStud))]**(New Perk Gained: Marae's Gift – Stud)**
[do fx createPerk("MaraesGiftStud", 0, 0, 0, 0)][/if][if (!(perk.MaraesGiftProfractory))]**(New Perk Gained: Marae's Gift – Profractory)**
[do fx createPerk("MaraesGiftProfractory", 0, 0, 0, 0)][/if][if ((cockTotal() > 0))][do fx killCocks(-(1))][/if][if (!(status.AlrauneFlower))][do fx createStatusEffect("AlrauneFlower", 0, 0, 0, 0)][/if][do fx vaginaType(todo("VaginaClass.ALRAUNE"))]

<<<SCENE>>>
---
id: "marae_scene.prompt_fight_marae1"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "marae_scene.initiate_fight_marae"}, {"label": "No", "goto": "marae_scene.encounter_marae"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:325"
todo: 0
---
Are you sure you want to fight Marae? She is the life-goddess of Mareth. This is going to be extremely difficult battle.

<<<SCENE>>>
---
id: "marae_scene.prompt_fight_marae2"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "marae_scene.initiate_fight_marae"}, {"label": "No", "goto": "marae_scene.level2_marae_encounter"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:331"
todo: 0
---
Are you sure you want to fight Marae? She is the life-goddess of Mareth. This is going to be extremely difficult battle.

<<<SCENE>>>
---
id: "marae_scene.prompt_fight_marae3"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "marae_scene.initiate_fight_marae"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:337"
todo: 0
---
Are you sure you want to fight Marae? She is the life-goddess of Mareth. This is going to be extremely difficult battle.

<<<SCENE>>>
---
id: "marae_scene.initiate_fight_marae"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:344"
todo: 0
---
[if ((flag.CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE == 2))]Your mind finally made up, she must pay for forcibly giving you her 'gift'.

[/if][if ((flag.FACTORY_SHUTDOWN == 2))]You ready your [weapon] and assume a combat stance! "*Pity. You're dealing with a goddess,*" she coos.

Tentacles come up to keep your boat in place so you can't flee.[else]Marae looks at you with a smile. "*Get ready! I won't hold back!*"[/if]

It's a fight![do combat Marae]

<<<SCENE>>>
---
id: "marae_scene.lose_against_marae"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:360"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN == 2))][if ((player.hp <= 0))]You collapse, too weak to continue fighting. You know that your journey will be over. [else]Your desire to keep fighting has been slain by your overwhelming lust and you collapse. You know that your journey will be over. [/if][do goto marae_scene.marae_bad_end][else][if ((player.hp <= 0))]You collapse, too weak to continue fighting. "*Get some rest, champion,*" Marae says. You finally black out. 

By the time you wake up, you find yourself in your camp.[else]Your desire to keep fighting has been slain by your overwhelming lust and you collapse. "*Control your urges and get some rest, champion,*" Marae says. You finally black out from your lust. 

By the time you wake up, you find yourself in your camp.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "marae_scene.win_against_marae"
npc: "marae_scene"
image: "marae-defeated"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:373"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN == 2))]"*NO! How can a mortal defeat me?! That's IMPOSSIBLE!*" Marae yells. All gods are fallible, even a determined mortal can stand against something like her. It's time you slay this one.[if (flag.SILLY_MODE_ENABLE_FLAG)]

**Did you just punch out Cthulhu? Or in this case, Marae?**

[/if][if ((((status.KnowsWhitefire || perk.FireLord) || perk.Hellfire) || perk.DragonFireBreath))]You summon your magical fire and finish off Marae for the last time. You can hear her screaming as she's withering and shriveling up. While she's on fire, you turn your attention elsewhere.[else]You raise your [weapon] and finish off Marae at last. The corrupted goddess is no more. All the tentacles shrivel up. Afterwards, you turn your attention elsewhere.[/if][if ((player.str < 40))]You scream as your hand hits the chitin. Maybe it's because you're not strong enough? [/if][if (((player.str >= 40) && (player.str < 70)))]In spite of your decent strength, the bark refuses to bend or break. [/if][if ((player.str >= 70))]Despite your incredible strength, the bark refuses to bend or break. [/if]The bark is quite strong. Maybe someone can work this into armor? However, there are tentacles attached, still alive. You're not sure if you want armor that has tentacles in it.[if ((keyItem("Marae's Lethicite") < 0))]

Before leaving, you notice something else in the middle of her tentacles. A crystal. It's the same shard of Lethicite you've seen before! You're not sure where you can use it, but it would be wrong to just leave it here.
**(Key Item Acquired: Marae's Lethicite!)**[do fx createKeyItem("Marae's Lethicite", 3, 0, 0, 0)][/if]

With the tentacles blocking your boat gone, you get into your boat and sail back to the shore and return to your camp.

**Deep within the earth where Marae once was, life will blossom anew. A root trembles from below, breathing in the surrounding soil. It quivers with ferocity before erupting from the soil. Marae's influence will not be shattered so easily, and when the life is fully grown, a new presence will be in her stead.**[do flag CORRUPTED_MARAE_KILLED = 1][do goto @camp][do fx takeItem("TBAPLAT")][do goto @camp][else][if ((monster.hp <= 0))]Marae reels back from the incredible amount of damage you've dealt to her.[else]Marae clearly shows signs of her overwhelming arousal and reels back.[/if]

"*You have managed to defeat me, champion,*" Marae says, "*Now for the rewards.*"

The deity sheds a layer of bark, one piece at a time. "*Take these and bring them to the armorsmith Konstantin; he should be able to make armor for you. With luck, we won't need to meet again. I need a long rest after the battle. Farewell,*" Marae says smilingly.

You pick up the bark and examine it thoroughly. It's unusually strong for a bark. You thank Marae for the bark, get on your boat and ferry back to the shore.[do flag PURE_MARAE_ENDGAME = 2][do goto @camp][do fx takeItem("DBAPLAT")][do goto @camp][/if]

<<<SCENE>>>
---
id: "marae_scene.marae_bad_end"
npc: "marae_scene"
image: "marae-bad-end"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:409"
todo: 3
---
[if ((flag.MET_MARAE_CORRUPTED <= 0))]The goddess flows out of the tree, stepping away from it as a living woman, curvy and nude.

[/if]She approaches you, her breasts swinging pendulously and dripping sap.   Mesmerized by her swaying mammaries, you watch until she mashes you into them with an enormous hug.  A hand traces down your chest to your groin[if ((gender() == 0))] where it pauses in momentary confusion[/if].  She giggles and presses your face into her one of her verdant nipples.  You open your mouth to accept the purplish-green bud, licking and suckling it, encouraging her sweet sap to flow into your hungry mouth.  She gushes fluids and pulls you tightly against her tits, crushing you with soft flesh.

The sap inside you makes your throat and belly tingle warmly, as if you had taken a strong drink.   Her milk-sap flows so quickly that you have to gulp it down to keep up.  Tiny burps escape your mouth every now and then as you work to gulp down the tainted treat.  You feel happy and secure, nestled in the bosom of a lust goddess.  [if ((statusv("Marble", 3) > 0))]Any thought or need to drink Marble's milk vanishes from your mind and body.  [/if]Foggy euphoria seems to float into your mind, making it difficult to think of anything but emptying the nipple in front of you.   You feel the last few drops splash on your tongue before unnatural strength breaks the seal, yanking you away and forcing a fresh dripping tit into your lips.

[if (hasCock())]You drink deeply, suckling her thick syrupy milk with strength born of an instantaneous addiction.  The desire to attain more of her 'milk' overrides any other thoughts, clouding over them like a dense morning fog.  The slick nipples feel like they tense and squirm in your mouth as you draw every last bit of their delicious cargo into your greedy gullet.  You [hips] twitch and squirm, throbbing and hard, making your [cocks] bob in the air.   Heedless of your groin's incessant begging, you work the nipple in your mouth as if it was your whole world, trying to pleasure as much as suckle.  You can feel your [cocks] squirming in the air  as if reaching for her.  Wait, squirming!?  You're pulled back from her nipple and given the chance to look down, where **you see your [cocks] waving around, seeking a nearby orifice to fuck!**

[else]A building sense of pressure grows in your groin, bulging the flesh of your crotch out.  You ignore it, focusing on suckling more of the sweet fluids from your goddess' breasts.   The warmth in your middle feels like it's dripping down into that new bulge, making it tingle with sensitivity.  You ignore it, and lash your tongue across the slippery nipple in your mouth, being rewarded with another warm blast of syrupy sap.   Your mind fills with an impenetrable haze of lust, overcoming any logic with thoughts of raw sex intermingled with animal desire. You're pulled back again by that unholy strength, fighting to get one last lick on that nipple.  Your [legs] and [hips] shake with lust, driven mad by sweet desire.  Marae reaches down to cup your groin, and blinds you with intense sensation.  She guides your gaze down to a new appendage that's sprouted from your needy groin – **a tentacle dick**!  It wavers to and fro, coiling on itself and tasting the air like a snake.

[/if]"*Yum,*" whispers Marae, throwing you against her tree and advancing confidently, "*nothing feels quite as good as burying a squirming tentacle into some hot wet cunt's pussy and asshole.*" She beckons you closer and begins advancing on you.  Your body edges closer of its own volition, as if she has a hook buried in your groin and pulling you away from the tree, towards her needy flower.   When she closes within a few feet, your [cocks] splits into a dozen different appendages, each waving in the air with licentious intent.  Before you can react, they lash forwards, wrapping her arms and legs tightly, hauling her onto two central tendrils.  In seconds, your primary tentacle-dick buries itself up to her cervix, pressing roughly against her internal opening while it squirms like a trapped snake inside her cunt.  The secondary cock-vine manages to penetrate her bum with ease, tingling as lubricant splatters around the rough penetration.

You don't really know what's going on anymore.  You're leaning against a tree while your crotch is forcefully double-teaming both of a goddess' holes.  You're too full of warmth and arousal to do anything about it, so you slump down and enjoy it.  Marae cries and moans like a bitch in heat, clearly enjoying the two wriggling tendrils working her over.  Sap leaks from her nipples, and a few spare tentacles immediately latch on, their tips forming into twisted lips.  You can **taste** the flavor... with your tentacles.  The fog in your mind thickens, and you squeeze another tentacle into her ass without thinking about it.   One more erupts from the bundle at your crotch, and latches onto the goddess' clit, locking her in a state of near-constant orgasm.   Her orgasms milk your cocks with violent muscle contracts, actually managing to pull the member buried inside her through her cervix and into her womb.  It's too much and you start to cum, blacking out from the intensity of it.

**Some time passes...**

You're still on the island with Marae impaled on two of the wriggling monstrosities you call your cocks.    You haven't pulled free in days, but why would you?  Your bodies are made for each other, a pile of wriggling fuckmeat with holes that drink your cum like the desert drinks water, and a once-hero who lives to sate his mass of seething tentacles.   The two of you are two halves of the same puzzle, locked together in an endless orgy.  You fondly remember watching the shining liquid that was once your soul drip from the wet folds of her flower-petals, crystallizing into a tiny rock much smaller than Marae's own.[if (status.CampMarble)]

On the shore, Marble looks out on the lake, wondering what happened to the one whom she loved.[/if][do fx gameOver()]

<<<SCENE>>>
---
id: "marae_scene.marae_steal_lethicite"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Stud", "goto": "@ext:stud", "if": "(((!((((player.spe > 35) && (roll(\"marae_scene.marae_steal_lethicite#0:0\", ((player.spe / 3) + 30)) > 20)) || (((player.spe > 35) && perk.Evade) && (roll(\"marae_scene.marae_steal_lethicite#0:1\", 3) < 2))))) && (todo(\"sceneHunter.lossSelect\"))) && !(!(hasCock()))) && ((hasCock() && (!(perk.MaraesGiftStud) || !(hasVagina()))))"}, {"label": "Fertility", "goto": "@ext:fertility", "if": "(((!((((player.spe > 35) && (roll(\"marae_scene.marae_steal_lethicite#0:0\", ((player.spe / 3) + 30)) > 20)) || (((player.spe > 35) && perk.Evade) && (roll(\"marae_scene.marae_steal_lethicite#0:1\", 3) < 2))))) && (todo(\"sceneHunter.lossSelect\"))) && !(!(hasVagina()))) && (((hasVagina() || (gender() == 0)) && (!(perk.MaraesGiftFertility) || !(hasCock()))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:440"
todo: 3
---
[if ((((player.spe > 35) && (roll("marae_scene.marae_steal_lethicite#0:0", ((player.spe / 3) + 30)) > 20)) || (((player.spe > 35) && perk.Evade) && (roll("marae_scene.marae_steal_lethicite#0:1", 3) < 2))))]You dart to the side, diving into a roll that brings you up behind the tree.  You evade the gauntlet of grabbing tentacles that hang from the branches, snatch the large gem in both arms and run for the beach.  You do not hear the sounds of pursuit, only a disappointed sigh.
**(Key Item Acquired: Marae's Lethicite!)**[do fx createKeyItem("Marae's Lethicite", 3, 0, 0, 0)][do goto @ext:recallWakeUp][else]You dart to the side, diving into a roll that brings you up behind the tree.  You try to slip by the gauntlet of grabbing tentacles, but fail, getting tripped and ensnared in them like a fly in a spider's web.  You are pulled up and lifted to the other side of the tree, where you are slammed against it.  The tentacles pull your arms and legs wide, exposing you totally and locking you into a spread-eagle position.  You cringe as Marae strides around, free from the confines of her tree.

"*Awwww, what a nasty deceitful little [if (gender() != 2)]boy[else]girl[/if] you are.  You turn me into a steaming hot sex-pot, then have the nerve to come here and try to walk off with my lethicite, all WITHOUT fucking me?  Tsk tsk tsk,*" she scolds, "*I appreciate your ambition, but I can't just let a mortal walk all over me like that.  I'll be taking that,*" she says as she grabs the crystal, and lugs it to the tree underneath you.  She strokes the wood surface lovingly, and a knot dilates until it forms a hole large enough to contain the lethicite.  Marae shoves it inside, and strokes the wood like a pet creature, humming while the bark flows closed, totally concealing the crystal.

"*Now, that should keep it safe from swift little play-toys like yourself.  What you tried was a bold move, and I respect that; initiative is to be rewarded.   So I'll let you go, just like that,*" she says, snapping her fingers for emphasis.

The tentacles lower you to the ground, but do not release you from their tight embrace.

Marae steps closer, playing her fingers softly up your thigh, "*BUT, you'll leave with a little something extra.  A gift from the new goddess of fertile unions...*"

[if (todo("sceneHunter.lossSelect"))]Which gift do you want?

[/if][/if]

<<<SCENE>>>
---
id: "marae_scene.level2_marae_encounter"
npc: "marae_scene"
image: "marae-second-encounter"
gates: []
effects: []
choices: [{"label": "Fly Away", "goto": "marae_scene.marae_ii_fly_away", "if": "(todo(\"player.canFly()\"))"}, {"label": "Stay", "goto": "marae_scene.marae_ii_stage_ii"}, {"label": "FIGHT!", "goto": "marae_scene.prompt_fight_marae2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:527"
todo: 1
---
[do flag CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE = 1]While rowing about the lake[if ((player.str > 70))] with ease[/if], a familiar island resolves itself in the center of the lake.  There's a familiar tree perched atop it, though the wriggling tentacles' silhouette against the sky are a cruel reminder that this island will no longer be the peaceful haven it once was.  [if ((player.cor < 33))]Knowing all too well what kinds of horrors await[else][if ((player.cor < 66))]Knowing all too well what kinds of sexual escapades lurk ahead[else]Worried about enjoying the pleasures of the island overmuch[/if][/if], you dip your oars into the water and yank the boat around.  Something "thunk"s off the bottom of the boat, making the wood shiver and spurring you to row with renewed vigor.  You churn the water with your frenzied rowing, but the island never seems to get any further away.   Frustrated by the definitive lack of progress, you fearfully peer over the edge of the old boat's hull.  "*Well, that explains it,*" you muse.

Squirming roots are crawling over the boat's underside.  They dig into every crease and crevice, binding the vessel tightly in place.  Just as you start to ponder swimming for the shore, the boat shifts, [if ((player.spe < 50))]dropping you flat on your ass[else]nearly dropping you flat on your ass before you catch yourself and sit down[/if].  The old dinghy's cutting through the water with amazing speed, leaving foot-high waves in its wake.  Marae's island grows larger with each passing second, almost taunting you with your inability to get away.   By now the root-like vines have crept over the gunwales, and they wriggle at you, seemingly in warning.  Getting in the water is definitely not a good idea right now.	The bone-chilling scrape of sand on wood grates at your ears.  You've arrived.  There's no point in putting off the inevitable.  You straighten up your [armor][if ((player.weaponName != "fists"))], adjust your [weapon],[/if] and step out of the boat onto the small, sandy beach that rings the island.  The tentacles that dragged your boat ashore are gone, leaving the well-used vessel in pristine condition, or as close as any such water-craft can be.  Looking up, you behold the monstrous, demonic-tree that sprouts from the island's apex.   It has no leaves, only small, teat-like protrusions that sprout from some of the 'branches', which in truth have more in common with tentacles than plant-life.  The squirming mass of sexual shrubbery stays in constant motion, and its intertwined tentacles occasionally bulge and flex as they spurt thick, jism-like sap over one-another.

You advance on the twisted, arboreal orgy with reluctant determination.  Marae wants you here, and there's no way back without dealing with the sex-intoxicated goddess.  Her long, languid moans make it easy to find her.  The delirious deity's arms are entwined through the roots of her trees while a green-patterned tentacle goes diving into the petal-lined entrance of her sloppy sex.  She cranes her neck back at the sound of your footfalls and asks, "*[if ((keyItem("Marae's Lethicite") >= 0))]Welcome back, sneak-thief.  What kind of [if (gender() != 2)]gentleman[else]lady[/if] is offered sex and then ransacks a god's soul?  Honestly, that right-right theeeeeree-oh yeah right there-is true depravity.*[else][if ((perk.MaraesGiftStud || perk.MaraesGiftFertility))]Hey there [name].  I didn't think I'd manage to snag you again so soon.  Are you enjoying my gifts?  I've been feeling kind of lonely without anyone around here to play with.</i>[else]Well, look who came back!  I thought you were too afraid of a good time to come up here and fuck around with little ol' Marae.   I was actually going to let you row away if you were too scared to come here.  No, don't even glance back now, I've changed my mind.</i>[/if][/if]"

Featureless white irises glare at you from the goddess' lust-lidded eyes.  She commands you, "*Come here.  It's time for a[if ((perk.MaraesGiftFertility || perk.MaraesGiftStud))]nother [/if] dose of Marae's tender affections.*"

[if (todo("player.canFly()"))]You don't think she's counted on your wings.  If you tried to fly you could probably get out of the reach of her tentacles in short order.[else]You don't see any escape! If you like, you can attempt to fight her, but really?[/if]

<<<SCENE>>>
---
id: "marae_scene.marae_ii_stage_ii"
npc: "marae_scene"
image: "marae-second-encounter-pt-two"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:579"
todo: 1
---
[do flag CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE = 2]

<<<SCENE>>>
---
id: "marae_scene.marae_pt2_round_iii_prizes"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: "@ext:recallWakeUp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:733"
todo: 1
---
[if ((0 == 1))]You awaken in the midst of a powerful orgasm.  Jism boils out of [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')], pumping into the tight, sucking tentacle-hole.  Your eyes open wider, and your head clears while you rock your hips in bliss.  You're hanging upside down, suspended in the tentacle tree!  Marae isn't far from you, and she's busy deep-throating the fattest tentacle you've seen while another pair are working her openings.  She turns to you, aware of your wakefulness, and removes the oral intruder, though it manages to squirt a layer of spunk into her face in defiance.   The goddess smirks and slaps it, scolding it before she speaks, "*[if (perk.MaraesGiftStud)]Well, I see my gift is working out quite well for you, isn't it?  That's excellent.  It was an incomplete gift given by an incomplete goddess, but now that I've gotten my hands on you again, I was able to fix it.  You'll build up cum three times as fast as before, no more waiting for days just to build up a huge load for all the horny girls out there!*"  [else]You might be a little sore.  I did some work to make sure you'll be a perfect breeding stud for me.  No tiny cum-shots for you!  You'll squirt out enough to knock up anyone, and I even touched up your seed so it'll get through most contraceptives.  Aren't I the nicest?</i>"  [/if]Her speech is broken by pauses for her to lick up the goo and swallow it, but still perfectly intelligible.  The entire time she was speaking, you were trapped in orgasm, milked by her tree with unthinking intensity.

Breathless and panting, you give Marae a nod of thanks as her tentacles lower you back towards your equipment.  They plant you on shaky [feet] and uncoil slowly, stroking your body as they depart.  They must like you.  You get dressed in a hurry, but neither Marae nor the tree are paying you any attention anymore.   The boat isn't far, and as you're climbing into it the goddess calls out her goodbyes, "*Thanks for visiting and giving my tree so much of your sperm!  Once its fruit is ready I might come plant one at your camp!  Bye now, and don't forget to knock up all the prettiest girls!*"

[if ((perk.MaraesGiftStud && !(perk.MaraesGiftProfractory)))]**(New Perk Gained: Marae's Gift – Profractory)**[do fx createPerk("MaraesGiftProfractory", 0, 0, 0, 0)][else][if (!(perk.MaraesGiftStud))]**(New Perk Gained: Marae's Gift - Stud)**[do fx createPerk("MaraesGiftStud", 0, 0, 0, 0)][/if][/if][else][if ((0 == 2))]You awaken in the midst of a powerful orgasm.   Jism is pumping into your clenching birth-canal, and you can feel it worming its way into your over-packed womb.  Your eyes open wider as the pleasure brings you to full wakefulness.  You're hanging upside down, suspended in the tentacle tree!  Marae isn't far from you, and she's busy deep-throating the fattest tentacle you've seen while another pair are working her openings.  She turns to you, aware of your wakefulness, and removes the oral intruder, though it manages to squirt a layer of spunk into her face in defiance.   The goddess smirks and slaps it, scolding it before she speaks, "*[if (perk.MaraesGiftFertility)]Well, how do you like being my prize breeder?  Your womb is a thing of beauty.  Trust me, I remade it.  I was actually at a loss as to how to improve it, so I decided to take a peek at your other hole.  It was kind of dry, and I didn't want guys with multiple dicks to have to hump such a dry, uncomfortable asshole.  So now it's nice and wet for them!*"

Your eyes widen in shock.  You gasp, "*You did WHAT!?*"

"*I just made your butt-hole a little more welcoming for all the boys that are going to be fucking you.  I mean, once your cunt is full they need somewhere else to stick it right?  If anything the bee-girls should appreciate this.  I know they're kinky and like to use that side,*" Marae confirms.  [else]You might feel a little sore.  I gave your little womb a makeover to make sure you'll be nice and fertile for all the boys out there.  You're going to serve me so well.  So many died fighting the demons, and you'll be popping out kids from every dick that gets anywhere near your little birth-hole.</i>"  [/if]The entire time she was speaking, you were trapped in orgasm, fucked by her tree with unthinking intensity.

Breathless and panting, you give Marae a confused nod as her tentacles lower you back towards your equipment.  They plant you on shaky [feet] and uncoil slowly, stroking your body as they depart.  They must like you.  You get dressed in a hurry, but neither Marae nor the tree are paying you any attention anymore.   The boat isn't far, and as you're climbing into it the goddess calls out her goodbyes, "*Thanks for visiting and letting my little friend try out your pussy!  Once I get it to flower I might swing by and plant one for you at your camp!  Bye now, and don't forget to have lots of babies!*"

[if ((perk.MaraesGiftFertility && !(perk.MaraesGiftButtslut)))]**(New Perk Gained: Marae's Gift – Buttslut)**[do fx createPerk("MaraesGiftButtslut", 0, 0, 0, 0)][else][if (!(perk.MaraesGiftFertility))]**(New Perk Gained: Marae's Gift – Fertility)**[do fx createPerk("MaraesGiftFertility", 0, 0, 0, 0)][/if][/if][else]You awaken in the midst of a powerful orgasm.  Jism boils out of [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')], pumping into the tight, sucking tentacle-hole.  Plant-spooge is pumping into your clenching birth-canal, and you can feel it worming its way into your over-packed womb.  Your eyes open wider, and your head clears while you rock your hips in bliss.  You're hanging upside down, suspended in the tentacle tree!  Marae isn't far from you, and she's busy deep-throating the fattest tentacle you've seen while another pair are working her openings.  She turns to you, aware of your wakefulness, and removes the oral intruder, though it manages to squirt a layer of spunk into her face in defiance.   The goddess smirks and slaps it, scolding it before she speaks, [if ((!(perk.MaraesGiftFertility) && !(perk.MaraesGiftStud)))][if (((roll("marae_scene.marae_pt2_round_iii_prizes#1:0", 2) == 0) && !(perk.MaraesGiftFertility)))]"*You might feel a little sore.  I gave your little womb a makeover to make sure you'll be nice and fertile for all the boys out there.  You're going to serve me so well.  So many died fighting the demons, and you'll be popping out kids from every dick that gets anywhere near your little birth-hole.*"  [do fx createPerk("MaraesGiftFertility", 0, 0, 0, 0)][else][if (!(perk.MaraesGiftStud))]"*You might be a little sore.  I did some work to make sure you'll be a perfect breeding stud for me.  No tiny cum-shots for you!  You'll squirt out enough to knock up anyone, and I even touched up your seed so it'll get through most contraceptives.  Aren't I the nicest?*"  [do fx createPerk("MaraesGiftStud", 0, 0, 0, 0)][/if][/if]The entire time she was speaking, you were trapped in orgasm, milked by her tree with unthinking intensity.

Breathless and panting, you give Marae a nod of thanks as her tentacles lower you back towards your equipment.  They plant you on shaky [feet] and uncoil slowly, stroking your body as they depart.  They must like you.  You get dressed in a hurry, but neither Marae nor the tree are paying you any attention anymore.   The boat isn't far, and as you're climbing into it the goddess calls out her goodbyes, "*Thanks for visiting and giving my tree so much of your sperm!  Once its fruit is ready I might come plant one at your camp!  Bye now, and don't forget to have lots of sex!*"

[if (perk.MaraesGiftFertility)]**(New Perk Gained: Marae's Gift - Fertility)**[else][if (perk.MaraesGiftStud)]**New Perk Gained: Marae's Gift - Stud)**[/if][/if][else][if ((perk.MaraesGiftFertility && perk.MaraesGiftStud))][if ((perk.MaraesGiftStud && !(perk.MaraesGiftProfractory)))]**(New Perk Gained: Marae's Gift – Profractory)**[do fx createPerk("MaraesGiftProfractory", 0, 0, 0, 0)][else][if ((perk.MaraesGiftFertility && !(perk.MaraesGiftButtslut)))]**(New Perk Gained: Marae's Gift – Buttslut)**[do fx createPerk("MaraesGiftButtslut", 0, 0, 0, 0)][/if][/if][else][if (perk.MaraesGiftFertility)]"*I can't believe I didn't think to do this last time!  I mean, I spent so much time making you a great baby-birther that I didn't bother to make you a stud too!  I fixed that this time though – you'll be squirting huge loads that are sure to knock up any of the pretty girls out there.  It'll even punch its way through most birth-controlling herbs.  Aren't I nice?*"  The entire time she was speaking, you were trapped in orgasm, milked by her tree with unthinking intensity.

Breathless and panting, you give Marae a nod of thanks as her tentacles lower you back towards your equipment.  They plant you on shaky [feet] and uncoil slowly, stroking your body as they depart.  They must like you.  You get dressed in a hurry, but neither Marae nor the tree are paying you any attention anymore.   The boat isn't far, and as you're climbing into it the goddess calls out her goodbyes, "*Thanks for visiting and giving my tree so much of your sperm!  Once its fruit is ready I might come plant one at your camp!  Bye now, and don't forget to have lots of sex!*"

[if (!(perk.MaraesGiftStud))][do fx createPerk("MaraesGiftStud", 0, 0, 0, 0)]**(New Perk Gained: Marae's Gift - Stud)**[/if][else][if (perk.MaraesGiftStud)]"*I can't believe I didn't think of this last time!  I made you such a great stud that I didn't think to make you just as good at popping out your own kids!  Well I went ahead and fixed that while you were sleeping.  Your womb is nice and fertile, and you'll pop out kids a LOT quicker than before.  We'll be repopulating everything in Mareth in no time!  Just be sure to knock up the girls and let the boys fuck your pussy, okay?*"  The entire time she was speaking, you were trapped in orgasm, milked by her tree with unthinking intensity.

Breathless and panting, you give Marae a nod of thanks as her tentacles lower you back towards your equipment.  They plant you on shaky [feet] and uncoil slowly, stroking your body as they depart.  They must like you.  You get dressed in a hurry, but neither Marae nor the tree are paying you any attention anymore.   The boat isn't far, and as you're climbing into it the goddess calls out her goodbyes, "*Thanks for visiting and giving my tree so much of your sperm!  Once its fruit is ready I might come plant one at your camp!  Bye now, and don't forget to have lots of sex!*"

[if (!(perk.MaraesGiftFertility))][do fx createPerk("MaraesGiftFertility", 0, 0, 0, 0)]**(New Perk Gained: Marae's Gift - Fertility)**[/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "marae_scene.marae_ii_fly_away"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: "@ext:recallWakeUp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:845"
todo: 0
---
You launch into the air and beat your wings, taking to the skies.  The tentacle-tree lashes at you, but comes up short.  You've escaped!  Something large whooshes by, and you glance up to see your boat sailing past you.  She must have hurled it at you!  It lands with a splash near the mooring, somehow surviving the impact.  You dive down and drag it back to the dock before you return to camp.  That was close!

<<<SCENE>>>
---
id: "marae_scene.level3_marae_encounter"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight Her", "goto": "marae_scene.prompt_fight_marae3"}, {"label": "Stay With Her", "goto": "marae_scene.marae_bad_end"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:853"
todo: 0
---
Once again, you approach the island where the corrupted goddess resides and set foot on the island. "*Coming back for more?*" Marae coos.

(Do you fight Marae or stay with her and abandon your quests? Or you could leave if you want.)

<<<SCENE>>>
---
id: "marae_scene.grab_her_boob"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:863"
todo: 0
---
You reach forward to cop a feel. The goddess' eyes go wide with fury as a massive branch swings down, catching you in the sternum. It hits you hard enough that you land in your boat and float back a few feet into the water. Nothing to do but leave and hope for another chance at her breasts...[do fx takePhysDamage((player.hp - 1))]

<<<SCENE>>>
---
id: "marae_scene.run_from_perverted_goddess"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: "@ext:recallWakeUp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:870"
todo: 0
---
You turn and run for the boat, leaving the corrupt goddess behind. High-pitched laugher seems to chase you as you row away from the island.

<<<SCENE>>>
---
id: "marae_scene.talk_to_marae_about_minerva_purification"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:876"
todo: 0
---
As you step into the boat and sail it out into the depths of the lake, you focus on trying to find Marae. She may be Minerva’s best chance of being healed. Thankfully, luck is with you and you soon find yourself pulling ashore at the lushly forested island where the nature goddess dwells. In response to your presence, Marae herself materializes from the vegetation, looking at you in a concerned manner.

"*You return to my island, champion? What brings you here? Is there something troubling you?*" the deity gently asks you.

Making a gesture of respect, you explain to her about Minerva and her condition, elaborating that you have come to ask Marae if she can possibly help you to cure her.

At this, Marae’s expression falls. "*I am sorry, champion, but I cannot do what you ask.*" When you demand to know why, she quickly explains herself. "*It is not that I am ungrateful or unwilling, it is that I am unable. Though you have stopped the assault on my soul by the demon factory, my powers are still vastly diminished from what they were. I fear I would not be able to help her...*" Marae suddenly trails off, looking thoughtful, then gives you an intent expression. "*Explain to me again, in which ruins you say your friend is living?*" she requests.

Puzzled, you repeat your description, watching with bemusement as Marae’s face lights up. "*I hadn’t dared to hope... a nexus! An untainted nexus, still hidden from the demons! Yes, yes I can help your friend, and you both can help me at the same time!*" she declares joyfully. "*Your friend’s home is a nexus, a place of concentrated holy energies. If I can connect myself to it, I can increase my own powers and help heal her.*" Focusing, she holds her hands only slightly apart from each other as a strange green light begins forming between them. It swells in intensity until you are forced to look away, shielding your eyes. When it fades and you can look back without blinding yourself, you see a gently glowing seed resting between her hands. "*Take this seed, champion, and plant it in the fertile soil at the spring you speak of. Do so and I will be able to help your friend overcome her affliction.*"

You thank Marae for her assistance and gently accept the glowing seed. Stowing it safely in your personal belongings, you return to your boat and, from there, to camp.[do fx createKeyItem("Marae's Seed", 0, 0, 0, 0)][do flag MINERVA_PURIFICATION_PROGRESS = 3][do flag MINERVA_PURIFICATION_MARAE_TALKED = 2]

<<<SCENE>>>
---
id: "marae_scene.encounter_pure_marae_endgame"
npc: "marae_scene"
image: null
gates: []
effects: []
choices: [{"label": "Bring it on!", "goto": "marae_scene.initiate_fight_marae"}, {"label": "Not yet!", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:896"
todo: 0
---
As you step into the boat and sail it out into the depths of the lake, you focus on trying to find Marae. After all, you need a good challenge. Thankfully, luck is with you and you soon find yourself pulling ashore at the lushly forested island where the nature goddess dwells. In response to your presence, Marae herself materializes from the vegetation, looking at you in a concerned manner.[if ((flag.PURE_MARAE_ENDGAME == 0))]

"*What brings you here, champion?* the deity gently asks you.

You let Marae know that you're looking for a challenge.

"*Very well, I deem you worthy to fight me. If you can manage to defeat me, you shall be rewarded greatly,*" she says.[else]

"*Are you ready for the challenge, champion?* the deity gently asks you.[/if][do flag PURE_MARAE_ENDGAME = 1]

<<<SCENE>>>
---
id: "marae_scene.visit_selector"
npc: "marae_scene"
image: "marae-second-encounter"
gates: []
effects: []
choices: [{"label": "Bring it on!", "goto": "marae_scene.initiate_fight_marae", "if": "((!(fn(\"marae_scene.canVisitNormal\"))) && (fn(\"marae_scene.canVisitPure\")))"}, {"label": "Not yet!", "goto": "@camp", "if": "((!(fn(\"marae_scene.canVisitNormal\"))) && (fn(\"marae_scene.canVisitPure\")))"}, {"label": "Fly Away", "goto": "marae_scene.marae_ii_fly_away", "if": "(((((!(fn(\"marae_scene.canVisitNormal\"))) && !(fn(\"marae_scene.canVisitPure\"))) && (fn(\"marae_scene.canVisitCor\"))) && !(((flag.CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE > 0) && fn(\"marae_scene.enoughPerks\")))) && (todo(\"player.canFly()\")))"}, {"label": "Stay", "goto": "marae_scene.marae_ii_stage_ii", "if": "((((!(fn(\"marae_scene.canVisitNormal\"))) && !(fn(\"marae_scene.canVisitPure\"))) && (fn(\"marae_scene.canVisitCor\"))) && !(((flag.CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE > 0) && fn(\"marae_scene.enoughPerks\"))))"}, {"label": "FIGHT!", "goto": "marae_scene.prompt_fight_marae2", "if": "((((!(fn(\"marae_scene.canVisitNormal\"))) && !(fn(\"marae_scene.canVisitPure\"))) && (fn(\"marae_scene.canVisitCor\"))) && !(((flag.CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE > 0) && fn(\"marae_scene.enoughPerks\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/MaraeScene.as:63"
todo: 1
---
[if (fn("marae_scene.canVisitNormal"))][do goto marae_scene.encounter_marae][else][if (fn("marae_scene.canVisitPure"))]As you step into the boat and sail it out into the depths of the lake, you focus on trying to find Marae. After all, you need a good challenge. Thankfully, luck is with you and you soon find yourself pulling ashore at the lushly forested island where the nature goddess dwells. In response to your presence, Marae herself materializes from the vegetation, looking at you in a concerned manner.[if ((flag.PURE_MARAE_ENDGAME == 0))]

"*What brings you here, champion?* the deity gently asks you.

You let Marae know that you're looking for a challenge.

"*Very well, I deem you worthy to fight me. If you can manage to defeat me, you shall be rewarded greatly,*" she says.[else]

"*Are you ready for the challenge, champion?* the deity gently asks you.[/if][do flag PURE_MARAE_ENDGAME = 1][else][if (fn("marae_scene.canVisitCor"))][if (((flag.CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE > 0) && fn("marae_scene.enoughPerks")))][do goto marae_scene.level3_marae_encounter][else][do flag CORRUPT_MARAE_FOLLOWUP_ENCOUNTER_STATE = 1]While rowing about the lake[if ((player.str > 70))] with ease[/if], a familiar island resolves itself in the center of the lake.  There's a familiar tree perched atop it, though the wriggling tentacles' silhouette against the sky are a cruel reminder that this island will no longer be the peaceful haven it once was.  [if ((player.cor < 33))]Knowing all too well what kinds of horrors await[else][if ((player.cor < 66))]Knowing all too well what kinds of sexual escapades lurk ahead[else]Worried about enjoying the pleasures of the island overmuch[/if][/if], you dip your oars into the water and yank the boat around.  Something "thunk"s off the bottom of the boat, making the wood shiver and spurring you to row with renewed vigor.  You churn the water with your frenzied rowing, but the island never seems to get any further away.   Frustrated by the definitive lack of progress, you fearfully peer over the edge of the old boat's hull.  "*Well, that explains it,*" you muse.

Squirming roots are crawling over the boat's underside.  They dig into every crease and crevice, binding the vessel tightly in place.  Just as you start to ponder swimming for the shore, the boat shifts, [if ((player.spe < 50))]dropping you flat on your ass[else]nearly dropping you flat on your ass before you catch yourself and sit down[/if].  The old dinghy's cutting through the water with amazing speed, leaving foot-high waves in its wake.  Marae's island grows larger with each passing second, almost taunting you with your inability to get away.   By now the root-like vines have crept over the gunwales, and they wriggle at you, seemingly in warning.  Getting in the water is definitely not a good idea right now.	The bone-chilling scrape of sand on wood grates at your ears.  You've arrived.  There's no point in putting off the inevitable.  You straighten up your [armor][if ((player.weaponName != "fists"))], adjust your [weapon],[/if] and step out of the boat onto the small, sandy beach that rings the island.  The tentacles that dragged your boat ashore are gone, leaving the well-used vessel in pristine condition, or as close as any such water-craft can be.  Looking up, you behold the monstrous, demonic-tree that sprouts from the island's apex.   It has no leaves, only small, teat-like protrusions that sprout from some of the 'branches', which in truth have more in common with tentacles than plant-life.  The squirming mass of sexual shrubbery stays in constant motion, and its intertwined tentacles occasionally bulge and flex as they spurt thick, jism-like sap over one-another.

You advance on the twisted, arboreal orgy with reluctant determination.  Marae wants you here, and there's no way back without dealing with the sex-intoxicated goddess.  Her long, languid moans make it easy to find her.  The delirious deity's arms are entwined through the roots of her trees while a green-patterned tentacle goes diving into the petal-lined entrance of her sloppy sex.  She cranes her neck back at the sound of your footfalls and asks, "*[if ((keyItem("Marae's Lethicite") >= 0))]Welcome back, sneak-thief.  What kind of [if (gender() != 2)]gentleman[else]lady[/if] is offered sex and then ransacks a god's soul?  Honestly, that right-right theeeeeree-oh yeah right there-is true depravity.*[else][if ((perk.MaraesGiftStud || perk.MaraesGiftFertility))]Hey there [name].  I didn't think I'd manage to snag you again so soon.  Are you enjoying my gifts?  I've been feeling kind of lonely without anyone around here to play with.</i>[else]Well, look who came back!  I thought you were too afraid of a good time to come up here and fuck around with little ol' Marae.   I was actually going to let you row away if you were too scared to come here.  No, don't even glance back now, I've changed my mind.</i>[/if][/if]"

Featureless white irises glare at you from the goddess' lust-lidded eyes.  She commands you, "*Come here.  It's time for a[if ((perk.MaraesGiftFertility || perk.MaraesGiftStud))]nother [/if] dose of Marae's tender affections.*"

[if (todo("player.canFly()"))]You don't think she's counted on your wings.  If you tried to fly you could probably get out of the reach of her tentacles in short order.[else]You don't see any escape! If you like, you can attempt to fight her, but really?[/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_girl_encounter"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:12"
todo: 1
---
[if ((flag.IZMA_ENCOUNTER_COUNTER == 0))][do flag IZMA_ENCOUNTER_COUNTER = 1][/if][if (!(status.SharkGirl))][do fx createStatusEffect("SharkGirl", 0, 0, 0, 0)][else][if (((statusv("SharkGirl", 1) >= 7) && (cockTotal() > 0)))][do goto shark_girl_scene.shark_bad_end][/if][/if]While rowing the boat across the lake you spy a shark fin heading your way.  Worried it might damage the small boat, you hastily row back to shore, jumping out of the boat.  The shark shows no signs of slowing, and the fin disappears just before coming ashore.  A grey blur bursts from the water and lands on the ground a few feet away from you.

It's a woman – a peculiarly corrupted woman, with shiny grey skin, silver hair, and a fin positioned between her shoulder blades. She's wearing some rather revealing black swimwear. The girl looks up at you and grins widely, showing rows of knife-like teeth. "*Wanna play? Heads up though, I play 'rough'!*"

You're fighting a shark girl![do combat SharkGirl]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_shark_girl_encounter"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:33"
todo: 1
---
Your boat is hit from the side and violently rocked, throwing you right into the water! As you look for your opponent you see an indistinct shape doing circle in the distance and closing in on you at high speed until its shape becomes clear, jaw wide with a toothy grin.

You are under attack by a shark girl![do combat UnderwaterSharkGirl]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_tigershark_girl_encounter"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:42"
todo: 1
---
Your boat is grabbed from the side and violently rocked throwing you right into the water! As you look for your opponent you see an indistinct shape doing circle in the distance and closing on you at high speed until its shape becomes clear, jaw wide with a toothy grin.

You are under attack by a tiger shark girl![do combat UnderwaterTigersharkGirl]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_shark_girls_pack_encounter"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:51"
todo: 1
---
As you row your boat through this ocean, something feels... off. You're not quite sure how to describe it[if (flag.SILLY_MODE_ENABLE_FLAG)] as a weird music start playing in background similar to "*Dun dun, dun dun, dun dun dun dun*"[/if]. You see several large fins rising out of the water ahead of you and before you can react your boat is hit by a powerful collision, sending you straight into the water. As you look around you see several shark girls as well as their alpha tiger shark circling you, grinning widely with. most likely, very bad intentions in store for you. This is gonna be a hard battle!

You are under attack by a shark girls pack![do combat UnderwaterSharkGirlsPack]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_win_choices"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Use Dick", "goto": "shark_girl_scene.sharkgirl_dick_fuck", "if": "(((player.lust >= 33) && (gender() > 0))) && ((!(isNaga()) && hasCock()))"}, {"label": "Dick (Naga)", "goto": "shark_girl_scene.sharkgirl_dick_naga", "if": "(((player.lust >= 33) && (gender() > 0))) && ((isNaga() && (cockThatFits(monster_analCapacity()) >= 0)))"}, {"label": "Pussy w/69", "goto": "shark_girl_scene.sharkgirl_sixty_nine", "if": "(((player.lust >= 33) && (gender() > 0))) && ((!(isNaga()) && hasVagina()))"}, {"label": "PussyOral(N)", "goto": "shark_girl_scene.sharkgirl_lesbo_naga", "if": "(((player.lust >= 33) && (gender() > 0))) && ((isNaga() && hasVagina()))"}, {"label": "Dildo Rape", "goto": "shark_girl_scene.shark_girl_gets_dildoed", "if": "(((player.lust >= 33) && (gender() > 0))) && ((hasVagina() && (keyItem(\"Deluxe Dildo\") >= 0)))"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:61"
todo: 0
---
[if ((monster.hp <= 0))]The shark-girl falls, clearly defeated.

[else]The shark-girl begins masturbating, giving up on dominating you.  The sight is truly entrancing.

[do stat lust += 15][/if][if (((player.lust >= 33) && (gender() > 0)))]Do you have your way with her or leave?[else][if ((gender() == 0))]You lack the required parts to fuck her.[else]You're not aroused enough to rape her.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_sex_menu"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "shark_girl_scene.sharkgirl_ocean_dick_fuck", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasCock())"}, {"label": "Sixty-nine", "goto": "shark_girl_scene.sharkgirl_ocean_sixty_nine", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:94"
todo: 0
---
Well, you could have fun with her[if (((player.lust >= 33) && (gender() > 0)))], so why not do this?[else][if ((gender() == 0))], but you're not in the mood.[else], but you can't figure out how exactly to do that.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_shark_win_choices"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "shark_girl_scene.sharkgirl_ocean_dick_fuck", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasCock())"}, {"label": "Sixty-nine", "goto": "shark_girl_scene.sharkgirl_ocean_sixty_nine", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:110"
todo: 0
---
The shark girl unable to fight further as she slowly lets the currents carry her.

Well, you could have fun with her[if (((player.lust >= 33) && (gender() > 0)))], so why not do this?[else][if ((gender() == 0))], but you're not in the mood.[else], but you can't figure out how exactly to do that.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_tiger_shark_win_choices"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "shark_girl_scene.sharkgirl_ocean_dick_fuck", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasCock())"}, {"label": "Sixty-nine", "goto": "shark_girl_scene.sharkgirl_ocean_sixty_nine", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:116"
todo: 0
---
The tiger shark girl unable to fight further as she slowly lets the currents carry her.

Well, you could have fun with her[if (((player.lust >= 33) && (gender() > 0)))], so why not do this?[else][if ((gender() == 0))], but you're not in the mood.[else], but you can't figure out how exactly to do that.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.ocean_sharkspack_win_choices"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "shark_girl_scene.sharkgirl_ocean_dick_fuck", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasCock())"}, {"label": "Sixty-nine", "goto": "shark_girl_scene.sharkgirl_ocean_sixty_nine", "if": "(((player.lust >= 33) && (gender() > 0))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:122"
todo: 0
---
The shark girl frenzy breaks formation before your might, leaving their weakest member behind.

Well, you could have fun with her[if (((player.lust >= 33) && (gender() > 0)))], so why not do this?[else][if ((gender() == 0))], but you're not in the mood.[else], but you can't figure out how exactly to do that.[/if][do goto @camp][/if]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_dick_fuck"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:130"
todo: 0
---
[do fx addStatusValue("SharkGirl", 1, 1)]You sneer at the fallen shark girl, making up your mind to have your way with her. You tear her bikini off as you whip out your [cock] and start to order, "*Get to i--!*" But you're cut short by the shark girl suddenly taking the entirety of your cock into her mouth, forcing it as deep into her mouth as possible. Quite a slutty creature, that's for sure. What surprises you more is that those sharp fangs of hers appear to be retractable, and she has a more human-like set hidden behind them.

[if ((gender() == 3))]While sucking you off, her hand steadily snakes its way between your legs. Without warning, she shoves three fingers into your [vag], pushing in and stretching the moist passage out.

[/if]You abruptly pull your cock from her mouth, causing the shark girl to gasp in surprise. She looks up at you, tears welling up in her eyes, "*Please let me finish! I need this!*" You smirk and order the shark girl onto her hands and knees. Her expression brightens and she obediently complies, getting down and raising her ass towards you. Taking a firm grip on her well-toned buttocks, you quickly shove your [cock] into her damp pussy and the shark girl squeals in excitement. You find yourself surprised by its texture; while it looks human enough on the outside, the inside is actually filled with strange feeler-like structures that wriggle and massage your cock as it pushes through.[if ((gender() == 3))]  The sensation is incredible, and you find yourself massaging your [breasts] and tweaking your [nipple]s in an attempt to bring your pleasure to even greater heights.[/if]

The shark girl cries out in orgasm, her pussy tightening as the feelers wrap around your cock. The pleasure drives you over the edge, and you pump your load of cum into her needy pussy, the feelers milking you for every drop you have. You pull out, satisfied, and as you turn to leave you see the shark girl rubbing cum into her cunt and winking at you.[do fx sexReward("saliva", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_dick_naga"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:145"
todo: 1
---
[do fx addStatusValue("SharkGirl", 1, 1)][if ((monster.lust >= todo("monster.maxOverLust()")))]You slither towards the furiously masturbating shark-girl. She lies on her back, desperately trying to relieve herself of her lust. She eyes you for a second, but her focus quickly returns to your own sex, moaning and sighing loudly. You admire the scene for a moment, but decide that she must be punished for her attempt to rape you.

[else]You slither towards the defeated shark-girl. She lies on her back, clearly weakend and in pain from the fight. You pity the poor girl for a moment, but you quickly remember that she just tried to rape you. Overcome by the need for revenge and the need to sate your lusts, you decide to punish her for her painful advances on you.

[/if]You grab the shark-girl by her hips and lift them up.  Before she can reach out to steady herself, you twist her around and thrust her front side into the ground.  She groans and makes a weak attempt to push herself back up, but her arms quickly give out under her weight and she falls back into the sand.  Your tail deftly snaps out and snatches the bikini she is wearing, and rips it off.  She looks back at you and gives an indignant "*hmph*" before laying her head back down, resigning herself to whatever fate you have planned for her.  Looking down at her pussy, you can see that it's grown moist with anticipation.  You have other plans for her, however, and you coil your tail around hers tightly and grab her hips in your hands.  She yelps in surprise as you lift her lower half up a bit, easily supporting her weight with your tail's considerable strength.  Her feet are still touching the ground, but her legs are not supporting her.  You lift her tail up a bit more, exposing her tight anus.  Your intentions dawn on her quickly, and you see her eyes begin to water.  "*No,*" she begs, "*not like that...*"  The tiniest of sobs escapes her, and you roll your eyes at the pitiful display.  You don't really want to see her cry, so you decide on something of a compromise.

Her soft crying ceases suspiciously quickly when you push her tail off to the side and uncoil your own, holding her in the same position with your arms. A bit annoyed that you let her manipulate you even after you defeated her, you are determined to take complete charge.  With a grunt you heft her up a bit, and bring the tip of your tail under her and up to her slick pussy.  You slide your scales up and down along her lips, coating your tail in her lubricant. You hear her voice her appreciation loudly, and see a wide smile come to her face.  Too wide, you think.  You continue your stroking as you pull her up, positioning her ass directly in front of your erect member. You quickly work your [$ desc('cock', cockThatFits(monster_analCapacity()))] into her tight anus, and she turns back towards you, yelling in anger and surprise. Your tail quickly pulls away from her dripping pussy, and ignoring her protests, you turn it and thrust deep into her wide cunt.  Her shouting begins to lose coherency and devolves back into loud grunts and moans as pleasure starts to overtake her; her face contorts as she adjusts to the new feelings.  You slam into her ass again and again, thrusting your hips against her and pulling her back into you in a quickening rhythm, all the while pumping her widening pussy with your tail, pushing deeper into it each time, probing the sides with the thin tip.  Her ass is amazingly tight; clearly you are introducing her to something new.  By the look on her face, you can tell she's enjoying it much more than she thought she would.

You keep up the motion, pushing deeper into her with each thrust of your [$ desc('cock', cockThatFits(monster_analCapacity()))] and tail.  The widening circumference of your tapered tail spreads her already loose vagina until you're sure it will gape when you pull out. You're amazed at how deep she is able to take you, but never more so than when your tail begins to bump against the ground through her belly.  Her moans grow louder beneath you, and you find that the pleasure building in your own [$ desc('cock', cockThatFits(monster_analCapacity()))] is rapidly bringing you towards your own climax.  You thrust into her one final time and hold her ass against you, pushing your tail in as far as it will go.  As you fill her ass with your load of hot cum, you see her eyes roll back and her mouth open wide as she reaches orgasm.  She pushes back against you now, using her arms for leverage, before finally going limp beneath you.  When your member begins to soften, you pull it and your tail out of her, and leave her in a tired heap in the sand.  You think you notice a sly smile creep to her face as she looks back at you just before she blacks out.  You slither off, shaking your head at the thought of the slutty creature.[do fx sexReward("no", "Dick")][do stat sens += -(1)][if ((player.cor < 33))][do stat cor += 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_ocean_dick_fuck"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:161"
todo: 0
---
You sneer at the defeated [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl, making up your mind to have your way with her. You grab her by the tail, swim back to your boat and forcefully pull her out of the water dropping her flat on the wood floor.

"*Ow that hurt.*"You tear her bikini off as you whip out your [cock] and start to order, "*Get to i—!*" But you’re cut short by the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl suddenly taking the entirety of your cock into her mouth, forcing it as deep into her mouth as possible. Quite a slutty creature, that’s for sure. What surprises you more is that those sharp fangs of hers appear to be retractable, and she has a more human-like set hidden behind them.

[if (hasVagina())]While sucking you off, her hand steadily snakes its way between your legs. Without warning, she shoves three fingers into your loose cunt, pushing in and stretching the moist passage out.

[/if]You abruptly pull your cock from her mouth, causing the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl to gasp in surprise. She looks up at you, tears welling up in her eyes, "*Please let me finish! I need this!*" You smirk and order the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl onto her hands and knees. Her expression brightens and she obediently complies, getting down and raising her ass towards you. Taking a firm grip on her well-toned buttocks, you quickly shove your [cock] into her damp pussy and the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl squeals in excitement. You find yourself surprised by its texture; while it looks human enough on the outside, the inside is actually filled with strange feeler-like structures that wriggle and massage your cock as it pushes through.[if (hasBreasts())] The sensation is incredible, and you find yourself massaging your [breasts] and tweaking your [nipple]s in an attempt to bring your pleasure to even greater heights.[/if]

The [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl cries out in orgasm, her pussy tightening as the feelers wrap around your cock. The pleasure drives you over the edge, and you pump your load of cum into her needy pussy, the feelers milking you for every drop you have. You pull out, satisfied, then grab the shark slut and dump her back in the water as you ready to leave.

[do goto @camp][do fx sexReward("no", "Dick")][do stat sens += -(1)]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_sixty_nine"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:186"
todo: 0
---
Making up your mind to rape the shark girl, you remove your [armor] and approach the slut before taking a firm grip on her silver hair. "*You know what to do, bitch,*" you sneer, pulling her head into your damp cunt. The shark girl needs no encouragement, eagerly probing your pussy with her long tongue[if ((gender() == 2))], pulling out every few minutes to lick your [clit].[/if][if ((gender() == 3))]. You remind her not to neglect your [cock], and the shark girl responds by thoroughly licking your hard erection and sucking at your [balls].[/if]

You shove the shark girl down onto the ground and quickly plant your crotch on her face, ordering the shark girl to continue. She complies enthusiastically, licking with a greater intensity and clearly loving the sensation of being dominated. You have to admit, you are enjoying your role as master.

To reward your little slut for her efforts, your hand reaches back between her legs and slips under her skimpy black thong. You get to work fingering her moist cunt and you soon hear a series of muffled moans coming from beneath your legs. But she's smart enough to know not to stop licking, and you smirk at the effect you're having on the shark girl.  A cute little cry escapes from your little slave's mouth, and you pull your hand from her cunt before licking her sweet juices from your fingers. Shortly after, you cry out in orgasm[if ((gender() == 2))], juices spraying from your sex and coating the girl's face.[else] and stand up, gripping your [cock] and splattering thick jets of cum onto her face.[/if]  The shark slut licks up your fluids hungrily.

Thoroughly satisfied, you leave the shark girl on the ground covered in your fluids and depart for your camp.[do fx sexReward("saliva", "Vaginal")][do stat sens += -(1)][if ((player.cor < 33))][do stat cor += 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_lesbo_naga"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:208"
todo: 0
---
The shark-girl reels and trips, falling onto her back.  You slide quickly towards her as she sits up, bringing a look of sheer terror to her face.  Clearly she is not accustomed to being 'prey' in any sense of the word.  You decide to change that.  Grabbing her by the shoulders, you push her back down a bit.  Clearly weakened by the fight, she goes limp in your hands, still scared and shaking ever so slightly with fear, but unable to resist.  You take a moment to admire the smooth curves of her body and meditate on how fine a catch you have before you.

The shark-girl begins to stir slightly under you, and you hear a slight annoyance with the delay beneath the obvious fear as she stammers out, "*W-what are you waiting for?*"  A smile nearly creeps to your face as you muse over her demanding attitude toward someone who just defeated her. Instead, you snap your head up and lock your gaze to her eyes, maintaining a fearsomely expressionless look.  She quickly winces back, clearly expecting something painful to come from you.  After a moment of being frozen in terror, she slowly turns her head back to you.  Her anger is more palpable this time as she says, "*Well, get on with whatever it is you're doing!*"  She opens her eyes, and looks to yours expectantly.  You enjoy the show of her face turning strangely from an expression of anger and fear to one of total confusion as her thoughts begin to cloud, draining as your hypnotizing gaze affects her mind.  She weakly begins, "*Why... what are you...*" but she's unable to complete her sentence or break your spell over her.  Her questions trail off quietly, and her face loses expression, but maintains a blank, slack-jawed stare back at you.  Her muscles relax and you see her limbs slowly go limp as her body seems to forget the situation it's in.

You lower her gently back down to the ground, keeping up your expressionless, insistent stare.  You slowly move your hand towards her breasts along her rough skin, and trace one of her nipples lightly with your outstretched finger.  Every bit of her face save for her empty eyes betray the lust building within her body, though she makes no move to relieve herself of it.  You lean down and grab her arm by the wrist, and are glad to see her eyes following yours on their own.  Placing her hand beneath her bikini on her own quickly slickening sex, you slip a few of her fingers inside and guide her hand into a slow rocking motion.  As you begin to speed up the pace, her body seems to take note and moves on its own.  You remove your hand, and she is very soon sighing and moaning with uninhibited pleasure.  You watch her as her masturbation grows less and less mechanical and her hand grows swifter.  Pleased to be the one to cause her vocalizations, you find your own hands parting the folds of your [vag]. You slowly slide up her side, your [allbreasts] rubbing against her body, stimulated by her rough skin.  Eventually your head is over and slightly behind hers, forcing her to tilt her own head back to maintain your mutual stare.  All the while, she has been pumping more and more of her hand into her loose cunt and moaning rather loudly.  This, along with her blank stare, makes for an odd but arousing sight.

You raise up from her and move your [vag] close to her face.  She doesn't appear to notice this or take the hint.  At first, you are angered by her thoughtless insolence, but you then remember that you are the one bringing that about.  You point towards your vagina with one hand and reach close to her ear with the other.  As you snap your fingers, she immediately acts as you wish, pushing her face roughly into your crotch and rolling her eyes up in their sockets to maintain eye contact.  Her long tongue slips inside your [vag], the sensation of it pushing far into your depths arousing you and making the pleasurable heat in your sex grow almost unbearable.  You reach behind her head and grind her face into you hard, muffling her moans, though they are soon replaced by your own.  You push her into you, thinking only of how deeply she is able to stimulate you and the pleasure the mindless shark-girl is bringing you.  You feel almost as though you are floating, and you want to stay like this forever, wishing the heat inside you would never stop building.  As you approach your climax, her moans into you grow louder, signaling hers.  The thought is too much and it pushes you over the edge; clenching the shark-girl's face into your [vag] you are drawn to orgasm as she is beneath you.  You cry out loudly and she gives a final grunt into your scaly tail.

Pleasure robbing you of thought, you look up, breaking your spell over the shark-girl.  Quickly realizing your mistake, you glance back down to see her paralyzed with confusion, apparently having been dropped back into her own body during her orgasm.  She doesn't dare to move a muscle, her hand still inside her bikini and her mouth still pressed to your [vag].  You smile down at her, and she smiles a shier, more confused smile back at you for a moment before shaking her head and pulling her hand out.  You giggle as she struggles awkwardly to get out from beneath your coils.  She finally does, and begins to stagger back towards the water.  You head back to camp, feeling satisfied with the encounter.[do fx sexReward("saliva", "Vaginal")][do stat sens += -(1)][if ((player.cor < 33))][do stat cor += 1][/if][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkgirl_ocean_sixty_nine"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:221"
todo: 0
---
Making up your mind to rape the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl, you remove your [armor] and approach the slut before taking a firm grip on her silver hair. "*You know what to do, bitch,*" you sneer, pulling her head into your damp cunt. The [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl needs no encouragement, eagerly probing your pussy with her long tongue[if ((gender() == 3))]. You remind her not to neglect your [cock], and the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl responds by thoroughly licking your hard erection and sucking at your [balls].[/if][if ((gender() == 2))], pulling out every few minutes to lick your [clit].[/if]

To reward your little slut for her efforts, your hand reaches back between her legs and slips under her skimpy black thong. You get to work fingering her moist cunt and you soon hear a series of muffled moans coming from beneath your legs. But she’s smart enough to know not to stop licking, and you smirk at the effect you’re having on the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl. A cute little cry escapes from your little slave’s mouth, and you pull your hand from her cunt before licking her sweet juices from your fingers. Shortly after, you cry out in orgasm[if ((gender() == 3))] and stand up, gripping your [cock] and splattering thick jets of cum onto her face. The shark slut licks up your fluids hungrily.[/if][if ((gender() == 2))], juices spraying from your sex and coating the girl’s face. The shark slut licks up your fluids hungrily.[/if]

Thoroughly satisfied, you pick up and dump the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if]shark girl back in the water before departing for your camp.

[do goto @camp][do fx sexReward("saliva")][do stat sens += -(1)]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_bad_end"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: "shark_girl_scene.shark_bad_end2"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:249"
todo: 0
---
Several weeks pass by and you once again find yourself at the lake, your loins aching for another shark girl to swim by. Just thinking of their incredible sexual organs and the sense of domination you get from them makes you feel aroused. Sadly though, there's no sign of one, so you instead decide to take a nap.

You're awoken a short time later by something warm wriggling around inside your mouth. Your eyes pop open, worried that you might've swallowed a bug or something. However, when your vision swims back into focus, you become quite aware that it is actually someone's tongue probing around your mouth. It seems to be a young shark girl in her early teens, judging by her modest measurements and short stature. She pulls her head back and grins at you before exclaiming, "*Hi, daddy!*" You raise an eyebrow at that. Then you turn and you see several more teenage shark girls, each pinning your arms and legs down.

They are surprisingly strong given their stature, and even a Minotaur would have trouble prying them all off. Combined with a strong wave of arousal flooding your body, you find it rather hard to focus on anything. They must've funnelled a few Lust Drafts down your throat while you were sleeping.

"*Wh-what's going on?*" you ask, your voice shifting between arousal and fear. The young girl straddling your chest giggles while drawing circles on your skin with her finger, "*Aw daddy, don't be scared. You're gonna play with your kids! Doesn't that sound fun?*" Another adds, "*Since you seem to love knocking up us shark girls, we figured you'd like to make a living out of it...*" Your eyes widen slightly and you ask her, "*What do you mean by that?*"

The girls look at each other and grin before the one straddling you pulls out an odd-looking Shark's Tooth. "*Oh you'll see. Open wide...!*"

<<<SCENE>>>
---
id: "shark_girl_scene.shark_bad_end2"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:261"
todo: 0
---
Several months and mutations later...

You plunge your cock into yet another shark girl, the third one in the past hour, and finger two others at the same time. You've been fucking without stop for weeks now. Ever since you were morphed into a shark man, sex is almost the only thing you can think about. At one point you recalled that you had a name, and you vaguely remember having to do something important... Not as important as this, though. Not as important as breeding your harem.

"*My, he's... certainly a virile creature, isn't he?*" a tiger shark asks, taking a seat on a nearby rock. Another shark girl chuckles in response, "*Oh I know. Our numbers have practically doubled because of him.*" She gestures to several heavily pregnant shark girls lazing on the sands, caressing their bumps happily.

"*Wow. When I heard rumors of your pack getting a new male, I had to check it out for myself. But I didn't think he'd be anything like this...*" the tiger shark says, rubbing her own genitalia. You blow your load inside the shark girl before pausing a moment to catch your breath, your quad of cantaloupe-sized balls churning with more cum. You look up, ready to start on another girl, and catch sight of a human moving across the shoreline. A grin spreads across your face at the sight and you direct the girls' attention to the lone human.

"*Fresh meat!*"[do fx gameOver()]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_loss_rape"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Vagina", "goto": "shark_girl_scene.shark_loss_rape__vag_f", "if": "(!((gender() == 0))) && (hasVagina())"}, {"label": "Dick", "goto": "shark_girl_scene.shark_loss_rape__dick_f", "if": "(!((gender() == 0))) && (hasCock())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:273"
todo: 0
---
[if ((gender() == 0))]You slump down in defeat, too [if ((player.hp < 1))]hurt [else]horny [/if]to fight on.

The shark girl does a little victory dance, swaying her hips to and fro before moving over to you. She quickly removes your [armor], but her smile fades to a blank expression when she notices you lack any genitalia. "*What the...*" she mumbles, poking you in the groin. Finding you completely useless, she growls in frustration and stomps on your face in anger. The sudden pain makes you pass out.[do goto @camp][do fx addCurse("tou", 2, 2)][else]You're gonna make the girl happy. Which part will you use for such an important task?

[/if]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_loss_ocean_rape"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:338"
todo: 1
---
Defeated, you pathetically try to swim back to the boat but the [if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]tiger [/if][if (!(todo("player.canSwimUnderwater()")))], forcefully feeding you a strange kelp in the process. Somehow thanks to the aquatic plant you manage to breath underwater[/if].

"*I will be loud and clear with you [if (hasCock())]boy[else]lass[/if].

You’re going to satisfy my needs, because if you don’t I will rip a huge chunk out of you!*"

She flashes her teeth to make her statement and you nod right away in understanding, she ain’t bloody kidding!

shark girl is faster than you. She grabs your leg and pulls you into the depths[if ((flag.SHARK_OR_TIGERSHARK_GIRL == 2))]You see her dong harden before you as she grabs your head and forcefully pulls it down to the level of her crotch.

"*Suck it!!!*"

You hurry and get to the task shoving the entire monster in. The shark girl seems to enjoy your eager effort but the moment you relent she swiftly grabs hold of your head and jam it back on her cock.

"*I didn't give you permission to stop! Keep at it or I’m going to tear you a new hole to shove my big boy in!*"

Somehow her dominance turns you on and while at first you were reluctant to do this you now eagerly suck her cock off for all it’s worth. The tiger shark girl skull fucks you until she finally achieves satisfaction. Without warning, your throat is flooded with a torrent of salty tigershark cum and bulges from the sheer size of the load.

The tiger shark girl, satisfied, pulls your head off of her dick and carries you back to your boat.

"*Come back anytime you want to get raped again, bitch. I need more cumbuckets like you to empty my load.*"

[do fx sexReward("cum", "Lips")][else]She swiftly grabs hold of your hairs and pull you down to her nethers.

"*[if (hasCock())]You’re way too pathetic to get any decent fertilisation from. [/if]Lick my cunt and fast!*"

You hurry and get to the task, shoving your tongue into her slit. The shark girl seems to enjoy your eager effort but the moment you relent she swiftly grabs hold of your head and jams it back on her pussy.

"*Who said you had right to stop?! I don’t care if you're tired, you're going to fully get me off or it'll go bad for you.*"

Somehow her dominance turns you on and while at first you were reluctant to do this, you now eagerly use your mouth to create a seal around her cunt. The shark girl moans in delight as you give it your all to properly get her off. She screams in extasy as the taste of salty girlcum floods your mouth. Knowing better than to disappoint her you drink it all in.

The shark girl, satisfied, pulls your head off her cunt and carries you back to your boat.

"*Come back anytime you want to get raped again, bitch. I need more sluts like you to lick my cunt.*"

[do fx sexReward("vaginalFluids", "Lips")][/if]She swims back into the depths, leaving you dazed to rest in your boat.

[do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.sharkspack_loss_ocean_rape"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:373"
todo: 1
---
Unable to fight further, you watch in horror as the shark girls circling you close in, grabbing you from all sides.

"*Get that fresh meat, girls!*"

Before you know it, you have one using your head as a seat while the others are using your hands and feet as makeshift dildos, your crotch being used by the tiger shark alpha as a tribute. [if (todo("player.canSwimUnderwater()"))][else]One of them force-feeds you some kind of algae and for some reason you manage to breathe. Well, at least you won’t drown while being raped. [/if]You feel the orgasm of the shark girls come way before yours as their cunts squeeze and drench your limbs in somewhat slimy waters.

"*Mark that piece of meat with cum, girls!*"

The other girls join in and squirt all over you, covering you in shark girl cum. Finally, you feel the tigershark cuming along with you, filling [if (hasVagina())][if (hasCock())]your pussy and hers with[else]your needy pussy full of her[/if][else]her pussy with your[/if] cum. You doze off in a content sleep while being carried away by the waves.

You wake up in your boat with your equipment piled next to you. Thankfully, the sharks didn't feel like keeping you as their plaything.

[if (hasCock())][do fx sexReward("vaginalFluids", "Dick")][/if][if (hasVagina())][do fx sexReward("cum", "Vaginal")][/if][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_girl_gets_dildoed"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:389"
todo: 1
---
You grin from ear to ear, revealing enough teeth to make even the defeated shark-girl shiver.  Advancing upon the prone monster-woman, you [if ((player.weaponName != "fists"))]put away your [weapon] and [/if]draw out a glistening pink dildo from your pouches, as if it were a weapon.   She looks up at you, at once knowing your intent.  [if ((monster.lust >= todo("monster.maxOverLust()")))]Her legs spread invitingly wide and she tears off her bikini bottom in a lusty frenzy.  You hold the dildo over her and give it a tiny squeeze, wringing out a few drops of pink fluid from the special dildo.  They land on her exposed cunt and in seconds she's writhing underneath you, humping the air.[else]She holds her legs together defiantly, but you pry them open, tear off her bikini bottom and expose her bald nether-lips.   You hold the dildo over her and squeeze, squirting a gush of pink fluid onto her exposed cunt.  The effect is immediate, and in moments she's humping the air and wet with her own fluids.[/if]

'*What a wonderful toy*,' you muse as you kneel between your [if ((player.cor > 50))]latest [/if]victim's legs, inhaling her scent.  It smells surprisingly salty, reminding you of the sea.   Sand-papery skin brushes against your ankle.  You don't even have to look down to recognize the feeling of her tail curling around your leg and thigh.  Before she can use it to her advantage, you gently part her outer folds with one hand and insert the artificial member with the other.  The shark-girl's tail immediately drops away as her body shivers and relaxes, barely managing a few twitches.

The sea-smell from her groin intensifies and you feel the dildo bloat up in your hand.  She's orgasmed already!

You slap her left ass-cheek hard, the rough texture of her skin giving the perfect *crack* of skin on skin as you scold her, "*You're not supposed to cum so hard!  Now you're really going to get stretched, skank!*"

The aquatic monster-woman whimpers, feeling herself getting stretched wider and wider by the growing toy.   Intent on punishing her for trying to rape you AND for cumming too soon, you grab the dildo in a double-handed grip and force it in to the hilt.   Her tail flops and thrashes as the dildo sinks in until you bottom out.  She flops about like a dying fish, though perhaps the only thing about her 'dying' is a few brain cells from the bliss her cunny's feeling.  Satisfied with the degree of penetration, you grab it around the base and yank back on it, struggling with how tightly it's lodged in her cunt.

You wiggle it back and forth, working it partway out before ramming it back in.  Moaning and rocking underneath you, the shark-girl's eyes cross as she tries to fuck your hands.  Both her hands climb up under the thin black fabric of her top and wrap around her modest breasts, squeezing and caressing them.  She gasps when her fingers find her nipples, and starts drooling down her chin.

Her salty pussy clamps down hard, but the slick juices pouring from her hole makes it easier and easier to work the bloated sex-toy in and out of her love-hole.   Tired of the slut's moans and gasps of pleasure, you decide to finish her off.   You pull the dildo out, and let out a gasp of surprise when her twitching cunt gapes open obscenely, allowing you to see the entire depth of her love-tunnel, all the way to her cervix.   She groans at the sudden loss of sensation, but before she has a chance to jam a finger into her needy hole, you squeeze the perverted toy HARD, wringing a thick gush of pinkish fluid directly into her baby-maker.

You plunge the jiggling sex-toy back into her stretched cunt, pistoning the fluid directly into her womb and setting off an orgiastic cry with enough volume to make you cringe.  She trembles madly and you have to sit down on her tail to keep the tip of it from cracking you upside your head.  The dildo in your hands puffs up wider and wider until it pops itself out, exposing the pink-coated inner flesh of the shark-woman's cunt.  You can watch the muscles rippling and squeezing, though thanks to her stretching, you don't think she'll be able to squeeze anything smaller than a minotaur.  After a few more seconds her body goes still, save for the occasional twitch, and you realize she's passed out.

Damn that was hot!  You'll need to sate yourself once you get back to camp for sure.  Maybe you should give this dildo a whirl?  It still smells of your victim.[do stat lust += ((20 + (player.lib / 5)) + (player.cor / 10))][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_loss_rape__vag_f"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:295"
todo: 0
---
You slump down in defeat, too [if ((player.hp < 1))]hurt [else]horny [/if]to fight on.

The shark girl giggles and moves over to you, tugging at your [armor]  impatiently. Her tail swishes around and smacks your [ass]. "*You're gonna make me very happy, you hear? Otherwise...*" she opens her mouth wide and you see her fangs glinting menacingly in the light. You gulp hard and nod, bringing a smile from the shark girl.

Wasting no time, she removes her skimpy swimwear and your own gear.  [if ((gender() == 3))]Seeing your [cock] puts a smile on the shark girl's face as she takes a firm grip on your erection. "*Well, you're just full of surprises, aren't you? Maybe I'll give this bad boy a whirl sometime. For now though...*"  [/if]Her gaze drifts over to your [vag] and she licks her lips in delight. "*Now that's what I'm looking for! Tell you what dear, you get me wet and I might just give you some pleasure too.*"

She roughly grabs you by the hair and pulls your face into her drooling cunt, your tongue instinctively probing into her. "*Mmm... don't you dare stop licking you dumb bitch, if you know what's good for you,*" she orders. You reply by speeding up your tongue work. You're a little ashamed to admit it, but her dominant command makes you feel rather hot and bothered.

The shark girl eventually sighs happily and relaxes her grip on your hair, pulling your head away a few inches. "*Not bad bitch, not bad. Now get on your back.*" You obey your mistress's command and flop onto your back. A sense of joy fills you as she positions her crotch in front of your face and moves her own head between your legs. You quickly resume eating her out, and this time she joins in the feast. It's not too long before the two of you orgasm, spraying girl-cum onto each other's faces.

The shark girl stands to leave and winks at you before diving back into the water. You eventually pass out from the exertion.[do fx sexReward("vaginalFluids", "Dick")][if ((player.cor < 30))][do stat cor += 1][/if][do fx addCurse("int", 2, 2)][do goto @camp]

<<<SCENE>>>
---
id: "shark_girl_scene.shark_loss_rape__dick_f"
npc: "shark_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Boat/SharkGirlScene.as:318"
todo: 0
---
You slump down in defeat, too [if ((player.hp < 1))]hurt [else]horny [/if]to fight on.

You feel the shark girl's bare foot press against your chest and she roughly pushes you onto your back. "*Oh man, I can't even remember the last time I had an actual man...*" the shark girl says, pulling your pants down to your ankles. Seeing your stiff erection, your opponent smirks and wets her lips before taking your entire [cock] into her mouth. The feeling is heavenly, her long tongue slithering around your shaft.

But before you can begin to really enjoy it, she pulls her head away, visible strands of saliva still linking her mouth and your [cock]. The shark girl quickly maneuvers herself so that she's straddling your cock and presses herself down, the two of you gasping sharply from the sensation. "*Hmm, good boy... You make me cum first, and I won't bite you. Deal?*" You nod, though given that peculiar feelers inside her cunt are massaging your cock, you don't know how long you can really hold out.

The shark girl has no such qualms and rides you like a mechanical bull, hammering up and down your [cock] with incredible speed. It certainly feels nice, but the rough nature of the ride also certainly hurts. You'll be walking funny for a while after this, that's for sure.

Eventually, her vagina clamps down on your cock and she cries out in orgasm. You grunt loudly and cum a few seconds after, pumping your seed into her womb. The shark girl leans over and plants a tiny kiss on your lips. "*Good boy. I'll be sure to see you again*". She gets up again and you watch her re-enter the water before you pass out.[do fx sexReward("no", "Dick")][do fx addCurse("sen", 1, 2)][if ((player.cor < 30))][do stat cor += 1][/if][do goto @camp]
