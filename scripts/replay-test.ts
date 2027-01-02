// Replay test: a run's actionLog, replayed from INITIAL_STATE, must rebuild the
// exact same state. If it does not, something in the reducer is impure or an
// action is missing from the log, and "this was your choice on day N" cannot be
// trusted. Run: npm test
import assert from 'node:assert/strict';
import { gameReducer, INITIAL_STATE } from '../src/reducers/gameReducer';
import { POLICIES, REGIONS, play } from './play';
import type { Letter } from '../src/types';
import { PROJECTS } from '../src/data/projects';
import { PROJECT_ICON } from '../src/data/projectIcons';
import { VOICES } from '../src/data/letters';
import { CHARACTERS, PROJECT_LETTERS } from '../src/data/story';
import { causeText, letterText } from '../src/utils/storyText';
import { causeOf, isConsequence } from '../src/utils/consequences';
import { UI_STRINGS } from '../src/i18n/translations';
import { TUNING } from '../src/utils/gameLogic';
import { EVENTS } from '../src/data/events';

// Every regional project gets a letter, written by a citizen of that region.
for (const p of PROJECTS.filter(p => p.regionId)) {
    const from = PROJECT_LETTERS[p.id]?.from;
    assert.ok(CHARACTERS[p.regionId!]?.some(c => c.id === from), `${p.id}: no letter from a ${p.regionId} citizen`);
}
for (const id of Object.keys(PROJECT_LETTERS)) assert.ok(PROJECTS.some(p => p.id === id), `PROJECT_LETTERS: unknown project ${id}`);

// A finished project without an icon would not show up on the map.
assert.deepEqual(Object.keys(PROJECT_ICON).sort(), PROJECTS.map(p => p.id).sort(), 'PROJECT_ICON and PROJECTS differ');

// Every citizen has a voice of their own, and no letter is left with a hole in it.
const cast = Object.values(CHARACTERS).flat();
assert.deepEqual(Object.keys(VOICES).sort(), cast.map(c => c.id).sort(), 'VOICES and CHARACTERS differ');
const checkLetters = (letters: Letter[]) => {
    for (const l of letters) for (const lang of ['tr', 'en', 'de'] as const) {
        const { ps, ...text } = letterText(l, letters, lang);
        for (const [part, value] of Object.entries(text)) assert.ok(value && !/[{}]|undefined|“”|„“/.test(value), `${l.characterId} ${l.kind} ${lang}: bad ${part} "${value}"`);
        assert.ok(ps !== '', `${l.characterId}: empty P.S.`);
    }
};
for (const c of cast) checkLetters((['cleanGood', 'cleanBad', 'happyBad'] as const).map((kind, i) => ({ id: `${i}`, kind, day: i + 1, read: false, characterId: c.id })));

// A crisis that every region can draw never simply ends: each of its choices has
// a next chapter, so what the player meets later follows from what they chose.
for (const e of EVENTS.filter(e => !e.regionId && !isConsequence(e))) e.choices.forEach((c, i) =>
    assert.ok(EVENTS.some(s => s.follows?.eventId === e.id && (!s.follows.choices || s.follows.choices.includes(i))), `${e.id}: nothing follows from "${c.text.en}"`));

// The game must never teach that polluting pays: a player who refuses dirty deals
// has to win about as often as the same player who takes them. Checked per region,
// or one that cannot be won would hide in the average.
const SEEDS = 80;
const winRate = (name: string, place: (typeof REGIONS)[number]) => {
    let n = 0;
    for (let i = 0; i < SEEDS; i++) if (play(POLICIES[name], (i * 2654435761) | 0, place).win) n++;
    return 100 * n / SEEDS;
};
const total = { honest: 0, smart: 0 };
for (const place of REGIONS) {
    const honest = winRate('honest', place);
    const smart = winRate('smart', place);
    total.honest += honest / REGIONS.length;
    total.smart += smart / REGIONS.length;
    assert.ok(smart >= 50, `${place.region.id}: a careful player wins only ${smart.toFixed(0)}%`);
    // 80 seeds leave some noise in a single region; the total below is stricter.
    assert.ok(honest >= smart - 15, `${place.region.id}: clean play wins ${honest.toFixed(0)}%, dirty play ${smart.toFixed(0)}%`);
}
assert.ok(total.honest >= total.smart - 5, `clean play wins ${total.honest.toFixed(0)}%, dirty play ${total.smart.toFixed(0)}%`);

let runs = 0;
let causal = 0;
let projectLetters = 0;
for (const [name, policy] of Object.entries(POLICIES)) {
    for (let i = 0; i < 30; i++) {
        const { state } = play(policy, (i * 2246822519) | 0);
        const replayed = state.actionLog.reduce(gameReducer, INITIAL_STATE);
        assert.deepEqual(replayed, state, `${name} seed #${i}: replay diverged`);
        // Every pending delayed effect must point at a real choice in the log.
        for (const item of state.scheduled) {
            const made = state.actionLog.some(a => a.type === 'HANDLE_CHOICE' && a.payload === item.choiceIndex);
            assert.ok(made && item.causeDay <= state.day, `${name} seed #${i}: delayed effect without its cause`);
            causal++;
        }
        // A crisis is never on the map twice, also for a player who lets them wait.
        let live = INITIAL_STATE;
        for (const action of state.actionLog) {
            live = gameReducer(live, action);
            const open = live.activeNodes.map(n => n.eventId);
            assert.equal(new Set(open).size, open.length, `${name} seed #${i}: the same crisis twice on day ${live.day}`);
        }
        // Letters about past decisions stay rare and spaced out.
        const past = state.letters.filter(l => l.kind === 'delayed' || l.kind === 'dirty');
        assert.ok(past.length <= TUNING.pastLetterMax, `${name} seed #${i}: too many past-decision letters`);
        past.forEach((l, j) => assert.ok(j === 0 || l.day - past[j - 1].day >= TUNING.pastLetterGapDays, `${name} seed #${i}: past-decision letters too close`));
        checkLetters(state.letters);
        projectLetters += state.letters.filter(l => l.kind === 'project').length;
        runs++;
    }
}

// A sequel opens only after the decision it is about, and once it is decided
// neither it nor the crisis it grew out of comes back. Another crisis returns
// only when the season has nothing new left. Played in every region.
let sequelsSeen = 0;
let causesShown = 0;
for (const place of REGIONS) for (let i = 0; i < 12; i++) for (const name of ['random', 'patient'] as const) {
    const { state } = play(POLICIES[name], (i * 40503) | 0, place);
    const where = `${place.region.id} ${name} seed #${i}`;
    state.decisions.forEach((d, k) => {
        const event = EVENTS.find(e => e.id === d.eventId)!;
        const before = state.decisions.slice(0, k);
        assert.ok(!before.some(p => EVENTS.some(e => e.id === p.eventId && e.follows?.eventId === d.eventId)), `${where}: ${event.id} came back after its sequel`);
        if (event.follows) {
            sequelsSeen++;
            const f = event.follows;
            assert.ok(before.some(p => p.eventId === f.eventId && (!f.choices || f.choices.includes(p.choiceIndex)) && d.day - p.day >= (f.afterDays ?? 0)),
                `${where}: ${event.id} opened on day ${d.day} without its ${f.eventId} decision`);
            assert.ok(!before.some(p => p.eventId === event.id), `${where}: sequel ${event.id} opened twice`);
        }
    });
    // Crises keep coming: no stretch of ten days without one, however long the run.
    let last = 1;
    let live = INITIAL_STATE;
    const met = new Set<string>();
    for (const action of state.actionLog) {
        const drawn = live.usedEventIds.length;
        live = gameReducer(live, action);
        // A crisis the player brought on comes once, and its card names a cause that
        // is in the record of this very run.
        const opened = action.type === 'OPEN_EVENT' ? live.activeEvent : null;
        if (opened && isConsequence(opened)) {
            assert.ok(!met.has(opened.id), `${where}: ${opened.id} came twice`);
            assert.ok(causeOf(opened, live, live.day), `${where}: ${opened.id} has no cause on day ${live.day}`);
            causesShown++;
        }
        if (opened) for (const lang of ['tr', 'en', 'de'] as const) {
            const line = causeText(opened, live, lang, key => UI_STRINGS[key][lang]);
            assert.equal(line !== null, isConsequence(opened) || met.has(opened.id), `${where}: ${opened.id} ${lang}: wrong cause line "${line}"`);
            assert.ok(line === null || !/[{}]|undefined|“”|„“/.test(line), `${where}: ${opened.id} ${lang}: bad cause line "${line}"`);
        }
        if (opened) met.add(opened.id);
        if (live.usedEventIds.length > drawn || live.activeNodes.length > 0) last = live.day;
        assert.ok(live.day - last < 12, `${where}: no crisis from day ${last} to ${live.day}`);
    }
}
assert.ok(sequelsSeen > 0, 'no sequel ever opened');

// Repeats stay rare. A crisis may come back when a season has nothing new left,
// but a careful player's typical run should hardly ever get there.
const MAX_TYPICAL_REPEATS = { region: 5, overall: 1 };
const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)];
const repeats = REGIONS.map(place => Array.from({ length: 60 }, (_, i) => {
    const { eventsOpened } = play(POLICIES.smart, (i * 2654435761) | 0, place);
    return eventsOpened.length - new Set(eventsOpened).size;
}));
repeats.forEach((xs, i) => assert.ok(median(xs) <= MAX_TYPICAL_REPEATS.region, `${REGIONS[i].region.id}: a typical run repeats ${median(xs)} crises`));
assert.ok(median(repeats.flat()) <= MAX_TYPICAL_REPEATS.overall, `a typical run repeats ${median(repeats.flat())} crises`);

console.log(`replay ok: ${runs} runs, ${causal} pending delayed effects traced to their choice, ${projectLetters} project letters`);
console.log(`sequels ok: ${sequelsSeen} sequel decisions, each after its parent`);
console.log(`causes ok: ${causesShown} crises brought on by the player, each with its cause on the card`);
console.log(`repeats ok: ${median(repeats.flat())} in a typical run, ${Math.max(...repeats.map(median))} in the region with the most`);
console.log(`balance ok in all ${REGIONS.length} regions: ${total.honest.toFixed(0)}% wins without dirty deals, ${total.smart.toFixed(0)}% with them`);
