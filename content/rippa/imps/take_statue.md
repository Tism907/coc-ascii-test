---
id: "take_statue"
npc: "imps"
image: null
gates: []
effects: [{"op": "if", "cond": "flag.coc_camp_wall_statues <= 0", "then": ["flag coc_camp_wall_statues = 0"], "else": []}, "flag coc_camp_wall_statues += 1", {"op": "if", "cond": "1 >= 3", "then": ["stat fatigue += 10"], "else": []}, {"op": "if", "cond": "1 >= 4", "then": ["stat fatigue += 10"], "else": []}]
choices: []
next: "@camp"
source: "coc-uee:classes/classes/Scenes/Monsters/ImpScene.as:2143"
todo: 3
---

[if (flag.coc_camp_wall_statues <= 0)][if ((1) == 1)]You heft the statue onto your shoulder with a practised ease, as it is as light as a small wooden log for you. As you spend the next hour carrying it back to camp, you feel frustrated at the land for making your trip so long. You put the statue down near your camp wall as you wonder how effective it will be at keeping these pests away.[elseif ((1) == 2)]You heft the statue onto your back with a practised ease, though maneuvering with the bulky thing is harder than you expected. For something so small, it sure is heavy. As you spend the next couple of hours carrying it back to camp, you feel frustrated at the land for making your journey so long. You put the statue down near your camp wall, stretching and rubbing at the sore spots on your back and shoulders as you wonder how effective it will be at keeping these pests away.[elseif ((1) == 3 || (1) == 4)]You try to lift the statue, but are simply unable to. You huff angrily as you pace around it, trying to figure out how you can get it back to camp. You look through your belongings and around the area for something to help you move the damned thing. After 20 minutes of searching you manage to find enough resources to make a small sled that you can pull along with some rope. You position it behind the statue and kick the statue over, smiling a little as you let out some of that anger. With the statue soon secured in place you begin the long trek home, dragging the statue behind you. By the time you reach the camp you are exhausted, your arms and [legs] burning in protest of the excessive labour transporting this thing took. Panting, you untie the statue and drag it up to lean against the camp wall, hoping the damned thing was worth dragging here.[/if][else]In the [timeText] it takes to [if (strength >= 70) carry|drag] the statue back to camp, you don't encounter any further trouble, though you're sure the sight of the statue, which you now place around your wall, helped with that. Maybe it'll help here too.[/if][if (flag.coc_camp_wall_statues == 1)]

**You now have a marble imp statue at camp!**[else]

**You now have [$ num2Text(flag.coc_camp_wall_statues)] marble imp statues at camp!**[/if]
