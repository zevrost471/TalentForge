// class-screenshots.js
// Maps class name → expansion key → array of screenshot filenames.
// Files live in assets/db-screenshots/.

const CLASS_SCREENSHOTS = Object.freeze({
    Druid: {
        vanilla: ['1088727-druid.jpg', '1088740-druid.jpg', '1088773-druid.jpg', '912054-druid.jpg'],
        forever: ['1088727-druid.jpg', '1088740-druid.jpg', '1088773-druid.jpg', '912054-druid.jpg'],
    },
    Hunter: {
        vanilla: ['1138465-hunter.jpg', '1040831-hunter.jpg', '1076491-hunter.jpg'],
        tbc: ['1179803-hunter.jpg', '1097520-hunter.jpg', '1268972-hunter.jpg'],
        wotlk: ['1165953-hunter.jpg'],
        forever: ['1138465-hunter.jpg', '1040831-hunter.jpg', '1076491-hunter.jpg'],
    },
    Mage: {
        vanilla: ['1349346-mage.jpg', '1074886-mage.jpg', '1173459-mage.jpg'],
        tbc: ['1262493-mage.jpg'],
        wotlk: [],
        forever: ['1074886-mage.jpg', '1173459-mage.jpg'],
    },
    Paladin: {
        vanilla: ['1187634-paladin.jpg'],
        tbc: ['1219835-paladin.jpg', '1219982-paladin.jpg', '1220834-paladin.jpg'],
        wotlk: ['1320485-paladin.jpg'],
    },
    Priest: {
        vanilla: ['1134752-priest.jpg', '1087354-priest.jpg', '1097344-priest.jpg'],
        tbc: ['1279435-priest.jpg', '1279745-priest.jpg', '1269343-priest.jpg'],
        forever: ['1134752-priest.jpg', '1087354-priest.jpg'],
    },
    Rogue: {
        vanilla: ['1063611-rogue.jpg'],
        wotlk: ['1082976-rogue.jpg'],
        forever: ['1063611-rogue.jpg'],
    },
    Shaman: {
        vanilla: ['1201753-shaman.jpg'],
        tbc: ['1297422-shaman.jpg', '1297583-shaman.jpg'],
        forever: ['1201753-shaman.jpg'],
    },
    Warlock: {
        vanilla: ['1198345-warlock.jpg'],
        tbc: ['1268354-warlock.jpg'],
        wotlk: ['1249567-warlock.jpg'],
        forever: ['1198345-warlock.jpg'],
    },
    Warrior: {
        vanilla: ['1096834-warrior.jpg'],
        wotlk: ['1285495-warrior.jpg','1396845-warrior.jpg'],
        forever: ['1096834-warrior.jpg'],
    },
});

export function getClassScreenshots(className, expansion) {
    return CLASS_SCREENSHOTS[className]?.[expansion] ?? [];
}
