import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 1–26, 100 Level 101–126, 200 Level 201–226. Stage at the south end in front of 7 and 8; 20 and 121 face it head-on; 104 and 110 are near or behind the stage.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const climate: Venue = {
  id: 'climate-pledge-arena', name: "Climate Pledge Arena", city: "Seattle", state: 'WA', ceiling: 140,
  seatColors: [0x1628, 0x253f, 0x99d9d9],
  levels: {
    lower: { key: 'lower', name: 'Lower Bowl (1–26)', rx0: 46, rx1: 92, rz0: 104, rz1: 150, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 26, first: 1, centerNum: 7.5 },
    middle: { key: 'middle', name: '100 Level', rx0: 96, rx1: 110, rz0: 154, rz1: 168, n: 3, rows: 8, y0: 42, rise: 2, count: 26, first: 101, centerNum: 107.5 },
    upper: { key: 'upper', name: '200 Level', rx0: 116, rx1: 154, rz0: 174, rz1: 212, n: 2.8, rows: 13, y0: 64, rise: 2.4, count: 26, first: 201, centerNum: 207.5 },
  },
  setups: {
    end: endSetup(["6", "7", "8", "9", "106", "107", "108", "109", "207", "208"], floor9(14),
      "End stage: the stage sits at the south end in front of 7 and 8, so 6–9, 106–109, 207 and 208 are closed. 20 and 121 face the stage head-on."),
    hockey: hockeySetup("Hockey (Kraken): the rink fills the floor. The Kraken shoot twice toward 8 and 105."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '21', row: 10 }, { L: 'C', sec: '12', row: 8 }, { L: 'D', sec: '221', row: 4 }],
    hockey: [{ L: 'A', sec: '14', row: 3 }, { L: 'B', sec: '114', row: 2 }, { L: 'C', sec: '21', row: 8 }, { L: 'D', sec: '201', row: 4 }],
  },
  modelNotes: "The 300 Level (312–316), Coves, Summit Boxes and courtside tables are not modeled. The 200 Level stage end is inferred from the lower levels. Lower rows are modeled as 26; 100 Level as 8; 200 Level as 13 (A–M).",
  sources: [
    { label: "RateYourSeats: Climate Pledge Arena sections", url: 'https://www.rateyourseats.com/climate-pledge-arena/seating/sections' },
    { label: "RateYourSeats: Best seats for a concert (stage in front of 7 and 8)", url: 'https://www.rateyourseats.com/climate-pledge-arena/seating/best-seats-for-concert' },
    { label: "RateYourSeats: Section 121 (head-on)", url: 'https://rateyourseats.com/mobile/climate-pledge-arena/seating/sections/121' },
  ],
  events: [
    { id: 'cpa-1125', date: '2026-11-25', time: '6:40 PM', title: "Kraken vs. Blackhawks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cpa-1128', date: '2026-11-28', time: '7:00 PM', title: "Kraken vs. Oilers", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cpa-1129-3', date: '2026-11-29', time: '3:00 PM', title: "Trans-Siberian Orchestra (matinee)", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'cpa-1129-7', date: '2026-11-29', time: '7:30 PM', title: "Trans-Siberian Orchestra", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'cpa-1201', date: '2026-12-01', time: '6:40 PM', title: "Kraken vs. Stars", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cpa-1203', date: '2026-12-03', time: '7:00 PM', title: "Kraken vs. Stars", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cpa-1205', date: '2026-12-05', time: '7:30 PM', title: "Jonas Brothers", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'cpa-1206', date: '2026-12-06', time: '5:00 PM', title: "Kraken vs. Sabres", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'cpa-1207', date: '2026-12-07', time: '7:00 PM', title: "Olivia Rodrigo", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'cpa-1208', date: '2026-12-08', time: '7:00 PM', title: "Olivia Rodrigo", type: 'Concert', setup: 'end', confirmed: false },
  ],
};
