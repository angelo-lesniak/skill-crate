# Idle and incremental games

Question: what do acclaimed idle and incremental games teach a coding
agent that designs or builds one? It shaped the skill's
[`references/idle.md`](../../skills/game-design/references/idle.md)
(no game names there); goes past
`builders.md` and `calm.md`. Researched November 2026.

Confidence: **high** = developer account plus code or a second source;
**medium** = one developer account or code alone; **low** = secondary or
inferred. Evidence: **dev** = developer account (talk, interview, version
notes, in-game help written by the developers); **meas** = measured (read in
the shipped source code); **critic** = critic or journalist opinion;
**paper** = peer-reviewed research. Inference is marked *(inference)*.
Numbers computed here from read constants are marked *(computed)*.

## Per game

### AdVenture Capitalist and Kongregate's idle work (Pecorella)
- **The seesaw.** Cost grows exponentially, production linearly or
  polynomially; exponential always wins, balance only decides when [1].
  `cost = base·r^owned`; `prod = base·owned·multipliers`; closed forms for
  bulk cost `b·r^k(r^n−1)/(r−1)` and max affordable
  `floor(log_r(c(r−1)/(b·r^k)+1))` [1]. Lemonade Stand: r = 1.07, base 4,
  1.67/s [1]. high, dev.
- **Milestones make it bumpy.** ×2 at 25 and 50 owned [1]; later ×2 per
  100 and 16× at 500 [3][4]. "Smooth curves are boring"; surprises and
  difficulty spikes give delight [5]. high, dev.
- **Keep old generators relevant.** If the best buy is always the top tier
  "you may have a balance problem"; cheap weak generators get ignored even
  when efficient. Fixes: aggressive milestone multipliers, bonuses tied to
  ownership, counting purchased separately from produced [1][2][4]. high, dev.
- **Generators of generators.** Each tier produces the tier below; n tiers
  give `x^n/n!` growth, approaching `e^x` [2]. medium, dev.
- **Prestige.** Reset for a permanent multiplier, currency as a fractional
  power, not a true log. Reset when it gains roughly +50 % to +200 %
  prestige; ask whether the run after a reset gets "noticeably farther"
  [3][4]. Formulas per game in the table below. high, dev.
- **Leaving is play.** No lose condition; returning pays without
  appointments; growth is "a natural energy system" [5][6]. Calculate offline like
  online, or let exponential cost act as a soft cap; Egg, Inc.'s 2-hour
  offline cap: "I think this was a mistake" [4][5]. high, dev.
- **Clicking is not the core.** Auto-clickers are a design error players
  fix for themselves; the optimal strategy must not need constant clicking
  [5]. Active skills on 5 min to multi-hour cooldowns add agency [4].
  medium, dev.

### Cookie Clicker (Orteil, DashNet)
- **One ratio everywhere.** `Game.priceIncrease=1.15` for every building
  [7]. Cursor costs 15 [7]. high, meas.
- **Prestige as a cube root.** Prestige level `= (cookies reset/10^12)^(1/3)`;
  each level adds 1 % CpS, unlocked in five heavenly upgrades (5 % to 100 %
  of potential) [7]. Doubling it takes 8× the lifetime bake [3].
  high, meas.
- **Random bumps.** Golden cookies spawn between 5 and 15 minutes (base),
  with spawn chance rising as the 5th power toward the maximum [7]. high, meas.
- **Offline is earned, never taken.** By default nothing accrues while the
  page is closed; a prestige upgrade gives 5 % of CpS for 1 hour (then
  0.5 %), and each of seven further upgrades doubles the window [7]. The
  open tab keeps baking; a "sleep mode" stops freezing on slow machines
  [7]. high, meas.
- **Story through upgrades.** The "Grandmapocalypse" arrives through
  grandma upgrades and wrinklers, with an upgrade to stop it permanently
  [7]. medium, meas.
- **Tuned in public.** Notes: "early game should be a bit faster";
  multipliers made multiplicative [7]. medium, dev.

### Universal Paperclips (Frank Lantz)
- **Theme equals verb.** An AI maximising paperclips is the clicker's own
  logic; "a perfect fit" [9]; clickers give "a concrete, visceral sense" of
  abstract ideas such as exponential growth [10]. high, dev.
- **Layer, twist, vary.** Establish a rhythm, add a twist, do variations;
  systems "get layered on and taken away" [13]. Three acts, each a new
  interface and scale (business, Earth, space), ending in 30 septendecillion
  clips [8][11]. A start, middle and end that "lets you go" [13].
  high, dev + meas.
- **Unlocks are state predicates.** 97 projects, each a `trigger()` on game
  state: improved autoclippers once one exists, upgrades at creativity 50,
  100, 150 [8]. "Beg for More Wire" appears only when the player has no
  wire, no money and no unsold clips: a soft-lock rescue costing trust [8].
  high, meas.
- **Costs.** AutoClipper `1.1^n + 5`; MegaClipper `1000·1.07^n` [8].
  Milestone messages report elapsed time to 10^12, 10^15, 10^18 clips [8].
  No offline progress: the game runs only while open [8]. high, meas.

### A Dark Room (Michael Townsend; iOS port Amir Rajan)
- **The first expansion teaches the genre.** One action (light the fire);
  the forest opens after 45 s on the web, 15 s on iOS; 5 s killed the
  builder's arrival, 15 s plus a line of story held testers [12]. high, dev.
- **Leaving must not stall.** Early drafts let the fire die before the
  builder woke, so an absent player returned to a halted game; timings
  were tightened and the builder now stokes the fire [12]. high, dev.
- **Tempt off the dominant path.** The best play (all gatherers, only huts)
  is boring, so new buildings appear just before the next hut is
  affordable; max population forces deficits; fully idle-playable, active
  play faster [12]. high, dev.
- **Mechanics zoom out the story.** Each new mechanic widens the world
  (survival, serfdom, post-apocalypse, a conquered world), with slow pacing
  so players build a model before the next reveal; the twist is hinted,
  never told [12]. Combat turns "a numbers game into an exploration game"
  [12]. high, dev.
- **Testing.** A first-time experience tests once per person; about 100
  hours of play before release; warnings added when testers went beyond
  their gear. A run takes about 3 hours [12]. high, dev.

### Candy Box (aniwey)
- **A single counter that becomes an RPG.** Inspired A Dark Room: "a lot
  could come from very little"; the "wooden sword" surprise [12]. Kittens'
  author: "start with a single button and end with an rpg system, inventory
  and world map" [13]. medium, dev (second-hand).

### Kittens Game (bloodrizer)
- **Paradigm shifts.** "My favorite concept is an idea of paradigm shift",
  ideally unnoticed [13]. Lantz cites Kittens' "layering on of new systems"
  [13]. high, dev.
- **Anticipation unlocks.** A building appears once stock reaches
  `unlockRatio` of its price, 0.3 for most [15]. Price ratios: 29 of 44 entries at
  1.15; 1.12 (fields), 2.5 (huts) [15]. high, meas.
- **Show waiting time.** Tooltips give real time to afford a building and
  to fill a cap [14]. high, paper + meas.
- **Offline fast-forward ("redshift").** One game day = 2 s; on return
  the game fast-forwards days, capped at 10 game years (about 2.2 h), 40
  later (about 8.9 h) *(computed)*. Always on in the mobile app, an opt-in
  option on the web (default off) [15]. high, meas.
- **Ethics.** Free, Patreon-funded; a donation boost for all players was
  dropped as in "ethical limbo" [13]. medium, dev.

### Antimatter Dimensions (Hevipelle and team)
- **Derivative tiers.** Eight dimensions, each producing the one below;
  base costs 10, 100, 10^4, 10^6, 10^9, 10^13, 10^18, 10^24; cost ×10^3 to
  ×10^15 per 10 bought; production ×2 per 10 bought [16]. high, meas.
- **The number limit is the first prestige.** At 2^1024 (≈1.8e308, the
  double maximum) a forced "Big Crunch" resets for Infinity Points; later
  play breaks the limit with break_infinity.js (to 1e9e15) [16][17].
  high, meas.
- **Offline simulated, on by default.** 500 to 10^6 ticks of stretched
  length; autobuyers fire once per stretched tick; at most one day per tick
  [16]. Runs at 20 ticks/s [16]. high, dev.

### Clicker Heroes (Playsaurus)
- **Numbers.** ×4 per 25 of a hero; prestige from levels gained this run,
  so resetting at the same point repeats the gain, log-like [3][4].
  medium, dev.
- **Monetisation that crossed the line.** The sequel dropped
  free-to-play: "We really don't like making money off players who are in
  denial of their addiction"; paid items tied balancing hands [18].
  high, dev.

### Egg, Inc. (Auxbrain) and Realm Grinder (Divine Games)
- Prestige formulas and the doubling multipliers (×128 per run, ×4) in the
  table [3]. Egg, Inc.: offline cap shown in advance and extendable [19].
  medium, dev + critic.

## Research

- **Taxonomy [14].** 66 games. Idle: waiting is playing, "minor or no
  penalty" for not returning, no game over. Incremental adds generate,
  wait, spend to automate. Games move from clicker toward zero-player by
  phase; the poetic is "play less and plan more". Queues and time
  estimates offload memory. paper.
- **Designer interviews [13].** Six designers. "Paradigm shifts as
  narrative beats"; suspense from costs scaling with the economy.
  Guidelines: storyline before parameters; plateaus that let players
  leave; no bad state; free or fixed price; low CPU while idle (apply the
  timestamp delta). paper (dev).
- **Dark patterns [20].** Playing by appointment is dark when progress
  needs it (withering); pay to skip monetises a wall the design built.
  paper.
- **Interpassivity [21].** The pleasure is delegated play. paper.

## Recurring principles

Ranked by games sharing them, then evidence.

1. **Cost outgrows production; that gap is the clock.** (AdCap, Cookie
   Clicker, Kittens, Paperclips, AD, Clicker Heroes; high.) Rule: each
   repeatable purchase costs `base·r^n`, production grows by count and
   multipliers. Agent: costs and ratios in one data file; a greedy-buyer
   simulation logs time between purchases; assert the interval grows
   without jumps over 3× between consecutive purchases outside designed
   walls *(inference)*.
2. **New decisions on a schedule; complexity is the story.** (Paperclips,
   A Dark Room, Candy Box, Kittens, Cookie Clicker; high.) Rule: unlocks are
   predicates on state in data; each widens the world the theme describes.
   Agent: an unlock table `id | trigger | what it reveals | story beat`;
   the simulation asserts a new decision at least every 1 to 2 minutes in
   the first 10 minutes and every 5 to 10 in the first hour *(inference;
   anchored on 15 to 45 s for the first reveal [12])*, and that every
   unlock is reached.
3. **Leaving costs nothing; returning pays.** (A Dark Room, AD, Kittens,
   Egg, Inc., AdCap, Cookie Clicker; high, plus [13][14][20].) Rule: no
   decay, withering or loss while away; progress while away either equals
   online progress or is clearly stated and never negative. Agent: offline
   gain from the same step function (closed form or chunked ticks); test
   that N hours closed equals N hours idle-online within 1 %, or the
   documented ratio; no stock decreases across a save and reload.
4. **Bumpy growth.** (AdCap, Cookie Clicker, AD, Clicker Heroes, A Dark
   Room events; high.) Rule: milestone multipliers at round counts and
   occasional bonus events break smooth curves. Agent: plateau detector:
   flag any span where log production grows under a threshold for longer
   than T with nothing new to buy or unlock.
5. **Prestige is a voluntary, fractional-power reset.** (AdCap, Cookie
   Clicker, Realm Grinder, Egg, Inc., AD, Clicker Heroes; high.) Rule:
   currency `∝ earnings^(1/2 or 1/3)`; the early game replays fast; the
   game shows the gain before reset. Agent: simulate resets at +50 %,
   +100 %, +200 % gain; assert the next run passes the previous peak and
   reaches it in well under the previous run's time.
6. **Old tiers stay relevant.** (AdCap, AD, Derivative Clicker; high.)
   Agent: log each generator's income share; flag one below 1 % for the
   rest of the run and a top tier that is always the best buy.
7. **Active play is a bonus, never a requirement.** (A Dark Room, AdCap
   talk, taxonomy; high.) Agent: an idle bot and an active bot both finish;
   no sustained rapid input on the optimal path.
8. **No bad state.** (Paperclips rescue, A Dark Room builder,
   designers [13]; medium.) Agent: random and greedy bots never reach zero
   income with nothing affordable; if a state can, a rescue unlocks.
9. **Show time, not only amounts.** (Kittens, Paperclips, AD; medium.)
   Agent: every price shows time to afford at current rate; milestones log
   elapsed time; tested against the simulation.
10. **An ending or a stop point.** (Paperclips, A Dark Room, designers
    [13]; medium.) Agent: a finite end state reached by the simulation;
    total time stated in the brief.
11. **Readable huge numbers.** (Cookie Clicker, AD, Paperclips; high.)
    Rule: three significant digits plus suffix (k, M, B, T, Qa...), or
    scientific notation as an option; past 1.8e308 a big-number library.
    Agent: formatter tests at 0, 0.5, 999, 1000, 1e6, 1e15, 1e306,
    1.79e308, Infinity, NaN, negative; monotonic display; no "NaN" shown.
12. **Pay once or not at all.** (Clicker Heroes 2, Kittens, Melvor Idle
    [22], designers [13]; high.) Rule: no premium currency, no paid skip,
    no paid random. Agent: grep for currency purchase hooks; none.

## Numbers to start from

| Item | Value | Source |
| --- | --- | --- |
| Cost ratio, low | 1.07 (AdCap Lemonade; Paperclips MegaClipper) | [1][8] |
| Cost ratio, common | 1.15 (Cookie Clicker all; Kittens 29 of 44 price entries) | [7][15] |
| Other ratios | 1.1 (AutoClipper +5; Derivative Clicker), 1.12, 2.5 | [2][8][15] |
| Purchases to double cost | 10.2 at 1.07, 7.3 at 1.1, 5.0 at 1.15 | *(computed)* |
| Milestones | ×2 at 25, 50 (AdCap); ×4 per 25 (CH); ×2 per 10 (AD) | [1][4][16] |
| Derivative tiers | 8 tiers, base 10 to 1e24, cost ×1e3 to ×1e15 per 10 | [16] |
| Unlock visibility | show at 30 % of price | [15] |
| First reveal | 15 s (iOS) to 45 s (web) | [12] |
| Prestige, AdCap | `150·sqrt(L/1e15)`, ×4 to double | [3] |
| Prestige, Cookie Clicker | `(L/1e12)^(1/3)`, +1 % CpS each, ×8 to double | [3][7] |
| Prestige, Realm Grinder | `(sqrt(1+8M/1e12)−1)/2`, ×4 to double | [3] |
| Prestige, Egg, Inc. | per run `(R/1e6)^0.14`, ×128 to double | [3] |
| Reset when | gain +50 % to +200 % | [4] |
| Random bonus | every 5 to 15 min | [7] |
| Active skill cooldown | 5 min to a few hours | [4] |
| Offline | full rate, on by default (AD); full rate up to ~2 to 9 h (Kittens mobile, web opt-in); 5 % for 1 h as a prestige reward (Cookie Clicker) | [7][15][16] |
| Tick | 20/s (AD), 5/s (Kittens) | [15][16] |
| Float limit | 2^1024 ≈ 1.8e308; library to 1e9e15 | [16][17] |
| Full arc | ~3 h (A Dark Room) | [12] |

## What does not transfer, and how to scale it down

- **Years of play, nested prestige, 1e308+.** A small game: a 30 to 90
  minute arc *(inference)*, one prestige layer or none, numbers under
  1e15 so doubles stay exact enough; no big-number library.
- **Hundreds of upgrades.** 5 to 8 generators, 15 to 30 unlocks, each
  revealing a verb or a view, not just a percentage.
- **Live tuning by player telemetry and spreadsheets.** Replace with the
  seeded simulation and bots; Pecorella's own spreadsheets were "rough
  guidance" [3].
- **Ads, time warps, gacha upgrades [5].** Out; the skill forbids paid
  boosts and paid random.
- **Long offline windows.** A short game can still store the timestamp and
  apply the delta in one closed-form step; test it.
- **A twist like A Dark Room's.** Needs writing an agent cannot judge; keep
  the zoom-out structure, ask a human for the playtest of the reveal.

## What the skill took

Recurring principles 1 to 12 as rules and checks (the cost gap, the unlock
table and its schedule, leaving costs nothing, bumps, fractional-power
prestige, old tiers, active as a bonus, no bad state, time to afford,
an ending, number formatting, no paid boosts); the cost ratios,
milestones, prestige rule of thumb, first-reveal time, and the
small-game scale (30-90 minutes, 5-8 generators, 15-30 unlocks).

## Rejected

- NGU Idle: no developer design account found, only community wikis.
- Melvor Idle offline cap: third-party numbers conflict; official wiki
  blocked.
- AdCap angel bonus per angel: not read in a primary source.
- Orteil interviews (Waypoint): not retrieved; code and notes used instead.
- Candy Box interview (PC Gamer): page truncated; only second-hand.
- Paperclips player counts (Wired via Wikipedia): not read first-hand.
- Offline caps as retention levers: called a mistake [4]; withering is a
  dark pattern [20].
- Rewarded ads, time warps, paid prestige claims [5]: conflict with the
  skill's stance.
- Rapid clicking as the main input: tiring, auto-clickers prove it [5].

## Sources

| # | Title | Author/org | Evidence | Date | URL |
| --- | --- | --- | --- | --- | --- |
| 1 | The Math of Idle Games, Part I | Anthony Pecorella, Kongregate | dev | 2016-10-13 | https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i |
| 2 | The Math of Idle Games, Part II | Anthony Pecorella, Kongregate | dev | 2016-12-14 | https://www.gamedeveloper.com/game-platforms/the-math-of-idle-games-part-ii |
| 3 | The Math of Idle Games, Part III | Anthony Pecorella, Kongregate | dev | 2017-02-01 | https://www.gamedeveloper.com/design/the-math-of-idle-games-part-iii |
| 4 | Quest for Progress: The Math and Design of Idle Games (GDC Europe slides) | Anthony Pecorella, Kongregate | dev | 2016 | https://www.slideshare.net/slideshow/quest-for-progress-gdc-europe-2016/65405507 |
| 5 | Idle Chatter: What We Can Learn From Self-Playing Games (GDC slides) | Anthony Pecorella, Kongregate | dev | 2016 | https://www.slideshare.net/slideshow/idle-chatter-gdc-2016-59734260/59734260 |
| 6 | The rise of games you (mostly) don't play | Simon Parkin, Game Developer | critic (reports GDC 2015 talk) | 2015-03-03 | https://www.gamedeveloper.com/design/the-rise-of-games-you-mostly-don-t-play |
| 7 | Cookie Clicker `main.js` and in-game version history | Orteil, DashNet | meas, dev | read 2026-11-25 | https://orteil.dashnet.org/cookieclicker/main.js |
| 8 | Universal Paperclips `main.js`, `projects.js` | Frank Lantz | meas | read 2026-11-25 | https://www.decisionproblem.com/paperclips/projects.js |
| 9 | Frank Lantz, Y Combinator podcast transcript | Y Combinator | dev | 2018-12-20 | https://ycombinator.com/blog/frank-lantz-director-of-nyus-game-center-and-creator-of-universal-paperclips |
| 10 | Going where no clicker game has gone before | Ben Parfitt, PC Games Insider | dev (interview) | 2017-10-24 | https://www.pcgamesinsider.biz/interviews-and-opinion/66271/interview-paperclips-developer-frank-lantz/ |
| 11 | 2017: Universal Paperclips (50 Years of Text Games) | Aaron A. Reed | critic | 2021-12-09 | https://if50.substack.com/p/2017-universal-paperclips |
| 12 | A Dark Room developer commentary script | Michael Townsend, Amir Rajan | dev | c. 2014 (PDF 2018) | https://s3.us-east-2.amazonaws.com/amirrajan-public/design-process.pdf |
| 13 | "It Started as a Joke": On the Design of Idle Games (CHI PLAY '19) | Spiel, Alharthi, Cen, Hammer, Nacke, Toups Dugas, Tanenbaum | paper (designer interviews) | 2019 | https://par.nsf.gov/servlets/purl/10174274 |
| 14 | Playing to Wait: A Taxonomy of Idle Games (CHI 2018) | Alharthi, Alsaedi, Toups, Tanenbaum, Hammer | paper | 2018 | https://par.nsf.gov/servlets/purl/10061230 |
| 15 | Kittens Game source (`js/buildings.js`, `js/time.js`, `js/calendar.js`, `js/settings.js`, `game.js`) | bloodrizer, nuclear-unicorn | meas | read 2026-11-25 | https://github.com/nuclear-unicorn/kittensgame |
| 16 | Antimatter Dimensions source (`antimatter-dimension.js`, `h2p.js`, `package.json`) | IvarK (Hevipelle) and team | meas, dev | read 2026-11-25 | https://github.com/IvarK/AntimatterDimensionsSourceCode |
| 17 | break_infinity.js README | Patashu | dev | read 2026-11-25 | https://github.com/Patashu/break_infinity.js |
| 18 | "It Feels Wrong": Why a Popular Clicker Game Sequel's Ditching Free-to-Play | Patrick Klepek, VICE | dev (quotes) | 2017-11-20 | https://www.vice.com/en/article/it-feels-wrong-why-a-popular-clicker-game-sequels-ditching-free-to-play |
| 19 | Egg, Inc. is the gold standard for idle games | Ric Cowley, PocketGamer.biz | critic | 2016-08-23 | https://www.pocketgamer.biz/egg-inc-idle-games-gold-standard/ |
| 20 | Dark Patterns in the Design of Games (FDG 2013) | Zagal, Björk, Lewis | paper | 2013 | https://gup.ub.gu.se/file/101018 |
| 21 | Interpassivity and the Joy of Delegated Play in Idle Games (ToDiGRA 3:3) | Sonia Fizek | paper | 2018 | https://todigra.org/index.php/todigra/article/view/1754 |
| 22 | Melvor Idle store page | Games by Malcs | dev | read 2026-11-25 | https://store.steampowered.com/app/1267910/Melvor_Idle/ |
