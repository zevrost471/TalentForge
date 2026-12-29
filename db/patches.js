// patches.js

export const patchOptions = Object.freeze({
    vanilla: [
        // { value: "0.5.4", label: "Patch 0.5.4 (Alpha)" },
        { value: "0.12", label: "Patch 0.12 (Beta)" },
        { value: "1.1.0", label: "Patch 1.1.0 (World of Warcraft)" },
        { value: "1.2.0", label: "Patch 1.2.0 (Mysteries of Maraudon)" },
        { value: "1.3.0", label: "Patch 1.3.0 (Ruins of the Dire Maul)" },
        { value: "1.4.0", label: "Patch 1.4.0 (The Call to War)" },
        { value: "1.5.0", label: "Patch 1.5.0 (Battlegrounds)" },
        { value: "1.6.0", label: "Patch 1.6.0 (Assault on Blackwing Lair)" },
        { value: "1.7.0", label: "Patch 1.7.0 (Rise of the Blood God)" },
        { value: "1.8.0", label: "Patch 1.8.0 (Dragons of Nightmare)" },
        { value: "1.9.0", label: "Patch 1.9.0 (The Gates of Ahn'Qiraj)" },
        { value: "1.10.0", label: "Patch 1.10.0 (Storms of Azeroth)" },
        { value: "1.11.0", label: "Patch 1.11.0 (Shadow of the Necropolis)" },
        { value: "1.12.0", label: "Patch 1.12.0 (Drums of War)" },
        { value: "1.13.0", label: "Patch 1.13.0 (Classic Era)" },
        { value: "1.14.1", label: "Patch 1.14.1 (Season of Mastery)" },
        { value: "1.15.0", label: "Patch 1.15.0 (Season of Discovery)" }
    ],
    tbc: [
        // { value: "2.0.1", label: "Patch 2.0.1 (Before the Storm)" },
        // { value: "2.0.3", label: "Patch 2.0.3 (The Burning Crusade)" },
        // { value: "2.1.0", label: "Patch 2.1.0 (Black Temple)" },
        // { value: "2.3.0", label: "Patch 2.3.0 (The Gods of Zul'Aman)" },
        // { value: "2.4.0", label: "Patch 2.4.0 (Fury of the Sunwell)" },
        { value: "2.5.0", label: "Patch 2.5.0 (TBC Classic)" }
        // ...
    ],
    wotlk: [
        // { value: "3.0.2", label: "Patch 3.0.2: Echoes of Doom" },
        // { value: "3.1.0", label: "Patch 3.1.0: Secrets of Ulduar" },
        { value: "3.2.0", label: "Patch 3.2.0: Call of the Crusade" },
        // { value: "3.3.0", label: "Patch 3.3.0: Fall of the Lich King" },
        { value: "3.4.0", label: "Patch 3.4.0 (WotLK Classic)" }
        // ...
    ],
    cataclysm: [
        // { value: "4.1", label: "Patch 4.1" },
        // { value: "4.2.0", label: "Patch 4.2.0" },
        // { value: "4.3", label: "Patch 4.3" },
        { value: "4.4.2", label: "Patch 4.4.2 (Cataclysm Classic)" }
        // ...
    ],
    forever: [
        { value: "1.60.0", label: "Alpha 1.60.0" },
        { value: "1.60.1.69876", label: "Beta 1.60.1.69876" },
        { value: "1.60.1.70009", label: "Beta 1.60.1.70009" },
        { value: "1.60.1.70170", label: "Beta 1.60.1.70170" },
        { value: "1.60.1.70291", label: "Beta 1.60.1.70291" },
        { value: "1.60.1.70425", label: "Beta 1.60.1.70425" },
        { value: "1.60.1.70707", label: "Beta 1.60.1.70707" },
        { value: "1.60.1.70755", label: "Beta 1.60.1.70755" },
        { value: "1.60.1.70888", label: "Beta 1.60.1.70888" },
        { value: "1.60.1.71037", label: "Beta 1.60.1.71037" },
        { value: "1.60.1.71139", label: "Beta 1.60.1.71139" },
        { value: "1.60.1.71309", label: "Beta 1.60.1.71309" },
        // { value: "1.60.2", label: "Patch 1.60.2: ?" }
    ],
    peoples: [
        { value: "1.70.0", label: "Patch 1.70.0: Peoples of Azeroth" },
    ],
    turtlewow: [
        { value: "1.16.0t", label: "Patch 1.16.0: Mysteries of Azeroth" },
        { value: "1.16.1t", label: "Patch 1.16.1: Hateforge Quarry" },
        // { value: "1.16.4t", label: "Patch 1.16.4: Anchor's Fall" },
        // { value: "1.17.0t", label: "Patch 1.17.0: Beyond the Greymane Wall" },
        // { value: "1.17.1t", label: "Patch 1.17.1: Labor and Legacy" },
        { value: "1.17.2t", label: "Patch 1.17.2: Tower of Karazhan" },
        // { value: "1.18.0t", label: "Patch 1.18.0: Scars of the Past" },
        { value: "1.18.1t", label: "Patch 1.18.1: Nightmares of Ursol" },
    ],
    epoch: [
        // { value: "1.0.0e", label: "Patch 1.0.0: Launch" },
        // { value: "1.0.5e", label: "Patch 1.0.5: Into the Flames" },
        // { value: "1.1.0e", label: "Patch 1.1.0: The Call to War" },
        // { value: "1.2.0e", label: "Patch 1.2.0: Echoes of Stonetalon" },
        // { value: "1.2.5e", label: "Patch 1.2.5: Deck of Delights" },
        // { value: "1.3.0e", label: "Patch 1.3.0: Secrets of Uldum" }
    ],
    custom: [
        { value: "custom1", label: "Custom 1" },
        // { value: "custom2", label: "Custom 2" }
    ]
});