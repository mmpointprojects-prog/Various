import type { Venue } from '../../lib/types.ts';
import { footballSetup, soccerSetup, stadiumEndSetup, stadiumFloor } from './shared.ts';

// NFL stadium. Rebuilt 2026-12-15 from the venue's published section list.
// Event list: filled by the Ticketmaster sync (scripts/tm-sync.ts).
export const bankOfAmericaStadium: Venue = {
  id: "bank-of-america-stadium", name: "Bank of America Stadium", city: "Charlotte", state: "NC", ceiling: 236, openAir: true,
  seatColors: [3817290, 3159101, 5922408],
  levels: {
    lower: {"key": "lower", "name": "100 Level", "rx0": 125, "rx1": 204, "rz0": 245, "rz1": 324, "n": 3, "rows": 36, "y0": 5, "rise": 1.5, "count": 40, "first": 0, "centerNum": 0.0, "ids": ["101", "102", "103", "104", "105", "106", "107", "108", "109", "110", "111", "112", "113", "114", "115", "116", "117", "118", "119", "120", "121", "122", "123", "124", "125", "126", "127", "128", "129", "130", "131", "132", "133", "134", "135", "136", "137", "138", "139", "140"]},
    middle: {"key": "middle", "name": "200 Level (end zones)", "rx0": 208, "rx1": 227, "rz0": 328, "rz1": 347, "n": 3, "rows": 10, "y0": 65.5, "rise": 2.0, "count": 56, "first": 0, "centerNum": 0.0, "ids": ["201", "202", "203", "204", "205", "206", "mx1", "mx2", "mx3", "mx4", "mx5", "mx6", "mx7", "mx8", "mx9", "mx10", "mx11", "mx12", "mx13", "mx14", "mx15", "mx16", "mx17", "224", "225", "226", "227", "228", "229", "230", "231", "232", "233", "234", "mx18", "mx19", "mx20", "mx21", "mx22", "mx23", "mx24", "mx25", "mx26", "mx27", "mx28", "mx29", "mx30", "mx31", "mx32", "mx33", "mx34", "252", "253", "254", "255", "256"]},
    middle2: {"key": "middle", "name": "Club and Terrace (300s)", "rx0": 231, "rx1": 259, "rz0": 351, "rz1": 379, "n": 3, "rows": 14, "y0": 91.5, "rise": 2.2, "count": 46, "first": 0, "centerNum": 45.0, "ids": ["307", "308", "309", "310", "311", "312", "313", "314", "315", "316", "317", "318", "319", "320", "321", "322", "323", "324", "325", "326", "327", "328", "329", "330", "331", "332", "333", "334", "335", "336", "337", "338", "339", "340", "341", "342", "343", "344", "345", "346", "347", "348", "349", "350", "351", "352"]},
    upper: {"key": "upper", "name": "500 Level", "rx0": 263, "rx1": 323, "rz0": 383, "rz1": 443, "n": 3, "rows": 28, "y0": 128.1, "rise": 2.6, "count": 54, "first": 0, "centerNum": 0.0, "ids": ["501", "502", "503", "504", "505", "506", "507", "508", "509", "510", "511", "512", "513", "514", "515", "516", "517", "518", "519", "520", "521", "522", "523", "524", "525", "526", "527", "528", "529", "530", "531", "532", "533", "534", "535", "536", "537", "538", "539", "540", "541", "542", "543", "544", "545", "546", "547", "548", "549", "550", "551", "552", "553", "554"]},
  },
  setups: {
    end: stadiumEndSetup(["101", "102", "103", "104", "138", "139", "140", "201", "202", "203", "204", "205", "206", "252", "253", "254", "255", "256", "307", "308", "309", "310", "348", "349", "350", "351", "352", "501", "502", "503", "504", "505", "551", "552", "553", "554"], stadiumFloor(),
      "Concert: the stage is modeled at one end zone (which end varies by tour; check the show's chart). The end-zone sections behind it are closed."),
    football: footballSetup("Football (Panthers, Charlotte FC): the field runs north to south."),
    soccer: soccerSetup("Soccer (Panthers, Charlotte FC): the pitch sits on the football field."),
  },
  defaults: {
    end: [{"L": "A", "sec": "F2", "row": 8}, {"L": "B", "sec": "121", "row": 14}, {"L": "C", "sec": "113", "row": 12}, {"L": "D", "sec": "528", "row": 6}],
    football: [{"L": "A", "sec": "111", "row": 6}, {"L": "B", "sec": "111", "row": 20}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "541", "row": 8}],
    soccer: [{"L": "A", "sec": "111", "row": 6}, {"L": "B", "sec": "111", "row": 20}, {"L": "C", "sec": "101", "row": 8}, {"L": "D", "sec": "541", "row": 8}],
  },
  modelNotes: "Levels and section numbers follow the stadium's published section list; the end zones are placed from the 50-yard-line sections. Gaps with no public seats (suite levels, open ends, outfield) are drawn empty. Row counts, level depths and heights are estimates. The 200 Level sits only in the end zones; Silver Club (308–323, 336–351) and Terrace (T sections) share the 300s ring and are labeled by number only. Registix Reserve is part of the 100 Level.",
  sources: [
    { label: "RateYourSeats: Bank of America Stadium sections", url: "https://www.rateyourseats.com/bank-of-america-stadium/seating/sections" },
  ],
  events: [],
};
