import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 1–22 (rows AA–DD, A–J, 1–24), upper 101–134. Section 13 is behind or beside the stage for most concerts.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const prudential: Venue = {
  id: 'prudential-center', name: "Prudential Center", city: "Newark", state: 'NJ', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (1–22)", rx0: 46, rx1: 106, rz0: 104, rz1: 164, n: 3.2, rows: 30, y0: 4, rise: 1.4, count: 22, first: 1, centerNum: 13.5 },
    upper: { key: 'upper', name: "Upper Level (101–134)", rx0: 122, rx1: 162, rz0: 180, rz1: 220, n: 2.8, rows: 18, y0: 61.6, rise: 2.4, count: 34, first: 101, centerNum: 120 },
  },
  setups: {
    end: endSetup(["12", "13", "14", "15", "118", "119", "120", "121", "122"], floor9(14),
      "End stage: the stage sits at the 13–14 end, so 12–15 and 118–122 are closed. Sections 2–3 face the stage head-on."),
    hockey: hockeySetup("Hockey (Devils): the rink fills the floor. 8, 19, 212 and 229 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '3', row: 10 }, { L: 'C', sec: '19', row: 8 }, { L: 'D', sec: '103', row: 4 }],
    hockey: [{ L: 'A', sec: '19', row: 3 }, { L: 'B', sec: '19', row: 12 }, { L: 'C', sec: '3', row: 8 }, { L: 'D', sec: '112', row: 4 }],
  },
  modelNotes: "Lower rows (38 labels) are modeled as 30. The partial 200s (208–216, 225–233), Restaurant Ledge, lofts and suites are not modeled. The upper stage end is aligned by angle (estimate).",
  sources: [
    { label: "RateYourSeats: Prudential Center sections", url: 'https://www.rateyourseats.com/prudential-center/seating/sections' },
    { label: "RateYourSeats: Section 13 (behind/side stage)", url: 'https://www.rateyourseats.com/prudential-center/seating/sections/13' },
  ],
  events: [],
};
