// patch-history-view.js
// Renders the patch changes panel in the TC page.

import { getPatchChanges, prevVersionFor } from './patch-history.js';
import { patchOptions } from '../db/patches.js';
import { classColors } from './class-colors.js';

const ICON_BASE = 'https://wow.zamimg.com/images/wow/icons/medium/';
const FALLBACK = `${ICON_BASE}inv_misc_questionmark.jpg`;

function iconHtml(icon, name) {
    const src = `${ICON_BASE}${icon}.jpg`;
    return `<img src="${src}" alt=""
        class="w-7 h-7 rounded border border-gray-700 flex-shrink-0"
        onerror="this.src='${FALLBACK}'">`;
}

function renderTreeSection(treeName, { added, removed, modified }) {
    const rows = [];

    for (const t of added) {
        rows.push(`<div class="flex items-center gap-2 py-0.5">
            ${iconHtml(t.icon, t.name)}
            <span class="text-green-400 text-sm">${t.name}</span>
            <span class="ml-auto text-xs text-green-700 font-semibold uppercase tracking-wide flex-shrink-0">Added</span>
        </div>`);
    }
    for (const t of removed) {
        rows.push(`<div class="flex items-center gap-2 py-0.5">
            ${iconHtml(t.icon, t.name)}
            <span class="text-red-400 text-sm line-through">${t.name}</span>
            <span class="ml-auto text-xs text-red-700 font-semibold uppercase tracking-wide flex-shrink-0">Removed</span>
        </div>`);
    }
    for (const { talent: t, changes } of modified) {
        rows.push(`<div class="flex items-start gap-2 py-0.5">
            ${iconHtml(t.icon, t.name)}
            <div class="min-w-0 flex-1">
                <div class="text-yellow-300 text-sm">${t.name}</div>
                <div class="text-gray-400 text-xs mt-0.5">${changes.join(' · ')}</div>
            </div>
            <span class="ml-2 text-xs text-yellow-800 font-semibold uppercase tracking-wide flex-shrink-0">Modified</span>
        </div>`);
    }

    if (!rows.length) return '';

    return `<div class="mb-3">
        <div class="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">${treeName}</div>
        <div class="pl-2 border-l-2 border-gray-700 space-y-1">${rows.join('')}</div>
    </div>`;
}

function getPatchLabel(version) {
    return Object.values(patchOptions).flat().find(p => p.value === version)?.label ?? version;
}

export function renderPatchHistoryContent(version, classKey) {
    const changes = getPatchChanges(version);

    if (changes === null) {
        return `<p class="text-gray-500 text-sm italic text-center py-2">
            First patch in this expansion — no previous state to compare.
        </p>`;
    }

    if (classKey) {
        const cls = changes[classKey];
        if (!cls) {
            return `<p class="text-gray-500 text-sm italic text-center py-2">
                No talent tree changes for this class in this patch.
            </p>`;
        }
        return Object.entries(cls).map(([t, c]) => renderTreeSection(t, c)).join('');
    }

    if (!Object.keys(changes).length) {
        return `<p class="text-gray-500 text-sm italic text-center py-2">
            No talent tree changes in this patch.
        </p>`;
    }

    return Object.entries(changes).map(([cls, trees]) => {
        const color = classColors[cls] ?? '#ccc';
        const label = cls.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
        const sections = Object.entries(trees).map(([t, c]) => renderTreeSection(t, c)).join('');
        return `<div class="mb-5">
            <div class="text-sm font-bold mb-2" style="color:${color}">${label}</div>
            ${sections}
        </div>`;
    }).join('');
}

export function updatePatchHistoryPanel(version, classKey) {
    const wrapper = document.getElementById('patch-history-wrapper');
    if (!wrapper) return;

    if (!version || !classKey) {
        wrapper.classList.add('hidden');
        return;
    }

    const patchLabel = getPatchLabel(version);
    const prevVersion = prevVersionFor(version);
    const prevLabel = prevVersion ? getPatchLabel(prevVersion) : null;

    const subtitle = prevLabel
        ? `<span class="text-gray-500 text-xs">Changes from ${prevLabel}</span>`
        : '';

    wrapper.classList.remove('hidden');
    wrapper.innerHTML = `<div class="tf-panel-flat rounded-lg p-4">
        <div class="flex items-center gap-3 mb-1">
            <h2 class="text-xl font-semibold text-yellow-400">Patch Changes</h2>
            <span class="text-gray-400 text-sm truncate flex-1">${patchLabel}</span>
            <button id="patch-history-toggle"
                class="text-gray-400 hover:text-yellow-400 transition-colors flex items-center gap-1 text-sm flex-shrink-0"
                aria-expanded="false">
                <span id="patch-history-toggle-label">Show</span>
                <i class="fas fa-chevron-down text-xs transition-transform duration-300" id="patch-history-chevron"></i>
            </button>
        </div>
        ${subtitle ? `<div class="mb-3">${subtitle}</div>` : '<div class="mb-3"></div>'}
        <div id="patch-history-content" class="hidden max-h-96 overflow-y-auto pr-1">
            ${renderPatchHistoryContent(version, classKey)}
        </div>
    </div>`;

    const toggle = wrapper.querySelector('#patch-history-toggle');
    const content = wrapper.querySelector('#patch-history-content');
    const chevron = wrapper.querySelector('#patch-history-chevron');
    const toggleLabel = wrapper.querySelector('#patch-history-toggle-label');

    toggle?.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        content?.classList.toggle('hidden', expanded);
        chevron?.classList.toggle('-rotate-180', !expanded);
        if (toggleLabel) toggleLabel.textContent = expanded ? 'Show' : 'Hide';
    });
}
