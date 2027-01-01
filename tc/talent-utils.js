// talent-utils.js

import { talentsAttributedByVersion } from './base-talents-per-patch.js';

export function removeTalentsById(versionParam, classKey, treeName, idsToRemove) {
    const versions = versionParam.includes('.') ? getVersionsUpTo(versionParam) : [versionParam];

    versions.forEach(version => {
        const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
        if (!tree) return;

        talentsAttributedByVersion[version][classKey][treeName] = tree.filter(
            (talent) => !idsToRemove.includes(talent.id)
        );
    });
}

export function removeTalentsByIdOld(version, classKey, treeName, idsToRemove) {
    const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
    if (!tree) return;

    talentsAttributedByVersion[version][classKey][treeName] = tree.filter(
        (talent) => !idsToRemove.includes(talent.id)
    );
}

export function replaceTalent(versionParam, classKey, treeName, id, newTalentData) {
    const versions = versionParam.includes('.') ? getVersionsUpTo(versionParam) : [versionParam];

    versions.forEach(version => {
        const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
        if (!tree) return;

        const index = tree.findIndex((t) => t.id === id);
        if (index !== -1) {
            tree[index] = { ...tree[index], ...newTalentData };
        }
    });
}

export function replaceTalentOld(version, classKey, treeName, id, newTalentData) {
    const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
    if (!tree) return;

    const index = tree.findIndex((t) => t.id === id);
    if (index !== -1) {
        tree[index] = { ...tree[index], ...newTalentData };
    }
}

export function moveTalent(versionParam, classKey, treeName, id, newRow, newCol) {
    replaceTalent(versionParam, classKey, treeName, id, { row: newRow, col: newCol });
}

export function moveTalentOld(version, classKey, treeName, id, newRow, newCol) {
    replaceTalentOld(version, classKey, treeName, id, { row: newRow, col: newCol });
}

export function insertTalent(versionParam, classKey, treeName, talentData) {
    const versions = versionParam.includes('.') ? getVersionsUpTo(versionParam) : [versionParam];

    versions.forEach(version => {
        const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
        if (!tree) {
            console.warn(`Tree not found: ${version} - ${classKey} - ${treeName}`);
            return;
        }

        if (tree.some((t) => t.id === talentData.id)) {
            console.warn(
                `Talent with id "${talentData.id}" already exists in ${version} - ${classKey} - ${treeName}`
            );
        }

        tree.push(talentData);
    });
}

export function insertTalentOld(version, classKey, treeName, talentData) {
    const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
    if (!tree) {
        console.warn(`Tree not found: ${version} - ${classKey} - ${treeName}`);
        return;
    }

    // Optional: warn if you're overwriting an existing talent
    if (tree.some((t) => t.id === talentData.id)) {
        console.warn(
            `Talent with id "${talentData.id}" already exists in ${version} - ${classKey} - ${treeName}`
        );
    }

    tree.push(talentData);
}

export function bulkInsertTalents(versionParam, classKey, treeName, talentList) {
    talentList.forEach(talent =>
        insertTalent(versionParam, classKey, treeName, talent)
    );
}

export function bulkInsertTalentsOld(version, classKey, treeName, talentList) {
    talentList.forEach(talent =>
        insertTalentOld(version, classKey, treeName, talent)
    );
}

export function replaceTalentTreeOld(version, classKey, treeName, talentSpecs) {
    const tree = talentsAttributedByVersion[version]?.[classKey]?.[treeName];
    if (!tree) return;

    const existingByName = new Map(tree.map(talent => [talent.name.toLowerCase(), talent]));
    const existingByPosition = new Map(tree.map(talent => [`${talent.row}:${talent.col}`, talent]));

    const replacedTree = talentSpecs.map(
        ([id, name, icon, row, col, ranks, requiresTalents]) => ({
            ...(existingByName.get(name.toLowerCase()) || existingByPosition.get(`${row}:${col}`) || {}),
            id: existingByName.get(name.toLowerCase())?.id || id,
            name,
            icon,
            row,
            col,
            ranks,
            requiresTalents: requiresTalents || null,
            description: existingByName.get(name.toLowerCase())?.description
                || existingByPosition.get(`${row}:${col}`)?.description
                || [name],
        })
    );

    for (const talent of replacedTree) {
        if (!talent.requiresTalents) continue;
        const requiredTalent = replacedTree.find(candidate =>
            candidate.id === talent.requiresTalents
            || candidate.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') === talent.requiresTalents
        );
        talent.requiresTalents = requiredTalent?.id || null;
    }

    talentsAttributedByVersion[version][classKey][treeName] = replacedTree;
}

function compareVersionTuples(a, b) {
    const pa = a.split('.').map(s => parseInt(s, 10) || 0);
    const pb = b.split('.').map(s => parseInt(s, 10) || 0);
    const len = Math.max(pa.length, pb.length);
    for (let i = 0; i < len; i++) {
        const diff = (pa[i] || 0) - (pb[i] || 0);
        if (diff !== 0) return diff;
    }
    return 0;
}

// Returns the non-numeric trailing suffix of a version string's last segment,
// e.g. "1.0.0e" → "e", "1.16.1t" → "t", "1.6.0" → "".
function getBranchSuffix(version) {
    return version.split('.').pop().replace(/^\d+/, '');
}

function getVersionsUpTo(versionParam) {
    const targetParts = versionParam.split('.');
    const major = targetParts[0];
    const targetPartsCount = targetParts.length;
    const targetSuffix = getBranchSuffix(versionParam);

    return Object.keys(talentsAttributedByVersion).filter(v => {
        const parts = v.split('.');
        if (parts.length !== targetPartsCount) return false;
        if (parts[0] !== major) return false;
        if (getBranchSuffix(v) !== targetSuffix) return false;
        return compareVersionTuples(v, versionParam) <= 0;
    });
}

function getVersionsFrom(versionParam) {
    const targetParts = versionParam.split('.');
    const major = targetParts[0];
    const targetPartsCount = targetParts.length;
    const targetSuffix = getBranchSuffix(versionParam);

    return Object.keys(talentsAttributedByVersion).filter(v => {
        const parts = v.split('.');
        if (parts.length !== targetPartsCount) return false;
        if (parts[0] !== major) return false;
        if (getBranchSuffix(v) !== targetSuffix) return false;
        return compareVersionTuples(v, versionParam) >= 0;
    });
}

export function removeTalentsByIdFrom(versionParam, classKey, treeName, idsToRemove) {
    getVersionsFrom(versionParam).forEach(version =>
        removeTalentsByIdOld(version, classKey, treeName, idsToRemove)
    );
}

export function replaceTalentFrom(versionParam, classKey, treeName, id, newTalentData) {
    getVersionsFrom(versionParam).forEach(version =>
        replaceTalentOld(version, classKey, treeName, id, newTalentData)
    );
}

export function moveTalentFrom(versionParam, classKey, treeName, id, newRow, newCol) {
    replaceTalentFrom(versionParam, classKey, treeName, id, { row: newRow, col: newCol });
}

export function swapTalentsFrom(versionParam, classKey, treeName1, id1, treeName2, id2) {
    getVersionsFrom(versionParam).forEach(version => {
        const tree1 = talentsAttributedByVersion[version]?.[classKey]?.[treeName1];
        const tree2 = talentsAttributedByVersion[version]?.[classKey]?.[treeName2];
        if (!tree1 || !tree2) return;

        const idx1 = tree1.findIndex(t => t.id === id1);
        const idx2 = tree2.findIndex(t => t.id === id2);
        if (idx1 === -1 || idx2 === -1) return;

        const t1 = tree1[idx1];
        const t2 = tree2[idx2];

        // Move the entire talent objects between trees, each taking the other's grid slot.
        tree1[idx1] = { ...t2, row: t1.row, col: t1.col };
        tree2[idx2] = { ...t1, row: t2.row, col: t2.col };
    });
}

export function insertTalentFrom(versionParam, classKey, treeName, talentData) {
    getVersionsFrom(versionParam).forEach(version =>
        insertTalentOld(version, classKey, treeName, talentData)
    );
}