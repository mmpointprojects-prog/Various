import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const cynthiaWoodsMitchellPavilion: Venue = {
  id: "cynthia-woods-mitchell-pavilion", name: "Cynthia Woods Mitchell Pavilion", city: "The Woodlands", state: "TX", ceiling: 80, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "100s", "rx0": 80, "rx1": 140, "rz0": 80, "rz1": 140, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 22, "first": 0, "centerNum": 16.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 34, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "lx6", "lx7", "lx8", "lx9", "lx10", "lx11", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage. The front floor is the GA pit."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "106", "row": 10}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. The front floor is the GA pit.",
  sources: [
    { label: "RateYourSeats: Cynthia Woods Mitchell Pavilion sections", url: "https://www.rateyourseats.com/cynthia-woods-mitchell-pavilion/seating/sections" },
  ],
  events: [],
};
