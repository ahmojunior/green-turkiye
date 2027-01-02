import type { Decision, GameEvent, GameState } from '../types';

// ---------------------------------------------------------------------------
// Crises that happen because of something the player did. The reducer asks
// causeOf() whether one may be drawn, and the card shows the very same answer, so
// the game can never name a cause that is not in the run's own record.
// ---------------------------------------------------------------------------

export type Cause =
    | { kind: 'choice'; decision: Decision }           // a crisis decided earlier
    | { kind: 'project'; day: number; projectId: string }
    | { kind: 'coop'; count: number }                  // clean choices so far
    | { kind: 'holding'; count: number };              // dirty deals so far

type RunRecord = Pick<GameState, 'decisions' | 'news' | 'coopTier' | 'holdingTier' | 'cleanChoices'>;

export const isConsequence = (e: GameEvent) =>
    !!(e.follows || e.followsProject || e.requiresCoop || e.requiresHolding);

/** What the player did that brings this crisis on by `day`; null while it has not happened. */
export function causeOf(e: GameEvent, run: RunRecord, day: number): Cause | null {
    if (e.follows) {
        const { eventId, choices, afterDays = 0 } = e.follows;
        const decision = run.decisions.find(d => d.eventId === eventId
            && (!choices || choices.includes(d.choiceIndex)) && day - d.day >= afterDays);
        return decision ? { kind: 'choice', decision } : null;
    }
    if (e.followsProject) {
        const { projectId, afterDays = 0 } = e.followsProject;
        // The news is where the run records the day a project opened.
        const opened = run.news.find(n => n.key === 'project' && n.params?.project === projectId && day - n.day >= afterDays);
        return opened ? { kind: 'project', day: opened.day, projectId } : null;
    }
    if (e.requiresCoop) return run.coopTier >= e.requiresCoop ? { kind: 'coop', count: run.cleanChoices } : null;
    if (e.requiresHolding) return run.holdingTier >= e.requiresHolding ? { kind: 'holding', count: run.decisions.filter(d => d.dirty).length } : null;
    return null;
}
