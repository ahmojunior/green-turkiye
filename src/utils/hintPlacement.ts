// Where Mikey's hint goes on a screen held upright. There the HUD, the map,
// the bottom bar and the controls fill almost everything, so a fixed spot
// always covers something the player needs. Instead the hint is placed in the
// emptiest spot that fits: it must stay clear of controls, panels and the
// played region, and it would rather sit over sea than over the rest of the
// country.

export interface Rect { left: number; top: number; width: number; height: number }

export interface Obstacle extends Rect {
    // How bad it is to cover this: a control or the played region is never
    // worth covering; the rest of the country is only a little.
    weight: number;
}

const overlap = (a: Rect, b: Rect) =>
    Math.max(0, Math.min(a.left + a.width, b.left + b.width) - Math.max(a.left, b.left))
    * Math.max(0, Math.min(a.top + a.height, b.top + b.height) - Math.max(a.top, b.top));

/**
 * Top-left corner for a `size` box inside `screen` (minus `margin`) that covers
 * the least weighted obstacle area. Ties go to the spot closest to `near`
 * (the thing the hint points at), so Mikey stays next to what he is talking
 * about.
 */
export function placeHint(
    size: { width: number; height: number },
    screen: { width: number; height: number },
    obstacles: Obstacle[],
    near: { x: number; y: number } | null,
    { margin = 8, step = 8, gap = 8 } = {},
): { left: number; top: number } {
    // Things that must stay uncovered get a little air around them too, so
    // the bubble never sits flush against a panel's edge.
    const padded = obstacles.map(o => (o.weight >= 100
        ? { ...o, left: o.left - gap, top: o.top - gap, width: o.width + 2 * gap, height: o.height + 2 * gap }
        : o));
    const maxLeft = Math.max(margin, screen.width - margin - size.width);
    const maxTop = Math.max(margin, screen.height - margin - size.height);
    let best = { left: margin, top: margin };
    let bestScore = Infinity;
    for (let top = margin; top <= maxTop; top += step) {
        for (let left = margin; left <= maxLeft; left += step) {
            const box = { left, top, width: size.width, height: size.height };
            let score = 0;
            for (const o of padded) {
                score += overlap(box, o) * o.weight;
                if (score >= bestScore) break;
            }
            if (score > bestScore) continue;
            const distance = near
                ? Math.hypot(left + size.width / 2 - near.x, top + size.height / 2 - near.y)
                : top;
            // Distance only breaks ties between equally clear spots.
            const total = score + distance * 1e-3;
            if (total < bestScore) {
                bestScore = total;
                best = { left, top };
            }
        }
    }
    return best;
}
