import type { Venue } from '../../lib/types.ts';
import { baseballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// MLB ballpark: Yankees, NYCFC. Placeholder 100/200/300 numbering on a standard ballpark bowl.
// Generated 2026-12-15 (wave 7). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const yankeeStadium: Venue = {
  id: "yankee-stadium", name: "Yankee Stadium", city: "Bronx", state: "NY", ceiling: 160, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x5a5e68],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 250, rx1: 305, rz0: 260, rz1: 315, n: 2.4, rows: 30, y0: 5, rise: 1.4, count: 40, first: 0, centerNum: 19.5, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"] },
    middle: { key: "middle", name: "200 Level", rx0: 310, rx1: 345, rz0: 320, rz1: 355, n: 2.4, rows: 20, y0: 50, rise: 1.5, count: 30, first: 0, centerNum: 14.5, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230"] },
    upper: { key: "upper", name: "300 Level", rx0: 350, rx1: 400, rz0: 360, rz1: 410, n: 2.4, rows: 25, y0: 82, rise: 1.6, count: 35, first: 0, centerNum: 17.0, ids: ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335"] },
  },
  setups: {
    end: stadiumEndSetup(["119", "120", "121", "122", "214", "215", "216", "217", "317", "318", "319"], stadiumFloor(),
      "Concert: the stage sits in center field facing home plate; the bleacher sections behind it are closed. Placeholder numbering."),
    baseball: baseballSetup("Baseball (Yankees, NYCFC): home plate is at the south end and center field to the north. Placeholder numbering: 101 and 140 sit behind home plate."),
    soccer: soccerSetup("Soccer (Yankees, NYCFC): the pitch sits on the football field. Placeholder numbering."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 8}, {L: "B", sec: "101", row: 14}, {L: "C", sec: "131", row: 12}, {L: "D", sec: "335", row: 6}],
    baseball: [{L: "A", sec: "101", row: 6}, {L: "B", sec: "135", row: 10}, {L: "C", sec: "131", row: 8}, {L: "D", sec: "335", row: 8}],
    soccer: [{L: "A", sec: "131", row: 6}, {L: "B", sec: "101", row: 4}, {L: "C", sec: "223", row: 8}, {L: "D", sec: "327", row: 10}],
  },
  modelNotes: "Placeholder layout: section numbers follow a generic 100/200/300 pattern and are not checked against this stadium's own chart, and the bowl uses a standard ballpark shape, so distances and angles are approximate. Check the real chart before relying on a section label. NYCFC moves to Etihad Park 2027. Suites and clubs are not modeled.",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/yankee-stadium/seating/sections" },
  ],
  events: [],
};
