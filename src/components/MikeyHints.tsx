import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { GameState } from '../types';
import { TUNING, getNodeSeverity } from '../utils/gameLogic';
import { useLanguage } from '../contexts/language-context';
import type { MikeyPose } from '../utils/mikey3d';
import type { MikeyMood } from './Mikey';
import { Mikey3D } from './Mikey3D';

// First-time hints. Each fires once per player (remembered in localStorage),
// only one is on screen at a time, and a tap closes it. The game never waits
// for a hint: it is never modal, and Mikey himself lets taps through to the map.
// He stands on the left, turns his head after the cursor and says the line.

interface Hint {
    id: string;
    text: string;          // translation key
    mood: MikeyMood;
    target?: string;       // CSS selector Mikey points at and highlights
}

// Typing speed; the mouth moves with the letter being typed.
const CHAR_MS = 45;
const mouthFor = (ch: string) => /[aeıioöuüäAEIİOÖUÜÄ]/.test(ch) ? 1 : /\p{L}|\p{N}/u.test(ch) ? .35 : 0;

const SEEN_KEY = 'greenTurkiye_hintsSeen';

// Storage can throw (private mode, blocked site data); hints then just repeat.
const readSeen = (): string[] => {
    try { return JSON.parse(localStorage.getItem(SEEN_KEY) ?? '[]'); } catch { return []; }
};
const writeSeen = (ids: string[]) => {
    try { localStorage.setItem(SEEN_KEY, JSON.stringify(ids)); } catch { /* not persisted */ }
};
// Every hint whose trigger holds right now, in priority order.
function activeHints(s: GameState): Hint[] {
    const out: Hint[] = [];
    if (s.cleanliness < TUNING.criticalStat) out.push({ id: 'lowCleanliness', text: 'hint.lowCleanliness', mood: 'sad', target: '[data-hint="stat-cleanliness"]' });
    if (s.happiness < TUNING.criticalStat) out.push({ id: 'lowHappiness', text: 'hint.lowHappiness', mood: 'sad', target: '[data-hint="stat-happiness"]' });
    if (s.budget < TUNING.criticalBudget) out.push({ id: 'lowBudget', text: 'hint.lowBudget', mood: 'sad', target: '[data-hint="stat-budget"]' });
    if (s.activeNodes.some(n => getNodeSeverity(n.spawnDay, s.day) >= 2)) {
        out.push({ id: 'nodeGrew', text: 'hint.nodeGrew', mood: 'alarmed', target: '[data-hint="node"][data-severity="2"], [data-hint="node"][data-severity="3"]' });
    }
    if (s.activeNodes.length > 0) out.push({ id: 'firstNode', text: 'hint.firstNode', mood: 'point', target: '[data-hint="node"]' });
    if (s.eventsSolved > 0 && s.budget < TUNING.startBudget) out.push({ id: 'tax', text: 'hint.tax', mood: 'point', target: '[data-hint="tax"]' });
    if (s.eventsSolved > 0) out.push({ id: 'endDay', text: 'hint.endDay', mood: 'point', target: '[data-hint="end-day"]' });
    return out;
}

export function MikeyHints({ state, muted }: { state: GameState; muted: boolean }) {
    const { t, lang } = useLanguage();
    const [seen, setSeen] = useState(readSeen);
    // The hint on screen. It counts as seen the moment it shows, and stays only
    // while its trigger holds or until tapped, so it never comes back later.
    const [shownId, setShownId] = useState<string | null>(null);
    // How much of the line Mikey has said so far.
    const [typed, setTyped] = useState({ line: '', count: 0 });
    const figureRef = useRef<HTMLDivElement>(null);
    const poseRef = useRef<MikeyPose>({ mood: 'idle', talking: false, mouth: 0, aim: null });

    // Hidden while a crisis card is open, which covers the screen anyway, and
    // while a finished goal is announced in the same place.
    const list = muted || state.activeEvent || state.isGameOver || state.toasts.length > 0 ? [] : activeHints(state);
    const hint = list.find(h => h.id === shownId) ?? list.find(h => !seen.includes(h.id));
    if (hint && hint.id !== shownId) {
        setShownId(hint.id);
        setSeen([...seen, hint.id]);
    }
    useEffect(() => writeSeen(seen), [seen]);

    const text = hint ? t(hint.text) : '';
    const line = hint ? `${hint.id}:${lang}` : '';
    const count = typed.line === line ? typed.count : 0;
    const talking = count < text.length;

    // Say the line letter by letter.
    useEffect(() => {
        if (!talking) return;
        const timer = setTimeout(() => setTyped({ line, count: count + 1 }), CHAR_MS);
        return () => clearTimeout(timer);
    }, [line, count, talking]);

    useLayoutEffect(() => {
        poseRef.current.mood = hint?.mood ?? 'idle';
        poseRef.current.talking = talking;
        poseRef.current.mouth = talking ? mouthFor(text[count]) : 0;
    }, [hint?.mood, talking, text, count]);

    // Highlight the target and aim Mikey's arm at it.
    useLayoutEffect(() => {
        const pose = poseRef.current;
        pose.aim = null;
        if (!hint?.target) return;
        const el = document.querySelector<HTMLElement>(hint.target);
        const figure = figureRef.current;
        if (!el || !figure) return;
        el.classList.add('hint-target');
        // shortcut: aimed once per hint, not on resize; fine while hints are short-lived.
        const a = el.getBoundingClientRect();
        const b = figure.getBoundingClientRect();
        // The shoulders sit a little over two thirds down the figure.
        pose.aim = Math.atan2(a.top + a.height / 2 - (b.top + b.height * 0.69), a.left + a.width / 2 - (b.left + b.width / 2)) * 180 / Math.PI;
        return () => el.classList.remove('hint-target');
    }, [hint?.id, hint?.target]);

    if (!hint) return null;

    // The first tap finishes the line, the next one closes it.
    const tap = () => {
        if (talking) setTyped({ line, count: text.length });
        else setShownId(null);
    };

    return (
        <div className="mikey-tutor">
            <div ref={figureRef} className="mikey-tutor-figure">
                <Mikey3D pose={poseRef} fallbackMood={hint.mood} className="w-full h-full" />
            </div>
            <button key={hint.id} type="button" onClick={tap} className="mikey-speech glass-panel">
                {/* Screen readers get the whole line at once. The unsaid part
                    stays invisible in place, so the box never changes size. */}
                <span className="sr-only" role="status">{text}</span>
                <span aria-hidden="true">
                    <span className="mikey-speech-said">{text.slice(0, count)}</span>
                    <span className="opacity-0">{text.slice(count)}</span>
                </span>
            </button>
        </div>
    );
}
