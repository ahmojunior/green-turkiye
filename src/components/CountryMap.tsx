import { useEffect, useId, useMemo, useRef, useState, memo, type ReactNode } from 'react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import type { ProvincePath } from '../types';
import { EXHAUSTED, HEALTHY, MAP_FRAME, REGION_COLOR, SEA_WINDOW, TURBID } from '../data/mapPalette';

interface CountryMapProps {
  countryId: string; // picks the relief images under public/relief
  provincePaths: ProvincePath[];
  viewBoxWidth: number;
  viewBoxHeight: number;
  onRegionSelect?: (regionId: string) => void;
  selectedRegionId?: string | null;
  interactive?: boolean;
  motion?: boolean; // the drift after the mouse, a setting in the main menu
  cleanliness?: number;
  season?: number; // see getSeason()
  // Map overlays (crisis nodes, project sites). They are rendered *inside* the
  // aspect-locked box that holds the SVG, so their percentage coordinates are
  // measured against exactly the same rectangle the map is drawn in.
  children?: ReactNode;
}

export const CountryMap = memo(function CountryMap({ countryId, provincePaths, viewBoxWidth, viewBoxHeight, onRegionSelect, selectedRegionId, interactive = true, motion = true, cleanliness = 100, season = 0, children }: CountryMapProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const id = useId();

  // The map drifts a little away from the mouse, as if it sat under glass.
  // Written straight to the style, so moving the mouse never re-renders the map.
  const drift = useRef<HTMLDivElement>(null);
  const still = useMediaQuery('(prefers-reduced-motion: reduce)');
  useEffect(() => {
    const box = drift.current;
    if (!box || still || !motion) return;
    box.style.transition = '';
    const PX = 10; // furthest the map travels from centre
    // One frame loop eases toward the mouse; restarting a CSS transition on
    // every pointermove made the map stutter.
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const step = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      const settled = Math.abs(tx - x) < 0.01 && Math.abs(ty - y) < 0.01;
      if (settled) { x = tx; y = ty; }
      box.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const aim = (nx: number, ny: number) => {
      tx = nx; ty = ny;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      aim((e.clientX / window.innerWidth - 0.5) * -2 * PX, (e.clientY / window.innerHeight - 0.5) * -2 * PX);
    };
    // No element to go to means the mouse left the window.
    const out = (e: MouseEvent) => { if (!e.relatedTarget) aim(0, 0); };
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseout', out);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('mouseout', out);
      cancelAnimationFrame(frame);
      // Switched off mid-drift: glide back instead of jumping.
      box.style.transition = 'transform .4s ease-out';
      box.style.transform = '';
    };
  }, [still, motion]);

  const countryShape = useMemo(() => provincePaths.map(p => p.d).join(''), [provincePaths]);
  // The selected region is painted last, on top of its own outline, so no
  // neighbour cuts into the white edge.
  const [selected, others] = useMemo(() => [
    provincePaths.filter(p => p.region === selectedRegionId),
    provincePaths.filter(p => p.region !== selectedRegionId),
  ], [provincePaths, selectedRegionId]);
  const selectedShape = selected.map(p => p.d).join('');

  const fillFor = (region: string) => {
    const base = REGION_COLOR[region];
    if (interactive) {
      if (region === selectedRegionId) return HEALTHY;
      return region === hoveredRegion ? `color-mix(in oklab, ${base} 70%, white)` : base;
    }
    if (!selectedRegionId) return base; // the main menu: the whole country, nothing governed yet
    // In play the other regions step back, and the governed one shows its state:
    // full green from 80 (the win line) up, exhausted ground from 10 down.
    if (region !== selectedRegionId) return `color-mix(in oklab, ${base} 48%, #54686A)`;
    const health = Math.max(0, Math.min(100, (cleanliness - 10) / 0.7));
    return `color-mix(in oklab, ${HEALTHY} ${health}%, ${EXHAUSTED})`;
  };

  const [frameX, frameY, frameWidth, frameHeight] = MAP_FRAME[countryId] ?? [0, 0, viewBoxWidth, viewBoxHeight];
  const aspectRatio = frameWidth / frameHeight;
  const image = (kind: string) => `${import.meta.env.BASE_URL}relief/${countryId}-${kind}.webp`;
  const [seaX, seaY, seaWidth, seaHeight] = SEA_WINDOW[countryId];
  const seaBox = { x: seaX, y: seaY, width: seaWidth, height: seaHeight, preserveAspectRatio: 'none' };
  const landBox = { width: viewBoxWidth, height: viewBoxHeight, preserveAspectRatio: 'none', className: 'pointer-events-none' };

  const drawProvince = (province: ProvincePath, index: number) => (
    <path
      key={`${province.name}-${index}`}
      d={province.d}
      style={{ fill: fillFor(province.region), transition: `fill ${interactive ? '.2s' : '1.5s'} ease` }}
      className={`stroke-white/45 stroke-[0.6] touch-manipulation ${interactive ? 'cursor-pointer' : ''}`}
      onPointerEnter={(e) => interactive && e.pointerType === 'mouse' && setHoveredRegion(province.region)}
      onPointerLeave={(e) => interactive && e.pointerType === 'mouse' && setHoveredRegion(null)}
      onClick={() => interactive && onRegionSelect?.(province.region)}
    >
      <title>{province.name}</title>
    </path>
  );

  return (
    <div className="w-full h-full flex items-center justify-center p-4 relative" style={{ containerType: 'size' }}>
      {/* Locked to the frame's aspect ratio so the overlays' percentage
          positions always line up with the rendered SVG, regardless of
          whatever aspect ratio the parent container happens to be.
          Sized via container query units rather than aspect-ratio + max-w/max-h —
          that combo is ambiguous with no definite width/height on either axis and
          resolves against the SVG's default 300x150 intrinsic size instead of the
          actually available space. cqw/cqh give a definite, unambiguous basis. */}
      <div
        ref={drift}
        className="relative"
        style={{
          willChange: still ? undefined : 'transform', // its own layer: the GPU slides it, the SVG is not repainted
          width: `min(100cqw, calc(100cqh * ${aspectRatio}))`,
          height: `min(100cqh, calc(100cqw / ${aspectRatio}))`,
        }}
      >
        {/* The whole viewBox, laid out so that the frame fills the box above. */}
        <div
          className="absolute"
          style={{
            left: `${(-frameX / frameWidth) * 100}%`,
            top: `${(-frameY / frameHeight) * 100}%`,
            width: `${(viewBoxWidth / frameWidth) * 100}%`,
            height: `${(viewBoxHeight / frameHeight) * 100}%`,
          }}
        >
          {/* Overflow stays visible: the sea and the neighbours reach past the viewBox. */}
          <svg viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`} className="w-full h-full overflow-visible">
            <g className="pointer-events-none">
              <image href={image('sea')} {...seaBox} />
              {/* The governed coast clouds over as cleanliness falls. The mask keeps
                  the stain on water, off the neighbouring land. */}
              {!interactive && selectedShape && (
                <>
                  <mask id={`${id}sea`} maskUnits="userSpaceOnUse" {...seaBox}><image href={image('seamask')} {...seaBox} /></mask>
                  <filter id={`${id}blur`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8" /></filter>
                  <g mask={`url(#${id}sea)`} style={{ opacity: Math.max(0, Math.min(1, (75 - cleanliness) / 50)), transition: 'opacity 1.5s ease' }}>
                    <g filter={`url(#${id}blur)`} fill="none" stroke={TURBID} strokeLinejoin="round">
                      <path d={selectedShape} strokeWidth={62} opacity={0.5} />
                      <path d={selectedShape} strokeWidth={30} opacity={0.8} />
                    </g>
                  </g>
                </>
              )}
              <path d={countryShape} fill="none" stroke="#08242F" strokeOpacity={0.45} strokeWidth={5} strokeLinejoin="round" transform="translate(1.5 3)" />
            </g>

            {others.map(drawProvince)}
            {selectedShape && <path d={selectedShape} fill="none" stroke="#FFFDF0" strokeWidth={4.5} strokeLinejoin="round" />}
            {selected.map(drawProvince)}
            <image href={image('relief')} {...landBox} />

            {/* Seasons colour the land only; winter snow follows the real altitude. */}
            {season === 1 && <path d={countryShape} fill="#F5B81F" fillOpacity={0.24} className="pointer-events-none" />}
            {season === 2 && <path d={countryShape} fill="#C4551A" fillOpacity={0.24} className="pointer-events-none" />}
            {season === 3 && <image href={image('snow')} {...landBox} />}
          </svg>

          {children}
        </div>
      </div>
    </div>
  );
});
