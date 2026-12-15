import type { Venue } from '../../lib/types.ts';
import { footballSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const nrgStadium: Venue = {
  id: "nrg-stadium", name: "NRG Stadium", city: "Houston", state: "TX", ceiling: 208, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 211, "rz0": 245, "rz1": 331, "n": 3, "rows": 34, "y0": 5, "rise": 1.5, "count": 40, "first": 0, "centerNum": 15.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"]},
    middle: {"key": "middle", "name": "Club Level (300s)", "rx0": 215, "rx1": 243, "rz0": 335, "rz1": 363, "n": 3, "rows": 12, "y0": 62.5, "rise": 2.2, "count": 56, "first": 0, "centerNum": 22.0, "ids": ["301", "302", "303", "304", "305", "306", "307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "352", "353", "354", "355", "356"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 247, "rx1": 323, "rz0": 367, "rz1": 443, "n": 3, "rows": 30, "y0": 94.7, "rise": 2.6, "count": 52, "first": 0, "centerNum": 20.0, "ids": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549", "550", "551", "552"]},
  },
  setups: {
    end: stadiumEndSetup(["113", "114", "115", "116", "117", "118", "119", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "517", "518", "519", "520", "521", "522", "523", "524", "525"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Texans): the field runs north to south."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "136", "row": 14}, {"L": "C", "sec": "128", "row": 12}, {"L": "D", "sec": "547", "row": 6}],
    football: [{"L": "A", "sec": "126", "row": 6}, {"L": "B", "sec": "126", "row": 20}, {"L": "C", "sec": "116", "row": 8}, {"L": "D", "sec": "508", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 600s (601–652), Chairman's and Director's clubs and field seats are not modeled.",
  sources: [
    { label: "RateYourSeats: NRG Stadium sections", url: "https://www.rateyourseats.com/nrg-stadium/seating/sections" },
  ],
  events: [],
};
