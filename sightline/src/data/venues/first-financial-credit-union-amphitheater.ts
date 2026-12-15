import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Amphitheater: open-air pavilion and lawn, placeholder layout.
// Generated 2026-12-15 (wave 8). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const firstFinancialCreditUnionAmphitheater: Venue = {
  id: "first-financial-credit-union-amphitheater", name: "First Financial Credit Union Amphitheater", city: "Albuquerque", state: "NM", ceiling: 80, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x4f7a3a],
  levels: {
    lower: { key: "lower", name: "Pavilion (reserved)", rx0: 80, rx1: 140, rz0: 80, rz1: 140, n: 2, rows: 30, y0: 3, rise: 1.0, count: 10, first: 0, centerNum: 7.0, ids: ["101", "102", "103", "104", "105", "lx1", "lx2", "lx3", "lx4", "lx5"] },
    upper: { key: "upper", name: "Lawn", rx0: 144, rx1: 200, rz0: 144, rz1: 200, n: 2, rows: 30, y0: 34, rise: 0.8, count: 10, first: 0, centerNum: 7.0, ids: ["Lawn 1", "Lawn 2", "Lawn 3", "Lawn 4", "Lawn 5", "ux1", "ux2", "ux3", "ux4", "ux5"] },
  },
  setups: {
    end: endSetup(["lx1", "lx2", "lx3", "lx4", "lx5", "ux1", "ux2", "ux3", "ux4", "ux5"], floor9(10),
      "End stage: the pavilion and lawn face the stage; the stage half of each ring is drawn closed."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 5}, {L: "B", sec: "103", row: 10}, {L: "C", sec: "101", row: 8}, {L: "D", sec: "Lawn 3", row: 6}],
  },
  modelNotes: "Placeholder layout: a fan-shaped pavilion (reserved sections 101\u2013105) with a lawn behind it, drawn as rings with closed filler on the stage side. Section numbers and sizes are not checked against this venue's own chart, so treat labels, distances and angles as approximate. Formerly Isleta Amphitheater (2026). ",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/first-financial-credit-union-amphitheater/seating/sections" },
  ],
  events: [],
};
