import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const lucasOilStadium: Venue = {
  id: "lucas-oil-stadium", name: "Lucas Oil Stadium", city: "Indianapolis", state: "IN", ceiling: 226, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 203, "rz0": 245, "rz1": 323, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 53, "first": 0, "centerNum": 52.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140", "141", "142", "143", "144", "145", "146", "147", "148", "149", "150", "151", "152", "153"]},
    middle: {"key": "middle", "name": "300 Level (Club)", "rx0": 207, "rx1": 232, "rz0": 327, "rz1": 352, "n": 3, "rows": 12, "y0": 62.5, "rise": 2.0, "count": 46, "first": 0, "centerNum": 45.5, "ids": ["304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349"]},
    middle2: {"key": "middle", "name": "400 Level", "rx0": 236, "rx1": 270, "rz0": 356, "rz1": 390, "n": 3, "rows": 16, "y0": 92.5, "rise": 2.2, "count": 53, "first": 0, "centerNum": 52.0, "ids": ["401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 274, "rx1": 323, "rz0": 394, "rz1": 443, "n": 3, "rows": 22, "y0": 133.5, "rise": 2.6, "count": 46, "first": 0, "centerNum": 45.5, "ids": ["504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "149", "150", "151", "152", "153", "304", "305", "306", "307", "346", "347", "348", "349", "401", "402", "403", "404", "449", "450", "451", "452", "453", "504", "505", "506", "507", "546", "547", "548", "549"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Colts): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "126", "row": 14}, {"L": "C", "sec": "116", "row": 12}, {"L": "D", "sec": "526", "row": 6}],
    football: [{"L": "A", "sec": "113", "row": 6}, {"L": "B", "sec": "113", "row": 20}, {"L": "C", "sec": "153", "row": 8}, {"L": "D", "sec": "538", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 200s (204–249) and 600s (604–646) are not modeled; the model has room for four levels. Captain's Landing and field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: Lucas Oil Stadium sections", url: "https://www.rateyourseats.com/lucas-oil-stadium/seating/sections" },
  ],
  events: [],
};
