import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7 } from './shared.ts';

// Lower 101–118, upper 201–233. Stage at the end closest to 107–112; 109 is behind or beside it; 221 row A is behind it.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const spectrum: Venue = {
  id: 'spectrum-center', name: "Spectrum Center", city: "Charlotte", state: 'NC', ceiling: 140,
  seatColors: [0x1d1160, 0x17104d, 0x788c],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 96, rz0: 104, rz1: 154, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 18, first: 101, centerNum: 109.5 },
    upper: { key: 'upper', name: '200 Level', rx0: 112, rx1: 152, rz0: 170, rz1: 210, n: 2.8, rows: 22, y0: 56, rise: 2.4, count: 33, first: 201, centerNum: 217 },
  },
  setups: {
    end: endSetup(["109", "110", "216", "217", "218"], floor7(),
      "End stage: the stage sits at the 107–112 end, so 109, 110 and 216–218 are closed. 229–230 are better than 206 and 228 on the 200 Level."),
    basketball: basketballSetup("Basketball (Hornets): every section is open. 109–110 are small baseline sections with no seats directly behind the hoop; 201 and 233 are the largest upper sections."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '233', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '114', row: 12 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '209', row: 4 }],
  },
  modelNotes: "The 200 Level stage end (around 217) is inferred from section 221 and the baseline sections 215–219. Founders suites, theater boxes and the super suite are not modeled.",
  sources: [
    { label: "RateYourSeats: Spectrum Center sections", url: 'https://www.rateyourseats.com/spectrum-center/seating/sections' },
    { label: "RateYourSeats: Floor seats (stage near 107–112)", url: 'https://rateyourseats.com/mobile/spectrum-center/seating/floor-seats' },
    { label: "RateYourSeats: Section 211 (221 behind the stage)", url: 'https://rateyourseats.com/spectrum-center/seating/sections/211' },
  ],
  events: [
    { id: 'spc-1125', date: '2026-11-25', time: '7:00 PM', title: "Hornets vs. Bulls (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'spc-1127', date: '2026-11-27', time: '7:00 PM', title: "North Carolina vs. West Virginia (Dick Vitale Invitational)", type: 'NCAA', setup: 'basketball', confirmed: false },
    { id: 'spc-1128', date: '2026-11-28', time: '6:00 PM', title: "Hornets vs. Nets", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'spc-1130', date: '2026-11-30', time: '7:00 PM', title: "Hornets vs. Wizards", type: 'NBA', setup: 'basketball', confirmed: false },
  ],
};
