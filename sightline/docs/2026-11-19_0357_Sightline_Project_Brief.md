# Sightline: project brief

Last updated 2026-12-15 (4 a.m.). Upload this file to the Sightline Project's knowledge so every new chat starts with full context.

## What Sightline is

A website (and later an app) for concertgoers and sports fans. You pick a venue and an event, choose up to four
seats on the seat map, and see the view from each seat side by side: a 3D view of the stage or court, distance,
viewing angle, eye height, a 0–100 sightline score and a price. Ticket sites show one seat's view at a time;
the side-by-side comparison is the point.

Owner: Marc. Working name "Sightline" (not yet checked for trademark or domain). Rule from Marc (2026-11-18):
don't name products we're working on without discussing it with him first.

## Where things live

| Item | Location |
| --- | --- |
| Website code | GitHub `mmpointprojects-prog/Various`, branch `sightline`, folder `/sightline` (public repo for now) |
| Rollout list | `sightline/docs/2026-11-21_1320_US_Arena_Rollout.csv` (every venue, wave, status) |
| Ticket-site venue list | claude.ai Sheet "2026-12-14_2353 Sightline ticket-site venue list": https://claude.ai/artifact/4NfTXxxLfhGEXpC3Kr5Xte |
| Decision Log | claude.ai doc "2026-11-19_0326 Sightline Decision Log": https://claude.ai/artifact/9Ywx1hJVVvocqcdWq83Fbj |
| Project index | claude.ai artifact: https://claude.ai/artifact/7bdAEy89z4eeK2HosSeDD6 |
| Prototype | claude.ai artifact "Sightline Seat Compare": https://claude.ai/artifact/Qoip5azZYGZMRb3XCha3cN |
| Web and app mockups | claude.ai Design canvas "2026-12-14_0633 Sightline web and app mockups": https://claude.ai/artifact/BSo5JhuNTUnmPFkqCjwrSq (three directions: A Night Data, B Clean Ticket, C Field Guide) |
| Ticketmaster sync | `sightline/scripts/tm-sync.ts` (`npm run tm:match`, `npm run tm:sync`); how-to in `sightline/README.md` |
| Database | Supabase, not created yet (see open questions). Schema, migrations and seed are in the repo under `sightline/supabase/` |

## Current state

- 2026-11-25: Marc confirmed the gap from his own conversations (no one he talked to has seen side-by-side seat
  comparison on U.S. ticket sites) and chose to build the U.S. rollout.
- 2026-12-11: Raymond James Stadium (Tampa) added as the first stadium and first open-air venue.
- 2026-12-14: three web + phone app mockup directions made on a Design canvas (link above). Recommendation: B's
  comparison table for the real site.
- 2026-12-15: Marc asked to build every venue discussed: all remaining NBA/NHL arenas plus 15 concert arenas with no
  NBA/NHL tenant (picked from Billboard and Pollstar 2025–2026 year-end coverage). Pushed to `sightline`
  (commits 329170a and 48fa5a5), bringing the site to 61 venues.
- 2026-12-15 (later, separate chat): Marc asked to build every venue on the ticket-site venue list, no samples.
  Pushed to `sightline` (commits 86ac587, d1222d3, bd747f9). The site now has **208 venues** and 1,457 passing tests.
  It is not hosted yet.
  - Wave 6: 18 more concert arenas (Michelob ULTRA, Viejas, Toyota Arena, Desert Diamond, Simmons Bank, CHI Health,
    Rupp, Food City Center, Legacy, Bon Secours, Greensboro Coliseum, Van Andel, PPL Center, Giant Center, Amica
    Mutual, MVP, Addition Financial, Save Mart). CHI Health, Legacy, PPL and Giant Center section ranges are estimated.
  - Wave 7: 79 stadiums (29 NFL, 29 MLB, 21 MLS). New `soccer` and `baseball` setups (pitch, ballpark field,
    home-plate scoring); migration `20261215010000_soccer_baseball.sql`. **Placeholder layouts**: generic 100/200/300
    numbering on a standard bowl, not checked against each stadium's chart.
  - Wave 8: 50 amphitheaters as fan-shaped pavilion + lawn (rings with closed filler on the stage side, like Sphere).
    **Placeholder layouts**: sections 101–105 + Lawn 1–5, except Red Rocks (rows) and Hollywood Bowl (boxes/benches).
  - Renames applied: SCANA Energy Amphitheatre at Lakewood; Meadows Music Theatre (Hartford).
- 2026-12-15 (3 a.m.): **Ticketmaster event sync built**, waiting on Marc's API key (Ticketmaster is reviewing his
  sign-up). Pushed to `sightline` (commit 545690d plus a migration rename).
  - `npm run tm:match` finds each venue's Ticketmaster id (saved in `src/data/ticketmaster-venues.json`; renamed or
    AXS-only venues may need a manual id). `npm run tm:sync` pulls upcoming events into
    `src/data/events-ticketmaster.json`, which the site uses in place of the hand-made snapshots; with a Supabase
    service key it also writes the `events` table (migration `20261215020000_ticketmaster_events.sql` adds
    `ticket_url` and `source`).
  - Left out: parking, suites and other add-ons, cancelled and past events, duplicates, and events no setup models
    (monster trucks, rodeo, ice shows). Concerts and comedy use the end stage; rescheduled or postponed events are flagged.
  - Each Ticketmaster event shows a "Tickets on Ticketmaster" button. The Impact affiliate id is not wired in yet.
  - Tested with fixtures shaped like the documented API responses (7 new tests, 1,464 total); not yet run against
    the live API. Run it daily once the key arrives (about one call per venue; the free key allows 5,000 a day).
- 2026-12-15 (4 a.m.): **105 of the 129 placeholder stadiums and amphitheaters rebuilt from their published section
  lists** (RateYourSeats; Jones Beach from A View From My Seat). Pushed to `sightline` (b48fe74, f7e4c5e, 354e627).
  - 36 amphitheaters: real tiers and section names (front to back), lawn as GA. Row counts and tier depths estimated.
  - 27 NFL stadiums: real levels (up to four), sideline suite gaps and open ends drawn empty, field orientation from
    the published 50-yard-line sections; domes drawn indoors. Concert stage end is still a choice (varies by tour).
  - 26 MLB ballparks: seats run foul pole to foul pole with an open outfield; home plate from the published
    behind-the-plate sections (estimated at Coors, Comerica, Target Field, Tropicana, Nationals, loanDepot).
    Dodger Stadium uses its odd/even numbering out from home plate.
  - 16 MLS stadiums: real levels, partial upper decks on the correct sideline where published.
  - Still placeholders (24): The Gorge, Xfinity Center, Huntington Bank Pavilion, Hollywood Casino Amph., Chastain,
    Walnut Creek, Daily's Place, Orion, Farm Bureau Live, Meadows, Greek Theatre, FivePoint, Red Rocks, Hollywood Bowl,
    AT&T Stadium, M&T Bank Stadium, Camden Yards, Sutter Health Park, Petco Park, ScottsMiracle-Gro Field,
    Inter&Co Stadium, Dick's Sporting Goods Park (pages block automated reads or list nothing usable), and
    Children's Mercy Park and PayPal Park (single-tier; the model needs one-ring support). Reasons are in the rollout CSV.
  - Engine: filler (no-seat) slots are always closed, drawn empty in open-air venues and blank on the map; an optional
    second middle ring (`middle2`, migration `20261215030000_middle2_ring.sql`) allows four seated levels.
  - Visual check: PNC Bank Arts Center, Dodger Stadium and Q2 Stadium rendered in headless Chrome with no page errors.
- Until the first sync runs, 183 venues have no events. The concert arenas from 2026-12-15 only have an end-stage
  setup (college basketball and AHL hockey setups not added), so their games will be left out of the feed.
- Arena models from 2026-12-15 were built from RateYourSeats section lists plus one or two section pages per venue.
  Weakest models (stage end or sections estimated): CFG Bank Arena, Acrisure Arena, Grand Casino Arena, Intuit Dome,
  Ariat Arena, Pechanga Arena.
- Engine changes: rings can carry an explicit `ids` list for irregular numbering; ids ending `x<n>` are closed filler
  for the open stage end of a horseshoe ring, unlabeled on the map. Migration `20261215000000_section_ids.sql`.
- Visual checks in headless Chrome (no page errors): United Center, Kia Forum, Sphere, Mohegan Sun, Intuit Dome,
  Yankee Stadium, Lumen Field, Red Rocks, Michelob ULTRA, and the Chase Center event bar with a ticket link.
  Nobody has looked at the site on a phone.
- Hand-made event snapshots: Florida 2026-11-18, Chase Center 2026-11-21, waves 1 and 2 2026-11-25, Raymond James
  Stadium 2026-12-11.
- Prices are modeled samples (must be labeled as samples or hidden before any public launch). Scores come from
  a formula in `src/lib/scoring.ts`.

### Raymond James Stadium: what was built and what is a guess

- Three rings: 100 Level (sections 102–151), 200 Level club (201–245), 300 Level (301–346).
- Concert setup: stage in the north end zone (stage scaled 1.7x), field floor in 12 blocks; football setup with
  a daytime sky.
- Guesses to check later: the 300 Level numbering (301–346); ring sizes and heights; suites, the pirate ship and
  club interiors aren't modeled.

## Competition (checked 2026-11-21 to 11-25)

- 3D Digital Venue (Barcelona, since 2012): sells 3D seat views to ticket sellers and venues. Its fan site,
  Seat Seven, shows one panorama per section; no side-by-side compare, scores or prices found. It also publishes
  per-section 3D views for Sphere.
- Ticketmaster Virtual Venue: has a real "Compare Seats" feature (up to 3 sections), confirmed only on UK club
  ticketing sites. Not seen on U.S. event pages.
- Sightline's angle: a neutral, cross-seller comparison with a score and prices.

## Key decisions (details and reasons in the Decision Log)

- Website first, native app later (React Native/Expo can reuse the logic).
- Stack: Next.js 14 + TypeScript, three.js for 3D, Supabase for data.
- Scope: all U.S. NBA and NHL arenas, top concert arenas, NFL/MLB/MLS stadiums and top amphitheaters are built
  (stadiums and amphitheaters as placeholder layouts). Theaters and clubs are not started.
- A venue stores its seating bowl once; a "setup" per event type (end stage, basketball, hockey, football, soccer,
  baseball) sets the stage or playing surface, closed sections and floor layout.
- Revenue: affiliate commissions on ticket click-throughs first; premium price alerts second; licensing the
  compare widget to venues and teams later.
- Ticket prices: apply to Ticket Evolution or TicketNetwork for seat-level listings. StubHub is parked. The
  Ticketmaster key gives events and ticket links only, not seat prices.
- Events feed: Ticketmaster Discovery API (sync built 2026-12-15, waiting on the key). AXS-only venues will need
  another source.
- No team, venue or league logos anywhere. Every page says the models are approximate and not affiliated.

## Open questions

1. Supabase: the Quick Easy Claims org is at its limit of 2 free active projects. Pause or delete one (or
   upgrade), then create the "sightline" project and load `supabase/migrations` and `supabase/seed.sql`.
2. Hosting and domain: Vercel recommended. Run the SEO checklist before any deploy. The daily Ticketmaster sync
   needs a scheduler there (Vercel cron or a GitHub Action) once hosting is chosen.
3. Validation: revenue math at low, mid and high traffic is still unwritten.
4. Name and domain check for "Sightline".
5. Ticket data partner application.
6. Move the code to its own private repo (and confirm no keys or secrets are committed).
7. Ticketmaster: when the key is approved, put it in `.env.local`, run `npm run tm:match` (fix unmatched venues by
   hand), then `npm run tm:sync`. Link the Impact affiliate id so ticket clicks earn commission.
8. Finish the 24 remaining placeholder layouts (list above): needs another readable source per venue, and one-ring
   support for single-tier stadiums. Row counts on rebuilt stadiums and amphitheaters are still estimates.
9. Add college basketball and AHL hockey setups to concert arenas that host them, so those games appear.
10. Model gaps: suites, loge boxes, courtside clubs; partial club rings; The Wall at Intuit Dome (drawn as normal
    sections); Sphere's dome screen and 400 Level; Delta Center's 500s/600s; estimated stage ends listed above.
11. Missing Phase 2 and 3 items: written MVP list, budget and timeline, legal pages (privacy, terms, affiliate
    disclosure), design of the buy button and price alert prompt (see the mockup canvas).

## Working preferences (Marc)

- Concise and solution-first; recommend one fix with up to two alternatives.
- Timestamp every filename YYYY-MM-DD_HHMM. For batches, build one sample first and wait for OK (Marc waived this
  for the 2026-12-15 venue batches).
- Update artifacts in place at the same link; pin key deliverables; keep this Project's index updated at the end
  of each session.
- Suggest the best model for each task.
