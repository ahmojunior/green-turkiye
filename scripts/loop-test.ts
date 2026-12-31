// Game loop test: the turn loop (open a crisis, choose, end the day) must not
// let an action slip through that the UI would never allow, and the end of a
// day must tell the player what their waiting cost them. Run: npm run test:loop
//
// Each check prints ok/FAIL on its own so one broken rule does not hide the rest.
import assert from 'node:assert/strict';
import { gameReducer, INITIAL_STATE, type GameAction } from '../src/reducers/gameReducer';
import { COUNTRIES } from '../src/data/countries';
import { getProjectsForRegion } from '../src/data/projects';
import { EVENTS } from '../src/data/events';
import { TUNING, getSeason } from '../src/utils/gameLogic';
import { TaxRate } from '../src/types/enums';
import type { GameState } from '../src/types';
import { loadRun, saveRun } from '../src/utils/savedRun';

const country = COUNTRIES[0];
const region = country.regions[0];
const start = (seed = 12345): GameState =>
    gameReducer(INITIAL_STATE, { type: 'START_GAME', payload: { country, region, startBudget: TUNING.startBudget, seed } });
const run = (s: GameState, ...actions: GameAction[]) => actions.reduce(gameReducer, s);
const open = (s: GameState) => run(s, { type: 'OPEN_EVENT', payload: s.activeNodes[0].id });
// Ends days (without touching crises) until there are at least `n` on the map.
const withNodes = (n: number) => {
    let s = start();
    for (let i = 0; i < 40 && s.activeNodes.length < n; i++) {
        // The first crisis must be solved before more than one can be open.
        if (s.eventsSolved === 0) s = run(open(s), { type: 'HANDLE_CHOICE', payload: 0 }, { type: 'DISMISS_OUTCOME' });
        s = run(s, { type: 'TICK' });
    }
    assert.ok(s.activeNodes.length >= n, `could not get ${n} crises on the map`);
    return s;
};
const over = () => {
    let s = start();
    s = { ...s, happiness: 1 };
    s = run(s, { type: 'TICK' });
    assert.ok(s.isGameOver, 'setup: run should be over');
    return s;
};

let failed = 0;
const check = (name: string, fn: () => void) => {
    try {
        fn();
        console.log(`ok   ${name}`);
    } catch (e) {
        failed++;
        console.log(`FAIL ${name}\n       ${(e as Error).message.split('\n')[0]}`);
    }
};

check('a choice that does not exist is ignored, not a crash', () => {
    const s = open(start());
    const next = run(s, { type: 'HANDLE_CHOICE', payload: 99 });
    assert.equal(next, s);
});

check('an unanswered crisis cannot be dismissed', () => {
    const s = open(start());
    assert.equal(run(s, { type: 'DISMISS_OUTCOME' }), s);
});

check('opening a second crisis keeps the open card and its node', () => {
    const s = open(withNodes(2));
    const other = s.activeNodes[0];
    const next = run(s, { type: 'OPEN_EVENT', payload: other.id });
    assert.equal(next.activeEvent?.id, s.activeEvent?.id, 'open card was swapped out');
    assert.ok(next.activeNodes.some(n => n.id === other.id), 'second crisis vanished from the map unanswered');
});

check('a crisis cannot be opened while its explainer is on screen', () => {
    let s = withNodes(2);
    // Find a choice with an explainer so the card stays open on "what happened".
    s = open(s);
    const i = s.activeEvent!.choices.findIndex(c => c.outcome);
    if (i < 0) return; // this seed's first event has no explainer: nothing to check
    s = run(s, { type: 'HANDLE_CHOICE', payload: i });
    assert.ok(s.pendingOutcome, 'setup: explainer should be showing');
    const next = run(s, { type: 'OPEN_EVENT', payload: s.activeNodes[0].id });
    assert.equal(next, s);
});

check('a day can bring several crises, but not before the first one is solved', () => {
    let most = 0;
    for (let seed = 1; seed <= 40; seed++) {
        let s = start(seed);
        assert.equal(s.activeNodes.length, 1, 'a run opens with one crisis');
        s = run(s, { type: 'TICK' });
        assert.equal(s.activeNodes.length, 1, 'a second crisis came before the first was solved');
        for (let d = 0; d < 10 && !s.isGameOver; d++) {
            while (s.activeNodes.length > 0) s = run(open(s), { type: 'HANDLE_CHOICE', payload: 0 }, { type: 'DISMISS_OUTCOME' });
            s = run({ ...s, happiness: 60, cleanliness: 60, budget: 10000 }, { type: 'TICK' });
            const today = s.activeNodes;
            assert.ok(today.length <= TUNING.maxNodes, `${today.length} crises on the map`);
            for (const key of ['id', 'eventId'] as const) assert.equal(new Set(today.map(n => n[key])).size, today.length, `two crises share one ${key}`);
            assert.equal(new Set(today.map(n => `${n.x},${n.y}`)).size, today.length, 'two crises share one spot');
            most = Math.max(most, today.length);
        }
    }
    assert.equal(most, TUNING.maxNodes, 'no day ever filled the map');
});

check('the same project cannot be bought twice', () => {
    const s = { ...start(), budget: 100000 };
    const project = getProjectsForRegion(s.regionId).find(p => !p.prerequisites?.length)!;
    const once = run(s, { type: 'BUY_PROJECT', payload: project });
    const twice = run(once, { type: 'BUY_PROJECT', payload: project });
    assert.equal(twice.budget, once.budget, 'paid twice');
    assert.equal(twice.activeProjects.length, once.activeProjects.length, 'built twice');
});

check('a finished project cannot be bought again', () => {
    let s = { ...start(), budget: 100000 };
    const project = getProjectsForRegion(s.regionId).find(p => !p.prerequisites?.length)!;
    s = run(s, { type: 'BUY_PROJECT', payload: project });
    for (let d = 0; d < project.duration + 1 && !s.isGameOver; d++) {
        if (s.activeEvent) s = run(s, { type: 'DISMISS_OUTCOME' });
        s = run(s, { type: 'TICK' });
    }
    assert.ok(s.completedProjectIds.includes(project.id), 'setup: project should be finished');
    const again = run(s, { type: 'BUY_PROJECT', payload: project });
    assert.equal(again, s);
});

check('choosing the tax rate already in force records nothing', () => {
    const s = start();
    assert.equal(run(s, { type: 'SET_TAX_RATE', payload: s.taxRate }), s);
});

check('nothing changes after the run is over', () => {
    const s = over();
    const project = getProjectsForRegion(s.regionId)[0];
    const node = s.activeNodes[0]?.id ?? 'node-1';
    for (const a of [
        { type: 'TICK' },
        { type: 'OPEN_EVENT', payload: node },
        { type: 'BUY_PROJECT', payload: project },
        { type: 'SET_TAX_RATE', payload: TaxRate.HIGH },
    ] as GameAction[]) {
        assert.equal(run(s, a), s, `${a.type} changed a finished run`);
    }
});

check('the day report counts crises that erupted overnight', () => {
    let s = start();
    // Leave the first crisis alone until it erupts.
    for (let d = 0; d < TUNING.nodeEruptionDays && !s.isGameOver; d++) s = run({ ...s, happiness: 100, cleanliness: 100, budget: 10000 }, { type: 'TICK' });
    assert.ok(s.dayReport, 'no day report');
    assert.ok((s.dayReport?.erupted ?? 0) > 0, 'erupted crisis not reported');
});

check('the day report warns about crises that erupt tomorrow', () => {
    let s = start();
    let warned = false;
    for (let d = 0; d < TUNING.nodeEruptionDays - 1 && !s.isGameOver; d++) {
        s = run({ ...s, happiness: 100, cleanliness: 100, budget: 10000 }, { type: 'TICK' });
        const first = s.activeNodes.find(n => n.id === 'node-1');
        const eruptsTomorrow = first && s.day + 1 - first.spawnDay >= TUNING.nodeEruptionDays;
        if (eruptsTomorrow) {
            assert.ok((s.dayReport?.eruptTomorrow ?? 0) >= 1, 'no warning on the day before eruption');
            warned = true;
        }
    }
    assert.ok(warned, 'setup: never reached the day before eruption');
});

check('the final day report warns about no tomorrow', () => {
    let s = start();
    // Age the first crisis to the day before it erupts, then end the run.
    for (let d = 0; d < TUNING.nodeEruptionDays - 2; d++) s = run({ ...s, happiness: 100, cleanliness: 100, budget: 10000 }, { type: 'TICK' });
    s = run({ ...s, happiness: 1 }, { type: 'TICK' });
    assert.ok(s.isGameOver, 'setup: run should be over');
    assert.ok(s.activeNodes.some(n => s.day + 1 - n.spawnDay >= TUNING.nodeEruptionDays), 'setup: no crisis due tomorrow');
    assert.equal(s.dayReport?.eruptTomorrow, 0);
});

check('a seasonal crisis only appears in its season', () => {
    let seasonal = 0;
    for (const c of COUNTRIES) for (const r of c.regions) for (let seed = 1; seed <= 5; seed++) {
        let s = gameReducer(INITIAL_STATE, { type: 'START_GAME', payload: { country: c, region: r, startBudget: TUNING.startBudget, seed } });
        // Two years, with the stats held up so the run cannot end.
        while (s.day <= TUNING.seasonDays * 8) {
            const node = s.activeNodes.find(n => n.spawnDay === s.day);
            const seasons = EVENTS.find(e => e.id === node?.eventId)?.seasons;
            if (seasons) {
                seasonal++;
                assert.ok(seasons.includes(getSeason(s.day)), `${node?.eventId} appeared on day ${s.day}`);
            }
            s = run({ ...s, happiness: 70, cleanliness: 70, budget: 10000, eventsSolved: 1 }, { type: 'TICK' });
        }
    }
    assert.ok(seasonal > 50, `setup: only ${seasonal} seasonal crises drawn`);
});

check('replaying the action log still rebuilds the run', () => {
    let s = withNodes(2);
    s = run(open(s), { type: 'HANDLE_CHOICE', payload: 99 }, { type: 'HANDLE_CHOICE', payload: 0 }, { type: 'DISMISS_OUTCOME' }, { type: 'TICK' });
    assert.deepEqual(s.actionLog.reduce(gameReducer, INITIAL_STATE), s);
});

check('spending the last of the treasury is allowed, going below it is not', () => {
    const s = open(start());
    const choices = s.activeEvent!.choices;
    const i = choices.findIndex(c => (c.effects.budget ?? 0) < 0);
    const cost = -choices[i].effects.budget!;
    const choose = (budget: number) => run({ ...s, budget }, { type: 'HANDLE_CHOICE', payload: i });
    assert.equal(choose(cost).isGameOver, false);
    assert.equal(choose(cost - 1).isGameOver, true);
});

check('a goal reached by the same choice does not rescue a lost run', () => {
    const s = open(start());
    const choices = s.activeEvent!.choices;
    const i = choices.findIndex(c => (c.effects.budget ?? 0) < 0);
    // The fifth crisis solved pays 200.
    const next = run({ ...s, budget: 0, eventsSolved: 4 }, { type: 'HANDLE_CHOICE', payload: i });
    assert.equal(next.isGameOver, true);
    assert.ok(next.budget < 0);
});

check('holding both stats for the goal days wins the run', () => {
    let s = start();
    for (let i = 0; i < TUNING.sustainGoalDays; i++) {
        assert.equal(s.isGameOver, false, `over after ${i} days`);
        s = run({ ...s, happiness: 95, cleanliness: 95, budget: 1000, activeNodes: [] }, { type: 'TICK' });
    }
    assert.equal(s.isVictory, true);
});

check('a crisis solved by a project stays away once the project stands', () => {
    for (const e of EVENTS.filter(e => e.solvedBy)) {
        const c = COUNTRIES.find(c => c.regions.some(r => r.id === e.regionId))!;
        const r = c.regions.find(r => r.id === e.regionId)!;
        const seen = (completedProjectIds: string[]) => {
            let hits = 0;
            for (let seed = 1; seed <= 4; seed++) {
                let s = gameReducer(INITIAL_STATE, { type: 'START_GAME', payload: { country: c, region: r, startBudget: TUNING.startBudget, seed } });
                s = { ...s, activeNodes: [], usedEventIds: [], completedProjectIds, decisions: EVENTS.flatMap(p => p.choices.map((_, choiceIndex) => ({ day: -30, eventId: p.id, choiceIndex, dirty: false }))).filter(d => d.eventId === e.follows?.eventId) };
                while (s.day < 60) {
                    s = run({ ...s, happiness: 70, cleanliness: 70, budget: 10000, eventsSolved: 1 }, { type: 'TICK' });
                    if (s.activeNodes.some(n => n.eventId === e.id)) hits++;
                }
            }
            return hits;
        };
        assert.ok(seen([]) > 0, `setup: ${e.id} never appeared`);
        assert.equal(seen([e.solvedBy!]), 0, `${e.id} appeared after ${e.solvedBy}`);
    }
});

check('a headline is read on one evening only', () => {
    let s = start();
    const read: string[] = [];
    for (let i = 0; i < 12 && !s.isGameOver; i++) {
        if (s.activeNodes.length > 0) s = run(open(s), { type: 'HANDLE_CHOICE', payload: 0 }, { type: 'DISMISS_OUTCOME' });
        s = run(s, { type: 'TICK' });
        // DaySummary shows the news dated with the day that ended.
        read.push(...s.news.filter(n => n.day === s.dayReport!.day).map(n => JSON.stringify(n)));
        assert.ok(s.news.every(n => n.day <= s.dayReport!.day), 'news from a day that is not over yet');
    }
    assert.ok(read.length > 0, 'setup: no news');
    assert.equal(new Set(read).size, read.length);
});

check('a saved run comes back exactly, a broken or finished one does not', () => {
    const store = new Map<string, string>();
    Object.assign(globalThis, { localStorage: {
        getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => { store.set(k, v); }, removeItem: (k: string) => { store.delete(k); },
    } });
    const s = run(open(withNodes(2)), { type: 'HANDLE_CHOICE', payload: 0 });
    saveRun(s);
    assert.deepEqual(loadRun(), s);
    assert.deepEqual(gameReducer(INITIAL_STATE, { type: 'RESUME_GAME', payload: loadRun()! }), s);
    const [key, saved] = [...store.entries()][0];
    store.set(key, saved.replace('"seed":12345', '"seed":54321'));
    assert.equal(loadRun(), null, 'a run that no longer adds up was loaded');
    store.set(key, '{nonsense');
    assert.equal(loadRun(), null);
    saveRun(s);
    saveRun(INITIAL_STATE);
    assert.ok(loadRun(), 'going back to the menu deleted the run');
    saveRun({ ...s, isGameOver: true });
    assert.equal(loadRun(), null, 'a finished run was kept');
});

console.log(failed ? `loop test: ${failed} failed` : 'loop test: all ok');
process.exit(failed ? 1 : 0);
