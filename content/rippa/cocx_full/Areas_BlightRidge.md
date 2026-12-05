<<<PACK>>>
<<<SCENE>>>
---
id: "demon_scene.mino_incubus_encounter"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:24"
todo: 0
---
As you wander in the ravine, from behind one of trees ahead comes out a purple skinned person covered in fur.  When he approaches closer, you can clearly see his horse dick hangging free.  Looks like this minotaur went to the dark side of Mareth.  "*Tasty soul in you I can feel.  Give it to me!*" he directly command with a manly voice.  Look like there is no way around it, you ready your [weapon] for the fight.[do combat MinoIncubus]

<<<SCENE>>>
---
id: "demon_scene.defeat_mino_incubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "demon_scene.kill_demon", "if": "((monster.hp < 1))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:31"
todo: 1
---
You smile in satisfaction as the mino incubus collapses, unable to continue fighting.

<<<SCENE>>>
---
id: "demon_scene.incubus_encounter"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:42"
todo: 0
---
As you wander in the ridge, from behind one of trees ahead comes out a purple skinned person.  To be more precise, a male person.  When he approaches closer, you can clearly see his dick hanging free.  "*I can feel tasty soul in you.  Give it to me!*" he directly command with a manly voice.  Look like there is no way around it, you ready your [weapon] for the fight.[do combat Incubus]

<<<SCENE>>>
---
id: "demon_scene.defeat_incubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "demon_scene.kill_demon", "if": "((monster.hp < 1))"}, {"label": "Leave", "goto": "@camp"}, {"label": "M. Fuck", "goto": "demon_scene.incubus_gets_raped_by_male", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "F. Fuck", "goto": "demon_scene.incubus_gets_raped_by_female", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Service Him", "goto": "demon_scene.give_incubus_oral", "if": "((player.lust >= 33))"}, {"label": "Catch Anal", "goto": "factory.do_ride_incubus_anally", "if": "((player.lust >= 33))"}, {"label": "L.Paizuri", "goto": "demon_scene.lusty_paizuri", "if": "((player.lust >= 33)) && (((hasVagina() && (biggestTitSize() >= 4)) && ((player.armor == \"LMARMOR\") || (player.armor == \"S_ARMOR\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:49"
todo: 0
---
You smile in satisfaction as the incubus collapses, unable to continue fighting.[if ((player.lust >= 33))]
Now would be the perfect opportunity to taste the fruits of his sex-ready form...[pg]Do you fuck him?[else]You're not aroused enough to rape him.[/if]

<<<SCENE>>>
---
id: "demon_scene.lusty_paizuri"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:70"
todo: 8
---
You make sure [themonster] is comfortably lying down, [monster his] [monster cockshort] exposed to the air[if ((monster.lust < (todo("monster.maxLust()") * 0.5)))], soft and not yet ready.  You purr throatily as you touch the burgeoning boner, tracing your thumb across the sensitive urethral bulge.  It pulses slowly at your touch, and the base begins to fill with blood, thickening against your palm.  You splay your remaining fingers just under the [monster cockhead], tickling around the glans until that too is flooding with blood, expanding under your caresses until it slowly lifts away from [monster his] abdomen.[else][if ((monster.lust < todo("monster.maxOverLust()")))], nicely turgid but quite ready to feel the sensuous pleasure of your girls' tight squeeze.  You lean over the defeated foe and kiss the rod just under the [monster cockhead], smiling when it expands under your slow kisses.  Your fingers move up to play with the sensitive, urethral bulge that runs along the underside, and in no time, [themonster] is hard as a rock, so ready that [monster his] member is lifting up on its own.[else], bouncing with each beat of [monster his] heart, thick beads of pre dribbling from [monster his] tip as you bat [monster his] hands away before [monster he] can waste the load [monster he]'s saved up for you.[/if][/if][pg]Your own moistness has risen to uncomfortable levels, and the sticky seal of your g-string's curvy front panel slips oh-so-slightly across your hot, hard clitty, something that makes your [legs] weak and your arms quake.  The leather fold on the front of your undergarments is so slippery that each movement has it shifting and shuffling across your nethers, a tiny bit at a time.  Already, you have your [butt] up in the air, shaking it back and forth for more of the delicious friction.  The motion only exacerbates the jiggling your [chest] are doing inside their tight containment.  [Themonster]'s head tilts up to watch, an unashamedly lusty look overtaking [monster his] features as [monster he] enjoys the inadvertent show you're giving.[pg]"*Such lascivious behavior!  I'll have to make sure you're thoroughly purified,*" you state matter-of-factly with a feigned serious look on your blushing [face].  To put proof to your taunt, you grab the throbbing shaft by the base and aim it straight up, dropping your [chest] down on either side.  The slippery, self-lubricating leather that joins the cups of your sexy, chainmail bra together loops over the top of the [monster cockshort] to properly restrain it, pinned in the slick, sweaty valley you call your cleavage.  It thrums happily against your [skin] when you compress the jiggly flesh around it, leaning down to let it feel pleasure that rivals any pussy, no matter how wet or skilled.[pg]You smile at your defeated foe as you begin to bob over [monster him], and you find more words coming from your lips without meaning to speak.  "*That's better.  You really shouldn't go around trying to fuck everyone like that!  Pussies are [if (!(todo("player.hasVirginVagina()")))]a gift too fine for a selfish brute like you[else]sacred and to be shared only with a cherished loved one[/if]!  Now, I'm going to squeeze all the impure thoughts out of you through your cock, so you just lie there and focus on letting them out all over my breasts.*"[pg][Themonster] nods solemnly while [monster his] eyes half-cross from pleasure.  You bottom out around [monster his] base[if (todo("monster.hasBalls()"))] and fondle [monster his] balls one-handed, squeezing the virile orbs to try and coax more of [monster his] dirty, perverted thoughts to distill into salty seed[else] and stroke [monster his] taint, even brushing close to [monster his] asshole to try and coax more of [monster his] dirty, perverted thoughts to distill into salty seed[/if].  A startled moan slips out of [monster his] lips, but you're just getting warmed up.  You dive down onto [monster his] [monster cockshort], taking the [monster cockhead] straight into your mouth with a smooth gulp.[if ((monster_cockArea(0) >= 80))]  It's so big and strong that it pushes right into your throat, stretching out your neck in the shape of the intruding cock.[/if]  The strong, pulsing cock feels so good inside your mouth, like it belongs there, and you can't help but think that you're doing a good deed by helping [themonster] empty every last perverse desire onto your purifying breasts.[pg]Up and down, up and down, you slide across the expansive member with unhurried, slow strokes, each time making your [chest] bounce beautifully.  Your [nipples] are so hard[if ((hasFuckableNipples() || (lactationQ() >= 100)))], dripping,[/if] and sensitive, scraping around the nebulous inner lining of your bikini and occasionally catching on the metal that feels even warmer than normal.  Behind you, your [butt] is bouncing happily to the rhythm your corruption-devouring breasts have set, the thong digging tightly into your [vagina] in the most exquisite way.  You feel so hot and sensual, but still secure in the knowledge that you won't have to worry about such a creature ravaging your [if (todo("player.hasVirginVagina()"))]maidenhead[else]sloppy gash[/if].  Still, you're not sure how much hotter you can get before you're cumming all over your g-string, letting your own dark thoughts seep into your magical underwear.[pg]Below you, [themonster] is moaning out loud and roughly thrusting [monster his] hips to meet your every motion, their tip expanding slightly in your mouth as [monster his] passion mounts.  You pull back[if ((monster_cockArea(0) >= 80))] with a messy cough to clear your throat[/if] and tease, "*Oh, you're going to cum already, aren't you?  Well, go ahead then.*"  You pump your [chest] faster against the twitching rod and smile when a thick bead of pre sloughs off into your squishy boobs, smearing across your [skin].  You kiss it, licking the dollop that slips out of the dilating cum-slit before commanding, "*Cum for me, [$ todo("monster.mf('boy', 'girl')")].  Let it allll out.*"[pg][Themonster] groans and shakes[if (todo("monster.hasBalls()"))], [monster his] balls pumping and bouncing in [monster his] sack[/if], [monster his] urethra swollen with the heavy load about to explode out of it.  "*Drain out all that nasty jizz,*" you quip as you bottom your breasts down on [monster him] and slurp the quivering cock-head into your sperm-hungry lips.  Salty warmth fires in a long rope into your well-prepared mouth and over your tongue.  The blissed out look on your captive foe's face combined with the feel of [monster him] giving up all [monster his] naughty thoughts thanks to your cleavage gets you so fucking hot that your [hips] begin to shake spastically.[pg]You do your best to hold on to the pumping cock while it fires spastic ropes into your mouth, but the way your undies are digging into your [vagina] and grinding across your [clit], you simply lack the control to keep it up.  You throw back your head and cry out ecstatically, taking the next ejaculation in a long line across your cheek, up your nose, and onto your forehead.  Again and again, long ropes of tainted jizz spatter all over your face, dripping messily over the exposed tops of your teats.  You lick your lips while you cream the inside of your [armor] with girlish love-goo, feeling such immense pleasure at letting your own impure desires out into the armor.  More jets, weaker than the early ones, crest from the bouncing cock-tip to fall weakly over your well-slicked mammaries.[pg]You seize [themonster] by [monster his] base and jerk [monster him] off with quick, sharp little strokes, commanding, "*All of it!  Give me all of your lusts and cruel desires!*".  [monster His] back arches as [monster his] orgasm redoubles, and fresh ropes begin to spout out again, ensuring your face and breasts are soaked with the sloppy spooge.  It runs in moist, warm rivulets into your concealing top, and what doesn't drip down, you compulsively rub into your skin, feeling a positively healthy glow from the feeling.  You don't free the [monster cockshort] from your chesty embrace until every single drop is splattered all over you, and when you do, you leave a thoroughly wiped-out [monster name] behind you.[pg]The stink of sperm slowly fades as you move, almost seeming to absorb into your skin.  It leaves you with a healthy glow and a surety to your movements, sure that your revealing armor is going to protect you.[do flag BIKINI_ARMOR_BONUS += 2][if ((flag.BIKINI_ARMOR_BONUS > 8))][do flag BIKINI_ARMOR_BONUS = 8][/if][do stat sens += 2][if (todo("player.hasVirginVagina()"))][do stat cor += -(1)][/if][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.incubus_gets_raped_by_male"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:110"
todo: 0
---
With a few deft motions, you shift your [armor] to expose your [if ((gender() == 3))][if (hasBalls())][cocks], [balls], and [vag][else][cocks] and [vag][/if][else][if (hasBalls())][cocks] and [balls][else][cocks][/if][/if].  Having resolved to take the demon's backdoor, you approach his weakened form with brimming confidence.  He looks up, clearly hoping your plan is to squat on his throbbing member.  You dispel his misguided notion when you grab him by the horns and shove his face against the ground. He struggles weakly until you press down harder, making it clear he is to stay in position - on his knees with his head down and his ass in the air.  Circling your prey, you inspect his flawless body and carefully note that the hole at his crotch actually exposes a fair portion of his very supple and surprisingly feminine-looking backside.[pg]You don't waste any time, gripping your [cock] in one hand and [if ((cockType(biggestCockIndex()) == "HORSE"))]pressing your thick flare [/if][if ((cockType(biggestCockIndex()) == "DOG"))]pressing your pointed tip [/if][if ((cockType(biggestCockIndex()) == "HUMAN"))]pressing your head [/if]between the incubus' cheeks towards his inhumanly smooth rear-passage.  You gasp in delight at the tight ribbed texture of his asshole as you slide [if ((cockLength(biggestCockIndex()) > 10))]deep inside [else]inside [/if].  The demon underneath you grunts in an attempt to sound displeased, but it's plain to see the pre-cum he's dripping all over the ground.  What a slut!  You slap his ass and begin roughly butt-fucking him, panting with each plunge into the depths of his ridged passage, gradually increasing your tempo until your [hips] fill the surrounding area with loud slapping noises.[if (hasBalls())]  Your [balls] swing freely, smacking into the demon's own and making both of you squeal and dribble more pre-cum.[/if][pg][if (hasBalls())]You feel your [balls] draw up tight against your body.  [/if]Warm heat begins to build inside your groin, pooling under the base of your [cock].  You realize you're about to paint this demon's gut with white, the thought only turning you on more.  [if ((cumQ() > 200))]You groan as you feel your urethra being stretched by the sheer volume of fluid beginning to shoot through it.  [/if]You throw back your head and cum, slapping the incubus' ass with one hand while you grip and squeeze the jiggling flesh of his other cheek.  [if ((cumQ() < 50))]A few thick spurts later and y[/if][if (((cumQ() >= 50) && (cumQ() < 400)))]Thick jets of cum pump into the demon's plump backside, soon building up a wave of pressure that pushes back against you.  Y[/if][if ((cumQ() >= 400))]A massive cock-distending bulge of cum works through your shaft, splashing into the demon's rectum in an explosive burst of pleasure. Unfortunately for your victim, it is only the first of many such cum-blasts. In no time flat, jism is spurting from his overfilled rectum while his belly looks a few months pregnant. You feel weak from discharging so much fluid, and y[/if]ou fall back, the fluid of your orgasm dripping from your [cock] and the gaping asshole of your latest conquest.[pg]You turn to gather your [armor], and when you look back the demon is gone, leaving only a small puddle of male fluids in his wake.[do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.incubus_gets_raped_by_female"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:145"
todo: 0
---
With a few deft motions, you shift your [armor] to expose your [if ((gender() == 3))][if (hasBalls())][cocks], [balls], and [vag][else][if (hasBalls())][cocks] and [vag][/if][/if][else][vag][/if].  Striding forwards with hunger in your eyes, you give your left hand free access to your groin and slip your fingers between the moist folds of your [vag].  As you undulate into the incubus' personal space, a swift thrust of your [hips] buries your fingers up to the knuckles and knocks the demon onto his well-muscled back.[pg]He looks up at you with a practiced eye, adjusting his demon-tool's size to better fill your  [vag].  Thankful for the gesture, you sink down onto him, letting the nubs of his crown stimulate your lips and the underside of your [clit].  [if ((vaginalWetness(0) >= 3))]In no time flat your drooling fluids soak him in slippery wetness.  [/if][if (((vaginalWetness(0) < 3) && (vaginalWetness(0) != 0)))]Before long, you've lubricated a fair portion of his tool with wetness.  [/if][if ((vaginalWetness(0) == 0))]Despite your usual light lubrication, you manage to moisten the top-half of his tool with wetness.  [/if]Relaxing the muscles in your [legs], you let a few inches of his length slip inside you, every nub and nodule of his corrupted prick filling the walls of your love-canal with inhuman pleasures that make your knees weak.  A particularly delightful bump brushes your [clit], causing your [legs] to finally give out. The incubus' nubbly cock plunges entirely inside you.[pg]You gasp and moan like a cheap whore, disgusted by yourself and yet so turned on by the total loss of self-control.  The incubus is leering up at you, having regained some of his lost confidence.  Despite the lust, desire and pleasure burning through the hot pole buried in your abdomen, you work up enough rage to grip his neck with your left hand and practically choke him out.  You work your hips quickly as you feel his pre start to drip into your canal, spreading tingling warmth in the deepest parts of your passage and into your cervix.  You tighten your grip as you forcibly take your pleasure, barking in displeasure at the demon, "*Don't look like you're enjoying this too much bitch, or I'll take it out of your hide.*"  Satisfied at the renewed look of fear in his eyes, you return to using his magnificent tool as a masturbation aid.[pg]Unable to contain your body's desires due to either the demon's aura or his wonderful penis, you slam your [vag] onto his member with impunity, twitching and squeezing involuntarily.  His tainted pre-cum begins seeping deep inside your uterus and you cry out with orgasmic intensity.  Your entire body clenches down, even the hand clamped on the incubus' windpipe. You feel his demon-cock swell up inside you in response to his stress, stretching your cunt taut.  His skin darkens from the lack of oxygen as he begins cumming HARD inside you.  Your womb immediately fills with his demon-seed, leaving ribbons of spunk to drip from your tightly-stretched cunt.  You sigh in delight as your muscles slowly stop quivering.  With a pleasured gasp, you rise off the distended demon-prick, and realize that you've choked your foe into unconsciousness. Still, you did let him cum, so maybe he won't mind too much when he wakes.  Feeling sensual and sated, you redress and prepare to come back to the camp. [do fx cuntChange((vaginalCapacity() * 0.8), true)][do fx sexReward("cum", "Vaginal")][do stat cor += 2][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP")][/if][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.give_incubus_oral"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:173"
todo: 0
---
You lick your lips, moistening them as you decide that the demon will provide your next 'snack'.  Touching the defeated incubus' soft skin, you grab him by the wrists and yank him to his clawed feet. Leaning him back against the near tree as he sways unsteadily, you tenderly slide down his body and take the measure of his monstrous meat with your hands. The smooth skin and tiny bumps slide between each finger as his manhood firms and twitches in response.  You glance up and grab his baseball size nuts, caressing the smooth hairless sack that contains them, watching the demon-man sigh and relax with equal parts desire and relief.[pg]You lean forwards, opening your mouth [if ((player.hairLength > 10))]and brushing a strand of [haircolor] out of the way [/if]as his shiny purplish monster-cock fills your view. You kiss the tip, swirling your tongue around the nubbly ridge that surrounds the crown.  After a few moments of your tongue's focused attention, you are rewarded with a dollop of slightly sweet pre-cum.  You pause momentarily to smile at your victim before you wrap your hand around as much of him as you can hold and start to jack him off, slowly cramming more and more of his length inside your mouth.  Your free hand continues to fondle his balls, occasionally sliding a finger along the inside of his thigh.[pg]You feel his balls begin to grow. Perhaps he can sense your thirst for cum, or maybe he just wants to enjoy it - but you are sure he is going to finish spectacularly. They stop swelling just as they reach the size of grapefruits, tingling and pulsing spectacularly in your hand.  You stroke him faster, letting you guzzle his pre as it pours into your greedy mouth.  A coo of delight escapes from your tightly-stretched lips as you savor his tasty fluids.[pg]The incubus' hips begin humping your face, stuffing a few more inches of his length into your throat and forcing you to struggle against gagging.  His cock swells wider and nearly unhinges your jaw as you feel a gooey warmth wash your throat, flooding your gullet with demon-seed.  Still impaled on his nubby member, your body is rocked back and forth by the strength of his orgasm, the motions making your belly slosh with an increasingly large load.  You moan at the warmth of his corruption seeping through your body as his orgasm diminishes. Yanking back hard, you let his dick slip free of your mouth as the last spurt of cum blasts your face.[do fx refillHunger(50)][do fx sexReward("cum", "Lips")][pg]You push the exhausted demon down and idly collect the cum from your face with your fingers, slowly licking each clean.  Feeling rather sensual and sated, you decide to resume exploring.[pg]After redressing you turn about, and see the demon is gone, leaving only a small pool of cum in his wake.[do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.omnibus_encounter"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:189"
todo: 0
---
As you wander in the ridge, from behind one of trees ahead comes out a purple skinned person.  At first glance, it seems to be a female person.  When she approaches closer, despite rags covering some of her body you notice a demonic cock hanging free.  "*I can feel tasty soul in you.  Give it to me!*" she directly commands yet still using a gentle feminine voice.  Look like there is no way around it, you ready your [weapon] for the fight.[do combat Omnibus]

<<<SCENE>>>
---
id: "demon_scene.defeat_omnibus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "demon_scene.kill_demon", "if": "((monster.hp < 1))"}, {"label": "Leave", "goto": "@camp"}, {"label": "M. Fuck", "goto": "demon_scene.omnibus_gets_raped_by_male", "if": "(((player.lust >= 33) && (gender() > 0))) && (!(!(hasCock())))"}, {"label": "F. Fuck", "goto": "demon_scene.omnibus_gets_raped_by_female", "if": "(((player.lust >= 33) && (gender() > 0))) && (!(!(hasVagina())))"}, {"label": "Use demon", "goto": "demon_scene.rape_cerberus_style", "if": "(((player.lust >= 33) && (gender() > 0))) && (!(!(isRace(todo(\"Races.CERBERUS\"), 1))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:196"
todo: 2
---
You smile in satisfaction as the omnibus collapses, unable to continue fighting.[if (((player.lust >= 33) && (gender() > 0)))]
Now would be the perfect opportunity to taste the fruits of her sex-ready form...[pg]Do you fuck her?[else]You aren't aroused enough to rape her.[/if]

<<<SCENE>>>
---
id: "demon_scene.omnibus_gets_raped_by_male"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:218"
todo: 1
---


<<<SCENE>>>
---
id: "demon_scene.ogrbm_fits"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:223"
todo: 1
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]Ignoring her squeals of pleasure, you force omnibus onto her back, oogling her perky breasts, indecent cock, and soaked cunt.  She looks up at you hungrily, and you have the feeling that on some level you're still giving her what she wants.  Mindful of her demonic wiles, you pull her hands together and use a few tattered strips of cloth to bind them over her head.  Moaning with helpless desire, the demon grinds her crotch against your [leg], spreading her thighs apart into a near split and giving you a world-class view of her juicy purple cunt.[pg][else]Ignoring her grunts of pain, you force omnibus onto her back, oogling her perky breasts, limp cock, and hairless cunt.  She looks up at you with disdain, growling at you from the back of her throat.  Wary of the demon's abilities, you tie up her hands with a few tattered strips of cloth.  She seems to like it, judging by her tenting erection and now-glistening gash.  The slut even goes so far as to begin grinding her crotch against you, spreading her thighs wider and wider as she gets off on being restrained.  You're given a perfect view of her enticing purple cunt.[pg][/if]Omnibus licks her lips and gazes up at you, begging with a voice that drips with seductive intent, "*Please don't rape me, champion!  Don't tie me down and rape me like a helpless village-girl!*"[pg][if ((player.cor < 33))]Her words shame you.  Have you really sunk this low?  You wonder just how much this world has already corrupted you as you ready yourself to rape a sex-demon.[else][if ((player.cor < 66))]Her words confuse you.  You never would've done this when you first came here, but you're horny and you know demons don't really mind.[else]Her dishonest words anger you, and you slap her in the face.  Both of you know that she wants this almost as much as she wanted to rape you, and any pretense at disliking this act is a deceitful sham.[/if][/if]  It's too late for her to have any hope of swaying you anyway.  You strip off your [armor] and begin stroking [if ((cockTotal() > 1))]each of [/if]your stiff [cocks], preparing to penetrate her.[pg]Omnibus squirms in the dirt as you bring your [cock] closer and closer to her female hole, her cock twitching with need like some kind of perverse, mutant clit.  Her hips twitch at you, as if eager to devour your maleness.  You don't keep her waiting, [if ((cockArea(cockThatFits(monster_vaginalCapacity())) < 40))]and with a forceful thrust, you sheath yourself inside the demon's unholy pussy[else]and with a mighty effort, you force your over-sized cock inside her.  For a moment all you can do is stare in awe as it distorts her body – the fact that such a thing is possible puzzles you[/if].  Her interior is inhumanly hot and covered with thousands of slippery protrusions, each rubbing against your dick's flesh.  The orgy of sensation is incredible, and you immediately begin fucking your bound, demonic captive as the need to orgasm rises within you.[pg]The defeated omnibus mewls in mock protest, "*Oh, don't cum in my demonic twat, dear champion!  If you do, you'll never want any other pussy ever again!*"[pg]You grunt, pounding her harder and faster than before, knowing you couldn't pull out of her vise-like pleasure-hole if you wanted to.  It feels too good to hold out or resist, and you drop down, adjusting your angle as you rape the beautiful omnibus.  You're grunting like an animal, humping her as fast as your body will let you, but she lies under you with a serene and enticing expression, as if she's greatly enjoying the situation and awaiting your orgasm.  You pinch her nipple roughly, irritated by her superior air, but it only makes her wriggling pussy get even wetter.  It clamps down on you, wringing your [cock] dry as it erupts in a powerful orgasm.[pg]Omnibus squeals happily, her sultry visage fracturing into an uninhibited expression of pleasure as she cries, "*Fill me with your seed, champion!  Dominate the demon with your mighty spear!*"[pg]Her purple-hued pussy spasms around you, its oddly textured interior rippling and sucking in time with your ejaculations, drinking down your cum.  Omnibus squirms happily while her body absorbs your jizz with her impossibly pleasurable hole.[if (((cumQ() >= 500) && (cumQ() < 1000)))]  Her belly begins to rise with the volume of cum she's absorbed, and you finish your orgasm with a mildly pregnant demon underneath you.[else][if ((cumQ() >= 1000))]  Her belly rises quickly from the volume of cum you're pumping into her, swelling up until she looks ready to give birth, but her taut purple body seems to handle the strain quite well, save for her belly-button turning into an outtie with an abrupt 'pop'.[/if][/if]  The omnibus' nubby shaft twitches happily and squirts out tiny dribbles of demon-semen, too left out by the sex to achieve a truly enjoyable orgasm, but more than willing to leak cum.[pg]Omnibus exhales with exhaustion and rubs her hands over her belly, cooing, "*So, you really did give up all your semen to me.  I guess I'll have to name the first imp I birth from this after you, won't I?*"[pg][if ((player.cor < 33))]You groan, just wishing she would stop reminding you of the consequences of this little tryst.  In a hurry to leave the demon behind, you get dressed and take off for camp.[pg][else][if ((player.cor < 66))]You groan, wondering why she just won't get over her little act.  Even though this wasn't your best idea, it isn't nearly as bad as she makes it out to be.  You get dressed and leave, eager to be rid of her.[pg][else]You bend over, rub her belly softly and whisper into her ear, "*I'll be sure to spit him on my cock first chance I get, dear.*"[pg][/if][/if]As you leave, you don't bother to spare a glance at the confused omnibus.  She isn't worth your time.[do fx sexReward("Default", "Dick")][do stat lib += 3][do stat sens += 3][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.ogrbm_toobig"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:264"
todo: 1
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]Ignoring her squeals of pleasure, you force the omnibus onto her back, ogling her perky breasts, indecent cock, and soaked cunt.  She looks up at you hungrily, and you have the feeling that on some level you're still giving her what she wants.  Wary of the demon's wiles, you pull her hands together and use some scraps of cloth to bind them up.  Moaning with helpless desire, the demon grinds her crotch against your [leg], spreading her thighs apart into a near split and giving you a world-class view of her juicy purple cunt.[pg][else]Ignoring her grunts of pain, you force the omnibus onto her back, ogling her perky breasts, limp cock, and hairless cunt.  She looks up at you with disdain, growling at you from the back of her throat. Wary of the demon's abilities, you tie up her hands with a few pieces of tattered cloth.  She seems to like it, judging by her tenting erection and now-glistening gash.  The slut even goes so far as to begin grinding her crotch against you, spreading her thighs wider and wider as she gets off on being restrained.  You're given a perfect view of her enticing purple cunt.[pg][/if]Omnibus licks her lips and gazes up at you, begging with a voice that drips with seductive intent, "*Please, don't rape me Champion!  Don't tie me down and rape me like a helpless village-girl!*"[pg][if ((player.cor < 33))]Her words shame you.  Have you really sunk this low?  You wonder just how much this world has already corrupted you as you ready yourself to rape a sex-demon.[else][if ((player.cor < 66))]Her words confuse you.  You never would've done this when you first came here, but you're horny and you know demons don't really mind.[else]Her dishonest words anger you, and you slap her in the face.  Both of you know that she wants this almost as much as she wanted to rape you, and any pretense at disliking this act is a deceitful sham.[/if][/if]  It's too late for her to have any hope of swaying you anyway.  You strip off your [armor] and begin stroking [if ((cockTotal() > 1))]each of [/if]your stiff [cocks], preparing to penetrate her.[pg]The [cockhead] of your [cock] squishes flat against her twat, too big for her prodigious demon-cunt to swallow.  Spurred by frustrated desires, you lift her legs and wrap her girlcum-slicked thighs about your [if ((cockTotal() > 1))]primary [/if][$ desc('cock', biggestCockIndex())]. Omnibus' smooth skin and soft thigh-flesh form a comfortably tight masturbation tube.  Starting slowly, you begin rocking back and forth, sawing your prodigious cock-flesh over her body.  The demoness swivels her hips underneath your [cock], her slippery gash and near-crushed member feverishly rubbing into you.  Though you didn't get to truly violate her, her thighs and unblemished skin are more than good enough to bring you to the brink of orgasm.[pg]The defeated omnibus wraps her arms around your [cock] and whines lustily, "*No, please!  You'll cover me in seed and despoil my face!  Please don't glaze me in that awful stuff!*"[pg]You grunt, hold the captive by her ankles, and use her like a disposable sex-toy.  The slap of your [hips] slapping into her thighs echoes loudly, nearly drowning out the wet squishing of your [cock] with each violent brush against her cuntlips.  [if ((cockLength(biggestCockIndex()) < 18))]Your [cockhead] crests between her breasts with every stroke, bumping against her chin.  It grows larger as the pleasure of the act intensifies to orgasmic levels.[pg][else][if ((cockLength(biggestCockIndex()) < 24))]Your [cockhead] slides over her cheek with every stroke, leaving a trail of pre-cum on her face.  The smudges of glistening pre grow larger and larger as the pleasure of the act nears orgasmic levels.[pg][else]Your [cock] slides over her face with every stroke, smearing the demon's hair with your thick pre-seed before you pull back and dribble it on her face.  The pleasure of the act is incredible, and you feel yourself getting harder as the sensation nears orgasmic levels.[pg][/if][/if]Omnibus squeals and blubbers incoherently for a moment as she cums, eventually managing to scream out, "*Yes, splatter me with seed!  Punish this lowly demon with your powerful spunk.  Dominaaaaate meeee~*"[pg]Underneath your own mammoth erection, you can feel omnibus's smaller cock twisting and squirming, unloading its own hot fluids onto her sweat-slicked belly.  She wriggles and twitches under you, her thigh muscles clenching and releasing in time with her spurts as they push you beyond your limit.  You watch your [cock] as it strains and squirts, dumping your thick load into the demon's [if ((cockLength(biggestCockIndex()) < 18))]tits[else][if ((cockLength(biggestCockIndex()) < 24))]face[else]long hair[/if][/if].  The orgasming demonette continues to squirt underneath you, drenching and smearing herself with even more cum and her entire mid-section looks glazed in thick whitish goo.[if ((cumQ() >= 1000))]  Your prodigious fertility quickly forms a puddle around her, leaving the deceptive seductress practically submerged in cum.[/if][pg]You sigh, feeling immense relief, and remove your softening bulk from atop her form.  Omnibus exhales in exhaustion and smears the mixture of cum over her belly, cooing, "*So you really did give me a huge load.  I'll be sure to scoop a few batches of it into my womb so we can have lots of imps together.*"[pg][if ((player.cor < 33))]You groan, just wishing she would stop reminding you of the consequences of this little tryst.  In a hurry to leave the demon behind, you get dressed and take off for camp.[pg][else][if ((player.cor < 66))]You groan, wondering why she just won't get over her little act.  Even though this wasn't your best idea, it isn't nearly as bad as she makes it out to be.  You get dressed and leave, eager to be rid of her.[pg][else]You bend over, rub her belly softly and whisper into her ear, "*I'll be sure to spit them on my cock first chance I get, dear.*"[pg][/if][/if]As you leave, you don't bother to spare a glance at the confused omnibus; she isn't worth your time.[do fx sexReward("Default", "Dick")][do stat lib += 3][do stat sens += 3][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.omnibus_gets_raped_by_female"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:305"
todo: 1
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]Ignoring her squeals of pleasure, you force omnibus onto her back, oogling her perky breasts, indecent cock, and soaked cunt.  She looks up at you hungrily, and you have the feeling that on some level you're still giving her what she wants. Wary of the demon's wiles, you pull her hands together and use some tattered strips of cloth to bind them up.  Moaning with helpless desire, the demon grinds her crotch against your [leg], spreading her thighs apart into a near split and giving you a world-class view of her pulsating black demon-cock.[pg][else]Ignoring her grunts of pain, you force omnibus onto her back, oogling her perky breasts, limp cock, and hairless cunt.  She looks up at you with disdain, growling at you from the back of her throat.  Mindful of the demon's abilities, you tie up her hands with some tattered strips of cloth.  She seems to like it, judging by her tenting erection and now-glistening gash.  The slut even goes so far as to begin grinding her crotch against you, spreading her thighs wider and wider as she gets off on being restrained.  You're given a perfect view of her pulsating black demon-cock.[pg][/if]Omnibus licks her lips and gazes up at you, begging with a voice that drips with seductive intent, "*Please don't rape me!  I took a vow of chastity!*"[pg][if ((player.cor < 33))]Her words shame you.  Have you really sunk this low?  You wonder just how much this world has already corrupted you as you ready yourself to get off on a sex-demon's tool.[else][if ((player.cor < 66))]Her words confuse you.  You never would've done this when you first came here, but you're horny and you know demons don't really mind.[else]Her dishonest words anger you, and you slap her in the face.  Both of you know that she wants this almost as much as she wanted to rape you, and any pretense at disliking this act is a deceitful sham.[/if][/if][pg]It's too late for her to have any hope of swaying you anyway.  You strip off your [armor] and begin touching your [vag], getting yourself ready for what is to come.[pg]You sink down, feeling yourself part around the hot demon-tool, its ring of crown-nubs stroking your walls as you slide down, and the bumpy texture of its shaft makes your [legs] feel weak.  You drop the rest of the way down in one smooth, wet slide, [if ((vaginalCapacity() < 12))]unable to take the entire exquisite cock inside you.  The nubs squirm and wiggle, practically vibrating and massaging your internal muscles, and you're unable to stop yourself from bouncing on top of her, spearing yourself repeatedly upon the thick rod.[pg][else]able to take the entire exquisite cock inside you.  The nubs squirm and wiggle, practically vibrating and massaging your internal muscles, and you're unable to stop yourself from bouncing on top of her, spearing yourself repeatedly upon the thick rod.[pg][/if]Omnibus cries in mock protest, "*No, don't make me cum inside you!  Please Champion, I swore not to spill my seed, lest I father a bastard child!*"[pg]The sensations of her vibrating nodules ensure you don't have the will or the strength to pull off of her, and what little power your [legs] have is used to keep bouncing and grinding on top of her, filling the air with wet squelches and slippery squishes.  You fall forwards, barely catching yourself before you slam into the sultry demoness.  Your [if ((biggestTitSize() < 1))]chest [else]tits [/if]squish against hers, squeezing a gout of milk from her nipples.  Both pairs of [if ((biggestTitSize() < 1))]nipples[else]jiggling mounds[/if] feel wonderful as they're pressed between you, sliding back and forth in time with your body's urgent grinding.[pg]The omnibus' facade of feigned innocence drops under the force of the hot, wet fuck.  Her mouth opens into an 'o' of pleasure, and you feel her rod thicken as it begins pumping the proof of her ecstasy inside you.  The nodules that cover omnibus's demonic erection wildly vibrate as she orgasms, throwing you over the edge and into the midst of a body-shaking orgasm.  Demon-seed floods your womb, squeezed inside it by your body's orgasmic contractions.  You shudder with the demon as you both begin calming down.[pg]She groans, "*Ooooh... Champion why did you make me despoil your womb?  [if (!(isPregnant()))]You're only feeding the swarms of imps that are despoiling this land.[else]I'm sure whatever baby you have in there won't enjoy being so soaked in corruption.[/if]*"[pg][if ((player.cor < 33))]You groan, just wishing she would stop reminding you of the consequences of this little tryst.  In a hurry to leave the demon behind, you get dressed and take off for camp.[pg][else][if ((player.cor < 66))]You groan, wondering why she just won't get over her little act.  Even though this wasn't your best idea, it isn't nearly as bad as she makes it out to be.  You get dressed and leave, eager to be rid of her.[pg][else]You bend over and rub your belly while whispering in her ear, "*Like mother, like child.*"[pg][/if][/if]As you leave, you don't bother to spare a glance at the confused omnibus; she isn't worth your time.[pg][do fx cuntChange(monster_cockArea(0), true)][do fx sexReward("cum", "Vaginal")][do stat lib += 3][do stat sens += 3][do stat cor += 1][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 32), 61)][/if][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.cow_succubus_encounter"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:346"
todo: 1
---
As you wander in the ridge, from behind one of trees ahead comes out a blue skinned person covered in fur.  To be more precise, a cow that felt that grass must be greener on the dark side.  When she approaches closer, despite rags covering some of her body, you don't notice any 'addition' at her crotch.  "*A yummy soul in you I can feel.  Would you kindly give it to me?*" she blurts directly.  Look like there is no way around it, you ready your [weapon] for the fight.[do combat CowSuccubus]

<<<SCENE>>>
---
id: "demon_scene.defeat_cow_succubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "demon_scene.kill_demon", "if": "((monster.hp < 1))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:354"
todo: 0
---
You smile in satisfaction as the cow succubus collapses, unable to continue fighting.

<<<SCENE>>>
---
id: "demon_scene.succubus_encounter"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:364"
todo: 1
---
As you wander in the ridge, from behind one of trees ahead comes out a blue skinned person.  To be more precise, a female person.  When she is approaches closer, despite rags covering some of her body, you don't notice any 'addition' at her crotch.  "*I can feel yummy soul in you.  Would you kindly give it to me?*" she blurts directly.  Look like there is no way around it, you ready your [weapon] for the fight.[do combat Succubus]

<<<SCENE>>>
---
id: "demon_scene.defeat_succubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill Her", "goto": "demon_scene.kill_demon", "if": "((monster.hp < 1))"}, {"label": "Leave", "goto": "@camp"}, {"label": "M. Fuck", "goto": "demon_scene.succubus_gets_raped_by_male", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "F. Fuck", "goto": "demon_scene.succubus_gets_raped_by_female", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Use demon", "goto": "demon_scene.rape_cerberus_style", "if": "((player.lust >= 33)) && (!(!(isRace(todo(\"Races.CERBERUS\"), 1))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:372"
todo: 1
---
You smile in satisfaction as the succubus collapses, unable to continue fighting.[if ((player.lust >= 33))]
Now would be the perfect opportunity to taste the fruits of her sex-ready form...[pg]Do you fuck her?[else]You're not aroused enough to rape her.[/if]

<<<SCENE>>>
---
id: "demon_scene.succubus_gets_raped_by_male"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:392"
todo: 2
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]Panting hotly, the succubus staggers towards you, her eyes fixated on the bulge in your crotch.  Dark viscous liquid drips from her dusky folds as her hips undulate hypnotically.  Blue fingers smear the corrupted lubricants over the smooth outer folds of her sex as she lies back enticingly, giving up on anything but bedding you.  In moments your [armor] are on the floor and you approach your prize.[pg][else]The succubus collapses on the floor, groaning in pain.  Most of her rags have been destroyed by the combat and her blue skin is marked with deep purple bruises and bloody lacerations.  You undress, straddling your conquest and gazing down on her helpless, curvaceous form.  She looks up at you and forces a smile, licking the blood from a cracked lip and beginning to masturbate for you.[pg][/if]

<<<SCENE>>>
---
id: "demon_scene.sgrbm_start"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:402"
todo: 1
---
While pondering the best way to take your horny prize, her complexion begins to change, the marks of combat disappearing from her toned body.  The demonic horns crowning her perfect visage begin withdrawing into her head, and her hair [if ((player.hairLength > todo("monster.hairLength")))]lengthens[else]shortens[/if], shifting to [haircolor].  The bone structures of her cheeks, nose, and face shift ever so slightly, and you suddenly realize you are looking down at a slutty version of yourself!  You aren't sure if it's the growing pool of succubus fluid below you or how hot your female twin is, but your [$ desc('cock', 0)] is as hard as a rock.[pg]Well, you DID decide to rape her, and now you know that you ARE smoking hot.  You shrug and shove your fem-double's legs apart, exposing her glistening fuck-target.  You bend down and bite her nipple as you position yourself at her entrance, allowing her to grasp your [$ desc('cock', 0)] and coat it with her slick dark fluids.  It tingles as the tainted cunt-juices wick up into your dick like the oil from a lantern back home. At first, it burns painfully, as if badly sunburned, but you adjust to the discomfort and marvel as your skin turns blackish-purple. Midnight-colored nodules sprout along the upper and lower portions of your [$ desc('cock', 0)], perfectly shaped to tease clits.  Just under its head, a ring of larger growths emerge, somewhat pointy, but flexible, rubbery and incredibly sensitive.  Your [$ desc('cock', 0)] gets harder and harder as it grows slightly beyond its normal size.  It tugs your groin forwards, practically leaping towards its demonic mate on its own volition.  You cave in and press forwards, parting her folds and submerging your crown in corruptive bliss.[pg]

<<<SCENE>>>
---
id: "demon_scene.sgrbm_toobig"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:411"
todo: 3
---
While pondering the best way to take your horny prize, her complexion begins to change, the marks of combat disappearing from her toned body.  The demonic horns crowning her perfect visage begin withdrawing into her head, and her hair [if ((player.hairLength > todo("monster.hairLength")))]lengthens[else]shortens[/if], shifting to [haircolor].  The bone structures of her cheeks, nose, and face shift ever so slightly, and you suddenly realize you are looking down at a slutty version of yourself!  You aren't sure if it's the growing pool of succubus fluid below you or how hot your female twin is, but your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] is as hard as a rock.[pg]Well, you DID decide to rape her, and now you know that you ARE smoking hot.  You shrug and shove your fem-double's legs apart, exposing her glistening fuck-target.  You bend down and bite her nipple as you position yourself at her entrance, allowing her to grasp your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] and coat it with her slick dark fluids.  It tingles as the tainted cunt-juices wick up into your dick like the oil from a lantern back home. At first, it burns painfully, as if badly sunburned, but you adjust to the discomfort and marvel as your skin turns blackish-purple. Midnight-colored nodules sprout along the upper and lower portions of your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))], perfectly shaped to tease clits.  Just under its head, a ring of larger growths emerge, somewhat pointy, but flexible, rubbery and incredibly sensitive.  Your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] gets harder and harder as it grows slightly beyond its normal size.  It tugs your groin forwards, practically leaping towards its demonic mate on its own volition.  You cave in and press forwards, parting her folds and submerging your crown in corruptive bliss.[pg]But the pleasure is short-lived, as even her altered physiology can't accommodate your massive tool. With a grunt of frustration you yank your hungry demonic cock away from your goal.  She smiles knowingly and massages her breasts, releasing streams of the same black fluid from her tumescent nipples. It coats the valley of her pornstar-sized breasts, allowing the fluid to flow down and pool in her tight little belly button.[pg]"*This will, like, be even better anyways stud!*" coos a higher pitched you, smashing her tits together wetly for emphasis.  Viscous strings of lubricants form a mesmerizing lattice between her mountainous tits as she puts on a show for you.  Entirely of its own accord, your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] drags you into her web of corruption, plopping itself firmly into the river of desire that fountains from the peaks on either side. With a steady rhythm, you rock your [hips] back and forwards, plunging into her delicious fuckpillows without abandon. With an inhuman strength, she pushes them together, forcing them to completely encircle your over-sized pole with a tight ring of corruption-dripping tit-flesh.[pg][if ((cumQ() < 50))]Droplets of pre begin to escape your cock-slit every time your sensitive nodules pass between your fem-clone's wondrous pleasure-tits.  You fuck harder, no longer caring if it's your choice or your cock's, mashing your purplish head against her lips with every stroke.  The flash-fire of an orgasm sweeps over you, over-engorging the nodules all over your cock and doubling their size.  Your hips resort to tiny rocking motions as you rub your cock-slit into your fem-self's open mouth, blasting thick ropes of tainted black cum into her mouth. Though you quickly empty of cum and collapse onto her, your [hips] continue to fuck like a machine.  All you can do is hang on to your meat and try to stay conscious as your demonic prick feasts on your double.[pg][/if][if ((cumQ() >= 50))][if ((cumQ() < 500))]A steady stream of pre begins to escape your cock-slit, drooling over your double's face and tits as you pound away at her bouncing ring of titflesh.  Every new bump and nodule seems as sensitive as your entire maleness used to be.  Every thrust into the dark wet prison only makes your pre-cum drool faster and your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))]'s new adornments grow fuller and even more tender.  In a flash, the fire of orgasm overwhelms your body's new taint-saturated cock.  Like a kinky 'wave', each nodule from the base to the pointy ring at your crown grows larger as your muscles clench.  [if (hasBalls())]Your [balls] twitch and shake, the veiny surface of your sack darkening as the corruption begins to fill them.  [/if][else]A river of pre-cum begins pouring from your cock-tip's slit, soaking your slutty double's face and tits as it mixes with the corruptive fluids already smeared about.  The alien bumps and nodules upon your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] flex and twitch at every pass through the fuck-able foe's soft tits, slowly growing as they absorb more of your slut-self's taint.  The tight squeeze around your newly retextured [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] overwhelms any sense of control you may have had as your arousal-soaked groin takes over completely.  You begin pounding the tit-pussy as if your life depended on it, jack-hammering  your [$ desc('cock', todo("player.findCock(1, monster.vaginalCapacity(), -1)"))] forward and back hard enough to make the mountains of breast ripple and shake like jello during an earthquake.  The ring of pointed nodules around your crown continues to swell and grow with every pass through the inky passage, soaking up more and more of the corruption until they are each nearly two inches long.  Overwhelmed by the pleasure, your eyes roll back and a mighty orgasm comes to boil in your groin.  [if (hasBalls())]Your [balls] practically glow with relief as they begin contracting.  Their entire surface is covered with black veins that radiate from your demonic prick, sharing the corruption with your sperm factories.  [/if][/if]You throw back your head as the first wave of release pours from your tip, splattering your female clone with inky black cum!  The color startles you for a moment before the next blast moves down your shaft, visibly distending your urethra until it bursts free to coat her hair.  Your hips keep moving of their own accord, massaging the crown-ring with tits during each thrust forwards and accompanying cumshot.  By the fourth load, your double is opening her soaked lips wide and guzzling it down.  By the sixth she's sputtering and coughing as the black sex juice sloughs off her.  By the ninth she's managed to clamp her lips over your cock-tip, and her throat bulges ludicrously with the effort of taking each load.  Thankfully, your orgasm finally winds down.  As the last few globs of inky jism escape from you, you realize your hips are still moving, plunging your massive possessed tool into its new favorite place.  Sighing, you hang onto your endowment and try to stay conscious in spite of your exhaustion and the overwhelming feelings coming from your groin.[pg][/if]Still, your possessed maleness is far from finished as it continues to slide along her belly and between her still-dripping tits, and before long you feel another orgasm building.  You hang on for dear life, hoping just to stay conscious through the ordeal...[pg]Hour later you pull away, sated.  For now.[pg]The succubus licks her fingers clean, looking totally recovered.  In the blink of an eye, she dashes out and disappearing in the distance.[do fx sexReward("vaginalFluids", "Dick")][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.sgrbm_fits"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:439"
todo: 3
---
While pondering the best way to take your horny prize, her complexion begins to change, the marks of combat disappearing from her toned body.  The demonic horns crowning her perfect visage begin withdrawing into her head, and her hair [if ((player.hairLength > todo("monster.hairLength")))]lengthens[else]shortens[/if], shifting to [haircolor].  The bone structures of her cheeks, nose, and face shift ever so slightly, and you suddenly realize you are looking down at a slutty version of yourself!  You aren't sure if it's the growing pool of succubus fluid below you or how hot your female twin is, but your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] is as hard as a rock.[pg]Well, you DID decide to rape her, and now you know that you ARE smoking hot.  You shrug and shove your fem-double's legs apart, exposing her glistening fuck-target.  You bend down and bite her nipple as you position yourself at her entrance, allowing her to grasp your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] and coat it with her slick dark fluids.  It tingles as the tainted cunt-juices wick up into your dick like the oil from a lantern back home. At first, it burns painfully, as if badly sunburned, but you adjust to the discomfort and marvel as your skin turns blackish-purple. Midnight-colored nodules sprout along the upper and lower portions of your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))], perfectly shaped to tease clits.  Just under its head, a ring of larger growths emerge, somewhat pointy, but flexible, rubbery and incredibly sensitive.  Your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] gets harder and harder as it grows slightly beyond its normal size.  It tugs your groin forwards, practically leaping towards its demonic mate on its own volition.  You cave in and press forwards, parting her folds and submerging your crown in corruptive bliss.[pg]You plunge in to her velvety depths and feel her rippling cunt-muscles contract tightly around you for a perfect fit.  She gasps as each cock-distorting nodule bounces her two-inch clitty, making your mirror image moan like a bitch in heat.  The corrupted fluids dripping from her snatch squelch loudly, making your groin burn with pleasure.  [if (hasBalls())]Looking down, you even see the veins on your sack darkening to solid black as the corruption begins tainting your sperm-factories.  [/if]You pull back, letting the ring of pointed fleshy barbs spring free before plunging them back in. The pleasure makes you swoon, nearly forcing you to orgasm on the spot.  [if ((biggestTitSize() > 0))]Your female double reaches down to pinch your nipple, spurring you on, "*Please, could you like, cum for me?*"[/if][pg]The succubus bucks her hips weakly, still clearly defeated, but egging on your orgasm as dark fluids squelch free from her quim.  "*Please... can't you see how hot you're making me?  I've made your cock perfect, so please make me cum!*" she begs as she quivers with delight.  You pause to think about it, not noticing that your groin is pounding away with furious energy, splattering cum and pre over her thighs as your new cock's instincts take control from your waist down.  Gasping with sudden pleasure, you feel a flash of heat pass through your tainted meatstick as an orgasm builds.Each of the new bumps and rounded spines of your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] flood with blood, doubling in size as orgasm overtakes you.  Your hips bury your entire length inside her, acting on their own as your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] clenches, pouring more and more spunk inside her[if (hasBalls())] as your balls empty their load queue[/if].  [if (((cumQ() >= 50) && (cumQ() < 400)))]You inhale as black cum spatters from her entrance, her belly distending slightly as you empty what feels like a gallon inside her.[/if][if ((cumQ() >= 400))]Gasping in pleasure and surprise, you marvel as her belly visibly expands with each eruption of your dark load.  At first, it looks like a tiny belly, but by the time the orgasm finishes, your girlish double looks like a woman in her ninth month of pregnancy – with twins.[/if][pg]You pant with exertion and pull back, only to have your [$ desc('cock', todo("player.findCock(1, -1, monster.vaginalCapacity())"))] plunge right back in. Beginning another rough fucking session, your hips force-fuck her beyond your control.  Exhausted, you lean over her, figuring you may as well enjoy your double's wondrous breasts until your demonic cock has finally sated itself.  You just hope you don't black out from the waves of pleasure each of your new nubs radiates.[pg]
Hours later you pull away, sated.  For now.[pg]The succubus licks her fingers clean, looking totally recovered.  In the blink of an eye, she dashes out and disappearing in the distance.[do fx sexReward("vaginalFluids", "Dick")][do stat cor += 5][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.succubus_gets_raped_by_female"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Scissor", "goto": "demon_scene.scissor_succubus"}, {"label": "Force-feed", "goto": "demon_scene.forcefeed_succubus", "if": "((biggestLactation() > 1))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:468"
todo: 0
---
[if ((monster.hp <= 0))]Your foe staggers and falls hard on her ass, utterly defeated.  Her bruises and lacerations slowly fade and heal, regenerating with the aid of her demonic powers.  You easily tear through her clothes. It doesn't take much to force her down on her back and straddle her as you disrobe, ready to take your pleasure.[pg][else]Your foe drops to her knees, stuffing three digits into her greedy snatch as arousal overcomes her desire to subdue you.  With great care, you approach your insensible enemy and tear off her clothes as you force her down on her back.  As if possessing a will of their own, her legs lewdly spread as you disrobe.[pg][/if]Her budding clit rises from between her folds, hardening like a tiny three-inch dick.[pg][if ((biggestLactation() > 1))]**You could scissor with her, or maybe force-feed her some of the milk you've backed up.  Which will it be?**[/if]

<<<SCENE>>>
---
id: "demon_scene.scissor_succubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:480"
todo: 0
---
You shiver with anticipation as you hook your leg under her thick thighs, lining up your [vag] as you press forwards.  The anticipation builds as your matched honeypots grow ever closer.  Making contact, your folds part as her purplish-red clit slips betwixt your nether-lips, vibrating slightly in tune with the succubus' heartbeats.  You gasp, feeling your own [clit] erecting and rubbing against her smooth mound.[pg][if ((player.clitLength >= 3))]You groan with wanton desire as your [clit] continues to grow and grow until reaching full size and slipping inside the defeated slut's sloppy pleasure-hole.  [/if]It takes only a few seconds to get the succubus' juices really flowing, the sounds of your grinding hips dissolving into a cacophony of liquid squelches.  The gooey corrupt fem-cum tingles, spreading warmth through every patch of skin it touches.  Your locked hips writhe and twist with hers, eliciting pants and squeals from both of you.  In no time flat, you find yourself cumming and feel your [vag]'s muscles clench hungrily with an unquenchable desire to be filled.  The succubus shivers in pleasure, probably feeding off your orgasm.  You back off, fingering your [vag] languidly and denying her a full meal.  Pouting, the succubus dips her fingers back in, determined to cum.[pg]You turn away with a bemused sigh.  When you glance back, she has vanished![do fx sexReward("Default", "Vaginal")][do stat cor += 1][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.forcefeed_succubus"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:491"
todo: 5
---
You chuckle as you decide to release some of the pent-up pressure in your [allbreasts].  Laying down over your conquest, you grasp her wrists and pin them to the floor as you shove your tits in her face[if ((biggestTitSize() > 6))], nearly smothering the succubus with the swell of tit-flesh[/if].  You jiggle back and forth, lining up a [nipple] with the demon's parted lips.  You press your weight down threateningly, making it clear you could suffocate her with a boob.[pg]"*Drink up bitch, these tits are full!*" you command.[pg]The succubus tentatively takes a [nipple] into her mouth, sighing at the tangy taste of your sweat-drenched skin.  Her lips gently suckle, wrapping around the perky hardening nub as it fills with arousal and milk.  You feel something let go inside your [breasts] and the succubus smiles, now working to free more of your trapped cream.[pg][if ((biggestLactation() < 2))]Her flexible tongue easily curls around one of your [nipple]'s, letting her pull and tug on it as she increases the suction from her lips.  Your body rewards her efforts with a faster flow of milk that she sucks down as if she were starving.[pg][/if][if (((biggestLactation() >= 2) && (biggestLactation() < 3)))]Her flexible tongue wraps around your milk-engorged nipple, pulling it tightly as she increases the suction of her lips.  Your body wastes no time rewarding her and she begins gulping down a steady supply of your breastmilk with a pleased expression on her face. You muse to yourself that perhaps succubi are masochists as breast-milk runs freely from your un-milked [if ((todo("player.totalBreasts()") > 2))]tits.[pg][else]tit.[pg][/if][/if][if (((biggestLactation() >= 3) && (biggestLactation() < 4)))]Her flexible tongue wraps around a milk-swollen nipple, immediately squeezing out a jet of thick breast-milk.  The tongue squeezes and tugs while the succubus ramps up the suction between her thick bee-stung lips.  Your body rewards her with fountains of milk, forcing her to visibly gulp and struggle to keep up with the heavy flow.  Milk runs freely down the [skin.type] on your chest, pooling around the succubus' groin and your own as the unattended nipple[if ((todo("player.totalBreasts()") > 2))]s[/if] can't help but dribble in sympathy.[pg][/if][if ((biggestLactation() >= 4))]Her flexible tongue wraps around a milk-bloated nipple, immediately releasing a massive spray of cream that pours into her gullet, nearly choking her.  You stifle a giggle and pull her closer.  Thankfully, her determined tongue manages to stay in place and start tugging your nipple about, releasing even more of your over-large milk production.  She struggles, her throat and cheeks bulging from your explosive output of milk, until it overwhelms her and begin to pour out of her nose.  More milk pours from your unoccupied nipple[if ((todo("player.totalBreasts()") > 2))]s[/if] in sympathy, drenching your [skin.type] with creamy goodness until it puddles on your captive demon.[pg][/if][if ((totalNipples() == 2))]As your first nipple drains, you move her to your other breast, being sure to motivate her cunt by grinding it with your [foot].  She squeals and sucks harder, emptying the last of your milk with a cute burp.  [/if][if (((totalNipples() > 2) && (totalNipples() < 6)))]As your first [nipple] drains, you forcibly move her to the next, unleashing a fresh batch of milk for her to feast upon.  Eventually, it too dries up, so you migrate her onwards to your next [nipple].  After she drains each of your [$ totalNipples()], you smile happily at your now emptied breasts.  [/if][if ((totalNipples() >= 6))]As your first [nipple] drains, you force her over to the next, unleashing even more milk for her to feast upon.  In time, that [nipple] also empties and you rotate her on to the next.  The cycle repeats seemingly endlessly as you work her from nipple to nipple, relieving the insistent pressure of your breasts and slowly filling her with your milk.  [/if][if (((todo("player.averageLactation()") * todo("player.totalBreasts()")) < 6))]Her belly bulges slightly from all the breast-milk she's consumed.[pg][else]The succubus looks bloated and pregnant from all the milk you've forced into her.  She sloshes and moans incoherently from the strain of it all.[pg][/if]Despite the relief your [allbreasts] now feel, your [vag][if ((cockTotal() > 0))] and [cocks] feel hungrier than ever.  [else] feels hungrier than ever.  [/if]You shove your crotch into your milk-dazed foe's white-stained visage, grinding your [vag] into her mouth until you cum all over her[if ((cockTotal() == 0))][if ((vaginalWetness(0) >= 5))], soaking her with girl-cum.[else][if ((vaginalWetness(0) <= 2))], slicking her face with girlish cum.[else], drenching her with a deluge of girlcum.[/if][/if][else], and unloading a wave of hot spunk into her hair.[/if][pg]You push her over, noting that her freed fingers immediately bury themselves in her demonic snatch, loudly squelching as she tends to her own arousal.  Her perfect visage is a mess, coated with musky girlcum[if ((cockTotal() > 0))] and a thick layer of spunk[/if].[pg]You turn away with a bemused sigh.  When you glance back, she has vanished![do stat lust += -(50)][do fx sexReward("Default", "Nipples")][do fx sexReward("Default", "Tits")][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.rape_cerberus_style"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:541"
todo: 0
---
[do flag TIMES_BEATEN_SERAPH_WITHOUT_LOSING += 1][Themonster] slowly backs away from you as its strength and charms wane, replaced by sheer terror. Your sensitive nose picks up a scent… the scent of a bitch in heat, ready to be bred by a mighty alpha… the slut is actually wet and ready for you and your twinned pricks react accordingly, hardening as a blob of steaming semen drops from your tip.[pg]You shut off any protest from the bitch with a deafening roar, pouncing on your target and grabbing it by both arms as you lift the toy right above your twin corrupted dog dicks smearing your burning pre on the omnibus/succubus labia. You’re going to fuck that bitch pregnant with your seed. Soon, every cocksleeve of Mareth will know they belong to you.[pg]It takes you mere seconds to properly align the tip of your dual erections with both holes before you slide your new toy along your throbbing erections. Ceraph's/The demon's body is now bloated with the sheer thickness of your members, her belly visibly giving out to accommodate your insertion. She desperately tries to pull out but with the work of gravity in tandem with your throbbing hardness working against her, all she does is fuel your lust in a flimsy attempt that only serves to jerk you off more.[pg]Your left side growls in pleasure as your right side lecherously licks the demon's right breast…  Controlling them all the time can grow tiresome, and besides, you feel like letting them do what they want as you savor the ripples of the succubus cunt instinctively trying to draw the sperm out of your balls. The bitch can cry those alligator tears all she wants, you know that in truth, she's thoroughly enjoying being subject to your mighty cock. The thought of forcing the slut on her knees so you can fuck her throat next hit you for a moment but you sternly remember the bitch is just soulless flesh hardly worth your time aside from relieving the pressure in your balls. This worthless pile of meat is unworthy of being anywhere close to your beta.[pg]You buck into her with increasing aggression as she squeezes her legs together, clenching her inner walls against you as she draws out a long moan, desperately trying to milk you of everything you have to offer as she cums. Her juices lubricate you further as your cocks throb with increasing intensity, twitching in barely contained anticipation.[pg]Your three heads unleash a bellowing roar as you buck into her with all your might, shoving both your cocks as deep into her as you can reach, forcing her to take in every last ounce of cum as you unload it all into her. Her stomach deforms as she's helpless before the waves of jizz you deposit into her. Her belly bloats before you slowly pull out, your hot cum falling to the ground beneath you.[pg]You toss the used toy to the ground now that you're done with it, taking your leave from the crumpled demon.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.kill_demon"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: [{"label": "Leave", "goto": "@camp"}, {"label": "Take Skull", "goto": "demon_scene.take_skull"}, {"label": "Harvest", "goto": "demon_scene.harvest_bones", "if": "(perk.PrestigeJobNecromancer)"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:554"
todo: 0
---
[do flag TRUE_DEMONS_KILLED += 1]You make a quick work of the [if ((monster.name == "succubus"))]succubus[/if][if ((monster.name == "incubus"))]incubus[/if][if ((monster.name == "omnibus"))]omnibus[/if][if ((monster.name == "cow succubus"))]cow succubus[/if][if ((monster.name == "mino incubus"))]mino incubus[/if] before dragging the corpse away. That's one less foul creature prowling the realms. [if (perk.Purifier)][do fx purifyDemonBonus()][/if][if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "demon_scene.harvest_bones"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:579"
todo: 0
---
You take your time to harvest material. You acquired [$ (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1))] bones![do fx addPerkValue("PrestigeJobNecromancer", 1, (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1)))][do goto @camp]

<<<SCENE>>>
---
id: "demon_scene.harvest_demon_bones"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:583"
todo: 0
---
You take your time to harvest material. You acquired [$ (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1))] bones![do fx addPerkValue("PrestigeJobNecromancer", 1, (fn("camp_make_winions.maxDemonBonesStored") - perkv('PrestigeJobNecromancer', 1)))]

<<<SCENE>>>
---
id: "demon_scene.take_skull"
npc: "demon_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/BlightRidge/DemonScene.as:576"
todo: 0
---
[do fx takeItem("DEMSKLL")]
