<<<PACK>>>
<<<SCENE>>>
---
id: "ingnam_farm.menu_farm"
npc: "ingnam_farm"
image: "location-ingnam-farm"
gates: []
effects: []
choices: [{"label": "Work", "goto": "ingnam_farm.work_at_farm"}, {"label": "Leave", "goto": "ingnam.menu_ingnam"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngnamFarm.as:15"
todo: 0
---
As you make your way up the dirt road to the farm, you immediately see the vast bountiful acres of crops ripe for harvest and dairy cows idly grazing in the fields by a large weather-worn barn. A wooden windmill creaks quietly nearby a quaint two-story homestead.[if ((flag.INGNAM_FARMER_MET <= 0))]

You hear a rustling from the swaying cornfield and instinctively tense up for a fight. To your relief, it is the farm's owner who emerges. The farmer is a woman of average build and she is modestly garbed in overalls. Wiping away her sweaty blond locks from her flushed face, she walks up to greet you with a warm smile.

"*I heard rumors that you're going to be the Champion of Ingnam, is that true [name]?.*" the young farmer asks nervously. You affirm somberly, yes, you are the next Champion. Tears start to well up in her eyes as her voice begins to crack with emotion "*I've known you since we were kids, I can't believe I won't be seeing you again [name]... This has to be some mistake.*"

You embrace her and tell the shaking farmer that it is for the good of the village. As her tears start to roll down her reddened cheeks, you stroke her hair soothingly, whispering that everything will be fine.

After talking about your upcoming task, the farming girl calms down and offers you some gems, "*You can still work here to get some gems. I'll pay you ten gems for each hour you work. This should help you out while on your journey...*"[do flag INGNAM_FARMER_MET = 1][/if]

You could help out the farmer with some work for gems.

<<<SCENE>>>
---
id: "ingnam_farm.work_at_farm"
npc: "ingnam_farm"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngnamFarm.as:33"
todo: 5
---
[if (((player.fatigue + 10) > todo("player.maxOverFatigue()")))]You are too exhausted to work at the farm![do goto ingnam_farm.menu_farm][else]You let the farmer know that you're here to work on the farm.[if ((roll("ingnam_farm.work_at_farm#1:0", 3) == 0))]

"*Great! The stable needs cleaning. I understand it's not for the faint of heart but I promise you'll be rewarded,*" the farmer says. She guides you to the stables and hands you the shovel for cleaning[if (flag.SILLY_MODE_ENABLE_FLAG)] and a clothespin to clip your nose shut[/if].

You spend half an hour cleaning the muck out of the stable. When you're finished cleaning the muck, the farmer comes back to you and instructs you to change the straw piles. You do as she instructs, sweeping all the old straw piles into one large pile. Finally, you spend the rest of the hour laying a new layer of straw for the horses to lay on.

"*I'll take care of these from here. Thank you for helping me. You've taken some of the load off my burden. Here's your payment,*" she says. She hands you ten gems.[do fx fatigue(10)][else][if ((roll("ingnam_farm.work_at_farm#1:0", 3) == 1))]

"*Great! I could use a hand harvesting crops,*" she says, "*We need ten full baskets of crops.*"

She escorts you to the field where the crops grow. She hands you a stack of baskets so you can collect the crops. "*We'll harvest the crops. You only need to fill ten, I'll take care of the rest,*" she says.

You pick the corn husks from the plant one by one and put them into a basket. This continues until the basket gets full after which you switch to another empty basket. You get back to harvesting and repeat until all the baskets are full. The farmer comes to see that you've filled all the baskets. "*Good work! I'll take care of things from here. Here's your payment,*" she says. She hands you the ten gems.[do fx fatigue(10)][else]

"*Great! The cows need to be milked. It should be a simple task,*" she says. She escorts you to the cow pen and says, "*Fill as many buckets as you can but make sure all the cows are milked. When you're done, we'll haul the buckets. I have things to attend to. Good luck!*"

You place a bucket under one of the cows' udders. You gently squeeze the udders. Milk squirts from its udders and into the bucket. When the milk flow stops, you move on to the next cow. You repeat the process, cow after cow.

By the time you've finished milking all the cows, you are left with ten full buckets of milk. The farmer comes back and says, "*Did you milk all these cows?*" You give her a nod and show her the full buckets of milk. "*Thank you. You know what? You deserve some free milk! Now would be a good time for some rest,*" she says happily. She fills a cup with milk and gives it to you. You promptly drink the milk. Wow, this stuff is delicious when it's freshly milked! After a good drink, you strike up a conversation with her.[do fx refillHunger(10)][do stat HP += 50]

After a few minutes of chatting, the break is over and you help her with hauling the buckets to her farmhouse, four at a time. After three trips, she gives you the final task of filling the milk bottles. You carefully pour the milk through a funnel into the bottle and when you manage to fill it, you move on to the next bottle. You repeat the process until the buckets are empty. "*Good work! You have finished your work! Here's your payment,*" she says as she hands you the ten gems you deserve.[/if][/if][if ((roll("ingnam_farm.work_at_farm#1:1", 2) == 0))]

You feel a bit stronger from all the hard work you've done.[do stat str += 1][do fx trainStat("str", 1, todo("player.trainStatCap('str', 25)"))][/if][if ((roll("ingnam_farm.work_at_farm#2:2", 2) == 0))]

Your efforts have helped to improve your stamina.[do stat tou += 1][do fx trainStat("tou", 1, todo("player.trainStatCap('tou', 25)"))][/if][if ((perk.HistorySlacker || perk.PastLifeSlacker))][do fx fatigue(-(2))][/if]

You walk back to Ingnam.[if ((player.hp > todo("player.maxOverHP()")))][do stat HP = todo("player.maxOverHP()")][/if][do stat gems += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "ingram_tavern.hear_rumors"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:42"
todo: 8
---
You ask the innkeeper if he has anything special to tell you.[if ((todo("IngramRumors") == 0))]

He nods and says, "*Let me tell you. You know what happens to the so-called 'champions'?*" 

You nod in response and he continues, "*Well... Nobody ever came back. I've seen twenty people depart over the course of my career. Twenty years. None of them ever returned. Who knows what happened to them? Some say they're abducted by an evil presence as soon as they set foot into the portal.*"

He looks at you and sniffles. "*Truth be told, you're going to be the Champion of Ingnam. You will be sent to the so-called 'portal' that is supposedly located in Mount Ilgast. I will miss your patronage at the inn. You're still welcome anytime.*"[else][if ((todo("IngramRumors") == 1))]

He nods and says, "*You know Mount Ilgast?*" 

You nod in response and he continues, "*Before I began my work as an innkeeper, I was an adventurer. I've explored Mount Ilgast once. There was something glowing. It's a portal but it's no ordinary portal. Even stranger was that there was something stirring in my groin. Honestly, I swear I never felt that sensation before. I winded up masturbating at the cave entrance just because of that warmth. As soon as I go near the portal, the warm sensation came back again. It's just strange, really strange. So I've hurried back to Ingnam and never visited the mountain again.*"

You thank him for telling you.[else][if ((todo("IngramRumors") == 2))]

"He nods and says, "*Do you want to know something special?*" You nod in response before he continues, "*One time I saw a man with cat ears and a tail. I thought they were just accessories, but he insisted it was real. I tugged on his ears, and it was... real. I thought he used a lot of glue, but he insisted that it was real. His ears do feel real. His tail even swished from side to side like it was an actual cat tail. He told me about something called 'Whisker Fruit' or something. So I guess that the food in the so-called 'demon realm' can change you.*

You ask him if he has some tips for you. He nods as he speaks, "*Yes. If I were you, I would eat them only as last resort. Even food that could transform you can make the difference between life and death.*" You thank him for the advice.

"*You're welcome. I have nothing left to tell you but you're always welcome,*" he replies.[else][if ((todo("IngramRumors") == 3))]

I shouldnt tell you this but since you are soon going to be sent through the portal, about 4 years before you were chosen as the next tribute, I was approached by a group of people being lead by somone named ChiChi.

They came to my inn for lodging and paid heavily to keep it hush hush because they planned to sneak through the portal the next day.

Before they left I heard them talking about setting up some kind of settlement if they succeed in surviving on the other side of the portal. If they survived they may be able to help you.[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "ingram_tavern.menu_tavern"
npc: "ingram_tavern"
image: "location-ingnam-inn"
gates: []
effects: []
choices: [{"label": "Order Drink", "goto": "ingram_tavern.order_drink", "if": "((!(((flag.INGNAM_PROLOGUE_COMPLETE > 0) && (flag.INGNAM_GREETED_AFTER_LONGTIME <= 0)))) && !(((((player.ears.type > todo(\"Ears.HUMAN\")) && (player.ears.type != flag.INGNAM_EARS_LAST_TYPE)) && (todo(\"IngramEarFreakout\") <= 0)) || ((((player.tailType > 0) && (player.tailType != flag.INGNAM_TAIL_LAST_TYPE)) && (todo(\"IngramTailFreakout\") <= 0)) && (flag.INGNAM_PROLOGUE_COMPLETE <= 0)))))"}, {"label": "Order Food", "goto": "ingram_tavern.order_food", "if": "((!(((flag.INGNAM_PROLOGUE_COMPLETE > 0) && (flag.INGNAM_GREETED_AFTER_LONGTIME <= 0)))) && !(((((player.ears.type > todo(\"Ears.HUMAN\")) && (player.ears.type != flag.INGNAM_EARS_LAST_TYPE)) && (todo(\"IngramEarFreakout\") <= 0)) || ((((player.tailType > 0) && (player.tailType != flag.INGNAM_TAIL_LAST_TYPE)) && (todo(\"IngramTailFreakout\") <= 0)) && (flag.INGNAM_PROLOGUE_COMPLETE <= 0)))))"}, {"label": "Stories", "goto": "ingram_tavern.hear_rumors", "if": "(((!(((flag.INGNAM_PROLOGUE_COMPLETE > 0) && (flag.INGNAM_GREETED_AFTER_LONGTIME <= 0)))) && !(((((player.ears.type > todo(\"Ears.HUMAN\")) && (player.ears.type != flag.INGNAM_EARS_LAST_TYPE)) && (todo(\"IngramEarFreakout\") <= 0)) || ((((player.tailType > 0) && (player.tailType != flag.INGNAM_TAIL_LAST_TYPE)) && (todo(\"IngramTailFreakout\") <= 0)) && (flag.INGNAM_PROLOGUE_COMPLETE <= 0))))) && ((todo(\"IngramRumors\") < 3)))"}, {"label": "Leave", "goto": "ingnam.menu_ingnam", "if": "((!(((flag.INGNAM_PROLOGUE_COMPLETE > 0) && (flag.INGNAM_GREETED_AFTER_LONGTIME <= 0)))) && !(((((player.ears.type > todo(\"Ears.HUMAN\")) && (player.ears.type != flag.INGNAM_EARS_LAST_TYPE)) && (todo(\"IngramEarFreakout\") <= 0)) || ((((player.tailType > 0) && (player.tailType != flag.INGNAM_TAIL_LAST_TYPE)) && (todo(\"IngramTailFreakout\") <= 0)) && (flag.INGNAM_PROLOGUE_COMPLETE <= 0)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:75"
todo: 4
---
The inn is a cozy little nook that exudes a warm and welcoming air. You see several guardsmen roaring with laughter over a few steins and a hand of cards, and some townsfolk chatting about random topics. The innkeeper stands behind the polished wooden counter, serving beverages to his patrons and cleaning up spilled drinks.[if (((flag.INGNAM_PROLOGUE_COMPLETE > 0) && (flag.INGNAM_GREETED_AFTER_LONGTIME <= 0)))][do goto ingram_tavern.welcome_back][else][if (((((player.ears.type > todo("Ears.HUMAN")) && (player.ears.type != flag.INGNAM_EARS_LAST_TYPE)) && (todo("IngramEarFreakout") <= 0)) || ((((player.tailType > 0) && (player.tailType != flag.INGNAM_TAIL_LAST_TYPE)) && (todo("IngramTailFreakout") <= 0)) && (flag.INGNAM_PROLOGUE_COMPLETE <= 0))))][do goto ingram_tavern.appearance_freakout][/if][/if]

<<<SCENE>>>
---
id: "ingram_tavern.welcome_back"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: "ingram_tavern.menu_tavern"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:95"
todo: 2
---
The innkeeper looks at you and says, "*Welcome back! I've missed you! How did your adventures go?*"

You tell the innkeeper about your adventures and how you've met various denizens in Mareth.

[if ((flag.TIMES_TRANSFORMED <= 0))]The innkeeper looks at you in awe and says, "*Wow, you haven't changed at all! How did you manage to stay in that strange realm for years and still be normal?*"[else][if (isRace("HUMAN", 1))]The innkeeper looks at you and says, "*I can see that you have changed a bit.*" [else]The innkeeper looks at you and says, "*I can see that you have changed quite a lot! Back then, before you left, you were a human. Now look at yourself!*"[/if][/if][if (((player.horns.count > 0) && (player.horns.type > 0)))]

"*Are these [if ((player.horns.type == todo("Horns.ANTLERS")))]antlers[else]horns[/if]? I can imagine they must be real,*" The innkeeper says before touching your [horns]. You can already feel his fingers rubbing against your [horns]. "*Yes, they're real and I think you look better,*" he says. You thank him for complimenting on your horns.[/if][if ((player.wings.type > 0))]

Next, he looks at your wings that sprout from your back and says, "*Wings? I've never seen a person with wings before!*" [if (todo("player.canFly()"))]You tell him that you can fly. To demonstrate, you guide the innkeeper outside and you grit your teeth with effort as you flap your wings and you finally launch off from the ground and fly around the town! The people of Ingnam, including your family and friends, look at you in shock and some even say, "*[He] can fly!*"[/if][/if]

PLACEHOLDER.[do flag INGNAM_GREETED_AFTER_LONGTIME = 1]

<<<SCENE>>>
---
id: "ingram_tavern.appearance_freakout"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: "ingram_tavern.menu_tavern"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:118"
todo: 8
---
The innkeeper stands up to see that there's something unusual with your appearance.[if ((player.ears.type > todo("Ears.HUMAN")))][if ((player.ears.type == todo("Ears.HORSE")))]

He says, "*Your ears... They look different! They look like horse's! I have no idea how your ears changed.*"[else][if ((player.ears.type == todo("Ears.DOG")))]

He says, "*Your ears... They look like dog's! I have no idea how your ears changed.*"[else][if ((player.ears.type == todo("Ears.CAT")))]

He says, "*Your ears... They look like cat's! I have no idea how your ears changed but other than that, you look much cuter with cat ears!*" He walks over to you and scratch your cat-ears. "*They look and feel so real,*" he says.[else]

He says, "*Your ears... They look like [race]'s! I have no idea how your ears changed.*"[/if][/if][/if][do flag INGNAM_EARS_LAST_TYPE = player.ears.type][/if][if ((((player.ears.type > 0) && (player.tailType > 0)) && todo("player.hasLongTail()")))]Next, he walks behind you, taking a glance at your tail.[/if][if ((player.tailType > 0))][if (todo("player.hasLongTail()"))]

He says with a surprised look, "*You have a tail now? Are you sure this is fake?*" You tell him that your tail is not fake; it's real. "*Prove it,*" he says as he tugs your tail. Ouch! That hurts! "*Sorry about that,*" he says, "*but that tail definitely looks and feels real! I think your tail does look nice.*"

You wag your tail and thank him for the compliment and he walks behind the counter.[/if][do flag INGNAM_TAIL_LAST_TYPE = player.tailType][/if]

<<<SCENE>>>
---
id: "ingram_tavern.order_drink"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: [{"label": "Beer", "goto": "ingram_tavern.buy_beer"}, {"label": "Milk", "goto": "ingram_tavern.buy_milk"}, {"label": "Root Beer", "goto": "ingram_tavern.buy_root_beer"}, {"label": "Back", "goto": "ingram_tavern.menu_tavern"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:147"
todo: 0
---
What kind of drink would you like?

**<u>Pricings</u>**
5 gems - Beer
2 gems - Milk
3 gems - Root Beer

<<<SCENE>>>
---
id: "ingram_tavern.buy_beer"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:162"
todo: 2
---
[if ((player.gems < 5))]You don't have enough gems for that.[do goto ingram_tavern.order_drink][else][do stat gems -= 5]"*I'd like a glass of beer please,*" you say. You hand over the five gems to the innkeeper and he pours you a glass of beer.

You kick back and drink the beer slowly. [do stat lust += 20][do fx refillHunger(10)][if (!(status.Drunk))][do fx createStatusEffect("Drunk", 2, 1, 1, 0)][do stat str += 0.1][do fx addCurse("inte", 0.5, 1)][do stat lib += 0.25][else][do fx addStatusValue("Drunk", 2, 1)][if ((statusv("Drunk", 1) < 2))][do fx addStatusValue("Drunk", 1, 1)][/if][if ((statusv("Drunk", 2) == 2))]

**You feel a bit drunk. Maybe you should cut back on the beers?**[/if][if ((statusv("Drunk", 2) >= 3))]

You feel so drunk. Your vision is blurry and you realize something's not feeling right. Gasp! You have to piss like a racehorse! You stumble toward the back door and go outside. [if ((hasVagina() && !(hasCock())))]You open up your [armor] and squat down while you release your pressure onto the ground. [else]You open up your [armor] and lean against the wall using one of your arms for support while you release your pressure onto the wall. [/if]It's like as if the floodgate has opened! 

It seems to take forever but it eventually stops. You look down to see that your urine has been absorbed into the ground. You close up your [armor] and head back inside.[do fx removeStatusEffect("Drunk")][/if][/if][do goto ingram_tavern.menu_tavern][/if]

<<<SCENE>>>
---
id: "ingram_tavern.buy_milk"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:202"
todo: 1
---
[if ((player.gems < 2))]You don't have enough gems for that.[do goto ingram_tavern.order_drink][else][do stat gems -= 2]"*I'd like a glass of milk please,*" you say. You hand over the two gems to the innkeeper and he pours you a glass of milk.

You drink the cup of milk. You feel calm and refreshed. [do fx fatigue(-(15))][do fx HPChange((maxHP() / 4), false)][do fx refillHunger(10)][do goto ingram_tavern.menu_tavern][/if]

<<<SCENE>>>
---
id: "ingram_tavern.buy_root_beer"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:218"
todo: 1
---
[if ((player.gems < 3))]You don't have enough gems for that.[do goto ingram_tavern.order_drink][else][do stat gems -= 3]"*I'd like a glass of root beer please,*" you say. You hand over the three gems to the innkeeper and he pours you a glass of root beer.

You drink the cup of root beer. Refreshing! [do fx fatigue(-(15))][do fx HPChange((maxHP() / 4), false)][do fx refillHunger(10)][do goto ingram_tavern.menu_tavern][/if]

<<<SCENE>>>
---
id: "ingram_tavern.order_food"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: [{"label": "Sandwich", "goto": "ingram_tavern.buy_sandwich"}, {"label": "Soup", "goto": "ingram_tavern.buy_soup"}, {"label": "Biscuits", "goto": "ingram_tavern.buy_hard_biscuits"}, {"label": "Trail Mix", "goto": "ingram_tavern.buy_trail_mix"}, {"label": "Back", "goto": "ingram_tavern.menu_tavern"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:235"
todo: 0
---
You take a seat and look at the menu. What would you like?

**<u>Pricings</u>**
5 gems - Sandwich
3 gems - Soup
5 gems - Hard biscuits (Packed)
20 gems - Trail mix (Packed)

<<<SCENE>>>
---
id: "ingram_tavern.buy_sandwich"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:251"
todo: 1
---
[if ((player.gems < 5))]You don't have enough gems for that.[do goto ingram_tavern.order_drink][else][do stat gems -= 5]You tell the innkeeper that you would like a sandwich and toss five gems at him. "*Certainly, [if (gender() != 2)]sir[else]madam[/if],*" he says as he quickly grabs a plate and assembles a sandwich. Hey, it's your favorite type!

You eat the sandwich. Delicious![do fx HPChange((maxHP() / 3), false)][do fx refillHunger(25)][do goto ingram_tavern.menu_tavern][/if]

<<<SCENE>>>
---
id: "ingram_tavern.buy_soup"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:267"
todo: 1
---
[if ((player.gems < 3))]You don't have enough gems for that.[do goto ingram_tavern.order_drink][else][do stat gems -= 3]You tell the innkeeper that you would like a bowl of soup and toss three gems at him. "*Certainly, [if (gender() != 2)]sir[else]madam[/if],*" he says as he grabs a bowl and fills it with steaming soup. Hey, it's your favorite type!

You take one spoonful at a time, blowing to make sure the soup isn't too hot. You eventually finish the soup. Delicious![do fx HPChange((maxHP() / 3), false)][do fx refillHunger(20)][do goto ingram_tavern.menu_tavern][/if]

<<<SCENE>>>
---
id: "ingram_tavern.buy_hard_biscuits"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:283"
todo: 0
---
[if ((player.gems < 5))]You can't afford one of those![do goto ingram_tavern.order_food][else]You pay five gems for a pack of hard biscuits.  [do stat gems -= 5][do fx takeItem("H_BISCU")][do goto ingram_tavern.order_food][/if]

<<<SCENE>>>
---
id: "ingram_tavern.buy_trail_mix"
npc: "ingram_tavern"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/IngramTavern.as:296"
todo: 0
---
[if ((player.gems < 20))]You can't afford one of those![do goto ingram_tavern.order_food][else]You pay twenty gems for a pack of trail mix.  [do stat gems -= 20][do fx takeItem("TRAILMX")][do goto ingram_tavern.order_food][/if]

<<<SCENE>>>
---
id: "thief_scene.encounter_thief"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "@ext:startCombatImmediate"}, {"label": "Give Gems", "goto": "thief_scene.give_gems"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:14"
todo: 0
---
You wander the village of Ingnam until you feel something pressing against your shoulder and you look around to see the thief. "*Your money or your life,*" he demands.

<<<SCENE>>>
---
id: "thief_scene.give_gems"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:22"
todo: 0
---
You reach into your gem pouch[if ((player.gems <= 0))], only to find it empty and tell the thief that you're poor. "*Damn! Looks like I've picked the wrong person,*" the thief says with a grumbled look. He lets go of you and saunters off.[else][if (((player.gems > 0) && (player.gems <= 5)))] and fish into the only gem[if ((player.gems == 1))][else]s[/if] you have and give [if ((player.gems == 1))]it[else]them[/if] to the thief. "*That's not much. Fine,*" the thief grumbles and lets you go before he takes your only gem[if ((player.gems == 1))][else]s[/if] and saunters off.[do flag THIEF_GEMS += player.gems][do stat gems = 0][else] and take out five gems before handing them to the thief. The thief says, "*Thanks, now scram!*" before letting go of you and saunters off.[do flag THIEF_GEMS += 5][do stat gems -= 5][/if][/if][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "thief_scene.win_against_thief"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: [{"label": "Anal Fuck", "goto": "thief_scene.rape_thief_anally", "if": "((((player.lust >= 33)) && (hasCock())) && ((cockThatFits(monster_analCapacity()) >= 0)))"}, {"label": "Get Licked", "goto": "thief_scene.get_licked", "if": "(((player.lust >= 33)) && (hasVagina()))"}, {"label": "Guards", "goto": "thief_scene.handoverto_guards"}, {"label": "Kill him", "goto": "thief_scene.kill_thief"}, {"label": "Leave", "goto": "thief_scene.thief_enc_end"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:41"
todo: 2
---
The thief collapses from his [if ((monster.lust >= todo("monster.maxOverLust()")))]overwhelming desires[else]injuries[/if]. You smile in satisfaction as you rummage through his gem pouch[if ((flag.THIEF_GEMS > 0))], happily retrieving the gems the thief has taken from you[/if].[do flag THIEF_GEMS = 0][if ((player.lust >= 33))]

You could punish the thief if you want to. If so, which parts would you use?[if (hasCock())][if ((cockThatFits(monster_analCapacity()) >= 0))][else] **Your cock is too big to fit!**[/if][/if][/if]

<<<SCENE>>>
---
id: "thief_scene.handoverto_guards"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:61"
todo: 0
---
[do flag THIEFS_KILLED += 1]You tie up the thief and drag him with you, searching for the village guards. You hand him over to the first patrol you meet. They recognize him as a wanted man, and give you his bounty. [do stat gems += 20][do goto @camp][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "thief_scene.kill_thief"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:68"
todo: 0
---
[do flag THIEFS_KILLED += 1]You make quick work of the thief before dragging the corpse into a nearby alley. That's one less vile human prowling the village. [if (((enemiesKillCount() >= 10) && !(perk.KillingIntent)))]Kill upon kill, corpse after corpse... Ashes... to ashes... Your fingers itch, your blood boils, there's still more to kill, more fiends to slay. The fire burning inside is but another weapon of murder. **(You have gained the Killing Intent perk!)** [do fx createPerk("KillingIntent", 0, 0, 0, 0)][/if][do goto @camp][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "thief_scene.thief_enc_end"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:78"
todo: 0
---
[do goto @camp][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "thief_scene.rape_thief_anally"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:84"
todo: 1
---
You drag the unconscious thief into one of the alleys and remove his leather pants so he's naked from the waist down. The thief wakes up, realizing what you're doing and says with a whimper, "*Please don't put that in there. I've never had anything in there.*"

You [if ((!(player.armor.isNothing) || !(player.lowerGarment.isNothing)))]remove your [armor], [/if]get the thief into position and you slowly slide your [$ desc('cock', cockThatFits(monster_analCapacity()))] into his rear hole. Despite the thief's protestations, he seems to find pleasure.

"*Yes, fuck me! Please fuck me!*" The thief yells. That's the only encouragement you need as you thrust back and forth, abusing his ass. You grab his shoulders to get more leverage and you continue to pound with reckless abandon.

Eventually, you can hold back no more and you unload your seed into his depths. The thief achieves orgasm as well, cumming all over the ground before falling on ground, dazed. You slide your [$ desc('cock', cockThatFits(monster_analCapacity()))] out with a pop[$ todo("player.clothedOrNaked(', redress yourself')")] and leave the ravaged thief to recover.[do fx orgasm()][do goto @camp][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "thief_scene.get_licked"
npc: "thief_scene"
image: null
gates: []
effects: []
choices: []
next: "camp.do_camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Ingnam/ThiefScene.as:98"
todo: 1
---
You drag the unconscious thief into one of the alleys. The thief wakes up and realize what you're going to do. You [if ((!(player.armor.isNothing) || !(player.lowerGarment.isNothing)))]remove the bottom half of your [armor][/if] to reveal your [vagina][if (hasCock())] and [$ desc('cock', 0)][/if].

"*Now lick. I want it licked good!*" you tell the thief. The thief lets out a sigh as he licks your [pussy]. You let out a moan in pleasure while he's tongue-fucking your [pussy].

Eventually, you can hold back no more and your [pussy] spasms, launching femcum[if (hasCock())] while your [cock] fires ropes of jism[/if] all over his face. Still disoriented, the thief collapses back on the ground. You [$ todo("player.clothedOrNaked('redress yourself')")] and make a hasty exit while the thief is recovering from his ordeal.[do fx orgasm()][do goto @camp][do fx advanceMinutes(15)]
