# Sightline: project brief

Last updated 2026-12-15 (early morning). Upload this file to the Sightline Project's knowledge so every new chat starts with full context.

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
| Decision Log | claude.ai doc "2026-11-19_0326 Sightline Decision Log": https://claude.ai/artifact/9Ywx1hJVVvocqcdWq83Fbj |
| Project index | claude.ai artifact: https://claude.ai/artifact/7bdAEy89z4eeK2HosSeDD6 |
| Prototype | claude.ai artifact "Sightline Seat Compare": https://claude.ai/artifact/Qoip5azZYGZMRb3XCha3cN |
| Web and app mockups | claude.ai Design canvas "2026-12-14_0633 Sightline web and app mockups": https://claude.ai/artifact/BSo5JhuNTUnmPFkqCjwrSq (three directions: A Night Data, B Clean Ticket, C Field Guide) |
| Database | Supabase, not created yet (see open questions). Schema, migrations and seed are in the repo under `sightline/supabase/` |

## Current state

- 2026-11-25: Marc confirmed the gap from his own conversations (no one he talked to has seen side-by-side seat
  comparison on U.S. ticket sites) and chose to build the U.S. rollout.
- 2026-12-11: Raymond James Stadium (Tampa) added as the first stadium and first open-air venue.
- 2026-12-14: three web + phone app mockup directions made on a Design canvas (link above). Recommendation: B's
  comparison table for the real site.
- 2026-12-15: Marc asked to build every venue discussed: all remaining NBA/NHL arenas plus 15 concert arenas with no
  NBA/NHL tenant (picked from Billboard and Pollstar 2025–2026 year-end coverage). Pushed to `sightline`
  (commits 329170a and 48fa5a5). The site now has **61 venues** and 428 passing tests. It is not hosted yet.
- Venues built:
  - Florida (template): Kaseya Center, Kia Center, Benchmark International Arena, Amerant Bank Arena,
    VyStar Veterans Memorial Arena.
  - Wave 1 West: Chase Center, Crypto.com Arena, Ball Arena, T-Mobile Arena, Golden 1 Center, SAP Center,
    Honda Center, Climate Pledge Arena, Moda Center, Mortgage Matchup Center, Intuit Dome, Delta Center.
  - Wave 2 South and Mid-Atlantic: American Airlines Center, Toyota Center, Frost Bank Center, Paycom Center,
    Smoothie King Center, FedExForum, Bridgestone Arena, State Farm Arena, Spectrum Center, Lenovo Center,
    Capital One Arena.
  - Wave 3 Midwest: United Center, Fiserv Forum, Target Center, Grand Casino Arena, Enterprise Center,
    Gainbridge Fieldhouse, Little Caesars Arena, Rocket Arena, Nationwide Arena, PPG Paints Arena.
  - Wave 4 Northeast: TD Garden, Madison Square Garden, Barclays Center, UBS Arena, Prudential Center,
    KeyBank Center, Xfinity Mobile Arena.
  - Wave 5 concert arenas (no NBA/NHL tenant): Kia Forum, Moody Center, Ariat Arena (formerly Dickies),
    CFG Bank Arena, BOK Center, Yuengling Center, MGM Grand Garden Arena, Acrisure Arena, Gas South Arena,
    Allstate Arena, T-Mobile Center, KFC Yum! Center, Pechanga Arena, Mohegan Sun Arena, Sphere.
  - Stadium: Raymond James Stadium (concerts plus football).
  - Every U.S. NBA and NHL arena is now built.
- The 36 venues added 2026-12-15 have **no bundled events** and only an end-stage setup for the concert arenas
  (college basketball and AHL hockey setups not added). The Ticketmaster Discovery feed is the planned fix.
- Their models were built from RateYourSeats section lists plus one or two section pages per venue (head-on or
  behind-stage notes). Where only one ring's stage end was sourced, the other rings are aligned by angle; each
  venue's model notes say what is estimated. Weakest models (stage end or sections estimated): CFG Bank Arena,
  Acrisure Arena, Grand Casino Arena, Intuit Dome, Ariat Arena, Pechanga Arena. Moody Center and Sphere pages
  block automated reads on RateYourSeats; other sources were used.
- Engine changes: rings can carry an explicit `ids` list for irregular numbering (Target Center, Barclays,
  Gainbridge, Ariat, Yuengling, Intuit Dome, Sphere); ids ending `x<n>` are closed filler for the open stage
  end of a horseshoe ring (Mohegan Sun lower bowl, Sphere), unlabeled on the map. Migration
  `20261215000000_section_ids.sql` adds `levels.section_ids`.
- Visual check: United Center, Kia Forum, Sphere, Mohegan Sun and Intuit Dome rendered in headless Chrome with no
  page errors. Nobody has looked at them on a phone.
- Event lists are snapshots: Florida 2026-11-18, Chase Center 2026-11-21, waves 1 and 2 2026-11-25 (from
  RateYourSeats listings, all flagged "confirm before buying"), Raymond James Stadium 2026-12-11.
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
- Scope: all U.S. NBA and NHL arenas (done), top concert arenas without a team (wave 5, done), stadiums
  (Raymond James is the template). Amphitheaters and theaters need new geometry and are not started.
- A venue stores its seating bowl once; a "setup" per event type (end stage, football, basketball, hockey) sets the
  stage or playing surface, closed sections and floor layout.
- Revenue: affiliate commissions on ticket click-throughs first; premium price alerts second; licensing the
  compare widget to venues and teams later.
- Ticket prices: apply to Ticket Evolution or TicketNetwork for seat-level listings. StubHub is parked.
- Events feed: Ticketmaster Discovery API, to replace the snapshot lists.
- No team, venue or league logos anywhere. Every page says the models are approximate and not affiliated.

## Open questions

1. Supabase: the Quick Easy Claims org is at its limit of 2 free active projects. Pause or delete one (or
   upgrade), then create the "sightline" project and load `supabase/migrations` and `supabase/seed.sql`.
2. Hosting and domain: Vercel recommended. Run the SEO checklist before any deploy.
3. Validation: revenue math at low, mid and high traffic is still unwritten.
4. Name and domain check for "Sightline".
5. Ticket data partner application.
6. Move the code to its own private repo (and confirm no keys or secrets are committed).
7. Events feed: 36 venues have no events at all now; the Ticketmaster Discovery API is the biggest gap.
8. Model gaps: suites, loge boxes, courtside clubs; partial club rings; The Wall at Intuit Dome (drawn as normal
   sections); Sphere's dome screen and 400 Level; Delta Center's 500s/600s; estimated stage ends listed above.
9. Next venue types: stadiums (NFL/MLB) and amphitheaters (new fan-shaped geometry).
10. Missing Phase 2 and 3 items: written MVP list, budget and timeline, legal pages (privacy, terms, affiliate
    disclosure), design of the buy button and price alert prompt (see the mockup canvas).

## Working preferences (Marc)

- Concise and solution-first; recommend one fix with up to two alternatives.
- Timestamp every filename YYYY-MM-DD_HHMM. For batches, build one sample first and wait for OK (Marc waived this
  for the 2026-12-15 venue batch).
- Update artifacts in place at the same link; pin key deliverables; keep this Project's index updated at the end
  of each session.
- Suggest the best model for each task.
