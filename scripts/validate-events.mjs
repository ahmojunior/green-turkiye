// ---------------------------------------------------------------------------
// Event data validator. Run by `npm run validate:events`, and in CI before the
// build.
//
// The game is used by students, so the bar is: an event may not make a factual
// claim the repository cannot back up, and it may not sit on the map in a place
// that does not exist. This script enforces that mechanically, because 120
// hand-written objects in three languages are not reviewable by eye.
// ---------------------------------------------------------------------------
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import ts from 'typescript';

const LANGS = ['tr', 'en', 'de'];

const POLLUTION_TAGS = [
    'air', 'water', 'marine', 'groundwater', 'soil', 'waste',
    'biodiversity', 'energy', 'landuse', 'hazard', 'heritage', 'noise', 'light',
];

const SOURCE_STATUSES = ['verified', 'partly-verified'];

// The data files are TypeScript, so transpile them in memory and import the
// result. They only ever `import type`, which transpiling strips.
async function loadModule(relativePath) {
    const source = fs.readFileSync(relativePath, 'utf8');
    const { outputText } = ts.transpileModule(source, {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
    });
    const file = path.join(
        fs.mkdtempSync(path.join(os.tmpdir(), 'gt-validate-')),
        path.basename(relativePath).replace(/\.ts$/, '.mjs')
    );
    fs.writeFileSync(file, outputText);
    return import(pathToFileURL(file).href);
}

const errors = [];
const warnings = [];

const fail = (id, message) => errors.push(`${id}: ${message}`);
const warn = (id, message) => warnings.push(`${id}: ${message}`);

const checkText = (id, field, value) => {
    if (!value || typeof value !== 'object') {
        fail(id, `${field} is missing`);
        return;
    }
    for (const lang of LANGS) {
        if (typeof value[lang] !== 'string' || value[lang].trim() === '') {
            fail(id, `${field}.${lang} is empty`);
        }
    }
};

const { EVENTS } = await loadModule('src/data/events.ts');
const { PROJECTS } = await loadModule('src/data/projects.ts');
const provincePaths = [];
for (const country of ['turkey', 'germany', 'uk']) {
    provincePaths.push(...Object.values(await loadModule(`src/data/countries/${country}/provincePaths.ts`)).find(Array.isArray));
}
const provinceRegion = new Map(provincePaths.map(p => [p.name, p.region]));
const TURKEY_REGIONS = new Set(Object.values(await loadModule('src/data/countries/turkey/provincePaths.ts')).find(Array.isArray).map(p => p.region));

const ids = new Set();
let sourced = 0;
let unsourced = 0;

for (const event of EVENTS) {
    const id = event.id ?? '(no id)';
    if (ids.has(id)) fail(id, 'duplicate event id');
    ids.add(id);

    // Every event in every country has to be readable in all three languages.
    checkText(id, 'title', event.title);
    checkText(id, 'description', event.description);
    if (!Array.isArray(event.choices) || event.choices.length < 2) {
        fail(id, 'needs at least two choices');
        continue;
    }
    event.choices.forEach((choice, i) => checkText(id, `choices[${i}].text`, choice.text));

    // A season that does not exist would keep the event off the map for good.
    if (event.seasons && (event.seasons.length === 0 || event.seasons.some(s => ![0, 1, 2, 3].includes(s)))) {
        fail(id, 'seasons must list at least one of 0 (spring) to 3 (winter)');
    }

    // Delayed consequences: a message the player can tie back to the decision,
    // a day it lands on, and something to actually apply when it does.
    event.choices.forEach((choice, i) => {
        for (const [d, delayed] of (choice.delayed ?? []).entries()) {
            const where = `choices[${i}].delayed[${d}]`;
            if (!Number.isInteger(delayed.inDays) || delayed.inDays < 1 || delayed.inDays > 60) {
                fail(id, `${where}.inDays must be a whole number of days between 1 and 60`);
            }
            const effects = delayed.effects ?? {};
            if (!effects.budget && !effects.happiness && !effects.cleanliness) {
                fail(id, `${where}.effects does nothing`);
            }
            checkText(id, `${where}.message`, delayed.message);
        }
    });

    // A choice that is no better than another one on any stat is never worth taking.
    const stats = c => ['budget', 'happiness', 'cleanliness'].map(k => (c.effects?.[k] ?? 0)
        + (c.delayed ?? []).reduce((sum, d) => sum + (d.effects?.[k] ?? 0), 0));
    event.choices.forEach((choice, i) => event.choices.forEach((other, j) => {
        const [a, b] = [stats(choice), stats(other)];
        if (i !== j && a.every((v, k) => v <= b[k]) && (i > j || a.some((v, k) => v < b[k]))) {
            fail(id, `choices[${i}] is no better than choices[${j}] on any stat`);
        }
    }));

    if (event.solvedBy) {
        const project = PROJECTS.find(p => p.id === event.solvedBy);
        if (!project) fail(id, `solvedBy unknown project "${event.solvedBy}"`);
        else if (project.regionId && project.regionId !== event.regionId) fail(id, `solvedBy a project of ${project.regionId}`);
    }

    // --- Location and medium are required in every country -------------------
    if (!event.location) {
        fail(id, 'missing location (which provinces is this crisis in?)');
    } else {
        const { provinces, nationwide } = event.location;
        if (!Array.isArray(provinces)) {
            fail(id, 'location.provinces must be an array');
        } else if (provinces.length === 0 && !nationwide) {
            fail(id, 'location needs provinces, or nationwide: true for a policy event');
        } else {
            for (const name of provinces) {
                if (!provinceRegion.has(name)) {
                    fail(id, `location.provinces has "${name}", which is not a province on the map`);
                }
            }
            // A regional event has to name at least one province of its own region,
            // otherwise its node can never spawn where the text says it happens.
            if (event.regionId && provinces.length > 0) {
                const own = provinces.filter(name => provinceRegion.get(name) === event.regionId);
                if (own.length === 0) {
                    fail(id, `is in region "${event.regionId}" but names no province of it`);
                }
            }
        }
    }

    if (!event.tags || !Array.isArray(event.tags.pollution) || event.tags.pollution.length === 0) {
        fail(id, 'missing tags.pollution (which medium does this belong to?)');
    } else {
        for (const tag of event.tags.pollution) {
            if (!POLLUTION_TAGS.includes(tag)) fail(id, `unknown pollution tag "${tag}"`);
        }
    }

    // --- Türkiye content: sources and explainers go together ----------------
    if (event.regionId && !TURKEY_REGIONS.has(event.regionId)) continue;
    const hasSources = Array.isArray(event.sources) && event.sources.length > 0;
    const withOutcome = event.choices.filter(c => c.outcome).length;

    if (hasSources) {
        sourced++;
        for (const [i, source] of event.sources.entries()) {
            if (!source.label || typeof source.label !== 'string') fail(id, `sources[${i}].label is empty`);
            if (!/^https:\/\//.test(source.url ?? '')) fail(id, `sources[${i}].url must be an https URL`);
            if (!SOURCE_STATUSES.includes(source.status)) {
                fail(id, `sources[${i}].status must be one of ${SOURCE_STATUSES.join(', ')}`);
            }
        }
        // A sourced event is a finished event: every choice explains itself.
        if (withOutcome !== event.choices.length) {
            fail(id, `has sources but only ${withOutcome}/${event.choices.length} choices carry an outcome`);
        }
        event.choices.forEach((choice, i) => {
            if (!choice.outcome) return;
            checkText(id, `choices[${i}].outcome.what`, choice.outcome.what);
            checkText(id, `choices[${i}].outcome.why`, choice.outcome.why);
        });
    } else {
        unsourced++;
        if (withOutcome > 0) {
            fail(id, 'has an outcome explainer but no source to back it');
        }
        warn(id, 'no sources yet (location and tags only)');
    }

    // --- Balance smell: an option nobody can argue against -------------------
    const effects = event.choices.map(c => ({
        h: c.effects?.happiness ?? 0,
        c: c.effects?.cleanliness ?? 0,
        b: c.effects?.budget ?? 0,
    }));
    if (effects.some(a => effects.every(b => a.h >= b.h && a.c >= b.c))) {
        warn(id, 'one choice is at least as good as every other for both people and environment');
    }
}

// Sequels: the event they follow exists, the choices they name exist, and the
// sequel can spawn where its parent did (a regional sequel of a regional parent).
const byId = new Map(EVENTS.map(e => [e.id, e]));
for (const event of EVENTS.filter(e => e.follows)) {
    const parent = byId.get(event.follows.eventId);
    if (!parent) { fail(event.id, `follows unknown event "${event.follows.eventId}"`); continue; }
    const { choices, afterDays = 0 } = event.follows;
    if (choices?.length === 0) fail(event.id, 'follows.choices is empty, so it can never open');
    if (!Number.isInteger(afterDays) || afterDays < 0 || afterDays > 30) fail(event.id, 'follows.afterDays must be a whole number from 0 to 30');
    // Walk up the story: a loop would mean that none of its parts can ever open.
    for (let e = parent, steps = 0; e; e = byId.get(e.follows?.eventId), steps++) {
        if (e === event || steps > EVENTS.length) { fail(event.id, 'follows itself'); break; }
    }
    for (const i of choices ?? []) {
        if (!parent.choices[i]) fail(event.id, `follows choice ${i}, but ${parent.id} has ${parent.choices.length} choices`);
    }
    if (event.regionId && event.regionId !== parent.regionId) {
        fail(event.id, `is in region "${event.regionId}" but follows ${parent.id} from "${parent.regionId ?? 'everywhere'}"`);
    }
}

// Consequences that do not follow a decision: the project exists and can be built
// where the crisis appears, and the co-op or the holding can grow that far.
for (const event of EVENTS) {
    const kinds = ['follows', 'followsProject', 'requiresCoop', 'requiresHolding'].filter(k => event[k] !== undefined);
    if (kinds.length > 1) fail(event.id, `has more than one cause (${kinds.join(', ')}), and the card can only name one`);
    for (const k of ['requiresCoop', 'requiresHolding']) {
        if (event[k] !== undefined && ![1, 2, 3, 4, 5].includes(event[k])) fail(event.id, `${k} must be a tier from 1 to 5`);
    }
    if (!event.followsProject) continue;
    const { projectId, afterDays = 0 } = event.followsProject;
    const project = PROJECTS.find(p => p.id === projectId);
    if (!project) fail(event.id, `followsProject unknown project "${projectId}"`);
    else if (project.regionId && project.regionId !== event.regionId) fail(event.id, `followsProject a project of ${project.regionId}`);
    if (!Number.isInteger(afterDays) || afterDays < 0 || afterDays > 30) fail(event.id, 'followsProject.afterDays must be a whole number from 0 to 30');
}

const dominated = warnings.filter(w => w.includes('at least as good')).length;

console.log(`Checked ${EVENTS.length} events (${sourced} sourced, ${unsourced} awaiting sources).`);
console.log(`${dominated} Türkiye events still have a choice that dominates on both people and environment.`);

if (warnings.length > 0) {
    console.log(`\n${warnings.length} warnings:`);
    for (const w of warnings) console.log('  - ' + w);
}

if (errors.length > 0) {
    console.error(`\n${errors.length} errors:`);
    for (const e of errors) console.error('  x ' + e);
    process.exit(1);
}

console.log('\nNo errors.');
