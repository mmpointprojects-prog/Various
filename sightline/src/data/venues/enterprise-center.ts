import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Lower 101–126, upper 301–334. The stage sits in front of 122–123.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const enterpriseCenter: Venue = {
  id: 'enterprise-center', name: "Enterprise Center", city: "St. Louis", state: 'MO', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 98, rz0: 104, rz1: 156, n: 3.2, rows: 26, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 122.5 },
    upper: { key: 'upper', name: "300 Level", rx0: 114, rx1: 154, rz0: 172, rz1: 212, n: 2.8, rows: 18, y0: 56.0, rise: 2.4, count: 34, first: 301, centerNum: 329 },
  },
  setups: {
    end: endSetup(["121", "122", "123", "124", "327", "328", "329", "330", "331"], floor9(14),
      "End stage: the stage sits in front of 122–123, so 121–124 and 327–331 are closed. 109–110 face the stage head-on."),
    hockey: hockeySetup("Hockey (Blues): the rink fills the floor."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '110', row: 10 }, { L: 'C', sec: '103', row: 8 }, { L: 'D', sec: '312', row: 4 }],
    hockey: [{ L: 'A', sec: '103', row: 3 }, { L: 'B', sec: '103', row: 12 }, { L: 'C', sec: '110', row: 8 }, { L: 'D', sec: '321', row: 4 }],
  },
  modelNotes: "Upper stage end is aligned by angle (estimate). Club (101C–106C, 126C), Terrace (113C–119C) and suites are not modeled. Lower rows (A–W and BB–HH) are modeled as 26; upper rows are an estimate.",
  sources: [
    { label: "RateYourSeats: Enterprise Center sections", url: 'https://www.rateyourseats.com/enterprise-center/seating/sections' },
    { label: "RateYourSeats: Section 101 (stage in front of 122–123)", url: 'https://www.rateyourseats.com/enterprise-center/seating/sections/101' },
  ],
  events: [],
};
