<<<PACK>>>
<<<SCENE>>>
---
id: "ants_scene.first_ant_colony_encounter"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Inspect", "goto": "ants_scene.first_ant_colony_encounter__approach"}, {"label": "Later", "goto": "ants_scene.first_ant_colony_encounter__later"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:42"
todo: 0
---
While traversing an unfamiliar part of this desert wasteland, [if (((player.cor > 75) && (player.lust > 50)))] looking for something to slake your unquenchable lusts, [/if]you come across an abandoned merchant's cart.  The cart looks eerily disheveled, with a majority of its contents strewn about the sand.  Whoever or whatever deserted this thing did so in a hurry, and for seemingly no reason.Do you want to approach the cart *right now*, risking to attact demon's attention, or leave?

<<<SCENE>>>
---
id: "ants_scene.keep_hidden"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:77"
todo: 0
---
[do flag ANT_COLONY_KEPT_HIDDEN = 1][if (((((player.lib < 41) && (player.lust < 50)) || (player.cor < (66 - player.corruptionTolerance))) || (gender() == 0)))]After seeing the large pack of demons you decide it's best not to act.  You yourself are in no condition to help the poor creature, and knowing full well what comes after demons 'subdue' their prey, you don't want to stick around either.  You glance over and realize the skirmish has already started.  It's too late to really help her anyway, you argue to yourself, plus she's covered in muscle.

Assuring yourself that she'll be fine, you take the opportunity to flee while the demons are distracted, heading back to camp.  Leaving the ant-girl to her fate.[else][do goto ants_scene.demons_fuck_antgirl][/if]

<<<SCENE>>>
---
id: "ants_scene.demons_fuck_antgirl"
npc: "ants_scene"
image: "ants-desert-male-firstencounter"
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:94"
todo: 1
---


<<<SCENE>>>
---
id: "ants_scene.play_hero"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:171"
todo: 1
---
[if ((player.cor >= (66 - player.corruptionTolerance)))]You hesitate for a moment, fighting the urge to just sit there and watch the demons rape the poor ant.[if (todo("sceneHunter.other"))]
**Alt scene is unlocked in 'Recall' menu!**

[/if][/if]As the demons bear down on the ant-girl, you burst from your hiding place, raising your [weapon] to the air and uttering an impressive war cry.  Nobody, ant or otherwise, is getting raped if you have any say in the matter!

You are now fighting demons![do combat DemonPackDesert]

<<<SCENE>>>
---
id: "ants_scene.console_phylla"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:189"
todo: 0
---
As the demons flee over the dunes, you gather your thoughts and survey the chaotic scene.  The woman you saved has taken refuge under the ruined cart, trying to conceal herself.  Her upper torso, at least, is 'hidden' inside it, but her large abdomen and black legs jut outward, giving away her poor attempts at stealth.  [if ((player.lib >= 50))]After taking an eyeful of her smooth, enticing pussy, revealed in her current position by the inadequacies of her loincloth, y[else]Y[/if]ou walk over and tap on her shaking abdomen.  To your surprise, what you thought was skin is actually a series of skin-toned armor plates; very rigid and rougher than actual skin.  The ant flinches at your touch and shoots her head up, looking about wildly.  You watch as her large, almond-shaped eyes dart around, making absolutely certain that it's safe to come out of hiding.

Slowly, she crawls out from the back of the cart and stands facing you.  You guess she's about five and half-ish feet tall, and you can now make out her pair of perfectly firm B-cup breasts.  Curiously, her nipples are hard and stick out at least half an inch.  The interest excited by your examination must show on your face, as she blushes and quickly covers her breasts with her two larger arms - while the smaller ones hold her loin cloth in place.

Not wanting to be any ruder, you attempt to introduce yourself, but the ant-morph just tilts her head in incomprehension.  You begin a pantomime of physical gestures to convey who you are and why you're here, and after a minute or so of looking ridiculous, you suddenly see something click in the ant-morph's brain.  With amazing speed, she jumps on you, and before you can react, she plants a firm kiss right on your lips.  Your protest dies on your lips as a sudden rush of images floods your consciousness.

It's as if your mind is being assaulted by memories that are not your own.  You see a large hill deep in the desert and an extensive network of dark caves.  Day flashes to night in your mind as you see silhouetted figures emerging from the hill and one stalking off into the wilderness.  When these last images fade from your mind, you feel a tug on your consciousness, as though you are trying very hard to recall a memory you had forgotten long ago. The tug quickly becomes a pull and within seconds you feel your own memories conjured up. The most important moments of your life are brought to the forefront of your mind's eye: flashes of your home, friends, and family; your mission and entry into this land; your humble campsite and the variety of monsters you've defeated; each is pulled from your mind in turn.  This sudden transfer of information is almost too much for you to handle, and right as you're about to pass out the ant-girl breaks the kiss.

You stagger backwards and almost fall over completely, but the ant manages to catch you. Though she herself is thin, her four arms are surprisingly strong; they do little to help the disorientation, even so.  The world spins round and round as you struggle to shake off your vertigo and the girl lowers you to the ground.  Once your thoughts are collected enough to at least sit up unassisted, you find your new friend standing in front of you with a huge smile.  You feel an odd kinship from her, as though you've known her your whole life.  That can't be right; you shake your head again trying to clear your mind.  The female... ant-morph breaks into a sprint away from you and the cart, before you can ask her what just happened.  You would attempt to pursue, but she's very quick and you can yet hardly stand upright.  She leaves you surrounded by useless trinkets in a barren part of the desert and completely stunned as to what just transpired.  Although, looking around, you think you have a better idea of where you might be in the desert - you may even know how to find that large anthill you saw when the ant-morph kissed you.  Unconsciously you whisper a name quietly under your breath as you picture the scene: "*Phylla...*"

You exhale a loud sigh.  This land is still full of surprises, even after all you've seen.[do flag PHYLLA_SAVED = 1][do goto @camp]

<<<SCENE>>>
---
id: "ants_scene.enter_the_colony"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:209"
todo: 0
---
Wandering in the desert with your new, strangely eidetic memory, it's not long until you come across the large anthill.  If it hadn't been for the visions that were projected into your mind, you'd never have guessed anything like it could be hidden in such a harsh environment.  As you approach the hill, you get the familiar feeling you're being watched.

Nearing the crest, you're taken by surprise as three large ants burst out of the sand via a cleverly-concealed trapdoor.  They're much bigger than the girl you saved but seem just as muscular and, except for their large almond shaped eyes and smaller noses, appear roughly human.  They have narrow jaw lines and much sharper cheek structures, making for very masculine faces.  Where the female's abdomen was skin-toned and seemed to have large angular plates, these ants have completely smooth black abdomens.  Two of them hold makeshift spears with obsidian tips in all four hands, while the other is using a very old and very blunt short sword.  These two quickly surround you, holding you at spear-point. The one with the short sword steps forward, almost pressing his face into yours as he sniffs you.  Over his shoulder, the spear-carrying ant in front of you makes a series of clicking noises to the others.  They appear annoyed, but lower their weapons.  All three walk over to the trapdoor and the two spear-bearing ants lift it.  The one with the short sword beckons you to follow him as he descends.

As you climb down into the crepuscular cave system after your escort, the only light seems to be emitted from some kind of bioluminescent fungus that coats the walls. Your journey into the vast caverns and twisted caves of the colony leaves you very disoriented.  Luckily for you, your guide seems to know exactly where he's going; as you turn a sharp corner, you enter a massive excavated cave.  What you see therein is a complex network of tunnels in almost every direction and ants of all shapes and sizes going about their daily routine.  You would guess this is the central hub of this colony.

In the middle of this massive hub, sitting on a 'throne' of sorts, is the only other female ant-morph you've seen in Mareth.  You're suddenly overcome with a feeling of deja vu, as if you've been here before... as if you've **lived** here before.  The 'queen', as your mind persists in regarding her, is much larger than any of the other ants; on top of that, her abdomen is almost twice the size of her own body!  As your guide leads you to meet her she arches her back and all her muscles tense up, but your uncertainty quickly evaporates as she relaxes; a small flood of clear gel and a small cylindrical egg emerges from the orifice on the end of her abdomen.  The egg is quickly gathered up by another ant emerging from one of the many tunnels and just as quickly carried back into it. The sword-bearing soldier gestures you toward the large female, then disappears into the caves. She looks you over, scanning you up and down.

"*I am Queen Chylla.  Do you understand this?  Qu-een.  It's only recently I've learned this pathetic thing you call by the name of language.*"  Her tone is that of a monarch being forced to address a peasant.  Clearly she doesn't think highly of you or your intelligence.  [if ((player.cor < 40))]"*'Champion', you've been sent to this land to resist the demons and your efforts thus far, insignificant though they be, have not escaped my gaze.  [else]"<i>Despite your obvious taint, you seem to have retained your valor as the 'Champion' you proclaim yourself to be, and not as a rutting beast.  Something to be admired, for sure.  [/if]In saving my daughter, Phylla...*"  She pauses and gestures, and the four-armed girl you saved from the demon horde walks slowly and shyly out of a nearby tunnel to stand next to her mother.  'Phylla' looks very embarrassed and is blushing deeply, avoiding eye contact from both of you by looking at the ground as Queen Chylla continues her dry monologue.  "*... you have been chosen to become her potential...'mate'; much to my dismay.*"  Wait, mate?  "*My daughter has shown me how you saved her from the demons that inhabit this land.  Perhaps you were just lucky and caught them with their cocks in their hands while her back was turned?*"

The queen pauses momentarily, staring daggers at her daughter.  Chylla's gaze then darts to you, looking for all the world as if her knowledge were firsthand and her question rhetorical.  Phylla seems to shrink even further and continues to stare at the floor, not daring to rouse her mother's ire.

The imperial address stops just long enough for you to notice another egg spilling out of the queen's abdomen.  She takes a deep breath and continues, as if nothing just happened.  "*Though I do not expect you to truly understand the opportunity you've been given, I will now explain how the trials for my daughter's hand will work.*"

Chylla stands upright, and you see her muscles strain to lift her large abdomen.  Surprisingly, she's easily over 10 feet tall and is an impressive and very regal figure even with her distended backside - though, you suspect, not an agile one.

"*We've captured some of the fiercest creatures from this land; mainly for study, but they can also serve as combatants in challenges. I've constructed an arena, of sorts.  It's there you must defeat these beasts in single combat. I will warn you now, many of my own warriors have attempted the trials and none of them have succeeded; some have even perished.*"

She pauses to let that sink in, as though hoping that it might deter you.

"*When you're ready, make your way to the arena.  Good luck; I believe you will need it.*"

The ant queen gives you a dismissive wave with one of her larger arms, giving you reason to think her good will is anything but.  As you turn to leave, your eye catches Phylla's and she shyly smiles at you.  Her mother sees this and delivers a final, cryptic warning.  "*One last thing before you depart, 'Champion'.  Should you fail, the consequences, for you, will be... dire.*"

As you mull over this ominous message, your guide reappears and leads you back through the maze of tunnels, to the exit of the colony.  You leave the anthill behind and head to camp, considering your best course of action.[do flag PC_READY_FOR_ANT_COLONY_CHALLENGE = 1]

<<<SCENE>>>
---
id: "ants_scene.ant_colony_challenge"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "ants_scene.ant_coliseum_fight"}, {"label": "Leave", "goto": "ants_scene.leave_ant_colony"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:237"
todo: 0
---
[if ((flag.MET_ANT_ARENA == 0))]Unbidden, your feet return you to the anthill from before; a soldier peers from under a trapdoor at you when you arrive, then swings it open wide and beckons you to descend.  As you enter the colony, you find that only one path is lit with the bioluminescent fungus, leading you down a predetermined route.  Even with the low light, it's still hard to see exactly where you're going, and you find yourself holding your hands out, like a blinded man, to make sure you don't walk into a wall.  You can hear scurrying and unintelligible chattering echoing from darkened hallways as you descend deeper into the colony.  Just as you convince yourself you've taken a wrong turn and consider turning around, you stumble onto a sharp curve in the path.  Bright light issues from beyond it.

You guard your eyes and turn the corner.  As your pupils adjust you realized you've walked into yet another huge cavern that's been hollowed out by the ants.  The entire ceiling is covered with a huge patch of fungus, making it almost as bright as high noon.  Your eyes widen as you see an underground auditorium!  Though it appears to have been recently adapted to serve as a colosseum, the fixtures of the oval arena seem to be carved out of the very bedrock of the desert.  Looking up reveals a honeycomb-like series of stands and tunnels leading higher and higher.  This colosseum could easily fit hundreds of people, if not thousands.  As you step out into the cavern, you are greeted by a thin male ant-morph holding a clipboard in two hands and black charcoal sticks in the others. Glancing down to the clipboard you see many words - names, presumably - and all of them seem to have lines through them.  Two of them even have crude skulls next to them!  The last name on the list happens to be yours.  He notices you attempting to read the other names on his list and he pulls the clipboard to his chest.

"*You mind?!  Can't imagine what the Princess sees in you,*" he mutters, more to himself than to you.  He pauses to look you up and down.  Judging skill based on appearance seems to be common for this race.[if (flag.SILLY_MODE_ENABLE_FLAG)]

"*Oh, I'm sorry; you're not on the list.*"  You tell him that if your name doesn't appear on the list quickly, he'll find himself on the side of the road with nothing but his ass to sell to get back here.[else][if ((player.str > 50))]

"*Well, you certainly look the part.  But you're going to need more than brute strength to win here.*"[else][if ((player.inte > 50))]

You make a witty quip about how he might be making puppy eyes at someone who saved him from a horde of giant demon cocks, too, but he doesn't receive it well.[/if][/if][/if]  After a moment he looks down and scribbles something on his chart.

"*So, we're ready to start when you are.*"[do flag MET_ANT_ARENA += 1][else]Your feet bring you back to the ant colony and the guard motions you down the only lit tunnel once more.  You enter the colosseum, and as you step out into the cavern, you are greeted, again, by a thin male ant-morph holding a clipboard.  He looks up at you.

"*Oh good, you're here.  I was beginning to think you were a coward.*"  Before you can respond to his insult, he cuts you off.  "*We're ready to start when you are.  Let's hope you survive longer than the last guy.*"[/if]

<<<SCENE>>>
---
id: "ants_scene.leave_ant_colony"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:269"
todo: 0
---
Deciding to better prepare yourself first, you inform the thin fight manager that you will return later.  You leave the colony, heading back to camp.

<<<SCENE>>>
---
id: "ants_scene.ant_coliseum_fight"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:276"
todo: 0
---
[if (((flag.ANT_ARENA_WINS + flag.ANT_ARENA_LOSSES) == 0))]You tell the fight manager you're ready.  He nods and leads you down into one of the two staging areas of the arena.  You watch through the bars as the stadium fills quickly.  Although pretty much every ant face looks identical to you, the larger ones who are clearly warriors stand in stark contrast with the smaller ones that must be the workers - or maybe they're just younger; you can't tell.  Watching them gather for the impending fight, you confirm the suspicion you formed when you first saw the queen's chamber: every ant-morph except the princess and the queen is male!  Gazing out into the crowd you spot the two royal personages sitting in a special area that appears to be reserved for them.  The shy princess's gaze nervously drifts toward your room and for a moment your eyes meet.

As you raise a hand to wave, you're stopped as you hear the sounds of a shambling and banging from across the arena.  A large silhouetted beast is poked and prodded into the staging area across from you. You narrow your eyes, trying to get a glimpse of your opponent. As you do, the gates of the staging areas drop and a very angry and enraged tentacle beast thrashes out into the center of the arena.

You're fighting a tentacle beast![do combat TentacleBeast][else][if (((flag.ANT_ARENA_WINS + flag.ANT_ARENA_LOSSES) == 1))]When you arrive in the colosseum, you tell the fight manager you're ready; he nods and leads you down into one of the two staging areas for the arena.  You watch through the bars as the stadium fills almost to capacity, still resistant to the idea of so many ants living right under the sands; there must be hundreds.  Gazing out into the cheering crowd, you spot the royal family sitting in their reserved area.  The princess waves at you excitedly with two of her arms, but her mother grabs them and lowers them.  Chylla herself looks as regal and reserved as ever.  You catch the queen smiling at you, but there's something wicked behind the smile.  Before you can contemplate what it might be, the gates raise on both sides of the colosseum and you are pushed out.

You're now fighting a minotaur and it's wielding a Giant Axe!  You quickly put two and two together and realize Chylla has set you up by arming the minotaur!  You brace yourself as the beastman charges you, roaring wildly.[do combat Minotaur][else][if ((flag.MET_ANT_ARENA_GNOLL == 0))]With due ceremony, the manager leads you down to one of the staging areas for the arena.  You watch through the bars as the stadium fills far past capacity.  There must be a thousand ants here... maybe even the whole colony.  Gazing out into the crowd, you pick out the royal seating and in it, Princess Phylla.  The princess is in much finer attire than you're used to seeing - her chest is actually covered by a fine red and blue dress and her hair is combed, framing her face nicely.  Her mother is nowhere to be seen, and you can tell that Phylla is taking full advantage.  She waves and cheers for you just like the crowd is and, perhaps by her orchestration, you hear the crowd pick up a chant in your name.  Seeing Phylla chant with them makes you feel invigorated.  As the gates raise, you charge out into the center of the arena, roaring your finest battle cry; your opponent is taken somewhat aback but finds resolve and braces for your charge.[else]You move through the network of tunnels and caves and come to the colosseum once more.  You are greeted by the event manager and he ushers you down to one of the staging areas for the arena.  The noise intensifies as the colosseum fills to the brim with spectators; Phylla herself is up in her box waving to you.  You look across the arena floor and the gnoll at the other side of the arena seems just as excited to fight as you are.  The gates open and you charge each other![/if]

You're fighting a gnoll![do flag MET_ANT_ARENA_GNOLL += 1][do combat Gnoll][/if][/if]

<<<SCENE>>>
---
id: "ants_scene.phylla_tentacle_defeat"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:312"
todo: 0
---
As you leave the arena, you are met by Princess Phylla and a large group of warrior ants; the princess is looking at the ground and twiddling her lower set of thumbs.  As you clear your throat to announce yourself she jumps and makes a strange noise that sounds like a mix between a click and 'EEP!'.  She blushes and looks at the ground again, searching for something to say.

"*I'm happy you won,*" she finally manages, more to the rocky earth than to you.  "*Let me help you recover, I mean, if you want...*"

You give her a nod and she sets to work. She nervously dresses your wounds by using some strange paste and strips of cloth.  You try to make small talk but find it awkward under heavy guard.  Clearly you're still not welcome here.  Once Phylla's done, all but one of the guards disappear with her into the tunnels.

You recognize the remaining guard as the guide from your first time here. At least, so you think - the only distinguishing factor is the old rusty blade he holds.  He waits patiently as you redress, then leads you out of the colony.[do fx fatigue(10)][do flag ANT_ARENA_WINS += 1][do goto @camp]

<<<SCENE>>>
---
id: "ants_scene.phylla_tentacle_pc_loss"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:327"
todo: 0
---
After your defeat in the arena, you set off to leave but are stopped.  Princess Phylla is standing with a troupe of armed guards by the exit, holding a vial of clear liquid.  She doesn't look like she wants to give it to you but she extends it to you all the same.

"*You lost... so you have to drink this.  I mean... I'm sorry.*"

You look at the vial inquisitively but the warriors don't look like they're going to budge until you consume the liquid.  You uncork the bottle and drink the whole thing, like a shot.  Remarkably it doesn't taste like anything.  The clear liquid is a little more viscous than water, but doesn't have much else in the way of texture.  Though you were expecting something awful to happen to you, you don't even feel any different.  As you hand back the empty bottle, the guards part to let you leave.  Although, oddly, you find yourself not really wanting to, you shake your head and return to camp.[do flag ANT_ARENA_LOSSES += 1][if ((flag.ANT_ARENA_LOSSES > 3))][do goto ants_scene.antastrophy_bad_end][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "ants_scene.phylla_beat_a_mino"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:344"
todo: 0
---
As you exit the arena, amidst the cheers and roars of the crowd, you are met by Princess Phylla and slightly fewer guards than the last time.  She sees you coming and her face lights up, then runs over to you and starts doting over you. You smile and let her do her thing.  Once she's done, she looks deep into your eyes.

"*I... I w-was wondering... I mean...*"  She raises her head to yours and just as you assume she's about to kiss you, one of the guards grunts loudly, interrupting the moment.  He then motions her to follow him into the tunnels.

You hear someone else clear their throat behind you, and turn to see your guide, his trusty rusty blade at his side.  He simply shows you to the exit of the arena before turning and walking away.  Apparently he trusts you enough to see yourself out?  You follow the lit tunnel back to the surface.[do fx fatigue(10)][do flag ANT_ARENA_WINS += 1][do goto @camp]

<<<SCENE>>>
---
id: "ants_scene.phylla_pc_lost_to_mino"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:359"
todo: 0
---
After your staggering defeat and subsequent humiliation in the arena two guards approach you as you try to leave.  One of them holds out a small vial.  Princess Phylla is off in the corner of the room crying, and you try to move closer to her but one of the guards steps in front of you.  "*Drink!*" he commands, uncorking the vial.

It's strange... you don't care for the idea of being commanded by an ant, but you find yourself indifferent now that you smell the liquid.  You drink the whole thing in one go; it has no taste or texture and afterwards you don't feel any different.  The guards tell you to leave again, though you don't really want to.  Looking around you, you muse that you would be completely contented with staying underground here for a while... maybe forever, if you had to!  One of the guards, however, pushes you towards the exit, causing you to stumble a bit until you catch yourself.  Before you leave, you glance at where Princess Phylla was watching you, but she's already been removed by the other dutiful guards.  You head up the path to the surface, and from there back to camp.[do flag ANT_ARENA_LOSSES += 1][if ((flag.ANT_ARENA_LOSSES > 3))][do goto ants_scene.antastrophy_bad_end][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "ants_scene.phylla_pc_beats_gnoll"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:374"
todo: 1
---
[if ((flag.ANTS_PC_BEAT_GNOLL == 0))]As you stand over your defeated opponent and the red mist of combat fades, you finally become conscious of the crowd.  Everyone is cheering, and some are even throwing gems into the arena at your feet.  You hold your [weapon] up to the sky proudly, only making them erupt in greater roars and whistles.  As you make your way out, Phylla greets you, doting over every cut and scrape, as maternal as always.  You smile and let her do her thing.  The usual guards don't seem to be around, but you suppose they're lurking just out of sight.

"*You're the most amazing champion I've ever met,*" the girl says.  "*I mean, not that I've met many; you're actually the first.  Er, the first I've ever talked to...*"  She seems to stumble around the words - you're not sure if she's just shy or if she's unused to speaking; both, maybe.  Clearly she doesn't have a chance to talk with outsiders often.

Gingerly, you raise a finger and put it to her lips, shushing her, then flash her a wink and a grin.  She blushes slightly and returns the smile.  There's no time for more than that, as two guards arrive; one to reclaim her and the other - your rust-wielding guide - to escort you out.[do flag ANTS_PC_BEAT_GNOLL += 1][else][if (((((flag.ANT_ARENA_WINS - flag.ANT_ARENA_LOSSES) >= 2) && (flag.ANT_ARENA_WINS >= 3)) && (gender() > 0)))][do flag ANT_ARENA_WINS += 1][do goto ants_scene.ant_girl_good_end][else]This isn't the first time you've accomplished this, but it still brings the crowd to their feet.  You simply stand in the center of the arena, taking it all in.  Phylla makes her way to you, blushing as the rowdy audience follows her with catcalls and demands for her to give her champion a kiss.  She tends to you as always and, when she's done, takes your hand in hers and looks at you expectantly.  You smile at her, brushing the hair from her face with your other hand; she colors deeply at the contact as two guards appear to lead you both off.  Having no more reason to stay, you allow your guide to return you to the surface.[/if][/if][do flag ANT_ARENA_WINS += 1][do goto @camp]

<<<SCENE>>>
---
id: "ants_scene.phylla_gnoll_beats_pc"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:400"
todo: 0
---
[if ((flag.ANTS_PC_LOST_TO_GNOLL == 0))][do flag ANTS_PC_LOST_TO_GNOLL += 1]You lie on the arena floor, listening to the crowd boo you and cheer the gnoll.  After enough time to recover yourself, you stand up and start to head to the exit.  Four guards block the way and one of them presents you with a vial of mysterious clear liquid, motioning for you to drink.  They appear disinclined to let you leave without doing so, and as you peer down into the uncorked vial, a strange tingle in the back of your head tells you not to worry.  You drink it in one gulp and the guards tell you to leave.  You are completely oblivious of Phylla crying to herself as you stroll past her.[else]The crowd boos you loudly as you exit the arena.  As you do so, four guards block your path; one of them presents you with a vial of mysterious tasteless liquid.  "*Drink!*" he booms at you.

You quickly grab the vial and drink its contents, irritated at being crowded by the ants.  After drinking it however, the feeling lessens somewhat.  You look at the vial absently, then shake your head.  The guards move aside and you step past them; you look around a bit for Phylla but don't see her.  Not having any reason to stay, you return to the surface.[/if][do flag ANT_ARENA_LOSSES += 1][if ((flag.ANT_ARENA_LOSSES > 3))][do goto ants_scene.antastrophy_bad_end][else][do goto @camp][/if]

<<<SCENE>>>
---
id: "ants_scene.antastrophy_bad_end"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:424"
todo: 0
---
As you go to leave the arena queen Chylla and four bodyguards approach you.

"*Come with me, it's time you join our colony.*" Chylla states dismissively.  You want to leave but at the same time, the idea of being underground helping the colony grow is something you never considered to be an option.

The queen continues in her dry tone. "*As I suspected, you have proven yourself inadequate for surviving on the surface world, much less a fitting suitor for my daughter's hand.  The only way you can survive in this world, is with us. Come.*"

Considering the options of fighting your way out or just joining willingly, you choose the latter.

You're half dragged, half shoved deeper into the colony than you've ever been, accompanied by an escort of armed muscular warriors, and Chylla.  Eventually you arrive at a room that looks a small step up from a prison cell.

"*Welcome to your new home [name]. Your meals are to be delivered every 4 hours. You will eat, every morsel.  Is that understood?*"

Before you can even respond she continues.

"*Any attempt to leave this room without my express permission will result in your death. When I choose to allow you out, you are to not talk to my daughter. In fact, I forbid you from ever making contact with her in any way... Farewell 'champion'.*" Chylla turns and leaves, leaving you in your room. Once you hear the sounds of footsteps completely fade you take a step to leave, seeing as there's no bars or barriers to stop you. As you reach your 'door frame,' you're suddenly reminded that you're not fit for the surface. The queen was right, you muse. Perhaps this is what's best for you, at least you'll be safe here. Looking at your new room you get the strange feeling that you're finally at home. You've been traveling and searching and finally found what you're looking for. Gazing out your doorway you come to the realization that even if you wanted to leave you would be completely lost in the maze like structure of the colony. You chuckle to yourself, how silly of you to think to escape.

After a few hours daydreaming of what Chylla might task you with, a small ant brings you a small clay cup filled with the clear liquid that the vials were filled with. Wordlessly, he extends it to you. Accepting the cup you thank him with a pat on the head as he skitters off. Drinking deep, the liquid glides down your throat. A sudden feeling of safety and warmth covers you as the liquid hits your stomach. After you've completely drained the contents of the cup you feel a strange thankfulness for everything you've been given, even if it's only a small room. It's the best room you've ever had and you never want to leave it.

Days past of the same routine. An ant comes, gives you a cup and sometimes some food then disappears back into the tunnels...

**Epilogue**
You live out the rest of your days in blissful ignorance, helping the colony in any way you can. Mostly you're used as an experimental sex toy. They force you to drink an uncountable number of different potions and elixirs. Eventually you start to beg for more as your mind and body crave the sexual liquids. Oftentimes Chylla even puts you in the arena, sometimes to pleasure yourself in front of the whole colony or calling upon you to service as many males as you can please at once. Sometimes you're a male, sometimes you're a female, and sometimes both. Your mind becomes completely consumed with pleasing the colony in any way you can. You never get to see the outside world or Phylla again, but you don't care. You're busy pleasing every cock placed in front of you. As long as you're helping the colony grow and become strong, nothing else matters to you.[do fx gameOver()]

<<<SCENE>>>
---
id: "ants_scene.ant_girl_good_end"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Use Penis", "goto": "ants_scene.phylla_first_time_penis", "if": "(!(!(hasCock())))"}, {"label": "Use Vagina", "goto": "ants_scene.phylla_first_time_vagina", "if": "(!(!(hasVagina())))"}, {"label": "Not Now", "goto": "ants_scene.decline_ant_sex_for_now"}, {"label": "Reject", "goto": "ants_scene.reject_ant_sex"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:448"
todo: 0
---
**New scene is unlocked in 'Recall' menu!**

As you turn to leave, something is different; the crowd seems unusually silent. Phylla swiftly climbs down from her seat and jumps into the arena.  You glance warily at the gnoll but it's already being dragged out.  Phylla runs to you, and gives you a massive hug, wrapping all four of her arms around you and squeezing as hard as she can.  Her open display of affection leaves you more than a little shocked, given the creaking and soft cracking of bone in your body.  Interlocking her fingers with yours, she turns and raises your hands in the air, proclaiming your victory to every ant in the colony.  The awed crowd suddenly erupts, filling the stadium with cheers for your victory.  She turns towards the exit and tugs on your sleeve.

Phylla drags you blindly through myriads of unlit tunnels until you reach the Queen's chamber, where Chylla seems to be awaiting you. Though, something is different than the last time you saw her; she's dressed just as regally as Phylla is, but it appears more...  formal.

"*Phylla seems to have been right about you. You are as smart as you are strong. Though I had my doubts, you are truly something special.  You have my blessing to start your own colony with Phylla, should you choose to.*" Chylla turns to her daughter and nods some kind of silent message.  You're not sure if the Ant-Queen has really warmed up to you, or she's just saying it because she must in her role as Queen, bestowing a great honor on someone she detests.  Whatever the reason, Phylla seems ecstatic about what's to come next.

Phylla pulls you off to a private chamber.  Unlike the passages that run through the colony, this one is actually lit, allowing you to follow behind Phylla as the two of you enter her quarters.  You assume this is the Princess' room judging by the layout; there's a small stone bed with some sheets neatly folded and a few multi-colored silk pillows strewn about the floor.  In the center of the room there's two larger cushions with a golden bowl in between them.  It looks like her room has been set up for some kind of ritual.

Once Phylla sees you've taken it all in, she sits you on one of the large cushions and plants herself on the one across from you.  She pulls out a vial of clear liquid and pours it into the golden bowl that sits on the floor between you.  The color of the liquid changes as soon as it makes contact with the bowl, refracting the light as a prism would.  As the rainbow-tinged light spreads, so does the sweet smell of flowers, emanating from the golden bowl.

"*I'm happy you're with me, for this.  I mean, you do want to be with me, right?*"  You nod, although you're not entirely sure what 'this' is.

A huge smile grows on Phylla's face.

"*This is going to feel strange for you, at first.  I mean, after too... but not during...  I mean-*" She looks away from you bashfully.  "*It will be strange for me too.  It's my first time, so I'm not really sure what's going to happen myself, I mean, I just...*"  The nervous Princess stammers out.

You're not really sure what to do or say in this situation, but you quickly put two and two together.  It seems Phylla wants to take the lead, as she crawls over the incense and presses her body to yours.  You take a deep breath as her earthy smell mixes with the sweet scent of flowers.  Your bodies start to move on sexual instinct, as you hear your new lover's deep breathing in your ears.  Your lips press lightly against her neck as your arms wrap around her.  Lightly dragging your nails down her back, you seek to test the waters.  Phylla shudders in your arms, a small moan escaping her mouth in response.  As your small kisses move up her neck and across her cheek, your lips meet hers, her tongue pushing into your mouth as your caress begins to deepen, and you feel a wave of emotions wash over you.

As you look into her eyes and your lips lock together, you feel as if you're a single mind. It's one of the strangest feelings; you can feel... what she's feeling.  As you run your hands over her body you feel your own motions as if you were the recipient.  It's almost thrilling in a way, knowing exactly how your touch feels on another.  You smile wickedly as you lay her down on the cushioned pillows.

<<<SCENE>>>
---
id: "ants_scene.decline_ant_sex_for_now"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:473"
todo: 0
---
Your mind finally fires up and shake your head. You just tell her that today just isn't the right day.

"*I... I understand.*" She looks down and pauses in silence then looks back at you, smiling nervously and resumes, "*Please, come back anytime.*"

You reassuringly tell her and plant a kiss on her lips then get yourself redressed and make the departure back to your camp.[do flag PHYLLA_GEMS_HUNTED_TODAY = 1]

<<<SCENE>>>
---
id: "ants_scene.reject_ant_sex"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:486"
todo: 0
---
Your mind finally fires up; she's not worth your time. You quickly dart off towards the door, leaving Phylla heart-broken.

"*What are you doing? I mean... You won't?*" She looks down, tears leaking from her eyes.

You have a feeling that you won't see her again.[do flag ANTS_PC_FAILED_PHYLLA = 1]

<<<SCENE>>>
---
id: "ants_scene.phylla_first_time_penis"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:499"
todo: 3
---
Sporting a painfully obvious tent, your body betrays its desire for sexual gratification, and it causes Phylla to smile with interest.  "*I-I didn't think I had that ability to... to...  I mean I'm not like you, so I thought...*" she begins, but trails off as she takes in the rough, obscured shape given off by your bulge.[if ((cockArea(biggestCockIndex()) < 72))][if ((cockArea(biggestCockIndex()) < 36))]

Her delicate face wears an expression of utmost curiosity.  She seems to be interested in your outline but unsure of what to do with it. As if she's never... then you recall her saying it's her first time; she's a virgin![else]

The constant bobbing and twitching of your [cocks] is apparently not obvious enough to her that your trousers aren't built to accommodate the size of your loins.  You grimace in response as the fabric of your pants become painfully constrictive and unyielding. Snapping out of her inexperienced musings, the Ant Morph sees your obvious predicament.

In an effort to get your loins free she rushes in, all four of her arms working feverishly to help spring you free.  After a quick flurry of motions, your [cocks] snap out of your britches; the size of which apparently intimidates the Ant Morph, whose eyes go wide.  "*H-Ho- How am I... wow...*"[if ((cockTotal() > 1))]

She probably won't be able to handle ONE, let alone all of your [cocks]![/if][/if][else]

The fabric of your pants simply cannot contain your [cocks] any longer as you frantically tug and yank at the button, trying to get your loins free before you injure yourself or ruin a good pair of trousers. Phylla's absent mindedness comes to an abrupt end when she sees your face flush with red and fury as you desperately work to free yourself.

"*I-I've never... is that... your...  I mean...*"  You give her a quick, serious look as you continue to fidget with your trousers.  "*Eeep! Let me help you!*"

Too late!  With a final groan and a rip, your pants give way to the force and power of your quickly hardening [cocks], sending a cursed button flying asunder from your waistline. The button connects with Phylla's forehead with a mighty 'thwack' and careens off her skull.  Fortunately for you, and her, she's more fixated on what's coming out of your pants rather than the pants themselves.

Despite the early warning, [if ((cockArea(biggestCockIndex()) > 100))][cock Biggest] swings downwards at her, causing her to unleash a surprised scream as she scrambles out of the way, narrowly avoiding being smashed by the brutish, fleshy cudgel as it swings downward in what arguably could have been a debilitating injury for Phylla.[else][cock Biggest] bursts outward and slams into her shoulder blade. "*Ahh~tk!*" She clicks, more in surprise than pain.  She rubs at her bruised shoulder, somewhat shocked that someone could possess THAT kind of ability.  [/if]"*Oops*", you playfully apologize.  Phylla looks completely awestruck and doesn't seem hear you as her large eyes are fixated on your enormous member[if ((cockTotal() > 1))]s[/if].[if ((cockTotal() > 1))]

Overwhelmed by the sight of ONE of your members, Phylla arguably goes catatonic when she sees all of what your packing.  She probably won't be able to handle the one, let alone all of your [cocks]![/if][if (((countCocksWithType("TENTACLE", 96, -(1), "length") > 0) || (countCocksWithType("TENTACLE", 60, -(1), "length") > 1)))]

At your whim, you command your tentacle dick[if (((todo("player.tentacleCocks()") > 1) || (todo("player.stamenCocks()") > 1)))]s[/if] forward and wrap them tightly around Phylla, taking her hand and tugging her in close.

Opting to josh her a bit, you release your cock[if ((cockTotal() > 1))]s[/if] from around her and hang it in front of her face, grinning your antics on your face as Phylla stares at [if ((cockTotal() == 1))]it[else]them[/if], slightly intimidated.[/if]

"*W-What is that?  I m-mean... don't tell me you're THAT big!  There's gotta be something for you to... "put" in me, right?...*"  You see her peek around your cock[if ((cockTotal() > 1))]s[/if] looking for something more sizeable.  You can tell Phylla is more scared of what might happen to her than what might happen to you.[/if]

<<<SCENE>>>
---
id: "ants_scene.male_phylla_continuation"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:554"
todo: 1
---
Phylla stares down at your [cocks] and starts nervously rubbing her hands together.  "*It's my first time... I mean, I hope it isn't going to be bad for you...*" she says, before trailing off; uncertain of her sexual prowess.

<<<SCENE>>>
---
id: "ants_scene.phylla_first_time_pure_babies_fuck_ending"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "ants_scene.waifu_quest_over"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:613"
todo: 2
---
For a while, you allow Phylla to slowly adapt to your presence inside of her and the stretching of her vaginal walls; something she reacts to with soft moans of pleasurable appreciation.  She wears her obvious discomfort at being forcefully stretched by your [$ desc('cock', cockThatFits(50))], but you see she can hardly complain as her body cradles yours in an attempt to keep you where you are.  Once you feel she's comfortable you start slowly pumping away at her, gradually building your own rut.

You feel the smaller set of her hands move between your [legs] and start to fondle your [if (hasBalls())][balls][else]sensitive taint[/if].  The moans that escape her lips pick up in both volume and stress as she knowingly encourages your lustful efforts on.  The working of her hips in concert with your thrusts affirms her readiness for your full force, giving you the all clear to pin her down and free your sexual aggression on her tight little love hole; slamming your cock into her, picking up the force and tempo behind each thrust.

Phylla's own sporadic moaning begins to mimic your movements, increasing in sync with each hard thrust into her.  The many soft, delicate hands of the ant morph cling to the bedding and tighten with each gyration, intent on not letting go until you both achieve your mutual satisfaction.

Phylla abruptly connects her mouth to yours with another fierce kiss, darting her tongue in your mouth and against yours, slapping it around with surprising ferocity as your saliva intermingles. Your carnal pleasures suddenly begin to mix and intertwine with something... else.  It dawns on you that Phylla has initiated her "link" once more; Pleasures, of your own and your lover, are shared between you both instantaneously.  The primal need to guide your [$ desc('cock', cockThatFits(50))] deeper into her passes from her mind to yours.  With this new shared perception you feel the walls of her vagina sending pulses down your shaft, washing you in waves of pleasure.  Her long cilt drags along the shaft of your cock, causing her to arch her back again and again.  Your thrusting comes to a rapid staccato as your hips and hers work together in shared concert.  Yet, you can feel her grasping and understanding your rut; your need to work your cock just right along her depths.  Your need to penetrate her as hard as you can as you both build your orgasms.  Your feeling of the uncontrollable, primal urge to inseminate her love canal and breed her to bear your young.  You unknowingly make a snarl and grind your teeth together as you pound away at her, too consumed by animal like lust to notice.

At this tempo, it's not long before your mind is suddenly bombarded by unfamiliar warnings.  It's a mix of yes and no, go and stop, pleasure and pain; and you revel in what exactly what it's receiving.  Thankfully the mixed messages from Phylla are understood within a few moments as she abruptly clamps down hard with her whole body and braces for what is to come.  With a girlish little howl, Phylla can't resist it anymore and climaxes.  You can feel the sweet smelling, and very wet release of her lady fluids on your genitalia.  Nearing your own orgasm, you begin to thrust at just that right angle, her vagina seemingly begging for you to release inside her.  It's when your [$ desc('cock', cockThatFits(50))] is deepest inside her that she sends a fleshy quake down her vaginal walls.  As if that wasn't enough; you feel a whispering in your mind beckoning you to flood her with your seed.  You feel a distinct pull on your consciousness; as if impregnating her would fulfill her every need, her very destiny to become a mother.  This emotional crescendo is too much; you can't ignore it, can't control, or bear it any longer.  You arch your back, giving one final rock crushing thrust as your [$ desc('cock', cockThatFits(50))] reaches its deepest point inside her.  Grunting fiercely, you cum inside her, firing your [if ((cumQ() < 50))]thin[else][if ((cumQ() < 500))]hefty[else]thick[/if][/if] ejaculate far into her womb.  Phylla responses in kind, working her hips and squeezing your body with her legs in an almost milking fashion, trying to draw as much seed as she can into her womb.

With the last of your strength you pull out of Phylla and watch as almost none of your semen spills out of her.[if (((cumQ() >= 100) && (cumQ() < 1000)))]  Truly amazing considering how much your loads usually contain.  You think you see a little bulge in her stomach that wasn't there before.[else][if ((cumQ() >= 1000))]  As you look down at her nethers your mind struggles to understand just how she could... then looking up her body, you see.  Her belly is bloated with your sperm, almost to the point of already looking pregnant.[/if][/if]

Spent, you drop your head down next to Phylla's, panting and breathing heavily as you resign yourself to rest.  Bits of the link remain as you feel Phylla's contentment.  She strokes your head lovingly, and pats her stomach.  Clearly her thoughts dwell on the package you just deposited inside her.  With the sync quickly fading you probe her mind one last time.  You can almost feel the sensation of your hot, sticky semen as it clings heavily on her vaginal walls.  A warm feeling flows over you as the excited thoughts of you getting her pregnant on her first try, making her a mother at long last... or so Phylla seemingly hopes.  Finally you sense at long last the closeness and intimate bond that she feels she shares with you at this very moment.  A sense of not wanting to let go, and wanting the breeding that has just past to continue forever and ever.  She yearns to pop out as many children as her body will allow her to and fulfill her need to breed.[if (todo("player.canOvipositSpider()"))]

This overwhelming maternal feeling brings forth an interesting idea!  Turning to Phylla, you tell her that you can help to make her desire come true.  She looks at you a bit taken back, as if what you already did wasn't enough already.

You go on to explain, telling her that your body is chock full of eggs that eagerly await a willing host to gestate in.  If she wants to birth as many children as possible, your union can grant her wishes; albeit, she will be birthing both Ant and Spider children.[if (((((player.inte / 20) + roll("ants_scene.phylla_first_time_pure_babies_fuck_ending#1:0", 20)) + 1) < 16))]

Phylla ponders for a moment and shakes her head.  "*I'm sorry [name], I'm not comfortable with that right now.*"

"*Maybe later though...*"[else]

With some hesitation and consideration, Phylla ponders the idea of being a brood-mother in more than one way for a bit.  With a shy smile, Phylla reluctantly agrees to house both of your children.[if ((flag.TIMES_EGG_IMPREGNATING_PHYLLA == 0))]

"*H-How will we do this?*" She inquires. "*I mean, I've never seen or heard of anything mating with a Drider before... M-my eggs come out of my abdo~*"

You raise a finger to her lips and tell her to lie down against the bed and to relax.  You know exactly where her eggs come out of.  The image of Phylla dropping eggs out of both her vagina and her abdomen makes you want this all the more.  Though the link you send this image to her, and feel her well up with maternal pride.  In uncertain anticipation, Phylla heeds your directions and lies down, her back on the bed with her abdomen curled in the air.[else]

Phylla quickly gets into position, although at first she looks uncertain of if what's she done is correct.[if ((player.cor < 75))]  Little does poor Phylla know, you're going to just use her as a baby maker to ease the tension of your own sacks.[/if][/if]

In uncertain anticipation, Phylla heeds your directions and lies down, her back on the bed with her abdomen in the air.  You help pose her in the right position; angling her pussy towards you as you clamber along the bed. Finally coming to rest on top of Phylla, you take her soft face in your hands and kiss her, firmly holding her against you as you work your ovipositor against her vagina.

Her tongue probes your mouth seeking your tongue as Phylla compresses her arms around you. Knowing she's ready, you work your way into her and begin to release your lubricating fluids.  Phylla moans into your mouth as the secretions tickle her pleasure centers.  Through the link, you tell her to get ready; the ovipositor bottoming out deep in her womb, feeling the first of many eggs working their way down your ovipositor and into her pussy.

She squints and braces for the inevitable egg forcing its way into her.  She breaks your long kiss; gasping as the oval mass finally makes contact and works its way into her.  You can feel the egg as it makes it way into Phylla, stretching her cunt out to accommodate future deposits.  As the frontrunner hits her cervix and manages it to make its way inside, she manages a small moan of discomfort.

"*UGH!  Its hurts... a little~ feels so strange... I-mea~ good!  Give me more!  Please!*" She cries out, her maternal instincts kicking in as her desires to bear many young overtake her.

You comfort her while telling her that you have a few more on the way; something that causes Phylla's eyes to roll up in her head.  You feel the thoughts of being filled with so much new life that she will eventually birth to overwhelm her senses.

Egg after egg slides into Phylla, causing her to moan louder and louder with each egg. Her stomach quickly starts to bulge bigger and bigger with your brood as you stuff more into her.[if ((player.cor >= 75))]

You can feel her ask you to stop though the link as her body starts to pull away from you, stating that she's nice and full and that any more could hurt her. Not yet! You know she can fit at LEAST three or four more! You KNOW she can hold them safely, she just needs to "*man up*". Using your numerous legs and arms you pin Phylla to the ground. Completely stopping her pulling away. Phylla screams in pleasure or pain, you can't really tell but you continue to deposit your eggs into her.[/if]

At last, the final egg laid inside of Phylla, you retract your ovipositor from her love hole; it'll recover in time. Phylla rubs her belly and gleams with delight, filled with her lover's future children that will help the colony to grow strong.[if (!((flag.npcpreg.ants_scene.type != 0)))][do fx knockUpForce("PREGNANCY_DRIDER_EGGS", (8 * 24))][/if][do flag TIMES_EGG_IMPREGNATING_PHYLLA += 1][do fx dumpEggs()][/if][/if]

The link fades not long after you both have settled down, and Phylla hums her approval as she kisses your neck lovingly.  You smile back, but never knew how strong one's maternal instincts could really be.  Hearing primal drives that are not your own was almost deafening.  Yet, you can't help but feel an appreciation for such an understanding that has been shown to you.[if ((todo("camp.loversCount()") > 1))]

So this is what your other lovers must feel.[/if]

You drift off to sleep not long after, while Phylla demonstrates her appreciation for the intimacy you two just shared, kissing your body and rubbing you sensually as you doze off.[do fx sexReward("Default", "Dick")]

<<<SCENE>>>
---
id: "ants_scene.phylla_corrupt_masc_ending"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "ants_scene.waifu_quest_over"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:661"
todo: 2
---
For a few moments longer, you pump yourself hard against her rump in an attempt to "break" your new fucktoy in.  Once you're satisfied that she will be able to handle what is to come, you take to sliding yourself along against her fuckhole as you grab her by the hair.  The backside of her abdomen grinds along your [if ((player.tallness <= 72))]chest[else]belly[/if], but it will only serve to help you.  You will need a brace for what you're about to pull and her rigid abdomen will do just fine.  Phylla makes a confused noise, glancing over her shoulder with a look of concern growing on her face.

"*W-What are you doing?*" she asks nervously. "*This isn't how I imag~*"

Without letting her finish, you plunge your [$ desc('cock', smallestCockIndex())] into her, causing her to yell out in sheer surprise and discomfort.  "*This is how **I** mate!*" you inform her, telling her that she won't EVER forget her first time with you.  Her mouth goes open slightly before your subsequent gyrations put an end to whatever she was going to sputter out.  Smirking like a mad jester at the position you have Phylla in, you begin to work your hips as you dominate her from behind.  You hear your [if ((balls() == 0))]thighs[else][balls][/if] slap loudly off of her rump with every aggressive thrust against her clit.  She wails out in frustration at the lack of intimacy that you apparently have in mind.  The moaning that is mixed into her pathetic protests, however, suggests that the naive little woman is getting off on being treated so roughly; a hard slap on the ass affirms this as she whines out in annoyed pleasure.  You feel the growing heat from her pussy as it gets wetter and wetter, continuing your pressure on her abdomen as you use it to support your brutal fucking of her cunt.[if (isGoo())]  Perhaps the poor dear could use some tender attention, you ponder to yourself.  Reducing the solidity of your body, you work her abdomen deep into your sticky, goopy body, re-solidifying once she's firmly in there and lowering your hands down to her nipples, pinching them hard as you continue your pumping of her rump.[/if]

Poor Phylla can only grasp at her cushions as she struggles to maintain her comfort.  The brutish drilling of her pussy forces her to lift her rear further and further towards an acute angle. Try as she might, her efforts are no match for your barbaric tactics as you pound her love hole into oblivion.  All her attempts at maintaining a comfortable position quickly evaporate, and she resigns herself to being roughly taken from behind.  You watch as she buries her head into her cushions to muffle her howls of painful ecstasy.[if ((todo("player.cockThatFits2(phyllaCapacity)") >= 0))]

Intent on increasing your own pleasures, you decide to work [if ((cockTotal() > 2))]one of your free cocks[else]your free cock[/if] against her tight ass. Feeling this new intruder, she turns back to you.

"*No... P-please, you can't... I mean...*" she manages to protest between moans of ecstasy and cries of pain as your cock works its way deeper with each thrust.  Scoffing at her plea, you guide your other cock into her anus.  It was never her choice to make in the first place, you tell her.  You feel the tightness of her muscular butt squeeze around your shaft - it's not as tight as her cunt is but it'll do!  You continue to thrust your hips as your cocks fill both of her holes.  You hear more muffled, painful moaning as you pound away along her anus.

**You have taken Phylla's anal virginity! And you love every second of it.**[if ((biggestCockArea() > 50))]

Seeing as how her hands aren't busy and she's certainly not using that mouth for anything useful; you reach down and guide one of your cocks so it presses against her down turned stomach.  You tell her to press it between her breasts and start sucking at the head.  Though this doesn't stop you from pounding away at her backside. She quickly grabs your [cock biggest] with her smaller hands and guides for a better position between her breasts.  She uses her upper hands to press her breasts together.  You immediately feel the effect of her B-Cups as with each thrust they warm the shaft of your long cock.[/if][/if]

You maintain your vice-like pressure on her abdomen as you press onward, forcing your member[if ((todo("player.cockThatFits2(phyllaCapacity)") >= 0))]s[/if] deep within her.  You further your power and control over Phylla, in a way that seems to convey to Phylla to let it all out, don't hold back, to have her completely resign herself to you.  The unconscious move unleashes a loud series of lust-filled gibberish from Phylla.  You feel her body fold to your will as she abandons her shyness and restraint, mashing her rump against you with the intent to rut along with you like two primal animals intertwined in savage mating.  You can't see it, but you taste her hunger to be bred; you can feel and visualize her attractive, beet red little face wearing her passion as she clenches her teeth, your instincts and consciousness completely taking her over and commanding her to hump and fuck your cock until she gets what her cunt hungers for.

The minutes that follow are hard for either of you to accurately remember.  The sweating of your bodies as they grind against each other.  The smell of your coupling filling the air...  Phylla moaning out like a cheap whore who's getting paid in gold bars... the increasing noisy crescendo of flesh as you rapt, your pelvis against her pussy.  All of it is but a murky blur of fierce, barbaric lust before the final release.  As you near orgasm, you can hear something in your head... something foreign... something warning Phylla that you will lead to her downfall.  Pleading with her to get away from your corruptive taint...  the instantaneous cockblocking voice of concern is quickly drowned out in a loud series of unmuffled wails and moans as Phylla nears climax.  You ignore the strange pleas but you aren't sure if she heard it or was she was the one thinking it.  The distraction gone, you continue thrusting wildly against her.

With a roar that would cause even gods to notice, you explode into her.  Your cock[if ((cockTotal() > 1))]s twitch, [else] twitches, [/if]ushering forth your corrupted seed into her womb[if ((todo("player.cockThatFits2(phyllaCapacity)") >= 0))] and her ass.[else], and onto the bedspread below.[/if]  As her pulsing cunt works to suck the semen out of your [if (hasBalls())]balls[else]shaft[/if], Phylla retaliates with her own orgasm, flooding your groin with her sticky girl cum.  You glance down to your joined nethers and find a massive amount of Phylla's cum has pooled around your knees and more seems to be flowing every second.  Clearly, she's a squirter.

Phylla's wailing becomes muffled once more as she drives her face back into her pillows. Taking a deep breath you clear the orgasmic high from your mind.  You manage to calm down, and with a loud 'slack' sound, you dismount her.  Whatever link there was between you two is now thankfully broken.  Laying back you consider the 'warning' you felt, as Phylla curls up next to you.  You ponder what will happen to Phylla if she continues to mate with you?  Will she turn into a mindless slut that exists solely for your carnal desires?  Will she allow the corruption of you to take root and control her life?  Or maybe you should take a good look at yourself and see if what you're becoming is truly something you want.[if (flag.SILLY_MODE_ENABLE_FLAG)]

You remember an old saying: "*Those who fuck monsters are doomed to fuck monsters*".  No, that's not right.  "*Those who are monsters are doomed to fuck monsters?*"  No, that's not it either.  Oh well.  You're sure it has something to do with something fucking something else.  A good analogy for your time here in Mareth.[/if]

Perhaps corrupting her is the best route; look how you turned out! You could live with that...!  Giggling, you smirk at the thought of Phylla's mother; how she was right about you the whole time.  The thought of what kinds of corruption you can inflict on Phylla fill your mind until you finally drift off, holding your unsuspecting victim in your arms.[do fx sexReward("Default", "Dick")][do stat cor += 5]

<<<SCENE>>>
---
id: "ants_scene.cuntmuffin_lingus_phylla_dick_big"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "ants_scene.waifu_quest_over"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:723"
todo: 3
---
Sadly, as you gaze down at your [cocks], you realize that trying to penetrate Phylla with your freakishly large prick[if ((cockTotal() > 1))]s[/if] isn't going to work.  Phylla's eyes begin to tear up as she also comes to the realization that her first time is a non-starter.

Not wanting to leave her virgin night a bust you playfully push her back onto the cushioned floor, causing her to land bottom first.  Confusion washes over her as she struggles to understand what you are planning to do; something that's further exacerbated when you lay down next to her.  Awkwardly you roll over on your back, doing your best not to knock over any furniture in the process.

"*W-What are you doing?*" she asks, somewhat upset that she won't be getting the traditional first time sex.  Arcing your [cocks], you [if ((todo("player.longestCockLength()") < 69))]angle your hips so that [if ((cockTotal() == 1))]it points[else]they point[/if] at the ceiling, placing them out of the way for what you have in mind.[else]angle your hips so that [if ((cockTotal() == 1))]it is[else]they are[/if] aimed out the doorway.[/if]  You wickedly beckon Phylla over to you with a hooked finger.  Phylla looks at you quizzically for a moment before it dawns on her.  Her eyes widen and cooing she scrambles over to you.

Phylla giggles in relief at both her inexperience and embarrassment over not being able to take a hint.  Disrobing as she walks towards you, her hips and abdomen swaying sensually, you can see her long clit sticking out of the folds of her pussy.  Clear strands and drops of her wetness glean from between her legs.  You see her lower set of arms disappear between her legs as she moves around you.  Phylla then emerges above your head.  Her hips shift and come to a stop with her facing outward on top of you, the warmth of her moist cunt washing over you, and you clearly seeing her long inviting clit, begging you to lick at her button.  You reach up and take hold of her chitinous legs.  You slowly drag her hips down and press your mouth against the smooth folds of her labia.  The intoxicating aroma of her scent fills your nostrils, causing your eyes to roll back in your skull.

Looking down she places her larger set of hands on your shoulders, and playfully shoves you back against the bed.  Ruefully, Phylla reaches down toward your face with one of her smaller hands, as if wanting to show you something.  Her small hand is covered in what appears to be her own love juices.  Holding you in place, she gently places her hand on your cheek and slowly glides her lathered fingers along your chin, leaving a small trial of sweet smelling nectar.[if (flag.SILLY_MODE_ENABLE_FLAG)]

You hear her whisper "Simba", as she rubs her fingers across your brow.  You inquire as to what that means; as it awkwardly broke the tension you were building.  She tells you it means "Silly" in her native tongue. You raise an inquiring eyebrow in response.[/if]

Sighing, Phylla gestures to your enormous cock.  Clearly she's still depressed you're unable to penetrate her properly.

To finish up her teasing, she runs her fingers down the bridge of your nose ending on your lips. The scent and warmth of her essence again is starting to drive you crazy.  You feel your already hard cock stiffen even further, driving your body into a rut as you inhale her sweetness.  Your inhumanly large cock[if ((cockTotal() == 1))] switches and bobs[else]s switch and bob[/if], loudly brushing against the [if ((todo("player.longestCockLength()") < 69))]ceiling[else]wall in the hallway[/if].

"*I didn't think... that would work...*"  Phylla whispers sweetly into your ear, grinning like a fool.

Pulling her hands away from your shoulders, Phylla gives you a small nod and smile, signaling the go ahead for you to claim her pussy for your own.  You waste little time in doing so as you dart in and seize a portion of her labia in your lips.  Above you, Phylla makes a girlish gasp as you make contact.  Two of her hands caress your hair as the other two hold your head in place while you eat her out.  Grinning, but still holding her labia in your mouth, you drive your tongue into her, unleashing a series of quick flicks inside of her as you eat her out.  The very taste of her insides drives you even further into your rut.  It's then you feel a very blunt object sticking you in the nose as your tongue probes deeper and deeper into Phylla.  You realize her clit sticking out almost 2 inches past its hood, the long pink rod pleading for attention.  You reach up with your hand and give it a good pinch between your fingers. In immediate response Phylla moans loudly and squeezes your head between her legs.[if (isGoo())]

A thought enters your head and fills your mind with images of her grinding furiously against your face.  Realizing that she'd probably appreciate a firm "base", you work some of your mass up her legs and cradle her lower body into your own slightly thinned and warped mass.  Phylla looks down in surprise as she sees what you're doing, but hums approvingly once she figures out what you have in mind.[/if]

Closing her eyes to enjoy your efforts, Phylla utters a pathetic moan as she better positions herself against your face.  Once she's found her optimal position you find your face pinned between her cunt and cushioned floor, the ansty Princess completely intent on keeping you there until you've done your duty.

Taking her cue, you remove your tongue from inside her and spread her lips apart with your hands, then begin to tease the tip of her long clit with your tongue, allowing the soft yet bumpy texture of your tongue to slide along the full length of her love button.[if ((player.tongue.type == todo("Tongue.SNAKE")))]  You run the split of your forked mouth muscle from the tip of her clit to the base.  As your textured feeler makes its way down, you wrap around the rest of her long clitorus, like a boa constrictor.  Once your split reaches the hood of her clit you roll and flick the tip of your tongue rapidly.  Pulling at your hair she gasps for breath in between teeth grinding moans.[/if]

A surprised, muffled moan escapes from your lover's mouth as you lick past one particular spot near the hood of her clit.  More out of curiosity than anything else you "retrace" your efforts past that spot.  Again, Phylla whines out in unrestrained ecstasy, signalling that you found a sensitive spot.  You half hum, half sigh into her vagina, knowing full well further 'investigation' around this area will make Phylla act like a bug caught in a spider web.  Phylla tenses up as she figures out you've found her weakness.  You hear her pleading that you focus on all of her stiff nub.  Obviously, she has no idea how intense this can get and isn't too keen to find out.  But you can't pass this up!  With a playful little war cry, you take to her sensitive spot.  You immediately began licking and smashing your tongue against it like there's no tomorrow.

You hear her attempt to say something before her body takes over her mind.  She drowns herself out in moaning and whining as she braces her thighs against your shoulders and head, violently shaking your entrapped head back and forth, while simultaneously grinding her hips into your face. You ravenously assault her clit with no regard for her other desires;  She'll overcome her doubts and see that your "technique" is more than adequate. Gazing upwards, you see her face as she looks completely overcome with euphoria.

Phylla quickly begins to grind her clit against your mouth harder and faster. Drenching your already wet face in even greater volumes of her lady juices. She furiously works her hips to yield more pleasure.

At this rate it won't be long before she reaches her peak, so you might as well make the finish one to remember.  Driving your fingers against her clit and teasing her labia you begin to rub at a lightning pace.  Phylla almost instantly loses her balance and stumbles backwards onto your [cocks][if (isGoo())], tumbling out of your mass as she tears free[/if].  She holds one of her hands out in an attempt to catch her breath.  Ignoring her, you dive in and continue your unrelenting assault as her legs twitch uncontrollably over your head, like a dog having its stomach petted.  Screaming out, Phylla seemingly sputters a garbled string of nonsense until she takes your head in a vice like grip between her thighs.  Feeling her vaginal muscles convulse and tighten on your tongue you notice the signaling of climax.  With one final body contracting pulse Phylla arches her back and roars in orgasmic bliss.  You open your mouth in eager anticipation as her orgasm washes over you.  Her girl cum seems almost never ending as pulse after pulse of it squirt out of her.  You swallow at least two mouthfuls before turning your head, only to feel more splash on your cheek.  Still holding you firmly in between her legs, your Ant Morph lover continues to grind and spurt out juices all over your [face].

Phylla is clearly a squirter, in both volume and force.  You decide that it would be best to make a mental note of that for next time.  Exhausted, Phylla slumps against your prick[if ((cockTotal() > 1))]s[/if] and pants heavily, having just gone through the equivalent of an orgasm triathlon.  As you sigh, you can hear her giggle in what sounds like disbelief.  "*Heh... I didn't think I had it in me to do... that,*" she coos, staring mischievously up at you.  "*Just... could you shrink [if ((cockTotal() == 1))]this monster[else]these monsters[/if] down?  I mean, I'm not complaining!  But I... just... I mean... you... inside me,*" she shyly remarks, obviously wanting something more... traditional.[do stat lust = maxOverLust()][do flag DIDNT_FUCK_PHYLLA_ON_RECRUITMENT = 1]

<<<SCENE>>>
---
id: "ants_scene.phylla_first_time_vagina"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:789"
todo: 2
---
Eager to get to some good old fashion fun, you direct your thoughts to Phylla, telling her to 'remove her clothing'.  After all of the pieces of her royal attire are removed, she closes in and rubs her naked body against yours.  Her fingers move fluidly as she slowly traces her ever hardening nipples along your chest and along the ridges of your back, sending a sensual chill up and down your spine.  Your [nipple]s harden in response, and with surprising speed she shifts her body downward and locks her mouth around your nipple, firmly suckling at your hardened areola.[if ((lactationQ() > 250))]

You can feel her suck some of the milk from your breasts, slating her weak thirst in the process as she becomes immensely aroused at the sensation of "nursing" from her lover's [breasts].  Weird... you can taste the nutritious warmth of your nectar as it flows down her throat and into her stomach.  Drinking and tasting one's own breast milk could definitely weird someone out, but the foreignness of the act is an odd turn-on for you, and you let her continue to suckle.[/if]

Her tongue moves expertly, darting over your nipple whilst she moves a hand over to the other, gently caressing and teasing your sensitive flesh with her soft tongue.  The thought of having your nipples pinched runs wild through your mind, and before you realize what you have done, your lover does exactly that.  You let out a surprised moan of pleasure, and she seems to get the picture as she escalates into running the nipple in her mouth along her teeth, even biting down just the right amount to find the space between pain and pleasure.  When she finally unlatches herself from your nipple, she looks up to you with the most devilish smile.  Grinning ear to ear as she licks your milk from her lips, she stares deep into your eyes.[if (isGoo())]

"*How did I not get slime in the milk?*" she asks, breaking the stare.  "*I figured the slime would make your milk taste bad, but... it made me want it more... Sorry,  I got distracted there*" She says, apologizing as she stares once more into your eyes.[/if]

You suddenly sense an idea... no; a suggestion, tickling the back of your mind.  Somehow you decide it's a good idea to lay on your back with your legs spread wide open.  You're not sure where this foreign thought is coming from, but it appears to be "asking" you to lay back and prepare for a little carnal loving; something that entices your [clit] as you heed its direction and lay back on the bed.  Looking upwards as you prepare for her loving assault, you see the liquid in the bowl reflecting a shifting rainbow along the ceiling.  You also realize, while on your back that whatever Phylla did to you works both ways, as you come to the stark realization she has gotten you laying on your back.  She moves her hips over your face so her moist, inviting vagina is suspended ever so slightly over your mouth; the rest of her abdomen extending just past the top of your head.  Her scent fills your nostrils and floods your body with its intoxicating allure.  Lust takes hold of your mind, and you cannot restrain yourself from wanting to bury your face in that tender hole of hers.  No! You want to do more than that; you want to ravage her moistening cunt with your mouth like a dog with a new chew toy, but something holds you back.  It's like your body is being shackled by your mind, but you get the feeling it's not "your" mind holding you back.

You shoot a gaze down your own body and see her looking up at you, upside down from your vantage point, from between your legs.  She smiles mischievously at you and then moves her face over your [clit].  You can feel her humid breath on your womanhood and it stiffen in response.  Starting at your knee, she runs her two lower hands down your inner legs, ever so gently, and ending in a circular motion right above your now engorged [clit], while using the other two hands to spread you wide open for her mouth's descent on your clit, her tongue savagely attacking it like a pack of lioness' on a gazelle.  You arch your back again and moan; not wanting this to be a one way gift you reach up and take hold of her nipples, giving them each the slightest pinch to tease Phylla.  Your enamored lover shudders and moans loudly, but the sound is muffled by your [clit] in her mouth.

You've had just about enough of her denying you her pussy, and concentrate hard on forcing her to lower herself onto you.  Quite a task, given your current predicament.  Right when you think about giving up trying and just enjoying her going to town on you, you feel her mind bend to you and her once out of reach lips lower.  She's so wet you can see the streams of her arousal running down both sides of her chitinous legs.  Zeroing in, you fixate on her clit, which is much longer than you expected and sticks out far past the folds of her fuckhole.[if (todo("sceneHunter.uniHerms"))]

**You can ask Phylla to take care of your cock(s) while scissoring.**[/if]

<<<SCENE>>>
---
id: "ants_scene.girl_filler"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "ants_scene.scissor_continue"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:811"
todo: 0
---
You coo at the prospect of finally allowing your tongue to go to town on her, but right as you're considering what to do you feel something enter you, causing you to let out a surprised moan.  Looking down, you expect to see her mouth still firmly planted on your clit; instead, your lover's chitinous fingers have begun to penetrate your pussy.

Your body begins moving on its own as you writhe in pleasure, Phylla continuing her loving, unending assault on your nethers.  In a moment of clarity your mind snaps into focus.  Your move!

Now that your lover is fully enthralled and aroused you feel her hard clit and guess it's almost two inches in length.  As you start sucking it, you can feel the surge of pleasure crash into Phylla's mind and hear a loud vocalization that sounds like a mix between a moan and an 'Eeep!'  She momentarily stops her work on you and just starts moaning loudly.  You move your fingers and spread her open, just as she did to you.  Gently, the index finger currently on her sex maneuvers over the threshold of her lips, running up and down it, whilst you continue to suck on her long clit.  The mental directive from your lover to penetrate her registers in your mind, and you happily oblige.  Quickly and expertly you move your finger along the sensitive insides of her love canal, feeling the mounting pleasure filling her in your mind.

Your tongue runs up, down, and all around her tender clit as you continue to suckle it.  The sensation of being out of your body almost take control for a moment as you lovingly bite down on her clit and shove your fingers deep into her, realizing that Phylla exerted a momentary degree of control over your own actions.  Getting the general idea, you start to thrust your fingers deeper and deeper as you suck her clit harder and harder. You can feel her help your fingers search for her g-spot.

Then a sudden image, and sensation of shock fires into your mind; her whole body seems to tense up and with a sudden hip grinding pulse, she orgasms, moaning so loudly it seems to echo off the walls. Well toned legs squeeze tightly against your head and then relax with a hearty groan as she squirts her girl cum all over you. Your hand and face are utterly drenched with her warm love juices and you try to drink up what you can... but there's just too much!

After a quick pause to clean your face off, you comment to Phylla how it's unfair for her cum without you. Her eyes open wide in horror, but before she can speak, you fire an image into her mind. It's time you take control of this. You slowly untangle yourself from all of Phylla's limbs and come to rest on top of her. Slowly you pull her legs apart and slide your thighs between hers."*I-I've... never,*" she stammers, but you just want her to experience this before she ruins the moment.

Rocking your hips you see the exact reaction you expected as Phylla moans into the air, arching her back and instinctively rocking her hips into yours.

<<<SCENE>>>
---
id: "ants_scene.female_phylla_first_time_plus_cock"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:833"
todo: 1
---
You coo at the prospect of finally allowing your tongue to go to town on her, but right as you're considering what to do you feel something enter you, causing you to let out a surprised moan.  Looking down, you expect to see her mouth still firmly planted on your clit; instead, the chitinous lover's fingers has begun to penetrate your pussy, while her other free arm has taken hold of [if ((cockTotal() == 1))]your [cock].[else]your [cock] leaving the lucky member to bask in affectionate glory as the rest of your manhood laments being left out.  "*Don't worry, I have four hands...*" Phylla coos as she works your shaft.[/if]

Your body is moving on its own as you writhe in pleasure, Phylla continuing her loving, unending assault on your nethers.  In a moment of clarity your mind snaps into focus.  Your move!

You thrust your head between her legs and, pursing your lips, grasp her clit. You can guess it's almost two or three inches in length.  As you start sucking it you can feel the surge of pleasure crash into Phylla's mind, and a loud vocalization that sounds like a mix between a moan and an 'Eeep!'.  She momentarily stops her work on you and just starts moaning loudly.  You move your fingers and spread her open, just as she did to you.  Gently, the index finger currently on her sex maneuvers over the threshold of her lips, running it up and down, whilst you continue to suck on her long clit.  The mental directive from your lover to penetrate her registers in your mind, and you happily oblige.  Quickly and expertly you move your finger along the sensitive insides of her love canal, feeling the mounting pleasure filling her in your mind.

Your tongue runs up, down and all around her tender clit as you continue to suckle it.  The sensation of being out of your body almost takes control for a moment as you lovingly bite down on her clit and shove your fingers deep into her, realizing that Phylla exerted a momentary degree of control over your own actions.  Getting the general idea,you start to thrust your fingers deeper and deeper as you suck her clit harder and harder, your hands moving at blinding speed as you finger your new lover.

Then a sudden image, and sensation of shock fires into your mind;  Her whole body seems to tense up and with a sudden hip grinding pulse, she orgasms; moaning so loud it seems to echo off the walls.  Well toned legs squeeze tightly against your head, and then relax with a hearty groan as she squirts her girl cum all over you. Your hand and face are utterly drenched with her warm love juices and you try to drink up what you can... but there's just too much!

She rolls off of you in a state of absolute euphoria. You sit up on your elbows and make eye contact with her for a moment, causing her to giggle as she admires her comedic handiwork.  Of course, the once shy Ant Morph now eyes your own drooling pussy.  She looks as though she's about to continue stimulating you, but then you think of a better idea.  It's time you take control.

<<<SCENE>>>
---
id: "ants_scene.scissor_continue"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: "ants_scene.waifu_quest_over"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:905"
todo: 0
---
[if (0)][else]

[/if]You increase both your tempo and force as you grind your sex against hers, and your hips are greeted with Phylla trying her best to stay in place and to give the most resistance possible. The sensation of a foreign orgasm enters you, signalling Phylla is close to another body twitching release; at the same time you feel yourself also building up to one of your own. Simultaneously, you work each other up until you're both on the brink.  Your hips work at a fierce speed, caressing your cunts together in a flurry of sexual fury, neither of you letting the other cum and just enjoying the pleasure that you're sharing mentally, until Phylla can't stand it anymore and releases her hold over you.  The barrier to your orgasmic fulfillment gone, your mind becomes overwhelmed and releases control over her own release, flooding her mind with your euphoric delight.  Both of you cum in unison, drowning in earth shattering bliss. Phylla releases all notions of timidness and screams in utter bliss, spraying her love juices all over your cunt like a fountain, and you do the same in return; although not in nearly the same amounts.

You almost collapse onto her as your body attempts to recover from pleasure.  You catch yourself planting both your arms on either side of Phylla's face, hanging over her.  She reaches up and wraps all her arms around you, bringing you down to lay next to her.  The shy ant morph turns her head and kisses you one final time before you both pass out in each other's embrace.[do fx sexReward("vaginalFluids")]

<<<SCENE>>>
---
id: "ants_scene.waifu_quest_over"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Come2Camp", "goto": "ants_scene.get_ant_waifu_yo_shit"}, {"label": "Stay Here", "goto": "ants_scene.tell_phylla_to_stay_the_fuck_at_home_that_cunt"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:916"
todo: 0
---
You wake but are unsure of how long you've been asleep; hours or maybe a day, it's hard to tell in this place.  Trying to stand was a mistake... you feel like your brain has just gone through three rounds of boxing with a minotaur.  The world spins around as you stagger to gain balance. Whatever Phylla has done to you seems to be wearing off, and it leaves you with an emptiness in your mind.

You look over at Phylla, noticing that she's completely passed out in a very cute fetal position. You can see the indent you were making next to her before you stood up.  It's odd, but you can still feel that "link" you two shared; her thoughts and emotions like the whisper of wind around you. Just looking at her sleeping seems to make your worries melt away.  Your lack of presence in bed causes her to stir and wake, and she rubs her eyes in an effort to fully drag herself into consciousness. You can tell from her body language that she's experiencing the same withdrawals you are.  As you start to gather your things, your sleepy lover groggily says, "*I can join you at camp if you want, I don't take up much space.  Above ground!  I mean, I'll be underground, I mean, I won't bother anyone.  I-I'll be good...*"

<<<SCENE>>>
---
id: "ants_scene.get_ant_waifu_yo_shit"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:933"
todo: 0
---
You smile at her and tell her you would love for her to join you at your camp.  Her face brightens like the sun and she quickly gathers the very few possessions she owns - mostly clothing, the pillows, and some jewelry.  Together you promptly leave the colony and head back to camp.

(**Phylla has moved in!  She can be found in the lovers tab!**)[if ((keyItem("Radiant shard") >= 0))][do fx addKeyValue("Radiant shard", 1, 1)][else][do fx createKeyItem("Radiant shard", 1, 0, 0, 0)][/if]

**Before fully settling in your camp as if remembering something Phylla pulls a shining shard from her inventory and hand it over to you as a gift. You acquired a Radiant shard!**[do flag ANT_WAIFU = 1]

<<<SCENE>>>
---
id: "ants_scene.tell_phylla_to_stay_the_fuck_at_home_that_cunt"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:945"
todo: 0
---
Telling Phylla that your camp isn't really the safest place for her, even if she's underground, doesn't seem to make her accept the fact you're leaving her here any more heartbreaking.  You tell her you would rather her stay here for now, knowing she's safe, until you can make your campsite 'ready' for her.  She looks a little doleful but she agrees.

As you turn to leave she quickly says, "*If you ever feel your camp is safe enough for me to join you, p-please come get me.  If you want.  I mean, I'm not going anywhere... not that I could with my mother watching anyway...*"

You nod and without another word, head back to camp.[do flag PHYLLA_STAY_HOME = 1]

<<<SCENE>>>
---
id: "ants_scene.bump_into_the_ant_colony_after_stay_home_phylla"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Come2Camp", "goto": "ants_scene.get_ant_waifu_yo_shit"}, {"label": "Stay Here", "goto": "ants_scene.tell_phylla_to_stay_the_fuck_at_home_that_cunt"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:957"
todo: 0
---
You make your way down a strangely familiar path that leads to Phylla's room.  Her head quickly snaps around upon seeing your shadow in her doorway.

"*Eeep!*" she clicks - clearly you startled her out of some daydream.

"*Oh! [name] you're back!  I mean, I knew you would come back for me!  I mean... Are you ready for me to join you at your campsite?*"  Phylla asks eagerly.  Looking around you can tell she's already packed everything she owns in preparation for her 'big move'.  You're not sure if she wants to join you that badly or if she just wants to get away from her mother.  Once she notices you looking around she continues.

"*I won't take up much space.  Above ground! I mean, I'll be underground, I-I won't bother anyone.  I-I'll be good...*"

You consider this.

<<<SCENE>>>
---
id: "ants_scene.first_ant_colony_encounter__approach"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: [{"label": "Play Hero", "goto": "ants_scene.play_hero"}, {"label": "Keep Hidden", "goto": "ants_scene.keep_hidden"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:61"
todo: 0
---
Curious, you decide to inspect it for anything worthwhile.

Suddenly a loud crash erupts from inside the cart.  Instinctually you dive behind some large rocks, quickly re-evaluating the cart's dereliction.  The crash is followed by a clattering of sounds as if someone is stumbling around from within.

You watch as a creature awkwardly climbs out the back of the wooden mess. As you've never seen anything like her before, you hold your position, deciding to watch before assessing the potential threat.  Quietly and stealthily, you shift position to get a better view of this ransacker.

Your eyes widen and your mouth hangs agape when you realize she has four arms!  Her two primary arms are attached at her shoulders, where you would expect, but a smaller set is attached to the sides of what you assume is her ribcage, just below the armpit.  All of her arms and legs are covered in shiny black chitin; the joints of her body seem to interlock with each other, giving her a very insectile appearance.

She has an extremely lean and muscular frame, albeit one with wide, girly hips.  The muscles on her torso are clearly visible, though the coverings on her appendages make it impossible to assess the underlying body.  You feel safe in assuming she's fairly strong, however - judging by how she upturns the cart with ease to look under it!  She sports a slightly feminine face with thin lips and two completely emerald-green eyes.  You watch as she holds up trinkets and knick-knacks; curiously examining them at first, then indifferently discarding them.

Her abdomen seems to bend and bob with her hips as she rummages through the broken cart.  Every now and then she pulls a crude sundial from a carrying pouch about her hips and checks it laboriously against a flat surface, as if she's on some kind of deadline.

Her second set of arms blocks you from getting a full view of her chest, preventing determination of her cup size.  Though, you do get several pleasing partial views while she ransacks the cart...  Wearing almost no clothing probably isn't uncommon for her, judging how open she is with her nudity.  Her tan skin looks smooth as the sun glints off her black chitin plates. A small loincloth does its best to cover her genitalia, but with the gusting desert wind, the small garment is nearly useless.  The lips of her vagina appear to be as smooth as the rest of her skin, with no signs of hair - not surprising, when you consider her insect-like appearance.

Her short sandy-brown hair seems to be unkempt and in tangles, although a tarnished golden tiara with dangling gems catches the sunlight and gives the hair some style.  You wonder if she found the tiara while searching the cart, or if she had it before.

As you consider your options, a group of demons crests the sand dune directly across from you.  Like you, they seem just as confused at the sight of the strange girl.  Unlike you, they make no effort to hide.  Once they see the ant-girl is alone, they quickly descend on the cart; the poor girl is taken completely by surprise.  Clearly she's never faced such a large group of demons before. The cracked flower vase she's holding her in hands shakes visibly as horror etches itself on her face.

You could watch from where you're hiding, or you could play the hero and step in.

<<<SCENE>>>
---
id: "ants_scene.first_ant_colony_encounter__later"
npc: "ants_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AntsScene.as:56"
todo: 0
---
The cart is standing in the middle of the desert, and still nobody has looted it? It's clearly a trap. And you're not ready to risk your life for any rubbish inside it right now. You return to your camp, hoping that the time you'll be strong enough.

<<<SCENE>>>
---
id: "anubis_scene.anubis_encounter"
npc: "anubis_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AnubisScene.as:15"
todo: 0
---
As you wander the desert, the sound of multiple moans and lumbering feet catches your attention. Coming from your left is a group of mummies led by an animal morph, not unlike a jackal with ornamented cloths and a casting staff. [if ((1 == 1))]Sh[else]H[/if]e walks the desert bare-chested[if ((1 == 1))], her [if ((1 == 1))]obsidian[else]dark-skinned[/if] breast exposed to the wind. [else]. His [if ((1 == 1))]obsidian[else]dark-skinned[/if] chest glistening with sweat, exposed to the wind. [/if]Upon seeing you, the necromantic leader points a finger, unleashing what appears to be a spell. You dodge what appears to be a skull-like energy projectile with a spectral trail as it passes right next to you before vanishing into the sand. Your jackal-headed foe makes a sneer before sternly declaring.

"*Slaves should obey their masters. You need to be thoroughly educated so your body can properly serve those in charge*" [if ((1 == 1))]Sh[else]H[/if]e surveys you briefly with a slow nod, "*You will look quite good in bandages.*"

Looks like there's no avoiding this opponent, as [if ((1 == 1))]s[/if]he just admitted to wanting to make a slave out of you!

[do fx createStatusEffect("LockingCurse", 0, 0.05, 0, 0)][do combat Anubis]

<<<SCENE>>>
---
id: "anubis_scene.anubis_defeated"
npc: "anubis_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AnubisScene.as:31"
todo: 0
---
[if ((monster.hp < 1))]Beaten and bruised, the Anubi collapses to h[if ((0 == 1))]er[else]is[/if] knees. The horde of sex-starved mummies quickly encroaches upon the weakened jackal.

[if ((0 == 1))]Sh[else]H[/if]e cries in protest, "*Wait, no, you... you can't! I am... your master!*"  Yet h[if ((0 == 1))]er[else]is[/if] words fall upon the ears of mindless cretins. In a matter of seconds, the mummies toss their master onto the ground, tearing h[if ((0 == 1))]er[else]is[/if] clothes to shreds as [if ((0 == 1))]s[/if]he desperately attempts to fight back in a weak attempt. The slaves have usurped their master for now and amid the chaos, you spot a small haversack filled with gems. Spoils of war before you head back to camp.

[else][if ((0 == 1))]Sh[else]H[/if]e slowly collapses, rubbing h[if ((0 == 1))]er[else]is[/if] bare chest eagerly as [if ((0 == 1))]s[/if]he clutches onto h[if ((0 == 1))]er[else]is[/if] staff for support. H[if ((0 == 1))]er[else]is[/if] pants fill the air as the horde of sex-starved mummies quickly encroach upon the weakened jackal.

[if ((0 == 1))]Sh[else]H[/if]e glances up but with a mind clouded by lust, the jackal is helpless before the horde. [if ((0 == 1))]Sh[else]H[/if]e hangs h[if ((0 == 1))]er[else]is[/if] head low, submitting to the mindless cretins. In a matter of seconds, the mummies toss their master onto the ground, tearing h[if ((0 == 1))]er[else]is[/if] clothes to shreds as [if ((0 == 1))]s[/if]he embraces the onslaught. The slaves have usurped their master for now and amid the chaos, you spot a small haversack filled with gems. Spoils of war before you head back to camp.

[/if][do goto @camp]

<<<SCENE>>>
---
id: "anubis_scene.anubis_won"
npc: "anubis_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/AnubisScene.as:46"
todo: 0
---
As you fall to the ground, defeated, the Anubi sizes you up as [if ((0 == 1))]s[/if]he sighs in disappointment. "*Not even a good piece of material. Though, it'd be a waste… Suppose you'll suffice as mummy chow.*"

You fall unconscious as the jackal-headed humanoid lets loose h[if ((0 == 1))]er[else]is[/if] mummy slaves on you. When you wake up you feel drained and exhausted, as if you've just walked for days without eating or sleeping. Greatly weakened, you head back to camp.[do fx addCurse("str", 50, 1)][do fx addCurse("tou", 50, 1)][do goto @camp]

<<<SCENE>>>
---
id: "gorgon_scene.gorgon_encounter"
npc: "gorgon_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/GorgonScene.as:13"
todo: 2
---
[if (!(status.Naga))][do fx createStatusEffect("Naga", 0, 0, 0, 0)][/if][if (isNaga())][do fx changeStatusValue("Naga", 1, 1)][if ((statusv("Naga", 2) == 0))][do fx changeStatusValue("Naga", 2, 1)]You wander into the desert, noting how good the sand feels on your underbelly compared to rocks and dirt. You are wondering to yourself if maybe it wouldn't be a bad idea to come out here more often when you spot something moving a little farther ahead of you.

As you get closer, you see that it is the gorgon that inhabits this dry desert. You stop in your tracks, wondering if it isn't too late to turn and run, when she turns her head and looks straight at you. You slowly tense your hands, ready to raise your [weapon] as the gorgon eyes your new snake-like body hungrily. Just before you can ready yourself, the gorgon opens her mouth. But instead of hissing, you find that you can understand her speech. "*Your new body looks so much better than it did before,*" she says, "*It looks far more... delectable now.*"

You wonder how it is that you can understand her now. Perhaps eating and drinking everything you find isn't the greatest idea after all, and as a result you're hallucinating? "*It's been so long since I last saw another of my scaly kin,*" she hisses softly, pulling you out of your introspection. "*I had almost forgotten how good it is to be able to look at the sleek and powerful curves our kind possess. This place can make you forget, if you aren't too careful.*" As strange as it sounds in your head, you are surprised at how she doesn't hold her s's. You aren't quite sure why you thought that would make sense.

You relax a little as she slithers over to you, though you're still wary of possibly being attacked despite the bright smile on her face. When she is close enough to you, she surprises you again by draping her arms around your shoulders in a friendly hug and pressing her chest firmly against you. You jump slightly at the sudden embrace, but slowly wrap your arms around her waist and pull her closer to you.

[else]You slide over the hot sand of the desert, enjoying the soft hiss that it makes as your scaled body slides over it. You see a strange yet familiar shape in the distance, and as you approach you realize that it is the gorgon from before. You quickly slither up behind her and wrap your arms around her. You can feel her tense up momentarily, before recognizing that it's you and turning herself to face you. "*You came back!*" She wraps her arms around your waist and you draw her closer to you.

[/if]She lets out a soft moan and leans her head forward, pressing her lips against yours. You squeeze her body even more firmly against yours in response, the tips of your tails wrapping around one another. You open your mouth slightly and press your tongue against her lips. She offers no resistance and you begin caressing the inside of her mouth with your tongue, circling her fangs as she uses her own tongue to gently stroke [if ((player.faceType == todo("Face.SNAKE_FANGS")))]your own.[else]the inside of your mouth.[/if]

[if (((gender() == 1) || ((gender() == 3) && (roll("gorgon_scene.gorgon_encounter#1:0", 2) == 0))))][if ((biggestCockArea() > 35))]The kiss continues as both of your bodies rub together sensually, your tails continuing to wrap around one another. There is a pulsing in your [cock] as it starts to grow hard against the gorgon's soft belly. Feeling this, the gorgon gently pulls away, slowly letting your tongue out of her mouth as she does so. Her hands make their way over your shoulders, down your abs, and stop at your [cocks].

"*You're quite the big boy, aren't you?*" she says as she wraps both of her hands around your now throbbing [cock]. She starts to slide her hands up and down your length. Sticking out her tongue, she wraps it around the tip and licks at the pre that is starting to leak out.

A hiss of pleasure escapes your lips as the gorgon strokes and licks at your [cock], her talented fingers and tongue bringing you into a further state of arousal. The gorgon stops her caressing and brings your [cock] to her chest, pressing her breasts around it. She slowly starts to slide her body up and down your shaft, using her tongue to bring some of your pre and lubricate her body. Once she is satisfied with her body's slickness, she quickens her pace.

You moan in pleasure as the gorgon takes the tip of your member into her mouth and starts to suck. You can feel her deft tongue licking every inch of your cock head.

At your limit, you let out a yell as you cum into her mouth. [if ((cumQ() > 250))]Her cheeks bulge with the volume and she struggles to swallow as much of it as she can. [/if][if ((cumQ() > 1000))]Her cheeks bulge out with the sheer volume of your cum and she is forced to release you from her mouth to avoid drowning in your seed. [/if]You collapse onto the sand and lay there, basking in the warm glow of your orgasm. The gorgon slides onto your chest and gives you a kiss. "*I rather enjoyed that,*" she hisses into your ear, "*We should do this more often.*"

She gives you one last kiss before slithering off into the desert. You watch as she leaves and blow her a kiss goodbye before she disappears from your sight.

[else]The kiss continues and both of your bodies rub together sensually, your tails continuing to wrap around one another. There is a pulsing in your [cocks] as [if ((cockTotal() == 1))]it starts [else]they start [/if]to grow hard against the gorgon's soft belly. Feeling this, the gorgon gently pulls away, slowly letting your tongue out of her mouth as she does so. Her hands make their way over your shoulders, down your abs, and stop at your [cocks].

[if ((cockTotal() == 1))]Gently she starts to stroke the length of your [cock] with one hand while circling the tip with the other. [/if][if ((cockTotal() == 2))]She takes one in each of her hands and gently strokes them up and down. Every few seconds she stops at the tip to rub her palms over them. [/if][if ((cockTotal() >= 3))]She takes one in each hand, stroking them slowly and making sure to pay attention to the tip. Every so often she switches to a different dick to make sure that each and every one of your throbbing cocks has some love given to them. [/if]A hiss of pleasure escapes your lips as the gorgon strokes your [cocks], her talented fingers bringing you further into a state of arousal. She stops her caress and brings her hand to a scaly covering at her crotch, spreading it wide to reveal her soft pussy.

[if ((cockTotal() == 1))]She carefully lines it up with your member and starts to tease the tip before gently inserting the first few inches. [/if][if ((cockTotal() == 2))]She carefully lines it up with both of your members and starts to tease their tips before gently inserting the first few inches. [/if][if ((cockTotal() >= 3))]She carefully lines it up with one of your members and starts to tease the tip before gently inserting the first few inches. [/if]She pulls her hips back slightly before pushing them back down, swallowing a bit more of you into her.  As she pulls back the second time, she shifts her arms to rest on your shoulders and grips your back tightly as she pushes you deeper inside of her.

Every thrust brings you deeper inside of her pussy, its soft walls massaging you. It seems like her pussy managed to swallow your entire cock in no time at all. The gorgon pauses for a moment, your hips pressed together, panting. You shift your arms up a little higher to rest at her waist and lower your head to nuzzle at her neck. The gorgon leans her head into yours and wraps one of her arms around your head. Once more she pulls back her hips before thrusting them back onto your cock. No longer is she slowly bringing you inside her, now she thrusts herself onto you, going faster and faster. Your tails tighten around each other as you reach climax. A sudden yell escapes your throat as you cum inside of her, your tail squeezing hard enough to crush a lesser being. The gorgon shudders in your grip as she reaches her own climax. [if ((cumQ() > 250))]You quickly fill her with your seed to the point where she overflows, leaving her pussy dripping with semen afterwards.[else][if ((cumQ() > 1000))]Her stomach quickly swells from the sheer volume of seed pumped into her. The sperm that her womb is unable to hold starts to gush out from her stuffed cunt.[/if][/if]

The two of you lay there for a moment, basking in the warm glow of orgasm. Eventually the gorgon slowly unwraps her tail from your own and gives you a kiss on the forehead. "*I look forward to our next encounter,*" she whispers softly into your ear before slithering off into the desert.  You watch as she leaves and wave her a kiss goodbye before she disappears from your sight.

[/if][do fx sexReward("Default", "Default", true, false)][else][if (hasVagina())]The kiss continues and you can feel your [breasts] pressing against her own. You kiss her harder, pressing your body as close to her as you can, enjoying the feeling of your two bodies entwined together. You wrap your tail around hers, trying to make every part of your body touch every part of hers.  The feeling of her scaled tail rubbing against your body sends shivers of ecstasy down your spine. You pull away from her mouth and move your head to kiss at her neck, [if ((player.faceType == todo("Face.SNAKE_FANGS")))]carefully nibbling at it so as to not break the skin.  [else]nibbling gently at it.  [/if]Traveling down, you pause at her collarbone, letting go of her hips to bring your hands up to her perfectly rounded breasts. A moan escapes the gorgon's lips as you massage her erect nipples. Your mouth continues its trek down the gorgon's supple body and you make sure to pause on each breast, circling inward and stopping on each nipple to suck gently on them.

Once more your hands move down the gorgon's body, making their way across her sides as your mouth simultaneously kisses at the smooth flesh of her exposed belly. Goose pimples slowly begin to appear, denoting how much she enjoys it. You pause at her hips, hovering over the slit at her crotch. One of your hands slide down to the slit and you start to stroke at it gently as you kiss at the area around it. Your partner shudders a bit, overcome by the sensations. Slowly you slide a finger into her, hearing a gasp of pleasure as you move it around inside her.  [if ((statusv("Naga", 2) == 0))]As you start to unveil her innermost recess, it appears to you that she must have lost the habit of such intimate contact after spending all these years deprived of any contact.  [/if]You twist your fingers deeper inside of her, feeling the moist walls of her love canal press around your finger. Carefully you move your hand and push another of your fingers inside, then a third, moving them to massage her innermost depths. The gorgon's whole body is shuddering with arousal at your touch. It would be easy enough to bring her to a climax like this, but you decide that you want to make a slight change to the situation.

You slide your fingers out of her and lift yourself up to look into her flushed face. "*N-no,*" she pants. "*Don't stop... So close...*"

You place a finger onto her luscious lips. "*Shhhhh,*" you say lovingly. "*All good things must come to an end, but I'm not done yet.*"

You untangle the end of your tail from hers and bring it up between the two of you, sliding it between your [breasts] and inserting it sensually into your mouth. You suck on the end, making sure to coat it liberally before bringing it down to the gorgon's awaiting slit.

The tip of your tail slides into her soft folds, eliciting a gasp from her. You press further into her, feeling the walls of her pussy tighten over the length of your improvised shaft. Now that you are free of any length constraints, you decide you can now finish her off with the most intense orgasm she has ever had. Your scaly tail slowly crawls inside the depths of your friend, taking its time to tickle every lump, to tease all the sensitive bits while she grips you with all of her strength. Your friend pulls herself to your body, hugging you tight and squishing her breasts against your own. She wraps her arms around you, and begins to whisper things into your ear, "*P-please... more... deeper...*"

You simply run your tongue around her ear, gently nibbling on it as you slowly impale your gorgon lover on your thick, nimble tail. Her tail whips back and forth across the sand as she slowly succumbs to the intense pleasure of your deep, intimate penetration. You begin to wriggle your own tail inside your gorgon friend and her response is immediate. First, she shudders as a chill of excitement rushes up her spine. As the sensation overwhelms her, she lets out a wail of satisfaction followed by a series of loud moans in time with your tail's various jerks and twists inside her. As the gorgon girl begins to climax, driven over the edge by your tail's intense sensations, her tail begins to flick about wildly. In a stroke of genius, you manage to grab the end of her tail, holding it more or less steady against your own [clit]. As her tail wiggles back and forth, it drives your [clit] insane, rubbing it back and forth over and over again. You prolong your friend's climax by driving your wriggling tail ever deeper inside her and soon you find yourself close to orgasm. As you feel your own climax commence, you clench your teeth and lean against your partner, your breasts mashing together and your juices beginning to intermingle. As you both begin to calm down again, chests heaving, the only thing you can think to do is kiss your partner.

She returns your kiss, but while you are distracted she prepares herself to help you in the same way you helped her. She begins to rub her tail along your [vag], getting it wet. As you feel her scaly member begin to slide inside your own [vag], the very thought gets you excited. Although somewhat jumpy, she is able to push at a modest rate, slowly inching her tail inside you, very much like the way you did to her. As you continue to passionately kiss each other, your tongues wrapping around one another and your arms wrapped around each other's warm bodies, you cannot think of a better place to be. Soon, you and your partner are tail-fucking each other in unison, your lips never parting, your bodies never separating. Both of you collapse upon the sand, too focused on one another to care about the surroundings.  That is how it carried on for what seemed like a beautiful, passionate eternity. You wake up several hours later, lying on the sand next to your friend, and you can't help but notice how cute she looks asleep. Your tails are still buried within one another, testament to the intensity of your lovemaking. You loved until both of you collapsed, side by side, juices dripping out into the dry desert sands. You slowly remove your tail from inside her body, and simultaneously pull hers from your [vag]. You kiss her on the cheek, and are just close enough to hear her whisper, "*Will we ever meet again?*"  You lean in close, and whisper a simple "*Yes.*" Then, you leave her to her well-deserved rest, and slowly meander back to your camp, your brain still intoxicated with passion.

[do fx cuntChange(30, true, false, true)][do fx sexReward("Default", "Default", true, false)]You think it would be a very good idea to come to the desert more often.[else]The gorgon looks down and suddenly giggles at your stark lack of fun-bits. You turn away in embarrassment and start to head back to your camp.

"*Wait,*" the gorgon reaches out and places a hand on your shoulder. "*I didn't mean to insult you. I've never seen anyone else quite like you.*" She slides her hand down your body. "*I wonder if you can show me just what a body like yours can do.*"

Enjoying this new shift in the conversation, you coil around her and position your head over the scaly covering over her pussy. A soft hiss escapes the gorgon as you slide your tongue into her, twirling it around to caress every inch of her. Her hands make their way to your head and press you deeper into her.

[if ((1 == 0))]You move your tongue faster and deeper into her pussy, your forked tongue reaching deeper than any human tongue ever could.  [else]You move your tongue faster and faster into her pussy, reaching as far in as you possibly can.  [/if]The gorgon grips your head tightly to her and suddenly thrusts her hips in orgasm, her girl cum coating your tongue and mouth.

You uncoil yourself and slowly gather your things, the gorgon lying on the sand panting.

"*We should do this more often,*" she says before you head off.

[/if][/if]You think it would be a very good idea to come to the desert more often.[do stat lust += (player.lib / 5)][else][if ((statusv("Naga", 1) == 0))][if (!(status.Naga))][do fx createStatusEffect("Naga", 0, 0, 0, 0)][/if]You are walking through the shifting sands of the desert when you hear a sudden hiss behind you.  Expecting to be attacked by a snake, you quickly leap forward and turn around.

To your surprise, what you see is not exactly a snake; it's a gorgon - a half-human half-snake hybrid.  She surges up and hisses even louder than before, showing off a pair of formidable fangs dripping with venom. Gazing at her long and slender reptilian body swaying on the sand like quicksilver, you can only stand still in admiration of this terrible wonder.[/if][if ((statusv("Naga", 1) > 0))][do fx changeStatusValue("Naga", 1, 0)]You walk in the desert for what feels like an eternity, thinking of how much easier it was to move across the sand back when you had a tail, but then you're brought back to reality by a familiar hissing. The identity of your follower is no secret to you. As you open your mouth to greet your gorgon friend, you find yourself unable to pronounce any words. The girl comes towards you and slithers around in a confused way, trying to communicate. But the sounds that once formed words and phrases now seem to slip through you; all you can do is stand there, unable to grasp what she's trying to tell you. Realizing that you're not who you used to be anymore, she sadly looks down and turns around. The gorgon slithers away into the distance until she's nothing but a blink on the horizon.[else][do combat Gorgon][/if][/if]

<<<SCENE>>>
---
id: "naga_scene.naga_encounter"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "@ext:samirahYesSex", "if": "((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && (((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100))))"}, {"label": "No", "goto": "@ext:samirahNoSex", "if": "((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && (((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100))))"}, {"label": "Yes", "goto": "@ext:samirahYesCamp", "if": "(((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && ((flag.SAMIRAH_FOLLOWER == 9)))"}, {"label": "No", "goto": "@ext:samirahNoCamp", "if": "(((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && ((flag.SAMIRAH_FOLLOWER == 9)))"}, {"label": "Yes", "goto": "@ext:samirahYesCamp", "if": "((((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && !((flag.SAMIRAH_FOLLOWER == 9))) && ((flag.SAMIRAH_FOLLOWER == 8)))"}, {"label": "No", "goto": "@ext:samirahNoCamp", "if": "((((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && !((flag.SAMIRAH_FOLLOWER == 9))) && ((flag.SAMIRAH_FOLLOWER == 8)))"}, {"label": "Yes", "goto": "@ext:samirahYesSex", "if": "(((((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && !((flag.SAMIRAH_FOLLOWER == 9))) && !((flag.SAMIRAH_FOLLOWER == 8))) && (((flag.SAMIRAH_FOLLOWER == 6) || (flag.SAMIRAH_FOLLOWER == 7))))"}, {"label": "No", "goto": "@ext:samirahNoSex", "if": "(((((((!((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))) && ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))) && !((flag.SAMIRAH_AFFECTION < 20))) && !(((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))) && !((flag.SAMIRAH_FOLLOWER == 9))) && !((flag.SAMIRAH_FOLLOWER == 8))) && (((flag.SAMIRAH_FOLLOWER == 6) || (flag.SAMIRAH_FOLLOWER == 7))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:23"
todo: 14
---
[if (!(status.Naga))][do fx createStatusEffect("Naga", 0, 0, 0, 0)][/if][if ((isNaga() && (flag.SAMIRAH_FOLLOWER < 5)))][do fx removeStatusEffect("MeanToNaga")][if ((flag.SAMIRAH_FOLLOWER < 5))][if ((flag.SAMIRAH_FOLLOWER < 1))][do flag SAMIRAH_FOLLOWER = 1][else][do flag SAMIRAH_FOLLOWER += 1][/if][/if][do fx changeStatusValue("Naga", 1, 1)][if ((statusv("Naga", 2) == 0))][do fx changeStatusValue("Naga", 2, 1)]You wander into the desert, noting how good the sand feels on your underbelly compared to rocks and dirt. You are wondering to yourself if maybe it wouldn't be a bad idea to come out here more often when you spot something moving a little farther ahead of you.

As you get closer, you see that it is the naga that inhabits this dry desert. You stop in your tracks, wondering if it isn't too late to turn and run, when she turns her head and looks straight at you. You slowly tense your hands, ready to raise your [weapon] as the naga eyes your new snake-like body hungrily. Just before you can ready yourself, the naga opens her mouth. But instead of hissing, you find that you can understand her speech. "*Your new body looks so much better than it did before,*" she says, "*It looks far more... delectable now.*"

You wonder how it is that you can understand her now. Perhaps eating and drinking everything you find isn't the greatest idea after all, and as a result you're hallucinating? "*It's been so long since I last saw another of my scaly kin,*" she hisses softly, pulling you out of your introspection. "*I had almost forgotten how good it is to be able to look at the sleek and powerful curves our kind possess. This place can make you forget, if you aren't too careful.*" As strange as it sounds in your head, you are surprised at how she doesn't hold her s's. You aren't quite sure why you thought that would make sense.

You relax a little as she slithers over to you, though you're still wary of possibly being attacked despite the bright smile on her face. When she is close enough to you, she surprises you again by draping her arms around your shoulders in a friendly hug and pressing her chest firmly against you. You jump slightly at the sudden embrace, but slowly wrap your arms around her waist and pull her closer to you.

[else]You slide over the hot sand of the desert, enjoying the soft hiss that it makes as your scaled body slides over it. You see a strange yet familiar shape in the distance, and as you approach you realize that it is the naga from before. You quickly slither up behind her and wrap your arms around her. You can feel her tense up momentarily, before recognizing that it's you and turning herself to face you. "*You came back!*" She wraps her arms around your waist and you draw her closer to you.

[/if]She lets out a soft moan and leans her head forward, pressing her lips against yours. You squeeze her body even more firmly against yours in response, the tips of your tails wrapping around one another. You open your mouth slightly and press your tongue against her lips. She offers no resistance and you begin caressing the inside of her mouth with your tongue, circling her fangs as she uses her own tongue to gently stroke [if (((((((((player.faceType == todo("Face.SNAKE_FANGS")) || (player.faceType == todo("Face.DRAGON_FANGS"))) || (player.faceType == todo("Face.SALAMANDER_FANGS"))) || (player.faceType == todo("Face.SPIDER_FANGS"))) || (player.faceType == todo("Face.YETI_FANGS"))) || (player.faceType == todo("Face.DEVIL_FANGS"))) || (player.faceType == todo("Face.ORC_FANGS"))) || (player.faceType == todo("Face.WOLF_FANGS"))))]your own.[else]the inside of your mouth.[/if]

[else][if ((isNaga() && ((flag.SAMIRAH_FOLLOWER >= 5) && (flag.SAMIRAH_FOLLOWER < 10))))][if ((flag.SAMIRAH_AFFECTION < 20))]You head back into the desert yet again and see the naga from atop a nearby dune slowly trailing off further into the desert. She goes along her way, her body weaving back and forth as if moving to some mysterious beat. As you get closer, you can hear her humming her tune, her motions becoming unlike the last few times, she spots you from far away and slithers up to you. A coy smile lies on her plump lips as she comes close.

"*Ahh, so you’ve returned, have you~? It’s so nice to be in your gracious company again. I’ve just been meandering, really. The desert nowadays has so few interesting creatures to converse with, save for you of course.*" She idly begins inspecting her nails, her coy smile shifting into an annoyed frown, "*the demons just want to rape, the sand witches are too obsessed with refilling their ranks or whatever else it is they’re doing, and the few rare times I find those ant-morphs they just scurry off back into their tunnels! Ugh, you really don’t know how happy I get when I see you.*"

You can’t help but agree with her sentiment. The desert, as far as you know it, has just been a near constant fight, save for the few times you travel to Tel’ Adre[if (fn("dungeon_engine.checkSandCaveClear"))] or go to meet the sand witches[/if].

"*And I really wish those prudes in Tel’ Adre lightened up a little. Even if they don’t want to admit it, they’re as fuck happy as the Sand Witches! Too bad they aren’t so adept at carrying interesting conversation.*"

Finished with her inspection, she raises her slitted eyes towards your [eyes], a small smile returning to her lips.

"*But you did not come here in the hopes that I regale you with my gossip. How are you... you know, despite all the times we have met, we still haven’t exchanged names. My name is Samirah Dalijah, but you can just call me Samirah.*"

You tell her that your name is [name].

Cradling her head in a hand while propping the arm up with one crossed underneath, she regards you with an amused smile.

"*That is a strange name for a naga. But you weren’t born one, so an exotic name like that is expected. And now that we have exchanged names...*"

[else][if (((flag.SAMIRAH_AFFECTION >= 20) && (flag.SAMIRAH_AFFECTION < 100)))]As you explore the desert you run into Samirah atop a nearby dune slowly trailing off further into the desert. She goes along her way, her body weaving back and forth. As you get closer she spots you from far away and slithers up to you. A smiling at the chance to talk to a friendly face.

"*Good day [name] it's nice of you to visit me all the way in this lost wasteland.*"

You share with her some stories of your latest adventures the naga listening attentively. Once you're done Samirah simply ask you out.

"*It's been a long and boring day out there and I’m somewhat antsy, are you in the mood for some bonding?*"

[else][if ((flag.SAMIRAH_FOLLOWER == 9))]Samirah spots you from a dune and slither over right away.

"*Have you reconsidered [name]? Would you mind if I came along with you back to your camp? Living in the desert tends to get boring after a while and I would like to stay closer to you from now on.*"

[else][if ((flag.SAMIRAH_FOLLOWER == 8))]You head back to the desert and quickly spot Samirah sunbathing on a sand dune. She notices you and slithers over to you as you bring the potion to her.

"*What is this item you brought [name]?*"

You tell her that this is something that will help her understand the language of the people of Mareth. She doesn’t question you, but simply grabs the potion and chugs it down. It doesn’t seem to have much of an effect on Samirah, which causes her to look at you as if to ask you if this was a joke, when a sand witch pops out of nowhere, asking if she can cast a spell on you. Samirah’s pointed ears twitch as both of you reply.

"*No thanks, I know how that whole song and dance ends!*"

The witch leaves, pissed at your brutal replies, as both of you look at each other. Samirah looks at you quite surprised.

"*Wow, it worked! I can understand the two legs now! Thank you [name]. Say, I have been thinking about it and there is something I would like to ask you. You see, this place is kind of desolate and unsafe, even to me, so would you mind if I came along with you this time? Living in the desert tends to get boring after a while and I would like to stay closer to you from now on.*"

[else][if (((flag.SAMIRAH_FOLLOWER == 6) || (flag.SAMIRAH_FOLLOWER == 7)))]As you explore the desert you run into Samirah atop a nearby dune slowly trailing off further into the desert. She goes along her way, her body weaving back and forth. As you get closer she spots you from far away and slithers up to you. A smiling at the chance to talk to a friendly face.

"*Good day [name] it's nice of you to visit me all the way in this lost wasteland.*"

Samirah also ask about the whole deal with the alchemist but for now you have yet to bring something back with you. You share with her some stories of your latest adventures the naga listening attentively. Once you're done, Samirah simply asks you out.

"*It's been a long and boring day out there and I’m somewhat antsy, are you in the mood for some bonding?*"

[else]You decide to head back into the desert and spot Samirah atop a nearby dune, basking in the golden glow of the sun, her form absolutely radiant. You catch yourself staring just a bit too long and shake yourself from the stupor. Had you wished to take the initiative in this encounter, your previous hesitation has made that all but impossible. Samirah is already making her way towards you. A sly grin on her face as she slithers towards her companion. Once she’s near you, she wraps herself and her tail around you in a warm hug.

"*Welcome back, lover mine~. You were staring for quite a while, [name], but that is to be expected when I am the focus of your attentions.*" She pulls back with a knowing smile on her lips. "*Come to keep little old me company? Between hunting for food and trying to make contact with the natives of this dimension, there is nothing interesting to do. I’ve tried holding conversations with the natives recently. Since our talks are so interesting, I hoped that there would be some among their kind that would be the same. But their speech pattern is so strange. How am I supposed to even understand them if they don’t have a tail to begin with?*"

Wait, not only is there no way that she can be understood by anyone, but she also has absolutely no idea of what people are saying? And what does the tail have to do with how language is perceived?

"*Of course I can’t understand them! How can they even properly speak without tails? I can guess their mood by their facial expression, but that's about it.*"

You remember about Rathazul’s knack for alchemy and head home, leaving Samirah to her thoughts as you tell her you're coming back with a solution.

"*Be safe and come back soon [name]! This desert isn’t the same without you around.*"

[do flag SAMIRAH_FOLLOWER = 6][/if][/if][/if][/if][/if][else][if ((flag.SAMIRAH_FOLLOWER >= 10))]You are walking through the shifting sands of the desert when you hear a sudden hiss behind you. Not expecting to be attacked by a snake, you quickly leap forward and turn around.

To your surprise, what you see is not Samirah even thou she looks very similar - a half-human half-snake hybrid with some purple lines over her body. She surges up and hisses even louder than before, showing off a pair of formidable fangs dripping with venom and making purple lines on her body glowing faintly.[/if][if ((statusv("Naga", 1) == 0))][if (!(status.Naga))][do fx createStatusEffect("Naga", 0, 0, 0, 0)][/if]You are walking through the shifting sands of the desert when you hear a sudden hiss behind you. Expecting to be attacked by a snake, you quickly leap forward and turn around.

To your surprise, what you see is not exactly a snake; it's a naga - a half-human half-snake hybrid. She surges up and hisses even louder than before, showing off a pair of formidable fangs dripping with venom. Gazing at her long and slender reptilian body swaying on the sand like quicksilver, you can only stand still in admiration of this terrible wonder.[/if][if (((statusv("Naga", 1) > 0) && (flag.SAMIRAH_FOLLOWER < 8)))][do fx changeStatusValue("Naga", 1, 0)]You walk in the desert for what feels like an eternity, thinking of how much easier it was to move across the sand back when you had a tail, but then you're brought back to reality by a familiar hissing. The identity of your follower is no secret to you. As you open your mouth to greet your naga friend, you find yourself unable to pronounce any words. The girl comes towards you and slithers around in a confused way, trying to communicate. But the sounds that once formed words and phrases now seem to slip through you; all you can do is stand there, unable to grasp what she's trying to tell you. Realizing that you're not who you used to be anymore, she sadly looks down and turns around. The naga slithers away into the distance until she's nothing but a blink on the horizon.[do goto @camp][else][do combat Naga][/if][/if][/if]

<<<SCENE>>>
---
id: "naga_scene.naga_naga"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:59"
todo: 12
---
[do fx removeStatusEffect("MeanToNaga")][if ((flag.SAMIRAH_FOLLOWER < 5))][if ((flag.SAMIRAH_FOLLOWER < 1))][do flag SAMIRAH_FOLLOWER = 1][else][do flag SAMIRAH_FOLLOWER += 1][/if][/if][do fx changeStatusValue("Naga", 1, 1)][if ((statusv("Naga", 2) == 0))][do fx changeStatusValue("Naga", 2, 1)]You wander into the desert, noting how good the sand feels on your underbelly compared to rocks and dirt. You are wondering to yourself if maybe it wouldn't be a bad idea to come out here more often when you spot something moving a little farther ahead of you.

As you get closer, you see that it is the naga that inhabits this dry desert. You stop in your tracks, wondering if it isn't too late to turn and run, when she turns her head and looks straight at you. You slowly tense your hands, ready to raise your [weapon] as the naga eyes your new snake-like body hungrily. Just before you can ready yourself, the naga opens her mouth. But instead of hissing, you find that you can understand her speech. "*Your new body looks so much better than it did before,*" she says, "*It looks far more... delectable now.*"

You wonder how it is that you can understand her now. Perhaps eating and drinking everything you find isn't the greatest idea after all, and as a result you're hallucinating? "*It's been so long since I last saw another of my scaly kin,*" she hisses softly, pulling you out of your introspection. "*I had almost forgotten how good it is to be able to look at the sleek and powerful curves our kind possess. This place can make you forget, if you aren't too careful.*" As strange as it sounds in your head, you are surprised at how she doesn't hold her s's. You aren't quite sure why you thought that would make sense.

You relax a little as she slithers over to you, though you're still wary of possibly being attacked despite the bright smile on her face. When she is close enough to you, she surprises you again by draping her arms around your shoulders in a friendly hug and pressing her chest firmly against you. You jump slightly at the sudden embrace, but slowly wrap your arms around her waist and pull her closer to you.

[else]You slide over the hot sand of the desert, enjoying the soft hiss that it makes as your scaled body slides over it. You see a strange yet familiar shape in the distance, and as you approach you realize that it is the naga from before. You quickly slither up behind her and wrap your arms around her. You can feel her tense up momentarily, before recognizing that it's you and turning herself to face you. "*You came back!*" She wraps her arms around your waist and you draw her closer to you.

[/if]She lets out a soft moan and leans her head forward, pressing her lips against yours. You squeeze her body even more firmly against yours in response, the tips of your tails wrapping around one another. You open your mouth slightly and press your tongue against her lips. She offers no resistance and you begin caressing the inside of her mouth with your tongue, circling her fangs as she uses her own tongue to gently stroke [if (((((((((player.faceType == todo("Face.SNAKE_FANGS")) || (player.faceType == todo("Face.DRAGON_FANGS"))) || (player.faceType == todo("Face.SALAMANDER_FANGS"))) || (player.faceType == todo("Face.SPIDER_FANGS"))) || (player.faceType == todo("Face.YETI_FANGS"))) || (player.faceType == todo("Face.DEVIL_FANGS"))) || (player.faceType == todo("Face.ORC_FANGS"))) || (player.faceType == todo("Face.WOLF_FANGS"))))]your own.[else]the inside of your mouth.[/if]

<<<SCENE>>>
---
id: "naga_scene.goo_naga_rape"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:91"
todo: 25
---
[do fx sexReward("vaginalFluids")]You look over at the prone form of the [$ todo("gorgonOrNaga")] lying in the sand, her [if ((monster.hp < 0))]weak [else]flushed [/if]form only serving to arouse you further. You slide over to her, your gooey lower half leaving a wet trail behind you. As you stand over the defeated form of the snake woman, an idea pops into your head, [if ((player.cor > 50))][if ((gender() == 1))]your [cock] growing harder at the thought.[else][if ((gender() == 2))]your cunt grows moist at the thought.[else][if ((gender() == 3))]your cock twitches and your pussy becomes moist from the thought.[else]you feel a tingle at your groin from the thought.[/if][/if][/if][else]the thought is almost too horrible to consider, but still...[/if]  You slide your gooey form over her body, resting at her crotch. She tries to push you off, but you easily resist her.

Looking down, you see a scale covered slit at her crotch. Bringing a hand down to it, you stroke it gently and feel the [$ todo("gorgonOrNaga")] twitch beneath you. You slowly open the slit to reveal the moist folds of her pussy. You start to tease her by stroking her netherlips, the [$ todo("gorgonOrNaga")] moaning in response. You gradually slide your fingers in, moving them inside of her to see just how far her lips can spread. The [$ todo("gorgonOrNaga")] continues to pant and moan under your touch, her tail thrashing in the sand.

You decide that you've played with her enough and withdraw your hand, now wet with her juices, from her pussy. A hiss escapes the [$ todo("gorgonOrNaga")]'s lips, and she tries to bring your hand back to her needy cunt. You pull your hand out of her grip and instead shift your gooey form over her lips and start to push some of your lower half into her. She starts to coo as you shove the first few inches in, her hips thrusting into the air. You continue to push more of your slimy form into her, sliding deeper and deeper into her as her walls convulse around you.

Soon you feel yourself hit a wall as your body hits the opening of the [$ todo("gorgonOrNaga")]'s cervix. A stray thought crosses your mind as you think that maybe this is far enough, [if ((player.cor > 50))]but immediately after, you decide that this is going to be too much fun to not push on.[else]but a nagging voice at the back of your head urges you to push further.[/if]You grab the [$ todo("gorgonOrNaga")]'s shoulders and thrust yourself down, HARD. The [$ todo("gorgonOrNaga")] screams as you push past her cervix and fill her womb with your gooey form. Her entire body writhes as you push more of yourself into her womb, her stomach starting to bulge out at the sheer amount filling her. The screams of the [$ todo("gorgonOrNaga")] intensify as you push more and more of yourself into her, her stomach swelling enough to look pregnant. You finally stop pushing into her, almost your entire lower half inside of the [$ todo("gorgonOrNaga")].

You pause for a moment, enjoying the sensation of filling someone up with your body, surprised at just how good it feels. Grabbing the [$ todo("gorgonOrNaga")]'s hips you slowly push yourself in and out of her now full pussy, [if ((cockTotal() > 0))][if ((cockTotal() == 1))]your [$ desc('cock', 0)][else]one of your [cocks][/if] hitting the [$ todo("gorgonOrNaga")]'s pleasure buzzer with each downward thrust.[else][if ((gender() == 2))]your clit rubbing against the [$ todo("gorgonOrNaga")]'s pleasure buzzer with each downward thrust.[else][if ((gender() == 3))][if ((cockTotal() == 1))]your [$ desc('cock', 0)][else]your [cocks][/if] and clit rubbing against the [$ todo("gorgonOrNaga")]'s pleasure buzzer with each downward thrust.[else]your bare crotch hitting the [$ todo("gorgonOrNaga")]'s pleasure buzzer with each downward thrust.[/if][/if][/if]

You continue to relentlessly push yourself into the [$ todo("gorgonOrNaga")], stretching her wide.  [if ((gender() == 1))]You let out a yell as [if ((cumQ() < 250))]you come all over the [$ todo("gorgonOrNaga")]'s stomach.[else][if ((cumQ() < 1000))]you come all over the [$ todo("gorgonOrNaga")]'s face and stomach.[else]you come violently, covering the [$ todo("gorgonOrNaga")] in a layer of your sperm.[/if][/if][else][if ((gender() == 2))]You shriek in delight as wave after wave of orgasms rush over you[if ((vaginalWetness(0) == 5))], your girlcum gushing out and pooling on the stomach of the [$ todo("gorgonOrNaga")][/if].[/if][/if][if ((gender() == 3))]You scream in ecstasy as you hit your peak, your girlcum [if ((vaginalWetness(0) < 5))]leaking out[else]gushing out to form a pool on the [$ todo("gorgonOrNaga")]'s stomach[/if] and your [cocks][if ((cumQ() < 250))] spurting onto her stomach as well.[else][if ((cumQ() < 1000))] spurting onto her stomach and face.[else] completely covering the [$ todo("gorgonOrNaga")] in a layer of your spooge.[/if][/if][/if][if ((gender() == 0))]You cry out and shudder as you feel wave after wave of the [$ todo("gorgonOrNaga")]'s orgasm rushing over your body, bringing you to a strange orgasmic bliss of your own.[/if]  For a moment you just sit there in post orgasmic bliss, the walls of the [$ todo("gorgonOrNaga")] convulsing around your gooey half. You decide that the snake woman has had enough and slowly withdraw yourself from her abused love canal. You gather up your things and head back to your camp, leaving the [$ todo("gorgonOrNaga")] lying in the sands.[do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_male_taur"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:222"
todo: 5
---
[do fx removeStatusEffect("MeanToNaga")]As your massive bulk looms over the defeated [$ todo("gorgonOrNaga")], your eyes gleam with desire. Your heart pounds in your ears as lusty thoughts echo in your head. You lift the snakewoman up into your arms, bringing her close before licking her neck and tasting her smooth scaly skin as her tail dangles down to the sand. As you touch her, she recovers, and her tail slowly wraps around your lower half to support her own weight. She returns your attentions by running her long forked tongue down your chest. Her scaly tail rubs sensually over your flesh as she continues to wind around you, caressing your [cock] with her tip, making you hard in a flash. The [$ todo("gorgonOrNaga")] wriggles free from your embrace and coils behind you. Her entire length is now wrapped around various portions of both your humanoid and animalistic halves, and she uses her grip to dangle underneath you. Her hands reach out to take a firm hold of your [cock]. You shiver as her tongue darts out andslides around your cock, pre-cum dripping from your head as she licks you. The agile [$ todo("gorgonOrNaga")] lowers more of herself beneath you, spreading her pussy wide open before sliding onto your [cock]and letting out a hissy moan as you penetrate her. Your body tingles as her entire length quivers in pleasure, sending ripples over the flesh her tail is wrapped around. Jolts of pleasure run through you as the [$ todo("gorgonOrNaga")] woman grinds her hips against your [cock] , driving it into her as far as she can take. With a loud and drawn-out moan, [if ((cumQ() < 250))]you cum inside of her, [else][if ((cumQ() < 1000))]you fill her insides with huge spurts of cum, [else]you explode with huge fountains of cum spurting from your [cock], gushing out from where the two of you are joined to rain on the sands below, [/if][/if]as she squeezes you tightly in a climax of her own that steals your breath away.

Exhausted from her gymnastics, the [$ todo("gorgonOrNaga")] slowly unwinds from you and lies on the sand, cum dripping from her pussy onto the dry desert beneath her.

You think it would be a very good idea to come to the desert more often.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_male"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:247"
todo: 1
---
[do fx removeStatusEffect("MeanToNaga")]

<<<SCENE>>>
---
id: "naga_scene.victory_male_rough"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:301"
todo: 3
---
[do fx fatigue(20)]Your mind fills with obscene and corrupted fantasies as you behold the defeated creature lying before you.  Leaning forward to get a closer look, your thoughts wander, and you find yourself wondering what you could do to her extremely flexible body. Unable to contain your undying lust, you remove your [armor] and lay on top of her, rapidly moving your hands across her scaly form in a hunt for her pussy. The snakewoman struggles weakly beneath you, but you easily pin her to the ground. Her tail thrashes in the sand as you locate the mound of scales covering her nether-lips. You open it roughly and shove yourfingers in, smiling at her cries of denial. To put an end to her complaints, you suddenly move forward and drive your [cock] inside her all at once, not caring whether it fits or not. The lack of lubrication couldn't bother you less. You can practically taste the incredible sensations of her love-canal as it begins to moisten. Hungering for more, you start to pound the snake woman mercilessly. Shoving your entire length in and out of her abused cunt causes her to whimper and moan in a mixture of pain and pleasure. She responds to your brutality in kind, biting at your shoulder. It takes a few seconds before your arm grows numb, and you realize too late that this little bitch is injecting you with her venom! You pry her off before she can finish, her fangs still dripping with lethal fluid. This fat little worm has gone way too far.

[if ((cockTotal() > 1))]You pause just long enough to force your [$ desc('cock', 1)]inside, stretching her pussy wide and ramming into her cervix. You receive an immediate reaction as she screams in pain, as if pleading for you to stop. The desperate thrashing and squirming beneath you only serves to drive you onward. Your shoulder starts to burn as the venom seeps into your blood; you need to wrap this up soon, or else you might pass out before you've finished.[else]You shove as much of yourself inside her as you can, ramming into her cervix and eliciting desperate, hissing screams that seem to plead for you to stop. You press on, pushing harder as the entrance to her womb slowly loosens from your abuse. Your shoulder starts to burn as the venom spreads into your blood; you need to wrap this up soon, or you might pass out before you've finished.[/if]

You try to maintain focus as her tight vagina continually presses around you, bringing you ever closer to orgasm. But your strength is deteriorating, and your erection begins to soften. No! You can't let that happen! In a magnificent feat of sexual rage, you force yourself to keep accelerating despite your fading consciousness. Just before passing out, you manage to finally cum in an ultimate thrust.[if ((cumQ() > 250))]  Your spooge explodes from the [$ todo("gorgonOrNaga")]'s abused cunt, flooding the desert sands as you black out.

[else]

[/if]When you awaken, the [$ todo("gorgonOrNaga")] is long gone. All that remains of your encounter is a depression in the landscape[if ((cumQ() > 250))] with traces of semen in it[else][if ((cumQ() > 2000))] that's filled with your thick seed[/if][/if].

As you retrieve your clothes, you notice red marks around your chest and arms. It seems that while the [$ todo("gorgonOrNaga")] did have the opportunity to kill you while you were unconscious, she preferred to keep you alive.

You think it would be a very good idea to come to the desert more often, but you're confident that *she* will remember this. You'd better not lose to her next time...[if (!(status.MeanToNaga))][do fx createStatusEffect("MeanToNaga", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_female_taur"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:340"
todo: 5
---
[do fx removeStatusEffect("MeanToNaga")][if ((monster.lust >= todo("monster.maxOverLust()")))]As your prey falls to the ground, her body too filled with sexual desire to fight, you step over her, your tall frame towering over her own quivering body. She instantly grabs your shoulders, lust burning in her eyes. You wrap your arms around her, drawing her back against your chest and lifting her off the ground. She is facing away from you, but you can tell by the way she's responding that she is ready for whatever you're going to do to her. You begin by shifting one of your arms to hold her around her stomach, while your other hand begins working on her small but tender breasts. You begin to nibble at her ear, occasionally kissing her neck. The [$ todo("gorgonOrNaga")] responds by wrapping her tail around your lower body, gently rubbing her sensitive underbelly against your [skin].[if ((gender() == 3))]  As her tail gently squeezes your body, it draws your own [cocks] up against your body, her soft underbelly stimulating the sensitive skin.[/if]  With the added support, you are able to move your arm away from her stomach, moving your hand down to her covered snatch. It isn't hard to find as there is practically a river of her juices dripping from it. You peel away the scaly covering, and reveal her soaking wet lovehole. As you begin to play with her engorged clit, her soft moans begin to become more pronounced, and you can feel her tail begin to wrap more tightly around your body. You feel a strange sensation as her tail brushes past your own [vag], causing you to tense up a bit. It seems that she noticed, because she does it again a few seconds later. As she begins to rub your [vag] with her tail, your body begins to betray your own lusts.

She begins to gently toy with your [clit] using the very end of her tail, flicking it back and forth. You can't help but start moaning softly yourself. You respond by slowly teasing two of your fingers inside her waiting pussy, slowly beginning to move them in and out. As you begin to accelerate the motion of your fingers, the [$ todo("gorgonOrNaga")] steps it up as well, sliding the tip of her tail inside your [vag].  [do fx cuntChange(20, true, false, true)]You and the [$ todo("gorgonOrNaga")] remain entwined like this for what seems like hours; your fingers buried inside her pussy, her tail buried inside yours[if ((gender() == 3))] and your [cocks] constantly stimulated by the tail wrapped around your body[/if]. As you accelerate your finger-thrusts, you can feel her approaching climax, and she begins to accelerate her own motions in response. It only takes a few more minutes before you feel she's ready to cum. Suddenly she throws herself free from your grasp, turning her body one hundred and eighty degrees, and plants a kiss firmly on your lips. As she begins to passionately make out with you, your tongues intertwining, and your lips interlocking in a heated show of lust for each other. She begins to climax, her muscles tensing, and her tail beginning to writhe inside your [vag]. Soon, both of you are experiencing wonderful, simultaneous orgasms, each driving the other onwards. Finally, after several minutes of bliss, the two of you finally separate, the sexually exhausted [$ todo("gorgonOrNaga")] slumping to the sandy earth, her desires fulfilled. She looks up at you meekly, her eyes showing a sort of gratitude that words might never be able to describe. She turns her back, and slithers slowly away, a trail of her love juices tracing her path through the sand.

[else]No matter how hard you try, you can't think of a way to make this work.  You give up for now, disatisfied.

[/if]You think it would be a very good idea to come to the desert more often.[do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_female"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:374"
todo: 2
---
[do fx removeStatusEffect("MeanToNaga")]The lust within you builds as you view the [$ todo("gorgonOrNaga")] lying slumped on the ground in front of you, her coils twitching and tailtip marking the sand. Stepping forward, yougather her human half into your arms, and she moans weakly as your breasts rub against hers. Smiling, you languidly lick her neck, her skin smooth and dry beneath your tongue. Reaching down, you grab the end of her tail and bring it to your dripping pussy, rubbing it back and forth across your entrance. Reviving under your caresses, the beautiful snake-lady rises, slowly circling you, windingherself around you again and again as you continue to use her tailtip to stimulate yourself. She comes to a stop, her coils now looselyaroundhalf your body, as she once again faces you, her tail twitchinghungrily in your grasp. You lean forward to kiss her, caught up in the moment, not caring of her fangs, as her tail twitches out of your grasp and suddenly spears upwards; you gasp and moan inpleasure as it dives into your moist pussy.  [do fx cuntChange(20, true, false, true)]Once again grinding your body against hers, your stiff nipples rub against one another, eliciting more moans from both of you. Her coils tighten slowly, squeezing your body in a tight hug as her tail thrashes wildly inside you, driving you closer and closer to your limit. With a scream of ecstasy, you climax, your juices spurting out and coating her tail, your arms squeeze her tightly as you continue to cum. The [$ todo("gorgonOrNaga")] slowly unwinds herself, smiling somewhat shyly at you as you stand there, panting, before slithering off into the sands, your moisture on her scales quickly drying in the arid desert heat.

You think it would be a very good idea to come to the desert more often.[do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_female_rough"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:390"
todo: 23
---
As you watch the writhing form of the defeated [$ todo("gorgonOrNaga")], you cannot help but feel turned on by it. You step forward, grabbing the [$ todo("gorgonOrNaga")] by the shoulders and forcing her down against the sand, face up. Then, pinning her arms under your knees, you straddle her chest, crushing her modest breasts against her constricted ribcage. You can already see the panic in her face as you [if ((todo("player.armorDescript()") != "gear"))]begin to unfasten the lower part of your [$ todo("player.armorDescript()")][else]present your naked body to the snake-woman.[/if]. Once your dripping-wet pussy is exposed to the dry desert air, you pull up the [$ todo("gorgonOrNaga")]'s head by her hair and pull it close to your hot snatch. "*C'mon, you horny little snake-tailed slut, what are you waiting for?*" The [$ todo("gorgonOrNaga")] remains frozen in a panic, not sure what to do. As encouragement you tug at her hair, pulling her head even closer to your [vag]. "*I said LICK IT!*" you shout, rubbing your [vag] into her face. Finally, the [$ todo("gorgonOrNaga")] gets the message and her thin tongue darts from her mouth, making contact with your hot flesh. You shudder with excitement as the slick surface brushes past your [clit] and along your slit. As one hand manages the [$ todo("gorgonOrNaga")]'s head, you move your other hand to your breasts, beginning to squeeze and massage them with reckless abandon. As the [$ todo("gorgonOrNaga")] continues to lick at your [vag], you begin to gently buck your hips, bouncing up and down on her chest and forcing the air from her lungs. She squeaks every time this happens, in obvious discomfort.

Her face is beginning to turn red, and her breath is shortening by the second. Yet, you find all this very arousing. Instead of letting up, you force yourself onto her even more, pushing your [vag] up and grinding it against her face. You continue to moan and play with your breasts in the meantime, your climax drawing closer with every tongue stroke. The [$ todo("gorgonOrNaga")]'s tongue eventually finds its way inside your [vag], its forked tip tickling your soft walls as it advances forwards. All the while the [$ todo("gorgonOrNaga")][$ todo("gorgonOrNaga")] is desperately sucking at your [clit], in an attempt to satisfy you, and possibly save herself. Your eyes roll back in your head, and you throw your head back as an orgasm finally takes your body. You yell with delight as the [$ todo("gorgonOrNaga")]'s tongue tickles your insides, your girlcum splashing all over her face and dripping down into the dry sand below. As your climax slowly fades, you finally get up off the [$ todo("gorgonOrNaga")], which is met by a large gasp of relief. However, you are not done yet. You weren't going to suffocate your new fucktoy, now were you? After recovering from your first of hopefully many orgasms, you move back overtop the girl, this time straddling her face and facing the opposite direction. Your dripping snatch covers her face, situated directly above her mouth. The [$ todo("gorgonOrNaga")]'s arms are still pinned down by your legs at this point, and her tail is simply too weak after the fight to be of much help.

As you kneel over her face, you realize that if you bend forward enough, the [$ todo("gorgonOrNaga")]'s pussy is available to play with. After you manage to get the [$ todo("gorgonOrNaga")] girl to begin licking and poking at your [vag], you turn your focus to her semi-protected pussy. You peel away the thick covering, revealing her hot, moist fuckhole, and a thousand evil things jump to mind. Forming your hand into a spear shape, you begin to tease her tight slit. You can hear her as her muffled moans are drowned in your [vag], and it brings a smile to your face. "*Yeah, you like that, don't you? You scaly little...*" You begin to push your hand into her rather unprepared lovehole, to which she responds by flailing her tail about, trying in vain to shake you off. You keep pushing, until your arm is buried elbow-deep inside her. As you begin to fist-fuck her pussy, you can hear her wail into your [vag], obviously complaining about the rough treatment. You continue like this for several minutes, with the [$ todo("gorgonOrNaga")]'s pussy becoming ever wetter and her moans becoming ever more earnest.

You stop after what you think is her third climax, pulling your arm almost all of the way out. You lean forward, lifting your [vag] from her face a little. You push even deeper, and are able to reach all the way to her cervix, your closed fist coming to rest against it. You slowly begin to move your fist in and out, getting faster as time progresses. After about a minute or two of this progressive increase, you're fist-fucking her so fast that you're practically punching her cervix, causing her to squeal and try to get away. As her mouth bashes against your [clit], her forked tongue caressing you from inside your [vag], you find yourself nearing your climax. You right yourself, putting one arm to the sand for balance, and moving the other to beginmassaging your breasts.

It doesn't take much; soon your hips are bucking, bashing into the [$ todo("gorgonOrNaga")]'s face, your [vag] coating her face with your love juice. Your mission accomplished, you decide to wrap things up. As soon as you recover, you grab the poor [$ todo("gorgonOrNaga")]'s tail, and begin shoving it roughly into the [$ todo("gorgonOrNaga")]'s pussy. She wails in protest with each violent thrust, but at this point she is too weak to resist. You push inch after inch inside her, until you meet a sort of wall, what you can only assume is her cervix.[if ((player.str > 50))]  You begin to push harder, trying to force your way through into her womb.  With a sudden surge forwards which prompts another loud wail from the [$ todo("gorgonOrNaga")], you finally enter her womb. However, you do not stop. You begin to push even more of her tail inside her, forcing so much in that it begins to cause her stomach to distend. Finally, after several feet of tail have disappeared inside her, you ease off. The [$ todo("gorgonOrNaga")] is lying in the sand, bawling her eyes out at the immense discomfort of such an act.[if ((player.cor > 80))]  As a parting gift, you kick sand in her face, and walk away without a care in the world.[else]  You think to yourself, "*Was all that really necessary?*"  But, in the end you decide that yes, it was.[/if][/if]

You return to camp, satisfied with your actions.

You think it would be a very good idea to come to the desert more often, but you're confident that *she* will remember this. You'd better not lose to her next time...[if (!(status.MeanToNaga))][do fx createStatusEffect("MeanToNaga", 0, 0, 0, 0)][/if][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_gless_taur"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:439"
todo: 5
---
[do fx removeStatusEffect("MeanToNaga")][if ((gender() == 0))]You prance over to the prone form of the snake woman, plotting just what you will do to her body before realizing the severe lack of parts to use on her. You let loose a snort of frustration and paw at the ground. This complicates things, but you aren't going to let a little thing like having no genitalia stop you from having some fun.

[/if]You position yourself over the uppermost part of her tail and lower yourself down onto her, the lower half of your body resting on her tail. You reach down to the scaly covering over her pussy and open it to reveal the soft folds inside. Gently you slide your tongue into her, making small circles every so often.

A hiss of pleasure escapes from the [$ todo("gorgonOrNaga")]'s mouth as she brings her hands onto your head and grips you tightly. The lower portion of her tail wraps gently around you, and she brings the tip of her tail up to your mouth. You shift your attention from her netherlips to start sucking on the tip of it, twirling your tongue around it sensually. After a moment, the [$ todo("gorgonOrNaga")] takes her tongue out of your mouth and slides the now lubricated tail gently into your backside. You let out a slight gasp, but it is cut short as the [$ todo("gorgonOrNaga")] brings your head back down to her pussy. You start licking again as the [$ todo("gorgonOrNaga")] slides more of her tail into you, twitching the tip of it deep inside of you.

You speed up your licking and thrust your tongue deeper into her, her walls now slick. She presses your face deep into her pussy as her hips buck in orgasm.

The tail of the [$ todo("gorgonOrNaga")] slides out of you as she lies back in the sand of the desert, exhausted from her orgasm. You stand up and gather your things, thinking that maybe it wouldn't be too bad of an idea to come back.

[do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_gless"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:461"
todo: 5
---
[do fx removeStatusEffect("MeanToNaga")]You look down at the collapsed [$ todo("gorgonOrNaga")], feeling the blood pounding hotly through your veins.[if ((gender() == 0))] You stand above her fallen form and start to take off your pants when you remember that you have nothing down there. A soft curse escapes your lips; this will make things much more difficult, but there WILL be sex one way or another.[/if]

You straddle the [$ todo("gorgonOrNaga")], placing your [if ((gender() == 0))]bare, featureless crotch[else]pussy[/if] against the slit of her vagina. Slowly you rock your hips back and forth against her, drawing out a gasp of pleasure from her. Leaning over her you start to massage her breasts.

The [$ todo("gorgonOrNaga")]'s pussy starts to grow slick with her juices as you speed up your rocking. Her tail starts to curl around you, slowly inserting it into your ass as you continue to rock against her. You speed up your grinding, going faster and faster until a scream of pleasure erupts from the [$ todo("gorgonOrNaga")] as she bucks her hips in orgasm.

[if (hasVagina())]Soon, you too reach the point of no return, screaming loudly and squeezing her tail, trying to shove it even deeper into your hole[if (hasCock())] and splattering her tits and face with your seed.[else].[/if][/if]You stand up over her, your crotch now wet from [if ((gender() == 0))]her[else]your mixed[/if] girl cum. You pick up your things and put your clothes back on, leaving the [$ todo("gorgonOrNaga")] lying there in bliss.

You think it would be a very good idea to come to the desert more often.[do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.victory_gless_rough"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:486"
todo: 7
---
[if (!(status.MeanToNaga))][do fx createStatusEffect("MeanToNaga", 0, 0, 0, 0)][/if][if ((gender() == 0))]An evil grin crosses your face as you stand over the fallen snake woman, the thrum of your heartbeat pounding against your ears. A myriad of the terrible things you are about to do to her cross your mind as you start to take off your pants, when you remember that you have nothing to do those things with. Your cries of damnation are loud enough to be heard from miles away.

But you can't give up now. You've gotten this far, now you need to finish the deed. At the end of this, there WILL be sex.

[/if]You thrust yourself on top of her and roughly open the scaly covering at her crotch, revealing her awaiting pussy. You bring your mouth over her opening and thrust your tongue deep inside. A mix between a whimper and a moan escapes the [$ todo("gorgonOrNaga")]'s lips as you twist your tongue deeper inside her, as though trying to taste every part of her.

[if ((player.faceType != todo("Face.SNAKE_FANGS")))]You feel her start to thrust her hips into your face to try to gain more pleasure, but you won't be having ANY of that. You quickly take your tongue out of her and move your way up to her breasts, groping at them and biting at her nipples. The [$ todo("gorgonOrNaga")] cries out in pain and tries to push your head away. You give her one last bite, hard enough to draw blood from her before getting up.

The [$ todo("gorgonOrNaga")] quickly slithers out from under you with an angry hiss, a hand pressed to her now bleeding breast. You chuckle at this and the [$ todo("gorgonOrNaga")] turns to glare at you. There is a sudden pain on the back of your legs, and your view shifts to looking at the sky above you. It takes a moment for you to realize that the scaly bitch has just tripped you with her tail before slithering away.

[else]You reach up, pulling her head down to the ground by her hair. You then flip her body over, and straddle her, leaning in far enough to wrap your mouth around her neck. You hold her head steady as you slowly punch four neat holes in her neck with your fangs. She struggles; even with her innate poison resistance, there's no way she could take such a dose without feeling its effects. Her struggles become weaker and weaker, as well as her voice. This gives you a beautiful opportunity to try something new. You flip your body around, so your head is hanging above her hot snatch, and your feet pin her arms down. You spread her tight pussy lips with one hand and, forming a spear shape with your other hand, attempt to force all your fingers inside her at once. She tries to resist but, subdued by your venom, she is helpless as your hand and then your entire arm, disappears inside her. Tears begin to form in her eyes as she realizes you have complete control over her and that she is helpless to stop you. You fist-fuck her for several minutes before you begin to feel weak contractions squeeze your arm. Having brought her to a humiliating orgasm, you see little purpose in staying, leaving the helpless, sobbing [$ todo("gorgonOrNaga")] on the sand, your fist soaked in [$ todo("gorgonOrNaga")] love-juice. You return to camp, your sick fist-rape fantasy fulfilled.

[/if]You think it would be a very good idea to come to the desert more often, but you're confident that *she* will remember this. You'd better not lose to her next time...[if (!(status.MeanToNaga))][do fx createStatusEffect("MeanToNaga", 0, 0, 0, 0)][/if][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.naga_fucksjoooooo"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:518"
todo: 66
---
[if (((perk.BimboBrains || perk.FutaFaculties) && hasVagina()))]You fall to your knees, like usual, your sexy form shaking with desire.

The [$ todo("gorgonOrNaga")] slowly approaches you with a smile of delight, devouring you with her eyes like the easy little thing you are. When she is close enough, she slides her tail under you and brings you closer to her. As she hisses in your ear, a chill goes down your spine: You don't understand a word she is saying. That seems to happen a lot with your tiny brain, but at least you can tell by the tones that she won't be going easy on you. Your nipples harden at the thought, and your [vag] agrees. Now astride the base of her tail and facing towards her, your eyes are directed to her crotch where a scaly covering rests where you would guess -- if you had the brains -- that a vagina should be. The [$ todo("gorgonOrNaga")] brings a hand down and gently starts caressing this nether region. You know exactly what she is doing, and you, like, totally feel the need for sex with her burn inside you. You quickly strip yourself of your [armor] and throw yourself brainlessly onto her awaiting pussy. Without any complaints whatsoever, you pull her lips apart and start licking, looking up at her wide-eyed and 'O'-lipped between licks.

Slowly you move your tongue around her folds, hearing her soft moans of arousal. Bringing your perky lips to the bottom of her slit, you gently kiss at it, carefully working your way up to the top. You pause a moment once at the top to plant a porn-star-like kiss on her clit and feel her twitch slightly before you make your way back down to her glistening cunt and lick at the moisture, savoring its taste as if it were your only food.

You continue your assault on her love canal as the [$ todo("gorgonOrNaga")]'s moans gradually become louder. Her hands make their way to your head, and she curls her fingers through your [hair] to get a better grip on your air-filled head as you bring your mouth up to her clit. You give one final, slow lick up the length of her pussy and twirl your tongue around her now engorged bud. The [$ todo("gorgonOrNaga")] involuntarily bucks her hips into your face as you start to suck on her [clit]. As you continue to play with her clit, she begins to lose control, grinding her soaking pussy against your face. She forces herself onto you so hard, it becomes hard to breathe, but thankfully you've had a bit of practice with this sort of thing, so the warm juices of her excited love-slit don't bother you. After a while, you attempt to pull away from her hot snatch, pulling your mouth from her swollen clit. She pushes you back down upon it. You roll your eyes and giggle lightly, sending vibrations through her clit that make her moan. The feeling of your warm, wet, bimbo lips as they rub against her clit is apparently just enough for her as it pushes her past her limit, sending her into a passionate orgasm. You finally pull away from her as her body is wracked with powerful contractions, wiping the excess ladycum from your face, which is stuck in a dumb-looking, open mouthed stare.

After the [$ todo("gorgonOrNaga")] manages to calm herself, her breathing becoming regular and her muscles loosening up, she smiles a genuine grin and hisses something to you. She leans in close, her head only inches from your and suddenly shifts her tone, adopting a much more seductive one. She pulls you into an upright position, facing her, your [allbreasts] pushed up by her snake-like coils. Your [vag] rubs against her tail's scaly skin as she moves her own body closer to yours. She wraps the end of her tail around so that it stands erect between the two of you. The [$ todo("gorgonOrNaga")] hisses something at you, and, seeing the brain-dead look on your face, begins to demonstrate what she means. She leans in close to her tail and begins to run her thin tongue along its length, as far as she can. Now THIS you are able to, like, understand! You run your tongue along her smooth, scaly, tail-tip.

You do your, like, very best to follow her lead, but you just, like, don't get why she's doing it! Eventually, she stops, and nudges you to do so as well. Like... whatever...

The [$ todo("gorgonOrNaga")] then lies flat on the sandy ground, pulling you down with her. She lays you down on her body, face up, with your head resting on her soft breasts. She reaches around your body, placing her soft hands on your own [allbreasts], gently holding you in place as her tail moves closer to your [vag]. Her now slick tail begins to rub against your clit and as the scaly skin runs along your [clit], you begin to moan air-headedly. There is no holding it back, this feeling is one of the best you have experienced. Her tail continues to flick and rub your clit as you begin to buck your hips gently. The [$ todo("gorgonOrNaga")] pokes and rubs at your hard clit for some time, eventually driving you to the first of many coming orgasms. After your breath has become even again, and your muscles have relaxed, the [$ todo("gorgonOrNaga")] resumes her advances. She begins to rub the tip of her tail up and down along your [vag], and you FINALLY get what she is trying to do.

As the tail begins to penetrate you, you cannot help but let out another passionate, bimbo-like moan.[do fx cuntChange(1, true, true, false)]  The scaly skin rubs at your soft vaginal walls like nothing else you have experienced, and the feeling begins to drive you mad with pleasure. It only takes a few minutes of this gentle tail-fucking to drive you to another climax. This time, however, the [$ todo("gorgonOrNaga")] doesn't wait for your recovery. Instead, she responds by plunging deeper, forcing her ever-thickening tail deeper inside your [vag]. As she stuffs more and more of her scaly tail inside you, her hands begin to work on your [nipple]s, gently caressing and massaging them.

[if (((lactationQ() >= 50) && (biggestLactation() >= 1)))]Your warm milk is leaking from your [nipple]s the entire time, coating your skin and soaking her hands. At one point, she withdraws a hand and licks the milk from it. You can only assume that she liked it, as she begins to focus even more on your breasts.

[/if]The [$ todo("gorgonOrNaga")] lifts you from her body with her tail, placing you onto the warm sand where she had been laying. She moves her own body above yours, her tail buried deep inside your [vag] the entire time. She holds you in place with one hand, her other hand moving to resume playing with your [allbreasts]. She moves her head in, her hot breath washing over your neck, and looks up into your eyes for a moment. She smiles, giggles, and then wraps her mouth around your [nipple], letting her slender tongue tickle your sensitive areola.

[if (((lactationQ() >= 50) && (biggestLactation() >= 1)))]As her mouth sucks and plays with your nipple, your warm, sweet milk begins to flow forth once again, filling her mouth with your delectable cream. Her hand is also absolutely covered by it, and the excess drips down to the dry sand below, absorbed in seconds by the thirsty earth.

[/if]All this time, her tail has been working its way slowly inside you, stretching you farther with every thrust. As you open your mouth wide to let out another passionate wail, she moves in, pushing her lips over yours and kissing you passionately.

[if (((lactationQ() >= 50) && (biggestLactation() >= 1)))]She shares a mouthful of your delicious milk with you.

[/if]As the tip of her tail finally comes to rest against your cervix, you find yourself succumbing to another orgasm, your slutty wails of pleasure encouraging the [$ todo("gorgonOrNaga")] to continue. As you begin to calm down again, you believe that this is the deepest the [$ todo("gorgonOrNaga")] will go, although your brain works really hard and comes up with a desire for MORE depth...[do fx cuntChange((vaginalCapacity() + 5), true, true, false)]

Then, like, your wish totally comes true! The [$ todo("gorgonOrNaga")]'s tail begins to bash itself against your cervix, searching for the weak point. Her hands hold you steady as her thrusts begin to increase in intensity. It's not long into this rough tail-fucking that you find yourself on the verge of orgasm again, totally turned on by the sight of your own [allbreasts] bouncing as she fucks you. The [$ todo("gorgonOrNaga")] grits her teeth, and, with one last, powerful thrust, forces her tail inside of your womb, pushing through your well-pounded, well-used cervix. She manages to stuff enough tail inside you to cause a visible bulge in your stomach. This combination of sensations is too much for your tiny brain, and sends your head spinning as your climax reaches its peak. Your already weak mind slips even further, your vision fading. The last thing you see is the [$ todo("gorgonOrNaga")]'s smiling face, her cheeks flushed and her eyes full of passion.[do fx sexReward("Default", "Default")][else][if (((gender() == 1) || ((gender() == 3) && (roll("naga_scene.naga_fucksjoooooo#16:0", 2) == 0))))][if ((player.lust >= maxOverLust()))]You fall to your knees, your body shaking with desire.

[else]You fall to your knees, your battered body unable to hold itself up any longer.

[/if]You hear the hiss of the [$ todo("gorgonOrNaga")]'s laughter as she slithers over to your prone form. Her long tail twists around you and tightens suddenly, pinning your arms to your sides[if (isTaur())] and clamping your legs to your stomach[/if]. You struggle weakly against her grip, but [if ((player.lust >= maxOverLust()))]all your resistance seems to do is make your [$ desc('cock', biggestCockIndex())] harder.[else]you are too weak to do anything to stop her squeezing.[/if]  She leans towards you, gripping your shoulders as she brings her face to your ear. You can feel her serpentine tongue flicking over your ear as she hisses coldly into it.

The only thing running through your mind is a memory from your childhood. A memory of a snake you once saw with a bird wrapped in its tail, squeezing it more and more as the pitiful trapped creature struggled just to breathe. You remember watching as it slowly stopped moving and the snake made its move, opening its maw to swallow the small morsel whole. This is not how you thought your time as champion would end; being eaten by a snake girl was very low on your list of ways to die.[if ((player.cor > 75))]  The thought somehow makes your [$ desc('cock', biggestCockIndex())] throb even more.[/if]

You close your eyes and ready yourself to meet your fate. Instead, you feel the hand of the [$ todo("gorgonOrNaga")] at your crotch, sliding your [armor] down to give her better access to your [$ desc('cock', biggestCockIndex())]. A gasp of surprise escapes you as the [$ todo("gorgonOrNaga")] grabs ahold of your [$ desc('cock', biggestCockIndex())] and starts to stroke it, licking at the [cockhead] with her serpentine tongue. You moan as she quickens her pace, causing a wave of heat to rise through your shaft.

[if ((cockArea(biggestCockIndex()) <= monster_vaginalCapacity()))]She stops suddenly, and you look at her, a pleading look in your eyes despite yourself. The [$ todo("gorgonOrNaga")] isn't done with you yet, and she makes this known by opening up the scaly slit at her crotch to reveal her moist cunt. She rubs the opening on to the [cockhead] of your [$ desc('cock', biggestCockIndex())], teasing your throbbing member before slowly sliding it in. She carefully lowers herself onto you, swallowing up the first few inches of your [$ desc('cock', biggestCockIndex())]. Her hips slide back, before bringing them back down and sliding more of your cock into her. She continues to gently swallow more of you inside of her, the folds of her love canal massaging you with each progressive thrust. Finally, there is no more of you that she can push into her, her stomach presses against you in an attempt to try to bring more of you inside her.

You feel the hands of the snake woman firmly grab your shoulders and watch as she pulls away from you, shouting with pleasure as she thrusts herself down on the full length of your shaft. Unable to move or do anything to help her, you watch helplessly as she manipulates your body, her slick netherlips completely enveloping your [$ desc('cock', biggestCockIndex())].  Again and again she thrusts her hips onto your [$ desc('cock', biggestCockIndex())], her pussy squeezing you almost as tightly as her tail. She continues to impale herself on your [$ desc('cock', biggestCockIndex())], her thrusts becoming more intense by the moment. Finally, she gives one last squeeze and tilts her head back with a yell. Unable to hold back, her tight walls begin to convulse, squeezing your [$ desc('cock', biggestCockIndex())] tighter than ever before. You can feel a pressure welling up inside as her soaking pussy attempts to milk your [$ desc('cock', biggestCockIndex())] of its tasty seed. You try to hold back, but it's no use. As she continues to pump at your [$ desc('cock', biggestCockIndex())], a torrent of warm, sticky cum [if ((cumQ() < 250))]pours[else][if ((cumQ() < 1000))]spurts[else]erupts[/if][/if] into her body. She [if ((cumQ() < 250))]moans and pants[else][if ((cumQ() < 1000))]squeals with joy[else]screams in delight[/if][/if] as your hot, gooey sperm [if ((cumQ() < 250))]coats her womb.[else][if ((cumQ() < 1000))]completely fills her.[else]absolutely engorges her, with the excess spurting out in torrents from her pussy.[/if][/if][do fx sexReward("vaginalFluids", "Dick")][else]As she continues to stroke your [$ desc('cock', biggestCockIndex())], her nimble fingers doing their best to wrap around your prodigious girth, she moves her head in closer to wrap her lips around the tip of your [$ desc('cock', biggestCockIndex())]. She begins to gently suck at the head of your [$ desc('cock', biggestCockIndex())], her thin, reptilian tongue dancing across the slick surface. [if (hasBalls())]She shifts one of her hands down from your [$ desc('cock', biggestCockIndex())], to your [balls], cupping them in her slick palm.  [/if]As her tongue continues to slide across the [cockhead] of your [$ desc('cock', biggestCockIndex())], her slender tongue wanders ever so closely to the center. You feel a strange sensation as her tongue wanders inside the hole at the tip of your [$ desc('cock', biggestCockIndex())], just barely tickling the inside. You try to pull away, but her tail binds you too tightly to move much. The [$ todo("gorgonOrNaga")] notices your reaction and begins to exploit it as much as she can. She begins to force the rest of her tongue inside of your urethra, her forked tip tickling you from the inside as she pushes deeper. The [$ todo("gorgonOrNaga")], now that her tongue is completely buried inside your [$ desc('cock', biggestCockIndex())], turns her attentions to the actual shaft, attempting to sandwich it between her modest [if (todo("isGorgon"))]D[else]C[/if]-cup breasts. She begins to stroke them up and down along your [$ desc('cock', biggestCockIndex())], sucking at the [cockhead] and tickling your urethra at the same time.

As violated as you are at the moment, you cannot deny the wonderful sensation the [$ todo("gorgonOrNaga")] is creating, and after only a short time of being subjected to this bizarre act do you feel that familiar pressure building up inside your groin. It is only moments before your sticky seed begins to flow forth into her mouth. [if ((cumQ() < 250))]The [$ todo("gorgonOrNaga")] manages to hold the warm cum within her mouth, only causing her cheeks to bulge a little.[else][if ((cumQ() < 1000))]The [$ todo("gorgonOrNaga")]'s cheeks balloon as her mouth is filled with your hot, gooey sperm, forced to swallow some of it as her cheeks reach their full capacity.[else]Hot semen blasts from the [$ todo("gorgonOrNaga")]'s nose as her mouth is completely filled in seconds. Much of your warm cum is forced down her throat and into her stomach, causing it to distend slightly within her thin frame.[/if][/if]  The [$ todo("gorgonOrNaga")] pulls away, her tongue slowly sliding from your [$ desc('cock', biggestCockIndex())] and dripping with cum, allowing the last few drops of cum to splash across her face and breasts. Her cheeks are still full of seed and  as she moves in closer, you wonder what she has planned. She grabs your shoulders with her still-slick hands, and leans in all the way for a final, passionate kiss. As your lips are pushed apart by her own, you feel a large amount of your still-warm sperm enter your mouth. You try to resist, but she begins to massage your throat, forcing you to swallow it all.

[if (status.MeanToNaga)]As you gulp down a mouthful of your own seed, you notice something strange about it. The taste, there is something about it, it tastes almost like... POISON! You gag, but it's too late. The [$ todo("gorgonOrNaga")] pulls away, wiping the last drips of cum from the corner of her mouth, and smiles mischievously as your vision begins to fade. The last thing you see is her face, with a look of complete satisfaction stretched across it.  With that last vision, the poison takes its effect, and you pass into unconsciousness.[else]You end up enjoying the whole thing. She then gets back up and leave you there, not without looking back. You stay there, lying on the sand for a few moments before you doze off in a nap.  After you wake, you finally decide to head back to your camp.[/if][do fx sexReward("saliva", "Dick")][/if][else][if ((hasVagina() && (!(todo("sceneHunter.uniHerms")) || (roll("naga_scene.naga_fucksjoooooo#32:2", 2) == 0))))][if ((player.lust >= maxOverLust()))]You fall to your knees, your body shaking with desire.

[else]You fall to your knees, your battered body unable to hold itself up any longer.

[/if]The [$ todo("gorgonOrNaga")] slowly approaches you with a smile of delight, devouring you with her eyes like the helpless morsel you are. When she's close enough, she slides her tail under you and brings you closer to her. As she hisses in your ear, a chill goes down your spine: you don't understand a word she is saying, but you can tell just by the variations that this lovely lady won't be going easy on you, [if ((player.cor > 50))]and the sheer thought of it is making you wet already.  [else]and while you know you probably won't like it, your [vag] says otherwise.  [/if]Now astride the base of her tail and facing towards her, your eyes are drawn to the place on her scaly pelvis where a vagina should be. With one hand the [$ todo("gorgonOrNaga")] begins gently caressing her nether regions, which begin to swell in her excitement into the outlines of a recognizable reptilian vulva. Her expectations are perfectly clear [if ((player.lust >= maxOverLust()))]and you can feel the need to have sex with her burn inside you. You quickly strip yourself of your [armor] and throw yourself on her awaiting pussy.[else]and you're too weak to resist anyway; you might as well just comply. You attempt to remove your [armor] before the [$ todo("gorgonOrNaga")] grabs you in pity and decides to help you with it. Now naked,  she lays you down on her tail and you let her guide you to her awaiting pussy.[/if]  Without any further complaints, you pull her lips apart and start licking. The creature lets out a sigh of pleasure as you move your tongue around the outside of her netherlips.

Slowly you move your tongue around her folds, hearing her soft moans of arousal. Bringing your lips to the bottom of her slit, you gently kiss at it, carefully working your way up to the top. You pause a moment once at the top to plant a gentle kiss on her love button and feel her twitch slightly before you make your way back down to her glistening cunt and lick at the moisture, savoring its taste.

You continue your loving assault on her love canal as the [$ todo("gorgonOrNaga")]'s moans gradually become louder. Her hands make their way to your head, and she curls her fingers through your [hair] to get a better grip on your head as you bring your mouth up to her pleasure buzzer. You give one final, slow lick up the length of her pussy and twirl your tongue around her now engorged clit. The [$ todo("gorgonOrNaga")] involuntarily bucks her hips into your face as you start to suck on her pleasure buzzer. As you continue to play with her clit, she begins to lose control, grinding her soaking pussy against your face, and vice-versa. She forces herself onto you so hard, it becomes hard to breathe, and the warm juices of her excited love-slit coat your face. [if ((player.cor > 80))]You attempt to bite at her clit, in an attempt to have her let off a bit, but instead of causing her to pull away, it drives her over the edge, sending her into a crushing climax. She squeals, and her hips begin to buck with more ferocity than ever before. Her warm reptilian love juices fill your mouth and splash across your face and upper body, and she hisses something, which you can only assume is encouragement.[else]You attempt to pull away from her hot snatch, pulling your mouth from her swollen clit. She overpowers you, pulling your face back down upon her lovebuzzer. The feeling of your warm, wet lips as they rub against her clit is apparently just enough for her as it pushes her past her limit, sending her into a passionate orgasm.[/if]  You finally pull away from her as her body is wracked with powerful contractions, wiping the excess ladycum from your face.

After the [$ todo("gorgonOrNaga")] manages to calm herself, her breathing becoming regular and her muscles loosening up, she smiles a genuine grin and hisses something to you. She leans in close, her head only inches from yours and suddenly shifts her tone, adopting a much more seductive one. She pulls you into an upright position, facing her. Your wet pussy rubs against her tail's scaly skin as she moves her own body closer to yours. She wraps the end of her tail around, so that it stands erect between the two of you. The [$ todo("gorgonOrNaga")] hisses something at you, and, realizing that you don't understand a word she says, begins to demonstrate what she means. She leans in close to her tail, and begins to run her thin tongue along its length, as far as she can. Understanding what she means, you join her, your own tongue running across her smooth, scaly tail tip.

[if ((player.cor > 50))]You close your eyes, and imagine that the tail is just another big cock to be sucked. You begin to suck at the tip, as well as run your tongue up and down along its length.  [else]You do your best to follow the [$ todo("gorgonOrNaga")]'s example, but you are not sure why she is doing it.  [/if]Eventually, it appears that the [$ todo("gorgonOrNaga")] is satisfied, and she stops, nudging you to do so as well.

Then the [$ todo("gorgonOrNaga")] lies flat on the sandy ground, pulling your body down onto on hers, face up, with your head resting between her soft breasts. She reaches around your body, placing her hands on your own [breasts] gently holding you in place as her tail moves closer to your [vag]. As she begins to rub her presently-slick tail against your slit, the scaly tip brushes your [clit] and you moan with passion in response.  There is no holding it back; this feeling is one of the best you have experienced. Her tail continues to flick and rub your [clit] as you begin to buck your hips gently. The [$ todo("gorgonOrNaga")] pokes and rubs at your [clit] for some time, eventually driving you to the first of many coming orgasms. After your breath has become even again, and your muscles have become relaxed, the [$ todo("gorgonOrNaga")] resumes her advances. She begins to rub the tip of her tail up and down along your [vag], and you finally understand her intentions.

As the tail begins to penetrate you, you cannot help but let out another passionate moan. The scaly skin rubs at your tender vaginal walls like nothing else you have experienced, and the feeling begins to drive you mad with pleasure. It only takes a few minutes of this gentle tail-fucking to drive you to another climax. This time, however, the [$ todo("gorgonOrNaga")] doesn't wait for your recovery. Instead, she responds by plunging deeper, forcing her ever-thickening tail further into your [vag]. As she stuffs more and more of her scaly tail inside you, her hands begin to work on your [breasts], gently caressing and massaging them.[if (hasFuckableNipples())]  As her hands rub across your [breasts], the [$ todo("gorgonOrNaga")] takes notice of the size of your nipples. She begins to press on them with her fingers, and, to her surprise, her fingers begin to disappear inside your breasts. It doesn't take her long to figure it out, and before you know it she is finger-fucking both your [nipple] in sync with the thrusts of her tail.[/if][if ((biggestLactation() > 1))]  Your warm milk is leaking from your [nipple] the entire time, coating your [skin.type] and soaking her hands. At one point, she withdraws a hand and licks the milk from it. You can only assume that she liked it, as she begins to focus even more on your breasts.[/if]

The [$ todo("gorgonOrNaga")] lifts you from her body with her tail, placing you onto the warm sand where she had been laying. She moves her own body above yours, her tail buried deep inside your [vag] the entire time. She holds you in place with one hand, her other hand moving to resume playing with your [breasts]. She moves her head in, her hot breath washing over your other breast, and looks up into your eyes for a moment. She smiles, giggles, and then wraps her mouth around your [nipple], letting her slender tongue tickle your sensitive skin there.[if (hasFuckableNipples())]It isn't long before she decides to take it one step further, pushing her tongue inside your [nipple] and wriggling it around inside. Meanwhile, her other hand begins to work its way into your other [nipple], finger-fucking it for all it's worth.[/if][if ((biggestLactation() > 1))]  As her mouth sucks at and plays with your [nipple], your warm, sweet milk begins to flow forth once again, filling her mouth with your delectable cream. Her hand is also absolutely covered by it, and the excess drips down to the dry sand below, absorbed in seconds by the thirsty earth.[/if]

All this time, her tail has been working its way slowly inside you, stretching you farther with every thrust. As you open your mouth to let out another passionate wail, she moves in, pushing her lips over yours and kissing you passionately[if ((biggestLactation() > 1))], sharing with you some of your delicious milk[/if].[if (!(canGetPregnant()))]  As you finally reach your next climax, the [$ todo("gorgonOrNaga")] pokes her tongue a little bit deeper inside your mouth, reaching to the back of your throat.[if (status.MeanToNaga)]  Down this slippery rope, she drops only a few drops of her potent poison, which completely bypass your gag reflex and drop straight down your throat. You hardly notice, too busy bucking your hips against the massive tail buried within your [vag]. It's only as your vision fades that you realize that the [$ todo("gorgonOrNaga")] has done something. She pulls away from you and hisses something into your ear. The last thing you can make out is the [$ todo("gorgonOrNaga")] giggling as she continues to play with your breasts before your vision clouds over and your head is filled with fuzzy feelings. You black out, now nothing more than a fuckdoll for the [$ todo("gorgonOrNaga")] to explore. She has her fun with your limp body, and eventually leaves you there, lying on the warm sand, your [vag] horribly abused by the [$ todo("gorgonOrNaga")]'s thick tail, and dripping with your own juices.[else]  She tickles the back of your throat with her tongue, massaging your [breasts] with her hands and thrusting her tail in and out of your [vag]. Eventually, even she gets tired and with a pop, she pulls her massive tail from your [vag], raising the tip to her mouth and sucking on it, savoring your juices. She slides off of you, laying on the sand next to you. Exhausted, it is not long before she is asleep, a big smile on her face and a finger in her snatch. You decide to rest as well, collapsing beside her. There's no way you could make it back to camp in this condition. As you doze off, her warm, scaly body gently wraps around your own, pulling you close. When you eventually wake up, the [$ todo("gorgonOrNaga")] is nowhere to be seen, so you simply return to camp, still somewhat tired, but rather happy.[/if][else]  As the tip of her tail finally comes to rest against your cervix, you find yourselfsuccumbing to another orgasm, your wails of pleasure encouraging the [$ todo("gorgonOrNaga")] to continue. As you begin to calm down again, you believe that this is the deepest the [$ todo("gorgonOrNaga")] will go. Then, as she reaches her hand to grab your other shoulder, you realize she still has plans. Her tail begins to bash itself against your cervix, the tip searching for the weak point. Her hands hold you steady, as her thrusts begin to increase in intensity, sometimes even shaking your entire body. It is not long into this rough tail-fuck that you find yourself on the verge of orgasm yet again, as the scaly surface of her tail rubs across the soft flesh of your [vag].  The [$ todo("gorgonOrNaga")] grits her teeth, and, with one last, powerful thrust, forces her tail inside your womb, forcing her way through your cervix. She manages to stuff enough tail inside you to cause a visible bulge in your stomach. This combination of sensations is enough to send your head spinning and as your climax reaches its peak, you feel your mind begin to weaken, your vision fading. The last thing you see is the [$ todo("gorgonOrNaga")]'s smiling face, her cheeks flushed and her eyes full of passion.[/if][do fx sexReward("Default", "Default")]  [do fx cuntChange(40, true)][else][if ((player.lust >= maxOverLust()))]You fall to your knees, your body shaking with desire.

[else]You fall to your knees, your battered body unable to hold itself up any longer.

[/if]A grin stretches across the [$ todo("gorgonOrNaga")]'s face as she slithers over to your collapsed form. She coils her tail tightly around your prone form, squeezing hard enough to make it difficult to breathe.[if ((gender() == 0))] She brings her hand down to the crotch of your [armor] and a look of confusion crosses her face before she realizes that there is nothing down there.

After a moment of chuckling, the [$ todo("gorgonOrNaga")][else]The [$ todo("gorgonOrNaga")][/if] brings your face down to a scaly covering at her crotch and opens it to reveal her awaiting netherlips. [if ((player.cor < 50))]You try to turn your head away, but she forcefully shoves it down into her soft folds.  [else]You eagerly bring your mouth to her glistening pussy. [/if]You start to work your tongue around her awaiting clit, the [$ todo("gorgonOrNaga")] moaning at the pleasure. You continue your assault on her pleasure button as her pussy begins to glisten with moisture. You move your tongue to her soft netherlips, licking softly at the moisture that coats them, enjoying the moans of pleasure that erupt from the [$ todo("gorgonOrNaga")]. The [$ todo("gorgonOrNaga")]'s hips start to twitch as you bring your tongue up the length of her glistening slit, stopping at the top to suck gently at her clit.

Her tail starts to squeeze you even tighter, and you start having trouble breathing, causing you to pull your head back. The [$ todo("gorgonOrNaga")] looks down at you, begging you to continue until she realizes what she was doing all along. Slowly, she unwraps you, giving you some time to catch your breath before finishing the job.

You bring your mouth back to her awaiting hole and redouble your efforts. You can feel that she is nearing her peak as you continue to lick at her pussy. With a final shudder the [$ todo("gorgonOrNaga")] climaxes, squeezing you firmly against her, coating your chin and nose with her thick honey. As the [$ todo("gorgonOrNaga")] relaxes her grip you slide out from her loosened tail coils.  Exhausted, you lose consciousness, but when you awake, you grab your things and leave the moistened sands behind.[do fx sexReward("vaginalFluids", "Lips")][/if][/if][/if][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.naga_rape_choice"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: [{"label": "Sex (Male)", "goto": "naga_scene.victory_male", "if": "(!((player.lust < 33))) && (((!(isTaur()) && hasCock()) && (player.cor < (66 + player.corruptionTolerance))))"}, {"label": "Rough (Male)", "goto": "naga_scene.victory_male_rough", "if": "(!((player.lust < 33))) && (((!(isTaur()) && hasCock()) && (player.cor >= (66 - player.corruptionTolerance))))"}, {"label": "Taur (Male)", "goto": "naga_scene.victory_male_taur", "if": "(!((player.lust < 33))) && ((isTaur() && hasCock()))"}, {"label": "Sex (Female)", "goto": "naga_scene.victory_female", "if": "(!((player.lust < 33))) && (((!(isTaur()) && hasVagina()) && (player.cor < (66 + player.corruptionTolerance))))"}, {"label": "Rough (Female)", "goto": "naga_scene.victory_female_rough", "if": "(!((player.lust < 33))) && (((!(isTaur()) && hasVagina()) && (player.cor >= (66 - player.corruptionTolerance))))"}, {"label": "Taur (Female)", "goto": "naga_scene.victory_female_taur", "if": "(!((player.lust < 33))) && ((isTaur() && hasVagina()))"}, {"label": "Sex", "goto": "naga_scene.victory_gless", "if": "((!((player.lust < 33))) && ((gender() == 0))) && ((!(isTaur()) && (player.cor < (66 + player.corruptionTolerance))))"}, {"label": "Rough", "goto": "naga_scene.victory_gless_rough", "if": "((!((player.lust < 33))) && ((gender() == 0))) && ((!(isTaur()) && (player.cor >= (66 - player.corruptionTolerance))))"}, {"label": "Taur Sex", "goto": "naga_scene.victory_gless_taur", "if": "((!((player.lust < 33))) && ((gender() == 0))) && (isTaur())"}, {"label": "Scissor", "goto": "naga_scene.victory_gless", "if": "((!((player.lust < 33))) && !((gender() == 0))) && (((!(isTaur()) && (player.cor < (66 + player.corruptionTolerance))) && (hasVagina() || (gender() == 0))))"}, {"label": "Rough (Lick)", "goto": "naga_scene.victory_gless_rough", "if": "((!((player.lust < 33))) && !((gender() == 0))) && ((!(isTaur()) && (player.cor >= (66 - player.corruptionTolerance))))"}, {"label": "Taur (Lick)", "goto": "naga_scene.victory_gless_taur", "if": "((!((player.lust < 33))) && !((gender() == 0))) && (isTaur())"}, {"label": "Lay Eggs (D)", "goto": "naga_scene.egg_up_a_naga_spider_like", "if": "(!((player.lust < 33))) && (todo(\"player.canOvipositSpider()\"))"}, {"label": "Lay Eggs (B)", "goto": "naga_scene.bee_posit_a_naga_please", "if": "(!((player.lust < 33))) && (canOvipositBee())"}, {"label": "Gooey Rape", "goto": "naga_scene.goo_naga_rape", "if": "(!((player.lust < 33))) && (isGoo())"}, {"label": "Leave", "goto": "@camp", "if": "(!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:844"
todo: 3
---
[if ((monster.hp < 1))]You've defeated the [$ todo("gorgonOrNaga")]!  [else]The [$ todo("gorgonOrNaga")] writhes in the sand, masturbating feverishly!  She's completely forgotten about fighting you.  [/if][if ((player.lust < 33))]You aren't aroused enough to fuck her.[do goto @camp][else]Your body aches for further satisfaction - do you rape the snake woman?[/if]

<<<SCENE>>>
---
id: "naga_scene.naga_rape_choice2"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:884"
todo: 0
---
[if ((monster.hp < 1))]You've defeated the naga!  [else]The naga writhes in the sand, masturbating feverishly!  She's completely forgotten about fighting you.  [/if]When you think over the course of actions to take, her body, or rather the purple lines on her body, starts to glow more and more until it blinds you.  After the light subsides, she's gone.  **Rape scenes can be re-enabled in SceneHunter menu.**[do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.naga_player_constrict"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "@ext:SceneLib.combat.combatMenu", "if": "(((player.fatigue + todo(\"combat.physicalCost(10)\")) > todo(\"player.maxOverFatigue()\")))"}, {"label": "Next", "goto": "@ext:SceneLib.combat.combatMenu", "if": "(((!(((player.fatigue + todo(\"combat.physicalCost(10)\")) > todo(\"player.maxOverFatigue()\")))) && !(todo(\"monster.plural\"))) && ((monster.name == \"pod\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:892"
todo: 9
---
[do flag LAST_ATTACK_TYPE = 4][if (((player.fatigue + todo("combat.physicalCost(10)")) > todo("player.maxOverFatigue()")))]You just don't have the energy to wrap yourself so tightly around someone right now...[else][if (todo("monster.plural"))][if (monster.status.Dig)]You begin to dig up toward [themonster], but with multiple enemies, wrapping one up would leave you completely open to attack.  You halt your progression and dig back down before you expose yourself to danger.

[do goto @ext:SceneLib.combat.enemyAIImpl][else]You launch yourself at [themonster], but with multiple enemies, wrapping one up would leave you completely open to attack.  You hastily slither backwards before you expose yourself to danger.

[do goto @ext:SceneLib.combat.enemyAIImpl][/if][else][if ((monster.name == "pod"))]You can't constrict something you're trapped inside of![else][do fx fatigue(10, todo("USEFATG_PHYSICAL"))][if (todo("combat.checkConcentration('', true)"))][else][if (monster.status.Dig)][if ((roll("naga_scene.naga_player_constrict#7:0", (player.spe + 80)) > todo("monster.spe")))][if ((monster.name == "demons"))]You feel for the crowd above you for a moment, wondering which of their number you should wrap up. Your sense an isolated demon amongst the crowd. You quickly dig your way up and underneath the demon crowd as it closes in around you and, as you break out of the ground, launch yourself towards your chosen prey. You grab him out of the sea of monsters, wrap your long snake tail around his form and squeeze tightly, grinning as you hear his roars of pleasure turn to cries of distress.[else]You quickly dig your way up and underneath your opponent and, as you break out of the ground, launch yourself at [themonster] and wrap yourself around [monster him]. You squeeze [monster him] tightly and hear [monster him] cry out in pain.[/if][else]You quickly dig your way up and underneath your opponent and, as you break out of the ground, launch yourself at your opponent and attempt to wrap yourself around [monster him]. Before you can even get close enough, [themonster] jumps out of the way, causing you to fall flat on your face. You quickly pick yourself up and jump back. [do fx takePhysDamage(5, true)][if ((player.hp <= todo("player.minHP()")))][do goto @ext:SceneLib.combat.endHpLoss][/if][/if][else][if ((roll("naga_scene.naga_player_constrict#9:1", (player.spe + 40)) > todo("monster.spe")))][if ((monster.name == "demons"))]You look at the crowd for a moment, wondering which of their number you should wrap up. Your glance lands upon a random demon amongst the crowd. You quickly slither through the demon crowd as it closes in around you and launch yourself towards your chosen prey. You grab him out of the sea of monsters, wrap your long snake tail around his form and squeeze tightly, grinning as you hear his roars of pleasure turn to cries of distress.[else]You launch yourself at [themonster] and wrap yourself around [monster him]. You squeeze [monster him] tightly and hear [monster him] cry out in pain.[/if][else]You launch yourself at your opponent and attempt to wrap yourself around [monster him]. Before you can even get close enough, [themonster] jumps out of the way, causing you to fall flat on your face. You quickly pick yourself up and jump back. [do fx takePhysDamage(5, true)][if ((player.hp <= todo("player.minHP()")))][do goto @ext:SceneLib.combat.endHpLoss][/if][/if][/if]

[do goto @ext:SceneLib.combat.enemyAIImpl][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "naga_scene.naga_squeeze"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: [{"label": "Next", "goto": "@ext:SceneLib.combat.combatMenu", "if": "(((player.fatigue + todo(\"combat.physicalCost(20)\")) > todo(\"player.maxOverFatigue()\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:979"
todo: 10
---
[if (((player.fatigue + todo("combat.physicalCost(20)")) > todo("player.maxOverFatigue()")))]You are too tired to squeeze the  [monster name].[else]Your coils wrap tighter around your prey, leaving [monster him] short of breath. You can feel it in your tail as [monster his] struggles are briefly intensified. [do goto @ext:SceneLib.combat.doDamage][do fx fatigue(20, todo("USEFATG_PHYSICAL"))][if ((monster.hp <= 0))]You can feel [themonster]'s life signs beginning to fade, and before you crush all the life from [monster him], you let go, dropping [monster him] to the floor, unconscious but alive.  In no time, [monster his]'s eyelids begin fluttering, and you've no doubt they'll regain consciousness soon.  [if ((monster.name == "demons"))]The others quickly back off, terrified at the idea of what you might do to them.[/if]

[do goto @ext:SceneLib.combat.endHpVictory][else]

[do goto @ext:SceneLib.combat.enemyAIImpl][/if][/if]

<<<SCENE>>>
---
id: "naga_scene.naga_tease"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:1017"
todo: 16
---
[if (((monster.status.NagaVenom || (todo("monster.gender") == 0)) || (monster.lustVuln == 0)))][if (monster.status.NagaVenom)]You attempt to stimulate [themonster] by rubbing [monster his] nether regions, but [monster he] seems too affected by your poison to react.

[/if][if ((todo("monster.gender") == 0))]You look over [themonster], but can't figure out how to tease such an unusual foe.

[/if][if ((monster.lustVuln == 0))]You attempt to stimulate [themonster] by rubbing [monster his] nether regions, but it has no effect!  Your foe clearly does not experience lust in the same way as you.

[/if][else][if ((monster.name == "demons"))]As you stimulate one of their brethren, the other demons can't help but to feel more aroused by this sight, all wishing to touch and feel the contact of your smooth, scaly body.[else][if ((monster.name == "slime"))]You attempt to stimulate the slime despite its lack of any sex organs. Somehow, it works![else][if ((todo("monster.gender") == 1))]Your nimble tail begins to gently stroke his [monster cockshort], and you can see it on his face as he tries to hold back the fact that it feels good.[/if][if ((todo("monster.gender") == 2))]Your nimble tail manages to work its way between her legs, grinding your tail's scaly skin against her clit. She appears to enjoy it, but it is obvious she is trying to hide it from you.[/if][if ((todo("monster.gender") == 3))]Your nimble tail manages to work its way between [monster his] legs, gaining access to both sets of genitals. As your rough, scaly skin rubs past [monster his] clit, your tail gently begins to stroke [monster his] cock. The repressed expression on [monster his] face betrays [monster his] own enjoyment of this kind of treatment.[/if][/if][/if][if ((roll("naga_scene.naga_tease#7:0", 100) <= (((((((((70 + (player.teaseLevel * 2)) + 10) + 10) + 10) + 10) + 10) + 2) + 10) + 2)))] **Critical!**[do goto @ext:SceneLib.combat.teaseXP][else][do goto @ext:SceneLib.combat.teaseXP]
[Themonster] seems unimpressed.[/if]

[if ((monster.lust >= todo("monster.maxOverLust()")))][do goto @ext:SceneLib.combat.endLustVictory][else][do goto @ext:SceneLib.combat.enemyAIImpl][/if][/if]

<<<SCENE>>>
---
id: "naga_scene.naga_leggo_my_eggo"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:1119"
todo: 0
---
You release [themonster] from [monster his] bonds, and [monster he] drops to the ground, catching [monster his] breath before [monster he] stands back up, apparently prepared to fight some more.

[do goto @ext:SceneLib.combat.enemyAIImpl]

<<<SCENE>>>
---
id: "naga_scene.egg_up_a_naga_spider_like"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:1128"
todo: 5
---
As the shiny-scaled girl collapses against the sand, you scramble forward, panting not so much with the exertion of the fight as with lust and excitement.  Surely a creature as large as her has enough room to fit all your eggs?  You feel so full, and it's been so long since you last had release.

The [$ todo("gorgonOrNaga")] raises herself onto her elbows as you bear down on her, making a half-assed attempt at a rebellious glare.  When she meets your lust-mad stare, her eyes go wide, and she struggles backwards, frantically trying to get out from under you.

You're having none of that.  With your ovipositor already beginning to swing loose beneath you, your patience for your prey's shenanigans is nonexistent.  Catching her tanned shoulders with your hands, you push her down and pin her upper torso in place, though her massive tail continues to writhe beneath you.  Keeping one hand on the snake-woman's shoulder, you pat her down hastily, your fingers trailing across her stomach and hips in search of her slit.

Just below where her human skin fades into scales, you uncover the [$ todo("gorgonOrNaga")]'s slick hole.  Your breath quickens again as you try to line yourself up with it, your dripping egg-tube smearing its viridian lube across her scaly underside.  You manage to slip a few inches in, but she hasn't ceased her squirming, even for a moment.

With nothing around you but sand for miles, there isn't anything to anchor her to while you tend to the matter of your burgeoning spider half.  Instead, you shuffle your chitinous legs into the sand beneath the two of you before curling them in and up, effectively pinning yourself to the [$ todo("gorgonOrNaga")] and driving your ovipositor the rest of the way in.

The tight sensation of the snake-lady's pussy wrapped around your egg-chute drives you even further into lust, and as your spidery limbs clasp her lower half tighter you throw your arms recklessly around her shoulders, smooshing her breasts into your [chest] as you lock lips and curl your tongue around hers.

Her squirming slows, and she begins to moan around your invading tongue, but you don't even notice, jackhammering your pole into her over and over, barely remembering to breathe as you rut against her.  You're all but whimpering into her mouth, clasping her against you in your frenzied attempt to relieve yourself.

Finally, muscles deep in your spider half seize and clench, and you shove her back against the sand as you arch your own, saliva dripping from both your mouths.  Your eggs flood through your ovipositor, the [$ todo("gorgonOrNaga")]'s stomach inflating near instantly with the weight of your unborn brood.  Her vagina clenches around your shaft in orgasm, dribbling femspunk around your swollen egg-chute.

Above her, you groan in complete satisfaction, eyes rolling back as you find release[if ((gender() > 0))], [if (hasCock())]jizz[/if][if ((gender() == 3))] and [/if][if (hasVagina())]femcum[/if] raining down on the prone [$ todo("gorgonOrNaga")][/if].  You crumple into a heap on top of your reptilian lover, unconscious before you hit the sand.  Her eyes drift closed as well, as she coils around you, settling in for a well-deserved rest.

A while later, you awaken alone in the desert sand.  Getting your shaky legs under you and stifling a yawn, you head back to camp.  You should come to the  desert more often.[do fx dumpEggs()][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "naga_scene.bee_posit_a_naga_please"
npc: "naga_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/NagaScene.as:1160"
todo: 15
---
You advance on the snake-woman before you with barely-concealed lust, a gradual trickle of your fluid drooling from the ovipositor slit behind you.  She recoils away in fear of your alien appearance, but in her current state she's unfit to put up more than a token resistance.  You round on her and help her up into a tender embrace, looking into her eyes as if to say, "*It's okay, this won't hurt.*"  She doesn't understand the words, but her searching, reptilian eyes slowly lose their fire at your reassuring gaze.

Gingerly, you caress her sinuous, scaled body, exploring the curvy flow of muscle as scales down to the slight, almost imperceptible flare of her humanoid waist.  She squirms against you, her tail lashing in the sands to either side, thumping anxiously.  Soon, your curious fingers find her soft opening, hidden amongst the scales, and as you press inside, you find a second set of wet lips along with a harder, pill-shaped organ that can only be a clit.  The woman's fanged mouth parts in a wordless expression of pleasure, and as you have her distracted, you let your stinger slide through the scales on her underbelly.

The [$ todo("gorgonOrNaga")] winces, giving you a look of extreme betrayal while your venom pours through her defenses unhindered.  You study her face while your stinger works its magic.  The furrows in her eyebrows slowly relax and the [$ todo("gorgonOrNaga")]'s lips part, allowing her to pant.  Gradually, her skin flushes red with unrepentant lust, and as you empty the last of your stinger's reservoir into her vulnerable form, you take great pleasure in fingering her increasingly lubricated pussy.  The scales around her crotch-slit are so wet that they appear to be polished with oil, a shining stain of lust that spreads with each passing moment.  She's ready.

You press your fingers in to get a feel for your future incubator's readiness, and to your satisfaction, she's practically gushing.  Her sizable box squishes with wetness as you tease the lips, then stuff four fingers inside.  The sloppy hole easily takes most of your hand, and encouraged by the progress, you push deeper, burrowing your arm to the elbow.  Clutching feebly around your shoulder, the snake woman hangs on to you for dear life, her pussy gushing and weakly squirting around your elbow as you plumb her depths.  Her serpentine cunt seems to go on forever, which is perfect for your purposes.  You unceremoniously remove your arm and smile at the [$ todo("gorgonOrNaga")]'s fresh contortions of pleasure.

Wavering back and forth like a leaf in a storm, the [$ todo("gorgonOrNaga")] seems besieged by her own lust, barely able to support herself.  Your ovipositor slides out of its internal compartment, drooling sweet amber slime behind you at the sight.  Utterly beholden to your lusts, you pounce on the [$ todo("gorgonOrNaga")] and bear her to the ground with gentleness reminiscent of a drunken moose. She goes over like a house of cards, flat on her back with you atop her.  For all your lack of grace, you positioned her such that your egg-filled prong is hovering just above her entrance, soaking the snake-woman's exterior entrance with a thick flow of honey.

You gently lower your insectoid abdomen until your egg-tube parts the [$ todo("gorgonOrNaga")]'s lips, then with a gentle push, you begin to slide it in.  Her entrance is surprisingly snug for something that could handle your whole arm, and you take your time pushing inside of it, not nestling your bug-butt's exoskeleton against her until you've taken the time to fully enjoy the penetration.  Once your organ has been sent home, your drugged-up partner surprises you by grabbing your head and pulling you into a kiss, her fangs pressing dangerously against your lips.[if ((player.cor < 33))]

With nothing to do but enjoy the tender moment,[else][if ((player.cor < 66))]

Figuring you may as well enjoy the extra stimulation,[else]

Reluctantly kissing her back, if only because it makes your egg-spout throb,[/if][/if] you relax against her, two bodies twined into one passionate shape.  The [$ todo("gorgonOrNaga")]'s tail circles one of your [legs] and your abdomen affectionately, and your ovipositor suddenly thickens, stretched a bit wider at the base as your first egg drops into the chute.  The scaly seductress wiggles a little at this, but her sultry gaze leaves no doubt as to her enjoyment of it.  You flex muscles you don't truly understand and force another egg in behind the first... and a third... and a fourth.

POP!  The first egg exits your tubular psuedo-wang with a gush of honey to lubricate its passage, and like magic, it wicks away into the [$ todo("gorgonOrNaga")]'s body, beyond your feeling.  The snake's eyelashes flutter crazily, and her fingernails dig into your [$ todo("player.skinFurScales()")] brutally hard.  You find it difficult to notice any pain from it though; any discomfort is easily blunted by the pleasure of thick eggs sliding through your organ.  There really is no way to compare it to anything else - you have a tight cunt wrapped around your shaft, like a cock, but you also have hard objects sliding through your interior passage, like a vagina.  You can feel all of this along with the gentle stretching of your tube as each round orb squeezes out, accompanied by spurts of honey.  The alternately building and releasing tension repeats over and over, like a half-dozen tiny orgasms.  It is divine.

Your body, reacting to the mounting pleasure, begins to squeeze and push your remaining eggs out rapid fire.  The muscles you flexed to start the action seem entirely out of your control now, contracting crazily to fill your tube with heavy thickness.  Pressure builds up, and you try to relax, but you wind up arching your back and groping the [$ todo("gorgonOrNaga")]'s tits, crying out with orgasmic bliss.  Your prong twists and wiggles inside your partner, and then, with a triumphant pulsation, it opens wide, spraying out a string of eggs and honey with such rapidity that your eyes roll back and your [hips] begin to shake.  Splort, squish, splort!  Over and over, your body squirts eggs into the equally orgasming [$ todo("gorgonOrNaga")], sliding the eggs home into her roomy womb.[if (hasCock())]  [EachCock] erupts to splatter her with white[/if][if ((hasCock() && hasVagina()))] and y[else][if (hasVagina())]  Y[/if][/if][if (hasVagina())]our [vagina] [if ((wetness() < 3))]drools[else][if ((wetness() < 5))]gushes[else]splatters[/if][/if] clear femcum over the [$ todo("gorgonOrNaga")]'s tight belly[if (hasCock())] as well[/if][/if][if ((gender() > 0))].[/if]

Panting softly, the confused, climax-addled snake weakly kisses you again, though it falls apart once you withdraw your spent egg-tube from the gushing, honey-scented snatch.  A small river of amber goo runs from her slightly-gaped pussy as you withdraw, though your eggs are pushed so deep as to be invisible[if ((todo("player.eggs()") > 30))] from the outside at least.  You stuffed her so full that she looks positively pregnant, bulging to a picture of utter fertility[/if].  She idly runs her hands across her body, pinching her nipples and gasping in delight.  Your venom is clearly keeping her quite aroused, even with such a powerful orgasm.  After such a workout, you feel like you might have a little bit of venom left, so you give the new [if ((todo("player.fertilizedEggs()") == 0))]egg-bearer[else]mother[/if] a parting sting.  Her moans of excitement jump an octave, and you listen to them with a happy, almost gloating smile while you get dressed.

You should definitely come to the desert more often.[do fx dumpEggs()][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "oasis.oasis_encounter"
npc: "oasis"
image: null
gates: []
effects: []
choices: [{"label": "Talk", "goto": "oasis.oasis_talk"}, {"label": "Fight", "goto": "oasis.choose_to_fight"}, {"label": "Leave", "goto": "oasis.oasis_run_away"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:12"
todo: 0
---
You wander in the desert for what seems like hours, sweating profusely in the sweltering heat. Eventually you come across a small watering hole surrounded by scrappy trees and shrubs. It would be foolish not to take this opportunity to drink, freshen up and paddle your [legs] in the cooling water, so you settle into what little shade you can find for a quick break.

After a while sitting in the sparse shade provided by one of the bushes around the oasis you see figures shimmering into view across the desert sands.  As you watch the figures they grow more defined and more numerous until finally a group of vaguely humanoid shapes emerges from the heat haze.  The closer these figures become the more detail they take on, and as they near the edge of your small oasis you are able to make out most of their features.

The group is composed of roughly twenty tan skinned demons, mostly humanoid in shape with many and varied corruptions across the group. You see demonic high heels, twisting horns and swinging cocks of all shapes and sizes. There even seems to be a bull head in there somewhere. You also make out plenty of breasts ranging from tiny ones to a pair that require a second person to carry them, and with those breasts a wide range of pussies, dripping and dry, sometimes nestled below some form of demonic dick. The small tribe carry no weapons and what little clothing they wear is well shredded, except for one hefty male wearing a cloak of what appears to be snakeskin across his broad shoulders. You assume from his clothing and the size of his equipment that this male is the leader. He, along with the others, is in good spirits and they all look fairly non-threatening, although you've learned not to trust anything that looks non-threatening in this place. Especially if it can carry its cock over its shoulder.

The demons don't notice you until they are quite close, the glare of the surrounding sand making you very difficult to see in the shade of your scrappy bush. They ignore you, intent on the refreshing waters of the oasis, but you can't stay hidden forever. A small keen eyed demon eventually spots you and lets out a  cry of alarm, pointing you out to the others. More eyes than twenty heads should really possess are now pointed straight at you.

**What do you do?**

<<<SCENE>>>
---
id: "oasis.choose_to_fight"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:26"
todo: 0
---
[do combat DemonPackDesert][do goto @camp]

<<<SCENE>>>
---
id: "oasis.oasis_run_away"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:32"
todo: 0
---
[if (((player.spe > 15) && ((player.spe / 2) > roll("oasis.oasis_run_away#0:0", 40))))]You bolt out from under your bush and scramble away over the sand. Before long the swishing sounds of pursuit fade away and looking back you see the few demons with the gusto to follow you tramping back to the oasis.[else]You scramble away from the demons, but are too late. A swift demon with canine features tackles you to the ground.  Luckily he loses his grip as you tumble onto the sand and you slither free, stand up and wheel to face the host of leering demons which begin to advance with malicious intent.[do combat DemonPackDesert][do goto @camp][/if]

<<<SCENE>>>
---
id: "oasis.oasis_talk"
npc: "oasis"
image: null
gates: []
effects: []
choices: [{"label": "Stay", "goto": "oasis.oasis_talk_accept"}, {"label": "Leave", "goto": "oasis.oasis_talk_decline"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:47"
todo: 0
---
You rise cautiously from the shade of your scraggly little bush and look over the demons arrayed before you. Briefly you wonder how exactly conversations start in a desert oasis, before settling on 'nice weather we're having.' The reaction is mixed. Some laugh, some stare in utter confusion. The ludicrously endowed leader in the snakeskin cloak throws his head back and produces a deep, thundering laugh. When he regains his composure he brings his head back around to level a deadly smile full of sharp teeth in your direction. 'Yes,' he says '...nice.'

At this your repertoire of desert conversation topics is exhausted and it occurs to you that it may be easier to break the ice somewhere it is possible for ice to form. At the edge of slipping over into awkward silence the leader speaks. 'It is quite the strike of fortune that you would come to us just as we were to rest and feast. Perhaps you wish to partake with us?' A flash of panic runs over your mind, and you turn over the phrase a few times in your head. After a few seconds you conclude that 'partake with us' really cannot mean 'be a delicious entree' and entertain the thought of staying to feast.  As if sensing your hesitation the leader speaks again. "*We have not feasted in a long time, and we do hunger for it so.  This one promises to be a feast of grand proportions, and it should be a shame for you to miss such an opportunity.*"

**Do you stay or try to leave?**

<<<SCENE>>>
---
id: "oasis.oasis_talk_decline"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:58"
todo: 0
---
You consider the invitation, but do your best to politely decline. The little giggle this produces in a small implike creature in the back of the group send chills down your spine and you turn to go, but as you do so you catch the eye of the leader. His grin has widened, as if he knows something that you do not. With a deliberate slowness he starts to chuckle, and your worst fears are confirmed when you hear the words 'Silly creature. The offer to feast is never denied. Take it alive and kicking.'

The demons begin to circle menacingly, and you can do nothing but prepare to defend yourself.[do combat DemonPackDesert]

<<<SCENE>>>
---
id: "oasis.oasis_talk_accept"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: "oasis.oasis_sexing"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:67"
todo: 0
---
The leader smiles in genuine delight and excited chatter rises up from the group of demons. 'This is excellent. It has been so long since we last had one of your kind join us.' Behind him the demons begin to slide free of their tattered rags, hardening, dampening and licking their lips. As the leader steps forward to caress the curves and angles of your body you begin to suspect that the hunger this feast is to satisfy is not for food, but all that is forgotten as the demons swarm silently around you and you stumble back onto the hot sand, [if (isTaur())]your rear legs losing their balance and sending you crashing on your flank.  [else]legs falling open in the process.  [/if]Suddenly the silence is broken by a shrill screeching laugh, then a howl and the movement of the demons begins to accelerate. The deep bass laugh of the demon leader breaks over you like a crashing wave and the demons shriek with frenzied lust as they take you on the sand of the oasis.[if (!(status.VoluntaryDemonpack))][do fx createStatusEffect("VoluntaryDemonpack", 0, 0, 0, 0)][else][do fx addStatusValue("VoluntaryDemonpack", 1, 1)][/if]

<<<SCENE>>>
---
id: "oasis.oasis_sexing"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:83"
todo: 2
---
[do fx slimeFeed()][if ((cockTotal() > 0))]You feel clawed hands grasp at [if ((cockTotal() > 1))]each of [/if]your [cocks] and begin to slide up and down before another demon pushes them out of the way and you [if ((cockLength(0) > 25))]feel your [cock] slide into a hell-girl's sloppy cunt. The demoness moans and pants in pleasure as your [cock] bottoms out in her gaping pussy and she begins to ride you like the motionless whore you momentarily are, her gigantic breasts threatening to concuss you as she slides the huge distance up and down your cock in her thirst to fill her cavelike cunt.  [else]see a smaller and younger demon lowering her very tight pussy onto your [cock]. It's a tight fit, but her almost-virginal pussy is dripping wet. She bottoms her pussy out [if ((cockLength(0) > 17))]with hardly any of you inside her [else][if ((cockLength(0) > 12))]about halfway down your [cock] [else][if ((cockLength(0) > 6))]with almost all of you inside of her [else][if ((cockLength(0) <= 6))]as her pussy lips touch the base of your [cock] [/if][/if][/if][/if]and begins to slide herself up and down your shaft in complete ecstasy, moaning like a cheap whore. She seems relatively uncorrupted for a denizen of this realm and is firm, tight and free of fur. Only a pair of horns betrays her taint. The thought that you are perhaps one of her first cocks sends tingles down your spine.  [if ((cockLength(0) > 6))]The realisation that her pussy is slowly stretching over your [cock] gives you a thrill that can only be described as positively evil.  [do stat cor += 1][/if]Soon the slender cock-whore begins to cum and she starts on what is about to be the first of several shuddering orgasms. You smile evilly as she cums around your [cock] and when her eyes roll back to the front of her head you know that there is more to come.  [/if]Soon you're shaking and pumping your seed deep into her pussy as she screams out one of her many orgasms and you cum deep inside her for the first time.  [if ((cockTotal() > 1))]As you lie there under the needy demon your other [if ((cockTotal() == 2))][$ desc('cock', 1)] is[else]cocks are[/if] taken by other hands and other eager pussies ranging from painfully, childishly tight to freakishly huge![/if][do fx sexReward("no", "Dick")]

[/if][if ((vaginaCount() > 0))][if ((gender() == 3))]From your cock it is only a tiny trip downward between your legs before the demons discover something new to play with.  [else]The demons quickly find your [vag] and tussle eagerly for position at your entrance, first with hands and then with a wide range of demonic dicks.  [/if][if ((vaginalLooseness(0) >= 5))]However all of this fighting for place is in vain, as the leader with the huge cock has already marked you for his own. The broad demon shoves the smaller ones roughly to the side at the sight of your freakishly large pussy and carefully lowers his gigantic dick to the entrance of your gargantuan fuck hole. Without pause or ceremony the leader plunges his enormous phallus into you and although it takes all the muscles in his body he begins to drive it back and forth, filling every possible inch of your [vag]. You feel a curious pain that you've not felt in a long time and realize that your [vag] is stretching around his frankly frightening tool. As he withdraws the walls spring back with a curious elasticity, and it occurs to you that it may not actually be possible to stretch further with any permanence. Before long the huge demon begins to shudder and shake and he cums. His trio of heavy balls pump load after load into your waiting cunt until your belly bulges and spunk begins to spurt back out of your pussy from the sheer amount of cum being loaded into you.[else]Eventually one of the demons wins out and sets the tip of his hefty dog-cock at the entrance to your pussy. He rams his member into your [vag] with one swift thrust and begins to pump himself in and out of your cunt. However, the other demons will not be denied. You feel a pressure at your lips and without warning a second slightly smaller dick shoves itself into your already-stuffed [vag].  [do fx cuntChange(40, true)]The two cocks pump you hard until you feel one of them shooting your [vag] full of hot demon cum. Eventually both the dicks release inside you and slip out one after the other, but each time another takes their place so that your pussy is never empty.[/if]

The feeling of immense fullness gets better and better as the cum surging into your [vag] fills any conceivable crevice not taken up by cock. Far beyond your own control now you come a hair's breadth from passing out as you feel the muscles of your [vag] begin to clamp down again and again on the mass inside you.  Eventually the world begins to solidify again and it is with a sense of immense delight that upon your return from the borders of unconsciousness you find yourself still completely full of demonic dick, heralding many more orgasms of that quality to come.

[if (todo("player.hasUniquePregnancy()"))][do fx impregnationRacialCheck()][else][do fx knockUp("PREGNANCY_IMP", "INCUBATION_IMP", 90)][/if][do fx sexReward("cum", "Vaginal")][/if][if ((gender() > 0))]However, the demons are interested in every part of you, not just your crotch.  [/if]Soon you feel hands and dicks grabbing and jabbing at your [butt], edging inwards bit by bit and jostling for position as a slippery cock positions itself at the opening of your [asshole]. It pauses for a second and then dives straight into your waiting asshole.  [if ((vaginaCount() > 0))]You feel the cocks in your ass and pussy rubbing into each other as your lower body becomes a temple of friction. The feeling of so much demon stuffing you as full as possible is almost unbearable, and you are inches away from blacking out as you come again.  [/if]The cock fucks you hard and fast for a dozen strokes and then you feel it begin to pump its cum into your stuffed ass until it can't come any more. It slips out of your [butt] and is quickly replaced by another which comes and then is itself replaced in what becomes a seemingly endless cycle.  [do fx buttChange(monster_cockArea(0), true)]Around you you see the demons wrapped up in the frenzy of fucking that they've fallen into. No hole is unfilled and not a single cock isn't sunk into some being's flesh. The moans and screams are almost contagious and you feel them clouding your brain making you want more, harder.[do stat inte += -(1)][do stat lib += 1][if ((breastRows() > 0))][if ((biggestTitSize() > 1))]  Demonic hands grab and squeeze at your [allbreasts] and lips fasten around your [nipple] and begin to lick and suck like there's no tomorrow.[/if][/if]

Soon even your mouth is taken by a demoness lowering her slick honeypot down onto your lips. You lick and suck as she moans like a whore atop your head. It's impossible to count how many times she comes and so you just relax into a rhythm of licking and sucking, interrupted only by your own bone-creaking orgasms as the demonic attentions to the rest of your body drive you over the edge time and time again.[do fx sexReward("cum", "Lips")][if ((canGetPregnant() && (gender() > 1)))]

You do your best to keep a vague mental catalogue of what has been in where, but eventually it becomes impossible to remember the type or number of demonic dicks that have filled you with their cum. The sand below your ass is wet with seed that has spilled out of your overflowing [vag] and there is every indication of more to come.

[/if][if ((((monster.hp < 1) || (monster.lust >= todo("monster.maxOverLust()"))) && combat.active))]You fuck and fuck until not a single demon is capable of servicing your needs. They lie moaning and panting at the edge of the oasis, unable to move. You survey the fallen fiends with just a touch of pride and a whole lot of satisfaction, your body feeling stronger for the endurance exercise.[do goto @camp][do fx sexReward("cum")][do stat cor += 1.5][else][if ((((player.hp < 1) || (player.lust >= maxOverLust())) && combat.active))][if (monster.status.phyllafight)]

You sought to save the ant-girl from being raped, and looking around, you don't see her anywhere.  She must have gotten away safely.  Mission... accomplished?  Wait, that ungrateful little bitch just left you to suffer in her place!  Your ass is gonna be sore for a while, but not as sore as your pride...
**You have a feeling that you won't see the ant-girl again.**

[do flag ANTS_PC_FAILED_PHYLLA = 1][/if]The demons fuck you like animals until you can't come any more. Every one of your orifices is filled and you pump out orgasm after orgasm until you black out from the abuse.[do goto @camp][do fx sexReward("cum")][do stat tou += 0.5][do stat cor += 3][else][if (((statusv("VoluntaryDemonpack", 1) >= 6) && hasVagina()))][do goto oasis.oasis_bad_end][else]You fuck for hours; 'feasting' with the demons. Pain, pleasure and exhaustion intermingle and no matter how hard you try to cling to consciousness you are in no state to concentrate. You dangle over the edge for what seems like eternity before another orgasm, stronger than any other, hits you like a solid wall and you black out. For a little while you drift in and out of conscious reality to find your body still the object of demonic attentions until eventually you wake to find that the seemingly endless string of orgasms has stopped. Looking around you see what demons remain awake engaged solely in fucking each other. Tender and sore from the abuse and still finding it hard to concentrate you gather your clothes and steal away, leaving them to the tail end of their orgy. In the aftermath you feel like you've just run an endurance race, but the rubbed raw sensitivity of your brutally fucked body tells another tale.[do fx sexReward("cum")][do stat tou += 0.5][do stat sens += 0.5][do stat cor += 4][do fx stopExploring()][if (combat.active)][do goto @camp][else][do goto @camp][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "oasis.oasis_bad_end"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: "oasis.oasis_bad_end_epilogue"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:205"
todo: 0
---
You fuck for hours, 'feasting' with the demons. Pain, pleasure and exhaustion intermingle; no matter how hard you try to cling to consciousness, you are in no state to concentrate enough to succeed. You dangle over the edge for what seems like eternity before an orgasm stronger than any other hits you like a solid wall. You black out...

After passing out from your latest orgy with the desert tribe, you wake up to find yourself still naked and laying on your back. [if (!(isTaur()))]Your feet are locked up in shackles, though with a chain long enough to leave you room to move or walk without problems. [/if][if (isTaur())]Your four legs are locked up in shackles, though with a chain long enough to leave you room to move or walk without problems. [/if]Your arms are also tied up behind your back, resting uncomfortably in the hot desert sand. You can see the tribe is packing up to get ready to move on, and you struggle to sit up against your bindings.

"*I see that you are awake, slave,*" the leader says after watching you get up, walking closer to you with a wicked smirk on his lips. He stares down at you with a look of satisfaction on his face. "*Thought you would wake up in time to sneak off on us again, did you? Well, that won't be happening anymore.*"

"*What the hell are you talking about? I'm no one's slave!*" you yell in indignation, only to cry out in pain as the tribe leader's hand comes down and smacks you across the face. Your head jerks back from the force of the blow, successfully silencing you.

"*There will no longer be any of that back talk, slave. As for what I'm talking about... After all of our encounters with you, my tribesmen and I have made a decision.*" The leader's smirk widens as he reaches down and grips your face tightly, forcing you to look up at him. His eyes look you over appraisingly as he pulls out a black collar with a long chain attached and fastens it to your neck. His other hand reaches down to one of your [nipple]s and grabs it roughly, giving it a hard squeeze and causing you to let out a small moan of pain and pleasure. He relinquishes his grip and walks around you, continually looking you over and scrutinizing your body from every angle. "*We have decided that you would make an excellent addition to our group, and have laid claim to you as our sex slave... to be used in any way that we want.*" He stops in front of you and continues, "*We were lucky to catch you while you were still unconscious, before you could sneak off on us. I will personally enjoy using you for my own purposes. Maybe I'll even use you to carry my children once you're properly broken in.*"

[if ((gender() == 3))][if (isTaur())]"*Everyone will have a great time playing with you,*" the leader says, smirking wider still as he stares at your centaur body. He reaches out and gives your [butt] a hard smack, causing you to yelp and quickly stand to your feet. You stagger a bit as your legs strain against the shackles as you stand. Without warning, he sticks his fingers inside of your [asshole] and stretches it out as his free hand reaches between your legs to play with both your [vag] and [cock]. You gasp and moan in pleasure as your cock becomes erect in his hand. He laughs as he lets go and moves back in front of you. "*Plus we could use you to carry our heavy loads like a pack animal. You have the perfect body for it.*"

[else]His smirk widens even more as he stares down at your uncovered [cock] laying flaccidly between your legs against the hot desert sand. You gasp in surprise as he suddenly reaches down and takes a firm hold of your [cock]. He strokes it and gives it a rough squeeze, making you whimper sensually as it becomes fully erect in his hand. He laughs as he lets it go, "*Our girls will definitely be having fun with you, slave.*"

[/if][/if]You stare up at the leader with dread, realizing that there is nothing you could do for the moment. You cannot run away because you are chained up, and fighting isn't possible considering you don't see your weapons anywhere in sight. With all of the demons here, you wouldn't be able to get very far anyway. But even as you consider your method of escape, a small part of you feels excited about staying with the tribe, being used and abused by them for as long as possible.

"*Get up and start walking, we're leaving now. Don't look so unhappy about your situation, slave,*" the leader says, deepening his smirk as he stares down at you. [if ((gender() >= 2))]He reaches down to grab a hold of your hair and lifts you to your feet, causing you to yelp out in pain from the sharp pull.  [/if]He gives the chain attached to your neck an extra sharp tug and forces you to start walking behind him. As the tribe starts to move on to their next destination with you in tow, the leader turns to you. "*You might just find becoming a slave is better than you think. Why else would you keep returning to us and joining our Feast if you didn't crave more of what we had to offer?*"

Flushing red in embarrassment at his words, you reluctantly follow after the leader and the rest of the tribe in obedience. You mull over what the leader had just said in your mind, and can't help but wonder what your future would be like if you remained with them.

<<<SCENE>>>
---
id: "oasis.oasis_bad_end_epilogue"
npc: "oasis"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Oasis.as:233"
todo: 0
---
After one year[if ((gender() <= 1))] and a few doses of fermented succubi milk[/if]...

A year has gone by since the day you became a slave. You find yourself sitting at the feet of your master wearing nothing but a black collar around your neck. Your belly extends out in front of you, filled to the brim with your master's baby. You smile, happy to be here to please your master and carry his young as memories of your past and your mission fade deep into the depths of your mind. Your only mission in life now is to service your master and the other members of the tribe in whatever they ask, without question or hesitation. As the tribe prepares for the next 'Feast', a commotion at the other side of the encampment catches your attention. The guards bring forth a human captive they found wandering in the oasis, and you smile dimly as you watch master invite the stranger to join them all in the Feast...[do fx gameOver()]

<<<SCENE>>>
---
id: "sand_trap_scene.encounter_a_sand_tarp"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: [{"label": "Save", "goto": "sand_trap_scene.save_the_sand_tarps", "if": "((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && ((flag.TIMES_ENCOUNTERED_SAND_TRAPS == 1)))"}, {"label": "Don't Save", "goto": "sand_trap_scene.dont_save_the_tarps", "if": "((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && ((flag.TIMES_ENCOUNTERED_SAND_TRAPS == 1)))"}, {"label": "Fight", "goto": "sand_trap_scene.start_sand_tarp_fight", "if": "(((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && !((flag.TIMES_ENCOUNTERED_SAND_TRAPS == 1))) && ((((player.spe / 10) + roll(\"sand_trap_scene.encounter_a_sand_tarp#4:0\", 20)) >= 16)))"}, {"label": "Leave", "goto": "@camp", "if": "(((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && !((flag.TIMES_ENCOUNTERED_SAND_TRAPS == 1))) && ((((player.spe / 10) + roll(\"sand_trap_scene.encounter_a_sand_tarp#4:0\", 20)) >= 16)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:29"
todo: 2
---
[if ((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo("Eyes.BLACK_EYES_SAND_TRAP"))) && (player.wings.type == todo("Wings.GIANT_DRAGONFLY"))))][do goto sand_trap_scene.sand_trap_bad_end][else][do flag TIMES_ENCOUNTERED_SAND_TRAPS += 1][if ((flag.TIMES_ENCOUNTERED_SAND_TRAPS == 1))][if ((player.femininity <= 65))]You are exploring the endlessly undulating landscape of the desert when you hear an agonized cry for help over the nearest dune.  You quickly scramble up it and are confronted by the sight of a small, flat lake of exceptionally fine sand, overlooked on each side by tall dunes.  Trapped in the middle of it is a young woman with black hair, up to her armpits in the sand.  "*Oh, thank the Gods!*" she cries, spotting you.  "*I'm sinking, please help me!*"  The word 'quicksand' flashes through your mind like fire and you take a nervous step back, attempting to quickly evaluate the situation.[if ((player.inte > 65))]  Something about this scene puts you on edge.  How come you've never encountered quicksand in this desert before, with no water and its steady, stubborn, but not violent winds?  There's something odd about the woman, too - although she can't be a sand witch with that hair, you can't quite make her features out clearly through the heat haze.[/if]  You think you could just about reach her with your hand if you were careful.  If you're going to save her, it has to be now; even in the short time you've been here she has sunk down to her collarbone.  She stares at you with plaintive despair.[else]You are exploring the endlessly undulating landscape of the desert when you hear an agonised cry for help over the nearest dune.  You quickly scramble up it and are confronted by the sight of a small, flat lake of exceptionally fine sand, overlooked on each side by tall dunes.  Trapped in the middle of it is a young man with black hair, up to his armpits in the sand.  "*Oh, thank the Gods!*" he cries, spotting you.  "*I'm sinking, please help me!*"  The word 'quicksand' flashes through your mind like fire and you take a nervous step back, attempting to quickly evaluate the situation.  [if ((player.inte > 65))]Something about this scene puts you on edge.  How come you've never encountered quicksand in this desert before, with no water and its steady, stubborn, but not violent winds?  There's something odd about the man, too - although he probably isn't a demon, you can't quite make his features out clearly through the heat haze.  [/if]You think you could just about reach him with your hand if you were careful.  If you're going to save him, it has to be now; even in the short time you've been here he has sunk down to his collarbone.  He stares at you with plaintive despair.[/if][else]You are walking aimlessly through the desert when your [leg] sinks six inches into powdery sand.  The sound of hissing fills your ears as all around you sand cascades downwards into a conical depression.  A slender figure is emerging at the bottom... you desperately free your lower half and fight your way upwards, trying to stay ahead of the collapsing particulate.[if ((((player.spe / 10) + roll("sand_trap_scene.encounter_a_sand_tarp#4:0", 20)) >= 16))]

Moving as quickly and lightly as you can, you manage to hop clear of the sandtrap's pitfall and claw your way up a relatively stable dune.  You turn to take the androgynous creature in, half buried in its deep hollow.

"*You've got quick feet, little ant!*" it giggles.  It lowers its brow and leers up at you with smouldering black eyes, its hands slowly and sensuously trailing patterns in the sand.  "*I bet you're good at lots of other things, too.  Why doesn't the brave little ant come down here and show me?*"  If you're going to fight this creature, you will have to step into its treacherous hollow to get in range, which is surely its intention - if you try launching things at it from where you are, it will probably just hide itself.  On the other hand, it would be easy to just ignore its taunts and walk away.[else]

You don't move quickly enough, however, and you may as well be running on the spot; the edge of the pit recedes as the fluid sand carries you downwards.  You struggle upright as best you can and ready yourself to fight the sandtrap, which is leering at you hungrily from the bottom of its vast pit.

"*Only a matter of time now, little ant,*" it says huskily, in its fluttering, buzzing voice.  You will have to defeat it in order to escape, and before it pulls you to the bottom![do combat SandTrap][do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "sand_trap_scene.save_the_sand_tarps"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:74"
todo: 1
---
[if ((player.femininity <= 65))]You carefully kneel at the edge of the quicksand and stretch your hand out towards the stricken woman, commanding her to grab hold.   With effort she pulls an arm clear of the treacherous powder and, straining, reaches out to grab the very tips of your fingers... before, with a triumphant sneer, pulling as hard as she can.  Thrown off-balance, you fall face-first into the quicksand.  Coughing, you right yourself and struggle desperately to get back up the side, but you have no leverage, and your thrashing causes you to sink waist deep into what feels like dry, impossibly heavy water.

"*Don't struggle,*" says the woman, drifting further away from you as easily as if she were swimming.  You can see a second collarbone flexing beneath her first as her arms rest easily upon the surface, a whole second pair of limbs doing the delicate balancing work, and she speaks in a buzzing, fluttering voice, which is nothing like the one she enticed you into her trap with.  She smiles at you - or at least displays her teeth - and with a kind of horror you watch two sets of small, black eyes open on either side of her first pair to stare at you hungrily.  "*Don't you know struggling just makes it worse?  Just relax.  Let me do all the work.*"

A rumbling, hissing sound fills your ears and the dunes surrounding you lift out of sight as all the sand in the hollow begins to run downwards, taking you with it.  You fight against it desperately, but you cannot swim up a landslide and within moments you find yourself buried up to your neck at the bottom of a huge, conical depression, eyes level with the naked abdomen of your captor.  You cough, spit and blink sand away and stare helplessly up at it.  The creature has a long, slim human upper half with four arms and a pair of flat breasts; its twenty slender fingers stroke your face, brush you off and massage your [chest] as it allows you to take it in.  With its glamour gone you can see clearly the six eyed creature is in fact male... or is it?  Its long face is soft around the edges with a cute, pointed chin, which is very pretty - or very handsome.  Every time the creature moves its face its gender seems to shift.  Unnerved, you look downwards, and wish you hadn't.  Although its lower half is obscured below the sand, you can see that below its waist the creature's body balloons outwards into what must be a massive, sand-colored insect thorax.  You feel something brush against you and you instinctively attempt to flinch, but you can't.  The sand feels packed against you, and straining every muscle you have to free your limbs gets you nowhere.  Gently, the creature slides its fingers behind your neck and makes you look into its black eyes.

"*You made it all too easy for me, little ant,*" it says pityingly.  "*Did no one warn you about sandtraps?*"  Slowly it sinks downwards, and whilst it fondles your face you feel its other set of hands cup your [butt].  "*Never mind,*" the insect monster sighs into your forehead in its fluttery voice.  "*I'll teach you everything there is to know.*"[else]You carefully kneel at the edge of the quicksand and stretch your hand out towards the stricken man, commanding him to grab hold.   With effort he pulls an arm clear of the treacherous powder and, straining, reaches out to grab the very tips of your fingers... before, with a triumphant sneer, pulling as hard as he can.  Thrown off-balance, you fall face-first into the quicksand.  Coughing, you right yourself and struggle desperately to get back up the side, but you have no leverage, and your thrashing causes you to sink waist deep into what feels like dry, impossibly heavy water.

"*Don't struggle,*" says the man, drifting further away from you as easily as if he were swimming.  You can see a second collarbone flexing beneath his first as his arms rest easily upon the surface, a whole second pair of limbs doing the delicate balancing work, and he speaks in a buzzing, fluttering voice, which is nothing like the one he enticed you into his trap with.  He smiles at you - or at least displays his teeth - and with a kind of horror you watch two sets of small, black eyes open on either side of his first pair to stare at you hungrily.  "*Don't you know struggling just makes it worse?  Just relax.  Let me do all the work.*" 

A rumbling, hissing sound fills your ears and the dunes surrounding you lift out of sight as all the sand in the hollow begins to run downwards, taking you with it.  You fight against it desperately, but you cannot swim up a landslide and within moments you find yourself buried up to your neck at the bottom of a huge, conical depression, eyes level with the naked abdomen of your captor.  You cough, spit and blink sand away and stare helplessly up at it.  The creature has a long, slim human upper half with four arms and a pair of flat breasts; its twenty slender fingers stroke your face, brush you off and massage your [chest] as it allows you to take it in.  With its glamour gone you can see clearly the six eyed creature is in fact female... or is it?  Its long face is soft around the edges with a cute, pointed chin, which is very pretty - or very handsome.  Every time the creature moves its face its gender seems to shift.  Unnerved, you look downwards, and wish you hadn't.  Although its lower half is obscured below the sand, you can see that below its waist the creature's body balloons outwards into what must be a massive, sand-colored insect thorax.  You feel something brush against you and you instinctively attempt to flinch, but you can't.  The sand feels packed against you, and straining every muscle you have to free your limbs gets you nowhere.  Gently, the creature slides its fingers behind your neck and makes you look into its black eyes.

"*You made it all too easy for me, little ant,*" it says pityingly.  "*Did no one warn you about sandtraps?*"  Slowly it sinks downwards, and whilst it fondles your face you feel its other set of hands cup your [butt].  "*Never mind,*" the insect monster sighs into your forehead in its fluttery voice.  "*I'll teach you everything there is to know.*"[/if][do combat SandTrap]

<<<SCENE>>>
---
id: "sand_trap_scene.dont_save_the_tarps"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "sand_trap_scene.start_sand_tarp_fight"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:97"
todo: 0
---
You carefully step backwards from the quicksand, not taking your eyes off the stricken [if ((player.femininity <= 65))]woman[else]man[/if].  "*Please!*" [if ((player.femininity <= 65))]she[else]he[/if] cries, neck sinking into the drift.  "*Don't let me die like this... oh, very well.  Have it YOUR way!*"  The [if ((player.femininity <= 65))]woman[else]man[/if] suddenly thrusts upwards and plunges a fist into the fluid sand surrounding [if ((player.femininity <= 65))]her[else]him[/if].  The dune you are standing on caves inwards, turning into a shifting slide to the morass below you.  You stumble and hop backwards as fast as you can, managing to stay just ahead of the [if ((player.femininity <= 65))]woman[else]man[/if]'s spell.  In front of you, sand collapses downwards into a great conical depression, at the epicentre of which is your supposed rescuee.  With [if ((player.femininity <= 65))]her[else]his[/if] midriff exposed and glamour gone, the creature looks quite different; six eyes as black as its hair look at you hungrily from its beautiful androgynous face, whilst four slender arms trail patterns in the sand around its willowy, flat-chested midsection.  It wriggles its body tauntingly at you, making the sand beneath it move ponderously.  You glimpse insect chitin beneath its flat humanoid belly; the buried half of this creature must be monstrous.

"*You aren't as slow as you look, little ant,*" it calls up to you, grinning slyly.  It speaks in a buzzing, fluttering voice which is nothing like the one it attempted to entice you into its trap with.  "*Why don't you come down here and dance for me some more?  I'm sure a quick, strong traveller like you could run rings around a simple little sandtrap like me.*"  If you're going to fight this creature, you will have to step into its treacherous hollow to get in range, which is surely its intention - if you try launching things at it from where you are, it will probably just hide itself.  On the other hand, it would be easy to just ignore its taunts and walk away.

<<<SCENE>>>
---
id: "sand_trap_scene.start_sand_tarp_fight"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:125"
todo: 0
---
[do combat SandTrap][do goto @camp]

<<<SCENE>>>
---
id: "sand_trap_scene.sandtrapment_loss"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dick", "goto": "sand_trap_scene.dickwielders_lose_to_sand_tarps", "if": "((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && (todo(\"sceneHunter.uniHerms\"))) && (hasCock())"}, {"label": "Vagina", "goto": "sand_trap_scene.chicks_lose_to_sand_tarp", "if": "((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && (todo(\"sceneHunter.uniHerms\"))) && (hasVagina())"}, {"label": "Ass", "goto": "sand_trap_scene.genderless_loss", "if": "((!((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo(\"Eyes.BLACK_EYES_SAND_TRAP\"))) && (player.wings.type == todo(\"Wings.GIANT_DRAGONFLY\"))))) && (todo(\"sceneHunter.uniHerms\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:134"
todo: 4
---
[if ((((flag.SANDTRAP_LOSS_REPEATS >= 2) && (player.eyes.type == todo("Eyes.BLACK_EYES_SAND_TRAP"))) && (player.wings.type == todo("Wings.GIANT_DRAGONFLY"))))][do goto sand_trap_scene.lose_last_fight_with_sand_trap][else][do flag SANDTRAP_LOSS_REPEATS += 1]

[if ((todo("sandTrap.trapLevel()") == 1))]You are sunk to your belly in the depthless sand at the bottom of the pit, and are still falling fast.  The sun above you is blotted out by a shape which leans downwards towards you, smiling triumphantly.  Desperately, you try to keep your arms free so you can swing a blow at it, but with consummate ease, the sandtrap grabs your wrists with one set of hands while pushing you downwards with the others.  Within moments you are up to your armpits in the stuff, staring helplessly up at the strange androgynous creature who has you entirely at its mercy.[else]You feel as radiant and molten as the sun above you... you just want to sink into the warm sand surrounding you forever.  Why are you struggling against it again?  You can't remember; with a sigh, you fall backwards onto the soft powder and allow yourself to be carried right down to the bottom.  The sandtrap chuckles softly as it envelops you in its waiting arms.  "*Good [if (gender() != 2)]boy[else]girl[/if]...*"[/if][if (todo("sceneHunter.uniHerms"))]

The creature stares at your groin, trying to figure out who you are and how to deal with you. Might as well give it a hint?[else][do goto sand_trap_scene.dickwielders_lose_to_sand_tarps][/if][/if]

<<<SCENE>>>
---
id: "sand_trap_scene.pc_beats_a_trap"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: [{"label": "Naga3Some", "goto": "sand_trap_scene.naga_threesome_with_sand_trap", "if": "(((player.lust >= 33)) && ((((isNaga() && status.Naga) && (gender() > 0)) && (player.faceType == todo(\"Face.SNAKE_FANGS\")))))"}, {"label": "UseYourCock", "goto": "sand_trap_scene.stick_wang_in_sandgina", "if": "((player.lust >= 33)) && ((hasCock() && (player.str >= 60)))"}, {"label": "RideVaginal", "goto": "sand_trap_scene.ride_dat_sand_tarp_like_its1999", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Handjob", "goto": "sand_trap_scene.use_sand_tarps_hands", "if": "((player.lust >= 33))"}, {"label": "Leave", "goto": "@camp", "if": "((player.lust >= 33))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:159"
todo: 2
---
[do flag SANDTRAP_LOSS_REPEATS = 0][if ((monster.hp <= 0))]The sandtrap groans and collapses forwards into the dirt.  With the creature no longer controlling it, the sand underneath you feels a great deal more stable... climbing out won't be too difficult.[else]The sand around you stops sinking.  Overpowered with lust, the sandtrap moans and gives up control over itself and its pit to desperately run one set of hands over its flat chest whilst the other pushes into the sand to masturbate... whatever it has down there.  With your foe in this state, climbing out won't be so difficult now.[/if][if ((player.lust >= 33))]

Before you go, you take in the helpless body of your would-be ambusher.  What do you do?[else][do goto @camp][/if]

<<<SCENE>>>
---
id: "sand_trap_scene.dickwielders_lose_to_sand_tarps"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:185"
todo: 0
---
"*You're probably wondering what part of you I want to use,*" purrs the sandtrap, pushing itself further upwards using your shoulders and drawing you closer until your face is pressed against where its human torso and insect abdomen join.  You are helpless to ignore the fact it has a genital slit where its human cock would be, particularly as the sandtrap places its hands behind your head and proceeds to rub your face into it.  Its smooth, supple human flesh trades with its rough, leathery insect hide against your cheeks and forehead, and as its excitement grows you feel the slit slide open and something long, warm, and oily presses insistently into your face.  The creature pulls back momentarily, and with a feeling of deep trepidation you take it in... a black ten-inch insect prong, thicker at the base than its dull tip, dripping with a clear, viscous fluid.

"*The ans-zwer is all of you-wve, my fris-zky little drone,*" chatters the trap.  It seems the more excited it gets and the less it feels the need to pretend, the more fluttery and broken its voice becomes; it is like you are listening to a hive of bees that just happens to be forming words.  "*I am going to usze you, inszide and out.  You'wwwe going to be both mommy and daddy for my children.  Iszn't that excithhhing?*"  Smiling tenderly, it presses the tip of its gleaming black prong against your lips.  "*Drink.  It will make thingsz so much easier for hwyou if hwyou do.*"  The creature is not exactly giving you much choice.  Packed tightly inside its sand and incapable of resisting, you steel yourself, close your eyes, open your mouth and accept it.

The cock prong slides into your mouth and past your teeth with ease, already dripping with its strange, clear lubicrant.  Sighing dreamily, the sandtrap slowly pushes half of its length into your mouth before pulling itself back out, then in again, picking up a gentle rhythm, each time pushing a bit more of itself into your mouth.  Soon it is stretching your lips wide as it takes you right to its thick base, its tip finding the back of your throat.  It groans and you feel your mouth fill with its oil; rather than ejaculate, the sandtrap's cock seems to perspire its odorless payload from all sides.  The stuff swabs and swathes your mouth in warmth; it makes your lips, the inside of your cheeks and your tongue feel relaxed, accepting and soft.  It feels like your mouth was made to take and enjoy this creature's cock... you begin to suckle the sandtrap eagerly, hoping for more.  Sighing at your greed, the creature pushes as much of itself as it can down your throat, leaking oil deliriously as it does.  Your lips stretched wide by the base of its prong, you can't help but dribble oil down your front even as you inadvertently swallow a great deal of its warm, coating ooze.

You feel flutters spread throughout you, penetrating your core.  The rest of your body begins to feel just like your mouth; languid, sensual and submissive.  The sands encompassing you feel like the most comfortable straitjacket imaginable, and you close your eyes again as [eachCock] begins to harden.  It hazily occurs to you that the sensation of your cock hardening in the sand should irritate you, but in effect it doesn't; below you the substance feels more like packed mud, and the feeling of your length sliding through the yielding, enveloping dirt is incredibly pleasurable.  You actually smile dreamily around the prong stuffing your face when you feel something hot and wet press insistently against the tip of your [cock].   The sand massages every inch of your body as below the surface the sandtrap begins to sink its insect cunt down your sensitive shaft.[if ((cockLength(0) < 6))]

The creature looks down in surprise at you when its dripping, grasping sex reaches the base of your cock so quickly.  You feel a familiar sense of shame creeping across your cheeks... but the sandtrap uses the two hands grasping your head to stroke your brow and face with odd tenderness.  "*Yyou do not like being all man, do you?  Perhaps little ant likes fooling mates with its looks, too.  Perhaps little ant is more like sandtrap than I thought.*"  You look up at it, its prong still buried in your face, to see an odd look of hunger in its six eyes.  "*Do not worry,*" it says, smiling widely.  "*Hyou are perfect to me.*"  It begins to slowly work your small shaft, its pulsing muscles squeezing you possessively up and down.[else][if ((cockLength(0) < 15))]

The creature owns an incredibly tight sex, which grasps you possessively once it is on you; it fits your cock like a glove.  The sandtrap sighs its fluttering sigh when it reaches your base and then slowly begins to work you, its punishing, pulsing muscles squeezing your cock up and down.[else]

The creature owns an incredibly tight sex, which grasps you possessively once it is on you.  Sweat beads the sandtrap's elegant brow as it forces itself brutally down your huge shaft; when it finally stops with a sizable portion of your [cock] inside it and draws back slightly, it feels like it is going to suck the cum right out of you.  It slowly begins to work what it can of you, its punishing, pulsing muscles squeezing your cock up and down.[/if][/if]

The sandtrap caresses your face tenderly as you suck its pseudo-cock while below the sand it assiduously begins to milk you.  You are pushed further into the hopelessly relaxed sex daze the creature's warm oil has instilled in you; it feels like the sand itself is moving with the creature, massaging your body in waves at the same gentle rhythm as the creature fucks your face and cock.  You can't keep track of time; there is only the sensation inundating your mouth, your body and [cock], the sandtrap's gentle sighs, and the hiss and crunch of the sand itself.  Eventually the sandtrap begins to pick up the pace; it shoves your face into its groin as it begins to pant with need, stretching your mouth wide again as it begins to milk your cock as hard as it can.  Its vaginal muscles grip you tightly, rippling up and down your length; it feels like you are being fucked by a wet, grasping tube.  You can't possibly contain yourself against the creature who has sunk you into such glorious submission and, groaning around its prong, you spurt everything you can give into that clenching warmth.[if ((cumQ() > 1000))]  The sandtrap gasps and coos as you ejaculate over and over again, and beneath you feel your cum wet the sands as it beads around the clenching grip it has you in.[/if][if (hasVagina())]  Ignored entirely, your [vag] quivers and orgasms in tandem, flexing and wetting fruitlessly against the dry water pressing against it.[/if]

The sandtrap finally releases you, humming and fluttering sounds of pleasure as it draws its unseen cunt away and retracts its prong from your mouth and back into its slit, trailing oil and saliva as it goes.  You don't really notice these things or even if it is trying to say anything to you in that bizarre voice it has, still deep within the encasing sand and deep within your muddling daze, and your limbs feel like any returning strength has been sucked right back out of you by the creature's milking cunt.  You do not struggle when the sandtrap takes you into its arms and begins to turn you around.  It fondles your [chest] with one hand as its others busily work at pulling your bottom half this way and that, until your [butt] is poked outwards in supplication.  Only then does it dozily occur to you that the creature is not done with you yet.

"*You'hhve done well for me so farhh,*" chuckles the sandtrap lowly, bending over you and threading one set of arms under your [if (!(isTaur()))]armpits[else]forelegs[/if].  You try and turn your head to see what it is doing but it gently but insistently pushes your face into the yielding sand.  "*You arrrrhe a fine little drone.  I wwill thank you for yourrh hard work... with the fruits of ssame hard work.*" What does it mean by...?

The self-same tube that sucked away your cum pushes into your sphincter, sliding easily into your anal passage with its wet weight.  You arch your back and open your mouth... but the complete relaxation the sandtrap's oil has instilled in you stops your body from clenching against the invader, and you feel no pain.[do fx buttChange(30, true, true, false)]  The creature pushes your head down, making soothing shushing noises as it feeds more of its bulbous length into your ass.[if ((analCapacity() < 40))]  Although the oil that coats your thoughts and reflexes with sensual supplication makes things easier, the feeling is still incredibly intense, and you grit your teeth as something round travels down the creature's ovipositor and stretches your tight hole wide.[else]  Your accommodating ass feels like it was made for this purpose, and with the creature's oil soothing your thoughts and reflexes you savor the creature taking you like this as if it were your quim.  You moan as something round travels down the creature's ovipositor and into your wet ass, the sensation making [eachCock] hard again.[/if]

The sandtrap continues to make its soothing, humming sounds and caresses your [chest] and [hair] whilst it holds you firmly in its sandy grasp, sinking egg after egg into your [butt].  It is a process which seems to go on for minutes on end, and the sensation of having your ass bred like this starts to drive you inexorably towards another peak.  You groan as the slick pressure in your bowels makes you cum, your cock[if (hasVagina())] and cunt[/if] flexing out more moisture into the sand beneath you.  The oil-induced serenity and the sexual marathon the sandtrap has put you through are too much and, even with the creature still relentlessly pumping away at you, you pass out.

You awaken a while later, wearily getting to your feet and looking around.  You are standing in a featureless stretch of desert... there is no suggestion of the sandtrap, or indeed that you are in the same place where it caught you.  A fair amount of time has passed though, judging by the sky above you.  Perhaps it was all a particularly lucid mirage?  A sensation of... fullness in your abdomen suggests otherwise.  Clutching your bowels uneasily, you make your way back to camp.[if (monster.status.Fertilized)][do fx buttKnockUp("PREGNANCY_SANDTRAP_FERTILE", "INCUBATION_SANDTRAP", 1, 1)][else][do fx buttKnockUp("PREGNANCY_SANDTRAP", "INCUBATION_SANDTRAP", 1, 1)][/if][do fx sexReward("Default", "Anal")][do stat lib += 1][do goto @camp]

<<<SCENE>>>
---
id: "sand_trap_scene.chicks_lose_to_sand_tarp"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:233"
todo: 0
---
The sandtrap holds your hands whilst it pushes you further down with its other set of arms, until only your head is above the sand.  Below the surface you try to weakly move your limbs, try to work yourself out of this situation, but it is impossible; the sand feels impossibly heavy and is packed against you.  The sandtrap seems to have no such difficulty.  It sinks gracefully downwards until its face is almost level with yours.  You feel something wet touch your thigh and you try to flinch, but aside from flexing your muscles you cannot move.

"*Hyou arrrhe a vessel creature, arrrhen't you?*" says the sandtrap, gently stroking your face.  It seems the more excited it gets and the less it feels the need to pretend, the more fluttery and broken its voice becomes; it is like you are listening to a hive of bees that just happens to be forming words.[if (monster.status.Fertilized)]  "*A cute little wwworker hasz fallen into my home.  Wwwell, that isz ok.  Fortunately for hwyou, I already have some eggsz ready.  Hhyou will get to be a queen! Iszn't that exciting?*"[else]  "*A cute little wwworker hasz fallen into my home, but I have no fertile eggsz to givve it.  Wwwell, that isz ok.  Hwwe can still have fun, can't we?*"[/if]

It makes a guttural noise, as if it were drawing fluids into its throat, and then draws you close.  "*Drink.  It will make thingsz so much easier for hwyou if hwyou do.*"  The creature is not exactly giving you much choice in the matter.  Packed tightly inside its sand and incapable of resisting, you steel yourself, close your eyes, and allow it to kiss you.

The sandtrap's lips press against yours as it runs its hands through your [hair], before eagerly sliding its tongue into your mouth, finding and then lavishing your own with attention.  Your first thought is that the creature is an incredibly sloppy kisser - but as the fluid begins to coat your mouth, you realize that the fluid it is drooling into you isn't saliva, but some sort of odorless oil.  The viscous substance swabs and swathes your mouth in warmth; it makes your lips, the inside of your cheeks and your tongue feel relaxed, accepting and soft.  It feels like your mouth was made to take and enjoy this creature's tongue... you begin to kiss the sandtrap back eagerly, twining your tongues, hoping for more.  The creature hums happily at your greed, sending pleasurable vibrations through your mouth as it bends you into itself, kissing you deeply as it releases a great gush of oil into you.  You can't help but dribble oil down your front even as you inadvertently swallow a great deal of its warm, coating ooze.

You feel flutters spread throughout you, penetrating your core.  The rest of your body begins to feel just like your mouth; languid, sensual and submissive.  The sands encompassing you feel like the most comfortable straitjacket imaginable, and you close your eyes again as your [vagina] moistens.  It hazily occurs to you that the sensation of your cunt being rubbed by the sand should irritate you, but in effect it doesn't; below you the substance acts more like packed mud, and the feeling of the dirt massaging against your most sensitive parts is incredibly pleasurable.  You actually smile dreamily as the creature takes you into its arms beneath the sand, its lean, supple chest rubbing against your [chest], and something hard and oily touches your [vagina].  The sands shift around your legs and you feel the endless particulate spreading your thighs wide; you have neither the strength nor the compulsion to fight against it.  You cling onto the sandtrap's back for support as it slowly slides into you.[do fx cuntChange(30, true, true, false)]

You have no idea what the sandtrap's cock looks like, but as it sinks into you, pushing half of its oiled length into your [vagina] before pulling itself back out, then in again, picking up a gentle rhythm, each time pushing a bit more of itself in, you quickly build up a good picture of it.  It must be at least ten inches long, and - it touches you deep in your wet sex, making you clutch the trap's supple flesh tighter for a second - it has a tapering dull point, much wider at the base than at the tip; less like a cock and more like a long barb.  [if ((vaginalCapacity() < 30))]The creature sighs with pleasure, pressing you upon it as it begins to pick up the pace.  Whilst its narrow length feels great in your tight cunt, when it takes you to its base the feeling is incredibly intense, bordering on painful... your [vagina] isn't big enough.  Your mouth gapes open as you close your eyes, dreading each return thrust and yet longing for it, that sensation between pain and acute pleasure.[else]  The creature sighs with pleasure, pressing you upon it as it begins to pick up the pace.  Although its tip sends darts of sensation up your spine, its narrow length cannot satisfy your vast cunt - that is, until it begins to take you to its wide base, spreading your outer lips wide.  You coo with delight and every time it thrusts you long for its peak, when it slides you wide open and plugs you fully with its dripping mass.[/if]  The prong base rubs against your [clit] rhythmically and suddenly you find yourself orgasming in tandem with it, crying out as the creature groans and ejaculates its delicious ooze deliriously into you.

You feel like you are leaking oil from every pore and you feel more relaxed than you have ever been before; you are just another million particles of warm sand, moving with it in the radiant heat freely.  It takes several moments for you to realize that the sandtrap has not retracted itself from you, and is still spearing you up to the hilt of its prong.  It smiles at you, affection glittering in its six black eyes as you feel something moist and hard push insistently against your sphincter.  What is...?  The creature kisses you again, pushing its tongue and hot breath into your mouth at the same time as it forces what feels like a long, lubricated, bulbous dick into your [butt].  You arch your back, but the complete relaxation the sandtrap's oil has instilled in you stops your body from clenching against the invader, and you feel no pain.[do fx buttChange(30, true, true, false)]

The creature makes soothing shushing noises into your mouth as it feeds more of its second, bulbous length into your ass.  [if ((analCapacity() < 30))]Although the oil which coats your thoughts and reflexes with sensual supplication makes things easier, the feeling is still incredibly intense, and you grit your teeth as something round travels down the creature's ovipositor and stretches your tight ass wide.[else]Your accommodating ass feels like it was made for this purpose, and with the creature's oil soothing your thoughts and reflexes you savor the creature taking you like this as if it were your second quim.  You moan as something round travels down the creature's ovipositor and into your wet ass.[/if]  Slowly the creature begins to pick up its rhythm again, sliding in and out of your pussy as it breeds you.

The sandtrap continues to make its soothing, humming sounds and caresses your [chest] and [hair] whilst holding you firmly in its sandy grasp as it fucks you, sinking egg after egg into your [butt].  It is a process which goes on for minutes on end.  The creature's prong and ovipositor rub against each through your inner walls and the sensation of being double penetrated like this drives you inexorably towards another peak.  You moan and your eyes roll as the slick pressure in your bowels makes you cum, both your gushing cunt and ass flexing helplessly against the creature's strange genitals.  The oil-induced serenity and the sexual marathon the sandtrap has put you through are too much and, even with the creature still relentlessly pumping away at you, you pass out.

You awaken a while later, staggering to your feet and looking around.  You are standing in a featureless stretch of the desert... there is no suggestion of the sandtrap, or indeed that you are in the same place where it caught you.  A fair amount of time has passed though, judging by the sky above you.  Perhaps it was all a particularly lucid mirage?  A sensation of... fullness in your abdomen suggests otherwise.  Clutching your bowels uneasily, you make your way back to camp.[if (monster.status.Fertilized)][if (monster.status.Fertilized)][do fx buttKnockUp("PREGNANCY_SANDTRAP_FERTILE", "INCUBATION_SANDTRAP", 1, 1)][else][do fx buttKnockUp("PREGNANCY_SANDTRAP", "INCUBATION_SANDTRAP", 1, 1)][/if][/if][do fx sexReward("Default", "Anal")][do fx sexReward("cum", "Vaginal")][do stat lib += 1][do goto @camp]

<<<SCENE>>>
---
id: "sand_trap_scene.genderless_loss"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:267"
todo: 0
---
The sandtrap holds your hands whilst it pushes you further down with its other set of arms, until only your head is above the sand.  Below the surface you try to weakly move your limbs, try to work yourself out of this situation but it is impossible; the sand feels impossibly heavy and is packed against you.  The sandtrap seems to have no such difficulty.  It towers above you, moving with sinuous grace.  You feel something wet touch your thigh and you try to flinch, but aside from flexing your muscles you cannot move.[if ((gender() == 0))]

"*Hwhat a strange creature you arrrhe,*" says the sandtrap, looking at you with vague bafflement as it gently strokes your face.  It seems the more excited it gets and the less it feels the need to pretend, the more fluttery and broken its voice becomes; it is like you are listening to a hive of bees that just happens to be forming words.  [if (monster.status.Fertilized)]"*Not a worker OR a drone! Wwwell, that isz ok.  Even ants who hhhave nothing can be someone for somebody.  And hhyou can be mommy for my childrrhen!*"[else]"*Not a worker OR a drone! Wwwell, that isz ok.  Hwwe can still have fun, can't we?*"[/if][/if]

You are helpless to ignore the fact it has a genital slit where its human cock would be, particularly as the sandtrap places its hands behind your head and proceeds to rub your face into it.  Its smooth, supple human flesh trades with its rough, leathery insect hide against your cheeks and forehead, and as its excitement grows you feel the slit slide open and something long, warm, and oily presses insistently into your face.  The creature pulls back momentarily, and with a feeling of deep trepidation you take it in... a black ten-inch insect cock prong, thicker at the base than its dull tip, dripping with a clear, viscous fluid.  Smiling tenderly, it presses the tip of its gleaming black prong against your lips.  "*Drink.  It will make thingsz so much easier for hwyou if hwyou do.*" The creature is not exactly giving you much choice in the matter.  Packed tightly inside its sand and incapable of resisting, you steel yourself, close your eyes, open your mouth and accept it.

The cock prong slides into your mouth and past your teeth with ease, already dripping with its strange, clear lubicrant.  Sighing dreamily, the sandtrap slowly pushes half of its length into your mouth before pulling itself back out, then in again, picking up a gentle rhythm, each time pushing a bit more of itself into your mouth.  Soon it is stretching your lips wide as it takes you right to its thick base, its tip finding the back of your throat.  It groans and you feel your mouth fill with its oil; rather than ejaculate, the sandtrap's cock seems to perspire its odorless payload from all sides.  The stuff swabs and swathes your mouth in warmth; it makes your lips, the inside of your cheeks and your tongue feel relaxed, accepting and soft.  It feels like your mouth was made to take and enjoy this creature's cock... you begin to suckle the sandtrap eagerly, hoping for more.  Sighing at your greed, the creature pushes as much of itself as it can down your throat, leaking oil deliriously as it does.  Your lips stretched wide by the base of its prong, you can't help but dribble oil down your front even as you swallow as much of its warm, coating ooze as you can.

You feel flutters spread throughout you, penetrating your core.  The rest of your body begins to feel just like your mouth; languid, sensual and submissive.  The sands encompassing you feel like the most comfortable straitjacket imaginable, and you close your eyes to bask in the radiant hormone glow.  It is as you are doing this that something moist and hard pushes insistently against your sphincter.  What is...?  The sandtrap reaches down to kiss you forcefully, pushing its tongue and hot breath into your mouth at the same time as it forces what feels like a long, lubricated, bulbous dick into your [butt].  You arch your back, but the complete relaxation the sandtrap's oil has instilled in you stops your body from clenching against the invader, and you feel no pain.[do fx buttChange(30, true, true, false)]

The creature makes soothing shushing noises into your mouth and feeds more of its bulbous length into your ass.  [if ((analCapacity() < 30))]Although the oil that coats your thoughts and reflexes with sensual supplication makes things easier, the feeling is still incredibly intense, and you grit your teeth as something round travels down the creature's ovipositor and stretches your tight ass wide.[else]Your accommodating ass feels like it was made for this purpose, and with the creature's oil soothing your thoughts and reflexes you savor the creature taking your [asshole] like this as if it were a quim.  You moan as something round travels down the creature's ovipositor and into your wet ass.[/if]  Slowly the creature begins to pick up its rhythm again, sliding in and out of your butt as it breeds you.

The sandtrap continues to make its soothing, humming sounds and caresses your [chest] and [hair] whilst it holds you firmly in its sandy grasp as it fucks you, sinking egg after egg into your [butt].  It is a process which seems to go on for minutes on end.  The creature's ovipositor rubbing you like this drives you inexorably towards your peak.  You moan and your eyes roll as the slick pressure in your bowels makes you cum, your ass flexing helplessly against the creature's strange genitals.  The oil-induced serenity and the sexual marathon the sandtrap has put you through are too much and, even with the creature still relentlessly pumping away at you, you pass out.

You awaken a while later, wearily staggering to your feet and looking around.  You are standing in a featureless stretch of desert... there is no suggestion of the sandtrap, or indeed that you are in the same place where it caught you.  A fair amount of time has passed though, judging by the sky above you.  Perhaps it was all a particularly lucid mirage?  A sensation of... fullness in your abdomen suggests otherwise.  Clutching your bowels uneasily, you make your way back to camp.[if (monster.status.Fertilized)][do fx buttKnockUp("PREGNANCY_SANDTRAP_FERTILE", "INCUBATION_SANDTRAP", 1, 1)][else][do fx buttKnockUp("PREGNANCY_SANDTRAP", "INCUBATION_SANDTRAP", 1, 1)][/if][do fx sexReward("Default", "Anal")][do stat lib += 1][do goto @camp]

<<<SCENE>>>
---
id: "sand_trap_scene.birf_sand_tarps"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:309"
todo: 1
---
Your eyes widen as a gout of oil suddenly gushes from your ass.  Before panic can set in, an incredible light-headedness overtakes you.  Dreamily, you discard your [armor] and squat.  More oil oozes out of you, and in your hazy euphoria, you scoop some of it up and rub it dreamily into your [nipple]s.  Part of you is disgusted at yourself, questioning what you are doing, but that is one voice in a million-strong chorus crooning you into total relaxation... the oil clings to your skin and seems to radiate warmth and softness.  Something round stretches your rectum wide, but in your state the sensation is practically orgasmic.[if ((gender() == 1))]  You roll your eyes to the sky and moan, [eachCock] growing hard as you push out the egg.[if ((!(isTaur()) || ((player.tallness * (5 / 6)) < cockLength(todo("player.longestCock()")))))]  Your oily hands descend upon your cock, and you massage your shaft as you feel the pressure in your bowels intensify again.[/if][else][if ((gender() == 2))]  You roll your eyes to the sky and moan, your [vag] moistening as you push out the egg.[if (!(isTaur()))]  Your oily hands push softly into your cleft, fingering your needy [clit] as you feel the pressure in your bowels intensify again.[/if][else][if ((gender() == 3))]  You roll your eyes to the sky and moan, [eachCock] growing hard and your [vagina] moistening as you push out the egg.[if (!(isTaur()))]  Your oily hands descend upon your genitals and you begin to slowly pump your shaft and finger your needy [clit] as you feel the pressure in your bowels intensify again.[/if][/if][/if][/if]

You nearly cum as egg number two squeezes out.  You DO cum when egg number three stretches you wide, blowing your mind into the empty sky.  Each egg seems to come out closer on the heels of the one before, and each time your conscious mind loses more of its ability to do anything but wallow in oil and pleasure.

You are brought to your senses by something flitting past your eyes.  You wearily brush your face and pick yourself up.  Behind you, leaking and lying in a translucent ooze, is a multitude of black, oily eggshells.  Of more note are the pale blurs which keep zipping past your head.  They look rather like the fairies who inhabit the forest, except they have six black eyes, are flat-chested and are male... no, female...?  No, male... you can't tell.  They are lithe and beautiful and have tiny, undeveloped insect abdomens hanging above their trim butts and below their dragonfly wings.  They whirr in place for a moment before keeling around and about each other excitedly like hoverflies, chattering to each other in a tongue so fast it is beyond your comprehension.[if ((player.lib < 33))]

You pick yourself up wearily, flap the flytraps you have birthed away and make your way back to camp.  This whole experience has been deeply unnerving, and you vow to make sure you don't have to repeat it.[else][if ((player.lib < 66))]

You spend a moment enjoying your post-natal haze, then haul yourself out of it, flap the flytraps you have birthed away, and make your way back to camp.  Though this experience has been deeply unnerving, you can't help but acknowledge it has also been incredibly erotic.[else]

You smile lazily, then lie back and glory in the sensual haze the oil has left you in.  After you have spent many minutes lying listening to the happy twittering of your flytrap children above you, you reluctantly get up.  You only hope that you get to experience the unearthly wonder of birthing these strange creatures again, and again, and again.[/if][/if][do fx buttChange(25, true, true, false)]
[do fx sexReward("Default", "Default", true, false)][do stat lib += 1][do stat sens += 4]

<<<SCENE>>>
---
id: "sand_trap_scene.use_sand_tarps_hands"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:348"
todo: 1
---
You bend into the sand and allow the slope to slowly carry you down to the bottom and the defeated sandtrap.  Its six eyes regard you with a mixture of lust and resentment, and as the soft powder delivers you to its side it tries to curl one pair of its hands around your thighs.  Whether this is one last attempt to drag you down or because it is trying to curry your favor somehow you don't know, but you aren't having any of it.  You catch its hands, easily overpowering it.  The monster uses its other pair of hands to try to pathetically prise itself out of your grasp; you find that its wrists are thin enough for you to reach your hands around both and hold all four of its arms quite comfortably.  You beam triumphantly at the helpless sandtrap, who glowers in response, then take a moment to look your strange conquest over.  Even up close you can't tell from its thin, fey beauty whether it is male or female.  Although it is affecting to look angry at you, its sculpted cheeks are quite flushed and there is a definite undercurrent of desire in its eyes; you suspect your display of strength and dominance appeals to it on some perverse, animalistic level.  Although its hidden insect half shifts around threateningly beneath the sand, you know that you must be holding the only usable limbs it has because it has made no attempt to move away from or kick out at you.  You look at its hands speculatively.  They are like its frame in miniature; long, slender, yet obviously nimble.  You smile again and then, looking into its face, force its hands downwards.  It tries to resist at first but it no longer has the strength, and you easily compel its quartet of hands to move where you want them to.  You make them touch your [armor], and then, moving downwards and inwards, your thigh, this time on your own terms.

"*What's the matter, sand slut?*" you ask softly.  "*I thought this is what you wanted.*"  It doesn't reply; it simply looks at you with that simmering mixture of indignation and lust.  You gently press its hands into your flesh and then release them.  "*Service me,*" you demand, simply.  It stares at you for a moment longer.

"*Yes... lion,*" it says at last, and begins to move its hands of its own accord.

<<<SCENE>>>
---
id: "sand_trap_scene.ride_dat_sand_tarp_like_its1999"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:480"
todo: 0
---
You bend into the sand and allow the slope to slowly carry you down to the bottom and the defeated sandtrap.  Its six black eyes regard you with a mixture of lust and resentment as you slowly discard your [armor], reveling in the hot desert sun upon your naked [skin].  As the soft sand delivers you to its side, it tries to curl its hands around your thighs.  Whether this is one last attempt to drag you down or because it is trying to curry your favor somehow you don't know, but you aren't having any of it.  You catch its hands, easily overpowering it.  It uses its other pair to try to pathetically prise itself out of your grasp; you find that its wrists are thin enough for you to reach your hands around both and hold all four of its arms quite comfortably.  You beam triumphantly at the helpless sandtrap, who glowers in response.  You take a moment to look your strange conquest over.  Even up close you can't tell from its thin, fey beauty whether it is male or female.  Although it is affecting to look angry at you, its sculpted cheeks are quite flushed and there is a definite undercurrent of desire in its eyes; you suspect your display of strength and dominance appeals to it on some perverse, animalistic level.  Still smiling victoriously, you bend your face into it, deliberately invading its personal space, silently demonstrating who is in charge here.  It can't hold your gaze and, blushing, looks downwards.  A flash of shiny black catches your eye beneath you.  Looking downwards you see that where its insect half meets its human half, where its cock should be, it instead has a genital slit; from this is emerging a long, black prong, dripping with clear oil.  Your show of dominance is turning this creature on, and it is powerless to disguise it.  Feeling playful, you reach down and caress its strange pseudo-cock, enjoying the feeling of the warm, sensual oil on your fingers.  The trap gasps and more of its length slides out; it must be about ten inches long all-told.  You stroke its cock until your hand is covered with its ooze, before trailing your fingers slowly up its taut, slender chest.

"*You like that, don't you, sand sissy?*"  It is breathing heavily but it still won't look into your face. "*Look me in the eye!*" As it finally does so you push your oil-covered fingers into its mouth and it moans around them as you swab its tongue and cheeks with its own grease.  You press your body against it, your [allbreasts] pushing into its own flat chest; it is powerless to resist you as its own pheromones take effect upon it, and you slowly push it backwards onto the flat of its back on the sloping sand.  You sit your moist [vag] at the base of its pseudo-cock and then slowly lead yourself back, luxuriating in pushing your [clit] up this oily slide.   It moans and shifts itself upwards needily, but you tut mockingly and stop your slow slide inches away from its tip.

"*Ask for it.*"

"*Pleasze...*" the sandtrap manages in a tiny voice.  Its slender cheeks are red and it stares hopelessly into your eyes.  You twist your thighs and very gently tease its tip with your wet opening, before once again coming to an agonising halt.  The trap almost sobs.

"*Beg for it!*"

"*Pleasze lion!  I hwill do anything for you!  I hhwill do anything to serve your body!  I am hyour slave! Just... pleasze pleasze fuck me!*" it cries out, its fluttering voice in danger of breaking up completely.  You suppose that will do.  Holding the sandtrap down, you sink your wetness down onto its long, thin length with a pleasurable sigh.[if ((vaginalCapacity() < 30))]  Its thin length is a perfect fit for your tight pussy - the slick prong slides against your inner walls like a hand into a silk glove.  After slowly working your [hips] back and forth for a while you quickly pick up a rhythm, until you are ruthlessly bucking its pseudo-penis back towards its face, giggling as you ride the creature for all it is worth.  Its willowy upper body is your plaything and you tweak its pale nipples, stroke its sensitive armpits, anything that will make it flinch and force another cute, fluttering moan out of it.[else]  Its thin length is lost in your vast pussy, and you find you have to work your [hips] hard, ruthlessly bucking its pseudo-penis back towards its face, to get what you can from it.  You spare no expense telling it how unsatisfied it leaves you, what a pathetically-sized penis it owns, more like a sissy clit really, and as you do so you tweak its pale nipples, stroke its sensitive armpits, saying or doing anything that will make it flinch and force another cute, fluttering moan out of it.[/if][do fx cuntChange(14, true, true, false)]

It can't last long against your domineering fuck and you are only minutes in when, with a trembling gasp, it thrusts itself upwards and orgasms.  Rather than ejaculate, the sandtrap's cock seems to perspire its odorless payload from all sides; oil drools out of your [vagina].  You swoon at the sensation; the stuff makes you feel like butter in the desert sun, imbuing you with a lazy, radiant sensitivity.  You grip your hips around the trap, plugging as much of the wonderful substance in on its thick base, savoring the softness it brings.  It dreamily occurs to you that whilst the creature is capable of ejaculating, it apparently can't lose its erection; the thing in your cunt is more like a stinger than anything.  This strikes you as a feature to take full advantage of.  You lean downwards and blissfully inform the sandtrap that it came instantly like the sissy it is, and the only way it can make it up to you is giving you everything it's got over the course of the next few merciless hours.  The creature is incapable of responding.  Its thin chest heaves for air as its six eyes roll to the heavens as you begin to slowly buck against it once more.

You rotate your [hips], bending the sandtrap's dick this way and that, making it push into you in every direction.  Every time it weakly attempts to thrust into you, you simply stop moving.  With you sitting on top of it and your pussy not milking it the trap is incapable of pushing itself to another peak, and eventually it stops trying and begs you with its eyes.  Its own juices are working against it however, because you are in no hurry.  You simmer in the lazy, sensual sex, tormenting the creature beneath you by slowly working your [hips] backwards and forwards, blissfully circling your clit for what seems like hours, the time elongated by the effect of the radiant pheromone oil.  When it does come, it does so entirely on your terms; mercilessly you milk it, flexing your [vagina] around its thin length repeatedly until it groans and leaks more of its fluids into you.  You woozily drift your hand into the clear oil oozing out onto the sandtrap's flat abdomen before forcing it to lick your fingers, keeping it well sedated.

You force the trap to orgasm like this two, three more times before you begin to pick up towards your own high.  Your thighs batter a fierce rhythm into the creature as red mist takes over, deep instinct forcing you into haste.  When you finally reach climax it feels like the crescendo of a long, beautiful song.  You cry out at the sky, sweat beading your skin as your innards clench over and over, spurting girl cum over the sandtrap's abdomen, covering it with your combined, sticky sex.[if (hasCock())]  [EachCock] flexes in delicious concert with your quim, spurting jizz onto the trap's chest and face.[/if]

In an amplified post-coital euphoria, you slide off the sandtrap, almost falling straight over- you have been at it so long you've lost sensation in your [legs].  You slowly redress and then, before you take your leave, kneel next to the sandtrap's head.  It is still lying with its arms spread-eagled upon the slope, its abused, wilted oil prong slowly retracting, looking semi-comatose.  Smiling, you stroke its brow until it looks up and focuses on you.

"*What do you say, slave?*"

It takes the creature several moments to gather its wits.  "*Th-thank you, lion.*"  Glowing with satisfaction, you begin the climb out of your conquest's hole and back towards camp.[do fx sexReward("Cum", "Vaginal")][do stat sens += -(1)][do goto @camp]

<<<SCENE>>>
---
id: "sand_trap_scene.stick_wang_in_sandgina"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:507"
todo: 1
---


<<<SCENE>>>
---
id: "sand_trap_scene.naga_threesome_with_sand_trap"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:551"
todo: 1
---
You slowly slither down to the bottom of the pit, your long patterned tail undulating in the sand, until you are by the sandtrap's side.  There is a mixture of fear and lust in its eyes as it regards your sinuous form; you slowly prise yourself out of your [armor].  You're not quite sure what you want to do with your lean, tender prize yet, so you follow what your snake instincts, speaking to you in the warm hush of your scales brushing through the sand, tell you to do.  The sandtrap murmurs in disquiet as you pass yourself around its willowy upper body, your tail looping first its abdomen and then its flat breasts, strong, muscular coils easily overcoming the struggles of its four thin arms.  Soon its upper frame is swaddled in your lower body.  It scowls at you and you beam back, displaying your fangs, enjoying the sight and feeling of this former aggressor entirely at your mercy.[if ((flag.SANDTRAP_NAGA_3SOME == 0))]

A small cough from above you makes you start.  Looking up you are startled to see the desert naga peering down at the two of you.  Anxiety vies with amusement on her face.

"*I heard fighting and I heard you,*" she says, in your lonely, shared tongue.  "*I thought you might need help.*"  She gestures with disdain at the creature held in your coils, the six eyes of whom are bulging with fright at the sight of the pair of you.  "*I have encountered these creatures before.  They do... bad things if you let them surprise you.*"  She twists her mouth, and you do the math yourself.

As you languidly corkscrewing your coils around your prize, you ask the Naga if she's in the mood for revenge against all the bad things he's done.  She blinks, and then smiles warmly.  "*We *are* of one blood, you and I,*" she says fondly, as she slowly slides down to join you.[else]

You look up and are somehow unsurprised to see that whilst you were twining yourself around the sandtrap, you gained a spectator.  You look into the eyes of the desert naga seated above you and the two of you smile; there's no need for words.  She sinuously descends into the pit, the sandtrap moaning in its fluttery voice at the sight of her.[/if]

"*Here, lover, allow me.*"

You loosen your coils and allow her to trade places with you, enjoying the feeling of your warm leathery scales brushing against hers.

"*Liszten, why don't hwwe call it a draw?*" says the sandtrap in a fluttering squeak as it helplessly clutches at the reptilian flesh roiling over and around it.  "*I can szee you two would rather be alone, a-and I've got plazes to be, szo...*"

"*Shush now, prey creature.*"  The naga has wrapped one coil around its abdomen and has positioned itself so her face and genital slit confront the sandtrap's own.  You lie on your own coils and watch.  The naga looks into the sandtrap's black eyes and then slowly and sinuously begins to move her lean body backwards and forwards, backwards and forwards, dancing like a flowing ribbon whilst keeping her head still, staring flatly into the sandtrap's face.

"*That's it, prey creature, deeper and deeper you go... you are feeling so soft and helpless, and it feels so good to let go and sink, deeper and deeper... I am so much bigger than you, so much more powerful, and that feels right, so soft and warm and right for me to tower above you and move you as I wish,*" she hisses huskily as she dances, her pert breasts palpitating gently.  You doubt the sandtrap can understand her - it occurs to you that this display is as much for your benefit as it is for the trap - but you see the fear bleed out of the creature's eyes, its sculpted jaw gently sagging as an expression of dozy serenity creeps over it.  The naga smiles and then, still staring into its eyes, hisses a long, wet, intimate sound whilst gently touching the creature's genital slit.  The sandtrap moans softly and lies back onto the sand, sliding its black, oily sex out of its hiding place.  Soon its ten-inch pheromone cock prong is gently poked against the naga's skin.  The sandtrap makes no attempt to guide it into the naga's own genital slit, nor makes any needy movements or sounds; its eyes are miles away, its will subsumed entirely by the naga's.  Your lover smiles a pleased smile, gently stroking her victim's jaw line.

"*Good,*" she says.  "*Now, prey creature, whilst I take my satisfaction from you, you will give the best sex your mouth is capable of to my friend here.  Perform well and who knows... perhaps we will show mercy and let you go.*"  You know a cue when you hear one, and work your reptilian body around the sandtrap again, this time from the other end.  Balancing your upper half above its head on the coils you don't use to curl around the creature's chest, slithering down its face, sighing as you open your own slit and expose yourself to the warm desert air.

<<<SCENE>>>
---
id: "sand_trap_scene.sand_trap_bad_end"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fight", "goto": "sand_trap_scene.sand_trap_bad_end_fight"}, {"label": "Desztiny", "goto": "sand_trap_scene.desztiny"}, {"label": "Leave", "goto": "sand_trap_scene.leave_sand_trap_bad_end"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:627"
todo: 0
---
Once again, you find yourself wandering back to the desert.  For all that it is a treacherous, barren wasteland, you feel an odd allure to the place; your feet seem to know where to take you as you walk far from the relative sanctuary of Tel'Adre, far from the slithering grounds of the Naga, your mind somewhere in the mercilessly clear sky.  Your thoughts bubble and seethe into a froth high up there above your vacant body; there is an odd... swarming sensation to them, as if they were reaching out to touch the tips of other consciences just like your own.  You feel an awakening yearning to join, a loneliness, a want to become more than the tiny speck in the desert that you are.

You start and come to your senses as your feet point downwards into a shifting pit.  Out in the middle of nowhere, you have led yourself to a Sandtrap.  It lazily trails its hands in the sand at the bottom of its hollow and grins up at you, its face shimmering between genders.  There is something... knowing in its smile.  You try and collect yourself a bit.  Why didn't the creature try and surprise you?  Somehow the sight of it sitting there brazenly, waiting for you, is more eerie than if it had tried to suck you into its trap.

"*My people have stories about wanderers like you,*" the androgyne says softly, its multiple black eyes looking into your own black orbs.  "*It has been so long since we had such a one as you, and we were so winnowed by the soulless lions of the mountains, that your kind have passed into legend.  Surface scratchers who not only bear our children, but choose to do so willingly; who drink the fluids we gift them to become of our flesh; who come back to our lands time and again, answering a call only they can hear.*"  The creature opens all four of its arms to you, beaming triumphantly.  "*You need only to take the final step, Flytrap.  Come to me, and embrace your desztiny.*"

You stand at the lip of the Sandtrap's hollow, shaking your head, trying to make sense of what it is saying.  It's talking nonsense...isn't it?  Again you feel light-headed, your thoughts a lonely cloud of bees without a hive.  They have no purpose, and the Sandtrap is offering you one... but don't you already have a purpose?  Not as good a purpose as this one.  Not as right a purpose, one that perfectly suits what your body has become...  [if (hasCock())][EachCock] hardens and your thin frame feels aflame, barely understood impulses deep within you begging you to walk down and submit to the Sandtrap's will.  [else][if (hasVagina())]Your [vagina] moistens and your thin frame feels aflame, barely understood impulses deep within you begging you to walk down and submit to the Sandtrap's will.  [/if][/if]You inhale hard and try to clear your head, forcing yourself not to sleepwalk downwards into the Sandtrap's waiting embrace.  The creature doesn't seem to mind your hesitation; it smiles softly and confidently, waiting for you with the infinite patience of its kind.  You need to make a choice here fast, before your burning body makes it for you.

<<<SCENE>>>
---
id: "sand_trap_scene.sand_trap_bad_end_fight"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:647"
todo: 0
---
You shake yourself out of your fog, clench your [weapon] and grit your teeth.  You are your own person, dammit, and you will show this creature just what that means!  The Sandtrap slowly lowers its arms and looks at you with almost parental disappointment as you march into its pit with the obvious intention of beating the crap out of it.  "*You want to dance again, Flytrap?*" it sighs.  "*I would prefer that you look at yourself and accept what you are, but I will force you to accept it if that is what you wish.*"[do combat SandTrap]

<<<SCENE>>>
---
id: "sand_trap_scene.leave_sand_trap_bad_end"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:656"
todo: 0
---
With some effort you break your stare with the Sandtrap, turn away and step back towards camp, resolving to leave this disturbing scenario with its disturbing thoughts behind.

"*I understand, Flytrap,*" a calm voice reaches you from behind.  "*You need time to think things over and truly recognise what you are.  I know you will come back.  You always do.*"

<<<SCENE>>>
---
id: "sand_trap_scene.desztiny"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:665"
todo: 0
---
The Sandtrap is right.  What your body and subconscious are telling you is so right.  At your acceptance of what the creature is saying warmth floods through your body; your mind bubbles as blood rushes towards your skin, making you feel incredibly sensitive, incredibly sexual.  [if (hasCock())]Your cock strains upwards and you moan; feeling as sensitive as you do, you are both desperate to be touched and desperate not to be.  [else][if (hasVagina())]You feel but barely hear the drip of moisture on the sand, both your [asshole] and [vagina] beading with oily need.  [/if][/if]It seems incredible, as you stumble slowly downwards, feeling every grain of sand underneath your receptive feet, that barely seconds ago you were even considering not doing this.  It dully occurs to you that there was a reason for that, that you had a purpose.  What is your purpose? You feel like you are shedding whatever that was like an old skin as you walk downwards, discarding an old, directionless life, becoming something newer and raw and purposeful.  You practically throw yourself into the waiting embrace of the Sandtrap, moaning softly as you press your hands against its supple body and feel its quartet of hands slowly explore your back, your nape, your thin wings, your [butt].  You feel like you've come home.

"*Good [if (gender() != 2)]boy[else]girl[/if],*" says the Sandtrap, giggling slightly as it caresses you.  "*Of course, that word doesn't mean anything to you anymore.*"  You blearily look into its thin, beautiful face to ask what it means by that, and the creature takes the opportunity to plunge its tongue into your unresisting mouth.

Its lips move a slippery friction against yours as it twines its tongue around yours and begins to work glands deep in its gourd, trickling oil into your mouth.  It holds the back of your head kindly yet firmly as it does this, as if it were feeding you, but there is no need for it to apply any pressure at all.  You are nothing but a vessel for it, accepting what it is doing to you without question; you know nothing but the texture of oil and the creature's tongue pushing into you.  Your willingness is rewarded by making the Sandtrap's fluids flow swifter; it smiles against your face before gushing oil into your mouth in a torrent.  At the very edge of your awareness, you feel the sand parting around your feet, of the Sandtrap pushing you slowly downwards, of the delicious feeling of an infinity of warm particles against your "thighs"; but this is as nothing to the warm ooze sliding down your throat, intensifying your sensitivity, making you gasp and pull away and gush fluids of your own against the Sandtrap, before being pushed back into its dripping mouth with that insistent, loving pressure.  You drink, and drink, and drink, transfixed by a kiss which is more like suckling at a teat...

You start and wake.  Groggily you get to your feet, and look around.  You are out in a featureless tract of the desert; there doesn't seem to be anyone around, and the sun is sinking slowly towards the dunes.  The Sandtrap let you go! You are free to return to your quest.  What was that again? You strain your mind against the layers of wooziness that cosset you, and you feel your thoughts once again flow into the high sky above you, throb and meld with others.  You feel a deep urge seize you from somewhere else, encompass your soft thoughts and thrust into you with a dominant demand and you gasp[if ((gender() > 0))], feeling your [if (hasCock())]cock harden[else]vagina dribble[/if][/if].  Yes.  You remember your quest.

You flit around the desert until you find what you are looking for.  A lone, purple shape, trailing along the dunes, throwing glances around himself uneasily - an incubus, almost certainly one of the oasis demons who has wandered away from the pack.  You land quietly behind him, tuck your wings behind your back and then feel your face shimmer, taking on a look of young, naive femininity, before you call out to him.  He turns, a look of relief melting into poorly disguised lechery as he hurries towards you.  He sees a way out of this treacherous wasteland and a free fuck at the end of it, and he gladly follows you as you beckon him towards yourself.

His expression only changes when his cloven hoof sinks ten inches into the sand, and he lets out a deliciously despairing wail as the desert floor collapses all around him and drags him down into the waiting arms of a Sandtrap.  The androgyne smiles up at you perched upon the lip of its nest as it pushes the incubus down into the sandy mire, and you feel incredible euphoria.  Approval soaks into you from the sky above and the mere fact that you have fulfilled your purpose, that the dominant caste are pleased with you, has you kneeling upon the sand, stroking your [nipple][if (hasCock())] and masturbating [oneCock] desperately[else][if (hasVagina())] and fingering your [vagina] desperately[/if][/if].  But, of course, as a fresh dominant urge takes you and drags you reluctantly from your needy genitals, there is much still left to be done.

You spend the rest of your life fulfilling the duties of a Flytrap, leading unsuspecting wanderers of the desert into the grasp of the Sandtraps.  When times are lean you gladly submit to the Sandtraps yourself - gleefully allow them to pump your moist, obedient ass full of eggs.  They don't have to do that too often though, because you quickly become an absolute master at fooling travellers with your looks; able to sense what even the most cautious want to see and becoming it at the twitch of a wing, the ultimate desert mirage.  Before too long the air of Mareth's desert and plains become full of little Flytraps, their reaches treacherously pregnant with shifting Sandtraps, deadly even to the demons; you are joined by many others who willingly submit to the warm oil and the thoughts in the sky.  You have fulfilled your desztiny.[do fx gameOver()]

<<<SCENE>>>
---
id: "sand_trap_scene.lose_last_fight_with_sand_trap"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:679"
todo: 0
---
"*Hhhhhyou are brave, little Flytrap, and hyou dance well,*" says the Sandtrap, color high in its cheeks as it strokes your face, the rest of you buried securely underneath the sand.  "*But it is time to put reckless foolishnessz behind you.*"  Don't you think?  "*After all, hyou have much important wwwork to do.*"  Isn't that right?  You blink.  How is it doing that?  Did it... open its mouth at all?  The Sandtrap smiles at you with terrible understanding in its black eyes as you struggle.  You may deny it, "*but hhhyou are one of usz, now.  In body,*" and in mind.  You shake your head and try and focus, but it is impossible.  The trance-like state you felt out in the desert has returned, and you can't focus on anything except that feeling of loneliness... of lacking a purpose.  That is what is wrong here, you lack a purpose and you feel so empty, a vessel that needs to be filled, in need of a warm, loving hand upon you, turning you and pointing where you need to go... like the hand brushing your face now.  You look up at the Sandtrap, trying to beg it with your eyes to explain what is going on, and it answers you by taking your head into its hands, bending in and kissing you deeply.

Its lips move a slippery friction against yours as it twines its tongue around yours and begins to work glands deep in its gourd, trickling oil into your mouth.  It holds the back of your head kindly yet firmly as it does this, as if it were feeding you, but there is no need for it to apply any pressure at all.  You are nothing but a vessel for it, accepting what it is doing to you without question; you know nothing but the texture of oil and the creature's tongue pushing into you.  Your willingness is rewarded by making the Sandtrap's fluids flow swifter; it smiles against your face before gushing oil into your mouth in a torrent.  At the very edge of your awareness, you feel the sand parting around your feet, of the Sandtrap pushing you slowly downwards, of the delicious feeling of an infinity of warm particles against your "thighs"; but this is as nothing to the warm ooze sliding down your throat, intensifying your sensitivity, making you gasp and pull away and gush fluids of your own against the Sandtrap, before being pushed back into its dripping mouth with that insistent, loving pressure.  You drink, and drink, and drink, transfixed by a kiss which is more like suckling at a teat...

You start and wake.  Groggily you get to your feet, and look around.  You are out in a featureless tract of the desert; there doesn't seem to be anyone around, and the sun is sinking slowly towards the dunes.  The Sandtrap let you go! You are free to return to your quest.  What was that again? You strain your mind against the layers of wooziness that cosset you, and you feel your thoughts once again flow into the high sky above you, throb and meld with others.  You feel a deep urge seize you from somewhere else, encompass your soft thoughts and thrust into you with a dominant demand and you gasp[if ((gender() > 0))], feeling your [if (hasCock())]cock harden[else]vagina dribble[/if][/if].  Yes.  You remember your quest.

You flit around the desert until you find what you are looking for.  A lone, purple shape, trailing along the dunes, throwing glances around himself uneasily - an incubus, almost certainly one of the oasis demons who has wandered away from the pack.  You land quietly behind him, tuck your wings behind your back and then feel your face shimmer, taking on a look of young, naive femininity, before you call out to him.  He turns, a look of relief melting into poorly disguised lechery as he hurries towards you.  He sees a way out of this treacherous wasteland and a free fuck at the end of it, and he gladly follows you as you beckon him towards yourself.

His expression only changes when his cloven hoof sinks ten inches into the sand, and he lets out a deliciously despairing wail as the desert floor collapses all around him and drags him down into the waiting arms of a Sandtrap.  The androgyne smiles up at you perched upon the lip of its nest as it pushes the incubus down into the sandy mire, and you feel incredible euphoria.  Approval soaks into you from the sky above and the mere fact that you have fulfilled your purpose, that the dominant caste are pleased with you, has you kneeling upon the sand, stroking your [nipple][if (hasCock())] and masturbating [oneCock] desperately[else][if (hasVagina())] and fingering your [vagina] desperately[/if][/if].  But, of course, as a fresh dominant urge takes you and drags you reluctantly from your needy genitals, there is much still left to be done.

You spend the rest of your life fulfilling the duties of a Flytrap, leading unsuspecting wanderers of the desert into the grasp of the Sandtraps.  When times are lean you gladly submit to the Sandtraps yourself - gleefully allow them to pump your moist, obedient ass full of eggs.  They don't have to do that too often though, because you quickly become an absolute master at fooling travellers with your looks; able to sense what even the most cautious want to see and becoming it at the twitch of a wing, the ultimate desert mirage.  Before too long the air of Mareth's desert and plains become full of little Flytraps, their reaches treacherously pregnant with shifting Sandtraps, deadly even to the demons; you are joined by many others who willingly submit to the warm oil and the thoughts in the sky.  You have fulfilled your desztiny.[do fx gameOver()]

<<<SCENE>>>
---
id: "sand_trap_scene.sand_trap_bad_end_finale"
npc: "sand_trap_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandTrapScene.as:687"
todo: 0
---
Its lips move a slippery friction against yours as it twines its tongue around yours and begins to work glands deep in its gourd, trickling oil into your mouth.  It holds the back of your head kindly yet firmly as it does this, as if it were feeding you, but there is no need for it to apply any pressure at all.  You are nothing but a vessel for it, accepting what it is doing to you without question; you know nothing but the texture of oil and the creature's tongue pushing into you.  Your willingness is rewarded by making the Sandtrap's fluids flow swifter; it smiles against your face before gushing oil into your mouth in a torrent.  At the very edge of your awareness, you feel the sand parting around your feet, of the Sandtrap pushing you slowly downwards, of the delicious feeling of an infinity of warm particles against your "thighs"; but this is as nothing to the warm ooze sliding down your throat, intensifying your sensitivity, making you gasp and pull away and gush fluids of your own against the Sandtrap, before being pushed back into its dripping mouth with that insistent, loving pressure.  You drink, and drink, and drink, transfixed by a kiss which is more like suckling at a teat...

You start and wake.  Groggily you get to your feet, and look around.  You are out in a featureless tract of the desert; there doesn't seem to be anyone around, and the sun is sinking slowly towards the dunes.  The Sandtrap let you go! You are free to return to your quest.  What was that again? You strain your mind against the layers of wooziness that cosset you, and you feel your thoughts once again flow into the high sky above you, throb and meld with others.  You feel a deep urge seize you from somewhere else, encompass your soft thoughts and thrust into you with a dominant demand and you gasp[if ((gender() > 0))], feeling your [if (hasCock())]cock harden[else]vagina dribble[/if][/if].  Yes.  You remember your quest.

You flit around the desert until you find what you are looking for.  A lone, purple shape, trailing along the dunes, throwing glances around himself uneasily - an incubus, almost certainly one of the oasis demons who has wandered away from the pack.  You land quietly behind him, tuck your wings behind your back and then feel your face shimmer, taking on a look of young, naive femininity, before you call out to him.  He turns, a look of relief melting into poorly disguised lechery as he hurries towards you.  He sees a way out of this treacherous wasteland and a free fuck at the end of it, and he gladly follows you as you beckon him towards yourself.

His expression only changes when his cloven hoof sinks ten inches into the sand, and he lets out a deliciously despairing wail as the desert floor collapses all around him and drags him down into the waiting arms of a Sandtrap.  The androgyne smiles up at you perched upon the lip of its nest as it pushes the incubus down into the sandy mire, and you feel incredible euphoria.  Approval soaks into you from the sky above and the mere fact that you have fulfilled your purpose, that the dominant caste are pleased with you, has you kneeling upon the sand, stroking your [nipple][if (hasCock())] and masturbating [oneCock] desperately[else][if (hasVagina())] and fingering your [vagina] desperately[/if][/if].  But, of course, as a fresh dominant urge takes you and drags you reluctantly from your needy genitals, there is much still left to be done.

You spend the rest of your life fulfilling the duties of a Flytrap, leading unsuspecting wanderers of the desert into the grasp of the Sandtraps.  When times are lean you gladly submit to the Sandtraps yourself - gleefully allow them to pump your moist, obedient ass full of eggs.  They don't have to do that too often though, because you quickly become an absolute master at fooling travellers with your looks; able to sense what even the most cautious want to see and becoming it at the twitch of a wing, the ultimate desert mirage.  Before too long the air of Mareth's desert and plains become full of little Flytraps, their reaches treacherously pregnant with shifting Sandtraps, deadly even to the demons; you are joined by many others who willingly submit to the warm oil and the thoughts in the sky.  You have fulfilled your desztiny.[do fx gameOver()]

<<<SCENE>>>
---
id: "sand_witch_scene.encounter"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sand_witch_scene.allow_sand_witch_magic", "if": "(!(fn(\"exgartuan.dickAwake\"))) && (!(todo(\"player.blockingBodyTransformations()\")))"}, {"label": "No", "goto": "sand_witch_scene.refuse_sand_witch_magic", "if": "(!(fn(\"exgartuan.dickAwake\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:39"
todo: 2
---
A strange woman seems to appear from the dunes themselves.  She identifies herself as a sand witch, and politely asks if she can cast a spell on you.[if (fn("exgartuan.dickAwake"))]

The [armor] covering your lower half hits the ground, as if yanked down by magic.  Your [cock] pulsates darkly, growing rigid in seconds as the demon within you takes over.  It barks, "*Fuck, how about I cast my spell on you baby?*"

The sandwitch [if ((player.cor < 50))]and you both turn crimson[else]turns crimson[/if] as you yank your [armor] back into place.  You're in charge here, not some possessed appendage!   Exgartuan yells something snide, but it's muffled too much to understand.  You look up in time to sidestep an attack from the Sand Witch.  It looks like you'll have to fight her![do combat SandWitch][/if]

<<<SCENE>>>
---
id: "sand_witch_scene.allow_sand_witch_magic"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:60"
todo: 5
---
[if ((player.hairColor == "sandy blonde"))]She smiles wickedly and intones, "*Tresed eht retaw llahs klim ruoy.*"

[if (((breastRows() == 0) || (biggestTitSize() == 0)))][do stat sens += 2][do stat lust += 1][/if][if (((biggestTitSize() >= 1) && (biggestTitSize() <= 2)))]Your breasts suddenly balloon outwards, stopping as they reach a perfectly rounded C-cup.  [do stat sens += 1][do stat lust += 1][/if][if ((nipplesPerBreast(0) < 1))]Two dark spots appear on your chest, rapidly forming into sensitive nipples.  [do stat sens += 2][do stat lust += 1][/if][if ((biggestLactation() > 0))]A strong pressure builds in your chest, painful in its intensity.  You yank down your top as [if ((biggestLactation() < 2))]powerful jets of milk spray from your nipples, spraying thick streams over the desert sands.  You moan at the sensation and squeeze your tits, hosing down the tainted earth with an offering of your milk.  You blush as the milk ends, quite embarassed with your increased milk production.  [/if][if (((biggestLactation() >= 2) && (biggestLactation() <= 2.6)))]eruptions of milk squirt from your nipples, hosing thick streams everywhere.  The feeling of the constant gush of fluids is very erotic, and you feel yourself getting more and more turned on.  You start squeezing your breasts as the flow diminishes, anxious to continue the pleasure, but eventually all good things come to an end.  [/if][if (((biggestLactation() > 2.6) && (biggestLactation() < 3)))]thick hoses of milk erupt from  your aching nipples, forming puddles in the sand.  You smile at how well you're feeding the desert, your milk coating the sand faster than it can be absorbed.  The constant lactation is pleasurable... in a highly erotic way, and you find yourself moaning and pulling on your nipples, totally outside of your control.  In time you realize the milk has stopped, and even had time to soak into the sands.  You wonder at your strange thoughts and pull your hands from your sensitive nipples.  [/if][if ((biggestLactation() >= 3))]you drop to your knees and grab your nipples.  With a very sexual moan you begin milking yourself, hosing out huge quantities of milk.  You pant and grunt, offering as much of your milk as you can.  It cascades down the dune in a small stream, and you can't help but blush with pride... and lust.  The erotic pleasures build as you do your best to feed the desert of all your milk.  You ride the edge of orgasm for an eternity, milk everywhere.  When you come to, you realize you're kneeling there, tugging your dry nipples.  Embarrassed, you stop, but your arousal remains.  [/if][if ((biggestLactation() < 3))][do fx boostLactation(0.75)]Your breasts feel fuller... riper... like your next milking could be even bigger.  [/if][do stat lib += 1][do stat sens += 4][do stat lust += 15][/if][if ((biggestLactation() == 0))]A pleasurable release suddenly erupts from your nipples!  Streams of milk are spraying from your breasts, soaking into the sand immediately.  It stops all too soon, though the witch assures you that you can lactate quite often now.  [do fx boostLactation(1)][do stat lib += 0.5][do stat sens += 1][do stat lust += 10][/if]The sand-witch smiles and thanks you for your offering.  You notice her dress is damp in four spots on the front.  [if (!(todo("rapedBefore")))]You wonder at what her robes conceal as she vanishes into the dunes.[else][if ((player.cor <= 33))]You are glad to avoid servicing her again as she vanishes into the dunes.[else][if ((player.cor <= 66))]You wonder if you should've resisted and tried for some sex as she departs.[else]You wish you had said no, so you could fuck with her and her magnificent quartet of breasts some more.[/if][/if][/if][else]She smiles wickedly and intones, "*nuf erutuf rof riah ydnas, nus tresed eht sa ydnas.*"

You feel a tingling in your scalp, and realize your hair has become a sandy blonde![/if]

<<<SCENE>>>
---
id: "sand_witch_scene.refuse_sand_witch_magic"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:119"
todo: 0
---
With an inarticulate scream of rage, the Sand Witch attacks![do combat SandWitch]

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_rape"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:126"
todo: 8
---
[do fx clearStatuses(false)][if ((player.lust >= maxOverLust()))][if (((biggestTitSize() >= 9) && (biggestLactation() >= 3)))]Overwhelmed by the intense pleasure caused by the vibrating sphere inside your body, you fall to your knees.

You whimper pathetically, desperate to cum, as the Sand Witch steps nearer to you and gently strokes your face. She smiles cruelly and lets her hands drop down to your chest, then tears your top away, letting your huge breasts bounce free. The mysterious woman firmly rubs and kneads them, making you gasp and writhe, until she starts lightly flicking your painfully hard nipples. You edge closer and closer to orgasm, panting like a whore while the witch teases you with her hands and magic.

Just before you cum, she leans down to whisper to you, tickling your ear with her warm breath: "*Evals klim ym emoceb llahs uoy.*"

A familiar pressure builds in your chest, but it's far stronger than ever before. You feel your breasts swell rapidly, and milk sprays from your nipples, splattering you and the witch with white droplets. Your eyes roll back and your tongue hangs out as you cum, mind nearly breaking from the world-shattering orgasm that thunders through you.

You black out.[do goto sand_witch_scene.sand_witch_bad_end][else]Your wobbly legs give out underneath you as your body's will to fight evaporates.

[if ((todo("player.hairColor.indexOf('sandy blonde')") != -(1)))]The Sand Witch smiles wickedly and intones, "*Tresed eht retaw llahs klim ruoy.*"

[if (((breastRows() == 0) || (biggestTitSize() == 0)))]You grow a perfectly rounded pair of C-cup breasts!  [if ((breastRows() == 0))][do fx createBreastRow()][/if][do stat sens += 2][do stat lust += 1][/if][if (((biggestTitSize() > 0) && (biggestTitSize() < 3)))]Your breasts suddenly balloon outwards, stopping as they reach a perfectly rounded C-cup.  [do stat sens += 1][do stat lust += 1][/if][if ((averageNipplesPerBreast() < 1))]A dark spot appears on each breast, rapidly forming into a sensitive nipple.  [do stat sens += 2][do stat lust += 1][/if][if ((biggestLactation() > 0))]A strong pressure builds in your chest, painful in its intensity.  You yank down your top as [if ((biggestLactation() < 2))]powerful jets of milk spray from your nipples, spraying thick streams over the desert sands.  You moan at the sensation and squeeze your tits, hosing down the tainted earth with an offering of your milk.  You blush as the milk ends, quite embarassed with your increased milk production.  [/if][if (((biggestLactation() >= 2) && (biggestLactation() <= 2.6)))]eruptions of milk squirt from your nipples, hosing thick streams everywhere.  The feeling of the constant gush of fluids is very erotic, and you feel yourself getting more and more turned on.  You start squeezing your breasts as the flow diminishes, anxious to continue the pleasure, but eventually all good things come to an end.  [/if][if (((biggestLactation() > 2.6) && (biggestLactation() < 3)))]thick hoses of milk erupt from your aching nipples, forming puddles in the sand.  You smile at how well you're feeding the desert, your milk coating the sand faster than it can be absorbed.  The constant lactation is pleasurable... in a highly erotic way, and you find yourself moaning and pulling on your nipples, totally outside of your control.  In time you realize the milk has stopped, and even had time to soak into the sands.  You wonder at your strange thoughts and pull your hands from your sensitive nipples.  [/if][if ((biggestLactation() >= 3))]you drop to your knees and grab your nipples.  With a very sexual moan you begin milking yourself, hosing out huge quantities of milk.  You pant and grunt, offering as much of your milk as you can.  It cascades down the dune in a small stream, and you can't help but blush with pride... and lust.  The erotic pleasures build as you do your best to feed the desert all of your milk.  You ride the edge of orgasm for an eternity, milk everywhere.  When you come to, you realize you're kneeling there, tugging your dry nipples.  Embarrassed, you stop, but your arousal remains.  [/if][if ((biggestLactation() < 3))][do fx boostLactation(0.7)]Your breasts feel fuller... riper... like your next milking could be even bigger.  [/if][do stat lib += 1][do stat sens += 4][do stat lust += 15][/if][if ((biggestLactation() == 0))]A pleasurable release suddenly erupts from your nipples!  Twin streams of milk are spraying from your breasts, soaking into the sand immediately.  It stops all too soon, though the witch assures you that you can lactate quite often now.  [do fx boostLactation(1)][do stat lib += 0.5][do stat sens += 1][do stat lust += 10][/if]

The witch whispers into your ear, "*I ALWAYS get what I want, dear...*"[else]The Sand Witch smiles wickedly and intones, "*nuf erutuf rof riah ydnas, nus tresed eht sa ydnas.*"

You feel a tingling in your scalp, and realize your hair has become a sandy blonde!

The witch whispers into your ear, "*I ALWAYS get what I want, dear...*"[/if]  You hear the soft impact of her robe upon the sands and cannot resist a peek at your captor.  You turn to behold a curvy, dark-skinned beauty, whose form is dominated by a quartet of lactating breasts.  Somewhere in your lust fogged mind you register the top two as something close to double-D's, and her lower pair to be about C's.  She smiles and leans over you, pushing you to the ground violently.

She turns over you and drops down, planting her slick honey-pot firmly against your mouth.  Her scent is strong, overpowering in its intensity.  Your tongue darts out for a taste and finds a treasure trove of sticky sweetness.  Instinctively you tongue-fuck her, greedily devouring her cunny-juice, shoving your tongue in as far as possible before suckling at her clit.  Dimly you feel the milk spattering over you, splashing off you and into the warm desert sands.  Everywhere the milk touches feels silky smooth and sensitive, and your hands begin stroking your body, rubbing it in as the witch sprays more and more of it.  You lose track of time, orgasming many times, slick and sticky with sexual fluids.[do fx sexReward("milk")][do stat lib += 1][do stat sens += 5][do goto @camp][/if][else][if (((biggestTitSize() >= 9) && (biggestLactation() >= 3)))]You stagger and fall to one knee, too overcome by pain to keep fighting.

As your vision wavers with exhaustion, the witch strides towards you, seeming to glide across the sand. Your consciousness starts to fade, and you see the exotic woman lick her lips and smile cruelly, staring at your generous breasts.

The last thing you hear before passing out is a mysterious spell, murmured right into your ear in a low, throaty whisper: "*Evals klim ym emoceb llahs uoy.*"

You dream of walking proudly through the desert, enormous rack jiggling shamelessly with every step, and of tempting nubile young champions to wrap their lips around your nipples and drink. Your sleep becomes fevered as your dreams grow more and more corrupt - you dream of using dark magic to lactate succubus milk, and of your former friends from Ingnam greedily drinking your enhanced milk until their bellies strain to contain it all, then going wide-eyed as pound after pound of breast-flesh suddenly swells upon their chests...[do goto sand_witch_scene.sand_witch_bad_end][else]
**You fall, defeated by the Sand Witch!**

[do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "sand_witch_scene.sand_witch_bad_end"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:212"
todo: 0
---
[if (isAlraune())][do goto unique_sex_scenes.alraune_dungeon_bad_end][else]You awaken in a candlelit stone shrine of some sort, resting naked and facedown on some warm, comfortable body pillows. Remembering your fight against the witch, you hurriedly try to get up, only to gasp with surprise when a painful weight pulls on your chest. Glancing down to find the source of the weight, you blink with shock, then fight rising panic – the "pillows" that you are lying on are your own breasts, swollen to such a size that you cannot possibly lift them!

"*Hello, my beautiful pet,*" says a familiar voice. Looking to your front – and trying not to notice the vast expanse of cleavage that dominates the lower half of your vision – you see the Sand Witch sitting, nude, in a large granite basin set into the floor just in front of you. She smirks when she sees how your eyes avoid resting on your obscenely massive bust.

"*What's wrong? Don't you like them?*" The witch leans toward you and roughly tugs on one huge nipple, causing you to yelp with surprise and pleasure. "*I'm afraid that's too bad. You offered yourself to me, and now you are mine, all mine, forever.*" She slowly rubs her hands over your colossal bosom, crooning with approval as you squirm and bite your lip. "*Mmm, yes... first, you will give me a bath.*"

You hardly have time to wonder what she means before a familiar, hugely intense pressure builds in your chest...[do goto sand_witch_scene.sand_witch_bad_end_part_two][/if]

<<<SCENE>>>
---
id: "sand_witch_scene.sand_witch_bad_end_part_two"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: "sand_witch_scene.sand_witch_bad_end_part_three"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:226"
todo: 0
---
With an audible gurgling noise, your breasts begin to fill with prodigious quantities of milk. Your eyes widen in amazement when you feel your tits swelling, filling, pumping up to their limits. It feels shockingly pleasurable and somehow almost right, like you were meant to have these shamefully huge, milk-filled titties. As you watch the soft flesh stretch taut, your breasts fatten into a very round shape beneath you, and the pleasurable sensation becomes a painful feeling of urgency.

For a moment nothing happens, and you are surprised that your nipples are not leaking milk. The Sand Witch smiles at you, leaning to rest her arms and chin on your overstressed tits, and speaks: "*Ask to be milked, slave.*" Appalled, you shake your head, then grit your teeth and moan as you realize that the pressure in your chest is still building up, becoming unbearably painful. The witch patiently repeats herself, staring directly into your eyes, and you are struck by the awful knowledge that you are likely to be trapped here forever.

<<<SCENE>>>
---
id: "sand_witch_scene.sand_witch_bad_end_part_three"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:233"
todo: 0
---
Something breaks within your soul, accompanied by a strangled sob. Tears of humiliation trickle down your face as you part your quivering lips. "*Please milk me, Mistress. Your slave needs to be milked.*"

[if (perk.MarblesMilk)]No sooner have you spoken before a torrent of milk spurts from each of your nipples, but the effect isn't as pleasurable as it used to be; in fact you're starting to feel very weak.  The Sand Witch looks at you in confusion as the stream of milk from your massive breasts quickly slows and your breasts start to shrivel up.

Trying to figure out why you feel so incredibly weak, you think back on what might have caused this.  When was the last time you had some of Marble's milk?  Feeling your body start to wither away, the realization hits you.  You chuckle softly at your captor as the world starts to go dark; looks like you'll be the one to have the last laugh...

The last thing you hear is the Sand Witch screaming "*What the hell is going on?  I ALWAYS get what I want!*"[else]No sooner have you spoken than a huge torrent of milk spurts from each of your nipples. Between the sudden alleviation of your pain and the sensitivity of your nipples, you orgasm almost instantly with a huge groan of relief. When you can focus your eyes again, you see that the Sand Witch... your new Mistress... is bathing languidly in the basin, relaxing in a pool of your fresh breastmilk.

The dusky-skinned witch catches your eye and smiles, this time more warmly than before. "*See? You'll enjoy yourself more if you obey your Mistress. After all, I **ALWAYS** get what I want...*"

As much as you hate to admit it, you realize that she's right. You're trapped here on top of your bloated bust, at the mercy of this perverse spellcaster. She has all the time in the world to train you, and between the pain of overfilled breasts and the orgasmic joy of being drained, it won't take her long to turn you into a perfectly obedient, even eager, milk-slave...[/if][do fx gameOver()]

<<<SCENE>>>
---
id: "sand_witch_scene.rape_single_no_knot"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:248"
todo: 0
---
You place your [foot] in the wet sand, pulling her hair and making her look you in the eyes. The sand witch looks shocked at your display of power, only turning you on more. You undo your [armor] and grope her nethers, only to find a surprise. She has [$ (cockTotal() + 1)] pussies and each seems to be made to fit you exactly. Pushing her to the ground, you bring the seeping head of your [$ desc('cock', 0)] to one of her nethers, slowly easing into her depths.  Thrusting deep, you hit bottom, and marvel at the sensations as you feel the head of your [$ desc('cock', 0)] rub against the end of her slick cunts, only making you lust after her more. As though responding to your will, your [$ desc('cock', 0)] grows just a tiny bit more in length and thickness.  With a satisfied growl of lust from yourself, and a screech of pain from the sand witch, you break past her cervix and into her womb. Pulling out, you rub yourself against her wet outer lips, bringing yourself closer and closer to your peak as the sand witch struggles, her eyes turning wide with fright as she starts to understand you hold more power than her.  With a bestial cry of lust, you shove your shaft deep within one of her vaginas, past her cervix and into her womb where you blast your potent, corrupted, demon-tainted seed.  

The sand witch screams in savage denial as you plant your seed deep within her body, your corruption no doubt making it extra potent. You gaze into her eyes, reveling in her expression of horror. Without uttering a word, you continue to fuck her, making sure your seed is well-entrenched within her womb, feeling it splatter and bubble around your [$ desc('cock', 0)].  You wonder if she will remember the pleasure her body felt today, and if she will be more likely to drop to her knees before you than to fight... Finally finished, you pull your [$ desc('cock', 0)] from one of her well-used slits, your [$ desc('cock', 0)] drooling cum even now. With a grin, you walk away, happy with your little encounter.  [do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.rape_multicock"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Continue", "goto": "sand_witch_scene.multi_continue"}, {"label": "Use stone", "goto": "sand_witch_scene.rape_sandwitch_multi_stone"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:259"
todo: 0
---
[do fx sexReward("vaginalFluids", "Dick")]Using the corruption in your blood, you place your [foot] upon the budding shoots, and wipe them from existence. The sand witch looks shocked at your display of power, only turning you on more. You undo your loin cloth and grope her nethers, only to find a surprise. She has [$ (cockTotal() + 1)] loose wet cunts and each seems to be made to fit you exactly. Pushing her to the ground, you bring the seeping heads of your [cocks] to her nethers, slowly easing into her depths.  Thrusting deep, you hit the bottom, and marvel at the sensations as you feel the heads of your [cocks] rub against the end of her wet pussies, only making your desire to penetrate increase. As though responding to your will, your [cocks] grow just a tiny bit more in length and thickness.

<<<SCENE>>>
---
id: "sand_witch_scene.multi_continue"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:271"
todo: 0
---
With a satisfied growl of lust from yourself, and a screech of pain from the sand witch, you break past her cervixes and into her wombs. Pulling the heads of your [cocks] from her wombs, you rub and rut at the outside of her cunts, bringing yourself closer and closer to your peak as the sand witch struggles, her eyes turning wide with fright as she starts to understand you hold more power than her.  With a bestial cry of lust, you shove your shafts deep within her vaginas, past her cervices and into her womb where you blast your potent, corrupted, demon-tainted seed.  

The sand witch screams in savage denial as you plant your seed deep within her body, your corruption no doubt making it extra potent. You gaze into her eyes, reveling in her expression of horror. Without uttering a word, you continue to fuck her, making sure your seed is well-entrenched within her wombs, feeling it splatter and bubble around your [cocks].  You wonder if she will remember the pleasure her body felt today, and if she will be more likely to drop to her knees before you than to fight... Finally finished, you pull your [cocks] from her well used slits, your [cocks] drooling cum even now. With a grin, you walk away, happy with your little encounter.  [do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_bewbs"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:281"
todo: 0
---
You look over the witch and marvel at her multiple breasts, each perfectly rounded. Your attention wanders down to the damp sand underneath her legs, and her musky scent hits your nose.

You move yourself atop the defeated sand witch, and bring your lips to her breasts.  The moment the first drop of milk touches your tongue, you drink, hungrily, needfully, demandingly. You grope and massage her breasts as she leans back and cries out, her eyes wide in surprise. You guzzle and drink her sweet cream, the small seedlings underneath you appearing to rustle and move as you drink the alabaster flow once intended for the desert sands.  Warmth fills your gluttonous belly, and the sand witch places a hand to your stomach, rubbing it lightly as you drink from her breasts, moving on when the one you're drinking from is drained.  You burp, and flush scarlet, but the sand witch lays a hand against your face, leans close, and kisses your lips sweetly. Her tongue snakes out and dives into your mouth. She pulls your face against hers, grinding her breasts against your chest. You can feel fresh milk dribbling against your [skin.type] and the scents are driving you wild with lust.  She breaks the kiss and smiles at you, whispering. Your eyes slowly close as you grow drowsy; you realize too late that she's casting a spell. You fall asleep, the sand witch's milk in your stomach churning, gurgling.  You wake up in the desert, immediately grabbing at your body to see if anything's changed...[do fx sexReward("milk")][do fx refillHunger(35)][do stat lust += 25][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_sex"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:296"
todo: 0
---
You smile at the sand witch, trying to seem enticing. A tiny smile plays across her face even though she supports a worried frown. She reaches up to you, and you allow her to gently pull you down to her.With a charming, disarming smile, you reach between her legs and touch against the slick lips of her pussies. She has two of them!  The sand witch appears frightened, but as you gently tease her lips with your fingers, she slowly starts to breathe faster, starting to moan as her legs spread themselves against her better judgment. Grinning in satisfaction, you bring your rigid [cocks] against her lips, and push slowly, gently.  The sand witch cries out, her hands grabbing your arms, pressing hard against your [skin.type] as you slowly and teasingly ease your [cocks] into her tight depths. You almost feel like a virgin, your [cocks] throbbing, the need to cum almost beyond your ability to control.  You rest against her chest, her large breasts squirting milk against your own chest as your weight appears to excite her enough to make her lactate, if what you're doing already wasn't enough.  You kiss the sand witch, getting accustomed to her unbelievable tightness. You hump backwards and forwards, grinning like a fool with his first girlfriend. Not even a succubus would be able to rival her lush depths.  You finally get serious and ease yourself into fucking the sand witch, slowly gaining speed and depth as your groins slap together with such ferocity that a normal person would be bruised upon their next waking. You pound the sand witch, making her scream in ecstasy, her already tight depths turning vice-like as you grunt your lust, cumming and filling her depths. Your [if ((balls() >= 2))]balls ache and your [/if][cock] throbs with need, even as you empty your lust into the defeated sand witch.

With a satisfied smirk, you lay atop your prize, your [cocks] still twitching within her depths. One of the sand witch's hands rubs at your head, teasing your [skin.type]. Like a fresh youth, you fall asleep, [cocks] buried deep in the sand witch.  With a start you wake up, only to find the sand witch still passed out beside you.  Almost thinking it was a dream, you touch your groin tenderly and rub softly. There's a faint trace of soreness, and you remember the ferocity with which you mashed your pelvises together.  You get up and get ready.  [do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_start"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:313"
todo: 0
---
[do fx sexReward("vaginalFluids", "Dick")]The Sand Witch is panting before you, her clothes in disarray [if ((monster.hp <= 0))]and torn in many places. [else]and her fingers squeezing her nipples as lust overwhelms her. [/if][if ((biggestTitSize() > 3))]As you approach, her eyes drift up to your [allbreasts] and she [if ((monster.hp <= 0))]is unable to stop herself from slowly licking her lips. [else]sensually licks her parted lips. [/if][/if][if ((biggestLactation() > 1))]Her eyes widen when she sees the beads of milk already dripping from your [nipple]s as her hand drops between her legs and she begins to slowly masturbate.[/if]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_ride"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:336"
todo: 0
---
[do goto sand_witch_scene.centaur_start]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_tf"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:383"
todo: 4
---
You realize too late that she has been casting a spell for the past few minutes. Before you can react, everything grows dark.[if ((biggestTitSize() == 0))]

(You grow a perfectly rounded pair of C-cup breasts!)[if ((bRows() == 0))][do fx createBreastRow()][/if][do stat sens += 2][do stat lust += 1][else][if ((biggestTitSize() < 3))]

(Your breasts suddenly balloon outwards, stopping as they reach a perfectly rounded C-cup.)[do stat sens += 1][do stat lust += 1][else][if ((biggestLactation() == 0))]

(Your breasts now lactate.)[do fx boostLactation(1)][do stat lib += 0.5][do stat sens += 1][do stat lust += 10][else][if ((biggestLactation() < 3))][do fx boostLactation(0.7)]

(Your breasts feel fuller... riper... milkier...)[else][do stat lib += 4]

(Your libido has been boosted significantly by the Sand Witch's magic.)[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_rape"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:421"
todo: 0
---
[do goto sand_witch_scene.centaur_start]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_dick"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:432"
todo: 0
---
Finished with your games, pre-cum starts pooling under your throbbing [$ desc('cock', biggestCockIndex())]. [if ((cockThickness(biggestCockIndex()) >= 3))][if (hasKnot(biggestCockIndex()))]Seeing its sheer size combined with your swollen knot causes her to gasp in terror and try to run again.  [else]Seeing its sheer size causes her to gasp in fear and turn to run again.  [/if][/if]You grab the witch and knock her down into the sand, quickly lowering your [$ desc('cock', biggestCockIndex())] to be against her buttocks. [if (((findCockWithType("TENTACLE") >= 0) && (cockTotal() != 2)))]Your [$ desc('cock', biggestCockIndex())] caresses her anus teasingly, causing her to whimper in a mixture of arousal and denial.  [/if][if ((cockTotal() == 1))][if (((findCockWithType("TENTACLE") >= 0) && (cockTotal() != 2)))]With a single savage thrust, you push past her clenched muscles, [else]With a single thrust, you push deep into one of her cunts, [/if][else][if ((cockTotal() == 2))]After aligning your [cocks] to her twin cunts, you push yourself deeply into her, [else]Lining up two of your cocks to her twin cunts and another to her anus, you thrust into her without pre-amble.  Her anal muscles try to keep you out, but they are no match for the strength of your legs.  You tear into her, [/if][/if]eliciting a scream as your hind quarters push her forcefully over the sand. [if ((cockThickness(biggestCockIndex()) >= 3))]It is hard to believe just how tight she is, though if her cries serve as any indication, she will not be after you are through with her.  Turned on even more, you thrust in with increasing vigor and try to widen her as much as possible. [/if][if ((cockTotal() >= 2))]The feeling of your [cocks] touching each other through the narrow layers of her body causes you to grunt in pleasure, experiencing the sensation anew during every thrust. [/if][if ((cockLength(biggestCockIndex()) >= 12))][if ((cockTotal() == 1))]Her body surrenders more and more as your [$ desc('cock', biggestCockIndex())] presses against her cervix. [else]Her body surrenders more and more as your [cocks]  press against her cervixes. [/if]Her mouth opens in a soundless and agonizing cry when you finally push past. [/if][if (((findCockWithType("TENTACLE") >= 0) && (cockTotal() != 2)))]Her body surrenders more and more as your [$ desc('cock', biggestCockIndex())] pushes deep into her bowels, snaking its way further into her body as it fucks her insides. [/if]It feels like you have been pushing yourself into her for hours[if (((cockLength(biggestCockIndex()) >= 12) || (cockThickness(biggestCockIndex()) >= 3)))]; her cries have long since died down to whimpers. [else], and her cries have long since turned into groans of pleasure. [/if]You cannot hold off your orgasm any longer. Your [cocks] explode[if ((cockTotal() == 1))][else]s[/if], [if ((cumQ() >= 250))]gushing massive amounts of your cum [else]pushing your sperm [/if]deep into her [if ((cockTotal() == 1))][if (((findCockWithType("TENTACLE") >= 0) && (cockTotal() != 2)))]anus[else]womb[/if][/if][if ((cockTotal() >= 2))]cunts[/if][if ((cockTotal() >= 3))] and bowels[/if].  With a satisfied groan, you pull out and let your [cocks] dribble the last remnants of your cum over the ravished witch. Satisfied, you ride off into the desert.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_va_start"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:502"
todo: 0
---
Finished with your games [if (hasVagina())]and your [vag] dripping with desire[/if], you push the witch unceremoniously to the ground and deliver a slap to her breasts.  She cries out in pain as milk splashes out onto the sand.  A cruel smile is brought to your face and you start slapping them even harder, alternatively smacking her pair of cunts for good measure.  Surprisingly, her cries of pain begin to turn into moans of pleasure with every slap.  She might even be pushing into the blows slightly, though it is difficult to tell.  After a sizable pool of milk and her juices has drained into the sands beneath her, you reach down and start to drive your fingers hard into one of the sand witch's cunts.  The first few thrusts are enough to violently bring her to orgasm.  You trot forward slowly until you are over her and the witch suddenly hops up. Driving her face into your

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_vag"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:509"
todo: 0
---
Finished with your games [if (hasVagina())]and your [vag] dripping with desire[/if], you push the witch unceremoniously to the ground and deliver a slap to her breasts.  She cries out in pain as milk splashes out onto the sand.  A cruel smile is brought to your face and you start slapping them even harder, alternatively smacking her pair of cunts for good measure.  Surprisingly, her cries of pain begin to turn into moans of pleasure with every slap.  She might even be pushing into the blows slightly, though it is difficult to tell.  After a sizable pool of milk and her juices has drained into the sands beneath her, you reach down and start to drive your fingers hard into one of the sand witch's cunts.  The first few thrusts are enough to violently bring her to orgasm.  You trot forward slowly until you are over her and the witch suddenly hops up. Driving her face into your [vag], she fingers herself even harder than you had been a moment ago.  Her lips lock unto your [clit] and she suckles on it, drawing a pained gasp from you and causing your pussy juices to gush over her face. You feel [if ((vaginalCapacity() < 10))]one of her fingers [else][if ((vaginalCapacity() < 20))]several of her fingers [else]a fist [/if][/if]pushing deep into your [vag], and you're surprised as [if ((analCapacity() < 10))]her tongue [else][if ((analCapacity() < 20))]two of her fingers [else]a fist [/if][/if]penetrates your [asshole]. The sensations are too intense, and the orgasm overwhelms you.[do fx orgasm()][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.centaur_ass"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:531"
todo: 4
---
Finished with your games [if (hasVagina())]and your [vag] dripping with desire[/if], you push the witch unceremoniously to the ground and deliver a slap to her breasts.  She cries out in pain as milk splashes out onto the sand.  A cruel smile is brought to your face and you start slapping them even harder, alternatively smacking her pair of cunts for good measure.  Surprisingly, her cries of pain begin to turn into moans of pleasure with every slap.  She might even be pushing into the blows slightly, though it is difficult to tell.  After a sizable pool of milk and her juices has drained into the sands beneath her, you reach down and start to drive your fingers hard into one of the sand witch's cunts.  The first few thrusts are enough to violently bring her to orgasm.  You trot forward slowly until you are over her and the witch suddenly hops up. Driving her face into your [asshole], she fingers herself even harder than you had been a moment ago.  Her tongue drives into your [asshole], licking enthusiastically as she squeezes her nipples. The sensations are intense, and you could almost swear that her tongue is tracing a pattern as her mouth mutters strange sounds. [if ((analCapacity() > 10))]Unsatisfied with just her buffet, you soon feel her fingers thrust hard into you and hear her muttering what sounds like obscene words of depraved lust. [/if][if ((analCapacity() > 20))]Astonished that it's still not enough for your hole, but unwilling to lose in this game, the witch grabs one of her breasts and squirts milk into your massive hole.  You realize she was lubricating it even as you feel her entire hand driving into you.  The sensations are too intense, and your screams of pleasure drown out her lustful muttering. [/if]Her mumbling finishes even as an orgasm overwhelms you.



You realize too late that she has been casting a spell for the past few minutes. Before you can react, everything grows dark.[if ((biggestTitSize() == 0))]

(You grow a perfectly rounded pair of C-cup breasts!)[if ((bRows() == 0))][do fx createBreastRow()][/if][do stat sens += 2][do stat lust += 1][else][if ((biggestTitSize() < 3))]

(Your breasts suddenly balloon outwards, stopping as they reach a perfectly rounded C-cup.)[do stat sens += 1][do stat lust += 1][else][if ((biggestLactation() == 0))]

(Your breasts now lactate.)[do fx boostLactation(1)][do stat lib += 0.5][do stat sens += 1][do stat lust += 10][else][if ((biggestLactation() < 3))][do fx boostLactation(0.7)]

(Your breasts feel fuller... riper... milkier...)[else][do stat lib += 4]

(Your libido has been boosted significantly by the Sand Witch's magic.)[/if][/if][/if][/if][do fx orgasm()][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.knot_sandwitch"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:550"
todo: 0
---
You press the tip of your [$ desc('cock', 0)] at the entrance of her fragent flower.  It slides in, thanks to the pre already dribbling from your cock, your eyes rolling back in your head from the touch of her slippery folds.  You can't help but suddenly stab the length of your [$ desc('cock', 0)] to the hilt within her, moaning as the tip pushes against her cervix.

As your [$ desc('cock', 0)] stirs within her, she begins to push back, her velvet walls gripping you tightly as you get a extra bit inside.  She pulls free and pounds in again, causing her to grunt from the force of your knot stretching her.  Your balls swing back and forth, slapping and bouncing against her ass in a delicious way.  You can feel the beginnings of the orgasm building within your loins, pulsing up through the tip of your [$ desc('cock', 0)]. As the pleasure increases, your body readies itself for the spill, and your knot begins to swell.  You begin to buck into her at a frenzied pace, your body's need to release your motivation.  At first, your knot swelling is an extra sensation, a tightness that squeezes deliciously as more and more blood is forced inside by sheer stimulation.

Then it begins to get in the way, preventing your length from going all the way in, causing the pointed tip of your [$ desc('cock', 0)] to lust for the unattainable depths of her cunt.  You press in, and get the sensation of the knot being squeezed in, crushing you with warm wet pleasure within her spasming cunt, only to release as you pull free.  As it continues to swell, you can no longer get your dick all the way inside her, your sperm-swollen knot bloated beyond her capacity.  Your desire is almost at its peak; within your grasp, but without that vice-like tightness around your knot it will be hard to cum.  You grunt and push hard, desperate to force the bulbous cock-flesh inside, and you're rewarded as it pops in with a wet squelch. The tightening pressure around the base of your [$ desc('cock', 0)] pushes you over the edge, and the cum begins to shoot in her tight hole, with your [$ desc('cock', 0)] trapped inside!

[if ((cumQ() < 25))]The cum slicks your dick as you continue trying to hump, easing the over-sensation of your dick while you're glued together by the bulbous knot locked in her snatch.[/if][if (((cumQ() >= 25) && (cumQ() < 100)))]Your cum expands her pussy, stretching her out and leaving your [$ desc('cock', 0)] swimming in your spunk, trapped within her tight-stretched walls by your massive knot.[/if][if (((cumQ() >= 100) && (cumQ() < 500)))]Your cum begins to pump into her corked body, filling her hole to the brim.  Surely the pressure is piling the jizz deep into her womb, and after what feels like forever, the overfull spunk shoves back on your knot, a little dribbling out around the edges of her taut feminine folds as her pussy reaches its limit.[/if][if ((cumQ() >= 500))]Your cum spurts into her in rapid jets, coating the inside of her walls briefly white as more continues to pour into her. Her cunt begins to fill, and as she strugles to relieve the pressure that continues to pump into her, she only succeeds in spurring your orgasm to a new height.  You continue to blast within her, your knot holding her fast as she squirms, each shot of cum from your prick managing to squirt a tiny bit of jizz from your locked genitals.[/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.rape_sandwitch_multi_stone"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:566"
todo: 0
---
With the corruption of this realm comfortably throbbing in your shameless veins, you feel your mind opening to new possibilities.  Despite the slickly perfect fit of the sand witch's multiple pussies as you pound into her, and the way she moans with each thrust of your titanic members, you feel there are still some further alleys of pleasure within her left to explore.  Long inured to carnal pleasure that would have rendered your earlier, purer self unconscious,  your mind wanders back to the witch's weapon of lust, the vibrating stone of pleasure.  You feel it's time to give her a dose of her own medicine.

You grin wickedly at the humiliated and whimpering witch as you rape her.  Between involuntary gasps of pleasure as you steadily pound into her sopping snatches, she looks afraid, not knowing the source of your mirth.  It soon becomes clear enough. She struggles a little once she hears the low buzzing of her own corrupted pleasure stone and bucks and thrashes as you push the persistent little charm into her tight, but well-cum-lubed ass.  The feel of the stone vibrating within her spreads through to your cocks, enhancing the pleasure as she clenches and spasmes while being violated multiple ways.  All too soon, it brings you to a gushing orgasm.  As you finally withdraw from the troublesome sand witch, you spit on her milk-oozing form and take your leave.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.beat_sandwitch"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sand_witch_scene.sex_menu", "if": "(!((player.lust < 33)))"}, {"label": "Tease", "goto": "sand_witch_scene.sandwitch_spanking", "if": "(!((player.lust < 33)))"}, {"label": "Use 3i@-", "goto": "sand_witch_scene.missingo_sex", "if": "((!((player.lust < 33))) && (flag.SILLY_MODE_ENABLE_FLAG))"}, {"label": "Leave", "goto": "@camp", "if": "(!((player.lust < 33)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:573"
todo: 2
---
[if ((monster.lust >= todo("monster.maxOverLust()")))]You smile in satisfaction as the [monster name] drops down on all fours and begins masturbating feverishly.  [else]You smile in satisfaction as the [monster name] drops down on all fours and struggles to rise.  [/if][if ((player.lust < 33))]
You're not aroused enough to rape her.[do goto @camp][else]
Sadly you realize your own needs have not been met.  Of course you could always fuck the [if ((monster.lust >= todo("monster.maxOverLust()")))]horny [/if]witch... Will you rape her?  Of course, just taunting, teasing, and humiliating her for her arrogance would be equally amusing, **but it would give her plenty of time to turn the tables...**[/if]

<<<SCENE>>>
---
id: "sand_witch_scene.sex_menu"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Sex", "goto": "sand_witch_scene.sandwitch_sex", "if": "(((player.cor < (66 + player.corruptionTolerance)) && hasCock()))"}, {"label": "Breasts", "goto": "sand_witch_scene.sandwitch_bewbs", "if": "((player.cor < (66 + player.corruptionTolerance)))"}, {"label": "Rough Fuck", "goto": "sand_witch_scene.rape_single_no_knot__normalDick", "if": "(((player.cor >= (66 - player.corruptionTolerance)) && (-(1) >= 0)))"}, {"label": "Knot Her", "goto": "sand_witch_scene.knot_sandwitch__knotDick", "if": "(((player.cor >= (66 - player.corruptionTolerance)) && (-(1) >= 0)))"}, {"label": "Multi Rape", "goto": "sand_witch_scene.rape_multicock", "if": "(((player.cor >= (66 - player.corruptionTolerance)) && (cockTotal() > 1)))"}, {"label": "Dildo Rape", "goto": "sand_witch_scene.sandwitch_gets_dildoed", "if": "((keyItem(\"Deluxe Dildo\") >= 0))"}, {"label": "Use Shouldra", "goto": "shouldra_follower.sand_witch_gets_ghostly", "if": "((fn(\"shouldra_follower.followerShouldra\") && !(status.ShouldraOff))) && ((gender() != 0))"}, {"label": "Ride", "goto": "sand_witch_scene.centaur_ride", "if": "(((player.cor < (66 + player.corruptionTolerance)) && isTaur()))"}, {"label": "Taur Rape", "goto": "sand_witch_scene.centaur_rape", "if": "(((player.cor >= (66 - player.corruptionTolerance)) && isTaur()))"}, {"label": "Lay Eggs", "goto": "sand_witch_scene.oviposit_sand_witches", "if": "(((gender() > 0) && todo(\"player.canOviposit()\")))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:595"
todo: 2
---
Even as you rip her sand-colored robes from her body, her eyes hold power and defiance. Her chest holds four large, perfectly rounded breasts, each leaking milk upon the sands. Each has a nipple approximately two inches long, enough to suck if you wanted to.
Your attention wanders down to the damp sand underneath her legs, and her musky scent hits your nose. Which do you go after?

**SceneHunter: Taur scenes reworked too - more options with UniHerms!**

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_gets_dildoed"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:637"
todo: 0
---
You pull out Tamani's dildo, advancing on the helpless witch.   Her derriere makes an enticing target as you advance upon her, and the simple brown robe she wears does nothing to protect her body from your unusual attentions.

Pushing her legs apart, you take the toy and shove it up one of her moistened fuck-holes.   She cries out, noisily screaming into the dunes, though you're unsure whether from pain or pleasure.  Whatever the case, she'll think twice about sending her vibrating stones after you now.  You shove the dildo further into her, hard enough to lift her knees out of the sand. She slams back down once you've crammed it the whole way inside her, wiggling her supple ass back and forth as if it would somehow assuage the pain of the rapid insertion.

"*This isn't what I wanted,*" cries the defeated witch, but you can see the sand under her four tits darkening with moisture.  You roll her over, exposing the soaked, sand-covered front of her robe.  You tear it off savagely, exposing her quartette of glistening, tanned orbs.   Her sweaty bronze skin isn't marred by tan lines, and she glistens as she dribbles milk, as if she oiled up before coming out into the desert.

After giving her a chance to adjust to the intrusion, you begin working the dildo faster and faster, watching her milk-bloated jugs wobble back in forth.  One handed, you grab her lower left-most tit and squeeze, feeling the soft flesh yield in your hand.  A geyser of milk bursts from her nipple, surprising you with the quantity and force of the stream, though it quickly tapers off.  Delighted with the perverse display, you move your hand onwards to the next swollen mound, squeezing each in turn until the sand witch's body is drizzled with white and her prominent nipples are hard as rocks.

You can feel the toy slowly starting to puff up, like one of the fishes from the sea near your village, inflating as if to scare off a predator.  Only this is one growing for an entirely different purpose.  The witch's cunt fills with growing jiggly pinkness, and her hands move to her nipples, assisting you in your rather forceful milking.  Her legs open wide, as if it would somehow help her with the increasing pressure spreading her cunt.   Moaning and twisting under you like a bitch in heat, she's started to fall under the spell of the aphrodisiacs leaking from the twisted toy.

Releasing her over-sized tits, you begin to play with her love-button with your free hand while maneuvering the toy with your other.   She cries out and begins thrashing underneath you, her shining nipples erupting with a torrent of milk.   Twitching in your hand, you feel the dildo convulsing as it unloads a potent dose of aphrodisiac into her cunt.  Before it can finish, you yank it out and jam it back into her second, neglected cunt, stretching it as wide as the first in one smooth motion while she's too doped up by orgasm to feel it.  Her eyes roll back, then close, her conscious mind totally wiped out by the powerful orgasm.

You wiggle the toy about, enjoying having taken such advantage of your now-unconscious foe.  But you have places to be, and you pull out your toy, [if ((player.cor > 50))]lick it clean, [/if]and head back towards camp, knowing full well you'll need to relieve some tension after such a hot encounter.[do stat lust += ((20 + (player.lib / 5)) + (player.cor / 10))][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "N*xt", "goto": "sand_witch_scene.missingo_sex2"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:660"
todo: 0
---
You stride proudly towards your latest conquest, the prone witch starting at you with a look of pure and delightful helplessness. She backs away on all fours, but a simple "Stop." uttered from your lips is enough to freeze her in place. You look do/n at her, your " + multiCockDescript(0) + " throbbing within your clothes. What clothes? Oh, those clothes th$t you happen to be tearing from your body, much to her dismay.

Clearly, this bitch needs the dick. And you're just the ^&a*pion to give it to her. You lick your lips and drop to your @nees, taking hold of her le-s and forcibly spreading them apart. Looking down, you see that her body is quite ready for you, her exposed fuckhole pouted and moist. You cannot help but laugh a- the situation, the motions making your " + multiCockDescript(0) + " bounce in the open air as you co-vulse with laugh-er. Her res$$tance only serves to arouse you, making you savor that choice ass before you claim it for your own.

You want to embarrass her further, complete her humiliation upon the sands she once thought to be her domain. You tear her robes into little shreds, exposing her four generously sized breasts. Your eyes follow her dri-^ling nipples, the pupils bouncing as they do. "Wh-what are you going to do? Rape me?!" cries the witch, her tone equal parts terrified and wishful. Her thighs attempt to close, though you're sure it's more t$ grind them together than any atte-pt at preserving her modesty. Leaning down, y-u open up to let your tongue lap at her swollen clit. She arches her back and moans, thrusting her hips towa-ds you as bes- she can.

0)w is t$e time. But no, she won't get the dick. She hasn't EAR*ED the dick. She isn't even wor$h your " + vaginaDescript(0) + " yet. No n- no, you need -o warm that ho_ cunt up. You whistle to g-t her attention, and as you do, you present your -i%-s ^a_=e* up to*--h-r. Her eyes wi_en, the wo$an's jaw going slack. "N-no.. not t-e whole thing." you nod _n respo-se to her plea. "The WHO-E THING?!"

Now she begins to panic. She shake- her head rapidly as you draw bac- your %s99=, and thrust them towards her >pen sl1t...

**Don't report this as a bug, okay dawg?**

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex2"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "N*xt", "goto": "sand_witch_scene.missingo_sex3"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:678"
todo: 0
---
Naturally, you %i-+. Hon-stly, her hole can't take such a pounding. You can tell t-is by looking at her prone,',, vulnerable body, #ipe for y-ur abuse. Your *i- isn't ev|n enough to do this! Your-i*))s fall short, landing i( the sand, splashing he- bo^y with a wave of the -tuff. She gasps in su!p!i!e, barely a?le to keep it from getting into h_r mouth. Her tits hardly fare as well, being coated genero_sly, ^er milk mi$ing w--h it. The resulting concocti@n sticks to her chest, leaving it quite the mess.

"I can't belie^e you just tried that." she says with a )_=f. "You're goi(g to get and in all s))ts o& uncomfortable places ^& you ke-_p that up."

"Still..." she says, ##ok%7g at you slyly. "Why don't you (ull b=c( and try that again...."

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex3"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "@*xt", "goto": "sand_witch_scene.missingo_sex4"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:692"
todo: 0
---
_at_r@_ly, you %i-+. Ho@-@@ly, her h_le c_n't take @_ch _ po_ndi_g. Yo_ can t_ll t-is b_ loo_ing _t her pr_ne,',, v@^@erable b@dy, #ipe _or y-ur a_use. Y_ur *i- isn't ev|n en_ug_ to do this! Y_ur-i*))s fall sho_t, la@d@ng i( the sa_d, sp_as_i_g he- bo^y wit@ a @ave @f the -tuff. She gasps in su!2!i!e, ba_el_ a?le to k_ep it fr_m g_tti_g into h_r m_uth. @er @it@ har_ly fa_e as well, bei@g c@_t_d ge_ero_sl_, ^er milk mi$ing w--h it. T_e re_ult_ng co@cocti@n sti-ks to her c_est, l@a_in@ it q_ite t_e m_s_.

"@ @a@'t b@lie^e y_u j@st _rie_ th_t." s@e sa_s @?th a )_=f. "Yo_'re @oi(g to g_t a_d in all s))ts o& u_c_mfo_table pla_es ^& yo_ ke-_p t@at u@."

"@_i@_..." s_e says, ##o@%7g @t yo_ s_@_y. "W_@ d_n't @o_ (ull b=c( an_ @r_ _h_@ a_@in...."

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex4"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Fuck This!", "goto": "sand_witch_scene.missingo_sex5"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:706"
todo: 0
---
_oo_o@_oo, ooo %o-+. oo@-@@oo, ooo o_oo o_o'o oooo @_oo _ oo_ooo_o. oo_ oo o_oo o-oo o_ ooo_ooo _o ooo oo_o,',, o@^@oooooo o@oo, #ooo _oo o-oo o_ooo. o_oo oo- ooo'o oo|o oo_oo_ oo oo oooo! o_oo-o*))o oooo ooo_o, oo@o@oo o( ooo oo_o, oo_oo_o_o oo- oo^o ooo@ o @ ooo@o ooo -oooo. ooo ooooo oo oo!2!o!o, oo_oo_ o?oo oo o_oo oo oo_o o_ooo_o oooo o_o o_ooo. @oo @oo@ ooo_oo oo_o oo oooo, ooo@o o@_o_o oo_oo_oo_, ^oo oooo oo$ooo o--o oo. o_o oo_ooo_oo oo@ooooo@o ooo-oo oo ooo o_ooo, l@o_oo@ oo o_ooo o_o o_o_.

"@ @o@'o o@ooo^o o_o o@oo _ooo_ oo_o." o@o oo_o @?oo o )_=o. "oo_'oo @oo(o oo o_o o_o oo ooo o))oo o& o_o_ooo_ooooo ooo_oo ^& oo_ oo-_o o@oo o@."

"@_o@_..." o_o oooo, ##o@%7o @o oo_ o_@_o. "o_@ o_o'o @o_ (ooo o=o( oo_ @o_ _o_@ o_@oo...."

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex5"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Restore", "goto": "sand_witch_scene.missingo_sex6"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:719"
todo: 0
---
Yeah no, fuck this shit. Seriously. You grip your controller with a barely restrained fury, fighting the urge to throw it across the room in a fit. Taking a moment, you collect yourself, and test the game. Yep, totally unresponsive to your buttons now. Damn thing froze AGAIN.

You sigh a defeated sigh and cut the power to your Super Fentendo. After removing your Corruption of Champions cartridge and inspecting it for damage, you flip it over and blow into the open end of it a few times. Crisp, clean blowing, from one end to the other. Thorough. Professional. These games should be proud to have you as their owner.

You flip up the little plastic fedora on your Imp-head-shaped Fentendo, exposing the cartridge slot and giving it a looksee. No problems there, it seems. Just to be sure, you huff and puff and blow for dust. It's bad enough that this system only supports one game, AND you have to go out to the store and pick up a new copy of it every time the developer makes one or two tiny little changes to the game. But those crashes and terrible dialogue in the last scene? You'd think that some of the writers just weren't trying anymore.

The system powers up with the usual blips and boops you'd expect from this 8-bit powerhouse. So far so good. The Corruption of Champions title screen pops up, heralded by a little pixelated imp eagerly waving at the player with both hands and something else that protrudes from his body. The CoC theme kicks up, and you smile to yourself. Goddamn if that theme isn't catchy as all getout. You're going to have it stuck in your head for the rest of the day, you wager, but at least you'll have something to hum while you masterbate.

Oh goddammit. You remember that your progress from before was lost, and now you have to start from the beginning. You can't help but roll your eyes and groan, though you're hardly angry enough to put a controller-shaped hole through your TV screen over this. But hey! At least you were smart enough to jot down the Champion Password. Perhaps one day video games will be sophisticated enough to have some internal means of storing progress, but at least with this, you should be able to get all of your old stuff!

<<<SCENE>>>
---
id: "sand_witch_scene.missingo_sex6"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:736"
todo: 0
---
[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]You successfully restore your game. Everything's intact. At least, you thought it was. You must have messed up the password somewhere along the line, but oddly enough, the only difference is the clock being set an hour ahead and a few extra gems and EXP in your pocket.

It is like fucking christmas up in here.

<<<SCENE>>>
---
id: "sand_witch_scene.oviposit_sand_witches"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Foreplay 1st", "goto": "sand_witch_scene.eggwitch_foreplay"}, {"label": "Get Fucking", "goto": "sand_witch_scene.get_to_fucking_with_ze_eggs_in_witch"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:754"
todo: 0
---
As you glance down at the [if ((monster.hp <= 0))]bruised and battered[else]lusty[/if] sand witch, you feel the familiar tug of arousal in your loins.  Yet your current... situation offers quite the opportunity to relieve some tension through the use of your 'other' sexual appendage.  Licking your lips in anticipation, you lower yourself down to the obstinate spell caster, who immediately reacts with [if ((monster.hp <= 0))]fright as she clamors to get away.[else]an uneasy curiosity to see what exactly you have planned.[/if][if ((monster.hp <= 0))]

Rolling your eyes, you offer a sympathetic hand to the defeated witch, showing her that you don't mean to hurt her any further, that you have something more... pleasurable in mind.  [/if]The sand witch slows to a dead stop as she assesses your intentions, which are made all the more clear as you disrobe and toss your [armor] aside, exposing your [if (hasCock())]hardened  [cocks][/if][if ((gender() == 3))] and [/if][if (hasVagina())][clit][/if] for her viewing consumption.  Making quite the persuasive argument of non-hostility as you do, the sand witch finally relents, removing her cloak and exposing her four-breasted, [if ((cockTotal() > 1))][$ (cockTotal() + 1)][else]two[/if]-sexed form, allowing the sun to glisten off her bare body.

Drawing closer to the prone woman, you can see her ardent lust accumulating on her tender sexes; yet you can clearly see the remnants of her wariness, no doubt having heard what [if (canOvipositBee())]bee-morphs[else]driders[/if] can do to their partners and unsure if this is really what she wants.  The poor girl seems to need a little 'encouragement'... of course, you could just skip all that regardless if you really wanted.

<<<SCENE>>>
---
id: "sand_witch_scene.eggwitch_foreplay"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: "sand_witch_scene.lay_some_eggs_in_that_witch_finally"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:784"
todo: 0
---
Knowing how the desert witch feels at this moment, you decide to help ease her into receiving your young.  Slowly, you slide your fingers up the uneasy woman's legs, the sensation of your hands along her delicate frame soliciting a pitiful gasp from the sand witch as she receives the caress.  Gradually working upwards, your palms curve and twist along the blonde beauty's thighs, all the while causing her to shudder from the stimulus, her [if ((cockTotal() > 1))][$ (cockTotal() + 1)][else]two[/if] clits all hard from the apparent promise of your carnal attentions.  Positioned between her thighs, your hands rest and you wait for the eager gaze of her eyes, the imploring of your continued progress.  The sand witch doesn't disappoint; her needy eyes beseech you to splay her legs open and get intimately acquainted with her naughty bits.

Grinning in delight at the desert vixen's willful submission, you oblige her desires and spread her thighs apart; the aroma and heat of her excitement rising to your nostrils is the perfect greeting and welcome for you.  With blood surging to your sex[if (((cockTotal() > 1) || (gender() == 3)))]es[/if], you descend on her love buttons, the smack of sweet female juices embracing your taste buds with the plunge of tongue.  The once-defiant woman who attacked you for rejecting her offer melts to your whims, cooing and moaning as you press your face against her pelvis and helping to stimulate her other vagina[if ((cockTotal() > 1))]s[/if] in step with your tongue.  Each flutter along her sex produces more fluids, more contractions, and more squeezes of her thighs as you soldier on, the sand witch all too willing to keep you pinned right where you are as she cries out to the sky, face flush with ecstatic pleasure and longing to keep this going as long as humanly possible.  But you didn't come here  for 'foreplay' alone; you have a payload of young that needs a host and a lust that needs to be sated.

Having warmed this sorceress up [if ((player.cor > 50))]enough [/if]to giving your way of breeding a shot, you quickly get into position on top of the sand witch.  [if (canOvipositBee())]Sitting[else]Laying[/if] against your mate, you both take the moment to revel in the anticipation of coitus.[do stat lust += 25][do stat cor += -(0.35)]

<<<SCENE>>>
---
id: "sand_witch_scene.get_to_fucking_with_ze_eggs_in_witch"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: "sand_witch_scene.lay_some_eggs_in_that_witch_finally"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:809"
todo: 0
---
[if ((player.cor < 66))]While you understand her reservation about being abruptly turned into a host for your young, you know that the experience can be mutually euphoric.  You descend upon the prone sand witch, taking her into a gentle embrace to soothe her uneasiness, and whisper to her that you understand her concern, but ask her to give this a chance.  Her apprehension evaporates slightly at your soft words, but quickly flares up again when she spots the wavering ovipositor that dangles hungrily behind you.  Hastily, you assure her that she'll enjoy the experience, before planting a passionate kiss on the sand witch's soft lips.

Reluctantly, the sorceress spreads her legs to welcome you into her being.  Between the reciprocation of your caresses you work your alien appendage against her dripping sex, teasing and lathering her clits and anus with your 'special' lust.[else]The sight of the sand witch's apprehension brings a furious scowl to your face; she was willing to assault you for her own perverted delight, and yet she shakes like a coward at the prospect of a truly unique fuck?  The nerve of this woman!  She wouldn't afford you the courtesy of some 'persuasive' foreplay if the roles were reversed; so why should you?  Dismissing her uncertainty, you tell the sorcerer that you know she craves a good screw like everything else around here and to drop the act, descending upon her and pinning her to the ground in a display of unbridled sexual fury.  Her eyes go wide in fear as your form presses her into the hot sand, rightly concerned that you're going to force her to receive your lusts and unborn young.

Her labored breathing becomes ever more erratic as the bulbous mass of your ovipositor un-sheaths and presses against her lubricated sex, her whole body tensing up in horror at what is to come.

But what would this serve, really? To force yourself on her?  You KNOW the tainted, wanton whore lies just beneath the surface of this woman's form; the whore that begs to be fucked and taken roughly by you.  All she needs is a little persuasion to admit she wants this, to have her accept the slut within.  The sand witch shivers as you whisper into her ear that you know she hungers for your other-worldly appendage in her pussy; that the facade of being apprehensive about this is but an illusion to deny her very nature.  You know deep down she wants nothing more than to lie back and join with you in carnal bliss; and you can make that happen - she just needs to *admit it*, to stop lying to herself.  Heavy, ponderous breathing and a twitch of the eyes is your response, the sand witch struggling to find meaning in what you say.

"*No... I...*" the sand witch tries to protest, but her arousal at the sight of your ovipositor gives away the smokescreen she's been putting up.  You bring the final blow to bear as you tell her that there is no shame in admitting her lusts, but there is shame in denying what she's become, in denying what she craves.  The weight of your words seems to lift the world from the woman's shoulders, until she acknowledges the taint that has taken root in just about every living thing in this land.

"*Please... take me...*"[/if][do stat lust += 15]

<<<SCENE>>>
---
id: "sand_witch_scene.lay_some_eggs_in_that_witch_finally"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:836"
todo: 4
---
Before long the intense need to culminate the act grows too lucid to ignore, and with a hum of satisfaction you finally bore your ovipositor through the tight [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]folds of her vulva[else]ring of her anus[/if].  Like something out of a fever dream, the bizarre appendage you wield burrows further and further into her [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]sex[else]ass[/if], the [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]ribbed contours of her pussy[else]tight fit of her innards[/if] enrapturing your egg-tube with every passing inch.  You begin the process of lubricating the antsy witch's [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]love-[else]anal [/if]canal for the delivery of your young; the witch barely contains her moans and utter glee at being filled with such a hot, humid substance.  In perverted delight the sand witch coos between kisses, her moans betraying a curiosity to explore just how pleasant mating this way can truly be.

The descent into her being inevitably slows down, the need to make room for further insertion all too apparent as it becomes more and more difficult to progress.  In a blissful sense of welcome violation, the sand witch begs you to go further, until your sexes truly intertwine.  After a few groan-filled moments your ovipositor finally reaches its destination, working its way into the [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]opening of your lover's cervix[else]deepest recesses of her sphincter[/if].  The joining of oviduct to [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]womb[else]anus[/if] now complete, you prepare yourself for the inevitable convulsion of orgasm along your bizarre appendage, grinning down at the sand witch with a smirk that can only convey that the fun's about to begin.  With a sudden, violent quake your ovipositor rumbles with the first of many eggs, squeezing your unborn brood down your shaft and pushing [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]at the waiting lips of the sand witch's vagina[else] through her rectal walls[/if].  With a meticulous push, the forerunner of your young manages to infiltrate her passage, working its way valiantly into her depths with every convulsion.

"*OH GODS!*" the sorceress cries out, wrapping her legs tightly around you and moaning as the egg makes its journey upwards.  The quiet coos of bliss turn loud as the shell of your brood eases past her inner ring, your mate's muscles clamping down hard on your ovipositor as she seemingly tries to milk your appendage for all it's worth.  With a low grumble, the egg reaches its target and slides [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:0", 2) == 0))]into her waiting womb[else]as far as you can safely tuck it[/if], nestled and sound until the scramble for life can begin.

"*More... give me more...*" the sand witch whimpers, caressing your [if ((canOvipositBee() && !(isTaur())))]torso[else]pelvis[/if] to spur you on.  Of course you don't have a problem with fulfilling her wishes; the neglect of your throbbing sex[if (((cockTotal() > 1) || (gender() > 2)))]es[/if] is the only point of dissatisfaction, a point you make clear when you [if (hasCock())]take hold of your [cocks] and bring it[else]bring your [vag][/if] to her face.  The cute stare of her half-glazed eyes turns to the lunge of lips toward your sex, the sand witch driven like a woman possessed in her efforts to get the next batch going...

For what feels like an eternity you sit atop the pliant sorceress, having her tend to your sex[if (((cockTotal() > 1) || (gender() == 3)))]es[/if] while you slowly pump her full of eggs, her girlish little moans resonating through your body as she orally stimulates your [if (hasCock())][cocks][/if][if ((gender() == 3))] and [/if][if (hasVagina())]your [vag][/if].  At long last her enthusiastic efforts bring you to a more 'traditional' release, lathering [if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:1", 2) == 0))]her facial features with proof of your climax[else][if ((roll("sand_witch_scene.lay_some_eggs_in_that_witch_finally#0:1", 2) == 1))]the interior of her mouth with sweltering streams of your cum[/if][/if].  Having finally achieved release, and also having run out of eggs, you pull yourself free of the desert woman with a loud pop, the [if (canOvipositBee())]honey-like[else]goopy[/if] lubricant drooling out of her in the absence of your intimate plug.  Utterly overwhelmed and exhausted, the sand witch resigns herself to gathering strength in the bright, blistering gaze of the desert sun.  Smiling to yourself, you take to re-donning your discarded [armor], remarking as you leave that you look forward to the next encounter; a sentiment the sorceress must agree with as she weakly waves to you, holding her stomach with her arms and filled with motherly delight at the thought of carrying your brood.[if ((todo("player.fertilizedEggs()") > 0))][if (canOvipositBee())][do fx knockUpForce("PREGNANCY_BEE_EGGS", 192)][else][if (todo("player.canOvipositSpider()"))][do fx knockUpForce("PREGNANCY_DRIDER_EGGS", 192)][else][if (todo("player.canOvipositMantis()"))][do fx knockUpForce("PREGNANCY_MANTIS_EGGS", 192)][else][if (todo("player.canOvipositAnt()"))][do fx knockUpForce("PREGNANCY_ANT_EGGS", 192)][else]A little ghost pops up. "*Looks like something went wrong determining what kind of ovipositor you have. You should report this to the coders, along with what race you are.*"[/if][/if][/if][/if][/if][do fx dumpEggs()][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.sammitch_births_driders"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: [{"label": "Help her!", "goto": "sand_witch_scene.help_ze_with_birf_babies", "if": "((player.cor < (66 + player.corruptionTolerance)))"}, {"label": "Must I?", "goto": "sand_witch_scene.reluctantly_help_ze_witch", "if": "((player.cor > (66 - player.corruptionTolerance)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:912"
todo: 0
---
As you struggle with the loose footing of the hot desert sand, a weak howl reaches your ears.  Curiously, you stop and listen, trying to locate the potential source of the sound.  Yet all you can really hear is the wind against the sand-blasted, desolate terrain, giving you cause to shrug it off and continue on your merry way.

That is, until another howl reaches your ear; much louder than before.  Upon reflection that howl of wind sounds anything but; you surmise that someone is nearby and probably in distress... or in the throes of sex, because who knows in this place?

Trying your best to locate the cries amidst the light sand storms, you set out in the general direction that you heard them from.  Struggling to see where you are going as sand blows in your eyes, you happen to stumble upon the prone form of a desert traveller; judging from their shape, the traveller is most definitely female... and apparently with child!  [if ((player.cor < 50))]Intending to help[else]Curious[/if], you slide down the dune that you are on and come to a stop next to the distressed woman.  However, upon seeing her face you realize that this is the very sand witch that you had a hot and steamy tumble with!

"*S-stay away!  I'm in no position to- it's you!  I never figured I would see you again before our little bundle of joy came into the world!*" the weary sorceress admits, relieved to no end to see you.  You nod in greeting, staring at her swollen belly.

"*I tried to make it back to my coven but... nature had other plans...*" she jokes weakly, before lurching over in obvious pain.  "*...They're coming!  I can't make it somewhere proper to birth our children! Please, help me!*"

You can guess that without such help the babies she'll give birth to will wither and die in such a hostile climate.

<<<SCENE>>>
---
id: "sand_witch_scene.help_ze_with_birf_babies"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: "sand_witch_scene.sandwitch_births_your_monstrosities"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:940"
todo: 3
---
Filled with pride that you're going to be a 'father', you quickly rush to the sand witch's side and help her to her feet.  She can barely stand as it is, and groans intensely as she struggles to delay the birth of your children.[if (!(todo("player.isDrider()")))]

"*W-what the hell did you do to yourself over the last few days?*" the sand witch blurts, noticing the difference in your appearance since your union.  The words that come out of her mouth next are cut off however, as she doubles over in pain.[/if][if ((isTaur() || todo("player.isDrider()")))]

"*I-I can't get up; it hurts too much!*" she cries out, despairing of making it somewhere safe in time, and that your children will be born and die out here, all in the same day.  Sternly, you tell her to get on your lower half, sinking to the ground to allow her to hobble up.

"*Please, not too fast!*" she calls out from behind you, clearly trying her best to not have the labors of your lust right here and now.  Rising to your [feet], you attempt to recall which way to go, only to realize that it doesn't matter.  Concentrating on the camp, you yell at the sand witch to hold on, then [if (todo("player.isDrider()"))]skitter[else]gallop[/if] across the dry desert sea...[else]

Easing a hand under her armpit, you give her the support she needs to hobble along the hot desert sand.  Which direction to hobble in gives you cause for concern though; you don't really know where you are at this point.  Making the only choice you can, you concentrate on the camp.  With the rough picture in mind you tell the sand witch to hold on, before the two of you slowly make your way across the dry desert sea...[/if]

<<<SCENE>>>
---
id: "sand_witch_scene.reluctantly_help_ze_witch"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: "sand_witch_scene.sandwitch_births_your_monstrosities"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:965"
todo: 3
---
Great.  Of all the things you could be doing, you get stuck helping this twit out.  Why she couldn't have just stayed home or gone to the swamp is beyond you at this point - you grumble at your misfortune, helping the bearer of your young to rise to her feet.[if (!(todo("player.isDrider()")))]

"*W-what the hell did you do to yourself over the last few days?*" the sand witch blurts, noticing the difference in your appearance since your union.  The words that come out of her mouth next are cut off however, as she doubles over in pain.  Well, not like you needed any guff from a woman with four tits and multiple cunts.[/if][if ((todo("player.isDrider()") || isTaur()))]

"*I-I can't get up, it hurts too much!*" she cries out, despairing of making it somewhere safe it in time, and that your children will be born and die out here, all in the same day.  Annoyed at her lack of common sense, you tell her to get on your back, sinking to the ground to allow her to hobble up.

"*Please, not too fast!*" she calls out, clearly trying her best to not have the labors of your lust right here and now.  You'll be goddamned furious if she ends up having the kids right here and now; it's a bear to clean parts of you when your arms can't reach them!  Rising to your feet, you attempt to recall which direction to go, only to realize that you're lost.  Even better- well, actually, it doesn't matter.  Concentrating on the camp, you yell at the sand witch to hold on, then [if (todo("player.isDrider()"))]skitter[else]gallop[/if] across the dry desert sea...[else]

Easing a hand under her armpit, you give her the support she needs to hobble along the hot desert sand.  Which direction to hobble in gives you cause for concern though; you don't really know where you are at this point.  Making the only choice you can, you concentrate on the camp.  With the rough picture in mind you tell the sand witch to hold on, before the two of you slowly make your way across the dry desert sea...[/if][do fx stopExploring()]

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_births_your_monstrosities"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:989"
todo: 0
---
After what seems like forever, you finally reach the outskirts of camp, stopping just outside of the perimeter to lay the sand witch on the cool dirt.  "*H-here they come!*" she cries out, before wincing in agony.  Splaying her legs, she finally relaxes and allows the birthing process to continue unhindered, the tell-tale signs slowly flowing out of her as green goop.  The pained expression on her face suddenly turns euphoric as the birthing fluids escape from her, acting as an numbing agent and aphrodisiac in the process.  Before long your newly hatched children emerge from their mother's body, covered in all sorts of liquids.  One by one they scurry out, amazed and awestruck by this strange new world they've finally entered into.  That soon gives way to hunger; the children are obviously thirsty and starved from the whole ordeal.  Clamoring up their mother, the fruits of your union quickly ascend to the sand witch's two pairs of breasts, minimizing any infighting for feeding rights.

Relieved to have finally carried the children to term, the sand witch lies back against the grass and smiles, jubilant that she was able to undergo such a joyous experience.  Humming her happiness to all those within earshot, she relishes this fleeting moment of motherhood as your young drink their fill and skitter shakily off, no doubt heading for the swamp.

As you turn to the spellcaster, she shoots you a look of appreciation... even longing.  "*Thank you.  Perhaps... we could try this again sometime?*" she inquires, her voice filled with the hope that she'll see you again.

You aren't ruling anything out; it's almost a guarantee that she will run into you one of these days... but perhaps she could just skip the whole spell casting bit next time?  The loud din of snoring cuts through the air in response and elicits a sigh from you.  No doubt her ordeal was exhausting.  You lean down and[if (!(0))], with a quick kiss on the lips,[/if] whisper in her ear that you'll see her again...[if (0)]

"*Just, use your common sense next time.*"[/if][do fx knockUpForce()]

<<<SCENE>>>
---
id: "sand_witch_scene.witch_birfs_some_bees"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:1007"
todo: 0
---
As you trudge through the windy desolation of the desert, the familiar hum of buzzing bees can be heard.  You muse to yourself, trying to figure out what a swarm of bees is doing all the way out here.  Then it hits you; that sand witch you mated with must be nearby, and she's probably given birth!

Rushing towards the crescendo of loud buzzing, you stumble upon the haughty sorceress lying in the sand, with the tell-tale aftermath of bee-brand oviposition pooled around her buttocks.  The swarm stays only for a few brief moments[if (flag.SILLY_MODE_ENABLE_FLAG)], echoing tiny little cries of "*@*"[/if]; likely it was just waiting for someone to find their mother before taking off in the general direction of the forest.  The weak voice of the desert vixen fills the air as she speaks to you.  "*That... was the best.  I can't believe I'm a mother!*"  She gives you a look of appreciation for showing her how pleasurable being a host can be.  Seeing she needs her rest, you give a nod and turn to leave... only to feel a hand grasp at your [leg].  "*I would be disappointed if you didn't come around and 'say hello' more often; keep that in mind [if (gender() != 2)]handsome[else]beautiful[/if].*"  She coos, before drifting off to sleep.  She'll be fine in this shady part of the desert while she rests, the dune currently obstructing the sun and keeping her from being burned from the sun's rays.

Content with how things turned out, you head back to camp and decide on the next course of action for today.[do fx knockUpForce()]

<<<SCENE>>>
---
id: "sand_witch_scene.sandwitch_spanking"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:1021"
todo: 4
---
Feeling euphoric after your clear victory, you lazily circle the panting witch and laugh at her.  "*Look at you,*" you taunt, "*A mighty witch of the sands, laid low by a helpless traveller.[if ((monster.hp <= 0))]  You can't even stand up![else]  You can't even stop masturbating, can you?[/if]*"  You kick her hand away, and she tumbles down into a distraught heap, crying softly[if ((monster.lust >= todo("monster.maxOverLust()")))] but still masturbating[/if].  It's time for some fun!

You grab the helpless witch and flop her onto her back.  She gasps, glaring defiantly up at you while her arms fold closed over the front of her robe, concealing what looks like four large tits beneath.  None of that!  You tickle her sides in a surprise attack, and she starts to laugh.  Then, you move your scurrying fingertips to her belly and down her thighs.  The spellcaster giggles uproariously and tries to bat your arms away, which gives you the opening you need.  You easily slide past her laughter-addled strikes to the course fabric of her brown robes, and with a quick flex of your muscles, you tear the fabric down the middle, exposing a sea of tanned breast-flesh capped with four prominent nipples.

"*Nooo,*" the witch protests once her laughter dies down.  Smirking, you start to pinch and pull at her nipples, tweaking the tender nubs until drops of milk are rolling down all four of her ponderous jugs.  You milk her effortlessly, tugging and tweaking the teats idly while you ply her with questions, asking her if she has anything better to do than try to shove rocks up strangers' assholes.  Her tanned cheeks color in embarrassment, but she stays mute, glowering at you while you play with her nipples.

It's actually kind of fun to play with her milk spouts like this, [if ((player.cor < 33))]and though you feel kind of bad about using her this way, she likely would have done worse to you.[else][if ((player.cor < 66))]and though you aren't sure you ought to be using her this way, she likely would have done worse to you.[else]and though you used to find things like this distasteful, you don't really give a shit anymore.[/if][/if]  You tweak and tease with a goofy smile, laughing as you aim one of the tits up into the witch's face, splattering her with her own alabaster juices.  You're so involved in it that you fail to notice the increasingly angry gaze that settles over your captive's face.  Her tits are just so goddamn fun to tease that you don't really waste any time paying attention to her from the neck up.  That's a mistake.

Too late, you see the witch's hands glowing, and before you can react, a club of solid stone whomps you upside the head, flinging you wholesale onto your side.  You try to stagger up, but your balance isn't working, and you fall back down, ears ringing.  The witch, seemingly recovered, is towering over you.  She screams, "*My milk is not a toy!*" and throws her arms up over her head.  From below, a torso-sized block of sandstone rumbles up out of the dune, striking you square in the plexus and lifting you up, [legs] and arms dangling uselessly.  A few whispered incantations later and your wrists and [foot] are sucked into the block, binding you into a helpless, restrained pose.

"*Now who is laid low?!*" she snaps with magic crackling in the air.  "*You need to be taught a lesson, off-worlder!*"  The witch grabs at the bottom of your [armor] and yanks it down, exposing your [butt] to the hot desert air.  [if (hasCock())]Worse still, [eachCock] is now unprotected and pressed against the rough stone by your body-weight.  It's less than pleasant.  [else][if (hasVagina())]Worse still, your [vagina] is pressed up against the rough stone.  It's less than pleasant.  [/if][/if]You bristle at your helplessness[if (((perk.FireLord || perk.Hellfire) || perk.DragonFireBreath))], breathing out a gout of flame in rage, but you can't even direct the blast properly like this.  All it does is melt some of the sand below into glass[else], but there's nothing you can do[/if].  Fingers tickle the [skin] of your bottom, and then, without warning, your [butt] is slapped!  The sound of the hit rings out across the desert, hard enough to make moisture bead at the corners of your eyes.

The smirking sorceress laughs, "*You are too prideful for your own good.  Now, I will teach you respect for our order, one spank at a time.*"  She doesn't even wait before hitting you again, bringing her hand down on your unprotected ass without hesitation.  You squirm from pain, trying to escape, to wiggle free, but there's no use - you're tied down with stone restraints that you can't hope to escape.  All you can do is writhe uselessly against your bindings while your [butt] is tanned bright red, tingling with residual pain even when it isn't being hit.

This seems to last forever, and after what feels like hours of pain, you begin to beg for it to stop, whining and whimpering.  As soon as your voice takes on a genuine note of repentance, the blows stop falling.  The witch, having worked her frustrations out of her system, says, "*That is acceptable.  Now, I shall leave you to think on your sins.  Let the sun's baleful gaze bake away the pain and replace it with discipline.*"  [if ((player.cor < 50))]She sounds almost fanatical in her dedication to her order.[else]What the hell is she on about?  Does she actually think her little torture session is going change your attitude?[/if]

Picking up the pieces of her tattered robe, the sand witch makes to leave.  She stops after a few paces and turns back your way, "*Perhaps this will ease the wait.*"  Your eyes widen in anger when she makes familiar motions, but there's nothing you can do.  Soon, smooth stone orbs are sliding into through your cheeks and into your [butt][if (hasVagina())] and [vagina][/if].  All of them are vibrating to slightly different tempos, and you get so focused on the oscillating anal symphony, that you miss the enchantress's departure.  You ride the vibrating stones to so many orgasms that you lose count.  Eventually, the magic column fades, receding into the sand.  At the same time, the lifeless stone orbs roll out of your [asshole][if (hasVagina())] and [vagina][/if].  Bruised and orgasmed into exhaustion, you pass out in the sand with your [armor] around your ankles.  Maybe next time you won't waste your chances gloating.[do stat lust = maxOverLust()][do flag COMBAT_BONUS_XP_VALUE = todo("monster.XP")][do goto @camp][do fx sexReward("vaginalFluids", "Dick")][do stat sens += 5]

<<<SCENE>>>
---
id: "sand_witch_scene.rape_single_no_knot__normalDick"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:248"
todo: 0
---
You place your [foot] in the wet sand, pulling her hair and making her look you in the eyes. The sand witch looks shocked at your display of power, only turning you on more. You undo your [armor] and grope her nethers, only to find a surprise. She has [$ (cockTotal() + 1)] pussies and each seems to be made to fit you exactly. Pushing her to the ground, you bring the seeping head of your [$ desc('cock', "normalDick")] to one of her nethers, slowly easing into her depths.  Thrusting deep, you hit bottom, and marvel at the sensations as you feel the head of your [$ desc('cock', "normalDick")] rub against the end of her slick cunts, only making you lust after her more. As though responding to your will, your [$ desc('cock', "normalDick")] grows just a tiny bit more in length and thickness.  With a satisfied growl of lust from yourself, and a screech of pain from the sand witch, you break past her cervix and into her womb. Pulling out, you rub yourself against her wet outer lips, bringing yourself closer and closer to your peak as the sand witch struggles, her eyes turning wide with fright as she starts to understand you hold more power than her.  With a bestial cry of lust, you shove your shaft deep within one of her vaginas, past her cervix and into her womb where you blast your potent, corrupted, demon-tainted seed.  

The sand witch screams in savage denial as you plant your seed deep within her body, your corruption no doubt making it extra potent. You gaze into her eyes, reveling in her expression of horror. Without uttering a word, you continue to fuck her, making sure your seed is well-entrenched within her womb, feeling it splatter and bubble around your [$ desc('cock', "normalDick")].  You wonder if she will remember the pleasure her body felt today, and if she will be more likely to drop to her knees before you than to fight... Finally finished, you pull your [$ desc('cock', "normalDick")] from one of her well-used slits, your [$ desc('cock', "normalDick")] drooling cum even now. With a grin, you walk away, happy with your little encounter.  [do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_witch_scene.knot_sandwitch__knotDick"
npc: "sand_witch_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWitchScene.as:550"
todo: 0
---
You press the tip of your [$ desc('cock', "knotDick")] at the entrance of her fragent flower.  It slides in, thanks to the pre already dribbling from your cock, your eyes rolling back in your head from the touch of her slippery folds.  You can't help but suddenly stab the length of your [$ desc('cock', "knotDick")] to the hilt within her, moaning as the tip pushes against her cervix.

As your [$ desc('cock', "knotDick")] stirs within her, she begins to push back, her velvet walls gripping you tightly as you get a extra bit inside.  She pulls free and pounds in again, causing her to grunt from the force of your knot stretching her.  Your balls swing back and forth, slapping and bouncing against her ass in a delicious way.  You can feel the beginnings of the orgasm building within your loins, pulsing up through the tip of your [$ desc('cock', "knotDick")]. As the pleasure increases, your body readies itself for the spill, and your knot begins to swell.  You begin to buck into her at a frenzied pace, your body's need to release your motivation.  At first, your knot swelling is an extra sensation, a tightness that squeezes deliciously as more and more blood is forced inside by sheer stimulation.

Then it begins to get in the way, preventing your length from going all the way in, causing the pointed tip of your [$ desc('cock', "knotDick")] to lust for the unattainable depths of her cunt.  You press in, and get the sensation of the knot being squeezed in, crushing you with warm wet pleasure within her spasming cunt, only to release as you pull free.  As it continues to swell, you can no longer get your dick all the way inside her, your sperm-swollen knot bloated beyond her capacity.  Your desire is almost at its peak; within your grasp, but without that vice-like tightness around your knot it will be hard to cum.  You grunt and push hard, desperate to force the bulbous cock-flesh inside, and you're rewarded as it pops in with a wet squelch. The tightening pressure around the base of your [$ desc('cock', "knotDick")] pushes you over the edge, and the cum begins to shoot in her tight hole, with your [$ desc('cock', "knotDick")] trapped inside!

[if ((cumQ() < 25))]The cum slicks your dick as you continue trying to hump, easing the over-sensation of your dick while you're glued together by the bulbous knot locked in her snatch.[/if][if (((cumQ() >= 25) && (cumQ() < 100)))]Your cum expands her pussy, stretching her out and leaving your [$ desc('cock', "knotDick")] swimming in your spunk, trapped within her tight-stretched walls by your massive knot.[/if][if (((cumQ() >= 100) && (cumQ() < 500)))]Your cum begins to pump into her corked body, filling her hole to the brim.  Surely the pressure is piling the jizz deep into her womb, and after what feels like forever, the overfull spunk shoves back on your knot, a little dribbling out around the edges of her taut feminine folds as her pussy reaches its limit.[/if][if ((cumQ() >= 500))]Your cum spurts into her in rapid jets, coating the inside of her walls briefly white as more continues to pour into her. Her cunt begins to fill, and as she strugles to relieve the pressure that continues to pump into her, she only succeeds in spurring your orgasm to a new height.  You continue to blast within her, your knot holding her fast as she squirms, each shot of cum from your prick managing to squirt a tiny bit of jizz from your locked genitals.[/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_worm_scene.sand_worm_encounter"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:15"
todo: 0
---
While exploring the desert, the ground around you begins to quake. A large mound of sand is heading straight for you. You begin running in the opposite direction but the thing quickly catches up to you and leaps out of the sand, its looming shadow covering your own just before you dodge to the side, avoiding the crashing giant chitinous body that lands in where you were moments before and rapidly digging back underground again. A second later and its head and massive circular maw surges out of the sand again, staring at you before screeching loudly, sending strands of green fluid flying which smokes when making contact with the ground. **It's a sandworm, one of the desert's scariest residents and it's clearly going for you!**[pg][do combat SandWorm]

<<<SCENE>>>
---
id: "sand_worm_scene.lose_to_sand_worm"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:22"
todo: 23
---
[if ((player.tallness > (11 * 12)))]As you fall over to the ground defeated, the sand worm looms over you. Well clearly you just wouldn't fit in that gaping mouth of his so it can't exactly eat you. To your absolute surprise instead a tiny human sized pink woman slides out of its mouth and starts yelling angrily at you.[pg]"*My territory you biggy no welcome you leave! You're scaring away mates!*"[pg]You do try and clear the misunderstanding but the not so bright pink woman does not seem to care for your reasoning. In an effort to kick you out she begins to push your prone form across the desert. A few minutes later you're at the limit of her territory and she digs back underground heading back to whence she came. Beaten up you head back to camp.[pg][do goto @camp][else][if (!(status.Devoured))]On the verge of defeat, you try to run, but the sand worm surges out of the sand and crashes down onto you, its mouth swallowing you whole.[pg][/if][if (hasCock())]The world turns dark around you. There is no light here in the belly of the monster. As you ponder how the hell you're getting out of here, the slimy drip of some fluid drops on your head from the fleshy ceiling. Damn, you don't want to be digested by this thing! It's only when you try to stand up that you realize your body is entangled in a mass of fleshy squirming tentacles! Your gear is being forced off you piece by piece until you are completely naked and at their mercy! You try to punch the things away, but your arms are immediately restrained![pg]"*Why you struggling so much? You not in pain, right? I made sure you comfortable.*"[pg]From the shadow of the worm's innards, a small silhouette produces a pale light. It appears to be a human with light pink skin, pink hairs and crimson eyes. At first you're about to resume struggling in order to request help from what you assumed to be a second victim of the giant thing, but as she gets closer, you realize her body beneath waist level is meshed with the tentacle system within the beast belly… she is part of it.[pg]"*Just want mate. Can go after mating. Lets fuck?*"[pg]Unsurprisingly, for an invertebrate, she's clearly not the brightest tool in the shed, more a creature of extinct then reason but she seems to only be after your seed. Well, still better than getting digested by her. You accept to mate with her so long as she lets you free after.[pg]"*Sure, now we mate!*"[pg]Before you can say anything, she is already crawling toward you. The tentacles did short work on pulling you out of your gear, and now the sand worm is more than ready to take you in. She parts a few tentacles away, revealing a somewhat human looking pussy before wrapping her arms around your shoulder.[pg]Her hand roams around your body briefly, getting a feel of you before she leans closer, pulling toward her and guiding your dick in her. While you're already immobilized, stuck into the flora of her fleshy tentacles, the worm tongue-like appendage proceeds and slowly milk you of your semen. It would be rather pleasant if you didn't have the knowledge of having sex in the depth of some giant monster body while being covered in aphrodisiac clothes dissolving fluids![if (!(player.lowerGarment.isNothing))] Heck your underwear are already in ruin whatever is left of them you won't be able to use anymore![/if] The pressuire builds up within your lons as an incoming climax forces you back to reality. You unleash rope after rope of your seed into the greedy girl.[pg]"*Fair, fair me happy, you free… Go.*"[pg]A second later, you see the bright light of the sun as you are expelled from the worm's body, left hanging in the middle of the desert. The pink girl waves you off before digging back underground to do whatever those sex crazed invertebrates do once they finish mating. You, on the other hand, are exhausted by the session and need to return back to camp to recover.[pg][do fx sexReward("vaginalFluid", "Dick")][do goto @camp][else]The world turns dark around you. There is no light here in the belly of the monster. As you ponder how the hell you're getting out of here, the slimy drip of some fluid drops on your head from the fleshy ceiling. Damn, you don't want to be digested by this thing! It's only when you try to stand up that you realize your body is entangled in a mass of fleshy squirming tentacles! Your gear is being forced off you piece by piece until you are completely naked and at their mercy! You try to punch the things away, but your arms are immediately restrained![pg]The thing quickly seeks out your vulnerable pussy and [asshole], going right in. You cry out in pleasure as your insides are stuffed full of squirming tentacles driving your bitch button crazy. As you are about to reach orgasm, the tentacles squirm with increased vigor, making you arch your back in response as the tendrils drill deeper and deeper into your body, leaving a cool sensation from your lower spine all the way to your brain.[pg][if (todo("player.blockingBodyTransformations()"))]The sandworm sddenly spits you out and you watch with increasing confusion as it suddenly dives into the sands before you pass out.

[do fx sexReward("none", "Vaginal")][do goto @camp][else]Something hella weird is going with your body as the sensations suddenly extend far beyond your trapped legs… heck, do you even feel those anymore? Everything below your knees seem to have just vanished. The new overload of sensation as your spine seems to extend into infinity, thousands of new nerves you didn't know you had glowing afire with pleasure causes you to cum anew, juicing yourself around the tendrils invading your pussy. With the monster tendrils mostly immobile now, with no sign of actual digestion and exhausted by the ordeal you slowly fall asleep, curling yourself into the wet but comfortable mass that is the worm innards for a quick nap. You can escape later, right now you just want to rest.[pg]When you open your eyes, you see outside and inside at the same time, a weird experience that leaves you dazed and confused for a moment as your mind catches up with the feedback. A brief analysis of your body reveals two things, first you indeed are still within the worm, and second, you now are this very worm. Your upper body has merged with that of the giant invertebrate, becoming the tongue within its mouth. While the change seems to have greatly diminished your ability to think rationally beyond your irrepressible desire to mate, you are very much in control of this combined body. Every curve of the beast's titanic coils obeying your thoughts. With this kind of power you feel like you could wake to a demon army, beat them up and force them into mating you… wait that's not right.[pg]Something here definitely is very messed up but you can't exactly pinpoint what.[pg]Reproducing is your life purpose after all, and defeating the demons is how you will safeguard your eggs. Not too sure about what is going on here, you just decide to head back to camp.[pg][if (hasCock())][do fx killCocks(-(1), false)][/if][if ((biggestTitSize() < 2))][do fx growTits(2, 1, false, 3)][/if][if ((player.femininity < 80))][do stat femininity = 80][/if][do stat tallness = (11 * 12)][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.SANDWORM")][/if][do fx removeAllRacialMutation()]Gained combat ability: **Dig**

Gained combat ability: **Swallow Whole**:  Leap out of the ground and attempt to swallow your enemy whole for sticky pleasure time.

Gained combat ability: **Devastating Bite**: Strike for massive the damage as a bite natural weapon.

Gained combat ability: **Acidic Bite**: Your saliva has dissolving and aphrodisiac properties. Creatures stuck in your mouth take heavy periodic teases and acid damage based on your combined strength, toughness and libido modifier.

Gained combat ability: **Sting**: Inflict sand worm venom and minor damage, sand worm venom deals heavy strength and tease damage over time.

[do fx createPerk("TransformationImmunity2", 7, 0, 0, 0)]**Gained Perk: Transformation Immunity**

[/if][/if][/if]

<<<SCENE>>>
---
id: "sand_worm_scene.lose_as_tall_person"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:35"
todo: 0
---
As you fall over to the ground defeated, the sand worm looms over you. Well clearly you just wouldn't fit in that gaping mouth of his so it can't exactly eat you. To your absolute surprise instead a tiny human sized pink woman slides out of its mouth and starts yelling angrily at you.[pg]"*My territory you biggy no welcome you leave! You're scaring away mates!*"[pg]You do try and clear the misunderstanding but the not so bright pink woman does not seem to care for your reasoning. In an effort to kick you out she begins to push your prone form across the desert. A few minutes later you're at the limit of her territory and she digs back underground heading back to whence she came. Beaten up you head back to camp.[pg][do goto @camp]

<<<SCENE>>>
---
id: "sand_worm_scene.get_swallowed"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:42"
todo: 0
---
On the verge of defeat, you try to run, but the sand worm surges out of the sand and crashes down onto you, its mouth swallowing you whole.[pg]

<<<SCENE>>>
---
id: "sand_worm_scene.lose_as_male"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:46"
todo: 1
---
The world turns dark around you. There is no light here in the belly of the monster. As you ponder how the hell you're getting out of here, the slimy drip of some fluid drops on your head from the fleshy ceiling. Damn, you don't want to be digested by this thing! It's only when you try to stand up that you realize your body is entangled in a mass of fleshy squirming tentacles! Your gear is being forced off you piece by piece until you are completely naked and at their mercy! You try to punch the things away, but your arms are immediately restrained![pg]"*Why you struggling so much? You not in pain, right? I made sure you comfortable.*"[pg]From the shadow of the worm's innards, a small silhouette produces a pale light. It appears to be a human with light pink skin, pink hairs and crimson eyes. At first you're about to resume struggling in order to request help from what you assumed to be a second victim of the giant thing, but as she gets closer, you realize her body beneath waist level is meshed with the tentacle system within the beast belly… she is part of it.[pg]"*Just want mate. Can go after mating. Lets fuck?*"[pg]Unsurprisingly, for an invertebrate, she's clearly not the brightest tool in the shed, more a creature of extinct then reason but she seems to only be after your seed. Well, still better than getting digested by her. You accept to mate with her so long as she lets you free after.[pg]"*Sure, now we mate!*"[pg]Before you can say anything, she is already crawling toward you. The tentacles did short work on pulling you out of your gear, and now the sand worm is more than ready to take you in. She parts a few tentacles away, revealing a somewhat human looking pussy before wrapping her arms around your shoulder.[pg]Her hand roams around your body briefly, getting a feel of you before she leans closer, pulling toward her and guiding your dick in her. While you're already immobilized, stuck into the flora of her fleshy tentacles, the worm tongue-like appendage proceeds and slowly milk you of your semen. It would be rather pleasant if you didn't have the knowledge of having sex in the depth of some giant monster body while being covered in aphrodisiac clothes dissolving fluids![if (!(player.lowerGarment.isNothing))] Heck your underwear are already in ruin whatever is left of them you won't be able to use anymore![/if] The pressuire builds up within your lons as an incoming climax forces you back to reality. You unleash rope after rope of your seed into the greedy girl.[pg]"*Fair, fair me happy, you free… Go.*"[pg]A second later, you see the bright light of the sun as you are expelled from the worm's body, left hanging in the middle of the desert. The pink girl waves you off before digging back underground to do whatever those sex crazed invertebrates do once they finish mating. You, on the other hand, are exhausted by the session and need to return back to camp to recover.[pg][do fx sexReward("vaginalFluid", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "sand_worm_scene.lose_as_female"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:62"
todo: 22
---
The world turns dark around you. There is no light here in the belly of the monster. As you ponder how the hell you're getting out of here, the slimy drip of some fluid drops on your head from the fleshy ceiling. Damn, you don't want to be digested by this thing! It's only when you try to stand up that you realize your body is entangled in a mass of fleshy squirming tentacles! Your gear is being forced off you piece by piece until you are completely naked and at their mercy! You try to punch the things away, but your arms are immediately restrained![pg]The thing quickly seeks out your vulnerable pussy and [asshole], going right in. You cry out in pleasure as your insides are stuffed full of squirming tentacles driving your bitch button crazy. As you are about to reach orgasm, the tentacles squirm with increased vigor, making you arch your back in response as the tendrils drill deeper and deeper into your body, leaving a cool sensation from your lower spine all the way to your brain.[pg][if (todo("player.blockingBodyTransformations()"))]The sandworm sddenly spits you out and you watch with increasing confusion as it suddenly dives into the sands before you pass out.

[do fx sexReward("none", "Vaginal")][do goto @camp][else]Something hella weird is going with your body as the sensations suddenly extend far beyond your trapped legs… heck, do you even feel those anymore? Everything below your knees seem to have just vanished. The new overload of sensation as your spine seems to extend into infinity, thousands of new nerves you didn't know you had glowing afire with pleasure causes you to cum anew, juicing yourself around the tendrils invading your pussy. With the monster tendrils mostly immobile now, with no sign of actual digestion and exhausted by the ordeal you slowly fall asleep, curling yourself into the wet but comfortable mass that is the worm innards for a quick nap. You can escape later, right now you just want to rest.[pg]When you open your eyes, you see outside and inside at the same time, a weird experience that leaves you dazed and confused for a moment as your mind catches up with the feedback. A brief analysis of your body reveals two things, first you indeed are still within the worm, and second, you now are this very worm. Your upper body has merged with that of the giant invertebrate, becoming the tongue within its mouth. While the change seems to have greatly diminished your ability to think rationally beyond your irrepressible desire to mate, you are very much in control of this combined body. Every curve of the beast's titanic coils obeying your thoughts. With this kind of power you feel like you could wake to a demon army, beat them up and force them into mating you… wait that's not right.[pg]Something here definitely is very messed up but you can't exactly pinpoint what.[pg]Reproducing is your life purpose after all, and defeating the demons is how you will safeguard your eggs. Not too sure about what is going on here, you just decide to head back to camp.[pg][if (hasCock())][do fx killCocks(-(1), false)][/if][if ((biggestTitSize() < 2))][do fx growTits(2, 1, false, 3)][/if][if ((player.femininity < 80))][do stat femininity = 80][/if][do stat tallness = (11 * 12)][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.SANDWORM")][/if][do fx removeAllRacialMutation()]Gained combat ability: **Dig**

Gained combat ability: **Swallow Whole**:  Leap out of the ground and attempt to swallow your enemy whole for sticky pleasure time.

Gained combat ability: **Devastating Bite**: Strike for massive the damage as a bite natural weapon.

Gained combat ability: **Acidic Bite**: Your saliva has dissolving and aphrodisiac properties. Creatures stuck in your mouth take heavy periodic teases and acid damage based on your combined strength, toughness and libido modifier.

Gained combat ability: **Sting**: Inflict sand worm venom and minor damage, sand worm venom deals heavy strength and tease damage over time.

[do fx createPerk("TransformationImmunity2", 7, 0, 0, 0)]**Gained Perk: Transformation Immunity**

[/if]

<<<SCENE>>>
---
id: "sand_worm_scene.transformation_immune"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:108"
todo: 0
---
The sandworm sddenly spits you out and you watch with increasing confusion as it suddenly dives into the sands before you pass out.

[do fx sexReward("none", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "sand_worm_scene.beat_sand_worm"
npc: "sand_worm_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/SandWormScene.as:114"
todo: 0
---
Too [if ((monster.hp <= 0))]wounded[else]aroused[/if] to keep on fighting, the sand worm digs underground, escaping the battleground. [if (silly)Geeze you hate it when low budget actors flee the battlefield before you rape them!][pg][do goto @camp]

<<<SCENE>>>
---
id: "wanderer.wanderer_first_meeting"
npc: "wanderer"
image: null
gates: []
effects: []
choices: [{"label": "Help Him", "goto": "wanderer.wanderer_help_him"}, {"label": "Leave", "goto": "wanderer.wanderer_leave"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:36"
todo: 0
---
A small plume of dust rises in the distance, betraying the position of something else moving amongst the sandy dunes.   It grows larger as it approaches your position, revealing a bulky distorted shape lurking inside the cloud.  You cautiously approach, preparing to face some new demonic monstrosity.   As the sandy cloud parts, the blurred figure resolves itself into two distinct outlines.

On the left is a man carrying a heavily loaded wheelbarrow and struggling not to stumble in the sandy desert soil.  Slightly behind and to the right of the man is a shapely woman, her demonic origins plain to anyone who notices the spikes on her head.  As they near the man notices your presence and calls out, "*Ho, traveler!  Fine day isn't it?*"

The strange pair close the intervening distance, allowing you to make out more of their forms.  As expected, the succubus is quite a beauty, with curvy flesh in all the right places.  The man introduces himself as he struggles with his heavy load.  "*I am Marcus,  former traveler of extraordinary places and seeker of forbidden knowledge!  Though all that was a long time ago; I'm retired, you see.  I've settled down with my new partner, Lucia.*"  Marcus gestures, indicating the bored-looking succubus accompanying him.

You start to greet them, but nearly faint in shock – Marcus' wheelbarrow isn't full of cargo.  It's the only thing keeping his oversized balls from dragging in the sand!  He smiles at your reaction and winks lewdly, "*Why do you think I have to keep a succubus around?  If I don't empty these puppies every hour or two I damn near explode!*"  Looking thoughtful for a moment, Marcus nods to himself and asks, "*I don't suppose you have a moment to help me with a quandary I've been having?*"

<<<SCENE>>>
---
id: "wanderer.wanderer_leave"
npc: "wanderer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:46"
todo: 0
---
Marcus looks disappointed and sighs, hefting his wheelbarrow and waddling away.  Lucia bounces after him, looking like the cat that got the cream.  You wonder what all that was about.   What a strange land.

<<<SCENE>>>
---
id: "wanderer.wanderer_repeat_meeting"
npc: "wanderer"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "wanderer.wanderer_help_him"}, {"label": "Leave", "goto": "wanderer.wanderer_leave"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:53"
todo: 0
---
Marcus waves to you as he crests a nearby dune, yelling a greeting.  "*Hey traveler!  Do you have a moment to help a man with a question of theological and moral imperatives?*"

His succubus accomplice, Lucia, snorts in disdain.

<<<SCENE>>>
---
id: "wanderer.wanderer_help_him"
npc: "wanderer"
image: null
gates: []
effects: []
choices: [{"label": "Go Demon", "goto": "wanderer.wanderer_go_demon"}, {"label": "Stay Human", "goto": "wanderer.wanderer_stay_human"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:60"
todo: 0
---
"*Oh good!*" he exclaims as he begins elaborating.  "*My dear succubus here is growing tired of our arrangement, and she wants me to give up the last of my humanity and become a demon like her.  I'm not really sure I want to lose my soul, but at the same time, I know enough about their kind to know I'd REALLY enjoy being an incubus, if you know what I mean.  Before I make the plunge, I'd like a second opinion – what do you think?*"

He glances over his shoulder with almost a small measure of fear.

<<<SCENE>>>
---
id: "wanderer.wanderer_stay_human"
npc: "wanderer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:67"
todo: 0
---
"*You little mortal fuckwit!*" screams Lucia before turning to her human lover, "*Don't listen to the foolish mortal, love; think of the fun we could have together!*"

Marcus shakes his head sadly, "*[if ((gender() <= 1))]He[else]She[/if] is right, my soul is immortal and not to be sacrificed so lightly.  Why don't we stick to our original agreement another decade and mull it over then?*"

Lucia pouts, nearly on the verge of tears, "*Fine!  But don't expect me to be happy about it.*"  She pats his swollen balls roughly, smirking down at him, "*and I'm going to let these swell up nice and tight before I take my next meal!*"  Marcus sighs, though you think you spy the hint of a smile on his lips, "*As you wish... thanks for your guidance traveler, and may you find what you seek in this strange land.*"

As they turn to leave, Lucia scowls at you over her shoulder...[do stat lust += 1][do stat cor += -(5)][do fx createStatusEffect("WandererHuman", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "wanderer.wanderer_go_demon"
npc: "wanderer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:82"
todo: 0
---
Lucia breaks into a mischievious smile as you suggest taking her up on her offer.  She sashays over to you, flesh jiggling enticingly the whole way.  She leans close, sliding a slender finger down the center of your chest.  "*Thank you for this.  Should we meet again, I promise rewards fit to make a whore faint.*"

Marcus raises an eyebrow at the exchange, but smiles as his demonic lover returns to his side.  Lucia winks again, and huge wings explode from her back.  She grabs Marcus, who bleats in surprise, and lifts off, flying away with her prize to her lair.[do stat lust += 5][do stat cor += 1][do fx createStatusEffect("WandererDemon", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "wanderer.wanderer_demon_epilogue"
npc: "wanderer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:93"
todo: 1
---
[if (status.WandererDemon)][if ((statusv("WandererDemon", 1) == 0))]A winged shadow flashes by.  You look up, but can't find its source in the searing desert sun.   A tap on your shoulder is all the warning you get before a curvy body is pressed against you, stroking and touching you in all the right ways.

"*I stopped by and I wanted to thank you for this,*" Lucia purrs, balancing a purple crystal along her knuckles.  It sparkles and glitters with a light in the sunlight as she speaks, "*You see, when a human or other mortal creature finally begins to desire corruption and pleasure more than everything else, they can become a demon.  The process leaves behind a single crystal of lethicite – this crystal.  It's a power source beyond anything you can comprehend, and I have you to thank for giving it to me.*"

Lucia places a small bottle in your hand.  "*So thank you, and have this present.  Perhaps you can create some lethicite for us later... oh, and before I forget, Marcus is loving his new existence.*"

She steps away and blows a kiss as her wings unfurl.  With a powerful downstroke she scatters sand everywhere, forcing you to throw an arm in front of your eyes.  When the debris settles, she's gone.

[do stat lust += 5][do fx takeItem("SDELITE")][do goto @camp][else][if ((statusv("WandererDemon", 1) == 1))]Lucia zips by overhead, spreading her legs and openly frigging her moist hairless slit and moaning lustily.  After a few moments she creams herself, dripping her juices over the dunes.  She licks her fingers and waves, unclipping an item from her belt and dropping it down towards you.

[if ((50 < (player.spe + roll("wanderer.wanderer_demon_epilogue#1:0", 60))))]You handily catch a small potion vial.  When you look up, she's gone.

[do fx takeItem("SDELITE")][do goto @camp][else]You dive for the falling bottle, but miss, and it shatters into the sands, the fluids wicking away nearly instantaneously.[/if][/if][/if][/if]

<<<SCENE>>>
---
id: "wanderer.wanderer_epilogue_human"
npc: "wanderer"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Desert/Wanderer.as:124"
todo: 1
---
[if (status.WandererHuman)][if ((statusv("WandererHuman", 1) == 0))]As you journey the desert, you see the twin figures of Marcus and his demonic companion, Lucia, in the distance.   Judging by the frantic bobbing of Lucia's head in Marcus's lap, she's just getting ready for a meal.  Closing the distance, you watch curiously as her throat bulges obscenely to keep up with the huge cum-load.  In time she flops back, a few huge globules of cum exploding onto her form like bursting water-balloons as Marcus' orgasm finishes, leaving her a cum-stained wreck.

[if ((player.cor < 33))]You duck back behind a dune, blushing furiously.[else][if ((player.cor < 66))]You blush crimson as you swear you see Lucia look right at you and wink.[else]You openly leer at the crude display, whistling lewdly at the blissful couple.  Marcus looks up and gives a cocky smile, while Lucia licks her lips and gives you a predatory grin.[/if][/if][do stat lust += 10][else][if ((statusv("WandererHuman", 1) == 1))]While exploring the desert, you find a strange bottle half-buried in the sand.  A small note is tied to it:

"*I just knew you'd find this.  Try this a few times and I think you might change your mind about Marcus' situation.
  -Lovely Lucia*"

[do fx takeItem("SDELITE")][do goto @camp][/if][/if][/if]
