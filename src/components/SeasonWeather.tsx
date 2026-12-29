import { useEffect, useRef } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';

// What drifts over the map: petals in spring, butterflies in summer, leaves in
// autumn, snow in winter. Decoration only, so it never takes a tap.

interface Drifter {
  season: number;
  x: number;
  y: number;
  depth: number; // 0.6 far .. 1.2 near: size and speed together
  shape: number;
  color: string;
  phase: number;
  spin: number;
  angle: number;
}

// Shapes are drawn around 0,0 and about 2 units tall.
const PETAL = new Path2D('M0 1C-1 .4-.85-.75-.25-1L0-.7.25-1C.85-.75 1 .4 0 1Z');
const LEAF = new Path2D('M0-1.1C.75-.55.7.45 0 1-.7.45-.75-.55 0-1.1Z');
const PLANE_LEAF = new Path2D('M0-1.2.25-.6.8-.75.6-.2 1.05.1.4.35.45.7 0 .55-.45.7-.4.35-1.05.1-.6-.2-.8-.75-.25-.6Z');
const STEM = new Path2D('M0-.6V1.45');
const WING = new Path2D('M0 0C.3-1.1 1.35-1.2 1.2-.4 1.15 0 .8.1.5.12.95.3.85.8.55.9.3.95.05.6 0 .2Z');

const COLORS = [
  ['#F9C6D5', '#F4A6C0', '#FDE7EE'],
  ['#FFF6DC', '#FFCB52', '#F29A4A'],
  ['#D9772B', '#B5482A', '#E3A73A', '#93592C'],
  ['#FFFFFF', '#E9F5FB'],
];
const SIZE = [8, 10, 8.5, 2.6];

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];

const howMany = (season: number, width: number, height: number) => {
  const room = Math.min(1, (width * height) / 1_000_000);
  return Math.round([12 + 24 * room, 4 + 7 * room, 12 + 24 * room, 40 + 80 * room][season]);
};

function create(season: number): Drifter {
  return {
    season, x: 0, y: 0,
    depth: 0.6 + Math.random() * 0.6,
    shape: Math.random(),
    color: pick(COLORS[season]),
    phase: Math.random() * Math.PI * 2,
    spin: (0.5 + Math.random()) * (Math.random() < 0.5 ? -1 : 1),
    angle: Math.random() * Math.PI * 2,
  };
}

// New ones come in from the windward side or from above, never out of thin air.
// Butterflies fly on their own, so they come from either side.
function enter(season: number, width: number, height: number): Drifter {
  const d = create(season);
  const fromSide = season === 1 || Math.random() < (season === 3 ? 0.25 : 0.5);
  d.x = !fromSide ? Math.random() * width : season === 1 && Math.random() < 0.5 ? width + 20 : -20;
  d.y = fromSide ? Math.random() * height : -20;
  return d;
}

function move(d: Drifter, time: number, dt: number, gust: number, leaving: boolean) {
  const sway = Math.sin(time * 1.3 + d.phase);
  const wind = (24 + gust * 210) * d.depth;
  if (leaving) {
    // The season is over: the wind takes whatever is left of it.
    d.x += (260 + wind) * dt;
    d.y += sway * 30 * dt;
  } else if (d.season === 1) {
    const heading = d.phase + Math.sin(time * 0.35 + d.phase) * 1.6;
    d.x += (Math.cos(heading) * 52 + gust * 40) * dt;
    d.y += (Math.sin(heading) * 32 + Math.sin(time * 5 + d.phase) * 14) * dt;
  } else if (d.season === 3) {
    d.x += (wind * 0.5 + sway * 9) * dt;
    d.y += 46 * d.depth * dt;
  } else {
    d.x += (wind + sway * 16) * dt;
    d.y += (30 * d.depth * (1 - gust * 0.5) + Math.cos(time * 1.3 + d.phase) * 10) * dt;
  }
  d.angle += d.spin * (0.7 + gust * 4) * dt;
}

function draw(ctx: CanvasRenderingContext2D, d: Drifter, time: number, scale: number) {
  const size = SIZE[d.season] * d.depth * scale;
  ctx.fillStyle = d.color;
  if (d.season === 3) {
    ctx.beginPath();
    ctx.arc(d.x, d.y, size, 0, Math.PI * 2);
    ctx.fill();
    return;
  }
  ctx.save();
  ctx.translate(d.x, d.y);
  if (d.season === 1) {
    // Wings beat in short bursts, then glide open.
    const beat = Math.sin(time * 0.9 + d.phase) > -0.3 ? Math.abs(Math.cos(time * 9 + d.phase)) : 0.95;
    ctx.rotate(Math.sin(time * 0.7 + d.phase) * 0.5);
    for (const side of [-1, 1]) {
      ctx.save();
      ctx.scale(side * size * (0.2 + 0.8 * beat), size);
      ctx.fill(WING);
      ctx.restore();
    }
    ctx.fillStyle = '#3B2A22';
    ctx.fillRect(-size * 0.07, -size * 0.45, size * 0.14, size * 0.95);
  } else {
    // Turning over in the air: the flat side narrows and widens again.
    const turn = Math.cos(time * d.spin * 1.6 + d.phase);
    ctx.rotate(d.angle);
    ctx.scale(size * (turn < 0 ? Math.min(-0.4, turn) : Math.max(0.4, turn)), size);
    if (d.season === 0) {
      ctx.fill(PETAL);
    } else {
      ctx.fill(d.shape < 0.45 ? PLANE_LEAF : LEAF);
      ctx.strokeStyle = 'rgb(60 30 15 / .45)';
      ctx.lineWidth = 0.14;
      ctx.stroke(STEM);
    }
  }
  ctx.restore();
}

interface SeasonWeatherProps {
  season: number; // see getSeason()
  paused: boolean; // a dialog is up: hold still behind its blur
}

export function SeasonWeather({ season, paused }: SeasonWeatherProps) {
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // Outlives season changes and pauses, so the old season can blow away.
  const world = useRef({ drifters: [] as Drifter[], time: 0, season, changedAt: -10 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || paused) return;
    const w = world.current;
    if (w.season !== season) {
      w.season = season;
      w.changedAt = w.time;
    }

    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      frame = requestAnimationFrame(step);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      w.time += dt;

      const { clientWidth: width, clientHeight: height } = canvas;
      const ratio = Math.min(2, window.devicePixelRatio);
      if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const count = howMany(season, width, height);
      if (w.drifters.length === 0) {
        w.drifters = Array.from({ length: count }, () => ({ ...create(season), x: Math.random() * width, y: Math.random() * height }));
      }
      // Two slow waves out of step: calm for a while, then everything is
      // carried off together. A new season arrives on a gust of its own.
      const breeze = Math.max(0, Math.sin(w.time * 0.55) + Math.sin(w.time * 0.23 + 1) - 0.9);
      const gust = Math.max(breeze, 1 - (w.time - w.changedAt) / 3);

      const scale = height < 500 ? 0.8 : 1;
      w.drifters = w.drifters.filter(d => {
        move(d, w.time, dt, gust, d.season !== season);
        draw(ctx, d, w.time, scale);
        return d.x > -40 && d.x < width + 40 && d.y > -40 && d.y < height + 40;
      });
      // A few per frame at most, so a new season streams in instead of popping up.
      const here = w.drifters.filter(d => d.season === season).length;
      if (here < count && Math.random() < dt * count * 0.6) w.drifters.push(enter(season, width, height));
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [season, paused, still]);

  if (still) return null;
  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 w-full h-full pointer-events-none" />;
}
