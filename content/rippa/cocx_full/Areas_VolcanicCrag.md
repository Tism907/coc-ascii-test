<<<PACK>>>
<<<SCENE>>>
---
id: "behemoth_scene.behemoth_menu"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "behemoth_scene.start_fight"}, {"label": "Talk", "goto": "behemoth_scene.talk_to_behemoth_menu"}, {"label": "Sex", "goto": "behemoth_scene.behemoth_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Get Cum", "goto": "behemoth_scene.get_cum", "if": "((flag.BEHEMOTH_TALKED_ABOUT_CUM > 0))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:19"
todo: 0
---


<<<SCENE>>>
---
id: "behemoth_scene.behemoth_intro"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "behemoth_scene.start_fight"}, {"label": "Talk", "goto": "behemoth_scene.talk_to_behemoth_menu"}, {"label": "Sex", "goto": "behemoth_scene.behemoth_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Get Cum", "goto": "behemoth_scene.get_cum", "if": "((flag.BEHEMOTH_TALKED_ABOUT_CUM > 0))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:30"
todo: 0
---
[if ((flag.MET_BEHEMOTH <= 0))]As you're exploring the infernal landscape, you are drawn to the sight of a creature you've never seen before: a muscular male bipedal purple-skinned horned creature with spikes on his back. You guess he is sentient as he's wearing a loincloth. Underneath his loincloth is a large cock and a duo of balls; you estimate his cock to be 18 inches long and 2½ inches thick, but it's hard for sure as his cock is flaccid. You estimate his balls to be three inches across. You approach the creature and he says to your surprise, "*Hello there. Not many even dared to approach me. Either it's me, or it's the landscape.*"

You introduce yourself, and the creature says, "*[name], eh? I'm the mighty Behemoth. It's good to see someone like you; I was so lonely. So what do you want?*" He smiles.[else]As you're exploring the infernal landscape, you spot the familiar purple-skinned creature. The behemoth approaches you with a smile and says, "*Hello again, [name]. So feeling up for fighting? Or want to have sex?*"[/if][do flag MET_BEHEMOTH += 1]

<<<SCENE>>>
---
id: "behemoth_scene.talk_to_behemoth_menu"
npc: "behemoth_scene"
image: "behemoth-talk"
gates: []
effects: []
choices: [{"label": "Yourself", "goto": "behemoth_scene.talk_about_yourself"}, {"label": "Behemoth", "goto": "behemoth_scene.talk_about_behemoth"}, {"label": "His Past", "goto": "behemoth_scene.talk_about_sad_story", "if": "((flag.BEHEMOTH_TALK_LEVEL >= 1))"}, {"label": "His Cum", "goto": "behemoth_scene.talk_about_his_cum", "if": "((fn(\"behemoth_scene.timesSexed\") >= 2))"}, {"label": "Children", "goto": "behemoth_scene.talk_about_his_children", "if": "((flag.BEHEMOTH_CHILDREN > 0))"}, {"label": "Back", "goto": "behemoth_scene.behemoth_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:44"
todo: 0
---
You ask the behemoth if he's willing to have a conversation with you. The behemoth says, "*Of course. What would you like to talk about?*"

<<<SCENE>>>
---
id: "behemoth_scene.talk_about_yourself"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:60"
todo: 0
---
You tell the behemoth about your origins, where you originally lived in, how you've come to be the champion of Ingnam and sent through the portal. 

"*Ingnam? That sounds like a nice place. I used to live in another world too and like you, I've gone to this world through a portal.*"[if ((flag.FACTORY_SHUTDOWN > 0))]

You tell the behemoth about how you've managed to shut down the factory. [if ((flag.FACTORY_SHUTDOWN == 1))]"*Wow, you're quite the hero! I'm glad you've managed to save Marae,*" he smiles.[else][if ((flag.FACTORY_SHUTDOWN == 2))]"*Don't you think you should have shut down the factory properly? You've only managed to worsen the corruption,*" he says with a bit of worried look.[/if][/if][/if][if ((flag.DEFEATED_ZETAZ > 0))]

You tell the behemoth about how you've managed to find and defeat Zetaz, the original imp who tried to rape you in the first place after you've entered the portal. 

The behemoth remarks and says, "*That's great! I had a similar story. I had a rival who bullied and mocked me from my childhood. Years later, I've finally got my revenge on him and literally ripped him apart with my bare hands.*" Your jaws drop when he mentions being able to rip someone apart with his strength. He says, "*Yes, seriously. I actully did it. After that, I've had his meat.[if (flag.SILLY_MODE_ENABLE_FLAG)] Besides, I wouldn't want to traumatize the player reading whatever we're saying or make the player squick.[/if]*" [if (flag.SILLY_MODE_ENABLE_FLAG)]Did he just break the fourth wall?[/if][/if][if ((flag.LETHICE_DEFEATED > 0))]

Next, You tell the behemoth about how you've managed to get past the obstacles in Lethice's stronghold and eventually overthrow Lethice, the Queen of the Demons. 

The behemoth smiles and says, "*You have fulfilled your role as a Champion! I'm happy for you!*" [if ((player.armor == "LTHCARM"))]The behemoth looks at your strange lethicite armor. "*Wow, Lethice actually managed to harvest enough lethicite to make an armor? Clever use of lethicite. I notice it doesn't cover your groin,*" the Behemoth says. [if ((player.lowerGarment.name == "nothing"))]He blushes when he looks at your [if (hasCock())][cock] hanging freely from the opening[else]groin[/if].[/if][/if][/if][if ((flag.CORRUPTED_MARAE_KILLED > 0))]

Next, you tell the behemoth on how you've slain Marae, the corrupted goddess of Mareth. The behemoth drops his jaws at what you've done. "*You actually KILLED a goddess? Wow, that's quite an amazing feat for a mortal to defeat a deity. You're even stronger than I am! I normally fear the wrath of the gods but you're brave,*" he chuckles.[/if]

After chatting for a good while, you and the behemoth part ways and you return to your camp.

<<<SCENE>>>
---
id: "behemoth_scene.talk_about_behemoth"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:92"
todo: 1
---
You ask the behemoth about himself. What is he, exactly?

"*I don't have an actual name but everybody calls me Behemoth. We were a proud race known for incredible strength, feats, and contests. Here, let me show you something,*" the behemoth says and shows you the codex entry on behemoths.

"*I suggest you read the codex entry; it contains detailed information,*" the behemoth says.

You thank him for the codex entry. "*You're always welcome,*" the behemoth says with a smile. His face begins to shift from a happy to a sad look. "*Something wrong?*" you ask. The behemoth replies, "*Well... I had a rough past. I'd rather not talk about it for now. Why not come back later?*" You nod and wrap your arms around the behemoth, giving him a hug before you say farewell and make your way back to camp.[if ((flag.BEHEMOTH_TALK_LEVEL <= 1))][do flag BEHEMOTH_TALK_LEVEL += 1][/if]

<<<SCENE>>>
---
id: "behemoth_scene.talk_about_sad_story"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:102"
todo: 0
---
You ask the behemoth if he's willing to share his story.

"*All right, just come to my tent and we'll talk,*" the behemoth says as he escorts you to his tent and gestures for you to enter.

The behemoth sits on one of the chairs and invites you to take a seat. [if ((isBiped() || isGoo()))]You walk over to the vacant chair and sit on it so you're facing the behemoth.[else]Due to your irregular lower half, you move the chair aside and adjust your position so you're facing the behemoth.[/if]

The behemoth clears his throat and says, "*I had a great childhood. I get to watch my father participate into something called "Feats of Strength". I was just a year old back then but mind you, we reach maturity in two years, so I'd guess the equivalent to nine human years. It lasts three days and whoever had the most points get to become the tribe leader. My father emerged victorious in the Feat of Strength and became the leader of the tribe I lived in.*"

"*What's next?*" you ask.

"*When my second birthday comes, my father told me that I was meant to be sent through the portal. I was like "WHAT?", and my father claimed that should the sacrifice fail, my homeworld would be doomed. Of course, I don't believe that, but I got sent into the portal anyway and I couldn't come back. The portal wouldn't let me go back at all. For the first two weeks, I check up on the portal if it opens but to no avail. Luckily, before I got sent, I was given two hundred gems. So I spend some time exploring the realms of this world.*"

Okay, so he's an explorer. What sort of something interesting did he find?

"*I've met that Oni named Izumi in the high mountains. She claims to be the 'Font of All Strength' and while she's indeed strong, I'm even stronger! The duel lasted for quite some time, but I emerged victorious and in the end, I had sex with her. I'm quite relieved to find someone who's pure.*"[if ((statusv("TelAdre", 1) >= 1))]

You ask the behemoth if he ever visited Tel'Adre.

"*Of course. It's a really nice place and there is that hermaphrodite gray fox named Urta who usually hang out at "The Wet Bitch". I have no idea why the bar has such suggestive name. Anyways, I've made a stop at the bakery and tried out the delicious brownies. I've worked out at the gym; it's a pretty great place to hang out!*"[/if]

"*When I'm taking a stroll on the path to visit various regions, I've seen imps. All of them ran away from me except for one. I let the imp approach me, but I could see his face twisting into a grin, and he tried to force himself on me. It's a HUGE mistake for him. I punched him square in the chin, and he reeled back. But he got up and tried to force himself on me again, so I picked him up and ripped him with my strength. I let out a laugh like this,*" the behemoth laughs like a beast and says, "*I even took his skull to remind the imps to never mess with me.*" The behemoth gets up and grabs the imp skull and shows it to you and says, "*This is real. You can see the horns protruding from this skull.*" You look at the skull; it definitely looks and feels real. The behemoth gets up, puts the imp skull away and sits down.

"*Anything else?*" you ask.

"*This part is tragic. By the time I'm allowed to go back through the portal, I was horrified to find out what happened. My village... destroyed. My tribe... dead. The whole landscape is ravaged. I've spent time searching for survivors but to no avail. Not a trace of life. So I give my family a proper burial and packed up all my stuff before finally moving back to Mareth and locked away the portal,*" the behemoth says, tears leaking from his eyes.

This is quite sad. You wrap your arms around the behemoth and give him an assuring hug. He says, "*Thank you for comforting me. I needed some company anyways.*" You ask him if he has anything left.

"*I'm afraid that's pretty much my entire story, but I only hope to find someone who's pure and willing to bear children and start a new family,*" the behemoth says. You thank him for telling you the story. "*You're always welcome,*" the behemoth says with a smile. You give him a farewell and walk back to camp.[if ((flag.BEHEMOTH_TALK_LEVEL <= 2))][do flag BEHEMOTH_TALK_LEVEL += 1][/if]

<<<SCENE>>>
---
id: "behemoth_scene.talk_about_his_cum"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "behemoth_scene.get_cum"}, {"label": "No", "goto": "behemoth_scene.no_thanks"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:130"
todo: 0
---
You ask the behemoth about the properties of his cum and how he can cum that much.

"*My cum makes people stronger. Whenever I get the cum inside their bodies or people drink my cum, they gain a bit of strength and toughness. For the question about how I can cum that much, that's a natural for our race. In fact, we end up using our cum for sauce and for bathing. My balls may be three inches across, but I can definitely cum as much as I want to, up to two hundred litres!*" the behemoth says, "*Hey, want some of my cum? You'll get to bring it with you!*"

Seems like the behemoth is offering you his cum. Do you want it?[do flag BEHEMOTH_TALKED_ABOUT_CUM = 1]

<<<SCENE>>>
---
id: "behemoth_scene.talk_about_his_children"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:138"
todo: 0
---
You ask the behemoth how his son[if ((flag.BEHEMOTH_CHILDREN > 1))]s are[else] is[/if] doing.[if ((flag.BEHEMOTH_CHILDREN == 1))]

"*He's doing great*"[else]

"*They're doing great*"[/if], the behemoth says smilingly. You are happy to know that your family is going well and you're going to spend quality time.

PLACEHOLDER[do stat lust += -(20)]

<<<SCENE>>>
---
id: "behemoth_scene.get_cum"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:155"
todo: 0
---
You definitely want his cum! The behemoth smiles at you and says, "*I'll start.*" He moves his loincloth aside and begins stroking his cock to full mast.

The behemoth moans in pleasure as he squeezes his balls and jerks himself off with his hands. He yells, "*I'm going to cum! Get the bottle!*"

You pull out an empty bottle and points his cock towards the bottle opening. The behemoth finally reaches his orgasm as he cums, filling the bottle entirely, and it overflows, the excessive cum spilling all over the thirsty earth. The behemoth eventually finishes orgasming and says, "*If you ever need more, feel free to ask.*" [do fx takeItem("BHMTCUM")]

<<<SCENE>>>
---
id: "behemoth_scene.no_thanks"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:162"
todo: 0
---
You politely decline the offer. "*All right. Just come back anytime, okay?*" the behemoth says. You say your goodbye to the behemoth and make your way back to your camp.

<<<SCENE>>>
---
id: "behemoth_scene.start_fight"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:169"
todo: 0
---
You tell him that you're here to fight. "*All right! Get ready,*" he says with a grin and claws raised.[if ((!(perk.FireAffinity) && !(perk.AffinityIgnis)))][do fx createStatusEffect("ConstantHeatConditions", 0, 0, 0, 0)][/if][do combat Behemoth]

<<<SCENE>>>
---
id: "behemoth_scene.win_against_behemoth"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "behemoth_scene.behemoth_sex_menu", "if": "((player.lust >= 33))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:177"
todo: 1
---
[if ((monster.hp <= 0))]The behemoth falls down on his knees, too badly beaten to continue fighting.[else]The behemoth falls down on his knees, too turned on to continue fighting.[/if]

"*You have managed to beat me. Nothing beats a good workout,*" he says.[if ((flag.BEHEMOTH_GEMS >= 5))][do flag BEHEMOTH_GEMS -= 5][/if]

<<<SCENE>>>
---
id: "behemoth_scene.lose_to_behemoth"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: "behemoth_scene.anal_catch_behemoth"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:195"
todo: 1
---
[do flag BEHEMOTH_GEMS += player.gems][do stat gems -= player.gems][if ((player.hp <= 0))]You collapse from your injuries.[else]You collapse from your overwhelming desires.[/if]

"*I win and you know what that means? I'll take some of your gems, and I get to fuck your ass. Don't you worry, I'll be gentle,*" he says with a grin. He takes [$ player.gems] gems from your pouch. "*I will give you some of your gems back should you beat me,*" he says.

<<<SCENE>>>
---
id: "behemoth_scene.give_birth_to_behemoth"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:211"
todo: 1
---
The pain in your womb is getting unbearable. You realize it's time for you to give birth to the behemoth! You make your way to the behemoth's tent in the volcanic crag to see the behemoth smiling at you.

"*I'll help you. Lay on my bed,*" the behemoth says[$ todo("player.clothedOrNaked(' as he assists you in removing your (")]. You lay on the bed and spread your [legs]. The labour is getting intense, but you know the behemoth is already excited.

"*Push,*" the behemoth instructs. That's your encouragement as you start pushing, taking deep breath between pushes. Eventually, your ordeal is over as the newborn behemoth finally comes out of your womb. "*You've done great!*" the behemoth says, smilingly.[do fx cuntChange(48, true, false, false, 0)][do flag BEHEMOTH_CHILDREN += 1][if ((flag.BEHEMOTH_CHILDREN == 1))]

"*Look at that. Our first child. I'm finally happy to finally have a family! You're now a mother,*" the behemoth says. You smile at him, and you spend some time breastfeeding your newborn.[do flag BEHEMOTH_CHILD_1_BIRTH_DAY = time.days][else][if ((flag.BEHEMOTH_CHILDREN == 2))]

"*My second child! Now my first son won't be lonely!*" the behemoth says smilingly. [do flag BEHEMOTH_CHILD_2_BIRTH_DAY = time.days][else][if ((flag.BEHEMOTH_CHILDREN == 3))]

"*My third child! I think I have enough children, thank you. I love you,*" the behemoth says smilingly as he gives you a kiss.[do flag BEHEMOTH_CHILD_3_BIRTH_DAY = time.days][/if][/if][/if]

You rest for a while and breastfeed your newborn. Eventually, you know you should return to your camp. "*I'll take good care of him,*" the behemoth says. You give him a goodbye and walk back to your camp.

<<<SCENE>>>
---
id: "behemoth_scene.behemoth_sex_menu"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: [{"label": "Anal Fuck", "goto": "behemoth_scene.anal_pitch_behemoth", "if": "((cockThatFits(72) >= 0))"}, {"label": "GetAnalFucked", "goto": "behemoth_scene.anal_catch_behemoth"}, {"label": "GetVagFucked", "goto": "behemoth_scene.vag_catch_behemoth", "if": "(hasVagina())"}, {"label": "Suck His Cock", "goto": "behemoth_scene.suck_that_big_cock"}, {"label": "Cum Bath", "goto": "behemoth_scene.have_a_cum_bath_literally", "if": "((fn(\"behemoth_scene.timesSexed\") >= 3))"}, {"label": "Watersports", "goto": "behemoth_scene.watersports_with_behemoth", "if": "((flag.WATERSPORTS_ENABLED > 0)) && ((fn(\"behemoth_scene.timesSexed\") >= 3))"}, {"label": "Get Pollinated", "goto": "unique_sex_scenes.alraune_get_pollinated_scene", "if": "(isAlraune())"}, {"label": "Never mind", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:235"
todo: 0
---
You tell the behemoth that you're here to have sex with him. He looks at you and says, "*I'm game. What would you like to do?*"

<<<SCENE>>>
---
id: "behemoth_scene.anal_pitch_behemoth"
npc: "behemoth_scene"
image: "behemoth-anal-pitch"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:258"
todo: 1
---
You tell the behemoth that you're going to take him from behind. "*All right, let's get this started,*" he says. [$ todo("player.clothedOrNaked('The two of you strip yourselves naked")]The behemoth removes his loincloth, revealing his large cock.

"*Bend over,*" you instruct the behemoth with a smirk. He gives you a nod as he gets down into a doggy position.

You give his butt-cheeks a gentle caress[if ((player.cor >= 30))] followed by a sudden spank, which causes him to yelp in surprise[else] to assure him that you're going to be gentle.[/if].

He lifts his spiked tail to give you a good look at his entire backside. You spit on your hands and apply the saliva all over your [$ desc('cock', cockThatFits(72))] to get it well-lubricated.

The behemoth clenches his teeth in preparation for what's coming. You slowly sink your entire [$ desc('cock', cockThatFits(72))] into his tight rear entrance. By god, he's tight! "*What are you waiting for? Fuck my ass!*" He demands with a grin.

That's all the encouragement you need. You grunt with pleasure as his sphincter clamps down on your [$ desc('cock', cockThatFits(72))]. You pound his ass, slowly but surely. His cock hardens to full erection, indicating that he's definitely enjoying being penetrated.

"*Yes! I love it when you fuck my ass like that,*" he cries with pleasure as precum leaks from his cock. You reach over to caress his pecs and belly and slowly rub them. You swear you can hear him purr.

Eventually, you can hold back no more. You let out a scream in pleasure as you unload right into his bowels[if ((cumQ() < 250))][else][if (((cumQ() >= 250) && (cumQ() < 1000)))], filling it completely[else][if ((cumQ() >= 1000))], filling it completely and stuffing his stomach[/if][/if][/if].The behemoth shoots huge torrents of cum, far more than his balls could possibly hold. You watch him cumming and cumming, never seeming to stop. He does stop and by the time he finished cumming, he has created quite the pool! With the two of you exhausted from the ordeal, you lay on top of him and rest for a while.

You give him a kiss on one of his cheeks and let him know that you'll be going. "*See you later,*" the behemoth says with a smile on his face. You redress and leave back to your camp.[do fx orgasm()][do flag BEHEMOTH_ANAL_PITCH += 1][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.anal_catch_behemoth"
npc: "behemoth_scene"
image: "behemoth-anal-catch"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:282"
todo: 5
---
[if (((player.hp <= 0) || (player.lust >= maxOverLust())))]You have no choice but to accept the fact that the behemoth is going to penetrate you anally. He looks at you with a grin and says, "*Go on, strip for me. I want to see your wonderful butt, [if (gender() != 2)]dude[else]chick[/if].*"

[else]You definitely want that [if (flag.SILLY_MODE_ENABLE_FLAG)]dig bick[else]big dick[/if] in your [ass]. [/if][$ todo("player.clothedOrNaked('You strip out of your (armor) until y")]You present your naked body and more importantly, your [butt] to the behemoth. He shifts his loincloth aside to expose his large pecker and says excitedly, "*Now that's some wonderful butt-cheeks you've got there! I'll go gentle on you and make sure you enjoy the experience.*"[if (isBiped())]

You get down on all fours[else][if (isTaur())]

You adjust your pose so your [butt] is at the right height[else][if (isNaga())]

You shift your body and tail until your [ass] is accessible[else][if (isGoo())]

You shift your gooey body[/if][/if][/if][/if] and prepare for whatever he has in store for you. The behemoth walks to you and caress your [butt] gently. He walks around you and sticks his manhood into your mouth. He smiles and says, "*I need them lubed up. I want you to suck it good!*"

You have no choice; you're going to coat his length in saliva. After all, he needs a good lubricant so you can take his monster cock. You can already taste the precum, but the behemoth pulls his cock out of your mouth. "*That'll do. I'm going to start now,*" he says as he gets behind you.

You clench your teeth and ready for whatever's coming. You feel the tip of his cock entering your backdoor. As time passes, more and more of his length slides into your [ass].[do fx buttChange(45, true, true, true)][if ((todo("player.looseness(false)") == 0))]"*Gods, that's tight! It's a good thing you've been saving your virginity for me,*" The behemoth says with a smile.[/if][if ((todo("player.looseness(false)") < 3))] It takes a bit of effort for him to slide his cock inside due to your tightness.[else] He easily slides his entire length into your [ass].[/if]

Even though his cock is large, you don't feel any sign of discomfort. The behemoth slides his cock back and forth with your [ass] clamping down. [if (hasCock())]Your [if ((cockTotal() == 1))]cock[else]cocks[/if] springs to full erectness and precum leaks from your [cocks]. [/if][if ((hasCock() && hasVagina()))]At the same time, [/if][if (hasVagina())][if (hasCock())]femspunk[else]Femspunk[/if] leaks from your [vagina].[/if]

"*I'm going to pace up a bit,*" the behemoth announces. He gradually increases his thrusting pace. With each thrust, you moan in pleasure and enjoy every moment of being fucked. [if ((flag.BEHEMOTH_ANAL_CATCH <= 0))]He says, "*I'm sure you've never known about how much a behemoth can cum. In fact, I'm capable of producing a lot of cum, far beyond what a minotaur can produce. Or even that fox-herm in Tel'Adre! Don't let the size of my balls deceive you,*" he says with a chuckle. You recall his balls being three inches in length.[/if]

It seems take forever but all good things must come to an end. "*I'm going to cum!*" The behemoth announces. With a cry of pleasure and glee, he unleashes a huge amount of cum into your bowels. His cum surges through your intestines and up to your belly. By the gods, you feel so full! You look down to notice that your belly definitely got swollen. [do fx refillHunger(70, false)]His orgasm triggers yours too.

[if (hasCock())]You cum, [if ((cumQ() < 50))]shooting small ropes of jism all over the ground.[else][if (((cumQ() >= 50) && (cumQ() < 250)))]shooting ropes of jism all over the ground.[else][if (((cumQ() >= 250) && (cumQ() < 500)))]shooting jets of cum all over the ground, forming a small puddle.[else][if (((cumQ() >= 500) && (cumQ() < 2500)))]shooting torrents of cum all over the ground, forming a medium puddle of your seed.[else]shooting waves after waves of your seed that never seem to end. A large puddle of cum forms after you eventually stop cumming.[/if][/if][/if][/if][/if][if ((hasCock() && hasVagina()))]At the same time, [/if][if (hasVagina())][if ((todo("player.averageVaginalWetness()") < 4))][if (hasCock())]femspunk[else]Femspunk[/if] bursts from your [vagina] and seeps down your [legs].[else][if (hasCock())]femspunk[else]Femspunk[/if] gushes from your [vagina] and splashes onto the ground.[/if][/if][if ((gender() == 0))]Your entire body rocks from the overwhelming pleasure.[/if] You finally recover from your orgasmic high and fall down, exhausted. The behemoth finally slides his cock out of your cum-stuffed [ass] and lays next to you. "*It feels great to have someone to fuck,*" the behemoth says.

He lays on top of you, and the two of you rest for a while. You wake up some time later, and you give the behemoth a kiss on one of his cheeks and let him know that you'll be going. "*See you later,*" the behemoth says with a smile on his face. You [$ todo("player.clothedOrNaked('redress and ')")]walk back to your camp, oddly feeling a bit better.[do fx orgasm()][do fx slimeFeed()][do fx HPChange((maxHP() / 4), false)][do flag BEHEMOTH_ANAL_CATCH += 1][do stat str += 0.5][do stat tou += 0.5][do fx HPChange((50 + (maxHP() / 5)), false)][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.vag_catch_behemoth"
npc: "behemoth_scene"
image: "behemoth-vag-catch"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:339"
todo: 4
---
You definitely want that [if (flag.SILLY_MODE_ENABLE_FLAG)]dig bick[else]big dick[/if] in your [vagina]. [$ todo("player.clothedOrNaked('You strip out of your (armor) until y")]You present your naked body and more importantly, your [vagina] to the behemoth.  You notice that his erection is tenting under his loincloth. He shifts it aside to expose his large pecker and says excitedly, "*Now that's some wonderful pussy you've got there! I'll go gentle on you and make sure you enjoy the experience.*"

The behemoth guides you to his bed and instructs you to lie down on the bed, which you follow obediently. You spread your [legs] to expose your womanhood[if (hasCock())] and manhood[/if]. The Behemoth gives you a smile and slowly slides his long, prehensile tongue into your muff. "*Gotta loosen you up first. Learned that the hard way with those goblins. Poor gals never stood a chance.*" Ecstasy floods your system as he licks your [pussy]. Behemoth’s rough tongue slowly inches its way in, rubbing in all your pleasure spots. You end up cumming when the tongue forces it way into your womb. Behemoth slowly stands up and removes his femcum covered tongue out of your [pussy]. He licks his lips and says, "*Delicious... that should do it. Now for the main course.*" Behemoth holds his massive cock in his hand and positions it right outside your vagina. You can’t take it anymore and yell "*Stop teasing me and fuck me with your ginormous cock already!*" That was all the motivation Behemoth needed. In one quick stroke he penetrates your cooter and pushes it in all the way to your womb.[do fx cuntChange(45, true, true)][if (todo("player.hasVirginVagina()"))]

"*I'm so glad you've saved your virginity for me. By the time people reached the endgame levels, none of them are virgin,*" the behemoth says with a smile. [/if]

The Behemoth starts to piston inside and out of your [pussy] and picks up the pace gradually. [if ((flag.BEHEMOTH_CHILDREN <= 0))]"*I want to be a father someday. If I could start a family, that would be great,*" the Behemoth says. [/if]

His cock feels great in your [vagina]! His cock feels great in your cooter! You continue to moan and groan in pleasure as the Behemoth continues to pound away with cervix-breaking force. Your [chest] keeps rocking back and forth[if (isLactating())], spilling milk[/if].Your eyes widen as the behemoth announces, "*Got to cum!*" and unleashes his full torrents of cum right into your womb. Your womb is assaulted by Behemoth’s hot jizz. Overflowing with pleasure, you hook your legs together behind Behemoth while he fills you up. By Marae, how much is he cumming? You're already stuffed with your belly bulging forwards as if you were 9 months, and he’s still not stopping. Gradually the amount pouring in slows down and when Behemoth finally pull out his cock, all the excessive cum spills out of your cunt. [if (hasCock())]Your [cock] shoots ropes of jism at the Behemoth.[/if]

Spent, the behemoth lays next to you and says, "*I love you, [if (gender() != 2)]dude[else]chick[/if].[if ((flag.BEHEMOTH_VAGINAL_CATCH == 0))] If you ever get pregnant, I want to let you know that pregnancy lasts **two months**. My cum won't fertilize your womb if you're not pure enough.[/if]*" You smile at him while rubbing your cum-filled belly and fall into a nice nap.

**Some time later...**

You wake up from your nap refreshed and invigorated and give the Behemoth a kiss before you [$ todo("player.clothedOrNaked('redress yourself in your (armor), and")]make your way back to your camp.[do fx orgasm()][do fx slimeFeed()][if (((flag.BEHEMOTH_CHILDREN < 3) && (player.cor < (25 + player.corruptionTolerance))))][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BEHEMOTH", "INCUBATION_BEHEMOTH", ((50 + (flag.BEHEMOTH_CHILDREN * 15)) + player.cor))][/if][/if][do flag BEHEMOTH_VAGINAL_CATCH += 1][do stat str += 0.5][do stat tou += 0.5][do fx HPChange((50 + (maxHP() / 5)), false)][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.suck_that_big_cock"
npc: "behemoth_scene"
image: "behemoth-blowjob"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:372"
todo: 2
---
Your eyes draw near the big bulge in his loincloth, and you lick your lips as if you're hungry. [if (status.LustyTongue)]Your body tingles with arousal as your [$ todo("tongueDescript()")] makes contact with your lips. [do stat lust += 30][/if]The behemoth looks at you with a grin and says, "*See something you want, [name]?*" You give him a nod and smile.

You move his loincloth aside to reveal his monster cock. Now that's a [if (flag.SILLY_MODE_ENABLE_FLAG)]dig bick[else]big dick[/if]! Time for a little foreplay; you stroke his cock, and the behemoth lets out a moan. "*I love it when you do this! It gets my dick really nice and hard,*" he says. You give his balls a caress and swirl your finger around his cockhead. Precum leaks from his cock.

Satisfied with the precum leaking, you slowly slide his cock into your mouth, trying to suppress your gag reflex. His cock slides in inch by inch until it reaches the back of your mouth. "*Whoa, ease up, [if (gender() != 2)]boy[else]girl[/if]. I don't want you to choke on my cock. You know you don't have to swallow my entire cock length,*" he says with a smile.

Your [$ todo("tongueDescript()")] swirls around his cock, and you bob your head up and down eagerly; the behemoth lets out a purr and moan happily as you're giving his cock a good sucking.

You continue to suck his meaty cock until the behemoth announces, "*Gonna cum! Prepare to get stuffed!*" Your eyes widen as cum erupts from his cock and into your mouth. You have no choice but to swallow the delicious behemoth cum, and you lose count after the tenth jet of cum. Your belly practically inflates with cum.[do fx refillHunger(40)][do fx sexReward("cum", "Lips")]

The behemoth pulls his cock out of your mouth, and the rest of the cum spills all over the earth. With his orgasm eventually coming to an end, the behemoth looks at you with your swollen belly. "*I really stuffed you, didn't I? At least you won't have to eat for a bit,*" he chuckles. You tell him that yes, he did stuff you with cum!

You lay next to him and rest for an hour before you say your goodbyes to the behemoth and walk back to your camp.[do flag BEHEMOTH_COCK_SUCKED += 1][do stat str += 0.5][do stat tou += 0.5][do stat lust += 30][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.have_a_cum_bath_literally"
npc: "behemoth_scene"
image: "behemoth-cum-bath"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:397"
todo: 1
---
The behemoth looks at you and says, "*Really? You want a cum bath? [if ((flag.BEHEMOTH_CUM_BATH <= 0))]You're in luck as I can make a cum bath, literally! Yes, a literal cum bath. Don't let the size of my balls fool you; I can cum much higher than what you think my balls can hold.[else]No problem, I'm going to give you another cum bath.[/if]*"[if ((flag.BEHEMOTH_CUM_BATH <= 0))]

You are already eager for a literal cum bath! [if (flag.SILLY_MODE_ENABLE_FLAG)]There has never been a literal cum bath in this game! [/if]You are curious to what it actually feels like.[/if]

"*Come to my tent, I have something,*" the behemoth says. You give him a nod and [if ((isGoo() || isNaga()))]slither[else]walk[/if] with him all the way to his tent. [if ((flag.BEHEMOTH_CUM_BATH <= 0))]The tent is fairly large and looks like several people could comfortably sleep in there.[/if] The behemoth gestures for you to enter, and you enter along with him.[if ((flag.BEHEMOTH_TENT <= 0))]

The tent is nicely decorated with a bed at one corner with an end table beside it. A bookshelf holds various books, implying that the behemoth is actually an intelligent race, capable of reading and writing. At another corner is a chair, and a table where the behemoth would sit and eat or study.

What catches your eye the most is the empty metal basin at the center that looks like it could hold two people. "*Do you like my tent?*" The behemoth asks. You tell him that yes, you like his tent. He smiles at you and gives you thanks. [do flag BEHEMOTH_TENT = 1][/if]

[if ((player.armor == "GOOARMR"))]Valeria pours from your armor before you remove your armor[else]You remove your [armor][/if], put it into a neat pile on his bed and [if ((isGoo() || isNaga()))]slither[else]walk[/if] over to the basin. "*This is where I will cum into. Get into basin, and I'll take care from there,*" the behemoth instructs.

You get into the basin as told and watch the behemoth moves his loincloth aside to reveal his huge prick. He smiles at you and says, "*I'm going to start now. You can help by caressing my balls to make me reach orgasm faster.*" He begins stroking his cock, and you reach over to caress his 3-inch balls. In no time at all, his cock springs to full erection, already leaking precum. Fantasies and thoughts fill the behemoth's mind, and he masturbates in earnest.

Eventually, he can hold back no more. "*Can't hold back! Gotta cum,*" he announces as he finally unleashes huge torrents of cum into the basin. It seems to never end, and the basin is being filled with cum up to your neck. You sit back and relax as the behemoth finishes cumming, cock still dripping with semen. He removes his loincloth and places it next to your [armor].

"*I'm going to join,*" he says. He steps into the cum-filled basin and reclines back. With the [if ((player.armor == "GOOARMR"))]three[else]two[/if] of you now having a literal cum bath, you relax for some time. [if ((flag.BEHEMOTH_CUM_BATH <= 0))]You never knew having a literal cum bath felt so good![/if]

The behemoth moves over to kiss you, and you let out a deep groan and moan as his tongue probes the inside of your mouth. He retracts back and says, "*I love you.*" [if ((player.armor == "GOOARMR"))]Valeria says, "*Thanks for the fluids!*"[/if]

You caress his cheeks and recline back...

**One hour later...**

You get out of the cum-filled basin and [if (isGoo())]absorb the cum into your gooey body[else]shake the excessive cum off[/if] before [$ todo("player.clothedOrNaked('getting yourself re-dressed into your")] rustle the behemoth's hair.  "*See you later. Come back anytime for more fun,*" the behemoth says. You give him a final kiss before you make your way back to camp, already feeling a lot better.[do flag BEHEMOTH_CUM_BATH += 1][do fx HPChange((maxHP() / 2), false)][do fx fatigue(-(50))][if ((player.armor == "GOOARMR"))][do flag VALERIA_FLUIDS += round(100)][if ((flag.VALERIA_FLUIDS > 100))][do flag VALERIA_FLUIDS = 100][/if][/if][do stat str += 0.5][do stat tou += 0.5][do stat lust += 30][do fx slimeFeed()][do fx stopExploring()][if (combat.active)][do goto @camp][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.watersports_with_behemoth"
npc: "behemoth_scene"
image: "behemoth-watersports"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:433"
todo: 1
---
"*You want to do some watersports with me? Of course,*" the behemoth chuckles, "*just follow me to my tent.*"

You follow the behemoth all the way to his tent, he gestures for you to enter, and you enter along with him.[if ((flag.BEHEMOTH_TENT <= 0))]

The tent is nicely decorated with a bed at one corner with an end table beside it. A bookshelf holds various books, implying that the behemoth is actually an intelligent race, capable of reading and writing. At another corner you see a chair and a table where the behemoth would sit and eat or study.

What catches your eye the most is the empty metal basin at the center that looks like it could hold two people. "*Do you like my tent?*" The behemoth asks. You tell him that yes, you like his tent. He smiles at you and gives thanks to you. [do flag BEHEMOTH_TENT = 1][/if][do flag BEHEMOTH_WATERSPORTS += 1]

The behemoth grabs the bucket nearby and says, "*Let's get started.*" He moves his loincloth aside and lowers the bucket so his cock goes over the rim, pointing towards the inside of the bucket. Stream of urine flows from his cock into the bucket.[if (isTaur())]

Unfortunately, you have to wait until the behemoth finishes peeing. Having a tauric body surely puts you at a disadvantage.

The behemoth is aware of your body type, sighs and says "*I guess it's not a good idea being a 'taur. We could have peed together. Oh well, I'll just finish up and let you release the pressure.*"

He eventually finishes peeing, and the bucket is filled three-quarter-way with urine before he sets the bucket under your rear legs.[if (hasCock())]

Fortunately, having a cock really helps. The behemoth holds the bucket under your [cock], and you finally release the pressure into the bucket[else][if (hasVagina())]

Being a female centaur, this is getting tricky. The behemoth says, "*Fortunately, I DO read books, and I've learned about the anatomy some time ago. I can help you.*" He holds up the bucket so you can release the urine from your [vagina] into the bucket[else]

Despite your genderlessness, you know you can still release. The behemoth holds up the bucket and you open the floodgates[/if][/if], your urine mingling with the behemoth's.

Unfortunately, by the time you finish peeing, there isn't pretty much anything else to do. "*I'm sorry but I'm not really interested in centaurs. I don't really hate centaurs; I just find it a bit awkward. But you're always welcome to come back,*" the behemoth says.[else]

You join him in filling the bucket with warm yellow liquid. You [$ todo("player.clothedOrNakedLower(player.armor == armors.LTHCARM &&")][if (hasCock())]aim your [$ desc('cock', biggestCockIndex())] into the bucket and let out a pressure as your urine mingles with the behemoth's.[else][if ((hasVagina() && !(hasCock())))]move over the bucket and let out the pressure as your urine mingles with the behemoth's.[else]move over the bucket and let out the pressure despite your genderlessness as your urine mingles with the behemoth's.[/if][/if]

"*I love you,*" the behemoth says with a smile. You smile back at him, and you eventually finish peeing. The behemoth is still peeing, and the bucket is more than halfway full of mixed urine.

"*Don't go yet!*" he chuckles. You watch as the bucket is being filled nearly to the brim with urine. Fortunately, the urine stream does get thinner and stops as the behemoth finishes peeing. He sets the urine-filled bucket down, walks over to you and gives your [chest] a good caress.

The behemoth gives you a lingering kiss on your [if ((fn("behemoth_scene.timesSexed") >= 5))]lips[else]cheeks[/if] before you make your way back to camp.[/if][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.watersports_bucket"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:449"
todo: 1
---
The behemoth grabs the bucket nearby and says, "*Let's get started.*" He moves his loincloth aside and lowers the bucket so his cock goes over the rim, pointing towards the inside of the bucket. Stream of urine flows from his cock into the bucket.[if (isTaur())]

Unfortunately, you have to wait until the behemoth finishes peeing. Having a tauric body surely puts you at a disadvantage.

The behemoth is aware of your body type, sighs and says "*I guess it's not a good idea being a 'taur. We could have peed together. Oh well, I'll just finish up and let you release the pressure.*"

He eventually finishes peeing, and the bucket is filled three-quarter-way with urine before he sets the bucket under your rear legs.[if (hasCock())]

Fortunately, having a cock really helps. The behemoth holds the bucket under your [cock], and you finally release the pressure into the bucket[else][if (hasVagina())]

Being a female centaur, this is getting tricky. The behemoth says, "*Fortunately, I DO read books, and I've learned about the anatomy some time ago. I can help you.*" He holds up the bucket so you can release the urine from your [vagina] into the bucket[else]

Despite your genderlessness, you know you can still release. The behemoth holds up the bucket and you open the floodgates[/if][/if], your urine mingling with the behemoth's.

Unfortunately, by the time you finish peeing, there isn't pretty much anything else to do. "*I'm sorry but I'm not really interested in centaurs. I don't really hate centaurs; I just find it a bit awkward. But you're always welcome to come back,*" the behemoth says.[else]

You join him in filling the bucket with warm yellow liquid. You [$ todo("player.clothedOrNakedLower(player.armor == armors.LTHCARM &&")][if (hasCock())]aim your [$ desc('cock', biggestCockIndex())] into the bucket and let out a pressure as your urine mingles with the behemoth's.[else][if ((hasVagina() && !(hasCock())))]move over the bucket and let out the pressure as your urine mingles with the behemoth's.[else]move over the bucket and let out the pressure despite your genderlessness as your urine mingles with the behemoth's.[/if][/if]

"*I love you,*" the behemoth says with a smile. You smile back at him, and you eventually finish peeing. The behemoth is still peeing, and the bucket is more than halfway full of mixed urine.

"*Don't go yet!*" he chuckles. You watch as the bucket is being filled nearly to the brim with urine. Fortunately, the urine stream does get thinner and stops as the behemoth finishes peeing. He sets the urine-filled bucket down, walks over to you and gives your [chest] a good caress.

The behemoth gives you a lingering kiss on your [if ((fn("behemoth_scene.timesSexed") >= 5))]lips[else]cheeks[/if] before you make your way back to camp.[/if][if (combat.active)][do goto @camp][/if]

<<<SCENE>>>
---
id: "behemoth_scene.give_birth_to_behemoth__1"
npc: "behemoth_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/VolcanicCrag/BehemothScene.as:211"
todo: 1
---
The pain in your womb is getting unbearable. You realize it's time for you to give birth to the behemoth! You make your way to the behemoth's tent in the volcanic crag to see the behemoth smiling at you.

"*I'll help you. Lay on my bed,*" the behemoth says[$ todo("player.clothedOrNaked(' as he assists you in removing your (")]. You lay on the bed and spread your [legs]. The labour is getting intense, but you know the behemoth is already excited.

"*Push,*" the behemoth instructs. That's your encouragement as you start pushing, taking deep breath between pushes. Eventually, your ordeal is over as the newborn behemoth finally comes out of your womb. "*You've done great!*" the behemoth says, smilingly.[do fx cuntChange(48, true, false, false, 1)][do flag BEHEMOTH_CHILDREN += 1][if ((flag.BEHEMOTH_CHILDREN == 1))]

"*Look at that. Our first child. I'm finally happy to finally have a family! You're now a mother,*" the behemoth says. You smile at him, and you spend some time breastfeeding your newborn.[do flag BEHEMOTH_CHILD_1_BIRTH_DAY = time.days][else][if ((flag.BEHEMOTH_CHILDREN == 2))]

"*My second child! Now my first son won't be lonely!*" the behemoth says smilingly. [do flag BEHEMOTH_CHILD_2_BIRTH_DAY = time.days][else][if ((flag.BEHEMOTH_CHILDREN == 3))]

"*My third child! I think I have enough children, thank you. I love you,*" the behemoth says smilingly as he gives you a kiss.[do flag BEHEMOTH_CHILD_3_BIRTH_DAY = time.days][/if][/if][/if]

You rest for a while and breastfeed your newborn. Eventually, you know you should return to your camp. "*I'll take good care of him,*" the behemoth says. You give him a goodbye and walk back to your camp.
