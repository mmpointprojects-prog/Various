import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–126, Club 201–230, upper 301–338. 104–105 and 118–119 flank the stage; 210 and 307 are behind or beside it; upper sides are 301–307 and 321–327.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const lenovo: Venue = {
  id: 'lenovo-center', name: "Lenovo Center", city: "Raleigh", state: 'NC', ceiling: 140,
  seatColors: [0xcc0000, 0xa80000, 0x111111],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 111.5 },
    middle: { key: 'middle', name: 'Club Level (200)', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 8, y0: 42, rise: 2, count: 30, first: 201, centerNum: 211.5 },
    upper: { key: 'upper', name: '300 Level', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 14, y0: 64, rise: 2.4, count: 38, first: 301, centerNum: 314 },
  },
  setups: {
    end: endSetup(["110", "111", "112", "113", "210", "211", "212", "213", "312", "313", "314", "315"], floor9(14),
      "End stage: 110–113, 210–213 and 312–315 are closed. 104–105 and 118–119 are the best lower side seats; 205 and 219 the closest Club seats."),
    hockey: hockeySetup("Hockey (Hurricanes): the rink fills the floor. The first two rows behind the glass and the three center sections are the On Ice / Center Ice Premier seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '125', row: 10 }, { L: 'C', sec: '116', row: 8 }, { L: 'D', sec: '333', row: 4 }],
    hockey: [{ L: 'A', sec: '118', row: 3 }, { L: 'B', sec: '219', row: 2 }, { L: 'C', sec: '125', row: 8 }, { L: 'D', sec: '305', row: 4 }],
  },
  modelNotes: "Stage end inferred from the side sections (104–105, 118–119, 205/219, 301–307/321–327). Some RateYourSeats pages mention lower sections up to 130 from an older numbering; the current list is 101–126. No current event list was available on 2026-11-25.",
  sources: [
    { label: "RateYourSeats: Lenovo Center sections", url: 'https://www.rateyourseats.com/lenovo-center/seating/sections' },
    { label: "RateYourSeats: Section 108 (sides 104–105, 118–119)", url: 'https://rateyourseats.com/sections/rbc-center-nhl/108' },
    { label: "RateYourSeats: Section 215 (Club 205 and 219 closest)", url: 'https://www.rateyourseats.com/lenovo-center/seating/sections/215' },
  ],
  events: [

  ],
};
