// base-talents-per-patch.js

import { baseTalents } from '../db/base-talents.js';
import { foreverTalents } from "../db/forever-talents.js";
import { peoplesTalents } from '../db/custom/peoples-talents.js';

const versionGroups = {
    vanilla: [
        "1.1.0", "1.2.0", "1.3.0", "1.4.0", "1.5.0",
        "1.6.0", "1.7.0", "1.8.0", "1.9.0", "1.10.0",
        "1.11.0", "1.12.0", "1.13.0", "1.14.1", "1.15.0", 
        "1.16.0t", "1.16.1t", "1.17.2t", "1.18.1t",
    ],
    tbc: ["1.0.0e", "2.5.0"],
    wotlk: ["3.2.0", "3.4.0"],
    cataclysm: ["4.4.2"],
    forever: [
        "1.60.0",
        "1.60.1.69876", "1.60.1.70009", "1.60.1.70170",
        "1.60.1.70291", "1.60.1.70425", "1.60.1.70707",
        "1.60.1.70755", "1.60.1.70888", "1.60.1.71037",
        "1.60.1.71139", "1.60.1.71309",
    ],
    peoples: [
        "1.70.0"
    ],
    custom: ["custom1"]
};

const talentSources = {
    vanilla: baseTalents.vanilla,
    forever: foreverTalents,
    peoples: peoplesTalents,
    tbc: baseTalents.tbc,
    wotlk: baseTalents.wotlk,
    cataclysm: baseTalents.cataclysm,
    custom: baseTalents.custom
};

/*
export const talentsAttributedByVersion = {
    "1.1": cloneDeep(baseTalents.vanilla),
    "1.2": cloneDeep(baseTalents.vanilla),
    "1.3": cloneDeep(baseTalents.vanilla),
    "1.4": cloneDeep(baseTalents.vanilla),
    "1.5": cloneDeep(baseTalents.vanilla),
    "1.6": cloneDeep(baseTalents.vanilla),
    "1.7": cloneDeep(baseTalents.vanilla),
    "1.8": cloneDeep(baseTalents.vanilla),
    "1.9": cloneDeep(baseTalents.vanilla),
    "1.10": cloneDeep(baseTalents.vanilla),
    "1.11": cloneDeep(baseTalents.vanilla),
    "1.12": cloneDeep(baseTalents.vanilla),
    "1.13": cloneDeep(baseTalents.vanilla),
    "1.16.0t": cloneDeep(baseTalents.vanilla),
    "1.16.1t": cloneDeep(baseTalents.vanilla),
    "1.17.2t": cloneDeep(baseTalents.vanilla),
    "1.0.0e": cloneDeep(baseTalents.tbc),
    "2.4": cloneDeep(baseTalents.tbc),
    "3.2.0": cloneDeep(baseTalents.wotlk),
    "3.3.5": cloneDeep(baseTalents.wotlk),
    "4.3.5": cloneDeep(baseTalents.cataclysm),
    "custom1": cloneDeep(baseTalents.custom),
    "1.60.1": cloneDeep(baseTalents.vanilla)
};
*/

function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function normalizeClassKeys(expansionData) {
    const result = {};
    for (const [classKey, classData] of Object.entries(expansionData ?? {})) {
        result[classKey.toLowerCase().replace(/\s+/g, '_')] = classData;
    }
    return result;
}

export const talentsAttributedByVersion = Object.entries(versionGroups).reduce(
    (acc, [expansion, versions]) => {
        for (const version of versions) {
            acc[version] = normalizeClassKeys(cloneDeep(talentSources[expansion]));
        }
        return acc;
    },
    {}
);
