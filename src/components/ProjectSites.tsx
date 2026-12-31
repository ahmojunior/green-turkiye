import { useEffect, useMemo, useRef, useState } from 'react';
import { useGame } from '../hooks/useGame';
import { getRegionBuildSlots } from '../utils/buildSlots';
import { PROJECT_ICON } from '../data/projectIcons';
import { sfx } from '../utils/sfx';
import { generateId } from '../utils/id';

interface Arrival {
  id: string;
  projectId: string;
  x: number;
  y: number;
}

export function ProjectSites({ paused }: { paused: boolean }) {
  const { gameState } = useGame();
  const { countryId, regionId, completedProjectIds } = gameState;
  // Derived from the geometry of the region, so sites always sit on its provinces.
  const slots = useMemo(() => getRegionBuildSlots(countryId, regionId), [countryId, regionId]);

  const [arrivals, setArrivals] = useState<Arrival[]>([]);
  // A resumed run opens with its projects already standing.
  const prevCompletedRef = useRef<string[]>(completedProjectIds);

  // Detect projects that finished since the last render and play a one-shot
  // "delivery" flight + burst before they settle into a permanent site icon.
  // Projects finish overnight, under the day summary, so the flight waits for it.
  useEffect(() => {
    if (paused || Object.keys(slots).length === 0) return;
    const prev = prevCompletedRef.current;
    const fresh = completedProjectIds.filter(id => !prev.includes(id));
    prevCompletedRef.current = completedProjectIds;
    if (fresh.length === 0) return;

    sfx.projectComplete();
    const newArrivals = fresh
      .filter(id => slots[id])
      .map(id => ({ id: generateId(), projectId: id, x: slots[id].x, y: slots[id].y }));
    setArrivals(prevArr => [...prevArr, ...newArrivals]);

    // Not cleared when the day moves on: the icons would then stay on the map.
    setTimeout(() => {
      setArrivals(prevArr => prevArr.filter(a => !newArrivals.some(n => n.id === a.id)));
    }, 1600);
  }, [completedProjectIds, slots, paused]);

  if (Object.keys(slots).length === 0) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[8]">
      {/* Permanent site icons for everything already completed */}
      {completedProjectIds.map(id => {
        const slot = slots[id];
        const iconInfo = PROJECT_ICON[id];
        if (!slot || !iconInfo) return null;
        const { Icon, color, life: Life } = iconInfo;
        return (
          <div
            key={id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${slot.x}%`, top: `${slot.y}%` }}
          >
            {/* The land around a finished site heals, even on a grey, polluted map */}
            <div className="site-halo animate-fade-in" />
            <div className={`relative bg-[#0E2A36] border border-white/20 rounded-full p-1.5 shadow-lg animate-fade-in ${color}`}>
              <Icon className="w-4 h-4" />
            </div>
            {Life && [0, 120, 240].map(a => (
              <Life key={a} className="site-life" style={{ ['--a' as string]: `${a}deg` } as React.CSSProperties} />
            ))}
          </div>
        );
      })}

      {/* One-shot delivery flight + arrival burst for newly finished projects */}
      {arrivals.map(a => {
        const iconInfo = PROJECT_ICON[a.projectId];
        if (!iconInfo) return null;
        const { Icon, color } = iconInfo;
        return (
          <div
            key={a.id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{
              left: `${a.x}%`,
              top: `${a.y}%`,
              ['--land-x' as string]: `${a.x}%`,
              ['--land-y' as string]: `${a.y}%`,
            } as React.CSSProperties}
          >
            <div className={`${color} animate-project-flyin`}>
              <Icon className="w-7 h-7 drop-shadow-[0_0_6px_currentColor]" />
            </div>
            <div className="absolute inset-0 animate-project-burst rounded-full border-2 border-white/70" />
          </div>
        );
      })}
    </div>
  );
}
