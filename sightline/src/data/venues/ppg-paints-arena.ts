import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–122 (101–103 and 111–113 are Club Seats; rows A–Z), upper 201–234. 106–108 face the stage head-on, so the stage sits at the 117–119 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const ppgPaints: Venue = {
  id: 'ppg-paints-arena', name: "PPG Paints Arena", city: "Pittsburgh", state: 'PA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 22, first: 101, centerNum: 118 },
    upper: { key: 'upper', name: "200 Level", rx0: 114, rx1: 149, rz0: 172, rz1: 207, n: 2.8, rows: 16, y0: 56.0, rise: 2.4, count: 34, first: 201, centerNum: 227 },
  },
  setups: {
    end: endSetup(["117", "118", "119", "225", "226", "227", "228", "229"], floor9(14),
      "End stage: the stage sits at the 117–119 end, so 117–119 and 226–228 are closed. 106–108 face the stage head-on."),
    hockey: hockeySetup("Hockey (Penguins): the rink fills the floor. 102 and 112 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '107', row: 10 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '210', row: 4 }],
    hockey: [{ L: 'A', sec: '102', row: 3 }, { L: 'B', sec: '102', row: 12 }, { L: 'C', sec: '107', row: 8 }, { L: 'D', sec: '219', row: 4 }],
  },
  modelNotes: "The upper stage end is aligned by angle (estimate). Club loges, loge boxes and suites are not modeled. Upper rows are an estimate.",
  sources: [
    { label: "RateYourSeats: PPG Paints Arena sections", url: 'https://www.rateyourseats.com/ppg-paints-arena/seating/sections' },
    { label: "RateYourSeats: Section 107 (head-on)", url: 'https://www.rateyourseats.com/ppg-paints-arena/seating/sections/107' },
  ],
  events: [],
};
