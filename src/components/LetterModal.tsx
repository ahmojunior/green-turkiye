import type { CSSProperties } from 'react';
import type { Letter } from '../types';
import type { Hand } from '../data/letters';
import { getCountry, getRegion } from '../data/countries';
import { REGION_COLOR } from '../data/mapPalette';
import { useLanguage } from '../contexts/language-context';
import { viewBoxOf } from '../utils/geometry';
import { letterText } from '../utils/storyText';

const ENVELOPE: Record<Hand, string> = { old: '#D9C49A', work: '#C9A777', neat: '#B9CFD9' };
const FONT: Record<Hand, string> = { old: "'Marck Script'", work: "'Kalam'", neat: "'Patrick Hand'" };

// A citizen's letter: the envelope it came in and the page itself. It can be
// long and ordinary; the one sentence that matters is underlined in red.
export function LetterModal({ letter, letters, countryId, regionId, onClose }: {
    letter: Letter;
    letters: Letter[];
    countryId: string | null;
    regionId: string | null;
    onClose: () => void;
}) {
    const { lang, t } = useLanguage();
    const l = letterText(letter, letters, lang);
    const day = t('letter.dayLabel').replace('{day}', String(letter.day));
    const country = getCountry(countryId);
    const paths = country?.provincePaths.filter(p => p.region === regionId) ?? [];
    const land = REGION_COLOR[regionId ?? ''] ?? '#93B764';

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 mobile-landscape:p-2 backdrop-blur-sm animate-overlay-in">
            <div role="dialog" aria-modal="true" aria-label={`${t('letter.from')} ${l.name}`} className="flex items-center justify-center max-w-full">
                {/* The envelope lies left of the page, partly under it; the close button stays in view while the page scrolls. */}
                <div className="w-72 mobile-landscape:w-52 shrink-0 animate-fade-in -mr-4 flex flex-col gap-6 mobile-landscape:gap-4">
                    <div className="letter-envelope" style={{ '--envelope': ENVELOPE[l.hand] } as CSSProperties}>
                        <p className="absolute left-3 top-2.5 text-[11px] leading-snug font-semibold mobile-landscape:left-2 mobile-landscape:top-2 mobile-landscape:text-[9px] max-w-[40%]">
                            {l.name}<br />{l.role}<br />{l.province}
                        </p>
                        <p className="absolute left-[10%] bottom-[13%] text-xl leading-tight mobile-landscape:text-sm mobile-landscape:leading-tight" style={{ fontFamily: `${FONT[l.hand]}, cursive` }}>
                            {t('letter.addressee')}<br />{getRegion(countryId, regionId)?.name[lang]}
                        </p>
                        {paths.length > 0 && (
                            <svg viewBox={viewBoxOf(paths.map(p => p.d))} className="letter-stamp absolute right-6 top-2.5 w-16 h-[4.5rem] mobile-landscape:right-4 mobile-landscape:top-2 mobile-landscape:w-11 mobile-landscape:h-[3.25rem]" aria-hidden="true">
                                <rect x="-9999" y="-9999" width="29999" height="29999" fill="#2E6E86" />
                                {paths.map((p, i) => <path key={i} d={p.d} strokeWidth={0.6} vectorEffect="non-scaling-stroke" stroke="#1D4B5C" fill={p.name === l.province ? '#F2C94C' : land} />)}
                            </svg>
                        )}
                        {/* Postmark, half on the stamp */}
                        <svg viewBox="0 0 150 80" className="absolute right-[4.2rem] top-5 w-28 mobile-landscape:right-12 mobile-landscape:top-4 mobile-landscape:w-20 -rotate-12 opacity-75" fill="none" stroke="#1E2430" strokeWidth="1.6" aria-hidden="true">
                            <circle cx="110" cy="40" r="36" /><circle cx="110" cy="40" r="23" />
                            {[24, 34, 44, 54].map(y => <path key={y} d={`M4 ${y}q9 -6 18 0t18 0t18 0t18 0`} />)}
                            <path id="postmark-arc" d="M82.5 40a27.5 27.5 0 1 1 55 0" stroke="none" />
                            <g fill="#1E2430" stroke="none" fontWeight="700" textAnchor="middle">
                                <text fontSize={l.province.length > 14 ? 6.5 : 9}><textPath href="#postmark-arc" startOffset="50%">{l.province}</textPath></text>
                                <text x="110" y="44" fontSize="11">{day}</text>
                            </g>
                        </svg>
                    </div>
                    <button
                        onClick={onClose}
                        autoFocus
                        className="mr-8 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 min-h-11 transition-colors mobile-landscape:py-2 mobile-landscape:min-h-10 mobile-landscape:text-sm"
                    >
                        {t('letter.close')}
                    </button>
                </div>

                <article tabIndex={0} className="letter-out relative min-w-0 max-h-[92dvh] overflow-y-auto shadow-[0_18px_44px_rgb(0_0_0/.5)] mobile-landscape:max-h-[94dvh]">
                    <div className="letter-page" data-hand={l.hand}>
                        <p className="text-right pt-[var(--line)]">{l.province}, {day}</p>
                        <p>{t('letter.greeting')}</p>
                        <p className="indent-6">{l.intro}</p>
                        <p className="indent-6">{l.body} <strong className="letter-line font-normal">{l.line}</strong></p>
                        <div className="pt-[var(--line)] text-right">
                            <p>{l.closing}</p>
                            <p className="text-[1.5em] h-[calc(2*var(--line))] leading-[calc(2*var(--line))] pr-3"><span className="inline-block -rotate-3">{l.name}</span></p>
                        </div>
                        {l.ps && <p>{t('letter.ps')} {l.ps}</p>}
                    </div>
                </article>
            </div>
        </div>
    );
}
