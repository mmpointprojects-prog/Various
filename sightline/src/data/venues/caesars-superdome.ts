import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const caesarsSuperdome: Venue = {
  id: "caesars-superdome", name: "Caesars Superdome", city: "New Orleans", state: "LA", ceiling: 247, openAir: false,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 199, "rz0": 245, "rz1": 319, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 56, "first": 0, "centerNum": 55.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153", "154", "155", "156"]},
    middle: {"key": "middle", "name": "200 Level (Loge)", "rx0": 203, "rx1": 225, "rz0": 323, "rz1": 345, "n": 3, "rows": 12, "y0": 65.5, "rise": 2.0, "count": 83, "first": 0, "centerNum": 0.5, "ids": ["201", "202", "203", "204", "205", "206", "207", "208", "209", "210", "211", "212", "213", "214", "215", "216", "217", "218", "219", "220", "221", "222", "223", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "235", "236", "237", "238", "239", "240", "241", "242", "243", "244", "245", "246", "247", "248", "249", "250", "251", "252", "253", "254", "255", "256", "257", "258", "259", "260", "261", "262", "263", "264", "265", "266", "267", "268", "269", "270", "271", "272", "273", "274", "275", "276", "277", "278", "279", "280", "281", "282", "283"]},
    middle2: {"key": "middle", "name": "300 Level (Plaza)", "rx0": 229, "rx1": 258, "rz0": 349, "rz1": 378, "n": 3, "rows": 15, "y0": 95.5, "rise": 2.2, "count": 48, "first": 0, "centerNum": 47.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348"]},
    upper: {"key": "upper", "name": "500 Level (Terrace)", "rx0": 262, "rx1": 323, "rz0": 382, "rz1": 443, "n": 3, "rows": 30, "y0": 134.3, "rise": 2.6, "count": 59, "first": 0, "centerNum": 0.5, "ids": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549", "550", "551", "552", "553", "554", "555", "556", "557", "558", "559"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "105", "151", "152", "153", "154", "155", "156", "201", "202", "203", "204", "205", "206", "207", "208", "278", "279", "280", "281", "282", "283", "301", "302", "303", "304", "344", "345", "346", "347", "348", "501", "502", "503", "504", "505", "506", "556", "557", "558", "559"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Saints): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "128", "row": 14}, {"L": "C", "sec": "117", "row": 12}, {"L": "D", "sec": "531", "row": 6}],
    football: [{"L": "A", "sec": "114", "row": 6}, {"L": "B", "sec": "114", "row": 20}, {"L": "C", "sec": "156", "row": 8}, {"L": "D", "sec": "546", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 600 Level (601–652) and End Zone Club are not modeled; the model has room for four levels.",
  sources: [
    { label: "RateYourSeats: Caesars Superdome sections", url: "https://www.rateyourseats.com/caesars-superdome/seating/sections" },
  ],
  events: [],
};
