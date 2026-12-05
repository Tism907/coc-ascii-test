<<<PACK>>>
<<<SCENE>>>
---
id: "valkyrie_scene.lose_to_valkyrie"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:14"
todo: 0
---
Unable to resist [if ((player.hp <= 0))]her onslaught[else]your rising lust[/if], you collapse to your knees, utterly at the valkyrie’s mercy.  She plants her spear in the ground, just inches from your head, and rolls you onto your back with her foot. 

[if ((monster.lust >= 70))]The valkyrie stands over you, her thin skirt already soaked with the arousal you inflicted upon her. She swings one of her long legs over your head, letting you get a good look at her slick, tight cunt before she drops down atop you, smashing your face into her slit. "*You [if (gender() != 2)]bastard[else]bitch[/if], trying to turn a valiant warrior into a drooling pile of lust. I won’t allow it -- you’ll finish what you started, weakling. Now lick!*

Too [if ((player.hp <= 0))]beaten[else]lusty[/if] to put up any kind of a fight against your opponent, especially in this position, you don’t have much choice but to do as she asks. Your tongue snakes out, taking an experimental flick at the wet gash of the valkyrie’s vagina. Her thighs are already utterly soaked with her lust, and probing her lips sends your tongue back coated with her lubricant. 

Apparently such a tentative lick wasn’t enough for the warrior woman, though; she squats down lower on your face, grinding her wet cunny across your face. You sputter and gasp, trying to breath under her assault, but find it difficult with her constant grinding and moving. Resigned, you grasp her hips to steady her and dig in, shooting your tongue as deep into her cunt as it will go. The valkyrie moans, grasping your shoulders to steady herself as you begin your work in earnest, giving her slit quick flicks and little bites.

Soon, your face is coated with her fem-juices, and you can feel your winged captor beginning to shake and shudder as you tongue-fuck her. You redouble your efforts, hoping to get her off as quickly as possible. You move your head up as far as you can with her sitting on it, giving yourself a clear line of tongue to her tiny pleasure buzzer. You put your lips to it and give her clit a hard suck, running your wet tongue all across it as you do.

You're rewarded by a high scream from the valkyrie and a sudden gush of femcum that squirts from her slick cunt, splattering across your chest and neck. Moaning, the girl gasps your shoulders and slams her hips into your face, grinding against you until you’re utterly soaked with her cum. By the time she’s finished, you feel light-headed from the overwhelming scent of musk and sex surrounded the two of you, but she finally lets you go and stands.

"*Hmm, not bad for a lusty pervert,*" she laughs, trying awkwardly to straighten out her sodden skirt. "*Maybe. . . Maybe I’ll let you do that again sometime. If you’re lucky.*"

Before you can respond, she reaches over and nicks [$ round(player.gems)] gems from you and launches off into the sky. Half-dazed by lust of your own, you stagger to your feet and head back to camp.

[do stat lust += 50][do stat gems -= round(player.gems)][do goto @camp][else]With one swift, contemptuous kick to the head, she knocks you right out.  You are utterly freezing after such long exposure to the cold.[if ((player.str > 50))][do fx addCurse("str", 1, 2)][/if][do fx addCurse("str", 1, 2)][if ((player.spe > 50))][do fx addCurse("spe", 1, 2)][/if][do fx addCurse("spe", 1, 2)][do goto @camp][/if]

<<<SCENE>>>
---
id: "valkyrie_scene.lose_to_valkyrie_forced_oral"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:32"
todo: 0
---
The valkyrie stands over you, her thin skirt already soaked with the arousal you inflicted upon her. She swings one of her long legs over your head, letting you get a good look at her slick, tight cunt before she drops down atop you, smashing your face into her slit. "*You [if (gender() != 2)]bastard[else]bitch[/if], trying to turn a valiant warrior into a drooling pile of lust. I won’t allow it -- you’ll finish what you started, weakling. Now lick!*

Too [if ((player.hp <= 0))]beaten[else]lusty[/if] to put up any kind of a fight against your opponent, especially in this position, you don’t have much choice but to do as she asks. Your tongue snakes out, taking an experimental flick at the wet gash of the valkyrie’s vagina. Her thighs are already utterly soaked with her lust, and probing her lips sends your tongue back coated with her lubricant. 

Apparently such a tentative lick wasn’t enough for the warrior woman, though; she squats down lower on your face, grinding her wet cunny across your face. You sputter and gasp, trying to breath under her assault, but find it difficult with her constant grinding and moving. Resigned, you grasp her hips to steady her and dig in, shooting your tongue as deep into her cunt as it will go. The valkyrie moans, grasping your shoulders to steady herself as you begin your work in earnest, giving her slit quick flicks and little bites.

Soon, your face is coated with her fem-juices, and you can feel your winged captor beginning to shake and shudder as you tongue-fuck her. You redouble your efforts, hoping to get her off as quickly as possible. You move your head up as far as you can with her sitting on it, giving yourself a clear line of tongue to her tiny pleasure buzzer. You put your lips to it and give her clit a hard suck, running your wet tongue all across it as you do.

You're rewarded by a high scream from the valkyrie and a sudden gush of femcum that squirts from her slick cunt, splattering across your chest and neck. Moaning, the girl gasps your shoulders and slams her hips into your face, grinding against you until you’re utterly soaked with her cum. By the time she’s finished, you feel light-headed from the overwhelming scent of musk and sex surrounded the two of you, but she finally lets you go and stands.

"*Hmm, not bad for a lusty pervert,*" she laughs, trying awkwardly to straighten out her sodden skirt. "*Maybe. . . Maybe I’ll let you do that again sometime. If you’re lucky.*"

Before you can respond, she reaches over and nicks [$ round(player.gems)] gems from you and launches off into the sky. Half-dazed by lust of your own, you stagger to your feet and head back to camp.

[do stat lust += 50][do stat gems -= round(player.gems)][do goto @camp]

<<<SCENE>>>
---
id: "valkyrie_scene.win_against_valkyrie"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: [{"label": "Aerial Fuck", "goto": "valkyrie_scene.valkyrie_aerial_fuck", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "Anal Fuck", "goto": "valkyrie_scene.valkyrie_anal_fuck", "if": "((player.lust >= 33)) && (hasCock())"}, {"label": "Get Licked", "goto": "valkyrie_scene.valkyrie_licks_you", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Scissor", "goto": "valkyrie_scene.valkyrie_scissor", "if": "((player.lust >= 33)) && (hasVagina())"}, {"label": "Leave", "goto": "@camp", "if": "((player.lust >= 33))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:53"
todo: 0
---
[if ((monster.hp <= 0))]Beaten and bloodied, the valkyrie stumbles for a moment before dropping her spear and shield.  She kneels before you, head bowed low enough that her long hair brushes the icy ground. [else]Unable to contain her arousal, the valkyrie drops her weapons and collapses onto her knees, slipping a hand into her short skirt. [/if]"*I submit,*" she concedes weakly, avoiding eye contact with you.  "*I was too weak to defeat you, it seems.  Do with me what you will. *"[if ((player.lust >= 33))][else]You're not aroused enough to rape her.[do goto @camp][/if]

<<<SCENE>>>
---
id: "valkyrie_scene.valkyrie_aerial_fuck"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:74"
todo: 1
---
Standing over the defeated valkyrie, your eyes alight to her great white wings. They’re certainly powerful enough to keep a strong, fully armored woman aloft. . . So why not both of you? You haul the warrior woman to her feet, free your [cock] from your [armor], and grip her in a tight embrace. You give her a hard slap on the ass and tell her to fly.

She hesitates for just a moment, prompting another harsh spank. Unable to resist your desires, the defeated girl unfolds her powerful wings and with a mighty flap, launches into the air. You soar on high, quickly rising above the icy wastes to look down upon the northern reaches of Mareth far below you. You can see other creatures roaming the wastes -- giants and vikings and other, low-flying valkyries, looking like little more than ants beneath you. The realization of your height over the world, combined with the closeness of the valkyrie girl, her breasts heaving into your chest and her breath hot on your cheek, serve to make your [cock] rock hard between the two of you, sandwiched snugly between your bellies.

Suddenly, you realize that without letting go of the girl, you aren’t liable to get your dick inside her. Well, shit. You lock eyes with the valkyrie, who gives you a shy smile and, to your surprise, wraps her arms tightly around you. You decide to trust her, and free one of your hands from her. You grab your [cock] and lift her skirt, guiding it smoothly into her wet and waiting cunt. She gasps as you enter her tight passage, and you quickly grab her again before she can forget to hold onto you.

Now inside her, you command the valkyrie to fly as fast as she can to wherever she’d like to go. She smiles and nods, giving her wings a mighty thrust toward the ocean. When she does, her vaginal muscles contract hard around your cock, squeezing you wonderfully with each beat of her powerful wings. You hold onto the valkyrie for dear life, kissing and caressing her soft neck and cheeks as she flies, letting each of her graceful motions gently massaging your dick.

She seems to be taking no little pleasure from flying full, either, and is soon moaning lewdly into your neck, abandoning her once-proud visage for that of a lusty maid. She wraps her legs around your waist, burying just a little more of your cock inside her until [if ((biggestCockArea() >= 16))]she can take no more of you.  [else]there is no more of you to take.  [/if]You return the favor, starting to buck your hips into her contracting passage, fucking her with quick, short strokes that keep the two of you close together.

"*I... Gotta land,*" she moans. Her muscles are contracting harder and faster now, and you can feel her slick fem-juice now leaking out around your prick. You give her a little nod, already close to the edge yourself, but it looks like it’s too late! The girl screams, clamping down hard on your cock as she cums, squirting her juices onto her thighs and yours. The mid-air orgasm, however, causes her to forget her wings, and soon you’re plummeting toward the earth!

You scream, half in pleasure and half in terror as your cock unloads inside her, pumping your hot load into her sodden box as the icy ground rises up to meet you. 

[do fx sexReward("vaginalFluids", "Dick")][if (todo("player.canFly()"))]You try to beat your own wings to save yourself, but you have too much momentum, and the valkyrie in all her heavy armor is completely entwined around you, refusing to let go as you both cum.

[else]You clutch at the valkyrie and brace for the inevitable, cumming more and more inside her despite your impending doom.

[/if]Then suddenly, the valkyrie spreads her wings and flies, pulling up with so little room to spare that you can feel your cheek brush the snow. Panting, she flaps her wings one last time before setting the two of you down on the coast, overlooking the glacial drop into the frigid water.

You shudder, reeling from the orgasm and near - death experience at the same time. No less exhausted, the valkyrie collapses onto you, her head coming to rest on your lap. It seems you made a good impression on the valkyrie as she drifts off to sleep, your cum and hers pooling between her legs. You fish a blanket (and a few gems) out of her pack, cover her up as best you can, and stumble on back to camp.[do goto @camp]

<<<SCENE>>>
---
id: "valkyrie_scene.valkyrie_anal_fuck"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:95"
todo: 0
---
You grab the defeated valkyrie by the hair and push her down onto all fours. She groans as you circle around behind her, giving her ass a hard slap. Defeated, though, she does not try to resist you as you kneel down behind her and flip up her skirt, revealing her lush ass cheeks, her slick cunt, and her tight, puckered little asshole. You reach into your [armor] and pull out your [cock], stroking yourself for warmth until your can get your shaft tucked in between the valkyrie’s butt.

You grab her hips and start to thrust upwards and back, slowly hotdogging the defeated girl’s ass, stopping only to slather a bit of her drooling cunt juices onto your shaft for some much-needed lubricant. You give her ass a quick, playful slap, making her reflexively squeeze down on your cock. Laughing, you get into a nice rhythm, spanking her once every few thrusts to get a little extra thrill out of her.

To your surprise, the valkyrie looks over her shoulder and, face flush with anxious lust, whispers, "*Well. . . What are you waiting for, huh? Just. . . stick it in already!*"

Well, if she’s so eager. You lean back and thrust in, slamming your [cock] into her tight pucker. She had already tried to relax, but your sudden and forceful intrusion makes her clamp down hard, squeezing your shaft like a wet silken vice. You moan as you shove more and more of your shaft into her blessedly warm depths, feeding her ass your cock one inch at a time until [if ((biggestCockArea() >= 16))]you bottom out.  [else]hilt the valkyrie.  [/if]She screams in pleasure and pain as you hammer into her backdoor, but settles down once you’ve stopped your advance, unable to continue. Slowly, you begin to rock your hips into her, fucking her ass slow and gentle.

You smile as she begins to moan and wiggle her hips, finally getting into the assfuck you’re giving her. Now that she’s settled, you pick up the pace, starting to thrust faster and more forcefully. You keep your increase gradual, letting the valkyrie keep up so that by the time you’re roughly pounding her ass, she’s groping herself and yelling "Fuck me harder! Fuck me harder!" You oblige her, ramming her ass and resuming your spanking, abusing her tush until she’s screaming.

With such a tight, eager partner, you manage to last quite some time. Yet, all good things come to an end. With a mighty roar, you slam your cock as far into her as it will go and cum, painting her insides with your seed. She, too, climaxes as you fill her, her pucker squeezing you for everything you’re worth as her unused cunny squirts a bit of femcum onto her thighs and legs. Laughing gaily, you keep on pounding her ass until you’re utterly spent and deflating, and your partner has collapsed, her face buried in the snow.

You withdraw with a wet "POP!", and watch with a grin as your seed trickles out of her now-gaping anus, pooling with her own juices beneath her. You give her bruised, bright-red butt a gentle pat as you sheathe your cock back in your armor and head on back to camp, leaving your insensate lover in a cun-soaked heap on the ice.[do fx sexReward("no", "Dick")][do goto @camp]

<<<SCENE>>>
---
id: "valkyrie_scene.valkyrie_licks_you"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:111"
todo: 0
---
You decide to take advantage of the valkyrie girl’s kneeling state. You walk up to her and open the crotch of your [armor], revealing your [vagina]. Before she can react, you grab the back of her blonde head and mash her face into your cunt. You tell her to lick, and to your surprise, she does so without hesitation.

The girl’s tongue is surprisingly skilled. She quickly teases it across your clitty, making you moan with sudden pleasure right away. You can see her smirking beneath you as she begins to tease and play with your pleasure buzzer, using the flat of her tongue to tickle the sensitive flesh around it. You return her grin, urging her on with little pats of the head and shoulders, even reaching down to cup one of her perky breasts beneath her breastplate.

She finally slips her tongue in and starts to caress the walls of your [vagina], running her soft, warm tongue along your innermost depths with delightful speed and gentleness. You smile and run your hands through her long hair, stroking her as she grips your hips and buries her face in your twat, utterly submitting to your pleasure.

You begin to grind your slit into her face as she eats you out, rubbing your cunt along her nose and forehead to the beat of her tongue’s skillful ministrations. After a few blissful minutes of this, though, you feel one of her hands begin to creep forward. You give her a little nod as she peels apart the cheeks of your [ass] and runs the tip of a finger across your [asshole].

You let out a little gasp as the valkyrie slips a finger into your asshole. She makes a slow, steady progression inward, fingering your asshole gently as she picks up the pace of her tonguefucking. Through your innermost depths, you feel her tongue and finger nearly touch, separated by only the thinnest of walls. You shudder as they rub and caress each other through your vaginal wall, sending incredible, mind-rending spikes of pleasure up through your body.

You cannot resist her double attack for long. Grabbing the valkyrie’s head, you force her face between your legs, getting every last bit of her tongue inside you as you can as you climax, spraying your femcum all across her face[if (hasCock())] as your dick unloads, spraying her hair with your spunk[/if].

Utterly satisfied, you let the valkyrie go. She collapses, dragging her finger and tongue out of you before she face-plants in the snow. You giggle, giving her a pat on her cum-soaked head before grabbing a few of your gems and heading back to camp.[do fx sexReward("saliva", "Vaginal")][do goto @camp]

<<<SCENE>>>
---
id: "valkyrie_scene.valkyrie_scissor"
npc: "valkyrie_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Areas/Tundra/ValkyrieScene.as:126"
todo: 0
---
You gently push the kneeling valkyrie onto her back and unclasp your [armor] just enough to reveal your [vagina]. The girl squirms a bit, but a harsh word from you stops her in her tracks as you spread her legs and get in position. With ease, you heft one of her long legs over your shoulder, pressing her slick cunt against yours.You give her a little grin and begin to grind against her leg, rubbing your [vagina] along her thighs, feeling her smooth skin part your pussylips ever so slightly. Unwilling to just sit there, you’re gratified to see your partner begin to rub her own cunt against yours, returning your affections. Now that it’s a real two-way, you pick up the pace a little, settling into a good rhythm with the valkyrie.You reach over and, with a little help from your lover, unclasp her breastplate. Now guarded by only a thin shift, you grasp her perky breasts and begin to squeeze and fondle them, working in a few pinches to her tiny nipples and rough gropes as you play with her soft chest. She lets out a little gasp at each grope or tease, eventually returning the favor, sliding her hands into your [armor] and grabbing your [breasts]. She gives your nipples a hard tweak, eliciting a sharp hiss from your lips.You spend the next few minutes happily grinding and groping each other, but that doesn’t seem to quite do it for the valkyrie girl. She reaches up and, to your surprise, wraps you in a tight embrace. "*Please... Faster. I need this so badly...*" she admits, kissing your neck as she bucks her hips against you. Well, well. You happily agree to her request, picking up your pace until you’re well and truly fucking her, grinding your hips into each other as the valkyrie kisses and caresses you, surprisingly tender for someone who seemed so stoic and prideful a few minutes ago.You cup her cheeks and give her a kiss full on the lips. When you break it, she’s smiling beautifully. That smile and her pussy, stroking yours, sends you over the edge. You hold your winged lover tight and cum, moaning into her shoulder as you ride out a powerful orgasm. Still smiling, the valkyrie wraps her wings around you and lets out a little moan, and you feel her squirting onto you, soaking your already sodden crotch with her femspunk.Exhausted from the playful sex, the valkyrie collapses on her back, utterly spent. You give her a pat on the cheek and a quick kiss before grabbing a few gems and heading on back to camp. [do fx sexReward("vaginalFluids", "Vaginal")][do goto @camp]
