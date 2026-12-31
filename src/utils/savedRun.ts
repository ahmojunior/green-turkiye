import type { GameState } from '../types';
import { gameReducer, INITIAL_STATE, type GameAction } from '../reducers/gameReducer';
import { getCountry, getRegion } from '../data/countries';
import { readStored, writeStored } from './storage';

// The run in progress, kept so that a reload does not lose it. Only the player's
// actions are stored: replaying them rebuilds the state exactly (npm test).
const KEY = 'greenTurkiye_run';

interface SavedRun {
    countryId: string;
    regionId: string;
    startBudget: number;
    seed: number;
    actions: GameAction[];
    check: string;
}

// Differs when an update changed the events or the rules since the run was saved.
const checkOf = (s: GameState) => JSON.stringify([s.day, s.budget, s.happiness, s.cleanliness, s.rngSeed, s.usedEventIds]);

export function saveRun(state: GameState) {
    if (state.isGameOver) return writeStored(KEY, null);
    const [start, ...actions] = state.actionLog;
    if (!state.isPlaying || start?.type !== 'START_GAME') return;
    const { country, region, startBudget, seed } = start.payload;
    const run: SavedRun = { countryId: country.id, regionId: region.id, startBudget, seed, actions, check: checkOf(state) };
    writeStored(KEY, JSON.stringify(run));
}

/** The saved run, or null when there is none or it no longer replays to the same state. */
export function loadRun(): GameState | null {
    try {
        const run: SavedRun = JSON.parse(readStored(KEY) ?? 'null');
        const country = getCountry(run?.countryId);
        const region = getRegion(run?.countryId, run?.regionId);
        if (!country || !region) return null;
        const start: GameAction = { type: 'START_GAME', payload: { country, region, startBudget: run.startBudget, seed: run.seed } };
        const state = [start, ...run.actions].reduce(gameReducer, INITIAL_STATE);
        return state.isPlaying && checkOf(state) === run.check ? state : null;
    } catch {
        return null;
    }
}
