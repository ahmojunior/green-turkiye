import { Wind, Droplets, Waves, Droplet, Sprout, Trash2, Bird, Zap, Map, Flame, Landmark, Volume2, Lightbulb, AlertCircle, type LucideIcon } from 'lucide-react';
import type { GameEvent, PollutionTag } from '../types';

// What a crisis is about, at a glance. Colours stay clear of the severity scale.
export const TOPIC: Record<PollutionTag, { Icon: LucideIcon; color: string }> = {
  air: { Icon: Wind, color: '#6FA8C9' },
  water: { Icon: Droplets, color: '#3E9BD6' },
  marine: { Icon: Waves, color: '#1FA3A8' },
  groundwater: { Icon: Droplet, color: '#4C7FD0' },
  soil: { Icon: Sprout, color: '#A9824C' },
  waste: { Icon: Trash2, color: '#8E8A7C' },
  biodiversity: { Icon: Bird, color: '#4DAA63' },
  energy: { Icon: Zap, color: '#D9A72B' },
  landuse: { Icon: Map, color: '#B58A5A' },
  hazard: { Icon: Flame, color: '#D8653A' },
  heritage: { Icon: Landmark, color: '#B79A6B' },
  noise: { Icon: Volume2, color: '#8C7BC4' },
  light: { Icon: Lightbulb, color: '#D9B84A' },
};
const FALLBACK = { Icon: AlertCircle, color: '#8AA0A6' };

export const topicOf = (event: GameEvent | undefined) => {
  const tag = event?.tags?.pollution[0];
  return { tag, ...(tag ? TOPIC[tag] : FALLBACK) };
};
