import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–120, upper 301–333. 101 and 120 face the stage head-on; 109 is behind or beside it; the 300 Level Fan Zone (314–322) sits behind the stage.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const bridgestone: Venue = {
  id: 'bridgestone-arena', name: "Bridgestone Arena", city: "Nashville", state: 'TN', ceiling: 140,
  seatColors: [0x41e42, 0x3183a, 0xffb81c],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 20, first: 101, centerNum: 110.5 },
    upper: { key: 'upper', name: '300 Level', rx0: 114, rx1: 154, rz0: 172, rz1: 212, n: 2.8, rows: 18, y0: 56, rise: 2.4, count: 33, first: 301, centerNum: 317.5 },
  },
  setups: {
    end: endSetup(["109", "110", "111", "112", "315", "316", "317", "318", "319"], floor9(14),
      "End stage: the stage sits at the 109–112 end, so 109–112 and 315–319 are closed (the Fan Zone 314–322 is behind the stage). 106 and 115 are the safest lower side seats; 311 and 324 the best upper side seats."),
    hockey: hockeySetup("Hockey (Predators): the rink fills the floor. The Predators shoot twice toward 109. 309–312 sit opposite the benches."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '114', row: 8 }, { L: 'D', sec: '301', row: 4 }],
    hockey: [{ L: 'A', sec: '115', row: 3 }, { L: 'B', sec: '115', row: 12 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '309', row: 4 }],
  },
  modelNotes: "The Club Level (201–224) is not modeled: it does not wrap the full arena. Lower side sections have double-lettered front rows (AA–MM) then A–P; the model uses 26 rows. Suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Bridgestone Arena sections", url: 'https://www.rateyourseats.com/bridgestone-arena/seating/sections' },
    { label: "RateYourSeats: Section 101 (head-on)", url: 'https://rateyourseats.com/bridgestone-arena/seating/sections/101' },
    { label: "RateYourSeats: Section 314 (Fan Zone behind stage)", url: 'https://www.rateyourseats.com/bridgestone-arena/seating/sections/314' },
  ],
  events: [
    { id: 'ba-1127', date: '2026-11-27', time: '12:00 PM', title: "Predators vs. Mammoth", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ba-1130', date: '2026-11-30', time: '12:00 PM', title: "Predators vs. Senators", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ba-1202', date: '2026-12-02', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'ba-1203', date: '2026-12-03', time: '7:00 PM', title: "Predators vs. Blackhawks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ba-1204', date: '2026-12-04', time: '8:00 PM', title: "Los Tigres del Norte", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'ba-1205', date: '2026-12-05', time: '1:00 PM', title: "Predators vs. Blue Jackets", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ba-1209', date: '2026-12-09', time: '7:00 PM', title: "Pentatonix", type: 'Concert', setup: 'end', confirmed: false },
  ],
};
