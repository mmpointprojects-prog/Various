import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7 } from './shared.ts';

// Lower 101–126, upper 401–434. 124 and 102 are behind or beside the stage for most concerts, so the stage end is centered on 126/101; 401 and 433 sit behind the basket at that end.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const toyota: Venue = {
  id: 'toyota-center', name: "Toyota Center", city: "Houston", state: 'TX', ceiling: 140,
  seatColors: [0xba0c2f, 0x9e0a28, 0x2b2b2b],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 100.5 },
    upper: { key: 'upper', name: '400 Level', rx0: 114, rx1: 152, rz0: 172, rz1: 210, n: 2.8, rows: 16, y0: 56, rise: 2.4, count: 34, first: 401, centerNum: 400.5 },
  },
  setups: {
    end: endSetup(["125", "126", "101", "102", "433", "434", "401", "402"], floor7(),
      "End stage: the stage sits at the 126/101 end, so 125, 126, 101, 102 and 433, 434, 401, 402 are closed. 124 and 102 are behind or beside the stage."),
    basketball: basketballSetup("Basketball (Rockets): every section is open. 107 and 120 and 409 and 426 are center court; 126 and 401 sit behind a basket."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '113', row: 10 }, { L: 'C', sec: '105', row: 8 }, { L: 'D', sec: '417', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '107', row: 12 }, { L: 'C', sec: '113', row: 8 }, { L: 'D', sec: '426', row: 4 }],
  },
  modelNotes: "The stage end is inferred from 102 and 124 both being behind or beside the stage. Courtside VIP sections, the Sire Supper Club and suites are not modeled. Lower rows (up to about 31) are modeled as 28; upper about 16.",
  sources: [
    { label: "RateYourSeats: Toyota Center sections", url: 'https://www.rateyourseats.com/toyota-center/seating/sections' },
    { label: "RateYourSeats: Section 124 (behind/side stage)", url: 'https://www.rateyourseats.com/toyota-center/seating/sections/124' },
    { label: "RateYourSeats: Section 102 (limited view for concerts)", url: 'https://rateyourseats.com/mobile/toyota-center/seating/sections/102' },
  ],
  events: [
    { id: 'tc-1125', date: '2026-11-25', time: '7:30 PM', title: "Rockets vs. Suns (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'tc-1128', date: '2026-11-28', time: '7:30 PM', title: "Rockets vs. 76ers", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'tc-1130', date: '2026-11-30', time: '6:30 PM', title: "Rockets vs. Lakers", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'tc-1201', date: '2026-12-01', time: '7:30 PM', title: "Rockets vs. Raptors", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'tc-1203', date: '2026-12-03', time: '7:00 PM', title: "For King and Country", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'tc-1211-3', date: '2026-12-11', time: '3:00 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'tc-1211-7', date: '2026-12-11', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
  ],
};
