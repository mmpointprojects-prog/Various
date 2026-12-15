import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9 } from './shared.ts';

// Lower Level 1–24 / Upper Level 25–52
// Generated 2026-12-15 (wave 6). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const legacyArena: Venue = {
  id: "legacy-arena", name: "Legacy Arena at the BJCC", city: "Birmingham", state: "AL", ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: "lower", name: "Lower Level", rx0: 46, rx1: 90, rz0: 104, rz1: 148, n: 3.2, rows: 22, y0: 4, rise: 1.4, count: 24, first: 0, centerNum: 11.5, ids: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24"] },
    upper: { key: "upper", name: "Upper Level", rx0: 106, rx1: 141, rz0: 164, rz1: 199, n: 2.8, rows: 16, y0: 50.4, rise: 2.4, count: 28, first: 0, centerNum: 13.5, ids: ["25", "26", "27", "28", "29", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "50", "51", "52"] },
  },
  setups: {
    end: endSetup(["11", "12", "13", "14", "37", "38", "39", "40"], floor9(14),
      "End stage: the stage is placed at the 12\u201313 end (estimated)."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 6}, {L: "B", sec: "1", row: 10}, {L: "C", sec: "19", row: 8}, {L: "D", sec: "25", row: 4}],
  },
  modelNotes: "Concert-only arena: no NBA or NHL tenant. Section ranges are estimated (the seating guide could not be read); check against the venue's chart before relying on it. ",
  sources: [
    { label: "Section ranges estimated; no section list could be read", url: "https://www.rateyourseats.com" },
  ],
  events: [],
};
