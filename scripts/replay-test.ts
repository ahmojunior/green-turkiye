// Replay test: a run's actionLog, replayed from INITIAL_STATE, must rebuild the
// exact same state. If it does not, something in the reducer is impure or an
// action is missing from the log, and "this was your choice on day N" cannot be
// trusted. Run: npm test
import assert from 'node:assert/strict';
import { gameReducer, INITIAL_STATE } from '../src/reducers/gameReducer';
import { POLICIES, play } from './play';
import type { Letter } from '../src/types';
import { PROJECTS } from '../src/data/projects';
import { VOICES } from '../src/data/letters';
import { CHARACTERS, PROJECT_LETTERS } from '../src/data/story';
import { letterText } from '../src/utils/storyText';
import { TUNING } from '../src/utils/gameLogic';

// Every regional project gets a letter, written by a citizen of that region.
for (const p of PROJECTS.filter(p => p.regionId)) {
    const from = PROJECT_LETTERS[p.id]?.from;
    assert.ok(CHARACTERS[p.regionId!]?.some(c => c.id === from), `${p.id}: no letter from a ${p.regionId} citizen`);
}
for (const id of Object.keys(PROJECT_LETTERS)) assert.ok(PROJECTS.some(p => p.id === id), `PROJECT_LETTERS: unknown project ${id}`);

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

// The game must never teach that polluting pays: a player who refuses dirty deals
// has to win about as often as the same player who takes them.
const wins = (name: string) => {
    let n = 0;
    for (let i = 0; i < 600; i++) if (play(POLICIES[name], (i * 2654435761) | 0).win) n++;
    return n / 6;
};
const honestWins = wins('honest');
const smartWins = wins('smart');
assert.ok(honestWins >= smartWins - 5, `clean play wins ${honestWins.toFixed(0)}%, dirty play ${smartWins.toFixed(0)}%`);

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
        // Letters about past decisions stay rare and spaced out.
        const past = state.letters.filter(l => l.kind === 'delayed' || l.kind === 'dirty');
        assert.ok(past.length <= TUNING.pastLetterMax, `${name} seed #${i}: too many past-decision letters`);
        past.forEach((l, j) => assert.ok(j === 0 || l.day - past[j - 1].day >= TUNING.pastLetterGapDays, `${name} seed #${i}: past-decision letters too close`));
        checkLetters(state.letters);
        projectLetters += state.letters.filter(l => l.kind === 'project').length;
        runs++;
    }
}
console.log(`replay ok: ${runs} runs, ${causal} pending delayed effects traced to their choice, ${projectLetters} project letters`);
console.log(`balance ok: ${honestWins.toFixed(0)}% wins without dirty deals, ${smartWins.toFixed(0)}% with them`);
