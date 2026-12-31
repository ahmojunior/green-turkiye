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
// He rises from the bottom edge, turns his head after the cursor and says the
// line; he moves to the right edge when he would stand in front of his subject.

interface Hint {
    id: string;
    text: string;          // translation key
    mood: MikeyMood;
    target?: string;       // CSS selector Mikey points at and highlights
}

// Typing speed; the mouth moves with the letter being typed.
const CHAR_MS = 45;
const CLOSED = { open: 0, wide: 1 };
function mouthFor(ch: string): MikeyPose['mouth'] {
    if (/[aeäAEÄ]/.test(ch)) return { open: 1, wide: 1 };
    if (/[oöuüOÖUÜ]/.test(ch)) return { open: .8, wide: 0 };
    if (/[ıiIİ]/.test(ch)) return { open: .4, wide: 1 };
    if (/[bmpBMP]/.test(ch)) return CLOSED;
    return /[\p{L}\p{N}]/u.test(ch) ? { open: .3, wide: .6 } : CLOSED;
}

// How far down the figure his shoulders are, from SHOULDER_Y and FRAME in mikey3d
// (not imported: that would pull three.js into the first download).
const SHOULDER_AT = .57;

/** Where `el` ends up in the window, without the entrance animation's offset. */
function restingBox(root: HTMLElement, el: HTMLElement) {
    const r = root.getBoundingClientRect();
    const left = r.left + el.offsetLeft, top = r.top + el.offsetTop;
    return { left, top, right: left + el.offsetWidth, bottom: top + el.offsetHeight };
}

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
    // Changes with the window, so everything measured below is measured again;
    // a phone turns on its side just as the first hint shows.
    const [view, setView] = useState('');
    useEffect(() => {
        const onResize = () => setView(`${innerWidth}x${innerHeight}`);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);
    const rootRef = useRef<HTMLDivElement>(null);
    const figureRef = useRef<HTMLDivElement>(null);
    const speechRef = useRef<HTMLButtonElement>(null);
    const wordsRef = useRef<HTMLSpanElement>(null);
    const poseRef = useRef<MikeyPose>({ mood: 'idle', talking: false, mouth: CLOSED, aim: null, side: 1 });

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
        poseRef.current.mouth = talking ? mouthFor(text[count]) : CLOSED;
    }, [hint?.mood, talking, text, count]);

    // Wrapped text leaves its box as wide as it may get; pull it in to the lines.
    useLayoutEffect(() => {
        const speech = speechRef.current, words = wordsRef.current;
        if (!speech || !words) return;
        speech.style.width = '';
        const { paddingLeft, paddingRight } = getComputedStyle(speech);
        speech.style.width = `${Math.ceil(words.offsetWidth + parseFloat(paddingLeft) + parseFloat(paddingRight)) + 1}px`;
    }, [text, view]);

    // Highlight the target, stand clear of it and aim Mikey's arm at it.
    useLayoutEffect(() => {
        const pose = poseRef.current;
        const root = rootRef.current, figure = figureRef.current, speech = speechRef.current;
        pose.aim = null;
        if (!root || !figure || !speech) return;
        const el = hint?.target ? document.querySelector<HTMLElement>(hint.target) : null;
        const a = el?.getBoundingClientRect();
        // The HUD lies above Mikey; only a crisis on the map can end up behind him.
        const covers = (box: ReturnType<typeof restingBox>) => el?.dataset.hint === 'node' && !!a
            && a.right > box.left - 16 && a.left < box.right + 16 && a.bottom > box.top - 16 && a.top < box.bottom + 16;
        const blocked = (side: 'left' | 'right') => {
            root.dataset.side = side;
            return covers(restingBox(root, figure)) || covers(restingBox(root, speech));
        };
        if (blocked('left') && blocked('right')) root.dataset.side = 'left';
        pose.side = root.dataset.side === 'right' ? -1 : 1;
        if (!el || !a) return;
        el.classList.add('hint-target');
        const b = restingBox(root, figure);
        pose.aim = Math.atan2(a.top + a.height / 2 - (b.top + (b.bottom - b.top) * SHOULDER_AT), a.left + a.width / 2 - (b.left + b.right) / 2) * 180 / Math.PI;
        return () => el.classList.remove('hint-target');
    }, [hint?.id, hint?.target, text, view]);

    if (!hint) return null;

    // The first tap finishes the line, the next one closes it.
    const tap = () => {
        if (talking) setTyped({ line, count: text.length });
        else setShownId(null);
    };

    return (
        <div ref={rootRef} className="mikey-tutor">
            <div ref={figureRef} className="mikey-tutor-figure">
                <Mikey3D pose={poseRef} fallbackMood={hint.mood} className="w-full h-full" />
            </div>
            <button ref={speechRef} key={hint.id} type="button" onClick={tap} className="mikey-speech">
                <svg className="mikey-speech-tail" viewBox="0 0 40 34" aria-hidden="true"><path d="M40 2C28 9 14 10 1 5C8 21 23 31 40 32Z" /></svg>
                {/* Screen readers get the whole line at once. The unsaid part
                    stays invisible in place, so the box never changes size. */}
                <span className="sr-only" role="status">{text}</span>
                <span ref={wordsRef} aria-hidden="true">
                    <span className="mikey-speech-said">{text.slice(0, count)}</span>
                    <span className="opacity-0">{text.slice(count)}</span>
                </span>
                <span className="mikey-speech-ok" data-ready={!talking}>{t('hint.ok')}</span>
            </button>
        </div>
    );
}
