// pet-meta.js

import { resources } from './resources.js';
const { FOCUS, VIGOR } = resources;

export const PET_FAMILIES = Object.freeze({
    bats: {
        name: 'Bats',
        category: 'Offense',
    },
    bears: {
        name: 'Bears',
        category: 'Defense',
    },
    boars: {
        name: 'Boars',
        category: 'Defense',
    },
    carrion_birds: {
        name: 'Carrion Birds',
        category: 'General',
    },
    cats: {
        name: 'Cats',
        category: 'Offense',
    },
    crabs: {
        name: 'Crabs',
        category: 'Defense',
    },
    crocolisks: {
        name: 'Crocolisks',
        category: 'Defense',
    },
    gorillas: {
        name: 'Gorillas',
        category: 'Defense',
    },
    hyenas: {
        name: 'Hyenas',
        category: 'General',
    },
    owls: {
        name: 'Owls',
        category: 'Offense',
    },
    raptors: {
        name: 'Raptors',
        category: 'Offense',
    },
    scorpids: {
        name: 'Scorpids',
        category: 'Defense',
    },
    spiders: {
        name: 'Spiders',
        category: 'Offense',
    },
    tallstriders: {
        name: 'Tallstriders',
        category: 'Defense',
    },
    turtles: {
        name: 'Turtles',
        category: 'Defense',
    },
    wind_serpents: {
        name: 'Wind Serpents',
        category: 'Offense',
    },
    wolves: {
        name: 'Wolves',
        category: 'General',
    },
});

export const PET_META = Object.freeze({
    resource: FOCUS,
    families: PET_FAMILIES,
});

export const PET_META_PER_EXPANSION = Object.freeze({
    peoples: {
        resource: VIGOR,
        families: PET_FAMILIES,
    },
});