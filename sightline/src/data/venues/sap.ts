import type { Venue } from '../../lib/types.ts';
import { endSetup, floor7, hockeySetup } from './shared.ts';

// Lower 101–128, upper 201–228. Midcourt/center ice: 101, 115, 201, 215. End stage near 118–121 (stage end centered on 122/222).
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const sap: Venue = {
  id: 'sap-center', name: "SAP Center", city: "San Jose", state: 'CA', ceiling: 140,
  seatColors: [0x6d75, 0x5a61, 0x1b1b1b],
  levels: {
    lower: { key: 'lower', name: '100 Level', rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 28, first: 101, centerNum: 122 },
    upper: { key: 'upper', name: '200 Level', rx0: 110, rx1: 150, rz0: 168, rz1: 208, n: 2.8, rows: 17, y0: 56, rise: 2.4, count: 28, first: 201, centerNum: 222 },
  },
  setups: {
    end: endSetup(["120", "121", "122", "123", "124", "221", "222", "223"], floor7(),
      "End stage: the stage sits near 118–121, so 120–124 and 221–223 are closed. Club sections 116 and 128 are the closest side seats; 224 is behind or beside the stage."),
    hockey: hockeySetup("Hockey (Sharks): the rink fills the floor. 101, 115, 201 and 215 are center ice. The Sharks shoot twice toward 203–206 and 207–209."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '108', row: 10 }, { L: 'C', sec: '127', row: 8 }, { L: 'D', sec: '208', row: 4 }],
    hockey: [{ L: 'A', sec: '101', row: 3 }, { L: 'B', sec: '101', row: 12 }, { L: 'C', sec: '108', row: 8 }, { L: 'D', sec: '215', row: 4 }],
  },
  modelNotes: "Club sections 7, 9, 21 and 23, the Penthouse suites and BMW lounge seats are not modeled. Lower rows are modeled as 24; upper sections run up to 17–21 rows.",
  sources: [
    { label: "RateYourSeats: SAP Center sections", url: 'https://www.rateyourseats.com/sap-center/seating/sections' },
    { label: "RateYourSeats: SAP Center seating guide (stage near 118–121)", url: 'https://rateyourseats.com/sap-center/seating' },
    { label: "RateYourSeats: Section 224 (behind/side stage)", url: 'https://www.rateyourseats.com/sap-center/seating/sections/224' },
  ],
  events: [
    { id: 'sap-1127', date: '2026-11-27', time: '1:00 PM', title: "Sharks vs. Golden Knights", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1205', date: '2026-12-05', time: '4:00 PM', title: "Sea Lions vs. Frost (PWHL)", type: 'PWHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1206', date: '2026-12-06', time: '7:30 PM', title: "Rush", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'sap-1208', date: '2026-12-08', time: '7:00 PM', title: "Sharks vs. Kraken", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1209', date: '2026-12-09', time: '7:00 PM', title: "Sea Lions vs. Torrent (PWHL)", type: 'PWHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1211', date: '2026-12-11', time: '7:00 PM', title: "Sharks vs. Kings", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1214', date: '2026-12-14', time: '7:00 PM', title: "Sharks vs. Canucks", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1219', date: '2026-12-19', time: '8:00 PM', title: "Wang Leehom", type: 'Concert', setup: 'end', confirmed: false },
    { id: 'sap-1226', date: '2026-12-26', time: '7:00 PM', title: "Sharks vs. Golden Knights", type: 'NHL', setup: 'hockey', confirmed: false },
    { id: 'sap-1227', date: '2026-12-27', time: '1:00 PM', title: "Sea Lions vs. Sirens (PWHL)", type: 'PWHL', setup: 'hockey', confirmed: false },
  ],
};
