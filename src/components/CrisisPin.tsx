import { topicOf } from '../data/crisisTopic';
import type { GameEvent } from '../types';
import { TUNING } from '../utils/gameLogic';

const FILL = ['#F2B632', '#EE7A24', '#D92F2A'];

// A map pin: the icon says what the crisis is about, the fill and the filled
// segments of the ring say how far it has grown. The segments keep severity
// readable without colour.
export function CrisisPin({ event, severity }: { event: GameEvent | undefined; severity: number }) {
  const { Icon } = topicOf(event);
  const n = TUNING.nodeMaxSeverity;
  const size = 34 + severity * 5;
  const seg = 360 / n;
  const pt = (deg: number) => { const a = (deg - 90) * Math.PI / 180; return `${24 + 20.5 * Math.cos(a)} ${24 + 20.5 * Math.sin(a)}`; };
  return (
    <span className="relative block" style={{ width: size, height: size * 58 / 48 }}>
      <svg viewBox="0 0 48 58" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <ellipse cx="24" cy="56.5" rx="7" ry="2.2" fill="#000" opacity=".35" />
        <path d="M24 57 L15 43 L33 43Z" fill="#12303B" />
        <circle cx="24" cy="24" r="24" fill="#12303B" />
        {Array.from({ length: n }, (_, i) => (
          <path key={i} d={`M${pt(i * seg + 9)}A20.5 20.5 0 0 1 ${pt((i + 1) * seg - 9)}`} fill="none" strokeWidth="3.6" strokeLinecap="round" stroke={i < severity ? '#fff' : 'rgb(255 255 255 / .22)'} />
        ))}
        <circle cx="24" cy="24" r="16" fill={FILL[severity - 1]} />
      </svg>
      <Icon className="absolute text-white" strokeWidth={2.4} style={{ width: size * .42, height: size * .42, left: size * .29, top: size * .29 }} />
    </span>
  );
}
