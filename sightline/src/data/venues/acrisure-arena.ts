import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower about 101–125, upper 200–222 (from fan photo indexes). The stage end is an estimate.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const acrisure: Venue = {
  id: 'acrisure-arena', name: "Acrisure Arena", city: "Palm Desert", state: 'CA', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 82, rz0: 104, rz1: 140, n: 3.2, rows: 18, y0: 4, rise: 1.4, count: 25, first: 101, centerNum: 113 },
    upper: { key: 'upper', name: "200 Level", rx0: 98, rx1: 124, rz0: 156, rz1: 182, n: 2.8, rows: 12, y0: 44.8, rise: 2.4, count: 23, first: 200, centerNum: 211 },
  },
  setups: {
    end: endSetup(["112", "113", "114", "210", "211", "212"], floor9(14),
      "End stage: the stage is modeled at the 113 end, so 112–114 and 210–212 are closed. 101 and 125 face the stage head-on."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '119', row: 8 }, { L: 'D', sec: '200', row: 4 }],
  },
  modelNotes: "Home of the Coachella Valley Firebirds (AHL); concert setup only. Section ranges come from fan photo indexes and the stage end is an estimate; the club (C109–C110) and suites are not modeled.",
  sources: [
    { label: "A View From My Seat: Acrisure Arena sections", url: 'https://aviewfrommyseat.com/venue/Acrisure+Arena/sections/' },
    { label: "Acrisure Arena: seating maps", url: 'https://acrisurearena.com/seating-maps/' },
  ],
  events: [],
};
