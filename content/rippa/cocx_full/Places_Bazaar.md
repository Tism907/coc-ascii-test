<<<PACK>>>
<<<SCENE>>>
---
id: "benoit.benoit_knock_up"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:134"
todo: 0
---
[if ((fn("benoit.benoitPreggers") || !(fn("benoit.benoitInClutch"))))][else][if (flag.SCENEHUNTER_PRINT_CHECKS)]
**Benoit is pregnant!**[/if][do flag FEMOIT_EGGS = fn("benoit.numEggs")][do flag FEMOIT_INCUBATION = 168][/if]

<<<SCENE>>>
---
id: "benoit.benoit_knock_up_smart"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Regular", "goto": "benoit.benoit_egg_set__Mathmineggs4_next"}, {"label": "Heavy", "goto": "benoit.benoit_egg_set__Mathmineggs8_next", "if": "((fn(\"benoit.numEggs\") >= 5))"}, {"label": "Very Heavy", "goto": "benoit.benoit_egg_set__Mathmineggs12_next", "if": "((fn(\"benoit.numEggs\") >= 9))"}, {"label": "Extreme", "goto": "benoit.benoit_egg_set__eggs_next", "if": "((fn(\"benoit.numEggs\") >= 13))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:143"
todo: 0
---
[if ((fn("benoit.benoitPreggers") || !(fn("benoit.benoitInClutch"))))][do goto @camp][/if]

**You somehow were able to *magically* control your cum flow. How much pregnant do you want to get Benoit?**

Hint: it changes some sex scenes.

<<<SCENE>>>
---
id: "benoit.set_benoit_shop"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:174"
todo: 0
---
[if ((((time.hours >= 9) && (time.hours <= 17)) && ((flag.FEMOIT_NEXTDAY_EVENT_DONE != 1) || (time.days >= flag.FEMOIT_NEXTDAY_EVENT))))][if ((flag.TIMES_IN_BENOITS == 0))]

You notice a large market stall wedged between two wagons, swaddled in carpets and overflowing with all manner of objects.  On top of its looming fabric canopy is a wooden sign with the words "Geckos Garbidg" crudely scrawled upon them.  You wonder what that's all about.[else]

[benoit name] the basilisk's stall looks open for business.  You could go see what's on offer.[/if][/if]

<<<SCENE>>>
---
id: "benoit.benoit_intro"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Buy", "goto": "benoit.benoits_buy_menu"}, {"label": "Sell", "goto": "benoit.benoit_sell_menu"}, {"label": "Talk", "goto": "benoit.talk_to_benoit"}, {"label": "Leave", "goto": "bazaar.enter_the_bazaar_and_menu"}, {"label": "HelpRace-Him", "goto": "benoit.femoit_initial_talk", "if": "((flag.FEMOIT_UNLOCKED == 0)) && (((!((flag.BENOIT_TALKED_TO_PROPERLY == 0)) && !((todo(\"benoitAffection()\") < 40))) && !(((flag.BENOIT_TIMES_SEXED_FEMPCS > 0) || !(todo(\"sceneHunter.other\"))))))"}, {"label": "Feminize", "goto": "benoit.benoit_feminise", "if": "((!((flag.FEMOIT_UNLOCKED == 0))) && (((flag.FEMOIT_UNLOCKED == 1) && (flag.BENOIT_STATUS == 0))))"}, {"label": "Herminize", "goto": "benoit.benoit_herminise", "if": "(((!((flag.FEMOIT_UNLOCKED == 0))) && !(((flag.FEMOIT_UNLOCKED == 1) && (flag.BENOIT_STATUS == 0)))) && (((flag.BENOIT_STATUS > 0) && (flag.BENOIT_STATUS < 3))))"}, {"label": "Basil. Womb", "goto": "benoit.try_to_convert_to_bassy_womb", "if": "(((((flag.BENOIT_WOMB_TALK_UNLOCKED == 1) && !(perk.BasiliskWomb)) && (flag.BENOIT_TESTED_BASILISK_WOMB == 0)) && ((flag.BENOIT_STATUS == 0) || (flag.BENOIT_STATUS == 3))))"}, {"label": "HelpRace-You", "goto": "benoit.talk_help", "if": "((!(((((flag.BENOIT_WOMB_TALK_UNLOCKED == 1) && !(perk.BasiliskWomb)) && (flag.BENOIT_TESTED_BASILISK_WOMB == 0)) && ((flag.BENOIT_STATUS == 0) || (flag.BENOIT_STATUS == 3))))) && ((flag.BENOIT_WOMB_TALK_UNLOCKED == 0))) && ((!((flag.BENOIT_TIMES_SEXED_FEMPCS < 2)) && !(!(hasVagina()))))"}, {"label": "Suggest", "goto": "benoit.eggy_suggest", "if": "((((flag.BENOIT_SUGGEST_UNLOCKED > 0) && hasVagina()) && ((flag.BENOIT_STATUS == 0) || (flag.BENOIT_STATUS == 3))))"}, {"label": "What's next?", "goto": "benoit.femoit1st_talk", "if": "(((flag.BENOIT_STATUS > 0)) && ((flag.FEMOIT_TALKED_TO == 0)))"}, {"label": "Sex", "goto": "benoit.femoit_sex_intro", "if": "(((flag.BENOIT_STATUS > 0)) && !((flag.FEMOIT_TALKED_TO == 0))) && (!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:187"
todo: 5
---
[if ((flag.TIMES_IN_BENOITS == 0))]You cautiously approach the stall.  The shadow thrown by its large, overhanging canopy makes it quite difficult to see into its interior, and getting inside is made even more hazardous by the sheer volume of objects which clutter the area around it and hang out of the shelves arranged along its wooden walls.  Everything Mareth has ever created or distilled seems to be here - or at least, everything Mareth has ever thrown out.  Pots, pans, ugly crockery, shelves stuffed with clothing, a spice rack bulging with all manner of suspect-looking potions... you imagine you could probably find anything you'd ever want in here - or something closely resembling it - if you looked hard enough.

"*Allo?*" says a raspy voice from further in the gloom.  "*'Oo is zair?*"  You can make out a counter constructed from crates, and a tall, thin shape behind it - a lizan, by the looks of [$ fn("benoit.benoitMF", "his", "her")] build and smooth scales.  Something about his shape makes you feel uneasy, though... you shift further in to take a closer look at the stall owner.  He's seated in the only area of his shop not taken up by junk, right next to a heap of rugs and robes, and has a fez perched on top of his blunt head.  It's when he turns his grey slit eyes to you that you realize what is putting you on edge - it's a basilisk!  Panic grips you as you try to wrench your eyes away... which you do, easily.  Curious despite yourself, you look back tentatively.  The creature's eyes seem oddly milky, and they seem to be staring beyond you.  Realisation takes hold when you see the white stick balanced carefully on the counter's side.

"*Yes, go ahead, stare,*" says the basilisk in a long-suffering tone, making you jump. "*It is a funny joke, yes?  Believe me, I wake up laughing about it every morning.  At least here zey stare.  In ze mountains, zey are so embarrassed zey can't even look at me.  Or at least I assume zey can't.*"  He straightens his back and sets his jaw.  "*'Owever, my slack-jawed friend, zis is not a freak show.  Zis is Benoit's Spectacular Salvage Shop!  So if you are not 'ere to buy or sell salvage... kindly piss off.*"

You wonder how a blind anything can make it in such a rough and ready place as the Bazaar, but then Benoit curls [benoit eir] claws protectively into what appears to be a pile of robes sitting next to [benoit em], which opens dark brown eyes and sets its muzzle on the counter, looking at you plaintively.  The Alsatian buried within the cloth looks to you like a big softy, but you're willing to concede the point as made.[else][if ((((((flag.BENOIT_SUGGEST_UNLOCKED == 0) && hasVagina()) && (((player.inHeat || ((player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))) || perk.HarpyWomb) || perk.Oviposition)) && (canGetPregnant() || ((player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))) && ((flag.BENOIT_STATUS == 0) || (flag.BENOIT_STATUS == 3))))][do goto benoit.benoit_and_fem_pc_talk_about_eggings][else][if ((((flag.FEMOIT_NEXTDAY_EVENT_DONE == 1) && (flag.FEMOIT_NEXTDAY_EVENT <= time.days)) && (flag.BENOIT_STATUS == 0)))][do goto benoit.femoit_next_day_event][else][if (((fn("benoit.benoitInClutch") && (flag.FEMOIT_READY_FOR_EGGS == 0)) && ((flag.BENOIT_STATUS == 1) || (flag.BENOIT_STATUS == 2))))][do flag FEMOIT_READY_FOR_EGGS += 1]As you enter the stall Benoite looks up; though her blind, milky eyes make her harder to read, she looks excited. "*Ah! [name]; it iz good you are here... I had hope zat you would come for a vizit today.*"

She stands up somewhat nervously, and you realize that her stomach is visibly bulging, her typical outfit straining slightly to cover the bulk of her midriff. She pats it with a timid sense of pride. "*I am wiz clutch. My womb, it haz created eggz, and zey are ready to be fertilized.  I... I could be a mother now. I-if I could find myzelf a willing partner...*" She trembles, despite herself; it's clear that the idea of going from lone male to expectant mother in the space of a few days is a bit much for the basilisk.

You ask if she's sure she's ready for this. Benoite stiffens her spine and draws herself up proudly. "*I am ready. If it is your nerve zat is weak, well... I will be with eggs for anozer few days. After that, I won't be wizzem again for zome weeks. I can wait until you are ready, if you need.*"[else][if ((fn("benoit.benoitPreggers") && (flag.FEMOIT_INCUBATION < 0)))][if ((flag.FEMOIT_INCUBATION < -(168)))]When you enter the stall, you notice that Benoite's stomach is flat again. She gives you a toothy grin when you enter her stall. "*I have good newz [name]! You are a fazer! [$ todo("String(flags(kFLAGS.FEMOIT_EGGS))")] timez over in fact! Oh I wish zat you could have helped; but I was ztrong, ztrong enough get through it on my own.*" she gushes, speaking at a mile-a-minute. She's clearly pleased with herself; and your virility.

She takes a moment to compose herself, still giddy with the prospect of potentially finding the answer that could save her people; although the means might not be quite what she had in mind, she seems to be taking to the situation with gusto.

The world continues on though, and she has a shop to run after all; especially if she wants to provide for the hungry mouths that will soon demand her attention.

"*Zo [name],*" she starts, still a hint of excited energy prevalent in her voice, "*what can Benoite azzist you wiz?*"[if ((flag.FEMOIT_EGGS != 0))][do flag FEMOIT_EGGS_LAID += flag.FEMOIT_EGGS][do flag FEMOIT_EGGS = 0][do flag FEMOIT_INCUBATION = 0][do flag FEMOIT_NEXTDAY_EVENT = time.days][/if][do flag FEMOIT_NEXTDAY_EVENT -= 7][else][do goto benoit.femoit_births][/if][else][if ((((!(fn("benoit.benoitInClutch")) && !(fn("benoit.benoitPreggers"))) && ((time.days - flag.FEMOIT_NEXTDAY_EVENT) >= 30)) && (flag.BENOIT_STATUS > 0)))][if ((flag.FEMOIT_FIRST_CLUTCH_MISSED == 0))][do flag FEMOIT_FIRST_CLUTCH_MISSED += 1]When you enter the stall, you are greeted by the smell of something cooking. Investigating further brings you to the blind basilisk's small kitchen, where she is busy frying something. Her nose preoccupied with her meal, she doesn't realize you're approaching until you touch her shoulder, yelping in shock.

"*Don't do zat!*" she complains when she recognizes it's you. "*I almost brained you with zis skittle.*"

You ask her what she's making.

"*My lunch; an omlette,*" she says.

Your eyes are drawn almost magnetically to her now flat-again stomach and the realization sinks in just where she got the eggs. You ask how she could have done such a thing.

"*Do what exza- oh. Ooh. Aha, mon Dieu, [name]!*" Benoite chokes out between a mix of chortles and guffaws. "*Non [name], I know what it iz zat you are zinking. Aha,*" she continues whilst still half laughing, but manages to calm herself down after a short pause, trying to return to some degree of seriousness. "*I am just hungry. I am, how you say, having a craving for zees strange items one of my zuppliers has been selling lately. 'Cheeken eggz'? I guess my body knowz what it needs to replenish zat which it has lost?*"

She pats her midriff and you start to put the pieces together. "*Oh. Oooh,*" you mumble back as a response.[else]The flat-bellied basilisk is tucking away into a plate laden with a heavy omlette when you arrive.

"*Ah, [name]! What can I azzist you wiz?*"[/if][else][if ((todo("benoitAffection()") <= 10))]Once again, you carefully enter the gloom of Benoit's salvage shop.  The proprietor sniffs the air as you enter, and then looks at you sourly.  "*Well?*" [benoit ey] rasps.[else][if (((flag.BENOIT_TIMES_SEXED_FEMPCS == 1) && (flag.BENOIT_POST_FIRSTFUCK_TALK == 0)))][do goto benoit.first_time_after_boning_encounter_benoit][else][if ((todo("benoitAffection()") < 35))]Once again, you carefully enter the gloom of Benoit's salvage shop.  The proprietor sniffs the air as you enter, and then relaxes in [benoit eir] seat.  "*Allo again, [name].  What brings you 'ere?*"[else]Once again, you carefully enter the gloom of [benoit name]'s salvage shop.  The proprietor sniffs the air as you enter, and then smiles widely.  "*If it isn't my favorite customer!  Do not 'ang around out zere, [name]; please, come in and let us, 'ow you say, chew ze fat.*"[if ((fn("benoit.benoitInClutch") && !(fn("benoit.benoitPreggers"))))]

An obvious bulge in the female basilisk's apron-clad belly signals the presence of new eggs. If you were to have sex with her in this state then there's a good chance she'll end up with a belly full of fertilized eggs.[else][if (fn("benoit.benoitRegularPreggers"))]

The basilisk's belly bulges out, big as any pregnant woman back home. Her apron merely highlights the fact she's carrying the eggs you fathered.[else][if (fn("benoit.benoitHeavyPreggers"))]

Benoite's pregnancy is unmistakable, and the number of eggs she's carrying is quite impressive. Her apron is strained to the limit to contain her distended belly, and you wonder how she manages to tie it up each morning.[else][if (fn("benoit.benoitVeryHeavyPreggers"))]

The basilisk's belly is hugely swollen with fertilized eggs, and you notice that she tries to avoid moving unless she has to. She's so bloated that she has given up trying to tie her apron on, and instead lets it flap idly on her engorged midriff.[else][if (fn("benoit.benoitExtremePreggers"))]

You can hardly believe just how pregnant Benoite is - you wouldn't have imagined it was possible to carry that many fertilized eggs. She's practically immobile, and when she does get up and shuffle along, her belly nearly drags along the ground; it's that swollen with your young. Needless to say, practicality demands she goes around naked.[/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][do flag TIMES_IN_BENOITS += 1]

<<<SCENE>>>
---
id: "benoit.buy_or_sell_explanation_first_time"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:311"
todo: 0
---
[do flag BENOIT_EXPLAINED_SHOP += 1]"*If you can see something you want in Benoit's Spectacular Salvage Shop, and you can walk away with it, it's yours,*" replies Benoit, theatrically sweeping [$ fn("benoit.benoitMF", "his", "her")] claw to take in the entirety of [$ fn("benoit.benoitMF", "his", "her")] stall but almost knocking over a birdcage.  "*Assuming you can pay whatever I've decided it's worth, of course.  If you want to unload your garbage 'ere?  Zis is also fine.  I cannot pay what ze fat cats in Tel'Adre can, though.  Check back every day; ze Spectacular Salvage Shop always 'as new zings to sell.*"

<<<SCENE>>>
---
id: "benoit.benoits_buy_menu"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Backpack", "goto": "benoit.buy_backpack", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 14))"}, {"label": "Alarm Clock", "goto": "benoit.buy_alarm_clock", "if": "(((flag.BENOIT_CLOCK_BOUGHT <= 0) && (flag.CAMP_CABIN_FURNITURE_NIGHTSTAND > 0)))"}, {"label": "Francisca t a", "goto": "benoit.buy_francisca_throwing_axe", "if": "(((flag.BENOIT_PISTOL_BOUGHT < 2) && (flag.BENOIT_AFFECTION == 100)))"}, {"label": "Back", "goto": "benoit.benoit_intro"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:316"
todo: 14
---
[if ((flag.BENOIT_1 == 0))][do flag BENOIT_1 = todo("pickedItems(0).id")][do flag BENOIT_2 = todo("pickedItems(1).id")][do flag BENOIT_3 = todo("pickedItems(2).id")][do flag BENOIT_4 = todo("pickedItems(3).id")][do flag BENOIT_5 = todo("randomChoice(armorShop).id")][/if][if ((flag.BENOIT_EXPLAINED_SHOP == 0))][do flag BENOIT_EXPLAINED_SHOP += 1]"*If you can see something you want in Benoit's Spectacular Salvage Shop, and you can walk away with it, it's yours,*" replies Benoit, theatrically sweeping [$ fn("benoit.benoitMF", "his", "her")] claw to take in the entirety of [$ fn("benoit.benoitMF", "his", "her")] stall but almost knocking over a birdcage.  "*Assuming you can pay whatever I've decided it's worth, of course.  If you want to unload your garbage 'ere?  Zis is also fine.  I cannot pay what ze fat cats in Tel'Adre can, though.  Check back every day; ze Spectacular Salvage Shop always 'as new zings to sell.*"[/if][if ((flag.BENOIT_STATUS == 1))]"*Some may call zis junk,*" says Benoite, indicating her latest wares.  "*Me... I call it garbage.*"[else]"*Some may call zis junk,*" says Benoit, indicating [$ fn("benoit.benoitMF", "his", "her")] latest wares.  "*Me... I call it garbage.*"[/if]

**<u>[benoit name]'s Prices</u>**[if (todo("sceneHunter.printChecks"))]
Check the new stock tomorrow!
Full list of items: 
Full list of armors & materials: [/if]

<<<SCENE>>>
---
id: "benoit.benoit_sell_menu"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "benoit.benoit_sell_menu", "if": "(((1 == 1)) && ((fn(\"inventory.getMaxSlots\") > 10)))"}, {"label": "Prev", "goto": "benoit.benoit_sell_menu", "if": "((1 == 2))"}, {"label": "Next", "goto": "benoit.benoit_sell_menu", "if": "(((1 == 2)) && ((fn(\"inventory.getMaxSlots\") > 20)))"}, {"label": "Prev", "goto": "benoit.benoit_sell_menu", "if": "((1 == 3))"}, {"label": "Next", "goto": "benoit.benoit_sell_menu", "if": "(((1 == 3)) && ((fn(\"inventory.getMaxSlots\") > 30)))"}, {"label": "Prev", "goto": "benoit.benoit_sell_menu", "if": "((1 == 4))"}, {"label": "Next", "goto": "benoit.benoit_sell_menu", "if": "(((1 == 4)) && ((fn(\"inventory.getMaxSlots\") > 40)))"}, {"label": "Prev", "goto": "benoit.benoit_sell_menu", "if": "((1 == 5))"}, {"label": "Sell All", "goto": "@ext:createCallBackFunction2(benoitSellAllTransact, totalItems, sellMod)", "if": "((0 > 1))"}, {"label": "Back", "goto": "benoit.benoit_intro"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:357"
todo: 5
---
[if ((flag.BENOIT_EXPLAINED_SHOP == 0))][do flag BENOIT_EXPLAINED_SHOP += 1]"*If you can see something you want in Benoit's Spectacular Salvage Shop, and you can walk away with it, it's yours,*" replies Benoit, theatrically sweeping [$ fn("benoit.benoitMF", "his", "her")] claw to take in the entirety of [$ fn("benoit.benoitMF", "his", "her")] stall but almost knocking over a birdcage.  "*Assuming you can pay whatever I've decided it's worth, of course.  If you want to unload your garbage 'ere?  Zis is also fine.  I cannot pay what ze fat cats in Tel'Adre can, though.  Check back every day; ze Spectacular Salvage Shop always 'as new zings to sell.*"[else]"*Let us feel what you are trying to palm off upon me zis time, zen,*" sighs [benoit name], sitting down and opening [benoit eir] hand to you.[/if]

(You can shift-click to sell all items in a stack.)

**<u>[benoit name]'s Estimates</u>**

<<<SCENE>>>
---
id: "benoit.benoit_transact_buy"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "benoit.benoits_buy_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:427"
todo: 1
---
[if (fn("benoit.benoitLover"))]After examining what you've picked out with [benoit eir] fingers, [benoit name] hands it over and accepts your gems with a grin.[else]After examining what you've picked out with [benoit eir] fingers, [benoit name] hands it over, names the price and accepts your gems with a curt nod.

[/if][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 3)))][do stat gems -= floor((1.66 * todo("itype.value")))][do fx takeItem("itype")]

<<<SCENE>>>
---
id: "benoit.benoit_sell_transact"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "benoit.benoit_sell_menu"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:442"
todo: 4
---
[if (fn("benoit.benoitLover"))][benoit name] gives your object the briefest of goings-over with [benoit eir] fingers before stowing it away and handing over your gem reward with a trusting smile.[else]Following a painstaking examination of what you've given [benoit em] with his hands and nose, Benoit grudgingly accepts it and carefully counts out your reward.[/if][if (todo("shiftKeyDown"))][else][do stat gems += floor((todo("player.itemSlots(slot).itype.value") / 0))][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 1)))][/if]

<<<SCENE>>>
---
id: "benoit.benoit_sell_all_transact"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "benoit.benoit_intro"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:463"
todo: 1
---
[if (fn("benoit.benoitLover"))][benoit name] gives your objects the briefest of goings-over with [benoit eir] fingers before stowing them away and handing over your [$ 0] gem reward with a trusting smile.[else]Following a painstaking examination of the items you've given him with his hands and nose, Benoit grudgingly accepts them and carefully counts out your [$ 0] gem reward.[/if][do stat gems += 0][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 0)))]

<<<SCENE>>>
---
id: "benoit.buy_alarm_clock"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "benoit.buy_alarm_clock_confirmation"}, {"label": "No", "goto": "benoit.benoits_buy_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:539"
todo: 0
---
You wander [benoit name]'s shop for a good while as you're searching for something interesting until you spot something interesting.

It's a mechanical clock.  It has a flip display and there are buttons on top of the clock for the purpose of setting time and alarm.  You wind up the clock and the display flips, indicating that the clock works.  Whoever constructed this clock must have been a genius, you would have even guessed a goblin constructed it before the corruption.  You pick up the clock and show it to [benoit name].

"*It works?  I have no need for zis.  500 gems,*" [benoit Ey] says.

Do you buy the clock?

<<<SCENE>>>
---
id: "benoit.buy_alarm_clock_confirmation"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:547"
todo: 0
---
[if ((player.gems < 500))]You count out your gems and realize it's beyond your price range.[do goto benoit.benoits_buy_menu][else]"*Here you go.  I have no need for zis,*" [benoit name] says.

**You can now set alarm. Go to your cabin to set the alarm. (And change the time when you'll wake up.)**[do stat gems -= 500][do flag BENOIT_CLOCK_BOUGHT += 1][do flag BENOIT_CLOCK_ALARM = 6][do goto benoit.benoits_buy_menu][/if]

<<<SCENE>>>
---
id: "benoit.buy_backpack"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Small", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 2))"}, {"label": "Medium", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 4))"}, {"label": "Large", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 6))"}, {"label": "X Large", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 8))"}, {"label": "XX Large", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 10))"}, {"label": "XXX Large", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 12))"}, {"label": "XXXX Large", "goto": "benoit.buy_backpack_confirmation", "if": "((todo(\"player.keyItemvX('Backpack', 1)\") < 14))"}, {"label": "Never mind", "goto": "benoit.benoits_buy_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:563"
todo: 7
---
You ask [benoit name] if [benoit ey] has a backpack to spare.

"*Yes. Zese come in six sizes. What will you pick?*" [benoit ey] asks.

**<u>Backpack Size and Pricings</u>**
Small: 100 gems, +2 inventory slot
Medium: 200 gems, +4 inventory slots
Large: 300 gems, +6 inventory slots
Extra Large: 400 gems, +8 inventory slots
Double Extra Large: 500 gems, +10 inventory slots
Triple Extra Large: 600 gems, +12 inventory slots
Quadruple Extra Large: 700 gems, +14 inventory slots

<<<SCENE>>>
---
id: "benoit.buy_backpack_confirmation"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:585"
todo: 3
---
[if ((player.gems < 100))]You count out your gems and realize it's beyond your price range.[do goto benoit.benoits_buy_menu][else]"*Here you go.  I have no need for zis,*" [benoit name] says.[if ((keyItem("Backpack") >= 0))]

**(Key Item Upgraded: [$ "Small"] Backpack! You now have [$ (2 - todo("player.keyItemvX('Backpack', 1)"))] extra inventory slots[do fx addKeyValue("Backpack", 1, (2 - todo("player.keyItemvX('Backpack', 1)")))] for a total of [$ fn("inventory.getMaxSlots")] slots.)**[else]

**(Key Item Gained: [$ "Small"] Backpack! You now have [$ 2] extra inventory slots[do fx createKeyItem("Backpack", 2, 0, 0, 0)] for a total of [$ fn("inventory.getMaxSlots")] slots.)**[/if][do stat gems -= ((2 - todo("player.keyItemvX('Backpack', 1)")) * 50)][do goto benoit.benoits_buy_menu][/if]

<<<SCENE>>>
---
id: "benoit.buy_francisca_throwing_axe"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "benoit.buy_francisca_throwing_axe_confirmation"}, {"label": "No", "goto": "benoit.benoits_buy_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:609"
todo: 0
---
You look around the things that [benoit name] has to sell and a strange axe catches your attention. It’s big, and it’s head has a very unusual shape. Odd runes cover its handle. Curious, you pick it up, and take it to [benoit name].

[benoit Ey] examines it for a bit, mumbling something about harpies.

"*Huh, zis is a very old ax. Still in good shape, but I’m not using zat kind of stuff anytime soon. You can have it for, let me zink, 2000 gems.*" [benoit name] says.

<<<SCENE>>>
---
id: "benoit.buy_francisca_throwing_axe_confirmation"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:618"
todo: 0
---
[if ((player.gems < 2000))]You count out your gems and realize it's beyond your price range.[do goto benoit.benoits_buy_menu][else][benoit Ey] gives you the axe, and you pack it with the rest of your stuff.[do stat gems -= 2000][do flag BENOIT_PISTOL_BOUGHT = 2][do fx takeItem("FRTAXE")][do goto benoit.benoits_buy_menu][/if]

<<<SCENE>>>
---
id: "benoit.talk_help"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:640"
todo: 0
---
[if ((flag.BENOIT_TALKED_TODAY == 0))][do flag BENOIT_TALKED_TODAY = 1][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 5)))][/if]You ask [benoit name] if [benoit ey] has ever thought about trying to do something to help his people's plight.

The basilisk is silent for a time, running his claws along the counter pensively.  "*Yes,*" [benoit ey] says eventually, in a quiet tone.  "*I 'ave.  Away from ze mountains, I 'ave 'ad time to sink.  I am not ze demons' slave anymore, and I am a funny joke of a basilisk anyway, so I 'ave often thought about... making certain zacrifices.  If we 'ad just one female, away from zeir corruption, zen...*" [benoit ey] trails off, sighing heavily before smiling ruefully at you.  "*Zose were ze kind of soughts I 'ad before I met you.  Crazy, yes?  Even more crazy to be still sinking zem when a good woman is giving me 'er love for no reason except through ze kindness of 'er 'art.  Still... it is so frustrating, being able to sink clearly about zese sings and not being able to do anysing about it.*"[if ((player.inte >= 60))]

Your mind wanders.  You doubt that even if you wanted to you could turn into a basilisk proper, but you wonder if there's some kind of transformation that would allow a human womb to mimic that of another race.

Benoit answers warily.  "*A double dose of ovi-elixer, a bottle of reptilum, goblin ale and some basilisk blood would probably do... if you were so minded.  But, [name], tell me you're not going to do somesing so reckless as experiment on your body?*"[do flag BENOIT_WOMB_TALK_UNLOCKED = 1]

(**Basilisk Womb option enabled in Benoit's menu!**)[else]

You rack your brain but can't think of anything that could help Benoit, so you end up simply sympathising with [benoit em].  "*Do not beat yourself up over it,*" says the basilisk, touching the tips of your fingers and smiling warmly.  "*It is just foolishness.  And anyway, I told you: we are a race of bastards.  We are ze last guys who deserve someone sinking after us.*"[/if]

<<<SCENE>>>
---
id: "benoit.femoit1st_talk"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "benoit.femoit_first_time_yes", "if": "(!(!(hasCock())))"}, {"label": "No", "goto": "benoit.femoit_first_time_no", "if": "(!(!(hasCock())))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:661"
todo: 0
---
[if ((flag.BENOIT_TALKED_TODAY == 0))][do flag BENOIT_TALKED_TODAY = 1][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 5)))][/if][do flag FEMOIT_TALKED_TO += 1]You ask Benoite if she intends to go back to the mountains now.  She laughs long and hard at this.  One thing the transformation has certainly gifted her is an extraordinarily filthy laugh.

"*Oh [name], you are so silly,*" she says fondly.  "*'Ow long do you sink a blind female basilisk would last up zair, eh?  If I was really lucky ze minotaurs would get me before ze demons did.  No, I will stay ere.  Ze uzzer basilisks, I cannot trust zem - zey are always exposed to ze corruption, some of zem even like it.  I will lay eggs far away from zere, I will raise my children to be different; away from ze corruption and with equal numbers of males and females, it will be different.  Zere are many empty places in zis world now zey can go to and be left alone.*"  She pauses. "*Or at least zese sings will 'appen once I work up ze courage to find a, er, donor.*"[if (!(hasCock()))]You ask if she's had any thoughts on that front.  "*Not really,*" Benoite sighs.  "*I 'ave many male customers but zey all 'ave - 'ow you say? Rough round edges.  You now 'ow it is, [name], all men are pigs.*"  You both laugh at this.  "*I will find someone though, don't worry.  As I said before...*" she points two fingers at her blind eyes and then at the stall entrance.  There's a distinct gleam in those cloudy grey depths you think would scare the hell out of most things with a penis.  "*I 'ave a purpose now.*"[else]

You ask if she's had any thoughts on that front. "*Well, I do 'ave zis one customer 'oo seems very kind.  And 'oo knows me a great deal better zan anyone else around 'ere,*" Benoite mumbles, twiddling her fingers.  "*But zis person 'as already done a great deal for me, so I don't know if... per'aps zis is asking too much. I will find someone though, never fear.  As I said before...*" Benoite points two fingers at her blind eyes and then at the stall entrance.  There’s a distinct gleam in those cloudy grey depths you think would scare the hell out of most things with a penis. "*I ‘ave a purpose now.*[/if]

<<<SCENE>>>
---
id: "benoit.talk_to_benoit"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:679"
todo: 27
---
[if ((flag.BENOIT_TALKED_TODAY == 0))][do flag BENOIT_TALKED_TODAY = 1][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 5)))][/if][if ((flag.BENOIT_TALKED_TO_PROPERLY == 0))][do flag BENOIT_TALKED_TO_PROPERLY += 1]You take a moment to look the strange merchant over.  Although blind, [benoit ey] doesn't seem very old - [benoit ey] retains the tight, thin muscular frame of other basilisks you've seen, but looks to be slightly shorter and for all his proud, cruel profile seems slightly shabby around the edges.  In what is presumably a nod towards civilized manners, [benoit ey] is wearing a pair of denim long johns as well as his fez, perched upon one of his head spines.  You introduce yourself, and then decide to ask [benoit em] about basilisks.

"*We were a proud race once,*" sighs Benoit.  "*A noble race, who carried our 'eads 'igh, and...*" the blind basilisk bursts into throaty laughter, which eventually subsides into a coughing fit.  You watch, bemused.  "*Hahaha!  Aha.  Sorry.  No, we were always a race of egg-thieving bastards.  The lizans,*" [benoit ey] flicks his snout in the general direction of the bonfire with disdain, "*absolutely 'ate us.  Zey drove us to live in ze mountains, far away from zeir precious clutches, to live like savages.  'Ze family with ze evil eye over it', zat's what zey call us.  Eh... in basilisk it's more snappy.*"  Benoit pauses, running his fingers over the counter ruminatively.  "*But it wasn't so bad, up zair.  We kept ze harpies under control, and we collected scrap, sold it to zose who were brave enough to trade blindfolded.  We've always been good at zat.  Zen ze demons came to ze mountains.*"

He shrugs. "*What were we going to do?  Go down and throw ourselves on the mercy of the races 'oo despise us?  Ze demons offered to set us high in zeir service, augment our natural abilities if we agreed to help zem.  I suppose zey did, at zat.*"  Benoit scratches a long groove in his counter, trembling with anger.  "*By making us all male zey made sure we are always fixated on finding egg bearers, on keeping ze harpies down, and bringing scrap and statues to zem so zey don't do anysing worse to us.  We are just a brainless natural defence to zem now, in zeir mountain hideaways.  Don't go up ze mountain or ze evil basilisks will get you!  Bastards.  Bastards.*"  Benoit finishes mutilating the wood in front of [benoit em] and sighs.  "*But zat is by ze by.  Are you going to buy sumsing or not?*"[else][if ((todo("choice") == 0))]You ask if all basilisks talk as [benoit ey] does.

"*Only on zis side of ze mountain,*" comes the reply.  "*Ze uzzer side are all stuck-up snobs who speak 'orribly.  Zey are all pale and flabby too, and zeir cooking is terrible.  Pwah!*"  [benoit Ey] makes an exasperated gesture with a claw.[else][if ((todo("choice") == 1))]You ask [benoit name] about the dog.

"*Pierre 'asn't been giving you trouble, as 'e?  Big stupid mutt does not know 'is mouth from 'is arse.  Which is why 'e checks so often,*" says the basilisk fondly, rubbing the Alsatian behind his ear.  "*I found 'im prowling around eating scraps from ze food sellers when I first got ere; I sink 'e must 'ave belonged to anuzzer trader 'oo left [benoit em] behind.  I do not sink I could run this shop without [benoit em] - every evening I go out into the wilds with [benoit em] and 'unt down more salvage.  'Ee is so good at finding perfectly good sings other people 'ave left behind.  Particularly cloze.  'E loves robes, Pierre.  Don't you, boy?*"  Pierre whines.[else][if ((todo("choice") == 2))]You ask [benoit em] about the sign above the shop.

"*It's good, isn't it?*"  the trader says proudly.  "*I got a catguy to do it when I first got 'ere and didn't know ze language so well.  'E suggested...*"  [benoit Ey] spreads [benoit eir] claws expressively.  "*'Salamander's Salubrious Salvage'.  Because, everyone likes salamanders, and once zey get in and realize I am not a salamander and it is just a play on words, zey would be so entranced by what I am selling zey would not care.*"  [benoit name] taps the counter happily.  "*In gold print, too!  It is a surprise it has not brought more customers in.*"

You decide not to disillusion the blind basilisk.[else][if ((todo("choice") == 3))]You ask if [benoit ey] has always been blind.

"*I don't know,*" [benoit ey] says. "*Ask me what red is.*"

You ask what red is.

"*'Ow ze fuck should I know?*" the basilisk replies, deadpan.  "*Stop asking stupid questions.*"

You decide not to pursue the subject.[else][if ((todo("choice") == 4))]You ask [benoit name] how [benoit ey] got into this line of work.

"*I 'ave always worked with salvage,*" [benoit ey] shrugs.  "*Back in ze mountains I worked in ze magpie room - obviously, because I was no good on ze outside.  You can tell from ze weight of sings, and 'ow zey smell, what it is and 'ow much it is worth.  More zan zat you can tell... what it meant to its last owner.  Zat is ze true worse of an object.*"  [benoit Ey] taps his claws on the counter, lost in thought.  "*Ze magpie room is amazing, [name], I wish I could show it to you.  Such good acoustics, filled with ze sound and smell of a thousand pieces of junk - every day a new symphony.  And 'oo would ever steal ze demons' treasures?  You would 'ave to be mad to try to steal from a hall full of basilisks.  Or blind.*"

[benoit Ey] laughs throatily, then sighs.  "*Ah, but it was rotten, really - always a sour note underneath everysing.  A thousand basilisks, driven by nussing but greed and lust.  I got sick of it, being stuck in zat place with zose thoughts, zat 'opeless cycle, and one day ran away.  I took what I could carry and used zat to start up here.  Away from ze mountains, I can zink clearly.  I can say what ze uzzer basilisks only know at ze back of zeir minds.*"  [benoit name] slams a fist into the counter, making you jump.  "*Don't ever make a deal with a demon, [name],*" [benoit ey] says, voice thick with rage.  "*Even when you sink it is a win-win?  Zey will still find a way to fuck you good.*"[do stat cor += -(1)][else][if ((todo("choice") == 5))]You ask Benoit if [benoit ey] can tell you anything about the Bazaar.

"*You are really asking zis question to a blind person?*" comes the reply.  "*Ok, I will tell you what I know, for what it is worth.  Over zeir by ze fire, I know zeir are lizans having a good time, because zey shout insults when zey get really drunk.  Zey would get violent with me I sink, if it weren't for Pierre.  Zeir leader has a big problem with her male hormones, judging from ze way she smells.*"  [benoit Ey] sniggers with a distinct lack of sympathy.  "*In ze uzzer direction, I can smell a lot of males together in one place.  Smell like zey are doing something very macho - and a bit painful, from ze sound of zeir walk afterwards.*"  [benoit Ey] points in the opposite direction.  "*Zerr are plenty of, ow you say, crumpets who work around here.  Some of zem can do some pretty wild sings for you, for a fee.  Or so I'm told.*"  [benoit Ey] coughs.[else][if ((todo("choice") == 6))]You ask [benoit name] for any rumors going around.[if ((flag.DEFEATED_ZETAZ > 0))]

"*Somesing strange did 'appen ze uzzer day, now you mention it,*" [benoit ey] says, tapping a curved tooth.  "*I got a big group of imps in ere.  I normally don't serve zem because zey are always stealing sings whilst one of zem is paying, but zese guys seemed too worked up to even sink about lifting ze shop - zey smelt of fear.  Zey were buying lots of food and survival gear - one of zem kept going on and on about ze fact zey left "<i>ze fairy*" behind, until one of ze uzzers slapped 'im and said if 'ee didn't shut up, 'ee would be ze fairy.</i>"  [benoit name] shrugs.  "*Nasty little sings.  Tasty, though.*"[else][if ((flag.FACTORY_SHUTDOWN <= 0))]

"*Not anysing very interesting,*" [benoit ey] shrugs.  "*I get a few customers from ze desert city, Tel'Adre, coming in 'ere in secret to pick up a few sings zey cannot find back 'ome.  So zey are still a sing.  You 'ave to wonder ow much longer zey can keep hiding, though.*"[else][if ((flag.FACTORY_SHUTDOWN == 2))]

"*I don't know what is 'appening exactly,*" [benoit ey] says, leaning over the counter. "*But ze demons 'oo I trade with, zey seem very worked up about sumsing.  Sumsing went wrong at one of zeir facilities, I sink.  I also get a number of shark ladies coming in ere, asking if I sell fresh water.  Zey also seem very unhappy.*"[else]

"*I don't know what is 'appening exactly,*" [benoit ey] says, leaning over the counter.  "*But ze demons 'oo I trade with, zey seem very worked up about somesing.  Sumsing went wrong at one of zeir facilities, I sink.  I also hear a number of passers-by talking about ze lake.  Apparently it is much cleaner now; many are going back to use it for water.  Now if only someone could make zose crazy cultists go away, eh?*"[/if][/if][/if][else][if ((todo("choice") == 7))]You ask if [benoit ey]'s ever had any trouble with the demons who frequent the Bazaar.

"*Not really,*" [benoit ey] replies.  "*I don't like zem, but zey are my main source of income.  Zey are always coming in here to sell zeir fluids.  The truth is its worthless - I pour most of ze disgusting stuff away.  But it is worth paying for zeir custom because zey are always buying many more potions.  It isn't a good demon party unless you 'ave sprouted two new dicks and four new nipples for it, apparently.  Always one of zem is asking if zey can 'do ze dinosaur' as way of payment.  I 'ate zem so much.*"[if (flag.SILLY_MODE_ENABLE_FLAG)]

The basilisk rubs Pierre behind the ear as [benoit ey] thinks.  "*I did once get a group of demons coming in ere, asking me what 'cheese omelette' is in basilisk.  When I told zem, zey ran away laughing, shouting 'Zat is all you can say! Zat is all you can say!'*"  [benoit Ey] shrugs, irritated.  "*Arseholes.*"[/if][else][if ((todo("choice") == 8))]You ask [benoit name] what results when basilisks mate with harpies.

"*Most of ze time? Basilisks,*" [benoit ey] replies, carefully counting gems with [benoit eir] fingers. "*Some of ze time? 'Arpies. But ze arpies feed zeir basilisk children to zeir chicks if ze former do not get away in time, so it works out. Really, we are doing zem and ze world a favor by stealing zeir eggs - if we weren't around ze 'ole world would be drowned in guano by now.*" Satisfied with the takings, [benoit ey] stows the money away underneath the counter. "*Very rarely, you get cockatrices. Now ZEY are weird-looking.*"[if ((flag.COCKATRICES_UNLOCKED <= 0))]

**Perhaps you should try to find one of these elusive hybrids. You suspect the high mountains would be the best place to look.**[do flag COCKATRICES_UNLOCKED = 1][/if][else][if ((todo("choice") == 9))]You ask if [benoit name] really can tell who you are just by smell.[if (isRace("HUMAN", 1))]

"*Certainly!*" [benoit ey] smiles.  "*Ze smell of shaved monkey is distinctive.  I get very few 'uman customers, you know.*"  The basilisk scratches [benoit eir] jaw absent-mindedly.  "*If you do not mind me saying so, [name], you also smell... different.  Like you do not really belong 'ere.  In ze nicest possible way, of course.*"[else]

"*Certainly!*" [benoit ey] smiles.  "*Ze smell of shaved monkey is distinctive.  I get very few 'uman customers, you know.*"  You look down at yourself, then back at the basilisk suspiciously, before saying you don't much look or feel human.  "*Oh, I do not doubt zat,*" says the trader.  "*You 'umans and your flexible genes - zat makes you very alluring, as I am sure you 'ave already noticed, eh?  I am sure somebody 'oo relied upon sight would not be able to tell you are 'uman.  But 'oo you are underneath all zat, zat never changes, and I can smell zat.  All you are doing really is dressing up as something else.  If you wanted to, you could change back tomorrow, if you 'ad ze right ingredienns.*"[/if][if ((fn("benoit.benoitMF", "he", "she") == "he"))]  There's a hint of longing jealousy in the basilisk's voice and when [benoit ey] lapses into silence you decide not to push the subject.[/if][else][if ((todo("choice") == 10))]You ask Benoit there is anything useful [benoit ey] can tell you about the demon strongholds.

"*I'm afraid I cannot be very 'elpful zeir, [name],*" [benoit ey] sighs.  "*Unless you want me to tell you what zey smell like.  I do not sink you want to be knowing zis.  Ze demons, zey were not much in ze business of telling us what zeir plans were, and zey did not much like 'anging around us, which is understandable.   Zair is every treasure you can ever imagine in ze magpie room, but zeir is no way you could ever get at zem unless you could work out some way of making many undreds of basilisks close zeir eyes at once.*"[else][if ((todo("choice") == 11))]You ask Benoit if [benoit ey] can suggest anything to help you fight his brethren in the high mountains.

"*You could carry a mirror with you,*" [benoit ey] says, pointing.  "*There's one over zair, isn't zair?*" You report that it is cracked badly - at any rate, you're not carrying a bulky mirror up a mountain two or three times a day.  "*I will give it to you half price,*" [benoit ey] says hopefully.  "*Sink 'ow useful it will be to check for transformations!  You could get somebody else to carry it for you... ok, alright, so you don't want ze mirror.  Most prey, my bruzzers are expecting zem to lash out in a panic.  So use sings which do not involve approaching.  We do not like magic or ranged sings, zey are too unpredictable - I suggest using zem.*"[else][if ((todo("choice") == 12))]"*Gnoll.*"

 You make a gentle humming noise.

"*Bee maiden,*" says Benoit after a moment.

You stamp your feet and snuffle and snort.

"*Minotaur,*" says Benoit immediately.  You sigh - [benoit ey]'s too good at this game, and you're running out of creatures.  Thinking briefly, you make a clop-clopping whilst slapping the counter, throwing in a bit of heavy breathing for good measure.

"*What ze 'ell is zat supposed to be?*" says Benoit, looking alarmed.  You tell [$ fn("benoit.benoitMF", "him", "her")] it's a Unitaur.

"*A what?*"

You explain that an Unitaur is like a white centaur, only it has a horse's face.  It has massively strong human arms though, and it can cast magic better than anyone, and it can go faster than a cheetah, and... you can't help yourself and begin to giggle at the expression of terror that has emerged on Benoit's face.

"*Oh, I see.  You are pulling my tail.  Very amusing.*"  You laugh even harder at the expression of wounded dignity which replaces the terror.[else][if ((todo("choice") == 13))]You ask Benoit if [benoit ey] really, **really** can tell who you are just by smell.

"*Well, of course I can,*" [benoit ey] says teasingly.  "*When you end up smelling like someone else for several hours, it is a difficult sing to mistake.  It is a memento of you and it reminds me of 'appiness; I wish I could smell zat way for longer.  My sexy little shaved monkey.*"[else][if ((todo("choice") == 14))]You ask Benoite how she’s getting on with being the opposite sex.  Benoite stops cleaning the tarnished silver plate in her hands to think.

"*It is... different,*" she says eventually, before laughing at the platitude.  "*Ze ‘ole wizzing situation, zis is terrible for instance.  I do not know [name], I am so busy during ze day and it ‘appened so suddenly, it is difficult to properly reflect.  Sometimes I am sinking somesing, like ‘ow somesing smells, and zen I catch myself sinking... would Benoit ‘ave sought zat? Is my perception different because I ‘ave different ‘ormones swirling around my ‘ead?*" She turns the plate around in her hands absently. "*Zerr are... uzzer sings, too.  Sometimes I am smelling a customer is finding me strange, and I realize I am doing somesing which is... male.  Like, somesing I would never ‘ave sought about before, walking with feet splayed instead of in a line.  A ‘undred and one sings to remember to not stand out.  Zat is wearying.*"[if (((fn("benoit.benoitLover") && hasCock()) && hasVagina()))]

She smiles shyly at you. "*I am very lucky in one respect zo, because I ‘ave not ‘ad to resink what I find attractive to lie wizz you.  Whatever you ‘ave between your legs you smell and feel female to me, and zat is a comfort.*"[else][if (((fn("benoit.benoitLover") && hasCock()) && !(hasVagina())))]She smiles shyly at you. "*One sing I ‘ave definitely ‘ad to resink is what I find attractive.  I did not find ze male form attractive before, so for my body to... respond... when you are close, zat is when I most feel ze disconnect between my experience and what I am now.  Per’aps zis is also why I ‘ave not sought about it too much; it is better just to rely on instinct.*"

Charming, you say.

Benoite grins wider at your affected hurt. "*Oh do not worry [name], you ‘ave a beautiful personality.  And ow important exactly do you sink your personal appearance is to me?*"[else]

She smiles shyly at you. "*Listen to me, ow you say, riveting on.  You I am guessing do not see what ze big fuss is- you ‘umans can chop and change whenever you feel like, so to speak.  Must be nice.*"

You point out that your mutability is not always an advantage- it can be used against you, and this land is full of types who would be only too keen to do so.

Benoite nods thoughtfully. "*I never sought about it like zat.  Ze demons just love slaves zey can change wizzer a few potions, don’t zey? You are right [name], I will count my blessings in ze future.*"[/if][/if][else][if ((todo("choice") == 15))]

You ask Benoite if she isn’t worried that demon customers won’t notice what she is.

"*Zat is why I am wearing zis cunning disguise,*" she says, patting her large beret.  She lowers her voice to a growl. "*And I talk like zis when I am serving zem.  Grr.  To be honest I do not sink I ‘ave to be worrying much,*" she goes on in her normal tone, tightening her apron. "*Most of ze demons 'oo come 'ere are not very bright, zey are not very interested in anysing except when zey are next banging zair bits together.  Also I sink most mammals are 'aving trouble telling ze difference between male and female reptiles wizzout looking closely.  Am I right?*" She grins her long, meandering smile at you and you take her point.[else][if ((todo("choice") == 16))]You ask Benoite if she really can tell who you are just by smell.

"*Well, of course I can, zilly,*" she says teasingly. "*When you end up smelling like someone else for several hours, it is a difficult sing to mistake.  It is a memento of you and it reminds me of appiness; I wish I could smell zat way for longer.  My sexy little shaved monkey.*"[/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "benoit.benoit_and_fem_pc_talk_about_eggings"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:842"
todo: 0
---
[do flag BENOIT_SUGGEST_UNLOCKED = 1][benoit name] seems very on edge today.  [benoit Ey] paces up and down, returns your greeting with a stiff nod, and fiddles endlessly with the stock in reach of [benoit eir] counter as you search for a topic.  You ask if there's something wrong.

"*Nuzzing!*" [benoit ey] barks angrily.  [benoit Ey] coughs.  "*Nussing,*" [benoit ey] says in a calmer tone.  You wait.  "*It's just... ze way your body is right now,*" [benoit ey] says eventually.  "*It...speaks to me.  But zis is my problem,*" [benoit ey] goes on, straightening [benoit eir] neck and nervously tapping [benoit eir] claws on the counter. "*And I am not myself if I cannot control myself.  Please, [name], ask your questions.*" You look at the sad, proud basilisk and wonder when exactly the last time [benoit ey] got laid was.

("*Suggest*" option added to [benoit name]'s menu.)

<<<SCENE>>>
---
id: "benoit.eggy_suggest"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Let [benoit Em]", "goto": "benoit.repeat_sex_with_benoit_let_him", "if": "((!((flag.BENOIT_TESTED_BASILISK_WOMB == 0.5))) && ((flag.BENOIT_TIMES_SEXED_FEMPCS > 0)))"}, {"label": "Take Charge", "goto": "benoit.repeat_benoit_fuck_take_charge", "if": "((!((flag.BENOIT_TESTED_BASILISK_WOMB == 0.5))) && ((flag.BENOIT_TIMES_SEXED_FEMPCS > 0)))"}, {"label": "Take It", "goto": "benoit.take_benoits_contraceptives", "if": "(((!((flag.BENOIT_TESTED_BASILISK_WOMB == 0.5))) && !((flag.BENOIT_TIMES_SEXED_FEMPCS > 0))) && (((((player.pregnancyType == \"PREGNANCY_OVIELIXIR_EGGS\") || perk.HarpyWomb) || (perk.Oviposition >= 0)) && (canGetPregnant() || (((player.pregnancyType == \"PREGNANCY_OVIELIXIR_EGGS\") || (player.pregnancy2Type == \"PREGNANCY_OVIELIXIR_EGGS\")) && !(todo(\"player.hasUniquePregnancy()\")))))))"}, {"label": "Leave", "goto": "benoit.dont_take_eggtraceptives", "if": "(((!((flag.BENOIT_TESTED_BASILISK_WOMB == 0.5))) && !((flag.BENOIT_TIMES_SEXED_FEMPCS > 0))) && (((((player.pregnancyType == \"PREGNANCY_OVIELIXIR_EGGS\") || perk.HarpyWomb) || (perk.Oviposition >= 0)) && (canGetPregnant() || (((player.pregnancyType == \"PREGNANCY_OVIELIXIR_EGGS\") || (player.pregnancy2Type == \"PREGNANCY_OVIELIXIR_EGGS\")) && !(todo(\"player.hasUniquePregnancy()\")))))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:854"
todo: 25
---
[if ((flag.BENOIT_TESTED_BASILISK_WOMB == 0.5))][do goto benoit.suggest_sex_after_basi_wombed__True][else][if ((flag.BENOIT_TIMES_SEXED_FEMPCS > 0))][if (isTaur())]You silently reach across the counter to squeeze [benoit eir] hands again.  [benoit name] grins with deep affection at you and, hand in hand, the two of you quietly debunk to the store room again.

Once again, you carefully inch your blind charge to a clear cranny and push [benoit em] against a wooden wall, standing back to slowly peel off your [armor].  You grin as you ostentatiously drop each piece onto the packed earth, allowing [benoit em] to guess what it is by the sound it makes.  [benoit Eir] breathing comes heavier as your undergarments make a feathery sound as they fall.  As you take [benoit eir] hands and lay them upon your naked skin, you think about how you want to go about this.[else]You silently reach across the counter to squeeze [benoit eir] hands again.  [benoit name] beams at you and, hand in hand and without a word, the two of you depart to the store room again.

Once again, you carefully inch your blind charge to a clear cranny and push [benoit em] against a wooden wall, standing back to slowly peel off your [armor].  You grin as you ostentatiously drop each piece onto the packed earth, allowing [benoit em] to guess what it is by the sound it makes.  [benoit Eir] breathing comes heavier as your undergarments make a feathery sound as they fall.  As you take [benoit eir] hands and lay them upon your naked skin, you think about how you want to go about this.[/if][else][do flag BENOIT_TIMES_SEXED_FEMPCS += 1][if (isTaur())]You reach your fingers across the counter and lightly touch [benoit name]'s hands, saying you don't mind working out a few natural urges, if [benoit ey]'s in the mood.

"You- I- what?" [benoit ey] replies, looking slightly stunned. "You don't? Are you...I don't know if..." you reach across and squeeze [benoit name]'s hands until [benoit eir] nervous babble dies out and hesitantly, [benoit ey] squeezes back.  Still holding [benoit eir] hand, you move behind the crates and then gently lead [benoit em] behind the stall's canopy.

What passes for [benoit name]'s back office is perfect for your purposes; the two wagons between which [benoit eir] stall is sandwiched close together here and the triangular space is filled with crates and unsorted salvage.  You carefully inch your blind charge to a clear cranny and push [benoit em] against a wooden wall, standing back to slowly peel off your [armor].  You grin as you ostentatiously drop each piece onto the packed earth, allowing [benoit em] to guess what it is by the sound it makes.  [benoit Eir] breathing comes heavier as your undergarments make a feathery sound as they fall.

"Zis will sound strange," says [benoit name] in a thick voice, "But- would you mind if I just touched you a bit first? All I know about you is ze sound of your voice."  You acquiesce and draw close, taking [benoit eir] hands once again and gently laying them upon you.  You sigh as, holding [benoit eir] index claws back, [benoit ey] begins to move them slowly up and down.

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel like you're being read like a book in Braille.  "Good Gods," [benoit ey] murmurs as [benoit eir] hands lead back onto your flanks.  "Good Gods!" [benoit ey] cries out as [benoit ey] follows you all the way back to your mighty, powerful rear.  "I knew you were a centaur because of all ze clip clopping," [benoit ey] says, rubbing your side back and forth in wonder.  "But to know it and actually feel it, zey are somesing very different." [benoit Ey] sighs.  "I 'ope you do not mind zis being a bit... awkward, but I am guessing you are probably used to zat by now, yes?"[if ((gender() == 3))]

[benoit Eir] hands travel down your behind until, with a sharp intake of breath, [benoit ey] touches [oneCock].  "Aren't you just full of surprises," [benoit ey] says dryly.  After a pause, [benoit ey] slowly wraps [benoit eir] dry, smooth grasp around your semi-erect cock and moves it up and down, rubbing and coiling you until you are straining.[if ((todo("player.longestCockLength()") <= 10))]  Although this is evidently an uncanny experience for [benoit em], [benoit ey] does manage a cocky smile as [benoit eir] hand moves around your male sex. "Mine is bigger," [benoit ey] teases.  Unable to reward [benoit eir] cheek from where [benoit ey] is, you simply snort and shuffle your hooves, impatient now with need.[else]  This is evidently an uncanny experience for [benoit em], the alien nature of it deepening as [benoit eir] hands moves around your male sex. "Oly Gods [name], you are a monster," [benoit ey] says thickly.  You smile and stamp your hooves, impatient now with need.[/if][/if]

[benoit Eir] hands trail upwards, moving over your bestial behind, exploring your soft flesh until [benoit ey] touches your lips.  You close your eyes and sigh as [benoit ey] slowly parts them with [benoit eir] smooth fingers and slides into your [vagina].  Although [benoit eir] breath is becoming increasingly heavy [benoit ey] also seems genuinely curious about you; with surprising gentleness [benoit eir] fingers travel over and around your moistening sex, exploring your every fold, working deeper and deeper as [benoit ey] does.  You let [benoit em] know what pleases you by sighing when [benoit ey] touches a sweet spot, moving deliberately with [benoit eir] finger's motions so [benoit ey] may give them better attention.  [benoit Ey] soon finds your [clit], beginning to bulge with need; slowly [benoit ey] circles it and then flicks at it, gently frigging you.[if (player.inHeat)]  By now your vagina is practically gushing, your bodies' own deep seated pheromone need stoked to blazing heights by the basilisk's gentle, painstaking exploration of your body.  You cannot stop thrusting yourself against [benoit eir] soaked hand, announcing how badly you want this with heavy moans.[/if]

The scent of your arousal is in the air and as [benoit name] breathes it in [benoit eir] own breath comes heavier.  [benoit Eir] erection bulges in [benoit eir] long johns and you decide it's time for you to take charge; you back up, butting [benoit em] insistently with your powerful body until you have [benoit em] pinned against a space upon the opposite wall.  You watch [benoit em] over your shoulder as [benoit ey] unbuckles himself and lets [benoit eir] trousers fall.  Stoked by the pheromones simmering off your body, [benoit eir] long, thin purple erection is straining and [benoit ey] arches [benoit eir] back and opens [benoit eir] mouth as you flare your [butt] and press yourself against it.  You know just from looking at [benoit eir] intense arousal you're going to have to go slow to stop [benoit em] from shooting [benoit eir] bolt straight away; with a wicked smile your partner can't see, you suppose such is your effect on [benoit em] it may not even matter if [benoit ey] does.  Still, as [benoit ey] lays [benoit eir] hands upon your flanks, and you lean back with a sigh and slowly slide [benoit eir] length into your moistened [vagina] as gently as you can.[do fx cuntChange(12, true, true, false)]

Benoit's dick is incredibly smooth and you move down onto it with incredible, slick ease.  Rather than burying yourself onto it straight away you stop with only a third of it in your wet depths and slowly bring it out of you, dipping yourself slowly.  You stop with [benoit eir] sensitive head just inside and work your [hips] around deliberately, sighing as it rotates slowly around your slick walls.  [benoit name] moans dryly and you feel [benoit eir] body tense; immediately you stop your movements and wait, only gradually beginning to gyrate and thrust again when [benoit ey] has calmed down.  You slide more of [benoit em] into you when you bend forwards again, this time leaving only [benoit eir] base outside of you; you sigh as you feel [benoit em] creeping further into your moist depths.  [benoit Ey] makes a bestial noise and tries to thrust himself into you and upon you; tutting mockingly, you pull yourself away from [benoit em] and stop moving until, with what is evidently a huge force of will, the basilisk calms himself, backs himself against the wall and allows you to work [benoit em].[if ((vaginalCapacity() <= 30))]

You slide back down onto [benoit em], cooing this time as you feel [benoit em] bottom out with several inches of [benoit em] still outside of you.  [benoit Eir] thin, long length could not be more perfect for your tight sex; [benoit ey] rubs your walls up and down as you dreamily thrust in and out of [benoit eir] body, sending waves of pleasure flowing through you.[else]

You slide back down onto [benoit em], cooing this time as your groin meets [benoit eir] muscled thighs with a wet kiss, your sex swallowing [benoit eir] cock whole.  You begin to ride [benoit em] hard and slow, bending [benoit eir] cock upwards to push at your sensitive walls, waves of pleasure starting to flow through you.[/if]

You keep at this slow ride for what feels like hours, stopping and starting, pulling and pushing deliberately to keep the basilisk you have backed into a corner under your control.  The pace of the fuck is clearly agonising for [benoit name]; [benoit ey] pants, tenses and gasps to the wet movement of your [vagina], [benoit eir] face and chest red with extreme arousal, but [benoit ey] lets you stay in control, eventually unable to do anything but lie back and let you have your way with [benoit em].[if ((lactationQ() >= 50))]  The slow, sensual sex is enough for you to begin to bead milk from your sensitive [nipples]; you moan as the flow intensifies until you are instinctively kneading your [chest], spurting your sweet, warm fluids onto the floor.  [benoit name] starts in genuine amazement at the sound.  "Mammals are so damn weird," [benoit ey] mutters, making you giggle.[/if]

Your lust ratchets up as [benoit eir] warm hands continue to move over your behind, and at last losing your discipline you begin to thrust into [benoit em] with abandon, eager now for your peak.  [benoit name] pants as you really begin to fuck [benoit em] and thrusts with you; the wetness of your arousal spatters against [benoit eir] thighs as your body slaps into the basilisk's tight muscles.  [benoit Ey] makes a harsh, bestial noise when [benoit ey] cums; [benoit eir] blind eyes roll as [benoit ey] clutches your back and shoots surge after surge of cum into your churning depths.  The warmth of [benoit eir] jizz and [benoit eir] helpless bucking thrust you to your own orgasm; irrepressible pulses of pleasure overwhelm your mind and you can do nothing for long minutes except cry and squeal against the basilisk, clutching [benoit em] back as you work [benoit eir] dick for every last drop.[if ((gender() == 3))]  [EachCock] thickens and spurts in sympathy to your female high, spattering the floor with white paint.[/if][else]You reach your fingers across the counter and lightly touch [benoit name]'s hands, saying you don't mind working out a few natural urges, if [benoit ey]'s in the mood.

"*You - I - what?*" [benoit ey] replies, looking slightly stunned. "*You don't?  Are you... I do not know if...*"  You reach across and squeeze [benoit name]'s hands until [benoit eir] nervous babble dies out and hesitantly, [benoit ey] squeezes back.  Still holding [benoit eir] hand, you move behind the crates and then gently lead [benoit em] behind the stall's canopy.

What passes for [benoit name]'s back office is perfect for your purposes; the two wagons between which [benoit eir] stall is sandwiched close together here and the triangular space is filled with crates and unsorted salvage.  You carefully inch your blind charge to a clear cranny and push [benoit em] against a wooden wall, standing back to slowly peel off your [armor].  You grin as you ostentatiously drop each piece onto the packed earth, allowing [benoit em] to guess what it is by the sound it makes.  [benoit Eir] breathing comes heavier as your undergarments make a feathery sound as they fall.

"*Zis will sound strange,*" says [benoit name] in a low, thick voice, "*But - would you mind if I just touched you a bit first?  All I know about you is your smell and ze sound of your voice.*"  You acquiesce and draw close, taking [benoit eir] hands once again and gently laying them upon your body.  You sigh as, holding [benoit eir] index claws back, [benoit ey] begins to move them slowly up and down.[if (((((player.horns.count > 0) && (player.horns.type == todo("Horns.DEMON"))) && (player.tailType == todo("Tail.DEMONIC"))) && (isRace("DEMON", 1) || isRace("IMP", 1))))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] touches your horns and pauses; [benoit ey] reaches around, finds and grips your tail, running [benoit eir] pads up to the spaded point.  "*So,*" [benoit ey] says quietly.  "*You are one of zem.*"  [benoit Ey] is silent for a while before finding a warm smile.  "*But I am being silly.  I know you are different inside.*"[else][if ((((player.ears.type == todo("Ears.DOG")) && (player.tailType == todo("Tail.DOG"))) && (todo("player.racialScore(Races.DOG, false)") >= 3)))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] grins as [benoit ey] finds your floppy ears and outright laughs when [benoit ey] reaches around and touches your tail. "*I like dogs, but not ZAT much, [name],*" [benoit ey] laughs.[else][if ((((todo("player.racialScore(Races.CAT, false)") >= 3) && (player.tailType == todo("Tail.CAT"))) && (player.ears.type == todo("Ears.CAT"))))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] grins as [benoit ey] finds your ears, outright laughs when [benoit ey] reaches around and touches your soft tail.  "*I always wondered why Pierre gets all excited when 'e sees you,*" [benoit ey] chuckles huskily.[else][if (((player.lowerBody == todo("LowerBody.HARPY")) && (player.wings.type == todo("Wings.FEATHERED_LARGE"))))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] finds your wings and follows them up as far as [benoit ey] can reach, making you twitch as [benoit ey] caresses your delicate pinfeathers; [benoit ey] carefully shifts [benoit eir] feet forward to touch at your own clawed toes.  "*So,*" [benoit ey] sighs, a smile playing on [benoit eir] lips as [benoit ey] touches your shoulder.  "*What is in front of me is a terrible 'arpy.  Come from ze skies to ravish me.*"[else][if (((todo("player.isScaleCovered()") && ((todo("player.racialScore(Races.LIZARD, false)") >= 3) || (todo("player.racialScore(Races.NAGA, false)") >= 3))) || (todo("player.racialScore(Races.DRAGON)") >= 3)))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] starts slightly when [benoit ey] touches your scales, and then caresses the reptilian parts of your body with increasing interest.  "*I cannot believe I did not realize you were a sister of ze scales,*" [benoit ey] says huskily.  "*Zat is very... interesting.*"  You can see real arousal in the tense lines of [benoit eir] face now.[else][if ((((player.wings.type == todo("Wings.BEE_SMALL")) || (player.wings.type == todo("Wings.BEE_LARGE"))) && (player.lowerBody == todo("LowerBody.BEE"))))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  [benoit Ey] finds your diaphanous wings and follows them up as far as [benoit ey] can reach, [benoit eir] grip on your sensitive membranes making you twitch a bit; then [benoit ey] sends [benoit eir] hands trailing down your carapace-armored limbs.  "*I sought you just liked wearing big boots,*" [benoit ey] murmurs.  "*But zis is actually a part of you?  'Ow... interesting.*"[else][if (isTaur())]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*Good Gods,*" [benoit ey] murmurs as [benoit eir] hands lead back onto your flanks.  "*Good Gods!*" [benoit ey] cries out as [benoit ey] follows you all the way back to your mighty, powerful rear.  "*I knew you were a centaur because of all ze clopping,*" [benoit ey] says, rubbing your flank back and forth in wonder.  "*But to know it and actually feel it, zey are very different.*"  [benoit Ey] sighs.  "*Zis is going to be a bit... awkward, but I am guessing you are all too used to zat by now, yes?*"[else][if (todo("player.isDrider()"))]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*Good Gods,*" [benoit ey] murmurs as [benoit eir] hands lead back onto your tough exoskeleton. "*Good Gods!*" [benoit ey] cries out as [benoit ey] follows your bulging abdomen all the way back to your spinnerets. "*I knew you were a spider because of all ze click-clacking,*" [benoit ey] says, [benoit eir] fingers feeling around one of your intricate, many-jointed legs in wonder.  "*But to know it and actually feel it, zey are very different.*"[else][if (isGoo())]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*I knew you were different from ze squishy sounds you made,*" [benoit ey] murmurs as [benoit eir] hands sink into your soft, amorphous mass.  "*But zis is...good Gods, zis is strange.  And zis doesn't 'urt you at all?*" [benoit ey] asks incredulously as [benoit ey] gently pokes a finger into you.  You answer [benoit eir] question by giggling.  "*Zat must come in very useful,*" [benoit ey] says, shaking [benoit eir] head in wonder.  You push yourself slowly up [benoit eir] arms and tell [benoit em] [benoit ey] has no idea.[else]

[benoit Eir] warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*You 'umans are so squishy, fuzzy and 'ot,*" [benoit ey] says huskily. "*'Ow can you stand it?*"[/if][/if][/if][/if][/if][/if][/if][/if][/if][if (hasCock())]

[benoit Eir] hands travel downwards until, with a sharp intake of breath, [benoit ey] touches [oneCock].  "*Aren't you just full of surprises,*" [benoit ey] says dryly.  After a pause, [benoit ey] slowly wraps [benoit eir] smooth hand around your semi-erect cock and moves it up and down, rubbing and coiling you until you are straining.[if ((cockLength(biggestCockIndex()) < 10))]  Although this is evidently an uncanny experience for [benoit em], [benoit ey] does manage a cocky smile as [benoit eir] hand moves along your male sex.  "*Mine is bigger,*" [benoit ey] teases.  You reward [benoit eir] cheek by doing some feeling yourself, grasping and pinching at [benoit eir] tight, supple behind through [benoit eir] trousers, making [benoit em] gasp as you move into [benoit em].[else]  This is evidently an uncanny experience for [benoit em], the alien nature of it deepening as [benoit eir] hands moves along your male sex. "*'Oly Gods, [name]; you are a monster,*" [benoit ey] says thickly.  You smile and decide it's time to do some feeling yourself; you grasp and pinch at [benoit eir] tight, supple behind through [benoit eir] trousers, making [benoit em] gasp as you move into [benoit em].[/if][/if]

[benoit Eir] hands trail further down, moving into your inner thighs, exploring your soft flesh until [benoit ey] touches your lips.  You close your eyes and sigh as [benoit ey] slowly parts them with [benoit eir] smooth fingers and slides into your [vagina].  Although [benoit eir] breath is becoming increasingly heavy [benoit ey] also seems genuinely curious about you; with surprising gentleness [benoit eir] fingers travel over and around your moistening sex, exploring your every fold, working deeper and deeper as [benoit ey] does.  You let [benoit em] know what pleases you by sighing when [benoit ey] touches a sweet spot, moving deliberately with [benoit eir] finger's motions so [benoit ey] may give them better attention.  [benoit Ey] soon finds your [clit], beginning to bulge with need; slowly [benoit ey] circles it and then flicks at it, gently frigging you.[if (player.inHeat)] By now your vagina is practically gushing, your body's own deep-seated pheromone need stoked to blazing heights by the basilisk's gentle, painstaking exploration.  You cannot stop yourself thrusting against [benoit eir] soaked hand, announcing how badly you want this with heavy moans.[/if]

The scent of your arousal is in the air and as [benoit name] inhales it, [benoit eir] own breath comes heavier.  [benoit Eir] erection bulges in [benoit eir] long johns and you decide it's time for you to take charge; you push [benoit em] against the wall, unbuckle [benoit em] and let [benoit eir] trousers fall.  Stoked by the pheromones simmering off your body, [benoit eir] long, thin, purple erection is straining and [benoit ey] arches [benoit eir] back and opens [benoit eir] mouth as you lay a hand on it.  You know just from looking at [benoit eir] straining prick you're going to have to go slow for [benoit em] not to shoot [benoit eir] bolt straight away; with a wicked smile your partner can't see, you suppose that such is your body's effect on [benoit em] it may not even matter if [benoit ey] does.  As lost as the horny lizan is to the haze of [benoit eir] pleasure, you remind [benoit em] of reality the best way you know how, guiding [benoit eir] hands to your [hips] and with a sigh, slowly sliding [benoit eir] length into your moistened [vagina] with as much grace as your eagerness can stand.[do fx cuntChange(14, true, true, false)]

Benoit's dick is incredibly smooth and you move down onto it with slick ease.  Rather than burying yourself onto it straight away, you stop with only a third of it in your wet depths and bring it out of you, dipping yourself slowly.  You stop with [benoit eir] sensitive head just inside and work your thighs around deliberately, sighing as it rotates around your slick walls.  [benoit name] moans and you feel [benoit eir] body tense; immediately you halt your movements and wait, only gradually beginning to gyrate and thrust again when [benoit ey] has calmed down.  You slide more inside when you bend forwards again, this time leaving only [benoit eir] base outside of you; a sigh rolls from you as you feel [benoit em] creeping further into your moist depths.  [benoit Ey] makes a bestial noise and tries to thrust himself into you and upon you; tutting mockingly, you pull yourself away from [benoit em] and stop moving until, with what is evidently a huge force of will, the basilisk calms himself, backs himself against the wall and allows you to work [benoit em].[if ((vaginalCapacity() < 15))]

You slide back down onto [benoit em], cooing this time as you feel [benoit em] bottom out with several inches still outside.  [benoit Eir] thin member could not be more perfect for your tight sex; [benoit ey] rubs your walls up and down as you dreamily thrust in and out of [benoit eir] body, sending waves of pleasure washing through you.[else]

You slide back down onto [benoit em], cooing this time as your groin meets [benoit eir] muscular thighs with a wet kiss, your sex swallowing [benoit eir] cock whole.  You begin to ride [benoit em] hard and slow, bending [benoit eir] cock upwards to push at your sensitive walls, waves of pleasure starting to wash through you.[/if]

You keep at this for what feels like hours, stopping and starting, pulling and pushing deliberately to keep the basilisk you have backed into a corner under your control.  The pace of the fuck is clearly agonising for [benoit name]; [benoit ey] pants, tenses and gasps to the wet movement of your [vagina], [benoit eir] face and chest heaving with extreme arousal, but [benoit ey] lets you stay in command, eventually giving up on anything but lying back and letting you have your way with [benoit em].  To give [benoit em] something to do, you grab [benoit eir] hands and lay them upon your [chest]; after exploring your flesh for a time, [benoit ey] finds your [nipple]s and begins to knead them, placing each nub between two fingers and rubbing them insistently.[if ((lactationQ() > 100))]  You moan as your breasts reward [benoit eir] attention with spurts of milk; [benoit ey] starts in genuine amazement when they [if (!(isTaur()))]hit [benoit em] in the face[else]trickle over [benoit eir] fingers[/if].  "*Mammals are so damn weird,*" [benoit ey] mutters, making you giggle.[/if]

Your lust ratchets up as [benoit eir] warm hands continue to move, and at last losing your discipline you thrust into [benoit em] with abandon, eager now for your peak.  [benoit name] pants as you really begin to fuck [benoit em] and begins to thrust with you; you clutch [benoit eir] neck and bite into [benoit eir] shoulder as you pound into each other, the wetness of your arousal spattering against [benoit eir] thighs as your body slaps into the basilisk's tight muscles.  [benoit Ey] makes a harsh, bestial noise when [benoit ey] cums; [benoit eir] blind eyes roll as [benoit ey] clutches your back and shoots surge after surge of cum into your churning depths.  The warmth of [benoit eir] jizz and [benoit eir] helpless bucking thrust you to your own orgasm; irrepressible pulses of pleasure overwhelm your mind and you can do nothing for long minutes except cry and squeal on top of the basilisk, clutching [benoit em] back as you work [benoit eir] dick for every last drop of cum.[if (hasCock())][if (!(isTaur()))]  Stuck between your two burning bodies, y[else]Y[/if]our [cock] spurts in sympathy to your female high, soaking [if (!(isTaur()))]both of you[else]the dry dirt[/if] with white.[/if][/if]

Eventually, the two of you part, dripping your mixed fluids as you step back.  "*Phew!*" [benoit name] says after [benoit ey]'s managed to catch [benoit eir] breath.  "*That was... somesing.  Mademoiselle, you are... amazing.*"  You find yourself laughing at [benoit eir] slightly shell-shocked expression, and the light, happy sound seems to bring [benoit em] around a bit. [benoit Ey] brushes your shoulder as [benoit ey] walks past you, feeling around the stockroom until [benoit ey] finds a chest of drawers.  [benoit Ey] opens a compartment and withdraws a small woollen bag, stuffed with pungent green leaves.

"*Ze shark ladies are always coming up from ze lake to sell me zis,*" [benoit ey] says. "*It is a very effective, 'ow you say, 'counter septic'?[do fx sexReward("cum", "Vaginal")][if (((((player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS") || perk.HarpyWomb) || (perk.Oviposition >= 0)) && (canGetPregnant() || (((player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()"))))))]  I would not inflict my children upon you.  Ere, take as much as you like.*"[else]  I cannot give you babies unless you 'ave eggs.  I guess I should think a bit more before I go digging for things...</i>"[do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "benoit.take_benoits_contraceptives"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:993"
todo: 0
---
You gladly accept the herbal contraceptive and push it into your mouth, enjoying the pleasantly sharp, citrus flavour.

<<<SCENE>>>
---
id: "benoit.dont_take_eggtraceptives"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:999"
todo: 2
---
You smile and say you don't mind carrying and laying a few basilisk eggs. "*You... you don't?*" [benoit ey] says hesitantly.  [benoit Ey] faces you and for a moment looks like [benoit ey]'s going to say something else; but then [benoit ey] shakes [benoit eir] head and puts the bag back into the drawer.

In the warm afterglow you redress at leisure before leading [benoit em] back inside the shop and, after squeezing [benoit eir] hand, take your leave.[if (((player.pregnancyType == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Type == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][if (((((((player.inHeat || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) || perk.HarpyWomb) || perk.Oviposition) || perk.BasiliskWomb) && ((canGetPregnant() || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))))][if ((perk.BasiliskWomb && (flag.BENOIT_TESTED_BASILISK_WOMB == 1)))][if ((canGetPregnant() || (((player.pregnancyType != "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type != "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()")))))][do fx knockUp("PREGNANCY_BENOIT", "INCUBATION_BASILISK")][/if][if (((player.pregnancyIncubation > 0) && (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Incubation > 0) && (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation, 1)][/if][else][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BASILISK", "INCUBATION_BASILISK")][/if][/if][/if]

<<<SCENE>>>
---
id: "benoit.first_time_after_boning_encounter_benoit"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1009"
todo: 0
---
[do flag BENOIT_POST_FIRSTFUCK_TALK = 1]A strange, faint noise is emanating from the salvage shop.  It's only when you duck cautiously into the stall proper that you realize it's the sound of a basilisk humming.  [benoit name] stops to sniff the air when you come in, immediately puts down the mug [benoit ey] is polishing, and beckons you inside.

"*'Allo again, [name]*"!</i>" [benoit ey] says brightly.  "*'Ow pleasant it is to see you.  'Ow are we zis very fine day?*"  There's something imperceptibly different about [benoit name] today and it takes you a moment to work out what it is.  [benoit Ey] doesn't seem quite as shabby as [benoit ey] did before; [benoit eir] scales gleam dully and you wonder if [benoit ey]'s taken a bath recently.  There's something else, too.

"*Zis?  No.  Of course not!*" [benoit ey] says, when you ask if [benoit ey]'s wearing the navy tie just for you.  "*Is zere somesing wrong with a basilisk wanting to look 'is best?  Anyway, I am taking it off now.  It is very silly, I see zis now.  Now... what is it zat mademoiselle is after?*" You try not to laugh at this display and consider what it is you're here for.

<<<SCENE>>>
---
id: "benoit.repeat_sex_with_benoit_let_him"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1021"
todo: 2
---
[if (isTaur())]

For the moment you don't do anything; you simply stand back and let [benoit eir] hands slowly move across your frame.  One of [benoit eir] hands comes to rest upon your [nipples]; as [benoit ey] gently teases and kneads the soft, sensitive flesh [benoit eir] other hand drift downwards, across your belly, around your waist and down your velvety back.  Although [benoit ey] is familiar with your frame by now [benoit name] never seems to stop being enthralled by your body; there is an unconscious frown of concentration on [benoit eir] face as [benoit eir] smooth hands move across your warm skin, as if [benoit ey] were mapping you in [benoit eir] mind's eye.

This slow, gentle pressure is all very well, but you can't help but wonder if you can't awaken something a bit more bestial in the timid basilisk.  The thought of making [benoit em] lose [benoit eir] self-control over you makes you grin, and tenderly but firmly you put your hands on [benoit eir] claws and tell [benoit em] to stop.  [benoit Ey] looks at you in puzzlement.  Smiling, you begin to give [benoit em] some of [benoit eir] own treatment; your hands drift softly over [benoit eir] tight, smooth flesh, working down [benoit eir] flat stomach until they reach [benoit eir] long johns.  You slowly unbuckle them and let them fall, releasing [benoit eir] long, thin erection.  With one hand you circle the base gently; even touching this least sensitive part of [benoit eir] dick makes [benoit em] grunt with need, the thump of [benoit eir] heart reverberating through [benoit eir] scales, and [benoit ey] involuntarily thrusts forwards, trying to get more of your hand upon [benoit em].  Again, you tell [benoit em] to be still.  You continue to almost-masturbate [benoit em], your one hand rubbing the very base of [benoit eir] cock and the lips from which it thrusts, whilst you very gently sway your powerful back hips, your [vagina] beginning to moisten at the sight of the basilisk's intense arousal.  The scent of your sex is in the air and the fact you cannot reach back and do anything about it only intensifies your excitement.  [benoit name] is clenching [benoit eir] pointed teeth, trembling slightly like a pipe about to burst, [benoit eir] tail thrashing fitfully as you ponderously turn and lead your rump into [benoit em], smearing your essence over [benoit eir] incredibly receptive nostrils.  All [benoit ey] can smell is your own arousal as you begin to talk huskily, saying you've been a naughty girl playing in the mountains, you've teased and run away and mocked every creature you've found but now a big bad basilisk has got you cornered, and what is the big bad basilisk going to do now it's got this naughty girl all to itself...?

Benoit surges forwards, grasps you by the [butt], turns and pinions you to the wall.  Your laughs turn to gasps as with an almost pained growl, [benoit name] thrusts himself straight into your moist twat.  You can only clutch at the wall of the wagon as [benoit ey] begins to fuck you with abandon, pushing your human front forwards as [benoit ey] levers your [hips] upwards with each thrust.  [benoit Ey] is clumsy with lust as well as blind, uncaring of anything but the need to clench your body and hilt himself in your depths, unable to take hold of himself with your pussy juices coating [benoit eir] nose and burning an unstoppable path to [benoit eir] brain.  [benoit Eir] pheromone driven callousness and the discomfort of the wood against your hands [if ((biggestTitSize() >= 1))]and [fullChest] [/if]augments the roughness of the fuck and you find yourself getting carried along with it, thrusting your powerful rump back against the basilisk and clenching [benoit em] deeper into you, delighting in [benoit eir] firm, dense mass pounding into you.  Your [vagina] dribbles juices around [benoit eir] impatient, straining dick, practically foaming as [benoit eir] smooth length rubs forcefully all along your sensitive tunnel.[do fx cuntChange(14, true, true, false)]

The rough sex knocks the breath and sense out of you and you are dizzy with it by the time you reach your high, gasping and making guttural noises as [benoit name]'s thumping makes your pussy clench and spasm around [benoit em].  [benoit Ey] joins in with a thick, breathless growl, and you feel surge after surge of cum flood your depths with warmth.  After you have finished thrashing against each other you stay where you are, gathering your breath on each other.  It takes you a while to realize [benoit ey] hasn't gone soft, and is still embedded firmly within you; your mixed fluids are dripping down your thighs and your musk is still in the air.  [benoit Ey] grins at you and gives you a tiny thrust, making you bite your lip; ejaculating seems to have only taken the slightest edge off the rut you've induced in [benoit em].  "You did not sink you would get away zat easily, did you?" [benoit ey] growls softly.

He pulls out of you, trailing threads of semen as [benoit ey] goes, before slowly turning you around, painstakingly feeling around for a clear space with [benoit eir] feet, and then putting you down, gently but firmly positioning you on your lower body.  [benoit Eir] hands descend upon your [butt]; grinning, you poke it outwards invitingly, sighing with mock frustration as the blind basilisk painstakingly lines up [benoit eir] next shot with your drooling, sticky sex.

When [benoit ey] slides into you [benoit ey] does so with virtually no resistance whatsoever; the two of you have turned your pussy into an inviting, gooey sleeve.  [if ((vaginalCapacity() < 30))]You don't mind; your tight sex is a perfect fit for [benoit eir] smooth, thin dick, and you work with [benoit em] as [benoit ey] thrusts, pulling and pushing your walls in time with [benoit eir] length, your lubrication allowing [benoit em] to quickly increase the tempo until the two of you are once again bucking against each other gleefully, your fluids spattering against each other.[else]Although [benoit ey] is long, [benoit ey] barely even touches the sides of your encompassing twat.  The sensation isn't great for you until [benoit ey] really starts to go to town, ramming into you with all [benoit ey]'s got, beating a wet staccato against your [butt], pushing against your [clit] as [benoit ey] sheaths himself in you.  Your fluids begin to dribble onto your hooves as your slick pleasure button bulges with increasing delight.[/if]

The difference in the position makes [benoit eir] dick bend into you at a different angle, stroking a neglected spot which soon has you gasping with need.  [benoit name] is not as maddened as [benoit ey] was the first time, and [benoit ey] has the composure to draw himself out; [benoit ey] slows himself down and then back up again, fucking you magisterially, withdrawing himself almost all the way out of you before slamming firmly back in, stopping whilst hilted in you until you beg and moan for [benoit em] to continue.  You give yourself up to the dominant rut you've awoken in [benoit em], thrusting back into [benoit em] as you are fucked up to a second ecstatic height and then a third; everything disappearing underneath a timeless red haze, of having your [butt] in the air and being given what a mare needs.

When [benoit name] finally cums [benoit ey] sounds almost pained; [benoit eir] aching cock delivers another load into your already packed womb, semen dribbling and spurting onto the floor.  You work [benoit eir] dick for as long as you can until it finally droops out of your abused cunt.  Finally you sit up, turn around and cuddle into the basilisk, who pools onto the floor and responds tentatively.

"Zat was... wow," [benoit ey] manages.  With [benoit eir] dick wrung of every last drop of [benoit eir] seed you can see [benoit ey] is returning to himself, and [benoit eir] hand around your waist is cautious. "Was zat... all right for you? I do not know if... I get zese smells in my 'ead and zen..." You answer [benoit em] by kissing [benoit em] on the cheek and saying with teasing huskiness that it was good, but maybe next time [benoit ey] shouldn't hold back so much.  [benoit Ey] grins at this.  You spend a bit more time cuddling whilst recovering from the intense fuck, before finally clambering to your feet.  Your final act before dressing and taking your leave is to faintly brush your scent across [benoit name]'s nose again, telling [benoit em] you expect [benoit em] to be ready and primed the next time this naughty girl pays a visit.  [benoit Ey] doesn't respond- maybe [benoit ey] is still privately ashamed about losing [benoit eir] cool over you- but you can tell by the lines of [benoit eir] face and the way [benoit eir] head moves unconsciously to follow your path out of [benoit eir] shop that [benoit em] not being aroused by you isn't something you're ever going to have to worry about.[else]For the moment you don't do anything; you simply stand back and let [benoit eir] hands slowly move across your frame.  One of [benoit eir] hands comes to rest upon your [nipple]; as [benoit ey] gently teases and kneads the soft, sensitive flesh [benoit eir] other hand drift downwards, across your belly, around over the crack of your [butt] then down to cup your behind.  Although [benoit ey] is familiar with your frame by now, [benoit name] never seems to stop being enthralled by your body; there is an unconscious frown of concentration on [benoit eir] face as [benoit eir] smooth hands move across your warm skin, as if [benoit ey] were mapping you in [benoit eir] mind's eye.

This slow, gentle pressure is all very well, but you can't help but wonder if you can't awaken something a bit more bestial in the timid basilisk.  The thought of making [benoit em] lose [benoit eir] self-control over you causes you to grin, unseen, and tenderly but firmly you put your hands on [benoit eir] claws and tell [benoit em] to stop.  [benoit Ey] looks at you in puzzlement as you shift your bodies around, your hands sliding over [benoit eir] shoulders and chest as you change position so that it is you with your back to the wall.  [benoit Ey] begins to move [benoit eir] hands again and you tut mockingly, telling [benoit em] to be still for now.  Smiling, you begin to give [benoit em] some of [benoit eir] own treatment; your hands drift softly over [benoit eir] tight, smooth flesh, working down [benoit eir] washboard stomach until they reach [benoit eir] long johns.  You slowly unbuckle them and let them fall, releasing [benoit eir] long, thin erection.  With one hand you circle the base gently; even touching this least sensitive part of [benoit eir] dick makes [benoit em] grunt with need, the thump of [benoit eir] heart reverberating through [benoit eir] scales, and [benoit ey] involuntarily thrusts forwards, trying to get more of your hand upon [benoit em].  Again, you tell [benoit em] to be still.  You continue to almost-masturbate [benoit em], your one hand rubbing the very base of [benoit eir] cock and the slit from which it thrusts, whilst with the other you reach down and touch your own slickening [vagina].  You moan exaggeratedly as you dip first one finger and then two into your honey pot, gently frigging your [clit] until you are in full spate, dripping your fluids onto the packed earth beneath you.  [benoit name] is clenching [benoit eir] pointed teeth, trembling slightly like a pipe about to burst, as you lift your coated fingers up and smear your essence over [benoit eir] incredibly receptive nostrils.  [benoit Eir] tail thrashes fitfully as you continue to torment [benoit eir] dick, just barely touching [benoit eir] purple tip before returning to [benoit eir] base.  All [benoit ey] can smell is your own arousal as you begin to talk huskily, saying you've been a naughty girl playing in the mountains, you've teased and mocked and run away from every creature you've found but now a big bad basilisk has got you cornered, and what is the big bad basilisk going to do now it's got this naughty girl all to itself...?

Benoit surges forward, grasps you by the [butt] and pinions you to the wall.  Your laughs turn to gasps as [benoit ey] lifts your teasing hands upwards, pinning them out of the way with the mass of [benoit eir] body and with an almost pained growl, thrusts himself straight into your moist twat.  You can only clutch at [benoit eir] back as [benoit ey] begins to fuck you with complete abandon, smacking your back into the wall of the wagon and levering your [hips] upwards with each thrust.  [benoit Ey] is clumsy with lust as well as blind, uncaring of anything but the need to clench your body and hilt himself in your depths, unable to take hold of himself with your pussy juices coating [benoit eir] nose and burning an unstoppable path to [benoit eir] brain.  [benoit Eir] pheromone-driven callousness and the discomfort of the wood rubbing against your back and butt augments the roughness of the fuck and you find yourself getting carried along with it, wrapping your thighs around the basilisk's thin waist and clenching [benoit em] deeper into you, delighting in [benoit eir] firm, dense mass pounding into you.  Your [vagina] dribbles juices around [benoit eir] impatient, straining dick, practically foaming as [benoit eir] smooth length rubs forcefully all along your sensitive tunnel.

The rough sex knocks the breath and sense out of you and you are dizzy with it by the time you reach your high, gasping and making guttural noises as [benoit name]'s thumping makes your pussy clench and spasm around [benoit em].  [benoit Ey] joins in with a thick, breathless growl, and you feel surge after surge of cum flood your depths with warmth.  After you have finished thrashing against each other, you stay still, gathering your breath on each other.  It takes you a while to realize [benoit ey] hasn't gone soft, that [benoit eir] prick is still embedded firmly within you; your mixed fluids are dripping down your thighs and your musk is still in the air.  [benoit Ey] grins at you and gives you a tiny thrust, making you bite your lip; ejaculating seems to have only taken the slightest edge off the rut you've induced in [benoit em].  "*You did not sink you would get away zat easily, did you?*" [benoit ey] growls softly.

He pulls out of you, trailing threads of semen as [benoit ey] goes, before slowly turning you around, painstakingly feeling around for a clear space with [benoit eir] feet, and then putting you down, gently but firmly positioning you on your hands and [if (isBiped())]knees[else]lower body[/if].  [benoit Eir] hands descend upon your [butt]; grinning, you poke it outwards invitingly, sighing with affected frustration as the blind basilisk painstakingly lines up [benoit eir] next shot with your drooling, sticky sex.

When [benoit ey] slides into you [benoit ey] does so with virtually no resistance whatsoever; the two of you have turned your pussy into an inviting, gooey sleeve.  [if ((vaginalCapacity() < 30))]You don't mind; your tight sex is a perfect fit for [benoit eir] smooth, thin dick, and you work with [benoit em] as [benoit ey] thrusts, pulling and pushing your walls in time with [benoit eir] length, your lubrication allowing [benoit em] to quickly increase the tempo until the two of you are once again bucking against each other gleefully, your fluids spattering against each other.[else]Although [benoit ey] is long, [benoit ey] barely even touches the sides of your encompassing twat.  The sensation isn't great for you until [benoit ey] really starts to go to town, ramming into you with all [benoit ey]'s got, beating a wet staccato against your [butt].  You send a hand roaming back around and begin to finger your [clit] as [benoit ey] sheaths himself in you, [benoit eir] fluids running down your fingers as you work your slick, bulging pleasure button with increasing delight.[/if][do fx cuntChange(10, true, true, false)]  The difference in the position makes [benoit eir] dick bend into you at an angle, stroking a neglected spot which soon has you gasping with need.  [benoit name] is not as maddened as [benoit ey] was the first time, and [benoit ey] has the composure to draw himself out; [benoit ey] slows himself down and then back up again, fucking you magisterially, withdrawing himself almost completely before slamming firmly back in, stopping whilst hilted in you until you beg and moan for [benoit em] to continue.  You give yourself up to the dominant rut you've awoken in [benoit em], thrusting back into [benoit em] as you are fucked up to a second ecstatic height and then a third; everything disappearing underneath a timeless red haze, of being on your hands and knees with your [butt] in the air and being given what a female animal needs.

When [benoit name] finally cums [benoit ey] sounds almost pained; [benoit eir] aching cock delivers another load into your already packed womb, semen dribbling and spurting onto the floor.  You work [benoit eir] dick for as long as you can until it finally droops out of your abused cunt.  Finally you crawl into a sitting position and cuddle into the basilisk, who pools onto the floor and responds tentatively.

"*Zat was... wow,*" [benoit ey] manages.  With [benoit eir] dick wrung of every last drop of [benoit eir] seed you can see [benoit ey] is returning to himself, and [benoit eir] hand on your shoulder is cautious.  "*Was zat... alright for you?  I do not know if... I get zese smells in my 'ead and zen...*"  You answer [benoit em] by kissing [benoit em] on the cheek and saying with teasing huskiness that it was good, but perhaps next time [benoit ey] shouldn't hold back so much.  [benoit Ey] grins at this.  You spend a bit more time cuddling whilst recovering from the intense fuck, before finally clambering to your feet.  Your final act before dressing and taking your leave is to dip a lazy finger into your cunt and faintly brush your scent across [benoit name]'s nose again, telling [benoit em] you expect [benoit em] to be ready and primed the next time this naughty girl pays a visit.  [benoit Ey] doesn't respond - maybe [benoit ey] is still privately ashamed about losing [benoit eir] cool over you - but you can tell by the lines of [benoit eir] face and the way [benoit eir] head moves unconsciously to follow your path out of [benoit eir] shop that [benoit em] not being aroused by you isn't something you're ever going to have to worry about.[/if][do flag BENOIT_TIMES_SEXED_FEMPCS += 1][do fx sexReward("cum", "Vaginal")][if (((player.pregnancyType == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Type == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][if (((((((player.inHeat || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) || perk.HarpyWomb) || perk.Oviposition) || perk.BasiliskWomb) && ((canGetPregnant() || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))))][if ((perk.BasiliskWomb && (flag.BENOIT_TESTED_BASILISK_WOMB == 1)))][if ((canGetPregnant() || (((player.pregnancyType != "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type != "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()")))))][do fx knockUp("PREGNANCY_BENOIT", "INCUBATION_BASILISK")][/if][if (((player.pregnancyIncubation > 0) && (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Incubation > 0) && (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation, 1)][/if][else][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BASILISK", "INCUBATION_BASILISK")][/if][/if][/if][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 2)))]

<<<SCENE>>>
---
id: "benoit.repeat_benoit_fuck_take_charge"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1081"
todo: 2
---
[if (isTaur())]

For the moment you don't do anything; you simply stand back and let [benoit eir] hands slowly move across your frame.  One of [benoit eir] hands comes to rest upon your [nipple]; as [benoit ey] gently teases and kneads the soft, sensitive flesh [benoit eir] other hand drift downwards, across your belly, then slowly back along your vast equine frame.  Although [benoit ey] is familiar with your frame by now [benoit name] never seems to stop being enthralled by your body; there is an unconscious frown of concentration on [benoit eir] face as [benoit eir] smooth hands move across your warm skin, as if [benoit ey] were mapping you in [benoit eir] mind's eye.[if (isTaur())]

[benoit Eir] hands travel downwards until, with a small grin, [benoit ey] finds what [benoit ey] knows is there.  [benoit Ey] wraps [benoit eir] dry, smooth grasp around your semi-erect cock and moves it up and down, rubbing and coiling you until you are straining.  You close your eyes and sigh, enjoying the masterful treatment that both of you can only feel, not see.[/if]

[benoit Eir] hands trail upwards, moving over your bestial behind, exploring your soft flesh until [benoit ey] touches your lips.  You close your eyes and sigh as [benoit ey] slowly parts them with [benoit eir] smooth fingers and slides into your [vagina].  Although [benoit eir] breath is becoming increasingly heavy [benoit ey] also seems genuinely curious about you; with surprising gentleness [benoit eir] fingers travel over and around your moistening sex, exploring your every fold, working deeper and deeper as [benoit ey] does.  You let [benoit em] know what pleases you by sighing when [benoit ey] touches a sweet spot, moving deliberately with [benoit eir] finger's motions so [benoit ey] may give them better attention.  [benoit Ey] soon finds your [clit], beginning to bulge with need; slowly [benoit ey] circles it and then flicks at it, gently frigging you.[if (player.inHeat)]  By now your vagina is practically gushing, your bodies' own deep seated pheromone need stoked to blazing heights by the basilisk's gentle, painstaking exploration of your body.  You cannot stop thrusting yourself against [benoit eir] soaked hand, announcing how badly you want this with heavy moans.[/if]

The scent of your arousal is in the air and as [benoit name] breathes it in [benoit eir] own breath comes heavier.  [benoit Eir] erection bulges in [benoit eir] long johns and you decide it's time for you to take charge; you back up, butting [benoit em] insistently with your powerful body until you have [benoit em] pinned against a space upon the opposite wall.  You watch [benoit em] over your shoulder as [benoit ey] unbuckles himself and lets [benoit eir] trousers fall.  Stoked by the pheromones simmering off your body, [benoit eir] long, thin purple erection is straining and [benoit ey] arches [benoit eir] back and opens [benoit eir] mouth as you flare your [butt] and press yourself against it.  You know just from looking at [benoit eir] intense arousal you're going to have to go slow to stop [benoit em] from shooting [benoit eir] bolt straight away; with a wicked smile your partner can't see, you suppose such is your effect on [benoit em] it may not even matter if [benoit ey] does.  Still, as [benoit ey] lays [benoit eir] hands upon your flanks, and with a sigh you lead back and slowly slide [benoit eir] length into your moistened [vagina], it is as gently as you can.

Benoit's dick is incredibly smooth and you move down onto it with incredible, slick ease.  Rather than burying yourself onto it straight away you stop with only a third of it in your wet depths and slowly bring it out of you, dipping yourself slowly.  You stop with [benoit eir] sensitive head just inside and work your [hips] around deliberately, sighing as it rotates slowly around your slick walls.  [benoit name] moans dryly and you feel [benoit eir] body tense; immediately you stop your movements and wait, only gradually beginning to gyrate and thrust again when [benoit ey] has calmed down.  You slide more of [benoit em] into you when you bend forwards again, this time leaving only [benoit eir] base outside of you; you sigh as you feel [benoit em] creeping further into your moist depths.  [benoit Ey] makes a bestial noise and tries to thrust himself into you and upon you; tutting mockingly, you pull yourself away from [benoit em] and stop moving until, with what is evidently a huge force of will, the basilisk calms himself, backs himself against the wall and allows you to work [benoit em].

[if ((vaginalCapacity() < 30))]You slide back down onto [benoit em], cooing this time as you feel [benoit em] bottom out with several inches of [benoit em] still outside of you.  [benoit Eir] thin, long length could not be more perfect for your tight sex; [benoit ey] rubs your walls up and down as you dreamily thrust in and out of [benoit eir] body, sending waves of pleasure flowing through you.[else]You slide back down onto [benoit em], cooing this time as your groin meets [benoit eir] muscular thighs with a wet kiss, your sex swallowing [benoit eir] cock whole.  You begin to ride [benoit em] hard and slow, bending [benoit eir] cock upwards to push at your sensitive walls, waves of pleasure starting to flow through you.[/if]

You keep at this slow ride for what feels like hours, stopping and starting, pulling and pushing deliberately to keep the basilisk you have backed into a corner under your control.  The pace of the fuck is clearly agonising for [benoit name]; [benoit ey] pants, tenses and gasps to the wet movement of your [vagina], [benoit eir] face and chest red with extreme arousal, but [benoit ey] lets you stay in control, eventually unable to do anything but lie back and let you have your way with [benoit em].[do fx cuntChange(14, true, true, false)][if ((lactationQ() >= 50))]  The slow, sensual sex is enough for you to begin to bead milk from your sensitive [nipples]; you moan as the flow intensifies until you are instinctively kneading your [chest], spurting your sweet, warm fluids onto the floor.  [benoit name] starts in genuine amazement at the sound.  "Mammals are so damn weird," [benoit ey] mutters, making you giggle.[/if]

Your lust ratchets up as [benoit eir] warm hands continue to move over your behind, and at last losing your discipline you begin to thrust into [benoit em] with abandon, eager now for your peak.  [benoit name] pants as you really begin to fuck [benoit em] and thrusts with you; the wetness of your arousal spatters against [benoit eir] thighs as your body slaps into the basilisk's tight muscles.  [benoit Ey] makes a harsh, bestial noise when [benoit ey] cums; [benoit eir] blind eyes roll as [benoit ey] clutches your back and shoots surge after surge of cum into your churning depths.  The warmth of [benoit eir] jizz and [benoit eir] helpless bucking thrust you to your own orgasm; irrepressible pulses of pleasure overwhelm your mind and you can do nothing for long minutes except cry and squeal against the basilisk, clutching [benoit em] back as you work [benoit eir] dick for every last drop.[if (hasCock())]  [EachCock] thickens and spurts in sympathy to your female high, spattering the floor with white paint.[/if]

You puddle onto the packed earth floor and cuddle for a while, holding each other as you bask in the afterglow, silently listening to the far away bustle and clatter of the carnival.

"I am not really sure what I did to deserve you," says [benoit name] eventually, [benoit eir] voice barely above a raspy murmur in [benoit eir] throat.  You give [benoit em] a playful dig in the ribs and say you're only in it for the counter sceptic.  [benoit Ey] grins and the two of you get up, get dressed, and go your separate ways.[else]For the moment you don't do anything; you simply stand back and let [benoit eir] hands slowly move across your frame.  One of [benoit eir] hands comes to rest upon your [nipple]; as [benoit ey] gently teases and kneads the soft, sensitive flesh [benoit eir] other hand drift downwards, across your belly, around over the crack of your [butt] then down to cup your behind.  Although [benoit ey] is familiar with your frame by now [benoit name] never seems to stop being enthralled by your body; there is an unconscious frown of concentration on [benoit eir] face as [benoit eir] smooth hands move across your warm skin, as if [benoit ey] were mapping you in [benoit eir] mind's eye.[if (hasCock())]

[benoit Eir] hands travel downwards until, with a small grin, [benoit ey] finds what [benoit ey] knows is there.  [benoit Ey] wraps [benoit eir] dry, smooth grasp around your semi-erect cock and moves it up and down, rubbing and coiling you until you are straining.  You decide it's time to do some feeling yourself; you grasp and pinch at [benoit eir] tight, supple behind through [benoit eir] trousers, making [benoit em] gasp as you move into [benoit em].[/if][benoit Eir] hands trail further down, moving into your inner thighs, exploring your soft flesh until [benoit ey] touches your lips.  You close your eyes and sigh as [benoit ey] slowly parts them with [benoit eir] smooth fingers and slides into your [vagina].  Although [benoit eir] breath is becoming increasingly heavy [benoit ey] also seems genuinely curious about you; with surprising gentleness [benoit eir] fingers travel over and around your moistening sex, exploring your every fold, working deeper and deeper as [benoit ey] does.  You let [benoit em] know what pleases you by sighing when [benoit ey] touches a sweet spot, moving deliberately with [benoit eir] finger's motions so [benoit ey] may give them better attention.  [benoit Ey] soon finds your [clit], beginning to bulge with need; slowly [benoit ey] circles it and then flicks at it, gently frigging you.[if (player.inHeat)]  By now your vagina is practically gushing, your body's own deep-seated pheromone need stoked to blazing heights by the basilisk's gentle, painstaking exploration.  You cannot stop yourself thrusting against [benoit eir] soaked hand, announcing how badly you want this with heavy moans.[/if]

The scent of your arousal is in the air and as [benoit name] inhales it, [benoit eir] own breath comes heavier.  [benoit Eir] erection bulges in [benoit eir] long johns and you decide it's time for you to take charge; you push [benoit em] against the wall, unbuckle [benoit em] and let [benoit eir] trousers fall.  Stoked by the pheromones simmering off your body, [benoit eir] long, thin, purple erection is straining and [benoit ey] arches [benoit eir] back and opens [benoit eir] mouth as you lay a hand on it.  You know just from looking at [benoit eir] straining prick you're going to have to go slow for [benoit em] not to shoot [benoit eir] bolt straight away; with a wicked smile your partner can't see, you suppose that such is your body's effect on [benoit em] it may not even matter if [benoit ey] does.  Still, as you once again lay [benoit eir] hands upon you, brace [benoit em] against the wall and, with a sigh, slowly slide [benoit eir] length into your moistened [vagina], it is as gently as your eagerness can stand.[do fx cuntChange(10, true, true, false)]

Benoit's dick is incredibly smooth and you move down onto it with slick ease.  Rather than burying yourself onto it straight away, you stop with only a third of it in your wet depths and bring it out of you, dipping yourself slowly.  You stop with [benoit eir] sensitive head just inside and work your [hips] around deliberately, sighing as it rotates around your slick walls.  [benoit name] moans and you feel [benoit eir] body tense; immediately you halt your movements and wait, only gradually beginning to gyrate and thrust again when [benoit ey] has calmed down.  You slide more inside when you bend forwards again, this time leaving only [benoit eir] base outside of you; a sigh rolls from you as you feel [benoit em] creeping further into your moist depths.  [benoit Ey] makes a bestial noise and tries to thrust himself into you and upon you; tutting mockingly, you pull yourself away from [benoit em] and stop moving until, with what is evidently a huge force of will, the basilisk calms himself, backs himself against the wall and allows you to work [benoit em].[if ((vaginalCapacity() < 30))]

You slide back down onto [benoit em], cooing this time as you feel [benoit em] bottom out with several inches still outside.  [benoit Eir] thin member could not be more perfect for your tight sex; [benoit ey] rubs your walls up and down as you dreamily thrust in and out of [benoit eir] body, sending waves of pleasure washing through you.[else]

You slide back down onto [benoit em], cooing this time as your groin meets [benoit eir] muscled thighs with a wet kiss, your sex swallowing [benoit eir] cock whole.  You begin to ride [benoit em] hard and slow, bending [benoit eir] cock upwards to push at your sensitive walls, waves of pleasure starting to wash through you.[/if]

You keep at this for what feels like hours, stopping and starting, pulling and pushing deliberately to keep the basilisk you have backed into a corner under your control.  The pace of the fuck is clearly agonising for [benoit name]; [benoit ey] pants, tenses and gasps to the wet movement of your [vagina], [benoit eir] face and chest heaving with extreme arousal, but [benoit ey] lets you stay in command, eventually giving up on anything but lying back and letting you have your way with [benoit em].  To give [benoit em] something to do, you grab [benoit eir] hands and lay them upon your [chest]; after exploring your flesh for a time, [benoit ey] finds your [nipple]s and begins to knead them, placing each nub between two fingers and rubbing them insistently.[if ((lactationQ() > 100))]  You moan as your breasts reward [benoit eir] attention with spurts of milk; [benoit ey] starts in genuine amazement when they [if (!(isTaur()))]hit [benoit em] in the face[else]trickle over [benoit eir] fingers[/if].  "*Mammals are so damn weird,*" [benoit ey] mutters, making you giggle.[/if]

Your lust ratchets up as [benoit eir] warm hands continue to move, and at last losing your discipline you thrust into [benoit em] with abandon, eager now for your peak.  [benoit name] pants as you really begin to fuck [benoit em] and begins to thrust with you; you clutch [benoit eir] neck and bite into [benoit eir] shoulder as you pound into each other, the wetness of your arousal spattering against [benoit eir] thighs as your body slaps into the basilisk's tight muscles.  [benoit Ey] makes a harsh, bestial noise when [benoit ey] cums; [benoit eir] blind eyes roll as [benoit ey] clutches your back and shoots surge after surge of cum into your churning depths.  The warmth of [benoit eir] jizz and [benoit eir] helpless bucking thrust you to your own orgasm; irrepressible pulses of pleasure overwhelm your mind and you can do nothing for long minutes except cry and squeal on top of the basilisk, clutching [benoit em] back as you work [benoit eir] dick for every last drop of cum.[if (hasCock())][if (!(isTaur()))]  Stuck between your two burning bodies, y[else]Y[/if]our [cock] spurts in sympathy to your female high, soaking [if (!(isTaur()))]both of you[else]the dry dirt[/if] with white.[/if]

You puddle onto the packed earth floor and cuddle for a while, holding each other as you bask in the afterglow, silently listening to the far away bustle and clatter of the carnival.

"*I am not really sure what I did to deserve you,*" says [benoit name] eventually, [benoit eir] voice barely above a raspy murmur in [benoit eir] throat.  You give [benoit em] a playful dig in the ribs and say you're only in it for the counter sceptic.  [benoit Ey] grins and the two of you get up, get dressed, and go your separate ways.[/if][do fx sexReward("cum", "Vaginal")][if (((player.pregnancyType == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Type == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][if (((((((player.inHeat || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) || perk.HarpyWomb) || perk.Oviposition) || perk.BasiliskWomb) && ((canGetPregnant() || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))))][if ((perk.BasiliskWomb && (flag.BENOIT_TESTED_BASILISK_WOMB == 1)))][if ((canGetPregnant() || (((player.pregnancyType != "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type != "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()")))))][do fx knockUp("PREGNANCY_BENOIT", "INCUBATION_BASILISK")][/if][if (((player.pregnancyIncubation > 0) && (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Incubation > 0) && (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation, 1)][/if][else][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BASILISK", "INCUBATION_BASILISK")][/if][/if][/if][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 2)))][do flag BENOIT_TIMES_SEXED_FEMPCS += 1]

<<<SCENE>>>
---
id: "benoit.try_to_convert_to_bassy_womb"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1164"
todo: 0
---
[if (!(((item.OVIELIX && item.REPTLUM) && item.GOB_ALE)))]You don't have the necessary ingredients to attempt this yet.  You recall [benoit name] mentioning that you would need Reptilum, two Ovi Elixirs, and Goblin Ale.[do goto benoit.benoit_intro][else][do fx consumeItem("OVIELIX", 2)][do fx consumeItem("REPTLUM")][do fx consumeItem("GOB_ALE")]You ferret out the ingredients you have collected and begin to bang them onto the counter in front of [benoit name], telling [benoit em] that you've got what [benoit ey] needs.  Pierre barks excitedly at the noise.

"*And what is zat?*" the basilisk says, bewildered. You explain you can whip something up which will give you a basilisk womb - and hence, female basilisk kids.  [benoit name] opens [benoit eir] mouth then closes it again; it takes [benoit em] a while to properly compute these words.  "*But... but zat is completely impossible, [name]!*" [benoit ey] says eventually, wringing [benoit eir] hands.  "*'Ow do you know you won't just poison yourself?  Or, or turn yourself into a newt or somesing?  Please... don't 'urt... I should never 'ave said...*"  [benoit Ey] lapses into silence as you grab a pewter bowl from a nearby shelf and a wooden spoon from a container full of old utensils, and begin to mix the various ingredients together.  You pour the ovi-elixers into the goblin ale, beating them together until a fairly unpleasant sulfuric smell fills the close market stall.  Carefully you dribble the reptilum in whilst continuing to stir, until the smell changes to that of cooking sherry.  You frown at the mixture.  It feels like it's missing something...  Casually, you ask [benoit name] to open [benoit eir] hand to you, whilst plucking a kitchen knife from the utensil container.  [benoit Ey] barks in pain as you run the blade across [benoit eir] palm and then hold [benoit eir] hand firmly over the bowl.  Drops of dark red blossom into the mixture, and as you carefully stir the potion turns a green-grey color: the color of [benoit name]'s scales.

"*You 'ave been in ze sun too long [name],*" says the basilisk harshly, clutching [benoit eir] hand. "*Go 'ave a lie down and zen resink drinking whatever it is you 'ave just concocted.  I never asked for you to try zis.*" You feel a moment of doubt... but no, you've poured good ingredients into this and you sure as hell aren't going to wimp out now.  You give [benoit name]'s uninjured hand a reassuring squeeze and say with as much confidence as you can muster that you know what you're doing.  With that, you cup the bowl, and with only a moment's hesitation, drink deeply.

The mixture has a lingering bite of mint overlaying the all-consuming burn of alcohol; you are reminded vaguely of the sticky liqueurs that populated the recesses of cupboards back home.  You smack your lips and plonk the bowl back down with deliberate loudness after you have finished; [benoit name] clutches the counter tensely as you wait.  You haven't died straight away, so that's a positive... an immense gurgle comes from your belly and you double over as your insides shift and the contents of your gut churn.  The sensation is not painful exactly but you feel like you've lost all control of your insides; you clutch your sides and try to breathe levelly as your stomach turns upside down and makes a sound like trapped gas.  Eventually you feel something like a bubble form just below your gut; slowly your insides settle as the bubble grows larger and larger, until the sensation slowly fades.  Cautiously you walk back and forth a few times, before poking your tummy.[if ((perk.Oviposition < 0))]  You feel slightly bloated, but otherwise fine; you sense that you can lay eggs of your own volition now.[else]You feel slightly bloated, but otherwise fine; you sense that were you to get impregnated by basilisk seed, the eggs you produce would be pure basilisk.[/if]

"*[name]?*" says [benoit name] nervously.  "*Are you all right?  Shall I call ze sawbones? I will call ze sawbones.  'E is mostly good at taking people apart and putting zem back togezzer again, but I am sure 'e can give you a good purgative if we rush...*"  You toy with the idea of staging a dramatic allergic reaction, but deciding not to fray [benoit eir] nerves any further you tell [benoit em] you feel absolutely fine.  Indeed, stroking your belly, you are almost certain that it worked.

"*Really?*"  The basilisk is off [benoit eir] feet and around the counter faster than you gave [benoit em] credit for.  "*You are not just high from ze goblin ale?*"  [benoit Ey] holds you around the waist and breathes you in slowly.  "*You... you are not joking.*"  [benoit Ey] sounds shell-shocked.  "*You really did it.  You... really did mean to do zis.*"[do flag BENOIT_TESTED_BASILISK_WOMB = 0.5][if ((player.lust >= 33))]  You grin and say you're not sure it worked, but you suppose there's only one real way of finding out...[if (((player.tallness <= 78) && !(isTaur())))]  The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and hoists you over [benoit eir] shoulder.  You squeal in mock terror as [benoit ey] hauls you as fast as [benoit ey] can into the back room, knocking over half [benoit eir] stock as [benoit ey] does.[else]  The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and frenetically attempts to hoist you over [benoit eir] shoulder.  You are far too big for [benoit em] though; after several valiant attempts, [benoit ey] collapses against a shelf.  Laughing, you pick the stricken, panting reptile up, hoist [benoit em] over your own shoulder, and navigate a path into the back room.[/if][do goto @ext:createCallBackFunction(suggestSexAfterBasiWombed, false)][else]  You grin and say you're not even sure it worked... but you'll be back at some point to try it out, and [benoit ey]'d better be ready for when you do.  You gently pry yourself out of [benoit eir] grip and leave as deliberately as you can, aware of the beguiling, invisible scent you are leaving for the stunned, silent basilisk to simmer in.[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "benoit.suggest_sex_after_basi_wombed"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1209"
todo: 2
---
You smile coquettishly and ask if [benoit ey]'s interested in taking your new body for a... test drive.  [if (((player.tallness <= 78) && !(isTaur())))]The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and hoists you over [benoit eir] shoulder.  You squeal in mock terror as [benoit ey] hauls you as fast as [benoit ey] can into the back room, knocking over half [benoit eir] stock as [benoit ey] does.[else]The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and frenetically attempts to hoist you over [benoit eir] shoulder.  You are far too big for [benoit em] though; after several valiant attempts, [benoit ey] collapses against a shelf.  Laughing, you pick the stricken, panting reptile up, hoist [benoit em] over your own shoulder, and navigate a path into the back room.[/if]

[if (!(isTaur()))][if ((player.tallness > 78))]You haul your lizard boy into the cramped space of the backroom before gently setting [benoit em] down.  Now that your gut has settled you feel imbued with an odd, ripe sensation; your belly bulges ever-so-slightly with unfertilized eggs and you feel red, soft and ready.  You begin to disrobe eagerly; having recovered himself slightly, [benoit name] shrugs out of [benoit eir] trousers, reaching out to you before stopping.  Grinning kindly at the emasculated basilisk, you lower yourself onto the floor, spread your [hips] casually and then ask if [benoit ey] see... smells anything interesting.[else][benoit name] staggers into the back room, bumping into several things as [benoit ey] sets you down, thankfully onto a clear space on the ground.  [benoit Ey] leans into you, [benoit eir] weight pushing you onto the ground, hands flying over your [armor], fumbling off clasps and belts when [benoit ey] finds them.  Now that your gut has settled you feel imbued with an odd, ripe sensation; your belly bulges ever-so-slightly with unfertilized eggs and you feel red, soft and ready.  You work with [benoit em], wriggling out of your clothes and ripping [benoit eir] own trousers off, spreading your [hips] eagerly as [benoit eir] long, smooth prick springs to attention.[/if]

The basilisk needs no further invitation.  In a moment [benoit ey] is upon you, [benoit eir] tight, muscled chest pressed against your [chest], [benoit eir] flat stomach rubbing over your own fertile belly and the head of [benoit eir] dick pushed against your moist lips.[if (hasCock())]  [benoit Ey] deliberately rubs himself up and down your body, and the [cock] trapped between your warm bodies quickly hardens against the warm, smooth friction.[/if]  Despite [benoit eir] blindness, [benoit ey] slides straight into your moist depths, making you coo as [benoit eir] hard, smooth spur glides across your sensitive walls, slowly bringing himself out before thrusting himself in again, working more and more of [benoit eir] length into you.  Never quite able to control himself around your body, it's obvious in the strain in [benoit eir] face and the raggedness of [benoit eir] breath against your skin that [benoit ey] is exercising every restraint [benoit ey] has not to fuck you into the ground; [benoit ey] pushes [benoit eir] dick upwards with each return thrust to bump deliberately against your [clit], sending irresistible spasms of pleasure chiming through you.  Pushed inexorably upwards you curl an arm around [benoit eir] neck, kiss [benoit eir] nose and grit your teeth, then whisper into [benoit eir] ear to stop holding back.  [benoit name] pauses for a moment to gather [benoit eir] breath, hilted entirely in your wet cunt, then hooks [benoit eir] hips around yours, entrapping you around [benoit eir] body, before beginning to fuck your softened, ripe body like a jackhammer.  [benoit Ey] pounds into you with everything [benoit ey]'s got, clenching you as your gushing [vagina] deliriously spatters fluids across your entwined bodies.  Lost in rut now, [benoit name] licks your face with [benoit eir] long tongue, the soft, sticky pressure against your reddened cheeks only seeming to make the contrasting sensation of [benoit eir] long prick taking you deep even more overwhelming.[do fx cuntChange(14, true, true, false)]

You cannot stop yourself from screaming as your orgasm hits, your pussy clenching and wringing [benoit name]'s smooth dick as [benoit ey] continues to slam himself into you until [benoit ey] can take your milking no longer and cums in sympathy, clutching you as [benoit ey] fountains thick, warm cum into your fertile depths.  Having your lower body held in place like this makes your orgasm all the more overpowering; you wriggle futilely against the basilisk's strong legs, unable to thrash away the unbearable pleasure.

After minutes of being locked in orgasm together, you finally ride the last of it out.  You stay entwined for the moment, your hands roaming over each other as you enjoy the afterglow.

"*Do you sink it will really work?*" says [benoit name] eventually, [benoit eir] voice so low it is barely above a murmur.  "*What if I can only give you males?*"  The thought has already occurred to you, but right now you are feeling in a playful mood.  [benoit Eir] dick is still inside you and has barely softened, despite the volume of cum it is plugging into you; grinning, you push into [benoit eir] chest and slide your legs over [benoit em] until you are on top of [benoit em].  You very slowly work your hips in a circular motion, back and forth, deliberately working the cock wedged inside of you until it starts to inexorably harden again; [benoit name] closes [benoit eir] eyes and grunts as you abuse [benoit eir] aching sex.  Not willing to let [benoit em] simply sit back and take it, you slide your grip around [benoit eir] wrists and silently place them on your [nipples].  [benoit Ey] dumbly gets to work, gingerly moving [benoit eir] hands, [benoit eir] fingers pressing deep into your flesh.  As [benoit ey] brushes and squeezes you softly tell [benoit em] that whether or not you are able to give birth to female basilisks, [benoit ey]'s the father to your children now, and that mommy needs - you thrust your hips as far as you can, bending [benoit eir] dick backwards to make your point - service.  Lots and lots of service.  Driven by your words and your merciless sex, [benoit name] closes [benoit eir] eyes, squeezes your nipples between [benoit eir] fingers and helplessly orgasms a second time, spurting one or two more gobs of cum into you before [benoit eir] cock flexes fruitlessly against your sopping walls.

Having milked your stud entirely dry, you dismount, clean yourself up and get dressed.  Before you can leave, [benoit name] feels around and pulls you into a tight hug.

"*Bring ze eggs 'ere,*" [benoit ey] says huskily.  "*'Owever zey turn out, I would be honored to raise ze shildren of such a woman as you.*"  You give [benoit em] a playful punch and say [benoit ey] may regret those words when [benoit ey]'s got a dozen tiny, scaly yous tearing up [benoit eir] shop.  You part and take your leave, [benoit eir] hoarse, slightly scared laughter in your ears.[else]You haul your lizard boy into the cramped space of the backroom before gently setting [benoit em] down.  Now that your gut has settled, you feel imbued with an odd, ripe sensation; your horse belly bulges ever so slightly with unfertilized eggs and you feel red, soft and ready.  You begin to shrug your clothes off eagerly; having recovered himself slightly [benoit name] shrugs out of [benoit eir] trousers, reaching out to you before stopping, blushing furiously.  Grinning kindly at the emasculated basilisk, you lower yourself onto the floor, flare your [hips] casually and then ask if [benoit ey] see... smells anything interesting.

The basilisk needs no further invitation.  In a moment [benoit ey] is upon you, [benoit eir] tight, muscled chest is pressed against your [ass], [benoit eir] hands moving over your own fertile belly and the head of [benoit eir] dick pushed against your moist [vagina].[if (hasCock())]  [benoit Ey] deliberately moves [benoit eir] hand over [oneCock] before trapping it in [benoit eir] warm grasp.   It quickly hardens against [benoit eir] warm, smooth friction.[/if]  Used to your body now despite [benoit eir] blindness, [benoit ey] slides straight into your moist depths, making you coo as [benoit eir] hard, smooth spur glides across your sensitive walls, slowly bringing himself out before thrusting himself in again, working more and more of [benoit eir] long length into you.   Never quite able to control himself around your body, it's obvious in the strain of the muscles pressed against you and the raggedness of [benoit eir] breath upon your skin that [benoit ey] is exercising every restraint [benoit ey] has not to fuck you into the ground; [benoit ey] pushes [benoit eir] dick downwards with each return thrust to bump deliberately against your [clit], sending irresistible spasms of pleasure chiming through you.  You slowly move forwards until your arms are braced against the wall, before gritting over your shoulder to [benoit em] to stop holding back.  [benoit name] pauses for a moment to gather [benoit eir] breath, hilted entirely in your wet cunt, then hooks [benoit eir] strong arms around your back end, entrapping you around [benoit eir] body, before beginning to fuck your softened, ripe body like a jackhammer.  [benoit Ey] pounds into you with everything [benoit ey]'s got, clenching you as your gushing [vagina] deliriously spatters fluids across your entwined bodies.[do fx cuntChange(14, true, true, false)]

You cannot stop yourself from screaming as your orgasm hits, your pussy clenching and wringing [benoit name]'s smooth dick as [benoit ey] continues to slam himself into you until [benoit ey] cannot take your milking any longer and cums in sympathy, clutching you as [benoit ey] fountains thick, warm cum into your fertile depths.  Having your lower body held in place like this makes your orgasm all the more overpowering; you wriggle futilely against the basilisk's strong legs, unable to thrash away the unbearable pleasure.

After what seems like hours of being locked in orgasm together, you finally ride the last of it out.  You stay entwined for the moment, your hands roaming over each other as you enjoy the afterglow.

"Do you sink it will really work?" says [benoit name] eventually, [benoit eir] voice so low it is barely above a murmur. "What if I can only give you males?"  The thought has already occurred to you, but you are feeling in a playful mood.  [benoit Eir] dick is still inside you and has barely softened, despite the volume of cum it is plugging into you; grinning, you push backwards, sitting yourself down so that [benoit ey] is trapped under your bestial weight.  You look over your shoulder and lock eyes with [benoit em] as you very slowly work your powerful hips in a circular motion, back and forth, deliberately working the cock wedged inside of you until it starts to inexorably harden again; [benoit name] closes [benoit eir] eyes and grunts as you abuse [benoit eir] aching sex.  You softly tell [benoit em] as you wring [benoit em] that whether or not you are able to give birth to female basilisks, [benoit ey]'s the father to your children now and that mommy needs- you thrust your hips as far forwards as you can, bending [benoit eir] dick backwards to make your point - service.  Lots and lots of service.  Driven by your words and your merciless sex, [benoit name] closes [benoit eir] eyes, clutches your flanks and helplessly orgasms a second time, spurting one or two more gobs of cum into you before [benoit eir] cock flexes fruitlessly against your sopping walls.

Having milked your stud entirely dry, you get to your hooves, clean yourself up and get dressed.  Before you can leave, [benoit name] feels around and pulls your upper half into a tight hug.

"Bring ze eggs ere," [benoit ey] says huskily.  "Owever zey turn out, I would be honored to raise ze shildren of such a woman as you."  You give [benoit em] a playful punch and say [benoit ey] may regret those words when [benoit ey]'s got a dozen tiny scaly yous tearing up [benoit eir] shop.  You part and take your leave, [benoit eir] hoarse, slightly scared laughter in your ears.[/if][do flag BENOIT_TESTED_BASILISK_WOMB = 1][if (((player.pregnancyType == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Type == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][if (((((((player.inHeat || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) || perk.HarpyWomb) || perk.Oviposition) || perk.BasiliskWomb) && ((canGetPregnant() || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))))][if ((perk.BasiliskWomb && (flag.BENOIT_TESTED_BASILISK_WOMB == 1)))][if ((canGetPregnant() || (((player.pregnancyType != "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type != "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()")))))][do fx knockUp("PREGNANCY_BENOIT", "INCUBATION_BASILISK")][/if][if (((player.pregnancyIncubation > 0) && (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Incubation > 0) && (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation, 1)][/if][else][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BASILISK", "INCUBATION_BASILISK")][/if][/if][/if][do fx createPerk("BasiliskWomb", 0, 0, 0, 0)]

(**Perk Unlocked: Basilisk Womb - You can now give birth to female basilisks.**)[if (!(perk.Oviposition))][do fx createPerk("Oviposition", 0, 0, 0, 0)]
(**Perk Unlocked: Oviposition - You will now regularly lay unfertilized eggs.**)[/if][if ((player.pregnancyType == "PREGNANCY_BASILISK"))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if ((player.pregnancy2Type == "PREGNANCY_BASILISK"))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][do fx sexReward("cum", "Vaginal")][do stat sens += -(2)]

<<<SCENE>>>
---
id: "benoit.pop_out_benoit_eggs"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1280"
todo: 2
---
[if ((vaginaCount() == 0))]
You feel a terrible pressure in your groin... then an incredible pain accompanied by the rending of flesh.  **You look down and behold a new vagina**.
[do fx createVagina()][/if]
A sudden pressure in your belly rouses you, making you moan softly in pain as you feel your womb rippling and squeezing, the walls contracting around the ripe eggs inside you.  You drag yourself from your bedding, divesting yourself of your lower clothes and staggering out into the middle of the camp.  Squatting upright, you inhale deeply and start to concentrate.

A thick, green slime begins to flow from your stretched netherlips, splatting wetly onto the ground below you and quickly soaking into the dry earth.  You settle easily into the rhythm of pushing with your contractions and breathing deeply when they ebb.  The eggs inside you move quickly, lubricated by the strange slime that cushioned them in your womb; sized and shaped just right, the pressure of their passage stretches you in the most delightful way, your [clit] growing erect [if (hasCock())]and [eachCock] starting to leak pre-cum [/if]as you find yourself being moved to climax by the birthing.  You see no point in resisting and reach down to begin fiddling with yourself, moaning in pain-spiked pleasure as the stimulus overwhelms you.  With an orgasmic cry, you release your eggs into the world amidst a gush of femcum[if (hasCock())] and a downpour of semen[/if].

When you find yourself able to stand, you examine what it is you have birthed: [$ floor((todo("player.totalFertility()") / 10))] large, jade-colored eggs, the unmistakable shape of reptile eggs.  You pick one up and hold it gently against your ear; inside, you can hear a little heart, beating strong and quick; [benoit name]'s child and yours.  You place the egg back down and gather them all up, moving them closer to the campfire to warm while you recover from your exertions.

When the light of day breaks, you gather your newly laid clutch and set off for [benoit name]'s shop.  The blind basilisk is asleep when you arrive, forcing you to bang loudly on [benoit eir] door to wake [benoit em] up.

"*What is it?!*" [benoit ey] snarls, displaying [benoit eir] fangs when [benoit ey] pops [benoit eir] head irritably out of the door.  [benoit Ey] stops and inhales through [benoit eir] nose, starting lightly when [benoit ey] recognizes your scent.  "*Oops!  [name], I am zo sorry, I did not think it would be you.  But why are you here at such an early hour?*"

You smile at your blind lover and tell [benoit em] that [benoit ey]'s a father[if ((flag.BENOIT_EGGS > 0))] once more[/if].  Well, [benoit ey] will be when this [if ((flag.BENOIT_EGGS > 0))]latest [/if]clutch hatches, anyway.[if ((flag.BENOIT_EGGS == 0))]

He beams with joy, then looks confused.  "*But... why have you brought zem 'ere?*" [benoit ey] questions.

You explain that you don't feel your camp is safe enough to keep them there, and [benoit name] nods.  "*Yes, I can see your point... come, give zem 'ere, and I shall look after them for ze both of us.*"

He opens the door and offers [benoit eir] hand to help lead you in.  [benoit Ey] feels around the clutter of [benoit eir] store room until [benoit ey] finds what [benoit ey]'s looking for: a battered old basket stuffed with a soft pillow.  You raise an eyebrow at the liberal amounts of dog hair the pillow is covered with and [benoit name] coughs apologetically.

"*'E isn't 'appy about me taking 'is bed, but to 'ell wizzim; 'e always gets is 'air on everysing anyway.*"  You spend some time arranging the eggs where they will be safe and warm.  Although you know they can't be, [benoit name]'s blind eyes seem to be fixed upon the brood when you have finished.

"*And zese eggs are different?*" [benoit ey] says hesitantly. "*I - we will 'ave... daughters?*"  You shrug and say even if they aren't female, at least [benoit ey]'ll have some sons [benoit ey] can keep away from the mountain.  [benoit Ey] sets [benoit eir] jaw and nods.

"*If zis works, [name], you 'ave done my people a service I cannot repay.  Even if it doesn't, to do zis for me is...*" [benoit ey] gestures futilely as words fail [benoit em].  "*All zis time I 'ave been trading potions, I could 'ave done it myself, and I never did.  Per'aps I sought I was too much a man or somesing.  Pah!  I was a coward, a cringing coward.  You 'ad ze idea, you 'ad ze courage, you 'ad ze strength, and because of zat, my people 'ave a chance.  Sank you.*"  [benoit Ey] sounds slightly choked, and stops for a moment.  "*It is very, very little, but for you I buy and sell sings at zeir true value.  If zeir is anysing I can do for you, ever, please just say.*"  You are slightly embarrassed by [benoit eir] effusiveness and mumble something.  Perhaps aware of the awkwardness, [benoit name] gestures to the corner where [benoit ey] has put together a serviceable stove from scrap.

"*'Ungry?*"

You linger long enough to share breakfast with [benoit em], and then return to camp.[else]

Benoit smiles proudly.  "*I cannot zank you enough for zis.  Do not worry, I shall keep zem as safe as I ave ze ozzeir clutches.*"
[/if][do fx orgasm()][do flag BENOIT_EGGS += floor((todo("player.totalFertility()") / 10))]

<<<SCENE>>>
---
id: "benoit.femoit_initial_talk"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1333"
todo: 0
---
[if ((flag.BENOIT_TALKED_TODAY == 0))][do flag BENOIT_TALKED_TODAY = 1][do flag BENOIT_AFFECTION = max(0, min(100, (flag.BENOIT_AFFECTION + 5)))][/if]You ask [benoit name] if [benoit ey] has ever thought about trying to do something to help [benoit eir] people's plight.

The basilisk is silent for a time, running [benoit eir] claws along the counter pensively.  "*Yes,*" [benoit ey] says eventually, in a quiet tone.  "*I 'ave.  Away from ze mountains, I 'ave 'ad time to sink.  I am not ze demons' slave anymore, and I am a funny joke of a basilisk anyway, so I 'ave often thought about making certain... zacrifices.  If we 'ad just one female, away from zeir corruption, zen...*" [benoit ey] tails off, shrugging unhappily.  "*But I just torment myself sinking about zis, [name].  Ze demons made us very resistant to change.  I would need somesing very powerful for me to become... somesing useful.*"[if ((player.inte >= 60))]

You reckon that even a resistant creature could be made to transform to the opposite sex, with a strong enough potion, and ask [benoit name] about it.

"*Well... if you got a double dose of purified zuccubus milk, a large pink egg, zome ovi-elixir and some reptilum, you could probably do it...*"

("**Feminize**" option added to [benoit name]'s menu.)[do flag FEMOIT_UNLOCKED = 1][else]

You rack your brain but can't think of anything that could help [benoit name], so end up simply sympathising with [benoit em].  "*Do not beat yourself up over it,*" says the basilisk, with a smile.  "*It is a foolish dream.  And anyway, I told you: we are a race of bastards.  We are ze last guys who deserve someone sinking after us.*"[/if]

<<<SCENE>>>
---
id: "benoit.benoit_feminise"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1361"
todo: 1
---
[if ((((!(item.P_S_MLK) || !(item.L_PNKEG)) || !(item.OVIELIX)) || !(item.REPTLUM)))]You don't have the necessary ingredients to attempt this yet.

**(Requires 2x Purified Succubus Milk, 1x Large Pink Egg, 1x Ovi Elixir, 1x Reptilium.)**[else][do fx destroyItems("P_S_MLK", 2)][do fx destroyItems("L_PNKEG", 1)][do fx destroyItems("OVIELIX", 1)][do fx destroyItems("REPTLUM", 1)]You ferret out the ingredients you have collected and begin to bang them onto the counter in front of [benoit name], telling [benoit em] that you've got what [benoit ey] needs.  Pierre barks excitedly at the noise.

"*I - what?*" the basilisk says, bewildered.  "*But... [name], zat was just fantasy!  I was not expecting you to...*"  [benoit Ey] lapses into silence as you grab a pewter bowl from a nearby shelf and a wooden spoon from a container full of old utensils, and begin to mix the various ingredients together.  You crack the egg against the bowl and then beat it into the milk; the goop takes on a pink cake-mix texture until you pour in the ovi-elixir, which thins it as well as filling the close market stall with a rather bad, sulfuric smell.  Carefully you drip in the reptilum whilst continuing to stir; eventually the liquid in front of you takes on a livid lime color.  When the scent changes to that of cooking sherry you stop and step back to admire your handiwork, before pushing the bowl gently across the counter until it touches the basilisk's claws.  [benoit Ey] slowly clasps [benoit eir] fingers around it, staring blindly into the concoction.

"*And you sink zis will actually work?*" [benoit ey] says eventually.  "*Zat it will... change me?*" You honestly have no idea - and you're quite glad [benoit name] can't see the color of it - but you tell [benoit em] as confidently as you can that it will.  [benoit Ey] sighs raggedly, [benoit eir] claws trembling slightly.  "*Oh well, what is the worst that it could do - make me deaf?*"  A look of horror settles on [benoit eir] face as the words leave [benoit eir] mouth, but [benoit ey] manages to shake the thought away and lifts the bowl to [benoit eir] lips.  "*Sante,*" [benoit ey] manages with a small smile, and then drinks.

You watch as the potion slides into [benoit eir] mouth and down [benoit eir] gullet.  When it is all gone [benoit ey] sets the bowl down and licks [benoit eir] lips thoughtfully.

"*Well... not ze worst sing I have ever tasted,*" [benoit ey] says. "*It could 'ave used more alcoh-hol zo.  Uh.  Uhhhhhhh...*"  [benoit Ey] clenches the desk as a tremendous gurgling sound emanates from [benoit eir] gut.  Pierre whines, and unconsciously both you and the dog back away from the basilisk as [benoit ey] begins to twitch and spasm.  There is a grinding noise as [benoit eir] bones begin to shift; although [benoit ey] is holding onto the counter as hard as [benoit ey] can, [benoit ey] cannot stop knocking bottles and trinkets onto the floor as [benoit eir] flesh begins to move.  [benoit Eir] torso sucks in, a great deal of mass moving downwards; the sound of long johns giving at the seams trades with an unpleasant cracking and popping sound as [benoit eir] shoulders shift inwards.  There is a sprouting sound as iridescent red feathers emerge upon [benoit eir] crown; below [benoit eir] clenched teeth and eyes, [benoit eir] jaw line softens and moves upwards.  The basilisk's now slighter front bulges faintly, and with that the transformation stops, or at least the transformation you can readily observe.  Judging by the way [benoit eir] gut continues to groan and the way [benoit ey] continues to clutch the wooden surface hard enough to leave yet more claw marks, something fairly significant is happening in the ruins of [benoit name]'s long johns.

"*Zut.  Fucking.  Alors,*" the basilisk manages at last.  The creature's voice has gone up by several octaves; although it is still deep, it now sounds rather... husky.  "*Zat was almost as bad as zat time I tried goblin food.  Is... is zat me?*" [benoit name] puts a claw to [benoit eir]... no, her throat in a panic.  Her hands then roam downwards and upwards, each new protuberance and crevice discovered amplifying her disquiet.  "*Zis... zis can't be real,*" she mutters.  "*Zis can't actually 'ave 'appened...*"  She turns as if to try and shake herself out of a dream, and knocks over a pile of books with her behind.  Your one salient thought as you watch is that whatever else you've managed to do to the blind basilisk, she certainly has it going on now.  She stands in the fairly impressive mess the two of you have created wringing her hands, apparently unwilling to move her new physique around for fear of knocking over even more of the stock.

"*C... could you come back tomorrow?*" says [benoit name] unevenly.  "*Zis is... I need some time to get my 'ead around zis.*"  You put the books back on the counter, scratch a terrified-looking Pierre behind the ear, and take your leave.[do flag FEMOIT_NEXTDAY_EVENT = (time.days + 1)][do flag FEMOIT_NEXTDAY_EVENT_DONE = 1][do goto @camp][/if]

<<<SCENE>>>
---
id: "benoit.femoit_next_day_event"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1399"
todo: 0
---
[do flag BENOIT_STATUS = 1][do flag FEMOIT_NEXTDAY_EVENT_DONE = 2]A strange, faint sound is emanating from the salvage shop.  It's only when you duck cautiously into the stall proper that you realize it's the sound of a basilisk humming.  [benoit name] stops to sniff the air when you come in, immediately puts down the mug she is polishing, and beckons you inside.

"*[name]!*" she says brightly.  "*Do not be standing around zere!  Come in, I want to talk to you.*"  You work your way to the counter and take her in.  She is wearing a beret instead of a fez, and an apron over her front, which combine to more or less disguise her new feathers and small, ornamental chest bumps.  However it is easy, or at least it is to you, to notice in the basilisk's jaw-line and considerable new hips and butt that her gender has definitely changed... you can only assume that her sex has as well, concealed under that apron.  She doesn't seem to mind you checking her out, or maybe she just doesn't realize.  You ask how Ben- you stop.

"*You can call me Benoite.  Ben - oy,*" she says, smiling.  "*Zat is easy to adapt to, yes?  And I am fine.  Better zan fine; your potion worked perfectly.  I feel like I 'ave a new life now - before I was a sad excuse of a basilisk, going nowhere.  Now I 'ave a purpose.  A raison d'etre.  Also, being female 'as made me realize 'ow badly zis place needs a clean.  I get more customers now!*"

She leans across the counter, her smile fading.  "* Seriously, [name], you 'ave done my people a service I cannot repay.  I can lay eggs, zere can be more female basilisks, away from Lethice and 'er thugs.  All zis time I 'ave been trading potions, I could 'ave done it myself, and I never did.  Per'aps I sought I was too much a man or somesing.  Pah!  I was a coward, a cringing coward.  You forced me to decide, and because of zat, my people 'ave a chance.  Sank you. *"

She sounds slightly choked, and stops for a moment. "* It is very, very little, but for you I buy and sell sings at zeir true value.  If zere is anysing I can do for you, ever, please just say. </i >"  You are slightly embarrassed by her effusiveness and mumble something along the lines of it being all her doing.  Perhaps aware of this, Benoite sits back down, hatches her fingers and smiles at you primly.  "<i> Now... is [if (gender() != 2)]sir[else]madam[/if] buying or selling? *"

<<<SCENE>>>
---
id: "benoit.femoit_first_time_no"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1421"
todo: 0
---
You let her down as kindly as you can.

"*No, you are right,*" she says in a casual tone, although the color is still very high in her scales. "*It would be way too weird zat, wouldn’t it? I will find someone though, never fear.  As I said before...*" Benoite points two fingers at her blind eyes and then at the stall entrance.  There’s a distinct gleam in those cloudy grey depths you think would scare the hell out of most things with a penis. "*I ‘ave a purpose now.*"

Catching a subtle tone of dissapointment in Benoite's voice, you bid her a quick farewell and head back to camp, deciding to give her some time to recover.

<<<SCENE>>>
---
id: "benoit.femoit_first_time_yes"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1430"
todo: 9
---
[do flag TIMES_FUCKED_FEMOIT += 1]Smiling, you reach across the counter and squeeze Benoite's hands until her nervous babble dies out and she smiles back.  Still holding her hand, you move behind the crates and then gently lead her behind the stall's canopy.

What passes for Benoite's back office is perfect for your purposes; the two wagons between which her stall is sandwiched close together here and the triangular space is filled with crates and unsorted salvage.  You carefully inch your blind charge to a clear cranny and push her against a wooden wall, leaning into her as you gently undo her apron.  The excited bustle, thump and clatter of the carnival sounds like it's coming from a million miles away.

"*Zis is so weird,*" she mumbles as you drop the garment onto the packed dirt and slowly move your hands up her smooth body to take her beret; you can't imagine what's going through her head, but looking into Benoite's snub lizard face and cloudy grey eyes, you can only agree with the sentiment.  Still... your eyes are drawn to her softer jaw line, her swollen chest and her bright feathers.  The fact that you did this to her, literally emasculated her and that she now wants you to take her, touches something deep and you eagerly begin to peel off your [armor], blood rushing to your groin. 

"*Zis will sound strange,*" says Benoite in a shivery voice, as you eventually stand before her naked, "*But... would you mind if I just touched you a bit first?  All I know about you is ze sound of your voice.*"  You acquiesce and draw close, sighing as she gently lays her hands upon you, holding her index claws back as she begins to move them slowly up and down.[if (isTaur())]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*Good Gods,*" she murmurs as her hands lead back onto your flanks.  "*Good Gods!*" she cries out as she follows you all the way back to your mighty, powerful rear.  "*I knew you were a centaur because of all ze clopping,*" she says, rubbing your side back and forth in wonder.  "*But to know it and actually feel it, zey are very different.*"  She sighs.  "*Zis is going to be... awkward, but I guess you are probably used to zat by now, yes?*"[else][if (todo("player.isDrider()"))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*Good Gods,*" she murmurs as her hands lead back onto your abdomen. "*Good Gods!*" she cries out as she follows your bulging abdomen all the way back to your spinnerets. "*I knew you were a spider because of all ze click clacking,*" she says, her fingers feeling around one of your intricate, many-jointed legs in wonder . "*But to know it and actually feel it, zey are very different.*"[else][if ((isRace("DEMON", 1) || isRace("IMP", 1)))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She touches your horns and pauses; she reaches around, finds and grips your tail, running her grasp up to the spaded point. "*So,*" she says quietly. "*You are one of zem.*" She is silent for a while before finding a warm smile. "*But I am being zilly.  I know you are different inside.*"[else][if (((isRace("DOG", 1) && (player.ears.type == 2)) && (player.tailType == 2)))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She grins as she finds your floppy ears and outright laughs when she reaches around and touches your tail.  "*I like dogs but not ZAT much, "<i>[name],*" she giggles.  "*No wonder Pierre 'as been acting jealous recently.*"[else][if (((((todo("player.racialScore(Races.BUNNY, false)") >= 4) && (player.ears.type == 7)) && (player.tailType == 10)) || (((todo("player.racialScore(Races.CAT, false)") >= 4) && (player.ears.type == 5)) && (player.tailType == 8))))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She grins as she finds your ears, outright laughs when she reaches around and touches your soft tail.  "*I always wondered why Pierre gets all excited when 'e sees you,*" she giggles.[else][if (((isRace("HARPY", 1) && (player.wings.type != 0)) && (player.arms.type == 1)))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She finds your wings and follows them up as far as she can reach; she carefully shifts her feet forward to touch at your own clawed toes.  "*So zis is what irony is,*" she murmurs, a smile playing on her lips as she touches your shoulder.  "*My saviour is an 'arpy, come to ravish me.*"[else][if (((isRace("BEE", 1) && (player.wings.type != 0)) && (player.lowerBody == 7)))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She finds your diaphanous wings and follows them up as far as she can reach, her grip on your sensitive membranes making you twitch a bit; then she sends her hands trailing down your carapace-armored limbs. "*I always sought you just liked wearing big boots,*" she murmurs. "*But zis is actually a part of you?  'Ow... interesting.*"[else][if (((todo("player.racialScore(Races.SLIME, false)") >= 4) && todo("player.isGooSkin()")))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*I knew you were different from ze squishy sounds you made,*" she murmurs as her hands sink into your soft, amorphous mass.  "*But zis is... good Gods, zis is strange.  And zis doesn't 'urt you at all?*" she asks incredulously as she gently pokes a finger into you.  You answer her question by laughing.  "*Zat must come in very useful,*" she says.  You push yourself slowly up her arms and tell her she has no idea.[else][if (todo("player.isScaleCovered()"))]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  She starts slightly when she touches your scales, and then caresses the reptilian parts of your body with increasing interest.  "*You didn't do zis just for me, did you [name]?*" she murmurs.  "*I 'ave to admit - it feels very good.*"[else]

Her warm fingers travel over your body, brushing over your face, your belly, your [hips]; you feel as though you're being read like a book.  "*You 'umans are so squishy, fuzzy and 'ot,*" she giggles huskily. "*'Ow can you stand it?*"[/if][/if][/if][/if][/if][/if][/if][/if][/if]

Benoite's hands travel down your torso until, with a sharp intake of breath, she touches your [cock].  After a pause, she slowly wraps her dry, smooth grasp around your semi-erect cock and moves it up and down, rubbing and coiling you until you are straining.[if ((biggestCockLength() <= 10))]  Although this is evidently an uncanny experience for her, she does manage a cocky smile as her hand moves around your sex.  "*Mine was bigger,*" she teases.  You reward her cheek by doing some feeling yourself, grasping her large, supple behind, making her squeak as you move into her.[else]  This is evidently an uncanny experience for her, the alien nature of it deepening as her hands moves around your sex. "*'Oly Gods, [name]; you are a monster,*" she says thickly.  You smile and decide it's time to do some feeling yourself; you grasp her large, supple behind, making her squeak as you move into her.[/if]

The scent of your arousal is in the air and as Benoite inhales it in her own breath comes heavier.  Still grasping her butt, you spread her hips to reveal her genital slit, gleaming with wetness.  Bracing her against the wall, you press your [cock] against her ready sex.  "*Please be gentle,*" says a husky, nervous voice below you.  You respond by slowly pushing open her lips and sliding your head into her warmth.Benoite's pussy is virginally tight and you go as slowly as you can, lightly moving your hips as you work more of your length in.  Sharp claws grasp your back as you feel resistance that gives as you push more of yourself in; blood trickles down your shaft to drip onto the floor.  You keep working her slowly, withdrawing almost completely before sinking yourself in, using your head on the outward pull to tease at the clit hidden in her folds.  Benoite seems almost frozen by what's happening; she simply clutches at your back, breathing heavily and allowing you to do all the work.  You don't mind; whatever her mind is thinking her body is responding to your methodical treatment, her lips widening and slick moisture oiling your dick as you press into that tight, graspingly tight tunnel.[if (((biggestCockLength() < 15) && (balls() == 0)))]  Eventually you manage to hilt yourself entirely in her depths, your stomach pressing against her own tight belly.[else][if (((biggestCockLength() < 15) && hasBalls()))]  Eventually you manage to hilt yourself in her depths, your [balls] pressing into her sex as your stomach bumps into her own tight belly.[else][if (((biggestCockLength() >= 15) && (balls() == 0)))]  Eventually you manage to bottom out, your dick pressed against her cervix.[else][if (((biggestCockLength() >= 15) && hasBalls()))]  Eventually you manage to bottom out, your dick pressed against her cervix, your [balls] swinging heavily below your shaft.[/if][/if][/if][/if]  Staying like that for a moment, you slowly withdraw almost all of the way out before pushing all the way in again, continuing the process, your grunts melding with Benoite's soft moans at the almost-agonizingly slow sex, exercising all the self-restraint you have not to begin pounding away at the basilisk's deliciously tight cunt.  Occasionally you pause at the deepest moment, waiting for your blood to cool down and letting Benoite get used to the sensation of being fully stuffed by you.

Slowly, eventually, Benoite gets into it, her frozen limbs thawing to your loving, careful movement.  Beginning to pant, she moves her powerful hips with you, trying to draw your dick further into her.  Gratefully you begin to pick up the pace, thrusting into her with increasing force.  Her claws grip your back painfully as she pushes herself into you, the soft leather of her chest bumps squeezing into your [fullChest].[if (isLactating())] The pressure and arousal makes your [nipples] dribble milk, spattering fluids across both of your chests.[/if]  Soon the two of you are thrashing into each other, Benoite moaning huskily as you batter her against the wagon wall, both seeking your peak together, each pushing the other a bit further upwards.  Your world is lost to everything but the warm tightness around your [cock] and the pressure against your chest.

Benoite howls as she orgasms, clutching you for dear life as she pushes as much of herself into you as she can.  The contractions around your cock are too much and with a bestial, wordless sound, you cum.  Your mind superseded by everything but that all-conquering animal imperative to breed, you hilt as much of yourself in Benoite, pushing as much of your seed upwards as you can, delivering rope after rope of cum until it dribbles out of her, dripping onto the floor to mingle with her blood.

Eventually you pulse your last drop and return to yourself; slowly you lower Benoite to her feet.  She staggers slightly and clutches a stack of crates for support, your cum still beading out of her.

"*Phew!*" she says after she's managed to catch her breath.  "*That was... somesing.*" You're slightly worried you went a bit too far with her, but when she has recovered herself a bit she advances on you with a wide, blissed-out grin.  She feels around until she finds your hands.  You suppose the done thing at this point is to kiss her, but you're not entirely sure how to do that.  As you hesitate, she opens her mouth, unrolls her long tongue and licks your face.  The sensation is warm and sticky and you find yourself laughing at the strange tenderness of the gesture. 

"*Sank you for zat, [name],*" she says huskily. "*Of course, I will need you to do zat again if it doesn't take.  And again, once ze first clutch is done.  Basically we will be doing zis a lot.  Purely for ze purpose of procreation, you understand.*"  Grinning, you lead her back inside the shop and after squeezing her hand, take your leave.[do fx sexReward("vaginalFluids", "Dick")]

<<<SCENE>>>
---
id: "benoit.femoit_sex_intro"
npc: "benoit"
image: null
gates: []
effects: []
choices: [{"label": "Regular", "goto": "benoit.benoit_egg_set__Mathmineggs4_next", "if": "((!(fn(\"benoit.benoitPreggers\"))) && (todo(\"sceneHunter.other\")))"}, {"label": "Heavy", "goto": "benoit.benoit_egg_set__Mathmineggs8_next", "if": "((!(fn(\"benoit.benoitPreggers\"))) && (todo(\"sceneHunter.other\"))) && ((fn(\"benoit.numEggs\") >= 5))"}, {"label": "Very Heavy", "goto": "benoit.benoit_egg_set__Mathmineggs12_next", "if": "((!(fn(\"benoit.benoitPreggers\"))) && (todo(\"sceneHunter.other\"))) && ((fn(\"benoit.numEggs\") >= 9))"}, {"label": "Extreme", "goto": "benoit.benoit_egg_set__eggs_next", "if": "((!(fn(\"benoit.benoitPreggers\"))) && (todo(\"sceneHunter.other\"))) && ((fn(\"benoit.numEggs\") >= 13))"}]
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1485"
todo: 3
---
Once again, you take Benoite's hand and lead her into the back room.  Your free hand roams underneath her apron as you carefully pick out a path through the junk and Benoite is swiftly in on the game too; her fingers slide downwards to pinch and fondle at her favorite parts of you.  By the time you make it into the storage space you are practically falling over each other, laughing as you fumble off each other's clothes.[if (!(fn("benoit.benoitPreggers")))]

Benoite's fingers travel down your sides as you lift her apron off her, her warm, smooth touch eventually falling upon your [cock]; already aware of every inch of you she rubs and coils you expertly, softly pumping you until your flesh is straining in her grasp. She circles a feather-light touch around your [cockHead] with one finger ever so gently, grinning slyly as she does.  Grunting with need, you push her insistently down onto the packed soil, shaking out of the last of your underclothes; Benoite spreads her thighs for you, her genital lips widened and moist with readiness.[if (fn("benoit.benoitInClutch"))]  Her stomach bulges with clutch and the air is thick with female musk; the sight and smell of overwhelming ripeness speaks to your body in a way which bypasses your higher cognition entirely, sending you growling on top her, barely even hearing her giggle.[/if]

You cup her large, supple behind and push into her wet opening, sighing as you reach a comfortable depth before slowly sliding in and out.  Benoite's hands move over you, reminding herself of you with dry, smooth pressure as you find a slow, silky rhythm.  The basilisk arches her back and moans hoarsely as you push more and more of your wick into her depths; she moves with you, wriggling her body to gently work your [cock] this way and that to enhance your sensation.

[if ((biggestCockLength() < 15))]Soon you are hilting yourself in her depths, making her gasp as you slap into her.[else]Soon you are bottoming out in her, making her gasp as your hulking length spreads her wide.[/if]  You quickly pick up the pace as you enter rut, thrusting into your basilisk lover with red-flecked abandon, her powerful thighs working with yours to make each return plunge into her warm depths more gratifying than the last.

[if (!(isTaur()))]Eventually, sweat dripping off you, you grab her thighs and heave them upwards so that you can really go to town, drawing yourself almost all the way out of her before smacking back into her,[if (!(fn("benoit.benoitInClutch")))] your stomach beating out a slapping rhythm against her own flat abdomen.  [else] your stomach beating out a slapping rhythm against her bulging, gravid abdomen.  [/if][/if]Benoite moans, squeals and eventually screams to your exertions, her fluids spurting and spattering against your groin[if (hasBalls())] and [balls].  You tumble over your peak as her cunt suddenly tightens around yours, sending surge after surge of cum into her fertile depths, your body seized in a rictus of pleasure.[/if][if ((cumQ() >= 2500))]  The quantity of it is such that it quickly dribbles back out around your cock and pools on the floor.[/if]

After you have both rode out the last of your mutual orgasm you lie for a time on the floor tangled together, enjoying the feeling of your smooth, scaly lover.

"*Big, zilly stud,*" she says fondly, as she moves her hands, painting a picture of you in this moment she can hold on the walls of her mind for days to come.  Eventually, you get up, redress and quietly take your leave.  In your haze you manage to feel glad that she didn't leave quite so many claw marks on your back this time.[do fx sexReward("vaginalFluids", "Dick")][if (todo("sceneHunter.other"))][if ((fn("benoit.benoitPreggers") || !(fn("benoit.benoitInClutch"))))][do goto @camp][/if]

**You somehow were able to *magically* control your cum flow. How much pregnant do you want to get Benoit?**

Hint: it changes some sex scenes.[else][if ((fn("benoit.benoitPreggers") || !(fn("benoit.benoitInClutch"))))][else][if (flag.SCENEHUNTER_PRINT_CHECKS)]
**Benoit is pregnant!**[/if][do flag FEMOIT_EGGS = fn("benoit.numEggs")][do flag FEMOIT_INCUBATION = 168][/if][/if][else][if ((fn("benoit.benoitRegularPreggers") && (!(isTaur()) || (isTaur() && ((player.tallness * (5 / 6)) < cockLength(todo("player.longestCock()")))))))]Once you are both in the usual spot, neither of you waste any time undressing.  The pregnant basilisk stands there, staring blindly at you, and waiting for you to make the first move, tongue occasionally flicking past her lips to nervously wet them.

You use this opportunity to examine your reptilian lover more closely, stepping forward and reaching out with your hands.  You gently trail your fingers across her jawline, then reach up and softly ruffle the feathery crest on her head, making her coo appreciatively.  Your fingers slide down the lines of her body to cup and stroke her small, rounded chest, and then inexorably continue onwards to the hard, round, swollen mass that is her egg-laden belly.  You place your palms flat against the distended orb, feeling the pressure that the sizable clutch is exerting on the interior of her womb, massaging her sides and making her moan softly; you'd almost swear you can hear her eggs softly clicking as you move them against each other.

"*Enough foreplay; I sought zat we were going to fuck?*" she playfully reprimands, and you smirk and nod your head, knowing guiltily that she can't see it.  Nimbly you skip around behind her, catching her tail and rubbing it affectionately against your cheek, then tell her to find something sturdy to support her; you want her to kneel down against it.

"*So, zat is what you 'ave in mind?  Kinky [if (gender() != 2)]boy[else]girl[/if]...*" Benoite replies.  Her long tongue flickers out to dart across your other cheek, and then she carefully lowers herself to the ground, making herself comfortable and groaning softly with relief. "*I must say, zat is much more better on my poor feet... all zese eggs are 'eavy, you know?*"

You cup her buttocks, squeezing the delightfully full, feminine globes, and promise her that she'll forget all about the weight of her eggs soon enough.

"*Promises, promises,*" is the cheeky retort you get, which prompts you to playfully slap her right asscheek with your hand.  Your [cock] is already begining to swell with arousal, and you tantalizingly brush it against the outer lips of Benoite's pussy, sliding it back and forth and occasionally bumping its tip into her swollen belly.  Soon, it's hard as a rock, and slick with both pre-cum and Benoite's feminine equivalent.  The genderbent reptilian moans and growls in the back of her throat, arching her magnificent ass towards you to make it easier for you to tantalise her, your hands instinctively moving to grope and squeeze her luscious cheeks.

"*Enough with ze teasing, put ze damn thing in already!*" she barks at you.  She lifts one hand off of the ground and begins to rub and squeeze her chest in frustrated pleasure.

Deciding you've had enough foreplay, you take a moment to properly position yourself and begin sliding gently into her cool, silky depths, trying to keep calm even as you work yourself deeper and deeper inside her.[if ((biggestCockLength() < 15))]  Soon you are hilting yourself in her depths, making her gasp as you slap into her.[else]  Soon you are bottoming out in her, making her gasp as your hulking length spreads her wide.[/if]

You take a momentary pause to properly reposition yourself, placing your hands on Benoite's butt for assistance in balancing and causing her to place her free hand back on the ground, and then you begin to thrust. She groans and gasps as you slide yourself back and forth inside her, doing her best to meet your thrusts with her own, egg-laden belly sliding back and forth across the floor, the stimulation on her stretched, sensitive scales adding to her pleasure, her tail beating a tattoo of lust against your back.

"*Yez!  Yez, oh, yez!  This iz zo good, [name]!  Oh, fuck... I sink zat I am...*"  You feel her rippling, squeezing pussy clenching tighter and tighter around you, striving to milk you dry.  "*...I em c-c-cumming!*" she cries out as climax ripples through her, belly jiggling against you as the pleasure makes her whole body quiver and shake.  She moans and growls throatily, then gives a gasp of relief, audibly spent...

But you're not done yet, as enticing a display as that was, and so you continue to thrust, the juices from Benoite's orgasm making your cock wonderfully slick and easy to slide into her. Weak-kneed and overstimulated from her recent orgasm, the basilisk can only mewl and groan in equal parts pleasure and desperation.  She strives to massage and milk your cock with her wet cunt, aching to have you fill her with more of your potent seed.  The sight of her like this, her belly swollen with your fertilized clutch, down on her hands and knees and anxious to be bred anyway, is ultimately too much to resist and you find yourself exploding into the reptilian woman's snatch, triggering a second orgasm as your cum spurts inside her.[if ((cumQ() >= 2500))]  Because her womb is already so jam-packed with eggs, the bulk of your deposit simply oozes messily back out of her, leaving her well and truly creampied.[/if]

Now it is your turn to slump down in a spent state, though you retain enough control to avoid adding any more weight to your already heavy lover.  The two of you remain there in the backgroom, gathering up your strength, letting the musk of your carnal pleasure roll over your still forms.

Benoite stirs first.  "*Mmm... I guess being so pregnant is not such a bad sing if it means we can have sex like zis...*" she murmurs, though it's quite obvious she intends for you to hear her. With a groan of effort, she heaves herself back upright.  "*Come back and see me any time, lover-[if (gender() != 2)]boy[else]girl[/if],*" she tells you.  "*But don't sink zat you need me to be pregnant to give me a good time, okay?*"  Benoite smirks, striding across the floor and giving you a hand up before delicately flicking her tongue across your lips in a reptilian kiss.

You redress yourself, give the trader a hand getting back to the front of the shop without knocking anything over - she may be familiar with her shop, but her distended belly still gives her problems - and then head back to camp.[do fx sexReward("vaginalFluids", "Dick")][else][if ((fn("benoit.benoitVeryHeavyPreggers") || fn("benoit.benoitExtremePreggers")))][if (isTaur())]"*No.  Non!  Absolutely non!*" Benoite insists.  "*You are my amazing stallion, [name], but... it is simply too much.  Wis all zis weight on me, zere is simply no way we can do it.*"

She places a hand on you, working it up to your face cautiously until she's holding your cheek.  "*Truly, I am sorry.  I am eager to see you again, my 'andsome 'orse... once our children are walking on their own feet.*"[else][if ((flag.FEMOIT_SPOONED == 0))][do flag FEMOIT_SPOONED += 1]Benoite seems to peer at you, then places her clawed hand gently on her belly. "*And I sought my eyes were the ones that didn't work... You can surely see how big I am, yes?  Do you really sink you could carry me for the sex?  Because there is no way I can let you sit on my lap with all zese eggs in me.*"

You assure her that you know a position that will work just fine, if she's willing to try.

The egg-laden reptilian woman visibly thinks it over, then shrugs. "*Well, I guess I'm willing to try if you are.*"  She smirks softly.  "*Drat zese 'ormonez; I am too 'orny for my own good.*"[else]Benoite smirks at you.  "*Well, I guess ze last time was enjoyable enough.  Come, then; I am horny and you arrived in time to scratch my itch.*"[/if]

She turns around slowly and waddles into the private part of her shop, tail waving over her admirable butt.

Fortunately, Benoite sleeps in her shop these days, so you don't have to help her waddle far before she collapses gratefully into her bedding.  "*Zut alors, I am such a 'og...*" she murmurs, hands trying desperately to measure her huge belly.  While she is doing that, you slip out of your [armor] and then quietly climb into the bed beside her.

She starts in shock as your arms wrap around her waist. "*Do not sneak up on me like zat!*" she complains, her tail slapping forcefully against your [ass] to emphasize her point. You apologize, but neither of you really mean what you're saying and you both know that.  You snuggle in close to your reptilian lover, pressing yourself against her back, feeling her cool scales against your [skinFurScales].  Your roving hands caress her chest, making her croon at the attention, and are then drawn magnetically to her impossibly pregnant stomach.

It's huge and heavy, solid like a rock, the scaly skin stretched so taut over the eggs inside you're certain you can actually feel them through her skin. There are too many of them jam-packed in there to actually move, though, signaling just how remarkably gravid Benoite is.  Your examinations are cut off when Benoite suddenly grinds her ass insistently against your crotch. "*Ze snuggling is nice, lovair, but I am in ze mood for somesing a leetle more... active,*" the basilisk comments, her tone light and airy.

You feign offence, asking if it's so wrong for you to take such pride in having such an wonderfully, majestically fertile lover, caressing her distended belly with gentle sweeping strokes, sliding your fingers across her sensitive skin.  The basilisk moans softly, shivering with pleasure at the sensation, her tail sliding up to caress your [hips]. "*You are such a flatterer,*" she tells you.  "*Mmm... but I must confess zat zis is quite nice also...*" she emphasizes her point by wriggling back against you, doing her best to nestle against your body.

One hand continues to trace circles across her egg-laden womb, even as you move the other down to gently cup and squeeze her full bottom, rubbing the base of her tail before creeping down in between her legs. Dampness meets your probing fingers, letting you know your efforts have been rewarded, and you decide to give Benoite something a little more intense. Your [cock] begins to poke into the she-lizard's luscious ass, making her laugh that oh-so-filthy laugh of hers.  "*And 'ere I sought zat you were just wanting to snuggle?  Well, come on z'en, my lovair; if you sink you know 'ow to use zat properly?*"

You hold onto her swollen stomach as you maneuver your cock up under her ass, seeking her feminine orifice. After a few moments, you find yourself properly aligned and begin to gently push yourself in, being careful and patient to ensure that you are not hurting your lover in her most delicate of conditions.  She gasps and sighs as you reach a comfortable depth inside her dripping cunt; too heavy to really move herself, she must submissively take each and every thrust and release as you slide yourself in and out, working yourself progressively deeper inside of her.[if ((biggestCockLength() < 15))]

Soon you are hilting yourself in her depths, making her gasp as you slap into her.[else]

Soon you are bottoming out in her, making her gasp as your hulking length spreads her wide.[/if]

With a surprising amount of languidness, you gently rock yourself back and forth inside of her, slowly drawing yourself out and then sliding back inside.  The basilisk's belly leaves her at your mercy, and you take full advantage of that, playing with her small nipples (after all, what other purpose do they have besides being used for her pleasure?) and stroking her belly.  She hisses and coos, but remains immobile; living proof of your virility, your sheer masculine potency.  Your hands cannot reach far enough to encompass all of her belly, so heavy is she with your offspring, and this merely spurs your pride and your arousal.  Only the need to avoid injuring her or her precious cargo keeps you from rutting her like a wild animal... though her desperate cries as she begs you to go faster, to do it harder, help quench the urges.  She is yours, totally and utterly, and you will have her as you want her.

Seeing that her pleas aren't getting her anywhere, Benoite manages to fight past her lust to try a different tack.  "*C-Come on!  Is zis ze cock zat knocked me up?  Ze virile fuckstick zat made all zese eggs?*"  She grinds her crotch into you as best she can, her slick cunt hungrily squeezing your intruding cock.  "*I am not ze nervous leetle virgin anymore, [name]; I am ze expectant mozzair.  Give me your cum; let me be warm and full of your seed again! Zat is, if you have ze balls to do eet?*" she coos[if ((balls() == 0))] with a smile, knowing damn well you don't, literally[/if].

You can't resist it anymore; you slide yourself home in one final forceful thrust and cum, eliciting a delighted squawk from Benoite as jizz thunders from your cock into her depths, her own orgasm lost amidst the cascade of fluids churning and seething into her.  With her womb as jam-packed as it is, incapable of holding any more, the pressure just sends everything spurting back out of her cunt, drenching the pair of you in your seed.  Finally, your orgasm ends and you sigh in unison with her.

"*Now zat is what I am talking about,*" Benoite sighs softly.  "*...I may 'ave to close ze shop early today.*"

In the end, it doesn't come to that, but it takes you quite a while to help Benoite get up, clean her off, tidy up the mess you made, and otherwise get her presentable again.  She gives you one of her reptilian kisses in appreciation, and sends you home again. [do fx sexReward("vaginalFluids", "Dick")][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "benoit.femoit_births"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1620"
todo: 0
---
As you enter Benoite's stall, you hear the sounds of gasps of pain from the backroom, mingling with the sounds of stock being knocked around. You race through and find Benoite, completely naked, leaning against a table and groaning in anguish, her tail slashing wildly through the air behind her.  "*[name]!  It.. it iz good zat you are here.  Ze eggs!  Zey come!*"

She lets out a howl of pain, claws digging deeply into the scarred wood of the tough old table she's leaning on, her huge belly hanging heavily over the floor. Instinct motivates you to help the soon-to-be mother of your children, and you dart around behind her.[if ((flag.FEMOIT_HELPED_LAY == 0))]

You ask if she can think of any way for you to help her.

"*Just catch ze eggs, and try to make zis stop hurting so much!*" the basilisk whines, claws audibly carving into tough old wood.  She looks on the verge of hysteria.  "*Why did I sink zis was a great idea?  Fuck my race, *nuzzing* is worth zis amount of pain!*"[else]

Remembering what you did before leaves you with no doubt as to how you can help.

Looking around, you easily find an array of scrap and lost clothing, which you quickly assemble into a crude nest underneath the laboring basilisk.  It's not much, but it'll give you a place to put the eggs[if ((fn("benoit.benoitVeryHeavyPreggers") || fn("benoit.benoitExtremePreggers")))]... which is good, because you can tell there're a lot of them coming[/if].  That done, you squat down behind Benoite, keeping your head down to avoid having it slapped by her swishing tail, and reach up between her legs. She promptly lets out a shriek.[if ((flag.FEMOIT_HELPED_LAY == 1))]"*What's the matter?*" you blurt, alarmed."*You... you 'ave cold 'ands!*" she squeals, shuddering in displeasure.[else]"*What have I told you about warming zose hands?*" she snaps angrily.[/if][/if][do flag FEMOIT_HELPED_LAY += 1]

You apologize, but don't take your hands away; instead, you start to rub her netherlips, feeling how dilated they are and trying to gauge how close she is to laying.  You occasionally rub the underside of her straining, swollen stomach in an effort to provide some comfort.  Her labor is progressing fast; you're certain she'll start delivery soon.

"*At least basilisks - Oh! - lay eggs!*" she pants.  "*It iz easier zan trying to push out a baby...*" she winces as another contraction visibly ripples across her belly. "*It still 'urts like 'ell, though.*"

You encourage her to breathe deeply, to try and focus on pushing in time with the contractions.  Benoite groans but does as you instruct, and within moments she is gritting her teeth as the unmistakable form of an egg bulges from her pussy[if (flag.SILLY_MODE_ENABLE_FLAG)].  It's shaped like a complex rhomboidal polygon with 15 sides.[else], the smoothly curved peak of a jade egg beginning to crest.[/if]  With a strangled cry of orgasm tinged with pained relief, Benoite pushes it from her passage into your hands. Slick with juices, the egg makes for quite a handful and you find yourself struggling to safely cradle it within your grasp. You quickly place it into the makeshift nest at her feet.[if ((flag.FEMOIT_EGGS >= 2))]

From the continued distension of Benoite's midriff, though, it's obvious that this clutch contains multiple eggs.  She groans at the prospect, but continues to breathe and push.[if (fn("benoit.benoitRegularPreggers"))]

Her labors are over quickly; the clutch isn't that big, and her muscles are already well prepared.  Soon, she's squatting over a pile of [$ flag.FEMOIT_EGGS] eggs.[else][if (fn("benoit.benoitHeavyPreggers"))]

Thanks to the shape of her eggs and the fact she's already properly dilated, the rest of the clutch comes relatively quickly.  It's a pretty decent brood of children, you feel; [$ flag.FEMOIT_EGGS] eggs, all told.[else][if (fn("benoit.benoitVeryHeavyPreggers"))]

You're glad that giving birth is easier for Benoite than it would be for a mammal, as she needs all the help she can get.  Her huge stomach proves that she wasn't merely putting on weight as egg after egg pushes out of her stretched cunt.  By the time she's flat as a board again, you've counted her offspring; [$ flag.FEMOIT_EGGS] eggs, each with a baby basilisk still growing inside it.[else][if (fn("benoit.benoitExtremePreggers"))]

Benoite groans and moans like she's dying, but somehow finds the strength to soldier on as egg after egg after egg slides from her well-stuffed womb.  For a moment you wonder just how many she's got in there, but the cascade finally comes to an end; with a great deal of relief on both your parts.  While Benoite gasps for breath from her labors, you busy yourself counting your brood... [$ flag.FEMOIT_EGGS] eggs![/if][/if][/if][/if][/if]

Laying done, Benoite heaves a great sigh of relief.  "*Sank goodness zat's over,*" she declares, even as she sinks to her knees, careful to avoid crushing the egg[if ((flag.FEMOIT_EGGS > 1))]s[/if] she just laid.  You nod from behind her, and cautiously move around to give her a hug.  She is a very, very brave woman, and an even braver man for making the decision to do this in the first place.

"*Flattery,*" Benoite declares in her husky voice, a hint of a reptilian blush in her crest, suddenly flush against her head.  "*Now, let us see ze fruits of zis crazy union, shall we?*"  With your help, she repositions herself so that she can start feeling at the contents of your 'nest', allowing her to touch and count the numbers of her clutch.[if (fn("benoit.benoitRegularPreggers"))] She sighs softly.  "*A small clutch, this is... normal for my people, yes, but not very good for my mission, is it?  Still, a small step to freedom is still a step.*"  She manages to smile.  "*My children will be free, and that is something to celebrate.*"[else][if (fn("benoit.benoitHeavyPreggers"))] "*My, a nice big clutch we had together, didn't we?*" she smiles, proudly.  "*Yes, these will be strong children, I zink.*"[else][if (fn("benoit.benoitVeryHeavyPreggers"))] "*...Wow, you're quite ze stud, aren't you?*" Benoite says, giving a throaty growl of lust.  "*I chose well when I decided to let you fertilize my eggs... so many eggs, too.*"[else][if (fn("benoit.benoitExtremePreggers"))] The basilisk stops after her counting, visibly stunned.  She recounts her eggs again, and then again, shaking her head in amazement.  "*Incredible... simply, incredible.  I didn't think it was possible for one woman to lay zo many eggs!  Zut alors!*"  A sudden look of horrified realization washes over her features.  "*I'm going to be run off my feet with all zese little monsters, aren't I?*" she murmurs to herself.[/if][/if][/if][/if]

You ask if Benoite will be alright now.

The basilisk looks at you and smirks.  "*I am not so fragile, [name].  I can move like my old self again, and don't worry, I 'ave got somewhere nice and warm and safe picked out already.*"  She pinches your [ass], making you jump.

You insist on helping Benoite put the egg[if ((flag.FEMOIT_EGGS > 1))]s[/if] away safely, though, and the blind reptilian clearly appreciates the help.  Leaving her to admire her new clutch you head back to camp.[if ((flag.FEMOIT_EGGS != 0))][do flag FEMOIT_EGGS_LAID += flag.FEMOIT_EGGS][do flag FEMOIT_EGGS = 0][do flag FEMOIT_INCUBATION = 0][do flag FEMOIT_NEXTDAY_EVENT = time.days][/if]

<<<SCENE>>>
---
id: "benoit.benoit_herminise"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1709"
todo: 1
---
[if (((!(item.P_DRAFT) || !(item.PSDELIT)) || !(item.REPTLUM)))]You don't have the necessary ingredients to attempt this yet.

**(Requires 2x Purified Incubi Draft, 1x Purified Succubi's Delight, 1x Reptilium.)**[else][do fx destroyItems("P_DRAFT", 2)][do fx destroyItems("PSDELIT", 1)][do fx destroyItems("REPTLUM", 1)]You tell her that she could use a new penis, just like her old form.

You ferret out the ingredients you have collected and begin to bang them onto the counter in front of Benoite, telling her that you've got what she needs.  Pierre barks excitedly at the noise.

"*Zis a good idea.*" the basilisk says.  "*Zat way, I can still lay eggs and you get to lay eggs.*"  She lapses into silence as you grab a glass bottle from a nearby shelf and a wooden spoon from a container full of old utensils, and begin to mix the various ingredients together.  You pour the liquids into the glass bottle.  Carefully you drip in the reptilum whilst continuing to stir and; eventually the liquid in front of you takes on a livid lime color.  You shake the bottle to get it well-mixed.  When the scent changes to that of cooking sherry you stop and step back to admire your handiwork, before pushing the bowl gently across the counter until it touches the basilisk's claws.  She slowly clasps her fingers around it, staring blindly into the concoction.

You instruct her to drink the concoction.  She nods and slowly drinks the concoction until the bottle is empty.  "*I can feel it...*" she slowly mutters.  A bulge starts to form under her robes. "*Ohhh... It is coming!*" she announces.  She opens her robes to reveal her new reptilian prick and a set of balls just above her vagina.  "*Thank you.  Wis that, I can help you to lay some eggs,*" she says.

You assure her that she can do it someday when you're ready.[do flag BENOIT_STATUS = 3][do goto @camp][/if]

<<<SCENE>>>
---
id: "benoit.benoit_egg_set__Mathmineggs4_next"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:157"
todo: 1
---
[do flag FEMOIT_EGGS = "Math.min(eggs, 4)"][do flag FEMOIT_INCUBATION = 168]

<<<SCENE>>>
---
id: "benoit.benoit_egg_set__Mathmineggs8_next"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:157"
todo: 1
---
[do flag FEMOIT_EGGS = "Math.min(eggs, 8)"][do flag FEMOIT_INCUBATION = 168]

<<<SCENE>>>
---
id: "benoit.benoit_egg_set__Mathmineggs12_next"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:157"
todo: 1
---
[do flag FEMOIT_EGGS = "Math.min(eggs, 12)"][do flag FEMOIT_INCUBATION = 168]

<<<SCENE>>>
---
id: "benoit.benoit_egg_set__eggs_next"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:157"
todo: 1
---
[do flag FEMOIT_EGGS = "eggs"][do flag FEMOIT_INCUBATION = 168]

<<<SCENE>>>
---
id: "benoit.suggest_sex_after_basi_wombed__True"
npc: "benoit"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Benoit.as:1209"
todo: 2
---
You smile coquettishly and ask if [benoit ey]'s interested in taking your new body for a... test drive.  [if (((player.tallness <= 78) && !(isTaur())))]The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and hoists you over [benoit eir] shoulder.  You squeal in mock terror as [benoit ey] hauls you as fast as [benoit ey] can into the back room, knocking over half [benoit eir] stock as [benoit ey] does.[else]The basilisk is still for a moment, and then with a sudden surge of movement, grabs you by the waist and frenetically attempts to hoist you over [benoit eir] shoulder.  You are far too big for [benoit em] though; after several valiant attempts, [benoit ey] collapses against a shelf.  Laughing, you pick the stricken, panting reptile up, hoist [benoit em] over your own shoulder, and navigate a path into the back room.[/if]

[if (!(isTaur()))][if ((player.tallness > 78))]You haul your lizard boy into the cramped space of the backroom before gently setting [benoit em] down.  Now that your gut has settled you feel imbued with an odd, ripe sensation; your belly bulges ever-so-slightly with unfertilized eggs and you feel red, soft and ready.  You begin to disrobe eagerly; having recovered himself slightly, [benoit name] shrugs out of [benoit eir] trousers, reaching out to you before stopping.  Grinning kindly at the emasculated basilisk, you lower yourself onto the floor, spread your [hips] casually and then ask if [benoit ey] see... smells anything interesting.[else][benoit name] staggers into the back room, bumping into several things as [benoit ey] sets you down, thankfully onto a clear space on the ground.  [benoit Ey] leans into you, [benoit eir] weight pushing you onto the ground, hands flying over your [armor], fumbling off clasps and belts when [benoit ey] finds them.  Now that your gut has settled you feel imbued with an odd, ripe sensation; your belly bulges ever-so-slightly with unfertilized eggs and you feel red, soft and ready.  You work with [benoit em], wriggling out of your clothes and ripping [benoit eir] own trousers off, spreading your [hips] eagerly as [benoit eir] long, smooth prick springs to attention.[/if]

The basilisk needs no further invitation.  In a moment [benoit ey] is upon you, [benoit eir] tight, muscled chest pressed against your [chest], [benoit eir] flat stomach rubbing over your own fertile belly and the head of [benoit eir] dick pushed against your moist lips.[if (hasCock())]  [benoit Ey] deliberately rubs himself up and down your body, and the [cock] trapped between your warm bodies quickly hardens against the warm, smooth friction.[/if]  Despite [benoit eir] blindness, [benoit ey] slides straight into your moist depths, making you coo as [benoit eir] hard, smooth spur glides across your sensitive walls, slowly bringing himself out before thrusting himself in again, working more and more of [benoit eir] length into you.  Never quite able to control himself around your body, it's obvious in the strain in [benoit eir] face and the raggedness of [benoit eir] breath against your skin that [benoit ey] is exercising every restraint [benoit ey] has not to fuck you into the ground; [benoit ey] pushes [benoit eir] dick upwards with each return thrust to bump deliberately against your [clit], sending irresistible spasms of pleasure chiming through you.  Pushed inexorably upwards you curl an arm around [benoit eir] neck, kiss [benoit eir] nose and grit your teeth, then whisper into [benoit eir] ear to stop holding back.  [benoit name] pauses for a moment to gather [benoit eir] breath, hilted entirely in your wet cunt, then hooks [benoit eir] hips around yours, entrapping you around [benoit eir] body, before beginning to fuck your softened, ripe body like a jackhammer.  [benoit Ey] pounds into you with everything [benoit ey]'s got, clenching you as your gushing [vagina] deliriously spatters fluids across your entwined bodies.  Lost in rut now, [benoit name] licks your face with [benoit eir] long tongue, the soft, sticky pressure against your reddened cheeks only seeming to make the contrasting sensation of [benoit eir] long prick taking you deep even more overwhelming.[do fx cuntChange(14, true, true, false)]

You cannot stop yourself from screaming as your orgasm hits, your pussy clenching and wringing [benoit name]'s smooth dick as [benoit ey] continues to slam himself into you until [benoit ey] can take your milking no longer and cums in sympathy, clutching you as [benoit ey] fountains thick, warm cum into your fertile depths.  Having your lower body held in place like this makes your orgasm all the more overpowering; you wriggle futilely against the basilisk's strong legs, unable to thrash away the unbearable pleasure.

After minutes of being locked in orgasm together, you finally ride the last of it out.  You stay entwined for the moment, your hands roaming over each other as you enjoy the afterglow.

"*Do you sink it will really work?*" says [benoit name] eventually, [benoit eir] voice so low it is barely above a murmur.  "*What if I can only give you males?*"  The thought has already occurred to you, but right now you are feeling in a playful mood.  [benoit Eir] dick is still inside you and has barely softened, despite the volume of cum it is plugging into you; grinning, you push into [benoit eir] chest and slide your legs over [benoit em] until you are on top of [benoit em].  You very slowly work your hips in a circular motion, back and forth, deliberately working the cock wedged inside of you until it starts to inexorably harden again; [benoit name] closes [benoit eir] eyes and grunts as you abuse [benoit eir] aching sex.  Not willing to let [benoit em] simply sit back and take it, you slide your grip around [benoit eir] wrists and silently place them on your [nipples].  [benoit Ey] dumbly gets to work, gingerly moving [benoit eir] hands, [benoit eir] fingers pressing deep into your flesh.  As [benoit ey] brushes and squeezes you softly tell [benoit em] that whether or not you are able to give birth to female basilisks, [benoit ey]'s the father to your children now, and that mommy needs - you thrust your hips as far as you can, bending [benoit eir] dick backwards to make your point - service.  Lots and lots of service.  Driven by your words and your merciless sex, [benoit name] closes [benoit eir] eyes, squeezes your nipples between [benoit eir] fingers and helplessly orgasms a second time, spurting one or two more gobs of cum into you before [benoit eir] cock flexes fruitlessly against your sopping walls.

Having milked your stud entirely dry, you dismount, clean yourself up and get dressed.  Before you can leave, [benoit name] feels around and pulls you into a tight hug.

"*Bring ze eggs 'ere,*" [benoit ey] says huskily.  "*'Owever zey turn out, I would be honored to raise ze shildren of such a woman as you.*"  You give [benoit em] a playful punch and say [benoit ey] may regret those words when [benoit ey]'s got a dozen tiny, scaly yous tearing up [benoit eir] shop.  You part and take your leave, [benoit eir] hoarse, slightly scared laughter in your ears.[else]You haul your lizard boy into the cramped space of the backroom before gently setting [benoit em] down.  Now that your gut has settled, you feel imbued with an odd, ripe sensation; your horse belly bulges ever so slightly with unfertilized eggs and you feel red, soft and ready.  You begin to shrug your clothes off eagerly; having recovered himself slightly [benoit name] shrugs out of [benoit eir] trousers, reaching out to you before stopping, blushing furiously.  Grinning kindly at the emasculated basilisk, you lower yourself onto the floor, flare your [hips] casually and then ask if [benoit ey] see... smells anything interesting.

The basilisk needs no further invitation.  In a moment [benoit ey] is upon you, [benoit eir] tight, muscled chest is pressed against your [ass], [benoit eir] hands moving over your own fertile belly and the head of [benoit eir] dick pushed against your moist [vagina].[if (hasCock())]  [benoit Ey] deliberately moves [benoit eir] hand over [oneCock] before trapping it in [benoit eir] warm grasp.   It quickly hardens against [benoit eir] warm, smooth friction.[/if]  Used to your body now despite [benoit eir] blindness, [benoit ey] slides straight into your moist depths, making you coo as [benoit eir] hard, smooth spur glides across your sensitive walls, slowly bringing himself out before thrusting himself in again, working more and more of [benoit eir] long length into you.   Never quite able to control himself around your body, it's obvious in the strain of the muscles pressed against you and the raggedness of [benoit eir] breath upon your skin that [benoit ey] is exercising every restraint [benoit ey] has not to fuck you into the ground; [benoit ey] pushes [benoit eir] dick downwards with each return thrust to bump deliberately against your [clit], sending irresistible spasms of pleasure chiming through you.  You slowly move forwards until your arms are braced against the wall, before gritting over your shoulder to [benoit em] to stop holding back.  [benoit name] pauses for a moment to gather [benoit eir] breath, hilted entirely in your wet cunt, then hooks [benoit eir] strong arms around your back end, entrapping you around [benoit eir] body, before beginning to fuck your softened, ripe body like a jackhammer.  [benoit Ey] pounds into you with everything [benoit ey]'s got, clenching you as your gushing [vagina] deliriously spatters fluids across your entwined bodies.[do fx cuntChange(14, true, true, false)]

You cannot stop yourself from screaming as your orgasm hits, your pussy clenching and wringing [benoit name]'s smooth dick as [benoit ey] continues to slam himself into you until [benoit ey] cannot take your milking any longer and cums in sympathy, clutching you as [benoit ey] fountains thick, warm cum into your fertile depths.  Having your lower body held in place like this makes your orgasm all the more overpowering; you wriggle futilely against the basilisk's strong legs, unable to thrash away the unbearable pleasure.

After what seems like hours of being locked in orgasm together, you finally ride the last of it out.  You stay entwined for the moment, your hands roaming over each other as you enjoy the afterglow.

"Do you sink it will really work?" says [benoit name] eventually, [benoit eir] voice so low it is barely above a murmur. "What if I can only give you males?"  The thought has already occurred to you, but you are feeling in a playful mood.  [benoit Eir] dick is still inside you and has barely softened, despite the volume of cum it is plugging into you; grinning, you push backwards, sitting yourself down so that [benoit ey] is trapped under your bestial weight.  You look over your shoulder and lock eyes with [benoit em] as you very slowly work your powerful hips in a circular motion, back and forth, deliberately working the cock wedged inside of you until it starts to inexorably harden again; [benoit name] closes [benoit eir] eyes and grunts as you abuse [benoit eir] aching sex.  You softly tell [benoit em] as you wring [benoit em] that whether or not you are able to give birth to female basilisks, [benoit ey]'s the father to your children now and that mommy needs- you thrust your hips as far forwards as you can, bending [benoit eir] dick backwards to make your point - service.  Lots and lots of service.  Driven by your words and your merciless sex, [benoit name] closes [benoit eir] eyes, clutches your flanks and helplessly orgasms a second time, spurting one or two more gobs of cum into you before [benoit eir] cock flexes fruitlessly against your sopping walls.

Having milked your stud entirely dry, you get to your hooves, clean yourself up and get dressed.  Before you can leave, [benoit name] feels around and pulls your upper half into a tight hug.

"Bring ze eggs ere," [benoit ey] says huskily.  "Owever zey turn out, I would be honored to raise ze shildren of such a woman as you."  You give [benoit em] a playful punch and say [benoit ey] may regret those words when [benoit ey]'s got a dozen tiny scaly yous tearing up [benoit eir] shop.  You part and take your leave, [benoit eir] hoarse, slightly scared laughter in your ears.[/if][do flag BENOIT_TESTED_BASILISK_WOMB = 1][if (((player.pregnancyType == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Type == "PREGNANCY_BASILISK") && perk.BasiliskWomb))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][if (((((((player.inHeat || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")) || perk.HarpyWomb) || perk.Oviposition) || perk.BasiliskWomb) && ((canGetPregnant() || (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")) || (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS"))))][if ((perk.BasiliskWomb && (flag.BENOIT_TESTED_BASILISK_WOMB == 1)))][if ((canGetPregnant() || (((player.pregnancyType != "PREGNANCY_OVIELIXIR_EGGS") || (player.pregnancy2Type != "PREGNANCY_OVIELIXIR_EGGS")) && !(todo("player.hasUniquePregnancy()")))))][do fx knockUp("PREGNANCY_BENOIT", "INCUBATION_BASILISK")][/if][if (((player.pregnancyIncubation > 0) && (player.pregnancyType == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if (((player.pregnancy2Incubation > 0) && (player.pregnancy2Type == "PREGNANCY_OVIELIXIR_EGGS")))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation, 1)][/if][else][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_BASILISK", "INCUBATION_BASILISK")][/if][/if][/if][do fx createPerk("BasiliskWomb", 0, 0, 0, 0)]

(**Perk Unlocked: Basilisk Womb - You can now give birth to female basilisks.**)[if (!(perk.Oviposition))][do fx createPerk("Oviposition", 0, 0, 0, 0)]
(**Perk Unlocked: Oviposition - You will now regularly lay unfertilized eggs.**)[/if][if ((player.pregnancyType == "PREGNANCY_BASILISK"))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancyIncubation)][/if][if ((player.pregnancy2Type == "PREGNANCY_BASILISK"))][do fx knockUpForce("PREGNANCY_BENOIT", player.pregnancy2Incubation, 1)][/if][do fx sexReward("cum", "Vaginal")][do stat sens += -(2)]

<<<SCENE>>>
---
id: "black_cock.black_cock_description"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:19"
todo: 1
---
[if (todo("isChristmas()"))]

There is also a large marquee-style tent made with black canvas. Smoke rises out of an open flap in the rear. There is a wooden sign next to the front flap depicting a small black rooster; beneath its yellow feet the words "The Black Cock" are etched into the old sign. Around the sign there is a festive Christmas wreath with flickering candles. The smell of greasy food and sweets wafts out of the open entrance.[else]

There is also a large marquee-style tent made with black canvas. Smoke rises from a metal pipe sticking out of a hole in the top. You see a wooden sign next to the front flap depicting a small black rooster; beneath its yellow feet the words "The Black Cock" are etched into the old sign. The smell of greasy food and sweets wafts out of the open entrance.[/if]

<<<SCENE>>>
---
id: "black_cock.enter_the_black_cock"
npc: "black_cock"
image: "location-bazaar-theblackcock"
gates: []
effects: []
choices: [{"label": "Check Menu", "goto": "black_cock.check_food_menu"}, {"label": "Staff", "goto": "black_cock.check_staff"}, {"label": "Patrons", "goto": "black_cock.check_patrons"}, {"label": "Leave", "goto": "bazaar.enter_the_bazaar_and_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:24"
todo: 2
---
You enter the tent to find much of what you'd expect: A bunch of wooden tables and a sectioned-off portion in the back where you presume the cooking happens. Next to the flap leading into the kitchen there is a big "keep out" sign stuck into the ground through the tent's bottom. [if (todo("isHalloween()"))]The interior is lit by several carved Jack O'Lanterns on each table, emitting a warm glow from flickering flames that cast dancing shapes along the walls.[else][if (todo("isChristmas()"))]The interior is lit by a combination of black rooster-shaped candles on each table and a large globe sitting in the center of the tent. It looks like they just dumped the glowing creamy fluid from all the small globes into a larger one. You also see a big festive tree tucked into the corner decorated with glowing frosting… oh... wait, that's not frosting.[else]The interior is lit by what looks like round globes on each table, each of which is filled with a thick creamy liquid that emits a pale glow.[/if][/if][if ((flag.BLACK_COCK_MET_ANITA == 0))]

There is a harpy lady sitting next to a sign promising she'll sing if you pay her 5 gems.[else]

Anita sits next to a sign promising she'll sing for you if you pay her 5 gems.[/if][if ((flag.BLACK_COCK_MET_ANDY == 0))]

There is an odd satyr going about the place serving customers.[else]

Andy walks around the tables serving customers.[/if][if ((flag.BLACK_COCK_MET_FRIDA == 0))]

There is also an echidna-morph leaning on a counter towards the back of the tent.[else]

Frida leans on a counter towards the back of the tent, looking a little bored.[/if]

<<<SCENE>>>
---
id: "black_cock.check_food_menu"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "item.shortName", "goto": "black_cock.order_food_to_go"}, {"label": "foodName", "goto": "black_cock.order_food_plate"}, {"label": "foodName", "goto": "black_cock.order_food_plate", "if": "((todo(\"isThanksgiving()\") || todo(\"isChristmas()\")))"}, {"label": "foodName", "goto": "black_cock.order_food_plate", "if": "(todo(\"isAprilFools()\"))"}, {"label": "Back", "goto": "black_cock.enter_the_black_cock"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:53"
todo: 26
---
[if ((isBiped() || isGoo()))]You sit on one of the vacant chairs surrounding a table.[else]You [if (isNaga())]slither[else]walk[/if] to a vacant spot not occupied by any chair.[/if] Someone has already left a menu for you to look through. How nice!

**<u>Food to Go</u>**
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 5] gems
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 3] gems
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 10] gems
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 5] gems
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 100] gems

**<u>Special Meals</u>**
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "Giant Burger"][/if] - [$ 8] gems
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "P. Potatoes"][/if] - [$ 5] gems
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "Spicy Chilli"][/if] - [$ 7] gems
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "Prot. Shake"][/if] - [$ 10] gems
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "Funnel Cake"][/if] - [$ 4] gems[if ((todo("isThanksgiving()") || todo("isChristmas()")))]

**<u>Holiday Meals</u>**
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "R.Tk. Dinner"][/if] - [$ 10] gems
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "G.Ham Dinner"][/if] - [$ 10] gems[/if][if (todo("isAprilFools()"))]

**<u>Strange Meals</u>**
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ "MysteryMeat"][/if] - [$ 12] gems[/if]

<<<SCENE>>>
---
id: "black_cock.add_food_to_go"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "item.shortName", "goto": "black_cock.order_food_to_go"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:86"
todo: 3
---
[$ todo("capitalizeFirstLetter(item.longName)")] - [$ 0] gems

<<<SCENE>>>
---
id: "black_cock.order_food_to_go"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:95"
todo: 0
---
[if ((player.gems < 0))]**You do not have sufficient gems to order that. Damn!**[do goto black_cock.check_food_menu][else][do stat gems -= 0][do fx takeItem("item")][do goto black_cock.check_food_menu][/if]

<<<SCENE>>>
---
id: "black_cock.add_food_plate"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "foodName", "goto": "black_cock.order_food_plate"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:107"
todo: 1
---
[if (("Mystery Meat" != ""))][$ "Mystery Meat"][else][$ 0][/if] - [$ 0] gems

<<<SCENE>>>
---
id: "black_cock.order_food_plate"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:135"
todo: 278
---
[if ((player.gems < 0))]**You do not have sufficient gems to order that. Damn!**[do goto black_cock.check_food_menu][else][if ((((player.hunger >= (todo("player.maxHunger()") - 10)) && (flag.HUNGER_ENABLED > 0)) || (status.Fullness && (flag.HUNGER_ENABLED == 0))))]**You are too full to consider eating that.**[do goto black_cock.check_food_menu][else][do stat gems -= 0][$ 0][if ((0 == "Rhino Steak"))][do fx refillHunger(40)][if (((roll("black_cock.order_food_plate#1:0", 3) == 0) && (player.str < 100)))][if ((player.str < 50))]

Shivering, you feel a feverish sensation that reminds you of the last time you got sick. Thankfully, it passes swiftly, leaving slightly enhanced strength in its wake.[do stat str += 0.5][else]

Heat builds in your muscles, their already-potent mass shifting slightly as they gain even more strength.[/if][do stat str += 0.5][/if][if (((roll("black_cock.order_food_plate#1:1", 3) == 0) && (player.tou < 100)))]

You thump your chest and grin - your foes will have a harder time taking you down while you're fortified by liquid courage.[do stat tou += 1][/if][if ((((roll("black_cock.order_food_plate#1:2", 2) == 0) && (player.spe > 80)) && (player.str >= 50)))]

You begin to feel that the size of your muscles is starting to slow you down.[do fx addCurse("spe", 1, 1)][/if][if ((((roll("black_cock.order_food_plate#1:3", 3) == 0) && (player.tou < 50)) && ((0 + 1) < (3 + player.additionalTransformationChances))))]

Your skin feels clammy and a little rubbery. You touch yourself experimentally and notice that you can barely feel the pressure from your fingertips. Consumed with curiosity, you punch yourself lightly in the arm; the most you feel is a dull throb![do stat sens += -(1)][/if][if (((((roll("black_cock.order_food_plate#1:4", 3) == 0) && (player.inte > 15)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.count == 2)))]

You shake your head and struggle to gather your thoughts, feeling a bit slow.[do fx addCurse("int", 1, 1)][/if][if (((((roll("black_cock.order_food_plate#2:5", 3) == 0) && (todo("player.racialScore(Races.RHINO, false)") >= 2)) && ((roll("black_cock.order_food_plate#4:6", 2) == 0) || !(player.inRut))) && hasCock()))][do fx goIntoRut(true)][/if][if (((((((roll("black_cock.order_food_plate#5:7", 4) == 0) && ((0 + 1) < 0)) && (player.horns.type != todo("Horns.UNICORN"))) && (player.horns.type != todo("Horns.ORCHID"))) && (player.ears.type == todo("Ears.HORSE"))) && (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))) || (todo("player.racialScore(Races.HORSE, false)") >= 3))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the **sharp nub of a horns protruding from the center of your forehead** and growing. Once it's complete you estimate it to be about six inches long.[/if][if ((((((roll("black_cock.order_food_plate#14:8", 4) == 0) && (((0 + 1) + 1) < 0)) && (player.horns.type == todo("Horns.UNICORN"))) && (player.horns.count > 0)) && (player.horns.count < 12)))]

You begin to feel an intense pinching sensation in your central horns as it pushes out, growing longer and larger. You reach up and find **it has developed its own cute little spiral,** you estimate it to be about a foot long, two inches thick and very sturdy, a very useful natural weapon.[/if][if (((((roll("black_cock.order_food_plate#16:9", 4) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.wings.type > todo("Wings.NONE"))))]

A wave of tightness spreads through your back, and it feels as if someone is stabbing a dagger into each of your shoulder-blades. After a moment the pain passes, though your wings are gone![/if][if (((((roll("black_cock.order_food_plate#19:10", 4) == 0) && (((((0 + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && ((todo("player.hasCoat()") || (player.skinColor != "gray")) || (player.skinAdj != "tough"))))]

[if (todo("player.hasCoat()"))][if ((todo("player.coatType()") == todo("Skin.FUR")))]You feel an itching sensation as your fur beings to fall off in clumps, **revealing tough gray skin** beneath it.[else][if ((todo("player.coatType()") == todo("Skin.SCALES")))]You feel an odd rolling sensation as your scales begin to shift, spreading and reforming as they grow and disappear, **becoming tough gray skin**.[/if][/if][else][if ((todo("player.skin.base.type") == todo("Skin.GOO")))]You feel an itchy sensation as your gooey skin solidifies and thickens, **becoming tough gray skin**.[else][if ((todo("player.skin.base.type") == todo("Skin.PLAIN")))][else]You feel an itchy sensation as your [skin base] thickens, **becoming tough gray skin**.[/if][/if][/if][/if][if (((((roll("black_cock.order_food_plate#31:11", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.arms.type != todo("Arms.HUMAN"))))][if ((player.arms.type == todo("Arms.HARPY")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your feathery arms are shedding their feathery coating. The wing-like shape your arms once had is gone in a matter of moments, leaving [skin.type] behind.[else][if ((player.arms.type == todo("Arms.SPIDER")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your arms' chitinous covering is flaking away. The glossy black coating is soon gone, leaving [skin.type] behind.[/if][/if][/if][if (((((roll("black_cock.order_food_plate#36:12", 4) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.lowerBody != todo("LowerBody.HUMAN"))))][if (isBiped())]You feel an odd sensation in your [feet]. Your [feet] shift and you hear bones cracking as they reform into normal human feet.[/if][/if][if ((((roll("black_cock.order_food_plate#40:13", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.antennae.type > todo("Antennae.NONE"))))]

Your [hair] itches so you give it a scratch, only to have your [antennae] fall to the ground. What a relief. **You've lost your [antennae]!**[/if][if ((((roll("black_cock.order_food_plate#42:14", 4) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")))]

[/if][if ((((roll("black_cock.order_food_plate#44:15", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD > 0)))]

You feel an itching sensation in your scalp as you realize the change. **Your hair is growing normally again!**[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD = 0][/if][if ((((roll("black_cock.order_food_plate#44:16", 4) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if (((((roll("black_cock.order_food_plate#47:17", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.countCocksOfType(CockTypesEnum.RHINO)") < cockTotal())))][do stat lust += 20][/if][if (((((roll("black_cock.order_food_plate#49:18", 3) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.RHINO"))))]

You feel an odd uncomfortable sensation in your ears. Reaching up you find your ears shifting into an open tube shape, once they’re done you flick them around, enjoying the sensation of your new ears swishing through the air. **You now have rhino ears.**[/if][if ((((((roll("black_cock.order_food_plate#52:19", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.RHINO"))) && (player.skinColor == "gray")) && (player.faceType != todo("Face.RHINO"))))]

[/if][if ((((((roll("black_cock.order_food_plate#55:20", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && isBiped()) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tailType != todo("Tail.RHINO"))))][if ((player.tailType > 0))]

You [tail] suddenly goes numb. Looking back you see it changing, twisting and reforming into a long ropy tail with a little [fur color] tuft at the end. **You now have a rhino tail.**[else]

You feel an odd itchy sensation just above your [ass]. Twisting around to inspect it you find a long ropy tail with a little [fur color] tuft on the end. **You now have a rhino tail.**[/if][/if][if ((((((roll("black_cock.order_food_plate#58:21", 4) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type != todo("Horns.RHINO"))) && (player.horns.type != todo("Horns.ORCHID"))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the sharp nub of a horns protruding from the center of your forehead and growing. Once it'sits complete you estimate it to be about six inches long. If it were sharper and a little longer it would make a useful natural weapon.[/if][if ((((((roll("black_cock.order_food_plate#63:22", 4) == 0) && (((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type == todo("Horns.RHINO"))) && (player.horns.count == 1)))]

You begin to feel an annoying tingling sensation at the edge of your nose, above your field of vision. Reaching up you feel the sharp edge of a curved horns growing out the edge of your face. The itchy tingle continues as you feel both of your horns become sharp and tall. You estimate your older horns to be a mere seven inches and your new horns to be around a foot long. They’ll be useful natural weapons.
**(Gained physical special: Upheaval! Any time you lose your rhino face or horns, you will lose this ability.)**[/if][if ((((((roll("black_cock.order_food_plate#67:23", 3) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.smallestCockLength()") < 10)) && ((cockTotal() - todo("player.countCocksOfType(CockTypesEnum.RHINO)")) > 0)))]

[do fx lengthChange(todo("i2"), 0)][/if][if (((((roll("black_cock.order_food_plate#75:26", 3) == 0) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasBalls()) && (player.ballSize < 4)))][if ((player.ballSize <= 2))]

A flash of warmth passes through you and a sudden weight develops in your groin. You pause to examine the changes and your roving fingers discover your [$ todo("simpleBallsDescript()")] have grown larger than a human's.[/if][if ((player.ballSize > 2))]

A sudden onset of heat envelops your groin, focusing on your [sack]. Walking becomes difficult as you discover your [$ todo("simpleBallsDescript()")] have enlarged again.[/if][do stat lib += 1][do stat lust += 3][do stat ballSize += 1][/if][if (((((roll("black_cock.order_food_plate#77:27", 3) == 0) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 40)))][if (!(status.BonusVCapacity))][do fx createStatusEffect("BonusVCapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusVCapacity", 1, 5)]

There is a sudden... emptiness within your [vag]. Somehow you know you could accommodate even larger... insertions.[/if][if (((((roll("black_cock.order_food_plate#77:28", 3) == 0) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 60)))][if ((statusv("BonusACapacity", 1) < 60))][if (!(status.BonusACapacity))][do fx createStatusEffect("BonusACapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusACapacity", 1, 5)]

You feel... more accommodating somehow. Your [asshole] is tingling a bit, and though it doesn't seem to have loosened, it has grown more elastic.[/if][/if][if ((((roll("black_cock.order_food_plate#77:29", 2) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.tallness < 102)))][if ((6 < 3))]

You shift uncomfortably as you realize you feel off balance. Gazing down, you realize you have grown SLIGHTLY taller.[/if][if (((6 >= 3) && (6 < 6)))]

You feel dizzy and slightly off, but quickly realize it's due to a sudden increase in height.[/if][if ((6 == 6))]

Staggering forwards, you clutch at your head dizzily. You spend a moment getting your balance, and stand up, feeling noticeably taller.[/if][do stat tallness += 6][/if][if (((roll("black_cock.order_food_plate#77:31", 2) == 0) && (player.tone < 80)))][if ((player.tone < 50))][do fx modTone(80, (2 + roll("black_cock.order_food_plate#77:32", 2)))][else][do fx modTone(80, (1 + roll("black_cock.order_food_plate#77:33", 2)))][/if][/if][if (((roll("black_cock.order_food_plate#77:34", 2) == 0) && (player.thickness < 80)))][if ((player.thickness < 50))][do fx modThickness(80, (2 + roll("black_cock.order_food_plate#77:35", 2)))][else][do fx modThickness(80, (1 + roll("black_cock.order_food_plate#77:36", 2)))][/if][/if][if ((((roll("black_cock.order_food_plate#77:37", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED > 0)))]

You feel a tingling sensation in your scalp. After a few seconds it stops… that was odd.[do flag INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED = 0][/if][do flag TIMES_TRANSFORMED += (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][if ((0 == "Echidna Cake"))][do fx refillHunger(40)][if (((((roll("black_cock.order_food_plate#78:38", 4) == 0) && (0 < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")) && todo("CoC.instance.transformations.HairQuill.isPossible()")))]

[/if][if ((((roll("black_cock.order_food_plate#81:39", 4) == 0) && ((0 + 1) < 0)) && (player.arms.type == todo("Arms.HARPY"))))]

Your arm feathers fall out completely, **leaving only the [$ todo("player.skinFurScales()")] underneath.**[/if][if ((((roll("black_cock.order_food_plate#84:40", 3) == 0) && (((0 + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if ((((roll("black_cock.order_food_plate#87:41", 3) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.eyes.type == todo("Eyes.SPIDER"))))]

Your two forehead eyes start throbbing painfully, your sight in them eventually going dark. You touch your forehead to inspect your eyes, only to find out that they have disappeared. **You only have two eyes now!**[/if][if (((((roll("black_cock.order_food_plate#90:43", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && !(todo("player.isFurCovered()"))))]

You shiver, feeling a bit cold. Just as you begin to wish for something to cover up with, it seems your request is granted; **fur begins to grow all over your body!** You tug at the tufts in alarm, but they're firmly rooted and... actually pretty soft. Huh. [/if][if (((((roll("black_cock.order_food_plate#93:44", 3) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.ECHIDNA"))))]

[if ((player.ears.type == todo("Ears.LIZARD")))]You feel a strange itching in your reptilian ears. As you scratch them, you can feel their scales flaking away, leaving you with smooth, rounded holes for ears.[else]Tightness centers on your scalp, pulling your ears down from their normal shape into small bumps with holes in their centers.[/if] **You now have echidna ears!**[/if][if (((((roll("black_cock.order_food_plate#97:45", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType != todo("Tail.ECHIDNA"))))]

[if ((player.tailType == todo("Tail.NONE")))]You feel a brief pinch at the base of your spine. Reaching behind yourself, you find that a small stump has formed above your [ass], just barely enough to qualify as a tail.[else][if ((player.tailType == todo("Tail.HARPY")))]You feel a soft tingle as your tail feathers fall out one by one, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RABBIT")))]Your tiny, poofy bunny tail begins to feel chilly as its fur falls out in clumps, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.COW")))]Your ropey cow tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.CAT")))]Your long cat tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.DOG")))]Your wagging dog tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.WOLF")))]Your wagging wolf tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.KANGAROO")))]Your tapered kangaroo tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if (((player.tailType == todo("Tail.LIZARD")) || (player.tailType == todo("Tail.DRACONIC"))))]Your long, tapered tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. You now have an echidna tail![else][if ((player.tailType == todo("Tail.FOX")))]Your swishing fox tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RACCOON")))]Your ringed raccoon tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.HORSE")))][if (isTaur())]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. This new, mismatched tail looks a bit odd on your horse lower body.[else]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[/if][else][if ((player.tailType == todo("Tail.MOUSE")))]Your bald mouse tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.FERRET")))]Your tapered ferret tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RHINO")))]The tip of your long rino tail begins to itch as the fur begins to fall out. The entire length of your tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else]You groan as you feel your tail shifting and reforming. By the time the sensation is over, you find that you have a little stump for a tail.[/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if] **You now have an echidna tail!**[/if][if (((((((roll("black_cock.order_food_plate#116:46", 3) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && player.tailType) && todo("Tail.ECHIDNA")) && (player.lowerBody != todo("LowerBody.ECHIDNA"))))]

[if ((player.lowerBody == todo("LowerBody.CENTAUR")))]You collapse to the ground, a sharp pain encompassing your equine lower body. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a horse. You have just two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.NAGA")))]You collapse to the ground, a sharp pain encompassing your serpentine tail. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a snake. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.GOO")))]You collapse to the ground, a sharp pain encompassing your amorphous lower half. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have a gooey lower body. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.HUMAN")))]You feel a sharp stinging at your toenails that only grows worse by the second. As you inspect your aching toes, you’re shocked to see that your toenails are lengthening, eventually becoming fierce claws. It would seem that the bottoms of your feet have changed as well. They’ve become padded![else][if (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))))]You nearly drop to the ground as a fuzzy sensation erupts at your hooves. Have they gone to sleep? As you inspect your feet, you find that they are no longer hooved! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((((((player.lowerBody == todo("LowerBody.HARPY")) || (player.lowerBody == todo("LowerBody.DEMONIC_CLAWS"))) || (player.lowerBody == todo("LowerBody.DEMONIC_HIGH_HEELS"))) || (player.lowerBody == todo("LowerBody.LIZARD"))) || (player.lowerBody == todo("LowerBody.DRAGON"))))]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if (((((((((player.lowerBody == todo("LowerBody.CAT")) || (player.lowerBody == todo("LowerBody.DOG"))) || (player.lowerBody == todo("LowerBody.FOX"))) || (player.lowerBody == todo("LowerBody.WOLF"))) || (player.lowerBody == todo("LowerBody.KANGAROO"))) || (player.lowerBody == todo("LowerBody.BUNNY"))) || (player.lowerBody == todo("LowerBody.RACCOON"))) || (player.lowerBody == todo("LowerBody.FERRET"))))]Ow! What’s wrong with your paws? They hurt! You sit down, taking a moment to inspect your aching paws. What’s this? It would appear that they’ve changed! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[/if][/if][/if][/if][/if][/if][/if] **They actually look like the feet of an echidna!**[/if][if ((((((roll("black_cock.order_food_plate#142:48", 3) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tongue.type != todo("Tongue.ECHIDNA"))))]

You feel an uncomfortable pressure in your tongue as it begins to shift and change. Within moments, you are able to behold your long, thin tongue. It has to be at least a foot long. **You now have an echidna tongue!**[/if][if ((((((roll("black_cock.order_food_plate#147:49", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 1)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.hairType == todo("Hair.NORMAL"))))]

[/if][if (((((((roll("black_cock.order_food_plate#150:50", 4) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.isFurCovered()")) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType == todo("Tail.ECHIDNA"))) && (player.tongue.type == todo("Tongue.ECHIDNA"))))]

[/if][if (((((roll("black_cock.order_food_plate#155:51", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 0)))]

Your scalp tingles oddly. In a panic, you reach up to your [hair], but thankfully it appears unchanged.
(**Your hair has stopped growing.**)[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD += 1][/if][if (((((roll("black_cock.order_food_plate#157:52", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (player.cumMultiplier < 25)))][if ((balls() == 0))]

You feel a churning inside your gut as something inside you changes.[/if][if (hasBalls())]

You feel a churning in your [balls]. It quickly settles, leaving them feeling somewhat more dense.[/if] A bit of milky pre dribbles from your [cocks], pushed out by the change.[/if][if ((((((roll("black_cock.order_food_plate#158:55", 3) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (gender() == todo("Gender.GENDER_MALE"))) && (todo("player.averageBreastSize()") > 2)) && (flag.HYPER_HAPPY == 0)))]

You cup your tits as they begin to tingle strangely. You can actually feel them getting smaller in your hands![do fx shrinkTits()][/if][if (((((roll("black_cock.order_food_plate#163:57", 3) == 0) && ((roll("black_cock.order_food_plate#163:58", 2) == 0) || !(player.inHeat))) && hasVagina()) && (statusv("Heat", 2) < 30)))][do fx goIntoHeat(true)][/if][if (((roll("black_cock.order_food_plate#163:59", 2) == 0) && (player.thickness < 90)))][do fx modThickness(90, 2)][/if][if ((((((roll("black_cock.order_food_plate#163:60", 2.4) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && ((isMale() ? "m" : "f") == "f")) && (player.hips.type < 14)))]

After finishing, you find that your gait has changed. Did your [hips] widen?[/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][if ((0 == "Giant Burger"))][do fx refillHunger(70)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 4)][/if][else][if ((0 == "P. Potatoes"))][do fx refillHunger(70)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 2)][/if][else][if ((0 == "Spicy Chilli"))][do fx refillHunger(60)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 1)][/if][else][if ((0 == "Prot. Shake"))][do fx refillHunger(30)][do fx modTone(todo("player.maxToneCap()"), 1)][do fx modThickness(0, -(1))][else][if ((0 == "Funnel Cake"))][do fx refillHunger(50)][do fx modTone(0, 2)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 1)][/if][else][if ((0 == "R.Tk. Dinner"))][if ((player.hunger < 60))][do stat hunger = 60][/if][do fx refillHunger(40)][do fx modTone(0, 5)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 2)][/if][else][if ((0 == "G.Ham Dinner"))][if ((player.hunger < 60))][do stat hunger = 60][/if][do fx refillHunger(40)][do fx modTone(0, 2)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 5)][/if][else][if ((0 == "MysteryMeat"))][do fx refillHunger(50)][if ((((0 < 0) && (roll("black_cock.order_food_plate#177:64", 3) == 0)) && (player.ears.type != todo("Ears.DRAGON"))))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.ears.type != todo("Ears.ELFIN"))) && ((0 + 1) < 0)) && (roll("black_cock.order_food_plate#181:65", 3) == 0)))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.faceType != todo("Face.SALAMANDER_FANGS"))) && (((0 + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#184:66", 3) == 0)))][pg][/if][if (((player.wings.type == todo("Wings.NONE")) && (roll("black_cock.order_food_plate#186:67", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.DISPLACER_TENTACLES")) && (roll("black_cock.order_food_plate#188:68", 3) == 0)) && (((((0 + 1) + 1) + 1) + 1) < 0)))][pg][/if][if (((((player.tailType != todo("Tail.DEMONIC")) && (player.horns.count > 0)) && (roll("black_cock.order_food_plate#190:69", 4) == 0)) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.AVIAN")) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#192:70", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.WOLF_COLLAR")) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#194:71", 3) == 0)))][pg][/if][if (((!(status.BlackNipples) && (roll("black_cock.order_food_plate#195:72", 3) == 0)) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.order_food_plate#196:73", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type != todo("Ears.PIG"))))][pg][/if][if ((((player.arms.type != todo("Arms.KRAKEN")) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#199:74", 3) == 0)))][pg][/if][if ((((player.arms.type != todo("Arms.PHOENIX")) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#201:75", 3) == 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.GRYPHON")) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#203:76", 3) == 0)))][pg][/if][if (((player.tongue.type != todo("Tongue.DEMONIC")) && (roll("black_cock.order_food_plate#205:77", 3) == 0)))][pg][/if][if (((((player.tailType != todo("Tail.BEAR")) && (player.lowerBody == todo("LowerBody.BEAR"))) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#208:78", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.SNAIL_SHELL")) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#210:79", 3) == 0)))][pg][/if][if (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.faceType == todo("Face.FIRE_SNAIL"))) && (player.antennae.type != todo("Antennae.FIRE_SNAIL"))) && (roll("black_cock.order_food_plate#213:80", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.KIRIN")) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#215:81", 3) == 0)))][pg][/if][if ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#216:82", 3) == 0)) && (player.tongue.type != todo("Tongue.DRACONIC"))))][pg][/if][if (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.antennae.type != todo("Antennae.BEE"))) && (roll("black_cock.order_food_plate#219:83", 3) == 0)))][pg][/if][if ((((player.eyes.type != todo("Eyes.BLACK_EYES_SAND_TRAP")) && (roll("black_cock.order_food_plate#221:84", 3) == 0)) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.faceType != todo("Face.ANIMAL_TOOTHS")) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#223:85", 3) == 0)))][pg][/if][if ((((player.wings.type == todo("Wings.NONE")) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#225:86", 3) == 0)))][pg][/if][if ((((roll("black_cock.order_food_plate#226:87", 3) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.horns.type == todo("Horns.NONE"))))]

You feel an immense pressure from your forehead, and you reach up, feeling the nubs of two new horns.[/if][if ((((roll("black_cock.order_food_plate#229:88", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.DEER"))))][pg][/if][if ((((player.arms.type != todo("Arms.ANT")) && ((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#232:89", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.tailType != todo("Tail.SCORPION"))) && (roll("black_cock.order_food_plate#234:90", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.LION")) && ((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#236:91", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#237:92", 3) == 0)) && (player.tailType != todo("Tail.COW"))))][pg][/if][if (((todo("transformations.HairCrazy.isPossible()") && ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#240:93", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#241:94", 3) == 0)) && (player.ears.type != todo("Ears.INSECT"))))][pg][/if][if (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#243:95", 3) == 0)) && (player.eyes.type != todo("Eyes.MOTH"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasBattleTattoo()"))) && (roll("black_cock.order_food_plate#248:96", 3) == 0)) && (((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.order_food_plate#249:97", 3) == 0) && ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type == todo("Arms.ONI"))))][pg][/if][if ((((roll("black_cock.order_food_plate#253:99", 3) == 0) && (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.wings.type !== todo("Wings.VAMPIRE"))))][pg][if (todo("player.isGooSkin()"))][pg][/if][/if][if ((((roll("black_cock.order_food_plate#257:100", 3) == 0) && ((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType != todo("Face.RED_PANDA"))))][pg][/if][if (((!(todo("InCollection(Arms.SPIDER)")) && (((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.order_food_plate#261:101", 3) == 0)))][pg][/if][if (((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#262:102", 3) == 0)) && (player.lowerBody == todo("LowerBody.HUMAN"))))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.hairType != todo("Hair.NORMAL"))) && (roll("black_cock.order_food_plate#265:103", 3) == 0)))][pg][/if][if ((((roll("black_cock.order_food_plate#266:104", 3) == 0) && todo("transformations.LowerBodyDog(2).isPossible()")) && ((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.order_food_plate#268:105", 3) == 0)) && (player.eyes.type == todo("Eyes.HUMAN"))))]Aw gosh, you feel tired as hell, it’s like you spent the better part of yesterday night working on some stupid project. Truth is with those darkened eyelids of yours you might just have. That said, perhaps you should think of it less like a sign of fatigue and more like a sign of demonic nature because you easily imagine these on the faces of small fiends or possessed people too. **Seems like you have darkened eyelids now.**[/if][if ((((roll("black_cock.order_food_plate#270:106", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.CLOVEN_HOOFED"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasGlyphTattoo()"))) && (roll("black_cock.order_food_plate#275:107", 3) == 0)) && (((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.order_food_plate#276:108", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.BAT"))))][pg][/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][do fx refillHunger(50)][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][if (!(status.Fullness))][do fx createStatusEffect("Fullness", 4, 0, 0, 0)][else][do fx changeStatusValue("Fullness", 1, 4)][/if][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "black_cock.eat_food_nom_nom"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:152"
todo: 277
---
[$ 0][if ((0 == "Rhino Steak"))][do fx refillHunger(40)][if (((roll("black_cock.eat_food_nom_nom#0:0", 3) == 0) && (player.str < 100)))][if ((player.str < 50))]

Shivering, you feel a feverish sensation that reminds you of the last time you got sick. Thankfully, it passes swiftly, leaving slightly enhanced strength in its wake.[do stat str += 0.5][else]

Heat builds in your muscles, their already-potent mass shifting slightly as they gain even more strength.[/if][do stat str += 0.5][/if][if (((roll("black_cock.eat_food_nom_nom#0:1", 3) == 0) && (player.tou < 100)))]

You thump your chest and grin - your foes will have a harder time taking you down while you're fortified by liquid courage.[do stat tou += 1][/if][if ((((roll("black_cock.eat_food_nom_nom#0:2", 2) == 0) && (player.spe > 80)) && (player.str >= 50)))]

You begin to feel that the size of your muscles is starting to slow you down.[do fx addCurse("spe", 1, 1)][/if][if ((((roll("black_cock.eat_food_nom_nom#0:3", 3) == 0) && (player.tou < 50)) && ((0 + 1) < (3 + player.additionalTransformationChances))))]

Your skin feels clammy and a little rubbery. You touch yourself experimentally and notice that you can barely feel the pressure from your fingertips. Consumed with curiosity, you punch yourself lightly in the arm; the most you feel is a dull throb![do stat sens += -(1)][/if][if (((((roll("black_cock.eat_food_nom_nom#0:4", 3) == 0) && (player.inte > 15)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.count == 2)))]

You shake your head and struggle to gather your thoughts, feeling a bit slow.[do fx addCurse("int", 1, 1)][/if][if (((((roll("black_cock.eat_food_nom_nom#1:5", 3) == 0) && (todo("player.racialScore(Races.RHINO, false)") >= 2)) && ((roll("black_cock.eat_food_nom_nom#3:6", 2) == 0) || !(player.inRut))) && hasCock()))][do fx goIntoRut(true)][/if][if (((((((roll("black_cock.eat_food_nom_nom#4:7", 4) == 0) && ((0 + 1) < 0)) && (player.horns.type != todo("Horns.UNICORN"))) && (player.horns.type != todo("Horns.ORCHID"))) && (player.ears.type == todo("Ears.HORSE"))) && (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))) || (todo("player.racialScore(Races.HORSE, false)") >= 3))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the **sharp nub of a horns protruding from the center of your forehead** and growing. Once it's complete you estimate it to be about six inches long.[/if][if ((((((roll("black_cock.eat_food_nom_nom#13:8", 4) == 0) && (((0 + 1) + 1) < 0)) && (player.horns.type == todo("Horns.UNICORN"))) && (player.horns.count > 0)) && (player.horns.count < 12)))]

You begin to feel an intense pinching sensation in your central horns as it pushes out, growing longer and larger. You reach up and find **it has developed its own cute little spiral,** you estimate it to be about a foot long, two inches thick and very sturdy, a very useful natural weapon.[/if][if (((((roll("black_cock.eat_food_nom_nom#15:9", 4) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.wings.type > todo("Wings.NONE"))))]

A wave of tightness spreads through your back, and it feels as if someone is stabbing a dagger into each of your shoulder-blades. After a moment the pain passes, though your wings are gone![/if][if (((((roll("black_cock.eat_food_nom_nom#18:10", 4) == 0) && (((((0 + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && ((todo("player.hasCoat()") || (player.skinColor != "gray")) || (player.skinAdj != "tough"))))]

[if (todo("player.hasCoat()"))][if ((todo("player.coatType()") == todo("Skin.FUR")))]You feel an itching sensation as your fur beings to fall off in clumps, **revealing tough gray skin** beneath it.[else][if ((todo("player.coatType()") == todo("Skin.SCALES")))]You feel an odd rolling sensation as your scales begin to shift, spreading and reforming as they grow and disappear, **becoming tough gray skin**.[/if][/if][else][if ((todo("player.skin.base.type") == todo("Skin.GOO")))]You feel an itchy sensation as your gooey skin solidifies and thickens, **becoming tough gray skin**.[else][if ((todo("player.skin.base.type") == todo("Skin.PLAIN")))][else]You feel an itchy sensation as your [skin base] thickens, **becoming tough gray skin**.[/if][/if][/if][/if][if (((((roll("black_cock.eat_food_nom_nom#30:11", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.arms.type != todo("Arms.HUMAN"))))][if ((player.arms.type == todo("Arms.HARPY")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your feathery arms are shedding their feathery coating. The wing-like shape your arms once had is gone in a matter of moments, leaving [skin.type] behind.[else][if ((player.arms.type == todo("Arms.SPIDER")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your arms' chitinous covering is flaking away. The glossy black coating is soon gone, leaving [skin.type] behind.[/if][/if][/if][if (((((roll("black_cock.eat_food_nom_nom#35:12", 4) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.lowerBody != todo("LowerBody.HUMAN"))))][if (isBiped())]You feel an odd sensation in your [feet]. Your [feet] shift and you hear bones cracking as they reform into normal human feet.[/if][/if][if ((((roll("black_cock.eat_food_nom_nom#39:13", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.antennae.type > todo("Antennae.NONE"))))]

Your [hair] itches so you give it a scratch, only to have your [antennae] fall to the ground. What a relief. **You've lost your [antennae]!**[/if][if ((((roll("black_cock.eat_food_nom_nom#41:14", 4) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")))]

[/if][if ((((roll("black_cock.eat_food_nom_nom#43:15", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD > 0)))]

You feel an itching sensation in your scalp as you realize the change. **Your hair is growing normally again!**[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD = 0][/if][if ((((roll("black_cock.eat_food_nom_nom#43:16", 4) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if (((((roll("black_cock.eat_food_nom_nom#46:17", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.countCocksOfType(CockTypesEnum.RHINO)") < cockTotal())))][do stat lust += 20][/if][if (((((roll("black_cock.eat_food_nom_nom#48:18", 3) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.RHINO"))))]

You feel an odd uncomfortable sensation in your ears. Reaching up you find your ears shifting into an open tube shape, once they’re done you flick them around, enjoying the sensation of your new ears swishing through the air. **You now have rhino ears.**[/if][if ((((((roll("black_cock.eat_food_nom_nom#51:19", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.RHINO"))) && (player.skinColor == "gray")) && (player.faceType != todo("Face.RHINO"))))]

[/if][if ((((((roll("black_cock.eat_food_nom_nom#54:20", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && isBiped()) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tailType != todo("Tail.RHINO"))))][if ((player.tailType > 0))]

You [tail] suddenly goes numb. Looking back you see it changing, twisting and reforming into a long ropy tail with a little [fur color] tuft at the end. **You now have a rhino tail.**[else]

You feel an odd itchy sensation just above your [ass]. Twisting around to inspect it you find a long ropy tail with a little [fur color] tuft on the end. **You now have a rhino tail.**[/if][/if][if ((((((roll("black_cock.eat_food_nom_nom#57:21", 4) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type != todo("Horns.RHINO"))) && (player.horns.type != todo("Horns.ORCHID"))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the sharp nub of a horns protruding from the center of your forehead and growing. Once it'sits complete you estimate it to be about six inches long. If it were sharper and a little longer it would make a useful natural weapon.[/if][if ((((((roll("black_cock.eat_food_nom_nom#62:22", 4) == 0) && (((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type == todo("Horns.RHINO"))) && (player.horns.count == 1)))]

You begin to feel an annoying tingling sensation at the edge of your nose, above your field of vision. Reaching up you feel the sharp edge of a curved horns growing out the edge of your face. The itchy tingle continues as you feel both of your horns become sharp and tall. You estimate your older horns to be a mere seven inches and your new horns to be around a foot long. They’ll be useful natural weapons.
**(Gained physical special: Upheaval! Any time you lose your rhino face or horns, you will lose this ability.)**[/if][if ((((((roll("black_cock.eat_food_nom_nom#66:23", 3) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.smallestCockLength()") < 10)) && ((cockTotal() - todo("player.countCocksOfType(CockTypesEnum.RHINO)")) > 0)))]

[do fx lengthChange(todo("i2"), 0)][/if][if (((((roll("black_cock.eat_food_nom_nom#74:26", 3) == 0) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasBalls()) && (player.ballSize < 4)))][if ((player.ballSize <= 2))]

A flash of warmth passes through you and a sudden weight develops in your groin. You pause to examine the changes and your roving fingers discover your [$ todo("simpleBallsDescript()")] have grown larger than a human's.[/if][if ((player.ballSize > 2))]

A sudden onset of heat envelops your groin, focusing on your [sack]. Walking becomes difficult as you discover your [$ todo("simpleBallsDescript()")] have enlarged again.[/if][do stat lib += 1][do stat lust += 3][do stat ballSize += 1][/if][if (((((roll("black_cock.eat_food_nom_nom#76:27", 3) == 0) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 40)))][if (!(status.BonusVCapacity))][do fx createStatusEffect("BonusVCapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusVCapacity", 1, 5)]

There is a sudden... emptiness within your [vag]. Somehow you know you could accommodate even larger... insertions.[/if][if (((((roll("black_cock.eat_food_nom_nom#76:28", 3) == 0) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 60)))][if ((statusv("BonusACapacity", 1) < 60))][if (!(status.BonusACapacity))][do fx createStatusEffect("BonusACapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusACapacity", 1, 5)]

You feel... more accommodating somehow. Your [asshole] is tingling a bit, and though it doesn't seem to have loosened, it has grown more elastic.[/if][/if][if ((((roll("black_cock.eat_food_nom_nom#76:29", 2) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.tallness < 102)))][if ((6 < 3))]

You shift uncomfortably as you realize you feel off balance. Gazing down, you realize you have grown SLIGHTLY taller.[/if][if (((6 >= 3) && (6 < 6)))]

You feel dizzy and slightly off, but quickly realize it's due to a sudden increase in height.[/if][if ((6 == 6))]

Staggering forwards, you clutch at your head dizzily. You spend a moment getting your balance, and stand up, feeling noticeably taller.[/if][do stat tallness += 6][/if][if (((roll("black_cock.eat_food_nom_nom#76:31", 2) == 0) && (player.tone < 80)))][if ((player.tone < 50))][do fx modTone(80, (2 + roll("black_cock.eat_food_nom_nom#76:32", 2)))][else][do fx modTone(80, (1 + roll("black_cock.eat_food_nom_nom#76:33", 2)))][/if][/if][if (((roll("black_cock.eat_food_nom_nom#76:34", 2) == 0) && (player.thickness < 80)))][if ((player.thickness < 50))][do fx modThickness(80, (2 + roll("black_cock.eat_food_nom_nom#76:35", 2)))][else][do fx modThickness(80, (1 + roll("black_cock.eat_food_nom_nom#76:36", 2)))][/if][/if][if ((((roll("black_cock.eat_food_nom_nom#76:37", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED > 0)))]

You feel a tingling sensation in your scalp. After a few seconds it stops… that was odd.[do flag INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED = 0][/if][do flag TIMES_TRANSFORMED += (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][if ((0 == "Echidna Cake"))][do fx refillHunger(40)][if (((((roll("black_cock.eat_food_nom_nom#77:38", 4) == 0) && (0 < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")) && todo("CoC.instance.transformations.HairQuill.isPossible()")))]

[/if][if ((((roll("black_cock.eat_food_nom_nom#80:39", 4) == 0) && ((0 + 1) < 0)) && (player.arms.type == todo("Arms.HARPY"))))]

Your arm feathers fall out completely, **leaving only the [$ todo("player.skinFurScales()")] underneath.**[/if][if ((((roll("black_cock.eat_food_nom_nom#83:40", 3) == 0) && (((0 + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if ((((roll("black_cock.eat_food_nom_nom#86:41", 3) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.eyes.type == todo("Eyes.SPIDER"))))]

Your two forehead eyes start throbbing painfully, your sight in them eventually going dark. You touch your forehead to inspect your eyes, only to find out that they have disappeared. **You only have two eyes now!**[/if][if (((((roll("black_cock.eat_food_nom_nom#89:43", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && !(todo("player.isFurCovered()"))))]

You shiver, feeling a bit cold. Just as you begin to wish for something to cover up with, it seems your request is granted; **fur begins to grow all over your body!** You tug at the tufts in alarm, but they're firmly rooted and... actually pretty soft. Huh. [/if][if (((((roll("black_cock.eat_food_nom_nom#92:44", 3) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.ECHIDNA"))))]

[if ((player.ears.type == todo("Ears.LIZARD")))]You feel a strange itching in your reptilian ears. As you scratch them, you can feel their scales flaking away, leaving you with smooth, rounded holes for ears.[else]Tightness centers on your scalp, pulling your ears down from their normal shape into small bumps with holes in their centers.[/if] **You now have echidna ears!**[/if][if (((((roll("black_cock.eat_food_nom_nom#96:45", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType != todo("Tail.ECHIDNA"))))]

[if ((player.tailType == todo("Tail.NONE")))]You feel a brief pinch at the base of your spine. Reaching behind yourself, you find that a small stump has formed above your [ass], just barely enough to qualify as a tail.[else][if ((player.tailType == todo("Tail.HARPY")))]You feel a soft tingle as your tail feathers fall out one by one, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RABBIT")))]Your tiny, poofy bunny tail begins to feel chilly as its fur falls out in clumps, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.COW")))]Your ropey cow tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.CAT")))]Your long cat tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.DOG")))]Your wagging dog tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.WOLF")))]Your wagging wolf tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.KANGAROO")))]Your tapered kangaroo tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if (((player.tailType == todo("Tail.LIZARD")) || (player.tailType == todo("Tail.DRACONIC"))))]Your long, tapered tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. You now have an echidna tail![else][if ((player.tailType == todo("Tail.FOX")))]Your swishing fox tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RACCOON")))]Your ringed raccoon tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.HORSE")))][if (isTaur())]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. This new, mismatched tail looks a bit odd on your horse lower body.[else]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[/if][else][if ((player.tailType == todo("Tail.MOUSE")))]Your bald mouse tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.FERRET")))]Your tapered ferret tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RHINO")))]The tip of your long rino tail begins to itch as the fur begins to fall out. The entire length of your tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else]You groan as you feel your tail shifting and reforming. By the time the sensation is over, you find that you have a little stump for a tail.[/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if] **You now have an echidna tail!**[/if][if (((((((roll("black_cock.eat_food_nom_nom#115:46", 3) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && player.tailType) && todo("Tail.ECHIDNA")) && (player.lowerBody != todo("LowerBody.ECHIDNA"))))]

[if ((player.lowerBody == todo("LowerBody.CENTAUR")))]You collapse to the ground, a sharp pain encompassing your equine lower body. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a horse. You have just two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.NAGA")))]You collapse to the ground, a sharp pain encompassing your serpentine tail. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a snake. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.GOO")))]You collapse to the ground, a sharp pain encompassing your amorphous lower half. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have a gooey lower body. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.HUMAN")))]You feel a sharp stinging at your toenails that only grows worse by the second. As you inspect your aching toes, you’re shocked to see that your toenails are lengthening, eventually becoming fierce claws. It would seem that the bottoms of your feet have changed as well. They’ve become padded![else][if (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))))]You nearly drop to the ground as a fuzzy sensation erupts at your hooves. Have they gone to sleep? As you inspect your feet, you find that they are no longer hooved! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((((((player.lowerBody == todo("LowerBody.HARPY")) || (player.lowerBody == todo("LowerBody.DEMONIC_CLAWS"))) || (player.lowerBody == todo("LowerBody.DEMONIC_HIGH_HEELS"))) || (player.lowerBody == todo("LowerBody.LIZARD"))) || (player.lowerBody == todo("LowerBody.DRAGON"))))]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if (((((((((player.lowerBody == todo("LowerBody.CAT")) || (player.lowerBody == todo("LowerBody.DOG"))) || (player.lowerBody == todo("LowerBody.FOX"))) || (player.lowerBody == todo("LowerBody.WOLF"))) || (player.lowerBody == todo("LowerBody.KANGAROO"))) || (player.lowerBody == todo("LowerBody.BUNNY"))) || (player.lowerBody == todo("LowerBody.RACCOON"))) || (player.lowerBody == todo("LowerBody.FERRET"))))]Ow! What’s wrong with your paws? They hurt! You sit down, taking a moment to inspect your aching paws. What’s this? It would appear that they’ve changed! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[/if][/if][/if][/if][/if][/if][/if] **They actually look like the feet of an echidna!**[/if][if ((((((roll("black_cock.eat_food_nom_nom#141:48", 3) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tongue.type != todo("Tongue.ECHIDNA"))))]

You feel an uncomfortable pressure in your tongue as it begins to shift and change. Within moments, you are able to behold your long, thin tongue. It has to be at least a foot long. **You now have an echidna tongue!**[/if][if ((((((roll("black_cock.eat_food_nom_nom#146:49", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 1)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.hairType == todo("Hair.NORMAL"))))]

[/if][if (((((((roll("black_cock.eat_food_nom_nom#149:50", 4) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.isFurCovered()")) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType == todo("Tail.ECHIDNA"))) && (player.tongue.type == todo("Tongue.ECHIDNA"))))]

[/if][if (((((roll("black_cock.eat_food_nom_nom#154:51", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 0)))]

Your scalp tingles oddly. In a panic, you reach up to your [hair], but thankfully it appears unchanged.
(**Your hair has stopped growing.**)[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD += 1][/if][if (((((roll("black_cock.eat_food_nom_nom#156:52", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (player.cumMultiplier < 25)))][if ((balls() == 0))]

You feel a churning inside your gut as something inside you changes.[/if][if (hasBalls())]

You feel a churning in your [balls]. It quickly settles, leaving them feeling somewhat more dense.[/if] A bit of milky pre dribbles from your [cocks], pushed out by the change.[/if][if ((((((roll("black_cock.eat_food_nom_nom#157:55", 3) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (gender() == todo("Gender.GENDER_MALE"))) && (todo("player.averageBreastSize()") > 2)) && (flag.HYPER_HAPPY == 0)))]

You cup your tits as they begin to tingle strangely. You can actually feel them getting smaller in your hands![do fx shrinkTits()][/if][if (((((roll("black_cock.eat_food_nom_nom#162:57", 3) == 0) && ((roll("black_cock.eat_food_nom_nom#162:58", 2) == 0) || !(player.inHeat))) && hasVagina()) && (statusv("Heat", 2) < 30)))][do fx goIntoHeat(true)][/if][if (((roll("black_cock.eat_food_nom_nom#162:59", 2) == 0) && (player.thickness < 90)))][do fx modThickness(90, 2)][/if][if ((((((roll("black_cock.eat_food_nom_nom#162:60", 2.4) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && ((isMale() ? "m" : "f") == "f")) && (player.hips.type < 14)))]

After finishing, you find that your gait has changed. Did your [hips] widen?[/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][if ((0 == "Giant Burger"))][do fx refillHunger(70)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 4)][/if][else][if ((0 == "P. Potatoes"))][do fx refillHunger(70)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 2)][/if][else][if ((0 == "Spicy Chilli"))][do fx refillHunger(60)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 1)][/if][else][if ((0 == "Prot. Shake"))][do fx refillHunger(30)][do fx modTone(todo("player.maxToneCap()"), 1)][do fx modThickness(0, -(1))][else][if ((0 == "Funnel Cake"))][do fx refillHunger(50)][do fx modTone(0, 2)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 1)][/if][else][if ((0 == "R.Tk. Dinner"))][if ((player.hunger < 60))][do stat hunger = 60][/if][do fx refillHunger(40)][do fx modTone(0, 5)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 2)][/if][else][if ((0 == "G.Ham Dinner"))][if ((player.hunger < 60))][do stat hunger = 60][/if][do fx refillHunger(40)][do fx modTone(0, 2)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 5)][/if][else][if ((0 == "MysteryMeat"))][do fx refillHunger(50)][if ((((0 < 0) && (roll("black_cock.eat_food_nom_nom#176:64", 3) == 0)) && (player.ears.type != todo("Ears.DRAGON"))))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.ears.type != todo("Ears.ELFIN"))) && ((0 + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#180:65", 3) == 0)))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.faceType != todo("Face.SALAMANDER_FANGS"))) && (((0 + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#183:66", 3) == 0)))][pg][/if][if (((player.wings.type == todo("Wings.NONE")) && (roll("black_cock.eat_food_nom_nom#185:67", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.DISPLACER_TENTACLES")) && (roll("black_cock.eat_food_nom_nom#187:68", 3) == 0)) && (((((0 + 1) + 1) + 1) + 1) < 0)))][pg][/if][if (((((player.tailType != todo("Tail.DEMONIC")) && (player.horns.count > 0)) && (roll("black_cock.eat_food_nom_nom#189:69", 4) == 0)) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.AVIAN")) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#191:70", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.WOLF_COLLAR")) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#193:71", 3) == 0)))][pg][/if][if (((!(status.BlackNipples) && (roll("black_cock.eat_food_nom_nom#194:72", 3) == 0)) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#195:73", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type != todo("Ears.PIG"))))][pg][/if][if ((((player.arms.type != todo("Arms.KRAKEN")) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#198:74", 3) == 0)))][pg][/if][if ((((player.arms.type != todo("Arms.PHOENIX")) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#200:75", 3) == 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.GRYPHON")) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#202:76", 3) == 0)))][pg][/if][if (((player.tongue.type != todo("Tongue.DEMONIC")) && (roll("black_cock.eat_food_nom_nom#204:77", 3) == 0)))][pg][/if][if (((((player.tailType != todo("Tail.BEAR")) && (player.lowerBody == todo("LowerBody.BEAR"))) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#207:78", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.SNAIL_SHELL")) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#209:79", 3) == 0)))][pg][/if][if (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.faceType == todo("Face.FIRE_SNAIL"))) && (player.antennae.type != todo("Antennae.FIRE_SNAIL"))) && (roll("black_cock.eat_food_nom_nom#212:80", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.KIRIN")) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#214:81", 3) == 0)))][pg][/if][if ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#215:82", 3) == 0)) && (player.tongue.type != todo("Tongue.DRACONIC"))))][pg][/if][if (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.antennae.type != todo("Antennae.BEE"))) && (roll("black_cock.eat_food_nom_nom#218:83", 3) == 0)))][pg][/if][if ((((player.eyes.type != todo("Eyes.BLACK_EYES_SAND_TRAP")) && (roll("black_cock.eat_food_nom_nom#220:84", 3) == 0)) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.faceType != todo("Face.ANIMAL_TOOTHS")) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#222:85", 3) == 0)))][pg][/if][if ((((player.wings.type == todo("Wings.NONE")) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#224:86", 3) == 0)))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#225:87", 3) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.horns.type == todo("Horns.NONE"))))]

You feel an immense pressure from your forehead, and you reach up, feeling the nubs of two new horns.[/if][if ((((roll("black_cock.eat_food_nom_nom#228:88", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.DEER"))))][pg][/if][if ((((player.arms.type != todo("Arms.ANT")) && ((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#231:89", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.tailType != todo("Tail.SCORPION"))) && (roll("black_cock.eat_food_nom_nom#233:90", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.LION")) && ((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#235:91", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#236:92", 3) == 0)) && (player.tailType != todo("Tail.COW"))))][pg][/if][if (((todo("transformations.HairCrazy.isPossible()") && ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#239:93", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#240:94", 3) == 0)) && (player.ears.type != todo("Ears.INSECT"))))][pg][/if][if (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#242:95", 3) == 0)) && (player.eyes.type != todo("Eyes.MOTH"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasBattleTattoo()"))) && (roll("black_cock.eat_food_nom_nom#247:96", 3) == 0)) && (((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#248:97", 3) == 0) && ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type == todo("Arms.ONI"))))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#252:99", 3) == 0) && (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.wings.type !== todo("Wings.VAMPIRE"))))][pg][if (todo("player.isGooSkin()"))][pg][/if][/if][if ((((roll("black_cock.eat_food_nom_nom#256:100", 3) == 0) && ((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType != todo("Face.RED_PANDA"))))][pg][/if][if (((!(todo("InCollection(Arms.SPIDER)")) && (((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.eat_food_nom_nom#260:101", 3) == 0)))][pg][/if][if (((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#261:102", 3) == 0)) && (player.lowerBody == todo("LowerBody.HUMAN"))))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.hairType != todo("Hair.NORMAL"))) && (roll("black_cock.eat_food_nom_nom#264:103", 3) == 0)))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#265:104", 3) == 0) && todo("transformations.LowerBodyDog(2).isPossible()")) && ((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.eat_food_nom_nom#267:105", 3) == 0)) && (player.eyes.type == todo("Eyes.HUMAN"))))]Aw gosh, you feel tired as hell, it’s like you spent the better part of yesterday night working on some stupid project. Truth is with those darkened eyelids of yours you might just have. That said, perhaps you should think of it less like a sign of fatigue and more like a sign of demonic nature because you easily imagine these on the faces of small fiends or possessed people too. **Seems like you have darkened eyelids now.**[/if][if ((((roll("black_cock.eat_food_nom_nom#269:106", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.CLOVEN_HOOFED"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasGlyphTattoo()"))) && (roll("black_cock.eat_food_nom_nom#274:107", 3) == 0)) && (((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.eat_food_nom_nom#275:108", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.BAT"))))][pg][/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)][else][do fx refillHunger(50)][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][if (!(status.Fullness))][do fx createStatusEffect("Fullness", 4, 0, 0, 0)][else][do fx changeStatusValue("Fullness", 1, 4)][/if]

<<<SCENE>>>
---
id: "black_cock.check_staff"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Harpy", "goto": "black_cock.meet_anita_roswell", "if": "((flag.BLACK_COCK_MET_ANITA == 0))"}, {"label": "Anita", "goto": "black_cock.meet_anita_roswell", "if": "(!((flag.BLACK_COCK_MET_ANITA == 0)))"}, {"label": "Satyr", "goto": "black_cock.meet_andy_mathis", "if": "((flag.BLACK_COCK_MET_ANDY == 0))"}, {"label": "Andy", "goto": "black_cock.meet_andy_mathis", "if": "(!((flag.BLACK_COCK_MET_ANDY == 0)))"}, {"label": "Sneak", "goto": "black_cock.meet_harry_roswell", "if": "((flag.BLACK_COCK_MET_HARRY == 0))"}, {"label": "Harry", "goto": "black_cock.meet_harry_roswell", "if": "(!((flag.BLACK_COCK_MET_HARRY == 0)))"}, {"label": "Echidna", "goto": "black_cock.meet_frida", "if": "((flag.BLACK_COCK_MET_FRIDA == 0))"}, {"label": "Frida", "goto": "black_cock.meet_frida", "if": "(!((flag.BLACK_COCK_MET_FRIDA == 0)))"}, {"label": "Back", "goto": "black_cock.enter_the_black_cock"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:215"
todo: 0
---
[if ((flag.BLACK_COCK_MET_ANITA == 0))]There is a scantily clad harpy with pale rosy skin whose feathers and short-styled hair are both a dirty blond color. She wears a blue flannel shirt with long sleeves, the bottom of which is tied in the front, pushing her soft milky white tits together and showing off her trim and lightly-toned stomach. Her blue pants are cut off, showing off a pair of stunning legs as well as a firm, pert rump. She is apparently some sort of singer, as the sign next to her promises a song for 5 gems.

[else]You see Anita Roswell, the sexy slutty songbird of The Black Cock. She is wearing her usual breast-exposing front-tied blue flannel and tight tiny cut-off pants to show off her athletic yet feminine figure. The sign next to her promises a song for 5 gems.

[/if][if ((flag.BLACK_COCK_MET_ANDY == 0))]The waiter is a Satyr. Unlike the table full of his pot-bellied kinsmen his waist is trim and his tall-standing horns are polished to a shine. Curly dark brown hair frames his face but fails to conceal his pointy ears. His goatee is neatly trimmed and tastefully styled. From the look of things he takes great pride in his appearance. He wears nothing more than a simple black shirt with the sleeves cut off; his heavy balls are visible just below the sheath that conceals his presumably dog-like manhood.

[else]You also see Andy Mathis, the waiter at The Black Cock. Unlike the table full of his beer-bellied kinsmen his waist is trim and his tall-standing horns are polished. His masculine face is framed by a cloud of curly brown hair. His goatee is also neatly trimmed and tastefully styled. He wears nothing more than a simple black shirt with the sleeves cut off; his heavy balls are visible just below the sheath that conceals his dog-like manhood.

[/if][if ((flag.BLACK_COCK_MET_HARRY == 0))]You see the sign saying "Keep Out" leading to the back. You assume the cook is back there.

[else]You see the sign saying "Keep Out" leading to the back portion of the tent. You know that Harry Roswell, the beefy rhino-morph cooking the food, is back there and doesn't mind you ignoring the sign.

[/if][if ((flag.BLACK_COCK_MET_FRIDA == 0))]Behind a counter near the back is a busy echidna-morph. You see her wiping off the top of the counter and drying a glass from time to time. Her hair is an afro of quills that sits like a spiky cloud upon her crown. She has a long, thin snout and a lengthy tongue that occasionally flits out from between her lips. It has to be at least a foot long. She has a pair of generous breasts, likely C-cup. When she turns around, you can see that she is wearing nothing under her apron except for a pair of really short shorts, but even they ride low below the waist, revealing her tiny stump of a tail and a good portion of her crack. On her section of the counter, there is a glass cake stand holding a beautifully-crafted cake.[else]Behind the counter you see Frida, going about her business as usual. When the hard-working girl notices you she gives you a brief wave and a quick smile before returning to tidying up her area.[/if]

<<<SCENE>>>
---
id: "black_cock.meet_anita_roswell"
npc: "black_cock"
image: "anita-intro"
gates: []
effects: []
choices: [{"label": "Song", "goto": "black_cock.listen_to_anita_song"}, {"label": "Sex", "goto": "black_cock.romp_up_anita_offer", "if": "((player.lust >= 33))"}, {"label": "Never mind", "goto": "black_cock.nevermind_to_anita"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:259"
todo: 1
---
[if ((flag.BLACK_COCK_MET_ANITA == 0))]You catch the sky blue eyes of the songbird and summon her to your table with a nod. As she walks towards you her hard gait causes her tits, twin B-cups by the looks of it, to bounce up and down in her tied and knotted flannel shirt.

"*Well howdy there...?*" She says as bubbly as can be with a weird hickish accent. Hearing the question in her voice, you tell her your name.

She begins talking fast, "*Well shucks, I don't believe I've had the pleasure. It's nice to meet you [name], I'm Anita Roswell, my husband Harry owns the place and he's also the cook. Now did you wanna get a song or is this a more social visit?*" Her eyes make a round trip, taking in your full form before she licks her lips. Wait, didn't she just say she was married?[do flag BLACK_COCK_MET_ANITA = 1][else]You catch Anita's eye and wave her over. With a big smile she struts, her soft tits rising and falling with every step, toward your table. She leans in, proudly displaying her bust and crushing them against your table as she smiles big and says, "*Well if it ain't my favorite customer, [name]. What can I do ya for, hun?*"[/if]

<<<SCENE>>>
---
id: "black_cock.nevermind_to_anita"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.check_staff"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:279"
todo: 0
---
You decide not to take the slutty songbird up on her offer… either of them. You tell her you were just saying hi and she pouts slightly, "*Well, if you need anything,*" She leans in close and says in a sultry whisper, "*... and I mean anything,*" her eyes glance meaningfully towards your crotch, "*...you don't hesitate to call me back over.*"

Then she leaves, walking back and swinging her ass every which way as she heads back to her stool.

<<<SCENE>>>
---
id: "black_cock.listen_to_anita_song"
npc: "black_cock"
image: "anita-song"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:286"
todo: 0
---
[if ((player.gems < 5))]You realize you're a bit short on gems. "*Come back when you have more gems, ya hear?*" Anita says.[do goto black_cock.enter_the_black_cock][else]You decide that you'd like to hear the little songbird sing. When you hand her the gems and tell her to give you a show she takes them with a lick of her soft pink lips. She heads back to her chair and, with a glance to make sure you're still watching, leans over it.

She bends at the waist, long silky smooth legs ending in a pert heart shaped ass. She even moans softly as she makes a show of putting the gems in the little locked chest she has next to her stool, her lifted tail feathers fanning in and out like flashing lights pointing to her fuckable rump. She lingers there in that fuck me pose for a short while apparently counting and recounting the money. When the money is taken care of she hops up, her jiggling tits bouncing on the spot as she takes the stage, which is basically the area between her stool and the tables.

You can't help but smile as Anita comically waves and yells for everybody's attention before starting her number.[if ((roll("black_cock.listen_to_anita_song#0:0", 2) == 0))]

"*Now ya'll know I'm pleased as a mouse wit a room full of cheese to be singing for y'all good folk this evenin. Now this'un here's a real classic. You good folks are more'in welcome to sing along if ya know the words.*" With that she starts bouncing around. As she does, you hear music coming from the glowing globe of thick creamy liquid, looking to find ripples in its surface as the odd music fills the tent. It honestly sounds as if some guys are vigorously playing a piano, a violin and a set of drums.

"*oooooh, 
She'll be squirtin' like a fountain when she cuuuums 
She'll be squirtin' like a fountain when she cuuuums 
She'll be squirtin' like a fountain 
She'll be squirtin' like a fountain 
She'll be squirtin' like a fountain when she cuuuums*"

The tune is similar to a children's song you remember from Ingnam but you gotta admit you like this version a lot better. Anita bounces on the spot and kicks her perfect legs up in the air as she sings, the Patrons around you occasionally shouting dirty comments as they slowly get into the swing of things.

"*oooooh 
She'll be ridin' six wide horse cocks when she cuuums 
She'll be ridin' six wide horse cocks when she cuuums 
She'll be ridin' six wide horse cocks 
She'll be ridin' six wide horse cocks 
She'll be ridin' six wide horse cocks when she cuuums*"

The crowd around you jeers and whistles. Anita begins to clap and they follow her lead, she's quite the showgirl. Anita bounces around, pleased as punch and obviously enjoying the attention as she jiggles and dances all over the place.

"*We'll all cum out ter eat ‘er ‘til she cuuums 
We'll all cum out ter eat ‘er ‘til she cuuums 
We'll all cum out ter eat ‘er 
Oh, We'll all cum out ter eat ‘er 
I said we'll all cum out ter eat ‘er ‘til she cuuums*"

You find yourself clapping and hollering with the rest of the patrons, a big smile on your [face] as the songbird looks down at you. Her big blue eyes are brightly lit stars above a bitten lip as she does a sexy little shimmy, causing the crowd to cheer harder. The music gets louder.

"*She'll be soaked an' sore an' smilin when she cuuums 
She'll be soaked an' sore an' smilin when she cuuums 
She'll be soaked an' sore an' smilin 
She'll be soaked an' sore an' smilin 
She'll be soaked an' sore an' smilin when she cuuums*"

The songbird's dirty blond wings spread, each flap sending an undulation through her soft tits and enticing ass as she takes to the air, wings beating hard as she hovers in place while spinning around. The place explodes into applause and wolf whistles as the Anita shows that those sexy wings aren't just for show.

"*She'll be squirtin' like a fountain when she cuuuums 
She'll be squirtin' like a fountain when she cuuuums 
She'll be squirtin' like a fountain 
She'll be squirtin' like a fountain 
She'll be squirtin' like a fountain when she cuuuuuuuuuuuuuuuuuuuuuums.*"

Explosive applause rips through the tent and you find yourself clapping and hollering along with the crowd. Despite the repetitive, simplistic nature of the song you have to admit you enjoyed yourself. As the applause dies down, you realize that you feel a little riled up now.[do stat lust += 10][do stat lust += ((player.lib / 5) + (player.cor / 10))][else][if ((roll("black_cock.listen_to_anita_song#0:1", 2) == 1))]

Anita smiles as she looks out over the customer filled tables, "*Now this one is one of my favorites because it was written about my great-great-great-grandmother. She's the one who left the mountain and brought her nest down to the plains.*" You hear a wolf whistle and turn to find a beer-bellied satyr giving Anita a wink, "*Now if ya know the words feel free to sing along.*" With that she starts bouncing around. As if on cue the light giving bowls of creamy liquid release a funky beat. Once it starts Anita twirls and begins belting out a song in a voice too big for her tiny frame.

"*She rocks in the tree tops all night long 
purty lips wrapped around daddy's big schlong 
All the little birdies on JayBird street 
Love that lil robin ‘cause she tastes so sweet

Rockin Robin, tweet tweet tweet 
Rockin Robin, tweet tweet tweetleelee 
With that rockin robin you know ya really gonna rock tonight*"

There's this timed thrust working through her body to the rhythm of the song. It flings her juicy tits to the side and lets them settle momentarily before sending them on another ride. Pale fingers slide up her slender waist before suddenly changing course and going down her thigh, all the while still bouncing to the rhythm of the song.

"*Every little swallow, every chickadee 
Every horny bird in the tall oak tree 
the big black cock and the slick crow 
Got the dick out screamin mo' girl mo'

Rockin Robin, tweet tweet tweet 
Rockin Robin, tweet tweet tweetleelee 
With that rockin robin you know ya really gonna rock tonight YEEEAAAH*"

At this point the other patrons are in an uproar. Mugs of beer are being spilled, large hands being clapped. The music surges through the place invigorating everything that hears its jazzy tune. Anita seems to revel in the chaos, twirling and purposefully jiggling her tits, causing the guys to cheer harder, but when she opens her mouth the noise softens as they lean in to listen. You find yourself leaning in as well.

"*A pretty little raven with a doggy to suck 
A big sexy dove with some titties to fuck 
Robin cummin' in sayin fuck that shit 
those dicks belong to her and she's proud of it

She rocks in the tree tops all night long 
purty lips wrapped around daddy's big schlong 
All the little birdies on JayBird street 
Love that lil robin ‘cause she tastes so sweet

Rockin Robin, tweet tweet tweetleelee 
Rockin Robin, tweet tweet tweetleelee 
With that rockin robin you know ya really gonna rock tonight*"

Explosive applause rips through the tent and you find yourself clapping and hollering along with the crowd. Despite the repetitive, simplistic nature of the song you have to admit you enjoyed yourself. As the applause dies down, you realize that you feel a little riled up now.[do stat lust += 10][do stat lust += ((player.lib / 5) + (player.cor / 10))][else]

**Something wrong has happened. Let me play you the song of my people. Actually, you should let Ormael/Aimozg know.**[/if][/if][do stat gems -= 5][do flag BLACK_COCK_ANITA_SONGS_LISTENED += 1][do goto @camp][/if]

<<<SCENE>>>
---
id: "black_cock.romp_up_anita_offer"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Eagle Fuck", "goto": "black_cock.eagle_fuck_anita", "if": "((todo(\"player.canFly()\") && (gender() > 0)))"}, {"label": "Vaginal", "goto": "black_cock.vaginal_fuck_anita", "if": "(hasCock())"}, {"label": "Sixty Nine", "goto": "black_cock.sex69_anita", "if": "(!(isTaur()))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:337"
todo: 1
---
[if ((flag.BLACK_COCK_ANITA_SEX_INTRO == 0))]Picking up on the slutty little songbird's obvious flirtation you decide to test it by asking if she likes to taste her customers.

She gives you an amused smile. "*Oh huuunny... No! I don't like to taste the customers... Not unless the customers wanna taste me furst,*" she says without batting an eyelash, "*I gotta say though, I like to fuck 'em much more than I like to suck ‘em.*"

Well, that was easy. When you let her know you'lll take her up on her offer, she gives the waiter a nod and struts out of the bar with you at her heels, her pert little country-girl butt looking dangerously sexy in those cut-off shorts. Once the two of you are outside she turns a crooked finger and leads you behind the bar where she pulls her arms in close, pushing her B-cup harpy lady tits together and looking up at you as she unbuttons her little cut-off shorts.[do flag BLACK_COCK_ANITA_SEX_INTRO = 1][else]To answer her question you tell her she could get naked and show you her pussy. She gives you a sultry grin and says, "*I love it when you talk like that.*"

She gives the waiter the usual nod. Then she runs a single nail gently down your arm, her lust-filled eyes locked onto yours before she turns away and struts out the bar with you at her heels.

Once the two of you are outside she leads you behind the bar where she uses her arms to push her perky tits together, looking up at you as she unbuttons her little cut-off shorts.[/if]

<<<SCENE>>>
---
id: "black_cock.eagle_fuck_anita"
npc: "black_cock"
image: "anita-sex-eaglefuck"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:357"
todo: 1
---
Looking into her eyes you feel around your [armor] as she does the same. The two of you blindly disrobe as you hold each other's gaze. It is both a little awkward and undeniably sexy, and once the two of you are completely naked Anita's wings flare out, opening wide in a very royal-looking gesture. She fixes those big blue country-girl eyes on you and asks, "*Sky fuck?*"

You spread your [wings], a grin being your only reply as you take to the sky. With a hoot and a holler she runs, thrusting her big blond wings towards the ground and lifting into the open air just behind you. She doesn't stay back there for long, and once she catches up the two of you keep a steady pace, criss-crossing paths as your [wings] carry you upward. The air whistles past, tugging at your [hair] and [face] as your [wings] cause the world below to shrink until you're looking at a tiny speck of the odd collection of tents and shopping stalls you just left. The rolling hills of the plains, the dense foliage of both the forest and swamp, the vast expanse of the desert and the giant splotch of blue that is the lake are all laid out before you in a map of the land of Mareth. The view alone takes your breath away.

Your married harpy fuck buddy makes a noise and you see her at your side, pouting comically as the wind whips her hair around, her perky tits suffering the same fate to a lesser degree. She is a vision as those bright blue eyes stare into yours, a ravenous hunger plain on her face. The two of you begin to circle each other, whooping and hollering like a pair of crazy kids as you swirl closer and closer. Then, looking at a smiling face you feel mirrored on your own, you reach out to grab her hand, floating up as the two of you lock lips, your [fullChest] pressed firmly against her perky B-cups.

<<<SCENE>>>
---
id: "black_cock.vaginal_fuck_anita"
npc: "black_cock"
image: "anita-sex-vaginalfuck"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:404"
todo: 4
---
Before she says anything you press your lips against hers, shoving her against the tall fence behind her with a lip-locked growl. You throw off your [armor] and push her little unbuttoned cut-offs down. She gasps against you, her voice a husky groan as you trail kisses down her neck, hungry to be inside her.

When you begin to press more roughly against her, thinking of pushing your [cock] into her slobbering cunt, she shoves you, halting your advances as she grins up at the question on your face, "*Always lick it before you stick it... darlin'.*"

As she says this you grab her by her soft thighs and lift. She's as light as a feather, easier to pick up than a fork and spoon. You shove her up into the air and get a good look at her smooth lady-parts as they leak a steady stream of sweet-smelling wetness. All you do is push your [tongue] across the surface and a pair of legs lock around your neck with hands clutching at your [hair]. This must be one sensitive pussy.

Grinning against her girl bits you begin to tickle and tease her swollen clitoris, enjoying the sound of the harpy lady screeching and groaning above you. She tastes like candy, as if someone melted a sugary treat and filled her with the juices. The sweetness is intoxicating and sends tingles down to [eachCock] as you practically drink from the harpy's nethers.

Suddenly the legs clamped around your neck become dangerously tight. With surprising strength Anita holds you in place and grinds her pussy against your [face] with a high pitch keen rending the air. Then she begins to squirt. It is a sudden spray of girlcum drenching your face, coating your jaw in the sugary substance as it travels down to your [fullChest], it leaks down your erect [cock] [if (hasBalls() == true) "and dribbles past your [balls]"] before streaming down your [legs] and ending at your [feet]. With your entire front half covered in sweet girl cum the Harpy slides down your body, a look of supreme bliss on her face as she says, "*Well partner, let's get that there cock taken care of.*"[if (((isBiped() || isGoo()) || todo("player.isDrider()")))][else][if (isTaur())][else][if (isNaga())]

You nod as you pull the sexy harpy lady close.[/if][/if][/if][do fx sexReward("vaginalFluids", "Dick")][do flag BLACK_COCK_ANITA_SEX_COUNTER += 1]

<<<SCENE>>>
---
id: "black_cock.sex69_anita"
npc: "black_cock"
image: "anita-sex-sixtynine"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:474"
todo: 1
---
Before she says anything you press your lips against hers, shoving her against the tall fence behind her with a lip-locked growl. Still connected at the lips you throw off your [armor] and push her little unbuttoned cut-offs down. She gasps against you, her voice a husky groan as you begin to trail kisses down her neck, hungry to both taste her and to be tasted.

You grind your body against her supple form. Your [fullChest] presses against her soft tits as the two of you pull at each other. As she sucks your neck you tell her how hard you're going to make her cum, how she's going to taste the evidence of your pleasure and with that the married hapry lady slides to the ground and rolls over until her ass is propped up against the fence and her head lies against the ground. With a grin you fold yourself into her.

<<<SCENE>>>
---
id: "black_cock.meet_andy_mathis"
npc: "black_cock"
image: "andy-intro"
gates: []
effects: []
choices: [{"label": "Stash", "goto": "black_cock.check_andy_stash"}, {"label": "Sex", "goto": "black_cock.romp_up_with_andy_the_satyr", "if": "((player.lust >= 33))"}, {"label": "Never mind", "goto": "black_cock.nevermind_to_andy"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:541"
todo: 1
---
[if ((flag.BLACK_COCK_MET_ANDY == 0))]With a flick of your fingers you catch the waiter's attention. The satyr walks towards you and pulls out his notepad and a little black pencil.

"*Hello, my name is Andy Mathis and I'll be your waiter this evening,*" he says as he twirls the pencil between his fingers, "*So what'll it be… um…?*" You give him your name, "*Ok... so what'll it be, [name]?*"

You tell him you're not ready to order anything off the menu just yet. Before you can go on to say more, he puts the pad away and says, "*Well if you want to order something off the menu, I keep my stash out back. I used to sell it on the floor but the boss's wife likes free samples. Free is bad for business.*"

Your head cocks to the side and the satyr takes notice. When you ask him to clarify, his lips pull into a big pearly white grin. "*Oh… you're a first timer. Well, if you want I can show you a lot better than I can tell you, but it'll cost 3 gems.*"

You could go check out Andy's stash or maybe check out Andy… or you could just pick up the menu and actually order something.[do flag BLACK_COCK_MET_ANDY = 1][else]You call Andy over and when he sees you his face pulls into a warm inviting smile.

"*Hey [name], so what'll it be today?*" he asks, pen poised.[/if]

<<<SCENE>>>
---
id: "black_cock.nevermind_to_andy"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.check_staff"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:563"
todo: 0
---
You decide to not take Andy up on his offer or make any offers of your own so you tell him you'll call him back over when you're actually ready. He nods and with a charming smile leaves you to it.

<<<SCENE>>>
---
id: "black_cock.check_andy_stash"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "black_cock.smoke_some_hookah"}, {"label": "No", "goto": "black_cock.dont_smoke_its_bad"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:569"
todo: 0
---
[if ((flag.BLACK_COCK_ANDY_STASH_STATE == 0))]You decide to take a look at Andy's "stash". He gives you a wicked grin in response and says, "*Oh, you are in for a treat.*" He nods towards the flap in the back of the tent, the one with the keep out sign and says, "*Well… follow me,*" and with that he leads you through a hot cluttered kitchen past a big furiously-swearing rhino and out the back of the tent.

"*Over here,*" the deep voice of the satyr calls as he heads towards a bunch of barrels. As you follow him you look around, noting the high fence that keeps others out of this area. There's a large door you assume is for taking deliveries and a huge carriage where they'd probably put all the gear for the tent in if they needed to move.

Once you've caught up to the satyr you look at him and are greeted with his bare ass. He is bent over and fishing something out from between the barrels. Once he has it he straightens up and shows you a multicolored lamp made from crystalline glass in one hand and a bag of ground plant in another.

He holds up the bag and some strange scent washes over you. The smell is harsh at first but as you breathe it becomes sort of pleasant. It even makes you feel a little giddy.

"*All right [name]. This is Nepenthe; it's made from a plant. Well… several plants.*" He wears this big conspiratorial smile like he's letting you in on some huge secret even though it's quite obvious the stuff comes from a plant.

As you watch Andy load the crushed plant into the tall multicolored crystal lamp you ask him why anyone would do this?

"*You have to experience this shit to know what it's like. It's like eating the perfect bowl of cereal or jumping off a cliff and not being afraid of the ground… I don't know how to explain it. It's also different for everybody but trust me, you'll like it. It's the shit man, the real shit. I won't make you try it but it's… just… wow.*"

Then you ask him about the crystal lamp.

This makes him laugh, "*It's not a lamp. No big blue singing genie is gonna come bursting out of this thing if you rub it. It's a hookah. Look, you put the water in this basin here and the plant in this chamber near the bottom and some coals beneath that. You light the coals and you inhale the vapors through these pipes… and experience nirvana. **And one session is only 5 gems.***"

He makes it sound as though it's the best thing in the world but there's no telling how this stuff could affect you, especially since it comes from the bazaar.

Will you try Nepenthe?[do flag BLACK_COCK_ANDY_STASH_STATE = 1][else]You tell Andy you want to check out his stash again. He steps back with an exaggerated bow, silently telling you to lead the way. You [if (isNaga())]slither[else][if (isGoo())]slide[else]walk[/if][/if] as silently as your [feet] will allow as you enter the tent flap, sneaking past a humming rhino-morph that is dancing as he cooks. Once you've successfully made it out the back of the tent, you breathe a sigh of relief. Andy comes from behind you and walks to his stash.

He pulls out his crystal hookah and loads it up. Then he looks at you with a raised eyebrow as he thumbs his lighter; the question on his face is obvious.

Will you smoke some Nepenthe?[/if]

<<<SCENE>>>
---
id: "black_cock.smoke_some_hookah"
npc: "black_cock"
image: "andy-smoke"
gates: []
effects: []
choices: [{"label": "Grab It", "goto": "black_cock.grab_andys_dong_after_smoking", "if": "(!((player.gems < 5)))"}, {"label": "Do Nothing", "goto": "black_cock.do_nothing_after_smoking", "if": "(!((player.gems < 5)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:593"
todo: 1
---
[if ((player.gems < 5))]You realize you are short on gems. Andy gives you a bit of disappointed look and escorts you back to the tent.[do goto black_cock.enter_the_black_cock][else][if ((flag.BLACK_COCK_ANDY_STASH_STATE < 2))]You nod, telling Andy you want to smoke his Nepenthe. He gives you a big smile as he scoots closer to you and shows you what to do, "*It's pretty easy. When the vapor fills this chamber you want to empty your lungs and put it to your lips. Pull this divider up and inhale… simple.*" He then demonstrates and once he's done he's left with a smiling face, "*Also, hold it in your lungs for a second. That makes it feel better.*"

You repeat the process but when you inhale the smoke and try to hold it in, your body rejects the sweet tasting vapors. You end up coughing hard, your entire body shaking in time with each heave. Meanwhile beside you Andy is laughing like a maniac.

"*Sorry kid.*" He says, still chuckling, "*That happens sometimes if you rush it. Try to slow down… it's your first time. Sip it like a hot drink.*"

Following the satyr's advice you try again; this time your coughing fit is nowhere near as intense. The third time though you manage to hold the air in and send it back out of your own volition. As you do so a warm happiness begins to bloom in your [fullChest].

You take a hit and another before Andy clears his throat, "*You wanna pass that?*" He says with his fingers raised and waiting. You hand him the pipe with a serene expression.[do flag BLACK_COCK_ANDY_STASH_STATE = 2][else]You hold your hand out for the pipe. Andy scoots closer to you and passes it, leaning back against the barrels. As you take your hit the warm happy heat blooms in your [fullChest] and you hand the pipe back with a giant smile.[/if][do stat lust += 10][do stat lust += ((10 + (player.lib / 5)) + (player.cor / 10))][if ((roll("black_cock.smoke_some_hookah#0:0", 2) == 0))]

Andy pulls the pipe to his lips with a quick, "*Watch this.*" he takes the hit, holds it in and blows. Your mouth drops as a pirate ship, complete with billowing sails, flies from his lips. He chuckles as he hands it back. You yourself barely manage a simple hoop and resolve to stop caring about smoke tricks as the drug takes effect, spreading its hot warmth throughout your body.

"*I love doing this.*" He says as after he exhales a tiny fairy, "*...especially with friends. It's cool that you're here [name].*"

An odd giggle erupts from your lips and you have to force yourself to stop laughing long enough to tell the satyr you're having fun. With a curious look in your direction he asks you about your past. You tell him about the friends you had, the oddities of your village and who looked good enough to fuck and who didn't. You find yourself very relaxed, whether it's from the Nepenthe or the satyr's company you don't care. It is a good feeling to just sit here and talk.

You ask Andy about his youth.

"*Well, when satyrs are born we're usually a copy of our dad with just a little bit of the birthing parent's traits. My dad isn't really like other satyrs; don't get me wrong, when he's real horny he is just as willing to knock you over and fuck you into the grass as any satyr, but he likes other things too. He does more than drink and fuck and fuck and drink. I think it's because he isn't as corrupt, sort of middling corruption I'd guess.*"

You take a deep drag and allow the smoke to billow out, feeling like you could float off into the sky if you wanted. It occurs to you that Andy hasn't brought up his mom so you ask him about her.

"*Oh, my mom was a dog morph. She was really pretty but I think the whole pregnancy thing scared her; I'm pretty sure my dad was supposed to just be a one night stand. She looked at me like I was some alien when I went through puberty and sprouted chest hair right after I was born. I have no clue what happened to her after that.*"

You nod. He doesn't seem happy or sad about it, almost as if he's speaking of someone else.

"*My dad found me and I have to admit that we look just alike. He doesn't have a dog cock though... I got that from eating peppers. When I was younger he taught me how to dance and sing and do all sorts of things like make wine and grow the plants I use to make Nepenthe. Because of him I can throw a sick party if I want to. I know a little old magic too; nothing spectacular… it's more alchemy than anything but I use it to make the wine we sell, kind of gives it a bit of a mystic kick. Dad was a cool dude, is a cool dude. He's still around of course. I'm truly happy that, because of him, I enjoy life beyond fucking and drinking. Sex is good, sex is great but there's more to life than that… you know.*"

Andy looks over and notices you taking another drag. He gives you a stern look as he holds out his hand. When he takes his turn you remark about how horny smoking is making you, a comment you're not sure if you would have made otherwise.

Andy chuckles, "*Yeah, it does that. Look.*" He spreads his legs and you look over and see a big dripping dog cock standing tall and poking the short satyr's chest. After a few seconds it becomes apparent that Andy is waiting for you to do something.[else][if ((roll("black_cock.smoke_some_hookah#0:1", 2) == 1))]

Andy pulls the pipe to his lips with a quick, "*Watch this.*" He takes the hit, holds it in and blows. Your mouth drops as an omnibus, complete with a smoke leaking horse cock, flies from his lips. He chuckles as he hands the pipe back. You yourself barely manage a simple hoop and resolve to stop caring about smoke tricks as the drug takes effect, spreading its hot happiness through your body.

"*I love doing this.*" He says as after he exhales a tiny spinning sword, "*...especially with friends. It's cool that you're here [name].*"

You feel warmth streaming through your body, happy smokiness that blooms from your lungs and tingles until it gets to your fingers. A smile spreads across your [face] as you look over at Andy. You ask him about transformation. He doesn't seem to understand that, in most places, eating food doesn't cause your body to change as it does here.

"*Is that how you've always looked?*" he asks.[if (((flag.TIMES_TRANSFORMED < 3) || isRace("HUMAN", 1)))]You nod, telling him that you look the same as when you walked through the portal.[else]You shake your head and tell the curious satyr you've changed since coming to Mareth.[/if]

"*I can't imagine not having the option to change. I was born here, I don't know anything else.*" You tell him that he'd adjust just as you did when you walked through a portal into a world where what you eat can drastically change your appearance.

Andy looks over and notices you taking another drag and holds out his hand. As he takes his turn you remark about how horny smoking is making you, a comment you're not sure you would have made otherwise.

Andy chuckles, "*Yeah, it does that. Look.*" He spreads his legs and you look over and see a big dripping dog cock standing tall and poking the short satyr's fuzzy chest. After a few seconds it becomes apparent that Andy is waiting for you to do something.[/if][/if][do stat gems -= 5]

What do you want to do?[/if]

<<<SCENE>>>
---
id: "black_cock.do_nothing_after_smoking"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:650"
todo: 0
---
You can't help laughing at the horny satyr's predicament as he exhales, this time creating a female dog morph, her fingers attached to her wispy snatch, "*Yeah,*" He says with a grin, "*I gotta start wearing pants.*"

This makes you laugh again. Suddenly everything is funny and the world is beautiful beyond words. Every star in the sky seems to be vying for your attention. Every blade of grass seems to dance beneath your [feet]. You don't feel like a stranger invading some strange land. You don't feel anything but joy for being here in this alien world with a lung full of happy smoke and this friendly satyr sitting next to you.

"*In my defense,*" Andy says as he takes the pipe, "*When I wear pants everyone calls me George and I love my dad but I don't like that shit. I'm Andy damnit, Andy fucking Mathis*"

You can't help the guffaws of laughter erupting from your face. The two of you continue to smoke, chat and laugh until the happiness inducing drug is gone. Once the two of you have finished Andy says something about getting back to work and you find yourself feeling a little hungry.[do stat lust += 10][do stat lust += ((10 + (player.lib / 5)) + (player.cor / 10))]

<<<SCENE>>>
---
id: "black_cock.grab_andys_dong_after_smoking"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:661"
todo: 1
---
Feeling adventurous you wrap a hand around the foot long doggy dong standing at attention next to you. Andy gives a soft gasp as you squeeze his hot dick. After giving it a few pumps he gently tugs your hand off of his leaking dog cock.

"*You can play with mine if you let me play with yours.*" He says with a cute little grin.

You nod, who would say no to that anyway? As you shed your [armor], you notice the cute little satyr looking at your [ass] with an approving nod. You take your seat again and look over at Andy. You look down and he smiles big, reaching and sliding a hand down your body.

<<<SCENE>>>
---
id: "black_cock.dont_smoke_its_bad"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Stay", "goto": "black_cock.stay_after_no_smoke"}, {"label": "Leave", "goto": "black_cock.leave_after_no_smoke"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:719"
todo: 0
---
With a shake of your head you tell Andy you don't want to smoke today. He doesn't press you about it, he simply flicks the lighter and pulls the little glass pipe towards his mouth. He stops midway and looks over at you. One of his dark eyebrows rises as he says, "*Well um… you can stay if you want. I'm just gonna take a quick couple hits and head back to work. It'd be cool to have someone to talk to though, I feel kinda weird smoking alone.*"

What will you do?

<<<SCENE>>>
---
id: "black_cock.stay_after_no_smoke"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Suck my Cock", "goto": "black_cock.have_andy_suck_you_off", "if": "(hasCock())"}, {"label": "Lick my Pussy", "goto": "black_cock.have_andy_lick_you_out", "if": "(hasCock())"}, {"label": "Rim my Ass", "goto": "black_cock.have_andy_rim_you_omg_its_gross"}, {"label": "Do Nothing", "goto": "black_cock.decline_andy_oral"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:728"
todo: 0
---
You tell the satyr that you don't mind staying and keeping him company.

His face brightens, "*Well alright… have a seat my friend.*" He says before looking down at his filled pipe. He ignites the coals and gives the smoke-like vapor a second to fill the chamber. Once it does, he pulls the pipe to his lips and takes a deep pull. He looks at you as he holds it in his lungs, a wry little smile on his masculine face. Then he opens his mouth and begins blowing hoops of smoke out into the air.

"*I love this shit. I remember when my dad used to smoke this stuff. He's the one who showed me the ropes and he still grows the plants I use. He's sort of like my supplier.*"

He used to say that it was a shame that other satyrs don't care about this stuff. A lot of satyrs like to drink beer and just fuck all day. They sit around jacking off or playing with their boy pussy and getting fat, which is fine for them but I like looking good, I like feeling good, I like being wanted…</i>" He looks up at you, "*I like to serve.*" The satyr's eyes have gone down to your groin.

He licks his lips before taking another hit from his pipe. He doesn't bother with any smoke tricks and when he exhales, a thick cloud of odd smelling smog forms that leaves him laughing. "*Most satyrs don't even bother with oral, they just want to get to the point, ya know? They want to cum, they want to get you nice and big and pregnant so that you'll have a son that they can fuck. My dad was refined, for a satyr. He taught me so many things, more than just how to knock something over so that you can rape it.*"[if (hasCock())]

He wears this silly little smile as he speaks, "*I remember this wolfy dog guy who used to be some sort of adventurer. He had a big knotted cock and he loved to shove it in my mouth, I'd play with his knot and his big fuzzy balls. He's the reason I got this.*" He spreads his legs and nods his head towards the knotted dog cock at his groin, stiff and standing tall.

"*He wasn't the only one either, I love having cocks in my mouth. The taste, hearing the guy or girl groan, whether they grab my horns and shove it in or just let me work, I love to make them feel good, and then they reward me with a nice big salty surprise.*" He glances towards [eachCock], hidden by your [armor]. He hasn't made any direct offer but you're pretty sure he wants to wrap those lips around [eachCock].[/if][if (hasVagina())]

He takes another drag and this time he blows hoops again, "*I love girl bits... I don't know what it is about a good wet pussy but I love having one shoved against my face. It might be the taste, each one tastes different. I love feeling the fluid gush into my mouth as she, or sometimes he, you never know, screams above me.

Anita is a squirter and she will drench a man, or woman, from head to toe. It's not even hard, you just have to lick it long enough and she starts gushing like a geyser.*" He chuckles at his anecdote. "*I like the way she tastes though. It's weird she's not at all bitter, like melted candy… come to think of it I really haven't found one that tastes bad.*" He grins as you cringe slightly, thinking of having him taste you.[/if]

"*Asses are nice too. I like knowing how people react to having my tongue pressed against their rear door. It's one of those little pleasures people don't expect to like. There's something about having a nice hot ass grinding into my lips, bouncing on my tongue. Eating ass is an art my dad used to say. It's something that can be easily done with just a swirl of the tongue but only a master can bring someone to orgasm with just a rimjob. I used to practice on this tiger guy somewhere around here. He was pretty rough, shoving and pushing against my tongue. He would talk shit and curse and complain… but he loved it. We only stopped when he started playing poker with these other guys; he's a bit of a bitch nowadays. He doesn't let anyone near those gorgeous globes from what I hear. It's a pity too, that was one nice ass.*"

He looks up at you expectantly and you have to admit you got a little horny listening to his stories and his past. What do you want him to do now?[do stat lust += 20]

<<<SCENE>>>
---
id: "black_cock.have_andy_suck_you_off"
npc: "black_cock"
image: "andy-sex-blowjob"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:753"
todo: 7
---
He looks at you with his boyishly cute face surrounded by a cloud of curly dark brown hair. You begin pulling off your [armor] so as to free your [eachCock]. As you do Andy's mouth drops.

With a lick of your lips you wrap a fist around your [cock] and begin to smear drops of pre-cum across your [cockHead] with your thumb. You make a show of stroking yourself, squeezing your [cock] and releasing soft sounds of pleasure. You look up to catch an awestruck Andy. His mouth hangs open and his knotted dog cock is quickly growing to full length.

You wag your dick at him to display your impatience; he gets the message. It's as if he has snapped out of a trance the way he suddenly tugs his shirt off and kneels before you with the reverence of a servant bowing before his [if (gender() != 2)]king[else]queen[/if]. With patient hands he reaches forward, taking your [cock] out of your hand and holding it out with a firm grip as his lips descend.[if ((todo("player.findFirstCockType(CockTypesEnum.DOG)") >= 0))]

The satyr smiles down at your dick as if it is an old treasured friend. With a look of utter bliss he drags his tongue up the belly of your shaft, reaching your [cockHead] and pressing against it with his soft lips. He kisses your [cock] again and again, leaving a wet trail down to the sensitive bulbous knot. You shudder as he nibbles at the swollen gland with gentle lips. He sucks off of it with a pop, sending a twisting cringe throughout your entire body.[else][if ((todo("player.findFirstCockType(CockTypesEnum.CAT)") >= 0))]

The satyr uses his long tongue to tickle and tease each of the tiny barbs on your [cock], taking the time to swirl his tongue around each singular fleshy hook in a whirl of sensations that cause your breath to strain its way out your mouth. Looking down you can't help but chuckle at the drool leaking down the sides of his face as he liberally coats your [cock] with satyr spit.[else][if ((todo("player.findFirstCockType(CockTypesEnum.HORSE)") >= 0))]

The satyr uses his hands to twist around the segmented parts of your [cock]. He smiles as he begins teasing your [cockHead], tracing the cum slit with his tongue while his hands glide across your flesh in mind numbing twisting motions.[else][if ((todo("player.findFirstCockType(CockTypesEnum.RHINO)") >= 0))]

Andy chuckles fondly as his hands slide down to either side of your [cock]. Soft hands firmly massage the ridge on either side of your shaft. You groan as the sensation intensifies. Then his mouth is on you, a single hot wet tongue dragging up and down the belly of your [cock] and causing you to convulse each time he completes a circuit.[else][if (((todo("player.findFirstCockType(CockTypesEnum.LIZARD)") >= 0) || (todo("player.findFirstCockType(CockTypesEnum.CAVE_WYRM)") >= 0)))]

Andy kisses your shaft at the base, pulling off with a wet pop. When his lips return, he slides up the side of your [cock] with a serene expression. Then his thumbs rubs against your sensitive [cockHead], swirling your pre-cum around the sensitive area. As he swirls your pre-cum and slobbers up your schlong, your hips jerk of their own accord and there is nothing you can do to stop them, not that you would if you could.[else][if ((todo("player.findFirstCockType(CockTypesEnum.TENTACLE)") >= 0))]

Andy presses his tongue flat against the belly of your [cock]. With exaggerated slowness he drags up to the [cockHead]. Then he takes it in both hands and begins massaging his lubricating spit into your tender flesh. Thumbs firmly press up the belly of your [cock], a teasing sensation that causes your living pecker to go ballistic. As the satyr brings you to the edge and keeps you there each touch becomes an agonizing heaven until you wrap your hands in his hair and pull him down to let your [cock] tunnel into his throat and roughly fuck his lips. Once you release him he gags off your [cock] and you both watch it wiggle around in exalted triumph.[else]

The satyr's tongue does a little swirl around your [cockHead], the wet muscle tracing the contours of your flesh. He lashes his tongue across the cum slit and nibbles your [cock]'s belly with his lips, suckering the exposed skin and creating a wet squelching sound.[/if][/if][/if][/if][/if][/if][if (hasVagina())]

He wraps a fist around your [cock], pumping up and down the tender flesh as he leans in to kiss your [vagina]. He tickles your [clit] with his tongue and kisses your lips with his own before lapping up the juices, further teasing you as he drinks from your pussy like a man dying of thirst.[/if][if (hasBalls())]

Then, while holding your [cock] up and out the way, he lifts your [balls] with his eager tongue. Gentle lips tug at your orbs with the tenderness of a lover's kiss and you can't help the deep groan that pushes your voice to the sky and clouds. You hear a hoop; someone walking by heard you and whoever she is she obviously enjoyed your voice. You let your head fall back into the barrels behind you as the tingling sensations of his ball sucking cause you to tremble. The satyr dutifully continues to slather your heated sac until you can take no more.[/if]

You tell Andy Mathis to stop teasing you and he nods.[if ((biggestCockLength() < 7))]

He sucks your entire length in without a problem, humming around your [cock] as he holds it between his lips. With a pop he pulls off, sending a thundering jolt of pleasure through your spine. He then begins bobbing up and down with an unending moan vibrating your [cock]. Your hands slide to his ears where you rub the lobes, causing a keening sound to to come from his cock filled lips. He doubles down on your dick as you play with his ears and before long you begin to feel that familiar tingle.[else][if (((biggestCockLength() >= 7) && (biggestCockLength() < 12)))]

He sucks himself onto your [cock] until it hits the back of his throat. With a swallow your [cockHead] is engulfed in the tight wet confines of Andy's throat. Your hips buck, causing the satyr to gag. You hear air rushing into his nose as he takes a deep breath, his nose buried in your pubic region as his throat massages your [cock]. With a groan he vibrates your [cock] and sends another convulsion through your body. Still making pleased sounds he begins bobbing up and down your entire length with no difficulty. You watch spit fly as your [cock] repeatedly disappears and your glands are wrapped in hot lips, wet tongue and tight throat over and over until you're shuddering on your improvised seat, a familiar tingle working its way through your [cock].[else]

Andy opens his mouth as wide as he can as he guides your [cock] towards his mouth. You feel the heat of his breath bathing your trunk as he slowly sucks you in. When you reach the back of his mouth he stops. Looking up at you with arrogant eyes he swallows, and suddenly your [cockHead] is engulfed in the tight confines of his throat. This causes an uncontrollable thrust to flinch into your hips and choke the satyr. Spit floods your lap[if (hasBalls() == true) "*and [balls]*"] as the satyr forces himself to stay in position. Once he's regained himself he presses onward, obviously determined to suck your entire length into his hungry lips. After a few minutes he manages a foot of your [cock] and you feel a groan of frustration shake through his lips when he opens his eyes and sees there's still some [cock] left to choke on. He slurps back up to your [cockHead] and dives back down, only able to fit a foot of your dick into his gorgeous pink lips. A foot is enough, because once he reaches top speed you can't help pushing into him, gagging and choking him with every thrust. The fact that he can't fit your entire length inside his mouth seems to both turn him on and frustrate him. To compensate he hums, making you twitch and pushing your voice high into the sky as a familiar tingle begins creeping up your [cock].[/if][/if]

Reaching down you pull the satyr's face into your [cock] and shove forward. [if (cock > 12) "He flails as you force the rest of your [cock] into him with a snarl. His eyes say it all; he's proud of himself. He takes a deep whiff of your pubic region as you tremble against him."]

With your mouth open in a silent scream you unload straight into the satyr's belly.[if (((cumQ() >= 1000) && (cumQ() < 2500)))]

With his lips corked by your spasming [cock] the satyr's trim muscular stomach swells until he looks pregnant.[else][if ((cumQ() >= 2500))]

With his lips corked by your spasming [cock] the satyr's belly floods with your baby batter, expanding his stomach until he looks like he's about to give birth to a litter of your babies.[/if][/if]

Feeling spent you give the satyr a pat on the head and stand. He sits there licking his lips and rubbing his face. [if (cock > 12) "He makes a show of rubbing his throat and belly as well."] You tell him you're leaving and he tells you, "*Until next time.*" his breath reeking of your jizz as you leave him to nurse his belly full of cum.[do fx sexReward("saliva", "Dick")][do stat sens += -(1)][do flag BLACK_COCK_ANDY_ORAL_GIVEN += 1]

<<<SCENE>>>
---
id: "black_cock.have_andy_lick_you_out"
npc: "black_cock"
image: "andy-sex-cunnilingus"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:810"
todo: 0
---
You grin as you look upon that boyishly cute face, those polished horns and the cloud of curly brown hair. The little satyr is adorable you must confess, and the thought of having his mouth on your [vagina] is making you hot. So without a word you begin pulling off your [armor] and watch his mouth drop. As your form comes into view you watch him fall to his knees, almost bowing before you in awe.[if (!(isTaur()))]

You smirk down at him, "*Well… have a taste.*" You say and he leans forward with tongue outstretched, arms wrapping around your lower half as the surprisingly strong satyr stands, lifting you into the air as he presses his lips into your [vagina].

The heated caress of his lips pulling at your [vagina] as he sucks at your [clit] sends a hoarse call trembling up into the air. Wet lips tug and nibble at the sensitive love button. He holds you up as you grind your [pussy] into those lips, reaching down to hold onto his smooth horns.

He hums and you find yourself trying to merge his vibrating lips with your nethers as your [legs] wrap around his neck. You lean back and find yourself being gently placed on a barrel. You convulse as his tongue begins tracing the tender contours of your feminine opening despite the fact that you're probably cutting off his oxygen.[else]

You turn your back to him and wiggle your [ass] at him before saying, "*Well… have a taste.*" That's when hands spread your [ass] and a face is shoved into your [vagina].

The heated caress of his lips pulling at your [vagina] as he sucks at your [clit] sends a hoarse call trembling up into the air. Wet lips tug and nibble at the sensitive love button with the fevered need of a desperate man. Soft hands rub your [ass] as you grind your [pussy] back against those lips. He hums and you find yourself screaming as you push back with greater need. You convulse as his tongue begins tracing the tender contours of your feminine opening.[/if]

"*So good.*" he says as he begins slurping your [pussy], "*You taste like heaven, I love it.*" He rubs his face into you, bathing his chin hairs in your wet opening before his tongue laps at you again and again before stretching lips suck the juices from your cunt like some natural cup full of his favorite beverage.[do fx sexReward("saliva", "Vaginal")][do flag BLACK_COCK_ANDY_ORAL_GIVEN += 1]

<<<SCENE>>>
---
id: "black_cock.have_andy_rim_you_omg_its_gross"
npc: "black_cock"
image: "andy-sex-rimjob"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:829"
todo: 1
---
With a grin on your face you ask him how much he really likes eating ass.

Andy actually blushes, "*Don't say it like that. I feel like you're teasing me.*" he chuckles, "*...but yeah. I love it, nothing like it. I can lick and stick and play in an ass all day long.*" Then with a mischievous grin you tell him to prove it.

Andy bites his lip as you begin to shed your [armor], revealing your body with exaggerated slowness as you watch his dog cock twitch in anticipation.

"*Oh hell yes.*" He gasps, licking his lips as his eyes travel southward. Turning away you present your [ass] for his viewing pleasure.

You feel hands glide onto your waist. Soft fingers slide against your [$ todo("player.skinFurScales()")] and lift your [ass] spreading your [color] cheeks apart to reveal your [asshole]. You feel a cool dollop of spit silently land on your [ass] and slide down your crack, a teasing tingle of wetness that makes your ass flex. Before the spit slides much lower than your pucker you feel a tongue press into your taint and lick upwards, wiping a wet swath up your [ass].

You bite your lip as he begins to lick up and down, his tongue playing in your [ass] like a kid at a playground. He kisses your exposed cheeks, he nibbles at your taint with soft wet lips. You tremble, you gasp and you can't help pushing backward as he teases you into frenzy. A hand lands on your [ass] with a hard smack, and then another. He grabs as much extra skin between his hands as he can and stiffens his tongue.

As he begins tongue fucking your [asshole] you can't help pushing back against his tongue, against that wet elation inducing muscle so talented you're singing. Those wet lips begin to nibble and suck, coming off your [asshole] with hard pop before repeating the process. It is bliss unending as he continues to loudly pop, pop, pop against your quivering [asshole].

You're cringing and convulsing, you're out of control and every sensation is a reminder of who really runs this show. Not Andy or you or your ass… it's that tongue, it's those lips, it's the mind-blowing waves of pleasure breaking through your body like a tidal wave. The sloppy slurp, slurp, slurps and tingling shudders have you almost crazed with need.[if (hasCock())]

You reach down and wrap a fist around your [cock], tugging it in a familiar and comforting motion as Andy slobbers and suckles your [asshole] with two hands pulling your [ass] into his face.

With a stuttering scream you cum, spilling your seed onto the barrels beneath you as you reach sweet release.[else][if (hasVagina())]

You reach down and slide a single digit into your [vagina] as Andy tongue fucks your [asshole]. Soon the single finger is joined by others as your dripping [pussy] begs for attention.

With a stuttering scream you cum, spilling your juices onto the barrels beneath you as you reach sweet release.[else]

You scream as your [asshole] is violated, waiting for the slowly torturously building release. Your hands become claws and your [ass] presses back with desperate need. Then it happens, like taking a step off a cliff the slow build is suddenly an extreme cacophony of sensation and you're left trembling and weak in his wake.

With a stuttering scream you reach sweet release, intense pleasure surging throughout your body.[/if][/if]

"*So how was it?*" Andy asks, a smile on his face.

You hold up a finger, asking for a moment as you wait for your body to calm down. Once you're relaxed enough to answer, you tell him how much you liked having his big wet tongue inside your [ass].

He smiles big, "*Good, we should do this again.*" With that the two of you say your goodbyes and you leave The Black Cock.[do fx sexReward("saliva", "Anal")][do stat sens += 1][do flag BLACK_COCK_ANDY_ORAL_GIVEN += 1]

<<<SCENE>>>
---
id: "black_cock.decline_andy_oral"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:861"
todo: 0
---
Despite his obvious flirtation you're not really interested in his oral skills at the moment. After a few seconds of awkward silence he takes one last deep drag and blows more smokey shapes. The pleasing scent washes over you whenever he does and soon you're light-headed and happy. After chatting with the satyr about nothing important, he decides he has to get back to work. He lets you out of the large swinging gate and you wave goodbye as you depart for camp.

<<<SCENE>>>
---
id: "black_cock.leave_after_no_smoke"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:867"
todo: 0
---
You tell the satyr that you think you'd best be leaving. He smiles as he toys with his lighter before saying, "*Alright… Feel free to come back whenever you want [name].*"

<<<SCENE>>>
---
id: "black_cock.romp_up_with_andy_the_satyr"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Fuck Him", "goto": "black_cock.fuck_andy_the_satyr_selector", "if": "(hasCock())"}, {"label": "Get Fucked", "goto": "black_cock.have_andy_fuck_you_prompt"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:873"
todo: 0
---
[if ((flag.BLACK_COCK_ANDY_SEX_COUNTER == 0))]You tell Andy that you’d like to accompany him out back.

He nods, tucking his pen behind his ear and his pad into a band of leather strapped to his shoulder. As he does this you get a good look at his sheath and balls, idly wondering at the size of the dick concealed within. When he turns away you can’t help quietly appraising his ass, the soft little globes with a flitting little goat tail just above them.

Once the two of you reach the back tent flap he holds up a hand, silently telling you to stop, "*Ok so I’m supposed to be working right now and I don’t want my boss to see me leave. So be careful... and quiet.*" You nod and the two of you sneak past the rhino morph cook.

The area behind The Black Cock has a high wooden fence with a big gate you suppose could be used to receive deliveries. Directly across from you lies a stack of barrels and off to the side is a huge waggon.

Once the two of you enter the back area he directs you to stand near the barrels as he climbs up into the waggon to retrieve his extra product. As he does this you spy a barrel on its side that would be perfect for your plans.

You reach out and grab his hand, pulling him back and telling him that that’s not what you wanted. Andy’s eyes are round like saucers as he turns toward you, a thick dog cock quickly rising out of his sheath. You tug at his shirt, a silent suggestion that he should disrobe. You watch as he pulls it off too fast, getting it stuck around his horns in his eagerness to do as you ask; it seems he likes being given direction. You can’t help but laugh as he struggles with the uncooperative cloth, his leaking erection wagging around as he tugs. His abs are everything his muscular arms promised. Once he extracts the cloth from his horns he tosses it aside and, without missing a beat, steps toward you as if nothing happened. He presents himself to you with spread arms, pierced nipples and a smile. All of which does nothing to hide the embarrassed blush creeping up his cheeks.[else]You tell Andy that you’re going to accompany him out the back. You make sure to give him a suggestive look, your [eyes] glancing at his fuzzy balls just long enough to see the angry red tip push through the slit of his sheath. He gives you a conspiratorial grin. He once again sneaks you out the back, dog cock hanging out as you follow him, watching his soft little fuzzy cheeks move against one another.

Once the two of you sneak past the rhino cook and go out into the fenced in back portion of The Black Cock he pulls off his shirt, revealing his finely toned abs and pierced nipples.[/if]

<<<SCENE>>>
---
id: "black_cock.fuck_andy_the_satyr"
npc: "black_cock"
image: "andy-sex-analpitch"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:902"
todo: 0
---
[if ((player.tallness < 64))]You look up into Andy’s eyes and tell him you’re going to be fucking him today. He smiles as he looks down into your eyes and says, "*So long as you fuck me hard, lil’ [if (gender() != 2)]guy[else]gal[/if]..*" He obviously likes the idea of having your [cock [$ (0 + 1)]] stuffed into his tailhole; you’ll have to oblige him and fuck the cocky bastard as hard as you can for insinuating that your height might be a problem.[else][if (((player.tallness >= 64) && (player.tallness < 68)))]You look straight into Andy’s eyes and tell him he’s going to be taking your [cock [$ (0 + 1)]] today. He nods as you grab his trim waist and says, "*Yes [if (gender() != 2)]sir[else]ma'am[/if]*". From the way his dick jumps at the brief contact you can tell he quite likes the idea of you stuffing your [cock [$ (0 + 1)]] into his tailhole.[else]You grab Andy by his polished horns and make him look up, tearing his gaze away from your body and directing it toward your face. His mouth drops open as you tell him you’re going to be fucking his little satyr ass today and his only response is a husky, "*Oh fuck yes.*" You can see his little knotted dog dick twitch at the thought of you ramming your [cock [$ (0 + 1)]] into his tailhole. When you release his horns he rubs the spot with a smile; he is obviously a fan of the rough treatment, and maybe even a little giddy about you being taller than him.[/if][/if][if (isTaur())]

You begin removing your [armor] slowly, sensually revealing your bare form. Andy quietly massages his leaking doggy dick as he watches, eyes hypnotized by your bare flesh. All you have to do is nod towards the barrel and the satyr climbs atop it, face down and ass in the air with his tiny little tail wagging in delight. His back is perfectly arched and his soft round ass cheeks spread, revealing a black rosebud winking in invitation. You give [eachCock] a quick flex before sliding your [cock [$ (0 + 1)]] against the satyrs hungry derrière. He presses back, his plump rump obviously inviting you to tunnel into his soft little bud to your heart’s content. Arching your own back you thrust forward and slide up his crack. All it takes is a single order and the satyr reaches back and guides your erect length into his ass.[if ((cockLength(0) < 7))]

As you sink into the satyr’s warm depths you hear a huff. The little bastard doesn’t sound too impressed. Well you’re gonna have to correct that, aren’t you? As a reward for his dissatisfaction you begin to pound the little asshole as hard as you can. First he releases an uncomfortable grunt of surprise. As you continue to wreck his hole Andy begins clawing at your front legs as he struggles to maintain his footing. Meanwhile above him, you are relishing in the way his soft ass molds around your dick, allowing you to shove your entire length into his cum tunnel with every downward stroke.[else][if (((cockLength(0) >= 7) && (cockLength(0) < 13)))]

As you push into the satyr’s hot little tail hole you hear a groan. He shoves his little soft rump back against your [cock [$ (0 + 1)]] like he can’t wait for you to fuck him hard. With a smile you begin working your back half, shoving your [cock [$ (0 + 1)]] into the little guy as roughly as you can. You feel him spreading his fuzzy ass cheeks, pulling them apart as you wreck his back door with hard full length strokes. His voice comes out in grunts as his body shivers around your [cock [$ (0 + 1)]]. Soon he can maintain his composure no longer and he’s clawing at your front legs, screaming for more as you wreck his ass with every downward stroke.[else]

As you press into the little guy’s back door he grunts, sounding uncomfortable as your [cock [$ (0 + 1)]] penetrates his tight tail hole. A sudden flinch sends your cock sliding up his crack. You feel his hand reach back and hold you to his entrance. He apologizes and tells you he’s ready again. With a smile you press forward, he does his best to remain motionless as you slowly rock back and forth. Then, with a goat-like bleat, your [cockhead [$ (0 + 1)]] pops into the little guy’s tight hole. With a roar of triumph you begin fucking Andy’s ass hard. He screams with every incursion, even as he shoves his hot little rump back against you. His cum tunnel is a hot sleeve of bareback bliss as you pound him into submission with deep, soul shattering strokes that have him begging you to never stop.[/if][/if]

After a while of filling up his back door you begin to feel a familiar pressure building. [if (hasBalls())]Your [balls] churn with your need for release as hot tingles shoot up your spine. [/if][if (hasVagina())]Even your [vagina] feels fit to explode as you mercilessly pound the sexy little satyr’s furry rump.[/if]

Andy’s ass is hot bliss wrapped around your [cock [$ (0 + 1)]]. Suddenly the rectal sleeve begins to clench around your [cock [$ (0 + 1)]]. Every spasm tells you the guy’s in the middle of his own orgasm. With clenched teeth you force your dick in and out of his clenching cum tunnel, the added tightness pushing you over the edge. Your voice comes out in a hoarse soul shaking groan as [eachCock] explodes. [if ((cockTotal() > 1))][eachCock] spits hot white semen, most of which travels through your [cock [$ (0 + 1)]] and inseminates Andy’s upturned backside. [if ((cumQ() >= 2500))]His belly swells dangerously as each of your dicks spits, creating a puddle of mixed man cream as Andy passes out beneath you. [/if][else]You hold your [cock [$ (0 + 1)]] deep inside Andy’s wrecked hole, pressed against him like a husband and wife snuggling for warmth. Your body trembles like a scared mouse as you unload into his tightly clenching bowels. [if ((cumQ() >= 2500))]From your vantage point above the two of you you can see Andy’s belly swelling dangerously. Baby batter leaks from his wrecked hole as well, creating an impressive puddle while making him look pregnant at the same time. [/if][/if][else]

You begin removing your [armor] slowly, saving the reveal of [eachCock] for last.[if ((cockLength(0) < 7))]

As you pull out your [cock [$ (0 + 1)]] Andy’s shoulders slump for a moment but he falls to his knees and sucks your rigid length into his mouth regardless of how he feels about your size. [if ((cockTotal() == 2))]He takes your remaining dick into his hand and fists it with a sure and practiced hand. [else][if ((cockTotal() > 2))]He takes two of your remaining dicks and fists them with two sure and practiced hands. [/if][/if]He hums as he sucks you in, drool leaking from the side of his mouth as you grab his curly hair and pull his talented mouth up and down your [cock [$ (0 + 1)]], fucking his face hard due to his reaction to your size.[else][if (((cockLength(0) >= 7) && (cockLength(0) < 12)))]

As you reveal [eachCock] Andy gives you an approving grunt as he falls to his knees and takes your [cock [$ (0 + 1)]] into his mouth with the hungry slurp of a dick loving slut. In one deft motion he sucks your entire length in, his throat muscles massaging your [cockhead [$ (0 + 1)]] as he smashes his face against your trunk. [if ((cockTotal() == 2))]He takes your remaining [cock 2] into his hand and fists it with a sure and practiced hand. [else][if ((cockTotal() > 2))]He takes two of your remaining dicks and fists them with two sure and practiced hands. [/if][/if]

He doesn’t choke or gag or even flinch when the sensation of his dick pleasing machinations cause you to thrust into his mouth. Throwing caution and decorum to the wind you grab a fist full of curly hair and pull the little sub up and down your [cock [$ (0 + 1)]], roughly fucking his throat as strings of spit fly off the blur that is your [cock [$ (0 + 1)]].[else]

As you reveal your [eachCock] Andy’s jaw drops. Your [fullChest] swells with pride as he falls to his knees like a reverent priest praying at a treasured alter. He wraps a trembling hand around your [cock [$ (0 + 1)]] and pulls it to his lips. He gags as you greedily shove forward but the little satyr sub doesn’t give up; he accepts your challenge and begins to furiously bob up and down the length of your [cock [$ (0 + 1)]], fighting through the gagging sensation until he’s able to take about a foot of your dick into his hungry mouth.[if ((cockTotal() == 2))]He takes your remaining dick into his hand and fists it with a sure and practiced hand. [else][if ((cockTotal() > 2))]He takes two of your remaining dicks and fists them with two sure and practiced hands. [/if][/if]

On a whim you wrap twin fists around the base of his polished black horns, a greedy smile spreading across your [face]. He stops, looking up into your eyes and silently begging you to do exactly what you’re about to do. With a snarl you begin fucking his face as hard as you can, listening to him choke and gag as you force his mouth wide and pump your [cock [$ (0 + 1)]] deep into his throat. [if ((cockTotal() > 1))]He even drops your other dicks as he grabs your [legs] and lets you soundly and deeply fuck his throat.</i>" You feel his voice vibrate your dick as he groans and his face jerks, but looking down at him, you see pure and utter bliss in his happy face with tears leaking down the side as you pump his mouth full of [cock [$ (0 + 1)]].[/if][/if][/if]

You have to tug Andy Mathis off your [cock [$ (0 + 1)]] to keep from filling his belly from the wrong end. As you do you remind him that you wanted his ass, even though his mouth was a nice treat.

Without rising he leans back and tucks his hands behind his legs, firmly lifting his little furry satyr rump so you can see his little hungry black cherry. You give his sexy little cheeks a hard slap and watch the fuzz covered skin ripple; it feels soft and perfect for a quick hard fuck. As you grab your spit covered [cock [$ (0 + 1)]] and aim it for his rear entrance his tail flits about and he bites his lip; he’s ready. With a feral grin down at your temporary lover you aim your spit shined cum filled trouser snake at the horny little sub’s hungry ass and dive right in.[if ((cockLength(0) < 12))]

As you sink into the satyr’s fuzzy little rump he croons, lifting his legs as he smiles up at you like an eager kid being given a new toy. You look down at the little happy sub and pull your rigid shaft out until nothing but the head remains, then shove forward in a sudden hard thrust. You watch his reaction, pleased to see his eyes roll back into his head as you grind your [cock [$ (0 + 1)]] around inside him. When you begin fucking his fuzzy rump with vicious body jarring strokes, he begins to convulse. Each powerful thrust sends a clap through the air and forces a sheep-like bleat from his howling maw. Then his hungry ass begins to flutter and clench around your madly fucking [cock [$ (0 + 1)]]. With one long bleat the satyr ejaculates, his knotted dog dick firing ropes of funky seed onto his fuzzy chest as you continue to wreck his ass, working like a madman towards your own release. He gives you a tired grin as he looks up at you, obviously happy you came.[else][if (((cockLength(0) >= 12) && (cockLength(0) < 19)))]

As you push into the satyr’s fuzzy little tight ass he grunts, shifting slightly as he bites his lip and looks up at you with a cocky, daring look. He reaches up and pulls your [face] into his without warning, kissing you deeply as you work your [cock [$ (0 + 1)]] into him. Once you’ve pushed a foot of your [cock [$ (0 + 1)]] into him, he jerks away and releases a whoosh of air, his breath smelling like fine wine. You feel the light hair on his arm tickling your back as he holds you close, grunting as you work your full length into him until you’ve fully hilted the little guy.

He clutches you as if holding on for dear life until you begin to pry his arms from around your body and lift your [fullChest] from his. He tries to smile up at you but your [cock [$ (0 + 1)]] has him gritting his teeth. His ass is insanely tight, holding you where you are as the little sub shivers. Without warning you watch a funky stream of hot baby batter shoot from his doggy dong, and then another and yet another still. He cums and cums and cums until his fuzzy chest and belly are covered in crisscrossing streams that pool around his gorgeous abs. He pants like a dog, his clenching hole finally giving out and allowing you to begin working towards your own release. With a grin you shove his legs into his jizz splattered chest and draw your [cock [$ (0 + 1)]] out until the only thing still inside the blissfully tight hole is your [cockhead [$ (0 + 1)]]. Soon you correct this by diving back into that hot little tail hole, thankful for the spit lube that allows you to fuck this little guy this hard. He grunts and groans at first, sounding uncomfortable. The next thing you know his hole is completely relaxed and he’s screaming for you to fuck him harder. You oblige, reaching top speed and listening to him bleat and groan as you fuck him in rough, body jarring strokes.[else]

As you push your big bloated trouser snake into the satyr’s tiny tail hole he yelps, managing to pull his not-so-tight tailhole out the way. You can tell he isn’t a virgin but not experienced enough to easily take your entire length. Even so you know he can do it, and even if he can’t, he’s about to. You grab your [cock [$ (0 + 1)]] and use your free hand to press down on the clasped fists keeping the satyr’s legs in the air and push. As your [cockhead [$ (0 + 1)]] is pressed again and again against his ripe little cherry you watch his face contort in a mixture of pleasure and pain. Then he takes a deep, deep breath and suddenly you pop inside.

The Satyr’s entire body convulses as he screams as if in intense pain as his dog dick erupts, sending gushing arks of funky satyr jizz into the air. The long ropes of potent seed land in his hair and on his face and shoulders and his fuzzy chest and finally his depleted and softening doggy dong flattens, the last of his copious load pooling inside his belly button. You can’t help but smile at the intensity of Andy’s orgasm, your [fullChest] swelling with pride at the knowledge of what you did with your size alone. Your [cock [$ (0 + 1)]] reminds you that the only part of it inside the satyr is the head and with a grin you begin to push into the now completely relaxed back door.

Andy is delirious as you work your [cock [$ (0 + 1)]] into his upturned rear. He babbles like a madman, making sounds that range between horror and elation. Ignoring his indecisive ecstasy you press onward. You can see the outline of your [cockhead [$ (0 + 1)]] distend his stomach, your [cock [$ (0 + 1)]] reaching into unexplored territory and reforming his body to suit your needs. You can’t help swirling your bloated baby maker around inside him, watching your [cockhead [$ (0 + 1)]] move around inside the satyr and listening to the noises he makes.

You finish playing and pull your [cock [$ (0 + 1)]] halfway out before slamming it into the satyr. He bleats as you fail to fully hilt him, his body halting your progress and denying you the ability to completely submerge your [cock [$ (0 + 1)]] in his tight little ass. When you begin fucking him with slowly mounting force he looks up into your face with eyes glazed over by pure bliss. Knowing that in his present state he can’t possibly not enjoy your [cock [$ (0 + 1)]] tunneling through him you throw caution to the wind and begin fucking Andy for all you’re worth. His orgasm addled brain can only spread his legs and hold them to his chest as you watch your giant dong slam into his stomach over and over again.[/if][/if]

With a groan your face contorts as you feel fluid working through [eachCock] as you pound the fleshy bunz of the little lust addled and cum covered satyr.[if (hasKnot())]

With a hoarse yell you shove your knot into the satyr who gives a yelp as your [cock [$ (0 + 1)]] spasms inside him, spurting into his now gaping love tunnel with a vengeance. [if ((cumQ() >= 2500))]You watch with relish as the little guy’s stomach swells, your baby batter filling him up from the back door and pushing his still bent legs forward, forcing him to let them go. [/if]Andy Mathis looks up at you with a lazy smile as he holds his hand up, asking for a high five. With a chuckle and a shake of your head you give it to him before tugging your knot, uncocking his insides and letting your potent seed spread onto the floor. Feeling a little tired and sweaty you look down at your cum covered and lightly dozing fuck buddy, watching his chest rise and fall before you gather your [armor] and exit through the back gate, headed back for camp now that you’ve had your fill.[else]

With a soul aching groan you shove your [cock [$ (0 + 1)]] into the satyr and unload a massive torrent of your own batch of spunky jism. [if ((cumQ() >= 2500))]Your body trembles as you soak his innards with blast after blast of ejaculent, some of which you can feel streaming down your [legs] as the little guy’s stomach swells with however much of your seed doesn’t fall into the puddle you’re creating below. [/if]Andy Mathis looks up at you with a lazy smile as he holds his hand up, asking for a high five. With a chuckle and a shake of your head you give it to him before tugging your [cock [$ (0 + 1)]], out of his cum greased backside. Feeling a little tired and sweaty you look down at your cum covered and lightly dozing fuck buddy, watching his chest rise and fall before you gather your [armor] and exit the building out the back door, headed back for camp now that you’ve had your fill.[/if][/if][do fx sexReward("no", "Dick")][do stat sens += -(1)]

<<<SCENE>>>
---
id: "black_cock.have_andy_fuck_you_prompt"
npc: "black_cock"
image: "andy-sex-analcatch"
gates: []
effects: []
choices: [{"label": "Vaginal", "goto": "black_cock.have_andy_fuck_you", "if": "(hasVagina())"}, {"label": "Anal", "goto": "black_cock.have_andy_fuck_you", "if": "(hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:983"
todo: 4
---
[if (hasVagina())]"*Well alright... So you want me to fuck you? Which of your holes would you like me to fuck?*" Andy prompts.[else]As Andy tosses his shirt back you lean forward and plant a wet kiss on his smooth pectoral, right next to the patch of fuzz stretching out like a diamond from the center. Kiss after kiss trails across his toned pectorals until you pull his pierced nipple into your mouth. The satyr groans, cringing against your lips.[if (isTaur())]

Andy’s soft hands glide down your sides to your lower back. You begin to tickle his other nipple with your head, tweaking it and gently pulling the bubblegum pink pierced flesh. As you do so you turn your head so you can see his foot long dog cock as it juts out from his body like an extra limb. When you’re finished with this foreplay you tell Andy how badly you want him inside of you.

As he walks around your [legs] he slides as hand across your haunch, his other hand tugging at his leaking dog cock. Once he’s in position you feel his strong hands pulling your [ass] apart as he prepares to enter you.[if ((todo("player.looseness(isVaginal)") < 2))]

You hear a low whistle and Andy says, "*Wow, you’re tight… hold on a sec.*" You look back in time to watch the satyr squat and shove his face into your [if (false)][vagina][else][ass][/if]. Your voice catches in your throat as you feel his tongue invading your tender opening. The strong muscle is soon joined by a finger that slips into you and swirls, the sensation causing you to swoon. Soon he leans back and spits before fingering the cold wetness into your [if (false)][vagina][else][ass][/if] with dual fingers. Your sexy groans seem to be egging him on as his dual fingers sink into you, spread and then retract. Once the sensation becomes familiar you tell him to stop playing and put his dick in you. His fingers obediently retract and he leans in, planting a wet kiss on your [if (false)][vagina][else][ass][/if] before putting the bullet shaped head of his dog cock up against your hungry hole, pushing in without delay. [do fx buttChange((12 * 1.5), true)]

Your head swims as his dick widens your [if (false)][vagina][else][ass][/if]. Your sharp gasp slows his advance; he’s a very attentive lover, so eager to please. He moves with a deliberate slowness, his fingers holding your [ass] firmly in place as he pulls back and pushes forward. He isn’t fucking you with his entire length but instead is slowly working it into you, allowing you to get used to his dog dick’s long thickness. Soon enough you feel his knot bump against your [if (false)][vagina][else][ass][/if] and he begins fucking you with deep eager thrusts that send your head reeling as you do everything you can to not take a step forward. In almost no time you feel the tell-tale tingle of your impending orgasm and, from the way his thrusts are becoming sloppy and less timed, you’d assume Andy feels the same.[else][if ((todo("player.looseness(isVaginal)") < 4))]

Andy spits into his hand and you turn to see him slickening his foot long cock. He smiles back at you and hooks a free finger inside your [if (false)][vagina][else][ass][/if]. You watch his bitten lip as his finger moves in and out of you. He adds one, and then a third, pushing through your insides and spreading your entrance in preparation for his thick dog cock. It is a pleasurable sensation, there’s no doubt about that, but not the one you wanted. As he catches your eye and smiles at you like a happy kid with a new toy you give him an impatient glare. He obediently dislodges his fingers from your [if (false)][vagina][else][ass][/if] and grabs his spit slickened member.

As he pushes into your hungry hole you squeeze his invading dog cock, loving the way it fills you up and stretches you open. [do fx buttChange((12 * 1.5), true)]Andy wastes no time and begins sliding his rigid length in and out of your [if (false)][vagina][else][ass][/if] with fevered need. Every time you feel his swollen knot bump against your entrance you squeeze, driving the satyr mad as he begins pounding you harder, his long dick making a glorious mess of your [if (false)][vagina][else][ass][/if] as you push back, his knot threatening to spread you open even further every time it slams against your [if (false)][vagina][else][ass][/if] before it is snatched away by Andy’s swiftly thrusting hips become sloppy and poorly timed. He’s close but a familiar tingle creeping up your spine tells you - you are as well.[else]

Andy slides a spit soaked hand against your [if (false)][vagina][else][ass][/if] with a whistle, "*Oh I’m going to like this.*" He says as he pulls your loose lips apart and gazes at your entrance with hungry eyes. He wastes no time and grabs his leaking dick and shoves it into your [if (false)][vagina][else][ass][/if] with a snarl. [do fx buttChange((12 * 1.5), true)]

Andy thrusts forward hard and swirls his dick around inside of you. Looking back you see his eyes are shut tight and his long tongue is hanging out of his open mouth as he pounds your hole with body jarring strokes. The surprising strength behind his thrusts is only matched by the sensations tingling through your body. You can feel his swollen knot slamming against your [if (false)][vagina][else][ass][/if], threatening to enter you before it is snatched away by his rapidly thrusting hips. Soon your body begins to quiver as you stand on the edge of your impending climax. From the sounds he’s making you’d guess he is as well.[/if][/if][if (hasCock())]

Andy thrusts forward and shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. You scream as his dick explodes inside your [ass] and [eachCock] explodes, releasing intense jets of baby batter as his knotted dog dick spasms inside of you.[if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you fire blast after blast of baby batter across the floor the cum spewing from your body pools around your [feet], leaving a pearly puddle below you.[else][if ((cumQ() >= 2500))]Your cum explodes out of [eachCock] like fireworks. Groaning like a dying man your shiver in ecstasy as your cum soaks the earth beneath your [feet], spreading out like a small lake made of moonlight.[/if][/if]

There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [ass] and holding the two of you together.[else]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] your body flinches and jerks as your climax rages on. The trembling of Andy’s swollen dog dick only serves to heighten the sensations coursing through your body.[pg] There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [ass] and holding the two of you together.[/if]

Andy chuckles as you look back at him, "*Sorry about the knot [name].*" You shrug because it’s no big deal. Even know the feeling of his hot flesh inside you makes you tingle. You can feel the hot wetness of Andy’s seed inside you as the two of you wait for the swelling of his knot to go down.

The two of you talk, holding an engaging conversation that discusses a range of unimportant but interesting topics. When his dick and knot finally deflate and send a cascade of satyr spunk dripping from your used hole you stay for a minute and enjoy his company. After a short time the two of you rise and you reward him with a kiss before grabbing your [armor] and pulling it on as you head back to camp.[else]

His hands slide down your back and land on your [ass], pulling you closer by your cheeks. You begin to tickle his other nipple with your hand, tweaking it and even gently pulling at the piercing. When you straighten up you tell him to get on his back.

Once he’s down you can plainly see his tall standing erection. You guess his knotted dog dick to be a foot long. The guy is leaking like a sieve. Just looking at the tall standing canine cock makes your [if (false)][vagina][else][ass][/if] yearn to be filled. Andy is obviously as hungry for your [if (false)][vagina][else][ass][/if] as you are for his dog cock, you can tell by the way he palms your tender flesh. With a smile you lower yourself, reaching down to tug his knotted shaft towards your waiting [if (false)][vagina][else][ass][/if].[if ((todo("player.looseness(isVaginal)") < 2))]

The bullet shaped head of Andy’s dog prick stretches your [if (false)][vagina][else][ass][/if] to the max. The girth of it alone is almost enough to make you hop off and leave him there. Yet looking down at him, the way his eyes widen as he feels your tightness enveloping his cock, gives you the strength to continue. After dropping a line about what you’ll do to him should he move you slowly sink down onto the foot long member, your teeth clenched and you descend. [do fx buttChange((12 * 1.5), true)]

"*Wow, that’s tight.*" Andy says once you’ve sunk about halfway down his dick. You yourself are consumed with conflicting feelings of agony and ecstasy. You decide not to go any lower for now and begin your ascent. You ride Andy nice and slow at first, obtaining your sea legs and getting used to the sensation. After a while you’re able to quicken your pace and soon you’re fucking yourself with half the satyrs full length and feeling him tremble as he fights to remain motionless lest he suffer your wrath. Soon you lose yourself in riding him, slowly taking in more and more of his tower of a cock until you’re finally taking the whole thing. With your chest swelling with pride you begin to feel an internal tingle and you know you’re dangerously close to your climax. From the way he trembles and groans you can tell Andy is too.[else][if ((todo("player.looseness(isVaginal)") < 4))]

As the bullet shaped head of Andy’s dog prick pushes into your [if (false)][vagina][else][ass][/if] he reaches forward to grab your hips, presumably to pull your body up and down his tall standing erection. All it takes is a look to stop him and you tell the satyr to relax. He shudders inside of you as you sink down his rigid pole with deliberate slowness. [do fx buttChange((12 * 1.5), true)]

"*Oh Marae.*" He gasps as you sink, stopping at his swollen knot. You feel blissfully full and let him know with a deep tongue wrestling kiss. When you come up for air he just smiles up at you, trembling with excitement as he verbally reminds himself not to move. Ignoring his chanting you begin bouncing up and down his swollen dog prick, using him like your own personal dildo. His trembling actually spurs you to ride faster, your [if (false)][vagina][else][ass][/if] making a squelching sound as you ride his leaking cock. He begins to whine and you can’t help but sympathize with him. You could ride this living dildo forever, feel its slick heat as it penetrates your [if (false)][vagina][else][ass][/if] at exactly the perfect pace, controlled by your [legs]. Yet from the tell-tale tingle creeping up your spine you know it’ll end soon.[else]

As the bullet shaped head of Andy’s dog prick sinks into your [if (false)][vagina][else][ass][/if] you sink down the entire length without a problem. His eyes go wide as he looks up at you with his jaw hanging open. Then his hands stretch towards your hips like a boy hesitantly reaching for a present he can scarcely believe is real. You tell him he’s going to sit still and let him know what you’ll do to him if he doesn’t. Tucked inside you he complies as best he can. Even though he holds himself still he can’t seem to help to tremble beneath you but as his unconscious tremors vibrate his cock it’s not something you’re worried about. It only makes him a better toy. [do fx buttChange((12 * 1.5), true)]

"*Oh my… ahhnnn, fuck.*" he whines as you begin to slide up and down his doggy dick. The foot long cock is a hot rod of slick heat you ride at a leisurely pace, enjoying the teasing tickle caused by the trembling satyr beneath you. Once you’ve had your fill of torturing the poor guy you throw caution to the wind and begin to really ride him, enjoying the way he cringes every time your [if (false)][vagina][else][ass][/if] completely envelop his dog cock. The slap, slap, slap of your weight crashing down on his pelvis fills the air and you watch the trembling satyr hold on for dear life. The entire time you’re expecting him to pop at any moment but somehow he manages to hold on until you feel your satisfaction preparing to culminate in a climax of epic proportions.[/if][/if][if (hasCock())]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] [eachCock] explodes onto the satyr’s chest, intense jets of baby batter firing from [eachCock] as his spasms inside of you. [if (((cumQ() >= 250) && (cumQ() < 1000)))]As you unload Andy opens his mouth to catch your seed as it paints his chest and chin in streaks of pearly white baby batter.[else][if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you fire blast after blast of baby batter across Andy’s body you manage to liberally coat his entire form from his chin to his abs, [eachCock] spent as you drool out your last bit of spunk.[else][if ((cumQ() >= 2500))]Your cum explodes out of [eachCock] like fireworks and as you cry out so does Andy, sputtering as your titanic orgasm leaves him covered head to abs in your copious load.[/if][/if][/if]

Andy licks his lips as he looks up at you, still breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of glory of the post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [ass] and holding the two of you together.[else]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] your body flinches and jerks as your climax rages on. The trembling of Andy’s swollen dog dick only serves to heighten the sensations coursing through your body.[pg] Andy licks his lips as he looks up at you, still breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [ass] and holding the two of you together.[/if]

Andy chuckles as you look down at him, "*Sorry about the knot, [name].*" You shrug because it’s no big deal. You can feel the hot wetness of Andy’s seed inside you as the two of you wait for the swelling of his knot to go down.

The two of you talk, holding an engaging conversation that discusses a range of unimportant but interesting topics. When his dick and knot finally deflate and send a cascade of satyr spunk dripping from your used hole you stay for a minute and enjoy his company. After a short time the two of you rise and you reward him with a kiss before grabbing your [armor] and pulling it on as you head back to camp.[/if][do fx buttKnockUp("PREGNANCY_SATYR", "INCUBATION_SATYR", 50)][do fx sexReward("cum", (false ? "Vaginal" : "Anal"))][do stat sens += 1][do goto @camp][/if]

<<<SCENE>>>
---
id: "black_cock.have_andy_fuck_you"
npc: "black_cock"
image: "andy-sex-vaginalcatch"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:995"
todo: 5
---
As Andy tosses his shirt back you lean forward and plant a wet kiss on his smooth pectoral, right next to the patch of fuzz stretching out like a diamond from the center. Kiss after kiss trails across his toned pectorals until you pull his pierced nipple into your mouth. The satyr groans, cringing against your lips.[if (isTaur())]

Andy’s soft hands glide down your sides to your lower back. You begin to tickle his other nipple with your head, tweaking it and gently pulling the bubblegum pink pierced flesh. As you do so you turn your head so you can see his foot long dog cock as it juts out from his body like an extra limb. When you’re finished with this foreplay you tell Andy how badly you want him inside of you.

As he walks around your [legs] he slides as hand across your haunch, his other hand tugging at his leaking dog cock. Once he’s in position you feel his strong hands pulling your [ass] apart as he prepares to enter you.[if ((todo("player.looseness(isVaginal)") < 2))]

You hear a low whistle and Andy says, "*Wow, you’re tight… hold on a sec.*" You look back in time to watch the satyr squat and shove his face into your [if (0)][vagina][else][ass][/if]. Your voice catches in your throat as you feel his tongue invading your tender opening. The strong muscle is soon joined by a finger that slips into you and swirls, the sensation causing you to swoon. Soon he leans back and spits before fingering the cold wetness into your [if (0)][vagina][else][ass][/if] with dual fingers. Your sexy groans seem to be egging him on as his dual fingers sink into you, spread and then retract. Once the sensation becomes familiar you tell him to stop playing and put his dick in you. His fingers obediently retract and he leans in, planting a wet kiss on your [if (0)][vagina][else][ass][/if] before putting the bullet shaped head of his dog cock up against your hungry hole, pushing in without delay. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]

Your head swims as his dick widens your [if (0)][vagina][else][ass][/if]. Your sharp gasp slows his advance; he’s a very attentive lover, so eager to please. He moves with a deliberate slowness, his fingers holding your [ass] firmly in place as he pulls back and pushes forward. He isn’t fucking you with his entire length but instead is slowly working it into you, allowing you to get used to his dog dick’s long thickness. Soon enough you feel his knot bump against your [if (0)][vagina][else][ass][/if] and he begins fucking you with deep eager thrusts that send your head reeling as you do everything you can to not take a step forward. In almost no time you feel the tell-tale tingle of your impending orgasm and, from the way his thrusts are becoming sloppy and less timed, you’d assume Andy feels the same.[else][if ((todo("player.looseness(isVaginal)") < 4))]

Andy spits into his hand and you turn to see him slickening his foot long cock. He smiles back at you and hooks a free finger inside your [if (0)][vagina][else][ass][/if]. You watch his bitten lip as his finger moves in and out of you. He adds one, and then a third, pushing through your insides and spreading your entrance in preparation for his thick dog cock. It is a pleasurable sensation, there’s no doubt about that, but not the one you wanted. As he catches your eye and smiles at you like a happy kid with a new toy you give him an impatient glare. He obediently dislodges his fingers from your [if (0)][vagina][else][ass][/if] and grabs his spit slickened member.

As he pushes into your hungry hole you squeeze his invading dog cock, loving the way it fills you up and stretches you open. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]Andy wastes no time and begins sliding his rigid length in and out of your [if (0)][vagina][else][ass][/if] with fevered need. Every time you feel his swollen knot bump against your entrance you squeeze, driving the satyr mad as he begins pounding you harder, his long dick making a glorious mess of your [if (0)][vagina][else][ass][/if] as you push back, his knot threatening to spread you open even further every time it slams against your [if (0)][vagina][else][ass][/if] before it is snatched away by Andy’s swiftly thrusting hips become sloppy and poorly timed. He’s close but a familiar tingle creeping up your spine tells you - you are as well.[else]

Andy slides a spit soaked hand against your [if (0)][vagina][else][ass][/if] with a whistle, "*Oh I’m going to like this.*" He says as he pulls your loose lips apart and gazes at your entrance with hungry eyes. He wastes no time and grabs his leaking dick and shoves it into your [if (0)][vagina][else][ass][/if] with a snarl. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]

Andy thrusts forward hard and swirls his dick around inside of you. Looking back you see his eyes are shut tight and his long tongue is hanging out of his open mouth as he pounds your hole with body jarring strokes. The surprising strength behind his thrusts is only matched by the sensations tingling through your body. You can feel his swollen knot slamming against your [if (0)][vagina][else][ass][/if], threatening to enter you before it is snatched away by his rapidly thrusting hips. Soon your body begins to quiver as you stand on the edge of your impending climax. From the sounds he’s making you’d guess he is as well.[/if][/if][if (((hasCock() && hasVagina()) && 0))]

Groaning like a madman Andy suddenly thrusts forward, his swollen knot penetrating your vaginal walls and pushing you over the edge. With a simultaneous cry the two of you unload together. [eachCock] fires round after round of dick milk and your [vagina] screams in tingling triumph while the wet heat of Andy’s satyr spunk coats your insides. [if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you unload your cum pools around your [feet], spreading out in a giant puddle beneath you.[else][if ((cumQ() >= 2500))]As you unload you feel [eachCock] spasm and coat your [legs] and [feet] in hot pearly goo. Your orgasm rages on for what seems like an eternity, [eachCock] creating an ocean of melted pearl that stretches out and covers the ground around you.[/if][/if]

There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [vagina] and holding the two of you together.[else][if (hasCock())]

Andy thrusts forward and shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. You scream as his dick explodes inside your [ass] and [eachCock] explodes, releasing intense jets of baby batter as his knotted dog dick spasms inside of you.[if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you fire blast after blast of baby batter across the floor the cum spewing from your body pools around your [feet], leaving a pearly puddle below you.[else][if ((cumQ() >= 2500))]Your cum explodes out of [eachCock] like fireworks. Groaning like a dying man your shiver in ecstasy as your cum soaks the earth beneath your [feet], spreading out like a small lake made of moonlight.[/if][/if]

There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [ass] and holding the two of you together.[else][if ((hasVagina() && 0))]

You feel Andy’s swollen knot suddenly widen your vaginal walls as it’s shoved into your [pussy]. The sudden increased sensation pushes you over the edge and you cry out, your voice blending with his as you both unload. The sensation of his spasming dog dick unloading his tainted satyr seed into your body only serves to extend your orgasm, an orgasm so intense you find yourself screaming at the top of your lungs before the feeling falters and you’re left feeling tired.

There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [vagina] and holding the two of you together.[else]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] your body flinches and jerks as your climax rages on. The trembling of Andy’s swollen dog dick only serves to heighten the sensations coursing through your body.[pg] There you are breathing like you just ran a marathon. You feel an incredible amount of satyr spunk sloshing around in your horse half. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading throughout your body. You can feel Andy lying against your horse half, catching his breath before he stands and tugs his dog cock. You canter back, his swollen knot lodged inside your [ass] and holding the two of you together.[/if][/if][/if]

Andy chuckles as you look back at him, "*Sorry about the knot [name].*" You shrug because it’s no big deal. Even know the feeling of his hot flesh inside you makes you tingle. You can feel the hot wetness of Andy’s seed inside you as the two of you wait for the swelling of his knot to go down.

The two of you talk, holding an engaging conversation that discusses a range of unimportant but interesting topics. When his dick and knot finally deflate and send a cascade of satyr spunk dripping from your used hole you stay for a minute and enjoy his company. After a short time the two of you rise and you reward him with a kiss before grabbing your [armor] and pulling it on as you head back to camp.[else]

His hands slide down your back and land on your [ass], pulling you closer by your cheeks. You begin to tickle his other nipple with your hand, tweaking it and even gently pulling at the piercing. When you straighten up you tell him to get on his back.

Once he’s down you can plainly see his tall standing erection. You guess his knotted dog dick to be a foot long. The guy is leaking like a sieve. Just looking at the tall standing canine cock makes your [if (0)][vagina][else][ass][/if] yearn to be filled. Andy is obviously as hungry for your [if (0)][vagina][else][ass][/if] as you are for his dog cock, you can tell by the way he palms your tender flesh. With a smile you lower yourself, reaching down to tug his knotted shaft towards your waiting [if (0)][vagina][else][ass][/if].[if ((todo("player.looseness(isVaginal)") < 2))]

The bullet shaped head of Andy’s dog prick stretches your [if (0)][vagina][else][ass][/if] to the max. The girth of it alone is almost enough to make you hop off and leave him there. Yet looking down at him, the way his eyes widen as he feels your tightness enveloping his cock, gives you the strength to continue. After dropping a line about what you’ll do to him should he move you slowly sink down onto the foot long member, your teeth clenched and you descend. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]

"*Wow, that’s tight.*" Andy says once you’ve sunk about halfway down his dick. You yourself are consumed with conflicting feelings of agony and ecstasy. You decide not to go any lower for now and begin your ascent. You ride Andy nice and slow at first, obtaining your sea legs and getting used to the sensation. After a while you’re able to quicken your pace and soon you’re fucking yourself with half the satyrs full length and feeling him tremble as he fights to remain motionless lest he suffer your wrath. Soon you lose yourself in riding him, slowly taking in more and more of his tower of a cock until you’re finally taking the whole thing. With your chest swelling with pride you begin to feel an internal tingle and you know you’re dangerously close to your climax. From the way he trembles and groans you can tell Andy is too.[else][if ((todo("player.looseness(isVaginal)") < 4))]

As the bullet shaped head of Andy’s dog prick pushes into your [if (0)][vagina][else][ass][/if] he reaches forward to grab your hips, presumably to pull your body up and down his tall standing erection. All it takes is a look to stop him and you tell the satyr to relax. He shudders inside of you as you sink down his rigid pole with deliberate slowness. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]

"*Oh Marae.*" He gasps as you sink, stopping at his swollen knot. You feel blissfully full and let him know with a deep tongue wrestling kiss. When you come up for air he just smiles up at you, trembling with excitement as he verbally reminds himself not to move. Ignoring his chanting you begin bouncing up and down his swollen dog prick, using him like your own personal dildo. His trembling actually spurs you to ride faster, your [if (0)][vagina][else][ass][/if] making a squelching sound as you ride his leaking cock. He begins to whine and you can’t help but sympathize with him. You could ride this living dildo forever, feel its slick heat as it penetrates your [if (0)][vagina][else][ass][/if] at exactly the perfect pace, controlled by your [legs]. Yet from the tell-tale tingle creeping up your spine you know it’ll end soon.[else]

As the bullet shaped head of Andy’s dog prick sinks into your [if (0)][vagina][else][ass][/if] you sink down the entire length without a problem. His eyes go wide as he looks up at you with his jaw hanging open. Then his hands stretch towards your hips like a boy hesitantly reaching for a present he can scarcely believe is real. You tell him he’s going to sit still and let him know what you’ll do to him if he doesn’t. Tucked inside you he complies as best he can. Even though he holds himself still he can’t seem to help to tremble beneath you but as his unconscious tremors vibrate his cock it’s not something you’re worried about. It only makes him a better toy. [if (0)][do fx cuntChange((12 * 1.5), true)][else][do fx buttChange((12 * 1.5), true)][/if]

"*Oh my… ahhnnn, fuck.*" he whines as you begin to slide up and down his doggy dick. The foot long cock is a hot rod of slick heat you ride at a leisurely pace, enjoying the teasing tickle caused by the trembling satyr beneath you. Once you’ve had your fill of torturing the poor guy you throw caution to the wind and begin to really ride him, enjoying the way he cringes every time your [if (0)][vagina][else][ass][/if] completely envelop his dog cock. The slap, slap, slap of your weight crashing down on his pelvis fills the air and you watch the trembling satyr hold on for dear life. The entire time you’re expecting him to pop at any moment but somehow he manages to hold on until you feel your satisfaction preparing to culminate in a climax of epic proportions.[/if][/if][if (((hasCock() && hasVagina()) && 0))]

Groaning like a madman Andy suddenly thrusts forward, his swollen knot penetrating your vaginal walls and pushing you over the edge. With a simultaneous cry the two of you unload together. [eachCock] fires round after round of dick milk and your [vagina] screams in tingling triumph as the wet heat of Andy’s satyr spunk coats your insides. [if (((cumQ() >= 250) && (cumQ() < 1000)))]As you unload Andy opens his mouth to catch your seed as it paints his chest and chin in streaks of pearly white baby batter.[else][if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you unload the Andy opens his mouth to catch your seed as it paints his chest, chin and abs in a thick coating of white goo.[else][if ((cumQ() >= 2500))]As you unload the satyr practically drowns in your baby batter, coated from horns to abs in a heavy coating of white spooge that pools around the two of you like a lake of melted pearls.[/if][/if][/if]

Andy licks his lips as he looks up at you, breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [vagina] and holding the two of you together.[else][if (hasCock())]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] [eachCock] explodes onto the satyr’s chest, intense jets of baby batter firing from [eachCock] as his spasms inside of you. [if (((cumQ() >= 250) && (cumQ() < 1000)))]As you unload Andy opens his mouth to catch your seed as it paints his chest and chin in streaks of pearly white baby batter.[else][if (((cumQ() >= 1000) && (cumQ() < 2500)))]As you fire blast after blast of baby batter across Andy’s body you manage to liberally coat his entire form from his chin to his abs, [eachCock] spent as you drool out your last bit of spunk.[else][if ((cumQ() >= 2500))]Your cum explodes out of [eachCock] like fireworks and as you cry out so does Andy, sputtering as your titanic orgasm leaves him covered head to abs in your copious load.[/if][/if][/if]

Andy licks his lips as he looks up at you, still breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of glory of the post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [ass] and holding the two of you together.[else][if ((hasVagina() && 0))]

You feel Andy’s swollen knot suddenly widen your vaginal walls as it’s shoved into your [pussy]. The sudden increased sensation pushes you over the edge and you cry out, your voice blending with his as you tremble. The sensation of his spasming dog dick unloading his tainted satyr seed into your body only serves to extend your orgasm, an orgasm so intense you find yourself screaming at the top of your lungs. You rub your stomach as you look down at the satyr, noting that your belly is slightly swollen from the amount of jizz trapped in your body.

Andy licks his lips as he looks up at you, still breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [vagina] and holding the two of you together.[else]

Andy thrusts forward, losing control as he shoves his swollen knot into your [asshole] with a crazed snarl. The sudden widening of your rectal opening pushes you over the edge. As his dick explodes inside your [ass] your body flinches and jerks as your climax rages on. The trembling of Andy’s swollen dog dick only serves to heighten the sensations coursing through your body.[pg] Andy licks his lips as he looks up at you, still breathing like he just ran a marathon. Your body feels heavy but at the same time you’re blissfully aware of the glorious post orgasmic ache spreading through your body. You try to stand but Andy’s weight comes with you, his swollen knot lodged inside your [ass] and holding the two of you together.[/if][/if][/if]

Andy chuckles as you look down at him, "*Sorry about the knot, [name].*" You shrug because it’s no big deal. You can feel the hot wetness of Andy’s seed inside you as the two of you wait for the swelling of his knot to go down.

The two of you talk, holding an engaging conversation that discusses a range of unimportant but interesting topics. When his dick and knot finally deflate and send a cascade of satyr spunk dripping from your used hole you stay for a minute and enjoy his company. After a short time the two of you rise and you reward him with a kiss before grabbing your [armor] and pulling it on as you head back to camp.[/if][if (0)][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_SATYR", "INCUBATION_SATYR", 50)][/if][else][do fx buttKnockUp("PREGNANCY_SATYR", "INCUBATION_SATYR", 50)][/if][do fx sexReward("cum", (0 ? "Vaginal" : "Anal"))][do stat sens += 1]

<<<SCENE>>>
---
id: "black_cock.meet_harry_roswell"
npc: "black_cock"
image: "harry-intro"
gates: []
effects: []
choices: [{"label": "Sex", "goto": "black_cock.romp_up_with_harry", "if": "((player.lust >= 33))"}, {"label": "Never mind", "goto": "black_cock.nevermind_to_harry"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1108"
todo: 1
---
[if ((flag.BLACK_COCK_MET_HARRY == 0))]You catch yourself staring at the keep out sign stuck into the bare ground at the back of the tent. It makes you wonder what the cook's like and how he makes food with such an enticing aroma. Instead of doing the logical thing and asking a member of the staff if you can meet the cook, you resolve to sneak in.

It doesn't prove to be too hard. Neither the harpy, the satyr nor the echidna morph look up as you [if (isNaga())]slither[else]walk[/if] on silent [feet] towards the back. You open the flap and glance over your shoulder, scanning the tent to make sure you're not being caught. You spot one of the ubiquitous pot- bellied satyrs. He looks you straight in the eye and gives you a conspiratorial wink before going back to his drinking game. Apparently the only security in this place is the sign itself.

Then you turn around and come face to face with an angry rhino morph. Bulging muscles wrapped in rough gray skin wearing nothing but an apron greats you with a furious sneer. From the looks of things he's ready to pummel you into mush.

"*Can you read?*" his gruff voice calmly asks. You, of course, can read so you nod, "*Oh really? Because I could've sworn there was a big ass sign hammered into the ground with big ass letters painted on it saying to keep out of this part of the tent… but let me check, I could be wrong.*" He punches the flap beside you, he's much faster than he looks. His eyes lock on the wooden sign, "*Nope… still there.*"

No brilliant or even plausible excuse rises to the surface of your mind as you begin to feel like a child getting caught with a hand in the cookie jar. Then the rhino man's angry expression breaks as he begins to laugh at your expense, a loud obnoxious and somewhat relieving sound. Still chuckling he says, "*You should'a seen the look on your face.*"

Once he's done laughing at your expense, the thick and incredibly muscled rhino morph holds out a hand, "*Truth be told I don't give a rat's ass about you comin' in here. I'm the owner and cook of The Black Cock, name's Harry, Harry Roswell.*" Then he gives you a menacing glare, one so comical you both break into raucous laughter.

All jokes aside, the happy rhino man turns away and begins to stir a big pot of spicy chilli before saying, "*What's your name sport?*" Graciously deciding to ignore the fact that he just called you sport, you give him your name., "*Alright [name], what can I do ya for?*" he asks, suddenly all business as he cooks.[do flag BLACK_COCK_MET_HARRY = 1][else]Remembering the super secret agent moves you used to get into the back the first time, you can't help but chuckle. You simply walk to the back and push open the flap, letting yourself in and not giving a fuck about anyone seeing you. A wave of heat and the aroma of cooking meat hits you in the face as you do so.

Hearing your entrance Harry Roswell turns his head towards you and smiles big.

"*Hey [name], what can I do ya for?*"[/if]

<<<SCENE>>>
---
id: "black_cock.nevermind_to_harry"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.check_staff"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1133"
todo: 0
---
You tell Harry you just wanted to chat and he tells you he'll be cooking while you talk. The conversation doesn't cover anything terribly important. Harry makes a bunch of sex jokes about harpies, satyrs, centaurs and even you as he continues to cook. By the time you leave your sides are hurting from laughing so hard.

<<<SCENE>>>
---
id: "black_cock.romp_up_with_harry"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Get Fucked", "goto": "black_cock.have_harry_fuck_you"}, {"label": "Never mind", "goto": "black_cock.nevermind_to_harry_sex"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1139"
todo: 0
---
[if ((flag.BLACK_COCK_HARRY_SEX_INTRO == 0))]Looking at the big burly masculine rhino morph you can't help but wonder at his partial nudity. He seems to be naked beneath his apron, an observation confirmed when a long tube appears as he moves, swinging just below his knees. As you stare at the enormity of that bulge he clears his throat. You look up to find his eyes looking onto yours, his face pulled into a cocky grin.

Then he chuckles, "*Alright [name], if you wanna play I'm game.*" Then he takes a knife and points it at you, a menacing but playful gesture, "*...but my back door's off limits and the only pussy I get pregnant is my wife's.*"[do flag BLACK_COCK_HARRY_SEX_INTRO = 1][else]You lick your lips, gazing longingly at the rhino morph's muscle etched form. He, of course, catches you and wags his dick at you with his free hand while the other hand continues to stir a big pot of chilli.

"*You want some?*" He asks.[/if]

<<<SCENE>>>
---
id: "black_cock.have_harry_fuck_you"
npc: "black_cock"
image: "harry-sex-getfucked"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1154"
todo: 0
---
You accept the rhino morph's offer and watch as he sets the burners and oven to lower temperatures.  From his bulging arms to his muscled legs he is a bevy of corded muscle. His big meaty ass moves around as he stirs pots and covers meat so nothing is burned, then he turns toward you and tugs his apron off, allowing you to see the long rhino dick he has promised you. It lifts in greeting, jutting outward and stretching in your direction. The pink shaft is spotted with dark splotches of brown with an oblong ridge widening its middle. It has to be at least three inches thick and eighteen inches long!

Before you can begin to undress Harry Roswell grabs you by your [armor] and pushes you over to a table littered with various food items. From behind the beefy guy holds you, using his powerful hips to pin you to the wooden surface. You feel his strength in every gesture, every motion as his long dong nestles with your [ass]. When you go to undress yourself he pushes your hands onto the table and begins roughly pulling your [armor] off. Every motion tells you he is in complete control as you're forcibly stripped while being surrounded by cutlery and bowls of various ingredients.

The cook then grabs you by the waist, squeezing your now nude form as he slides his meaty rhino cock belly flat across your [asshole], thrusting with glee.[if ((analCapacity() < 40))]

"*You hear a disheartening tsk and look up to find Harry Roswell looking disappointed. He catches your questioning gaze and simply says, "<i>Too little.*"

Yet still he keeps you pinned. His wet tower of a dick is still lying between the cheeks of your [ass] for some reason; your heart sinks as you realize that he plans to continue despite not being able to fit. The panic inducing thought is quickly dispelled when he thrusts his dick belly first against your upturned ass. It seems he has less forcibly invasive intentions.

His hands push and pull your prone form into position. [if (isBiped() == true) "He firmly arches your back and wraps a powerful arm around your neck. He then tells you to spread your [legs] and you do so with a smile. Without warning he turns your head to plants a hard kiss on your lips."][if (isNaga() == true) "He presses your [fullChest] into the table and wraps an arm around your neck. You can't help the way your coils slide around his legs as you're forcibly restrained. With a chuckle and some difficulty he extracts one leg and widens his stance, turning your head to plant a hard kiss on your gasping lips as your coils tighten around the single leg they hold in their serpentine grip."][if (isTaur() == true) "He wraps his arms around the middle of your lower section and lifts, showing off his prodigious strength as he forces you onto your front two legs while he gets you into optimal position. He laughs as you look back, a warning on your face for him to drop your back two legs. The laughter breaks your feigned annoyance and he himself plants a kiss on your haunch as he drops you right where he wants you."]

Then he slides his dick belly first against your [asshole] again, sending a shudder through your body.

"*Oh shit.*" He breathes into your ear as his muscular hands hold onto your [ass]. He begins hotdogging your upturned [ass] with rapid thrusts. Your [asshole] flutters in undeniably pleasurable sensations that cause you to release a loud moan trembling with need. Somewhere in the back of your mind you're thankful for his restraint. Thankful for his not breaking into your back door with reckless and selfish need. Thankful for his not splitting you open and forcibly raping you into unwilling submission. Being fucked in this manner only serves to heighten your lust and you quickly realize that the pleasurable sensations will never bring you to climax.[if ((hasCock() && hasVagina()))]

Almost the moment you think this, Harry dips his free hand into some creamy concoction and reaches down beneath the table. When his hand grazes your [cock] he wraps a fist around it and gives it a few pleasurable pumps. You push back against his oblong dick greasing up your hole as he massages your [cock] with a practiced and experienced hand. [if (hasBalls())]His powerful grip begins to slide down your [cock]. They continue down to your [balls] and give them a firm but gentle squeeze, one that sends you bucking back into his giant cock as it spills gobs of precum onto your [ass]. [else]His powerful grip slides down your [cock] with firm squeezes, his thumb rubbing the top of your dick before it travels south. [/if]When he reaches your [pussy] he dips a practiced finger into your snatch, sending tingles through your body that have you gasping for air. The arm around your neck falls to your groin and wraps itself around your [cock]. "*Time to cum, [name].*" is whispered into your ear as one hand tugs at your [cock] and the other begins to slide in and out of your hungry [vagina]. The triple sensations of the teasing pressure on your [asshole], the firm tugging of your [cock] and the mind blowing finger fucking of your [pussy] is enough to drive you mad. He keeps you on the edge for a while, goading you on as you beg for release. You begin to tremble with need as he dominates your body, controlling you like a puppeteer manipulating an old marionette. Then, teeth clenched and ass pushing back against him, you explode, shivering and convulsing as you fall flat against the table, crushing your [fullChest] beneath you as the last dregs of your orgasm leak from [eachCock] and your [pussy].[else][if (hasCock())]

Almost the moment you think this, Harry dips his free hand into some creamy concoction and reaches down beneath the table. When his hand grazes your [cock] he wraps a fist around it and gives it a few pumps. You push back against his oblong dick greasing up your hole as he firmly massages your [cock]. [if (hasBalls())]His powerful grip begins to slide down your [cock]. They continue down to your [balls] and give them a firm but gentle squeeze, one that sends you bucking back into his greasy cock as it spills gobs of precum onto your [ass]. [else]His powerful grip slides down your [cock] with firm squeezes, his thumb rubbing the top of your dick as it travels south probably searching for a pair of gonads you don't have; once his fruitless search is over he returns to tugging your [cock]. [/if]Time to cum, [name]</i>" he breathes into your ear. You hear him spit into his other hand and release a deep shuddering groan as it joins the other, lubing up your [cock] with rhino spit. Two hands play with your [cock] as an oversized dick greases up your upturned [ass]. The dual sensations have you trembling with need. He keeps you on the edge for a while, goading you on as you beg for release. Your body trembles with need as he completely controls your body. Then, teeth clenched and ass pushing back against him, you explode, shivering and convulsing as you fall flat against the table, crushing your [fullChest] beneath you as the last dregs of your orgasm leak from [eachCock].[else][if (hasVagina())]

The moment you think this, Harry reaches his free hand down beneath the table. When he reaches your [pussy] he dips a practiced finger into your snatch, sending tingles through your body. He begins to thrust his finger and hips at the same time, crushing you between his dick and powerful fingers in an oddly satisfying combination of sensations. He plays with your pussy, obviously quite experienced with pleasing a woman as he brings you to climax after climax using the dual sensations created by the belly of his hot dogging cock against your [asshole] and the expertise with which he plays with your [pussy]. Then his other hand travels southward and he uses both to tug at the tender lips of your vulva, gently stretching them before pushing them together. He begins to alternate hands, using one to get you off and then the other. [if ((wetness() >= 4))]Every time you gush fluid onto his fingers he vibrates his palm, sending uncontrollable shuddering screams into the air as the sensations intensify. [/if]Once he's satisfied with the number of times you've spilled girl cum onto his kitchen floor, he pulls his finger from your pleasantly tingling [pussy].

The Rhino puts a hand covered in your juices in front of your [face], "*Lick it.*" He commands and in your post-orgasmic state you don't even think about it, you just stick your [tongue] out and lap up a bit of your own cum. Before you finish he wraps the hand around your lips, smashing your cum into your face as his other wet hand pushes against your back. He begins hot dogging your upturned ass with brutal thrusts that send echoing claps through the room. You can't help clenching your ass cheeks as he roughly humps against you. He smacks your [ass] before the arm holding his cum scented palm to your face pulls back. With a hand now wrapped around your waist he increases the pace and when his thrusts become sloppy you know he's close.[/if][/if][/if][else]

Harry looks down at your ass with a wide grin, "*I can work with this.*" He says as he palms your [ass], getting a nice long grope.

His weight lifts off of you as he kneels behind you. Rough hands snatch your [ass] back against his face, his tongue thrust out and penetrating your [asshole]. He growls as he suckles your pucker, streaming gobs of spit sliding down your [legs] as he spits, then sucks, then spits again before suckling your [asshole] again. Then you feel his long tongue being pushed into your back door, wiggling through your receptive tunnel. His head begins to move back and force, his chin slamming into your [ass] as he roughly tongue-fucks your [asshole] until you're quivering from the sensation. A large hand lands on your [ass] with an echoing slap. As the hand falls again you find yourself pushing back into the rhino morph's tongue, a hunger deep in your gut that you know just his tongue won't satisfy.

With your [asshole] spit shined and dripping saliva Harry rises.

"*Ready?*" He says with a smile curling across his face.

You take a deep breath, remind yourself to relax and tell him you're ready. [if (((analCapacity() >= 40) && (analCapacity() < 55)))]

When the flared head of his rhino dong touches your [asshole] you silently wonder how he's going to fit all that into you. He begins to slowly push against your upturned [asshole], working his thick flared head into your rear entrance with a patient steady pace. It's slow work but every time his fat dick pushes forward you feel yourself opening more and more. After a short time his gentle labor begins to bear fruit as he pressed deeper and deeper, opening your up your rear entrance and pushing past your anal canal. Gritting your teeth you hold yourself steady, muscles tense as you are impaled by the rhino morph's long slimy oblong-shaped dong. You've gotta admit that this is one huge fucking dick.[do fx buttChange((18 * 3), true)]

He starts off slow, working his ass stretching rhino dick into your back door with steadily deeper strokes. Somehow he knows to back off just as the pressure becomes too much to bear before slowly tunneling forward. The sensation of being slowly stretched is a teasing scratch to an itch you didn't know you had. Each vein, each curve in his widening member sends a sudden heat blooming through your insides and a quivering through your [legs]. Your body is enraptured by the slow steady progress and you have to admit that you're impressed by Harry Roswell's patience. When you feel the rough skin of his pelvis softly land on your [ass] your mouth drops open at the realization that he has somehow managed to work the entirety of his giant dong into your body. With a bitten lip you widen your legs, desperate for the true fucking to begin.[else][if ((analCapacity() >= 55))]

When the flared head of his long rhino dong touches your [asshole] you give him a lust filled groan. He rewards you with an eager thrust, the flared head of his rhino dong popping into you with no problem. His hands slide up your body as he begins to play around inside of you. First his big slab of rhino meat twirls around, sending a hurricane of sensation through your [ass]. Then he pulls his dick completely out of your hole and when you look back to see what he's doing he thrusts forward hard, shafting you in one go. He continues like this, enjoying the freedom of movement provided by your [asshole] as he sends crushing waves of pleasure through your body. Then he grabs you purposefully and you know that playtime is over.[/if][/if]

As if reading your mind Harry pulls his long dong out of your body until only the head remains. You feel the void left in the wake of his cock as an empty hunger. Then he shoves forward, forcing the entirety of his rhino dick into your body with a sudden brutal pelvic slap against your [ass] that knocks the wind out of you. He repeats this a little more quickly again and again until he reaches top speed and there is no pause and no time to react. He just repeatedly pounds into your [asshole] with freight train force and there is nothing you can do but scream in ecstasy. The brutal passion of the powerful man fucking you for all he's worth crashes into your senses and forces your body and mind to convulse wildly. Your mind is filled with the painful pleasure of being smashed into the table, of your nails scratching the wooden surface, of the brutal assault on your [ass] as a greedy dick uses you for its own pleasure. As you howl and groan for all the world to ear you begin to feel a familiar pulsing sensation in your nethers. You hear a growl above you as Harry's thrusts became more brutal and less timed, he moves the table beneath the two of you with every thrust.

He pounds you with every bit of strength he has and suddenly his dick is shoved in to the hilt and trembling as a it fires hot semen into your body. Knowing that the married rhino is cumming pushes you over the edge and with one last unending scream you reach the nirvana of climax.[if ((hasCock() && hasVagina()))]

Your entire body tingles as you unload, your [cock] and [vagina] both erupting without being touched as the giant dong trembles inside your [asshole]. You flail like a fish out of water as the trembling of [eachCock] and the flooding of your [pussy] drowns out every other feeling except that of the large dong pressed into your [asshole].[else][if (hasCock())]

Your entire body tingles as you unload, your [cock] erupting without being touch as the giant dong trembles inside your [asshole]. You flail like a fish out of water as the trembling of [eachCock] drowns out every other feeling except that of the large dong pressed into your [asshole].[else][if (hasVagina())]

Your entire body tingles as you cum, your [vagina] erupting without being touched as the giant dong trembles inside your [asshole]. You flail like a fish out of water as the flooding of your [pussy] drowns out every other feeling except that of the large dong pressed into your [asshole].[/if][/if][/if]

The Rhino puts a hand covered in your juices in front of your [face], "*Lick it.*" He commands and in your post-orgasmic state you don't even think about it, you just stick your [tongue] out and lap up a bit of your own cum. He tugs his giant dick from your wrecked ass and gives it a gentle palming, a silent thank you for the quick break from work.[/if]

As he helps you clean up he tells you how much he likes your ass. After chatting for a little bit he tells you he has to get back to work. As you walk out, the tent flap all eyes are on you. After a few moments one of the satyrs sticks his fingers to his lips and gives a high-pitched wolf whistle. Some of the tables with people in them erupt in stomping and clapping. Harry's harpy wife catches your eye and gives you a conspiratorial wink, rubbing her pussy through her tight little cut off pants as she watches you leave.[do flag BLACK_COCK_HARRY_SEX_COUNTER += 1][do fx sexReward("cum", "Lips")]

<<<SCENE>>>
---
id: "black_cock.nevermind_to_harry_sex"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.enter_the_black_cock"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1218"
todo: 0
---
You put your hands up in an attempt to look innocent as you tell the man he's crazy and you weren't thinking any such thing.

He gives you a disbelieving look before rolling his eyes and saying, "*Alright ya little cock tease, feel free to hang around if you want.*" He reaches down and tugs at the thickening bulge swinging near his knees. After a few minutes of chatting and watching him cook you decide you'd best be leaving.

<<<SCENE>>>
---
id: "black_cock.meet_frida"
npc: "black_cock"
image: "frida-intro"
gates: []
effects: []
choices: [{"label": "Yes", "goto": "black_cock.order_fridas_cake"}, {"label": "No", "goto": "black_cock.no_thanks_to_cake"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1227"
todo: 1
---
[if ((flag.BLACK_COCK_MET_FRIDA == 0))]You approach the echidna-girl's side of the counter, taking a seat in one of the barstools. She approaches you, a pleased smile decorating her visage.

"*I don't think I've seen you in here before. The name's Frida. Now, stranger, might I ask your name?*"

"*[name],*" you respond.

"*Nice to meet you, [name]. Now, tell me. What brought you here, hm? Perhaps it was the cake? Sure is a beauty, isn't it? It was my gran's recipe. She passed it down to my mother, and then to me. The secret? Our eggs. Oh, it may seem odd to you, but they're what makes the cake. It's what makes them so nice and fluffy. Would you like a piece? They're 10 gems each, and it includes a cup of milk.*"[do flag BLACK_COCK_MET_FRIDA = 1][else]Frida smiles at you as you take a seat in one of the barstools.[if ((flag.BLACK_COCK_FRIDAS_CAKE_EATEN_COUNTER > 0))]

"</i>You come here for another piece of cake?</i>"[else]

"*You ready for a piece of cake now, hun?*"[/if][/if]

<<<SCENE>>>
---
id: "black_cock.order_fridas_cake"
npc: "black_cock"
image: "frida-order-cake"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1246"
todo: 2
---
[if ((player.gems < 10))]You count out your gems and realize you're short on these at the moment.[do goto black_cock.enter_the_black_cock][else][if ((((player.hunger >= (todo("player.maxHunger()") - 10)) && (flag.HUNGER_ENABLED > 0)) || (status.Fullness && (flag.HUNGER_ENABLED == 0))))]**You are too full to consider ordering that that.**[do goto black_cock.enter_the_black_cock][else]You drop 10 gems into Frida's waiting hand. She stuffs them in one of her apron pockets as she removes the lid from the cake stand. She takes a dull knife from a nearby knife block and cuts you a piece, putting it on a plate. She sits the plate in front of you before retreating to the back of the tent to pour your milk. Within seconds, she returns with the milk, putting it down next to your plate.

"*Enjoy!*"[if ((flag.BLACK_COCK_FRIDAS_CAKE_EATEN_COUNTER == 0))]

You waste no time digging into the cake. She's right. The cake is absolutely delicious! Within moments, the savory morsel is gone. You wish that there had been more.[else]

You immediately dig in, very excited for another piece. You let out a small burp as you finish, but let out a sigh of disappointment at the fact that there is nothing left of your piece of cake.[/if][do fx refillHunger(35)][if ((flag.HUNGER_ENABLED == 0))][do fx modThickness(todo("player.maxThicknessCap()"), 2)][/if][do fx modTone(0, 1)][if (!(status.Fullness))][do fx createStatusEffect("Fullness", 2, 0, 0, 0)][else][do fx changeStatusValue("Fullness", 1, 2)][/if][do flag BLACK_COCK_FRIDAS_CAKE_EATEN_COUNTER += 1][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "black_cock.no_thanks_to_cake"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.enter_the_black_cock"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1272"
todo: 0
---
[if ((flag.BLACK_COCK_FRIDAS_CAKE_EATEN_COUNTER == 0))]You politely decline, not feeling very hungry at the moment.[else]You politely decline, explaining that you were just stopping by to say hello. Frida waves at you as you get up.

"*You come back and see me soon, you hear?*"[/if]

<<<SCENE>>>
---
id: "black_cock.check_patrons"
npc: "black_cock"
image: null
gates: []
effects: []
choices: [{"label": "Satyrs", "goto": "black_cock.satyr_gang_intro", "if": "((time.hours >= 19))"}, {"label": "Back", "goto": "black_cock.enter_the_black_cock"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1285"
todo: 0
---
[if ((time.hours >= 19))]There is a large group of loud satyrs taking up a table, throwing back mugs of beer and belching loudly, obviously too absorbed in their drinking to pay attention to anyone else.

[/if][if (((0 + 1) == 0))]There appears to be nobody interesting here.[/if]

<<<SCENE>>>
---
id: "black_cock.satyr_gang_intro"
npc: "black_cock"
image: "satyr-gang-intro"
gates: []
effects: []
choices: [{"label": "Let Them", "goto": "black_cock.let_the_satyrs_have_their_way_with_you", "if": "(((player.lust >= 33)) && (!(isTaur())))"}, {"label": "No", "goto": "black_cock.dont_let_the_satyrs_fuck"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1298"
todo: 0
---
As you walk towards the table of drunken satyrs the combined scents of arousal and booze hit you like a fist to the face. The drunk hairy goat men, unlike the satyr waiter, are beer bellied with muscle ripped arms and short unkempt excuses for horns. You spy several tall standing erections among the men as they shout for more beer, beer that is already being delivered to their table. One of the patrons smacks their satyr waiter's ass as he sets the beer down. He just chuckles and pulls an arm from around his waist, telling his customers he can't play and he has to work. They seem rowdy, rough and horny.

Suddenly one of them notices you watching their group and calls out.

"*Hey… yuuz gonna jus' stand there and watch or you wanta cum sit on this gud dick?*" He slurs through a thick auburn beard, holding his dick in one hand and a beer in another. Without waiting for an answer two hands at either sides catch you by the wrists.

<<<SCENE>>>
---
id: "black_cock.let_the_satyrs_have_their_way_with_you"
npc: "black_cock"
image: "satyr-gang-bang"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1313"
todo: 6
---
Greedy hands yank you back first over the table. The rough satyrs position you so your [ass][if (hasTail() == true) and tail] hang off the edge of the table. Immediately they begin pulling off your [armor]. As your body comes into view they make grunts of approval; they all begin high fiving and you hear several brash comments about your body including, "*[He]'s a beaut isn't [he]?*" and "*SKULLFUCK, SKULLFUCK, SKULLFUCK.*"

The other patrons in the tent merely glance over and give a little shrug, not caring that you're about to be gang banged by a bunch of horny satyrs.

One of the satyrs holds up a beer and yells something about a toast in your name. Cold beer splashes down your [fullChest] as the group of drunk satyrs give a barely audible toast as they all whip out their human dicks, already dripping with need.

A burly satyr hops on the table, straddling your face. He gives a bleat of pure joy as he swings apple sized balls around before smashing them against your [face]. You chuckle against the hot orbs as hands tug and yank you in different directions. You open your mouth and slather those swollen orbs with your tongue. The mind numbing scent of arousal is heavy in the air. You're surrounded by satyrs wrestling to get into position around you; you catch one being forced to his knees by another before a thick dick dripping with need is shoved into his throat.

One breaks from the herd and you begin to feel his fingers spreading your [ass]. Your [legs] are roughly manipulated out of the way before suddenly a thick dick is being forcefully shoved against your back door.[do fx buttChange(24, true)][if ((analLooseness() <= 1))]

Your painful groan is lost in the fuzzy sack smothering your face as you are roughly entered. You hear something about needing grease above the cacophony of cheering and groaning. The invading penis is suddenly retracted from your ass, the slicing pressure suddenly gone. Then your butt is pushed up into the air. You hear a rise in the hoops and hollers as several gobs of spit land on your [asshole]. A finger roughly forces your hole open, pushing the slick spit deeper into your tight ass. The satyr sitting on your face begins bouncing, his large balls tea bagging your open mouth. A hard slap lands on your upturned ass before you're dropped and yanked towards the rough satyr. His dick presses back into you, aided by the added lubricant. The sensation is actually making you groan into the orbs stretching your jowls. The dick at your back side begins roughly fucking you with powerful body jarring strokes that keep your mind in that hazy limbo between pain and pleasure. You find yourself quickly adapting to the sensation of being roughly pounded.[else][if ((analLooseness() <= 3))]

Your lust filled groan is lost in the fuzzy sack smother your face as you are roughly entered. After a few strokes, you feel the satyr at your ass roughly slap your [ass]. He begins roughly pounding your [asshole] inward, as if determined to merge his big bloated dick with your ass. A groan above you tells you the guy with his balls in your face is enjoying himself. The satyr fucking your [asshole] growls like a dog as he increases his pace until his thrusts are moving you across the table, much to the tea bagging satyr's delight. You hear a repeated bleating sound to your right and looking with your eyes you watch as a satyr is shoved horns first into the ground and roughly pounded by one of the others. The hooping and hollering group gets more rowdy as you are force-fed a heavy, sweaty sac and forcibly fucked by a big bloated dick that fills you up and makes you cry out in euphoric delight.[else]

You smile against the fuzzy sweaty liquid filled balls on your face as you are roughly impaled by one of the satyrs. He's not small but he's definitely not the biggest thing you've ever had in there. The satyr above you bleats and you open your mouth, listening to him sigh as he begins grinding his sac against your tongue and lips again. The satyr fucking your [ass] says something about room for more and another dick pushes its way into your [asshole]. Now that's more like it. The owner of the second dick pushing into your [asshole] must be under the table, holding onto the sides to keep himself up as he shoves his dick in alongside his friend's. As the two well-endowed satyrs fuck your [asshole] with rough thrusts, you can't help reaching down to spread your [ass]. With your mouth full of fuzzy nuts you groan. The two satyrs fucking your ass begin to synchronize and it feels as if one hot slab of meat is forcing its way through your experienced hole with reckless body jarring thrusts that have you cringing with need.[/if][/if]

The satyr ball fucking your [face] stands above you, jerking his towering erection and trembling as he begins shooting his heated baby batter on your [fullChest]. Now that you're looking at something other than his little black rosebud you can better see the other satyrs standing around you. Some are stroking their drooling dicks as they drink, curse and wrestle for position. Others have forgotten you completely and are fucking the faces and asses of weaker satyrs.[if (hasVagina())]

A nimble satyr standing on the sidelines manages to break from the others. He hops upon the table, standing above you and blocking the satyr roughly fucking your [ass] from view. [if (isBiped())]The satyr presses your [legs] forward. [else][if (isNaga())]The satyr embraces your coils as they slide around his body. [/if][/if]With a happy smile he enters you with a greedy shove of his hips.[do fx cuntChange(24, true)][if ((vaginalLooseness(0) <= 1))]

Your mouth stretches open into a howl of mixed pain and pleasure as your [pussy] is forcibly stretched by the satyr's giant dick. The constant pounding of your [asshole] is soon joined by a girthy prick sawing in and out of your vagina. You begin to tremble uncontrollably as you are fucked raw by multiple rough girthy dicks. As soon as you open your mouth to howl in ecstasy another satyr hops on the table, this one smashing his little black cherry into your open mouth. You can barely concentrate on rimming the satyr on your face as your [vagina] and [ass] are roughly fucked as you find yourself trembling and moaning into the sweaty ass engulfing your [face]. Your [pussy] feels like it's being split open by the hot meat slicing through your vaginal opening. Luckily it only takes you a short time to adapt to the sensation. As you are violently fucked, the satyr on your face presses his hot little bud into your face. You can taste the bitter-sweetness of another man's seed dripping from his happy hole. Your [pussy] and [ass] are being stuffed and pounded by pros and you know one of the satyrs surrounding you, jerking their dicks, was fucking this one. You swirl your tongue and press it into him. The little guy doesn't survive the quick licks and soon explodes onto your [fullChest], his seed joining his buddy's.[else][if ((vaginalLooseness(0) <= 3))]

Your mouth stretches open into a groan dripping with pleasure as the dick slides into your [vagina]. As soon as your mouth is open another satyr hops onto the table, his hooves clicking on the wood as he squats and offers you his black little cherry. Looking up you can plainly see that he was just getting fucked; his hole drips pearly white seed down onto his fuzzy balls, his heavy ass cheeks naturally spreading. He smashes his greedy ass into your face. You revel in the dicks pounding your [asshole] and [pussy] as you taste the potent bitter-sweetness of the seed leaking from the satyr. You swirl your tongue as your body is propelled up and down the table. The fucked satyr doesn't manage to hold on for long and soon he's squirting all over your [fullChest].[else]

You grin as the dick slams into your [pussy] with a sudden deep thrust. The satyr looks down with wide eyes and then up. With a snarl he begins pounding for all he's worth. Your [pussy] is being pounded harder and faster than your [asshole] and you can't help loving the dual sensations. The clattering of hooves on table makes you look up. Above you is a satyr, squatting to offer you his black rosebud. Looking up you can plainly see that he was recently getting fucked; his hole drips pearly white seed as he smashes it into your face. You revel in the dicks pounding your [asshole] and [pussy] as you taste the potent bitter-sweetness of the seed leaking from the satyr. You swirl your tongue as your body is propelled up and down the table. The fucked satyr doesn't manage to hold on for long and soon he's squirting his hot load all over your [fullChest].[/if][/if]

The spent satyr hops off of your [face] with a happy bleat and you watch him get shoved back into the table as a taller satyr grabs his horns and begins pounding him again, just as you are being pounded by the satyrs pushing you across the table.[/if][if (hasCock())]

As you are fucked hard, your wagging of [eachCock] draws the attention of several of the satyrs. Despite the fact that most of them are already getting fucked you can see them eyeing your meat in obvious hunger.

A single one of the dick hungry satyrs climbs onto your body. The pot-bellied little guy is shorter than the rest and as he reaches down and pulls your dick to his hole the satyr filling your ass reaches onto his shoulders and pushes the little guy down with a fierce snarl[if (hasVagina())], surprising the satyr balls deep in your [pussy][/if].[if ((biggestCockLength() < 10))]The satyr's hungry well fucked ass swallows your [cock biggest] whole without a single problem. The dual sensations of being fucked and ridden have your head swimming in ecstasy. His ass feels wet and you're pretty sure one of the satyrs fucking around your table were fucking him and lost a load in his ass. The fact that you're being pounded and ridden is quickly getting to you, and you know it won't be long before you lose a load into the satyrs well fucked cum tunnel.[else][if (((biggestCockLength() >= 10) && (biggestCockLength() < 14)))]

The satyr groans as he is forced down your [cock biggest]. You can feel the creamy wetness of another man's seed as your [cock biggest] stretches this satyr's little black cherry. Once he has sunk all the way down your length he begins to bounce, his hungry little ass working your [cock biggest] like full time job. The dual sensations of being fucked and ridden have your head swimming in ecstasy. The fact that you're being pounded and ridden is quickly getting to you, and you know it won't be long before you let loose your own load into the cum caked back door.[else]

The satyr flinches and whines as he is forced down your [cock biggest] with clenched teeth. The dual sensations of being ridden and fucked have your head swimming in ecstasy. As your length forcibly stabs into his ass, your eyes roll back and your neck goes slack, your head now hanging off the table. The bleating becomes more hurried as you reach down and help the satyr fucking your ass to push the little whining guy down your full length. Once he's hilted he trembles, his ass milking your dick as yet another load of funky satyr jizz fires onto your [fullChest]. The ass massaging your [cock biggest] is blissfully tight as he unloads and soon you're pulling the little guy up and down your length, slapping his ass to make him ride your [cock biggest] for all he's worth.[/if][/if]

When you open your eyes you see two satyrs wrestling, attempting to dominate each other as you are fucked and ridden. Turning your head, you see two satyrs fucking a third, filling him from both ends as the staff and patrons watch the satyr orgy with you in the middle. Then a furred groin darkens your view. Your chin is gripped and a thick cockhead slathers leaking pre onto your [face]. The satyr seems taller than the others, and you open your lips to accept the dick being shoved against your lips. The sensation of them just sitting there is almost enough to push you over the edge. Even the satyrs who were roughly fucking you just moments before take a break and let you get used to the sensation. At least that is what you think until a strong hand is pulling your head back and you're greeted with meaty beer belly and a stiff cock. This satyr seems to command a lot of respect. It's easy to see why, he's obviously the biggest both in terms of height and muscle and fat. Before you get a good look at the angry reddish pink dick below his fuzzy belly, it is being forced into your mouth.

It's not nearly as big as you would've thought, and as you breathe through your nose, you smell the bitter-sweet stink of his arousal. When he pulls out, every dick and ass lifts and pulls out as well. When he shoves forward, they do the same. Like a synchronized team the satyrs begin fucking and riding you hard, sending your lust into overdrive as you inhale their sweet sex.

The wet feeling of cold beer splashing down your [fullChest] and mixing with the semen already there only serves to heighten the pleasure of the synchronized assault on your genitals.[/if][if ((gender() == todo("Gender.GENDER_NONE")))]

The hard pounding of your asshole is getting to you and soon you're trembling as you finally feel that sweet sensation of release.[else][if ((gender() == todo("Gender.GENDER_MALE")))]

The pounding of your [asshole] and the hard riding of [eachCock] proves to be too much and soon you've erupted and each satyr fucking and being fucked by you responds by releasing his own seed, painting your chest, innards and throat with a white hot load.[else][if ((gender() == todo("Gender.GENDER_FEMALE")))]

You begin to tremble as every dick inside you slams in to the hilt and unloads. The hot wet gushing feeling spreading inside your [asshole], your [pussy] and throat send you over the edge as your [pussy] spurts around the dick pressing forward and unloading its corrupt baby batter into your womb.[else][if ((gender() == todo("Gender.GENDER_HERM")))]

You begin to tremble as every dick inside you slams in to the hilt and unloads. The hot wet gushing feeling spreading inside your [asshole], your [pussy] and throat sends you over the edge as [eachCock] swells and explodes. Your [pussy] spurts around the dick pressing forward and still unloading its hot corrupt baby batter into your womb.[else]

The hard pounding of your asshole is getting to you and soon you're trembling as you finally feel that sweet sensation of release.[/if][/if][/if][/if]

Finally exhausted, you slump on one of the satyrs, embracing his warm body. The rest of the satyrs are finally spent as well. When you've finally recovered from the ordeal, you get yourself cleaned up[$ todo("player.clothedOrNaked(', redress yourself')")] and return to your camp.[do fx fatigue(25)][do stat lib += 1][do stat sens += 2][do stat cor += 1][if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][if (hasVagina())][do fx knockUp("PREGNANCY_SATYR", "INCUBATION_SATYR")][/if][/if][do fx buttKnockUp("PREGNANCY_SATYR", "INCUBATION_SATYR")][do fx sexReward("cum", "Anal")]

<<<SCENE>>>
---
id: "black_cock.dont_let_the_satyrs_fuck"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: "black_cock.enter_the_black_cock"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1377"
todo: 0
---
Pulling your hands from their grip you tell the satyrs you weren't looking their way and make an abrupt U-turn, disappearing out the doors amidst a musical theme of laughter and feeling embarrassed as all hell.

<<<SCENE>>>
---
id: "black_cock.satyr_t_fs"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1386"
todo: 70
---
[if ((roll("black_cock.satyr_t_fs#2:0", 2) == 0))]

Heat floods your loins as thoughts of tight round asses and dripping pussies flood your mind.[do stat lust += 25][if ((player.lib < 100))][if ((player.lib < 50))][do stat lib += 1][/if][do stat lib += 1][/if][/if][if ((((roll("black_cock.satyr_t_fs#3:1", 3) == 0) && (0 < 0)) && (cockLength(smallestCockIndex()) < 12)))]

Heat funnels into your cock as the alcohol flushes through you. Reaching down to inspect it, you find it has grown longer.[/if][if ((((roll("black_cock.satyr_t_fs#4:2", 3) == 0) && ((0 + 1) < 0)) && (cockThickness(smallestCockIndex()) < 4)))]

You cock feels warm. When you reach down to inspect it, your suspicions are confirmed. it's gotten thicker.[/if][if ((((roll("black_cock.satyr_t_fs#5:3", 3) == 0) && (((0 + 1) + 1) < 0)) && hasBalls()))]

You feel a warmth rising into your face along with a bubbling of alcohol tickling your nose. Oonce it's subsided, you notice your face has a more masculine, angular shape to it.[do fx modFem(0, (2 + roll("black_cock.satyr_t_fs#5:4", 4)))][do stat lust += 20][/if][if (((((roll("black_cock.satyr_t_fs#7:5", 3) == 0) && ((((0 + 1) + 1) + 1) < 0)) && hasVagina()) && status.BonusVCapacity))]

You feel a tingling sensation in your vagina… that was weird.[if (status.BonusVCapacity)][do fx addStatusValue("BonusVCapacity", 1, -((roll("black_cock.satyr_t_fs#7:6", 5) + 5)))][if ((statusv("BonusVCapacity", 1) <= 0))][do fx removeStatusEffect("BonusVCapacity")][/if][/if][/if][if ((((((roll("black_cock.satyr_t_fs#7:7", 3) == 0) && (((((0 + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && !(hasCock())) && (player.femininity < 50)))]

Your vagina begins to feel hot. Removing your [armor], you look down and watch your vagina shrinks to nothing, **while your clitoris enlarges to form a human dick**.[do fx removeVagina()][/if][if (((((roll("black_cock.satyr_t_fs#8:8", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (balls() <= 0)))]Without warning your body begins to tremble as just below [eachCock] you feel a warm trickling sensation of fluid sliding down your body. Before you can check it, the sensation becomes ovewhelming as [eachCock] grows hard and ejaculates [$ todo("player.clothedOrNaked('into your (armor)', 'all over the gro")]. Once you've recovered from your intense orgasm you [$ todo("player.clothedOrNakedLower('remove your (armor) to ')")]clean yourself and find a **new pair of balls** hanging just below [eachCock].[do stat ballSize = 1][do fx orgasm()][/if][if (((((player.femininity > 50) && (vaginaCount() == 0)) && (roll("black_cock.satyr_t_fs#11:9", 3) == 0)) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg]An itching starts in your crotch and spreads vertically.  You reach down and discover an opening.  You have grown a **new [vagina]**![/if][if (((((roll("black_cock.satyr_t_fs#13:10", 3) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.lowerBody != todo("LowerBody.CLOVEN_HOOFED"))))]

[/if][if (((((player.lowerBody == todo("LowerBody.CLOVEN_HOOFED")) && (roll("black_cock.satyr_t_fs#17:11", 3) == 0)) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.SATYR"))))][pg][/if][if ((((roll("black_cock.satyr_t_fs#19:12", 3) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.tailType == todo("Tail.NONE"))))]

[/if][if ((((((roll("black_cock.satyr_t_fs#21:13", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.tailType !== todo("Tail.NONE"))) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tailType != todo("Tail.GOAT"))))]

[/if][if ((((roll("black_cock.satyr_t_fs#25:14", 3) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.horns.type != todo("Horns.ORCHID"))))][pg][/if][if (((((roll("black_cock.satyr_t_fs#29:15", 3) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && ((player.horns.type == todo("Horns.GOAT")) || (player.horns.type == todo("Horns.GOATQUAD")))) && (player.horns.count == 1)))]You feel heat blooming in your forehead. Confused you reach up to find your goat horns growing and thickening into a pair of horns with ridges and a slight curve. **You now have a pair of tall-standing goat horns.**[/if][if (((((roll("black_cock.satyr_t_fs#32:16", 3) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.horns.type == todo("Horns.GOAT"))) && (player.faceType != todo("Face.HUMAN"))))]

Your face grows warm as suddenly your vision is engulfed in smoke, coughing and beating the smoke back you noticed a marked change in your features. Touching yourself you confirm you have a **normal human shaped face once again**.[/if][if (((((roll("black_cock.satyr_t_fs#35:17", 3) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.HUMAN"))) && (player.ears.type != todo("Ears.ELFIN"))))]

[/if][if ((((roll("black_cock.satyr_t_fs#38:18", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.eyes.type != todo("Eyes.GOAT"))))][pg][/if][if ((((roll("black_cock.satyr_t_fs#40:19", 3) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("CoC.instance.transformations.EyesChangeColor((...)).isPossib")))]

[/if][if ((((roll("black_cock.satyr_t_fs#42:20", 4) == 0) && (((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")))]

[/if][if (((!(todo("InCollection(player.hairColor, SatyrRace.SatyrHairColors)")) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#46:21", 3) == 0)))][pg]Your hair tingles as the strands turns **[haircolor]!**[/if][if (((!(todo("InCollection(player.furColor, SatyrRace.SatyrFurColors)")) && (((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#49:22", 3) == 0)))][pg]Woa! Your fur suddenly changed color to **[fur color]**![/if][if (((((!(todo("player.hasPlainSkinOnly()")) && !(todo("player.isGargoyle()"))) && ((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#52:23", 3) == 0)) && (player.faceType == todo("Face.HUMAN"))))]

[/if][if (((((player.tongue.type == todo("Tongue.HUMAN")) && (player.tongue.type != todo("Tongue.ELF"))) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#56:24", 3) == 0)))][pg][/if][if (((((player.tongue.type != todo("Tongue.HUMAN")) && (player.tongue.type != todo("Tongue.ELF"))) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#59:25", 3) == 0)))][pg][/if][if ((((roll("black_cock.satyr_t_fs#60:26", 3) == 0) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.antennae.type != todo("Antennae.NONE"))))]You feel heat blooming in your head, centered at your [antennae]. It is a feeling similar to the burn of alcohol. When you reach up to inspect them your hands find nothing but quickly dispersing smoke. **You no longer have a pair of antennae.type.**[/if][if (((((roll("black_cock.satyr_t_fs#62:27", 3) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (cockTotal() == 1)) && (todo("player.countCocksOfType(CockTypesEnum.HUMAN)") == 0)))]You feel a stirring in your loins as your cock grows rock hard. You [$ todo("player.clothedOrNakedLower('pull it out from your (armor), t")]take a look. It seems you now **have a human dick again**.[/if][if (((((roll("black_cock.satyr_t_fs#65:28", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (cockTotal() > 1)) && ((cockTotal() - todo("player.countCocksOfType(CockTypesEnum.HUMAN)")) > 0)))]One of your penises begins to feel strange. You [$ todo("player.clothedOrNakedLower('pull it out from your (armor), r")] a plume of thick smoke. When you look down you see it has **become a human dick**.[/if][if (((((todo("player.racialScore(Races.SATYR)") >= 15) && !(perk.Aelfwine)) && ((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.satyr_t_fs#70:29", 3) == 0)))][pg]Damn you feel like the wine is getting to you you feel hornier… stronger… **It looks like you acquired Aelfwine ability.**[do fx createPerk("Aelfwine", 0, 0, 0, 0)][/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)]

<<<SCENE>>>
---
id: "black_cock.rhino_t_fs"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1550"
todo: 76
---
[if (((roll("black_cock.rhino_t_fs#0:0", 3) == 0) && (player.str < 100)))][if ((player.str < 50))]

Shivering, you feel a feverish sensation that reminds you of the last time you got sick. Thankfully, it passes swiftly, leaving slightly enhanced strength in its wake.[do stat str += 0.5][else]

Heat builds in your muscles, their already-potent mass shifting slightly as they gain even more strength.[/if][do stat str += 0.5][/if][if (((roll("black_cock.rhino_t_fs#0:1", 3) == 0) && (player.tou < 100)))]

You thump your chest and grin - your foes will have a harder time taking you down while you're fortified by liquid courage.[do stat tou += 1][/if][if ((((roll("black_cock.rhino_t_fs#0:2", 2) == 0) && (player.spe > 80)) && (player.str >= 50)))]

You begin to feel that the size of your muscles is starting to slow you down.[do fx addCurse("spe", 1, 1)][/if][if ((((roll("black_cock.rhino_t_fs#0:3", 3) == 0) && (player.tou < 50)) && ((0 + 1) < (3 + player.additionalTransformationChances))))]

Your skin feels clammy and a little rubbery. You touch yourself experimentally and notice that you can barely feel the pressure from your fingertips. Consumed with curiosity, you punch yourself lightly in the arm; the most you feel is a dull throb![do stat sens += -(1)][/if][if (((((roll("black_cock.rhino_t_fs#0:4", 3) == 0) && (player.inte > 15)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.count == 2)))]

You shake your head and struggle to gather your thoughts, feeling a bit slow.[do fx addCurse("int", 1, 1)][/if][if (((((roll("black_cock.rhino_t_fs#1:5", 3) == 0) && (todo("player.racialScore(Races.RHINO, false)") >= 2)) && ((roll("black_cock.rhino_t_fs#3:6", 2) == 0) || !(player.inRut))) && hasCock()))][do fx goIntoRut(true)][/if][if (((((((roll("black_cock.rhino_t_fs#4:7", 4) == 0) && ((0 + 1) < 0)) && (player.horns.type != todo("Horns.UNICORN"))) && (player.horns.type != todo("Horns.ORCHID"))) && (player.ears.type == todo("Ears.HORSE"))) && (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))) || (todo("player.racialScore(Races.HORSE, false)") >= 3))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the **sharp nub of a horns protruding from the center of your forehead** and growing. Once it's complete you estimate it to be about six inches long.[/if][if ((((((roll("black_cock.rhino_t_fs#13:8", 4) == 0) && (((0 + 1) + 1) < 0)) && (player.horns.type == todo("Horns.UNICORN"))) && (player.horns.count > 0)) && (player.horns.count < 12)))]

You begin to feel an intense pinching sensation in your central horns as it pushes out, growing longer and larger. You reach up and find **it has developed its own cute little spiral,** you estimate it to be about a foot long, two inches thick and very sturdy, a very useful natural weapon.[/if][if (((((roll("black_cock.rhino_t_fs#15:9", 4) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.wings.type > todo("Wings.NONE"))))]

A wave of tightness spreads through your back, and it feels as if someone is stabbing a dagger into each of your shoulder-blades. After a moment the pain passes, though your wings are gone![/if][if (((((roll("black_cock.rhino_t_fs#18:10", 4) == 0) && (((((0 + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && ((todo("player.hasCoat()") || (player.skinColor != "gray")) || (player.skinAdj != "tough"))))]

[if (todo("player.hasCoat()"))][if ((todo("player.coatType()") == todo("Skin.FUR")))]You feel an itching sensation as your fur beings to fall off in clumps, **revealing tough gray skin** beneath it.[else][if ((todo("player.coatType()") == todo("Skin.SCALES")))]You feel an odd rolling sensation as your scales begin to shift, spreading and reforming as they grow and disappear, **becoming tough gray skin**.[/if][/if][else][if ((todo("player.skin.base.type") == todo("Skin.GOO")))]You feel an itchy sensation as your gooey skin solidifies and thickens, **becoming tough gray skin**.[else][if ((todo("player.skin.base.type") == todo("Skin.PLAIN")))][else]You feel an itchy sensation as your [skin base] thickens, **becoming tough gray skin**.[/if][/if][/if][/if][if (((((roll("black_cock.rhino_t_fs#30:11", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.arms.type != todo("Arms.HUMAN"))))][if ((player.arms.type == todo("Arms.HARPY")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your feathery arms are shedding their feathery coating. The wing-like shape your arms once had is gone in a matter of moments, leaving [skin.type] behind.[else][if ((player.arms.type == todo("Arms.SPIDER")))]

You scratch at your biceps absentmindedly, but no matter how much you scratch, it isn't getting rid of the itch. Glancing down in irritation, you discover that your arms' chitinous covering is flaking away. The glossy black coating is soon gone, leaving [skin.type] behind.[/if][/if][/if][if (((((roll("black_cock.rhino_t_fs#35:12", 4) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.lowerBody != todo("LowerBody.HUMAN"))))][if (isBiped())]You feel an odd sensation in your [feet]. Your [feet] shift and you hear bones cracking as they reform into normal human feet.[/if][/if][if ((((roll("black_cock.rhino_t_fs#39:13", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.antennae.type > todo("Antennae.NONE"))))]

Your [hair] itches so you give it a scratch, only to have your [antennae] fall to the ground. What a relief. **You've lost your [antennae]!**[/if][if ((((roll("black_cock.rhino_t_fs#41:14", 4) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")))]

[/if][if ((((roll("black_cock.rhino_t_fs#43:15", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD > 0)))]

You feel an itching sensation in your scalp as you realize the change. **Your hair is growing normally again!**[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD = 0][/if][if ((((roll("black_cock.rhino_t_fs#43:16", 4) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if (((((roll("black_cock.rhino_t_fs#46:17", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.countCocksOfType(CockTypesEnum.RHINO)") < cockTotal())))][do stat lust += 20][/if][if (((((roll("black_cock.rhino_t_fs#48:18", 3) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.RHINO"))))]

You feel an odd uncomfortable sensation in your ears. Reaching up you find your ears shifting into an open tube shape, once they’re done you flick them around, enjoying the sensation of your new ears swishing through the air. **You now have rhino ears.**[/if][if ((((((roll("black_cock.rhino_t_fs#51:19", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.RHINO"))) && (player.skinColor == "gray")) && (player.faceType != todo("Face.RHINO"))))]

[/if][if ((((((roll("black_cock.rhino_t_fs#54:20", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && isBiped()) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tailType != todo("Tail.RHINO"))))][if ((player.tailType > 0))]

You [tail] suddenly goes numb. Looking back you see it changing, twisting and reforming into a long ropy tail with a little [fur color] tuft at the end. **You now have a rhino tail.**[else]

You feel an odd itchy sensation just above your [ass]. Twisting around to inspect it you find a long ropy tail with a little [fur color] tuft on the end. **You now have a rhino tail.**[/if][/if][if ((((((roll("black_cock.rhino_t_fs#57:21", 4) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type != todo("Horns.RHINO"))) && (player.horns.type != todo("Horns.ORCHID"))))]

You begin to feel an annoying tingling sensation at the top of your head. Reaching up to inspect it you find the sharp nub of a horns protruding from the center of your forehead and growing. Once it'sits complete you estimate it to be about six inches long. If it were sharper and a little longer it would make a useful natural weapon.[/if][if ((((((roll("black_cock.rhino_t_fs#62:22", 4) == 0) && (((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType == todo("Face.RHINO"))) && (player.horns.type == todo("Horns.RHINO"))) && (player.horns.count == 1)))]

You begin to feel an annoying tingling sensation at the edge of your nose, above your field of vision. Reaching up you feel the sharp edge of a curved horns growing out the edge of your face. The itchy tingle continues as you feel both of your horns become sharp and tall. You estimate your older horns to be a mere seven inches and your new horns to be around a foot long. They’ll be useful natural weapons.
**(Gained physical special: Upheaval! Any time you lose your rhino face or horns, you will lose this ability.)**[/if][if ((((((roll("black_cock.rhino_t_fs#66:23", 3) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (todo("player.smallestCockLength()") < 10)) && ((cockTotal() - todo("player.countCocksOfType(CockTypesEnum.RHINO)")) > 0)))]

[do fx lengthChange(todo("i2"), 0)][/if][if (((((roll("black_cock.rhino_t_fs#74:26", 3) == 0) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasBalls()) && (player.ballSize < 4)))][if ((player.ballSize <= 2))]

A flash of warmth passes through you and a sudden weight develops in your groin. You pause to examine the changes and your roving fingers discover your [$ todo("simpleBallsDescript()")] have grown larger than a human's.[/if][if ((player.ballSize > 2))]

A sudden onset of heat envelops your groin, focusing on your [sack]. Walking becomes difficult as you discover your [$ todo("simpleBallsDescript()")] have enlarged again.[/if][do stat lib += 1][do stat lust += 3][do stat ballSize += 1][/if][if (((((roll("black_cock.rhino_t_fs#76:27", 3) == 0) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 40)))][if (!(status.BonusVCapacity))][do fx createStatusEffect("BonusVCapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusVCapacity", 1, 5)]

There is a sudden... emptiness within your [vag]. Somehow you know you could accommodate even larger... insertions.[/if][if (((((roll("black_cock.rhino_t_fs#76:28", 3) == 0) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && (statusv("BonusVCapacity", 1) < 60)))][if ((statusv("BonusACapacity", 1) < 60))][if (!(status.BonusACapacity))][do fx createStatusEffect("BonusACapacity", 0, 0, 0, 0)][/if][do fx addStatusValue("BonusACapacity", 1, 5)]

You feel... more accommodating somehow. Your [asshole] is tingling a bit, and though it doesn't seem to have loosened, it has grown more elastic.[/if][/if][if ((((roll("black_cock.rhino_t_fs#76:29", 2) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.tallness < 102)))][if ((6 < 3))]

You shift uncomfortably as you realize you feel off balance. Gazing down, you realize you have grown SLIGHTLY taller.[/if][if (((6 >= 3) && (6 < 6)))]

You feel dizzy and slightly off, but quickly realize it's due to a sudden increase in height.[/if][if ((6 == 6))]

Staggering forwards, you clutch at your head dizzily. You spend a moment getting your balance, and stand up, feeling noticeably taller.[/if][do stat tallness += 6][/if][if (((roll("black_cock.rhino_t_fs#76:31", 2) == 0) && (player.tone < 80)))][if ((player.tone < 50))][do fx modTone(80, (2 + roll("black_cock.rhino_t_fs#76:32", 2)))][else][do fx modTone(80, (1 + roll("black_cock.rhino_t_fs#76:33", 2)))][/if][/if][if (((roll("black_cock.rhino_t_fs#76:34", 2) == 0) && (player.thickness < 80)))][if ((player.thickness < 50))][do fx modThickness(80, (2 + roll("black_cock.rhino_t_fs#76:35", 2)))][else][do fx modThickness(80, (1 + roll("black_cock.rhino_t_fs#76:36", 2)))][/if][/if][if ((((roll("black_cock.rhino_t_fs#76:37", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED > 0)))]

You feel a tingling sensation in your scalp. After a few seconds it stops… that was odd.[do flag INCREASED_HAIR_GROWTH_SERUM_TIMES_APPLIED = 0][/if][do flag TIMES_TRANSFORMED += (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)]

<<<SCENE>>>
---
id: "black_cock.echidna_t_fs"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:1826"
todo: 87
---
[if (((((roll("black_cock.echidna_t_fs#1:0", 4) == 0) && (0 < 0)) && todo("CoC.instance.transformations.HairHuman.isPossible()")) && todo("CoC.instance.transformations.HairQuill.isPossible()")))]

[/if][if ((((roll("black_cock.echidna_t_fs#4:1", 4) == 0) && ((0 + 1) < 0)) && (player.arms.type == todo("Arms.HARPY"))))]

Your arm feathers fall out completely, **leaving only the [$ todo("player.skinFurScales()")] underneath.**[/if][if ((((roll("black_cock.echidna_t_fs#7:2", 3) == 0) && (((0 + 1) + 1) < 0)) && todo("player.hasGills()")))][if ((player.gills.type == todo("Gills.ANEMONE")))]

Your chest itches, and as you reach up to scratch it, you realize your gills have withdrawn into your skin.[else]

You feel your gills tighten, the slits seeming to close all at once. As you let out a choked gasp your gills shrink into nothingness, leaving only smooth skin behind. Seems you won't be able to stay in the water quite so long anymore.[/if]  **You no longer have gills!**[/if][if ((((roll("black_cock.echidna_t_fs#10:3", 3) == 0) && ((((0 + 1) + 1) + 1) < 0)) && (player.eyes.type == todo("Eyes.SPIDER"))))]

Your two forehead eyes start throbbing painfully, your sight in them eventually going dark. You touch your forehead to inspect your eyes, only to find out that they have disappeared. **You only have two eyes now!**[/if][if (((((roll("black_cock.echidna_t_fs#13:5", 3) == 0) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && !(todo("player.isFurCovered()"))))]

You shiver, feeling a bit cold. Just as you begin to wish for something to cover up with, it seems your request is granted; **fur begins to grow all over your body!** You tug at the tufts in alarm, but they're firmly rooted and... actually pretty soft. Huh. [/if][if (((((roll("black_cock.echidna_t_fs#16:6", 3) == 0) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.ears.type != todo("Ears.ECHIDNA"))))]

[if ((player.ears.type == todo("Ears.LIZARD")))]You feel a strange itching in your reptilian ears. As you scratch them, you can feel their scales flaking away, leaving you with smooth, rounded holes for ears.[else]Tightness centers on your scalp, pulling your ears down from their normal shape into small bumps with holes in their centers.[/if] **You now have echidna ears!**[/if][if (((((roll("black_cock.echidna_t_fs#20:7", 3) == 0) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType != todo("Tail.ECHIDNA"))))]

[if ((player.tailType == todo("Tail.NONE")))]You feel a brief pinch at the base of your spine. Reaching behind yourself, you find that a small stump has formed above your [ass], just barely enough to qualify as a tail.[else][if ((player.tailType == todo("Tail.HARPY")))]You feel a soft tingle as your tail feathers fall out one by one, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RABBIT")))]Your tiny, poofy bunny tail begins to feel chilly as its fur falls out in clumps, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.COW")))]Your ropey cow tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.CAT")))]Your long cat tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.DOG")))]Your wagging dog tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.WOLF")))]Your wagging wolf tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.KANGAROO")))]Your tapered kangaroo tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if (((player.tailType == todo("Tail.LIZARD")) || (player.tailType == todo("Tail.DRACONIC"))))]Your long, tapered tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. You now have an echidna tail![else][if ((player.tailType == todo("Tail.FOX")))]Your swishing fox tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RACCOON")))]Your ringed raccoon tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.HORSE")))][if (isTaur())]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail. This new, mismatched tail looks a bit odd on your horse lower body.[else]Your shiny horse tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[/if][else][if ((player.tailType == todo("Tail.MOUSE")))]Your bald mouse tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.FERRET")))]Your tapered ferret tail begins to feel chilly as all of its fur falls out. It becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else][if ((player.tailType == todo("Tail.RHINO")))]The tip of your long rino tail begins to itch as the fur begins to fall out. The entire length of your tail becomes tight as the majority of the tail’s length recedes into your body, leaving you with just a little stump for a tail.[else]You groan as you feel your tail shifting and reforming. By the time the sensation is over, you find that you have a little stump for a tail.[/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if][/if] **You now have an echidna tail!**[/if][if (((((((roll("black_cock.echidna_t_fs#39:8", 3) == 0) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type == todo("Ears.ECHIDNA"))) && player.tailType) && todo("Tail.ECHIDNA")) && (player.lowerBody != todo("LowerBody.ECHIDNA"))))]

[if ((player.lowerBody == todo("LowerBody.CENTAUR")))]You collapse to the ground, a sharp pain encompassing your equine lower body. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a horse. You have just two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.NAGA")))]You collapse to the ground, a sharp pain encompassing your serpentine tail. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have the lower body of a snake. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.GOO")))]You collapse to the ground, a sharp pain encompassing your amorphous lower half. The pain quickly becomes so severe that you black out on the spot. Eventually you awake to find that you no longer have a gooey lower body. You have two legs again, and your feet look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((player.lowerBody == todo("LowerBody.HUMAN")))]You feel a sharp stinging at your toenails that only grows worse by the second. As you inspect your aching toes, you’re shocked to see that your toenails are lengthening, eventually becoming fierce claws. It would seem that the bottoms of your feet have changed as well. They’ve become padded![else][if (((player.lowerBody == todo("LowerBody.HOOFED")) || (player.lowerBody == todo("LowerBody.CLOVEN_HOOFED"))))]You nearly drop to the ground as a fuzzy sensation erupts at your hooves. Have they gone to sleep? As you inspect your feet, you find that they are no longer hooved! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if ((((((player.lowerBody == todo("LowerBody.HARPY")) || (player.lowerBody == todo("LowerBody.DEMONIC_CLAWS"))) || (player.lowerBody == todo("LowerBody.DEMONIC_HIGH_HEELS"))) || (player.lowerBody == todo("LowerBody.LIZARD"))) || (player.lowerBody == todo("LowerBody.DRAGON"))))]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else][if (((((((((player.lowerBody == todo("LowerBody.CAT")) || (player.lowerBody == todo("LowerBody.DOG"))) || (player.lowerBody == todo("LowerBody.FOX"))) || (player.lowerBody == todo("LowerBody.WOLF"))) || (player.lowerBody == todo("LowerBody.KANGAROO"))) || (player.lowerBody == todo("LowerBody.BUNNY"))) || (player.lowerBody == todo("LowerBody.RACCOON"))) || (player.lowerBody == todo("LowerBody.FERRET"))))]Ow! What’s wrong with your paws? They hurt! You sit down, taking a moment to inspect your aching paws. What’s this? It would appear that they’ve changed! In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[else]Your feet feel strange, almost as if they’ve fallen asleep. What’s wrong with them? You take a look, and you’re shocked to see that your feet have changed. In fact, they look a lot like your old human feet. The only difference is that your toes are clawed, and the bottoms of your feet padded.[/if][/if][/if][/if][/if][/if][/if] **They actually look like the feet of an echidna!**[/if][if ((((((roll("black_cock.echidna_t_fs#65:10", 3) == 0) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.tongue.type != todo("Tongue.ECHIDNA"))))]

You feel an uncomfortable pressure in your tongue as it begins to shift and change. Within moments, you are able to behold your long, thin tongue. It has to be at least a foot long. **You now have an echidna tongue!**[/if][if ((((((roll("black_cock.echidna_t_fs#70:11", 4) == 0) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 1)) && (player.lowerBody != todo("LowerBody.GARGOYLE"))) && (player.hairType == todo("Hair.NORMAL"))))]

[/if][if (((((((roll("black_cock.echidna_t_fs#73:12", 4) == 0) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && todo("player.isFurCovered()")) && (player.ears.type == todo("Ears.ECHIDNA"))) && (player.tailType == todo("Tail.ECHIDNA"))) && (player.tongue.type == todo("Tongue.ECHIDNA"))))]

[/if][if (((((roll("black_cock.echidna_t_fs#78:13", 4) == 0) && ((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (todo("player.racialScore(Races.ECHIDNA, false)") >= 2)) && (flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 0)))]

Your scalp tingles oddly. In a panic, you reach up to your [hair], but thankfully it appears unchanged.
(**Your hair has stopped growing.**)[do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD += 1][/if][if (((((roll("black_cock.echidna_t_fs#80:14", 3) == 0) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasCock()) && (player.cumMultiplier < 25)))][if ((balls() == 0))]

You feel a churning inside your gut as something inside you changes.[/if][if (hasBalls())]

You feel a churning in your [balls]. It quickly settles, leaving them feeling somewhat more dense.[/if] A bit of milky pre dribbles from your [cocks], pushed out by the change.[/if][if ((((((roll("black_cock.echidna_t_fs#81:17", 3) == 0) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (gender() == todo("Gender.GENDER_MALE"))) && (todo("player.averageBreastSize()") > 2)) && (flag.HYPER_HAPPY == 0)))]

You cup your tits as they begin to tingle strangely. You can actually feel them getting smaller in your hands![do fx shrinkTits()][/if][if (((((roll("black_cock.echidna_t_fs#86:19", 3) == 0) && ((roll("black_cock.echidna_t_fs#86:20", 2) == 0) || !(player.inHeat))) && hasVagina()) && (statusv("Heat", 2) < 30)))][do fx goIntoHeat(true)][/if][if (((roll("black_cock.echidna_t_fs#86:21", 2) == 0) && (player.thickness < 90)))][do fx modThickness(90, 2)][/if][if ((((((roll("black_cock.echidna_t_fs#86:22", 2.4) == 0) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && hasVagina()) && ((isMale() ? "m" : "f") == "f")) && (player.hips.type < 14)))]

After finishing, you find that your gait has changed. Did your [hips] widen?[/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)]

<<<SCENE>>>
---
id: "black_cock.mystery_meat_t_fs"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:2068"
todo: 102
---
[if ((((0 < 0) && (roll("black_cock.mystery_meat_t_fs#1:0", 3) == 0)) && (player.ears.type != todo("Ears.DRAGON"))))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.ears.type != todo("Ears.ELFIN"))) && ((0 + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#5:1", 3) == 0)))][pg][/if][if (((((player.faceType == todo("Face.HUMAN")) && (player.faceType != todo("Face.SALAMANDER_FANGS"))) && (((0 + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#8:2", 3) == 0)))][pg][/if][if (((player.wings.type == todo("Wings.NONE")) && (roll("black_cock.mystery_meat_t_fs#10:3", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.DISPLACER_TENTACLES")) && (roll("black_cock.mystery_meat_t_fs#12:4", 3) == 0)) && (((((0 + 1) + 1) + 1) + 1) < 0)))][pg][/if][if (((((player.tailType != todo("Tail.DEMONIC")) && (player.horns.count > 0)) && (roll("black_cock.mystery_meat_t_fs#14:5", 4) == 0)) && ((((((0 + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.AVIAN")) && (((((((0 + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#16:6", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.WOLF_COLLAR")) && ((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#18:7", 3) == 0)))][pg][/if][if (((!(status.BlackNipples) && (roll("black_cock.mystery_meat_t_fs#19:8", 3) == 0)) && (((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#20:9", 3) == 0) && ((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.ears.type != todo("Ears.PIG"))))][pg][/if][if ((((player.arms.type != todo("Arms.KRAKEN")) && (((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#23:10", 3) == 0)))][pg][/if][if ((((player.arms.type != todo("Arms.PHOENIX")) && ((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#25:11", 3) == 0)))][pg][/if][if ((((player.lowerBody != todo("LowerBody.GRYPHON")) && (((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#27:12", 3) == 0)))][pg][/if][if (((player.tongue.type != todo("Tongue.DEMONIC")) && (roll("black_cock.mystery_meat_t_fs#29:13", 3) == 0)))][pg][/if][if (((((player.tailType != todo("Tail.BEAR")) && (player.lowerBody == todo("LowerBody.BEAR"))) && (((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#32:14", 3) == 0)))][pg][/if][if ((((player.rearBody.type != todo("RearBody.SNAIL_SHELL")) && ((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#34:15", 3) == 0)))][pg][/if][if (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.faceType == todo("Face.FIRE_SNAIL"))) && (player.antennae.type != todo("Antennae.FIRE_SNAIL"))) && (roll("black_cock.mystery_meat_t_fs#37:16", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.KIRIN")) && ((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#39:17", 3) == 0)))][pg][/if][if ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#40:18", 3) == 0)) && (player.tongue.type != todo("Tongue.DRACONIC"))))][pg][/if][if (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.antennae.type != todo("Antennae.BEE"))) && (roll("black_cock.mystery_meat_t_fs#43:19", 3) == 0)))][pg][/if][if ((((player.eyes.type != todo("Eyes.BLACK_EYES_SAND_TRAP")) && (roll("black_cock.mystery_meat_t_fs#45:20", 3) == 0)) && (((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((player.faceType != todo("Face.ANIMAL_TOOTHS")) && ((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#47:21", 3) == 0)))][pg][/if][if ((((player.wings.type == todo("Wings.NONE")) && (((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#49:22", 3) == 0)))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#50:23", 3) == 0) && ((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.horns.type == todo("Horns.NONE"))))]

You feel an immense pressure from your forehead, and you reach up, feeling the nubs of two new horns.[/if][if ((((roll("black_cock.mystery_meat_t_fs#53:24", 3) == 0) && (((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.DEER"))))][pg][/if][if ((((player.arms.type != todo("Arms.ANT")) && ((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#56:25", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.tailType != todo("Tail.SCORPION"))) && (roll("black_cock.mystery_meat_t_fs#58:26", 3) == 0)))][pg][/if][if ((((player.ears.type != todo("Ears.LION")) && ((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#60:27", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#61:28", 3) == 0)) && (player.tailType != todo("Tail.COW"))))][pg][/if][if (((todo("transformations.HairCrazy.isPossible()") && ((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#64:29", 3) == 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#65:30", 3) == 0)) && (player.ears.type != todo("Ears.INSECT"))))][pg][/if][if (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#67:31", 3) == 0)) && (player.eyes.type != todo("Eyes.MOTH"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasBattleTattoo()"))) && (roll("black_cock.mystery_meat_t_fs#72:32", 3) == 0)) && (((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#73:33", 3) == 0) && ((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type == todo("Arms.ONI"))))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#77:35", 3) == 0) && (((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.wings.type !== todo("Wings.VAMPIRE"))))][pg][if (todo("player.isGooSkin()"))][pg][/if][/if][if ((((roll("black_cock.mystery_meat_t_fs#81:36", 3) == 0) && ((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.faceType != todo("Face.RED_PANDA"))))][pg][/if][if (((!(todo("InCollection(Arms.SPIDER)")) && (((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (roll("black_cock.mystery_meat_t_fs#85:37", 3) == 0)))][pg][/if][if (((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#86:38", 3) == 0)) && (player.lowerBody == todo("LowerBody.HUMAN"))))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (player.hairType != todo("Hair.NORMAL"))) && (roll("black_cock.mystery_meat_t_fs#89:39", 3) == 0)))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#90:40", 3) == 0) && todo("transformations.LowerBodyDog(2).isPossible()")) && ((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0) && (roll("black_cock.mystery_meat_t_fs#92:41", 3) == 0)) && (player.eyes.type == todo("Eyes.HUMAN"))))]Aw gosh, you feel tired as hell, it’s like you spent the better part of yesterday night working on some stupid project. Truth is with those darkened eyelids of yours you might just have. That said, perhaps you should think of it less like a sign of fatigue and more like a sign of demonic nature because you easily imagine these on the faces of small fiends or possessed people too. **Seems like you have darkened eyelids now.**[/if][if ((((roll("black_cock.mystery_meat_t_fs#94:42", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.lowerBody != todo("LowerBody.CLOVEN_HOOFED"))))][pg][/if][if (((((todo("player.skin.base.type") == todo("Skin.PLAIN")) && !(todo("player.skin.hasGlyphTattoo()"))) && (roll("black_cock.mystery_meat_t_fs#99:43", 3) == 0)) && (((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)))][pg][/if][if ((((roll("black_cock.mystery_meat_t_fs#100:44", 3) == 0) && ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) < 0)) && (player.arms.type != todo("Arms.BAT"))))][pg][/if][do flag TIMES_TRANSFORMED += ((((((((((((((((((((((((((((((((((((((((((((0 + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1) + 1)]

<<<SCENE>>>
---
id: "black_cock.fuck_andy_the_satyr_selector"
npc: "black_cock"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/BlackCock.as:893"
todo: 2
---


<<<SCENE>>>
---
id: "cinnabar.cinnabar_appearance"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:22"
todo: 0
---
[if (((time.hours < 15) || (time.hours > 20)))][else][if ((flag.CINNABAR_NUMBER_ENCOUNTERS == 0))]

There's a generously proportioned woman lurking near a tavern.  Looking closer, you can see she has a ruby-red dress over her ruddy fur, and as she turns you make out an unmistakable, rat-like muzzle.[else]

Cinnabar is on the prowl, looking for well-endowed johns to lie with.[/if][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_greeting"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: [{"label": "Buy1Hour", "goto": "cinnabar.cinnabar_non_huge_dickings", "if": "(((todo(\"sceneHunter.dickSelect\") && (todo(\"player.findCock(1, -1, 100)\") >= 0)) || !((hasCock() && (biggestCockArea() >= 100)))))"}, {"label": "Fuck Her", "goto": "cinnabar.cinnabar_big_router", "if": "((hasCock() && (biggestCockArea() >= 100)))"}, {"label": "Multi-Fuck", "goto": "cinnabar.cinnabar_multi_cock_portal_fuck_fest", "if": "((((hasCock() && (biggestCockArea() >= 100)) && (cockTotal() >= 3)) && (todo(\"player.biggestCockArea2()\") >= 75)))"}, {"label": "Leave", "goto": "bazaar.enter_the_bazaar_and_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:34"
todo: 3
---
[if ((flag.CINNABAR_NUMBER_ENCOUNTERS == 0))][do flag CINNABAR_NUMBER_ENCOUNTERS += 1][if (!(hasCock()))]You walk over towards the rat-morph, and as you near, she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She licks her lips and sidles alongside you, caressing your body as she offers, "*50 gems for an hour.  That's all it takes to have Cinnabar be your companion...*"  Her voice trails off into a husky vibration as she awaits your response.

[else][if (!((hasCock() && (biggestCockArea() >= 100))))]You walk over towards the rat-morph, and as you near she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She sidles up alongside you, caressing your body until she feels your bulge.  Her hand stops in place and licks her black, glossy lips,  giggling, "*I see you've still got a little boy-cock, huh? Well, 50 gems will get you an hour of my time.  That's all it takes to have Cinnabar be your companion...*"  The slutty rat-girl's voice trails off into a husky vibration while she awaits your response.[else]You walk over towards the rat-morph, and as you near she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She sidles up alongside you, caressing your body and giving a happy hum as her fingers trace the huge, rounded bulk of your bulge. The slutty rat coos, "*Such a big... hot fuck-stick you've got there.  You make me drip, [if (gender() != 2)]stud[else]baby[/if].  Normally I'd charge some gems, but fuck it – I want [if ((((hasCock() && (biggestCockArea() >= 100)) && (cockTotal() >= 3)) && (todo("player.biggestCockArea2()") >= 75)))]those things[else]that thing[/if] inside me... the name's Cinnabar, but I'd rather you plug me and call me whatever you want.*"  Her voice trails off into a husky, barely heard vibration as she awaits your response.[/if][/if][else][if (!(hasCock()))]You walk over towards Cinnabar, and as you near, she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She licks her lips and sidles alongside you, caressing your body as she offers, "*50 gems for an hour.  That's all it takes to have a companion...*"  Her voice trails off into a husky vibration as she awaits your response.

[else][if (!((hasCock() && (biggestCockArea() >= 100))))]You walk over towards Cinnabar, and as you near, she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She sidles up alongside you, caressing your body until she feels your bulge.  Her hand stops in place and licks her black, glossy lips,  giggling, "*I see you've still got a little boy, huh? Well, 50 gems will get you an hour of my time.  That's all it takes to have a VERY skilled companion...*"  The slutty rat-girl's voice trails off into a husky vibration while she awaits your response.[else]You walk over towards the rat-morph, and as you near she places her hands on her hips, sizing you up with her intense, blood-red eyes.  She sidles up alongside you, caressing your body and giving a happy hum as her fingers trace the huge, rounded bulk of your bulge. The slutty rat coos, "*Such a big... hot fuck-stick you've got there.  You make me drip, [if (gender() != 2)]stud[else]baby[/if].  Normally I'd charge some gems, but fuck it – I want [if ((((hasCock() && (biggestCockArea() >= 100)) && (cockTotal() >= 3)) && (todo("player.biggestCockArea2()") >= 75)))]those things[else]that thing[/if] inside me... We could sit here and talk, but I'd rather you plug me and call me your slut.*"  Her voice trails off into a husky, barely heard vibration as she awaits your response.[/if][/if][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_non_huge_dickings"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:70"
todo: 1
---
[do flag CINNABAR_HOUSE_VISITED += 1][do flag CINNABAR_NUMBER_TIMES_FUCKED += 1][do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 0][if ((player.gems < 50))]"*Ooooh... I'm sorry, but you don't have the gems to hire a companion, babe.   You should get some practice spreading your thighs and earn a REAL living,*" Cinnabar teases.[do goto bazaar.enter_the_bazaar][else][do stat gems -= 50]Once you give your assent, Cinnabar's paws dive into your [armor], gliding over your [skin.type] before re-emerging above your gem-pouch.  She deftly grabs her payment and snakes back through, tickling your belly with her soft, well-groomed fur.  You look at her, then yourself, then her again.  How the hell was she flexible enough to do that?  Cinnabar giggles and curls her tail around your [legs], looping it like a long, flexible rope.  She hugs you and murmurs, "*Where will my [master] take [if (gender() != 2)]his[else]her[/if] slutty, fuck-hungry companion?*"  Her tongue flicks your ear like a snake tasting its prey, and though her attitude sounds submissive and weak, your horny 'companion' is clearly hiding a fiery, aggressive streak.

Before you can make an answer, Cinnabar's hands are back inside your [armor], tugging your [nipple] towards an unmarked wagon that's clearly her home.  You smirk and rub her between her legs, feeling the moistness of her sloppy cunt through her now-dampened dress.  Before she can tease you anymore, you hook a finger up, pushing her dress into her hungry snatch.  It's easy to lead the giggling rat-whore like this, and when you reach the door she slides her tail into the lock, clicking it open with ease.

With surprising strength, she drags you inside, kicking the door shut.   She hurredly strips, struggling a little with the tight dress, and you take the cue to disrobe as well.  You get done first, just in time to notice she's stopped with the wet patch on her nose.  She's sniffing and tweaking a nipple, masturbating herself as if she's completely forgotten about you.  A crimson eye peeks through the upraised dress-slit, and you realize she's imploring you to take advantage.

You give the whore what she wants and pull the sodden dress from her, tweaking her nipple hard.  She moans and pulls you into her bed, which groans from the sudden onslaught of added weight.  As you lie atop her prone, exposed body, you realize the walls around her bed are plastered with dozens of spherical mirrors, all reflecting the nude flesh of your entwined bodies.  Your slut-for-an-hour grabs you by the hair and kisses you hard, her velvety-soft lips raping your mouth and burning with the heat of her lust.  She pulls you back and moans, "*[Master] has chosen well.  Now please, pinch this slut's nipples while she puts on a show for you.*"

Obligingly, you grab both her black, puffy nipples and twist them.  Her heart hammers in her chest, pumping hard enough for you to feel it beat through her abused, puffed-up teats.  She twists her body, writhing out from under you while somehow keeping her nipples in your fingers the entire time.  With an annoyed squeeze, you turn the tender nubs harder, smiling when they yield under the pressure and begin to corkscrew.  Cinnabar groans lustily, now on all fours, and smears her dripping gash against the wall behind her, her tits swaying lewdly in your grasp.

Cinnabar coos happily, in spite of the pain, and she begs, "*Please [master], look at the mirrors.  Your slut is trying to be good, but she needs to be filled so badly.*"  You turn to look, but hold on to her tortured tits, just in case.  Amazingly, a pair of the mirrors have changed.  They no longer reflect your own image back – they show her gaping, girlcum-dripping gash and twitching, black-skinned anus.  You can even smell her feral musk and feel the heat pouring from her horny genitalia hitting you in a wave.

Too shocked to keep your grip, you listen dumbly as Cinnabar groans, "*[Master] is pleased?  This one knows how to use portals for their intended purpose.  Watch slut make more sexy portals.*"  True to her words, many of the other mirrors change, showing both sets of nipples[if (!(hasVagina()))] and your [asshole][else], your [vag], and your [asshole][/if] just inches away.  Without any prompting, you reach through to touch her arousal engorged lips, slipping fingertips through the needy gash and marveling at how large it feels.  You push forward, burying one, two, three, and finally four fingers inside her hungry nethers.

Cinnabar pants, "*Ungh... more.  Stuff this whore's cunt,*" all while she wiggles her backside against the mirror, clearly enjoying the attention.  You pull back to tease her, but the horny whore groans and reaches through another portal to [if (hasVagina())]grab your [clit], rolling it between her thumb-pads with a hair too much pressure[else]slip two digits into your [asshole], pulling it apart far enough to cause you discomfort[/if].  She wants to be penetrated?  Fine.  You ball your fingers and push forward.  Amazingly, you push through a gossamer curtain of femcum and bury your whole hand inside her cunt with ease.  Her silky-smooth walls tremble and squeeze, caressing your hand like a long-lost lover.

Satisfied with your display of power, her fingers [if (hasVagina())]release their squeeze[else]release the butt-stretching pressure[/if] and settle to the business of sliding back and forth, caressing you from the inside out.[if (hasVagina())][do fx cuntChange(8, true, true, false)][else][do fx buttChange(8, true, true, false)][/if][if ((hasCock() && !(hasVagina())))]  Unbidden, [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] begins to harden, stiffening with every brush against your prostate.[else][if (hasVagina())]  Femcum begins to soak the rat's practiced fingers, drenching her finger-pads with liquid lust.[/if][/if]  You rock back, slamming your [butt] against the wall and moaning with need.  She's quite skilled, and [if (hasVagina())]caresses your passage in ways that [else]works your body in ways that [/if]leave you panting like a bitch in heat.  She urges you on, practically begging, "*Yes!  Stuff my hole!  Fist me, [master]; stretch me with your hand until I'm too loose for a minotaur!  Please... please... fist my ass too.  Ruin my holes, [master]!  Break fuck-toy's body!*"

You shrug and pull yourself up by the fist in her cunt, eliciting an agonized moan from your whore while you plunge your other hand into her clenching, squeezing asshole.  Her knees dig deep into the cushions, now supporting her own weight as well as yours, but the quickening pace of Cinnabar's [if ((vaginalCapacity() < 30))]fingers[else]fingers - no, fist[/if] tells you just how much she likes it.  [if (hasVagina())]She even works [if ((analCapacity() < 30))]her fingers[else]her fist[/if] into your asshole, leaning on you in the same way and locking your bodies together through the portals.  [/if][if ((hasCock() && !(hasVagina())))]You gasp and moan when you feel her other hand wrap around your [cock [$ (todo("player.findCock(1, -1, 100)") + 1)]], pulling and tugging on it until it starts to leak a trail of squeezed-out man-slime on the mattress.  [/if]Growing more and more aroused, hotter and hotter, you pick up the pace, pistoning your forearms in and out of Cinnabar's lewdly squelching holes.

She squeaks, the first rodent-like sound she's made all evening, and you take that as your cue to work her even more brutally, pounding her now-gaped holes with hard, fast strokes.  Each time it seems like she swallows more of your arm, and after a few particularly violent poundings, you've sunk inside the rat up to the elbow.  From where you're kneeling, you can see her belly, and it isn't distended in the slightest.  Just how much can she handle?

You press on, brutalizing her pussy and asshole simultaneously.  Each time you pull your fist back, the flesh is hanging limply around it, stretched so wide she barely notices it, but then you're back inside her, stuffing her with your bicep and rubbing her cervix.  Nearby, you spot a mirror that gives you the perfect view of her clit, and with one inspired movement, you lean low enough to give it a lick.  The smooth, hard flesh of her nub slides into your lips as you tongue at it, growing with Cinnabar's rapidly spiking passion.  She squeaks long and loud, dragging it into a moan while her violated pussy and gaped asshole pull tight around your arms, squeezing and milking them as if they were giant-sized cocks.

The rat's [if (hasVagina())][if (((vaginalCapacity() < 30) && (analCapacity() < 30)))]fingers[else][if (((vaginalCapacity() >= 30) && (analCapacity() >= 30)))]fists[else]fingers and fist[/if][/if][else][if ((analCapacity() < 30))]fingers[else]tightly-clenched fingers[/if][/if] plunge further inside you, violating you far more gently, but still hard enough to get you off.[if ((hasCock() && !(hasVagina())))]  Her soft pads grip your [cock [$ (todo("player.findCock(1, -1, 100)") + 1)]] tightly while she  presses on your prostate, milking your cum from you with professional skill.  Rather than coming in its usual spurts, it drips in a long, liquid chain of white-goo that drops into a submissive puddle on the bed.[if ((cumQ() >= 250))]  Not content with that, your body keeps going, thickening the stream into a torrent that soaks the sheets[if ((cumQ() >= 1000))] and puddles on the floor[/if].[/if][/if][if (hasVagina())]  She licks your [clit], and your [vag] convulses around the intruding digits, making you shiver and moan.  Not wanting to be left out, your [asshole] clamps and puckers with it, wringing the rat's [if ((vaginalCapacity() < 30))]fingers[else]hand[/if] in its hungry embrace.[/if][if ((gender() == 0))]  Her soft pads rub your [asshole] just right, setting off your climax with professional skill.  You grunt and squeeze, wringing her fingers inside your hungry hole as if you could milk cum from them.[/if]  The orgasm is intense, and as you both succumb to exhaustion, two sets of limbs slip from abused orifices.  Cinnabar and you fall into each other, collapsing in a puddle of sexual juices and sweaty limbs.[if ((wetness() < 3))][else][if ((wetness() < 5))]  Her arm seems quite soaked with your leavings.[else]  Her arm and chest are left splattered from your explosive, squirting orgasm.[/if][/if]

Cinnabar rolls over to give you a kiss on the cheek once she's recovered.  Her voice is still rough from the volume of her pleasure-squeaks, but she manages to whisper, "*That was nice for someone who didn't have a cock worth fucking.  Feel free to catch your breath, but I'm a working girl so don't take too long.  I've got to get the sheets cleaned[if ((cumQ() >= 1000))] and the floor mopped[/if] before I can get my next customer.*"

[do fx sexReward("vaginalFluids", "Dick")][do stat sens += -(2)][do goto @camp][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_big_router"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: [{"label": "Big Cock", "goto": "cinnabar.cinnabar_gets_fukkkked__big", "if": "(todo(\"sceneHunter.dickSelect\")) && ((todo(\"player.findCock(1, 100, 200)\") >= 0))"}, {"label": "Huge(Gentle)", "goto": "cinnabar.cinnabar_gets_fukkkked__huge_False", "if": "((todo(\"sceneHunter.dickSelect\")) && !((todo(\"player.findCock(1, 200, -1)\") < 0))) && ((player.cor <= (75 + player.corruptionTolerance)))"}, {"label": "Huge(Rough)", "goto": "cinnabar.cinnabar_gets_fukkkked__huge_True", "if": "((todo(\"sceneHunter.dickSelect\")) && !((todo(\"player.findCock(1, 200, -1)\") < 0))) && ((player.cor >= (75 - player.corruptionTolerance)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:182"
todo: 4
---
[do flag CINNABAR_HOUSE_VISITED += 1][do flag CINNABAR_NUMBER_TIMES_FUCKED += 1][do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 0][if (todo("sceneHunter.dickSelect"))][if (((todo("player.findCock(1, 100, 200)") >= 0) && (todo("player.findCock(1, 200, -1)") < 0)))]While your cock should be big enough for her anyway, you're thinking... is it possible to push it even further? Sadly, you still lack the size for that.[else][if (((todo("player.findCock(1, 100, 200)") < 0) && (todo("player.findCock(1, 200, -1)") >= 0)))]You wonder what would happen if your cock wasn't **that** big...[else]While your [$ desc('cock', todo("player.findCock(1, 100, 200)"))] should be big enough for her anyway, you're thinking... maybe you should try using even bigger one?[/if][/if][if ((((todo("player.findCock(1, 200, -1)") >= 0) && (player.cor <= (75 + player.corruptionTolerance))) && (player.cor >= (75 - player.corruptionTolerance))))]

Anyway, you have a choice. You can go careful with her and your huge member... or just fuck the bitch relentlessly for teasing you.[/if][else][do goto cinnabar.cinnabar_gets_fukkkked][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_gets_fukkkked"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:210"
todo: 0
---
As soon as you give your assent, Cinnabar's hands are flying through your [armor] to clutch and grab at your [$ desc('cock', 0)], squeezing the hefty member with her soft pads.  She coos happily, grinning wide enough to expose her teeth while your dick fills up in her palm, gradually spreading her fingers wide.  The turgid, burgeoning mass rubs against your [armor] near-painfully before she stops, and Cinnabar licks her lips appreciatively, knowing you're not even the whole way hard.

Though your [legs] have grown wobbly and your gear tight, you stand up, straight as a fencepost, and pull the slut's arms away from your kit.  Cinnabar grunts with displeasure, but you grab her dress and spin her into your arms, letting your bulge dig into her back while your hands cup the heavy swells of her breasts.  Her nipples are hard and ready, easily as large as the tips of your fingers, which you waste no time in securing around the swollen buds. The skank's displeased grunt morphs into a loud squeak, then trails off into a low, eager moan.

"*Please, bend me over and fuck me; stuff that fat cock in my juicy cunt.  Stuff me, rut me, bang me here in front of everyone![if ((flag.CINNABAR_FUCKED_CORRUPT_PREVIOUSLY > 0))]  Just be gentler than last time, okay [if (gender() != 2)]stud[else]baby[/if]?[/if]*"  Cinnabar cries, but the stares your little encounter has attracted warn you that continuing in the open would be a very bad idea.  You pinch on one of Cinnabar's hard nips and bite her to shush her incessant yammering, but all it does it make her squeak even louder.  You growl into her ear, telling the horny cunt that if she wants your dick inside her, she had better be a good pet and find you some privacy.

The eager rodent spins, pulling her nipples from your fingers and planting a heavy, wet kiss on your lips hard enough to rock you back [if (((player.str >= 60) || (player.tallness >= 72)))]a little[else]on your heels[/if].  You sway, woozy from the passionate lip-lock, and then you're being dragged through the crowd up to a brightly-painted wagon.  The thick door is clearly locked, but the ingenuous rat's tail lifts in front of your nose, wiggling like a snake-charmer's viper.  It brushes your cheek before plunging into the vacant keyhole with the enthusiasm of a mating stallion.  An audible *click* reveals just how fine Cinnabar's tail-control is, but as you ponder that, you're dragged through the door by soft, insistent tugs.

Flexible, determined fingertips are buried deep into your crotch before the entry has closed behind.  Cinnabar's eyes fixate on the massive, tenting bulge between your [legs], her soft finger-pads shaking while they try to set you free.  You appreciate her efforts, but she nearly got you into some trouble out there.  She needs to settle down, or at least be a little more mindful of your wishes.  You yank her arms away from your bouncing, newly-freed [$ desc('cock', 0)], groaning from sensation while you wrestle to deny Cinnabar her desire.

The rat squirms and kicks, but you twist away from each vicious blow.  She growls, "*You've got that fucking huge dick and you won't let me give it a hug?  Seriously, what are you, some cunt-shy freak?  I thought you'd be a good fuck, but if you're this scared of a woman's pussy, maybe I should go find a [if (gender() != 2)]real man[else]horse-herm[/if] to shack up with!*"  She's got a mouth on her, but she needs to be taken down a peg.  You sweep her legs out from under her and push, slamming her into the bed hard enough to make her tits quake from the impact.

Cinnabar smiles and spreads her legs, lifting the hem of her dress while a finger tweaks her clit.  She coos, "*Mmmmm, so dominant, but I'm not sure you know how to use that beast.  Your cock is bouncing, fucking rock hard, and I've got this wet, hot hole begging you plug it.  Yet you're standing there, watching me try to squirm out of this tight, sexy dress.*"  To emphasize her point, she releases a zipper and begins to undulate, shedding the dress like a snake discards old skin.  You climb into bed after her, smiling when you see the hundreds of mirrors that hang from the walls around you.

The rodent follows your gaze and wraps her arms around your neck.  She whispers, "*Does my big, hard [if (gender() != 2)]stud[else]bitch[/if] want to fuck now?*"  You nod and rock forwards, pressing the turgid [cockhead] of your [$ desc('cock', 0)] against her dripping cunny, but while her lips give somewhat, you can't quite breach her slippery gateway.  Cinnabar grunts from the aborted penetration and pulls back with a cat's grace and a contortionist's flexibility, uncoiling from beneath you in one, liquid motion.  She kisses your nose, pressing her curvacious bottom back against the wall while her tail loops over her shoulder to tussle your hair.

"*It's been a while since this horny slut has had a dick too big for her snatch, but we're going to make that fucker fit in me.  You're going to split me hard enough to make a [if ((cockArea(0) < 200))]centaur mare wince[else]a dragoness cry[/if]!  Look at the mirrors; go on, look,*" she instructs.

Sure enough, when you look at the mirrors you get a surprise.  There, in all its glory, is Cinnabar's dripping, wet snatch.  Her lips are a ruddy-red near her thighs, but the closer they get to her slit, the blacker they become.  You note her vulva and labia are slightly parted, perhaps by your previous attempt at penetration, and her shining, black love-tunnel seems to almost beckon for your attentions.  "*Mmmm, look how wet I am for you, [if (gender() != 2)]stud[else]slut[/if]... I've been such a bad girl – look at my puny pussy.  Why doesn't [master] punish it?*" she asks, pressing back hard enough to make her genitals bulge around the mirror's rim.

You smile and ball your hand into a fist, [if ((player.cor > 66))]enjoying the raunchiness of the act[else][if ((player.cor > 33))]a little worried by how much you're enjoying this[else]a little amazed that you would ever do such a thing[/if][/if], then push it forwards, battering through the silky slit and into her canal.  Her juices let you slide right in, squirting and dribbling over her vulva like a fresh fruit you've just bitten into.  You lean over to lick at clear, slimy droplets, feeling your arm sink deeper inside the velvet vice with each taste you get.  It's gone in up to the elbow, and Cinnabar is squeaking happily, without a hint of discomfort.

Her tunnel squeezes tight, massaging your forearm as if it was some massive beast's member, but you pull back, extricating your limb along with an accompanying gush of girl-cum.  Cinnabar groans, "*Ohhh baby, you were filling me up so good.  Look at what a mess I'm making for you!  Oooh, are you gonna fuck me now?  You got me stretched, but I don't know if I'm big enough... fuck it! Split me like a log, baby!*"

As if you needed any encouragement!  She flips around to present her ass to you, her tail looping around your [if (hasBalls())][sack] and [/if][$ desc('cock', 0)] before pulling tight.  You ignore the onslaught of pressure and line your fat prick up with her inviting, fist-gaped hole.  It still doesn't look like it'll fit, but you press forwards anyway – she wanted it inside her and you've got way too much blood in your dick to do any logical thinking.

Your [cockhead] hits those plush, juice-gushing lips and forces them wide.  She's tight, so goddamned tight, but you've only got the barest portion of your tip inside.  Cinnabar squeaks in pleasure and pain, rocking her ass up and down to try and loosen up her poor, abused entrance.

"*Fucking cram that dick in there.  Can't you feel how hot I am?  Gods, it's so BIG... fuck me... just, fuck me!*" she cries.

Throughout her prompting you continue the onslaught, firmly moving your [hips] onward to push your [$ desc('cock', 0)] against the sloppy, cum-dripping hole.  Those black, puffy cunt-lips give one agonizing, convulsing tremble, and then they relax, stretched around the thickness of your shaft like a condom.  Her walls feel so much better on your fuck-stick than on your arm; the slippery walls contract involuntarily, the abused body's instincts trying their best to remove the intruder.

You slap her ass and watch it jiggle, grunting with pleasure when the ripples work their way from her reddened butt-cheek into her taut, brutalized cunt.  Cinnabar is watching you through one of her portals, mouth parted and eyes rolled partway back as she struggles to keep it together.  Somehow she manages to keep talking.  "*Ungh... I can feel it stretching me... stretching me so good.  Fuck... my – ung – hips... oh gods look how wide my hips are!  You're gonna gape me so fucking good!  I'm gonna be your stretched out cock-sleeve, are you happy?  I'm gonna – ooooohhh... look like your broken, fucked-out brood-rat.*"

It barely registers – you're too busy cramming inch after inch into the slowly-widening vice in front of you, enthralled by just how much cock-flesh her body can devour.  She's frothing at the mouth, screaming, squeaking, and pounding on the bed.  You push forward a little harder, tugging on the base of her tail for leverage as huge globs of rat-cum rain from the stretched-out snatch onto the sheets.   Another three inches sink into your new cock-sleeve, and she starts to whimper and squeak, reminding you of an old, worn-out chew-toy that your father's dog used to play with.[if ((cockArea(0) >= 200))][do goto cinnabar.cinnabar_huger][else][do goto cinnabar.cinnabar_huge][/if]

<<<SCENE>>>
---
id: "cinnabar.fuck_cinnabar_huger_and_corrupted_er"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:270"
todo: 0
---
[do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 1]You're almost there, so close to your orgasm, but this needy skank's pussy has barely tasted the largeness of your member.  She's wearing out your endurance with her tightness, and if you're going to split her wide, you'll need to pick up the pace.  You grab her thighs, ignoring her tail as it thrashes about, and heave, yanking her dick-dilated cunt along your length with enough force to lift her knees from the mattress.   Cinnabar actually screams from the brutal penetration, her legs spasming nervelessly while her hips are split wide, your fleshy spear absolutely and completely distorting her frail form.[if ((flag.CINNABAR_FUCKED_CORRUPT_PREVIOUSLY > 0))]  You're doing it again – turning her into a cum-sleeve without a care for her pleasure, but you don't fucking care.  You're too horny and she's too sexy not to abuse.[/if]

That one push sent nearly two feet of cock into the violated vermin, and you don't intend to stop until you've buried all [$ floor((cockLength(biggestCockIndex()) / 12))] turgid feet inside her.  Cinnabar feels so light in comparison to your [$ desc('cock', biggestCockIndex())], barely dragging it down at all.  You get a wicked idea and lean back, letting your iron-hard member shift with you, pulling the rust-red rat completely off the bed and into the air.  With nothing to grab on to and no way to reach the ground, her entire weight is supported entirely by the friction of her over-burdened walls, and with how juicy this bitch is, she's already sliding down, accelerating her gravity-fed violation with her unintentionally well-lubricated fuck-hole.

"*T-too fast... [Master], too fast!  Please go slower... please... ungghhAAAHHH... Godda-ah-aH-AH-AMNIT!*" she protests.

She probably should've thought of the repercussions before she dragged you into the sack.  Cinnabar's hips are spread impossibly wide, her legs reduced to useless, vestigial limbs that a cum-sleeve like her won't need, and they get farther apart the further she's impaled upon you.  Even her ass-cheeks have adjusted to her new position; they've spread so far apart that her clenching pucker will always be on display.  Maybe you can give it the same treatment once you've finished destroying her gaped twat.

The rat – no, cum-sleeve – gets even tighter, and as you watch, her breasts bulge and jiggle, shifted from the rock-hard post that's pushing through her body.  They look almost tiny in compared to the cylindrical, veiny bulge, like cum-filled bubbles hanging from a moaning furry condom.  Impatient, you snag her ankles and give a hard tug, adding your strength to gravity's inexorable pull.  Warm, pulsating cunt-flesh hugs your [if (!(hasSheath()))]crotch[else]sheath[/if], squirting juices from the callous, cunt-piercing thrust.  The [cockhead] of your [$ desc('cock', biggestCockIndex())] can be seen just below her neck[if ((cockLength(biggestCockIndex()) >= 60))], and only now do you realize that you're long enough that you should've gone the whole way through her.  Just what kinds of magics is she capable of!?[else], and only now do you realize you blew past her cervix long ago, the tight ring hugging your [$ desc('cock', biggestCockIndex())] in a clutching embrace.[/if]

Cinnabar's head looks absurdly tiny, perched as it is above her bloated belly.  She moans, "*F-fucking asshole!  You went t-too f-ah-ahhh-st...*"  Her voice trails off as her eyes narrow.  Somehow, even with her broken body, she's managed to get it together enough to yell at you.

"*Fuck you!  You can't wait to get inside and then you sit there smirking?  Fuck that.  If you won't fill me right, I'll make you!*" screams the red rat.  Her already-crimson eyes glow with eldritch light and her hand lifts, radiating with the same unholy power.  Cinnabar's hand punches through one of the mirrors on the wall, disappearing for the tiniest fraction of a second before punching through the ring of your [asshole], HARD.  You scream, completely and utterly violated, just like Cinnabar.[do fx buttChange(30, true, true, false)]

She twists her fist inside you and reaches up to palm the tender lump of your prostate as she says, "*Payback's a bitch.*"  Her eyes flare, the magic exploding inside you, worming through your prostate and into your mind.  [if ((player.inte >= 50))]You dimly register it as an arousal spell, but you were already on edge, and your poor prostate is practically wringing itself dry in an effort to cum.[else]It's too much for your utterly encapsulated member and violated anus, and your poor prostate practically wrings itself dry as it tries to unload.[/if]  A half-second later your [$ desc('cock', biggestCockIndex())] joins it, your internal muscles clenching and convulsing, heaving the jizz from your body in one huge, gooey blast.

Cinnabar pulls her dirty paw out and grins like a mouse with a chunk of cheese, massaging her distorting neck while you empty every ounce of cum from your [balls] into her over-stretched womb-filled body.  She squeaks, "*No-ohhhh-ormally I LIKE being a mewling slut for [if (gender() != 2)]studs[else]bitches[/if] like you, but if you won't treat a cum-sleeve like me with respect, then I'm going to teach it to you.*"  You nod dumbly, still locked in an climax that [if ((cumQ() < 250))]makes your body churn well after you're empty.[else][if ((cumQ() < 500))]causes her hugely-stretched lips to glaze white.[else][if ((cumQ() < 1000))]causes her lips to glaze and her belly to bloat.[else][if ((cumQ() < 1500))]makes her look pregnant and vents a puddle of syrupy-spooge on top of you.[else]makes her look like a hugely-pregnant fuck-beast and dumps cum everywhere.[/if][/if][/if][/if]

The now-dominant, living onahole squeals with pleasure, yammering incessant, half-thought pleasure-words as she gets off.  "*Fu-fu... cum... somuchcum... ohhh gods yes... stuff my broken cunt! More!  Gimme more!  I want to feel it – no, I want to bubble with it, be it.  I want to be so full of cum... YES! OoooooooooooooOOOO – sssqeeEAAAAAAAAAAAK!*"

You collapse under her, still twitching weakly while her magic courses through your veins.  Somehow your [balls] are still twitching, but it's a painful, empty feeling, and you just want it to end.  You groan, nearly crying while your abused shaft is milked by orgasm-fueled rat-cunt contractions.  It makes you delirious and light-headed, and after a seeming eternity of torture, your brain shuts down, unable to cope with it anymore.

**Some time later...**
Cinnabar slaps you hard, stirring you from your unnatural slumber.  You look up at her, blinking dumbly for a moment.  Her lips press against yours, crushing them with the force of her passion.  The rodent's soft, padded hands continue hitting you, slapping your face, boxing your ears, and smacking lamely into your chest.  Yet throughout the beating she's tonguing your mouth, groaning into your lips and smearing herself over your still-huge cock.  At last the rat seems satisfied, and she pulls of you with a panting, confused-looking smirk on her face.

You sit up, completely and totally awake thanks to your abusive lover, who's just smirking at you.  "*Goddamn you, you huge-cocked [if (gender() != 2)]stud[else]fucker[/if].  I'm STILL sore, but Marae's tits, did you ever get me off!  Don't get the wrong impression, it hurt like a BITCH.  I pity the girls you meet who can't stretch themselves like I can.  I truly do.  If you try that shit with me again, I'll give you another lesson in empathy – I hope you don't forget this one.*"

Cinnabar tosses your [armor] and you realize the nude rat doesn't show any signs of your tryst[if ((cumQ() >= 500))], save for her pregnant belly and [else], save for her [/if]huge, slightly parted pussy-lips.  Chances are she'll have those back to normal before long anyway.  You get dressed and turn to leave, but before you do a tail taps your shoulder, the length curling to squeeze your neck.  It stops you cold while the hooker's voice whispers, "*Don't wait too long to come back.*"

Once she lets you go, you leave, and you find yourself mulling over her statement about empathy for some time.[do fx sexReward("vaginalFluids", "Dick")][do stat sens += 3][do stat cor += -(2)][do fx takePhysDamage(25)]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_huger"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:336"
todo: 0
---
[do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 0]You're almost there, so close to your orgasm, but you've got so much more cock to bury inside this flexible, stretched-out pussy, and you're determined to bury every last inch of your improbably-large prick inside her before you blast your load.  At this rate, you'll be pushing in all day, so you decide to speed things up.  You grab her by the haunches, feeling your fingers sink into her silky fur, and you pull her back, flexing your biceps as you yank her down with all your might.  She slides down fast, taking a foot of cock in seconds, fast enough to make her belly bulge out in a distinctly dick-like manner.

The rest of you sinks in, plowing through her surprisingly spongy cervix to violate the very core of her womb.  It pushes out far enough that she looks like a ruddy cock-sleeve, with two bouncing tits hanging off your [cockhead].  Incredibly, Cinnabar doesn't seem to mind that her body is being stretched in impossible ways, distended completely beyond the limits of reason.  Instead, she starts murmering, "*Oooh yeah, feel how fucking tight my womb is.  Can't you feel my cervix clamping down, squeezing tight like a cock-ring you couldn't get the whole way down?  ..hahahaha I'm broken aren't I?  Look at me, I'm your furry condom.  My pussy's completely broken... I'm so gaped I'll never walk right again, and I can - I can jerk you off through my belly and womb!*"

True to her words, she starts squeezing you through her fur, massaging your [$ desc('cock', biggestCockIndex())] by dragging her stretchy puss along your length with her fingertips.  It's too much, her body is fucking perfect for your [$ desc('cock', biggestCockIndex())], and you feel warmth building inside you.  Her tail twists around your [if (hasBalls())][balls][else]base[/if] to prod at your [asshole], sliding in to push your prostate.  She hits it hard enough to make you pump cum with enough force to distort her already-ballooned body, and you go into an orgasmic frenzy, dragging your [$ desc('cock', biggestCockIndex())] back to her entrance before jamming in all [if ((cockLength(biggestCockIndex()) < 24))][$ round(cockLength(biggestCockIndex()))] inches[else][$ round((cockLength(biggestCockIndex()) / 12))] feet[/if] all over again.[if ((cockLength(biggestCockIndex()) >= 60))]  There's no way this should be possible, but it's happening and you couldn't be happier.[/if]

Her body is squirming, writhing from the complete and total dick-domination.  You push her hands off your [$ desc('cock', biggestCockIndex())], and jack yourself off while you cum inside her, watching with fascination as each blast bulges her belly before it vanishes inside her with a wet slosh.  Her huge, stretched lips leak like a sieve, splattering girlcum everywhere while your [balls] pack[if ((balls() == 0))]s[/if] her with goo, claiming her ruined body.  Cinnabar pants and screams in between pleasure-squeaks, "*F-fuck... fuck your fuck-toy!  Stuff her cunt... YES!  S-slut is so fucked... Cum, [master], then toss slut aside l-l-like a discarded, broken toy.  YOU'VE RUINED ME [if (gender() != 2)]MASTER[else]MISTRESS[/if]!*"

Those wonderful, perverse words milk your [balls] dry as effectively as her massively-gaped cunt and broken body, but you keep pumping until you're sore and completely emptied.  [if ((cumQ() >= 500))]The rat-girl has gained a nice [if ((cumQ() < 1000))]spooge-paunch from all the cum.[else][if ((cumQ() < 1500))]spooge-packed belly from all the cum.[else]spooge-pregnancy from all the cum.  It swings underneath her, making her look ready to birth.[/if][/if]  [/if]Cinnabar goes limp, but speared as she is, her near-unconscious body just hangs on you like a sock for your cock.  You shift position, and gently slide her off, shivering from how tightly her interior grips you as she's peeled off.

At last, your [cockhead] pops from her pussy, showing just how completely you've worked over her body.  Her hips are stretched damn near a foot apart, and you can see deep enough inside her [if ((cockLength(biggestCockIndex()) >= 60))]that it should be sticking up past her head, yet somehow isn't.[else]to know that she must be some kind of magical to take a fucking like that without damage.[/if]  Starting from her abused cervix, Cinnabar's pussy slowly begins to change, narrowing until it closes off your view of her womb.  The whole canal draws closed in one long motion that squeezes fuck-juices all over the bed, and then you hear her hips pop back into place.

"*What, you think I'd hunt down [if (gender() != 2)]studs[else]breeders[/if] like you to fuck if I couldn't handle a little stretching every now and again?  Oh don't look at me like that – I'm going to be sore for hours, but I fucking loved it.  Your cock... it's fucking special, and if you EVER want to feel another full-body fuck, come back and see me,*" says Cinnabar as she smiles up at you from her bed.

You smile back and go get dressed; it's way past time you checked on your campsite.  As you open the door, you can hear Cinnabar humming happily and trying to clean all the mess from her sheets[if ((cumQ() >= 1000))], the sloshing in her belly still quite audible[/if].[do fx sexReward("vaginalFluids", "Dick")][do stat sens += -(4)]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_huge"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:387"
todo: 1
---
[do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 0]You're almost there, and though you can feel the burgeoning warmth growing underneath your [$ desc('cock', todo("player.findCock(1, 100, 200)"))], you're determined to push the whole way inside her before you blow.  Cinnabar crams her muzzle through a particularly large mirror and locks onto your lips, ramming her tongue deeper into your throat, pushing harder with each inch of tightly-packed cock you shove inside her.  At last you bottom out, your [cockhead] bumps the tight ring of her cervix while her tail pulls tight about your [if (hasBalls())][balls][else][if (hasSheath())]sheath[else]base[/if][/if].

The kiss is broken abruptly, the suddenly invigorated rat-girl's lips pressing close to your ear as she murmurs, "*Oh yes... feel how tight my poor, abused cunt is... so very tight, clutching you like a swimsuit two sizes too small... Mmm, I can feel you twitching; are you going to cum in this slut's womb?  You've fucked me so hard, gaped me and ruined me... will you finish me off?  Do it [if (gender() != 2)]stud[else]bitch[/if], fuck this horny slut's womb full, mark her as your bitch - no, your fucking property!*"

Gods, she's so fucking perverse, and she's squeezing you so tight; fuck, even her tail is working you.  It twists around your [if (hasBalls())][balls][else][if (hasSheath())]sheath[else]shaft[/if][/if] to prod at your [asshole], sliding in to push your prostate, pressing on it hard enough to make you pump a jet of cum past the rat's relaxing cervix and into her womb.  You go into an orgasmic frenzy, utterly, completely dominating the size-queen with your massive, cum-bloated fuck-stick.  Her ass shakes and wobbles as you pull back roughly, dragging your cock through that over-tightened velvet cunt-sleeve, but before you can slip out, you push back in, fucking her hard enough to make a loud slap from your hips slamming into one another.

Her juices fall like rain, soaking the sheets, [if (hasBalls())]your balls, [/if]your [legs], and [if (!(hasSheath()))]the base of your twitching cock[else]your twitching cock-sheath[/if].  You rub your hand over her belly, feeling your [cockhead] through her distended, dick-dominated fur.  Each fiery, pumping load of cum boils underneath the rat's fur, bubbling between your fingers as it sloshes into her womb.  Cinnabar is thrashing, squeaking and crying, though it's quite clear her tears are tears of joy.  She gasps, "*So big[if ((cumQ() >= 1000))] and so much[/if]... YES!  CLAIM ME!  I'm yours... your cock-addicted, stretched-out fucktoy!  More... more!*"

You don't hold back, and you fuck her raw, jerking yourself off through her stretched hide until your [if ((balls() == 0))]prostate has been squeezed dry.[else][balls] feel sore and empty, completely drained.[/if][if ((cumQ() > 500))]  The rat-girl has gained a nice, [if ((cumQ() < 1000))]jiggling spooge-paunch from all the cum.[else][if ((cumQ() < 1500))]spooge-packed belly from all the cum.[else]spooge-pregnancy from all the cum.  It swings underneath her, making her look ready to birth.[/if][/if][/if]  Cinnabar slumps into her pussy-stained sheets, her silky fur turning into a cum-matted mess as she starts to slide into her pillows.  You grab hold of her haunches and slow her descent, sighing with bliss as you feel the abused fuck-tunnel tremble and squirm with involuntary pleasure-contractions.

The rat's black, brutalized lips pop off of your [cockhead] at last, and you're given the first chance to observe your handiwork.  You can see deep inside her, all the way to her still-quivering, jism-leaking cervix.  Cinnabar grunts and sighs dreamily, and you watch in awe as all that damage, that brutal, hard fucking, begins to disappear.  Starting deep inside her, the walls begin to close up, moving like a wave towards her entrance.  The rippling, tightening motion reaches her lips, and they fold closed, returning to their original appearance, save for the thick coat of sperm and fuck-me-juice the rat's still leaking.

Cinnabar looks at you over her shoulder and says, "*What, you think I'd be taking [if (gender() != 2)]studs[else]breeders[/if] like you if I couldn't really handle it?  Don't worry babe... I loved it.  You can come stretch me ANY time so long as you're hung like that!*"  You smile – what a fuck – and go get dressed; it's past time you checked on your campsite.  As you depart, you can hear Cinnabar humming happily and trying to clean the sheets[if ((cumQ() > 500))], the sloshing in her belly still quite audible[/if].[do fx sexReward("vaginalFluids", "Dick")][do stat sens += -(3)]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_multi_cock_portal_fuck_fest"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:442"
todo: 2
---
[do flag CINNABAR_HOUSE_VISITED += 1][do flag CINNABAR_NUMBER_TIMES_FUCKED += 1][do flag CINNABAR_FUCKED_CORRUPT_PREVIOUSLY = 0]Cinnabar's hands fly through your [armor], diving through your undergarments to squeeze [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')].  [if ((player.lust >= 70))]She groans when she feels the full, turgid masses in her fingers, shivering as her padded fingertips become slippery with your dripping pre-cum.[else]She sighs blissfully when she feels the size and number of your half-hard members, squeezing them with gentle pressure until they start to expand, engulfing her hand.[/if]  Your [legs] go wobbly from the delicate touches dancing through your [cocks], making it hard to stand.  Cinnabar slides [if ((player.tallness >= 72))]under your arm[else]up against you[/if], supporting you while she asks, "*Do we need to get inside and get these taken care of, big [if (gender() != 2)]boy[else]girl[/if]?  Ohhh, that's just too bad.  I think I'll just play with you in the street until you're ready to pop, and then leave you like that until you go soft.  Then we can start over.*"

Red, mirthful eyes watch your reaction, the cruel, toothy smile growing broader as she teases you.   You grunt and push back, pulling yourself up straight and inadvertently displaying the huge, many-pronged bulge[if ((player.lust >= 70))] you have[else] she's given you[/if].  She's teasing you, but it's clear she's no dominatrix.  No, she wants you to take charge, and if you're going to get off, you'll need to.  You hook your hand in between her cleavage, feeling the tight, silky embrace of her fur and the gentle, pounding beat of her heart.  It beats faster as soon as you start tugging her, dragging her towards the wagons.  [if ((flag.CINNABAR_HOUSE_VISITED == 0))]She leans, guiding you towards her home even as she lets herself be led.[else]She blushes hard, her thighs darkening from the fluid racing down them as you pull her towards her house.[/if]

You pull her to the door, discovering the solid oak portal to be quite securely locked.  Cinnabar starts to slide around you, but before she can complete her first step, you push her against the door and reach under her dress, fingering her sloppy slit while you growl in her ear, "*Unlock it, bitch.*"

The rodent's long tail hovers before the lock, shaking uncontrollably while you diddle her poor pussy.  She grinds her plump ass against your groin, shivering each time your bulges press her dampening dress into the pucker of her backdoor.  You laugh in her ear, pulling the puffy, wet lips of her sex wide and penetrating her with your middle finger while you tease her about her inability to even open a door.  A soft click breaks the tension, and before the rat can squirm loose, you push her through the entry, step in, and slam it shut behind you.

Cinnabar has already started struggling out of her crimson mini-dress, but as soon as the wet patch hits her nose you see her entire demeanor change.  The material pulls tight to her nose, vacuumed by sudden inhalations.  The rat leans back against the wall, one hand diving to her muff while she grabs her dress and smears it over her face.  Her lewdness triggers a further hardening in your groin, reminding you that you're still crammed inside your [armor].  You take it off as quickly as you can and toss it to the side.

Loud, horny snorts and squelching noises radiate from Cinnabar, and you reach over to yank her soaked dress from her head.  It slides off with ease, leaving strands of girl-cum to hang over the intervening distance for a few seconds before they collapse on her exposed fur.  She looks up at you, mouth gaping, panting with lust as she asks, "*Can slut have more pussy smell?  Slut is so horny and her holes need plugged with cock for her little fuck-crazy mind to work.*"

You slap her face with your [$ desc('cock', biggestCockIndex())], smearing her pussy-juice across her cheek and mixing a bit of your pre-cum into it.  She groans and jumps onto her bed, but before you can close the distance she asks, "*Can slut show [master] her tricks?  She has so many sexy tricks to help [master] fuck her needy, achy fuck-holes.*"

She bounces her ample tits in her hands, pink tongue darting over supple lips.  Your eyes lock onto her chest, watching in awe as the rodent's largish orbs start to jiggle more and more with every bounce.  They heave and swell, turning her modest cleavage into a massive canyon, the bulging mammaries oozing over her too-small arms to drag her torso up on top of them.  It almost looks like she's lying down on a pair of soft bean-bag chairs.  Her ass actually hangs up in the air, wiggling to and fro to smear the mirrors lining the walls around the bed with fresh pussy-juice.

"*Does [master] like slut's first trick?  Ooooh, yes [if (gender() != 2)]he[else]she[/if] does! Look at those behemoths twitching!  Mmmm, I know you'll love this slut's next trick, [master],*" she says, pointing towards a few dozen mirrors on the far wall.  You drag your tit-mesmerized eyes from her heaving breasts and follow her finger to the reflective circles.  They flicker once, and suddenly images and shapes replace the reflections, showing the slutty, sex-obsessed rat from a myriad of directions.  There's a huge concentration of portals at waist height, and you realize that they're all positioned for you to thread your [cocks] through.

Cinnabar's puffy, drippy lips are pressed tight against the central aperture, bulging through just enough to drool girl-cum down the frame to the floor.  Just above are her puckered asshole and juice-matted ass-cheeks, practically winking at you.  Through another, you can see her panting, drooling tongue and lips.  Finally, all the other crotch-high mirrors are all arranged to point towards the skank's heaving, unnaturally-large fuck-bags.  Even as you watch, her spittle drops onto their curvy, jiggling surface, runnels of spit rolling towards the cushion while the rat works herself into a frenzy of need.

"*D-does [master] like?  Ohhhh, fuck this slut [master]... shit, come fuck me!  That fucking breast enlargement spell makes my cunt ache and drool for a big, hard cock.  Plug me [if (gender() != 2)]stud[else]baby[/if], you can fill me so good!  Do it!  FUCK ME NOW!*" she screams, rocking and grinding into the portals, her tongue thrashing wildly while her lips arch into a needy 'o'.

Your [hips] rock forwards of their own volition.  There's no way your [cocks] can resist such a lewd, needy specimen, or the chance to fuck her in so many different ways simultaneously.  First, your [$ desc('cock', biggestCockIndex())] hits her swollen pussy, and as you batter your way inside the slippery entrance, her body rewards you with a gush of girl-cum that soaks your manhood and drips over your [$ desc('cock', todo("player.biggestCockIndex2()"))].  A split-second later that second member is pressing at her anus, forcing through the clenched star in a violent, animalistic thrust.

Cinnabar moans, utterly and completely delighted, but you muffle those moans by spearing her throat on your [$ desc('cock', todo("player.biggestCockIndex3()"))], filling her oral orifice completely.  You reach through a pair of portals at arm height to squeeze her spread ass-cheeks, holding tight while you push forwards to completely bury your three lucky members in furry fuck-sleeves.[if ((cockTotal() == 4))]  The extra dick dives into the pillowy mounds, smearing a streamer of pre-cum over the tit's surface before it slides into that warm, welcoming cleavage.[else][if ((cockTotal() > 4))]  The extra dicks dive into the pillowy mounds, smearing streamers of pre-cum all over the tits' surfaces before they slide home into that warm, welcoming cleavage.[/if][/if]

The sensation is absolutely divine, but primal need takes over.  You begin to rock your [hips] in and out, triple-penetrating the whore[if ((cockTotal() >= 4))] while you tit-fuck her swollen breasts[/if].  Slippery-soft warmth wreathes your [$ desc('cock', biggestCockIndex())], the plush black love-tunnel contracting slightly to happily squeeze you every few seconds.  The darker, sinfully tight star of Cinnabar's anus glazes with your pre-cum, her ass-cheeks wobbling perfectly in your hands with each rhythmic penetration.[if ((cockTotal() >= 4))]  Meanwhile, the soft, downy fur on the rat's chest is starting to mat against her skin, coated with the slick leavings from your [if ((cockTotal() == 4))]extra dick[else]remaining dicks[/if].[/if]  The [$ desc('cock', todo("player.biggestCockIndex3()"))] in her mouth feels so good it nearly makes you jump, the long pink tongue licking around it while a wet muzzle buries itself in your crotch.  Gods, it's too much!

You feel yourself cumming, that tell-tale warmth in your gut mixing with a few involuntary muscle-contractions that bounce your [cocks] inside Cinnabar.  You turn your head to watch her, [$ cockTotal()] penises pumping from holes in the wall to ravage her body completely and totally, her eyes rolled back in complete bliss.   Heat blooms in your [cocks], the pumping gouts of seed deep into all of the slut's holes simultaneously.  She screams into your [$ desc('cock', todo("player.biggestCockIndex3()"))], vibrations making your orgasm that much stronger.  It drags on and on, the spit-roasted rat shaking while she's completely taken in every way[if ((cockTotal() >= 4))], her tits shining white from all the spooge you dump on to them[/if].

[if (((cumQ() >= 500) && (cumQ() < 1000)))]Cinnabar's belly gurgles, her gut and womb packing with enough spunk to make her belly wobble slightly while you empty inside her.  Semen froths on her lips while she works to swallow it all.  It just adds to her already-impressive paunch.[if ((cockTotal() >= 4))]  The rat's tits are completely white, spooge leaking off her nipples like some kind of thick, sticky milk.[/if]  You finish filling her with cream and hold your place long enough to admire your work from across the room.

[else][if ((cumQ() >= 1000))]Cinnabar's belly gurgles, the skin pulling tight from all the seed you're pumping into her womb, gut, and belly.  She looks positively pregnant, and she even begins to slosh from each fresh deposit that you leave inside her.  The rat's eyes look up at you through a portal.  They're lidded with a mix of lust and pleasure, but your gaze goes lower to watch spooge bubble from her nose while her overtaxed throat fails to keep up with your heavy spunk-streams.[if ((cumQ() >= 1500))]  Best of all, her bed is completely soaked in the stuff, and she wallows in it like a pig in mud, her cleavage absolutely drenched with cum.[/if]

[/if][/if]The slut-rat gargles in irritation around your sensitive, cummed-out cock, clearly displeased that you're still inside her.  You step back from the wall, your [legs] giving out from the sensory overload of unsheathing your [cocks] simultaneously to drop you flat on your [ass].  At the same time, Cinnabar starts coughing and groaning, clearly exhausted from the one-[if (gender() != 2)]man[else]woman[/if] gangbang.  You understand how that feels; just touching [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] makes your head swoon.

An incessant licking reaches your ears, getting your attention.  You stand up, careful about your [cocks] while you look towards the bed.  The portals are closed down, and Cinnabar is bent double, folded in half like a contortionist[if ((cumQ() >= 1000))] while her huge, cum-filled belly bulges out to the sides[/if].  Her long, pink tongue is lashing over her swollen, black cunt-lips, hungrily cleaning the dirty twat and even licking at her asshole.  It's almost enough to get you hard again, but she eventually breaks from her auto-cunnilingus long enough to glance your way.

"*You're still here?  Go on, I've got a lot of cleaning up to do before my next customer!*" grunts Cinnabar before returning to her task.  You run your hand through your [hair], exasperated, but quite satisfied.  You'll definitely have to visit her again sometime.

While you're getting dressed, the repeated slurps and moans pause enough for Cinnabar to say, "*I didn't mean to be rude... those dicks... those wonderful, plump cocks... they're a gift.  Come back soon [if (gender() != 2)]stud[else]baby[/if], your cream filling tastes gooood.*"  She goes back to licking herself, and you can't help but have a huge grin as you walk out.[do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("saliva", "Dick")][do fx sexReward("no", "Dick")][do stat sens += -(6)]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_gets_fukkkked__big"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:210"
todo: 0
---
As soon as you give your assent, Cinnabar's hands are flying through your [armor] to clutch and grab at your [$ desc('cock', "big")], squeezing the hefty member with her soft pads.  She coos happily, grinning wide enough to expose her teeth while your dick fills up in her palm, gradually spreading her fingers wide.  The turgid, burgeoning mass rubs against your [armor] near-painfully before she stops, and Cinnabar licks her lips appreciatively, knowing you're not even the whole way hard.

Though your [legs] have grown wobbly and your gear tight, you stand up, straight as a fencepost, and pull the slut's arms away from your kit.  Cinnabar grunts with displeasure, but you grab her dress and spin her into your arms, letting your bulge dig into her back while your hands cup the heavy swells of her breasts.  Her nipples are hard and ready, easily as large as the tips of your fingers, which you waste no time in securing around the swollen buds. The skank's displeased grunt morphs into a loud squeak, then trails off into a low, eager moan.

"*Please, bend me over and fuck me; stuff that fat cock in my juicy cunt.  Stuff me, rut me, bang me here in front of everyone![if ((flag.CINNABAR_FUCKED_CORRUPT_PREVIOUSLY > 0))]  Just be gentler than last time, okay [if (gender() != 2)]stud[else]baby[/if]?[/if]*"  Cinnabar cries, but the stares your little encounter has attracted warn you that continuing in the open would be a very bad idea.  You pinch on one of Cinnabar's hard nips and bite her to shush her incessant yammering, but all it does it make her squeak even louder.  You growl into her ear, telling the horny cunt that if she wants your dick inside her, she had better be a good pet and find you some privacy.

The eager rodent spins, pulling her nipples from your fingers and planting a heavy, wet kiss on your lips hard enough to rock you back [if (((player.str >= 60) || (player.tallness >= 72)))]a little[else]on your heels[/if].  You sway, woozy from the passionate lip-lock, and then you're being dragged through the crowd up to a brightly-painted wagon.  The thick door is clearly locked, but the ingenuous rat's tail lifts in front of your nose, wiggling like a snake-charmer's viper.  It brushes your cheek before plunging into the vacant keyhole with the enthusiasm of a mating stallion.  An audible *click* reveals just how fine Cinnabar's tail-control is, but as you ponder that, you're dragged through the door by soft, insistent tugs.

Flexible, determined fingertips are buried deep into your crotch before the entry has closed behind.  Cinnabar's eyes fixate on the massive, tenting bulge between your [legs], her soft finger-pads shaking while they try to set you free.  You appreciate her efforts, but she nearly got you into some trouble out there.  She needs to settle down, or at least be a little more mindful of your wishes.  You yank her arms away from your bouncing, newly-freed [$ desc('cock', "big")], groaning from sensation while you wrestle to deny Cinnabar her desire.

The rat squirms and kicks, but you twist away from each vicious blow.  She growls, "*You've got that fucking huge dick and you won't let me give it a hug?  Seriously, what are you, some cunt-shy freak?  I thought you'd be a good fuck, but if you're this scared of a woman's pussy, maybe I should go find a [if (gender() != 2)]real man[else]horse-herm[/if] to shack up with!*"  She's got a mouth on her, but she needs to be taken down a peg.  You sweep her legs out from under her and push, slamming her into the bed hard enough to make her tits quake from the impact.

Cinnabar smiles and spreads her legs, lifting the hem of her dress while a finger tweaks her clit.  She coos, "*Mmmmm, so dominant, but I'm not sure you know how to use that beast.  Your cock is bouncing, fucking rock hard, and I've got this wet, hot hole begging you plug it.  Yet you're standing there, watching me try to squirm out of this tight, sexy dress.*"  To emphasize her point, she releases a zipper and begins to undulate, shedding the dress like a snake discards old skin.  You climb into bed after her, smiling when you see the hundreds of mirrors that hang from the walls around you.

The rodent follows your gaze and wraps her arms around your neck.  She whispers, "*Does my big, hard [if (gender() != 2)]stud[else]bitch[/if] want to fuck now?*"  You nod and rock forwards, pressing the turgid [cockhead] of your [$ desc('cock', "big")] against her dripping cunny, but while her lips give somewhat, you can't quite breach her slippery gateway.  Cinnabar grunts from the aborted penetration and pulls back with a cat's grace and a contortionist's flexibility, uncoiling from beneath you in one, liquid motion.  She kisses your nose, pressing her curvacious bottom back against the wall while her tail loops over her shoulder to tussle your hair.

"*It's been a while since this horny slut has had a dick too big for her snatch, but we're going to make that fucker fit in me.  You're going to split me hard enough to make a [if ((cockArea("big") < 200))]centaur mare wince[else]a dragoness cry[/if]!  Look at the mirrors; go on, look,*" she instructs.

Sure enough, when you look at the mirrors you get a surprise.  There, in all its glory, is Cinnabar's dripping, wet snatch.  Her lips are a ruddy-red near her thighs, but the closer they get to her slit, the blacker they become.  You note her vulva and labia are slightly parted, perhaps by your previous attempt at penetration, and her shining, black love-tunnel seems to almost beckon for your attentions.  "*Mmmm, look how wet I am for you, [if (gender() != 2)]stud[else]slut[/if]... I've been such a bad girl – look at my puny pussy.  Why doesn't [master] punish it?*" she asks, pressing back hard enough to make her genitals bulge around the mirror's rim.

You smile and ball your hand into a fist, [if ((player.cor > 66))]enjoying the raunchiness of the act[else][if ((player.cor > 33))]a little worried by how much you're enjoying this[else]a little amazed that you would ever do such a thing[/if][/if], then push it forwards, battering through the silky slit and into her canal.  Her juices let you slide right in, squirting and dribbling over her vulva like a fresh fruit you've just bitten into.  You lean over to lick at clear, slimy droplets, feeling your arm sink deeper inside the velvet vice with each taste you get.  It's gone in up to the elbow, and Cinnabar is squeaking happily, without a hint of discomfort.

Her tunnel squeezes tight, massaging your forearm as if it was some massive beast's member, but you pull back, extricating your limb along with an accompanying gush of girl-cum.  Cinnabar groans, "*Ohhh baby, you were filling me up so good.  Look at what a mess I'm making for you!  Oooh, are you gonna fuck me now?  You got me stretched, but I don't know if I'm big enough... fuck it! Split me like a log, baby!*"

As if you needed any encouragement!  She flips around to present her ass to you, her tail looping around your [if (hasBalls())][sack] and [/if][$ desc('cock', "big")] before pulling tight.  You ignore the onslaught of pressure and line your fat prick up with her inviting, fist-gaped hole.  It still doesn't look like it'll fit, but you press forwards anyway – she wanted it inside her and you've got way too much blood in your dick to do any logical thinking.

Your [cockhead] hits those plush, juice-gushing lips and forces them wide.  She's tight, so goddamned tight, but you've only got the barest portion of your tip inside.  Cinnabar squeaks in pleasure and pain, rocking her ass up and down to try and loosen up her poor, abused entrance.

"*Fucking cram that dick in there.  Can't you feel how hot I am?  Gods, it's so BIG... fuck me... just, fuck me!*" she cries.

Throughout her prompting you continue the onslaught, firmly moving your [hips] onward to push your [$ desc('cock', "big")] against the sloppy, cum-dripping hole.  Those black, puffy cunt-lips give one agonizing, convulsing tremble, and then they relax, stretched around the thickness of your shaft like a condom.  Her walls feel so much better on your fuck-stick than on your arm; the slippery walls contract involuntarily, the abused body's instincts trying their best to remove the intruder.

You slap her ass and watch it jiggle, grunting with pleasure when the ripples work their way from her reddened butt-cheek into her taut, brutalized cunt.  Cinnabar is watching you through one of her portals, mouth parted and eyes rolled partway back as she struggles to keep it together.  Somehow she manages to keep talking.  "*Ungh... I can feel it stretching me... stretching me so good.  Fuck... my – ung – hips... oh gods look how wide my hips are!  You're gonna gape me so fucking good!  I'm gonna be your stretched out cock-sleeve, are you happy?  I'm gonna – ooooohhh... look like your broken, fucked-out brood-rat.*"

It barely registers – you're too busy cramming inch after inch into the slowly-widening vice in front of you, enthralled by just how much cock-flesh her body can devour.  She's frothing at the mouth, screaming, squeaking, and pounding on the bed.  You push forward a little harder, tugging on the base of her tail for leverage as huge globs of rat-cum rain from the stretched-out snatch onto the sheets.   Another three inches sink into your new cock-sleeve, and she starts to whimper and squeak, reminding you of an old, worn-out chew-toy that your father's dog used to play with.[if ((cockArea("big") >= 200))][do goto cinnabar.cinnabar_huger][else][do goto cinnabar.cinnabar_huge][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_gets_fukkkked__huge_False"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:210"
todo: 0
---
As soon as you give your assent, Cinnabar's hands are flying through your [armor] to clutch and grab at your [$ desc('cock', "huge")], squeezing the hefty member with her soft pads.  She coos happily, grinning wide enough to expose her teeth while your dick fills up in her palm, gradually spreading her fingers wide.  The turgid, burgeoning mass rubs against your [armor] near-painfully before she stops, and Cinnabar licks her lips appreciatively, knowing you're not even the whole way hard.

Though your [legs] have grown wobbly and your gear tight, you stand up, straight as a fencepost, and pull the slut's arms away from your kit.  Cinnabar grunts with displeasure, but you grab her dress and spin her into your arms, letting your bulge dig into her back while your hands cup the heavy swells of her breasts.  Her nipples are hard and ready, easily as large as the tips of your fingers, which you waste no time in securing around the swollen buds. The skank's displeased grunt morphs into a loud squeak, then trails off into a low, eager moan.

"*Please, bend me over and fuck me; stuff that fat cock in my juicy cunt.  Stuff me, rut me, bang me here in front of everyone![if ((flag.CINNABAR_FUCKED_CORRUPT_PREVIOUSLY > 0))]  Just be gentler than last time, okay [if (gender() != 2)]stud[else]baby[/if]?[/if]*"  Cinnabar cries, but the stares your little encounter has attracted warn you that continuing in the open would be a very bad idea.  You pinch on one of Cinnabar's hard nips and bite her to shush her incessant yammering, but all it does it make her squeak even louder.  You growl into her ear, telling the horny cunt that if she wants your dick inside her, she had better be a good pet and find you some privacy.

The eager rodent spins, pulling her nipples from your fingers and planting a heavy, wet kiss on your lips hard enough to rock you back [if (((player.str >= 60) || (player.tallness >= 72)))]a little[else]on your heels[/if].  You sway, woozy from the passionate lip-lock, and then you're being dragged through the crowd up to a brightly-painted wagon.  The thick door is clearly locked, but the ingenuous rat's tail lifts in front of your nose, wiggling like a snake-charmer's viper.  It brushes your cheek before plunging into the vacant keyhole with the enthusiasm of a mating stallion.  An audible *click* reveals just how fine Cinnabar's tail-control is, but as you ponder that, you're dragged through the door by soft, insistent tugs.

Flexible, determined fingertips are buried deep into your crotch before the entry has closed behind.  Cinnabar's eyes fixate on the massive, tenting bulge between your [legs], her soft finger-pads shaking while they try to set you free.  You appreciate her efforts, but she nearly got you into some trouble out there.  She needs to settle down, or at least be a little more mindful of your wishes.  You yank her arms away from your bouncing, newly-freed [$ desc('cock', "huge")], groaning from sensation while you wrestle to deny Cinnabar her desire.

The rat squirms and kicks, but you twist away from each vicious blow.  She growls, "*You've got that fucking huge dick and you won't let me give it a hug?  Seriously, what are you, some cunt-shy freak?  I thought you'd be a good fuck, but if you're this scared of a woman's pussy, maybe I should go find a [if (gender() != 2)]real man[else]horse-herm[/if] to shack up with!*"  She's got a mouth on her, but she needs to be taken down a peg.  You sweep her legs out from under her and push, slamming her into the bed hard enough to make her tits quake from the impact.

Cinnabar smiles and spreads her legs, lifting the hem of her dress while a finger tweaks her clit.  She coos, "*Mmmmm, so dominant, but I'm not sure you know how to use that beast.  Your cock is bouncing, fucking rock hard, and I've got this wet, hot hole begging you plug it.  Yet you're standing there, watching me try to squirm out of this tight, sexy dress.*"  To emphasize her point, she releases a zipper and begins to undulate, shedding the dress like a snake discards old skin.  You climb into bed after her, smiling when you see the hundreds of mirrors that hang from the walls around you.

The rodent follows your gaze and wraps her arms around your neck.  She whispers, "*Does my big, hard [if (gender() != 2)]stud[else]bitch[/if] want to fuck now?*"  You nod and rock forwards, pressing the turgid [cockhead] of your [$ desc('cock', "huge")] against her dripping cunny, but while her lips give somewhat, you can't quite breach her slippery gateway.  Cinnabar grunts from the aborted penetration and pulls back with a cat's grace and a contortionist's flexibility, uncoiling from beneath you in one, liquid motion.  She kisses your nose, pressing her curvacious bottom back against the wall while her tail loops over her shoulder to tussle your hair.

"*It's been a while since this horny slut has had a dick too big for her snatch, but we're going to make that fucker fit in me.  You're going to split me hard enough to make a [if ((cockArea("huge") < 200))]centaur mare wince[else]a dragoness cry[/if]!  Look at the mirrors; go on, look,*" she instructs.

Sure enough, when you look at the mirrors you get a surprise.  There, in all its glory, is Cinnabar's dripping, wet snatch.  Her lips are a ruddy-red near her thighs, but the closer they get to her slit, the blacker they become.  You note her vulva and labia are slightly parted, perhaps by your previous attempt at penetration, and her shining, black love-tunnel seems to almost beckon for your attentions.  "*Mmmm, look how wet I am for you, [if (gender() != 2)]stud[else]slut[/if]... I've been such a bad girl – look at my puny pussy.  Why doesn't [master] punish it?*" she asks, pressing back hard enough to make her genitals bulge around the mirror's rim.

You smile and ball your hand into a fist, [if ((player.cor > 66))]enjoying the raunchiness of the act[else][if ((player.cor > 33))]a little worried by how much you're enjoying this[else]a little amazed that you would ever do such a thing[/if][/if], then push it forwards, battering through the silky slit and into her canal.  Her juices let you slide right in, squirting and dribbling over her vulva like a fresh fruit you've just bitten into.  You lean over to lick at clear, slimy droplets, feeling your arm sink deeper inside the velvet vice with each taste you get.  It's gone in up to the elbow, and Cinnabar is squeaking happily, without a hint of discomfort.

Her tunnel squeezes tight, massaging your forearm as if it was some massive beast's member, but you pull back, extricating your limb along with an accompanying gush of girl-cum.  Cinnabar groans, "*Ohhh baby, you were filling me up so good.  Look at what a mess I'm making for you!  Oooh, are you gonna fuck me now?  You got me stretched, but I don't know if I'm big enough... fuck it! Split me like a log, baby!*"

As if you needed any encouragement!  She flips around to present her ass to you, her tail looping around your [if (hasBalls())][sack] and [/if][$ desc('cock', "huge")] before pulling tight.  You ignore the onslaught of pressure and line your fat prick up with her inviting, fist-gaped hole.  It still doesn't look like it'll fit, but you press forwards anyway – she wanted it inside her and you've got way too much blood in your dick to do any logical thinking.

Your [cockhead] hits those plush, juice-gushing lips and forces them wide.  She's tight, so goddamned tight, but you've only got the barest portion of your tip inside.  Cinnabar squeaks in pleasure and pain, rocking her ass up and down to try and loosen up her poor, abused entrance.

"*Fucking cram that dick in there.  Can't you feel how hot I am?  Gods, it's so BIG... fuck me... just, fuck me!*" she cries.

Throughout her prompting you continue the onslaught, firmly moving your [hips] onward to push your [$ desc('cock', "huge")] against the sloppy, cum-dripping hole.  Those black, puffy cunt-lips give one agonizing, convulsing tremble, and then they relax, stretched around the thickness of your shaft like a condom.  Her walls feel so much better on your fuck-stick than on your arm; the slippery walls contract involuntarily, the abused body's instincts trying their best to remove the intruder.

You slap her ass and watch it jiggle, grunting with pleasure when the ripples work their way from her reddened butt-cheek into her taut, brutalized cunt.  Cinnabar is watching you through one of her portals, mouth parted and eyes rolled partway back as she struggles to keep it together.  Somehow she manages to keep talking.  "*Ungh... I can feel it stretching me... stretching me so good.  Fuck... my – ung – hips... oh gods look how wide my hips are!  You're gonna gape me so fucking good!  I'm gonna be your stretched out cock-sleeve, are you happy?  I'm gonna – ooooohhh... look like your broken, fucked-out brood-rat.*"

It barely registers – you're too busy cramming inch after inch into the slowly-widening vice in front of you, enthralled by just how much cock-flesh her body can devour.  She's frothing at the mouth, screaming, squeaking, and pounding on the bed.  You push forward a little harder, tugging on the base of her tail for leverage as huge globs of rat-cum rain from the stretched-out snatch onto the sheets.   Another three inches sink into your new cock-sleeve, and she starts to whimper and squeak, reminding you of an old, worn-out chew-toy that your father's dog used to play with.[if ((cockArea("huge") >= 200))][do goto cinnabar.cinnabar_huger][else][do goto cinnabar.cinnabar_huge][/if]

<<<SCENE>>>
---
id: "cinnabar.cinnabar_gets_fukkkked__huge_True"
npc: "cinnabar"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Cinnabar.as:210"
todo: 0
---
As soon as you give your assent, Cinnabar's hands are flying through your [armor] to clutch and grab at your [$ desc('cock', "huge")], squeezing the hefty member with her soft pads.  She coos happily, grinning wide enough to expose her teeth while your dick fills up in her palm, gradually spreading her fingers wide.  The turgid, burgeoning mass rubs against your [armor] near-painfully before she stops, and Cinnabar licks her lips appreciatively, knowing you're not even the whole way hard.

Though your [legs] have grown wobbly and your gear tight, you stand up, straight as a fencepost, and pull the slut's arms away from your kit.  Cinnabar grunts with displeasure, but you grab her dress and spin her into your arms, letting your bulge dig into her back while your hands cup the heavy swells of her breasts.  Her nipples are hard and ready, easily as large as the tips of your fingers, which you waste no time in securing around the swollen buds. The skank's displeased grunt morphs into a loud squeak, then trails off into a low, eager moan.

"*Please, bend me over and fuck me; stuff that fat cock in my juicy cunt.  Stuff me, rut me, bang me here in front of everyone![if ((flag.CINNABAR_FUCKED_CORRUPT_PREVIOUSLY > 0))]  Just be gentler than last time, okay [if (gender() != 2)]stud[else]baby[/if]?[/if]*"  Cinnabar cries, but the stares your little encounter has attracted warn you that continuing in the open would be a very bad idea.  You pinch on one of Cinnabar's hard nips and bite her to shush her incessant yammering, but all it does it make her squeak even louder.  You growl into her ear, telling the horny cunt that if she wants your dick inside her, she had better be a good pet and find you some privacy.

The eager rodent spins, pulling her nipples from your fingers and planting a heavy, wet kiss on your lips hard enough to rock you back [if (((player.str >= 60) || (player.tallness >= 72)))]a little[else]on your heels[/if].  You sway, woozy from the passionate lip-lock, and then you're being dragged through the crowd up to a brightly-painted wagon.  The thick door is clearly locked, but the ingenuous rat's tail lifts in front of your nose, wiggling like a snake-charmer's viper.  It brushes your cheek before plunging into the vacant keyhole with the enthusiasm of a mating stallion.  An audible *click* reveals just how fine Cinnabar's tail-control is, but as you ponder that, you're dragged through the door by soft, insistent tugs.

Flexible, determined fingertips are buried deep into your crotch before the entry has closed behind.  Cinnabar's eyes fixate on the massive, tenting bulge between your [legs], her soft finger-pads shaking while they try to set you free.  You appreciate her efforts, but she nearly got you into some trouble out there.  She needs to settle down, or at least be a little more mindful of your wishes.  You yank her arms away from your bouncing, newly-freed [$ desc('cock', "huge")], groaning from sensation while you wrestle to deny Cinnabar her desire.

The rat squirms and kicks, but you twist away from each vicious blow.  She growls, "*You've got that fucking huge dick and you won't let me give it a hug?  Seriously, what are you, some cunt-shy freak?  I thought you'd be a good fuck, but if you're this scared of a woman's pussy, maybe I should go find a [if (gender() != 2)]real man[else]horse-herm[/if] to shack up with!*"  She's got a mouth on her, but she needs to be taken down a peg.  You sweep her legs out from under her and push, slamming her into the bed hard enough to make her tits quake from the impact.

Cinnabar smiles and spreads her legs, lifting the hem of her dress while a finger tweaks her clit.  She coos, "*Mmmmm, so dominant, but I'm not sure you know how to use that beast.  Your cock is bouncing, fucking rock hard, and I've got this wet, hot hole begging you plug it.  Yet you're standing there, watching me try to squirm out of this tight, sexy dress.*"  To emphasize her point, she releases a zipper and begins to undulate, shedding the dress like a snake discards old skin.  You climb into bed after her, smiling when you see the hundreds of mirrors that hang from the walls around you.

The rodent follows your gaze and wraps her arms around your neck.  She whispers, "*Does my big, hard [if (gender() != 2)]stud[else]bitch[/if] want to fuck now?*"  You nod and rock forwards, pressing the turgid [cockhead] of your [$ desc('cock', "huge")] against her dripping cunny, but while her lips give somewhat, you can't quite breach her slippery gateway.  Cinnabar grunts from the aborted penetration and pulls back with a cat's grace and a contortionist's flexibility, uncoiling from beneath you in one, liquid motion.  She kisses your nose, pressing her curvacious bottom back against the wall while her tail loops over her shoulder to tussle your hair.

"*It's been a while since this horny slut has had a dick too big for her snatch, but we're going to make that fucker fit in me.  You're going to split me hard enough to make a [if ((cockArea("huge") < 200))]centaur mare wince[else]a dragoness cry[/if]!  Look at the mirrors; go on, look,*" she instructs.

Sure enough, when you look at the mirrors you get a surprise.  There, in all its glory, is Cinnabar's dripping, wet snatch.  Her lips are a ruddy-red near her thighs, but the closer they get to her slit, the blacker they become.  You note her vulva and labia are slightly parted, perhaps by your previous attempt at penetration, and her shining, black love-tunnel seems to almost beckon for your attentions.  "*Mmmm, look how wet I am for you, [if (gender() != 2)]stud[else]slut[/if]... I've been such a bad girl – look at my puny pussy.  Why doesn't [master] punish it?*" she asks, pressing back hard enough to make her genitals bulge around the mirror's rim.

You smile and ball your hand into a fist, [if ((player.cor > 66))]enjoying the raunchiness of the act[else][if ((player.cor > 33))]a little worried by how much you're enjoying this[else]a little amazed that you would ever do such a thing[/if][/if], then push it forwards, battering through the silky slit and into her canal.  Her juices let you slide right in, squirting and dribbling over her vulva like a fresh fruit you've just bitten into.  You lean over to lick at clear, slimy droplets, feeling your arm sink deeper inside the velvet vice with each taste you get.  It's gone in up to the elbow, and Cinnabar is squeaking happily, without a hint of discomfort.

Her tunnel squeezes tight, massaging your forearm as if it was some massive beast's member, but you pull back, extricating your limb along with an accompanying gush of girl-cum.  Cinnabar groans, "*Ohhh baby, you were filling me up so good.  Look at what a mess I'm making for you!  Oooh, are you gonna fuck me now?  You got me stretched, but I don't know if I'm big enough... fuck it! Split me like a log, baby!*"

As if you needed any encouragement!  She flips around to present her ass to you, her tail looping around your [if (hasBalls())][sack] and [/if][$ desc('cock', "huge")] before pulling tight.  You ignore the onslaught of pressure and line your fat prick up with her inviting, fist-gaped hole.  It still doesn't look like it'll fit, but you press forwards anyway – she wanted it inside her and you've got way too much blood in your dick to do any logical thinking.

Your [cockhead] hits those plush, juice-gushing lips and forces them wide.  She's tight, so goddamned tight, but you've only got the barest portion of your tip inside.  Cinnabar squeaks in pleasure and pain, rocking her ass up and down to try and loosen up her poor, abused entrance.

"*Fucking cram that dick in there.  Can't you feel how hot I am?  Gods, it's so BIG... fuck me... just, fuck me!*" she cries.

Throughout her prompting you continue the onslaught, firmly moving your [hips] onward to push your [$ desc('cock', "huge")] against the sloppy, cum-dripping hole.  Those black, puffy cunt-lips give one agonizing, convulsing tremble, and then they relax, stretched around the thickness of your shaft like a condom.  Her walls feel so much better on your fuck-stick than on your arm; the slippery walls contract involuntarily, the abused body's instincts trying their best to remove the intruder.

You slap her ass and watch it jiggle, grunting with pleasure when the ripples work their way from her reddened butt-cheek into her taut, brutalized cunt.  Cinnabar is watching you through one of her portals, mouth parted and eyes rolled partway back as she struggles to keep it together.  Somehow she manages to keep talking.  "*Ungh... I can feel it stretching me... stretching me so good.  Fuck... my – ung – hips... oh gods look how wide my hips are!  You're gonna gape me so fucking good!  I'm gonna be your stretched out cock-sleeve, are you happy?  I'm gonna – ooooohhh... look like your broken, fucked-out brood-rat.*"

It barely registers – you're too busy cramming inch after inch into the slowly-widening vice in front of you, enthralled by just how much cock-flesh her body can devour.  She's frothing at the mouth, screaming, squeaking, and pounding on the bed.  You push forward a little harder, tugging on the base of her tail for leverage as huge globs of rat-cum rain from the stretched-out snatch onto the sheets.   Another three inches sink into your new cock-sleeve, and she starts to whimper and squeak, reminding you of an old, worn-out chew-toy that your father's dog used to play with.[if ((cockArea("huge") >= 200))][do goto cinnabar.fuck_cinnabar_huger_and_corrupted_er][else][do goto cinnabar.cinnabar_huge][/if]

<<<SCENE>>>
---
id: "fap_arena.fap_appearance"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:11"
todo: 0
---
[if ((flag.FAP_ARENA_RULES_EXPLAINED == 0))]

There is a gigantic tent standing in the clearing, with a large crowd gathering around it.   Perhaps you could investigate and see what is going on inside.[else]

A large crowd is gathering around the large tent, probably going for another 'session'.   Perhaps you could join them?[/if]

<<<SCENE>>>
---
id: "fap_arena.fap_arena_goooo"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "fap_arena.fap_arena_page_ii", "if": "((!((todo(\"player.longestCockLength()\") < 8))) && ((flag.FAP_ARENA_RULES_EXPLAINED == 0)))"}, {"label": "No", "goto": "bazaar.enter_the_bazaar", "if": "((!((todo(\"player.longestCockLength()\") < 8))) && ((flag.FAP_ARENA_RULES_EXPLAINED == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:21"
todo: 2
---
[if ((flag.FAP_ARENA_RULES_EXPLAINED == 0))]As you approach the tent, you notice these people are actually waiting in line, pleasantly chatting with each other.  All varieties of species are there, from cute little goblins and mouse-faced people with rodent-like teeth, to towering centaurs and minotaurs, the latter easily noticed with their strong scent.   You spot the occasional sharp-toothed dog-morph or shark breeder, some traditional incubi and a few tentacled mutants, victims of consuming corrupted vegetation.  There are even a few humans, nonchalantly standing in the waiting line and making conversation, as if some of the others weren't monstrosities.  What strikes you is everyone's perfect civility.  Obviously everyone is used to the place.

[/if]The waiting line advances and you finally end up in front of the tent's entrance guarded by a surprisingly tall goblin.  She looks at you with assessing eyes, suddenly grabs your crotch with her left hand, rubs it for a second, and says, [if ((todo("player.longestCockLength()") < 8))]"*I'm afraid you aren't well-endowed enough to take part in our sessions.  Please come back when [if (!(hasCock()))]you have a cock.[else]your cock is sufficiently long.[/if]*"[do goto bazaar.enter_the_bazaar][else][if ((flag.FAP_ARENA_RULES_EXPLAINED == 0))][do flag FAP_ARENA_RULES_EXPLAINED += 1]"*You must be new here.  Go to the backroom on the left, undress yourself and wait with the others in the main room; the session will start soon.*"

Meekly following the others into the backroom, you start removing your [armor].  You watch other people, fully clothed when they step in, completely naked when they go out.  The sensation of something out of place continues to bother you with all these people casually speaking and laughing with their raging erections showing, and then you finally get it: everyone in here has a dick. Even the feminine-looking ones with ample breasts and a generous ass are actually herms, as their huge boners attest.

A bit puzzled, you decide to follow everyone else.  They are all gathering in the main circular room, forming a very large ring.  Approximately 30 people and their peckers are standing here naked, and you place yourself to fit in the circle.  Once everyone is aligned, the conversations gradually stop and a red-skinned succubus with pornstar-like tits steps in.  She is completely nude and, if the sight of thirty naked people with horse-length boners wasn't arousing enough, her dripping cunt seems to be attracting your [$ desc('cock', todo("player.longestCock()"))] like a magnet.  Wait... she doesn't have a dick?

Awkwardly, you gently tap your right neighbor's shoulder, trying not to focus on his towering shaft too much, and whisper your question, "*Why do we all have cocks but not her?*"

The creature replies, in the same tone, "*She's the referee.  She will explain the rules to new people, don't worry.*"

The alluring demoness places herself at the center of the circle and starts speaking in a loud, clear voice, "*Welcome to this new masturbating session!  Because I see some unfamiliar faces, some people here may be new; I will restate the rules.  Please do comply with them or we will have to disqualify you.*"

"*When I say READY, everyone will grab hold of the dick on your right.  You must grab one and only one dick.  If your right neighbor happens to own multiple cocks, you must grab the longest one.  Players with more than one dick in their right hand will be disqualified.*"

"*When I say GO, everyone will start stroking the cock they have in hand until it cums.  Do NOT abandon this cock.  You may stroke it in any way you like, but you must only ever use your right hand.  The usage of other hands, tentacles, mouths, nipples, or genitalia to perform any kind of auxiliary stimulation is strictly forbidden.  Players stimulating cocks in illegal ways will be disqualified.*"  You hear some muffled chuckles.  Apparently some players aren't averse to further 'stimulation', even at the cost of cheating.

The succubus carries on, "*You must stand your ground.  Use your left hand to hold your left partner if you feel your dick is being pulled a little too far.  Otherwise, you are not allowed to disrupt your left neighbor's cock-stroking.  People preventing their cock from being caressed will be disqualified.*"

"*A cock is considered to be cumming when the first drop of semen comes out.  Pre-cum doesn't count.  You will all be assigned a number.  Whenever a dick cums, you must shout your number followed by SCORING if the cumming dick is your right neighbor's or CUMMING if it's your own.  The winner is the player cumming last, and the loser is the player cumming first.  The orgasm order will be recorded for the second part of the session.  Player announcing a false positive will be disqualified.*"

"*Once everyone has come, the loser will place himself at the center of the circle, bending over, buttocks exposed.  The player who came second will place himself right behind him in fucking position, the player who came third will place himself behind him, and so on.  The winner will place himself behind everyone else.  He will give the first thrust and everyone will follow.  The winner dictates the thrusting pace.  I strongly advise you to respect the fucking rhythm.  Do you studs understand?*"

Everyone nods in agreement, hands and genitalia quivering in excitement.  [if ((player.cor > 66))]Sounds fun![else]By gods, what are you doing here?[/if]

Do you stay?[else]"*Welcome back.  Please undress yourself in the backroom and wait with the others in the main room.*"

You do as you are told, quickly removing your [armor] and placing your naked self in the main room, waiting in circle with the others.  You have a pleasant and casual chat with other people, trying to recognize some faces.  You try your best to place yourself between people you don't know yet, in order to feel varied pleasures from one time to the next.  After a few minutes during which [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] stands fully erect at the sight of so many naked people, the sexy referee walks in, naked as usual.

"*Alright.  Welcome everyone; I see no new faces here, so I'll assume everyone knows the rules and we'll directly proceed to the masturbatory game, which I am sure you are all eager to play.  Remember: using alternative methods of stimulation is NOT allowed.  Do you studs understand?*"

Everyone nods in agreement, hands and genitalia quivering in excitement.[if ((player.cor > 66))]  You look forward to this new masturbating session.[/if][do goto fap_arena.fap_arena_page_ii][/if][/if]

<<<SCENE>>>
---
id: "fap_arena.fap_arena_page_ii"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: []
next: "@ext:createCallBackFunction(fapResults, cval)"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:89"
todo: 4
---
[do flag FAP_ARENA_SESSIONS += 1]"*READY!*"

[if ((player.cor > 66))]You eagerly seize the rod on your right side; squeezing it a bit in impatience.  A  little tingle alerts you to your left neighbor grabbing [$ todo("oMultiCockDesc()")] with an expert hand.  Everyone around you quickly grabs hold of the nearest cock on their right side.  Some of them are trembling because of the induced stress and arousal.

[else][if ((player.cor > 33))]You nervously grab hold of the rod on your right side.  In your stress, you can't help but give it a little squeeze.  You tremble as your left neighbor grabs [$ todo("oMultiCockDesc()")] with an expert hand.  Most people are as nervous as you, their whole naked body trembling in stress.

[else]You hesitantly pick the rod on your right side with an awkward hand.  You nearly let it go because you're so nervous, and its owner smiles: you're obviously not very experienced with dicks.  You can't help but start as your left neighbor grabs [$ todo("oMultiCockDesc()")] with an unsettling expertise.  Other players are also nervous, but none as much as you.  The sight of all these trembling dicks makes you shiver.

[/if][/if]You firmly settle your [legs] on the ground, bracing yourself to the imminent handjob you're going to receive, and the one you're going to give.  Your old warrior reflexes start kicking in and you ease your grasp on the cock in your right hand and start calming yourself.  You feel ready when - "*GO!*"

You instantly wince a little as the hand holding your [$ desc('cock', todo("player.longestCock()"))] starts rocking up and down energetically.  By the gods, he's good at this, whatever he is.  You suddenly remember your own hand has a job to do and you proceed to rub the shaft on your right, slowly at first and gaining more and more pace as you get more confident.  Soon you're furiously stroking it, trying to match your left partner's rhythm in intensity.  Since there wasn't any handjob stamina contest organized in Ingam, you're fairly inexperienced at this and try to imitate your left partner as best as you can, using the pleasure he's inflicting on you as a suggestion for how to treat your own victim.  You rub the sensitive points, you tickle the urethra and give gentle squeezes with your palm as your hand slowly works its way up and down the massive cock it's stroking.  Your best effort, however, goes into ignoring the hand expertly working your own [$ desc('cock', todo("player.longestCock()"))], massaging it viciously in order to pump the semen up in your urethra.  Your erection gets bigger, if that is even possible; but you manage to hold off the incoming orgasm.

You continue stroking the pecker vigorously while trying to ignore the handjob your own [$ desc('cock', todo("player.longestCock()"))] is getting, and your efforts are rewarded: soon pre-cum starts dribbling from the tip of the tool you're jerking off, and your hand proceeds to smear that cock in its own juice; you notice it grows slightly bigger.  There is a profound silence in the tent; you only hear a few soft thuds resulting from dick skin being stretched: FAP FAP FAP FAP FAP FAP FAP FAP...  Occasionally a player will break the silence as their lips let a loud, pleasure-filled moan.

The pace accelerates more and more; in fear of losing, everyone's handjobs become rougher and rougher, each player hoping that they will make their right partner climax before thy themselves succumb.  Everyone looks deeply concentrated, trying to betray as little as possible of their current tension, raging inside when a muffled moan finds its way through their lips.  How long have you been here, handling a stranger's cock?  You don't know, but the session seems to be coming to an end: almost everyone's dong is now flowing with pre-cum, and the faint jerking sounds are gradually replaced with squelching and slicking noises.  There are [if (hasVagina())]other [/if]dick-girls in that room: cute face, jiggling breasts, curvy body, squeezable hips; they would almost look like normal females if it weren't for that huge pre-cum-spilling, protruding cock.  They seem as deep in concentration as the others, the only difference being their feminine fluids spilling freely from their wet cunts and the occasional girlish moans that escape their lips.  The warm, musky smell of male genitalia starts impregnating the whole room as the temperature rises higher and higher and you find yourself all the more aroused.  You close your eyes in order to stop torturing yourself with the sight of hot, horny, naked bodies. You don't know if you will be able to hold on much longer.

<<<SCENE>>>
---
id: "fap_arena.fap_results"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:153"
todo: 11
---
[if ((3 == 3))]You try to focus as much as possible on your right arm and the cum-tube it's holding, but the raw sensations are starting to prove too much for your needy [$ desc('cock', todo("player.longestCock()"))], and your arm is starting to tire.  You helplessly feel your [$ desc('cock', todo("player.longestCock()"))] twitching on its own as pressure builds down your urethra.  You try to count to ten in order to clarify your mind but the hand holding your [$ desc('cock', todo("player.longestCock()"))] doesn't allow you such leisure.  Every time you try to hold a coherent thought, the hand twists your [$ desc('cock', todo("player.longestCock()"))] in a rough way, sending jolts of pleasure and pain across your whole body.  Gods, it's too much.  Your rod is... you won't be able to... that's it, you can feel it.  It's too late. The flow of semen is gathering in your balls, slowly at first, but you know you don't have time.  In a desperate attempt not to lose, you ferociously rub the shaft in your own hand, faster and faster as you feel your seed starting its way up your urethra. No! This can't be! You rub the pecker wolfishly, paying special attention to the tip and pumping as much pre-cum outside as physically possible.  For a moment, you think you're going to win, for the dick's owner lets out a very loud moan and starts shuddering, victim of your eager ministrations.  You almost feel the liquid seed flowing through the cock veins; then, in a supreme effort of constriction, your right partner manages to hold off that flow.  He won't orgasm this time.  You have lost.

But it doesn't matter now.  None of it matters, as your own [$ desc('cock', todo("player.longestCock()"))] is about to release a flood of its own.  After a whole orgasm self-denying session, you feel like your bones are melting and your body is ascending to heaven as you reach your peak and your [$ desc('cock', todo("player.longestCock()"))] starts shooting an [if ((cumQ() > 1000))]unholy[else][if ((cumQ() >= 500))]enormous[else]appreciable[/if][/if] rope of the creamiest, whitest liquid you've ever produced.[if ((cockTotal() > 1))]  Several more gouts follow suit from the unstimulated dickflesh dangling from your groin.[/if]  Your whole body shivers, clenches and relaxes several times as you completely lose control of your muscles, your mind only focusing on the cum cannon located between your legs.

Your left partner is very professional.  At the very moment your [$ desc('cock', todo("player.longestCock()"))] starts shooting its goo, your cock-milker yells in a thundering voice: "*NUMBER [$ ((roll("fap_arena.fap_results#1:0", 50) + 5) - 1)] SCORING!*"  For a moment, lost in your pleasure, you pay little attention to the world outside of your [$ desc('cock', todo("player.longestCock()"))].  Then you remember the game and shout in a whorish, pleasure-filled voice: "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] CUMMING!*"[if (hasVagina())]  Your thighs tense a few seconds before your [vag] squirts too, forming a [if ((wetness() >= 4))]large puddle[else][if ((wetness() >= 2))]puddle[else]smear[/if][/if] of girl-jizz on the floor.[/if][if ((biggestLactation() > 1.5))]  Your [allbreasts] also release a milky flood of their own, the soft feeling of cream teasing your nipple only prolonging your orgasm.[/if]

The cute referee nods in acknowledgement.  Her eyes seem to be filled with longing for your cum-spilling [cocks], and you know she'd eagerly finish you off if it weren't for her professionalism.

[if ((roll("fap_arena.fap_results#1:1", 2) == 0))]As soon as your semen starts flying up in the air, you feel pressure being released in your hand.  Exhausted by your ministrations and now that he doesn't have to fear losing anymore, your right neighbor also starts cumming, blowing his load toward the referee.  She fails to dodge the shot but nods when you angrily yell: "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] SCORING!*", almost immediately followed by "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]1 CUMMING!*" from your neighbor.  Annoyed that he profited from your lack of stamina and came just after you, you give his member a raging twist for good measure. It makes him scream in pain and pleasure and spills cum all the more abundantly.

[else]You remember you still have to make your right partner cum.  Now that you've lost, you don't care about being disqualified and you twist your partner's cock ragingly, fondling, cupping his balls, occasionally giving them a nice squeeze for good measure.  Your partner's cock starts twitching in indignation but it soon releases a milky torrent of semen.  Angry at your own lack of stamina, you yell, "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] SCORING!*", almost immediately followed by "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]1 CUMMING!*"  You keep twisting that pecker until you're absolutely positive that you've milked every drop of seed out of it.  Your hand is drenched in sexual juices, but you don't care.

[/if]Quite satisfied, your left partner decides to stop torturing himself; he must have had a rough handjob too.  You watch in amazement as his enormous shaft starts shooting globs of sticky goo, aiming at the referee with an expert's precision.  He grins lewdly and yells: "*NUMBER [$ ((roll("fap_arena.fap_results#1:0", 50) + 5) - 1)] CUMMING!*"

Soon everyone else starts blowing their own loads, shouting their number.  You hear the pleasure-filled moans of a dozen of people giving in to their bodies, only arousing you more and increasing your cum-flow.  The referee records the results and writes them down on a little notepad but she has a hard time keeping it free of white stains because all players seem to be aiming their cumshots at her.  Players are moaning whorishly and louder than ever.  The whole room seems to be detonating as dozens of horny bodies release their powerful orgasms in an apotheosis of lust.  In a few minutes the entire room is filled with trails of cum, everyone being too eager to shoot their load after this fever of orgasm denial.

[else][if ((3 == 2))]For what seems like hours you try to hold on, resisting wave after wave of unbearable pleasure in your crotch.  Nevertheless, you feel your stamina gradually depleting; each orgasm is harder to deny.  You know you won't be able to hold on much longer, but you muster up your courage and count to ten in your head.  Surely someone will cum before you... they better do it now because your mind is about to collapse and you will no longer be able to control your body.  Gods, it feels too good.  That stroking, teasing hand is torturing you in a delicious way, but you keep denying the pleasure.  You have to.  It's so rough, so...

Your thoughts are suddenly interrupted.

Someone in the circle yells, "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] CUMMING!*", immediately followed by another voice yelling even louder, "*NUMBER [$ ((roll("fap_arena.fap_results#1:0", 50) + 5) - 1)] SCORING!*"

Indeed, a player's cock has given up the stamina contest and sprays spunk all around in a hot creamy torrent.  That's one mighty cum-shot, you think in admiration.  Almost immediately after that, several players give up too and start shouting while shooting their own goo.

Your right partner suddenly shouts in a high-pitched voice, "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]5 CUMMING!*"; you immediately understand and shout "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]4 SCORING!*" in response.  You can feel the pressure releasing in the cock your hand is holding, the fluid being sprayed all around by the perverted pump.

A vicious yank on your own [$ desc('cock', todo("player.longestCock()"))] reminds you that you also need to comply to your own genitals' needs.  Unhindered by the fear of losing, you completely give up to your orgasm and sigh in utter satisfaction and relief as you release one of the most abundant cumshots you've ever had.  Lost in your orgasm, you carelessly [if ((cumQ() >= 1000))]soak[else][if ((cumQ() >= 500))]pollute[else]wet[/if][/if] the floor with your sexual juices and yell in a whorish voice, "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]4 CUMMING!*"; you're almost immediately followed by the scoring announcement from your left neighbor.  With a half-closed eye you notice the referee nodding in acknowledgement and you point your [$ desc('cock', todo("player.longestCock()"))] at her, trying to soak her too.  She hardly dodges it and some lands on her arms, but she doesn't seem to notice.[if (hasVagina())]  Your thighs tense a few seconds before your [vag] squirts too, forming a [if ((wetness() >= 4))]large puddle[else][if ((wetness() >= 2))]puddle[else]smear[/if][/if] of girl-jizz on the floor.[/if][if ((biggestLactation() > 1.5))]  Your [allbreasts] also release a milky flood of their own, the soft feeling of cream teasing your nipple only prolonging your orgasm.[/if]

Quite satisfied, your left partner decides to stop torturing himself; he must have had a rough handjob too.  You watch in amazement as his cum-tube starts shooting globs of sticky goo, aiming at the referee with an expert's precision. He grins lewdly and yells: "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]3 CUMMING!*"

Soon everyone else starts blowing their own loads, shouting their number.  You hear the pleasure-filled moans of a dozen of people giving in to their bodies, only arousing you more and increasing your cum-flow.  The referee records the results and writes them down on a little notepad but she has a hard time keeping it free of white stains because all players seem to be aiming their cumshots at her.  Players are moaning whorishly and louder than ever.  The whole room seems to be detonating as dozens of horny bodies release their powerful orgasms in an apotheosis of lust.  In a few minutes the entire room is filled with trails of spooge, everyone being too eager to shoot their load after this fever of orgasm denial.

[else]For what seems hours you try to hold on, resisting wave after wave of unbearable pleasure in your crotch.  Nevertheless, you feel your stamina gradually depleting; each orgasm is harder to deny.  You know you won't be able to hold on much longer, but you muster up your courage and count to ten in your head.  You must win.  All these efforts can't have been in vain.  Surely someone will cum before you... and someone else, and someone else.  They better do it soon though.  You don't know how long you will be able to control your body.  Gods, it feels too good.  That stroking, teasing hand is torturing you in a delicious way, but you keep denying the pleasure.  You have to.  It's so rough, so...

Your thoughts are suddenly interrupted.

Your right partner shouts in a high-pitched voice: "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]1 CUMMING!*"  You immediately understand and shout "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] SCORING!*" in response.

Indeed, you can feel the pressure releasing in the cock your hand is holding, the fluid being sprayed all around in a hot creamy torrent.  That's one mighty cumshot, you think in admiration.  Almost immediately after that, several players give up too and start shouting while shooting their own goo.

Someone in the circle yells "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]7 CUMMING!*" immediately followed by another voice yelling even louder "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)]6 SCORING!*"

A vicious yank on your own [$ desc('cock', todo("player.longestCock()"))] reminds you that you also need to comply to your genitals' need. In a supreme effort of strength of will, you resist.  You can't allow yourself to give up now that you've an opportunity to win.  You clench your teeth and keep ignoring the treatment your [$ desc('cock', todo("player.longestCock()"))] is undergoing.

Tortured, your left partner decides to stop teasing himself; he must have had a rough handjob too.  You watch in amazement as his cum-tube starts shooting globs of sticky goo, aiming at the referee with an expert's precision.  He grins lewdly and yells: "*NUMBER [$ ((roll("fap_arena.fap_results#1:0", 50) + 5) - 1)] CUMMING!*"

Soon everyone else starts blowing their own loads, shouting their number.  You hear the pleasure-filled moans of a dozen of people giving in to their bodies, only arousing you more and increasing your cum-flow.  The referee records the results and writes them down on a little notepad but she has a hard time keeping it free of white stains because all players seem to be aiming their cumshots at her.  Players are moaning whorishly and louder than ever.  The whole room seems to be detonating as dozens of horny bodies release their powerful orgasms in an apotheosis of lust.  In a few minutes the entire room is filled with trails of spooge, everyone being too eager to shoot their cum-load after this fever of orgasm denial.

You mentally keep track of all the people still in play.  They are fewer and fewer.  You just have to hold on a little longer.  Four... three... two... that's it.  You made it.  Phew, you have won just in time, your [$ desc('cock', todo("player.longestCock()"))] was starting to twitch on its own.  Unhindered by the fear of losing, you completely give up to your orgasm and sigh in utter satisfaction and relief as you release one of the most abundant cumshots you've ever had.  Lost in climax, you carelessly [if ((cumQ() >= 1000))]soak[else][if ((cumQ() >= 500))]pollute[else]wet[/if][/if] the floor with your sexual juices and yell in a whorish voice: "*NUMBER [$ (roll("fap_arena.fap_results#1:0", 50) + 5)] CUMMING!*"  With a half-closed eye you notice the referee nodding in acknowledgement and you point your [$ desc('cock', todo("player.longestCock()"))] at her, trying to soak her too.  She hardly dodges it and some lands on her arms, but she doesn't seem to notice.[if (hasVagina())]  Your thighs tense a few seconds before your [vag] squirts too, forming a [if ((wetness() >= 4))]large puddle[else][if ((wetness() >= 2))]puddle[else]smear[/if][/if] of girl-jizz on the floor.[/if][if ((biggestLactation() > 1.5))]  Your [allbreasts] also release a milky flood of their own, the soft feeling of cream teasing your nipple only prolonging your orgasm.

[/if][/if][/if]You pant and relax, exhausted.  Your right arm is cramped and your [$ desc('cock', todo("player.longestCock()"))] is sore.  People around you look similarly tired and are slowly recovering from this rough collective dick-stroking session.  Someone gently taps your shoulder.  It is your left neighbor: "*Well played. I didn't expect you would be so... resistant.  Few players last that long with me, because their rods generally don't endure my handjobs.*"  He proceeds to shake hands; both you are smeared with pre-cum and various cock juices, but you don't care.  You smile and thank him for the good game and the orgasm.  It comes as something of a relief that everyone seems to show good sportsmanship.  Everyone is congratulating each other; various comments reach your ears about the game they just had and how well their opponents did.  Your right partner stands before you.  "*Whoa, you sure know how to give a handjob!  That was amazing, and you know what?  I don't care if I haven't won!*"  You tell him that you're glad that he enjoyed your efforts.  Everyone is now laughing and chatting casually, as if their still erect cocks weren't dripping semen and they weren't busy giving furious handjobs a few minutes ago.  [if ((flag.FAP_ARENA_RULES_EXPLAINED == 1))]You stand here, a little lost, wondering what will happen next.[else]You join them, congratulating some on the strength of their stroke, and commenting on the various aspects of the fapping game you've just had.

[/if]The referee, who had been busy cleaning herself up from all the spunk in a backroom, suddenly storms out and plants herself at the center of the circle, her nude red body trembling and shivering in arousal.  "*Alright, everybody in a single line!  It's time for your butt-fuck reward.*"

You jolt in surprise as everyone stops talking altogether and yells in a single, thundering, thrumming voice, "*BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!*"  It never seems to end.

[if ((player.cor < 50))]You find yourself yelling with them, astounded by everyone's enthusiasm and eagerness to be fucked in the ass, even after this rough masturbating session.  You wish you weren't so blindly following others, but they are so hypnotizing, their hard glistening cocks pointing at the air as they keep shouting over and over again, "*BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!*"  [else]Your body tenses and [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] hardens at the perspective of a collective anal orgy.  You yell in lust like a minotaur in rut, "*BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!  BUTT-FUCK!*" along with the others.  [/if]As they shout rhythmically, they start forming a straight line, their position in the line reflecting their rating.

[if ((3 <= 1))]Since you're the winner, you walk to the tail of the butt-fuck train, enjoying your prize.  [else][if ((3 <= 2))]You place yourself between two horny bodies.  The lust and confusion have obscured your senses and all you see is a rock-hard dick and a gaping anus, both waiting for you to play with.  [else]You meekly place yourself at the end of the butt-fuck wagon, knowing you'll have to endure the thrusts of everyone else.  In your shame and lust, all you can see is a member of enormous size, trembling in arousal, waiting to lodge between your ass-cheeks.  With [if ((player.cor < 50))]a whorish smile[else]apprehension[/if], you place yourself in front of the creature with the large cock.  It grinds against your back in impatience.  [/if][/if]You ready yourself up as everyone puts themselves into a proper butt-fucking position, cocks pointing to anuses.

The referee shouts, "*LET THE BUTT-FUCK TRAIN BEGIN!*"

[if ((3 <= 1))]You can't believe you will get to fuck a whole train's worth of anuses and cocks.  This seems so unreal...  nevertheless, the tension and the scent of cum prove too much for you, and you give in to your lust.  [if ((roll("fap_arena.fap_results#1:2", 2) == 0))]You eagerly grab the luxurious, gelatinous butt cheeks in front of you.  You notice a pussy underneath that fine ass, freely spilling sexual juices.  If the compelling order wasn't resonating deep in your mind, you would easily lose yourself in the herm's glorious depths. Nevertheless, your [$ desc('cock', todo("player.longestCock()"))] remembers its job and starts pushing its way between these tender orbs, then into the herm's tight anus.

[else]You eagerly grab the firm, muscular ass cheeks in front of you, probably belonging to some vigorous male.  You grind your [$ desc('cock', todo("player.longestCock()"))] against his back and it automatically starts spilling pre-cum; as soon as the seminal liquid trickles down his shapely butt, you can feel his body tensing, as if his lust reached a new level.  Nevertheless, your [$ desc('cock', todo("player.longestCock()"))] remembers its job and starts pushing its way between these gorgeous buttocks, then into the man's tight anus.

[/if]It lodges here comfortably for a few seconds, and then you remember you're the one initiating the butt-fucking train; so you quickly get down to business and give your dong an almighty thrust.  As soon as you start pushing, your sodomite partner grips [if ((1 == 1))]his[else]her[/if] own partner's butt and thrusts too under the pressure, who does the same to the one following, etc..  The last one is actually pushed face down onto the floor, but her butt bumps against the cum-tube fucking her, making the cock's owner bump in response, and it all propagates back to your own dick; you gasp in pleasure as the ass holding your [$ desc('cock', todo("player.longestCock()"))] clenches all the more as it bumps against your thighs, and decide to give another thrust, and another, and another.  It is hard, laborious, and slow, but your [$ desc('cock', todo("player.longestCock()"))] is rewarded beyond imagination: it feels like a gentle tingle every time a butt bumps into someone's ass.  It is like a giant anal wave coming and going through people's cocks, and you're the one riding the wave.  Soon people in the fuck train let out whorish moans, often interrupted when the wave hits them, before moaning all the more loudly afterwards.  Although you are not getting your [asshole] pounded like everyone else, you know you won't be able to keep up with such a crazy butt-fucking pace for long.  The ass you're fucking is almost moving on its own, jerking back and forth at each thrust, nearly beyond your control.  You know you're supposed to lead the whole fuck train, but the raw feelings are too much.  Every time you try to ease yourself into fucking that ass in a more comfortable way, it grinds against your thighs, driving your [$ desc('cock', todo("player.longestCock()"))] crazy and crushing any attempt at coherent thought.  You decide to give up and let your [$ desc('cock', todo("player.longestCock()"))] do the job itself.  Pleasure rises as you pound this ass relentlessly, making its owner join the chorus of moaning sounds.

[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]You suddenly remember your tentacle-cock isn't getting love. The poor squirming thing is trembling in arousal and you decide it should also take part in the collective butt-fuck; you don't care whether it's cheating or not; after all, the butt-fuck has already begun.  Besides, the referee is too busy touching herself to notice anything.  Fortunately your tentacle dick is long and flexible enough to be guided toward some hole to fuck; you proceed to snake your tentacle dong around, looking for some vagina.  After a few seconds of unsuccessful searching, groping muscled butts with your nodules but finding no hole that's already filled by some ramming cock, your ropy member finally locates a gaping, fluid-dripping vagina.  You've found a herm!  Her slick fuck-hole is oozing due to the unholy embrace of flesh her pucker and her shaft are already getting, and you have no trouble sliding a few inches inside with expert guidance.  The brutal and unexpected secondary intrusion makes her moan instantly.  You welcome this new burst of pleasure and start jamming your tentacle pecker back and forth in the herm's vagina, all the while [if ((3 <= 2))]fucking your partner's anus[/if][if ((3 == 2))] and[/if][if ((3 >= 2))] being fucked from behind[/if].

[if ((3 <= 2))]Needless to say, this interference creates a general disruption in the whole butt-fuck wave.  The whole train of peckers and puckers starts moving irregularly, grinding against your [$ desc('cock', todo("player.longestCock()"))] at the most unexpected moments, and the pleasure you're getting from your extra tentacle cock doesn't help.  Everyone's butt and dick is affected to some extent; everyone's pleasure is increased because of your audacious initiative, and loud, reluctant moans are heard.[if ((3 == 1))]  Such raw power, fucking two people at the same time, and one from so far away...  You're basically fucking a wagon of people twice.  The enormity of the act makes you laugh, adding to your pleasure-induced confusion.[else]  Your resistance is quickly fading because of the triple fuck and the mix of feelings combining to provide the richest, dirtiest orgasm; but you feel consoled in knowing the herm girl you're fucking is completely lost.[/if]Receiving cock and pleasure from both holes, the dick-girl's body is wildly thrashing from one side to another, grinding against your tentacled shaft and screaming in ecstasy as she abandons herself to the rough sensations assaulting her mind.  The mental image of her plump rump jiggling so obscenely from behind as well as the slimy sensation of feminine fluids freely spilling from her abused baby-maker make you thrust faster and deeper into her, as if to punish her - or reward her? - for arousing you so much.  She will probably cum soon, and so will you.

[else]This is such an awkward position, moving your tentacle-cock backwards and blindly penetrating some herm girl you don't see.  But at least it's fair game; why should you be the only one on the receiving end?  You firmly lodge your sleek intruder inside the girl's love tunnel and start pushing, thrusting harder and deeper every time the butt-fuck wagon hits your [ass], as if you wanted to punish her for being part of your own rough penetration, and transmit some of the pure anal-induced energy from thirty people's cock-thrusts to her... you aren't disappointed.  As soon as your tentacle-cock starts rocking in and out of the herm's moist pussy, she lets out a huge, obscenely whorish scream of pleasure.  She waggles from one side to another and accelerates her butt-fucking and hole-filling pace, unable to control her sensations.  This disrupts the whole butt-fucking train, and everyone's ass and cock is affected to some extent; everyone's pleasure is increased because of your audacious looping retro-fuck initiative, and other loud, reluctant moans are heard.  You can't help but join them in this unholy orgy of hole-penetration.  The herm's repeated, irregular screams are covering everyone else's though, and the abundant flow of girl-squirt and pre-cum leaking out of your connected genitals tells you much about both your states of arousal.  It won't be long before you both come.

[/if][/if]You eventually reach your final peak and start unloading a glorious load, flooding your partner's colon.  As baby-batter freely flows out of your urethra, you let an orgasming scream of your own, ferociously gripping the bountiful ass-cheeks within your grasp, digging your fingers in the soft skin.  You cum, cum and cum, your shaft vibrating on its own in your partner's anus; at the same time, other people in the butt-fuck train start coming too, and everyone's body tenses and clenches as if they wanted to milk every ounce of seed available into their butts.[if (((cockTotal() > 2) || (!(todo("tentacleFapCum()")) && (cockTotal() > 1))))][if (((cockTotal() > 3) || (!(todo("tentacleFapCum()")) && (cockTotal() > 2))))]  Your other cocks also spill [/if][if (((todo("tentacleFapCum()") && (cockTotal() == 3)) || ((cockTotal() == 2) && !(todo("tentacleFapCum()")))))]  Your other cock also spills [/if]a [if ((cumQ() > 1000))]mighty[else][if ((cumQ() > 500))]large[else]good[/if][/if] spray of [if (((cockTotal() > 3) || (!(todo("tentacleFapCum()")) && (cockTotal() > 2))))]their [else]its [/if]own, unhindered by the tight colon holding your first [$ desc('cock', todo("player.longestCock()"))].[/if][if (hasVagina())]  Your feminine part squirts a [if ((wetness() >= 5))]titanic[else][if ((wetness() >= 3))]massive[else]nice[/if][/if] load of girl-cum too, as if to compete with its male counterpart.[/if]

Wincing in pain and pleasure mixed, your [$ desc('cock', todo("player.longestCock()"))] lets out one ultimate spurt of goo before resting, deeply buried into your partner's ass.  You fall over, making the whole chain fall to rest by domino effect.  After this torrid anal session, the butt-fuck train has exhausted its fuel.

[else][if ((3 == 2))]You almost instantly feel firm arms groping your [butt] and the tip of an erect dick knocking at the door of your colon.  It slowly massages your rectum, and you can't help but giggle a bit as you feel a tingle of pleasure passing through your body.

[if ((roll("fap_arena.fap_results#4:3", 2) == 0))]You eagerly grab the luxurious, gelatinous butt cheeks in front of you.  You notice a pussy underneath that fine ass, freely spilling sexual juices.  If the compelling order weren't resonating deep in your mind, you would easily lose yourself in the herm's glorious depths.  Nevertheless, your [$ desc('cock', todo("player.longestCock()"))] remembers its job and starts pushing its way between these tender orbs, then into the herm's tight anus.

[else]You eagerly grab the firm, muscular ass cheeks in front of you, probably belonging to some vigorous male.  You grind your [$ desc('cock', todo("player.longestCock()"))] against his back and it automatically starts spilling pre-cum; as soon as the seminal liquid trickles down his shapely butt, you can feel his body tensing, as if his lust reached a new level.  Nevertheless, your [$ desc('cock', todo("player.longestCock()"))] remembers its job and starts pushing its way between these gorgeous buttocks, then into the man's tight anus.

[/if]You suddenly hear a muffled moan from behind.  Someone is probably being fucked at the back of the train.  You brace yourself for the imminent anal penetration... and here it comes.  The dong is projected at full force into your [butt] then all the way inside your colon; you're protected only by the copious glaze of pre-cum its bearer had been applying.[do fx buttChange((5 + roll("fap_arena.fap_results#4:4", 15)), true, true, false)]  Instinctively, you reach for the butt awaiting your [$ desc('cock', todo("player.longestCock()"))] and push as if your life depended on it.  You notice how your sodomite partner does the same to the ass in front of him, and so on.  Eventually the last one is pushed face down onto the floor, but her butt bumps against the dong fucking her, making the cock's owner bump in response, and it all propagates back to your own pecker; you wince in pleasure as your asshole impales itself further on the turgescent member behind you.  You are pushed and pulled rhythmically, your throbbing member and the one fucking you serving both as vectors in this slow wave of anal pleasure.  Unable to keep control of your thrusts, you let go of your body, enjoying the feeling of being shoved in both directions, each motion bringing either a jolt of pleasure in your crotch or your [butt].  You are being slowly overwhelmed by the delicious tightness of the butt you're fucking as well as the fat piece of meat pounding your own.  The raw feelings eventually prove too much for your horny body, and you jerk your head back and moan like a whore, waiting for the incoming orgasm.

[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]You suddenly remember your tentacle-cock isn't getting love. The poor squirming thing is trembling in arousal and you decide it should also take part in the collective butt-fuck; you don't care whether it's cheating or not; after all, the butt-fuck has already begun.  Besides, the referee is too busy touching herself to notice anything.  Fortunately your tentacle dick is long and flexible enough to be guided toward some hole to fuck; you proceed to snake your tentacle dong around, looking for some vagina.  After a few seconds of unsuccessful searching, groping muscled butts with your nodules but finding no hole that's already filled by some ramming cock, your ropy member finally locates a gaping, fluid-dripping vagina.  You've found a herm!  Her slick fuck-hole is oozing due to the unholy embrace of flesh her pucker and her shaft are already getting, and you have no trouble sliding a few inches inside with expert guidance.  The brutal and unexpected secondary intrusion makes her moan instantly.  You welcome this new burst of pleasure and start jamming your tentacle pecker back and forth in the herm's vagina, all the while [if ((3 <= 2))]fucking your partner's anus[/if][if ((3 == 2))] and[/if][if ((3 >= 2))] being fucked from behind[/if].

[if ((3 <= 2))]Needless to say, this interference creates a general disruption in the whole butt-fuck wave.  The whole train of peckers and puckers starts moving irregularly, grinding against your [$ desc('cock', todo("player.longestCock()"))] at the most unexpected moments, and the pleasure you're getting from your extra tentacle cock doesn't help.  Everyone's butt and dick is affected to some extent; everyone's pleasure is increased because of your audacious initiative, and loud, reluctant moans are heard.[if ((3 == 1))]  Such raw power, fucking two people at the same time, and one from so far away...  You're basically fucking a wagon of people twice.  The enormity of the act makes you laugh, adding to your pleasure-induced confusion.[else]  Your resistance is quickly fading because of the triple fuck and the mix of feelings combining to provide the richest, dirtiest orgasm; but you feel consoled in knowing the herm girl you're fucking is completely lost.[/if]Receiving cock and pleasure from both holes, the dick-girl's body is wildly thrashing from one side to another, grinding against your tentacled shaft and screaming in ecstasy as she abandons herself to the rough sensations assaulting her mind.  The mental image of her plump rump jiggling so obscenely from behind as well as the slimy sensation of feminine fluids freely spilling from her abused baby-maker make you thrust faster and deeper into her, as if to punish her - or reward her? - for arousing you so much.  She will probably cum soon, and so will you.

[else]This is such an awkward position, moving your tentacle-cock backwards and blindly penetrating some herm girl you don't see.  But at least it's fair game; why should you be the only one on the receiving end?  You firmly lodge your sleek intruder inside the girl's love tunnel and start pushing, thrusting harder and deeper every time the butt-fuck wagon hits your [ass], as if you wanted to punish her for being part of your own rough penetration, and transmit some of the pure anal-induced energy from thirty people's cock-thrusts to her... you aren't disappointed.  As soon as your tentacle-cock starts rocking in and out of the herm's moist pussy, she lets out a huge, obscenely whorish scream of pleasure.  She waggles from one side to another and accelerates her butt-fucking and hole-filling pace, unable to control her sensations.  This disrupts the whole butt-fucking train, and everyone's ass and cock is affected to some extent; everyone's pleasure is increased because of your audacious looping retro-fuck initiative, and other loud, reluctant moans are heard.  You can't help but join them in this unholy orgy of hole-penetration.  The herm's repeated, irregular screams are covering everyone else's though, and the abundant flow of girl-squirt and pre-cum leaking out of your connected genitals tells you much about both your states of arousal.  It won't be long before you both come.

[/if][/if]A pressure builds at your crotch as a milky torrent of seed finds its way into your urethra, down your sodomite partner's colon.  Almost simultaneously, you feel an equally thick spray of spooge being released inside your own [butt]. At the peak of your orgasm, you are unable to think of anything but the steady flow of jism coming in and out of you.[if (((cockTotal() > 2) || (!(todo("tentacleFapCum()")) && (cockTotal() > 1))))][if (((cockTotal() > 3) || (!(todo("tentacleFapCum()")) && (cockTotal() > 2))))]  Your other cocks also spill [/if][if (((todo("tentacleFapCum()") && (cockTotal() == 3)) || ((cockTotal() == 2) && !(todo("tentacleFapCum()")))))]  Your other cock also spills [/if]a [if ((cumQ() > 1000))]mighty[else][if ((cumQ() > 500))]large[else]good[/if][/if] spray of [if (((cockTotal() > 3) || (!(todo("tentacleFapCum()")) && (cockTotal() > 2))))]their [else]its [/if]own, unhindered by the tight colon holding your first [$ desc('cock', todo("player.longestCock()"))].[/if][if (hasVagina())]  Your feminine part squirts a [if ((wetness() >= 5))]titanic[else][if ((wetness() >= 3))]massive[else]nice[/if][/if] load of girl-cum too, as if to compete with its male counterpart.[/if]

Finally the strength of all the ejaculations is starting to ebb, as well as your fading orgasm.  Wincing in pain and pleasure mixed, your [$ desc('cock', todo("player.longestCock()"))] lets out an ultimate spurt of goo before resting, deeply buried into your partner's ass.  You fall over, making everyone after fall too by domino effect.  As you slowly doze off, you have a special thought about the still semi-erect cock being lodged in your [butt].  That wagon of butts and dicks... it felt so right, so powerful, so... connected.

[else]You almost instantly feel firm arms groping your [butt] and the tip of an erect dick knocking at the door of your colon.  It slowly massages your rectum, and you can't help but giggle a bit as you feel a tingle of pleasure passing through your body.  You prepare yourself for the crazy butt-fuck train, with you being at the end of it.

You suddenly hear a muffled moan from behind. Someone is probably being penetrated at the back of the train.  You brace yourself for the imminent anal-fucking... and here it comes.  The dong is projected at full force into your [butt] then all the way inside your colon; you're protected only by the copious glaze of pre-cum its bearer had been applying.[do fx buttChange((5 + roll("fap_arena.fap_results#7:5", 10)), true, true, false)]  You are pushed face down to the floor, bumping your ass against your anal partner's crotch, impaling it further on that fat erect meat.  Hands roughly dig their fingers into the soft flesh of your cheeks as their owner gives you another mad, uncontrolled thrust, an avatar of the train of lust behind him.  Probably the force of thirty people butt-fucking into him was too much for him to bear, so he passes it on to you.  But unlike him, you don't have an asshole to reach and bury your [$ desc('cock', todo("player.longestCock()"))] into, so you are smashed on the floor again, and again, and again.  It hurts, yet it feels so... powerful, so strong.  There is only one dong pounding your [ass], yet it feels like you're being ass-fucked by thirty people at once.  Propelled by the might of thirty thrusts, the huge shaft is tearing its way inside your poor [asshole] and, needless to say, being the end of this line is probably the hardest butt-fuck you'll ever have.

[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]You suddenly remember your tentacle-cock isn't getting love. The poor squirming thing is trembling in arousal and you decide it should also take part in the collective butt-fuck; you don't care whether it's cheating or not; after all, the butt-fuck has already begun.  Besides, the referee is too busy touching herself to notice anything.  Fortunately your tentacle dick is long and flexible enough to be guided toward some hole to fuck; you proceed to snake your tentacle dong around, looking for some vagina.  After a few seconds of unsuccessful searching, groping muscled butts with your nodules but finding no hole that's already filled by some ramming cock, your ropy member finally locates a gaping, fluid-dripping vagina.  You've found a herm!  Her slick fuck-hole is oozing due to the unholy embrace of flesh her pucker and her shaft are already getting, and you have no trouble sliding a few inches inside with expert guidance.  The brutal and unexpected secondary intrusion makes her moan instantly.  You welcome this new burst of pleasure and start jamming your tentacle pecker back and forth in the herm's vagina, all the while [if ((3 <= 2))]fucking your partner's anus[/if][if ((3 == 2))] and[/if][if ((3 >= 2))] being fucked from behind[/if].

[if ((3 <= 2))]Needless to say, this interference creates a general disruption in the whole butt-fuck wave.  The whole train of peckers and puckers starts moving irregularly, grinding against your [$ desc('cock', todo("player.longestCock()"))] at the most unexpected moments, and the pleasure you're getting from your extra tentacle cock doesn't help.  Everyone's butt and dick is affected to some extent; everyone's pleasure is increased because of your audacious initiative, and loud, reluctant moans are heard.[if ((3 == 1))]  Such raw power, fucking two people at the same time, and one from so far away...  You're basically fucking a wagon of people twice.  The enormity of the act makes you laugh, adding to your pleasure-induced confusion.[else]  Your resistance is quickly fading because of the triple fuck and the mix of feelings combining to provide the richest, dirtiest orgasm; but you feel consoled in knowing the herm girl you're fucking is completely lost.[/if]Receiving cock and pleasure from both holes, the dick-girl's body is wildly thrashing from one side to another, grinding against your tentacled shaft and screaming in ecstasy as she abandons herself to the rough sensations assaulting her mind.  The mental image of her plump rump jiggling so obscenely from behind as well as the slimy sensation of feminine fluids freely spilling from her abused baby-maker make you thrust faster and deeper into her, as if to punish her - or reward her? - for arousing you so much.  She will probably cum soon, and so will you.

[else]This is such an awkward position, moving your tentacle-cock backwards and blindly penetrating some herm girl you don't see.  But at least it's fair game; why should you be the only one on the receiving end?  You firmly lodge your sleek intruder inside the girl's love tunnel and start pushing, thrusting harder and deeper every time the butt-fuck wagon hits your [ass], as if you wanted to punish her for being part of your own rough penetration, and transmit some of the pure anal-induced energy from thirty people's cock-thrusts to her... you aren't disappointed.  As soon as your tentacle-cock starts rocking in and out of the herm's moist pussy, she lets out a huge, obscenely whorish scream of pleasure.  She waggles from one side to another and accelerates her butt-fucking and hole-filling pace, unable to control her sensations.  This disrupts the whole butt-fucking train, and everyone's ass and cock is affected to some extent; everyone's pleasure is increased because of your audacious looping retro-fuck initiative, and other loud, reluctant moans are heard.  You can't help but join them in this unholy orgy of hole-penetration.  The herm's repeated, irregular screams are covering everyone else's though, and the abundant flow of girl-squirt and pre-cum leaking out of your connected genitals tells you much about both your states of arousal.  It won't be long before you both come.

[/if][/if]You feel that towering rod grinding against the rough insides of your colon, the friction providing a shamefully amazing sensation of violation.  The large hands are gripping, pinching and groping your [butt] with ease and feverish lust, and your abused flesh feels every tingle, every prickle of it, bringing you to the edge every time.  You know you are being ferociously dominated by that cock, but the pleasure is too good for you to care.  The raw feelings eventually prove too much for your horny body, and you simply lay there in the dust, waiting for the incoming orgasm.  Eventually you feel an enormous spray of spooge being released in your insides.  Almost instantly, you start unloading thick ropes of jism at a steady rate.  Wallowing in a pool of dirt muddied with sexual juices like a worthless slut, you grind your [butt] against the cock harder, in order to milk every drop of semen coming out of it.  But your colon soon reaches its limits and spooge starts dribbling out in small spurts.[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]  Your tentacle pecker starts vibrating on its own, and soon it also releases a voluminous amount of jizz inside the herm's vagina.  She is also reaching her climax; her pussy is drenching the end of your tentacled shaft with girl-juices.[/if][if (hasVagina())]  Your feminine part squirts a [if ((wetness() >= 5))]titanic[else][if ((wetness() >= 3))]massive[else]nice[/if][/if] load of girl-cum too, as if to compete with its male counterpart.[/if]

You fall over, still feeling the cum-tube buried inside you.[if ((player.lib > 50))]  Maybe losing wasn't that bad? You feel like you could lose a few more times...[/if]

[/if][/if][if ((3 <= 1))]You quickly stand back up and start dressing yourself.  Before you go, the cute little referee hands you a small box, her coy smile and nude body somehow awakening [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] again. Ye Gods, it never ends.  "*Here's a little something for being the winner of this session.  Hope you enjoy your prize.  Come and play again!*"[do flag FAP_ARENA_VICTORIES += 1][do fx orgasm()][do fx takeItem("itype")][do goto @camp][else][if ((3 == 2))]You awkwardly remove the dick from your ass and start dressing yourself.  Before you go, the cute little referee waves at you, her coy smile and nude body somehow awakening [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] again.  Ye Gods, it never ends.  "*I hope you enjoyed this session. Better luck next time...*"[do fx sexReward("cum")][do fx orgasm()][do goto @camp][else]You awkwardly remove the dick from your ass, start cleaning yourself from all the dirt and cum before leaving the tent.  Before you go, the nude referee approaches you and gently squeezes your [$ desc('cock', todo("player.longestCock()"))]; you still wince from the pounding it took earlier.  "*Awww, looks like you had a rough time, didn't you?  Well, it happens sometimes.  Hopefully you will get better at this.  See you next game!*"[do fx sexReward("cum")][do fx orgasm()][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "fap_arena.tentacle_fap_special"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:436"
todo: 2
---
[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]You suddenly remember your tentacle-cock isn't getting love. The poor squirming thing is trembling in arousal and you decide it should also take part in the collective butt-fuck; you don't care whether it's cheating or not; after all, the butt-fuck has already begun.  Besides, the referee is too busy touching herself to notice anything.  Fortunately your tentacle dick is long and flexible enough to be guided toward some hole to fuck; you proceed to snake your tentacle dong around, looking for some vagina.  After a few seconds of unsuccessful searching, groping muscled butts with your nodules but finding no hole that's already filled by some ramming cock, your ropy member finally locates a gaping, fluid-dripping vagina.  You've found a herm!  Her slick fuck-hole is oozing due to the unholy embrace of flesh her pucker and her shaft are already getting, and you have no trouble sliding a few inches inside with expert guidance.  The brutal and unexpected secondary intrusion makes her moan instantly.  You welcome this new burst of pleasure and start jamming your tentacle pecker back and forth in the herm's vagina, all the while [if ((0 <= 2))]fucking your partner's anus[/if][if ((0 == 2))] and[/if][if ((0 >= 2))] being fucked from behind[/if].

[if ((0 <= 2))]Needless to say, this interference creates a general disruption in the whole butt-fuck wave.  The whole train of peckers and puckers starts moving irregularly, grinding against your [$ desc('cock', todo("player.longestCock()"))] at the most unexpected moments, and the pleasure you're getting from your extra tentacle cock doesn't help.  Everyone's butt and dick is affected to some extent; everyone's pleasure is increased because of your audacious initiative, and loud, reluctant moans are heard.[if ((0 == 1))]  Such raw power, fucking two people at the same time, and one from so far away...  You're basically fucking a wagon of people twice.  The enormity of the act makes you laugh, adding to your pleasure-induced confusion.[else]  Your resistance is quickly fading because of the triple fuck and the mix of feelings combining to provide the richest, dirtiest orgasm; but you feel consoled in knowing the herm girl you're fucking is completely lost.[/if]Receiving cock and pleasure from both holes, the dick-girl's body is wildly thrashing from one side to another, grinding against your tentacled shaft and screaming in ecstasy as she abandons herself to the rough sensations assaulting her mind.  The mental image of her plump rump jiggling so obscenely from behind as well as the slimy sensation of feminine fluids freely spilling from her abused baby-maker make you thrust faster and deeper into her, as if to punish her - or reward her? - for arousing you so much.  She will probably cum soon, and so will you.

[else]This is such an awkward position, moving your tentacle-cock backwards and blindly penetrating some herm girl you don't see.  But at least it's fair game; why should you be the only one on the receiving end?  You firmly lodge your sleek intruder inside the girl's love tunnel and start pushing, thrusting harder and deeper every time the butt-fuck wagon hits your [ass], as if you wanted to punish her for being part of your own rough penetration, and transmit some of the pure anal-induced energy from thirty people's cock-thrusts to her... you aren't disappointed.  As soon as your tentacle-cock starts rocking in and out of the herm's moist pussy, she lets out a huge, obscenely whorish scream of pleasure.  She waggles from one side to another and accelerates her butt-fucking and hole-filling pace, unable to control her sensations.  This disrupts the whole butt-fucking train, and everyone's ass and cock is affected to some extent; everyone's pleasure is increased because of your audacious looping retro-fuck initiative, and other loud, reluctant moans are heard.  You can't help but join them in this unholy orgy of hole-penetration.  The herm's repeated, irregular screams are covering everyone else's though, and the abundant flow of girl-squirt and pre-cum leaking out of your connected genitals tells you much about both your states of arousal.  It won't be long before you both come.

[/if][/if]

<<<SCENE>>>
---
id: "fap_arena.tentacle_fap_cum"
npc: "fap_arena"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/FapArena.as:464"
todo: 2
---
[if (((cockLength(todo("player.longestCock()")) >= 40) && (cockType(todo("player.longestCock()")) == "TENTACLE")))]  Your tentacle pecker starts vibrating on its own, and soon it also releases a voluminous amount of jizz inside the herm's vagina.  She is also reaching her climax; her pussy is drenching the end of your tentacled shaft with girl-juices.[/if]

<<<SCENE>>>
---
id: "lilium.lilium_text"
npc: "lilium"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:26"
todo: 0
---


<<<SCENE>>>
---
id: "lilium.approach_lilium"
npc: "lilium"
image: null
gates: []
effects: []
choices: [{"label": "Pay", "goto": "@camp"}, {"label": "Leave", "goto": "lilium.leave_lilium"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:37"
todo: 1
---
[if ((flag.TIMES_FUCKED_LILIUM == 0))]As you approach the demon woman, her gaze shifts to you, and she runs her eyes down your body, scrutinizing you.  You respond in kind, taking in her form.  Two nearly foot-long horns grow up and out of her forehead, one of which is adorned with a shiny, silver band.  Her dark hair spills across her bare shoulders in loose coils and her black lipstick and heavy eyeshadow contrast with the paleness of her skin.  A black underbust corset wraps around her waist, leaving her breasts exposed, and long black gloves adorn her arms up to the shoulder.  She also wears a crinoline skirt with an opening at the front which reveals her smooth bare legs, a tail which wraps around her thigh like a garter, and her crotch, which sports an average cock curiously clad in a lacy sock in spite of her otherwise brazen exposure.

Her assessment of you seems to be positive, as a smile crosses her face and she says, "*You look like you've got more than a few gems to rub together; looking for a little fun?*"

Of *course* that would be why she's standing there dressed like that.

"*200 gems and I'm all yours,*" she continues, sweeping her arms out wide for emphasis.

[else]Lilium stands before you.  Her two nearly foot-long horns grow up and out of her forehead, one of which is adorned with a shiny, silver band.  Her dark hair spills across her bare shoulders in loose coils and her black lipstick and heavy eyeshadow contrast with the paleness of her skin.  A black underbust corset wraps around her waist, leaving her breasts exposed and long black gloves cling to her arms up to her shoulders.  She also wears a crinoline skirt with an opening at the front which reveals her smooth bare legs, a tail which wraps around her thigh like a garter, and her crotch which sports her average cock curiously clad in her lacy cock sock in spite of her otherwise brazen exposure.

"*Back again?  I thought I was finally rid of you!*"  Lilium teases, but you can see the eager smile on her face.  "*Is this visit business or pleasure?  I'm hoping both.*"

[/if][if ((player.gems < 200))]**You remember that you haven't got the 200 gems for her services right now.  Maybe next time.**[/if]

<<<SCENE>>>
---
id: "lilium.pay_for_lilium"
npc: "lilium"
image: null
gates: []
effects: []
choices: [{"label": "Buttfuck", "goto": "lilium.butt_fuck_tongue_jeorb", "if": "(!((gender() == 0))) && ((hasCock() && todo(\"player.hasLongTongue()\")))"}, {"label": "Nipple-Fuck", "goto": "lilium.lilium_nipple_fuck", "if": "(!((gender() == 0))) && (hasCock())"}, {"label": "Ride Her", "goto": "lilium.lilium_dick_ridah", "if": "(!((gender() == 0))) && (hasVagina())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:63"
todo: 1
---
[if ((gender() == 0))]You follow Lilium to a secluded spot. With a grin on her face she squats before you and helps you remove your [armor].  The grin is quickly replaced by a look of surprise and confusion as she looks at your flat, featureless crotch.

She looks up at you and then back at your groin a few times before scratching her head and crossing her arms.  "*Well,*" she begins, breaking the awkward silence.  "*That's not something you see every day.  Did you get in an accident or something?  I mean, I've seen people with missing parts before, but...*"  The woman trails off as she lightly prods your bare mons with one gloved finger.  "*Actually, you know what?  I really don't think I want to know what could have done this to you.*" With that she stands back up, grabs one of your arms and drops the small pouch of gems containing your payment to her back in your hand.

"*Look, I'm sorry, but I can't really do anything for you right now.  If your, uh, situation changes, come see me again.*"  Lilium then walks off, leaving you alone and naked.

Bummer.[do goto bazaar.enter_the_bazaar][else][if ((flag.TIMES_FUCKED_LILIUM == 0))]"*Sounds good,*" you answer while fishing for your gem stash.

"*I'm Lilium, by the way,*" she states, as you give the woman your name and your payment in return.

[if ((player.name == "Lilium"))]"*No way!*" she cries upon learning of your identical name.  "*Well... I hope you're not going to ask me to scream your name during sex.  That might be a bit awkward.*"

How do you want to have the whore?

[else]What will you do with her?[/if][else]You toss the gems to the hooker and while she counts them, you wonder just what you want her to do this time.[/if][do flag TIMES_FUCKED_LILIUM += 1][do stat gems -= 200][/if]

<<<SCENE>>>
---
id: "lilium.leave_lilium"
npc: "lilium"
image: null
gates: []
effects: []
choices: []
next: "bazaar.enter_the_bazaar"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:102"
todo: 0
---
[if ((flag.TIMES_FUCKED_LILIUM == 0))]"*I'm deathly allergic to fun, unfortunately,*" you reply before moving on to examine more of the bazaar.[else]"*Just passing through, and I thought I'd see how you were doing,*" you reply, and leave Lilium alone at her post.[/if]

<<<SCENE>>>
---
id: "lilium.butt_fuck_tongue_jeorb"
npc: "lilium"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:111"
todo: 0
---
The two of you find a secluded alley between two buildings.  Lilium removes her corset and skirt before moving to help you remove your [armor].

Squatting before you, she traces a single gloved finger along the underside of your [$ desc('cock', 0)], teasing it until it grows to its full [$ round(cockLength(0))]-inch length.  Once your maleness has sprung to life, she turns around and bends over to brace herself against the wall before looking back over her shoulder at you mischievously and giving her hips a little wiggle.  Taking position behind her, you slide your [$ desc('cock', 0)] between her soft thighs.[if ((cockLength(0) > 8))]  You can feel Lilium's smaller cock resting atop your [$ desc('cock', 0)].[/if]  With each thrust you can feel more and more feminine lube coating your shaft as you glide across Lilium's labia, her dick stiffening with arousal.

One last time, you slowly draw your [$ desc('cock', 0)] from between her thighs and let it flop against her lower back, your hands moving from Lilium's hips to her pearlescent ass cheeks.  Spreading her wide, you let your [$ desc('cock', 0)] gradually inch down the cleft between them until the head rests against her back entrance.  With an agonizing slowness you begin to push.  The faintest gasps escape Lilium's lips as her ass finally envelops the head of your cock, followed by a squeak of surprise as you suddenly drive the remaining length in; the force of your [hips] meeting her ass pushes her entirely up against the wall.

Your lips part slightly as you let your tongue begin to extend.  It journeys around Lilium's trim waist and down across her taut tummy until it finds its target: her turgid penis.  Your long tongue wraps around her shaft tightly and as its tip meets her tip you can taste the pre-cum leaking through her perfumed cock sock.  You begin to massage the unholy herm's cock by flexing your tongue as you speed up your thrusts into her round ass.

You establish a rhythm of pleasuring Lilium from both sides; thrust in, flex tongue, pull out, release and soon she begins pushing her hips back in time to meet you on every thrust.[if ((biggestTitSize() >= 1))]  A tingle emanates from your [nipple]s as your [allbreasts] slide across her sweat-slicked back with every thrust.[if ((biggestLactation() >= 1))]  The stream of milk that leaves your breasts each time you press your body against Lilium's adds further lubrication between you.[/if][/if]

The pace of Lilium's breathing quickens and soon she begins to shudder as her cock throbs within your tongue's grasp.  Jets of the satanic streetwalker's cum shoot out against the tip of the sock and she lets out a moan of contentment.  Her internal muscles clench down on your shaft as she ejaculates, causing a wave of goose bumps to cover your body which signals your own impending orgasm.  Your knees buckle and tongue loses its grip on her sock; the wet fabric flies off her cock with her next spurt, hitting the ground with a tiny 'plap'.  The tingling across your body focuses itself in on the base of your [$ desc('cock', 0)], and you grab the root of Lilium's demonic tail for more leverage, pulling her roughly against you as you grunt loudly, the proof of your pleasure exploding into her bubble butt.  This final thrust forces an extra gout of cum from her cock, which then leaks down its tongue prison, giving you a last taste of her fluids.

Panting, Lilium grabs your hands and moves them around her waist, holding them against her stomach.  [if (isNaga())]As you both stand there, reeling in the wake of your ecstasy, she leans back against you causing you to flop onto your [butt] with the demon girl on top of you; you haven't the strength to remain standing.[else]As you both stand there, reeling in the wake of your ecstasy, she leans back against you causing you to flop onto your [butt] with the demon girl on top of you; your wobbling legs have temporarily lost the strength to keep you both upright.[/if]  Lilium lets out a laugh and soon you find yourself laughing with her.

After you both recover, you get up to don your [armor], thanking Lilium and beginning the trip back to camp.  Maybe you'll take a bath too...[do fx sexReward("no", "Dick")][do stat cor += 1]

<<<SCENE>>>
---
id: "lilium.lilium_dick_ridah"
npc: "lilium"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:153"
todo: 1
---
Lilium takes you to a secluded spot away from the Bazaar.  She removes her corset and skirt and slips the lacy cock sock off her cock and you eagerly remove your own [armor].

You gently push Lilium down onto her back and straddle her waist.  As she looks up at you with a demure expression you move your hands to her pert breasts and begin a slow circular massage of her chest.  With each pass you ever so slightly lighten your grip and move your fingers closer to her nipples until finally you are lightly trailing your index fingers around their rosy tips.  You can see Lilium's eyes close as she enjoys your touch on her body.  Gently you slip just the very tip of one finger into each of her fuckable nips and the woman beneath you arches her back, seeking to force your fingers into her heaving breasts further.  With a grin you tear your fingers away from her breasts and Lilium's eyes snap open and a look of disappointment crosses her face.  Quickly you lean down and plant a kiss on her dark, pouting lips, letting your tongue slip between them just the slightest bit to taste her.

Slowly you begin moving down Lilium's body.  You leave a trail of kisses down her neck before running your tongue along her collar bone.  Further down you go, letting your lips gently slide down the center of the demon herm's chest until you reach her navel.  [if ((player.hairLength >= 15))]You can feel Lilium shudder slightly beneath you as your hair tickles her nipples.  [/if]First you begin to circle her navel with the tip of your tongue, following up with long licks beginning at the base of her belly and trailing up and into her belly button. Lilium's breathing begins to quicken and her hips start to dart back and forth beneath you as you continue to tongue her navel. As you become more conscious of the hardened cock poking into your own chest you draw your head back, leaving a long shiny strand of saliva that joins your mouth to her smooth tummy.

You draw yourself up and position yourself above Lilium's twitching cock.  Your fingers part the lips of your [vag] which are slick with your own arousal.  [if ((vaginalCapacity() < 25))]Gingerly you lower yourself down onto Lilium's cock, your breath tight in your chest as the head strains against your moist inner walls.  Each inch is easier than the last and soon you release a long slow exhale as your crotch meets hers and the pleasurable feeling of fullness washes over you.  [else]Without a second thought you plunge yourself down on Lilium's fuckrod, your [butt] jiggling from the sudden impact.  [/if]You pull yourself up until only the head of the demon girl's dick remains within you, before sliding back down to let her fill you again.  Up and down you bounce on top of her, your speed and force increasing with every stroke.  You let out a contented half moan, half grunt each time your [hips] collide with hers as her stiff cock stimulates your insides.  Lilium's own search for more pleasure brings her hands to her breasts and she begins to finger-fuck her nipples.  Before long she has two and then three fingers furiously plunging in and out of her gaping nipplecunts and you can see her eyes rolled back in her head as her mouth hangs open in testament to the excitement flowing through her body.[do fx cuntChange(14, true, true, false)]

[if ((biggestTitSize() >= 1))]You turn your attention to your own [allbreasts] and how they bounce from the force of your vigorous fucking, supporting the weight of your [breasts] with your hands as you continue to ride Lilium's cock.[if (todo("player.hasLongTongue()"))]  Letting your long tongue extend out from between your lips, you wrap it around one [nipple] and gently squeeze, sending an electric thrill that flows to your core and back out to the tips of your fingers.[else]  You begin to squeeze your [nipple] between two fingers, sending an electric thrill that flows to your core and back out to the tips of your fingers.[/if][if (((biggestLactation() >= 1) && (biggestLactation() <= 2)))]  A small stream of milk leaks out and dribbles over your tongue, giving you a taste of your own fluids.[else][if ((biggestLactation() > 2))]  A powerful stream of milk fires out of your [nipple], coating Lilium's flat stomach.[/if][/if]

[/if]With several fingers still inside her nipples, Lilium bites her lip and forcefully pushes her breasts together as her hips begin bucking to meet your own [hips].  Seeing that her orgasm is near, you begin flexing your internal muscles in addition to pumping up and down on her cock.  With a sudden burst of movement that surprises you, Lilium tears her hands from her breasts and roughly grabs your [butt], her fingers digging into your buttcheeks as she attempts to hold you down tight upon her.  Her eyes bulge wide and she lets out a loud cry as you feel her pump load after load of demonic cum into you, flooding your [vag].  Lilium drops her arms to her sides with eyes half-lidded as she pants heavily.

Not finished with her yet, you draw yourself up off her wilting willy, clenching your lower muscles to keep as much of her cum inside you as possible as you flip yourself around and position your body above her face.  Lilium quickly catches on to what you're doing and you think you can see her gulp nervously as you lower your cum-stuffed pussy to her mouth.  Rolling your [hips] back and forth you begin grinding your [vag] into the demon woman's face as her tongue worms and tickles inside you, beginning its task of cleaning out the remnants of her ecstasy from your love hole.  While Lilium's tongue gently strokes your insides with lips occasionally sucking gently on your labia, you turn your attention to your clit.  [if ((player.clitLength < 2))]With one finger you begin to knead your [clit], which instantly increases the pleasure emanating from your lower body.[else]Tenderly grasping it between your fingers you begin to rub your [clit] from base to tip, each stroke adding a wave of pleasure to that of the tongue treatment your [vag] is receiving.[/if]  The tingle of pleasure across your body begins to strengthen and you grind your crotch into your demon lover's face that little bit harder, trying to get yourself over the edge; suddenly you feel a burst of electricity inside you.  Your muscles all contract, your arms pull tight to your body and you collapse inwards, on top of Lilium as the pulses of pleasure shoot out across your body.  The tingles in your [nipple], your [clit], your insides and out, through your arms and [legs], reach a fever pitch and you let out a short, strained squeak through gritted teeth to voice your pleasure.

Exhausted, you flop to the side, leaving you lying supine beside Lilium.  You turn your head to look at her and she tilts her own head to meet your gaze.  You can see a similar look of contented exhaustion on her face, although you're fairly sure you lack the mix of cum and feminine lube and the smeared makeup.

After a moment of recovery time you get up to get dressed before starting your journey back to camp.  "*Don't be a stranger, now,*" calls the voice over your shoulder. A slight smile appears on your face.

[do fx sexReward("cum", "Vaginal")][do stat cor += 1][if (!(isGoblinoid()))][do fx knockUp("PREGNANCY_IMP", ("INCUBATION_IMP" - 14), 61)][/if]

<<<SCENE>>>
---
id: "lilium.lilium_nipple_fuck"
npc: "lilium"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Lilium.as:208"
todo: 3
---
Lilium takes you to a secluded spot in the Bazaar for you to be able to enjoy each other's company. She kneels down before you and you strip out of your [armor], baring your naked body before her.

Lilium begins to gently rub her palms against the side of your flacid cock.  As it begins to harden in her hands she leans in close, letting it grow stiff against her soft cheek.  You feel her wet tongue against the base of your [$ desc('cock', 0)] before it begins sliding along the underside of your cock as Lilium licks the length of your maleness right to the tip.  [if ((todo("player.cocks(x).pierced") > 0))]You can feel a slight bump as her tongue passes over each piercing and she gives the head of your cock a flick with the tip of her tongue as she reaches the end.  [else]As her tongue reaches the end of its journey she gives the head of your [$ desc('cock', 0)] a little flick with the tip of her tongue.  [/if]Taking one black tress in hand she draws it slowly across your glans, sending a shiver down your spine. Taking obvious delight in your reaction she starts brushing the lock of plush hair up and down your shaft.  You can see her bring her free hand up to her breast as she continues to tickle your [$ desc('cock', 0)] with the soft strands of hair.  At first she cups and massages the pale flesh slightly, before slipping a finger inside her rosy nipplecunt.  She bites down on her lip as she begins working the finger in and out.

Not content with just the teasing Lilium continues to give your [$ desc('cock', 0)], you grab her shoulders and push her back against the wall, the shock of which causes her finger to come free of her nipple.  With one hand you line the head of your [$ desc('cock', 0)] up with the now dripping entrance to her breast and drive forward.  There is a slight resistance at first, but then Lilium coos as you overcome it and her breast envelops you.  Her boobs are sadly not large enough to take you to the hilt, but pumping part of your shaft in and out of her chest is pleasurable all the same. The soft flesh mound distorts as you fuck it, stretching out as you draw back and squishing together as you thrust in.  Lilium's eyes unfocus and she begins to pant louder and louder as you fuck her breast.

[if ((cockTotal() >= 2))]Thinking it unfair that just one of her breasts receives your attention, you grab another of your [cocks] and unceremoniously jam it into Lilium's lonely nipple-cunt, causing her to let out a loud squeal from the extra penetration.  The extra purchase on Lilium's body from both your cocks now being inside her breasts causes the demon's body to rock back and forth vigorously with each of your thrusts.  You move yourself backwards slightly, pulling her with you away from the wall to avoid concussing her.  When you resume your thrusts you can hear her moans warble as her body rocks with yours.

[else][if (((player.tailType == todo("Tail.DEMONIC")) || isNaga()))]Thinking it unfair that just one of her breasts receives your attention, you draw your tail up and unceremoniously jam it into Lilium's lonely nipple-cunt, causing her to let out a loud squeal from the extra penetration.  The extra purchase on Lilium's body from both your cock and your tail now being inside her breasts causes the demon's body to rock back and forth vigorously with each of your thrusts.  You move yourself backwards slightly, pulling her with you away from the wall to avoid concussing her.  When you resume your thrusts you can hear her moans warble as her body rocks with yours.

[/if][/if]Giving up trying to steady herself, Lilium brings her hands to her own cock and begins to stroke and massage it in time with you.  The wet shlicks and pops of you fucking Lilium's dripping nipples and the soft sound of her stroking her dick combine with your grunts and her moans to form a sexual chorus in this isolated part of the Bazaar.  Soon you feel the familiar pressure building in your loins and you speed up your thrusts; with one great, final effort you drive as far into Lilium's tits as you can.  A wave of ecstasy washes over you from your head to [if ((player.tailType > todo("Tail.NONE")))]your tail[else]your [feet][/if] as you cum[if ((cockTotal() > 2))], your unused cocks drenching her with seed[/if].  The tightness of her nipple-cunts around your twin cocks causes some of your cum to squirt back out of her nipples each time you fire another load into her, the balance leaking down on Lilium's stomach and thighs.[if (((cumQ() >= 700) && (cockTotal() > 1)))]Rivers and rivers of cum pour out of your cocks, distending her nipple-holes as the backflow gushes from around the heads.[/if]

The sensation of you pulling out of her fuck-able nipples drives Lilium herself over the edge, causing jets of her own cum to explode out of her cock.  The outline of the spurt is visible in the end of the lacy sock for a moment; it bulges and drips obscenely as she fills it up, squeezing her cock and letting out a loud cry in pleasure.  As she kneels before you panting, cum dripping from her gaping nipples and soaked sock, you brush a wayward strand of hair from her face.  Her eyes make their way up to meet yours and you give her a wink as you both smile lasciviously.

You get dressed again and begin to leave; as you look back over shoulder, Lilium - still seated and leaning against the wall - blows you a kiss.[do fx sexReward("vaginalFluids", "Dick")]

<<<SCENE>>>
---
id: "roxanne.roxanne_appearance"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:58"
todo: 0
---
[if (((time.hours > 12) && (time.hours < 19)))][if ((flag.ROXANNE_MET == 0))]

There's a table with a half-dozen oddly-dressed lizans not too far from the fire.  A keg is set up a few feet away and they seem to be having a good time.[else]

Roxanne and her usual crew are sitting at a table, drinking and telling bawdy stories near the fire.[/if][/if]

<<<SCENE>>>
---
id: "roxanne.roxanne1st_approach"
npc: "roxanne"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "roxanne.roxanne_choose_approach_or_repeat"}, {"label": "No", "goto": "bazaar.enter_the_bazaar"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:70"
todo: 1
---
You hesitantly approach the drinking lizard-folk, taking note of their unusual garments and appearance.  They all wear black jackets with silver trim, tight-fitting leather pants, and tall, black boots.  Oddly, the most feminine of them appears to be the leader.  Her jacket is filled out with large, well-rounded DD-cup breasts, and her boots forgo the traditional shape for a sluttier, higher heel.  Her scales are a dark purple, glittering darkly in the light, and while her head has a lizard-like shape, a pair of dragon-like horns bulge from the back of her skull in place of hair.  The other lizans all appear to be males, but they act as if they're quite intimidated by the feminine leader.

Suddenly, the alpha-lizan glances up and meets your eye, her expression turning into a leering sneer as she asks, "*See something you like [if (gender() != 2)]buddy[else]girly[/if]?  Come on over, tell us your story!*"

Do you approach?

<<<SCENE>>>
---
id: "roxanne.roxanne_choose_approach_or_repeat"
npc: "roxanne"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "roxanne.roxanne_drinking_contest"}, {"label": "No", "goto": "bazaar.enter_the_bazaar"}, {"label": "Lose", "goto": "roxanne.roxanne_drinking_contest_lose_deliberately"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:81"
todo: 2
---
[if ((flag.ROXANNE_MET == 0))][do flag ROXANNE_MET += 1]You walk up and take an empty chair, getting a better look at the lizans while their leader does the same to you.  The others seem to ignore you, moving towards the table's far edge to converse in hushed tones.   The well-endowed girl leans over, sliding you a mug as she introduces herself.  "*The name's Roxanne Poisontail.  Once a famed pirate, now another soul trapped in this twisted realm.  You can just call me Cap'n Poisontail or Roxanne - what's your story?*"

Her eyes slide up and down your body, half-listening as you introduce yourself and explain your role as a champion of Ingnam, sent here to protect it from demonic incursion.

"*Huh.  I didn't think anyone would ever come to this place on purpose.  Well, maybe a pervert.  I mean you can't take two steps without stumbling into some sex around here, if you don't mind slowly losing your mind to corruption that is.  All this gorgeous demon-tail around... and I can't even fuck one of them without slowly losing myself.  It's maddening!*" exclaims Poisontail, her lip curling back to show rows of pointed teeth.  Her desperate, lusty eyes fix on you, lighting up with sudden inspiration.

She says, "*You don't look like one of them... you don't even smell like one.  [if ((player.cor > 66))]Yeah, you've got some corruption in you, but I don't think you're contagious like the demons and their ilk yet.  [/if]I need to blow off some steam, [name].*"  She spreads her legs and pats at the left one, revealing a dangerously large bulge that would rival that of a minotaur.  "*Oh, you hadn't noticed?  I'm not exactly a girl.  I didn't always look like this, but I foolishly bought a pill off a demon named Ceraph and have regretted it since.  Sure, the pill she gave me made my cock bigger, but it NEVER stops growing.  The only way I can shrink it back is to orgasm in someone's poop-deck, but it's tough finding someone who can take it. Cinnabar won't even let me buy her services, though I think she's waiting for the fruit to ripen, so to speak,*" she chortles while shifting the equally large shapes of her huge, twin testes.

"*Now, I feel like getting drunk nearly as much as I feel like screwing.  Why don't we have a drinking contest?  If I win, I get to bury this bad-boy in your ass and cum 'til I'm normal.  If you win, I'll give you the best oral service a [if (gender() != 2)]guy[else]girl[/if] can get!*"

You point out that she clearly gets the better end of the deal, and she replies, "*So?  Those are my terms.  I'd rather be pinned under the weight of my own cock before I let someone dictate how I'm gonna get laid.  Besides, you know you want to feel this.*"  Poisontail opens her mouth, letting her tongue loll out.  It stretches out to an obscene length, all the way to the cleft of her big breasts, undulating and squirming sensually.  She's got a point[if ((player.cor < 33))], but would a champion really do something like that?[else].[/if]

The piratical lizan slides a full mug your way and says, "*What about it?  We drink one-for-one. Loser is the one that gets cut off by the guy manning the keg first.  Hell, I'll even buy.*"

Do you engage her in a drinking competition?[else][if (((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) <= 0))]"*I see you've come back again [name].   Did you come back for the free drinks, or... ?*" Roxanne trails off, wiggling her tongue at you.  She pats the huge, barely concealed bulge and asks, "*Or did you want to lose?  Remember, if I win I get to plug your ass with this beast.  If you win, I'll give you oral service that only a lizard can.  Now come on, let's drink until we forget this wretched place.*"

Do you engage Captain Poisontail in a drinking contest?[else][if (((flag.ROXANNE_LAST_RESULT == 2) && (flag.ROXANNE_DICK_SIZE >= 200)))]"*Oooh, praise the sea god Ulrun, you've returned.  [name], it's been a while, and I've gotten sooooo big,*" cheers an ecstatic Roxanne.  To emphasize her point she shows the seam-splitting bulge in her pants, rubbing it from the base all the way down to the tip, which rests next to her knee.  She's so big, and a damp spot appears at her pant-leg's knee while the huge cock-sausage visibly inflates.  Captain Poisontail asks, "*So, can I count on you to get sauced and help me take care of this beast again, or do you actually think you have a chance of winning now?*"

It looks like she wants to engage you in another drinking contest.  If you lose [if ((analCapacity() >= 100))]she's going to keep you stretched and gaping[else]she's probably going to stretch your ass beyond its normal limits[/if].  Do you enter a drinking contest with Roxanne?[else][if (((flag.ROXANNE_LAST_RESULT == 2) && (flag.ROXANNE_DICK_SIZE < 200)))]"*Welcome back [name].  Did you miss my touch badly enough that you came back for more?*" asks Roxanne.  She pats an empty chair and spreads her legs, shifting her position to get more comfortable while reminding you of your recent 'defeat'.  Thankfully it looks like she's had sex recently and her dick is a far more normal size.  The lizan asks, "*So, ready for another drinking contest?  Standard rules – I win; I plug your sweet ass full.  You win; I lick you to climax.*"

Do you drink with Roxanne again?[else][if (((flag.ROXANNE_LAST_RESULT == 1) && (flag.ROXANNE_DICK_SIZE < 200)))]Roxanne glares at you as you approach, throwing back a mug of ale before she greets you.  "*Welcome back.  Well, I suppose I'm not too big right now anyway.  Still, getting it back down would make walking around a little easier.  What do you say, how about another drinking contest?  Same rules – I win; you get reamed.  You win, and I'll give you a sloppy oral tongue-bath that's sure to make you squirm.*"

Roxanne slides an empty mug your way.  Do you try to drink her under the table again?[else][if (((flag.ROXANNE_LAST_RESULT == 1) && (flag.ROXANNE_DICK_SIZE >= 200)))]Roxanne winces when you come back, idling rubbing the massive bulge in her trouser.  Beads of pre run down the fabric, darkening it noticeably.  She grunts, "*You came back huh?  I've been practicing and I NEED release.  Let's have another drinking contest!  The rules are unchanged, and this time I'll win and fuck you 'til you gape!*"  She looks desperate and horny, clearly aching for release.

Do you accept her offer to partake in the drinking contest?[else]If you're reading this, something broke.[/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "roxanne.roxanne_drinking_contest"
npc: "roxanne"
image: null
gates: []
effects: []
choices: [{"label": "Cunnilingus", "goto": "roxanne.roxanne_cunnilingus", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest#2:0\", 20))))) && (hasVagina())"}, {"label": "Fellatio", "goto": "roxanne.roxanne_gives_a_blowjob", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest#2:0\", 20))))) && (hasCock())"}, {"label": "Rimming", "goto": "roxanne.roxanne_rimjob", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest#2:0\", 20)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:140"
todo: 3
---
Roxanne [if ((flag.ROXANNE_DICK_SIZE >= 200))]stumbles over her huge manhood, working towards[else]saunters over to[/if] the demonic-looking deer-taur working the tap and gives him a weighty gem-pouch, covering the cost of the contest and her mates' drinking in advance.  She lets the keg-keep top off the mug and throws it back, easily draining it with a few practiced swallows.  Her tail slaps the table in front of you as she teases, "*Are you going to check me out all day or get smashed?  Come on!*"

You take the mug and hand it to the tainted 'taur working the tap.  [if ((((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) <= 0) || (flag.ROXANNE_LAST_RESULT == 2)))]He smirks at you as he fills it, radiating amusement at your attempt to out-drink Roxanne Poisontail.  It seems the locals don't believe you can win[if ((flag.ROXANNE_LAST_RESULT == 2))] after your last humiliation.[else] against such a renowned foe.[/if][else]He leers at Roxanne as he fills your mug, remembering her last defeat and likely wishing he could feel her tongue as you did.[/if]  You [if (((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) < 3))]hesitantly sniff at the brew, taking in its dark color and heady, hoppy aroma before[else]smile and lick your lips, inhaling the hoppy aroma before[/if] you slam the dark beer back and swallow.

[if (((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) <= 0))]"*You call that drinking?  Watch and learn, [if (gender() != 2)]brother[else]sister[/if]!*" shouts Roxanne triumphantly as she holds her mug aloft overhead.  The frothy beverage begins to pour out, an amber waterfall of intoxicant raining down towards the lizan's face, but the canny pirate is ready for it.  She opens her jaw and extends her tongue, over two feet of the pink-hued organ, catching the alcoholic downpour and funneling it past her smiling lips.  Finished, she belches loudly and pumps her hips at you rudely.  "*I hope you're ready to get fucked!*"

[else][if ((flag.ROXANNE_TIMES_WON == 0))]"*You still drink like an amateur.  Still, it doesn't surprise me that you came back to old Captain Poisontail for a bout with my little manhood,*" teases the lizan pirate as she wraps her tongue around the handle and lifts it to her lips, gulping the entire thing in one huge, throat-relaxing chug.  Roxanne belches loudly and pumps her hips at you as she says, "*Ready for another fucking?*"

[else][if (((flag.ROXANNE_TIMES_WON > 0) && (flag.ROXANNE_TIMES_LOST <= 0)))]"*Last time I wasn't ready!  Well, I guess it's on!  This time I won't lose, and you can bet I'm gonna ride you twice as hard for payback!*" Roxanne shouts with a feigned air of confidence.  She downs her drink quickly, foam frothing at the corners of her draconian muzzle in her hurry not to be outdone by you.  As you watch, she licks her lips and shivers, fidgeting uncomfortably while her cursed cock gets a bit harder in her pants.

[else][if (((flag.ROXANNE_TIMES_LOST > 0) && (flag.ROXANNE_LAST_RESULT == 1)))]"*Don't get cocky, pup.  Roxanne Poisontail has defeated and claimed bigger sailors than you in her lifetime.  That last time was a fluke,*" she proclaims.  The determined lizan swishes her full mug around for a moment before downing it in one huge, throat-bulging gulp.   Her prehensile tail slaps your [butt] without warning, and she chuckles when you nearly lurch out of your seat in surprise.  "*That's just a warm-up.*"

[else]"*Don't you realize any previous victory was a fluke?  Watch and learn pup,*" taunts Roxanne as she devours her mug in a single, throat-bulging swallow.  You chuckle, an involuntary burp interrupting your mirth as the piratical lizan pumps her hips at you rudely, her bulging manhood clearly outlined in the suddenly-tight trousers.  "*I can't wait to bury this thing inside your ass again!*"

[/if][/if][/if][/if][if (!(todo("autoLose")))]The 'taur at the tap quickly grows bored with the constant bantering between the scaly swashbuckler and yourself, only bothering to look your way when the two of you walk back for a refill.  The gluttonous chugging that started the contest gives way to a more languid pace as you and Roxanne become increasingly intoxicated, slowing down in hopes that the other will be judged unfit first.  It does get a little hard to focus with the way she's constantly eyeballing you, and her curvy figure and [if ((flag.ROXANNE_DICK_SIZE >= 200))]massive, seam-ripping bulge[else]hard-to-hide bulge[/if] give you more than an eyeful every time you return her leer.  Still, the scaly shemale must be feeling the same way, judging by the large damp spot her cock is making.

[do stat lust += 25][else]The 'taur at the tap quickly grows bored with the constant bantering from Roxanne and the flirting you shower the lizan in.  You down your drinks quickly, even sneaking refills while the lizan is distracted in order to speed your inevitable loss.  She looks at you, clearly checking you out while you unabashedly fixate on the pulsing mass of cock-flesh that strains her oh-so-tight pants.  Roxanne stops drinking and walks over to you, a little unsteady but still in control of herself, and pulls your head against her groin, letting you nuzzle it while she puts filled mugs in your hands.  "*Go on and drink... good [if (gender() != 2)]boy[else]girl[/if],*" she coos when you turn to the side and swallow more of the delicious brew.

[/if][if (((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll("roxanne.roxanne_drinking_contest#2:0", 20))))][do flag ROXANNE_TIMES_LOST += 1][do flag ROXANNE_LAST_RESULT = 2][do flag ROXANNE_BONUS_SCORE += 10]Giggling and nearly tripping up on your own [feet], you stumble up to the corrupted deer-taur.  He looks at your wobbling stance, nearly-vacant eyes, and dopey grin before he shakes his head from side to side and says, "*No.*"  [if (!(todo("autoLose")))]Nooooo! You're cut off! That means Roxanne won...[else]Yessss!  You finally got so drunk that Roxanne has no excuse not to pack your drunk ass full of lizan-spoo![/if]  A scaled hand slaps your [butt] spinning you around to fall drunkenly into the pirate's soft, cushy chest.  "*Don't worry, I'll be gentle,*" she whispers, hooking an arm around your sagging frame.[if (((((player.butt.type > 12) && (player.tone <= 50)) && (flag.ROXANNE_TIMES_LOST > 1)) && (roll("roxanne.roxanne_drinking_contest#3:1", 2) == 0)))][do goto roxanne.big_booty_roxanne_contest_loss][else][if ((flag.ROXANNE_DICK_SIZE >= 200))][do goto roxanne.roxanne_fucks_your_ass_ohgoditshuge][else][do goto roxanne.roxanne_reams_you_normal][/if][/if][do flag ROXANNE_DICK_SIZE = 1][else][do flag ROXANNE_TIMES_WON += 1][do flag ROXANNE_LAST_RESULT = 1][do flag ROXANNE_BONUS_SCORE += 4]Laughing uproariously, you watch with a bemused expression while Roxanne tries to stumble up to the tap, tripping over her tail three times before she finally manages to ask for another mug.  The partly-corrupted deer-taur shakes his head and folds his arms across his chest.  She's been cut off!  You win!  The lecherous lizan stamps her heeled boot in the dirt before tramping back over to you, hips swaying drunkenly.  She trips on her tail again, this time falling face-first into your lap.  Hiccuping drunkenly, Roxanne slurs, "*Well at leasht I don't havta go far to give you your winningshh, huh?*"

The other lizans are looking at you with a watchful eye.  It looks like you'll have to stick by the terms of the contest.  What manner of oral service do you make her provide?[/if]

<<<SCENE>>>
---
id: "roxanne.roxanne_gives_a_blowjob"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:232"
todo: 6
---
You open the lower portion of your [armor] and, pulling it back, hang out your [cocks]; [if ((player.lust < 70))]it stiffens to a full, erect state.[else]the already-hard cock-flesh stands proud and erect.[/if]  Roxanne giggles drunkenly, her half-lidded eyes looking up as she wobbles back and forth on her knees.  "*I don't do thish that much, but when you've got a dick that getsh as big as mine... you learn just where the good spotsh are.*"

Roxanne's smooth, scaled hand curls around the [if (hasKnot(biggestCockIndex()))]knot[else][if (hasSheath())]sheath[else]base[/if][/if], squeezing you softly while she steadies herself on your [$ desc('cock', biggestCockIndex())].  She titters, letting a few inches of tongue slip through her lips to envelop your sensitive [cockhead], circling the engorged cock-flesh with drunken slobbers.  [if (hasBalls())]A set of warm, long-nailed fingers squeeze your [balls], dragging sharp nail-tips along the underside of your sack to tease the poor, cum-packed orbs.  [/if]The lizan glances back up at you, inebriated; her half-vacant eyes make love to you while her pink tongue worships your beer- and spit-covered member.

You slump back in your chair, sprawling out your [legs] around you, completely relaxed by the alcohol flowing through your veins and the exquisite oral service.  Roxanne returns her focus to your [$ desc('cock', biggestCockIndex())], more tongue spilling from her gaping maw to curl around your lust-engorged shaft.  The drunken lizard's oral organ devours [if ((cockArea(biggestCockIndex()) < 60))]the entire length of your [$ desc('cock', biggestCockIndex())][else]as much of your over-sized member as she can encompass[/if], constricting, snake-like, to hold you in a slippery, warm embrace.  Suddenly, a pointed nail drags over your taint, pressing just hard enough to hold you still while the shemale pirate works your [$ desc('cock', biggestCockIndex())] with her tongue[if (hasVagina())], stopping just short of your female entrance[/if].

Slurping and pumping, the pulsating tongue drags over your [$ desc('cock', biggestCockIndex())], molding into a perfect cock-sleeve.  At first, it's a slow, gradual pump that smears your shaft with booze-flavored spit, but when the first dollop of pre-cum rolls onto the flexible fellatio-tool, the pirate goes into over-drive, pumping with wild abandon.  Her tail whips back and forth, passionately slapping the table, chairs, and dirt in her excitement.

A few demons start to approach, but the lizan crew interposes themselves between their captain and the interlopers, shooing them off before they can start something.  You barely notice, so focused are you on the feel of saliva running down your [$ desc('cock', biggestCockIndex())] and the soft, pliant mouth flesh trying to wring the jism from your shaft.   The warmth of orgasm starts to build in your loins, and you begin to pump at the tongue instinctively, hips rising up off the chair in spite of the sharp fingernail's warning.

SMACK!  Roxanne's tail slaps into your [butt], stinging the exposed [skin.type].  Her eyebrows narrow in irritation while she wraps her arms around your waistline, steadying her off-balance body while she spanks and pumps you in a drunken frenzy.  You hump her face, pressing your [cockhead] against her lips to smear them with a glaze of leaky pre-cum.  Grabbing her horns, you cry out and pleasure and try to pull her down, but she spanks you, HARD.  You yelp in pain, dropping her horns and submitting completely to her tongue and the pleasure it brings.

The wiggling, flexible tongue-tip presses down on your urethra, bottling the cum up inside you.  Tiny rivulets of white goo squirt and leak around the pink blockage, rolling over the many rings of tongue while your urethra bloats wide.  The lizan looks up, her dull, glazed eyes locking on to yours as she uncovers your cum-slit, then shivering as a [if ((cumQ() >= 1500))]huge torrent utterly drenches her face, horns, neck, and tight top[else][if ((cumQ() >= 500))]a huge spurt soaks her face and horns[else]big spurt splatters her face[/if][/if] with cum.  Her soft, oral organ squeezes the spit-slick surface, milking the rest of your cum from your [$ desc('cock', biggestCockIndex())] and [balls].

The pirate pulls back, uncoiling her tongue to slurp the heavy load from her face[if ((cumQ() >= 1500))] and body[/if].  "*Jeeze, pent up much?*" she laughs, struggling to stand while giggling at her own supposed cleverness.  Happy with how the contest worked out, you slip [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] into your [armor] and wobble off back to camp.[do fx sexReward("saliva", "Dick")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.roxanne_cunnilingus"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:279"
todo: 6
---
You shimmy out of your [armor] and lean back, exposing your [vag] to the drunken lizan's maw.  She wobbles back and forth for a moment, clutching at your [legs] to steady herself before she leans in, brushing her scaled nose against your vulva.  You shudder from the sudden contact with her scales, but she doesn't rush it, instead huffing and sniffing at the moist entrance.  Her alcohol-lidded eyes gaze up at you, the bleary orbs slightly confused as her jaw slowly opens to release her tongue.

The pink length of Poisontail's tongue oozes out like a sentient creature, waggling slightly as if sniffing the air before it presses on the [if ((wetness() >= 4))]juice-dribbling [else][if ((wetness() >= 2))]juicy [/if][/if]entrance of your loins.  You swoon, leaning against the chair's back and scooting your crotch forward in a fit of wanton need.  The tip of Roxanne's nose disappears into the moist lips, her slick, oral organ engulfed by your lusty tunnel.  It squirms and wriggles inside you, the thick pink protrusion lashing about, swirling in a circular motion to lap the juice from your walls.  Spit begins to drip down your [legs] and you see Roxanne's saliva frothing at the corners of her mouth while she works you over.

Face blushing red, you groan and hump at the lizan, grabbing her horns so that you can smear her nose into your [clit].  She pulls back, resisting your insistent pulls with inebriated strength, but before you can let go she reverses direction and smashes her forehead into your gut, winding you.  Your fingers release immediately, clutching at your aching middle while the angry lizard snarls, "*You're getting oral, NOT using me as a dildo!  ...but I am sorry I hit you that hard. I just needed to breathe.  Relax and let me make it up to you...*"

The drunken lizan puts her soft, lightly scaled fingers around you to squeeze at your [butt] and leans in to give your [clit] a tender kiss.  Her massive tongue [if ((player.clitLength < 16))]dwarfs[else]envelops[/if] the [if ((player.clitLength < 1))]little pleasure buzzer[else][if ((player.clitLength < 3))]swollen love-button[else]cock-like lady-part[/if][/if], slobbering over it with a lewd tongue-kiss. Her frothy spit completely soaks it [if ((player.clitLength >= 3))]before she curls tightly around the female member, enveloping it with flexible, gooey tongue.  You catch your breath just in time to exhale the noisy sounds of your pleasure, and groan out loud.  Roxanne takes the auditory encouragement to heart and begins pumping her tongue while she places her lower lips against your [vag] and hums.  As if that wasn't enough, she begins twisting the curled tongue up and down your [clit] rotating it as she pumps you.[else]before she lets her spit-sloppy tongue push through the saliva-soaked entrance of your mound.  You catch your breath just in time to exhale noisy sounds of pleasure, groaning out loud while you're speared with flexible, gooey tongue. Roxanne takes the auditory encouragement to heart and begins to pump her tongue deep inside you, at least two feet of constantly-thickening appendage coiling over your entrance before sliding inside to kiss your cervix.  As if that wasn't enough, a moment later she starts to hum, nuzzling at your [clit] while she tongue-fucks you.[/if]

Helplessly twitching in your place, you fight with your body's desire to copulate, trying not to impale your quivering snatch on the pirate's nose.  [if (hasFuckableNipples())]Roxanne pulls her hands off your ass and reaches up, swaying unsteadily until she catches your [nipple]s.  A second later she slips her digits inside the welcoming tit-pussies, finger-fucking your breasts as [if ((biggestLactation() < 1.5))]expertly as the one below[else]they begin to squirt milk around her[/if].  [/if]Unable to dam the pressure up inside you any longer, you cum with brain-breaking, mouth-babbling intensity.  The lizan doesn't relent in the slightest as you begin to spasm[if ((wetness() >= 5))] and squirt[/if] against her.  She tightens her grip and speeds up her tongue's sensual massaging, nearly blacking you out while you writhe in her embrace.  Heat, pure, blissful heat, spreads through you, draining the strength from your uncontrollable twitches and leaving languid warmth in its place.  [if (hasCock())][$ (cockTotal() > 1 ? 'One of your cocks' : 'Your cock')] bounces on her head, between her horns, spilling a trail of sticky seed down her back.  [/if]You slouch down, pleasure-drunk and giggling while Roxanne disentangles herself.

The cocky, drunken lizan slurs, "*Boysh, I'ma need a while to schleep this one off.  Next time I plug her asssshh!*"

You smirk back, slowly putting your clothes back on.  Roxanne can do little to prevent you from noting the massive, unmistakable cock-outline in her pre-cum-soaked pants.  She gives you a smoky glare filled with lust and aggression, but she won't be getting her prize this time![do fx sexReward("saliva", "Vaginal")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.roxanne_rimjob"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:327"
todo: 6
---
You shimmy out of your [armor] and smirk, turning around to lean onto the table[if ((biggestTitSize() >= 2))], your breasts cushioning you from the hard wood below[/if].  Poisontail eyeballs the ring of your [asshole], salivating as she grabs your [butt] in her scaled hands.  With anguished slowness, she pulls the cheeks as wide apart as possible.  You hear her gasp in delight a split-second before you do the same.  Her tongue launched from her mouth and found your [asshole] immediately!  Now she's sliding it in circles around the sensitive ring, making the skin of that pucker tighten and wink.

Roxanne groans and gives your [butt] a raunchy squeeze, making love to your cheeks as her tongue worships your asshole.  She murmers, "*Thish would be sho much better if it was jussht foreplay.  Why don't you lose next time, okay babe?*"  You moan out loud when her tongue returns to its task, arching your back and whimpering from the intense, anal pleasure.  [if (hasCock())][$ (cockTotal() > 1 ? 'One of your cocks' : 'Your cock')] [if ((player.lust < 70))]hardens[else]pulses with need[/if], a bead of pre-cum already hanging from the tip.  [/if][if (hasVagina())]Meanwhile, your neglected box is getting wetter and wetter, with no sign of stopping.  The lizan's massive, questing tongue ignores it.  [/if]Completely focused on your anal ring, Roxanne keeps her tongue exactly where it is, working the sparking nerves around your rectum incessantly.

[if (hasCock())]Surprisingly, one of the pirate's hands comes off your [butt] to tug on [if ((cockTotal() > 1))]one of [/if]your member[if ((cockTotal() > 1))]s[/if], milking the shaft like a cow's teat.  Smooth, scaled fingers circle it at the base and slowly slide down, tugging at your skin and squeezing out thick dollops of pre-cum with every pull.

[else][if (hasVagina())]Surprisingly, one of the pirate's hands comes off your [butt] to play with your [vag].  Long, sharp nails play over the sensitive skin of your vulva while the supple, scaled thumb presses between them.  Juicy girl-cum quickly coats her fingers, but it doesn't seem to bother her in the least.

[/if][/if]The long, wondrous tongue pushes forward, wriggling inside you.  At first, it's just the tip, but the drunken lizard forces inch after inch inside you with constant intensity.  You can feel her spit frothing around your [asshole], bubbling while she fills your backdoor with ever larger quantities of saliva-covered tongue.  Seeming to go on forever, the penetration robs you of strength, filling you with dozens more inches.  Roxanne hums at your dark hole, vibrating her tongue inside you while it arches to caress the most sensitive spots.

Orgasm hits you powerfully, your [asshole] doing its best to choke the massive, pink tongue inside it.  You throw back your head and howl with pleasure, bumping your [butt] into your lizan lover's nose unconsciously.  She gives you a knowing squeeze while her tongue keeps up the attack, forcing waves of unfiltered, raw pleasure into your cerebellum.[if (hasCock())]  You spurt in her hand, letting her squeeze out dollop after dollop of cum.  Somehow you keep your whimpering to a minimum while that long, perfect tongue rubs your prostate and her hand squeezes every last drop into the dirt.[if ((cumQ() < 500))][else][if ((cumQ() < 1000))]  It forms a nicely-sized pool before the ground wicks it up.[else][if ((cumQ() < 1500))]  It forms a large pool before the ground soaks it up.[else]  It forms a massive pool before the ground soaks it up.[/if][/if][/if][else][if (hasVagina())]  You quiver and cum on her fingers, [if ((wetness() >= 4))]soaking them with your gushing orgasms [else]sliming them with copious girl-cum [/if]while she teases your [clit] with those terribly-slow touches.[/if][/if]

Completely finished, you can do naught but tremble while Roxanne disentangles her tongue from your rectum, popping from your backside with a noisy slurp.  She immediately falls over and giggles, completely drunk, but she somehow staggers back up to give your ass a smack.  You follow her example and pull yourself to your feet, tired from the anal orgasm but feeling quite relaxed.  Once you've readied yourself, you realize that Roxanne's crew are arranged in a semicircle around you.  You note a number of demons are on the prowl beyond that protective ring, though they seem to be dispersing now that the act has finished.  You make your way back to check on camp once it looks safe.[do fx sexReward("saliva", "Anal")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.roxanne_reams_you_normal"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:381"
todo: 7
---
A foot interposes itself between you and the table, and a shove sends you flopping onto the booze-soaked planks face-down, the last few inches of descent slowed by Roxanne's firm hands.  A scaled digit digs under your [armor], pulling and tugging.  As each piece is forcibly removed, you're left more and more naked, totally exposed to the heat of the fire and the smooth scales of the lizan's body.  The room lurches when you to try to move and stop her, and you flop back down, ignoring the drunken spin of your surroundings.  Laughing heartily, the pirate leans over you to pin your hands to the table.  While her position has the intended effect of restraining you, it also gives you the enviable ability to feel Roxanne's iron-hard nipples pressing into your back.

You giggle underneath the lizan, your face mopping up the frothy brew that spilled during the previous bout of binge-drinking.  Lapping it up, you forget about your predicament as you adjust to the warm, scaled body overtop you.  Roxanne leaves you to your distractions while she wiggles out of her pants, her tail swaying to counterbalance the now-freed bulk of her member.  The sodden shaft rises to bump your butt, dripping with pre-cum as it wiggles between your cheeks.  It prods your [asshole], rousing you from your drunken stupor and earning a look back, but the pirate begins to tongue the edge of your ear, making you giggle and relax into sexy, alcohol-lubricated acquiescence.

With a slow, steady push, Captain Poisontail forces her drippy tip through your liquor-loosened ring and into your innards.  You grunt in discomfort from the sudden straightening of your colon, unable to take such a beast in silence.  It's enough to stir you from your semi-conscious silence, and you try to ask her to go slower, slobbering and slurring your protests through numbed lips.  "*Relax, my helpless prey.  Don't fight.  Just lie there and take what's coming to you,*" orders the still somewhat-sober lizan while she leers at you with an expression that borders on malice.  Her words ring true, you're drunk and helpless to resist the inches of thick shemale cock sliding into your stretched pucker.[do fx buttChange(floor((30 + (flag.ROXANNE_DICK_SIZE / 4))), true, true, false)]

Too intoxicated to control yourself, your sphincter clenches repeatedly, drawing in a few more inches of Roxanne's thickness.  It packs you completely, filling you in a way that centers all of your limited thoughts on the feel of that bulbous mass inside your anus.  While the lizan is scaled from head to toe, her penis clearly isn't.  You judge by the shape stuffing you that her cock is like that of a human,  a long veiny shaft capped with a rounded crown.  Her balls slap [if (hasBalls())]against your own, the [$ (balls() + 2)] orbs rolling around each other in their sweaty sacks[else][if (hasVagina())]against your [vag], the sweaty orbs growing slick with the moisture of your growing need[else]against your taint, the sweaty skin pressing hard between your bodies[/if][/if].

There's nothing to do but lie there and accept it.  You're too drunk to run even if you did get the aggressive shemale out of your rectum.  Worse still, her 'crew' of male lizans are standing guard in a ring around the pair of you.  Even though they seem focused on protecting against external threats, you know you'd never get past them without tripping over a tail or being snatched by a strong, sober arm. You belch and relax, your face sliding over the booze-slicked table while Roxanne starts to pound away at your stretched [if ((player.tailType > todo("Tail.NONE")))]tail-hole[else]anus[/if].  It begins to feel good[if (hasCock())], very good,[/if] as she bumps and grinds against your deepest places, spurting drops of pent-up need from her swollen shaft.

"*Unf... you're so fucking tight, [name]!  Gods, I hate Ceraph's curse and this wretched world... but your ass... your gorgeous, cock-slurping asshole... it's divine,*" praises Roxanne, smacking your ass-pillows in between her slow, rump-filling pumps.  She continues ranting with her thrusts, picking up the pace while she says, "*So hot... my beautiful, drunken anal slut.  Look at you... you're soaked in your spilt beer, panting while I ream your rump.  Did you even want to win?  I bet you secretly wanted this, didn't you?  Go on, nod and tell me how much you want this.*"

You shake your head no, and are rewarded for your disobedience with a violent, butt-jiggling tail-whip.  Gasping from the pain, your [asshole] contracts involuntarily, milking Roxanne's member for a few more drops of pre.  The aggressive lizard really gets into it, her massive, DD-cup tits pinning you to the table while she smacks your cheeks with her flexible lizan tail.   Pounding and slapping you, she abuses you for every dick-milking squeeze you'll give her, [if (!(perk.Masochist))]until you're voluntarily working your abdominal muscles to avoid the pain.[else]until you're moaning with delight from every butt-reddening strike.[/if]  Breaking under the onslaught, you mewl drunkenly, "*Fuck my assh... plug me with your cum,*" and wonder if you actually meant it.

[if (hasCock())]The constant pressure of her thrusts seems to flow straight to [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')] as if each of Roxanne's prostate-pounding bumps is injecting you with her lust.  [if ((cockTotal() == 1))]It bounces against your belly with your heartbeats, loving the forced anal pressure.  [else]They bounce against your belly with your heartbeats, loving the anal pressure.  [/if]Sticky droplets of pre-cum leak from you, and you can't stifle the pleasured gasps that burst from your maw.[if (hasVagina())]  To your delight and shame, your pussy is equally aroused by the action, musky and wet from the pirate's lewd anal battering.[/if]

[else][if (hasVagina())]The constant pressure of her thrusts seems to flow straight to your [vag], inflaming your moistening labia.  You can feel her mass compressing your feminine organs, rubbing your inner walls against each other.  The sublime internal friction releases your natural lubricants, [if ((wetness() < 2))]sliming your ready vulva.[else][if ((wetness() <= 3))]soaking your ready vulva.[else][if ((wetness() <= 4))]which drip from your ready vulva.[else]which leak in a steady stream from your ready vulva.[/if][/if][/if]

[/if][/if][if ((player.tallness <= 50))]Roxanne shifts forward, placing her tits around your head, letting the smooth scales of her mammoth breasts envelop you in their soft embrace.[else]Roxanne shifts forward slightly, heaving the smooth scales of her mammoth breasts a little further up your back.[/if]  She doubles her pace suddenly, balls slapping loudly into you while she moans and howls lustily.  You feel the telltale bulging of an impending orgasm in your gut, and her balls drag up your [skin.type], preparing to disgorge their steamy cargo.  The lizan grabs your hair and twists her fingers through it while she hilts you, screaming out her pleasure for all to hear.

Your insides froth and churn while they're filled with pent-up lizan cum.  The shemale's balls bounce against you, violently relaxing and contracting in time with the bursts of cream filling your intestines.  Wetness fills you completely, but the spurts go on relentlessly.  Suddenly, small squirts of hot cum escape your tender [asshole], running down Roxanne's still-pulsing balls.  The action smears the cummy lather everywhere, and while the discomfort of being so completely filled rises, the pleasure grows in equal measure until you're twitching and moaning with whorish delight.

Finishing her obscene orgasm, Roxanne sighs, depositing one last creamy dollop into your anal seed-lake.  She coos in your ear, "*That was nice...  I can see you shaking.  Did you enjoy being a loser that much?*"  You nod meekly, blubbering out your embarassed agreement.  "*How pathetic.  You'll probably be back here tomorrow to lose again, won't you?  Such a shameful butt-slut.*"

Roxanne tugs back, but even with the pressure of her reproductive leavings inside you, you keep her pinned inside your depths, squeezing and writhing on her shaft.  She tugs harder and harder, muscles going taut under her shiny purple scales until, with a violent 'POP', she slides free.  You climax at that moment, getting off while a river of cum pours from your gaping asshole.  Crying and moaning, you tremble while your beer-stained lips drool in bliss.[if (hasCock())]  [if ((cumQ() >= 1500))]A torrential outpouring of spunk pours from [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')], leaking in a steady, submissive flow to grow a [if ((cumQ() <= 2500))]puddle[else]lake[/if]below the table.[else]An outpouring of spunk drools from [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')], spurting submissively under the table.[/if][/if][if ((biggestLactation() >= 2))]  Bursts of milk erupt from your pinned [nipple]s, blasting out while you cum to stain the table white.[/if]  As it winds down, you fall into slumber, snoring happily after your violation.

**LATER...**
You wake in the lizan's bed** with a nasty hangover**, her arm curled around your gurgling belly.  From how sore your rear feels, she kept 'winning' at least two or three more times.  Your head is pounding, your [legs] are weak, and you dribble cum with every movement.  It takes some doing to extricate yourself from Roxanne's slumbering form, but you find your equipment and leave, hanging your head in shame under the leering eyes of the caravan-goers.[do fx sexReward("cum", "Anal")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.roxanne_fucks_your_ass_ohgoditshuge"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:461"
todo: 9
---
Gosh, Roxanne is so strong... she's such a good friend to help you into her wagon, even while she has to drag the weight of her huge prick.  The lizan spins you in her arms and kisses you full on the face, her massive tongue battering through your lips to explore the recesses of your still-slack mouth.  A moment later, your sluggish reflexes catch up to the kiss, and you lick and suck at her tongue, clinging to the [if ((player.tallness >= 80))]small [else][if ((player.tallness < 50))]large [/if][/if]shemale for support.  The room sways under you while you struggle to remain upright, tonguing the sweet lizan 'lady' with as much coordination as you can muster.  She laughs and pushes back onto her bed, giggling when you fall onto the mattress with all the grace of a three-legged dog.

"*Ohhh, I've waited for this for so long [name].  You have no idea of the need... it just builds and builds, getting bigger and bigger until every step is a cacophony of pleasure that never ends.  I'm never sated... never rested... I can't even please myself.  I just have to let it grow... and grow until I can find a drunk [if (gender() != 2)]boy[else]slut[/if] like you to slake my need and give me reprieve from the curse,*" explains Roxanne as she shreds her own clothes in a frenzy.  Her lithe, scaly body glitters in the candle-light, the pendulous swell of her breasts nearly threatening to pull your eyes from the blood-engorged beast between her thighs.  Lashing from side to side while she advances, the lizan's tail betrays the rampant emotions surging through her.

The nude newhalf pounces, her thigh-sized monster-cock gushing pre-cum over your belly and twitching in anticipation of the violation to come.  Her need is so cute... endearing even, but it isn't until your gear is being removed that you remember Roxanne intends to hilt that thing inside you.  Your eyes go wide, your mouth stammering and blubbering about how it will never fit.  She places a scaled finger on your boozy lips and whispers, "*Shhhh, don't struggle.  You knew what you were getting into, [if (gender() != 2)]my dear[else]sexy girl[/if].  You wouldn't welch out on a wager, would you?  Besides, it's much too late for you to do anything... my nude, drunken cock-holster.*"

Oh gods, Roxanne's right.  She finished getting you naked while she was talking, and you're completely exposed.  Her hands grab your arm and pull, rolling you onto your front and letting your [legs] hang off the side of her bed toward the floor.  It's such a silly pose that you nearly forget how perfect a target it makes your [butt]!  The now-confident lizan gives your butt-cheek a slap, giggling when you start in surprise.  [if ((player.tailType > todo("Tail.NONE")))]She lifts your tail [else]She spreads your cheeks [/if]to examine your [asshole], licking the ring before she prods it with a gentle fingertip.  The excited pirate exclaims, "*[if ((analCapacity() < 150))]Oh, poor [if (gender() != 2)]boy[else]girl[/if]!  I don't think you can handle me like this.  Let me get the ointment... after all, I want you to come back for more.[else]Oh, wow!  It's so... stretchy.  Mmmm, I won't even have to use the ointment with you.  You're probably used to this kind of thing, aren't you?[/if]*"

[if ((analCapacity() < 150))]Cold slime is rubbed around your pucker, making you shiver before a nozzle is forced completely into the anal ring.  Roxanne squeezes, applying a generous coating of the stuff to your internals before she pulls it out and smiles.  "*That should make it nice and stretchy.  I don't know what I would've done if I hadn't met those goblins!*" exclaims the eager shemale.[else]You shiver as she runs her fingers and tongue around the ring of your pucker, pulling and stretching on it to make completely sure it'll be able to handle the huge injection she plans to push in.  "*Yeah, you're ready - it's already trying to milk my fingers. I can't wait to feel what it does to my cock!*" exclaims the eager shemale.[/if]  You look back over your shoulder, pouting out your lip while you feel the warm dick rubbing up your taint to its target.  Roxanne squeezes your cheek affectionately and hums with pleasure when she finally lines the tip up with the sloppy hole, but she savors the moment, holding back while she leers at your trembling body.

Suddenly, all traces of her hesitation or restraint evaporate; the lizan pushes forwards, burying the first few inches of her massive cock-head into your clutching, gaped backdoor.  [if ((analCapacity() < 150))]Thanks to the ointment, there's little discomfort from the gut-distending penetration.[else]Thanks to your experience with that hole, there's little discomfort from the gut-distending penetration.[/if]  She's so big... unnaturally big.  Roxanne's cock feels so huge that your drunken mind reels as it tries to process the sheer size, comparing it to everything from clubs to tree-trunks.  The lizan sighs with something approaching relief after her head is inside you, squeezed tightly by your anal ring.  She doesn't rest there, and pushes forward again to force your [if ((analCapacity() >= 150))]spit[else]ointment[/if]-slicked ass to accept ever-greater quantities of cock.  Sharp fingernails drag over your [hips][if ((player.skinType == todo("Skin.PLAIN")))], leaving red lines in your unblemished skin[/if] while your hips visibly spread, somehow accepting something a normal human body never could.[do fx buttChange(floor((30 + (flag.ROXANNE_DICK_SIZE / 4))), true, true, false)]

Roxanne stops and pants lustily, her two-foot prehensile tongue hanging into her cavernous cleavage while she strokes the exposed half of her member.  She traces one of her fingers over the swell of your left cheek, letting her nail leave behind [if ((player.skinType == todo("Skin.SCALES")))]a roughly-scratched 'X' on your scales[else]an irritated, red 'X' on your skin[/if].  You whimper from the pain and the awkward fullness, but she asks, "*Should we get that tattooed on there?  A nice red 'X' to claim Roxanne Poisontail's favorite treasure... wouldn't that be nice?*"  A submissive mewl escapes your lips while you try to focus on her words, but the alcohol and complete body distention keep your frazzled consciousness from digesting anything but more cock.

The pressure inside you kicks up a notch once the penetration resumes, sending fireworks of pleasure and pain into your dazed cerebrum.  You cross your eyes, puling and crying while your organs shift to accommodate the bulge that's pushed up past your belly button.  Hands caress your belly, squeezing the mass through your [skin.type], your dazed subconscious taking control to try and cope with the complete reaming of your ass.  Roxanne smirks and looks down, her reptilian gaze wavering between a veneer of complete confidence and lust-mad fire.  Huge globules of pre-cum bubble out every few seconds, soaking your stretched-out innards moments before they're filled with the lizan's encroaching cock.

You breathe in shallow breaths, trying to see just how much more remains; thankfully it looks like there's only a few more inches left to sink up your butt-hole.  Roxanne rubs her palms against the small of your back, pushing hard enough to squish you into the cushions and tighten your prick-packed body around her needy, pulsing shaft.  At last, she bottoms out, her heavy, swollen testes bouncing against your [if (hasBalls())]own[else][if (hasVagina())][vag][else]now-narrow taint[/if][/if], churning and swelling with the heavy load they're ready to disgorge.

"*Oooh... ohh... so good... I don't think that stretched-out rat would feel this good anyhow,*" comments Roxanne, slapping your ass-cheeks back and forth while she remains fully inserted, enjoying the inadvertent cock-massage your wriggling, dick-distorted body dispenses.  She moans and pants, "*I-uh... I think I'm gonna... cum soon.  So tight... by the sea-god, I love your ass!*" Her hands grab you and squeeze while her balls draw tight up against the base of the pirate's bloated dick.

"*I'm cuuuuUUUUUMMMMMMIIIIIIIING!*" she wails with banshee-like volume, nearly giving you a headache from her screeching pleasure.  Her base bloats, forcing your violated backside ever-wider as her massive cum-vein engorges with seed.  You writhe on the end of the heavy cock-spear while your intestines fill with a week's worth of seedy, cursed payload, rumbling and sloshing while they're packed.  It's too much for your fragile psyche to bear, and the complete violation of your inebriated, lusty form sets off a body-wrenching orgasm.  Your eyes cross, then roll back as your body spasms around the lizan's spit-roasting shaft.  The pleasure cascades through you, washing away the discomfort and pain of the act throughout your orgasm, and before you can come back down, you slip into unconsciousness[if ((hasCock() && (cumQ() >= 1000)))], drooling spit into the huge puddle of cum you made on her bed[else][if ((hasVagina() && (wetness() >= 4)))], drooling spit into the sloppy puddy of fem-cum you splattered on the mattress[/if][/if].  **You'll wake and head back to camp with a massive hangover.**[do fx sexReward("cum", "Anal")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.big_booty_roxanne_contest_loss"
npc: "roxanne"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:524"
todo: 6
---
Gods, your head is swimming!  The room is pitching from side to side, and you [if (gender() != 2)]chuckle[else]giggle[/if] as you idly wonder if this is what it would be like aboard Roxanne's ship.  Still, the well-endowed shemale doesn't seem to mind your tipsy bumbling in the slightest.  She hooks her hands under your [butt] and squeezes the spacious ass-flesh appreciatively, then growls, "*Such a nice, round ass; perfect for stuffing with cock!  You're wasted as a champion.  You'd make a better cabin-[if (gender() != 2)]boy[else]girl[/if],*" into your ear as she drags you towards her wagon.

Wooden planks rattle as you're pushed against the door, your cushiony cheeks smushing out to the sides to stretch your [armor].  The busty victor nuzzles your neck, leaving lewd, drunken licks all the way up to your chin.  Her moist sighs wash over you as she begins to pant faster and faster, her quickening arousal all but stealing the breath from both of your mouths.  Squishing up against your thigh, the lizard's semi-flaccid member is slowly filling, growing harder and harder as it floods with burgeoning passion.  At some point it escaped the pirate's imprisoning leather pants, and you drunkenly look down at it.

Reflexively, Roxanne's penis grows once you look down at it, gaining four or five inches in seconds.  It pauses for the split-second before its owner's next heartbeat, and then it expands again.  This time, it lurches upward, the sensitive glans bouncing off your [hips] before coming to rest against your belly.  The inflating cockflesh slides up to your [chest], leaving a trail of glistening pre-cum as it goes.  Roxanne coos, "*Oooh, let's get you inside before we make too much of a scene!*"

The next moment, you're stumbling inside, manhandled up against a bed before being forcefully bent over it.  Groaning, you drunkenly hug one of the pillows as you settle into the odd posture.  Shit; you're gonna get fucked, aren't you?  You try to get up, but the room spins, and pieces of your [armor] are disappearing with alarming rapidity.  Crack!  A hand smacks across your [butt] hard enough to make your [hips] sway and set your copious flesh jiggling!

"*Such a big, beautiful butt you've got here,*" Roxanne mumbles, squeezing one of the cheeks, her fingers disappearing into the mound of flesh.  "*I can't get enough of thick, cock-craving sluts like you.*"

The intoxicated shemale massages your derrière passionately as she works her pants zipper open.  Her heavy, cum-filled balls pop out, swinging freely.  Moments later, Roxanne's leather trousers are kicked away, and her jacket joins them.  She exhales in relief and takes the opportunity to get a feel for your [butt], kneading the generous flesh in lustful appreciation while her cock grows and sways dangerously above.  Drops of hot lizard-pre splash onto your back - Roxanne's excitement distilled into pure, liquid form.  You moan and relax under your more sober compatriot's ministrations.  It feels goooood, so good you forgot why you were trying to get up a moment ago.  You let yourself sink into the mattress, your muscles going slack, your body open and utterly exposed to her powerful fuckmeat.

Drops of liquid lizan love spatter across your asscheeks when Roxanne pulls herself back, and she comments, "*You've got a beautiful ass, [name].  So thick, soft, and... shiny.*"  Narrow, reptilian fingers slide through your ass-cleavage, smearing the pirate's natural lubricants everywhere and circling your [asshole] with slow strokes.  You clench at the first touch, an instinctive reaction to the probing, but the newhalf's insistent caresses slowly win your drunken, pleasure-hungry mind (and hole) over.  "*Atta [if (gender() != 2)]boy[else]girl[/if]!*" the lizard exclaims encouragingly.

After all that alcohol, kissing, and sensuous groping, you feel eager and ready to go, suddenly hungry for the pending, plus-sized violation that your lizan lover has been saving up for you.  You sigh into your pillow as Roxanne's bulbous cock-tip lines up with your [asshole], the muscles of your sphincter quivering in anticipation.  Slurring drunkenly, you beg, "*Put it... put it in already... I'm ssho fukkin' horny!*"

Roxanne gleefully slaps your [butt] and counters, "*I'm getting ready, ya greedy butt-slut!*"  She groans, and you feel some of her syrupy pre slipping through your well-lubed ring.  Despite her words, she's ready to go and just as ready to blow.  She edges her fluid-dribbling invader past your gate and suddenly thrusts, forcing you open and battering her way into your rectum with one hard push.  As big as she is, only her tip and the first few inches get in, but you feel as if you're about to be split in half.  The pulsating, fleshy spear twitches happily from the warmth of your innards and the squeezing of your big, rounded booty.[do fx buttChange(floor((30 + (flag.ROXANNE_DICK_SIZE / 4))), true, true, false)]

[if (hasCock() == true) "[EachCock] twitches, only half-hard and yet trembling from the light bumps your poor prostate receives.  You moan and give a saucy wiggle as your ass caresses the bulbous invader, pulling it deeper to rub up against your anal G-spot.  A tiny jet of pre squirts on the bedsheets, foreshadowing the fun to come."][if ((hasCock() && hasVagina()))]  [/if][if (hasVagina() == true) "Meanwhile, your [vagina] gets slicker and slicker, your lust permeating the air with potent female musk.  Oh, if only Roxanne would fuck you there too!"]  Roxanne grunts, "*That's a good girl...[if (!(hasVagina()))] Oh, I know you don't have a pussy, but tonight, you're my big-bootied, cum-dumpster bitch![else]Oh, you'll make such a great anal cum-dumpster for me.  Your poor pussy will be so cum-starved, but you'll be so stuffed with jizz that you'll look pregnant anyhow![/if]*"

You whimper as Roxanne thrusts herself further forward, burying another few inches of potent lizard-cock inside you.  Its sheer size shifts your innards slightly, and you're sure there must be a visible bulge on your tummy by now.  The shemale sighs blissfully and continues to work her dick further and further inside you.  Finally, when you feel you can fit no more, her large, quaking testes press against your rump.  If you didn't have such a round ass, she'd probably still be trying to go further inside, but your plump derrière actually helps to distance her from your vulnerable pucker - by a bit.

Sighing with relief, your body shudders softly as you adjust to the meat-spear inside you, slowly relaxing until your stretched butt-cunt more comfortably fills the role of Roxanne's fuck-toy.  She exhales happily and places her smooth palms on your shoulders, gripping you firmly before she pushes again.  You squeal in distress as at least another inch of the pirate's gigantic dong slides inside you, her hips and balls smushing your jiggly cheeks out to the side.  Her sack must be painfully pressing into you by now, but Roxanne doesn't relent.  She holds you there, forcing you to hold even more than before.

The drunken, scaled dick-girl pulls most of the way out a few seconds later, teasing, "*Feeling empty, dear?  I'll fill you up, my cabin-[if (gender() != 2)]boy[else]girl[/if],*" before plunging back in.  Roxanne's hips begin to pump your gaping asshole with practiced efficiency, every stroke smearing her rounded cock-tip [if (hasCock() == true) "across your pre-greased prostate.  You cannot help but moan in forced bliss." else "through every sensitive part of your body, hard enough to make you shiver from the onslaught of sensation."] Roxanne cries out ecstatically and shoots large globules of fluid into your rectum.  Muffled, wet squishes and audible liquid churning can be heard from your guts, but you're pretty certain it's still only pre-cum.

You're openly moaning and gasping, your face pressed into the mattress by the hard-fucking lizan.  She pounds you faster and faster, breathily exulting in the pleasure each time she bottoms out against your gigantic backside.  You can't help but clench and squeeze either - your body is being battered relentlessly.  Your sphincter convulses around the thick cock, and when you can't take anymore, you cum, babbling drunkenly and submissively.

Roxanne moans, "*Here... it... coooomes!*" and thrusts herself into you hilt-deep and hard enough for her balls to leave a mark on your cushiony butt.  Eruptions of gooey spunk go off inside you, slowly enlarging the visible bulge in your belly from tip to base, culminating in a spray of spooge from around the edges of Roxanne's still-squirting cock.  Jizz drips down your [legs], pooling on the ground.  At the same time, your bloated belly is starting to look fairly pregnant.  It slowly balloons out, leaving your poor tummy totally, utterly filled.  You get so used to the sensation that when Roxanne finally slows, you're roused from your post-orgasmic haze[if (hasCock() == true) ", dimly aware of the mess you've made of Roxanne's bedsheets"].  [if (cumQuantity >= 1000) "Her bed is utterly drenched, with huge spooge-bubbles dribbling down in thick rivers to puddle on the wet floorboards.  Oops.  "]Roxanne pulls out unceremoniously, releasing a torrent of white from your abused back-door.

Your strength is gone, either from booze, or the incredible reaming and creaming you just took.  In any case, you slump over into the mess[if (hasCock() == true) , falling asleep in your own spooge].

**LATER...**
You wake in the lizan's bed, her arm curled around your gurgling belly.  From how sore your rear feels, she probably kept 'winning' at least two or three more times.  Your head is pounding, your [legs] are weak, and you dribble cum from your ass with every movement.  It takes some doing to extricate yourself from Roxanne's slumbering form, but you find your equipment and leave, hanging your head in shame under the leering eyes of the caravan-goers.[do fx sexReward("cum", "Anal")][do fx addCurse("int", 1, 2)]

<<<SCENE>>>
---
id: "roxanne.roxanne_drinking_contest_lose_deliberately"
npc: "roxanne"
image: null
gates: []
effects: []
choices: [{"label": "Cunnilingus", "goto": "roxanne.roxanne_cunnilingus", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest_lose_deliberately#3:0\", 20))))) && (hasVagina())"}, {"label": "Fellatio", "goto": "roxanne.roxanne_gives_a_blowjob", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest_lose_deliberately#3:0\", 20))))) && (hasCock())"}, {"label": "Rimming", "goto": "roxanne.roxanne_rimjob", "if": "(!(((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll(\"roxanne.roxanne_drinking_contest_lose_deliberately#3:0\", 20)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/Bazaar/Roxanne.as:135"
todo: 4
---
Roxanne [if ((flag.ROXANNE_DICK_SIZE >= 200))]stumbles over her huge manhood, working towards[else]saunters over to[/if] the demonic-looking deer-taur working the tap and gives him a weighty gem-pouch, covering the cost of the contest and her mates' drinking in advance.  She lets the keg-keep top off the mug and throws it back, easily draining it with a few practiced swallows.  Her tail slaps the table in front of you as she teases, "*Are you going to check me out all day or get smashed?  Come on!*"

You take the mug and hand it to the tainted 'taur working the tap.  [if ((((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) <= 0) || (flag.ROXANNE_LAST_RESULT == 2)))]He smirks at you as he fills it, radiating amusement at your attempt to out-drink Roxanne Poisontail.  It seems the locals don't believe you can win[if ((flag.ROXANNE_LAST_RESULT == 2))] after your last humiliation.[else] against such a renowned foe.[/if][else]He leers at Roxanne as he fills your mug, remembering her last defeat and likely wishing he could feel her tongue as you did.[/if]  You [if (((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) < 3))]hesitantly sniff at the brew, taking in its dark color and heady, hoppy aroma before[else]smile and lick your lips, inhaling the hoppy aroma before[/if] you slam the dark beer back and swallow.

[if (((flag.ROXANNE_TIMES_WON + flag.ROXANNE_TIMES_LOST) <= 0))]"*You call that drinking?  Watch and learn, [if (gender() != 2)]brother[else]sister[/if]!*" shouts Roxanne triumphantly as she holds her mug aloft overhead.  The frothy beverage begins to pour out, an amber waterfall of intoxicant raining down towards the lizan's face, but the canny pirate is ready for it.  She opens her jaw and extends her tongue, over two feet of the pink-hued organ, catching the alcoholic downpour and funneling it past her smiling lips.  Finished, she belches loudly and pumps her hips at you rudely.  "*I hope you're ready to get fucked!*"

[else][if ((flag.ROXANNE_TIMES_WON == 0))]"*You still drink like an amateur.  Still, it doesn't surprise me that you came back to old Captain Poisontail for a bout with my little manhood,*" teases the lizan pirate as she wraps her tongue around the handle and lifts it to her lips, gulping the entire thing in one huge, throat-relaxing chug.  Roxanne belches loudly and pumps her hips at you as she says, "*Ready for another fucking?*"

[else][if (((flag.ROXANNE_TIMES_WON > 0) && (flag.ROXANNE_TIMES_LOST <= 0)))]"*Last time I wasn't ready!  Well, I guess it's on!  This time I won't lose, and you can bet I'm gonna ride you twice as hard for payback!*" Roxanne shouts with a feigned air of confidence.  She downs her drink quickly, foam frothing at the corners of her draconian muzzle in her hurry not to be outdone by you.  As you watch, she licks her lips and shivers, fidgeting uncomfortably while her cursed cock gets a bit harder in her pants.

[else][if (((flag.ROXANNE_TIMES_LOST > 0) && (flag.ROXANNE_LAST_RESULT == 1)))]"*Don't get cocky, pup.  Roxanne Poisontail has defeated and claimed bigger sailors than you in her lifetime.  That last time was a fluke,*" she proclaims.  The determined lizan swishes her full mug around for a moment before downing it in one huge, throat-bulging gulp.   Her prehensile tail slaps your [butt] without warning, and she chuckles when you nearly lurch out of your seat in surprise.  "*That's just a warm-up.*"

[else]"*Don't you realize any previous victory was a fluke?  Watch and learn pup,*" taunts Roxanne as she devours her mug in a single, throat-bulging swallow.  You chuckle, an involuntary burp interrupting your mirth as the piratical lizan pumps her hips at you rudely, her bulging manhood clearly outlined in the suddenly-tight trousers.  "*I can't wait to bury this thing inside your ass again!*"

[/if][/if][/if][/if][if (!(todo("autoLose")))]The 'taur at the tap quickly grows bored with the constant bantering between the scaly swashbuckler and yourself, only bothering to look your way when the two of you walk back for a refill.  The gluttonous chugging that started the contest gives way to a more languid pace as you and Roxanne become increasingly intoxicated, slowing down in hopes that the other will be judged unfit first.  It does get a little hard to focus with the way she's constantly eyeballing you, and her curvy figure and [if ((flag.ROXANNE_DICK_SIZE >= 200))]massive, seam-ripping bulge[else]hard-to-hide bulge[/if] give you more than an eyeful every time you return her leer.  Still, the scaly shemale must be feeling the same way, judging by the large damp spot her cock is making.

[do stat lust += 25][else]The 'taur at the tap quickly grows bored with the constant bantering from Roxanne and the flirting you shower the lizan in.  You down your drinks quickly, even sneaking refills while the lizan is distracted in order to speed your inevitable loss.  She looks at you, clearly checking you out while you unabashedly fixate on the pulsing mass of cock-flesh that strains her oh-so-tight pants.  Roxanne stops drinking and walks over to you, a little unsteady but still in control of herself, and pulls your head against her groin, letting you nuzzle it while she puts filled mugs in your hands.  "*Go on and drink... good [if (gender() != 2)]boy[else]girl[/if],*" she coos when you turn to the side and swallow more of the delicious brew.

[/if][if (((((player.tallness * ((player.thickness + 100) / 200)) * (player.tou / 100)) + flag.ROXANNE_BONUS_SCORE) < (45 + roll("roxanne.roxanne_drinking_contest_lose_deliberately#3:0", 20))))][do flag ROXANNE_TIMES_LOST += 1][do flag ROXANNE_LAST_RESULT = 2][do flag ROXANNE_BONUS_SCORE += 10]Giggling and nearly tripping up on your own [feet], you stumble up to the corrupted deer-taur.  He looks at your wobbling stance, nearly-vacant eyes, and dopey grin before he shakes his head from side to side and says, "*No.*"  [if (!(todo("autoLose")))]Nooooo! You're cut off! That means Roxanne won...[else]Yessss!  You finally got so drunk that Roxanne has no excuse not to pack your drunk ass full of lizan-spoo![/if]  A scaled hand slaps your [butt] spinning you around to fall drunkenly into the pirate's soft, cushy chest.  "*Don't worry, I'll be gentle,*" she whispers, hooking an arm around your sagging frame.[if (((((player.butt.type > 12) && (player.tone <= 50)) && (flag.ROXANNE_TIMES_LOST > 1)) && (roll("roxanne.roxanne_drinking_contest_lose_deliberately#4:1", 2) == 0)))][do goto roxanne.big_booty_roxanne_contest_loss][else][if ((flag.ROXANNE_DICK_SIZE >= 200))][do goto roxanne.roxanne_fucks_your_ass_ohgoditshuge][else][do goto roxanne.roxanne_reams_you_normal][/if][/if][do flag ROXANNE_DICK_SIZE = 1][else][do flag ROXANNE_TIMES_WON += 1][do flag ROXANNE_LAST_RESULT = 1][do flag ROXANNE_BONUS_SCORE += 4]Laughing uproariously, you watch with a bemused expression while Roxanne tries to stumble up to the tap, tripping over her tail three times before she finally manages to ask for another mug.  The partly-corrupted deer-taur shakes his head and folds his arms across his chest.  She's been cut off!  You win!  The lecherous lizan stamps her heeled boot in the dirt before tramping back over to you, hips swaying drunkenly.  She trips on her tail again, this time falling face-first into your lap.  Hiccuping drunkenly, Roxanne slurs, "*Well at leasht I don't havta go far to give you your winningshh, huh?*"

The other lizans are looking at you with a watchful eye.  It looks like you'll have to stick by the terms of the contest.  What manner of oral service do you make her provide?[/if]
