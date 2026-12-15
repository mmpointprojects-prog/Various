# Sightline

Compare the view from up to four seats side by side before you buy concert or game tickets.
Pick a venue and an event, tap sections on the seat map, and each seat gets a 3D view of the stage or court,
plus distance, viewing angle, eye height, a sightline score and a sample price.

This version covers five Florida arenas plus Chase Center (San Francisco), the first sample of the U.S. rollout. The rollout list is in `docs/`.

| Venue | City | Setups |
| --- | --- | --- |
| Kaseya Center | Miami | Concerts, Heat basketball |
| Kia Center | Orlando | Concerts, Magic basketball, Solar Bears hockey |
| Benchmark International Arena | Tampa | Concerts, Lightning hockey |
| Amerant Bank Arena | Sunrise | Concerts, Panthers hockey |
| VyStar Veterans Memorial Arena | Jacksonville | Concerts, Icemen hockey |
| Raymond James Stadium | Tampa | Concerts, Buccaneers and bowl-game football |

## Run it

Needs Node 20 or newer.

```bash
cd sightline
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm test           # venue data, geometry and scoring checks
npm run typecheck
npm run build
npm run seed:sql   # regenerate supabase/seed.sql from the venue files
```

## How it's built

- **Next.js 14 + TypeScript.** Venue pages are generated at build time and refresh hourly.
- **three.js** draws the seat views. One WebGL renderer draws all four views in turn and copies each into its card,
  which keeps phones under their limit of live 3D canvases.
- **Supabase (optional).** With `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` set
  (see `.env.example`), each venue's event list is read from the `events` table. Without them the site uses the
  schedule bundled in the venue files.

```
src/
  app/                    pages: home (venue list) and /venues/[venueId]
  components/             CompareApp (the compare screen), SeatMap (SVG map)
  data/venues/            one file per venue + shared building blocks
  lib/geometry.ts         seating bowl shape, sections, seat positions
  lib/scoring.ts          sightline score, notes and sample prices
  lib/scene/              3D scene (VenueScene) and canvas textures
supabase/migrations/      database schema
supabase/seed.sql         generated from src/data/venues
tests/                    node:test checks on every venue
```

## How a venue is modeled

A venue stores its seating bowl once: two or three rings (lower, an optional middle club level, upper), each with its size, row count, rise per
row and section numbering. What changes from event to event is the **setup**:

- where the stage or playing surface is,
- which sections are closed (for example, behind an end stage),
- what's on the floor (standing sections, courtside seats, or nothing for hockey),
- for stadiums, the stage size (`stageScale`), the distance range used for scoring (`range`) and whether it's a day game (`daylight`).

A venue flagged `openAir` has no roof: sky and sun instead of a ceiling rig. Raymond James Stadium (Tampa) is the first one, with a football setup (field, goal posts, end-zone video boards) next to its end-stage concert setup.

Seats are spaced by distance around the bowl, so end and sideline sections come out the same width.

### Adding a venue

1. Copy one of the files in `src/data/venues/` and fill in the levels, setups, default seats and events.
   `shared.ts` has the end-stage, basketball and hockey setups and common floor layouts.
2. Add it to `src/data/venues/index.ts`.
   For irregular numbering, give the ring an `ids` list (first = 0, centerNum = the index at the stage end). Ids ending in `x<n>` (for example `100x3`) are filler for the open stage end of a horseshoe ring: keep them closed; the map leaves them unlabeled.
3. Run `npm test`. It checks that closed sections exist, default seats are open and in range, floor sections
   fit inside the bowl, and event setups exist.
4. Run `npm run seed:sql` if the database is in use.

## Database

`supabase/migrations/20261119000000_init.sql` creates `venues`, `levels`, `setups`, `floor_sections` and `events`,
all readable by the public and not writable from the browser (row level security). `supabase/seed.sql` loads the
the venues and their events, and can be run again safely to update them. `20261211000000_stadium_support.sql` adds the football setup and the open-air and scale columns. `20261215000000_section_ids.sql` adds `section_ids` for rings with irregular numbering.

The Supabase project isn't created yet: the account's organization is at its free-tier limit of two active
projects.

## Known limits

- Venue shapes, sizes and section positions are estimates from public seating charts, not measured drawings.
  Production accuracy needs official seat maps or a 3D vendor.
- Club rings, suites, loge boxes and a few small sections aren't modeled. Each venue lists what's missing on its page.
- Prices are samples. Real prices come once a ticket data partner (Ticket Evolution or TicketNetwork) is approved.
- Event lists are a snapshot of public schedules from 2026-11-18 (Raymond James Stadium: 2026-12-11). Events marked "confirm before buying" come from
  only one source.
- Raymond James Stadium: the 300 Level numbering (301–346) is inferred. Dirt events (Monster Jam, Supercross) and the Breakaway festival are not listed. Show times that sources disagree on are left blank.
- Not affiliated with any venue, team or ticket seller. No logos are used.

## Ticketmaster events

`scripts/tm-sync.ts` fills each venue's event list from the Ticketmaster Discovery API (free key from developer.ticketmaster.com).

1. Put the key in `.env.local` as `TICKETMASTER_API_KEY=...` (git ignores that file; never commit the key).
2. `npm run tm:match` finds each venue's Ticketmaster id and saves it in `src/data/ticketmaster-venues.json`.
   Venues it can't match are listed; set their `tmId` by hand with `"how": "manual"` (or leave them if Ticketmaster doesn't sell them, e.g. AXS venues).
3. `npm run tm:sync` pulls upcoming events into `src/data/events-ticketmaster.json`, which the site uses in place of the hand-made snapshots.
   With `SUPABASE_SERVICE_ROLE_KEY` (and the Supabase URL) set, it also writes them to the `events` table (migration `20261215010000_ticketmaster_events.sql`).
   Run it daily. One full run uses about one call per venue; the free key allows 5,000 a day.

Parking, suites and other add-ons, cancelled and past events, duplicates, and events no setup can show (monster trucks, rodeo, ice shows) are left out. Concerts and comedy use the end-stage setup.
Test without a key: `node --experimental-strip-types scripts/tm-sync.ts --fixtures tests/fixtures/ticketmaster --only kia-forum,chase-center` (then reset the two JSON files).
