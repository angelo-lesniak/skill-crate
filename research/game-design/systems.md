# Systems, progression, and player expression in acclaimed games

**Question.** What do games praised for systems, progression, and player
expression (many viable playstyles, builds, emergent solutions) teach that
a coding agent can apply when it designs or builds a game?
It shaped the game-design skill's `references/systems.md` (the skill
states principles and names no games; this page names games as evidence).

**Researched** November 2026 (sources read 2026-11-25).
**Confidence:** high = several games and developer accounts agree; medium =
one or two developer accounts, or developer account plus critic; low =
single source or inference.
**Evidence:** [D] developer account (talk, interview, postmortem, patch
notes); [M] measured (telemetry, Steam global achievement rates); [C] critic
opinion. *Inference* marks my reading, not a source's claim.

GDC Vault recordings (Breath of the Wild, Into the Breach, Slay the Spire)
were not readable here; their content is cited through reports of the talks
and the developers' interviews.

## Per game

### The Legend of Zelda: Breath of the Wild (and Tears of the Kingdom)
- **Principles:** few general rules that multiply ("multiplicative
  gameplay"); an in-game logic the player can predict, not real science.
- **How:** a chemistry engine beside the physics engine, with three rules:
  elements change the state of materials, elements change each other,
  materials do not change each other (fire burns a tree; water puts out
  fire; a tree never lights a tree) [D] (7). Goal: "countless events occur,
  and the player can freely create solutions" [D] (9). Concepts first tested
  in a pseudo-2D prototype in the style of the first Zelda [D] (8,9).
  Paraglider cushions impulsive climbing [D] (9).
- **Evidence:** players' physics stunts gave the team "confidence to go even
  further" in the sequel, systems and quest order alike [D] (10).

### Deus Ex
- **Principles:** player expression over designer cleverness; general rules
  beat special cases.
- **How:** design rules "Locations will be reachable in several ways" and
  "General solutions are better than special casing" [D] (1). Multiple
  solutions "falling out of our simulation didn't happen as often as we'd
  hoped", so they authored skill, action, and conversation paths by hand
  [D] (1). Playtests found skills and augmentations had no tension; fix:
  consumables and energy costs [D] (1).
- **Evidence:** lead designer Harvey Smith: successes came from flexible
  subsystems interacting; failures from special-case scripting, where a
  player with an unplanned style (swimming with SCUBA gear) felt they had to
  guess "the right way" [D] (2). Players climbed walls on stacked proximity
  mines; he would have capped that had they known [D] (2).

### Dishonored
- **Principle:** the core movement verb must invite the intended play.
- **How:** Blink (short teleport) was given to every player for free near
  the end of development [D] (4).
- **Evidence:** before that, in playtests "eight out of ten" played it as a
  shooter and used no powers; with Blink "it immediately transformed the
  game" [D] (4). Derived from Doug Church's wish to invert Thief's reward
  for going slow [D] (4).

### Prey (2017)
- **Principles:** challenging environments, not puzzles; a believable place
  justifies the tools.
- **How:** "Don't just put a locked door with a key the player has to
  find"; build a living world "where there are tons of solutions possible"
  [D] (5). A research station has no machine guns or bazookas: the fiction
  limits the arsenal [D] (5). Level designers wrote minute-by-minute
  timelines of the attack per space; each designer wrote a side quest
  starting in their level and ending in another's; they planned for
  out-of-order, sequence-breaking play [D] (6).
- **Evidence:** developer account only.

### Divinity: Original Sin 2
- **Principles:** "If you can think it up, it should work" [D] (11); every
  fight needs several solutions because builds are unpredictable.
- **How:** an arena prototype was the systems lab (action points, element
  combinations, archetypes) [D] (11). Surfaces combine (rain makes puddles;
  blessed puddles buff whoever stands in them) [D] (11). A party editor
  saves archetype parties; the combat designer tested each level with about
  five parties and each fight 12-15 times; the final boss took ten days
  [D] (11). The AI uses the same systems, so it teaches surfaces by example;
  its crowd-control focus fire was a dominant tactic and was nerfed [D] (11).
- **Evidence:** writers' postmortem request "never let origin moments
  interact with each other ever again" shows the cost of interacting
  content [D] (11).

### Baldur's Gate 3
- **Principles:** systemic freedom married to narrative that survives it;
  every offered option gets full support.
- **How:** "n+1": assume the player kills every antagonist and protagonist,
  so critical items have fallbacks; one artifact had about 24 ways to reach
  the player [D] (12). "Full Monty": Speak with Animals works on every
  animal; Speak with Dead on every corpse that "still has their head" [D] (14).
  Pipe rule "tiny creature" let a gaseous-form player through, unscripted
  [D] (13). A team was dedicated to class and race reactivity [D] (14).
- **Evidence:** player combos (Enlarged owlbear dropped from height) were
  celebrated, not patched [D] (13). Week-one telemetry: Paladin most picked,
  Cleric least, over 93% made their own character [M] (15). Vincke avoids
  letting such data cut content seen by few players [D] (14).

### Cyberpunk 2077 (update 2.0)
- **Principles:** fewer perks that change how you play, not small
  percentages; each tree a role-play fantasy.
- **How:** stated vision: "fewer, but way more impactful, perks"; abilities
  instead of "multiple low percentage increases" [D] (17). Trees modelled on
  Diablo 2's "clear paths and progressively more powerful" abilities;
  perks defined by asking what a "strong solo" or "cyberninja" does [D] (16).
  Patch notes: tree capstones such as Overclock (hack with health when out
  of RAM), five XP skills tied to playstyles (Headhunter, Netrunner,
  Shinobi, Solo, Engineer), free single-perk refunds, cyberware armour
  attuned to attributes [D] (18). A browser build planner lets players
  theorycraft without committing [D] (17).
- **Evidence:** critic: the old Reflex tree gave "a 10% damage buff"; 2.0
  gives new movement abilities and "a genuine build" distinct from other
  paths [C] (19,16).

### Hades
- **Principles:** many playstyles, not equal power; failure that feeds
  progress and story; difficulty valves that keep the core loop.
- **How:** boons are each god's domain and personality (Demeter: chill,
  Rare Crop trades power now for more later); for Demeter about 50 ideas
  were cut to about 15, striking "same-y or too complicated" ones [D] (23).
  Aim: enough overlapping systems that "richness emerges" [D] (24). Weapons were
  added for distinct playstyles; Rao: "even clear rates with all weapons";
  a Dark Thirst bonus nudges switching [D] (20). God Mode: 20% damage
  resistance, +2% per death, cap 80%; it keeps dying central [D] (21,22).
  "No run is wasted" [D] (20). Early Access with anonymous data on which
  weapon got first clears and where players stuck [D] (20).
- **Evidence:** Steam: 46.7% cleared an escape, 62.3% unlocked all six
  weapons, 33.0% chose 100 different boon effects [M] (37).

### Slay the Spire
- **Principles:** strong combos are fine in single player; no single
  dominant strategy; randomness forces adaptation.
- **How:** thousands of card ideas brainstormed and cut, then years of
  playtests [D] (27). Enemies chosen to challenge different strategies
  [D] (27). Relics redirect a run (Dead Branch makes it about exhausting)
  [D] (26). Metric server from early prototype: pick rate when offered,
  what it was picked over, presence in winning decks, damage per enemy;
  three graphs grew to about 90 [D] (25). Example: Dual Wield rarely
  picked, buffed, then enabled infinites, then limited to Skills [D] (25).
  "The numbers ... are not telling us how things feel" [D] (25).
- **Evidence:** Mega Crit gave one researcher 50 million runs [M] (28).
  Steam: wins with Ironclad 56.0%, Silent 50.4%, Defect 44.0%; "win a
  combat without playing an Attack" 54.0% [M] (37).

### Into the Breach
- **Principles:** perfect information (enemy attacks telegraphed,
  deterministic moment-to-moment play [D] (31)); clarity over cool ideas;
  health tied to what the fiction protects.
- **How:** "every death felt like your own fault" led to telegraphed attacks
  as the core mechanic [D] (29). "We would sacrifice cool ideas for the sake
  of clarity every time"; unique firing patterns dropped; animated tooltips
  beat three sentences of text [D] (30). 8×8 grid; weapons with several uses
  (artillery damages one tile, pushes neighbours); terrain reacts [D] (31).
  Health is the city power grid, so mechs are expendable [D] (32). About 60%
  of the planned game (city building, research trees) was cut [D] (33).
- **Evidence:** Steam: 49.1% beat the game; 18.5% beat it with four
  squads, so about 38% of winners won with four or more squads [M] (37),
  *inference: squad variety is used, not ignored*.

### Elden Ring
- **Principles:** freedom offsets difficulty instead of lowering it; many
  ways to handle a hard encounter.
- **How:** Miyazaki: players "can come back to something later when they're
  at an impasse"; stealth, summons, multiplayer, route order [D] (34). "Very
  difficult, but it can be handled" [D] (35); report: about 100 weapon
  skills no longer tied to weapons (35). Freedom made debugging and QA
  cost "a lot more effort" [D] (36).
- **Evidence:** Steam: first gate boss 70.9%, best ending 28.2%; Dark Souls
  III: first boss after the tutorial 67.8%, best ending 26.4% [M] (37).
  *Inference: the share who finish barely moved; freedom changed how
  players get through, not how many.* Low confidence.

## Recurring principles

Ranked by games sharing them, then evidence strength. Each: rule, then what
the agent produces or checks. Where the skill already covers part, noted.

1. **Write general rules, not per-case solutions** (BotW, Deus Ex, DOS2,
   BG3, Prey, Into the Breach; high, [D]).
   Rule: interactions come from a small rule set applied everywhere; a verb
   works on every target the fiction allows ("Full Monty").
   Produce: an interaction matrix (verb or element × state or material →
   result) in one module. Check: a test enumerates every cell in at least
   two contexts; no level script grants a solution the rules do not; every
   entity tagged for a verb responds to it.

2. **Each obstacle has several solutions from different builds** (Deus Ex,
   Prey, Dishonored, DOS2, BG3, Elden Ring; high, [D]).
   Rule: pose goals in an environment, not a lock with one key. Authored
   paths are acceptable; emergence alone did not deliver enough (Deus Ex).
   Produce: a solution table per obstacle, at least two solutions from
   different trees or verbs. Check: one bot per archetype (DOS2's saved
   parties) clears every obstacle over several seeds.

3. **Build the systems sandbox first; let observed play redirect** (BotW,
   DOS2, Dishonored, Into the Breach, Slay the Spire, Hades; high, [D]).
   Rule: an arena where any entity and state can be spawned precedes
   content; cut what does not work, even most of the plan.
   Produce: a sandbox mode and scenario files. Check: every rule and
   archetype is exercised there before levels exist. (Skill has: prototype
   the core loop first.)

4. **Measure choice health; allow strong, forbid dominant** (Slay the
   Spire, Hades, DOS2, BG3, Into the Breach; high, [D]+[M]).
   Rule: in single player, combos may be strong; no single strategy wins
   everywhere; enemies counter different strategies.
   Produce: seeded simulation logs of offered, picked, and winning options.
   Check: flag options rarely picked or over-present in wins; each
   archetype reaches a set clear rate; every archetype meets at least one
   encounter that resists it. (Skill has: no dominant choice.)

5. **Freedom without dead ends; difficulty valves inside the loop** (BG3,
   Prey, Elden Ring, Hades, BotW; high, [D]).
   Rule: critical items and information survive any kill or order; a
   struggling player can go elsewhere or get tougher without skipping the
   core loop.
   Produce: a dependency graph of critical items. Check: for each NPC
   killed and each quest order, the end stays reachable (n+1); a valve
   (God Mode style) changes numbers, not verbs. (Skill has: no state blocks
   progress.)

6. **Progression unlocks verbs, not percentages** (Cyberpunk 2.0, Hades,
   Slay the Spire, Deus Ex; medium-high, [D]+[C]).
   Rule: each archetype is a named fantasy with its verb list; each upgrade
   adds an action or changes a decision; resources give tension.
   Produce: an upgrade table with "new action or decision" per row. Check:
   flat-stat rows are a minority; bot traces of two capstones differ in
   actions used, not only damage.

7. **Every unit and tool has a distinct function** (Deus Ex designer's
   essay (3), Into the Breach, Hades, Slay the Spire; medium-high, [D]).
   Rule: define what an enemy or tool makes the player decide before what
   it is; multi-use tools reward mastery.
   Produce: a roster table with "decision it forces" and "counters". Check:
   merge or cut rows with the same decision.

8. **Make the rules readable; show outcomes before commitment** (Into the
   Breach, DOS2, Deus Ex essay, BotW; medium-high, [D]).
   Rule: clarity beats a cool idea; enemies use the player's systems first,
   teaching by example; feedback differs when a rule fails (a dart
   ricochets off a crocodile (3)).
   Check: every rule has a visible or audible cue; deterministic games show
   previews. (Skill has: readability, teach through play.)

9. **The fiction supplies the rules** (Prey, Hades, Cyberpunk, Into the
   Breach, BotW; medium, [D]).
   Rule: the setting limits and explains the toolset; health and goals sit
   on what the character cares about. "Atmosphere ... is going to be
   shallow compared to tying it to an important mechanic" [D] (32).
   Produce: each system row cites the fiction fact behind it. (Matches the
   skill's stance.)

10. **Experimenting is cheap** (Cyberpunk, Hades, Into the Breach, Elden
    Ring; medium, [D]).
    Rule: respec, switching, and random loadouts cost little; untried
    options earn a bonus.
    Check: a build change takes under a minute of play and loses no
    progress.

## What does not transfer, and how to scale it down

- **Telemetry from millions of runs** (Slay the Spire, Hades, Larian).
  Replace with seeded bot runs per archetype; bots show balance, not
  preference, so say which choices need a human.
- **Continuous physics and open emergence** (BotW, Deus Ex mines). Use a
  discrete state grid with three to five elements and BotW-style rules;
  enumerate all pairs; search verb combinations for unbounded loops and
  cap them, or keep them if they do not break the core loop.
- **Reactivity at scale** (BG3's 24 deliveries, DOS2's origins). Keep few
  verbs with full coverage; one fiction tie per archetype; interacting
  content multiplies cost.
- **Large interconnected levels** (Prey, Elden Ring). One or two compact
  spaces; a graph check that each archetype has a route.
- **Early Access with a community.** Not available; the agent lists what
  only a human playtest can judge (feel, fun, which build is liked).
- **Many archetypes.** Two or three archetypes, each a named fantasy, each
  with its own bot.

## What the skill took

All in `references/systems.md`:

- Rules: a small set of general rules applied everywhere; an
  interaction matrix in one module, each cell tested in two contexts
  (principle 1).
- Three to five elements on a discrete grid; verb combinations searched
  for unbounded loops (scaled-down list).
- Each system cites the fact of the world behind it (principle 9).
- A failed rule shows a distinct cue; a deterministic game previews
  outcomes (principle 8).
- At least two hand-written solutions per obstacle from different verbs
  or builds (principle 2).
- Two or three builds, each a named fantasy, one bot per build over
  several seeds (principle 2, scaled-down list).
- Upgrades add an action or change a decision; traces of two builds
  differ in actions (principle 6).
- A roster table of the decision each unit forces and its counters
  (principle 7).
- A build change takes under a minute and loses no progress; an untried
  option may earn a bonus (principle 10).
- Seeded logs of options offered, picked, and winning; strong allowed,
  dominant not (principle 4).
- Critical items survive any kill or order; difficulty valves change
  numbers, not verbs (principle 5).
- A sandbox before content; cut what does not work (principle 3).

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Postmortem: Ion Storm's Deus Ex | Warren Spector, Game Developer | D | 2000-12-06 | https://www.gamedeveloper.com/design/postmortem-ion-storm-s-i-deus-ex-i- |
| 2 | The Future of Game Design: Moving Beyond Deus Ex and Other Dated Paradigms (lecture) | Harvey Smith | D | c. 2001 | https://www.witchboy.net/articles/the-future-of-game-design-moving-beyond-deus-ex-and-other-dated-paradigms/ |
| 3 | Distinct Function in Game Units | Harvey Smith | D | undated | https://www.witchboy.net/articles/distinct-function-in-game-units/ |
| 4 | Dishonored's defining power was a last minute call | Dom Reseigh-Lincoln, GamesRadar (Smith via Edge) | D | 2015-05-16 | https://www.gamesradar.com/dishonoreds-defining-power-was-last-minute-call/ |
| 5 | Designing Prey's sci-fi space station to be like a mega-dungeon | Game Developer | D | 2017-05-04 | https://www.gamedeveloper.com/design/designing-i-prey-i-s-sci-fi-space-station-to-be-like-a-mega-dungeon- |
| 6 | Developer Q&A: Balancing storytelling and player choice in Prey | Alex Wiltshire, Game Developer | D | 2017-06-13 | https://www.gamedeveloper.com/design/developer-q-a-balancing-storytelling-and-player-choice-in-i-prey-i- |
| 7 | Breath of the Wild makes chemistry just as important as physics | Mike Minotti, GamesBeat (GDC 2017) | D | 2017-03-03 | https://gamesbeat.com/the-legend-of-zelda-breath-of-the-wild-makes-chemistry-just-as-important-as-physics/ |
| 8 | Breath of the Wild GDC talk | Jon Fingas, Engadget | D | 2017-03-12 | https://www.engadget.com/2017/03/12/breath-of-the-wild-gdc-talk/ |
| 9 | 5 design lessons learned from Breath of the Wild | Holly Green, Game Developer | D/C | 2023-05-11 | https://www.gamedeveloper.com/design/5-design-lessons-learned-from-i-the-legend-of-zelda-breath-of-the-wild-i- |
| 10 | Player stunts in BotW gave Nintendo confidence ... Tears of the Kingdom | Bryant Francis, Game Developer (GDC 2024) | D | 2024-04-03 | https://www.gamedeveloper.com/design/player-stunts-in-the-legend-of-zelda-breath-of-the-wild-gave-nintendo-confidence-to-push-design-boundaries-in-tears-of-the-kingdom |
| 11 | The making of Divinity: Original Sin 2 | Fraser Brown, PC Gamer | D | 2018-04-06 | https://www.pcgamer.com/the-making-of-divinity-original-sin-2/ |
| 12 | BG3 has at least 24 ways Shadowheart can hurl the MacGuffin at you | Joshua Wolens, PC Gamer (Vincke via IGN) | D | 2024-03-27 | https://www.pcgamer.com/games/baldurs-gate/baldurs-gate-3-has-at-least-24-ways-shadowheart-can-hurl-the-main-macguffin-at-you-as-part-of-larians-new-vegas-style-n1-system-for-plot-oblivious-players-it-might-be-even-more/ |
| 13 | Swen Vincke is loving players' systems-based hijinks | Harvey Randall, PC Gamer | D | 2023-09-07 | https://www.pcgamer.com/larian-studios-swen-vincke-is-loving-players-systems-based-hijinks-in-baldurs-gate-3-everybody-knows-about-the-owlbear-now/ |
| 14 | BG3 devs obsessed over things maybe 0.001% will see | Austin Wood, GamesRadar | D | 2023-09-06 | https://www.gamesradar.com/like-the-best-dandd-dms-baldurs-gate-3-devs-obsessed-over-things-that-maybe-0001-of-the-audience-will-see/ |
| 15 | Paladin is Baldur's Gate 3's most popular class | Tyler Wilde, PC Gamer (Larian stats) | M | 2023-08-11 | https://www.pcgamer.com/nice-to-smite-you-paladins-are-baldurs-gate-3s-most-popular-class/ |
| 16 | Cyberpunk 2077's 2.0 overhaul was inspired by Diablo 2's skill trees | Wes Fenlon, PC Gamer (Matyasik) | D/C | 2023-10-28 | https://www.pcgamer.com/cyberpunk-2077s-20-overhaul-was-inspired-by-the-old-school-design-of-diablo-2s-skill-trees-and-dooms-relentless-combat/ |
| 17 | Build Planner: craft your Cyberpunk 2077 builds | CD Projekt Red | D | 2023-09-14 | https://www.cyberpunk.net/en/news/48958/build-planner-craft-your-cyberpunk-2077-and-phantom-liberty-builds |
| 18 | Full patch notes for Cyberpunk 2077's 2.0 update | Wes Fenlon, PC Gamer (CDPR notes) | D | 2023-09-21 | https://www.pcgamer.com/cyberpunk-2077-2-0-patch-breakdown/ |
| 19 | Forget Phantom Liberty, the free 2.0 patch is a staggering upgrade | Morgan Park, PC Gamer | C | 2023-09-14 | https://www.pcgamer.com/forget-phantom-liberty-cyberpunk-2077s-free-20-patch-is-a-staggering-upgrade-on-its-own/ |
| 20 | A journey through Early Access helped make Hades a masterpiece | Malindy Hetfeld, PC Gamer | D | 2020-10-05 | https://www.pcgamer.com/a-journey-through-early-access-helped-make-hades-a-masterpiece/ |
| 21 | Hades God Mode interview | Tomas Franzese, Inverse | D | 2021-08-11 | https://www.inverse.com/gaming/hades-god-mode-interview |
| 22 | How Hades made a genre known for being impossibly hard accessible | Patrick Klepek, VICE | D | 2020-10-05 | https://www.vice.com/en/article/how-hades-made-a-genre-known-for-being-impossibly-hard-accessible |
| 23 | How Supergiant added new goddess Demeter to Hades | Game Developer | D | 2020-02-28 | https://www.gamedeveloper.com/design/how-supergiant-added-new-goddess-demeter-to-i-hades-i-pantheon |
| 24 | Supergiant's fourth outing Hades introduces a more mature dev process | Bryant Francis, Game Developer | D | 2019-01-17 | https://www.gamedeveloper.com/design/supergiant-s-fourth-outing-i-hades-i-introduces-a-more-mature-organized-dev-process |
| 25 | How Slay the Spire's devs use data to balance their deck-builder | Game Developer staff | D | 2018-02-27 | https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder |
| 26 | Slay the Spire designer discusses new characters and inspirations | Tom Senior, PC Gamer | D | 2018-04-25 | https://www.pcgamer.com/slay-the-spire-designer-discusses-new-characters-and-card-game-inspirations/ |
| 27 | Road to the IGF: Mega Crit Games' Slay the Spire | Joel Couture, Game Developer | D | 2020-01-22 | https://www.gamedeveloper.com/disciplines/road-to-the-igf-mega-crit-games-i-slay-the-spire-i- |
| 28 | Predicting win rate and card combinations in Slay the Spire | vegasera (blog) | M | 2020-03-03 | https://vegasera.github.io/2020-03-03-predicting-win-rate-and-card-combinations-slay-the-spire |
| 29 | Road to the IGF: Subset Games' Into the Breach | Joel Couture, Game Developer | D | 2018-02-23 | https://www.gamedeveloper.com/game-platforms/road-to-the-igf-subset-games-i-into-the-breach-i- |
| 30 | Into the Breach dev on UI: sacrifice cool ideas for clarity | Alex Wawro, Game Developer | D | 2018-03-05 | https://www.gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time- |
| 31 | Everything you need to know about Into the Breach | Steven Messner, PC Gamer | D | 2018-02-11 | https://www.pcgamer.com/into-the-breach-preview/ |
| 32 | Reimagining failure in strategy game design in Into the Breach | Alex Wiltshire, Game Developer | D | 2018-02-28 | https://www.gamedeveloper.com/design/reimagining-failure-in-strategy-game-design-in-i-into-the-breach-i- |
| 33 | The creators of Into the Breach came very close to giving up | Maddy Myers, Kotaku | D | 2019-03-22 | https://kotaku.com/the-creators-of-into-the-breach-came-very-close-to-givi-1833498295 |
| 34 | An interview with FromSoftware's Hidetaka Miyazaki | PlayStation Blog | D | 2022-01-28 | https://blog.playstation.com/2022/01/28/an-interview-with-fromsoftwares-hidetaka-miyazki/ |
| 35 | Elden Ring is "very difficult, but it can be handled" | Austin Wood, GamesRadar (Famitsu) | D | 2021-06-17 | https://www.gamesradar.com/elden-ring-is-very-difficult-but-it-can-be-handled-thanks-to-all-the-new-character-build-options/ |
| 36 | Elden Ring's open world "took a lot more effort" | Robert Zak, PC Gamer (Edge) | D | 2022-02-08 | https://www.pcgamer.com/elden-rings-open-world-took-a-lot-more-effort-than-previous-souls-games/ |
| 37 | Global achievement percentages (apps 1245620, 374320, 1145360, 646570, 590380) | Valve Steam Web API | M | read 2026-11-25 | https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=1245620 |

Note on (37): percentages are of Steam owners, read once; they include
owners who barely played. Achievement names were matched from each game's
Steam stats page.
