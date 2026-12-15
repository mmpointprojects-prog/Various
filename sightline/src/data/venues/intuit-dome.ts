import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Main and Terrace sections run 1–32 around the bowl; The Wall (13–21) fills one end. Main 12 and 22 are concert side seats, so the stage is modeled in front of The Wall.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const intuitDome: Venue = {
  id: 'intuit-dome', name: "Intuit Dome", city: "Inglewood", state: 'CA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Main (1–32, The Wall W13–W21)", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 32, first: 0, centerNum: 16, ids: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "W13", "W14", "W15", "W16", "W17", "W18", "W19", "W20", "W21", "22", "23", "24", "25", "26", "27", "28", "29", "30", "31", "32"] },
    upper: { key: 'upper', name: "Terrace (T1–T32, Terrace Wall TW13–TW21)", rx0: 106, rx1: 146, rz0: 164, rz1: 204, n: 2.8, rows: 18, y0: 50.4, rise: 2.4, count: 32, first: 0, centerNum: 16, ids: ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12", "TW13", "TW14", "TW15", "TW16", "TW17", "TW18", "TW19", "TW20", "TW21", "T22", "T23", "T24", "T25", "T26", "T27", "T28", "T29", "T30", "T31", "T32"] },
  },
  setups: {
    end: endSetup(["W15", "W16", "W17", "W18", "W19", "TW15", "TW16", "TW17", "TW18", "TW19"], floor9(14),
      "End stage: the stage is modeled in front of The Wall, so W15–W19 and TW15–TW19 are closed. Main 12 and 22 are side seats; Main 1 and 32 face the stage head-on."),
    basketball: basketballSetup("Basketball (Clippers): every section is open. 9, 25, Terrace 9 and 25 are midcourt; The Wall (W13–W21) is the steep fan end behind one basket."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '1', row: 10 }, { L: 'C', sec: '24', row: 8 }, { L: 'D', sec: 'T1', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '25', row: 12 }, { L: 'C', sec: '1', row: 8 }, { L: 'D', sec: 'T9', row: 4 }],
  },
  modelNotes: "Asymmetric bowl: The Wall is a single steep tier (about 51 rows) that this ring model draws as normal lower and Terrace sections, so its height and steepness are not captured. The stage end is an estimate. Ids carry W (Wall), T (Terrace) and TW (Terrace Wall) prefixes. Club, bungalow suites, Halo suites and courtside are not modeled.",
  sources: [
    { label: "RateYourSeats: Intuit Dome sections", url: 'https://www.rateyourseats.com/intuit-dome/seating/sections' },
  ],
  events: [],
};
