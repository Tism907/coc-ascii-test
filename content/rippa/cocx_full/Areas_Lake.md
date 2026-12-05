<<<PACK>>>
<<<SCENE>>>
---
id: "callu_scene.ottah_girl"
npc: "callu_scene"
image: "callu-intro"
gates: []
effects: []
choices: [{"label": "Fuck Her", "goto": "callu_scene.ottergirl_likes_dongs", "if": "(((!((player.lust < 33))) && (hasCock())) && !((todo(\"player.shortestCockLength()\") > 48)))"}, {"label": "Facesitting", "goto": "callu_scene.otters_for_gals", "if": "((!((player.lust < 33))) && ((hasVagina() || !(hasCock()))))"}, {"label": "Get Fish", "goto": "callu_scene.get_some_fish_ya_fatty", "if": "((flag.MET_OTTERGIRL > 1))"}, {"label": "FishingPole", "goto": "callu_scene.get_dat_fishing_pole", "if": "((keyItem(\"Fishing Pole\") < 0))"}, {"label": "Leave", "goto": "callu_scene.avoid_ze_otter_pussy"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:19"
todo: 1
---
[do flag MET_OTTERGIRL += 1][if ((flag.MET_OTTERGIRL == 1))]Your exploration of the lakeside takes you further than you've gone before.  The water here is almost completely still, its waters [if ((!(flag.FACTORY_SHUTDOWN) == 2))]crystal clear, giving you a stunning view of the lakebed[else]only slightly clouded, giving you an obscured view of the lakebed[/if].  Fish dart to and fro within the waters, caring little for your explorations above the waves.

You watch the fish for a few minutes until you notice that you're not alone on the shoreline. Further down the sandy beaches sits a solitary, feminine figure, her legs parted and arched.  A fishing rod is held lazily in her hands.  You trace the fishing line with your eyes, seeing a little piece of flotsam bobbing up and down a fair distance into the water.

You decide to approach this figure, who notices your advance. You spot her subtly shift her position, as though she's readying her body to bolt if you turn out to be hostile.  But still, she lets you approach.  The closer you get, the more of her features you can make out.  Her skin appears to be covered with damp, brown fur.  A long, thick tail sticks out from behind her, at least as wide-around as her leg, narrowing down into a rounded tip.  A short mop of sun bleached blonde hair, barely reaching down to her chin, frames a human-like face with a cute, upturned button nose. Her body, which is lithe and toned like that of a champion swimmer, is covered only by a two-piece bikini.  Her chest is surprisingly small, perhaps only A-cups, though she looks physically mature.  Identifying this person as an otter-girl, you'd guess larger breasts would make it harder to swim.

You stop a few feet away from her. She gives you a friendly smile.  "*Well hey there, friend. You don't smell like one of them demon fellers,*" she says with a light accent, reminding you of the farmers' daughters back in Ingnam. Her eyes travel up and down your body.  "*So,*" she says cheerfully, "*you wanna fish'n'fuck?*"

You can't help your eyebrow from quirking upwards.  What did she say?

"*Fish'n'fuck,*" she replies, simply.  "*I fish, you fuck. Ya ain't dense, are you [if (gender() != 2)]boy[else]girl[/if]?*"

That's it?  She doesn't even know you and she's just offering it up like that?[if (flag.SILLY_MODE_ENABLE_FLAG)]  No tragic backstory to go through? No annoying combat encounter? Just meet and fuck?  My god, what has this world come to?[/if]  You don't even know her name!

"*Name's Callu.  Don't worry darlin', I don't plan on stickin' nothin' where it don't belong,*" her soft voice chimes, "*Unlike damn near everything else around here.*"

Well, how about it?[else]Your explorations of the lake lead you back to Callu, the otter girl. She sits lazily on the beach; fishing rod in hand, as usual. She gives a friendly wave as you approach, and pats the sandy patch of lakeside next to her.

"*Well ain't you a sight for sore eyes.*"  You sit down next to her and relax, just sitting and watching the makeshift bobber tip and sway in the water.  "*You up for a fish'n'fuck then?*" she asks suddenly, brushing a strand of her sun bleached blonde hair out of her face.

Well, are you?[/if][if ((player.lust < 33))]

You aren't aroused enough to fuck her.[else][if (hasCock())][if ((todo("player.shortestCockLength()") > 48))]

Unfortunately, you don't think she can quite handle your cock.[/if][/if][/if]

<<<SCENE>>>
---
id: "callu_scene.ottergirl_likes_dongs"
npc: "callu_scene"
image: "callu-sex-fuck"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:78"
todo: 20
---
The moment you agree, a sly smile spreads across her face.  She jams the end of her fishing pole into the sand like a post, to prevent it from going anywhere, and stands up.  There's no tease, no ceremony as she strips out of her bikini bottoms and tosses them aside.  Her newly revealed mound has only the barest tuft of pubic hair, a little wisp of blonde hair amongst the sparse brown fur.

You move forward, intent on groping Callu's little breasts still hidden beneath the bikini top, but she holds up a hand and says, "*Whoa there darlin', that ain't how a fish'n'fuck works.  You just lay down, and I'll take care of everything. And make sure you're as naked as a newborn babe.*"

Strange, but you oblige, stripping off your [armor] and gear and tossing them aside. Callu instructs you to lay down on the beach next to her fishing pole, which you likewise oblige.  The otter-girl straddles your stomach, facing away from you, though her thick, heavy tail is thankfully kept away from your face.[if ((cockLength(todo("x")) < 6))]

"*Well butter my buns and call me a biscuit, ain't this a cute little thing,*" she remarks, inspecting your tiny cock.  "*I ain't never seen one this small.  I just wanna wrap it up in a little bow and cuddle with it.  You sure it ain't a clit, darlin'?*"[else][if ((cockLength(todo("x")) < 10))]

"*Just packin' the average model, eh?  Nothin' wrong with that,*" she remarks while inspecting your cock.[else][if ((cockLength(todo("x")) < 24))]

"*Oh my, now that's a manly piece of meat right there,*" she remarks, inspecting your oversized cock.  "*I could enjoy that bad boy all day.*"[else]

"*Whoa nellie,*" she says, her eyes going wide as they feast upon your giant cock.  "*That.  That right there, darlin', is one grade-A trouser snake.  I've seen centaurs that'd look like geldings next to you.*"[/if][/if][/if]  She leisurely stretches out across your stomach and chest, letting her cunt come to rest right in front of your face.

You feel slender but powerful fingers wrap around your cock, followed shortly after by a pair of lips. They encircle your [cockhead] and suck, creating a delightful tingling sensation that travels down your cock and into your core.

"*Hey darlin', better get to lickin', we want this [if ((cockLength(todo("x")) < 6))]little, wanna-be cock[else]bad boy[/if] to slip right in, don't we?*"  Callu murrs back at you.  You most certainly do, so you lean your head forward ever-so-slightly, extending your tongue and lapping at her delicate pussy lips.  In no time at all they become puffy and flushed, blossoming outwards like a perverse flower.  You run your tongue up and down each and every fold, occasionally stopping to flick over her rapidly hardening clitoris.

Likewise, her tongue and lips dance over your [$ desc('cock', todo("x"))] like a trio of dancers. They spin, twist, hop and tease, ensuring that no inch is left untouched.  She pays particularly close attention [if ((cockType(todo("x")) == "HORSE"))]to your flare, sucking, teasing and [else][if ((cockType(todo("x")) == "DEMON"))]to the demonic nodules ringing your cock, [else][if ((cockType(todo("x")) == "ANEMONE"))]to the little wriggling tentacles ringing the head and base of your cock, [else][if (hasKnot(todo("x")))]to the base of your cock, planting sloppy kisses on your knot, [else]to the sensitive little spot on the underside of the head, [/if][/if][/if][/if]lavishing it with attention.  Precum and saliva practically pour down the length of your shaft, tickling your [if ((hasBalls() && hasVagina()))]balls and cunt[else][if (hasBalls())]balls[else][if (hasVagina())]cunt[else]ass[/if][/if][/if] as they dribble down and form a small puddle between your [legs].

After several minutes of this, Callu relinquishes her hold on your member and says, "*Mm, I reckon that'll work just fine.*"  She sits up and positions herself over your [$ desc('cock', todo("x"))].  Slowly she lowers herself, first taking your [cockhead].  Her cunt, slick and aroused as it is, offers no resistance despite its tightness.  Its walls pulse and quiver around you, as though the otter has complete control over it.  Inch by inch she sinks down further, [if ((cockLength(todo("x")) < 10))]until she comes to rest on your lap[else][if ((cockLength(todo("x")) < 24))]slowly devouring your entire cock, until she finally comes to rest on your lap[else]an excruciatingly long process as feet worth of hard cockmeat disappear into her snatch. There's a small moment of resistance, followed by a soft squelch and a sudden "*Oooh*" from Callu.  With no small amount of trepidation, you realize you've just penetrated into her womb.  You can't tell from the way she's facing, but you're certain her stomach has to be bulging outwards at this point[/if][/if].

With your entire [if ((cockThickness(todo("x")) >= 3))]impressive [/if]girth within her she settles down on your lap, stretching her legs out before retrieving her fishing rod.  "*Now don't you go movin' about, darlin',*" Callu says over her shoulder.  "*Don't wanna go scarin' the fish away.  I'll let ya go after I catch a few good ones.*"

Surprisingly, you can still feel a throbbing around your [$ desc('cock', todo("x"))], reaffirming your belief that she can somehow control the muscles buried within her abdomen.  Even as you lay stock-still on the sandy beach, you feel the sensation of thrusting, as though you were actively fucking this little slut sitting atop you.  The feeling is extremely pleasant, not to mention a little hypnotic.  You reach your hands up to grasp Callu's hips lightly.  She doesn't seem to mind, though as you start squeezing her in time with your phantom thrusts a quick swat to your hand lets you know that you're crossing an unspoken boundary.

With nothing else to do, you close your eyes and relax.  The rhythmic pulsing of this otter-girl's tight pussy seems to deepen your relaxation, though your dick remains as hard as it's ever been. Minutes pass, and the thrusting sensation doesn't appear to be dying down.

A sudden, strange high-pitched sound suddenly rings out and your head bolts upright, only to see Callu reeling in a fish.  She looks it over, nods once to herself and tucks it away in an ice chest cleverly buried under the sand right next to the two of you.  Afterwards she stands up, letting your dick fall out of her.  Your [$ desc('cock', todo("x"))] feels strange, and uncomfortably naked somehow, especially as a cool wind blows over its saliva and femcum-covered skin.

It doesn't have to suffer long, at least, as Callu casts a new line and positions herself over your cock once more. Inch by delicious inch sinks into her, making you shiver all over.  However, this time she doesn't sit all the way down.  Instead she straddles your waist, standing on the balls of her feet.  The now-familiar pulsing returns, but in addition she gyrates her hips, circling them around and around.  With each rotation it feels as though your cock is being squeezed tighter and tighter, but this time you can't simply relax and close your eyes, not with that captivating bubble butt swaying in front of your face.

Her rear swings and swivels, spins and pirouettes, but the entire time her focus on the fishing line remains constant.  It's as if you're a side-note to her day; as though sex like this, with such mind-blowing sensations, was an everyday occurrence.  The movement of her hips intensifies, as does the pulsing within that sweet, hot snatch.  In no time at all your vision begins to go hazy, your body tensing as it's wracked with pleasurable, orgasmic electricity.

Your body arches, thrusting your cock fully inside Callu, your hips meeting with a lewd, wet smack.  Your cock jerks, spurting jet after jet of seed into the otter-girl's greedy cunt.[if ((cumQ() >= 250))]  There's so much of it, [if ((cumQ() < 500))]some of it begins to dribble down your cock, forming a puddle right under your ass cheeks[else][if ((cumQ() < 1000))]it begins to spray out of the edges of your cock, like water coming out of a blocked faucet[else][if ((cumQ() < 2000))]Callu's stomach begins to visibly inflate, even from your point of view[else]Callu's stomach inflates to a huge degree. She suddenly looks to be about eight months pregnant, though she doesn't seem bothered by this in the least[/if][/if][/if].[/if]  Her womb greedily takes everything it can, until you fall back onto the ground, exhausted.

To your surprise, Callu simply picks up where she left off[if ((cumQ() >= 2000))], despite the huge belly she now sports[/if].  Gyrations, thrusts and the constant cadence of her cunt work together to keep you unbearably hard.  Apparently she's not satisfied.

It takes at least three more orgasms and seven caught fish before Callu relaxes; securing her fishing rod and setting it aside.  She lays backwards, pressing her back into your stomach and chest, and swivels her head to kiss you on the lips.  "*Mmmm, you're such a good sport darlin',*" she murrs, still clenching down on your cock.  "*I ain't never had a fish'n'fuck like you before.*"  The fisherwoman moves to stand up, and [if (hasKnot(todo("x")))]fails, held fast by the knot tying the two of you together. She looks at you in surprise, but eventually smiles and leans back down. The two of you cuddle for half an hour, until your knot deflates enough to let her *pop* off of it. She stands and [/if]slips her bikini bottoms into a canvas bag.

From the same bag she pulls out a delicious smelling piece of cooked fish, wrapped in a large green leaf.  She hands it to you, saying simply, "*Fish and a fuck, darlin'.  I got mine and you get yours.*"  You nod absently, taking the piece of wrapped fish.  Callu gives your rapidly limpening cock a little pat on the head, before gathering up her things and heading off down the beach, leaving behind a trail of cum and other love juices.

You take a minute to recover before doing the same.  [do fx sexReward("vaginalFluids", "Dick")][do stat sens += -(1)][do fx takeItem("FISHFIL")]

<<<SCENE>>>
---
id: "callu_scene.otters_for_gals"
npc: "callu_scene"
image: "callu-sex-facesit"
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:189"
todo: 1
---
The moment you agree, a sly smile spreads across her face.  She jams the end of her fishing pole into the sand like a post, to prevent it from going anywhere, and stands up.  There's no tease, no ceremony as she strips out of her bikini bottoms and tosses them aside.  Her newly revealed mound has only the barest tuft of pubic hair, a little wisp of blonde hair amongst the sparse brown fur.

You move forward, intent on groping Callu's little breasts still hidden beneath the bikini top, but she holds up a hand and says, "*Whoa there darlin', that ain't how a fish'n'fuck works.  You just lay down, and I'll take care of everything. And make sure you're as naked as a newborn babe.*"

Strange, but you oblige, stripping off your [armor] and gear and tossing them aside.  Callu instructs you to lay down on the beach next to her fishing pole, which you likewise oblige.  The otter-girl straddles your stomach, facing away from you, though her thick, heavy tail is thankfully kept away from your face.

Callu leans down, laying her body across yours so that her warm, sweet-smelling cunt is positioned just in front of your face.  Meanwhile, you feel delicate, powerful fingers probing at your [vagOrAss].  A long wet tongue licks over your [if (hasVagina())]folds[else]pucker[/if], and you feel compelled to do the same to her.  You let your tongue extend and lap at her delicate pussy lips.  In no time at all, they become puffy and flushed, blossoming outwards like a perverse flower.  You run your tongue up and down each and every fold, occasionally stopping to flick your tongue over her rapidly hardening clitoris.

Likewise, her tongue and lips dance across your flesh like a trio of dancers.  They twirl, spin, hop and tease.  Not one inch is left untouched.  From your [if (hasVagina())]clit[else]unnatural bare crotch[/if] down to your pucker, she leaves a trail of sloppy smooches.  You mirror her movements, attempting to give her the same experience she's giving you.  A low murr escapes her lips, and she squirms above you slightly as your tongue hits the right spots.

After several minutes of this tasty sixty-nine Callu gives your mound one last kiss and sits up, practically burying your face in her snatch.  "*Ya'll just sit tight and put that tongue to work, kay?  Key ingredient in a fish'n'fuck, is of course, the fish.*"  You voice your disapproval, though all that comes out is a garbled "*mmmrrrrppphh.*"  Callu ignores your protests, instead retrieving her fishing pole and sitting back further, pressing herself even harder against your face.  With her fantastic behind blocking your view, you can't see anything that's going on, and are only able to hear the quiet "*tick-tick*" of her fishing pole.

You know full well that you could get out of this if you wanted to, however the scent of the girl's musky mustelid muff is just too powerful, too intoxicating, too heavenly to ignore.  Instead of struggling you go to town, rubbing your face in it as you lick, slurp and suck at the lips pressed against your mouth.  Up and down your tongue goes, in and out, teasing her soft, swollen lips and pressing hard against her hard, aching clit as you gorge yourself on her pussy.[if (todo("player.hasLongTongue()"))]

You extend your abnormal tongue, plunging it deep into Callu's depths. This actually elicits a little squeak from the fisherwoman, who shifts from side to side in shock.  You let your tongue push further in, as if it were a cock.  Spreading her as you delve deep, you taste the otter from the inside out, reveling in the taste of her sweet, tight hole.  Eventually your tongue comes to an obstruction, a tight ring that bars your way forward.  You grin, or at least try as hard as you can to do so, what with the weight of an otter-girl sitting on your face and 12 inches of tongue sticking out of your mouth.  The tip of your tongue whirls around her cervix before finding the center and slowly pushing inside.  Another "*eep*" arises from Callu, though this one turns into a contented sigh.  With the tip of your tongue in her womb, you begin to slather her walls with saliva.  Every tender flick of your tongue makes the girl riding your face shiver with pleasure.  All good things must come to an end, however, and your tongue eventually gets so tired you have no choice but to draw it back in.[/if]

This goes on for the better part of an hour.  You find yourself hunting for the little spots that make your sexy little friend jump and squeal, all while she reels in fish after fish.  Several orgasms, half a dozen fish and one extremely messy face later, you hear Callu reel in her line for the last time before setting it off to the side with a clatter.  She rises from your face, allowing you to breathe the fresh air once more.

Grinning down at you, your face plastered in girlcum, the fisherwoman leans down and gives you a great big kiss.  "*Mmm, ain't that a tasty treat,*" she notes.  "*Now since ya been so good to me, I just wanna return the favor.*"  Callu gets back in the sixty-nine position that started this all off, but grabs hold of you and flips over onto her back.

You sit up, straddling her face this time, as she dives nose first into your [if (hasVagina())]quivering quim[else]rump[/if].  Her lips are like magic as they go, sucking and lavishing your entire crotch with delightful attention.  You find your entire body shivering with pleasure as she attends to you, your body quickly heating up as her tongue presses all of your buttons.  Everything from your fingertips down to your toes tingles and shudders under Callu's ministrations, leaving you squirming and undulating on her face, a deeply satisfied growl rising in your throat.

Grabbing hold of your [nipples], you start playing with them while Callu does her thing.  Your fingers deftly tweak and tease them, knowing all the right techniques to really get you going.  [if (hasFuckableNipples())]You even slip a finger or two inside, stretching your nipple-cunts out with deliciously pleasurable results.  [/if]Combined with Callu's tender tongue [if (hasVagina())]paying lip service to your wet cunt[else]doing a cave dive in your rear[/if], you can't hold out much longer.  All the tingling in your body seems to get forced through your veins, coalescing in a single spot within your groin.  The pressure builds and builds as orgasmic energies begin overflowing.  Your legs and arms tremble, your head wobbles uncertainly, and you can't even guess at what your spine is attempting to do.

The pleasure within you finally bursts outwards, shooting through every nerve, inflaming every fiber of your being.  [if (hasVagina())]Your snatch clenches and clamps down on thin air, flooding Callu's face with your feminine juices in a tasty, refreshing spray.[else]Your asshole clenches and spasms randomly, aching to be filled by something, anything in your quest for release.[/if]  The orgasmic bliss makes you collapse forwards, dropping you onto all fours. However, your blonde lover grips your thighs firmly, clearly intent on fully repaying her debt.

Several orgasms later, you're little more than a quivering mass of flesh riding atop the fisherwoman's face.  She wriggles out from underneath you and licks her lips, happy to guzzle down the last of your juices.  Callu gives your back a little rub down, saying, "*Well that sure was a refreshing break, darlin'.*"  You can only groan in response, your body too sore from back-to-back orgasms to really form any kind of coherent response.

The blonde otter sets all her gear up in one pile, and tucks away her bikini bottoms into a canvas bag.  From the same bag she pulls out a delicious smelling piece of cooked fish, wrapped in a large green leaf.  She sets it beside your still-trembling body, saying simply, "*Fish and a fuck, darlin'.  I got mine and you get yours.*"  You nod absently, reaching out to touch the wrapped up piece of fish.  Callu gives your back another quick rub down, before gathering up her things and heading off down the beach, completely naked from the belly down.

You take several minutes to recover before doing the same.  [do fx sexReward("vaginalFluids")][do stat sens += -(1)][do fx takeItem("FISHFIL")]

<<<SCENE>>>
---
id: "callu_scene.avoid_ze_otter_pussy"
npc: "callu_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:248"
todo: 0
---
You shake your head and explain you can't.  She simply shrugs, "*Ain't no skin off my back.*"

The two of you sit in silence for a little while.  It doesn't feel like an awkward silence, just a serene, relaxing void of noise.  The gentle lapping of the water almost puts you to sleep.  Eventually, you stand, say your goodbyes and leave.  As you're leaving, Callu shouts, "*Come round any time, ya hear?*"  You nod absently, then make your way back to camp.

<<<SCENE>>>
---
id: "callu_scene.get_some_fish_ya_fatty"
npc: "callu_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:258"
todo: 0
---
You tell Callu you're a little more interested in the fish than the fuck, at least for today.  She shrugs once before jamming the end of her fishing pole into the sand like a post and turning towards her pack.

She retrieves a delicious-smelling slab of roasted fish, properly salted and wrapped in a large green leaf.  "*Here ya're, fresh as it comes 'less you want it still walkin' and talkin'.*"

You thank Callu for the food and take your leave.  [do fx takeItem("FISHFIL")]

<<<SCENE>>>
---
id: "callu_scene.get_dat_fishing_pole"
npc: "callu_scene"
image: null
gates: []
effects: []
choices: [{"label": "Buy it", "goto": "callu_scene.yes_miss_i_have_gems", "if": "((player.gems >= 50))"}, {"label": "No thanks", "goto": "callu_scene.no_i_not_wanna_fishing"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:272"
todo: 0
---
You mention to Callu that you would like to fish too, but you have no idea where to find a fishing pole."*So you want to start fishing too eh? That's a humble pleasure of life. Don’t worry about finding one, I got an extra if you can pay me for it. For 50 gems it's yours.*"

<<<SCENE>>>
---
id: "callu_scene.yes_miss_i_have_gems"
npc: "callu_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:282"
todo: 0
---
Sure, why not. You buy the fishing pole from Callu.

**You now have a fishing pole. Every now and then while on a body of water you will be able to retrieve fishes.**[do stat gems -= 50][do fx createKeyItem("Fishing Pole", 0, 0, 0, 0)]

<<<SCENE>>>
---
id: "callu_scene.no_i_not_wanna_fishing"
npc: "callu_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/CalluScene.as:291"
todo: 0
---
You will pass on this for now.

"*Well all okay. Just ask again if you ever change your mind.*"

<<<SCENE>>>
---
id: "fetish_cultist_scene.fetish_cultist_encounter"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:29"
todo: 1
---
You see a largely human-looking young woman in the distance in a strange, whorish outfit, seemingly lost in prayers that sound like nonsense to you.  Finally noticing your presence, she confronts you with a lewd smile on her face.

She has clearly lost her grasp on sanity, and filled the void with pure perversion.[do flag FETISH_FOLLOWER_SUBTYPE = 0][do combat FetishCultist]

<<<SCENE>>>
---
id: "fetish_cultist_scene.fetish_cultist_hm_encounter"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:39"
todo: 1
---
You see a largely human-looking young woman in the distance in a strange, whorish outfit, seemingly lost in prayers that sound like nonsense to you.  Finally noticing your presence, she confronts you with a lewd smile on her face.

She has clearly lost her grasp on sanity, and filled the void with pure perversion.[do flag FETISH_FOLLOWER_SUBTYPE = 3][do combat FetishCultist]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: [{"label": "Nurse", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse", "if": "(todo(\"sceneHunter.lossSelect\"))"}, {"label": "Mistress", "goto": "fetish_cultist_scene.cultist_rapes_you__mistress", "if": "(todo(\"sceneHunter.lossSelect\"))"}, {"label": "Cage", "goto": "fetish_cultist_scene.cultist_rapes_you__zoo", "if": "((todo(\"sceneHunter.lossSelect\")) && ((isTaur() || isNaga())))"}, {"label": "Stables", "goto": "fetish_cultist_scene.cultist_rapes_you__stables", "if": "((todo(\"sceneHunter.lossSelect\")) && ((((player.lowerBody == todo(\"LowerBody.HOOFED\")) && (countCocksWithType(\"HORSE\") > 0)) && hasBalls())))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:55"
todo: 11
---
The thoughts of fetishes have become so strong that they override everything else.  You see the [$ fn("fetish_cultist_scene.cname")] moving towards you, but you can't possibly fight anymore.  She reaches out and touches you, and you fall to the ground as the multitudes of thoughts cascade into one.

[if (todo("sceneHunter.lossSelect"))]Before passing out, several images blink before your eyes. A sexy nurse, a noble mistress[if ((isTaur() || isNaga()))], an animal cage[/if][if ((((player.lowerBody == todo("LowerBody.HOOFED")) && (countCocksWithType("HORSE") > 0)) && hasBalls()))], horse stables[/if]... Which image will you try to grasp before you swoon?[/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.after_rape"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:396"
todo: 0
---
[if (((player.inte <= 10) && (roll("fetish_cultist_scene.after_rape#0:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.plug_swimsuit_vag"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:413"
todo: 0
---
[if (hasVagina())]You decline the vibrators; you'd much rather take her incredibly wet pussy.  [else]You tell her you're gonna fuck her.  [/if]She nods at you and turns around shivering even harder.  You step forward and put your hands on her shoulders, then start to run them over her body, while your [cocks] pokes her in the back.  "*Oh fuck me, I need you to fuck me now!*" she screams.  Grinning, you push her to the ground and grip her pert, bouncing breasts.  You push her bathing suit to the side so that you have access to her waiting snatch.  You assure her that you'll be fucking her all right, all while you tease and play with her exposed body.

When you push your [$ desc('cock', biggestCockIndex())] inside her, she goes absolutely insane underneath you.  She squirms and wriggles all over your [$ desc('cock', biggestCockIndex())], as you [if ((cockArea(biggestCockIndex()) < 50))]push further and further until you're all the way inside her.[else][if ((cockArea(biggestCockIndex()) < 200))]push further and further, until to your great delight, she manages to take all of your massive member without any trouble![else]manage to get your monster cock further and further inside her.  To your immense shock, she manages to take the whole thing, without it seeming to warp her body at all![/if][/if]  Her slick interior seems to fit your shaft perfectly, and with the way she is squirming around you, you're getting one hell of a ride.

After all the foreplay, the two of you are already reaching your peaks thanks to her incredible, tight cunt and its ministrations to your member.  The [$ fn("fetish_cultist_scene.cname")] is screaming in pleasure, telling you to look at her, to fondle her, and to fuck her; you happily oblige her.  Her interior contracts about your [$ desc('cock', biggestCockIndex())] as you loose the proof of your orgasm deep inside her.[if ((cockTotal() > 1))]  Your remaining cock[if ((cockTotal() == 2))] lets loose its load[else]s let loose their loads[/if] onto her back and legs, [if ((cumQ() < 50))]adding a little white decoration[else][if ((cumQ() < 200))]adding a liberal coating of white to her body[else]drenching her in your cum[/if][/if].[/if]

You stand up and clean yourself off, thoroughly satisfied with the encounter.  The [$ fn("fetish_cultist_scene.cname")], on the other hand, collapses in a quivering pile of pleasure on the ground.[do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "fetish_cultist_scene.swimsuit_vibrators"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:447"
todo: 4
---
You suggest that you're interested in trying the vaginal vibrators she offered.  The [$ fn("fetish_cultist_scene.cname")] nods, and turns to face you holding two surprisingly large toys in her hands.  They're shaped like a long tube, with a small arm on the side near the handle that points towards the end.  You aren't sure where they came from, but you'd guess she used the same magic that she uses to shift her clothing to get them.

[if ((todo("player.looseness()") <= 2))]You're very intrigued by the presented toys, but you can't help but notice that they seem much bigger than what your untrained hole could reasonably take.  You share this bit of insight with the presenter, and she assures you that with the right pressure and effort, it will go in.

You certainly aren't going to be the one to saying no to some fun, so you tell the girl to get to it.  She giggles and hands you one of the massive vibrators before stepping away from you and activating her own, sensually rubbing the vibrating instrument against the small strap over her nether lips.  She gives a loud exaggerated moan from the stimulation and smiles at you lewdly.  She then uses her free hand to slip her suit to the side and pushes the oversized toy up to the arm inside her, making sure to put the arm onto her engorged clitoris, continuing to moan the whole way.

The [$ fn("fetish_cultist_scene.cname")] lets go of the toy inside her and saunters over to you, her hips swinging, moaning the whole way.  She takes the device she handed you earlier and activates it.  "*Here we go!*" she says as she puts the vibrating toy to the entrance to your [vag].  The next instant leaves you on your back as the [$ fn("fetish_cultist_scene.cname")] roughly shoves the thing inside you, forcing you to painfully stretch around the toy.[if (isVirgin(0))]

**Hell of a way to lose your virginity.**

[do fx cuntChange(50, false, false, false)][else][do fx cuntChange(50, true, true, false)]

[/if]For hours, you're left on the ground writhing in pain and pleasure from the [$ fn("fetish_cultist_scene.cname")] roughly forcing the false cock in and out of you while she moans with pleasure around the quivering shaft inside her.  The sensations are too much for you, and you can do nothing but just lie there and take it.  The [$ fn("fetish_cultist_scene.cname")] brings you to multiple orgasms before you finally pass out from the pain and overstimulation.[do stat lust = maxOverLust()][do flag COMBAT_BONUS_XP_VALUE = todo("monster.XP")][do goto @camp][do fx sexReward("Default", "Default", true, false)][do stat lib += 1][do stat sens += -(3)][else]You're quite pleased with the size of the toy, it should fit inside your "trained" vagina quite well.  You inform the [$ fn("fetish_cultist_scene.cname")] at your pleasure of the toys she has presented.  She nods to you vigorously and hands you one of them, then she slips the strap that blocks her waiting cunny and moves the toy to the entrance.  She smiles at you and you nod back, putting the tip of the toy she handed to you to your waiting lips as well.

The [$ fn("fetish_cultist_scene.cname")] shows you how to activate the toy and they hum to life.  Quivering slightly, the two of you push the vibrating toys deep inside of yourselves.  The feeling of the toy filling up your [vag] is quite an experience.  [if ((vaginalCapacity() < 75))]It takes some effort to get it inside you, but is well worth the effort.[else]It easily slips inside your well-stretched hole.[/if]  The [$ fn("fetish_cultist_scene.cname")] giggles at you and then starts to moan in an exaggerated manner from the feeling of being filled.  You can't help but let out your own (albeit less exaggerated) moan of pleasure when the arm comes into contact with your [clit].  If feels so damn good having this massive false cock firmly clamped inside your [vag] as it wriggles and jiggles around inside you, and its arm teases your clit...[do fx cuntChange(50, true, true, false)]

"*Oh wow, you're totally loving this, even though you just put it inside you!*" the [$ fn("fetish_cultist_scene.cname")] squeals with glee.  "*Just wait, it gets better,*" she continues, taking a firm grip on the handle again while playing with her breasts with her free hand.  She starts to twist the toy around a bit, and then starts to pull it in and out.  You mimic her motions, wondering what might make this even better.  You soon realize just what she was getting at, and are surprised when the sensations start to make you squeal with glee as well.

It doesn't take much longer for you to let loose the proof of your orgasm onto the magically humming rod between your legs.  At the same time, you suddenly feel a cool liquid spray the inside of the furnace that is your [vag] and the vibrator spills out of you along with [if ((wetness() < 3))]a trickle[else][if ((wetness() <= 4))]a wave[else]a torrent[/if][/if] of your lady juices.  You shudder for a moment and look down at it on the ground.  It seems to have, deflated a bit?  There is a clear fluid flowing out of the top of the toy.  A thump sound brings the [$ fn("fetish_cultist_scene.cname")] back to your attention, but only briefly as you see she is writhing on the ground in pleasure from the toy still inside her.  You shake your head and get dressed again.[do fx sexReward("Default", "Default", true, false)][do stat lib += 1][do stat sens += -(3)][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_bad_end"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: "fetish_cultist_scene.cultist_bad_end2"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:506"
todo: 0
---
Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_bad_end2"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:512"
todo: 0
---
On a hill sits a large cathedral overlooking a river that feeds into a massive lake.  It is a surprisingly grand structure in a land almost devoid of any signs of civilization in any direction.  The design is quite clear; its entrance lined with statues of lewd naked figures and its windows are made of stain glass depicting acts of sexuality.  Even without hearing the sounds of ecstasy that usually emanate from inside, it is quite clear this is a place of debauchery.

Within, a [if (isMale())]man[else]woman[/if] sits in the confessional.  It is clear this [if (isMale())]man[else]woman[/if]'s mind is devoid of conscious thoughts, but they have a clear purpose.  Feelings of anticipation and need surround this person as they open their mouth.  "*Holy mother,*" they speak to the woman sitting across from them with apprehension,"*I have such strange thoughts and needs, they arouse me in ways that they probably shouldn't.  Is there anywhere where I can find my place?*"

"*It's quite all right.*" she replies.  "*This is a sanctuary to those who have desires that others would call strange or bizarre, we welcome any who share our needs.  All that we ask is that you be willing to share those desires with those that you find.*"  The other brightens and says, "*Of course, I would love nothing more!*"  The [if (gender() != 2)]man[else]woman[/if], who was once a champion, and the fetish [$ fn("fetish_cultist_scene.cname")] who corrupted [him] step out of the confessional, and soon the sounds of a massive orgy can be heard from the cathedral, as the followers of the fetish welcome their new member.

Your mind has fallen prey to the followers of the fetish, and you are now one yourself.  You have completely forgotten who or what you were, including why you came to this world in the first place.  Perhaps the next champion will not lose their sense of self so easily.[do fx gameOver()]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_defeated"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "fetish_cultist_scene.player_rapes_cultist", "if": "((player.lust >= 33)) && ((gender() > 0))"}, {"label": "B.Feed", "goto": "fetish_cultist_scene.fetish_cultist_has_a_milk_fetish", "if": "((player.lust >= 33)) && (status.Feeder)"}, {"label": "Mindbreak", "goto": "fetish_cultist_scene.mindbreak_female_cultist", "if": "((player.lust >= 33)) && ((todo(\"Mindbreaker.MindBreakerQuest\") == 2))"}, {"label": "Convert Elf", "goto": "wood_elves.capture_cultist", "if": "((player.lust >= 33)) && (!(!(todo(\"player.isWoodElf()\"))))"}, {"label": "Leave", "goto": "@camp", "if": "((player.lust >= 33))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:524"
todo: 2
---
[if ((monster.hp < 1))]Hurt too much to continue controlling her powers, the [$ fn("fetish_cultist_scene.cname")] collapses helplessly.[else]Overwhelmed by her lusts, the [$ fn("fetish_cultist_scene.cname")] loses the ability to control herself and collapses.[/if][if ((player.lust >= 33))]

Do you want to take advantage of her vulnerable state to sate your lusts?[else]

You're not aroused enough to rape her.[do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.player_rapes_cultist"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: [{"label": "FuckHerVag", "goto": "fetish_cultist_scene.plug_swimsuit_vag", "if": "((!((todo(\"monster.armorName\") == \"pervy nun's clothing\"))) && ((todo(\"monster.armorName\") == \"swimsuit\"))) && (hasCock())"}, {"label": "Vibrator", "goto": "fetish_cultist_scene.swimsuit_vibrators", "if": "((!((todo(\"monster.armorName\") == \"pervy nun's clothing\"))) && ((todo(\"monster.armorName\") == \"swimsuit\"))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "((!((todo(\"monster.armorName\") == \"pervy nun's clothing\"))) && ((todo(\"monster.armorName\") == \"swimsuit\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:544"
todo: 4
---
[if ((todo("monster.armorName") == "pervy nun's clothing"))]You see that the [$ fn("fetish_cultist_scene.cname")]'s outfit has fixed on a naughty nun outfit with specially placed holes over her sexual parts.  As you get close to her, she goes down on her hands and knees and says to you, "*Mighty sex god, who have shown me your power; please, take my body!*"

[if ((player.cor < 40))]You are rather taken aback by this odd declaration, but in the end you decide: *what the hell, I'm horny.*

[else]You nod to yourself thinking: *that's right, I am a sex god.*

[/if]You stride over to her and loosen your [armor] and let them drop to the ground before sitting down in front of her.  "*Show me your affections, then maybe I'll be willing to take you,*" you tell her.  She looks over your naked body with a sort of reverence before bowing her head and saying, "*Of course my lord.*"  With that, she gets to work on you.

She takes one of your arms and begins kissing it, from your shoulder to your hand.  Each kiss sends a short quiver of pleasure through you, one you could swear the [$ fn("fetish_cultist_scene.cname")] was also feeling.  When she gets to your hands she kisses each of your fingers, then takes each one into her mouth in turn, sucking on them and licking them with passion.  Her lustful acts are intense, and you can feel yourself getting close to your peak, just from her playing with your fingers.  With a shudder from the sensations, you haltingly tell her, "*Good, now the other arm.*"  With no hesitation, she complies.  Before too long, the fingers on your other hand are being teased and cleaned by her mouth, and again you are brought to the brink.  You shakily pull your hand back and tell her that she has done enough; you are willing to take her now.

[else][if ((todo("monster.armorName") == "swimsuit"))]You advance on the defeated [$ fn("fetish_cultist_scene.cname")], whose outfit seems to have fixated on such a ridiculously skimpy swimming suit that she might as well be naked.  She looks up at you with a worried expression as you take a closer look at her.  The [$ fn("fetish_cultist_scene.cname")] slowly starts to speak, ""*Ah, hey there [if (gender() != 2)]mister[else]miss[/if], what a surprise to see you here!*"  Embarrassed, she tries to make her incredibly revealing swimming suit somewhat less obscene while blushing furiously.  "*Oh mercy me, just thinking about how much of me that you can see is turning me on.*"  You arch an eyebrow: is this girl an exhibitionist?

You slowly ask her why, if she likes it so much, is she covering herself up?  She looks around a little nervously for a moment before pulling her hands away and giving you a good look at her body.  You see her breathing becoming more rapid.  "*Oh fuck yeah, look at me in this slutty outfit,*" she says, starting to shiver.  She giggles and does a stretch while "accidentally" getting part of her suit to slip off.  "*Oops, you can totally see my nipple now, can't you?*" she says breathlessly, her crotch now visibly soaked with her arousal.

[if ((flag.PC_FETISH > 0))]Given your experience with Ceraph, you can definitely understand why she is having so much fun showing off her body.  In fact, you think you'll start to do the same.[else]You don't really understand what could be so arousing about showing off your body to others, but you decided you were going to rape her, so you might as well strip down now.[/if]  At the sight of your nude body, the nearly naked woman gives another shiver.  "*Oh sweet cocks, you look so sexy,*" she says running her hands over her heaving breasts.  "*Please, can we fuck?*" she begs you.

[if ((player.cor < 33))]Well, she obviously wants this, so you guess there isn't anything wrong with enjoying what's on offer, is there?

[else][if ((player.cor < 66))]You think to yourself how awesome this is.  It isn't often a defeated foe is so eager.

[else]You're almost disappointed at how easy she is making this; but hey, a fuck is a fuck, so what do you care?

[/if][/if]The [$ fn("fetish_cultist_scene.cname")] turns around, presenting her rear end to you, looking over her shoulder.  [if (hasCock())]Her eyes lock onto your very erect maleness.  "*I got that thing that hard?  Oh fuck yes!*"  She wraps her arms around her body and rocks back and forth.  [if (hasVagina())]Then, she hesitates for some reason, before saying, "*Um, I'm not sure why I'm asking this since you've got a good tool there already, but... I've got some vibrators, if you want to play with them instead...*"

[else]"*I want this so damn much!*"

[/if][else]"*Uh, hey, I've got some toys that we could play with,*" she says a bit nervously.  "*Do you want to play with some vibrators?*"

[/if][do stat lust += 30][else]You see that the [$ fn("fetish_cultist_scene.cname")]'s outfit has fixed on what looks remarkably similar to a farmhand from your village.  Filled with desire, you approach her.  She cries out in fear and says "*Please don't hurt me!  Even though I knew there were bandits coming, I couldn't leave my mother behind.  Take whatever you want, I won't get in your way, but please leave us alone!*"

[if ((player.cor < 40))]You stop, thinking that maybe you should let her go, but she grabs your hand and gives you a look of desperation.  Deciding to finish the job, you push her to her knees, and the look of fear returns to her face.  [else]With a wicked smile, you push her to her knees.  [/if][if ((gender() == 0))]You make her rub your body down, but you don't really have a means to rape her.  Afterwards you do feel better, but didn't get any real release.  Disappointed, you continue on your way.[do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.fetish_cultist_has_a_milk_fetish"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:680"
todo: 0
---
You remove your [armor], standing naked in front of the beaten fetish-girl with your lactating [breasts] dripping milk. You pick the [$ fn("fetish_cultist_scene.cname")] up and sit down on the ground with her resting on your lap, her soft warm ass up against your thighs. You hold the nipple up to her mouth; she suckles on it without the slightest sign of rebellion.

Minutes later, the landscape around you slowly changes into a cozy cabin. There's a fireplace with a bear rug in front of it, and you're on a rocking chair in the corner with the [$ fn("fetish_cultist_scene.cname")] on your lap, still nursing from your breasts. She has a bonnet on with two long black pigtails falling down her milky white body. A black lacy thong is barely covering her pussy with the back string disappearing between her two pleasant cheeks. Black & white striped knee socks cover her legs. Her grateful eyes look up at you, and you notice that they have black eyeliner on that makes her hazel eyes pop like fire.

"*Thank you [Master] for letting me have some of your special milk after doing all my chores.*"

What is she talking about? [Master]? Chores? What the hell is going on? Your mind races with confusion as you try to figure out what's happening. The scene around you then changes back to the lake. The [$ fn("fetish_cultist_scene.cname")], who looks like she normally would, sees your confusion.

"*Zee merechaing ong?*"

You can't understand the gibberish coming out of her mouth.

"*Ummmmm... no? Please return to your reward.*"

The [$ fn("fetish_cultist_scene.cname")] girl continues to nurse; this relaxes your mind a little and everything slowly changes back to the cozy cabin. You look around the cabin; it becomes a transparent mix with the lake whenever you concentrate on a single detail, you can make out a maid outfit thrown on the floor and two milk filled buckets on a table. Your surveying ends when the [$ fn("fetish_cultist_scene.cname")] begins taking deep hard suckles and circles your nipple with her tongue before lightly biting it. Her hand is playing with your other boob, wobbling and squeezing it like it was some toy.

Soon her thong becomes wet with arousal, and her mouth comes off your [nipple] to ask, "*Please [Master], will you fix the aching in my loins?*"

With her moving your hand over her large wet spot, she coos this to you and goes back to her nursing. Your hand falls on top of the warm spot and more pussy juice spreads out across the cloth. You lift up your hand with strands of girlcum stretching out like a juicy spiderweb. You pull the cloth covering her pussy to the side, exposing her glistening wet sex to the cold cabin air. She lets out a humming moan of satisfaction, still teasing and playing with your teat. You slip two fingers into her moist cave with squishing sounds as you easily slide in and out. The weight of her head on your arm begins to lift up, and soon you're able to reach around her back and grab her tits. You give them the same treatment she'd been giving your chest and treat them like your playthings. The rocking of the chair increases as you two both go at each other, your finger fucking becoming rougher as her suckling ratchets up in intensity.  The sloppy sex causing massive amounts of saliva and milk to coat your chest and belly while pooling on her boobs and chest.

[if (hasCock())][if ((cockTotal() > 1))]Each of y[else]Y[/if]our [cocks] becomes fully erect as it rubs up against her warm ass cheeks, which is enough to fulfill its desire.   Her cum bubbles into the palm of your hand while your cum drizzles her ass with sticky whiteness.

[else][if (hasVagina())]Your pussy becomes fully aroused as you continue to play with each other. Her nice, warm ass against it is enough to fulfill its desire as you feel her cum in the palm of your hand.  You get off underneath her, twitching and dripping with release.

[else]Your entire body tenses up, like you're approaching an orgasm. The release of this tension flows through your body as she cums into the palm of your hand. You sigh with relief as the phantom orgasm lingers.

[/if][/if]You both keep playing with each other as you moan with ecstasy, having one orgasm after the other. You and the [$ fn("fetish_cultist_scene.cname")] stop after the 10th simultaneous climax, both of you soaked with milk, spit, cum, and sweat. The [$ fn("fetish_cultist_scene.cname")] cuddles up to you and falls asleep, smelling of sex. You sit her down on the rocking chair and make your way out of the fantasy. It's difficult, as if each orgasm made the fantasy more and more real to you.  You focus hard... [if ((player.inte < 33))]but nothing happens. You even try to open the door of the cabin, but it's locked. You poke around, when a brilliant idea comes to you. You place your hand in your mouth and bite down hard. The intense pain brings you back to reality.  [do fx takePhysDamage(5)][else][if ((player.inte < 66))]your head turns red, veins bulging. The scenery very slowly turns back to the lake. You maintain your intense concentration, as even one second of slacking would pull you back into the fantasy. Eventually you're back in reality.  [else]and everything goes back to normal.  [/if][/if]You see the [$ fn("fetish_cultist_scene.cname")] is sleeping on the ground, still in the fantasy she created.[do fx sexReward("Default", "Default", true, false)][do stat lib += 0.2][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do goto @camp]

<<<SCENE>>>
---
id: "fetish_cultist_scene.mindbreak_female_cultist"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:740"
todo: 5
---
[if (flag.SILLY_MODE_ENABLE_FLAG)]**ASSUMING DIRECT CONTROL**

[/if]She looks quite desperate for a fuck already. It wouldn’t be too hard to just rape her and go back to your things, but why rape when you can enslave and convert her already weak mind to the will of the sorority? Leaving her to the Church of the Fetish would be a shame, especially because of how easy it would be to break those attachments and make her switch her allegiance.

You pull in the fetish [$ fn("fetish_cultist_scene.cname")] for a surprise kiss, which takes her entirely off guard, and you use this distraction to slide your tentacles inside her head. While the Church of the Fetish is clearly great at brainwashing, you’re even better, and you start to remodel her thoughts and desires into a more appropriate form.

"*What is loud smell beautiful blue happened? AAahn I am banana!*"

Turning her into a subservient slut who lives only to have her brain fucked and get fucked by you, or those you dictate proves to be almost too easy. Her legs are already completely soaked from the consecutive orgasms you're giving her and her mouth is drooling a steady flow. You grope her breast with your remaining tentacles, covering her with your slime as you patiently ask her "*who is your best friend?*"

"*You big *[if (hasCock())]*brother*[else][if (hasVagina())]*sister*[/if][/if]* [name].*"

You slide a tentacle under her breast massaging it as you ask her "*What do you like the most…?*"

"*Ahhhhn… Being fucked.. Ahnn.. by your tentacles in my head, big *[if (hasCock())]*brother*[else][if (hasVagina())]*sister*[/if][/if]* [name].*"

You make a victorious grin and declare "*Then you can abandon yourself to my care.*"

Totally in control, you continue fucking her brain, connecting yourself with her nerves and pussy to truly feel everything you inflict on her until you both orgasm, your cunt splattering green fluids on hers as you ride her pleasure waves.[if ((todo("Mindbreaker.MindBreakerConvert") >= todo("Mindbreaker.MindBreakerConvertGoal")))]

As you finish converting this new recruit to the sisterhood you are suddenly rocked to the core by a spike of pleasure, your mind expanding with new psychic powers. Your body convulses, spontaneously splashing the ground beneath you green with eldritch slime. Fully overcome by desire you order your newest disciple to kneel in front of you as you begin to fiercely masturbate, cumming over and over again and covering the convert with so much fluid one might mistake them for a slime monster. All the while, your newest disciple smiles in awe and pleasure. You baptise your newest adept with your blighted juices, their eyes rolling back in ecstasy. The psychic feedback overwhelms it's addled brain, and they convulse, spraying the floor with their love-juices. In need of more you firmly shove your[if (hasCock())] cock[/if][if (hasVagina())] cunt[/if] into the adept mouth, letting your new pet do wonders with its tongue and flooding its throat with green sludge.

Only as you reach your tenth orgasm do you relent, ordering your dazed toy to head to the cave where Kaerb Dnim will provide it with further training. 

Your overloaded brain seems to have changed, improved as your thoughts are now more lewd, more obscene, more perfect. You are getting closer to the truth. [if (!(perk.MindbreakerBrain1toX))]**You acquired the Perk Mindbreaker Brain**.[do fx createPerk("MindbreakerBrain1toX", 1, 0, 0, 0)][else]**Your psionic powers have expanded!**.[do fx setPerkValue("MindbreakerBrain1toX", 1, (perkv('MindbreakerBrain1toX', 1) + 1))][/if]

Thoroughly satisfied by this new change you head back to camp.[else] Satisfied for now you let her out of your embrace and tell her all she has to do to feel like this forever is to obey you and her other big sister, Kaerb-Dnim, so she too can become perfect someday. She nods, understanding everything and already smiling beautifully at the idea of getting her brain thoroughly fucked inside out.

She leaves in a rush. Barely taking the time to dress up, her cunt still drooling from the lingering sensation of your tentacle feelers in her head. You chuckle at the eagerness of your new convert as you head back to camp.[/if][do fx sexReward("no", "Default")][do goto @camp]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: [{"label": "Nothing", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse__nothing", "if": "((todo(\"sceneHunter.lossSelect\")) && ((gender() == 0)))"}, {"label": "Cock", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse__cock", "if": "((todo(\"sceneHunter.lossSelect\")) && !((gender() == 0))) && (hasCock())"}, {"label": "Tits", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse__breasts", "if": "(((todo(\"sceneHunter.lossSelect\")) && !((gender() == 0))) && ((biggestTitSize() > 1)))"}, {"label": "Vagina", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse__vagina", "if": "((((todo(\"sceneHunter.lossSelect\")) && !((gender() == 0))) && !((biggestTitSize() > 1))) && (!(hasCock())))"}, {"label": "Nipples", "goto": "fetish_cultist_scene.cultist_rapes_you__nurse__nipples", "if": "((todo(\"sceneHunter.lossSelect\")) && !((gender() == 0))) && (hasFuckableNipples())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:191"
todo: 2
---
You stand up and look over at the [$ fn("fetish_cultist_scene.cname")]. She is now wearing a nurse's uniform with bared breasts.  You notice that your [armor] changed into a bizarre cross between a patient's gown and a collection of black straps with buckles.  While tight in some places, it doesn't hinder your movement or hide your more sexual parts at all.[if (isTaur())]  It also dawns to your fogged mind that you now have a human-looking lower body, though your sexual organs are unchanged.[if ((cockTotal() > 0))]  As you see your [cocks], 'incredibly large' is the only qualifier you can think of.[/if][/if]

"*Um, [if ((gender() <= 1))]sir[else]madam[/if] you aren't supposed to be out of bed yet,*" she says to you.  You're almost certain that you are in a hospital room, and the nurse is looking in from the doorway with a cart next to her.  You look over at the bed, and a wave of panic washes over you as you see a collection of straps, clearly designed to keep someone restrained there, and you even notice a ball gag on the pillow.  Unable to comprehend anything but what you see in this room, you try to flee, only to be stopped by the nurse.  She pushes you back into the room and tells you that you have to calm down.  Her words have the opposite effect on you, and you only feel more panicked.  You start to wrestle with her to get out, but your strength quickly ebbs away, leaving you almost completely helpless before the nurse.  She manages to get you over to the hospital bed, where she pushes you down onto your back and begins strapping you in place, using both the restraints on the bed and some of the ones on your own outfit.  She even gags you with the ball gag before checking every strap to be certain they are secure.  Once the nurse finishes, she straightens up and says to you with a smile, "*It's okay, you're safe now.  Nothing bad will happen to you while I'm here.*" For some reason, her words seem to make the restraints feel safe and comfortable, and you are finally able to calm down.

[if (todo("sceneHunter.lossSelect"))]Somehow you start to beleive her. The nurse really cares about you. Maybe you shouldn't struggle too much?

Noticing the change in your behaviour, she smiles. "*So, what troubles you, my patient? Oh, right, you can't talk. Well... nod if I mention something that you have any problems with.*" She starts going over the entire list of your bodyparts. Some names even make you blush: how is she going to use your nose or ear, if you agree with yer? Well, it's time to answer something that could at least provide you pleasure, before **she** selects for you.[else][if (hasFuckableNipples())][do goto fetish_cultist_scene.cultist_rapes_you__nurse__nipples][else][if ((cockTotal() > 0))][do goto fetish_cultist_scene.cultist_rapes_you__nurse__cock][else][if ((biggestTitSize() > 1))][do goto fetish_cultist_scene.cultist_rapes_you__nurse__breasts][else][if (hasVagina())][do goto fetish_cultist_scene.cultist_rapes_you__nurse__vagina][else][if ((gender() == 0))][do goto fetish_cultist_scene.cultist_rapes_you__nurse__nothing][/if][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__mistress"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:303"
todo: 7
---
Her outfit shifts into that of a noble woman, and she looks down at you.[if (isTaur())]  It dawns to your fogged mind that you now have a human-looking lower body, though your sexual organs are unchanged.[if ((cockTotal() > 0))]  As you see your [cocks], 'incredibly large' is the only qualifier you can think of.[/if][/if][if (todo("sceneHunter.lossSelect"))]

Your mind is clouded, you can't think of anything but the mistress sitting in front of you. She sits still right now, looking at you and waiting for something. Maybe you could attract her attention and entertain her by showing off some part of your body?[else]

[if (isHerm())]You see your [armor] becoming a nice, comfortable outfit of a white shirt and black pants that make you look well-suited to work in a manor... if they didn't have an exposed crotch and butt that puts your [cocks], your [vag], and your [butt] on full display.  Any undergarments you had are now gone.

"*Toy, I am feeling aroused,*" she says to you in an authoritative voice. "*I want you to please me.*"

"*Yes, mistress,*" you reply without hesitation, your thoughts unable to comprehend anything besides this 'game'.  You could swear that you were in the sitting room of a manor.  "*How do you wish to be pleased?*"

"*I'm glad to see you remember your place.  I wish you to first rub my feet, then move up my legs, and finally, start relieving the tension in my lower lips with your capable hands.*"

Eager to please your mistress, now reclining on a lovely chair, you crawl to her, remove her shoes, and start to massage her feet.  Your hands seem to move with the will of some outside force, and they expertly work to please your mistress.  Pushed on by her approving groans, you work your way up her legs, removing clothing as you go, until you reach her hips.  There, to your mistress' great delight, you run your hands over her hips and butt, and then start to rub her lower lips and clit.

After a minute of this, she stops you and says, "*Good; I am now ready to have you inside of me, toy.  Lie down and start fingering your [vag] while I use the [cocks] that I keep you here for.*"

With your hands slightly trembling in anticipation, you lie down and grab at your very erect [cocks] just before you slip your fingers into your [vag], ready to please your mistress the best way you can.  You watch your mistress rise off her chair and slowly lower herself onto your [cock], moaning in pleasure.  Her interior is so familiar and so wonderful.  You increase the pace that your fingers plunge into your depths, moaning in the way you know your mistress loves. She starts to rock back and forth, your [cock] bringing her to the height of ecstasy. [if ((cockTotal() == 2))]Your [$ desc('cock', 1)] rubs against her skin pleasantly.  [/if][if ((cockTotal() > 2))]The rest of your [cocks] rubs against her skin pleasantly.  [/if]Thanks to your extended foreplay, your mistress quickly comes to a climax that reverberates through both your bodies, causing you to release yourself into your mistress and cover your fingers with your other fluids.[if ((cockTotal() > 1))]  You take special care to make sure that the rest of your cum does not get on your mistress in any way.[/if]

Satisfied, your mistress rises off of you and dresses.  She tells you that she is going for a walk, and that you should continue your duties now.  [if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__mistress#4:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if][else][if (hasCock())]  You see that your [armor] have become a nice looking, if simple, frilled white shirt and bow tie along with black pants and matching shoes.  They make you look like you would be at home in a manor attending the needs of a noble, if it were not for the flaps on the front and back of your pants that give easy access to your [cocks][if (hasVagina())], your [vag],[/if] and your [butt].  Any undergarments you had are now gone.

'Boy, I am feeling aroused.' she says to you in an authoritative voice. 'I want you to please me.'

'Yes, mistress.' you reply without hesitation, your thoughts unable to comprehend anything besides this 'game'. You could swear that you were in the sitting room of a manor.  'How do you wish to be pleased?'

'I'm glad to see you remember your place.  I wish you to first rub my feet, then move up my legs, and finally, start relieving the tension in my lower lips with your capable hands.'

Eager to please your mistress, now reclining on a lovely chair, you crawl to her, remove her shoes, and start to massage her feet.  Your hands seem to move with the will of some outside force, and they expertly work to please your mistress.  Pushed on by her approving groans, you work your way up her legs, removing clothing as you go, until you reach her hips.  There, to your mistress' great delight, you run your hands over her hips, butt, and then start to rub her hips, lower lips, and clit.

After a minute of this, she stops you and says, 'Good, I am now ready to have you inside of me boy.  Show me your [cocks] that I keep you here for.'

With a cry of joy you lift the front flap on your pants revealing your very erect [cocks] and lie on the ground ready to please your mistress the best way you can.  You watch your mistress rise off her chair and slowly lower herself onto your [cock] moaning in pleasure.  Her interior is so familiar and so wonderful.  [if (hasVagina())]You feel desire start to well up in your [vag], but you resist the urge to act on it; that's not why your mistress keeps you. [/if]She starts to rock back and forth, your [cock] bringing her to the height of pleasure. [if ((cockTotal() == 2))]Your [$ desc('cock', 1)] rubs against her skin pleasantly.  [/if][if ((cockTotal() > 2))]The rest of your [cocks] rub against her skin pleasantly.  [/if]Thanks to your extended foreplay, your mistress quickly comes to a climax that reverberates through both your bodies, causing you to release yourself into your mistress.  [if ((cockTotal() > 1))]You take special care to make sure that the rest of your cum does not get on your mistress in any way.  [/if]

Satisfied, your mistress rises off of you and dresses.  She tells you that she is going for a walk, and that you should continue your duties now.  [if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__mistress#5:1", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if][else][if (hasVagina())]You see that your [armor] have become an apron over a plain dress with high stockings and simple black shoes.  They make you look like you would be at home keeping a manor clean and tidy, if it were not for the rather short skirt and lack of undergarments that give easy access to your [vag][if ((cockTotal() > 0))], your [cocks],[/if] and your [butt].

'Girl, I am feeling aroused.' she says to you in an authoritative voice. 'I want you to please me.'

'Yes, mistress.' you reply without hesitation, your thoughts unable to comprehend anything besides this 'game'.  You could swear that you were in the sitting room of a manor.  'How do you wish to be pleased?'

'I'm glad to see you remember your place.  I wish you to first rub my feet, then move up my legs, and finally, start relieving the tension in my lower lips with your capable hands.'

Eager to please your mistress, now reclining on a lovely chair, you crawl to her, remove her shoes, and start to massage her feet.  Your hands seem to move with the will of some outside force, and they expertly work to please your mistress.  Pushed on by her approving groans, you work your way up her legs, removing clothing as you go, until you reach her hips.  There, to your mistress' great delight, you run your hands over her hips, butt, and then start to rub her hips, lower lips, and clit.

After a minute of this, she says, 'Good.  Now finger yourself before me, girl.  Show me that [vag] that I keep you here for.'

You lay back on the ground and raise your skirt, showing off your engorged [clit] and [vag].  With a pleased squeal you plunge your fingers into your waiting [vag] and start wriggling them around in the way that your mistress loves.  [if ((cockTotal() > 0))]You feel a desire rising in your erect [cocks], but you ignore it; that's not what your mistress told you to play with.  [/if]Thanks to the extended foreplay, the sight of you quickly brings your mistress to climax, a climax that quickly fills you as well, causing you to cum all over your fingers.

Satisfied, your mistress rises and dresses,  She tells you that she is going for a walk, and that you should continue your duties now.  [if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__mistress#6:2", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if][else]You see that your [armor] have become a nice and comfortable outfit of a shirt white and black pants, that make you look well suited to work in a manor.  However, you notice that there is a flap on your pants that gives easy access to your [butt].

'Servant, I am feeling aroused.' she says to you in an authoritative voice. 'I want you to please me.'

'Yes, mistress.' you reply without hesitation, your thoughts unable to comprehend anything besides this 'game'.  You could swear that you were in the sitting room of a manor.  'How do you wish to be pleased?'

'I'm glad to see you remember your place.  I wish you to first rub my feet, then move up my legs, and finally, start relieving the tension in my lower lips with your capable hands.'

Eager to please your mistress, now reclining on a lovely chair, you crawl to her, remove her shoes, and start to massage her feet.  Your hands seem to move with the will of some outside force, and they expertly work to please your mistress.  Pushed on by her approving groans, you work your way up her legs, removing clothing as you go, until you reach her hips.  There, to your mistress' great delight, you run your hands over her butt, and then start to rub her hips, lower lips, and clit, pleasing your mistress in the best way you can.

After a few minute of this, your expert fingers bring your mistress' body to a full climax.  A climax that you feel too, bringing with it the relief that only your mistress can give you.

Satisfied, your mistress rises and dresses.  She tells you that she is going for a walk, and that you should continue your duties now.  [if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__mistress#7:3", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if][/if][/if][/if][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__zoo"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:108"
todo: 2
---
You look up and find that you're behind a set of bars.  You panic for a moment before hearing someone whistling and turn towards the source of the sound, a feeling of dread falling over you as you recognize the tune.  The zookeeper turns the corner; she is a busty girl wearing a tiny brown tube top with a name tag that says "Featsy's Slutty Beast Stables - Stable-Mistress".  She has a similarly colored brown cap, and a belt around her otherwise bare waist and long legs.  She is spinning a keyring around her finger while whistling her tune.  She stops at your cell and turns to look at you with a smile on her face, catching the keys in her hand.

[if (isTaur())]"*Well horsey, ready to entertain the guests?  Opening time is in twenty minutes.*"  You shudder and look around for a moment. You're inside a square cell fifteen feet across, with a large, durable bed flat in a corner, and a feeding trough on the other side.  It's where you entertain your guests, and your keepers.  You are now wearing a saddle, with a bridle and bit.  You shake your head and fidget around on your four legs for a moment, trying to figure out what's going on; but you're unable to comprehend anything but what you are seeing around you, and the thoughts that would be suitable are those of an exotic sex slave.

The sound of the door to your cell being unlocked brings you out of your reverie, and you remember why you were so worried before; your keeper has come to *play* with you before you start working.  The magic glyphs around the cell activate, keeping you from doing anything but whimper slightly as she steps inside with a sick grin on her face and calmly tells you "*Now [if ((player.tallness > 72))]mighty[else][if ((player.tallness < 60))]mini[/if][/if] centaur, it's time to see if you're ready to pleasure our guests today.  Bend down and put that tongue of yours where it belongs.*" while indicating her bare pussy.

You feel a slight warning-tingle from the arcane runes around you and steady yourself before spreading your front legs and leaning your whole body forward.  [if ((player.tallness > 84))]Even when your human part is even with your horse body, you're still over her head.  You shudder as your keeper grins at you and says "*Keep going.*" while running her finger around inside her slutty hole.  You sigh and continue to lean your body further down, until your head is only a few feet from the ground.  A mighty beast like yourself was never meant to be bent down like this.

[else][if ((player.tallness > 54))]You feel so humiliated, being forced to bend your centaur body to a lowly human like this.  "*Don't stop now, you only have a little farther to go before you get to where you belong.*" she tells you while giving her slutty hole a little caress once you're horizontal.  You take a steadying breath and push yourself to be on level with it.

[else]Thanks to your very short stature, you don't have to bend all that far before your face is parallel with her slutty hole.  "*Now that's a good little pony.*" your keeper says to you while patting your head.  The sneer in her voice is not lost on you though.

[/if][/if]"*Alright now, you slutty horse,*" she says as she removes your mouth bit, "*it's time to put your tongue to the only use it's good for.*"  She puts her hands on either side of your head and roughly forces your [face] between her legs, stopping you from seeing anything, but the feel and smell of her warm, dripping sex is overpowering.  You open your mouth and, just as you've been trained to do and have done countless times before, you start to lick her needy snatch.  "*Oh, good horsey,*" she moans as she starts to ride your face, "*this is what you were meant to do!*"

You can't do anything but continue to lick and probe her folds while she continues to push you deeper inside her.  At the same time, she pushes herself up onto you more and more, so that her weight pushes your [face] deeper into her slobbering depths.  In moments, your keeper is creaming herself all over your face while you simultaneously achieve your own release.  She dismounts from your face and walks back outside the cage, whistling that same tune again while you keep your head bent in shame from having gotten a release from doing something like that; again!  "*Don't look so sad, horsey, soon more will be here to avail themselves of the pleasures you have to offer.*" your keeper says to you with that same, sick grin on her face again before she locks the cage and walks away.

[else][if (isNaga())]"*Slick serpent, are you ready to entertain our guests?  Opening time is in 20 minutes.*" You shudder and look around for a moment; you're inside a square cell fifteen feet across, with a pile of multicolored pillows in the middle of the cell and a few hot stones on the sides of the room.  It's where you entertain your guests, and your keepers.  You shake your head and steady your headdress while fiddling with the multitudes of necklaces you're wearing. You keep trying to figure out what's going on; but you're unable to comprehend anything but what you are seeing around you, and the thoughts that would be suitable are those of an exotic sex slave...

The sound of the door to your cell being unlocked brings you out of your reverie, and you remember why you were so worried before; your keeper has come to *play* with you before you start working.  The magic glyphs around the cell activate, keeping you from doing anything but whimper slightly as she steps inside with a sick grin on her face and calmly tells you "*Okay, smooth mover, get up against the wall so I can play with my favorite toy.*"  You sigh and back the human part of your mixed body against the wall, leaving the tip of your tail on the pillows; you know what she wants.  "*Now that's a good snake, you'd better hold on.*" the irony of her words is not lost on you as you feel shackles shoot out from the walls and grab your arms, forcing you to be spread eagle.

With a cute ah, your keeper plops herself down on the pile of pillows, spreading her legs wide so you can clearly see her wet and ready sex pot.  You can't help but feel aroused at the sight, [if ((gender() == 0))]but there is nothing you can do but wait.

[else][if ((gender() == 1))]and to your shame, you feel [if ((cockTotal() > 1))]each of [/if]your [cocks] poke out of your pelvic slit, growing to full erectness.  You strain against your bonds, desperate to bring release to [if ((cockTotal() > 1))]each of [/if]your [cocks], but there is nothing you can do and you keeper laughs at you.  "*Oh so eager to bury that eager cock of yours inside my snatch?  Too bad, I'm the one who gets to choose what goes in there, and it's not your cock.*" she says to you, clearly enjoying the frustration you're going through.

[else][if ((gender() == 2))]and to your shame, you feel your pelvic slit open up to reveal your [vag], already wet from the sight.  You pull against your bonds a little, hoping to find some way to get some release from your arousal.  "*Sorry girly, that slit of yours isn't supposed to be filled now,*" she says, before pointing at her cunt, "*this one is.*"  She is clearly enjoying the frustration you're going through.

[else]and with a shudder you feel your pelvic slit open up so that your [vag] is exposed and [if ((cockTotal() > 1))]each of [/if]your [cocks] can thrust up into the air.  You make a few futile thrusts into the air, desperate to find some way to get release from your mixed genitals.  "*Hmm, sorry snakey, but I can't pick one of those to play with, maybe if you had only one...*" she says to you with a snark, but you know she is lying and is clearly enjoying your frustration.

[/if][/if][/if]"*Now what was I going to fill this needy hole with?*" she says, tapping her chin before looking down at the tip of your tail and spreading her arms in mock wonder.  "*There we go, this is perfect!*" she exclaims before grabbing your tail and pulling on it roughly, stretching your body out uncomfortably before she guides the tip into her waiting snatch.  She sighs and looks up at you before saying "*Now THAT'S a sex toy!*" before starting to spin your tail around her depths and pistoning her body back and forth on it.

The feeling of her fluids running all over your tail is such an exotic and arousing feeling, as per usual, but it only leaves you feeling more frustrated that you can't get proper release.  Thankfully for you, you don't have to wait long for the release to come; as you feel your keeper spray the proof of her release onto your tail, you finally feel your own release.  You can only hang your head in shame from having gotten a release from being used like that, again!  "*Don't look so bad snaky, the customers like to see someone high and mighty before they come in here and beat you into the ground.*" You don't bother looking back up at her as she locks the cage, and your restraints finally release you.

[/if][/if][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__zoo#2:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__stables"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:88"
todo: 1
---
The entrance door to the stables swings open. Standing there is the familiar sight of your favorite zookeeper.  She's wearing overalls and a plain, dirt marked t-shirt, but you notice the overalls have the familiar logo of the zoo – your home.  You can make out a part of the logo says  "Featsy's Slutty Beast Zoo - Zoo Keeper" on it. As she walks into the stables, you see she's carrying a small stool with her, a sight that fills you with anticipation. You watch her walk down the aisle in between all the stable stands, glancing between all the zoo's pet centaurs, yourself included.  Most of them are male, and you can even see the odd herm going by her big pair of tits and large set of balls with a dangling cock. The zookeeper smiles lustfully as she looks from side to side at the different centaurs available. As she slowly walks towards you, you can't help but hope that she'll choose you for today's 'treatment'.  To your immense delight, you see that the girl has stopped in front of you.  You try to move, but the ropes holding you in place arrest your movement.  The omnipresent weight of your cock as it dangles between your legs grows heavier and heavier as your body remembers the zookeeper.  The girl steps into your stand, closing the door behind her.  As you look at her, you can see her face is blushing red, and her eyes are clearly fixated on your [cock [$ (findCockWithType("HORSE") + 1)]] and [balls].

As she stands there, she sets her stool down beside her. With a hungry grin, she snaps the buttons to her overalls off and lets them fall down around her feet, revealing her cunt. She grips the bottom of her t-shirt and pulls it up and off of her, tossing it to the side. You can see she's got a big pair of tits, roughly DD-cup you guess. You feel confused as she walks up to you and starts to stroke her hands along your torso, feeling the shape of your 'human' upper body with her fingers. You know what she's planning and whicker excitedly, eager for her to get on with it. The girl leans her head into your torso and kisses the skin gently, her tongue slipping beyond her lips to taste your skin. You gasp in surprise as you feel the warm tickle of her tongue on your [skin.type]. Your [cock [$ (findCockWithType("HORSE") + 1)]] twitches beneath you, surging with blood as it fills to full erectness.  She kisses you again, licking her tongue over more of your body this time. You gasp again, her touches and kisses arousing you as you feel a light sweat break out over your skin. Seeing the beads of moisture beginning to drip from you, she hungrily licks across your skin, tasting you as she closes her eyes and sighs with joy.  An animalistic hunger grows from your crotch as your [cock [$ (findCockWithType("HORSE") + 1)]] gradually throbs, growing harder and harder. The zoo-keeper presses herself right up against you, her breasts squishing against your skin as she rubs herself over you, clearly getting more and more aroused herself at the feel of your bestial body.

After a few minutes of kissing, licking, and feeling you up, the girl steps back, licking her lips as her own skin drips with sweat. She turns around and grabs the stool she brought with her. Walking up along your side, she slides it under your lower body. Your tail swishes around in excitement as your mind drifts into thoughts of sex, caving in to memories of your training sessions with this woman, and your [cock [$ (findCockWithType("HORSE") + 1)]]'s nigh-constant desire for her cunt.  Just when you think the girl is going to finally fuck you, you find that she has something else entirely in mind.  You moan loudly as you feel her tongue lick across your [sack], licking and kissing at the skin as she gently strokes your fully erect cock with her fingertips. You can feel your shaft twitching up against your underbelly, slapping loudly as her fingers tease your sensitive member.  Sticky pre spurts from the tip as it flares repeatedly, desperate for release. You gasp in hot surprise as you feel her suck one of your testicles into her mouth, drooling on it, licking her tongue all over it while her eyes close.  She moans lustfully around it before changing to the other, taking it into her mouth and drooling all over it.  The zoo-keeper licks and sucks, her fingers coaxing more of your pre to drip out from your [cock [$ (findCockWithType("HORSE") + 1)]] onto the floor.

Just as you think the teasing of her fingers is getting to be too much, she suddenly stops. You take the chance to catch your breath, panting lewdly in your stall. Gasping, you sigh and try to calm yourself down to little avail. You grunt obscenely as you feel something grip your cock and start to pump, but you can't tell what is stroking you, as it doesn't feel like hands.  It dawns on your dimwitted, animalistic mind when you feel the girl's hands reach up and knead your balls. She's using her feet! You grunt, moan, and gasp in pleasure, shocked by how pleasurable her feet feel. The silky, soft skin teases and stimulates you in ways that hands can't compare to, particularly with how her toes grip tightly as they curl around, massaging you.  You twitch and writhe, your hooves stamping up and down reflexively as the girl foot-fucks your horse-cock and massages your balls. Your pleasure builds higher and higher as you can feel a familiar pressure building within your testicles.  They start to twitch and tense up as orgasm nears. Though you can't see it, the girl smiles and grins underneath you, her face flushed red as she gets off on her favorite fetish and watches all the pre drip from the tip of your [cock [$ (findCockWithType("HORSE") + 1)]].  Her feet slip all over your skin, the sweat on your shaft, letting her slip and slide them with ease over the sensitive flesh of your [cock [$ (findCockWithType("HORSE") + 1)]], teasing you as you until you're flaring and practically squirting out pre-cum.

With a cry that sounds more like a neigh than anything else, your [cock [$ (findCockWithType("HORSE") + 1)]] explodes, squirting horse-cum as you feel the girl's feet slip and slide all over the entire length of your shaft.  The zoo-keeper rubs her feet over the end of it, teasing it with her toes, allowing them to become coated in your musky animal-seed.  It drips down her legs, drooling over her sopping wet pussy.  She moans excitedly as her fingers dart from your balls down to her pussy. She fingers herself as her feet keep fucking your cock, making more of your cum leak and drip down to her cunt.  White-glazed fingers forcibly shovel the beast-cum inside her hungry pussy, and you can actually hear the wet squelches as she forces it inside. It doesn't take long before she screams in orgasm, her pussy squirting juices all over the floor. Some of it even sprays up and splashes your cock, setting off a second orgasm that forces glop after glop of your centaur seed to spurt onto the floor into a huge puddle.

As the girl regains her senses, she sighs and licks her lips, then gets up off the stool. With a grin, she watches your cock soften and hang limp in front of her.  The zoo-keeper gets off the stool and pushes it aside. With an eager moan, she kneels into the puddle of horse cum and pussy-juices, clearly loving the feeling of the hot and sticky seed on her skin.  She opens her mouth and sucks the [cockhead [$ (findCockWithType("HORSE") + 1)]] of your [cock [$ (findCockWithType("HORSE") + 1)]], inside, hungrily sucking up any stray sperm, swallowing down all she can drink from your shaft.  The taste obviously arouses her again as she rubs her fingers in the puddle of seed she's so happily sitting in. She sucks your cock-head for what seems like ages, gulping down anything she can milk your [balls]. Eventually, the girl calms down as she rubs your cum over her body and tits.  She sits there in the puddle of sexual fluids, happily allowing your cock slip out of her mouth with a POP.  It hangs limply over her shoulder while she sighs as she closes her eyes, her mouth coated in her drool and cum.  You gasp and slump in your harness as your exhausted body loses its grip on consciousness, your last memory the taste of your bridle and the feel of your harness binding you as your keeper readies you for the next show...

[if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__stables#1:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse__nothing"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:293"
todo: 1
---
The smile disappears from her lips, and she says, 'Now if I understand it correctly, you are beset by random panic attacks due to a lack of genitals.'  To address this issue, I will be giving you a special injection at the site.'  She briefly steps out of the room before returning with a syringe.  'It'll be ok, the good news is that the pain for this injection will quickly subside, just take nice easy breaths, and you'll be fine.  In fact, you might find this quite enjoyable after the first hurdle.'  She leans down and pushes the needle into your crotch.  The pain is quite intense, but thankfully it does not last long.  'This injection will address your unnatural body shape by giving you a penis,' she says to you, smiling while pulling the needle out, 'and then, I get to be the first to play with it!'.  You look down to see that the flesh, where she injected you, is pushing out of your body, becoming larger and more defined as the seconds tick by.

Soon you have a fully formed [cock] standing tall and proud where your bare crotch used to lie.  The nurse sets the syringe aside and climbs on top of your legs. She giggles softly before lowering herself and taking your [cock] between her breasts and starts rubbing and playing with them while running your [cock] between them.  It is an exquisite experience having her tit fuck your brand new [cock], and you notice that she seems to be enjoying it just as much as you are.  It doesn't take long for her ministrations to make you cum between her breasts, and cum you do.  Satisfied, the nurse rises from you and says "*That was fun, maybe later we can practice more.  For now, I've got to go take care of another patient. Don't run until I get back, ok?  I'll be back to check on your progress as soon as I'm able!*"  She gives you a wink, and turns to walk out the door.[do stat sens += 3][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__nurse__nothing#1:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse__cock"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:249"
todo: 1
---
The smile disappears from her lips and she says, "*Now if I understand it correctly, you are beset by random panic attacks due to unnaturally low levels of cum production.  To address this issue, I will be giving you a special injection at the site.*"

She briefly steps out of the room before returning with a syringe.  "*It'll be ok, the good news is that the pain for this injection will quickly subside, just take nice easy breaths, and you'll be fine.  In fact, you might find this quite enjoyable after the first hurdle.  I'll even get to have some fun after.*"  Smiling again, she takes hold of your [cock] and pushes the needle into the base of it.  The nurse starts humming a pleasant tune, while you try to cry out in pain into the gag and struggle against the bindings.  However, they prove to be quite secure, and you can't do anything about the pain you feel spreading throughout your [cocks].  Thankfully, it doesn't take very long before the nurse pulls the needle out and, to your immense relief, the pain quickly subsides.

The nurse stops humming before setting the syringe aside and climbs on top of your legs. She giggles softly before lowering herself and taking your [cock] between her breasts and starts rubbing and playing with them while running your [cock] up and down between them.  It is an exquisite experience having her tit fuck you, and you notice that she seems to be enjoying it just as much as you are.  It doesn't take long for her ministrations to make you cum between her breasts, and cum you do.  You cum and cum and cum, much more than you usually would.  Satisfied, the nurse rises from you and says, "*That should do it, in the future you won't produce as much cum when you orgasm as you just did, but you should be producing at a more natural level.  For now, I've got to go take care of another patient. Don't run until I get back, ok?  I'll be back to check on your progress as soon as I'm able!*"  She gives you a wink, and turns to walk out the door.[do stat sens += 3][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__nurse__cock#1:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse__breasts"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:259"
todo: 0
---
The smile disappears from her lips, and she says, 'Now if I understand it correctly, you are beset by random panic attacks due to unnaturally low levels of lactation.  To address this issue, I will be giving you a special injection at the site.'  She briefly steps out of the room before returning with a syringe.  'It'll be ok, the good news is that the pain for this injection will quickly subside, just take nice easy breaths, and you'll be fine.  In fact, you might find this quite enjoyable after the first hurdle.'  She steps over to you and carefully pushes the syringe into your first breast.  You feel a sharp pain from the needle going in, but after a moment you start to feel a glowing pleasure spread throughout your breast.  [if ((breastRows() == 1))]Once about half of the fluid has been injected into your first breast, she moves on to the other, and you feel a similar sharp pain followed by the glowing pleasure.  [/if][if ((breastRows() == 2))]Once about a quarter of the fluid has been injected into the first breast, she moves on to the second, and you feel a similar sharp pain followed by the glowing pleasure.  She continues this until all of your [allbreasts] have been injected.  [/if][if ((breastRows() > 2))]Once about a sixth of the fluid has been injected into the first breast, she moves on to the second, and you feel a similar sharp pain followed by the glowing pleasure.  She continues this until all of your [allbreasts] have been injected.  [/if]Soon the glowing pleasure fills your breasts completely, and you feel an orgasm shoot through your body as your [allbreasts][if ((biggestLactation() >= 1))] start lactating even more.  [else] start lactating.  [/if]Nodding approvingly, the nurse says  "*Good, for now I've got to go take care of another patient. Don't run until I get back, ok?*" as she turns away and goes out the door.[do fx boostLactation(1.5)][do stat sens += 3][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__nurse__breasts#0:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse__vagina"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:281"
todo: 1
---
The smile disappears from her lips, and she says, 'Now if I understand it correctly, you are beset by random panic attacks due to an unusually sized clitoris, coupled with a lack of breasts.  To address this issue, I will be giving you a special injection at the site.'  She briefly steps out of the room before returning with a syringe.  'It'll be ok, the good news is that the pain for this injection will quickly subside, just take nice easy breaths, and you'll be fine.  In fact, you might find this quite enjoyable after the first hurdle.'  She leans down and pushes the needle into your clitoris.  The pain is quite intense, but thankfully it does not last long.  'This injection will address your unnatural body shape by turning your clitoris into a penis. It even has the added benefit of removing the unneeded vagina.' she says to you in a pleasant voice while pulling the needle out.  You look down to see that you [clit] is indeed growing larger, and you can feel your womb disappearing within you.

[do fx knockUpForce()][do fx knockUpForce(0, 0, 1)][do fx removeVagina(0, 1)]Soon you have a fully formed [cock] standing tall and proud where your old femininity used to lie.  The nurse sets the syringe aside and climbs on top of your legs. She giggles softly before lowering herself and taking your [cock] between her breasts and starts rubbing and playing with them while running your [cock] between them.  It is an exquisite experience having her tit fuck your brand new [cock], and you notice that she seems to be enjoying it just as much as you are.  It doesn't take long for her ministrations to make you cum between her breasts, and cum you do.  Satisfied, the nurse rises from you and says "*Looks to me like its working properly.  For now, I've got to go take care of another patient. Don't run until I get back, ok?  I'll be back to check on your progress as soon as I'm able!*"  She gives you a wink, and turns to walk out the door.[do stat sens += 3][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__nurse__vagina#1:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_cultist_scene.cultist_rapes_you__nurse__nipples"
npc: "fetish_cultist_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishCultistScene.as:231"
todo: 0
---
Still smiling, the nurse looks closely at your [nipple] and says, "*I see... they really are interesting.  Sorry about tying you down like that.  I know experiments like this can be a little scary, but just remember that you are helping others by agreeing to do this.*"  She leaves the room for a moment and comes back with a pair of syringes.  "*I hope you are as ready for this as I am,*" she says with a look of glee on her face as she climbs on top of you.  She then sticks the syringes into her own nipples simultaneously and injects their contents inside her.  Quivering slightly she sets the empty syringes aside before she starts rubbing her breasts feverishly.  A moment later she stops and pulls her hands away to reveal that her nipples have grown quite long, about four inches from the tops of her mounds.  With a sigh, she lowers herself toward you and pushes her elongated nipples into your [nipple]s.  You feel your breasts seem to eagerly pull the tips inside and begin sucking on the nurse's dick-like nipples.  You feel a fluid start to come out of the nurse's nipples directly into your own, and the two of you begin moaning in ecstasy.  After a few minutes of your [nipple]s draining the nurse's long nipples, you feel them pull out of you.  With a sigh of contentment, the nurse pulls back to reveal that her nipples have returned to normal.  She then puts her hands on your [allbreasts] and starts to massage them, occasionally poking her fingers inside.  You find that they feel fuller and healthier than ever, and [if ((biggestLactation() < 1))]they have even started to lactate.  [do fx boostLactation(1.5)][else]they are producing more milk than before.  [do fx boostLactation(0.6)][/if]Satisfied, the nurse rises from you and says, "*Wow!  I really hope I get a chance to do that again sometime, but for now I've got to go take care of another patient.  Don't do anything too exciting until I get back, all right?  I'll check on you again as soon as I'm able!*"  She gives you a wink, and turns to walk out the door.[do stat sens += 3][if (((player.inte <= 10) && (roll("fetish_cultist_scene.cultist_rapes_you__nurse__nipples#0:0", 2) == 0)))]

Your mind is not able to recover from the fantasy, and instead moves on to another one, and another, and another...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around, but can see no sign of the [$ fn("fetish_cultist_scene.cname")] that you saw earlier.  [if ((player.armor == "C_CLOTH"))]You find your [armor] back on your body with no sign of the strange clothes you were wearing before.  [else]You are still wearing the [armor] that she gave you, and there is no sign of your old clothes.  [/if]The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do fx sexReward("no")][do fx addCurse("int", 2, 2)][do stat lust += 10][do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_boat"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:55"
todo: 1
---
[if ((statusv("FetishOn", 1) == 1))][do goto fetish_zealot_scene.zealot_repeat][else][do fx changeStatusValue("FetishOn", 1, 1)]As you get close to your boat, you are surprised to find someone standing at the end of the dock.  As you get closer, you see that it's a man wearing some kind of bizarre religious outfit.  He turns to face you as you approach and says "*This has been claimed by the Followers of the Fetish for security reasons, leave at once.*"

"*What?  This is my boat!*" you cry out in surprise.  The zealot seems to take this as an aggressive action on your part and moves to attack you.[do flag FETISH_FOLLOWER_SUBTYPE = 1][do combat FetishZealot][/if]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_repeat"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:72"
todo: 1
---
While exploring, you hear someone cry out behind you "*This is sacred land!  You WILL be punished for trespassing!*"  It seems you've managed to stumble upon whatever land this zealot has been tasked to guard, and now you must fight him.[do flag FETISH_FOLLOWER_SUBTYPE = 1][do combat FetishZealot]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_high_mountains"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:81"
todo: 1
---
While exploring, you hear someone cry out behind you "*This is sacred land!  You WILL be punished for trespassing!*"  It seems you've managed to stumble upon whatever land this priest has been tasked to guard, and now you must fight him.[do flag FETISH_FOLLOWER_SUBTYPE = 2][do combat FetishZealot]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_swamp"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:90"
todo: 1
---
While exploring, you hear someone cry out behind you "*This is sacred land!  You WILL be punished for trespassing!*"  It seems you've managed to stumble upon whatever land this inquisitor has been tasked to guard, and now you must fight him.[do flag FETISH_FOLLOWER_SUBTYPE = 4][do combat FetishZealot]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_loss_rape"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: [{"label": "Man", "goto": "fetish_zealot_scene.zealot_loss_rape__scene", "if": "(todo(\"sceneHunter.uniHerms\"))"}, {"label": "Woman", "goto": "fetish_zealot_scene.zealot_loss_rape__scene", "if": "(todo(\"sceneHunter.uniHerms\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:107"
todo: 3
---
[if ((player.hp < 1))]You collapse from the pain of the [$ fn("fetish_zealot_scene.cname")]'s attacks.  You feel your head swimming from the aphrodisiac; it seems to be having a stronger and stronger effect on you.  Soon your head is swimming with images of fetish scenes of all kinds.  The [$ fn("fetish_zealot_scene.cname")] walks up to you and puts his hand on your forehead.  Suddenly, all the images cascade into one.

[else]The constant images of fetishes overwhelm you, and you fall to your knees, unable to resist the temptation. The [$ fn("fetish_zealot_scene.cname")] walks up to you and puts his hand on your forehead.  Suddenly all the images cascade into one.

[/if]You stand up facing the chalkboard in your classroom.  For some reason you think you should be bothered by this, but you're in your classroom just after class.  Nothing seems to be out of place or missing.  You turn back to the rest of the classroom and notice that everyone but one boy seems to have left already.  You recognize that he is the cute nervous boy with the rich parents.  You shudder at the thought of his parents; last week they got a teacher fired for yelling at him to speak up.  [if (todo("sceneHunter.uniHerms"))]

You look at yourself in the mirror and notice that your clothes are blurry. Trying to focus your thoughts, you see... Who do you see in the mirror?

[else][if ((((isMale() ? "m" : "f") == "m") && hasCock()))]You smooth down your detached pants, and look at your exposed dick for a few moments, wondering if there was anything you said that may have upset him.  [else][if (!(((isMale() ? "m" : "f") == "m")))]You smooth out your half-skirt, trying to busy yourself as you try to remember if there was anything you said to upset him.  [/if][/if]"*Professor?*"  You hear him call out to you.  You look up and see him standing in front of your desk looking at the ground nervously.  "*Yes, what is it?*" you reply.  [if (((isMale() ? "m" : "f") == "m"))]He starts to look up, but then his gazes fixes directly on your [if ((cockTotal() > 0))][cocks].  You feel yourself grow hard [if (hasVagina())]and wet [/if]under his gaze, [else]bare crotch, [/if]and you silently wish that the dress code allowed for a small flap for covering your [if ((gender() == 0))]lack of [else]genitals.  [/if][else]He starts to look up, but his gazes fixes on your skirt, just barely covering your [if (hasVagina())][vag] [if ((cockTotal() > 0))]and your [cocks] [/if][else]bare crotch [/if]from this angle.  You feel hot under his gaze [if ((cockTotal() > 0))], and your [cocks] start[if ((cockTotal() == 1))]s[/if] to get hard, as your [/if]cleft starts to moisten.  [/if]You clear your throat nervously, and he starts, finally raising his eyes to your face.

"*Ah, professor,*" he says again, "*I just got a [if (gender() != 2)]boyfriend[else]girlfriend[/if] and I have no idea how to have sex.  Could you please give me a lesson?*"  You stare at him in disbelief.  This boy still hadn't had a [if (gender() != 2)]man[else]woman[/if] at this school?  It would almost be laughable, if the threat of his parents didn't loom in the back of your mind.

"*Ok,*"  you say nervously, "*I can give you a lesson on pleasing [if (gender() != 2)]men[else]women[/if].*"  He jumps up excitedly and runs around to the other side of the desk saying "*Ok, what do I have to do?*"  Feeling a bit put on the spot, you stop for a moment to take in the situation.  [if (((isMale() ? "m" : "f") == "m"))]You're standing in front of your student behind your desk in your empty classroom.  You are in regular teacher's attire: an open vest and tie over your otherwise bare [allbreasts], with formal dress pant legs attached to your vest with suspenders, plus your black dress shoes for dancing.  Your student is wearing the standard male student uniform, a collection of pieces of material held together with straps, that will all fall away easily when one gets pulled; but otherwise gives full coverage.

You take a deep breath and start to explain how to please a man.  You explain how important it is for men to have friendly competitions with each other.  Of special note is who can give the best blowjob, and who can jerk themselves off the best.  He nods to you and explains that he knew about the dick sucking part, but not the rest.  Usually one of them issues a challenge to the other, the one being challenged has the first go at the other's cock.  Then the challenger has their turn.  After that the two have to do their best to orgasm before the other by pumping their cocks with their hands.

[if ((gender() != 0))]You take a hold of his nicely sized balls in one hand and the base of his cock in the other.  You give the tip a few licks before running your tongue down its length, making sure to coat every bit of it in your saliva along the way.  His aroused groans let you know that you are giving a good demonstration.  You give his balls a soft rub as you stick the end inside your mouth and run your tongue around it; the taste of his pre is almost like candy to you.

You stand up and indicate to him that it is now his turn, and while he is disappointed that the blowjob ended before he came, he still eagerly kneels down in front of your exposed [cocks] and licks his lips eagerly.  He tries to imitate your performance on his manhood onto your [cock], but he sometimes messes up the order, or does something too fast or slow.  Fortunately, he is a good student, and under your guidance he is soon sucking cock like a pro.  He tickles you with his tongue in just the right way, and gives just the right amount of attention to each part of your length.  [if (hasVagina())]You slip one of your fingers inside your [vag], wishing that it could get some attention, but this lesson is about pleasing *men*.  [/if]You feel yourself getting close to the edge and tell him to stop.  He looks up at you uncertain for a moment, and you tell him "*It's time for the main event.*"

He eagerly stands up and wraps his hands around his fine cock, you quickly try to do the same with your [cocks].  "*I won't lose to you so easily, professor!*" he declares to you, "*Don't act so confidently on your first time.*" you reply.  Then the two of you are madly jerking yourselves off in a mad effort to get off before the other, your respective cocks already moist from the blowjobs they just received.  [if ((cockTotal() == 1))]You piston your hands on your [cock], [else][if ((cockTotal() == 2))]With one hand on each of your [cocks], you piston them like mad, [else]Rapidly moving your hands between each rod in your [cocks], you manage to piston each of them at an incredible rate, [/if][/if]pushing your pleasure to incredible levels at an impressive rate.  Though, to your amazement, you hear your student give a gasp of pleasure just before you yourself are pushed over the edge.  The student had surpassed the teacher.

[/if][do fx sexReward("cum")][else]You're standing in front of your student behind your desk in your empty classroom.  You are in your regular dress clothes; a formal backless blouse and short semi skirt that only blocks the front from view, plus your two-inch tall high heels.  Your student is wearing the standard male student uniform, a collection of pieces of material held together with straps, that will all fall away easily when one gets pulled; but otherwise gives full coverage.

You take a deep breath and start to explain how to please a woman.  You explain that one of the most important things is to show the woman that you want her, you want her body, and you want her to suck your dick.  He nods to you and explains that he knew about the dick sucking part, but not the rest.  Then you explain the proper way to thank a woman for the blowjob, by licking and sucking on her vagina.  After that, the man penetrates the pussy with his cock.

[if ((gender() != 0))]Throughout the whole conversation, your student gets more and more excited before finally saying "*Can we do it now?!*" and pulling his waist strings, causing his crotch piece to fall open.  At the site of his impressive erection, you eagerly kneel down in front of him as he says "*I want you, I want you to suck my cock **so** much!*"  You waste no time in obliging him.

You take a hold of his nicely sized balls in one hand and the base of his cock in the other.  You give the tip a few licks before running your tongue down its length,  making sure to coat every bit of it in your saliva along the way.  His aroused groans let you know that you are giving a good demonstration.  You give his balls a soft rub as you stick the end inside your mouth and run your tongue around it; the taste of his pre is almost like candy to you.

You stand up and indicate that it is now his turn, and while he is disappointed that the blowjob ended before he came, he still eagerly kneels down in front of your [vag].  You gingerly lift up your skirt [if (hasBalls())]and move your [balls] out of the way [/if]so he has access to your [vag].  He sets to work, and you give him careful instructions on where to lick, how hard, and such.  He easily catches on, and soon he is probing all the right places, and giving the right amount of attention to every part of you.  [if ((cockTotal() > 0))]You give your [cocks] a few gentle strokes, wishing he would give that a little attention too, but this is a lesson on how to please a *woman*.  [/if]You feel yourself getting close to the edge and tell him to stop.  He looks up at you uncertain for a moment, and you tell him "*It's time for the main event.*"

He eagerly stands up and starts to push you back against your desk, his fine cock already inside your [vag].  He pushes you onto your back and grabs ahold of your legs, starting to make strong thrusts deep inside you, his cock seeming to fit your [vag] perfectly.  Any pretense of professionalism is lost in the moment, as all you can care about is the feeling of his exquisite cock perfectly filling you, pushing in and out.  All too soon, you hear him gasp, and the wonderful feeling of sweet release fills you.  [if ((cockTotal() > 0))]Your [cocks] spasms and covers you with a liberal amount of your own fluids.  [/if]After a moment, your student pulls out of you and helps you back up.

[do fx sexReward("cum", "Vaginal")][/if][/if][if ((gender() != 0))]The two of you stand looking at each other again for a moment.  Then you help your student get his clothes back together.  Once you have him fixed up, you notice that he is looking at the ground again.  "*Professor?  I have a confession to make.*" he says very quietly.  "*What is it?*" you ask him.  "*I lied to you about getting a [if (gender() != 2)]boyfriend[else]girlfriend[/if], I actually just wanted you.*"  Before you have a chance to respond, he quickly gives you a kiss on the mouth, before rushing out the door, blushing furiously.  You can't help but smile at how he is growing up.

[/if][if ((gender() == 0))]Throughout the whole conversation, your student gets more and more excited.  Half way, though, he starts masturbating, and by the end he is ready to go over the edge.  "*Thank you so much for the lesson professor, gaahh.*" he tells you as he begins to cum. The sight of him cumming in front of you is enough to drive you to your own orgasm.  Breathing a sigh of relief, you let your student out of the room and go back to cleaning up.

[/if][do fx sexReward("no")][do stat inte += -(1)][do stat cor += 2][if (((player.inte < 10) && (roll("fetish_zealot_scene.zealot_loss_rape#5:0", 2) == 0)))]You find that your mind is unable to return to reality, and it moves on to another, then another.  Later you feel a female body come and pick you up, but you are too messed up to react to it...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around and realize that you are no longer in the same place you were before, and the [$ fn("fetish_zealot_scene.cname")] is nowhere to be seen.[if ((player.armor == "C_CLOTH"))]

You notice that you still have the [armor] from the fantasy that your mind was trapped in, with no sign of your original clothes.[else]

You find that your [armor] are back to normal, and there is no sign of the strange clothes you were wearing before.[/if]  The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do stat lust += ((player.cor / 20) + (player.lib / 10))][do goto @camp][/if][/if]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_defeated"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "fetish_zealot_scene.zealot_win_rape", "if": "(((player.lust >= 33) && (gender() > 0)))"}, {"label": "Mindbreak", "goto": "fetish_zealot_scene.mindbreak_male_cultist", "if": "(((player.lust >= 33) && (gender() > 0))) && ((todo(\"Mindbreaker.MindBreakerQuest\") == 2))"}, {"label": "Leave", "goto": "@camp", "if": "(((player.lust >= 33) && (gender() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:287"
todo: 2
---
[if ((monster.hp < 1))]The [$ fn("fetish_zealot_scene.cname")] collapses from his wounds, too hurt to continue controlling his powers.[else]The [$ fn("fetish_zealot_scene.cname")] quivers for a moment before collapsing, his desires becoming too great for even him to control.[/if][if (((player.lust >= 33) && (gender() > 0)))]

Do you want to take advantage of his vulnerable state to sate your lusts?[else]

You can't think of anything to do with him.[do goto @camp][/if]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_win_rape"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:310"
todo: 1
---
The [$ fn("fetish_zealot_scene.cname")]'s attire seems to have settled on an outfit similar to those commonly worn by members of religious orders, though you aren't too surprised to see that it has a slit running down the front and back of the outfit that gives you full access to his sizable cock and asshole.

<<<SCENE>>>
---
id: "fetish_zealot_scene.mindbreak_male_cultist"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:343"
todo: 5
---
[if (flag.SILLY_MODE_ENABLE_FLAG)]**ASSUMING DIRECT CONTROL**

[/if]As the fetish cultist drops to the ground, it occurs to you that Kaerb-Dnim wants you to invite more people to the ‘game’. This guy doesn’t even need you in his brain to blabber insanity. He's likely already insane, but perhaps you can fix him still. You approach the man and insert your tentacles inside of his ears, squelching your way in as you look for the damaged part of his brain.

"*Woohoo! Why am I riding a flying mud tart you need to blue my smelly!*"

You ignore his blabber as you proceed to mess with his memory, erasing all this stupid fetish stuff of his and altering his perception of reality so that he believes the only way he can cum is through you messing with his head. You give a few small shocks to his pleasure center in order to test the results. Green light dances behind his eyes as they roll up, and he spontaneously starts cumming like a fountain. When you stop playing with his pleasure switch he whines pitifully and begs for more as his balls keep churning, waiting for the chance to let go.

"*Big *[if (hasCock())]*brother*[else][if (hasVagina())]*sister*[/if][/if]*, [name] please, I beg you. Make me cum more!*"

You promise him the chance to cum and leak like a hose with the condition he heads to Kaerb-Dnim and, of course, take tons of transformative to increase the size of his balls.[if ((todo("Mindbreaker.MindBreakerConvert") >= todo("Mindbreaker.MindBreakerConvertGoal")))]

As you finish converting this new recruit to the sisterhood you are suddenly rocked to the core by a spike of pleasure, your mind expanding with new psychic powers. Your body convulses, spontaneously splashing the ground beneath you green with eldritch slime. Fully overcome by desire you order your newest disciple to kneel in front of you as you begin to fiercely masturbate, cumming over and over again and covering the convert with so much fluid one might mistake them for a slime monster. All the while, your newest disciple smiles in awe and pleasure. You baptise your newest adept with your blighted juices, their eyes rolling back in ecstasy. The psychic feedback overwhelms it's addled brain, and they convulse, spraying the floor with their love-juices. In need of more you firmly shove your[if (hasCock())] cock[/if][if (hasVagina())] cunt[/if] into the adept mouth, letting your new pet do wonders with its tongue and flooding its throat with green sludge.

Only as you reach your tenth orgasm do you relent, ordering your dazed toy to head to the cave where Kaerb Dnim will provide it with further training. 

Your overloaded brain seems to have changed, improved as your thoughts are now more lewd, more obscene, more perfect. You are getting closer to the truth. [if (!(perk.MindbreakerBrain1toX))]**You acquired the Perk Mindbreaker Brain**.[do fx createPerk("MindbreakerBrain1toX", 1, 0, 0, 0)][else]**Your psionic powers have expanded!**.[do fx setPerkValue("MindbreakerBrain1toX", 1, (perkv('MindbreakerBrain1toX', 1) + 1))][/if]

Thoroughly satisfied by this new change you head back to camp.[else] This is all it takes to get your newest plaything running to the lair. You smile, knowing you have made yet another convert as you head back to camp still giggling.[/if][do fx sexReward("no", "Default")][do goto @camp]

<<<SCENE>>>
---
id: "fetish_zealot_scene.zealot_loss_rape__scene"
npc: "fetish_zealot_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/FetishZealotScene.as:128"
todo: 2
---
[if ((0 && hasCock()))]You smooth down your detached pants, and look at your exposed dick for a few moments, wondering if there was anything you said that may have upset him.  [else][if (!(0))]You smooth out your half-skirt, trying to busy yourself as you try to remember if there was anything you said to upset him.  [/if][/if]"*Professor?*"  You hear him call out to you.  You look up and see him standing in front of your desk looking at the ground nervously.  "*Yes, what is it?*" you reply.  [if (0)]He starts to look up, but then his gazes fixes directly on your [if ((cockTotal() > 0))][cocks].  You feel yourself grow hard [if (hasVagina())]and wet [/if]under his gaze, [else]bare crotch, [/if]and you silently wish that the dress code allowed for a small flap for covering your [if ((gender() == 0))]lack of [else]genitals.  [/if][else]He starts to look up, but his gazes fixes on your skirt, just barely covering your [if (hasVagina())][vag] [if ((cockTotal() > 0))]and your [cocks] [/if][else]bare crotch [/if]from this angle.  You feel hot under his gaze [if ((cockTotal() > 0))], and your [cocks] start[if ((cockTotal() == 1))]s[/if] to get hard, as your [/if]cleft starts to moisten.  [/if]You clear your throat nervously, and he starts, finally raising his eyes to your face.

"*Ah, professor,*" he says again, "*I just got a [if (gender() != 2)]boyfriend[else]girlfriend[/if] and I have no idea how to have sex.  Could you please give me a lesson?*"  You stare at him in disbelief.  This boy still hadn't had a [if (gender() != 2)]man[else]woman[/if] at this school?  It would almost be laughable, if the threat of his parents didn't loom in the back of your mind.

"*Ok,*"  you say nervously, "*I can give you a lesson on pleasing [if (gender() != 2)]men[else]women[/if].*"  He jumps up excitedly and runs around to the other side of the desk saying "*Ok, what do I have to do?*"  Feeling a bit put on the spot, you stop for a moment to take in the situation.  [if (0)]You're standing in front of your student behind your desk in your empty classroom.  You are in regular teacher's attire: an open vest and tie over your otherwise bare [allbreasts], with formal dress pant legs attached to your vest with suspenders, plus your black dress shoes for dancing.  Your student is wearing the standard male student uniform, a collection of pieces of material held together with straps, that will all fall away easily when one gets pulled; but otherwise gives full coverage.

You take a deep breath and start to explain how to please a man.  You explain how important it is for men to have friendly competitions with each other.  Of special note is who can give the best blowjob, and who can jerk themselves off the best.  He nods to you and explains that he knew about the dick sucking part, but not the rest.  Usually one of them issues a challenge to the other, the one being challenged has the first go at the other's cock.  Then the challenger has their turn.  After that the two have to do their best to orgasm before the other by pumping their cocks with their hands.

[if ((gender() != 0))]You take a hold of his nicely sized balls in one hand and the base of his cock in the other.  You give the tip a few licks before running your tongue down its length, making sure to coat every bit of it in your saliva along the way.  His aroused groans let you know that you are giving a good demonstration.  You give his balls a soft rub as you stick the end inside your mouth and run your tongue around it; the taste of his pre is almost like candy to you.

You stand up and indicate to him that it is now his turn, and while he is disappointed that the blowjob ended before he came, he still eagerly kneels down in front of your exposed [cocks] and licks his lips eagerly.  He tries to imitate your performance on his manhood onto your [cock], but he sometimes messes up the order, or does something too fast or slow.  Fortunately, he is a good student, and under your guidance he is soon sucking cock like a pro.  He tickles you with his tongue in just the right way, and gives just the right amount of attention to each part of your length.  [if (hasVagina())]You slip one of your fingers inside your [vag], wishing that it could get some attention, but this lesson is about pleasing *men*.  [/if]You feel yourself getting close to the edge and tell him to stop.  He looks up at you uncertain for a moment, and you tell him "*It's time for the main event.*"

He eagerly stands up and wraps his hands around his fine cock, you quickly try to do the same with your [cocks].  "*I won't lose to you so easily, professor!*" he declares to you, "*Don't act so confidently on your first time.*" you reply.  Then the two of you are madly jerking yourselves off in a mad effort to get off before the other, your respective cocks already moist from the blowjobs they just received.  [if ((cockTotal() == 1))]You piston your hands on your [cock], [else][if ((cockTotal() == 2))]With one hand on each of your [cocks], you piston them like mad, [else]Rapidly moving your hands between each rod in your [cocks], you manage to piston each of them at an incredible rate, [/if][/if]pushing your pleasure to incredible levels at an impressive rate.  Though, to your amazement, you hear your student give a gasp of pleasure just before you yourself are pushed over the edge.  The student had surpassed the teacher.

[/if][do fx sexReward("cum")][else]You're standing in front of your student behind your desk in your empty classroom.  You are in your regular dress clothes; a formal backless blouse and short semi skirt that only blocks the front from view, plus your two-inch tall high heels.  Your student is wearing the standard male student uniform, a collection of pieces of material held together with straps, that will all fall away easily when one gets pulled; but otherwise gives full coverage.

You take a deep breath and start to explain how to please a woman.  You explain that one of the most important things is to show the woman that you want her, you want her body, and you want her to suck your dick.  He nods to you and explains that he knew about the dick sucking part, but not the rest.  Then you explain the proper way to thank a woman for the blowjob, by licking and sucking on her vagina.  After that, the man penetrates the pussy with his cock.

[if ((gender() != 0))]Throughout the whole conversation, your student gets more and more excited before finally saying "*Can we do it now?!*" and pulling his waist strings, causing his crotch piece to fall open.  At the site of his impressive erection, you eagerly kneel down in front of him as he says "*I want you, I want you to suck my cock **so** much!*"  You waste no time in obliging him.

You take a hold of his nicely sized balls in one hand and the base of his cock in the other.  You give the tip a few licks before running your tongue down its length,  making sure to coat every bit of it in your saliva along the way.  His aroused groans let you know that you are giving a good demonstration.  You give his balls a soft rub as you stick the end inside your mouth and run your tongue around it; the taste of his pre is almost like candy to you.

You stand up and indicate that it is now his turn, and while he is disappointed that the blowjob ended before he came, he still eagerly kneels down in front of your [vag].  You gingerly lift up your skirt [if (hasBalls())]and move your [balls] out of the way [/if]so he has access to your [vag].  He sets to work, and you give him careful instructions on where to lick, how hard, and such.  He easily catches on, and soon he is probing all the right places, and giving the right amount of attention to every part of you.  [if ((cockTotal() > 0))]You give your [cocks] a few gentle strokes, wishing he would give that a little attention too, but this is a lesson on how to please a *woman*.  [/if]You feel yourself getting close to the edge and tell him to stop.  He looks up at you uncertain for a moment, and you tell him "*It's time for the main event.*"

He eagerly stands up and starts to push you back against your desk, his fine cock already inside your [vag].  He pushes you onto your back and grabs ahold of your legs, starting to make strong thrusts deep inside you, his cock seeming to fit your [vag] perfectly.  Any pretense of professionalism is lost in the moment, as all you can care about is the feeling of his exquisite cock perfectly filling you, pushing in and out.  All too soon, you hear him gasp, and the wonderful feeling of sweet release fills you.  [if ((cockTotal() > 0))]Your [cocks] spasms and covers you with a liberal amount of your own fluids.  [/if]After a moment, your student pulls out of you and helps you back up.

[do fx sexReward("cum", "Vaginal")][/if][/if][if ((gender() != 0))]The two of you stand looking at each other again for a moment.  Then you help your student get his clothes back together.  Once you have him fixed up, you notice that he is looking at the ground again.  "*Professor?  I have a confession to make.*" he says very quietly.  "*What is it?*" you ask him.  "*I lied to you about getting a [if (gender() != 2)]boyfriend[else]girlfriend[/if], I actually just wanted you.*"  Before you have a chance to respond, he quickly gives you a kiss on the mouth, before rushing out the door, blushing furiously.  You can't help but smile at how he is growing up.

[/if][if ((gender() == 0))]Throughout the whole conversation, your student gets more and more excited.  Half way, though, he starts masturbating, and by the end he is ready to go over the edge.  "*Thank you so much for the lesson professor, gaahh.*" he tells you as he begins to cum. The sight of him cumming in front of you is enough to drive you to your own orgasm.  Breathing a sigh of relief, you let your student out of the room and go back to cleaning up.

[/if][do fx sexReward("no")][do stat inte += -(1)][do stat cor += 2][if (((player.inte < 10) && (roll("fetish_zealot_scene.zealot_loss_rape__scene#2:0", 2) == 0)))]You find that your mind is unable to return to reality, and it moves on to another, then another.  Later you feel a female body come and pick you up, but you are too messed up to react to it...[do goto fetish_cultist_scene.cultist_bad_end2][else]A few hours later your mind finally returns to reality.  You look around and realize that you are no longer in the same place you were before, and the [$ fn("fetish_zealot_scene.cname")] is nowhere to be seen.[if ((player.armor == "C_CLOTH"))]

You notice that you still have the [armor] from the fantasy that your mind was trapped in, with no sign of your original clothes.[else]

You find that your [armor] are back to normal, and there is no sign of the strange clothes you were wearing before.[/if]  The ordeal has also left you with a slightly dulled mind, and some of the desire you felt still lingers.[do stat lust += ((player.cor / 20) + (player.lib / 10))][do goto @camp][/if]

<<<SCENE>>>
---
id: "goo_girl_scene.encounter_goo_girl"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:33"
todo: 4
---
As you walk around the [$ todo("GooLocation")], you notice a pale red light pulsing in the [if ((flag.FACTORY_SHUTDOWN == 1))]sapphire[else]murky[/if] waters. You pause, trying to figure out what the shape might be. Just under the surface of the water, there appears to be a fist-sized heart shedding a crimson glow. Leaning closer, you gaze down into your reflection only to find your face rising up with pursed lips, trying to kiss you! You jerk backwards, and the pseudo-head quivers, resolving its face into a gooey-looking girl, her [$ fn("goo_girl_scene.gooColor")] slime body sculpting itself into a humanoid shape. The girl curiously tilts her head to one side, as if trying to figure out why you're backing away, before she happily surges forward![do combat monster]

<<<SCENE>>>
---
id: "goo_girl_scene.encounter_goo_girl_beach"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:46"
todo: 4
---
As you walk around the [$ todo("GooLocation")], you notice a pale red light pulsing in the waters. You pause, trying to figure out what the shape might be. Just under the surface of the seawater, there appears to be a fist-sized heart shedding a crimson glow. Leaning closer, you gaze down into your reflection only to find your face rising up with pursed lips, trying to kiss you! You jerk backwards, and the pseudo-head quivers, resolving its face into a gooey-looking girl, her [$ fn("goo_girl_scene.gooColor")] slime body sculpting itself into a humanoid shape. The girl curiously tilts her head to one side, as if trying to figure out why you're backing away, before she happily surges forward![do combat monster]

<<<SCENE>>>
---
id: "goo_girl_scene.core_drop_chance"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:60"
todo: 4
---
[if ((((((roll("goo_girl_scene.core_drop_chance#0:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "goo_girl_scene.goo_girl_bad_end"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: "goo_girl_scene.goo_girl_bad_end2"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:85"
todo: 2
---
You collapse, your strength gone, body open to the investigation of the goo-girl.  Her expression, however, has become one of excitement and focus rather than playful curiosity.  With exaggerated gestures, the [$ fn("goo_girl_scene.gooColor")] girl tilts her head left and right, shakes her shoulders, and wraps her fingers together, as if cracking her knuckles. Rubbing the dripping palms of her hands together, she draws backward before leaping at you. Instead of the slimy, semi-solid splash you were expecting, the girl sinks INTO your body, her muck penetrating your membrane and filling you in a way you've never felt before. Her crimson nucleus flashing rapidly within you, every inch of your body quivers and bulges under the pressure of her added mass.

The invading nucleus swells and twitches, sending waves of ecstasy through your mind before erupting in an orgasm of memories. Your vision is filled with decades of life in an instant, every moment in the goo-girl's existence adding itself to your own. Gradually, they become your experiences as well, perfectly crystal clear memories blossoming in your mind. Engulfing solid creatures to learn their shapes, milking proteins from the [$ todo("GooLocation")]'s inhabitants and visitors, mimicking humanoid behaviors to better understand them. The girl's life - your life - flashes in brilliant hues of heat and motion, your body climaxing helplessly at the mental overload until, after what seems like a lifetime, the goo-girl slides out of you with an expression of blissful satisfaction on her face.

Panting, trying to come to terms with your new memories, you notice that the girl's nucleus appears to be half a heart, neatly bisected down the middle. You look at yourself and find the other half floating inside your chest, shedding its soft, scarlet light in time to your gasping breath. The half-hearted girl smiles mischievously and winks at you. A sudden wash of heat erupts from her [$ fn("goo_girl_scene.gooColor2")] body, and it's all you can do to avert your face from the blaze of magma she's made of herself. The meaning of the girl's warmth is immediately apparent - all across the surface of the [$ todo("GooLocation")], dozens of cute, curious heads poke above the water, gel-like faces locking onto the intense signal of your companion. Sliding swiftly, the other girls rush toward you, their faces positively brimming with an expression that almost seems like lustful hunger.

Your body feels leaden and overburdened, making escape impossible. When the girls reach you, they dive into your now-permeable membrane, one by one at first, then two and three at a time. You grow and swell as they fill you, cascades of memories and thoughts suffocating you like the torrent of a waterfall. Your bloated, expanding body responds to the psychic barrage in the only way it can - releasing an orgasm of gushing fluids from your body in lustful spree, showering the girls milling about you in protein-rich, gooey milk and cum, feeding their bodies even as they force-feed your mind. Hundreds of years unpack themselves within you, tiny heart buds floating inside of your chest, gradually merging into one, vibrant crimson orb.

<<<SCENE>>>
---
id: "goo_girl_scene.goo_girl_bad_end2"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:99"
todo: 2
---
**One Year Later...**
Two of your sisters swim toward you with a solid woman in their arms. Good girls, you think, emitting heat to thank them for their dutiful service. The largest of them smiles happily at the compliment while the purplish girl vibrates with fierce pride in serving her queen.  You quiver in delight at the title, the memory of your coronation still as bright in your memory as the day it was thrust upon you. Stroking your breast with a goopy hand, you take a moment to admire the colossal heart your nucleuses have fused into, easily as large as the woman being brought before you to receive your blessing.

The woman is dressed in full plate mail and has her pale tresses done up in a sensible bun, her five-foot frame well-toned from long nights of swordplay and discipline. Perhaps she is the new champion, you idly muse, the image of your home conjured from the depths of your core. The girl struggles weakly, and you pull a comforting gesture from your past. Placing one, massive finger against your lips, you reach a hand down to stroke the champion's head delicately, her body little larger than a doll next to you. Shifting the slimy girth of your gigantic body aside, you draw her into a wet embrace, hugging her to your breast, your core 'beating' in time with her heart until panic and fear fades, desire quickening her pulse.

Gripping her in your gentle hands, you lower the girl to the junction of your groin.  [if (hasCock())]A pseudopod extends from your crotch, a gooey penis the size of a minotaur. It snakes through the air toward the girl, its tip flaring to expose a wide, urethra-like opening.  [else]Head-first, you slowly insert the girl into your body, soft, slimy folds enveloping her and drawing the solid flesh deeper into you. She struggles, hands beating at your yielding membrane pleasurably before her shoulders and arms slide into you as well and are pinned at her sides. She kicks her legs, reflexively, but those too are sucked in as she is utterly swallowed by your translucent organ.

[/if]You shiver in orgasmic jubilation at the feeling of a solid creature inside your quivering womb, every twitch sending renewed pleasure through your tremendous form, exciting your heart to excrete a seething, purple jelly. The blob of violet rolls within you, getting its bearings before it surrounds the slime-entombed girl. As your muck caresses her lips and breasts, the girl's hair becomes goopy, merging into a clump of coifed slime atop her head. When the sloshing goo slides around her armor and slips into her inflamed pussy, she wriggles in slimy orgasm, her legs pulled apart by the thrusting, mindless imperative of the royal jelly. Gradually, her legs soften and melt into a shapeless blob, her toned muscles gushing into pulsing masses. She climaxes within you again and again as her flesh becomes gooey, and her equipment slides off of her now slimy body.

You slide your nucleus down to the champion, and she wraps her [$ fn("goo_girl_scene.gooColor3")] arms around it, kissing the heat of your core. Your gargantuan form ripples in shivering glee as a small piece of your heart splits off, sliding between your new daughter's lips, resting firmly between her gooey tits in a tiny, crimson ruby. Climaxing from the birth of a new goo-girl, your body convulses and clenches, squeezing the former champion back into the [$ todo("GooLocation")] with a gushing, [$ fn("goo_girl_scene.gooColor2")] splash. Your daughter bows her head in reverence and embraces her sisters happily. The largest girl, a former minotaur, gives her a bear hug that nearly splits the smaller slime in two. The purple girl, who used to be a succubus before you showed her the error of her polluting ways, is more reserved, merely nodding and smiling. All the same, they stroke each other fondly, enjoying each other's rippling bodies.

Radiating heat and vibrating the water between the four of you, you communicate your will to the girls. Hundreds of your sisters have already expanded the [$ todo("GooLocation")]'s shores to the mountains and others have nearly reached the forest. Deep in your memory, however, there remains a city in the desert filled with your friends. It seems like such a long time since you've seen them. Once your children flood the desert, you'll be able to pay a visit and show them what you've become. Maybe they'll even want to be reborn themselves. Yes, you decide, they will definitely want to join you.[do fx gameOver()]

<<<SCENE>>>
---
id: "goo_girl_scene.slime_bad_end"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: "goo_girl_scene.slime_bad_end2"
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:119"
todo: 0
---
Your entire body wobbles as your strength fails, collapsing into itself.  You struggle to rise, but your form loses more and more rigidity, melting into an amorphous blob.  Without the strength to rise, you've no hope of getting the fluids you need.  The aching craving for moisture drives you to roll to the lake, which you slip into.  With the constant runoff of bodily fluids that enter the lake, you're able to subsist for a time, forgetting about your mission as the all-consuming need devours your personality.

<<<SCENE>>>
---
id: "goo_girl_scene.slime_bad_end2"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:124"
todo: 0
---
One year later...

The new champion has managed to escape imprisonment in the demons' sick plots, but the monsters and trials of this land have taken their toll on him.  He undresses and slips into the water, hesitant around his newly enlarged member, but once he slips beneath the soothing waters he forgets all about it and just relaxes.

His reprieve is rudely interrupted as something thick and viscous wraps around his legs, gripping them with vicelike tightness.  He kicks futilely, accomplishing nothing but making the once-champion's goopy body jiggle as it slowly envelops more and more of the young man.  Suspended so that his head barely breaks the surface of the water, his entire body is wrapped up in more and more of the slime.  It curls around his member, slick and moist, gently massaging away his desire to resist.  The new champion relaxes and accepts it, twitching as the slime manages to caress a particularly tender spot.

Though the situation is incredibly pleasurable to both parties, the slime is merely following its instincts and seeking to fulfill its never-ending craving.  For his part, the champion resisted admirably, though perhaps he simply had a high sexual endurance.  Whatever the case, this male doesn't last too long.  His altered sexuality easily accommodates the creature's desires, filling it with spurt after spurt of creamy whiteness, making it stronger for the first time in a long time.  It does not release him once his orgasm concludes.  It milks him again, and again, and again until the champion is unconscious, cradled in the slime's sloppy embrace.

Filled with new-found vigor, the slime travels up the beach, still holding its captive trapped inside it.  Its body shifts as a half-remembered humanoid form grows out from the blob's surface.  The new body is a parody of its former self, with sexually distorted features and jiggling, globe-like breasts.  It presses the captive's lips against a nipple, allowing him to suckle down a bit of her essence.  He does so instinctively – his parched body seeking relief from the orgasm-induced dehydration afflicting him.

In a few hours he awakens, still entirely trapped by the wet-dream of a slime-girl.  His belly is full of her nutritious and corruptive slime, and his cock feels bigger and more sensitive than ever inside her tight embrace.  She squeezes and milks it, gurgling happily.  He cums for her.  Again and again he cums for her.  He can't stop or resist the feeling she gives him as he helplessly orgasms over and over.  She milks him forever, growing stronger, feeding him slime, and gathering incubi drafts and succubi's delight to satiate her ever-growing needs.

Every year thereafter the new champion is greeted with a slippery prison, forced to orgasm and feed the slime-queen for the rest of their natural life.  Most of them stop minding by the second day, too drunk on her breast-milk and all the drugs she's mixed into it.[do fx gameOver()]

<<<SCENE>>>
---
id: "goo_girl_scene.get_beat_by_goo_girl"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:139"
todo: 12
---
[do flag GOOGIRL_CONSECUTIVE_LOSSES += 1][if (((flag.GOOGIRL_CONSECUTIVE_LOSSES >= 5) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))][do goto goo_girl_scene.goo_girl_bad_end][else][if ((isGoo() && (roll("goo_girl_scene.get_beat_by_goo_girl#2:0", 2) == 0)))][do goto goo_girl_scene.slime_merge][else][if ((todo("sceneHunter.uniHerms") && !(todo("sceneHunter.lossSelect"))))][else][if (todo("sceneHunter.uniHerms"))]You can't win, and you're not in the state to get away in time. But, since goo-girls react to heat, you can try to attract her attention by rubbing specific parts of your body... or you can *try* to 'hide' from her, hoping she won't notice your sexy bits.[/if][/if][do flag TIMES_FUCKED_NORMAL_GOOS += 1][/if][/if]

<<<SCENE>>>
---
id: "goo_girl_scene.genderless_lose_to_goo_gal"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:172"
todo: 1
---
[if ((gender() != 0))]You try to avoid touching your sexual organs, and even try to cool them down with water to trick the blind goo-girl.[/if]You stumble, nearly falling to your knees, and the slime recognizes her victory with a smile that nearly bisects her face. Clapping her hands in a wet splash, she oozes up to you and wraps her dripping, puddle-like lower body around yours, quickly stripping your [armor] off. There's no strength left in your limbs to resist, the goo-girl's insistent tugging guides you into the lapping waves of the [$ todo("GooLocation")]. The cool water eases the excited heat of the girl's slimy embrace, and you barely notice the depth until she's dragged you up to your chin. A surge of panic thrills up your spine, but she seems comfortable enough here, so she halts to investigate her prize.

The girl makes a careful survey of your flesh, rolling warm, goopy fingers along every curve and over every muscle. Shivering under her exhaustive inspection, it's all you can do to keep from sighing in blissful relief when her prodding becomes as firm as a masseuse's skilled hands. When she reaches the end of your abdomen, however, the girl's face screws up in an expression of confusion.[if ((gender() == 0))] She pokes slurping, blobby hands across your groin without finding anything[else]She manages to find your organs, which you tried to hide from her[/if], and her blank, [$ fn("goo_girl_scene.gooColor")] eyes roll theatrically in annoyance. She flicks your nose in a sullen huff and rests her amorphous fists on her jiggling hips, as she considers what to do with you.

The small, red core of the slime's heart pulses, and a mischievous look crosses her face. She holds a hand between the two of you and, before your eyes, the fingers merge into a single digit, rolling into a plump, cylindrical mitt. The tip thins and curves into a sloping crest, while the base tightens into a shaft that looks vaguely fleshy. Tiny veins pop up on its surface, and you realize she's made her arm into one, tremendously long, phallus. You shake your head weakly, but she just nods encouragingly and slides the tendril under the waves.

You struggle as best you can, but the vibrations only excite the girl. Her [$ fn("goo_girl_scene.gooColor3")] cock braces against your anus for a moment before squishing into your rectum without further ceremony. You bite your lower lip as the goo wriggles into you, just wide enough to put a moist pressure on your rippled inner walls. The translucent prick pushes deeper and through the slightly murky water, you can see your abdomen bulge with a foot of slithering slime. Squeezing your knees together, your face flushes in embarrassed excitement as another foot splurts into your bowels, then another. The invading pseudopod thins as it hits your small intestines, speeding up as it worms through your labyrinthine innards. The pressure in your gut becomes so intense, you find it difficult to breathe, your belly swelling many times its normal size. Savoring your helpless ecstasy, the playful goo leans in to plant a deep, gooshing kiss on your lips, warm [$ fn("goo_girl_scene.gooColor4")] ooze yielding and pliant to your flushed flesh.

Easily slipping through your digestive sphincters, the girl's slime-crafted cock plunges into your stomach and inflates so suddenly that you almost choke on the goo's kiss. Your body fattens to overflowing, and your [legs] give out. You break the slime's kiss to steal a deep breath before your head sinks beneath the waves. You blink at the white foam in your eyes and when your vision clears, the goo-girl is inches from your face, her expression one of mindless rapture. The fat cockhead in your gut twitches and pulses dangerously before a wave of dizzying fullness floods your chest. An insistent bulge enters your esophagus, working its way up your throat and past your tonsils before slapping the back of your teeth. You open your mouth in surprise and a [$ fn("goo_girl_scene.gooColor5")] blob as large as your head spills from your lips, floating in the water around you. The goo-girl is cumming in your belly and - with the other direction plugged up by her throbbing cock- it's being forced out of your head! Several smaller loads bubble up and you helplessly let them plop past your jaw to join the halo of swirling ejaculate around the two of you. Close on their heels, her shaft begins ascending through your throat, your neck distending at its passage. Your lack of air begins to take its toll as blackness creeps at the edges of your vision, and your chest burns with suffocation. Through your woozy haze, you can feel the [$ fn("goo_girl_scene.gooColor6")] cockhead burst from your maw, poking several inches past your nose, just under your eyes. The goo-girl leans in again, this time opening her mouth to swallow her cock before sealing her lips around yours. The last thing you remember is the sensation of bulges moving up your whole body as the girl's mouth fills with her own cum. Then, there is only darkness.

You awaken with a sputtering hack, water and gooey [$ fn("goo_girl_scene.gooColor")] cum spilling from your lungs. You've been returned to shore and other than a full-body soreness and a splitting headache, you seem none the worse for wear. Who knew cute little slimes could be so aggressive when they [if ((gender() == 0))]don't have[else]can't find[/if] sex organs to suck on?[do fx sexReward("vaginalFluids", "Anal")][do stat sens += 4][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.dude_lose_to_goo_gal"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:198"
todo: 3
---
Reeling, you stumble backwards, trying and failing to shake the dizziness from your eyes. The [$ fn("goo_girl_scene.gooColor")] girl nods, emboldened, and leaps at you, her gushing body splashing heavily against your chest, knocking you to the ground. Your landing takes the breath from your throat, and you struggle weakly as the [$ fn("goo_girl_scene.gooColor5")] muck below the girl's knees flows around your limbs, sucking your hands and feet into her slimy membrane with a slurping schlick. Trying to pull free, you stretch her body this way and that, but the goo holds fast, bonding you to her slippery form like warm, elastic shackles. The slime gurgles with pleasure at your struggles, her body rippling with your weak movements, her mouth curled into a happy grin. She gives you a wicked wink and rubs her hands over your hips, her dripping fingers slipping under your [armor] and spreading across your flesh like a second skin. With squeezing tickles her groping digits massage her sludgy muck into your [skin]. Pursing her mouth into a cute pucker, she grips your vestments between her lips and deftly pulls them aside just enough to let your [$ desc('cock', biggestCockIndex())] flop free.

The heat from the slime girl's engulfing second skin begins seeping into your core, leaving you panting while beads of sweat trickle down your brow. She notices your discomfort and lowers her head to nudge your veiny phallus with her tiny, vestigial nose. The girl follows up with a playful kiss, cobalt lips pliant and moist. The fire around your skin goes from uncomfortable to suffocating as your cock surges to life, and the girl pouts at the look of dismay on your face. Her eyes light up with an idea, and she opens her mouth as wide as your fist, revealing a thin, [$ fn("goo_girl_scene.gooColor2")] tongue swirling behind her lips. The goo-girl presses the tip of her tongue at the tip of your head and a wonderful flash of cold floods your groin, chilly shivers soothing your overheated body like an icy glass of water in the desert. Your voice wavers as you laugh in relief, her wet, whirling tongue lapping along your pulsing shaft, growing longer and more flexible with each passing moment. After a few minutes of her licking, the girl's tongue has grown long enough to wrap around your [$ desc('cock', biggestCockIndex())] several times. Using it like a slimy tendril, she strokes up and down your manhood in tightening coils of [$ fn("goo_girl_scene.gooColor4")], slimy drool giving your cock an almost indigo appearance.

As she jerks you off with her tentacle-tongue, the goo-girl's body temperature slowly equalizes, her tongue warming, and her body cooling to match your body heat. Her wobbling chest moves in time with your breaths, and her skin ripples at each of your heart beats, subtle mimicry synchronizing her form to yours. As you gradually relax, she gives you a second wink and unravels her prehensile tongue from your shaft, raising its thin, pointed tip to the crest of your bulb. She teasingly circles your urethra a few times, making you bite your lower lip, before sliding her tongue into the narrow cleft, pressing into your organ almost effortlessly. You marvel at how... right... it feels. There is no pain from the penetration, her gooey body sculpting the intruder to fit perfectly, just large enough to give you the sensation of a uniquely exciting pressure. Reflexively, your body tries to expel the snaking interloper, clenching rhythmically in trembling throbs that curl your fingers into quivering fists. At the sight of your pulsing erection, the girl lowers her head over your [$ desc('cock', biggestCockIndex())], and in one, long quaff, seals her mouth shut with a slurping gulp around your base. She stares at you, curiously, studying your expression as she bobs her head up and down in time to your quickening heart rate, syrupy clumps of the goo's hair falling over one of her eyes.

[if (hasBalls())]The lithe layer of ooze that creeps across your body wraps around your [balls], its silken touch like the caressing tips of dozens of fingers, nestling against your swollen testicles, cradling them to feel the rush of cum inflating your sac at the building suction of her mouth.  Even with your [armor] still on, it feels like she's licking your bulging pouch with her sylphlike hands.  The slime's gooey grip presses against your scrotum with steady strokes, rolling your overinflated balls in their pouch as if the silent girl were playing some mischievous game. You shake your head as your [balls] bloat fuller and fuller at the coy girl's sport.

[/if]Through the [$ fn("goo_girl_scene.gooColor2")] hue of her semi-transparent face, you can see your cock throbbing at the gurgling eddies of her oozing mouth and the lively tongue-fucking she's giving your slit. Her pace has quickened to the point where her lips and nose slap against your groin with every heartbeat, a [$ fn("goo_girl_scene.gooColor5")] blur that feeds blissful inches of ooze into your urethra, flesh parting like a pussy before her penetration.  The second skin of the goo-girl's creeping hands reach the junction between your ass cheeks, and you clench down as hard as you can, reluctant to let the spunky slime explore your body any deeper. The forceful girl will not be dissuaded, however, and her fingers grow thinner and thinner until one slides past your sealed sphincter like a key, inflating itself from within to open your ass to her curiosity. You moan as the oozing touch of her long, searching fingers edge their way past the plush, folded flesh of your anus, velvety walls parting as her hands swell to fit your bumpy nethers, first one finger, then another. She presses deeper until you feel what seems to be a fully formed hand snaking through your colon, up to the elbow, just as her devious tongue reaches the end of your urethra. Utterly penetrated, you are little more than putty in the hands and mouth of the goo-girl and the last of your resistance melts away.

She clenches her rippling body, mouth squeezing tighter than a fist and softer than a pussy on your sensitive organ. Your abdomen bulges outward as her gooey arm grows more solid inside your ass, filling you with a painless pressure that mirrors the straw-like tongue that you can see impatiently wriggling in your shaft. Her head ignites with the heat of anticipation and your muscles unclench, orgasm washing over you at last.[if (hasBalls())]  Your scrotum lurches with the force of your load, balls slapping against her cobalt chin as thick cum churns against the obstructing tongue plugging your release. Some chemical in her saliva seems to be reacting inside your [balls], the gurgling ejaculate multiplying, semen filling your pouch and bloating it before your eyes. The rubbing pressure on your prostate just worsens the condition and, for a moment, you fear your balls will swell too large for you to move!

[/if]Just in time, the thin tongue pistoning its way into your abdomen opens, the tube-like appendage mirroring the thirsty suckling of her [$ fn("goo_girl_scene.gooColor5")] mouth. Your body feels like it melts just a bit as your potent seed is greedily slurped up her tongue and bursts into her mouth with enough force to kick against the back of her maw, nearly blowing clear out of her head! Pumping her slimy fist inside your rear, the goo-girl milks your prostate for every drop of cum in your body.  [if ((cumQ() <= 500))]A ball of pearl fluid builds up in the girl's head, turning her curious eyes white for a moment before she makes an exaggerated swallowing motion, and the huge lump rolls down her throat, neck bulging outward as it drops into her belly, surrounding the gleaming ruby heart in a halo of ivory sperm.[else]The girl's expression goes from pleased triumph to mild panic when your orgasm shows no sign of flagging, load after load racing into her body. She quickly snakes her tongue out of your urethra and tries to pull off of your [$ desc('cock', biggestCockIndex())], but her arm is too deep in your ass, and she finds herself stuck! You rest your hands on the [$ fn("goo_girl_scene.gooColor4")] sludge of her goopy hair, fingers sinking into her slime as she tries to make room for your gushing, ivory torrent.  You clench your eyes in pleasure and surrender yourself to the feeling, your groin a font of creamy seed.  When you finally slow and open your eyes, you're a little surprised to find that the girl has become almost entirely white!  Her translucent skin retains a bit of the [$ todo("GooLocation")]'s [$ todo("monster.bodyColor")] hue, but top to bottom, the goo-girl's body swirls with your cum, leaving her with the fattened appearance of pale pregnancy.[/if]  Her arm slides out of your rump, and the goo-girl practically rolls into the [$ todo("GooLocation")], splashing into the depths lazily. It sure didn't feel like you lost that fight, you reflect while taking delicious swallows of cold air.[do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("vaginalFluids", "Ass")][do stat sens += 4][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.herm_lose_to_goo_gal"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:228"
todo: 1
---
You can't take anymore, and your hands fall at your sides as you sink to your knees. The goo-girl, sensing your surrender, happily claps her hands together in a wet, slapping motion and slides against you. Her soft, moist body squishes against yours as she runs her hands up and down your shoulders, fingers slipping under your [armor], sliding it off of you easily. The puddle of [$ fn("goo_girl_scene.gooColor2")] slime that makes up her lower torso laps at your [legs], warm muck sucking at your [skin] with eager splashes. From the amorphous blob, two long, slender legs emerge and wrap themselves around the small of your back as she drapes her arms around your neck, drawing you into an embrace that squeezes her gooey chest against yours, her breasts twin globes of seething heat. She smiles innocently, and her face shimmers as she stares into your eyes, drawing you tighter into her heat before leaning in and placing her [$ fn("goo_girl_scene.gooColor7")] lips against yours, kissing you with a curious, experimental hesitance at first that slowly becomes a gleeful pleasure, her wet tongue filling your mouth with the slimy girl's pulsing vibrations. You return her kiss, pressing your own tongue into her jelly-like throat, the squishy folds parting before your intrusion, happy pulses of warmth radiating from her quivering membrane.

When you break the kiss, a trail of [$ fn("goo_girl_scene.gooColor3")] goo still joining your lips to hers, you notice that she's slid her body entirely around yours, up to your neck! You struggle, but don't have the energy to fight against the slime's engulfing, gel-like form. Every inch of your bare flesh has the slight pressure of the girl's membrane against it, like too-tight clothes in a warm bathtub. You wriggle inside of her, and she blinks in surprise, her mouth narrowing to a cooing pucker. Her eyes light up, and she points a squishy hand at her mouth, her lips bulging a bit, filling with puffy goo. You shake your head, not understanding, until your body explains the meaning of her gesture. The supple suction of the girl's engulfing body gives way to the startling sensation of mouths, pressed against every sensitive inch of your flesh. The breath in your lungs catches in your throat as warm, wet, eager mouths wrap their yielding lips around your [clit] and [nipple], semi-solid tongues teasing and flicking the tender organs. Sucking heat swallows [$ (cockTotal() > 1 ? 'one of your cocks' : 'your cock')], stroking the shaft[if ((cockTotal() > 1))]s[/if] in rippling walls of needy slime. Coils of hot and cold run up and down your [$ desc('cock', biggestCockIndex())], as playful tongues part your labia and trace every petal-like fold of your [vag], filling you to your brim with gooey, thirsty ooze.

Dozens of mouths lick, suck, and nibble your flesh with the sweet pressure of the goo-girl's zest to explore your body, your building climax feeding her excitement, giving her body a feverish heat and sending rapid vibrations through the mouths and tongues that taste your inner recesses and coax your straining, pulsing length for the creamy ejaculate boiling in you. She cradles your body, twitching and helpless inside her, and gives you a playful bop on the nose before opening her smiling mouth as wide as she can. With a soundless giggle, she runs the tip of her tongue along the line of your jaw, up your cheek, and tickles the back of your earlobe. With a sweet little kiss on your lips, she contracts, squeezing down on your whole body as her face shifts into an intense expression of eye-clenched orgasm, silently moaning for you. It's too much, and your climax exhales in rapturous relief, the girl's body opening before the gushing expulsion of your protein-rich cum.[if ((biggestLactation() >= 2))]  The mouths sucking at your [allbreasts] ripple against your flesh until milk sprays from your mammaries, her body suckling the entirety of your lactate-heavy chest, cleavage to teat.[/if]  Your spurting ecstasy floods the girl's jelly body, coloring her [$ fn("goo_girl_scene.gooColor3")] body white as she drinks deeply, coaxing a few seconds of gasping spasms into long, seed-spewing minutes of climaxing euphoria.When you finally run dry, every muscle in your body aches with exhaustio,n and it feels like you haven't had anything to drink in months.  The slime slowly disentangles herself from your twitching form, ejecting you from the womb-like ardor of her squishy interior.  When she reforms her slender body, the goo-girl's belly bulges with your creamy load.  She gives you a beaming smile and pats her belly, sending ripples through her body with each wobbling slap.  The girl waves goodbye and slides back into the [$ todo("GooLocation")], giving you enough time to catch your breath and let your body recover.[do fx sexReward("vaginalFluids", "Dick")][do fx sexReward("vaginalFluids", "Vaginal")][do stat sens += 4][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.female_lose_to_goo_gal"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:250"
todo: 3
---
You sway, finding it difficult to maintain your balance. When you fall, your [butt] splashes wetly in the enveloping folds of the goo-girl's eager slime. You weakly hold your hand up to keep her back, but the wide-eyed victor disregards the gesture with playful disdain. She slithers against you, moist muck slurping at your flesh with a hungry heat. Her semi-solid hands take yours, pulling your arms apart to bare your chest. She cranes her dripping head around your shoulders, skillfully removing your [armor] with only her mouth. Your [chest] heave as the irrepressible heat of the slime sears your [nipple]s until beads of sweat well up on your [skin] and trickle down your curves, leaving a wet sheen over your body.

[if (hasVisiblePregnancy())]The goo-girl squishes her lurid [$ fn("goo_girl_scene.gooColor")] body against yours, yielding membrane rippling across your flesh in anticipation. She leans in, inches from your face, when her expression turns quizzical. She seems surprised by something and studies you carefully. Her head cranes to one side, as if listening to something. Her face lights up in cheerful glee, and she lowers her head to your belly, feeling the vibrations from within. By way of demonstration, she strokes her belly, and it bloats to a sloshing pudge, making her appear to be in a state of advanced pregnancy. Nodding vigorously, she points to her breast, and you notice that what you took for a single slime core, is actually two hearts pressed against one another! With happy bounces of excitement, she embraces you in a motherly hug.

[else]Shrugging, you gesture at yourself, unsure what she's trying to communicate to you. The goo-girl rolls her eyes and soundlessly sighs in exasperation. She grabs hold of you and runs her hands from your head to your hips, her body rippling as she does so, sculpting itself into a crude copy. She brings your attention to her belly and breasts, pointing to them as they swell and grow, nipples leaking [$ fn("goo_girl_scene.gooColor8")] goo-milk. Her stomach plumps further and further until she squeezes her whole body and a small, spherical blob tumbles from between her legs before being reabsorbed in her puddle. It's pretty obvious that the slime is telling you that you're pregnant.

Disparagingly, she pokes your [allbreasts] and shakes her head, an expression of disappointment on her face. She smiles and strokes your cheek, patting you comfortingly on the head with a dripping appendage. She quirks her head to the side, and her blank eyes light up in the excitement of inspiration. Grabbing the sides of her hair, she lifts two of the gooey hair clumps and sculpts them into tiny cow horns. With a focused determination, she bites down on her lower lip and balls her mitten-like hands into fists, inflating her chest larger and larger, until it begins to dwarf the rest of her body. Her arms stretch out, around the titanic chest and grab the back of your head, pulling your mouth against her wobbling breast. Pulling your lips apart, she seals your face around a shimmering nipple.

Tentatively, you take an experimental swallow, a thin trickle of [$ fn("goo_girl_scene.gooColor7")] gel rolling warmly down your throat. The taste is vaguely familiar, but you can't quite place it. Taking another gulp, you roll the milky goo around in your mouth, trying to identify the flavor, but it continues to elude you. For some reason, it seems very important to determine the maddening fluid, and you suck as hard as you can, steady streams of slimy cream filling your belly with a blossoming heat. When the goo-girl pulls you off, you're a little surprised to see that your breasts have grown! The liquid weight in your stomach seems to have expanded your chest. You tweak a [nipple] and find that milk gushes out, even at the slightest stimulation. You are lactating! Seemingly satisfied that your body is now fit to birth a child, the goo-girl nods her head, beaming.[do fx boostLactation(1)][/if][if (hasVisiblePregnancy())]The fluid woman squeezes her goopy breasts against yours, and the globes jiggle with their liquid weight. The [$ fn("goo_girl_scene.gooColor")] girl wriggles against you with an ecstatic expression, delighting in the quivering vibrations of your body. She presses her palms to your breasts, and the warm goo engulfs your [nipple] with a wet plop. She plays with your tits, rolling them in her hands while the slurping goop of her body sucks at your swollen mammaries. She bends down to pepper your pulsing tit-flesh with tiny, moist kisses that leave [$ fn("goo_girl_scene.gooColor")] lip prints on your [skin]. Rocking her body against yours, the girl's expression mimicks the helpless, agonized bliss of your face, her cheeks even flushing indigo to imitate your blush. She darts in and gives you a deep, full-bodied kiss of pregnant joy, and your [allbreasts] burst with creamy milk, even as your climax leaves your body as quivering as the goo-girl's. Feeding on your sexual release, she arches her back, and her hearts flicker wildly, her body losing some of its focus as it appears to melt under her orgasmic heat.

Thick trails of milk squirt into the slime's hands and down her arms, filling the girl's [$ fn("goo_girl_scene.gooColor")] body with your creamy milk.[if ((lactationQ() <= 1000))]  She drains you in no time, hands hungrily sucking for more in goopy kisses on your overtaxed nipples.[else][if ((lactationQ() <= 2000))]  She drinks gratefully, nursing you with her permeable body until the pout of her belly sloshes heavily with the pale ivory of your motherly bounty.[else]  You bite your lip and let go, torrents of rich, pearl fluid rushing through her arms and inflating the surprised girl before your eyes. The milk gushing into her fills the goo from base to breast, giving the once-[$ fn("goo_girl_scene.gooColor5")] girl an opalescent shine, her over-filled body bloated as if she were carrying triplets.[/if][/if]  She gives you a fond bop on the chin, and a loving stroke on your belly before sloshing back into the [$ todo("GooLocation")], her seething heat still clinging to your body like a lingering hug.[else]The goo-girl flashes a broad smile and tickles under your chin to get your attention. Apparently trying to communicate her intent, she puffs out her cheeks and pats her belly, jiggling her amorphous frame in the process. Next, she taps your nose and pats your belly, slapping your [skin] with a moist splat of her hand. Your expression remains blank, and she sighs soundlessly, turning cold in annoyance. The slime presses you on your back and lifts your [legs] into the air. In a splattering motion, the goo lets her lower half sink into the thick sludge of her feet until only her upper torso remains. Then, with impatient force, she descends on your [vag], her yielding breasts rolling across your lower body.

The girl's face finds your all-too-eager pussy swiftly enough, her tongue tracing every fleshy fold of your labia while the warming slime of her lips suck at the moisture of your rapidly lubricating slit. She pushes a little harder, forcing the oozing length of her tongue inside of you, its pulsing surface expanding and contracting, leaving you squirming and gasping, biting at one of your knuckles while the goo prods the limits of your womanhood. Seemingly satisfied, she screws her face into an expression of intense focus and slaps her head down, between your thighs. The delicate features of her nose and face press against your lower lips with an insistence that practically melts you before, shockingly, her head begins to squeeze into your [vag]!

You try to stop the girl's progress, frantically, wagging your legs and clenching your inner walls together, but your strength has left you and her [$ fn("goo_girl_scene.gooColor")] skin is much too slippery to gain ground against. A moment later, all thoughts of stopping the invading goo are lost to the waves of gushing heat pouring into your body as her neck feeds into your aching cunt, filling your uterus with the sentient slime. She braces her hands at the widening mouth of your sex before slipping those in as well, working her arms and shoulders into your now gaping body.  [if ((vaginalCapacity() <= 30))]She bottoms out quickly, filling every inch of your pussy with her squished form, wriggling inside of you happily, her membrane molding to your birth canals every crevasse.[else]More and more of her ooze thrusts into you, shivers of overstimulation tearing through your mind like fists through wet parchment. Your eyes roll aimlessly as the pressure makes it difficult to breathe. With a squelching slurp, the last of the girl's form is pulled inside your slavering pussy.[/if]  Your body is wildly distorted by the intruder, some aspect of her slimy coating anesthetizing your anticipated pain with tooth-grinding pleasure. You stroke your bloated form, thoughts turning to sweet daydreams of pregnancy, your body full of a pulsing, liquid life, dependent upon you and squirming with eager desire.

When the girl begins sliding back out, it's all you can do not to vocalize your disappointment with a feeble moan. Splashing in an expanding puddle, the girl gradually molds her features back into a humanoid shape, but you notice she's smaller than before. Touching your belly, you can feel a jiggling orb still inside of you. You nearly bite your tongue when the straggler presses up against your cervix and forces its way into your womb with wriggling suction. Your body clenches in orgasm, but the slime's fluid body works past your sphincter-tight barrier and distends your gut with its occupancy. You shake in the squirting throes of your climax, and the reduced woman rubs her cheek against your goo-slick breasts affectionately. Dimly, you notice that her heart-shaped core has been split right down the center, the other half, presumably, inside your body. With a wave goodbye, she plunges back into the [$ todo("GooLocation")], leaving you hot, wet, and pregnant- or what passes for pregnancy in asexual creatures.[if (!(canGetPregnant()))]  Everything she pumped into you runs back out after.  For some reason or another, it didn't take.[else][do fx knockUp("PREGNANCY_GOO_GIRL", "INCUBATION_GOO_GIRL", 1, 1)][/if][/if][do fx sexReward("vaginalFluids")][do stat sens += 4][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.goo_preg_vag_birth"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:305"
todo: 1
---
[do flag GOOGIRL_BIRTHS += 1]
There is a lurching in your belly that steals the breath from you. As seconds pass, the quivering kicks increase and you're forced to the ground as your womb feels like it's been set aflame by the heat pouring from your stowaway goo-girl. You pant and spread your labia with two fingers, the chill of your hands on your inflamed sex so sweet that you almost cum from the mere touch. Your cervix clenches involuntarily and you try to relax as much as possible, but the slime inside of you hardly needs the help. Squishing and slurping in gouts of syrupy fluid, she trickles from your uterus, sliding out of your tunnel in spurting gouts. You sigh and let her force her seething warmth from within you, the small puddle of ooze growing larger as it pools together. Finally, the small, red heart pops out of your tunnel and you allow yourself a big gulp of chill air to resuscitate your seared lungs.

The small [$ fn("goo_girl_scene.gooColor4")] sludge quivers, but seems unable to take a human shape. Extending pseudopods, it experimentally prods at your skin, trying to gets its bearings. You shiver as the goo slides over your flesh, poking you wetly from time to time. When it finds your breasts, the goo works up your mounds and slurps at your teats, milk filling the blob with a creamy tint that makes it larger and gives its membrane a firmer texture. It takes about ten minutes to flop its way across your entire body before sliding off of you and wriggling at your feet. It shifts again, but this time, manages to form a featureless head. Slowly, gradually, it adds more, morphing shoulders, arms, a waist, and even hips. Her body ripples and the blank slime morphs into a perfect miniature copy of you! It stares up at its mother with a happy expression before lurching away, toward the [if ((roll("goo_girl_scene.goo_preg_vag_birth#1:0", 3) == 0))]beach[else]lake[/if]. Even though you were just her incubator and template, you can't help but feel a little pride at your goo child entering the wild world with a fearless sense of exploration.[do stat lust += 50]

<<<SCENE>>>
---
id: "goo_girl_scene.beat_up_goo"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: [{"label": "Take Home", "goto": "@ext:niceGuysTakeLatexHome", "if": "((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))"}, {"label": "Leave Her", "goto": "@ext:leaveTheLatexGooGirl", "if": "((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))"}, {"label": "DickSex", "goto": "goo_girl_scene.goo_male_rape", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && ((todo(\"player.findCock(1, -1, 24, 'length')\") >= 0))"}, {"label": "BigDickSex", "goto": "goo_girl_scene.goo_too_big_rape", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && ((todo(\"player.findCock(1, 24, -1, 'length')\") >= 0))"}, {"label": "Herm Sex", "goto": "goo_girl_scene.victory_herm_sex", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && (isHerm())"}, {"label": "Vag Fuck", "goto": "goo_girl_scene.normal_female_rapes_a_goo_girl", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && (hasVagina())"}, {"label": "Exhib. Fuck", "goto": "goo_girl_scene.exhibitionism_goo_girl_victory_rape", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && ((hasVagina() && (flag.PC_FETISH >= 1)))"}, {"label": "Lay Eggs", "goto": "goo_girl_scene.lay_bee_eggs_in_goo", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && (canOvipositBee())"}, {"label": "Breastfeed", "goto": "goo_girl_scene.victory_rape_a_goo_gal_as_feeder", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && (perk.Feeder)"}, {"label": "SlimeMerge", "goto": "goo_girl_scene.slime_merge", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && (!(!(isGoo())))"}, {"label": "Valeria", "goto": "valeria_scene.valeria_and_goo_three_stuff", "if": "(((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && ((((player.armor == \"GOOARMR\") && !(todo(\"player.isButtPregnant()\"))) && !(isPregnant()))))"}, {"label": "Make Slave", "goto": "latex_girl.mean_goo_girl_recruitment", "if": "((((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33)))) && ((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && (flag.PC_KNOWS_ABOUT_BLACK_EGGS > 0)) && (player.cor >= 50)))) && (((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))))"}, {"label": "Leave", "goto": "@camp", "if": "((!((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))) && !(((gender() == 0) || (player.lust < 33))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:317"
todo: 8
---
[do flag GOOGIRL_CONSECUTIVE_LOSSES = 0][if ((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && ((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG))) && (player.cor < 50)))][do flag GOO_TFED_NICE = 1][do flag GOO_EYES = todo("monster.bodyColor")][if (item.SUCMILK)][do fx consumeItem("SUCMILK")][else][do fx consumeItem("P_S_MLK")][/if][if (item.BLACKEG)][do fx consumeItem("BLACKEG")][else][do fx consumeItem("L_BLKEG")][/if]The excitement of your scuffle proves too much for the goo-girl to keep up with, and she collapses into the slime of her lower torso, her skin wiggling as she struggles to maintain cohesion.  Her expression is one of disappointment, and she looks at you with big, hopeful eyes, reaching out a hand, as if to offer an apology for her overexuberance.

As you lean over the defeated goo-girl, trying to decide what to do with her, she suddenly surges forward, wrapping her goopy arms around you and pulling your face into her squishy tits.  You squirm as the goo-girl tries to give you a playful hug, apparently not quite finished with you yet, when your pack suddenly falls off!  You pull away in the confusion as your inventory clatters to the ground, but end up staring in surprise as the black egg you were carrying cracks right over the goo's head, pouring its latexy substance into her head even as your Succubi Milk pops open, spraying her [$ todo("monster.bodyColor")] exterior with creamy milk.  Your eyes widen slightly as the two substances, black and white, trickle into her absorbent body, eventually slithering toward the heart-shaped core of her being.

Abruptly, her motions stop as the two substances swirl around her core, sucked in like seed into a hungry whore's mouth.  As the egg and milk mix inside her, the girl's lips begin to darken, gradually turning opaque.  With a slosh of dismay, the goo-girl rises, spinning to face you.  Her lower lip is already a shining onyx, pouting and afraid.  She raises her arms before her face, watching with abject horror as they become covered in slowly growing black spots.  She starts to waver, and falls to the ground; her fingertips have solidified, becoming smooth solid things with clearly defined nails that dig fearfully into the shore.  Her breasts enlarge as the last of the milk swirls into her heart, pulling her facedown on the ground.

She wiggles but fails to rise, too encumbered by solidifying tits to move.  Her arms have congealed into smooth onyx up to the elbows by now, and her asscheeks are equally dark spheres of reflective material, just begging to be touched.  Below that, her pool is shrinking, pulling inward even as it becomes more opaque.  It divides in two, gradually twisting around itself until two shapely calves are visible, capped with a dainty pair of feet.  These solidify almost instantly - the transformation is accelerating!  Permeable membrane swiftly gives way to reflective, glossy latex all over her shuddering form, crafting the goo-girl into a visage of a bondage-slut's wet dream.  With her whole body changed from liquid to solid, the once-goo collapses into unconsciousness, black eyelids closing over her solid [$ todo("monster.bodyColor")] eyes.

Worried that you might have killed her, you dart forward to check her breathing.  Whew!  She's okay, just out like a lamp.  You hold the poor girl in your arms for a long moment, looking around for somewhere to put her, for someone to help you deal with... whatever's she's just done to herself.  It looks like you've got yourself a latex goo-girl... or a latex-girl... whatever.  Leaving her out here seems cruel, as she'd certainly be snatched up by some horrid monster...  She'd be safer back at your camp, though that might be committing to a more long-term project than you're ready for.[else]The excitement of your scuffle proves too much for the goo-girl to keep up with, and she collapses into the slime of her lower torso, her skin wiggling as she struggles to maintain cohesion. Her expression is one of disappointment, and she looks at you with big, hopeful eyes, reaching out a hand, as if to offer an apology for her over-exuberance.

[if (((gender() == 0) || (player.lust < 33)))]The goo-girl, while an unusual creature, seems unable to communicate and clearly has nothing of value.  Of no particular use in your quest, you shoo the dripping blob back to the shore. She seems disappointed at first, but bounces back quickly enough, spotting movement in the [$ todo("GooLocation")].  She splashes in and takes off at top speed, [$ fn("goo_girl_scene.gooColor9")] blur while you take your leave.[do goto @camp][else]With the goo-girl defeated, her unusual body is at your mercy.  What do you do?[if ((((player.armor == "GOOARMR") && !(todo("player.isButtPregnant()"))) && !(isPregnant())))]

Valeria's armored form seems to ebb towards the puddled goo-woman before you, almost eager to close the distance with her despite her pledge to protect you. [if ((flag.TIMES_VALERIA_GOO_THREESOMED == 0))]Do you offer a threesome with the girl to Valeria? It could get a little weird....[else]Do you offer a threesome with the girl to Valeria? She'll likely try flood with you with more sloshing, shuddering pleasure than your body can handle.[/if][/if][if ((((((flag.GOO_TFED_MEAN == 0) && (flag.GOO_TFED_NICE == 0)) && (flag.TIMES_FUCKED_NORMAL_GOOS >= 2)) && (flag.PC_KNOWS_ABOUT_BLACK_EGGS > 0)) && (player.cor >= 50)))][if ((flag.TIMES_THOUGHT_ABOUT_GOO_RECRUITMENT == 0))]

With this quivering lump of goo before you, a devilish idea comes to mind.  What would it take to make one of these aqueous sluts your willing slave?  ...Something to make them a little solid - perhaps one of those black eggs to make its skin a little more solid and restrainable?  Maybe a succubi milk to help make it a little more human-like, and the increased libido certainly couldn't hurt.[do flag TIMES_THOUGHT_ABOUT_GOO_RECRUITMENT += 1][else]

As you survey your victory, you remember the idea you had before - maybe if you drugged one of these things with a black egg and some succubi milk, you could make it your pet?[/if][if (((item.SUCMILK || item.P_S_MLK) && (item.BLACKEG || item.L_BLKEG)))]  Good thing you have those handy![/if][/if][/if][/if]

<<<SCENE>>>
---
id: "goo_girl_scene.goo_male_rape"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:389"
todo: 9
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The girl wriggles in place, staring hopefully at you from her oozing puddle, her arms folded under her chest, eagerly waiting for your next move. Your skin still prickles from the lingering heat of her touch, impatient desire bubbling in your chest. You descend on the girl, and she proudly puffs out her breast, presenting herself to you.

Dropping to the goo-girl's level, you roughly grab her pulsing breasts, fingers sinking an inch into the slime before her surface tension gives you something to grip. Her membrane squishes between your fingers with lewd squelches as you squeeze harder, rolling the [$ fn("goo_girl_scene.gooColor")] orbs in your palms, her [$ fn("goo_girl_scene.gooColor2")] nipples bulging outward the harder you press. She noiselessly coos at your stimulation and shivers of delight ripple through her body. Stroking your body with soft hands, the goo-girl leaves [$ fn("goo_girl_scene.gooColor9")] film of warm slime across your [armor] that quickly leaves you too hot to stay clothed. You strip, and the buxom slime flashes a happy smile of victory.

Noticing your hardening length, the goo-girl claps her hands in gushing pleasure and gently pushes you back onto your [butt]. Rubbing her moist cheek against yours, she slides down your [chest] and perches over your groin. Slowly, she moves back and forth, stroking your shaft with the perky wetness of her stiff nipples. She hovers over your manhood for a moment before dropping down, her sloping cleavage stroking your cock between her slimy pillows with a slurping squelch. Pressing her balled-up fists to either side, she squeezes your [$ desc('cock', todo("player.findCock(1, -1, 24, 'length')"))] between her breasts and begins to slowly pump your stiffening organ. The natural lubrication of her gooey skin makes the tit-fuck pleasantly slick, softness sucking your flesh with wet gulps as she rolls from base to tip, your cockhead popping between her cleavage at a brisk pace, cooled by the air for only a moment before it is swallowed once more by the seething heat of her chest. Through her transparent skin, you can see your [$ desc('cock', todo("player.findCock(1, -1, 24, 'length')"))] being massaged by the gooey embrace of her tits. Your body trembles to the precipice of an orgasm, muscle spasms and a shortness of breath makes each pump of your slime-oiled hardness more exquisite than the last, as if the girl's murky breasts were pulling the air from your lungs.

As sweet as the oily crevasse of her chest is, you have a more pressing need. Grabbing the girl's shoulders, you push her back, your cock popping free of the slime's wobbling chest with a moist smack. She tilts her head, not understanding, and you look down, dismayed to find that she's sunk into her pooling lower body up to her hips, the pussy you so desperately need gone, just like that. Your engorged dick pulses in the open air and, in desperation, you lunge at the closest gooey protrusion. Pressing your cockhead to the girl's large, bobbing nipple, you thrust forward.

A burst of icy bliss arcs through your limbs as your [$ desc('cock', todo("player.findCock(1, -1, 24, 'length')"))] penetrates the girl's membrane, her nipple begrudgingly opening to your intrusion like a virginal cunt. The slime soundlessly gasps and clasps her hands to her mouth in surprise. You grit your teeth at the sucking pressure of her body clenching down on your prick, trying to force you out, but the resistance just makes your thrusts all the sweeter. You buck against her chest, fucking her nipple and breast with everything you've got until, through the [$ fn("goo_girl_scene.gooColor")] hue of her transparent skin, you can see your cock bumping against the small red core of her heart.

The stimulation of the assault is too much, and you let loose, spraying a pale torrent of seed against her nucleus. The girl's face transforms from utter confusion to mindless ecstasy in a heartbeat as your cum buffets her crimson center.  Her body gushes around you in orgasmic rapture and, with a rumbling shudder, her small, red heart is expelled violently from her shell, arcing through the air and splashing a hundred yards away, in the [$ todo("GooLocation")]. The girl, fucked heartless, continues writhing in the throes of her climax, wrapping you in a blazing embrace and slathering you with sticky kisses.

You dump the rest of your load in the hollow girl and try to pull away, but she clings to you, desperately. Lacking a brain, all that's left of the girl appears to be her final impulse to fuck and suck endlessly. You indulge her again and again, but before long it's clear she's not stopping. Thankfully, after nearly an hour of her exhausting play, she finally looses consistency and collapses into a slimy puddle of muck, now more white than [$ fn("goo_girl_scene.gooColor")]. She slides into the [$ todo("GooLocation")], returning to whatever liquid state she came from. You take a dip yourself, to clean the lingering ooze on your body and slake your dehydration.[if ((player.cor >= 85))]

As you're leaving, you happen to glance back at the [$ todo("GooLocation")] and notice something strange; the sludge left by the melting shell of the goo-girl is quivering with renewed life! The swirling opalescence of your corrupt seed is clearly visible through her membrane, her [$ fn("goo_girl_scene.gooColor11")] slowly bleeding into a pale emerald hue. Your eyes widen as the muck regains solidity, first a head and then shoulders slowly rising from the puddle. The empty girl regains her shape, but the rippling within her does not stop. Gradually, her breasts shrink, flattening against her chest while a viridian phallus rises from between her legs.  Your cum floats down her torso and inflates a pair of jiggling, slimy balls.  The potency of your semen has reanimated the goo-girl, it seems, but has transformed her into an instinctual, mindless ooze. She - now he - stares vacantly at you, the slick, green cock at his base stiffening, before he plunges into the [$ todo("GooLocation")]. You'll have to check on your new son one of these days.[/if][if ((((((roll("goo_girl_scene.goo_male_rape#5:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.goo_too_big_rape"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:414"
todo: 6
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The girl wriggles in place, staring hopefully at you from her oozing puddle, her arms folded under her chest, eagerly waiting for your next move. Your skin still prickles from the lingering heat of her touch, impatient desire bubbling in your chest. You descend on the girl, and she proudly puffs out her breast, presenting herself to you.

You hook your hands under her arms and haul the girl upwards, legs forming as her amorphous puddle shrinks and pools together into blobby limbs. She wobbles, finding it difficult to stand on two feet, and wraps her arms around your neck to steady herself. Squishing her body against yours, the goo-girl's [$ fn("goo_girl_scene.gooColor4")] slime leaks under your [armor], warm moisture lapping at your skin. Your shaft begins to stiffen under her boiling, wet hug, and you peel off your clothes to let your mammoth girth stand free. Turning the girl around in your arms, you slap your burgeoning cock between her jiggling ass cheeks and haul her hands back, gripping the delicate, murky [$ fn("goo_girl_scene.gooColor")] fingers in one palm. With your other hand, you press down on the back of her head, bending the girl at a right angle. The slime shimmers and eyes open up in the back of her head, trying to figure out what you're doing.

You rub your [$ desc('cock', todo("player.findCock(1, 24, -1, 'length')"))] between the girl's cheeks, drinking in the warmth of her body. She totters forward, almost falling, and clenches her ass around your length, gurgling rump sealing with a tickling gush as easily as if she'd extended a hand to steady herself. The clutching pressure makes you gasp in surprise, and you jerk her arms back further, fingers sinking another inch into her skin. The girl inflates her tight, rippling ass for a better grip, but you've had enough foreplay. Sliding back, you line up your tip at the junction of her legs only to find that she has but a single hole! The goo's dim understanding of reproduction and waste removal notwithstanding, it oozes with a translucent fluid that sends chilling shivers of pleasure through you, cooling the blazing heat of her wriggling [$ fn("goo_girl_scene.gooColor2")] body.

With a forceful thrust, you push into the girl's drooling hole and are disappointed when you bottom out after a mere three inches. Clearly, she has entirely the wrong idea of sufficient depth. Giving her arms a jerk, you pump into her harder, pounding her recess until the slimy, sucking walls give before the pressure of your insistent member. She curls her mouth into a surprised O and molds her tunnel deeper, allowing you to feed more of your twitching fuck-pole into her. Eight, then ten, then twelve inches slap into the girl, your manhood visibly bisecting the goo as you slam past her rolling ass and squishy hips, into her belly. By the time twenty inches of your [$ desc('cock', todo("player.findCock(1, 24, -1, 'length')"))] are inside her, your tip is just about level with her chest, breasts wobbling heavily as you impale the girl on your straining flesh-rod.

As your tip nears the girl's red core, she begins to squirm, your ceaseless pounding exciting her vibration-sensitive membrane. Her heart-shaped nucleus retreats into her head, making room for your seemingly endless cock. Finally, at twenty-three inches, it seems you've reached the end of her stretchy capabilities, her inner walls pulled so tightly around your colossal prick that every pulse of blood through your [$ desc('cock', todo("player.findCock(1, 24, -1, 'length')"))] sends ripples through her body. You take a moment to bask in the heavenly fullness of the gooey onahole, her liquid mass suckling at your skin, pulsing with the eager need for your sweet protein.

But, if she was going to get fucked how she wanted, you reason, she should've put up a better fight in your little scuffle. Releasing her arms, you grab the goo-girl's pliable hips and fall backward, landing on your [butt] and dragging her with you. She flails her arms as the inflated globes of her ass squelch against your lap, penetrating the integrity of her inner passage as you slam the rest of the way up her throat. The girl opens her mouth in shock just as your tip emerges from her neck, pushing her jaw down and pulling her lips in a tight circle around your twitching glans. The girl's sultry body clenches down, trying to reseal the hole you've fucked all the way through her, giving you the final tension you need to climax.

Your orgasm bursts from your loins, thick loads pumping in bloated bulges up her squirming body and erupting from your corona in an ivory shower that splatters in wet ropes across the girl's stuffed face, her wobbling tits, and all along her translucent [$ fn("goo_girl_scene.gooColor5")] body. Like an unwilling cum hose, the girl wriggles, unable to disentangle herself from the flagpole of your [$ desc('cock', todo("player.findCock(1, 24, -1, 'length')"))]. She settles with gathering your slippery, pearl seed with her hands, stuffing the nutrient-rich jizz into her belly button, which expands to slurp up the spunk like a second mouth. When the last of your climax is spent, you unsteadily regain your feet and slide the slime off your titanic shaft, her interior resealing with a gurgling plop. She rubs her stretched jaw and shoots you a look of playful annoyance before patting the milk-like bloat of her belly. She flashes a grin and slithers back into the [$ todo("GooLocation")].

If only all of Mareth's denizens were so accommodating, you muse, as you gather your things and depart.[if ((((((roll("goo_girl_scene.goo_too_big_rape#2:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.victory_herm_sex"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:439"
todo: 7
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The goo-girl relents, her body sloshing into the puddle at her feet. Apparently convinced you want to explore her body, she composes her face into a willing smile and raises her arms at her sides, baring her [$ fn("goo_girl_scene.gooColor8")] torso for inspection. The slime's chest juts out in perfect hemispheres, untouched by gravity and topped with puffy, [$ fn("goo_girl_scene.gooColor4")] nipples that steadily drip a gooey imitation of milk. Her waist is whip-thin but broadens at her hips to accommodate her smooth, shiny rump, which she wiggles happily. Her hourglass figure would be life-threatening on any solid organism, but on the goo-girl, it merely appears she's been molded by someone with a dim grasp of anatomy.  Apparently, if slimes can't touch an organ, they don't consider it terribly important.

Reaching out, you take hold of her breasts, the gelatinous orbs jiggling at your touch. Her slick membrane is strangely warm, curtains of heat playing across her skin in an attempt to speak a language you don't understand. You communicate in your own way by giving the girl a slap across her tits, the fluid mammaries rippling from the impact. Her mouth curls into a little 'o' of shocked pleasure, and she nods in encouragement. Giving her another open-palmed smack, you notice that her breasts begin to enlarge, providing more surface area for you to strike. The slime seems to be getting off on the spanking, so you slap her again and again, [$ fn("goo_girl_scene.gooColor")] jelly quivering in [$ fn("goo_girl_scene.gooColor5")] tidal waves, her bloating chest swallowing her belly and waist as it inflates under your stimulation. Her body heaves in imitation of orgasmic panting, and her arms sink into her oceanic bosom, squeezing the shimmering pillows together for you.

Quickly stripping, you let your [cocks] slap against her turbulent membrane, the warm muck gurgling wetly at your turgid stiffness. Sinking your fingers into the girl's yielding breasts, you push forward, pulsing flesh sliding into the [$ fn("goo_girl_scene.gooColor2")] depths of her expanded cleavage. The goo-girl's chest sucks eagerly at you, pliant slime drooling warm [$ fn("goo_girl_scene.gooColor5")] beads of unnecessary lubrication as you pick up your pace. Staring at your [cocks] moving in and out of the girl's chest through her transparent skin, you are surprised to see her body shifting further under your pounding. A vertical slit opens between her breasts, and her membrane quickly folds itself in delicate petals around the edges. Your next thrust pushes into the new cavity, and the organic texture confirms your suspicion: she's created a vagina between her breasts for you to fuck!

Slowing yourself to enjoy the experience, you note that she seems to have made her new cunny too tight - every inch you push in displaces her mass, forming a bulge beneath her abdomen. Without even pausing, you lower yourself to sit atop the girl's lap and jam your [$ desc('cock', biggestCockIndex())]  into her narrow tunnel. The bulge rises into your dripping pussy, her moist shaft conforming to your inner walls for a moment before stiffening into a replica of your own dick.  [do fx cuntChange(biggestCockArea(), true, false, true)]Every time you withdraw from the squirming slime, she pulls out of you and every time you slam back in, your pussy fills with the aching delight of the gooey copy-cock. Through the girl's mimicking body, you've found a way to fuck yourself by proxy! The thought fuels your pace as you accelerate to a fevered pitch. Slamming the [$ fn("goo_girl_scene.gooColor5")] mirror of your [$ desc('cock', biggestCockIndex())] into your sloppy cunt, you ride yourself with reckless abandon.  The force of your fucking is too much for the goo-girl, and she silently cries out in ecstatic bliss before the pulsing scarlet heart in her chest is violently ejected from her body, splashing a hundred yards away in the [$ todo("GooLocation")]'s depths. With no core, the empty girl's face becomes wanton, little more than a lusty slut unable to sate her need to fuck, her tongue dangling out of the side of her mouth.

Before long, you find yourself mimicking the heartless whore, eyes lidded heavily and mouth agape at the doubled sensations of the hard fucking you're giving yourself. You know your body's sensitive weaknesses too well, it seems, and you're unable to hold out for very long. The slime-duplicate cock that strokes every delicate inch of your drooling pussy blends into the slippery cunt between the goo's breasts, tightening in pulsing rings of lubricated, velvet muscle. When you cum, both organs twitch in orgasmic spree, the feeling of filling and being filled scrambling your mind with sensory overload. Thick globs of cum splurt into the slime girl's body, pushing equally huge bubbles of seething hot muck into your clenched lower lips, splooshing gunk plopping against your cervix and sloshing together into one gurgling blob of slime-ejaculate. Wrapping her arms around you in a big, cheerful hug, the mindless shell keeps you pinned down until your cunt aches and your dick begins to stiffen again. Before a second round, however, the goo loses her consistency, the lack of a nucleus melting her wobbling form into a seed-saturated sludge that wiggles back toward the water's edge. You rise, panting hotly, deciding it's time to move on.[if ((player.cor >= 85))]

As you're leaving, you happen to glance back at the [$ todo("GooLocation")] and notice something strange; the sludge left by the melting shell of the goo-girl is quivering with renewed life! The swirling opalescence of your corrupt seed is clearly visible through her membrane, her [$ fn("goo_girl_scene.gooColor11")] slowly bleeding into a pale emerald hue. Your eyes widen as the muck regains solidity, first a head and then shoulders slowly rising from the puddle. The empty girl regains her shape, but the rippling within her does not stop. Gradually, her breasts shrink, flattening against her chest while a viridian phallus rises from between her legs.  Your cum floats down her torso and inflates a pair of jiggling, slimy balls.  The potency of your semen has reanimated the goo-girl, it seems, but has transformed her into an instinctual, mindless ooze. She - now he - stares vacantly at you, the slick, green cock at his base stiffening, before he plunges into the [$ todo("GooLocation")]. You'll have to check on your new son one of these days.[/if][if ((((((roll("goo_girl_scene.victory_herm_sex#3:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.victory_rape_a_goo_gal_as_feeder"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:466"
todo: 5
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The slimy girl wobbles back and forth, curiously eyeing you with her mouth turned up in an expectant smile. Her expression slowly widens into one of alarm, as your breath comes in quickened gasps. The need is building in your chest, setting your nipples aflame with the pressure within your breasts. Reading the blossoming heat from your body, the goo-girl seems to guess your intent, and the playful petulance gives way to a wary caution. She shakes her head, puffing her cheeks and patting her belly as if to say 'no, thank you, I am full.' A lop-sided grin creeps up the side of your face, a trickle of drool sliding out the corner of your mouth. She thinks she's got a choice in the matter, you muse. How cute. Advancing on the girl, you gently stroke her [$ fn("goo_girl_scene.gooColor4")] cheek with the back of your hand, her fluid membrane slick and warm on your skin. Yes, she'll do quite nicely.

Stripping your [armor] to the waist, you settle on your ass, guiding the slime to a sitting position in front of you, her gaze darting back and forth, debating if she still has a chance to run. Before she can weigh the option any further, you seize her head with both hands and brace your thumbs on either side of her jaw. With a bit of pressure, her gelatinous head squishes between your fingers, mouth opening under the force of your grip while her eyes fill with silent panic. Your chest heaves in the open air, the heat of the goo-girl's muck feeding into the furnace your thumping heart has made of your flesh. Unbidden, pale cream bubbles along the sensitive surface of your nipples, beading like sweat on your skin. You pull the girl's head against your leaking mammary, guiding her [$ fn("goo_girl_scene.gooColor4")] lips into a suckling seal around your areola, squelching slime lapping at your trembling mound. A pressure builds just beyond your ribs, and you grit your teeth, clenching your eyes shut as you push past the resistance, squeezing your thighs together. With a sweet, trembling wave of blissful release, your breast gushes into the girl's mouth, a torrent released from the swollen bounty of your heavy peak. Your fingers dig into the girl's head as you press her pliant softness into the yielding swell of your [allbreasts]. The girl sucks gently, but every licking ripple of the slime's molded mouth excites your tingling breast with the familiar, surging sensations that creeps into your mind, clawing out all rational thought and leaving behind only the primal need to nurse.

The slime swallows, creamy milk floating down her neck and into her belly as she pops her lips off of your breast. "*Not enough,*" you pant, mouth twisting into a snarl. Sliding your thumbs from her jaw to her mouth, you hook your digits into the sides of her lips and pull outward, stretching her mouth wider and wider. Thrusting your chest forward, almost violently, you press your breasts together, between the sides of your arms, rubbing your nipples against each other. Jamming them into her stretched mouth, you begin jerking her head back and forth, fucking her face with your nipples. She gasps, and the action seals her mouth as tight as a pussy around your intruding peaks, [allbreasts] squirting increasing loads with every thrust. On some level, you delight in the knowledge that the girl doesn't need to breathe as you have no desire to relent your milk-heavy assault, orbs throbbing with every pink-tipped smack against her [$ fn("goo_girl_scene.gooColor5")] face. After a few minutes of your pounding, she's given up struggling against you, rounded eyes relenting to a vacant expression as you use her head as a slimy milking machine.

Again and again, you fill her cheeks with your glistening warmth, and it's all she can do to swallow as quickly as possible, her throat bulging with the alabaster loads rolling into her over-full belly. Overwhelmed, the goo-girl's ruby heart rolls helplessly in the fattening slime's body, unable to digest the sheer volume of lactate you're pumping into her. Running out of places to store it, the girl's own breasts begin to inflate, her [$ fn("goo_girl_scene.gooColor2")] nipples leaking in bubbling rivulets to mirror your own aching mounds. She cycles through cup-sizes faster than you can list them, the burgeoning promise of her curved bounty weighing her down until her chest bounces against the puddle of her feet with every jiggling gulp. The [$ fn("goo_girl_scene.gooColor8")] hair sliding across your fingers begins to writhe and twist, gooey strands merging and rising to the sides of her head forming two little horns on either side of her head, her body morphing into a shape more appropriate for the sloshing udders her chest has become under the suckling you're forcing on the girl. You've fed her so much that she's become a milk cow, you realize with a shuddering pleasure that touches the addiction center of your brain so intensely that you feel yourself creaming in a sequence of full-body contractions, muscles clenching with shivering rapture. It's just so right, you muse, panting through the coiling suffocation of your orgasm, to awaken in others the NEED to be fed. How sweet to nurse and to be used! And how much sweeter to teach others the mind-erasing desire to be little more than a beast, addicted to the lust of being milked!  [if (hasVagina())]Even without stimulation, your clit practically vibrates under your climax, squeezing your body to its limits until everything fades into a pearl haze, and you lose yourself to the euphoria.

[else][if (hasCock())][if (hasVagina())]Even without stimulation, your cock practically vibrates under your climax, squeezing your body to its limits until everything fades into a pearl haze, and you lose yourself to the euphoria.

[else][if (hasVagina())]Even without stimulation, your tingling anus practically vibrates under your climax, squeezing to its limits until everything fades into a pearl haze, and you lose yourself to the euphoria.

[/if][/if][/if][/if]When you regain consciousness, your breasts finally feel empty, milked dry by your rough treatment of the goo-girl. Shaking your head, you look for a sign of the girl and spot something a short distance off in the [$ todo("GooLocation")]. You almost don't recognize her at first, until you notice the tiny, jiggling horns poking out of the sides of her head. The cow-slime has apparently captured a shark girl and an anemone, her pale [$ fn("goo_girl_scene.gooColor")] membrane wrapping around their bodies like giant fists. She's holding them to each giant breast, kneading their faces against her quivering membrane as her periwinkle nipples gush with your milk, soaking their heads and filling their senses with your addictive fragrance. In short order, they wrap their mouths around the [$ fn("goo_girl_scene.gooColor5")] faucets and begin to drink deeply, the cow-goo's face a silent mirror of your previous climax. Two more girls being taught the joys of lactation, you murmur, touching yourself with a gleeful shudder. Forcing yourself to master the desire to keep watching, you clean yourself up and head out, pleased gurgles fading into the distance.[if ((((((roll("goo_girl_scene.victory_rape_a_goo_gal_as_feeder#1:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids")][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.exhibitionism_goo_girl_victory_rape"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:491"
todo: 8
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The slimy girl wobbles back and forth, curiously eyeing you with her mouth turned up in an expectant smile. Glancing around, you notice that your little scuffle with the slime has attracted several onlookers! From deeper in the [$ todo("GooLocation")], a grey-tinted shark girl and violet-colored anemone seem to be watching you with mild interest while on the shore a robed man has interrupted his secretive journey to eye the two of you warily. Further away, a small minotaur stands, surprisingly far from the mountains, sniffing the air and taking his measure of potential mates. The variety of eyes upon your body brings a cold sweat to your brow, and you bite your lower lip with a ragged suck of air between your teeth. Fists clenched, you bow your head as your pulse quickens. With trembling hands, you reach up and loosen your [armor] with deliberate slowness, stripping them from your form until you stand, bare skin exposed to all five viewers. With a nervous smile, you move closer to the goo-girl. Every step you take is followed so carefully by your watchers that it sends a thrill of excitement to your gut that ignites your loins with a steady dripping between your thighs. The slime girl purses her lips at your advance before seeming to notice the figures watching the two of you with a delighted clap of her mitt-like hands.

You close the distance with the [$ fn("goo_girl_scene.gooColor8")] girl and she rises up out of her puddle to meet you shoulder to shoulder, wrapping her slimy arms around your waist with an eager grope. You blush at the warm contact and can almost hear the intake of breath from your audience when you press your [allbreasts] into your partner's, flesh and membrane squishing against each other and gooshing out at the sides, as your stiff nipples rub against her slippery peaks. The goo's mouth opens in a silent moan, and her wobbly membrane begins dripping thick beads of [$ fn("goo_girl_scene.gooColor2")]. The goo rubs against you in a steady, circular motion, her hands tracing the small of your back and up along your spine, her slippery slickness covering your skin in a [$ fn("goo_girl_scene.gooColor4")] film so thin and shimmering that it looks almost as though she is oiling your body with a [$ fn("goo_girl_scene.gooColor6")] lacquer. In your lust-filled mind, it is as if the gazes on your exposed form are filling your flesh with the heat of their desire until you realize that your body temperature actually is increasing with each passing second. The goo-girl's oil seems to retain the slime's rippling warmth, and it caresses your torso with her playful glee, infectious giddiness adding fuel to the fetish worming its way through your brain. You guide your hands over your hips and across your [skin], spreading the glistening oil over you with a faint squeak of pleasure that just barely carries into the ears of your watchers. The shark girl's teeth gnash the open air, the water between her legs churning, while the anemone's wavy hair tendrils rub against one another in impatience. The robed man hasn't budged, but the minotaur's loin cloth has been pushed aside by his stiffening erection, the flaring head pulsing higher and higher with each trembling gasp that sighs from your chest.

Your hands find the goo-girl's, and your fingers entwine around the girl's oozing digits, palms pressed together hard enough to send ripples down her arms. You lean forward and lick the side of her face, surprised to find that, despite the girl's heat, she tastes cold and sweet, like [$ fn("goo_girl_scene.gooColor10")] washed in a mountain stream. She kisses your cheek, leaving a [$ fn("goo_girl_scene.gooColor5")] lip-print on your skin before moving to your mouth. Tilting your head, you lean into her and lock your lips against her pliant mouth, sharing body heat with the slime as you slide your tongue into her gooey maw, the crimson organ vibrant inside her translucent head. Forming a tongue of her own, she wraps the moist duplicate around the original, coiling around your sensitive muscle, exciting your taste buds with a feast of milky flavors. You cast a quick glance at your watchers, and a wave of gratification washes through you as you see the anemone stroking a phallus between her tendril-like legs under the [$ todo("GooLocation")]'s surface. The human's hands have disappeared inside his robe, but you can practically feel him touching himself to the sight of your heated embrace. The minotaur now stands at full mast, and his face is flushing with the precursors to a rutting passion. Time to up the ante.

Freeing a hand from the slime, you reach across her jiggling butt and slide your middle finger down between her [$ fn("goo_girl_scene.gooColor4")] cheeks, locating the juncture of her wobbling legs. Stroking a spiraling circle around her pert rump, you push her abdomen against yours. The steady trickle of fluid from your [vag] has increased to an eager flow at the unabashed lust you're inspiring in those around you. Pulling your drooling cunny against the goo-girl's lubrication-beaded lips, you grind into her, fingers flickering between the two of you. She trembles against you, deepening the kiss, her tongue seeking the wetness of your moaning maw, stroking the panting inner walls of your mouth. Once your fingers have been sufficiently soaked by a mixture of your own girl-cum and your partner's goo-oil, you bundle your fingers into a narrow point. Your fingers rub gingerly at her sucking pussy, the moist girl's sex hot on your hand. Turning your bodies in a slow circle to make sure all your viewers get a good look, you slowly slide your hand into the goo-girl's opening, making the slime throw her head back in euphoric rapture. Pulling her hand down with your unoccupied arm, you roll your hips against her slick mitt, communicating your desire wordlessly. She takes the hint immediately, arm stretching around your [butt] and up to your slavering cunt, the [$ fn("goo_girl_scene.gooColor5")] tendril penetrating you with exaggerated force, slime splashing across your lower body as she drives her hot goo into you.

You cry out with a swooning note of exhilaration so crystal clear that it carries across the [$ todo("GooLocation")] like a chime, the force of your paradise reaching into the minds of your watchers and filling their eyes with images of running their hands all over your body, thrusting against you and using your willing flesh for every perverted desire they can dream up. You scream another inflaming moan of entranced delight, the fervor in your watchers boiling to a crescendo. When the shark girl jills herself to a trembling orgasm, it's as if you can feel her rough skin frantically rubbing against your sensitive clit. The anemone's climax spurts shimmering clouds of seed into the [$ todo("GooLocation")], filling the azure water around her with murky pools of jizz that you can somehow taste in your mouth, rolling down your throat in drug-like bubbles of rainbow ooze. The robed man sheds his vestments in time to free his member as it shoots a thick arc of rope-like cum into the air, and you could swear you feel the warm slap of his seed splashing against your face and on your tits even though he's still dozens of yards away.  The minotaur is frantically jerking at his leg-thick shaft, unable to achieve release, but the goo-girl's ramming tendril feels just like the bull-man's engorged cock. In your fantasy world, he is drilling your cunt as hard as he can, using you like a breeding slave, his rut giving his thrusts enough force to bruise your tender form in his rush to fill your fertile womb with big, strong minotaur children.

Your orgasms are as loud as you can make them, screaming, cursing, and praying in consecutive breaths until you're hoarse, and your body is sore with exhaustion. The goo-girl looks just as drained from the performance, cradling you in her gooey body as much as resting against yours. The effect of your show has left your viewers wanting more, it seems, as they've partnered off. The anemone has entwined the shark girl and is giving her enough to keep the vicious female snarling in ecstatic throes as the two churn the water to thick foam. The stray minotaur has taken the man from behind and, despite its formidable size, has pulled his victim to the very hilt of its member, swollen balls slapping against his legs while the stuffed man jerks himself off again, lost in some private memory of your display. You give the goo-girl a kiss on her [$ fn("goo_girl_scene.gooColor7")]-flavored face as thanks for the wonderful time, and she musses your hair playfully. You give them a final show as you slowly put your [armor] back on, gradually covering up your oil-slick skin before leaving the monsters to their own sport.[if ((((((roll("goo_girl_scene.exhibitionism_goo_girl_victory_rape#4:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids")][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.normal_female_rapes_a_goo_girl"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:512"
todo: 7
---
[do flag TIMES_FUCKED_NORMAL_GOOS += 1]The slimy girl wobbles back and forth, curiously eyeing you with her mouth turned up in an expectant smile. You don't doubt that she'd enjoy playing with your body given half a chance, but your victory in the scuffle has given you a rare opportunity to try out something that been lurking in the back of your head for a while. With a devious smile, you remove your [armor] until your bare flesh shivers at the cool wind blowing over the surface of the [$ todo("GooLocation")]. You hook a beckoning finger to the goo-girl, and she shrugs, a willing grin on her face. Splashing toward you, the girl's puddle laps at your [feet], [$ fn("goo_girl_scene.gooColor2")] muck lapping around you until you hold a palm up to stop her. Reaching down, you wrap your hands under her arms and haul her upward, plump legs forming under her waist as she grows taller and taller until you're eye to eye with the slime. Placing your fingers on her hips, you turn the girl around until her jiggling butt is pressed against your [hips], warm goop wobbling with your every movement. Taking a deep breath, you shake out your shoulders and swallow. Here goes nothing.

With your hands wrapped around the goo-girl's waist, you take a step forward. The pliant ooze of the girl's body squelches at the pressure of your legs straining against her membrane, spilling out to the side of her hips, and she perks her head up, unfamiliar with what you're trying to do. You push harder, keeping her in place as you move against her, more forcefully this time. Her body squeaks with the slapping pressure against her yielding form, and she furrows her brow, pointing at her mouth and between her legs. You just smile and pull her against you harder and harder, her expression becoming pinched with the force of your attempt to move through her. Finally, her mouth gapes in discomfort, and her membrane parts, gooey legs becoming permeable and squishing around [legs], engulfing your lower body in her [$ fn("goo_girl_scene.gooColor4")] slime. Your [vag] sinks into the muck of the girl's body, and her heat washes over you in a wonderful embrace of fluid tightness that caresses as much as it gurgles across your sensitive flesh. Wet and soft, the inside of the girl's gelatinous form sculpts itself around yours like a slimy mold. As delightful as the moist embrace is for you, it seems to be getting the goo off even more, the rest of her membrane trembling, unable to maintain firmness in the assault of your invading body. You easily push your arms into her shoulders and down the dripping shafts of her [$ fn("goo_girl_scene.gooColor8")] limbs, fingers siding into hers like moist gloves of gelatin.  Your [allbreasts] goosh against her back and the tiny red heart in her chest retreats into her head as your orbs sink into the translucent girl's sapphire torso and rest within her wobbling breasts, her tits cupping your flush mounds like huge, warm mouths, her [$ fn("goo_girl_scene.gooColor5")] nipples tweaking yours ever so slightly as they pop into the pert nubs. You take another deep breath and release it, savoring the sensation as her back slowly closes up around your shoulder blades, sealing you to the neck in the goo-girl's body.

The sensations are so strange all over your body that it is overwhelming at first. You have to steady your breathing to keep the heat and tightness from subsuming your mind, so you take inventory of your body, focusing the cresting ecstasy of complete immersion down to more manageable chunks. The slime embracing your [clit] vibrates ever so slightly, teasing you so lightly that it's maddening, your fingers twitching with the desire to rub yourself more vigorously. The goo around your pussy and ass is less coy, pressing inward with every heartbeat, penetrating you by inches as the bunch at your feet rolls upward to fill every nook and crevice of your curves with its oily [$ fn("goo_girl_scene.gooColor2")]. The goo inside you is just thick enough to make it difficult for you to take deep breaths, but soft enough to let your body squeeze and clench with gushing spasms that leave you swaying in place, not daring to move too much. Your breasts feel weightless, suspended in the thick fluid of the goo's body, leaving you light-headed and almost giddy, unable to help yourself as you play with your chest, wobbling the [$ fn("goo_girl_scene.gooColor2")] mammaries and giggling at the endless ripples that radiate over your chest, the motion sending curtains of heat rolling over your sensitive [skin].

Taking slow, shallow gulps of air, you finally master yourself and are able to move, albeit slowly. At your first step, the goo-girl sucks up the slime pooling at your feet and thickens the jiggling gel-encasement around you. Her head pokes out next to your shoulder, her expression one of eye-clenching bliss at the vibrations of your body inside her. She can feel every twitch of your over-stimulated flesh, every pulse of blood through your veins, and every muscle contraction of your building orgasm. The trivial sensation you take for granted are transmitted through the tightly-fitting body-suit you've made of her. A sudden resolve strikes you, and you launch yourself forward, breaking into a swift run across the shore of the [$ todo("GooLocation")]. Next to yours, the girl's head silently moans at the muscles thrumming within her body. You clench your bobbing breasts with one hand, squeezing your nipples through the goo-suit and the shimmering, slick membrane begins to bead with droplets of sapphire sweat, your ministrations overwhelming the girl's ability to maintain consistency. The heat of her orgasm feeding into your own, it's all you can do to keep your [legs] from slipping out from underneath you.  Your free arm lifts of its own accord, and you realize with a start that she's not completely helpless as she moves your hand to your crotch, bracing your thumb firmly against your pulsing clit. You let out a soft gasp and try to pull your hand away, but the goo-glove controls your limb as firmly as if it were hers. She slides one finger after another into your goo-stuffed cunt, and the penetrating firmness pushes her slimy-soft dildo deeper against your inner walls.

When she gets to the third finger, you lose your balance and tumble to the ground, rolling in the sand and ending up on your back as the goo-girl digs your hand into your pussy as deeply as she can. Trying to fight back, you squeeze your nipples in a pinch so tight it is just shy of painful. Wearing each other's bodies, the two of you roll your hands up and down, tweaking, stroking, pumping, teasing, and pinching every sensitive spot, trying to work the other to a release but succeeding only in pleasuring both of you. You turn your head to the goo-girl next to you and murmur "*fuck it,*" before pressing in to a deep, gooey kiss with the girl. The goo suit stops fighting against you immediately and the two of you jill yourselves frantically, redoubling your efforts, cooperatively this time. Your climax is almost immediate, the goo-girl rippling wildly as you clench down, muscles spasming in a full body shudder that floods your mind and tints your vision with a pinkish [$ fn("goo_girl_scene.gooColor4")].

You aren't sure how much time has passed when you finally regain your senses. The goo-girl nuzzles your cheek affectionately, perhaps thanking you for the unique experience. Slowly, regretfully, she flows off of you, suckling ooze lapping at your limbs with slurping kisses all over your body. When the two of you are finally separated, you notice that she's maintained your proportions exactly, a [$ fn("goo_girl_scene.gooColor3")] mirror of your body, jiggling alluringly. You sigh as she flows back into the lapping waves of the [$ todo("GooLocation")], missing the heat of her embrace already. Admittedly, you don't know if trying to wear her for an extended length of time would've been a good idea - you'd never get anything done! Retracing your steps, you recover your [armor] and head back to camp.[if ((((((roll("goo_girl_scene.normal_female_rapes_a_goo_girl#3:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids")][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.spy_on_goo_and_ooze_sex"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:533"
todo: 1
---
As you are walking along the edge of the lake, the sound of splashing echoing across the shore catches your attention. At first, it is difficult to make sense of the confusing tableau of color, but before long you discern what's happening amid the chaotic waves. A girl-shaped mass of [$ fn("goo_girl_scene.gooColor7")] goo seems to be under attack by a swarm of smaller, vaguely masculine green slimes, all more or less male. Their limbs whip around the girl, trying to box her in from below, driving her to the surface of the water. Blunt, oozing limbs slap at her thighs and rump, sending cascading ripples through her body, which seem to be causing her some distress. They're too far away to get a good look, but it almost seems like her mouth is open in a silent moan, her arms weakly trying to fend off the emerald men.

Blinking, you realize that they're not attacking her in the traditional sense. The oozes are apparently raping the goo-girl, in some strange slime-fashion. Every slapping blow they give her makes her amorphous body shift, spreading mass to her jiggling ass, swelling breasts, and plumping hips. Her feeble attempts to push the men away merely ends up pulling them closer to her, delicate fingers stroking their phallus-shaped pseudopods. Her thighs slap against one another wetly as she pinches her knees together, but the slimy rapists merely distort their bodies to slip between the goo's fattening 'legs'. With a tremendous splash, the goo-girl sends a curtain of water up around the slimes, blocking your sight for a moment. When the blinding mist settles, you can see that the girl's translucent, sapphire body has several verdant shafts pulsing within it. The ooze men underneath her and between her legs have pushed their way into her membrane, forcing her to form an asshole and pussy. The ones that have been inflating her form with gooshing slaps are pressed against her huge, wobbling tits, their dicks thrusting into her [$ fn("goo_girl_scene.gooColor8")] orbs. As they pump into her, the slime cocks draw additional mass from their bodies, growing larger and thicker, their burgeoning girth reducing the girl to a quivering ecstasy. Her head arches back, her mouth wide open, waggling [$ fn("goo_girl_scene.gooColor3")] tongue dripping out the side of her lips.

The small, crimson heart-shaped core in the girl's body swims within her form uncertainly. The expanding [$ fn("goo_girl_scene.gooColor8")] lengths gradually approach the jewel-like nucleus at the girl's center, their corrupt fluids swirling within the trembling shafts, moments from release. In panic, the girl's heart leaps up into her head, and her eyes clench as her gaping mouth crinkles around the edges, and she lurches forward in a tremendous sneeze. The slime core launches from her lips and arcs through the air before splashing safely away from the orgy. Without an intellect, the girl's now doll-like body coos wordlessly when the ooze men climax, unleashing a torrent of seething viridian into her. The murky cum floods the goo's vibration-sexualized form, filling her belly, limbs, and head with a creeping green tint. The hollow slime blissfully strokes her distorted form as the corrupt slime within her begins to work its masculine influence on her shape. Her overfull curves bubble and collapse as the last of her [$ fn("goo_girl_scene.gooColor")] goo is smothered by the corrupt slime semen.  When it's all over, the hyper-feminine slime's body has been sculpted to a slightly effete male. A bulge rises from between her legs, dripping into a fresh, gooey cock.

You hurry away before the five oozes take an interest in you next.[do stat lust += (4 + (player.cor / 10))]

<<<SCENE>>>
---
id: "goo_girl_scene.lay_bee_eggs_in_goo"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:545"
todo: 0
---
You stand triumphantly over the goo-girl, pondering how best to use her to sate your needs.  The girl doesn't seem quite interested in you anymore however, looking down between your feet instead.  Curious as to what grabbed her attention all of a sudden you look down behind you to find a small puddle of honey forming on the ground.  Your ovipositor twitches delightedly, dripping - and that's when you know just how to deal with your urges.

You turn about, raising your bee abdomen over the defeated goo.  Sweet golden honey dribbles down and splatters across her breasts, staining them gold and adding girth to her slowly-swelling tits.  The goo quakes and ripples behind you, delighted by the honey now merging with her body.  She opens her mouth wide and lolls out her tongue in a silent pant, catching some of the amber goop in her mouth.

Having acquired a target, you plunge your swelling ovipositor into her mouth, instantly distorting her cheeks and distending her neck as her mass is displaced around your injector.  The tightening and contracting as her form tries to re-contort itself around your egg hose is immensely pleasurable, robbing strength from your knees and eliciting a burst of honey into the hungry googirl's form.  You collapse to the ground with your bee abdomen still raised, pumping her full of sweet sludge.  A moan escapes your lips as you feel the first egg begin its journey down your canal, and you begin panting heavily, working the first of many eggs through your ovipositor.

The sudden appearance of a bulge in your honey-belching member excites the goo, and she brings up her hands to work your tube, helping the bulging surprise along.  The first egg finally escapes with a large burst of honey, startling the goo's core.  The core and the egg bounce against each other for a moment, but are suddenly joined by a second egg and another flood of golden nectar.  You look over your shoulder at your honey-dump goo lover and watch as her form begins to become stained throughout by your fluids.  Splotches of amber goo begin to replace her normal coloration and by the third egg, her entire body is colored gold.

This continues on for quite some time with the honey googirl greedily sucking down everything it can from your ovipositor, stroking it and squeezing your abdomen to work out all of its sweet fluid and eggs.  When you finally decide enough is enough, you retract your black tube and rise back up to your [feet].  Turning to look at the goo, you see her idly rubbing at her distended honey-colored belly, imitating a pregnant mother before she slides back down the lakeshore; your numerous eggs bounce around inside her infused body.  She turns one last time to you and waves before sinking below the surface.[do fx dumpEggs()][do fx sexReward("Default", "Default", true, false)][do goto @camp]

<<<SCENE>>>
---
id: "goo_girl_scene.slime_merge"
npc: "goo_girl_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GooGirlScene.as:558"
todo: 5
---
[if (((monster.hp <= 0) || (monster.lust >= todo("monster.maxOverLust()"))))]You make a gooey smile at the idea of having some fun with the slime girl in front of you. This is going to be very satisfying. You slosh toward your defeating opponent and dive in, your fluid body merging with that of the other slime.[else]The slime girl approaches you with a lewd gooey smile that gives you a good idea as to what's going to happen. Your own jelly-like body shivers in anticipation as she penetrates your permeable membrane and merges with you.[/if]

[if ((perk.SlimeCore || perk.DarkSlimeCore))]As your cores touches each other you moan in delight[else]You gasp in pleasure as your fluids gets in touch with the slime girl heart[/if], almost orgasming from the temporary telepathic flux as some of her memory flood to you. You can feel all of her sensations and her yours which only gets you more into the mood. Whether it is her desire or yours, you don’t know anymore, but you pull her into a gooey kiss, your fluids mixing together. While your fluid form is normally that of a [man], the truth is that you do not have a definite sex to begin with and can shape yourself however you like. That said no experience compares to the feeling of merging with another slime, it's like getting fucked and fucking at the same time with your entire being. At this point maintaining a definite shape becomes impossible and you turn into a pair of intermingled blobs flowing into each other's form. Wrecked by a thousand fluid orgasms, you literally both cum out of each other's bodies and separate.

It takes you a full minute to slowly regain shape again as your mind reels with latent pleasure.[if ((((((roll("goo_girl_scene.slime_merge#1:0", 4) == 0) && status.SlimeCraving) && !(todo("player.isSlime()"))) && isGoo()) && (todo("player.racialScore(Races.SLIME, false)") >= 4)))]

As the goo-girl slithers away, into the [$ todo("GooLocation")]'s placid waves, you notice she seems to have left behind a small blob. Upon investigation, it appears to be a tiny, ruby heart, encased in a slimy [$ fn("goo_girl_scene.gooColor8")] membrane. As you reach to pick it up, the jelly ball quivers and pulses with a warm, cheerful light. Your fingers close on it, and the nucleus slides through your palm, into your body!

There is a momentary pressure in your chest, and a few memories that are not your own flicker before your eyes. The dizzying sight passes, and the slime core settles within your body, imprinted with your personality and experiences. There is a comforting calmness from your new nucleus, and you feel as though, with your new memories, you will be better able to manage your body's fluid requirements.

(**Gained New Perk: Slime Core - Moisture craving builds at a greatly reduced rate.**)[do fx createPerk("SlimeCore", 0, 0, 0, 0)][/if][do fx sexReward("vaginalFluids", "Default")][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.defeat_gs"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "green_slime_scene.rape_ooze_with_milk", "if": "((((player.lust < 33) || (gender() == 0))) && (status.Feeder))"}, {"label": "No", "goto": "@camp", "if": "((((player.lust < 33) || (gender() == 0))) && (status.Feeder))"}, {"label": "B.Feed", "goto": "green_slime_scene.rape_ooze_with_milk", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (status.Feeder))"}, {"label": "Handjob", "goto": "green_slime_scene.service_low_corruption", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (((player.cor <= (33 + player.corruptionTolerance)) || todo(\"sceneHunter.other\"))))"}, {"label": "ServiceHim", "goto": "green_slime_scene.service_low_corruption_high_lust", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (((player.cor <= (33 + player.corruptionTolerance)) || todo(\"sceneHunter.other\")))) && (((player.lust >= 60) || (player.lib >= 60)))"}, {"label": "M.Rape (A)", "goto": "green_slime_scene.male_rapes_ooze", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (((player.cor > (33 - player.corruptionTolerance)) || todo(\"sceneHunter.other\")))) && (hasCock())"}, {"label": "M.Rape (O)", "goto": "green_slime_scene.oral_rape", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (((player.cor > (33 - player.corruptionTolerance)) || todo(\"sceneHunter.other\")))) && (hasCock())"}, {"label": "F.Rape", "goto": "green_slime_scene.female_rapes_ooze", "if": "((!(((player.lust < 33) || (gender() == 0)))) && (((player.cor > (33 - player.corruptionTolerance)) || todo(\"sceneHunter.other\")))) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "(!(((player.lust < 33) || (gender() == 0))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:13"
todo: 2
---
You smile in satisfaction as the [monster name] collapses, unable to continue fighting.[if (((player.lust < 33) || (gender() == 0)))][if (status.Feeder)]

Your nipples ache with the desire to forcibly breastfeed the gelatinous beast.  Do you?[else][if ((player.lust < 33))]

You're not horny enough to rape it.[else]You can't think of anything to do with it.[/if][do goto @camp][/if][else][if (status.Feeder)]

You're horny enough to try and rape it, though you'd rather see how much milk you can squirt into it.  What do you do?[else]  Sadly you realize your own needs have not been met.  Of course, you could always play with the poor thing... Do you rape it?[/if][/if]

<<<SCENE>>>
---
id: "green_slime_scene.service_low_corruption"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:67"
todo: 0
---
You seem unable to pull your eyes away from the creature, clearly helpless and distressed in its current state.  Carefully, you step forward, the slime barely registering your presence any longer.  It momentarily grimaces as if in agony, and you decide that you can't simply leave it like this.You sit next to the blob and gently touch its throbbing member.  The surface membrane is moist and almost velvety in texture, not entirely smooth but not truly rough either.  You slowly run a hand along its length, glancing at the creature's face as you do so.  It seems calmer somehow, more in control of its breathing.

[if ((player.tallness >= 82))]You try gently wrapping one of your massive hands around its erection, and squeezing.[else]You try to wrap one of your hands around the erection, but end up having to use both to get a firm grip.[/if]  In spite of its appearance the thing is very soft and spongy, although a strong pulse periodically makes it surge in your hand, pushing itself into the cracks between your fingers.  Looking back at the thing's face you slowly begin to pump up and down the massive erection, which grows moist and then a little slick as some of the creature's thin green fluid seeps out onto your hands.  You feel slightly flush and start moving faster, the slime reacting positively to your ministrations.  The rest of its body seems to pulse as well, the definition in its body returning as you continue.  It even begins moving its hips in time with you, its facial features slowly becoming less and less pronounced as its erection gains more definition, clearly forming into a [monster cockshort].

[if ((player.tallness >= 82))]The throbbing of the slime's [monster cockshort] continues to grow stronger until the creature surprises you by reforming its arms and reaching up to grab you, holding your hand at the tip of its cock.  A fraction of a moment later the thing visibly arches its back off the ground and erupts into your palm, a thick jet of its green fluid splashing fiercely against your hand and spilling down the length of its penis, soaking both of your hands and even splashing onto your nearby lap.  You watch the creature's face with a mixture of shock and a sudden surge of excitement, its erection and face both turning smooth and featureless, before its cock slowly recedes back into its body.  The slime slowly begins to retreat as you return to your senses, looking down at your hands covered in the creature's green fluids.  When you look up again the creature is gone.
[else]The throbbing of the slime's [monster cockshort] continues to grow stronger until the creature surprises you by reforming its arms and reaching up to grab you as you grasp him, holding your hands at the tip of its cock.  A fraction of a moment later the thing visibly arches its back off the ground and erupts into your palm, a thick jet of its green fluid splashing fiercely against your hands and spilling down the length of its penis, soaking both of your hands and even splashing onto your nearby lap.  You watch the creature's face with a mixture of shock and a sudden surge of excitement, its erection and face both turning smooth and featureless, before its cock slowly recedes back into its body.  The slime slowly begins to retreat as you return to your senses, looking down at your hands covered in the creature's green fluids.  When you look up again the creature is gone.
[/if][do fx slimeFeed()][do stat sens += 2][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.service_low_corruption_high_lust"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: [{"label": "Dick", "goto": "green_slime_scene.service_low_corruption_high_lust__dick_f", "if": "(!((player.tallness < 82))) && (hasCock())"}, {"label": "Vagina", "goto": "green_slime_scene.service_low_corruption_high_lust__vag_f", "if": "(!((player.tallness < 82))) && (hasVagina())"}, {"label": "Tits", "goto": "green_slime_scene.service_low_corruption_high_lust__tits_f", "if": "(!((player.tallness < 82))) && ((hasVagina() && (biggestTitSize() > 0)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:96"
todo: 1
---
You find yourself unable to tear your eyes away from the creature as it undulates almost hypnotically in front of you, the heat in your crotch rising.  The rigid protrusion at its middle visibly pulses and throbs, and with a small grin you step closer to the ooze and strip off your clothing.

You straddle the creature's chest and playfully run a hand over the tip of its featureless member, which is moist and soft to the touch.[if ((player.tallness >= 82))]  You grip the head of the member firmly with one of your large hands and tease the tip with your thumb for a moment before squeezing and sliding your hand to its base.[else]  You run a finger up and down the creature's member a few times before tightly wrapping your hands around the tip and running them to its base.[/if]  The erection is spongy and pliable to the touch, and with every pulse it seems to fill the cracks between your fingers.

[if ((vaginaCount() > 0))]As you rub the creature's shaft you toy with the idea of inserting the thing into your [vag], biting your lip slightly and sliding forward a bit to rub yourself against the slime's [monster cockshort].  You moan a bit and lose yourself for a moment, caught between desire [if (!(isVirgin(0)))]for that familiar full feeling [/if]and paranoid about allowing this creature inside of you.[if ((vaginalCapacity() <= 18))]  On top of that, you are unsure if the thick, foot and a half long appendage would even fit inside of you.[/if]

[/if][if ((cockTotal() > 0))][if ((cockTotal() > 1))]Your own erect [cocks] rub against the creature's as you work, getting in the way somewhat.  [else][if ((cockThickness(0) >= 36))]Your own erect [cock] rubs against the creature's as you work, getting in the way somewhat.  [/if][/if][if ((cockTotal() == 1))]You feel your [cock] begin to throb and entertain the idea of trying to penetrate it somehow.  You turn a bit and look around the creature for an orifice, but find nothing.  After a few frustrated moments of searching you give up and decide to handle things yourself.[else]You feel your [cocks] begin to throb and entertain the idea of trying to penetrate it somehow.  You turn a bit and look around the creature for an orifice, but find nothing.  After a few frustrated moments of searching you give up and decide to handle things yourself.[/if]

[/if]As you continue to work the creature's mass its erection gains more and more definition, slowly but surely turning into an unmistakable human penis.  [if ((player.tallness < 82))]A light green fluid begins to coat your hand as you stroke the slime's cock, making your fingers feel warm and sending shivers of arousal through your entire body.

[else]A light green fluid begins to coat your hand as you stroke the slime's cock, making your fingers feel warm and sending shivers of arousal through your entire body.  Eventually your own arousal becomes unbearable, and you feel the dire need to please yourself too.

[/if]

<<<SCENE>>>
---
id: "green_slime_scene.oral_rape"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:300"
todo: 0
---
Noting your own erectness, you decide that the unusual nature of the thing in front of you is of, at best, minor concern, and resolve to fuck it to satisfy your own desires.

You approach the creature and examine it, finding no real orifices to speak of.  [if ((cockTotal() > 1))]Shrugging, you decide to go with the closest thing available and walk towards its head.  You spend a moment deciding which of your organs to ravage the creature with, eventually settling on the largest,  [else]Shrugging, you decide to go with the closest thing available and walk towards its head, pulling out your [cock] as you do so.  You kneel over the thing's head and stroke your penis lightly to ensure it is fully ready,  [/if][if ((balls() > 1))]anointing the slime's face with your [sack] as you do.  [else]probing at the 'mouth' of the creature with your free hand.  [/if]You pull back for a moment and aim your penis downward, resting the [cockhead] on the inside of its mouth and pushing.  You feel the material give and push harder, the membrane material that covers the slime's exterior stubbornly refusing to give.  Finally, after some frustration, you grab the creature by what would be its neck and try to pull it back to your pelvis, thrusting forward at the same time.  It finally gives, and you see your [cock] surge into its mouth[if ((cockLength(0) >= 12))], down its throat,[/if][if ((cockLength(0) >= 24))] into its torso,[/if][if ((cockLength(0) >= 48))] and all the way through to its hips,[/if] and grunt approvingly.  You begin to slowly pull yourself out and then thrust yourself back in, feeling a moistness as some fluid surrounds your cock.  [if ((player.cor >= 60))]You wonder for a moment if you've broken the creature's membranous skin, then shrug and decide you don't care.[else]You wonder for a moment if you've broken the creature's membranous skin, but the continuing presence of the creature's throbbing erection implies that it's in relatively little distress.[/if]

You start to thrust with more vigor, thrusting until your hips mash against the ooze's skin, feeling yourself build to orgasm even faster than usual as your [cock] begins to feel warm and incredibly sensitive.  Oddly, as you pump the creature's mouth it seems to regain some of the definition it lost when it collapsed earlier, the protrusion between its legs shaping into a fully defined human dick[if ((balls() > 1))] as your [balls] slap against its face[/if].  One of its arms reaches up to meekly rub at its own erection.  You grin as this fuels your own lust, and you start to thrust even harder.[if ((vaginaCount() > 0))]  Your [vag] begins to grow wet as you repeatedly force yourself into the creature's throat.  You take a single deep stroke and bottom out into the creature, grinding your moist femininity against the soft, sensual material of the creature's face.[/if]

Before long you find yourself shouting as you pump your seed into the creature, watching as the semen is caught by unseen currents and dispersed into its body.[if ((vaginaCount() > 0))]  This is quickly followed by a quivering between your nether-lips as your [vag] quivers in orgasm shortly afterwards.[/if]  You pull your [cock] out of the thing's face slowly, relishing the sensation, producing an audible *pop* when your tip finally exits the creature.  A satisfied smirk crosses your face as the defeated beast's erection shrinks back into itself before sliding off, back into the nearby water.[do fx sexReward("vaginalFluids", "Dick")][do stat sens += 3][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.male_rapes_ooze"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:342"
todo: 0
---
Noting your own erectness, you decide that the unusual nature of the thing in front of you is of, at best, minor concern, and resolve to fuck it to satisfy your own desires.

You approach the creature and examine it, finding no real orifices to speak of.  [if ((cockTotal() > 1))]You shrug at the lack of obvious orifices and decide to go for the most common one, choosing the [if ((cockTotal() == 2))]larger[else]largest[/if] of your[cocks] as you grab the slime and roughly try to turn it over.  Surprisingly it maintains its cohesion and flops onto its side, its erection flopping wetly onto the ground.  [else]You shrug at the lack of obvious orifices and decide to go for the most common one, pulling out your [cock] as you grab the slime and roughly try to turn it over.  Surprisingly it maintains its cohesion and flops onto its side, its erection flopping wetly onto the ground.  [/if]  You position your member around where you think the asshole would be and push, smiling as the membrane moves aside and you penetrate into a tight, deep hole.  [if ((cockLength(0) >= 24))]By the time you finally bottom out, your [cock] is nearly halfway through its torso.[else][if ((cockLength(0) >= 48))]By the time you finally bottom out, your [cock] reaches nearly into the slime's neck.[else][if ((cockLength(0) >= 60))]Your penis keeps going deeper and deeper, through the chest, neck, and head, before finally stretching the slime as far as it needs to go to accommodate the full length of your [cock].[/if][/if][/if]  With a satisfied smile you begin pumping, slowly at first before picking up speed.  The slime's anus feels better than anything you've ever had before, apparently coming with its own lubrication but still being tight, hugging your cock like a custom-fit fuck toy.  [if ((vaginaCount() > 0))]Your [vag] grows wet as you work the thing's hole, every slap of your hips against the thing's ass sending a pang of pleasure through your nethers.  [/if]After only a few minutes you realize that you can't hold out for much longer, as whatever is inside the creature seems to be making you extra sensitive.  Deciding to make the most of it, you double your speed and grit your teeth, enjoying the slime for all it's worth before [if ((cockTotal() > 1))]your [cocks] explodes into orgasm, your load filling the space inside the creature and spraying in thick streams across its back.[else]exploding inside it, your load filling the space around your cock with a white, milky fluid.[/if][if ((vaginaCount() > 0))]  As you pump your jizz into the creature an almost electrical shock runs through your body, starting from your [vag] and radiating outwards.[/if]  The thing seems to clamp down on you even tighter as you pull out, and you relish the sensation.  Its tight ass leaves your [cock] almost perfectly clean afterward, a glob of white still stuck inside the creature as it changes back into its original, amorphous state.  The cloud disperses as the slime slinks off.[do fx sexReward("vaginalFluids", "Dick")][do stat sens += 3][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.female_rapes_ooze"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:375"
todo: 0
---
[do fx slimeFeed()]You feel a stirring inside your feminine side as you eye the slime's throbbing erection, and decide to take advantage of its current state to satisfy your own urges.  You strip off your clothes and walk forward, straddling the creature's thighs and running a hand over its member.  You pull it in against your body and stroke the soft, velvety, and just slightly moist shaft,[if ((cockTotal() > 0))] your [vag] growing wet and your [cock] growing firm as you imagine it inside you.  [else] growing wet as you imagine it inside of you.  [/if][if ((biggestTitSize() > 8))]You grin and lean forward slightly, letting your [allbreasts] rest against its member.  You pull it forward and wedge it between them, wrapping yourself around it and slowly massaging the cock with your chest.  You feel the creature begin to pulse and throb as your chest begins to feel slick, and so you sit up to prevent the slime from finishing early.  As you pull yourself off of it you notice with a bit of delight that its formerly indistinct shaft is now a perfectly sculpted human cock, a full foot and a half long, and your breasts are now covered with a strange green fluid.

[else][if ((biggestTitSize() > 3))]You smile mischievously and lean down, pressing your chest down around the creature's member.  You slowly start to move back and forth and the slime responds positively by slowly moving its hips in time with your bod, all the while throbbing and pulsing magnificently.  You watch with wide eyes as the shaft shifts, changing into a perfectly sculpted human cock, a full foot and a half long.  Sensing the thing getting close you ease yourself off and sit back up, your chest now covered with a green fluid.

[else][if ((biggestTitSize() >= 0))]You pull the member tight against your body and run your hands along its length, rubbing it over your belly as the shaft throbs and pulses beneath your touch.  You lean forward a little and rub the tip of it against your [allbreasts], smiling as it leaves a little bit of greenish fluid behind.  After enduring your ministrations for a short time the creature begins moving its hips in time with you.  You hold in a slight gasp as the ooze's shaft shifts, changing into a perfectly sculpted human cock, a full foot and a half long.

[/if][/if][/if]Before long you cannot take the temptation anymore and lift your hind end into the air, moaning softly as you rub the tip of its cock against your [vag].[if (isVirgin(0))][if ((player.cor <= 20))]  You hesitate for a moment as you hover over the creature, a sudden surge of nervousness comes over you.  This is a moment that only comes once.  You let your weight push the creature into you, slowly at first, then forcing yourself down as far you can go.  You gasp at the initial pain, but it quickly dissipates as the creature's fluids coat your interior with a cool, soothing fluid.  [else]  You smile as you ram yourself onto the creature, finally removing your virginity.  You quickly start moving and give a pleased gasp as the creature's fluids coat your interior with a cool, soothing fluid.  [/if][else][if ((vaginalCapacity() >= 18))]  You enthusiastically lower yourself onto the slime's cock, letting out a small gasp of surprise as it slides inside of you.  The creature quickly understands your intentions and reaches up with its hands, beginning to pump you furiously.  [else]  You hesitate at the sheer size of the slime's cock and the creature, sensing your hesitation, reaches up with its strong arms and grips your ass, forcefully pushing you onto itself.  [/if][/if]The thing's cock, though rigid, somehow manages to squish and expand wherever needed to conform perfectly to your insides, adapting to your [vag] with ease as you ride it.[if ((cockTotal() == 1))]  Your [cock] grows hard as you are penetrated, and with the creature handling the movement you reach down to jack yourself off.[else][if ((cockTotal() > 1))]  Your cock grows hard as you are penetrated, and with the creature handling the movement you reach down, jerking off a different cock with each hand.[/if][/if]

The slime pumps you hard, eliciting moans of arousal as you lean forward, finally giving in to instinct.  You find that it can easily support your weight as you lean on the thing's chest, using it as leverage as you buck your hips against it.  After a while the slime begins to react almost perfectly to your moaning and panting, changing its pace and size to incredible effect.  You feel exceptionally wet through the entire process, the creature's lubricant mixing with your own.  It has an aphrodisiac effect, intensifying your sensation and making your [vag] feel hot as you fuck it.  Before long you collapse entirely, resting your entire weight on the creature as it pulls your [hips] tightly against its own.  You let out a loud gasp as the thing begins to stir itself around inside of you, vigorously massaging your insides with its cock.  Before long this pushes you over the edge, and you clutch at the slime, pressing yourself against it as hard as you can.  [if ((cockTotal() > 1))]Your [cocks] explode into simultaneous orgasm, releasing [$ cockTotal()] thick streams of semen onto you and the creature, your mind blanking at the massive relief.  You vaguely notice your ejaculate sinking into the creature's body and getting absorbed as you give yourself to pleasure.  [else][if ((cockTotal() == 1))]Your [cock] explodes into orgasm and releases thick streams of semen onto both you and the creature, your mind blanking at the release.  You vaguely notice your ejaculate sinking into the creature's body and getting absorbed as you give yourself to pleasure.  [/if][/if]You feel a rush of liquid flood your insides, [if (!(isVirgin(0)))]not as thick as semen, [/if]filling you past full and flowing out along the creature's cock, leaving you with a slight bulge at your belly and a pool of green fluids on the ground beneath you.  You gasp and hold your breath as you lay on the creature, its grip slowly loosening.  Its cock slides out of you, and a flood of liquid pours out of your [vag] as it begins to leak out from under you, gently letting you onto the ground.  You tremble on the ground for a few moments as you recover your wits, and once you do you realize that the creature has left.  You find no trace of the creature's presence afterward except a thin trail of green fluid leading to the nearby waters.[do fx sexReward("vaginalFluids", "Vaginal")][do stat sens += 3][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.ooze_butt_rapes_you"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:431"
todo: 0
---
[do fx slimeFeed()]You collapse under the beating from the slime's soft but heavy fists, dazed and disoriented.  You weakly try to resist as the slime rolls you onto your stomach and lifts your [butt] into the air as it takes up a position behind you.  It holds your head against the ground with one hand and strips off your clothes with the other, pressing its trunk up against you.  Its skin is soft, velvety, and firm, but it is also easily pliable.  You feel something grow out of its body and almost instantly realize what's going on.  The slime rubs its moist cock between your cheeks for a moment, before pulling back.  You realize with a tiny bit of fear that the creature's tool must be massive – over a foot, at least, and several inches wide!  It runs its tip over your [if ((vaginaCount() > 0))][vag] and [asshole][else][if ((balls() >= 2))][asshole] and [balls][else][asshole][/if][/if] before settling over your rear entrance.  [if (((analCapacity() < 18) || (analLooseness() == 0)))][if ((player.cor <= 33))]You feel a bit of fear as you tremble under the creature's weight, worried about the damage that its massive size might do to your ass.  [else][if ((player.cor < 66))]In spite of your worries about the creature's size, you can't help but feel a little bit excited at the idea of having this beast take you from behind.  [else]You almost lick your lips in anticipation and push your hips back greedily, eager to feel the monster's cock stretch your asshole wide.  [/if][/if][/if]You grimace slightly, and it pushes at your sphincter, then penetrates.  You let out a slight gasp in spite of yourself as its cock warps, deforming to stretch your ass without pushing you beyond your limits.  It pushes itself several inches inside you and stops, pausing as you catch your breath and collect yourself.[do fx buttChange(monster_cockArea(0), true)]

With a deliberate slowness the slime pulls out of you and then thrusts back inside, this time going deeper than before.  It continues like this, and you realize that the penetration is entirely painless, the creature's pliability and moistness allowing it to easily glide inside you.  Before long you feel it bottom out inside you, its soft member curving perfectly through your insides as its trunk presses against your behind.  The slime begins fucking you with short, shallow strokes, and you feel a moistness build inside your ass as the creature's fluid begins to accumulate.  It begins to quicken and deepen its strokes as you feel a heat build inside of you, the creature's fluid apparently having an aphrodisiac effect.

Before long you find yourself moaning under the beast's attack, pleasure washing through your nethers in spite of yourself as it pumps your ass.  [if ((cockTotal() > 0))]You feel pangs of pleasure run through your body as its member repeatedly strokes your prostate from the inside, stimulating it.  [/if]Its dick shifts slightly, continually growing and shrinking in tiny amounts in a continual, heavy throb.  [if ((cockTotal() > 0))][if ((cockTotal() == 1))]You quickly grow erect under the creature's embrace as it pistons into your ass, and before long you stand at full attention.  You weakly rub yourself with one hand as it pumps you, and quickly approach orgasm.  [else]Your [cocks] quickly grows erect under the creature's embrace as it pistons into your ass, and before long you stand at full attention.  You weakly rub at a different cock with each hand as it pumps you, and quickly approach an orgasm.  [/if][/if][if ((vaginaCount() > 0))]Your [vag] grows wet as the creature continues to assault you, and your cleft begins to ache for a soft touch.  As if sensing your thoughts the creature obligingly wraps a hand around and under you and begins alternating between sliding along your gash and stroking your [clit].[/if]

The creature begins to throb more powerfully as its arousal builds, your own arousal growing with it, equally from sexual and fearful excitement.  With a final powerful thrust the creature rams its entire length inside you and you feel a surge of fluid run through its entire member before exploding from the tip.  You open your mouth in a silent shout as you lose your voice for a moment, unable to make a sound as liquid pours into you in an almost endless stream as its cock swells.  [if ((vaginaCount() > 0))][if ((cockTotal() > 0))]The creature finally plunges a pair of fingers into your [vag], and between this and the additional pressure against your prostate you finally come, harder than you ever have before.  Thick ropes of jizm spray onto the ground as the feeling wracks your body.  [else]The creature finally plunges a pair of fingers into your [vag], the sudden shock finally pushing you to orgasm.  [/if][else][if ((cockTotal() > 0))]The additional pressure against your prostate finally pushes you over the edge, and you cum hard, spraying your load against the ground.  Thick ropes of jizm spray onto the ground as the feeling wracks your body.  [/if][/if]You shudder beneath the creature as it slowly begins to pull out of you, which brings another moan to your lips.  When it finally pops free of your body you feel a deluge of fluid rush from your ass and onto the ground.  You recover yourself as the creature retreats back into the waters, leaving nothing but a trail of slime leading to the water's edge.[do fx sexReward("vaginalFluids")][do stat sens += 4][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.ooze_rapes_you_orally"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: [{"label": "Resist", "goto": "green_slime_scene.ooze_rapes_you_orally__resist", "if": "(todo(\"sceneHunter.other\"))"}, {"label": "Let it", "goto": "green_slime_scene.ooze_rapes_you_orally__let", "if": "(todo(\"sceneHunter.other\"))"}, {"label": "Suck", "goto": "green_slime_scene.ooze_rapes_you_orally__suck", "if": "(todo(\"sceneHunter.other\"))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:494"
todo: 2
---
[do fx slimeFeed()]You collapse under the beating from the slime's soft but heavy fists, dazed and disoriented.  The creature surges forward, covering you and forcing you to the ground as it rests on your gut, putting just enough of its apparently enormous weight onto you to keep you pinned.  It leans forward, its massive upper body easily shadowing you, and [if ((player.cor < 20))]you blush as [/if]a large erection shaped like a human's dick forms at the bottom of its torso.  The creature thrusts its hips forward, pushing this new appendage against your face and making its intent very clear.
[if (todo("sceneHunter.other"))]Will you try to resist the creature, or eagerly suck its slimy cock?

[else][if ((player.cor >= 66))]You lick the tip with more than a little bit of delight, noticing that the creature's skin is somewhat velvety, with a hint of a minty taste to it.  The thing obligingly runs its length along your face as you tease it with your tongue, enjoying its mild taste as it leaves traces of greenish fluids on your face.  Eventually the beast pulls back and rests its tip against your lips, nudging you several times to get you to open your mouth wide before pushing inside your mouth.
It pistons the head of its shaft back and forth in your mouth for a bit as you rock your head back and forth and suck on it.  A pleasant tingle starts in your mouth, and the thing pushes itself to the back of your throat and holds it there, making you squirm in anticipation.  It pulls back slowly, then fiercely thrusts forward.  You feel the soft material of its member squeeze into your throat and contort to perfectly fill you, going deeper and deeper until the bulk of its body is just a few inches away from your face.
[if ((cockTotal() > 0))][if ((player.lust > 40))]Your erect [cocks] throbs as you work the creature, a surge of even greater arousal flowing through your body.  You feel almost desperate for release and even thrust your hips impotently against the empty air, wishing for some form of release.  You try to reach for yourself to masturbate, but find yourself unable to reach around the slime's massive bulk.  [else]You feel your [cocks] begin to harden just slightly as you work the creature, a surge of arousal flowing through your body.[/if][/if][if ((vaginaCount() > 0))]Your [vagina] [if ((cockTotal() > 0))]also [/if]grows wet as you work the creature, a surge of arousal flowing through your body.  You rub your thighs together and moan into the creatures cock, desperate to be touched by something.[if (((cockTotal() < 1) || (player.lust <= 40)))]You try to reach for yourself to masturbate, but find yourself unable to reach around the slime's massive bulk.[/if][/if]The slime lets itself rest in your throat for a moment, and you relish the feeling of it pressing against the inside of your throat, and your entire body begins to tingle with arousal.  Before long you find yourself moving with the creature, and before long you're taking its cock all the way into your throat, pressing your nose up against it as you try to coax if further into you.  The slime speeds up and begins to throb inside you, each pulse of its cock making your throat feel even tighter, but never quite enough to be painful.
With a final strong thrust the thing rams your face against its hips, and you feel a surge of fluid flow down its member and explode into your stomach.  It releases several spurts of fluid into your gullet before it begins to draw out, dribbling fluid into your throat.  It pauses as it pulls its cock head into your mouth and releases a final blast of fluid, which you quickly swallow as it pulls out.  It releases a few final spurts onto your face as it begins to withdraw, and you lick your lips and begin to rub the fluid into your skin.  [if ((player.lust > 40))]The creature withdraws as you begin to masturbate, furiously working yourself to a quick, but powerful, orgasm.  By the time you recover, it is long gone.[do fx sexReward("vaginalFluids")][else]The creature withdraws while you're distracted, leaving no traces of its presence save for what it left on your body.[/if][do fx sexReward("vaginalFluids")][do fx refillHunger(35)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp][else][if ((player.cor >= 33))]You make only minor attempts to thwart the creature as it forces its way between your lips, not exactly aroused by its decision but certainly glad that it didn't decide to kill you.  Its member squishes, deforms, and expands to conform to the shape of your mouth as it begins to pump your mouth, going deeper with each stroke.  You brace yourself as it pauses at your lips for a moment before slowly pushing deeper and deeper into your mouth, and then your throat.  You almost feel yourself gag, but find that the creature's unique material helps it to avoid this reaction.  The creature keeps pushing until your nose presses against its main body and holds there for a moment, its cock filling your mouth and throat entirely.
It pulls out just as suddenly, leaving you gasping, leaving a thin trail of green fluid across your face as it pulls away.  Shifting its weight slightly it begins to explore your mouth and lips with one of its hands, and you realize that the creature tastes just slightly of mint.  After a moment it returns its cock to your mouth, thrusting quickly and deeply to again fill your throat, and this time begins pumping your face in earnest.  It begins to throb in your throat, slowly expanding and contracting in a steady, and quickening, rhythm.  You can feel its arousal grow with every thrust, and in spite of yourself, get caught up in the creature's desires.
Without warning the creature leans forward, grabs you head, and pulls forward as it thrusts, forcing your face into its soft body as its cock goes as deep as it can possibly go.  Its cock practically shivers as you steel yourself for what's about to come, but the creature pulls you off, a powerful blast of thin, green fluid catching you in the face as soon as your mouth is empty.  You try to push your head forward to catch the thing's load more out of instinct than conscious thought, only to have it hold you back as it releases several powerful torrents of ejaculate onto your face.
The beast moves off of you, and you roll over onto your hands and knees, coughing and spitting up green fluid as you recover your senses.  When you finish you look around for the creature but find no traces of it except the fluid on the ground and a slight taste of mint in your mouth.[do fx sexReward("vaginalFluids", "Lips")][do fx refillHunger(15)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp][else]You close your mouth tightly as the penis rubs against your face, the soft, moist skin leaving a trace of green fluid around your mouth.  You try to turn away, and the thing forms a third arm from its chest, pressing it over your mouth.  [if (((player.inte > player.tou) && !(todo("sceneHunter.other"))))]You force yourself to keep your mouth shut in spite of the lack of air, holding out for as long as you can.  Eventually you become light-headed, and pass out.  When you wake up there is no trace of the creature, save for the fluid covering your mouth, chest, and the ground around you.[else]You force yourself to keep your mouth shut in spite of the lack of air, holding out for as long as you can.  Eventually you become light-headed, and instinctively open your mouth to gasp for air.  As soon as you do the creature rams its member into your mouth, thankfully releasing its grip on your face as it does.  You choke for a moment as the beast fills your mouth, thankfully pausing while you catch your breath.
As soon as you've steadied yourself you feel the thing begin to move again, its shaft slowly forcing its way down your throat.  In spite of its apparent size it easily squeezes to fit the size and contour of your mouth and then throat.  Your eyes widen slightly as it slides deeper and deeper, feeling tight in your throat.  You instinctively reach up to your face and throat, but find yourself completely unable to either push it away or keep it from forcing its way deeper.  Feeling at your throat you realize with a little bit of shock that it's bulging ever so slightly from the cock down your throat.  Eventually you take its foot, and a half long shaft nearly to the hilt before it stops, then begins to pull back  as it rapes your mouth and throat.You squirm under the slime as it begins to thrust faster and faster, and soon its shaft begins to throb powerfully, pressing even further out against your throat.  Eventually the thing takes a final powerful thrust into your mouth and arches its back, releasing a powerful torrent of fluid directly into your stomach.  After several strong spurts the thing begins to pull out, pausing as the head of its cock reaches your mouth to fill it with another powerful blast.  You try to avoid swallowing, but the suddenness and sheer amount of it forces a bit down your throat.  The thing eventually pulls all the way out, and you cough as you eject the remaining juice.
The beast moves off of you, and you roll over onto your hands and knees, coughing and spitting up green fluid as you recover your senses.  When you finish you look around for the creature but find no traces of it except the fluid on the ground and a slight taste of mint in your mouth.[/if][do fx sexReward("vaginalFluids", "Lips")][do fx refillHunger(35)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp][/if][/if][/if]

<<<SCENE>>>
---
id: "green_slime_scene.ooze_rapes_you_vaginally"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:570"
todo: 0
---
[do fx slimeFeed()]You collapse under the beating from the slime's soft but heavy fists, dazed and disoriented.  The creature lunges at you with surprising speed, grabbing you by the ankles and pulling you towards it.  You try to pull away as it pulls you up against its trunk, momentarily fearful that it's going to try and absorb you.  [if ((player.cor <= 33))]This fear quickly disappears as a large, human cock grows from the creature's trunk, and is replaced by an entirely different fear as you realize what it is planning.  The slime wraps its arms around your [legs] and squeezes them around its cock.  It moves back and forth several times, sliding its member over your [skin.type] and along your [vag].  Its skin is soft and velvety, slightly moist, and leaves a thin trace of green fluid behind.

You begin to feel a tingle in your nethers as your [vag] grows wet.  Without warning the creature pulls your legs apart and draws its member back along your crotch, pausing a moment to rest the tip on your sex.  You watch it with equal parts excitement and anxiety and steel yourself as it holds there for a moment.[if (isVirgin(0))]The thing slowly presses against you to penetrate, and you grab at the grass beneath you, absolutely certain that it won't fit.  You bite your bottom lip as the cock pierces your virginity, arcing your back as a sharp pang of pain runs through you.  You let out a stuttering gasp as it penetrates deeper into your body, filling the contours of your interior perfectly.  It coats your inside with a tingling, soothing fluid that quickly turns whatever pain you may have felt into a wonderful pleasure.  When the creature finally bottoms out inside you, what remains of its length seems to slide back into the creature's body.  [else][if ((vaginalCapacity() < 18))]The thing slowly presses against you to penetrate, and you grab at the grass beneath you, almost entirely certain that it won't fit.  You bite your bottom lip to hold in a moan as the cock slides into your [vag], its girth squeezing down to comfortably slide into you.  You let out a pleasant sigh as it penetrates deeper into your body, filling the contours of your interior perfectly until it finally bottoms out.  What remains of its length seems to slide back into the creature's body as it pulls your hips against its trunk.  [else][if ((vaginalCapacity() <= 30))]The thing slowly presses against you to penetrate, and you grab at the grass beneath you.  A soft moan escapes your lips as the cock slides into your [vag], its girth changing slightly to fit you almost perfectly, stretching you just the right amount.  Your moan grows louder as it penetrates deeper into your body, filling the contours of your interior perfectly until your hips finally touch its trunk.  There's a short pause, and you gasp as the slime's member then grows inside you, lengthening to fill your [vag] perfectly.  [else]The thing slowly presses against you to penetrate, and you grab at the grass beneath you.  A soft moan escapes your lips as the cock slides into your [vag], its girth changing slightly to fit you almost perfectly, stretching you just the right amount.  Your moan grows louder as it penetrates deeper into your body, filling the contours of your interior perfectly until your hips finally touch its trunk.  There's a short pause, and you gasp as the slime's member then grows inside you, lengthening until it nearly fills your [vag].  [/if][/if][/if][do fx cuntChange(monster_cockArea(0), true, false, true)]You arch your back slightly as the slime begins moving, slowly pumping your [vag].  As it picks up speed a small amount of the thing's greenish fluid builds up around your lower mouth, making your skin tingle and filling you with an unusual arousal.

[if ((cockTotal() > 0))][if ((cockTotal() > 1))]Your [cocks] rapidly grows erect under this assault and begins to throb.  Having now released yourself to instinct you reach to jerk off, [if ((cockTotal() > 2))]switching between cocks as you rapidly stroke yourself in time with the creature's movements.  [else]rapidly stroking one cock with each hand, working yourself in time with the creature's movements.  [/if][else]Your [cock] rapidly grows erect under this assault and begins to throb.  Having now released yourself to instinct you reach to jerk off, rapidly stroking your [cock] in time with the creature's movements.  [/if][/if]After a short time the creature penetrates you fully again and stops, and you realize that at some point you had begun moving your hips with it.  You gasp in surprise as the slime's cock begins churning inside of you, massaging you from the inside in a uniquely pleasurable fashion.

It doesn't take much of this to bring you to orgasm.  Your entire body shudders, and you arch your back as shocks of pleasure run through you.  The creature pulls you tightly against it and swells just slightly as its movement inside you slows and then stops, then swells at the tip for just a second before releasing a flood of thin, cool fluid inside of you.  It forces its way around the creature's cock and spills out of you.  [if ((cockTotal() > 0))][if ((cockTotal() > 1))]Your [cocks] climaxes as well, sending rope after rope of hot, thick cum onto your face and chest.[else]Your member climaxes as well, and you pull a hand to cover your eyes and face as your jism explodes onto yourself.  Your other hand slides to the base of your [cock] and squeezes as you coat your chest in semen.[/if][/if][do fx sexReward("vaginalFluids", "Vaginal")][do stat sens += 4][else]This fear quickly disappears as a large, human cock grows from the creature's trunk, and is replaced by excitement as you realize what it is planning.  The slime wraps its arms around your legs and squeezes them around its cock.  You moan softly as it moves back and forth several times, sliding its member between your thighs and along your [vag].  Its skin feels wonderfully soft and velvety, slightly moist, and leaves a thin trace of green fluid behind.

You begin to feel a tingle in your nethers as your [vag] grows wet.  Without warning the creature pulls your legs apart and draws its member back along your nethers, pausing a moment to rest the tip on your sex.  You push yourself up against it impatiently, growing even wetter from the anticipation.  [if (isVirgin(0))]The thing slowly presses against you to penetrate, and you grab at the grass beneath you, certain that it won't fit, but excited to finally have sex for the first time.  You bite your bottom lip as the cock pierces your virginity, arcing your back as a sharp pang of pain runs through you.  You let out a stuttering gasp as it penetrates deeper into your body, filling the contours of your interior perfectly.  It coats your inside with a tingling, soothing fluid that quickly turns whatever pain you may have felt into a wonderful pleasure.  When the creature finally bottoms out inside you, what remains of its length seems to slide back into the creature's body.  [do fx cuntChange(15, true)][else][if ((vaginalCapacity() < 18))]It finally begins to penetrate you, and you grab at the grass beneath you, excited and anxious for it to try and squeeze itself into you.  You bite your bottom lip hold in a moan loudly as the cock slides into your [vag], its girth squeezing down to comfortably slide into you.  You let out a pleasant sigh as it penetrates deeper into your body, filling the contours of your interior perfectly until it finally bottoms out.  What remains of its length seems to slide back into the creatures body as it pulls your hips against its trunk.  [else]It finally begins to penetrate, and you grab at the grass beneath you, delighted that its cock seems large enough to fill you[if ((vaginalCapacity() >= 30))] at least partly[/if].  A deep, throaty moan escapes your lips as the cock slides into your [vag], its girth changing slightly to fit you perfectly, stretching you just the right amount.  Your moans grow even louder as it penetrates deeper into your body, filling the contours of your interior perfectly until your hips finally touch its trunk.  There's a short pause, and you let out a delighted gasp as the slime's member then grows inside you, lengthening to fill your [vag][if ((vaginalCapacity() >= 30))] almost perfectly.
[else] perfectly.
[/if][/if][/if]You arch your back in pleasure as the slime begins moving, slowly pumping your wet [vag].  It picks up speed, and a small amount of the thing's greenish fluid builds up around your lower mouth, making your skin tingle and filling you with an unusually strong arousal.[if ((cockTotal() > 0))][if ((cockTotal() > 1))]Your [cocks] rapidly grows erect under this assault and begins to throb.  Having now released yourself to instinct you reach to jerk off, [if ((cockTotal() > 2))]switching between cocks as you rapidly stroke yourself in time with the creature's movements.  [else]rapidly stroking one cock with each hand, working yourself in time with the creature's movements.  [/if][else]Your [cock] rapidly grows erect under this assault and begins to throb.  Having now released yourself to instinct you reach to jerk off, rapidly stroking your [cock] in time with the creature's movements.  [/if][/if]After a short time the creature penetrates you fully again and stops, and you continue to buck your hips against it for a few moments more until it grabs your thighs and holds you tightly and motionless against it.  You quiver against it and moan with desire, desperately wishing that it would continue fucking you.  You gasp in surprise as the slime's cock begins churning inside of you, massaging you from the inside in a uniquely pleasurable fashion.

It doesn't take much of this to bring you to orgasm, and you feel your entire body shudder.  You arch your back as shocks of pleasure run through you, your entire body tensing from the force of the orgasm.  The creature pulls you tightly against it and swells just slightly as its movement inside you slows and then stops, then swells at the tip for just a second before releasing a flood of thin, cool fluid inside of you.  This release doubles the strength of your own orgasm as the fluid forces its way around the creature's cock and spills out of you.  [if ((cockTotal() > 0))][if ((cockTotal() > 1))]Your [cocks] climaxes as well, and you open your mouth as you spray rope after rope of hot, thick jism onto your face and chest.  You relish its salty taste, continuing to stroke yourself even as you come.  [else]Your own member finally reaches its climax as well, and you open your mouth as jism explodes onto your face and chest.  Your hands slide to the base of your [cock] and squeeze as you release thick ropes of ejaculate onto yourself, coating your face and chest as you relish its salty taste.  [/if][/if]You pant as the creature holds perfectly still for a minute, then slowly lets you down as its erection slides out of you.  When the last of its dick finally pops out, a rush of its green slime flows out of you and onto the ground.  The creature leaves you to recover your strength, retreating into the nearby water.[do fx sexReward("vaginalFluids")][do stat sens += 4][/if][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.rape_ooze_with_milk"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:670"
todo: 2
---
You look over the ooze, wondering what to do about your need to nurse now that it has lost cohesion. After a while of puzzling things out, you decide to wing it, [$ todo("player.clothedOrNaked('removing the top of your (armor) and ")]pressing the mess of a monster to your [breasts] and giving it a squeeze to get the milk to it. The slime responds almost immediately, applying pressure from the base of your [breasts] to the tip of your [nipple], earning it a shot of milk to your immense satisfaction. As it tends to your [nipple], it slowly works its way down your body, almost lovingly [if ((gender() == 1))]caressing your [cocks][if (hasBalls())], and slipping slightly further down to engulf your [balls] as well[/if]. [else][if ((gender() == 2))]manipulating your [clit]. [else][if ((gender() == 3))]caressing your [cocks][if (hasBalls())]and slipping slightly further down to engulf your [balls] as well. [else]and almost dripping down to coat your [clit] to add to your pleasure. [/if][else]caressing the blank spot where your genitalia should be[$ todo("player.clothedOrNaked(' despite your (armor) still being in ")]. 

The barrage of pleasurable feelings causes you to fall over onto your [butt] and just soak in them, your hands [/if][/if][/if][if ((gender() < 1))]gripping the ground as the slime has left you nothing to do; adding your hands to the mix feels like it'd be an insult to the creature's expert work.  [else][if ((gender() == 1))]Your hands grip the ground as the slime has left you nothing to do; adding your fingers to the mix feels like it'd be an insult to the creature's expert work.  [else]Your hands fly to your [vag] and frantically plunge your fingers in and out of it.  You wish the slime would engulf it as well.  [/if][/if]You cum many times into the mass, but that's not what truly matters to you. It's an extremely welcome, mind-shatteringly satisfying bonus, but not the main event. What does matter is the slow, meticulous draining of milk from both of your [breasts] at once that the ooze is doing for you. Feeling that it's on the last of your milk, you urge the ooze on, trying to get it to crank up its work on your now-overly sensitive [if ((gender() == 1))][cocks][if (hasBalls())] and [balls][/if] and [else][if ((gender() == 2))][clit] and [else][if ((gender() == 3))][cocks][if (hasBalls())], [balls],[/if] and [clit] and [/if][/if][/if][breasts].

Unfortunately, you seem to have done a little too much to it in your battle before. The ooze slides off, leaving you hanging on the edge of orgasm. Deciding you just won't stand for this, you scoop up most the mess left by the monster and use it as a masturbation aid, achieving sweet release by [if ((gender() == 1))]feverishly jacking yourself off with it.  The cool feel of it contrasts enough to send you over the edge relatively quickly, and you release your cum into it.  You drop most of its bulk [else][if ((gender() == 2))]rapidly entering it in and out of your [vag] by way of your fingers.  The cool feel of it contrasts enough to send you over the edge relatively quickly, and you release your juices into it.  You flick it off your fingers [else][if ((gender() == 3))]feverishly jacking yourself off with it while rapidly entering it in and out of your [vag] by way of your fingers.  The cool feel of it contrasts enough to send you over the edge relatively quickly.  You release your cum into it while it absorbs the juices from your [vag].  You drop some of its bulk [else]rubbing it over your [asshole].  The cool feel of it contrasts enough to send you over the edge relatively quickly, and you drop it as you feel your muscles spasm with the phantom orgasm [/if][/if][/if]while using the rest of it to coat your [nipple] in order to give it the last of your milk.

Now empty, you leave the ooze in the pile it's in and walk away, feeling somewhat disappointed by the lackluster ending of it all, but overall satisfied with the fact that you've nursed.

[do fx sexReward("vaginalFluids")][do stat lib += 0.2][do fx addStatusValue("Feeder", 1, 1)][do fx changeStatusValue("Feeder", 2, 0)][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.slime_loss"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: [{"label": "Vaginal", "goto": "green_slime_scene.ooze_rapes_you_vaginally", "if": "(hasVagina())"}, {"label": "Anal", "goto": "green_slime_scene.ooze_butt_rapes_you"}, {"label": "Oral", "goto": "green_slime_scene.ooze_rapes_you_orally"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:746"
todo: 0
---
You can't win this fight. But maybe you could tease the green blob, so it would rape you in the way that you prefer?

<<<SCENE>>>
---
id: "green_slime_scene.service_low_corruption_high_lust__dick_f"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:145"
todo: 1
---


<<<SCENE>>>
---
id: "green_slime_scene.service_low_corruption_high_lust__vag_f"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:171"
todo: 1
---
Eventually your own arousal becomes unbearable, and you let one of your hands slide down the creature's erection and body and up your leg, purring softly as a slight warm sensation spreads everywhere you get the green fluid the creature has been so readily leaking.  You let your hand crawl between your legs and gasp slightly as you run a hand over the lips of your [vag], savoring the sensation before going to work on yourself.  [if ((player.clitLength >= 2))]You moan and lean back slightly as you grip your [clit] between your thumb and forefinger, biting your lip at the intense sensations as you rub your thumb over your [clit] and shuddering in anticipation and delight.  [else]You moan and lean back slightly as you start to flick your [clit], the slime's fluid providing excellent lubrication and a luxurious warming feeling as you make small circles around your nub.  [/if]At the same time you continue to work the head of the slime beneath you, slowly twisting your hand around the top of its large erection.  Before long the mass starts to slim and bulge, becoming more defined before taking on the distinct image of a human penis.  The sight of it further excites you and you begin to work it harder, feeling it start to throb in earnest beneath your touch.  [if (((breastRows() > 0) && (biggestTitSize() > 0)))]You gasp a little as the slime's massive arms reach up from behind you to cup your [allbreasts], and the soft material [if ((biggestTitSize() > 8))]barely contains them.[else][if ((biggestTitSize() > 3))]gently covers them.[else]easily smothers them.[/if][/if]  You feel the thing tweak your nipples, and you moan a little as the ooze begins a gentle, rhythmic massage, teasing your [nipple] and rubbing you in all the right ways.  With a bit of surprise you notice that its hands actually appear to be completely still, and that all of the motion comes from the creature altering its shape around you.  Your arousal surges as you imagine what this beast would feel like inside you, and quickly start to peak.  [else]You gasp a little as the slime's massive arms suddenly grab your [hips] and press you down against its body, and another bulge pushes out between your legs to force your hand away.  Instead of sprouting a second penis, however, the creature starts to gently rock you back and forth along it, eliciting a moan escaping your mouth as the soft material slides delightfully against your nethers.  This, and the aphrodisiac effects of its natural secretions, quickly bring you to your peak.  [/if][if ((cockTotal() > 0))][if ((cockTotal() > 1))]You feel your [cocks] surge to their full size as the slime works you over.  They quickly begin to throb and ache for release, a need made only more pressing by your desire to have it fondled.  [if ((biggestTitSize() == 0))]You delicately grasp the head of one of your cocks, your hand slick with the fluids of yourself and of the creature.  The combination of the creature's movements and your own quickly overwhelms you.[/if][else]You feel your [cock] surge to full size as the slime works you over.  It begins to throb and ache for release, a need made only more pressing by your desire to have it fondled.  [if ((biggestTitSize() == 0))]You delicately grasp the head of your [cock], your hand slick with the fluids of yourself and of the creature.  The combination of the creature's movements and your own quickly overwhelms you.[/if][/if][/if]

Finally, you feel a tsunami of pleasure begin to wash over you as you orgasm, and as your entire body shakes you unconsciously try to squeeze the creature between your legs.  It pulls back slightly and with a final mighty pulse, a green fluid explodes from the tip of its [monster cockshort], splashing over your entire body.  Everywhere it touches seems to catch fire with pleasure and your already reeling mind almost collapses, and you let yourself fall back against the slime's body as wave after wave of pleasure flows through you.  [if ((cockTotal() > 0))][if ((cockTotal() > 1))]You let out a strangled gasp as your body, already straining from exertion, shudders again as your [cocks] explodes into orgasm, showering both you and the creature in jizz.  [else]You let out a strangled gasp as your body, already straining from exertion, shudders again as your [cock] explodes into orgasm, sending a jet of your warm jizz into the air.  [/if][/if]When you open your eyes you notice that the creature's erection has disappeared, and the almost predatory calm it possessed when you first encountered it has returned, though different somehow.

<<<SCENE>>>
---
id: "green_slime_scene.service_low_corruption_high_lust__tits_f"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:261"
todo: 1
---
Your other hand finds its way to your [allbreasts], and you begin to grope yourself as you grip the creature's shaft and stroke it from crown to root.  As the pulsing of the beast's mass becomes more pronounced so does its appearance, and it takes on the distinct look of a human penis.  Grinning you pull it towards you a bit and rapidly stroke the shaft with one hand while working the cock's head with the other, making the slime buck slightly, pulsing within your hands.  Without warning, its wide arms reach up, one reaching across your breasts while the other drapes across your thighs, the hand going for your [vag].  [if ((biggestTitSize() > 8))]Its hand expands, struggling to cover all of your [allbreasts], [else][if ((biggestTitSize() > 3))]Its hand expands and gently covers your [allbreasts], [else]Its hand easily smothers your [allbreasts], [/if][/if]and you stop for a moment until the slime tweaks one of your [nipple], prompting you to begin rubbing it again.  The hand on your breasts expertly massages them with what feels like dozens of fingers as the other gently runs a finger over your gash.  Looking down, you realize that the slime doesn't appear to be moving at all - it is shifting its own mass to massage you, creating a feeling like nothing you've ever experienced!  A bead of realization dawns on you just before you feel it hit, the surprise making you squeeze and twist at the head of the slime's cock.

<<<SCENE>>>
---
id: "green_slime_scene.ooze_rapes_you_orally__resist"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:554"
todo: 1
---
You close your mouth tightly as the penis rubs against your face, the soft, moist skin leaving a trace of green fluid around your mouth.  You try to turn away, and the thing forms a third arm from its chest, pressing it over your mouth.  [if (((player.inte > player.tou) && !(todo("sceneHunter.other"))))]You force yourself to keep your mouth shut in spite of the lack of air, holding out for as long as you can.  Eventually you become light-headed, and pass out.  When you wake up there is no trace of the creature, save for the fluid covering your mouth, chest, and the ground around you.[else]You force yourself to keep your mouth shut in spite of the lack of air, holding out for as long as you can.  Eventually you become light-headed, and instinctively open your mouth to gasp for air.  As soon as you do the creature rams its member into your mouth, thankfully releasing its grip on your face as it does.  You choke for a moment as the beast fills your mouth, thankfully pausing while you catch your breath.
As soon as you've steadied yourself you feel the thing begin to move again, its shaft slowly forcing its way down your throat.  In spite of its apparent size it easily squeezes to fit the size and contour of your mouth and then throat.  Your eyes widen slightly as it slides deeper and deeper, feeling tight in your throat.  You instinctively reach up to your face and throat, but find yourself completely unable to either push it away or keep it from forcing its way deeper.  Feeling at your throat you realize with a little bit of shock that it's bulging ever so slightly from the cock down your throat.  Eventually you take its foot, and a half long shaft nearly to the hilt before it stops, then begins to pull back  as it rapes your mouth and throat.You squirm under the slime as it begins to thrust faster and faster, and soon its shaft begins to throb powerfully, pressing even further out against your throat.  Eventually the thing takes a final powerful thrust into your mouth and arches its back, releasing a powerful torrent of fluid directly into your stomach.  After several strong spurts the thing begins to pull out, pausing as the head of its cock reaches your mouth to fill it with another powerful blast.  You try to avoid swallowing, but the suddenness and sheer amount of it forces a bit down your throat.  The thing eventually pulls all the way out, and you cough as you eject the remaining juice.
The beast moves off of you, and you roll over onto your hands and knees, coughing and spitting up green fluid as you recover your senses.  When you finish you look around for the creature but find no traces of it except the fluid on the ground and a slight taste of mint in your mouth.[/if][do fx sexReward("vaginalFluids", "Lips")][do fx refillHunger(35)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.ooze_rapes_you_orally__let"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:543"
todo: 0
---
You make only minor attempts to thwart the creature as it forces its way between your lips, not exactly aroused by its decision but certainly glad that it didn't decide to kill you.  Its member squishes, deforms, and expands to conform to the shape of your mouth as it begins to pump your mouth, going deeper with each stroke.  You brace yourself as it pauses at your lips for a moment before slowly pushing deeper and deeper into your mouth, and then your throat.  You almost feel yourself gag, but find that the creature's unique material helps it to avoid this reaction.  The creature keeps pushing until your nose presses against its main body and holds there for a moment, its cock filling your mouth and throat entirely.
It pulls out just as suddenly, leaving you gasping, leaving a thin trail of green fluid across your face as it pulls away.  Shifting its weight slightly it begins to explore your mouth and lips with one of its hands, and you realize that the creature tastes just slightly of mint.  After a moment it returns its cock to your mouth, thrusting quickly and deeply to again fill your throat, and this time begins pumping your face in earnest.  It begins to throb in your throat, slowly expanding and contracting in a steady, and quickening, rhythm.  You can feel its arousal grow with every thrust, and in spite of yourself, get caught up in the creature's desires.
Without warning the creature leans forward, grabs you head, and pulls forward as it thrusts, forcing your face into its soft body as its cock goes as deep as it can possibly go.  Its cock practically shivers as you steel yourself for what's about to come, but the creature pulls you off, a powerful blast of thin, green fluid catching you in the face as soon as your mouth is empty.  You try to push your head forward to catch the thing's load more out of instinct than conscious thought, only to have it hold you back as it releases several powerful torrents of ejaculate onto your face.
The beast moves off of you, and you roll over onto your hands and knees, coughing and spitting up green fluid as you recover your senses.  When you finish you look around for the creature but find no traces of it except the fluid on the ground and a slight taste of mint in your mouth.[do fx sexReward("vaginalFluids", "Lips")][do fx refillHunger(15)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp]

<<<SCENE>>>
---
id: "green_slime_scene.ooze_rapes_you_orally__suck"
npc: "green_slime_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/GreenSlimeScene.as:515"
todo: 0
---
You lick the tip with more than a little bit of delight, noticing that the creature's skin is somewhat velvety, with a hint of a minty taste to it.  The thing obligingly runs its length along your face as you tease it with your tongue, enjoying its mild taste as it leaves traces of greenish fluids on your face.  Eventually the beast pulls back and rests its tip against your lips, nudging you several times to get you to open your mouth wide before pushing inside your mouth.
It pistons the head of its shaft back and forth in your mouth for a bit as you rock your head back and forth and suck on it.  A pleasant tingle starts in your mouth, and the thing pushes itself to the back of your throat and holds it there, making you squirm in anticipation.  It pulls back slowly, then fiercely thrusts forward.  You feel the soft material of its member squeeze into your throat and contort to perfectly fill you, going deeper and deeper until the bulk of its body is just a few inches away from your face.
[if ((cockTotal() > 0))][if ((player.lust > 40))]Your erect [cocks] throbs as you work the creature, a surge of even greater arousal flowing through your body.  You feel almost desperate for release and even thrust your hips impotently against the empty air, wishing for some form of release.  You try to reach for yourself to masturbate, but find yourself unable to reach around the slime's massive bulk.  [else]You feel your [cocks] begin to harden just slightly as you work the creature, a surge of arousal flowing through your body.[/if][/if][if ((vaginaCount() > 0))]Your [vagina] [if ((cockTotal() > 0))]also [/if]grows wet as you work the creature, a surge of arousal flowing through your body.  You rub your thighs together and moan into the creatures cock, desperate to be touched by something.[if (((cockTotal() < 1) || (player.lust <= 40)))]You try to reach for yourself to masturbate, but find yourself unable to reach around the slime's massive bulk.[/if][/if]The slime lets itself rest in your throat for a moment, and you relish the feeling of it pressing against the inside of your throat, and your entire body begins to tingle with arousal.  Before long you find yourself moving with the creature, and before long you're taking its cock all the way into your throat, pressing your nose up against it as you try to coax if further into you.  The slime speeds up and begins to throb inside you, each pulse of its cock making your throat feel even tighter, but never quite enough to be painful.
With a final strong thrust the thing rams your face against its hips, and you feel a surge of fluid flow down its member and explode into your stomach.  It releases several spurts of fluid into your gullet before it begins to draw out, dribbling fluid into your throat.  It pauses as it pulls its cock head into your mouth and releases a final blast of fluid, which you quickly swallow as it pulls out.  It releases a few final spurts onto your face as it begins to withdraw, and you lick your lips and begin to rub the fluid into your skin.  [if ((player.lust > 40))]The creature withdraws as you begin to masturbate, furiously working yourself to a quick, but powerful, orgasm.  By the time you recover, it is long gone.[do fx sexReward("vaginalFluids")][else]The creature withdraws while you're distracted, leaving no traces of its presence save for what it left on your body.[/if][do fx sexReward("vaginalFluids")][do fx refillHunger(35)][do stat lib += 2][do stat sens += 2][do stat lust += 10][do goto @camp]

<<<SCENE>>>
---
id: "sword_in_stone.find_sword_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_sword_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:11"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a sword lodged hilt-deep in the trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate the entire blade.  Nothing protrudes from the far side at all.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the sword.  The hilt itself appears made of bronze, with gold inlays along the outside of the handguard.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this sword must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken sword scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BSwordBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_sword_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:27"
todo: 0
---
[if ((player.cor >= 25))]You grip the handle with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the sword remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the handle with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the sword slips free.  The tip buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the sword easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the sword free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The blade itself is three and a half feet of the purest, shining steel you have ever seen.  It truly is a beautiful blade.

[do stat lust += -(15)][do fx takeItem("B_SWORD")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedSword", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.find_bow_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_bow_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:54"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a bow embeded in trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate the entire handle.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the bow.  The handle itself appears made of bronze, with gold inlays along the outside of the handle.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this bow must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken bow scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BBowBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_bow_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:70"
todo: 0
---
[if ((player.cor >= 25))]You grip the handle with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the bow remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the handle with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the bow slips free.  One of it sharp tips buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the bow easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the bow free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The bow itself is three and a half feet of the purest, wood you have ever seen.  It truly is a beautiful bow.

[do stat lust += -(15)][do fx takeItem("BEA_BOW")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedBow", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.find_staff_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_staff_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:97"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a staff lodged halfway in the trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate the entire shaft.  Nothing protrudes from the far side at all.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the staff.  The hilt itself appears made of bronze, with gold inlays along the outside of the handguard.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this staff must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken staff scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BStaffBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_staff_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:113"
todo: 0
---
[if ((player.cor >= 25))]You grip the handle with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the staff remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the handle with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the staff slips free.  The tip buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the staff easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the staff free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The staff itself is four and a half feet of the purest, shining steel you have ever seen.  It truly is a beautiful staff.

[do stat lust += -(15)][do fx takeItem("B_STAFF")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedStaff", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.find_shield_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_shield_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:140"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a shield embeded halfway in trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate half of the shield disc.  Nothing protrudes from the far side at all.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the shield.  The outer layer itself appears made of bronze, with gold inlays along the edges.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this shield must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken shield scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BShieldBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_shield_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:156"
todo: 0
---
[if ((player.cor >= 25))]You grip the shield with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the shield remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the shield with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the shield slips free.  The edge buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the shield easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the shield free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The shield itself is made from purest, shining steel you have ever seen.  It truly is a beautiful shield.

[do stat lust += -(15)][do fx takeItem("BSHIELD")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedShield", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.find_whip_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_whip_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:183"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a whip lodged halfway in the trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate the entire thong.  Nothing protrudes from the far side at all.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the whip.  The handle itself appears made of bronze, with gold inlays along the outside of the handguard.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this whip must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken whip scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BWhipBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_whip_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:199"
todo: 0
---
[if ((player.cor >= 25))]You grip the whip with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the whip remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the whip with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the whip slips free.  The fall buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the whip easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the whip free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The whip itself is made from purest, shining leather you have ever seen.  It truly is a beautiful whip.

[do stat lust += -(15)][do fx takeItem("B_WHIP")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedWhip", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.find_fly_whisk_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "sword_in_stone.try_to_take_fly_whisk_in_stone", "if": "((flag.FACTORY_SHUTDOWN < 2))"}, {"label": "No", "goto": "@camp", "if": "((flag.FACTORY_SHUTDOWN < 2))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:226"
todo: 0
---
[if ((flag.FACTORY_SHUTDOWN < 2))]While walking along the lake, the glint of metal catches your eye.  You drop into a combat stance, readying your [weapon] for another fight.   Your eyes dart about, searching for the source of the light. You feel rather foolish when you locate the source of the reflection.  It came from a fly-whisk lodged halfway in the trunk of a tree.  You relax a bit, approaching the odd sight to get a better look.

The tree is thick enough to encapsulate the entire thong.  Nothing protrudes from the far side at all.  In another odd twist, there is not any sap leaking around the undamaged bark that surrounds the fly-whisk.  The handle itself appears made of bronze, with gold inlays along the outside of the handguard.  Looking closer, you realize they portray a stylized figure battling a horde of demons.  The handle is wrapped tightly with rugged leather that still looks brand new in spite of how long this fly-whisk must have been here for the tree to grow so thoroughly around it.

You suppose you could try to pull it free, do you?[else]While walking along the lake, a massive tree catches your eye.  You carefully circle some bushes, wary of an ambush as you get closer.   As you close the distance, it becomes clear the tree is terribly corrupt.  It weeps black sap from gnashing mouths and clenching distorting twats.  The very center of the tree has a massive knot, as if it had sustained a massive injury there.  You decide to avoid it, given the hungry-looking nature of its mouths, but before you depart you spot the pieces of a broken fly-whisk scattered around the trunk, completely covered in rust.[do fx createStatusEffect("BFlyWhiskBroken", 0, 0, 0, 0)][/if]

<<<SCENE>>>
---
id: "sword_in_stone.try_to_take_fly_whisk_in_stone"
npc: "sword_in_stone"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Lake/SwordInStone.as:242"
todo: 0
---
[if ((player.cor >= 25))]You grip the fly-whisk with both hands and [if ((player.str > 70))]pull mightily, making the tree strain and groan from the force, [/if][if (((player.str <= 70) && (player.str >= 40)))]pull hard, feeling your muscles tighten from the strain, [/if][if ((player.str < 40))]pull as hard as you can, [/if]but the fly-whisk remains stubbornly lodged in its arboreal home.  Frustrated, you give up and resolve to try later.[else]You grip the fly-whisk with both hands and [if ((player.str > 70))]pull so hard you fall on your ass when the fly-whisk slips free.  The fall buries itself a few inches from your head.  You count yourself lucky and stand up.  [/if][if (((player.str <= 70) && (player.str >= 40)))]give a mighty pull and nearly fall over as the fly-whisk easily slides free from the tree.  [/if][if ((player.str < 40))]easily pull the fly-whisk free, surprising yourself with how easy it was to remove.  [/if]Remarkably the tree's trunk is entirely intact.  While marveling at this new development, a leaf brushes your shoulder.  You look up and watch as every single leaf turns from healthy green, to brilliant orange, and finally changes to brown.  The leaves rain down around you, covering the ground in dead plant-matter, leaving you alone with the withering skeleton of a dead tree.  The sight saddens you, though you cannot fathom why.

The fly-whisk itself is made from purest, shining leather you have ever seen.  It truly is a beautiful fly-whisk.

[do stat lust += -(15)][do fx takeItem("B_FLYWHISK")][do goto @camp][if (status.BlessedItemAtTheLake)][do fx addStatusValue("BlessedItemAtTheLake", 1, 1)][else][do fx createStatusEffect("BlessedItemAtTheLake", 1, 0, 0, 0)][/if][do fx createStatusEffect("TookBlessedFlyWhisk", 0, 0, 0, 0)][/if]
