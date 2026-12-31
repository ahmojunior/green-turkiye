import { getRegionSpawnPoints, spreadOut, type MapPoint } from './geometry';
import { getCountry } from '../data/countries';
import { getProjectsForRegion } from '../data/projects';

// Project sites are spread across the actual provinces of the selected region
// (left to right) rather than over a hand-anchored 3x2 grid, so a completed
// build always lands on land inside the region the player is governing. The
// spots come from the same verified set the crisis nodes use: every one of them
// has been checked against the outline of the province it belongs to.

// Only needed where a region has fewer verified spots than projects, so one spot
// has to host several sites. Kept tiny, since a nudge is not outline-checked.
const STACK_OFFSET = { x: 1.2, y: 0.9 };

// The outlines never change, and every new crisis asks for these.
const cache = new Map<string, Record<string, MapPoint>>();

export function getRegionBuildSlots(
    countryId: string | null | undefined,
    regionId: string | null | undefined
): Record<string, MapPoint> {
    const key = `${countryId}/${regionId}`;
    const known = cache.get(key);
    if (known) return known;
    const spots = getRegionSpawnPoints(countryId, regionId);
    if (spots.length === 0) return {};

    // Shared projects plus this region's own ones, as far apart as the region allows.
    const plotOrder = getProjectsForRegion(regionId).map(p => p.id);
    const country = getCountry(countryId)!;
    const points = spreadOut(spots[0], spots, plotOrder.length, 0, country.viewBoxHeight / country.viewBoxWidth)
        .sort((a, b) => a.x - b.x || a.y - b.y);
    const slots: Record<string, MapPoint> = {};
    const used = new Map<number, number>();

    plotOrder.forEach((projectId, i) => {
        const index = Math.floor((i * points.length) / plotOrder.length);
        const stack = used.get(index) ?? 0;
        used.set(index, stack + 1);
        const point = points[index];
        slots[projectId] = {
            x: point.x + STACK_OFFSET.x * stack,
            y: point.y - STACK_OFFSET.y * stack,
        };
    });

    cache.set(key, slots);
    return slots;
}
