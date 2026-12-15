import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Lower sections 1–20 (no 10), upper 201–232. Section 1 is behind or beside the stage, so the stage sits at the 20/1 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const gainbridge: Venue = {
  id: 'gainbridge-fieldhouse', name: "Gainbridge Fieldhouse", city: "Indianapolis", state: 'IN', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "Lower Level (1–20)", rx0: 46, rx1: 86, rz0: 104, rz1: 144, n: 3.2, rows: 20, y0: 4, rise: 1.4, count: 19, first: 0, centerNum: 18.5, ids: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20"] },
    upper: { key: 'upper', name: "200 Level", rx0: 102, rx1: 137, rz0: 160, rz1: 195, n: 2.8, rows: 16, y0: 47.6, rise: 2.4, count: 32, first: 201, centerNum: 200.5 },
  },
  setups: {
    end: endSetup(["20", "1", "201", "202", "231", "232"], floor9(14),
      "End stage: the stage sits at the 20/1 end, so 20, 1, 231, 232, 201 and 202 are closed. 5 and 16 are midcourt side seats."),
    basketball: basketballSetup("Basketball (Pacers): every section is open. 5 and 16 are midcourt."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '11', row: 10 }, { L: 'C', sec: '5', row: 8 }, { L: 'D', sec: '217', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '5', row: 12 }, { L: 'C', sec: '11', row: 8 }, { L: 'D', sec: '225', row: 4 }],
  },
  modelNotes: "The 100s balcony (101–107, 114–120) only runs along the sidelines and is not modeled; nor are Courtside Club or Terrace. The upper stage end is aligned by angle (estimate). Lower rows 1–17 and 20–22 are modeled as 20.",
  sources: [
    { label: "RateYourSeats: Gainbridge Fieldhouse sections", url: 'https://www.rateyourseats.com/gainbridge-fieldhouse/seating/sections' },
    { label: "RateYourSeats: Section 1 (behind/side stage)", url: 'https://www.rateyourseats.com/gainbridge-fieldhouse/seating/sections/1' },
  ],
  events: [],
};
