<<<PACK>>>
<<<SCENE>>>
---
id: "atlach_nacha_scene.encounter"
npc: "atlach_nacha_scene"
image: null
gates: []
effects: []
choices: [{"label": "Surrender", "goto": "atlach_nacha_scene.become_atlach", "if": "((!((perk.TransformationImmunity2 && (perkv('TransformationImmunity2', 1) == 1)))) && (todo(\"AtlachNachaRace.fullTfCheck(player)\")))"}, {"label": "Fight", "goto": "atlach_nacha_scene.fight_atlach", "if": "((!((perk.TransformationImmunity2 && (perkv('TransformationImmunity2', 1) == 1)))) && (todo(\"AtlachNachaRace.fullTfCheck(player)\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/AtlachNachaScene.as:23"
todo: 2
---
[if ((perk.TransformationImmunity2 && (perkv('TransformationImmunity2', 1) == 1)))]By luck or by sheer irony you stumble upon your old nest. It's been empty for a while now and hasn't been used ever since you left. This said some of your old minions came over and paid tribute leaving some treasure by your web. You take the gems and leave back for the labyrinth.[do stat gems += 500][do goto @camp][else][if (todo("AtlachNachaRace.fullTfCheck(player)"))]As you enter the next room, you immediately recognize the place. Several nearby webs catch your eye, you know you've been here before!

Blazing red eyes open within the darkness at the other side of the vast room with a piercing gaze directed at you. You feel a need to submit to this creature as if some deeply ingrained instincts told you it was the right and most just decision in the world and to go against it would be the worst decision in existence.

It would be so easy to give in to the compulsion nagging at your brain right now. On the other hand, you could also fight the fiendish spider back again and leave before things get worse. What will you do?[else]As you enter the next room, you become increasingly wary of the environment. Webs intermingle everywhere in a complex and haunting display sometimes forming something not unlike eldritch symbols and patterns. The room is vast and you can even spot what appears to be shining treasure to the far end, however there is little doubt that this conveniently placed loot is well guarded. As you approach to grab the items your foot gets glued to the web and in an effort to pull it off you cause the webbing to shake on the entirety of the room. You try and back off as countless amounts of red lights appear in the darkness in front of you, the disgusting sounds of tentacles rubbing one after another being heard as a nightmarish creature slowly skitters moves out of the shadow as to access its prey.

This horror has the body of a spider but way too many eyes to be one. It has eyes on its leg head and even backs but the most horrifying is its face. The thing's face has no mouth, just a wriggling amalgam of rapidly moving tentacles, which flail about wildly in anticipation! You got caught into its web and there's a little way you can escape unless you defeat it if only temporarily.

[do combat AtlachNacha][/if][/if]

<<<SCENE>>>
---
id: "atlach_nacha_scene.become_atlach"
npc: "atlach_nacha_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/AtlachNachaScene.as:50"
todo: 10
---
You find yourself unable to fight it anymore. You want this thing, regardless of what. Want it for what? Your body walks to the beast without the permission of your mind. You know that you will find out what it wants soon enough.

The spider hisses in approval at your approach. It gently picks you up, as you face the being. It shifts as you gaze upon its horrid face, it's an unholy bouquet of tentacles, all writhing before you. The tentacle parts way, revealing a large rod, not unlike a 16-inch-long penis.

While you admire the thing in awe, the spider brutally shoves you down into the erect member, hilting itself fully into your [if (hasVagina())][vag].[else][asshole].[/if] You yelp from the intrusion, before you relish from the deep, throbbing penetration as the tentacles wrap around your legs, pulling you to the writhing mass of the creature's head. Through the length within you, you begin feeling the rest of the creature's body, discovering nerves you didn't know you even had as your spine begins to somehow prolong itself inside the rod that constantly fucks you.

You can feel your mind intertwining with the arachnid. The two of you used to be separate entities, now connected by mutual lust like the perfectly aligned piece of the same puzzle. Through this connection, you feel a [if (hasVagina())]second cunt[else]slit[/if] beneath your spider abdomen, dripping in excitement.[if (!(hasVagina()))] Such a strange accommodation, one you know you'll get pleasure out of.[/if] Your upper body is now locked in a constant copulating state you drool in bliss as you feel something slide out from your lower half, which causes an even more intense sensation to overtake you.

This… this is an ovipositor… this is how you will expel the fertilized eggs you will be producing from now on. Clarity dawns on your lust-addled mind as you come to the realization that you are at long last complete. It takes you a few minutes to slowly get used to your new state of mind and body and adapt to the pleasure from your constantly orgasming top half, now seeking out even greater sensations to feel with your spider genitals.

You turn around on your eight legs surveilling the room, this was a good nest while it lasted but now you have places to go and eggs to lay. You are completely satisfied with merging with your host or perhaps were you the host? Does it matter? You know it doesn't anymore as you head back into the labyrinth.[do stat cor += 100][if (!(hasVagina()))][do fx createVagina()][/if][do fx vaginaType(5)][do fx createPerk("SpiderOvipositor", 0, 0, 0, 0)][do fx createPerk("TransformationImmunity2", 1, 0, 0, 0)][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.ATLACH_NACHA")][/if][do fx createPerk("Venomancy", 0, 0, 0, 0)]

Everything makes so much sense now. You were blind to the truth but thanks to the voice of the master in your head your eyes are now open. You have access to knowledge you thought you didn't possess about your reality and the reality between the reality. Such knowledge is not for your mind alone though you want to share it with the world. Their blindness and mind untouched by him is a disease and you just happen to have the cure.  (**Gained Perk: Insanity!**)[do fx createPerk("Insanity", 0, 0, 0, 0)][do fx removeAllRacialMutation()]

<<<SCENE>>>
---
id: "atlach_nacha_scene.fight_atlach"
npc: "atlach_nacha_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/AtlachNachaScene.as:100"
todo: 0
---
You ain't gonna let this thing mess with your brain any longer. You draw your weapon prepared to engage it![do combat AtlachNacha]

<<<SCENE>>>
---
id: "atlach_nacha_scene.defeated_by"
npc: "atlach_nacha_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/AtlachNachaScene.as:106"
todo: 0
---
You fall to the ground defeated [if ((player.lust >= maxOverLust()))]by your growing lust[/if][if (((player.inte <= 0) || (player.wis <= 0)))]as you lose your grip on reality going insane[/if]. The last thing anyone will hear from you is your tortured screams as the nightmarish spiders cocoons you. What will happen to you from now on is perhaps too horrible to be told and you will lose your sanity long before you die of fatigue, serving as this creature's plaything until you no longer can go on with your life.

[do fx gameOver()]

<<<SCENE>>>
---
id: "atlach_nacha_scene.defeat"
npc: "atlach_nacha_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/AtlachNachaScene.as:114"
todo: 0
---
You barely manage to force the spider back into the back of the room as you finally escape the web rushing for the exit, your nightmarish pursuer only meters away from you as you finally leave the room. It claws and flail but you prove faster and manage to outrun it. This was a close one but now you can keep on exploring the labyrinth.

[if ((status.TFDealer2 && (statusv("TFDealer2", 2) < 1)))][do fx addStatusValue("TFDealer2", 2, 1)][else][do fx createStatusEffect("TFDealer2", 0, 1, 0, 0)][/if][do goto @camp]

<<<SCENE>>>
---
id: "chaos_chimera_scene.encounter"
npc: "chaos_chimera_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/ChaosChimeraScene.as:14"
todo: 1
---
You finally find the center of the labyrinth, somewhat exhausted. You can see the rose from here in all its dark beauty. As you are about to approach it, a monstrous creature lands right in front of you. This beast has no less than four heads! A dragon on the left, a lion in the center, a goat on the right and, at the tip of its tail, the head of a snake! All four heads roar a warning at you as the beast stands up on its leonine legs, easily twelve feet tall, its massive wings opening in a threatening display revealing nothing short of four erect thirty inches cock already drooling precum!

"*Foolish intruder, you've walked to your death. You come seeking the rose? Let's see how long your search lasts once you're in the belly of the beast!*"

**It's too late to run as you're fighting the chaos chimera!**[do combat ChaosChimera]

<<<SCENE>>>
---
id: "chaos_chimera_scene.defeated_by"
npc: "chaos_chimera_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/ChaosChimeraScene.as:24"
todo: 0
---
[if (isGoo())]You fall down in a puddle, defeated and the Chimera approaches you.

"*Meh, I retire what I said, you're likely not edible! However, I'm not done with you yet.*"

Its four cocks rise to full mast and you know what will follow. Normally, such a length should terrify you, however, the idea of taking in such a large amount of fluids is way too delicious for you to pass on. You gush toward the monster’s dicks and open wide, inserting the quad cocks in your jelly-like body as you shape yourself to accommodate the beast. The chimera is swift to respond, fucking your throat, two breasts, and pussy with beastial fervor.

"*Aaaaaarh this is perfect. Slimes are poor meals but make for ideal cocksleeves!*"

Your body shape is bloated with the chimera dicks, deforming into a messy puddle, but this quad penetration is the best fuck you ever had. Soon the beast erupts into your form, flooding your body with at least its size equivalent in cum. You slowly slide off his cocks examining yourself in amazement. What an intake of fluid! Your insides were dyed white and now they are slowly returning back to your original color as you metabolize the nutrients… This fuck alone helped you recover from the battle. You're about to challenge the beast to a rematch but you are so full you instead fall asleep. You have no knowledge of what happened next but when you woke up you're at the labyrinth entrance, still alive. You can only guess after having its way with you, the Chimera had no interest in keeping you here. It seems you will have to start over.

[do stat HP = maxHP()][do goto ebon_labyrinth.enter_dungeon][else]As you fall down defeated you register the chimera approaching your prone body, a sadistic smile on each of its heads as its four cocks rise to full mast. These things... they're way too big, you will likely be split apart! You’re brutally thrown on your back the beast aligning with your holes and...

What follows is too horrible to describe with words alone as the monster raped you with such bestial brutality, you were almost grateful it sent you to the afterlife before meal time.[if ((fn("shouldra_follower.followerShouldra") && !(status.ShouldraOff)))] Well surprisingly, thanks to Shouldra’s swift action before your death, you did somehow partially survive the horrible experience at the cost of yourself becoming a ghost. However without a physical body to prolong your adventure all you are left with is haunting the labyrinth and possessing the body of its many denizens and or occasional adventurers for fun. Not that Shouldra ever disapproved of it.[/if]

[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "chaos_chimera_scene.defeat"
npc: "chaos_chimera_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/ChaosChimeraScene.as:53"
todo: 0
---
You stand victorious over the beast as you finish the abomination off, avenging all of the people it’s killed. You use the Snake neck of the chimera in order to cover the rose’s deadly thorns, so as not to prick yourself, and head back to camp with your prize.

[do flag ALVINA_FOLLOWER = 18][do goto @camp]

<<<SCENE>>>
---
id: "dark_slime_empress_scene.encounter"
npc: "dark_slime_empress_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DarkSlimeEmpressScene.as:11"
todo: 0
---
As you enter the next room, the first thing you hear are the moans. You’re greeted to quite a sight for before you hundreds of slimy shape are making out, fucking each other in the most blatently obsene display you've ever seen. Confused, you try and figure if you stepped into some kind of orgy until you notice one slime at the back of the room who stands out. Wearing a crown seemingly made of goop, this regal purple woman sits on a pair of stone slabs, which serves it as a makeshift throne.

"*Why now my loyal subjects, it seems we have a guest, welcome to my domain intruder I hope you intend on joining the feast in my honor of course. Guests… are always welcome.*"

All of the slime suddenly drop their activities, drooling at you with keen interest. You've got a very bad feeling. This is when you notice that all of them are linked to one another through small trails of slime on the ground. The slimes take on a makeshift formation, drawing what appears to be slimy spears and bows all pointed at you.

Seeing this, you try to run for it but the purple empress waves her hand, slime sealing shut the exit behind you, the only exit out of this room. The slime giggles, the crowd imitating it shortly.

"*I hope you are in the mood because you and I are soon going to become very intimate.*"

**It's too late to escape now, it's a fight!**[do combat DarkSlimeEmpress]

<<<SCENE>>>
---
id: "dark_slime_empress_scene.defeated_by"
npc: "dark_slime_empress_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DarkSlimeEmpressScene.as:23"
todo: 0
---
As you fall defeated the slimes all cover you, encasing you in jelly.

"*It is but customary that one should bow or kneel before their empress. Some punishment is in order.*"

The slime begins to violate you in every way possible. You want to scream in pleasure but when you do the slime takes advantage of your open mouth to pour down your throat. You feel yourself melt and dissolve as your memory and mind become increasingly confused. You are [name] but at the same time you are Clarissa, Elisabeth and Sabrina, a hundred confusing names float into your mind until you finally understand. You are one but many, everything and nothing, just one consciousness amongst the hundreds that live within the empress’s immortal jelly. Your body is made of slime but there is only one core to rule them all, the core of your beloved empress. The first order she gives is an easy one, to resume the feast and you’re all too happy to partake. A few months later a new human will visit this hall, it will be your greatest pleasure to give him or her a warm, gooey welcome.

[do fx gameOver()]

<<<SCENE>>>
---
id: "dark_slime_empress_scene.defeat"
npc: "dark_slime_empress_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DarkSlimeEmpressScene.as:33"
todo: 0
---
The empress’s purple legion falter for an instant, the slime blocking the exit falling off. You don't wait for the sovereign to recover her composure and rush for the exit, the empress screaming orders as you leave. Thankfully slimes are not overly fast and you manage to make it back to the corridor junction you came from.

[if ((status.TFDealer1 && (statusv("TFDealer1", 1) < 1)))][do fx addStatusValue("TFDealer1", 1, 1)][else][do fx createStatusEffect("TFDealer1", 1, 0, 0, 0)][/if][do goto @camp]

<<<SCENE>>>
---
id: "draculina_scene.encounter"
npc: "draculina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DraculinaScene.as:23"
todo: 39
---
[if ((todo("player.racialScore(Races.DRACULA)") >= 22))]As you explore the labyrinth, you find yourself in a familiar room. Nonchalantly, you push open the large, unassuming stone door to enter the vampire's lair. If you were another person, this would certainly be your demise, being but another snack for the entity that dwells here, but in your case, you are a different type of deal entirely. You enter the dwelling without hesitation, ears perking up to your surroundings as you locate your kind easily, spotting her resting by a large stalactite.

You fly to her in silence, surprising her with a sudden embrace as she is unable to track a heartbeat, something you lack entirely.

She recoils, trying to shake you off, "*What the hell, who are you, weirdo?! And where did you come from?!*"

Without giving her any more time to react, you tell her what she did to you, confiding gently as you sensually sink your fangs into her neck, eliciting a pleased moan from the woman as you suck on her blood with a gentle passion. You do not need to offer any further words, for her body and gestures follow in your steps.

She sinks her fangs into your sensitive neck y[if (((gender() > 0) || (breastRating(0) >= 1)))]our [if (hasCock())][cock] hardens and throbs [/if][if ((gender() == 3))]while your [/if][if (hasVagina())]pussy gushes a cascade of girlcum, falling down your body with a wet plopping sound to the ground below [/if][if ((breastRating(0) >= 1))][if ((gender() > 0))]and y[/if]our nipples harden with each seductive stroke she gives you, gliding her fingers over your form[/if]. Y[/if]ou begin to pant with pleasure and unrestrained arousal as your blood is drained whilst she feels up every inch of your body she can.

[if (hasCock())]A silky palm gently takes hold of your [cock], dexterous fingers caressing the sensitive flesh before guiding it into her set of velvety folds. Accepting her ministrations, you ardently push past her labia, filling her with every inch she so eagerly craves, thrusting into her at a gentle place as her warmth clutches onto you tighter, trying to pull you back in after each thrust.

Your thrusts elicit a soft moan from her as she tries to clamp down on you further, her grip is feverish as she leans into you. She leans back closer to you, the feeling of her cool flesh brushing closer against you as she tries to envelop herself deeper within your embrace, eager for what love you can offer her. You return with a more forceful thrust back into her cunt, clutching onto her tighter.

Your climax nears closer, unable to hold back from her unholy embrace, you thrust harder into her, hilting your dick inside her as far as you can push before you cum into her. You continue thrusting, your body not bothering with any sense of fatigue. Eager to explore the limit of your stamina, you thrust back into her with greater vigor as she moans eagerly, clamping tightly as you can feel her girlcum coating your [cock]. The wet, sloshing sounds as you pound into her fill the cave as you flood her with load after load of your defiled cum.[if ((cumQ() >= 4000))] You are filling her with so much cum,  you have to support her as she's almost starting to lose her grip with the weight of your endless load.[/if]

[/if][if ((hasVagina() && !(hasCock())))]A silken hand gently slides up from your labia before it parts the folds of your dripping cunt, the fingers expertly circling your clit as she digs a finger past your lips, digging for your sweet spot in a teasing effort to make you cum. Not one to be outdone, you reciprocate to your partner using your dexterous digits to explore and tease her drenched pussy. You both bring each other to orgasm several times, uncaring of the world around you nor the passing of time. There is no such thing as exhaustion to stop you, either.

[/if]Several hours pass before you realize the pair of you have been having sex nonstop to the point you’ve completely lost track of time. It takes a great effort of willpower from you to remove your fangs from her neck before you gently tap on her shoulder. She reluctantly releases you a few seconds later and politely cleans the corner of her mouth with her wings before addressing you directly.

She sighs softly, still partially enthralled with your presence, "*Next time, you should definitely give a warning, the surprise sex came out of nowhere.*"

If you had warned her, it wouldn’t be surprise sex, would it? She’s sure one to talk. Isn’t ambushing people down a dark cave, by definition, a surprise?

Thoroughly satisfied, you bid your sire to take care and head back down into the labyrinth.

[if (hasCock())][do fx sexReward("vaginalFluids", "Dick")][else][do fx sexReward("vaginalFluids")][/if][do fx takeItem("VAMPBLD")][do goto @camp][else]As you turn the next corner, you end up face to face with a large stone door. Lacking any other options, you force the door open with a loud grinding noise and enter what appears to be a large, cavernous section. The door slowly closes behind you with a loud clang. Startled by the sudden noise, bats take off into the black depths. Your [skin] crawls, almost like you’re being watched.

Is it your imagination, or are there unfriendly eyes spying on you from the murky shadows? You hear the scraping of metal upon stone in the distance, steadily encroaching upon you. You ready yourself for combat, and a labyrinth minotaur suddenly charges out of the shadows. You brace yourself for his charge, but to your shock, he ignores you, attempting to run past you in a blind panic. Your gaze follows the panicked bull; a blurry shadow grabs him just as he reaches the door. With a sound somewhere between a moo and a scream of terror, he kicks at the shadow, his fingers digging desperately into the stone in a futile attempt to pry the door open.

The shadow thickens, wrenching the poor creature off his feet. For the first time, he looks at you, eyes open in a wordless, desperate plea for help. Before you can make much sense of this, his hulking form is dragged across the floor, nails scrabbling on the stone floor as he screams for help into the darkness. The panicked sound of the bull muffled in an instant, utterly extinguished. You take a wary stance and keep progressing forward. Whatever took this brute is still out there. The cave system seems to stretch for a while, and you're about to reach its end when you hear a sudden rush of air to your right.

[if (((player.wis >= 150) || ((player.wis < 150) && ((roll("draculina_scene.encounter#2:0", 100) + round((player.wis * 0.5))) > 100))))]Your sixth sense suddenly warns you of impending doom, and you roll forward to avoid being grappled by whatever that thing you detected behind you. You turn around and adopt your fighting stance.

"*Oh my… so lively, so strong and smart too I can't believe you made it all the way down here. A shame I'm hungry at the time, as one minotaur is hardly enough to satiate me. See, I would do a curtsy and present myself properly, but I'm afraid it won't matter. What good is a name given to someone who's about to die?*"

The creature in front of you appears to be a beautiful, ivory white skinned succubus with flowing blonde hair. Her sharp, hungry red eyes fixates on you with the glare of a fox cornering a rabbit. She would look like an ordinary succubus, save perhaps for two alarming details. One being her overgrown wingspan, giving her wings the appearance and coverage of a cloak and two, the large canine she sports in her mouth that she licks sensually.

You know demons can be found everywhere in this damned labyrinth, but this 'thing' is no ordinary fiend. From the way she talks to her mannerisms she exudes a form of dark and sinister nobility. [if (todo("DivaScene.instance.isCompanion()"))]Diva could pretend and act all she wants in her make believe world of hers, this girl is no pretender. The terrifying aura of unholy power surrounding her is all too real![/if] She suddenly folds her wings and takes off with a deafening screech, the cave wall reverberating the sound endlessly as bats begin to swarm around her hovering form in the thousands, answering the call of this monstrosity like loyal soldiers to a general. You're almost grateful the demoness doesn't attack you while you reel back from the blasting soundwave, though you suspect she simply wants to savor the fight, draining you slowly until you can no longer resist.

"*Try and entertain me, adventurer. Struggle all you want too, It'll make the blood pump faster before I drain it dry.*"

With no choice but to defend yourself, you prepare for combat as the blood sucker chuckles.

[do combat Draculina][else]You’re about to run away when two wings wrap strongly around you restraining your body. Your captor looks like a demon with white ivory skin, blood red eyes and a surprising amount of strength.

"*Oh my… What a cute morsel I just got here. I can't believe you made it all the way down here and alive nonetheless, what with being oblivious and all. A shame I'm hungry at the time, as one minotaur is hardly enough to satiate me.*"

You struggle against her but she has a grip stronger then steel.

Your batty tormentor gives you a charming, if not fanged, smile as she takes a whiff of your neck.

[if (((!(todo("player.blockingBodyTransformations()")) && (gender() > 0)) && ((hasVagina() && isVirgin(0)) || (todo("player.racialScore(Races.VAMPIRE)") >= 10))))][if ((todo("player.racialScore(Races.VAMPIRE)") >= 10))]"*My, oh my… someone here is quite special. Is that…*" She takes another deep inhale along your neck, "*Vampire blood I smell in your veins? It's newly awakened, impure and somewhat still mixed with the faint echo of… mmm human blood?*"

She taps her chin thoughtfully then seems to come to a decision.

"*How about I help you fully awaken the power that is within you. Oh, it will cost you, but I'm sure by the time I'm done, you will thank me with all of your soul…*" She laughs as if she’d just made a fine joke. "*Quite literally, you see. Not that you’ll need it.*" She brings her mouth to your ear, slowly, almost sensually. "*Thanks for the meal!*"

Panicking, you realize what she’s about to do, you begin struggling. She proves too strong for you in your weakened state, easily keeping hold of you. Without further delay, she brings her fangs down, biting into your neck. You gasp, an empty, hollow feeling spreading from her fangs as she begins to suck, warm droplets of your blood spilling down your neck. Dizzy, head reeling, you fall, only to have her hold you, the hollow, horrible feeling spreading down your neck and into your body. Your skin becomes clammy and pale, losing all color as she slowly empties you of all your blood, leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She gives you a playful lick before biting at her hand, drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts with violence!

[else]"*My oh my… a virgin maiden? You're turning out to be quite the prize. A pure girl and an adventurer too, your blood must be of the most noble of vintages. And best of all you brought it all the way here… right into my lap.*"

You struggle in her grip. Now that you are too weak to resist her you remember the bull and stare back into her eyes, fearful of what she could do to you!

She licks your neck, her long, fiendish tongue rolling obscenely onto your skin and leaving a trail of saliva.

"*Mmm salty…*"

Without any delay, the fiend bites into your neck drawing your blood drop by drops. Your skin becomes even more pallid as she slowly empties you of all your blood leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She cleanses your wound with her tongue before biting at her hand drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts!

[/if]You fall on all fours, groaning in pain and clawing at the ground as your form ripples, the corrupted blood running through you. Pleasure and pain pump through your body with each heartbeat, sending shocks of torturous pleasure through you.

[if ((player.wings.type == todo("Wings.NONE")))]You hear a horrifying ripping noise as your back stretches and tears to allow new bones to expand, black as tar and lighter than many of the bones in your body. These new bones shift under your shoulder blade, worming their way to the skin. Burying you in a wracking pain, they violently break through your skin, spattering your blood everywhere. You let out a bone-chilling scream, your wounds slowly closing on their own. You reflexively close your new wings around you in a pointless effort to protect yourself from the pain, but it won’t stop.

[/if]Your throat aches like you have skipped drinking water and have instead been sipping on ashes instead for days. You crave uncontrollably for something to sate your thirst[if ((player.faceType == todo("Face.VAMPIRE")))][else] as your canines elongate and sharpen into a form evolved to pierce skin and sate that thirst[/if].

Y[if (hasCock())]our cock begins to harden, pumping a ridiculous amount of blood[if ((todo("player.demonCocks()") > 0))][else] as your dick takes on a more fiendish shape matching that of demons[/if].[if (hasBalls())] Your balls begin to churn as unholy powers amass into your gonads, your ballsack glowing purple with accumulated black magic as your they grow by a few inches.[/if] The black cum rush through your urethra as you explode into a corruption induced orgasm, your dick unloading ropes after ropes of demonic cum[/if][if ((gender() == 3))]. Once your cock finishes unloading, y[/if][if (hasVagina())]our vagina begins to juice itself as you practically orgasm repeatedly to the fiendish pleasure of your cunt being reshaped and remodeled into something far more far more pleasurable. Your brand new upgraded succubus vagina continues orgasming a few more time as black sludge mixed with purple fluids begins to flood out of your cunt[/if] causing you to twitch uncontrollably on the ground as drop by drop of your soul is expelled, eventually leaving you empty.

For an incalculable amount of time, you lay there grasping at the ground and twitching as your body is ravaged by both pleasure and pain. You long lost count of the time, has it been minutes? Hours? Days?!? While your tortured scream of agony and moans of pleasure draws the nearby curious they quickly run the fuck off the moment they see your lust crazed gaze as well as what your turning into, not wanting anything to do with that not even for a chance to fuck you from behind!

As pain and pleasure ramp up your heart goes into hyperdrive beating an immeasurable speed before suddenly… nothing? Confused, you suddenly realize the gravity of the situation, you no longer have a heartbeat. It looks like from any healer’s perspective, you died… Yet your body keeps on living against all logic. With this you finally became a true vampire.[if (flag.SILLY_MODE_ENABLE_FLAG)] You feel a vague compulsion to go mock a priest and kill a Nazi bitch…You are a REAL. FUCKING. VAMPIRE.[/if]

You begin to stand up looking around as you fold your wings. A stray sound catches your attention and, in the blink of an eye, you fly to its destination. It’s a single minotaur… alone… vulnerable. You begin to salivate abundantly as you suddenly dive out of the darkness and embrace him from behind. The bull begins to struggle but your newfound strength quickly overpowers him. Pleasure rushes to your brain as you dig in, sinking your teeth into his throat, sucking out his blood. Sucking, drinking, feeding, fucking… ain't no difference to you anymore as each liter you sip out of the minotaur brings you to orgasm [if (hasVagina())]your cunt juicing itself [/if][if ((gender() == 3))]as [/if][if (hasCock())]your penis shooting ropes after ropes of demon cum [/if]on the minotaurs back. The minotaur suddenly falls off to the ground completely devoid of blood and you wipe your chin in disappointment as you realize you killed him. One's not enough it'll never be enough, you want more blood and want it now! You get back to moving looking for blood.

[do stat cor += 100][if (!(perk.Familiar))][do fx createPerk("Familiar", 0, 0, 0, 0)][/if][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.DRACULA")][/if][do fx removeAllRacialMutation()]
**Gained Perk: Soulless!** [$ todo("PerkLib.Soulless.desc()")][do fx createPerk("Soulless", 0, 0, 0, 0)][do fx createPerk("Undeath", 0, 0, 0, 0)][do fx createPerk("TransformationImmunity2", 8, 0, 0, 0)]
**Gained Perk: Transformation Immunity**

[if (todo("combat.inCombat"))][else][do goto @camp][/if][else]"*Mmmmm, adventurers blood… shame that you're no virgin. I might've kept you around. Oh well, don't hate me for what I'm about to do. It's the fate of prey like you, to become a predator’s meal.*"

She sinks her fang into your neck, and you struggle feebly as she drains you dry. Once you're nothing but an empty husk, she drops your cadaver to the ground. She takes off, wiping her fangs with a handkerchief, making way to her cave to tend to her next victim. Your story, sadly, ends here, just another victim of the Labyrinth.

[do fx gameOver()][/if][/if][/if]

<<<SCENE>>>
---
id: "draculina_scene.defeated_by"
npc: "draculina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DraculinaScene.as:87"
todo: 36
---
As you fall down defeated, a soft, gentle hand picks and holds your back, just as you're about to hit the ground. Your batty tormentor gives you a charming, if not fanged, smile as she takes a whiff of your neck.

[if (((!(todo("player.blockingBodyTransformations()")) && (gender() > 0)) && ((hasVagina() && isVirgin(0)) || (todo("player.racialScore(Races.VAMPIRE)") >= 10))))]As you fall to the ground, defeated, a soft, gentle hand lifts you in a soft embrace as you're about to hit the ground. Your batty tormentor gives you a charming, if not fanged, smile as she takes a whiff of your neck.

[if ((todo("player.racialScore(Races.VAMPIRE)") >= 10))]"*My, oh my… someone here is quite special. Is that…*" She takes another deep inhale along your neck, "*Vampire blood I smell in your veins? It's newly awakened, impure and somewhat still mixed with the faint echo of… mmm human blood?*"

She taps her chin thoughtfully then seems to come to a decision.

"*How about I help you fully awaken the power that is within you. Oh, it will cost you, but I'm sure by the time I'm done, you will thank me with all of your soul…*" She laughs as if she’d just made a fine joke. "*Quite literally, you see. Not that you’ll need it.*" She brings her mouth to your ear, slowly, almost sensually. "*Thanks for the meal!*"

Panicking, you realize what she’s about to do, you begin struggling. She proves too strong for you in your weakened state, easily keeping hold of you. Without further delay, she brings her fangs down, biting into your neck. You gasp, an empty, hollow feeling spreading from her fangs as she begins to suck, warm droplets of your blood spilling down your neck. Dizzy, head reeling, you fall, only to have her hold you, the hollow, horrible feeling spreading down your neck and into your body. Your skin becomes clammy and pale, losing all color as she slowly empties you of all your blood, leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She gives you a playful lick before biting at her hand, drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts with violence!

[else]"*My oh my… a virgin maiden? You're turning out to be quite the prize. A pure girl and an adventurer too, your blood must be of the most noble of vintages. And best of all you brought it all the way here… right into my lap.*"

You struggle in her grip. Now that you are too weak to resist her you remember the bull and stare back into her eyes, fearful of what she could do to you!

She licks your neck, her long, fiendish tongue rolling obscenely onto your skin and leaving a trail of saliva.

"*Mmm salty…*"

Without any delay, the fiend bites into your neck drawing your blood drop by drops. Your skin becomes even more pallid as she slowly empties you of all your blood leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She cleanses your wound with her tongue before biting at her hand drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts!

[/if]You fall on all fours, groaning in pain and clawing at the ground as your form ripples, the corrupted blood running through you. Pleasure and pain pump through your body with each heartbeat, sending shocks of torturous pleasure through you.

[if ((player.wings.type == todo("Wings.NONE")))]You hear a horrifying ripping noise as your back stretches and tears to allow new bones to expand, black as tar and lighter than many of the bones in your body. These new bones shift under your shoulder blade, worming their way to the skin. Burying you in a wracking pain, they violently break through your skin, spattering your blood everywhere. You let out a bone-chilling scream, your wounds slowly closing on their own. You reflexively close your new wings around you in a pointless effort to protect yourself from the pain, but it won’t stop.

[/if]Your throat aches like you have skipped drinking water and have instead been sipping on ashes instead for days. You crave uncontrollably for something to sate your thirst[if ((player.faceType == todo("Face.VAMPIRE")))][else] as your canines elongate and sharpen into a form evolved to pierce skin and sate that thirst[/if].

Y[if (hasCock())]our cock begins to harden, pumping a ridiculous amount of blood[if ((todo("player.demonCocks()") > 0))][else] as your dick takes on a more fiendish shape matching that of demons[/if].[if (hasBalls())] Your balls begin to churn as unholy powers amass into your gonads, your ballsack glowing purple with accumulated black magic as your they grow by a few inches.[/if] The black cum rush through your urethra as you explode into a corruption induced orgasm, your dick unloading ropes after ropes of demonic cum[/if][if ((gender() == 3))]. Once your cock finishes unloading, y[/if][if (hasVagina())]our vagina begins to juice itself as you practically orgasm repeatedly to the fiendish pleasure of your cunt being reshaped and remodeled into something far more far more pleasurable. Your brand new upgraded succubus vagina continues orgasming a few more time as black sludge mixed with purple fluids begins to flood out of your cunt[/if] causing you to twitch uncontrollably on the ground as drop by drop of your soul is expelled, eventually leaving you empty.

For an incalculable amount of time, you lay there grasping at the ground and twitching as your body is ravaged by both pleasure and pain. You long lost count of the time, has it been minutes? Hours? Days?!? While your tortured scream of agony and moans of pleasure draws the nearby curious they quickly run the fuck off the moment they see your lust crazed gaze as well as what your turning into, not wanting anything to do with that not even for a chance to fuck you from behind!

As pain and pleasure ramp up your heart goes into hyperdrive beating an immeasurable speed before suddenly… nothing? Confused, you suddenly realize the gravity of the situation, you no longer have a heartbeat. It looks like from any healer’s perspective, you died… Yet your body keeps on living against all logic. With this you finally became a true vampire.[if (flag.SILLY_MODE_ENABLE_FLAG)] You feel a vague compulsion to go mock a priest and kill a Nazi bitch…You are a REAL. FUCKING. VAMPIRE.[/if]

You begin to stand up looking around as you fold your wings. A stray sound catches your attention and, in the blink of an eye, you fly to its destination. It’s a single minotaur… alone… vulnerable. You begin to salivate abundantly as you suddenly dive out of the darkness and embrace him from behind. The bull begins to struggle but your newfound strength quickly overpowers him. Pleasure rushes to your brain as you dig in, sinking your teeth into his throat, sucking out his blood. Sucking, drinking, feeding, fucking… ain't no difference to you anymore as each liter you sip out of the minotaur brings you to orgasm [if (hasVagina())]your cunt juicing itself [/if][if ((gender() == 3))]as [/if][if (hasCock())]your penis shooting ropes after ropes of demon cum [/if]on the minotaurs back. The minotaur suddenly falls off to the ground completely devoid of blood and you wipe your chin in disappointment as you realize you killed him. One's not enough it'll never be enough, you want more blood and want it now! You get back to moving looking for blood.

[do stat cor += 100][if (!(perk.Familiar))][do fx createPerk("Familiar", 0, 0, 0, 0)][/if][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.DRACULA")][/if][do fx removeAllRacialMutation()]
**Gained Perk: Soulless!** [$ todo("PerkLib.Soulless.desc()")][do fx createPerk("Soulless", 0, 0, 0, 0)][do fx createPerk("Undeath", 0, 0, 0, 0)][do fx createPerk("TransformationImmunity2", 8, 0, 0, 0)]
**Gained Perk: Transformation Immunity**

[if (todo("combat.inCombat"))][else][do goto @camp][/if][else]"*Mmmmm, adventurers blood… shame that you're no virgin. I might've kept you around. Oh well, don't hate me for what I'm about to do. It's the fate of prey like you, to become a predator’s meal.*"

She sinks her fang into your neck, and you struggle feebly as she drains you dry. Once you're nothing but an empty husk, she drops your cadaver to the ground. She takes off, wiping her fangs with a handkerchief, making way to her cave to tend to her next victim. Your story, sadly, ends here, just another victim of the Labyrinth.

[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "draculina_scene.defeat"
npc: "draculina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DraculinaScene.as:97"
todo: 0
---
Damn it no matter how much damage you inflict her she just doesn't seem to weaken. Every time she drinks some of your blood it's like she gets a second wind!

"*So fiesty! I will enjoy draining every last drop out of you! Come on, surrender, I will make your death quick and beautiful.*"

As she dive bombs at you, you desperately throw a rock at her and it strikes her right onto the head causing her to crash a fair distance away.

"*I was going to make your death beautiful. But after that little stunt?*" She spits some blood from her mouth, where the rock had struck. "*Now, I think I’ll just rip your sweet little head off, and drink from there!*"

Not taking any further chances, you use this opening to run to the damn door. With all your adrenaline and desperation giving you strength, you use all of your might on the stone door, forcing it open. You slip out quickly, and as you turn to close it, you see her, wings spread and mouth wide open as she rips through the air toward you. Startled, you slam the door shut, bracing yourself against it. You hear a loud *crunch*, followed by the smooth shuffling of feet.

"*You won’t get away!*" She howls, her voice shaking the stone. You hold the door shut as a rain of smaller objects ram into the door, and you realize that you can’t hold the door shut forever. As she screeches on the other side, you see a simple candelabra beside the door. Thinking fast, you grab the stand, using it to bar the door shut and take off without a second thought. You book it, fleeing as fast as you can to get away from here before the monster breaks down the door, the only obstacle between you and her. Now, back to a relative safety, you're ready to resume exploring.

[do goto @camp]

<<<SCENE>>>
---
id: "draculina_scene.defeated_bad_end"
npc: "draculina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DraculinaScene.as:109"
todo: 0
---
"*Mmmmm, adventurers blood… shame that you're no virgin. I might've kept you around. Oh well, don't hate me for what I'm about to do. It's the fate of prey like you, to become a predator’s meal.*"

She sinks her fang into your neck, and you struggle feebly as she drains you dry. Once you're nothing but an empty husk, she drops your cadaver to the ground. She takes off, wiping her fangs with a handkerchief, making way to her cave to tend to her next victim. Your story, sadly, ends here, just another victim of the Labyrinth.

[do fx gameOver()]

<<<SCENE>>>
---
id: "draculina_scene.become_dracula"
npc: "draculina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/DraculinaScene.as:116"
todo: 33
---
[if ((todo("player.racialScore(Races.VAMPIRE)") >= 10))]"*My, oh my… someone here is quite special. Is that…*" She takes another deep inhale along your neck, "*Vampire blood I smell in your veins? It's newly awakened, impure and somewhat still mixed with the faint echo of… mmm human blood?*"

She taps her chin thoughtfully then seems to come to a decision.

"*How about I help you fully awaken the power that is within you. Oh, it will cost you, but I'm sure by the time I'm done, you will thank me with all of your soul…*" She laughs as if she’d just made a fine joke. "*Quite literally, you see. Not that you’ll need it.*" She brings her mouth to your ear, slowly, almost sensually. "*Thanks for the meal!*"

Panicking, you realize what she’s about to do, you begin struggling. She proves too strong for you in your weakened state, easily keeping hold of you. Without further delay, she brings her fangs down, biting into your neck. You gasp, an empty, hollow feeling spreading from her fangs as she begins to suck, warm droplets of your blood spilling down your neck. Dizzy, head reeling, you fall, only to have her hold you, the hollow, horrible feeling spreading down your neck and into your body. Your skin becomes clammy and pale, losing all color as she slowly empties you of all your blood, leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She gives you a playful lick before biting at her hand, drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts with violence!

[else]"*My oh my… a virgin maiden? You're turning out to be quite the prize. A pure girl and an adventurer too, your blood must be of the most noble of vintages. And best of all you brought it all the way here… right into my lap.*"

You struggle in her grip. Now that you are too weak to resist her you remember the bull and stare back into her eyes, fearful of what she could do to you!

She licks your neck, her long, fiendish tongue rolling obscenely onto your skin and leaving a trail of saliva.

"*Mmm salty…*"

Without any delay, the fiend bites into your neck drawing your blood drop by drops. Your skin becomes even more pallid as she slowly empties you of all your blood leaving you on the brink of death. Just as you thought she was going to drain you dry, her fangs retract from your neck. She cleanses your wound with her tongue before biting at her hand drawing her own blood.

"*Let me… kiss you.*"

Abruptly, she pulls you into a lewd, passionate kiss, passing her potent blood directly to you. You feel yourselves overcome by change as your half broken body reacts!

[/if]You fall on all fours, groaning in pain and clawing at the ground as your form ripples, the corrupted blood running through you. Pleasure and pain pump through your body with each heartbeat, sending shocks of torturous pleasure through you.

[if ((player.wings.type == todo("Wings.NONE")))]You hear a horrifying ripping noise as your back stretches and tears to allow new bones to expand, black as tar and lighter than many of the bones in your body. These new bones shift under your shoulder blade, worming their way to the skin. Burying you in a wracking pain, they violently break through your skin, spattering your blood everywhere. You let out a bone-chilling scream, your wounds slowly closing on their own. You reflexively close your new wings around you in a pointless effort to protect yourself from the pain, but it won’t stop.

[/if]Your throat aches like you have skipped drinking water and have instead been sipping on ashes instead for days. You crave uncontrollably for something to sate your thirst[if ((player.faceType == todo("Face.VAMPIRE")))][else] as your canines elongate and sharpen into a form evolved to pierce skin and sate that thirst[/if].

Y[if (hasCock())]our cock begins to harden, pumping a ridiculous amount of blood[if ((todo("player.demonCocks()") > 0))][else] as your dick takes on a more fiendish shape matching that of demons[/if].[if (hasBalls())] Your balls begin to churn as unholy powers amass into your gonads, your ballsack glowing purple with accumulated black magic as your they grow by a few inches.[/if] The black cum rush through your urethra as you explode into a corruption induced orgasm, your dick unloading ropes after ropes of demonic cum[/if][if ((gender() == 3))]. Once your cock finishes unloading, y[/if][if (hasVagina())]our vagina begins to juice itself as you practically orgasm repeatedly to the fiendish pleasure of your cunt being reshaped and remodeled into something far more far more pleasurable. Your brand new upgraded succubus vagina continues orgasming a few more time as black sludge mixed with purple fluids begins to flood out of your cunt[/if] causing you to twitch uncontrollably on the ground as drop by drop of your soul is expelled, eventually leaving you empty.

For an incalculable amount of time, you lay there grasping at the ground and twitching as your body is ravaged by both pleasure and pain. You long lost count of the time, has it been minutes? Hours? Days?!? While your tortured scream of agony and moans of pleasure draws the nearby curious they quickly run the fuck off the moment they see your lust crazed gaze as well as what your turning into, not wanting anything to do with that not even for a chance to fuck you from behind!

As pain and pleasure ramp up your heart goes into hyperdrive beating an immeasurable speed before suddenly… nothing? Confused, you suddenly realize the gravity of the situation, you no longer have a heartbeat. It looks like from any healer’s perspective, you died… Yet your body keeps on living against all logic. With this you finally became a true vampire.[if (flag.SILLY_MODE_ENABLE_FLAG)] You feel a vague compulsion to go mock a priest and kill a Nazi bitch…You are a REAL. FUCKING. VAMPIRE.[/if]

You begin to stand up looking around as you fold your wings. A stray sound catches your attention and, in the blink of an eye, you fly to its destination. It’s a single minotaur… alone… vulnerable. You begin to salivate abundantly as you suddenly dive out of the darkness and embrace him from behind. The bull begins to struggle but your newfound strength quickly overpowers him. Pleasure rushes to your brain as you dig in, sinking your teeth into his throat, sucking out his blood. Sucking, drinking, feeding, fucking… ain't no difference to you anymore as each liter you sip out of the minotaur brings you to orgasm [if (hasVagina())]your cunt juicing itself [/if][if ((gender() == 3))]as [/if][if (hasCock())]your penis shooting ropes after ropes of demon cum [/if]on the minotaurs back. The minotaur suddenly falls off to the ground completely devoid of blood and you wipe your chin in disappointment as you realize you killed him. One's not enough it'll never be enough, you want more blood and want it now! You get back to moving looking for blood.

[do stat cor += 100][if (!(perk.Familiar))][do fx createPerk("Familiar", 0, 0, 0, 0)][/if][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.DRACULA")][/if][do fx removeAllRacialMutation()]
**Gained Perk: Soulless!** [$ todo("PerkLib.Soulless.desc()")][do fx createPerk("Soulless", 0, 0, 0, 0)][do fx createPerk("Undeath", 0, 0, 0, 0)][do fx createPerk("TransformationImmunity2", 8, 0, 0, 0)]
**Gained Perk: Transformation Immunity**

[if (todo("combat.inCombat"))][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "eye_tyrant_scene.encounter"
npc: "eye_tyrant_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/EyeTyrantScene.as:11"
todo: 0
---
While exploring the depth of the labyrinth, you hear the sound of something dripping on the ground in the far distance. As you turn the corner, you run into a black rippling form of tentacle mounted eyestalks. Tar-like fluids drip from the creature to the ground in constant drops. You're too stunned by this eldritch oddity to notice the eyestalks all stopped moving to point and stare at you, the floating horror turning over itself gaze unblinking to reveal the form of a pale beautiful human half dripping with black goop. Everything about her body would look normal if not for the single all encompassing red eye below her black hairs and above her nose. She smiles revealing sharp teeth before a voice echo in your head coming from seemingly nowhere.

"*Yes… that is it stare into my eye… lose yourself inside, there is nothing but this eye you should ever look into.*"

For a moment you succumb, mumbling incoherently and walking to this beautiful eye calling to you, but the sound of the dripping fluid on the ground suddenly jars you to reality. You swiftly back away just before she tries and wraps her arms around you. Realising you snapped out of her dominating gaze the woman attacked.

[do combat EyeTyrant]

<<<SCENE>>>
---
id: "eye_tyrant_scene.defeated_by"
npc: "eye_tyrant_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/EyeTyrantScene.as:20"
todo: 0
---
You fall to the ground defeated yet for some reason you are not reduced to ashes by the gazer. Instead your gaze is caught once more into its all encompassing eye.

"*Stay here… with me*"

Afterward you begin to lose the notion of time. You've been living in the depths with this thing for years now, satisfying its many appetites as they come. When she's hungry you go get her food and when she's in the mood you willingly offer your body to please her. She has all but subdued your willpower entirely making you its permanent willing slave. All you care about is to please the mistress now. Every now and then the mistress rewards you and feeds you off course, can't exactly let you starve to death. You think you're forgetting something important however... didn't you have a mission, a duty? It does not matter though so long as your mistress is happy you are happy.

[do fx gameOver()]

<<<SCENE>>>
---
id: "eye_tyrant_scene.defeat"
npc: "eye_tyrant_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/EyeTyrantScene.as:30"
todo: 0
---
You watch in confusion as the omni eyed girl simply vanishes from existence with a growl of anger. Well the passage ahead of you is free now so might as well take it.

[if ((status.TFDealer2 && (statusv("TFDealer2", 1) < 1)))][do fx addStatusValue("TFDealer2", 1, 1)][else][do fx createStatusEffect("TFDealer2", 1, 0, 0, 0)][/if][do goto @camp]

<<<SCENE>>>
---
id: "hellfire_snail_scene.encounter"
npc: "hellfire_snail_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HellfireSnailScene.as:13"
todo: 0
---
[if (((perk.FireAffinity || perk.AffinityIgnis) && (flag.HELLFIRE_SNAIL_ENC == 1)))]You turn the corner expecting to run into yet another monster out to badly hurt you but sigh in relief as you run into the fire snail girl instead.

"*Hey it's you again. Having fun down there?*"

Well you could say that, in a way, yes you are having fun down there.

"*So uh I've been getting antsy of late could you help me out with…*"

You shut her up right away with a smoldering kiss of your own. Burning pleasure running down your spine as she covers you with her blanket like undercarriage. You return her hug by gently imprinting your hands into her generous breasts. [do fx advanceMinutes(15)]The snail giggles at your pleasant attention and begin to grind her lubricated pussy against [if (hasCock())]your burning cock[else]yours[/if] in earnest. Blazing goop and other fluids begins to mingle as the two of you make it out the other residents of the labyrinth either oblivious or too scared to interfere with your smoldering mating session. This might also be because both of you spray fire and lava everywhere as part of mating and despite you both being immune to each other the unlooker likely wouldn't. The mating is deliberately slow, gentle and calculated with no single movement wasted as unlike most of Mareth denizen your current partner likes it nice and slow taking her time to make everything count.

You reach your peak and erupt in orgasm, your partner following short mere seconds after[if (hasCock())] as you fill her smoldering lovehole with [race] seeds[/if][if (!(hasCock()))] as your girl juice mix with hers[/if].

"*Uwaaa so long since last I had real sex, most of my partners dies before I even reach the climax. Thank you so much hun for helping me out.*"

Hey if this can help her be less of a hazard to everyone around her then why not, you're glad she appreciates it.

"*Hey before you go have a vial of this, I don't know if you will find it useful but who knows.*"

She hands you a vial of her saliva before you head out back in the labyrinth and resume your exploration.

[do fx sexReward("vaginalFluids", "Default")][do fx takeItem("FSNAILS")][do goto @camp][else]As you turn the corner, you run into what appears to be a massive rock blocking the passage. You try to move it but[if ((player.tallness < 120))] to no avail the thing is as heavy as it looks. Your hand begins to burn up as[/if] the rock suddenly raise in temperature and you swiftly remove them before being burnt. You are set on your guard as a feminine voice calls out.

"*Hey who's the pervert molesting my ass!?! This is most unfair! Share back the fun!*"

The rock now red with heat begins to seethe magma as something not unlike a reddish tail slides out from beneath it. On the other side the torso of a comely humanoid woman appears or you would call it human if not for the red skin, glowing ember eyes, drooling mouth and two antenna poking from the front atop her blazing hair! The volcanic snail girl eyes you with the kind of drooly obsessed expression you've only seen on slime girls and her intentions become clear as day, she intends to force herself on you![if ((flag.HELLFIRE_SNAIL_ENC < 1))][do flag HELLFIRE_SNAIL_ENC = 1][/if][do combat HellfireSnail][/if]

<<<SCENE>>>
---
id: "hellfire_snail_scene.defeated_by"
npc: "hellfire_snail_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HellfireSnailScene.as:34"
todo: 1
---
The snail girl catches you before you even hit the floor, a wide gooey smile on her face.

"*Aw, no need to be so aggressive, I know exactly what you need! A BIG warm hug!*"

[if ((perk.FireAffinity || perk.AffinityIgnis))]No way, she's going to hug you!? You scream in panic trying to get free but it's pointless as she has you beneath her shell now. However friendly she is, your body isn't made to endure such crazy heat. Or is it? To your surprise you actually feel comfortable in her grasp and even begin to relax, returning the hug and gently imprinting your hands into her generous breasts.[do fx advanceMinutes(15)]The snail giggles at your pleasant attention and begin to grind her lubricated pussy against [if (hasCock())]your burning cock[else]yours[/if] in earnest. Blazing goop and other fluids begins to mingle as the two of you make it out the other residents of the labyrinth either oblivious or too scared to interfere with your smoldering mating session. This might also be because both of you spray fire and lava everywhere as part of mating and despite you both being immune to each other the unlooker likely wouldn't. The mating is deliberately slow, gentle and calculated with no single movement wasted as unlike most of Mareth denizen your current partner likes it nice and slow taking her time to make everything count.

You reach your peak and erupt in orgasm, your partner following short mere seconds after[if (hasCock())] as you fill her smoldering lovehole with [race] seeds[/if][if (!(hasCock()))] as your girl juice mix with hers[/if].

"*Uwaaa so long since last I had real sex, most of my partners dies before I even reach the climax. Thank you so much hun for helping me out.*"

Hey if this can help her be less of a hazard to everyone around her then why not, you're glad she appreciates it.

"*Hey before you go have a vial of this, I don't know if you will find it useful but who knows.*"

She hands you a vial of her saliva before you head out back in the labyrinth and resume your exploration.

[do fx sexReward("vaginalFluids", "Default")][do fx takeItem("FSNAILS")][do goto @camp][else]No way, she's going to hug you!? You scream in panic, trying to get free but it's pointless as she has you beneath her shell now. However friendly she is, your body isn't made to endure such crazy heat. You perish in silence, your screams muffled by her massive chest as you pretty much disintegrate into her arms. You’re long dead before the lonely snail even realises she's hugging ashes.

[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "hellfire_snail_scene.defeat"
npc: "hellfire_snail_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HellfireSnailScene.as:51"
todo: 0
---
You beat up the snail girl so hard her shell end upside down! She desperately tries to get back on her belly but is stuck swinging from side to side, you get the opportunity to run past her.

[if ((status.TFDealer1 && (statusv("TFDealer1", 3) < 1)))][do fx addStatusValue("TFDealer1", 3, 1)][else][do fx createStatusEffect("TFDealer1", 0, 0, 1, 0)][/if][do goto @camp]

<<<SCENE>>>
---
id: "hellfire_snail_scene.hellfire_snail_sex"
npc: "hellfire_snail_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HellfireSnailScene.as:59"
todo: 0
---
[do fx advanceMinutes(15)]The snail giggles at your pleasant attention and begin to grind her lubricated pussy against [if (hasCock())]your burning cock[else]yours[/if] in earnest. Blazing goop and other fluids begins to mingle as the two of you make it out the other residents of the labyrinth either oblivious or too scared to interfere with your smoldering mating session. This might also be because both of you spray fire and lava everywhere as part of mating and despite you both being immune to each other the unlooker likely wouldn't. The mating is deliberately slow, gentle and calculated with no single movement wasted as unlike most of Mareth denizen your current partner likes it nice and slow taking her time to make everything count.

You reach your peak and erupt in orgasm, your partner following short mere seconds after[if (hasCock())] as you fill her smoldering lovehole with [race] seeds[/if][if (!(hasCock()))] as your girl juice mix with hers[/if].

"*Uwaaa so long since last I had real sex, most of my partners dies before I even reach the climax. Thank you so much hun for helping me out.*"

Hey if this can help her be less of a hazard to everyone around her then why not, you're glad she appreciates it.

"*Hey before you go have a vial of this, I don't know if you will find it useful but who knows.*"

She hands you a vial of her saliva before you head out back in the labyrinth and resume your exploration.

[do fx sexReward("vaginalFluids", "Default")]

<<<SCENE>>>
---
id: "hydra_scene.encounter"
npc: "hydra_scene"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "hydra_scene.sex", "if": "(isNaga())"}, {"label": "Pass", "goto": "hydra_scene.pass", "if": "(isNaga())"}, {"label": "Fight", "goto": "@ext:startCombat", "if": "(isNaga())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HydraScene.as:13"
todo: 1
---
The first telltale that something might have gone really wrong is the hissing, which seems to come from all around the room. The only warning you get of the impending attack is a sudden move of the shadows as a massive snake head bites the air mere inches from your face. You ready for battle as several huge snakes comes out of the shadow, each connected to a single junction to what appears to be the body of a very tall woman.

[if (isNaga())]"*Why, would you look at that, how did you little grass snake make it all the way here. Are you perhaps lost?*"

Sometimes you forget that as a naga your body language allows you to understand snakes of all kinds. You reply to the hydra that you're exploring the labyrinth in search of power and treasures.

"*Um well there's no treasure I know of in this room but perhaps if you can help me with my arousal problem I’d be willing to give you something close to the first. A hydra scale, nothing short, nothing less. That is of course if becoming like me is of any interest to poor puny you. So how about it?*"

[if ((status.TFDealer1 && (statusv("TFDealer1", 2) < 1)))][do fx addStatusValue("TFDealer1", 2, 1)][else][do fx createStatusEffect("TFDealer1", 0, 1, 0, 0)][/if][else]She hisses in perfect coordination with the snakes, her slitted eyes fixating you obsessively, as a drooling gaping slit at the junction between the snakes and her human body tells you exactly what she wants from you. You don't feel you should indulge her however and as such ready to battle.

[do combat Hydra][/if]

<<<SCENE>>>
---
id: "hydra_scene.sex"
npc: "hydra_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HydraScene.as:36"
todo: 0
---
Clearly no cock in the world aside from those of a giant way bigger then your own size would ever fit her massive cunt. This said you got something way bigger then a cock. Her eyes widen and she drools from all six mouths in anticipation as you coil your tail around a nearby wooden log into a spring shape. You made a fleshy dildo three meters long and at least 20 inch thick just for her.

Without asking for permission the horny hydra picks up your coiled tail and shove it inside her gaping maw of a cunt using your entire tail length up to the thigh to fuck herself like never before. You take great care not to uncoil your tail until your feel her clamping and drenching you all the way to the shoulder in giantess juices. The hydra, now fully satisfied pulls you out and depose you on the ground.

"*Oh god, it's been so long since I last touched myself. Here you may have this.*"

She hands you a large scale easily as big as your hand making it clear that you must eat it to gain its power before waving you off.

"*Stay safe down here little grass snake, not everyone is friendly and I’d hate to think you could be eaten.*"

[do fx takeItem("HYDRASC")]

<<<SCENE>>>
---
id: "hydra_scene.pass"
npc: "hydra_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HydraScene.as:45"
todo: 0
---
You decline politely but say you will think about it. The semi disappointed hydra shrugs and lets you exit the room.

<<<SCENE>>>
---
id: "hydra_scene.defeated_by"
npc: "hydra_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HydraScene.as:50"
todo: 0
---
You fall to the ground in a heap, absolutely defeated. You barely register her shadow towering above your prone form as she picks you up like a doll and proceeds to pull you toward her gaping pussy, lights soon shuts out as you’re squeezed and rammed deeper and deeper past the entrance until you no longer see it. This will sadly eventually prove to be a one way trip as you reach an area even her hands cannot reach, vanishing within her fleshy depths were the lack of oxygen will eventually get the better of you.

[do fx gameOver()]

<<<SCENE>>>
---
id: "hydra_scene.defeat"
npc: "hydra_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/HydraScene.as:58"
todo: 0
---
You thought you had won but, to your frustration, the hydra just keeps on regenerating its wounds. It’s incapacitated for now but it could get back up ready to attack at anytime. You grab a token of her defeat and run for the room exit, back to the previous junction.

[if ((status.TFDealer1 && (statusv("TFDealer1", 2) < 1)))][do fx addStatusValue("TFDealer1", 2, 1)][else][do fx createStatusEffect("TFDealer1", 0, 1, 0, 0)][/if][do goto @camp]

<<<SCENE>>>
---
id: "living_failure_scene.encounter"
npc: "living_failure_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/LivingFailureScene.as:10"
todo: 0
---
As you enter the room, you are greeted right away by a monstrosity not meant to exist in the waking world.

In front of you, sitting in the middle of a pond of ever flowing cum is a 15 feet tall abomination. The creature has the body of a grown man with the head and hooved legs of a goat and that would be weird enough if not for the quartet of bat wings and tentacles at its back. The heart tipped tail alone is enough to hint at its demonic origin but you could have figured that out simply from how vigorously its first set of claw tipped hands jerk its two massive erupting horse cocks under which a quarter of melon sized balls constantly churn with more vile fluids. The thing seems locked in constant orgasm as if the corruption within its body was so unstable the only option was to constantly cum it out yet at the same time it is frozen in a meditative pose, both legs crossed and its two free hand palm to palm as if praying. You're just about to leave when the thing suddenly speaks arcane power sealing your exit with a barrier. Behind the pleasure glazed expression of its eyes you can see its malevolent intensions. It's not going to let you leave.

[do combat LivingFailure]

<<<SCENE>>>
---
id: "living_failure_scene.defeated_by"
npc: "living_failure_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/LivingFailureScene.as:19"
todo: 0
---
As you fall defeated by the fiend the last thing you see is the opening orifice of his massive dick as it proceeds to swallow you in. Past this point your death is left to speculation but most scholars agreed that these details were best left ignored and forgotten just like the horror you fought.

[do fx gameOver()]

<<<SCENE>>>
---
id: "living_failure_scene.defeat"
npc: "living_failure_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/LivingFailureScene.as:26"
todo: 0
---
The fiend concentration wavers as one of his rebeling vagina tentacles encapsulate one of his erupting cock. The monster loses control of his magic if only for an instant causing the barrier to shatter. Not one to miss an opportunity you run away escaping this fiend back in the labyrinth however by chance you manage to bottle some of that oozing black fluid it was cuming.

[do goto @camp]

<<<SCENE>>>
---
id: "mindbreaker_scene.encounter"
npc: "mindbreaker_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/MindbreakerScene.as:10"
todo: 0
---
You turn around a corner of the labyrinth and come face to face with some kind of strange tentacle woman. She looks surprised at first then smirks as many eyes on her forehead and tentacle hairs open.

"*Did you come here for a brain wash?.. No worries, I will handle it. Soon your mind will be as beautiful as mine.*"

You ready yourself for a fight, this girl is clearly an enemy!

<<<SCENE>>>
---
id: "mindbreaker_scene.defeated_by"
npc: "mindbreaker_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/EbonLabyrinth/MindbreakerScene.as:16"
todo: 2
---
[if (hasCock())]You black out as she begins to fuck with your brain. When you wake up you feel somewhat weird. It would seem the creature abused of your penis for several hours while you were unconscious. Furthermore your balls grew larger and more ripe with cum.

[else]You blackout as she begins to fuck with your brain. When you wake up you feel somewhat weird but also the vivid memory of a cave somewhere in the mountains haunts your mind. Perhaps you should seek it out.

[/if][do stat cor += 5][do goto @camp]
