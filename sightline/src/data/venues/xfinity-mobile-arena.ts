import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Formerly Wells Fargo Center. Lower 101–124 (rows 1–26), upper 201–224. 107 faces the stage head-on, so the stage sits at the 118–120 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const xfinityMobile: Venue = {
  id: 'xfinity-mobile-arena', name: "Xfinity Mobile Arena", city: "Philadelphia", state: 'PA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 119 },
    upper: { key: 'upper', name: "200 Level", rx0: 114, rx1: 149, rz0: 172, rz1: 207, n: 2.8, rows: 16, y0: 56.0, rise: 2.4, count: 24, first: 201, centerNum: 219 },
  },
  setups: {
    end: endSetup(["118", "119", "120", "218", "219", "220"], floor9(14),
      "End stage: the stage sits at the 118–120 end, so 118–120 and 218–220 are closed. 107 faces the stage head-on."),
    basketball: basketballSetup("Basketball (76ers): every section is open. 101, 113, 201 and 213 are midcourt."),
    hockey: hockeySetup("Hockey (Flyers): the rink fills the floor. 101, 113, 201 and 213 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '107', row: 10 }, { L: 'C', sec: '124', row: 8 }, { L: 'D', sec: '207', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '107', row: 8 }, { L: 'D', sec: '213', row: 4 }],
    hockey: [{ L: 'A', sec: '101', row: 3 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '107', row: 8 }, { L: 'D', sec: '213', row: 4 }],
  },
  modelNotes: "The Club Level (Clubs 1–4, 10–16, 22–24), Centennial VIP, A-suffix 200 sections, lofts and suites are not modeled. Upper rows are an estimate.",
  sources: [
    { label: "RateYourSeats: Wells Fargo Center sections", url: 'https://www.rateyourseats.com/wells-fargo-center/seating/sections' },
    { label: "RateYourSeats: Section 107 (head-on)", url: 'https://www.rateyourseats.com/wells-fargo-center/seating/sections/107' },
  ],
  events: [],
};
