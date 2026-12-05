---
id: "petrify_imp"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "false", "then": ["goto @camp"], "else": []}, {"op": "if", "cond": "flag.coc_imps_petrified <= 0", "then": ["flag coc_imps_petrified = 0"], "else": []}, "flag coc_imps_petrified += 1", "flag coc_basilisk_resistance_tracker += 10"]
choices: [{"label": "Take Statue", "goto": "@camp"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:2092"
todo: 12
---

[if (false)]You decide to teach this imp and his buddies a lesson that won't be forgotten. You grab the imp roughly, making sure you have his attention as you make eye contact. The imp struggles in your grasp and manages to struggle himself free.

Perhaps your should have beaten him down a little[(monster.HPRatio() < 1 ? " more" : "")], before you've attempted the turn him into a statue?[/if][if (flag.coc_imps_petrified <= 0)]As you look at the imp before you, [winText] you feel disgusted. These vermin keep trying to invade your camp and fuck you senseless [skullText]

You think back to your explorations in the high mountains, the dangers of the peaks keeping these creatures far away. Even you have been deterred by the shrill harpies with their talons and the treacherous basilisks petrification. You then smirk, a brilliant [if (corruption >= 30) malicious] idea coming to mind. Thanks to [benoitE] you have basilisk eyes, surely the petrification you suffered at their hands before would deter these corrupt spawn as it has you.

You blink slowly and ready yourself, grabbing the imp by the scruff of his neck. He seems confused [winText2] as you align him with your gaze. As you make direct eye contact he flinches and freezes, mesmerised by your gaze. You feel a link form from the edge of your mind to the imps, like a slowly flowing waterfall, it crashing into him full force.

You remember how the basilisks used this compulsion to keep your gaze while your body slowly turned to stone, the soothing feeling and the hushed and raspy whisper swaddling you as the stone did. You start to feed your thoughts over to the imp, calming him with your words, telling him to keep looking into your eyes and to let all his worries just fade away. To embrace the feeling of being cocooned and the warmth your gaze brings from the cold he feels. You watch somewhat surprised as he shudders when he tries to look away, as if a bitter winter wind had rushed against him.

You see his eyes start to become glassy and know it is time. You blink once, the small loss of eye contact making him whine pitifully. As you meet his eyes again, a layer of marble starting to form at his feet. You let go of him and he remains in front of you, as if supported by puppet strings, and you are the stage master. The stone continues to creep up his frame, his limbs hardening into place as it does. Soon his legs are covered and his midsection follows swiftly.

You shut the link between you with a smirk, watching as his dazed expression fades. When he groggily looks down he begins to shout, trying to free himself with all his might, though with his legs completely turned and the stone rapidly rising you know he has no chance. The stone has almost formed up to his shoulders now, his arms feeling leaden as he struggles fruitlessly. You watch in fascination as the imp is consumed by the stone, his cursing fading into nothingness, while his expression of rage and terror is trapped on his face for eternity.

Once you are sure the imp is truly transfigured you reach out to touch the statue. Your fingers are met with smooth, cool stone and as you push it gently, you realise the statue is quite solid.[else]You decide to teach this imp and his buddies a lesson that won't be forgotten. You grab the imp roughly, making sure you have his attention as you make eye contact. The imp struggles in your grasp but as you slowly blink, your gaze now fully on him, you feel him stiffen. He becomes sluggish and finds it hard to resist as your mind reaches into his. As you soothe the imp with nonsense you see his will to fight begin to ebb away. Your calming speech washes over him as his gaze becomes unfocused, his eyes not leaving yours out of imagined consequences.

You blink and let your gaze reach its full power, the imp making a pathetic whimper as you leave its mind silent for that split second. A layer of marble starts to engulf his feet, crawling up his frame the longer he looks into those glossy eyes of yours. You see the stone begin to harden as it creeps over his legs and let the link to his mind go with a sudden jolt. He comes back around as the stone begins to coat his midsection, startled into a panic by the sight of his now solidified lower body.

No matter how much he struggles against the stone, it won't budge, his eyes wide as he look at you. He curses and rants at you before lapsing into begging, pleading with you to let him go. His pleas fall upon deaf ears of course, a champion would never give perverted vermin mercy when they would never offer it back. As the stone reaches his neck you simply watch, curious of what expression the statue will have when it's all over. As your gaze finishes petrifying the imp you ready yourself for the [if (strength < 90) long] trip back.[/if]
