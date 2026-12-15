import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn, placeholder layout.
// Generated 2026-12-15 (wave 8). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const hollywoodBowl: Venue = {
  id: "hollywood-bowl", name: "Hollywood Bowl", city: "Los Angeles", state: "CA", ceiling: 80, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x4f7a3a],
  levels: {
    lower: { key: "lower", name: "Boxes", rx0: 80, rx1: 140, rz0: 80, rz1: 140, n: 2, rows: 30, y0: 3, rise: 1.0, count: 10, first: 0, centerNum: 7.0, ids: ["Pool", "Garden boxes L", "Garden boxes C", "Garden boxes R", "Terrace boxes", "lx1", "lx2", "lx3", "lx4", "lx5"] },
    upper: { key: "upper", name: "Benches", rx0: 144, rx1: 200, rz0: 144, rz1: 200, n: 2, rows: 30, y0: 34, rise: 0.8, count: 10, first: 0, centerNum: 7.0, ids: ["Bench L", "Bench LC", "Bench C", "Bench RC", "Bench R", "ux1", "ux2", "ux3", "ux4", "ux5"] },
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: the pavilion and lawn face the stage; the stage half of each ring is drawn closed."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 5}, {L: "B", sec: "Garden boxes C", row: 10}, {L: "C", sec: "Pool", row: 8}, {L: "D", sec: "Bench C", row: 6}],
  },
  modelNotes: "Placeholder layout: a fan-shaped pavilion (reserved sections 101\u2013105) with a lawn behind it, drawn as rings with closed filler on the stage side. Section numbers and sizes are not checked against this venue's own chart, so treat labels, distances and angles as approximate. Box and bench areas are grouped; the real Bowl has many lettered sections. ",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/hollywood-bowl/seating/sections" },
  ],
  events: [],
};
