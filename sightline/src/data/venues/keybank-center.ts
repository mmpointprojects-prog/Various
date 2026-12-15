import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 100–123 (rows 1–30), Club 200–226, upper 300–327. 111 is behind or beside the stage for most concerts.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const keybank: Venue = {
  id: 'keybank-center', name: "KeyBank Center", city: "Buffalo", state: 'NY', ceiling: 160,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 102, rz0: 104, rz1: 160, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 24, first: 100, centerNum: 111 },
    middle: { key: 'middle', name: "200 Level Club", rx0: 106, rx1: 120, rz0: 164, rz1: 178, n: 3.0, rows: 8, y0: 53.8, rise: 2.0, count: 27, first: 200, centerNum: 213 },
    upper: { key: 'upper', name: "300 Level", rx0: 126, rx1: 166, rz0: 184, rz1: 224, n: 2.8, rows: 18, y0: 81.8, rise: 2.4, count: 28, first: 300, centerNum: 313 },
  },
  setups: {
    end: endSetup(["110", "111", "112", "212", "213", "214", "312", "313", "314"], floor9(14),
      "End stage: the stage sits at the 111 end, so 110–112, 211–215 and 311–315 are closed. 123 and 100 face the stage head-on."),
    hockey: hockeySetup("Hockey (Sabres): the rink fills the floor. 105, 117, 207, 218, 306 and 320 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '123', row: 10 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '327', row: 4 }],
    hockey: [{ L: 'A', sec: '117', row: 3 }, { L: 'B', sec: '117', row: 12 }, { L: 'C', sec: '123', row: 8 }, { L: 'D', sec: '306', row: 4 }],
  },
  modelNotes: "Club and upper stage ends are aligned by angle (estimates). Harbor Club boxes and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: KeyBank Center sections", url: 'https://www.rateyourseats.com/keybank-center/seating/sections' },
    { label: "RateYourSeats: Section 111 (behind/side stage)", url: 'https://www.rateyourseats.com/keybank-center/seating/sections/111' },
  ],
  events: [],
};
