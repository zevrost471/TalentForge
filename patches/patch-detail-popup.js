// patch-detail-popup.js — Hover tooltip and click popup for talent change details.

import { formatCooldown, getRangeText, getResourceText, getRequirementText, formatTalentTooltipDescription } from '../db/tooltip-format.js';
import { patchOptions } from '../db/patches.js';

// Build value → full label map (e.g. "1.7" → "Patch 1.7 (Rise of the Blood God)")
const _patchLabel = {};
for (const patches of Object.values(patchOptions)) {
    for (const { value, label } of patches) _patchLabel[value] = label;
}

// ── Detail registry ───────────────────────────────────────────────────────────

// Scoped maps so Browse Patch and Compare Versions don't share IDs.
const _scopeMaps = {};
const _scopeNextIds = {};

export function registerDetail(data, scope) {
    if (!_scopeMaps[scope]) { _scopeMaps[scope] = new Map(); _scopeNextIds[scope] = 0; }
    const id = `${scope}:${_scopeNextIds[scope]++}`;
    _scopeMaps[scope].set(id, data);
    return id;
}

export function clearDetails(scope) {
    if (_scopeMaps[scope]) { _scopeMaps[scope].clear(); _scopeNextIds[scope] = 0; }
}

function _getDetail(id) {
    const sep = id.indexOf(':');
    if (sep === -1) return undefined;
    return _scopeMaps[id.slice(0, sep)]?.get(id);
}

// ── Description resolver ──────────────────────────────────────────────────────

function _getDescForRank(description, rank) {
    if (!description) return '';
    if (typeof description === 'string') return description;
    if (!Array.isArray(description)) return '';
    // Template format: [templateString, valuesObject]
    if (
        description.length === 2 &&
        typeof description[0] === 'string' &&
        description[1] !== null &&
        typeof description[1] === 'object' &&
        !Array.isArray(description[1])
    ) {
        const [tpl, vals] = description;
        return tpl.replace(/\{(\w+)\}/g, (_, k) => {
            const v = vals?.[k];
            if (Array.isArray(v)) return v[Math.max(0, Math.min(rank - 1, v.length - 1))];
            if (v && typeof v === 'object' && v.base !== undefined)
                return (v.base + (v.perRank ?? 0) * (rank - 1)).toFixed(1);
            return v ?? '?';
        });
    }
    // Per-rank string array
    if (description.every(d => typeof d === 'string'))
        return description[Math.max(0, Math.min(rank - 1, description.length - 1))];
    return '';
}

// ── Talent card builder ───────────────────────────────────────────────────────

// LCS word-level diff: returns a highlighted version of `textThis` where tokens
// absent from `textOther` are wrapped in a colored span. Whitespace is preserved.
function _diffDescForSide(textThis, textOther, side) {
    const hlColor = side === 'before' ? '#f87171' : '#4ade80';
    const tokThis  = textThis.match(/\S+|\s+/g) || [];
    const tokOther = textOther.match(/\S+|\s+/g) || [];
    const m = tokThis.length, n = tokOther.length;

    // Build LCS table (bottom-up)
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = m - 1; i >= 0; i--)
        for (let j = n - 1; j >= 0; j--)
            dp[i][j] = tokThis[i] === tokOther[j]
                ? 1 + dp[i + 1][j + 1]
                : Math.max(dp[i + 1][j], dp[i][j + 1]);

    // Backtrack — emit tokens from textThis, highlighting those not in LCS
    let i = 0, j = 0;
    const out = [];
    while (i < m || j < n) {
        if (i < m && j < n && tokThis[i] === tokOther[j]) {
            out.push(tokThis[i]);
            i++; j++;
        } else if (j < n && (i >= m || dp[i][j + 1] >= dp[i + 1][j])) {
            j++; // token only in other — skip (don't emit)
        } else {
            // token only in this — highlight it
            const tok = tokThis[i];
            out.push(tok.trim() ? `<span style="color:${hlColor}">${tok}</span>` : tok);
            i++;
        }
    }
    return out.join('');
}

// diff = { changedFields: Set<string>, side: 'before'|'after', otherTalent: talent } | null
// opts = { maxRanks?: number }
function _buildCard(talent, classKey, expansion, talentNameMap = {}, diff = null, opts = {}) {
    if (!talent) return '';
    const iconSrc = `https://wow.zamimg.com/images/wow/icons/large/${talent.icon}.jpg`;
    const parts = [];

    const hl = diff ? (diff.side === 'before' ? '#f87171' : '#4ade80') : null;
    const c = (field, fallback) => (hl && diff.changedFields.has(field)) ? hl : fallback;

    // Header: icon + name + rank count + active/passive
    const rankStr = `${talent.ranks} rank${talent.ranks !== 1 ? 's' : ''}`;
    const activeStr = talent.isActive ? 'Active' : 'Passive';
    parts.push(`
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
            <div class="metal-frame" style="width:44px;height:44px;border-radius:3px;overflow:hidden;flex-shrink:0">
                <img src="${iconSrc}" alt="${talent.name}" style="width:100%;height:100%;object-fit:cover;display:block" onerror="this.parentElement.style.display='none'">
            </div>
            <div>
                <div style="font-size:15px;font-weight:600;color:#fff;line-height:1.2">${talent.name}</div>
                <div style="font-size:11px;color:#9ca3af;margin-top:3px">Talent &middot; <span style="color:${c('ranks', '#9ca3af')}">${rankStr}</span> &middot; <span style="color:${c('isActive', '#9ca3af')}">${activeStr}</span></div>
            </div>
        </div>`);

    // Active spell stats
    if (talent.isActive) {
        const resource = getResourceText(expansion, classKey, talent.spentResource, talent.absoluteSpent, talent.resourceType);
        const range    = getRangeText(talent.range, talent.minRange, talent.maxRange);
        const cooldown = formatCooldown(talent.cooldown);
        let cast = '';
        if (talent.isInstant || !talent.castTime) cast = 'Instant';
        else if (talent.isChanneled)              cast = `Channeled (${talent.castTime} sec cast)`;
        else if (talent.castTime)                 cast = `${talent.castTime} sec cast`;

        if (resource || range) parts.push(`
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px">
                <span style="color:${c('resource', '#fff')}">${resource}</span><span style="color:${c('range', '#fff')}">${range}</span>
            </div>`);
        if (cast || cooldown) parts.push(`
            <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:3px">
                <span style="color:${c('cast', '#fff')}">${cast}</span><span style="color:${c('cooldown', '#fff')}">${cooldown}</span>
            </div>`);
    }

    // Description — all ranks
    if (talent.description) {
        const descChanged = hl && diff.changedFields.has('description');
        const descBorder  = descChanged ? `;border-left:3px solid ${hl};padding-left:8px` : '';
        parts.push(`<div style="border-top:1px solid rgba(255,255,255,0.08);margin-top:10px;padding-top:10px${descBorder}">`);
        for (let r = 1; r <= Math.min(talent.ranks, opts.maxRanks ?? talent.ranks); r++) {
            const desc = _getDescForRank(talent.description, r);
            if (!desc) continue;
            if (talent.ranks > 1)
                parts.push(`<div style="font-size:11px;color:#6b7280;margin-bottom:3px;margin-top:${r > 1 ? 8 : 0}px">Rank ${r}:</div>`);
            let renderedDesc = desc;
            if (descChanged && diff.otherTalent?.description) {
                if (r <= diff.otherTalent.ranks) {
                    const otherDesc = _getDescForRank(diff.otherTalent.description, r);
                    if (otherDesc && otherDesc !== desc)
                        renderedDesc = _diffDescForSide(desc, otherDesc, diff.side);
                } else {
                    // This rank doesn't exist in the other version — highlight everything
                    renderedDesc = _diffDescForSide(desc, '', diff.side);
                }
            }
            parts.push(formatTalentTooltipDescription(renderedDesc, expansion));
        }
        parts.push(`</div>`);
    }

    // Weapon / form / stance / reagent requirements
    const reqText = getRequirementText(talent, classKey);
    if (reqText) parts.push(`<div style="font-size:11px;color:#9ca3af;margin-top:10px">${reqText}</div>`);

    // Talent prerequisite
    if (talent.requiresTalents) {
        const ids = Array.isArray(talent.requiresTalents) ? talent.requiresTalents : [talent.requiresTalents];
        const names = ids.map(id => talentNameMap[id] ?? id).join(' and ');
        parts.push(`<div style="font-size:11px;color:${c('requiresTalents', '#9ca3af')};margin-top:10px">Requires maximum rank of ${names}</div>`);
    } else {
        parts.push(`<div style="font-size:11px;color:${c('requiresTalents', '#9ca3af')};margin-top:10px">No other talent required</div>`);
    }

    // Position
    parts.push(`<div style="font-size:11px;color:${c('position', '#9ca3af')};margin-top:8px">Row ${talent.row ?? '?'}, Col ${talent.col ?? '?'}</div>`);

    return parts.join('');
}

// ── Popup HTML builder ────────────────────────────────────────────────────────

// Returns the set of talent fields that differ between prev and curr.
// Single source of truth — used by both popup and tooltip for highlighting.
function _computeChangedFields(prev, curr) {
    if (!prev || !curr) return new Set();
    const fields = new Set();
    if (prev.ranks !== curr.ranks) fields.add('ranks');
    if (Boolean(prev.isActive) !== Boolean(curr.isActive)) fields.add('isActive');
    // Compare rendered values to avoid false positives from null vs undefined vs 0
    if (formatCooldown(prev.cooldown) !== formatCooldown(curr.cooldown)) fields.add('cooldown');
    if ((prev.spentResource || null) !== (curr.spentResource || null) ||
        (prev.absoluteSpent || null) !== (curr.absoluteSpent || null) ||
        (prev.resourceType || null) !== (curr.resourceType || null)) fields.add('resource');
    if ((prev.range ?? null) !== (curr.range ?? null) ||
        (prev.minRange ?? null) !== (curr.minRange ?? null) ||
        (prev.maxRange ?? null) !== (curr.maxRange ?? null)) fields.add('range');
    const fmtCast = t => {
        if (t.isInstant || !t.castTime) return 'instant';
        if (t.isChanneled) return `ch:${t.castTime}`;
        return String(t.castTime);
    };
    if (fmtCast(prev) !== fmtCast(curr)) fields.add('cast');
    if (JSON.stringify(prev.description) !== JSON.stringify(curr.description)) fields.add('description');
    if (JSON.stringify(prev.requiresTalents) !== JSON.stringify(curr.requiresTalents)) fields.add('requiresTalents');
    if ((prev.row ?? null) !== (curr.row ?? null) ||
        (prev.col ?? null) !== (curr.col ?? null)) fields.add('position');
    return fields;
}

const TYPE_LABEL = { added: 'New Talent', removed: 'Removed Talent', modified: 'Modified Talent' };
const TYPE_COLOR = { added: '#4ade80', removed: '#f87171', modified: '#fbbf24' };

function _emptySlot(version) {
    const name = version ? (_patchLabel[version] ?? version) : 'this version';
    return `<div style="display:flex;align-items:center;justify-content:center;min-height:80px;color:#4b5563;font-size:12px;font-style:italic">Not in ${name}</div>`;
}

function _versionLabel(version) {
    if (!version) return '';
    return `<div style="font-size:11px;color:#9ca3af;margin-top:3px">${_patchLabel[version] ?? version}</div>`;
}

function _buildPopupHTML(detail) {
    const { type, prev, talent, changes, classKey, expansion, talentNameMap = {}, versionBefore, versionAfter } = detail;

    let content = '';

    if (type === 'modified') {
        const changedFields = _computeChangedFields(prev, talent);
        content = `
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0;align-items:start">
                <div style="background:rgba(96,165,250,0.05);border:1px solid rgba(96,165,250,0.15);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(96,165,250,0.7)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_buildCard(prev, classKey, expansion, talentNameMap, { changedFields, side: 'before', otherTalent: talent })}
                </div>
                <div style="display:flex;align-items:flex-start;justify-content:center;padding:0 14px;padding-top:52px;color:rgba(156,163,175,0.35);font-size:1.1rem">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
                <div style="background:rgba(250,204,21,0.05);border:1px solid rgba(250,204,21,0.15);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(250,204,21,0.6)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap, { changedFields, side: 'after', otherTalent: prev })}
                </div>
            </div>
            ${changes?.length ? `
                <div style="border-top:1px solid rgba(255,255,255,0.07);margin-top:16px;padding-top:14px">
                    <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#6b7280;margin-bottom:8px">Summary of changes</div>
                    ${changes.map(c => `<div style="font-size:12px;color:#9ca3af;margin-bottom:4px;padding-left:8px;border-left:2px solid rgba(251,191,36,0.3)">${c}</div>`).join('')}
                </div>` : ''}`;
    } else if (type === 'added') {
        content = `
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0;align-items:start">
                <div style="background:rgba(96,165,250,0.03);border:1px solid rgba(96,165,250,0.08);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(96,165,250,0.4)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_emptySlot(versionBefore)}
                </div>
                <div style="display:flex;align-items:flex-start;justify-content:center;padding:0 14px;padding-top:52px;color:rgba(156,163,175,0.35);font-size:1.1rem">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
                <div style="background:rgba(74,222,128,0.05);border:1px solid rgba(74,222,128,0.15);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(74,222,128,0.7)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap)}
                </div>
            </div>`;
    } else {
        content = `
            <div style="display:grid;grid-template-columns:1fr auto 1fr;gap:0;align-items:start">
                <div style="background:rgba(248,113,113,0.05);border:1px solid rgba(248,113,113,0.15);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(248,113,113,0.7)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap)}
                </div>
                <div style="display:flex;align-items:flex-start;justify-content:center;padding:0 14px;padding-top:52px;color:rgba(156,163,175,0.35);font-size:1.1rem">
                    <i class="fa-solid fa-arrow-right"></i>
                </div>
                <div style="background:rgba(248,113,113,0.03);border:1px solid rgba(248,113,113,0.08);border-radius:8px;padding:16px">
                    <div style="margin-bottom:12px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(248,113,113,0.4)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_emptySlot(versionAfter)}
                </div>
            </div>`;
    }

    return `
        <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${TYPE_COLOR[type]};margin-bottom:14px">${TYPE_LABEL[type]}</div>
        ${content}`;
}

// ── Hover tooltip ─────────────────────────────────────────────────────────────

function _buildTooltipHTML(detail) {
    const { type, prev, talent, classKey, expansion, talentNameMap = {}, versionBefore, versionAfter } = detail;

    if (type === 'modified') {
        const changedFields = _computeChangedFields(prev, talent);
        return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;min-width:480px;max-width:640px">
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(96,165,250,0.7)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_buildCard(prev, classKey, expansion, talentNameMap, { changedFields, side: 'before', otherTalent: talent }, { maxRanks: 1 })}
                </div>
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(250,204,21,0.6)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap, { changedFields, side: 'after', otherTalent: prev }, { maxRanks: 1 })}
                </div>
            </div>
            <div style="border-top:1px solid rgba(255,255,255,0.07);margin-top:12px;padding-top:10px;font-size:11px;color:#4b5563;text-align:center">Click for full details</div>`;
    }
    if (type === 'added') {
        return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;min-width:480px;max-width:640px">
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(96,165,250,0.4)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_emptySlot(versionBefore)}
                </div>
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(74,222,128,0.7)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap, null, { maxRanks: 1 })}
                </div>
            </div>
            <div style="border-top:1px solid rgba(255,255,255,0.07);margin-top:12px;padding-top:10px;font-size:11px;color:#4b5563;text-align:center">Click for full details</div>`;
    }
    if (type === 'removed') {
        return `
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;min-width:480px;max-width:640px">
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(248,113,113,0.7)">Before</div>
                        ${_versionLabel(versionBefore)}
                    </div>
                    ${_buildCard(talent, classKey, expansion, talentNameMap, null, { maxRanks: 1 })}
                </div>
                <div>
                    <div style="margin-bottom:10px">
                        <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:rgba(248,113,113,0.4)">After</div>
                        ${_versionLabel(versionAfter)}
                    </div>
                    ${_emptySlot(versionAfter)}
                </div>
            </div>
            <div style="border-top:1px solid rgba(255,255,255,0.07);margin-top:12px;padding-top:10px;font-size:11px;color:#4b5563;text-align:center">Click for full details</div>`;
    }
    return '';
}

export function showTooltip(detailId, anchorEl) {
    const detail = _getDetail(detailId);
    const tooltip = document.getElementById('pn-detail-tooltip');
    if (!detail || !tooltip) return;

    tooltip.innerHTML = _buildTooltipHTML(detail);
    tooltip.style.display = 'block';

    // Position below the row, clamped to viewport
    const rect = anchorEl.getBoundingClientRect();
    const tW = tooltip.offsetWidth || 500;
    const tH = tooltip.offsetHeight || 300;
    const margin = 10;

    let top = rect.bottom + 8 + window.scrollY;
    if (rect.bottom + 8 + tH > window.innerHeight) {
        top = rect.top - tH - 8 + window.scrollY;
    }
    let left = rect.left;
    if (left + tW > window.innerWidth - margin) left = window.innerWidth - tW - margin;
    if (left < margin) left = margin;

    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
}

export function hideTooltip() {
    const tooltip = document.getElementById('pn-detail-tooltip');
    if (tooltip) tooltip.style.display = 'none';
}

// ── Click popup ───────────────────────────────────────────────────────────────

export function openPopup(detailId) {
    const detail = _getDetail(detailId);
    const popup  = document.getElementById('pn-detail-popup');
    if (!detail || !popup) return;

    document.getElementById('pn-detail-popup-body').innerHTML = _buildPopupHTML(detail);
    popup.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

export function closePopup() {
    const popup = document.getElementById('pn-detail-popup');
    if (!popup) return;
    popup.style.display = 'none';
    document.body.style.overflow = '';
}

// ── Attach listeners ──────────────────────────────────────────────────────────

export function attachDetailListeners(container) {
    container.querySelectorAll('[data-detail-id]').forEach(el => {
        const id = el.dataset.detailId;
        el.addEventListener('mouseenter', () => showTooltip(id, el));
        el.addEventListener('mouseleave', hideTooltip);
        el.addEventListener('click', (e) => {
            e.stopPropagation();
            hideTooltip();
            openPopup(id);
        });
    });
}

// ── Init ──────────────────────────────────────────────────────────────────────

export function initDetailPopup() {
    const popup = document.getElementById('pn-detail-popup');
    if (!popup) return;

    popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopup(); });

    const btn = document.getElementById('pn-detail-popup-close');
    if (btn) btn.addEventListener('click', closePopup);
}
