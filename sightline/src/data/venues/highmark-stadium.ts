import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const highmarkStadium: Venue = {
  id: "highmark-stadium", name: "Highmark Stadium", city: "Orchard Park", state: "NY", ceiling: 232, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 201, "rz0": 245, "rz1": 321, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 51, "first": 0, "centerNum": 12.5, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151"]},
    middle: {"key": "middle", "name": "716 Club (200s)", "rx0": 205, "rx1": 224, "rz0": 325, "rz1": 344, "n": 3, "rows": 10, "y0": 62.5, "rise": 2.0, "count": 35, "first": 0, "centerNum": 8.58, "ids": ["200", "201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234"]},
    middle2: {"key": "middle", "name": "300 Level", "rx0": 228, "rx1": 262, "rz0": 348, "rz1": 382, "n": 3, "rows": 16, "y0": 88.5, "rise": 2.2, "count": 47, "first": 0, "centerNum": 11.52, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346"]},
    upper: {"key": "upper", "name": "400 Level", "rx0": 266, "rx1": 323, "rz0": 386, "rz1": 443, "n": 3, "rows": 26, "y0": 129.5, "rise": 2.6, "count": 52, "first": 0, "centerNum": 12.75, "ids": ["400", "401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451"]},
  },
  setups: {
    end: stadiumEndSetup(["109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "206", "207", "208", "209", "210", "211", "308", "309", "310", "311", "312", "313", "314", "315", "409", "410", "411", "412", "413", "414", "415", "416", "417"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Bills): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "139", "row": 14}, {"L": "C", "sec": "129", "row": 12}, {"L": "D", "sec": "439", "row": 6}],
    football: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "126", "row": 20}, {"L": "C", "sec": "113", "row": 8}, {"L": "D", "sec": "400", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the 50-yard line is not published for the new stadium, so the field orientation is an estimate. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Charge Bar, Founders Club and Reserve Plus sections are not modeled.",
  sources: [
    { label: "RateYourSeats: Highmark Stadium sections", url: "https://www.rateyourseats.com/highmark-stadium/seating/sections" },
  ],
  events: [],
};
