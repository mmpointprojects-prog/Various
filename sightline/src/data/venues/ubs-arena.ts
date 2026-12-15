import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// 100 Level 101–121 (113–116 are the Dime Club; rows 1–25), 300 Level 301–326 and 329. 109 faces the stage head-on, so the stage sits at the 118–121 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const ubsArena: Venue = {
  id: 'ubs-arena', name: "UBS Arena", city: "Elmont", state: 'NY', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 96, rz0: 104, rz1: 154, n: 3.2, rows: 25, y0: 4, rise: 1.4, count: 21, first: 101, centerNum: 119.5 },
    upper: { key: 'upper', name: "300 Level", rx0: 112, rx1: 152, rz0: 170, rz1: 210, n: 2.8, rows: 18, y0: 54.6, rise: 2.4, count: 27, first: 0, centerNum: 25.5, ids: ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "329"] },
  },
  setups: {
    end: endSetup(["119", "120", "301", "325", "326", "329"], floor9(14),
      "End stage: the stage sits at the 118–121 end, so 118–121, 325, 326, 329 and 301 are closed. 109 faces the stage head-on."),
    hockey: hockeySetup("Hockey (Islanders): the rink fills the floor. 104, 114, 115, 306 and 321 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '109', row: 10 }, { L: 'C', sec: '104', row: 8 }, { L: 'D', sec: '313', row: 4 }],
    hockey: [{ L: 'A', sec: '104', row: 3 }, { L: 'B', sec: '104', row: 12 }, { L: 'C', sec: '109', row: 8 }, { L: 'D', sec: '320', row: 4 }],
  },
  modelNotes: "The 200 Level (201A–231 with A/B splits), Hyundai Club, lounges and suites are not modeled. The 300 Level stage end is aligned by angle (estimate).",
  sources: [
    { label: "RateYourSeats: UBS Arena sections", url: 'https://www.rateyourseats.com/ubs-arena/seating/sections' },
    { label: "RateYourSeats: Section 109 (head-on)", url: 'https://www.rateyourseats.com/ubs-arena/seating/sections/109' },
  ],
  events: [],
};
