import { useState } from 'react';
import type { GameState } from '../types';
import { Wallet, Smile, Leaf, Trophy, Flower2, Sun, LeafyGreen, Snowflake } from 'lucide-react';
import { TUNING, getSeason } from '../utils/gameLogic';
import { formatBudget } from '../utils/format';
import { useLanguage } from '../contexts/language-context';

// Spring to winter, in the order of getSeason().
const SEASONS = [
  { Icon: Flower2, color: '#F4A6C0' },
  { Icon: Sun, color: '#FFCB52' },
  { Icon: LeafyGreen, color: '#E8894A' },
  { Icon: Snowflake, color: '#BFE4F5' },
];

interface GameHUDProps {
  state: GameState;
  regionName: string;
}

export function GameHUD({ state, regionName }: GameHUDProps) {
  const { lang, t } = useLanguage();
  const season = getSeason(state.day);
  const { Icon: SeasonIcon, color: seasonColor } = SEASONS[season];
  // Tapping a stat shows one line about it; tapping again (or another) swaps it.
  const [info, setInfo] = useState<'budget' | 'happiness' | 'cleanliness' | null>(null);
  const toggle = (k: 'budget' | 'happiness' | 'cleanliness') => setInfo(info === k ? null : k);
  return (
    <div className="absolute top-0 left-0 w-full p-4 mobile-landscape:p-2 pointer-events-none z-20">
      <div className="flex justify-between items-start max-sm:flex-col max-sm:gap-2 max-sm:mt-14 mobile-landscape:gap-1.5">

        {/* Region, day and the streak that wins the run. One flat row, and clicks
            pass through it: on Marmara's map, crises come up right below. */}
        <div className="glass-panel !rounded-xl px-4 py-2.5 flex items-center gap-4 whitespace-nowrap max-sm:w-full max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-1 mobile-landscape:px-2 mobile-landscape:py-1 mobile-landscape:gap-2">
          <h2 className="text-lg font-bold text-white mobile-landscape:text-xs">{regionName}</h2>
          <div className="flex items-center gap-1.5 text-sm text-slate-200 mobile-landscape:gap-1 mobile-landscape:text-[10px]">
            <SeasonIcon className="w-4 h-4 mobile-landscape:w-3 mobile-landscape:h-3" style={{ color: seasonColor }} />
            <span>{t('hud.day')} {state.day}, {t(`season.${season}`)}</span>
          </div>
          <div title={t('hud.sustainability')} className="flex items-center gap-1.5 text-sm text-slate-200 mobile-landscape:gap-1 mobile-landscape:text-[10px]">
            <Trophy aria-label={t('hud.sustainability')} className="w-4 h-4 text-amber-400 mobile-landscape:w-3 mobile-landscape:h-3" />
            <div className="w-16 bg-white/10 rounded-full h-1.5 mobile-landscape:w-8 mobile-landscape:h-1">
              <div
                className="bg-gradient-to-r from-amber-400 to-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (state.sustainDays / TUNING.sustainGoalDays) * 100)}%` }}
              ></div>
            </div>
            <span>{state.sustainDays}/{TUNING.sustainGoalDays}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex gap-3 pointer-events-auto max-sm:w-full max-sm:gap-2 mobile-landscape:gap-1.5">
          {/* Budget */}
          <button type="button" onClick={() => toggle('budget')} aria-expanded={info === 'budget'} data-hint="stat-budget" className="flex flex-col items-center glass-panel !rounded-xl p-3 min-w-[100px] max-sm:min-w-0 max-sm:flex-1 max-sm:p-2 mobile-landscape:min-w-0 mobile-landscape:p-1.5">
            <div className="flex items-center gap-2 mb-1 mobile-landscape:gap-1 mobile-landscape:mb-0">
              <Wallet className="w-5 h-5 text-yellow-400 max-xs:w-4 max-xs:h-4 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
              <span className="font-bold text-slate-300 max-xs:text-[10px] mobile-landscape:text-[9px]">{t('hud.budget')}</span>
            </div>
            <span className="text-2xl font-bold text-white mobile-landscape:text-sm">{formatBudget(state.budget, lang)}</span>
          </button>

          {/* Happiness */}
          <button type="button" onClick={() => toggle('happiness')} aria-expanded={info === 'happiness'} data-hint="stat-happiness" className="flex flex-col items-center glass-panel !rounded-xl p-3 min-w-[100px] max-sm:min-w-0 max-sm:flex-1 max-sm:p-2 mobile-landscape:min-w-0 mobile-landscape:p-1.5">
            <div className="flex items-center gap-2 mb-1 mobile-landscape:gap-1 mobile-landscape:mb-0">
              <Smile className="w-5 h-5 text-blue-400 max-xs:w-4 max-xs:h-4 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
              <span className="font-bold text-slate-300 max-xs:text-[10px] mobile-landscape:text-[9px]">{t('hud.happiness')}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2.5 mt-1 mobile-landscape:h-1.5 mobile-landscape:mt-0.5">
              <div className="bg-blue-500 h-2.5 rounded-full transition-all duration-500 mobile-landscape:h-1.5" style={{ width: `${state.happiness}%` }}></div>
            </div>
            <span className="text-sm font-bold mt-1 text-white mobile-landscape:text-[10px] mobile-landscape:mt-0.5">{Math.round(state.happiness)}%</span>
          </button>

          {/* Cleanliness */}
          <button type="button" onClick={() => toggle('cleanliness')} aria-expanded={info === 'cleanliness'} data-hint="stat-cleanliness" className="flex flex-col items-center glass-panel !rounded-xl p-3 min-w-[100px] max-sm:min-w-0 max-sm:flex-1 max-sm:p-2 mobile-landscape:min-w-0 mobile-landscape:p-1.5">
            <div className="flex items-center gap-2 mb-1 mobile-landscape:gap-1 mobile-landscape:mb-0">
              <Leaf className="w-5 h-5 text-green-400 max-xs:w-4 max-xs:h-4 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
              <span className="font-bold text-slate-300 max-xs:text-[10px] mobile-landscape:text-[9px]">{t('hud.cleanliness')}</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2.5 mt-1 mobile-landscape:h-1.5 mobile-landscape:mt-0.5">
              <div
                className={`h-2.5 rounded-full transition-all duration-500 mobile-landscape:h-1.5 ${state.cleanliness < 30 ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${state.cleanliness}%` }}
              ></div>
            </div>
            <span className="text-sm font-bold mt-1 text-white mobile-landscape:text-[10px] mobile-landscape:mt-0.5">{Math.round(state.cleanliness)}%</span>
          </button>
        </div>
      </div>
      {info && (
        <p role="status" onClick={() => setInfo(null)} className="glass-panel !rounded-xl ml-auto mt-2 w-fit max-w-full px-3 py-2 text-sm text-slate-200 pointer-events-auto animate-fade-in mobile-landscape:mt-1 mobile-landscape:text-xs">
          {t(`hud.info.${info}`)}
        </p>
      )}
    </div>
  );
}