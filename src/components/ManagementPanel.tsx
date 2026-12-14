import { useState } from 'react';
import { PROJECTS, getProjectsForRegion } from '../data/projects';
import { Coins, Hammer, Clock, CheckCircle, Lock, X, Check, MapPin } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { TaxRate } from '../types/enums';
import { sfx } from '../utils/sfx';
import { formatBudget } from '../utils/format';
import { useLanguage } from '../contexts/language-context';

export function ManagementPanel() {
    const {
        gameState,
        setTaxRate,
        buyProject,
    } = useGame();
    const { lang, t } = useLanguage();

    const { taxRate, budget, activeProjects, completedProjectIds, regionId } = gameState;
    const [showProjects, setShowProjects] = useState(false);
    const [insufficientFundsId, setInsufficientFundsId] = useState<string | null>(null);

    // Tax and projects stay locked until the first crisis is solved, so a new
    // player meets one decision at a time.
    if (gameState.eventsSolved === 0) return null;

    return (
        <>
            {/* Tax Controls - Bottom Left */}
            <div className="absolute bottom-6 left-6 z-20 flex flex-col gap-2 max-sm:left-3 max-sm:bottom-3 mobile-landscape:bottom-2 mobile-landscape:left-2">
                <div className="glass-panel !rounded-xl p-4 animate-fade-in max-sm:p-1.5 mobile-landscape:p-1.5" data-hint="tax" role="group" aria-label={t('mgmt.taxRate')}>
                    {/* On a phone held upright the tax switch and the projects
                        button share one bottom row, so the map keeps the
                        middle of the screen; the heading goes. */}
                    <h3 className="max-sm:hidden text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2 mobile-landscape:text-[9px] mobile-landscape:mb-1">
                        <Coins className="w-4 h-4 text-yellow-400" /> {t('mgmt.taxRate')}
                    </h3>
                    <div className="flex bg-black/40 p-1 rounded-lg border border-white/10 gap-1">
                        {(Object.values(TaxRate) as TaxRate[]).map((rate) => (
                            <button
                                key={rate}
                                onClick={() => { sfx.click(); setTaxRate(rate); }}
                                className={`
                                    px-4 py-2 min-h-10 rounded-md text-sm font-bold transition-all max-sm:px-2.5 mobile-landscape:px-2.5 mobile-landscape:py-1 mobile-landscape:text-xs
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
                    <div className="mt-2 text-xs text-slate-500 font-medium h-4 max-sm:mt-0.5 max-sm:h-auto max-sm:text-[10px] max-sm:text-center mobile-landscape:hidden">
                        {taxRate === TaxRate.LOW && t('mgmt.taxRate.lowEffect')}
                        {taxRate === TaxRate.NORMAL && t('mgmt.taxRate.normalEffect')}
                        {taxRate === TaxRate.HIGH && t('mgmt.taxRate.highEffect')}
                    </div>
                </div>
            </div>

            {/* Projects Button - Bottom Right */}
            <div className="absolute bottom-6 right-6 z-20 max-sm:right-3 max-sm:bottom-3 mobile-landscape:bottom-2 mobile-landscape:right-2">
                <button
                    onClick={() => { sfx.click(); setShowProjects(true); }}
                    aria-label={t('mgmt.projectsButton')}
                    className="relative flex items-center gap-3 bg-emerald-600/80 hover:bg-emerald-500/90 backdrop-blur border border-emerald-400/30 text-white px-6 py-4 min-h-10 whitespace-nowrap rounded-xl shadow-[0_4px_20px_rgba(52,211,153,0.25)] hover:shadow-[0_4px_28px_rgba(52,211,153,0.45)] transition-all active:scale-95 font-bold text-lg max-sm:p-0 max-sm:w-14 max-sm:h-14 max-sm:justify-center mobile-landscape:px-3 mobile-landscape:py-1.5 mobile-landscape:text-sm mobile-landscape:gap-2"
                >
                    <Hammer className="w-6 h-6 mobile-landscape:w-4 mobile-landscape:h-4" />
                    <span className="max-sm:sr-only">{t('mgmt.projectsButton')}</span>
                    {activeProjects.length > 0 && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse max-sm:absolute max-sm:-top-2 max-sm:-right-2 max-sm:px-1.5 max-sm:py-0.5">
                            {activeProjects.length}<span className="max-sm:sr-only"> {t('mgmt.active')}</span>
                        </span>
                    )}
                </button>
            </div>

            {/* Projects Modal */}
            {showProjects && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 mobile-landscape:p-2">
                    <div className="glass-panel !rounded-2xl w-full max-w-4xl max-h-[80vh] max-sm:max-h-[80dvh] mobile-landscape:max-h-[94dvh] flex flex-col overflow-hidden animate-fade-in">

                        {/* Modal Header */}
                        <div className="p-6 mobile-landscape:p-2.5 border-b border-white/10 flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-white mobile-landscape:text-sm">{t('mgmt.modalTitle')}</h2>
                                <p className="text-slate-400 mobile-landscape:text-xs">{t('mgmt.modalSubtitle')}</p>
                            </div>
                            <button
                                onClick={() => { sfx.click(); setShowProjects(false); }}
                                aria-label={t('menu.back')}
                                className="w-11 h-11 flex items-center justify-center shrink-0 mobile-landscape:w-10 mobile-landscape:h-10 hover:bg-white/10 rounded-full text-slate-400 hover:text-white transition-all"
                            >
                                <X className="w-5 h-5 mobile-landscape:w-4 mobile-landscape:h-4" />
                            </button>
                        </div>

                        {/* Project Cards Grid */}
                        <div className="overflow-y-auto custom-scrollbar max-h-[60vh] max-sm:max-h-[60dvh] mobile-landscape:max-h-none p-6 mobile-landscape:p-2 grid grid-cols-1 md:grid-cols-2 auto-rows-max gap-4 mobile-landscape:gap-2">
                            {getProjectsForRegion(regionId).map(project => {
                                const isCompleted = completedProjectIds.includes(project.id);
                                const isActive = activeProjects.some(p => p.id === project.id);
                                const activeProject = activeProjects.find(p => p.id === project.id);

                                const hasPrereqs = !project.prerequisites || project.prerequisites.every(pId => completedProjectIds.includes(pId));
                                const canAfford = budget >= project.cost;

                                return (
                                    <div
                                        key={project.id}
                                        onClick={() => {
                                            if (isCompleted || !hasPrereqs || isActive) return;
                                            if (!canAfford) {
                                                sfx.denied();
                                                setInsufficientFundsId(project.id);
                                                setTimeout(() => setInsufficientFundsId(null), 600);
                                            } else {
                                                sfx.purchase();
                                                buyProject(project);
                                            }
                                        }}
                                        className={`
                                            border rounded-xl p-5 mobile-landscape:p-2.5 relative overflow-hidden transition-all duration-300 text-left
                                            ${insufficientFundsId === project.id
                                                ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                                                : isCompleted
                                                    ? 'border-emerald-500/30 bg-emerald-500/10 cursor-default'
                                                    : isActive
                                                        ? 'border-blue-500/30 bg-blue-500/10 cursor-default'
                                                        : !hasPrereqs
                                                            ? 'border-white/5 bg-white/5 opacity-50 cursor-not-allowed'
                                                            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10 cursor-pointer'}
                                        `}
                                    >
                                        <div className="flex justify-between items-start mb-2 mobile-landscape:mb-1">
                                            <h3 className="font-bold text-lg text-white mobile-landscape:text-sm">{project.name[lang]}</h3>
                                            {isCompleted && <CheckCircle className="text-emerald-400 w-6 h-6 mobile-landscape:w-4 mobile-landscape:h-4" />}
                                            {isActive && <Clock className="text-blue-400 animate-spin-slow w-6 h-6 mobile-landscape:w-4 mobile-landscape:h-4" />}
                                            {!hasPrereqs && (
                                                <div className="flex items-center gap-1 text-xs font-bold text-red-400 border border-red-500/30 px-2 py-1 rounded bg-red-500/10 mobile-landscape:px-1.5 mobile-landscape:py-0.5 mobile-landscape:text-[10px]">
                                                    <Lock className="w-3 h-3" /> {t('mgmt.locked')}
                                                </div>
                                            )}
                                        </div>

                                        {project.regionId && (
                                            <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded bg-emerald-500/10 mb-2 mobile-landscape:text-[10px] mobile-landscape:mb-1">
                                                <MapPin className="w-3 h-3" /> {t('mgmt.regional')}
                                            </div>
                                        )}

                                        <p className="text-sm text-slate-400 mb-3 mobile-landscape:text-xs mobile-landscape:mb-1.5">{project.description[lang]}</p>

                                        {/* Prereq Info */}
                                        {!hasPrereqs && project.prerequisites && (
                                            <div className="text-xs text-red-400 mb-3 font-medium mobile-landscape:mb-1.5">
                                                {t('mgmt.requirement')}: {project.prerequisites.map(id => PROJECTS.find(p => p.id === id)?.name[lang]).join(', ')}
                                            </div>
                                        )}

                                        {/* Cost & Duration */}
                                        <div className="mb-3 pb-3 border-b border-white/10 mobile-landscape:mb-1.5 mobile-landscape:pb-1.5">
                                            <div className="grid grid-cols-2 gap-3 text-xs mobile-landscape:gap-2">
                                                <div className="flex items-center gap-2 mobile-landscape:gap-1">
                                                    <Coins className="w-4 h-4 text-yellow-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
                                                    <div>
                                                        <div className="text-slate-400 text-xs mobile-landscape:text-[10px]">{t('mgmt.price')}</div>
                                                        <div className="text-white font-bold mobile-landscape:text-xs">{formatBudget(project.cost)}</div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 mobile-landscape:gap-1">
                                                    <Clock className="w-4 h-4 text-blue-400 mobile-landscape:w-3.5 mobile-landscape:h-3.5" />
                                                    <div>
                                                        <div className="text-slate-400 text-xs mobile-landscape:text-[10px]">{t('mgmt.duration')}</div>
                                                        <div className="text-white font-bold mobile-landscape:text-xs">{project.duration} {t('mgmt.durationDays')}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Returns & Effects */}
                                        <div className="space-y-1 text-xs mb-4 mobile-landscape:mb-2 mobile-landscape:text-[10px]">
                                            <div className="text-slate-400 font-bold text-xs uppercase tracking-wider mb-2 mobile-landscape:mb-1 mobile-landscape:text-[9px]">{t('mgmt.returns')}</div>
                                            {project.effects.budgetPerTurn ? (
                                                <div className="text-emerald-400 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 mobile-landscape:w-3 mobile-landscape:h-3" /> +{project.effects.budgetPerTurn} {t('mgmt.budgetPerDay')}</div>
                                            ) : null}
                                            {project.effects.cleanlinessPerTurn ? (
                                                <div className="text-emerald-400 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 mobile-landscape:w-3 mobile-landscape:h-3" /> +{project.effects.cleanlinessPerTurn} {t('mgmt.cleanlinessPerDay')}</div>
                                            ) : null}
                                            {project.effects.happinessPerTurn ? (
                                                <div className="text-blue-400 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 mobile-landscape:w-3 mobile-landscape:h-3" /> +{project.effects.happinessPerTurn} {t('mgmt.happinessPerDay')}</div>
                                            ) : null}
                                            {project.effects.cleanliness ? (
                                                <div className="text-emerald-400/70 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 mobile-landscape:w-3 mobile-landscape:h-3" /> +{project.effects.cleanliness} {t('mgmt.cleanlinessOneTime')}</div>
                                            ) : null}
                                            {project.effects.happiness ? (
                                                <div className="text-blue-400/70 font-medium flex items-center gap-1.5"><Check className="w-3.5 h-3.5 mobile-landscape:w-3 mobile-landscape:h-3" /> +{project.effects.happiness} {t('mgmt.happinessOneTime')}</div>
                                            ) : null}
                                        </div>

                                        {isActive && (
                                            <div className="mt-2 mobile-landscape:mt-1">
                                                <div className="w-full bg-white/10 rounded-full h-2">
                                                    <div
                                                        className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                                                        style={{ width: `${((project.duration - activeProject!.daysRemaining) / project.duration) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <div className="text-center text-xs text-blue-400 mt-1 font-bold mobile-landscape:text-[10px]">
                                                    {activeProject!.daysRemaining} {t('mgmt.daysLeft')}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
