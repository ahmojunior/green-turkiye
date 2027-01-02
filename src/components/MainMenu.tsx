import { useState, useEffect, useRef } from 'react';
import type { Country, Region } from '../types';
import { COUNTRIES, getRegion } from '../data/countries';
import { TUNING } from '../utils/gameLogic';
import { CountryMap } from './CountryMap';
import { Wordmark } from './Wordmark';
import { TacticalBackground } from './TacticalBackground';
import { Map, ArrowLeft, ArrowRight, Play, HelpCircle, Users, X, Target, AlertTriangle, Scale, Siren, Lightbulb, Mouse, MouseOff, RotateCw } from 'lucide-react';
import { sfx } from '../utils/sfx';
import { useLanguage } from '../contexts/language-context';
import { MAP_FRAME, REGION_COLOR } from '../data/mapPalette';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { getRegionPoints } from '../utils/geometry';
import { useGame } from '../hooks/useGame';

// Region name tags for the map: name plus one to three dots for difficulty.
const DOTS: Record<string, { n: number; color: string }> = {
  Kolay: { n: 1, color: '#2F8F4E' }, Orta: { n: 2, color: '#C98A12' }, Zor: { n: 3, color: '#C93A2B' },
};
const shortName = (name: string) => name.replace(/ Bölgesi$| Region$|^Region /, '');
// Long names on small neighbouring regions run into each other: moved apart, in map %.
const LABEL_NUDGE: Record<string, [number, number]> = {
  badenwuerttemberg: [-9, 4], bayern: [6, 0], rheinmain: [-6, 0], wales: [-10, 1], midlands: [5, -1], 'southern-england': [3, 2],
};
const labelPoint = (countryId: string, regionId: string) => {
  const pts = getRegionPoints(countryId, regionId);
  const cx = pts.reduce((a, p) => a + p.x, 0) / pts.length;
  const cy = pts.reduce((a, p) => a + p.y, 0) / pts.length;
  const [dx, dy] = LABEL_NUDGE[regionId] ?? [0, 0];
  return { x: cx + dx, y: cy + dy };
};
const TRAITS = ['budgetMultiplier', 'cleanlinessDecayMultiplier', 'happinessDecayMultiplier', 'eventFrequencyMultiplier'] as const;

function RegionTraits({ region }: { region: Region }) {
  const { t } = useLanguage();
  return (
    <dl className="grid grid-cols-4 gap-x-6 gap-y-3 mt-4 max-md:grid-cols-2 max-md:mt-3 max-md:gap-y-2">
      {TRAITS.map(k => {
        const v = region.modifiers?.[k] ?? 1;
        const level = v < 0.95 ? 'low' : v > 1.05 ? 'high' : 'mid';
        const good = k === 'budgetMultiplier' ? v > 1.05 : v < 0.95;
        const color = level === 'mid' ? '#AFC3C8' : good ? '#5CC97A' : '#FF8A5C';
        return (
          <div key={k}>
            <dt className="text-sm text-slate-300">{t(`trait.${k}`)}</dt>
            <dd className="font-bold text-sm" style={{ color }}>{t(`trait.${level}`)}
              <span className="block mt-1 h-1.5 rounded-full bg-white/15"><span className="block h-full rounded-full" style={{ width: `${Math.min(100, (v - 0.4) / 1.3 * 100)}%`, background: color }} /></span>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

const lockLandscape = () => {
  try {
    (screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> })?.lock?.('landscape')?.catch(() => { });
  } catch { /* orientation lock unsupported/denied — non-critical */ }
};

interface MainMenuProps {
  onStart: (country: Country, region: Region) => void;
  mapMotion: boolean;
  onToggleMapMotion: () => void;
}

type MenuPhase = 'SPLASH' | 'COUNTRY_SELECT' | 'REGION_SELECT' | 'HELP' | 'CREDITS';

const LANGUAGES: { code: 'tr' | 'en' | 'de'; label: string }[] = [
  { code: 'tr', label: 'TR' },
  { code: 'en', label: 'EN' },
  { code: 'de', label: 'DE' },
];

export function MainMenu({ onStart, mapMotion, onToggleMapMotion }: MainMenuProps) {
  const [phase, setPhase] = useState<MenuPhase>('SPLASH');
  const [selectedCountryId, setSelectedCountryId] = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const { lang, setLang, t } = useLanguage();
  const { savedRun, resumeGame } = useGame();
  // The leaf flies in once per visit, not again each time the help or about window closes.
  const [leafLanded, setLeafLanded] = useState(false);
  // The menu's map suits the screen: wide Turkey beside the menu, tall UK above it.
  const upright = useMediaQuery('(orientation: portrait)');
  const menuCountry = COUNTRIES.find(c => c.id === (upright ? 'uk' : 'turkey'))!;

  // Once a region is picked the phone list is a single scrolling row.
  const regionListRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    regionListRef.current?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [selectedRegionId]);

  // The menu is portrait-only — actively lock back to portrait (undoing the game
  // screen's landscape lock), covering every path back here (game over, victory,
  // or a fresh load). Falls back to unlock() so the device can at least rotate
  // freely if a hard portrait lock isn't supported (e.g. outside fullscreen).
  useEffect(() => {
    const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void>; unlock?: () => void };
    try {
      orientation?.lock?.('portrait')?.catch(() => {
        try { orientation?.unlock?.(); } catch { /* non-critical */ }
      });
    } catch {
      try { orientation?.unlock?.(); } catch { /* non-critical */ }
    }
  }, []);

  const handlePlayClick = () => {
    sfx.menuConfirm();
    try { document.documentElement.requestFullscreen?.()?.catch(() => { }); } catch { /* fullscreen unsupported/denied — non-critical */ }
    // No "learn first?" question: the player goes straight in and Mikey's
    // hints teach in play. How to Play stays in the menu as a reference.
    setPhase('COUNTRY_SELECT');
  };

  const handleCountrySelect = (countryId: string) => {
    sfx.menuClick();
    setSelectedCountryId(countryId);
    setSelectedRegionId(null);
    setPhase('REGION_SELECT');
  };

  const selectedCountry = COUNTRIES.find(c => c.id === selectedCountryId);
  const selectedRegion = selectedCountry?.regions.find(r => r.id === selectedRegionId);

  // The goal paragraph interleaves plain text with <strong> emphasis, so split
  // the translated template on its placeholder tokens (they appear in the same
  // order in both languages) and re-insert the emphasized fragments as JSX.
  const goalParts = t('menu.help.goalBody1').split(/\{budget\}|\{happiness\}|\{cleanliness\}|\{highlight\}/);
  const goalHighlight = t('menu.help.goalHighlight')
    .replace('{threshold}', String(TUNING.sustainThreshold))
    .replace('{days}', String(TUNING.sustainGoalDays));

  const tip3Parts = t('menu.help.tip3')
    .replace('{threshold}', String(TUNING.sustainThreshold))
    .replace('{days}', String(TUNING.sustainGoalDays))
    .split(/\{stability\}/);
  const creditsP1Parts = t('menu.credits.p1').split(/\{name\}/);
  const creditsP3Parts = t('menu.credits.p3').split(/\{link\}/);

  return (
    <div className="flex flex-col h-full w-full bg-slate-950 overflow-hidden relative">
      {/* Rotate-to-portrait nudge — fallback for browsers that can't be orientation-locked (e.g. iOS Safari) */}
      <div className="hidden mobile-landscape:flex fixed inset-0 z-[100] flex-col items-center justify-center gap-4 bg-slate-950 text-center p-8">
        <RotateCw className="w-12 h-12 text-emerald-400 animate-pulse" />
        <p className="text-white font-bold text-lg">{t('menu.rotatePortrait')}</p>
      </div>

      <TacticalBackground />

      {/* ===================== SPLASH SCREEN ===================== */}
      {/* Beside the map on wide screens, below it on upright ones; `short` tightens small
          phones. The map stays up behind the help and about windows. */}
      {(phase === 'SPLASH' || phase === 'HELP' || phase === 'CREDITS') && (
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="menu-revive absolute inset-y-0 left-[30%] -right-[6%] portrait:inset-x-0 portrait:bottom-[59%] short:bottom-[66%]">
            <CountryMap countryId={menuCountry.id} provincePaths={menuCountry.provincePaths} viewBoxWidth={menuCountry.viewBoxWidth} viewBoxHeight={menuCountry.viewBoxHeight} interactive={false} motion={mapMotion} />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b2c3cf2_0%,#0b2c3cd9_26%,#0b2c3c00_52%)] portrait:bg-[linear-gradient(0deg,#0b2c3c_0%,#0b2c3cf2_48%,#0b2c3c00_66%)] short:bg-[linear-gradient(0deg,#0b2c3c_0%,#0b2c3cf2_60%,#0b2c3c00_80%)]" />
        </div>
      )}
      {phase === 'SPLASH' && (
        <div className="absolute inset-0 z-30 flex flex-col justify-center px-[6vw] overflow-x-hidden overflow-y-auto portrait:justify-end portrait:px-6 portrait:pb-10 short:pb-5">
          <div className="w-full max-w-[400px] portrait:max-w-[440px] portrait:mx-auto portrait:text-center">
            <img src={import.meta.env.BASE_URL + 'logo.png'} alt="" className="w-28 h-28 object-contain -ml-3 portrait:mx-auto portrait:w-24 portrait:h-24 short:w-16 short:h-16" />
            <h1 aria-label={t('menu.title')} className="mt-2 text-white">
              <Wordmark flyIn={!leafLanded} onLanded={() => setLeafLanded(true)} className="w-[clamp(15rem,24vw,21rem)] -ml-1 portrait:mx-auto short:w-48" />
            </h1>
            <p className="mt-3 text-lg text-[#D3E4E6] font-medium text-balance short:mt-1 short:text-base">{t('menu.tagline')}</p>

            {savedRun && (
              <button onClick={() => { sfx.menuConfirm(); lockLandscape(); resumeGame(); }} className="menu-btn menu-btn-sun mt-8 short:mt-5 w-full !py-4 !text-xl">
                <Play className="w-6 h-6" fill="currentColor" />
                {t('menu.resume')}
                <span className="text-sm font-bold">{getRegion(savedRun.countryId, savedRun.regionId)?.name[lang]}, {t('hud.day')} {savedRun.day}</span>
              </button>
            )}
            <button onClick={handlePlayClick} className={`menu-btn w-full !py-4 !text-xl ${savedRun ? 'menu-btn-sea mt-3' : 'menu-btn-sun mt-8 short:mt-5'}`}>
              {!savedRun && <Play className="w-6 h-6" fill="currentColor" />}
              {t(savedRun ? 'menu.newGame' : 'menu.play')}
            </button>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <button onClick={() => { sfx.menuClick(); setPhase('HELP'); }} className="menu-btn menu-btn-sea !px-2 short:!text-sm">
                <HelpCircle className="w-5 h-5" />
                {t('menu.howToPlay')}
              </button>
              <button onClick={() => { sfx.menuClick(); setPhase('CREDITS'); }} className="menu-btn menu-btn-sea !px-2 short:!text-sm">
                <Users className="w-5 h-5" />
                {t('menu.about')}
              </button>
            </div>

            <div className="mt-6 short:mt-3 flex gap-1 portrait:justify-center">
              {LANGUAGES.map((l) => (
                <button
                  key={l.code}
                  aria-pressed={lang === l.code}
                  onClick={() => { sfx.menuClick(); setLang(l.code); }}
                  className={`min-w-11 h-11 px-3 text-sm font-bold rounded-full cursor-pointer transition-colors ${lang === l.code ? 'bg-white text-[#17323D]' : 'text-[#D3E4E6] hover:bg-white/10'}`}
                >
                  {l.label}
                </button>
              ))}
              {/* Only a mouse moves the map, and never with reduced motion on. */}
              <button
                aria-pressed={mapMotion}
                title={t(mapMotion ? 'menu.mapMotionOff' : 'menu.mapMotionOn')}
                onClick={() => { sfx.menuClick(); onToggleMapMotion(); }}
                className={`ml-auto portrait:ml-2 h-11 px-3 flex items-center gap-2 text-sm font-bold rounded-full cursor-pointer transition-colors hover:bg-white/10 pointer-coarse:hidden motion-reduce:hidden ${mapMotion ? 'text-[#D3E4E6]' : 'text-[#D3E4E6]/60'}`}
              >
                {mapMotion ? <Mouse className="w-4 h-4" /> : <MouseOff className="w-4 h-4" />}
                {t('menu.mapMotion')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== HELP MODAL ===================== */}
      {phase === 'HELP' && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-overlay-in">
          <div className="glass-panel animate-fade-in max-w-2xl w-full max-h-[80vh] max-sm:max-h-[80dvh] overflow-y-auto px-8 py-8 relative custom-scrollbar">
            <button
              onClick={() => { sfx.menuClick(); setPhase('SPLASH'); }}
              aria-label={t('menu.back')}
              className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-3xl font-bold text-white mb-6 border-b border-white/10 pb-4">
              {t('menu.howToPlay')}
            </h2>

            <div className="space-y-6 text-slate-300 text-sm leading-relaxed">

              {/* Section 1: Goal */}
              <section>
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <Target className="w-5 h-5 text-emerald-400" /> {t('menu.help.goalTitle')}
                </h3>
                <p>
                  {goalParts[0]}
                  <strong className="text-white">{t('menu.help.goalBudget')}</strong>
                  {goalParts[1]}
                  <strong className="text-white">{t('menu.help.goalHappiness')}</strong>
                  {goalParts[2]}
                  <strong className="text-white">{t('menu.help.goalCleanliness')}</strong>
                  {goalParts[3]}
                  <strong className="text-emerald-400">{goalHighlight}</strong>
                  {goalParts[4]}
                </p>
                <p className="mt-2 text-amber-300/90 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
                  <span>{t('menu.help.warning')}</span>
                </p>
              </section>

              {/* Section 2: Mechanics */}
              <section className="space-y-4 bg-white/5 p-4 rounded-xl border border-white/10">
                <div className="flex gap-3">
                  <Map className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">{t('menu.help.regionMgmtTitle')}</strong>
                    {t('menu.help.regionMgmtBody')}
                    <img
                      src={import.meta.env.BASE_URL + 'region_preview.gif'}
                      alt={t('menu.help.regionMgmtImgAlt')}
                      className="mt-3 w-full max-w-sm rounded-xl border border-white/10 shadow-lg object-cover"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Scale className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">{t('menu.help.economyTitle')}</strong>
                    {t('menu.help.economyBody')}
                    <img
                      src={import.meta.env.BASE_URL + 'tax_preview.gif'}
                      alt={t('menu.help.economyImgAlt')}
                      className="mt-3 w-full max-w-sm rounded-xl border border-white/10 shadow-lg object-cover"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Siren className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <strong className="text-white block mb-1">{t('menu.help.crisisTitle')}</strong>
                    {t('menu.help.crisisBody')}
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-amber-400"></span> {t('menu.help.crisisNew')}</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-orange-500"></span> {t('menu.help.crisisGrowing')}</span>
                      <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-red-500"></span> {t('menu.help.crisisCritical')}</span>
                    </div>
                    <img
                      src={import.meta.env.BASE_URL + 'crisis_preview.gif'}
                      alt={t('menu.help.crisisImgAlt')}
                      className="mt-3 w-full max-w-sm rounded-xl border border-white/10 shadow-lg object-cover"
                    />
                  </div>
                </div>
              </section>

              {/* Section 3: Strategy Tips */}
              <section>
                <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-emerald-400" /> {t('menu.help.tipsTitle')}
                </h3>
                <ul className="list-disc list-inside space-y-2 text-slate-400">
                  <li>{t('menu.help.tip1')}</li>
                  <li>{t('menu.help.tip2')}</li>
                  <li>
                    {tip3Parts[0]}
                    <strong className="text-slate-300">{t('menu.help.tip3Stability')}</strong>
                    {tip3Parts[1]}
                  </li>
                  <li>{t('menu.help.tip4')}</li>
                  <li>{t('menu.help.tip5')}</li>
                </ul>
              </section>

            </div>
          </div>
        </div>
      )}

      {/* ===================== CREDITS MODAL ===================== */}
      {phase === 'CREDITS' && (
        <div className="absolute inset-0 z-40 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-overlay-in">
          <div className="glass-panel animate-fade-in max-w-lg w-full px-8 py-8 relative">
            <button
              onClick={() => { sfx.menuClick(); setPhase('SPLASH'); }}
              aria-label={t('menu.back')}
              className="absolute top-2 right-2 w-11 h-11 flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-4">{t('menu.credits.title')}</h2>
            <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
              <p>
                <strong>{t('menu.credits.name')}</strong>{t('menu.credits.akaNote')}{creditsP1Parts[1]}
              </p>
              <p>
                {t('menu.credits.p2')}
              </p>
              <p>
                {creditsP3Parts[0]}
                <a href="https://github.com/ahmojunior/green-turkiye" target="_blank" rel="noopener noreferrer" style={{ color: 'DodgerBlue', textDecorationLine: 'underline' }}>{t('menu.credits.githubRepo')}</a>
                {creditsP3Parts[1]}
              </p>
              <hr className="border-white/10 my-3" />
              {[
                { role: 'menu.credits.leadDev', user: 'ahmojunior', name: 'ahmocodes' },
                { role: 'menu.credits.designDev', user: 'SirAtilotty', name: 'SirAtilotty' },
                { role: 'menu.credits.mobile', user: 'duman-dev', name: 'duman-dev' },
              ].map(({ role, user, name }) => (
                <p key={user} className="text-slate-400 text-xs">
                  {t(role)} — <a href={`https://github.com/${user}`} target="_blank" rel="noopener noreferrer" style={{ textDecorationLine: 'underline' }}>{name}</a>
                </p>
              ))}
              <p className="text-slate-500 text-xs">v0.4 • 2026</p>
            </div>
          </div>
        </div>
      )}

      {/* ===================== COUNTRY SELECT ===================== */}
      {phase === 'COUNTRY_SELECT' && (
        <>
          {/* Back Button */}
          <div className="absolute top-6 left-6 z-30">
            <button
              onClick={() => { sfx.menuClick(); setPhase('SPLASH'); }}
              className="menu-btn menu-btn-secondary !px-4 !py-2 text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> {t('menu.back')}
            </button>
          </div>

          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 max-sm:items-start max-sm:pt-20 max-sm:overflow-y-auto">
            <div className="flex flex-col items-center gap-10 max-sm:gap-5 w-full max-w-5xl animate-fade-in">
              <h2 className="font-bold text-white text-4xl max-sm:text-2xl">{t('menu.countrySelect.title')}</h2>
              <div className="grid grid-cols-3 gap-4 w-full max-sm:grid-cols-1 max-sm:gap-3">
                {COUNTRIES.map(country => (
                  <button
                    key={country.id}
                    onClick={() => handleCountrySelect(country.id)}
                    className="flex flex-col items-center justify-end gap-4 rounded-2xl p-5 h-80 bg-[#12495A] hover:bg-[#1A5D70] transition-colors cursor-pointer max-sm:flex-row max-sm:justify-start max-sm:h-28 max-sm:p-4"
                  >
                    <svg viewBox={(MAP_FRAME[country.id] ?? [0, 0, country.viewBoxWidth, country.viewBoxHeight]).join(' ')} className="overflow-visible flex-1 min-h-0 w-full max-sm:w-32 max-sm:h-full max-sm:flex-none" aria-hidden="true">
                      <path d={country.provincePaths.map(p => p.d).join('')} fill="none" stroke="#0A2F3C" strokeOpacity={0.5} strokeWidth={country.viewBoxHeight / 45} transform={`translate(0 ${country.viewBoxHeight / 60})`} />
                      {country.provincePaths.map((p, i) => <path key={i} d={p.d} fill={REGION_COLOR[p.region]} stroke={REGION_COLOR[p.region]} strokeWidth={1.5} />)}
                    </svg>
                    <span className="text-white font-bold text-xl">{country.name[lang]}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ===================== REGION SELECT ===================== */}
      {(phase === 'REGION_SELECT') && selectedCountry && (
        <>
          {/* Back Button */}
          <div className="absolute top-6 left-6 z-30">
            <button
              onClick={() => { sfx.menuClick(); setPhase('COUNTRY_SELECT'); setSelectedRegionId(null); }}
              className="menu-btn menu-btn-secondary !px-4 !py-2 text-sm"
            >
              <ArrowLeft className="w-4 h-4" /> {t('menu.back')}
            </button>
          </div>

          {/* Map Area — centered */}
          <div className="flex-1 min-h-0 relative flex items-center justify-center z-10 max-md:mt-14">
            <CountryMap
              countryId={selectedCountry.id}
              provincePaths={selectedCountry.provincePaths}
              viewBoxWidth={selectedCountry.viewBoxWidth}
              viewBoxHeight={selectedCountry.viewBoxHeight}
              onRegionSelect={(id) => { sfx.menuClick(); setSelectedRegionId(id); }}
              selectedRegionId={selectedRegionId}
              motion={mapMotion}
            >
              <div className="absolute inset-0 pointer-events-none max-md:hidden">
                {selectedCountry.regions.map(r => {
                  const at = labelPoint(selectedCountry.id, r.id);
                  const d = DOTS[r.difficulty];
                  const on = r.id === selectedRegionId;
                  return (
                    <span key={r.id} style={{ left: `${at.x}%`, top: `${at.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1 font-bold shadow-md text-sm text-[#17323D] ${on ? 'bg-[#F5C33B] z-10' : 'bg-white/92'}`}>
                      {shortName(r.name[lang])}
                      <span className="flex gap-0.5">{[1, 2, 3].map(i => <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ background: i <= d.n ? (on ? '#17323D' : d.color) : '#17323D2E' }} />)}</span>
                    </span>
                  );
                })}
              </div>
            </CountryMap>

            {/* Helper Text */}
            {!selectedRegionId && (
              <p className="absolute bottom-6 rounded-full bg-[#0E2A36] px-5 py-2 text-white font-bold max-md:hidden">{t('menu.selectRegionHint')}</p>
            )}
          </div>

          {/* On a phone the map is too small to tap, so the regions are also a list. */}
          <div ref={regionListRef} className={`hidden max-md:flex gap-2 px-4 py-3 relative z-20 ${selectedRegion ? 'overflow-x-auto [scrollbar-width:none]' : 'flex-wrap justify-center pb-8'}`}>
            {selectedCountry.regions.map(r => (
              <button key={r.id} aria-pressed={r.id === selectedRegionId} onClick={() => { sfx.menuClick(); setSelectedRegionId(r.id); }}
                className={`h-11 px-4 shrink-0 whitespace-nowrap rounded-full font-bold text-sm flex items-center gap-2 ${r.id === selectedRegionId ? 'bg-[#F5C33B] text-[#17323D]' : 'bg-[#12495A] text-white'}`}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: REGION_COLOR[r.id] }} />{shortName(r.name[lang])}
              </button>
            ))}
          </div>

          {/* Selected Region Info Panel */}
          {selectedRegion && (
            <div className="flex-none relative w-full rounded-t-2xl z-50 animate-slide-up bg-[#0E2A36] px-8 py-6 max-md:px-5 max-md:py-4">
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-14">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Map className="w-6 h-6 text-green-400" />
                    <h3 className="text-3xl max-md:text-2xl font-bold text-white">{selectedRegion.name[lang]}</h3>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-bold ml-2 ${selectedRegion.difficulty === 'Kolay'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : selectedRegion.difficulty === 'Orta'
                          ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                        }`}
                    >
                      {t(`difficulty.${selectedRegion.difficulty}`)}
                    </span>
                  </div>
                  <p className="text-slate-300 text-lg leading-relaxed max-md:text-base max-md:leading-snug">
                    {selectedRegion.description[lang]}
                  </p>
                  <RegionTraits region={selectedRegion} />
                </div>

                <button
                  onClick={() => {
                    sfx.menuConfirm();
                    lockLandscape();
                    onStart(selectedCountry, selectedRegion);
                  }}
                  className="group flex items-center gap-3 menu-btn menu-btn-primary !px-8 !py-4 !text-xl max-md:!py-3 max-md:!text-lg min-w-[200px] justify-center"
                >
                  {t('menu.startGame')}
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
