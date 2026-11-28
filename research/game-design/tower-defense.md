# Tower defense: what acclaimed games teach

**Question.** What do acclaimed tower defense (TD) games teach that a coding
agent can apply when it designs or builds one? It shaped the skill's
[`references/tower-defense.md`](../../skills/game-design/references/tower-defense.md)
(the skill names no games; this page names them as evidence). It goes
past `systems.md` (choice health, builds) and `levels-and-puzzles.md`
(one idea per level) into the genre's own decisions.

**Researched** November 2026 (sources read 2026-11-25).
**Confidence:** high = several games and developer accounts agree; medium =
one or two developer accounts, or developer plus critic; low = one source
or inference.
**Evidence:** [D] developer account (talk, interview, postmortem, patch
notes, source code); [M] measured (experiment, game data); [C] critic or
analyst opinion. *Inference* marks my reading, not a source's claim.

GDC Vault recordings were not readable; George Fan's talk is cited through
a press report and a viewer's notes. Kingdom Rush has no developer account
of its tower design; its numbers come from a critic's read of game data.

## Per game

### Plants vs. Zombies (PopCap)
- **Principles:** the tutorial is the game; one new toy at a time; the art
  states the function; theme chosen so units read as what they do.
- **How:** money withheld until 10 levels done; new things about every 5
  levels; at most "eight words on the screen"; hints shown only to players
  doing the wrong thing (a dying peashooter prompts "plant further left");
  "do, not read" [D] (1,2). Plants stay put like towers and zombies are slow,
  so the genre's rules need no text; Fan wanted the game playable by
  someone who reads no English [D] (1,3). Born from Warcraft III TD maps,
  because towers there had "zero personality" [D] (3). A random plant
  conveyor deck was cut as too complicated: "put it all in front of me"
  [D] (3). Sun economy: sunflowers compete with attackers for lane tiles
  [C] (28).
- **Testing:** an RL-plus-scripted agent cleared 57 % of 40 levels, scripts
  alone 48 % [M] (4). *Inference:* scripted strategy bots are a workable
  check; a general learned player is not cheap.

### Kingdom Rush series (Ironhide)
- **Principles:** fixed build slots and tower roles split by physical and
  magic damage against armour [C] (6); active verbs (spells, hero, barracks
  rally) so players stay involved instead of watching a set strategy
  [D] (5); easy to learn, hard to master [D] (7).
- **How (game data, critic-read):** level 1 wave 1 sends 3 goblins against
  a barracks of 3 soldiers; each level adds one or two enemies with one
  property (fast, healer, 800 HP ogre, 50 → 60 → 80 → 95 % armour, flying,
  regenerating); a breather level after the first branching map; flyers
  ignore soldiers and artillery; spells on cooldowns (80 s, 10 s) [C] (6).
  Later games add "Classic" (original towers, one
  hero) as a harder mode [D] (8). A research team rebuilt the game's blocks
  (road maps, slots, monster sequences) procedurally and checked
  playability with Monte Carlo search [M] (9).

### Bloons TD 6 (Ninja Kiwi)
- **Principles:** depth per tower, not more towers: 25 towers with 3 upgrade
  paths each [D] (13); paths combine only in set crosspaths (prices quoted
  for 302 and 203) [D] (11) and tier 5 is limited ("Tier 5 limit increased
  by 1" as a challenge rule) [D] (12); every change states its reason.
- **How:** patch notes tie each change to usage or a mode: "historically far
  less popular" Hot Shots gets damage while crosspath totals stay equal
  [D] (11); towers "overperforming" in events or against bosses lose
  damage [D] (12); Paragon degree caps changed (cash 60,000 → 80,000, damage
  90,000 → 125,000) and a tedious input removed [D] (10); Boss Rush
  thresholds made "top-heavy" so early stages feel "more inviting"
  (250/500/1,100/3,000/5,225) [D] (10). Changes are small: a price, a pierce
  of 2 → 3.

### Defense Grid: The Awakening (Hidden Path)
- **Principles:** a game "everyone can pass" with depth; graded failure
  instead of difficulty select; story as one voice cheering the player.
- **How:** aliens that reach a core carry it back along the path, giving a
  second chance to kill them; experts lose no core, beginners are "proud"
  of one left; "a wide range of challenge within a single map" [D] (14).
  20 levels, medals, challenge modes for replay [D] (14). Cutscenes cut for
  budget; a lonely AI narrator remained and became the praised part; the
  sequel "went big on the story, which we probably shouldn't have" [D] (14).
  The "beer game": playable one-handed [D] (14).

### Defender's Quest (Level Up Labs)
- **Principles:** test thinking, not reflexes; total information; fixed path
  to limit choices per moment.
- **How:** acts while paused; speeds 1/4× to 4×; exact numbers ("5 damage per
  second for 5 seconds") over percentages; glance-readable board, no
  scrolling [D] (15). Range dominates because it buys coverage and DPS, so
  melee must hit "much, much harder"; rangers nerfed three rounds before
  release; with 24 tower types "at least half" end up dominated; avoid
  enemies only one tower can answer (nine ways listed for armour); anti-air
  as "Press X to not die" [D] (15).

### Desktop Tower Defense and Fieldrunners (mazing)
- **Principles:** towers are walls; the maze is the build.
- **How:** DTD came from the Warcraft III "Autumn TD" map, made because few
  games allowed proper mazing; the exit cannot be fully blocked; flyers
  ignore the maze [C] (16). Preece kept iterating after launch on his own
  play stats [D] (17); a peer's summary: "a sandbox out of a few simple
  rules" [D] (18). Fieldrunners rebalanced units, towers and waves "by hand"
  for both casual and experienced players [D] (19).

### Orcs Must Die! (Robot Entertainment)
- **Principles:** the player is in the fight; traps do not block; every
  strong option meets a counter.
- **How:** traps fire on contact; barricades are the only blockers, late,
  costly and breakable, and some enemies jump or target them [C] (20).
  Enemies designed from roles they fill (an elemental that splits) [D] (22).
  The roguelike Deathtrap's between-wave picks "change how players play",
  not stats; losing one rift point is fine, players "don't need to perfect
  levels"; the between-wave timer was dropped for four-player co-op
  [D] (21).

### Anomaly: Warzone Earth (11 bit studios)
- **Principles:** flip the genre: the player routes a convoy through tower
  fields.
- **How:** tactical map to set the route; commander with abilities
  earned by destroying towers [D] (23). Removing one ability (airstrike)
  made mission 11 much harder and players quit; testers knew the game too
  well; 7 of 21 levels cut ("do less, but make it better"); about 15 % of
  PC players tried extra modes [D] (23).

### Rogue Tower (Die of Death Games) and Mindustry (Anuke)
- **Rogue Tower:** each level the player picks the direction the path grows;
  the path twists and splits at random; random upgrade cards (400+) [D] (24).
- **Mindustry:** open-source wave generator [D] (25): linear unit growth per
  spawn group (one more unit every 1–5 waves times a tier factor 1–5,
  capped at 13), a tier
  step every 8–16 waves (+4 per tier, +5 on easy), shields from wave 30 at
  +(20 + 30·difficulty) per wave, 30 % chance per step to switch enemy
  family, bosses near wave 50–70, a hard cap of 150 waves ("after which
  everything gets boring"), harder settings shift the schedule earlier.

### Arknights (Hypergryph)
- **How (analyst):** units cost deployment points that regenerate in battle,
  not kill income; stars by enemies leaked; tutorial operations per new
  mechanic; failure refunds stamina (100 %, then 95 %); auto-replay after a
  3-star clear; many stages have a documented dominant solution [C] (26).
  Low confidence: no developer account read.

### Academic and practitioner work
- A NEAT wave director matched human-designed waves in a blind A/B test (22
  players), engagement gain inconclusive [M] (29). TD proposed as a test bed
  for experience-driven PCG [M] (30). A Goal Defense developer published
  the coverage inequality and economy targets below [D] (27).

## Recurring principles

Ranked by games sharing them, then evidence.

1. **Introduce one enemy or tower alone, through play** (PvZ, Kingdom Rush,
   Arknights; high). Produces: a table `level | new
   enemy/tower | property | first wave it appears | towers that answer it`.
   Checks: ≤ 1–2 new entries per level; a new enemy's first wave is small
   and beatable by the towers already owned; a weakest bot (random legal
   placement, greedy spend) clears level 1; tutorial text ≤ 8 words on
   screen; hints fire only on a logged mistake.
2. **Roles and counters, never a single key** (Kingdom Rush, Bloons, Defender's
   Quest, Orcs Must Die, DTD flyers; high). Produces: a tower table `role |
   damage type | range | cost | strong against | fails against` and an enemy
   table `property | resisted by | beaten by`. Checks: every enemy is beaten
   by ≥ 2 towers and resisted by ≥ 1; a bot per single-tower strategy loses
   by level 3; range gets lower DPS per cost than melee or close range.
3. **Graded failure** (Defense Grid cores, Kingdom Rush lives and stars,
   Arknights stars, Orcs Must Die; high). Lives or carried objectives give a
   partial loss, a second chance, and difficulty inside one map. Checks:
   the median bot finishes with some loss; an expert bot can finish
   lossless; no single leak ends a normal level. *Inference:* a stress-free
   mode keeps leaks as score, never as game over (the skill's stance).
4. **Information before commitment** (Defender's Quest, PvZ; medium).
   Exact numbers; pause with full actions; speed 0.25×–4×; function
   readable from the sprite. *Inference:* range shown before placing and
   the next wave's types shown before it starts.
   Checks: the state dump at every wave start lists the coming enemies; a
   placement preview equals the built tower's range in the simulation.
5. **Path control is a decision about choice count** (DTD, Fieldrunners
   vs Kingdom Rush, Defender's Quest; Orcs Must Die and Rogue
   Tower as middle grounds; high). Fixed path: slots, fewer choices per
   moment. Mazing: towers are walls; placement that blocks the exit is
   refused; flyers or wall-breakers stop pure mazing. Checks: breadth-first
   search after every placement (path exists, length logged); a maze bot
   reports path length ÷ shortest open path, and a ratio that wins every
   level with one cheap tower is a degenerate maze.
6. **Balance from measured use, in small steps** (Bloons, DTD, Fieldrunners,
   Defender's Quest, Anomaly; high). Produces: a log per bot run of towers
   bought, damage dealt, leaks. Checks: flag a tower in < 5 % or > 50 % of
   winning bot builds; change one or two numbers per pass and rerun all
   bots (*inference*, thresholds mine); new-player bots, not tuned ones, judge
   difficulty (Anomaly's testers).
7. **Upgrades change the decision** (Bloons paths, Kingdom Rush branches,
   Deathtrap threads, Rogue Tower cards; medium). Two branches per tower that
   lock each other, each beating a different enemy property.
8. **The player stays active between waves** (Kingdom Rush spells and hero,
   Orcs Must Die, Anomaly, Arknights skills; medium), but as decisions, not
   reflexes (Defender's Quest, Defense Grid's one-hand play). Cooldown
   abilities are a valve for a bad build, not a required twitch.
9. **Economy: build every one or two waves** (Goal Defense, PvZ sun,
   Arknights; medium). Kill income or regenerating points; an economy unit
   that costs board space. Checks: the greedy bot buys something every 1–2
   waves; the board is 60–70 % full at the end.
10. **The theme states function and stakes** (PvZ, Defense Grid, Anomaly;
    medium). What is protected is visible and loses visibly (a core carried
    away, a house door). Story through one voice reacting to play; long
    cutscenes and thin dialogue both hurt [D] (14,23).
11. **Waves as data from a few curves** (Mindustry, Kingdom Rush paper, NEAT;
    medium). Spawn groups with begin, end, spacing, count growth, cap,
    and a shield or HP ramp; seeded; tier steps and family switches give
    variety.

**Headless checks in one list:** path exists after each placement; a
DPS-versus-wave-HP curve per strategy bot (damage the defence can deal while
the wave is in range ≥ wave HP); every wave cleared by at least one bot;
no wave cleared by the do-nothing bot after level 1; no single-tower or
single-maze bot wins every level; the median bot's leaks fall over a
level's waves and rise over the campaign.

## Numbers to start from

| Constant or formula | Value | Source |
|---|---|---|
| Coverage | DPS × (path tiles in range + wave length in tiles) ÷ speed ≥ count × HP | Goal Defense [D] (27) |
| Basic tower | 20 DPS, covers 3–3.5 path tiles, 60 coins | (27) |
| Basic enemy | speed 0.8 tiles/s, HP ≤ 80 (8 shots) | (27) |
| First-wave reward | ≥ 5–6 coins per kill, enough for one tower after wave 1 | (27) |
| Purchase rhythm | a new tower every 1–2 waves; board 60–70 % full at end | (27) |
| Session | 20 waves ≈ 10–15 min | (27) |
| Wave count growth | +1 unit every k waves, k = random 1–5 × tier factor 1–5; cap 13 per group | Mindustry [D] (25) |
| Tier step | every 8–16 waves, +4 per tier | (25) |
| Extra HP ramp | from wave 30, +(20 + 30·d) shield per wave | (25) |
| Wave cap | 150, then "boring" | (25) |
| Armour tiers | 50, 60, 80, 95 % | Kingdom Rush data [C] (6) |
| First wave | 3 enemies against 3 defenders | (6) |
| New content | about every 5 levels; money after level 10 | PvZ [D] (1,2) |
| On-screen text | ≤ 8 words | PvZ [D] (1) |
| Game speed | 0.25×, 0.5×, 1×, 2×, 4× | Defender's Quest [D] (15) |
| Roster | 24 tower types → ≥ half dominated | (15) |
| Balance step | one price or stat per change (e.g. pierce 2 → 3) | Bloons [D] (10–12) |
| Failure refund | 100 % first retry, 95 % later | Arknights [C] (26) |

No acclaimed source published an interest rate or sell refund; use them
only with a bot check that saving never beats building (*inference*).

## What does not transfer, and how to scale it down

- **Telemetry and live balance** (Bloons, DTD): replace with seeded bot
  populations run on every change.
- **Roster size** (25 towers × 3 paths × 5 tiers): 4–5 towers, 2 locking
  branches each, 6–8 enemy properties.
- **Campaign size** (12–20 levels, hundreds in Arknights): 5–8 levels, one
  idea each, closing level combines them.
- **Heroes with many upgrades, Paragons, co-op**: one active ability on a
  cooldown, or none.
- **Action hybrid or reverse TD**: only when the core verb is moving or
  routing; it doubles the feel work.
- **Learned wave directors** (NEAT, RL): a parametric seeded generator as in
  Mindustry.
- **Roguelike expanding paths**: need a card pool and many runs of testing;
  start with fixed maps.
- **Gacha, stamina, premium heroes**: out of scope and against the skill's
  rule on paid random rewards.

## What the skill took

Recurring principles 1 to 11 as rules and checks (teaching table, role and
counter tables, graded failure, information before commitment, the path
model and its search, measured balance, locking branches, decisions
between waves, the build rhythm, visible stakes, waves as data); the
coverage formula and the starting tower, enemy, and session numbers;
the scale-down (4-5 towers, 5-8 levels).

## Rejected

- Dungeon Warfare: no developer source found.
- BTD6 Paragon degree formula: wiki-only and changed in v39 and v57.
- Interest rates (3–5 % per wave): only small itch.io games publish them.
- Kingdom Rush hero and tower rationale: no developer account found.
- Arknights block counts, retreat rules: guide-level sources only.
- Tokyo master's thesis on RL level generation: inconclusive results.
- NEAT "engagement increase": its own authors call it inconclusive.

## Sources

| # | Title | Author / org | Evidence | Date | URL |
|---|---|---|---|---|---|
| 1 | GDC 2012: 10 tutorial tips from Plants vs. Zombies creator George Fan | Tom Curtis, Game Developer | D (talk report) | 2012-03-09 | https://www.gamedeveloper.com/design/gdc-2012-10-tutorial-tips-from-i-plants-vs-zombies-i-creator-george-fan |
| 2 | How I Got My Mom to Play Through Plants vs. Zombies (notes) | hamatti.org talk notes | D (talk notes) | n.d. | https://notes.hamatti.org/sources/talks/how-i-got-my-mom-to-play-through-plants-vs.-zombies |
| 3 | George Fan and his cat on the making of Plants vs. Zombies | Graham Smith, PC Gamer | D | 2010-11-02 | https://www.pcgamer.com/making-of-plants-vs-zombies/ |
| 4 | Reinforcement Learning for High-Level Strategic Control in Tower Defense Games | Bergdahl, Sestini, Gisslén (CoG 2024) | M | 2024-06-12 | https://arxiv.org/abs/2406.07980 |
| 5 | Making a Hit Tower Defense Game: A Top App Dev Interview | Alvaro Azofra, Kodeco | D | 2013-02-22 | https://www.kodeco.com/2769-making-a-hit-tower-defense-game-a-top-app-dev-interview |
| 6 | Kingdom Rush – the wonderful Campaign level design | David Harlow, Game Developer blog | C (game data) | 2013-10-25 | https://www.gamedeveloper.com/design/kingdom-rush---the-wonderful-campaign-level-design |
| 7 | Ironhide co-founder Pablo Realini talks Kingdom Rush 5 | Daniel Griffiths, PocketGamer.biz | D | 2024-06-21 | https://www.pocketgamer.biz/ironhide-co-founder-pablo-realini-talks-kingdom-rush-5-and-premiums-place-in-2024/ |
| 8 | Kingdom Rush 6: Genesis dev interview (Juan Fernández) | Iwan Morris, Pocket Gamer | D | n.d. (Jul 30) | https://www.pocketgamer.com/kingdom-rush-6-genesis/dev-interview/ |
| 9 | Automatic generation of tower defense levels using PCG (abstract) | S. C. Liu et al., FDG 2019 | M | 2019-08-26 | https://doi.org/10.1145/3337722.3337723 |
| 10 | Bloons TD 6 Update 57.0 notes | Ninja Kiwi | D | 2026-10-08 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1846018067931512 |
| 11 | Bloons TD 6 Update 56.0 notes | Ninja Kiwi | D | 2026-08-06 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1840310314340464 |
| 12 | Bloons TD 6 Update 55.0 notes | Ninja Kiwi | D | 2026-06-04 | https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1834602721186059 |
| 13 | Bloons TD 6 store page | Ninja Kiwi | D | read 2026-11-25 | https://store.steampowered.com/app/960090/Bloons_TD_6/ |
| 14 | Defense Grid, the "beer game" that changed a genre | Eric Watson, PC Gamer (Michael Austin) | D | 2018-04-24 | https://www.pcgamer.com/defense-grid-the-beer-game-that-changed-a-genre |
| 15 | Optimizing Tower Defense for Focus and Thinking – Defender's Quest | Lars Doucet, Game Developer | D | 2014-09-23 | https://www.gamedeveloper.com/design/optimizing-tower-defense-for-focus-and-thinking---defender-s-quest |
| 16 | Desktop Tower Defense | Wikipedia | C (secondary) | read 2026-11-25 | https://en.wikipedia.org/wiki/Desktop_Tower_Defense |
| 17 | The Lone Coder: Minter, Preece and Cooper talk doing it yourself | Game Developer | D | 2008-08-04 | https://www.gamedeveloper.com/game-platforms/the-lone-coder-minter-preece-and-cooper-talk-doing-it-yourself |
| 18 | Interview: Flash Tower Defense creators on VC deal | Chris Remo, Game Developer | D | 2008-11-18 | https://www.gamedeveloper.com/game-platforms/interview-flash-i-tower-defense-i-creators-on-vc-deal-social-gaming-site |
| 19 | Build it and they will play: the making of Fieldrunners | Fraser MacInnes, PocketGamer.biz | D | 2009-10-21 | https://www.pocketgamer.biz/build-it-and-they-will-play-the-making-of-fieldrunners/ |
| 20 | Orcs Must Die: Blocking Strategies | Gregory Avery-Weir, Ludus Novus | C | 2015-05-06 | https://ludusnovus.net/2015/05/06/orcs-must-die-blocking-strategies/ |
| 21 | Orcs Must Die! Deathtrap review and interview (Kyle Snyder) | Shaun Cichacki, VICE | D | 2025-01-27 | https://www.vice.com/en/article/orcs-must-die-deathtrap-combines-tower-defense-with-roguelikes-so-we-combined-a-review-with-an-interview |
| 22 | Orcs Must Die! 2: The Gameranx Interview (Justin Korthof) | Jacob Saylor, Gameranx | D | 2012-05-03 | https://gameranx.com/features/id/6555/article/orcs-must-die-2-the-gameranx-interview |
| 23 | Postmortem: 11 bit studios' Anomaly: Warzone Earth | Paweł Miechowski, Game Developer | D | 2013-01-28 | https://www.gamedeveloper.com/business/postmortem-11-bit-studios-i-anomaly-warzone-earth-i- |
| 24 | Rogue Tower store page | Die of Death Games | D | 2022-01-28 | https://store.steampowered.com/app/1843760/Rogue_Tower/ |
| 25 | Mindustry `Waves.java`, `SpawnGroup.java` | Anuken (Mindustry) | D (source code) | read 2026-11-25 | https://github.com/Anuken/Mindustry/blob/master/core/src/mindustry/game/Waves.java |
| 26 | Arknights: Tower Defense Redefined | Matt Dion, Naavik | C | 2023-01-05 | https://naavik.co/deep-dives/arknights-tower-defense-redefined/ |
| 27 | Balance in td-games (Goal Defense) | Alexandra Sidorina, Game Developer blog | D | 2013-06-05 | https://www.gamedeveloper.com/design/balance-in-td-games |
| 28 | Tower Defense Game Rules (Part 1) | Teddy Phan, Game Developer blog | C | 2017-04-27 | https://www.gamedeveloper.com/design/tower-defense-game-rules-part-1- |
| 29 | A NEAT Approach to Wave Generation in Tower Defense Games | Daniel Hind, Carlo Harvey (Birmingham City University) | M | n.d. | https://www.open-access.bcu.ac.uk/13568/1/A_NEAT_Approach_to_Wave_Generation_in_Tower_Defense_Games___IMET.pdf |
| 30 | Computational intelligence and tower defence games (abstract) | Avery, Togelius, Alistar, IEEE CEC | M | 2011 | https://doi.org/10.1109/CEC.2011.5949738 |
