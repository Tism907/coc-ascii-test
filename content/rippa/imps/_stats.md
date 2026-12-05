# imps stat block

## Monsters/Imp.as

```as3
this.a = "the ";
this.short = "imp";
this.imageName = "imp";
this.long = "An imp is short, only a few feet tall.  An unkempt mane of shaggy black hair hangs from his head, parted by two short curved horns.  His eyes are solid black, save for tiny red irises which glow with evil intent.  His skin is bright red, and unencumbered by clothing or armor, save for a small loincloth at his belt.  His feet are covered by tiny wooden sandals, and his hands tipped with sharp claws.  A pair of tiny but functional wings occasionally flap from his back.";
this.race = "Imp";
this.createCock(rand(2) + 11, 2.5, CockTypesEnum.DEMON);
createBreastRow(0);
this.tallness = rand(24) + 25;
initStrTouSpeInte(20, 10, 25, 12);
initLibSensCor(45, 45, 100);
this.weaponName = "claws";
this.weaponVerb="claw-slash";
this.armorName = "leathery skin";
this.lust = 40;
this.temperment = TEMPERMENT_LUSTY_GRAPPLES;
this.level = 1;
this.gems = rand(5) + 5;
this.drop = new WeightedDrop().
this.special1 = lustMagicAttack;
checkMonster();
```
## Monsters/ImpLord.as

```as3
this.a = "the ";
this.short = "imp lord";
this.imageName = "implord";
this.long = "The greater imp has an angular face, complete with curved nose and burnt red skin typical of imps.  He has no hair on his head, leaving his cold, lust-clouded, black eyes unobstructed.  Just above his long pointed ears are two curved bovine horns.  While still short, he's much taller then the average imp, being nearly four feet tall, and extremely well-muscled.  A pair of powerful wings extends out from his shoulders, however, you suspect he wouldn't be able to fly for long due to his extreme bulk.  A thick coating of fur starts at his well toned hips and works its way down his powerful legs.  His legs end in a pair of oddly jointed, demonic hooves.  His demonic figure is completed by a thin tail that has an arrowhead shaped tip.\n\nThe greater imp, like most imps wear very little clothing; only a simple loincloth and satchel hang from his waist.  You also note that the imp has two barbell piercings in his nipples. The creature doesn't seem to have any weapons, aside from his sharp black finger nails.";
this.race = "Imp";
this.createCock(rand(2) +11,2.5,CockTypesEnum.DEMON);
createBreastRow(0);
this.tallness = rand(14) + 40;
initStrTouSpeInte(55, 40, 75, 42);
initLibSensCor(55, 35, 100);
this.weaponName = "fist";
this.weaponVerb="punch";
this.weaponAttack = 10;
this.armorName = "leathery skin";
this.armorDef = 5;
this.bonusHP = 100;
this.lust = 30;
this.lustVuln = .65;
this.temperment = TEMPERMENT_LUSTY_GRAPPLES;
this.level = 7;
this.gems = rand(15) + 25;
this.drop = new WeightedDrop().
this.special1 = lustMagicAttack;
checkMonster();
```
## Monsters/ImpWarlord.as

```as3
this.a = "the ";
this.short = "imp warlord";
this.imageName = "impwarlord";
this.long = "The greater imp has an angular face, complete with curved nose and burnt red skin typical of imps.  He has a black hair on his head and his eyes are deep black.  Just above his long pointed ears are two curved bovine horns.  While still short, he's much taller than the average imp, being nearly four feet tall, and extremely well-muscled.  A pair of powerful wings extends out from his shoulders, however, you suspect he wouldn't be able to fly for long due to his extreme bulk.  A thick coating of fur starts at his well toned hips and works its way down his powerful legs.  His legs end in a pair of oddly jointed, demonic hooves.  His demonic figure is completed by a thin tail that has an arrowhead shaped tip.\n\nUnlike most imps, he is wearing a metal chestplate and bracers for protection. He doesn't appear to be wearing anything other than his armor and loincloth.  He wields a sword in his right hand and he doesn't appear to wield anything in his left hand, suggesting that he also attacks with his claws.";
this.race = "Imp";
this.createCock(rand(2) +11,2.5,CockTypesEnum.DEMON);
createBreastRow(0);
this.tallness = rand(14) + 40;
initStrTouSpeInte(80, 65, 85, 56);
initLibSensCor(55, 35, 100);
this.weaponName = "sword";
this.weaponVerb="slash";
this.weaponAttack = 20;
this.armorName = "platemail";
this.armorDef = 17;
this.bonusHP = 350;
this.lust = 30;
this.lustVuln = .4;
this.temperment = TEMPERMENT_LUSTY_GRAPPLES;
this.level = 16;
this.gems = rand(20) + 40;
this.drop = new WeightedDrop().
this.special1 = lustMagicAttack;
this.special2 = clawAttack;
checkMonster();
```
## Monsters/ImpOverlord.as

```as3
createStatusEffect(StatusEffects.ChargeWeapon, 25, 0, 0, 0);
createStatusEffect(StatusEffects.Might, 20, 20, 0, 0);
this.a = "the ";
this.short = "imp overlord";
this.imageName = "impoverlord";
this.long = "The greater imp has an angular face, complete with curved nose and burnt red skin typical of imps.  He has a black hair on his head and his eyes are deep black.  Just above his long pointed ears are two curved bovine horns.  While still short, he's much taller than the average imp, being nearly four feet tall, and extremely well-muscled.  A pair of powerful wings extends out from his shoulders, however, you suspect he wouldn't be able to fly for long due to his extreme bulk.  A thick coating of fur starts at his well toned hips and works its way down his powerful legs.  His legs end in a pair of oddly jointed, demonic hooves.  His demonic figure is completed by a thin tail that has an arrowhead shaped tip.  Glowing veins line his body, giving him a mystical appearance. \n\nHe is wearing shark-teeth necklace and a suit of armor cleverly fashioned from bee-chitin. The precum-stained loincloth does little to cover his large demonic member and his butt is exposed to the world. He’s wielding a scimitar in his right hand and he doesn’t appear to be wielding anything else, suggesting that he also attacks with claws.";
this.race = "Imp";
this.createCock(rand(2) +12,2.5,CockTypesEnum.DEMON);
createBreastRow(0);
this.tallness = rand(14) + 40;
initStrTouSpeInte(100, 95, 85, 66);
initLibSensCor(55, 35, 100);
this.weaponName = "scimitar";
this.weaponVerb="slash";
this.weaponAttack = 30;
this.armorName = "sexy black chitin armor-plating";
this.armorDef = 20;
this.bonusHP = 600;
this.lust = 30;
this.lustVuln = .3;
this.temperment = TEMPERMENT_LUSTY_GRAPPLES;
this.level = 21;
this.gems = rand(25) + 55;
this.drop = new WeightedDrop().
checkMonster();
```
