import { useLayoutEffect } from 'react';

// The second half of a double click lands on whatever has just appeared under the
// cursor: a choice nobody has read, or "End Day" behind a closing card. So for a
// moment after the screen changes, clicks count for nothing.
const GUARD_MS = 350;
let changedAt = -Infinity;

/** Marks the screen as changed whenever `view` does. */
export function useViewChange(view: unknown) {
    useLayoutEffect(() => { changedAt = performance.now(); }, [view]);
}

/** For the root element: swallows clicks aimed at the previous screen, and held-down keys. */
export const clickGuard = {
    onClickCapture: (e: React.MouseEvent) => {
        if (performance.now() - changedAt < GUARD_MS) { e.preventDefault(); e.stopPropagation(); }
    },
    onKeyDownCapture: (e: React.KeyboardEvent) => {
        if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
    },
};
