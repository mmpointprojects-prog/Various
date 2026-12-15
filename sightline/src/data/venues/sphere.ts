import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Fan-shaped bowl facing the stage: 100 Level 101–110 (about 37 rows), 200 Level 201–211, 300 Level 301–311, 400 Level 403–409. 105–106, 206 and 306 sit at the center.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const sphere: Venue = {
  id: 'sphere', name: "Sphere", city: "Las Vegas", state: 'NV', ceiling: 300,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 80, rx1: 140, rz0: 80, rz1: 140, n: 2, rows: 30, y0: 4, rise: 1.4, count: 20, first: 0, centerNum: 14.5, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "100x1", "100x2", "100x3", "100x4", "100x5", "100x6", "100x7", "100x8", "100x9", "100x10"] },
    middle: { key: 'middle', name: "200 Level", rx0: 144, rx1: 176, rz0: 144, rz1: 176, n: 2, rows: 18, y0: 56.6, rise: 2.0, count: 22, first: 0, centerNum: 16, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "200x1", "200x2", "200x3", "200x4", "200x5", "200x6", "200x7", "200x8", "200x9", "200x10", "200x11"] },
    upper: { key: 'upper', name: "300 Level", rx0: 182, rx1: 222, rz0: 182, rz1: 222, n: 2, rows: 18, y0: 104.6, rise: 2.4, count: 22, first: 0, centerNum: 16, ids: ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "300x1", "300x2", "300x3", "300x4", "300x5", "300x6", "300x7", "300x8", "300x9", "300x10", "300x11"] },
  },
  setups: {
    end: endSetup(["100x1", "100x2", "100x3", "100x4", "100x5", "100x6", "100x7", "100x8", "100x9", "100x10", "200x1", "200x2", "200x3", "200x4", "200x5", "200x6", "200x7", "200x8", "200x9", "200x10", "200x11", "300x1", "300x2", "300x3", "300x4", "300x5", "300x6", "300x7", "300x8", "300x9", "300x10", "300x11"], floor9(14),
      "End stage: the seating bowl only faces the stage; the stage half of each ring is drawn closed. 105–106, 205–207 and 305–307 are the center sections."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '106', row: 10 }, { L: 'C', sec: '101', row: 8 }, { L: 'D', sec: '306', row: 4 }],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. The 16K wraparound screen, the dome and the 400 Level are not modeled, so scores here only measure the view of the stage. Each ring is drawn as a full circle with closed filler on the stage side. Rows above about 24 in the 100 Level sit under the 200 Level overhang, which the model does not capture.",
  sources: [
    { label: "3D Digital Venue: Sphere section rings", url: 'https://3ddigitalvenue.com/3dmap/clients/sphere/floor/' },
    { label: "mapaplan: Sphere row ranges", url: 'https://www.mapaplan.com/seating-plan/las-vegas-sphere-arena-msg-dome-globe-detailed-seat-row-numbers-chart/las-vegas-sphere-msg-seating-chart-plan.htm' },
  ],
  events: [],
};
