<<<PACK>>>
<<<SCENE>>>
---
id: "hell_hound_scene.hellhound_encounter"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:33"
todo: 1
---
You hear a fiery howl as a demonic, two-headed beast-man leaps out in front of you![do combat HellHound]

<<<SCENE>>>
---
id: "hell_hound_scene.hellhound_rapes_player"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:43"
todo: 3
---
[if ((player.lust >= maxOverLust()))]Overcome by sexual desire, you submit to the hungry hellhound.

[else]Too weak to continue fighting, you fall to your knees.

[/if]The heads of the hellhound grin with desire as he rises onto his hind legs. As the hellhound stands before you, your eyes widen at the sight of its equipment: a pair of eight-inch long black rods, one above the other, with a sack containing a quad of flaming balls underneath. As the hound swaggers closer, you gulp at the thought of what those fiery balls are going to be pumping into you. You are helpless against the hellhound as he pushes you onto your [if ((player.lowerBody == todo("LowerBody.HOOFED")))]hocks and knees[else]hands and knees[/if] and positions himself behind you. He grips you with his clawed hands on your shoulders and easily holds you in place. The powerful creature is easily able to get past your [armor], and you feel one of his rods brush against your [butt].  A shudder shoots through your body as he brings his two heads down to either side of your own, his hot canine breath blowing past your ears. He stays there for a few moments, completely still... before suddenly pulling his heads back and [if (((vaginaCount() > 0) && !(isNaga())))]slamming his twin dicks into your [vag] and your [asshole].  [else]slamming his lower dick into your [asshole], while rubbing the other between the cheeks of your [butt].  [/if][if (((vaginaCount() > 0) && !(isNaga())))][if ((vaginalCapacity() < monster_cockArea(0)))]You feel an intense mixture of sensations in your lower body as your [asshole] feels like it is being torn apart, while your [vag] is filled with an intense pleasure at being filled with the creature's large member.  [else]Your lower body explodes with pain as the hellhound forces himself in too quickly for either your [asshole] or your [vag] to handle.  [/if][if (isVirgin(0))]**You are no longer a virgin!  **[/if][if (todo("player.cuntChange(monster.cockArea(0), false)"))]The beast howls as your [vag] is stretched to accommodate the large shaft.  [/if]The hellhound pants for a few seconds before continuing.  [if ((vaginalWetness(0) < 2))]The pause gives your [vag] time to moisten, ensuring the next thrust won't be quite as rough.  [/if]This time the beast starts pumping in and out more gently, only a short distance at a time as the hellhound continues panting.  As the pain in your [asshole] fades, you start feeling pleasure to match the sensations rising from your [vag]. Each thrust of the beast's twin manhoods bring you closer and closer to your peak.

As you reach your climax, the beast howls, and you feel its incredibly hot seed pour into you.  [if ((player.cor < 40))]You moan as your insides begin to heat up. The uncomfortably hot sensation only grows as more and more of its fiery seed is pumped into your body. After what feels like an eternity, the beast pulls out of you. He gives your [vag] and your [asshole] a single extended lick with its long dog-like tongue before running off out of sight. The tainted heat inside you proves to be too much, and you pass out. After some time passes, you wake up to find the corrupt warmth inside you has thankfully faded away. You're able to stand up again, but the damage is done, and the creature's seed has left you feeling rather weak.[else]His flaming seed brings about a pleasure you had not expected; your insides feel like they are burning with passion and power.  It is an incredible and fiery experience, one that you don't think you could have had if it wasn't for the power of corruption that you've gained since you got here. Too soon, the beast pulls out of you.  He gives your [vag] and your [asshole] a single extended lick with his long dog-like tongue before he runs off. You quickly look over and manage to catch a glimpse of its tail before it disappears from view, just before your body falls into a deep sleep. When you wake, you can still feel the afterglow of the hot seed inside you.[/if][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_HELL_HOUND", "INCUBATION_HELL_HOUND", 101)][/if][else]Your lower body explodes with pain as the hellhound forces himself in too quickly for your [asshole] to handle. He pauses and pants for a few seconds, but you barely have enough time to catch your breath before the beast starts thrusting in and out again. However, this time the beast starts pumping in and out more gently, only a short distance at a time as the hellhound continues panting.  As the pain in your [asshole] fades, you start feeling strong pleasure from it. Each thrust of the beast's lower manhood, combined with the upper one tickling and teasing your [butt] above it brings you closer and closer to your peak.

As you reach your climax, the beast howls, and you feel its incredibly hot seed pour into you and onto your back.  [if ((player.cor < 40))]You moan while trying to break free to get the heat off your back... but the beast keeps a firm grip on you as more and more of its fiery seed is pumped into and onto your body. After what feels like an eternity, the beast pulls out of you. He gives your [asshole] a single extended lick with his long dog-like tongue before running off out of sight. You are finally able to roll around and get the heat off of your back, but you can do nothing about the tainted warmth inside you. The heat proves to be too much, and you pass out. After some time passes, you wake up to find the fire inside you has thankfully faded away. You're able to stand up again, but the damage is done, and the creature's seed has left you feeling rather weak.[else]His flaming seed brings about a pleasure you had not expected; your insides feel like they are alight with passion and power. You feel a similar joy on your back, and your muscles feel like they are being massaged from the heat.  It is an incredible and fiery experience, one that you don't think you could have had if it wasn't for the power of corruption that you've gained since you got here. Too soon, the beast pulls out of you, giving your [asshole] a single extended lick with its long dog-like tongue before running off. You quickly look over and manage to catch a glimpse of its tail before it disappears from view, just before your body falls into a deep sleep. When you wake, you can still feel the afterglow of the flaming seed inside you.[/if][do fx sexReward("cum", "Vaginal")][/if][do fx sexReward("cum", "Anal")][do fx buttChange(monster_cockArea(0), true)][if ((player.cor < 40))][do stat tou += -(2)][do stat cor += 1][else][do stat cor += 1.5][/if][do goto @camp]

<<<SCENE>>>
---
id: "hell_hound_scene.hell_hound_post_fight_options"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: [{"label": "Slay", "goto": "hell_hound_scene.kill_hellhound", "if": "(0)"}, {"label": "Get Licked", "goto": "hell_hound_scene.hell_hound_gets_raped", "if": "((player.lust >= 33))"}, {"label": "Fuck", "goto": "hell_hound_scene.hell_hound_propah_rape", "if": "((player.lust >= 33)) && ((hasVagina() && !(isNaga())))"}, {"label": "TakeBothIn", "goto": "hell_hound_scene.take_both_in", "if": "((player.lust >= 33)) && (isLiliraune())"}, {"label": "Dominate", "goto": "hell_hound_scene.rape_cerberus_style", "if": "((player.lust >= 33)) && (isRace(todo(\"Races.CERBERUS\"), 1))"}, {"label": "Leave", "goto": "@camp", "if": "((player.lust >= 33))"}, {"label": "Leave", "goto": "@camp", "if": "(!((player.lust >= 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:86"
todo: 3
---
[if (0)]The hellhound's flames dim, and the heads let out a whine before the creature slumps down, defeated and nearly unconscious[if (todo("monster is InfestedHellhound"))], and yet still drooling worms.[else].[/if][else]Unable to bear [if (todo("monster is InfestedHellhound"))]its unnatural arousal, the infested[else]hurting you anymore, the[/if] hellhound's flames dim as he stops his attack. The two heads look at you, whining plaintively.  The hellhound slowly pads over to you and nudges its noses at your crotch.  It seems he wishes to pleasure you.

[/if][if ((player.lust >= 33))][if (0)]  You find yourself musing that you could probably take advantage of the poor 'doggy'.  Do you fuck it?[else]You realize your desires aren't quite sated.  You could let it please you[if ((hasVagina() && !(isNaga())))] or make it fuck you[/if].  What do you do?[/if][else][if (0)]You're not aroused enough to rape your enemy.'.[else]You turn away, not really turned on enough to be interested in such an offer.[/if][/if]

<<<SCENE>>>
---
id: "hell_hound_scene.hell_hound_gets_raped"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:118"
todo: 1
---
[if ((gender() == 0))]The two heads stare at your lack of sexual endowments for a few seconds before looking up at you sadly.  With a whine, the hellhound wanders off.  Feeling rather unsatisfied, you think that you should probably fix your lack of sexual 'parts'...[do goto @camp][/if]

<<<SCENE>>>
---
id: "hell_hound_scene.hell_hound_master_encounter"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "hell_hound_scene.accept_crazy_presences", "if": "((flag.HELLHOUND_MASTER_PROGRESS == 0))"}, {"label": "No", "goto": "hell_hound_scene.decline_crazy_presences", "if": "((flag.HELLHOUND_MASTER_PROGRESS == 0))"}, {"label": "Yes", "goto": "hell_hound_scene.give_up_lethicite", "if": "((!((flag.HELLHOUND_MASTER_PROGRESS == 0))) && ((flag.HELLHOUND_MASTER_PROGRESS == 1)))"}, {"label": "No", "goto": "hell_hound_scene.decline_giving_away_lethicite", "if": "((!((flag.HELLHOUND_MASTER_PROGRESS == 0))) && ((flag.HELLHOUND_MASTER_PROGRESS == 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:160"
todo: 0
---
[if ((flag.HELLHOUND_MASTER_PROGRESS == 0))]As you're wandering the mountains, you feel an odd presence in the back of your mind.  It calls out to you with promise of power and safety, but part of you feels a bit apprehensive at the prospect of giving yourself over to it.  Do you let the presence take over?[else][if ((flag.HELLHOUND_MASTER_PROGRESS == 1))]As you're wandering the mountains, you once again feel an odd presence in the back of your mind.  You're sure it is the hellhound master once again.  You look at the pink crystal in your possession, and wonder if you should exchange it for the promissed hellfire.  Do you let the presence take over and give away the Lethicite?[/if][/if]

<<<SCENE>>>
---
id: "hell_hound_scene.decline_crazy_presences"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:180"
todo: 0
---
You force the presence out of your mind.  You feel almost a bit lost after it disappears, but giving yourself over to foreign control can never be a good idea, can it?

<<<SCENE>>>
---
id: "hell_hound_scene.accept_crazy_presences"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: "hell_hound_scene.accept_crazy_presences_ii"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:189"
todo: 0
---
You relax your mind and allow the presence to fill your mind.  It takes control of your consciousness, and guides your thoughts.  You feel like you should go home, your master probably wants to meet you for the first time.  Instinctively you navigate the many twists and turns of the mountains, a path you can't remember, and don't have the presence of mind to chart.  Some time later, you emerge from the crags and passes to find an elaborate vale, filled with hellhounds.

You smile at the sight of your brothers running around, playing with each other, and fucking one another.  You can see many of both the violent twin headed and dicked hellhound males, and the more seductive twin headed and cunted hellhound females. It is also easy to see the vicious clearly heavily pregnant barghests, given the wide birth the other hounds give them once the females reach that stage.  It is quite the pack, but you can't look proudly at it for too long, you need to go see your master!

You continue your trek to the master's home, you can feel that you're close.  At the back of the vale, stands what seems to be a fort of sorts in front of a large cliff face.  At the entrance, stands a stunning indigo succubus holding the leash of a very big hellhound.  She smiles as she sees you approach and calls you over.  You happily trot over to the demon mistress and nuzzle your head against her thighs.  She takes your canine head between her hands and gives you a playful rub while saying "*Ah, what a cute little lost doggy.  You here to see the master?  Go on in, he always has time for his faithful hounds.  You're probably really lonely, I'm sure he can find a friend to join you on that beautiful body.*"  You nod at her eagerly and proceed inside.

<<<SCENE>>>
---
id: "hell_hound_scene.accept_crazy_presences_ii"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:201"
todo: 0
---
The interior of the fort is obviously just the outer fortifications of a much bigger complex that goes deep inside a cave system.  As you move further inside, you find yourself stopping in front of the kennels.  These seem to be for the strongest of the hellhounds, and those that have their own demon masters.  You see a few other incubi and succubi playing with their hellhound pets.  For the most part though, you don't pay attention to the details of the fortress.  You're far too excited to get to the deepest part and meet up with your master, so you hurry on past.

You quickly move through the kennels, the pleasure pits, and the lab to get to the inner sanctum.  Inside you find a mighty and beautiful masculine demon.  He grins as he sees you and tells you to stand up so he can get a good look at you.  You eagerly rise up onto your hind legs and give a happy yip as he starts to walk around you and examine you.  At the same time, you get a chance to have a closer look at him.  He stands about seven feet tall, and has beautifully carved muscles and dark skin.  It is quite clear that he likes the appearance of his hounds, as he takes a form that has a build that is very close to that of the male hounds.  Well, save for only having one head, having both two dicks and two cunts.  He probably samples his hounds all the time.  The thought that he might do the same to you too brings on more than a little excitement.

After getting a good look at you, he speaks up.  "*Well, well, well, how interesting!  So you were such a fan of my pets that you wanted to become one yourself, huh?  I'm flattered!*"  He takes a step back and gets a look at the whole package.  "*Very nice!  You've gotten very close to being a hellhound without my help, but it isn't a perfect job.  If I'm not mistaken, you haven't got the signature hellfire, have you?*"  He pauses for a moment, while he taps his chin and strokes one of his shafts.  "*Tell you what, If you can find me a piece of a pink crystal filled with soul power, I'll give you the power of hellfire.  Nothing else to it!  Just follow my call when you've got it, and you'll find your way back, don't worry.*"

Some time later, you find yourself at the base of the mountains.  Your mind is once again your own.  After a few moments you realize that you can still feel the faint call of the hellhound master's voice in your mind, then it's gone.  You could probably find it again without too much trouble if you just head back into the mountains, but there isn't really much point unless you've got something to trade for the hellfire he mentioned... You extract Marae's lethicite from your pack, and wonder if you really want to trade it for the hellfire he offered.[do flag HELLHOUND_MASTER_PROGRESS = 1]

<<<SCENE>>>
---
id: "hell_hound_scene.decline_giving_away_lethicite"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:219"
todo: 0
---
You push the presence out of your mind.  Maybe later you'll collect the hellfire, but for now you'd rather keep the lethicite.

<<<SCENE>>>
---
id: "hell_hound_scene.give_up_lethicite"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: [{"label": "Give Part", "goto": "hell_hound_scene.give_lethicite_piece"}, {"label": "Give All", "goto": "hell_hound_scene.give_allthelethicites", "if": "((todo(\"player.keyItemvX('Marae's Lethicite', 1)\") == 3))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:228"
todo: 1
---
You once again allow the master's will to fill you and bring you to his home.  Once again you pass through the many crags and passes of the mountains and find yourself in the hellhound valley.  The place is just as it was the last time you were here, but you don't take in the views, you have other pressing matters to deal with.  You quickly make your way across the valley to the entrance to the master's lair.

Another succubus stands guard at the entrance with another hellhound standing next to her.  She gives you a bit of a disdainful look before her hound steps forward.  "*My mistress doesn't like dealing with lower hounds.  The grand master will be glad to see you, however.  Please go right in.*"  One of its heads intones before directing you inside the fort.  Without hesitation, you rush in.

You barely spare a thought at the interior in your hurry to get to the master.  As you burst into the room, the master's eyes light up at the sight of you.  "*Ah!  It is my favorite fan.  Have you brought me a piece of that pink crystal I asked you for?*"

<<<SCENE>>>
---
id: "hell_hound_scene.give_lethicite_piece"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:245"
todo: 2
---
You produce the pink crystal and hand it to the master.  As the crystal touches his hand, he gives a low growl of pleasure and holds the crystal up to his eyes.  "*Ah yes, excellent!  Thank you so much for this tasty treat of power.*"

[if ((todo("player.keyItemvX('Marae's Lethicite', 1)") == 3))]He looks at the crystal for some time, obviously wanting to consume it all, but then breaks a small part of it and giving the crystal back to you.  "*This is enough for the hellfire, I think.  Go ahead and keep the rest, my favorite fan!*"

[else][if ((todo("player.keyItemvX('Marae's Lethicite', 1)") == 2))]He looks at the crystal for a moment, before biting off half of it and giving the other half back to you.  "*This is enough for the hellfire, I think.  Go ahead and keep the rest, my favorite fan!*"

[/if][/if][do fx addKeyValue("Marae's Lethicite", 1, -(1))]He rolls the crystal around in his mouth for a few moments before swallowing the crystal.  In a moment, white flames rise up around his body, and he gives you a wicked grin.  "*Now, let me give you the gift promised for this tribute.*"

He extracts a special cup from his throne, and starts to stroke the two of his large 10-inch pointed members with one hand.  "*Watch closely, I want you to see where this power comes from.*"  He starts to pant as the movements of his hands intensifies.  At the same time the aura concentrates on his pair of cocks, and he brings the cup in front of them.  He gives a satisfied groan, and white hot cum sprays around the cup, carrying the same flame.  Clearly he isn't finished yet, and he brings the cup under his equipment, to catch a spray of less masculine fluids, flowing out from the omnibus's other genitals.

Afterwards, there is quite the pool of hot fluids on the ground around the omnibus, but he seems to think that enough was collected into the cup and hands it to you with a smile.  "*Drink up my special friend, and partake in my hellfire.*"  You put the cup to your lips and down the hot fluid.  In moments, you feel a rush pass through your body, and your stomach fills with heat and power.  You bring out the rush, and let out a roar of corrupt flames.  The master holds out his arms and grins as the wave of hellfire passes over him.

He pants, and waits for a moment to relish the feeling that your flames gave him.  "*Now my young pet, you have the greatest power I've given my hounds.  Relish this gift!*"  he declares before sending you on your way.  Some time later, you find yourself at the base of the mountains, your will once again your own.  You take a few experimental breaths, and can easily feel the fires within you.  It seems that you do indeed now have the power to breathe hellhound flames.

After a moment, you notice that something else seems off... the world seems to be slightly tinged red.  Worried that something else might have been done to you, you find some water to look at your reflection.  After a moment of shock, you steady yourself, and slowly tell yourself that you now have visible fires in your eyes and mouth.  This is going to take some getting used to.

**You now have the power to breathe hellfire!**  (This power remains available to you so long as you maintain a corruption of at least 50.)[do stat lib += 3][do stat lust += 30][do stat cor += 6][do fx createPerk("Hellfire", 0, 0, 0, 0)][do flag HELLHOUND_MASTER_PROGRESS += 1]

<<<SCENE>>>
---
id: "hell_hound_scene.give_allthelethicites"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:276"
todo: 5
---
[do stat lust = maxOverLust()]You pull out the giant pink crystal that you stole from Merae.  At the sight of the gem, the demon's eyes go so wide, you almost can't believe that they stay in his head.  "*Is that what I think... yes, YES! This is quite the prize you have brought me, my wonderful imitator!*"  He snatches the crystal out of your hands and cradles it in his hands for a few moments, a crazed hungry look in his eyes.  You remain in his power, and can do nothing but watch as he raves for a few minutes with the jewel in his hands.

"*Hum, hum, hum.*"  He chuckles.  "*The crystal of a goddess, this is going to bring changes, oh yes.*"  The crystal flares up as he grips it more tightly.  "*And you, oh you deserve so much more than just hellfire for this gift.  Come!*"  He calls out.  In a moment, the biggest hellhound you've ever seen rushes into the room.

[if ((todo("player.dogCocks()") >= 2))]This hound is quite clearly a she, bearing a massive septuplet of breasts, and wide hips.  She is also quite clearly pregnant, and radiates an intense aura of power.  One of her two heads intones towards the crazed omnibus, "*You called me master?*"  "*Yes I did my precious Cremera!  Have sex with this imitation at once!  [He] is to become your third head!*"

Instantly Cremera turns around and presents to you her waiting sloppy twin cunts.  The hellhound master walks behind you and slaps you on the ass.  "*Don't keep her waiting.*"  He says as a shudder passes through you and your [armor] falls to the ground around you.

[if (((cockTotal() > 2) || (cockThatFits(60) < 0)))]He then reaches around your waist and takes a hold of your [cocks].  "*Before we get started, let's make sure you're just right for Cremera.*"  He then reforms your body to have twin doggy pricks of appropriately sized.  "*Now.*"

[/if]You don't hesitate.  You pounce on the horny barghest, slamming your two dog pricks inside her two cunts without hesitation.  The bitch responds with a low growl, and starts bucking her rear against you, while you thrust into her with abandon.  The pleasure of her interior drives you mad like no other that you've ever been in before.  The loud squelching and stimulation of her slobbering pussies don't give you a chance to do anything but thrust and lose yourself in the feeling.



In a matter of moments, you're releasing yourself inside her and feeling your knots swell to tie the two of you together.  The master caresses your head a moment before whispering in your ear, "*Normally, dog knots are about the only thing I don't like about regular old doggies, but for this, it's perfect.*"  He grins at you and holds up a brilliantly glowing hand, before smacking you on your [ass].  You feel like you've been forced even further inside Cremera, and can't help but release yourself once more inside her from the pleasure.  "*Not enough!*" the omnibus yells and smacks you again, pushing you even further inside her.  You don't even have a chance to think about how the hell this is happening, you're too overwhelmed by the pleasure, but when you try to cum, you find you can't!  You give a whimper, but the demon ignores you and smacks you again, forcing you even further in.  You cry out at not being able to cum, but all you're met with is another smack, then another, and another...

After what feels like hours, you're hit one more time, and feel like you've burst through Cremera completely. You feel your twin dog cocks burst free and finally cum; they feel like they cum out everything inside you.  You pant with finally being free and look down in front of you.   You blink a few times and focus on what is in front of you.  All you can see are several rows of breasts, a protruding pregnant belly, and your large dog cocks, now oddly with their knots gone and turned black.  They also seem to have gained a package of four balls underneath.  In front of you sits a huge pool of white steaming fluid, with a pink crystal resting in the middle.

"*Well my new pet, what do you think?*"  A voice calls out in your head.  You look to the side, and see one of Cremera's heads on your right, and the other on your left.  Your hands seem to move on their own, and grip your twin dicks.  Another voice calls out in your mind, "*They are wonderful master.*"

[else]The hound is quite clearly a he, carrying a pair of 15 inch long black pointed shafts, and a sack containing a quad of cantaloupe sized balls.  He radiates an intense aura of power.  One of his two heads intones towards the crazed omnibus, "*You called me master?*"  "*Yes I did my precious Cimer!  Have sex with this imitation at once!  [He] is to become your third head!*"

Instantly Cimer moves behind you and puts one of his clawed hands on your head and starts to push you down, his twin dog dicks pushing into your back.  The master steps up in front of you and puts his hand under your chin.  "*Don't disappoint my pet.*"  He says and brings his hand down your body, and your [armor] tumbles to the ground.  Before Cimer has a chance to push you down, you bend over, ready to take his members in your [vag] and your [asshole].  "*Wait, one last preparation...*"

He steps around behind you, and you feel something cool and small get put inside your [asshole].  It seems to extend further inside you, and wriggles around.  You get an odd feeling in your gut, like it's being rearranged.  After a moment the object is removed, and you notice that your [butt] now feels remarkably like your [vag]!  "*How do you like your new second vagina?  It will be perfect for my pet's rods, I even added the knots back to his cocks.  Normally, knots are about the only thing I don't like about regular old doggies, but for this, it's perfect.*"

You barely register that he's finished talking when your whole lower body feels like it's being filled in the most wonderful way imaginable!

[if ((vaginalCapacity() < 45))][if (isVirgin(0))]Relieving both your virgin holes of their virginity in one thrust, y[else]Y[/if]our two cunts quickly stretch larger to accommodate the intruders.

[/if]You let out a moan of pleasure from the pleasure of being filled.  The hound doesn't hesitate at all, and just thrusts into you with abandon.  You can't believe the feral feeling of it all, and that your twin womanhoods manage to so easily take the members and flow around them.

In moments, you feel Cimer's members explode inside you with their wonderful hot seed, and his new knots swell to tie the two of you together.  Though, something feels wrong, you didn't feel an orgasm yourself!  You give a whimper and try to thrust against Cimer's pair of dog pricks inside you.  Suddenly there is a loud smack, and you feel like Cimer was just propelled inside you even further!  It's an incredible feeling, almost like he is pushing past your [butt], but you still can't cum!  "*This isn't enough!  Further inside, further!*"  You hear the master yell.  Once again you feel Cimer being forced further and further inside you, again accentuated by a loud smacking noise.  Again, you find yourself unable to achieve sweet release, but you hardly have time to register that, as there is another burst and a smack, and another, and another.  It almost feels like your [butt] is being smacked...

After what feels like hours of painful pleasure without release, you're smacked on your rear one last time, and it feels like Cimer bursts through your body completely.  This finally frees the floodgates, and you feel like you're releasing everything in your body in the most powerful orgasm you've ever felt.  You pant for a moment and look down in front of you.  You can see your [allbreasts] and your pregnant belly in front of you. You also see a package of demonic dicks sticking out in front of you, with a quad of hot balls resting underneath.  In front of you is a large pool of white steaming fluid, with a pink crystal resting in the middle.

*Well my new pet, what do you think?*"  A voice calls out in your head.  You look to the side, and see one of Cimer's heads on your right, and the other on your left.  Your hands seem to move on their own, and reach down to touch your [vag].  Another voice calls out in your mind, *They are wonderful master.*"

[/if]You feel inclined to agree at the wonderful feeling of your new body, and the incredible amount of power you feel rushing through you.  You move one of your hands so that you can play with both your dicks and your cunts, relishing in the feeling of them and the flames lying within.  You gasp for a moment, and open your mouth as a rush of heat rises up from your chest and a burst of flame emerges from your mouth.

A powerful demon steps out in front of you, and picks up the crystal.  You can feel a strong connection with him, and you know this is your master.  "*Well now, I think you need a new name now in commemoration of being the first three-headed hellhound, and for being the one who will give me the world.*"  He unceremoniously puts the crystal in his mouth and swallows it.  "*Your new name is Cerberus, and you're my greatest pet.*"  He steps closer and looks into your center head's eyes for a moment.  "*That's much better than being a champion ever was, isn't it?*"  You can't help but eagerly nod in agreement.[do fx sexReward("Cum", "Default", true, false)][do stat lib += 50][do stat cor += 100][do fx gameOver()]

<<<SCENE>>>
---
id: "hell_hound_scene.hell_hound_propah_rape"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:350"
todo: 1
---
[if ((monster.hp < 1))]The hellhound's flames dim, and the heads let out a whine before the creature slumps down, defeated and barely conscious. After all the trouble you had with him, you want to have some fun in exchange. "*Bad boy, roll over!*" you command as if the hellhound was just an ordinary domestic dog. To your surprise the creature actually does as you say. Accepting your victory he rolls onto his back, exposing his human-like abs and throat, signaling submissiveness. Looking down on your foe, your lustful gaze rests upon his privates. You examine the unusual ballsack with its quadruple testes, but the real treasure is yet to be found. Pulling on his sheath you reveal his twin dog members.[else]Unable to bear hurting you anymore, the hellhound's flames dim as he stops its attack. The two heads look at you, whining plaintively. After all the trouble you had with him, you want to have some fun in exchange. "*Bad boy, roll over!*" you command as if the hellhound was just an ordinary domestic dog. To your surprise the creature actually does as you say. Accepting your victory he rolls onto his back, exposing his human-like abs and throat, signaling submissiveness. Looking down on your foe, your lustful gaze rests upon his privates. You examine the unusual ballsack with its quadruple testes, but the real treasures are pulsating just above it. Pulling on his sheath, you smile as his twin members twitch in response.[/if] An obsessive idea comes to your mind, and you are determined to put his magnificent tools to a good use.

You start caressing his pair of wonderful canine cocks. Although the hellhound is pretty out of it, his dicks [if ((monster.hp < 1))]spring to life, extending rapidly from the sheath. Tentatively you give one of them a gentle lick, being rewarded with a drop of pre-cum.

[else]still manage to leak plenty of hot, steamy pre-cum all over his belly. Tentatively you give one of them a gentle lick, being rewarded with a dollop of the stuff.

[/if][if ((player.cor < (20 - player.corruptionTolerance)))]The corrupt juice burns on your tongue, far worse than the hottest spicy dish you have ever had. You instantly back off from his member, cursing this abomination of nature. Leaving the submissive creature as it is, you head back for your camp.[do stat lust += -(99)][do goto @camp][else]The musky scent sends pleasure all over your body, moistening your [vag]. You decide the foreplay is over and remove the lower part of your [armor]. You stroke both members, bringing them to full, overly-erect state. You grab one of them while you carefully position your butt over the first mastiff-like dong. Its pointy tip pushes against your asshole. Relaxing your sphincter, the pre-dripping cone-shaped rod easily slides into you. Having the first penis halfway buried into your ready asshole, you stop. Struggling with your balance, you grab the hellhound's other throbbing member, guiding it to your now soaking vagina. Slowly you let yourself down, impaling yourself on his gorgeous twin members.  [do fx cuntChange(monster_cockArea(0), true, false, true)][do fx buttChange(monster_cockArea(1), true, false, true)][if (((player.cor < (40 - player.corruptionTolerance)) && !(perk.Masochist)))]As you bottom out on his sheath, you lean forward to engulf more of his hot cocks inside you. The hellhound enjoys the treatment you are giving him. As a result, the flames along his eyes and snout flicker back to life. Just as your hardening clit presses against the top of his ballsack, the hellhound's natural flames lick across your sex. The magical fire fills you with arousal, but also applies intense pain to your most sensitive spot. You practically jump off the corrupt creature, pulling the dicks from your holes in great speed. Nearly blacking out from the sensations, you cover your burnt button, not daring to touch it. You curse the creature, loudly swearing at the hellhound. In your fury, you barely notice that he looks disappointed and maybe even somewhat sorry.[do fx takeFireDamage(20)][do stat lust += -(99)][do goto @camp][else]His magical natural flames fill your body with fierce warmth, arousing you further. You pick yourself up, letting the hellhound's cocks nearly escape your nethers just to sit down again, taking the duo of dog members to the hilt. Grabbing his hind legs like the handlebars of an exercise machine, you bring yourself into position for a good amount of training. Gradually, you pick up the pace, rocking your hips up and down, enjoying the awesome double penetration.[if ((biggestTitSize() > 1))]  Your [chest] jiggle in exquisite ways along with your bumping, grinding motions.[/if]  Riding the hound for a couple of minutes, you feel the dick in your [asshole] extending, giving you a good stretching. Its brother in your [vag] does the same, pushing more and more girl-fluids out of your slippery slit while stimulating your sensitive clit from the inside. You lean forward, running your hands through your fuckpet's dense midnight black fur, feeling his animal body warmth. The hellhound is moaning and panting beneath you, unsure whether to fear you or to enjoy what you are doing to him.

[if (hasCock())]His canine cock in your anus stimulates your prostate perfectly. His exotic black dong applies pressure in parts of your body you wouldn't expect to get such pleasure from.[if ((cockTotal() == 1))]  Soon your own [cock] reacts, quickly growing into a full throbbing erection. You leave your member alone, and it keeps flapping against the hellhound's belly while you ride him.[else]  Soon [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] reacts, quickly growing into a throbbing erection.  You leave your members alone, and they flap against the hellhound's belly while you ride him.[/if][/if][if (hasBalls())]  Whenever you lower your hips to your mates belly, your [balls] touches his. The magical flames fill your scrotum with unnatural heat but no pain. You literally feel the cum in your balls boiling upwards, building up immense pressure.[/if]

Way too early, the two doggie pricks stuffed inside you start to twitch, unloading four balls worth of spunk into you. In ecstasy, the hellhound's eyes look in four different directions. The dual eruptions in your love-canal and rectum feel amazing as they pulse in and out of sync, dumping cum into your body over and over.  The hellhound's contractions ebb away as he finishes, but you're not done yet. You slowly start tilting your hips back and forth, continuing to fiercely fuck the prime member while the other rests nearly motionless in your ass. Soon the hellhound whines from the unwanted stimulation of his now sensitive pricks, but he is too defeated to put up much of a struggle.

Slowly but steadily you bring yourself to the verge of orgasm. The hellhound under you squirms and tries to get free, his hind legs flailing through the air behind your back. You keep riding his magnificent member, grinding it up and down in your moist cave. Finally, you feel the familiar rippling of your vaginal walls, milking his cock and intensifying your pleasant sensations. Clamping down on his members, you keep moving your hips in a circling motion, working your clit, vagina and butt in equal measure. The sensations eventually grant you an intense orgasm while the hellhound's still-distended members apply the perfect pressure to all of your sensitive spots and prolong your bliss.[if ((cockTotal() > 0))][if ((cockTotal() == 1))]Your [cock] twitches as it ejects its sticky load.[else]Your [cocks] twitch as they eject their sticky loads.[/if]  Keeping up your motions, you scatter your cum across the hellhound's body and the ground nearby.[if ((cumQ() > 700))]  As your orgasm drags on, you practically drench the hellhound in your seed. An especially large load lands on his snouts, and the heads greedily start licking your juice with their canine toungues. Your mate's black fur is soaked with your cum, and he'll definitely be busy licking himself clean for some time.[/if][/if]

Busy with your own orgasm, you barely notice the twitching of the dual pricks buried inside you.  The hellhound launches into another orgasm or two, his dongs aching for peace and wanting to go soft, but forced to orgasm by your body.  You clench your muscles, locking the blood in the throbbing members, trying to preserve the sensations forever.

Finally having finished, you relax your anal sphincter and allow his member to leave your anus. His members rise from the feel of the incredible amount of cum his quadruple balls pumped into your holes squirting back out to wash over them. The hellhound curls up, spent, his tail covering his privates. His rods look a little red from the intense fuck, and you're sure that in spite of his fiery nature he is experiencing a little more than a burning sensation.[do fx sexReward("cum", "Vaginal")][if ((player.cor < (40 + player.corruptionTolerance)))][do stat tou += -(2)][do stat cor += 1][else][do stat cor += 1.5][/if][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_HELL_HOUND", "INCUBATION_HELL_HOUND", 101)][/if][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "hell_hound_scene.take_both_in"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:432"
todo: 1
---
You and your twin lick your lips in anticipation as you grab the hellhound with your vines lifting it up to expose that wonderful crotch of his.

"*Now that’s what I’m talking about! Look at this delicious set! Every male on Mareth should have at least a pair of these!*"

"*Ohhh yes indeed! And the best thing about it, is that we will both get him to fuck us at the same time! No waiting turns on this one. It’s like his stamens were made for us! Now boy, be a good doggy, and we will make you feel veeeery good.*"

The hellhound, of course, is not in any position to protest against that, not that any of you would allow him to if he could. You reel the puppy in all the way to your shared pitcher and drop him in, dipping him down to the crotch in your nectar. You giggle as you wrap one of the hellhound’s peckers between your nectar soaked breasts and start licking the tip, your twin sister doing the same. Your attention and overpowering scent has an immediate effect on him causing both of his dongs to get almost painfully hard. The hellhound winces as salty drops of precum start to flow out of his twin dicks.

"*Hmmmm... now that’s a good dog.*"

"*That’s going to create some delicious nectar here sis. I want him inside already.*"

The hellhound pants in pleasure, his drool mixing with your nectar, as you both insert a cock in, mewling in delight as his twin knots lock you both in place. You kiss your sister as you both toy with your side of the dog’s twin tool, your tongues dancing as you mash your nectar dripping teats against hers. The hellhound is simply enjoying himself, both front paws groping your asses as you bring his peckers to the seventh layer of heaven.

You and your sister both scream in orgasm as all four of the hellhound’s eyes crossed, howling in pleasure, a large bulge moving up his twin dicks as they explode into your pussies, creampieing them. You both sigh in relief as his knots shrink back allowing you to slide off his dick, your pussies leaking some cum out into the bath, which will eventually melt deliciously in your nectar.

Utterly satisfied, you grab the doggy and pull him out of your pitcher. He's still trying to recover from the double orgasm you gave him, but truthfully his enjoyment is the last of your concern. You and your sister are still patting your bellies with content smiles as you head back to camp.[do fx sexReward("cum", "Vaginal")][if ((player.cor < 40))][do stat tou += -(2)][do stat cor += 1][else][do stat cor += 1.5][/if][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_ALRAUNE", "INCUBATION_ALRAUNE", 101)][/if][do goto @camp]

<<<SCENE>>>
---
id: "hell_hound_scene.rape_cerberus_style"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:466"
todo: 13
---
You growl at the pitiful mess that the hellhound has become, curling into a ball, quivering at your mighty feet. Hellhound is hardly a fitting name for this thing, perhaps you should simply start calling it your pup. How did such a pathetic thing think he'd come out on top?[pg]Your twin erections drip your burning precum in anticipation on the ground beneath you, causing the poor pup to crawl away in fear as it dribbles on his snout, but there's no escaping from you now.  Before it crawls away, you mount your new plaything, completely dwarfing the pup beneath your massive frame as your grab hold of his waist.[pg]You waste no time aligning your [cock] into his tight hold, panting as your tapered tips grind together within his warm passage.[pg]He whines in discomfort, but his whimpering only serves to motivate you. His ass is your property now, and you're going to make sure he'll never forget it.You unceremoniously continue plowing into the little bitch, relishing in the feeling of complete domination over him as your canine erections pulsate in anticipation.Your heavy balls slap against his underside with each thrust as a burning pressure quickly begins building within your loins.[pg]You growl loudly as you hilt your erections as deep into him as you can, causing him to give a quick whimper in protest as you finally hit your climax. You practically erupt like a volcano, shooting jet after jet of cum into his abused hole. As your erections slowly deflate, you begin to pull out, satisfied having marked your territory. Your boiling cum dribbles from the head of your length and out of the pup's gaping hole. He'll serve as a reminder to everyone who's the top dog around here.[pg][if ((todo("player.hasMutation(IMutationsLib.AlphaHowlIM)") && todo("player.hasMutation(IMutationsLib.HellhoundFireBallsIM)")))][if (((perkv('HellhoundFireBallsIM', 1) > 1) && (todo("LunaFollower.HellhoundPackMember") < ((perkv('HellhoundFireBallsIM', 1) > 3) ? floor((2.5 * perkv('HellhoundFireBallsIM', 1))) : perkv('HellhoundFireBallsIM', 1)))))]With his ass thoroughly bred the hellhound got two choices right now, either to yield to your overwhelming supremacy and maleness or go back to his old pack in shame. The hellhound hesitates for a moment before [if ((roll("hell_hound_scene.rape_cerberus_style#6:0", 2) == 0))]following you back to your camp, betraying his old pack to join yours as your subservient new member. Well you didn't expect him to be a subby bitch but so long as he's willing to take you in once in a while you don't mind keeping him around.[else]running off in shame back to his old pack. The poor guy is going to be chastised by his alpha, you would pity him if not for the fact that you don't care in the first place, he will inevitably meet you again and the next time you will make sure to fuck subserviance into his subby ass properly.[/if][/if][/if]You head out to camp snarling in satisfaction.[pg][if (((isRace(todo("Races.CERBERUS"), 1) && todo("player.hasMutation(IMutationsLib.AlphaHowlIM)")) && todo("player.hasMutation(IMutationsLib.HellhoundFireBallsIM)")))] Your hellhound pack is currently [$ todo("LunaFollower.HellhoundPackMember")] member strong.[/if][do fx sexReward()][do goto @camp]

<<<SCENE>>>
---
id: "hell_hound_scene.kill_hellhound"
npc: "hell_hound_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/HellHoundScene.as:492"
todo: 0
---
[do flag HELLHOUNDS_KILLED += 1]You finish off the hellhound and claim his two tongues as your prize. [if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if][do fx takeItem("THHTONG")]

<<<SCENE>>>
---
id: "infested_hellhound_scene.infested_hellhound_encounter"
npc: "infested_hellhound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/InfestedHellhoundScene.as:19"
todo: 3
---
A low snarl vibrates through your body, [if ((player.lowerBody == todo("LowerBody.GOO")))]making your jello-like body jiggle[else]rattling your teeth[/if].  Peeking fearfully over your shoulder, you see the black-furred form of a hell-hound emerging from behind a rock.  Its eyes narrow as its gaze locks onto your [$ todo("player.assholeOrPussy()")], a pair of black, shiny dog-cocks emerge underneath him, dangling freely.  His balls look bloated and distended, the skin around them crawling and wriggling.  A few worms drip from its over-sized peckers, crawling on the ground under the infested beast.

Somehow you know this thing isn't going to let you just walk away.[do combat InfestedHellhound]

<<<SCENE>>>
---
id: "infested_hellhound_scene.infested_hellhound_loss_rape"
npc: "infested_hellhound_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/InfestedHellhoundScene.as:33"
todo: 3
---
[if (((cockTotal() > 0) && status.Infested))][if ((player.lust >= maxOverLust()))]No amount of shame from the act of submitting to such a beast can overpower the furnace of lust raging in your loins.  [if ((player.cor < 33))]In spite of your revulsion [else][if ((player.cor < 66))]In spite of your better sense [else]With a perverse sense of anticipation [/if][/if]you remove your [armor] and roll onto your back, exposing your vulnerable groin to the beast.

[else]Too wounded to stand, you drop down to all fours in order to keep yourself off the ground.   Too late you realize your mistake – the snarling beast is behind you and its razor-sharp teeth easily sink into your [armor] before tearing away the offending armor, exposing your [ass] and [cocks].  A cold mountain breeze blows across your now-exposed [skin.type], reminding you just how utterly vulnerable you are to the alien lusts of this symbiotic monstrosity. With a brutal lunge it knocks you off your [feet] and onto your back.

[/if]The beast takes a sniff at your groin, then backs away, looking confused.  You glance down and realize just how hard you've become.  A few of your worms are hanging from the [cockhead] of your [cock], starting to flow out in a steady stream.  It feels better than it has any right to.   A shadow falls across you as the hellhound moves over you, its imposing twin members hard and pulsating above you.  Hot splatters of jism drip onto your chest as the beast's worms begin escaping, forcing thick globules of dog-semen out along with them.

Overcome by the worms, both you and the beast begin orgasming, without external stimulation of any kind.  Worms and cum mix together on top of you, slowly building into a large mound that covers the better part of your torso.  Exhausted and drained, you both squirt weakly, emptying the last of your smallest worms into the pile.   Your eyes close as the beast lies down with you, and together the two of you lose consciousness as your newly birthed worm colony squirms away.[do fx sexReward("Default", "Default", true, false)][do stat lib += 1][do stat sens += 1][do stat cor += 1][do goto @camp][else][if (((!(status.Infested) && (biggestCockArea() >= 40)) && hasCock()))][if ((player.lust >= maxOverLust()))]No amount of shame from the act of submitting to such a beast can overpower the furnace of lust raging in your loins.  [if ((player.cor < 33))]In spite of your revulsion [else][if ((player.cor < 66))]In spite of your better sense [else]With a perverse sense of anticipation [/if][/if]you remove your [armor] and roll onto your back, exposing your vulnerable groin to the beast.

[else]Too wounded to stand, you drop down to all fours in order to keep yourself off the ground.   Too late you realize your mistake – the snarling beast is behind you and its razor-shark teeth easily sink into your [armor] before tearing it off, exposing your [ass] and [cocks].  A cold mountain breeze blows across your now exposed [skin.type], reminding you just how utterly vulnerable you are to the alien lusts of this symbiotic monstrosity.  With a brutal lunge it knocks you off your [feet] and onto your back.

[/if][if ((cockTotal() > 1))]The infested hound repositions itself, blocking out the sun with its dark fur, leaving you with only the pale flames surrounding its fuzzy sack to look at.   The warm wetness of its smooth tongue starts sliding over each of your [cocks].  It feels good, better than it has any right to.  Every single one of your [cocks] hardens under the stimulation, happy to be so well-treated.

Stopping its licking, the beast begins to shuffle forwards, pre-cum coated worms plopping out of its double-dicks onto your belly.  They crawl lamely around as the beast works to line itself up, though you're unsure what it could possibly be aiming for.  Your questions are answered as the slightly pointed tips of its twin members press forwards, bumping against the crowns of your own cocks.   It pushes forward with an intense sort of care, slowly forcing itself into your urethras, dribbling painfully hot cum directly into your cock-passages.

Gods, it's shoving its infected cocks up your urethras!  It's trying to infect you with those worms!  The dog-demon keeps pushing further and further, sliding deep inside you, the outline of its members easily visible through the skin of your [cocks].  It starts feeling good, the wriggling parasite-infested dicks begin sliding in and out, fucking your urethras in earnest and depositing their wormy cargo deep inside you.

Your [if (hasBalls())][balls] shiver as hot doggie-cum and wiggling worms are pumped directly into them.  [else]body feels uncomfortably full as hot doggie-cum and wriggling worms are pumped directly into your prostate.  [/if]Despite the strange freakishness of the situation, you find yourself getting off on having so many wriggling forms stuffed inside you.  The thickness of a large obstruction working its way down your urethra prevents your orgasm from taking you anywhere, but you feel the pleasure and pressure all the same.  Your body clenches and writhes under the beast, a helpless slave to the unholy pleasures being forced upon you.

The demonic dog backs away with what looks like a grin on its face after filling you with worms and boiling spooge, your urethras stretched and dripping with white squirming goop.  Pushed beyond your endurance, you start blacking out, your last thought a lamentation on how you'll be a carrier for these parasites, just like this demon-dog.[else]The infested hound repositions itself, blocking out the sun with its dark fur, leaving you with only the pale flames surrounding its fuzzy sack to look at.   The warm wetness of its smooth tongue starts sliding over your [cocks].  It feels good, better than it has any right to.  Your [cocks] hardens under the stimulation, happy to be so well-treated.

Stopping its licking, the beast begins to shuffle forwards, pre-cum coated worms plopping out of its double-dicks onto your belly.  They crawl lamely around as the beast works to line itself up, though you're unsure what it could possibly be aiming for.  Your questions are answered as the slightly pointed tip of one of its twin-members presses forward, bumping against your [cockhead].   It pushes forward with an intense sort of care, slowly forcing itself into your urethra, dribbling painfully hot cum directly into your cock-passage and dripping the stuff all over your groin.

Gods, it's shoving its infected cock up your urethra!  It's trying to infect you with those worms!  The dog-demon keeps pushing further and further, sliding deep inside you, the outline of its member easily visible through the skin of your [cocks].  It starts feeling good, the wriggling parasite-infested dick begins sliding in and out, fucking your urethra in earnest and depositing its wormy cargo deep inside you.

Your [if (hasBalls())][balls] shiver as hot doggie-cum and wiggling worms are pumped directly into them.[else]body feels uncomfortably full as hot doggie-cum and wriggling worms are pumped directly into your prostate.[/if]Despite the strange freakishness of the situation, you find yourself getting off on having so many moving forms stuffed inside you.  The thickness of a large obstruction working its way down your urethra prevents your orgasm from taking you anywhere, but you feel the pleasure and pressure all the same.  Your body clenches and writhes under the beast, a helpless slave to the unholy pleasures being forced upon you as the dog-demon's exposed member drops a huge worm into the wet puddle on your crotch.  You're horrified when you realize that a similar worm must be making its way inside you now.

The demonic dog backs away with what looks like a grin on its face after filling you with worms and boiling spooge, your urethra stretched and dripping with white squirming goop.  Pushed beyond your endurance, you start blacking out, your last thought a lamentation on how you'll be a carrier for these parasites, just like this demon-dog.[/if][do fx createStatusEffect("Infested", 0, 0, 0, 0)][do fx sexReward("Default", "Default", true, false)][do stat lib += 1][do stat sens += 1][do stat cor += 1][if ((flag.EVER_INFESTED == 0))][do flag EVER_INFESTED = 1][if ((player.cor < 25))][do stat cor = 25][/if][/if][do goto @camp][else][if (((hasVagina() && (biggestCockArea() < 40)) && !(isNaga())))][if ((player.lust >= maxOverLust()))]No amount of shame from the act of submitting to such a beast can overpower the furnace of lust raging in your loins.  [if ((player.cor < 33))]In spite of your revulsion [else][if ((player.cor < 66))]In spite of your better sense [else]With a perverse sense of anticipation [/if][/if]you remove your [armor] and drop to all fours, mimicking what you think a dog would do.

[else]Too wounded to stand, you drop down to all fours in order to keep yourself off the ground.   Too late you realize your mistake – the snarling beast is behind you and its razor-shark teeth easily sink into your [armor] before tearing it off, exposing your [ass] and [vag].  A cold mountain breeze blows across your now exposed [skin.type], reminding you just how utterly exposed you are to the alien lusts of this symbiotic monstrosity.

[/if]The hell-hound rises up, looking nearly humanoid in shape for a moment before it drops down, planting its paws on your shoulders.  [if ((player.cor < 66))]You beg, "*Please, no, no!  I don't want them... in me!*"

[else]You start to beg it not to put them inside you, but your protests drop off when you realize how good they could feel squirming inside you.

[/if]The demon-dog tries to double-penetrate you all at once, but it isn't lined up properly, and all it manages to do is bump against your taint and drag its main member across your labia.   You gasp in pain, momentarily thankful not to be impaled by such bestial implements, but knowing all too well the brief reprieve will be over all too soon.   As if it can read your thoughts, the beast on top of you repositions itself and slams forward, this time managing to line its two dog-dicks up to your holes correctly.  The pair of them feel far larger than they looked, filling you with a painful suddenness that brings tears to your eyes.

Incredible heat radiates from the pair of rods inside you, making your whole body break out in a cold sweat in an attempt to deal with the situation.  You're rocked back and forth as the beast begins fucking you in earnest, slamming its fur-covered hips against your [ass] with animalistic intensity.  Thankfully, the fucking isn't that painful, but the small mercy is ruined by the hot fluid you can feel starting to pour into you.

Oh gods no, you can feel something squirming inside you!  It's dripping worms into your intestines and pussy!   Its hot spittle drips onto your back as it ruts hard and fast, spurting and dripping a small portion of its wormy cargo inside you.  They're wriggling and squirming around, rubbing you in such an obscene way, bringing you closer and closer to orgasm in spite of the budding horror gnawing at your gut.   The beast on your back seems oblivious to it all, pushing more roughly into your [vag] and [asshole] with every stroke until with a burst of pressure, he manages to bottom out both of his throbbing, black fuck-sticks at once.

It's so wrong... but so hot.  He's filling you with them!  The fucking hell-mutt is cumming and plugging both your holes full of his parasitic cargo!  Gods, you're filled with wriggling worms, squirming and writhing against your tender cunt-walls and rectum.   You're getting fuller and fuller, and the spooge they're swimming in is so fucking hot it practically burns you.  You cum hard, clamping down on the invading members, and squealing with a mix of pain and pleasure, driven beyond rational thought by the absurdity and pleasure of the situation.

Unable to support yourself any longer, you collapse, your hips held up by the pair of demonic black dog-dicks lodged in your orifices.  They keep cumming and cumming, until your body takes a slow slide off to the ground.  Your eyes drift closed, lulled to sleep by the squirming warmth plugging both your holes.  [do fx cuntChange(monster_cockArea(0), true)]  [do fx buttChange(monster_cockArea(0), true)][if (!(isPregnant()))][if (status.WormPlugged)][do fx addStatusValue("WormPlugged", 1, (1 + roll("infested_hellhound_scene.infested_hellhound_loss_rape#3:0", 5)))][else][do fx createStatusEffect("WormPlugged", (1 + roll("infested_hellhound_scene.infested_hellhound_loss_rape#3:1", 5)), 0, 0, 0)][/if][do fx knockUpForce("PREGNANCY_WORM_STUFFED", (100 + statusv("WormPlugged", 1)))][if ((vaginaCount() > 1))][do fx knockUpForce("PREGNANCY_WORM_STUFFED", (100 + statusv("WormPlugged", 1)), 1)][/if][/if][do fx sexReward("cum", "Vaginal")][do fx sexReward("cum", "Anal")][do stat lib += 1][do stat cor += 1][do goto @camp][else][if ((player.lust >= maxOverLust()))]No amount of shame from the act of submitting to such a beast can overpower the furnace of lust raging in your loins.  [if ((player.cor < 33))]In spite of your revulsion [else][if ((player.cor < 66))]In spite of your better sense [else]With a perverse sense of anticipation [/if][/if]you remove your [armor] and drop to your elbows, mimicking what you think a dog would do.

[else]Too wounded to stand, you drop down to on your elbows in order to keep yourself off the ground.   Too late you realize your mistake – the snarling beast is behind you and its razor-shark teeth easily sink into your [armor] before tearing it off, exposing your [ass].  A cold mountain breeze blows across your now exposed [skin.type], reminding you just how utterly exposed you are to the alien lusts of this symbiotic monstrosity.

[/if]The hell-hound rises up, looking nearly humanoid in shape for a moment before it drops down, planting its paws on your shoulders.  [if ((player.cor < 80))]You beg, "*Please, no, no!  I don't want it... in me!*"

[else]You start to beg it not to put it inside you, but your protests drop off when you realize how good they could feel squirming inside you.

[/if]The demon-dog tries to penetrate you all at once, but it isn't lined up properly, and all it manages to do is bump against your taint and rub its other dick on your back.   You gasp in pain, momentarily thankful not to be impaled by such a bestial implement, but knowing all too well the brief reprieve will be over all too soon.   As if it can read your thoughts, the demon-hound repositions itself and slams forward, this time managing to line its dog-dicks up with your [asshole] correctly.  It feels far larger than it looked, filling you with a painful suddenness that brings tears to your eyes.

Incredible heat radiates from the thick black rod inside you, making your whole body break out in a cold sweat in an attempt to deal with the situation.  You're rocked back and forth as the beast begins fucking you in earnest, slamming its fur-covered hips against your [ass] with animalistic intensity.  Thankfully, the fucking isn't that painful, but the small mercy is ruined by the hot fluid you can feel starting to pour into your [asshole] and onto your back.

Oh gods no, you can feel something squirming inside you!  It's dripping worms into your intestines!   Its hot spittle and doggie-cum drips onto your back as it ruts hard and fast, spurting and dripping a small portion of its wormy cargo inside you.  They're wriggling and squirming around, rubbing you in such an obscene way, bringing you closer and closer to orgasm in spite of the budding horror gnawing at your gut.   The beast on your back seems oblivious to it all, pushing more roughly into your [asshole] with every stroke until with a burst of pressure, he manages to bottom out his throbbing, black fuck-stick.

It's so wrong... but so hot.  He's filling you with them!  The fucking hell-mutt is cumming and plugging your hole full of his parasitic cargo while he paints your back with even more of them!  Gods, you're filled with wriggling worms, squirming and writhing against your rectum.   You're getting fuller and fuller, and the spooge they're swimming in is so fucking hot it practically burns you.  You cum hard, clamping down on the invading member, and squealing with a mix of pain and pleasure, driven beyond rational thought by the absurdity and pleasure of the situation.

Unable to support yourself any longer, you collapse, your hips held up by the demonic black dog-dick lodged in your orifice.  They keep cumming and cumming, until your body takes a slow slide off to the ground.  Your eyes drift closed, lulled to sleep by the squirming warmth plugging your [asshole] and coating your back.  [do fx buttChange(monster_cockArea(0), true)][do fx sexReward("cum", "Anal")][do stat lib += 1][do stat cor += 1][do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_into"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:19"
todo: 1
---
As you explore the mountain you run into a what appears to be a naked woman with gigantic jugs! At first you mistake her for a human but it's obvious from the ears, small horn nubs, tail and hooves that she is not. The cow girl, also having noticed you smiles dreamily, drools at the mouth, as she holds her breast with both hands.

"*Milked… finally I will get milked! Come over cutie, let mama pour her white creamy love into you!*"

Oh god, it seems this lacta bovine hasn't been milked for quite sometime and she clearly intends to force breastfeed you![do combat LactaBovina]

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_victory_rape_choices"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: [{"label": "Lick it!", "goto": "lacta_bovina_scene.lacta_bovina_victory_lick_it", "if": "(hasVagina())"}, {"label": "Sitting Boobjob", "goto": "lacta_bovina_scene.lacta_bovina_victory_sitting_boobjob", "if": "((hasCock() && (player.tallness <= todo(\"monster.tallness\"))))"}, {"label": "Convert Elf", "goto": "wood_elves.capture_cowgirl", "if": "(!(!(todo(\"player.isWoodElf()\"))))"}, {"label": "Leave", "goto": "lacta_bovina_scene.lacta_bovina_victory_leave"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:29"
todo: 2
---
Sexually frustrated and weak from the battle, the lacta bovine falls off on her substantial butt with a loud thump. She looks at you with pleading eyes, begging you to relieve her from her load, but you know better and find it hard not to fall for the trap that is her giant titties. In this world the winner does to the loser whatever it wants, so how will you handle that psychotic walking milk storage?

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_victory_lick_it"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:41"
todo: 0
---
You undress before forcing the cow down on her back. This done you sit firmly on the bovine bitch face intent on making your intentions clear. Guess the slut is a born sub as without a word she gets to licking your waiting [cunt].

The bovine bitch tongue is hilariously big, like that of an actual cattle she easily reaches your sweet spot like a dick would. Before long your moaning, your cunt vibrating pleasantly around the intruding organ[if ((wetness() >= 3))] and dripping a good amount of juice[/if]. You try your best not to choke the cow by pressing your cunt in her face lest the licking end prematurely. Only when you finally reach climax drenching the bovine girl face with your happiness juice do you lift up.

Utterly satisfied you stand up and redress leaving the pleading needy cow behind as you head back to your camp.[do fx sexReward("saliva", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_victory_sitting_boobjob"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:51"
todo: 2
---
Determined to make use of the cow's greatest asset, you force the milky slut on her back and sit on her belly ordering her to get to work!

[if ((todo("player.longestCockLength()") >= 18))]The cow eyes go wide in surprise at your [cock], but she gets to work wrapping her pillows like breasts around your towering erection. [/if]You watch patiently as the cow uses her massive tits to pleasure aching cock, bitch must be used to treating minotaurs on a daily basis because she's very good at this. [if ((todo("player.horseCocks()") > 0))]That your cock is equine in shape probably helps put her in the mood. [/if]You moan as the cow slowly edges you toward the inevitable climax, her jiggly orbs moving across your lenght. You almost feel the bump of fresh cum move along the length of you prick as you finally explode painting the cow face with your seed.

Satisfied you stand up and redress leaving the pleading needy cow behind heading back to your camp.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_victory_leave"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:62"
todo: 0
---
Not interested in any part of that filthy cow you leave her be still pleading on the ground as you head back to camp.[do goto @camp]

<<<SCENE>>>
---
id: "lacta_bovina_scene.lacta_bovina_rape"
npc: "lacta_bovina_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/LactaBovinaScene.as:67"
todo: 0
---
You barely have the time to fall over before the cow-girl is on you, a crazed expression plastered in her face. She aggressively forces her massive tits up your face like her life depends on it. Guess there’s no helping it, you're going to have to drink the milk out, or she's never going to let you free.

The moment your lips connect and suckle on her overburdened tit the cow lets out a blissful moo of appreciation.

"*Moooore keep suckling sweetie drink your fill!*"

The more you suckle the harder she shoves her massive tits up your face. [if ((gender() > 0))]Just as you work her mammaries you feel a hand reach for [if (hasCock())]your [cock] slowly jerking it to life[else]the folds of your [pussy], parting the lips away in order to insert digits after digits inside[/if].[/if]The cow, smiling, begins to pleasure you in earnest, rewarding your efforts, which makes you deliver moans of your own and making her heavy breast jiggle with the sound.

"*Moooooooooo boobgasming! I'm BOOBGASMING!*"

As a signal of her impending climax the cow’s breast seems to have slightly deflated from their prodigious size and[if ((hasCock() || hasVagina()))] she doubles up the pace, making you finally cum and achieve a messy orgasm as[/if] the cow cum from her free breast showering your face with milk.

With her breasts finally becoming lighter, the lacta bovine lifts away from you with a happy sigh, leaving you dazed on the ground. You break out from your stupor a few min later, gearing back up before heading to camp

[do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_victory_rape_choices"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Kill", "goto": "minotaur_scene.kill_minotaur"}, {"label": "Leave", "goto": "@camp"}, {"label": "Use Cock", "goto": "minotaur_scene.bum_rapea_minotaur", "if": "((player.lust >= 33)) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "Use Vagina", "goto": "minotaur_scene.girl_rape_a_minotaur", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Use Both", "goto": "minotaur_scene.minotaur_gets_raped_by_herms", "if": "((player.lust >= 33)) && (((isHerm() && (cockThatFits(monster_analCapacity()) >= 0)) && !(isTaur())))"}, {"label": "MakeHimSuck", "goto": "minotaur_scene.minotaur_blowjob", "if": "((player.lust >= 33)) && ((cockThatFits(80) >= 0))"}, {"label": "MinoMutual", "goto": "minotaur_scene.mino_mutual", "if": "((player.lust >= 33)) && ((cockThatFits(monster_analCapacity()) >= 0))"}, {"label": "CumAddict", "goto": "minotaur_scene.addict_router", "if": "(((player.lust >= 33)) && (((((flag.MINOTAUR_CUM_ADDICTION_STATE >= 1) || perk.MinotaurCumAddict) || perk.LactaBovineImmunity) || perk.ManticoreCumAddict)))"}, {"label": "Tentacles", "goto": "minotaur_scene.tenta_router", "if": "((player.lust >= 33)) && (((countCocksWithType(\"TENTACLE\", 15, -(1), \"length\") > 0) && (cockTotal() > 1)))"}, {"label": "Vine in Butt", "goto": "minotaur_scene.alraune_vine_in_butt_scene", "if": "((player.lust >= 33)) && (isAlraune())"}, {"label": "Nurse", "goto": "minotaur_scene.minotaur_drinks_milk_news_at_eleven", "if": "((player.lust >= 33)) && (perk.Feeder)"}, {"label": "Oviposition", "goto": "minotaur_scene.ovi_router", "if": "((player.lust >= 33)) && (!(!(todo(\"player.canOviposit()\"))))"}, {"label": "SateYourself", "goto": "minotaur_scene.slime_sate_yourself", "if": "((player.lust >= 33)) && (!(!(isGoo())))"}, {"label": "Use Cock", "goto": "minotaur_scene.cerberus_rapes_minotaur", "if": "(isRace(todo(\"Races.CERBERUS\"), 1))"}, {"label": "Ignore", "goto": "minotaur_scene.ignore_minotaur", "if": "(isRace(todo(\"Races.CERBERUS\"), 1))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:12"
todo: 6
---
[if (isRace(todo("Races.CERBERUS"), 1))][if ((monster.lust >= todo("monster.maxOverLust()")))]The minotaur shakily jerks himself off, lost in his rut, yet he seems hesitant at the sight of you. Now's the time to put this bull in his place.[else]The minotaur collapses, losing all semblance of defiance as he warily looks up at your throbbing manhood. Now's the time to put this bull in his place.[/if][else][if ((((flag.MINOTAUR_CUM_ADDICTION_STATE >= 1) || perk.LactaBovineImmunity) || perk.ManticoreCumAddict))]Smiling down at your vanquished foe, you feel a familiar hunger growing within you.  What do you do?[/if]You smile in satisfaction as [themonster][if ((monster.lust >= todo("monster.maxOverLust()")))] drops down on all fours and begins masturbating feverishly.  [else] collapses, unable to continue fighting.[/if][if (((player.lust >= 33) && (gender() > 0)))]

Sadly, you realize your own needs have not been met.  Of course, you could always fuck the eager bull...

What do you do?[else][if (status.Feeder)]

Although you're not aroused enough to rape the minotaur, you realize your own need to breastfeed has not been met.  You could always let the poor thing have a drink...

Will you?[else]

You're not aroused enough to rape him.[/if][/if][/if][if ((player.lust >= 33))][if ((!((cockThatFits(monster_analCapacity()) >= 0)) && hasCock()))]
Sadly, you're too well-endowed to penetrate the minotaur.[/if][if ((((cockThatFits(monster_analCapacity()) >= 0) && (gender() == 3)) && isTaur()))]
If you had a different body type you might be able to penetrate him while taking him, but as a centaur that's not an option.[/if][/if]

<<<SCENE>>>
---
id: "minotaur_scene.ovi_router"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Ovi (Bee)", "goto": "minotaur_scene.lay_bee_eggs_in_cowbutt", "if": "((canOvipositBee() && (gender() > 0)))"}, {"label": "Ovi (Spider)", "goto": "minotaur_scene.lay_eggs_in_a_minotaur_spider_like", "if": "(todo(\"player.canOvipositSpider()\"))"}, {"label": "Back", "goto": "minotaur_scene.mino_victory_rape_choices"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:78"
todo: 1
---


<<<SCENE>>>
---
id: "minotaur_scene.tenta_router"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "TentacleDick", "goto": "minotaur_scene.tentacle_dick", "if": "(((countCocksWithType(\"TENTACLE\", 15, -(1), \"length\") > 0) && (cockTotal() > 1)))"}, {"label": "TentaMadness", "goto": "minotaur_scene.tenta_madness", "if": "((countCocksWithType(\"TENTACLE\", 15, -(1), \"length\") > 1))"}, {"label": "Back", "goto": "minotaur_scene.mino_victory_rape_choices"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:85"
todo: 0
---


<<<SCENE>>>
---
id: "minotaur_scene.addict_router"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Get Filled", "goto": "minotaur_scene.take_mino_cum_directly"}, {"label": "Titfuck Him", "goto": "minotaur_scene.mino_gets_tit_fucked", "if": "(((biggestTitSize() >= 5) && !(isNaga())))"}, {"label": "ProstateMilk", "goto": "minotaur_scene.addict_naga_on_minotaur", "if": "(isNaga())"}, {"label": "Back", "goto": "minotaur_scene.mino_victory_rape_choices"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:96"
todo: 0
---


<<<SCENE>>>
---
id: "minotaur_scene.ignore_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:107"
todo: 0
---
There's joy in putting him down, letting him know that he's nothing beneath you. Hardly worth your time anymore. You decide to head back to camp.[do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.kill_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:112"
todo: 0
---
[do flag MINOTAURS_KILLED += 1]You finish off the minotaur and claim his horns as your prize. [if ((player.cor < 25))][do stat cor += -(0.5)][/if][if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if][do fx takeItem("MINOHOR")]

<<<SCENE>>>
---
id: "minotaur_scene.tenta_madness"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:124"
todo: 3
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if][if ((monster.hp <= 0))]The minotaur collapses backwards after your last blow. Defeated and tired, he can barely stand up as you approach.  [else]The minotaur drops his arm[if ((todo("monster.weaponName") == "axe"))], letting his axe clatter to the floor[/if]. Transfixed by your [cocks] in front of his face, he barely notices as you walk closer.  [/if]You grab his arm firmly, making certain there will be no retaliation during the pleasure. By the look on his face, and the state of his torn, rolled up loincloth, though, you doubt that will be a problem.  [if ((player.cor < 25))]You cry, petting his hair, smoothing it across his horns, justifying to yourself that you are raping this beast because this is how this world works as you maneuver your [cocks] towards his tailhole.  [/if][if (((player.cor >= 25) && (player.cor < 50)))]You smoothly guide your [cocks] toward his tailhole.  [/if][if (((player.cor >= 50) && (player.cor < 80)))]You roughly grab him, slamming him close to your [cocks] - just how this beast likes it.  [/if][if ((player.cor >= 80))]You grin and roughly pull his horns towards your [cocks], ready to roughly ride this beast.  [/if]One of your prehensile dicks coils in on itself as it nears the minotaur's tailhole, readying itself. It then suddenly springs itself into his fleshy orifice, wiggling and writhing in deeper and deeper until all [$ floor(cockLength(findCockWithType("TENTACLE")))] inches of it have submerged itself inside his intestines. You and he both shudder as your cock starts weaving from side to side, making slithering motions inside him.  [if (((vaginaCount() >= 1) && (countCocksWithType("TENTACLE") > 0)))]With your [$ desc('cock', findCockWithType("TENTACLE"))] successfully embedded in the minotaur, you twist around, positioning your [vag] to take the minotaur's enormous length into yourself.  You feel his member deliciously slide in, and feel the beast's hot breath radiate as he starts panting in lust.  [do fx cuntChange(monster_cockArea(0), true, false, true)][/if][if ((((vaginaCount() > 1) && (cockTotal() > 2)) && (countCocksWithType("TENTACLE") > (0 + 1))))]Your tentacle cocks writhe upon themselves, each turning to an unattended [vag] on your body, and quickly filling up the cavernous depths. You groan in ecstasy at the self-fucking you are receiving as all your pussies start leaking their wonderful fluids.  [/if][if ((countCocksWithType("TENTACLE") > todo("tentUsed +== 1")))]Your next tentacle dick, saddened by not having anything to writhe around, turns to the minotaurs protruding member. It darts out from your crotch, wrapping around his monstrous meat and constricting, like a snake might around its prey. Your tongue lolls out as you feel that cock twist and grab his dick, pulsing with both your blood and the beast's twitching member.  [/if][if ((countCocksWithType("TENTACLE") > todo("tentUsed +== 1")))]Your remaining tentacle dicks wave around the minotaur, tending to his balls, weaving around his limbs, and generally rubbing and throbbing all over him, spreading pre-cum around and through him, leaving both of you moaning in pleasure.  [/if]Your tentacles throb and pulse, quickening in pace as you can feel the cum swelling in your prostate. They wave madly, and then, just as their motion makes you dizzy, you feel them stiffen suddenly, and start spewing their load all in and across the minotaur. You gasp and pause, collapsing on the strong back of the minotaur, basking in the afterglow.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.tentacle_dick"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Mouth", "goto": "minotaur_scene.tentacle_dick__mouth_f"}, {"label": "Ass", "goto": "minotaur_scene.tentacle_dick__ass_f"}, {"label": "Vagina", "goto": "minotaur_scene.tentacle_dick__vag_f", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:163"
todo: 2
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if]You stand before the defeated minotaur, and your tentacle dick begins to lash back and forth quickly, showing your excitement.  You see the hardness of his dick, and decide to do something about it... for both of you.  You come up behind him and wrap your tentacle dick around his huge member, squeezing him tightly at his dick's base pump even more blood to it.  Then you wrap yourself around his massive erection a few more times, and you're ready. You jerk him up and down, varying the pace, place, and strength of your grip, milking his dick for all he is worth.  The minotaur's balls begin to spasm, so you wrap the base of your tentacle around him tightly, preventing his [monster cockshort] from cumming, driving the minotaur mad with desire.  Your own [$ desc('cock', findCockWithType("TENTACLE"))] delights in the feeling of the fur of his balls and the hardness of his [monster cockshort].  [if ((todo("player.horseCocks()") > 0))]But it isn't enough for you. You take your pony prick, and with your hands, pull his anus wide. The flare at your tip takes some effort to get in, but once it's inside, you ram right to the hilt, knocking the wind from the minotaur with a solid grunt.  [else][if ((todo("player.dogCocks()") > 0))]But it isn't enough for you. You take your bitch knotter, and with your hands, pull his anus wide. You slide in easily, right up to your knot, but he's too tight for you to slip that in.  [else]But you avail yourself of his free rear end, to further your own delights. A quick push, and you're in, buried to your hilt.  [/if][/if][if ((cockTotal() > 2))]It's still not enough! Your other dicks demand attention too! Fortunately, he has a large hole for you to abuse... you stuff as many of your [cocks] as you can, the rest hanging underneath him, slapping against his sack.  [/if][if ((player.clitLength > 6))]Eager for more stimulation, you muse that your clit's big enough to fuck with, so why not!? You take your fingers, spit on them, and slide them into place, opening him up wider to accept your [clit]. It's so sensitive, sliding into that tight hole, and the sensations are driving you wild as you hump against him with your dick-like clit.  [/if]Now, to have even more fun, you just need to stick these nice wrapped dicks somewhere... And since minotaur's hole is already occupied, you'll need to work it out yourself. What do you have in mind?

<<<SCENE>>>
---
id: "minotaur_scene.addict_naga_on_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:221"
todo: 3
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]You slither towards the fallen monster, wishing to taste his addictive semen.  He's currently engaged in stroking his enormous shaft up and down with both of his hands, but offers little resistance when you push him over to a sitting position.  You pull his hands away and replace them with yours, running your fingers up and down along his thickness, working yourself up with anticipation.  He leans back and exhales loudly, clearly appreciative.

[else]You slither towards the fallen monster, wishing to taste his addictive semen.  You notice that, despite the beating you just gave him, his huge cock is fully erect.  Delighted, you gently run both of your hands up and down its long shaft.  He exhales loudly, signaling his appreciation.

[/if]A bit of gooey pre-cum begins to gather at the tip of his thick, horse-like cock.  Your tongue flits out instinctively, and you taste its scent in the air.  It's too much for you to handle, and you are overcome with an absolute need to fill yourself with his nectar.  You throw yourself onto his crotch, grabbing his thighs and rubbing his cock along your torso as you position your mouth over his length, taking care to keep your long fangs out of the way.  You violently pull yourself to him, forcing more of him than you thought you could handle down your throat.  You feel his pre lubricating your insides, numbing you to the pain and allowing you to take him deeper.  You take one hand from his leg and place it on the still exposed bit of his shaft, stroking what you could not take in your mouth. His animal grunting grows louder as you take just a bit more of him with each thrust downwards.  Mad with lust, you remove your other hand from his thigh, balancing on your lengthy tail and his cock, and use it to [if (hasCock())]furiously stroke your own [cocks]. Your muffled vocalizations of pleaure weakly join his own.

[else]part the folds of your [vag], sliding it inside and masturbating with a furious vigor. Your muffled vocalizations of pleaure weakly join his own.

[/if]As your lungs pain for breath, you realize that you will need to finish him off quicker than this.  The tip of your tail darts towards him and slides under his rear.  You find his anus and slip the tip inside.  An abrupt change in his rythmic grunting and panting signals his surprise, but he makes no move to remove your intrusion.  Thankful for this, you slowly pass it deeper into him even as you try to push him deeper into you.  You can feel the orgasm rising in the minotaur's huge prick, and before it hits, you begin to rub what you judge to be his prostate in an effort to milk him of his semen.  This is clearly successful, as you feel an enormous load of his cum pass through his cock, swelling it inside your throat. As the first ropes of the hot goodness shoot into you, your mind is overwhelmed, and you join him in orgasm, your eyes rolling back into your head, and your cries gurgling as they are pushed back before they can even begin by the thick semen pooling inside you.  Dizzy from the lack of oxygen and the aphrodisiac nature of his cum, you continue to rub his prostate, and he continues to cum and cum into you, filling your belly and throat, the excess spilling out of your mouth.  You're in perfect bliss, but though the pleasure has numbed you to the pain, you realize that your body will give out soon.  Just as you feel that you cannot go on, the fountain of semen gushing into you begins to slow, and the minotaur's cock begins to soften.  You slide off of him and remove your tail from him, noticing that he passed out at some point during his marathon orgasm.

You start to wipe some off the cum off of your face, but you're so drenched that the efforts are futile.  Drunk from the pleasure, you giggle quietly and meander back to your camp in a dreamy haze, almost left unable to think by the pleasurable sensations that the minotaur's semen still gives you.  At camp, you curl up, smiling as you think of the huge load inside you, and drift off into a satisfied sleep.[if (hasCock())][do fx sexReward("no", "Dick")][/if][do fx sexReward("cum", "Vaginal")][do fx minoCumAddiction(10)][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_urethral_pen"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:246"
todo: 1
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if][if ((statusv("Infested", 1) == 5))]Grinning maliciously, you shove the minotaur onto his back, his massive equine dong slapping him in the chest as he lands with a grunt. Fondling your [$ desc('cock', 0)] as you gaze upon his splendid rod, you suddenly shudder with pleasure as the worms in your [sack] wriggle around deliciously, a few of them escaping from your tip along with a copious dollop of pre.  The meager group of wiggling parasites crawling lamely towards the fallen brute gives you a wicked idea, flushing your entire body with arousal as you step over the minotaur and grab his prick firmly. Recognizing your plan, your parasitic pets begin to churn happily in your balls as you smear your pre over the minotaur's urethra.

The brute breaks out of his defeated daze with a look of abject horror as he feels unnatural squirming on his flare, bolting upright and loosing a terrified "*MOO!!*" as he scrambles to distance himself from your infested semen. You cackle with sick delight at his meager attempts to escape and grasp the head of his cock firmly, causing him to grunt with pain as you yank him back over to you by his flared rod and line the head of your [$ desc('cock', 0)] up with his urethra. His eyes lock with yours, a pleading, desperate look in them as your balls surge from the anticipation. Unable to hold back against the unholy squirming of your infested cum, you grin evilly and ram your throbbing, infested prick deep into his shaft.

The minotaur writhes and moans, openly panicking but too weak to resist, as you saw your [$ desc('cock', 0)] back and forth into his cock-hole, relishing the helpless look the once-mighty beast is displaying as you feel your worms steadily making their way down your cock. He must feel how the worms bulge your tool as they work their way down, nearing the end of your length as he shudders and shakes his head in denial. You give a tiny spasm of delight, tongue lolling out of your [face] as the first of your worms pour out of your tip and directly into the beast's urethra.

Upon contact with his cum, your parasites go into overdrive, the musky narcotic cum of the minotaur exciting them as they suddenly begin surging out of your balls. Holding your orgasm back becomes impossible as you roar and buck your hips, ramming yourself fully into his shaft while the pulses of squirming jism shoot straight into his prostate and balls. You grip him with both hands, feeling the wonderfully perverse wriggling of your pets throughout his urethra and your own, truly relishing the thought of securing your pets a new home to infest as your mind nearly blanks from the release. Drooling with sick delight at infesting such a mighty beast, you suddenly feel the sensation of a large worm bulging your urethra as it shoots down into the minotaur, making you shudder with pleasure and making the poor mino lock his muscles in a sudden orgasm. Your surging cum and worms push his cum straight back into him, and he yells out in anguish, tears streaming from his eyes from the unbearable pressure that he must be feeling, aside from the obscene amounts of pleasure, that is...

The minotaur shivers, eyes wide and mouth open with breathless screams as his scrotum begins to visibly squirm, then bloat, swelling with the churning parasites. Without having to waste their effort on pinning the brute down, your worms get right down to business doing what they were made for, turning this minotaur into a constantly-cumming, worm infested, puddle of fuck - a slave to the endless orgasms your pets provide, just like you. The thought makes you cum one last time, a huge spurt of wormy jism making his balls swell obscenely before you finally pull out. Sated but exhausted, you flop down on your [butt] and fondle yourself in a daze, feeling the large worms in your [sack] wriggle happily while you watch the squirming, newly infested minotaur writhe in the dirt of the cave, bringing a wicked smile to your face.

Mooing and groaning, the beast succumbs to the obscene ministrations of his new "*friends*" and begins jacking himself off, a dull, glazed look of bliss on his face as his huge horse dong visibly worms in his grasp.  [if ((cumQ() < 1000))]His obscenely wriggling sack bounces against his ass with his thrusts as pre and worms flow down the sides of his dick, his enhanced balls not hindering his desperation to cum for the worms as he jacks himself harder and harder. The cum you pumped into them has swollen them to the size of large watermelons, the squirming parasites turning his balls into worm-factories as you watch him with a dazed sense of pride. His pre leaks out slowly, dropping the occasional worm or two onto his chest as the beast eagerly picks up the pace, and the dribbles turn into a steady stream as the minotaur grits his teeth, his sack tightening against his groin.

[else][if ((cumQ() < 5000))]His hugely bloated balls drape over his asshole, their sheer size spreading his legs apart and forcing him to lie on his back to masturbate. The mammoth balls in his outstretched sack are bigger than his head, about the size of beach balls as they pump a steady stream of worms and cum down the minotaur's horse-shaft, dribbling on his muscled chest lewdly as he brings himself back to his peak.

[else]the beast's obscenely bloated balls actually lift his legs into the air as he jacks off, each nut almost as big as the minotaur's entire torso! You chuckle to yourself, impressed with your massive load and the additional swelling your pets provide as you watch his balls churn deliciously with their infested cargo, working to turn this bull into a worm-producing, cum-spraying, hyper-productive sex factory. Cum and worms pour out of the beast's cum-nozzle in what you assume to be his orgasm, splattering his chest and face obscenely with the squirming white goop. But you realize that this must just be a mere spurt of "*pre-cum*" as the beast soon arches his back and jacks harder and faster, his real orgasm fast approaching.

[/if][/if][if ((cumQ() < 5000))]The beast cums, spraying a thick stream of infested jizz straight up into the roof of the cavern, causing wormy cum to rain down all over both of you. The stream continues for several minutes, turning the entire interior of the cave white with worms and cum until the minotaur's eyes roll back into his skull.  He pants and drools as his new friends coat every inch of him. You shudder in arousal as some of his worms work their way back inside your own [$ desc('cock', 0)] and travel down to your [balls] re-filling your spent reserves while you rise and walk over to the infested beast, who is barely conscious, utterly insensate from the constant stream of bliss coming from his cock.  It finally dies down and slows to a trickle. Planting a kiss upon his worm-covered forehead, you chuckle and leave him to his fate as a horny and insatiable parasite-spreading animal.

[else]The beast roars as his hideously swollen nuts churn, an absolute deluge of infested jism blasting from his squirming horse-cock and actually pushing the minotaur forward from the massive nut-pressure. Every muscle in the bull-man's body seizes as the endless stream literally begins flooding the cave, inch after inch of squirmy cum pooling on the floor until it's up to your ankles and pouring out of the cave's entrance like an obscene river. As his flow tapers off, the minotaur suddenly bucks his hips into the air as a second spurt begins, his sack beginning to shrink a bit as gallons and gallons pour from the cave down the side of the mountain. Watching your infested toy launch blast after blast against the cave walls is satisfying beyond measure, and you feel the worms build back up in your own [balls], readying your perverted anatomy to spread the infestation once more. The bull's last shot tapers down to a drizzle, his balls shrunken to the point where he can at least walk with his new "*friends*" without tripping over his enhanced cum-factories. Laying in a three-inch cum flood, the infested minotaur promptly passes out in the wake of his gargantuan orgasm.

You walk over and pull him up against the wall, not wanting your sex beast to drown in his own jizz in his exhausted slumber. Chuckling slightly, you leave him and walk to the mouth of the cave, before a sudden noise from down the mountain catches your attention. The entire slope of the mountain below the minotaur's cave is glazed white with wormy cum, and you can't help the hysterical laughter that bellows from your lungs as you look down to see a couple of imps and a hellhound struggling fruitlessly against the newly released colony of worms, their dicks and balls bulging and swelling as the multitudes of parasites force their way into them. As you walk back to camp, you hear their terrified squeals turn into ecstatic howls and glance over your shoulder, seeing geysers of thick cum shoot into the air far behind you. You smile and pat your infested nuts, proud of the work of your vile symbiotic pets and resolving to let them loose on some unsuspecting prey again sometime...[/if][else]Overcome with lust and fatigue, the minotaur falls to the ground as you unhurriedly remove your [armor]. The minotaur's eyes roam all over your body, his massive cock hard and throbbing. You slowly begin to stroke your own hard cock, pre-cum beginning to drool thickly from the head and over your hand. You slide your hand up and down your long shaft, lubing it with your juices as you decide what to do with the fallen brute before you. An idea forms in your mind, and your cock throbs with anticipation, your imagination already working out the entertaining details.

With a hand covered in pre-cum, you roughly grab his fat prick and smear your lubricant onto his flared cockhead, feeling it throb in your hand from the sensation. You press the head of your [$ desc('cock', 0)] against his and start rubbing it slowly in circles, spreading your sweet pre all over its flared tip while your other hand slowly strokes his tool. The minotaur closes his eyes, enjoying the feeling of your hand and [$ desc('cock', 0)] rubbing against his own. It's then you make your move. You suddenly shove your [$ desc('cock', 0)] hard against the wide head of his equine-like prick. Naturally finding the only hole available, your [$ desc('cock', 0)] slides straight into his urethra fully on the first rough thrust. The minotaur's eyes open wide in surprise, and he moos loudly at the abrupt stretching of his cock-hole. His moos quickly turn to grunts as you thrust into him, but you remain unconcerned whether or not he is in pleasure or pain, only interested in the tight hole wrapped firmly around your [$ desc('cock', 0)].

The minotaur's grunts slowly turn into moans of pleasure as his body gives in to the stretching you're giving him, even making occasional thrusts towards you in an attempt to fit more of you into him. You smirk at the way you've managed to make this mighty beast into just another fuck toy for you to enjoy. As he thrusts at you again, you decide to oblige him. You firmly grasp the flared head of his cock with both hands and yank his cock onto yours even further. It presses into your groin, and you feel a tight pressure at the tip of your [$ desc('cock', 0)]. You shove once more, only to feel a hot liquid coat the head of your [$ desc('cock', 0)]. Looking down, you realize your entire length has filled and even surpassed his own - the warm liquid splashing your head with each hard thrust as thick cum boils up from inside him! You continue to pound your [$ desc('cock', 0)] into his and with aid from his hot sperm covering its head, your orgasm quickly approaches. You eagerly double your speed and before long, you slam your [$ desc('cock', 0)] as deep as you can into him and unleash your seed directly into his urethra. You realize with a smile (and a groan from the minotaur) that his watermelon-sized balls and prostate could get quite a stretching, but the thought is quickly pushed aside as loads of cum pour out of you in mighty spurts. With each consecutive outpouring of jizz, you feel his balls swelling bigger and bigger until you've unloaded your last drop.

You survey the results of your orgasm, quite pleased and more than a little bit proud. His balls have swollen grotesquely, now so large that he will have difficulty moving. The minotaur groans in pain, and it occurs to you that in his current state he can't manage to cum either. As you pull your spunk covered cock free from his now gaping urethra, another wicked thought comes to your mind. You shove the minotaur so he lands on his chest. His ass sticks out in the air, his legs are spread wide, hips held high from the beach-ball-sized balls underneath him. You reach underneath him and pull his cock back towards you, leaving it pressed snug against the ground with his heavy balls pinning it down. The cock-hole still gapes lewdly from the pounding you gave it, a slow oozing of your cum flowing back out. You run your hand over your cock to gather up the cum coating it then reach down and smear it over his tight asshole, feeling it pucker and clench against your fingertips. You continue smearing it until your semen has coated it liberally. You smack his ass hard, then turn around and holler as loud as you can, knowing it will interest every horny creature within earshot. You look back once at the minotaur and see his eyes wide with fear as he starts mooing, desperate to get out of the predicament he is in. You hesitate, seeing such an inviting target, but you're tired from your performance, and you leave the struggling creature to the inhabitants of the mountain.

You know that he won't be able to leave or put up much of a struggle until he manages to cum, but with his balls pinning his cock down, that can take a while. In the meantime, his raised ass and stretched urethra invite everyone around to take a turn.[/if][do fx sexReward("cum", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_rape_intro"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:299"
todo: 0
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if]

<<<SCENE>>>
---
id: "minotaur_scene.cerberus_rapes_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:321"
todo: 0
---
You approach the hulking minotaur without hesitation. His broad, grizzled frame is but a ragdoll in your grasp as you lift him over yourself with ease, tearing off his loincloth.[pg]The minotaur moos in distress but you waste no time aligning your erection to his ass. His tail flits against your chest, yet he's completely in submission to you. You press both your dicks together before slathering his hole with your bubbling precum.[pg]His swollen balls bounce against you as he shakes against you desperately, but this bitch is about to be shown what a true alpha is like. As you wrap an arm around his strong, taut stomach, you force your dual erections into him as he grunts in desperation. Despite his protests, he seems to be enjoying the sheer size of your [cock] as you push into him with each thrust, pressing against his prostate.[pg]The minotaur moans loudly as he immediately cums, spraying the cave walls in waves of seed. You lean closer as your other heads lick his face. Despite his musk, you know that your scent quickly overpowers his musk. You're going to make sure that your scent will stay on him as a reminder of who's in control.[pg]His tongue lolls as you continue bucking into him, forcing him up and down your length. You can feel your balls tightening as you clutch onto him tighter with your arms, forcing him deeper against you as once again you feel yourself reaching the verge of your orgasm.[pg]Finally, your heads simultaneously give a loud howl, panting eagerly as you cum, forcing your cocks as deep into him as possible as you unload every ounce of hot cum into him. The minotaur moos in desperation as you can feel his stomach swell up slightly from the sheer volume of cum you're pouring into him.[pg]Your legs buckle slightly as you lower him down before dropping him to the ground. His ass leaks with seed as your erections slide out of his hole.[pg]You smile in satisfaction before wiping your cock in his fur. After all, he's your territory now.[pg]You head back to camp now that you're finished with him.[pg][do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.bum_rapea_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:338"
todo: 2
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if]

You droop your [if ((cockTotal() == 1))][$ desc('cock', cockThatFits(monster_analCapacity()))][else][cocks][/if] across his upraised backside, [if ((cumQ() < 25))]dribbling a bit of slick pre-cum into his fur.  [/if][if (((cumQ() >= 25) && (cumQ() < 250)))]leaking thin ropes of pre-cum over his muscular ass.  [/if][if (((cumQ() >= 250) && (cumQ() < 500)))]drizzling his ass with thick ropes of pre-cum.  You make sure to coat his tailhole liberally, ensuring plenty of lubrication.  [/if][if ((cumQ() > 500))]hosing him down with the constant flow of pre-cum produced by your over-sexed maleness.  Thick runners of the stuff coat his asshole, some dripping down his thighs, and the rest slicking the tumescent monster between his legs.  [/if]You gently squeeze his swollen balls as you align yourself with his pucker, breathing deeply as his musk intensifies, feeling dizzy and giddy.

With little warning, you push inside, amazed to feel his sphincter relax completely.  Pushing forward with ease, you slide all [$ round(cockLength(0))] inches into him, bottoming out completely, feeling each beat of your victim's heart massage your [$ desc('cock', cockThatFits(monster_analCapacity()))] inside his rectum.  Each beat sends a rhythmic contraction through the minotaur's backside, working forwards and with arousing intensity.  Between the sensations squeezing your [$ desc('cock', cockThatFits(monster_analCapacity()))] and the intoxicating musk filling your head, you lose control, your hips pistoning rapidly of their own accord, pumping harder and harder with every thrust, exhausting your body as you overexert yourself.

At last, you feel the pressure of your climax approaching, spurring you on to jackhammer the mino's poor abused tail-hole even more brutally. [if ((cumQ() <= 25))]With long deep strokes you bury your [$ desc('cock', cockThatFits(monster_analCapacity()))] inside him, jizz spurting into his backside.  The bull-man moans in helpless pleasure and pain as he continues jerking himself, unable to cum.  Eventually you pull away with a satisfied sigh.  The minotaur is a mess, still masturbating furiously and helpless with desire to orgasm.[/if][if (((cumQ() > 25) && (cumQ() <= 250)))]With long deep strokes you bury your [$ desc('cock', cockThatFits(monster_analCapacity()))] inside him, pumping thick globs of cum into his deep monstrous rectum.  You feel the slick hotness around your [$ desc('cock', cockThatFits(monster_analCapacity()))] as you finish pumping a few long last blasts into him.  The minotaur is a mess, masturbating furiously and dripping with pre-cum, on the edge of orgasm.  It looks like he might even manage to get himself off with enough time.[/if][if (((cumQ() > 250) && (cumQ() <= 500)))]With long deep strokes you bury your [$ desc('cock', cockThatFits(monster_analCapacity()))] inside him, groaning as your own pressure releases, violent muscular contractions forcing out long blasts of seed.   By the second or third squeeze you can feel the slick hotness begin to fill back around your still-orgasming cock.  A few more pleasurable squeezes later you feel cum squirt out of the minotaur with every pulse of your manhood.  The beast twitches beneath you, gripping you like a vice as his own orgasm is unleashed.  His ass seems to milk your [$ desc('cock', cockThatFits(monster_analCapacity()))] of any remaining seed as he squirms, explosively orgasming against the ground. You feel the stuff splatter against your legs as his [balls] empty, the strong scent making you swoon dizzily, euphoric with the minotaur's drug-like cum-musk and your own orgasm.

Eventually you pull free, giggling in pleasure as your victim falls unconscious in a small lake of his own spooge. [do stat lust += (10 + (player.lib / 10))][/if][if ((cumQ() > 500))]With long deep strokes you bury your [$ desc('cock', cockThatFits(monster_analCapacity()))] inside him, your body trembling as the building pressure of your orgasm peaks, at last allowing you erupt a thick river of jism inside your victim.  You feel it back-flow around your [$ desc('cock', cockThatFits(monster_analCapacity()))] with the first spurt, lubricating the passage as your first blast finally tapers off.  A moment later you begin the next, filling his rectum as your cum begins to drool out and down his thighs and [balls].  Each successive blast makes more and more of your spunk squirt free from his backside, distending his belly slightly from the quantity and pressure.  You squeeze your eyes closed from the pleasure, tongue hanging out of your mouth in a dopey, pleasure-filled haze, as you feel him tense underneath you.  His ass clamps down hard on your [$ desc('cock', cockThatFits(monster_analCapacity()))] squeezing out an even thicker flow from you, even as you feel his balls tremble with the beginnings of his own orgasm.  With an explosive splattering sound, you hear him begin cumming, his [balls] shrinking as they empty out on the ground, splattering everywhere, and coating the minotaur and your bottom half with seed.  The scent of the minotaur's musk seems to triple in the air, making it difficult to stand, but easier to keep cumming, distending the minotaur's belly until he looks very pregnant.

With an ecstatic sigh you pull free, stumbling away as the minotaur passes out in a lake of his own spooge.  You attempt to clean yourself up, licking your fingers and swooning from the heavenly taste as it fills your mind with a fog of lust.[do stat lust += (15 + (player.lib / 7))][/if][do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.alraune_vine_in_butt_scene"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:381"
todo: 1
---
The minotaur drops his arm. Transfixed by your a cluster of hard, plant-like stamens in front of his face, he barely notices as you move closer. Your vines grab his arm firmly, making certain there will be no retaliation during the pleasure. By the look on his face, and the state of his torn, rolled up loincloth, though, you doubt that will be a problem. You smirk, justifying to yourself that you are raping this beast because this is how this world works as you maneuver your obscene group of hard, squirming stamens towards his tailhole.

[if (isLiliraune())]

"*Aw sister, ain't he looking cute. For once, he is on the receiving end…*"

"*Don’t be fooled, he's only doing this because he hopes we’ll take turns on his cock and that we will. After we get a taste of his butt of course.*"

[/if]Y[if (isLiliraune())]ou both giggle as y[/if]our vines mounted stamen slams into his tailhole, spreading it wider as you thrust in and out of the opening, relishing in the feeling of the rough, yet lubricated insides of the minotaur. With your squirming vine stamens successfully embedded in the minotaur, you move your pitcher closer, positioning your [vag] to take the minotaur’s enormous length into yourself. You feel his member deliciously slide in, and feel the beast’s hot breath radiate as he starts panting in lust.[do fx cuntChange(monster_cockArea(0), true)]Your remaining stamens wave around the minotaur, tending to his balls, weaving around his limbs, and generally rubbing and throbbing all over him, spreading liquid pollen around and through him, leaving both of you moaning in pleasure. Your vines throb and pulse, quickening in pace as you can feel the pollen swelling in your pitcher. They wave madly, and then, just as their motion makes you dizzy, you feel them stiffen suddenly, and start spewing their load all in and across the minotaur. You gasp and pause, collapsing on the strong back of the minotaur, basking in the afterglow.[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_ALRAUNE", "INCUBATION_ALRAUNE")][/if][do fx sexReward("no", "Dick")][do fx sexReward("cum", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.girl_rape_a_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:404"
todo: 1
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if][do fx slimeFeed()][do fx minoCumAddiction(5)]

With a quick shove, you roll the panting minotaur onto his back, exposing his pulsing [monster cockshort] to the open air.  A simple flourish later, you peel back your [armor] to expose your [vag], already wetter than usual from the scent in the air.   You walk forward, straddling the oblivious minotaur as he masturbates furiously, muscles bulging with exertion and covered in sweat.  Your eyes zero in as a dollop of pre escapes his ribbed horse-like member, locating the source of the scent.

[if ((vaginalCapacity() < monster_cockArea(0)))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  Oblivious to the apparent size difference, your body pushes downwards, your knees giving out, forcing his flared head against your [vag] roughly.  The need to be speared on the beast's meat is overwhelming urged on by constantly leaking pre-cum currently pumping into your love-canal.  With strength born of unnatural lust, you grip his flanks and drive yourself downwards, feeling yourself stretch painfully as you take in his length.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() < (monster_cockArea(0) * 1.5))))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  You push downwards eagerly, happily noting that you should be able to accommodate his length and girth.  The overly wide head slips inside, easily lubricated with his copious fluids, musky pre-spunk lubricating your passage with its intoxicating sensation.  With deliberate slowness, you sink down along his shaft, shuddering once, twice, then three times as you pass each of the thick fleshy rings along his length.  Eventually, you bottom on him.  [/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.5)))]Restraint evaporates as you lower yourself, your aching [vag] desperate for contact.  Your thighs quiver as you touch his wobbling column of maleness, the slick pre-cum soaking into your engorged clitty, filling it with tingling warmth.  With a lusty giggle you slip his head inside your [vag], allowing him to drool his musky pre-seed deep inside your wide love-canal.  Sinking down slowly, your easily encompass all of his equine-like member, enjoying the feeling of his three thick cock-ridges as they slip through your lips.  Eventually you take all of him, wishing he was just a bit bigger...[/if]

At last you feel the minotaur's meaty hands grab you by the [if (isTaur())]hindquarters, forcefully grinding your vagina along his length like a toy.  [else][hips], forcefully grinding up and down along his length like a cheap sex-toy.  [/if][if ((vaginalCapacity() < monster_cockArea(0)))]Every ridge of his [monster cockshort] presses tightly against your walls, smearing more of his wondrous pre-seed into your body with every stroke.  [/if][if (((vaginalCapacity() >= monster_cockArea(0)) && ((vaginalCapacity() * 1.5) < monster_cockArea(0))))]Every stroke of his [monster cockshort] deposits a bit more of his wondrous preseed into your body, spreading a relaxing warmth throughout your groin.  [/if][if (((vaginalCapacity() * 1.5) >= monster_cockArea(0)))]Every stroke of his [monster cockshort] slides easily into your [vag], allowing him to slowly build up a puddle of his wondrous druggy pre-seed into your aching womb.  [/if]The minotaur picks up the pace, heartbeat thudding through his rigid meat, making it convulse and vibrate as he slams you down on it over and over again.  You feel his balls twitching against your ass as his cock visibly thickens, bulging out at the base and slowly fattening inside you until it feels fit to burst.  With a throaty roar he cums at last, fountaining seed directly into your womb.  Your eyes roll back as it fills you, swooning as you feel the liquid pleasure seeping into you.  Your [vag] clamps down, trapping his seed inside, his orgasm dragging on as his balls begin to shrink.  The copious fluid fills your womb, distending your belly painfully.  The minotaur gives one last powerful spurt, the force pushing you off his [monster cockshort], just as you both reach total sexual satisfaction.

[do fx cuntChange(monster_cockArea(0), true)]He passes out with a contented sigh, his balls shrunk down to the size of baseballs, and his cock still dribbling cum.  You pull yourself to your feet unsteadily, drunk with pleasure as you stagger away, clamping your [vag] down unconsciously to hold in his wonderful seed.[if ((vaginalCapacity() < monster_cockArea(0)))]

Mixed with the sheer sexual pleasure, you feel a diffuse pain and numbness coming from your much-abused [vag], but decide with a smile that it was well worth it as his cum numbs away the last of the pain.[/if][do fx sexReward("cum", "Vaginal")][do stat spe += -(0.5)][do stat inte += -(0.5)][do stat sens += 1.5][do stat cor += 1][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR")][/if][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_gets_raped_by_herms"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:449"
todo: 1
---
[if ((monster.hp <= 0))]You roll the barely conscious beast over, lifting his ass up above his knees.  The loincloth flops open, giving you a perfect view of his hardening member.  In most ways it looks like a horse's dick, though it seems to be textured with multiple rings of prepuce along its length.  The scent boiling off that marvelously thickening endowment is pleasant yet musky, and overpoweringly strong.[if ((vaginaCount() > 0))]  Glancing back at you with hope in his eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur seems to realize you won't be helping the predicament his [balls] are in.[/if][else]You rip off the minotaur's loincloth with a savage grin, slapping his ass and admiring the jiggle of his [balls] as they wobble from the force of your blow.  The cow-man moos softly with desire, ropes of pre splattering the ground from his arousal.   The musk pouring off him and his puddle of slick pre-cum is overpowering, making it difficult to think as you feel your blood rush to your groin [if ((totalNipples() > 1))] and nipples[/if].[if ((vaginaCount() > 0))]  Glancing back at you with hope in its eyes, the minotaur's [monster cockshort] twitches as he lays his gaze upon your [vag].[else]  Glancing back at you with eyes full of despair, the minotaur doubts you'll help relieve the predicament his [balls] are in.[/if][/if][do fx minoCumAddiction(5)][do fx slimeFeed()]

With little care for the beast's feelings, you grip his cock with both hands, pulling it towards yourself, bending it up at an awkward angle that makes him give a trembling moo of pain.   You edge closer, your own [cock] bumping into his pucker, his obscene equine-like cock dripping that wonderfully scented spunk as you pull it to your [vag], smearing it against your cunt-lips.

With a twisted grin and a grunt of pain, you push forward, slipping his [monster cockshort] into your [vag] as your [cock] penetrates his tight but accommodating back-door.  You immediately feel a surge of his pre-cum squirt into you as you push forward, forcefully spearing yourself AND him at the same time.  The slick fluids spread warmth through your groin, making you feel light-headed and horny at the same time, spurring you to force the last of both cock-lengths into their respective holes.

[do fx cuntChange(monster_cockArea(0), true)][if ((vaginalLooseness(0) < 3))]A small suppressed part of your mind dimly registers that this should be fairly painful, but the lust and drug-like pre-cum wash that thought away with waves of pleasure.  [/if][if ((vaginalLooseness(0) >= 3))]The intense feelings seem to grow more and more powerful as he stays inside you, his drug-like pre-cum making your [vag] tingle from the inside-out.[/if]Your [cock] quivers from his tightness, each beat of his powerful heart squeezing you tightly in his rear passage.   Through your foggy mind, you come to realize that your hips are pistoning against him with disturbing speed, burning away what's left of your reason with white-hot lust and minotaur spunk.  You slap his ass as you fuck him, humiliating the beast, leering down at him as he moos and moans hopelessly.   At last the pleasure overwhelms you, and you fire your spunk into him like a cannon, your hips still fucking him with unthinking determination.   Jizz sputters from his tail-hole with each thrust, splattering over his ass-cheeks.  A sudden blast of inhuman warmth fills you as the beast begins to cum, huge blasts pouring directly into your womb with every thrust of monstrous meat into your [vag].

Your orgasms drag on, until at last your belly is distended with the stuff and his ass is full of your cum.  With a lurch and a pop, you stagger free of him, barely able to walk with so much of his heavenly spunk inside you.  Even now your body tingles with unnatural pleasure and warmth.  Giggling, you realize the beast is passed out at your feet, his balls half as big as before. [do fx sexReward("cum", "Vaginal")][do fx sexReward("no", "Dick")][do stat spe += -(0.5)][do stat inte += -(0.5)][do stat sens += 1.5][do stat cor += 1][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR")][/if][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_pheromones"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:470"
todo: 0
---
The minotaur smiles at you and lifts his loincloth, flicking it at you.  Thick ropes of pre-cum fly through the air, [if ((roll("minotaur_scene.mino_pheromones#0:0", 3) == 0))]slapping into your face before you can react!  You wipe the slick snot-like stuff out of your eyes and nose, [if ((player.lust > (maxLust() * 0.75)))]swallowing it into your mouth without thinking.  [do stat lust += (10 + (player.lib / 10))][else]feeling your heart beat with desire as your tongue licks the residue from your lips.  [do stat lust += (5 + (player.lib / 20))][/if][else]right past your head.  [/if]The animalistic scent of it seems to get inside you, the musky aroma burning a path of liquid heat to your groin.[do stat lust += (10 + (player.lib / 20))][if ((perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE == 2)))][if ((roll("minotaur_scene.mino_pheromones#0:1", 2) == 0))]
**You shiver with need, wanting nothing more than to bury your face under that loincloth and slurp out every drop of goopey goodness.**[else]
**You groan and lick your lips over and over, craving the taste of him in your mouth.**[/if][do stat lust += (5 + roll("minotaur_scene.mino_pheromones#0:2", 5))][/if][if ((player.lust >= maxOverLust()))][do goto @ext:SceneLib.combat.endLustLoss][else][do goto @ext:SceneLib.combat.combatMenu][/if]

<<<SCENE>>>
---
id: "minotaur_scene.get_raped_by_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "GetFucked", "goto": "minotaur_scene.get_raped_vag_ass"}, {"label": "Hotdog", "goto": "minotaur_scene.get_mino_hawt_dawged", "if": "(((player.butt.type >= 15) && (player.tone < 60)))"}, {"label": "Oral", "goto": "minotaur_scene.get_oral_raped_by_minotaur", "if": "(!(isTaur()))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:499"
todo: 0
---
The mino is approaching you quickly, preparing his dick for some fun. Will you make the choice yourself?

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_autorape"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:511"
todo: 11
---
As you take the winding path up through the rocky trail, you come upon the opening to a cave. Peering inside, the stench of an overpowering musk washes over you. The primal scent excites you, causing you to become aroused almost immediately.  Not thinking as clearly as you normally might, you slowly sneak your way into the cave. Signs of life litter the cave floor.

[do stat lust += (10 + (player.lib / 5))][if (((roll("minotaur_scene.minotaur_autorape#0:0", 30) + (player.inte / 5)) > 18))]You spot a shadow moving and spin around to see a minotaur lumbering after you from the back of the cave![do combat Minotaur][else]Suddenly you're grabbed from behind, your arms held together by a single massive, furry hand. A heavy, snorting breath brushes the top of your head. You turn your neck to see a massive bull-man. His impressive dick presses [if (isTaur())]against your buttocks[else]into the small of your back[/if] as it grows larger and harder, smearing its pre-cum into your skin and making you shiver.  [if (((roll("minotaur_scene.minotaur_autorape#1:1", 20) + (player.str / 3)) > 18))]

You twist around using the additional lubrication and squirm free!  Rolling away, you come up in a crouch, ready to fight![do combat Minotaur][else][if ((vaginaCount() > 0))]The bull-man roughly grabs your hair and begins rubbing the flared head of his penis along your [vag].  [if ((todo("player.averageVaginalWetness()") < 2))]You aren't very wet, and fear the damage this beast will inflict on your [vag].  [else]You're shamefully wet by this point, and your knees are ready to buckle.  [/if][do fx minoCumAddiction(5)][else]The bull-man roughly grabs your hair and repositions himself to press against your asshole, slowly building the pressure until suddenly, the flared head pops into you.  [do fx buttChange(monster_cockArea(0), true)][do fx minoCumAddiction(15)][/if][if (isTaur())]

He positions himself behind your rear legs, and roughly impales you onto his shaft, forcing himself as far into you as he can manage. You cry out, and you feel your stomach distending to accommodate his incredible size. Grabbing your ass, he begins to violently pound your backside with his massive member.  [else]

He lifts you into the air, hefting your insignificant weight with little effort, and roughly impales you onto his shaft, forcing himself as far into you as he can manage. You cry out, and looking down you can see your stomach distending to accommodate his incredible size. Using you like a human cock-sleeve, he simply holds you by the torso and begins lifting you up and down.  [/if][if (hasVagina())][do fx cuntChange((24 * 3), true, false, true)][/if][if ((((biggestTitSize() > 0) && (todo("player.mostBreastsPerRow()") > 1)) && (breastRows() > 0)))]He manhandles your tits as he does so, almost violently squeezing and stretching them to his enjoyment.  [if ((biggestLactation() > 1.5))]He then gives a grunt in what you take to be approval as your milk begins to squirt out. He licks a milk-coated finger in satisfaction.  [/if][/if][if ((cockTotal() == 1))]The bull-man bends forward a little, and grabs your [cock] in a crushing grip. He makes short jerking motions as he keeps thrusting into you.[/if][if ((cockTotal() > 1))]The bull-man bends forward a little, and grabs one of your [cock]s in a crushing grip. He makes short jerking motions as he keeps thrusting into you.[/if][if ((vaginaCount() > 0))][if ((vaginalCapacity() < monster_cockArea(0)))]

You clench your teeth in pain as his thick ribbed cock ravages your tight pussy. After a while, a kind of numbness sets in, and you start to feel dim waves of pleasure piercing through the curtain of pain. You hear grunts of pleasure and satisfaction coming from the beast's mouth.[/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() < (monster_cockArea(0) * 1.5))))]

You feel his monstrous ribbed cock deliciously rubbing against your love-canal, sending maddening waves of pleasure to your brain as the beast keeps shoving into you. Oblivious to anything but your own enjoyment, you moan loudly like a whore, as the beast chuckles and grunts from his own pleasure.[/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.5)))]

You feel his monstrous cock sliding easily in and out of your wide fuck-hole, hearing the beast grunt in dissatisfaction. He suddenly clouts your left buttock, which makes you tense your muscles, including your vagina's, and you start to feel the ribs on his cock rubbing against your wall. The pleasure it procures you makes you tense your muscles harder, causing the pleasure to swell again. The minotaur grunts in approval, and continues his violent pounding as you start moaning.[/if][/if]

Finally, you can feel he's ready to cum. His thrusts become shorter and faster, and just when you think you can't stand it anymore, he starts shooting his sperm into you. Your stomach begins to round out from the sheer amount of bull seed being pumped into your belly.  [do stat lib += 1][do stat sens += -(0.5)][do stat cor += 1][if ((vaginaCount() > 0))][if ((todo("player.averageVaginalWetness()") >= 2))][if ((todo("player.averageVaginalWetness()") < 4))]You squirm and quiver, orgasming from the beast's rough usage.  [/if][if ((todo("player.averageVaginalWetness()") == 4))]You squirm and quiver, orgasming from the beast's rough usage, soaking him with your [vag].  [/if][if ((todo("player.averageVaginalWetness()") == 5))]You orgasm on his massive rod, splattering the beast with girlcum.  [/if][do stat lib += 0.5][do stat sens += 1][do stat cor += 1][/if][if ((todo("player.averageVaginalWetness()") < 2))]You gasp in pain, your cunt rubbed raw by the rough and violent penetration.  [do stat tou += -(0.5)][do stat sens += 1][do stat lust += -(5)][do stat cor += 1][/if][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR")][/if][do fx sexReward("cum", "Vaginal")][else][do fx sexReward("cum", "Anal")][/if][if (((cockTotal() > 0) && ((player.sens + roll("minotaur_scene.minotaur_autorape#9:2", 40)) > 50)))]You orgasm, [if ((cumQ() < 25))]spurting your seed helplessly from the brutal rape.  [/if][if (((cumQ() >= 25) && (cumQ() < 250)))]squirting thick ropes of cum over the cave.  [/if][if (((cumQ() >= 250) && (cumQ() < 500)))]erupting potent ropes of seed in thick bursts, splattering the cave walls and floors.  [/if][if ((cumQ() >= 500))]erupting a thick torrent of seed that seems to go on forever, spurred by the constant pressure of the huge minotaur cock.  You paint the cave wall with cum, the beast egging you on as it roughly jacks your [cock].  You are vaguely aware of your orgasm dragging on and on, until eventually your orgasm stops, leaving a sizable puddle of cum on the floor.  [/if][do fx sexReward("no", "Dick")][do stat lib += 0.5][do stat sens += 1][do stat cor += 1][/if]The bull-man relaxes for a moment, then shoves you off of him and to the cold ground. You pass out as a strange sense of euphoria washes over you while copious quantities of monstrous cum escape your distended [if (hasVagina())]pussy.[else]asshole.[/if][do fx stopExploring()][if (combat.active)][if (todo("inDungeon"))]

Unsatisfied with fucking you silly the beast forcefeed you a full vial of his cum. You feel something in you flip as you acquire an addiction for the nefarious compound! **You are now addicted to minotaur cum!**[do fx minoCumAddiction(100)][/if][do goto @camp][else][do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "minotaur_scene.minotaur_encounter_as_cerberus__fight_mino"}, {"label": "Ignore", "goto": "minotaur_scene.minotaur_encounter_as_cerberus__ignore_mino"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:534"
todo: 0
---
As you explore the mountain looking for a new plaything to toy with you run into a cave from which a minotaur steps out. The moment he sees your twin hardening infernal cocks the bull slowly backs out. As much as he's used to being on top, your three rows of sharp teeths, towering stature, ripped body and sheer aura of dominance causes him to slowly walk away into the cave looking for an escape route so as not to end up impaled on the tip of your dripping shafts.[pg]You could follow him in and force a fight or you could let the coward go. What will you do with him?[pg]

<<<SCENE>>>
---
id: "minotaur_scene.get_raped_vag_ass"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:560"
todo: 10
---
[if ((vaginaCount() > 0))]The bull-man roughly grabs your hair and begins rubbing the flared head of his penis along your [vag].  [if ((todo("player.averageVaginalWetness()") < 2))]You aren't very wet, and fear the damage this beast will inflict on your [vag].  [else]You're shamefully wet by this point, and your knees are ready to buckle.  [/if][do fx minoCumAddiction(5)][else]The bull-man roughly grabs your hair and repositions himself to press against your asshole, slowly building the pressure until suddenly, the flared head pops into you.  [do fx buttChange(monster_cockArea(0), true)][do fx minoCumAddiction(15)][/if][if (isTaur())]

He positions himself behind your rear legs, and roughly impales you onto his shaft, forcing himself as far into you as he can manage. You cry out, and you feel your stomach distending to accommodate his incredible size. Grabbing your ass, he begins to violently pound your backside with his massive member.  [else]

He lifts you into the air, hefting your insignificant weight with little effort, and roughly impales you onto his shaft, forcing himself as far into you as he can manage. You cry out, and looking down you can see your stomach distending to accommodate his incredible size. Using you like a human cock-sleeve, he simply holds you by the torso and begins lifting you up and down.  [/if][if (hasVagina())][do fx cuntChange((24 * 3), true, false, true)][/if][if ((((biggestTitSize() > 0) && (todo("player.mostBreastsPerRow()") > 1)) && (breastRows() > 0)))]He manhandles your tits as he does so, almost violently squeezing and stretching them to his enjoyment.  [if ((biggestLactation() > 1.5))]He then gives a grunt in what you take to be approval as your milk begins to squirt out. He licks a milk-coated finger in satisfaction.  [/if][/if][if ((cockTotal() == 1))]The bull-man bends forward a little, and grabs your [cock] in a crushing grip. He makes short jerking motions as he keeps thrusting into you.[/if][if ((cockTotal() > 1))]The bull-man bends forward a little, and grabs one of your [cock]s in a crushing grip. He makes short jerking motions as he keeps thrusting into you.[/if][if ((vaginaCount() > 0))][if ((vaginalCapacity() < monster_cockArea(0)))]

You clench your teeth in pain as his thick ribbed cock ravages your tight pussy. After a while, a kind of numbness sets in, and you start to feel dim waves of pleasure piercing through the curtain of pain. You hear grunts of pleasure and satisfaction coming from the beast's mouth.[/if][if (((vaginalCapacity() >= monster_cockArea(0)) && (vaginalCapacity() < (monster_cockArea(0) * 1.5))))]

You feel his monstrous ribbed cock deliciously rubbing against your love-canal, sending maddening waves of pleasure to your brain as the beast keeps shoving into you. Oblivious to anything but your own enjoyment, you moan loudly like a whore, as the beast chuckles and grunts from his own pleasure.[/if][if ((vaginalCapacity() >= (monster_cockArea(0) * 1.5)))]

You feel his monstrous cock sliding easily in and out of your wide fuck-hole, hearing the beast grunt in dissatisfaction. He suddenly clouts your left buttock, which makes you tense your muscles, including your vagina's, and you start to feel the ribs on his cock rubbing against your wall. The pleasure it procures you makes you tense your muscles harder, causing the pleasure to swell again. The minotaur grunts in approval, and continues his violent pounding as you start moaning.[/if][/if]

Finally, you can feel he's ready to cum. His thrusts become shorter and faster, and just when you think you can't stand it anymore, he starts shooting his sperm into you. Your stomach begins to round out from the sheer amount of bull seed being pumped into your belly.  [do stat lib += 1][do stat sens += -(0.5)][do stat cor += 1][if ((vaginaCount() > 0))][if ((todo("player.averageVaginalWetness()") >= 2))][if ((todo("player.averageVaginalWetness()") < 4))]You squirm and quiver, orgasming from the beast's rough usage.  [/if][if ((todo("player.averageVaginalWetness()") == 4))]You squirm and quiver, orgasming from the beast's rough usage, soaking him with your [vag].  [/if][if ((todo("player.averageVaginalWetness()") == 5))]You orgasm on his massive rod, splattering the beast with girlcum.  [/if][do stat lib += 0.5][do stat sens += 1][do stat cor += 1][/if][if ((todo("player.averageVaginalWetness()") < 2))]You gasp in pain, your cunt rubbed raw by the rough and violent penetration.  [do stat tou += -(0.5)][do stat sens += 1][do stat lust += -(5)][do stat cor += 1][/if][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR")][/if][do fx sexReward("cum", "Vaginal")][else][do fx sexReward("cum", "Anal")][/if][if (((cockTotal() > 0) && ((player.sens + roll("minotaur_scene.get_raped_vag_ass#8:0", 40)) > 50)))]You orgasm, [if ((cumQ() < 25))]spurting your seed helplessly from the brutal rape.  [/if][if (((cumQ() >= 25) && (cumQ() < 250)))]squirting thick ropes of cum over the cave.  [/if][if (((cumQ() >= 250) && (cumQ() < 500)))]erupting potent ropes of seed in thick bursts, splattering the cave walls and floors.  [/if][if ((cumQ() >= 500))]erupting a thick torrent of seed that seems to go on forever, spurred by the constant pressure of the huge minotaur cock.  You paint the cave wall with cum, the beast egging you on as it roughly jacks your [cock].  You are vaguely aware of your orgasm dragging on and on, until eventually your orgasm stops, leaving a sizable puddle of cum on the floor.  [/if][do fx sexReward("no", "Dick")][do stat lib += 0.5][do stat sens += 1][do stat cor += 1][/if]The bull-man relaxes for a moment, then shoves you off of him and to the cold ground. You pass out as a strange sense of euphoria washes over you while copious quantities of monstrous cum escape your distended [if (hasVagina())]pussy.[else]asshole.[/if][do fx stopExploring()][if (combat.active)][if (todo("inDungeon"))]

Unsatisfied with fucking you silly the beast forcefeed you a full vial of his cum. You feel something in you flip as you acquire an addiction for the nefarious compound! **You are now addicted to minotaur cum!**[do fx minoCumAddiction(100)][/if][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "minotaur_scene.get_oral_raped_by_minotaur"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:633"
todo: 2
---
The huge bull-man grabs you around the waist with one hand and flips you over. You hang upside down in his grip, your [legs] splayed in the air.  The minotaur rubs your face across his sweat-slick balls, smearing his musk into your skin. Each of the minotaur's testicles is bigger than a man's head, and the skin of his sack is pulled taut over his cum-filled balls.

The minotaur traps your [legs] in one hand and slams your back against the cold cave wall. You gasp, spraying drops of musky sweat from your lips. Dragging you against the rough stone, the minotaur lifts you higher and bends your [legs] back over a rock ledge. You are pinned against the cave wall, [legs] held in one of the minotaur's hands while his other roughly gropes your stretched-out body.[if (hasBreasts())]  The bull-man grabs your [breasts], squeezing and mauling them with his calloused hand.[/if][if ((cockTotal() >= 1))]  Your [cocks] slap[if ((cockTotal() == 1))]s[/if] painfully against your belly as the minotaur drags you along the wall.[/if]  All you can see is the minotaur's huge shaft, the tip grinding against your mouth. The minotaur slaps his cock-head against your face, rubbing his musk and pre-cum into your cheeks and hair.

The minotaur reaches down and grabs your jaw, yanking it open. You know what's coming next but decide not to fight it. Submitting to this beast is the safest choice. You spread your jaws as wide as you can and bend your mouth towards the minotaur's monstrous cock-head...

Wasting no time, the minotaur grinds his glans past your lips and tries to force the tip of his [monster cockshort] into your mouth. Snorting and grunting, he pushes your head against the cave wall as he shoves the tip past your teeth. The minotaur's pre-cum pools in your mouth and dribbles out the corners, leaving trails of slime down your face.  You breathe through your nose, inhaling the minotaur's musk, as the brute forces another fraction of an inch of bull-cock into your mouth. Taking yet another quarter-inch of slimy meat, you wonder if it wouldn't be better to let yourself pass out while the minotaur uses you.

You hear a *POP* and feel a sharp pain in your jaw as the minotaur forces its full cock-head into your mouth.  The head slides past your jaws and into your mouth, pinning your tongue down and jabbing against the opening of your throat. The flared end of the shaft wedges itself behind your teeth. The minotaur moans, a sound somewhere between a bull calling to its herd and a man groaning in ecstasy. You grab the bull-man's shaft in both hands and brace yourself, trying to pull your head away from the cave wall. The minotaur starts grinding its hips, and with one hand grabs your head and twists it from side to side, rubbing its huge tip around in your mouth.

You arch your back off the wall, resting your weight on the minotaur's [monster cockshort]. Your chest and belly rub against the minotaur's massive torso[if (hasBreasts())], painfully grinding your [nipple] against his wiry fur[/if][if (hasBalls())], and you can feel the minotaur's hot breath on your [balls][/if]. The bull-man snorts and jerks his hips as you twist your hands around his shaft, hoping to make him cum sooner. You tickle your tongue against his cock-head and start sucking as hard as you can. You bend your neck as the minotaur grinds itself in your mouth, hoping to make the tip easier to take. The minotaur jerks his hips in short spasms, and you can hear its grunts coming closer and closer together. You take a deep breath through your nose, filling your lungs with air before the beast floods your throat with its cum...

With no warning the minotaur yanks your [legs] off of the ledge and grabs your waist. He shoves you down hard on his shaft while slamming his hips foward. Your eyes go wide in shock as the minotaur rams the massive tip of its cock past your mouth and into your throat. Grunting and moaning the minotaur forces its cock into your throat, inch by inch as it grinds you around its shaft. Your throat bulges as the first ridge around the minotaur's cock approaches your lips.

The minotaur bellows and slams its hips forward, forcing the ridge past your lips. You're almost out of air, and the edges of your vision are starting to fade. All you can see is the minotaur's belly. Its [balls] spasm just below your head, pumping hot cum through its [monster cockshort]. The first wave of minotaur cum swells his cock and pushes past your teeth. The bull-man cums deep in your throat, inflating your stomach with hot seed. All you can feel is the minotaur's bloated shaft rammed deep into your throat, blast after blast of thick cum forcing its way down his cock and into your belly.

[do fx refillHunger(50, false)]The minotaur grunts a few last times.  Finished with you, it lifts your [leg] and pulls you off its [monster cockshort]. The huge cock-head slides through your throat, gets jammed behind your teeth, and finally pulls free with a loud sucking sound. Cum pours from your throat and over your face, and the minotaur sprays a few final loads across your bloated stomach. The minotaur drops you in the cum-pool and walks away, leaving you to cradle your distended belly and swoon as his drug-like sperm addles your mind.  You pass out with a blissful smile.[do fx sexReward("cum", "Lips")][do stat sens += 1][do fx minoCumAddiction(10)][do fx stopExploring()][if (combat.active)][if (todo("inDungeon"))]

Unsatisfied with fucking you silly the beast forcefeed you a full vial of his cum. You feel something in you flip as you acquire an addiction for the nefarious compound! **You are now addicted to minotaur cum!**[do fx minoCumAddiction(100)][/if][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "minotaur_scene.mino_gets_tit_fucked"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:675"
todo: 3
---
The helpless minotaur lays in the dirt, [if ((monster.hp <= 0))]defeated.  [else]masturbating uncontrollably.  [/if]He's yours for the moment, and for right now, you want to see if that throbbing horse-cock will splatter its heavenly spunk all over your [allbreasts] and [face].  You really could use a fix, just enough to fuzz over all the worry and stress you've had to deal with.

[if ((monster.lust >= todo("monster.maxOverLust()")))]You push his hands away and y[else]Y[/if]ou lean over him, feeling your generous breast-flesh jiggle, your [nipple]s tingling with desire as they rub across the horse-like minotaur dong.   The beast's pre starts forming into large drops along his flared head, and you waste no time smearing it through your cleavage, lubricating the space between your tits and breathing deeply of its perfect scent.[if ((cockTotal() > 0))]  Your [cock] grows harder and more aroused than ever before while your [else]  Your body aches with arousal while your [/if][if (hasVagina())][vag] grows hotter and hotter, begging to be taken.[else][asshole] puckers slightly, as if begging to be taken by another monstrous beast.[/if]

He moos out pitifully, clearly understanding what you're up to and frustrated he won't get to sate his desire in a tight mortal [if (hasVagina())]cunt.  [else]ass.  [/if]Out to prove him wrong by letting him release all over your face, you wrap your [allbreasts] tightly around him and begin sliding your body along his length.  The constant drizzling pre-cum easily lubricates you, and soon your orbs are shiny and slick with his drug-like fluid.

As you begin shaking your breasts up and down, stroking his length, you feel the skin of his three rings of prepuce sliding the soaked skin of your tits.   You lick around the edge of his crown when it presents itself to your lips, making sure to take in a nice fat dollop of his thick cream.  It makes you dizzy for a moment, and you nearly slide off, but the sensation passes.  You need more.  You squeeze your [allbreasts] tighter around him, squeezing out a few more drops as you feel the manhood begin to swell, growing harder and larger as the minotaur's orgasm approaches.

The minotaur's balls clench tightly as the bull-man throws his head back and screams out in pleasure and relief, "*MooooOOOOOOooooOOOOO!*"

You squeeze tightly and press down, watching his dick-head flare out, nearly doubling size before it unloads, drenching your face and hair with his thick narcotic cream.   You manage to get your lips against it in time for the next blast, and nearly drown when it overfills your mouth.   You pull back, coughing, starting to get high, and swaying woozily as more and more cream spatters your body, continuing to be squeezed out by your slick heaving breasts.

The bull-man relaxes at last, drenching you with one last wave before he passes out.  You stagger up and nearly trip over your legs, giggling and drunk on cow-spunk as you noisily slurp down the fluids drenching your face and hair.  You black out for a while...

You wake up an hour later, unsure how you made it back to your camp, light-headed and euphoric with the lingering after-affects.  You also find a bottle on the ground next to you, filled to the brim with the fluid.  You don't remember filling it up, but you're already itching to pop it open and guzzle it down.  You manage to resist the urge.  Besides, you're still feeling GREAT from your last 'sample'.[do fx minoCumAddiction(10)][do fx sexReward("cum", "Tits")][do stat sens += 0.5][do stat cor += 0.7][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.take_mino_cum_directly"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:709"
todo: 1
---
Relishing your victory, you breathe deeply, shivering and stretching.  [if ((monster.hp <= 0))]The beast-man has fallen on his back, comatose and insensate, though his shaft has risen to full erectness, displacing his loincloth.[else]The beast-man is on his back with his legs splayed, masturbating hopelessly.  His anguished moans tell you all you need to know – he'll never get off alone.[/if]  You smile, blushing in anticipation, readying yourself for the coming bliss.

You shed your [armor] and step over its waist, trembling slightly with anticipation of your next fix.  Taking his flared drug-nozzle in hand, you hold it steady and lower yourself down, feeling his slippery narcotic pre-cum smearing over your hole.  [if ((analCapacity() < monster_cockArea(0)))]You have to push harder and harder to get it inside you, even with the copious lube's drug-like affects relaxing your sphincter.  The penetration is slow, but inch by inch you force it inside you.[else]Your muscles instantly relax on contact with the pre, and you feel the massive tool sliding up your spacious asshole with ease.[/if][if (!(todo("player.buttChange(monster.cockArea(0), true)")))]  [/if]The minotaur's eyes open wide as he lets out a lustful '*Moooooo*'.  He doesn't struggle or even move – you're giving him exactly what he wants, after all.

You bottom out, sighing happily as you feel his hot fluids leaking inside you, radiating pure pleasure out from your core.   Bestial hands grab your [nipple]s and begin gently twisting them, taking surprising care for all their strength.  Spurred on by the feelings radiating from your [if ((biggestTitSize() < 1))]chest[else][breasts][/if] and hungry for even more bliss, you begin bouncing atop the defeated beast, repeatedly squeezing and relaxing yourself around him, trying to wring out the maximum possible amount of fluid.

A flood of heated liquid pumps into you all at once as the minotaur caves in to your full-body stroking and squeezing of his massive shaft.   It swells inside you, pulsating a moment just before the next jet unloads into you.  You giggle uncontrollably as the effects of the ever-increasing spooge-load spread to your brain.  It feels as if your thoughts are struggling through cotton-candy, a pleasant pink fuzz that makes it hard to do anything but drool happily as you're pumped full of the drug you crave.

You zone out, dimly aware of your hands roaming over your body in a wave of orgiastic sensations.  The uncomfortable feeling of being packed so full is completely masked by the artificial drug that fills every pore of your body, and you keep bouncing not realizing that the minotaur has finished cumming.  You find yourself wishing life could be like this for every moment of every day, blissful and pleasure-filled.

An hour or so later, you pick yourself up out of a puddle of mud that reeks of sex.  Still feeling groggy and euphoric, you get dressed, not bothering to clean up.  You have to work to keep your [asshole] clenched, lest you lose some of the drug making you so happy.[do stat sens += 1][do stat lust += -(80)][do stat cor += 1][do stat lust += 25][if ((player.sens < 80))][do stat sens += 1][/if][if ((player.sens < 60))][do stat sens += 1][/if][if ((player.sens < 40))][do stat sens += 1][/if][if ((player.sens < 20))][do stat sens += 1][/if][do fx sexReward("cum", "Anal")][do fx minoCumAddiction(15)][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_cum_update"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:757"
todo: 0
---
[if ((flag.MINOTAUR_CUM_ADDICTION_TRACKER == 0))][else][if (((flag.MINOTAUR_CUM_ADDICTION_STATE == 0) && (flag.MINOTAUR_CUM_ADDICTION_TRACKER >= 50)))]
You find yourself becoming aroused at the merest thought of minotaurs and their delicious cum.  Immediately you remember how great it made you feel, and you want more.  **You're now addicted to minotaur cum!**
[do flag MINOTAUR_CUM_ADDICTION_STATE = 1][/if][if ((flag.MINOTAUR_CUM_ADDICTION_TRACKER < 50))][if ((flag.MINOTAUR_CUM_ADDICTION_STATE > 0))]
**For the first time in a long while, your head is clear and devoid of the unnatural need for minotaur cum. You've overcome your dependance on it, [if ((player.cor > 60))]but miss the tingling apathy and fuzziness that filled your head every time one of them was squirting inside you.[else]and resolve to give the beasts a wide berth from now on.[/if]**
[do flag MINOTAUR_CUM_ADDICTION_STATE = 0][/if][if ((((flag.MINOTAUR_CUM_RESISTANCE_TRACKER >= 150) && !(perk.MinotaurCumAddict)) && !(perk.MinotaurCumResistance)))][do flag MINOTAUR_CUM_ADDICTION_TRACKER = 0][do flag MINOTAUR_CUM_ADDICTION_STATE = 0][do fx createPerk("MinotaurCumResistance", 0, 0, 0, 0)]
**You have finally learned enough about how to avoid getting addicted to Minotaur Cum again; you are now immune to the addictive properties of Minotaur Cum.** (You can never get addicted to Minotaur Cum.)
[/if][else][if (((flag.MINOTAUR_CUM_ADDICTION_STATE > 1) && (flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM < 24)))]**
You sigh happily before you return to camp.  You got just what you needed.**
[do flag MINOTAUR_CUM_ADDICTION_STATE = 1][/if][if (((flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM >= 24) && (flag.MINOTAUR_CUM_ADDICTION_STATE == 1)))][do flag MINOTAUR_CUM_ADDICTION_STATE = 2][do flag MINOCUM_WARNING_COOLDOWN = 12]
**You shiver, feeling a little cold.  Maybe you ought to get some more minotaur cum?  You just don't feel right without that pleasant buzz in the back of your mind.**
[/if][if (((flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM >= 48) && (flag.MINOTAUR_CUM_ADDICTION_STATE == 2)))][do flag MINOTAUR_CUM_ADDICTION_STATE = 3][do flag MINOCUM_WARNING_COOLDOWN = 12]
**A steady fire of lust slowly grows within you as you shiver and grab at your head.  You're in withdrawal after having gone so long without a dose of minotaur love.  You just know you're going to be horny and achy until you get some.**
[/if][if ((((flag.MINOTAUR_CUM_ADDICTION_TRACKER >= 100) && !(perk.MinotaurCumResistance)) && !(perk.ManticoreCumAddict)))][if (perk.MinotaurCumAddict)][else][do fx createPerk("MinotaurCumAddict", 0, 0, 0, 0)]**You are now a Minotaur Cum Addict** (Bottled Minotaur Cum now heals 25% of your HP, but causes HP damage to boost lust for a few hours.)
[/if][/if][if (((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM >= 48)))][do stat lust += 2][/if][if (((flag.MINOTAUR_CUM_ADDICTION_STATE == 2) && (flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM >= 48)))][do stat lust += 1][/if][/if][if (((flag.TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM >= 48) && !(perk.MinotaurCumAddict)))][if ((flag.MINOTAUR_CUM_ADDICTION_TRACKER >= 0.15))][do flag MINOTAUR_CUM_RESISTANCE_TRACKER += 0.15][do flag MINOTAUR_CUM_ADDICTION_TRACKER -= 0.15][/if][/if][do flag TIME_SINCE_LAST_CONSUMED_MINOTAUR_CUM += 1][if ((flag.MINOTAUR_CUM_REALLY_ADDICTED_STATE > 0))][do flag MINOTAUR_CUM_REALLY_ADDICTED_STATE -= 1][if ((flag.MINOTAUR_CUM_REALLY_ADDICTED_STATE == 0))]
**Pain and pleasure are no longer so indistinguishable to you.
**[/if][if ((flag.MINOTAUR_CUM_REALLY_ADDICTED_STATE < 0))][do flag MINOTAUR_CUM_REALLY_ADDICTED_STATE = 0][/if][/if][/if]

<<<SCENE>>>
---
id: "minotaur_scene.mino_addiction_fuck"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: "@ext:SceneLib.combat.endLustLoss"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:848"
todo: 1
---
While exploring the mountains, a familiar musky scent works its way into your nostrils.   Sniffing hungrily, you begin shaking, nearly convulsing with need.   You don't think, you act, sprinting heedlessly around the rock obstructions that litter the jagged mountain-side, chasing down your need.  Rounding a sharp bend, you sigh happily as the smell noticably increases in strength.  A few feet away is a minotaur, covered in shaggy fur and snacking on fruit.  Ecstatic, you scrabble forwards, sending tiny rocks everywhere.   The minotaur looks up, at first with a frown, then with a gradually widening grin as he recognizes the look in your eyes.

He tosses aside the fruit, forgotten as his veiny shaft forces aside his loincloth, proud and dripping.   You NEED him, and you drop to your knees and masturbate, knowing that soon he'll be filling you full of what you need.   The blatant sexual show does the trick, and you shudder as the drooling horse-cock gets closer and closer to you.   At the last moment the minotaur picks you up, and tosses you backwards, into a cave.  Your hope sinks, but then he starts to advance upon you again, and you know the time for waiting is over...[do stat lust += 3000]

<<<SCENE>>>
---
id: "minotaur_scene.mino_addiction_bad_end_encounter"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "minotaur_scene.mino_addiction_bad_end2", "if": "(!(((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60))))"}, {"label": "No", "goto": "@camp", "if": "(!(((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:863"
todo: 0
---
While exploring the mountains you catch a strong whiff of your favorite scent.  Tipping your head to the side, you take in a few deep lungfuls and sigh.   Judging by the strength of the smell, there must be MANY minotaurs gathered together.   Immediate visions of being surrounded by the muscly monsters fill your mind.   In your fantasy your holes are plugged and you're soaked in their wondrous stuff.  You desperately want it to be a reality, and all you need to do is follow your nose...

[if (((flag.MINOTAUR_CUM_ADDICTION_STATE == 3) && (player.inte < 60)))]So great is your need that you don't even think about it, you just start following.[do goto minotaur_scene.mino_addiction_bad_end2][else][if ((player.inte > 40))]A tiny voice speaks up, warning you that it would be hard to get away from such a gathering.  [/if]Do you follow the minotaur-scent like the addict that you are?[/if]

<<<SCENE>>>
---
id: "minotaur_scene.mino_addiction_bad_end2"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: "minotaur_scene.mino_cum_addict_bad_end3"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:882"
todo: 0
---
You grin and stumble up the mountain, inhaling deep breaths from moment to moment to make sure you're on the right track.  The scent gets stronger and stronger, making you [if (hasVagina())]wet [if ((cockTotal() > 0))]and hard [/if][else][if ((cockTotal() > 0))]hard [else]shiver [/if][/if]with anticipation.  Though you don't notice, your pupils have dilated and your eyes are glassy from the smell alone.  Scrabbling up the rocks, you're oblivious to the cuts and scrapes that form on your hands and arms from the frantic climb.   You pull yourself up onto a ledge and heave yourself over it, lying down to pant and drool from exhaustion.  Only after you've recovered do you realize that you've found them!

There's a whole village of minotaurs here!  Twenty or thirty cave openings are tunneled into the mountain, and an equal number of crude huts are built on the surrounding ledge.  You aren't looking at that way  – your eyes are riveted by what you see between the two sets of structures.  There are five of the shaggy beast-men gathered around a fire-pit, roasting some animal and relaxing.  Two of them are vigorously fucking tiny minotaur-like beings with feminine features, spearing their much shorter brethren on their mammoth shafts.  The look on the faces of the 'minitaurs' is one you know well, the pure ecstasy of indulging a potent addiction.

[if ((flag.FACTORY_SHUTDOWN > 0))]A third beast has a human-looking victim suspended by her ankles and is roughly fucking her throat.   Her eyes are rolled back, though whether from pleasure or lack of oxygen you're not sure.  A pair of beach-ball-sized breasts bounces on her chest, and a cock big enough to dwarf the minotaur's flops about weakly, dribbling a constant stream of liquid.  She must be one of the slaves that escaped from the factory, though it doesn't look like her life has improved much since her escape.

[/if]One of the unoccupied monsters glances your way and gives you a predatory smile.  He puts down the axe he was sharpening and strides over, his loincloth nearly tearing itself from his groin as his member inflates to full size.  Amazingly, this minotaur bothers to speak, "*New fuck-toy.  Suck.*"

His words are music to your ears.  Crawling forwards, you wallow in the dirt until you're prostrate before him.  Looking up with wide eyes, you grip him in your hands and give him a gentle squeeze.  You open wide, struggling to fit his girthy member into your eager mouth, but you manage.  A drop of pre-cum rewards your efforts, and you happily plunge forwards, opening wider as he slips into the back of your throat.  Miraculously, your powerful needs have overcome your gag reflex, and you're gurgling noisily as your tongue slides along the underside of his cock, massaging him.

"*Need... more!*" grunts the beast, grabbing you around the neck and pulling you upwards, forcing himself further and further into your throat.   Normally being unable to breathe would incite panic, but the pre-cum dripping into your gullet blasts away the worry in your mind.   You're face-fucked hard and fast until you feel your master's cock swelling with pleasure inside your throat.  It unloads a thick batch of creamy minotaur jism directly into your stomach, rewarding you until your belly bulges out with the appearance of a mild pregnancy.

Your master pulls out and fastens a leather collar around your neck before dragging you through the mud back to his campfire.  Between the tugging of your collar and rough throat-fucking, you're breathless and gasping, but you couldn't be any happier.  Your new owner lifts you up by your [ass] and forces himself inside your [asshole], stuffing you full of thick minotaur cock.  Still heavily drugged by the load in your gut, you giggle happily as you're bounced up and down, totally relaxed in your master's presence.

He grunts and cums inside you for the second time, somehow still able to flood your bowels with what feels like a gallon of cum.  Drooling brainlessly, happy gurgles trickle from your throat as you're pulled off and tossed to the side.  You don't feel the impact of your body landing in the mud, or even notice when you're passed around the camp-fire, broken in as each of your new monstrous masters has his turn.[do stat inte += -(20)][do stat lib += 5][do stat sens += 15][do stat lust += 50][do stat cor += 10]

<<<SCENE>>>
---
id: "minotaur_scene.mino_cum_addict_bad_end3"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:915"
todo: 0
---
Days and weeks pass in a half-remembered haze.  You're violated countless time, and after the first day they don't even bother to keep you on a leash.  Why would they need to restrain such an eager slave?  You're tossed to the side whenever you're not needed as a cum-dump, but as soon as you start to come out of your daze, you crawl back, gaping, dripping, and ready for another dose.  For their part, your new masters seem happy to take care of your needs.  The only time you aren't drugged is when the minotaurs are sleeping, but the minitaurs seem all too happy to let you suckle the pre from their tiny horse-cocks in the huddled slave-pile.

You are no longer the Champion of your village.  The only thing you're a champion of is cum-guzzling.  You take immense pride in showing the other cum-sluts just how many thick loads you can coax from your horny masters every day.  Life couldn't be any better.[do fx gameOver()][do stat inte += -(1)][do stat lib += 5][do stat sens += 30][do stat lust = 100][do stat cor += 20]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_drinks_milk_news_at_eleven"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:925"
todo: 0
---
You kneel next to the exhausted minotaur, lifting his head up to your [breasts]. He turns his muzzle away from them, still trying to defy you. You force his head back toward your chest and push your [nipple] against his mouth, but he keeps his lips tightly shut. You pound your fist on his stomach, forcing a gasp of air out of his mouth as you cram your nipple inside. The minotaur is trying to shake his head to free up his mouth but you're holding his fur too firmly for him to wriggle free. His struggling only causes sips of milk to trickle down into his mouth. You squeeze your breast and send streams of milk down his throat. He soon stops fighting and just starts nursing. He's sucking hard, pulling the milk out of you, and stopping every few minutes to take a deep breath. He soon empties that teat and you put the other one up to his mouth. He obediently begins to nurse on that one, but he's a bit winded from the other, so his suckling is gentle and soothing. It takes him a bit longer for him to empty this nipple, but having such a strong minotaur reduced to a weak, suckling calf pleases you greatly for some reason.

You pop your [nipple] from the dazed minotaur's mouth and leave him there to enjoy the afteraffects of his meal.[do stat lib += 0.2][do stat lust += -(50)][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do fx sexReward("Default", "Tits", true, false)][do fx sexReward("Default", "Nipples", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_blowjob"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:942"
todo: 1
---
You step towards the minotaur, [if (!(isTaur()))]peeling away your [armor] and [/if]revealing your [cocks] to the defeated bull.  The beast looks to you in both arousal and shock, mouth parting slightly at the idea of another creature taking charge.  Within the musky stench of its dripping shaft you nearly lose yourself, and [if (!(isTaur()))]taking the bull by the horns[else]pinning his horns in the crook of your forelegs[/if], you guide its mouth closer to your member as if on autopilot.  "*Let's see just how good you are at milking,*" you blurt; the minotaur moos in defiance but is soon silenced when the head of your [$ cockNoun(cockType(cockThatFits(80)))] presses into its bovine mouth.

You grimace at the awkward feeling of the beast's snout against you, but soon regain confidence in your choice as the monster begins to take your prick into his mouth.  His eyes grow wide as his lips wrap around you, with [if ((monster.lust >= todo("monster.maxOverLust()")))]his own burning lusts[else][if (perk.ArousingAura)]the power of your corruption[else]the salty taste of your pre-cum[/if][/if] leaving him hungry for more.

At this realization he attempts to pull away, to save himself from the ordeal, but in his debilitated state his efforts are as weak as a kitten's. Held firmly by the horns, the bull-man slowly succumbs.  Unable to control himself in his lust, he licks at the cock within his mouth wildly, his thick cow-like tongue roughly wrapping around your length as you move yourself further within his sucking mouth.  From the combined effects of the creature's musk and maw you start to lose yourself as well, [if (!(isTaur()))]finding your hands leaving his horns for the back of his head [/if]as your hips begin to thrust into his face.  In your daze you glance down, to see the minotaur roughly and futilely stroking his shaft, his eyes full of shame and desperation - full of wanting to not only release his pent-up arousal, but to taste your thick cum as well.

You soon oblige the bull; your effort to fuck his face and the rapid bobbing of his head along your member quickly pass what little restraint you care to exercise on the monster's behalf.  Slamming the muzzle into your groin and leaning over his back, you begin layering the minotaur's tongue and tonsils with bursts of your seed.  Reaching down with [if (!(isTaur()))]your hand[else]a forehoof[/if], you quickly put a stop to his unimportant attempts to pleasure himself by knocking his hand from his meaty cock.  The bull moos over your prick in response, leaving you to shudder while he swallows every last drop of your cum.  You are unable to tell if the beast is blushing from arousal or being reminded of his submission, but it does not matter.

Pulling yourself free from the thing's mouth, you let the abused creature fall flat onto its chest and then gather your armor to leave.  Once, you turn back, only to catch sight of the minotaur lost with himself, desperatly trying to fuck the ground beneath him and mooing in overstimulated agony from the experience.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.lay_eggs_in_a_minotaur_spider_like"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:974"
todo: 0
---
The defeated minotaur turns and tries to flee.  You quickly fling a cord of sticky webbing that wraps around his massive horns, hauling him up short.  With a panicked moo, he begins to thrash his head, desperately trying to free himself.  You scurry forward and tackle the man-bull, forcing him onto his back.  Extruding more webbing, you wrap his wrists and bind them to his horns, then force his muscular legs upward, bending him almost double before lashing his legs to his horns as well.

Now helpless and hog-tied, the minotaur gazes up at you with wide eyes.  His throbbing, flared cock indicates that not all of him finds the situation as objectionable as he wants you to believe.  Gathering up his musky pre with your fingertips, you hold them beneath his nose before forcing your fingers into his mouth.  "*Arrogant little cow,*" you growl throatily, "*I have a special gift for you.*"

Gathering the silk binding his limbs with one hand, you position your ovipositor at [if (!(flag.SILLY_MODE_ENABLE_FLAG))]his bovine rosebud.[else]the entrance to his O.K. Corral.[/if]  Grinning, you lift your abdomen high behind you, then snap it forward, forcing more than half of your long ovipositor deep into your beef-bitch.[if ((gender() > 0))]

[if (hasCock())]Forcing [oneCock] between his bound thighs, you frot his flared bull-cock, your mixed pre soaking into the fur of his belly as you thrust against him.[/if][if (hasVagina())]Grasping his bull-cock, you pull it against your pussy, rubbing your juices up and down his impressive length as your lips and clit grind on him, adding to your pleasure.[/if][/if]

[if (hasCock())]As your orgasm washes over you, you spray your cum, [if ((cumQ() < 100))]spattering[else][if ((cumQ() < 500))]drenching[else]nearly drowning[/if][/if] your helpless prey.  [/if][if (hasVagina())]Your femcum sprays across his cock.  [/if]Simultaneously, your ovipositor pulses and throbs, forcing egg after egg between his beefy buns and deep into him.  The [if ((gender() > 0))]combination of the scent of your fluids and the [/if]sensation of eggs forcing their way past his sphincter proves too much for your bovine bitch to resist, and he helplessly sprays his musky cum, stream after stream jetting up his chest and across his face as his eyes roll back in his head.[if ((flag.MINOTAUR_CUM_ADDICTION_STATE >= 1))]  The smell is too much for you as well, and as you come a second time, you point his flare at your mouth, gulping as much of his seed as you can get.[do fx minoCumAddiction(3)][/if][if ((player.cor < 50))]

You carefully unwrap his limbs, then pull his snout around to force him to look at you.[else]

Chuckling at the thought of the fun the other mountain denizens will have with your well-trussed side of beef, you grab his snout and force him to look you in the eyes.[/if]

"*We'll have to do this again.  In fact, every time you cross my path, we will do this again, my little cow-poke.*"[do fx dumpEggs()][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.lay_bee_eggs_in_cowbutt"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1021"
todo: 1
---
Looking down at the defeated minotaur[if ((monster.lust >= todo("monster.maxOverLust()")))], stroking his flared cock desperately[/if] you feel a throbbing sensation in your apiary appendage.  A leering grin spreads across your face as you force the minotaur onto his stomach, trapping his musky manhood beneath him.[if (!(isTaur()))]  Wrapping his tail around one hand, you lift his furred flanks up[else]  Straddling him with all four legs, you slide forward[/if] while aiming your ovipositor.

As your egg-phallus slides home, a confused moan escapes from the defeated man-bull.  For a moment, you are reminded of a lost calf calling for its mother.  [if ((player.cor < 50))]You hesitate, feeling a surge of pity for the once-mighty creature, but your new instincts drive your egg-layer further into his prone body.  [else]Grinning cruelly, you grasp him by the horns and haul back with both hands until the minotaur is forced to look you in the eye.  You lean in close to his snout and buzz mockingly, "*Whoz the bitch now?  Iz it you?  Yezz, it izz!*"  [/if]You begin to thrust back and forth, your strong forward strokes punctuated by grunting moos from your huge but helpless brood-bull.

Your body, long-ready to lay, quickly achieves a climax; [if (hasCock())]you thrust your cock[if ((cockTotal() > 1))]s[/if] through the air harder and faster, drenching his [if ((cumQ() < 250))]backside with your cum[else][if ((cumQ() < 500))]back with your cum, with ropes dripping slowly off his horns and down his face[else]back with your cum, before it covers him and spreads across the floor of his cave.[/if][/if][else][if (hasVagina())]you rub your pussy hard against the minotaur's muscular ass, marking him with the scent of your fem-cum.[/if][/if]

Finally, you feel powerful pulses moving through your bee-like abdomen as your eggs move down your ovipositor into their bovine incubator, each one feeling like a mini-climax of its own.  You're beginning to understand why the bee girls are so keen on laying eggs in you when you pass through the forest.  You could definitely get used to this.[if (flag.SILLY_MODE_ENABLE_FLAG)]

Looking down at the mass of bull-meat filled with eggs, you lean down and whisper into his ear, "*And that's how you make Scotch Eggs, cowboy.*"[/if][do fx dumpEggs()][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.mino_mutual"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1061"
todo: 1
---
[if ((flag.TIMES_MINO_MUTUAL <= 0))]Every muscle in the minotaur’s body bulges as he pumps his swollen horse cock with reckless abandon. Despite the evident vigor with which he strokes the tower of meat he calls his penis, there is no hope for release in his eyes. He just sits there, mindlessly stimulating himself, unable to bring himself to climax but also unable to stop himself from trying.

Even though he was just trying to rape the bejeezus out of you, you can’t help but feel a little bad for the helplessly rutting man-beast’s situation.[else]You shake your head as you look down at the minotaur furiously trying to bring himself to climax despite the obvious rut he’s stuck in so deeply. You know that the combination of his bovine biology and corruption are more at fault for him trying to rape you than anything else... so you decide to help the poor guy and empty his big bloated balls.

You grab the horny bull man by the horns. Using your grip on his horns to forcibly guide his gaze, you make the minotaur to look you in the [eyes] and by doing so help him focus on your words as you speak.

When you tell him you are willing to make him cum, his eyes ignite with a spark of hope. Before he can get too excited, you outline the rules, letting him know that he has to make you cum before you’ll even attempt to make his big, bloated cock spill its thick, creamy goo. When you ask him if that is all right with him, he nods vigorously, suddenly more than willing to do anything you ask in exchange for blessed relief from the debilitating arousal caused by his bovine biology.

So, after receiving a grunt of approval and shaking hands to seal the deal, you unceremoniously shed your [armor]. Once you are fully naked you plant your [feet] and present yourself to him.[/if][do flag TIMES_MINO_MUTUAL += 1]

[EachCock] swings between your [legs], erect and leaking. The rutting bull man looks upon the evidence of your masculinity. He is so enthralled by [eachCock] that a dollop of drool escapes his thick lips and runs down his chin. After wiping the physical evidence of his obvious attraction to [eachCock] off of his fuzzy chin, he unceremoniously shoves his face into your groin.

Hot breath bathes [eachCock] in a warm breeze as he buries his face in your groin. He inhales your scent deeply with his eyes rolled back in pure bliss. Despite the eagerness with which he moves, he manages not to skewer you with those horns of his, but other than that, he just seems to lose himself in your musky maleness.

<<<SCENE>>>
---
id: "minotaur_scene.mino_mutual_pt2"
npc: "minotaur_scene"
image: "minotaur-mutual-part2"
gates: []
effects: []
choices: []
next: "@ext:createCallBackFunction(minoMutualPt2Frot, x)"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1191"
todo: 0
---
Your [chest] rises and falls in splendid exhaustion as your body tingles with the glorious sensation of post-orgasmic euphoria. As you bask in the feeling the sound of desperate fapping brings you back down to earth. Your new fuck buddy is still furiously wanking his big horse cock, his hand becoming a brown blur as his rut intensifies.

It is kind of sad when you think about how he was born not only with a natural bovine biology susceptible to rut but also in a land bleeding with corruption. Who is to say he wouldn’t be a much better person if he hadn’t been born in these specific circumstances? It sucks that, no matter how hard he beats his meat, it is a futile endeavor. When you tug his big bovine fist from his pulsing horse cock he doesn’t resist, relief visible on his face when he realizes you are going to keep your promise.

You look down at his rutting horse cock. The swollen sex organ pulses visibly, leaking to lubricate a hole it isn’t even submerged in. Alongside its flared head and segmented ridges there are thick veins across its surface, visibly pumping against the taut skin of his dangerously swollen cock.

The tower of horse meat practically reaches towards your [face] as you lean forward and press your mouth against the first swollen ridge. A violent spasm suddenly jerks his body which tells you, in no uncertain terms, how much of a relief it is for him to feel your mouth on his quivering stallion dick. He trembles as your lips move, his muscles contracting causing his towering horse cock to jump against your [face]. With every kiss his dick jerks again and you make a game of it, kissing a ridge and allowing the reaction to snatch it from your mouth before choosing another ridge and kissing it again. At first your little game is as almost as fun as strip poker but soon you are ready to take things to the next level.
Without warning, you snatch the unruly horse cock toward your [face] and lock your lips around the widened cum slit with a growl. With his face contorted in surprise your minotaur jerks and grunts before settling down and letting you have your way. You begin suckling the thick, hot, seminal fluid leaking from his flared head. As you drink his sweet precum straight from the tap you hold his still flexing horse cock in place. As his mino-cum pools in your teeth you don’t swallow but instead spit the mixture back onto his meaty prick before sucking more and repeating the process.

The minotaur squirms as his deep voice strains to an almost girly pitch, releasing several squealing sounds that could be either pain or pleasure. He begins to pump his hips into you and you roll your tongue across the flared head, lapping up even more of his thick cream to spit out and soak his cock with.

Once you’ve had your fill of his tasty member you push his rock hard horse cock against his muscle etched belly and begin licking the minotaur’s swollen testes. Your [tongue] plays aimlessly along the wrinkled skin, causing him to sing a song of helpless arousal. You lock your lips around the soft skin and suck, massaging his aching nuts with tender kisses.

You listen as the minotaur’s voice rises in strained groans of tortured euphoric delight. Using his voice as a guide you find the most sensitive parts of his cock and balls. You keep him on edge, not giving him the full attention you know is required for him to ejaculate and teasing him into a full out frenzy.

<<<SCENE>>>
---
id: "minotaur_scene.mino_mutual_pt2_frot"
npc: "minotaur_scene"
image: "minotaur-mutual-part2-frot"
gates: []
effects: []
choices: []
next: "@ext:createCallBackFunction(minoMutualPt3, x)"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1206"
todo: 0
---
In response to your keeping him on edge this big strong rutting bull man begins to whimper. At first, he tries to suppress it, to show some dignity but after a while he gives all of that up. He even begins pleads with you, the deep baritone of his voice begging you to end his rutting misery. It is so cute that he thinks you need to be told of his predicament as if, from your position it is easy to see that his cum filled nuts are still very much in need of sweet release. You tell him the two of you had a deal and he manages a weak smile in acknowledgement, as if he wants to believe you and yet he isn’t sure he can.
When you rise he looks at you with an odd combination of awe and fear. That is when you take your [$ desc('cock', 0)] in hand, straddle him and drop it against his big horse cock with an audible plop.

[if ((cockArea(0) < floor(((monster_analCapacity() * 2) / 3))))]Looking down you see that he is bigger than you but it doesn’t really matter, simply having your [$ desc('cock', 0)] against his is causing his pre to pump even harder. You begin to thrust, slowly rubbing your [cock [$ (0 + 1)]] against his.

The ridges make for an interesting sensation, like little erotic speed bumps. Yet as good as it feels to you, you can tell that the minotaur is loving it even more. He gasps and groans and squirms beneath you like a good little bovine bitch.[else]Looking down you see that your [$ desc('cock', 0)] is bigger than his and you look down at him, [chest] swelling with pride. His pre begins to pump harder as your larger erection lies on top of his. When you begin to pump your hips he releases this deep body shaking groan. You grin and just continue rubbing your [cock [$ (0 + 1)]] against his segmented horse penis.

The ridges feel good against your shaft, each a sexy little bump you press down into. The minotaur beneath you shivers as you focus on humping against his big swollen horse cock. He gasps and groans and squirms beneath you like a good little bovine bitch.[/if]

You keep it going and watch the minotaur’s teeth clench as his body begins to tremble even harder. Then you begin to increase the pace and each stroke becomes slightly faster than the previous.

Reaching down you use your hand to press your dick down, holding it against his to increase the amount of friction and, thusly, the amount of pleasure. You have to admit, if only to yourself, that fucking your [cock [$ (0 + 1)]] against his is starting to get to you. The way his segmented horse dong’s ridges feel against the underbelly of your [cock [$ (0 + 1)]] is nothing short of amazing.

Soon you’re practically pounding your [$ desc('cock', 0)] against his and he’s humping up against you, working like a madman towards his own release.

When you suddenly stop fucking your dick against his he lets out a frustrated growl, one that seconds later he sheepishly apologizes for. With a chuckle you tell him to be patient and reach for his leaking member.

His equine penis is hot to the touch as you grip the flared head tightly so that, should his penile bone flex, it won’t be able to jerk away. His creamy precum is pungent, its scent filling your nostrils as it pools inside the surrounding ridge.

Then, with your free hand, you take your pointer finger and tickle his cum slit. This brings a loud moan from his lips. With exaggerated tenderness you rub his leaking cock. You tease in this way, with one hand gripping his cock like a vice and the other teasing his cum hole, for a while. Then he begins to tremor. He desperately tries to hold out, to deny how much you are affecting him by staying motionless.

He fails. Soon his hips are wild, his spread legs bending as he thrusts and jerks. Thanks to your grip on his cock this does little to stop you from teasing him. Looking up you see a mixture of longing and madness in his eyes, his hands have grabbed twin handfuls of dirt but even so he wears a confused grin as if he isn’t sure he likes being teased or not.

Before he can decide you force a trembling moo from his lips by dipping your finger into his hot sticky cum slit. The mino’s jaw remains agape as his legs shoot straight out on either side of you. When he reaches down to rub his balls you know it’s pure pleasure guiding his actions.

From his reaction you can tell that he is enjoying this so you decide to up the stakes and put another finger into his blistering hot leaking hole. The two fingers stretch the hole and the minotaur’s penile muscle flexes like a happy little muscle man. Looking down you can see the minotaur rubbing his balls but, upon closer inspection, you see he is also pressing his swollen taint. He’s getting so turned on it’s crazy. When you retract your fingers and smear cum across his rock hard nipple he whimpers.

The bull man grinds against your hand with a bitten lip and insatiable hips. In an attempt to get him to calm down a little you stuff three fingers into his cum slit. It doesn’t work in the slightest, if anything he’s now more wild as he tries to grind his big ass cheeks around in the dirt and rubs his taint and balls with not one but two hands.

Then you force a fourth finger into him. That is when his voice breaks as you cork his hole. With his pungent man juice fully stopped he finally goes limp but only for a second. Without warning, “Fuuuuuck.” Bursts from his chest as he reaches up and grabs his horns, every muscle in his body tenses as your fingers wiggle within the slimy hot passage you’ve jammed them into. Had it not been for your fingers the minotaur would be done at this point, you know from the hot mess that just surged against your fingers. Too bad the only place his hot sticky bull cum had to go was back from whence it came.

Then you pluck your finger from the cummy hole, licking the erotic residue off with your [tongue].

You dip your index finger back into his cumslit, going back for seconds, and find you’re able to stretch the hole pretty easily.

When you penetrate his cum tunnel with a second finger he gasps and does this sexy little dance. Your two fingers feel as if they are wrapped in a swelteringly hot tunnel of fleshy smoothness.

His voice gains this pleading edge to it as you push a third finger into his cum tunnel, feeling the flesh widen even further. His powerful thighs tense and you rub the diamond hard muscle with your free hand. He shivers as your fingers move around inside him in an effort to force the fleshy hole open. Soon enough you are able to put a fourth finger into his hot cum slit.

Before you can start to even think about how you’re going to get your thumb into his big horse dong he begins to thrash wildly, fucking himself on your fingers like a bitch in heat. As he does this you tuck your thumb, allowing it to sink into the hot cummy depths of his fiercely pre-cumming pecker. The lust crazed bull man even goes so far as to grab your hand, his cock suddenly taking you clear up to your upper arm, he must really love the feeling of you stretching his hole and, since he loves it so damn much, you can think of something that will give both of you some mind-blowing pleasure.

<<<SCENE>>>
---
id: "minotaur_scene.mino_mutual_pt3"
npc: "minotaur_scene"
image: "minotaur-mutual-part3"
gates: []
effects: []
choices: []
next: "@ext:createCallBackFunction(minoMutualPt3MoneyShots, x)"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1239"
todo: 0
---
First you have to pry his grip off of your elbow and tug your own hand from the sweltering embrace of his fiercely leaking cock. The minotaur cringes, one hand holding his now throbbing segmented dong while the other still massages his huge balls.

With a grin you take your own [cock [$ (0 + 1)]] in hand and line it up with the bull man’s recently stretched penile slit. You look down at him, seeking confirmation which he supplies with a dreamy and somewhat hesitant nod.

You take your [cock [$ (0 + 1)]] in hand and begin to nose the tip against the widened hole to the minotaur’s urethra. A quivering moo worms its way out from between clenched teeth as you slowly increase the pressure. The minotaur’s voice cracks as your [cockHead [$ (0 + 1)]] slides into him, every muscle in his body tensed as he receives you.

[if ((cockArea(0) < floor((monster_analCapacity() / 3))))]He grunts as you suddenly thrust into him. The tight hole wrapped around your [cock [$ (0 + 1)]] is stretched much larger than your hand could have. His body begins to thrust of its own accord again, an action you help it along with by grabbing the flared crown of his horse cock and force even more of your [cock [$ (0 + 1)]] into his blissfully hot cock hole.[else][if ((cockArea(0) < floor(((monster_analCapacity() * 2) / 3))))]The minotaur groans, a sound you’re not sure is pleasure or pain, as you stretch his urethra to accommodate your [$ desc('cock', 0)], a hole much larger than your hand could have made. He takes a second to get used to the sensation and, once he does, begins to thrust up into you. You decide to help him get off and grab the flared crown of his flared horse cock before you begin forcing even more of your [cock [$ (0 + 1)]] into his slimy hot cum tunnel.[else]The minotaur’s face contorts as a weird growl emanates from his barrel chest. His urethra stretches just as you hoped it would, accepting your [cock [$ (0 + 1)]] even as its owner gasps and groans beneath you. He trembles with wide eyes as he rubs his segmented horse cock, you can feel his hands through the hot slimy walls of his big dick. Once you feel he is sufficiently relaxed you begin to move. Displaying an impressive amount of self-control you slide your [cock [$ (0 + 1)]] in and out, going slow at first to let him get used to accommodating your length in this way. Once he begins softly thrusting against you though all bets are off. You grab the flared crown of his segmented horse cock and begin forcing even more of your [cock [$ (0 + 1)]] into the hot embrace of his slimy cum tunnel.[/if][/if]
You fuck his big horse cock hard, shoving as much of your [$ desc('cock', 0)] into him as you can. You can feel his boiling cum surging around your dick as you pound his cock senselessly.

As you wipe the leftover residue of your spit and his cum onto his thigh the minotaur weakly smiles up at you. With a smile you resume your oral assault, determined to drain his nuts of every ounce of his hot baby batter.

As you work to make the minotaur’s voice break, rise and fall over and over again, a glimmer of light catches your eye. Looking over you see a bottle with bubbling pink fluid in it sitting amidst some dried fluids, probably the remnants of a battle between a goblin and some other creature. Oh, the things you could do with that.

Smirking mischievously you snatch the lust draft up from where it lies on the ground. He doesn’t object in the slightest, too far gone from the fantastic attention you’ve lavished across his big burly body. Holding his segmented dick upright you uncork the lust draft and begin pouring the mixture into the flared head of his horse cock. The minotaur fidgets as you do, forcing you to tighten your grip to keep the fluid from spilling before you’re done.

For a few moments you just sit and watch the fluid bubble, wondering how the lust inducing concoction will affect the minotaur when ingested through his cumslit instead of his bovine lips.

As if to answer your unasked question the color of the fluid starts to get lighter and lighter as the minotaur’s precum mixes with the concoction. The fluid rolls and bubbles to a lesser degree but the scent it releases has your mouth watering. It is a combination of heady sex and your favorite meal, your own taste buds being turned perverse. Putting your [face] close to the minotaur’s dong you take a good long whiff.

Then, grinning at the sheer absurdity of it all, you press your lips against his flared cockhead and take a sip. The mixture is like a light but with an alcohol like kick at the end.

[if ((gender() == 1))]Instantly [eachCock] is at full mast. The lust inducing mixture, probably altered by the minotaur’s seminal fluid, warms your chest. You feel the intense urge to fuck, to use [eachCock] on any and everything you cum across. Even now you feel the wetness of your drooling loins salivating, desperately needing a hole to fill.[else][if ((gender() == 3))]Instantly [eachCock] is at full mast as your [vag] begs to be filled. The lust inducing mixture warms your [chest] the way alcohol would, probably due to the minotaur cum mixing with the lust draft. Your mind becomes consumed with the dual urges to fuck and be fucked. [EachCock] strains for a tight hole to fill while your [pussy] wants something big and drooling stuffed into its drooling opening. Even now you feel the wetness of your drooling loins salivating and you can’t help but wonder if there is another minotaur around here somewhere to make a [name] sandwich.[/if][/if]

You drink your cocktail creation, each swallow sending a heady joy to your brain and [eachCock]. Your [face] twists into a silly grin as your loins stir with every sip.

The minotaur gasps for breath while you reach down and grab your [$ desc('cock', 0)]. As you rub your dick you look upon the inviting site of the minotaurs big burly body. His face is twisted in ecstasy, eyes rolled and tongue hanging out. His big barrel chest rises and falls rapidly, nipples every bit as hard as his cock. His big horse cock stands tall, like a tower leaking a steady waterfall of white cream. His big balls are drawn tight against his body like two living boulders covered in fuzz colored dark by his leaking seminal fluid. Then there is his hole, a winking little thing surrounded by two thick sculpted buns that look perfect for a little spanking. It is almost as if this big masculine bull man was made for your pleasure.

When you press your [cockHead [$ (0 + 1)]] against the winking entrance to his anal cavity you feel the bullman clench, obviously not used to being on the receiving of any cock, including a [cock] like yours.

[if ((cockArea(0) < floor((monster_analCapacity() / 3))))]The bullman winces when you shove your hips forward, sinking into the blissfully tight sweltering tunnel of his tail hole. He grunts as you fully hilt him, your [cock [$ (0 + 1)]] sinking into his tight backdoor with a snarl. His eyes widen as he looks up at you, obviously trying to decide if he likes the feeling of being fucked.

You don’t give him the opportunity to make up his mind. instead you begin to pump your hips and send your [cockHead [$ (0 + 1)]] hurtling into his prostate. He sends a hearty moo into the air, his body opening up to you instantly and allowing you to start really pounding the minotaur’s eager hole inward.[else][if ((cockArea(0) < floor(((monster_analCapacity() * 2) / 3))))]The bullman releases a pained grunt as you shove your hips forward, forcing your [$ desc('cock', 0)] into the incredibly tight tunnel of his tail hole. Then you begin the process of hilting the minotaur who, apparently, hasn’t been fucked before.  Thanks to his rut you don’t have to be gentle. You shove against his rectal defenses, knocking them down one by one with brute force as the minotaur squirms and convulses as he is hit with the confusing sensation of painful pleasure. It takes some work but soon you’ve managed to submerge the full length of your [cock [$ (0 + 1)]] into his barely cooperating tail hole.

Now that you’ve managed to mold his innards to the shape of your [cock [$ (0 + 1)]] you begin piston pumping the shivering hole until its owner is clawing at the cold earth between the two of you. Your hips slam into his upturned ass with a steady rhythm of harsh claps. His trembling moos rend the air as his body is forced to open up to your rectal assault, allowing you to really pound the minotaur’s now eager hole inward.[else]The bullman’s entire body tenses up as you shove your [cockHead [$ (0 + 1)]] into the unbearably tight tunnel of his virgin tail hole. You barely manage to get your dick head into the minotaur’s unwelcoming rectal entrance but that doesn’t matter because once you’re in, you begin forcing the rest of your enormous cock into his poor little hole. Thanks to his rut, though, he doesn’t seem to be suffering despite the hard time you’re having getting his hole to fit all of your [cock [$ (0 + 1)]] inside. After a while of battering your [cock [$ (0 + 1)]] against his anal walls and forcing them to stretch to accommodate the mass of meat that is your [cock [$ (0 + 1)]] you manage to fully bury your fuck stick in his fuck me hole.

You stay here a minute, watching the minotaur’s eyes squeeze shut even as his cock trembles with arousal. Then you unceremoniously begin fucking the hell out of the minotaur’s perfectly tight hole. Your hips slamming into the muscled globes of his ass sends a timed clap into the air, one closer to that of a thunder clap than applause. The minotaur squeals and moos and yelps and begs for more as you distort his body and stab his guts with every full length thrust. Despite the sometimes agonized noises coming from his lips it is obvious that he is enjoying the way you’re pounding his hole raw.[/if][/if]

Your hips create a carnal drum beat against the minotaur’s spread ass. His voice provides a deep bass horn as he harmonizes with the growl rumbling in your chest. The erotic music rises into the air and like two masters would, the two of you synchronize and play a tune never heard before in all of Mareth.

The mounting force of your ruthless thrusts causes his cock to whirl. The spinning sex organ sends pearly showers of pre in every direction and occasionally slaps against your [chest]. The way it flops around is almost hypnotic, as if the thick horse meat is begging for some attention.

You decide to go all out and, since you’re a bit thirsty as well, you grab his huge dong and stuff the flared head into you mouth while you continue to fuck him with all the ferocity of a wild animal.

The minotaur practically screams as the dual sensations cause his dick to really bring on the seminal fluid. It floods your mouth as his scent fills your nostrils. You’re hungry for his cum, for his ass, for his nipples and his lips. You want to fuck and fuck and fuck until his balls are sore from exhaustion. You want to breed this big masculine bitch until he looks pregnant from the titanic amount of seed you’ve fucked into his shivering bowels. You want him to give you a bittersweet meal of raw man juice from the source. You want to tug his balls and slap his ass and twist his nipples in every way you know he likes. You want to cum so many times that he’ll be able to taste your seed on his tongue.

Your desires well up inside you and you find yourself tugging the bull man’s nipple, a diamond hard bundle of flesh that stretches toward you as if beckoning. You tug and twist hard enough to make your point but not so hard as to hurt. His voice strains as you fuck suck and tug. Then your free hand rises and comes down on his burly ass with a resounding clap. This makes his already blissfully tight hole squeeze you. You accept the physical invitation and fuck him hard while occasionally smacking his ass and twisting his nipple.

You’re giving the minotaur everything you’ve got and you can tell that both of you are nearing the end of your coital interaction. So you suck and fuck with creamy white baby batter leaking from the corners of your mouth. The squelching sounds of your sucking are nearly drowned out by the fleshy clap, clap, clap of your trunk slamming into the bull man’s burly ass. As you continue to split his ass wide open while deep throating his segmented cock, the minotaur calls out in a sound easily confused with agony. You feel his rectal sleeve tighten around your [cock [$ (0 + 1)]] and you force your [cock [$ (0 + 1)]] through his convulsing hole, knowing exactly what is to come.

<<<SCENE>>>
---
id: "minotaur_scene.mino_mutual_pt3_money_shots"
npc: "minotaur_scene"
image: "minotaur-mutual-part3moneyshots"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1288"
todo: 0
---
Your bovine partner releases an unbelievably loud moo-like sound that vibrates his entire body. Moments later his hot thick cream boils over and your taste buds are alive with the flavor of hot cock juice as he violently erupts into your mouth.

The way his happy hole shivers while you fuck it to pieces is too much.

[if (hasBalls())]You feel your [balls] draw up and churn and all at once the world goes dark due to your eyes rolling up into the back of your head. With a throaty moan muffled by your mouthful of spurting horse cock you begin to roughly breed the bull man’s clenching rectal sleeve with a white hot river of dick cream.

[/if][if ((cumQ() <= 25))]You shiver as your semen spurts into the groaning bull man.

Looking up you see his teeth are bared and every muscle on his sweat covered body stands in sharp relief, tensed as you ejaculate into his rectal sleeve. With his cum streaming down your chin you fuck him through your orgasm. Even as you groan you keep your lips locked around his member, swallowing none of the beast man’s seed but instead letting it fill your mouth and dribble out as you fill his ass.

The minotaur’s voice rises as you drill his ass, enjoying the way your own jism feels inside of him. You fuck him until your [$ desc('cock', 0)] can take no more of the intense sensation of post orgasmic fucking. So you pull your [cock [$ (0 + 1)]] from his happy hole, leaving it gaping and glistening from your recent deposit.[else][if (((cumQ() > 25) && (cumQ() <= 250)))]You shiver as your [cock [$ (0 + 1)]] pumps him full of your pearly seed. 

Looking up you see his bared teeth. Every muscle on his sweat covered body stands in sharp relief, tensed as you ejaculate into his rectal sleeve. With the minotaur’s own impressive load streaming down your chin you fuck him through your climax. Even as your own orgasm reaches its apex you keep your lips locked around the flared head of his horse cock, swallowing none of his jizz but instead letting it fill your mouth and spill out the way your seed fills his ass and spills out. His jizz slickened anal walls squelch erotically as you pound him raw.

The minotaur’s voices rises, trying to match the fleshy applause caused by the way you slam your trunk into his big burly ass. You pound his wondrous ass until your [cock [$ (0 + 1)]] can take no more of the intense sensations caused by your rapid post orgasmic fucking. You rise with your mouth full of mino cum and pull your [cock [$ (0 + 1)]] from his happy hole. His battered tail hole gapes as a thin stream of creamy cum leaks from the glistening entrance[else][if (((cumQ() > 250) && (cumQ() < 500)))]You fuck your gushing [cock [$ (0 + 1)]] deep into the minotaur’s clenching hole with powerful thrusts that clap against his muscular ass. He begins to whimper in helpless arousal as you roughly force your potent seed deeper and deeper into the bliss-inducing fleshy sleeve that is his anal passage.

Looking up at him you see teeth bared in ecstasy. Every muscle on his body bulges outward, tensed as he ejaculates into your mouth. Your impressive load is still flowing into him, causing his chiseled abs to lose a little definition as his body thickens from the excess liquid. Even as your own orgasm stretches on you keep your lips locked around the flared head of his big horse cock, swallowing none of his jizz but instead allowing his cum to fill your mouth and spill down your chin, the same way your seed is filling his ass and flowing down his crack. Your still spewing [cock [$ (0 + 1)]] thrusts in and out of his cum caked anal walls, creating an erotic suckering noise as you breed him for all you are worth.

The minotaur’s voice rises, breaking with every thrust as you decimate his rear entrance. Your bodies come together in a combination of ringing fleshy applause and wet squelching as you hose down his insides while slamming your trunk into his hard muscled ass. You fuck him through the entirety of your orgasm and keep at it until your [cock [$ (0 + 1)]] can take no more of the intense sensations caused by your rough post orgasmic thrusts. So you rise with mino cum dripping from the corners of your mouth and pull your [cock [$ (0 + 1)]] from the minotaur’s happy hole. Your baby batter drips from his now uncorked and gaping hole. It slides down the muscular cleft of his burly backside to create an impressive puddle as he squeezes his rectal muscles and pushes your cum outward.[else][if ((cumQ() >= 500))]You slam your surging [cock [$ (0 + 1)]] into the minotaur’s bliss inducing fuck hole, listening to the clap, clap, clap of your powerful thrusts rocketing into his muscled ass. He howls as you go ballistic and start fucking your hot baby batter deeper into his rectal passage.

Looking up at him, you can see his teeth bared in ecstasy. Every muscle on his body bulge outward, tensed as he ejaculates into your mouth. His stomach begins to swell, the sheer amount of fluid you’re pumping into him causing his abs to disappear beneath a stomach that would look more at home on a woman pregnant with twins. Even so your orgasm rages on as you keep your lips locked around the flared head of his thick horse cock, swallowing none of his thick cream but instead letting it fill your mouth and flow down your chin. As you completely dominate the sexy bull man you can feel your seed spilling from his happy hole and flowing down his crack as you breed him for all you’re worth.

The minotaur’s voice rises, breaking with every thrust as you decimate his muscled ass. Your bodies create a ringing fleshy applause and still his stomach swells. You keep it up, enjoying the boiling river of cum as it cakes his rectal walls and splashes around your [feet]. Soon you’re standing in an almost comically huge puddle of man milk, one that looks more like a small lake than anything else.

Feeling a little exhausted you rise, mino cum shining on your [face] as you keep your mouth closed and the erotic contents trapped inside. When you tug your [cock [$ (0 + 1)]] from the minotaur’s battered hole your cum flows like a waterfall. As it cascades down his crack the minotaur moans, his stomach contracting as he pushes your spunk outward until his chiselled stomach has gained some semblance of its former self.

Spent and dripping from the anal cavity the minotaur’s limbs fall as he fully relaxes. His breaths are ragged huffs of splendid exhaustion, his eyes droopy as one hand rubs the hole you just finished fucking to pieces.[/if][/if][/if][/if]

But you’re not done yet. With one of your [feet] you kick his legs back open and he lifts them obediently if not a little wearily. You simply press your hips into his soft horse cock and shove your mouth against his.

When you open your mouth you feel a deep moan rumble in his chest as he accepts his own sweet ejaculant back into his body. As you kiss you press your body against his, groping and grinding as his tongue and yours do the same. Then you feel him pushing his sweet dick cream back into your mouth. The kiss is intense as you swap spit and cum with a little bit drooling down your faces as the mino sucks the last dregs of his cum back into his mouth for the last time. After a few moments of this you rise and see a string of pearly goo connecting your lips to his. He looks up at you, intelligent brown eyes docile and submissive. You grin and wipe the cream from your lips with the back of your arm, smearing minotaur spunk across it. You rise to your knees above him, looking down in a way that isn’t threatening but doesn’t fail to assert your position as the dominant partner.

“Let me see it.” You command and the minotaur obeys, opening his mouth so you can gaze upon the creamy cock cream pooling around his wide tongue and bathing his white teeth in their sticky gooey goodness. Then with a grin you say, “Swallow.” and that is all it takes for him to clamp his mouth shut. His prominent adam’s apple dances up and down as he swallows his own tasty man milk.

With that you lean forward and tell him to clean your face. His wet tongue completely cleans your [face] and neck. Once he’s done you give the submissive bull man one last quick peck on the lips before rising and looking around for your discarded [armor].

By the time you’re dressed the minotaur is sleeping softly and you leave him with a belly full of seed and a smile on his softly dozing face.[do fx sexReward("cum", "Lips")][do fx sexReward("saliva", "Dick")][do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.get_mino_hawt_dawged"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1329"
todo: 4
---
[if ((player.lust >= maxOverLust()))]You collapse to your knees, hands racing to your crotch and your [if (hasCock())][cock biggest], which you frantically try to stroke and rub through your [armor], its throbbing arousal clearly evident.[/if][if ((gender() == 3))]  Your other hand races to your [/if][if (hasVagina())][vagina], which is dripping and drooling your arousal down the insides of your [armor].  You manage to apply some pressure to your [clit] through your [armor], which sends a shock of pleasure through you.[/if][else][if ((todo("monster.weaponName") == "axe"))]The last great blow from the Minotaur's giant, man-slaughtering axe is just a little off, thankfully - the flat of the axe, rather than the blade, hits you upside the flat of your head, sending you tumbling into the dirt.[else]The last great blow from the Minotaur's giant, beefy fist hits you upside your head, the blow strong enough to send you tumbling into the dirt.[/if][/if]

The clopping sounds of the Minotaur's footsteps barely register in your mind as you sit there, too broken to properly care, and its massive bull-cock grows harder and harder as it eyes you up, snorting.  The brown-furred beastman hauls you up by the neck, his grip forcing your hands to grab onto his arm lest he choke you, and he quickly strips you of your [armor], baring more and more of your naked flesh and vulnerable holes.

The Minotaur's enormous cockhead spews a thick load of pre onto your crotch as he finally strips you bare, and the warm, slick wetness of his juices on your genitals sends a shiver through your spine.  The minotaur turns you over like a common trollop, eager to take his prize, and adjusts his grip so that one of his burly hands is wrapped around your waist instead of your neck.[if (hasVagina())]

He lines up his cock with your drooling cunt, your body betraying you as it gets turned on by the rough treatment, and his hips slowly but surely arch forward as his cockhead presses up against your drippy little snatch, making you bite your lip.  The feeling of his fat head rubbing up against your [vagina] is almost too much to bear, and it sends your toes curling underneath of you in pure pleasure.

Fortunately or unfortunately, just as it seems he's about to crown his way into the depths of your [vagina] - he is rebuffed by your tightness, unable to advance any further.  The Minotaur lines up and tries again, making you bite your lip as he forcefully pushes against your slit... but it's no good.  He grunts in frustration, stamping a hoofed foot into the dirt - and then he pauses, getting a look at your [butt] for the first time.[/if]

You can hear the slurping of the Minotaur's tongue crossing his lips as he eyes up your [butt], and his free hand quickly reaches out to maul one of your fat, squishy cheeks.  His fingers sink in to the tender, jiggly buttcheek, drawing the surface of it inward as his hand makes a print, and you can physically feel his fingers digging around and playing with the sensitive, slutty flank.

You bite back a moan as, [if (corruption < 50) much to your horror, ][if (corruption >= 50) much to your carnal delight, ]his perverse groping actually starts to turn you on, and you find yourself pressing your hips against his squeezes and firm, exploring grip.  The Minotaur himself is quite enamored with your butt, it seems - or at least with fat butts in general - and so he lets go of your waist... only to haul you further up by the hips instead, bringing your [butt] to his face.

The minotaur's muzzle eagerly digs into the crack between your bulbous ass-cheeks as you yelp, surprised, and you feel his tongue flicking out a moment later, searching around inside your tightly-sandwiched asscrack for your [asshole].  It slathers a good portion of your ass with saliva before it darts further inward, licking along your taint - and then skips right over your [asshole].

You let out a frustrated moan, fairly into the licking by this point, and try to wiggle your hips encouragingly as his tongue continues to search and slather your tight rear with spit.  His tongue withdraws back into his mouth, making you jump from the sudden motion, but then a second later it's back out again, poking and prodding and licking up every bit it can - until finally, he finds your asshole.

The minotaur's broad tongue licks and laps at your [butthole] as you writhe and moan, each lick twice as pleasant as the last, and you feel [if (hasCock())][eachCock] twitching beneath you, painting the floor with dribbles of your pre.[/if][if ((gender() == 3))]  You also feel [/if][if (hasVagina())]your [vagina] clenching and unclenching as your entire hips try to push against the Minotaur's searching tongue, dripping with his spit - along with your own juices.[/if]

Your body starts to shiver as he keeps up the anal attention, your asshole quite slick with his saliva as he lets out a approving, rumbling moo - and then he stops, withdrawing his muzzle from your [butt] and its oversized cheeks - which slap wetly back together, your crack still wet with his spit.  A moment later you're hauled back down again, the minotaur's hand wrapping once more around your waist, and it isn't long before his flared head starts to push against the crack between your cheeks, the thick cock demanding entry.

His spittling and licking has lubed your fat butt up, treating you to the sound of a wet 'slorp' as his cock dives into your [butt], and you can feel his cock pressing deeper and deeper into you.  Any second now he'll hit your [asshole], and you'll be wrapping your insides around that monster cock of his, moaning like a whore for him.  You feel a gush of his pre splatter all over the flesh at the 'bottom' of your ass-crack, dripping onto your asshole, and you bite your lip in preparation.

...Only to feel his cock bump you just below your tailbone.  You let out a frustrated moan and wiggle impatiently as the minotaur tries to line up again, and as a result his cock hits the taint between your asshole and your crotch instead.  With a frustrated moo, the minotaur brings his free hand down on one of your jiggling cheeks - and a ringing ***SLAP*** echoes out as the strike sends an arc of pain through your [butt].  You settle down, obliging the powerful creature, and it tries to line up with your asshole again.

This time, you feel his cock angle upward as he tries to push in... until the head pops out the top of your butt, neatly hotdogged between your cheeks.  You sigh, thinking you're going to be here for a while, and then he pulls back, only to hump your cheeks again in the exact same way.  You're confused, for a moment, as he uses his free hand to squish your cheeks together around his dick, but you let it slide as the strangely-pleasant feeling of him fucking your asscrack runs through you.

Again and again his strong, masculine hips surge forward as he fucks your girly rump, your [butt] bouncing and jiggling every time his hips collide with it, and his pre-drooling flare erupts out the top of your crack to taste the air.  With each withdraw, his head sheaths inside of your crack again, trailing his tingle-inducing pre all the way, and the Minotaur's thrusts slowly speed up as he starts to moo.

The bouncing of your captor's thrusts becomes increasingly violent as he uses your ass like just another hole for him to get off with, and you find yourself writhing in his grip for an entirely different reason, now; need.  While his fucking is turning you on like little else, the pleasurable strokes of his bull-cock in your [ass] aren't enough to get you off.  He, however, doesn't seem to care; his moos and grunts have turned into a panting rut as he fucks your ass-crack at full blast, the bouncing of your cheeks a constant, unending motion now.

You let out a low whine as you try, helplessly, to grab for your crotch, but between the constant fucking and the minotaur's big arm blocking the way, you can't grab on long enough to masturbate.  Thankfully, it doesn't take the minotaur long to cum after that; there's a few more shuddering, insistent thrusts...

...and then his head pushes out the top of your ass again, fountaining with his spunk. Gout after gout of it rains down on you, painting your butt, [if ((player.tailType > todo("Tail.NONE")))]your tail, [/if]your back, and even your hair with gushes of his sticky, musk-smothered seed. Your entire backside flushes with the heat of his orgasm as it starts to die down, a few last drools of the hot stuff spilling out of his cock, and he withdraws from your butt, leaving you one last gift of a single spurt lodged between your fat cheeks and slowly dripping out. The Minotaur's cum seems to make your head swim, and everything starts to go foggy...[do stat lust += (15 + roll("minotaur_scene.get_mino_hawt_dawged#2:0", (player.lib / 2)))][do fx sexReward("cum", "Anal")][if (todo("inDungeon"))]

Unsatisfied with fucking you silly the beast forcefeed you a full vial of his cum. You feel something in you flip as you acquire an addiction for the nefarious compound! **You are now addicted to minotaur cum!**[do fx minoCumAddiction(100)][else][do fx minoCumAddiction(5)][/if][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.rape_ending_el"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1380"
todo: 1
---
Unsatisfied with fucking you silly the beast forcefeed you a full vial of his cum. You feel something in you flip as you acquire an addiction for the nefarious compound! **You are now addicted to minotaur cum!**[do fx minoCumAddiction(100)]

<<<SCENE>>>
---
id: "minotaur_scene.slime_sate_yourself"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:1386"
todo: 1
---
Your gel-like body shivers with anticipation. Cum… so much cum… and it’s all for you!

[Themonster] realises that he went from predator to prey as you begin drooling with a mad glare at his stiff horse maleness. You slosh over to his body, stretching your mouth wide as you take the entirety of his length in, pushing it deeper and deeper, until you bottom up on his balls. Your liquid body is deformed and full of his cock now as you make a gooey smile around his length, your throat begins to massage his equine dick. Small ripples in your body help to slowly bring the bull to climax and you moan in delight, tasting the salty precum from deep inside of your form. 

You move your head slightly to the side, letting your mouth move down along with his dick to your lower level, opening a new one in a wet “Ooo” as your reshape your old mouth into a gooey pussy and take in his balls as well so you can play with them and feel the churning and sloshing of your coming meal. [Themonster], getting his second wind, starts mindlessly bucking inside of you in order to assist, making you scream in ecstasy at the ripples in your gel like body, your insides echoing and amplifying this movement on the minotaur’s cock in order to force him to produce more fluids. You’re completely losing yourself, going crazy in anticipation as your insides mold into shape to milk the minotaur more efficiently, rows upon rows of small goo feelers massaging his cock.

“*You're going to cum right?! You're going to cum and fill me full of fantastic semen?! I know you want to, so give it! GIVE IT TO ME!!!!*”

[Themonster] makes a pathetic, begging, moan as you force some of yourself into his urethra in an attempt to taste him sooner. His massive cock twitching in your body is the ideal size and you can’t help but drool and moan as your gooey mass feels and tastes him in all the possible ways. Soon, he can't hold it anymore and your belly is filled with floating strands of white, your slimy face lost in pleasure. You let the cum mix with your substance, assimilating the protein to your body mass as you forcefully resume milking him for more, making him whine for mercy after each consecutive orgasm. You keep violating the minotaur, until his balls have shrunk to the size of small nuts, unable to produce any more of the delicious cum you crave.

You are drooling, still ecstatic from your recent meal, as you leave the passed out [monster name] on the ground, heading back to camp.
[do fx sexReward("cum", "Lips")][if (todo("CoC.instance.monster is Minotaur"))][do fx minoCumAddiction(25)][do fx slimeFeed(5)][else][do fx slimeFeed(2)][/if][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus__True"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "minotaur_scene.minotaur_encounter_as_cerberus__True__fight_mino"}, {"label": "Ignore", "goto": "minotaur_scene.minotaur_encounter_as_cerberus__True__ignore_mino"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:534"
todo: 0
---
As you explore the mountain looking for a new plaything to toy with you run into a cave from which a minotaur carrying a huge axe steps out. The moment he sees your twin hardening infernal cocks the bull slowly backs out. As much as he's used to being on top, your three rows of sharp teeths, towering stature, ripped body and sheer aura of dominance causes him to slowly walk away into the cave looking for an escape route so as not to end up impaled on the tip of your dripping shafts.[pg]You could follow him in and force a fight or you could let the coward go. What will you do with him?[pg]

<<<SCENE>>>
---
id: "minotaur_scene.tentacle_dick__mouth_f"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:210"
todo: 0
---
[if ((cumQ() < 25))]Eventually, the moment is right... you position yourself accordingly to do what you have in mind.  Your needs are both at their peak, and release will be soon!  Once you're properly set up behind him, you shove his head forward, making him take both your, and his own, dick into his mouth. His tongue trying to shove you out, slipping in between his and your own dick pushes you over the edge, and you release his balls, causing both of your dicks to fill his mouth with cum.[/if][if (((cumQ() >= 25) && (cumQ() < 250)))]Eventually, the moment is right... you position yourself accordingly to do what you have in mind. Your needs are both at their peak, and release will be soon! Once you're properly set up behind him, you shove his head forward, making him take both your and his own dick into his mouth. His tongue tries to shove you out, slipping in between his and your own dick.  It pushes you over the edge, and you release his balls, causing both of your dicks to flood his mouth with cum, which dribbles out around his lips, and splatters onto his chest.[/if][if (((cumQ() >= 250) && (cumQ() < 500)))]Eventually, the moment is right... you position yourself accordingly to do what you have in mind. Your needs are both at their peak, and release will be soon! Once you're properly set up behind him, you shove his head forward, making him take both your and his own dick into his mouth. His tongue tries to shove you out, slipping in between his and your own dick.  It pushes you over the edge, and you release his balls, causing both of your dicks to overflow his mouth with cum, spraying out his nose, forcing him to swallow from sheer volume.[/if][if ((cumQ() >= 500))]Eventually, the moment is right... you position yourself accordingly to do what you have in mind. Your needs are both at their peak, and release will be soon! Once you're properly set up behind him, you shove his head forward, making him take both your, and his own dick into his mouth. His tongue tries to shove you out, slipping in between his and your own dick.  It pushes you over the edge, and you release his balls, allowing him to cum. However, your own cum dwarfs his pathetic volume... forcing him to swallow load after load of your hot sticky jizz. Even so, the volume exceeds his ability to down it, and cum sprays out of his mouth, an arc shooting out of his nose every now and again further commenting on the capacity of your massive ejaculation.[/if][do fx sexReward("cum", "Lips")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.tentacle_dick__ass_f"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:200"
todo: 0
---
You're feeling a little kinky, so you step in front of him, offering him a little bit more, pushing yourself down onto his meaty dick.  You slowly push down, enjoying every inch as it travels down your [asshole], the pre leaking from it acting as a lubricant as his tentacle-wrapped cock works its way inside you.  Eventually, the moment is right.  You smile as you feel a boiling heat building in your groin, surging through your [cocks] in a tide of white-hot pleasure.  You groan and shiver, lost in the pleasure until you begin to calm down.  [if ((cumQ() < 50))]Your cock in his ass made a mess of things, and when you pull out, it makes a wet sucking sound, trying to keep you inside.  [/if][if (((cumQ() >= 50) && (cumQ() < 400)))]Your cock in his ass spills forth, creating a puddle, which will mat his fur later.  [/if][if ((cumQ() >= 400))]Your cock is blasted free from his ass by the force of your ejaculation, splattering rivers of spoo over the ground.  A river of the stickiness pours from his violated asshole, sticking in the fur of his thighs.  [/if][do fx sexReward("cum", "Anal")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.tentacle_dick__vag_f"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:191"
todo: 1
---
You're a woman, and it's about time you got some pussy action too!  You slide your [vag] onto [$ desc('cock', todo("x"))]-wrapped minotaur-prick, further driving the beast mad with lust.  He plaintatively groans, struggling to get his dick free or to cum, you aren't quite sure.  Eventually, the moment is right.  You smile as you feel a boiling heat building in your groin, surging through your [cocks] in a tide of white-hot pleasure.  You groan and shiver, lost in the pleasure until you begin to calm down.  [if ((cumQ() < 50))]Your cock made quite a mess of things, and when you pull him out, your [vag] makes a wet sucking sound.  [/if][if (((cumQ() >= 50) && (cumQ() < 400)))]Your cock made quite a mess of things inside your [vag].  As you pull free, cum drips freely down your thighs.  The heavenly scent of minotaur spunk fills your nose, and begin scooping the mixed jizz up to sample.  [/if][if ((cumQ() >= 400))]Your cock made quite a mess of things inside your [vag].  As you pull free, a river of cum pours from betwixt your thighs.  The heavenly scent of minotaur spunk fills your nose, and you begin scooping the mixed jizz up to sample.  [/if][do fx sexReward("cum", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus__fight_mino"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:551"
todo: 1
---
You make a fearsome howl as you charge after him forcing the bull to fight and defend himself as best he can.[if (todo("isMonoLord"))][do combat MinotaurLord][else][do combat Minotaur][/if]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus__ignore_mino"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:546"
todo: 0
---
This pathetic excuse for a male isn't worth your time.[pg]You decide to skip on him and look for a more defiant toy to break heading back toward your camp.

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus__True__fight_mino"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:551"
todo: 1
---
You make a fearsome howl as you charge after him forcing the bull to fight and defend himself as best he can.[if (todo("isMonoLord"))][do combat MinotaurLord][else][do combat Minotaur][/if]

<<<SCENE>>>
---
id: "minotaur_scene.minotaur_encounter_as_cerberus__True__ignore_mino"
npc: "minotaur_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/MinotaurScene.as:546"
todo: 0
---
This pathetic excuse for a male isn't worth your time.[pg]You decide to skip on him and look for a more defiant toy to break heading back toward your camp.

<<<SCENE>>>
---
id: "salon.hair_dresser"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "salon.salon_greeting"}, {"label": "No", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:36"
todo: 0
---
While exploring the mountain, you find a cleverly concealed doorway.  From inside you can hear the sound of blades being sharpened.  Do you enter the doorway?

<<<SCENE>>>
---
id: "salon.favorite_salon_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}, {"label": "Payments", "goto": "salon.salon_favorites_payment_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:55"
todo: 2
---
[do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.salon_favorites_payment_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "(((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock()))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "(hasCock())"}, {"label": "Canine", "goto": "salon.gloryhole_doggie"}, {"label": "Imp", "goto": "salon.gloryhole_imp"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Back", "goto": "salon.favorite_salon_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:60"
todo: 0
---


<<<SCENE>>>
---
id: "salon.salon_payment_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "(((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock()))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "(hasCock())"}, {"label": "Canine", "goto": "salon.gloryhole_doggie"}, {"label": "Imp", "goto": "salon.gloryhole_imp"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:72"
todo: 0
---


<<<SCENE>>>
---
id: "salon.buy_mino_cum"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "(((player.gems < 60)) && !((flag.SALON_PAID == 0)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "(((player.gems < 60)) && !((flag.SALON_PAID == 0)))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "(((player.gems < 60)) && !((flag.SALON_PAID == 0)))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "(((player.gems < 60)) && !((flag.SALON_PAID == 0)))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "((((player.gems < 60)) && !((flag.SALON_PAID == 0))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "(((player.gems < 60)) && !((flag.SALON_PAID == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:84"
todo: 2
---
[if ((player.gems < 60))]You can't afford any minotaur cum right now![if ((flag.SALON_PAID == 0))][do goto salon.salon_greeting][else][do flag SALON_PAID = 1][/if][else][do stat gems -= 60]You happily give Lynnette 60 gems and pick up the bottle full of glistening, heavenly cum.  [do fx takeItem("MINOCUM")][do goto @camp][/if]

<<<SCENE>>>
---
id: "salon.salon_purchase_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:103"
todo: 2
---
[do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.hair_dresser_greeting"
npc: "salon"
image: "location-salon"
gates: []
effects: []
choices: [{"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "(((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock()))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "(hasCock())"}, {"label": "Canine", "goto": "salon.gloryhole_doggie"}, {"label": "Imp", "goto": "salon.gloryhole_imp"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:136"
todo: 0
---
You step inside the cave, and are greeted by a sight you did not expect.  The cave's floor is covered with smooth wood panelling, and the walls are nearly entirely covered with hanging mirrors.  The few stalactites have hooks drilled into them, from which hang hundreds of scissors, shears, razors, combs, and other hairstyling impliments.  It reminds you of the hair-cutter's shop in your hometown.

There are a few chairs along the wall and goblins with latex dresses and gloves looking bored.  At the sight of you they perk up and clamor around you excitedly, until one with a gravity-defying chest pushes them apart and greets you.   "*I apologize for my daughters,*" she says as she presses herself against you.  "*They're a bunch of brainless hussies for the most part.  My name is Lynnette, and welcome to my salon!  You want your hair cut or lengthened?  We've got you covered, and we don't ask for much - just a shot of cum.[if ((cockTotal() == 0))]  You look like you haven't got any of your own, but we've got glory holes in the back if you need to get some.  Just don't swallow too much, ok?*"

She shows you to the back of the cave, which is boarded-up.  There are about 20 holes in boards, and most are empty.  While you watch, a few new dicks slide in, and just as quickly the goblin's daughters commence sucking and fucking them.  There are only a few you could take a crack at - do you blow one (and if so which one)?[else]  I'll even do you the favor of letting you blow it in my mouth, I've already got a bun in the oven.  So what do you say?  Want a spooge and a haircut?  Or would you rather go get your payment from one of the gloryholes in the back, you [if (gender() != 2)]kinky boy[else]naughty girl[/if]?</i>"

In the very back of the salon you can see a boarded-up wall with holes cut in it, some of which are currently plugged by various monstrous penises.  Do you let the goblin blow you, or do you go suck your payment from one of them?[/if]

**(Salon unlocked in 'places' menu from camp)**

<<<SCENE>>>
---
id: "salon.hair_dresser_repeat_greeting"
npc: "salon"
image: "location-salon"
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Payments", "goto": "salon.salon_favorites_payment_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Cut Short", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Payments", "goto": "salon.salon_favorites_payment_menu", "if": "(((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))))"}, {"label": "Cut Short", "goto": "salon.cut", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Payments", "goto": "salon.salon_favorites_payment_menu", "if": "((((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && !(((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))) && !(((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))) && ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1)))"}, {"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock())))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && (hasCock()))"}, {"label": "Canine", "goto": "salon.gloryhole_doggie", "if": "(!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0)))))"}, {"label": "Imp", "goto": "salon.gloryhole_imp", "if": "(!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0)))))"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur", "if": "(!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0)))))"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus", "if": "(!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0)))))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Leave", "goto": "@camp", "if": "(!(((roll(\"salon.hair_dresser_repeat_greeting#0:0\", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:153"
todo: 6
---
[if (((roll("salon.hair_dresser_repeat_greeting#0:0", 5) == 0) && (perk.MinotaurCumAddict || (flag.MINOTAUR_CUM_ADDICTION_STATE > 0))))][do goto salon.minotaur_cum_bukkake_in_salon][else][if (((flag.LYNNETTE_PREGNANCY_CYCLE == 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))]As soon as you enter the Salon, Lynnette is beaming [if ((player.tallness >= 48))]up [/if]at you. "*Hey there, honey. Come for some more service or to check up on the kids?*" She pats her now-flat midsection. "*I popped them out last night. We had [$ flag.LYNNETTE_CARRYING_COUNT] kids... all girls, of course.*" She tucks a lock of beautifully styled hair behind an elfin ear. "*Now you be sure and let me know when you want to contribute to my baby-bank again.*"[if ((flag.LYNNETTE_BABY_COUNT > 0))]

A few new, green faces can be seen looking your way and blushing as they work the gloryholes, probably from a previous litter. They grow up so fast.[/if][do flag LYNNETTE_BABY_COUNT += flag.LYNNETTE_CARRYING_COUNT][do flag LYNNETTE_CARRYING_COUNT = 0][if ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))][do flag SALON_PAID = 1][else][if ((cockTotal() == 0))]

She taps her chin in thought. "*A real shame you aren't packing any more.  No worries, the glory holes in the back are pretty popular with the demons and monsters, just go back there and catch some spooge, and we'll see about helping with your hair, ok?*"

(There are a number of dicks in the glory hole, which do you want to deal with (if you're willing at all)?[else]

She taps her chin in thought. "*Will you be getting our normal services?  Just one BJ per hair treatment!  Maybe you wanted to be a repeat customer at Lynnette's womb?  No appointment neccessary.  Or would you rather get our fee from the gloryholes in back?*"[/if][/if][else][if (((flag.LYNNETTE_APPROVAL >= 100) && (flag.LYNNETTE_ANNOUNCED_APPROVAL == 0)))]Lynnette practically beams at your appearance, chasing you into the lobby of her shop before you can change your mind. You look quizzically at her, wondering just what's gotten her so excited, when she announces, "*Look, honey, you've done such a great job knocking me up that I've decided you ought to have a little reward - besides stuffing me silly.*" Her nipples seem to harden a touch through her dress at that. "*You can get any of our regular services for free, my studly, virile... mmm....*" Her eyes drift closed ever so briefly as a hand vanishes under a slit in her dress. A moment later, she jolts and withdraws it, sheepishly admitting. "*We'll do your hair for free! Just don't forget to knock me up from time to time, okay?*"

This seems like quite the deal![do flag LYNNETTE_ANNOUNCED_APPROVAL = 1][do flag SALON_PAID = 1][else][if ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))][if (((flag.LYNNETTE_PREGNANCY_CYCLE < 4) && (flag.LYNNETTE_CARRYING_COUNT > 0)))]Lynnette has a little difficulty ushering you in with her swollen belly in the way. She's tremendously heavy with child already, likely due to some goblin-engineered chemicals that accelerate her pregnancy. Her tremendously fertile hips roll back and forth as she waddles a little deeper into the salon, greeting, "*Welcome back, honey-bunch. Here to make a donation to the cause or get some freebies from your favorite pregnant slut?*" She twists her ass in your direction and slaps it, making it jiggle in her sheer dress.[else][if ((flag.LYNNETTE_PREGNANCY_CYCLE < 4))]Lynnette the goblin answers the door and lets you in, waving you deeper into her shop.  Her shining black dress barely contains her fertile-hips and jiggling chest as she greets you, "*Welcome back, honey-bunch!  You should've stopped by to stuff my oven.  I wound up having to dip into our reserves.*"  She affectionally wraps an arm around your waist and rubs your midsection.  "*I would've much rather had my Champion's babies.*"  She smiles up at you and says, "*I'm sure you didn't just come here to visit.  Did you need a trim, or didja just want to make a donation do my little business?*"  The word 'donation' is rolled as slowly and sensuously from her mouth as possible.[else]Pulling the door the rest of the way open before you've the latch more than half-turned, Lynnette has you inside with disorienting speed.  She presses her well-endowed, dress-straining tits against your [if ((player.tallness <= 48))]side[else][if ((player.tallness <= 68))][hips][else][leg][/if][/if], compressing her mountainous mammaries against you hard enough to leave milky stains in her wake.

"*How's my favorite breeder doing?*" comes the honeyed words from her mouth, and as she begins to feel at the crotch of your [armor], she asks, "*I can cut your hair, if you like, but why do that when there's a woman with a quim in front of you, waiting to get stuffed?*"  She smirks. "*So what'll it be?*"[/if][/if][if ((cockTotal() == 0))]

Her expression drops when she realizes you're no longer packing. "*You should really grow a cock back, honey. It's a little shameful for such a perfect stud to be so under-equipped.*"[/if][do flag SALON_PAID = 1][else][if ((flag.LYNNETTE_PREGNANCY_CYCLE >= 4))][if ((flag.LYNNETTE_MET_UNPREGNANT == 0))][do flag LYNNETTE_MET_UNPREGNANT = 1]Lynnette's familiar face greets you at the door to her salon once more, and she waves you in with a beatific smile plastered upon her face. Clinging to her like a second skin, the businessgoblin's dress highlights her surprisingly flat midsection; she's not pregnant!

"*Noticing something you like, honey-bunches?*" the goblin coos with a sashy of her baby-bearing hips. "*A girl can't be pregnant ALL the time, after all.*" She dabs at one of the many spots of moisture her prominent nipples have left on her top and smiles a bit overbroadly.[else]Lynnette opens the door for you, ushering in before you have more than a few moments to take in her curvy voluptuousness. Her dress is sheer and tight to her relatively flat belly, indicated that her womb is free for the moment, and judging by the way she beams at your entrance, she's still feeling a little bit of post-birth euphoria. "*Welcome back, honey! Here for a bit of fun, a haircut, or both?*"[/if][if ((cockTotal() == 0))]

She taps her chin in thought. "*I see you still can't make payment for our services on your own.  No worries, the glory holes in the back are pretty popular with the demons and monsters, just go back there and catch some spooge, and we'll see about helping with your hair, ok?*"

(There are a number of dicks in the glory hole, which do you want to deal with (if you're willing at all)?[else]

She taps her chin in thought. "*Will you be getting our normal services?  Just one BJ per hair treatment!  Maybe you wanted to take a try at Lynnette's womb?  Or would you rather get our fee from the gloryholes in back?*"[/if][else]Lynnette the goblin answers the door and lets you in, waving you deeper into her shop.  Her shining black dress barely contains her fertile-hips and jiggling chest as she greets you, "*Welcome back, honey!  [if ((cockTotal() == 0))]I see you still can't make payment for our services on your own.  No worries, the glory holes in the back are pretty popular with the demons and monsters, just go back there and catch some spooge, and we'll see about helping with your hair, ok?*"

(There are a number of dicks in the glory hole, which do you want to deal with, if you're willing at all)?[else]Will you be getting our normal services?  Just one BJ per hair treatment!  Or would you rather get it from the gloryholes in back?</i>"[/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "salon.gloryhole_imp"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "salon.hair_dressing_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:252"
todo: 0
---
[do fx slimeFeed()]You walk over to the hole in the wall, looking at the erect demon-member you'll have to service.  Judging by the height and constant bobbing up and down it does, the imp must be hovering on the other side, trying pretty damn hard to stay in the hole.

[if ((player.cor < 33))]You struggle to force your mouth onto the abomination in front of you, wondering why you chose to do such a thing.  Your head bobs up and down, trying to match the motions of the thick demonic tool as you grab hold and guide it into your mouth.  It's hot, hotter than you'd expect, and dripping with sickly sweet pre-cum that makes you tingle.  You throw yourself into the wretched task, intent on finishing it as quickly as possible.  You circle your tongue over the nodules, holding on as it swells in your mouth, unloading a sticky batch of spooge into your throat.  You cough and sputter, swallowing most of it, but you manage to hang on to enough for your pay.

[do stat lust += 15][do stat cor += 0.5][else][if ((player.cor < 66))]You open wide, bobbing up and down in an effort to match the strange dick that wobbles in front of you.  In the end you wrap both hands around its bumpy base, steadying it as you engulf the throbbing demon dick, taking as much as you can into your mouth.  You squeeze and caress it, licking the ridge of nodules that surround the crown as sticky spoo begins to erupt from it.  The little guy didn't have much endurance, but he must have been pretty backed up, as he's flooding your mouth and throat with his seed.  You struggle to swallow enough to keep up, but when he finishes, you're panting and covered in white.

[do stat lust += 35][do stat cor += 1][else]You immediately dive forwards, relishing the idea of taking in another load of demonic cum.  Your groin tingles as your lips make their way down the oddly textured shaft, engulphing nearly 10 inches of demon-cock, feeling it press down your throat.  You curl your tongue around and begin sliding back and forth, immediately rewarded with a thick dribble of pre-cum.  The imp on the other end loses it immediately, blasting waves of cum directly into your belly as you shove forwards, taking him into the hilt.  You feel him pulsing and pull back in time to take the last few loads in your mouth, saving your payment for the goblins.

[do stat lust += 45][do stat cor += 2][/if][/if][do fx refillHunger(25)]Abruptly, the demon-dong slips through your grasp and out the hole.  You hear a loud thump as something lands on the ground. Poor thing.

<<<SCENE>>>
---
id: "salon.gloryhole_doggie"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "salon.hair_dressing_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:275"
todo: 0
---
[do fx slimeFeed()]You sigh and kneel down to bring yourself level with the dog-dick hanging out of the wall.  It's pointed at the tip with a swollen circular bulb at the base.  As a matter of fact, the dog-dick's owner must be pretty excited to be here - it's dripping cum, and the knot has swollen so large that it can't fit back through the hole.

[if ((player.cor < 33))]It's a struggle to force your lips apart and take the strange thing in your mouth.  You feel like a freak, but make yourself get to work servicing the male who'll be covering your hair treatment today.  It tastes salty and sweaty and has a potent musky scent that excites you in spite of your better judgment.  You find yourself starting to get into it as you lick and slurp, humming with pleasure.  You reach up to touch the knot, and the dog-cock jumps in your mouth, spurting a wad of thick cum into your throat.  You pull back most of the way and pump the cock, collecting the jism in your mouth.

[do stat lust += 15][do stat cor += 0.25][else][if ((player.cor < 66))]You open wide and take as much of the pointed dick as you can into your mouth.  A few times you nearly gag yourself, but you manage to get most of the way down to the thick swollen knot.  You start sliding back and forth, breathing in the musky animalistic scent of your 'client' and become aroused by the situation more and more.  You reach up and caress the knot, squeezing gently and stroking the dick until it unloads a thick wad of cum into your mouth.  You pull back and catch the fruits of your labor in your mouth, milking the dick with your hands until it's finished, and the dick pops back through the hole.

[do stat lust += 25][do stat cor += 0.25][else]You throw yourself onto the swollen dog-cock and easily engulf the whole thing, spreading your lips wide around the thick knot.  You can feel it bouncing the uvula in your throat around, but you manage to supress your gag reflex like a good slut while you work the sweaty dick, giving it a thorough tongue bath.  You wrap your lips around the base of the knot, feeling it start to stretch your jaws apart.  You pull back before it can lock you like that, and squeeze the knot in your hands.  It cums, unloading thick wads of gooey cum into your mouth.

[do stat lust += 30][do stat cor += 0.3][/if][/if][do fx refillHunger(10)]A young goblin comes by with a bowl for you to make your payment into.  You spit out the gunk and wipe your mouth, as the goblin carries the seed away.  You notice a trail of clear drops on the ground behind her.  She must be anticipating something...

<<<SCENE>>>
---
id: "salon.gloryhole_incubus"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "salon.hair_dressing_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:295"
todo: 0
---
[do fx slimeFeed()]You kneel down in front of the throbbing demonic dick, ready to earn your pay.

[if ((player.cor < 33))]You picked this dick hoping that a male lust demon would be the most pleasurable to service, and judging by the pleasant spicy scent the member gives off, you're right.  You open wide and take it inside your mouth, feeling the ridges around the crown pressing back against your lips. A drop of pre-cum hits your tongue, and it tastes divine, spurring you on to please the tainted member.  You grab it with both hands and pump it, feeling the corrupted nodules under your fingers as you lick and suck on the head, eager for more.  You get your reward soon enough, and you eagerly start drinking down the copious waves of fluid.  Thankfully, the incubus' orgasm seems to last forever, and when he finishes, you have a full belly and a mouth full of cream.  You manage to resist this last swallow, as you still need to pay.

[do stat lust += 1][do stat cor += 1.5][do stat lust = 99][else]You take the corrupted cock in your hands and guide it into your waiting mouth, eager to try a walk on the wild side.  The incubus-cock does not disappoint, quickly dripping a steady flow of wonderful tasting pre-cum that only whets your appetite for the demon's cum.  You lean forwards, taking most of the bumpy purple dick inside your mouth and running your tongue all over it, paying special attention to the ring of nodules around the bottom edge of his crown.  You're quickly rewarded with a blast of heavenly demonic seed.  You gulp it down, craving more of it, and thankfully the incubus has plenty for you.  You're shivering and horny by the time he finishes, but thankfully you have enough willpower to keep a mouthful of cum for payment.

[do stat lust += 1][do stat cor += 1][do stat lust = 99][/if][do fx refillHunger(35)]

<<<SCENE>>>
---
id: "salon.gloryhole_minotaur"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "salon.hair_dressing_main_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:315"
todo: 0
---
[do fx slimeFeed()]Your eyes are drawn to the huge minotaur cock, and you instinctively kneel down in front of it.

It's the largest available member in the room by a considerable margin, and from your position on your knees, it looks even more massive; it's over two feet long, and has three rings of prepuce spaced around its length. You can just barely span your entire hand around its thickness. You open your mouth wide and lean forward, taking the thick, spongy head into your mouth. The taste is incredibly strong, and its musk is as thick as the minotaur's dick itself. You moan in pleasure, and start bobbing your head back and forth, taking more and more of the dick into your mouth. You stroke the rest of the cock in time with your sucking. You can hear muffled grunting and snorting coming from the other side of the wall, obvious sounds of approval from your partner.

Driven on by the minotaur's reactions, you take more and more of the minotaur cock into your mouth. As you work your mouth around the first ring, you open up the top section of your [armor], freeing up your [allbreasts]. With each pass, you're able to take more and more of the bull dick down your throat. You caress your [breasts] while moaning around the dick. When you get your mouth around the second ring, the minotaur's cock throbs sharply, and his cum explodes in your mouth. Your eyes bulge in shock, and you pull off the cock as quickly as you can. You swallow the first several shots of thick, rich minotaur cum, while the rest shoots all over your face and tits. You [if ((biggestTitSize() > 1))]hold up [else]arch your back to expose [/if]your [chest] as cum rains down upon you. By the time his orgasm stops and his dick goes limp, your face and [chest] are covered in a thick layer of spooge.

Your head spins from the minotaur's musk, and you idly mop up and swallow the cum on your [face]. A goblin aide comes in with a bowl, and gently scrapes the cum off your tits with a smooth, flat rock. Once you're cleaned up and dressed, the aide leads you back to Lynnette.

[do stat lust += 33][do stat cor += 1][do fx refillHunger(30)][do fx minoCumAddiction(10)]

<<<SCENE>>>
---
id: "salon.goblin_hair_dresser_facefuck"
npc: "salon"
image: "lynnette-blowjob"
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:331"
todo: 2
---
Lynnette licks her lips and practically tears her way into your [armor], having your crotch exposed in seconds.  Your [cock] flops out immediately, slapping her on the nose as it grows hard.  She wraps both hands around you and begins pumping with practiced ease, flicking her tongue over your crown and wrapping her lips [if ((cockThickness(0) >= 4))]around as much of you as she can[else]around your first few inches[/if].  She slips her tongue down your urethra, and arches her back, popping the straps on her dress and letting her oversized tits engulf your shaft.  Milk sputters and dribbles from the lactating goblin, lubricating her breasts and hands as she pleasures every inch of you.

It's impossible to hold back while receiving such expertly given stimulation, and you blow your load, bulging her cheeks out like a squirrel's.[if ((cumQ() >= 250))] She can't hold it all and suddenly starts swallowing as runnels of it escape her nose, and a wave of it rolls down her lips.[/if]  In time, it ends, and she pops back, spitting most of the cum into a funnel.  It washes down a pipe, and you have to wonder if there's some horny goblin girl at the other end with her cunt spread wide.

The hair-dressing goblin matron sputters a bit before licking her lips clean and beaming a happy smile at you.

[do fx orgasm()]Lynnette offers and explains their options, "*So what'll it be hun?  We could cut it down or give you a lengthening treatment. Or you can get a hair-dye to use on your own.  Just remember to come back in a few days for a touchup.*"[if ((flag.CAN_BUY_MINOCUM > 0))]

Of course you could always spend some gems and buy some minotaur cum instead...[/if][do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.hair_dressing_main_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:346"
todo: 2
---
Lynnette offers and explains their options, "*So what'll it be hun?  We could cut it down or give you a lengthening treatment. Or you can get a hair-dye to use on your own.  Just remember to come back in a few days for a touchup.*"[if ((flag.CAN_BUY_MINOCUM > 0))]

Of course you could always spend some gems and buy some minotaur cum instead...[/if][do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.cut"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "(((player.hairType == 4) || (player.hairType == 6)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((player.hairType == 4) || (player.hairType == 6))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "(((player.hairType == 4) || (player.hairType == 6)))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "(((player.hairType == 4) || (player.hairType == 6)))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "(((player.hairType == 4) || (player.hairType == 6)))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "((((player.hairType == 4) || (player.hairType == 6))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "(((player.hairType == 4) || (player.hairType == 6)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:355"
todo: 3
---
[if (((player.hairType == 4) || (player.hairType == 6)))]Lynnette stares at you when you ask for a cut.  "*Nothing doing, hon; that stuff looks alive, and I don't want blood all over my nice floor.  Thanks for contributing to the white file, though; maybe we can do something else?*"

[do flag SALON_PAID = 1][else]Lynnette and her daughters crowd around you with razor-sharp scissors, effortlessly paring down your [hair].  When they've finished, you're left with [hair].[/if]

<<<SCENE>>>
---
id: "salon.hair_grow"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((player.hairLength > 2)))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((player.hairLength > 13)))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((player.hairLength >= 26)))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((player.hairLength < player.tallness)))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((player.hairLength > 0)))"}, {"label": "Buy Products", "goto": "salon.dye_menu", "if": "(((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\"))))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Beard Options", "goto": "salon.beard_menu", "if": "(((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\"))))"}, {"label": "Mud Facial", "goto": "salon.mud_facial", "if": "(((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\"))))"}, {"label": "Sand Facial", "goto": "salon.sand_facial", "if": "(((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\"))))"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "((((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\")))) && (((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\")))))"}, {"label": "Leave", "goto": "@camp", "if": "(((player.hairType == todo(\"Hair.ANEMONE\")) || (player.hairType == todo(\"Hair.GORGON\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:370"
todo: 5
---
[if (((player.hairType == todo("Hair.ANEMONE")) || (player.hairType == todo("Hair.GORGON"))))]Lynnette looks dubiously at you when you ask for a lengthening treatment.  "*No offense hon, but that stuff is basically like an arm or an organ, not hair.  I'm not a goblin chirurgeon, and I wouldn't try to lengthen it even if one of my disobedient daughters were here to donate some parts.  Sorry to make you shoot and scoot, but I can't help you.  Maybe we could do something else?*"

[do flag SALON_PAID = 1][else]Lynnette grabs a bottle and squirts a white fluid into your hair.  You really hope it isn't your payment.  But it must not be, as within short order you feel the added weight of [do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD = 0][$ (roll("salon.hair_grow#16:0", 3) + 3)] more inches of [haircolor] hair.[/if]

<<<SCENE>>>
---
id: "salon.remove_hair"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:387"
todo: 1
---
You tell Lynnette that you'd like to have your hair removed.

Lynnette instructs you to take a seat and instructs her daughters to pare down your hair down to short length. They effortlessly cut your hair to short length. Next, Lynnette applies a special cream all over your [hair].  Your hair starts to stiffen and falls out.  She gives your head a good cleaning afterwards.

**You no longer have a hair!**

<<<SCENE>>>
---
id: "salon.buy_dye"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:396"
todo: 0
---
[do fx takeItem("itype")]

<<<SCENE>>>
---
id: "salon.dye_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Blue", "goto": "salon.buy_dye"}, {"label": "Orange", "goto": "salon.buy_dye"}, {"label": "Pink", "goto": "salon.buy_dye"}, {"label": "Purple", "goto": "salon.buy_dye"}, {"label": "Green", "goto": "salon.buy_dye"}, {"label": "Yellow", "goto": "salon.buy_dye"}, {"label": "Ext.Serum", "goto": "salon.buy_dye"}, {"label": "Back", "goto": "salon.hair_dressing_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:401"
todo: 0
---
Lynnette pulls open a cabinet in the corner, displaying a wide array of exotic hair-dyes.  Which kind do you want?

<<<SCENE>>>
---
id: "salon.beard_menu"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Beard", "goto": "salon.cut_beard", "if": "((hasBeard() && (player.beardLength > 0.5)))"}, {"label": "Lengthen Beard", "goto": "salon.grow_beard", "if": "((hasBeard() && (player.beardLength < 6)))"}, {"label": "Grow Beard", "goto": "salon.grow_beard", "if": "(!(hasBeard()))"}, {"label": "Beard Style", "goto": "salon.change_beard_style", "if": "(hasBeard())"}, {"label": "Remove Beard", "goto": "salon.remove_beard", "if": "(hasBeard())"}, {"label": "Back", "goto": "salon.hair_dressing_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:416"
todo: 0
---
"*I can help you with your beard-related needs,*" Lynnette says.

<<<SCENE>>>
---
id: "salon.cut_beard"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:428"
todo: 3
---
[if (((player.hairType == 4) || (player.hairType == 6)))]Lynnette stares at you when you ask for a cut.  "*Nothing doing, hon; that stuff looks alive and I don't want blood all over my nice floor.  Thanks for contributing to the white file, though; maybe we can do something else?*"

[do goto salon.beard_menu][else]Lynnette and her daughters crowd around you with razor-sharp scissors, effortlessly paring down your [$ todo("beardDescript()")].  When they've finished, you're left with [$ todo("beardDescript()")].[/if]

<<<SCENE>>>
---
id: "salon.grow_beard"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:441"
todo: 5
---
[if ((0 == 1))][if (((isMale() ? "m" : "f") == "f"))]Lynnette stares at you. "*Don't you think you'll look strange being a bearded lady?*" she asks.

You insist her that you really want a beard, whether you're a man or a woman.

"*Well... I'll get started now,*" she says.[/if]Lynnette grabs a bottle and squirts a white fluid onto your chin and cheeks.  You really hope it isn't your payment.  But it must not be, as within short order your new [haircolor] beard sprouts! "*I'll let you choose your style before you leave,*" she says.

[do goto salon.change_beard_style][else][if (((player.hairType == todo("Hair.ANEMONE")) || (player.hairType == todo("Hair.GORGON"))))]Lynnette looks dubiously at you when you ask for a lengthening treatment.  "*No offense hon, but that stuff is basically like an arm or an organ, not beard.  I'm not a goblin chirurgeon, and I wouldn't try to lengthen it even if one of my disobedient daughters were here to donate some parts.  Sorry to make you shoot and scoot, but I can't help you.  Maybe we could do something else?*"

[do goto salon.beard_menu][else]Lynnette grabs a bottle and squirts a white fluid onto your chin and cheeks.  You really hope it isn't your payment.  But it must not be, as within short order you feel the added weight of [$ ((5 + roll("salon.grow_beard#3:0", 5)) / 5)] more [$ todo("Measurements.inchesOrCentimetres(growth)")] of [haircolor] beard.[/if][/if]

<<<SCENE>>>
---
id: "salon.change_beard_style"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Normal", "goto": "salon.choose_beard_style_finalize"}, {"label": "Goatee", "goto": "salon.choose_beard_style_finalize"}, {"label": "Clean-cut", "goto": "salon.choose_beard_style_finalize"}, {"label": "Mountainman", "goto": "salon.choose_beard_style_finalize"}, {"label": "Back", "goto": "salon.beard_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:474"
todo: 0
---
What beard style would you like?

<<<SCENE>>>
---
id: "salon.choose_beard_style_finalize"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:485"
todo: 2
---
You tell Lynnette that you'd like to have your beard style changed to what you've indicated.

Lynnette and her daughters begin to mess with your beard with razor-sharp scissors and white fluid while they work to change your beard into what you've wanted.

After a while, you now have [$ todo("player.beardDescript()")] styled hair!

<<<SCENE>>>
---
id: "salon.change_hair_style"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Normal", "goto": "salon.choose_hair_style_finalize"}, {"label": "Wild", "goto": "salon.choose_hair_style_finalize"}, {"label": "Ponytail", "goto": "salon.choose_hair_style_finalize"}, {"label": "G.Tress", "goto": "salon.choose_hair_style_finalize"}, {"label": "Twintails", "goto": "salon.choose_hair_style_finalize"}, {"label": "Dwarven", "goto": "salon.choose_hair_style_finalize"}, {"label": "Snow Lily", "goto": "salon.choose_hair_style_finalize"}, {"label": "Wind Braid", "goto": "salon.choose_hair_style_finalize"}, {"label": "Wind Long", "goto": "salon.choose_hair_style_finalize"}, {"label": "Taur Tail", "goto": "salon.choose_hair_style_finalize"}, {"label": "Twin Ribbon", "goto": "salon.choose_hair_style_finalize"}, {"label": "Desert Grace", "goto": "salon.choose_hair_style_finalize"}, {"label": "Back", "goto": "salon.salon_purchase_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:494"
todo: 0
---
What hairstyle would you like?

<<<SCENE>>>
---
id: "salon.choose_hair_style_finalize"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:515"
todo: 2
---
You tell Lynnette that you'd like to have your hairstyle changed to what you've indicated.

Lynnette and her daughters begin to mess with your hair with razor-sharp scissors and white fluid while they work to change your hairstyle into what you've wanted.

After a while, you now have [$ todo("player.hairStyleDescript()")]!

<<<SCENE>>>
---
id: "salon.remove_beard"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:524"
todo: 3
---
You tell Lynnette that you'd like to have your beard removed.

Lynnette instructs you to take a seat, and she applies a special cream all over your [$ todo("player.beardDescript()")].  Your beard starts to stiffen and falls out.  She gives your chin a good cleaning afterwards.

**You no longer have a beard!**

<<<SCENE>>>
---
id: "salon.minotaur_cum_bukkake_in_salon"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: "salon.minotaur_salon_follow_up"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:534"
todo: 2
---
[do fx minoCumAddiction(10)][do fx slimeFeed()]As the salon door swings closed behind you, a familiar, heavenly scent catches your nose and wicks into your brain, flooding you with need and molten-hot lust.  Lynnette saunters over with her lips slightly pursed and her body jiggling, but you brush her aside.  She's completely forgotten as you close in on the source of your olfactory bliss.  Your sigh dreamily while your pupils slowly dilate from the familiar chemicals pounding through your bloodstream[if (hasVagina())] and puffing up your twat with liquid arousal.

[else][if (hasCock())] and turning [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] into a turgid, pulsating mass.

[else]

[/if][/if]You push your way past a few more staring goblin sluts, tearing off your [armor] as you go.  The animal part of your brain recognizes that such needless trapping would just get in the way of all the thick, dripping, minotaur spunk just waiting to pump inside you.  Another door swings closed behind you while the scent drags you heedlessly deeper into the salon, closing in on the secluded glory-holes the goblins keep hidden away in the back.  You drool spittle down your neck while you lose yourself in the memory of that taste on your tongue, letting your body seek it out on autopilot.[if ((hasVagina() || hasCock()))]  A trail of [if (hasVagina())]female slime [if (hasCock())]and [/if][/if][if (hasCock())][if ((cumQ() < 100))]pre-cum [else][if ((cumQ() < 500))]pre-cum a few inches wide [else]pre-cum over a foot wide [/if][/if][/if]winds over the rough-hewn floor behind you, clearly marking your passage to the overpowering musk.[/if]

Time passes in a slow, torturous manner, but you turn the corner and sigh.  Salvation is at hand – you've reached the glory-holes, and to your delight there's nearly a dozen hard, dripping, delicious... mmmm... minotaur cocks crammed through the holes, some bulging out around the seams and leaking with need.  You saunter forwards, hips swaying sensually as the drug-like desire of potent minotaur musk pulls you ever closer.  Mewling happily, you take one of them in hand and stroke along its length, giggling as it pulses and leaks a stream of heavenly goo down your arm.   You lick it from your arm in one long, languid motion before pursing your lips around the minotaur's flared tip and sucking it hard as you quest for more of its heady ambrosia.

You hear a deep, strangled sigh as more and more delicious pre floods your mouth, lighting your senses up with a fireworks show of pleasure[if ((gender() > 0))] and increasing the size of the puddle you're leaving on the floor[/if].  In between gulps of the fragrant fluid, you suck the swollen rod deeper and deeper into your mouth, gleefully suppressing your gag reflex as it pushes aside your uvula.  You work your throat, feverishly swallowing to suck it down.  A flare briefly distends your neck as it's taken deeper and deeper inside your form until your lips are puckered through the hole, and you're sniffing the minotaur's pheromone-laced crotch.

The beast pulls back and starts pounding the hole, letting out deep, rumbling sighs of pleasure with each throat abusing glory-hole fuck.  If it weren't for his constant, bubbling preseed turning your throat to a slippery rut-hole you'd be rubbed raw, but instead you continue to lean forward, sniffing at his matted pubes every time he crushes them against your dick-stretched lips.  The other horny studs grunt with displeasure, but you reach out with your hands and grab hold two eager brutes' throbbing horsecocks.  Three out-of-sync heartbeats hammer through your hands and throat while you do your best to get them all off.

You let your eyes drift closed and lash your tongue back and forth across the minotaur's lowest medial ring, feeling his flare bulge larger inside you in response.  The beast-man batters at the wall, grunting in equal measures of passion and pent-up desire as his cock's tip stretches wide and locks itself inside you.  His urethra bulges in rhythmic contractions, stretching your lips around the already swollen shaft and signaling to your musk-addled mind that you're about to get what you desire.  You hum with blissful delight as your belly begins to gurgle, accepting long bursts of sticky minotaur drug.

Tied down by the cum-spurting flare locked in your gullet, you pump on the other two dicks with feverish speed and sway on your [feet] as the narcotic spooge intoxicates your already-addled mind.  You can feel each muscular contraction pulsing through the bestial shaft while it finishes depositing the heavy, sticky load, and your eyes cross from the viscous inebriation that's pooling in your belly.  Drizzles of pre-cum soak into your arms and palms, drawn out from the frenzied pumping of your fists.  They won't come from just a hand though.  They need something... tighter.

You start moaning in drug-induced bliss, but your vocalized pleasure is interrupted by the squelching slurp of the softening shaft being pulled from your dick-puckered lips.  It drips a rope of cum over your mouth and chin as it pulls free from the wall, leaving behind one vacancy among the swarm of ready minotaur dicks.  You lick up your stud's leavings and purr in bliss, reaching through the hole to cup the departing minotaur's balls teasingly.  He grunts and walks out of your grip – sated for now.  You curl your fingers into a come-hither gesture, retract your arm through the sweat-lubricated glory-hole, and wait for one of the other minotaurs to come over.

The beast who kept your left hand so busy repositions himself at the now-vacant opening, and you decide to reward him for moving so quickly.  You lick the last of the salty cream from your lips and muse that he isn't the only one getting a reward, but the monstrous cow-man doesn't need to know that.[if ((biggestTitSize() >= 2))]  You wrap the pillowy flesh of your [allbreasts] around the new member, pleasantly surprised by its girth and wide, already-flared tip.  Maybe you could have gotten him off with your hands after all?  [if ((biggestTitSize() < 6))]Even so, you can't quite get your breasts the entire way around him, so you make up for it by pressing it harder into you with your busy hands.  [/if]Runnels of pre cover the shaft and squish wetly between your tits, turning your body into a slip-n-slide that reeks of hot, sticky minotaur sex.[else]You crush the member tightly against your chest, smearing your torso with the copious pre until you're like a hot, wet slip-n-slide of minotaur sex.  You make up for it by wrapping your arms around his prodigious thickness and squeeze him tightly with your hands, stroking him off with your whole body with enough tightness to make the poor mino' think he's in some poor adventurer's asshole.[/if]

You lower and raise yourself, bouncing up and down on your [legs] to enhance the [if ((biggestTitSize() >= 2))]tit-fucking [else]full-body handjob [/if]you're giving out.  In such a position, you're given the perfect view to watch as your strokes draw forth large bubbles of pre, and before you can lose your high, you latch onto the minotaur's vulnerable urethra and suck, tonguing in wide circles around it since you can't open wide enough to accommodate his flare.  Of course, all the attention just makes him flare wider, not just at the tip, but through the whole shaft.  [if ((biggestTitSize() >= 2))]The sudden girth change sends an enticing ripple through your [allbreasts] that's pleasurable enough to make you moan into his steadily-widening urethra.  [/if]You pull off and bounce faster, lost to your lust, and the haze of sex-musk permeating the air, intent on seeing just how much this huge stud can spray onto you.

The minotaur does not disappoint.  His hole dilates from the size of the approaching cum-blast, and you sink down his shaft slowly until it's aimed directly at your face.  You close your eyes and feel the first explosion splatter over your [hair] and forehead.  The next takes you full in the face, making it difficult to breathe through the mask of drug-like goo, but a few quick licks gives you a fix and makes it easy to breathe again.  On and on, the minotaur pumps fat ropes of spooge over your body until you're a syrupy, sticky mess that reeks of minotaur pheromones so strongly that dizziness overwhelms you, and you fall free of the still-orgasming mino-cock, taking a few final blasts of seed on your [chest] and crotch.  Your hands instinctively shovel a few loads into your [$ todo("assholeOrPussy()")][if (hasVagina())] while the animal part of your brain hopes it makes you pregnant with an equally girthy son[/if].

[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_MINOTAUR", "INCUBATION_MINOTAUR", 70)][/if]Giggling, you stagger over to the next cock in line and turn around, possessed with the idea of taking its spooge in the most direct way possible – anally.   You pull your butt-cheeks apart and lean back, surprising one of the horny beasts with the warmth of your [asshole] as you slowly relax, spreading over his flare.  He actually squirts ropes of something inside of you, but you've been around minotaurs enough to know that it hasn't cum, at least not yet.  The slippery gouts of preseed make it nice and easy to rock back and spear yourself on the first few inches, [if ((analCapacity() < 80))]delighting in the drug-numbed pain of stretching yourself beyond your normal capacity.[else][if ((analCapacity() < 140))]delighting in the feeling of perfect fullness.[else]delighting in realizing that you could take far larger than even this virile specimen![/if][/if][do fx buttChange(90, true, false)]

You slide down the twitching bull-shaft until your [butt] slaps the wall, and you draw slowly away, but you push back harder, turned into a lewd, wanting whore by the massive quantity of minotaur seed in your belly, on your skin, and fogging up the air.  The beast pulls out, and you whine plaintively, feeling empty and useless until he plunges back inside and reminds you of your purpose.  He starts to fuck you hard, not caring for your pleasure at all, slamming his horse-cock deep and fast.  Each of his three rings of prepuce [if (!(hasCock()))]drags through your body, touching sensitive nerves you didn't even know you had until you cum, shuddering and shaking like a wanton whore.[else]presses on your prostate as it squeezes by, making [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] drip and spurt freely until you can bear it no longer and cum, shaking and shuddering like a wanton whore.  Jizz drips and pours from [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] in a steady stream that pools on the floor, slowly rolling towards a drain that doubtless empties into a tank or greedy goblin cunt.[/if]

The strength goes completely out of your [legs], but you manage to hold yourself up long enough for your stud to flex his cock inside you and fill up your backdoor with more potent addiction.  You slide off, nerveless and still orgasming as jizz rains on your back from the abandoned cock, rolling off you to add to the ever-widening puddle of fluids on the floor.  Smiling vacantly and addled on more minotaur-cum than any one person has reason to handle, you stumble up on all fours and crawl to the next one.  More...[do fx orgasm()][do stat lib += 2][do stat sens += 2][do stat cor += 2][do fx sexReward("cum", "Lips")]

<<<SCENE>>>
---
id: "salon.minotaur_salon_follow_up"
npc: "salon"
image: null
gates: []
effects: []
choices: [{"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:620"
todo: 2
---
[if ((flag.CAN_BUY_MINOCUM == 0))][do flag CAN_BUY_MINOCUM += 1]Lynnette slaps your face, waking you from your stupor.  What?  Where are you?  You look around and realize you're strapped into a barber's chair and caked with white goop, but why?

The goblin answers before you can vocalize your query, "*Baby, you're so cum-hungry you make my daughters look like chaste virgins!  I haven't seen anyone go to town on minotaurs like that since my mother passed away, Marae guide her soul.  Normally we don't have that much use for the minotaurs outside of a bit of recreational drug-play, but you milked out so much cum that we can start selling it!  Isn't that great!?*"

You nod, a little shocked by your behavior, but already licking your lips in anticipation.  Lynnette smiles and says, "*You can buy some for the usual price, plus 60 gems, but for right now, how about some hair service?  It's on the house!*"[else]You're woken up with a slap to the face, and still muzzy from your cum-induced glory-hole orgy, you stagger up to your [feet].  Lynnette shakes her stinging palm and apologizes, "*Sorry I have to keep doing that, but you're damned hard to wake after you go on these binges!  Anyways, you've earned some hair treatment if you want it.  Of course, you could always buy more of your favorite fluid...*"

[/if]Lynnette offers and explains their options, "*So what'll it be hun?  We could cut it down or give you a lengthening treatment. Or you can get a hair-dye to use on your own.  Just remember to come back in a few days for a touchup.*"[do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.mud_facial"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:637"
todo: 0
---
You sit back in a comfortable chair and pull on a lever to recline it.  The goblins buzz around you, gathering up 'special mud'.  You close your eyes, letting them plaster your [face] with the stuff in hopes that it will improve your complexion as much as you've been promised.  A pair of cucumber slices are laid out on your eyes, obscuring your view.

With that finished, the crowd of busty, green-skinned women disperses to leave you in peace.  Time drags on, but eventually the mud hardens and cracks.  As if on cue, tiny hands emerge with wet rags to scrub your face clean.  Once they've finished, you feel like a whole new you! (+10 femininity)[do fx modFem(100, 10)]

<<<SCENE>>>
---
id: "salon.sand_facial"
npc: "salon"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:647"
todo: 0
---
You sit back in a comfortable chair and pull on a lever to recline it.  The goblins buzz around you, gathering up 'special sand'.  You close your eyes, letting them splatter your [face] with the rough, textured goop.  It doesn't feel very good, but that won't matter if it makes you as handsome as it's supposed to.

After a while the goblin girls come back and clean the stuff from your face. (+10 masculinity)[do fx modFem(0, 10)]

<<<SCENE>>>
---
id: "salon.fuck_lynnette"
npc: "salon"
image: "lynnette-fuck"
gates: []
effects: []
choices: [{"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "((((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24))) && (((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock())))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "((((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24))) && (hasCock()))"}, {"label": "Canine", "goto": "salon.gloryhole_doggie", "if": "(((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24)))"}, {"label": "Imp", "goto": "salon.gloryhole_imp", "if": "(((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24)))"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur", "if": "(((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24)))"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus", "if": "(((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Leave", "goto": "@camp", "if": "(((flag.LYNNETTE_FUCK_COUNTER == 0)) && ((player.hoursSinceCum < 24)))"}, {"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "(((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24))) && (((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock())))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "(((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24))) && (hasCock()))"}, {"label": "Canine", "goto": "salon.gloryhole_doggie", "if": "((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24)))"}, {"label": "Imp", "goto": "salon.gloryhole_imp", "if": "((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24)))"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur", "if": "((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24)))"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus", "if": "((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24)))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "(((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24))) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Leave", "goto": "@camp", "if": "((!((flag.LYNNETTE_FUCK_COUNTER == 0))) && ((player.hoursSinceCum < 24)))"}, {"label": "Cut Short", "goto": "salon.cut", "if": "((player.hairLength > 2))"}, {"label": "Cut Medium", "goto": "salon.cut", "if": "((player.hairLength > 13))"}, {"label": "Cut Long", "goto": "salon.cut", "if": "((player.hairLength >= 26))"}, {"label": "Lengthen", "goto": "salon.hair_grow", "if": "((player.hairLength < player.tallness))"}, {"label": "Remove Hair", "goto": "salon.remove_hair", "if": "((player.hairLength > 0))"}, {"label": "Buy Products", "goto": "salon.dye_menu"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((flag.CAN_BUY_MINOCUM > 0))"}, {"label": "Beard Options", "goto": "salon.beard_menu"}, {"label": "Mud Facial", "goto": "salon.mud_facial"}, {"label": "Sand Facial", "goto": "salon.sand_facial"}, {"label": "Haircut", "goto": "salon.change_hair_style", "if": "(((player.hairLength > 2) && !(todo(\"Hair.Types(player.hairType).ignoresStyle\"))))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:664"
todo: 5
---
[if ((flag.LYNNETTE_FUCK_COUNTER == 0))]At your suggestion, Lynnette's eyelashes flutter dangerously low. She gives you a smokey look and asks, "*Is that so?*" She circles around you, looking you up and down with eyes that seem to bore right through your [armor]. She must see something she likes, because she dips forward, parting her weighty melons around your [if ((player.tallness >= 72))][leg][else][if ((player.tallness >= 55))][hips][else]side[/if][/if] so that she can slip a manicured hand inside your underclothes. She handles [eachCock] [if ((cockTotal() > 1))]in turn [/if]with the skill of a practiced snake-charmer before [if ((balls() == 0))]pressing down near the [sheath][else]curling her petite fingers around your [sack] to heft it[/if].[if ((player.hoursSinceCum < 24))]

A feminine giggle slips free of her lips.  "*I'm sorry [name], but I don't get knocked up unless I'm going to get knocked up with a dozen daughters.*"  She gives your package a longing squeeze and extricates her hand, letting her palm caress your sensitive groin and belly on the way out.  "*I need thick, sticky, pent-up jism that's going to be desperate to inseminate every egg it can get its hands on.*"  She shivers at the thought, saying, "*Come back when you've let yourself go a full twenty-four hours without cumming.  Then you can get me pregnant... assuming some other lucky stud hasn't already.*"

She licks your scent from her fingers and asks, "*Now, was there another way you wanted to pay?*"[/if][else]Lynnette licks her lips at your decision and sashays forward, her immense hips rocking with enough sensuality that her plush ass is practically having a sexquake.  "*You'll understand if we do a quick check then, right, [name]?*" She doesn't wait for an answer, pressing herself against you so that you can get a good feel of her soft, sopping-wet tits conform to the shape of your body, letting the moist heat that seems to radiate from every pore of Lynnette's petite shape soak into your exposed [$ todo("player.skinFurScales()")].  Her hand dives right into your underwear without asking, seizing tight around [oneCock] to heft it.

You give up an appreciative groan, [eachCock] twitching in lewd enjoyment as [if ((player.lust <= 75))]it fills to full size almost immediately[else]it's fully-erect state makes itself known[/if]. Lynnette strokes a few times to make sure you're suitably engorged and then shifts lower, squeezing [if ((balls() == 0))]around your [sheath] to get a feel for how pent-up you are[else]gently at your [balls], weighing them in her palm to get a feel for just how pent-up you are[/if].[if ((player.hoursSinceCum < 24))]

A frown slowly spreads across her face.  "*[name], this just won't do. I need anxious, needy little sperm that will scream out of your cock with enough force to impregnate my ovaries.  I can't get that if you're getting off all the time.  Come back after you've gone without blowing a load for twenty-four hours, and I'll give you a proper place to do it... if someone else hasn't beaten you to it.  Did you want to stick around and pay another way?*"[/if][/if]

Lynnette coos, "*There it is... that yummy, nasty seed that you've let wait and bake for hour after hour.*" She shivers in anticipation.  "*You're going to stuff every single drop of that sticky stuff straight inside me, and it's going to be so thick it glues my snatch shut until it's time for birthing.  Got it?*"  She squeezes down on [oneCock] with near-painful firmness, holding you completely and totally erect in the palm of her hand as she easily works off your [armor].  "*Yes you are.... Oh, this is just what I needed today,*" the green woman sighs while rubbing your [if (hasBalls())][balls][else][sheath][/if] with hunger in her eyes.

Tossing your discarded [armor] over her shoulder, Lynnette starts off towards a cleverly concealed side room, dragging you along by the [cock biggest] in her wake.  Her plush, wobbling ass ticks back and forth like a lascivious metronome with each step, shaking just enough that your eyes are held almost spellbound, tracking the reflections as they play across the shimmering dress that's trying and failing to contain the inhuman juiciness of her bootylicious derrière.  Catching you staring, she gives you a gentler, more comforting squeeze.  "*Just wait til you see me get out of this thing, honey... and try to keep from blowing until we get you inside me.*"

You nod and kick the door to Lynnette's room closed behind you. The bedroom, much like its owner, is a compact little thing, hewn in by four close cave walls, but the ceiling rises up at least ten feet, ensuring that the space is comfortable for everything from a goblin to a minotaur.  Lynnette's bed is oversized to the extreme, filling the entire room almost entirely by itself.  The goblin matron finally lets you go and bounces up onto her bed, turning to face you.

Starting with one loose shoulder strap, Lynnette eases the edge of her top down, exposing her rich emerald areola without quite letting you see the rigid tip of her nipple.  The clingy fabric shrouding it darkens slightly, stained with a spurt of eager lactation, slicked down so that it reveals the entire shape of the curvacious beauty's teat.  She repeats the action on the other side, letting both sides of her dress hang entirely off her lewdly jutting nipples, the pebbly areolas' top halves wantonly displayed to your roving eyes as she shakes back and forth.  Her tits bounce and shake like lewd toys, colliding with boob-rippling force before bouncing apart, each hit causing the hem to sink lower until her protruding nubs pop free.

Like a balloon with all the air let out, Lynnette's gauzy dress wobbles and collapses downward towards her obscenely flared hips, collecting in a ring of folded fabric around her waist.  She bounces on the bed, sending her unsupported mammaries to undulate in a licentious display that culminates in sudden sprays of creamy, alabaster milk from each freed nipple.  She rolls her hips around with the skill of a belly dancer while trickles of white roll across her shaking viridian middle, letting the dress slip lower and lower, eventually revealing the dark-flushed skin just above her cleft.  With a wink, she peels the milk-damp fabric away from her dark, passion inflamed mound, the sound of the separation clearly audible.  Long strands of feminine wetness connect the threads to Lynnette's body for the briefest moment before breaking to fall upon her thick, curvaceous thighs.

Lynnette's bed bounces as she lets herself fall back into her pillows, and you watch her cowgirl-sized knockers flatten slightly under their own weight, showing just how big they truly are.  Everything below her neck and above her belly-button is covered in an ocean of jade breast-flesh, one the goblin is happy to highlight by digging her fingers into it, letting her digits vanish into the oh-so-soft love-cushions.  She moans and spreads her legs, giving you a better view while she bats her eyelashes in the most ravenous come-hither look you've ever seen.  Her lower lips, wet and plump with love-juices, part slightly, inviting you to fill them.  You know full well that she's had many daughters, but the flawless, malachite swell of her snatch shows no sign of wear, and rather, glistens as evidence of her race's natural elasticity.

"*Mount me,*" the goblin growls as she displays her nude body to you, "*I want to feel you inside, [name].  I want to make you cum for me.*"  She smiles lecherously.  "*You WILL cum for me.*"  The glittering look of promise in her eyes leaves no room for doubt in your heart.  She's going to wind up with a cuntful of cum, and all you can do is provide it for her.

Before you can crawl into bed after her and give her the loving she deserves, you catch a whiff of something sweet and undeniably... fertile in the air. It's obviously the pheromone-laden scent of the green matron's arousal, hanging thickly in the air and working its way into your system. Twitching unsubtly, your maleness[if ((cockTotal() > 1))]es have[else] has[/if] begun to bead clear droplets of precum. They run down the underside of your distended, eager cumvein[if ((cockTotal() > 1))]s[/if] and race down towards your [if (hasBalls())][balls][else][sheath][/if], leaving a glossy, sexual shine in their wake, and they're only coming on faster and faster the longer you gaze upon Lynnette's emerald twat and inhale her prick-stiffening scent.

"*Fuck me,*" the pregnancy-obsessed slut begs as she moves a hand down to her cunny, spreading the lips wide-open with reveal a glittering amethyst tunnel that promises sublime pleasure to all who enter.

You climb up onto the bed with one hand wrapped around [oneCock] and your eyes leering down over your jade prize, your dick oozing droplets of molten-hot pre onto your waiting conquest's slick thighs as you climb into position. She looks up at you imploringly as she awaits the inevitable penetration, grabbing your hand and pressing down on her sodden box. The sensation reminds you vaguely of holding your hand above a pot of boiling water, the steaming heat collecting into condensation upon your hand. That settles it; you absolutely need to fuck her NOW! Your dick[if ((cockTotal() > 1))]s[/if] won't take no for an answer.

Grunting as you aggressively move yourself into place, you lock eyes with the shameless slut, letting her know with a single look just how hard you are going to fuck her, how perfectly pounded her pussy is going to be.  That one expression leaves her unequivocally sure of her impending bowleggedness, and the little tart just grins.  You thrust forward with all the subtleness of a rampaging bull, battering your [cockhead] right through her slobbering delta, feeling the lips cling to your girth as they're stretched out into an o-ring of cock-squeezing pleasure, somehow incredibly tight around you but with more give than any woman ought to have.[if ((cockArea(biggestCockIndex()) > 50))]  Her tummy bulges with the outline of your swollen mass, clearly displaying the shape of your bitch-breaking dong as it travels up [if ((cockArea(biggestCockIndex()) <= 80))]her belly.[else]into her ribcage, penetrating farther than any lesser race could ever hope to handle.[/if][/if] The breeder grabs hold of your [hips] and tugs as hard as her meager strength will allow.  [if ((cockArea(biggestCockIndex()) <= 90))]Slapping against her hard enough to release a splash of girlish cum, you hilt yourself completely[if (hasBalls())], [balls] resting on her soaked, juicy ass-cheeks.[/if][else]Eventually stopping, you look down to realize that she hasn't taken all of you. Going any farther would likely hurt her and ruin the fun, so you'll have to make to with partial strokes.[if (hasBalls())]  Her feet wrap around your [sack] to squeeze your [balls] affectionately, compensating quite nicely for her own shortcomings.[/if][/if]

Lynette is so goddamned wet! Her twat is a sopping-wet furnace around your [$ desc('cock', biggestCockIndex())], clenching down tightly to hold you still while she adjusts to the shape and size of hard-throbbing inseminator.  A happy, brainless smile spreads across her face in reaction to the mounting, though her hands remain stubbornly on your hips, helping to keep you from pounding away until she's ready.  While you're immobilized, you decide to avail yourself of the goblin's other features, gripping as much of one titanic tit as you possibility can.  Your hand barely covers a quarter of the swollen bosom, and your fingers sink deeply into the forgiving green flesh, eliciting a gasp of pleasure from the hairdresser when you shift your grope to place her nipple within your reach.

Losing control of her abdominal muscles from the forcible, nipple-bound bliss, Lynnette's cock-arresting grip collapses, and you're free to saw away at her gushing nethers, dragging your [$ desc('cock', biggestCockIndex())] out until only the head remains embedded within her purple-tinged interior and then, slamming it back in just as hard as your initial penetration.  Her hands slip off your [hips] and down to the sheets, where they gather up fistfuls of the increasingly sex-stained fabric and clench.  The honey hole around you flutters uncontrollably, clenching wildly as you thrust powerfully through it, mixing your pre-cum with its own copious leavings until there's a whitish slurry leaking from the increasingly puffy entrance.

The blissed-out goblin's eyelids droop closed a second after her eyes roll back, and she calls out, "*Oh fuck yessssssss, that's the spot!  Fuck me!  Fuck me!  YES!*"  Her body shudders, accompanied by a screech of pleasure.  "*You're making me c-c-c-cum...!*"  Lynnette's wonderfully fertile thighs roll with the waves of passion she's riding, rhythmically squeezing down on your dick with inadvertent muscular contractions that feel so good they almost suck the cum straight out of your [balls].

Somehow, you don't blow your load into the dick-massaging goblin twat right then and there. Compelled by an urgent, instinctive need, you continue to saw your raging-hard phallus into Lynnette's musky cunt, splattering love-juices everywhere. The seed trapped inside your [balls] churns and roils as your body does its damnedest to maximize its output[if (hasBalls())], making your sack feel tight, and your testes bloated and tender.[else], making your gut clench and spasm with near-orgasmic contractions.[/if]  There's a tsunami of sperm building up inside you to the point where holding it in is actually starting to hurt you, but at the same time, your body refuses to give in and climax yet either.

Lynnette's huge, milk-dripping nipples erupt like the verdant volcano peaks they resemble, spraying gushes of ivory cream in lewd cascades that wash over you both, acting as a sweet, slick lubricant that allows her thighs to slip and slide over your own with ease.  She whimpers when your hands attach themselves to her leaky teats, attracted to the mounds as if by magnetism, and you squeeze down on them, pinching off the flow only to release the pressure, making her release her lactic load in huge, pulsing sprays.  She cries out, "*Milk me!  Milk me like a dirty, bova slut!*"  Her back lifts to press those squirting nubs more firmly between your fingers as another orgasm, smaller than the first, wracks her tender, tiny body.

Your thrusts transform from powerful lunges into a frenzied jackhammering so powerful that the impact ripples along her considerable thighs and ass.  Even her squirting tits shake and jostle with the pussy-plowing impacts as you mount the goblin like a rutting beast, battering your [cockhead] [if ((cockArea(biggestCockIndex()) > 24))]up against her slightly-yielding cervix[else]in as close to the cervix as you possibly can[/if], grunting and growling as you lose yourself in the feel of her soaked, velvet tunnel.  Your focus collapses entirely down to the feel of that slick tunnel around you and how far you can push into it, how strongly you can make it climax and squeeze around you.

Looking up at you in between reason-deadening orgasms, Lynnette purses her considerably puffy, cock-sucking lips to lick them.  She reaches up with both arms to grab you firmly about the neck, surprising you with her strength as she pulls you down, guiding your mouth to her moistened puckers for an eager kiss.  Her lips slip and slide across yours as you nuzzle mouth-to-mouth, your hips still working, and you trade saliva, sparring your tongues back and forth between your paired oral orifices.  One of her hands grabs your [hair] in a tight grip, breaking the kiss long enough for her to growl, "*Cum.  Now.*"

Your body has been ready to go off for some time now, and the words act like an irresistible trigger for your climax, causing you to lurch your [$ desc('cock', biggestCockIndex())] [if ((cockArea(biggestCockIndex()) <= 90))]completely inside once more[else]as deeply inside as you can[/if] and hold it there.[if ((cockTotal() > 1))]  Your other member[if ((cockTotal() > 2))]s are[else] is[/if] spasming [if ((todo("player.longestCockLength()") <= 12))]on the greedy green slut's belly[else]in the milk-stained valley between her tits, absolutely buried in squishy-soft breast[/if], jizzing in wild spurts.  The cum mixes with all the goblin-cream into a sticky-slick morass that paints Lynnette white.[/if]  Screaming with relief, you can feel the cum rushing out from your [balls], through your middle, and down the length of your quim-buried tool, distending it as blobs of cum roll through the honeyed folds to explode against the well-endowed goblin's cervix. The touch of cum at the womb's entrance sends your lover back into another body-shaking climax; her eyes roll back, her pussy clamps down, and most importantly, her cervix dilates into a wide-open hole, sucking the cum straight into her womb as fast as you can shoot it.

Tiny hands latch onto your shoulders as you pour your distilled lusts into the lucky woman's womb, digging deeply into your [$ todo("player.skinFurScales()")]. Lynnette's lips crash back against yours, her tongue burrowing into your mouth before she traps your lower lip, biting it painfully hard. Her eyes roll back, and her body shakes with so much pleasure that she almost looks to be having a seizure.  Your cock doesn't care about that any more than her sperm-hungry uterus does, the two organs far too busy exchanging genetic material to care what state their owners are in.[if ((cumQ() < 1000))]

In no time flat, you've finished cumming, and Lynnette's womb has swallowed every single drop.  Her luscious slit's juices run clear, leading you to believe that her gluttonous womb swallowed it all.[else][if ((cumQ() < 3000))]

There's enough cum pouring out of you that Lynnette's briefly-taut tummy plumps with impregnating weight, filled just enough to give her a tiny, jiggling paunch of baby-making delight.  You empty your last few ropes into her, noting that not even a single drop escapes her luscious slit, and smile, completely satiated.[else][if ((cumQ() < 6000))]

There's so much cum flowing out of your [cockhead] that Lynnette's once-taut tummy immediately plumps up with spermy weight, filled into a jiggly paunch by your first few blasts.  As you continue to flood her womb with your slurry of baby-making goodness, her belly continues to rise up between you, eventually arcing up into a gravid dome.  Somehow, her body holds it all inside, and only a small trickle of spunk leaks out of her luscious slit as you finish.[else][if ((cumQ() < 10000))]

Oh gods, there's so much cum! It's rushing out of you like a river, bloating the poor goblin's once-narrow abdomen into a small, pregnant-looking dome.  Each successive womb-filling makes the rounded bulge jostle cutely before bulging bigger, expanding under the weight of your immense virility until her emerald distention is covered in shiny, taut skin.  Her belly-button pops out into an outtie, and the goblin's sultry slit finally fails to contain the pressure, allowing what feels like a liter of your cum to backwash out over you.[else]

Oh gods!  Every torrential outflow of cum is so substantial that it's literally stretching the poor goblin out as it rushes into her womb.  The first two blasts are enough to turn her once-taut middle into a sperm-stuffed dome, and you just keep shooting after that, each time making her gravid tummy jiggle and swell, rounding fuller and fuller until her bulging midsection seems almost as big as her.  Her belly button long ago popped out into an outtie, and the smooth, emerald skin shines with its overstretched tightness.  Lynnette whimpers softly, and a sudden torrent of spunk rolls out around your [$ desc('cock', biggestCockIndex())].  It seems she just couldn't hold it all in, and you aren't even done cumming yet!  You resume sliding in and out as you jizz, washing your soon-to-be-pregnant fucktoy's tunnel with generous waves of spooge until you finally exhaust yourself.[/if][/if][/if][/if]

Lynnette holds you tight until she's absolutely sure you've spent every drop[if ((cumQ() >= 3000))], even if [if ((cumQ() >= 10000))]most[else]some[/if] of it is on the bed at this point[/if].  Only then does she release you, allowing you to slide out[if (hasKnot(biggestCockIndex()))] with a wet-sounding 'pop'.  Your knot does a terrific job of gaping her lips during its exit, and you cannot help but marvel at how well you've broken this bitch in.  A shame she'll probably tighten up again in short order[else] with a gush of girlspunk to chase you[/if].  She groans, [if ((cumQ() < 1000))]"*[name], that was fun, but you barely even came!  How am I supposed to birth a dozen daughters at once if you barely coat the surface of my womb!?*"  She shudders.  "*Go on. I've got to find some drugs to fix this, else I won't get a decent brood out of this term.*"

You leave her feeling a little underappreciated.  Maybe you could find some cum-boosting supplements out there?  Still, you are owed a haircut...[if ((-(2) != 0))][do flag LYNNETTE_APPROVAL += -(2)][/if][if ((flag.LYNNETTE_APPROVAL < -(100)))][do flag LYNNETTE_APPROVAL = -(100)][else][if ((flag.LYNNETTE_APPROVAL > 100))][do flag LYNNETTE_APPROVAL = 100][/if][/if][else][if ((cumQ() <= 10000))][if ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 1))]"*Wow, [name].  You cum like a minotaur... and without drugging me out of my mind to boot!  Gods, I can feel the little swimmers hunting down my eggs already.*"  She giggles and retrieves a vial, downing it in a single gulp.  "*I better make sure there's enough eggs for them all, huh?*"

You leave with a happy smile. It seems Lynnette approves of you as a mate.[else]"*Mmmm, [name], I love the way you pack me full.*"  She tosses back a vial of fertility-boosting chemicals and sighs.  "*Do me a favor and come back soon.  I'd rather be pouring out swarms of your babies than a slurry of weakling sluts.*"[/if][if ((10 != 0))][do flag LYNNETTE_APPROVAL += 10][/if][if ((flag.LYNNETTE_APPROVAL < -(100)))][do flag LYNNETTE_APPROVAL = -(100)][else][if ((flag.LYNNETTE_APPROVAL > 100))][do flag LYNNETTE_APPROVAL = 100][/if][/if][else][if ((flag.LYNNETTE_ANNOUNCED_APPROVAL == 0))]"*Ohhh... oh gods....  W-wha?  How...?  I'm so fucking full, [name]!  I can feel it, like I'm pregnant and about to pop already, and I haven't even given my babies a chance to fertilize!*"  She gathers some of your leaking spooge to smear across the titanic dome with one hand and a bottle of fertility enhancers with the other.  "*Go on baby, I'm just going to soak in it for a little while and make sure I get as many girls out of this as I can.*"  Lynnette knocks back the vial and drops it at her side, focusing entirely on wallowing in your cum.

You swagger out into the main room with a happy smile, noting the envious looks you get from her daughters when they try to offer you 'services'.[else]"*Fuck me, honey! I... you're the only one that can fill me like this, you know?  Short of a machine, I mean.*"  Lynnette colors a deep green as she struggles to reach for a bottle of a fertility-enhancing chemical, half-pinned by her own cum-stuffed weight.  You easily hand it to her with a smile, and she downs it before gazing gratefully your way.  "*I fucking love just lying here, fucking into oblivion, lying in a lake of my stud's lusts, wallowing in it until I pass out from pleasure.*"

She sounds almost lovey-dovey in her declaration and must realize it, because her tone changes when she says, "*Just make sure you come back in a few days to give me another proper fucking.  You'll do it if you know what's good for your dick!*"

You silence her with a kiss that leaves her swooning and stroll out, dressing on the way.  Lynnette's satiated moans seem to haunt you the entire time you remain in the salon.[/if][if ((25 != 0))][do flag LYNNETTE_APPROVAL += 25][/if][if ((flag.LYNNETTE_APPROVAL < -(100)))][do flag LYNNETTE_APPROVAL = -(100)][else][if ((flag.LYNNETTE_APPROVAL > 100))][do flag LYNNETTE_APPROVAL = 100][/if][/if][/if][/if][do flag LYNNETTE_FUCK_COUNTER += 1][do fx orgasm()][do flag LYNNETTE_CARRYING_COUNT = (3 + roll("salon.fuck_lynnette#19:0", 3))][if ((cumQ() >= 1000))][do flag LYNNETTE_CARRYING_COUNT += (1 + roll("salon.fuck_lynnette#19:1", 3))][/if][if ((cumQ() >= 2000))][do flag LYNNETTE_CARRYING_COUNT += (1 + roll("salon.fuck_lynnette#19:2", 3))][/if][if ((cumQ() >= 3000))][do flag LYNNETTE_CARRYING_COUNT += (2 + roll("salon.fuck_lynnette#19:3", 3))][/if][if ((cumQ() >= 4000))][do flag LYNNETTE_CARRYING_COUNT += (2 + roll("salon.fuck_lynnette#19:4", 3))][/if][if ((cumQ() >= 6000))][do flag LYNNETTE_CARRYING_COUNT += (2 + roll("salon.fuck_lynnette#19:5", 3))][/if][if ((cumQ() >= 10000))][do flag LYNNETTE_CARRYING_COUNT += (2 + roll("salon.fuck_lynnette#19:6", 3))][/if][if (flag.SCENEHUNTER_PRINT_CHECKS)]
**Lynette is pregnant!**[/if][do flag LYNNETTE_PREGNANCY_CYCLE = 0][do flag SALON_PAID = 1]

<<<SCENE>>>
---
id: "salon.salon_greeting"
npc: "salon"
image: "location-salon"
gates: []
effects: []
choices: [{"label": "Fuck Goblin", "goto": "salon.fuck_lynnette", "if": "((!(status.HairdresserMeeting)) && (((flag.LYNNETTE_PREGNANCY_CYCLE >= 4) && hasCock())))"}, {"label": "Goblin Blow", "goto": "salon.goblin_hair_dresser_facefuck", "if": "((!(status.HairdresserMeeting)) && (hasCock()))"}, {"label": "Canine", "goto": "salon.gloryhole_doggie", "if": "(!(status.HairdresserMeeting))"}, {"label": "Imp", "goto": "salon.gloryhole_imp", "if": "(!(status.HairdresserMeeting))"}, {"label": "Minotaur", "goto": "salon.gloryhole_minotaur", "if": "(!(status.HairdresserMeeting))"}, {"label": "Incubus", "goto": "salon.gloryhole_incubus", "if": "(!(status.HairdresserMeeting))"}, {"label": "Buy MinoCum", "goto": "salon.buy_mino_cum", "if": "((!(status.HairdresserMeeting)) && ((flag.CAN_BUY_MINOCUM > 0)))"}, {"label": "Leave", "goto": "@camp", "if": "(!(status.HairdresserMeeting))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/Salon.as:44"
todo: 0
---
[if (status.HairdresserMeeting)][do goto salon.hair_dresser_repeat_greeting][else][do fx createStatusEffect("HairdresserMeeting", 0, 0, 0, 0)]You step inside the cave, and are greeted by a sight you did not expect.  The cave's floor is covered with smooth wood panelling, and the walls are nearly entirely covered with hanging mirrors.  The few stalactites have hooks drilled into them, from which hang hundreds of scissors, shears, razors, combs, and other hairstyling impliments.  It reminds you of the hair-cutter's shop in your hometown.

There are a few chairs along the wall and goblins with latex dresses and gloves looking bored.  At the sight of you they perk up and clamor around you excitedly, until one with a gravity-defying chest pushes them apart and greets you.   "*I apologize for my daughters,*" she says as she presses herself against you.  "*They're a bunch of brainless hussies for the most part.  My name is Lynnette, and welcome to my salon!  You want your hair cut or lengthened?  We've got you covered, and we don't ask for much - just a shot of cum.[if ((cockTotal() == 0))]  You look like you haven't got any of your own, but we've got glory holes in the back if you need to get some.  Just don't swallow too much, ok?*"

She shows you to the back of the cave, which is boarded-up.  There are about 20 holes in boards, and most are empty.  While you watch, a few new dicks slide in, and just as quickly the goblin's daughters commence sucking and fucking them.  There are only a few you could take a crack at - do you blow one (and if so which one)?[else]  I'll even do you the favor of letting you blow it in my mouth, I've already got a bun in the oven.  So what do you say?  Want a spooge and a haircut?  Or would you rather go get your payment from one of the gloryholes in the back, you [if (gender() != 2)]kinky boy[else]naughty girl[/if]?</i>"

In the very back of the salon you can see a boarded-up wall with holes cut in it, some of which are currently plugged by various monstrous penises.  Do you let the goblin blow you, or do you go suck your payment from one of them?[/if]

**(Salon unlocked in 'places' menu from camp)**[/if]

<<<SCENE>>>
---
id: "worms_scene.worm_encounter"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: [{"label": "Confront", "goto": "worms_scene.worms_confront", "if": "((!(!(status.MetWorms))) && (hasCock()))"}, {"label": "Do Nothing", "goto": "worms_scene.worms_do_nothing", "if": "((!(!(status.MetWorms))) && (hasCock()))"}, {"label": "Run", "goto": "worms_scene.worms_run", "if": "((!(!(status.MetWorms))) && (hasCock()))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:41"
todo: 0
---
[if (!(status.MetWorms))]As you are exploring, a rather pungent, peaty smell assails your nostrils. You hear a strange rustling and an off-kilter squishing noise in the distance. As you explore the area you come upon a most grotesque sight. Before you is a cohesive mass of writhing, wriggling worms! While normally solitary creatures, these appear to have coalesced into a monstrous living colony!

You have never before seen such a bizarre freak of nature. You see the mass of annelids creep about across your path. It stops and spreads slightly in your direction before halting. The stench of the mass is indescribable and a thick, viscous slime covers each of the countless worms forming the collective.

You stop dead in your tracks, wondering what this swarm will do. After a few tense moments, the mass crawls away in a direction opposite of both you and your current path. You breathe a sigh of relief as you are confident that no good could have come from confronting such a zoological travesty.[do stat lust += -(10)][do fx createStatusEffect("MetWorms", 0, 0, 0, 0)][else][if (hasCock())]Minding your own business, you make your way through the mountain and you find yourself stopped by another mass of the sickly worms. The collective stops, apparently sensing your presence and briefly ebbs in your direction. After a few tense moments, the mass begins moving again... straight towards you at an alarming rate!

What do you do?[else]Making your way, you stumble on another gross mass of worms. The countless struggling creatures bar the path before you. Again, you freeze in place as the horror gropes about on the ground. It appears to have no real interest in your presence and it makes its way in a direction other than yours, much to your relief.[/if][/if]

<<<SCENE>>>
---
id: "worms_scene.worm_toggle"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: [{"label": "Aroused", "goto": "worms_scene.worms_on"}, {"label": "Grossed Out", "goto": "worms_scene.worms_off"}, {"label": "Who Cares?", "goto": "worms_scene.worms_partially_on"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:63"
todo: 0
---
While wandering, you come across a crudely illustrated sign.  It depicts an imp in obvious discomfort, covered in white little worms.  It looks as if one of them is even crawling into the imp's penis!

How do you feel about that?

<<<SCENE>>>
---
id: "worms_scene.worms_on"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:70"
todo: 0
---
You actually think it's kind of a hot idea, and wonder if such creatures actually exist in this land as you make your way back to camp.

**If you ever change your mind, you can toggle from Fetishes menu in game settings.**[do fx createStatusEffect("WormsOn", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "worms_scene.worms_partially_on"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:78"
todo: 0
---
You shrug and keep walking, not sure how you feel about the strange sign.

**If you ever change your mind, you can toggle from Fetishes menu in game settings.**[do fx createStatusEffect("WormsOn", 0, 0, 0, 0)][do fx createStatusEffect("WormsHalf", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "worms_scene.worms_off"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:87"
todo: 0
---
You shudder in revulsion and figure the sign to be the result of someone's perverted fantasy.

**If you ever change your mind, you can toggle from Fetishes menu in game settings.**[do fx createStatusEffect("WormsOff", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "worms_scene.worms_confront"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:95"
todo: 0
---
You turn to confront the worms and combat begins![do combat WormMass]

<<<SCENE>>>
---
id: "worms_scene.worms_do_nothing"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:102"
todo: 0
---
You do nothing, allowing the worms to enter combat range![do combat WormMass]

<<<SCENE>>>
---
id: "worms_scene.worms_run"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:109"
todo: 0
---
[if ((player.spe > roll("worms_scene.worms_run#0:0", 35)))]Your instincts overwhelm you and you immediately turn around and run like hell in the opposite direction. You look behind you as your heart feels as if it is about to burst only to discover that the creature did not follow you. You take a moment to catch your breath and consider yourself fortunate.[else]You turn to run, but before your [feet] can get you away, the worms are upon you!  You turn to face them, lest they launch onto your unprotected back.[do combat WormMass][/if]

<<<SCENE>>>
---
id: "worms_scene.infest1"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:121"
todo: 1
---
Trapped within the mass of worms, you are utterly helpless. The constant moving all over your body provides naught but unwanted stimulation. Your cock, not knowing any better, springs to attention, creating a peak in the mass. The worms immediately recognize what has happened to you. One particularly fat worm finds itself perched on top of your dick's throbbing glans. You feel it prodding about your urethral opening and come to a horrible realization that your precious penis is completely vulnerable to thousands of creatures capable of invading your body!!! Before you can react or curse your fate, the fat worm quickly forces open your urethra and begins to push its way inside your dick!

Crying out in shock, you feel the fat worm push its way, inch by inch, into your urethra. Your nerves light up like a Christmas tree as each individual cell tells you of the creature's presence and movement deeper into your body. The fat beast easily finds its way into your prostate and settles within the organ. As it settles, it begins flailing inside your sex. The sensations shift from shock to grotesque pleasure as your body only senses the stimulation conductive to orgasmic response. Your groin cramps and bloats quickly by the torrent of semen building within you and the invader's presence. Obviously sensitive to your fluids, you feel the worm thrash around some more, causing your body to respond by making more semen. The flopping creature quickly erodes any orgasmic discipline you are capable of and with a great shrill cry, you force lances of cum into the air, launching goo and worms alike in a sick display of forced pleasure. After you empty your body of spunk, the remaining worms become hyperaggressive.

Excited by the feel of your fluids on them, many smaller worms push their way into your penis. Your cock distends as the worms fight to get inside you and to the source of the milk that has so excited them. Your prostate quickly fills up with the squirming creatures. The discomfort in your bloated bludgeon and the ceaseless stimulation of your organs causes your body to produce more cum. However, you find yourself unable to climax as the invaders rest inside your body submerged in your salty lust. The rest of the colony disperses, having accomplished its true goal of infesting your body.

[if ((player.cor < 25))][do stat cor += 1][do stat cor = 25][/if][if (status.Infested)][else][if ((flag.EVER_INFESTED == 0))][do flag EVER_INFESTED = 1][/if][do fx createStatusEffect("Infested", 0, 0, 0, 0)][do stat cor += 0][/if][do goto @camp]

<<<SCENE>>>
---
id: "worms_scene.infest_orgasm"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:142"
todo: 2
---
The ceaseless squirming of your uninvited guests send your body into paroxysms. Collapsing to your knees, you immediately begin pushing gouts of dick milk out of your body. You feel tremendous pressure in your pelvis and in your cock as you realize that you are pushing worms out with each torrent of cum! Stream upon stream of cum breaks free from the prison of your body, carrying some of the worms inside you with it. Once the orgasm passes, you collapse to the ground, totally spent. Before you pass out, you feel the unfortunate presence of the fat worm still in your body.[do fx orgasm()][if (status.Infested)][if ((statusv("Infested", 1) < 5))][do fx addStatusValue("Infested", 1, 1)][if ((statusv("Infested", 1) == 5))][if ((balls() == 0))]

After you empty yourself, you feel your body shift. The presence of the large worm is no longer discomforting. It is as if your seminal bladder has enlarged to accommodate the new thing inside you. Likewise, your ejaculations have become truly monstrous and the amount of worms you expel has also increased. You realize that the large worm has become a part of you and you can now **infest** your enemies much in the same manner as you have been infested, yourself. All you need now is some poor fool to overwhelm with your new 'pets'.[else]

You feel an awkward sensation in your prostate.  You sense the fat worm squirming wildly triggering multiple, sloppy orgasms, leaving you spraying semen everywhere.  After a moment, the orgasms and the worm's twitching stop.  You feel [$ balls()] separate sensations in your prostate and feel the sensation of pressure pushing on both sides of your body.  The reality hits you.  The fat worm has divided into [$ balls()] smaller worms!  Each worm has found its way into your vesicles and is pushing down the vas deferens on each side.  You feel each worm push its way into your testicles and they immediately begin to swell to an impressive size.  Your pelvic muscles begin their familiar rhythmic squeezes and you see your sac bob in its tell-tale fashion of an impending orgasm.  Your muscles seize up and your now-massive scrotum tightens up in a vice-like grip around your fat, infested nuts as a huge solid stream of cum rockets from your cock.  You are utterly speechless as you literally shoot cum for five minutes straight!  When the orgasm subsides, you see a small colony of worms in the massive puddle of spunk you made, which quickly creeps off.  You realize that the creature is now a part of you and that you can use this to your advantage in a fight if you learn to control your ejaculations.[do stat ballSize += 2][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "worms_scene.player_infest"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:172"
todo: 14
---
[if (((player.fatigue + todo("combat.physicalCost(40)")) > todo("player.maxOverFatigue()")))]You try to summon up an orgasm, but you're too tired and waste your time trying![do fx fatigue(60)][else][if ((monster.name == "Izma"))][do fx fatigue(40, todo("USEFATG_PHYSICAL"))]With a great squeeze, you will your body to push out a load of semen filled with worms.  Izma's eyes widen in shock as she dives and rolls away from the torrent.  "*What the fuck!*" she yells. "*Is that what that smell was?  That's disgusting!  Get away from me [name], I DON'T want what you've got.  Don't talk to me again while you've got those nasty things!*"  Izma grabs her locker between her hands and wades into the lake, swimming away by means of her tail while holding the books out of the water.[do flag IZMA_ENCOUNTER_COUNTER = 0][do flag IZMA_WORMS_SCARED = 1][else][if (todo("player.statStore.hasBuff('SheilaCorruption')"))]You expose yourself and attempt to focus on expelling your squirming pets toward [sheilaname] but as you picture launching a flood of parasites from [eachCock], the fantasy she sent returns to you, breaking your concentration!  Your hand darts automatically to your crotch, stroking [oneCock] as you imagine unloading into her cunt... only with effort do you pull it away!

"*Oh, my,*" the demon teases.  "*You don't have to masturbate yourself, [name]... I'll be happy to do it for you.*"

[do stat lust += (5 + (todo("player.effectiveSensitivity()") / 10))][else][do fx fatigue(40, todo("USEFATG_PHYSICAL"))]With a great squeeze, you will your body to push out a load of semen filled with worms. You moan in pleasure and release as your fluids launch at your enemy. Worms and cum fly through the air in an attempt to coat your opponent with your new pets.  [if (((monster.name == "minotaur") || (monster.name == "imp")))][if ((monster.lust > 70))]Your load washes over the [monster name] and [monster he] stops dead in [monster his] tracks as [monster he] chokes and sputters to clear the cum from [monster his] face and nose to breathe. The [monster name] stumbles, attempting to stand in your fresh cum puddle and quickly busts its ass on the ground. The worms quickly take over and swarm around the [monster name]' s [monster cockshort]. With wild hunger, the worms easily push into the [monster name]'s urethra and begin venturing into your victim's body. The [monster name] begins to convulse wildly as [monster his] body begins to react to the squirming invaders. The [monster name] quickly peaks and cum flies in all directions, along with some worms. You laugh hysterically as the [monster name] must now endure the endless orgasms your new pets provide. You choose to unload one last batch on your fallen foe to ensure a good infestation and walk away to leave the [monster name] in the hell of endless pleasure.
[do goto @camp][else]The monster watches your display as they step out of the way, a little grossed out by your actions.
[/if][else][if ((monster.name == "lizan rogue"))]The lizan makes no attempt to dodge your worm-infused attack. The worms hit him with a fierce clash and slide down his body, disappearing into the ground without even attempting to infect the lizan. Maybe they prefer mammals...[else][if ((monster.name == "anemone"))]The white mess takes the anemone square in the torso, and the worms nearest her blue shaft waste no time in heading for it.  You both watch curiously as the lead worms ascend her dick, only to run headlong into the tentacles and slip off, stunned.  Eyes twinkling, the girl scoops up a handful of the squirming load still on her stomach and slurps it down greedily.  She smacks her lips and says, "*Chewy!*"
[else]While your fluids bathe the [monster name] in your salty lust, the worms take no interest in your foe and scurry off.
[/if][/if][/if][do stat lust += -(20)][/if][/if][/if]

<<<SCENE>>>
---
id: "worms_scene.night_time_infestation"
npc: "worms_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Mountain/WormsScene.as:240"
todo: 1
---
**<u>Something odd happens that night...</u>**
You're dreaming of the time you were infected with the worms... the way their comforting bulk sat so heavily in your body, constantly keeping you horny and potent, jism and slippery white parasites practically dripping from your cum-slit with every heated moment.  It felt so good to let them in, to let them claim you, and to become the worm-packing carrier you were meant to be.  You can remember how it felt to have one slithering up your urethra even now, the tiny body trailing slime as it squirmed through your shaft towards its goal.

Mmmm, the way that little annelid rubbed your insides felt so good, and it only got better from there on.  After you let them get comfortable inside, you were also so horny, and it was so easy to get off.  You could just... think about squirting worms into some unsuspecting demon's vulnerable holes, and your little pets would coax your [balls] to climax.  They made you cum so fast and so hard!  You can still feel the squirming inside you, though it's getting deeper and deeper, just like the first time...

Wait!  You snap awake from your fantasy to the sensation of hundreds of worms swarming [eachCock].  Your urethra[if ((cockTotal() > 1))]s are[else] is[/if] open and vulnerable to the piles of spunk-hungry parasites, and as you look on in shock, you see four of them slide into your worm-packed tunnel[if ((cockTotal() > 1))]s[/if], one after another!  No!  You reach for your [cock biggest] to somehow try and stop the infestation, but it's a futile gesture.  The worm pile on your [legs] is as big as the rest of you.  Worse still, you doubt you can pull out the ones that have already crawled inside.

Grabbing hold of [oneCock] with both hands, you pinch your fingers around [if ((cockThickness(biggestCockIndex()) >= 6))]as tight around the girth as you can[else]tightly around your girth[/if], hoping to contain the squiggling menace in the upper reaches of your erection.[if ((cockTotal() > 1))]  It's a vain effort, as your other penis[if ((cockTotal() > 2))]es are[else] is[/if]already turning into [if ((cockTotal() == 2))]an [/if]infestation highway[if ((cockTotal() > 2))]s[/if].  [if ((cockTotal() == 2))]Its[else]Their[/if]inside[if ((cockTotal() > 2))]s are[else] is[/if] filled to the brim with moist wigglers.[/if]  You can feel narrow, tapered heads pushing at where you've pressed your urethra closed, and they try to force their way under again and again while more of their brethren pile in behind.  You stay resolute in your efforts to prevent the coming infection, pinching so hard it's painful and crying out as a result.  The pressure on your [cock biggest] wars with the way your body is reacting to the other sensations assaulting it.  Your [cock biggest] spasms powerfully when a big, fat worm perches on your [cockHead biggest], slithering all around it, leaving behind a trail of slimy gunk and sending accompanying tingles of delight through your rigid pole.

The surge of blood into your erection shifts your grip just enough that one - no, two worms slip through.  Oh nooo!  They wriggle deeper inside you, little tails lashing at the side of your sensitive, innermost flesh, massaging your concentration away with each motion they make.  Your grip fails completely, and the torrent of parasites flows unimpeded past your pleasure-weakened digits.  They move through your urethra, getting deeper by the second.  At the same time, the big, heavy worm, arguably the king of this little colony, pushes its thick, white head into your piss-hole.  Your flagging resolve shatters as you're stretched wide by the insectile invasion, utterly penetrated.   The littler worms have already started to move into your prostate, and once there, they start to convulse, each slapping its head and tail against the sensitive organ again and again.

Moaning, you look on as the distended bulge makes its way down your [cock biggest], thrashing slightly when it disappears into your crotch, the sensations far stronger once it passes beyond your sight.  This is it... you're definitely infested now.  The worms are inside of you, and they're going to make you cum.  Lying back while your [hips] fruitlessly twitch upward, you let your eyes close and give in to the knowledge that soon, you'll be another horny worm-factory, roaming around and spraying them out at every opportunity.  That big, slithering blob joins the rest in your prostate, stretching it dangerously, and it starts to shake, thumping at the sides of your innermost organ.

The painful pressure and erotic horror rise with the onslaught of spasming ecstasy in your reproductive organs, peaking when that huge intruder nestles itself completely inside you, squeezing your organ until you're wailing and bucking your hips, slapping [eachCock] on your belly while you cum.  The torrent of cum that you loose is unexpectedly voluminous, splattering off your [chest] and chin, dripping onto the ground in gooey streams.  Reacting quickly, the rest of the colony smushes over your spurting boner[if ((cockTotal() > 1))]s[/if] to absorb the sensual nutrition.  Some of them even slop off the sides after the dripping whiteness, to get to it before it absorbs into the brittle, wasted earth.  You cum and cum, almost without end, yet each thick jet is slurped into the writhing mass immediately, leaving behind just the parasitic, clear slime.

The big one bathes in your jism, moving faster and faster to spur you to release even more.  Glittering spunk drains out of your tip mixed with a few white creatures until [eachCock] is twitching against you, convulsing with pleasure but unable to leak a single drop.  Only after you've given everything does the internal prostate massage subside, the uncomfortable weight settling into a steady throb.  They feel so good, and a hot wave of contentment slowly rolls through you.  Maternal pride wells up unbidden - these things are a part of you now, and keeping them fed feels so good.

You relax in the afterglow, pondering just how you'll handle living with the constant desire, barely noticing the colony slinking off, freshly lubricated by your sexual fluids.  You drink into a lusty slumber, absently fingering [oneCock].

**You are infested, again!**[if (status.Infested)][else][do fx createStatusEffect("Infested", 0, 0, 0, 0)][do stat cor += 0][/if][if ((player.cor < 25))][do stat cor += 2][do stat cor = 25][/if]
