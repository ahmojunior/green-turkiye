import { useState } from 'react';
import { PROJECTS, getProjectsForRegion } from '../data/projects';
import { Coins, Clock, CheckCircle, Lock, X, Check, MapPin } from 'lucide-react';
import { useGame } from '../hooks/useGame';
import { sfx } from '../utils/sfx';
import { formatBudget } from '../utils/format';
import { useLanguage } from '../contexts/language-context';

export function ProjectsDialog({ onClose }: { onClose: () => void }) {
    const { gameState, buyProject } = useGame();
    const { lang, t } = useLanguage();
    const { budget, activeProjects, completedProjectIds, regionId } = gameState;
    const [insufficientFundsId, setInsufficientFundsId] = useState<string | null>(null);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4 mobile-landscape:p-2"
            onKeyDown={e => { if (e.key === 'Escape') onClose(); }}
        >
            <div role="dialog" aria-modal="true" aria-label={t('mgmt.modalTitle')} className="glass-panel !rounded-2xl w-full max-w-4xl max-h-[80vh] max-sm:max-h-[80dvh] mobile-landscape:max-h-[94dvh] flex flex-col overflow-hidden animate-fade-in">

                {/* Modal Header */}
                <div className="p-6 mobile-landscape:p-2.5 border-b border-white/10 flex justify-between items-center">
                    <div>
                        <h2 className="text-2xl font-bold text-white mobile-landscape:text-sm">{t('mgmt.modalTitle')}</h2>
                        <p className="text-slate-400 mobile-landscape:text-xs">{t('mgmt.modalSubtitle')}</p>
                    </div>
                    <button
                        onClick={() => { sfx.click(); onClose(); }}
                        autoFocus
                        aria-label={t('mgmt.closeProjects')}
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
                            <button
                                key={project.id}
                                type="button"
                                disabled={isCompleted || !hasPrereqs || isActive}
                                onClick={() => {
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
                                    border rounded-xl p-5 mobile-landscape:p-2.5 flex flex-col relative overflow-hidden transition-all duration-300 text-left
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
                                    <div className="self-start inline-flex items-center gap-1 text-xs font-bold text-emerald-300 border border-emerald-400/30 px-2 py-0.5 rounded bg-emerald-500/10 mb-2 mobile-landscape:text-[10px] mobile-landscape:mb-1">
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
                                                <div className="text-white font-bold mobile-landscape:text-xs">{formatBudget(project.cost, lang)}</div>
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
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
