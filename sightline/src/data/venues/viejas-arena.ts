import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower rows A–V / Upper rows A upper–V upper
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const viejasArena: Venue = {
  id: "viejas-arena", name: "Viejas Arena", city: "San Diego", state: "CA", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "Lower rows", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 20, first: 0, centerNum: 10, ids: ["A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R", "S", "T", "U", "V"] },
    upper: { key: "upper", name: "Upper rows", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 20, first: 0, centerNum: 10.0, ids: ["A upper", "B upper", "C upper", "D upper", "E upper", "F upper", "G upper", "H upper", "J upper", "K upper", "L upper", "M upper", "N upper", "P upper", "Q upper", "R upper", "S upper", "T upper", "U upper", "V upper"] },
  },
  setups: {
    end: endSetup(["K", "L", "M", "K upper", "L upper", "M upper"], floor9(14),
      "End stage: the stage is placed at the K\u2013L\u2013M end (estimated). F and R are the basketball midcourt sections."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "A", row: 10}, {L: "C", sec: "R", row: 8}, {L: "D", sec: "A upper", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Single-bowl arena with lettered sections A\u2013V; the model splits each section into lower and upper rows (tickets name the same letter). Which end the stage uses is estimated. SDSU basketball setup not added.",
  sources: [
    { label: "RateYourSeats: Viejas Arena sections", url: "https://www.rateyourseats.com/viejas-arena/seating/sections" },
  ],
  events: [],
};
