import { Coins, Hammer } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { TaxRate } from '../types/enums';
import { sfx } from '../utils/sfx';
import { calculateDailyTax } from '../utils/gameLogic';
import { getRegion } from '../data/countries';
import { useLanguage } from '../contexts/language-context';

const signed = (n: number, lang: string) => `${n > 0 ? '+' : ''}${n.toLocaleString(lang, { maximumFractionDigits: 1 })}`;

export function ManagementPanel({ onOpenProjects }: { onOpenProjects: () => void }) {
    const { gameState, setTaxRate } = useGame();
    const { lang, t } = useLanguage();

    const { taxRate, activeProjects, countryId, regionId } = gameState;
    // What this rate really brings here: every region has its own tax base.
    const daily = calculateDailyTax(taxRate, getRegion(countryId, regionId)?.modifiers);

    // Tax and projects stay locked until the first crisis is solved, so a new
    // player meets one decision at a time.
    if (gameState.eventsSolved === 0) return null;

    return (
        <>
            {/* Tax Controls - Bottom Left */}
            <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-2 max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:right-auto max-sm:bottom-24 max-sm:w-[calc(100vw-2rem)] max-sm:max-w-xs low:bottom-2 low:left-2">
                <div className="glass-panel !rounded-xl p-4 animate-fade-in low:p-2 mobile-landscape:p-1.5" data-hint="tax" role="group" aria-label={t('mgmt.taxRate')}>
                    <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-2 low:mb-1 low:text-xs mobile-landscape:text-[9px] mobile-landscape:mb-0.5">
                        <Coins className="w-4 h-4 text-yellow-400" /> {t('mgmt.taxRate')}
                    </h3>
                    <div className="flex bg-black/40 p-1 rounded-lg border border-white/10 gap-1 mobile-landscape:p-0.5">
                        {(Object.values(TaxRate) as TaxRate[]).map((rate) => (
                            <button
                                key={rate}
                                onClick={() => { sfx.click(); setTaxRate(rate); }}
                                className={`
                                    px-4 py-2 min-h-10 rounded-md text-sm font-bold transition-all low:px-3 mobile-landscape:px-2 mobile-landscape:py-1 mobile-landscape:text-xs
                                    ${taxRate === rate
                                        ? 'bg-emerald-500 text-white shadow-[0_0_12px_rgba(52,211,153,0.4)]'
                                        : 'text-slate-400 hover:text-white hover:bg-white/10'}
                                `}
                            >
                                {rate === TaxRate.LOW && t('mgmt.taxRate.low')}
                                {rate === TaxRate.NORMAL && t('mgmt.taxRate.normal')}
                                {rate === TaxRate.HIGH && t('mgmt.taxRate.high')}
                            </button>
                        ))}
                    </div>
                    <div className="mt-2 text-xs text-slate-200 font-medium h-4 low:mt-1 mobile-landscape:hidden">
                        {signed(daily.dailyBudgetChange, lang)} {t('mgmt.budgetPerDay')}
                        {daily.dailyHappinessChange !== 0 && `, ${signed(daily.dailyHappinessChange, lang)} ${t('mgmt.happinessPerDay')}`}
                    </div>
                </div>
            </div>

            {/* Projects Button - Bottom Right */}
            <div className="absolute bottom-6 right-6 z-20 max-sm:left-1/2 max-sm:-translate-x-1/2 max-sm:right-auto mobile-landscape:bottom-2 mobile-landscape:right-2">
                <button
                    onClick={() => { sfx.click(); onOpenProjects(); }}
                    className="flex items-center gap-3 bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/30 text-white px-6 py-4 min-h-10 whitespace-nowrap rounded-xl shadow-[0_4px_20px_rgba(52,211,153,0.25)] hover:shadow-[0_4px_28px_rgba(52,211,153,0.45)] transition-all active:scale-95 font-bold text-lg max-sm:px-4 max-sm:py-3 max-sm:text-base mobile-landscape:px-3 mobile-landscape:py-1.5 mobile-landscape:text-sm mobile-landscape:gap-2"
                >
                    <Hammer className="w-6 h-6 mobile-landscape:w-4 mobile-landscape:h-4" />
                    <span className="mobile-landscape:hidden">{t('mgmt.projectsButton')}</span>
                    <span className="hidden mobile-landscape:inline">{t('mgmt.projectsShort')}</span>
                    {activeProjects.length > 0 && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse mobile-landscape:py-0.5">
                            {activeProjects.length} <span className="mobile-landscape:hidden">{t('mgmt.active')}</span>
                        </span>
                    )}
                </button>
            </div>
        </>
    );
}
