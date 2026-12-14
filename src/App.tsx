import { useEffect, useState, type CSSProperties } from 'react';
import { useGame } from './hooks/useGame';
import { useQuestNotifications } from './hooks/useQuests';
import { useGameSfx } from './hooks/useGameSfx';
import { useLanguage } from './contexts/language-context';
import { TUNING, getNodeSeverity } from './utils/gameLogic';
import { sfx } from './utils/sfx';
import { MainMenu } from './components/MainMenu';
import { GameHUD } from './components/GameHUD';
import { ManagementPanel } from './components/ManagementPanel';
import { EventModal } from './components/EventModal';
import { GameOver } from './components/GameOver';
import { QuestPanel } from './components/QuestPanel';
import { CountryMap } from './components/CountryMap';
import { TacticalBackground } from './components/TacticalBackground';
import { ProjectSites } from './components/ProjectSites';
import { getCountry, getRegion } from './data/countries';
import { MikeyHints } from './components/MikeyHints';
import { readMikeyMuted, writeMikeyMuted } from './utils/mikeyMute';
import { LetterModal } from './components/LetterModal';
import { DaySummary } from './components/DaySummary';
import { findCharacter } from './data/story';
import { getFocusScale, getProvinceSlots, getRegionBounds, type MapPoint } from './utils/geometry';
import type { Letter } from './types';
import { AlertCircle, Mail, Mic, MicOff, SkipForward, Volume2, VolumeX } from 'lucide-react';

function App() {
  const {
    gameState,
    startGame,
    handleChoice,
    dismissOutcome,
    handleNodeClick,
    resetGame,
    endDay,
    readLetter,
  } = useGame();

  useQuestNotifications();
  useGameSfx(gameState);
  const { lang, t } = useLanguage();

  const [muted, setMuted] = useState(sfx.isMuted());
  const [mikeyMuted, setMikeyMuted] = useState(readMikeyMuted);
  const [openLetter, setOpenLetter] = useState<Letter | null>(null);
  // The end-of-day screen shows once per finished day.
  const [summaryDismissed, setSummaryDismissed] = useState<number | null>(null);
  const showSummary = !!gameState.dayReport && gameState.dayReport.day !== summaryDismissed && !gameState.isGameOver;
  const openAndRead = (l: Letter) => { setOpenLetter(l); readLetter(l.id); };

  // Where the HUD ends. Held upright the HUD stacks into a tall block, and the
  // map is laid out below it instead of being centred behind it.
  const [hudEl, setHudEl] = useState<HTMLDivElement | null>(null);
  const [hudBottom, setHudBottom] = useState(0);
  useEffect(() => {
    if (!hudEl) return;
    const measure = () => setHudBottom(Math.round(hudEl.getBoundingClientRect().bottom));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(hudEl);
    window.addEventListener('resize', measure);
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [hudEl]);

  const [viewport, setViewport] = useState({ width: window.innerWidth, height: window.innerHeight });
  useEffect(() => {
    const onResize = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { quests, toasts } = gameState;

  const currentCountry = getCountry(gameState.countryId);
  const currentRegion = getRegion(gameState.countryId, gameState.regionId);

  // A letter pin goes on the spot of its sender's province that lies farthest
  // from any crisis marker, so the two never sit on top of each other. Map
  // percentages are scaled by the map's aspect so distance is measured in
  // equal units across and down.
  const aspectRatio = currentCountry ? currentCountry.viewBoxWidth / currentCountry.viewBoxHeight : 1;
  const letterSpot = (province: string | undefined): MapPoint | undefined => {
    const slots = getProvinceSlots(gameState.countryId).get(province ?? '');
    if (!slots || slots.length === 0) return undefined;
    if (gameState.activeNodes.length === 0) return slots[0];
    const clearance = (p: MapPoint) => Math.min(...gameState.activeNodes.map(n =>
      Math.hypot(p.x - n.x, (p.y - n.y) / aspectRatio)));
    return slots.reduce((best, p) => (clearance(p) > clearance(best) ? p : best));
  };

  // Held upright, the whole country shrinks to a thin strip across the
  // screen, so the map zooms in on the region being played. Same rule as the
  // `upright` CSS variant; the sizes mirror the map layer below (16 px
  // padding, room kept for the tax and project controls at the bottom).
  const upright = viewport.height > viewport.width && viewport.width < 1024;
  const regionBounds = getRegionBounds(gameState.countryId, gameState.regionId);
  let mapFocus: { x: number; y: number; scale: number } | null = null;
  if (upright && regionBounds && currentCountry) {
    const aspect = currentCountry.viewBoxWidth / currentCountry.viewBoxHeight;
    const area = {
      width: viewport.width - 32,
      height: viewport.height - hudBottom - (viewport.width < 640 ? 80 : 144) - 32,
    };
    const boxWidth = Math.min(area.width, area.height * aspect);
    const scale = getFocusScale(regionBounds, { width: boxWidth, height: boxWidth / aspect }, area);
    mapFocus = { x: regionBounds.x, y: regionBounds.y, scale };
  }

  // Seasons Logic
  // 0: Spring, 1: Summer, 2: Autumn, 3: Winter
  // Assuming 1 year = 120 days (30 days/season)
  const seasonIndex = Math.floor(gameState.day / 30) % 4;

  let seasonalClass = "";
  if (seasonIndex === 1) seasonalClass = "saturate-150 brightness-110"; // Summer
  if (seasonIndex === 2) seasonalClass = "sepia-[.3]"; // Autumn
  if (seasonIndex === 3) seasonalClass = "brightness-90 hue-rotate-15"; // Winter (Cold)

  if (!gameState.isPlaying && !gameState.isGameOver) {
    return <MainMenu onStart={startGame} />;
  }

  return (
    <div className={`relative h-full w-full bg-slate-950 overflow-hidden flex flex-col font-sans select-none transition-all duration-1000 ${seasonalClass}`}>

      <TacticalBackground>
        {/* Winter Snow Effect — CSS dot pattern, no external asset */}
        {seasonIndex === 3 && (
          <div
            className="absolute inset-0 opacity-20 animate-pulse"
            style={{
              backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          ></div>
        )}
      </TacticalBackground>

      {/* HUD */}
      <GameHUD ref={setHudEl} state={gameState} regionName={currentRegion?.name[lang] || t('app.unknownRegion')} />

      {/* End Day + Mute controls. Held upright (phone or tablet), the HUD
          stacks and the controls sit top-centre above it. On a screen turned
          sideways that is narrower than a desktop, the region card and stat
          cards fill the top strip, so the controls move to the bottom centre
          where nothing else sits. Every control is at least 40 px so a thumb
          hits it. */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 landscape:max-xl:top-auto landscape:max-xl:bottom-4 mobile-landscape:top-auto mobile-landscape:bottom-2 mobile-landscape:gap-1.5 pb-[env(safe-area-inset-bottom)]">
        <button
          onClick={() => { sfx.click(); endDay(); }}
          data-hint="end-day"
          disabled={!!gameState.activeEvent}
          className="glass-panel !rounded-full px-4 py-2 min-h-11 whitespace-nowrap flex items-center gap-2 text-white pointer-events-auto hover:bg-white/10 transition-all active:scale-95 disabled:opacity-40 disabled:pointer-events-none mobile-landscape:px-3 mobile-landscape:py-1.5 mobile-landscape:min-h-10"
        >
          <SkipForward className="w-4 h-4 text-emerald-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
          <span className="text-sm font-bold mobile-landscape:text-xs">{t('app.controls.endDay')}</span>
        </button>
        <button
          onClick={() => { writeMikeyMuted(!mikeyMuted); setMikeyMuted(!mikeyMuted); }}
          title={mikeyMuted ? t('app.controls.mikeyOn') : t('app.controls.mikeyOff')}
          aria-label={mikeyMuted ? t('app.controls.mikeyOn') : t('app.controls.mikeyOff')}
          className="glass-panel !rounded-full w-11 h-11 flex items-center justify-center text-white pointer-events-auto hover:bg-white/10 transition-all active:scale-95 mobile-landscape:w-10 mobile-landscape:h-10"
        >
          {mikeyMuted ? <MicOff className="w-4 h-4 text-slate-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" /> : <Mic className="w-4 h-4 text-amber-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />}
        </button>
        <button
          onClick={() => setMuted(sfx.toggleMuted())}
          title={muted ? t('app.controls.unmute') : t('app.controls.mute')}
          aria-label={muted ? t('app.controls.unmute') : t('app.controls.mute')}
          className="glass-panel !rounded-full w-11 h-11 flex items-center justify-center text-white pointer-events-auto hover:bg-white/10 transition-all active:scale-95 mobile-landscape:w-10 mobile-landscape:h-10"
        >
          {muted ? <VolumeX className="w-4 h-4 text-slate-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" /> : <Volume2 className="w-4 h-4 text-emerald-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />}
        </button>
      </div>

      <MikeyHints state={gameState} muted={mikeyMuted} />

      {/* Goals Panel */}
      <QuestPanel quests={quests} toast={toasts[0] ?? null} />

      {/* Management Panel */}
      <ManagementPanel />

      {/* Main Game Area - Map & Nodes */}
      <div className="flex-1 relative w-full h-full flex items-center justify-center z-10">

        {/* Map Layer — the overlays go to CountryMap as children so they share the
            map's own aspect-locked box. Sizing them in a second wrapper offset every
            node and project coordinate against the SVG by the map's padding, by a
            different amount at every viewport size.
            Held upright the layer starts below the stacked HUD and stops above
            the bottom bar; on a phone on its side it leaves the right edge to
            the goals tab, so no crisis can land underneath it. */}
        <div
          className="absolute inset-0 overflow-hidden upright:top-[var(--hud-bottom)] upright:bottom-36 max-sm:bottom-20 mobile-landscape:right-11 transform scale-100 transition-transform duration-1000"
          style={{ '--hud-bottom': `${hudBottom}px` } as CSSProperties}
        >
          <CountryMap
            provincePaths={currentCountry?.provincePaths ?? []}
            viewBoxWidth={currentCountry?.viewBoxWidth ?? 1000}
            viewBoxHeight={currentCountry?.viewBoxHeight ?? 422}
            selectedRegionId={gameState.regionId}
            interactive={false}
            cleanliness={gameState.cleanliness}
            // Planes and boats would be blown up with the zoom; a zoomed phone
            // map leaves them out.
            showWildlife={currentCountry?.id === 'turkey' && !(mapFocus && mapFocus.scale > 1)}
            focus={mapFocus}
          >
            <ProjectSites />

            {/* Event Nodes Layer — colour, size and a number all scale with severity,
                so a fresh minor crisis reads differently from one about to erupt
                without the difference resting on colour alone. */}
            <div className="absolute inset-0 pointer-events-none">
              {gameState.activeNodes.map(node => {
                const severity = getNodeSeverity(node.spawnDay, gameState.day);
                const style = severity >= 3
                  ? { grad: 'from-red-500 to-red-700', ping: 'bg-red-500', glow: '0 0 18px rgba(220,38,38,0.7)', icon: 'w-6 h-6', pad: 'p-2', dur: '900ms', label: t('app.severity.critical') }
                  : severity === 2
                    ? { grad: 'from-orange-400 to-orange-600', ping: 'bg-orange-500', glow: '0 0 15px rgba(249,115,22,0.6)', icon: 'w-5 h-5', pad: 'p-2', dur: '1300ms', label: t('app.severity.growing') }
                    : { grad: 'from-amber-300 to-amber-500', ping: 'bg-amber-400', glow: '0 0 12px rgba(251,191,36,0.5)', icon: 'w-4 h-4', pad: 'p-1.5', dur: '1800ms', label: t('app.severity.new') };
                return (
                  <button
                    key={node.id}
                    title={style.label}
                    aria-label={`${t('app.openCrisis')}: ${style.label} (${severity}/${TUNING.nodeMaxSeverity})`}
                    onClick={() => { sfx.click(); handleNodeClick(node.id); }}
                    data-hint="node"
                    data-severity={severity}
                    style={{
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      // Same size on screen however far the map is zoomed.
                      transform: 'scale(calc(1 / var(--map-zoom, 1)))',
                    }}
                    // The marker stays small on the map, but the button around
                    // it is 44 px so a finger finds it on a phone.
                    className="absolute w-11 h-11 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 group pointer-events-auto touch-manipulation transition-all duration-300 hover:scale-125 focus-visible:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded-full z-50"
                  >
                    <span className="relative block">
                      {/* Pulse Effect */}
                      <span className={`absolute inset-0 ${style.ping} rounded-full animate-ping opacity-75`} style={{ animationDuration: style.dur }}></span>

                      {/* Icon */}
                      <span
                        className={`relative block bg-gradient-to-br ${style.grad} text-white ${style.pad} rounded-full border-2 border-white/50`}
                        style={{ boxShadow: style.glow }}
                      >
                        <AlertCircle className={style.icon} />
                      </span>

                      {/* Severity as a digit as well — size and colour alone are not
                          readable for colour-blind players, and the aria-label above
                          carries the same information for screen readers. */}
                      <span
                        aria-hidden="true"
                        className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full bg-slate-950 border border-white/70 text-[10px] leading-[14px] font-black text-white text-center"
                      >
                        {severity}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Unread letters, each on the province it was sent from. The pin
                sits just above the spot so it stays clear of a crisis marker
                that landed on the same province centre. */}
            <div className="absolute inset-0 pointer-events-none">
              {gameState.letters.filter(l => !l.read).map(l => {
                const at = letterSpot(findCharacter(l.characterId)?.province);
                if (!at) return null;
                return (
                  <button
                    key={l.id}
                    onClick={() => { sfx.click(); openAndRead(l); }}
                    data-hint="letter"
                    data-kind={l.kind}
                    aria-label={t('letter.open')}
                    title={t('letter.open')}
                    style={{ left: `${at.x}%`, top: `${at.y}%`, transform: 'scale(calc(1 / var(--map-zoom, 1)))' }}
                    className="absolute w-11 h-11 flex items-end justify-center -translate-x-1/2 -translate-y-[calc(100%+1.375rem)] pointer-events-auto touch-manipulation z-40 hover:scale-110 transition-transform"
                  >
                    {/* The fade-in animates transform, so it lives on the inner
                        pin; the button's own transform keeps its zoom size. */}
                    <span className="rounded-full bg-[#fbf7ea] text-[#2A2622] p-1.5 shadow-lg border-2 border-amber-300 animate-fade-in">
                      <Mail className="w-4 h-4" />
                    </span>
                  </button>
                );
              })}
            </div>
          </CountryMap>
        </div>
      </div>

      {/* Event Popup */}
      {gameState.activeEvent && (
        <EventModal
          event={gameState.activeEvent}
          onChoice={handleChoice}
          outcomeChoiceIndex={gameState.pendingOutcome?.choiceIndex ?? null}
          onContinue={dismissOutcome}
          budget={gameState.budget}
          happiness={gameState.happiness}
          cleanliness={gameState.cleanliness}
        />
      )}

      {showSummary && (
        <DaySummary
          state={gameState}
          onOpenLetter={openAndRead}
          onClose={() => setSummaryDismissed(gameState.dayReport?.day ?? null)}
        />
      )}

      {openLetter && <LetterModal letter={openLetter} onClose={() => setOpenLetter(null)} />}

      {/* Game Over / Victory Screen */}
      {gameState.isGameOver && (
        <GameOver state={gameState} onRestart={resetGame} />
      )}
    </div>
  );
}

export default App;
