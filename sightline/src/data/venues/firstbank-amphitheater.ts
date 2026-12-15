import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const firstbankAmphitheater: Venue = {
  id: "firstbank-amphitheater", name: "FirstBank Amphitheater", city: "Franklin", state: "TN", ceiling: 80, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "100s", "rx0": 80, "rx1": 127, "rz0": 80, "rz1": 127, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 6, "first": 0, "centerNum": 4.0, "ids": ["101", "102", "103", "lx1", "lx2", "lx3"]},
    middle: {"key": "middle", "name": "200s", "rx0": 131, "rx1": 165, "rz0": 131, "rz1": 165, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["201", "202", "203", "204", "205", "mex1", "mex2", "mex3", "mex4", "mex5"]},
    upper: {"key": "upper", "name": "300s", "rx0": 169, "rx1": 200, "rz0": 169, "rz1": 200, "n": 2, "rows": 12, "y0": 48.6, "rise": 1.2, "count": 14, "first": 0, "centerNum": 10.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "mex1", "mex2", "mex3", "mex4", "mex5", "ux1", "ux2", "ux3", "ux4", "ux5", "ux6", "ux7"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "102", "row": 10}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "304", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. No lawn is listed.",
  sources: [
    { label: "RateYourSeats: FirstBank Amphitheater sections", url: "https://www.rateyourseats.com/firstbank-amphitheater/seating/sections" },
  ],
  events: [],
};
