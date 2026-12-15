import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–120 (rows A–Z then AA–HH), upper 301–330. 111 faces the stage head-on, so the stage sits at the 101 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const kfcYum: Venue = {
  id: 'kfc-yum-center', name: "KFC Yum! Center", city: "Louisville", state: 'KY', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 106, rz0: 104, rz1: 164, n: 3.2, rows: 30, y0: 4, rise: 1.4, count: 20, first: 101, centerNum: 101 },
    upper: { key: 'upper', name: "300 Level", rx0: 122, rx1: 162, rz0: 180, rz1: 220, n: 2.8, rows: 18, y0: 61.6, rise: 2.4, count: 30, first: 301, centerNum: 300.5 },
  },
  setups: {
    end: endSetup(["101", "102", "120", "301", "302", "329", "330"], floor9(14),
      "End stage: the stage sits at the 101 end, so 120, 101, 102 and 329–302 are closed. 111 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '111', row: 10 }, { L: 'C', sec: '105', row: 8 }, { L: 'D', sec: '316', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Home of Louisville basketball (not modeled as a setup). Lower rows are capped at 30. The upper stage end is aligned from midcourt 308/323 (estimate). Terrace (209–212) and premium boxes are not modeled.",
  sources: [
    { label: "RateYourSeats: KFC Yum! Center sections", url: 'https://www.rateyourseats.com/kfc-yum-center/seating/sections' },
    { label: "RateYourSeats: Section 111 (head-on)", url: 'https://www.rateyourseats.com/kfc-yum-center/seating/sections/111' },
  ],
  events: [],
};
