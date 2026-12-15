import type { Venue } from '../../lib/types.ts';
import { soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLS stadium: Red Bulls. Placeholder 100/200/300 numbering on a standard soccer stadium bowl.
// Generated 2026-12-15 (wave 7). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const sportsIllustratedStadium: Venue = {
  id: "sports-illustrated-stadium", name: "Sports Illustrated Stadium", city: "Harrison", state: "NJ", ceiling: 160, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x5a5e68],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 125, rx1: 187, rz0: 245, rz1: 307, n: 3.0, rows: 27, y0: 5, rise: 1.4, count: 40, first: 0, centerNum: 9.5, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"] },
    upper: { key: "upper", name: "200 Level", rx0: 195, rx1: 255, rz0: 315, rz1: 375, n: 3.0, rows: 30, y0: 52, rise: 1.3, count: 30, first: 0, centerNum: 7.0, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230"] },
  },
  setups: {
    end: stadiumEndSetup(["109", "110", "111", "112", "207", "208", "209"], stadiumFloor(),
      "End stage: the stage sits at the north goal end; the sections behind it are closed. Placeholder numbering."),
    soccer: soccerSetup("Soccer (Red Bulls): the pitch runs north to south. Placeholder numbering."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 8}, {L: "B", sec: "131", row: 14}, {L: "C", sec: "121", row: 12}, {L: "D", sec: "223", row: 6}],
    soccer: [{L: "A", sec: "121", row: 6}, {L: "B", sec: "131", row: 4}, {L: "C", sec: "215", row: 8}, {L: "D", sec: "215", row: 10}],
  },
  modelNotes: "Placeholder layout: section numbers follow a generic 100/200/300 pattern and are not checked against this stadium's own chart, and the bowl uses a standard soccer stadium shape, so distances and angles are approximate. Check the real chart before relying on a section label. Formerly Red Bull Arena. Suites and clubs are not modeled.",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/sports-illustrated-stadium/seating/sections" },
  ],
  events: [],
};
