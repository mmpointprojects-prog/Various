import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium: Panthers, Charlotte FC. Placeholder 100/200/300 numbering on a standard football stadium bowl.
// Generated 2026-12-15 (wave 7). Event list: none bundled yet; the planned Ticketmaster Discovery feed fills it.
export const bankOfAmericaStadium: Venue = {
  id: "bank-of-america-stadium", name: "Bank of America Stadium", city: "Charlotte", state: "NC", ceiling: 160, openAir: true,
  seatColors: [0x3a3f4a, 0x30343d, 0x5a5e68],
  levels: {
    lower: { key: "lower", name: "100 Level", rx0: 125, rx1: 187, rz0: 245, rz1: 307, n: 3.0, rows: 27, y0: 5, rise: 1.4, count: 50, first: 0, centerNum: 12.0, ids: ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150"] },
    middle: { key: "middle", name: "200 Level", rx0: 195, rx1: 255, rz0: 315, rz1: 375, n: 3.0, rows: 30, y0: 52, rise: 1.3, count: 50, first: 0, centerNum: 12.0, ids: ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250"] },
    upper: { key: "upper", name: "300 Level", rx0: 261, rx1: 327, rz0: 381, rz1: 447, n: 2.9, rows: 30, y0: 106, rise: 1.5, count: 50, first: 0, centerNum: 12.0, ids: ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350"] },
  },
  setups: {
    end: stadiumEndSetup(["111", "112", "113", "114", "115", "211", "212", "213", "214", "215", "311", "312", "313", "314", "315"], stadiumFloor(),
      "End stage: the stage sits in the north end zone; the end-zone sections behind it are closed. Placeholder numbering."),
    football: footballSetup("Football (Panthers, Charlotte FC): the field runs north to south. Placeholder numbering, so sideline sections are approximate."),
    soccer: soccerSetup("Soccer (Panthers, Charlotte FC): the pitch sits on the football field. Placeholder numbering."),
  },
  defaults: {
    end: [{L: "A", sec: "F2", row: 8}, {L: "B", sec: "138", row: 14}, {L: "C", sec: "125", row: 12}, {L: "D", sec: "338", row: 6}],
    football: [{L: "A", sec: "125", row: 6}, {L: "B", sec: "138", row: 4}, {L: "C", sec: "225", row: 8}, {L: "D", sec: "325", row: 10}],
    soccer: [{L: "A", sec: "125", row: 6}, {L: "B", sec: "138", row: 4}, {L: "C", sec: "225", row: 8}, {L: "D", sec: "325", row: 10}],
  },
  modelNotes: "Placeholder layout: section numbers follow a generic 100/200/300 pattern and are not checked against this stadium's own chart, and the bowl uses a standard football stadium shape, so distances and angles are approximate. Check the real chart before relying on a section label. Suites and clubs are not modeled.",
  sources: [
    { label: "Seating chart to check against (RateYourSeats)", url: "https://www.rateyourseats.com/bank-of-america-stadium/seating/sections" },
  ],
  events: [],
};
