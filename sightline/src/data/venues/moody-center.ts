import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–124 (rows AA–HH then A–X), upper 201–224 (rows A–R). For most concerts the stage sits in front of 101; 212 faces it head-on.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const moodyCenter: Venue = {
  id: 'moody-center', name: "Moody Center", city: "Austin", state: 'TX', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level", rx0: 46, rx1: 102, rz0: 104, rz1: 160, n: 3.2, rows: 28, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 101 },
    upper: { key: 'upper', name: "Upper Level", rx0: 118, rx1: 158, rz0: 176, rz1: 216, n: 2.8, rows: 18, y0: 58.8, rise: 2.4, count: 24, first: 201, centerNum: 224 },
  },
  setups: {
    end: endSetup(["101", "102", "124", "201", "223", "224"], floor9(14),
      "End stage: the stage sits in front of 101, so 124, 101, 102 and 223, 224, 201 are closed. 106 and 120 are the best lower side seats; 212 faces the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '113', row: 10 }, { L: 'C', sec: '106', row: 8 }, { L: 'D', sec: '212', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Home of Texas Longhorns basketball (not modeled as a setup). Upper Level is modeled as 24 sections (201–224); Loge Boxes, suites and the Skydeck are not modeled.",
  sources: [
    { label: "RateYourSeats: Moody Center Section 103 (stage in front of 101)", url: 'https://rateyourseats.com/mobile/moody-center-atx/seating/sections/103' },
    { label: "RateYourSeats: Moody Center Section 212 (head-on)", url: 'https://www.rateyourseats.com/moody-center-atx/seating/sections/212' },
    { label: "RateYourSeats: Moody Center Lower Level", url: 'https://rateyourseats.com/mobile/moody-center-atx/seating/lower-level' },
  ],
  events: [],
};
