# Strategy games: RTS and 4X

**Question.** What do acclaimed real-time strategy and 4X games teach that
a coding agent can apply when it designs or builds one? It shaped the skill's
[`references/strategy.md`](../../skills/game-design/references/strategy.md)
(the skill names no games; this page names them as evidence). Choice
health (`systems.md`) and economies (`builders.md`) are not repeated.

**Researched** November 2026 (sources read 2026-11-25).
**Confidence:** high = several games and developer accounts agree; medium =
one or two developer accounts; low = one source or inference.
**Evidence:** [D] developer account; [M] measured; [C] critic opinion.
*Inference* marks my reading. GDC Vault recordings were not readable;
talks are cited through reports of them.

## Per game

### StarCraft II
- **Principles:** few units, each with one clear role and a visible
  counter; counters that skill and terrain can flip; readability for
  spectators shapes art and roster.
- **How:** 12 to 15 unit types per race, 45 in total [D] (1). Early
  builds had 15 to 18 per race, cut to 14 because overlapping roles
  confused matchups [D] (2). A new unit means removing one [D] (3). Thor
  overlapped the Siege Tank; Corruptor kills spawned fliers and "created
  chaos"; Roach regeneration made fights random [D] (2). Units "as big as
  we dare": the Ultralisk shrank because 20 Zerglings hid behind it
  [D] (1). Banelings beat Marines, Stim flips it, Baneling upgrades flip
  it back [D] (1); Zealots beat Stalkers "unless the Stalkers kite"
  [D] (2). Rushes stay if easy to block [D] (1,2).
- **Testing:** adjusted win rates (matchmaking pushes raw rates to 50 %);
  55:45 acceptable, beyond 60:40 investigated; one input among several
  [D/M] (4). The beta found strategies internal play missed [D] (2). First
  reactions to a change fade once people play it [D] (3).

### Warcraft III
- **Principles:** small armies keep heroes central; a brake on army size
  pushes players out of their base.
- **How:** upkeep cuts gold income to 70 % at 51 to 80 food and 40 % at
  81 to 100; stated aims: less turtling, a real choice of army size, and
  "the more units … the less powerful Heroes" [D] (6). Control groups let
  a player reach heroes inside an army, which made casters stronger
  [D] (5). A critic calls upkeep a "speed limit" players resent, unlike
  "speed bumps" they choose to clear (houses, barracks) [C] (7).

### Age of Empires II: Definitive Edition
- **Principles:** keep the feel, balance around it; near-symmetric civs
  with bonuses; an AI that plays by the rules.
- **How:** "we can balance the game but … the feeling stays"; changes
  tested with the community and some rejected [D] (8). The old AI had
  extra resources and full map vision; the new one scouts and uses
  strategies from 20 years of competitive play; the old AI stays as an
  option [D] (8). Patches move single numbers by 8 to 20 %: Scorpion attack
  12 → 11, Heavy 16 → 14 [D] (10); ram attack on buildings 125 → 150,
  Crossbowman upgrade gold 125 → 100, market base food rate 100 → 115
  [D] (9).

### Company of Heroes
- **Principles:** territory, not hoarding, makes income; position is the
  decision.
- **How:** maps split into territories with one capture point each;
  income grows with territory connected to headquarters; directional
  cover makes every move order a judgement of geometry; retreat
  automatically saves squads, and surviving veterans become stories;
  mechanics tied to visible objects read at a glance [C] (11).

### Supreme Commander
- **Principle:** strategy happens before the battle; give the player a
  view where planning is possible.
- **How:** strategic zoom with larger maps was "the key design element";
  "strategy is what happens before the battle" [D] (12).

### Northgard
- **Principles:** RTS for builders: few units, slow expansion, several
  victories from the theme.
- **How:** a tile map; colonising costs rise over time, which paces
  expansion and blocks direct rushes; tiles cap building slots; micro
  minimised, many actions automated; Lore, Trade, Fame, and Domination
  victories from Viking culture; mid-game story goals (Yggdrasil) force
  adaptation; a live data logger tracked resources, jobs, and territory
  size in playtests [D] (13).

### They Are Billions
- **Principles:** the enemy is the theme; one irreversible run; pause
  turns speed into planning.
- **How:** zombies are "the cornerstone of the game design" and cannot be
  swapped for orcs; every action has irreversible consequences; small
  groups merge into hordes; pause rewards planning over command speed;
  30,000 zombies per hive [D] (14).

### Civilization (I to VII)
- **Principles:** a game is a series of interesting decisions; fight the
  snowball and the late-game slog; AI cheats must be invisible or
  explicit.
- **How:** good decisions trade off, are situational, persist, and are
  informed; "the worst thing you can do is just move on" after a choice;
  complex decisions back to back overwhelm, simple ones at slow moments
  bore; about a third of ideas are cut [D] (15).
- **AI:** small hidden bonuses drew no complaints; free units built under
  fog and instant Wonders did; AI tech cartels felt unfair, so Civ IV
  limited AI-to-AI trading [D] (16). Design only mechanics the AI can use
  [D] (17). Civ V's AI was too random; a simpler, results-focused AI is
  stronger and easier to debug [D] (18).
- **Snowball and tedium:** one unit per tile filled the map and broke the
  AI; a fix needed a map at least four times larger; slower production
  to thin units added waiting [D] (18). Civ V's last third felt empty; an
  AI "Mayhem Level" stirs trouble in long calm stretches [D] (19).
  Civ VII splits a game into three Ages because of snowballing,
  per-unit micromanagement, and "more than half" of Civ VI players never
  finishing a campaign; each Age ends in an escalating crisis and resets
  trees and resources while legacies carry over [D/M] (20). City spam was
  fought with corruption, exponential maintenance, happiness, and minimum
  distances [D] (27).

### Old World
- **Principles:** every action costs; characters die so the empire never
  settles; events tell the story; undo makes a large option space
  bearable.
- **How:** Orders are a per-turn action budget; when every unit moves
  "there is no reason NOT to take an action", and 100 units mean 100
  low-stakes decisions; automation signals actions without a trade-off
  [D] (21). About 99 variants tried; most units now move three times per
  turn, more at a steep cost; overpowered variants became late laws
  [D] (21). Undo, possible because combat is deterministic, became a
  pillar [D] (21). One unit per tile, units pass through friends, fixed
  and widely spaced city sites [D] (24). Rulers age and die; each of ten
  archetypes grants powers only on the throne, about 10 % of the time
  [D] (22). Tech drawn as four cards; buy price twice sell price [D] (22).
  Families judge the player like foreign powers so the game does not
  "slide into auto-pilot"; opinion flows one way to avoid loops [D] (25).
  3,000+ events as a deck (trigger, requirements, effects, weighted
  pick), loosely coupled so writers work apart [D] (26). The AI gets no
  events or bonuses; difficulty is more starting cities; it wins only by
  visible victory points tied to city sites (30 on one map) [D] (23).

### Endless Space and Endless Legend
- **Principle:** asymmetry by rule-breaking from the fiction.
- **How:** every faction but humans breaks a major rule (one cannot
  reproduce and spends industry on itself; one cannot declare war);
  accepted imbalance because players "go crazy" exploiting it; years of
  community feedback [D] (28). Source covers Endless Space; Legend
  shares the approach (*inference*).

### The Battle of Polytopia
- **Principle:** a small 4X is a board game: visible stats, rule-based
  combat, small maps.
- **How:** maps of 121 to 900 tiles; unit stats visible to both sides;
  Domination and scored Perfection modes; Elo ladder [D] (29).

### AI opponents (cross-game)
- Halo Wars 2: a macro planner (build, tech, powers, army) over a micro
  selector; designers write strategy tables in data; five styles (Rush,
  Boom, Map Control, Fast Tech, Turtle) and ten micro behaviours; no
  fog or cost cheats; skirmish difficulty scales one Legendary table
  down; low AIs turtled too well for novices and were weakened [D] (30).
- AlphaStar: self-play alone cycles like rock-paper-scissors and forgets
  old counters; exploiter agents exist only to find the main agent's
  flaws; capped at 22 actions per 5 s with a camera view [D] (31).
- microRTS: scripted bots won five competitions before a learned agent
  (70 GPU-days of training); 100 ms per decision; maps 8 × 8 to 64 × 64;
  round robin, 20 games per pair per map, 10 per side [M] (32).
- Restricted play: agents denied an option against full agents measure
  balance without playtests [D] (33, abstract).

### Agent-built RTS
- Battle Drones (Claude Code, 321 commits): v1 "wasn't any fun", v3
  boring; balance by 1,200+ AI-vs-AI matches; games undecided after 25
  minutes fell from 14 % to 0.9 %, wins by a side 800+ scrap behind rose
  from 24 % to 46 %; deterministic simulation needed custom sin and cos
  because browsers differed [D/M] (34).
- A Godot RTS by Claude alone: contradictory design notes broke
  movement; the author lost touch with the code and stopped [D] (35).

## Recurring principles

Ranked by number of games, then evidence.

1. **Few units, one role each, a counter you can see** (StarCraft II,
   Warcraft III, Polytopia, Old World, Halo Wars 2; high). Rule: 4 to 8
   unit types per side; a new unit replaces one. Produce a roster table
   `unit | role | beats | loses to | flips when`; merge rows with the same
   role. Check: each unit names one counter; a greyscale screenshot at
   play zoom identifies every unit.
2. **Brakes on the leader that the player controls** (Civilization IV to
   VII, Warcraft III, Northgard, Old World, Battle Drones; high). Rule:
   rising expansion cost, upkeep, or contested sites slow the leader;
   prefer brakes the player chooses to clear over flat income cuts. Check:
   in AI-vs-AI logs, the side behind at the midpoint still wins at least a
   quarter of games (*inference* from 24 → 46 %); fewer than 5 % of
   matches stall past the time cap.
3. **Every action costs something** (Old World, Civilization, Civ VII,
   Northgard; high). Rule: an action budget or upkeep per turn; no
   action that is always right. Check: count decisions per turn; flag
   actions a bot always takes (automate or cut them); late turns hold no
   more decisions than mid turns.
4. **An AI that plays the player's rules and shows its mind** (Civ,
   AoE2 DE, Halo Wars 2, Old World; high). Rule: the AI sees only what
   fog shows; difficulty changes starting assets, not hidden income;
   personalities are data tables; the AI's mood and victory progress are
   visible. Check: a test that the AI never reads hidden tiles; each
   personality's trace differs in build order; a simple scripted rush
   beats the lowest AI.
5. **Balance in a band, by many matches, in small steps** (StarCraft II,
   AoE2 DE, AlphaStar, microRTS, Battle Drones; high). Rule: round robin
   of every faction pair × map × side; change one number by 8 to 20 % per
   step. Check: each pairing within 45 to 55 % (55:45 is Blizzard's
   accepted band); a bot denied any one unit loses more often (else the
   unit is dead weight); add an exploiter bot that searches for a
   dominant build. About 400 games per pairing resolve ±5 points at 95 %
   (*inference*, binomial); with 20, a fair pairing falls outside the
   band about half the time.
6. **Counters that skill and position flip** (StarCraft II, Company of
   Heroes, Old World; medium). Rule: terrain, facing, or an upgrade can
   reverse a matchup. Check: a scripted micro or flanking bot wins a
   matchup a plain bot loses.
7. **The map makes the conflict** (Company of Heroes, Civ VI, Northgard,
   Old World, Supreme Commander; medium). Rule: income comes from places
   that must be held; sites are fixed and spaced. Check: mirrored map,
   side-swapped matches; at least one contested site between bases.
8. **Story from systems** (Old World, Company of Heroes, They Are
   Billions, Northgard; medium). Rule: the enemy and the victories come
   from the fiction; persistent characters or squads die. Check: event
   deck as data with trigger, requirements, effects; a test that each
   event fires in some seeded run.
9. **Asymmetry by breaking one rule** (Endless, StarCraft II; medium).
   Start symmetric with bonuses (AoE2); each extra faction breaks one rule
   for a fictional reason. Check: principle 5 per faction.
10. **Preview and undo where deterministic** (Old World, Polytopia;
    medium). Check: same seed and orders give the same result; undo
    restores the state hash.

**Also headless** (*inference*, no published numbers): first decision
with two viable options by 30 s or turn 2; income share per side per
minute or turn (a runaway leader's share never falls back); no opening
in more than half of winning traces.

## Numbers to start from

| Constant | Value | Source |
|---|---|---|
| Unit types per side | 12 to 15 (SC2); 4 to 8 for a small game (*inference*) | 1, 2 |
| Accepted win-rate band | 55:45; investigate beyond 60:40 | 4 |
| Upkeep brackets | ≤50 food 100 %, 51–80 70 %, 81–100 40 % income | 6 |
| Balance step size | 8–20 % per number per patch | 9, 10 |
| Moves per unit per turn | about 3, extra at a steep cost | 21 |
| Leader power uptime | about 10 % of a game per archetype | 22 |
| Market spread | buy price = 2 × sell price | 22 |
| Tech choice | draw 4 options | 22 |
| Events | 3,000+ (Old World); deck of triggers, requirements, effects | 26 |
| Age length (Civ VII) | 150–200 turns, 3–4 hours; 3 Ages | 20 |
| Unfinished campaigns (Civ VI) | more than half of players | 20 |
| AI decision budget | 100 ms per step | 32 |
| Small RTS maps | 8 × 8 to 64 × 64 | 32 |
| Balance tournament | 20 games per pair per map, 10 per side | 32 |
| Small 4X maps | 121 to 900 tiles | 29 |
| Comeback target | wins from far behind 24 → 46 %; stalls 14 → 0.9 % | 34 |

## What does not transfer, and how to scale it down

- **Esports balance** (millions of games): seeded bot round robins; the
  45–55 band still applies.
- **Learned AI** (AlphaStar, microRTS agents: GPU-days): scripted bots
  with personality tables; microRTS shows they hold up.
- **Hundreds of units, 30,000 zombies, strategic zoom:** at most 50
  units per side; one screen or a minimap; a population cap as a constant
  with a performance test.
- **Full 4X length** (Civ VII Ages, 3–4 hours each): a 20 to 40 turn game
  on 121 tiles (Polytopia scale), a scored ending, and one crisis.
- **One unit per tile** needs room (Shafer: four times the map): allow
  passing through friends, or stacks with shared damage.
- **3,000 events:** 10 to 20 events with triggers on game state.
- **Real-time vs turn-based:** turn-based or pausable real time is
  easier to test, preview, and undo; real time needs a fixed tick and
  determinism across platforms (34).
- **Asymmetric factions:** one symmetric faction first; a second only
  after the round robin passes.

## What the skill took

Recurring principles 1 to 10 as rules and checks (roster table, brakes the
player clears, action costs, a fair visible AI, the 45-55 % band with
8-20 % steps, flips, held sites, an event deck, undo); the small-game
scale (4-8 units, 20-40 turns on about 121 tiles, at most 50 units);
the upkeep brackets; the headless thresholds marked as inference.

## Rejected

- Command & Conquer: GDC 2019 postmortem is video only; no text read.
- Stellaris and Europa Universalis: crisis dev diary unreachable; read
  only performance notes in search snippets.
- Frostpunk: only search snippets read; its laws belong to `builders.md`.
- AI cheats that visibly change outcomes (free units under fog, instant
  Wonders): resented (16).
- Real-time clock for Orders and stockpiled Orders: tried and dropped in
  Old World (21).
- Stacking where all units take damage: Old World dropped it after a
  year; focus fire undercut retreats (24).
- Win rates as sole balance evidence: Blizzard calls them one input (4).

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | The sacrifices of StarCraft II made in the name of sport | Kotaku (Browder, GDC 2011) | D | 2011-03 | https://kotaku.com/the-sacrifices-of-starcraft-ii-made-in-the-name-of-spor-5777029 |
| 2 | An extensive interview with StarCraft II's design director | Game Informer (Browder) | D | 2010-04-08 | https://gameinformer.com/b/features/archive/2010/04/08/an-extensive-interview-with-starcraft-ii-design-director.aspx |
| 3 | The design of StarCraft II | Gamasutra / Game Developer (Browder) | D | 2009 | https://www.gamedeveloper.com/business/the-design-of-i-starcraft-ii-i- |
| 4 | StarCraft II: The Balancing Act | Blizzard | D/M | 2010-11 | https://news.blizzard.com/en-us/article/1136961/starcraft-ii-the-balancing-act |
| 5 | GDC: The Blizzard approach to multiplayer design | Game Developer (Pardo) | D | c. 2010 | https://www.gamedeveloper.com/game-platforms/gdc-the-blizzard-approach-to-multiplayer-design |
| 6 | Warcraft III basics: Upkeep | Blizzard (classic.battle.net) | D | c. 2002 | https://classic.battle.net/war3/basics/upkeep.shtml |
| 7 | The importance and challenge of speed bumps in RTS economies | Brandon Casteel, Game Developer blog | C | 2021-10-08 | https://www.gamedeveloper.com/game-platforms/the-importance-and-challenge-of-speed-bumps-in-rts-economies |
| 8 | Knowing what to change in modernizing RTS classic Age of Empires 2 | GameDaily (Isgreen) | D | 2019 | https://gamedaily.biz/?p=1165 |
| 9 | Age of Empires II: DE update preview 125283 | World's Edge | D | n.d. | https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-preview-125283/ |
| 10 | Age of Empires II: DE update 141935 | World's Edge | D | n.d. | https://www.ageofempires.com/news/age-of-empires-ii-definitive-edition-update-141935/ |
| 11 | On Company of Heroes | Brendon Chung, Blendo Games | C | 2017-05-25 | https://blendogames.com/news/post/2017-05-25-on-company-of-heroes |
| 12 | Q&A: Chris Taylor talks strategy | MCV/Develop | D | n.d. | https://www.mcvuk.com/development-news/qa-chris-taylor-talks-strategy/ |
| 13 | Crafting the multiple victory states of the RTS Northgard | Game Developer (Vidal) | D | 2017-04 | https://www.gamedeveloper.com/design/crafting-the-multiple-victory-states-of-the-rts-i-northgard-i- |
| 14 | The making of early access hit They Are Billions | GamesBeat (Arribas) | D | 2018 | https://gamesbeat.com/the-making-of-early-access-hit-they-are-billions/ |
| 15 | GDC 2012: Sid Meier on how to see games as sets of interesting decisions | Leigh Alexander, Game Developer | D | 2012-03 | https://www.gamedeveloper.com/design/gdc-2012-sid-meier-on-how-to-see-games-as-sets-of-interesting-decisions |
| 16 | Analysis: Game AI & our cheatin' hearts | Soren Johnson, Game Developer | D | 2009-09 | https://www.gamedeveloper.com/game-platforms/analysis-game-ai-our-cheatin-hearts |
| 17 | Analysis: AI fallibility and the Chick parabola | Soren Johnson, Game Developer | D | 2010 | https://www.gamedeveloper.com/game-platforms/analysis-ai-fallibility-and-the-chick-parabola |
| 18 | Revisiting the design of Civ 5 | Jon Shafer, Game Developer | D | 2013-02 | https://www.gamedeveloper.com/design/revisiting-the-design-of-civ-5 |
| 19 | City management, mayhem, and Sid Meier's wisdom: making Civilization VI | Game Developer (Beach, Shirk) | D | c. 2016 | https://www.gamedeveloper.com/design/city-management-mayhem-and-sid-meier-s-wisdom-making-i-civilization-vi- |
| 20 | Civilization VII Dev Diary #1: Ages | Firaxis | D/M | 2024 | https://civilization.2k.com/civ-vii/game-guide/dev-diary/ages |
| 21 | My Elephant in the Room, Part 1 | Soren Johnson | D | 2023 | https://www.designer-notes.com/?p=2037 |
| 22 | My Elephant in the Room, Part 2 | Soren Johnson | D | 2023 | https://www.designer-notes.com/?p=2087 |
| 23 | My Elephant in the Room, Part 3 | Soren Johnson | D | 2023 | https://www.designer-notes.com/?p=2155 |
| 24 | Old World Designer Notes #3: One Unit per Tile | Soren Johnson | D | c. 2021 | https://www.designer-notes.com/?p=1696 |
| 25 | Old World Designer Notes #8: Opinion | Soren Johnson | D | 2021-09-15 | https://www.designer-notes.com/?p=1722 |
| 26 | Old World Designer Notes #9: Events | Soren Johnson | D | c. 2021 | https://www.designer-notes.com/?p=1733 |
| 27 | AI, games, and Civilization (conversation with Soren Johnson) | Frank Lantz | D | n.d. | https://franklantz.substack.com/p/ai-games-and-civilization |
| 28 | How imbalance in the Endless series led to a new take on the 4X genre | Game Developer (de Waubert) | D | n.d. | https://www.gamedeveloper.com/design/how-imbalance-in-the-i-endless-i-series-led-to-a-new-take-on-the-4x-genre |
| 29 | Comparing chess with The Battle of Polytopia | Midjiwan general manager, Chess.com | D | n.d. | https://chess.com/blog/midjitoo/comparing-chess-with-the-battle-of-polytopia |
| 30 | Atriox's commander AI in Halo Wars 2 | Game Developer blog | D | n.d. | https://gamedeveloper.com/design/atriox-s-commander-ai-in-halo-wars-2 |
| 31 | AlphaStar: Grandmaster level in StarCraft II using multi-agent RL | DeepMind | D/M | 2019-10-30 | https://deepmind.google/discover/blog/alphastar-grandmaster-level-in-starcraft-ii-using-multi-agent-reinforcement-learning/ |
| 32 | A competition winning deep reinforcement learning agent in microRTS | Goodfriend, arXiv 2402.08112 | M | 2024-02 | https://arxiv.org/html/2402.08112v2 |
| 33 | Evaluating competitive game balance with restricted play (abstract) | Jaffe et al., AIIDE | D | 2012 | https://ojs.aaai.org/index.php/AIIDE/article/view/12513 |
| 34 | Battle Drones | Simon Willison | D/M | 2026-10-20 | https://simonwillison.net/2026/Oct/20/battledrones/ |
| 35 | Building an RTS in Godot: what if Claude writes all code? | Lucca Sanwald, DEV Community | D | n.d. | https://dev.to/datadeer/part-1-building-an-rts-in-godot-what-if-claude-writes-all-code-49f9 |
