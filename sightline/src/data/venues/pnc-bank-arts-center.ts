import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const pncBankArtsCenter: Venue = {
  id: "pnc-bank-arts-center", name: "PNC Bank Arts Center", city: "Holmdel", state: "NJ", ceiling: 100, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "Orchestra (100s and 200s)", "rx0": 80, "rx1": 102, "rz0": 80, "rz1": 102, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 12, "first": 0, "centerNum": 8.5, "ids": ["201", "101", "102", "103", "104", "204", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6"]},
    middle: {"key": "middle", "name": "300s", "rx0": 106, "rx1": 121, "rz0": 106, "rz1": 121, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 8, "first": 0, "centerNum": 5.5, "ids": ["301", "302", "303", "304", "mex1", "mex2", "mex3", "mex4"]},
    middle2: {"key": "middle", "name": "400s", "rx0": 125, "rx1": 140, "rz0": 125, "rz1": 140, "n": 2, "rows": 12, "y0": 48.6, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["401", "402", "403", "404", "405", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 64.8, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "mex1", "mex2", "mex3", "mex4", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "103", "row": 10}, {"L": "C", "sec": "201", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. 200s (201 and 204) are drawn at the ends of the front tier and the boxes (102, 103, 202, 203) are not modeled; the NJ Lottery and Citi Pavilion decks are not modeled.",
  sources: [
    { label: "RateYourSeats: PNC Bank Arts Center sections", url: "https://www.rateyourseats.com/pnc-bank-arts-center/seating/sections" },
  ],
  events: [],
};
