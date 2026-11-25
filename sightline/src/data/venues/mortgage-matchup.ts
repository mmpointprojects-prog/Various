import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower 101–124, upper 201–232 (formerly Footprint Center). Stage in front of 119–121; 211 faces it head-on; 225 and 228 are behind or beside it.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const mortgageMatchup: Venue = {
  id: 'mortgage-matchup-center', name: "Mortgage Matchup Center", city: "Phoenix", state: 'AZ', ceiling: 140,
  seatColors: [0x1d1160, 0x17104d, 0xe56020],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 120 },
    upper: { key: 'upper', name: '200 Level', rx0: 114, rx1: 154, rz0: 172, rz1: 212, n: 2.8, rows: 18, y0: 56, rise: 2.4, count: 32, first: 201, centerNum: 227 },
  },
  setups: {
    end: endSetup(["119", "120", "121", "226", "227", "228"], floor9(14),
      "End stage: the stage sits in front of 119–121, so 119–121 and 226–228 are closed. 211 faces the stage head-on; 225 is behind or beside it."),
    basketball: basketballSetup("Basketball (Suns): every section is open. 102 and 114 are center court. 209, 213, 225 and 229 are the smaller upper sections behind the baskets."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '108', row: 10 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '211', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '102', row: 12 }, { L: 'C', sec: '108', row: 8 }, { L: 'D', sec: '219', row: 4 }],
  },
  modelNotes: "Block Level, Lexus Club, North Lounge, courtside and theater boxes are not modeled. Lower rows (up to about 30) are modeled as 28; upper as 18.",
  sources: [
    { label: "RateYourSeats: Mortgage Matchup Center sections", url: 'https://www.rateyourseats.com/footprint-center/seating/sections' },
    { label: "RateYourSeats: Floor seats (stage in front of 119–121)", url: 'https://www.rateyourseats.com/sections/us-airways-center-concert/A' },
    { label: "RateYourSeats: Section 225 (behind/side stage)", url: 'https://www.rateyourseats.com/mortgage-matchup-center/seating/sections/225' },
  ],
  events: [
    { id: 'mmc-1127', date: '2026-11-27', time: '7:00 PM', title: "Suns vs. Mavericks (NBA Cup)", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'mmc-1130', date: '2026-11-30', time: '7:00 PM', title: "The Neighbourhood", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'mmc-1201', date: '2026-12-01', time: '7:00 PM', title: "Suns vs. Clippers", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'mmc-1202', date: '2026-12-02', time: '7:00 PM', title: "Suns vs. Kings", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'mmc-1206-3', date: '2026-12-06', time: '3:00 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'mmc-1206-7', date: '2026-12-06', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'mmc-1212', date: '2026-12-12', time: '7:00 PM', title: "Suns vs. Timberwolves", type: 'NBA', setup: 'basketball', confirmed: false },
    { id: 'mmc-1214', date: '2026-12-14', time: '7:00 PM', title: "Suns vs. Hawks", type: 'NBA', setup: 'basketball', confirmed: false },
  ],
};
