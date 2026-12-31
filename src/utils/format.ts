import type { Lang } from '../contexts/language-context';

const BILLION: Record<Lang, string> = { tr: ' Mr', en: 'B', de: ' Mrd' };

// Budget values are stored in millions. Below 1000M, show as "980M"; at 1000M and
// above, switch to billions with up to one decimal: "1.4B", in Turkish "1,4 Mr"
// ("B" would read as "bin", a thousand).
export function formatBudget(valueInMillions: number, lang: Lang): string {
  const rounded = Math.round(valueInMillions);
  if (Math.abs(rounded) < 1000) {
    return `${rounded}M`;
  }
  return (rounded / 1000).toLocaleString(lang, { maximumFractionDigits: 1 }) + BILLION[lang];
}
