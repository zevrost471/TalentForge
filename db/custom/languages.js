// languages.js

import { customRaces } from "./races.js";

let HUMAN      = customRaces.HUMAN;
let DWARF      = customRaces.DWARF;
let HIGHELF    = customRaces.HIGHELF;
let NIGHTELF   = customRaces.NIGHTELF;
let GNOME      = customRaces.GNOME;
let DRAENEI    = customRaces.DRAENEI;
let ORC        = customRaces.ORC;
let TAUREN     = customRaces.TAUREN;
let TROLL      = customRaces.TROLL;
let UNDEAD     = customRaces.UNDEAD;
let DARKFALLEN = customRaces.DARKFALLEN;
let BLOODELF   = customRaces.BLOODELF;
let FURBOLG    = customRaces.FURBOLG;
let NAGA       = customRaces.NAGA;
let OGRE       = customRaces.OGRE;
let GOBLIN     = customRaces.GOBLIN;

export const languages = Object.freeze({
    common: {
        name: 'Common',
        description: ['Allows you to speak in Common.'],
        availableToRaces: [HUMAN, HIGHELF, DWARF, GNOME, UNDEAD],
        linkToWowhead: "https://www.wowhead.com/classic/spell=668/language-common",
    },
    darnassian: {
        name: 'Darnassian',
        description: ['Allows you to speak in Darnassian.'],
        availableToRaces: [NIGHTELF, FURBOLG],
        linkToWowhead: "https://www.wowhead.com/classic/spell=671/language-darnassian",
    },
    demon_tongue: {
        name: 'Demon Tongue',
        description: ['Allows you to speak in Demon Tongue.'],
        availableToRaces: [BLOODELF, NAGA, DRAENEI],
        linkToWowhead: "https://www.wowhead.com/classic/skill=139/demon-tongue",
    },
    draconic: {
        name: 'Draconic',
        description: ['Allows you to speak in Draconic.'],
        availableToRaces: null,
        linkToWowhead: "https://www.wowhead.com/classic/spell=814/language-draconic-nyi",
    },
    dwarven: {
        name: 'Dwarven',
        description: ['Allows you to speak in Dwarven.'],
        availableToRaces: [DWARF],
        linkToWowhead: "https://www.wowhead.com/classic/spell=672/language-dwarven",
    },
    gnomish: {
        name: 'Gnomish',
        description: ['Allows you to speak in Gnomish.'],
        availableToRaces: [GNOME],
        linkToWowhead: "https://www.wowhead.com/classic/spell=7340/language-gnomish",
    },
    gutterspeak: {
        name: 'Gutterspeak',
        description: ['Allows you to speak in Gutterspeak.'],
        availableToRaces: [UNDEAD, DARKFALLEN],
        linkToWowhead: "https://www.wowhead.com/classic/spell=17737/language-gutterspeak",
    },
    old_tongue: {
        name: 'Old Tongue',
        description: ['Allows you to speak in Old Tongue.'],
        availableToRaces: null,
        linkToWowhead: "https://www.wowhead.com/classic/skill=141/old-tongue",
    },
    orcish: {
        name: 'Orcish',
        description: ['Allows you to speak in Orcish.'],
        availableToRaces: [ORC, TAUREN, TROLL, OGRE],
        linkToWowhead: "https://www.wowhead.com/classic/spell=669/language-orcish",
    },
    taurahe: {
        name: 'Taurahe',
        description: ['Allows you to speak in Taurahe.'],
        availableToRaces: [TAUREN],
        linkToWowhead: "https://www.wowhead.com/classic/spell=670/language-taurahe",
    },
    thalassian: {
        name: 'Thalassian',
        description: ['Allows you to speak in Thalassian.'],
        availableToRaces: [HIGHELF, DARKFALLEN, BLOODELF],
        linkToWowhead: "https://www.wowhead.com/classic/spell=813/language-thalassian-nyi",
    },
    titan: {
        name: 'Titan',
        description: ['Allows you to speak in Titan.'],
        availableToRaces: null,
        linkToWowhead: "https://www.wowhead.com/classic/spell=816/language-titan-nyi",
    },
    troll: {
        name: 'Troll',
        description: ['Allows you to speak in Troll.'],
        availableToRaces: [TROLL],
        linkToWowhead: "https://www.wowhead.com/classic/spell=7341/language-troll",
    },
    goblin: {
        name: 'Goblin',
        description: ['Allows you to speak in Goblin.'],
        availableToRaces: [GOBLIN],
        linkToWowhead: null,
    },
    furbolg: {
        name: 'Furbolg',
        description: ['Allows you to speak in Furbolg.'],
        availableToRaces: [FURBOLG],
        linkToWowhead: null,
    },
    ogre: {
        name: 'Ogre',
        description: ['Allows you to speak in Ogre.'],
        availableToRaces: [OGRE],
        linkToWowhead: null,
    },
    draenei: {
        name: 'Draenei',
        description: ['Allows you to speak in Draenei.'],
        availableToRaces: [DRAENEI],
        linkToWowhead: null,
    },
    nazja: {
        name: 'Nazja',
        description: ['Allows you to speak in Nazja.'],
        availableToRaces: [NAGA],
        linkToWowhead: null,
    },
});

// icon: "inv_misc_note_05"
