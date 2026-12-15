import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const northwestStadium: Venue = {
  id: "northwest-stadium", name: "Northwest Stadium", city: "Landover", state: "MD", ceiling: 232, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 201, "rz0": 245, "rz1": 321, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 42, "first": 0, "centerNum": 10.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142"]},
    middle: {"key": "middle", "name": "200 Level", "rx0": 205, "rx1": 229, "rz0": 325, "rz1": 349, "n": 3, "rows": 12, "y0": 62.5, "rise": 2.0, "count": 42, "first": 0, "centerNum": 10.0, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242"]},
    middle2: {"key": "middle", "name": "Club Level (300s)", "rx0": 233, "rx1": 257, "rz0": 353, "rz1": 377, "n": 3, "rows": 12, "y0": 92.5, "rise": 2.2, "count": 42, "first": 0, "centerNum": 10.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 261, "rx1": 323, "rz0": 381, "rz1": 443, "n": 3, "rows": 28, "y0": 124.7, "rise": 2.6, "count": 54, "first": 0, "centerNum": 12.86, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453", "454"]},
  },
  setups: {
    end: stadiumEndSetup(["108", "109", "110", "111", "112", "113", "114", "208", "209", "210", "211", "212", "213", "214", "308", "309", "310", "311", "312", "313", "314", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Commanders): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "132", "row": 14}, {"L": "C", "sec": "124", "row": 12}, {"L": "D", "sec": "441", "row": 6}],
    football: [{"L": "A", "sec": "121", "row": 6}, {"L": "B", "sec": "121", "row": 20}, {"L": "C", "sec": "111", "row": 8}, {"L": "D", "sec": "454", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the field is placed from the published midfield sections (101, 121–122, 142). Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Dream Seats 1–42, loge suites and field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Northwest Stadium sections", url: "https://www.rateyourseats.com/northwest-stadium/seating/sections" },
  ],
  events: [],
};
