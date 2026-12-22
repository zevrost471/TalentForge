// talent-class-abilities.js

import { classes } from './classes.js';
import { baseTalents } from './base-talents.js';
import { talentAbilityMasterData } from './talent-ability-master-data.js';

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

export const talentClassAbilities = {
    vanilla: {
        [DRUID]: {
            // druid - vanilla
            Balance: [
                {
                    id: "natures_grasp_1",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 1).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 50,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16689/natures-grasp",
                },
                {
                    id: "natures_grasp_2",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 2,
                    requiresLevel: 18,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 2).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 65,
                    trainingCost: 95,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16810/natures-grasp",
                },
                {
                    id: "natures_grasp_3",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 3,
                    requiresLevel: 28,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 3).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 80,
                    trainingCost: 250,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16811/natures-grasp",
                },
                {
                    id: "natures_grasp_4",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 4,
                    requiresLevel: 38,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 4).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 95,
                    trainingCost: 600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16812/natures-grasp",
                },
                {
                    id: "natures_grasp_5",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 5,
                    requiresLevel: 48,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 5).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 110,
                    trainingCost: 1100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16813/natures-grasp",
                },
                {
                    id: "natures_grasp_6",
                    ...talentAbilityMasterData.vanilla.Druid.natures_grasp,
                    rank: 6,
                    requiresLevel: 58,
                    description: [
                        "While active, any time an enemy strikes the caster they have a 35% chance to become afflicted by Entangling Roots (Rank 6).  Only useable outdoors.  1 charge.  Lasts 45 sec.",
                    ],
                    spentResource: 125,
                    trainingCost: 1600,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17329/natures-grasp",
                },
                {
                    id: "omen_of_clarity",
                    ...talentAbilityMasterData.vanilla.Druid.omen_of_clarity,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Imbues the Druid with natural energy.  Each of the Druid's melee attacks has a chance of causing the caster to enter a Clearcasting state.  The Clearcasting state reduces the Mana, Rage or Energy cost of your next damage or healing spell or offensive ability by 100%.  Lasts 10 min.",
                    ],
                    buffText: [
                        "Each melee attack has a chance of causing the caster to enter a Clearcasting state.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24858/moonkin-form",
                },
                {
                    id: "moonkin_form",
                    ...talentAbilityMasterData.vanilla.Druid.moonkin_form,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Transforms the Druid into Moonkin Form. While in this form the armor contribution from items is increased by 360% and all party members within 30 yards have their spell critical chance increased by 3%. The Moonkin can only cast Balance spells while shapeshifted.<br><br>\
                        The act of shapeshifting frees the caster of Polymorph and Movement Impairing effects.",
                    ],
                    buffText: [
                        "Immunity to Polymorph effects.  Armor contribution from items is increased by 360%.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24858/moonkin-form",
                },
            ],
            // druid - vanilla
            "Feral Combat": [
                {
                    id: "feral_charge",
                    ...talentAbilityMasterData.vanilla.Druid.feral_charge,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Causes you to charge an enemy, immobilizing and interrupting any spell being cast for 4 sec.",
                    ],
                    debuffText: [
                        "Immobilized.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16979/feral-charge",
                },
                {
                    id: "faerie_fire_feral_1",
                    ...talentAbilityMasterData.vanilla.Druid.faerie_fire_feral,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "Decrease the armor of the target by 175 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=16857/faerie-fire-feral",
                },
                {
                    id: "faerie_fire_feral_2",
                    ...talentAbilityMasterData.vanilla.Druid.faerie_fire_feral,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "Decrease the armor of the target by 285 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17390/faerie-fire-feral",
                },
                {
                    id: "faerie_fire_feral_3",
                    ...talentAbilityMasterData.vanilla.Druid.faerie_fire_feral,
                    rank: 3,
                    requiresLevel: 42,
                    description: [
                        "Decrease the armor of the target by 395 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    trainingCost: 800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17391/faerie-fire-feral",
                },
                {
                    id: "faerie_fire_feral_4",
                    ...talentAbilityMasterData.vanilla.Druid.faerie_fire_feral,
                    rank: 4,
                    requiresLevel: 54,
                    description: [
                        "Decrease the armor of the target by 505 for 40 sec.  While affected, the target cannot stealth or turn invisible.",
                    ],
                    trainingCost: 1400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17392/faerie-fire-feral",
                },
            ],
            // druid - vanilla
            Restoration: [
                {
                    id: "insect_swarm_1",
                    ...talentAbilityMasterData.vanilla.Druid.insect_swarm,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "The enemy target is swarmed by insects, decreasing their chance to hit by 2% and causing 66 Nature damage over 12 sec.",
                    ],
                    spentResource: 45,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=5570/insect-swarm",
                },
                {
                    id: "insect_swarm_2",
                    ...talentAbilityMasterData.vanilla.Druid.insect_swarm,
                    rank: 2,
                    requiresLevel: 30,
                    description: [
                        "The enemy target is swarmed by insects, decreasing their chance to hit by 2% and causing 138 Nature damage over 12 sec.",
                    ],
                    spentResource: 85,
                    trainingCost: 300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24974/insect-swarm",
                },
                {
                    id: "insect_swarm_3",
                    ...talentAbilityMasterData.vanilla.Druid.insect_swarm,
                    rank: 3,
                    requiresLevel: 40,
                    description: [
                        "The enemy target is swarmed by insects, decreasing their chance to hit by 2% and causing 174 Nature damage over 12 sec.",
                    ],
                    spentResource: 100,
                    trainingCost: 700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24975/insect-swarm",
                },
                {
                    id: "insect_swarm_4",
                    ...talentAbilityMasterData.vanilla.Druid.insect_swarm,
                    rank: 4,
                    requiresLevel: 50,
                    description: [
                        "The enemy target is swarmed by insects, decreasing their chance to hit by 2% and causing 264 Nature damage over 12 sec.",
                    ],
                    spentResource: 140,
                    trainingCost: 1150,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24976/insect-swarm",
                },
                {
                    id: "insect_swarm_5",
                    ...talentAbilityMasterData.vanilla.Druid.insect_swarm,
                    rank: 5,
                    requiresLevel: 60,
                    description: [
                        "The enemy target is swarmed by insects, decreasing their chance to hit by 2% and causing 324 Nature damage over 12 sec.",
                    ],
                    spentResource: 160,
                    trainingCost: 1700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24977/insect-swarm",
                },
                {
                    id: "natures_swiftness",
                    ...talentAbilityMasterData.vanilla.Druid.natures_swiftness,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "When activated, your next Nature spell becomes an instant cast spell.",
                    ],
                    buffText: [
                        "Your next Nature spell will be an instant cast spell.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17116/natures-swiftness",
                },
                {
                    id: "swiftmend",
                    ...talentAbilityMasterData.vanilla.Druid.swiftmend,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Consumes a Rejuvenation or Regrowth effect on a friendly target to instantly heal them an amount equal to 12 sec of Rejuvenation or 18 sec of Regrowth.",
                    ],
                    spentResource: 20,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18562/swiftmend",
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
                    id: "bestial_wrath",
                    ...talentAbilityMasterData.vanilla.Hunter.bestial_wrath,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Send your pet into a rage causing 50% additional damage for 18 sec.  While enraged, the beast does not feel pity or remorse or fear and it cannot be stopped unless killed.",
                    ],
                    buffText: [
                        "Enraged.",
                    ],
                    spentResource: 12,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19574/bestial-wrath",
                },
            ],
            // hunter - vanilla
            Marksmanship: [
                {
                    id: "aimed_shot_1",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "An aimed shot that increases ranged damage by 70.",
                    ],
                    spentResource: 75,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19434/aimed-shot",
                },
                {
                    id: "aimed_shot_2",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "An aimed shot that increases ranged damage by 125.",
                    ],
                    spentResource: 115,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20900/aimed-shot",
                },
                {
                    id: "aimed_shot_3",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "An aimed shot that increases ranged damage by 200.",
                    ],
                    spentResource: 160,
                    trainingCost: 700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20901/aimed-shot",
                },
                {
                    id: "aimed_shot_4",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "An aimed shot that increases ranged damage by 330.",
                    ],
                    spentResource: 210,
                    trainingCost: 1300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20902/aimed-shot",
                },
                {
                    id: "aimed_shot_5",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "An aimed shot that increases ranged damage by 460.",
                    ],
                    spentResource: 260,
                    trainingCost: 2000,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20903/aimed-shot",
                },
                {
                    id: "aimed_shot_6",
                    ...talentAbilityMasterData.vanilla.Hunter.aimed_shot,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "An aimed shot that increases ranged damage by 600.",
                    ],
                    spentResource: 310,
                    trainingCost: 2500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20904/aimed-shot",
                },
                {
                    id: "trueshot_aura_1",
                    ...talentAbilityMasterData.vanilla.Hunter.trueshot_aura,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "Increases the attack power of party members within 45 yards by 50. Lasts 30 min.",
                    ],
                    buffText: [
                        "Attack Power increased by 50.",
                    ],
                    spentResource: 325,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19506/trueshot-aura",
                },
                {
                    id: "trueshot_aura_2",
                    ...talentAbilityMasterData.vanilla.Hunter.trueshot_aura,
                    rank: 2,
                    requiresLevel: 50,
                    description: [
                        "Increases the attack power of party members within 45 yards by 75. Lasts 30 min.",
                    ],
                    buffText: [
                        "Attack Power increased by 75.",
                    ],
                    spentResource: 425,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20905/trueshot-aura",
                },
                {
                    id: "trueshot_aura_3",
                    ...talentAbilityMasterData.vanilla.Hunter.trueshot_aura,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Increases the attack power of party members within 45 yards by 100. Lasts 30 min.",
                    ],
                    buffText: [
                        "Attack Power increased by 100.",
                    ],
                    spentResource: 525,
                    trainingCost: 2500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20906/trueshot-aura",
                },
            ],
            // hunter - vanilla
            Survival: [
                {
                    id: "counterattack_1",
                    ...talentAbilityMasterData.vanilla.Hunter.counterattack,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "A strike that becomes active after parrying an opponent's attack.  This attack deals 40 damage and immobilizes the target for 5 sec.  Counterattack cannot be blocked, dodged, or parried.",
                    ],
                    debuffText: [
                        "Immobile.",
                    ],
                    spentResource: 45,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19306/counterattack",
                },
                {
                    id: "counterattack_2",
                    ...talentAbilityMasterData.vanilla.Hunter.counterattack,
                    rank: 2,
                    requiresLevel: 42,
                    description: [
                        "A strike that becomes active after parrying an opponent's attack.  This attack deals 70 damage and immobilizes the target for 5 sec.  Counterattack cannot be blocked, dodged, or parried.",
                    ],
                    debuffText: [
                        "Immobile.",
                    ],
                    spentResource: 65,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20909/counterattack",
                },
                {
                    id: "counterattack_3",
                    ...talentAbilityMasterData.vanilla.Hunter.counterattack,
                    rank: 3,
                    requiresLevel: 54,
                    description: [
                        "A strike that becomes active after parrying an opponent's attack.  This attack deals 110 damage and immobilizes the target for 5 sec.  Counterattack cannot be blocked, dodged, or parried.",
                    ],
                    debuffText: [
                        "Immobile.",
                    ],
                    spentResource: 85,
                    trainingCost: 2100,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=20910/counterattack",
                },
                {
                    id: "wyvern_sting_1",
                    ...talentAbilityMasterData.vanilla.Hunter.wyvern_sting,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "A stinging shot that puts the target to sleep for 12 sec.  Any damage will cancel the effect.  When the target wakes up, the Sting causes 300 Nature damage over 6 sec.  Only usable out of combat.  Only one Sting per Hunter can be active on the target at a time.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 115,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=19386/wyvern-sting",
                },
                {
                    id: "wyvern_sting_2",
                    ...talentAbilityMasterData.vanilla.Hunter.wyvern_sting,
                    rank: 2,
                    requiresLevel: 50,
                    description: [
                        "A stinging shot that puts the target to sleep for 12 sec.  Any damage will cancel the effect.  When the target wakes up, the Sting causes 420 Nature damage over 12 sec.  Only usable out of combat.  Only one Sting per Hunter can be active on the target at a time.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 155,
                    trainingCost: 1800,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24132/wyvern-sting",
                },
                {
                    id: "wyvern_sting_3",
                    ...talentAbilityMasterData.vanilla.Hunter.wyvern_sting,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "A stinging shot that puts the target to sleep for 12 sec.  Any damage will cancel the effect.  When the target wakes up, the Sting causes 600 Nature damage over 12 sec.  Only usable out of combat.  Only one Sting per Hunter can be active on the target at a time.",
                    ],
                    debuffText: [
                        "Asleep.",
                    ],
                    spentResource: 205,
                    trainingCost: 2500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=24133/wyvern-sting",
                },
            ],
            // hunter - vanilla
            OTHER: [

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
                    id: "power_infusion",
                    ...talentAbilityMasterData.vanilla.Priest.power_infusion,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Infuses the target with power, increasing their spell damage and healing by 20%.  Lasts 15 sec.",
                    ],
                    buffText: [
                        "Spell damage and healing done increased by 20%.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=10060/power-infusion",
                },
            ],
            // priest - vanilla
            Holy: [
                {
                    id: "lightwell_1",
                    ...talentAbilityMasterData.vanilla.Priest.lightwell,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "Creates a holy Lightwell near the priest.  Members of your raid or party can click the Lightwell to restore 800 health over 10 sec.  Being attacked cancels the effect.  Lightwell lasts for 3 min or 5 charges.",
                    ],
                    spentResource: 225,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=724/lightwell",
                },
                {
                    id: "lightwell_2",
                    ...talentAbilityMasterData.vanilla.Priest.lightwell,
                    rank: 2,
                    requiresLevel: 50,
                    description: [
                        "Creates a holy Lightwell near the priest.  Members of your raid or party can click the Lightwell to restore 1165 health over 10 sec.  Being attacked cancels the effect.  Lightwell lasts for 3 min or 5 charges.",
                    ],
                    spentResource: 295,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=27870/lightwell",
                },
                {
                    id: "lightwell_3",
                    ...talentAbilityMasterData.vanilla.Priest.lightwell,
                    rank: 3,
                    requiresLevel: 60,
                    description: [
                        "Creates a holy Lightwell near the priest.  Members of your raid or party can click the Lightwell to restore 1600 health over 10 sec.  Being attacked cancels the effect.  Lightwell lasts for 3 min or 5 charges.",
                    ],
                    spentResource: 365,
                    trainingCost: 1500,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=27871/lightwell",
                },
            ],
            // priest - vanilla
            Shadow: [
                {
                    id: "mind_flay_1",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 1,
                    requiresLevel: null,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 75 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 45,
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15407/mind-flay",
                },
                {
                    id: "mind_flay_2",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 2,
                    requiresLevel: 28,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 126 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 70,
                    trainingCost: 400,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17311/mind-flay",
                },
                {
                    id: "mind_flay_3",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 3,
                    requiresLevel: 36,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 186 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 100,
                    trainingCost: 700,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17312/mind-flay",
                },
                {
                    id: "mind_flay_4",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 4,
                    requiresLevel: 44,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 261 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 135,
                    trainingCost: 1200,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17313/mind-flay",
                },
                {
                    id: "mind_flay_5",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 5,
                    requiresLevel: 52,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 330 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 165,
                    trainingCost: 1900,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=17314/mind-flay",
                },
                {
                    id: "mind_flay_6",
                    ...talentAbilityMasterData.vanilla.Priest.mind_flay,
                    rank: 6,
                    requiresLevel: 60,
                    description: [
                        "Assault the target's mind with Shadow energy, causing 426 Shadow damage over 3 sec and slowing their movement speed by 50%.",
                    ],
                    debuffText: [
                        "Movement speed slowed by 50%.",
                    ],
                    spentResource: 205,
                    trainingCost: 2300,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=18807/mind-flay",
                },
                {
                    id: "shadowform",
                    ...talentAbilityMasterData.vanilla.Priest.shadowform,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Assume a Shadowform, increasing your Shadow damage by 15% and reducing Physical damage done to you by 15%.  However, you may not cast Holy spells while in this form.",
                    ],
                    buffText: [
                        "Shadow damage you deal increased by 15%. Physical damage you take reduced by 15%.  You may not cast Holy spells.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15473/shadowform",
                },
                {
                    id: "silence",
                    ...talentAbilityMasterData.vanilla.Priest.silence,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Silences the target, preventing them from casting spells for 5 sec.",
                    ],
                    debuffText: [
                        "Silenced.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15487/silence",
                },
                {
                    id: "vampiric_embrace",
                    ...talentAbilityMasterData.vanilla.Priest.vampiric_embrace,
                    rank: null,
                    requiresLevel: null,
                    description: [
                        "Afflicts your target with Shadow energy that causes all party members to be healed for 20% of any Shadow spell damage you deal for 1 min.",
                    ],
                    debuffText: [
                        "20% of Shadow spell damage caused by casting priest heals the priest's group.",
                    ],
                    trainingCost: null,
                    linkToWoWHead: "https://www.wowhead.com/classic/spell=15286/vampiric-embrace",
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