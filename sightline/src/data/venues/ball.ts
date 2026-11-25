import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor7, hockeySetup } from './shared.ts';

// Lower 102–148 and Club 202–260 use even numbers only. Balcony 301–380: odd sections are the first three rows, even sections the rows behind; the model uses the even sections. Stage sits in front of 134–140.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const ball: Venue = {
  id: 'ball-arena', name: "Ball Arena", city: "Denver", state: 'CO', ceiling: 140,
  seatColors: [0x6f263d, 0x5b1f32, 0x236192],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 24, first: 102, centerNum: 137, step: 2 },
    middle: { key: 'middle', name: 'Club Level', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 8, y0: 40, rise: 2, count: 30, first: 202, centerNum: 245, step: 2 },
    upper: { key: 'upper', name: 'Balcony (300 Level)', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 16, y0: 64, rise: 2.4, count: 40, first: 302, centerNum: 359, step: 2 },
  },
  setups: {
    end: endSetup(["134", "136", "138", "140", "242", "244", "246", "248", "356", "358", "360", "362"], floor7(),
      "End stage: the stage sits in front of 134–140, so 134–140, the Club sections behind it and 356–362 are closed. 318–320 face the stage head-on."),
    basketball: basketballSetup("Basketball (Nuggets): every section is open. 102 and 126 are center court on the 100 Level."),
    hockey: hockeySetup("Hockey (Avalanche): the rink fills the floor. 102 and 126 are center ice. Colorado attacks twice toward 360–364."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '114', row: 10 }, { L: 'C', sec: '146', row: 8 }, { L: 'D', sec: '318', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '260', row: 2 }, { L: 'C', sec: '114', row: 8 }, { L: 'D', sec: '338', row: 4 }],
    hockey: [{ L: 'A', sec: '102', row: 3 }, { L: 'B', sec: '260', row: 2 }, { L: 'C', sec: '114', row: 8 }, { L: 'D', sec: '338', row: 4 }],
  },
  modelNotes: "The Balcony is modeled with its even sections only (302–380, 16 rows). Odd sections (301–379) are the three front rows of the Balcony, just in front of the even section beside them. The Club Level stage end (around 244–246) is inferred from the lower bowl. Courtside and suites are not modeled.",
  sources: [
    { label: "RateYourSeats: Ball Arena sections", url: 'https://www.rateyourseats.com/ball-arena/seating/sections' },
    { label: "RateYourSeats: Section 364 (stage in front of 134–140)", url: 'https://www.rateyourseats.com/ball-arena/seating/sections/364' },
    { label: "RateYourSeats: Section 374 (Balcony layout)", url: 'https://www.rateyourseats.com/ball-arena/seating/sections/374' },
  ],
  events: [
    { id: 'ball-1128', date: '2026-11-28', time: '7:00 PM', title: "Avalanche vs. Sharks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ball-1202', date: '2026-12-02', time: '8:00 PM', title: "Gracie Abrams", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'ball-1203', date: '2026-12-03', time: '8:00 PM', title: "Gracie Abrams", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'ball-1209', date: '2026-12-09', time: '7:30 PM', title: "Jonas Brothers", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'ball-1212', date: '2026-12-12', time: '7:00 PM', title: "Avalanche vs. Capitals", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ball-1214', date: '2026-12-14', time: '7:00 PM', title: "Avalanche vs. Mammoth", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'ball-1216', date: '2026-12-16', time: '7:00 PM', title: "Avalanche vs. Islanders", type: 'NHL', setup: 'hockey', confirmed: false },
  ],
};
