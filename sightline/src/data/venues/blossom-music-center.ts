import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const blossomMusicCenter: Venue = {
  id: "blossom-music-center", name: "Blossom Music Center", city: "Cuyahoga Falls", state: "OH", ceiling: 100, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "10s", "rx0": 80, "rx1": 102, "rz0": 80, "rz1": 102, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 6, "first": 0, "centerNum": 4.0, "ids": ["12", "13", "14", "lx1", "lx2", "lx3"]},
    middle: {"key": "middle", "name": "20s", "rx0": 106, "rx1": 121, "rz0": 106, "rz1": 121, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["22", "23", "24", "25", "26", "mex1", "mex2", "mex3", "mex4", "mex5"]},
    middle2: {"key": "middle", "name": "30s", "rx0": 125, "rx1": 140, "rz0": 125, "rz1": 140, "n": 2, "rows": 12, "y0": 48.6, "rise": 1.2, "count": 14, "first": 0, "centerNum": 10.0, "ids": ["32", "33", "34", "35", "36", "37", "38", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 64.8, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "mex1", "mex2", "mex3", "mex4", "mex5", "m2x1", "m2x2", "m2x3", "m2x4", "m2x5", "m2x6", "m2x7", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "13", "row": 10}, {"L": "C", "sec": "12", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. The 40s (44–46), the Blue Moon, Nitro and Tree decks and VIP boxes are not modeled; the model has room for three seated tiers plus the lawn.",
  sources: [
    { label: "RateYourSeats: Blossom Music Center sections", url: "https://www.rateyourseats.com/blossom-music-center/seating/sections" },
  ],
  events: [],
};
