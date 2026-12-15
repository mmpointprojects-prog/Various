import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const sofiStadium: Venue = {
  id: "sofi-stadium", name: "SoFi Stadium", city: "Inglewood", state: "CA", ceiling: 244, openAir: false,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 188, "rz0": 245, "rz1": 308, "n": 3, "rows": 30, "y0": 5, "rise": 1.5, "count": 25, "first": 0, "centerNum": 17.4, "ids": ["100", "101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124"]},
    middle: {"key": "middle", "name": "300 Level", "rx0": 192, "rx1": 219, "rz0": 312, "rz1": 339, "n": 3, "rows": 14, "y0": 56.5, "rise": 2.0, "count": 51, "first": 0, "centerNum": 35.5, "ids": ["300", "301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350"]},
    middle2: {"key": "middle", "name": "400 Level", "rx0": 223, "rx1": 259, "rz0": 343, "rz1": 379, "n": 3, "rows": 18, "y0": 90.5, "rise": 2.2, "count": 58, "first": 0, "centerNum": 28.5, "ids": ["400", "401", "402", "403", "404", "405", "406", "407", "408", "409", "410", "411", "412", "413", "414", "415", "416", "417", "418", "419", "420", "421", "422", "423", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "434", "435", "436", "437", "438", "439", "440", "441", "442", "443", "444", "445", "446", "447", "448", "449", "450", "451", "452", "453", "454", "455", "456", "457"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 263, "rx1": 322, "rz0": 383, "rz1": 442, "n": 3, "rows": 28, "y0": 135.9, "rise": 2.6, "count": 54, "first": 0, "centerNum": 23.0, "ids": ["504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549", "550", "551", "552", "553", "ux1", "ux2", "ux3", "ux4"]},
  },
  setups: {
    end: stadiumEndSetup(["116", "117", "118", "119", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "424", "425", "426", "427", "428", "429", "430", "431", "432", "433", "523", "524", "525", "526", "527", "528", "529", "530", "531"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Rams, Chargers): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "105", "row": 14}, {"L": "C", "sec": "100", "row": 12}, {"L": "D", "sec": "553", "row": 6}],
    football: [{"L": "A", "sec": "124", "row": 6}, {"L": "B", "sec": "124", "row": 20}, {"L": "C", "sec": "117", "row": 8}, {"L": "D", "sec": "514", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. Club Seats (106–118), Terrace Club (319–326) and the 200s (200–236, clubs and VIP) are not modeled separately; the model has room for four levels.",
  sources: [
    { label: "RateYourSeats: SoFi Stadium sections", url: "https://www.rateyourseats.com/sofi-stadium/seating/sections" },
  ],
  events: [],
};
