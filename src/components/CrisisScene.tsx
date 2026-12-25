import type { GameEvent } from '../types';
import { getCountry, getRegion } from '../data/countries';
import { topicOf } from '../data/crisisTopic';
import { EXHAUSTED } from '../data/mapPalette';
import { viewBoxOf } from '../utils/geometry';
import { useLanguage } from '../contexts/language-context';

// Head of a crisis card: where it happens (the region, with the provinces the
// text names lit up) and what it is about. The topic sets the colour, so a
// water crisis and a waste crisis no longer look the same.
export function CrisisScene({ event, countryId, regionId }: { event: GameEvent; countryId: string | null; regionId: string | null }) {
  const { lang, t } = useLanguage();
  const { tag, Icon, color } = topicOf(event);
  const paths = getCountry(countryId)?.provincePaths.filter(p => p.region === regionId) ?? [];
  const named = event.location?.nationwide ? [] : (event.location?.provinces ?? []).filter(n => paths.some(p => p.name === n));
  const lit = (name: string) => named.length === 0 || named.includes(name);
  const place = named.length > 0 && named.length <= 3 ? named.join(', ') : getRegion(countryId, regionId)?.name[lang] ?? t('topic.wholeRegion');

  return (
    <div style={{ background: `color-mix(in oklab, ${color} 46%, #0E2A36)` }}>
      <div className="flex items-center gap-5 px-6 pt-5 pb-4 mobile-landscape:gap-3 mobile-landscape:px-3 mobile-landscape:py-2">
        {paths.length > 0 && (
          <svg viewBox={viewBoxOf(paths.map(p => p.d))} className="w-32 h-28 shrink-0 mobile-landscape:w-20 mobile-landscape:h-16" aria-hidden="true">
            {paths.map((p, i) => <path key={i} d={p.d} strokeWidth={1} vectorEffect="non-scaling-stroke" stroke="#0E2A36" style={{ fill: lit(p.name) ? `color-mix(in oklab, ${color} 65%, white)` : `color-mix(in oklab, ${EXHAUSTED} 25%, #37545F)` }} />)}
          </svg>
        )}
        <div>
          <p className="flex items-center gap-2 text-sm font-bold text-white mobile-landscape:text-xs">
            <span className="grid place-items-center w-7 h-7 rounded-full mobile-landscape:w-5 mobile-landscape:h-5" style={{ background: color }}><Icon className="w-4 h-4 mobile-landscape:w-3 mobile-landscape:h-3" /></span>
            {tag ? t(`topic.${tag}`) : ''}{tag ? ', ' : ''}{place}
          </p>
          <h2 id="event-modal-title" className="mt-2 text-2xl leading-tight font-bold text-white mobile-landscape:text-base mobile-landscape:mt-1">{event.title[lang]}</h2>
        </div>
      </div>
      <p id="event-modal-description" className="bg-[#0E2A36] px-6 pt-4 text-slate-100 leading-relaxed mobile-landscape:px-3 mobile-landscape:pt-2 mobile-landscape:text-xs">{event.description[lang]}</p>
    </div>
  );
}
