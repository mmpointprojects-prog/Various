import type { Venue } from '../../lib/types.ts';
import { basketballSetup, endSetup, floor9 } from './shared.ts';

// Plaza 101–118, Terrace 201–232. 101 is behind or beside the stage; 103–105 and 114–116 are the side seats for concerts, so the stage end is centered on 118/101.
// Event list: snapshot of RateYourSeats listings taken 2026-11-25; single source, so every event is flagged "confirm before buying".
export const fedexforum: Venue = {
  id: 'fedexforum', name: "FedExForum", city: "Memphis", state: 'TN', ceiling: 140,
  seatColors: [0x12173f, 0xe1233, 0x5d76a9],
  levels: {
    lower: { key: 'lower', name: 'Plaza Level (100)', rx0: 46, rx1: 96, rz0: 104, rz1: 154, n: 3.2, rows: 24, y0: 4, rise: 1.4, count: 18, first: 101, centerNum: 100.5 },
    upper: { key: 'upper', name: 'Terrace Level (200)', rx0: 112, rx1: 152, rz0: 170, rz1: 210, n: 2.8, rows: 20, y0: 56, rise: 2.4, count: 32, first: 201, centerNum: 200.5 },
  },
  setups: {
    end: endSetup(["118", "101", "231", "232", "201", "202"], floor9(14),
      "End stage: the stage sits at the 118/101 end, so 118, 101 and 231, 232, 201, 202 are closed. 104 and 115 are the best Plaza side seats."),
    basketball: basketballSetup("Basketball (Grizzlies): every section is open. 104–106 and 113–115 are center court on the Plaza Level, 207–210 and 223–226 on the Terrace."),
  },
  defaults: {
    end: [{ L: 'A', sec: 'F2', row: 6 }, { L: 'B', sec: '109', row: 10 }, { L: 'C', sec: '104', row: 8 }, { L: 'D', sec: '217', row: 4 }],
    basketball: [{ L: 'A', sec: 'CE', row: 1 }, { L: 'B', sec: '105', row: 12 }, { L: 'C', sec: '109', row: 8 }, { L: 'D', sec: '225', row: 4 }],
  },
  modelNotes: "Section list and stage end come from search results (the RateYourSeats section list could not be loaded) and TicketIQ. \"A\" sub-sections (103A, 107A, …), club boxes C1–C14 and suites are not modeled. No current event list was available on 2026-11-25.",
  sources: [
    { label: "RateYourSeats: Section 101 (behind/side stage)", url: 'https://rateyourseats.com/fedex-forum/seating/sections/101' },
    { label: "Gametime: FedExForum concert seating (sides 103–105, 114–116)", url: 'https://gametime.co/blog/fedexforum-concert-seating-chart-explained-the-best-place-to-sit' },
    { label: "TicketIQ: FedExForum seating chart (sections 101–118, 201–232)", url: 'https://blog.ticketiq.com/blog/fedex-forum-seating-chart-rows-seats-and-club-seats' },
  ],
  events: [

  ],
};
