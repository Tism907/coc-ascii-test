---
id: "imp_victory2"
npc: "imps"
image: null
gates: []
effects: []
choices: [{"label": "Kill Him", "goto": "kill_feral_imp"}, {"label": "Capture", "goto": "capture_feral_imp", "if": "((((flag.GALIA_LVL_UP > 0) && (flag.GALIA_LVL_UP < 0.5))) && !((flag.GALIA_AFFECTION > 0)))"}, {"label": "Leave", "goto": "@camp"}]
next: null
source: "CoCX-0.8.62:classes/classes/Scenes/Monsters/ImpScene.as:84"
todo: 0
---
[if ((flag.FERAL_EXTRAS == 4))]The feral imps fall to the ground, still panting and growling in anger. Despite their efforts, they quickly submit. Most of the feral imps leave, scurrying away in desperate flight. That leaves only the weakest among the pack, trampled by his brethren. As you walk towards the imp, he tries to carry himself only to fall into unconsciousness.[else]The feral imp falls to the ground panting and growling in anger.  He quickly submits however, the thoroughness of his defeat obvious.  You walk towards the imp who gives one last defiant snarl before slipping into unconsciousness.[/if]
