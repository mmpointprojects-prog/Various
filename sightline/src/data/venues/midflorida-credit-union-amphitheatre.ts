import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const midfloridaCreditUnionAmphitheatre: Venue = {
  id: "midflorida-credit-union-amphitheatre", name: "MIDFLORIDA Credit Union Amphitheatre", city: "Tampa", state: "FL", ceiling: 80, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "Pavilion (1–17)", "rx0": 80, "rx1": 140, "rz0": 80, "rz1": 140, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 34, "first": 0, "centerNum": 25.0, "ids": ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 34, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "lx12", "lx13", "lx14", "lx15", "lx16", "lx17", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "9", "row": 10}, {"L": "C", "sec": "1", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. Sections 1–17 are drawn as one pavilion tier because the public chart does not say which sit in front. Reserved Lawn, VIP Box Seats and Tables are not modeled separately.",
  sources: [
    { label: "RateYourSeats: MIDFLORIDA Credit Union Amphitheatre sections", url: "https://www.rateyourseats.com/midflorida-credit-union-amphitheatre/seating/sections" },
  ],
  events: [],
};
