import { useState } from 'react';
import { useGame } from './hooks/useGame';
import { useQuestNotifications } from './hooks/useQuests';
import { useGameSfx } from './hooks/useGameSfx';
import { clickGuard, useViewChange } from './hooks/useViewChange';
import { useLanguage } from './contexts/language-context';
import { TUNING, getNodeSeverity, getSeason } from './utils/gameLogic';
import { sfx } from './utils/sfx';
import { MainMenu } from './components/MainMenu';
import { GameHUD } from './components/GameHUD';
import { ManagementPanel } from './components/ManagementPanel';
import { ProjectsDialog } from './components/ProjectsDialog';
import { EventModal } from './components/EventModal';
import { GameOver } from './components/GameOver';
import { QuestPanel } from './components/QuestPanel';
import { CountryMap } from './components/CountryMap';
import { TacticalBackground } from './components/TacticalBackground';
import { ProjectSites } from './components/ProjectSites';
import { CrisisPin } from './components/CrisisPin';
import { SeasonWeather } from './components/SeasonWeather';
import { EVENTS } from './data/events';
import { getCountry, getRegion } from './data/countries';
import { MikeyHints } from './components/MikeyHints';
import { readMikeyMuted, writeMikeyMuted } from './utils/mikeyMute';
import { readStored, writeStored } from './utils/storage';
import { LetterModal } from './components/LetterModal';
import { DaySummary } from './components/DaySummary';
import { Mic, MicOff, RotateCw, SkipForward, Volume2, VolumeX } from 'lucide-react';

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
    savedRun,
  } = useGame();

  useGameSfx(gameState);
  const { lang, t } = useLanguage();

  const [muted, setMuted] = useState(sfx.isMuted());
  const [mikeyMuted, setMikeyMuted] = useState(readMikeyMuted);
  const [mapMotion, setMapMotion] = useState(() => readStored('greenTurkiye_mapMotion') !== '0');
  const [showProjects, setShowProjects] = useState(false);
  // The end-of-day screen shows once per finished day. A resumed run starts past it.
  const [summaryDismissed, setSummaryDismissed] = useState(savedRun?.dayReport ?? null);
  const showSummary = !!gameState.dayReport && gameState.dayReport !== summaryDismissed && !gameState.isGameOver;
  // The day's mail is read first, one letter at a time; then the day is over.
  const letter = gameState.isGameOver ? undefined : gameState.letters.find(l => !l.read);

  // One window at a time; while it is open nothing behind it can be reached.
  const dialog = gameState.isGameOver ? 'over'
    : gameState.activeEvent ? `event:${gameState.activeEvent.id}:${gameState.pendingOutcome?.choiceIndex ?? ''}`
    : letter ? letter.id
    : showSummary ? `day:${gameState.day}`
    : showProjects ? 'projects'
    : null;
  useViewChange(dialog);
  useQuestNotifications(dialog !== null);

  const currentCountry = getCountry(gameState.countryId);
  const currentRegion = getRegion(gameState.countryId, gameState.regionId);

  if (!gameState.isPlaying && !gameState.isGameOver) {
    return (
      <MainMenu
        onStart={startGame}
        mapMotion={mapMotion}
        onToggleMapMotion={() => { writeStored('greenTurkiye_mapMotion', mapMotion ? '0' : '1'); setMapMotion(!mapMotion); }}
      />
    );
  }

  return (
    <div {...clickGuard} className="relative h-full w-full bg-slate-950 overflow-hidden flex flex-col font-sans select-none">

      {/* Phones and tablets play in landscape only; a narrow desktop window is left alone.
          Browsers that can't be orientation-locked (e.g. iOS Safari) need a manual prompt. */}
      <div className="hidden portrait:pointer-coarse:flex fixed inset-0 z-[100] flex-col items-center justify-center gap-4 bg-slate-950 text-center p-8">
        <RotateCw className="w-12 h-12 text-emerald-400 animate-pulse" />
        <p className="text-white font-bold text-lg">{t('app.rotateDevice')}</p>
      </div>

      <TacticalBackground />

      <div className="contents" inert={dialog !== null}>
      {/* HUD */}
      <GameHUD state={gameState} regionName={currentRegion?.name[lang] || t('app.unknownRegion')} />

      {/* End Day + Mute controls. On a screen turned sideways that is narrower
          than a desktop, the region card and stat cards fill the top strip, so
          the controls move to the bottom centre where nothing else sits. Every
          control is at least 40 px so a thumb hits it. */}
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
      <QuestPanel state={gameState} toast={dialog ? null : gameState.toasts[0] ?? null} />

      {/* Management Panel */}
      <ManagementPanel onOpenProjects={() => setShowProjects(true)} />

      {/* Main Game Area - Map & Nodes */}
      <div className="flex-1 relative w-full h-full flex items-center justify-center z-10">

        {/* Map Layer — the overlays go to CountryMap as children so they share the
            map's own aspect-locked box. Sizing them in a second wrapper offset every
            node and project coordinate against the SVG by the map's padding, by a
            different amount at every viewport size.
            On a phone on its side the layer leaves the right edge to the goals
            tab, so no crisis can land underneath it. */}
        <div className="absolute inset-0 mobile-landscape:right-11 transform scale-100 transition-transform duration-1000">
          <CountryMap
            countryId={currentCountry?.id ?? 'turkey'}
            season={getSeason(gameState.day)}
            provincePaths={currentCountry?.provincePaths ?? []}
            viewBoxWidth={currentCountry?.viewBoxWidth ?? 1000}
            viewBoxHeight={currentCountry?.viewBoxHeight ?? 422}
            selectedRegionId={gameState.regionId}
            interactive={false}
            motion={mapMotion}
            cleanliness={gameState.cleanliness}
          >
            <ProjectSites paused={dialog !== null} />

            {/* Event Nodes Layer — a pin says what the crisis is about; its size,
                colour and filled ring segments all grow with severity, so the
                difference never rests on colour alone. */}
            <div className="absolute inset-0 pointer-events-none">
              {gameState.activeNodes.map(node => {
                const severity = getNodeSeverity(node.spawnDay, gameState.day);
                const event = EVENTS.find(e => e.id === node.eventId);
                const level = t(`app.severity.${severity >= 3 ? 'critical' : severity === 2 ? 'growing' : 'new'}`);
                const title = event?.title[lang] ?? '';
                return (
                  <button
                    key={node.id}
                    title={`${title} (${level})`}
                    aria-label={`${t('app.openCrisis')}: ${title}, ${level} (${severity}/${TUNING.nodeMaxSeverity})`}
                    onClick={() => { sfx.click(); handleNodeClick(node.id); }}
                    data-hint="node"
                    data-severity={severity}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="absolute min-w-11 min-h-11 flex items-end justify-center touch-manipulation -translate-x-1/2 -translate-y-full origin-bottom pointer-events-auto transition-all duration-300 hover:scale-125 focus-visible:scale-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white z-50"
                  >
                    {severity >= 3 && <span className="absolute left-1/2 bottom-0 w-8 h-3 -ml-4 -mb-1 rounded-[50%] bg-red-500/70 animate-ping" />}
                    <CrisisPin event={event} severity={severity} />
                  </button>
                );
              })}
            </div>
          </CountryMap>
        </div>
        <SeasonWeather season={getSeason(gameState.day)} paused={dialog !== null} />
      </div>
      </div>

      {dialog === 'projects' && <ProjectsDialog onClose={() => setShowProjects(false)} />}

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

      {letter && (
        <LetterModal
          key={letter.id}
          letter={letter}
          letters={gameState.letters}
          countryId={gameState.countryId}
          regionId={gameState.regionId}
          onClose={() => { sfx.click(); readLetter(letter.id); }}
        />
      )}

      {showSummary && !letter && (
        <DaySummary
          state={gameState}
          onClose={() => setSummaryDismissed(gameState.dayReport)}
        />
      )}

      {/* Game Over / Victory Screen */}
      {gameState.isGameOver && (
        <GameOver state={gameState} onRestart={resetGame} />
      )}
    </div>
  );
}

export default App;
