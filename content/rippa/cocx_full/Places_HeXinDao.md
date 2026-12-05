<<<PACK>>>
<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_main"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: [{"label": "Quest", "goto": "adventurer_guild.boardkeeper_yang_quest", "if": "(fn(\"adventurer_guild.playerInGuild\"))"}, {"label": "Talk", "goto": "adventurer_guild.boardkeeper_yang_talk", "if": "(fn(\"adventurer_guild.playerInGuild\"))"}, {"label": "Promotion", "goto": "adventurer_guild.boardkeeper_yang_promotion", "if": "((fn(\"adventurer_guild.playerInGuild\")) && (((todo(\"player.keyItemvX('Adventurer Guild: Copper plate', 1)\") > 1) || (todo(\"player.keyItemvX('Adventurer Guild: Iron plate', 1)\") > 1))))"}, {"label": "Sex", "goto": "adventurer_guild.boardkeeper_yang_sex", "if": "(fn(\"adventurer_guild.playerInGuild\"))"}, {"label": "Back", "goto": "journey_to_the_east.entering_inn__False", "if": "(fn(\"adventurer_guild.playerInGuild\"))"}, {"label": "GRJ", "goto": "adventurer_guild.boardkeeper_yang_golem_retrieval_job", "if": "((fn(\"adventurer_guild.playerInGuild\")) && (((flag.AURORA_LVL == 0.3) || ((flag.AURORA_LVL >= 0.6) && (flag.AURORA_LVL < 0.75)))))"}, {"label": "Decline", "goto": "adventurer_guild.no", "if": "(!(fn(\"adventurer_guild.playerInGuild\")))"}, {"label": "Join", "goto": "adventurer_guild.yes", "if": "(!(fn(\"adventurer_guild.playerInGuild\")))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:126"
todo: 2
---
[if (fn("adventurer_guild.playerInGuild"))]Yang the job handler wait at you arm crossed. She looks bored like she has been there all day.

"*So [name] how can I help you today? Here to talk jobs or something else?*"[else]You approach the board covered in colorful papers and the panda girl next to it smiles at you.

"*Well hello there! Are you looking for a job? I represent the adventurer guild and my organization could use more able bodied men and women like you.*"

An adventurer guild? What's the benefits?

"*Mareth is filled with perils, lost treasures and people in need of heroic assistance. By paying a small membership fee I can let you in on local events that could use your assistance and give you pointers to unplundered ruins. It’s only 5 spirit stones to join. Fame and treasure? All within your reach to grab.*"[/if]

<<<SCENE>>>
---
id: "adventurer_guild.no"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:150"
todo: 0
---
You aren’t interested in dungeon delving at the time. It's barely worth it while you're overburdened with your regular activities.

<<<SCENE>>>
---
id: "adventurer_guild.yes"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:155"
todo: 1
---
[if ((flag.SPIRIT_STONES < 5))]Yeah sure, you will join. Or rather you would like to but you lack the required spirit stones for the membership fee.

"*It's ok just go to Moga Hen, he should be able to exchange those gem of yours for the local currency.*"[do goto journey_to_the_east.entering_inn][else]Yeah sure, you will join. You handle the ursine woman the spirit stones and sign the papers.

"*Perfect, Just perfect. Let me hand you over your badge.*"

She picks up a small Copper colored plate and gives it to you.

"*Well as of now you are officially a member of the adventurer guild. Tell whenever you are ready ask for a quest and I will direct you to your target.*"

[do flag SPIRIT_STONES -= 5][do fx createKeyItem("Adventurer Guild: Copper plate", 0, 0, 0, 0)][do goto adventurer_guild.boardkeeper_yang_main][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: [{"label": "Imps", "goto": "adventurer_guild.boardkeeper_yang_quest_imps1"}, {"label": "Ferals(1)", "goto": "adventurer_guild.boardkeeper_yang_quest_ferals1"}, {"label": "Ferals(2)", "goto": "adventurer_guild.boardkeeper_yang_quest_ferals2"}, {"label": "Minotaurs", "goto": "adventurer_guild.boardkeeper_yang_quest_minotaurs"}, {"label": "Demons", "goto": "adventurer_guild.boardkeeper_yang_quest_demons1", "if": "((keyItem(\"Adventurer Guild: Iron plate\") >= 0))"}, {"label": "Gel", "goto": "adventurer_guild.boardkeeper_yang_quest_gel"}, {"label": "Chitin", "goto": "adventurer_guild.boardkeeper_yang_quest_chitin"}, {"label": "Ferals (C)", "goto": "adventurer_guild.boardkeeper_yang_quest_ezekiel1a", "if": "(((!(((flag.GALIA_LVL_UP == 0.53) || ((flag.GALIA_LVL_UP >= 0.5) && (flag.GALIA_TALKS > 0))))) && ((statusv(\"AdventureGuildQuests2\", 2) >= 2))) && (((flag.GALIA_LVL_UP >= 0.44) && (flag.GALIA_AFFECTION == 10))))"}, {"label": "Ferals (C)", "goto": "adventurer_guild.boardkeeper_yang_quest_ezekiel1", "if": "(((!(((flag.GALIA_LVL_UP == 0.53) || ((flag.GALIA_LVL_UP >= 0.5) && (flag.GALIA_TALKS > 0))))) && ((statusv(\"AdventureGuildQuests2\", 2) >= 2))) && !(((flag.GALIA_LVL_UP >= 0.44) && (flag.GALIA_AFFECTION == 10))))"}, {"label": "Back", "goto": "adventurer_guild.boardkeeper_yang_main"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:174"
todo: 0
---
The panda girl nods and allows you to browse the board.

"*Plenty of quest available. Which one will you take?*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_imps1"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:199"
todo: 1
---
[if (status.AdventureGuildQuests1)][if ((statusv("AdventureGuildQuests1", 1) > 6))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests1", 1) == 6))][if (item.IMPSKLL)]Yang examines the skulls to make sure they are imps and then nods.

"*Good job [name] here is your payment.*"

(**Gained 7 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 1, 1)][do fx addStatusValue("AdventureGuildQuests1", 1, 1)][do fx destroyItems("IMPSKLL", 5, true)][do flag SPIRIT_STONES += 7][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require 5 imps skulls, [name]. Get back to hunting.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 1) == 4))]Yang eyes you with keen interest then asks,

"*Would you actually be interested in something easier? Right now there's a bounty on imp slaying. Bring me back 5 imp skulls and I will see it through that you are properly rewarded.*"

[do fx addStatusValue("AdventureGuildQuests1", 1, 2)][else][if ((statusv("AdventureGuildQuests1", 1) == 3))][if (item.IMPSKLL)]Yang examines the skulls to make sure they are imps and then nods.

"*Good job [name], here's your payment: a special training scroll for increasing your innate potential.*"

(**Gained 1 Perk Point**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 1, 1)][do fx addStatusValue("AdventureGuildQuests1", 1, 1)][do fx destroyItems("IMPSKLL", 4, true)][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require 4 imps skulls, [name]. Get back to hunting.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 1) == 2))]Yang eyes you with keen interest then asks,

"*Would you actually be interested in something easier? Right now there's a bounty on imp slaying. Bring me back 4 imp skulls and I will see it through that you are properly rewarded.*"

[do fx addStatusValue("AdventureGuildQuests1", 1, 1)][else][if (item.IMPSKLL)]Yang examines the skulls to make sure they are imps and then nods.

"*Good job [name] here is your payment. By the way, I thought you may want to be able to sense corruption, can be useful to hunt demons. Here, have this amulet.*"

(**Acquired Demon Hunter Amulet!**)

(**Gained New Perk: Sense Corruption**)[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter1", 1, 1)][do fx addStatusValue("AdventureGuildQuests1", 1, 1)][do fx createKeyItem("Demon Hunter Amulet", 0, 0, 0, 0)][do fx createPerk("SenseCorruption", 0, 0, 0, 0)][do fx destroyItems("IMPSKLL", 3, true)][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require 3 imps skulls, [name]. Get back to hunting.*"

[/if][/if][/if][/if][/if][/if][else]Yang eyes you with keen interest then asks

"*Would you actually be interested in something easier? Right now there's a bounty on imp slaying. Bring me back 3 imp skulls and I will see it through that you are properly rewarded.*"

[if (!(status.AdventureGuildQuestsCounter1))][do fx createStatusEffect("AdventureGuildQuestsCounter1", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests1)][do fx addStatusValue("AdventureGuildQuests1", 1, 1)][else][do fx createStatusEffect("AdventureGuildQuests1", 1, 0, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ferals1"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:275"
todo: 1
---
[if ((statusv("AdventureGuildQuests2", 1) > 0))][if ((statusv("AdventureGuildQuests2", 1) > 6))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests2", 1) == 6))][if (item.SEVTENT)]You turn in the quest and Yang nods in appreciation.

"*Good job there. I hope those plants didn't prove too much trouble. Here's your payment.*"

(**Gained 8 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter2", 1, 1)][do fx addStatusValue("AdventureGuildQuests2", 1, 1)][do fx destroyItems("SEVTENT", 3, true)][do flag SPIRIT_STONES += 8][else]You try to turn in the quest, but Yang tells you you don’t have enough tentacles yet.

[/if][else][if ((statusv("AdventureGuildQuests2", 1) == 4))]"*Someone put up a bounty for slaying tentacle beasts. I would need... let's say 3 tentacles from those mishapen creatures as proof of your deed. Of course, you will be rewarded for the job.*"

[do fx addStatusValue("AdventureGuildQuests2", 1, 2)][else][if ((statusv("AdventureGuildQuests2", 1) == 3))][if (item.SEVTENT)]You turn in the quest and Yang nods in appreciation.

"*Good job [name], here's your payment: a special training scroll for increasing your innate potential.*"

(**Gained 1 Perk Point**)[do fx addStatusValue("AdventureGuildQuestsCounter2", 1, 1)][do fx addStatusValue("AdventureGuildQuests2", 1, 1)][do fx destroyItems("SEVTENT", 2, true)][else]You try to turn in the quest, but Yang tells you you don’t have enough tentacles yet.

[/if][else][if ((statusv("AdventureGuildQuests2", 1) == 2))]"*Someone put up a bounty for slaying tentacle beasts. I would need... let's say 2 tentacles from those mishapen creatures as proof of your deed. Of course, you will be rewarded for the job.*"

[do fx addStatusValue("AdventureGuildQuests2", 1, 1)][else][if (item.SEVTENT)]You turn in the quest and Yang nods in appreciation.

"*My my, I wasn’t sure I would ever see you back.*"

Seems she misjudged you then?

"*Everyone makes mistakes and plant assignments are way more dangerous than imps, you clearly outpaced expectation. Here's your payment. Some man told me to leave you this scroll as the reward... should help you sense the anger of your opponents, he said.*"

(**Gained New Perk: Sense Wrath**)[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter2", 1, 1)][do fx addStatusValue("AdventureGuildQuests2", 1, 1)][do fx createPerk("SenseWrath", 0, 0, 0, 0)][do fx destroyItems("SEVTENT", 1, true)][else]You try to turn in the quest, but Yang tells you you don’t have enough tentacles yet.

[/if][/if][/if][/if][/if][/if][else]"*Someone put up a bounty for slaying tentacle beast. I would need lets say 1 tentacle from those mishapen creature as proof of your deed. Of course you will be rewarded for the job.*"

You shrug and accept the job. Plants... what could go wrong?

[if (!(status.AdventureGuildQuestsCounter2))][do fx createStatusEffect("AdventureGuildQuestsCounter2", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests2)][do fx addStatusValue("AdventureGuildQuests2", 1, 1)][else][do fx createStatusEffect("AdventureGuildQuests2", 1, 0, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_demons1"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:340"
todo: 1
---
[if ((statusv("AdventureGuildQuests1", 2) > 0))][if ((statusv("AdventureGuildQuests1", 2) > 6))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests1", 2) == 6))][if (item.DEMSKLL)]You turn in the quest and Yang nods.

"*Good job as usual. Here's your payment.*"

(**Gained 8 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 2, 1)][do fx addStatusValue("AdventureGuildQuests1", 2, 1)][do fx destroyItems("DEMSKLL", 3, true)][do flag SPIRIT_STONES += 8][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require 3 demon skulls, [name]. Get back to hunting.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 2) == 4))]"*Hey, [name]. I happen to have a new higher grade job for you if you’re interested.*"

Of course you're interested, what’s the job?

"*See, it happens the town offers a generous sum for every demon slain. Bring me proof of the death of 3 demons.*"

[do fx addStatusValue("AdventureGuildQuests1", 2, 2)][else][if ((statusv("AdventureGuildQuests1", 2) == 3))][if (item.DEMSKLL)]You turn in the quest and Yang nods.

"*Good job [name], here's your payment: a special training scroll for increasing your innate potential.*"

(**Gained 1 Perk Point**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 2, 1)][do fx addStatusValue("AdventureGuildQuests1", 2, 1)][do fx destroyItems("DEMSKLL", 2, true)][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require 2 demon skulls, [name]. Get back to hunting.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 2) == 2))]"*Hey, [name]. I happen to have a new higher grade job for you if you’re interested.*"

Of course you're interested, what’s the job?

"*See, it happens the town offers a generous sum for every demon slain. Bring me proof of the death of 2 demons.*"

[do fx addStatusValue("AdventureGuildQuests1", 2, 1)][else][if (item.DEMSKLL)]You display the proof of your victory.

"*Nice job, [name]. So about that special reward. It happens a traveling demon hunter has agreed to train whoever would kill demons in the art of slaying. Chika, would you please come over? [Name] cleared your bounty.*"

Chika appears to be a rattel morph with an eyepatch. Rattel, or honey badgers, are known for their ferocity; the set of throwing daggers and poison flasks hanging from her belt, the pair of scimitars on her side and the crossbow on her back tells everything you need about her, she's clearly an expert killer. Chika's gaze goes through you and the inflexibility and sternness of it leaves you somewhat intimidated.

"*Doesn’t look like much... Ye sure [he] smoked the targets?*"

Yang goes by the affirmative.

"*Ye and I are going to have a lot of dealings in the future. But first I want ya to follow me out in the town training area. I have a few things I would like to teach ye.*"

You spend the four next hours with the rattel morph learning new demon killing tricks. By the end of your training you have accumulated a good bank of knowledge on demon weak points and how to exploit them. Chika leaves by the end, warning that you and her will eventually meet again.

(**Gained New Perk: Demon Slayer**)[if ((keyItem("Adventurer Guild: Iron plate") >= 0))][do fx addKeyValue("Adventurer Guild: Iron plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter1", 2, 1)][do fx addStatusValue("AdventureGuildQuests1", 2, 1)][do fx createPerk("DemonSlayer", 0.1, 0, 0, 0)][do fx destroyItems("DEMSKLL", 1, true)][else]The panda taps her foot on the ground.

"*I thought I had been clear the bounty require a demon skull, [name]. Get back to hunting.*"

[/if][/if][/if][/if][/if][/if][else]"*Hey, [name]. I happen to have a new higher grade job for you if you’re interested.*"

Of course you're interested, what’s the job?

"*See, it happens the town offers a generous sum for every demon slain if you can bring me back proof of the death. Should you come back I have a special reward for you, in addition to your pay.*"

[if (!(status.AdventureGuildQuestsCounter1))][do fx createStatusEffect("AdventureGuildQuestsCounter1", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests1)][do fx addStatusValue("AdventureGuildQuests1", 2, 1)][else][do fx createStatusEffect("AdventureGuildQuests1", 0, 1, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ferals2"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:423"
todo: 1
---
[if ((statusv("AdventureGuildQuests2", 2) > 0))][if ((statusv("AdventureGuildQuests2", 2) > 6))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests2", 2) == 6))][if (item.FIMPSKL)]You turn in the quest and Yang nods in appreciation.

"*Good job there. I heard those creatures are actually out there killing instead of raping, it’s quite chilling. Here's your payment.*"

(**Gained 7 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter2", 2, 1)][do fx addStatusValue("AdventureGuildQuests2", 2, 1)][do fx destroyItems("FIMPSKL", 5, true)][do flag SPIRIT_STONES += 7][else]You try to turn in the quest, but Yang tells you you don’t have enough feral imp skulls yet.

[/if][else][if ((statusv("AdventureGuildQuests2", 2) == 4))]"*Someone put up a bounty for slaying feral imps. I would need... let's say 5 feral imp skulls from those mishapen creatures as proof of your deed. Of course you will be rewarded for the job.*"

[do fx addStatusValue("AdventureGuildQuests2", 2, 2)][else][if ((statusv("AdventureGuildQuests2", 2) == 3))][if (item.FIMPSKL)]You turn in the quest and Yang nods in appreciation.

"*Good job there. I heard those creatures are actually out there killing instead of raping, it’s quite chilling. Here's your payment: a special training scroll for increasing your innate potential.*"

(**Gained 1 Perk Point**)[do fx addStatusValue("AdventureGuildQuestsCounter2", 2, 1)][do fx addStatusValue("AdventureGuildQuests2", 2, 1)][do fx destroyItems("FIMPSKL", 4, true)][else]You try to turn in the quest but Yang tells you you don’t have enough feral imp skulls yet.

[/if][else][if ((statusv("AdventureGuildQuests2", 2) == 2))]"*Someone put up a bounty for slaying feral imps. I would need... let's say 4 feral imp skulls from those mishapen creature as proof of your deed. Of course you will be rewarded for the job.*"

[do fx addStatusValue("AdventureGuildQuests2", 2, 1)][else][if (item.FIMPSKL)]You turn in the quest and Yang nods in appreciation.

"*My my, I wasn’t sure I would ever see you back.*"

Seems she misjudged you then?

"*Everyone makes mistakes and feral imp assignments are way more dangerous than normal imps, you clearly outpaced expectation. Here's your payment. Some man told me to leave you this scroll as the reward... should help you fight feral opponents he said.*"

(**Gained New Perk: Feral Hunter**)[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter2", 2, 1)][do fx addStatusValue("AdventureGuildQuests2", 2, 1)][do fx createPerk("FeralHunter", 0.1, 0, 0, 0)][do fx destroyItems("FIMPSKL", 3, true)][else]You try to turn in the quest but Yang tells you you don’t have enough feral imp skulls yet.

[/if][/if][/if][/if][/if][/if][else]"*Someone put up a bounty for slaying feral imps. I would need... let's say 3 feral imp skulls from those mishapen creature as proof of your deed. Of course you will be rewarded for the job.*"

You shrug and accept the job. It's time to hunt some imps.

[if (!(status.AdventureGuildQuestsCounter2))][do fx createStatusEffect("AdventureGuildQuestsCounter2", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests2)][do fx addStatusValue("AdventureGuildQuests2", 2, 1)][else][do fx createStatusEffect("AdventureGuildQuests2", 0, 1, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_minotaurs"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:488"
todo: 1
---
[if ((statusv("AdventureGuildQuests1", 3) > 0))][if ((statusv("AdventureGuildQuests1", 3) > 6))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests1", 3) == 6))][if (item.MINOHOR)]Yang counts the horns, then smiles.

"*Well you did bag four out of four, nice job. The guild asked me to pay you this reward money as usual for slaying bulls. Do come and find me later on for a new job, or for something else...*"

(**Gained 8 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 3, 1)][do fx addStatusValue("AdventureGuildQuests1", 3, 1)][do fx destroyItems("MINOHOR", 4, true)][do flag SPIRIT_STONES += 8][else]"*Hey [name], I counted those horns and clearly you forgot a few. Get out there and bring me the remaining ones.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 3) == 4))]"*Oh, so you wanna go out and hunt some extra minotaurs? Good! You make sure to kill four or as many as you can so we can breath fresh air safe from minotaur musk, got it?*"

[do fx addStatusValue("AdventureGuildQuests1", 3, 2)][else][if ((statusv("AdventureGuildQuests1", 3) == 3))][if (item.MINOHOR)]Yang counts the horns, then smiles.

"*Well you did bag three out of three. Nice job. The guild asked me to pay you with this special training scroll for slaying bulls. Do come and find me later on for a new job, or for something else...*"

(**Gained 1 Perk Point**)[do fx addStatusValue("AdventureGuildQuestsCounter1", 3, 1)][do fx addStatusValue("AdventureGuildQuests1", 3, 1)][do fx destroyItems("MINOHOR", 3, true)][else]"*Hey [name], I counted those horns and clearly you forgot a few. Get out there and bring me the remaining ones.*"

[/if][else][if ((statusv("AdventureGuildQuests1", 3) == 2))]"*Oh so you wanna go out and hunt some extra minotaurs? Good! You make sure to kill three or as many as you can so we can breath fresh air safe from minotaur musk, got it?*"

[do fx addStatusValue("AdventureGuildQuests1", 3, 1)][else][if (item.MINOHOR)]Yang counts the horns, then smiles.

"*Well you indeed did bag two out of two. The guild asked me to pay you this specific tome. Betcha will find nice uses for this. Do come and find me later on for a new job, or for something else...*"

Yang gives you a telltale wink before handing you over your reward.

[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter1", 3, 1)][do fx addStatusValue("AdventureGuildQuests1", 3, 1)][do fx destroyItems("MINOHOR", 2, true)][do fx takeItem("TCLEAVE")][do goto adventurer_guild.boardkeeper_yang_quest][else]"*Hey [name], I counted those horns and clearly you forgot a few. Get out there and bring me the remaining ones.*"

[/if][/if][/if][/if][/if][/if][else]Yang takes on a grave expression.

"*Look [name], I won’t sugar coat it up for you. We’re buried knee deep into horsecocks, specificaly minotaur cocks. What the guild would like you to do is go out, kill some of the bulls out there, say two or so of them, and bring back their horns. You do that for us and we'll reward you accordingly.*"

[if (!(status.AdventureGuildQuestsCounter1))][do fx createStatusEffect("AdventureGuildQuestsCounter1", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests1)][do fx addStatusValue("AdventureGuildQuests1", 3, 1)][else][do fx createStatusEffect("AdventureGuildQuests1", 0, 0, 1, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_gel"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:552"
todo: 1
---
[if ((statusv("AdventureGuildQuests4", 2) > 0))][if ((statusv("AdventureGuildQuests4", 2) > 4))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests4", 2) == 4))][if (item.GREENGL)]You turn in the quest and Yang nods in appreciation.

"*Good job there. I hope gathering these did not prove to much trouble. Here's your payment.*"

(**Gained 3 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter4", 2, 1)][do fx addStatusValue("AdventureGuildQuests4", 2, 1)][do fx destroyItems("GREENGL", 5)][do flag SPIRIT_STONES += 3][else]You try to turn in the quest but Yang tells you you don’t have enough gel yet.

[/if][else][if ((statusv("AdventureGuildQuests4", 2) == 2))]"*You may or may not like that one. The good news is you are going out to gather gels. The bad news is it primarily drops from goo girls, which is a friendly species so your morality may be put to the test. How you handle that is up to you. Regardless, bring us back 5 gels and your job will be done.*"

[do fx addStatusValue("AdventureGuildQuests4", 2, 2)][else][if (item.GREENGL)]You turn in the quest and Yang nods in appreciation.

"*My my, nice job. I can only hope you kept that weapon clean of innocent blood. Regardless here is your payment. The client told me to leave you this scroll as a reward. You know what to do with it I suppose?*"

[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter4", 2, 1)][do fx addStatusValue("AdventureGuildQuests4", 2, 1)][do fx destroyItems("GREENGL", 5)][else]You try to turn in the quest but Yang tells you you don’t have enough gel yet.

[/if][/if][/if][/if][else]"*You may or may not like that one. The good news is you are going out to gather gels. The bad news is it primarily drops from goo girls, which is a friendly species so your morality may be put to the test. How you handle that is up to you. Regardless, bring us back 5 gels and your job will be done.*"

[if (!(status.AdventureGuildQuestsCounter4))][do fx createStatusEffect("AdventureGuildQuestsCounter4", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests4)][do fx addStatusValue("AdventureGuildQuests4", 2, 1)][else][do fx createStatusEffect("AdventureGuildQuests4", 0, 1, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_chitin"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:597"
todo: 1
---
[if ((statusv("AdventureGuildQuests4", 1) > 0))][if ((statusv("AdventureGuildQuests4", 1) > 4))]The panda declines the job request.

"*Sorry [name], this job is only once per day. Come back tomorrow.*"

[else][if ((statusv("AdventureGuildQuests4", 1) == 4))][if (item.B_CHITN)]You turn in the quest and Yang nods in appreciation.

"*Good job there. I hope gathering these did not prove to much trouble. Here's your payment.*"

(**Gained 4 Spirit Stones**)[do fx addStatusValue("AdventureGuildQuestsCounter4", 1, 1)][do fx addStatusValue("AdventureGuildQuests4", 1, 1)][do fx destroyItems("B_CHITN", 5)][do flag SPIRIT_STONES += 4][else]You try to turn in the quest but Yang tells you you don’t have enough chitin yet.

[/if][else][if ((statusv("AdventureGuildQuests4", 1) == 2))]"*You may or may not like that one. The good news is you are going out to gather chitin. The bad news is it primarily drop from bee girls, which is a friendly species so your morality may be put to the test. How you handle that is up to you, for all I know chitin is often found on the forest ground where bee girls thrives. Regardless, bring us back 5 chitin and your job will be done.*"

[do fx addStatusValue("AdventureGuildQuests4", 1, 2)][if ((statusv("AdventureGuildQuests4", 3) > 0))][do fx removeStatusEffect("AdventureGuildQuests4")][do fx createStatusEffect("AdventureGuildQuests4", 4, 0, 0, 0)][/if][else][if (item.B_CHITN)]You turn in the quest and Yang nods in appreciation.

"*My my, nice job. I can only hope you kept that weapon clean of innocent blood. Regardless, here is your payment. The client told me to leave you this scroll as a reward. You know what to do with it, I suppose?*"

(**Gained 1 Perk Point**)[if ((keyItem("Adventurer Guild: Copper plate") >= 0))][do fx addKeyValue("Adventurer Guild: Copper plate", 1, 1)][/if][do fx addStatusValue("AdventureGuildQuestsCounter4", 1, 1)][do fx addStatusValue("AdventureGuildQuests4", 1, 1)][if ((statusv("AdventureGuildQuests4", 3) > 0))][do fx removeStatusEffect("AdventureGuildQuests4")][do fx createStatusEffect("AdventureGuildQuests4", 2, 0, 0, 0)][/if][do fx destroyItems("B_CHITN", 5)][else]You try to turn in the quest but Yang tells you you don’t have enough chitin yet.

[/if][/if][/if][/if][else]"*You may or may not like that one. The good news is you are going out to gather chitin. The bad news is it primarily drop from bee girls, which is a friendly species so your morality may be put to the test. How you handle that is up to you, for all I know chitin is often found on the forest ground where bee girls thrives. Regardless, bring us back 5 chitin and your job will be done.*"

[if (!(status.AdventureGuildQuestsCounter4))][do fx createStatusEffect("AdventureGuildQuestsCounter4", 0, 0, 0, 0)][/if][if (status.AdventureGuildQuests4)][do fx addStatusValue("AdventureGuildQuests4", 1, 1)][else][do fx createStatusEffect("AdventureGuildQuests4", 1, 0, 0, 0)][/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ezekiel1"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:653"
todo: 0
---
[if ((flag.GALIA_LVL_UP > 0))][if ((flag.GALIA_AFFECTION == 10))]You turn in the quest and Yang nods in appreciation. She verifies the imp, it literally trying to claw at her face before she closes the bag again.

"*Looks feral, good job there. The imp will be delivered to the researcher's address and she will study it in order to perhaps develop a cure. As for you, I think you earned your reward.*"

(**Gained 2 Spirit Stones**)[if ((flag.GALIA_LVL_UP == 0.01))][do flag GALIA_LVL_UP = 0.05][else][do flag GALIA_LVL_UP += 0.05][/if][do flag GALIA_AFFECTION = 0][do flag SPIRIT_STONES += 2][else]You try to turn in the quest but looking inside your bag Yang tells you you cant turn an empty bag in and need to capture an imp first.

[/if][else]"*You remember that scholar studying the feral creatures? Happens to be this time around she needs you to capture feral imps alive. I understand this is a weird job but we need imps to study them and understand what is causing them to go mad. For this purpose, the guild prepared a special enchanted bag for you to stow an imp in. Of course, you will be paid for the job.*"

You shrug and accept the job. Guess you are back fighting imps once again.

[do flag GALIA_LVL_UP = 0.01][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ezekiel1a"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: [{"label": "Don't want", "goto": "adventurer_guild.boardkeeper_yang_quest_ezekiel1_no_want"}, {"label": "Keep", "goto": "adventurer_guild.boardkeeper_yang_quest_ezekiel1_keep"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:675"
todo: 0
---
You turn in the quest and Yang nods in appreciation. She verifies the imp, it literally trying to claw at her face before she close the bag again.

"*Looks feral, good job there. The imp will be delivered to the researcher's address and she will study it in order to perhaps develop a cure. As for you, I think you earned your reward. By the way this imp is clearly a female, this is a rare find. If you hand it to us we will increase your reward accordingly. That is… unless you want to keep her?*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ezekiel1_no_want"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:683"
todo: 0
---
You turn in the quest and Yang nods in appreciation. She verifies the imp, it literally trying to claw at her face before she close the bag again.

"*Looks feral, good job there. The imp will be delivered to the researchers address and she will study it in order to perhaps develop a cure. As for you, I think you earned your reward.*"

(**Gained 22 Spirit Stones**)[do flag GALIA_LVL_UP = 0.53][do flag GALIA_AFFECTION = 0][do flag SPIRIT_STONES += 22]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_quest_ezekiel1_keep"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "galia_follower.bring_back_the_fem_imp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:693"
todo: 0
---
She sighs in disappointment before grabbing the female imp by the neck, putting her in an harness and handing her back to you fully hogtied.

"*Guess there is no helping it then. Make sure she does not cause trouble.*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_golem_retrieval_job"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: [{"label": "Maybe later", "goto": "adventurer_guild.boardkeeper_yang_golem_retrieval_job1", "if": "(((flag.AURORA_LVL == 0.3)) && !((flag.SPIRIT_STONES < 10)))"}, {"label": "Post the Req", "goto": "adventurer_guild.boardkeeper_yang_golem_retrieval_job2", "if": "(((flag.AURORA_LVL == 0.3)) && !((flag.SPIRIT_STONES < 10)))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:727"
todo: 0
---
[if ((flag.AURORA_LVL == 0.3))]You ask Yang if it would be possible for you to post a job. You happen to have a chained golem you want retrieved from the hidden cave and brought up back to your camp.

Yang nods "*Yeah, sure we can do that. Just write a full job description and I will post it on the board. It will cost 10 spirit stones.*"

[if ((flag.SPIRIT_STONES < 10))]You tell her you’ll be back with the stones the moment you have them.

[do goto journey_to_the_east.entering_inn][/if][else]As you walk to Yang she waves up to you.

"*Hey [name] perfect timing, your request just got completed and as it happens the man who did it already collected the reward in advance. He's going to move the statue back to your camp but he needs coordinates so you might as well go to the cave with him. Just wait while I call him.*"

A few minutes later a tattooed minotaur enters the room. Both of you head to the cave where the gargoyle is still chained. He prepared a few weird magical circles and rituals ahead of time, not that you understand any. You put a pointer on a map and he nods, drawing something on a paper tag he's holding before making a few movements with his hands in the air. To your astonishment the statue vanishes along with the chains.

"*Your delivery should be around the location you provided. Ever a pleasure to do business. Should you need more objects displaced just call on me.*"

His job done, he heads back to town for a drink. You may want to ask him how he did that later.

After you return to camp, there seems to be what looks like a random pillar gargoyle here[if (flag.SILLY_MODE_ENABLE_FLAG)]. She even brought her own pillar! S[else], s[/if]urprisingly it’s the golem from the cave who welcomes you.

"*What are your orders, [Master]?*" she asks.

The first order you give her is to tell something about herself.

"*I’m Advanced Utility & Reconnaissance Organical Restorative Automaton Mark lll. You can call me whatever you want, [Master]. I was manufactured by a great goblin mechanic called Nicole. I can perform many different types of roles: bodyguard, worker, ‘personal companion’. Which one of those do you desire for me to be now?*"

After a moment of thinking you tell her to find some place to stay and you will come by later to tell her what role she will perform in the camp.

(**Aurora has been added to the Followers menu!**)

[do flag AURORA_LVL = 1][if ((keyItem("Radiant shard") >= 0))][do fx addKeyValue("Radiant shard", 1, 1)][else][do fx createKeyItem("Radiant shard", 1, 0, 0, 0)][/if]

**Before fully settling in your camp as if remembering something Aurora pulls a shining shard from her inventory and hand it over to you as a gift. You acquired a Radiant shard!**[do goto @camp][/if]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_golem_retrieval_job1"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:744"
todo: 0
---
You tell Yang you will come back later to post the request.

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_golem_retrieval_job2"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_quest"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:748"
todo: 0
---
Yang waits for you arms crossed. You write a full job description and hand it over to Yang along with the stones. This done, she then posts it on the board as an iron plate request.

[do flag SPIRIT_STONES -= 10][do flag AURORA_LVL = 0.35]

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_talk"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: [{"label": "Her Job", "goto": "adventurer_guild.boardkeeper_yang_talk_her_job"}, {"label": "Requests", "goto": "adventurer_guild.boardkeeper_yang_talk_requests"}, {"label": "Others", "goto": "adventurer_guild.boardkeeper_yang_talk_others"}, {"label": "Back", "goto": "adventurer_guild.boardkeeper_yang_main"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:755"
todo: 0
---
Yang waits for you arms crossed.

"*Here to talk or something else?*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_talk_her_job"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_talk"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:766"
todo: 0
---
What’s her job exactly? Is she an adventurer herself?

"*Me? No dear no I’m just the guild poster girl. I’m actually paid to stand there. That said there’s a few perk to it as I get to meet some of Mareth’s biggest badass face to face and sometime closer, if you catch my drift.*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_talk_requests"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_talk"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:779"
todo: 0
---
Ok, you are a member now, how do you take on a job?

"*First and foremost you come to me or any other board on mareth if you can find one. Then you choose a difficulty and I set you on a corresponding request.*"

Difficulty? You thought you could pick on the highest request right away.

"*No such thing [if (gender() != 2)]Mr.[else]Mrs.[/if] Hero. The guild has strict ruling to prevent people throwing their lives away on job they can’t handle. We have a difficulty system based on skill and rank. You cannot take on a request way above your ranking until you have qualified for it. The rank are determined by copper, bronze, silver, gold and platinum plates.*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_talk_others"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_talk"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:787"
todo: 0
---
If there is a guild there are bound to be many adventurers, who are they?

"*Well now that you ask yes there are a few local adventurers however most of them aren’t worthy of mention. That said one stands out, her name is Chi Chi and she regularly go out on request involving battling the corrupt forces. One hell of a fighter to, I heard she is a veteran of the town arena.[if ((flag.CHI_CHI_AFFECTION < 10))] If you want to get in on that action you may want to enlist in the arena gauntlet challenges to draw her attention.[/if]*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_sex"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_main"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:795"
todo: 0
---
She giggle before teasingly puffing her chest up, which only shows more cleavage than necessary.

"*Well that’s cute [if (gender() != 2)]Mr.[else]Mrs.[/if] Hero but I don’t go for a ride with just anyone who ask. Complete at least a silver request for the guild and I will give you a shot.*"

<<<SCENE>>>
---
id: "adventurer_guild.boardkeeper_yang_promotion"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.boardkeeper_yang_main"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:801"
todo: 4
---
[if ((todo("player.keyItemvX('Adventurer Guild: Copper plate', 1)") > 1))][if ((flag.SPIRIT_STONES >= 10))]Yang nods, "*Yep, it’s definitely time we promoted you. You pass from Copper plate to Iron, congratulations!*"

She hands you a new necklace, which you proceed to don up.

[do fx removeKeyItem("Adventurer Guild: Copper plate")][do fx createKeyItem("Adventurer Guild: Iron plate", 0, 0, 0, 0)][do flag SPIRIT_STONES -= 10][else]Yeah sure, you will get promoted. Or rather, you would like to but you lack the required spirit stones for the promotion fee.

"*Its ok just go to Moga Hen, he should be able to exchange those gem of yours for the local currency.*"[/if][/if][if ((todo("player.keyItemvX('Adventurer Guild: Iron plate', 1)") > 1))][if ((flag.SPIRIT_STONES >= 15))]Yang nods. "*Yep it’s definitely time we promoted hou. You pass from Iron plate to Bronze, congratulations!*"

She hand you a new necklace, which you proceed to don up.

[do fx removeKeyItem("Adventurer Guild: Iron plate")][do fx createKeyItem("Adventurer Guild: Bronze plate", 0, 0, 0, 0)][do flag SPIRIT_STONES -= 15][else]Yeah sure, you will get promoted. Or rather you would like to but you lack the required spirit stones for the promotion fee.

"*Its ok just go to Moga Hen, he should be able to exchange those gem of yours for the local currency.*"[/if][/if]

<<<SCENE>>>
---
id: "adventurer_guild.quest_items_bag"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:834"
todo: 3
---
Would you like to put some quest items into the bag, and if so, with ones?

<<<SCENE>>>
---
id: "adventurer_guild.take_item"
npc: "adventurer_guild"
image: null
gates: []
effects: []
choices: []
next: "adventurer_guild.quest_items_bag"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/AdventurerGuild.as:858"
todo: 1
---
[do fx takeItem("itemType")]

<<<SCENE>>>
---
id: "eraendir_and_orsbulg.eraendir_main_menu"
npc: "eraendir_and_orsbulg"
image: null
gates: []
effects: []
choices: [{"label": "Buy", "goto": "eraendir_and_orsbulg.eraendir_buy_menu"}, {"label": "Leave", "goto": "@ext:heXinDao.riverislandVillageStuff"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/EraendirAndOrsbulg.as:16"
todo: 0
---
A sleek graceful elven man stare at you from the shop counter.

"*Welcome to Eraendir and Orsbulg. I’m Eraendir and I sell the finest most elegant weapons in the realm. If you can appreciate the refinement of a light steel edge sharpened to perfection or the elegance and finesse of a well balanced elven dagger this shop is for you.*"

<<<SCENE>>>
---
id: "eraendir_and_orsbulg.eraendir_buy_menu"
npc: "eraendir_and_orsbulg"
image: null
gates: []
effects: []
choices: [{"label": "weapons.DAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.TRIDAG.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.TDAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.DAGWHIP.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.ANGSTD1.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.ADAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.RDAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.SDAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.TODAGGER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.FLYINGC.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.KAMA.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.KAMAWHIP.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.S_SWORD.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "Back", "goto": "eraendir_and_orsbulg.eraendir_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/EraendirAndOrsbulg.as:24"
todo: 0
---
The elf gives you a wide display of his many knife and swords. Small blades indeed but sharp and light, ideal to deliver many cuts in the time it normaly takes to deliver 1 strike.

<<<SCENE>>>
---
id: "eraendir_and_orsbulg.orsbulg_main_menu"
npc: "eraendir_and_orsbulg"
image: null
gates: []
effects: []
choices: [{"label": "Buy", "goto": "eraendir_and_orsbulg.orsbulg_buy_menu"}, {"label": "Leave", "goto": "@ext:heXinDao.riverislandVillageStuff"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/EraendirAndOrsbulg.as:45"
todo: 0
---
A tall muscular orc woman stare at you from the shop "*Welcome to Eraendir and Orsbulg. I’m Orsbulg and I sell THE weapons. BIG weapons for REAL heroes. So what will it be [if (gender() != 2)]boy[else]lass[/if]?*"

<<<SCENE>>>
---
id: "eraendir_and_orsbulg.orsbulg_buy_menu"
npc: "eraendir_and_orsbulg"
image: null
gates: []
effects: []
choices: [{"label": "weapons.BFSWORD.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.BFTHSWORD.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.BFWHIP.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.OTETSU.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.DWARWA.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.SKYPIER.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.GUANDAO.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.TB_SCYT.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weapons.BFGAUNT.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weaponsrange.B_F_BOW.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "weaponsrange.BFXBOW_.shortName", "goto": "eraendir_and_orsbulg.item_buy"}, {"label": "Back", "goto": "eraendir_and_orsbulg.orsbulg_main_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/EraendirAndOrsbulg.as:52"
todo: 0
---
"*Only the biggest deadliest weapon right here!*"

<<<SCENE>>>
---
id: "eraendir_and_orsbulg.item_buy"
npc: "eraendir_and_orsbulg"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/EraendirAndOrsbulg.as:73"
todo: 1
---


<<<SCENE>>>
---
id: "ignis_arena_seer_scene.main_ignis_menu"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: [{"label": "Appearance", "goto": "ignis_arena_seer_scene.ignis_appearance"}, {"label": "Talk", "goto": "ignis_arena_seer_scene.ignis_talks"}, {"label": "Sparring", "goto": "ignis_arena_seer_scene.sparring_with_ignis"}, {"label": "Leave", "goto": "@ext:heXinDao.soularena"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:11"
todo: 0
---
You walk up to Ignis, waving in greeting. [if ((flag.IGNIS_ARENA_SEER == 1))]You notice that the kitsune has changed out of his traveling gear. He is wearing a loosely fitting men’s kimono, the grey cloth complementing his white fur. His staff lays to the side,should he need to defend himself at a moment’s notice. [do flag IGNIS_ARENA_SEER += 1][/if]He gives a short wave in return, motioning for you to sit next to him.  As you approach, Ignis clears his bag off the bench, making room for you.  "*Hello, [name], what brings you to the arena today?*"

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.ignis_appearance"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: [{"label": "Back", "goto": "ignis_arena_seer_scene.main_ignis_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:26"
todo: 0
---
Ignis is a kitsune, of the more animalistic variety.  He has a fox’s head with an angular jawline, adorned by a white pelt and covered by an unkempt mane of silvery hair.  Ignis’ slitted yellow eyes have a maniacal light to them. If you didn’t know better you would believe there was flame burning within them. His lower body is concealed by his flowing grey kimono, but from the way his kimono hangs off him you can see that he has a lithe form with little muscle, and a flat chest.  His hands are pawlike, covered with pads and tipped with claws. Ignis has seven fox tails, though you have difficulty focusing on them for some reason. The kitsune wears no shoes or sandals, walking on digitigrade fox feet.  From the bulge in the front of his kimono, you can guess that he has a fox cock, probably knotted.  Ignis’ staff is propped nearby, a rod of silver metal engraved with mystic glyphs.

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.ignis_talks"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: [{"label": "Him", "goto": "ignis_arena_seer_scene.ignis_talk_him"}, {"label": "Kitsune", "goto": "ignis_arena_seer_scene.ignis_talk_kitsune"}, {"label": "Back", "goto": "ignis_arena_seer_scene.main_ignis_menu"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:34"
todo: 0
---
Ignis sets down his notebook. "*What do you want to talk about?*"

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.ignis_talk_him"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: []
next: "ignis_arena_seer_scene.ignis_talks"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:43"
todo: 0
---
What brings a kitsune like him to He’Xin’Dao? Ignis waves his hand indifferently. "*I live here.  He’Xin’Dao has a long history of soul cultivators. It's only natural for the seer’s guild to maintain a property in a place where cultivation arts are advanced, no matter how humble. The guild is all but disbanded now, scattered to the winds by the demons. So I live in the old guild house, and provide guild services to patrons when i’m not attending other projects.*"

Other projects?  What types of projects does he work on? Ignis rolls his eyes at you. "*Research mostly.  Seers combine two distinct unearthly powers, lots of potential. I do some research now and then, developing spells that interest me as a hobby. [if ((flag.SAND_WITCHES_FRIENDLY > 0))]I also sometimes take contracts for the sand covens. It might not look the case, but I have enough corruption in me to pose as a demon, with the right kind of glamor. I can operate better outside the desert than those floozies can. [/if]And occasionally I try and pick up one night stands at bars here and there.  Before the demons i might have been considered something of a cockslut, but nowadays with sex, sex sex "**everywhere**"...*" Ignis shakes his head and sighs. "*Most "**decent**" folks nowadays won’t believe you want to suck them off simply for the sake of it.  The rest are demons.  I’ve drunk my share of corruption, but I like my soul where it is, thank you very much.*"

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.ignis_talk_kitsune"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: []
next: "ignis_arena_seer_scene.ignis_talks"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:51"
todo: 0
---
Ignis holds out his hand, a miniature gout of foxfire forming on his palm. The kitsune stares forlornly into the flame. "*Many things have been said about my people. Lots of rumor, though recently much of it has been true.  Kitsunes are, in the most abstract sense, the holy people of the god Thaoth.  We reflect his nature, his magic and his preferred form. Thaoth is a trickster god, symbolized by the fox.  We are a people of well mannered deceivers. We are a people of the fox. We are a tribe blessed with magical talent beyond most others, with inherent powers over flame and perspective.*"  Then how do his people fit into the greater scheme of things, you ask? Ignis sighs. "*My people have always been somewhat isolated, our dwellings hidden deep within the woods.  They’re hardly what you would call tourist destinations, unless you are in the good graces of a respected kitsune elder.  Sometimes we wander beyond the forest, in search of adventure or merely a more serious life, so we often ply our trade as magicians. Or tailors, as vanity and an appreciation for finer things are instilled in us at a young age.*"   Suddenly, Ignis clenches his palm, the foxfire disappearing in a "**fwump**".

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.sparring_with_ignis"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:72"
todo: 0
---
Him, actually.  You say that you want to fight Ignis in the arena.  It could be fun.  Ignis gives you an appraising look.  "*Possibly.  It probably would be fun, but we both know who saved who back at blight ridge.*"  In your defense, you were ambushed by gravity magic.  *Gravity magic*  Ignis laughs,  "*Well, if you think you can handle me, let's get started.*"

After gaining the okay from the arena’s manager, you and Ignis both walk out to the center of the arena.   You take positions facing opposite each other. You ready your [weapon], Ignis raises his staff.  **It’s a fight!**[do combat IgnisArenaSeer]

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.p_cbeaten_ignis_at_arena"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:79"
todo: 0
---
"*[name], you’re a pretty good at this.  Hell, you would need to be to survive my little trick at the beginning!*" He holds out his hand, you shake in a gesture of sportsmanship. [if ((flag.IGNIS_ARENA_SEER == 2))]As you pull your hand away, you notice that Ignis passed you something during the handshake. It looks like...  Some sort of ornate hair pin? It’s made of silver, with an ornate eye of silver wire and lens of crystal at the tip. Ignis winks conspiratorially at you.  "*That's a seer’s pin. It’s a decoration and a tool, from the old times.  Look through the lens at the tip, and you can see past most illusions and deceptive magics. It’s aura can also boost your magic and soulpower.*"  [do flag IGNIS_ARENA_SEER += 1][/if]Ignis gives you a tired grin. "*Well, i’m going to head back to my house and rest for a while.  I’ll be back around here later if you want to do this again.*"[do goto @camp]

<<<SCENE>>>
---
id: "ignis_arena_seer_scene.p_cis_beaten_by_ignis_at_arena"
npc: "ignis_arena_seer_scene"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/IgnisArenaSeerScene.as:89"
todo: 0
---
You fall back, covered in burns and barely conscious.  You barely manage to concede the fight before you black out...


...


When you come to, you’re lying in a hospital in one of the arena’s back rooms.  Looking over yourself, you realized that all your burns and other injuries have been healed.  As you stand up though, you realize that your purse is a bit lighter… Ignis probably took the liberty of paying the healers for you. Going through a quick stretch, everything seems to feel normal. In fact, everything feels great! Thanking the presiding healer, you decide to head back to your camp.[do goto @camp]

<<<SCENE>>>
---
id: "journey_to_the_east.entering_inn"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Drink", "goto": "journey_to_the_east.drink_alcohol"}, {"label": "Felix", "goto": "journey_to_the_east.shady_person"}, {"label": "Adv.Guild", "goto": "adventurer_guild.boardkeeper_yang_main"}, {"label": "5/0/0", "goto": "journey_to_the_east.table_no5", "if": "((fn(\"journey_to_the_east.workHoursMadam\") || fn(\"journey_to_the_east.workHoursTemptress\")))"}, {"label": "???", "goto": "michiko.first_meeting_michiko", "if": "((flag.MICHIKO_FOLLOWER < 1))"}, {"label": "???", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy", "if": "((((flag.CURSE_OF_THE_JIANGSHI < 2) && todo(\"player.isPureHuman()\"))) && ((flag.CURSE_OF_THE_JIANGSHI < 1)))"}, {"label": "???", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy", "if": "((((flag.CURSE_OF_THE_JIANGSHI < 2) && todo(\"player.isPureHuman()\"))) && ((flag.CURSE_OF_THE_JIANGSHI == 1)))"}, {"label": "ShieldMaiden", "goto": "journey_to_the_east.first_time_meeting_neisa", "if": "((flag.NEISA_FOLLOWER == 1))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_after_decline", "if": "((flag.NEISA_FOLLOWER == 2))"}, {"label": "Neisa", "goto": "journey_to_the_east.neisabut_p_cgot_k_od", "if": "((flag.NEISA_FOLLOWER == 3))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration", "if": "(((flag.NEISA_FOLLOWER == 4) || (flag.NEISA_FOLLOWER == 5)))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration2", "if": "((flag.NEISA_FOLLOWER == 6))"}, {"label": "Healer", "goto": "journey_to_the_east.diana_at_jtt_e_main", "if": "(todo(\"DianaTavernTalks1\"))"}, {"label": "???", "goto": "journey_to_the_east.diana_at_jtt_e_main", "if": "(!(todo(\"DianaTavernTalks1\")))"}, {"label": "Leave", "goto": "@ext:heXinDao.riverislandVillageStuff"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:81"
todo: 2
---
You enter the town local Inn ‘Journey to the East’ and look around. You can see many people enjoying a meal or drink in the dining hall. Behind his counter, a barman moves to and fro, serving drinks or polishing a glass in front of him with a rag.

<<<SCENE>>>
---
id: "journey_to_the_east.drink_alcohol"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "ManUp B", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "Gob.Ale", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "OrcMead", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "OniSake", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "Fiery S", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "SalamFW", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "NoceLiq", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "Asumaki", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "BimboL", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "BroBrew", "goto": "journey_to_the_east.confirm_buy_drink"}, {"label": "Back", "goto": "journey_to_the_east.not_thirsty"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:113"
todo: 0
---
You go sit at the counter. After a few minutes, the barman comes over to take your order.

"*Good [if ((time.hours >= 16))]afternoon[else]morning[/if] [if (gender() != 2)]mister[else]miss[/if], what can I get you?*"

<<<SCENE>>>
---
id: "journey_to_the_east.not_thirsty"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:143"
todo: 0
---
In the end you realise you are not thirsty after all and wave a goodbye before leaving.

<<<SCENE>>>
---
id: "journey_to_the_east.shady_person"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "necklaces.NECRONE.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "weapons.NECROWA.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "shields.NECROSH.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "necklaces.EZEKIELN.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "headjewelries.EZEKIELC.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "jewelries.EZEKIELS.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "miscjewelries.EZEKIELSL.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "Back", "goto": "journey_to_the_east.entering_inn__False"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:149"
todo: 0
---
You approach the table seeing very peculiar looking being. It almost looks like someone took a cat and dog morph, then stuck them together.

 They have two heads, two pairs of arms and even two tails. Left side of body looking clearly canine with dog shaped head. It swivels around, constantly scanning the bar for threats. The right head seems feline, but unlike most cat races you've seen, this person has noticable musculature. Seeing your approach, the cat head turns toward you. Its pupils dialate slightly, and it stares at you with feline interest.

"*Welcome to 'Felix's Corner' traveler. Do you wanna buy something?*" asks the cat head ending it with a short purr. "*We have wares if you have the spirit stones.*"

After that the other head stops looking around, baring its teeth at you. "*If you not interested in buying anything, then get lost... we don't have all day.*"

<<<SCENE>>>
---
id: "journey_to_the_east.item_buy"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "journey_to_the_east.debit_item__itype", "if": "(!((flag.SPIRIT_STONES < (todo(\"itype.value\") / 10))))"}, {"label": "No", "goto": "journey_to_the_east.shady_person__False", "if": "(!((flag.SPIRIT_STONES < (todo(\"itype.value\") / 10))))"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:168"
todo: 2
---
"*That'll be [$ (todo("itype.value") / 10)] spirit stones.*"[if ((flag.SPIRIT_STONES < (todo("itype.value") / 10)))]

You count out your spirit stones and realize it's beyond your price range.[do goto journey_to_the_east.shady_person][else]

Do you buy it?

[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.table_no5"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Madam", "goto": "journey_to_the_east.visit_madam", "if": "((fn(\"journey_to_the_east.workHoursMadam\")) && (todo(\"AhriTavernTalks\")))"}, {"label": "???", "goto": "journey_to_the_east.visit_madam", "if": "((fn(\"journey_to_the_east.workHoursMadam\")) && !(todo(\"AhriTavernTalks\")))"}, {"label": "Temptress", "goto": "journey_to_the_east.visit_temptress", "if": "((fn(\"journey_to_the_east.workHoursTemptress\")) && (todo(\"EvelynnTavernTalks\")))"}, {"label": "???", "goto": "journey_to_the_east.visit_temptress", "if": "((fn(\"journey_to_the_east.workHoursTemptress\")) && !(todo(\"EvelynnTavernTalks\")))"}, {"label": "Back", "goto": "journey_to_the_east.entering_inn__False"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:188"
todo: 4
---
You can see many people enjoying a meal or drink in the dining hall. Behind his counter, a barman moves to and fro, serving drinks or polishing a glass in front of him with a rag.

<<<SCENE>>>
---
id: "journey_to_the_east.visit_madam"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Convert", "goto": "journey_to_the_east.visit_madam_convert"}, {"label": "Back", "goto": "journey_to_the_east.table_no5"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:208"
todo: 2
---
[if (todo("AhriTavernTalks"))]"*You came back? What do you seek from this Madam?*" You can swear to see her eyes glow for a moment under the hood as she looks at you. "*Another session to exchange your grown potential to increased ability to develop mystical abilities?*"

[else]You see a person covered wholy by the loose robe. For a moment it looks like it not noticed your presence next to it.

"*Greeting potential customer. You can call me Madam,*" clearly female voice with undeniable subtle charm interrupts the silence. "*You came to our table seeking my services? I am not able to provide much... aside from something i call... 'conversion'.*"

Conversion? Seeing your puzzle expression she continues, "*I would take a bit of your grown potential to exchange it for increased ability to develop mystical abilities. But...*" she make a gesture with one of her hands showing briefly her hand with five outstretched fingers "*...I shall only do this ten times. No more and no less than ten.*"

Just like that? Without any string attatched?

"*Of course there would be additional price. Ten spirit stones.*" She pause before asking "*So, dear customer, would you like me to perform this conversion on you?*"

[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.visit_madam_convert"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:223"
todo: 11
---
[if ((flag.SPIRIT_STONES < 10))]"*Ten Spirit Stones.*" Madam shakes her head, "*Come see me again when you gather them.*"

[do goto journey_to_the_east.visit_madam][else][if ((player.statPoints < 5))]"*Seems your grown potential isn't sufficient.*" Madam shakes her head, "*Come see me again when it would increase.*"

[do goto journey_to_the_east.visit_madam][else][if (((todo("AhriStatsToPerksConvertCounter") > 9) && (todo("AhriTavernTalks") > 0)))]"*It's unfotunate but I can't help you anymore,*" Madam rise her hand to show five fingers, "*My service can be repeated maximum ten times and you, dear customer, have reached this limit.*"

[do goto journey_to_the_east.visit_madam][else]After recieving payment Madam reaches down to her belt, depositing them into a small pouch. "*Come we can't do 'it' here*". She leads you into a short corridor at the back of the inn, with several rooms just off it. Opening one of the side room doors, she motions for you to come inside.

"*Please sit down. This process is strenuous, and will take some time.*" She points toward a sofa in the middle of the room. You sit, and she walks behinds you. "*Dear customer, please close your eyes.*" Her voice is low, humming...almost buzzing. It's somehow both calming and enticing at once.

You close your eyes as a strange energy fills your body. Nervousness washed away by her voice, you begin to nod off as the energy spreads. Starting from the sides of you head, down to your jaw... It feels extremely comfortable. Unwilling to move a muscle, you relax, drifting off. 

When you wake up, you groan, stretching your limbs. You're filled with a vaguely empty feeling in your muscles, but your brain feels...expanded, somehow. You snap awake, realizing that you're still in the inn. Looking around, there is nobody else in the room, with the door left wide open, almost like madam wanted to say 'return on your own'. Slightly unsatisfied, you return to the drinking hall.

[do flag SPIRIT_STONES -= 10][do goto journey_to_the_east.entering_inn][do fx advanceMinutes(30)][/if][/if][/if]

<<<SCENE>>>
---
id: "journey_to_the_east.visit_temptress"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Convert", "goto": "journey_to_the_east.visit_temptress_convert"}, {"label": "Back", "goto": "journey_to_the_east.table_no5"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:260"
todo: 2
---
[if (todo("EvelynnTavernTalks"))]"*Did you came back longing for more?*" Her eyes glow for a moment under the hood, her gaze piercing through you. "*Another touch? You wish to exchange your experiences and skills for additional potential?*"

[else]You see a person covered entirely by a loose robe. She looks around until she finally notices you staring at her.

A sultry voice, feminine and sizzling, interrupts the silence. "*Hello, customer. I'm Temptress,*" She smiles slightly, beckoning to you with one hand. "*You came to this table seeking my services? I can provide you with 'change'.*"

Change? Seeing your puzzle expression she continues, "*I would take a bit of your ability to develop mystical abilities to exchange it for increased grown potential. But...*" she make a gesture with one of her hands showing briefly her hand with five outstretched fingers ending with long, sharp finger claws "*...I would only do this ten times.*"

Just like that? Without any strings attatched?

"*Of course there would be additional price for my services. Ten spirit stones.*" She pauses before asking "*So are you here to be mesmerized or not?*"

[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.visit_temptress_convert"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:275"
todo: 10
---
[if ((flag.SPIRIT_STONES < 10))]"*Ten Spirit Stones.*" Temptress almost whispers, "*Come back when you have them.*"

[do goto journey_to_the_east.visit_temptress][else][if ((player.perkPoints < 1))]"*Seems your ability to develop your abilities is lacking.*" Temptress sounds... disappointed, "*Come see me again when it increases.*"

[do goto journey_to_the_east.visit_temptress][else][if (((todo("EvelynnPerksToStatsConvertCounter") > 9) && (todo("EvelynnTavernTalks") > 0)))]"*Ahh I did told you didn't I?*" Temptress says with a sad voice, "*My services can be repeated only ten times and you used them all.*"

[do goto journey_to_the_east.visit_temptress][else]After recieving payment Temptress takes them, bringing them to a pouch at her waist. "*Let's move to a more... private place.*" she leads you into a short corridor at the back of the inn, with several rooms just off it. Opening one of the side room doors, she motions for you to come inside..

"*Lay down comfortable and close your eyes.*" She points towards a luxurious bed. You lie down, and she sits beside you, taking your head in her hands. "*All it takes is a simple touch.*". She rests your head on the pillows, then taps your chest with one hand. t

While the closeness is nice, as she touches your chest, it begins to tingle, warmth spreading through your chest and stomach. The warmth seems to dissolve your muscles, soft warmth leaving you barely willing to move a finger. Surprisingly, you're not alarmed, you're comforted. You sigh, closing your eyes and drifting off, the bone-deep warmth spreading further.

When you wake up, your head feels tighter, and yet at the same time your body feels looser, ready to improve. Looking around there is nobody beside you in the room, the door wide open. Looks like after doing her part, Temptress already left. Slightly unsatisfied you return to the drinking hall.

[do flag SPIRIT_STONES -= 10][do goto journey_to_the_east.entering_inn][do fx advanceMinutes(30)][/if][/if][/if]

<<<SCENE>>>
---
id: "journey_to_the_east.diana_at_jtt_e_main"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Healing", "goto": "journey_to_the_east.diana_at_jtt_e_main_heal", "if": "((player.hp < todo(\"player.maxOverHP()\"))) && ((player.gems >= 50))"}, {"label": "C.C.(Base)", "goto": "journey_to_the_east.diana_at_jtt_e_main_curses1", "if": "((((todo(\"player.statStore.hasBuff('Weakened')\") || todo(\"player.statStore.hasBuff('Drained')\")) || todo(\"player.statStore.hasBuff('Damaged')\")) && (flag.DIANA_CURE_COOLDOWN <= 0))) && ((player.gems >= 150))"}, {"label": "C.C.(Mult)", "goto": "journey_to_the_east.diana_at_jtt_e_main_curses2", "if": "((((todo(\"player.statStore.hasBuff('Weakened')\") || todo(\"player.statStore.hasBuff('Drained')\")) || todo(\"player.statStore.hasBuff('Damaged')\")) && (flag.DIANA_CURE_COOLDOWN <= 0))) && ((player.gems >= 150))"}, {"label": "Back", "goto": "journey_to_the_east.entering_inn__False"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:306"
todo: 6
---
[if (todo("DianaTavernTalks1"))]"*You came again.*" Her eyes alight with anticipation. "*Do you need any healing or curing?*"[else]"*Greetings, I am a healer. Anyone that has any health problems or issues can come to me and I will lend aid.*" Her eyes dart to her sides before returning to you, "*With an appropriate price, of course.*" The Horse-morph pauses, "*So. Do you need any healing or curing ailments?*"[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.diana_at_jtt_e_main_heal"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.diana_at_jtt_e_main"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:330"
todo: 2
---
[do stat gems -= 50]You ask if she could tend to your injuries, to which she perks up, rubbing her hands together with grinning eyes, "*Of course I can!*"

The horse-morph stands up, walking around you as she stops at your back before moving her hands across your [skin], making you gasp as you feel a strong tingling sensation from her fingertips. Sparks of magic dance across your [skin] as her potent magic washes away your pains and injuries.

The sparks intensify, becoming almost painful, causing you to grimace, but she quickly hushes you as the sound touch from her on your body soothes the pain. Then, it's all over as Nadia lets go, taking a step back. Your wounds have sealed, and injuries fade as if they never existed.

[if (status.CombatWounds)][if ((statusv("CombatWounds", 1) > 0.2))][do fx addStatusValue("CombatWounds", 1, -(0.2))][else][do fx removeStatusEffect("CombatWounds")][/if][/if][do fx HPChange((todo("player.maxOverHP()") * 0.25), true)][do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "journey_to_the_east.diana_at_jtt_e_main_curses1"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.diana_at_jtt_e_main"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:345"
todo: 1
---
[do stat gems -= 150][do flag DIANA_CURE_COOLDOWN = 8]You ask if she can cure your curses, to which she nods. The horse-morph stands up and walks around you, stopping at your back. She begins to move her hands across your body, rubbing your [skin], forcing a small gasp as you feel a strong tingling sensation from her fingertips as it washes away your curses.

The sparks of magic intensify, to an almost painful state. Your grimace, but she quickly hushes you, her soft touch of your body soothing the pain. Then, it's over. She steps back as your curses have lessened.

[do fx advanceMinutes(15)]

<<<SCENE>>>
---
id: "journey_to_the_east.diana_at_jtt_e_main_curses2"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.diana_at_jtt_e_main"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:359"
todo: 1
---
[do stat gems -= 150][do flag DIANA_CURE_COOLDOWN = 8]You ask if she can cure your curses, to which she nods. The horse-morph stands up and walks around you, stopping at your back. She begins to move her hands across your body, rubbing your [skin], forcing a small gasp as you feel a strong tingling sensation from her fingertips as it washes away your curses.

The sparks of magic intensify, to an almost painful state. Your grimace, but she quickly hushes you, her soft touch of your body soothing the pain. Then, it's over. She steps back as your curses have lessened.

[do fx advanceMinutes(30)]

<<<SCENE>>>
---
id: "journey_to_the_east.neisabut_p_cgot_k_od"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "journey_to_the_east.reentering_the_dungeon"}, {"label": "No", "goto": "journey_to_the_east.first_time_meeting_neisa_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:377"
todo: 0
---
As you walk towards Neisa, she does a double take as she sees you alive and well."Well damn. How'd you survive.... never mind. I don't want to know. You still owe me for that expedition, so I'll be waiting here until you're better prepared."Unless... you want to go back in now?

<<<SCENE>>>
---
id: "journey_to_the_east.reentering_the_dungeon"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "river_dungeon.enter_dungeon"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:386"
todo: 2
---
With a nod, you shake her hand, and she gets up from her chair, before the two of you head back towards the dungeon.[do fx createStatusEffect("CombatFollowerNeisa", round((50 * (1 + (0.2 * todo("player.newGamePlusMod()"))))), (12 + ((1 + floor((12 / 5))) * todo("player.newGamePlusMod()"))), 0, 0)][do flag PLAYER_COMPANION_1 = "Neisa"]

<<<SCENE>>>
---
id: "journey_to_the_east.enter_dungeon_with_neisa"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "river_dungeon.enter_dungeon"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:391"
todo: 2
---
[do fx createStatusEffect("CombatFollowerNeisa", round((50 * (1 + (0.2 * todo("player.newGamePlusMod()"))))), (12 + ((1 + floor((12 / 5))) * todo("player.newGamePlusMod()"))), 0, 0)][do flag PLAYER_COMPANION_1 = "Neisa"]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_neisa"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "journey_to_the_east.first_time_meeting_neisa_yes"}, {"label": "No", "goto": "journey_to_the_east.first_time_meeting_neisa_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:402"
todo: 0
---
A woman in heavy armor is sitting on one of the chairs. You can barely see her blue eyes and black hair, hidden under a thick visor attached to her helmet.

"*What are you looking at? If it's for a job, you came to the right place. Name's Neisa. Pay me right, and my blade is yours. If you're not gonna hire me, then you can get away from me and leave me to my drink.*"

You sit down, giving Neisa an interested look. She sits up, cracking her knuckles. You tell Neisa that yes, you're looking for a hired sword. One unafraid to enter that cave near the back of He'Din Xiao. 

She rolls her eyes, giving you a wave of the hand. "*Oh this again? Not surprised there. Must've been ten people that went down there alone and never came back. The guards are probably sick of their crap. Sure I could accompany you in there...But for a price. The treasure in that cave? I want it. Hell, it doesn't look like you are getting in otherwise. What'll it be?*"

Do you purchase the mercenary's Services?

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_neisa_yes"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "river_dungeon.enter_dungeon"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:413"
todo: 2
---
You shake hand with the mercenary sealing the deal.

"*You won’t regret it. Down there, everything counts. By the way names Neisa try not to forget it too fast.*"

Well you finally can enter the dungeon. You guess having another warrior with you should at least reduce the chance whatever lives in there gets a shot at using your prone body if your defeated.

Seeing as you come in pair the guards let you in thought with a final warning.

"*Try not to die down there. A lot of people went in and never came back.*"

You will keep that in mind.

[do flag NEISA_FOLLOWER = 3][do fx createStatusEffect("CombatFollowerNeisa", round((50 * (1 + (0.2 * todo("player.newGamePlusMod()"))))), (12 + ((1 + floor((12 / 5))) * todo("player.newGamePlusMod()"))), 0, 0)][do flag PLAYER_COMPANION_1 = "Neisa"]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_neisa_no"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:423"
todo: 0
---
You are not interested into a mercenary right now but you thank her for proposing. She shrugs it off.

"*No skin off my back. Come back over if ya change your mind.*"

[do flag NEISA_FOLLOWER = 2]

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_after_decline"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Yes", "goto": "journey_to_the_east.first_time_meeting_neisa_yes"}, {"label": "No", "goto": "journey_to_the_east.first_time_meeting_neisa_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:429"
todo: 0
---
The mercenary come to attention as you approach her.

"*So changed your mind about it?*"

Do you hire her?

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Hire her", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_hire_her"}, {"label": "No", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:437"
todo: 0
---
[if ((flag.NEISA_FOLLOWER == 5))]You walk up to Neisa who reminds you right away.

"*I work for 1 spirit stone a day and payment is once per week. This is not negotiable.*"

[else]You walk up to Neisa who acknowledges your presence right away.

"*Aye [name] how's the adventuring going? I've been without a contract for a while now and it so happens I could lend you my services. Only 1 spirit stone a day, paid out once per week, I need something to subsist on.*"

Do you hire her?

[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration2"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Pay", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_pay", "if": "((flag.SPIRIT_STONES >= 10))"}, {"label": "Don't pay", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_dont_pay"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:451"
todo: 0
---
Neisa gets to the point right away.

"*I'm still waiting for those 10 spirit stone you owe me [name].*"

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration_dont_pay"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:459"
todo: 0
---
You walk away to go get the cash. You're lucky she doesn't send the city guards on your back.

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration_pay"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Hire her", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_hire_her"}, {"label": "No", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration_no"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:463"
todo: 0
---
[do flag SPIRIT_STONES -= 10]You hand over the payment, Neisa counting to be sure.

"*Looks like we're even. I'll pass on the fact you skipped the payment. Feel free to hire me again...so long as you can afford it.*"

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration_hire_her"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:471"
todo: 0
---
Neisa packs up her things, ready to accompany you.

"*Well lead the way, Boss.*"

(**Neisa has been added to the Followers menu!**)

[if ((flag.NEISA_FOLLOWER < 6))][do flag NEISA_LVL_UP = 1][do flag NEISA_DEFEATS_COUNTER = 0][if ((flag.NEISA_AFFECTION < 10))][do flag NEISA_AFFECTION = 1][/if][/if][do flag NEISA_FOLLOWER = 7]

<<<SCENE>>>
---
id: "journey_to_the_east.meeting_neisa_post_dungeon_exploration_no"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:483"
todo: 0
---
Nah, you don't have that much right now.

"*Well, shit. I hope whatever you meet out there doesn't outright kill or fuck the soul out of you then. See me again if you ever change your mind.*"

[if ((flag.NEISA_FOLLOWER == 4))][do flag NEISA_FOLLOWER = 5][/if]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_nekomata_boy"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "No", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy_no"}, {"label": "Yes", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy_yes"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:490"
todo: 0
---
[if ((flag.CURSE_OF_THE_JIANGSHI == 1))]You wave again at the sketchy cat morph.

"*Hey it's you, the human! Have you thought it through and are you ready to take on my offer? There's 3000 gems down the line if you say yes.*"

[else]You wave at the weird cat morph who lifts his eyes from his drink to acknowledge you then opens his eyes wide in surprise.

"*A real human, here of all places? You just came at the perfect time [if (gender() != 2)]mister[else]miss[/if]!*"

The perfect time?

"*I am a researcher studying the flow of Chi in the human body, the spiritual energy outsiders calls soulforce. I would like you to assist me in proving my thesis that humans are naturally disposed to soulforce.*"

What is in it for you?

"*Gems… how about three thousand? I know you outsiders have no interest in spirit stones and all I need is your collaboration here and now.*"

Why now… he sure did make an interesting offer. Do you shake hands and seal the deal with him?[if ((flag.PATCHOULI_FOLLOWER >= 2))] Something tells you catmorphs aren't exactly the most trustworthy of people. It might be Patchouli who's getting in your head again.[/if]

[/if]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_nekomata_boy_no"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.entering_inn"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:509"
todo: 0
---
Yeah no, this is looking too good to be true and truth be told it likely is. You tell the sketchy cat you will pass on it for now and head back towards the bar.

[do flag CURSE_OF_THE_JIANGSHI = 1]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_nekomata_boy_yes"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.first_time_meeting_nekomata_boy_yes_part2"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:514"
todo: 0
---
You shake hand with the twin tailed cat morph.

"*It's a deal! Now come over to my house, I will get those tests done fast and then you can leave three thousand gems richer.*"

He leads you to a big house at the far side of town and once inside, shows you the way to his lobby.

"*After you, just go sit in the chair on the side, close your eyes and relax.*"

You walk down the stairs then head for a chair to the side but just as you head for the seat you're suddenly struck by something heavy behind the head.

[do flag CURSE_OF_THE_JIANGSHI = 2]

<<<SCENE>>>
---
id: "journey_to_the_east.first_time_meeting_nekomata_boy_yes_part2"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "@camp"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:524"
todo: 39
---
You wake up a few minutes later strapped to what appears to be a table. Your mind feels hazy, as if you were floating in the fog.

"*Awake so soon? Well I guess that’s fine, it’s not like I don't enjoy when they struggle anyway. Can you even hear me in there? Well that's unlikely, what with all the sedative I injected in you, couldn't afford you waking and putting up a fight while I was playing dress up right?*"

The cat morph chuckles to himself and you indeed notice the guy took his time to rid you of your armor, weaponry and other troublesome equipment. You're now dressed in what appears to be traditional oriental clothes fit for a [if (gender() != 2)]man[else]woman albeit of a somewhat risqué style[/if], he even took the time to braid your hair.

"*See, I have a client up there who is VERY fond of humans… human sex slaves that is. This guy likes his slaves obedient and always ready to serve with the bare minimum willpower yet willing and capable of defending him. Friend, it so happens that the slave market is an ever evolving business, one I intend to get rich with, so you’re going to help me with that. Did you know that by violently stripping potential slaves of their life forces, pouring a decent amount of corruption and making them energy dependant, you can create efficient and willing sex zombies? You of all people shall become the fruit of my years of research into creating the perfect slave, I call this new model of sex zombie, Jiangshi. First things first though, let's make you better looking.*"

You try to protest but before you know it the mad cat grabs what appears to be a paper tag and sticks it to your forehead. The cat chuckles.

"*Don't you worry it will all be over soon, the suffering is momentary if there is any. All you will think about is sex and within seconds you will be too empty-headed to care about anything else.*"

[if (((gender() > 1) && (biggestTitSize() > 0)))]You moan, confused as your breast begins to heat up and inflate, your nipples stiffening as your boobs balloons in to [if ((biggestTitSize() < 7))]a pretty impressive E.[do fx growTits((7 - biggestTitSize()), 1, false, 3)][else][do fx growTits(1, 1, false, 3)]a pretty impressive [$ biggestTitSize()].[/if][if (hasCock())] This said the transformation doesn't end there as heat begins to move down to your crotch.[/if][/if][if ((gender() == 1))] Your penis suddenly begins to drip pre as you immediately go erect, the blood vessels pulsing purple as if your cock was possessed while your member inflates in size, gaining [if ((cockLength(0) <= 12))]five[else]two and a half[/if] extra inches![do fx growCock(0, 5)][/if][if ((player.femininity > 50))][do stat femininity = 100][else][do stat femininity = 0][/if] The sexual changes are so intense you cum at once, your expression turning vacant. Your face begins to tingle as the magic alters your hormones, maxing out your [if (gender() != 2)]masculinity[else]femininity[/if], you sure must look great right now. It'd be nice if it ended there but it doesn't, you watch in horror as your skin begins to bleach out, becoming paler by the second. You hear the last of your heartbeat a few seconds later before it falls silent. Your body stiffens to mimic this inertia, moving your joints is going to be difficult. Despite all this, your sensations don't all die out, instead you begin to hear a different kind of heartbeat, the cat’s cock looks increasingly tempting now. How do you know it has a cock? It'd be a simple guess if not for the fact that you can smell and literally see his soulforce accumulating at his crotch. You need to get off this table and get to it, you yearn for it desperately. Food… this thing is food! Your mind begins to recede into a sluggish state, all of your thoughts focusing on sex. You voice your need with a long dim witted moan, trying to reach for the cat morph’s robe with your stiff yet tied up arms.

"*Looks like the changes are about over, Ahh...I love that vacant, stupid expression of yours, that’s the look of someone who can only think about dicks and cunts. So, since you’re already this eager, how about you have a taste of mine, Eh???*"

He grins wide and opens up his wizard robe, revealing the hardening cock you have been focusing on all this time before he unstraps you from the table and lets you get up on your own. Without hesitation, you take his cock inside your mouth. He grumbles to himself, annoyed at your sluggish, somewhat stiff motions, but you still manage to wrap your lips around him, rocking back and forth as you suck him off.

"*Um, I didn't consider rigor mortis in my calculation, I will need to mention this hiccup to the client… at least [if (gender() != 2)]he[else]she[/if] makes up for it with enthusiasm.*"

A few seconds later he finally orgasms, causing that amassed energy in his cock to flood down your throat in a white cascade. You almost faint as pleasure floods your head... You watch his reaction, waiting for an opening...You realize the fog has lifted somewhat! For whatever reason, this seems to not only restore your mind but also sharpen it. You bend your arm, and your range of motion also seems to have returned!. It would seem your torturer messed up something in the charm and instead of removing your free will, he only emptied you of it, turning you into some kind of energy vampire that gets dumber when starved. Well your face might be stuck in that zombie like expression right now but your mind is racing as you take full awareness of the situation, and how easily it would be to turn the tables on your captor.

Satisfied with fucking your throat, the cat morph heads to the back of the room to retrieve a big box, likely the one he intended for you to lay into until he shipped you to whatever asshole serves as his client. Poor guy thinks you're too stupid to attempt anything. He gets one hell of a surprise as you grab his left arm with until now unprecedented agility, immobilizing him and begin to drink directly from the tap of his life force through your hand. He did say something about making you capable of guarding your master too, right? Seems he loaded you with quite a few upgrades. Guess he didn't account for the risks of getting overwhelmed by his own creations as you literally drain his soulforce until he passes out. You let him fall limply on the ground and look at him, he has foam at the mouth. Geeze your nails are poisonous too? While you doubt you killed him, you don't want him to just get away with this either so you dump him in the box he originally reserved for you and lock him up.

Thinking your problems to be over, you attempt to remove the cursed spell tag on your forehead. You pull hard, but to your surprise it just doesn't come off. Guess you're stuck into this weird zombie like existence until you can find someone to help you with this. You literally hop out of the mage’s house, arm stretched forward, and head back to camp.

(**Gained Perks: Halted vitals, Super strength, Poison nails, Rigidity, Life leech, Undeath, Energy dependent**)

[do fx createPerk("HaltedVitals", 0, 0, 0, 0)][do fx createPerk("SuperStrength", 0, 0, 0, 0)][do fx createPerk("PoisonNails", 0, 0, 0, 0)][do fx createPerk("Rigidity", 0, 0, 0, 0)][do fx createPerk("LifeLeech", 0, 0, 0, 0)][do fx createPerk("Undeath", 0, 0, 0, 0)][if (perk.RacialParagon)][do flag APEX_SELECTED_RACE = todo("Races.JIANGSHI")][/if][do fx createPerk("EnergyDependent", 0, 0, 0, 0)][if ((flag.HAIR_GROWTH_STOPPED_BECAUSE_LIZARD == 0))][do flag HAIR_GROWTH_STOPPED_BECAUSE_LIZARD += 1][/if][if (!(player.weapon.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_WEAPON_ID = todo("item.id")][/if][/if][if (!(player.weaponRange.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_WEAPON_R_ID = todo("item.id")][/if][/if][if (!(player.shield.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_SHIELD_ID = todo("item.id")][/if][/if][if (!(player.armor.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_ARMOR_ID = todo("item.id")][/if][/if][do fx setArmor("TRADITC", false, true)][if (!(player.lowerGarment.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_UNDERWEAR_BOTTOM_ID = todo("item.id")][/if][/if][if (!(player.upperGarment.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_UNDERWEAR_UPPER_ID = todo("item.id")][/if][/if][if (!(player.headJewelry.isNothing))][if ((todo("item") && !(todo("item.isNothing"))))][do flag PLAYER_DISARMED_HEAD_ACCESORY_ID = todo("item.id")][/if][/if][do fx setHeadJewelry("JIANGCT", false, true)][if (perk.BimboBody)][do fx removePerk("BimboBody")][/if][if (perk.BimboBrains)][do fx removePerk("BimboBrains")][/if][if (perk.BroBody)][do fx removePerk("BroBody")][/if][if (perk.BroBrains)][do fx removePerk("BroBrains")][/if][if (perk.FutaForm)][do fx removePerk("FutaForm")][/if][if (perk.FutaFaculties)][do fx removePerk("FutaFaculties")][/if][do fx updateRacialAndPerkBuffs()]

<<<SCENE>>>
---
id: "journey_to_the_east.entering_inn__False"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "Drink", "goto": "journey_to_the_east.drink_alcohol"}, {"label": "Felix", "goto": "journey_to_the_east.shady_person"}, {"label": "Adv.Guild", "goto": "adventurer_guild.boardkeeper_yang_main"}, {"label": "5/0/0", "goto": "journey_to_the_east.table_no5", "if": "((fn(\"journey_to_the_east.workHoursMadam\") || fn(\"journey_to_the_east.workHoursTemptress\")))"}, {"label": "???", "goto": "michiko.first_meeting_michiko", "if": "((flag.MICHIKO_FOLLOWER < 1))"}, {"label": "???", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy", "if": "((((flag.CURSE_OF_THE_JIANGSHI < 2) && todo(\"player.isPureHuman()\"))) && ((flag.CURSE_OF_THE_JIANGSHI < 1)))"}, {"label": "???", "goto": "journey_to_the_east.first_time_meeting_nekomata_boy", "if": "((((flag.CURSE_OF_THE_JIANGSHI < 2) && todo(\"player.isPureHuman()\"))) && ((flag.CURSE_OF_THE_JIANGSHI == 1)))"}, {"label": "ShieldMaiden", "goto": "journey_to_the_east.first_time_meeting_neisa", "if": "((flag.NEISA_FOLLOWER == 1))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_after_decline", "if": "((flag.NEISA_FOLLOWER == 2))"}, {"label": "Neisa", "goto": "journey_to_the_east.neisabut_p_cgot_k_od", "if": "((flag.NEISA_FOLLOWER == 3))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration", "if": "(((flag.NEISA_FOLLOWER == 4) || (flag.NEISA_FOLLOWER == 5)))"}, {"label": "Neisa", "goto": "journey_to_the_east.meeting_neisa_post_dungeon_exploration2", "if": "((flag.NEISA_FOLLOWER == 6))"}, {"label": "Healer", "goto": "journey_to_the_east.diana_at_jtt_e_main", "if": "(todo(\"DianaTavernTalks1\"))"}, {"label": "???", "goto": "journey_to_the_east.diana_at_jtt_e_main", "if": "(!(todo(\"DianaTavernTalks1\")))"}, {"label": "Leave", "goto": "@ext:heXinDao.riverislandVillageStuff"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:81"
todo: 2
---
You can see many people enjoying a meal or drink in the dining hall. Behind his counter, a barman moves to and fro, serving drinks or polishing a glass in front of him with a rag.

<<<SCENE>>>
---
id: "journey_to_the_east.confirm_buy_drink"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:133"
todo: 3
---


<<<SCENE>>>
---
id: "journey_to_the_east.debit_item__itype"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: []
next: "journey_to_the_east.shady_person__False"
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:182"
todo: 1
---
[do flag SPIRIT_STONES -= (todo("itype.value") / 10)][do fx takeItem("itype")]

<<<SCENE>>>
---
id: "journey_to_the_east.shady_person__False"
npc: "journey_to_the_east"
image: null
gates: []
effects: []
choices: [{"label": "necklaces.NECRONE.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "weapons.NECROWA.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "shields.NECROSH.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "necklaces.EZEKIELN.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "headjewelries.EZEKIELC.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "jewelries.EZEKIELS.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "miscjewelries.EZEKIELSL.shortName", "goto": "journey_to_the_east.item_buy"}, {"label": "Back", "goto": "journey_to_the_east.entering_inn__False"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Places/HeXinDao/JourneyToTheEast.as:149"
todo: 0
---
"*Welcome to 'Felix's Corner' traveler. Do you wanna buy something?*" asks the cat head ending it with a short purr. "*We have wares if you have the spirit stones.*"

After that the other head stops looking around, baring its teeth at you. "*If you not interested in buying anything, then get lost... we don't have all day.*"
