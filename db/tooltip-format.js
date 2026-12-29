// tooltip-format.js
// Builds tooltip HTML for db related list items, matching the TC tooltip visual format.

// Cooldown line (e.g. "6 sec cooldown", "1.5 min cooldown").
export function formatCooldown(cd) {
    if (!cd) return '';
    if (cd >= 3600) return cd % 3600 === 0 ? `${cd / 3600} hr cooldown` : `${(cd / 3600).toFixed(1)} hr cooldown`;
    if (cd >= 60)   return cd % 60 === 0   ? `${cd / 60} min cooldown`  : `${(cd / 60).toFixed(1)} min cooldown`;
    return `${cd} sec cooldown`;
}

// Range line (e.g. "Melee Range", "30 yd range", "5 - 30 yd range").
export function getRangeText(range, minRange, maxRange) {
    if (range === null && minRange && maxRange) return `${minRange} - ${maxRange} yd range`;
    if (range === 0) return 'Melee Range';
    if (range > 200) return 'Unlimited range';
    if (range > 0)   return `${range} yd range`;
    return '';
}

// Resource cost line (e.g. "15 Rage", "80 Mana", "11% of base mana").
// For talent data: use exported getResourceText (reads absoluteSpent).
// For ability/spell data: use this internal variant (reads percentageOfBaseMana).
function getResourceTextForAbility(classKey, spentResource, percentageOfBaseMana, resourceType, expansion) {
    if (!spentResource) return '';
    switch (classKey) {
        case 'warrior':
            return `${spentResource} Rage`;
        case 'rogue':
            return `${spentResource} Energy`;
        case 'death_knight':
            return `${spentResource} Runic Power`;
        case 'hunter':
            if (expansion === 'cataclysm') return `${spentResource} Focus`;
            break; // fall through to mana default
        case 'druid':
            if (resourceType === 2) return `${spentResource} Rage`; // Rage for druids (Feral)
            if (resourceType === 3) return `${spentResource} Energy`;
            break; // fall through to mana default
    }
    return percentageOfBaseMana
        ? `${spentResource}% of base mana`
        : `${spentResource} Mana`;
}

// Resource cost line for talent data (reads absoluteSpent from base-talents.js).
// absoluteSpent: false (or absent) → "X% of base mana"; true → "X Mana".
export function getResourceText(expansion, classKey, spentResource, absoluteSpent, resourceType) {
    if (!spentResource) return "";
    switch (classKey) {
        case "warrior":
            return `${spentResource} Rage`;
        case "rogue":
            return `${spentResource} Energy`;
        case "death_knight":
            return `${spentResource} Runic Power`;
        case "hunter":
            if (expansion === "cataclysm") return `${spentResource} Focus`;
            break; // fall through to mana default
        case "druid":
            if (resourceType === 2) return `${spentResource} Rage`; // Rage for druids (Feral)
            if (resourceType === 3) return `${spentResource} Energy`;
            break; // fall through to mana default
    }
    // If absoluteSpent is true → show absolute mana cost
    if (absoluteSpent) return `${spentResource} Mana`;
    // Otherwise → show percentage-based mana cost
    return `${spentResource}% of base mana`;
}

// Weapon / form / stance / reagent requirement lines. `classKey` uses underscores ('death_knight').
export function getRequirementText(ab, classKey) {
    const requirements = [];

    // Weapon requirements
    if (ab.requiresWeapon === 1) requirements.push('Requires Melee Weapon');
    if (ab.requiresWeapon === 2) requirements.push('Requires Ranged Weapon');
    if (!ab.requiresWeapon && ab.requires1HWeapon) requirements.push('Requires One-Handed Melee Weapon');

    // Shield requirement
    if (ab.requiresShield) requirements.push('Requires Shield');

    // Druid forms
    if (classKey === 'druid') {
        const druidForms = [];
        if (ab.requiresCatForm)      druidForms.push('Cat Form');
        if (ab.requiresBearForm)     druidForms.push('Bear Form');
        if (ab.requiresDireBearForm) druidForms.push('Dire Bear Form');
        if (ab.requiresMoonkinForm)  druidForms.push('Moonkin Form');
        if (druidForms.length > 0)   requirements.push(`Requires ${druidForms.join(', ')}`);
    }

    // Warrior stances
    if (classKey === 'warrior') {
        const stanceMap = { 1: 'Battle Stance', 2: 'Defensive Stance', 3: 'Berserker Stance' };
        const stances = Array.isArray(ab.requiresStance)
            ? ab.requiresStance.map(s => stanceMap[s]).filter(Boolean)
            : ab.requiresStance ? [stanceMap[ab.requiresStance]].filter(Boolean) : [];
        if (stances.length > 0) requirements.push(`Requires ${stances.join(', ')}`);
    }

    // Priest shadowform
    if (classKey === 'priest' && ab.requiresShadowform) requirements.push('Requires Shadowform');

    // Rogue stealth
    if (classKey === 'rogue' && ab.requiresStealth) requirements.push('Requires Stealth');

    // Warlock reagents
    if (classKey === 'warlock' && ab.requiresSoulShard) requirements.push('Reagents:<br>&nbsp;&nbsp;Soul Shard');

    // Item reagents. Each entry is a string, or { name, count } for quantities > 1.
    if (ab.reagents) {
        const reagents = (Array.isArray(ab.reagents) ? ab.reagents : [ab.reagents]).map(r =>
            typeof r === 'string' ? r : (r.count > 1 ? `${r.name} (${r.count})` : r.name)
        );
        if (reagents.length) {
            requirements.push(`Reagents:<br>&nbsp;&nbsp;${reagents.join(', ')}`);
        }
    }

    // Shaman tools
    if (classKey === 'shaman') {
        if (ab.requiresWaterTotem) requirements.push('Tools:<br>&nbsp;&nbsp;Water Totem');
        if (ab.requiresFireTotem)  requirements.push('Tools:<br>&nbsp;&nbsp;Fire Totem');
        if (ab.requiresAirTotem)   requirements.push('Tools:<br>&nbsp;&nbsp;Air Totem');
        if (ab.requiresEarthTotem) requirements.push('Tools:<br>&nbsp;&nbsp;Earth Totem');
    }

    return requirements.join('<br>');
}

function buildActiveRows(ab, classKey, expansion) {
    const lines = [];
    const isPercentageMana = ab.percentageOfBaseMana ?? (ab.absoluteSpent === false);
    const resourceText = getResourceTextForAbility(classKey, ab.spentResource, isPercentageMana, ab.resourceType, expansion);
    const rangeText = getRangeText(ab.range, ab.minRange, ab.maxRange);
    if (resourceText && rangeText) {
        lines.push(`<div class="flex justify-between text-sm text-white"><span>${resourceText}</span><span>${rangeText}</span></div>`);
    } else if (resourceText) {
        lines.push(`<div class="text-sm text-white">${resourceText}</div>`);
    } else if (rangeText) {
        lines.push(`<div class="text-sm text-white">${rangeText}</div>`);
    }
    let castText = '';
    if (ab.nextMelee) {
        castText = 'Next Melee';
    } else if (ab.isInstant || !ab.castTime) {
        castText = 'Instant'; // 'Instant cast'
    } else if (ab.isChanneled) {
        const castDur = ab.castTime % 60 === 0 ? `${ab.castTime / 60} min` : `${ab.castTime} sec`;
        castText = `Channeled (${castDur} cast)`;
    } else {
        castText = ab.castTime % 60 === 0 ? `${ab.castTime / 60} min cast` : `${ab.castTime} sec cast`;
    }
    const cooldownText = formatCooldown(ab.cooldown);
    lines.push(`<div class="flex justify-between text-sm text-white"><span>${castText}</span><span>${cooldownText}</span></div>`);
    return lines;
}

export function buildAbilityTooltip(ab, className, expansion) {
    // Match TC classKey convention: lowercase with underscores ('death_knight')
    const classKey = className.toLowerCase().replace(/\s+/g, '_');
    const lines = [];

    lines.push(`<div class="text-[15px] text-white">${ab.name}</div>`);

    if (ab.type === 'talent') {
        lines.push(`<div class="text-sm text-gray-400">Talent</div>`);
    }

    if (ab.isActive) {
        lines.push(...buildActiveRows(ab, classKey, expansion));
    }

    if (className) {
        lines.push(`<div class="text-sm text-white">Requires ${className}</div>`);
    }
    if (ab.requiresLevel) {
        lines.push(`<div class="text-sm text-white">Requires Level ${ab.requiresLevel}</div>`);
    }

    const reqText = getRequirementText(ab, classKey);
    if (reqText) {
        lines.push(`<div class="text-sm text-white">${reqText}</div>`);
    }

    if (ab.description) {
        const raw = Array.isArray(ab.description) ? ab.description.join('<br>') : ab.description;
        let descHtml = raw;
        if (ab.scaling) {
            const maxLevelByExpansion = { vanilla: 60, tbc: 70, wotlk: 80, cataclysm: 85 };
            const level = maxLevelByExpansion[expansion] ?? 60;
            for (const [key, fn] of Object.entries(ab.scaling)) {
                if (typeof fn === 'function') {
                    descHtml = descHtml.replace(new RegExp(`\\{\\{${key}\\}\\}`, 'g'), fn(level) ?? '?');
                }
            }
        }
        lines.push(formatTalentTooltipDescription(descHtml, expansion));
    }

    return lines.join('\n');
}

function parseTooltipLines(html) {
    return html.replace(/<br\s*\/?>/gi, '\n')
               .split('\n')
               .map(l => l.trim());
}

function isSubheaderLine(line, expansion) {
    if (expansion !== 'cataclysm') return false;
    if (/[.!?:]$/.test(line)) return false;
    if (line.startsWith('-')) return false;
    if (/^\d/.test(line)) return false;
    if (!/[a-zA-Z]/.test(line)) return false;
    if (line.length > 55) return false;
    return true;
}

export function formatTalentTooltipDescription(html, expansion) {
    const lines = parseTooltipLines(html);
    const out = [];
    for (const line of lines) {
        if (!line) { out.push('<br>'); continue; }
        out.push(isSubheaderLine(line, expansion)
            ? `<div class="text-sm text-white">${line}</div>`
            : `<div class="text-sm text-yellow-300">${line}</div>`);
    }
    return out.join('\n');
}