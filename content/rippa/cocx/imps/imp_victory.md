---
id: "imp_victory"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label":"Breastfeed","goto":"are_imps_lactose_intolerant","if":"(status.Feeder)"},{"label":"Kill Him","goto":"kill_imp"},{"label":"B.Titfuck","goto":"lusty_maiden_paizuri","if":"((player.lust > 33)) && (wearingLustyMaidensArmor())"},{"label":"Leave","goto":"@camp"},{"label":"Male Rape","goto":"rape_imp_with_dick","if":"(((player.lust > 33)) && (!(isTaur()))) && ((cockThatFits(monster_analCapacity()) >= 0))"},{"label":"Female Rape","goto":"rape_imp_with_pussy","if":"(((player.lust > 33)) && (!(isTaur()))) && (hasVagina())"},{"label":"Use Condom","goto":"rape_imp_with_dick__1","if":"(((player.lust > 33)) && (!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) && item.CONDOM))"},{"label":"Centaur Rape","goto":"centaur_on_imp_start","if":"(((player.lust > 33)) && !(!(isTaur()))) && (((cockThatFits(monster_analCapacity()) >= 0) || hasVagina()))"},{"label":"Group Vaginal","goto":"centaur_girl_on_imps","if":"(((player.lust > 33)) && !(!(isTaur()))) && (hasVagina())"},{"label":"Male Dom","goto":"dominate_m","if":"(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && ((cockThatFits(monster_analCapacity()) >= 0))"},{"label":"Female Dom","goto":"dominate_f","if":"(((player.lust > 33)) && ((((player.shieldName == \"Tome of Imp\") || (player.shieldName == \"cursed Tome of Imp\")) && isRace(\"IMP\", 3)))) && (hasVagina())"},{"label":"Oral Give","goto":"oral_give","if":"((player.lust > 33))"},{"label":"AnalReceive","goto":"anal_receive","if":"((player.lust > 33))"},{"label":"NippleFuck","goto":"nip_fuck_router","if":"((player.lust > 33)) && (hasFuckableNipples())"},{"label":"Fuck & Piss","goto":"piss_dom","if":"((player.lust > 33)) && ((((flag.WATERSPORTS_ENABLED >= 1) && hasCock()) && !(isTaur())))"},{"label":"Oviposit","goto":"put_bee_eggs_in_an_imp_you_monster","if":"((player.lust > 33)) && (canOvipositBee())"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:22"
todo: 0
---
You smile in satisfaction as [themonster] collapses [if ((monster.hp <= 0))]from his injuries.[else]and begins masturbating feverishly.
[/if][if (status.Feeder)][if ((player.lust >= 33))]  Sadly you realize your own needs have not been met.  Of course, you could always rape the poor thing, but it might be more fun to force it to guzzle your breast-milk.

What do you do?[else]  You're not really turned on enough to rape it, but it might be fun to force it to guzzle your breast-milk.

Do you breastfeed it?[/if][else][if (((player.lust >= 33) || canOvipositBee()))]  Sadly you realize your own needs have not been met.  Of course, you could always rape the poor thing...

Do you rape him?[/if][/if][if ((player.lust > 33))][else]You aren't aroused enough to rape him.[/if]
