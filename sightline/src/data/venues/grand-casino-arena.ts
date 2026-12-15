import type { Venue } from '../../lib/types.ts';
import { endSetup, floor9, hockeySetup } from './shared.ts';

// Renamed from Xcel Energy Center (Sep 2025). Lower 101–126, Club C1–C14 and C18–C40, upper 201–230. 212 faces the stage head-on, so the stage sits at the 225–228 end.
// Event list: none bundled yet (added 2026-12-15); the planned Ticketmaster Discovery feed fills it.
export const grandCasino: Venue = {
  id: 'grand-casino-arena', name: "Grand Casino Arena", city: "St. Paul", state: 'MN', ceiling: 140,
  seatColors: [0x2b2f3a, 0x23262f, 0x8a8f99],
  levels: {
    lower: { key: 'lower', name: "100 Level", rx0: 46, rx1: 94, rz0: 104, rz1: 152, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 26, first: 101, centerNum: 123 },
    middle: { key: 'middle', name: "Club Level", rx0: 98, rx1: 112, rz0: 156, rz1: 170, n: 3.0, rows: 8, y0: 48.2, rise: 2.0, count: 37, first: 0, centerNum: 30, ids: ["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8", "C9", "C10", "C11", "C12", "C13", "C14", "C18", "C19", "C20", "C21", "C22", "C23", "C24", "C25", "C26", "C27", "C28", "C29", "C30", "C31", "C32", "C33", "C34", "C35", "C36", "C37", "C38", "C39", "C40"] },
    upper: { key: 'upper', name: "200 Level", rx0: 118, rx1: 140, rz0: 176, rz1: 198, n: 2.8, rows: 10, y0: 76.2, rise: 2.4, count: 30, first: 201, centerNum: 226.5 },
  },
  setups: {
    end: endSetup(["122", "123", "124", "C33", "C34", "C35", "225", "226", "227", "228"], floor9(14),
      "End stage: the stage sits at the 225–228 end, so 225–228, C33–C35 and the lower sections below them are closed. 212 faces the stage head-on."),
    hockey: hockeySetup("Hockey (Wild): the rink fills the floor. 204, 219, C6 and C26 sit between the blue lines."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '110', row: 10 }, { L: 'C', sec: '103', row: 8 }, { L: 'D', sec: '212', row: 4 }],
    hockey: [{ L: 'A', sec: '104', row: 3 }, { L: 'B', sec: '104', row: 12 }, { L: 'C', sec: '110', row: 8 }, { L: 'D', sec: '219', row: 4 }],
  },
  modelNotes: "Only the upper stage end is sourced (212 head-on); the lower and Club stage ends are aligned by angle and are estimates. The Club ring skips C15–C17. Upper rows (1–7 at 212, more elsewhere) are modeled as 10. Suites and Top Shelf Lounge are not modeled.",
  sources: [
    { label: "RateYourSeats: Xcel Energy Center sections", url: 'https://www.rateyourseats.com/xcel-energy-center/seating/sections' },
    { label: "RateYourSeats: Section 212 (head-on)", url: 'https://www.rateyourseats.com/xcel-energy-center/seating/sections/212' },
  ],
  events: [],
};
