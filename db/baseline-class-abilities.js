// baseline-class-abilities.js

import { classes } from './classes.js';
import { abilityMasterData } from './baseline-ability-master-data.js';

let DEATH_KNIGHT = classes.DEATH_KNIGHT;
let DRUID = classes.DRUID;
let HUNTER = classes.HUNTER;
let MAGE = classes.MAGE;
let PALADIN = classes.PALADIN;
let PRIEST = classes.PRIEST;
let ROGUE = classes.ROGUE;
let SHAMAN = classes.SHAMAN;
let WARLOCK = classes.WARLOCK;
let WARRIOR = classes.WARRIOR;

export const baselineClassAbilities = {
    vanilla: {
        [DRUID]: {
            // druid - vanilla
            Balance: [
                {
                    id: "faerie_fire_1",
                    ...abilityMasterData.vanilla.Druid.faerie_fire,
                    rank: 1,
                    requiresLevel: 18,
                    description: [
                        "Decrease the armor of the target by 175 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    spentResource: 55,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=770/faerie-fire",
                },
                {
                    id: "faerie_fire_2",
                    ...abilityMasterData.vanilla.Druid.faerie_fire,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Decrease the armor of the target by 285 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    spentResource: 75,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=778/faerie-fire",
                },
                {
                    id: "faerie_fire_3",
                    ...abilityMasterData.vanilla.Druid.faerie_fire,
                    rank: 3,
                    requiresLevel: 42,
                    description: [
                        "Decrease the armor of the target by 395 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    spentResource: 95,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9749/faerie-fire",
                },
                {
                    id: "faerie_fire_4",
                    ...abilityMasterData.vanilla.Druid.faerie_fire,
                    rank: 4,
                    requiresLevel: 54,
                    description: [
                        "Decrease the armor of the target by 505 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    spentResource: 115,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9907/faerie-fire",
                },
                {
                    id: "teleport_moonglade",
                    ...abilityMasterData.vanilla.Druid.teleport_moonglade,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Teleports the caster to the Moonglade.",
                    ],
                    castTime: 10,
                    spentResource: 120,
                    duration: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18960/teleport-moonglade",
                },
                {
                    id: "barkskin",
                    ...abilityMasterData.vanilla.Druid.barkskin,
                    rank: null,
                    requiresLevel: 44,
                    description: [
                        "The druid's skin becomes as tough as bark.  Physical damage taken is reduced by 20%.  \
                        While protected, damaging attacks will not cause spellcasting delays but non-instant spells take 1 sec longer to cast and melee combat is slowed by 25%.  \
                        Lasts 15 sec.",
                    ],
                    buffText: [
                        "Physical damage taken is reduced by 20%.  \
                        While protected, damaging attacks will not cause spellcasting delays but non-instant spells take 1 sec longer to cast and melee combat is slowed by 25%.",
                    ],
                    spentResource: 15,
                    duration: 15,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22812/barkskin",
                },
                {
                    id: "moonfire_1",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 1,
                    requiresLevel: 4,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 12 Arcane damage over 9 sec.",
                    ],
                    debuffText: [
                        "4 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            4: 7, 5: 7, 6: 8, 7: 8, 8: 9, 9: 9
                            };
                            return values[level] ?? 9; // 10+ = 9
                        },
                        max: (level) => {
                            const values = {
                            4: 9, 5: 10, 6: 10, 7: 11, 8: 11, 9: 12
                            };
                            return values[level] ?? 12; // 10+ = 12
                        }
                    },
                    spentResource: 25,
                    duration: 9,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8921/moonfire",
                },
                {
                    id: "moonfire_2",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 2,
                    requiresLevel: 10,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 32 Arcane damage over 12 sec.",
                    ],
                    debuffText: [
                        "8 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            10: 13, 11: 13, 12: 14, 13: 15, 14: 16, 15: 17
                            };
                            return values[level] ?? 17; // 16+ = 17
                        },
                        max: (level) => {
                            const values = {
                            10: 17, 11: 18, 12: 19, 13: 20, 14: 21, 15: 21
                            };
                            return values[level] ?? 21; // 16+ = 21
                        }
                    },
                    spentResource: 50,
                    duration: 12,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8924/moonfire",
                },
                {
                    id: "moonfire_3",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 3,
                    requiresLevel: 16,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 52 Arcane damage over 12 sec.",
                    ],
                    debuffText: [
                        "13 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            16: 25, 17: 26, 18: 27, 19: 28, 20: 29, 21: 30
                            };
                            return values[level] ?? 30; // 22+ = 30
                        },
                        max: (level) => {
                            const values = {
                            16: 31, 17: 33, 18: 34, 19: 35, 20: 36, 21: 37
                            };
                            return values[level] ?? 37; // 22+ = 37
                        }
                    },
                    spentResource: 75,
                    duration: 12,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8925/moonfire",
                },
                {
                    id: "moonfire_4",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 4,
                    requiresLevel: 22,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 80 Arcane damage over 12 sec.",
                    ],
                    debuffText: [
                        "20 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            22: 40, 23: 41, 24: 42, 25: 44, 26: 45, 27: 47
                            };
                            return values[level] ?? 47; // 28+ = 47
                        },
                        max: (level) => {
                            const values = {
                            22: 48, 23: 50, 24: 51, 25: 53, 26: 54, 27: 55
                            };
                            return values[level] ?? 55; // 28+ = 55
                        }
                    },
                    spentResource: 105,
                    duration: 12,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8926/moonfire",
                },
                {
                    id: "moonfire_5",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 5,
                    requiresLevel: 28,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 124 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "31 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            28: 61, 29: 62, 30: 64, 31: 66, 32: 68, 33: 70
                            };
                            return values[level] ?? 70; // 34+ = 70
                        },
                        max: (level) => {
                            const values = {
                            28: 73, 29: 75, 30: 77, 31: 79, 32: 81, 33: 82
                            };
                            return values[level] ?? 82; // 34+ = 82
                        }
                    },
                    spentResource: 150,
                    duration: 12,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8927/moonfire",
                },
                {
                    id: "moonfire_6",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 6,
                    requiresLevel: 34,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 164 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "41 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 81, 35: 83, 36: 85, 37: 87, 38: 89, 39: 91
                            };
                            return values[level] ?? 91; // 40+ = 91
                        },
                        max: (level) => {
                            const values = {
                            34: 97, 35: 100, 36: 102, 37: 104, 38: 106, 39: 108
                            };
                            return values[level] ?? 108; // 40+ = 108
                        }
                    },
                    spentResource: 190,
                    duration: 12,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8928/moonfire",
                },
                {
                    id: "moonfire_7",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 7,
                    requiresLevel: 40,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 212 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "53 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            40: 105, 41: 107, 42: 109, 43: 112, 44: 114, 45: 117
                            };
                            return values[level] ?? 117; // 46+ = 117
                        },
                        max: (level) => {
                            const values = {
                            40: 125, 41: 128, 42: 130, 43: 133, 44: 135, 45: 137
                            };
                            return values[level] ?? 137; // 46+ = 137
                        }
                    },
                    spentResource: 235,
                    duration: 12,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8929/moonfire",
                },
                {
                    id: "moonfire_8",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 8,
                    requiresLevel: 46,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 264 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "66 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            46: 130, 47: 132, 48: 135, 49: 138, 50: 140, 51: 143
                            };
                            return values[level] ?? 143; // 52+ = 143
                        },
                        max: (level) => {
                            const values = {
                            46: 154, 47: 157, 48: 160, 49: 163, 50: 165, 51: 168
                            };
                            return values[level] ?? 168; // 52+ = 168
                        }
                    },
                    spentResource: 280,
                    duration: 12,
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9833/moonfire",
                },
                {
                    id: "moonfire_9",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 9,
                    requiresLevel: 52,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 320 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "80 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            52: 157, 53: 160, 54: 163, 55: 166, 56: 169, 57: 172
                            };
                            return values[level] ?? 172; // 58+ = 172
                        },
                        max: (level) => {
                            const values = {
                            52: 185, 53: 188, 54: 191, 55: 194, 56: 197, 57: 200
                            };
                            return values[level] ?? 200; // 58+ = 200
                        }
                    },
                    spentResource: 325,
                    duration: 12,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9834/moonfire",
                },
                {
                    id: "moonfire_10",
                    ...abilityMasterData.vanilla.Druid.moonfire,
                    rank: 10,
                    requiresLevel: 58,
                    description: [
                        "Burns the enemy for {{min}} to {{max}} Arcane damage and then an additional 384 Arcane damage over 12 sec.",
                    ],
                    debuffText: [   
                        "96 Arcane damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            58: 189, 59: 192, 60: 195
                            };
                            return values[level];
                        },
                        max: (level) => {
                            const values = {
                            58: 221, 59: 225, 60: 228
                            };
                            return values[level];
                        }
                    },
                    spentResource: 375,
                    duration: 12,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9835/moonfire",
                },
                {
                    id: "wrath_1",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            1: 12, 2: 12, 3: 12, 4: 13, 5: 13
                            };
                            return values[level] ?? 13; // 6+ = 13
                        },
                        max: (level) => {
                            const values = {
                            1: 14, 2: 15, 3: 15, 4: 16, 5: 16
                            };
                            return values[level] ?? 16; // 6+ = 16
                        }
                    },
                    castTime: 1.5,
                    spentResource: 20,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5176/wrath",
                },
                {
                    id: "wrath_2",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 2,
                    requiresLevel: 6,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            6: 25, 7: 25, 8: 26, 9: 26, 10: 27, 11: 28, 12: 28
                            };
                            return values[level] ?? 28; // 12+ = 28
                        },
                        max: (level) => {
                            const values = {
                            6: 29, 7: 30, 8: 31, 9: 31, 10: 32, 11: 32, 12: 33
                            };
                            return values[level] ?? 33; // 12+ = 33
                        }
                    },
                    castTime: 1.7,
                    spentResource: 35,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5177/wrath",
                },
                {
                    id: "wrath_3",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 3,
                    requiresLevel: 14,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            14: 44, 15: 44, 16: 45, 17: 46, 18: 47, 19: 48, 20: 48
                            };
                            return values[level] ?? 48; // 21+ = 48
                        },
                        max: (level) => {
                            const values = {
                            14: 52, 15: 53, 16: 54, 17: 55, 18: 56, 19: 56, 20: 57
                            };
                            return values[level] ?? 57; // 21+ = 57
                        }
                    },
                    castTime: 2,
                    spentResource: 55,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5178/wrath",
                },
                {
                    id: "wrath_4",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 4,
                    requiresLevel: 22,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            22: 63, 23: 64, 24: 65, 25: 66, 26: 67, 27: 68, 28: 69
                            };
                            return values[level] ?? 69; // 29+ = 69
                        },
                        max: (level) => {
                            const values = {
                            22: 73, 23: 74, 24: 75, 25: 76, 26: 77, 27: 78, 28: 79
                            };
                            return values[level] ?? 79; // 29+ = 79
                        }
                    },
                    castTime: 2,
                    spentResource: 70,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5179/wrath",
                },
                {
                    id: "wrath_5",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 5,
                    requiresLevel: 30,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            30: 101, 31: 102, 32: 103, 33: 104, 34: 106, 35: 107, 36: 108
                            };
                            return values[level] ?? 108; // 37+ = 108
                        },
                        max: (level) => {
                            const values = {
                            30: 115, 31: 117, 32: 118, 33: 119, 34: 121, 35: 122, 36: 123
                            };
                            return values[level] ?? 123; // 37+ = 123
                        }
                    },
                    castTime: 2,
                    spentResource: 100,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5180/wrath",
                },
                {
                    id: "wrath_6",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 6,
                    requiresLevel: 38,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            38: 139, 39: 140, 40: 142, 41: 143, 42: 145, 43: 147, 44: 148
                            };
                            return values[level] ?? 148; // 45+ = 148
                        },
                        max: (level) => {
                            const values = {
                            38: 157, 39: 159, 40: 161, 41: 162, 42: 164, 43: 165, 44: 167
                            };
                            return values[level] ?? 167; // 45+ = 167
                        }
                    },
                    castTime: 2,
                    spentResource: 125,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6780/wrath",
                },
                {
                    id: "wrath_7",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 7,
                    requiresLevel: 46,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            46: 188, 47: 189, 48: 191, 49: 193, 50: 195, 51: 197, 52: 198
                            };
                            return values[level] ?? 198; // 53+ = 198
                        },
                        max: (level) => {
                            const values = {
                            46: 210, 47: 212, 48: 214, 49: 216, 50: 218, 51: 219, 52: 221
                            };
                            return values[level] ?? 221; // 53+ = 221
                        }
                    },
                    castTime: 2,
                    spentResource: 155,
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8905/wrath",
                },
                {
                    id: "wrath_8",
                    ...abilityMasterData.vanilla.Druid.wrath,
                    rank: 8,
                    requiresLevel: 54,
                    description: [
                        "Causes {{min}} to {{max}} Nature damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            54: 236, 55: 238, 56: 240, 57: 242, 58: 244, 59: 246, 60: 248
                            };
                            return values[level];
                        },
                        max: (level) => {
                            const values = {
                            54: 264, 55: 267, 56: 269, 57: 271, 58: 273, 59: 275, 60: 277
                            };
                            return values[level];
                        }
                    },
                    castTime: 2,
                    spentResource: 180,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9912/wrath",
                },
                {
                    id: "thorns_1",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 1,
                    requiresLevel: 6,
                    description: [
                        "Thorns sprout from the friendly target causing 3 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 3 Nature damage to attackers.",
                    ],
                    spentResource: 35,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=467/thorns",
                },
                {
                    id: "thorns_2",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 2,
                    requiresLevel: 14,
                    description: [
                        "Thorns sprout from the friendly target causing 6 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 6 Nature damage to attackers.",
                    ],
                    spentResource: 60,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=782/thorns",
                },
                {
                    id: "thorns_3",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 3,
                    requiresLevel: 24,
                    description: [
                        "Thorns sprout from the friendly target causing 9 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 9 Nature damage to attackers.",
                    ],
                    spentResource: 105,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1075/thorns",
                },
                {
                    id: "thorns_4",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 4,
                    requiresLevel: 34,
                    description: [
                        "Thorns sprout from the friendly target causing 12 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 12 Nature damage to attackers.",
                    ],
                    spentResource: 170,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8914/thorns",
                },
                {
                    id: "thorns_5",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 5,
                    requiresLevel: 44,
                    description: [
                        "Thorns sprout from the friendly target causing 15 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 15 Nature damage to attackers.",
                    ],
                    spentResource: 240,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9756/thorns",
                },
                {
                    id: "thorns_6",
                    ...abilityMasterData.vanilla.Druid.thorns,
                    rank: 6,
                    requiresLevel: 54,
                    description: [
                        "Thorns sprout from the friendly target causing 18 Nature damage to attackers when hit.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 18 Nature damage to attackers.",
                    ],
                    spentResource: 320,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9910/thorns",
                },
                {
                    id: "entangling_roots_1",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 1,
                    requiresLevel: 8,
                    description: [
                        "Roots the target in place and causes 20 Nature damage over 12 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 5 Nature damage every 3 seconds.",
                    ],
                    spentResource: 50,
                    duration: 12,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=339/entangling-roots",
                },
                {
                    id: "entangling_roots_2",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "Roots the target in place and causes 50 Nature damage over 15 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 10 Nature damage every 3 seconds.",
                    ],
                    spentResource: 65,
                    duration: 15,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1062/entangling-roots",
                },
                {
                    id: "entangling_roots_3",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 3,
                    requiresLevel: 28,
                    description: [
                        "Roots the target in place and causes 90 Nature damage over 18 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 15 Nature damage every 3 seconds.",
                    ],
                    spentResource: 80,
                    duration: 18,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5195/entangling-roots",
                },
                {
                    id: "entangling_roots_4",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 4,
                    requiresLevel: 38,
                    description: [
                        "Roots the target in place and causes 140 Nature damage over 21 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 20 Nature damage every 3 seconds.",
                    ],
                    spentResource: 95,
                    duration: 21,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5196/entangling-roots",
                },
                {
                    id: "entangling_roots_5",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 5,
                    requiresLevel: 48,
                    description: [
                        "Roots the target in place and causes 200 Nature damage over 24 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 25 Nature damage every 3 seconds.",
                    ],
                    spentResource: 110,
                    duration: 24,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9852/entangling-roots",
                },
                {
                    id: "entangling_roots_6",
                    ...abilityMasterData.vanilla.Druid.entangling_roots,
                    rank: 6,
                    requiresLevel: 58,
                    description: [
                        "Roots the target in place and causes 270 Nature damage over 27 sec.  Damage caused may interrupt the effect.  Only useable outdoors.",
                    ],
                    debuffText: [
                        "Rooted.  Causes 30 Nature damage every 3 seconds.",
                    ],
                    spentResource: 125,
                    duration: 27,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9853/entangling-roots",
                },
                {
                    id: "starfire_1",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            20: 89, 21: 90, 22: 91, 23: 92, 24: 93, 25: 95
                            };
                            return values[level] ?? 95; // 26+ = 95
                        },
                        max: (level) => {
                            const values = {
                            20: 109, 21: 111, 22: 112, 23: 113, 24: 114, 25: 115
                            };
                            return values[level] ?? 115; // 26+ = 115
                        }
                    },
                    spentResource: 95,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2912/starfire",
                },
                {
                    id: "starfire_2",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 2,
                    requiresLevel: 26,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            26: 137, 27: 138, 28: 140, 29: 141, 30: 143, 31: 145, 32: 146
                            };
                            return values[level] ?? 146; // 33+ = 146
                        },
                        max: (level) => {
                            const values = {
                            26: 167, 27: 169, 28: 171, 29: 172, 30: 174, 31: 175, 32: 177
                            };
                            return values[level] ?? 177; // 33+ = 177
                        }
                    },
                    spentResource: 135,
                    trainingCost: 4500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8949/starfire",
                },
                {
                    id: "starfire_3",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 3,
                    requiresLevel: 34,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 201, 35: 202, 36: 204, 37: 206, 38: 208, 39: 210, 40: 212
                            };
                            return values[level] ?? 212; // 41+ = 212
                        },
                        max: (level) => {
                            const values = {
                            34: 241, 35: 243, 36: 245, 37: 247, 38: 249, 39: 251, 40: 253
                            };
                            return values[level] ?? 253; // 41+ = 253
                        }
                    },
                    spentResource: 180,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8950/starfire",
                },
                {
                    id: "starfire_4",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 4,
                    requiresLevel: 42,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            42: 280, 43: 282, 44: 284, 45: 286, 46: 289, 47: 291, 48: 293
                            };
                            return values[level] ?? 293; // 49+ = 293
                        },
                        max: (level) => {
                            const values = {
                            42: 334, 43: 337, 44: 339, 45: 341, 46: 344, 47: 346, 48: 348
                            };
                            return values[level] ?? 348; // 49+ = 348
                        }
                    },
                    spentResource: 230,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8951/starfire",
                },
                {
                    id: "starfire_5",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            50: 362, 51: 364, 52: 367, 53: 370, 54: 372, 55: 375, 56: 378
                            };
                            return values[level] ?? 378; // 57+ = 378
                        },
                        max: (level) => {
                            const values = {
                            50: 428, 51: 431, 52: 434, 53: 437, 54: 439, 55: 442, 56: 445
                            };
                            return values[level] ?? 445; // 57+ = 445
                        }
                    },
                    spentResource: 275,
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9875/starfire",
                },
                {
                    id: "starfire_6",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 6,
                    requiresLevel: 58,
                    description: [
                        "Causes {{min}} to {{max}} Arcane damage to the target.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            58: 445, 59: 448, 60: 451
                            };
                            return values[level];
                        },
                        max: (level) => {
                            const values = {
                            58: 525, 59: 528, 60: 531
                            };
                            return values[level];
                        }
                    },
                    spentResource: 315,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9876/starfire",
                },
                {
                    id: "starfire_7",
                    ...abilityMasterData.vanilla.Druid.starfire,
                    rank: 7,
                    requiresLevel: 60,
                    description: [
                        "Causes 496 to 584 Arcane damage to the target.",
                    ],
                    spentResource: 340,
                    taughtBy: "Book of Starfire VII",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25298/starfire",
                },
                {
                    id: "hurricane_1",
                    ...abilityMasterData.vanilla.Druid.hurricane,
                    rank: 1,
                    requiresLevel: 40,
                    description: [
                        "Creates a violent storm in the target area causing {{value}} Nature damage to enemies every 1 sec, and increasing the time between attacks of enemies by 25%.\
                          Lasts 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    debuffText: [
                        "{{value}} damage every 1 seconds, and time between attacks increased by 25%.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            40: 70, 41: 71, 42: 71, 43: 71, 44: 71, 45: 71, 46: 72
                            };
                            return values[level] ?? 72; // 47+ = 72
                        }
                    },
                    spentResource: 880,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16914/hurricane",
                },
                {
                    id: "hurricane_2",
                    ...abilityMasterData.vanilla.Druid.hurricane,
                    rank: 2,
                    requiresLevel: 50,
                    description: [
                        "Creates a violent storm in the target area causing {{value}} Nature damage to enemies every 1 sec, and increasing the time between attacks by 25%.\
                          Lasts 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    debuffText: [
                        "{{value}} damage every 1 seconds, and time between attacks increased by 25%.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            50: 100, 51: 101, 52: 101, 53: 101, 54: 101, 55: 101, 56: 102
                            };
                            return values[level] ?? 102; // 57+ = 102
                        }
                    },
                    spentResource: 1180,
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17401/hurricane",
                },
                {
                    id: "hurricane_3",
                    ...abilityMasterData.vanilla.Druid.hurricane,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Creates a violent storm in the target area causing 134 Nature damage to enemies every 1 sec, and increasing the time between attacks by 25%.\
                          Lasts 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    debuffText: [
                        "134 damage every 1 seconds, and time between attacks increased by 25%.",
                    ],
                    spentResource: 1495,
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17402/hurricane",
                },
                {
                    id: "hibernate_1",
                    ...abilityMasterData.vanilla.Druid.hibernate,
                    rank: 1,
                    requiresLevel: 18,
                    description: [
                        "Forces the enemy target to sleep for up to 20 sec.  Any damage will awaken the target.  Only one target can be forced to hibernate at a time.  Only works on Beasts and Dragonkin.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 90,
                    duration: 20,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2637/hibernate",
                },
                {
                    id: "hibernate_2",
                    ...abilityMasterData.vanilla.Druid.hibernate,
                    rank: 2,
                    requiresLevel: 38,
                    description: [
                        "Forces the enemy target to sleep for up to 30 sec.  Any damage will awaken the target.  Only one target can be forced to hibernate at a time.  Only works on Beasts and Dragonkin.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 120,
                    duration: 30,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18657/hibernate",
                },
                {
                    id: "hibernate_3",
                    ...abilityMasterData.vanilla.Druid.hibernate,
                    rank: 3,
                    requiresLevel: 58,
                    description: [
                        "Forces the enemy target to sleep for up to 40 sec.  Any damage will awaken the target.  Only one target can be forced to hibernate at a time.  Only works on Beasts and Dragonkin.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 150,
                    duration: 40,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18658/hibernate",
                },
                {
                    id: "soothe_animal_1",
                    ...abilityMasterData.vanilla.Druid.soothe_animal,
                    rank: 1,
                    requiresLevel: 22,
                    description: [
                        "Soothes the target beast, reducing the range at which it will attack you by 10 yards.  Only affects Beast targets level 40 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 50,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2908/soothe-animal",
                },
                {
                    id: "soothe_animal_2",
                    ...abilityMasterData.vanilla.Druid.soothe_animal,
                    rank: 2,
                    requiresLevel: 38,
                    description: [
                        "Soothes the target beast, reducing the range at which it will attack you by 10 yards.  Only affects Beast targets level 55 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 75,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8955/soothe-animal",
                },
                {
                    id: "soothe_animal_3",
                    ...abilityMasterData.vanilla.Druid.soothe_animal,
                    rank: 3,
                    requiresLevel: 54,
                    description: [
                        "Soothes the target beast, reducing the range at which it will attack you by 10 yards.  Only affects Beast targets level 70 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 100,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9901/soothe-animal",
                },
            ],
            // druid - vanilla
            "Feral Combat": [
                {
                    id: "cat_form",
                    ...abilityMasterData.vanilla.Druid.cat_form,
                    rank: null,
                    requiresLevel: 20,
                    description: [
                        "Shapeshift into cat form, increasing melee attack power by 40 plus Agility.  Also protects the caster from Polymorph effects and allows the use of various cat abilities.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immunity to Polymorph effects.  Increases melee attack power by 40 plus Agility.",
                    ],
                    spentResource: 55,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=768/cat-form",
                },
                {
                    id: "aquatic_form",
                    ...abilityMasterData.vanilla.Druid.aquatic_form,
                    rank: null,
                    requiresLevel: 16,
                    description: [
                        "Shapeshift into aquatic form, increasing swim speed by 50% and allowing the druid to breathe underwater.  Also protects the caster from Polymorph effects.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immune to Polymorph effects.  Increases swim speed by 50% and allows underwater breathing.",
                    ],
                    spentResource: 20,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1066/aquatic-form",
                },
                {
                    id: "travel_form",
                    ...abilityMasterData.vanilla.Druid.travel_form,
                    rank: null,
                    requiresLevel: 30,
                    description: [
                        "Transforms the druid into a travel form, increasing movement speed by 40%.  Also protects the caster from Polymorph effects.  Only useable outdoors.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immune to Polymorph effects.  Movement speed increased by 40%.",
                    ],
                    spentResource: 20,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=783/travel-form",
                },
                {
                    id: "bear_form",
                    ...abilityMasterData.vanilla.Druid.bear_form,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Shapeshift into a bear, increasing melee attack power by {{ap}}, " + 
                        "armor contribution from items by 180%, and health by {{health}}.  " + 
                        "Also protects the caster from Polymorph effects and allows the use of various bear abilities.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immune to Polymorph effects.  Increases melee attack power by {{ap}}, armor contribution from items by 180%, and health by {{health}}.",
                    ],
                    scaling: {
                        ap: (level) => {
                            const value = 30 + 3 * (level - 10);
                            return Math.min(value, 120);      // cap at level-40 value
                        },
                        health: (level) => {
                            const value = 20 + 18 * (level - 10);
                            return Math.min(value, 560);      // cap at level-40 value
                        },
                    },
                    spentResource: 55,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5487/bear-form",
                },
                {
                    id: "dire_bear_form",
                    ...abilityMasterData.vanilla.Druid.dire_bear_form,
                    rank: null,
                    requiresLevel: 40,
                    description: [
                        "Shapeshift into a dire bear, increasing melee attack power by {{ap}}, " + 
                        "armor contribution from items by 360%, and health by {{health}}.  " + 
                        "Also protects the caster from Polymorph effects and allows the use of various bear abilities.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immune to Polymorph effects.  Increases melee attack power by {{ap}}, armor contribution from items by 360%, and health by {{health}}.",
                    ],
                    scaling: {
                        ap: (level) => {
                            const value = 120 + 3 * (level - 40);
                            return Math.min(value, 180);      // cap at level-60 value
                        },
                        health: (level) => {
                            const value = 600 + 32 * (level - 40);
                            return Math.min(value, 1240);      // cap at level-60 value
                        },
                    },
                    spentResource: 55,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9634/dire-bear-form",
                },
                {
                    id: "feline_grace",
                    ...abilityMasterData.vanilla.Druid.feline_grace,
                    rank: null,
                    requiresLevel: 40,
                    description: [
                        "Reduces damage from falling.",
                    ],
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20719/feline-grace",
                },
                {
                    id: "ferocious_bite_1",
                    ...abilityMasterData.vanilla.Druid.ferocious_bite,
                    rank: 1,
                    requiresLevel: 32,
                    description: [
                        "Finishing move that causes damage per combo point and converts each extra point of energy into 1 additional damage.  Damage is increased by your Attack Power.<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 50-66 damage<br>" + 
                        "&nbsp;&nbsp;2 points: 86-102 damage<br>" + 
                        "&nbsp;&nbsp;3 points: 122-138 damage<br>" + 
                        "&nbsp;&nbsp;4 points: 158-174 damage<br>" + 
                        "&nbsp;&nbsp;5 points: 194-210 damage<br>",
                    ],
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22568/ferocious-bite",
                },
                {
                    id: "ferocious_bite_2",
                    ...abilityMasterData.vanilla.Druid.ferocious_bite,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Finishing move that causes damage per combo point and converts each extra point of energy into 1.5 additional damage.  Damage is increased by your Attack Power.<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 79-103 damage<br>" + 
                        "&nbsp;&nbsp;2 points: 138-162 damage<br>" + 
                        "&nbsp;&nbsp;3 points: 197-221 damage<br>" + 
                        "&nbsp;&nbsp;4 points: 256-280 damage<br>" + 
                        "&nbsp;&nbsp;5 points: 315-339 damage<br>",
                    ],
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22827/ferocious-bite",
                },
                {
                    id: "ferocious_bite_3",
                    ...abilityMasterData.vanilla.Druid.ferocious_bite,
                    rank: 3,
                    requiresLevel: 48,
                    description: [
                        "Finishing move that causes damage per combo point and converts each extra point of energy into 2 additional damage.  Damage is increased by your Attack Power.<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 122-162 damage<br>" + 
                        "&nbsp;&nbsp;2 points: 214-254 damage<br>" + 
                        "&nbsp;&nbsp;3 points: 306-346 damage<br>" + 
                        "&nbsp;&nbsp;4 points: 398-438 damage<br>" + 
                        "&nbsp;&nbsp;5 points: 490-530 damage<br>",
                    ],
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22828/ferocious-bite",
                },
                {
                    id: "ferocious_bite_4",
                    ...abilityMasterData.vanilla.Druid.ferocious_bite,
                    rank: 4,
                    requiresLevel: 56,
                    description: [
                        "Finishing move that causes damage per combo point and converts each extra point of energy into 2.5 additional damage.  Damage is increased by your Attack Power.<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 173-223 damage<br>" + 
                        "&nbsp;&nbsp;2 points: 301-351 damage<br>" + 
                        "&nbsp;&nbsp;3 points: 429-479 damage<br>" + 
                        "&nbsp;&nbsp;4 points: 557-607 damage<br>" + 
                        "&nbsp;&nbsp;5 points: 685-735 damage<br>",
                    ],
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22829/ferocious-bite",
                },
                {
                    id: "ferocious_bite_5",
                    ...abilityMasterData.vanilla.Druid.ferocious_bite,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "Finishing move that causes damage per combo point and converts each extra point of energy into 2.70000005 additional damage.  Damage is increased by your Attack Power.<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 199-259 damage<br>" + 
                        "&nbsp;&nbsp;2 points: 346-406 damage<br>" + 
                        "&nbsp;&nbsp;3 points: 493-553 damage<br>" + 
                        "&nbsp;&nbsp;4 points: 640-700 damage<br>" + 
                        "&nbsp;&nbsp;5 points: 787-847 damage<br>",
                    ],
                    taughtBy: "Book of Ferocious Bite V",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=31018/ferocious-bite",
                },
                {
                    id: "dash_1",
                    ...abilityMasterData.vanilla.Druid.dash,
                    rank: 1,
                    requiresLevel: 26,
                    description: [
                        "Increases movement speed by 50% for 15 sec.  Does not break prowling.",
                    ],
                    buffText: [
                        "Increases movement speed by 50%.",
                    ],
                    trainingCost: 4500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1850/dash",
                },
                {
                    id: "dash_2",
                    ...abilityMasterData.vanilla.Druid.dash,
                    rank: 2,
                    requiresLevel: 46,
                    description: [
                        "Increases movement speed by 60% for 15 sec.  Does not break prowling.",
                    ],
                    buffText: [
                        "Increases movement speed by 60%.",
                    ],
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9821/dash",
                },
                {
                    id: "rake_1",
                    ...abilityMasterData.vanilla.Druid.rake,
                    rank: 1,
                    requiresLevel: 24,
                    description: [
                        "Rake the target for 19 damage and an additional 39 damage over 9 sec.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Bleeding for 13 damage every 3 seconds.",
                    ],
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1822/rake",
                },
                {
                    id: "rake_2",
                    ...abilityMasterData.vanilla.Druid.rake,
                    rank: 2,
                    requiresLevel: 34,
                    description: [
                        "Rake the target for 28 damage and an additional 57 damage over 9 sec.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Bleeding for 19 damage every 3 seconds.",
                    ],
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1823/rake",
                },
                {
                    id: "rake_3",
                    ...abilityMasterData.vanilla.Druid.rake,
                    rank: 3,
                    requiresLevel: 44,
                    description: [
                        "Rake the target for 43 damage and an additional 75 damage over 9 sec.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Bleeding for 25 damage every 3 seconds.",
                    ],
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1824/rake",
                },
                {
                    id: "rake_4",
                    ...abilityMasterData.vanilla.Druid.rake,
                    rank: 4,
                    requiresLevel: 54,
                    description: [
                        "Rake the target for 58 damage and an additional 96 damage over 9 sec.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Bleeding for 32 damage every 3 seconds.",
                    ],
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9904/rake",
                },
                {
                    id: "maul_1",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Increases the druid's next attack by 18 damage.",
                    ],
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6807/maul",
                },
                {
                    id: "maul_2",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "Increases the druid's next attack by 27 damage.",
                    ],
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6808/maul",
                },
                {
                    id: "maul_3",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 3,
                    requiresLevel: 26,
                    description: [
                        "Increases the druid's next attack by 37 damage.",
                    ],
                    trainingCost: 4500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6809/maul",
                },
                {
                    id: "maul_4",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 4,
                    requiresLevel: 34,
                    description: [
                        "Increases the druid's next attack by 49 damage.",
                    ],
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8972/maul",
                },
                {
                    id: "maul_5",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 5,
                    requiresLevel: 42,
                    description: [
                        "Increases the druid's next attack by 71 damage.",
                    ],
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9745/maul",
                },
                {
                    id: "maul_6",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Increases the druid's next attack by 101 damage.",
                    ],
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9880/maul",
                },
                {
                    id: "maul_7",
                    ...abilityMasterData.vanilla.Druid.maul,
                    rank: 7,
                    requiresLevel: 58,
                    description: [
                        "Increases the druid's next attack by 128 damage.",
                    ],
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9881/maul",
                },
                {
                    id: "swipe_1",
                    ...abilityMasterData.vanilla.Druid.swipe,
                    rank: 1,
                    requiresLevel: 16,
                    description: [
                        "Swipe 3 nearby enemies, inflicting 18 damage.",
                    ],
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=779/swipe",
                },
                {
                    id: "swipe_2",
                    ...abilityMasterData.vanilla.Druid.swipe,
                    rank: 2,
                    requiresLevel: 24,
                    description: [
                        "Swipe 3 nearby enemies, inflicting 25 damage.",
                    ],
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=780/swipe",
                },
                {
                    id: "swipe_3",
                    ...abilityMasterData.vanilla.Druid.swipe,
                    rank: 3,
                    requiresLevel: 34,
                    description: [
                        "Swipe 3 nearby enemies, inflicting 36 damage.",
                    ],
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=769/swipe",
                },
                {
                    id: "swipe_4",
                    ...abilityMasterData.vanilla.Druid.swipe,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "Swipe 3 nearby enemies, inflicting 60 damage.",
                    ],
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9754/swipe",
                },
                {
                    id: "swipe_5",
                    ...abilityMasterData.vanilla.Druid.swipe,
                    rank: 5,
                    requiresLevel: 54,
                    description: [
                        "Swipe 3 nearby enemies, inflicting 83 damage.",
                    ],
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9908/swipe",
                },
                {
                    id: "shred_1",
                    ...abilityMasterData.vanilla.Druid.shred,
                    rank: 1,
                    requiresLevel: 22,
                    description: [
                        "Shred the target, causing 225% damage plus 54 to the target.  Must be behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5221/shred",
                },
                {
                    id: "shred_2",
                    ...abilityMasterData.vanilla.Druid.shred,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Shred the target, causing 225% damage plus 72 to the target.  Must be behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6800/shred",
                },
                {
                    id: "shred_3",
                    ...abilityMasterData.vanilla.Druid.shred,
                    rank: 3,
                    requiresLevel: 38,
                    description: [
                        "Shred the target, causing 225% damage plus 99 to the target.  Must be behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8992/shred",
                },
                {
                    id: "shred_4",
                    ...abilityMasterData.vanilla.Druid.shred,
                    rank: 4,
                    requiresLevel: 46,
                    description: [
                        "Shred the target, causing 225% damage plus 144 to the target.  Must be behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9829/shred",
                },
                {
                    id: "shred_5",
                    ...abilityMasterData.vanilla.Druid.shred,
                    rank: 5,
                    requiresLevel: 54,
                    description: [
                        "Shred the target, causing 225% damage plus 180 to the target.  Must be behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9830/shred",
                },
                {
                    id: "demoralizing_roar_1",
                    ...abilityMasterData.vanilla.Druid.demoralizing_roar,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "The druid roars, decreasing nearby enemies' melee attack power by {{value}}.  Lasts 30 sec.",
                    ],
                    debuffText: [
                        "Decreases melee attack power by {{value}}.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            10: 30, 11: 31, 12: 32, 13: 33, 14: 34, 15: 35, 16: 36, 17: 37, 18: 38, 19: 39, 20: 40
                            };
                            return values[level] ?? 40; // 21+ = 40
                        }
                    },
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=99/demoralizing-roar",
                },
                {
                    id: "demoralizing_roar_2",
                    ...abilityMasterData.vanilla.Druid.demoralizing_roar,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "The druid roars, decreasing nearby enemies' melee attack power by {{value}}.  Lasts 30 sec.",
                    ],
                    debuffText: [
                        "Decreases melee attack power by {{value}}.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            20: 50, 21: 51, 22: 52, 23: 53, 24: 54, 25: 55, 26: 56, 27: 57, 28: 58, 29: 59, 30: 60
                            };
                            return values[level] ?? 60; // 31+ = 60
                        }
                    },
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1735/demoralizing-roar",
                },
                {
                    id: "demoralizing_roar_3",
                    ...abilityMasterData.vanilla.Druid.demoralizing_roar,
                    rank: 3,
                    requiresLevel: 32,
                    description: [
                        "The druid roars, decreasing nearby enemies' melee attack power by {{value}}.  Lasts 30 sec.",
                    ],
                    debuffText: [
                        "Decreases melee attack power by {{value}}.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            32: 65, 33: 66, 34: 67, 35: 68, 36: 69, 37: 70, 38: 71, 39: 72, 40: 73, 41: 74, 42: 75
                            };
                            return values[level] ?? 75; // 43+ = 75
                        }
                    },
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9490/demoralizing-roar",
                },
                {
                    id: "demoralizing_roar_4",
                    ...abilityMasterData.vanilla.Druid.demoralizing_roar,
                    rank: 4,
                    requiresLevel: 42,
                    description: [
                        "The druid roars, decreasing nearby enemies' melee attack power by {{value}}.  Lasts 30 sec.",
                    ],
                    debuffText: [
                        "Decreases melee attack power by {{value}}.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            42: 100, 43: 101, 44: 102, 45: 103, 46: 104, 47: 105, 48: 106, 49: 107, 50: 108, 51: 109, 52: 110
                            };
                            return values[level] ?? 110; // 53+ = 110
                        }
                    },
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9747/demoralizing-roar",
                },
                {
                    id: "demoralizing_roar_5",
                    ...abilityMasterData.vanilla.Druid.demoralizing_roar,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "The druid roars, decreasing nearby enemies' melee attack power by {{value}}.  Lasts 30 sec.",
                    ],
                    debuffText: [
                        "Decreases melee attack power by {{value}}.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            52: 130, 53: 131, 54: 132, 55: 133, 56: 134, 57: 135, 58: 136, 59: 137, 60: 138
                            };
                            return values[level];
                        }
                    },
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9898/demoralizing-roar",
                },
                {
                    id: "rip_1",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 42 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 66 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 90 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 114 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 138 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1079/rip",
                },
                {
                    id: "rip_2",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 66 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 108 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 150 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 192 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 234 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9492/rip",
                },
                {
                    id: "rip_3",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 90 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 144 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 198 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 252 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 306 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9493/rip",
                },
                {
                    id: "rip_4",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 138 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 222 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 306 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 390 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 474 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9752/rip",
                },
                {
                    id: "rip_5",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 192 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 312 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 432 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 552 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 672 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9894/rip",
                },
                {
                    id: "rip_6",
                    ...abilityMasterData.vanilla.Druid.rip,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Finishing move that causes damage over time.  Damage increases per combo point and by your Attack Power:<br>" + 
                        "&nbsp;&nbsp;1 point&nbsp;&nbsp;: 270 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;2 points: 438 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;3 points: 606 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;4 points: 774 damage over 12 sec.<br>" + 
                        "&nbsp;&nbsp;5 points: 942 damage over 12 sec.",
                    ],
                    debuffText: [
                        "Bleed damage every 2 seconds.",
                    ],
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9896/rip",
                },
                {
                    id: "claw_1",
                    ...abilityMasterData.vanilla.Druid.claw,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Claw the enemy, causing 27 additional damage.  Awards 1 combo point.",
                    ],
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1082/claw",
                },
                {
                    id: "claw_2",
                    ...abilityMasterData.vanilla.Druid.claw,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "Claw the enemy, causing 39 additional damage.  Awards 1 combo point.",
                    ],
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3029/claw",
                },
                {
                    id: "claw_3",
                    ...abilityMasterData.vanilla.Druid.claw,
                    rank: 3,
                    requiresLevel: 38,
                    description: [
                        "Claw the enemy, causing 57 additional damage.  Awards 1 combo point.",
                    ],
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5201/claw",
                },
                {
                    id: "claw_4",
                    ...abilityMasterData.vanilla.Druid.claw,
                    rank: 4,
                    requiresLevel: 48,
                    description: [
                        "Claw the enemy, causing 88 additional damage.  Awards 1 combo point.",
                    ],
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9849/claw",
                },
                {
                    id: "claw_5",
                    ...abilityMasterData.vanilla.Druid.claw,
                    rank: 5,
                    requiresLevel: 58,
                    description: [
                        "Claw the enemy, causing 115 additional damage.  Awards 1 combo point.",
                    ],
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9850/claw",
                },
                {
                    id: "challenging_roar",
                    ...abilityMasterData.vanilla.Druid.challenging_roar,
                    rank: null,
                    requiresLevel: 28,
                    description: [
                        "Forces all nearby enemies to focus attacks on you for 6 sec.",
                    ],
                    debuffText: [
                        "Taunted.",
                    ],
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5209/challenging-roar",
                },
                {
                    id: "ravage_1",
                    ...abilityMasterData.vanilla.Druid.ravage,
                    rank: 1,
                    requiresLevel: 32,
                    description: [
                        "Ravage the target, causing 350% damage plus 147 to the target.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6785/ravage",
                },
                {
                    id: "ravage_2",
                    ...abilityMasterData.vanilla.Druid.ravage,
                    rank: 2,
                    requiresLevel: 42,
                    description: [
                        "Ravage the target, causing 350% damage plus 217 to the target.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6787/ravage",
                },
                {
                    id: "ravage_3",
                    ...abilityMasterData.vanilla.Druid.ravage,
                    rank: 3,
                    requiresLevel: 50,
                    description: [
                        "Ravage the target, causing 350% damage plus 273 to the target.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9866/ravage",
                },
                {
                    id: "ravage_4",
                    ...abilityMasterData.vanilla.Druid.ravage,
                    rank: 4,
                    requiresLevel: 58,
                    description: [
                        "Ravage the target, causing 350% damage plus 343 to the target.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9867/ravage",
                },
                {
                    id: "tigers_fury_1",
                    ...abilityMasterData.vanilla.Druid.tigers_fury,
                    rank: 1,
                    requiresLevel: 24,
                    description: [
                        "Increases damage done by 10 for 6 sec.",
                    ],
                    buffText: [
                        "Increases damage done by 10.",
                    ],
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5217/tigers-fury",
                },
                {
                    id: "tigers_fury_2",
                    ...abilityMasterData.vanilla.Druid.tigers_fury,
                    rank: 2,
                    requiresLevel: 36,
                    description: [
                        "Increases damage done by 20 for 6 sec.",
                    ],
                    buffText: [
                        "Increases damage done by 20.",
                    ],
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6793/tigers-fury",
                },
                {
                    id: "tigers_fury_3",
                    ...abilityMasterData.vanilla.Druid.tigers_fury,
                    rank: 3,
                    requiresLevel: 48,
                    description: [
                        "Increases damage done by 30 for 6 sec.",
                    ],
                    buffText: [
                        "Increases damage done by 30.",
                    ],
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9845/tigers-fury",
                },
                {
                    id: "tigers_fury_4",
                    ...abilityMasterData.vanilla.Druid.tigers_fury,
                    rank: 4,
                    requiresLevel: 60,
                    description: [
                        "Increases damage done by 40 for 6 sec.",
                    ],
                    buffText: [
                        "Increases damage done by 40.",
                    ],
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9846/tigers-fury",
                },
                {
                    id: "frenzied_regeneration_1",
                    ...abilityMasterData.vanilla.Druid.frenzied_regeneration,
                    rank: 1,
                    requiresLevel: 36,
                    description: [
                        "Converts up to 10 rage per second into health for 10 sec.  Each point of rage is converted into 10 health.",
                    ],
                    buffText: [
                        "Converting rage into health.",
                    ],
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22842/frenzied-regeneration",
                },
                {
                    id: "frenzied_regeneration_2",
                    ...abilityMasterData.vanilla.Druid.frenzied_regeneration,
                    rank: 2,
                    requiresLevel: 46,
                    description: [
                        "Converts up to 10 rage per second into health for 10 sec.  Each point of rage is converted into 15 health.",
                    ],
                    buffText: [
                        "Converting rage into health.",
                    ],
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22895/frenzied-regeneration",
                },
                {
                    id: "frenzied_regeneration_3",
                    ...abilityMasterData.vanilla.Druid.frenzied_regeneration,
                    rank: 3,
                    requiresLevel: 56,
                    description: [
                        "Converts up to 10 rage per second into health for 10 sec.  Each point of rage is converted into 20 health.",
                    ],
                    buffText: [
                        "Converting rage into health.",
                    ],
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=22896/frenzied-regeneration",
                },
                {
                    id: "cower_1",
                    ...abilityMasterData.vanilla.Druid.cower,
                    rank: 1,
                    requiresLevel: 28,
                    description: [
                        "Cower, causing no damage but lowering your threat a small amount, making the enemy less likely to attack you.",
                    ],
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8998/cower",
                },
                {
                    id: "cower_2",
                    ...abilityMasterData.vanilla.Druid.cower,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Cower, causing no damage but lowering your threat a medium amount, making the enemy less likely to attack you.",
                    ],
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9000/cower",
                },
                {
                    id: "cower_3",
                    ...abilityMasterData.vanilla.Druid.cower,
                    rank: 3,
                    requiresLevel: 52,
                    description: [
                        "Cower, causing no damage but lowering your threat a large amount, making the enemy less likely to attack you.",
                    ],
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9892/cower",
                },
                {
                    id: "prowl_1",
                    ...abilityMasterData.vanilla.Druid.prowl,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Allows the Druid to prowl around, but reduces your movement speed by 40%.  Lasts until cancelled.",
                    ],
                    buffText: [
                        "Stealthed.  Movement speed slowed by 40%.",
                    ],
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5215/prowl",
                },
                {
                    id: "prowl_2",
                    ...abilityMasterData.vanilla.Druid.prowl,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Allows the Druid to prowl around, but reduces your movement speed by 35%.  Lasts until cancelled.",
                    ],
                    buffText: [
                        "Stealthed.  Movement speed slowed by 35%.",
                    ],
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6783/prowl",
                },
                {
                    id: "prowl_3",
                    ...abilityMasterData.vanilla.Druid.prowl,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Allows the Druid to prowl around, but reduces your movement speed by 30%.  Lasts until cancelled.",
                    ],
                    buffText: [
                        "Stealthed.  Movement speed slowed by 30%.",
                    ],
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9913/prowl",
                },
                {
                    id: "pounce_1",
                    ...abilityMasterData.vanilla.Druid.pounce,
                    rank: 1,
                    requiresLevel: 36,
                    description: [
                        "Pounce, stunning the target for 2 sec and causing 90 damage over 18 sec.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9005/pounce",
                },
                {
                    id: "pounce_2",
                    ...abilityMasterData.vanilla.Druid.pounce,
                    rank: 2,
                    requiresLevel: 46,
                    description: [
                        "Pounce, stunning the target for 2 sec and causing 120 damage over 18 sec.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9823/pounce",
                },
                {
                    id: "pounce_3",
                    ...abilityMasterData.vanilla.Druid.pounce,
                    rank: 3,
                    requiresLevel: 56,
                    description: [
                        "Pounce, stunning the target for 2 sec and causing 150 damage over 18 sec.  Must be prowling and behind the target.  Awards 1 combo point.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9827/pounce",
                },
                {
                    id: "bash_1",
                    ...abilityMasterData.vanilla.Druid.bash,
                    rank: 1,
                    requiresLevel: 14,
                    description: [
                        "Stuns the target for 2 sec.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5211/bash",
                },
                {
                    id: "bash_2",
                    ...abilityMasterData.vanilla.Druid.bash,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Stuns the target for 3 sec.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6798/bash",
                },
                {
                    id: "bash_3",
                    ...abilityMasterData.vanilla.Druid.bash,
                    rank: 3,
                    requiresLevel: 46,
                    description: [
                        "Stuns the target for 4 sec.",
                    ],
                    debuffText: [
                        "Stunned.",
                    ],
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8983/bash",
                },
                {
                    id: "growl",
                    ...abilityMasterData.vanilla.Druid.growl,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Taunts the target to attack you, but has no effect if the target is already attacking you.",
                    ],
                    debuffText: [
                        "Taunted.",
                    ],
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6795/growl",
                },
                {
                    id: "enrage",
                    ...abilityMasterData.vanilla.Druid.enrage,
                    rank: null,
                    requiresLevel: 12,
                    description: [
                        "Generates 20 rage over 10 sec, but reduces base armor by 27% in Bear Form and 16% in Dire Bear Form.  The druid is considered in combat for the duration.",
                    ],
                    buffText: [
                        "Gain 2 rage per second. Base armor reduced.",
                    ],
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5229/enrage",
                },
                {
                    id: "track_humanoids",
                    ...abilityMasterData.vanilla.Druid.track_humanoids,
                    rank: null,
                    requiresLevel: 32,
                    description: [
                        "Shows the location of all nearby humanoids on the minimap.  Only one type of thing can be tracked at a time.",
                    ],
                    buffText: [
                        "Tracking humanoids.",
                    ],
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5225/track-humanoids",
                },
            ],
            // druid - vanilla
            Restoration: [
                {
                    id: "mark_of_the_wild_1",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Increases the friendly target's armor by 25 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 25.",
                    ],
                    spentResource: 20,
                    trainingCost: 10,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1126/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_2",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 2,
                    requiresLevel: 10,
                    description: [
                        "Increases the friendly target's armor by 65 and all attributes by 2 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 65 and all attributes by 2.",
                    ],
                    spentResource: 50,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5232/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_3",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 3,
                    requiresLevel: 20,
                    description: [
                        "Increases the friendly target's armor by 105 and all attributes by 4 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 105 and all attributes by 4.",
                    ],
                    spentResource: 100,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6756/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_4",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 4,
                    requiresLevel: 30,
                    description: [
                        "Increases the friendly target's armor by 150, all attributes by 6 and all resistances by 5 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 150, all attributes by 6 and all resistances by 5.",
                    ],
                    spentResource: 160,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5234/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_5",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 5,
                    requiresLevel: 40,
                    description: [
                        "Increases the friendly target's armor by 195, all attributes by 8 and all resistances by 10 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 195, all attributes by 8 and all resistances by 10.",
                    ],
                    spentResource: 240,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8907/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_6",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Increases the friendly target's armor by 240, all attributes by 10 and all resistances by 15 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 240, all attributes by 10 and all resistances by 15.",
                    ],
                    spentResource: 340,
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9884/mark-of-the-wild",
                },
                {
                    id: "mark_of_the_wild_7",
                    ...abilityMasterData.vanilla.Druid.mark_of_the_wild,
                    rank: 7,
                    requiresLevel: 60,
                    description: [
                        "Increases the friendly target's armor by 285, all attributes by 12 and all resistances by 20 for 30 min.",
                    ],
                    buffText: [
                        "Increases armor by 285, all attributes by 12 and all resistances by 20.",
                    ],
                    spentResource: 445,
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9885/mark-of-the-wild",
                },
                {
                    id: "gift_of_the_wild_1",
                    ...abilityMasterData.vanilla.Druid.gift_of_the_wild,
                    rank: 1,
                    requiresLevel: 50,
                    description: [
                        "Gives the Gift of the Wild to the target's party, increasing armor by 240, all attributes by 10 and all resistances by 15 for 1 hour.",
                    ],
                    buffText: [
                        "Increases armor by 240, all attributes by 10 and all resistances by 15.",
                    ],
                    spentResource: 900,
                    reagents: "Wild Berries",
                    taughtBy: "Book: Gift of the Wild",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=21849/gift-of-the-wild",
                },
                {
                    id: "gift_of_the_wild_2",
                    ...abilityMasterData.vanilla.Druid.gift_of_the_wild,
                    rank: 2,
                    requiresLevel: 60,
                    description: [
                        "Gives the Gift of the Wild to the target's party, increasing armor by 285, all attributes by 12 and all resistances by 20 for 1 hour.",
                    ],
                    buffText: [
                        "Increases armor by 285, all attributes by 12 and all resistances by 20.",
                    ],
                    spentResource: 1200,
                    reagents: "Wild Thornroot",
                    taughtBy: "Book: Gift of the Wild II",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=21850/gift-of-the-wild",
                },
                {
                    id: "innervate",
                    ...abilityMasterData.vanilla.Druid.innervate,
                    rank: null,
                    requiresLevel: 40,
                    description: [
                        "Increases the target's Mana regeneration by 400% and allows 100% of the target's Mana regeneration to continue while casting.  Lasts 20 sec.",
                    ],
                    buffText: [
                        "Mana regeneration increased by 400%.  100% Mana regeneration may continue while casting.",
                    ],
                    castTime: null,
                    spentResource: 5,
                    duration: 20,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=29166/innervate",
                },
                {
                    id: "remove_curse",
                    ...abilityMasterData.vanilla.Druid.remove_curse,
                    rank: null,
                    requiresLevel: 24,
                    description: [
                        "Dispels 1 Curse from a friendly target.",
                    ],
                    castTime: null,
                    spentResource: 10,
                    duration: null,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2782/remove-curse",
                },
                {
                    id: "cure_poison",
                    ...abilityMasterData.vanilla.Druid.cure_poison,
                    rank: null,
                    requiresLevel: 14,
                    description: [
                        "Cures 1 poison effect on the target.",
                    ],
                    castTime: null,
                    spentResource: 16,
                    duration: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8946/cure-poison",
                },
                {
                    id: "abolish_poison",
                    ...abilityMasterData.vanilla.Druid.abolish_poison,
                    rank: null,
                    requiresLevel: 26,
                    description: [
                        "Attempts to cure 1 poison effect on the target, and 1 more poison effect every 2 seconds for 8 sec.",
                    ],
                    castTime: null,
                    spentResource: 16,
                    duration: 8,
                    trainingCost: 4500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2893/abolish-poison",
                },
                {
                    id: "healing_touch_1",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const value = 37 + 1 * (level - 2);
                            return Math.min(Math.max(value, 37), 40);      // cap at level-5 value
                        },
                        max: (level) => {
                            const value = 51 + 1 * (level - 1);
                            return Math.min(Math.max(value, 51), 55);      // cap at level-5 value
                        },
                    },
                    castTime: 1.5,
                    spentResource: 25,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5185/healing-touch",
                },
                {
                    id: "healing_touch_2",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 2,
                    requiresLevel: 8,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            8: 88, 9: 89, 10: 90, 11: 91, 12: 93, 13: 94
                            };
                            return values[level] ?? 94; // 14+ = 94
                        },
                        max: (level) => {
                            const values = {
                            8: 112, 9: 114, 10: 115, 11: 116, 12: 118, 13: 119
                            };
                            return values[level] ?? 119; // 14+ = 119
                        }
                    },
                    castTime: 2,
                    spentResource: 55,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5186/healing-touch",
                },
                {
                    id: "healing_touch_3",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 3,
                    requiresLevel: 14,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            14: 195, 15: 196, 16: 198, 17: 200, 18: 202, 19: 204 
                            };
                            return values[level] ?? 204; // 20+ = 204
                        },
                        max: (level) => {
                            const values = {
                            14: 243, 15: 245, 16: 247, 17: 249, 18: 251, 19: 253
                            };
                            return values[level] ?? 253; // 20+ = 253
                        }
                    },
                    castTime: 2.5,
                    spentResource: 110,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5187/healing-touch",
                },
                {
                    id: "healing_touch_4",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 4,
                    requiresLevel: 20,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            20: 363, 21: 365, 22: 368, 23: 371, 24: 373, 25: 376 
                            };
                            return values[level] ?? 376; // 26+ = 376
                        },
                        max: (level) => {
                            const values = {
                            20: 445, 21: 448, 22: 451, 23: 454, 24: 456, 25: 459
                            };
                            return values[level] ?? 459; // 26+ = 459
                        }
                    },
                    castTime: 3,
                    spentResource: 185,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5188/healing-touch",
                },
                {
                    id: "healing_touch_5",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 5,
                    requiresLevel: 26,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            26: 572, 27: 575, 28: 368, 29: 371, 30: 373, 31: 589
                            };
                            return values[level] ?? 589; // 32+ = 589
                        },
                        max: (level) => {
                            const values = {
                            26: 694, 27: 698, 28: 451, 29: 454, 30: 456, 31: 712
                            };
                            return values[level] ?? 712; // 32+ = 712
                        }
                    },
                    castTime: 3.5,
                    spentResource: 270,
                    trainingCost: 4500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5189/healing-touch",
                },
                {
                    id: "healing_touch_6",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 6,
                    requiresLevel: 32,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            32: 742, 33: 746, 34: 750, 35: 754, 36: 758, 37: 762
                            };
                            return values[level] ?? 762; // 38+ = 762
                        },
                        max: (level) => {
                            const values = {
                            32: 894, 33: 898, 34: 902, 35: 906, 36: 910, 37: 914
                            };
                            return values[level] ?? 914; // 38+ = 914
                        }
                    },
                    castTime: 3.5,
                    spentResource: 335,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6778/healing-touch",
                },
                {
                    id: "healing_touch_7",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 7,
                    requiresLevel: 38,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            38: 936, 39: 940, 40: 945, 41: 949, 42: 954, 43: 958
                            };
                            return values[level] ?? 958; // 44+ = 958
                        },
                        max: (level) => {
                            const values = {
                            38: 1120, 39: 1125, 40: 1129, 41: 1134, 42: 1138, 43: 1143
                            };
                            return values[level] ?? 1143; // 44+ = 1143
                        }
                    },
                    castTime: 3.5,
                    spentResource: 405,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8903/healing-touch",
                },
                {
                    id: "healing_touch_8",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 8,
                    requiresLevel: 44,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            44: 1199, 45: 1204, 46: 1209, 47: 1214, 48: 1219, 49: 1225
                            };
                            return values[level] ?? 1225; // 50+ = 1225
                        },
                        max: (level) => {
                            const values = {
                            44: 1427, 45: 1433, 46: 1438, 47: 1443, 48: 1448, 49: 1453
                            };
                            return values[level] ?? 1453; // 50+ = 1453
                        }
                    },
                    castTime: 3.5,
                    spentResource: 495,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9758/healing-touch",
                },
                {
                    id: "healing_touch_9",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 9,
                    requiresLevel: 50,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            50: 1516, 51: 1521, 52: 1527, 53: 1533, 54: 1539, 55: 1545
                            };
                            return values[level] ?? 1545; // 56+ = 1545
                        },
                        max: (level) => {
                            const values = {
                            50: 1796, 51: 1802, 52: 1808, 53: 1814, 54: 1820, 55: 1826
                            };
                            return values[level] ?? 1826; // 56+ = 1826
                        }
                    },
                    castTime: 3.5,
                    spentResource: 600,
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9888/healing-touch",
                },
                {
                    id: "healing_touch_10",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 10,
                    requiresLevel: 56,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            56: 1890, 57: 1896, 58: 1903, 59: 1909, 60: 1916
                            };
                            return values[level];
                        },
                        max: (level) => {
                            const values = {
                            56: 2230, 57: 2237, 58: 2244, 59: 2250, 60: 2257
                            };
                            return values[level];
                        }
                    },
                    castTime: 3.5,
                    spentResource: 720,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9889/healing-touch",
                },
                {
                    id: "healing_touch_11",
                    ...abilityMasterData.vanilla.Druid.healing_touch,
                    rank: 11,
                    requiresLevel: 60,
                    description: [
                        "Heals a friendly target for 2267 to 2677.",
                    ],
                    castTime: 3.5,
                    spentResource: 800,
                    taughtBy: "Book of Healing Touch XI",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25297/healing-touch",
                },
                {
                    id: "rejuvenation_1",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 1,
                    requiresLevel: 4,
                    description: [
                        "Heals the target for 32 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 8 damage every 3 seconds.",
                    ],
                    spentResource: 25,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=774/rejuvenation",
                },
                {
                    id: "rejuvenation_2",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 2,
                    requiresLevel: 10,
                    description: [
                        "Heals the target for 56 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 14 damage every 3 seconds.",
                    ],
                    spentResource: 40,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1058/rejuvenation",
                },
                {
                    id: "rejuvenation_3",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 3,
                    requiresLevel: 16,
                    description: [
                        "Heals the target for 116 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 29 damage every 3 seconds.",
                    ],
                    spentResource: 75,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1430/rejuvenation",
                },
                {
                    id: "rejuvenation_4",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 4,
                    requiresLevel: 22,
                    description: [
                        "Heals the target for 180 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 45 damage every 3 seconds.",
                    ],
                    spentResource: 105,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2090/rejuvenation",
                },
                {
                    id: "rejuvenation_5",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 5,
                    requiresLevel: 28,
                    description: [
                        "Heals the target for 244 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 61 damage every 3 seconds.",
                    ],
                    spentResource: 135,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2091/rejuvenation",
                },
                {
                    id: "rejuvenation_6",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 6,
                    requiresLevel: 34,
                    description: [
                        "Heals the target for 304 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 76 damage every 3 seconds.",
                    ],
                    spentResource: 160,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3627/rejuvenation",
                },
                {
                    id: "rejuvenation_7",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 7,
                    requiresLevel: 40,
                    description: [
                        "Heals the target for 388 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 97 damage every 3 seconds.",
                    ],
                    spentResource: 195,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8910/rejuvenation",
                },
                {
                    id: "rejuvenation_8",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 8,
                    requiresLevel: 46,
                    description: [
                        "Heals the target for 488 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 122 damage every 3 seconds.",
                    ],
                    spentResource: 235,
                    trainingCost: 20000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9839/rejuvenation",
                },
                {
                    id: "rejuvenation_9",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 9,
                    requiresLevel: 52,
                    description: [
                        "Heals the target for 608 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 152 damage every 3 seconds.",
                    ],
                    spentResource: 280,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9840/rejuvenation",
                },
                {
                    id: "rejuvenation_10",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 10,
                    requiresLevel: 58,
                    description: [
                        "Heals the target for 756 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 189 damage every 3 seconds.",
                    ],
                    spentResource: 335,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9841/rejuvenation",
                },
                {
                    id: "rejuvenation_11",
                    ...abilityMasterData.vanilla.Druid.rejuvenation,
                    rank: 11,
                    requiresLevel: 60,
                    description: [
                        "Heals the target for 888 over 12 sec.",
                    ],
                    buffText: [
                        "Heals 222 damage every 3 seconds.",
                    ],
                    spentResource: 360,
                    taughtBy: "Book of Rejuvenation XI",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25299/rejuvenation",
                },
                {
                    id: "regrowth_1",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 1,
                    requiresLevel: 12,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 98 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 14 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            12: 84, 13: 85, 14: 87, 15: 89, 16: 91, 17: 93
                            };
                            return values[level] ?? 93; // 18+ = 93
                        },
                        max: (level) => {
                            const values = {
                            12: 98, 13: 100, 14: 102, 15: 104, 16: 106, 17: 107
                            };
                            return values[level] ?? 107; // 18+ = 107
                        }
                    },
                    spentResource: 120,
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8936/regrowth",
                },
                {
                    id: "regrowth_2",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 175 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 25 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            18: 164, 19: 166, 20: 169, 21: 171, 22: 174, 23: 176
                            };
                            return values[level] ?? 176; // 24+ = 176
                        },
                        max: (level) => {
                            const values = {
                            18: 188, 19: 191, 20: 193, 21: 196, 22: 198, 23: 201
                            };
                            return values[level] ?? 201; // 24+ = 201
                        }
                    },
                    spentResource: 205,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8938/regrowth",
                },
                {
                    id: "regrowth_3",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 3,
                    requiresLevel: 24,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 259 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 37 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            24: 240, 25: 243, 26: 246, 27: 249, 28: 252, 29: 255
                            };
                            return values[level] ?? 255; // 30+ = 255
                        },
                        max: (level) => {
                            const values = {
                            24: 274, 25: 278, 26: 281, 27: 284, 28: 287, 29: 290
                            };
                            return values[level] ?? 290; // 30+ = 290
                        }
                    },
                    spentResource: 280,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8939/regrowth",
                },
                {
                    id: "regrowth_4",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 4,
                    requiresLevel: 30,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 343 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 49 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            30: 318, 31: 321, 32: 325, 33: 328, 34: 332, 35: 336
                            };
                            return values[level] ?? 336; // 36+ = 336
                        },
                        max: (level) => {
                            const values = {
                            30: 360, 31: 364, 32: 368, 33: 371, 34: 375, 35: 378
                            };
                            return values[level] ?? 378; // 36+ = 378
                        }
                    },
                    spentResource: 350,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8940/regrowth",
                },
                {
                    id: "regrowth_5",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 5,
                    requiresLevel: 36,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 427 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 61 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            36: 405, 37: 409, 38: 413, 39: 417, 40: 421, 41: 425
                            };
                            return values[level] ?? 425; // 42+ = 425
                        },
                        max: (level) => {
                            const values = {
                            36: 457, 37: 462, 38: 466, 39: 470, 40: 474, 41: 478
                            };
                            return values[level] ?? 478; // 42+ = 478
                        }
                    },
                    spentResource: 420,
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8941/regrowth",
                },
                {
                    id: "regrowth_6",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 6,
                    requiresLevel: 42,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 546 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 78 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            42: 511, 43: 515, 44: 520, 45: 525, 46: 529, 47: 534
                            };
                            return values[level] ?? 534; // 48+ = 534
                        },
                        max: (level) => {
                            const values = {
                            42: 575, 43: 580, 44: 585, 45: 590, 46: 594, 47: 599
                            };
                            return values[level] ?? 599; // 48+ = 599
                        }
                    },
                    spentResource: 510,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9750/regrowth",
                },
                {
                    id: "regrowth_7",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 7,
                    requiresLevel: 48,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 686 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 98 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            48: 646, 49: 651, 50: 656, 51: 661, 52: 667, 53: 672
                            };
                            return values[level] ?? 672; // 54+ = 672
                        },
                        max: (level) => {
                            const values = {
                            48: 724, 49: 730, 50: 735, 51: 740, 52: 746, 53: 751
                            };
                            return values[level] ?? 751; // 54+ = 751
                        }
                    },
                    spentResource: 615,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9856/regrowth",
                },
                {
                    id: "regrowth_8",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 8,
                    requiresLevel: 54,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}} and another 861 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 123 damage every 3 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            54: 809, 55: 815, 56: 821, 57: 827, 58: 833, 59: 839
                            };
                            return values[level] ?? 839; // 60 = 839
                        },
                        max: (level) => {
                            const values = {
                            54: 905, 55: 911, 56: 917, 57: 923, 58: 929, 59: 935
                            };
                            return values[level] ?? 935; // 60 = 935
                        }
                    },
                    spentResource: 740,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9857/regrowth",
                },
                {
                    id: "regrowth_9",
                    ...abilityMasterData.vanilla.Druid.regrowth,
                    rank: 9,
                    requiresLevel: 60,
                    description: [
                        "Heals a friendly target for 1003 to 1119 and another 1064 over 21 sec.",
                    ],
                    buffText: [
                        "Heals 152 damage every 3 seconds.",
                    ],
                    spentResource: 880,
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9858/regrowth",
                },
                {
                    id: "rebirth_1",
                    ...abilityMasterData.vanilla.Druid.rebirth,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Returns the spirit to the body, restoring a dead target to life with 400 health and 700 mana.",
                    ],
                    reagents: "Maple Seed",
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20484/rebirth",
                },
                {
                    id: "rebirth_2",
                    ...abilityMasterData.vanilla.Druid.rebirth,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Returns the spirit to the body, restoring a dead target to life with 750 health and 1200 mana.",
                    ],
                    reagents: "Stranglethorn Seed",
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20739/rebirth",
                },
                {
                    id: "rebirth_3",
                    ...abilityMasterData.vanilla.Druid.rebirth,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Returns the spirit to the body, restoring a dead target to life with 1100 health and 1700 mana.",
                    ],
                    reagents: "Ashwood Seed",
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20742/rebirth",
                },
                {
                    id: "rebirth_4",
                    ...abilityMasterData.vanilla.Druid.rebirth,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Returns the spirit to the body, restoring a dead target to life with 1600 health and 2200 mana.",
                    ],
                    reagents: "Hornbeam Seed",
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20747/rebirth",
                },
                {
                    id: "rebirth_5",
                    ...abilityMasterData.vanilla.Druid.rebirth,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "Returns the spirit to the body, restoring a dead target to life with 2200 health and 2800 mana.",
                    ],
                    reagents: "Ironwood Seed",
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20748/rebirth",
                },
                {
                    id: "tranquility_1",
                    ...abilityMasterData.vanilla.Druid.tranquility,
                    rank: 1,
                    requiresLevel: 30,
                    description: [
                        "Regenerates all nearby group members for {{value}} every 2 seconds for 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    buffText: [
                        "Heals nearby party members for {{value}} every 2 seconds.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            30: 94, 31: 95, 32: 96, 33: 96, 34: 97, 35: 97, 36: 98
                            };
                            return values[level] ?? 98; // 37+ = 98
                        }
                    },
                    spentResource: 375,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=740/tranquility",
                },
                {
                    id: "tranquility_2",
                    ...abilityMasterData.vanilla.Druid.tranquility,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Regenerates all nearby group members for {{value}} every 2 seconds for 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    buffText: [
                        "Heals nearby party members for {{value}} every 2 seconds.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            40: 138, 41: 139, 42: 140, 43: 141, 44: 141, 45: 142, 46: 143
                            };
                            return values[level] ?? 143; // 47+ = 143
                        }
                    },
                    spentResource: 505,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8918/tranquility",
                },
                {
                    id: "tranquility_3",
                    ...abilityMasterData.vanilla.Druid.tranquility,
                    rank: 3,
                    requiresLevel: 50,
                    description: [
                        "Regenerates all nearby group members for {{value}} every 2 seconds for 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    buffText: [
                        "Heals nearby party members for {{value}} every 2 seconds.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            50: 205, 51: 206, 52: 207, 53: 208, 54: 209, 55: 210, 56: 211
                            };
                            return values[level] ?? 211; // 57+ = 211
                        }
                    },
                    spentResource: 695,
                    trainingCost: 23000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9862/tranquility",
                },
                {
                    id: "tranquility_4",
                    ...abilityMasterData.vanilla.Druid.tranquility,
                    rank: 4,
                    requiresLevel: 60,
                    description: [
                        "Regenerates all nearby group members for 294 every 2 seconds for 10 sec.  Druid must channel to maintain the spell.",
                    ],
                    buffText: [
                        "Heals nearby party members for 294 every 2 seconds.",
                    ],
                    spentResource: 925,
                    trainingCost: 34000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9863/tranquility",
                },
            ],
            // druid - vanilla
            OTHER: [

            ]
        },
        [HUNTER]: {
            // hunter - vanilla
            "Beast Mastery": [
                {
                    id: "aspect_of_the_beast",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_beast,
                    rank: null,
                    requiresLevel: 30,
                    description: [
                        "The hunter takes on the aspects of a beast, becoming untrackable.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Untrackable.",
                    ],
                    spentResource: 50,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13161/aspect-of-the-beast",
                },
                {
                    id: "aspect_of_the_cheetah",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_cheetah,
                    rank: null,
                    requiresLevel: 20,
                    description: [
                        "The hunter takes on the aspects of a cheetah, increasing movement speed by 30%.  If the hunter takes damage, he will be dazed for 4 sec.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "30% increased movement speed.  Dazed if struck.",
                    ],
                    spentResource: 40,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5118/aspect-of-the-cheetah",
                },
                {
                    id: "aspect_of_the_hawk_1",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 20.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 20.",
                    ],
                    spentResource: 20,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13165/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_2",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 35.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 35.",
                    ],
                    spentResource: 35,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14318/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_3",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 3,
                    requiresLevel: 28,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 50.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 50.",
                    ],
                    spentResource: 50,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14319/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_4",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 4,
                    requiresLevel: 38,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 70.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 70.",
                    ],
                    spentResource: 70,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14320/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_5",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 5,
                    requiresLevel: 48,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 90.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 90.",
                    ],
                    spentResource: 90,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14321/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_6",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 6,
                    requiresLevel: 58,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 110.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 110.",
                    ],
                    spentResource: 110,
                    trainingCost: 48000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14322/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_hawk_7",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_hawk,
                    rank: 7,
                    requiresLevel: 60,
                    description: [
                        "The hunter takes on the aspects of a hawk, increasing Ranged Attack Power by 120.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases Ranged Attack Power by 120.",
                    ],
                    spentResource: 120,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25296/aspect-of-the-hawk",
                },
                {
                    id: "aspect_of_the_monkey",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_monkey,
                    rank: null,
                    requiresLevel: 4,
                    description: [
                        "The hunter takes on the aspects of a monkey, increasing chance to dodge by 8%.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Increases chance to dodge by 8%.",
                    ],
                    spentResource: 20,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13163/aspect-of-the-monkey",
                },
                {
                    id: "aspect_of_the_pack",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_pack,
                    rank: null,
                    requiresLevel: 40,
                    description: [
                        "The hunter and group members within 30 yards take on the aspects of a pack of cheetahs, increasing movement speed by 30%.  If a pack member takes damage, they will be dazed for 4 sec.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "30% increased movement speed.  Dazed if damage is taken.",
                    ],
                    spentResource: 100,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13159/aspect-of-the-pack",
                },
                {
                    id: "aspect_of_the_wild_1",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_wild,
                    rank: 1,
                    requiresLevel: 46,
                    description: [
                        "The hunter and group members within 30 yards take on the aspect of the wild, increasing Nature resistance by 45.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Nature resistance increased by 45.",
                    ],
                    spentResource: 90,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20043/aspect-of-the-wild",
                },
                {
                    id: "aspect_of_the_wild_2",
                    ...abilityMasterData.vanilla.Hunter.aspect_of_the_wild,
                    rank: 2,
                    requiresLevel: 56,
                    description: [
                        "The hunter and group members within 30 yards take on the aspect of the wild, increasing Nature resistance by 60.  Only one Aspect can be active at a time.",
                    ],
                    buffText: [
                        "Nature resistance increased by 60.",
                    ],
                    spentResource: 115,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20190/aspect-of-the-wild",
                },
                {
                    id: "beast_lore",
                    ...abilityMasterData.vanilla.Hunter.beast_lore,
                    rank: null,
                    requiresLevel: 24,
                    description: [
                        "Gather information about the target beast.  The tooltip will display damage, health, armor, any special resistances, and diet.",
                    ],
                    debuffText: [
                        "Lore revealed.",
                    ],
                    spentResource: 40,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1462/beast-lore",
                },
                {
                    id: "call_pet",
                    ...abilityMasterData.vanilla.Hunter.call_pet,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Summons your pet to you.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=883/call-pet",
                },
                {
                    id: "dismiss_pet",
                    ...abilityMasterData.vanilla.Hunter.dismiss_pet,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Dismiss your pet.  Dismissing your pet will reduce its happiness by 50.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2641/dismiss-pet",
                },
                {
                    id: "eagle_eye",
                    ...abilityMasterData.vanilla.Hunter.eagle_eye,
                    rank: null,
                    requiresLevel: 14,
                    description: [
                        "Zooms in the hunter's vision.  Only usable outdoors.  Lasts 1 min.",
                    ],
                    spentResource: 25,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6197/eagle-eye",
                },
                {
                    id: "eyes_of_the_beast",
                    ...abilityMasterData.vanilla.Hunter.eyes_of_the_beast,
                    rank: null,
                    requiresLevel: 14,
                    description: [
                        "Take direct control of your pet and see through its eyes for 1 min.",
                    ],
                    buffText: [
                        "Directly controlling pet.",
                    ],
                    spentResource: 20,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1002/eyes-of-the-beast",
                },
                {
                    id: "feed_pet",
                    ...abilityMasterData.vanilla.Hunter.feed_pet,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Feed your pet the selected item.  Feeding your pet increases happiness.  Using food close to the pet's level will have a better result.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6991/feed-pet",
                },
                {
                    id: "mend_pet_1",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 1,
                    requiresLevel: 12,
                    description: [
                        "Heals your pet 20 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 20 every second.",
                    ],
                    spentResource: 50,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=136/mend-pet",
                },
                {
                    id: "mend_pet_2",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "Heals your pet 38 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 38 every second.",
                    ],
                    spentResource: 90,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3111/mend-pet",
                },
                {
                    id: "mend_pet_3",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 3,
                    requiresLevel: 28,
                    description: [
                        "Heals your pet 68 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 68 every second.",
                    ],
                    spentResource: 155,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3661/mend-pet",
                },
                {
                    id: "mend_pet_4",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 4,
                    requiresLevel: 36,
                    description: [
                        "Heals your pet 103 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 103 every second.",
                    ],
                    spentResource: 225,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3662/mend-pet",
                },
                {
                    id: "mend_pet_5",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 5,
                    requiresLevel: 44,
                    description: [
                        "Heals your pet 142 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 142 every second.",
                    ],
                    spentResource: 300,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13542/mend-pet",
                },
                {
                    id: "mend_pet_6",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 6,
                    requiresLevel: 52,
                    description: [
                        "Heals your pet 189 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 189 every second.",
                    ],
                    spentResource: 385,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13543/mend-pet",
                },
                {
                    id: "mend_pet_7",
                    ...abilityMasterData.vanilla.Hunter.mend_pet,
                    rank: 7,
                    requiresLevel: 60,
                    description: [
                        "Heals your pet 245 health every second while you focus.  Lasts 5 sec.",
                    ],
                    buffText: [
                        "Heals 245 every second.",
                    ],
                    spentResource: 480,
                    trainingCost: 50000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13544/mend-pet",
                },
                {
                    id: "revive_pet",
                    ...abilityMasterData.vanilla.Hunter.revive_pet,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Revive your pet, returning it to life with 15% of its health.",
                    ],
                    spentResource: 100,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=982/revive-pet",
                },
                {
                    id: "scare_beast_1",
                    ...abilityMasterData.vanilla.Hunter.scare_beast,
                    rank: 1,
                    requiresLevel: 14,
                    description: [
                        "Scares a beast, causing it to run in fear for up to 10 sec.  Damage caused may interrupt the effect.  Only one beast can be feared at a time.",
                    ],
                    debuffText: [
                        "Feared.",
                    ],
                    spentResource: 35,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1513/scare-beast",
                },
                {
                    id: "scare_beast_2",
                    ...abilityMasterData.vanilla.Hunter.scare_beast,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Scares a beast, causing it to run in fear for up to 15 sec.  Damage caused may interrupt the effect.  Only one beast can be feared at a time.",
                    ],
                    debuffText: [
                        "Feared.",
                    ],
                    spentResource: 50,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14326/scare-beast",
                },
                {
                    id: "scare_beast_3",
                    ...abilityMasterData.vanilla.Hunter.scare_beast,
                    rank: 3,
                    requiresLevel: 46,
                    description: [
                        "Scares a beast, causing it to run in fear for up to 20 sec.  Damage caused may interrupt the effect.  Only one beast can be feared at a time.",
                    ],
                    debuffText: [
                        "Feared.",
                    ],
                    spentResource: 75,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14327/scare-beast",
                },
                {
                    id: "tame_beast",
                    ...abilityMasterData.vanilla.Hunter.tame_beast,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Begins taming a beast to be your companion.  Your armor is reduced by 100% while you focus on taming the beast for 20 sec.  If you lose the beast's attention for any reason, the taming process will fail.  Once tamed, the beast will be very unhappy and disloyal.  Try feeding the pet immediately to make it happy.",
                    ],
                    buffText: [
                        "Taming pet.",
                    ],
                    spentResource: 60,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1515/tame-beast",
                },
                {
                    id: "tranquilizing_shot",
                    ...abilityMasterData.vanilla.Hunter.tranquilizing_shot,
                    rank: null,
                    requiresLevel: 60,
                    description: [
                        "Attempts to remove 1 Frenzy effect from an enemy creature.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19801/tranquilizing-shot",
                },
            ],
            // hunter - vanilla
            Marksmanship: [
                {
                    id: "arcane_shot_1",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 1,
                    requiresLevel: 6,
                    description: [
                        "An instant shot that causes 13 Arcane damage.",
                    ],
                    spentResource: 25,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3044/arcane-shot",
                },
                {
                    id: "arcane_shot_2",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 2,
                    requiresLevel: 12,
                    description: [
                        "An instant shot that causes 21 Arcane damage.",
                    ],
                    spentResource: 35,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14281/arcane-shot",
                },
                {
                    id: "arcane_shot_3",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 3,
                    requiresLevel: 20,
                    description: [
                        "An instant shot that causes 33 Arcane damage.",
                    ],
                    spentResource: 50,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14282/arcane-shot",
                },
                {
                    id: "arcane_shot_4",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 4,
                    requiresLevel: 28,
                    description: [
                        "An instant shot that causes 59 Arcane damage.",
                    ],
                    spentResource: 80,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14283/arcane-shot",
                },
                {
                    id: "arcane_shot_5",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 5,
                    requiresLevel: 36,
                    description: [
                        "An instant shot that causes 83 Arcane damage.",
                    ],
                    spentResource: 105,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14284/arcane-shot",
                },
                {
                    id: "arcane_shot_6",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 6,
                    requiresLevel: 44,
                    description: [
                        "An instant shot that causes 115 Arcane damage.",
                    ],
                    spentResource: 135,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14285/arcane-shot",
                },
                {
                    id: "arcane_shot_7",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 7,
                    requiresLevel: 52,
                    description: [
                        "An instant shot that causes 145 Arcane damage.",
                    ],
                    spentResource: 160,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14286/arcane-shot",
                },
                {
                    id: "arcane_shot_8",
                    ...abilityMasterData.vanilla.Hunter.arcane_shot,
                    rank: 8,
                    requiresLevel: 60,
                    description: [
                        "An instant shot that causes 183 Arcane damage.",
                    ],
                    spentResource: 190,
                    trainingCost: 50000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14287/arcane-shot",
                },
                {
                    id: "auto_shot",
                    ...abilityMasterData.vanilla.Hunter.auto_shot,
                    rank: null,
                    requiresLevel: 1,
                    description: [
                        "Automatically shoots the target until cancelled.",
                    ],
                    buffText: [
                        "Firing at the target.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=75/auto-shot",
                },
                {
                    id: "concussive_shot",
                    ...abilityMasterData.vanilla.Hunter.concussive_shot,
                    rank: null,
                    requiresLevel: 8,
                    description: [
                        "Dazes the target, slowing movement speed by 50% for 4 sec.",
                    ],
                    debuffText: [
                        "Movement slowed by 50%.",
                    ],
                    spentResource: 8,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5116/concussive-shot",
                },
                {
                    id: "distracting_shot_1",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 1,
                    requiresLevel: 12,
                    description: [
                        "Distract the target, causing threat.",
                    ],
                    spentResource: 20,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20736/distracting-shot",
                },
                {
                    id: "distracting_shot_2",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "Distract the target, causing threat.  More effective than Distracting Shot (Rank 1).",
                    ],
                    spentResource: 30,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14274/distracting-shot",
                },
                {
                    id: "distracting_shot_3",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "Distract the target, causing threat.  More effective than Distracting Shot (Rank 2).",
                    ],
                    spentResource: 50,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15629/distracting-shot",
                },
                {
                    id: "distracting_shot_4",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 4,
                    requiresLevel: 40,
                    description: [
                        "Distract the target, causing threat.  More effective than Distracting Shot (Rank 3).",
                    ],
                    spentResource: 70,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15630/distracting-shot",
                },
                {
                    id: "distracting_shot_5",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "Distract the target, causing threat.  More effective than Distracting Shot (Rank 4).",
                    ],
                    spentResource: 90,
                    trainingCost: 36000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15631/distracting-shot",
                },
                {
                    id: "distracting_shot_6",
                    ...abilityMasterData.vanilla.Hunter.distracting_shot,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Distract the target, causing threat.  More effective than Distracting Shot (Rank 5).",
                    ],
                    spentResource: 110,
                    trainingCost: 50000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15632/distracting-shot",
                },
                {
                    id: "flare",
                    ...abilityMasterData.vanilla.Hunter.flare,
                    rank: null,
                    requiresLevel: 32,
                    description: [
                        "Exposes all hidden and invisible enemies within 10 yards of the targeted area for 30 sec.",
                    ],
                    debuffText: [
                        "Hidden and invisible units are revealed.",
                    ],
                    spentResource: 50,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1543/flare",
                },
                {
                    id: "hunters_mark_1",
                    ...abilityMasterData.vanilla.Hunter.hunters_mark,
                    rank: 1,
                    requiresLevel: 6,
                    description: [
                        "Places the Hunter's Mark on the target, increasing the Ranged Attack Power of all attackers against that target by 20.  In addition, the target of this ability can always be seen by the hunter whether it stealths or turns invisible.  The target also appears on the mini-map.  Lasts for 2 min.",
                    ],
                    debuffText: [
                        "All attackers gain 20 Ranged Attack Power against this target.",
                    ],
                    spentResource: 15,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1130/hunters-mark",
                },
                {
                    id: "hunters_mark_2",
                    ...abilityMasterData.vanilla.Hunter.hunters_mark,
                    rank: 2,
                    requiresLevel: 22,
                    description: [
                        "Places the Hunter's Mark on the target, increasing the Ranged Attack Power of all attackers against that target by 45.  In addition, the target of this ability can always be seen by the hunter whether it stealths or turns invisible.  The target also appears on the mini-map.  Lasts for 2 min.",
                    ],
                    debuffText: [
                        "All attackers gain 45 Ranged Attack Power against this target.",
                    ],
                    spentResource: 30,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14323/hunters-mark",
                },
                {
                    id: "hunters_mark_3",
                    ...abilityMasterData.vanilla.Hunter.hunters_mark,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Places the Hunter's Mark on the target, increasing the Ranged Attack Power of all attackers against that target by 75.  In addition, the target of this ability can always be seen by the hunter whether it stealths or turns invisible.  The target also appears on the mini-map.  Lasts for 2 min.",
                    ],
                    debuffText: [
                        "All attackers gain 75 Ranged Attack Power against this target.",
                    ],
                    spentResource: 45,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14324/hunters-mark",
                },
                {
                    id: "hunters_mark_4",
                    ...abilityMasterData.vanilla.Hunter.hunters_mark,
                    rank: 4,
                    requiresLevel: 58,
                    description: [
                        "Places the Hunter's Mark on the target, increasing the Ranged Attack Power of all attackers against that target by 110.  In addition, the target of this ability can always be seen by the hunter whether it stealths or turns invisible.  The target also appears on the mini-map.  Lasts for 2 min.",
                    ],
                    debuffText: [
                        "All attackers gain 110 Ranged Attack Power against this target.",
                    ],
                    spentResource: 60,
                    trainingCost: 48000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14325/hunters-mark",
                },
                {
                    id: "multi_shot_1",
                    ...abilityMasterData.vanilla.Hunter.multi_shot,
                    rank: 1,
                    requiresLevel: 18,
                    description: [
                        "Fires several missiles, hitting 3 targets.",
                    ],
                    spentResource: 100,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2643/multi-shot",
                },
                {
                    id: "multi_shot_2",
                    ...abilityMasterData.vanilla.Hunter.multi_shot,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Fires several missiles, hitting 3 targets for an additional 40 damage.",
                    ],
                    spentResource: 140,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14288/multi-shot",
                },
                {
                    id: "multi_shot_3",
                    ...abilityMasterData.vanilla.Hunter.multi_shot,
                    rank: 3,
                    requiresLevel: 42,
                    description: [
                        "Fires several missiles, hitting 3 targets for an additional 80 damage.",
                    ],
                    spentResource: 175,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14289/multi-shot",
                },
                {
                    id: "multi_shot_4",
                    ...abilityMasterData.vanilla.Hunter.multi_shot,
                    rank: 4,
                    requiresLevel: 54,
                    description: [
                        "Fires several missiles, hitting 3 targets for an additional 120 damage.",
                    ],
                    spentResource: 210,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14290/multi-shot",
                },
                {
                    id: "multi_shot_5",
                    ...abilityMasterData.vanilla.Hunter.multi_shot,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "Fires several missiles, hitting 3 targets for an additional 150 damage.",
                    ],
                    spentResource: 230,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25294/multi-shot",
                },
                {
                    id: "rapid_fire",
                    ...abilityMasterData.vanilla.Hunter.rapid_fire,
                    rank: null,
                    requiresLevel: 26,
                    description: [
                        "Increases ranged attack speed by 40% for 15 sec.",
                    ],
                    buffText: [
                        "Increases ranged attack speed by 40%.",
                    ],
                    spentResource: 100,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3045/rapid-fire",
                },
                {
                    id: "scorpid_sting_1",
                    ...abilityMasterData.vanilla.Hunter.scorpid_sting,
                    rank: 1,
                    requiresLevel: 22,
                    description: [
                        "Stings the target, reducing Strength and Agility by 20 for 20 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Strength and Agility reduced by 20.",
                    ],
                    spentResource: 70,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3043/scorpid-sting",
                },
                {
                    id: "scorpid_sting_2",
                    ...abilityMasterData.vanilla.Hunter.scorpid_sting,
                    rank: 2,
                    requiresLevel: 32,
                    description: [
                        "Stings the target, reducing Strength and Agility by 29 for 20 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Strength and Agility reduced by 29.",
                    ],
                    spentResource: 90,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14275/scorpid-sting",
                },
                {
                    id: "scorpid_sting_3",
                    ...abilityMasterData.vanilla.Hunter.scorpid_sting,
                    rank: 3,
                    requiresLevel: 42,
                    description: [
                        "Stings the target, reducing Strength and Agility by 45 for 20 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Strength and Agility reduced by 45.",
                    ],
                    spentResource: 125,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14276/scorpid-sting",
                },
                {
                    id: "scorpid_sting_4",
                    ...abilityMasterData.vanilla.Hunter.scorpid_sting,
                    rank: 4,
                    requiresLevel: 52,
                    description: [
                        "Stings the target, reducing Strength and Agility by 68 for 20 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Strength and Agility reduced by 68.",
                    ],
                    spentResource: 165,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14277/scorpid-sting",
                },
                {
                    id: "serpent_sting_1",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 1,
                    requiresLevel: 4,
                    description: [
                        "Stings the target, causing 20 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 4 Nature damage every 3 seconds.",
                    ],
                    spentResource: 15,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1978/serpent-sting",
                },
                {
                    id: "serpent_sting_2",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 2,
                    requiresLevel: 10,
                    description: [
                        "Stings the target, causing 40 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 8 Nature damage every 3 seconds.",
                    ],
                    spentResource: 30,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13549/serpent-sting",
                },
                {
                    id: "serpent_sting_3",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 3,
                    requiresLevel: 18,
                    description: [
                        "Stings the target, causing 80 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 16 Nature damage every 3 seconds.",
                    ],
                    spentResource: 50,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13550/serpent-sting",
                },
                {
                    id: "serpent_sting_4",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 4,
                    requiresLevel: 26,
                    description: [
                        "Stings the target, causing 140 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 28 Nature damage every 3 seconds.",
                    ],
                    spentResource: 80,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13551/serpent-sting",
                },
                {
                    id: "serpent_sting_5",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 5,
                    requiresLevel: 34,
                    description: [
                        "Stings the target, causing 210 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 42 Nature damage every 3 seconds.",
                    ],
                    spentResource: 115,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13552/serpent-sting",
                },
                {
                    id: "serpent_sting_6",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 6,
                    requiresLevel: 42,
                    description: [
                        "Stings the target, causing 290 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 58 Nature damage every 3 seconds.",
                    ],
                    spentResource: 150,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13553/serpent-sting",
                },
                {
                    id: "serpent_sting_7",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 7,
                    requiresLevel: 50,
                    description: [
                        "Stings the target, causing 385 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 77 Nature damage every 3 seconds.",
                    ],
                    spentResource: 190,
                    trainingCost: 36000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13554/serpent-sting",
                },
                {
                    id: "serpent_sting_8",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 8,
                    requiresLevel: 58,
                    description: [
                        "Stings the target, causing 490 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 98 Nature damage every 3 seconds.",
                    ],
                    spentResource: 230,
                    trainingCost: 48000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13555/serpent-sting",
                },
                {
                    id: "serpent_sting_9",
                    ...abilityMasterData.vanilla.Hunter.serpent_sting,
                    rank: 9,
                    requiresLevel: 60,
                    description: [
                        "Stings the target, causing 555 Nature damage over 15 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Causes 111 Nature damage every 3 seconds.",
                    ],
                    spentResource: 250,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25295/serpent-sting",
                },
                {
                    id: "viper_sting_1",
                    ...abilityMasterData.vanilla.Hunter.viper_sting,
                    rank: 1,
                    requiresLevel: 36,
                    description: [
                        "Stings the target, draining 616 mana over 8 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Drains 154 mana every 2 seconds.",
                    ],
                    spentResource: 135,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3034/viper-sting",
                },
                {
                    id: "viper_sting_2",
                    ...abilityMasterData.vanilla.Hunter.viper_sting,
                    rank: 2,
                    requiresLevel: 46,
                    description: [
                        "Stings the target, draining 848 mana over 8 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Drains 212 mana every 2 seconds.",
                    ],
                    spentResource: 175,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14279/viper-sting",
                },
                {
                    id: "viper_sting_3",
                    ...abilityMasterData.vanilla.Hunter.viper_sting,
                    rank: 3,
                    requiresLevel: 56,
                    description: [
                        "Stings the target, draining 1108 mana over 8 sec.  Only one Sting per Hunter can be active on any one target.",
                    ],
                    debuffText: [
                        "Drains 277 mana every 2 seconds.",
                    ],
                    spentResource: 215,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14280/viper-sting",
                },
                {
                    id: "volley_1",
                    ...abilityMasterData.vanilla.Hunter.volley,
                    rank: 1,
                    requiresLevel: 40,
                    description: [
                        "Continuously fires a volley of ammo at the target area, causing 50 Arcane damage to enemy targets within 8 yards every second for 6 sec.",
                    ],
                    spentResource: 350,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1510/volley",
                },
                {
                    id: "volley_2",
                    ...abilityMasterData.vanilla.Hunter.volley,
                    rank: 2,
                    requiresLevel: 50,
                    description: [
                        "Continuously fires a volley of ammo at the target area, causing 65 Arcane damage to enemy targets within 8 yards every second for 6 sec.",
                    ],
                    spentResource: 420,
                    trainingCost: 36000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14294/volley",
                },
                {
                    id: "volley_3",
                    ...abilityMasterData.vanilla.Hunter.volley,
                    rank: 3,
                    requiresLevel: 58,
                    description: [
                        "Continuously fires a volley of ammo at the target area, causing 80 Arcane damage to enemy targets within 8 yards every second for 6 sec.",
                    ],
                    spentResource: 490,
                    trainingCost: 48000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14295/volley",
                },
            ],
            // hunter - vanilla
            Survival: [
                {
                    id: "disengage_1",
                    ...abilityMasterData.vanilla.Hunter.disengage,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Attempts to disengage from the target, reducing threat.  Character exits combat mode.",
                    ],
                    spentResource: 50,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=781/disengage",
                },
                {
                    id: "disengage_2",
                    ...abilityMasterData.vanilla.Hunter.disengage,
                    rank: 2,
                    requiresLevel: 34,
                    description: [
                        "Attempts to disengage from the target, reducing threat.  More effective than Disengage (Rank 1).  Character exits combat mode.",
                    ],
                    spentResource: 100,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14272/disengage",
                },
                {
                    id: "disengage_3",
                    ...abilityMasterData.vanilla.Hunter.disengage,
                    rank: 3,
                    requiresLevel: 48,
                    description: [
                        "Attempts to disengage from the target, reducing threat.  More effective than Disengage (Rank 2).  Character exits combat mode.",
                    ],
                    spentResource: 150,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14273/disengage",
                },
                {
                    id: "explosive_trap_1",
                    ...abilityMasterData.vanilla.Hunter.explosive_trap,
                    rank: 1,
                    requiresLevel: 34,
                    description: [
                        "Place a fire trap that explodes when an enemy approaches, causing {{min}} to {{max}} Fire damage and 150 additional Fire damage over 20 sec to all within 10 yards.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 100, 35: 100, 36: 101, 37: 102, 38: 103, 39: 104,
                            };
                            return values[level] ?? 104; // 60 = 104
                        },
                        max: (level) => {
                            const values = {
                            34: 130, 35: 131, 36: 132, 37: 133, 38: 134, 39: 134,
                            };
                            return values[level] ?? 135; // 60 = 135
                        }
                    },
                    spentResource: 275,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13813/explosive-trap",
                },
                {
                    id: "explosive_trap_2",
                    ...abilityMasterData.vanilla.Hunter.explosive_trap,
                    rank: 2,
                    requiresLevel: 44,
                    description: [
                        "Place a fire trap that explodes when an enemy approaches, causing {{min}} to {{max}} Fire damage and 240 additional Fire damage over 20 sec to all within 10 yards.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            44: 139, 45: 140, 46: 141, 47: 142, 48: 143, 49: 144,
                            };
                            return values[level] ?? 145; // 60 = 145
                        },
                        max: (level) => {
                            const values = {
                            44: 187, 45: 188, 46: 189, 47: 190, 48: 191, 49: 192,
                            };
                            return values[level] ?? 193; // 60 = 193
                        }
                    },
                    spentResource: 395,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14316/explosive-trap",
                },
                {
                    id: "explosive_trap_3",
                    ...abilityMasterData.vanilla.Hunter.explosive_trap,
                    rank: 3,
                    requiresLevel: 54,
                    description: [
                        "Place a fire trap that explodes when an enemy approaches, causing {{min}} to {{max}} Fire damage and 330 additional Fire damage over 20 sec to all within 10 yards.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            54: 201, 55: 202, 56: 203, 57: 204, 58: 205, 59: 207,
                            };
                            return values[level] ?? 208; // 60 = 208
                        },
                        max: (level) => {
                            const values = {
                            54: 257, 55: 259, 56: 260, 57: 261, 58: 262, 59: 263,
                            };
                            return values[level] ?? 265; // 60 = 265
                        }
                    },
                    spentResource: 520,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14317/explosive-trap",
                },
                {
                    id: "feign_death",
                    ...abilityMasterData.vanilla.Hunter.feign_death,
                    rank: null,
                    requiresLevel: 30,
                    description: [
                        "Feign death which may trick enemies into ignoring you.  Lasts up to 6 min.",
                    ],
                    buffText: [
                        "Feigning death.",
                    ],
                    spentResource: 80,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5384/feign-death",
                },
                {
                    id: "freezing_trap_1",
                    ...abilityMasterData.vanilla.Hunter.freezing_trap,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Place a frost trap that freezes the first enemy that approaches, preventing all action for up to 10 sec.  Any damage caused will break the ice.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 50,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1499/freezing-trap",
                },
                {
                    id: "freezing_trap_2",
                    ...abilityMasterData.vanilla.Hunter.freezing_trap,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Place a frost trap that freezes the first enemy that approaches, preventing all action for up to 15 sec.  Any damage caused will break the ice.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 75,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14310/freezing-trap",
                },
                {
                    id: "freezing_trap_3",
                    ...abilityMasterData.vanilla.Hunter.freezing_trap,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Place a frost trap that freezes the first enemy that approaches, preventing all action for up to 20 sec.  Any damage caused will break the ice.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 100,
                    trainingCost: 50000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14311/freezing-trap",
                },
                {
                    id: "frost_trap",
                    ...abilityMasterData.vanilla.Hunter.frost_trap,
                    rank: null,
                    requiresLevel: 28,
                    description: [
                        "Place a frost trap that creates an ice slick around itself for 30 sec when the first enemy approaches it.  All enemies within 10 yards will be slowed by 60% while in the area of effect.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 60,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13809/frost-trap",
                },
                {
                    id: "immolation_trap_1",
                    ...abilityMasterData.vanilla.Hunter.immolation_trap,
                    rank: 1,
                    requiresLevel: 16,
                    description: [
                        "Place a fire trap that will burn the first enemy to approach for 105 Fire damage over 15 sec.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 50,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13795/immolation-trap",
                },
                {
                    id: "immolation_trap_2",
                    ...abilityMasterData.vanilla.Hunter.immolation_trap,
                    rank: 2,
                    requiresLevel: 26,
                    description: [
                        "Place a fire trap that will burn the first enemy to approach for 215 Fire damage over 15 sec.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 90,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14302/immolation-trap",
                },
                {
                    id: "immolation_trap_3",
                    ...abilityMasterData.vanilla.Hunter.immolation_trap,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "Place a fire trap that will burn the first enemy to approach for 340 Fire damage over 15 sec.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 135,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14303/immolation-trap",
                },
                {
                    id: "immolation_trap_4",
                    ...abilityMasterData.vanilla.Hunter.immolation_trap,
                    rank: 4,
                    requiresLevel: 46,
                    description: [
                        "Place a fire trap that will burn the first enemy to approach for 510 Fire damage over 15 sec.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 190,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14304/immolation-trap",
                },
                {
                    id: "immolation_trap_5",
                    ...abilityMasterData.vanilla.Hunter.immolation_trap,
                    rank: 5,
                    requiresLevel: 56,
                    description: [
                        "Place a fire trap that will burn the first enemy to approach for 690 Fire damage over 15 sec.  Trap will exist for 1 min.  Traps can only be placed when out of combat.  Only one trap can be active at a time.",
                    ],
                    spentResource: 245,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14305/immolation-trap",
                },
                {
                    id: "mongoose_bite_1",
                    ...abilityMasterData.vanilla.Hunter.mongoose_bite,
                    rank: 1,
                    requiresLevel: 16,
                    description: [
                        "Counterattack the enemy for 25 damage.  Can only be performed after you dodge.",
                    ],
                    spentResource: 30,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1495/mongoose-bite",
                },
                {
                    id: "mongoose_bite_2",
                    ...abilityMasterData.vanilla.Hunter.mongoose_bite,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Counterattack the enemy for 45 damage.  Can only be performed after you dodge.",
                    ],
                    spentResource: 40,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14269/mongoose-bite",
                },
                {
                    id: "mongoose_bite_3",
                    ...abilityMasterData.vanilla.Hunter.mongoose_bite,
                    rank: 3,
                    requiresLevel: 44,
                    description: [
                        "Counterattack the enemy for 75 damage.  Can only be performed after you dodge.",
                    ],
                    spentResource: 50,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14270/mongoose-bite",
                },
                {
                    id: "mongoose_bite_4",
                    ...abilityMasterData.vanilla.Hunter.mongoose_bite,
                    rank: 4,
                    requiresLevel: 58,
                    description: [
                        "Counterattack the enemy for 115 damage.  Can only be performed after you dodge.",
                    ],
                    spentResource: 65,
                    trainingCost: 48000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14271/mongoose-bite",
                },
                {
                    id: "raptor_strike_1",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "A strong attack that increases melee damage by 5.",
                    ],
                    spentResource: 15,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2973/raptor-strike",
                },
                {
                    id: "raptor_strike_2",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 2,
                    requiresLevel: 8,
                    description: [
                        "A strong attack that increases melee damage by 11.",
                    ],
                    spentResource: 25,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14260/raptor-strike",
                },
                {
                    id: "raptor_strike_3",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 3,
                    requiresLevel: 16,
                    description: [
                        "A strong attack that increases melee damage by 21.",
                    ],
                    spentResource: 35,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14261/raptor-strike",
                },
                {
                    id: "raptor_strike_4",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 4,
                    requiresLevel: 24,
                    description: [
                        "A strong attack that increases melee damage by 34.",
                    ],
                    spentResource: 45,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14262/raptor-strike",
                },
                {
                    id: "raptor_strike_5",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 5,
                    requiresLevel: 32,
                    description: [
                        "A strong attack that increases melee damage by 50.",
                    ],
                    spentResource: 55,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14263/raptor-strike",
                },
                {
                    id: "raptor_strike_6",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 6,
                    requiresLevel: 40,
                    description: [
                        "A strong attack that increases melee damage by 80.",
                    ],
                    spentResource: 70,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14264/raptor-strike",
                },
                {
                    id: "raptor_strike_7",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 7,
                    requiresLevel: 48,
                    description: [
                        "A strong attack that increases melee damage by 110.",
                    ],
                    spentResource: 85,
                    trainingCost: 32000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14265/raptor-strike",
                },
                {
                    id: "raptor_strike_8",
                    ...abilityMasterData.vanilla.Hunter.raptor_strike,
                    rank: 8,
                    requiresLevel: 56,
                    description: [
                        "A strong attack that increases melee damage by 140.",
                    ],
                    spentResource: 100,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14266/raptor-strike",
                },
                {
                    id: "track_beasts",
                    ...abilityMasterData.vanilla.Hunter.track_beasts,
                    rank: null,
                    requiresLevel: 1,
                    description: [
                        "Shows the location of all nearby beasts on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Beasts.",
                    ],
                    spentResource: null,
                    trainingCost: 10,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1494/track-beasts",
                },
                {
                    id: "track_demons",
                    ...abilityMasterData.vanilla.Hunter.track_demons,
                    rank: null,
                    requiresLevel: 32,
                    description: [
                        "Shows the location of all nearby demons on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Demons.",
                    ],
                    spentResource: null,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19878/track-demons",
                },
                {
                    id: "track_dragonkin",
                    ...abilityMasterData.vanilla.Hunter.track_dragonkin,
                    rank: null,
                    requiresLevel: 50,
                    description: [
                        "Shows the location of all nearby dragonkin on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Dragonkin.",
                    ],
                    spentResource: null,
                    trainingCost: 36000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19879/track-dragonkin",
                },
                {
                    id: "track_elementals",
                    ...abilityMasterData.vanilla.Hunter.track_elementals,
                    rank: null,
                    requiresLevel: 26,
                    description: [
                        "Shows the location of all nearby elementals on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Elementals.",
                    ],
                    spentResource: null,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19880/track-elementals",
                },
                {
                    id: "track_giants",
                    ...abilityMasterData.vanilla.Hunter.track_giants,
                    rank: null,
                    requiresLevel: 40,
                    description: [
                        "Shows the location of all nearby giants on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Giants.",
                    ],
                    spentResource: null,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19882/track-giants",
                },
                {
                    id: "track_hidden",
                    ...abilityMasterData.vanilla.Hunter.track_hidden,
                    rank: null,
                    requiresLevel: 24,
                    description: [
                        "Increases stealth detection and shows hidden units within detection range on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Hidden targets.",
                    ],
                    spentResource: null,
                    trainingCost: 7000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19885/track-hidden",
                },
                {
                    id: "track_humanoids",
                    ...abilityMasterData.vanilla.Hunter.track_humanoids,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Shows the location of all nearby humanoids on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Humanoids.",
                    ],
                    spentResource: null,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19883/track-humanoids",
                },
                {
                    id: "track_undead",
                    ...abilityMasterData.vanilla.Hunter.track_undead,
                    rank: null,
                    requiresLevel: 18,
                    description: [
                        "Shows the location of all nearby undead on the minimap.  Only one form of tracking can be active at a time.",
                    ],
                    buffText: [
                        "Tracking Undead.",
                    ],
                    spentResource: null,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19884/track-undead",
                },
                {
                    id: "wing_clip_1",
                    ...abilityMasterData.vanilla.Hunter.wing_clip,
                    rank: 1,
                    requiresLevel: 12,
                    description: [
                        "Inflicts 5 damage and reduces the enemy target's movement speed by 50% for 10 sec.",
                    ],
                    debuffText: [
                        "Movement speed reduced by 50%.",
                    ],
                    spentResource: 40,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2974/wing-clip",
                },
                {
                    id: "wing_clip_2",
                    ...abilityMasterData.vanilla.Hunter.wing_clip,
                    rank: 2,
                    requiresLevel: 38,
                    description: [
                        "Inflicts 25 damage and reduces the enemy target's movement speed by 55% for 10 sec.",
                    ],
                    debuffText: [
                        "Movement speed reduced by 55%.",
                    ],
                    spentResource: 60,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14267/wing-clip",
                },
                {
                    id: "wing_clip_3",
                    ...abilityMasterData.vanilla.Hunter.wing_clip,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Inflicts 50 damage and reduces the enemy target's movement speed by 60% for 10 sec.",
                    ],
                    debuffText: [
                        "Movement speed reduced by 60%.",
                    ],
                    spentResource: 80,
                    trainingCost: 50000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14268/wing-clip",
                },
            ],
            // hunter - vanilla
            OTHER: [
                {
                    id: "arcane_resistance_1",
                    ...abilityMasterData.vanilla.Hunter.arcane_resistance,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Increases Arcane resistance by 30.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24495/arcane-resistance",
                },
                {
                    id: "arcane_resistance_2",
                    ...abilityMasterData.vanilla.Hunter.arcane_resistance,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Increases Arcane resistance by 60.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24508/arcane-resistance",
                },
                {
                    id: "arcane_resistance_3",
                    ...abilityMasterData.vanilla.Hunter.arcane_resistance,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Increases Arcane resistance by 90.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24509/arcane-resistance",
                },
                {
                    id: "arcane_resistance_4",
                    ...abilityMasterData.vanilla.Hunter.arcane_resistance,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Increases Arcane resistance by 120.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24510/arcane-resistance",
                },
                {
                    id: "beast_training",
                    ...abilityMasterData.vanilla.Hunter.beast_training,
                    rank: null,
                    requiresLevel: 10,
                    description: [
                        "Lets the Hunter train his pet with various abilities that he has learned.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5149/beast-training",
                },
                {
                    id: "fire_resistance_1",
                    ...abilityMasterData.vanilla.Hunter.fire_resistance,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Increases Fire resistance by 30.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24440/fire-resistance",
                },
                {
                    id: "fire_resistance_2",
                    ...abilityMasterData.vanilla.Hunter.fire_resistance,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Increases Fire resistance by 60.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24441/fire-resistance",
                },
                {
                    id: "fire_resistance_3",
                    ...abilityMasterData.vanilla.Hunter.fire_resistance,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Increases Fire resistance by 90.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24463/fire-resistance",
                },
                {
                    id: "fire_resistance_4",
                    ...abilityMasterData.vanilla.Hunter.fire_resistance,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Increases Fire resistance by 120.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24464/fire-resistance",
                },
                {
                    id: "frost_resistance_1",
                    ...abilityMasterData.vanilla.Hunter.frost_resistance,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Increases Frost resistance by 30.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24475/frost-resistance",
                },
                {
                    id: "frost_resistance_2",
                    ...abilityMasterData.vanilla.Hunter.frost_resistance,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Increases Frost resistance by 60.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24476/frost-resistance",
                },
                {
                    id: "frost_resistance_3",
                    ...abilityMasterData.vanilla.Hunter.frost_resistance,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Increases Frost resistance by 90.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24477/frost-resistance",
                },
                {
                    id: "frost_resistance_4",
                    ...abilityMasterData.vanilla.Hunter.frost_resistance,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Increases Frost resistance by 120.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24478/frost-resistance",
                },
                {
                    id: "great_stamina_1",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Stamina increased by 3.",
                    ],
                    spentResource: null,
                    trainingCost: 10,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4195/great-stamina",
                },
                {
                    id: "great_stamina_2",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 2,
                    requiresLevel: 12,
                    description: [
                        "Stamina increased by 5.",
                    ],
                    spentResource: null,
                    trainingCost: 120,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4196/great-stamina",
                },
                {
                    id: "great_stamina_3",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 3,
                    requiresLevel: 18,
                    description: [
                        "Stamina increased by 7.",
                    ],
                    spentResource: null,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4197/great-stamina",
                },
                {
                    id: "great_stamina_4",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 4,
                    requiresLevel: 24,
                    description: [
                        "Stamina increased by 10.",
                    ],
                    spentResource: null,
                    trainingCost: 1400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4198/great-stamina",
                },
                {
                    id: "great_stamina_5",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 5,
                    requiresLevel: 30,
                    description: [
                        "Stamina increased by 13.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4199/great-stamina",
                },
                {
                    id: "great_stamina_6",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 6,
                    requiresLevel: 36,
                    description: [
                        "Stamina increased by 17.",
                    ],
                    spentResource: null,
                    trainingCost: 2800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4200/great-stamina",
                },
                {
                    id: "great_stamina_7",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 7,
                    requiresLevel: 42,
                    description: [
                        "Stamina increased by 21.",
                    ],
                    spentResource: null,
                    trainingCost: 4800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4201/great-stamina",
                },
                {
                    id: "great_stamina_8",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 8,
                    requiresLevel: 48,
                    description: [
                        "Stamina increased by 26.",
                    ],
                    spentResource: null,
                    trainingCost: 6400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=4202/great-stamina",
                },
                {
                    id: "great_stamina_9",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 9,
                    requiresLevel: 54,
                    description: [
                        "Stamina increased by 32.",
                    ],
                    spentResource: null,
                    trainingCost: 8400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5048/great-stamina",
                },
                {
                    id: "great_stamina_10",
                    ...abilityMasterData.vanilla.Hunter.great_stamina,
                    rank: 10,
                    requiresLevel: 60,
                    description: [
                        "Stamina increased by 40.",
                    ],
                    spentResource: null,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5049/great-stamina",
                },
                {
                    id: "growl_3",
                    ...abilityMasterData.vanilla.Hunter.growl,
                    rank: 3,
                    requiresLevel: 20,
                    description: [
                        "Taunt the target, increasing the likelihood the creature will focus attacks on you.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14923/growl",
                },
                {
                    id: "growl_4",
                    ...abilityMasterData.vanilla.Hunter.growl,
                    rank: 4,
                    requiresLevel: 30,
                    description: [
                        "Taunt the target, increasing the likelihood the creature will focus attacks on you.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14924/growl",
                },
                {
                    id: "growl_5",
                    ...abilityMasterData.vanilla.Hunter.growl,
                    rank: 5,
                    requiresLevel: 40,
                    description: [
                        "Taunt the target, increasing the likelihood the creature will focus attacks on you.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14925/growl",
                },
                {
                    id: "growl_6",
                    ...abilityMasterData.vanilla.Hunter.growl,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Taunt the target, increasing the likelihood the creature will focus attacks on you.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14926/growl",
                },
                {
                    id: "growl_7",
                    ...abilityMasterData.vanilla.Hunter.growl,
                    rank: 7,
                    requiresLevel: 60,
                    description: [
                        "Taunt the target, increasing the likelihood the creature will focus attacks on you.",
                    ],
                    spentResource: null,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14927/growl",
                },
                {
                    id: "natural_armor_1",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Armor increased by 50.",
                    ],
                    spentResource: null,
                    trainingCost: 10,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24547/natural-armor",
                },
                {
                    id: "natural_armor_2",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 2,
                    requiresLevel: 12,
                    description: [
                        "Armor increased by 100.",
                    ],
                    spentResource: null,
                    trainingCost: 120,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24556/natural-armor",
                },
                {
                    id: "natural_armor_3",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 3,
                    requiresLevel: 18,
                    description: [
                        "Armor increased by 160.",
                    ],
                    spentResource: null,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24557/natural-armor",
                },
                {
                    id: "natural_armor_4",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 4,
                    requiresLevel: 24,
                    description: [
                        "Armor increased by 240.",
                    ],
                    spentResource: null,
                    trainingCost: 1400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24558/natural-armor",
                },
                {
                    id: "natural_armor_5",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 5,
                    requiresLevel: 30,
                    description: [
                        "Armor increased by 330.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24559/natural-armor",
                },
                {
                    id: "natural_armor_6",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 6,
                    requiresLevel: 36,
                    description: [
                        "Armor increased by 430.",
                    ],
                    spentResource: null,
                    trainingCost: 2800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24560/natural-armor",
                },
                {
                    id: "natural_armor_7",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 7,
                    requiresLevel: 42,
                    description: [
                        "Armor increased by 550.",
                    ],
                    spentResource: null,
                    trainingCost: 4800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24561/natural-armor",
                },
                {
                    id: "natural_armor_8",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 8,
                    requiresLevel: 48,
                    description: [
                        "Armor increased by 675.",
                    ],
                    spentResource: null,
                    trainingCost: 6400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24562/natural-armor",
                },
                {
                    id: "natural_armor_9",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 9,
                    requiresLevel: 54,
                    description: [
                        "Armor increased by 810.",
                    ],
                    spentResource: null,
                    trainingCost: 8400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24631/natural-armor",
                },
                {
                    id: "natural_armor_10",
                    ...abilityMasterData.vanilla.Hunter.natural_armor,
                    rank: 10,
                    requiresLevel: 60,
                    description: [
                        "Armor increased by 1000.",
                    ],
                    spentResource: null,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24632/natural-armor",
                },
                {
                    id: "nature_resistance_1",
                    ...abilityMasterData.vanilla.Hunter.nature_resistance,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Increases Nature resistance by 30.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24494/nature-resistance",
                },
                {
                    id: "nature_resistance_2",
                    ...abilityMasterData.vanilla.Hunter.nature_resistance,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Increases Nature resistance by 60.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24511/nature-resistance",
                },
                {
                    id: "nature_resistance_3",
                    ...abilityMasterData.vanilla.Hunter.nature_resistance,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Increases Nature resistance by 90.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24512/nature-resistance",
                },
                {
                    id: "nature_resistance_4",
                    ...abilityMasterData.vanilla.Hunter.nature_resistance,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Increases Nature resistance by 120.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24513/nature-resistance",
                },
                {
                    id: "shadow_resistance_1",
                    ...abilityMasterData.vanilla.Hunter.shadow_resistance,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Increases Shadow resistance by 30.",
                    ],
                    spentResource: null,
                    trainingCost: 440,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24490/shadow-resistance",
                },
                {
                    id: "shadow_resistance_2",
                    ...abilityMasterData.vanilla.Hunter.shadow_resistance,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Increases Shadow resistance by 60.",
                    ],
                    spentResource: null,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24514/shadow-resistance",
                },
                {
                    id: "shadow_resistance_3",
                    ...abilityMasterData.vanilla.Hunter.shadow_resistance,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Increases Shadow resistance by 90.",
                    ],
                    spentResource: null,
                    trainingCost: 3600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24515/shadow-resistance",
                },
                {
                    id: "shadow_resistance_4",
                    ...abilityMasterData.vanilla.Hunter.shadow_resistance,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Increases Shadow resistance by 120.",
                    ],
                    spentResource: null,
                    trainingCost: 7200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24516/shadow-resistance",
                },
            ],
        },
        [MAGE]: {
            // mage - vanilla
            Arcane: [

            ],
            // mage - vanilla
            Fire: [

            ],
            // mage - vanilla
            Frost: [

            ],
            // mage - vanilla
            OTHER: [

            ],
        },
        [PALADIN]: {
            // paladin - vanilla
            Holy: [

            ],
            // paladin - vanilla
            Protection: [

            ],
            // paladin - vanilla
            Retribution: [

            ],
            // paladin - vanilla
            OTHER: [

            ],
        },
        [PRIEST]: {
            // priest - vanilla
            Discipline: [
                {
                    id: "dispel_magic_1",
                    ...abilityMasterData.vanilla.Priest.dispel_magic,
                    rank: 1,
                    requiresLevel: 18,
                    description: [
                        "Dispels magic on the target, removing 1 harmful spell from a friend or 1 beneficial spell from an enemy.",
                    ],
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=527/dispel-magic",
                },
                {
                    id: "dispel_magic_2",
                    ...abilityMasterData.vanilla.Priest.dispel_magic,
                    rank: 2,
                    requiresLevel: 36,
                    description: [
                        "Dispels magic on the target, removing 2 harmful spells from a friend or 2 beneficial spells from an enemy.",
                    ],
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=988/dispel-magic",
                },
                {
                    id: "elunes_grace_1",
                    ...abilityMasterData.vanilla.Priest.elunes_grace,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Reduces ranged damage taken by 21 and increases chance to dodge by 10% for 15 sec.",
                    ],
                    buffText: [
                        "Ranged damage taken reduced by 21 and chance to dodge increased by 10%.",
                    ],
                    spentResource: 60,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2651/elunes-grace",
                },
                {
                    id: "elunes_grace_2",
                    ...abilityMasterData.vanilla.Priest.elunes_grace,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Reduces ranged damage taken by 33 and increases chance to dodge by 10% for 15 sec.",
                    ],
                    buffText: [
                        "Ranged damage taken reduced by 33 and chance to dodge increased by 10%.",
                    ],
                    spentResource: 105,
                    trainingCost: 500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19289/elunes-grace",
                },
                {
                    id: "elunes_grace_3",
                    ...abilityMasterData.vanilla.Priest.elunes_grace,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Reduces ranged damage taken by 52 and increases chance to dodge by 10% for 15 sec.",
                    ],
                    buffText: [
                        "Ranged damage taken reduced by 52 and chance to dodge increased by 10%.",
                    ],
                    spentResource: 145,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19291/elunes-grace",
                },
                {
                    id: "elunes_grace_4",
                    ...abilityMasterData.vanilla.Priest.elunes_grace,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "Reduces ranged damage taken by 75 and increases chance to dodge by 10% for 15 sec.",
                    ],
                    buffText: [
                        "Ranged damage taken reduced by 75 and chance to dodge increased by 10%.",
                    ],
                    spentResource: 195,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19292/elunes-grace",
                },
                {
                    id: "elunes_grace_5",
                    ...abilityMasterData.vanilla.Priest.elunes_grace,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "Reduces ranged damage taken by 95 and increases chance to dodge by 10% for 15 sec.",
                    ],
                    buffText: [
                        "Ranged damage taken reduced by 95 and chance to dodge increased by 10%.",
                    ],
                    spentResource: 240,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19293/elunes-grace",
                },
                {
                    id: "feedback_1",
                    ...abilityMasterData.vanilla.Priest.feedback,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "The priest becomes surrounded with anti-magic energy.  Any successful spell cast against the priest will burn 18 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Anti-magic energy will burn 18 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.",
                    ],
                    spentResource: 140,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13896/feedback",
                },
                {
                    id: "feedback_2",
                    ...abilityMasterData.vanilla.Priest.feedback,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "The priest becomes surrounded with anti-magic energy.  Any successful spell cast against the priest will burn 35 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Anti-magic energy will burn 35 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.",
                    ],
                    spentResource: 245,
                    trainingCost: 500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19271/feedback",
                },
                {
                    id: "feedback_3",
                    ...abilityMasterData.vanilla.Priest.feedback,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "The priest becomes surrounded with anti-magic energy.  Any successful spell cast against the priest will burn 54 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Anti-magic energy will burn 54 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.",
                    ],
                    spentResource: 355,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19273/feedback",
                },
                {
                    id: "feedback_4",
                    ...abilityMasterData.vanilla.Priest.feedback,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "The priest becomes surrounded with anti-magic energy.  Any successful spell cast against the priest will burn 77 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Anti-magic energy will burn 77 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.",
                    ],
                    spentResource: 470,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19274/feedback",
                },
                {
                    id: "feedback_5",
                    ...abilityMasterData.vanilla.Priest.feedback,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "The priest becomes surrounded with anti-magic energy.  Any successful spell cast against the priest will burn 105 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Anti-magic energy will burn 105 of the attacker's Mana, causing 1 Shadow damage for each point of Mana burned.",
                    ],
                    spentResource: 580,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19275/feedback",
                },
                {
                    id: "inner_fire_1",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 1,
                    requiresLevel: 12,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 315.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 315.",
                    ],
                    spentResource: 30,
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=588/inner-fire",
                },
                {
                    id: "inner_fire_2",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 495.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 495.",
                    ],
                    spentResource: 65,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=7128/inner-fire",
                },
                {
                    id: "inner_fire_3",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 720.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 720.",
                    ],
                    spentResource: 105,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=602/inner-fire",
                },
                {
                    id: "inner_fire_4",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 4,
                    requiresLevel: 40,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 945.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 945.",
                    ],
                    spentResource: 165,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1006/inner-fire",
                },
                {
                    id: "inner_fire_5",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 1170.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 1170.",
                    ],
                    spentResource: 235,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10951/inner-fire",
                },
                {
                    id: "inner_fire_6",
                    ...abilityMasterData.vanilla.Priest.inner_fire,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "A burst of Holy energy fills the caster, increasing armor by 1395.  Each melee or ranged damage hit against the priest will remove one charge.  Lasts 10 min or until 20 charges are used.",
                    ],
                    buffText: [
                        "Increases armor by 1395.",
                    ],
                    spentResource: 315,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10952/inner-fire",
                },
                {
                    id: "levitate",
                    ...abilityMasterData.vanilla.Priest.levitate,
                    rank: null,
                    requiresLevel: 32,
                    description: [
                        "Allows the caster to levitate, floating a few feet above the ground.  While levitating, you will fall at a reduced speed and travel over water-like surfaces.  Any damage will cancel the effect.  Lasts 2 min.",
                    ],
                    buffText: [
                        "Levitating.",
                    ],
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1706/levitate",
                },
                {
                    id: "mana_burn_1",
                    ...abilityMasterData.vanilla.Priest.mana_burn,
                    rank: 1,
                    requiresLevel: 24,
                    description: [
                        "Drains {{min}} to {{max}} mana from a target. For each mana drained in this way, the target takes 0.5 Shadow damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            24: 191, 25: 192, 26: 194, 27: 195, 28: 197,
                            };
                            return values[level] ?? 198; // 29+ = 198
                        },
                        max: (level) => {
                            const values = {
                            24: 203, 25: 205, 26: 206, 27: 208, 28: 209,
                            };
                            return values[level] ?? 211; // 29+ = 211
                        }
                    },
                    spentResource: 95,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8129/mana-burn",
                },
                {
                    id: "mana_burn_2",
                    ...abilityMasterData.vanilla.Priest.mana_burn,
                    rank: 2,
                    requiresLevel: 32,
                    description: [
                        "Drains {{min}} to {{max}} mana from a target. For each mana drained in this way, the target takes 0.5 Shadow damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            32: 309, 33: 310, 34: 311, 35: 312, 36: 314,
                            };
                            return values[level] ?? 315; // 37+ = 315
                        },
                        max: (level) => {
                            const values = {
                            32: 329, 33: 331, 34: 332, 35: 333, 36: 335,
                            };
                            return values[level] ?? 336; // 37+ = 336
                        }
                    },
                    spentResource: 140,
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8131/mana-burn",
                },
                {
                    id: "mana_burn_3",
                    ...abilityMasterData.vanilla.Priest.mana_burn,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "Drains {{min}} to {{max}} mana from a target. For each mana drained in this way, the target takes 0.5 Shadow damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            40: 442, 41: 443, 42: 445, 43: 446, 44: 448,
                            };
                            return values[level] ?? 450; // 45+ = 450
                        },
                        max: (level) => {
                            const values = {
                            40: 468, 41: 470, 42: 472, 43: 473, 44: 475,
                            };
                            return values[level] ?? 476; // 45+ = 476
                        }
                    },
                    spentResource: 185,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10874/mana-burn",
                },
                {
                    id: "mana_burn_4",
                    ...abilityMasterData.vanilla.Priest.mana_burn,
                    rank: 4,
                    requiresLevel: 48,
                    description: [
                        "Drains {{min}} to {{max}} mana from a target. For each mana drained in this way, the target takes 0.5 Shadow damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            48: 576, 49: 577, 50: 579, 51: 581, 52: 583,
                            };
                            return values[level] ?? 585; // 53+ = 585
                        },
                        max: (level) => {
                            const values = {
                            48: 610, 49: 612, 50: 614, 51: 616, 52: 618,
                            };
                            return values[level] ?? 620; // 53+ = 620
                        }
                    },
                    spentResource: 225,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10875/mana-burn",
                },
                {
                    id: "mana_burn_5",
                    ...abilityMasterData.vanilla.Priest.mana_burn,
                    rank: 5,
                    requiresLevel: 56,
                    description: [
                        "Drains {{min}} to {{max}} mana from a target. For each mana drained in this way, the target takes 0.5 Shadow damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            56: 738, 57: 740, 58: 742, 59: 744,
                            };
                            return values[level] ?? 746; // 60+ = 746
                        },
                        max: (level) => {
                            const values = {
                            56: 780, 57: 783, 58: 785, 59: 787,
                            };
                            return values[level] ?? 789; // 60+ = 789
                        }
                    },
                    spentResource: 270,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10876/mana-burn",
                },
                {
                    id: "power_word_fortitude_1",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Power infuses the target, increasing their Stamina by 3 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 3.",
                    ],
                    spentResource: 60,
                    trainingCost: 10,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1243/power-word-fortitude",
                },
                {
                    id: "power_word_fortitude_2",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 2,
                    requiresLevel: 12,
                    description: [
                        "Power infuses the target, increasing their Stamina by 8 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 8.",
                    ],
                    spentResource: 155,
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1244/power-word-fortitude",
                },
                {
                    id: "power_word_fortitude_3",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 3,
                    requiresLevel: 24,
                    description: [
                        "Power infuses the target, increasing their Stamina by 20 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 20.",
                    ],
                    spentResource: 400,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1245/power-word-fortitude",
                },
                {
                    id: "power_word_fortitude_4",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 4,
                    requiresLevel: 36,
                    description: [
                        "Power infuses the target, increasing their Stamina by 32 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 32.",
                    ],
                    spentResource: 745,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2791/power-word-fortitude",
                },
                {
                    id: "power_word_fortitude_5",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 5,
                    requiresLevel: 48,
                    description: [
                        "Power infuses the target, increasing their Stamina by 43 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 43.",
                    ],
                    spentResource: 1170,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10937/power-word-fortitude",
                },
                {
                    id: "power_word_fortitude_6",
                    ...abilityMasterData.vanilla.Priest.power_word_fortitude,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Power infuses the target, increasing their Stamina by 54 for 30 min.",
                    ],
                    buffText: [
                        "Increases Stamina by 54.",
                    ],
                    spentResource: 1695,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10938/power-word-fortitude",
                },
                {
                    id: "power_word_shield_1",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 1,
                    requiresLevel: 6,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            6: 44, 7: 45, 8: 46, 9: 47,
                            };
                            return values[level] ?? 48; // 10+ = 48
                        }
                    },
                    spentResource: 45,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17/power-word-shield",
                },
                {
                    id: "power_word_shield_2",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 2,
                    requiresLevel: 12,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            12: 88, 13: 90, 14: 91, 15: 92, 16: 93,
                            };
                            return values[level] ?? 94; // 17+ = 94
                        }
                    },
                    spentResource: 80,
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=592/power-word-shield",
                },
                {
                    id: "power_word_shield_3",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 3,
                    requiresLevel: 18,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            18: 158, 19: 160, 20: 162, 21: 163, 22: 165,
                            };
                            return values[level] ?? 166; // 23+ = 166
                        }
                    },
                    spentResource: 130,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=600/power-word-shield",
                },
                {
                    id: "power_word_shield_4",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 4,
                    requiresLevel: 24,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            24: 234, 25: 236, 26: 238, 27: 240, 28: 242,
                            };
                            return values[level] ?? 244; // 29+ = 244
                        }
                    },
                    spentResource: 175,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=3747/power-word-shield",
                },
                {
                    id: "power_word_shield_5",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 5,
                    requiresLevel: 30,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            30: 301, 31: 304, 32: 306, 33: 308, 34: 311,
                            };
                            return values[level] ?? 313; // 35+ = 313
                        }
                    },
                    spentResource: 210,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6065/power-word-shield",
                },
                {
                    id: "power_word_shield_6",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 6,
                    requiresLevel: 36,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            36: 381, 37: 384, 38: 387, 39: 389, 40: 392,
                            };
                            return values[level] ?? 394; // 41+ = 394
                        }
                    },
                    spentResource: 250,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6066/power-word-shield",
                },
                {
                    id: "power_word_shield_7",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 7,
                    requiresLevel: 42,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            42: 484, 43: 487, 44: 490, 45: 493, 46: 496,
                            };
                            return values[level] ?? 499; // 47+ = 499
                        }
                    },
                    spentResource: 300,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10898/power-word-shield",
                },
                {
                    id: "power_word_shield_8",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 8,
                    requiresLevel: 48,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            48: 605, 49: 609, 50: 612, 51: 616, 52: 619,
                            };
                            return values[level] ?? 622; // 53+ = 622
                        }
                    },
                    spentResource: 355,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10899/power-word-shield",
                },
                {
                    id: "power_word_shield_9",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 9,
                    requiresLevel: 54,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing {{value}} damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    scaling: {
                        value: (level) => {
                            const values = {
                            54: 763, 55: 767, 56: 771, 57: 775, 58: 779,
                            };
                            return values[level] ?? 783; // 59+ = 783
                        }
                    },
                    spentResource: 425,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10900/power-word-shield",
                },
                {
                    id: "power_word_shield_10",
                    ...abilityMasterData.vanilla.Priest.power_word_shield,
                    rank: 10,
                    requiresLevel: 60,
                    description: [
                        "Draws on the soul of the party member to shield them, absorbing 942 damage.  Lasts 30 sec.  While the shield holds, spellcasting will not be interrupted by damage.  Once shielded, the target cannot be shielded again for 15 sec.",
                    ],
                    buffText: [
                        "Absorbs damage.",
                    ],
                    spentResource: 500,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10901/power-word-shield",
                },
                {
                    id: "prayer_of_fortitude_1",
                    ...abilityMasterData.vanilla.Priest.prayer_of_fortitude,
                    rank: 1,
                    requiresLevel: 48,
                    description: [
                        "Power infuses the target's party, increasing their Stamina by 43 for 1 hour.",
                    ],
                    buffText: [
                        "Increases Stamina by 43.",
                    ],
                    spentResource: 2600,
                    reagents: "Holy Candle",
                    taughtBy: "Codex: Prayer of Fortitude",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=21562/prayer-of-fortitude",
                },
                {
                    id: "prayer_of_fortitude_2",
                    ...abilityMasterData.vanilla.Priest.prayer_of_fortitude,
                    rank: 2,
                    requiresLevel: 60,
                    description: [
                        "Power infuses the target's party, increasing their Stamina by 54 for 1 hour.",
                    ],
                    buffText: [
                        "Increases Stamina by 54.",
                    ],
                    spentResource: 3400,
                    reagents: "Sacred Candle",
                    taughtBy: "Codex: Prayer of Fortitude II",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=21564/prayer-of-fortitude",
                },
                {
                    id: "prayer_of_spirit_1",
                    ...abilityMasterData.vanilla.Priest.prayer_of_spirit,
                    rank: 1,
                    requiresLevel: 60,
                    description: [
                        "Power infuses the target's party, increasing their Spirit by 40 for 1 hour.",
                    ],
                    buffText: [
                        "Increases Spirit by 40.",
                    ],
                    spentResource: 1940,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=27681/prayer-of-spirit",
                },
                {
                    id: "shackle_undead_1",
                    ...abilityMasterData.vanilla.Priest.shackle_undead,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Shackles the target undead enemy for up to 30 sec.  The shackled unit is unable to move, attack or cast spells.  Any damage caused will release the target.  Only one target can be shackled at a time.",
                    ],
                    debuffText: [
                        "Shackled.",
                    ],
                    spentResource: 90,
                    duration: 30,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9484/shackle-undead",
                },
                {
                    id: "shackle_undead_2",
                    ...abilityMasterData.vanilla.Priest.shackle_undead,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "Shackles the target undead enemy for up to 40 sec.  The shackled unit is unable to move, attack or cast spells.  Any damage caused will release the target.  Only one target can be shackled at a time.",
                    ],
                    debuffText: [
                        "Shackled.",
                    ],
                    spentResource: 120,
                    duration: 40,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9485/shackle-undead",
                },
                {
                    id: "shackle_undead_3",
                    ...abilityMasterData.vanilla.Priest.shackle_undead,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Shackles the target undead enemy for up to 50 sec.  The shackled unit is unable to move, attack or cast spells.  Any damage caused will release the target.  Only one target can be shackled at a time.",
                    ],
                    debuffText: [
                        "Shackled.",
                    ],
                    spentResource: 150,
                    duration: 50,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10955/shackle-undead",
                },
                {
                    id: "starshards_1",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 84 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "84 Arcane damage over 6 sec.",
                    ],
                    spentResource: 50,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10797/starshards",
                },
                {
                    id: "starshards_2",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 162 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "162 Arcane damage over 6 sec.",
                    ],
                    spentResource: 85,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19296/starshards",
                },
                {
                    id: "starshards_3",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 3,
                    requiresLevel: 26,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 288 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "288 Arcane damage over 6 sec.",
                    ],
                    spentResource: 140,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19299/starshards",
                },
                {
                    id: "starshards_4",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 4,
                    requiresLevel: 34,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 414 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "414 Arcane damage over 6 sec.",
                    ],
                    spentResource: 190,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19302/starshards",
                },
                {
                    id: "starshards_5",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 5,
                    requiresLevel: 42,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 570 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "570 Arcane damage over 6 sec.",
                    ],
                    spentResource: 245,
                    trainingCost: 1100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19303/starshards",
                },
                {
                    id: "starshards_6",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 756 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "756 Arcane damage over 6 sec.",
                    ],
                    spentResource: 300,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19304/starshards",
                },
                {
                    id: "starshards_7",
                    ...abilityMasterData.vanilla.Priest.starshards,
                    rank: 7,
                    requiresLevel: 58,
                    description: [
                        "Rains starshards down on the enemy target's head, causing 936 Arcane damage over 6 sec.",
                    ],
                    debuffText: [
                        "936 Arcane damage over 6 sec.",
                    ],
                    spentResource: 350,
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19305/starshards",
                },
            ],
            // priest - vanilla
            Holy: [
                {
                    id: "abolish_disease",
                    ...abilityMasterData.vanilla.Priest.abolish_disease,
                    rank: null,
                    requiresLevel: 32,
                    description: [
                        "Attempts to cure 1 disease effect on the target, and 1 more disease effect every 5 seconds for 20 sec.",
                    ],
                    buffText: [
                        "Attempts to dispel 1 disease every 5 seconds.",
                    ],
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=552/abolish-disease",
                },
                {
                    id: "cure_disease",
                    ...abilityMasterData.vanilla.Priest.cure_disease,
                    rank: null,
                    requiresLevel: 14,
                    description: [
                        "Removes 1 disease from the friendly target.",
                    ],
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=528/cure-disease",
                },
                {
                    id: "desperate_prayer_1",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            10: 134, 11: 136, 12: 138, 13: 141, 14: 143, 15: 146
                            };
                            return values[level] ?? 148; // 16+ = 148
                        },
                        max: (level) => {
                            const values = {
                            10: 170, 11: 173, 12: 175, 13: 178, 14: 180, 15: 182
                            };
                            return values[level] ?? 185; // 16+ = 185
                        }
                    },
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=13908/desperate-prayer",
                },
                {
                    id: "desperate_prayer_2",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            18: 263, 19: 266, 20: 269, 21: 273, 22: 276, 23: 280
                            };
                            return values[level] ?? 283; // 24+ = 283
                        },
                        max: (level) => {
                            const values = {
                            18: 325, 19: 329, 20: 332, 21: 336, 22: 339, 23: 342
                            };
                            return values[level] ?? 346; // 24+ = 346
                        }
                    },
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19236/desperate-prayer",
                },
                {
                    id: "desperate_prayer_3",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 3,
                    requiresLevel: 26,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            26: 447, 27: 451, 28: 456, 29: 460, 30: 465, 31: 469
                            };
                            return values[level] ?? 570; // 32+ = 474
                        },
                        max: (level) => {
                            const values = {
                            26: 543, 27: 548, 28: 552, 29: 557, 30: 561, 31: 566
                            };
                            return values[level] ?? 570; // 32+ = 570
                        }
                    },
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19238/desperate-prayer",
                },
                {
                    id: "desperate_prayer_4",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 4,
                    requiresLevel: 34,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 588, 35: 593, 36: 598, 37: 603, 38: 609, 39: 614
                            };
                            return values[level] ?? 619; // 40+ = 619
                        },
                        max: (level) => {
                            const values = {
                            34: 708, 35: 714, 36: 719, 37: 724, 38: 730, 39: 735
                            };
                            return values[level] ?? 740; // 40+ = 740
                        }
                    },
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19240/desperate-prayer",
                },
                {
                    id: "desperate_prayer_5",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 5,
                    requiresLevel: 42,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            42: 834, 43: 840, 44: 846, 45: 853, 46: 859, 47: 866
                            };
                            return values[level] ?? 872; // 48+ = 872
                        },
                        max: (level) => {
                            const values = {
                            42: 994, 43: 1001, 44: 1007, 45: 1014, 46: 1020, 47: 1026
                            };
                            return values[level] ?? 1033; // 48+ = 1033
                        }
                    },
                    trainingCost: 1100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19241/desperate-prayer",
                },
                {
                    id: "desperate_prayer_6",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            50: 1101, 51: 1108, 52: 1115, 53: 1123, 54: 1130, 55: 1138
                            };
                            return values[level] ?? 1145; // 56+ = 1145
                        },
                        max: (level) => {
                            const values = {
                            50: 1305, 51: 1313, 52: 1320, 53: 1328, 54: 1335, 55: 1342
                            };
                            return values[level] ?? 1350; // 56+ = 1350
                        }
                    },
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19242/desperate-prayer",
                },
                {
                    id: "desperate_prayer_7",
                    ...abilityMasterData.vanilla.Priest.desperate_prayer,
                    rank: 7,
                    requiresLevel: 58,
                    description: [
                        "Instantly heals the caster for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            58: 1324, 59: 1332
                            };
                            return values[level] ?? 1340; // 60 = 1340
                        },
                        max: (level) => {
                            const values = {
                            58: 1562, 59: 1571
                            };
                            return values[level] ?? 1579; // 60 = 1579
                        }
                    },
                    trainingCost: 2200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19243/desperate-prayer",
                },
                {
                    id: "fear_ward",
                    ...abilityMasterData.vanilla.Priest.fear_ward,
                    rank: null,
                    requiresLevel: 20,
                    description: [
                        "Wards the friendly target against Fear.  The next Fear effect used against the target will fail, using up the ward.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Warded against Fear.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6346/fear-ward",
                },
                {
                    id: "flash_heal_1",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            20: 193, 21: 194, 22: 196, 23: 198, 24: 200,
                            };
                            return values[level] ?? 202; // 25+ = 202
                        },
                        max: (level) => {
                            const values = {
                            20: 237, 21: 239, 22: 241, 23: 243, 24: 245,
                            };
                            return values[level] ?? 247; // 25+ = 247
                        }
                    },
                    spentResource: 125,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2061/flash-heal",
                },
                {
                    id: "flash_heal_2",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 2,
                    requiresLevel: 26,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            26: 258, 27: 260, 28: 262, 29: 264, 30: 266,
                            };
                            return values[level] ?? 269; // 31+ = 269
                        },
                        max: (level) => {
                            const values = {
                            26: 314, 27: 317, 28: 319, 29: 321, 30: 323,
                            };
                            return values[level] ?? 325; // 31+ = 325
                        }
                    },
                    spentResource: 155,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9472/flash-heal",
                },
                {
                    id: "flash_heal_3",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 3,
                    requiresLevel: 32,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            32: 327, 33: 329, 34: 332, 35: 334, 36: 337,
                            };
                            return values[level] ?? 339; // 37+ = 339
                        },
                        max: (level) => {
                            const values = {
                            32: 393, 33: 396, 34: 398, 35: 401, 36: 403,
                            };
                            return values[level] ?? 406; // 37+ = 406
                        }
                    },
                    spentResource: 185,
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9473/flash-heal",
                },
                {
                    id: "flash_heal_4",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 4,
                    requiresLevel: 38,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            38: 400, 39: 402, 40: 405, 41: 408, 42: 411,
                            };
                            return values[level] ?? 414; // 43+ = 414
                        },
                        max: (level) => {
                            const values = {
                            38: 478, 39: 481, 40: 484, 41: 487, 42: 490,
                            };
                            return values[level] ?? 492; // 43+ = 492
                        }
                    },
                    spentResource: 215,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9474/flash-heal",
                },
                {
                    id: "flash_heal_5",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 5,
                    requiresLevel: 44,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            44: 518, 45: 521, 46: 524, 47: 527, 48: 531,
                            };
                            return values[level] ?? 534; // 49+ = 534
                        },
                        max: (level) => {
                            const values = {
                            44: 616, 45: 620, 46: 623, 47: 626, 48: 630,
                            };
                            return values[level] ?? 633; // 49+ = 633
                        }
                    },
                    spentResource: 265,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10915/flash-heal",
                },
                {
                    id: "flash_heal_6",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 6,
                    requiresLevel: 50,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            50: 644, 51: 647, 52: 651, 53: 655, 54: 658,
                            };
                            return values[level] ?? 662; // 55+ = 662
                        },
                        max: (level) => {
                            const values = {
                            50: 764, 51: 768, 52: 772, 53: 776, 54: 779,
                            };
                            return values[level] ?? 783; // 55+ = 783
                        }
                    },
                    spentResource: 315,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10916/flash-heal",
                },
                {
                    id: "flash_heal_7",
                    ...abilityMasterData.vanilla.Priest.flash_heal,
                    rank: 7,
                    requiresLevel: 56,
                    description: [
                        "Heals a friendly target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            56: 812, 57: 816, 58: 820, 59: 824, 60: 828,
                            };
                            return values[level] ?? 828;
                        },
                        max: (level) => {
                            const values = {
                            56: 958, 57: 963, 58: 967, 59: 971, 60: 975,
                            };
                            return values[level] ?? 975;
                        }
                    },
                    spentResource: 380,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10917/flash-heal",
                },
                {
                    id: "greater_heal_1",
                    ...abilityMasterData.vanilla.Priest.greater_heal,
                    rank: 1,
                    requiresLevel: 40,
                    description: [
                        "A slow casting spell that heals a single target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            40: 899, 41: 904, 42: 909, 43: 914, 44: 919,
                            };
                            return values[level] ?? 924; // 45+ = 924
                        },
                        max: (level) => {
                            const values = {
                            40: 1013, 41: 1019, 42: 1024, 43: 1029, 44: 1034,
                            };
                            return values[level] ?? 1039; // 45+ = 1039
                        }
                    },
                    spentResource: 370,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2060/greater-heal",
                },
                {
                    id: "greater_heal_2",
                    ...abilityMasterData.vanilla.Priest.greater_heal,
                    rank: 2,
                    requiresLevel: 46,
                    description: [
                        "A slow casting spell that heals a single target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            46: 1149, 47: 1154, 48: 1160, 49: 1166, 50: 1172,
                            };
                            return values[level] ?? 1178; // 51+ = 1178
                        },
                        max: (level) => {
                            const values = {
                            46: 1289, 47: 1295, 48: 1301, 49: 1307, 50: 1313,
                            };
                            return values[level] ?? 1318; // 51+ = 1318
                        }
                    },
                    spentResource: 455,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10963/greater-heal",
                },
                {
                    id: "greater_heal_3",
                    ...abilityMasterData.vanilla.Priest.greater_heal,
                    rank: 3,
                    requiresLevel: 52,
                    description: [
                        "A slow casting spell that heals a single target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            52: 1437, 53: 1443, 54: 1450, 55: 1456, 56: 1463,
                            };
                            return values[level] ?? 1470; // 57+ = 1470
                        },
                        max: (level) => {
                            const values = {
                            52: 1609, 53: 1616, 54: 1623, 55: 1629, 56: 1636,
                            };
                            return values[level] ?? 1642; // 57+ = 1642
                        }
                    },
                    spentResource: 545,
                    trainingCost: 38000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10964/greater-heal",
                },
                {
                    id: "greater_heal_4",
                    ...abilityMasterData.vanilla.Priest.greater_heal,
                    rank: 4,
                    requiresLevel: 58,
                    description: [
                        "A slow casting spell that heals a single target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            58: 1798, 59: 1805, 60: 1813,
                            };
                            return values[level] ?? 1813;
                        },
                        max: (level) => {
                            const values = {
                            58: 2006, 59: 2014, 60: 2021,
                            };
                            return values[level] ?? 2021;
                        }
                    },
                    spentResource: 655,
                    trainingCost: 44000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10965/greater-heal",
                },
                {
                    id: "greater_heal_5",
                    ...abilityMasterData.vanilla.Priest.greater_heal,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "A slow casting spell that heals a single target for 1966 to 2194.",
                    ],
                    spentResource: 710,
                    taughtBy: "Codex of Greater Heal V",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25314/greater-heal",
                },
                {
                    id: "heal_1",
                    ...abilityMasterData.vanilla.Priest.heal,
                    rank: 1,
                    requiresLevel: 16,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            16: 295, 17: 297, 18: 299, 19: 302, 20: 304,
                            };
                            return values[level] ?? 307; // 21+ = 307
                        },
                        max: (level) => {
                            const values = {
                            16: 341, 17: 344, 18: 346, 19: 349, 20: 351,
                            };
                            return values[level] ?? 353; // 21+ = 353
                        }
                    },
                    spentResource: 155,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2054/heal",
                },
                {
                    id: "heal_2",
                    ...abilityMasterData.vanilla.Priest.heal,
                    rank: 2,
                    requiresLevel: 22,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            22: 429, 23: 432, 24: 435, 25: 438, 26: 441,
                            };
                            return values[level] ?? 445; // 27+ = 445
                        },
                        max: (level) => {
                            const values = {
                            22: 491, 23: 495, 24: 498, 25: 501, 26: 504,
                            };
                            return values[level] ?? 507; // 27+ = 507
                        }
                    },
                    spentResource: 205,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2055/heal",
                },
                {
                    id: "heal_3",
                    ...abilityMasterData.vanilla.Priest.heal,
                    rank: 3,
                    requiresLevel: 28,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            28: 566, 29: 570, 30: 574, 31: 578, 32: 582,
                            };
                            return values[level] ?? 586; // 33+ = 586
                        },
                        max: (level) => {
                            const values = {
                            28: 642, 29: 646, 30: 650, 31: 654, 32: 658,
                            };
                            return values[level] ?? 662; // 33+ = 662
                        }
                    },
                    spentResource: 255,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6063/heal",
                },
                {
                    id: "heal_4",
                    ...abilityMasterData.vanilla.Priest.heal,
                    rank: 4,
                    requiresLevel: 34,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 712, 35: 716, 36: 721, 37: 725, 38: 730,
                            };
                            return values[level] ?? 734; // 39+ = 734
                        },
                        max: (level) => {
                            const values = {
                            34: 804, 35: 809, 36: 813, 37: 818, 38: 822,
                            };
                            return values[level] ?? 827; // 39+ = 827
                        }
                    },
                    spentResource: 305,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6064/heal",
                },
                {
                    id: "holy_fire_1",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 30 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "6 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            20: 78, 21: 79, 22: 81, 23: 82,
                            };
                            return values[level] ?? 84; // 24+ = 84
                        },
                        max: (level) => {
                            const values = {
                            20: 98, 21: 100, 22: 101, 23: 103,
                            };
                            return values[level] ?? 104; // 24+ = 104
                        }
                    },
                    spentResource: 85,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=14914/holy-fire",
                },
                {
                    id: "holy_fire_2",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 2,
                    requiresLevel: 24,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 40 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "8 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            24: 96, 25: 97, 26: 99, 27: 101, 28: 102, 29: 104,
                            };
                            return values[level] ?? 106; // 30+ = 106
                        },
                        max: (level) => {
                            const values = {
                            24: 120, 25: 122, 26: 124, 27: 126, 28: 127, 29: 129,
                            };
                            return values[level] ?? 131; // 30+ = 131
                        }
                    },
                    spentResource: 95,
                    trainingCost: 5000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15262/holy-fire",
                },
                {
                    id: "holy_fire_3",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 55 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "11 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            30: 132, 31: 134, 32: 136, 33: 138, 34: 140, 35: 142,
                            };
                            return values[level] ?? 144; // 36+ = 144
                        },
                        max: (level) => {
                            const values = {
                            30: 166, 31: 168, 32: 170, 33: 172, 34: 174, 35: 176,
                            };
                            return values[level] ?? 178; // 36+ = 178
                        }
                    },
                    spentResource: 125,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15263/holy-fire",
                },
                {
                    id: "holy_fire_4",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 4,
                    requiresLevel: 36,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 65 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "13 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            36: 165, 37: 167, 38: 169, 39: 171, 40: 173, 41: 176,
                            };
                            return values[level] ?? 178; // 42+ = 178
                        },
                        max: (level) => {
                            const values = {
                            36: 209, 37: 212, 38: 214, 39: 216, 40: 218, 41: 220,
                            };
                            return values[level] ?? 223; // 42+ = 223
                        }
                    },
                    spentResource: 145,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15264/holy-fire",
                },
                {
                    id: "holy_fire_5",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 5,
                    requiresLevel: 42,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 85 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "17 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            42: 204, 43: 206, 44: 209, 45: 211, 46: 214, 47: 216,
                            };
                            return values[level] ?? 219; // 48+ = 219
                        },
                        max: (level) => {
                            const values = {
                            42: 258, 43: 261, 44: 263, 45: 266, 46: 268, 47: 271,
                            };
                            return values[level] ?? 273; // 48+ = 273
                        }
                    },
                    spentResource: 170,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15265/holy-fire",
                },
                {
                    id: "holy_fire_6",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 6,
                    requiresLevel: 48,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 100 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "20 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            48: 254, 49: 256, 50: 259, 51: 262, 52: 265, 53: 268,
                            };
                            return values[level] ?? 271; // 54+ = 271
                        },
                        max: (level) => {
                            const values = {
                            48: 322, 49: 325, 50: 328, 51: 331, 52: 334, 53: 337,
                            };
                            return values[level] ?? 340; // 54+ = 340
                        }
                    },
                    spentResource: 200,
                    trainingCost: 28000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15266/holy-fire",
                },
                {
                    id: "holy_fire_7",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 7,
                    requiresLevel: 54,
                    description: [
                        "Consumes the enemy in holy flames that cause {{min}} to {{max}} Holy damage and an additional 125 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "25 Holy damage every 2 seconds.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            54: 304, 55: 307, 56: 310, 57: 313, 58: 316, 59: 320,
                            };
                            return values[level] ?? 323; // 60+ = 323
                        },
                        max: (level) => {
                            const values = {
                            54: 386, 55: 390, 56: 393, 57: 396, 58: 399, 59: 402,
                            };
                            return values[level] ?? 406; // 60+ = 406
                        }
                    },
                    spentResource: 230,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15267/holy-fire",
                },
                {
                    id: "holy_fire_8",
                    ...abilityMasterData.vanilla.Priest.holy_fire,
                    rank: 8,
                    requiresLevel: 60,
                    description: [
                        "Consumes the enemy in holy flames that cause 355 to 449 Holy damage and an additional 145 Holy damage over 10 sec.",
                    ],
                    debuffText: [
                        "29 Holy damage every 2 seconds.",
                    ],
                    spentResource: 255,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15261/holy-fire",
                },
                {
                    id: "lesser_heal_1",
                    ...abilityMasterData.vanilla.Priest.lesser_heal,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            1: 46, 2: 46,
                            };
                            return values[level] ?? 47; // 3+ = 47
                        },
                        max: (level) => {
                            const values = {
                            1: 56, 2: 57,
                            };
                            return values[level] ?? 58; // 3+ = 58
                        }
                    },
                    castTime: 1.5,
                    spentResource: 30,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2050/lesser-heal",
                },
                {
                    id: "lesser_heal_2",
                    ...abilityMasterData.vanilla.Priest.lesser_heal,
                    rank: 2,
                    requiresLevel: 4,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            4: 71, 5: 72, 6: 73, 7: 74, 8: 75,
                            };
                            return values[level] ?? 76; // 9+ = 76
                        },
                        max: (level) => {
                            const values = {
                            4: 85, 5: 87, 6: 88, 7: 89, 8: 90,
                            };
                            return values[level] ?? 91; // 9+ = 91
                        }
                    },
                    castTime: 2,
                    spentResource: 45,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2052/lesser-heal",
                },
                {
                    id: "lesser_heal_3",
                    ...abilityMasterData.vanilla.Priest.lesser_heal,
                    rank: 3,
                    requiresLevel: 10,
                    description: [
                        "Heal your target for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            10: 135, 11: 136, 12: 138, 13: 139, 14: 141,
                            };
                            return values[level] ?? 143; // 15+ = 143
                        },
                        max: (level) => {
                            const values = {
                            10: 157, 11: 159, 12: 161, 13: 162, 14: 164,
                            };
                            return values[level] ?? 165; // 15+ = 165
                        }
                    },
                    castTime: 2.5,
                    spentResource: 75,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2053/lesser-heal",
                },
                {
                    id: "prayer_of_healing_1",
                    ...abilityMasterData.vanilla.Priest.prayer_of_healing,
                    rank: 1,
                    requiresLevel: 30,
                    description: [
                        "A powerful prayer heals party members within 30 yards for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            30: 301, 31: 302, 32: 303, 33: 304, 34: 306, 35: 307, 36: 308, 37: 310, 38: 311,
                            };
                            return values[level] ?? 312; // 39+ = 312
                        },
                        max: (level) => {
                            const values = {
                            30: 321, 31: 323, 32: 324, 33: 325, 34: 327, 35: 328, 36: 329, 37: 331, 38: 332,
                            };
                            return values[level] ?? 333; // 39+ = 333
                        }
                    },
                    spentResource: 410,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=596/prayer-of-healing",
                },
                {
                    id: "prayer_of_healing_2",
                    ...abilityMasterData.vanilla.Priest.prayer_of_healing,
                    rank: 2,
                    requiresLevel: 40,
                    description: [
                        "A powerful prayer heals party members within 30 yards for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            40: 444, 41: 445, 42: 447, 43: 448, 44: 450, 45: 452, 46: 453, 47: 455, 48: 456,
                            };
                            return values[level] ?? 458; // 49+ = 458
                        },
                        max: (level) => {
                            const values = {
                            40: 472, 41: 474, 42: 476, 43: 477, 44: 479, 45: 480, 46: 482, 47: 484, 48: 485,
                            };
                            return values[level] ?? 487; // 49+ = 487
                        }
                    },
                    spentResource: 560,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=996/prayer-of-healing",
                },
                {
                    id: "prayer_of_healing_3",
                    ...abilityMasterData.vanilla.Priest.prayer_of_healing,
                    rank: 3,
                    requiresLevel: 50,
                    description: [
                        "A powerful prayer heals party members within 30 yards for {{min}} to {{max}}.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            50: 657, 51: 659, 52: 661, 53: 663, 54: 665, 55: 667, 56: 669, 57: 671, 58: 673,
                            };
                            return values[level] ?? 675; // 59+ = 675
                        },
                        max: (level) => {
                            const values = {
                            50: 695, 51: 697, 52: 699, 53: 701, 54: 703, 55: 705, 56: 707, 57: 709, 58: 711,
                            };
                            return values[level] ?? 713; // 59+ = 713
                        }
                    },
                    spentResource: 770,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10960/prayer-of-healing",
                },
                {
                    id: "prayer_of_healing_4",
                    ...abilityMasterData.vanilla.Priest.prayer_of_healing,
                    rank: 4,
                    requiresLevel: 60,
                    description: [
                        "A powerful prayer heals party members within 30 yards for 939 to 991.",
                    ],
                    spentResource: 1030,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10961/prayer-of-healing",
                },
                {
                    id: "prayer_of_healing_5",
                    ...abilityMasterData.vanilla.Priest.prayer_of_healing,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "A powerful prayer heals party members within 30 yards for 1041 to 1099.",
                    ],
                    spentResource: 1070,
                    taughtBy: "Codex of Prayer of Healing V",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25316/prayer-of-healing",
                },
                {
                    id: "renew_1",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 1,
                    requiresLevel: 8,
                    description: [
                        "Heals the target of 45 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 9 damage every 3 seconds.",
                    ],
                    spentResource: 30,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=139/renew",
                },
                {
                    id: "renew_2",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 2,
                    requiresLevel: 14,
                    description: [
                        "Heals the target of 100 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 20 damage every 3 seconds.",
                    ],
                    spentResource: 65,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6074/renew",
                },
                {
                    id: "renew_3",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 3,
                    requiresLevel: 20,
                    description: [
                        "Heals the target of 175 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 35 damage every 3 seconds.",
                    ],
                    spentResource: 105,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6075/renew",
                },
                {
                    id: "renew_4",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 4,
                    requiresLevel: 26,
                    description: [
                        "Heals the target of 245 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 49 damage every 3 seconds.",
                    ],
                    spentResource: 140,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6076/renew",
                },
                {
                    id: "renew_5",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 5,
                    requiresLevel: 32,
                    description: [
                        "Heals the target of 315 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 63 damage every 3 seconds.",
                    ],
                    spentResource: 170,
                    trainingCost: 11000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6077/renew",
                },
                {
                    id: "renew_6",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 6,
                    requiresLevel: 38,
                    description: [
                        "Heals the target of 400 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 80 damage every 3 seconds.",
                    ],
                    spentResource: 205,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6078/renew",
                },
                {
                    id: "renew_7",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 7,
                    requiresLevel: 44,
                    description: [
                        "Heals the target of 510 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 102 damage every 3 seconds.",
                    ],
                    spentResource: 250,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10927/renew",
                },
                {
                    id: "renew_8",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 8,
                    requiresLevel: 50,
                    description: [
                        "Heals the target of 650 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 130 damage every 3 seconds.",
                    ],
                    spentResource: 305,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10928/renew",
                },
                {
                    id: "renew_9",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 9,
                    requiresLevel: 56,
                    description: [
                        "Heals the target of 810 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 162 damage every 3 seconds.",
                    ],
                    spentResource: 365,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10929/renew",
                },
                {
                    id: "renew_10",
                    ...abilityMasterData.vanilla.Priest.renew,
                    rank: 10,
                    requiresLevel: 60,
                    description: [
                        "Heals the target of 970 damage over 15 sec.",
                    ],
                    buffText: [
                        "Healing 194 damage every 3 seconds.",
                    ],
                    spentResource: 410,
                    taughtBy: "Codex of Renew X",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=25315/renew",
                },
                {
                    id: "resurrection_1",
                    ...abilityMasterData.vanilla.Priest.resurrection,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Brings a dead player back to life with 70 health and 135 mana.  Cannot be cast when in combat.",
                    ],
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2006/resurrection",
                },
                {
                    id: "resurrection_2",
                    ...abilityMasterData.vanilla.Priest.resurrection,
                    rank: 2,
                    requiresLevel: 22,
                    description: [
                        "Brings a dead player back to life with 160 health and 300 mana.  Cannot be cast when in combat.",
                    ],
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2010/resurrection",
                },
                {
                    id: "resurrection_3",
                    ...abilityMasterData.vanilla.Priest.resurrection,
                    rank: 3,
                    requiresLevel: 34,
                    description: [
                        "Brings a dead player back to life with 300 health and 520 mana.  Cannot be cast when in combat.",
                    ],
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10880/resurrection",
                },
                {
                    id: "resurrection_4",
                    ...abilityMasterData.vanilla.Priest.resurrection,
                    rank: 4,
                    requiresLevel: 46,
                    description: [
                        "Brings a dead player back to life with 500 health and 750 mana.  Cannot be cast when in combat.",
                    ],
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10881/resurrection",
                },
                {
                    id: "resurrection_5",
                    ...abilityMasterData.vanilla.Priest.resurrection,
                    rank: 5,
                    requiresLevel: 58,
                    description: [
                        "Brings a dead player back to life with 750 health and 1000 mana.  Cannot be cast when in combat.",
                    ],
                    trainingCost: 44000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20770/resurrection",
                },
                {
                    id: "smite_1",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 1,
                    requiresLevel: 1,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            1: 13, 2: 13, 3: 14, 4: 14, 5: 15,
                            };
                            return values[level] ?? 15; // 6+ = 15
                        },
                        max: (level) => {
                            const values = {
                            1: 17, 2: 18, 3: 18, 4: 19, 5: 19,
                            };
                            return values[level] ?? 20; // 6+ = 20
                        }
                    },
                    castTime: 1.5,
                    spentResource: 20,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=585/smite",
                },
                {
                    id: "smite_2",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 2,
                    requiresLevel: 6,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            6: 25, 7: 25, 8: 26, 9: 26, 10: 27,
                            };
                            return values[level] ?? 28; // 11+ = 28
                        },
                        max: (level) => {
                            const values = {
                            6: 31, 7: 32, 8: 33, 9: 33, 10: 34,
                            };
                            return values[level] ?? 34; // 11+ = 34
                        }
                    },
                    castTime: 2,
                    spentResource: 30,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=591/smite",
                },
                {
                    id: "smite_3",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 3,
                    requiresLevel: 14,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            14: 54, 15: 54, 16: 55, 17: 56, 18: 57,
                            };
                            return values[level] ?? 58; // 19+ = 58
                        },
                        max: (level) => {
                            const values = {
                            14: 62, 15: 63, 16: 64, 17: 65, 18: 66,
                            };
                            return values[level] ?? 67; // 19+ = 67
                        }
                    },
                    castTime: 2.5,
                    spentResource: 60,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=598/smite",
                },
                {
                    id: "smite_4",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 4,
                    requiresLevel: 22,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            22: 91, 23: 92, 24: 93, 25: 94, 26: 96,
                            };
                            return values[level] ?? 97; // 27+ = 97
                        },
                        max: (level) => {
                            const values = {
                            22: 105, 23: 107, 24: 108, 25: 109, 26: 111,
                            };
                            return values[level] ?? 112; // 27+ = 112
                        }
                    },
                    castTime: 2.5,
                    spentResource: 95,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=984/smite",
                },
                {
                    id: "smite_5",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 5,
                    requiresLevel: 30,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            30: 150, 31: 151, 32: 153, 33: 154, 34: 156,
                            };
                            return values[level] ?? 158; // 35+ = 158
                        },
                        max: (level) => {
                            const values = {
                            30: 170, 31: 172, 32: 174, 33: 175, 34: 177,
                            };
                            return values[level] ?? 178; // 35+ = 178
                        }
                    },
                    castTime: 2.5,
                    spentResource: 140,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1004/smite",
                },
                {
                    id: "smite_6",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 6,
                    requiresLevel: 38,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            38: 212, 39: 214, 40: 216, 41: 218, 42: 220,
                            };
                            return values[level] ?? 222; // 43+ = 222
                        },
                        max: (level) => {
                            const values = {
                            38: 240, 39: 242, 40: 244, 41: 246, 42: 248,
                            };
                            return values[level] ?? 250; // 43+ = 250
                        }
                    },
                    castTime: 2.5,
                    spentResource: 185,
                    trainingCost: 16000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=6060/smite",
                },
                {
                    id: "smite_7",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 7,
                    requiresLevel: 46,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            46: 287, 47: 289, 48: 291, 49: 293, 50: 296,
                            };
                            return values[level] ?? 298; // 51+ = 298
                        },
                        max: (level) => {
                            const values = {
                            46: 323, 47: 326, 48: 328, 49: 330, 50: 333,
                            };
                            return values[level] ?? 335; // 51+ = 335
                        }
                    },
                    castTime: 2.5,
                    spentResource: 230,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10933/smite",
                },
                {
                    id: "smite_8",
                    ...abilityMasterData.vanilla.Priest.smite,
                    rank: 8,
                    requiresLevel: 54,
                    description: [
                        "Smite an enemy for {{min}} to {{max}} Holy damage.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            54: 371, 55: 373, 56: 376, 57: 379, 58: 381,
                            };
                            return values[level] ?? 384; // 59+ = 384
                        },
                        max: (level) => {
                            const values = {
                            54: 415, 55: 418, 56: 421, 57: 424, 58: 426,
                            };
                            return values[level] ?? 429; // 59+ = 429
                        }
                    },
                    castTime: 2.5,
                    spentResource: 280,
                    trainingCost: 40000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10934/smite",
                },
            ],
            // priest - vanilla
            Shadow: [
                {
                    id: "devouring_plague_1",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Afflicts the target with a disease that causes 152 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 19 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 215,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2944/devouring-plague",
                },
                {
                    id: "devouring_plague_2",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "Afflicts the target with a disease that causes 272 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 34 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 350,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19276/devouring-plague",
                },
                {
                    id: "devouring_plague_3",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "Afflicts the target with a disease that causes 400 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 50 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 495,
                    trainingCost: 700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19277/devouring-plague",
                },
                {
                    id: "devouring_plague_4",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "Afflicts the target with a disease that causes 544 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 68 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 645,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19278/devouring-plague",
                },
                {
                    id: "devouring_plague_5",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "Afflicts the target with a disease that causes 712 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 89 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 810,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19279/devouring-plague",
                },
                {
                    id: "devouring_plague_6",
                    ...abilityMasterData.vanilla.Priest.devouring_plague,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Afflicts the target with a disease that causes 904 Shadow damage over 24 sec.  Damage caused by the Devouring Plague heals the caster.",
                    ],
                    debuffText: [
                        "Causes 113 damage every 3 seconds, healing the caster.",
                    ],
                    spentResource: 985,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19280/devouring-plague",
                },
                {
                    id: "fade_1",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 1,
                    requiresLevel: 8,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 40,
                    trainingCost: 200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=586/fade",
                },
                {
                    id: "fade_2",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.  More effective than Fade (rank 1).",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 75,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9578/fade",
                },
                {
                    id: "fade_3",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.  More effective than Fade (rank 2).",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 125,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9579/fade",
                },
                {
                    id: "fade_4",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 4,
                    requiresLevel: 40,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.  More effective than Fade (rank 3).",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 175,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9592/fade",
                },
                {
                    id: "fade_5",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.  More effective than Fade (rank 4).",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 225,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10941/fade",
                },
                {
                    id: "fade_6",
                    ...abilityMasterData.vanilla.Priest.fade,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Fade out, discouraging enemies from attacking you for 10 sec.  More effective than Fade (rank 5).",
                    ],
                    buffText: [
                        "Reduced threat level.",
                    ],
                    spentResource: 275,
                    trainingCost: 46000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10942/fade",
                },
                {
                    id: "hex_of_weakness_1",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 2 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 2 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 35,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=9035/hex-of-weakness",
                },
                {
                    id: "hex_of_weakness_2",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 4 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 4 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 55,
                    trainingCost: 150,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19281/hex-of-weakness",
                },
                {
                    id: "hex_of_weakness_3",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 7 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 7 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 90,
                    trainingCost: 500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19282/hex-of-weakness",
                },
                {
                    id: "hex_of_weakness_4",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 4,
                    requiresLevel: 40,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 11 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 11 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 130,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19283/hex-of-weakness",
                },
                {
                    id: "hex_of_weakness_5",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 15 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 15 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 180,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19284/hex-of-weakness",
                },
                {
                    id: "hex_of_weakness_6",
                    ...abilityMasterData.vanilla.Priest.hex_of_weakness,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Weakens the target enemy, reducing damage caused by 20 and reducing the effectiveness of any healing by 20%.  Lasts 2 min.",
                    ],
                    debuffText: [
                        "Physical damage done reduced by 20 and healing effectiveness reduced by 20%.",
                    ],
                    spentResource: 240,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19285/hex-of-weakness",
                },
                {
                    id: "mind_blast_1",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            10: 39, 11: 39, 12: 40, 13: 40, 14: 41,
                            };
                            return values[level] ?? 42; // 15+ = 42
                        },
                        max: (level) => {
                            const values = {
                            10: 43, 11: 44, 12: 45, 13: 45, 14: 46,
                            };
                            return values[level] ?? 46; // 15+ = 46
                        }
                    },
                    spentResource: 50,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8092/mind-blast",
                },
                {
                    id: "mind_blast_2",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 2,
                    requiresLevel: 16,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            16: 72, 17: 72, 18: 73, 19: 74, 20: 75,
                            };
                            return values[level] ?? 76; // 21+ = 76
                        },
                        max: (level) => {
                            const values = {
                            16: 78, 17: 79, 18: 80, 19: 81, 20: 82,
                            };
                            return values[level] ?? 83; // 21+ = 83
                        }
                    },
                    spentResource: 80,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8102/mind-blast",
                },
                {
                    id: "mind_blast_3",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 3,
                    requiresLevel: 22,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            22: 112, 23: 113, 24: 114, 25: 115, 26: 116,
                            };
                            return values[level] ?? 117; // 27+ = 117
                        },
                        max: (level) => {
                            const values = {
                            22: 120, 23: 122, 24: 123, 25: 124, 26: 125,
                            };
                            return values[level] ?? 126; // 27+ = 126
                        }
                    },
                    spentResource: 110,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8103/mind-blast",
                },
                {
                    id: "mind_blast_4",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 4,
                    requiresLevel: 28,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            28: 167, 29: 168, 30: 169, 31: 171, 32: 172,
                            };
                            return values[level] ?? 174; // 33+ = 174
                        },
                        max: (level) => {
                            const values = {
                            28: 177, 29: 179, 30: 180, 31: 182, 32: 183,
                            };
                            return values[level] ?? 184; // 33+ = 184
                        }
                    },
                    spentResource: 150,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8104/mind-blast",
                },
                {
                    id: "mind_blast_5",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 5,
                    requiresLevel: 34,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            34: 217, 35: 218, 36: 220, 37: 221, 38: 223,
                            };
                            return values[level] ?? 225; // 39+ = 225
                        },
                        max: (level) => {
                            const values = {
                            34: 231, 35: 233, 36: 235, 37: 236, 38: 238,
                            };
                            return values[level] ?? 239; // 39+ = 239
                        }
                    },
                    spentResource: 185,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8105/mind-blast",
                },
                {
                    id: "mind_blast_6",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 6,
                    requiresLevel: 40,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            40: 279, 41: 280, 42: 282, 43: 284, 44: 286,
                            };
                            return values[level] ?? 288; // 45+ = 288
                        },
                        max: (level) => {
                            const values = {
                            40: 297, 41: 299, 42: 301, 43: 303, 44: 305,
                            };
                            return values[level] ?? 307; // 45+ = 307
                        }
                    },
                    spentResource: 225,
                    trainingCost: 18000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8106/mind-blast",
                },
                {
                    id: "mind_blast_7",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 7,
                    requiresLevel: 46,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            46: 346, 47: 348, 48: 350, 49: 352, 50: 354,
                            };
                            return values[level] ?? 356; // 51+ = 356
                        },
                        max: (level) => {
                            const values = {
                            46: 366, 47: 369, 48: 371, 49: 373, 50: 375,
                            };
                            return values[level] ?? 377; // 51+ = 377
                        }
                    },
                    spentResource: 265,
                    trainingCost: 26000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10945/mind-blast",
                },
                {
                    id: "mind_blast_8",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 8,
                    requiresLevel: 52,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            52: 425, 53: 427, 54: 429, 55: 432, 56: 434,
                            };
                            return values[level] ?? 437; // 57+ = 437
                        },
                        max: (level) => {
                            const values = {
                            52: 449, 53: 452, 54: 454, 55: 457, 56: 459,
                            };
                            return values[level] ?? 461; // 57+ = 461
                        }
                    },
                    spentResource: 310,
                    trainingCost: 38000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10946/mind-blast",
                },
                {
                    id: "mind_blast_9",
                    ...abilityMasterData.vanilla.Priest.mind_blast,
                    rank: 9,
                    requiresLevel: 58,
                    description: [
                        "Blasts the target for {{min}} to {{max}} Shadow damage, but causes a high amount of threat.",
                    ],
                    scaling: {
                        min: (level) => {
                            const values = {
                            58: 503, 59: 505,
                            };
                            return values[level] ?? 508; // 60+ = 508
                        },
                        max: (level) => {
                            const values = {
                            58: 531, 59: 534,
                            };
                            return values[level] ?? 537; // 60+ = 537
                        }
                    },
                    spentResource: 350,
                    trainingCost: 44000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10947/mind-blast",
                },
                {
                    id: "mind_control_1",
                    ...abilityMasterData.vanilla.Priest.mind_control,
                    rank: 1,
                    requiresLevel: 30,
                    description: [
                        "Controls a humanoid mind up to level {{lvl}}, but increases the time between its attacks by 25%.  Lasts up to 1 min.",
                    ],
                    debuffText: [
                        "Charmed.  Time between attacks increased by 25%.",
                    ],
                    scaling: {
                        lvl: (level) => {
                            const values = {
                            30: 32, 31: 33, 32: 34, 33: 35, 34: 36, 35: 37, 36: 38,
                            37: 39, 38: 40, 39: 41, 40: 42, 41: 43,
                            };
                            return values[level] ?? 44; // 42+ = 44
                        },
                    },
                    spentResource: 350,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=605/mind-control",
                },
                {
                    id: "mind_control_2",
                    ...abilityMasterData.vanilla.Priest.mind_control,
                    rank: 2,
                    requiresLevel: 44,
                    description: [
                        "Controls a humanoid mind up to level {{lvl}}, but increases the time between its attacks by 25%.  Lasts up to 1 min.",
                    ],
                    debuffText: [
                        "Charmed.  Time between attacks increased by 25%.",
                    ],
                    scaling: {
                        lvl: (level) => {
                            const values = {
                            44: 47, 45: 48, 46: 49, 47: 50, 48: 51, 49: 52, 50: 53,
                            51: 54, 52: 55, 53: 56, 54: 57, 55: 58,
                            };
                            return values[level] ?? 59; // 56+ = 59
                        },
                    },
                    spentResource: 550,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10911/mind-control",
                },
                {
                    id: "mind_control_3",
                    ...abilityMasterData.vanilla.Priest.mind_control,
                    rank: 3,
                    requiresLevel: 58,
                    description: [
                        "Controls a humanoid mind up to level {{lvl}}, but increases the time between its attacks by 25%.  Lasts up to 1 min.",
                    ],
                    debuffText: [
                        "Charmed.  Time between attacks increased by 25%.",
                    ],
                    scaling: {
                        lvl: (level) => {
                            const values = {
                            58: 62, 59: 63,
                            };
                            return values[level] ?? 64; // 60+ = 64
                        },
                    },
                    spentResource: 750,
                    trainingCost: 44000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10912/mind-control",
                },
                {
                    id: "mind_soothe_1",
                    ...abilityMasterData.vanilla.Priest.mind_soothe,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Soothes the target, reducing the range at which it will attack you by 10 yards.  Only affects Humanoid targets level 40 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 50,
                    trainingCost: 3000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=453/mind-soothe",
                },
                {
                    id: "mind_soothe_2",
                    ...abilityMasterData.vanilla.Priest.mind_soothe,
                    rank: 2,
                    requiresLevel: 36,
                    description: [
                        "Soothes the target, reducing the range at which it will attack you by 10 yards.  Only affects Humanoid targets level 55 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 70,
                    trainingCost: 14000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8192/mind-soothe",
                },
                {
                    id: "mind_soothe_3",
                    ...abilityMasterData.vanilla.Priest.mind_soothe,
                    rank: 3,
                    requiresLevel: 52,
                    description: [
                        "Soothes the target, reducing the range at which it will attack you by 10 yards.  Only affects Humanoid targets level 70 or lower.  Lasts 15 sec.",
                    ],
                    debuffText: [
                        "Reduced distance at which target will attack.",
                    ],
                    spentResource: 90,
                    trainingCost: 38000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10953/mind-soothe",
                },
                {
                    id: "mind_vision_1",
                    ...abilityMasterData.vanilla.Priest.mind_vision,
                    rank: 1,
                    requiresLevel: 22,
                    description: [
                        "Allows the caster to see through the target's eyes for 1 min.",
                    ],
                    buffText: [
                        "Sight granted through target's eyes.",
                    ],
                    range: 100,
                    spentResource: 65,
                    trainingCost: 4000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2096/mind-vision",
                },
                {
                    id: "mind_vision_2",
                    ...abilityMasterData.vanilla.Priest.mind_vision,
                    rank: 2,
                    requiresLevel: 44,
                    description: [
                        "Allows the caster to see through the target's eyes for 1 min.  Will not work if the target is in another instance or on another continent.",
                    ],
                    buffText: [
                        "Sight granted through target's eyes.",
                    ],
                    range: 50000,  // "Unlimited range"
                    spentResource: 150,
                    trainingCost: 24000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10909/mind-vision",
                },
                {
                    id: "prayer_of_shadow_protection_1",
                    ...abilityMasterData.vanilla.Priest.prayer_of_shadow_protection,
                    rank: 1,
                    requiresLevel: 56,
                    description: [
                        "Power infuses the target's party, increasing their Shadow resistance by 60 for 20 min.",
                    ],
                    buffText: [
                        "Increases Shadow Resistance by 60.",
                    ],
                    spentResource: 1300,
                    taughtBy: "Codex: Prayer of Shadow Protection",
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=27683/prayer-of-shadow-protection",
                },
                {
                    id: "psychic_scream_1",
                    ...abilityMasterData.vanilla.Priest.psychic_scream,
                    rank: 1,
                    requiresLevel: 14,
                    description: [
                        "The caster lets out a psychic scream, causing 2 enemies within 8 yards to flee for 8 sec.  Damage caused may interrupt the effect.",
                    ],
                    debuffText: [
                        "Running in Fear.",
                    ],
                    spentResource: 100,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8122/psychic-scream",
                },
                {
                    id: "psychic_scream_2",
                    ...abilityMasterData.vanilla.Priest.psychic_scream,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "The caster lets out a psychic scream, causing 3 enemies within 8 yards to flee for 8 sec.  Damage caused may interrupt the effect.",
                    ],
                    debuffText: [
                        "Running in Fear.",
                    ],
                    spentResource: 140,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8124/psychic-scream",
                },
                {
                    id: "psychic_scream_3",
                    ...abilityMasterData.vanilla.Priest.psychic_scream,
                    rank: 3,
                    requiresLevel: 42,
                    description: [
                        "The caster lets out a psychic scream, causing 4 enemies within 8 yards to flee for 8 sec.  Damage caused may interrupt the effect.",
                    ],
                    debuffText: [
                        "Running in Fear.",
                    ],
                    spentResource: 180,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10888/psychic-scream",
                },
                {
                    id: "psychic_scream_4",
                    ...abilityMasterData.vanilla.Priest.psychic_scream,
                    rank: 4,
                    requiresLevel: 56,
                    description: [
                        "The caster lets out a psychic scream, causing 5 enemies within 8 yards to flee for 8 sec.  Damage caused may interrupt the effect.",
                    ],
                    debuffText: [
                        "Running in Fear.",
                    ],
                    spentResource: 210,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10890/psychic-scream",
                },
                {
                    id: "shadow_protection_1",
                    ...abilityMasterData.vanilla.Priest.shadow_protection,
                    rank: 1,
                    requiresLevel: 30,
                    description: [
                        "Increases the target's resistance to Shadow spells by 30 for 10 min.",
                    ],
                    buffText: [
                        "Shadow resistance increased by 30.",
                    ],
                    spentResource: 250,
                    trainingCost: 10000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=976/shadow-protection",
                },
                {
                    id: "shadow_protection_2",
                    ...abilityMasterData.vanilla.Priest.shadow_protection,
                    rank: 2,
                    requiresLevel: 42,
                    description: [
                        "Increases the target's resistance to Shadow spells by 45 for 10 min.",
                    ],
                    buffText: [
                        "Shadow resistance increased by 45.",
                    ],
                    spentResource: 450,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10957/shadow-protection",
                },
                {
                    id: "shadow_protection_3",
                    ...abilityMasterData.vanilla.Priest.shadow_protection,
                    rank: 3,
                    requiresLevel: 56,
                    description: [
                        "Increases the target's resistance to Shadow spells by 60 for 10 min.",
                    ],
                    buffText: [
                        "Shadow resistance increased by 60.",
                    ],
                    spentResource: 650,
                    trainingCost: 42000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10958/shadow-protection",
                },
                {
                    id: "shadow_word_pain_1",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 1,
                    requiresLevel: 4,
                    description: [
                        "A word of darkness that causes 30 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "5 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 25,
                    trainingCost: 100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=589/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_2",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 2,
                    requiresLevel: 10,
                    description: [
                        "A word of darkness that causes 66 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "11 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 50,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=594/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_3",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 3,
                    requiresLevel: 18,
                    description: [
                        "A word of darkness that causes 132 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "22 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 95,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=970/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_4",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 4,
                    requiresLevel: 26,
                    description: [
                        "A word of darkness that causes 234 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "39 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 155,
                    trainingCost: 6000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=992/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_5",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 5,
                    requiresLevel: 34,
                    description: [
                        "A word of darkness that causes 366 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "61 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 230,
                    trainingCost: 12000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2767/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_6",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 6,
                    requiresLevel: 42,
                    description: [
                        "A word of darkness that causes 510 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "85 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 305,
                    trainingCost: 22000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10892/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_7",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 7,
                    requiresLevel: 50,
                    description: [
                        "A word of darkness that causes 672 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "112 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 385,
                    trainingCost: 30000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10893/shadow-word-pain",
                },
                {
                    id: "shadow_word_pain_8",
                    ...abilityMasterData.vanilla.Priest.shadow_word_pain,
                    rank: 8,
                    requiresLevel: 58,
                    description: [
                        "A word of darkness that causes 852 Shadow damage over 18 sec.",
                    ],
                    debuffText: [
                        "142 Shadow damage every 3 seconds.",
                    ],
                    spentResource: 470,
                    trainingCost: 44000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10894/shadow-word-pain",
                },
                {
                    id: "shadowguard_1",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 20 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 20 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 50,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18137/shadowguard",
                },
                {
                    id: "shadowguard_2",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 35 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 35 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 85,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19308/shadowguard",
                },
                {
                    id: "shadowguard_3",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 51 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 51 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 120,
                    trainingCost: 700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19309/shadowguard",
                },
                {
                    id: "shadowguard_4",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 70 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 70 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 160,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19310/shadowguard",
                },
                {
                    id: "shadowguard_5",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 90 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 90 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 200,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19311/shadowguard",
                },
                {
                    id: "shadowguard_6",
                    ...abilityMasterData.vanilla.Priest.shadowguard,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "The caster is surrounded by shadows.  When a spell, melee or ranged attack hits the caster, the attacker will be struck for 116 Shadow damage.  Attackers can only be damaged once every few seconds.  This damage causes no threat.  3 charges.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Causes 116 Shadow damage to attacker on hit.  This damage causes no threat.  3 charges.",
                    ],
                    spentResource: 250,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19312/shadowguard",
                },
                {
                    id: "touch_of_weakness_1",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 1,
                    requiresLevel: 10,
                    description: [
                        "The next melee attack against the caster will cause 8 Shadow damage and reduce the damage caused by the attacker by 2 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 25,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2652/touch-of-weakness",
                },
                {
                    id: "touch_of_weakness_2",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 2,
                    requiresLevel: 20,
                    description: [
                        "The next melee attack against the caster will cause 15 Shadow damage and reduce the damage caused by the attacker by 4 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 45,
                    trainingCost: 150,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19261/touch-of-weakness",
                },
                {
                    id: "touch_of_weakness_3",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 3,
                    requiresLevel: 30,
                    description: [
                        "The next melee attack against the caster will cause 24 Shadow damage and reduce the damage caused by the attacker by 7 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 75,
                    trainingCost: 500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19262/touch-of-weakness",
                },
                {
                    id: "touch_of_weakness_4",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 4,
                    requiresLevel: 40,
                    description: [
                        "The next melee attack against the caster will cause 35 Shadow damage and reduce the damage caused by the attacker by 11 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 105,
                    trainingCost: 900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19264/touch-of-weakness",
                },
                {
                    id: "touch_of_weakness_5",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 5,
                    requiresLevel: 50,
                    description: [
                        "The next melee attack against the caster will cause 48 Shadow damage and reduce the damage caused by the attacker by 15 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 145,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19265/touch-of-weakness",
                },
                {
                    id: "touch_of_weakness_6",
                    ...abilityMasterData.vanilla.Priest.touch_of_weakness,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "The next melee attack against the caster will cause 64 Shadow damage and reduce the damage caused by the attacker by 20 for 2 min.",
                    ],
                    buffText: [
                        "The next damaging melee attack against you will damage and weaken the target.",
                    ],
                    spentResource: 195,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19266/touch-of-weakness",
                },
            ],
            // priest - vanilla
            OTHER: [

            ],
        },
        [ROGUE]: {
            // rogue - vanilla
            Assassination: [

            ],
            // rogue - vanilla
            Combat: [

            ],
            // rogue - vanilla
            Subtlety: [

            ],
            // rogue - vanilla
            OTHER: [
                {
                    id: "instant_poison",
                    ...abilityMasterData.vanilla.Rogue.instant_poison,
                    rank: 1,
                    requiresLevel: 20,
                    description: [
                        "Coats a weapon with poison that lasts for 30 minutes.<br>Each strike has a 20% chance of poisoning the enemy which instantly inflicts 19 to 25 Nature damage.&nbsp;&nbsp;40 charges.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8681/instant-poison",
                },
                {
                    id: "instant_poison_2",
                    ...abilityMasterData.vanilla.Rogue.instant_poison_2,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "Coats a weapon with poison that lasts for 30 minutes.<br>Each strike has a 20% chance of poisoning the enemy which instantly inflicts 30 to 38 Nature damage.&nbsp;&nbsp;55 charges.",
                    ],
                    spentResource: null,
                    trainingCost: 8000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=8687/instant-poison-ii",
                },
                {
                    id: "pick_lock",
                    ...abilityMasterData.vanilla.Rogue.pick_lock,
                    rank: null,
                    requiresLevel: 1,
                    description: [
                        "Allows opening of locked chests and doors.",
                    ],
                    spentResource: null,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=1804/pick-lock",
                },
                {
                    id: "poisons",
                    ...abilityMasterData.vanilla.Rogue.poisons,
                    rank: null,
                    requiresLevel: 20,
                    description: [
                        "You can create and mix poisons, with both found and storebought ingredients.",
                    ],
                    spentResource: null,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=2842/poisons",
                },
            ],
        },
        [SHAMAN]: {
            // shaman - vanilla
            Elemental: [

            ],
            // shaman - vanilla
            Enhancement: [

            ],
            // shaman - vanilla
            Restoration: [

            ],
            // shaman - vanilla
            OTHER: [

            ],
        },
        [WARLOCK]: {
            // warlock - vanilla
            Affliction: [

            ],
            // warlock - vanilla
            Demonology: [

            ],
            // warlock - vanilla
            Destruction: [

            ],
            // warlock - vanilla
            OTHER: [

            ],
        },
        [WARRIOR]: {
            // warrior - vanilla
            Arms: [

            ],
            // warrior - vanilla
            Fury: [

            ],
            // warrior - vanilla
            Protection: [

            ],
            // warrior - vanilla
            OTHER: [

            ],
        },
    },
    tbc: {
        [DRUID]: {
            // druid - tbc
            Balance: [

            ],
            // druid - tbc
            "Feral Combat": [

            ],
            // druid - tbc
            Restoration: [

            ],
            // druid - tbc
            OTHER: [

            ],
        },
        [HUNTER]: {
            // hunter - tbc
            "Beast Mastery": [

            ],
            // hunter - tbc
            Marksmanship: [

            ],
            // hunter - tbc
            Survival: [

            ],
            // hunter - tbc
            OTHER: [

            ],
        },
        // mage - tbc
        [MAGE]: {
            // mage - tbc
            Arcane: [

            ],
            // mage - tbc
            Fire: [

            ],
            // mage - tbc
            Frost: [

            ],
            // mage - tbc
            OTHER: [

            ],
        },
        [PALADIN]: {
            // paladin - tbc
            Holy: [

            ],
            // paladin - tbc
            Protection: [

            ],
            // paladin - tbc
            Retribution: [

            ],
            // paladin - tbc
            OTHER: [

            ],
        },
        [PRIEST]: {
            // priest - tbc
            Discipline: [

            ],
            // priest - tbc
            Holy: [

            ],
            // priest - tbc
            Shadow: [

            ],
            // priest - tbc
            OTHER: [

            ],
        },
        [ROGUE]: {
            // rogue - tbc
            Assassination: [

            ],
            // rogue - tbc
            Combat: [

            ],
            // rogue - tbc
            Subtlety: [

            ],
            // rogue - tbc
            OTHER: [

            ],
        },
        [SHAMAN]: {
            // shaman - tbc
            Elemental: [

            ],
            // shaman - tbc
            Enhancement: [

            ],
            // shaman - tbc
            Restoration: [

            ],
            // shaman - tbc
            OTHER: [

            ],
        },
        [WARLOCK]: {
            // warlock - tbc
            Affliction: [

            ],
            // warlock - tbc
            Demonology: [

            ],
            // warlock - tbc
            Destruction: [

            ],
            // warlock - tbc
            OTHER: [

            ],
        },
        [WARRIOR]: {
            // warrior - tbc
            Arms: [

            ],
            // warrior - tbc
            Fury: [

            ],
            // warrior - tbc
            Protection: [

            ],
            // warrior - tbc
            OTHER: [

            ],
        },
    },
    wotlk: {
        [DEATH_KNIGHT]: {
            // deathknight - wotlk
            Blood: [

            ],
            // deathknight - wotlk
            Frost: [

            ],
            // deathknight - wotlk
            Unholy: [

            ],
            // deathknight - wotlk
            OTHER: [

            ],
        },
        [DRUID]: {
            // druid - wotlk
            Balance: [

            ],
            // druid - wotlk
            "Feral Combat": [

            ],
            // druid - wotlk
            Restoration: [

            ],
            // druid - wotlk
            OTHER: [

            ],
        },
        [HUNTER]: {
            // hunter - wotlk
            "Beast Mastery": [

            ],
            // hunter - wotlk
            Marksmanship: [

            ],
            // hunter - wotlk
            Survival: [

            ],
            // hunter - wotlk
            OTHER: [

            ],
        },
        // mage - wotlk
        [MAGE]: {
            // mage - wotlk
            Arcane: [

            ],
            // mage - wotlk
            Fire: [

            ],
            // mage - wotlk
            Frost: [

            ],
            // mage - wotlk
            OTHER: [

            ],
        },
        [PALADIN]: {
            // paladin - wotlk
            Holy: [

            ],
            // paladin - wotlk
            Protection: [

            ],
            // paladin - wotlk
            Retribution: [

            ],
            // paladin - wotlk
            OTHER: [

            ],
        },
        [PRIEST]: {
            // priest - wotlk
            Discipline: [

            ],
            // priest - wotlk
            Holy: [

            ],
            // priest - wotlk
            Shadow: [

            ],
            // priest - wotlk
            OTHER: [

            ],
        },
        [ROGUE]: {
            // rogue - wotlk
            Assassination: [

            ],
            // rogue - wotlk
            Combat: [

            ],
            // rogue - wotlk
            Subtlety: [

            ],
            // rogue - wotlk
            OTHER: [

            ],
        },
        [SHAMAN]: {
            // shaman - wotlk
            Elemental: [

            ],
            // shaman - wotlk
            Enhancement: [

            ],
            // shaman - wotlk
            Restoration: [

            ],
            // shaman - wotlk
            OTHER: [

            ],
        },
        [WARLOCK]: {
            // warlock - wotlk
            Affliction: [

            ],
            // warlock - wotlk
            Demonology: [

            ],
            // warlock - wotlk
            Destruction: [

            ],
            // warlock - wotlk
            OTHER: [

            ],
        },
        [WARRIOR]: {
            // warrior - wotlk
            Arms: [

            ],
            // warrior - wotlk
            Fury: [

            ],
            // warrior - wotlk
            Protection: [

            ],
            // warrior - wotlk
            OTHER: [

            ],
        },
    },
    cataclysm: {
        [DEATH_KNIGHT]: {
            // deathknight - cataclysm
            Blood: [

            ],
            // deathknight - cataclysm
            Frost: [

            ],
            // deathknight - cataclysm
            Unholy: [

            ],
            // deathknight - cataclysm
            OTHER: [

            ],
        },
        [DRUID]: {
            // druid - cataclysm
            Balance: [

            ],
            // druid - cataclysm
            "Feral Combat": [

            ],
            // druid - cataclysm
            Restoration: [

            ],
            // druid - cataclysm
            OTHER: [

            ],
        },
        [HUNTER]: {
            // hunter - cataclysm
            "Beast Mastery": [

            ],
            // hunter - cataclysm
            Marksmanship: [

            ],
            // hunter - cataclysm
            Survival: [

            ],
            // hunter - cataclysm
            OTHER: [

            ],
        },
        [MAGE]: {
            // mage - cataclysm
            Arcane: [

            ],
            // mage - cataclysm
            Fire: [

            ],
            // mage - cataclysm
            Frost: [

            ],
            // mage - cataclysm
            OTHER: [

            ],
        },
        [PALADIN]: {
            // paladin - cataclysm
            Holy: [

            ],
            // paladin - cataclysm
            Protection: [

            ],
            // paladin - cataclysm
            Retribution: [

            ],
            // paladin - cataclysm
            OTHER: [

            ],
        },
        [PRIEST]: {
            // priest - cataclysm
            Discipline: [

            ],
            // priest - cataclysm
            Holy: [

            ],
            // priest - cataclysm
            Shadow: [

            ],
            // priest - cataclysm
            OTHER: [

            ],
        },
        [ROGUE]: {
            // rogue - cataclysm
            Assassination: [

            ],
            // rogue - cataclysm
            Combat: [

            ],
            // rogue - cataclysm
            Subtlety: [

            ],
            // rogue - cataclysm
            OTHER: [

            ],
        },
        [SHAMAN]: {
            // shaman - cataclysm
            Elemental: [

            ],
            // shaman - cataclysm
            Enhancement: [

            ],
            // shaman - cataclysm
            Restoration: [

            ],
            // shaman - cataclysm
            OTHER: [

            ],
        },
        [WARLOCK]: {
            // warlock - cataclysm
            Affliction: [

            ],
            // warlock - cataclysm
            Demonology: [

            ],
            // warlock - cataclysm
            Destruction: [

            ],
            // warlock - cataclysm
            OTHER: [

            ],
        },
        [WARRIOR]: {
            // warrior - cataclysm
            Arms: [

            ],
            // warrior - cataclysm
            Fury: [

            ],
            // warrior - cataclysm
            Protection: [

            ],
            // warrior - cataclysm
            OTHER: [

            ],
        },
    }
};