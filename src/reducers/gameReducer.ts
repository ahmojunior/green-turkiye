import type { GameState, GameEvent, Project, ActiveProject, EventNode, Country, Region, ScheduledEffect, Letter, LetterKind, NewsItem, StatKey } from '../types';
import type { QuestState } from '../types/quest';
import { TaxRate } from '../types/enums';
import {
    calculateDailyTax,
    calculatePassiveIncome,
    evaluateQuests,
    getNodeSeverity,
    getNodeBleed,
    getSeason,
    clampValue,
    TUNING,
} from '../utils/gameLogic';
import { nextRandom } from '../utils/rng';
import { getProvinceSpawnPoints, getRegionSpawnPoints, type MapPoint } from '../utils/geometry';
import { getRegionBuildSlots } from '../utils/buildSlots';
import { EVENTS } from '../data/events';
import { getCountry, getRegion } from '../data/countries';
import { PROJECTS } from '../data/projects';
import { ALL_QUESTS } from '../data/quests';
import { CHARACTERS, PROJECT_LETTERS, isCleanChoice, isDirtyDeal, paybackOf } from '../data/story';

export type GameAction =
    | { type: 'START_GAME'; payload: { country: Country; region: Region; startBudget: number; seed: number } }
    | { type: 'RESUME_GAME'; payload: GameState } // a saved run, rebuilt from its own log
    | { type: 'RESET_GAME' }
    | { type: 'TICK' }
    | { type: 'SET_TAX_RATE'; payload: TaxRate }
    | { type: 'BUY_PROJECT'; payload: Project }
    | { type: 'OPEN_EVENT'; payload: string } // nodeId
    | { type: 'HANDLE_CHOICE'; payload: number } // choiceIndex
    | { type: 'DISMISS_OUTCOME' }
    | { type: 'CLEAR_QUEST_TOAST' }
    | { type: 'READ_LETTER'; payload: string }; // letterId

export const INITIAL_STATE: GameState = {
    countryId: null,
    regionId: null,
    budget: TUNING.startBudget,
    happiness: TUNING.startHappiness,
    cleanliness: TUNING.startCleanliness,
    taxRate: TaxRate.NORMAL,
    activeProjects: [],
    completedProjectIds: [],
    isPlaying: false,
    isGameOver: false,
    isVictory: false,
    day: 1,
    activeNodes: [],
    activeEvent: null,
    pendingOutcome: null,
    eventsSolved: 0,
    sustainDays: 0,
    quests: [],
    toasts: [],
    scheduled: [],
    rngSeed: 0,
    usedEventIds: [],
    actionLog: [],
    decisions: [],
    holdingTier: 0,
    coopTier: 0,
    cleanChoices: 0,
    letters: [],
    news: [],
    firstCritical: null,
    dayReport: null,
};

// An empty treasury is not yet a debt, so spending the last of it is allowed.
const hasCollapsed = (budget: number, happiness: number, cleanliness: number) =>
    budget < 0 || happiness <= 0 || cleanliness <= 0;
const NO_REWARD = { budget: 0, happiness: 0, cleanliness: 0 };

// The first stat to cross the critical line stays recorded for the debrief.
const markCritical = (
    prev: GameState['firstCritical'],
    s: Record<StatKey, number>,
    day: number,
): GameState['firstCritical'] => {
    if (prev) return prev;
    if (s.cleanliness < TUNING.criticalStat) return { stat: 'cleanliness', day };
    if (s.happiness < TUNING.criticalStat) return { stat: 'happiness', day };
    if (s.budget < TUNING.criticalBudget) return { stat: 'budget', day };
    return null;
};

// Adds a letter from one of the region's citizens. They take turns, so each
// character keeps writing over the run and can bring up what they saw earlier.
const addLetter = (
    letters: Letter[],
    regionId: string | null,
    kind: LetterKind,
    day: number,
    extra: Partial<Letter> = {},
): Letter[] => {
    const cast = CHARACTERS[regionId ?? ''] ?? [];
    if (cast.length === 0) return letters;
    return [...letters, {
        id: `letter-${day}-${letters.length}`,
        day, kind, read: false,
        characterId: cast[letters.length % cast.length].id,
        ...extra,
    }];
};

const createInitialQuests = (): QuestState[] =>
    ALL_QUESTS.map(q => ({ id: q.id, progress: 0, isCompleted: false }));

// Rolls for new crisis nodes on `day`. Each one that lands rolls for another, so a
// day can bring several, up to what the map holds.
// Until the first crisis is solved only one node may be open, so a new player
// meets a single decision at a time.
function spawnNodes(state: GameState, day: number, chance: number): Pick<GameState, 'activeNodes' | 'usedEventIds' | 'rngSeed'> {
    let newNodes = state.activeNodes;
    let newUsedEventIds = state.usedEventIds;
    // Every random draw threads the seed through state, so a run with the
    // same seed and the same inputs always plays out identically.
    let rngSeed = state.rngSeed;
    const spawnRoll = nextRandom(rngSeed);
    rngSeed = spawnRoll.seed;
    const cap = state.eventsSolved === 0 ? 1 : TUNING.maxNodes;
    if (spawnRoll.value < chance && newNodes.length < cap) {
        const region = getRegion(state.countryId, state.regionId);
        // A decided crisis stays decided: the poşet crisis does not come back
        // after the ban. Its story goes on through its sequels instead.
        const decided = new Set(state.decisions.map(d => d.eventId));
        const unlocked = (e: GameEvent) => !e.follows || state.decisions.some(d =>
            d.eventId === e.follows!.eventId
            && (!e.follows!.choices || e.follows!.choices.includes(d.choiceIndex))
            && day - d.day >= (e.follows!.afterDays ?? 0));
        const available = EVENTS.filter(e => (!e.regionId || e.regionId === state.regionId)
            && (!e.requiresHolding || state.holdingTier >= e.requiresHolding)
            && (e.coast === undefined || e.coast === !region?.inland)
            && (!e.seasons || e.seasons.includes(getSeason(day)))
            && !(e.solvedBy && state.completedProjectIds.includes(e.solvedBy))
            && !newNodes.some(n => n.eventId === e.id)
            && unlocked(e));
        const unseen = available.filter(e => !state.usedEventIds.includes(e.id));
        const sequels = unseen.filter(e => e.follows);
        // A long run can use up a season's crises. Then the one drawn longest ago
        // returns, so a repeat comes as late as it can. A quiet day instead would
        // make the run much easier (npm run sim). A story that already went on to
        // its sequel is over: neither the sequel nor its parent returns.
        const over = (e: GameEvent) => decided.has(e.id)
            && (!!e.follows || EVENTS.some(s => s.follows?.eventId === e.id && state.usedEventIds.includes(s.id)));
        const oldest = available.filter(e => !over(e))
            .sort((a, b) => state.usedEventIds.lastIndexOf(a.id) - state.usedEventIds.lastIndexOf(b.id))
            .slice(0, 1);
        const pool = sequels.length > 0 ? sequels : unseen.length > 0 ? unseen : oldest;
        if (pool.length > 0) {
            const eventDraw = nextRandom(rngSeed);
            rngSeed = eventDraw.seed;
            const randomEvent = pool[Math.floor(eventDraw.value * pool.length)];
            newUsedEventIds = [...state.usedEventIds, randomEvent.id];
            // A crisis lands on a spot measured inside a province of this
            // region, so it can no longer appear in a neighbouring region,
            // across a border or out at sea. Where the event names the
            // provinces it is actually about, it spawns on one of those:
            // the Konya sinkhole appears on Konya, not wherever the region
            // happens to have room. Spots already taken by a crisis or a finished
            // project are skipped while there are others, so they cannot hide
            // each other.
            const located = getProvinceSpawnPoints(state.countryId, state.regionId, randomEvent.location?.provinces);
            const spawnPoints = located.length > 0
                ? located
                : getRegionSpawnPoints(state.countryId, state.regionId);
            const sites = getRegionBuildSlots(state.countryId, state.regionId);
            const built = state.completedProjectIds.flatMap(id => sites[id] ?? []);
            const clearOf = (points: MapPoint[], taken: MapPoint[]) =>
                points.filter(p => !taken.some(t => t.x === p.x && t.y === p.y));
            const free = clearOf(spawnPoints, newNodes);
            // Two crises about one small province: the second goes elsewhere in the region.
            const usable = [clearOf(free, built), free, clearOf(getRegionSpawnPoints(state.countryId, state.regionId), newNodes), spawnPoints]
                .find(points => points.length > 0) ?? [];
            // Pins next to each other overlap on a small screen, so a crisis takes one
            // of the spots in the half farther from those already open.
            const country = getCountry(state.countryId);
            const tall = country ? country.viewBoxHeight / country.viewBoxWidth : 1;
            const room = (p: MapPoint) => Math.min(...newNodes.map(n => Math.hypot(p.x - n.x, (p.y - n.y) * tall)));
            const roomy = newNodes.length === 0 ? usable
                : [...usable].sort((a, b) => room(b) - room(a)).slice(0, Math.ceil(usable.length / 2));
            let spawnX = 50;
            let spawnY = 50;

            if (roomy.length > 0) {
                const placeDraw = nextRandom(rngSeed);
                rngSeed = placeDraw.seed;
                const point = roomy[Math.floor(placeDraw.value * roomy.length)];
                spawnX = point.x;
                spawnY = point.y;
            }

            const newNode: EventNode = {
                // Every spawn adds to this list, so its length is a stable unique id.
                id: `node-${newUsedEventIds.length}`,
                eventId: randomEvent.id,
                x: spawnX,
                y: spawnY,
                spawnDay: day
            };
            newNodes = [...newNodes, newNode];
            return spawnNodes({ ...state, activeNodes: newNodes, usedEventIds: newUsedEventIds, rngSeed }, day, TUNING.extraSpawnChance);
        }
    }
    return { activeNodes: newNodes, usedEventIds: newUsedEventIds, rngSeed };
}

// Wraps the reducer so every action that changes state is recorded. A no-op
// (e.g. buying without money) leaves no trace, and replaying the log rebuilds
// the same state. RESET_GAME clears it with the rest of the run.
export function gameReducer(state: GameState, action: GameAction): GameState {
    if (action.type === 'RESUME_GAME') return action.payload;
    const next = reduce(state, action);
    if (next === state || action.type === 'RESET_GAME') return next;
    return { ...next, actionLog: [...next.actionLog, action] };
}

function reduce(state: GameState, action: GameAction): GameState {
    switch (action.type) {
        case 'START_GAME': {
            const started: GameState = {
                ...INITIAL_STATE,
                budget: action.payload.startBudget,
                countryId: action.payload.country.id,
                regionId: action.payload.region.id,
                rngSeed: action.payload.seed,
                isPlaying: true,
                quests: createInitialQuests(),
            };
            // The first crisis is on the map from the start, so the first
            // decision comes before the player has to learn "End Day".
            return { ...started, ...spawnNodes(started, started.day, 1) };
        }

        case 'RESET_GAME':
            return INITIAL_STATE;

        case 'SET_TAX_RATE':
            // Same rate, or a run that is over: nothing to change or record.
            if (!state.isPlaying || state.taxRate === action.payload) return state;
            return { ...state, taxRate: action.payload };

        case 'READ_LETTER': {
            if (!state.letters.some(l => l.id === action.payload && !l.read)) return state;
            return { ...state, letters: state.letters.map(l => (l.id === action.payload ? { ...l, read: true } : l)) };
        }

        case 'CLEAR_QUEST_TOAST':
            // Drops the toast on screen and lets the next queued one through.
            return { ...state, toasts: state.toasts.slice(1) };

        case 'BUY_PROJECT': {
            const project = action.payload;
            if (!state.isPlaying || state.budget < project.cost) return state;
            // A project is built once: a second tap while it is under way (or
            // after it opened) must not charge the budget again.
            if (state.completedProjectIds.includes(project.id) || state.activeProjects.some(p => p.id === project.id)) return state;

            if (project.prerequisites) {
                const hasPrereqs = project.prerequisites.every(pId => state.completedProjectIds.includes(pId));
                if (!hasPrereqs) return state;
            }

            return {
                ...state,
                budget: state.budget - project.cost,
                activeProjects: [
                    ...state.activeProjects,
                    { ...project, daysRemaining: project.duration }
                ]
            };
        }

        case 'OPEN_EVENT': {
            // One card at a time: opening another crisis while a card (or its
            // explainer) is up would drop the first one unanswered, along with
            // its node. A finished run has nothing left to open.
            if (!state.isPlaying || state.activeEvent) return state;
            const node = state.activeNodes.find(n => n.id === action.payload);
            if (!node) return state;
            const event = EVENTS.find(e => e.id === node.eventId);
            if (!event) return state;

            return {
                ...state,
                activeEvent: event,
                pendingOutcome: null,
                activeNodes: state.activeNodes.filter(n => n.id !== action.payload) // Remove node on open
            };
        }

        case 'DISMISS_OUTCOME':
            // An unanswered card cannot be waved away.
            if (!state.pendingOutcome) return state;
            return { ...state, activeEvent: null, pendingOutcome: null };

        case 'HANDLE_CHOICE': {
            if (!state.isPlaying || !state.activeEvent || state.pendingOutcome) return state;
            const choice = state.activeEvent.choices[action.payload];
            if (!choice) return state;
            const eventId = state.activeEvent.id;

            const budget = state.budget + (choice.effects.budget || 0);
            const happiness = clampValue(state.happiness + (choice.effects.happiness || 0));
            const cleanliness = clampValue(state.cleanliness + (choice.effects.cleanliness || 0));
            const eventsSolved = state.eventsSolved + 1;

            // Resolving an event can push a stat past a goal threshold, or tick the
            // "events solved" counter over the line — so re-score goals here too.
            const result = evaluateQuests(state.quests, {
                budget, happiness, cleanliness, day: state.day, eventsSolved,
                sustainDays: state.sustainDays,
            });

            // A choice can bankrupt the region outright, so the run ends here.
            // Deferring the check to the next TICK let the player keep playing on
            // stats that were already fatal, and even recover from them. A goal
            // reached by the same choice does not save the run either.
            const isGameOver = hasCollapsed(budget, happiness, cleanliness);

            const reward = isGameOver ? NO_REWARD : result.reward;
            const nextBudget = budget + reward.budget;
            const nextHappiness = clampValue(happiness + reward.happiness);
            const nextCleanliness = clampValue(cleanliness + reward.cleanliness);

            // Where the choice carries an explainer, the modal stays open on it:
            // the effect is already applied, and the card is the only place the
            // player is told *why* it happened. A run that just ended skips it,
            // because the game-over screen takes the screen anyway.
            const explain = !!choice.outcome && !isGameOver;

            // Dirty deals grow Kara Holding one step each; every second clean
            // choice grows the co-op. Both make the news the same moment.
            const dirty = isDirtyDeal(choice);
            const payback = paybackOf(choice);
            const cleanChoices = state.cleanChoices + (isCleanChoice(choice) ? 1 : 0);
            const holdingTier = dirty ? Math.min(5, state.holdingTier + 1) : state.holdingTier;
            const coopTier = Math.min(5, Math.floor(cleanChoices / 2));
            const news: NewsItem[] = [...state.news];
            const inland = getRegion(state.countryId, state.regionId)?.inland;
            if (holdingTier > state.holdingTier) news.push({ day: state.day, key: `holding${holdingTier}${holdingTier === 5 && inland ? 'Inland' : ''}` });
            if (coopTier > state.coopTier) news.push({ day: state.day, key: `coop${coopTier}` });

            return {
                ...state,
                budget: nextBudget,
                happiness: nextHappiness,
                cleanliness: nextCleanliness,
                eventsSolved,
                decisions: [...state.decisions, { day: state.day, eventId, choiceIndex: action.payload, dirty }],
                holdingTier, coopTier, cleanChoices, news,
                firstCritical: markCritical(state.firstCritical, { budget: nextBudget, happiness: nextHappiness, cleanliness: nextCleanliness }, state.day),
                quests: result.quests,
                toasts: [...state.toasts, ...result.completedTitles.map(text => ({ text, kind: 'quest' as const }))],
                // Consequences this choice books for later. They land on their own
                // day, long after the modal is closed and forgotten.
                // Deciding a sequel settles what its first part still had coming:
                // the waste cannot be turned back at the border a second time.
                scheduled: [
                    ...state.scheduled.filter(i => i.payback || i.eventId !== state.activeEvent?.follows?.eventId),
                    ...(choice.delayed ?? []).map(d => ({
                        dueDay: state.day + d.inDays, effects: d.effects, message: d.message,
                        causeDay: state.day, eventId, choiceIndex: action.payload,
                    })),
                    ...(payback > 0 ? [{
                        dueDay: state.day + TUNING.paybackDays, effects: { budget: payback },
                        causeDay: state.day, eventId, choiceIndex: action.payload, payback: true,
                    }] : []),
                ],
                activeEvent: explain ? state.activeEvent : null,
                pendingOutcome: explain
                    ? { eventId: state.activeEvent.id, choiceIndex: action.payload }
                    : null,
                isPlaying: !isGameOver,
                isGameOver,
            };
        }

        case 'TICK': {
            // One TICK advances the game by a single day. The player ends the day
            // themselves, but never with a crisis card still open.
            if (!state.isPlaying || state.activeEvent) return state;
            const currentRegion = getRegion(state.countryId, state.regionId);
            const modifiers = currentRegion?.modifiers;

            const { dailyBudgetChange, dailyHappinessChange } = calculateDailyTax(state.taxRate, modifiers);
            const passive = calculatePassiveIncome(state.completedProjectIds, PROJECTS);

            // Daily decay is the core pressure — a region left alone slowly degrades.
            const happinessDecay = TUNING.happinessDecayPerDay * (modifiers?.happinessDecayMultiplier ?? 1);
            const cleanlinessDecay = TUNING.cleanlinessDecayPerDay * (modifiers?.cleanlinessDecayMultiplier ?? 1);

            let nextBudget = state.budget + dailyBudgetChange + passive.budget;
            let nextHappiness = state.happiness + dailyHappinessChange + passive.happiness - happinessDecay
                - TUNING.holdingUnrestPerTier * state.holdingTier;
            // Kara Holding's plants pollute every day (and people live next to them,
            // hence the unrest above); the co-op cleans a little.
            let nextCleanliness = state.cleanliness + passive.cleanliness - cleanlinessDecay
                - TUNING.holdingDecayPerTier * state.holdingTier + TUNING.coopCleanPerTier * state.coopTier;

            // Consequences booked days ago come due. Using <= rather than === so a
            // scheduled item can never be skipped.
            const dueToday: ScheduledEffect[] = [];
            const stillPending: ScheduledEffect[] = [];
            for (const item of state.scheduled) {
                (item.dueDay <= state.day + 1 ? dueToday : stillPending).push(item);
            }
            for (const item of dueToday) {
                nextBudget += item.effects.budget ?? 0;
                nextHappiness += item.effects.happiness ?? 0;
                nextCleanliness += item.effects.cleanliness ?? 0;
            }

            // Advance projects; apply one-time effects for the ones that finish today.
            const nextActiveProjects: ActiveProject[] = [];
            const nextCompletedProjects = [...state.completedProjectIds];
            for (const p of state.activeProjects) {
                const remaining = p.daysRemaining - 1;
                if (remaining <= 0) {
                    nextCompletedProjects.push(p.id);
                    if (p.effects.happiness) nextHappiness += p.effects.happiness;
                    if (p.effects.cleanliness) nextCleanliness += p.effects.cleanliness;
                } else {
                    nextActiveProjects.push({ ...p, daysRemaining: remaining });
                }
            }

            const nextDay = state.day + 1;

            // Crisis nodes escalate the longer they're ignored: each active node
            // bleeds stats every day (more as it grows more severe), and a node left
            // until it erupts deals a big one-time hit before disappearing.
            const survivingNodes: EventNode[] = [];
            let eruptions = 0;
            for (const n of state.activeNodes) {
                if (nextDay - n.spawnDay >= TUNING.nodeEruptionDays) {
                    eruptions++;
                    continue;
                }
                const bleed = getNodeBleed(getNodeSeverity(n.spawnDay, nextDay));
                nextHappiness -= bleed.happiness;
                nextCleanliness -= bleed.cleanliness;
                survivingNodes.push(n);
            }
            if (eruptions > 0) {
                nextHappiness -= eruptions * TUNING.nodeEruptionHappinessPenalty;
                nextCleanliness -= eruptions * TUNING.nodeEruptionCleanlinessPenalty;
            }

            // Crises that blow up tomorrow unless the player opens them today:
            // the day report names them, so "what do I put off?" is a choice
            // made with the cost in view rather than discovered afterwards.
            const eruptTomorrow = survivingNodes.filter(n => nextDay + 1 - n.spawnDay >= TUNING.nodeEruptionDays).length;

            nextHappiness = clampValue(nextHappiness);
            nextCleanliness = clampValue(nextCleanliness);

            // Victory is earned by *sustaining* both stats, not by a one-off spike.
            // Computed here (before evaluateQuests) so a sustainDays-based goal sees
            // the correct value for the day that just ticked, not a stale one.
            const holding = nextHappiness >= TUNING.sustainThreshold && nextCleanliness >= TUNING.sustainThreshold;
            const nextSustainDays = holding ? state.sustainDays + 1 : 0;

            // Goals (day / passive-stat thresholds) may complete this tick.
            const result = evaluateQuests(state.quests, {
                budget: nextBudget, happiness: nextHappiness, cleanliness: nextCleanliness,
                day: nextDay, eventsSolved: state.eventsSolved, sustainDays: nextSustainDays,
            });
            const collapsed = hasCollapsed(nextBudget, nextHappiness, nextCleanliness);
            const isVictory = !collapsed && nextSustainDays >= TUNING.sustainGoalDays;
            const isGameOver = collapsed || isVictory;
            if (!collapsed) {
                nextBudget += result.reward.budget;
                nextHappiness = clampValue(nextHappiness + result.reward.happiness);
                nextCleanliness = clampValue(nextCleanliness + result.reward.cleanliness);
            }

            // Letters: delayed costs arrive by mail, dirty deals are remembered a
            // few days later (both rationed by mayRecall; the stat cost still lands
            // when a letter is skipped), and each mood letter comes at most once per run.
            let letters = state.letters;
            const mayRecall = () => {
                const past = letters.filter(l => l.kind === 'delayed' || l.kind === 'dirty');
                const last = past[past.length - 1];
                return past.length < TUNING.pastLetterMax && (!last || nextDay - last.day >= TUNING.pastLetterGapDays);
            };
            for (const item of dueToday.filter(i => !i.payback)) {
                if (!mayRecall()) break;
                letters = addLetter(letters, state.regionId, 'delayed', nextDay, {
                    eventId: item.eventId, causeDay: item.causeDay, message: item.message, effects: item.effects,
                });
            }
            for (const d of state.decisions) {
                if (d.dirty && d.day + TUNING.dirtyLetterDays === nextDay && mayRecall()) {
                    letters = addLetter(letters, state.regionId, 'dirty', nextDay, { eventId: d.eventId, causeDay: d.day });
                }
            }
            const sent = (k: LetterKind) => letters.some(l => l.kind === k);
            const mood: LetterKind | null =
                nextCleanliness < 30 && !sent('cleanBad') ? 'cleanBad'
                : nextHappiness < 30 && !sent('happyBad') ? 'happyBad'
                : nextCleanliness >= 70 && !sent('cleanGood') ? 'cleanGood'
                : null;
            if (mood) letters = addLetter(letters, state.regionId, mood, nextDay);

            // Dated with the evening it is read on, so no headline runs twice.
            const news: NewsItem[] = [...state.news];
            for (const id of nextCompletedProjects.slice(state.completedProjectIds.length)) {
                news.push({ day: state.day, key: 'project', params: { project: id } });
                // A regional project opening gets a letter from the citizen it matters to.
                const from = PROJECT_LETTERS[id]?.from;
                if (from) letters = addLetter(letters, state.regionId, 'project', nextDay, { projectId: id, characterId: from });
            }
            if (nextSustainDays > 0 && nextSustainDays % 5 === 0) news.push({ day: state.day, key: 'sustain', params: { days: nextSustainDays } });

            // Spawn new crisis nodes (region frequency scales the odds).
            const spawned = isGameOver
                ? { activeNodes: survivingNodes, usedEventIds: state.usedEventIds, rngSeed: state.rngSeed }
                : spawnNodes({ ...state, activeNodes: survivingNodes, completedProjectIds: nextCompletedProjects }, nextDay,
                    TUNING.baseSpawnChance * (modifiers?.eventFrequencyMultiplier ?? 1));
            const newNodes = spawned.activeNodes;
            const newUsedEventIds = spawned.usedEventIds;
            const rngSeed = spawned.rngSeed;

            return {
                ...state,
                day: nextDay,
                budget: nextBudget,
                happiness: nextHappiness,
                cleanliness: nextCleanliness,
                activeProjects: nextActiveProjects,
                completedProjectIds: nextCompletedProjects,
                activeNodes: newNodes,
                usedEventIds: newUsedEventIds,
                rngSeed,
                sustainDays: nextSustainDays,
                scheduled: stillPending,
                quests: result.quests,
                toasts: [...state.toasts, ...result.completedTitles.map(text => ({ text, kind: 'quest' as const }))],
                letters, news,
                firstCritical: markCritical(state.firstCritical, { budget: nextBudget, happiness: nextHappiness, cleanliness: nextCleanliness }, nextDay),
                dayReport: {
                    day: state.day,
                    budget: nextBudget - state.budget,
                    happiness: nextHappiness - state.happiness,
                    cleanliness: nextCleanliness - state.cleanliness,
                    erupted: eruptions,
                    // No tomorrow once the run has ended.
                    eruptTomorrow: isGameOver ? 0 : eruptTomorrow,
                },
                isPlaying: !isGameOver,
                isGameOver,
                isVictory,
            };
        }

        default:
            return state;
    }
}
