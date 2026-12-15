import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Loge 1–24 (shown as L1–L24) and Terrace 1–24 (T1–T24). Loge 1–3 and 11–13 are concert side seats, so the stage sits at the Loge 7 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const pechanga: Venue = {
  id: 'pechanga-arena', name: "Pechanga Arena", city: "San Diego", state: 'CA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Loge", rx0: 46, rx1: 74, rz0: 104, rz1: 132, n: 3.2, rows: 14, y0: 4, rise: 1.4, count: 24, first: 1, centerNum: 7, prefix: 'L' },
    upper: { key: 'upper', name: "Terrace", rx0: 90, rx1: 116, rz0: 148, rz1: 174, n: 2.8, rows: 12, y0: 39.2, rise: 2.4, count: 24, first: 1, centerNum: 7, prefix: 'T' },
  },
  setups: {
    end: endSetup(["L5", "L6", "L7", "L8", "L9", "T6", "T7", "T8"], floor9(14),
      "End stage: the stage sits at the Loge 7 end, so L5–L9 and T6–T8 are closed. Loge 1–3 and 11–13 are side seats; Loge 19 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: 'L19', row: 10 }, { L: 'C', sec: 'L12', row: 8 }, { L: 'D', sec: 'T19', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Section ids carry L (Loge) and T (Terrace) prefixes so the two rings stay distinct. A/B splits, the partial Lower Level, boxes and Club 3500 are not modeled. The stage end is inferred from the side sections.",
  sources: [
    { label: "RateYourSeats: Pechanga Arena sections", url: 'https://www.rateyourseats.com/pechanga-arena/seating/sections' },
  ],
  events: [],
};
