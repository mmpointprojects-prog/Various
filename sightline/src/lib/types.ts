// Shared types for venues, setups, sections and seats.
// Units are feet. The stage end of every venue is north (-z); +x is east.

export type SetupId = 'end' | 'basketball' | 'hockey' | 'football' | 'soccer' | 'baseball';
export type Sport = 'basketball' | 'hockey' | 'football' | 'soccer' | 'baseball';
export type LevelKey = 'lower' | 'middle' | 'upper';
export type PickLetter = 'A' | 'B' | 'C' | 'D';

export interface Vec3 { x: number; y: number; z: number }

/** One seating ring (a level), drawn as a superellipse that widens row by row. */
export interface Level {
  key: LevelKey;
  name: string;            // "100 Level"
  rx0: number; rx1: number; // half-width at the front row and at the back row
  rz0: number; rz1: number; // half-length at the front row and at the back row
  n: number;               // superellipse exponent (2 = oval, higher = squarer)
  rows: number;
  y0: number;              // height of row 1's tread
  rise: number;            // height gained per row
  count: number;           // sections in the ring
  first: number;           // lowest section number
  centerNum: number;       // section number centered on the stage end (may be fractional)
  prefix?: string;         // section id prefix, e.g. 'C' for club sections C1–C35
  step?: number;           // numbering step between neighbouring sections (2 for 102, 104, …); default 1
  ids?: string[];          // explicit section ids in order around the ring, for irregular numbering. Then first = 0, step = 1,
                           // count = ids.length and centerNum is the (fractional) index of the section at the stage end.
}

/** Seating rings, inside out. `middle` is optional: a club level or second tier between lower and upper. */
/** Rings inside out. middle2 is a second mid tier (amphitheaters with four seated tiers); its key stays 'middle'. */
export interface Levels { lower: Level; middle?: Level; middle2?: Level; upper: Level }

export interface FloorSection {
  id: string;
  label: string;           // "Floor 3"
  short: string;           // "FL 3", shown on the map
  x0: number; x1: number; z0: number; z1: number;
  front: 'x0' | 'x1' | 'z0' | 'z1'; // which edge faces the stage or court
  rows: number;
  seated?: boolean;
  courtside?: boolean;
}

export interface Setup {
  id: SetupId;
  label: string;           // "End stage"
  sport?: Sport;
  closed: string[];        // section ids not sold in this setup
  target: Vec3;            // where the camera looks by default
  front?: Vec3;            // end stage: front-center of the stage
  floor: FloorSection[];
  note: string;
  priceScale?: number;     // 1 = NHL/NBA-level sample prices
  stageScale?: number;     // end stage: stage size relative to an arena stage (stadium stages are larger)
  range?: { near: number; far: number }; // distances (ft) that score 100 and 0 on the distance part of the score
  daylight?: boolean;      // day game in an open-air stadium: bright sky and sun
}

export interface VenueEvent {
  id: string;
  date: string;            // YYYY-MM-DD
  time: string;            // "7:00 PM" or ""
  title: string;
  type: string;            // "NBA", "NHL", "ECHL", "Concert", "Comedy"
  setup: SetupId;
  confirmed: boolean;      // false = only one public source lists it, or the date moved
  url?: string;            // ticket page (Ticketmaster events)
  source?: 'ticketmaster'; // where the event came from; absent = hand-made snapshot
}

export interface DefaultPick { L: PickLetter; sec: string; row: number }

export interface Venue {
  id: string;
  name: string;
  city: string;
  state: string;
  ceiling: number;         // roof height in an arena; rim height in an open-air stadium
  openAir?: boolean;       // no roof: sky, sun and no ceiling rig
  scheduleAsOf?: string;   // YYYY-MM-DD the bundled event list was taken; defaults to the site-wide snapshot date
  seatColors: number[];    // approximate seat colors, used by the enhanced view
  levels: Levels;
  setups: Partial<Record<SetupId, Setup>>;
  defaults: Partial<Record<SetupId, DefaultPick[]>>;
  events: VenueEvent[];
  modelNotes: string;      // what is estimated or missing in this model
  sources: { label: string; url: string }[];
}

export interface BowlSection {
  kind: LevelKey;
  id: string;
  level: Level;
  c: number;   // center angle in degrees (180 = stage end)
  a0: number;
  a1: number;
  blocked: boolean;
}
export interface FloorSectionInstance extends FloorSection { kind: 'floor'; blocked: false }
export type Section = BowlSection | FloorSectionInstance;

export interface Pick { L: PickLetter; sec: string; row: number; yaw: number; pitch: number }

export interface SeatMetrics {
  d: number;               // feet to the stage front (concerts) or center (sports)
  ang: number;             // degrees off the stage axis (concerts) or off the sideline (sports)
  view?: 'Sideline' | 'Corner' | 'End' | 'Behind home' | 'Infield' | 'Outfield';
  eye: number;             // eye height in feet
  score: number;           // 0-100 sightline score
  price: number;           // sample price in USD
  value: number;           // score per $100
  notes: string[];
  sport: boolean;
}
