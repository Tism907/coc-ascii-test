<<<PACK>>>
<<<SCENE>>>
---
id: "dining_halls.grab_a_bite2_eat"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: [{"label": "Fig Juice", "goto": "dining_halls.grab_a_bite2_eat__fig_juice"}, {"label": "Hunter's Stew", "goto": "dining_halls.grab_a_bite2_eat__hunt_stew"}, {"label": "Gardener's Salad", "goto": "dining_halls.grab_a_bite2_eat__garden_salad"}, {"label": "Leave", "goto": "dining_halls.grab_a_bite2_eat__leave_the_halls"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:14"
todo: 1
---
You walk toward the large hut, the smell of food is enticing as you draw closer to it.

[if ((roll("dining_halls.grab_a_bite2_eat#0:0", 10) == 1))]You notice a hooded troll [if (todo("TrollVillage.KaljiUnlocked"))]that you recognize him as Kal'ji[/if]walking with a fairly burly looking troll, something about the bigger troll’s expression catches your attention. He’s squirming and looks extremely uncomfortable. You wonder why he’s so upset but you don’t think twice about it.
[/if]You breach the halls and there are several trolls around, talking to each other and eating some food.

You are approached by a busgirl, "*Is there something you wanted to eat? A small donation of 8 gems is all we ask for to eat here*" She asks as she points you to the menu. "*Once you’ve ordered you may take a seat.*"

You glance over to the menu, considering your options.

<<<SCENE>>>
---
id: "dining_halls.random_chatter"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: [{"label": "Waitress", "goto": "kuru.kuru_dining"}, {"label": "Leave", "goto": "dining_halls.random_chatter__leave_the_halls2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:88"
todo: 7
---
You overhear some trolls talking around you as you eat your food.

[if ((roll("dining_halls.random_chatter#0:0", 6) == 0))]"*Did you hear? Yenza has her eyes on someone again… phew… after what happened to Zenji I don’t want t' know what she’s gonna do.*"

"*If Jabala didn’t step in I dunno what Yenza would be doing wit him now.*"
[else][if ((roll("dining_halls.random_chatter#0:1", 6) == 1))]"*De elders are talking about charging more ta eat here! Can ye believe it? Clothes cost enough as it is!*"

"*You are just poor as dirt. That’s why I pay for you to eat here with me.*"
[else][if ((roll("dining_halls.random_chatter#0:2", 6) == 2))]"*Oh, you like my new haircut? Yeah, I got into a mess while hunting, it was best to just get it cut again.*"

"*Just shave your head, I heard it’s a new trend for huntresses like you*"
[else][if ((roll("dining_halls.random_chatter#0:3", 6) == 3))] "*Did you see how big Halkano is getting? Jabala is one lucky lady for having someone big and good with their hands around like that.*"

"*How much now?*"
"*He’s like 700 pounds!*"
[else][if ((roll("dining_halls.random_chatter#0:4", 6) == 4))]"*There’s no flavor in dis hunt today… Ugh, we’re running out of salt these days…*"

"*Maybe if you ate something else once in a while you’d liven your palette.*"
[else][if ((roll("dining_halls.random_chatter#0:5", 6) == 5))][if (flag.SILLY_MODE_ENABLE_FLAG)]"*I used ta be a hunter like ya, then I took an arrow to the knee.*"

"*He hablado con el consejo, puedo matarte por decir eso.*"
[/if][/if][/if][/if][/if][/if][/if]Once you’ve finished your food you look around, there’s plenty of other trolls around, you consider if you want to talk to anyone.

<<<SCENE>>>
---
id: "dining_halls.grab_a_bite2_eat__fig_juice"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: []
next: "dining_halls.random_chatter"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:38"
todo: 4
---
You order a cup of Fig Juice and take your seat once your order has been recorded.

You sit down patiently as you take in your surroundings. [if (todo("TrollVillage.ZenjiFollowing"))] Zenji sits beside you, "*You know, my mother grows de best figs here. It’s been some time since I had any fig juice.*"
[/if]
Soon enough your juice arrives, you hold the polished wooden cup in your palms, it’s a rather large serving. You take a sip, the fig’s normally tart flavor is balanced by some sweetness. [if (todo("TrollVillage.ZenjiFollowing"))]You pass the juice to Zenji, he takes a large sip. "*Ah, dat’s de good stuff…*" He sighs as he gives you the rest of the juice.

[/if][do fx refillHunger((todo("TrollVillage.ZenjiFollowing") ? 9 : 18))]

<<<SCENE>>>
---
id: "dining_halls.grab_a_bite2_eat__hunt_stew"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: []
next: "dining_halls.random_chatter"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:51"
todo: 4
---
You order the Hunter’s stew and take your seat once your order has been recorded.

You sit down patiently as you take in your surroundings. [if (todo("TrollVillage.ZenjiFollowing"))]Zenji sits beside you, "*I’ve been on a few hunts before, de meat tastes better de sooner you eat it.*"
[/if]
Soon enough your food arrives, you look at the polished wooden plate, upon its surface is some cooked meat with some brown sauce over it, the sauce smells sweet and savory. You pick up your fork and cut into the meat, it’s tender enough to cut with just your fork. The meat is very juicy and savory, with hints of sweetness and saltiness. [if (todo("TrollVillage.ZenjiFollowing"))]You pass your fork to Zenji as he takes a large bite, "*De Hunter’s stew were always my favorite ta eat when Fatha gave me some gems ta spend here.*" He states as he passes the fork back to you.

[/if][do fx refillHunger((todo("TrollVillage.ZenjiFollowing") ? 13 : 26))]

<<<SCENE>>>
---
id: "dining_halls.grab_a_bite2_eat__garden_salad"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: []
next: "dining_halls.random_chatter"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:64"
todo: 4
---
You order the Gardener’s Salad and take your seat once your order has been recorded.

You sit down patiently as you take in your surroundings. [if (todo("TrollVillage.ZenjiFollowing"))]Zenji sits beside you, "*Motha said ta always eat ya greens ta grow big and strong… Father really took dat to de next level…*"
[/if]
Soon enough your salad arrives, you look down at the polished wooden plate, upon its surface are several greens and a few fruits and vegetables. You’re given a side of dressing to coat your salad in. The dressing smells sweet, salty, and slightly cheesy. You dig your fork into the salad after coating your food in the dressing. You take a bite, the salad is nice on its own, but the dressing gives it the added flavor it needs. [if (todo("TrollVillage.ZenjiFollowing"))]You pass your fork to Zenji as he takes a forkful of salad, "</i>Fatha would sometimes finish all of de sauce and leave de rest of de salad ta mom,</i>" Zenji chuckles softly, "*She would get so mad dat he didn’t finish the salad.*" He says as he passes the fork back to you.

[/if][do fx refillHunger((todo("TrollVillage.ZenjiFollowing") ? 10 : 20))]

<<<SCENE>>>
---
id: "dining_halls.grab_a_bite2_eat__leave_the_halls"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: []
next: "troll_village.enter_the_village"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:32"
todo: 0
---
You decide you are not hungry, you apologize to the waitress as you take your leave

<<<SCENE>>>
---
id: "dining_halls.random_chatter__leave_the_halls2"
npc: "dining_halls"
image: null
gates: []
effects: []
choices: []
next: "troll_village.enter_the_village"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/DiningHalls.as:148"
todo: 0
---
You decide that you’ve spent enough time in the dining hall and take your leave.

<<<SCENE>>>
---
id: "elder_store_hut.elder_shops"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Snacks", "goto": "elder_store_hut.the_elder_snacks"}, {"label": "Weapons", "goto": "elder_store_hut.the_elder_weapons"}, {"label": "Armour", "goto": "elder_store_hut.the_elder_armours"}, {"label": "Return", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:17"
todo: 1
---
You decide to approach the Elder’s hut, it’s very large, tall, and probably contains many different things inside. The entrance is wide and lacks a door, signaling that anyone is welcome to enter, but the guard near the entrance also enforces a sense of security.
[if (todo("TrollVillage.ZenjiFollowing"))]Zenji speaks up, "*The Elder’s hut is really just a place where people trade goods, nobody really has anyting to say to the elders. It’s not like dey want to, anyway.*"
[/if]As you enter the hut you see a handful of people about. Not just trolls, but a few lizans, chameleons and other races besides trolls are trading underneath the hut. The stands contain fairly mundane general goods and supplies needed for daily life. Past all the stands is a door where you can only assume the Elders reside.

As you examine the market stalls, you eye over all the different options from what you have to buy. A few guards guard the entry to the door further in the back. You don’t have anything to talk about with them, anyway.

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_snacks"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Troll Fig", "goto": "elder_store_hut.the_elder_snacks__food_store_troll"}, {"label": "TrollMix", "goto": "elder_store_hut.the_elder_snacks__food_store_troll"}, {"label": "Aji de Aji", "goto": "elder_store_hut.the_elder_snacks__food_store_troll"}, {"label": "Dulce Morada", "goto": "elder_store_hut.the_elder_snacks__food_store_troll"}, {"label": "Return", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:37"
todo: 0
---
You decide to approach the stand filled with different assortments of wrapped snacks.

You browse the assortments of food each item has a label as you take your time deciding on what you should take for the road.

The man behind the counter speaks up, "*¿Buscando algo de comer? Todo aquí sólo cuesta 6 gems.*"

6 gems for any of the listed items, seems reasonable.

<<<SCENE>>>
---
id: "elder_store_hut.items_consumed"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:64"
todo: 3
---
[if ((0 == "AjidAji"))]You open the small packet before eating the soft, yellow peppers with the provided sauce. It’s not too spicy, and the taste is fairly pleasant. The sauce accentuates the flavor while giving it a faint nuttiness.

Your tongue still sizzles softly, you feel like your fire-based spells will be more powerful for some time.
[do fx refillHunger(18)][else][if ((0 == "D.Morada"))]You open the small piece of paper to see the piece of purple candy. As you examine it, it’d almost look like a gem itself with the shape it was molded into. Finally, you bring it to your mouth. The taste is sweet with a very mild flavor.
[if (flag.SILLY_MODE_ENABLE_FLAG)]It’s DEFINITELY not grape. You consider whether or not that was supposed to be a scam or not.[/if]You hold it in your mouth as it slowly dissolves, it’ll be gone in a few minutes.

You can feel a small sense of power within you as if mana flows through you with more ease.
[if (((roll("elder_store_hut.items_consumed#2:0", 4) < 4) && (player.ballSize >= 1)))]You feel your balls churn slightly, it’s apparent your cum production has increased.[/if][do fx refillHunger(10)][/if][/if]

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_weapons"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Simple Spear", "goto": "elder_store_hut.the_elder_weapons__weapon_store_troll"}, {"label": "Guard's Spear", "goto": "elder_store_hut.the_elder_weapons__weapon_store_troll"}, {"label": "Simple Staff", "goto": "elder_store_hut.the_elder_weapons__weapon_store_troll"}, {"label": "Dagger", "goto": "elder_store_hut.the_elder_weapons__weapon_store_troll"}, {"label": "Return", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:90"
todo: 0
---
You approach the stand with an assortment of weapons in large barrels, displayed to any onlookers.

The troll eyes you warily as you look at the options. You consider what you want to buy. The prices for the items are conveniently listed on the barrels.

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_armours"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Studded Leather", "goto": "elder_store_hut.the_elder_armours__armour_store_troll"}, {"label": "Heavy Leather", "goto": "elder_store_hut.the_elder_armours__armour_store_troll"}, {"label": "Fur Clothing", "goto": "elder_store_hut.the_elder_armours__armour_store_troll"}, {"label": "Buckler", "goto": "elder_store_hut.the_elder_armours__armour_store_troll"}, {"label": "Return", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:145"
todo: 0
---
You approach the stand with an assortment of different armors and clothing. You eye the many options as you consider what you want to buy.

The troll attending the stand says nothing as she stares vacantly into the distance.

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_snacks__food_store_troll"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: []
next: "elder_store_hut.the_elder_snacks"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:53"
todo: 2
---
[do stat gems -= 6]You ask for a [$ todo("item.longName")] as you fork over 6 gems to the troll.

"*¡Muchas gracias!"* he replies as he gives you [$ todo("item.longName")]
[do fx takeItem("item")]

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_weapons__weapon_store_troll"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@ext:buyIt"}, {"label": "No", "goto": "@ext:nope"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:103"
todo: 5
---
You examine the [$ todo("item2.name")], the troll looks at you, "That will be [$ 40] gems." She states.
Do you buy it?

<<<SCENE>>>
---
id: "elder_store_hut.the_elder_armours__armour_store_troll"
npc: "elder_store_hut"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@ext:buyIt"}, {"label": "No", "goto": "@ext:nope"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/ElderStoreHut.as:157"
todo: 5
---
You examine the [$ todo("item2.name")], the troll slowly shifts her gaze to you, "[$ 50]" She states.
Do you buy it?

<<<SCENE>>>
---
id: "halkano.talks_with_halkano"
npc: "halkano"
image: null
gates: []
effects: []
choices: [{"label": "Spitroast", "goto": "halkano.halkano_spitroast", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") != 0) && !(todo(\"TrollVillage.HalkanoUnlocked\"))))) && (todo(\"TrollVillage.ZenjiFollowing\"))) && ((player.lib >= 85)))"}, {"label": "No", "goto": "halkano.talks_with_halkano__deny_this_time", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") != 0) && !(todo(\"TrollVillage.HalkanoUnlocked\"))))) && (todo(\"TrollVillage.ZenjiFollowing\"))) && ((player.lib >= 85)))"}, {"label": "Himself", "goto": "halkano.halkano_self_intro", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") != 0) && !(todo(\"TrollVillage.HalkanoUnlocked\"))))) && !(todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "The People", "goto": "halkano.halkano_locals", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") != 0) && !(todo(\"TrollVillage.HalkanoUnlocked\"))))) && !(todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "His Wife", "goto": "halkano.halkano_jabala", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") != 0) && !(todo(\"TrollVillage.HalkanoUnlocked\"))))) && !(todo(\"TrollVillage.ZenjiFollowing\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:15"
todo: 4
---
[if (((todo("TrollVillage.ZenjiVillageStage") != 0) && !(todo("TrollVillage.HalkanoUnlocked"))))]Your gaze roams around until you decide to approach the rather burly and stout troll sitting down by himself. He is dressed in nothing but some pants. He is easily one of the tallest trolls you’ve seen so far. As you get in closer the big troll doesn’t seem to notice you as he eats a salad slowly. Once you’re closer he finally glances toward you.

You politely greet yourself, telling him that you’re new here and just wanted to meet the people.

He gives a nonchalant nod, "*Well… Sit down, why don’tcha? It’s easier on de legs dat way. Least it is for a big guy like me.*"

You sit down beside him, noting the slight lisp he has. He shifts around slightly to face you. His ashen green eyes carefully inspect you, almost as if he were looking for something to use against you.

He takes in a slow breath, "*It’s been a while since anyone has really talked ta me I guess… ever since… well. Tings have been a little rough, but I get by with my wife.*" He stirs his fork within his salad, there’s a brief moment of silence between the two of you. "*Well, why don’t I introduce myself? I am Halkano,*" he states as he holds out his massive, calloused hand toward you.

You shake his hand in response, his grip strong and firm as you tell him your name.

"*Nice ta meetcha, [name],*" he replies. "*I’d like ta stay and chat, but… Speaking about ma wife, I just remembered dere’s someting I need ta get going back to,*" he states before quickly shoveling the rest of the salad into his mouth, getting up and exiting the building.

Seeing that there’s not much left to do now, you decide to exit the dining hall.
[do goto @camp][else][if (todo("TrollVillage.ZenjiFollowing"))]Your gaze roams around to Zenji’s father, he’s sitting alone by himself.[if ((player.lib >= 85))]
Such a burly, muscled hunk, it’s a shame that he’s not expressing himself more openly. Maybe you could convince him to have some fun right here with you and Zenji, after all, with the effect that you have on Zenji you doubt he’d be against the idea.

Zenji is already aroused by being near your presence, "*[name]...*" He mumbles with a deep sniff, "I know dat look you’re giving my fatha… You wanna get down wit him too, don’tcha?"

You want to, but a thought crosses your mind, do you want to right now?
[else] You ask Zenji if he would mind giving his father some company.
"*Not at all, [name]. I’m sure my fatha has plenty ta talk about, he just chooses not to.*"[do goto halkano.talks_with_halkano__deny_this_time][/if][else]You decide to approach Halkano once you’re finished with your food. He notices you as you approach him and waves his hulking arm in a friendly gesture.

"*[name]. It’s good ta see ya again!*" He exclaims, holding out his hand to shake yours. You politely shake his hand in return as you side beside him.

"*I didn’t have much of a chance ta talk de last time I met’cha, why don’t we get ta know each other a little more. Did ya have anything specific ta talk about?*"

You think for a moment, what do you want to talk about exactly anyway.
[/if][/if]

<<<SCENE>>>
---
id: "halkano.halkano_no_zenji"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:78"
todo: 1
---
Your gaze roams around until you decide to approach the rather burly and stout troll sitting down by himself. He is dressed in nothing but some pants. He is easily one of the tallest trolls you’ve seen so far. As you get in closer the big troll doesn’t seem to notice you as he eats a salad slowly. Once you’re closer he finally glances toward you.

You politely greet yourself, telling him that you’re new here and just wanted to meet the people.

He gives a nonchalant nod, "*Well… Sit down, why don’tcha? It’s easier on de legs dat way. Least it is for a big guy like me.*"

You sit down beside him, noting the slight lisp he has. He shifts around slightly to face you. His ashen green eyes carefully inspect you, almost as if he were looking for something to use against you.

He takes in a slow breath, "*It’s been a while since anyone has really talked ta me I guess… ever since… well. Tings have been a little rough, but I get by with my wife.*" He stirs his fork within his salad, there’s a brief moment of silence between the two of you. "*Well, why don’t I introduce myself? I am Halkano,*" he states as he holds out his massive, calloused hand toward you.

You shake his hand in response, his grip strong and firm as you tell him your name.

"*Nice ta meetcha, [name],*" he replies. "*I’d like ta stay and chat, but… Speaking about ma wife, I just remembered dere’s someting I need ta get going back to,*" he states before quickly shoveling the rest of the salad into his mouth, getting up and exiting the building.

Seeing that there’s not much left to do now, you decide to exit the dining hall.

<<<SCENE>>>
---
id: "halkano.halkano_self_intro"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:98"
todo: 1
---
You tell Halkano that you wanted to get to know more about him, who he is, and what he does, does he enjoy his time here?
Halkano thinks for a moment, "*It’s well, I do my best ta keep my wife happy… and well… I tink I did a little too good of a job at dat…*" He gives an infatuated sigh. "*Yeah... *" His dopey expression shifts to dismay, "*It was because my son left us, I can’t say for sure why, or what caused it, but I loved him with everyting I had to give, my heart, my soul…*"
[if (todo("sceneHunter.married('Zenji')"))], "*Tanks ta you though, Zenji is back and I’m honored ta call you family.*"
[/if]"*Aside from dat though,*" He sighs, "*I am a carpenter, I like what I do and I’m good at it. Good wit my hands, years and years of practice and hard work does pay off.*"
Halkano bites his lip softly, "</i>Hmm, I guess I’m not really used ta talking dis much, nobody really talks ta me besides my wife anyway.</i>" He gives you a firm pat on the shoulder, "*Good talk, [name]. Bye.*"

He packs up his things and leaves as you say your farewells. You decide to exit the dining hall since there’s nothing left for you at this time now

<<<SCENE>>>
---
id: "halkano.halkano_locals"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:112"
todo: 0
---
You tell Halkano that you wanted to get to know more about the people of the village. After all, he must work with them to some degree, right?

Halkano shrugs, "*Tings have just been quiet lately. Wit all de tings going on right now, I get de feeling dat dey’re almost intimidated by how big I am. Dey know dat I’ve been going through some rough times and I guess dey just didn’t wanna poke de bear.*"

His gaze averts as he rolls his head around, popping his joints. "*But… Before dat even, nobody talked ta me, I just neva had anyting ta talk about really. At least, noting I wanna talk about ta anyone but ma wife. De two of us are close, so very close to one another. It’s a long story on how we met… Oh, Jabala…*" He sighs wistfully. "I can talk about dat another time. Just go out and talk to de people yourself. Most trolls are nice ta talk to, dey won’t bite."

Halkano finishes his food, "*Well, I best get going home now, it was nice chatting wit ya. [name]." He gets up and leaves with all of his belongings. With nothing left to do, you exit the dining hall for now.*

<<<SCENE>>>
---
id: "halkano.halkano_jabala"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:124"
todo: 0
---
You wanted Halkano to tell you more about his wife, after all, he appears to be extremely fond of her.

Halkano blushes softly, "*Mhmm…*" He sighs, taking in an exaggerated pause. "*She really is someting, so strong and determined, always willing to express how she feels and ready ta do what she wants when she wants it. Marae knows how much I may try ta resist her charm, but she’s an unstoppable force of love and compassion. She also knows me too well.*"

"*I still remember de first time we met, 21 years ago…*" he enthuses. "*I was only 20 at de time, she would be 23. I may not have been as strong as I am now, in fact, I was very soft. She wanted me to build her a garden so she could work on someting personal, being a farmer she liked working wit de greens, but she also wanted someting more personal. When I got dere, she wanted a hands-on approach wit what she wanted me to do. She was very specific and driven, everyting had ta be perfect, and I had no qualms wit doing my job de best way I could. But as she worked next ta me, well… I know de ladies are told ta keep deir emotions to demselves unless it’s fa someone special ta dem… I guess I was special ta her. Dat scent, de smell, so distinct, so enthralling. I got to work, and it was not on de garden. We did finish de garden together, and well… We got along well. Nearly a year later we had our first child together, we loved him with all our hearts as well.*"

Halkano blushes harder now. "*I… I need ta go now, bye.*"

He adjusts himself before standing up and leaving a little food on the table... It's as if he's hiding something within his pants. Once he’s gone you decide to leave the dining hall for the time being.

<<<SCENE>>>
---
id: "halkano.halkano_spitroast"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:138"
todo: 1
---
You tell Zenji that you want to be pinned between him and his father, you want both of them inside you, one way or the other.

Zenji gives you a sultry lick of appreciation across your cheek. "*I was hoping you’d say dat.*"

The two of you approach Halkano, as you near he gives a gentle wave, but a look of concern smears across his face as the two of you grow near. He sniffs the air intently, "Dat smell… Zenji… [name]... What… What are de two of you planning..?"

He sniffs the air intently again, obviously aroused by your presence. His gaze averts from you as he grows increasingly flustered.

"So dad…" Zenji smirks, "*How about ya get ta know [name] on a… personal level wit me..?*"

Halkano gives a worried grin, "*Zenji… is dis really what [name] has done ta ya..? Is dis de effect dey have on you..?*"

"*It’s all good, dad. I love [name]. They’ve only helped me discover who I am. Now I want ta share dem wit you, right here, right now.*"

Halkano chuckles nervously, but you can already see him beginning to sport an erection.

He shakes his head, smirking softly, "*Why not, you seem so insistent, is dis whatchu want, [name].*"

You assure him that you want to be taken between the two of them.

Zenji doesn’t even bother surveying his surroundings as he strips himself from his loincloth, revealing his raging erection. "*I’ve been waiting for dis…*" he growls.

You take a glance around, there are not many people in the diner, around 5 people including the waitress is in the room currently.
[if (todo("player.isNaked()"))]Since you’re already naked, you press your rear against Zenji, ready to be sandwiched between two hunks.

[else]You remove your clothes before pressing your rear against Zenji, ready to be sandwiched between two hunks.

[/if]Zenji holds you tightly by your waist, keeping you held firmly within his grasp. [if ((player.tallness < 48))]He is so much taller than you that your feet don’t even reach the ground as you’re suspended in the air at the mercy of his strong arms.

[/if]You can feel Zenji’s length prod at your behind as Halkano approaches your face, removing his pants and unveiling his massive length. It’s about 14 inches long and 2.5 inches wide. It would seem that Zenji did not inherit his father’s size. [if ((statusv("ZenjiModificationsList", 3) >= 15))]Not that it’s an issue given you’ve fixed that problem.[/if]
He rests his dick across your face, prodding at your lips. "*Looks like you’ve trained dem a lot for dis,*" he chuckles.

"*Dey wanted dis, who am I ta deny dem of what dey want, right? Besides, dis was their idea anyway.*" Zenji replies.

You reach your hand up to Halkano, guiding his length to your lips, licking the tip of his dick.

Zenji prods at your backdoor, sliding his length between your cheeks. He slavers onto his shaft, lubricating himself for you as he coats his length in his drool. Once he’s sufficiently slicked, he drives himself into your rear.

[if ((analCapacity() < 7))]His lengthy shaft presses its way deep inside of your tight anus, you feel yourself stretch over his considerable manhood.

[else][if ((analCapacity() < 55))]His lengthy shaft presses into you, you can feel him accommodating your ass as he presses further and further with each thrust

[else]His lengthy shaft presses into you, you can feel him press into your roomy backside as he pushes deeper into you with each thrust.

[/if][/if]Having your backdoor and mouth filled by two massive hunks is pure bliss. You can feel Zenji lean over you as you look up. Zenji forcefully grabs Halkano by his chest tuft, dragging him closer to himself. Halkano grunts slightly in shock and mild protest as he allows his son to drag him closer. Zenji carefully navigates through their tusks as he brings his mouth to his father’s.

"*Zenji…*" Halkano mutters, but Zenji only gives him a quiet growl in response. He locks his lips with his father, rubbing his beard against him. Zenji gives a low moan as he makes out with his dad. Halkano growls quietly in pleasure as well as he sinks into his son’s advance.

[if (flag.SILLY_MODE_ENABLE_FLAG)]You hear someone in the distance shout toward you.

"*Wait a minute... You don't have pants on? Are you guys fucking?! Are you serious?! Right in front of my salad?!*"

You see the waitress entering the room out of the corner of your eye. She takes a long pause, staring directly at the three of you.

She takes a deep sigh, "*You know what? I don’t get paid enough for this. That is not my job.*" She mutters before leaving.

[/if]You feel drops of precum emerge from the tip of Halkano’s manhood, the salty, savory taste tingles your taste buds as he thrusts into you. You wrap your arm around Halkano for support, doing your best to fit more of his length into your mouth as you suck him off to the best of your abilities.

It’s so difficult to concentrate on anything as Zenji is simultaneously fucking your brains out. You clench your sphincter around his length, his girthy cock presses deeper into your backdoor, filling you so deliciously, you lose control of yourself as you’re completely held by the two of them.

You gag slightly as Halkano pushes his entire length down your throat, his meaty cock now dripping pre directly down your stomach. You can hear the two of them growl above you. You moan softly, turned on by their overwhelming presence, their enthralling musk, their soft gentle fur, their massive, muscular bodies are both yours.

Eventually, Halkano breaks the kiss from his son, turning his attention back to you. He grabs the back of your head, forcefully pulling you over his cock, bobbing your head up and down his length for you. Zenji doesn’t give you a break either, gripping onto your hips tighter, pulling you closer to him with each powerful thrust.

You can’t take it anymore, you can feel your orgasm hit like electricity through your body. You clamp your ass around Zenji’s girth and desperately suck onto Halkano’s throbbing erection. [if (hasCock())]Your dick shoots several ropes of cum onto the ground beneath you.[/if][if (hasVagina())] Your vagina joins in on the fun as well, girlcum dripping down past your lips.[/if]You moan in pleasure as you can feel both of their dicks pulsate within you, ready to cum as well.
Halkano is first to reach his climax. He howls loudly, growling with his deep, gravelly voice as waves of cum are poured directly down your throat. The warmth of his seed fills your stomach like soft, warm love. You gag slightly, coughing up a little cum as it’s just too much for you to swallow in a single breath. His grip on your head loosens as he holds onto you gently.

It doesn’t take Zenji long to cum either, he howls with pleasure, gripping onto you tightly as he thrusts his length as deep as he can go into you. He presses his hips against your body, plunging himself deep into you. He grips onto you, making sure you don’t escape, making sure that you take in every last drop he has to offer and none of it spills out of you. Your stomach distends slightly by the copious amounts of cum he unloads into you.

Soon Zenji slides out, drooling cum from your anus as Halkano retracts from you as well.

Halkano sighs, "*Dat… wow… Zenji… I didn’t know your lover was so good at dis…*"

Zenji grins softly, scratching the back of his head softly, "*You really are someting else, aren't you, [name]?*"

You’re at a loss of words, still unable to think straight while in the presence of your lover’s embrace. Zenji maintains his grasp on you, keeping you supported with his strong arms.

"*I tink we overdid it just a little bit, but we should do dis again.*" Zenji replies, "*Come on [name], let me take ya home ta get cleaned up.*"

Halkano chuckles to himself, "*I’ll leave an extra tip fa de waitress for de mess.*"

Zenji carries you home to help you clean up, making sure that nothing is forgotten at the diner before leaving.
[do fx refillHunger(100)]

<<<SCENE>>>
---
id: "halkano.halkano_appearance"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "jabala.jabala_halkano_talk"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:240"
todo: 0
---
He is an 8’6" tall male troll with a massive, portly build and ashen green fur. His face is chiseled and handsome, as many trolls are. His short, trimmed hair is grey and neatly combed. His face is symmetrical with deep-set almond eyes. He has a bushy, murky green beard that covers his entire jaw. Two tusks protrude from his mouth, each about 10 inches long.

His body is very muscular with considerable heft. His bare chest is chunky and beefy, almost invitingly comfortable with his soft fur. He is currently only wearing fur pants that cover his lower body and legs, held up by a silky sash. He has the average features you’d expect on a male troll. Toned and muscular arms and legs, each supporting 4 fingers or toes. A fuzzy tail, about 3 feet long, as well as fur covering his entire body.

Halkano gives a polite smile as you eye him up and down.

<<<SCENE>>>
---
id: "halkano.j_halkano_sex_scenes"
npc: "halkano"
image: null
gates: []
effects: []
choices: [{"label": "Blow Him", "goto": "halkano.j_halkano_sex_scenes__halkano_blown"}, {"label": "Ride Anal", "goto": "halkano.j_halkano_sex_scenes__halkano_anal"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:250"
todo: 1
---
You ask Halkano if he’s willing to get a little intimate with you. Such a strong, handsome troll deserves to have some fun once in a while.

Halkanao’s brow narrows, "*Are… are ya really asking ta get down wit a married man?*"

You tell him as long as he’s okay with it.

"*I dunno…*" Halkano responds nervously

You shout to the backyard where Jabala is tending to her plants carefully. You ask if it’s okay to spend some quality alone time with her husband.

"*Stay safe!*" You hear Jabala shout back reflexively, obviously not paying attention.

Halkano still seems nervous about disgracing his faith. You assure him that it’s fine, in this world, it could be far worse. At least you’re not an evil demon.

Halkano relaxes slightly, "*Well… she seemed okay wit it… Shall we go to de bedroom..?*"

Halkano holds out his massive hand, you take his grasp as he guides you to the bedroom.

Once the two of you are inside he sheepishly removes his pants, unveiling all 14 inches of his uncut, meaty troll girth. It’s about 2 and a half inches wide as well.

"*I’ve… I’ve neva done dis wit anyone else but my wife before… What makes you tink I’m so special..?*"


[if (!(todo("player.isNaked()")))]"You begin to undress, making sure that nothing is concealed from him.[/if]You tell him that a handsome lad such as himself deserves some appreciation and you wanted to be able to show you how much you appreciate his presence. [(pc has clothes) Your clothes fall to the floor with a soft thud.] You approach him with a coy smile, encroaching on his personal space.
Halkano blushes, still nervous. "*Well…*"

You press your body against his burly figure, bringing a hand up to his lips and silencing him softly. You gently push him back until he falls back onto his bed, he’s lying down as you straddle him.
[if (hasVagina())]Halkano speaks softly, still blushing "*Please, [name]... I… No vaginal stuff… I… I can’t do dat to my wife...*"[/if]You consider what you want to do with him.

<<<SCENE>>>
---
id: "halkano.talks_with_halkano__deny_this_time"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:52"
todo: 0
---
The two of you walk over to Halkano, his face lights up when he notices the two of you approach. He waves his arm welcomingly, Zenji gives a casual wave back in response.

"*Ah, [name], Zenji! Good ta see da two of you again,*" he exclaims, happy to have company.

 "*How are da two lovebirds doing? I hope Zenji is treating you right,*" he chortles.

Zenji blushes softly as he gives you a coy grin, "*I do my best, don’t I, [name]?*" he replies, stroking the top of your head gently.

Halkano speaks up, "*It’s such a blessing ta know dat my son is with someone dat cares about him as much as I have. After all, I would be lyin’ if I said de two of you didn’t look great together. Tell me, is all well back at your place? I hope tings are alright outside of de village.*"

Zenji shrugs, rubbing his beard with his strong hands, "*It can be difficult sometimes, but I protect [name]. Making sure nothing happens ta dem during de night… Well, noting dat’s outta my control at least.*" He replies with a wink toward you. "*But it is well. Our love makes us strong, we will always pull through de horrors of de outside.*"

Halkano gives the two of you a soft smile, "*Glad ta hear da two of you are happy.*"

The two of you exchange stories about the time you spend together, Halkano listens intently, but after a moment he stretches, popping his joints loudly.

"*It was nice catching up wit da two of you, but I best get going now. Goodbye.*" Halkano stands up, taking all of his belongings with him.

Zenji turns to you, "*Let’s get outta here den, sound good, [name]?*"

You agree and leave the dining hall with your lover.

<<<SCENE>>>
---
id: "halkano.j_halkano_sex_scenes__halkano_blown"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:290"
todo: 0
---
You decide a little reward is in order for such a hunk. You slide off of his body and kneel at the side of the bed where his strong legs are resting against the bed, feet still on the ground.

He spreads his legs aside for you, giving you a chance to get closer to his rising erection. He sits up and gives you a worried glance.

"*Oh… You… Ya just wanted ta service me dis time…*"

You smile at him as you bring yourself closer to his shaft, already at full mast. You reach your hand toward the base of his length, gently cupping his hefty balls. He has considerable heft to himself, virile as you’ve come to expect from trolls.

You bring your tongue to the tip of his mouth as your other hand gently slides around the base of his length.

Halkano moans softly and you’re met with a steady stream of precum leaking from the tip of his length. The salty taste of his seed instills you with purpose as you carry on with servicing him. You wrap your tongue beneath his foreskin, lapping up around his sensitive head as you coax more pre onto your tongue.

Halkano growls contentedly, "*So good… How are you so good…*"

You move your tongue to the underside of his head as you press your lips at his tip. You bob your head down, inching more of his girthy erection into your mouth as you try to blow his entire length.

You force more of his length into you as Halkano growls softly in satisfaction. He shifts his hand to the back of your head, softly pushing you into his crotch as you bury your face deeper down his length. His legs shift around as well, brushing against you, almost trying to keep you trapped between him, but they don’t close around you.

He presses your head down with a firm push as you manage to swallow the entirety of his girth, his precum now dripping directly down your throat.

"*Mmm…*" he growls, "*Getting... closer... Keep going...*"

As if you had any other options. You circle your tongue around his length, trying to coat every inch of his massive length with your mouth as you gently suck on him with more force. You feel his girth begin to convulse, twitching and pulsing within your throat, ready to burst at any given moment.

Halkano moans loudly, bucking into you as he cums, shooting waves of his seed directly into your stomach. He growls again as his body begins to relax as he continuously cums into your awaiting stomach.

You lap up his cum contentedly, making sure that not a single drop escapes you. You feel so full after the event, Halkano is still virile as ever.

He gently pats the top of your head, "*Dat… Dat was really good, [name]... I… Uh, tanks… You really should leave now though…*"

You pack up your things and leave following his wishes, but not before he gives you a brief hug in his warm embrace.
[do fx refillHunger(100)]

<<<SCENE>>>
---
id: "halkano.j_halkano_sex_scenes__halkano_anal"
npc: "halkano"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Halkano.as:327"
todo: 0
---
Given your position over him, you tell him that you’re gonna take him for a ride.

Halkano shifts, slightly discomforted beneath you. He brings his legs onto the bed, lying propped up against the head of the bed, depressing the mattress slightly with his considerable weight.

You bring your hand down to his girth, he’s already leaking precum at the thought of penetrating your backdoor.

"*[name]... Please… please put it in…*" he begs, reaching his dense hand toward his length, rubbing his pre over himself, lubing up for you.

You hover over his backdoor, teasing the tip of his length with your behind.

Halkano grabs onto your hips with his firm hands, pulling you down onto him. You gasp slightly in surprise, but he’s needy for you now.
[if ((analCapacity() < 7))]His lengthy shaft presses its way deep inside of your tight backdoor, you feel yourself stretch over his massive manhood.
[else][if ((analCapacity() < 55))]His lengthy shaft presses into you, you can feel him accommodating your ass as he presses further and further with each thrust
[else]His lengthy shaft presses into you, you can feel him press into your roomy backside as he presses deeper into you with each thrust.
[/if][/if]You moan softly as he clutches onto your waist, pulling you up and down his girthy pecker. He bucks into you, trying to fit more of his length into your backdoor as you bounce atop him.

You can feel the warmth of his pre seep into your rear, lubricating your further and allowing his shaft to slide into you with ease. Halkano begins growling softly, getting closer to his climax.

You can feel yourself getting closer to the edge as well, being pushed into further pleasure by the occasional twitch of his massive length being buried deeper into your hole.

You moan in pleasure, leaning down over him, pressing your body against his burly torso. You hold onto him tightly as he continues pounding away at you.

Your body is pressed against the soothing warmth of his fur and you can feel yourself getting closer. You cry in pleasure as your orgasm hits. 
[if (hasVagina())]Girlcum leaks from your vagina, spilling out past your lips and onto him.
[/if][if (hasCock())]Your erection twitches before finally cumming, spraying jizz all over his chest.
[/if]Halkano growls louder, clutching onto you tightly as he cums. Jets of his warm seed shoot into your back door. You clench your sphincter over his throbbing girth, trying to milk him of everything he has to offer you. His orgasm is aggressive, you couldn’t hope to take all the cum he has to offer.

Halkano slowly relaxes as you relax atop him. "*Dat… I… You really are someting, I still don’t know what you see in me dat’s so special.*"

You smile at him in response, he’s just a very attractive dad.

Halkano blushes softly. After a moment of respite together he helps clean you up.

Once you’re cleaned you take your things and exit the hut. Halkano still seems a little nervous around you.

<<<SCENE>>>
---
id: "jabala.meet_the_parents"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:13"
todo: 2
---
Zenji grabs your hand, "*Follow me [name], dere’s… dere’s something I need to do first…*"

Zenji gently, but hurriedly drags you along toward a hut. Zenji takes a deep breath before knocking on the wooden door.

A short, older female troll pushes the door aside. She is about 6’8" wearing a fur cloak and pants, her long, lime hair drapes down to her hips. Her tusks are a lot shorter than most trolls you’ve seen, barely over an inch past her lips. She staggers back slightly after seeing Zenji.

Zenji speaks up, "*It's me again, and-*"

She leaps forward to hug him, "*Oh, Zinny, my little Zinny... I was so worried when you left, you never said anything to me!*" She begins crying, "*I thought something bad might’ve happened to you!*" She lets go of him and Zenji wipes her tears away. "*Your father must know that you’re back!*" She turns around before hollering, "*Halkano! There’s someone here that needs to talk to you, right now!*" She turns around toward you, "*You must be his friend! I’ll be sure to get to know you soon.*"

"*Oh, Jabala…*" A gruff voice replies, "*You say dat everyone needs ta talk ta me right now…*" A large, beefy troll approaches he is easily 8’ as he is just shorter than the ceiling, clad only in fur pants, he is scratching his beard. He gasps audibly upon seeing Zenji. "*Zenji..! I-It’s you!*"

Zenji gives a small chuckle, "*Wow… dad, it’s good ta see you again… you’ve gotten much bigger since I left.*"

"*I’m just glad ya are back.*" He consoles, hugging Zenji.

Halkano chuckles once he breaks the embrace, "*When you left without saying anyting… your mother couldn’t take it…*" He places his large hand on her shoulder, causing her to blush softly, "*I did my best ta cheer her up, and… I decided dat I wanted ta be more for her. I worked on myself tirelessly. I did it for ya mother, but it also helped me deal with losing you, my very son, as well...*" Halkano gently pulls Jabala closer to him as she blushes harder, leaning into his dense fur. "*I’m just glad ya are back.*"

Jabala speaks up, "*Come, come, we have so much to talk about, and you can introduce us to your new friend you have here!*" Jabala leads you to the interior as you follow behind Zenji.

Zenji speaks up, "*Mom… Dad… dis is [name], dey’re… dey’re my soul mate, my lover, my one and only...*"

Halkano’s eyes widen tremendously and Jabala gasps, "*Even after... *" Jabala mutters, "*Oh, It’s a pleasure to meet you, [name]! You two will have the cutest grandchildren for me!*"

Halkano chuckles softly, "*Good on ya, Zenji. Welcome to de family, [name].*"

There’s a small couch for you and Zenji to sit on as Halkano is seemingly too big for it now. Halkano seats himself on a sturdy seat as Jabala rests on his lap.

Zenji spends some time talking about how the two of you met as he catches up with his parents.

[if ((flag.ZENJI_KIDS != 0))]Zenji mentions that he’s already had children with you.

Jabala’s face illuminates as she leaps off Halkano’s lap, "*Oh, Zenji! I am so proud of you, really need to bring them here one day.*"

"*Now, now, Jabala,*" Halkano interjects.  "*Dey’re just babies if anyting we have ta visit dem because it’s too dangerous ta carry babies outside of de village.*"

Jabala pouts before returning to Halkano’s lap, giving an exasperated sigh, "*Well, I’m sure [name] will be an excellent mother. Zenji knows what it’s like ta have one.*"

Zenji blushes softly as he forces out some laughter. You caress his face lovingly to reassure him as he rests his face in your palm for a moment.

[/if]You spend nearly an hour talking with them before you decide it’s best to call it for now and return to your camp with Zenji.

Jabala speaks up, "*I understand, I’m sure you have very important things to take care of.*"

"*Take care of Zenji for us, [name]. Marae knows how careless he can get sometimes.*" Halkano teased as the two of you leave.

**Jabala’s hut added to the troll village!**

<<<SCENE>>>
---
id: "jabala.jabala_dining"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "Herself", "goto": "jabala.jabala_dining__jabala_self_intro", "if": "(((!(todo(\"TrollVillage.ZenjiBerated\"))) && !((!(todo(\"TrollVillage.ZenjiFollowing\")) && !(todo(\"TrollVillage.JabalaUnlocked\"))))) && (!(todo(\"TrollVillage.ZenjiFollowing\"))))"}, {"label": "The People", "goto": "jabala.jabala_dining__jabala_gossip", "if": "(((!(todo(\"TrollVillage.ZenjiBerated\"))) && !((!(todo(\"TrollVillage.ZenjiFollowing\")) && !(todo(\"TrollVillage.JabalaUnlocked\"))))) && (!(todo(\"TrollVillage.ZenjiFollowing\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:48"
todo: 5
---
[if (todo("TrollVillage.ZenjiBerated"))]You decide to approach Jabala, but before you get too close she notices you and stands up.

"*You think this is a game? Toying with my sweet little boy? Stay away from my family!*" she cries.
[do goto dining_halls.grab_a_bite2_eat][else][if ((!(todo("TrollVillage.ZenjiFollowing")) && !(todo("TrollVillage.JabalaUnlocked"))))]Your gaze roams around until you decide to approach the small troll with long braided hair sitting by herself. She seems very tomboyish in appearance, clad in a simple farmers outfit with a straw hat adorned around her crown. Her svelte body is considerably smaller than almost any troll you’ve seen so far, but she’s still at least 6 feet tall. As you get closer you notice that she’s drinking the fig juice, she sets the cup down as her attention turns toward you.

"Oh? Have I seen you around here before?. You don’t look like the others. What’s your name?"

You tell her your name

"My name is Jabala, it’s nice to meet you, [name]. I’d love to stay and chat, but… I must get going…" She spends a moment thinking to herself. "Why don’t we meet up later? You can meet me at my house if I’m there, it’s on the eastern side of the village, the porch has plenty of colorful flowers, you can’t miss it!"

She dismisses herself and waves goodbye.

Once she’s gone you figure that you can go outside and perhaps check on the other activities around the village
**Jabala’s Hut has been added to the troll village!**
[do goto @camp][else][if (!(todo("TrollVillage.ZenjiFollowing")))]Your gaze roams around until you decide to approach Jabala. Deciding that you want to talk to her again, you decide to approach her.

She is currently staring off into the distance, unaware of her surroundings as her half-full cup of juice rests beside her.

Once you approach, her eyes zone in before shifting to meet your gaze. "*Oh, [name]! I didn’t notice you there. It’s good to see you, how's everything going?*"

You assure her that things could be worse.

"*Oh, well, I hope things will turn out for the best around you. Come, sit, was there something you wanted to talk about?*"
[else]Your gaze shifts around before spotting Jabala sitting by herself in the diner. You ask Zenji if he wants to meet up with his mother.

Zenji grasps onto your hand. "*Sure, dat sounds nice, [name]. The three of us can have a chat together.*" 

He guides you to his mother, she’s looking off into the distance, not noticing your approach.

"¡*Hola mamá*!" Zenji greets, cheerfully.

"*Oh, Zenji!*" Jabala responds, eyes widening to focus on her surroundings once more as she faces the two of you. "*[name]! It’s good to see the two of you! Come! Come! I hope everything’s been well.*"

Zenji nods, "*It’s been just great, I love [name] wit all my heart, and I’m sure dey feel de same.*"

Jabala smiles, "*That’s wonderful, glad you two are happy together. You two remind me so much about myself when I was your age. I was dumbstruck, couldn’t even separate myself from Halkano, spent every night together...*" Her gaze sets off into the distance again.

Zenji blushes, "*¡Mamá!*"

"*Oh.. Did I get carried away again..? What time is it..? I had best get going now. It was a pleasure to meet up with the two of you again!*"

Jabala gives the two of you a hug before leaving.

"*Come, [name]. Let’s go, it was nice ta catch up wit her again, even if she gets lost in thought like always.*"

Zenji holds your hand as he leads you out of the diner.
[do goto troll_village.enter_the_village][/if][/if][/if]

<<<SCENE>>>
---
id: "jabala.jabala_home"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "Halkano", "goto": "jabala.jabala_halkano_talk", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && (!(todo(\"TrollVillage.ZenjiFollowing\"))))"}, {"label": "Jabala", "goto": "jabala.jabala_self_talk", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && (!(todo(\"TrollVillage.ZenjiFollowing\"))))"}, {"label": "Never mind", "goto": "jabala.jabala_home__jabala_nvm", "if": "((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && (!(todo(\"TrollVillage.ZenjiFollowing\"))))"}, {"label": "Money Troubles", "goto": "@ext:JabalaMoneyHelp", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && !(!(todo(\"TrollVillage.ZenjiFollowing\")))) && (todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "Love Advice", "goto": "@ext:JabalaLoveAdvice", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && !(!(todo(\"TrollVillage.ZenjiFollowing\")))) && (todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "Gossip", "goto": "@ext:JabalaGossip", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && !(!(todo(\"TrollVillage.ZenjiFollowing\")))) && (todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "Sex", "goto": "@ext:JabalaSexWZenji", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && !(!(todo(\"TrollVillage.ZenjiFollowing\")))) && (todo(\"TrollVillage.ZenjiFollowing\")))"}, {"label": "Leave", "goto": "@ext:JabalaSayonara", "if": "(((!(((todo(\"TrollVillage.ZenjiVillageStage\") == 4) && todo(\"TrollVillage.ZenjiFollowing\")))) && !(!(todo(\"TrollVillage.ZenjiFollowing\")))) && (todo(\"TrollVillage.ZenjiFollowing\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:204"
todo: 6
---
[if (((todo("TrollVillage.ZenjiVillageStage") == 4) && todo("TrollVillage.ZenjiFollowing")))]Zenji knocks on the door to the hut.

You hear light footsteps approach as Jabala moves the door aside.

"*Zinny! It’s good to see you again.*" Jabala takes a long look at Zenji’s expression, "*Is something wrong..? It looks like you’ve been through a lot.*"

"*You could say dat…*" Zenji responds. "I’m just glad ta be here… It’s been a difficult couple of days… Can I speak ta dad..? It’s someting personal, you should stay and talk ta [name], keep dem company. </i>"

Jabala nods her head, " *Sure thing, Dad is in the garden out back. *"

" *Gracias mamá, te quiero. *" Zenji replies before leaving you alone with Jabala.

Jabala gestures for you to sit down on the couch beside her. Once Zenji is outside she speaks up. "*I saw what happened at the diner earlier… Everyone did… Rough time..?*"

You tell Jabala that you’ve worked things out with Zenji and that he seems much better now.

Jabala smiles gently, "*That’s so sweet, [name]. Glad you’re there for my son, I know you mean the world to him, not only did he tell me, but I can see it in his eyes.*"

She brings her hands to the locket around her neck. "*Listen, I’ve been keeping this for Zenji to give to someone really important to him, but… I think you should be the one to propose to him. You’re so kind, patient, and caring. You’re the most perfect person I ever could’ve asked for to take care of my son. Please, [name], take this charm. Tell him that he means everything to you the same way you do to him. Make my son happy, I know you can do it.*"

You hold out your hand and Jabala drops the charm into your awaiting palm.

"*When the time is right… propose… I know you’re ready, [name]. Be bold, he will love you no matter what.*"

After a moment of recollection over Zenji, you hear the door swing open and Zenji enters. 

"*Let’s go home, [name]. Thanks, mom... for everything.*"

Jabala gives a soft smile, "*Anything for you, Zenji,*" she replies before giving you a wink as the two of you head out.[do fx createKeyItem("Jabala's Charm", 0, 0, 0, 0)][do goto @camp][else][if (!(todo("TrollVillage.ZenjiFollowing")))]You knock on the door to Jabala’s hut, after a moment you hear very loud footsteps approaching. A massive, burly troll opens the door.
[if (!(todo("TrollVillage.HalkanoUnlocked")))]He gives you an inquisitive look but quickly shifts to a polite smile. "*Greetings, you must be one of Jabala’s friends. I am Halkano.*" He stretches an arm out to shake your hand.

You shake his hand and tell him your name.

"*Nice t' meetcha, [name].*"
[else]He gives you a polite smile, "*[name]! Good ta see ya again, come in, come in!*"

[/if]He gestures for you to enter the hut, "*What brings ya here?*"
[else][if (todo("TrollVillage.ZenjiFollowing"))]Zenji knocks on the door to his parent’s hut.

You heard loud footsteps approaching before the door opens. Halkano stands at the doorway scratching his beard. His face lights up as he sees the two of you.

"*Zenji! [name]! It’s good ta see ya, what brings ya here?*"

"*Hey dad, we just wanted ta visit,*" Zenji replies

"*Well, you’re always welcome here, come, come! I’ll get Mom. Why don’t de two of you wait on de couch until den?*"

Zenji guides you to the couch as Halkano goes to the backyard to get his wife. As the two of you wait Zenji grabs hold of your hands, clutching them softly.

"*You just have… the most holdable hands [name].*" Zenji states as he caresses your hand softly with his thumb.

You smile at him, it’s nice to just hold hands sometimes.

After a moment Halkano reenters with Jabala. Halkano plops down onto the sturdy chair beside the couch you’re on

"*It’s nice to see you again, Zenji, [name],*" Jabala says with a friendly wave.

You greet her back and Zenji does as well.

"*What brings you here?*" Jabala asks as she sits on Halkano’s lap. His arms reflexively wrap around her.

"*We came here ta visit and talk about a few tings,*" Zenji replies

Halkano speaks up, "*We always love ya company, son. What d’ya wanna talk about?*"

Zenji brushes his shoulder against you, wordlessly asking you to speak up.

You consider what you want to talk about anyway.
[/if][/if][/if]

<<<SCENE>>>
---
id: "jabala.jabala_halkano_talk"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "halkano.halkano_appearance"}, {"label": "Gossip", "goto": "jabala.jabala_halkano_talk__jabala_halkano_gossip"}, {"label": "Sex", "goto": "halkano.j_halkano_sex_scenes"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:567"
todo: 0
---
What do you want to ask Halkano about?

<<<SCENE>>>
---
id: "jabala.jabala_self_talk"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "jabala.jabala_appearance"}, {"label": "Gossip", "goto": "jabala.jabala_self_talk__jabala_gossip"}, {"label": "Sex", "goto": "jabala.jabala_sex"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:619"
todo: 0
---
What do you want to talk to Jabala about?

<<<SCENE>>>
---
id: "jabala.jabala_sex"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "SpitRoast", "goto": "jabala.jabala_sex__jabala_spitroasted", "if": "((hasCock() || hasVagina()))"}, {"label": "Double Worship", "goto": "jabala.jabala_sex__jabala_d_worship"}, {"label": "Never mind", "goto": "jabala.jabala_sex__jabala_blue_balls"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:691"
todo: 0
---
You ask Jabala if she’s willing to get a little more intimate with you.

She sets her watering can down beside her. "*You… You want to do what exactly?*"

You want to see the rest of her body and have the chance to share an intimate moment with her.

"*Sorry, I… I really only have a thing for my husband, I hope you don’t mind...  Well… If you really want the chance, I guess I will, but only if my husband isn’t against the idea.*" Jabala mutters softly to herself, "*I can’t believe I’m doing this…*"

Jabala opens the door and gestures for you to follow. You do so and she instructs you to wait on the couch. She enters her bedroom as you wait for her.

After a moment of muffled chat Jabala exits the room sheepishly. She nods her head, "*Come in… We’re ready.*"

The two of you enter together and Halkano is resting on the bed, he places the book he was reading on the nightstand next to the bed. You can hear his tail gently slap against the bed in anticipation.

"*I heard ya wanted ta get frisky. Well, here we are, dis is whatcha want, dis is what we got.*"

Jabala climbs onto the bed next to her husband, "*I hope you don’t mind, I just couldn’t do anything without my husband.*"

You consider what you want to do now with the two of them.

<<<SCENE>>>
---
id: "jabala.jabala_appearance"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "jabala.jabala_self_talk"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:852"
todo: 0
---
Jabala is a 6’10" female troll. She has long, lime green braided hair that reaches just below her waist. She is currently wearing her iconic straw hat and simple blue-dyed fur overalls.

She has fairly plain features for a female troll, symmetrical face, and blue, almond-shaped eyes. She has the normal features you’d expect on a troll, a pronounced nose, and long, elven ears. Albeit her tusks are almost nonexistent.

She has a rather tomboyish figure, rectangular body shape, and flat chest. Her form is svelte and very small compared to most other trolls, especially compared to her husband who is well over twice her size. She has the usual four-fingered hands and toes that trolls have. While some female trolls do have very short tails, she does not have any tail compared to the usual longer tails that male trolls carry.

Jabala turns back to caring for her garden as you eye her up and down.

<<<SCENE>>>
---
id: "jabala.jabala_dining__jabala_self_intro"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:110"
todo: 1
---
You tell Jabala that you want to get to know her better, she seems like an interesting person after all. Who is she, what does she do?

"*About myself... Hmm…*" Jabala pauses for a moment, looking off into the distance, "*Well, I am a farmer by profession and a gardener in my free time. I mostly grow greens, coffe beans and figs… lots of figs… I guess trolls really like their figs, don’t they?*"

Jabala snickers to herself, "*Yeah, all the farming is what led me to the man of my dreams… My husband, Halakno, Such a big... Strong carpenter…*" She says, blushing slightly, "*It just kind of happened. I lost all control when I was near him and he didn’t resist my advance.*"

"*It wasn’t until long until we got married and had our first child together, we loved him with all our hearts, but…*[if ((todo("TrollVillage.ZenjiVillageStage") > 0))] *Thanks to you I know he’s safe.*[/if]"

"*Nothing changes here, it’s simple, sweet and I like what I do. Gardening in my free time always lifts my spirits, especially when Halkano is there.*"

Jabala looks off into the distance again. "</i>I really should get going, [name]. It was nice talking to you, sorry I didn’t give you much of a chance to speak, I kind of got lost in thought. Until we meet again!</i>"

Jabala stands up and leaves. Seeing that there’s not much left to do now, you decide to exit the dining hall.

<<<SCENE>>>
---
id: "jabala.jabala_dining__jabala_gossip"
npc: "jabala"
image: null
gates: []
effects: []
choices: [{"label": "Gay troll", "goto": "@ext:JabalaHomoSexTalks"}, {"label": "Seamstress", "goto": "@ext:JabalaSeamstress"}, {"label": "Elder", "goto": "@ext:JabalaElder"}, {"label": "Love Life?", "goto": "@ext:JabalaLoveLife"}, {"label": "Leave", "goto": "@ext:JabalaLeave"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:130"
todo: 0
---
You ask Jabala about the people of the village, she seems fairly sociable for a farmer.

"*The people here are pleasant to talk to… for the most part. Gossip is hard to come by because most people are into their own things, but I tell you, I’ve been hearing a lot of whispers going around about this gay guy… I don’t personally know any gay guys around here, but I hear this guy is almost like a predator for other men. Just what I heard though. Oh, the seamstress, oh no, the seamstress. Don’t talk to her, she has a nose for trouble and should keep her hands to herself. If she ever talks to you, don’t talk to her. Almost reminds me of the elder. All she does is tuck herself into her own thing, disregarding the pleas of others and is generally unaware of the world around her. She’s not bad at keeping rules governed and keeping the rest of the elders in balance, but she’s also hard to even listen to.*"

Jabala’s gaze sets off into the distance for a moment before her eyes roll back to you. "*Where was I..? Oh, is there anything else you had in mind?*"

<<<SCENE>>>
---
id: "jabala.jabala_home__jabala_nvm"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "troll_village.enter_the_village"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:557"
todo: 0
---
You realize that you don’t want to be here at this time and apologize for wasting his time.

"*It’s alright, tings happen, I understand. Stay safe*"

You dismiss yourself and he closes the door behind you.

<<<SCENE>>>
---
id: "jabala.jabala_halkano_talk__jabala_halkano_gossip"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:587"
todo: 0
---
You ask Halkano if he has anything interesting to talk about.

"*Ah, ya want ta hear some stories, do ya? I think I can recall some weird stuff going on lately.*"
[if ((roll("jabala.jabala_halkano_talk__jabala_halkano_gossip#0:0", 4) == 0))]"*Yenza asked me ta help build her a table for her tailing store… Honestly, de nerve of some people! I told her ta get lost, I’m neva doing anyting for her, ever and left de diner. Honestly, I’m sure she was looking fa more dan just my work, I tink she wanted de entire package.*"[else][if ((roll("jabala.jabala_halkano_talk__jabala_halkano_gossip#0:1", 4) == 1))]"*Kal’ji gave me dis weird look de other day... It sent shivers down ma spine… I trust him, but I will neva forget dat look he gave me…*"

Halkano shudders.

"*Creepy…*"
[else][if ((roll("jabala.jabala_halkano_talk__jabala_halkano_gossip#0:2", 4) == 2))]"*Don’t tell her I told you dis, but Jabala is getting real frisky. I tink she’s getting into heat or someting! She keeps touching me and I dunno how ta respond because we’re in public! She told me it’s because I’m so big dat her hands constantly touch me ‘on accident’. If I knew getting dis big fa her would make her act like dis den… well… I dunno, maybe I kinda like it I guess.*"[else]"*I… actually don’t have anything interesting ta talk about right now…*"[/if][/if][/if]A moment of silence passes.

"*Well, it was nice talking ta ya, but I should check on Jabala and see if she’s alright. It was nice talking ta ya, [name].*"

You excuse yourself as well and leave his home.

<<<SCENE>>>
---
id: "jabala.jabala_self_talk__jabala_gossip"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:650"
todo: 1
---
You ask Jabala if she has anything interesting to talk about.

"*¡Qué roche! I should’ve brought some tea!*" Jabala sighs, "*Well, we can still talk without any. Things have been a little weird lately.*"
[if ((roll("jabala.jabala_self_talk__jabala_gossip#0:0", 5) == 0))]"*It happened not too long ago. Yenza was flashing my husband the crazy eye. We had a staring contest in the middle of the diner and Halkano had to drag me out of the place. I’ll never forgive that bitch for raping my son.*"

Jabala sighs. "*It’s the worst feeling when you can no longer protect someone you care about from the trauma. Knowing that my son has been raped… What a whore she is.*"
[else][if ((roll("jabala.jabala_self_talk__jabala_gossip#0:1", 5) == 1))]"*I remember when Halkano helped me make this garden such a long time ago… Seeing his strong arms. He’s so much stronger now. Have I mentioned Halkano works out..? He does and he’s definitely gotten stronger.*"

Jabala sighs softly, "*Sometimes all I want is for him to hold me, for him to be there with me and tell me everything will be fine. He’s so calm, gentle, and patient with me and my rambles. I could just go on and on about how great he is… Because he deserves praise. I couldn’t have asked for a better husband.*"
[else][if ((roll("jabala.jabala_self_talk__jabala_gossip#0:2", 5) == 2))]"*I was talking to Yubi earlier. We’re running low on seeds and our crops aren’t germinating. She said that the usual trade has been halted and we don’t have any good fertilizer right now. I’ve been growing concerned, but I have trust in her ability to maintain a steady village.*"

Jabala sighs, "*Sometimes I feel like she just wants to help but is unsure how to do so.*"
[else][if ((roll("jabala.jabala_self_talk__jabala_gossip#0:3", 5) == 3))]"*I was talking to Kuru at the diner earlier. She works so hard and tirelessly, I honestly think she goes unnoticed for everything she does as a waitress. So I baked her a little cake. Nothing too big, but something special for someone who deserves it. The look on her face is something I’ll never forget.*"
[else]Jabala looks down at her garden intently, "*Sometimes when I’m getting stressed out, I like to have time to myself, just me and my plants. It’s nice to have company I guess, especially from my husband. Although, it’s like my garden understands me, the way they rustle in the wind at my approach. Springing to life under the rain of my watering can. They’re almost like my children…*" 
[if ((todo("TrollVillage.ZenjiVillageStage") >= 1))]She sighs softly in relief. "*Thank you… Seeing Zenji again means a lot to me.*"
[else]Jabala sheds a tear.
[/if][/if][/if][/if][/if]Jabala sets her watering can on the ground. "*It was nice talking to you, but I would like to have some time to myself right now. If you don’t mind....*"

You understand and give her room for herself as you leave their house.

<<<SCENE>>>
---
id: "jabala.jabala_sex__jabala_spitroasted"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:730"
todo: 0
---
Since there’s three of you, you tell them that You think that the two of you could get to work on Jabala.

Halkano raises an eyebrow, "*Sandwich Jabala between us..?*"

You nod, it’s a spit roast.

Jabala looks up toward Halkano with faint hope in her eyes.

"*She’s into it, but I’ll be de one penetrating her. You can have fun wit her mouth.*"

You figure that’s to be expected.
[if (hasCock())]Halkano slowly unbuttons Jabala’s shirt for her, tossing it aside as he removes the rest of her clothing. Once she’s naked she helps Halkano slide out of his pants.

Once everyone is naked Halkano kneels at the edge of the bed, pulling her to him. Jabala is lying stomach down on the mattress, wrapping her legs around Halkano as he aligns his girth with her vagina.

You kneel in front of Jabala as your shaft swells to full erection. Jabala grabs hold of your waist for support as she brings her head to the tip of your penis, cautiously rubbing the underside of your head with her long, grey tongue. Once Halkano is content with his lubrication, you note the bed shaking as he begins thrusting. Jabala moans loudly as her body is rocked by the force of his humping.

She places her lips around your length, trying to stimulate you before she moves further down your length. Her hand glides down to the underside of your dick as she slowly strokes your balls with her svelte fingers.

Jabala is constantly thrusted against you as she continues blowing you. Her soft moans reverberate through you as she struggles to maintain a steady rhythm on you. Her attempts are appreciable, she seems to have enough knowledge about where to place her tongue around your manhood to coax a few pleasured moans from you.

You place your hands on the back of her head, pulling her closer to you, forcing her further down your erection.

You can hear Halkano growling softly as he slowly picks up the pace, getting closer to his orgasm. You can sense your climax rolling up as well.

Jabala moans in pleasure, tensing her grip on you as she rolls her tongue around your girth. Halkano’s growling steadily grows louder as he continues thrusting against her. Jabala cries out softly as her orgasm hits, a sweet scent fills the room.

Pressure builds up within your loins as Jabala continues teasing your clit with her soft fingers. You thrust into her tongue as you cum. Your seed jets into her awaiting mouth as she desperately attempts to swallow every last drop you have to offer.

Halkano roars with force as he cums as well, thrusting into Jabala with greater vigor, causing her to press her face up against your box.

You lie down on the bed, sighing in relief as your orgasm dissipates. Jabala moans softly, satisfied with the loving her husband gave her, and happy to know that she managed to get you off as well.

Halkano is slowly pounding away at Jabala, still leaking copious amounts of cum before he finally relaxes.

He picks you up along with his wife as the three of you take a moment to collect yourselves, lying beside each other.

After a moment passes you decide that it’s best to get going, you say your goodbyes before packing up your stuff and leaving them.

Halkano gives you a lazy wave goodbye as Jabala nestles herself comfortably against him.
[else]Halkano slowly unbuttons Jabala’s shirt for her, tossing it aside as he removes the rest of her clothing. Once she’s naked she helps Halkano slide out of his pants.

Once everyone is naked Halkano kneels at the edge of the bed, pulling her to him. Jabala is lying stomach down on the mattress, wrapping her legs around Halkano as he aligns his girth with her vagina.

You kneel in front of Jabala, your vagina is wet and dripping occasional beads of lubricant in anticipation for her. Jabala grabs hold of your waist for support as she brings her head to your netherlips, cautiously rubbing the underside of your clit with her long, grey tongue. Once Halkano is content with his lubrication, you can feel the bed shake as he begins thrusting. Jabala moans loudly as her body is rocked by the force of his humping.

She presses her face against your crotch, desperately stimulating your clitoris before she digs her tongue past your lips. Her hand glides down next to her tongue as she slowly probes at your clit with her svelte fingers.

Jabala is constantly thrusted against you as she continues eating you out. Her soft moans reverberate through you as she struggles to maintain a steady rhythm on you. She is making an attempt and is knowledgeable in where to dig her tongue to coax some pleasured moans from you.

You gently rub your breasts with one hand, fondling yourself gently.

You can hear Halkano growling softly as he slowly picks up the pace, getting closer to his orgasm. You can sense your climax rolling up as well.

Jabala moans in pleasure, tensing her grip on you as she rolls her tongue around your inner walls. Halkano’s growling steadily grows louder as he continues thrusting against her. Jabala cries out softly as her orgasm hits, a sweet scent fills the room.

Pressure builds up within your loins as Jabala continues teasing your clit with her soft fingers. You clench around her tongue as you cum. Your girlcum flows down onto her tongue, spilling out onto the bed below her.

Halkano roars with force as he cums as well, thrusting into Jabala with greater vigor, causing her to press her face up against your box.

You lie down on the bed, sighing in relief as your orgasm dissipates. Jabala moans softly, satisfied with the loving her husband gave her, and happy to know that she managed to get you off as well.

Halkano is slowly pounding away at Jabala, still leaking copious amounts of cum before he finally relaxes.

He picks you up along with his wife as the three of you take a moment to collect yourselves, lying beside each other.

After a moment passes you decide that it’s best to get going, you say your goodbyes before packing up your stuff and leaving them.

Halkano gives you a lazy wave goodbye as Jabala nestles herself comfortably against him.
[/if]

<<<SCENE>>>
---
id: "jabala.jabala_sex__jabala_d_worship"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:806"
todo: 1
---
You ask Jabala if she’s willing to help you "*assist*" Halkano with his needs.

Jabala turns to Halkano and he gives her a devious grin, "*Well, two on one, how about dat..?*"

Jabala gives a sheepish grin as she begins to slowly unbutton her blouse.[$ todo("player.clothedOrNaked('You take off your (armor) as well.', ")]

Jabala climbs onto the bed with her awaiting husband. Halkano gestures for you to approach, "*Come on den, she’s not gonna do all de work. Help me get out of dese pants.*"

You grab one pant leg and Jabala grabs the other, the two of you pull slowly until Halkano has completely slid out of his pants. His length hangs flaccid before the two of you.

Halkano leers at the two of you, "*It’s not gonna raise itself, why don’t da two of you give my little boy some help..?*"

The two of you approach his length. Jabala is at his left flank, gently strokes his leg as she cups his balls with her svelte fingers. As you approach, you run your hand across his beefy legs, they’re dense and muscular to support such a large troll. The two of you press your body against him, Jabala gets close and licks the side of his shaft. You get closer to Halkano as well, pressing your face against his girth as you lick his shaft. The air is musky from Halkano’s scent as you lick him up and down with Jabala. Spurts of pre leak from his tip, cascading down his girth as the two of you take turns licking up his salty favor.

Jabala eagerly presses her lips at the tip of Halkano’s girth, pushing you to the side. Halkano reaches his tail underneath her chin, lifting her face to meet his gaze, "*Now, now, honey… Ya gotta share, let [name] have a turn too.*"

Jabala blushes softly before moving back slightly, giving you a chance to get closer to his length. With your space returned you rest your head against the top of his muscular thigh, wrapping your tongue around his length to the best of your ability as you continue servicing him.

You can feel Halkano’s length twitch slightly underneath your tongue, you can feel your arousal growing beneath him. [if (hasCock())]You reach your hand down and grab at your length, gently stroking yourself, getting off as well.[else]You reach your hand down and probe at your clit as you begin to finger yourself.[/if]

You can hear Jabala moan softly in pleasure as she blows Halkano with you, you can tell she had the same idea.

Halkano lets loose a very deep, low growl. "*Keep it up, I’m getting closer…*"

Jabala redoubles her efforts in licking up and down his length as you help her. You cup his hefty balls, playing around with his meat. His balls are fuzzy and heavy, ready to deposit his load to the two of you.

Halkano moans from your ministrations, "*Mmmm… Keep it up… Touch me... Get dose hands to good use.*"

Jabala sighs softly, her hand over her clit, dipping past her lips as she masturbates herself as well. Her hand wraps around his length, pulling herself closer to him as she glides her tongue up and down his length.

The two of you almost butt heads, both of you trying to get him off. Halkano begins thrusting slightly, nearing his climax.

Halkano growls louder, "*So close, almost dere! Don’t stop!*" His thrusts become more aggressive, his erection pulses between the two of you, ready to burst.

You continue getting yourself off, so close as well. You can hear Jabala moan quietly as she cums. Halkano roars with vigor as he reaches the height of his orgasm. Thick ropes of cum shoot out before you and all over the bed. You find yourself finally reaching your climax as well. [if (hasCock())]Unleashing your load onto the bed beneath you.[else]Vaginal fluids drip past your lips onto the bed beneath you.[/if]

Halkano sighs as his body begins to relax and his orgasm dies down. The length of his girth is still covered in cum as the two of you help clean him off.

Once you’ve cleaned him off Halkano gives you a knowing smirk, "*Ya did good, de two of you make a good team.*" He says with a small chuckle.

After a moment in the afterglow, Halkano helps clean you up before you take up your things and leave. Jabala is nestled against him in his bed as, resting quietly as Halkano gives you a wave goodbye.

<<<SCENE>>>
---
id: "jabala.jabala_sex__jabala_blue_balls"
npc: "jabala"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Jabala.as:718"
todo: 0
---
You apologize and say that you aren’t too keen on the idea anymore.

Jabala holds her hands over her face, embarrassed. Halkano quickly pulls her in for a hug to help her relax.

He turns to you, "*You should get going now, then.*"

You do so before causing any more conflict.

<<<SCENE>>>
---
id: "kalji.talk_with_kalji"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Himself", "goto": "kalji.talk_with_kalji__kalji_himself", "if": "(!((todo(\"TrollVillage.KaljiUnlocked\") == 0)))"}, {"label": "Council", "goto": "kalji.talk_with_kalji__kalji_council_check", "if": "(!((todo(\"TrollVillage.KaljiUnlocked\") == 0)))"}, {"label": "Leave", "goto": "troll_village.enter_the_village", "if": "(!((todo(\"TrollVillage.KaljiUnlocked\") == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:16"
todo: 4
---
[if (todo("TrollVillage.ZenjiFollowing"))]Zenji speaks up, "*I’ll be back, [name]. I gotta use de restroom.*"[/if][if ((todo("TrollVillage.KaljiUnlocked") == 0))]Your gaze roams around and you see a somewhat short, slender troll wearing a cape that drapes down to his ankles. You decide to head over to him to get to know him. He quickly notices you approaching him and holds out a hand toward you.

"*Halt.*" He commands, "*Please keep your distance, I am not used to strangers approaching me. If you could kindly introduce yourself before you approach, I would be thankful.*"

You introduce yourself, while also stating that you were interested in getting to know the other trolls while you were here.

"*Ah, then my name is Kal'ji, the pleasure is mine, [name]. Come, sit next to me. I am but one of the members on the Council of Elders. I govern the place, but mostly take care of the economy. Tell me, what brings you here to the troll village? I don’t think I’ve ever seen someone by the likes of you around,*" he replies.
[if ((player.femininity < 35))]Kal'ji leans slightly closer, "*It is truly a pleasure to meet someone as… unique… as you...*"[/if]The two of you spend a moment getting to know each other. He is a rather pleasant person to talk to. Carrying a calm and relaxed demeanor, but you can’t help but feel like he is paying more attention to his surroundings than he is to you. Is he paranoid, or perhaps hiding something?

Soon enough Kal'ji excuses himself. "*I’m sorry, but as an Elder, I don’t have as much free time as I would like to talk to friends like you. If you would excuse me there are things I must attend to now, farewell, [name].*"

Kal'ji leaves and eventually you leave the Dining hall as well.
[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if][else]Since you’re alone again, you approach Kal'ji, he is sitting by himself while eating a salad.

Kal'ji quickly notices you, "*Ah, [name]! Welcome! It’s great to see you here again!*"

He gestures for you to side beside him, "*Come, what is there you wanted to talk about?*"
[/if]

<<<SCENE>>>
---
id: "kalji.kalji_home"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance"}, {"label": "Himself", "goto": "kalji.kalji_himself"}, {"label": "Council", "goto": "kalji.kalji_council"}, {"label": "Sex", "goto": "kalji.kalji_sex"}, {"label": "Leave", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:90"
todo: 0
---
You knock on the door to Kal'ji’s hut, as you wait patiently eventually the slender troll answers the door.

"*Ah, [name]. Good to see you found my little hovel. It was nice talking to you at the Diner, perhaps we could get to know each other more here, yes?*"

You politely enter his home. It’s fairly small, a few rooms, and a cozy interior. He guides you to a small couch, just big enough for the two of you to sit on together.

"*Tell me, [name], what brings you here on this fine day?*"

<<<SCENE>>>
---
id: "kalji.kalji_talk_options"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance"}, {"label": "Himself", "goto": "kalji.kalji_himself"}, {"label": "Council", "goto": "kalji.kalji_council"}, {"label": "Sex", "goto": "kalji.kalji_sex"}, {"label": "Leave", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:102"
todo: 0
---


<<<SCENE>>>
---
id: "kalji.kalji_appearance"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance"}, {"label": "Himself", "goto": "kalji.kalji_himself"}, {"label": "Council", "goto": "kalji.kalji_council"}, {"label": "Sex", "goto": "kalji.kalji_sex"}, {"label": "Leave", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:111"
todo: 0
---
You inspect Kal'ji. He’s about 6’10" tall, clad in a long, brown fur hooded cloak that stretches down to his ankles. He wears only a pair of cured leather pants beneath his cloak and some brown leather boots, but he’s not wearing his shoes within his home right now. Unlike many trolls, he’s very slender and not as muscular as the others. It is extremely difficult to see or even notice, but you know he’s armed with a dagger somewhere.

His face is sharper and more angular than the more chiseled square jaws you’ve seen other trolls carry. His face is adorned with almond-shaped brown eyes and a sharp nose. He has ivory tusks protruding from his mouth, about 7 inches long.

He has a fairly standard physique. His manly pectorals are unprotected as he wears nothing over his torso. He may not have broad shoulders like other trolls, but he has what you’d expect. Four fingers on each hand, four toes on each foot, the standard for most trolls. Covered head to toe in an ashen green hair coat. You notice the claws on his fingers, you can’t recall seeing any trolls having claws in the village, did he sharpen them or is it natural?

You can’t see it beneath his fur clothing, but you know he has the standard humanoid manhood that is about 6 inches long with a duo of fuzzy balls swaying beneath, each about 2 inches across.

<<<SCENE>>>
---
id: "kalji.kalji_himself"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance"}, {"label": "Himself", "goto": "kalji.kalji_himself"}, {"label": "Council", "goto": "kalji.kalji_council"}, {"label": "Sex", "goto": "kalji.kalji_sex"}, {"label": "Leave", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:123"
todo: 0
---
You tell Kal’Ji that you want to get to know him a little more. You remember what he told you about himself last time, but you’re sure that’s not all there is to him.

Kal’Ji looks around briefly, almost as if he was worried about being watched. "*I’ve already told you a little about my past, but, that’s not entirely who I am now. How I always felt a little… well, little. It was never a terrible deal, but… It’s as if I had the potential to be more, even if the others couldn’t see it. Childhood was rough, I wasn’t wealthy by any means. I climbed my way out from the dirt, I didn’t want to grow up to be a farmer like my parents. Thankfully my parents were supportive. Sadly they didn’t stick around for long, as you may recall.*"

He takes a deep breath, "*There was this girl who tried to subdue me, wanting to allure me with her scent, but something about it wasn’t right. I wasn’t falling for her like I was told would happen. At that moment I knew all she wanted from me is my body, I could tell by the lustful look in her eyes, she did not want me for anything else than my essence.*" He pauses for a moment, "*That day sparked something inside me, a burning rage that could not be quelled. I had to fight, I had to prove myself that I wasn’t just an object or a failure like my parents. The constant ridicule I felt, I had to give them a piece of my mind, and oh how sweet it will be.*"

"I guess you could say I’ve been a little underhanded with how I get things to go my way... Sometimes, you need to be strict for things to be in order and move how you want them to…</i>"

"*With that aside, I enjoy being on the council, I try to keep things orderly and in conduct when the people get unruly and it’s not bad. People see me as a person in power and I’d have it no other way.*"

<<<SCENE>>>
---
id: "kalji.kalji_council"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance"}, {"label": "Himself", "goto": "kalji.kalji_himself"}, {"label": "Council", "goto": "kalji.kalji_council"}, {"label": "Sex", "goto": "kalji.kalji_sex"}, {"label": "Leave", "goto": "troll_village.enter_the_village"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:136"
todo: 0
---
You ask Kal'ji what he thinks about the council and the other members.

"*Things have gone well, all things considered. There were a few too many ladies, so adding a second man into the council helped even things out more. Understand that the council has good ideas, but having a more diverse set of minds could help out with responding to the community better. Sure many rules have been set out that mostly focuses on one idea, but that’s because Yubi was only focused on what she wanted, even if she had the best intentions, she couldn’t think outside of her box. She’s a great person, just having trouble dealing with her surroundings.*"

Kal'ji stretches briefly, "*Still, I’m glad I’m able to help her see things in a different light, even if she’s a little hard-headed, I know she just wants what’s best for everyone and I can help her with my own ways.*"

"*I’d suggest talking to the other members of the council, I’m really not too interested in talking about the inner mechanisms on how things work here, apologies. Besides, I’d best get going, farewell, [name].*"

<<<SCENE>>>
---
id: "kalji.kalji_sex"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "As Male", "goto": "kalji.kalji_sex__male_f", "if": "(todo(\"sceneHunter.uniHerms\")) && ((hasCock() || todo(\"player.looksMale()\")))"}, {"label": "As Female", "goto": "kalji.kalji_sex__fem_f", "if": "(todo(\"sceneHunter.uniHerms\")) && ((hasVagina() || todo(\"player.looksFemale()\")))"}, {"label": "Get Tied", "goto": "kalji.kalji_sex__kj_bdg", "if": "((!(todo(\"sceneHunter.uniHerms\"))) && (((gender() == 1) || (!((gender() == 2)) && todo(\"player.looksMale()\")))))"}, {"label": "Blow Him", "goto": "kalji.kalji_sex__kj_bjmy", "if": "((!(todo(\"sceneHunter.uniHerms\"))) && (((gender() == 1) || (!((gender() == 2)) && todo(\"player.looksMale()\")))))"}, {"label": "Do not", "goto": "kalji.kalji_sex__kj_bjmn", "if": "((!(todo(\"sceneHunter.uniHerms\"))) && (((gender() == 1) || (!((gender() == 2)) && todo(\"player.looksMale()\")))))"}, {"label": "Blow Him", "goto": "kalji.kalji_sex__kj_bjfy", "if": "((!(todo(\"sceneHunter.uniHerms\"))) && !(((gender() == 1) || (!((gender() == 2)) && todo(\"player.looksMale()\")))))"}, {"label": "Do not", "goto": "kalji.kalji_sex__kj_bjnf1", "if": "((!(todo(\"sceneHunter.uniHerms\"))) && !(((gender() == 1) || (!((gender() == 2)) && todo(\"player.looksMale()\")))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:147"
todo: 4
---
[if (todo("sceneHunter.uniHerms"))]How would you pose yourself?

[else][if (((gender() == 1) || (!((gender() == 2)) && todo("player.looksMale()"))))]You tell Kal'ji that you’d like to get a little more intimate with him.

Kal'ji eyes you up and down before giving you a sneering grin. "*Sure, but I’ll warn you… I’m kind of into rope… Hope you don’t mind.*"

Well, everyone has their kinks, are you willing to join in his idea?
[else]You ask Kal'ji if he’s willing to get a little more intimate with you.

Kal'ji gives you a small smile, "*Thanks [name]. I am very flattered, but I can’t say I’m too interested in you, you’re just… not my type…*"

His eyes dart around for a moment, almost as if he was worried about being watched. "*Well, perhaps there’s one thing you could do for me if you’d like.*"

You ask him what that is.

"*Get on your knees and service me.*"

You consider for a moment, this is all you’re gonna get out of him. Do you accept his offer?
[/if][/if]

<<<SCENE>>>
---
id: "kalji.talk_with_kalji__kalji_himself"
npc: "kalji"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:51"
todo: 2
---
[if (!(todo("KaljiInteractTrack()")))]You tell Kal'ji that you want to get to know him a little more. Who is he, why did he join the council. Does he enjoy his position of power?

"*My, you sure have a lot of questions,*" he replies, "*Let's see…  I am Kal'ji, as you may know. I am not tall or strong by any means. I always felt a little… well, little. It was never a terrible deal, but… It’s as if I had the potential to be more, even if the others couldn’t see it. Childhood was rough, I wasn’t wealthy by any means. I climbed my way out from the dirt, I didn’t want to grow up to be a farmer like my parents. Thankfully my parents were supportive. Sadly they didn’t stick around for long, I don’t want to talk about it.*"

"*With that aside, I enjoy being on the council, I try to keep things orderly and in conduct when the people get unruly and it’s not bad. People see me as a person in power and I’d have it no other way.*"

Kal’ji looks like he’s about to say something, but stops mid-thought. "*It was nice talking with you, but I best get going, farewell [name].*"
[/if][if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "kalji.talk_with_kalji__kalji_council_check"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "kalji.kalji_appearance", "if": "(!(todo(\"KaljiInteractTrack()\")))"}, {"label": "Himself", "goto": "kalji.kalji_himself", "if": "(!(todo(\"KaljiInteractTrack()\")))"}, {"label": "Council", "goto": "kalji.kalji_council", "if": "(!(todo(\"KaljiInteractTrack()\")))"}, {"label": "Sex", "goto": "kalji.kalji_sex", "if": "(!(todo(\"KaljiInteractTrack()\")))"}, {"label": "Leave", "goto": "troll_village.enter_the_village", "if": "(!(todo(\"KaljiInteractTrack()\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:64"
todo: 2
---
[if (!(todo("KaljiInteractTrack()")))]You ask Kal'ji what he thinks about the council and the other members.

"*Things have gone well, all things considered. There were a few too many ladies, so adding a second man into the council helped even things out more. Understand that the council has good ideas, but having a more diverse set of minds could help out with responding to the community better. Sure many rules have been set out that mostly focuses on one idea, but that’s because Yubi was only focused on what she wanted, even if she had the best intentions, she couldn’t think outside of her box. She’s a great person, just having trouble dealing with her surroundings.*"

Kal'ji stretches briefly, "*Still, I’m glad I’m able to help her see things in a different light, even if she’s a little hard-headed, I know she just wants what’s best for everyone and I can help her with my own ways.*"

"*I’d suggest talking to the other members of the council, I’m really not too interested in talking about the inner mechanisms on how things work here, apologies. Besides, I’d best get going, farewell, [name].*"
[/if][if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "kalji.kalji_sex__male_f"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Get Tied", "goto": "@ext:KjBDG"}, {"label": "Blow Him", "goto": "@ext:KjBJMY"}, {"label": "Do not", "goto": "@ext:KjBJMN"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:176"
todo: 0
---
You tell Kal'ji that you’d like to get a little more intimate with him.

Kal'ji eyes you up and down before giving you a sneering grin. "*Sure, but I’ll warn you… I’m kind of into rope… Hope you don’t mind.*"

Well, everyone has their kinks, are you willing to join in his idea?

<<<SCENE>>>
---
id: "kalji.kalji_sex__fem_f"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Blow Him", "goto": "@ext:KjBJFY"}, {"label": "Do not", "goto": "@ext:KjBJNF1"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:160"
todo: 0
---
You ask Kal'ji if he’s willing to get a little more intimate with you.

Kal'ji gives you a small smile, "*Thanks [name]. I am very flattered, but I can’t say I’m too interested in you, you’re just… not my type…*"

His eyes dart around for a moment, almost as if he was worried about being watched. "*Well, perhaps there’s one thing you could do for me if you’d like.*"

You ask him what that is.

"*Get on your knees and service me.*"

You consider for a moment, this is all you’re gonna get out of him. Do you accept his offer?

<<<SCENE>>>
---
id: "kalji.kalji_sex__kj_bdg"
npc: "kalji"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:242"
todo: 0
---
You say that you’re interested in the idea and don’t mind getting a little bondage.

Kal’ji smirks, "*Good, this’ll be fun then.*"

He guides you to his bedroom, it’s dim, illuminated only by candlelight. His bed is seated at the back of the room, covered neatly in pillows and blankets.

"*Why don’t you get comfortable before lying down on the bed as I get out the ropes..?*"

[if (((!(player.lowerGarment.isNothing) || !(player.upperGarment.isNothing)) || !(player.armor.isNothing)))]You take off your [armor] before getting onto the rather comfortable bed.
[else]Since you’re not wearing anything you suppose that you are comfortable enough and get onto the rather comfortable bed.
[/if]You lie down on his bed, Kal’ji reaches under the frame, pulling out several yards of coiled up rope.

Kal’ji straddles your torso as he spends time fastening your arms above your head. He is mockingly slow, giving you a devious grin. His soft, silky fur grazes your hands and wrists as he makes sure to tie you tightly to the bedpost. 

Once you are tied to his satisfaction he kneels himself between your legs, lifting your legs onto his shoulders. He steadily aligns his length to your hole, rubbing his precum over your hole, lubricating you before stroking his furry hand over his length, coating himself as well. You struggle softly beneath him, unable to anything but rest your legs against him.

He gives you a devious smirk at your situation, "*It’s always adorable seeing them shift around…*"

One arm holds your leg up on his shoulder as the other grabs onto your hips as he thrusts into you.

You stir within your restraints as you’re forced to take in all 6 inches of his girth. Your wrists grow weary and tired from the position above you, but there’s a hint of delight Kal’ji seems to be getting from watching you squirm softly.

He drives his length into you, pushing himself deeper into your cavity as you clench your sphincter around his slick girth. [(pc has penis) He grips your erection with his soft palms, groping you tightly within his grasp as he gives you a taunting grin.] [(pc lacks penis) He rubs the underside of your taint with his fuzzy palms, toying with your body as he gives you a taunting grin.)

You moan in pleasure as his girth prods at your prostate and his expression shifts to disdain.

"*Why don’t we silence that noise, hmm..?*" He snickers as he pulls out more rope at the side of the bed. He quickly fastens it over your face, covering your mouth with the makeshift gag.

You groan softly as he continues thrusting into you, he grins in satisfaction at your muffled moans. He grabs hold of your legs, pulling them closer to himself as he presses you down onto the mattress. He keeps you locked beneath his grasp, pinning you down on the bed as he pounds deeper into your backdoor.

You sink into his presence as he keeps you in place, making sure you cannot escape from him. Soon enough a familiar pressure builds up within your loins. [(pc has penis) Your dick begins throbbing harder, aching for release]

Sensing your impending orgasm Kal’ji begins thrusting into you with even more force, groaning softly as he buries his shaft as deep as he can go.

You moan in pleasure through the rope as your orgasm hits. [(pc has penis) Spurts of cum jet out of your length, directly onto his slender chest.

Kal’ji moans louder, thrusting deeper into you as he finally cums. He presses his hips against your backside, plugging up your backdoor with his length as waves of his cum cascade directly into you. You can’t hope to contain all the cum he has to offer as his seed leaks out past his length. He pulls out, dragging more of his seed with him.

"*Hmm, not bad… Perhaps I should tie you up more next time.*"

He smirks softly before untying you. Once you’re free he speaks up, "*Why don’t you spend a moment to clean me off.*"

You oblige and kneel in front of him, wrapping your tongue around his uncut length, ensuring he’s spotless from the ordeal.

Once you’re done you pack up your belongings and take your leave.

<<<SCENE>>>
---
id: "kalji.kalji_sex__kj_bjmy"
npc: "kalji"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:296"
todo: 0
---
You ask him if he’s willing to just let you get a taste of his head and let you have the chance of pleasing him with your mouth instead.

"*Hmm… You want to blow me..? Fine, I’ll allow it. We can do it here, nice and easy.*"

You crawl onto your knees before him, pulling down his leather pants as all 7 inches of his glorious manhood is revealed to you. As his pants are pulled down, you see him pull out a dagger hidden from within them, he places it behind him. You gulp slightly at the sight of it.

You stroke the tip of his length with your hand, bringing his length up to full mast. His erection pokes out toward you, awaiting your advance. You bring your mouth closer to him. You press your lips at the head of his shaft, flitting your tongue along the tip of his erection. You lean forward further, wrapping your [tongue] around his manhood, slowly taking in more of his length.

Kal'ji suddenly grabs the back of your head, forcing you down his cock. You gag as several inches are forced down your throat. You try to resist, but he keeps you locked firmly in place, your [face] pressed against his crotch.

"*If you don’t want to disappoint me then you better get to work.*"

You choke, trying to pull away from him but he’s not letting you go. After realizing struggling is useless you give in, trying to steady your rhythm and find a good pace to blow him at.

He keeps his hand pressed against the back of your head, pressing your head into his length. Soon a bit of pre hits your tongue, you’ve almost forgotten how virile trolls are and you’re sure he’s no different.

"*Getting closer... *" Kal'ji mutters. "*Such a good boy, you’re doing well.*"

You redouble your efforts, working your [tongue] around his shaft, making sure not a single inch of him is neglected. You feel him twitch within you, he’s ready to cum.

"*So close, I’m so close now!*" he moans.

With a powerful thrust, he finally cums, shooting several loads of cum into your mouth. Despite the sheer volume, you make sure to drink every last drop he has to offer in fear of what may happen if you don’t.

Kal'ji pats your head, "*You did rather well, all things considered,*" he states. "*Now clean me up, perhaps there’ll be something more in it for you in the future if you keep this up.*"

You lap up the rest of the cum around his length, cleaning him off with your tongue. Once you’re done he pulls up his leather pants.

"*You should get going now.*"

You take your leave, excusing yourself from his hut.

<<<SCENE>>>
---
id: "kalji.kalji_sex__kj_bjmn"
npc: "kalji"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:332"
todo: 3
---
You politely say that you’re not intrigued by the idea and would prefer something else.
[if ((todo("TrollVillage.KaljiMBJDeny") == 1))]Kal'ji sighs and rolls his eyes, "*Well, that’s what I have to offer, if you don’t enjoy the idea then you’re free to go.*"

You apologize and take your leave.
[do goto @camp][else][if ((todo("TrollVillage.KaljiMBJDeny") == 2))]Kal'ji sighs, "*Why do you keep bringing it up then? Are you trying to get on my bad side? You. Won’t. Like. My. Bad. Side. This is your LAST warning.*"
[do goto @camp][else]Kal'ji sneers, "*Oh really, and since when did you think you were in charge? You’re in my home, hidden from public view. I have all the power here,*" he states, pulling out his dagger. "*When you’re with me, you’re MY property, nothing more. You have no more value than the dirt I walk on. Go ahead, fight back. The villagers will only see a nobody attacking a beloved member of the council.*"

Kal'ji brings his dagger closer to your face. It is extremely sharp. You yelp in pain as he slides the blade down part of your cheek, cutting your face slightly. He holds his dagger at your throat as he pulls out some rope, tying your [handdescription] behind your back. 

"*Come along to my dungeon, I’ll show you what happens when you cross me. I’ll show you how worthless you truly are.*"

You try to resist, but it’s no use.

"*Go ahead and struggle, I love watching you squirm.*"

Several thoughts run through your mind at once. Why does he have a dungeon in his home? How often does he do this sort of thing? You start to hyperventilate, fearing for your life on what this sick and twisted troll has planned for you.

Kal'ji speaks up, jutting the dagger at your face, "*All I’m hearing is the noise of someone who needs to be put in their place. Let’s silence that.*" He pulls out some more rope. He ties it around your mouth, gagging you with the thick, coarse hemp.

He drags you to his bedroom, it is dimly lit aside from a ceiling lamp.

"*Now that you’re mine, let me get you seated properly…*" he sneers before tying your body up, making sure you cannot move. He leaves you alone as you fall to the floor, prone and vulnerable. You can see him in the corner of your eye move the mattress. There’s something wooden beneath it but you can’t quite see it.

He moves toward you, you squirm in desperation, but it’s all pointless. As he drags you to where his bed was before, your eyes widen in terror as you can see a medieval torture rack. He places you on top of it. It is very large and very wide, you’re unsure how he obtained it, or just how many people he’s mercilessly tortured on it. It can easily fit almost any sized creature on it with just how massive it is.

Once you’re placed on the rack, he refastens your bindings, tying you to the torture rack until your [armdescription] and [legdescription] are hyperextended, spread far apart from each other.
[if (((!(player.lowerGarment.isNothing) || !(player.upperGarment.isNothing)) || !(player.armor.isNothing)))]He makes way with your [armor], removing it with deliberate slowness. "*I’m gonna some have fun for a while...*" he snickers
[/if][if ((perk.Masochist || flag.SILLY_MODE_ENABLE_FLAG))]"*I wonder how far you can stretch until you snap.*" He chuckles, pulling on a crank to the side of the rack. You grin in delight. Finally! This is what you live for! You urge him to go faster, harder.

Kal'ji suddenly stops. "*It’s no fun when you’re enjoying yourself. In that case, begone!*" he shouts as he removes your gag whilst untying you.

You cry out. Please, you just want a little torment.

He gestures for you to leave. You do so dejectedly as you take all your things.
[else]"*I wonder how far you can stretch until you snap.*" He chuckles, pulling on a crank to the side of the rack. You scream in agony into your gag as you feel your arms and legs slowly pull further and further. Tears stream down the side of your face as you squirm. Once you feel like your body is going to snap off at any moment he stops.

"*Hmm...*" He sighs, "*Fragile… Like the shopkeepers… Somehow you’re softer than the farmer the other day... I thought you'd take it better than that. So weak… so pitiful...*"
[if (hasCock())]His hand reaches down to your [cock] as he gently begins to stroke it. "*Perhaps there’s a better way to break you…*"

You cry out in desperation, but your voice is muffled from the gag. You squirm, trying to resist his perverted advance, but to no avail. His hand gently starts to rub your manhood as it spikes to full mast. You despise how good his soft fur feels on your [cock]
[else]His hand reaches down to your groin. Despite your lack of a penis, he gently rubs his soft furred hand across your loins. "*An interesting body, but one that will break nonetheless.*"

You cry out in desperation, but your voice is muffled from the gag. You squirm, trying to resist his perverted advance, but to no avail. His hand continues rubbing your crotch with slow teasing motions. You despite how good his soft fur feels on your body.
[/if]"*Look at you,*" he mocks, "*Putty beneath my touch. A filthy, worthless imp before me.*"
[if (hasCock())]He brings his hand to his mouth as he lathers it in his saliva, coating it thoroughly as he brings it back down to jerk you off slowly. You cry out in pain and pleasure. Your body is being stretched past its limits while your length is being stimulated. You despise every moment of it. You try to beg him to stop, but he ignores your pleas, giving you a sly grin in response.

He continues stroking your shaft while his free hand gently strokes your stomach. His soft fur tickles you gently as you squirm again. You can’t help but feel your arousal build up at his ministrations. He gropes at your pecs, you struggle beneath him, wanting to be released from this hell, but he still doesn’t yield.

You feel pressure building up within your loins, you’re so close to cumming. Sensing your impending orgasm, Kal'ji stops.

"*You’re not getting off that easily…*" he replies tauntingly.
[/if][if ((player.lowerBodyPart.legCount < 2))]His hand sensually roams down your [leg], softly grazing your [skin] as he moves closer to your feet.

You shake, stirring in place, desperate to get away from him, but you’re trapped in this hell with him.

"*Keep struggling, maybe if you squirm enough I’ll let you go.*" He smirks with a disparaging grin.

He continues grasping at your feet before leaning his face in closer to you. He sticks his long, sticky tongue out, licking around the sole of your foot before wrapping his hand around your entire foot, dragging his tongue all over the base of your foot.

You squirm and clench your toes as he moves his tongues between the crevices of your toes and creases of your foot. His warm, sticky saliva lingers on your foot before he moves his face away from you.

His soft hands gloss over the soles of your feet. The delicate hairs on his body tingle as he kneads away at your feet. "*Let’s see how much you like this…*"

He slides his fingers around your soles, you twitch and squirm as he tickles you. "*Normally, I’d love to spend more time with soles like these, It really is a shame I'm on quite the schedule today, so I’m just gonna have to speed things up, don’t I? Dirt like you should be thankful for the kind treatment.*"  You squirm and shake violently, shedding more tears as breathing becomes more difficult through the pain and muffled laughter.

Noticing your suffering Kal'ji gives a sinister laugh. "*Haha, there’s the torment! Normally trash like you won’t get good treatment, you truly are lucky today.*" He sneers. "*But now I get to the best part.*"

Kal'ji moves up and stands on top of the torture rack after removing all of his clothes. He balances himself above you before placing his foot on your face. He drags his foot across your face, you constantly shift your face away from his foot, but he simply laughs as he continues using you as a doormat.

Kal'ji slowly begins to displace the rope gag from your mouth. "*If you even think of doing anything funny I’ll snap your arms and legs clean off your body. A footstool like you should be grateful I haven’t done so already.*"

You cough and sputter once the gag is removed, taking a deep breath while you can. Your moment of deliverance doesn’t last long as he places the base of his sole on your lips, digging his heel past your lips. "*Better give me a good cleaning or this doormat is going out with the rest of the trash.*" He croons.

You try to wrap your [tongue] around his sole digging past the hair on his feet. The foul earthy and salty taste pervades your mouth as you do so. You continue licking away at his sole as he slowly moves his foot down your face. You lap away at the arch of his foot before he finally brings his toes down to your mouth. You cough and gag as he digs his large toe in first. His fur coats your tongue, it’s soft and constantly gets between your teeth.


"*Such a bad doormat, coughing, and gagging beneath me,*" he growls. "*You need to do better than that,*" he states as he digs his toe in further into your mouth.
You continuously try to resist, but he constantly presses his foot against you, worming his toe through your lips each time you pull away.

You look up and notice him beginning to jerk himself off. He seems to be getting a lot of pleasure from tormenting you. He strokes his length with long and slow motions.

"*So helpless…*" Kal'ji mumbles, "*So vulnerable…*" He sighs as he prods his toe against your [foot], slowly increasing the pace of his strokes.
[/if][if (hasCock())]You don’t know why, but your manhood has erected once more, your own body is betraying you. You feel his foot retract from your lips, sliding down your chest. His foot glides down your body, streaking your torso with your saliva before his foot finally reaches your manhood. He slides your girth between his toes.

"*Oh, you wish I’d get you off, don’t you?*" he croons. "*Look, the filthy peasant wants a king to get him off! Too bad dirt like you doesn’t deserve to know the pleasures of a proper reward.*"

As you orgasm impedes on you, you try to thrust up against him, but before you’re ready to cum he stops.

"*You didn’t forget who’s in charge here, did you?*"
[else]"*Look at you, nothing but a filthy peasant before a king,*" he croons.

You try to back off from him again, but he digs his foot into your face even further. "*I’m the one in charge, you hear? You’re not done until I’m spotless.*"
[/if]Kal'ji shifts his weight on top of you. Bouncing softly as he jerks himself off with more vigor.

"*Getting closer…*" he mumbles. "*A good bitch like you just might be deserving of my load.*"

He begins thrusting his hips forward as he moans softly. He cries out in pleasure as he finally cums. Waves of his seed pour down from above you. You close your eyes and try to tilt your face, but he kicks you back up to make sure you receive his load head-on.

You exhale sharply as droplets seep into your nose. Coughing and sputtering back off all the cum that’s been unloaded directly onto your face.

Once he finally calms down he spends a moment looking at you. "*Pathetic,*"he mutters. "*What a messy doormat you’ve become.*"

He strokes his foot across your torso before sliding down to the floor. He slowly releases the tension on the rack as you feel your hyperextended limbs be released of tension. You cry in pain, swallowing some of his cum as you do so. You choke slightly, but the feeling of finally being granted liberation is overwhelming once you can finally relax your strained limbs, even if only a little bit.

Kal'ji spends a moment reveling in your defenselessness before he slowly undoes the bindings to the ropes that keep you trapped.

You feel humiliated and completely defeated after being untied. You can’t explain why, but it feels as if something is inhibiting your will to fight back.

Kal'ji drops a towel on his foot. "*Better fetch it like the animal you are, lest your face will become stained with a permanent reminder of your impertinence.*"

You scramble to the ground and pick up the cloth to clean yourself up. Kal'ji sneers at your desperate actions, kicking you away from him.

"*Get out before you can, [name]. Oh, and don’t bother telling anyone what happened. You are still a nobody talking poorly about a respected member of the council. After all, who would believe the words of an outsider against a respected troll like me?*"

You leave his hut in all of your shame after putting your [armor] back on.
[/if][/if][/if]

<<<SCENE>>>
---
id: "kalji.kalji_sex__kj_bjfy"
npc: "kalji"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:188"
todo: 0
---
You crawl onto your knees before him, pulling down his leather pants as all 7 inches of his glorious manhood is revealed to you. As his pants are pulled down, you see him pull out a dagger hidden from within them, he places it behind him. You gulp slightly at the sight of it.

You stroke the tip of his length with your hand, bringing his length up to full mast. His erection pokes out toward you, awaiting your advance. You bring your mouth closer to him. You press your lips at the head of his shaft, flitting your tongue along the tip of his erection. You lean forward further, wrapping your [tongue] around his manhood, slowly taking in more of his length.

Kal'ji suddenly grabs the back of your head, forcing you down his cock. You gag as several inches are forced down your throat. You try to resist, but he keeps you locked firmly in place, your [face] pressed against his crotch.

"*If you don’t want to disappoint me then you better get to work.*"

You choke, trying to pull away from him but he’s not letting you go. After realizing struggling is useless you give in, trying to steady your rhythm and find a good pace to blow him at.

He keeps his hand pressed against the back of your head, pressing your head into his length. Soon a bit of pre hits your tongue, you’ve almost forgotten how virile trolls are and you’re sure he’s no different.

"*Getting closer... *" Kal'ji mutters, "*Such a good girl, you’re doing well.*"]

You redouble your efforts, working your [tongue] around his shaft, making sure not a single inch of him is neglected. You feel him twitch within you, he’s ready to cum.

"*So close, I’m so close now!*" he moans.

With a powerful thrust, he finally cums, shooting several loads of cum into your mouth. Despite the sheer volume, you make sure to drink every last drop he has to offer in fear of what may happen if you don’t.

Kal'ji pats your head, "*You did rather well, all things considered,*" he states. "*Now clean me up, you better leave a good impression if I’m gonna let you do this again.*"

You lap up the rest of the cum around his length, cleaning him off with your tongue. Once you’re done he pulls up his leather pants.

"*Move along now, I have important things to take care of, none of which involve you.*"

You take your leave, excusing yourself from his hut.

<<<SCENE>>>
---
id: "kalji.kalji_sex__kj_bjnf1"
npc: "kalji"
image: null
gates: []
effects: []
choices: [{"label": "Submit", "goto": "@ext:KjBJFY"}, {"label": "Grovel", "goto": "@ext:KjBJNF2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kalji.as:223"
todo: 0
---
You tell him that you’re not going to accept his offer.

Kal'ji shakes his head, "*And what makes you think you’re in charge of the situation here? You’re in my hut, I am a member of the council. Who will the people listen to here?*"

He gives you a cocky grin. "*There are people aware of you inside my hut right now, there’s nothing you can do about it. I will give you one. More. Chance… Blow me.*"

<<<SCENE>>>
---
id: "kuru.kuru_dining"
npc: "kuru"
image: null
gates: []
effects: []
choices: [{"label": "Herself", "goto": "kuru.kuru_self_intro", "if": "(!(!(todo(\"TrollVillage.KuruUnlocked\"))))"}, {"label": "Her Job", "goto": "kuru.kuru_job", "if": "(!(!(todo(\"TrollVillage.KuruUnlocked\"))))"}, {"label": "The People", "goto": "kuru.kuru_locals", "if": "(!(!(todo(\"TrollVillage.KuruUnlocked\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kuru.as:10"
todo: 4
---
[if (todo("TrollVillage.ZenjiFollowing"))]"*Ah, sorry, [name]. I need ta use the restroom, I’ll be back in a bit.*"

He gives you a brief kiss on the cheek before excusing himself.
[/if][if (!(todo("TrollVillage.KuruUnlocked")))]While waiting around, you flag down the waitress as she passes by your table, feeling that you could get to know her in the idle time. She looks at you earnestly, but despite her serious tone, there’s a hint of comfort in her presence.

You want to get to know the people around the village, and she seemed like a pleasant person to talk to.

"*My name is Kuru*" She replies with a soft grin, "*It’s been a fairly calm life, nothing too special. My parents are the chefs here and I work around the hall.*"

Kuru looks around idly for a moment, "*I don’t know. Things are nice, I wouldn’t really have it any other way. My parents love me and I feel comfortable with what I do.*" Kuru takes a sip of water from a small canteen on her hip. "*What about you, are you comfortable with how things are going in your life?*"

You think about her question, the memory of everything you’ve done so far, all the things that led you up to this moment. It has not been a bad journey, you’ve met some rather nice people after all. You tell her that things are going well, all things considered.

"*That’s nice, glad to hear that all is well. I hope you’re enjoying the village too.*" Kuru replies

You tell her that it is nice and you’re glad to enjoy some company that’s as good as hers.

Kuru gives you a warm smile, "*Cool, thanks, I must get back to work now though. Bye.*"

She unceremoniously stands up and leaves you alone for the time being. You exit the dining hall once you’ve decided there’s nothing left for you at this time.

[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if][else]While waiting around, you flag down Kuru, the waitress as she passes by your table, feeling that you could get to know her in the idle time. She looks at you earnestly, but despite her serious tone, there’s a hint of comfort in her presence.

"*You wanted something?*"

You tell the waitress that she seemed like a pleasant person, and you just wanted to talk to her.

The waitress glances around the hall, before turning her attention to you. "*Alright, I have some time to spare, what did you want to talk about?*"

[/if]

<<<SCENE>>>
---
id: "kuru.kuru_self_intro"
npc: "kuru"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kuru.as:44"
todo: 1
---
You want to get to know more about her, who is Kuru and what does she do?

Kuru looks around idly for a moment, "*I don’t know. Things have been going well lately, I wouldn’t really have it any other way. My parents love me and I feel comfortable with what I do.*" Kuru takes a sip of water from a small canteen on her hip.

"*Business is the same as always, nothing special about it honestly. I know I will grow up to take care of the dining hall, it is a very nice place after all. I wouldn’t change a thing about it.*"

You tell her that’s good to hear, you’re glad she enjoys what she does.

Kuru gives you a warm smile, "*Cool, thanks, I must get back to work now though. Bye.*"
She unceremoniously stands up and leaves you alone for the time being. You exit the dining hall once you’ve decided there’s nothing left for you at this time.

[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "kuru.kuru_job"
npc: "kuru"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kuru.as:59"
todo: 1
---
You want to get to know how she feels about working here, how she does it, and what it’s like dealing with the people.

"*It’s all well,*" she replies, placing a platter full of glasses on the table and sitting down. "*Most people are very pleasant and besides, we’re all trying to get back to business. For many, there’s not too much time to socialize, so it’s best to finish your food and get back to work.*"

Kuru glances around nervously, "*There is this one guy… I’m not saying names, but I swear, he’s out there… hunting for his next victim every time he eats. I’ve seen the way he eyes other guys, why other guys specifically?*" She shakes her head. "*Other than that creep, it’s calm and actually rather pleasant dealing with other people, sometimes they have something exciting that happened earlier today.*"

"*I still remember when my parents told me it was time I learned how to manage the dining hall, cleaning up, and interacting with the others. I was so scared, but it was actually easy since I knew most of the people, I didn’t need to be nervous around them.*"

Kuru glances at the platter beside the table again. "*I must get back to work now though, bye.*"

She quickly stands up, picking up her things before leaving you.
[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "kuru.kuru_locals"
npc: "kuru"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kuru.as:74"
todo: 1
---
You want to get to know more about the people in the village. After all, being the waitress of the dining hall she must have heard many interesting stories and tales from the other trolls and have a good sense of the people around the village. 

"*The people here are nice,*" Kuru replies, placing the platter on the table and sitting beside you. "*It can be a little hectic at times. Plenty of people are trying to do things quickly to get back to their business, whatever it may be. What do they do in their free time I’m not sure. I’m just cleaning the tables and serving the food my parents prepare.*"

"*I must say though,*" she states, giving a nervous glance around the room, "*While most trolls are calm and peaceful, that only makes the worst seem worse. Trust me, there are some nasty people even in this village, but we can’t do anything about it because everyone serves an important role, no matter how small it may seem.*"

Kuru looks at the platter on the table again. "*Speaking of which, I best get back to my job, after all, the food won't serve itself.*"

She quickly stands up, picking up her things before leaving you.
[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "kuru.kuru_exit_dialogue"
npc: "kuru"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Kuru.as:87"
todo: 1
---
[if (todo("TrollVillage.ZenjiFollowing"))]After another minute Zenji returns.

"*Alright, let's get going back ta camp, sound good, [name]?*"

You nod, deciding it’s about time to go back home with your lover.
[else]You decide to head home for the time being
[/if]

<<<SCENE>>>
---
id: "yenza.yenza_checks"
npc: "yenza"
image: null
gates: []
effects: []
choices: [{"label": "Apologize", "goto": "yenza.yenza_apology", "if": "(((todo(\"TrollVillage.YenzaUnlocked\") == 0)) && !(!(todo(\"TrollVillage.ZenjiFollowing\"))))"}, {"label": "Berate", "goto": "yenza.yenza_berate_part1", "if": "(((todo(\"TrollVillage.YenzaUnlocked\") == 0)) && !(!(todo(\"TrollVillage.ZenjiFollowing\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:17"
todo: 3
---
[if ((todo("TrollVillage.YenzaUnlocked") == 0))][if (!(todo("TrollVillage.ZenjiFollowing")))][if ((((player.femininity > 30) || hasBreasts()) && !(flag.LOW_STANDARDS_FOR_ALL)))]Your eyes roam around until you decide to approach the rather beautiful looking troll sitting by herself.

As you approach she notices you. She scrunches her face in disgust. As you get closer she scoffs and turns away from you.

It looks like she doesn’t want to even look at you right now, what is her deal anyway?
[do goto troll_village.enter_the_village][else]You decide to approach the rather beautiful looking troll sitting by herself. She looks toward you and raises an eyebrow as you approach her.

"*I don’t think I ordered a tall glass of water, and yet here you are.*" She eyes you up and down, taking an extended look at your groin.
[if (!(hasCock()))]"*I’ll pass, move along now, I don’t have time for nonsense.*"

She’s very blunt. It would seem she doesn’t even want to talk to you. You decide to leave the diner.
[do goto troll_village.enter_the_village][else]"*Mira, incluso un poco de yapa para mí… You sure have a lot going for you, don’t you? Sit down, I haven’t properly introduced myself…*"

She turns toward you, her pristine face and long eyelashes bat at you as she displays her cleavage for you. Her breasts are easily D cups.

"*The name’s Yenza, and you are..?*"

You tell Yenza your name.

Yenza gives you a sultry glare, "*[name]... I like that name…*" She leans in closer, encroaching on your personal space.

"*Listen, why don’t the two of us get to know each other later? My house is part of my tailoring shop, just ask anyone, they’ll tell you where it is. I best… get going…*"

Yenza leaves, leaving a fresh, sweet fragrance in her trail as she sashays away.

Once she’s gone you decide to leave the diner, perhaps you could visit her right now?
[do goto troll_village.enter_the_village][/if][/if][else]Your gaze roams around until you see a rather beautiful looking troll lady by herself. Your attention shifts to Zenji sitting between the two of you, he’s giving you a concerned look. He has been sitting between you and the lady the entire time you suppose.

"*[name]... we should go… Don’t… don’t look...*" He stands up, gesturing for you to follow him.

Instead of following him, your gaze reflexively shifts back around to notice a very beautiful troll standing up now. She is the pinnacle of perfect femininity, with an hourglass figure and long, dark green silky hair. She is approaching fairly quickly. You barely have enough time to blink and she’s already positioned over the other side of the table, giving you a full view of her cleavage.
"*So, I see you found the tattered scraps of man I left behind, have you?*" She smirks, "*Has he been a good little boy? Trust me, I know just how tiny he is. Calling him a man is an overstatement.*"

You want to leave, but something compels you to stay. You can’t explain what, but there’s a certain gravity she has over you.

"</i>Don’t mind the tool slouching at the door, he’s just upset that you’ll never amount to anything like me. It is a shame, really... He had so much to offer me before his mommy had to save the day. Besides, I know seeing me talk to you will make him a mess.</i>"

She snickers, pointing at Zenji, </i>Look at the stupid look he has on his face, growling in his little corner. He’s such a baby! Trust me, he didn’t even know what to do the first time I was with him in bed. I’d say I feel sorry for you, but… Well, I don’t want to lie directly to your face, now do I? Good luck with that wreck.</i>"

Yenza leaves, smirking at Zenji as she passes by him at the doorway, copping a feel, much to Zenji’s disgust. Her hand shifts around his waist, groping the base of his tail as well. Zenji practically leaps in fear once she touches his tail.

Yenza giggles, amused before leaving.

Zenji shudders after being sexually assaulted before marching up to you, clearly upset, "*[name]. What. Did. I. Say?*"

Thinking quickly you consider what you want to say.
[/if][else][if (((player.femininity > 30) && !(flag.LOW_STANDARDS_FOR_ALL)))]As you near in, her gaze shifts towards you and she rolls her eyes. She stands up and leaves, not even bothering to look at your direction again.

Once she’s gone you figure there’s nothing left for you to do and you leave the diner as well.
[do goto @camp][else]As you near her, her gaze eyes you up and down.

"*[name], back again? Our last chat ended so soon, and yet, I still don’t have anything left to offer here.*" She swirls her finger in her glass of juice, bringing it up to her lips and giving it a long, sultry lick.

"*Why don’t you meet me up at my house later and we can… chat… In private…*" she states before standing up and sashaying away.

She’s very evasive and yet persistent. If you want to talk to her, you probably need to go to her house.

Once she’s gone you decide to leave the diner as well seeing as there’s not much left for you to do.
[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "yenza.yenza_home"
npc: "yenza"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "yenza.yenza_appearance", "if": "(((!(todo(\"TrollVillage.ZenjiFollowing\"))) && !(((hasBreasts() || (player.femininity > 30)) && !(flag.LOW_STANDARDS_FOR_ALL)))) && !(!(hasCock())))"}, {"label": "Titjob", "goto": "yenza.yenza_titjob", "if": "(((!(todo(\"TrollVillage.ZenjiFollowing\"))) && !(((hasBreasts() || (player.femininity > 30)) && !(flag.LOW_STANDARDS_FOR_ALL)))) && !(!(hasCock())))"}, {"label": "Cowgirl", "goto": "yenza.yenza_cowgirl", "if": "((((!(todo(\"TrollVillage.ZenjiFollowing\"))) && !(((hasBreasts() || (player.femininity > 30)) && !(flag.LOW_STANDARDS_FOR_ALL)))) && !(!(hasCock()))) && (cockThatFits(40)))"}, {"label": "Submit", "goto": "yenza.yenza_submit", "if": "((((!(todo(\"TrollVillage.ZenjiFollowing\"))) && !(((hasBreasts() || (player.femininity > 30)) && !(flag.LOW_STANDARDS_FOR_ALL)))) && !(!(hasCock()))) && ((todo(\"TrollVillage.YenzaUnlocked\") >= 4)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:108"
todo: 3
---
[if (todo("TrollVillage.ZenjiFollowing"))]Zenji clutches your wrist, pulling you back to him gently, "*[name]... Let’s not do dat. Sound good? Yeah, okay, let’s leave.*"

Zenji is adamant about not going to her house. It’s probably for the best, it’d only stir more trouble.
[else][if (((hasBreasts() || (player.femininity > 30)) && !(flag.LOW_STANDARDS_FOR_ALL)))]You knock on the door. After a few minutes of waiting, nobody responds, so you decide to take your leave
[else]You knock on the door. It doesn’t take long until you hear footsteps approach and Yenza opens the door.

Yenza speaks softly with a sultry tone, "*[name], it’s you again. Come in…*"

She guides you into her home, it’s small and comfortable. You don’t see much of it as she quickly drags you to her bedroom. Her scent is sweet and overpowering, almost attacking your nostrils.

"*Let’s get straight to business, I know why you’re here, and I’m not taking no for an answer.*" She leans closer, copping a feel from your crotch.
[if (!(hasCock()))]Her hand goes uninterrupted as she attempts to grope a bulge that does not exist.

"*Ew, get the fuck out of here, now!*" She turns her back against you and refuses to look at you.
With nothing left to do, you take your leave.
[do goto troll_village.enter_the_village][else]Her soft, gentle fingers grope at your length. You’re stuck with her now, what do you want to do?
[if ((todo("TrollVillage.YenzaUnlocked") >= 4))]You feel your mind grow clouded when you’re near her. Her scent is getting to you, desperate for more of her presence. You need her now more than ever, you want to be with her forever.

[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "yenza.yenza_talk_options"
npc: "yenza"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "yenza.yenza_appearance"}, {"label": "Titjob", "goto": "yenza.yenza_titjob"}, {"label": "Cowgirl", "goto": "yenza.yenza_cowgirl", "if": "(cockThatFits(40))"}, {"label": "Submit", "goto": "yenza.yenza_submit", "if": "((todo(\"TrollVillage.YenzaUnlocked\") >= 4))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:141"
todo: 2
---
[if ((todo("TrollVillage.YenzaUnlocked") >= 4))]You feel your mind grow clouded when you’re near her. Her scent is getting to you, desperate for more of her presence. You need her now more than ever, you want to be with her forever.

[/if]

<<<SCENE>>>
---
id: "yenza.yenza_appearance"
npc: "yenza"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "yenza.yenza_appearance"}, {"label": "Titjob", "goto": "yenza.yenza_titjob"}, {"label": "Cowgirl", "goto": "yenza.yenza_cowgirl", "if": "(cockThatFits(40))"}, {"label": "Submit", "goto": "yenza.yenza_submit", "if": "((todo(\"TrollVillage.YenzaUnlocked\") >= 4))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:154"
todo: 2
---
Yenza is a female troll, the pinnacle of femininity. In fact, she’s the only troll you’ve seen with such a perfect figure and incredibly feminine features.

She is currently clad in a silk, button-up blouse and silken underwear, currently not wearing anything else.

She is 7’2" tall, covered in light green fur and dark green frizzled hair that extends down to her neck. She has a jaw-droppingly feminine face with full lips and high cheekbones. Sticking out from her mouth are two ivory tusks, curling upward, each about 6 inches long. Her grey, almond-shaped eyes are adorned with perfectly long and luscious eyelashes. Her gaze peers at you lecherously. Her nose is still pronounced, but not as bulbous as most trolls. Her long ears are still covered in fur, pointed at the tip.

She carries a perfect hourglass figure with D cup breasts, easily the largest breasts any troll has in the village. Her body is softy with underlying hints of muscle tone, perfect and ready for your touch. She has the standard features you’d expect on a troll. Four fingers and toes, covered head to toe in soft cuddly fur.

She speaks up, "*Are you just going to stare? I’m not just an object you know. I wonder how long until you realize you’re the only toy here.*"
[if ((todo("TrollVillage.YenzaUnlocked") >= 4))]You feel your mind grow clouded when you’re near her. Her scent is getting to you, desperate for more of her presence. You need her now more than ever, you want to be with her forever.

[/if]

<<<SCENE>>>
---
id: "yenza.yenza_titjob"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:168"
todo: 1
---
You tell her that you’re ready, after all, that’s why you’re here.

She smirks as she guides you to the bedroom.

"*Let’s get out of these clothes…*" She states as she unbuttons her blouse, letting it drop to the floor as she shimmies out of her panties.

[if (((!(player.lowerGarment.isNothing) || !(player.upperGarment.isNothing)) || !(player.armor.isNothing)))]She approaches you and quickly makes way with your [armor] setting all of your clothing aside, making sure she has a full view of your body

[/if]"*Lie down, my little plaything…*" she instructs once she’s ready.

You follow her guidance, lying down on her soft, plushy bed. She slinks up the bed, resting her breasts against your [legs]. The fur on her breasts tickles you gently, the soft texture of her is tantalizing as you can feel yourself erecting to full mast.

She gives you a sultry wink as she crawls up on your body, "*Let’s start with a little foreplay, pet. Let me introduce you to the girls...*"

She places your length in between her full, voluptuous breasts. Lifting her chest up and down along your length. She lowers her long, grey tongue down to the tip of your length, fondling your erection with a sultry grin.

You thrust against her, wanting to get more out of the situation, needy for her soft grace. Her hands stretch out to your stomach, pressing you firmly down onto her bed.

"*Bad boy! We got at my speed. Naughty boys don’t get to cum.*"

She continues working her soft, pliable breasts against your length, breaking down your resistance.

You squirm underneath her, pre begins to leak from your shaft in arousal.

She lifts her head back, without breaking eye contact. Circling her index along the tip of your penis, she drags up your pre with her furred fingers. She coats the precum along the top of her breasts, giving you a seductive stare before licking her finger clean.

You can feel your orgasm impeding, her seductive stare only works to enhance your arousal.

The woman before you cups the underside of her breasts as she presses them together, covering your length with her bust. She works up and down your length with slow ministrations.

You can feel your shaft twitch beneath her, ready for release.

Yenza squeezes her full breasts on you tighter, "*That’s a good boy… cum for me.*"

You moan in pleasure as your orgasm hits, cumming all over her full breasts.

She drags a finger to her cum coated breasts, licking up the residue. "I’ve had better… Now you better lick me clean.</i>"

The troll woman crawls over your body, bringing her breasts closer to your face. You lean up to get closer to her, licking up your cum from her breasts and cleaning her off.

"*This is your reward for being a good boy this time. Go along now, I need not waste any more time with you for now…*"

You leave her room in a stupor, her scent lingers in your nostrils. You make sure to pick up all your belongings before exiting.

<<<SCENE>>>
---
id: "yenza.yenza_cowgirl"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:216"
todo: 1
---
You tell her that you’re ready, after all, that’s why you’re here.

She smirks as she guides you to the bedroom.

"*Let’s get out of these clothes…*" She states as she unbuttons her blouse, letting it drop to the floor as she shimmies out of her panties. [(pc not nudist) She approaches you and quickly makes way with your [armor] setting all of your clothing aside, making sure she has a full view of your body.

"*Lie down, my little plaything…*" She instructs once she’s ready.

You oblige to her wishes, splaying your body over the bed for her.

She straddles your legs, cupping your length in her soft hands. Her tender fingers coax your length to full mast.

She brings up her fingers to her mouth, lewdly sucking on her hand as she lubricates it with her tongue. She brings her hand back down, now covered in her wet and sticky saliva. Once she’s thoroughly coated your length in her spit she lifts herself above your throbbing erection.

You can feel her nether lips graze the tip of your length, taunting you with her denial of entry. You squirm beneath her, desperate for more of her soft presence, eager for entry. You buck against her, trying to fit your length in yourself.

She pushes you back down, "*Now, now, naughty boys must wait for their turn.*"
She gropes at your chest, fondling your pectorals before she begins to lower herself around your girth.

She moans softly as he penetrates herself on you. Her sweet, refreshing scent coats your nostrils as your vision blurs. The only thing you can concentrate on is her presence before you as she grips your length with her inner walls.

You moan softly, bucking slightly against her, she doesn’t reprimand you this time as she bounces herself atop your length, her full breasts jiggling softly from the force of her bouncing.

Her grip on your erection tightens as she moans louder. She places her hands on your shoulders, holding onto you to keep her balance. You can feel yourself nearing the edge as well, her vice-like grip on your shaft tightens as she squeezes onto you, trying to coax you further to the edge.

You try to hold onto her hips so you can thrust into her with ease, but she swats your hand away.

"*Does my toy want my hips? Perhaps if you’re a good boy I’ll let you touch me…*" She mutters as she continues grinding against you.

You can’t take her constant teasing anymore. The combined pleasure from her tight grip against your girth finally pushes you over the edge. You thrust into her awaiting womb, cumming with pent up intensity. She moans again, softer this time as she reaches her climax. You can feel her cool girlcum coat your length, combining with your fluids as she slips out of you with ease.

"*Not the best... I can tell you’re not from around here… Ah, well, perhaps I’ll just need to train my pet a little more.*" She says with a snicker.

The air grows thicker as her sweet scent becomes overpowering. Her smug aura mocks you as you black out.

You wake up with all of your possessions at your camp. You’re unsure what happened, but you’re not missing anything.

<<<SCENE>>>
---
id: "yenza.yenza_submit"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:257"
todo: 2
---
Her scent is enthralling as her gravity begins to surmount you. Her presence is overwhelming as if the only thing you could ever think about is her. Her hands roam over your figure, the only thing you’re able to concentrate on is her silky dark green hair.

You stagger about in your stupor, drunk on lust and her sweet scent. Your vision blurs and before you know it you’re naked on her bed, she’s straddled on top of you.
[if (todo("ZenjiScenes.ZenjiMarried"))]You hear the door to her bedroom burst open, Zenji stands at the frame infuriated. 

"*YOU! GET AWAY FROM [name]! NOW!*" he shouts

"*Oh, if it isn’t one of my pets coming back to me?*" Yenza replies as she dismounts you.

"*I am not your pet, neither is he.*" Zenji states, gesturing toward you

Yenza stands at the side of the bed, arms folded over her breasts. "*Just give in, Zenji. [name] already has. Make things easier on yourself, you know you want to.*"

Zenji roars before charges at her, ramming his head into her midriff. Yenza screams as she’s knocked back against the wall. She falls over, dazed, and unable to pick herself up.

Before she has time to react or say anything, Zenji quickly picks you up along with all your possessions.

He carries you back to camp safely, once he makes sure the coast is clear he rests you on his bedroll.

He speaks softly, gently caressing your face, "*[name]... Are you okay..?*"

Zenji shakes his head before you can respond

"*Please, [name]... I can’t lose you, I figured wit all de time ya spent away from me dat it could only be one ting. Besides, word travels fast in de village, it was only a matta of time before I heard de news.*"

"*You’re going to take a break from de village for now. I’ll make sure of it.*"
[do goto @camp][else]Your length aches, throbbing desperately from between her plush backside. She grinds softly against you, pressing your shaft against her backdoor. She slowly slides against you, coaxing more pre to emerge from your length.

"*That’s a good boy,*" she croons, "*I think maybe it’s about time I gave you some… proper treatment.*"

She lifts her body, penetrating herself on your shaft, grinding against you gently. Your wit dims and vision clouds further, the only thing you can concentrate on is the pleasurable feeling of her cunt clamping down on your length, squeezing you gently and trying to milk you of everything you’re worth.

You buck against her and she doesn’t reprimand you. It’s but mindless fucking and she’s the only thing that concerns you now. Yenza is your queen, your master, your goddess… The only thing that has any meaning anymore.

You spend hours beneath her, filling her up with your seed, desperate for more of her warmth.

Once she’s done with her toy she leaves you on the bed, tying you up for later use. You don’t resist, the gravity she has over you is insurmountable and the sweet scent she exudes is more than enough to keep you wanting more.

This is your life now, nothing more than Yenza’s next pet.
[do fx gameOver()][/if]

<<<SCENE>>>
---
id: "yenza.yenza_apology"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:306"
todo: 7
---
You apologize, you’re not sure what happened or why she was so hostile.

Zenji growls, "*[name]. Why?! Why would you do dat when I specifically told ya not to?! I told you not to talk to her, and follow me. You didn’t listen. Look, I dunno if tings are gonna work out if you’re gonna be like dis.*"

You tell Zenji to take a deep breath and relax, you’re sorry to have provoked him, you didn’t mean to hurt him.

"*I AM CALM!*" he shouts, "*YOU ARE THE ONE WHO’S DOING MORE HARM THAN SHE IS!*" His face is turning red, tears are streaming down his face. "*SHE IS JUST A BITCH THAT RAPED ME. WHOM OF WHICH YOU NEVER SHOULD’VE TALKED TO! YOU DISOBEYED ME, I TOLD YOU TO COME WITH ME! YOU’VE TAKEN IT TOO FAR! I TOLD YOU NOT TO TALK TO HER! WHAT DID I SAY?! ¡CALABAZA! WHAT DID I SAY?!*"

You’re taken aback, you’ve never heard Zenji raise his voice before. You’re not sure what to say right now.

Zenji notices the look on your face before his expression turns from rage to sorrow as he collapses to the ground after making such a scene. He’s curled up into a fetal position with his tail tucked between his legs, bawling his eyes out.

"*I… I am so sorry, [name]... I didn’t mean to say dose tings… I just… I… I...*"

You kneel close to him, gently stroking his back, telling him that it’s okay, he just had a lot of emotions to work out. You can tell that’s been bottled up for who knows how long.

Zenji continues crying, tears are still streaming down his face. He wipes his nose with his arm, unable to make out a coherent sentence.

After a minute of crying it out, Zenji finally speaks up through the sniffling. "*Please, [name]... go home, leave me alone... I’ll… I’ll be back later…*"

If that’s what he wants you’ll leave him be.
**Zenji has temporarily left the camp.**[if ((1 < 21))][do fx createStatusEffect("CombatFollowerZenji", round((((50 + ((29 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (957 * flag.NEW_GAME_PLUS_LEVEL)) * (1 + (0.2 * todo("player.newGamePlusMod()"))))), (((145 + ((5 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (165 * flag.NEW_GAME_PLUS_LEVEL)) + ((1 + floor((((145 + ((5 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (165 * flag.NEW_GAME_PLUS_LEVEL)) / 5))) * todo("player.newGamePlusMod()"))), 0, 0)][if ((1 == 2))][do flag PLAYER_COMPANION_2 = "Zenji"][/if][if ((1 == 1))][do flag PLAYER_COMPANION_1 = "Zenji"][/if][else][do fx removeStatusEffect("CombatFollowerZenji")][if ((1 == 22))][do flag PLAYER_COMPANION_2 = ""][/if][if ((1 == 21))][do flag PLAYER_COMPANION_1 = ""][/if][/if][if ((flag.SLEEP_WITH == "Zenji"))][do flag SLEEP_WITH = ""][/if]

<<<SCENE>>>
---
id: "yenza.yenza_berate_part1"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:341"
todo: 1
---
You tell Zenji to grow a thicker skin, she’s just trying to peev him and he shouldn’t take it so seriously. He needs to man up.

Zenji grows furiously, "*I WILL NOT TOLERATE THIS! APOLOGIZE. NOW! YOU ARE BEING A BIGGER BITCH THAN SHE IS!*"

You fold your arms and refuse, not until he calms down.

Zenji curls his fist into a ball, punching your face in one swift motion.

You feel disoriented by how brutal his punch is before shaking it off.

Zenji shouts at the top of his lungs, "*GET OUT OF MY SIGHT, [name]! GET OUT! GET OUT! GET OUT!*"

Zenji is throwing a tantrum, slamming his foot repeatedly against the floor as tears stream across his face.

You sigh and roll your eyes as you take your leave, if he’s mature about this then he’ll realize what went wrong.

You decide to head back to camp

You begin to wonder if Zenji is ever going to return to you after that scene.
 **Zenji has been removed from the game.**[if ((flag.SLEEP_WITH == "Zenji"))][do flag SLEEP_WITH = ""][/if][do flag ZENJI_PROGRESS = -(1)]

<<<SCENE>>>
---
id: "yenza.yenza_berate_part2"
npc: "yenza"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yenza.as:371"
todo: 7
---
While taking a moment to relax, you hear heavy footsteps approaching. You look over and see Zenji with a solemn look on his face.

"*[name]... I’m… I’m sorry for dat… for what happened yesterday… I just… Dat girl, she’s put me through a lot and seeing her talk ta ya just broke me… It hurt a lot to see you wit her… It was as if she were coming after you as well… I guess I’m still an immature baby like she said. I can’t even control myself when I’m around her.*"

You assure Zenji that he is not immature, he is your lover and he means the world to you. She was the immature one by purposefully trying to get under his skin.

"*I guess you’re right, [name]. I was just scared that I’d see her again. Part of de reason why I left was that every time I saw her she’d give me dat stare… I was afraid you’d see me as less of a man when I was near her. I’m just… It’s scary to know dat people are out dere dat only want what dey want wit no care fa others. I always fear dat I may lose you or get hurt again, I don’t want to be hurt, I don’t want you to get hurt. I guess de only thing I felt like I could do was run away from my problems... We can talk about dis later, I’m just glad to be here wit you again. Please don't see me as less of a man for sharing my feelings.*"

You assure him that he's not less of a person for talking to you about himself.

Zenji pulls you in for a warm hug, holding you tightly as if he were to let go you’d be lost from him forever.

"*When I’m with you it’s not so scary because I know you won’t hurt me. I love you, [name]. I love you so much...*"
[if (!(todo("TrollVillage.ZenjiFollowing")))][if ((1 < 21))][do fx createStatusEffect("CombatFollowerZenji", round((((50 + ((29 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (957 * flag.NEW_GAME_PLUS_LEVEL)) * (1 + (0.2 * todo("player.newGamePlusMod()"))))), (((145 + ((5 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (165 * flag.NEW_GAME_PLUS_LEVEL)) + ((1 + floor((((145 + ((5 * round(((player.level - 20) / 5))) * flag.NEW_GAME_PLUS_LEVEL)) + (165 * flag.NEW_GAME_PLUS_LEVEL)) / 5))) * todo("player.newGamePlusMod()"))), 0, 0)][if ((1 == 2))][do flag PLAYER_COMPANION_2 = "Zenji"][/if][if ((1 == 1))][do flag PLAYER_COMPANION_1 = "Zenji"][/if][else][do fx removeStatusEffect("CombatFollowerZenji")][if ((1 == 22))][do flag PLAYER_COMPANION_2 = ""][/if][if ((1 == 21))][do flag PLAYER_COMPANION_1 = ""][/if][/if][do goto @ext:loverZenjiMainCampMenu][/if][if ((todo("TrollVillage.ZenjiSleep") && (flag.SLEEP_WITH == "")))][do flag SLEEP_WITH = "Zenji"][/if]

<<<SCENE>>>
---
id: "yubi.talk_with_yubi"
npc: "yubi"
image: null
gates: []
effects: []
choices: [{"label": "Herself", "goto": "yubi.talk_with_yubi__yubi_herself", "if": "(!(!(todo(\"TrollVillage.YubiUnlocked\"))))"}, {"label": "Elders", "goto": "yubi.talk_with_yubi__yubi_elders", "if": "(!(!(todo(\"TrollVillage.YubiUnlocked\"))))"}, {"label": "The People", "goto": "yubi.talk_with_yubi__yubi_people", "if": "(!(!(todo(\"TrollVillage.YubiUnlocked\"))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yubi.as:12"
todo: 3
---
[if (!(todo("TrollVillage.YubiUnlocked")))][if (todo("TrollVillage.ZenjiFollowing"))]Zenji speaks up, "*I’ll be back, [name]. I gotta use da restroom.*"
[/if]You see an older troll sitting by herself, she is wearing little clothing aside from her cloak that covers her entire back and simpler garb beneath it. Her cloak is ornate, but the peasant-like rags she wears beneath almost gives her a sense of humility. She is of average height compared to other trolls and is hunched over a drink. Most notably her tusks grab your attention, they’re longer than most trolls you’ve seen so far, easily almost a foot long.

She talks an exaggerated sip from the juice, "*Mucho mejor.*" She mutters.

You decide to approach her, as you do so she continues staring intently at her drink. You sit beside her and she still doesn’t even register you.

Her head slowly tilts over to you, a tired expression is plastered across her face. She speaks in a fairly slow manner, "*Hello… You must be new here, I don’t recognize you. I am Yubi, the lead elder of the village. And you are..?*"

You tell Yubi your name.

"*[name]... Hmm…*"

She stares back at her drink. "*Sorry, I’m not in the mood to chat, but it was nice speaking to you.*" Her gaze doesn’t budge, she seems intent on being alone for now. "*If you have any further query, I’m afraid I cannot help you at this time, perhaps later, but not now.*"

You decide to leave her alone for now, it appears she’s not in the mood for speaking at this hour. Once you exit the diner you consider what you want to do now.
[do goto @camp][else]You see Yubi sitting by herself again, staring intently at her cup of juice. You decide to approach her.

She doesn’t turn to face you, "*Hello, [name]. It’s nice to see you again… Is there something you wanted to talk about?*"
[/if]

<<<SCENE>>>
---
id: "yubi.talk_with_yubi__yubi_herself"
npc: "yubi"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yubi.as:46"
todo: 0
---
You ask Yubi to tell her more about herself, how did she get to where she is now, and if she enjoys what she does.

"*My name is Yubi…*" She sighs, "*I am Chief Elder of our village. We call ourselves trolls because in the earliest days when we made this place our home, females were ill-mannered and violent. It was common for a female to cast out her scent to lure as many different men to her, this is known as trolling. I don’t know how or when, but the name stuck with us and we’ve called ourselves trolls ever since.*" She takes a deep sigh, "*I often miss the days I read about when we kept a large part of our drow ancestry and could turn to stone if we spent too much time in the sun... All this light is irritating, and this fur gets too hot…*"

Yubi shakes her head, "*The title of troll has since lost its significance because it’s frowned to abuse our power over men and I keep the people in check to the best of my abilities.*"    

"*Alas, I grew up as a descendant from a long line of elders. The title of elder isn’t inherited, it’s earned. I worked to stay in line and I do my best to keep the people happy to the best of my abilities…*" Her voice trails off. "*I enjoy what I do… It can be difficult to make everyone happy, but that’s why I’m not the only elder.*"

She stares deeply into her cup of juice. "*I best get going now, [name].*" She stands up without another world and leaves for her unnamed reasons.

You decide to leave the diner as well.

<<<SCENE>>>
---
id: "yubi.talk_with_yubi__yubi_elders"
npc: "yubi"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yubi.as:62"
todo: 0
---
You ask Yubi about the other elders and if they’re living up to expectations and keeping things regulated with her.

Yubi sighs softly, "*The other elders are nice, they keep things in check with me. We have Kal’ji, he focuses mostly on the economy and social events; he's also the only man in the council. Maru, she focuses on health and resource management so the people are safe, healthy and that we have a proper amount of supplies for a new generation. Lastly, there’s Akuri, she focuses on justice and enforcing laws. I do whatever’s left really. City-planning, managing trade with outsiders and watching over the other council members among other things.*"

She pauses for a moment, "*Everyone seems to work well together, but maybe I can’t speak for them… So far everything seems fine. Everything looks fine in my eyes at least.*"

Yubi sighs again, "*I really should get going now.*" She picks up her drink and leaves the diner with her cup.

Once she’s gone you decide to leave the diner as well.

<<<SCENE>>>
---
id: "yubi.talk_with_yubi__yubi_people"
npc: "yubi"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/TrollVillage/Yubi.as:76"
todo: 0
---
You ask Yubi how it is managing the people and how she views their society as a whole.

"*The people are boring, they all want the same thing and don’t enjoy change. Some people claim they want change, but I know that any significant changes will stir fear and distress in everyone. I keep things the same and try not to change anything if possible. It works and nobody cares that nothing changes anyway. We like having things simple and repetitive. I suppose people are too busy to realize how boring things can be. I have a lot more free time than people realize because I know how to get things done on time.*"

Yubi shrugs, still looking at her cup of juice. "*Same thing, really. The people never speak up, they’re too shy anyway. Nothing changes and they like it that way, so it’s not difficult to keep people in line.*"

She sighs again, "*I best get going now.*" She picks up her drink and leaves the diner with it.

Once she’s gone you decide to leave the diner as well.
