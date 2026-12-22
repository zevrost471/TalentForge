// db-class.js

import { CLASS_DESCRIPTIONS, CUSTOM_CLASS_DESCRIPTIONS } from './classes.js';
import { CLASS_META, CLASS_META_PER_EXPANSION } from './class-meta.js';
import { SPECS } from './specs.js';
import { SPECS as CUSTOM_SPECS } from './custom/specs.js';
import { baselineClassAbilities } from './baseline-class-abilities.js';
import { talentClassAbilities } from './talent-class-abilities.js';
import { baseTalents } from './base-talents.js';
import { foreverTalents } from './forever-talents.js';
import { peoplesTalents } from './custom/peoples-talents.js';
import { abilityData } from './ability-data.js';
import { classColors } from '../tc/class-colors.js';
import { getClassScreenshots } from './class-screenshots.js';
import { expansionIcon, EXPANSION_COLORS } from './expansions.js';
import { buildAbilityTooltip } from './ability-tooltip.js';
import { CLASS_SKILLS_PER_CLASS, ADDITIONAL_WEAPON_SKILLS_PER_EXPANSION, ADDITIONAL_ARMOR_SKILLS_PER_EXPANSION, REMOVED_ARMOR_SKILLS_PER_EXPANSION, REMOVED_WEAPON_SKILLS_PER_EXPANSION } from './class-skills.js';
import { GENERAL_COMBAT_ABILITIES_PER_CLASS, ADDITIONAL_GENERAL_ABILITIES_PER_EXPANSION, REMOVED_GENERAL_ABILITIES_PER_EXPANSION, COMBAT_ABILITY_DEFS } from './general-abilities.js';
import { ARMOR_SKILLS } from './armor-proficiencies.js';
import { raceBaseData, availableClassesByRace, wotlkExtraClassesByRace,
         classicPlayableRaces, tbcPlayableRaces,
         classicRacesByFaction, tbcRacesByFaction } from './races.js';
import { raceBaseData as pplRaceBaseData, customRacesByFaction,
         customClassesByRace } from './custom/races.js';
import { patchOptions } from './patches.js';
import { ALL_DB_CLASSES, isClassAvailableInExpansion, EXPANSION_URL_SLUG, URL_SLUG_TO_EXPANSION } from './db-config.js';
import { updateNavClassesSubmenu } from './db-nav.js';

const SCREENSHOTS_BASE = '../assets/db-screenshots/';

const ICON_BASE = 'https://wow.zamimg.com/images/wow/icons';
const FALLBACK_ICON = `${ICON_BASE}/medium/inv_misc_questionmark.jpg`;
const PAGE_SIZE = 50;
const TOOLTIP_W = 372;
const NUMERIC_FILTER_COLS = new Set(['level']);
const FILTER_OPERATORS = ['>', '>=', '=', '<=', '<'];
const COL_FIELD_MAP = { level: 'requiresLevel' };
let _filterIdCounter = 0;
const _tabFlat = {}; // { spells: [...], races: [], ... } — populated as tabs are built

// Resolves a talent's description for a specific rank.
// Mirrors TC's three description formats:
//   Case A: ["template {key}", { key: [v1, v2, ...] }]  — old format, fill by rank index
//   Case B: ["rank1 desc", "rank2 desc", ...]            — per-rank string array
//   Case C: ["single description"]                       — same for all ranks
function resolveTalentDescription(talent, rank) {
    const desc = talent.description;
    if (!Array.isArray(desc)) return typeof desc === 'string' ? desc : null;

    // Case A
    if (desc.length === 2 && typeof desc[0] === 'string' && desc[1] !== null && typeof desc[1] === 'object' && !Array.isArray(desc[1])) {
        const [template, values] = desc;
        return template.replace(/\{(\w+)\}/g, (_, key) => {
            const val = values[key];
            if (Array.isArray(val)) return val[Math.max(0, Math.min(rank - 1, val.length - 1))] ?? '?';
            if (val?.base !== undefined && val?.perRank !== undefined) return (val.base + val.perRank * (rank - 1)).toFixed(1);
            return val ?? '?';
        });
    }

    // Case B
    if (desc.length > 1 && desc.every(d => typeof d === 'string')) {
        return desc[Math.max(0, Math.min(rank - 1, desc.length - 1))];
    }

    // Case C
    const textParts = desc.filter(d => typeof d === 'string');
    return textParts.length ? textParts.join('<br>') : null;
}

const patchToExpansion = {};
for (const [exp, patches] of Object.entries(patchOptions)) {
    patches.forEach(p => { patchToExpansion[p.value] = exp; });
}
function getExpansionFromPatch(patch) { return patchToExpansion[patch] ?? null; }

// Resolves the hash expansion token (e.g. "classic") back to an expansion key ("vanilla").
function expansionFromHashToken(token) {
    return token ? (URL_SLUG_TO_EXPANSION[token] ?? null) : null;
}

function latestPatchOf(expansion) {
    const patches = patchOptions[expansion] ?? [];
    return patches.length ? patches[patches.length - 1].value : null;
}

let currentExpansion = null;
let currentVersion   = null;
let isDbSidebarHidden = false;

const PINNED_VERSIONS_KEY = 'talentforgePinnedVersions';
const MAX_DB_PINS = 6;
const DB_EXPANSION_LABELS = {
    vanilla: 'Vanilla',
    tbc: 'The Burning Crusade',
    wotlk: 'Wrath of the Lich King',
    cataclysm: 'Cataclysm',
    forever: 'Forever',
    peoples: 'Peoples of Azeroth',
};
const DB_PANEL_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="3" x2="9" y2="21"/></svg>`;

const EXPANSION_STRIP = [
    { key: 'vanilla',    label: 'Classic'             },
    { key: 'tbc',        label: 'TBC'                 },
    { key: 'wotlk',      label: 'Wrath'               },
    { key: 'cataclysm',  label: 'Cataclysm'           },
    { key: 'forever',    label: 'Forever'             },
    { key: 'peoples',    label: 'Peoples of Azeroth'  },
];

const DB_EXPANSION_INTRO = {
    vanilla:   { title: 'Introduction to the TalentForge Classic Database',     sentence: 'Welcome to the TalentForge Classic database!' },
    tbc:       { title: 'Introduction to the TalentForge TBC Database',         sentence: 'Welcome to the TalentForge Burning Crusade database!' },
    wotlk:     { title: 'Introduction to the TalentForge WotLK Database',       sentence: 'Welcome to the TalentForge Wrath of the Lich King database!' },
    cataclysm: { title: 'Introduction to the TalentForge Cataclysm Database',   sentence: 'Welcome to the TalentForge Cataclysm database!' },
    forever:   { title: 'Introduction to the TalentForge Forever Database',     sentence: 'Welcome to the TalentForge Forever database!' },
    peoples:   { title: 'Introduction to the TalentForge PoA Database',         sentence: 'Welcome to the TalentForge Peoples of Azeroth database!' },
};

const DB_LANDING_BASE_DESCRIPTION = 'The database is the core of TalentForge. It features a vast amount of WoW related information, such as in-game items, NPCs, quests, zones and much more.';

function iconURL(icon, size = 'medium') {
    return `${ICON_BASE}/${size}/${icon}.jpg`;
}

function metalIcon(icon, size, alt = '') {
    const dim    = size === 'large' ? '56px' : size === 'medium' ? '44px' : '20px';
    const radius = size === 'large' ? '7px'  : '3px';
    return `<div class="metal-frame" style="width:${dim};height:${dim};position:relative;flex-shrink:0;border-radius:${radius};overflow:hidden;user-select:none"><img src="${iconURL(icon, size)}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none" alt="${alt}" onerror="this.src='${iconURL('inv_misc_questionmark', size)}'"></div>`;
}

// Icon overrides for custom (Peoples of Azeroth) classes. Mirrors _getClassIconUrl
// in tc/talent-calculator.js. Hunter's spear icon is handled in classIconKey because
// it only applies in the Peoples expansion.
const CLASS_ICON_OVERRIDES = {
    'Marksman':     'classicon_hunter',
    'Tinker':       'inv_10_engineering_manufacturedparts_gear_uprez',
    'Witch Doctor': 'inv_staff_goldfeathered_01',
    'Runemaster':   'spell_fire_sealoffire',
};

function classIconKey(name, expansion) {
    // Hunter uses a spear icon only in Peoples of Azeroth.
    if (name === 'Hunter' && expansion === 'peoples') return 'inv_spear_02';
    return CLASS_ICON_OVERRIDES[name] ?? `classicon_${name.toLowerCase().replace(/\s+/g, '')}`;
}

function classColor(name) {
    return classColors[name.toLowerCase().replace(/\s+/g, '_')] ?? '#C8B888';
}

// Spec detail cards (icon / description / key abilities) come from the Peoples-specific
// SPECS table in that expansion, and from the base SPECS table everywhere else.
function specsTableFor(expansion) {
    return expansion === 'peoples' ? CUSTOM_SPECS : SPECS;
}

// Hash format: #expansion/section/slug  e.g. #classic/classes/rogue, #tbc/classes/hunter
function parseHash() {
    const parts = location.hash.slice(1).split('/');
    return {
        version: parts[0] || null,
        section: parts[1] || null,
        slug:    parts[2] || null,
    };
}

function getClassFromHash() {
    const { section, slug } = parseHash();
    if (section !== 'classes' || !slug) return null;
    return slug.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

function buildBreadcrumbs(className) {
    const classLinks = ALL_DB_CLASSES
        .filter(c => isClassAvailableInExpansion(c.slug, currentExpansion))
        .map(c => `<a href="#${EXPANSION_URL_SLUG[currentExpansion] ?? ''}/classes/${c.slug}" class="block px-4 py-2 text-gray-300 hover:text-yellow-400 transition-colors">${c.name}</a>`)
        .join('');

    // "Database" breadcrumb — always a dropdown listing all DB sections
    const dbDropdown = `
        <div class="relative nav-has-dropdown">
            <a href="./" class="px-1.5 py-0.5 rounded hover:text-yellow-400 transition-colors flex items-center gap-1">
                Database
            </a>
            <div class="nav-dropdown" style="position:absolute;left:0;top:100%;z-index:50;min-width:max-content;padding-top:4px">
                <div class="rounded-md py-1 shadow-xl border border-yellow-900/40" style="background:var(--tf-bg-panel)">
                    <div class="relative nav-has-submenu">
                        <span class="flex items-center justify-between gap-4 px-4 py-2 text-gray-300 hover:text-yellow-400 cursor-default select-none">
                            Classes <i class="fa-solid fa-chevron-right text-xs"></i>
                        </span>
                        <div class="nav-submenu" style="position:absolute;left:100%;top:0;z-index:51;min-width:max-content">
                            <div class="rounded-md py-1 shadow-xl border border-yellow-900/40" style="background:var(--tf-bg-panel)">
                                ${classLinks}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

    if (!className) {
        return `<nav class="flex items-center gap-1.5 text-sm mb-5" style="color:var(--tf-text-soft)">${dbDropdown}</nav>`;
    }

    return `
    <nav class="flex items-center gap-1.5 text-sm mb-5" style="color:var(--tf-text-soft)">
        ${dbDropdown}

        <i class="fa-solid fa-chevron-right text-xs" style="opacity:0.4"></i>

        <div class="relative nav-has-dropdown">
            <span class="px-1.5 py-0.5 rounded cursor-default hover:text-yellow-400 transition-colors select-none">Classes</span>
            <div class="nav-dropdown" style="position:absolute;left:0;top:100%;z-index:50;min-width:max-content;padding-top:4px">
                <div class="rounded-md py-1 shadow-xl border border-yellow-900/40" style="background:var(--tf-bg-panel)">
                    ${classLinks}
                </div>
            </div>
        </div>

        <i class="fa-solid fa-chevron-right text-xs" style="opacity:0.4"></i>

        <div class="relative nav-has-dropdown">
            <span class="px-1.5 py-0.5 rounded cursor-default select-none font-medium" style="color:var(--tf-accent)">${className}</span>
            <div class="nav-dropdown" style="position:absolute;left:0;top:100%;z-index:50;min-width:max-content;padding-top:4px">
                <div class="rounded-md py-1 shadow-xl border border-yellow-900/40" style="background:var(--tf-bg-panel)">
                    ${classLinks}
                </div>
            </div>
        </div>
    </nav>`;
}

function buildSpecGrid(className, meta) {
    const classSpecs = specsTableFor(currentExpansion)[className] ?? {};

    // Build name → icon lookup from merged baseline + talent ability data
    const masterEntries = Object.values(abilityData[currentExpansion]?.[className] ?? {});
    const iconByName = new Map(masterEntries.map(e => [e.name.toLowerCase(), e.icon]));

    // Build name → rank-1 ability lookup for tooltips (baseline + talent abilities)
    const talentNames = new Set(
        Object.values(talentClassAbilities[currentExpansion]?.[className] ?? {})
            .flat().map(ab => ab.name.toLowerCase())
    );
    const allSpecArrays = [
        ...Object.values(baselineClassAbilities[currentExpansion]?.[className] ?? {}),
        ...Object.values(talentClassAbilities[currentExpansion]?.[className] ?? {}),
    ];
    const rank1Map = new Map();
    for (const arr of allSpecArrays) {
        for (const ab of arr) {
            const key = ab.name.toLowerCase();
            const existing = rank1Map.get(key);
            if (!existing || (ab.rank ?? Infinity) < (existing.rank ?? Infinity)) {
                rank1Map.set(key, ab);
            }
        }
    }

    const tooltipCls = 'hidden fixed z-[9999] pointer-events-none p-2 metal-frame rounded text-sm';

    return meta.specs.map(specName => {
        const specData = classSpecs[specName] ?? {};
        const description = specData.description ?? '';
        const keyAbilities = specData.keyAbilities ?? [];
        const specIcon = specData.icon ?? null;

        const abilitiesHTML = keyAbilities.length
            ? `<div class="text-sm font-semibold mb-1" style="color:var(--tf-text)">Key Abilities:</div>
               <ul class="space-y-1.5">
                   ${keyAbilities.map(name => {
                       const icon = iconByName.get(name.toLowerCase());
                       const abData = rank1Map.get(name.toLowerCase());
                       const abForTooltip = abData && talentNames.has(name.toLowerCase())
                           ? { ...abData, type: 'talent' }
                           : abData;
                       const tooltipHtml = abForTooltip ? buildAbilityTooltip(abForTooltip, className, currentExpansion) : '';
                       const iconSrc = icon ? iconURL(icon, 'large') : null;
                       return `<li class="flex items-center gap-2">
                           <div data-has-tooltip style="cursor:pointer">
                               ${icon ? metalIcon(icon, 'small', name) : ''}
                               ${abData ? `<div data-tooltip class="${tooltipCls}" style="width:max-content;min-width:160px;max-width:${TOOLTIP_W}px;background:rgba(5,5,8,0.85)">${tooltipHtml}</div>` : ''}
                           </div>
                           <div class="relative" data-has-tooltip style="line-height:1.3;cursor:pointer">
                               <span class="text-sm db-item-name">${name}</span>
                               ${abData ? `<div data-tooltip class="${tooltipCls}" style="width:max-content;min-width:160px;max-width:${TOOLTIP_W}px;background:rgba(5,5,8,0.85)">
                                   ${iconSrc ? `<div class="metal-frame absolute top-0 -left-11 z-50 pointer-events-none" style="width:40px;height:40px;border-radius:3px;overflow:hidden"><img src="${iconSrc}" alt="${name}" style="width:100%;height:100%;object-fit:cover;display:block"></div>` : ''}
                                   <div>${tooltipHtml}</div>
                               </div>` : ''}
                           </div>
                       </li>`;
                   }).join('')}
               </ul>`
            : `<div class="text-xs" style="color:var(--tf-text-soft)">No ability data available.</div>`;

        const specIconHTML = specIcon ? metalIcon(specIcon, 'small', specName) : '';

        return `
        <div class="tf-panel-flat rounded-lg p-4">
            <h4 class="mb-2 flex items-center gap-2 db-spec-name">
                ${specIconHTML}${specName}
            </h4>
            ${description ? `<p class="leading-relaxed mb-3" style="color:var(--tf-text)">${description}</p>` : ''}
            ${abilitiesHTML}
        </div>`;
    }).join('');
}

function spellSubLabel(ab) {
    if (ab.tags?.includes('shapeshift')) return 'Shapeshift';
    if (ab.rank) return `Rank ${ab.rank}`;
    if (ab.type === 'proficiency' && ab.isActive !== true) return 'Passive';
    return '';
}

// Default "Others" category label per class, used when an ability doesn't set its own otherCategory.
// Classes with a single Others category (e.g. Hunter) can rely on this default; classes with
// multiple categories (e.g. Rogue: Poisons / Lockpicking) set otherCategory per ability instead.
const OTHER_CATEGORY_LABEL = {
    Hunter: 'Beast Training',
};

// Sub-label for spec-less rows: the ability's own otherCategory, else the class default (proficiencies get none).
function othersCategoryLabel(ab) {
    if (ab.type === 'proficiency') return '';
    return ab.otherCategory ?? OTHER_CATEGORY_LABEL[ab.className] ?? '';
}

function typeCategoryLabel(ab) {
    if (ab.type === 'proficiency') {
        return ab.profKind === 'weapon' ? 'Weapons'
            : ab.profKind === 'armor'  ? 'Armor'
            : ab.profKind === 'general' ? 'General'
            : '';
    }
    return ab.spec ?? (othersCategoryLabel(ab) || ab.className) ?? '';
}

function buildSpellRow(ab) {
    const typeLabel = ab.type === 'ability' ? 'Abilities'
        : ab.type === 'talent' ? 'Talents'
        : ab.type === 'proficiency' ? 'Proficiencies'
        : '—';
    const typeFilterActive = (_tabFlat.spellsTypeFilter ?? 'all') !== 'all';
    const specFilterActive = (_tabFlat.spellsSpecFilter ?? 'all') !== 'all';
    const subLabel = typeFilterActive ? typeCategoryLabel(ab)
        : specFilterActive ? (ab.spec ?? othersCategoryLabel(ab))
        : (ab.className ?? '');
    const typeCell = ab.type
        ? `${typeLabel}<br><span style="color:#ffffff;font-size:0.8em">${subLabel}</span>`
        : '—';
    const className = getClassFromHash() ?? '';
    const tooltipHtml = buildAbilityTooltip(ab, className, currentExpansion);
    const iconSrc = iconURL(ab.icon, 'large');
    const tooltipCls = 'hidden fixed z-[9999] pointer-events-none p-2 metal-frame rounded text-sm';
    const raceReq = ab.requiresRace
        ? (Array.isArray(ab.requiresRace) ? [...ab.requiresRace] : [ab.requiresRace])
            .sort((a, b) => a.localeCompare(b)).join(', ')
        : '';
    return `<tr data-name="${ab.name.toLowerCase()}">
        <td>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div style="display:flex;align-items:center;gap:8px">
                    <div class="relative" data-has-tooltip>
                        ${metalIcon(ab.icon, 'medium', ab.name)}
                        <div data-tooltip class="${tooltipCls}" style="width:max-content;min-width:160px;max-width:${TOOLTIP_W}px;background:rgba(5,5,8,0.85)">${tooltipHtml}</div>
                    </div>
                    <div class="relative" data-has-tooltip style="display:flex;flex-direction:column;line-height:1.3">
                        <span class="db-item-name">${ab.name}</span>
                        ${spellSubLabel(ab) ? `<span class="text-xs" style="color:var(--tf-text-soft)">${spellSubLabel(ab)}</span>` : ''}
                        <div data-tooltip class="${tooltipCls}" style="width:max-content;min-width:160px;max-width:${TOOLTIP_W}px;background:rgba(5,5,8,0.85)">
                            <div class="metal-frame absolute top-0 -left-11 z-50 pointer-events-none" style="width:40px;height:40px;border-radius:3px;overflow:hidden"><img src="${iconSrc}" alt="${ab.name}" style="width:100%;height:100%;object-fit:cover;display:block"></div>
                            <div>${tooltipHtml}</div>
                        </div>
                    </div>
                </div>
                ${raceReq ? `<em style="color:#ffffff;font-size:0.8em;white-space:nowrap">${raceReq}</em>` : ''}
            </div>
        </td>
        <td style="text-align:center">${ab.requiresLevel ?? '—'}</td>
        <td style="text-align:center">${ab.school ?? '—'}</td>
        <td style="text-align:center;line-height:1.4">${typeCell}</td>
    </tr>`;
}

function buildPaginationBar(tabKey, page) {
    const flat = _tabFlat[tabKey] ?? [];
    const total = flat.length;
    if (total === 0) return '';
    const totalPages = Math.ceil(total / PAGE_SIZE);
    const start = (page - 1) * PAGE_SIZE + 1;
    const end   = Math.min(page * PAGE_SIZE, total);
    const lnk   = (p, label) => `<a href="#" class="db-page-link" data-tab="${tabKey}" data-page="${p}">${label}</a>`;
    const parts  = [];
    if (page > 1)          { parts.push(lnk(1, '« First')); parts.push(lnk(page - 1, '‹ Previous')); }
    parts.push(`<span class="db-page-info">${start} - ${end} of ${total}</span>`);
    if (page < totalPages) { parts.push(lnk(page + 1, 'Next ›')); parts.push(lnk(totalPages, 'Last »')); }
    return parts.join('');
}

function buildSpellsContent(className, meta) {
    const allAbilitiesObj = baselineClassAbilities[currentExpansion]?.[className] ?? {};
    const seenIds   = new Set();
    const seenNames = new Set();
    const flat = [];

    // Baseline trainable abilities
    for (const spec of meta.specs) {
        for (const ab of (allAbilitiesObj[spec] ?? [])) {
            if (!seenIds.has(ab.id)) {
                seenIds.add(ab.id);
                seenNames.add(ab.name.toLowerCase());
                flat.push({ ...ab, type: 'ability', className, spec });
            }
        }
    }

    // Baseline OTHER (non-spec) abilities
    for (const ab of (allAbilitiesObj.OTHER ?? [])) {
        if (!seenIds.has(ab.id)) {
            seenIds.add(ab.id);
            seenNames.add(ab.name.toLowerCase());
            flat.push({ ...ab, type: 'ability', className, spec: null });
        }
    }

    // Talent abilities with rank data
    const allTalentAbilitiesObj = talentClassAbilities[currentExpansion]?.[className] ?? {};
    for (const spec of meta.specs) {
        for (const ab of (allTalentAbilitiesObj[spec] ?? [])) {
            if (!seenIds.has(ab.id)) {
                seenIds.add(ab.id);
                seenNames.add(ab.name.toLowerCase());
                flat.push({ ...ab, type: 'talent', className, spec });
            }
        }
    }

    // Talent OTHER (non-spec) abilities
    for (const ab of (allTalentAbilitiesObj.OTHER ?? [])) {
        if (!seenIds.has(ab.id)) {
            seenIds.add(ab.id);
            seenNames.add(ab.name.toLowerCase());
            flat.push({ ...ab, type: 'talent', className, spec: null });
        }
    }

    // All talents from the expansion talent source — one entry per rank, description resolved per rank.
    // Skips any talent whose name is already covered by talentClassAbilities above.
    const talentSource = currentExpansion === 'forever' ? foreverTalents
                       : currentExpansion === 'peoples' ? peoplesTalents
                       : baseTalents[currentExpansion];
    const talentKey = (currentExpansion === 'forever' || currentExpansion === 'peoples')
        ? className.toLowerCase()
        : className;
    const classTalents = talentSource?.[talentKey] ?? {};
    for (const [specName, specTalents] of Object.entries(classTalents)) {
        for (const t of specTalents) {
            if (seenNames.has(t.name.toLowerCase())) continue;
            seenNames.add(t.name.toLowerCase());
            const totalRanks = t.ranks ?? 1;
            for (let rank = 1; rank <= totalRanks; rank++) {
                const id = `${t.id}_r${rank}`;
                if (seenIds.has(id)) continue;
                seenIds.add(id);
                const resolvedDesc = resolveTalentDescription(t, rank);
                flat.push({
                    ...t,
                    id,
                    rank: totalRanks > 1 ? rank : null,
                    requiresLevel: null,
                    type: 'talent',
                    className,
                    spec: specName,
                    description: resolvedDesc ?? null,
                });
            }
        }
    }

    // Proficiencies: armor types, weapon types, and general combat abilities.
    // Proficiency id derived from a skill def's display name — shared by all loops so
    // the ability gate below always matches the ids the armor/weapon loops add.
    const proficiencyId = (def) => `${def.name.toLowerCase().replace(/[\s-]+/g, '_')}_proficiency`;
    const classDef = CLASS_SKILLS_PER_CLASS[className];
    if (classDef) {
        // Armor proficiencies (base + expansion additions, minus expansion removals)
        const removedArmor = new Set(
            (REMOVED_ARMOR_SKILLS_PER_EXPANSION[currentExpansion]?.[className] ?? []).map(({ type }) => type)
        );
        const armorExpAdditions = ADDITIONAL_ARMOR_SKILLS_PER_EXPANSION[currentExpansion]?.[className] ?? [];
        for (const { type: def, learnedAt, requiresTalent, requiresRace } of [...(classDef.armorTypes ?? []), ...armorExpAdditions]) {
            if (removedArmor.has(def)) continue;
            const id = proficiencyId(def);
            if (seenIds.has(id)) continue;
            seenIds.add(id);
            flat.push({
                id,
                name: def.name,
                icon: def.icon,
                description: def.description,
                isActive: false,
                requiresLevel: learnedAt ?? null,
                requiresTalent: requiresTalent ?? false,
                requiresRace: requiresRace ?? null,
                type: 'proficiency',
                profKind: 'armor',
                className,
                spec: null,
            });
        }

        // Weapon proficiencies (base + expansion additions, minus expansion removals)
        const removedWeapon = new Set(
            (REMOVED_WEAPON_SKILLS_PER_EXPANSION[currentExpansion]?.[className] ?? []).map(({ type }) => type)
        );
        const weaponExpAdditions = ADDITIONAL_WEAPON_SKILLS_PER_EXPANSION[currentExpansion]?.[className] ?? [];
        for (const { type: def, requiresTalent, requiresRace } of [...(classDef.weaponTypes ?? []), ...weaponExpAdditions]) {
            if (removedWeapon.has(def)) continue;
            const id = proficiencyId(def);
            if (seenIds.has(id)) continue;
            seenIds.add(id);
            flat.push({
                id,
                name: def.name,
                icon: def.icon,
                description: def.description,
                isActive: false,
                requiresLevel: null,
                requiresTalent: requiresTalent ?? false,
                requiresRace: requiresRace ?? null,
                type: 'proficiency',
                profKind: 'weapon',
                className,
                spec: null,
            });
        }
    }

    // General combat abilities (base + expansion additions)
    const abilityKeyMap = new Map(Object.entries(COMBAT_ABILITY_DEFS).map(([k, v]) => [v, k]));
    const baseAbilities = (GENERAL_COMBAT_ABILITIES_PER_CLASS[className] ?? [])
        .map(({ type: def, requiresTalent, requiresRace }) => ({ def, requiresTalent: requiresTalent ?? false, requiresRace: requiresRace ?? null }));
    const expAbilityAdditions = (ADDITIONAL_GENERAL_ABILITIES_PER_EXPANSION[currentExpansion]?.[className] ?? [])
        .map(({ type: def, requiresTalent, requiresRace }) => ({ def, requiresTalent: requiresTalent ?? false, requiresRace: requiresRace ?? null }));
    const removedGeneral = new Set(
        (REMOVED_GENERAL_ABILITIES_PER_EXPANSION[currentExpansion]?.[className] ?? []).map(({ type }) => type)
    );
    for (const { def, requiresTalent, requiresRace } of [...baseAbilities, ...expAbilityAdditions]) {
        if (removedGeneral.has(def)) continue;
        const id = abilityKeyMap.get(def) ?? def.name.toLowerCase().replace(/\s+/g, '_');
        if (seenIds.has(id)) continue;
        // Proficiency-dependent abilities (e.g. Block → Shield, Shoot Bow → Bows) only
        // apply if the class has the required armor/weapon proficiency.
        if (def.requiresProficiency && !seenIds.has(proficiencyId(def.requiresProficiency))) continue;
        seenIds.add(id);
        flat.push({
            id,
            name: def.name,
            icon: def.icon,
            description: def.description,
            isActive: def.isActive ?? false,
            isInstant: def.isInstant ?? false,
            range: def.range ?? null,
            minRange: def.minRange ?? null,
            maxRange: def.maxRange ?? null,
            requiresTalent,
            requiresRace: requiresRace ?? null,
            requiresWeapon: def.requiresWeapon ?? null,
            requires1HWeapon: def.requires1HWeapon ?? false,
            // Tooltip flag: only the Shield requirement is surfaced for now.
            requiresShield: def.requiresProficiency === ARMOR_SKILLS.shield,
            requiresLevel: null,
            type: 'proficiency',
            profKind: 'general',
            className,
            spec: null,
        });
    }

    flat.sort((a, b) => a.name.localeCompare(b.name));
    _tabFlat.spells = flat;
    _tabFlat.spellsAll = flat;
    _tabFlat.spellsTypeFilter = 'all';
    _tabFlat.spellsSpecFilter = 'all';
    _tabFlat.spellsSortCol = null;
    _tabFlat.spellsSortDir = 'asc';
    _tabFlat.columnFilters = [];
    _tabFlat.filterMatchMode = 'all';

    if (!flat.length) {
        return `<div class="py-8 text-center text-sm" style="color:var(--tf-text-soft)">No spell data available.</div>`;
    }

    return `
        <div class="flex items-center justify-end gap-2 mb-2">
            <button id="db-filter-toggle" class="tf-control rounded px-2 py-1 text-sm flex items-center gap-1.5">
                <i class="fa-solid fa-filter text-xs"></i>
            </button>
            <button id="listview-reset-sort" class="tf-control rounded px-2 py-1 text-sm flex items-center gap-1.5 hidden">
                <i class="fa-solid fa-circle-xmark" style="color:#ef4444"></i> Reset Sort
            </button>
            <div id="db-pagination-spells-top" class="db-pagination" style="margin:0">${buildPaginationBar('spells', 1)}</div>
        </div>
        <div class="flex items-center gap-1 mb-2">
            <button class="db-type-btn active" data-type="all" data-label="All">All (${flat.length})</button>
            <button class="db-type-btn" data-type="ability" data-label="Abilities">Abilities (${flat.filter(a => a.type === 'ability').length})</button>
            <button class="db-type-btn" data-type="proficiency" data-label="Proficiencies">Proficiencies (${flat.filter(a => a.type === 'proficiency').length})</button>
            <button class="db-type-btn" data-type="talent" data-label="Talents">Talents (${flat.filter(a => a.type === 'talent').length})</button>
        </div>
        <div class="flex items-center gap-1 mb-2">
            <button class="db-spec-btn active" data-spec="all" data-label="All">All (${flat.length})</button>
            ${/* <button class="db-spec-btn" data-spec="__general__" data-label="General">General (${flat.filter(a => a.type === 'proficiency').length})</button> */ ''}
            ${meta.specs.map(s => `<button class="db-spec-btn" data-spec="${s}" data-label="${s}">${s} (${flat.filter(a => a.spec === s).length})</button>`).join('')}
            <button class="db-spec-btn" data-spec="__others__" data-label="Others">Others (${flat.filter(a => a.spec == null && a.type !== 'proficiency').length})</button>
        </div>
        <div id="db-search-wrapper" class="mb-2 hidden">
            <div class="relative" style="width:260px;max-width:100%">
                <input type="text" id="db-related-search" placeholder="Search…"
                       class="tf-control rounded pl-3 pr-8 py-1.5 text-sm w-full">
                <i class="fas fa-search absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"></i>
            </div>
        </div>
        <div id="db-col-filters-container" class="hidden flex flex-col gap-1 mb-2"></div>
        <div class="hidden flex items-center gap-4 mb-3" id="db-filter-actions-row">
            <div id="db-col-filter-wrapper" class="relative inline-block">
                <button id="db-add-col-filter-btn" class="flex items-center gap-1.5 text-sm">
                    <i class="fas fa-plus" style="color:#22c55e;font-size:0.7rem"></i>
                    <span style="color:var(--tf-accent)">Add column filter…</span>
                </button>
                <div id="db-col-filter-dropdown" class="hidden absolute left-0 top-full mt-1 z-50 rounded shadow-xl border py-1" style="min-width:160px;background:var(--tf-bg-panel);border-color:var(--tf-border)">
                </div>
            </div>
            <div id="db-match-mode-row" class="hidden flex items-center gap-2 text-sm" style="color:var(--tf-text-soft)">
                Match:
                <label class="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="radio" name="db-match-mode" value="all" checked style="accent-color:var(--tf-accent)">
                    <span>All</span>
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer select-none">
                    <input type="radio" name="db-match-mode" value="any" style="accent-color:var(--tf-accent)">
                    <span>Any</span>
                </label>
            </div>
            <button id="db-reset-all-filters-btn" class="hidden flex items-center gap-1.5 text-sm">
                <i class="fas fa-times" style="color:#ef4444;font-size:0.7rem"></i>
                <span style="color:var(--tf-text-soft)">Reset</span>
            </button>
        </div>
        <div style="overflow-x:auto">
            <table class="db-table" id="db-spells-table">
                <thead><tr>
                    <th data-col="name" style="cursor:pointer;user-select:none">Name <i class="fa-solid fa-sort db-sort-icon" style="display:none;font-size:0.75em;margin-left:4px"></i></th>
                    <th data-col="level" style="width:80px;text-align:center;cursor:pointer;user-select:none">Level <i class="fa-solid fa-sort db-sort-icon" style="display:none;font-size:0.75em;margin-left:4px"></i></th>
                    <th data-col="school" style="width:110px;text-align:center;cursor:pointer;user-select:none">School <i class="fa-solid fa-sort db-sort-icon" style="display:none;font-size:0.75em;margin-left:4px"></i></th>
                    <th data-col="type" style="width:110px;text-align:center;cursor:pointer;user-select:none">Type <i class="fa-solid fa-sort db-sort-icon" style="display:none;font-size:0.75em;margin-left:4px"></i></th>
                </tr></thead>
                <tbody>${flat.slice(0, PAGE_SIZE).map(buildSpellRow).join('')}</tbody>
            </table>
        </div>
        <div id="db-pagination-spells-bot" class="db-pagination mt-2">${buildPaginationBar('spells', 1)}</div>`;
}

const RELATED_TABS = ['Spells', 'Races', 'Skills', 'Trainers', 'Items', 'Quests', 'Screenshots'];

// ——— Races related-list tab ———

const RACE_DISPLAY_NAMES = {
    darkfallen: 'Undead (Darkfallen)',
};

// Resolve a race-icon reference (zamimg name or local asset path) to a URL.
function raceIconUrl(icon) {
    if (!icon) return FALLBACK_ICON;
    if (icon.startsWith('http')) return icon;
    if (icon.startsWith('assets/')) return `../${icon}.jpg`;
    return iconURL(icon, 'large');
}

// A metal-framed icon built from a resolved URL, at an explicit pixel size.
function framedIcon(src, px, { radius = 4, alt = '' } = {}) {
    return `<div class="metal-frame db-clickable-icon" style="width:${px}px;height:${px}px;border-radius:${radius}px;overflow:hidden;flex-shrink:0;">`
        + `<img src="${src}" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none" alt="${alt}" onerror="this.src='${FALLBACK_ICON}'"></div>`;
}

// Faction-side icon (not framed). Neutral uses the gold-coin icon.
const FACTION_SIDE_ICON = {
    'Alliance': 'alliance.png', 'Horde': 'horde.png', 'Forsaken': 'forsaken.png',
    'Night Elves': 'nightelf.png', "Illidan's Forces": 'illidari.png',
};
function sideIconHTML(side) {
    const neutral = side === 'Neutral';
    const src = neutral
        ? '../assets/icons/ui/wow/money-gold.png'
        : (FACTION_SIDE_ICON[side] ? `../assets/icons/factions/${FACTION_SIDE_ICON[side]}` : '');
    if (!src) return '';
    // The coin fills its image edge-to-edge while faction emblems have transparent
    // padding, so shrink the coin's box to match their visual size.
    const px = neutral ? 14 : 18;
    return `<img src="${src}" alt="${side}" title="${side}" class="db-clickable-icon" style="width:${px}px;height:${px}px;object-fit:contain;flex-shrink:0;" onerror="this.style.display='none'">`;
}

// A framed class icon for the Classes column; unlockable classes are greyed with a lock badge.
function raceClassIconHTML({ name, locked }) {
    const frame = framedIcon(iconURL(classIconKey(name, currentExpansion), 'medium'), 30, { radius: 4, alt: name });
    if (!locked) return `<span title="${name}" style="display:inline-flex;">${frame}</span>`;
    return `<span title="${name} (unlockable)" style="position:relative;display:inline-flex;">`
        + `<span style="opacity:0.4;">${frame}</span>`
        + `<span class="metal-frame metal-frame-round" style="position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:9999px;display:flex;align-items:center;justify-content:center;">`
        + `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#facc15" style="width:9px;height:9px;"><path d="M12 1a5 5 0 00-5 5v3H6a2 2 0 00-2 2v9a2 2 0 002 2h12a2 2 0 002-2v-9a2 2 0 00-2-2h-1V6a5 5 0 00-5-5zm3 8H9V6a3 3 0 016 0v3z"/></svg>`
        + `</span></span>`;
}

// Races eligible to play the given class in the current expansion.
// → [{ id, name, side, portraits:[{gender,url}], classes:[{name,locked}] }]
function getRacesForClass(className) {
    const exp = currentExpansion;

    if (exp === 'peoples') {
        const raceToFaction = {};
        for (const [faction, grp] of Object.entries(customRacesByFaction)) {
            for (const id of [...(grp.base || []), ...(grp.allied || [])]) raceToFaction[id] = faction;
        }
        const rows = [];
        for (const id of Object.keys(raceToFaction)) {
            const data = customClassesByRace[id];
            const base = pplRaceBaseData[id];
            if (!data || !base) continue;

            // Class sets for one gender: shared classes plus that gender's additions.
            const classesForGender = (g) => {
                const add = data.genderVariants?.[g] || {};
                const start = new Set([...(data.availableAtStart || []), ...(add.additionalAvailableAtStart || [])]);
                const unlock = new Set([...(data.availableThroughUnlock || []), ...(add.additionalAvailableThroughUnlock || [])]);
                for (const c of start) unlock.delete(c);
                return { start, unlock };
            };

            // Keep only the gender(s) that can actually play the selected class.
            const eligible = (base.genderVariants || []).filter(v => {
                const { start, unlock } = classesForGender(v.gender);
                return start.has(className) || unlock.has(className);
            });
            if (!eligible.length) continue;

            // Portraits and classes reflect only the eligible genders.
            const startSet = new Set(), unlockSet = new Set();
            for (const v of eligible) {
                const cg = classesForGender(v.gender);
                cg.start.forEach(c => startSet.add(c));
                cg.unlock.forEach(c => unlockSet.add(c));
            }
            const start = [...startSet].sort();
            const unlock = [...unlockSet].filter(c => !startSet.has(c)).sort();
            const classes = [
                ...start.map(name => ({ name, locked: false })),
                ...unlock.map(name => ({ name, locked: true })),
            ];
            const portraits = eligible.map(v => ({ gender: v.gender, url: raceIconUrl(v.icon) }));
            rows.push({ id, name: RACE_DISPLAY_NAMES[id] ?? base.name, side: raceToFaction[id], portraits, classes });
        }
        return rows;
    }

    if (exp === 'forever' || exp === 'cataclysm') return [];

    let ids, racesByFaction, extra = {};
    if (exp === 'tbc') {
        ids = tbcPlayableRaces; racesByFaction = tbcRacesByFaction;
    } else if (exp === 'wotlk') {
        ids = tbcPlayableRaces; racesByFaction = tbcRacesByFaction; extra = wotlkExtraClassesByRace;
    } else { // vanilla (classic)
        ids = classicPlayableRaces; racesByFaction = classicRacesByFaction;
    }

    const raceToSide = {};
    for (const [side, list] of Object.entries(racesByFaction)) for (const id of list) raceToSide[id] = side;

    const rows = [];
    for (const id of ids) {
        const base = raceBaseData[id];
        if (!base) continue;
        const classList = [...new Set([...(availableClassesByRace[id] || []), ...(extra[id] || [])])];
        if (!classList.includes(className)) continue;
        const classes = classList.sort().map(name => ({ name, locked: false }));
        const portraits = ['male', 'female']
            .filter(g => base.icons?.[g])
            .map(g => ({ gender: g, url: raceIconUrl(base.icons[g]) }));
        rows.push({ id, name: base.name, side: raceToSide[id] ?? '', portraits, classes });
    }
    return rows;
}

// Render the Races tab: a 3-column table (Name | Side | Classes).
function buildRacesContent(rows) {
    if (!rows.length) {
        return `<div class="py-8 text-center text-sm" style="color:var(--tf-text-soft)">No races available.</div>`;
    }
    const bodyRows = rows.map(r => {
        const portraits = r.portraits
            .map(p => framedIcon(p.url, 30, { radius: 4, alt: `${r.name} (${p.gender})` }))
            .join('');
        const classes = r.classes.map(raceClassIconHTML).join('');
        return `<tr>
            <td><div style="display:flex;align-items:center;gap:10px;"><div style="display:flex;gap:6px;">${portraits}</div><div style="display:flex;flex-direction:column;line-height:1.3"><span class="db-item-name">${r.name}</span></div></div></td>
            <td><div style="display:flex;justify-content:center;align-items:center;">${sideIconHTML(r.side)}</div></td>
            <td><div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;">${classes}</div></td>
        </tr>`;
    }).join('');
    return `<div style="overflow-x:auto"><table class="db-table">
        <thead><tr>
            <th>Name</th>
            <th style="text-align:center;">Side</th>
            <th style="text-align:center;">Classes</th>
        </tr></thead>
        <tbody>${bodyRows}</tbody>
    </table></div>`;
}

function buildRelated(className, meta) {
    const screenshots = getClassScreenshots(className, currentExpansion);
    _tabFlat.screenshots = screenshots;
    const raceRows = getRacesForClass(className);

    // Build panels first so _tabFlat gets populated by buildSpellsContent
    const panels = RELATED_TABS.map((tab, i) => {
        let content;
        if (tab === 'Spells') {
            content = buildSpellsContent(className, meta);
        } else if (tab === 'Screenshots') {
            const pageItems = screenshots.slice(0, PAGE_SIZE);
            const grid = pageItems.length
                ? `<div id="db-screenshots-grid" class="grid gap-3" style="grid-template-columns:repeat(auto-fill,minmax(220px,1fr))">
                       ${pageItems.map(file => `
                           <img src="${SCREENSHOTS_BASE}${file}" alt="${className} screenshot"
                                data-screenshot="${SCREENSHOTS_BASE}${file}"
                                style="width:100%;border-radius:6px;display:block;border:1px solid var(--tf-border);cursor:pointer"
                                onerror="this.style.display='none'">`).join('')}
                   </div>`
                : `<div id="db-screenshots-grid" class="py-8 text-center text-sm" style="color:var(--tf-text-soft)">No screenshots yet.</div>`;
            content = `
                <div class="flex items-center justify-end gap-2 mb-2">
                    <div id="db-pagination-screenshots-top" class="db-pagination" style="margin:0">${buildPaginationBar('screenshots', 1)}</div>
                </div>
                ${grid}
                <div id="db-pagination-screenshots-bot" class="db-pagination mt-2">${buildPaginationBar('screenshots', 1)}</div>`;
        } else if (tab === 'Races') {
            content = buildRacesContent(raceRows);
        } else {
            content = `<div class="py-8 text-center text-sm" style="color:var(--tf-text-soft)">Coming soon.</div>`;
        }
        return `<div class="db-related-panel${i === 0 ? '' : ' hidden'}" data-panel="${tab.toLowerCase()}" style="padding-top:12px">${content}</div>`;
    }).join('');

    const counts = {
        spells:      _tabFlat.spells?.length ?? 0,
        races:       raceRows.length, skills: 0, trainers: 0, items: 0, quests: 0,
        screenshots: screenshots.length,
    };
    _tabFlat.screenshotsCount = counts.screenshots;

    const tabButtons = RELATED_TABS.map((tab, i) => {
        const count = counts[tab.toLowerCase()] ?? 0;
        return `<button class="db-related-tab${i === 0 ? ' active' : ''}" data-tab="${tab.toLowerCase()}">${tab} (${count})</button>`;
    }).join('');

    return `
        <div class="db-related-tabs">${tabButtons}</div>
        ${panels}`;
}

function buildDbInfoPanel(className, meta, iconKey) {
    const sq = `<span style="color:var(--tf-accent);font-size:0.4rem;line-height:1">&#9632;</span>`;
    const classSpecs = specsTableFor(currentExpansion)[className] ?? {};
    const specBullets = meta.specs.map(s => {
        const specIcon = classSpecs[s]?.icon ?? null;
        const iconHTML = specIcon ? metalIcon(specIcon, 'small', s) : '';
        return `<li class="flex items-center gap-1.5">${sq}${iconHTML}<span class="db-spec-name">${s}</span></li>`;
    }).join('');

    return `
    <aside class="db-class-sidebar tf-panel-flat rounded-lg p-4 space-y-4 text-sm">
        <div>
            <div class="text-base tf-title mb-3 text-center">Quick Facts</div>
            <div class="space-y-3">
                <div class="flex items-center gap-1.5">
                    ${sq}<span style="color:var(--tf-text-soft)">Resource: </span><span style="color:var(--tf-text)">${meta.resources.join(', ')}</span>
                </div>
                <div>
                    <div class="flex items-center gap-1.5 mb-1">${sq}<span style="color:var(--tf-text-soft)">Specs:</span></div>
                    <ul class="pl-4 space-y-1">${specBullets}</ul>
                </div>
                <div class="flex items-center gap-1.5">
                    ${sq}<span style="color:var(--tf-text-soft)">Class ID: </span><span style="color:var(--tf-text)">${meta.id}</span>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                    ${sq}<span style="color:var(--tf-text-soft)">Icon: </span>
                    <span style="cursor:pointer">${metalIcon(iconKey, 'small', iconKey)}</span>
                    <span class="text-xs db-class-icon-name">${iconKey}</span>
                </div>
            </div>
        </div>
        <div class="border-t pt-4" style="border-color:var(--tf-border)">
            <div class="text-base tf-title mb-3 text-center">Screenshots (${_tabFlat.screenshotsCount ?? 0})</div>
            ${(_tabFlat.screenshotsCount ?? 0) > 0
                ? (() => { const file = getClassScreenshots(className, currentExpansion)[0]; return `
                    <img src="${SCREENSHOTS_BASE}${file}" alt="${className} screenshot"
                         data-screenshot="${SCREENSHOTS_BASE}${file}"
                         class="block w-full rounded cursor-pointer"
                         style="border:1px solid var(--tf-border)"
                         onerror="this.style.display='none'">`;})()
                : `<div class="text-xs" style="color:var(--tf-text-soft)">None yet</div>`}
        </div>
    </aside>`;
}

function wireRelatedTabs(root) {
    root.querySelectorAll('.db-related-tab').forEach(btn => {
        btn.addEventListener('click', () => {
            root.querySelectorAll('.db-related-tab').forEach(b => b.classList.remove('active'));
            root.querySelectorAll('.db-related-panel').forEach(p => p.classList.add('hidden'));
            btn.classList.add('active');
            root.querySelector(`[data-panel="${btn.dataset.tab}"]`)?.classList.remove('hidden');
            filterActivePanel(root);
        });
    });
}

function goToSpellPage(root, page) {
    const flat = _tabFlat.spells ?? [];
    if (!flat.length) return;
    const totalPages = Math.ceil(flat.length / PAGE_SIZE);
    page = Math.max(1, Math.min(page, totalPages));

    const tbody = root.querySelector('#db-spells-table tbody');
    const barTop = root.querySelector('#db-pagination-spells-top');
    const barBot = root.querySelector('#db-pagination-spells-bot');
    if (!tbody) return;

    const start = (page - 1) * PAGE_SIZE;
    const html  = buildPaginationBar('spells', page);
    tbody.innerHTML = flat.slice(start, start + PAGE_SIZE).map(buildSpellRow).join('');
    if (barTop) barTop.innerHTML = html;
    if (barBot) barBot.innerHTML = html;
    wireDbTooltips(tbody);
}

function goToScreenshotPage(root, page) {
    const flat = _tabFlat.screenshots ?? [];
    if (!flat.length) return;
    const totalPages = Math.ceil(flat.length / PAGE_SIZE);
    page = Math.max(1, Math.min(page, totalPages));

    const grid   = root.querySelector('#db-screenshots-grid');
    const barTop = root.querySelector('#db-pagination-screenshots-top');
    const barBot = root.querySelector('#db-pagination-screenshots-bot');
    if (!grid) return;

    const start = (page - 1) * PAGE_SIZE;
    const html  = buildPaginationBar('screenshots', page);
    const className = getClassFromHash() ?? '';
    grid.innerHTML = flat.slice(start, start + PAGE_SIZE).map(file => `
        <img src="${SCREENSHOTS_BASE}${file}" alt="${className} screenshot"
             data-screenshot="${SCREENSHOTS_BASE}${file}"
             style="width:100%;border-radius:6px;display:block;border:1px solid var(--tf-border);cursor:pointer"
             onerror="this.style.display='none'">`).join('');
    if (barTop) barTop.innerHTML = html;
    if (barBot) barBot.innerHTML = html;
}

function wirePagination(root) {
    root.addEventListener('click', e => {
        const link = e.target.closest('.db-page-link');
        if (!link) return;
        e.preventDefault();
        const tab  = link.dataset.tab;
        const page = parseInt(link.dataset.page, 10);
        if (tab === 'spells') goToSpellPage(root, page);
        else if (tab === 'screenshots') goToScreenshotPage(root, page);
    });
}

function applySort(flat) {
    const col = _tabFlat.spellsSortCol;
    const dir = _tabFlat.spellsSortDir ?? 'asc';
    if (!col) return flat;
    return [...flat].sort((a, b) => {
        let aVal, bVal;
        if      (col === 'name')   { aVal = a.name ?? '';              bVal = b.name ?? ''; }
        else if (col === 'level')  { aVal = a.requiresLevel ?? 99999;  bVal = b.requiresLevel ?? 99999; }
        else if (col === 'school') { aVal = a.school ?? '';            bVal = b.school ?? ''; }
        else if (col === 'type')   { aVal = a.type ?? '';              bVal = b.type ?? ''; }
        const cmp = typeof aVal === 'number' ? aVal - bVal : String(aVal).localeCompare(String(bVal));
        return dir === 'asc' ? cmp : -cmp;
    });
}

function updateSortIcons(root) {
    const col = _tabFlat.spellsSortCol;
    const dir = _tabFlat.spellsSortDir ?? 'asc';
    root.querySelectorAll('#db-spells-table th[data-col]').forEach(th => {
        const icon = th.querySelector('.db-sort-icon');
        if (!icon) return;
        if (th.dataset.col === col) {
            icon.className = `fa-solid ${dir === 'asc' ? 'fa-sort-up' : 'fa-sort-down'} db-sort-icon`;
            icon.style.display = '';
            icon.style.color = 'var(--tf-accent)';
        } else {
            icon.className = 'fa-solid fa-sort db-sort-icon';
            icon.style.display = 'none';
            icon.style.color = '';
        }
    });
    const resetBtn = root.querySelector('#listview-reset-sort');
    if (resetBtn) resetBtn.classList.toggle('hidden', !col);
}

function specMatches(ab, specFilter) {
    if (specFilter === 'all') return true;
    if (specFilter === '__general__') return ab.type === 'proficiency';
    if (specFilter === '__others__') return ab.spec == null && ab.type !== 'proficiency';
    return ab.spec === specFilter;
}

function updateButtonCounts(root) {
    const typeFilter = _tabFlat.spellsTypeFilter ?? 'all';
    const specFilter = _tabFlat.spellsSpecFilter ?? 'all';
    const all = _tabFlat.spellsAll ?? [];

    root.querySelectorAll('.db-type-btn').forEach(btn => {
        const type  = btn.dataset.type;
        const label = btn.dataset.label ?? type;
        const count = all.filter(ab =>
            (type  === 'all' || ab.type === type) &&
            specMatches(ab, specFilter)
        ).length;
        btn.textContent = `${label} (${count})`;
    });

    root.querySelectorAll('.db-spec-btn').forEach(btn => {
        const spec  = btn.dataset.spec;
        const label = btn.dataset.label ?? spec;
        const count = all.filter(ab =>
            specMatches(ab, spec) &&
            (typeFilter === 'all' || ab.type === typeFilter)
        ).length;
        btn.textContent = `${label} (${count})`;
    });
}

function buildColFilterTest(f) {
    const field = COL_FIELD_MAP[f.col] ?? f.col;
    if (NUMERIC_FILTER_COLS.has(f.col)) {
        const num = Number(f.value);
        if (isNaN(num)) return null;
        return ab => {
            const v = Number(ab[field] ?? 0);
            let match;
            if      (f.op === '>')  match = v >  num;
            else if (f.op === '>=') match = v >= num;
            else if (f.op === '=')  match = v === num;
            else if (f.op === '<=') match = v <= num;
            else if (f.op === '<')  match = v <  num;
            else match = true;
            return f.invert ? !match : match;
        };
    } else {
        if (f.value === '') return null;
        return ab => {
            const val = (ab[field] ?? '').toString().toLowerCase();
            const match = val.includes(f.value.toLowerCase());
            return f.invert ? !match : match;
        };
    }
}

function applySpellFilters(root) {
    updateButtonCounts(root);
    const typeFilter = _tabFlat.spellsTypeFilter ?? 'all';
    const specFilter = _tabFlat.spellsSpecFilter ?? 'all';
    const q = (root.querySelector('#db-related-search')?.value ?? '').toLowerCase().trim();
    const tbody  = root.querySelector('#db-spells-table tbody');
    const barTop = root.querySelector('#db-pagination-spells-top');
    const barBot = root.querySelector('#db-pagination-spells-bot');
    if (!tbody) return;

    let result = _tabFlat.spellsAll ?? [];
    if (typeFilter !== 'all') result = result.filter(ab => ab.type === typeFilter);
    if (specFilter !== 'all') result = result.filter(ab => specMatches(ab, specFilter));

    // Build search-phase tests (subject to All/Any match mode)
    const searchTests = [];
    if (q) searchTests.push(ab => ab.name.toLowerCase().includes(q) || spellSubLabel(ab).toLowerCase().includes(q));
    for (const f of (_tabFlat.columnFilters ?? [])) {
        const test = buildColFilterTest(f);
        if (test) searchTests.push(test);
    }

    const matchMode = _tabFlat.filterMatchMode ?? 'all';
    if (searchTests.length > 0) {
        result = matchMode === 'any'
            ? result.filter(ab => searchTests.some(t => t(ab)))
            : result.filter(ab => searchTests.every(t => t(ab)));
    }

    const sorted = applySort(result);
    updateSortIcons(root);
    if (sorted.length === 0) {
        _tabFlat.spells = [];
        tbody.innerHTML = `<tr><td colspan="4" class="py-8 text-center text-sm" style="color:var(--tf-text-soft)">No matches found.</td></tr>`;
        if (barTop) barTop.innerHTML = '';
        if (barBot) barBot.innerHTML = '';
    } else {
        _tabFlat.spells = sorted;
        goToSpellPage(root, 1);
    }
    updateResetAllBtn(root);
    updateMatchModeVisibility(root);
}

function filterActivePanel(root) {
    const activePanel = root.querySelector('.db-related-panel:not(.hidden)');
    if (!activePanel) return;
    if (activePanel.dataset.panel === 'spells') applySpellFilters(root);
}

function wireFilterToggle(root) {
    const btn            = root.querySelector('#db-filter-toggle');
    const wrapper        = root.querySelector('#db-search-wrapper');
    const actionsRow     = root.querySelector('#db-filter-actions-row');
    const filtersContainer = root.querySelector('#db-col-filters-container');
    const input          = root.querySelector('#db-related-search');
    if (!btn || !wrapper) return;
    btn.addEventListener('click', () => {
        const nowHidden = wrapper.classList.toggle('hidden');
        actionsRow?.classList.toggle('hidden', nowHidden);
        filtersContainer?.classList.toggle('hidden', nowHidden);
        btn.style.color       = nowHidden ? '' : 'var(--tf-accent)';
        btn.style.borderColor = nowHidden ? '' : 'var(--tf-accent)';
        if (nowHidden && input) {
            input.value = '';
            filterActivePanel(root);
        }
    });
}

function wireRelatedSearch(root) {
    const input = root.querySelector('#db-related-search');
    if (!input) return;
    input.addEventListener('input', () => filterActivePanel(root));
}

function updateResetAllBtn(root) {
    const btn = root.querySelector('#db-reset-all-filters-btn');
    if (!btn) return;
    const hasSearch = (root.querySelector('#db-related-search')?.value ?? '') !== '';
    const hasColFilters = (_tabFlat.columnFilters?.length ?? 0) > 0;
    btn.classList.toggle('hidden', !(hasSearch || hasColFilters));
}

function updateMatchModeVisibility(root) {
    const row = root.querySelector('#db-match-mode-row');
    if (!row) return;
    const hasSearch = (root.querySelector('#db-related-search')?.value ?? '') !== '';
    const count = (hasSearch ? 1 : 0) + (_tabFlat.columnFilters?.length ?? 0);
    row.classList.toggle('hidden', count < 2);
}

function wireMatchMode(root) {
    root.querySelectorAll('input[name="db-match-mode"]').forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.checked) {
                _tabFlat.filterMatchMode = radio.value;
                filterActivePanel(root);
            }
        });
    });
}

function wireResetAllFilters(root) {
    const btn = root.querySelector('#db-reset-all-filters-btn');
    if (!btn) return;
    const label = btn.querySelector('span');
    btn.addEventListener('mouseenter', () => { if (label) label.style.color = '#fff'; });
    btn.addEventListener('mouseleave', () => { if (label) label.style.color = 'var(--tf-text-soft)'; });
    btn.addEventListener('click', () => {
        const input = root.querySelector('#db-related-search');
        if (input) input.value = '';
        _tabFlat.columnFilters = [];
        _tabFlat.filterMatchMode = 'all';
        const allRadio = root.querySelector('input[name="db-match-mode"][value="all"]');
        if (allRadio) allRadio.checked = true;
        root.querySelector('#db-col-filters-container')?.replaceChildren();
        filterActivePanel(root);
    });
}

function wireTypeFilter(root) {
    root.querySelectorAll('.db-type-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            root.querySelectorAll('.db-type-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            _tabFlat.spellsTypeFilter = btn.dataset.type;
            applySpellFilters(root);
        });
    });
}

function wireSpecFilter(root) {
    root.querySelectorAll('.db-spec-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            root.querySelectorAll('.db-spec-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            _tabFlat.spellsSpecFilter = btn.dataset.spec;
            applySpellFilters(root);
        });
    });
}

function wireColumnSort(root) {
    root.querySelectorAll('#db-spells-table th[data-col]').forEach(th => {
        th.addEventListener('click', () => {
            const col = th.dataset.col;
            if (_tabFlat.spellsSortCol === col) {
                _tabFlat.spellsSortDir = _tabFlat.spellsSortDir === 'asc' ? 'desc' : 'asc';
            } else {
                _tabFlat.spellsSortCol = col;
                _tabFlat.spellsSortDir = 'asc';
            }
            applySpellFilters(root);
        });
    });
}

function wireResetSort(root) {
    const btn = root.querySelector('#listview-reset-sort');
    if (!btn) return;
    btn.addEventListener('click', () => {
        _tabFlat.spellsSortCol = null;
        _tabFlat.spellsSortDir = 'asc';
        applySpellFilters(root);
    });
}

function getColsFromPanel(root) {
    const activePanel = root.querySelector('.db-related-panel:not(.hidden)');
    return [...(activePanel?.querySelectorAll('table thead th[data-col]') ?? [])].map(th => ({
        col: th.dataset.col,
        label: th.childNodes[0]?.textContent?.trim() ?? th.dataset.col,
    }));
}

function addColumnFilter(root, col, colLabel) {
    _tabFlat.columnFilters = _tabFlat.columnFilters ?? [];
    const filter = { id: ++_filterIdCounter, col, op: '>', value: NUMERIC_FILTER_COLS.has(col) ? '0' : '', invert: false };
    _tabFlat.columnFilters.push(filter);
    const container = root.querySelector('#db-col-filters-container');
    if (container) container.appendChild(buildFilterLine(root, filter));
    applySpellFilters(root);
}

function buildFilterLine(root, filter) {
    const cols = getColsFromPanel(root);
    const isNumeric = NUMERIC_FILTER_COLS.has(filter.col);

    const line = document.createElement('div');
    line.className = 'flex items-center gap-2 flex-wrap';
    line.dataset.filterId = filter.id;

    // Helper: small inline dropdown (trigger + panel)
    function makeDropdown(triggerHTML, items, getValue, onSelect, headerText = null) {
        const wrap = document.createElement('div');
        wrap.className = 'relative';

        const trigger = document.createElement('button');
        trigger.className = 'tf-control rounded px-2 py-1 text-sm flex items-center gap-1';
        trigger.innerHTML = triggerHTML;
        wrap.appendChild(trigger);

        const panel = document.createElement('div');
        panel.className = 'hidden absolute left-0 top-full mt-1 z-50 rounded shadow-xl border py-1';
        panel.style.cssText = 'min-width:170px;background:var(--tf-bg-panel);border-color:var(--tf-border)';
        wrap.appendChild(panel);

        function refreshItems() {
            const activeVal = getValue();
            const headerHTML = headerText
                ? `<div class="px-3 py-1.5 text-sm font-semibold" style="color:#fff">${headerText}</div>`
                : '';
            panel.innerHTML = headerHTML + items.map(it => {
                const checked = it.value === activeVal
                    ? `<i class="fas fa-check text-xs mr-1" style="color:var(--tf-accent)"></i>`
                    : `<span style="display:inline-block;width:1.1em"></span>`;
                return `<button class="db-dd-opt block w-full text-left px-3 py-1.5 text-sm" style="color:var(--tf-text)" data-value="${it.value}">${checked}${it.label}</button>`;
            }).join('');
            panel.querySelectorAll('.db-dd-opt').forEach(opt => {
                opt.addEventListener('mouseenter', () => { opt.style.color = '#fff'; });
                opt.addEventListener('mouseleave', () => { opt.style.color = 'var(--tf-text)'; });
                opt.addEventListener('click', (e) => {
                    e.stopPropagation();
                    panel.classList.add('hidden');
                    onSelect(opt.dataset.value);
                });
            });
        }

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (!panel.classList.contains('hidden')) { panel.classList.add('hidden'); return; }
            refreshItems();
            panel.classList.remove('hidden');
        });
        document.addEventListener('click', () => panel.classList.add('hidden'));

        return { wrap, trigger, panel };
    }

    // — Remove button —
    const removeBtn = document.createElement('button');
    removeBtn.className = 'flex items-center justify-center w-5 h-5 rounded';
    removeBtn.style.cssText = 'color:#ef4444;flex-shrink:0';
    removeBtn.innerHTML = '<i class="fas fa-times text-xs"></i>';
    removeBtn.addEventListener('mouseenter', () => { removeBtn.style.color = '#f87171'; });
    removeBtn.addEventListener('mouseleave', () => { removeBtn.style.color = '#ef4444'; });
    removeBtn.addEventListener('click', () => {
        _tabFlat.columnFilters = (_tabFlat.columnFilters ?? []).filter(f => f.id !== filter.id);
        line.remove();
        applySpellFilters(root);
    });
    line.appendChild(removeBtn);

    // — Column name dropdown —
    const colItems = cols.map(c => ({ value: c.col, label: c.label }));
    const colDd = makeDropdown(
        `${cols.find(c => c.col === filter.col)?.label ?? filter.col} <i class="fas fa-chevron-down text-xs"></i>`,
        colItems,
        () => filter.col,
        (newCol) => {
            filter.col = newCol;
            colDd.trigger.innerHTML = `${cols.find(c => c.col === newCol)?.label ?? newCol} <i class="fas fa-chevron-down text-xs"></i>`;
            const nowNumeric = NUMERIC_FILTER_COLS.has(newCol);
            opWrap.style.display = nowNumeric ? '' : 'none';
            if (!nowNumeric) { filter.op = '>'; filter.value = ''; valueInput.value = ''; }
            applySpellFilters(root);
        },
        'Change column…'
    );
    line.appendChild(colDd.wrap);

    // — Operator dropdown (numeric only) —
    const opItems = FILTER_OPERATORS.map(o => ({ value: o, label: o }));
    const opDd = makeDropdown(
        `${filter.op} <i class="fas fa-chevron-down text-xs"></i>`,
        opItems,
        () => filter.op,
        (newOp) => {
            filter.op = newOp;
            opDd.trigger.innerHTML = `${newOp} <i class="fas fa-chevron-down text-xs"></i>`;
            applySpellFilters(root);
        }
    );
    const opWrap = opDd.wrap;
    if (!isNumeric) opWrap.style.display = 'none';
    line.appendChild(opWrap);

    // — Value input —
    const valueInput = document.createElement('input');
    valueInput.type = 'text';
    valueInput.value = filter.value;
    valueInput.className = 'tf-control rounded px-2 py-1 text-sm';
    valueInput.style.width = '70px';
    const errorSpan = document.createElement('span');
    errorSpan.className = 'text-xs';
    errorSpan.style.color = '#ef4444';
    errorSpan.textContent = 'Invalid filter.';
    errorSpan.style.display = 'none';
    valueInput.addEventListener('input', () => {
        filter.value = valueInput.value;
        const bad = NUMERIC_FILTER_COLS.has(filter.col) && isNaN(Number(filter.value)) && filter.value !== '';
        errorSpan.style.display = bad ? '' : 'none';
        if (!bad) applySpellFilters(root);
    });
    line.appendChild(valueInput);

    // — Invert checkbox —
    const invertLabel = document.createElement('label');
    invertLabel.className = 'flex items-center gap-1 text-sm cursor-pointer select-none';
    invertLabel.style.color = 'var(--tf-text-soft)';
    const invertCb = document.createElement('input');
    invertCb.type = 'checkbox';
    invertCb.checked = filter.invert;
    invertCb.addEventListener('change', () => { filter.invert = invertCb.checked; applySpellFilters(root); });
    invertLabel.appendChild(invertCb);
    invertLabel.appendChild(document.createTextNode('Invert'));
    line.appendChild(invertLabel);

    // — Error span (after invert) —
    line.appendChild(errorSpan);

    return line;
}

function wireColumnFilter(root) {
    const btn      = root.querySelector('#db-add-col-filter-btn');
    const dropdown = root.querySelector('#db-col-filter-dropdown');
    if (!btn || !dropdown) return;

    const label = btn.querySelector('span');
    btn.addEventListener('mouseenter', () => { if (label) label.style.color = '#fff'; });
    btn.addEventListener('mouseleave', () => { if (label) label.style.color = 'var(--tf-accent)'; });

    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!dropdown.classList.contains('hidden')) {
            dropdown.classList.add('hidden');
            return;
        }
        const activePanel = root.querySelector('.db-related-panel:not(.hidden)');
        const ths = [...(activePanel?.querySelectorAll('table thead th[data-col]') ?? [])];
        dropdown.innerHTML = ths.map(th => {
            const colLabel = th.childNodes[0]?.textContent?.trim() ?? th.dataset.col;
            return `<button class="db-col-filter-opt block w-full text-left px-4 py-1.5 text-sm" style="color:var(--tf-text)" data-col="${th.dataset.col}">${colLabel}</button>`;
        }).join('');
        dropdown.querySelectorAll('.db-col-filter-opt').forEach(opt => {
            opt.addEventListener('mouseenter', () => { opt.style.color = '#fff'; });
            opt.addEventListener('mouseleave', () => { opt.style.color = 'var(--tf-text)'; });
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                dropdown.classList.add('hidden');
                const colLabel = opt.textContent.trim();
                addColumnFilter(root, opt.dataset.col, colLabel);
            });
        });
        dropdown.classList.remove('hidden');
    });

    document.addEventListener('click', () => dropdown.classList.add('hidden'));
}

function openScreenshotLightbox(src, alt) {
    document.getElementById('db-screenshot-overlay')?.remove();
    document.getElementById('db-screenshot-lightbox')?.remove();

    const overlay = document.createElement('div');
    overlay.id = 'db-screenshot-overlay';
    overlay.classList.add('glyph-overlay');
    overlay.addEventListener('click', closeScreenshotLightbox);
    document.body.appendChild(overlay);

    const box = document.createElement('div');
    box.id = 'db-screenshot-lightbox';
    box.classList.add('db-screenshot-lightbox');
    box.innerHTML = `
        <img src="${src}" alt="${alt}"
             style="display:block;max-width:min(872px,calc(90vw - 28px));max-height:80vh;object-fit:contain;border-radius:4px 4px 0 0">
        <div style="display:flex;justify-content:flex-end;padding:10px 12px;background:var(--tf-bg-panel)">
            <button id="db-screenshot-close"
                    style="background:none;border:none;color:#aaa;padding:4px 8px;cursor:pointer;font-size:0.85rem;line-height:1;display:inline-flex;align-items:center;gap:5px">
                <i class="fa-solid fa-xmark" style="font-size:1rem;line-height:1;position:relative;top:0"></i><span>Close</span>
            </button>
        </div>`;
    const closeBtn = box.querySelector('#db-screenshot-close');
    closeBtn.addEventListener('mouseenter', () => { closeBtn.style.color = '#fff'; });
    closeBtn.addEventListener('mouseleave', () => { closeBtn.style.color = '#aaa'; });
    closeBtn.addEventListener('click', closeScreenshotLightbox);
    document.body.appendChild(box);
    document.body.classList.add('body-no-scroll');

    const escHandler = e => { if (e.key === 'Escape') closeScreenshotLightbox(); };
    document.addEventListener('keydown', escHandler, { once: true });
}

function closeScreenshotLightbox() {
    document.getElementById('db-screenshot-overlay')?.remove();
    document.getElementById('db-screenshot-lightbox')?.remove();
    document.body.classList.remove('body-no-scroll');
}

function wireScreenshots(root) {
    root.addEventListener('click', e => {
        const img = e.target.closest('[data-screenshot]');
        if (!img) return;
        openScreenshotLightbox(img.dataset.screenshot, img.alt);
    });
}

function wireDbTooltips(root) {
    root.querySelectorAll('[data-has-tooltip]').forEach(trigger => {
        const tip = trigger.querySelector('[data-tooltip]');
        if (!tip) return;
        trigger.addEventListener('mouseenter', () => {
            const rect = trigger.getBoundingClientRect();
            tip.classList.remove('hidden');
            const tipH = tip.offsetHeight || 180;
            const tipW = tip.offsetWidth || TOOLTIP_W;
            const margin = 8;
            // Horizontal: prefer right of trigger, flip left if it would overflow
            const leftRight = rect.right + margin;
            const leftLeft  = rect.left - tipW - margin;
            tip.style.left = (leftRight + tipW <= window.innerWidth ? leftRight : leftLeft) + 'px';
            // Vertical: prefer above, fall back to below if not enough room
            const topAbove = rect.top - tipH;
            tip.style.top = (topAbove >= margin ? topAbove : rect.bottom + margin) + 'px';
        });
        trigger.addEventListener('mouseleave', () => tip.classList.add('hidden'));
    });
}

function wireExpansionStrip(root) {
    const strip = root.querySelector('#db-expansion-strip');
    if (!strip) return;
    strip.addEventListener('click', e => {
        const btn = e.target.closest('[data-expansion]');
        if (!btn || btn.disabled) return;
        currentExpansion = btn.dataset.expansion;
        // Set version to the latest patch of the clicked expansion
        const patches = patchOptions[currentExpansion] ?? [];
        currentVersion = patches.length > 0 ? patches[patches.length - 1].value : null;
        localStorage.setItem('dbExpansion', currentExpansion);
        if (currentVersion) localStorage.setItem('dbVersion', currentVersion);
        updateURLHash();
        updateNavClassesSubmenu(currentExpansion);
        render();
        // initSidebar();
    });
}

let currentClassSlug = null;

function updateURLHash() {
    if (!currentExpansion) return;
    const slug = EXPANSION_URL_SLUG[currentExpansion] ?? currentExpansion;
    if (currentClassSlug) {
        history.replaceState(null, '', `#${slug}/classes/${currentClassSlug}`);
    } else {
        history.replaceState(null, '', `#${slug}`);
    }
}

function buildDbSidebar() {
    const expansionOptions = [
        { value: 'vanilla',   label: 'Vanilla' },
        { value: 'tbc',       label: 'The Burning Crusade' },
        { value: 'wotlk',     label: 'Wrath of the Lich King' },
        { value: 'cataclysm', label: 'Cataclysm' },
        { value: 'forever',   label: 'Forever' },
        { value: 'peoples',   label: 'Peoples of Azeroth' },
    ];
    const patchOpts = currentExpansion ? (patchOptions[currentExpansion] ?? []) : [];
    const pins = loadDbPins();
    const isPinned = currentVersion ? pins.some(p => p.value === currentVersion) : false;
    return `
    <div class="db-sidebar-content mt-10">
        <div id="db-pinned-versions-panel" class="tf-panel-flat rounded-lg p-4 mb-6${pins.length === 0 ? ' hidden' : ''}">
            <h2 class="text-xl font-semibold mb-3 text-yellow-400">Pinned</h2>
            <div id="db-pinned-versions-list" class="space-y-1"></div>
        </div>
        <div class="tf-panel-flat rounded-lg p-4 mb-6">
            <div class="flex items-center justify-between mb-4">
                <h2 class="text-xl font-semibold text-yellow-400">Game Version</h2>
                <button id="db-pin-version-btn" class="${currentVersion ? '' : 'hidden '}${isPinned ? 'text-yellow-400' : 'text-gray-400'} hover:text-yellow-400 transition-colors" title="${isPinned ? 'Unpin this version' : 'Pin this version'}">
                    <i class="fa-solid fa-thumbtack"></i>
                </button>
            </div>
            <div class="space-y-3">
                <select id="db-expansion-select" class="appearance-none tf-control w-full rounded-md px-3 py-2">
                    <option value="" disabled ${!currentExpansion ? 'selected' : ''}>Select expansion</option>
                    ${expansionOptions.map(e =>
                        `<option value="${e.value}"${currentExpansion === e.value ? ' selected' : ''}>${e.label}</option>`
                    ).join('')}
                </select>
                <select id="db-version-select" class="appearance-none tf-control w-full rounded-md px-3 py-2"${patchOpts.length === 0 ? ' disabled' : ''}>
                    <option value="" disabled${!currentVersion ? ' selected' : ''}>Select patch</option>
                    ${patchOpts.map(p =>
                        `<option value="${p.value}"${currentVersion === p.value ? ' selected' : ''}>${p.label}</option>`
                    ).join('')}
                </select>
                <button id="db-apply-version"
                    class="${currentVersion ? '' : 'hidden '}flex items-center justify-center gap-1 bg-blue-600 border border-blue-800 hover:bg-blue-700 text-white px-2 py-2 rounded-md mt-2 w-32">
                    Apply
                </button>
            </div>
        </div>
    </div>`;
}

function initSidebar() {
    const sidebarEl = document.getElementById('db-sidebar');
    if (!sidebarEl) return;
    sidebarEl.innerHTML = buildDbSidebar();
    wireDbSidebar();
    renderDbPinnedVersions();
    setupDbFixedSidebar();
}

function wireDbSidebar() {
    const expSel   = document.getElementById('db-expansion-select');
    const verSel   = document.getElementById('db-version-select');
    const applyBtn = document.getElementById('db-apply-version');
    if (!expSel) return;

    expSel.addEventListener('change', () => {
        const exp = expSel.value;
        verSel.innerHTML = '<option value="" disabled selected>Select patch</option>';
        (patchOptions[exp] ?? []).forEach(p => {
            const opt = document.createElement('option');
            opt.value = p.value;
            opt.textContent = p.label;
            verSel.appendChild(opt);
        });
        verSel.disabled = false;
        applyBtn?.classList.add('hidden');
    });

    verSel.addEventListener('change', () => {
        if (expSel.value && verSel.value) applyBtn?.classList.remove('hidden');
    });

    applyBtn?.addEventListener('click', () => {
        const ver = verSel.value;
        const exp = getExpansionFromPatch(ver);
        if (!exp) return;
        currentVersion   = ver;
        currentExpansion = exp;
        localStorage.setItem('dbVersion',   ver);
        localStorage.setItem('dbExpansion', exp);
        updateURLHash();
        updateNavClassesSubmenu(exp);
        render();
        updateDbPinButton();
        renderDbPinnedVersions();
    });

    document.getElementById('db-pin-version-btn')?.addEventListener('click', toggleDbPin);
    updateDbPinButton();
}

function loadDbPins() {
    try { return JSON.parse(localStorage.getItem(PINNED_VERSIONS_KEY)) || []; }
    catch { return []; }
}

function saveDbPins(pins) {
    localStorage.setItem(PINNED_VERSIONS_KEY, JSON.stringify(pins));
}

function activateDbPinnedVersion(expansion, value) {
    const expSel = document.getElementById('db-expansion-select');
    if (!expSel) return;
    expSel.value = expansion;
    expSel.dispatchEvent(new Event('change'));
    const verSel = document.getElementById('db-version-select');
    if (verSel) verSel.value = value;
    const exp = getExpansionFromPatch(value) || expansion;
    currentVersion   = value;
    currentExpansion = exp;
    localStorage.setItem('dbVersion',   value);
    localStorage.setItem('dbExpansion', exp);
    updateURLHash();
    updateNavClassesSubmenu(exp);
    render();
    updateDbPinButton();
    renderDbPinnedVersions();
}

function renderDbPinnedVersions() {
    const panel = document.getElementById('db-pinned-versions-panel');
    const list  = document.getElementById('db-pinned-versions-list');
    if (!panel || !list) return;

    const pins = loadDbPins();
    updateDbSidebarTabPinsBtn();
    if (pins.length === 0) {
        panel.classList.add('hidden');
        return;
    }
    panel.classList.remove('hidden');

    list.innerHTML = '';
    pins.forEach(pin => {
        const label = patchOptions[pin.expansion]?.find(p => p.value === pin.value)?.label ?? pin.value;
        const expansionLabel = DB_EXPANSION_LABELS[pin.expansion] ?? pin.expansion;

        const row = document.createElement('div');
        row.className = 'flex items-center gap-1';

        const chip = document.createElement('button');
        chip.className = 'flex-1 text-left tf-control rounded px-2 py-1 min-w-0 hover:text-yellow-400 transition-colors';
        chip.innerHTML = `<div class="text-sm truncate">${label}</div><div class="text-xs text-gray-400 truncate">${expansionLabel}</div>`;
        chip.addEventListener('click', () => activateDbPinnedVersion(pin.expansion, pin.value));

        const unpinBtn = document.createElement('button');
        unpinBtn.className = 'text-gray-500 hover:text-red-400 transition-colors px-1 flex-shrink-0';
        unpinBtn.title = 'Unpin';
        unpinBtn.innerHTML = '<i class="fa-solid fa-xmark text-xs"></i>';
        unpinBtn.addEventListener('click', () => {
            const updated = loadDbPins().filter(p => p.value !== pin.value);
            saveDbPins(updated);
            renderDbPinnedVersions();
            updateDbPinButton();
        });

        row.appendChild(chip);
        row.appendChild(unpinBtn);
        list.appendChild(row);
    });
}

function updateDbPinButton() {
    const btn = document.getElementById('db-pin-version-btn');
    if (!btn) return;
    if (!currentVersion) {
        btn.classList.add('hidden');
        return;
    }
    btn.classList.remove('hidden');
    const pinned = loadDbPins().some(p => p.value === currentVersion);
    btn.title = pinned ? 'Unpin this version' : 'Pin this version';
    btn.classList.toggle('text-yellow-400', pinned);
    btn.classList.toggle('text-gray-400', !pinned);
}

function toggleDbPin() {
    if (!currentVersion) return;
    const pins = loadDbPins();
    const idx = pins.findIndex(p => p.value === currentVersion);
    if (idx >= 0) {
        pins.splice(idx, 1);
    } else {
        const expansion = getExpansionFromPatch(currentVersion) ?? currentExpansion;
        pins.unshift({ expansion, value: currentVersion });
        if (pins.length > MAX_DB_PINS) pins.pop();
    }
    saveDbPins(pins);
    renderDbPinnedVersions();
    updateDbPinButton();
}

function setDbSidebarPadding(px) {
    const c = document.getElementById('db-page-container');
    if (c) c.style.paddingLeft = px + 'px';
}

function updateDbSidebarTabPinsBtn() {
    const btn = document.getElementById('db-sidebar-pins-btn');
    if (!btn) return;
    btn.style.display = loadDbPins().length > 0 ? '' : 'none';
}

function openDbSidebarPinsPopup() {
    if (document.getElementById('db-sidebar-pins-popup')) {
        closeDbSidebarPinsPopup();
        return;
    }
    const pins = loadDbPins();
    if (pins.length === 0) return;

    const triggerBtn = document.getElementById('db-sidebar-pins-btn');
    triggerBtn?.removeAttribute('data-tooltip');
    const btnRect = triggerBtn?.getBoundingClientRect();

    const popup = document.createElement('div');
    if (btnRect) popup.style.top = btnRect.top + 'px';
    popup.id = 'db-sidebar-pins-popup';

    const title = document.createElement('div');
    title.style.cssText = 'font-size:.85rem;font-weight:600;color:var(--tf-accent);margin-bottom:8px;';
    title.textContent = 'Pinned';
    popup.appendChild(title);

    pins.forEach(pin => {
        const label = patchOptions[pin.expansion]?.find(p => p.value === pin.value)?.label ?? pin.value;
        const expansionLabel = DB_EXPANSION_LABELS[pin.expansion] ?? pin.expansion;
        const chip = document.createElement('button');
        chip.className = 'tc-pins-chip';
        chip.innerHTML = `<div class="text-sm truncate">${label}</div><div class="text-xs text-gray-400 truncate">${expansionLabel}</div>`;
        chip.addEventListener('click', () => {
            activateDbPinnedVersion(pin.expansion, pin.value);
            closeDbSidebarPinsPopup();
        });
        popup.appendChild(chip);
    });

    document.body.appendChild(popup);
    popup.addEventListener('click', (e) => e.stopPropagation());

    setTimeout(() => {
        const outsideHandler = (e) => {
            const pinsBtn = document.getElementById('db-sidebar-pins-btn');
            if (!pinsBtn?.contains(e.target)) {
                closeDbSidebarPinsPopup();
                document.removeEventListener('click', outsideHandler);
            }
        };
        document.addEventListener('click', outsideHandler);
    }, 0);
}

function closeDbSidebarPinsPopup() {
    document.getElementById('db-sidebar-pins-popup')?.remove();
    const btn = document.getElementById('db-sidebar-pins-btn');
    if (!btn) return;
    const restore = () => {
        btn.dataset.tooltip = 'Pinned Versions';
        btn.removeEventListener('mouseleave', restore);
    };
    if (btn.matches(':hover')) {
        btn.addEventListener('mouseleave', restore);
    } else {
        restore();
    }
}

function setupDbFixedSidebar() {
    const sidebar = document.getElementById('db-sidebar');
    if (!sidebar) return;
    delete document.documentElement.dataset.dbSidebarHidden;
    isDbSidebarHidden = localStorage.getItem('db_sidebarHidden') === 'true';

    if (!document.getElementById('db-fixed-sidebar-toggle')) {
        const btn = document.createElement('button');
        btn.id = 'db-fixed-sidebar-toggle';
        btn.dataset.tooltip = 'Hide Sidebar';
        btn.innerHTML = DB_PANEL_ICON;
        sidebar.appendChild(btn);
        btn.addEventListener('click', () => {
            document.getElementById('db-sidebar-float-tooltip')?.remove();
            toggleDbSidebar();
        });
        btn.addEventListener('mouseenter', () => {
            const tip = document.createElement('div');
            tip.id = 'db-sidebar-float-tooltip';
            tip.textContent = btn.dataset.tooltip;
            document.body.appendChild(tip);
            const r = btn.getBoundingClientRect();
            tip.style.left = (r.left + r.width / 2) + 'px';
            tip.style.top  = (r.bottom + 6) + 'px';
        });
        btn.addEventListener('mouseleave', () => {
            document.getElementById('db-sidebar-float-tooltip')?.remove();
        });
    }

    if (!document.getElementById('db-sidebar-tab')) {
        const tab = document.createElement('div');
        tab.id = 'db-sidebar-tab';
        tab.style.display = 'none';

        const tabBtn = document.createElement('button');
        tabBtn.id = 'db-sidebar-tab-btn';
        tabBtn.dataset.tooltip = 'Show Sidebar';
        tabBtn.innerHTML = DB_PANEL_ICON;
        tabBtn.addEventListener('click', toggleDbSidebar);
        tab.appendChild(tabBtn);

        const pinsBtn = document.createElement('button');
        pinsBtn.id = 'db-sidebar-pins-btn';
        pinsBtn.dataset.tooltip = 'Pinned Versions';
        pinsBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="17" x2="12" y2="22"/><path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"/></svg>';
        pinsBtn.style.display = 'none';
        pinsBtn.addEventListener('click', openDbSidebarPinsPopup);
        tab.appendChild(pinsBtn);

        document.body.appendChild(tab);
        updateDbSidebarTabPinsBtn();
    }

    sidebar.style.transform = isDbSidebarHidden ? 'translateX(-100%)' : 'translateX(0)';
    setDbSidebarPadding(isDbSidebarHidden ? 0 : 420);
    const tab = document.getElementById('db-sidebar-tab');
    if (tab) tab.style.display = isDbSidebarHidden ? 'flex' : 'none';
}

function toggleDbSidebar() {
    isDbSidebarHidden = !isDbSidebarHidden;
    localStorage.setItem('db_sidebarHidden', isDbSidebarHidden);
    const sidebar = document.getElementById('db-sidebar');
    const btn = document.getElementById('db-fixed-sidebar-toggle');
    const tab = document.getElementById('db-sidebar-tab');
    if (isDbSidebarHidden) {
        if (sidebar) sidebar.style.transform = 'translateX(-100%)';
        if (tab) tab.style.display = 'flex';
        if (btn) btn.dataset.tooltip = 'Show Sidebar';
        setDbSidebarPadding(0);
    } else {
        if (sidebar) sidebar.style.transform = 'translateX(0)';
        if (tab) tab.style.display = 'none';
        if (btn) btn.dataset.tooltip = 'Hide Sidebar';
        closeDbSidebarPinsPopup();
        setDbSidebarPadding(420);
    }
}

function render() {
    const root = document.getElementById('db-class-root');
    if (!root) return;
    delete document.documentElement.dataset.dbExpansion;

    const className = getClassFromHash();
    currentClassSlug = className ? className.toLowerCase().replace(/\s+/g, '_') : null;

    const placeholderEl = document.getElementById('db-version-placeholder');

    if (!className) {
        const homepageStripHTML = `
        <div id="db-expansion-strip" class="flex gap-0.5 mb-5 pb-1 border-b border-gray-700">
            ${EXPANSION_STRIP.map(({ key, label }) => {
                const active = key === currentExpansion;
                const style  = active ? `style="background:${EXPANSION_COLORS[key]};color:var(--tf-bg)"` : '';
                return `<button data-expansion="${key}" ${style} class="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-sm border-b-2 transition-colors border-transparent ${active ? '' : 'text-gray-400'} hover:text-gray-200">${expansionIcon(key, 16, active ? 'var(--tf-bg)' : null)}${label.toUpperCase()}</button>`;
            }).join('')}
        </div>`;

        const landingEl = document.getElementById('landing-intro');
        if (currentExpansion) {
            if (placeholderEl) placeholderEl.style.display = 'none';
            if (landingEl) {
                const intro = DB_EXPANSION_INTRO[currentExpansion];
                if (intro) {
                    const ps = landingEl.querySelectorAll('p');
                    landingEl.querySelector('h2').textContent = intro.title;
                    ps[0].textContent = intro.sentence;
                    ps[1].textContent = DB_LANDING_BASE_DESCRIPTION;
                }
                landingEl.style.display = 'block';
            }
        } else {
            if (placeholderEl) placeholderEl.style.display = 'block';
            if (landingEl) landingEl.style.display = 'none';
        }
        root.innerHTML = homepageStripHTML + buildBreadcrumbs(null);
        root.querySelector('nav')?.style.setProperty('display', currentExpansion ? '' : 'none');
        wireExpansionStrip(root);
        return;
    }

    // Class selected: hide placeholder and intro
    if (placeholderEl) placeholderEl.style.display = 'none';
    const landingEl = document.getElementById('landing-intro');
    if (landingEl) landingEl.style.display = 'none';

    // Per-expansion meta (e.g. Peoples' Hunter uses Pursuit instead of Marksmanship)
    // overlays the base class meta; omitted fields fall back to the base.
    const baseMeta = CLASS_META[className];
    const metaOverride = CLASS_META_PER_EXPANSION[currentExpansion]?.[className];
    const meta = metaOverride ? { ...baseMeta, ...metaOverride } : baseMeta;
    // Peoples of Azeroth has its own class lore; other expansions use the base text.
    const description = (currentExpansion === 'peoples')
        ? (CUSTOM_CLASS_DESCRIPTIONS[className] ?? CLASS_DESCRIPTIONS[className])
        : CLASS_DESCRIPTIONS[className];

    const iconKey = classIconKey(className, currentExpansion);
    const color = classColor(className);
    const classSlug = className.toLowerCase().replace(/\s+/g, '_');

    document.title = `TalentForge — ${className}`;
    updateURLHash();

    const expansionStripHTML = `
    <div id="db-expansion-strip" class="flex gap-0.5 mb-5 pb-1 border-b border-gray-700">
        ${EXPANSION_STRIP.map(({ key, label }) => {
            const active     = key === currentExpansion;
            const available  = isClassAvailableInExpansion(classSlug, key);
            const style      = active ? `style="background:${EXPANSION_COLORS[key]};color:var(--tf-bg)"` : '';
            const disabledCls = available ? 'hover:text-gray-200' : 'opacity-50 cursor-not-allowed pointer-events-none';
            return `<button data-expansion="${key}" ${style} ${!available ? 'disabled' : ''} class="flex items-center gap-1.5 px-3 py-1.5 text-sm font-semibold rounded-sm border-b-2 transition-colors border-transparent ${active ? '' : 'text-gray-400'} ${disabledCls}">${expansionIcon(key, 16, active ? 'var(--tf-bg)' : null)}${label.toUpperCase()}</button>`;
        }).join('')}
    </div>`;

    if (!meta || !description) {
        root.innerHTML = expansionStripHTML + buildBreadcrumbs(className) +
            `<div class="text-center py-12" style="color:var(--tf-text-soft)">No data available for ${className} in this version.</div>`;
        wireExpansionStrip(root);
        return;
    }

    root.innerHTML = `
    ${expansionStripHTML}

    ${buildBreadcrumbs(className)}

    <div class="flex items-center gap-4 mb-6">
        ${metalIcon(iconKey, 'large', className)}
        <h2 class="text-3xl" style="color:${color}">${className}</h2>
    </div>

    <div class="db-class-layout">
        <div class="db-class-main">
            <section class="tf-panel-flat rounded-lg p-5 mb-6">
                <p class="leading-relaxed" style="color:var(--tf-text)">${description}</p>
            </section>

            <section class="mb-6">
                <h3 class="text-xl tf-title mb-4">Specializations</h3>
                <div class="db-spec-grid">${buildSpecGrid(className, meta)}</div>
            </section>

            <section>
                <h3 class="text-xl tf-title mb-4">Related</h3>
                <div class="tf-panel-flat rounded-lg p-5">
                    ${buildRelated(className, meta)}
                </div>
            </section>
        </div>
        
        ${buildDbInfoPanel(className, meta, iconKey)}
    </div>`;

    wireRelatedTabs(root);
    wirePagination(root);
    wireFilterToggle(root);
    wireTypeFilter(root);
    wireSpecFilter(root);
    wireColumnSort(root);
    wireResetSort(root);
    wireRelatedSearch(root);
    wireColumnFilter(root);
    wireResetAllFilters(root);
    wireMatchMode(root);
    wireExpansionStrip(root);
    wireScreenshots(root);
    wireDbTooltips(root);
}

document.addEventListener('DOMContentLoaded', () => {
    const { version: token } = parseHash();
    const expansion = expansionFromHashToken(token);
    if (expansion) {
        currentExpansion = expansion;
        currentVersion   = latestPatchOf(expansion);
        localStorage.setItem('dbExpansion', currentExpansion);
        if (currentVersion) localStorage.setItem('dbVersion', currentVersion);
    }
    // initSidebar();
    render();
});

window.addEventListener('hashchange', () => {
    const { version: token } = parseHash();
    const expansion = expansionFromHashToken(token);
    if (expansion) {
        currentExpansion = expansion;
        currentVersion   = latestPatchOf(expansion);
        localStorage.setItem('dbExpansion', currentExpansion);
        if (currentVersion) localStorage.setItem('dbVersion', currentVersion);
    }
    render();
    // initSidebar();
    updateNavClassesSubmenu(currentExpansion);
});
