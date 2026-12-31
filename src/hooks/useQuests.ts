import { useEffect } from 'react';
import { useGame } from './useGame';

// Goal *state* lives in the reducer; this hook only handles the UI edge:
// auto-dismissing the "goal completed" toast a few seconds after it appears.
// Toasts are a queue, so goals completed in the same tick are shown one after
// another instead of all but the last being dropped.
// While a window covers the screen (`paused`) the toast waits, or it would expire unseen.
export function useQuestNotifications(paused: boolean) {
    const { gameState, clearQuestToast } = useGame();
    const current = gameState.toasts[0];

    useEffect(() => {
        if (!current || paused) return;
        const timer = setTimeout(clearQuestToast, 3000);
        return () => clearTimeout(timer);
    }, [current, paused, clearQuestToast]);
}
