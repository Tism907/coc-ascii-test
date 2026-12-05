<<<PACK>>>
<<<SCENE>>>
---
id: "vala_scene.free_valaz_loose_coochie"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "vala_scene.vala_gets_sexed", "if": "((gender() > 0))"}, {"label": "Reject", "goto": "vala_scene.reject_fucking_vala"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:61"
todo: 0
---
**New scene is unlocked in 'Recall' menu!**

You search the room for a way to free the fairy from her shackles and find an ugly, iron key that looks like a promising candidate. Opening the rusted metal with a teeth-clenching screech, the girl slumps to the ground in an ungainly heap. The fall seems to have roused her, at least, because she blinks, slowly, several times before lifting her head to stare blankly at you. You try to explain that she's free, but it's clear that thoughts are travelling through a pretty thick haze of abuse, so you take a moment to let her gather herself. When she's managed to assemble what wits are left to her, she slowly curls her mouth into a hopeful smile. "*How can Bitch please Master?*" she asks in an innocent voice tainted by husky desire.

You bend down to comfort the girl and offer her a shoulder to lean on as you help her to her feet. As you expected, the weight of her milky tits nearly surpasses the rest of her body. She clings to you happily, stroking and rubbing her bare skin against your body. She is adamantly ignoring your efforts to dissuade her amorous advances, merely cooing "*master*" and "*pleasure*" over and over again.

<<<SCENE>>>
---
id: "vala_scene.vala_gets_sexed"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:74"
todo: 1
---
[do stat lust += 33]

<<<SCENE>>>
---
id: "vala_scene.left_vala_alone"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Use", "goto": "vala_scene.use_vala", "if": "((gender() > 0))"}, {"label": "Wake", "goto": "vala_scene.wake_vala_up_before_you_go_go", "if": "((gender() > 0))"}, {"label": "Shouldra?", "goto": "shouldra_follower.shouldra_meets_corrupt_vala", "if": "((fn(\"shouldra_follower.followerShouldra\") && !(status.ShouldraOff))) && ((player.lust >= 33))"}, {"label": "Use Honey", "goto": "vala_scene.heal_vala_honey", "if": "(item.PURHONY)"}, {"label": "Use Pearl", "goto": "vala_scene.heal_vala_pearl", "if": "((flag.FACTORY_SHUTDOWN == 1)) && (item.P_PEARL)"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:159"
todo: 0
---
**New scene is unlocked in 'Recall' menu!**

[if (((flag.INVESTIGATED_VALA_AFTER_ZETAZ_DEFEATED == 0) || (flag.TIME_SINCE_VALA_ATTEMPTED_RAPE_PC == 0)))]Having dispatched the foul master of this cavern, you return to the broken fairy. She is lying as you left her, apparently still as oblivious to the world beyond her pussy and asshole as before. You try to rouse the girl from her near comatose state, but she responds only in terse, disjointed phrases. When you urge her to leave the dungeon, she seems confused and refuses. When you offer to shelter her at your camp, she grows panicked, apparently so inured to her captivity that the thought of freedom frightens her into paralysis. Nothing you say seems to reach her dulled brain and you realize that even if she were willing to come with you, having a broken, drugged, branded fairy at your camp might alienate your friends or send the wrong message to potential allies. There's nothing for it- you're going to have to leave her here.

At the very least, you make sure she's provided for. You clear the pollution clogging the natural water source that pours in from one of the ceiling hoses and you gather what untainted food you can. You take a rag to the placard over her chains and clear the imp graffiti from the bronze plate, revealing the name under the muck. As you suspected, the broken fairy was once called 'Vala' and you make a note of it. Maybe you'll visit her again, to give the poor girl some of the pleasure she's grown addicted to.[do flag INVESTIGATED_VALA_AFTER_ZETAZ_DEFEATED += 1][do flag TIME_SINCE_VALA_ATTEMPTED_RAPE_PC = 6][else][if ((flag.TIME_SINCE_VALA_ATTEMPTED_RAPE_PC > 0))]Vala is still here, the thought to escape apparently never even crossing her vacant mind. The pale-skinned, whip-thin fairy looks slightly healthier than before, now that you've cleared out the rapists who used her for an hourly cum-dump. Her purple hair even sparkles with pink light regularly. Her pink eyes remain empty, however, her pupils no more than pinpoints in lusty oceans. She's still senseless from your last encounter, her body smeared with your juices and her sex pulsing, bloated and engorged from the pounding you gave her. Trying to use her again so soon wouldn't be terribly pleasant for you, and besides, you're better than a pack of filthy imps, right? Better to give her a chance to recover.[else][if ((flag.TIME_SINCE_VALA_ATTEMPTED_RAPE_PC == 0))]Vala is still here, the thought to escape apparently never even crossing her vacant mind. The pale-skinned, whip-thin fairy looks slightly healthier than before, now that you've cleared out the rapists who used her for an hourly cum-dump. Her purple hair even sparkles with pink light regularly. Her pink eyes remain empty, however, her pupils no more than pinpoints in lusty oceans. Although there's no one to lock her manacles, she seems to prefer sleeping in them, and has propped herself up, shackles about her wrists, hanging limply in the air, unaware of your presence. It's good to see that she's doing well, but you know any attempt at conversation would be about as productive as talking to a fairy-shaped onahole. Her apple-bottomed ass sways with each breath, pussy dripping lube even in her sleep.[/if][/if][/if]

What would you like to do to her?[if ((!(item.PURHONY) && !(item.P_PEARL)))]If you had the right materials, you might be able to mix something to heal the damage her captors have done to the fairy's mind.

[/if][if (item.PURHONY)]Pure honey is known for its cleansing properties. Why not try it on the faerie?

[/if][if (((flag.FACTORY_SHUTDOWN == 1) && item.P_PEARL))]Nothing can reverse corruption effects as good as the pearl given by Marae itself. But... is it *really* the only way? You ***might*** find a better use for it.

[/if]

<<<SCENE>>>
---
id: "vala_scene.heal_vala_honey"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:205"
todo: 1
---
[do fx consumeItem("PURHONY", 1)][do flag VALA_HEALED_HONEY = 1]You're not sure if Pure Honey will do the trick, but it seems like the most likely candidate. You set the broken girl down and step over to the alchemy table. She clings onto your [if (isNaga())]tail[else][$ todo("player.leg()")][/if] as you walk, and you end up dragging her across the dungeon floor, leaving a trail of her cum behind you. Before things can get too out of hand with the needy girl, you pull out the vial of Pure Honey and arrange the equipment in front of you. Using the cleanest of the pipettes, you take a small portion of the honey and mix it with what you hope to be water, diluting the rich mixture to a less viscous state. Working quickly, you manage to produce a draught that the weak girl can tolerate. By now, she's managed to work her way to a sitting position and is grinding her dripping sex against your [foot]. You lean down and hold her nose to make her open her mouth. She gleefully opens wide, tongue thrashing about in anticipation. You pour the sweet-smelling concoction down her anxious throat and begin to re-cork the rest of your honey.

The effects of your cure are more violent than you expected. The fairy thrashes wildly, causing you to drop your bottle of Pure Honey, sending it spilling over the table, shattering the delicate equipment and ruining the unlabeled concoctions within. Moving to keep the girl from hurting herself in her seizure, you hold her head against your chest and wait out the wild bucking. Gradually, her motions slow and her breath calms to a more normal pace. When she looks back up at you, her eyes are clear at last, the pollution of lust burned away by the honey's restorative properties. She gives you a genuine smile and speaks with a voice like the rushing of wind over reeds. "*Thank you. I cannot express my gratitude for what you've done. The fate you've saved me from was worse than any death these wretched creatures could have subjected me to.*"

She tries to stand and falls back on her ass, the unbalancing weight of her corrupted breasts still surprising. She seems surprised at first, but her laughter is rich and eases your heart even just to hear it. "*Oh my, I have changed a bit, haven't I? Still, any deformity is worth restoring my mind. Please, let me introduce myself.*" She flaps her thin, fey wings rapidly and their lift is enough to allow her to stand. "*I am Vala, and I used to be a fairy, like my sisters. I was captured by the demons of this place and used to amuse them between sexual releases. The lord of this place, in his dark designs, thought it would be better to use me for sexual release instead. They fed me such terrible drugs, to make me grow to a more pleasing size. They bound me in this room with these,*" she cups her absurdly large tits, "*weights. When my wings grew strong enough to carry my inflated body, they switched to chains instead. They used me terribly and, in time, I forgot who I was. Pleasure was all that mattered. But you have saved me, and now it is all but a bad dream.*" She flutters up to kiss your forehead. "*I must taste the sweet open air and return to my sisters, but please try to find me once you are done here. I wish to repay your kindness.*"

Leaving the way you came, Vala makes her exodus from the abyssal cavern. Despite her savagely warped body, you do not doubt that her renewed vigor for life will let her achieve some measure of happiness again. You feel like you've managed to do a truly selfless thing in this den of iniquity. Defeating monsters is satisfying, but it is the lives you save that really make you feel like a hero. You sigh contentedly and wonder where she'll end up, now that she's been given her life back.[do flag FREED_VALA = 1]

<<<SCENE>>>
---
id: "vala_scene.heal_vala_pearl"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:225"
todo: 0
---
[do fx consumeItem("P_PEARL", 1)]A soft, warm breeze rustles your [hair] and for a moment the foul stench of the dungeon vanishes, setting your mind at ease and draining the tension that has been building in your gut. In a moment of clarity, you remember the beautiful Pure Pearl that Marae granted you as a reward for shutting down the demons' factory. It seems only right to use the goddess' gift to rescue one of her wayward children. Perhaps she gave it to you for this very reason? The oblivious girl has managed to work her way to a sitting position and is grinding her dripping sex against your [foot]. You lean down and gently lift her chin up, bringing her empty, pink eyes to stare into yours. Mistaking the gentle motion for a command, she gleefully opens wide, tongue thrashing about in anticipation. You place the pink pearl at the fairy's lips and she wraps her mouth around the pale jewel, trying obediently to swallow it. However, the little fairy's mouth is far smaller than you would've thought and the pearl seems stuck just behind her teeth, like a pink ball-gag. She coos a muffled moan and begins to masturbate without breaking eye contact with you.

Not exactly what you had in mind. It looks like you're going to have to be a bit more forceful.  You stoop down and take the fairy's head in your arms. Placing your fingers on the drool-soaked orb wrenching her mouth open, you begin to shove the pure pearl into her throat. With ecstatic joy, she swallows as hard as she can, trying to accommodate this new, exciting insertion. The gem squeezes past her tonsils and is forced into her esophagus with an audible 'pop!' the mass of the pearl leaving an orb-shaped bulge in her throat. Her masturbation becomes frenzied as she begins choking on the gem and you hurry to stroke the girl's neck, coaxing the pearl down, out of her windpipe. Finally, it drops into her stomach and the change is immediate. Just as she climaxes, her empty pink eyes focus and sharpen, the lusty haze fading as Marae's gift burns away the pollution of the imps' drugs and rape. She gives you a genuine smile and speaks with a voice like the rushing of wind over reeds. "*Thank you. I cannot express my gratitude for what you've done. You are a godsend, hero. I will never forget what you've done for me.*"

She tries to stand and falls back on her ass, the unbalancing weight of her corrupted breasts more than her atrophied legs can handle. She seems surprised at first, but her laughter is rich and hearing it eases your heart. "*Oh my, I have changed a bit, haven't I? Still, any deformation is worth restoring my mind. Please, let me introduce myself.*" She flaps her thin, fey wings rapidly and their lift is enough to allow her to stand. "*I am Vala, and I used to be a fairy, like my sisters. I was captured by the demons of this place and used to amuse them between rutting sessions. The leader of them, however, thought it would be better to use me for sexual release instead. They fed me such terrible drugs, to make me grow and to bind me with these,*" she cups her absurdly large tits, "*weights. They used me terribly and, in time, I forgot who I was. Pleasure was all that mattered. But you have saved me, and now it is all but a bad dream.*" She flutters up to kiss your forehead.

Leaving the way you came, Vala makes her exodus from the abyssal cavern. Despite her savagely warped body, you do not doubt that her renewed vigor for life will let her achieve some measure of happiness again. You feel like you've managed to do a truly selfless thing in this den of iniquity. Defeating monsters is satisfying, but it's the lives you save that really make you feel like a hero. You sigh contentedly and wonder where she'll end up, now that she's been given her life back.[do flag FREED_VALA = 1]

<<<SCENE>>>
---
id: "vala_scene.use_vala"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:244"
todo: 1
---
[do stat lust += 60]You shrug. The girl is so hopelessly lost in pleasure that you doubt she could ever return to the real world anyway. There doesn't seem to be any more demons around, and it'd be a good idea to relieve the tension that's been building in your gut since you stepped into this wretched place. Besides, you chuckle as you strip off your [armor], you've always wondered what it'd be like to take a fairy.

<<<SCENE>>>
---
id: "vala_scene.wake_vala_up_before_you_go_go"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:305"
todo: 1
---
[do stat lust += 999]

<<<SCENE>>>
---
id: "vala_scene.reject_fucking_vala"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:397"
todo: 0
---
[if ((flag.TIMES_PC_DEFEATED_VALA == 0))]The fairy's weak insistence has begun to get obnoxious. What kind of prisoner dry humps her rescuer? Actually, if the heavy flow of lubricating girl cum dripping out of her pussy is any indication, it's the wettest humping you've had with your [armor] still on. You seize the girl's shoulders and hold her up, pushing her away from your goo-stained lower body. You assure the girl that you won't be having sex with her here. It's far too dangerous, you tell her, to leave yourself vulnerable right now. You'll take her to safety when the demons are defeated. You try to impress on her the importance of speed and stealth, but you might as well be talking to a big-breasted brick wall. When she makes a grab at your crotch, you've had enough and throw her back.

The fairy gathers herself and raises her eyes to you, mad passion whirling in their pink depths. "*But Bitch is horny!*" she demands, madly. Her wings gain sudden life, flapping rapidly to pull her frail body off the floor. Hovering before you, she curls her fingers into desperate claws and rakes at you. She's too far gone, you realize. You're going to have to fight the broken fairy![else]What's wrong with this fairy? You've already beaten her once, but she's still dripping and grinding against you. If anything, it's even wetter than the last humping the sex-addicted faerie forced on you. You seize the girl's shoulders and hold her up, pushing her away from your goo-stained lower body once again and re-iterate that you won't be having sex with her right now – you have other tasks that need your attention.  It doesn't work, and once again she makes a move towards your crotch.[if ((flag.TIMES_PC_DEFEATED_VALA_AND_RAEPED > 0))]  You smirk in wonder at the horny little slut.  You guess you'll have to put her back into her place and give her another dose of 'love'.[/if]

The fairy stumbles up and fondles herself madly, already looking close to defeat. "*Bitch doesn't want to leave masters!  Masters have good cum.  Let bitch show you how wonderful it tastes.*" she demands, madly. Her wings gain sudden life, flapping rapidly to pull her frail body off the floor. Hovering before you, she curls her fingers into desperate claws and rakes at you. She's too far gone, you realize. You're going to have to fight the broken fairy, AGAIN![/if][do combat Vala]

<<<SCENE>>>
---
id: "vala_scene.vala_fight_victory_fuck"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:424"
todo: 1
---


<<<SCENE>>>
---
id: "vala_scene.purified_faerie_bitch_bar"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:503"
todo: 0
---
[if ((flag.FREED_VALA == 0))][else][if (((time.hours >= 12) && (time.hours <= 21)))][if ((flag.FUCKED_VALA_AT_BAR_TODAY > 0))]

The fluttering fairy drops a complimentary drink off at your table with a sly wink. You can't help but notice that she's leaving a clear trail of girl cum as she flies past, the cummy trail leaking from between her legs. Lingering testimony of the break you took with her, no doubt. She seems a bit busy right now, but maybe if you checked back tomorrow, she'd be able to take the time to thank you again, tomorrow.[else]

A short figure flutters around the bar, a tray of drinks suspended awkwardly by both arms, carefully moving from table to table, dispensing liquor and taking orders for the bartender. The barmaid appears to be Vala, the fairy you rescued from Zetaz's dungeon. It seems like she's found a home in Tel'Adre.[if ((gender() > 0))]  You could speak with her if you wished to.[else]  Speaking to her might be better after you get a gender...[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "vala_scene.choose_vala_in_bar"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "vala_scene.cleansed_first_remeet", "if": "((flag.ENCOUNTERED_VALA_AT_BAR == 0))"}, {"label": "Faeries", "goto": "vala_scene.faerie_orgy_fuck", "if": "((((!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && !((flag.SHOULDRA_MET_VALA == 1))) && !((((time.hours == 20) && (roll(\"vala_scene.choose_vala_in_bar#1:0\", 2) == 0)) && hasCock()))) && ((flag.WEEKLY_FAIRY_ORGY_COUNTDOWN == 0)))"}, {"label": "Worries", "goto": "vala_scene.worries", "if": "((((!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && !((flag.SHOULDRA_MET_VALA == 1))) && !((((time.hours == 20) && (roll(\"vala_scene.choose_vala_in_bar#1:0\", 2) == 0)) && hasCock()))) && ((todo(\"ValaFairyQueenQuest\") == 0)))"}, {"label": "Scepter", "goto": "vala_scene.scepter", "if": "((((!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && !((flag.SHOULDRA_MET_VALA == 1))) && !((((time.hours == 20) && (roll(\"vala_scene.choose_vala_in_bar#1:0\", 2) == 0)) && hasCock()))) && ((todo(\"ValaFairyQueenQuest\") == 2)))"}, {"label": "Scepter", "goto": "vala_scene.scepter2", "if": "((((!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && !((flag.SHOULDRA_MET_VALA == 1))) && !((((time.hours == 20) && (roll(\"vala_scene.choose_vala_in_bar#1:0\", 2) == 0)) && hasCock()))) && ((todo(\"ValaFairyQueenQuest\") == 3)))"}, {"label": "You", "goto": "vala_scene.cleansed_vala_repeat_brain_fucking", "if": "(!((flag.ENCOUNTERED_VALA_AT_BAR == 0)))"}, {"label": "Cum Bath", "goto": "vala_scene.vala_cum_bath", "if": "(!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && (hasCock())"}, {"label": "Big You", "goto": "vala_scene.vala_big_you", "if": "(((!((flag.ENCOUNTERED_VALA_AT_BAR == 0))) && ((fn(\"shouldra_follower.followerShouldra\") && !(status.ShouldraOff)))) && ((flag.SHOULDRA_MET_VALA > 0)))"}, {"label": "Leave", "goto": "tel_adre.bar_tel_adre", "if": "(!((flag.ENCOUNTERED_VALA_AT_BAR == 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:526"
todo: 3
---
[if ((flag.ENCOUNTERED_VALA_AT_BAR == 0))][do flag ENCOUNTERED_VALA_AT_BAR += 1]You take a seat and flag the fairy barmaid over. Vala is dressed in a long, emerald, sleeveless dress that covers her from neck to toe, her fluttering wings keeping the hem from ever touching the ground. She wears thick bracelets around her wrists, has her glittering purple hair done up in a no-nonsense bun, and has a plain white apron over her chest. You realize she's intentionally covering up the scars and tattoos from her imprisonment. She doesn't seem to notice it's you until she gets close enough to touch your shoulder "*Oh!*" she exclaims. "*Why, if it isn't my heroic rescuer!*" She leans in to give you a kiss on the cheek and places a drink on your table. "*From me. It's the least I can do. I'm still new at this, so we're a bit slammed right now, but I'd love a chance to catch up. Can you wait 'til I get a chance to take a break?*"

[else][if ((flag.SHOULDRA_MET_VALA == 1))][do flag SHOULDRA_MET_VALA = 2]As soon as you call for Vala, she flutters over with a smile.  Before you even manage a word, she kisses you full on the mouth.  The kiss is a passionate, sloppy mess that has her tongue piercing your lips with reckless abandon, fluttering around your own as she presses her demon-distorted body against you, allowing you to feel just how gigantic her breasts are on her small frame.  It's deliciously obscene.

The human-sized faerie releases you with a high-pitched whimper of excitement, brushing away the strings of saliva that hang between you.  A bit alarmed, you ask what brought on the unusually passionate display.  You're still a bit shocked by her attitude - is this a result of the tryst you and Shouldra had?  No, that was almost rape... surely she wouldn't be happy about it?

Vala pulls back and punches you on the shoulder, just hard enough to leave you wondering if it's playful or irritated.  She blurts, "*Did you think I wouldn't remember last time?  Did you think I couldn't feel myself possessed, growing to the size of a building and playing with you like YOU were the faerie?*"  Folding her arms behind her nervously, the purple-haired girl unintentionally puts her melons on display as she explains, "*What faerie hasn't dreamed of getting to be BIG!  There's something so... exciting about towering over everyone else and treating them like a little, sexual playtoy.  About the only thing that would make it better would be seeing you stumbling around like a drunk afterward, but I suppose you'd have to be a proper faerie for that to work...*"

Your surprise must be showing, because Vala reaches out a petite finger to catch your chin, slowly pressing your mouth closed.  "*I remember it all, and... I wouldn't mind being BIG for my... little... hero, again.*"

Nodding dumbly, you can't hide your smile, and you know if you could see inside yourself, Shouldra's head would be divided by the world's largest grin.

"*Now, what did you want today?*"[else][if ((((time.hours == 20) && (roll("vala_scene.choose_vala_in_bar#1:0", 2) == 0)) && hasCock()))][do goto vala_scene.kinathis_vala_stuff][else]You take a seat and flag the fairy barmaid over. Vala is dressed in her long, emerald, sleeveless dress, the imp tally tattoos on her backside hidden from sight. Her thick bracelets jangle around her wrists, purple hair in its modest bun, plain white apron hiding her swollen chest. She smiles as she approaches and reaches to hug your head into her breast when she reaches you "*Why, if it isn't my favorite customer.*" She gives you a kiss on the cheek and places a drink on your table. "*From me, as always. I can never repay my debt to you, but it sure is fun trying. Can I get you anything from the back room?*"[if ((flag.WEEKLY_FAIRY_ORGY_COUNTDOWN == 0))]

A thought occurs to her and she leans in, conspiratorially. "*Actually, some of my sisters are visiting from the forest today. Should we spend some time with them, or do I get you all for myself?*"[/if][if ((todo("ValaFairyQueenQuest") == 0))]

She looks a little worried there might be something up her mind perhaps you should ask her about it.[/if][if ((todo("ValaFairyQueenQuest") == 2))]

With all the pieces of the scepter in hand its about time you report the good news to her.[/if][if ((todo("ValaFairyQueenQuest") == 3))]

Come to think of it what happened with the scepter after you brought it back to her? Maybe you should ask her.[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "vala_scene.cleansed_first_remeet"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "You", "goto": "vala_scene.cleansed_vala_fuck_her_brains_out"}, {"label": "Leave", "goto": "tel_adre.bar_tel_adre"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:587"
todo: 1
---
When Vala finishes delivering drinks and making sure everybody is set, she lets the bartender know that she'll be taking a break and leaves her apron behind the bar. She leads you to a store room in back and closes the door behind you. Offering you the only chair in the room, a low, wide stool, she seems content to flutter in the air while the two of you talk, her obscene strength making constant flight trivial.  [if (((isTaur() || isNaga()) || todo("player.isDrider()")))]You eye the stool doubtfully, but she seems insistent, so you lower your body onto the wooden seat and are surprised when it manages to support your upper torso with only a small groan of protest. You fold the rest of your lower body behind you.  [/if]She explains how, after coming to, she tried to return to the deepest section of the forest, where her sisters lived. Even though they were willing to take her in, it was clear she no longer belonged amongst them. It was sheer chance that she stumbled upon one of her sisters who was making a trip to Tel'Adre for unrelated business. When she followed the other girl into the Wet Bitch, the urge to reclaim her life surged in her gut and she asked for a job on the spot. It turned out her wings made the job much easier on packed nights, when the patrons get a little too clingy or the more endowed customers' engorged organs would trip a less aerial serving girl.

In turn, she listens to you relate your latest adventures eagerly, gazing a little too deeply into your eyes and laughing a little too hard at your jokes. Before too long, it's clear the girl has one thing on her mind. She reaches a hand out and touches your shoulder gently. "*Surely you didn't think the drink would be your only reward?*" she murmurs, windy voice husky with desire. Her pink eyes stare into yours, no longer lost to mindless lust, but full of want and intellect, a doll no longer.

"*I've been looking forward to this,*" she whispers, flying up to steal a kiss from you, her soft, fey lips leaving a taste of pure, spring rain on the tip of your tongue. Piece by piece, she strips the clothes from your shoulders and hips, leaving warm kisses on your exposed skin with every piece she removes. When your body is laid bare before her, the pixie raises her hands to her own dress. She hesitates to expose the permanent scars the imps left on her, but sighing, she laughs and a sweet wind sweeps through the storeroom. "*Silly to be bashful around you, of all people,*" she chuckles, sliding out of her verdant silk, pulling pins from her bun to let long, violet tresses spill down her shoulders with a shake of her head. She bats her eyes at you over one shoulder and flashes a wry little smile. "*If we can replace every hash mark on my back with one of your visits, I'll switch to backless dresses,*" she teases. Flying over you, she lands her delicate legs and plump, breeder's rear in your lap, wrapping her arms around your shoulders and hugging you tightly. "*So, what's on your mind, hero?*"

<<<SCENE>>>
---
id: "vala_scene.cleansed_vala_fuck_her_brains_out"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:604"
todo: 1
---


<<<SCENE>>>
---
id: "vala_scene.cleansed_vala_repeat_brain_fucking"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "vala_scene.cleansed_vala_fuck_her_brains_out"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:744"
todo: 0
---
She flashes a beautiful smile and tells the bartender that she'll be taking her break early. Grabbing you by the hand, she rushes to the stockroom and sheds her dress without any trace of her former shame about her tattooed back. When you're too slow taking off your [armor], she helps, deft hands made all the quicker by eagerness. When the two of you are naked, she pushes you onto the well-worn stool and sits in your lap, staring into your eyes with a small smile.

<<<SCENE>>>
---
id: "vala_scene.faerie_orgy_fuck"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Male", "goto": "vala_scene.faerie_orgy_fuck_male_continue", "if": "((gender() == 3))"}, {"label": "Female", "goto": "vala_scene.faerie_orgy_fuck_female_continue", "if": "((gender() == 3))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:752"
todo: 0
---
Vala giggles and nods to the bartender to indicate she'll be taking her break. Taking you by the hand, she flutters upstairs to one of the far rooms of the tavern. When she opens the door, you're startled to find the room is virtually filled with fairies. Unlike Vala, they're the type you're more used to seeing- three to four inches tall, the girls are clothed in shiny black leather straps and wear tiny sable stockings tipped with crystalline heels. There's quite a variety of them and dozens of eyes settle on you as Vala pulls you into the room, closing the door behind you. "*These are my sisters, from the deep forest,*" she introduces. "*In my state, a monster or other predator of the woods would surely catch me or, worse, use me to lure my sisters to danger. But with a few complimentary bottles of whiskey, the captain of Tel'Adre's city guard was willing to give them passage to visit me in the city once a week, as long as they stay out of mischief.*" The fairies lift off and buzz around you, teeny voices introducing themselves, asking your name, marveling at your huge muscles, or otherwise fawning over you. It's a bit much, truth be told.

You thank Vala for introducing you, but you've really got to be going, you claim. Demons to defeat, maidens to rescue, all that. The large fairy chuckles and gives you a squeeze. "*You're so cute when you're flustered. Don't worry, we're not going to all jump you at once- you'd probably end up like I did! No, I asked my sisters here to help me with a little forest magic. Don't you want to see how fairies masturbate?*" You're a little taken aback by the question, but you nod all the same. "*All right girls, the petals please.*" The cloud of fairies in front of you disperses, each winged vixen scattering to different corners of the room to retrieve hidden flower petals. Each blossom, you note, matches the hair color of the fairy holding it, creating a dizzying array of  hues as they form circles around the two of you. Vala guides you to the bed and gently removes your [armor] before instructing you to lie down.

[do flag WEEKLY_FAIRY_ORGY_COUNTDOWN = 6][if ((gender() == 3))]Vala folds her arms across her breast. "*But which one should we use?*" she ponders. "*I wouldn't advise trying both- your mind wouldn't be able to take it. You'd end up worse than just mind-broken, you'd be a drooling shell. And I'd never do that to my hero,*" she smiles and gives you a wink. "*So, what would you prefer?*"

[else][if ((gender() == 2))][do goto vala_scene.faerie_orgy_fuck_female_continue][else][if ((gender() == 1))][do goto vala_scene.faerie_orgy_fuck_male_continue][/if][/if][/if]

<<<SCENE>>>
---
id: "vala_scene.worries"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:767"
todo: 1
---
She seems worried for some reason and so you ask her about it.

"*Oh! I’m kind of sorry. It’s just that we fairies have lost our queen. Without the queen there is no one to protect us or safeguard our future.*"
But you saved her. As a champion your duty is to defeat the demons and protect the innocent. Wouldn't she and the fairies agree that they are not without a hero even in these dark times?

"*You do not understand, without the queen to lead us all. The fairies are slowly losing their will to resist and begin to abandon themselves to corruption. Before long the demons will have enslaved my race and turned us all into fiendish sex starved creatures just like the goblins were.*"

This is terrible! You ask her what you can do to save the fairies.

"*A little before the previous queen was slain by the demons her badge of office and weapon was broken in battle, and a few malevolent sprites escaped with the parts of the legendary pixia scepter. Without this item we cannot crown a new queen. Should you recover the fifteen lost parts of the scepter we would forever be in your debt.*"

You tell Vala that you will try then head off to camp.

<<<SCENE>>>
---
id: "vala_scene.scepter"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:780"
todo: 1
---
You deposit the fifteen shards of the scepter before Vala, who looks at you with complete awe.

"*What you did today might have just saved the fairies. I will bring these back to my sisters and let you know about the developments!*"

With that said, she picks up the scepter and head out as you go back to camp.[do fx destroyItems("S_SHARD", 15)]

<<<SCENE>>>
---
id: "vala_scene.scepter2"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Accept", "goto": "vala_scene.accept", "if": "(((todo(\"player.isFemaleOrHerm()\") && todo(\"player.isPureHuman()\")) || isRace(\"ELF\", 1)))"}, {"label": "Decline", "goto": "vala_scene.decline", "if": "(((todo(\"player.isFemaleOrHerm()\") && todo(\"player.isPureHuman()\")) || isRace(\"ELF\", 1)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:790"
todo: 2
---
[if (((todo("player.isFemaleOrHerm()") && todo("player.isPureHuman()")) || isRace("ELF", 1)))]Vala spots you from a distance and flies to you right away.

"*[name] I have great news! The new fairy queen has finally been chosen!*"

You idly ask if you could meet her.

"*Well that's where things get complicated, just follow me…*"

Vala escorts you all the way to the woods where you spot an unusual amount of fairies watching you. You both enter what looks to be a grove. You can see small bubble of energy slowly flying up from the ground and deduce the place is highly magical. Vala turns to face you looking somewhat embarrassed.

"*[name] when we first met, I wanted to thank you for saving me from those imps. While we have had sex many times, I never could really feel like it was enough to let go of my debt to you. Today I’m actually telling you something very few humans have ever been told. We, the fairies would like you to become our champion.*"

Sure why not, you're already trying to save Mareth anyway.

"You don’t understand. What the fairies agreed to is that YOU should be the next queen."

Whoa, wait, what?! You never agreed to anything of the such! Can’t you at least be allowed to make the choice.

"*I know this is a lot to take in, but take a deep breath and make a choice. Will you become the next great fairy, queen of fairykind?*"

How could you even become the queen of the fairies. You’re way too big to become a fairy to begin with. Vala laughs, but explains.

"*Out of all the fairies the queen is the only one to naturally reach your size. Fact is, we fairies need a big elder sister like you to protect us since our diminutive size won’t allow us to protect ourselves.*"

Why not her, a true fairy, become the next queen?

"*It wouldn’t come as a secret to anyone that my body has been and still is corrupted. That, and this is not my original size. The fairies need someone like you who is still pure of mind and body to protect them. So, will you accept?*"

It seems you have an important choice to make, what will you do?[else]Vala spots you from a distance and flies to you right away.

"*[name] I have great news! Thanks to your efforts in recovering the shards we managed to repair the scepter. The new fairy queen is still in the process of being chosen but this is just a mather of time! If only we had a human or an elf female we could believe into... Regardless its all fine [name] you already did plenty for us.*"

[do goto tel_adre.bar_tel_adre][/if]

<<<SCENE>>>
---
id: "vala_scene.accept"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:820"
todo: 17
---
While this is a great honor, maybe too much for a human you still nod in agreement. Vala hugs you right away.

"*Thank you! Thank you so much, you cannot grasp how much this means to us. Once you are ready, go lay down in the big red flower there and your coronation will begin.*"

Not one to waste time, as instructed by Vala you lay down in the giant orchid. The flower is surprisingly comfortable for a plant, you could almost mistake it for a comfy velvet bed, and so you slowly drift to sleep as the petals close on you.

You dream of a beautiful world from before the age of the demons as you walk in a floral palace filled with echoes of laughter and cheers. Small fairies fly from one side to another, singing while carrying foods, flowers, and various items. At the back of the room is a figure of greater size. Sitting on a crystalline throne is a woman who wields no crown yet has the presence of royalty. While bigger in size than her sisters who fly in this otherworldly palace she is nonetheless a fairy and only one word comes to your mind to describe her… queen. This fairy sports a pair of colorful translucent butterfly wings, which stretch six feet wide on a mature, almost perfect body not unlike that of an elf. Her regal visage turns toward you and looks straight in your eyes as if peering at the depth of your soul. It is only as you realise this royal figure was a beautified version of yourself all along that you slowly open your eyes, waking up with a loud yawn. The flower feels bigger than what you remembered it to be and so you slowly part away the petals so to let the light of the sun filter in. To your surprise, it's not the flower that got smaller but your body that got slightly bigger. While your overall shape did not change that much your body took on a more fragile and graceful version of itself, almost a mimicry of that of the elves. Your unblemished skin and refined limbs wouldn't look out of place on a nymph, not to mention your elf like pointed ears. However what really sets you apart from a human is your shiny, almost translucent hair, in which many beads of morning dew shine like beautiful gems, and your large, colorful butterfly wings easily twice as wide as your stretched arms. You flap them a few times with childlike curiosity and only stop short of taking flight. While admiring your new body you can't help but wish the flower was just a little bigger and to your surprise you actually shrink in size. Afraid as the world suddenly becomes bigger around you, including dog sized bugs you swiftly return to normal realizing that you can now shrink and grow back to human size at will. Heck, this is only a fragment of your new powers as you begin exploring the many fae magical abilities you acquired. After a few minutes, satisfied with your inspection, you finally take the time to gaze beyond the flower back to your waiting subjects. These fairies need a champion and a leader to fight for and rule them, you won’t let the fairies or Vala down. Lethice shall be defeated and the fairies protected! A few fairies come over to you carrying a human sized dress that could actually fit you just right. It's light but... perhaps a little skimpy? Well at least it won't hinder your flight. Still you are amazed they got it so quickly. To humor them you put the dress on and discover to your delight that it is the dress from the dream. Vala cheers for you right away pulling all the other fairies in.

"*All hail [name], new queen of the fairies!!*"

The fairies give you an ovation, everyone claps for the new fairy queen. You are in awe before the thousands of butterfly girls cheering for you and while your charge is a big one, you are confident that you will succeed. It's time for you to make good on your promise to them thus you head back out to your adventure ready to face the agents of evil in the name of your people.

[if (hasCock())][do fx removeCock(0, cockTotal())][/if][do fx createPerk("TransformationImmunity2", 4, 0, 0, 0)][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.FAIRY")][/if][do fx removeAllRacialMutation()][do fx createPerk("QueenOfTheFairies", 0, 0, 0, 0)]**Gained Perk: Queen of the Fairies!** [$ todo("PerkLib.QueenOfTheFairies.desc()")]

[do fx takeItem("FQR")]

<<<SCENE>>>
---
id: "vala_scene.decline"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:860"
todo: 1
---
You announce your decision to a somewhat disappointed Vala but she nods in understanding.

"*It’s ok, [name]. No one will force you to make that choice through I wish you did.*"

You wave Vala and the fairies goodbye as you head back to camp. Still you can feel their disappointed eyes on your back as you leave the grove, likely not to return again.

<<<SCENE>>>
---
id: "vala_scene.faerie_orgy_fuck_male_continue"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:872"
todo: 0
---
The fairy girl lands at the edge of the bed, settling on her knees and resting her weighty chest on the mattress. Leaning in, she spreads your [legs] with warm, delicate hands, fingertips stroking the insides of your thighs. You shiver and squeeze the bedspread between your fingers, a little nervous about this 'forest magic.' One of the fairies flutters down to Vala and hands her a pale white lily petal with a tittering giggle. The larger fairy takes the soft white bloom and, whispering a silken word to it, licks the cream-colored surface. Slithering further between your legs, she reaches your [cock] and brushes the petal against your throbbing glans with a teasing caress. Then, much to your surprise, she places it on the tip of her forefinger and places it on the base of your cock. You gasp, the petal's soft surface rubbing sensitive skin with a warmth you were unprepared for. After the briefest delay, you lose your breath as the tremor of a small, barely contained orgasm rumbles through your gut. Without hesitation, the fairy barmaid takes a rose petal and repeats the process, another almost-orgasm seizing you and leaving you panting. "*Normally we only need the one petal, but since you and I are so much larger than the average fairy, I had my sisters bring lots. All for you,*" she whispers, coyly.

[if ((((((flag.TIMES_SCYLLA_ADDICT_GROUP_EXPLOITED + flag.SCYLLA_TIMES_SHARED_IN_ADDICT_GROUP) + flag.SCYLLA_MILK_THERAPY_TIMES) + flag.SCYLLA_CUM_THERAPY_TIMES) + flag.SCYLLA_SEX_THERAPY_TIMES) > 0))]Another fairy flies toward Vala and you blink through the building lusty haze when you recognize the little girl. Wearing a slightly slutty crystalline gown of translucent gossamer, it seems to be Pastie, the fairy from Scylla's addiction counseling meeting. When you call out to her, she bashfully waves back. "*Hey, uh, [name]. It's kinda weird seeing you outside of the meetings. How are you? How have things been?*" She looks at your naked, reclined form on the bed and blushes. "*Oh, right, right. Um. I'm just helping out Vala, you know. Sisters and all. Uh. I'm... I'm going to just give her this petal and get something to drink, okay? All this sobriety is making this really uncomfortable for me.*" The other fairies laugh and Pastie hands off her blossom before zipping out of the room, probably to steal someone's drink downstairs.

[/if]One by one, each of the fairies gives her petal to Vala, and one by one, the largest fairy delicately sticks them onto your [cock]. With each bloom that touches your quivering member, your orgasm builds, never quite erupting from your twitching organ, tearing your self-restraint to shreds. Before long, your teeth are gritted in a steely clench and your eyes are dilated to black pools that make every color around you gleam with a too-bright, lurid hue. Your fingers have given up the bedspread in favor of simply balling into white-knuckled fists and your abdomen aches with the effort of trying to push your seething orgasm out before it suffocates you. Just as your vision is about to black out from the denied climax, Vala takes the final petal and places it atop your urethra, fully covering your [cock]. "*All done,*" her voice cheerful and innocent, like she'd just finished painting a picture rather than stimulating you just shy of breaking your mind.

The pixie girl gives your shaft a little kiss and places her lips on your cockhead. She puffs her cheeks and whispers a string of strange words into your [cock]. All at once, the soft petals around you meld into one warm, hard case, perfectly mirroring your cock like an organic condom. Your mind explodes as your carefully coaxed orgasm is finally released in one body-shaking crescendo. Every muscle in your body clenches, your cock geysering its torrential gouts of seed into the flower petal condom. Rather than bursting apart, the enchanted device merely swells, drinking your seed and slowly lifting off of your shaft. [if (hasBalls())]Vala's tongue caresses your [balls], slurping hungrily, eager to get every drop out of your overburdened sac.  [/if]You nearly forget to breathe as jizz pours from your body until the dick-shaped shell is entirely forced from your body. Deftly, Vala catches the device before it can spill its load and she pastes her own, much larger, petal on the base, sealing your spunk inside. The verdant shaft, now that it's off your cock, seems to be a dildo perfectly molded to resemble your [cock]. It's a soft pink color, like engorged genitals, and even gently pulses with your every heartbeat.[if ((cumQ() > 2000))]  Even after driving the condom off of you, your cock continues its gushing orgasm, spurting thick bubbles of jizz into the air, raining down in creamy torrents. The small fairies gleefully dive after the cum globs, making a game of it, trying to catch the gooey globs before they splatter on the bed or carpet.[/if]

"*You see?*" Vala asks, holding the organic device aloft with a mischievous smile. "*They don't last forever, but while they do, these little toys give us a very intimate connection to loved ones. This way, I can go all week with a reminder of you inside me.*" She gives you a kiss on the lips and the fairies give you a tiny chorus of applause for the entertaining show. It's good that her little friends aren't around more often, you pant to yourself, or you'd be a drooling vegetable in no time.

[do fx advanceMinutes(30)][do fx sexReward("saliva", "Dick")]

<<<SCENE>>>
---
id: "vala_scene.faerie_orgy_fuck_female_continue"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:899"
todo: 0
---
The fairy girl lands at the edge of the bed, settling on her knees and resting her weighty chest on the mattress. Leaning in, she spreads your [legs] with warm, delicate hands, fingertips stroking the insides of your thighs. You shiver and hug your arms under your breasts, a little nervous about this 'forest magic.' One of the fairies flutters down to Vala and hands her a pale white lily petal with a tittering giggle. The larger fairy takes the soft white bloom and, whispering a silken word to it, licks the cream-colored surface. Slithering further between your legs, she reaches your [vag] and brushes the petal against your [clit] with a teasing caress. Then, much to your surprise, she places it on the tip of her forefinger and slides it into your pussy. You gasp, the petal's soft surface rubbing your inner walls with a warmth you were unprepared for. Vala presses lightly on a spot inside your vagina and you lose your breath as the tremor of a small orgasm rumbles through your gut. Without explanation, the fairy barmaid takes a rose petal and repeats the process, another orgasm seizing you and leaving you panting. "*Normally we only need the one petal, but since you and I are so much larger than the average fairy, I had my sisters bring lots. All for you,*" she whispers, coyly.

[if ((((((flag.TIMES_SCYLLA_ADDICT_GROUP_EXPLOITED + flag.SCYLLA_TIMES_SHARED_IN_ADDICT_GROUP) + flag.SCYLLA_MILK_THERAPY_TIMES) + flag.SCYLLA_CUM_THERAPY_TIMES) + flag.SCYLLA_SEX_THERAPY_TIMES) > 0))]Another fairy flies toward Vala and you blink through the building lusty haze when you recognize the little girl. Wearing a slightly slutty crystalline gown of translucent gossamer, you recognize Pastie, the fairy from Scylla's addiction counseling meeting. When you call out to her, she bashfully waves back. "*Hey, uh, [name]. It's kinda weird seeing you outside of the meetings. How are you? How have things been?*" She looks at your naked, reclined form on the bed and blushes. "*Oh, right, right. Um. I'm just helping out Vala, you know. Sisters and all. Uh. I'm... I'm going to just give her this petal and get something to drink, okay? All this sobriety is making this really uncomfortable for me.*" The other fairies laugh and Pastie hands off her blossom before zipping out of the room, probably to steal someone's drink downstairs.

[/if]One by one, each of the fairies gives her petal to Vala and one by one, the largest fairy delicately places them inside your [vag]. With each bloom that touches your inner walls, another orgasm tears your self-restraint to shreds, until you're drooling onto the bedsheets, tongue lolling out of your mouth, your eyes rolling aimlessly, unable to focus on any one thing for longer than a moment. Your fingers clench the bedspread in white-knuckled bliss and your thighs vibrate around the girl's body, squeezing her like you're trying to stay on an unsaddled horse. Just as your vision is about to roll into a pink oblivion, Vala withdraws her fingers from your recesses and announces, "*All done,*" her voice cheerful and innocent, like she'd just finished painting a picture rather than stimulating you just shy of breaking your mind. You need more than a few minutes to catch your breath, finally coming down from the seeming eternity of rapturous bliss.

When you finally calm down enough to swallow your spittle, wipe the slick sweat from your face and body, and release the fairy girl from the death-grip between your [hips], you try to ask what happened to the petals inside your body. The fae girl gives your [clit] a little kiss and places her lips on your pussy. She puffs her cheeks and whispers a string of strange words into your quivering cunt. All at once, the soft petals inside you meld into one warm, hard shape, perfectly mirroring your pussy, labia to cervix. Very carefully, Vala draws the verdant shaft from your body and produces the most intricately ridged, molded dildo that you've ever seen. It's a soft pink color, matching your engorged genitals, and even gently pulses with your every heartbeat.

"*You see?*" Vala asks, holding the organic device aloft with a mischievous smile. "*They don't last forever, but while they do, these little toys give us a very intimate connection to loved ones. This way, I can go about all week with a reminder of you inside me.*" She gives you a kiss on the lips and the fairies give you a tiny chorus of applause for the entertaining show. It's good that her little friends aren't around more often, you gasp to yourself, or you'd be a drooling vegetable in no time.[do fx advanceMinutes(30)][do fx sexReward("saliva", "Vaginal")]

<<<SCENE>>>
---
id: "vala_scene.vala_cum_bath"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "vala_scene.vala_cum_bath2"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:917"
todo: 0
---
[if ((flag.VALA_CUMBATH_TIMES == 0))]You chat with Vala for a short while before bringing up a question that's been on your mind: if she's a fairy, does that mean she gets high off of cum?  The question might offend another woman, but in the overgrown fairy's idolizing eyes you can do no wrong.  She doesn't even bat an eye.  "*Oh, possibly.  I mean, it did before I was captured.  I'm not sure if it would still work, now that I'm so much bigger.*"  Then, in a lowered voice intended just for you, she murmurs: "*Though, I always feel a warm tingle from my hero, even if it's just the brush of your fingers on mine.*"  She meets your eyes with a smile like a sunrise.[pg]Vala seems to be mulling your question over in her mind, her spritely legs rubbing together as she nibbles her lower lip anxiously.  "*Oh, but now that you mention it, I do want to try,*" she giggles.  Placing her hand atop yours, she gives you an affectionate squeeze.  "*Meet me in the back room,*" she whispers, her wings fluttering gleefully as she flies to the bar to put away her apron and let the barkeep know she'll be taking a break.  You can see tiny, glistening droplets of excited lubrication leaking down her thighs and leaving a dripping line of glittering fem-cum on the floor.[pg]You follow after, finding your way to the storeroom where Vala is waiting for you.  Embracing you tightly, she plants a spritely kiss on your lips and flutters a foot off the ground, her hands on your shoulders.  "*If we're going to try this, we'd better make sure there'll be enough!*" she laughs.  "*After all, I had quite a tolerance built up before you rescued me.*"[if ((cumQ() < 2000))][pg]"*I have something that might help,*" Vala offers, brightly.  "*A gift from the sweetest little bunny girl.*"  The fairy turns around to sift through some of the articles in the store room before producing a thin vial of glistening oil that smells faintly of strawberries.  "*She mentioned that this batch wasn't powerful enough and was just going to throw it out, but I hate to see anybody's hard work go to waste, so I offered to pay her for it.*"  Vala hands you the oil and clasps her hands to her mouth, blushing faintly.  "*Oh my, that little bunny girl was just too cute.  I hope you get a chance to meet her!*"[pg]Tilting your head back, you swallow the greasy oil in a single gulp, your belly filling with a wonderful sweetness that flows into your loins.[if (hasBalls())]  Your balls react immediately, filling with a cold weight that nearly knocks you to your ass.  Your [armor] bulges obscenely as the sack hanging between your legs fills with liquid pressure that squeezes your bloating flesh.[/if]  Your abdomen noisily groans as your prostate churns with an eager fervor that sets your heart racing.  You strip before the pre-cum brimming at the peak of [eachCock] can stain your clothing and you find that Vala's already removed and folded her dress, apparently enjoying the sight.  You reach over and tussle her hair playfully, bringing a blush to the fairy's grinning cheeks.[else][pg]In response, you cup the pale girl's chin and flash a sly smile of your own.  Arching a [haircolor] eyebrow, you assure her that won't be a problem.  Vala's hands sink down to your crotch, fey fingers pushing aside your [armor] to encircle your swelling member.  "*I don't doubt it,*" she purrs, lightly tracing the crest of your [cock]'s head.[if (hasBalls())]  The fairy's hands slide a bit further and she turns up her palms to cup your [balls], her thin fingers delicately massaging the heft of your over-burdened sac.  "*I don't know who's more excited, me or these guys,*" she teases, drawing you into another passionate embrace.  Grasping your testicles just tightly enough to send a shiver of pleasure across the back of your neck, she wets her lips and whispers, "*Who am I kidding?  No one wants this more than me.*"[/if][pg]Stripping the [armor] from your body, piece by piece, Vala carefully sets your clothing on a nearby shelf then attends to her own dress.  Unhitching the clasps from her high-necked emerald garment, she turns her back to you, jutting her birthing-heavy rump out just a bit and wriggles her shoulders.  "*Would you mind unzipping me?*"  You move between the fairy girl's wings, pressing your erection against the silk hugging her ass cheeks and begin to pull open the skin-tight, jade raiment.  Gradually, the gossamer cloth parts, baring the silent testimony of Vala's imprisonment: thousands of ink hash marks tattooed from the girl's shoulders down to the soles of her feet.  The tender mercy of the imps.  She tenses for a moment before turning her head sideways to glance softly at you.  She sighs and her muscles loosen, dark memories melting at the touch of your fingers.  Wordlessly spinning to face you, she cups your cheeks in her warm hands and places a tender kiss on the tip of your nose before slipping out of her dress and folding it next to your clothes.[/if][else]You give your favorite fairy's bottom a squeeze through the silk of her long dress and she returns the affectionate gesture by brushing her fingers down your free arm, lingering atop the tips of your fingers.  Discretely, you ask her if she's recovered from the last time the two of you indulged in each other and she giggles in delight.  "*I don't think anybody would ever be quite the same after that many orgasms,*" she whispers.  "*If you're not careful, I might get addicted to you,*" she teases, sliding a hand around your neck and running her fingers through your [hair].  "*But how can I say no to all this?*" she gestures at your body with a lascivious smile.[pg]She drops off her apron at the bar and guides you to the store room, practically dragging you in her bobbing, exuberant flight.  Stripping the two of you, Vala has to restrain herself from mounting you on the spot, her breaths ragged and husky with desire.  [if ((cumQ() < 2000))]Retrieving a vial of glistening oil, she offers the concoction to you with a laugh.  "*The gal who makes these is so silly.  She always giggles when I pay her a visit and blushes when I call her 'bunny girl'.  She's so cute I just want to give her a squeeze!*" You chuckle and down the draft, a thrill of cold weight filling your gut.  [/if]The fairy brushes her glittering hair behind her shoulders and sits on her knees in front of you, large pink eyes staring up eagerly.[/if]

<<<SCENE>>>
---
id: "vala_scene.vala_cum_bath2"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:954"
todo: 2
---
Vala tries to compose herself before you, but the girl is too antsy to go slowly, impatient hands wrapping around your [ass] and pulling you toward her lithe body, her wings aflutter with restless gaiety.  The buoyant pixie leans in to lap at the pout of your cockhead with the tip of her pink tongue while her thumbs work fervently between the junction of her legs, stroking her glistening clit like she were polishing a precious jewel.  Her fingers curl into the slavering depths of her pussy, stroking her fey folds with trembling pleasure.  Leaving one hand to continue jilling herself, Vala takes the other and uses her honey-drenched palm to polish the quivering flesh of your swelling shaft.  She encircles the crest of your fairy-slick cock with her eager pucker, sucking the steady dribble of your pre-cum as she pumps vigorously.  Before long, the twitching bliss rushing to your loins tell you that her voracious efforts have coaxed the thickening semen bubbling inside you to the edge of your restraint.  Gently, you push her off of your member, your urethra dilating as your orgasm gushes forth.[pg]Your cum spurts out in long, drooping ropes of alabaster that splash against Vala's face, provoking a startled jolt from the over-grown fairy.  She smiles, blinking the spunk from her eyes just as another stream lances out, pallid jizz catching her on the lips as she opens her mouth to speak.  She gasps in surprise, a curtain of ivory splashing down her chin.  The shuddering pleasure coursing through your body reaches a steady rhythm as you stroke yourself off in the throes of one, long orgasm.  Forcing yourself to breath steadily despite your racing heart, you pump your [cock] with remarkable restraint, holding back your impassioned urges to fill the fairy's womb with your virile seed.[pg]Vala raises her hands to gather the seed seeping down her face, guiding your rich cream across her cheek and back into her hair.  Her chest rises and falls a little faster as your keep up the regular pulses of cum, arcing through the air with every heartbeat; semi-clear fluid lacquering her pale skin as layer after layer of your ejaculate forms a slimy pearl mask that seeps down her throat and across her sizable breasts.  The fairy seems a bit flustered, panting as her head rolls on her shoulders, mouth agape and eyes sealed behind the thick, liquid lust spurting from your throbbing shaft.[if (hasBalls())]  Your gut is heavy with the churning weight of your jism, sending tingling waves of cold into your pulsing scrotum, the chill soothing the ardor of your trembling balls.  A manic zeal writhes in your groin, filling your swollen pouch just as quickly as your protracted climax can splatter out your lewd passion across the shuddering girl's bare flesh.[/if][pg]The cum-drenched girl runs her hands up and down her torso, rubbing your warm cum against her skin with quivering motions.  Her fingers trace across her lean limbs and up the bust of her tremendous chest, rapidly flicking her nipples with her thumbs as she reaches the peak of her mounds.  Vala's breaths become shallow as a flush creeps across her skin, the hot pink hue visible even under the spoo-slick polish you're encased the fairy in.  She leans forward, her cum-glistening lips inches from your fountaining cock, and you can feel the boiling heat coursing through her drug-basted body with every panting moan that shudders out of her jizz-filled mouth.  She brushes her slime-coated cheeks across the crown of your turgid cockhead and slides her face over your pulsing glans until her nose is directly over your drooling sperm-slit.  She closes her mouth, takes a long, cooing swallow, and sniffs deeply, drinking in the salty scent of your creamy discharge.  Your next load lurches forward, a tremendous glob of goo bursting directly against her nostrils, suffocating her sense of smell with the possessive urgency of your foaming seed.[pg]The fairy chokes as your jetting spunk fills her world, every pore drinking in the oozing nectar of your fervent masturbation.[if (hasBalls())]  Her head sinks down to rest against your wobbling scrotum, the balls within practically swimming in the oceans of jizz your body is producing to saturate the cum-drunk girl.  Lifting your shaft vertically, your jism rains down on Vala's body, blotting out the imp-tattooed hash marks with an ivory cascade that splatters against her narrow shoulders and dribbles down, between her gossamer wings, draping her muscular back with a pearl raiment.[/if]  Her face dripping with the milky veil of your spunk, the overwhelmed girl leans back, settling against the floor as the drug-like intoxication of your sperm leaves her incapable of much more than moaning and writhing.  Using both hands, she smears the spattering cum across her lissome frame: tracing the flower-like folds of her labia, pooling it into her belly button, scooping double handfuls to bathe her pink-and-purple hair in your white waterfall.[pg]Her blissful ecstasy fills the cup of your frenzied ardor until it overflows, leaving you unable to keep your steady pace from accelerating.  Gripping the base of your shaft with one hand, you apply steady pressure, cutting off the stream of your cum while the other hand pumps faster and faster.  The squirming fairy at your feet thrashes in rapture, wreathed in the pale luminance of candlelight reflecting off the lurid pool that surrounds her spunk-polished body.  Her breasts sway across her chest, heavy with the milk of her many pregnancies, your gooey ejaculate giving the ponderous orbs a glistening sheen that ripples with every wobbling heave of her overwhelmed lungs.  Her mouth moves, whispering your name too softly for anyone but you to hear, and her hands slide down her hips, around her thighs, and past the petals of her pussy.[pg]The sight of Vala, subdued eyes clenched and delirious mouth agape, utterly drenched in your cum, jilling herself off with both hands as she cries out your name is just too much.  You shift the grip on the hand holding your flow back and begin jerking yourself with both fists, bucking in the air as if to add force to your frenzied strokes.  Your body complies immediately, a rush of liquid heat pouring past your hands, torrential loads visibly bulging outward as they gush from your loins.  As the jetting spray bursts from your [cock] in an unbroken stream, you cry out Vala's name, rousing her from the drugged stupor.  Your alabaster cream rains down on the fairy's face and she screams with pleasure, mouth filling with cum so quickly that it gushes out the sides of her gleeful smile.  Her back arches in euphoria, giddy exhilaration fueling her own gasping, squirming orgasm as her fingers dig joyously into her honey-drooling cunny.  You pump out what feels like gallons of seed, basting Vala head to toe until her semen-lacquered body seems glued to the floor.  She happily scoops your jizz from between her legs and into her pussy before shivering and squeaking, her chest huffing as she cums again.[pg]You keep stroking your [cock] for a minute or two afterwards, feeling utterly drained and begin to reach down to help Vala up when you notice she hasn't stopped her quivering, every muscle in the girl's body shaking with the trance-like bliss of her climaxes.  It seems the fairy is going through a protracted orgasm to rival your own, swooning in a paradise of her hero's sticky passion.  Rather than interrupt the fairy's cum-soaked reverie, you opt to let her enjoy every last minute of it.  You leave her with a cheerful kiss on the forehead as you discretely exit the back room.  As you go, the taste of your salty jizz mingles with the girl's own sweet flavor to breed waves of tingling euphoria that washes away your weariness.[if ((cumQ() < 2000))][if (hasBalls())][do stat ballSize += 0.5][/if][/if][if (hasBalls())][do stat ballSize += 0.3][/if][do flag VALA_CUMBATH_TIMES += 1][do fx sexReward("Default", "Dick")][do stat lib += -(1.5)]

<<<SCENE>>>
---
id: "vala_scene.vala_big_you"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dom Me", "goto": "vala_scene.big_vala_doms_pc"}, {"label": "Lick Me", "goto": "vala_scene.big_vala_licks_off_dudes", "if": "(hasCock())"}, {"label": "Dom Vapula", "goto": "vala_scene.vala_dommy_vapula3_some", "if": "((fn(\"vapula.vapulaSlave\") && (hasCock() || (hasVagina() && (keyItem(\"Demonic Strap-On\") >= 0)))))"}, {"label": "Vapula3Some", "goto": "vala_scene.vala_lovey_vapula3_some", "if": "((fn(\"vapula.vapulaSlave\") && (hasCock() || (hasVagina() && (keyItem(\"Demonic Strap-On\") >= 0)))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:983"
todo: 0
---
[do flag TIMES_VALA_CONSENSUAL_BIG += 1][if ((flag.TIMES_VALA_CONSENSUAL_BIG == 1))]Tilting your head, eyes glowing with ethereal power, you answer, "*I want you... big.*"

"*Smooth one, Champ,*" Shouldra chuckles inside you.

Vala claps her hands together and cheers, "*Awesome!  Just let me get someone to watch my shift for me.  We should probably do this at your camp, so we don't destroy half the city!*"  She turns away from you and calls, "*Hey!  Mary!  Remember the favors you owe me for covering while you hooked up with Chad?  Well, I'm calling them in now.  I need you to cover my shift while I'm out with [name].  It'll only be an hour!*"

The other girl, who can only be Mary, nods resolutely.  Vala kisses you on the cheek and grabs your hand in a death-grip, pulling you out the door in a rush, her fluttering wings vibrating against your nose and kicking up clouds of faerie dust.  You wind up sneezing a few dozen times from the hurried pace she sets, but before you know it, you're at the edge of camp with Vala spinning around, barely containing her excitement.  Her big, pink eyes stare at you as she asks, "*So uh, how do we do this?*"

Smiling, you lean back and mouth, "*Shouldra?*"[else]You tell Vala just how HUGE your need for her is, which earns you a blush from the petite faerie's fair cheeks.  She calls in a favor from another waitress - looks like Vala covered for this one's tryst with Chad as well.  That Chad guy must get around!

In any event, the two of you leave the city for camp, where a giant, sexually-charged faerie is less likely to damage anything.  [if (flag.SILLY_MODE_ENABLE_FLAG)]The last thing you need is a bunch of winged archers taking potshots at Vala while she clings to a tower with you in her hand...  [/if]She seems to know the way directly to your camp, and all too soon, you've reached your place of residence.  Vala cheekily pokes your [chest] and asks, "*Shouldra?*"[/if]

"*I wondered how long you'd make me wait...*" comes the ghostly answer, fading from your mind even as the ephemeral traces of Shouldra's ectoplasmic form slide free of your own.  Vala gasps as the ghost-girl's hands wrap around her breasts, whispering words of magic with breathless intonations while she absorbs into Vala's pert, fae body.  The bouncing tits before you begin to expand even as Shouldra vanishes.  The newly-possessed woman gasps with unholy pleasure, seizing her nipples in her hands as they expand.  She rhythmically tugs them, almost compulsively.  Her fair skin quickly tints rose, gradually taking on a sweaty gloss as her ardor rises to unmanageable levels thanks to your ghostly friend.

Vala's eyes glow amber, her mouth muttering more nonsensical words as Shouldra takes full control of her faculties, for now.  The ghost continues her breast assault, even once the faerie's taut nipples swell beyond her reach.  Vala's clothing tears apart under the strain, her swelling bust splitting the elegant dress at the seams before her body's unchecked growth shreds the remaining fabric into silken tatters.

With her spell complete, Shouldra steps back, the glow fading from the winged slut's pink eyes to reveal lust-dilated pupils with droopy, complacent eyelids.  Vala pants with a wet, hot gasp that feels like a gusting wind, growing louder as her mouth - no, her whole head - expands.  Her torso fills out at a matching pace, slowly catching up to her still-engorging boobs, which have long since come to rest upon the ground.  Giant-sized droplets of fluid drip from between Vala's thighs as her arousal increases with her.  The trickle of dainty fluids turns into a spattering stream.  Her legs expand out past you on either side as the faerie passes twice your height, finally lifting the heaving globes up from their gravity-forced compression.

The enhanced faerie giggles down at you from over her plus-sized mammaries in between moans.  "*Oh, [name], I feel a bit light-headed,*" she giggles, drunk with the empowering sensations.  She's already three times your height, with the smooth skin of her thighs thickening to either side of you.  You take a step back when the gushing lube winds a small stream by your [feet].  The cracked earth around you is rapidly turning into mud, and you grab onto Vala's knee for support.  Shouldra's phantasmal voice chuckles, "*I hope you know what you're getting into, Champ.  Don't think I'm done when she finishes growing!*"

Vala reaches down between her legs and begins to piston a finger inside herself, the digit easily as wide as both your arms combined, yet, in her sloppy, oozing cunt, it's barely big enough.  Slowly, her growth diminishes, only fading once she's tall enough to make you question if you could even measure her height.  Her voice echoes out with enough force to vibrate through you, "*Ha!  I'd like to see the imps try anything now!*"  Of course her words still maintain their girlish pitch, something made more clear when she stoops down to circle surprisingly delicate fingers around your waist before lifting you in front her face.  Her glistening lips, cute nose, and big, pink eyes dominate your view.  What do you ask her to do?

<<<SCENE>>>
---
id: "vala_scene.big_vala_doms_pc"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1022"
todo: 0
---
Vala tilts her head to the side, causing a gust of displaced air to blow your [hair] wildly.  "*Giving the maiden a chance to lead?  You're so sweet!*"  She tickles your chin with one immense fingertip.  "*But you had better give it your all, you adorable rascal, you.*"

You're gently placed on the ground between Vala's legs.  Looking back, you see her cross her ankles behind you while her thighs swing closer.  With no escape and the walls of your prison rapidly closing around you, the only way you can go is forward.  You slip and slide on the torrent of girl-cum that drizzles out from the gigantic faerie's cave-sized twat, holding onto her thighs to stay upright during your trek, lest you faceplant into cum-mud.

"*Better hurry, Hero, if you don't want to be crushed!  Your prize is so close!*" Vala giggles, eventually pushing your [butt] with a finger to spur you along.  Reaching the ingress of her gushing pussy, you embrace the quivering, puffy edifice, the lurid lubrication slicking you from head to toe, pouring in through every crack and seam in your [armor].  A tremendous clap echoes from behind you, and you turn to see that her thighs have finally scissored closed.  You can feel the pliant flesh pressing in on you from both sides, holding you tight to the inviting lips even as the warm juices run down your [legs].  Beads of her slick moisture roll down your neck and arms, and you're forced to breath in nothing but air laced with her scent.

"*Lick,*" comes the booming command, her voice quivering with delight and embarrassment.[if ((flag.VALA_HEALED_HONEY == 0))]"*If you do a good job, I'll let you taste a pure pearl of my own,*" she giggles.[/if][if ((gender() == 1))]

Shuddering from the onslaught of female pheromones, you find your body responding without meaning to.  [EachCock][if ((player.lust >= 70))], already hard, begins to bead with pre-cum, mixing with the slut-leakings that have found their way under your equipment.[else] stiffens immediately to a full, throbbing hardness.[/if]  Your body is imminently ready for breeding, erect and wanting so badly to be freed from your constricting garb, but you know that with what you asked, you won't get to sate it.[if ((biggestCockArea() >= 150))]  If only you weren't so big - you can't expand to your full size, and the tightness is almost emasculating at how it constrains your size, keeping you small enough to fit inside your [armor] but still hard as a stone, only this stone is having the pre squeezed out of it.[/if][else][if ((gender() == 2))]

Shuddering from the onslaught of lusty pheromones and the humiliating situation you've sent yourself into, you find your body beginning to flush in its own arousal.  You inhale deeply of the lusty cunt-scent, letting your own feminine delta begin to moisten in reciprocation.  [if ((wetness() >= 3))]Your [vagina] seems to always be wet, but now, with this sight before you, your girl-cum is running in rivers down your [legs] to mix into the puddling lady-spunk below.  [/if]Your armor seems tight and constricting against your rock-hard [nipples].  It's something you can't escape from, and with each passing moment, the sensations coming from your chest seem more and more worrisome, stoking your fiery lust to an incredible degree.[else][if ((gender() == 3))]

Shuddering from the onslaught of lusty pheromones, you find [eachCock] responding even before you realize what's going on.  [if ((player.lust >= 70))]You may have already been uncomfortably hard, but you start leaking pre-cum all over the inside of your [armor].  Of course, the copious fem-jizz that's already seeped inside your gear absorbs the extra fluid with little to no complaint.[else]You get hard with alarming rapidity.  Being so close to such a gloriously large quim seems to overpower your better sense, and you're forced to give in to your body's imperative.[/if]  Inside your undergarments, everything is already turning into a swampy, slimy mess thanks to Vala's secretions, and your own feminine drippings don't help any.  Your lips and dick[if ((cockTotal() > 1))]s[/if] are smothered with the stuff, making you moan without meaning to.[if ((biggestCockArea() >= 150))]  If only you weren't so big!  You're compressed so tightly by your enclosing [armor], and even though you're rock-hard, you're a fraction of your full size.  If only you could get out of your gear and fuck her![/if][else]

Shuddering from the onslaught of lusty pheromones and the humiliating situation you've sent yourself into, you find your body beginning to flush its own arousal.  You take in a breath of the lusty cunt and wish you had one of your own.  Nevertheless, your [asshole] feels noticeably empty, and you wish you had something to slide up inside you so that you could achieve the release you so crave.  Instead, you're left to feel the faerie's juicy wetness sliding all over you inside your [armor], a soupy lubricant that makes you ache even more.  Instead, you'll have to focus on serving her entrance...[/if][/if][/if]

You grab hold of the fleshy folds and slowly spread them apart.  They seem like immense, engorged curtains.  A web of lubricant dangles between them, each juicy strand smelling strongly of her imminently feminine scent.  Figuring there's nowhere to start but the entrance, you begin to lick up and down her right lip, tasting the tang of her sweat mixed with the sweeter flavor of her sex.  The compressing walls of flesh on either side combine with her relaxing entrance to gently slide your [legs] inside her slippery entrance.  You redouble your efforts in light of that, stuffing a hand inside her and beginning to rub along the almost frictionless walls.  They pulse hungrily at your intrusion, gently undulating around your gently pumping legs.

Vala moans, "*Oh yeah, keep at it, Hero,*" while she presses against your back with a finger, grinding your [face] all over the puffy lip you've been worshipping.  "*Right there...*" she gasps, trailing off into a hum of bliss.  Your left shoulder slides in before you know, but you suppose that just lets you do your job better.  Her secretions are flooding your mouth with tasty girl-juice, forcing you to swallow in between long laps and sensuous kisses.  She seems to like it, but your size prevents you from polishing every inch with your tongue, so you simply slide your face all over the soft, pillowy pussy-lip, using your nose and facial contours as a ribbed pussy-massager.  You hum while you do it, pressing your [chest] into her sensitively as you start humping her entrance while fully clothed, your [butt] sliding along the interior of her left side.

Your head bumps into something hot, firm, and pulsing, eliciting a gasp of surprised pleasure from the faerie.  You crane your head and realize it's Vala's plump pleasure-buzzer, thicker than your arm and at least a foot long, protruding out from its clitoral hood.  You grab hold of her mound and lift yourself up to it with her clenching pussy's pleased undulations assisting you, just high enough that you could kiss the underside.  Instead, you open wide and suck the tip inside of your mouth.  At first contact with you, the silken tunnel that hugs at everything below your shoulders begins to tremor with spastic delight, muscular contractions wringing you from [legs] to your [hips] and down to your [feet] again and again.  You endure the constriction with frenetic focus, knowing that if you don't want that hungry cunt to swallow you whole, you had better set it off fast.

Vala gasps, "*A-ah!  S-suck on my pearl, tiny fairy!  Take it into your - oh! - mouth and feel the c-c-corr-UP!  UP!  Corruption wash from you!  Bathe in my crystal honey!*"  You pull yourself up onto her buzzer with burning arms and swallow it whole, obeying immediately.  You were already aroused at the sight of her immense tunnel, but to be so... intimately engulfed in it and massaged with such dexterous, natural skill is overpoweringly erotic.  You feel her clit bumping against your tonsils at the same time that slick moisture rolls all over you, from shoulders to [feet], inside your [armor] and out.  She's gushing all over you, and you're wiggling your [hips] senselessly, starting to moan into her clit as she rides you like a living, clit-sucking dildo.

An ear-splitting shriek of excitement hits you, and the fevered movements of Vala's interior redouble, sucking your whole body hard, pulling you deeper and deeper inside, hard enough that her clit almost pulls out of your maw.  You hold for dear life, fiercely afraid of disappearing into her womb and simultaneously aroused enough that your own body is shaking wantonly, lewdly vibrating your own body inside her as you slam your groin against her walls again and again.  Orgasmic pleasure hits you, robbing you of strength.  Your hands lose their grip and suddenly, you feel yourself slipping into her, her plush lips closing around your head so that all you can see is the faint, pink-tinged light that penetrates through you.  It slowly diminishes as you pass deeper, and with strength born of terror, you stretch up to grab her clit, the only hand-hold you can reach.

As soon as your hands clench onto that rigid little rod, the vaginal walls that surround you go wild, slamming you back and forth for a moment until a wave of girlish lubricant wells up from inside her.  It floods the cavernous twat with moisture, and you're actually carried out on the lady-spunk scented tide, riding the clear geyser you wash out onto the ground.  Vala's thighs long since spread wide and began to shake and tremble wildly.

Shouldra pops out of Vala's belly, asking, "*Like what I did with her pussy, Champ?  They're so much more fun when they're pulling you into their welcoming wetness, don't you think?*"  She smirks at the look in your eyes and flies into you, her comforting, familiar presence reappearing in the back of your mind.  "*Oh wow, Champ, did you get off on that?  You did - you horndog you!  I should've ridden that one out inside you!*"

While you stand there, dripping sexual juices, Vala gradually starts to diminish in size.  Sadly, her breasts seem to return to normal faster than the rest, which leaves her disproportional while she journeys towards her normal shape.  She's still locked in climax, leaking an ever-shrinking amount of fluid.  The smaller she gets, the faster her change progresses.  Then, with an alarming abruptness, she flops down in the lake of lady-spunk she left behind, moaning pleasantly.

You lift her up out of the mess and carry her to the stream where you both clean up.  Vala murmurs, "*My hero...*" as you wash her, too wiped out to do it herself.  Vala recovers by the time you're getting re-dressed, and she gives you a surprisingly chaste, blushing kiss before she gets ready to depart.  The faerie seems to have some degree of magical affinity, as she's able to knit her dress back together with a bit of mental effort, and then she's fluttering away, calling out her goodbyes to you as she journeys back to Tel'Adre.[do fx sexReward("vaginalFluids", "Default")]

<<<SCENE>>>
---
id: "vala_scene.big_vala_licks_off_dudes"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1073"
todo: 0
---
Giant Vala cocks an eyebrow at your request in surprise.  "*But, what if I accidentally swallow?  I couldn't live with myself if something should happen to my big... er, little Hero.*"  She pats you on the head affectionately, unsure of how to handle herself with all of her newfound size.

You comfortingly stroke her hand and reassure her that you want nothing more than to slide yourself in her mouth and feel her gigantic tongue sliding all over you, licking all of you like a popsicle until you can't take it anymore.

Vala seems somewhat intrigued by the way you're putting it, but her worried brow furrows deeper, fretting about what could go wrong.  The familiar glow of your ectoplasmic friend appears in Vala's eyes for a split second, and her lips suddenly begin to inflate, puckering on their own into what can only be described as a cocksucking 'o'.  Their surface begins to shine with unnatural lubrication, glossy with slippery promises of sensuous caresses and orgasmic pleasure.

"*What did you dtho tho mee?*" Vala whines as her tongue pokes out to test the newly swollen flesh, sliding across the immense, pillowy lips on its own.  Her grip on you slackens as she shudders with pleasure, eyes rolling halfway back before she lets out a sugary, pleasure-addled moan.  "*Okthay, okthay... jusht... be careful!*"  She sets you down before the act of speaking makes her moan any harder, actually pushing you on to your back and fumbling around your [armor] on her own, trying to take it off.  You try to help, but her eager, shaking fingertips keep getting in the way.  You can see she hasn't stopped licking her lips or moaning through the puffy maw she calls a mouth, and once she finally gets a fingernail into your equipment, she tears it off you and tosses it aside.

The mountainous pixie lifts you up to her lips with a smile, or as much of one as she can manage at the moment, with her tongue drooling out the corner of her mouth.  Slowly, almost tentatively, she brings you closer and closer to her open pucker, her movements so slow and deliberate that it seems she's both afraid to do it and stubbornly insistent on this course of action at the same time.

Your [foot] hits her plush, lower lip, feeling the warmth of her breath flowing over your body.  Her lust-lidded eyes gaze down at you worshipfully as she moans across you, gingerly slipping your [feet] across her lubricated mouth and into the saliva-filled cavity behind.  They come to rest on her tongue, which eagerly slithers around your [legs] and [hips] before winding to your [chest], flicking each of your [nipples] in turn along the way.[if (hasFuckableNipples())]  It even pauses at one to slip a tiny bit inside, too big to penetrate your nipplecunt properly but teasing it all the same.[/if]  Finally, it encircles the back of your neck and curls up to slide across your chin.  You greedily slurp the tip of her oral muscle into your own mouth, and the effect is immediate.

Vala whimpers around you hard enough to vibrate through your whole body.  Her tongue pulls you partway into the wet heat you're feeling down south, still moaning even as her newly hypersensitive oral organ slips around the back of your [legs], curling all the way to the base of your [hips].  [EachCock] presses proudly against her upper lip, and the soft cushion of her flesh smushes comfortingly around [if ((cockTotal() > 1))]each[else]your[/if] length, unholy smoothness sliding ever so slowly back and forth as she moans.  The giant faerie drags you further inside, much to your delight.  Agonizingly sensuous pressure mounts all along your length[if ((cockTotal() > 1))]s[/if] until [if ((cockTotal() == 1))]it slides[else]they slide[/if] inside her[if ((biggestCockArea() >= 200))], the immense length sucked in by a surprising burst of suction[/if].

Excitedly, the happy slut pulls you the rest of the way inside, leaving nothing exposed save for your head.  Vala takes care to guide you away from her teeth, rolling your body across her sensitive, bimbolicious lips and immensely pleasurable, well-coordinated tongue that even now is wrapping around you again, curling around your body from both sides in a pliant, moist embrace.  The foggy heat of her breath and body washes over your whole form, and combined with the coils sliding over every part of you, [if ((biggestCockArea() < 200))]smothering your relatively tiny pecker[else]wrapping up your immense pecker[/if][if ((biggestCockArea() >= 400))], even as it hangs partway down her throat[/if], you begin to moan as well, subsumed in steamy pleasure.

The tongue surrounding your body begins to twirl faster and faster, pumping at you mercilessly.  Somehow, the tip of the muscled organ finds an opening above your legs and pokes at your [vagOrAss], and it pokes through the tender entrance before you can give voice to a single gasp.  Worming deep inside you, mercilessly licking, and vibrating softly with each exhalation, the mass of muscle has you dripping all over it, [eachCock] a willing participant in bringing you to the very height of pleasure.  You twitch and writhe inside it, [hips] futilely trying to pump and fuck, but there's no way you can possibly move.

Suddenly, you're unwound and left face down on the flat meat of her tongue[if ((biggestCockArea() >= 400))], cock partway down her throat[/if].  Staring down between the canyon of her cleavage, you can see the river of girlcum below and smell the lurid scent that wafts up from it.  Freed from the squishy grip of her oral embrace, you reach out your arms, stretching them to feel Vala's lips, rubbing over the smooth, yielding surface.  The massaging stimulation brings a gurgling purr to her throat, so you keep doing it, while you begin to hump her taste buds, the slippery, dimpled texture of her tongue just what you need.  Again and again, you drag [eachCock] over her smooth oral muscle, and soon you know you couldn't stop if you wanted to.  You're sure you must look a mess, a head hanging out of the giantess's lips, moaning like a whore while you try to mate with her tongue.

Her spit froths and bubbles around you, stirred up by your own frenzied motions.  You cry, "*Gonna cum!*" a moment before the pleasure morphs your voice into a ragged, exultant cry.  Your own liquid heat boils up from within you[if (hasBalls())], [balls] clenching against Vala's tongue[/if] as you explode into ecstatic, jerking pumps against her slippery, sensitive tongue.  Vala's voice rises with yours the moment the first spurt of seed stains her tongue, and her fem-cum sprays out to soak her thighs with enough force to carry some smaller boulders away in the tide.[if ((cumQ() < 250))]  She barely notices the spunk you shoot against her tongue, her drooling saliva washing it away almost immediately, but you're sure she got a nice, salty thrill from it regardless.[else][if ((cumQ() < 1000))]  She has to noisily gulp down the liquid deposit you leave in her mouth, but with her enhanced size, it's still no more than a creamy morsel.[else][if ((cumQ() < 4000))]  You slowly flood her mouth with spooge until her cheeks bulge.  The spooge inundates her maw until your lower body floats in it, forcing the girl to swallow hard or risk having the teeming seed spill out around you.[else]  You immediately flood her mouth, bulging her cheeks with obscene amounts of spunk.  She noisily gulps, mouth working futilely to handle it all, but it's not enough, and jizz begins to burst from the corners of her mouth, almost pushing you out with it.[/if][/if][/if]  Her tongue grinds back and forth underneath you, encouraging you to deposit every single drop into her.

Only after your orgasm has faded and your body is sagging weakly on Vala's palette does her own orgasm conclude.  She gingerly extracts you from her mouth, panting as her lips slowly de-puff, returning to normal size (for a giantess).  The faerie leans back, still gasping, dropping you on her tit, which you use to slide down to the ground after catching yourself on her nipple.  The immense form begins to shrink behind you almost as soon as you get off it, the ghost exiting her body and surging into yours in a flash. Shouldra's familiar presence gives you a mental wink and a breathless sigh - she clearly enjoyed it as much as you.

While you stand there, dripping oral juices, Vala diminishes further.  Sadly, her breasts seem to return to normal faster than the rest, which leaves her disproportional while she journeys towards her normal shape.  The smaller she gets, the faster her change progresses.  Then, with an alarming abruptness, she falls flat in the lake of lady-spunk she left behind, moaning pleasantly.

You lift her up out of the mess and carry her to the stream where you both clean up.  Vala murmurs, "*My hero...*" as you wash her, too wiped out to do it herself.  Vala recovers by the time you're getting re-dressed, and she gives you a surprisingly chaste, blushing kiss before she gets ready to depart.  The faerie seems to have some degree of magical affinity, as she's able to knit her dress and your [armor] back together with a bit of mental effort, and then she's fluttering away, calling out her goodbyes to you as she journeys back to Tel'Adre.[do fx sexReward("saliva", "Dick")]

<<<SCENE>>>
---
id: "vala_scene.vala_vapula_threesome"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1126"
todo: 0
---
[do flag TIMES_VAPULA_AND_GIANT_VALA += 1][if ((flag.TIMES_VAPULA_AND_GIANT_VALA == 1))]Crossing your arms, you call out to summon your pet succubus from wherever she's lurking at the moment.  Vapula comes frolicking up almost instantaneously before stopping mid-stride, curvy thighs quivering and mouth-gaping.  "*T-there's a gigantic... faerie?!*" she asks incredulously while slowly turning to face you, her [master].

You cackle gleefully at the sight.  This is perhaps the most anything has ever surprised your violet sex-pet, and you revel in the moment while her brain tries to cope with what she's seeing.  Behind you, Vala shrieks, gasping out, "*There's a demon, here!?*"  You spin about in time to see the immense pixie cradling her breasts and vagina, as if she could somehow conceal her modesty or lusty state simply by covering the offending organs with her once-petite palms.  You place a comforting hand on Vala's gargantuan thigh to try and comfort her; big as she is, she barely feels it.  Her pink-tinted eyes focus on you as she queries, "*What is a demon doing here?!*"

Putting on your most charming smile, you tell her that Vapula is YOUR demon.  You broke her of her domineering ways and brought her here to serve you with her numerous skills, and besides, you figured Vala might like the opportunity to take revenge on a demon her way.  During this, Vapula seats herself before you, one hand stroking your thigh encouragingly.  You pat her head and say, "*Come on Vala, I'll make sure Vapula does whatever you say, won't you, my little, submissive demon-whore?*"

Vapula nods eagerly, though she does dare to ask, "*How will this feed me?*"

"*If you ever want to feed again, you had better do whatever my faerie friend wants of you,*" you reply.

Vala is understandably taken aback by this, but she gradually removes her hands from her erogenous zones.  "*I guess if you say it's okay...*" she mumbles, still a bit worried.[else]You call for Vapula, which brings an amused smile to your giant faerie's face.

"*Bringing back my favorite purple dildo?*" Vala asks with unmistakable enthusiasm just as Vapula comes up from behind a rock, an unmistakable spring in her step.  As soon as she sees the immense pixie, she stops in her track and growls, "*This isn't a feeding call, is it?*"

"*Nope,*" you answer, forcing her to her knees next to you.  You both look up at Vala, who's smiling eagerly and dripping like a sieve.[/if]

<<<SCENE>>>
---
id: "vala_scene.vala_dommy_vapula3_some"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1146"
todo: 0
---
[do flag TIMES_VAPULA_AND_GIANT_VALA += 1][if ((flag.TIMES_VAPULA_AND_GIANT_VALA == 1))]Crossing your arms, you call out to summon your pet succubus from wherever she's lurking at the moment.  Vapula comes frolicking up almost instantaneously before stopping mid-stride, curvy thighs quivering and mouth-gaping.  "*T-there's a gigantic... faerie?!*" she asks incredulously while slowly turning to face you, her [master].

You cackle gleefully at the sight.  This is perhaps the most anything has ever surprised your violet sex-pet, and you revel in the moment while her brain tries to cope with what she's seeing.  Behind you, Vala shrieks, gasping out, "*There's a demon, here!?*"  You spin about in time to see the immense pixie cradling her breasts and vagina, as if she could somehow conceal her modesty or lusty state simply by covering the offending organs with her once-petite palms.  You place a comforting hand on Vala's gargantuan thigh to try and comfort her; big as she is, she barely feels it.  Her pink-tinted eyes focus on you as she queries, "*What is a demon doing here?!*"

Putting on your most charming smile, you tell her that Vapula is YOUR demon.  You broke her of her domineering ways and brought her here to serve you with her numerous skills, and besides, you figured Vala might like the opportunity to take revenge on a demon her way.  During this, Vapula seats herself before you, one hand stroking your thigh encouragingly.  You pat her head and say, "*Come on Vala, I'll make sure Vapula does whatever you say, won't you, my little, submissive demon-whore?*"

Vapula nods eagerly, though she does dare to ask, "*How will this feed me?*"

"*If you ever want to feed again, you had better do whatever my faerie friend wants of you,*" you reply.

Vala is understandably taken aback by this, but she gradually removes her hands from her erogenous zones.  "*I guess if you say it's okay...*" she mumbles, still a bit worried.[else]You call for Vapula, which brings an amused smile to your giant faerie's face.

"*Bringing back my favorite purple dildo?*" Vala asks with unmistakable enthusiasm just as Vapula comes up from behind a rock, an unmistakable spring in her step.  As soon as she sees the immense pixie, she stops in her track and growls, "*This isn't a feeding call, is it?*"

"*Nope,*" you answer, forcing her to her knees next to you.  You both look up at Vala, who's smiling eagerly and dripping like a sieve.[/if]

With her mind made up, Vala grabs hold of the surly demoness.  Then, leaning over your camp, she grabs a length of rope from your supplies, holding it as you would a length of twine.  She quickly loops it around the demoness, tightly restraining Vapula from her pointed heels up to her big, bouncy succubi-tits.  The tainted tart's arms are lashed tightly to her sides before she's caught on to what exactly is going on, crude rope compressing her forgiving flesh erotically, setting Vapula's glorious, corrupted cunt to dripping.

"*Hey, what are you doing?*" the smaller woman cries as she struggles against the bonds.

Vala lustily replies, "*Well, you're a succubus, right?  I'm about to let you feel the **biggest** orgasm you've ever experienced, but if you're left free, you might damage something with those nails or heels of yours!*"  She titters at her own awful pun as she ties the knot and finishes restraining your demonic whore, leaving her dangling upside down from a few feet of excess.  Apparently the former sex slave has retained some of the lessons in bondage her captors drilled into her.

Vapula cries, "*No!  [Master], help!  She's... she's going to use me like a living dildo!*"

You don't even deign to answer her frenetic protests.  Instead, you content yourself with getting naked, giving the faerie a slight nod to indicate you're totally fine with how things are progressing.  All the curvy female flesh on display certainly has a pleasant flush spreading across your [skin], so you seat yourself and tend to your stiffening nipples, slowly tugging and squeezing them while you watch the giantess play with her prey.

Vapula swings around like an out-of-control pendulum, eventually slamming face-first into Vala's cleavage when the flirtatious pixie lifts her higher.  The cushiony, drug-enlarged breasts squish and jiggle noticeably around the squealing, purple package before closing in around her, compressed into a squeezing vice by Vala's elbows.  Vapula's heels wiggle above the fair valley before stopping abruptly.  A moment later, a trickle of what can only be feminine moisture begins to trail out from the pixie's underboobs.  The pixie gingerly pries her tits apart, just wide enough that you can see the succubi inside making out with Vala's supple skin, her whorish, purple lips worshipping at the mammary altar before her.  The demoness's juicy cunt is exuding so much moisture that it's dripped down her suspended body, slicking her with moisture and turning her hair into a matted, dripping mess.

Vala pokes the purple woman's bubbly backside to rouse her from her tit-worshipping daze and regretfully separates her from the creamy faerie-tits, dragging her along to one of the torso-sized areolas.  Vapula's tail grabs hold of one to arrest her motion, hands digging into the swollen, pebbly nub hard enough to make the larger girl cry out in pleasure.  Getting the idea, the demoness pulls her face down onto it and opens her mouth inhumanly wide, slurping and suckling at the nipple with wanton abandon.  A torrent of creamy faerie-milk fills the corrupted woman's maw, a sweet treat for the hungry demon.  The audible slurps intensify until the giant mound is quivering uncontrollably on the squirming fae, trembling so ecstatically that she pulls her taut bud free of the diminutive demon's gullet.

Vala teases, "*Are you ready, little demon?  I like you, so I think I'll have to keep you in my cave and fuck you a bunch!*"  It's a rather familiar sentiment, and before Vapula can complain, gigantic hands wrap around the purple-skinned girl's heels, a single finger curling under the smaller woman's back to support her.  The captive is almost immediately stuffed into Vala's immense, gushing gash, making a high-pitched squeal that's almost instantly muffled by the puffy pussy lips that now envelop her head.  She's plunged in bodily, only her heels left protruding from the moist entrance.  Vala's entrance undulates with slow, pleasant contractions around the intruding form while discharging even greater quantities of lubricant.

The erotic sight beckons to you, and hearing the ludicrously loud moans coming from Vala's throat incites greater levels of excitement from your loins.  Stumbling up, you stagger towards the curtain-like labia with one hand [if (!(hasCock()))]buckling on your demonic strap-on[else]stroking [oneCock] eagerly[/if], eyes locked on the demoness's cum-slicked heiny and wiggling body.  The plush mound is open just wide enough that you're sure you could climb right in alongside your pet, which is just what you intend to do.  The closer you get, the more you're sure that Vapula IS enjoying herself if the muffled moans are anything to go by.

Vala moans when you reach her lust-engorged mound and lean against it, hands sinking into the sensitive quim-skin as you examine just what's going on.  Vapula's green eyes peer up at you from out of the foggy darkness.  The air itself is so inundated with pussy-musk that it's actually creating a sexual fog that's so suffused with pheromones that you can't help but begin to pant once exposed to it.  Your fuck-pet seems to be begging you with her eyes and her slowly squirming body, seducing you with every erotic undulation to join her in the warm, syrupy love-canal.

You climb on in with her, aided by the sucking pulsations of Vala's cunt.  It pulls you in almost bodily, and you grab hold of Vapula to steady yourself.  The faerie's silky-smooth interior squeezes down around you, vibrating with its owner's moans as it smushes you against the purple-skinned woman before you, two bodies slipping and sliding against each other in a sea of sloppy, sexual secretions.  Without meaning to, your [if (!(hasCock()))]dildo[else][cock smallest][/if] slides into the demoness's waiting snatch, which slurps it down with a hungry contraction, slapping your [hips] against hers, the slippery, demonic folds wriggling around you with such insistence that you couldn't pull out if you want to.

Meanwhile, Vala's furious cunt-contractions are starting to come closer and closer together, each time accompanied by fresh waves of her lubricant.  Blessed warmth rises through your midsection, the familiar, pulsing sensation of an orgasm welling up within you at the same time.  You wrap your arms around Vapula to crush her against yourself, [chest] to fat, purple tits, nipples to nipples, and you kiss her, allowing her probing tongue to slither into your mouth with rapacious eagerness.  The vague, pinkish light that had illuminated both of you vanishes, and with a glance towards the entrance, you realize Vala has her hand in front of her cunt, fingers pushing and pulling the pair of you through her wiggling cunt, likely toying with her clit as well.

Your [butt] is abruptly slapped by an intense, fleshy contraction, the enveloping walls conforming to your shape as they close tightly around you and Vapula.  There is no air to breath, but there is a tongue, and a pussy, both of which have your full attention.  You mate with your whorish little pet, trying to arch your back but pinned against her regardless, fountaining [if (hasCock())]seed[else]fake seed[/if] without meaning to, the lustiness of the situation just far beyond your ability to bear.[if ((cumQ() > 500))]  The demon's purple belly balloons with cum, swelling against your own[/if][if ((cumQ() >= 1500))] as her midriff turns taut and dome-like[/if][if ((cumQ() > 500))].[/if][if ((cumQ() > 1000))]  Waves of spunk pour out from Vapula's lust-swollen lips thanks to your exceedingly potent orgasm.[/if][if ((lactationQ() >= 100))]  Even better, your [fullChest] lets down your milk, letting it run out of you in [if ((lactationQ() <= 200))]thick[else][if ((lactationQ() <= 2000))]powerful[else]enormous[/if][/if] streams, tinting Vala's secretions white.[/if]

Vala climaxes, pulling you both out as a river of fem-spunk gushes out behind you, and you and your lust-locked demoness drag across the faerie's enhanced pleasure-buzzer, smearing her lusty juices across her pulsating, sensitive organ while you thoroughly feed your demoness's insatiable cum-hunger.

Eventually, you're dropped to the ground, panting for your breath while Vapula's tongue slowly withdraws.  You separate, realizing that during the lengthy cum Shouldra returned to you, and Vala is rapidly dwindling behind you.  The three of you have a playful swim in the stream to get cleaned up before Vala mends her clothing and goes on her way, thanking you for having the chance to feel what it's like to be in charge.[do fx sexReward("vaginalFluids", "Default")][do stat cor += 1]

<<<SCENE>>>
---
id: "vala_scene.vala_lovey_vapula3_some"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1189"
todo: 0
---
[do flag TIMES_VAPULA_AND_GIANT_VALA += 1][if ((flag.TIMES_VAPULA_AND_GIANT_VALA == 1))]Crossing your arms, you call out to summon your pet succubus from wherever she's lurking at the moment.  Vapula comes frolicking up almost instantaneously before stopping mid-stride, curvy thighs quivering and mouth-gaping.  "*T-there's a gigantic... faerie?!*" she asks incredulously while slowly turning to face you, her [master].

You cackle gleefully at the sight.  This is perhaps the most anything has ever surprised your violet sex-pet, and you revel in the moment while her brain tries to cope with what she's seeing.  Behind you, Vala shrieks, gasping out, "*There's a demon, here!?*"  You spin about in time to see the immense pixie cradling her breasts and vagina, as if she could somehow conceal her modesty or lusty state simply by covering the offending organs with her once-petite palms.  You place a comforting hand on Vala's gargantuan thigh to try and comfort her; big as she is, she barely feels it.  Her pink-tinted eyes focus on you as she queries, "*What is a demon doing here?!*"

Putting on your most charming smile, you tell her that Vapula is YOUR demon.  You broke her of her domineering ways and brought her here to serve you with her numerous skills, and besides, you figured Vala might like the opportunity to take revenge on a demon her way.  During this, Vapula seats herself before you, one hand stroking your thigh encouragingly.  You pat her head and say, "*Come on Vala, I'll make sure Vapula does whatever you say, won't you, my little, submissive demon-whore?*"

Vapula nods eagerly, though she does dare to ask, "*How will this feed me?*"

"*If you ever want to feed again, you had better do whatever my faerie friend wants of you,*" you reply.

Vala is understandably taken aback by this, but she gradually removes her hands from her erogenous zones.  "*I guess if you say it's okay...*" she mumbles, still a bit worried.[else]You call for Vapula, which brings an amused smile to your giant faerie's face.

"*Bringing back my favorite purple dildo?*" Vala asks with unmistakable enthusiasm just as Vapula comes up from behind a rock, an unmistakable spring in her step.  As soon as she sees the immense pixie, she stops in her track and growls, "*This isn't a feeding call, is it?*"

"*Nope,*" you answer, forcing her to her knees next to you.  You both look up at Vala, who's smiling eagerly and dripping like a sieve.[/if]

Vala smiles tenderly and says, "*Oh, I'll be far gentler than the demons were with me.  Besides, you're way prettier than any imp!*"  She stretches out to touch Vapula, running a narrow fingertip (for a giantess) around each of the succubus's heavy breasts.  "*A cutie like you can't be nearly that mean...*"

Vapula affectionately licks the faerie's finger, unsure of where this is going but happy to reciprocate when she's getting stroked so sensually.  The immense pixie grips the demon gently, lifting her up to her mouth, which even now is engorging, lips puffing out obscenely.  She gasps, "*Oh, tho thenthitive!*" before running her tongue across the new, puckered bimbo-lips Shouldra's chosen to gift her with, shivering from the sensations her plump puckers exude.  Then, she pops the 'small' demon inside, savoring the unnaturally curvy woman's sinfully sumptuous flavor.  The only portion of Vapula still exposed to the air is her face, which even now is spreading into a dopey smile.  She lays down on the plump lower lip like a puffy pillow, cooing lustily.

The playful faerie smiles down at you around your captive and asks, "*Thwuld 'ou wike tho join hermph?*"  One of her hands is languidly playing with a torso-sized nipple while she makes her query, and the other has nestled itself firmly between her thighs.  You nod, too turned on by the site and the lurid, sexual scent that hangs in the air to think of anything else.  Your [armor] falls by the wayside in a surprisingly short time[if (!(hasCock()))], and you buckle on your demonic strap-on, just in case[/if].  Holding your arms out to either side, you let Vala's cunt-soaked hand come out to lift you, a finger under each armpit and one between your legs, slickly sliding against the sensitive, hard prong there.

You're lifted up high, which only serves to slide [if (!(hasCock()))]the dildo[else][oneCock][/if] even harder into your flawless faerie-skin, you moan out loud, matching Vapula's lascivious cries as she's mercilessly teased.  Your [feet] are brought up against Vala's immense lip, quickly sliding over the oral protrusion and into the steamy, warm cavern behind it.  The demon's shoulder brushes against your own, enough to rouse her from her sexual stupor and have her turn her head to face you.  Mischief twinkles in her lust-lidded eyes as she asks, "*Oh, are you going to feed me, [Master]?*"

"*Only because Vala's gotten me so hard, slut.*"

At first, Vapula looks crestfallen by your declaration, but then her mouth opens wide, slowly exhaling a vibrating, incoherent wail of pleasure, her pupils disappearing into her skull as they roll back.  The owner of this magnificent mouth hooks part of her tongue around your [hips] and pulls you deeper.  At the same time, it rotates you and Vapula to face each other, smearing your bodies against each other in the soupy saliva and sex-juice mix that fills her mouth.  The magnificent muscle is lengthy in the extreme, coiled around both lusty bodies and heedlessly pressing you against each other, leaving you to feel warm skin and smooth tongue, always sliding wetly along your every curve.

The incredible control the faerie has over her tongue allows her to pin Vapula's arms behind her back, twisting her to make her arch her towards you, her taut middle rubbing against your own as a juicy, demonic mound slaps into your crotch.  The purple slut moans at you, drooling over your [face] and Vala's lower lip, her eyes absolutely pleading for penetration as she pushes harder at you, immobilized and soaked with lust.

You lick her neck, sucking hard enough to leave a hickey behind.  The demoness tilts her head back to further expose herself, aching for more.  She pleads, "*Fuck me, [Master]!  Feed my naughty cunt!  Use your demon whore!  Please!*"  Her eyes open wide as she makes her case, almost panicked in her fervor.  "*I NEED it... the faerie has me so close!*"

A tremendous vibration ripples through the constricting moistness of Vala's mouth, created by a low moan of pleasure that has your whole body vibrating.  You slip inside the demoness's molten-hot snatch without meaning to, but instantly, you find yourself glad you did.  The constant suckling, squeezing motions the purple pussy provides are skillful in the extreme, like one thousand tongues, each tickling at the most sensitive parts of [if (!(hasCock()))]that exotic dildo[else]your [cock smallest][/if].  You grab hold of her ass and the tongue that's slipping through her crack and hammer your hips home, slapping against Vapula so hard that the violet woman's cries of bliss are interrupted by the breath-stealing impacts. 

Vala's purrs come quicker and quicker while you use her mouth as a comfortable bed for your tryst, assisted by a twisting tongue that slides across your [chest], over your [butt], and around your [legs].  It flicks across your [asshole] teasingly, and the way Vapula's eyes suddenly pop open, you're sure she's experiencing the same thing.  You go back to necking with her, pumping her lust-puffed pussy with rough thrusts, frothing the sea of saliva until it's dribbling over the lips around you.  The slick bubbles slide over your faces, and you and Vapula begin to make out through them, revelling in the sticky, frictionless feeling of making love inside a giantess's mouth.

Vapula moans into you, and her cunt goes into overdrive, those thousand tongues that you felt inside her all pulling on you, depositing long, licks that tug you toward her cervix.  She's like a starving, sexual animal, rapaciously rutting with you while Vala jills off to the mating frenzy.  Squeezing down, the purple succubus's entrance forms a tight ring, her inner tongues vanishing, and it begins to pump up and down so fast that all you feel is a blur of sensation stroking every portion of your pole at once.  You pin her hips against yours, burying yourself as fully inside her as you can, knowing that you'll cum from this in seconds, and all you need to do is savor the onrushing bliss before it explodes out of you.

Minutes later, you feel the cresting pleasure hit, smothering everything else in dopey, ecstatic enjoyment, a brainless, sexual climax that leaves your body shaking while you feed your succubus what she so desperately needs.  Vala obviously sees the blissed-out expressions on your faces, because not long after you start filling the demonic snatch, your host's heavy breathing peaks into a moan of excitement that coincides with a wave of girl-spunk below.  You're dimly aware of Vala creating that small river of lady-lube, but it barely registers next to the pleasant pulsations emanating from your groin, spurt after spurt of happy, nerve-shocking pleasure blasting through your form.  Even after you feel yourself coming down, her twat continues to suckle at your [if (!(hasCock()))]spurting dildo[else][cock smallest][/if], ensuring that every single drop is passed into her ravenous gash.

You aren't sure how long you stay like that, but eventually, Vala finishes with her own pleasure and sets the pair of you down on the ground, still joined together, groin-to-groin.  You're so sensitive from your recent orgasm that separation is almost painful.  Only after you're free do you realize that Shouldra slipped back into you, and Vala is shrinking down behind you.  The three of you bathe and get dressed together, Vala using some strange magic to repair her dress before she goes.[do fx sexReward("vaginalFluids", "Default")][do stat cor += 1]

<<<SCENE>>>
---
id: "vala_scene.kinathis_vala_stuff"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "vala_scene.vala_part_ii_waifu_love"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1221"
todo: 3
---
With it so late at night, there are barely any patrons at the bar.  It's likely the bar will close up soon.  Lounging in one of the empty, comfortable booths off to the side, you wave over the short, busty bar-fairy.  Vala flutters over to you, a frothy mug in hand, smiling brightly at the sight of you.  The lovely fairy girl always seems happy to see you; rescuing her from the caves really did endear you to her a great deal.

"*If it isn't my favorite customer.*" she quips before giving you a kiss on the cheek and placing a drink on your table. "*From me, as always.  I can never repay my debt to you, but it sure is fun trying,*" she says with a bright smile before looking around the mostly empty bar.

"*You know, it’s almost time to close up shop for the night.  If you don't mind waiting, we could spend some more quality time together.*"  She looks into your eyes, a blush on her fair skin as she brings her now empty tray up to half hide her face.  "*You know, if you want to that is.*"  Her blush rises, clearly shy about asking you to have a more romantic time and not just fooling around at the bar.  The adorable display she puts on brings a smile to your face, and spending a little extra time with the cute fairy girl sure would be fun.  Nodding at Vala, you raise your mug and tell her you would be more than happy to see her after work.

At the affirmation of your date, Vala nearly lets out a girly squeal before fluttering off to finish her shift and close up.  As she goes about her job, you lounge in your comfortable seat and nurse your drink, eyes watching the small, stacked woman as she moves around the bar.  You can clearly tell how pleased she is by the way she excitedly flutters around and sways her body.  Her thin hips and round rear sway as she moves, the nipples of her oversized bust pressing against her apron - either she is very excited for later, or she knows you're watching her.

For nearly an hour you're there watching her, the sweet fairy refilling your drink even as the last few patrons leave the place for the night.  Finally it’s time for you to go.  You put your mug away for the morning crew to wash, and the two of you lock up and head out.  The small fairy girl smiles to herself as she hangs onto your arm, pressing your hand into her comparable mountain of cleavage.  Surprisingly, you don't even leave the Wet Bitch.  You merely walk around the side of the bar and head up a set of stairs to the upper floor of the building.  You had no idea that Vala lived so close by; she's actually been living above the bar itself.  "*It’s not much, but it's nice - not very different from my old home in the forest with the other fairies.  I do miss them, but here I can see you,*" she says softly as she unlocks the door and lets you inside.

The small woman steps to the side and lets you in, allowing you to gaze upon her place of living.  For a relatively new resident of the city, Vala has clearly been hard at work making this place her home.  The walls are lightly decorated.  The shelves hold baubles and other shiny things.  Hoping that you approve of her home, Vala steps in and closes the door behind herself.  "*What do you think? I’ve been working on this place since I got here.  It wouldn't have been possible if you hadn’t come along and saved me,*" she says as she hugs you from behind, holding onto you for a moment before moving around you and taking your hand in hers.[if ((player.tallness > 75))]  She looks up at you as you seem to tower over her, a[else]  A[/if] faint blush on her cheeks as she smiles and hugs your arm, beckoning you to follow.

It’s obvious where the sweet fairy is taking you.  The door to her bedroom soon opens at her touch, and she pulls you inside, closing the door behind you.  The small room is like any normal bedroom, a bed, a dresser, a closet.  Though it looks average to you, a bed like this would be huge for a woman like Vala, giving her plenty of room to sleep on or have fun in.  Even as you think this, she bounds up onto the bed and lounges on it.  "*Ohhh, I just love this bed, it's so soft and nice, so much better than a cold cave floor.*"  You snicker at her words and actions; it's clear she really enjoys her freedom.

She looks up at you before reaching forward and pulling you down onto the bed.  "*Oh, come here you!*" she says as she wraps you up into a passionate kiss and pulls your body over hers.  "*You really changed my life you know.  Without you, I would still be locked up in that cave, broken and being fucked by imps all day.  I have to say, I...  umm... I like being fucked by you much more,*" she says with an amorous grin spreading over her lips.  Seeing as you're already on her bed and that the sweet little woman wants you so badly, there is no reason to hold back.  Your hands grab her roughly, pushing her down against her bed with you above her.[if ((player.tallness < 65))]

The feeling of you pinning her down like this sends a shiver through your fairy lover.  Despite how she was treated before, she clearly loves having you do this to her.  Leaning up, she eagerly presses her oversized breasts against you as she plants kisses on your body.  "*Yessss.  Just you, just my hero.  My perfect hero,*" she hisses huskily to you as she slips her hands over your body, feeling you up before turning her attention to her clothes.  Desperate to feel your [$ todo("player.skinFurScales()")] against hers, she strips herself of her dress and slips her hands into your [armor] to get you out of it as well.[else]

The feeling of you pinning her down like this sends a shiver of delight through your fairy lover.  Having her big strong hero above her like this, dwarfing her short frame, is clearly turning the girl on like nothing else.  Despite how she was treated before, she clearly loves having you do this to her.  Leaning up, she eagerly presses her oversized breasts against you as she plants kisses on every inch of your body she can reach.  "*Oh yessss.  My hero, my big strong hero.  So wonderful, so perfect,*" she purrs to you as she slips her hands over your body, feeling you up before turning her attention to her clothes.  Desperate to feel your [$ todo("player.skinFurScales()")] against hers, she strips herself of her dress and slips her hands into your [armor] to get you out of it as well.[/if]

You can't help but shiver at her touch.  Now that she has you here, she’s taking her time with you. Here, she can enjoy your company, really get into the intimate nature of having sex with her hero.  Planting delicate kisses along your neck, the fairy girl hooks her legs around you, grinding her body against yours.  The sweet heat of her arousal pours off her as she grows more and more needy for you.  The slick burning wetness of her small tight snatch rubs against you, letting you feel how wet and ready she is for you.

Not wanting to get to the end so quickly, you pull your little lover up and seal her lips with a kiss, your tongue probing her mouth to find her tongue, the lovely fairy leaning in to meet you eagerly.  She lets out a soft tender moan, clearly loving the intimate contact of her lips against yours.  Her arms tighten around you as her tongue rubs and caresses yours, letting you know how much she wants you.  Wanting to take this even further, you roll over, putting Vala on top.  Pulling the sweet fay-girl into your lap, you take her hands and guide them to the throbbing hardness, letting her feel [eachCock].  She blushes and grins, wraps her hands around your [if ((cockTotal() > 1))]most appealing phallus[else][$ desc('cock', smallestCockIndex())][/if] and starts to stroke it.  Leaning down, she licks her lips and gets down between your legs, her eyes and body set on tasting your hard-on.[if ((cockArea(smallestCockIndex()) < 17))]

Planting a kiss right on the head, she draws her tongue around, slowly teasing and licking you.  "*Hehehe, a perfect size for someone like me,*" she says in between lips and delicate kisses.  Her soft lips tease you like fluttering butterflies, leaving a gentle tingling across your sensitive flesh.  Closing her eyes, the passionate fairy wraps her lips around you and starts to gently suck, her hands holding your hips as she slowly starts to bob her head up and down your shaft.[else][if ((cockArea(smallestCockIndex()) < 30))]

Planting a kiss right on the head, she draws her tongue around, slowly teasing you and tasting you.  "* Mmmm.  What a nice big dick you have here.  Yesss, so much for little Vala to love.*" she says in between lips and delicate kisses.  Her soft lips tease you like fluttering butterflies, leaving a gentle tingling across your sensitive flesh.  Opening wider, the passionate fairy dives headlong into her delicious task, eagerly licking and sucking every inch she can get at to pleasure you.  Her hands gently take a hold of your hips as she bobs her head up and down, wanting nothing more than to taste her hero.[else]

Planting a kiss right on the head, she draws her tongue around the thick head, slowly teasing you.  "*Ooohhh, so big and strong.  So much of my hero to play with,*" she says with a giggle before returning to her teasing task.  Her soft lips tease you like fluttering butterflies, leaving a gentle tingling.  Opening her mouth as wide as she can, the passionate fairly dives headlong into her delicious task, eagerly licking and sucking every inch she can get at to pleasure you.  Her hands gently take hold of your hips as she slowly bobs her head up and down, wanting nothing more than to taste her hero.[/if][/if]

Her diminutive tongue sucks around your [cockhead], teasing and dancing circles around you.  Her silky hair feels good around your fingers, making the perfect hand-hold as you keep her in place as she sucks and plays with you.  Pulling back with a slurp and a gasp, Vala licks her lips before kissing her way down your shaft.  [if ((cockType(smallestCockIndex()) == "HORSE"))]Her tongue licks around the throbbing glands, the heady animal musk filling her nose and mind with sweet lust.  [else][if ((cockType(smallestCockIndex()) == "DOG"))]Her tongue licks around the hot building knot that gently throbs at your base.  [else][if ((cockType(smallestCockIndex()) == "ANEMONE"))]Her tongue plays with the squirming tentacles that line the drone of your throbbing phallus.  She shivers and groans as the tentacles sting her full of pleasurable aphrodisiac.  [/if][/if][/if]Playing her way down your cock, the fey-girl gently licks up and down, sucking along your cumvein before coming back to the [cockhead] of your meaty prick.

Her sweet lips plant a firm kiss right on the tip before pulling back and licking those tender cock-suckers clean of your unique flavor.  The hunger for her lover, the aching desire for her hero to fuck her is too strong to hold back a moment longer.  For once, the busty fairy lays before you instead of jumping you to ride you as she likes to do.  Her soft luscious thighs spread for you, showing off her small soaking mound and dripping snatch.  Her eyes glitter with amorous mischief as she looks you up and down.  "*Come on hero, you need to come and claim your spoils.  Little Vala wants it so bad, make her scream your name,*" Vala says as she slides a finger along her slippery slit before spreading her quivering nethers open for you.

With such an initiation and the small stacked woman looking up at you with lust and adoration, how can you say no?  Her body is so open to you, craving your touch and the sexual nirvana she knows you can bring her.  Grabbing her legs, you pull her closer to you and lean down over her, gently pinning her to the bed as you slide between her soft, silky thighs.  Your hands find her bountiful breasts, and your fingers sink into the soft, pliant flesh.  The pale, milky teats are already dripping their sweet fairy cream for you, just begging for your lips to wrap around a nipple and suckle your fill from them.  Licking your lips at the thought of her sweet offerings, you look down to take in the lovely fey-girls appearance, her milky skin, her tender feminine face, her glittering lilac-colored hair.  Vala’s bright eyes look up at you with adoration, a blush on her fair cheeks.  A smile breaks across her lips as she reaches up and slides her arms around your neck.  She leans up and kisses your lips once more.  More than ready for you, Vala REALLY wants you.

Not wanting to wait a moment longer, you surge forward, pushing your [$ desc('cock', smallestCockIndex())] between her  thighs, the [cockhead] gently probing the small tight sex that lay between them, her fey-honey oozing from the womanly flower like sweet nectar from the most exotic of plants.  The touch of your meaty masculinity against her puffy, sensitive nethers draws a gentle gasp from the excited woman.  Taking hold of her hips, you push forward and sink your aching, throbbing spear into her tender, needy body.  [if ((cockArea(smallestCockIndex()) < 17))]Despite her size, you slide in easily, her wet, slippery pussy taking you in and squeezing you in a velvety embrace.  "*Yessss, it's in, it's in!  Mmmm, come to me hero, come to Vala,*" she croons to you, beckoning  you to take her.[else][if ((cockArea(smallestCockIndex()) < 30))]"*Ahhh...  yesss, it's in!  Ohh...  come to me hero, come to Vala and fill her with your love!*" she croons to you, beckoning  you to take her.[else]Ohhh! Ahhh...  Y-Yessss...  Vala’s big strong hero, oh you feel so good inside me!</i>" she moans and groans as you stretch her tight little fairy cunt with your pulsing prick.  Her stretchy flesh distends as more and more of your cock is fed into her hungry pussy.[/if][/if]

Deeper and deeper you delve into Vala’s tight squeezing depths, her silky snatch squeezing down around you, rippling with the earthy delight of her magical body.  Her tender, eager muscles seem to move on their own, squeezing down one after another, working you from base to tip as if to milk you of your virile offerings.  You’re sorely tempted to grab hold of her and have your way with the willing girl, to screw her brains out and make her scream with utter ecstasy.  Managing to keep control of yourself for now, you grab her hips and sink every inch you can into the hot welcoming body of your little lover.[if ((cockArea(smallestCockIndex()) > 17))]  Her hot little body stretches around your girthy prick, distending her belly as you sheath your throbbing arousal into her.[/if]

Your hands roam over her as you buck your hips into your fairy lover, your hands groping her round ass, her massive milky mammaries swaying and jiggling from your hard thrusts.  The bounce and ripple of her creamy udders is too much to bear, their hypnotic shakes drawing your hands to them, squeezing and manhandling those luscious orbs.  Spurts of rich milk splash across your [$ todo("player.skinFurScales()")] as you pinch and squeeze her nipples.  The rough touches, the pinching, the squeezes and gropes draw long moans and groans from the panting, lusty fairy.  Your fey-lover murmurs your name as you take her, beckoning you for more, for you to keep fucking her and to make her scream.  "*Haa haa, ohhhh, yessss fuck me, fuck Vala’s tight little cunt!  Give me all your burning love!*" she pants and cries out as she bucks her hips up to you, her arms reaching up to hold onto you as you start to speed up your thrusts.

Her passionate cries focus your attention on her, her face the picture of carnal bliss and her eyes murky and unfocused.  They occasionally roll up when a wave of pleasure hits her.  Her tongue lolls from her lips.  Her breath pants hard alongside each cry of delight you pull from her as you plumb her tender depths.[if (hasBalls())][if ((player.ballSize < 3))]  With each hard quaking thrust your balls slap against Vala’s expansive ass.  Your nuts ache under their pent-up load and demand you to shoot it into the sweet fey-girl soon.[else][if ((player.ballSize < 6))]  With each hard quaking thrust, your balls smack against Vala’s cushiony ass.  Your hefty, cum-bloated sack, so full, aches for the sweet release into your tender fairy lover.[else]  With each hard quaking thrust, your fat balls slam against Vala’s pale squeezable ass.  The huge, virile spunk-factories go into overtime, their already taut skin growing tighter as they swell and bloat with your pent-up load.  Your body's natural instincts demand you do your duty as the breeder you are and pack your small lover’s womb full of your spunk until her belly is swollen and seeded with your young.[/if][/if][/if]

Hotter and hotter your passion flares, your wild bucking thrusts rocking and battering your short curvy lover’s body over and over, your [$ desc('cock', smallestCockIndex())] pounding her hungry pussy harder and faster, desperate to reach that peak of pleasure.  Wrapping your arms around Vala’s small body, you squeeze her against you as you finally reach your climactic end.  Gritting your teeth and growling to your tender lover, you ram your hips against her and sink every inch of throbbing cockflesh into her receptice body as you can fit.  The sudden hard thrust combined with the feeling of your aching mast pulsing and swelling inside her at your orgasm makes your sumptuous sweetheart groan and moan as her eyes roll back from the feeling of your hot spunk rushing into her.  The raw, blissful nirvana of the rampant sex and impending creamy injection bring the overexcited fairy to an explosive squirting orgasm.[if ((cumQ() < 250))]

Gasping in pleasure, you keep your hips pressed against Vala’s, your cock crammed deep inside her small body as you squirt your cum into her belly.  Your little lover wraps her legs around you, squeezing herself against you to get as much of your hot seed inside her body as she can.[else][if ((cumQ() < 1000))]

Grunting hard, you gush over and over into your sweet fey-lover.  You hold yourself tighter against her, making sure you force as much of your spunk into her waiting, hungry womb as you can.  Your little lover wraps her legs around you, squeezing herself against you to get as much of your hot seed inside her body as she can.  Her tight, toned tummy gently pushes out from the creamy cum being pumped into it.[else][if ((cumQ() < 3000))]

Gasping and groaning, you unleash gush after gush of thick, rich cum, basting your fey-lover’s womb with your virile spunk.  Wedging yourself as tightly against her as you can, you make sure that every drop packs into her tender belly.  Your little lover wraps her legs around you, squeezing herself against you to get as much of your hot seed inside her body as she can.  The potent flow of your seed quickly swells her stomach into a cute, cum-bloated paunch.[else]

Your eyes roll up, your mouth hangs open, and you grunt long and hard as your seed floods Vala’s tight, squeezing cunt like a frothy flood.  Wave after wave of your thick, creamy spunk forces its way through her convulsing cunt and right into her eager, waiting womb.  Your little lover wraps her legs around you, squeezing herself against you to get as much of your hot seed inside her body as she can.  Geysers of spunk force their way into her womb, filling it fuller and fuller until her belly swells.  Her once tight, flat tummy rounds out into a healthy, round cumbaby, your thick, yogurt-like spunk overflowing from her over-stuffed snatch in sticky streams.[/if][/if][/if]

The sweet relief of your orgasm washes over you, the blissful afterglow turning your arms and [legs] to jelly as you settle over your small panting lover.  Vala’s body is sweaty and hot from the passionate sex.  Her arms wrap around you, hugging her body against yours as she whispers to you and snuggles against you.  "*Ohhh... that was... you are amazing...*" she says blissfully as she nuzzles her face against your body, her cunt clenching hard around you as she cuddles up against you.  As you lay there holding her, you can hear her whisper softly to herself, muttering sweet nothings into the air to you.  Her fingers run over your [chest], drawing little shapes and hearts over your skin as she hums.  Smiling to yourself, you stroke her head and hold onto her, cuddling up with your tender fairy.  Leaning in, you plant a tender kiss in her hair before you settle in for the night with the oversized fairy.[do fx sexReward("vaginalFluids", "Dick")][do stat lib += -(1)][do stat sens += -(2)]

<<<SCENE>>>
---
id: "vala_scene.vala_part_ii_waifu_love"
npc: "vala_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Dungeons/DeepCave/ValaScene.as:1305"
todo: 16
---
[if ((flag.HUNGER_ENABLED > 0))][if ((player.hunger < 25))]
You have difficulty sleeping as your stomach is growling loudly.
[/if][/if][if ((flag.AYANE_FOLLOWER >= 2))][if ((todo("timeQ") != 1))]
You tell Ayane you are planning to sleep for a few hours. The devoted priestess pulls a magnificent bed out of her bag of infinite holding and tends to your wounds if any.
[else]
You tell Ayane you are planning to sleep for an hour. The devoted priestess pulls a magnificent bed out of her bag of infinite holding and tends to your wounds if any.
[/if][/if][if (status.MarbleWithdrawl)]
Your sleep is very troubled, and you aren't able to settle down.  You get up feeling tired and unsatisfied, always thinking of Marble's milk.
[do stat tou += -(0.1)][do stat inte += -(0.1)][else][if ((flag.MINOTAUR_CUM_ADDICTION_STATE == 3))]
You spend much of the night tossing and turning, aching for a taste of minotaur cum.
[/if][/if][if ((hasCock() && (cockType(0) == "BEE")))]
The desire to find the bee girl that gave you this cursed [cock] and have her spread honey all over it grows with each passing minute
[/if][if (((player.armor == "GOOARMR") && (flag.VALERIA_FLUIDS <= 0)))]
You feel the fluid-starved goo rubbing all over your groin as if Valeria wants you to feed her.
[/if][if ((player.lowerBody == todo("LowerBody.PLANT_FLOWER")))]You lie down in your pitcher, dozing off for the night as you close off your petals to sleep.
[/if][if ((player.lowerBody == todo("LowerBody.FLOWER_LILIRAUNE")))]You and your twin sister lie down in your pitcher, dozing off for the night as you close off your petals to sleep. You hug her before closing your eyes.

"*Good night, sis.*"

"*Good night.*"

[/if][do fx HPChange(((todo("acceleratingRecoveryFactor(timeQ, true)") * ((20 + 10) + 10)) * ((((1 + 0.5) * 0.5) * 0.5) * 0.75)), true)][do fx fatigue(-(((todo("timeQ") * ((((((((20 + 10) + 10) + 5) + 10) + 20) * 1.1) * 1.2) * 3)) * ((((1 + 0.5) * 0.5) * 0.5) * 0.75))))][if ((flag.HUNGER_ENABLED > 0))][if ((player.hunger < 25))]
You have difficulty sleeping as your stomach is growling loudly.
[/if][/if][if ((flag.AYANE_FOLLOWER >= 2))][if ((todo("timeQ") != 1))]
You tell Ayane you are planning to sleep for a few hours. The devoted priestess pulls a magnificent bed out of her bag of infinite holding and tends to your wounds if any.
[else]
You tell Ayane you are planning to sleep for an hour. The devoted priestess pulls a magnificent bed out of her bag of infinite holding and tends to your wounds if any.
[/if][/if][if (status.MarbleWithdrawl)][do stat tou += -(0.1)][do stat inte += -(0.1)][/if][if ((hasCock() && (cockType(0) == "BEE")))]
The desire to find the bee girl that gave you this cursed [cock] and have her spread honey all over it grows with each passing minute
[/if][if (((player.armor == "GOOARMR") && (flag.VALERIA_FLUIDS <= 0)))]
You feel the fluid-starved goo rubbing all over your groin as if Valeria wants you to feed her.
[/if][if ((player.lowerBody == todo("LowerBody.PLANT_FLOWER")))]You lie down in your pitcher, dozing off for the night as you close off your petals to sleep.
[/if][if ((player.lowerBody == todo("LowerBody.FLOWER_LILIRAUNE")))]You and your twin sister lie down in your pitcher, dozing off for the night as you close off your petals to sleep. You hug her before closing your eyes.

"*Good night, sis.*"

"*Good night.*"

[/if][do fx HPChange(((todo("acceleratingRecoveryFactor(timeQ, true)") * ((20 + 10) + 10)) * ((((1 + 0.5) * 0.5) * 0.5) * 0.75)), false)][do fx fatigue(-(((todo("timeQ") * ((((((((20 + 10) + 10) + 5) + 10) + 20) * 1.1) * 1.2) * 3)) * ((((1 + 0.5) * 0.5) * 0.5) * 0.75))))]Letting out a yawn, you curl up in the warm covers of the bed.  You sigh and smile as the smell of food wafts over you; it reminds you of your time back home.  The scent of frying meat and eggs soon becomes too much for your sleeping mind and rouses you from your slumber.  Stretching your body out, you look around and remember your night with Vala; you must have fallen asleep in her bed.  Unable to help yourself, you follow the mouth watering aroma to the kitchen and find the loving fairy-girl there.  Her gossamer wings flutter as she hovers at the stove, naked save for the apron she wears.  The sound of grease popping and crackling fills the air along with the smell of a savory, home cooked breakfast.

You can't help but grin, the sweet girl treating you to breakfast after spending the night with her.  Approaching her, you slip your arms around her and hug her gently.  Despite your surprise hug, Vala keeps working, though she is more than happy to press her ass against you.  "*Mmmm... good morning, did you sleep well, [name]?*" she asks as she looks up at you with a bright smile of her face.  You smile back at her and slide your hands into her apron to grope and fondle her oversized breasts, the rough touch pulling a squeak and a soft moan from her lips.  "*H-hey! You're supposed to be enjoying my food, not me!*" she says with a blush on her cheeks, clearly not really minding your hands on her.  Looking back at the food she is preparing, Vala reluctantly pulls away.  "*Breakfast is done - my treat, now let’s eat!*" she cheerfully announces as she takes the food off the stove and plates the mouth-watering feast.  Each plate is blessed with a trio of bacon strips, two fried eggs and two plump sausages.  Shivering in delight at the meal ahead of you, you say a heartfelt thanks to Vala before digging in with her.

It’s a wonderful change of pace from the usual food you have in the morning.  The salty, savory meats and eggs fill you up, spreading a satisfied warmth through you as you eat.  Unfortunately for you, the deliciousness of the filling meal means it’s devoured quickly, leaving you almost uncomfortably full.  Letting out a sigh, you slide an arm around your fairy lover and pull her closer, cuddling with her at the table for a moment before pulling her into your lap.  Your hands run over her body and stroke her softly as you settle into the intimate, post-meal moment.  Vala smiles and presses herself against you, her arms curling around you as she snuggles you.  "*My hero...  I wish we could stay like this forever, [name]*" she says as she nuzzles her face into your [chest].

With her being as affectionate she is, you can't help but smile and stroke her.  This really was nice; you could see yourself enjoying many more times like this, but unfortunately you do have to get back to your duty.  Pulling Vala into a kiss, you squeeze her and hold her tightly against you for a moment before lifting her off you, telling the girl that you have to go.  She sighs, knowing that you have to get back to being her hero.  "*I know, go and be the big strong hero I know you are, just make sure you come and visit me at the bar whenever you want,*" she says before kissing you one last time and showing you to the door.  Breathing in the morning air, you head back to camp to check up on the place.
