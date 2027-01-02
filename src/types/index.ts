import type { GameAction } from '../reducers/gameReducer';
import { Difficulty, TaxRate } from './enums';
import type { QuestState } from './quest';

export type LocalizedText = { tr: string; en: string; de: string };

export interface RegionModifiers {
  budgetMultiplier?: number;           // scales daily tax income
  happinessDecayMultiplier?: number;   // scales daily happiness decay
  cleanlinessDecayMultiplier?: number; // scales daily cleanliness decay
  eventFrequencyMultiplier?: number;   // scales crisis-node spawn chance
}

export interface Region {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  difficulty: Difficulty;
  // Crisis nodes and project sites are placed from the province geometry of the
  // region (see utils/geometry.ts), not from coordinates stored here.
  modifiers?: RegionModifiers;
  /** No sea: Kara Holding goes after the forest here, not the coast. */
  inland?: boolean;
}

export interface ProvincePath {
  name: string;
  region: string;
  d: string;
}

export interface Country {
  id: string;
  name: LocalizedText;
  icon: string; // filename under public/, e.g. 'tr-icon.png'
  viewBoxWidth: number;
  viewBoxHeight: number;
  provincePaths: ProvincePath[];
  regions: Region[];
}

/**
 * What a crisis is about. One scalar "cleanliness" bar cannot teach that burning
 * waste moves a problem from the soil to the air, so every event says which
 * medium it belongs to. The bars stay as they are for now; these tags are what
 * a multi-medium model, the map layers and the codex will all read later.
 */
export type PollutionTag =
  | 'air'
  | 'water'          // rivers, lakes, drinking water
  | 'marine'
  | 'groundwater'    // quantity as well as quality
  | 'soil'
  | 'waste'
  | 'biodiversity'
  | 'energy'
  | 'landuse'
  | 'hazard'         // floods, earthquakes, fire, frost
  | 'heritage'
  | 'noise'
  | 'light';

/**
 * Where a crisis happens. Province names must match the map data exactly, which
 * the event validator checks: this is what lets a node spawn on the province the
 * text is actually about instead of anywhere in the region.
 */
export interface EventLocation {
  provinces: string[];
  basin?: string;      // river basin or sea area, where the event is about one
  nationwide?: boolean; // policy events that belong to no single province
}

export interface EventTags {
  pollution: PollutionTag[];
  /** Named mechanisms (eutrophication, rebound-effect, ...) — codex hooks. */
  mechanisms?: string[];
}

/**
 * Where a figure or a claim in an event comes from. Every number shown to a
 * student has to be traceable, so an event that carries a claim carries its
 * source with it. Anything that cannot be sourced does not ship.
 */
export interface SourceRef {
  label: string;
  url: string;
  status: 'verified' | 'partly-verified';
}

/**
 * The "Ne oldu?" (What happened?) card shown after a decision: what followed,
 * and the causal chain that produced it. Feedback that only moves a number
 * verifies the answer without ever explaining it.
 */
export interface ChoiceOutcome {
  what: LocalizedText;
  why: LocalizedText;
}

export interface GameEvent {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  regionId?: string;
  /** Only drawn in these seasons (0 spring .. 3 winter, see getSeason); all year when absent. */
  seasons?: number[];
  location?: EventLocation;
  tags?: EventTags;
  sources?: SourceRef[];
  // --- Consequences: a crisis with one of these four is only drawn because of
  // what the player did earlier. It is drawn before anything else, comes once per
  // run, and its card names the cause (see utils/consequences.ts).
  /** Only drawn once Kara Holding has grown to this tier (its own crises). */
  requiresHolding?: number;
  /** Only drawn once the Green Co-op has grown to this tier: what clean choices bring. */
  requiresCoop?: number;
  /**
   * A sequel: only drawn after the player decided `eventId` (with one of
   * `choices`, any choice when absent) at least `afterDays` days ago.
   */
  follows?: { eventId: string; choices?: number[]; afterDays?: number };
  /** Only drawn once this project has been open for at least `afterDays` days. */
  followsProject?: { projectId: string; afterDays?: number };
  /** The project that takes care of this for good; once it stands, the crisis stays away. */
  solvedBy?: string;
  /** true: only in regions with a coast, false: only in inland ones. */
  coast?: boolean;
  choices: EventChoice[];
}

export interface Effects {
  budget?: number;
  happiness?: number;
  cleanliness?: number;
}

/**
 * A consequence that lands days after the decision. Pollution is a stock, not
 * a flow: an aquifer keeps falling, mucilage comes back the next summer, waste
 * sent abroad becomes someone else's court case. Applying everything at the
 * moment of the click taught the opposite — that any damage can be bought back
 * immediately.
 */
export interface DelayedEffect {
  inDays: number;
  effects: Effects;
  message: LocalizedText;
}

export interface EventChoice {
  text: LocalizedText;
  /** The player takes money to look away. Feeds the bribe story (Faz 4). */
  bribe?: boolean;
  /** false: brings money in and costs nature something, but as a fine or under strict terms (see isDirtyDeal). */
  dirty?: false;
  effects: Effects;
  outcome?: ChoiceOutcome;
  delayed?: DelayedEffect[];
}

export interface Project {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  regionId?: string; // Only offered in this region; shared by every region when absent
  cost: number;
  duration: number;
  prerequisites?: string[]; // Project IDs
  effects: {
    // One-time bonuses applied when the project finishes
    happiness?: number;
    cleanliness?: number;
    // Passive income applied every day while the project stays completed
    budgetPerTurn?: number;
    happinessPerTurn?: number;
    cleanlinessPerTurn?: number;
  };
}

export interface ActiveProject extends Project {
  daysRemaining: number;
}

export { TaxRate };

export interface EventNode {
  id: string;
  eventId: string;
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
  spawnDay: number; // Game day it appeared — drives severity/escalation
}

/** A consequence booked for a later day, with the line its letter underlines. */
export interface ScheduledEffect {
  dueDay: number;
  // The decision that booked it, so the game can say "this was day N's
  // choice" and prove it from the log.
  causeDay: number;
  eventId: string;
  choiceIndex: number;
  effects: Effects;
  message?: LocalizedText;
  /** Money a clean choice saves later; it comes back without a letter. */
  payback?: boolean;
}

/** Goal completions and delayed consequences share one notification queue. */
export interface Toast {
  text: LocalizedText;
  kind: 'quest';
}

/** A decision the player made, in order. Debrief cards are built only from this. */
export interface Decision {
  day: number;
  eventId: string;
  choiceIndex: number;
  dirty: boolean;
}

export type LetterKind = 'delayed' | 'dirty' | 'cleanGood' | 'cleanBad' | 'happyBad' | 'project';

/**
 * A citizen's letter. State holds only facts; the text is built from
 * data/story.ts at render time, in the player's language.
 */
export interface Letter {
  id: string;
  day: number;
  kind: LetterKind;
  characterId: string;
  read: boolean;
  // For letters about a past decision: which one, and (delayed) what it cost.
  eventId?: string;
  causeDay?: number;
  message?: LocalizedText;
  effects?: Effects;
  projectId?: string; // a regional project that just opened
}

export interface NewsItem {
  day: number;
  key: string;                        // headline id in data/story.ts
  params?: Record<string, string | number>;
}

export type StatKey = 'budget' | 'happiness' | 'cleanliness';

export interface GameState {
  countryId: string | null;
  regionId: string | null;
  budget: number;
  happiness: number;
  cleanliness: number;
  taxRate: TaxRate;
  activeProjects: ActiveProject[];
  completedProjectIds: string[];
  isPlaying: boolean;
  isGameOver: boolean;
  isVictory: boolean;
  day: number;
  activeNodes: EventNode[];
  activeEvent: GameEvent | null;
  // Set while the explainer for the choice just taken is still on screen.
  // The event stays active meanwhile, which keeps the day from being ended.
  pendingOutcome: { eventId: string; choiceIndex: number } | null;
  eventsSolved: number;        // crisis events resolved this run (for goals)
  sustainDays: number;         // consecutive days both stats held above the win threshold
  quests: QuestState[];        // active goals
  toasts: Toast[];             // notifications waiting to be shown, oldest first
  scheduled: ScheduledEffect[]; // consequences booked by earlier decisions
  rngSeed: number;             // seeded RNG state: same seed + same inputs = same run
  // Every player action that changed state, in order. Replaying it from
  // INITIAL_STATE rebuilds this exact state (see scripts/replay-test.ts).
  actionLog: GameAction[];
  usedEventIds: string[];      // every event drawn this run, in order; once nothing new is left, the one drawn longest ago returns
  decisions: Decision[];
  holdingTier: number;         // Kara Holding, 0..5: one step per dirty deal
  coopTier: number;            // Green co-op, 0..5: one step per two clean choices
  cleanChoices: number;
  letters: Letter[];
  news: NewsItem[];
  // First stat to fall below the critical line, for the debrief diagnosis.
  firstCritical: { stat: StatKey; day: number } | null;
  // How the day that just ended moved each stat (for the end-of-day screen).
  // erupted: crises that blew up overnight because they were left too long.
  // eruptTomorrow: crises still on the map that blow up at the end of the
  // coming day unless they are opened.
  dayReport: { day: number; budget: number; happiness: number; cleanliness: number; erupted: number; eruptTomorrow: number } | null;
}
