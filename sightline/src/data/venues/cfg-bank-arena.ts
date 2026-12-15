import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower 101–124, upper 201–220. RateYourSeats lists 101–106, 119 and 120 as concert side sections; the stage end is an estimate.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const cfgBank: Venue = {
  id: 'cfg-bank-arena', name: "CFG Bank Arena", city: "Baltimore", state: 'MD', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 24, first: 101, centerNum: 112.5 },
    upper: { key: 'upper', name: "200 Level", rx0: 110, rx1: 141, rz0: 168, rz1: 199, n: 2.8, rows: 14, y0: 53.2, rise: 2.4, count: 20, first: 201, centerNum: 210.5 },
  },
  setups: {
    end: endSetup(["111", "112", "113", "114", "210", "211"], floor9(14),
      "End stage: the stage is modeled at the 111–114 end, so 111–114 and 210–211 are closed. 101–106 and 119–120 are side seats."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '101', row: 10 }, { L: 'C', sec: '118', row: 8 }, { L: 'D', sec: '201', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The stage end is an estimate (sources name side sections only). Theater Boxes and Party Suites (301–312) are not modeled; row counts are estimates.",
  sources: [
    { label: "RateYourSeats: CFG Bank Arena sections", url: 'https://www.rateyourseats.com/cfg-bank-arena/seating/sections' },
  ],
  events: [],
};
