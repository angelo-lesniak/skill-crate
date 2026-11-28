# Builders, factory and city games, simulation, calm play

Question: what do acclaimed builder, factory, city, simulation and calm games
teach that a coding agent can apply when it designs or builds a game?
It shaped the game-design skill's `references/builders.md` and
`references/calm.md` (principles only, no game names there). Researched
November 2026.

Confidence: **high** = developer account plus confirming practice or data;
**medium** = one developer account; **low** = secondary or inferred.
Evidence: **dev** = developer account; **meas** = measured (game data,
community-documented numbers); **critic** = critic or journalist opinion.
Inference is marked *(inference)*.

Dropped: Satisfactory (developer interviews blocked to fetching; only search
snippets, not cited). Stardew Valley has few design statements on record;
kept with one source.

## Per game

### Factorio (Wube)
- **Each step relieves the last chore.** The normal order is hand mining,
  then automated mining, logistics, production, science; each step feels like
  relief from a previous chore. A tutorial that forced assemblers in the first
  minutes broke that order and was removed: the "fundament on which it was
  built was wrong" [3]. high, dev.
- **Production needs consumption.** "Consumption is the intent of
  Production": items go to research, construction and defence; the open
  question was how to teach "never having enough" [2]. medium, dev.
- **Tested, deterministic, data-driven.** Content is prototypes in Lua data
  files, loaded in stages that mods can amend [6]. Integration tests load the
  base data, build a small map, run updates, check conditions, and compare a
  CRC against presaved values for determinism [1]. Later: test-first
  development and end-to-end GUI tests that click through real layers;
  "feels slower but it is actually faster" [5]. Tutorial testing "caught a lot
  of corner cases where players can become stuck"; objectives must not depend
  on reading story text [4]. high, dev.

### Anno 1800 (Ubisoft Blue Byte)
- **Tiers turn needs into chains.** The loop is "fulfillments of needs"; each
  residential tier unlocks buildings for longer chains and has harder demands,
  a "natural difficulty curve"; more residents of a tier unlock more
  buildings; each tier supplies the workforce its own factories need [7].
  high, dev.
- **Two need groups, two valid styles.** Population needs drive growth and
  tier advance; happiness needs only drive mood (strikes and riots when low,
  bonuses when high). Advancing no longer requires happy residents, so
  altruistic and exploitative play are both valid; happiness is tracked per
  island and tier and shown as five named states plus portraits [8].
  high, dev.

### Cities: Skylines (Colossal Order)
- **Traffic is the core problem**, "one of the most important" and hardest
  systems, reworked repeatedly; free lane changes caused gridlock and were
  pulled back [9]. high, dev.
- **Bounded agents.** Simulated vehicles are capped; citizens not travelling
  cost nothing; routes are scored by congestion, speed and direction [9].
- **Safety valve that also fixes the display.** Gridlocked vehicles despawn
  ("teleport") home; playtests showed newcomers overwhelmed by network-wide
  jams, and without it the congestion overlay painted everything red and hid
  the real bottleneck. A mod disables it for challenge seekers [9].
  high, dev.

### Frostpunk (11 bit studios)
- **Every system serves the theme.** Simulation, tech tree, laws and art are
  each checked for whether they "converge on the central themes"; hope came
  from research into survival accounts [10]. Mood links art and gameplay from
  the start [13]. high, dev.
- **Moral weight from sequence and scarcity.** Laws were first prompted by
  events; that removed agency, so the Book of Laws let players choose when,
  and ordered laws so each is "a little bit more than the previous one"
  (creeping normality) [10]. Scenario lesson: a small, irreplaceable
  population made each death count but removed the moral choices and made
  the game too easy; scarcity was redesigned in; "You can empathize with mere
  numbers" [12]. high, dev.
- **No judging, always a way out.** No perfect answer; the game only signals
  when a line is crossed [13]. "There always has to be a good way out" or
  it's "cheating" the player; tragedy on failure stays [11]. high, dev.
- **Concept-first scenarios**, one or two sentences, prototyped cheaply
  several times before production [12]. Gameplay is data-driven [14]
  (talk listing only). medium, dev.

### RimWorld (Ludeon)
- **A story generator, not a game.** "The real engine of story is the
  gameplay systems themselves"; overlapping long incidents (sieges, fallout,
  slow fires) make the best stories [15]. Framing it as a story generator
  opened mechanisms like the storyteller [16]. high, dev.
- **Storyteller paces events.** Events are drawn from a categorized
  database using a few colony statistics; it eases off as population drops:
  "tries to hurt but not kill the colony" [15]. Documented: three
  storytellers (tension curve, spaced disasters, random); threat scales with
  wealth and colonists; an adaptation score rises over time and falls after
  losses; difficulty scales threats 10 % to 220 %, including a Peaceful
  setting [17]. high, dev + meas.
- **Small, legible cast.** Simplified characterization that changes
  gameplay; generated family ties add weight [15]. Withholding and shipping
  without "critical" features worked [16]. medium, dev.

### Stardew Valley (ConcernedApe)
- **Rewards at a human pace.** Barone says many games give positive feedback
  too fast; the game "doles out those kinds of rewards at a human pace";
  players call it therapeutic, which he did not design for [18].
  low-medium, dev.

### Animal Crossing (Nintendo)
- **Daily rhythm on the real clock.** Daily stock, shop hours and seasons;
  the game needs elements "that inspire players to play every day"; dungeons,
  bosses and an ending were removed; "none of the things in the game are
  compulsory. Players can go at their own pace"; communication was the core
  from the start [19]. high, dev.

### Dorfromantik (Toukana)
- **One satisfying core action, purpose layered on.** Tile placement was
  chosen for being simple and scalable; quests ("demands") give it purpose,
  counted so they are easy to read; "the interaction the player does the most
  has to feel as satisfying as possible"; animations kept from breaking the
  calm; nothing "too punishing for someone just building for aesthetics"
  [20]. Prototype players found it calming and the team leaned into it [21].
  high, dev.

### Townscaper (Oskar Stålberg)
- **No score keeps eyes on the world.** "When you keep score, you play to the
  score"; the visuals and joy of creation are the point; "radically casual":
  place, remove, colour, with a clear "division of labor between the user and
  the algorithm" [22]. high, dev.
- **The algorithm does detail and may fail quietly.** Wave function collapse
  picks valid modules per cell; rare features (gardens) follow learnable
  rules; failures pass silently ("allowed to fail silently"); fourth game in
  a line of small shipped steps [23]. high, dev.

### Mini Metro / Mini Motorways (Dinosaur Polo Club)
- **Scope as design.** Hard constraints (no hand-built levels, no heavy art);
  prototyped in a two-day jam, the jam limit used as a filter; balance
  "turned out to be more complex than anticipated" [24]. high, dev.
- **Toy first, narrow control.** A rough toy simulation before design (four
  months to find Mini Motorways' toy); players control roads, not buildings
  or cars: "They don't control a lot of things"; watching busy agents
  ("Wuselfaktor") is satisfying in itself; upgrades come later for depth;
  restart any time [25]. UI designed from "what is the game about?", beauty
  by elimination [26]. high, dev.

### Oxygen Not Included (Klei)
- **Discovery, made informed.** Gas and temperature setups cannot be known to
  work without trying, so data is visualized for an informed guess: "Make the
  thing understandable enough so they feel like they have a choice"; leave
  room for error and make failure fun [27]. Minimal hand-holding protects the
  pleasure of figuring things out [28]. medium, dev.

### Opus Magnum and other Zachtronics games
- **Histograms, not leaderboards.** Any solution that meets the spec counts;
  arbitrary metrics (speed, size, instruction count, area) turn degenerate
  optimisation into gameplay; distributions instead of top-100 lists because
  the top copies the best solution; friend boards, fan-kept global boards;
  "very cheap to add", shipped by default since SpaceChem [29]. Built-in GIF
  export for sharing; short story text helps every skill level progress [30].
  high, dev.

## Recurring principles

Ranked by games sharing them, then evidence strength.

1. **The simulation tells the story; every system serves the theme.**
   (Frostpunk, RimWorld, Anno, Mini Metro, Dorfromantik, Animal Crossing,
   Townscaper; high.) Rule: each resource, meter and law names the feeling
   or theme it carries; one that carries none is cut. Agent produces a table
   `system -> feeling -> theme`; a row with an empty cell is cut.
   Story beats come from system events and their overlaps, not scripts.

2. **Progression answers a felt need.** (Factorio, Anno, Frostpunk,
   Mini Motorways; high.) Each unlock relieves a chore the player already
   felt or meets a demand the last tier created; production exists to be
   consumed. Agent produces: production chains, tiers and unlocks in a data
   file (items, recipes with rates, tier, consumers). A headless check
   asserts: every tier is reachable from earlier outputs; every produced item
   has a consumer; no recipe cycle multiplies output; a seeded bot sim keeps
   every stock within bounds (no runaway, no permanent starvation); each
   unlock appears after the need it answers is first raised.

3. **Hurt, don't kill: failure is slow, visible and reversible.**
   (RimWorld, Cities: Skylines, Frostpunk, Mini Motorways, Anno, Dorfromantik,
   ONI; high.) Agent produces: a pressure controller that reads a few state
   statistics and eases after losses; a safety valve for any cascading
   failure. Checks: from each seeded crisis state a search or scripted bot
   finds a way out; a neglectful bot declines over minutes, not seconds; no
   cascade spreads across the whole map in one step.

4. **Show the bottleneck.** (Cities: Skylines, ONI, Anno, Frostpunk,
   Mini Metro; high.) Every hidden variable that can hurt the player has a
   view (overlay, meter, named state). Check: a seeded scenario with exactly
   one bottleneck; the overlay highlights it and only it; mood or need states
   use a few named levels, not raw numbers alone.

5. **Several valid styles; no judged or dominant option.** (Frostpunk,
   Anno, Zachtronics, Dorfromantik, RimWorld difficulty; high.) Split needs
   that gate progress from needs that only change mood; give the "right"
   choice a real cost. Agent runs one bot per style (efficient, generous,
   aesthetic); each can finish; none dominates on every metric; no text
   scolds a choice (the game may only signal a crossed line).

6. **Calm is a design, not an absence.** (Townscaper, Dorfromantik, Animal
   Crossing, Stardew, Mini Metro, RimWorld Peaceful; high.) Remove timers,
   scores or fail states where they pull eyes off the world; keep one tactile
   action that feels good every time; pace rewards slowly; offer optional
   goals that never punish aesthetic play. Agent checks: calm mode has no
   timer and no loss state; the most frequent action has feedback constants
   with tests; rewards per minute stay inside a set range, not front-loaded.
   *(inference)* daily novelty invites return; nothing decays while away.

7. **Narrow control, the system does detail.** (Townscaper, Mini Motorways,
   RimWorld, Dorfromantik; high.) Few verbs; the procedural layer fills in.
   Agent checks: verb count stated in the concept; every legal placement
   yields a valid result or degrades silently, never a crash or a blocked
   state; rare outcomes follow learnable rules (a test reproduces them).

8. **Prototype the toy; scope cuts are design.** (Mini Metro, Townscaper,
   RimWorld, Frostpunk; high.) Concept in one or two sentences; a rough
   simulation that is satisfying to watch before goals, upgrades or story;
   upgrades only after the toy works. Agent produces the toy build first and
   a cut list.

9. **Content as data; deterministic scenario tests.** (Factorio high;
   Frostpunk medium.) Agent produces: data files for content; scenario tests
   that build a tiny world, run N ticks, assert conditions; a golden state
   hash per seed; a search for stuck states in the tutorial and early game.

10. **Optimisation as play.** (Zachtronics; Factorio's "never enough"
    adjacent; high for one studio.) Accept any solution meeting the spec;
    score it on two or three independent metrics; show where it falls in a
    distribution. Check: metrics computed headless per solution; no single
    solution is best on all metrics in the bundled set.

11. **Teach by order and discovery.** (Factorio, ONI; high.) Already in the
    skill; adds: objectives readable without story text.

## What does not transfer, scaled down

- **Huge agent counts** (city-scale traffic): cap simulated agents, abstract
  the rest; count-of-agents is a constant with a performance test.
- **Long tier trees** (Anno's five plus two tiers): two or three tiers,
  6-12 items; still data-driven and simulated.
- **Large storyteller databases**: a small event deck (10-20 cards) with
  categories and a tension curve; overlaps tested by seed.
- **Global histograms** need many online players: ship a distribution made
  by bots of varied skill, or personal best plus par values. No network.
- **Real-time clock rhythm**: in-game days; nothing lost while away.
- **Real-time wave function collapse, hand-crafted 3D worlds, multiplayer
  lockstep, mod APIs**: out of scope; a small grid with adjacency rules gives
  the "algorithm does detail" effect.
- **Moral writing and calm "feel"** cannot be checked by an agent: list them
  for a human playtest, with the system table from principle 1 as context.
- **Years of Early Access tuning**: replaced by seeded bot sims; balance was
  harder than planned even for small teams [24], so budget for it.

## What the skill took

In `references/builders.md`:

- A table of system, feeling, and theme; story beats from system events;
  a small event deck instead of a storyteller (principle 1, scaled-down
  list).
- Chains, recipes, tiers, and consumers as data with headless checks;
  each unlock after the need it answers (principle 2).
- Two or three tiers and 6 to 12 items; scenario tests with a state hash
  per seed (principle 9, scaled-down list).
- Hurt, don't kill: pressure that eases after a loss, a safety valve,
  bots out of each seeded crisis (principle 3).
- A view for every hidden variable that can hurt; a seeded bottleneck
  scenario; named levels for needs and moods (principle 4).
- Needs that gate progress split from needs that change mood; one bot
  per style, none winning on every metric, no scolding text
  (principle 5).
- Few verbs, every legal placement valid (principle 7).
- Optimisation as play: any solution meeting the goal, two or three
  metrics, placed among bot solutions (principle 10).
- A cap on simulated agents with a performance test (scaled-down list).

In `references/calm.md`:

- Calm is designed, not an absence; one tactile action that feels good
  every time; rewards at a human pace in a set range; optional goals
  never punish playing for looks (principle 6).
- No score that pulls the eye from the world (Townscaper).
- Checks: no timer and no loss state in calm mode; nothing changes while
  the game is closed (principle 6, scaled-down list).

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Friday Facts #60: Tests all around | Tomas, Wube | dev | 2014-11-14 | https://factorio.com/blog/post/fff-60 |
| 2 | Friday Facts #284: 0.17 experimental | Abregado, kovarex, Wube | dev | 2019-03-01 | https://cf-www.factorio.com/blog/post/fff-284 |
| 3 | Friday Facts #327 | kovarex, Wube | dev | 2019-12-27 | https://factorio.com/blog/post/fff-327 |
| 4 | Friday Facts #342: The new old tutorial | Abregado, Wube | dev | 2020-04-10 | https://cf-www.factorio.com/blog/post/fff-342 |
| 5 | Friday Facts #366: The only way to go fast, is to go well! | kovarex, Wube | dev | 2021-06-18 | https://factorio.com/blog/post/fff-366 |
| 6 | Data lifecycle (Lua API docs) | Wube | dev | current | https://lua-api.factorio.com/latest/auxiliary/data-lifecycle.html |
| 7 | DevBlog: Residential Tiers | C. Schneider, M. Reinher, Ubisoft Blue Byte | dev | 2018-02-22 | https://www.anno-union.com/en/devblog-residential-tiers/ |
| 8 | DevBlog: Happiness | Jan Dungel, Ubisoft Blue Byte | dev | 2018-07-19 | https://www.anno-union.com/en/devblog-happiness/ |
| 9 | Game Design Deep Dive: Traffic systems in Cities: Skylines | A. Lehto, D. Morello, K. Korppoo, Colossal Order | dev | 2015-03-27 | https://www.gamedeveloper.com/design/game-design-deep-dive-traffic-systems-in-i-cities-skylines-i- |
| 10 | Frostpunk developers on hope, misery, and the book of laws | Christopher Livingston, PC Gamer (Stokalski, Juszczyk, Fijak) | dev | 2018-05-11 | https://www.pcgamer.com/frostpunk-developers-on-hope-misery-and-the-ultimately-terrifying-book-of-laws |
| 11 | Frostpunk devs: 'There always has to be a good way out' | Joshua Wolens, PC Gamer (Stokalski) | dev | 2024-05-31 | https://www.pcgamer.com/games/city-builder/frostpunk-devs-say-theyre-not-out-to-make-depression-simulators-despite-all-the-death-and-child-labour-there-always-has-to-be-a-good-way-out |
| 12 | IGC 2018: Empathize with Numbers (Frostpunk scenario writing) | Jaemin Hur, Inven Global (P. Solski talk) | dev | 2018-10-18 | https://www.invenglobal.com/articles/6528/igc-2018-empathize-with-numbers-the-process-of-frostpunk-scenario-writing |
| 13 | Why 11 bit studios puts emotion and meaning first | Alissa McAloon, Game Developer (Marszal, Drozdowski GDC 2019) | dev | 2019-03-29 | https://gamedeveloper.com/design/why-11-bit-studios-endeavors-to-put-emotion-and-meaning-first-in-game-dev |
| 14 | Video: gameplay programming of Frostpunk (Kauch, GDC 2019) | Game Developer | dev (listing) | 2021-05-19 | https://gamedeveloper.com/programming/video-go-behind-the-gameplay-programming-of-i-frostpunk-i- |
| 15 | How RimWorld fleshes out the Dwarf Fortress formula | Game Developer staff (Sylvester) | dev | 2016-08-11 | https://www.gamedeveloper.com/design/how-i-rimworld-i-fleshes-out-the-i-dwarf-fortress-i-formula |
| 16 | Video: How RimWorld found success through contrarian design (GDC 2017) | Game Developer (Sylvester talk) | dev | 2019-05-16 | https://www.gamedeveloper.com/design/video-how-i-rimworld-i-found-success-through-ridiculous-contrarian-design |
| 17 | AI Storytellers | RimWorld Wiki (community) | meas | accessed 2026-11 | https://rimworldwiki.com/wiki/AI_Storytellers |
| 18 | Stardew Valley turns 5 | Kristina Manente, SYFY Wire (Barone) | dev | 2021-02-24 | https://www.syfy.com/syfy-wire/stardew-valley-anniversary-creator-playtime-mod-updates |
| 19 | GDC: Is That a Franchise in Your Pocket? Animal Crossing: Wild World | Brandon Sheffield, Game Developer (Eguchi talk) | dev | 2006-03-31 | https://www.gamedeveloper.com/design/gdc-is-that-a-franchise-in-your-pocket-an-i-animal-crossing-wild-world-i-case-study |
| 20 | Sparking joy through tile placement in Dorfromantik | Joel Couture, Game Developer (Falcke) | dev | 2021-07-19 | https://www.gamedeveloper.com/disciplines/sparking-joy-through-tile-placement-in-idyllic-village-builder-i-dorfromantik-i- |
| 21 | Interview: Toukana Interactive on Dorfromantik | GOG | dev | 28 Dec (year not shown) | https://gog.com/news/binterview_toukana_interactive_tells_us_more_about_dorfromantikb |
| 22 | Townscaper's developer on its 'radically casual' design | Lauren Morton, PC Gamer (Stålberg) | dev | 2024-01-18 | https://pcgamer.com/townscapers-developer-on-how-its-radically-casual-design-is-inspiring-a-new-wave-of-low-stress-builders-to-adapt-the-blueprint |
| 23 | How Townscaper works | Tommy Thompson, Game Developer | critic (technical analysis, quotes Stålberg) | 2022-04-06 | https://www.gamedeveloper.com/game-platforms/how-townscaper-works-a-story-four-games-in-the-making |
| 24 | Postmortem: Dinosaur Polo Club's Mini Metro | Game Developer (studio postmortem) | dev | 2016-06-15 | https://www.gamedeveloper.com/audio/postmortem-dinosaur-polo-club-s-i-mini-metro-i- |
| 25 | Hustle and bustle: how Mini Motorways built its Wuselfaktor | Daniel New, Thumbsticks (Tanoi GDC 2023) | dev | 2023-04-01 | https://www.thumbsticks.com/hustle-and-bustle-how-mini-motorways-built-its-wuselfaktor/ |
| 26 | Video: minimalistic visual design of Mini Metro (Churchman GDC 2017) | Game Developer | dev | 2018-01-17 | https://gamedeveloper.com/design/video-behind-the-minimalistic-visual-design-of-i-mini-metro-i- |
| 27 | What makes a great sim game? ONI designer weighs in | Chris Kerr, Game Developer (Seidenz) | dev | 2017-06-08 | https://gamedeveloper.com/design/what-makes-a-great-sim-game-i-oxygen-not-included-i-designer-weighs-in |
| 28 | Behind the design of hit sim game Oxygen Not Included | Bryant Francis, Game Developer (Seidenz) | dev | 2017-06-07 | https://gamedeveloper.com/design/behind-the-design-of-hit-sim-game-i-oxygen-not-included-i- |
| 29 | Software Engineering Daily ep. 1884: Zachtronics (transcript) | Joe Nash with Zach Barth | dev | 2025-12 | https://softwareengineeringdaily.com/wp-content/uploads/2025/12/SED1884-Zachtronics.txt |
| 30 | How Zachtronics makes personality-filled puzzlers like Opus Magnum | Bryant Francis, Game Developer (Barth) | dev | 2017-11-01 | https://www.gamedeveloper.com/design/how-zachtronics-makes-personality-filled-puzzlers-like-i-opus-magnum-i- |
