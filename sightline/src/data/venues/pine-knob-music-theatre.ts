import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const pineKnobMusicTheatre: Venue = {
  id: "pine-knob-music-theatre", name: "Pine Knob Music Theatre", city: "Clarkston", state: "MI", ceiling: 83, openAir: true,
  seatColors: [3817290, 3159101, 5208634],
  levels: {
    lower: {"key": "lower", "name": "Front (blocks 1–5)", "rx0": 80, "rx1": 110, "rz0": 80, "rz1": 110, "n": 2, "rows": 20, "y0": 3.0, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Left 2–5", "Left Center 2–5", "Center 1–5", "Right Center 2–5", "Right 2–5", "lx1", "lx2", "lx3", "lx4", "lx5"]},
    middle: {"key": "middle", "name": "Rear (blocks 6–11)", "rx0": 114, "rx1": 140, "rz0": 114, "rz1": 140, "n": 2, "rows": 15, "y0": 28.8, "rise": 1.2, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Left 6–10", "Left Center 6–10", "Center 6–10", "Right Center 6–10", "Right 6–11", "mex1", "mex2", "mex3", "mex4", "mex5"]},
    upper: {"key": "upper", "name": "Lawn (general admission)", "rx0": 144, "rx1": 200, "rz0": 144, "rz1": 200, "n": 2, "rows": 30, "y0": 48.6, "rise": 0.8, "count": 10, "first": 0, "centerNum": 7.0, "ids": ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"]},
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "mex1", "mex2", "mex3", "mex4", "mex5", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: every tier faces the stage."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 5}, {"L": "B", "sec": "Center 1–5", "row": 10}, {"L": "C", "sec": "Left 2–5", "row": 8}, {"L": "D", "sec": "Lawn 3", "row": 6}],
  },
  modelNotes: "Seating tiers and section names follow the venue's published section list. Row counts, tier depths and the fan angle are estimates (the list gives no rows), and sections within a tier are drawn left to right in numeric order. The lawn is general admission; Lawn 1–5 are spots across it for comparing views, not ticketed sections. Pine Knob sells Left, Left Center, Center, Right Center and Right areas split into numbered blocks front to back (Center 1–10); the model groups the blocks into a front and a rear tier.",
  sources: [
    { label: "RateYourSeats: Pine Knob Music Theatre sections", url: "https://www.rateyourseats.com/pine-knob-music-theatre/seating/sections" },
  ],
  events: [],
};
