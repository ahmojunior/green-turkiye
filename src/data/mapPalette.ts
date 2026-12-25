// Land colours in the manner of a school physical map: each region gets the hue
// of its own landscape (Black Sea forest, Central Anatolian steppe, ...).
export const REGION_COLOR: Record<string, string> = {
  marmara: '#93B764', blacksea: '#3F9156', aegean: '#A9BF58', anatolian: '#DCC07A',
  mediterranean: '#CFA05A', eastern: '#B08A64', southeastern: '#D9A878',
  nord: '#8FBF9A', ruhrgebiet: '#B9A06E', rheinmain: '#C9C06A', bayern: '#5FA463', badenwuerttemberg: '#3F8C5A', ost: '#D2BE84',
  scotland: '#7E9A6B', 'northern-england': '#A3B86A', midlands: '#C6C27A', wales: '#4F9A62', 'southern-england': '#B7CB7C', 'northern-ireland': '#5FB077',
};

// The governed region runs from living green to exhausted ground with cleanliness.
export const HEALTHY = '#3FAE5A';
export const EXHAUSTED = '#6E6450';
export const TURBID = '#7A6B2E';

/** Window each relief/<country>-sea.webp covers, in viewBox units: x, y, width, height. */
export const SEA_WINDOW: Record<string, [number, number, number, number]> = {
  turkey: [-300, -300, 1600, 1022],
  germany: [-450, -150, 1900, 1300],
  uk: [-600, -200, 2240, 1450],
};

/**
 * The part of a map that is fitted and centred on screen, in viewBox units: x, y,
 * width, height. Only needed where far-off islands pull the viewBox off balance;
 * what lies outside still shows. For the UK this centres the mainland, with
 * Shetland just inside the top edge and St Kilda left out to the west.
 */
export const MAP_FRAME: Record<string, [number, number, number, number]> = {
  uk: [240, 35, 530, 1020],
};
