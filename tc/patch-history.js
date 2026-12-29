// patch-history.js
// Computes talent tree diffs between consecutive patches or any two arbitrary versions.
// Uses talentsAttributedByVersion, which is populated by talent-patch-changes.js at app load.

import { talentsAttributedByVersion } from './base-talents-per-patch.js';
import { patchOptions } from '../db/patches.js';
import { formatCooldown } from '../db/tooltip-format.js';

const _cache = new Map();

export function prevVersionFor(version) {
    for (const patches of Object.values(patchOptions)) {
        const idx = patches.findIndex(p => p.value === version);
        if (idx > 0) return patches[idx - 1].value;
    }
    return null;
}

function describeModifications(prev, curr, classKey) {
    const changes = [];
    if (prev.name !== curr.name) {
        changes.push(`Renamed: "${prev.name}" → "${curr.name}"`);
    }
    if (prev.icon !== curr.icon) {
        changes.push('Icon updated');
    }
    if (prev.ranks !== curr.ranks) {
        changes.push(`Ranks: ${prev.ranks} → ${curr.ranks}`);
    }
    if (prev.row !== curr.row || prev.col !== curr.col) {
        changes.push(`Position: (row ${prev.row}, col ${prev.col}) → (row ${curr.row}, col ${curr.col})`);
    }
    if (JSON.stringify(prev.description) !== JSON.stringify(curr.description)) {
        changes.push('Description updated');
    }
    if (JSON.stringify(prev.requiresTalents) !== JSON.stringify(curr.requiresTalents)) {
        changes.push('Requirements changed');
    }
    if (prev.cooldown !== curr.cooldown) {
        const fmtCd = cd => formatCooldown(cd) || 'None';
        changes.push(`Cooldown: ${fmtCd(prev.cooldown)} → ${fmtCd(curr.cooldown)}`);
    }
    const fmtCast = t => {
        if (t.isInstant || !t.castTime) return 'Instant';
        if (t.isChanneled) return `Channeled (${t.castTime} sec cast)`;
        return `${t.castTime} sec cast`;
    };
    if (fmtCast(prev) !== fmtCast(curr)) {
        changes.push(`Cast time: ${fmtCast(prev)} → ${fmtCast(curr)}`);
    }
    const fmtResource = t => {
        if (!t.spentResource) return 'None';
        switch (classKey) {
            case 'warrior': return `${t.spentResource} Rage`;
            case 'rogue':   return `${t.spentResource} Energy`;
            case 'death_knight': return `${t.spentResource} Runic Power`;
            case 'druid':
                if (t.resourceType === 2) return `${t.spentResource} Rage`;
                // fall through to mana
            default:
                return t.absoluteSpent ? `${t.spentResource} Mana` : `${t.spentResource}% of base mana`;
        }
    };
    if ((prev.spentResource || null) !== (curr.spentResource || null) ||
        (prev.absoluteSpent || null) !== (curr.absoluteSpent || null) ||
        (prev.resourceType || null) !== (curr.resourceType || null)) {
        changes.push(`Resource cost: ${fmtResource(prev)} → ${fmtResource(curr)}`);
    }
    return changes;
}

// Core diff: { [classKey]: { [treeName]: { added, removed, modified } } }
// modified entries: { prev, talent, changes }
function _diffData(prevData, currData) {
    const result = {};

    const allClasses = new Set([...Object.keys(prevData), ...Object.keys(currData)]);
    for (const classKey of allClasses) {
        const prevClass = prevData[classKey] ?? {};
        const currClass = currData[classKey] ?? {};
        const allTrees = new Set([...Object.keys(prevClass), ...Object.keys(currClass)]);

        const classChanges = {};
        for (const treeName of allTrees) {
            const prevTree = prevClass[treeName] ?? [];
            const currTree  = currClass[treeName] ?? [];

            const prevById = new Map(prevTree.map(t => [t.id, t]));
            const currById = new Map(currTree.map(t => [t.id, t]));

            const added = [], removed = [], modified = [];

            for (const [id, talent] of currById) {
                if (!prevById.has(id)) {
                    added.push(talent);
                } else {
                    const prevTalent = prevById.get(id);
                    const changes = describeModifications(prevTalent, talent, classKey);
                    if (changes.length) modified.push({ prev: prevTalent, talent, changes });
                }
            }
            for (const [id, talent] of prevById) {
                if (!currById.has(id)) removed.push(talent);
            }

            if (added.length || removed.length || modified.length) {
                classChanges[treeName] = { added, removed, modified };
            }
        }

        if (Object.keys(classChanges).length) result[classKey] = classChanges;
    }

    return result;
}

// Returns diff vs previous patch, or null if this is the first patch in its expansion.
export function getPatchChanges(version) {
    if (_cache.has(version)) return _cache.get(version);

    const prev = prevVersionFor(version);
    if (!prev) {
        _cache.set(version, null);
        return null;
    }

    const prevData = talentsAttributedByVersion[prev];
    const currData = talentsAttributedByVersion[version];
    if (!prevData || !currData) {
        _cache.set(version, null);
        return null;
    }

    const result = _diffData(prevData, currData);
    _cache.set(version, result);
    return result;
}

// Compare any two arbitrary versions (not necessarily consecutive).
export function compareVersions(versionA, versionB) {
    const prevData = talentsAttributedByVersion[versionA];
    const currData = talentsAttributedByVersion[versionB];
    if (!prevData || !currData) return {};
    return _diffData(prevData, currData);
}
