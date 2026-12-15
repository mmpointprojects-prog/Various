import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9, hockeySetup } from './shared.ts';

// Loge 1–21 (rows A–M then 1–21), Balcony 301–330. Loge 17 is behind or beside the stage for most concerts.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const tdGarden: Venue = {
  id: 'td-garden', name: "TD Garden", city: "Boston", state: 'MA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Loge (1–21)", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 21, first: 1, centerNum: 17 },
    upper: { key: 'upper', name: "Balcony (300 Level)", rx0: 114, rx1: 154, rz0: 172, rz1: 212, n: 2.8, rows: 18, y0: 56.0, rise: 2.4, count: 30, first: 301, centerNum: 323.5 },
  },
  setups: {
    end: endSetup(["16", "17", "18", "322", "323", "324", "325"], floor9(14),
      "End stage: the stage sits at the Loge 16–18 end, so Loge 16–18 and 322–325 are closed. Loge 6 and 7 and 308–309 face the stage head-on."),
    basketball: basketballSetup("Basketball (Celtics): every section is open. Loge 1 and 12 and 301 and 316 are midcourt."),
    hockey: hockeySetup("Hockey (Bruins): the rink fills the floor. Loge 1 and 12 and 301 and 316 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '7', row: 10 }, { L: 'C', sec: '1', row: 8 }, { L: 'D', sec: '309', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '1', row: 12 }, { L: 'C', sec: '7', row: 8 }, { L: 'D', sec: '316', row: 4 }],
    hockey: [{ L: 'A', sec: '1', row: 3 }, { L: 'B', sec: '1', row: 12 }, { L: 'C', sec: '7', row: 8 }, { L: 'D', sec: '316', row: 4 }],
  },
  modelNotes: "Loge rows (A–M then 1–21) are modeled as 26. The Balcony stage end is aligned by angle (estimate). The partial Club sections (107–115, 137–145), VIP, suites and Rafters are not modeled.",
  sources: [
    { label: "RateYourSeats: TD Garden sections", url: 'https://www.rateyourseats.com/td-garden/seating/sections' },
    { label: "RateYourSeats: Loge 17 (behind/side stage)", url: 'https://www.rateyourseats.com/td-garden/seating/sections/17' },
  ],
  events: [],
};
