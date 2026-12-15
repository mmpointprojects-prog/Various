import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–116 (rows AA–FF then A–O), upper 201–216. 103 and 110 are the best end-stage sections; 104 and 109 sit at extreme angles beside the stage.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const allstateArena: Venue = {
  id: 'allstate-arena', name: "Allstate Arena", city: "Rosemont", state: 'IL', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 88, rz0: 104, rz1: 146, n: 3.2, rows: 21, y0: 4, rise: 1.4, count: 16, first: 101, centerNum: 106.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 104, rx1: 144, rz0: 162, rz1: 202, n: 2.8, rows: 18, y0: 49.0, rise: 2.4, count: 16, first: 201, centerNum: 206.5 },
  },
  setups: {
    end: endSetup(["106", "107", "206", "207"], floor9(14),
      "End stage: the stage sits at the 105–108 end, so 105–108 and 205–208 are closed. 103 and 110 are the best lower side seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '115', row: 10 }, { L: 'C', sec: '111', row: 8 }, { L: 'D', sec: '215', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The upper stage end is aligned with the lower one (estimate). Floor-level 7–8, courtside and ringside are not modeled.",
  sources: [
    { label: "RateYourSeats: Allstate Arena sections", url: 'https://www.rateyourseats.com/allstate-arena/seating/sections' },
    { label: "RateYourSeats: Section 101 (side)", url: 'https://www.rateyourseats.com/allstate-arena/seating/sections/101' },
  ],
  events: [],
};
