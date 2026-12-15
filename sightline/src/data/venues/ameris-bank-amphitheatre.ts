import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const amerisBankAmphitheatre: Venue = {
  id: "ameris-bank-amphitheatre", name: "Ameris Bank Amphitheatre", city: "Alpharetta", state: "GA", ceiling: 83, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "Sections 1–3", "rx0": 80, "rx1": 110, "rz0": 80, "rz1": 110, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 6, "first": 0, "centerNum": 4.0, "ids": ["1", "2", "3", "lx1", "lx2", "lx3"]},
    middle: {"key": "middle", "name": "100s", "rx0": 114, "rx1": 140, "rz0": 114, "rz1": 140, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["101", "102", "103", "104", "105", "mex1", "mex2", "mex3", "mex4", "mex5"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 48.6, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "mex1", "mex2", "mex3", "mex4", "mex5", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage. The front floor is the GA pit."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "2", "row": 10}, {"L": "C", "sec": "1", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. The front floor is the GA pit. Boxes 201–228 and VIP Box Seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Ameris Bank Amphitheatre sections", url: "https://www.rateyourseats.com/ameris-bank-amphitheatre/seating/sections" },
  ],
  events: [],
};
