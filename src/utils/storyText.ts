import type { Lang } from '../contexts/language-context';
import type { GameEvent, GameState, Letter, NewsItem } from '../types';
import { EVENTS } from '../data/events';
import { PROJECTS } from '../data/projects';
import { AGAIN, CAUSE_LETTERS, CLOSING, MOOD_LETTERS, VOICES } from '../data/letters';
import { HEADLINES, PROJECT_LETTERS, findCharacter } from '../data/story';
import { causeOf } from './consequences';

export const fill = (text: string, params: Record<string, string | number>) =>
    text.replace(/\{(\w+)\}/g, (m, k) => (k in params ? String(params[k]) : m));

const eventTitle = (id: string | undefined, lang: Lang) =>
    EVENTS.find(e => e.id === id)?.title[lang] ?? '';

/**
 * A letter as the player reads it. `letters` is the run's whole mailbag: people
 * introduce themselves once, and a second letter of a kind is worded differently.
 */
export function letterText(letter: Letter, letters: Letter[], lang: Lang) {
    const character = findCharacter(letter.characterId);
    const voice = VOICES[letter.characterId];
    const earlier = letters.slice(0, letters.findIndex(l => l.id === letter.id));
    const { kind } = letter;
    const part = kind === 'cleanGood' || kind === 'cleanBad' || kind === 'happyBad'
        ? MOOD_LETTERS[kind][voice.outlook]
        : CAUSE_LETTERS[kind][earlier.filter(l => l.kind === kind).length % CAUSE_LETTERS[kind].length];
    const good = kind === 'cleanGood' || kind === 'project';
    const params = {
        days: letter.causeDay !== undefined ? letter.day - letter.causeDay : 0,
        event: eventTitle(letter.eventId, lang),
        project: PROJECTS.find(p => p.id === letter.projectId)?.name[lang] ?? '',
    };
    const line = letter.message ?? PROJECT_LETTERS[letter.projectId ?? '']?.highlight ?? part.line;
    return {
        hand: voice.hand,
        intro: (earlier.some(l => l.characterId === letter.characterId) ? AGAIN : voice.intro)[lang],
        body: fill(part.body[lang], params),
        line: fill(line?.[lang] ?? '', params),
        closing: CLOSING[good ? 'good' : 'bad'][lang],
        ps: good ? voice.ps[lang] : null,
        name: character?.name ?? '',
        role: character?.role[lang] ?? '',
        province: character?.province ?? '',
    };
}

export function headlineText(item: NewsItem, lang: Lang) {
    const project = PROJECTS.find(p => p.id === item.params?.project)?.name[lang];
    return fill(HEADLINES[item.key]?.[lang] ?? '', { ...item.params, ...(project ? { project } : {}) });
}

/**
 * The line above a crisis that says what the player did to bring it on, or what
 * they chose the last time it came. Null for a crisis that is simply new.
 */
export function causeText(event: GameEvent, run: GameState, lang: Lang, t: (key: string) => string): string | null {
    const choiceOf = (eventId: string, index: number) => EVENTS.find(e => e.id === eventId)?.choices[index]?.text[lang] ?? '';
    const cause = causeOf(event, run, run.day);
    if (cause?.kind === 'choice') {
        const { day, eventId, choiceIndex } = cause.decision;
        return fill(t('event.cause.choice'), { day, choice: choiceOf(eventId, choiceIndex), event: eventTitle(eventId, lang) });
    }
    if (cause?.kind === 'project') return fill(t('event.cause.project'), { day: cause.day, project: PROJECTS.find(p => p.id === cause.projectId)?.name[lang] ?? '' });
    if (cause) return fill(t(`event.cause.${cause.kind}`), { n: cause.count });
    const before = run.decisions.filter(d => d.eventId === event.id).pop();
    return before ? fill(t('event.cause.again'), { day: before.day, choice: choiceOf(event.id, before.choiceIndex) }) : null;
}
