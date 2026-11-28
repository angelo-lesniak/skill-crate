# Survival, crafting, and sandbox games

**Question.** What do acclaimed survival, crafting, and sandbox games
teach that a coding agent can apply when it designs or builds one?
It shaped the skill's
[`references/survival.md`](../../skills/game-design/references/survival.md)
(the skill names no games; this page names them as evidence). Chains, "hurt, don't kill" in a colony, and
showing the bottleneck are in `builders.md` and not repeated.

**Researched** November 2026 (sources read 2026-11-25).
**Confidence:** high = several games and developer accounts agree;
medium = one or two developer accounts; low = one source or inference.
**Evidence:** [D] developer account; [M] measured (shipped game
scripts, or a wiki documenting values read from code); [C] critic
opinion; [A] academic. *Inference* marks my reading. GDC Vault, Klei's
forums and support site were unreadable; talks are cited through
session descriptions or notes.

## Per game

### Don't Starve and Don't Starve Together (Klei)
- **Principles:** several easy needs at once, none ever finished; harsh,
  with no tutorial or achievements; a death leaves knowledge; art "dark
  and creepy" yet appealing.
- **How:** Klei "embrace[d] the more punishing aspects", dropping
  tutorials and achievements; a player who lost a long run kept "the
  knowledge that they gained" [D] (1). Burton and Gorey references; aim
  of "systems-exploration" with weight on character and theme [D] (2).
  Layering: make light while gathering food and materials, defending,
  preparing for winter [D] (5). Shipped constants: day = 16 segments of
  30 s; hunger 150 burns 75 a day (empty in 16 min); at zero, 150
  health drains in 120 s; sanity drains ten times faster in darkness
  than in light; foods are fractions of a day's need [M] (3). Science
  tech has three levels: about 170 recipes need no station, 63 the
  first, 105 the second, 105 come only from blueprints found in the
  world [M] (3). Worldgen rejects maps with over 5 % disconnected tiles
  or a missing required set piece, retrying up to five times [M] (4).
- **Co-op:** the game "organically scales" with few changes; death
  became a ghost others revive with a craftable item; cooperation is
  not forced [D] (7). Some enemies' health ×1.5 to ×2 "harder for
  multiplayer"; each revive costs 25 % of maximum health, capped at
  75 %, switchable per world [M] (3). high.

### Oxygen Not Included (Klei)
- **Principles:** "it's the layering that makes intense decisions";
  each need easy, "easy to let something slip"; solutions never final;
  teach by discovery and UI.
- **How:** obstacles persist (duplicants never stop breathing); needs
  have degrees (enough air to live, low pressure stresses), so
  beginners brute-force and experts refine the same problem; every
  input needs an output; tuning checks that "the solution to one
  problem doesn't defeat or obsolete" another; the simulation is
  "mostly an illusion" [D] (5). A tutorial would kill the joy of
  figuring things out [D] (6). high.

### Minecraft (Mojang)
- **Principles:** the first night is the hook; later goals are light
  quest goals, not story; recipes discovered, later aided by a book.
- **How:** players "get hooked by the immediate goal of surviving
  their first night"; 1.8 added roguelike-style goals and health that
  regenerates while fed [D] (8). Losing XP on death was roguelike risk,
  with "half" as fallback; a feature is judged by replaying the version
  without it [D] (9); refine by "looking for fun at an early level"
  [D] (10). Advancements and the recipe book arrived together
  in 2017 [D] (11); recipes unlock on holding an ingredient [M] (12).
  Starvation stops at 10 HP on Easy, 1 HP on Normal, kills on Hard
  [M] (12). medium.

### Terraria (Re-Logic)
- **Principles:** bosses are the spine of a sandbox; one boss flips the
  world into a harder state; a final boss closes progression.
- **How:** the creator "was never happy with the idea of Terraria not
  having a final boss" and kept updating without extending progression
  [D] (13). The Guide, present from world creation, shows recipes for any
  item shown to him; the Wall of Flesh turns the world to Hardmode (new
  biomes, ores, stronger enemies); each later boss gates the next
  [M] (14). medium.

### Subnautica (Unknown Worlds)
- **Principles:** no weapons, so threat stays threat; the unknown is
  the core feeling; a beacon, not a quest log. *Inference:* depth works
  as the tier gate.
- **How:** the goal was an open world "where you didn't kill
  creatures"; players called it an accidental horror game, so the team
  leaned on primal fears (open water, drop-offs, darkness, caves,
  oxygen); it "leaves a trail of breadcrumbs off into the fog" and never
  confirms everything was seen [D] (15). No guns came from the
  director's stance after Sandy Hook [D] (16). The sequel's leviathans
  are invincible because players "master the crappy combat" rather than
  live with tension; mitigation (feeders, lures) comes instead [D] (17).
  Survival "support[s] exploration"; players felt they found everything
  while designers kept pointing; an objective is a beacon the player
  works out how to reach [D] (18). The design talk covered "mysterious
  tooltips" and sandbox structure "through radio signals" [D] (19).
  Telemetry on the order players did things drove pacing; in-game
  tickets were triaged by words like "stuck" and by area [D] (20). high.

### Valheim (Iron Gate)
- **Principles:** food is a reward, never a death; bosses gate tiers;
  each biome adds a theme mechanic; forgiving building.
- **How:** "it shouldn't kill you if you don't eat. It becomes more of
  a reward mechanism"; simulation serves play; free repairs, full
  refunds on deconstruction; the first boss drops the antlers for the
  first pickaxe [D] (21). In purgatory "dying is not fun", so "the
  positive effects" win; biomes keep crafting and food fixed but add a
  mechanic; boss cheese was patched in part (Eikthyr's lightning)
  [D] (22). high.

### The Long Dark (Hinterland)
- **Principles:** indifferent nature; time as antagonist; quiet
  stretches give peaks meaning; no hand-holding; choices over realism.
- **How:** "Every minute that goes by, you're slowly dying"; "boredom
  is part of survival"; quiet walking makes the found can of peaches
  matter [D] (23). "Interesting choices", not a realistic simulation;
  the team "almost never" talks about fun [D] (24). No manual or
  waypoints; fire-starting improves with use; injuries persist [D] (25).
  A wolf was placed where players felt too safe [D] (26). medium.

### Project Zomboid (The Indie Stone)
- **Principles:** death is the premise ("This is how you died");
  systems, not moments; handmade map, randomised contents; difficulty
  as levers.
- **How:** "creating systems for players to use and overcome, not
  designing moments"; "controlled randomisation" of zombies, loot and
  weather on a handcrafted map; the same levers make brutal or cosy
  modes [D] (27). Survival over kill counts [D] (28). medium.

### Raft (Redbeet)
- **Principles:** limited freedom is the hook; a constant predator
  keeps the player moving; islands are non-respawning pit stops.
- **How:** the shark was added for tension and to keep players out of
  the water; early a danger, later it shapes where players build;
  handmade islands in procedural order; a destroyed raft is a
  game-over state [D] (29)(30). medium.

### Grounded (Obsidian)
- **Principles:** one fact (shrunk in a backyard) sets scale, enemies,
  dread; "spook zones" set against beauty; story mysteries as direction.
- **How:** a prototype with grass and "a big spider that made everyone
  say, 'Oh, I'm not going over there'" proved the feeling; insects
  follow food and migrate when disturbed [D] (31). Mysteries pull
  players on; "you need those moments of beauty and serenity" for
  contrast; difficulty is tunable; better with a friend [D] (32). medium.

### Crafting as a design space (academic)
- Seven dimensions over 64 systems in 47 games (recipe definition,
  fidelity of action, completion constraints, variable outcome, system
  recognition, expressiveness, progression); undefined recipes with
  high recognition let players discover implicit recipes [A] (33).
  medium.

## Recurring principles

Ranked by games sharing them and evidence strength.

1. **Layer easy needs; none solved for good.** DS, ONI, The Long Dark,
   Raft, Subnautica. Three or four needs, each simple, competing for
   time; every solution decays or can fail. *Produce* a table: need,
   decay per day, sources, failure, feeling. *Check:* a passive bot dies
   at a stated time; a bot serving one need perfectly also dies; an
   attentive bot survives with slack (lowest meter ≥ 20 %); a one-constant
   sweep shows no solution obsoleting another. high.
2. **Reward a met need; punish a missed one slowly.** Valheim,
   Minecraft, DS. A full meter gives a buff; an empty one costs health
   over minutes; the lethal variant is an opt-in setting. *Check:* first
   warning to death spans at least one day phase; the warning shows and
   sounds. high.
3. **Point without telling.** Subnautica, DS, ONI, The Long Dark,
   Minecraft, Terraria. One visible beacon or landmark at all times;
   recipes reveal on touching an ingredient or nearing a station; an
   in-world source answers "how do I make X". *Check:* a bot that only
   follows the current beacon reaches every tier; every recipe has an
   unlock trigger the bot meets. high.
4. **Gate tiers by place or boss, with a key item.** Valheim, Terraria,
   DS; Subnautica by inference. *Check:* the crafting graph is acyclic
   from starting resources; every item reachable; every tier's output
   consumed by the next; no key item lost for good. high.
5. **Keep the threat a threat.** Subnautica, The Long Dark, Grounded.
   For dread, no verb removes a threat permanently; give avoid, lure,
   hide, light. *Check:* no scripted strategy clears a threat type from
   the world. medium.
6. **The world's clock sets the rhythm.** Minecraft, DS, Terraria, The
   Long Dark, Raft. Night, season, weather or predator, each announced
   a phase ahead (dusk). *Check:* a session timeline shows a warning
   before each threat phase and a safe phase after. medium.
7. **Handmade pieces, procedural placement, validated output.** Raft,
   Project Zomboid, DS, Valheim. *Check:* over N seeds, spawn is
   survivable, required pieces lie within a stated distance, walkable
   area is connected, generation succeeds within a retry cap. high.
8. **Simulate only what makes a decision.** Project Zomboid, ONI,
   Valheim, Raft, The Long Dark. *Produce* a row per system naming its
   decision; fake the rest. high.
9. **Say what a death keeps.** DS, Project Zomboid, Minecraft, Valheim,
   DST. Choose permadeath, corpse run or soft death and state what
   persists (map, recipes, skills, base). *Check:* after a death the
   persistent state matches the rule and a new run reaches tier one.
   medium.
10. **Theme sets the survival rules.** Valheim, Subnautica, The Long
    Dark, DS, Grounded. Each need and death rule cites a world fact; a
    rule without one is cut. medium.
11. **Co-op: shared stakes, light scaling, a way back.** DST, Grounded,
    Raft. Revive by a crafted item; scale enemies by a constant first;
    ownership or locks only when strangers join. *Check:* two bots
    survive at least as long as one; neither can strand the other.
    medium.

## Numbers to start from

| Constant | Value | Source |
|---|---|---|
| Day (DS) | 16 × 30 s = 480 s; 10 day, 4 dusk, 2 night segments | [M] (3) |
| Day (Minecraft) | 24,000 ticks = 20 min; daytime 10 min; sunset, sunrise 50 s each | [M] (12) |
| Day (Terraria) | day 15 min, night 9 min | [M] (14) |
| Hunger (DS) | 150 max, −75 per day: empty after 2 days (16 min) | [M] (3) |
| Starvation (DS) | 150 health lost in 120 s; freezing the same | [M] (3) |
| Hungry warning (DS) | below 1/3 | [M] (3) |
| Food value (DS) | berries 1/8 day, vegetable 1/6, meat 1/3, cooked meat 1/2, crock-pot meal 1 | [M] (3) |
| Spoilage (DS) | fast 6, medium 10, slow 15 days | [M] (3) |
| Sanity (DS) | 200; insane below 30, sane again above 35 (hysteresis) | [M] (3) |
| Night drain (DS) | dark −100 per two nights' length; lit −100 per twenty | [M] (3) |
| Seasons (DS) | mild 20 days; winter, summer 15 | [M] (3) |
| Revive cost (DST) | −25 % max health per revive, cap −75 % | [M] (3) |
| Co-op scaling (DST) | some enemy health ×1.5 to ×2; armour durability ×0.7 | [M] (3) |
| Tiers (DS) | ~170 / 63 / 105 recipes at station level 0 / 1 / 2; 105 by blueprint | [M] (3) |
| Worldgen (DS) | reject at >5 % disconnected tiles or a missing required piece; ≤5 tries | [M] (4) |
| Hunger (Minecraft) | 20 points; regenerate 1 HP per 4 s at ≥18; starve 1 HP per 4 s | [M] (12) |
| Boss gate (Terraria) | after the first altar, 10 % chance per night of a mechanical boss | [M] (14) |
| Passive bot (DS) | first night at 7 min; dead of hunger at 18 min | *inference* from (3) |

Formula: express every need in days of supply (food value = fraction
of a day's burn), so balance reads in the clock's unit (3).

## What does not transfer, and how to scale it down

- **Hundreds of recipes, many tech trees** (DS, Terraria): 12 to 20
  recipes, three tiers, one gate item per tier.
- **Full gas, fluid and heat simulation** (ONI, by its own account
  mostly illusion): one simulated resource on a coarse grid, the rest
  as meters.
- **Huge procedural worlds:** 5 to 10 handmade rooms placed by seed,
  with the invariants above.
- **Fear from 3D depth, sound and darkness** (Subnautica): limited
  vision radius, an off-screen cue before each threat, and a human
  playtest for the feeling.
- **Hours-long permadeath runs:** a 10- to 20-minute run with a 2- to
  5-minute day; permadeath only for short runs, else a corpse run or
  soft death.
- **Servers and griefing tools:** local or same-seed co-op; no
  strangers, no ownership system.
- **Early access tuned by telemetry:** seeded bot runs and the play
  loop stand in; ask the user to playtest the slice.

## What the skill took

Recurring principles 1 to 11 as rules and checks (layered needs and the
three bots, reward over punishment, pointing without telling, gated
tiers and the crafting graph, a threat that stays a threat, the clock,
validated generation, simulating only decisions, what death keeps,
theme behind each rule, co-op); the day, hunger, sanity, revive, and
world-generation numbers; the scale-down (12-20 recipes, three tiers,
5-10 rooms, 10-20 minute runs).

## Rejected

- Outer Wilds: exploration without survival pressure; out of scope.
- Rust, DayZ, ARK: PvP and griefing-centred; thin design sources.
- Game-Wisdom DS interview, Klei forum and support pages: blocked (403).
- Subnautica GDC 2019 design talk content: video only; description cited.
- Valheim rested and skill-loss numbers: third-party guides disagree
  (7 vs 8 min base); principle kept.
- The Long Dark calorie numbers: community wiki only.
- Kate Compton's generator essay: blocked; DS worldgen code used instead.
- Demirbaş 2019 survival-mechanics paper: Turkish, not read.
- Minecraft 2011 Game Developer postmortem: not accessible.

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Road to the IGF: Klei Entertainment's Don't Starve | K. Forbes, Klei; Game Developer | D | 2014-02-10 | https://www.gamedeveloper.com/design/road-to-the-igf-klei-entertainment-s-i-don-t-starve-i- |
| 2 | Don't Starve: a Tim Burton take on Minecraft | K. Forbes, Klei; Game Developer | D | 2012-09-03 | https://www.gamedeveloper.com/design/-i-don-t-starve-i-a-tim-burton-take-on-i-minecraft-i- |
| 3 | DST game scripts: tuning.lua, recipes.lua, constants.lua, components/hunger.lua, prefabs/player_common.lua | Klei; mirror by taichunmin | M | mirror 2024-09-09 | https://github.com/taichunmin/dont-starve-together-game-scripts |
| 4 | DST game scripts: worldgen_main.lua, map/forest_map.lua, map/tasksets/forest.lua | Klei; same mirror | M | mirror 2024-09-09 | https://github.com/taichunmin/dont-starve-together-game-scripts/tree/master/scripts/map |
| 5 | Layering challenges in Klei's survival sim Oxygen Not Included | G. Jans, Klei; Game Developer | D | 2017-06-07 | https://www.gamedeveloper.com/design/layering-challenges-in-klei-s-survival-sim-i-oxygen-not-included-i- |
| 6 | Behind the design of hit sim game Oxygen Not Included | J. Seidenz, Klei; Game Developer | D | 2017-06-07 | https://www.gamedeveloper.com/design/behind-the-design-of-hit-sim-game-i-oxygen-not-included-i- |
| 7 | Chatty Q&A: Don't Starve Together with Klei designer Seth Rosen | S. Rosen, Klei; Shacknews | D | 2014-10-29 | https://shacknews.com/article/86920/chatty-qa-dont-starve-together-with-klei-designer-seth-rosen |
| 8 | Notch gives us a tour of the Minecraft 1.8 update | S. Totilo; Kotaku | D | 2011-08-27 | https://kotaku.com/notch-gives-us-a-tour-of-the-ever-expanding-radical-mi-5835043 |
| 9 | First details on Minecraft's XP system | M. Persson; PC Gamer | D | 2011-07-20 | https://www.pcgamer.com/first-details-on-minecrafts-xp-system-notch-when-you-die-you-lose-all-levels-you-lose-all-xp/ |
| 10 | GDC 2012: A few words with Minecraft's Markus Persson | T. Curtis; Game Developer | D | 2012-03-07 | https://www.gamedeveloper.com/design/gdc-2012-a-few-words-with-i-minecraft-i-s-markus-notch-persson |
| 11 | Minecraft snapshot 17w14a | Mojang | D | 2017-04 | https://www.minecraft.net/en-us/article/minecraft-snapshot-17w14a |
| 12 | Minecraft Wiki: Hunger; Daylight cycle; Recipe book | community, code-derived | M | read 2026-11-25 | https://minecraft.wiki/w/Hunger |
| 13 | Mod support and more frequent updates are coming to Terraria | A. Spinks, Re-Logic; PC Gamer | D | 2015-08-02 | https://www.pcgamer.com/mod-support-and-more-frequent-updates-are-coming-to-terraria/ |
| 14 | Terraria Wiki: Day and night cycle; Hardmode; Guide | community, code-derived | M | read 2026-11-25 | https://terraria.wiki.gg/wiki/Hardmode |
| 15 | Terror in the deep sea of Subnautica | C. Huston, Unknown Worlds; PlayStation Blog | D | 2018-11-20 | https://blog.playstation.com/2018/11/20/terror-in-the-deep-sea-of-subnautica/ |
| 16 | Revulsion with real guns inspired developer to make a game without them | C. Cleveland (Steam post); Kotaku | D | 2016-04-04 | https://kotaku.com/revulsion-with-real-guns-inspired-developer-to-make-a-g-1768960503 |
| 17 | Subnautica 2 tries to be more like Alien: Isolation than Silent Hill 2 | A. Gallegos; GamesRadar | D | 2026-06-02 | https://www.gamesradar.com/games/survival/subnautica-2-tries-to-be-more-like-alien-isolation-than-silent-hill-2-which-is-why-the-leviathans-are-invincible-now/ |
| 18 | Subnautica 2 devs say it's an exploration game first | A. Gallegos, S. MacDonald; PC Gamer | D | 2026-04-30 | https://www.pcgamer.com/games/survival-crafting/subnautica-2-devs-say-its-an-exploration-game-first-expanding-on-the-first-games-masterclass-in-designing-player-driven-discovery/ |
| 19 | Dive deep into the design of Subnautica at GDC 2019 | GDC (session description, C. Cleveland) | D | 2019 | https://gdconf.com/news/dive-deep-design-subnautica-gdc-2019 |
| 20 | Notes on GDC talk about Subnautica postmortem (J. Bötel) | roskakori (third-party notes) | D | n.d. | https://gist.github.com/roskakori/82562ca8f2c4355ca4ba3abe524d4947 |
| 21 | Valheim developer says Zelda and Skyrim were bigger influences than survival games | H. Törnqvist, Iron Gate; PC Gamer | D | 2021-02-17 | https://www.pcgamer.com/valheim-developer-says-zelda-and-skyrim-were-bigger-influences-than-survival-games/ |
| 22 | The story of Deathsquitoes, "rule of cool", and Valheim's journey | R. Eyre, Iron Gate; Sportskeeda | D | 2025-11-07 (modified) | https://www.sportskeeda.com/esports/news-the-story-deathsquitoes-rule-cool-valheim-s-journey-robin-eyre-art-director-creative-lead-sportskeeda-exclusive |
| 23 | Inside The Long Dark | R. MacLeod (R. van Lierop); Kotaku | D | 2019-11-27 | https://kotaku.com/inside-the-long-dark-1840052958 |
| 24 | Creating a killer wilderness in The Long Dark | R. van Lierop, Hinterland; PC Gamer | D | 2016-02-19 | https://www.pcgamer.com/creating-a-killer-wilderness-in-the-long-dark/ |
| 25 | The Long Dark: interview with Raphael van Lierop | PC Gamer | D | 2013-10-11 | https://www.pcgamer.com/the-long-dark-interview-with-raphael-van-lierop/ |
| 26 | Exploring the emerging survival genre with The Long Dark's Raphael van Lierop | H. Green; Gameranx | D | 2015-06-30 | https://gameranx.com/features/id/28929/article/exploring-the-emerging-survival-genre-with-the-long-dark-s-raphael-van-lierop/ |
| 27 | Project Zomboid interview: from Dead Territory to Build 42 | C. Allen, The Indie Stone; Rogueliker | D | 2026-08-11 | https://rogueliker.com/project-zomboid-interview/ |
| 28 | Special report: Project Zomboid | C. Simpson, A. Hodgetts; PC Gamer | D | 2011-10-17 | https://www.pcgamer.com/special-report-project-zomboid/ |
| 29 | Q&A: How Steam hit Raft stands out in the crowded survival genre | Redbeet; Game Developer | D | 2019-10-15 | https://www.gamedeveloper.com/design/q-a-how-steam-hit-i-raft-i-stands-out-in-the-crowded-survival-genre |
| 30 | How Raft conquered the seas of Steam | A. Bengtsson, Redbeet; PC Gamer | D | 2018-06-10 | https://www.pcgamer.com/how-raft-conquered-the-seas-of-steam/ |
| 31 | How RPG studio Obsidian ended up making a survival game | Obsidian; PC Gamer | D | 2019-11-14 | https://www.pcgamer.com/how-rpg-studio-obsidian-ended-up-making-a-survival-game/ |
| 32 | Grounded interview: the road to release | A. Brennecke, Obsidian; Windows Central | D | 2022-09-21 | https://www.windowscentral.com/gaming/xbox/grounded-interview-the-road-to-release-with-creative-director-adam-brennecke |
| 33 | Crafting in Games | A. Grow, M. Dickinson, J. Pagnutti, N. Wardrip-Fruin, M. Mateas; DHQ 11(4) | A | 2017 | https://digitalhumanities.org/dhq/vol/11/4/000339/000339.html |
