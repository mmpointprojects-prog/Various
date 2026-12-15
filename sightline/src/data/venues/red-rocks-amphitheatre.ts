import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn, placeholder layout.
// Generated 2026-12-15 (wave 8). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const redRocksAmphitheatre: Venue = {
  id: "red-rocks-amphitheatre", name: "Red Rocks Amphitheatre", city: "Morrison", state: "CO", ceiling: 80, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x4f7a3a],
  levels: {
    lower: { key: "lower", name: "Rows 1\u201335", rx0: 80, rx1: 140, rz0: 80, rz1: 140, n: 2, rows: 30, y0: 3, rise: 1.0, count: 6, first: 0, centerNum: 4.0, ids: ["Left (rows 1\u201335)", "Center (rows 1\u201335)", "Right (rows 1\u201335)", "lx1", "lx2", "lx3"] },
    upper: { key: "upper", name: "Rows 36\u201370", rx0: 144, rx1: 200, rz0: 144, rz1: 200, n: 2, rows: 30, y0: 34, rise: 0.8, count: 6, first: 0, centerNum: 4.0, ids: ["Left (rows 36\u201370)", "Center (rows 36\u201370)", "Right (rows 36\u201370)", "ux1", "ux2", "ux3"] },
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "ux1", "ux2", "ux3"], floor9(10),
      "End stage: the pavilion and lawn face the stage; the stage half of each ring is drawn closed."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 5}, {L: "B", sec: "Center (rows 1\u201335)", row: 10}, {L: "C", sec: "Left (rows 1\u201335)", row: 8}, {L: "D", sec: "Center (rows 36\u201370)", row: 6}],
  },
  modelNotes: "Placeholder layout: a fan-shaped pavilion (reserved sections 101\u2013105) with a lawn behind it, drawn as rings with closed filler on the stage side. Section numbers and sizes are not checked against this venue's own chart, so treat labels, distances and angles as approximate. Red Rocks has no numbered sections: rows 1\u201370 run up the hill, split here into left, center and right. No. 1 amphitheater by gross and attendance. ",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/red-rocks-amphitheatre/seating/sections" },
  ],
  events: [],
};
