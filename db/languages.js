// languages.js

import { races } from "./races.js";

let HUMAN    = races.HUMAN;
let DWARF    = races.DWARF;
let NIGHTELF = races.NIGHTELF;
let GNOME    = races.GNOME;
let DRAENEI  = races.DRAENEI;
let ORC      = races.ORC;
let TAUREN   = races.TAUREN;
let TROLL    = races.TROLL;
let UNDEAD   = races.UNDEAD;
let BLOODELF = races.BLOODELF;

export const languages = Object.freeze({
    common: {
        name: 'Common',
        description: ['Allows you to speak in Common.'],
        availableToRaces: [HUMAN, DWARF, GNOME, NIGHTELF],
        linkToWowhead: "https://www.wowhead.com/classic/spell=668/language-common",
    },
    darnassian: {
        name: 'Darnassian',
        description: ['Allows you to speak in Darnassian.'],
        availableToRaces: [NIGHTELF],
        linkToWowhead: "https://www.wowhead.com/classic/spell=671/language-darnassian",
    },
    demon_tongue: {
        name: 'Demon Tongue',
        description: ['Allows you to speak in Demon Tongue.'],
        availableToRaces: null,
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
        availableToRaces: [UNDEAD],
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
        availableToRaces: [ORC, TAUREN, TROLL, UNDEAD],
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
        availableToRaces: null,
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
});

// icon: "inv_misc_note_05"
