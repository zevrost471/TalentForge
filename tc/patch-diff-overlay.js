// patch-diff-overlay.js
// Post-render overlay that badges talent cells with their change type (new, reworked, moved)
// and injects greyed-out ghost slots for removed talents.

import { getPatchChanges } from './patch-history.js';
import { patchOptions } from '../db/patches.js';

const ICON_BASE = 'https://wow.zamimg.com/images/wow/icons/medium/';
const FALLBACK   = `${ICON_BASE}inv_misc_questionmark.jpg`;

let _diffMode = false;
let _diffMap  = new Map(); // talentId → { type: 'new'|'reworked'|'moved', changes: string[], patchLabel: string }

export function isDiffMode()         { return _diffMode; }
export function setDiffMode(value)   { _diffMode = !!value; }
export function getDiffInfoForTalent(talentId) { return _diffMap.get(talentId) ?? null; }

// ─── Badge helpers ───────────────────────────────────────────────────────────

const BADGE_CFG = {
    new:      { color: 'diff-badge-new',      symbol: 'N' },
    reworked: { color: 'diff-badge-reworked', symbol: 'R' },
    moved:    { color: 'diff-badge-moved',    symbol: 'M' },
};

function badgeHtml(type, title) {
    const cfg = BADGE_CFG[type] ?? BADGE_CFG.reworked;
    return `<div class="diff-badge ${cfg.color}" title="${title.replace(/"/g, '&quot;')}">${cfg.symbol}</div>`;
}

function getBadgeType(changes) {
    // 'moved' only when every change is a position change, otherwise 'reworked'
    return changes.every(c => c.startsWith('Position:')) ? 'moved' : 'reworked';
}

function getPatchLabel(version) {
    return Object.values(patchOptions).flat().find(p => p.value === version)?.label ?? version;
}

// ─── Main overlay apply/remove ───────────────────────────────────────────────

export function applyDiffOverlay(version, classKey) {
    if (!version || !classKey) return;

    const changes = getPatchChanges(version);
    if (!changes || !changes[classKey]) {
        _diffMap.clear();
        return;
    }

    const patchLabel = getPatchLabel(version);

    // Phase 1: populate _diffMap — no DOM needed, runs even before trees are rendered
    _diffMap.clear();
    for (const [, { added, modified }] of Object.entries(changes[classKey])) {
        for (const t of added)
            _diffMap.set(t.id, { type: 'new', changes: [], patchLabel });
        for (const { talent, changes: ch } of modified)
            _diffMap.set(talent.id, { type: getBadgeType(ch), changes: ch, patchLabel });
    }

    // Phase 2: badge DOM elements — skipped when tree containers don't exist yet
    for (const [treeName, { added, removed, modified }] of Object.entries(changes[classKey])) {
        const treeContainer = document.querySelector(`[data-tree-container="${treeName}"]`);
        if (!treeContainer) continue;

        const addedIds    = new Set(added.map(t => t.id));
        const modifiedMap = new Map(modified.map(({ talent, changes }) => [talent.id, changes]));

        // Badge existing talent wrappers
        for (const wrapper of treeContainer.querySelectorAll('[data-id]')) {
            if (wrapper.classList.contains('diff-ghost')) continue;
            const id = wrapper.dataset.id;
            if (addedIds.has(id)) {
                _addBadge(wrapper, 'new', `New in ${patchLabel}`);
            } else {
                const ch = modifiedMap.get(id);
                if (ch) _addBadge(wrapper, getBadgeType(ch), `Changed in ${patchLabel}: ${ch.join(' · ')}`);
            }
        }

        // Ghost cells for removed talents
        for (const talent of removed) {
            const cell = treeContainer.querySelector(`[data-row="${talent.row}"][data-col="${talent.col}"]`);
            // Skip if cell is occupied by a talent in the current patch
            if (!cell || cell.querySelector('[data-id]:not(.diff-ghost)')) continue;

            const src = `${ICON_BASE}${talent.icon}.jpg`;
            cell.classList.add('diff-ghost-cell');
            cell.innerHTML = `<div class="relative group w-full h-full diff-ghost" data-id="${talent.id}">
                <div class="talent-icon w-full h-full rounded grayscale opacity-35">
                    <img src="${src}" class="w-full h-full rounded" alt="${talent.name}"
                        onerror="this.src='${FALLBACK}'">
                </div>
                <div class="absolute inset-0 rounded flex items-center justify-center pointer-events-none">
                    <i class="fas fa-times text-red-400 text-base"></i>
                </div>
                <div class="hidden group-hover:block absolute right-0 top-0 translate-x-full -translate-y-full z-50
                            p-2 metal-frame rounded text-sm pointer-events-none"
                     style="width:max-content;min-width:200px;max-width:280px;background:rgba(5,5,8,0.9)">
                    <div class="text-red-400 font-semibold">${talent.name}</div>
                    <div class="text-gray-400 text-xs mt-1">Removed in ${patchLabel}</div>
                </div>
            </div>`;
        }
    }
}

export function removeDiffOverlay() {
    _diffMap.clear();
    document.querySelectorAll('.diff-badge').forEach(el => el.remove());
    document.querySelectorAll('.diff-ghost-cell').forEach(cell => {
        cell.innerHTML = '';
        cell.classList.remove('diff-ghost-cell');
    });
}

function _addBadge(wrapper, type, title) {
    wrapper.querySelector('.diff-badge')?.remove();
    wrapper.insertAdjacentHTML('afterbegin', badgeHtml(type, title));
}
