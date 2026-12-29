// patch-notes.js
// Patch Notes page — Browse and Compare modes for talent changes.

import { patchOptions } from '../db/patches.js';
import { getPatchChanges, compareVersions } from '../tc/patch-history.js';
import { classColors } from '../tc/class-colors.js';
import { classes, customClasses } from '../db/classes.js';
import { registerDetail, clearDetails, attachDetailListeners, initDetailPopup } from './patch-detail-popup.js';
import { getExpansionFromPatch } from '../tc/version-util.js';
import { talentsAttributedByVersion } from '../tc/base-talents-per-patch.js';
import '../tc/talent-patch-changes.js';

// Map lowercase_underscore key → display name  e.g. "death_knight" → "Death Knight"
const CLASS_NAMES = Object.fromEntries(
    Object.entries({ ...classes, ...customClasses }).map(([k, v]) => [k.toLowerCase(), v])
);

// Flat ordered list of all patches (for prev-version lookup)
const ALL_PATCHES = Object.values(patchOptions).flat().map(p => p.value);

// Value → full label map (e.g. "1.7.0" → "Patch 1.7.0 (Rise of the Blood God)")
const PATCH_LABELS = Object.fromEntries(Object.values(patchOptions).flat().map(p => [p.value, p.label]));

// ── Expansion label map ──────────────────────────────────────────────────────

const EXPANSION_LABELS = {
    vanilla:   'Vanilla',
    tbc:       'TBC',
    wotlk:     'WotLK',
    cataclysm: 'Cata',
    forever:   'Forever',
    peoples:   'PoA',
    turtlewow: 'Turtle',
    epoch:     'Epoch',
    custom:    'Custom',
};

// ── State ────────────────────────────────────────────────────────────────────

const browseState = {
    expansion: null,
    version:   null,
    classKey:  'all',
    changeType: 'all',
};

const compareState = {
    fromExpansion: null,
    fromVersion:   null,
    toExpansion:   null,
    toVersion:     null,
    classKey:      'all',
};

// ── DOM helpers ──────────────────────────────────────────────────────────────

function iconUrl(icon) {
    return `https://wow.zamimg.com/images/wow/icons/large/${icon}.jpg`;
}

function chipBtn(label, isActive, onClick) {
    const btn = document.createElement('button');
    btn.textContent = label;
    btn.className = `pn-chip ${isActive ? 'pn-chip-active' : ''}`;
    btn.addEventListener('click', onClick);
    return btn;
}

function expansionChips(containerId, activeExpansion, onChange) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    for (const key of Object.keys(patchOptions)) {
        if (!patchOptions[key].length) continue;
        container.appendChild(chipBtn(
            EXPANSION_LABELS[key] ?? key,
            key === activeExpansion,
            () => onChange(key)
        ));
    }
}

function populateVersionSelect(selectId, expansion, selectedValue, disabledUpTo = null) {
    const sel = document.getElementById(selectId);
    sel.innerHTML = '<option value="">— select —</option>';
    if (!expansion) return;
    const disabledIdx = disabledUpTo != null ? ALL_PATCHES.indexOf(disabledUpTo) : -1;
    for (const p of patchOptions[expansion] ?? []) {
        const opt = document.createElement('option');
        opt.value = p.value;
        opt.textContent = p.label;
        if (p.value === selectedValue) opt.selected = true;
        if (disabledIdx >= 0 && ALL_PATCHES.indexOf(p.value) <= disabledIdx) opt.disabled = true;
        sel.appendChild(opt);
    }
}

// ── Class chip set (Compare mode) ───────────────────────────────────────────

function buildClassChips(containerId, activeClass, classKeys, onChange) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    container.appendChild(chipBtn('All', activeClass === 'all', () => onChange('all')));
    for (const key of classKeys) {
        container.appendChild(chipBtn(CLASS_NAMES[key] ?? key, key === activeClass, () => onChange(key)));
    }
}

// ── Class buttons (Browse mode) ──────────────────────────────────────────────

function _classIconUrl(className, expansion) {
    const overrides = {
        'Marksman':     'classicon_hunter',
        'Tinker':       'inv_10_engineering_manufacturedparts_gear_uprez',
        'Witch Doctor': 'inv_staff_goldfeathered_01',
        'Runemaster':   'spell_fire_sealoffire',
    };
    if (className === 'Hunter' && expansion === 'peoples') overrides['Hunter'] = 'inv_spear_02';
    const key = overrides[className] ?? `classicon_${className.toLowerCase().replace(/\s+/g, '')}`;
    return `https://wow.zamimg.com/images/wow/icons/large/${key}.jpg`;
}

function buildClassButtons(containerId, activeClass, classKeys, expansion, onChange) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    if (!classKeys.length) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');

    // "All" button (no icon)
    const allBtn = document.createElement('button');
    allBtn.className = [
        'px-3 py-1.5 rounded border text-sm transition-colors',
        activeClass === 'all'
            ? 'border-yellow-600/70 bg-yellow-900/20 text-gray-100'
            : 'border-gray-700/50 bg-black/20 text-gray-400 hover:text-gray-200 hover:border-gray-600/60',
    ].join(' ');
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', () => onChange('all'));
    container.appendChild(allBtn);

    for (const key of classKeys) {
        const name = CLASS_NAMES[key] ?? key;
        const iconUrl = _classIconUrl(name, expansion);
        const isActive = key === activeClass;
        const btn = document.createElement('button');
        btn.className = [
            'flex items-center gap-2 px-3 py-1.5 rounded border text-sm transition-colors',
            isActive
                ? 'border-yellow-600/70 bg-yellow-900/20 text-gray-100'
                : 'border-gray-700/50 bg-black/20 text-gray-400 hover:text-gray-200 hover:border-gray-600/60',
        ].join(' ');
        btn.innerHTML = `<div class="metal-frame flex-shrink-0" style="width:20px;height:20px;border-radius:3px;overflow:hidden"><img src="${iconUrl}" alt="${name}" style="width:100%;height:100%;object-fit:cover;display:block"></div><span>${name}</span>`;
        btn.addEventListener('click', () => onChange(key));
        container.appendChild(btn);
    }
}

// ── Talent card ──────────────────────────────────────────────────────────────

function talentMiniCard(talent, variant = '') {
    // variant: '' | 'added' | 'removed' | 'modified-new' | 'modified-old'
    const borderColor = {
        added:        'border-green-600',
        removed:      'border-red-700',
        'modified-new': 'border-yellow-600',
        'modified-old': 'border-gray-600',
    }[variant] ?? 'border-gray-600';

    const opacity = variant === 'removed' || variant === 'modified-old' ? 'opacity-60' : '';

    return `
        <div class="flex items-center gap-2 rounded px-2 py-1.5 bg-black/30 border ${borderColor} ${opacity} min-w-0">
            <div class="metal-frame flex-shrink-0" style="width:32px;height:32px;border-radius:3px;overflow:hidden">
                <img src="${iconUrl(talent.icon)}" alt="${talent.name}"
                     style="width:100%;height:100%;object-fit:cover;display:block"
                     onerror="this.parentElement.style.display='none'">
            </div>
            <div class="min-w-0">
                <div class="text-sm font-medium text-gray-100 truncate">${talent.name}</div>
                <div class="text-xs text-gray-400">${talent.ranks} rank${talent.ranks !== 1 ? 's' : ''} · row ${talent.row}, col ${talent.col}</div>
            </div>
        </div>
    `;
}

function talentEmptySlot() {
    return `<div class="flex items-center justify-center rounded px-2 py-1.5 bg-black/10 border border-dashed border-gray-700 min-w-0 h-12 opacity-40 text-gray-600 text-xs italic">—</div>`;
}

// ── Browse results renderer ───────────────────────────────────────────────────

function renderBrowseResults(changes) {
    const container = document.getElementById('pn-browse-results');
    clearDetails('browse');
    const expansion = getExpansionFromPatch(browseState.version) ?? browseState.expansion ?? 'vanilla';
    const versionAfter = browseState.version;
    const versionBefore = ALL_PATCHES[ALL_PATCHES.indexOf(versionAfter) - 1] ?? null;

    // Build id→name lookup for talent prerequisite resolution
    const _versionData = talentsAttributedByVersion[browseState.version] ?? {};
    const talentNameMap = {};
    for (const classData of Object.values(_versionData)) {
        for (const talents of Object.values(classData)) {
            for (const t of talents) talentNameMap[t.id] = t.name;
        }
    }

    if (!changes || !Object.keys(changes).length) {
        container.innerHTML = `
            <div class="tf-panel-flat rounded p-8 text-center text-gray-500">
                <i class="fa-solid fa-check-circle text-2xl mb-2 opacity-30"></i>
                <p>No talent changes recorded for this version.</p>
            </div>`;
        return;
    }

    const { classKey, changeType } = browseState;
    const sections = [];

    const classKeys = classKey === 'all'
        ? Object.keys(changes)
        : (changes[classKey] ? [classKey] : []);

    for (const cls of classKeys) {
        const treeData = changes[cls];
        const treeSections = [];

        for (const [tree, { added, removed, modified }] of Object.entries(treeData)) {
            const rows = [];

            if (changeType === 'all' || changeType === 'added') {
                for (const t of added) {
                    rows.push(`
                        <div class="flex items-start gap-2 py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'added', talent: t, classKey: cls, expansion, talentNameMap, versionBefore, versionAfter }, 'browse')}">
                            <span class="pn-badge pn-badge-added flex-shrink-0 mt-1">New</span>
                            <div class="flex-1 min-w-0">
                                ${talentMiniCard(t, 'added')}
                                <p class="text-xs text-gray-500 mt-1 pl-1">New Talent</p>
                            </div>
                        </div>`);
                }
            }

            if (changeType === 'all' || changeType === 'removed') {
                for (const t of removed) {
                    rows.push(`
                        <div class="flex items-start gap-2 py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'removed', talent: t, classKey: cls, expansion, talentNameMap, versionBefore, versionAfter }, 'browse')}">
                            <span class="pn-badge pn-badge-removed flex-shrink-0 mt-1">Out</span>
                            <div class="flex-1 min-w-0">
                                ${talentMiniCard(t, 'removed')}
                                <p class="text-xs text-gray-500 mt-1 pl-1">Removed Talent</p>
                            </div>
                        </div>`);
                }
            }

            if (changeType === 'all' || changeType === 'modified') {
                for (const { prev, talent, changes: ch } of modified) {
                    rows.push(`
                        <div class="flex items-start gap-2 py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'modified', prev, talent, changes: ch, classKey: cls, expansion, talentNameMap, versionBefore, versionAfter }, 'browse')}">
                            <span class="pn-badge pn-badge-modified flex-shrink-0 mt-1">Edit</span>
                            <div class="flex-1 min-w-0">
                                ${talentMiniCard(talent, 'modified-new')}
                                <ul class="mt-1 space-y-0.5">
                                    ${ch.map(c => `<li class="text-xs text-gray-400 pl-1 before:content-['•'] before:mr-1.5 before:text-yellow-700">${c}</li>`).join('')}
                                </ul>
                            </div>
                        </div>`);
                }
            }

            if (rows.length) {
                treeSections.push(`
                    <div class="mb-3">
                        <div class="flex items-center gap-2 mb-1.5">
                            <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider flex-shrink-0">${tree}</span>
                            <div class="flex-1 h-px bg-gray-700/40"></div>
                        </div>
                        <div class="rounded bg-black/20 px-3 py-1">${rows.join('')}</div>
                    </div>`);
            }
        }

        if (treeSections.length) {
            const totalAdded    = Object.values(treeData).reduce((n, t) => n + t.added.length, 0);
            const totalRemoved  = Object.values(treeData).reduce((n, t) => n + t.removed.length, 0);
            const totalModified = Object.values(treeData).reduce((n, t) => n + t.modified.length, 0);
            const badge = (n, type, sym) => n ? `<span class="pn-badge pn-badge-${type}">${sym}${n}</span>` : '';

            sections.push(`
                <div class="pt-3 pb-3 border-b border-gray-800/50 last:border-b-0 last:pb-0">
                    <div class="flex items-center gap-2 mb-3">
                        <span class="text-sm font-semibold" style="color:${classColors[cls] || '#e5e7eb'}">${CLASS_NAMES[cls] ?? cls}</span>
                        <div class="flex gap-1.5 ml-auto items-center">
                            ${badge(totalAdded,    'added',    '+')}
                            ${badge(totalRemoved,  'removed',  '−')}
                            ${badge(totalModified, 'modified', '~')}
                        </div>
                    </div>
                    ${treeSections.join('')}
                </div>`);
        }
    }

    container.innerHTML = sections.length ? sections.join('') : `
        <div class="py-6 text-center text-gray-600">
            <p>No changes match the current filters.</p>
        </div>`;
    attachDetailListeners(container);
}

// ── Compare results renderer ──────────────────────────────────────────────────

function renderCompareResults(vA, vB, diff) {
    const container = document.getElementById('pn-compare-results');
    clearDetails('compare');

    if (!diff || !Object.keys(diff).length) {
        container.innerHTML = `
            <div class="tf-panel-flat rounded p-8 text-center text-gray-500">
                <i class="fa-solid fa-equals text-2xl mb-2 opacity-30"></i>
                <p>No talent differences found between these two versions.</p>
            </div>`;
        return;
    }

    const expansion = getExpansionFromPatch(vB) ?? getExpansionFromPatch(vA) ?? 'vanilla';
    const talentNameMap = {};
    for (const versionData of [talentsAttributedByVersion[vA] ?? {}, talentsAttributedByVersion[vB] ?? {}]) {
        for (const classData of Object.values(versionData)) {
            for (const talents of Object.values(classData)) {
                for (const t of talents) talentNameMap[t.id] = t.name;
            }
        }
    }

    const { classKey } = compareState;
    const classKeys = classKey === 'all'
        ? Object.keys(diff)
        : (diff[classKey] ? [classKey] : []);

    const sections = [];
    for (const cls of classKeys) {
        const treeData = diff[cls];
        const rows = [];

        for (const [tree, { added, removed, modified }] of Object.entries(treeData)) {
            const treeRows = [];

            for (const t of added) {
                treeRows.push(`
                    <div class="grid grid-cols-2 items-start gap-2 py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'added', talent: t, classKey: cls, expansion, talentNameMap, versionBefore: vA, versionAfter: vB }, 'compare')}">
                        <div>${talentEmptySlot()}</div>
                        <div>
                            ${talentMiniCard(t, 'added')}
                            <p class="text-xs text-gray-500 mt-1 pl-1">New Talent</p>
                        </div>
                    </div>`);
            }

            for (const t of removed) {
                treeRows.push(`
                    <div class="grid grid-cols-2 items-start gap-2 py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'removed', talent: t, classKey: cls, expansion, talentNameMap, versionBefore: vA, versionAfter: vB }, 'compare')}">
                        <div>
                            ${talentMiniCard(t, 'removed')}
                            <p class="text-xs text-gray-500 mt-1 pl-1">Removed Talent</p>
                        </div>
                        <div>${talentEmptySlot()}</div>
                    </div>`);
            }

            for (const { prev, talent, changes: ch } of modified) {
                const prevCard = prev ? talentMiniCard(prev, 'modified-old') : talentEmptySlot();
                treeRows.push(`
                    <div class="py-1.5 border-b border-gray-700/20 cursor-pointer hover:bg-white/[0.03] rounded transition-colors" data-detail-id="${registerDetail({ type: 'modified', prev, talent, changes: ch, classKey: cls, expansion, talentNameMap, versionBefore: vA, versionAfter: vB }, 'compare')}">
                        <div class="grid grid-cols-2 items-start gap-2 mb-1">
                            <div>${prevCard}</div>
                            <div>${talentMiniCard(talent, 'modified-new')}</div>
                        </div>
                        <ul class="flex flex-wrap gap-x-4 gap-y-0.5 pl-1">
                            ${ch.map(c => `<li class="text-xs text-gray-400 before:content-['•'] before:mr-1 before:text-yellow-700">${c}</li>`).join('')}
                        </ul>
                    </div>`);
            }

            if (treeRows.length) {
                rows.push(`
                    <div class="mb-3">
                        <div class="flex items-center gap-2 mb-1.5">
                            <span class="text-xs font-semibold text-gray-500 uppercase tracking-wider flex-shrink-0">${tree}</span>
                            <div class="flex-1 h-px bg-gray-700/40"></div>
                        </div>
                        <div class="rounded bg-black/20 px-3 py-0">${treeRows.join('')}</div>
                    </div>`);
            }
        }

        if (rows.length) {
            const tAdded    = Object.values(treeData).reduce((n, t) => n + t.added.length, 0);
            const tRemoved  = Object.values(treeData).reduce((n, t) => n + t.removed.length, 0);
            const tModified = Object.values(treeData).reduce((n, t) => n + t.modified.length, 0);
            const badge = (n, type, sym) => n ? `<span class="pn-badge pn-badge-${type}">${sym}${n}</span>` : '';

            sections.push(`
                <div class="tf-panel-flat rounded p-4">
                    <div class="flex items-center gap-2 pb-2 mb-3 border-b border-gray-700/40">
                        <span class="text-sm font-semibold" style="color:${classColors[cls] || '#e5e7eb'}">${CLASS_NAMES[cls] ?? cls}</span>
                        <div class="flex gap-1.5 ml-auto items-center">
                            ${badge(tAdded, 'added', '+')}
                            ${badge(tRemoved, 'removed', '−')}
                            ${badge(tModified, 'modified', '~')}
                        </div>
                    </div>
                    ${rows.join('')}
                </div>`);
        }
    }

    // Column headers
    const header = `
        <div class="grid grid-cols-2 gap-3 mb-3">
            <div class="rounded px-2.5 py-1.5 bg-blue-900/10 border border-blue-900/30 text-xs font-semibold text-blue-400">
                <i class="fa-solid fa-left-long mr-1 opacity-70"></i>${PATCH_LABELS[vA] ?? vA}
            </div>
            <div class="rounded px-2.5 py-1.5 bg-yellow-900/10 border border-yellow-900/30 text-xs font-semibold text-yellow-400">
                <i class="fa-solid fa-right-long mr-1 opacity-70"></i>${PATCH_LABELS[vB] ?? vB}
            </div>
        </div>`;

    container.innerHTML = sections.length
        ? header + sections.join('')
        : `<div class="tf-panel-flat rounded p-8 text-center text-gray-500"><p>No changes match the current filters.</p></div>`;
    attachDetailListeners(container);
}

// ── Shared: collect all classes visible across both mode diffs ────────────────

function classesInDiff(diff) {
    return Object.keys(diff ?? {});
}

// ── Browse mode init & wiring ─────────────────────────────────────────────────

function refreshBrowseClassChips(cls) {
    const changes = browseState.version ? getPatchChanges(browseState.version) : null;
    const allCls = classesInDiff(changes);
    browseState.classKey = cls;
    buildClassButtons('browse-class-buttons', cls, allCls, browseState.expansion, refreshBrowseClassChips);
    if (browseState.version) renderBrowseResults(changes);
}

function initBrowseMode() {
    // Expansion chips
    expansionChips('browse-expansion-chips', browseState.expansion, (exp) => {
        browseState.expansion = exp;
        browseState.version = null;
        browseState.classKey = 'all';
        populateVersionSelect('browse-version-select', exp, null);
        document.getElementById('browse-version-wrapper').classList.remove('hidden');
        document.getElementById('browse-class-buttons').innerHTML = '';
        document.getElementById('pn-browse-talent-section').classList.add('hidden');
        document.getElementById('pn-browse-empty-msg').textContent = 'Select a version above to view talent changes.';
        document.getElementById('pn-browse-empty').classList.remove('hidden');
        initBrowseMode();
    });

    populateVersionSelect('browse-version-select', browseState.expansion, browseState.version);

    // Version change
    document.getElementById('browse-version-select').onchange = (e) => {
        browseState.version = e.target.value || null;
        browseState.classKey = 'all';
        const changes = browseState.version ? getPatchChanges(browseState.version) : null;
        const cls = classesInDiff(changes);
        const hasVersion = !!browseState.version;
        buildClassButtons('browse-class-buttons', 'all', cls, browseState.expansion, refreshBrowseClassChips);
        document.getElementById('pn-browse-empty').classList.toggle('hidden', hasVersion);
        document.getElementById('pn-browse-talent-section').classList.toggle('hidden', !hasVersion);
        if (hasVersion) renderBrowseResults(changes);
    };

    // Type chips
    document.getElementById('browse-type-chips').querySelectorAll('.pn-chip-type').forEach(btn => {
        btn.onclick = () => {
            document.querySelectorAll('.pn-chip-type').forEach(b => b.classList.remove('pn-chip-active'));
            btn.classList.add('pn-chip-active');
            browseState.changeType = btn.dataset.type;
            if (browseState.version) renderBrowseResults(getPatchChanges(browseState.version));
        };
    });
}

// ── Compare mode init & wiring ────────────────────────────────────────────────

function refreshCompareClassChips(cls) {
    const { fromVersion, toVersion } = compareState;
    if (!fromVersion || !toVersion) return;
    const diff = compareVersions(fromVersion, toVersion);
    compareState.classKey = cls;
    buildClassChips('compare-class-chips', cls, classesInDiff(diff), refreshCompareClassChips);
    renderCompareResults(fromVersion, toVersion, diff);
}

function makeVersionChanger(expansionChipsId, versionSelectId, versionWrapperId, stateExpKey, stateVerKey, disabledUpToFn = null) {
    expansionChips(expansionChipsId, compareState[stateExpKey], (exp) => {
        compareState[stateExpKey] = exp;
        compareState[stateVerKey] = null;
        populateVersionSelect(versionSelectId, exp, null, disabledUpToFn?.());
        document.getElementById(versionWrapperId).classList.remove('hidden');
        makeVersionChanger(expansionChipsId, versionSelectId, versionWrapperId, stateExpKey, stateVerKey, disabledUpToFn);
    });
    populateVersionSelect(versionSelectId, compareState[stateExpKey], compareState[stateVerKey], disabledUpToFn?.());
    document.getElementById(versionSelectId).onchange = (e) => {
        compareState[stateVerKey] = e.target.value || null;
    };
}

function initCompareMode() {
    const toPanel = document.getElementById('compare-to-panel');
    const setToPanelEnabled = (enabled) => {
        toPanel.classList.toggle('opacity-40', !enabled);
        toPanel.classList.toggle('pointer-events-none', !enabled);
    };

    makeVersionChanger('compare-from-expansion-chips', 'compare-from-version', 'compare-from-version-wrapper', 'fromExpansion', 'fromVersion');
    makeVersionChanger('compare-to-expansion-chips', 'compare-to-version', 'compare-to-version-wrapper', 'toExpansion', 'toVersion', () => compareState.fromVersion);

    // When From version changes, re-populate To to apply/clear disabled options and toggle To panel.
    // Use addEventListener so makeVersionChanger's recursive onchange re-assignment can't overwrite this.
    document.getElementById('compare-from-version').addEventListener('change', () => {
        setToPanelEnabled(!!compareState.fromVersion);
        populateVersionSelect('compare-to-version', compareState.toExpansion, compareState.toVersion, compareState.fromVersion);
    });

    setToPanelEnabled(!!compareState.fromVersion);

    document.getElementById('compare-class-chips').innerHTML = '';

    document.getElementById('compare-run-btn').onclick = () => {
        const { fromVersion, toVersion } = compareState;
        if (!fromVersion || !toVersion) {
            document.getElementById('pn-compare-results').innerHTML = `
                <div class="tf-panel-flat rounded-lg p-8 text-center text-gray-400">
                    <p>Please select both a "From" and a "To" version.</p>
                </div>`;
            return;
        }
        if (fromVersion === toVersion) {
            document.getElementById('pn-compare-results').innerHTML = `
                <div class="tf-panel-flat rounded-lg p-8 text-center text-gray-400">
                    <p>The two versions are identical. Select different versions to compare.</p>
                </div>`;
            return;
        }

        const diff = compareVersions(fromVersion, toVersion);
        compareState.classKey = 'all';
        buildClassChips('compare-class-chips', 'all', classesInDiff(diff), refreshCompareClassChips);
        document.getElementById('compare-class-filter').classList.remove('hidden');
        renderCompareResults(fromVersion, toVersion, diff);
    };
}

// ── Mode tab switcher ─────────────────────────────────────────────────────────

function initModeTabs() {
    const browseBtn  = document.getElementById('mode-browse');
    const compareBtn = document.getElementById('mode-compare');
    const browsePanel  = document.getElementById('pn-browse-panel');
    const comparePanel = document.getElementById('pn-compare-panel');

    function activeBtnClasses()   { return ['text-yellow-400', 'border-b-2', 'border-yellow-400']; }
    function inactiveBtnClasses() { return ['text-gray-400', 'hover:text-yellow-400']; }

    browseBtn.addEventListener('click', () => {
        browsePanel.classList.remove('hidden');
        comparePanel.classList.add('hidden');
        browseBtn.classList.add(...activeBtnClasses());
        browseBtn.classList.remove(...inactiveBtnClasses());
        compareBtn.classList.remove(...activeBtnClasses());
        compareBtn.classList.add(...inactiveBtnClasses());
    });

    compareBtn.addEventListener('click', () => {
        comparePanel.classList.remove('hidden');
        browsePanel.classList.add('hidden');
        compareBtn.classList.add(...activeBtnClasses());
        compareBtn.classList.remove(...inactiveBtnClasses());
        browseBtn.classList.remove(...activeBtnClasses());
        browseBtn.classList.add(...inactiveBtnClasses());
    });
}

// ── Entry point ───────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
    initModeTabs();
    initBrowseMode();
    initCompareMode();
    initDetailPopup();
});
