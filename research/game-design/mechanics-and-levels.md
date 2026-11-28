# Acclaimed games: core mechanic, puzzles, level design, game feel

Question: what do acclaimed games teach about a core mechanic, puzzles,
level design, and game feel that a coding agent can apply? Researched
November 2026; it shaped the game-design skill's
`references/levels-and-puzzles.md` and `references/game-feel.md`.

Confidence: **high** (developer's own words, several sources agree),
**medium** (one developer source, or developer words reported second
hand), **low** (critic or community only). Evidence: **dev** (developer
account), **measured** (code, numbers, data), **critic** (critic or
analyst opinion). "Inference" marks my reading, not a source's.

Dropped for thin sources: Metroid, Bowser's Fury,
Overcooked. Added: Into the Breach (telegraphs), Unpacking (a game
without failure).

## Per game

**Portal (2007).** high, dev.
- Principles: the whole game is training in one mechanic ("an extended
  player training exercise", Walker [2]); playtest by watching; story and
  play are one ("lowering the delta" between story and gameplay story [1]).
- How: first portal placed so players see themselves, because testers
  then grasped it faster [2]. A chamber that introduced too many concepts
  got two chambers inserted before it [2]. Levels reworked when testers
  bypassed chunks of a puzzle [2]. Clutter removed because it distracted;
  decorative catwalks read as significant [2]. The finale went through
  four attempts (lasers, high intensity, chase, complex puzzle) before
  the fire pit: time pressure, drama, "Easy Puzzle" [1]. Ground rule:
  "Players Learn Better When Not Stressed" [1]. Wall scribbles carry
  story in the environment [1]; the computer voice gave testers a reason
  to keep going [5].

**Portal 2 (2011) and Valve's method.** high, dev.
- Principles: "Game designs are hypotheses / Playtests are experiments";
  "what people do—not what they say" [4]; rest after hard runs.
- How: direct observation, think-aloud, surveys, death heatmaps [4].
  Testers fatigued "solving so many complex test chambers in a row" [3];
  Portal's escape breaks up complex puzzles for the same reason [2].
  Repulsion gel changed to trigger only on a jump or fall [3]. Co-op:
  train the ping tool first; puzzles need "distinct, intertwined roles"
  [3].

**Baba Is You (2019).** high, dev.
- Principles: the rules are the puzzle; a good level is "that one neat
  trick/twist" [14]; every solution must show the twist.
- How: starts from an interesting word interaction, then builds a level
  that requires it [14]. Nearly every level had an unintended solution;
  each was blocked or reworked so alternatives still showcase the twist;
  some became new levels [14][15]. A solo designer goes "blind" to
  difficulty; testers found levels he thought easy very hard [15].

**The Witness (2016).** medium, dev.
- Principles: rules taught by puzzles, no words; rules found by
  exploring a mechanic's implications; ruthless cutting.
- How: rules "came from exploration, not from a top-down decision";
  tests a mechanic against every object for completeness [16]. Cut
  "hundreds of things", for quality, not difficulty [18]. "If something
  grabs your attention, it had better be important" [18]. Designs for
  what is "going through the player's head" before understanding [17].

**Celeste (2018).** high, dev + measured.
- Principles: fudge every window "in the player's favor" so a hard game
  feels kind [10]; difficulty is the player's to adjust, without judgement.
- How (measured, `Player.cs` [11]): `JumpGraceTime = 0.1f` (coyote time,
  6 frames at 60 fps); jump and dash inputs buffered; half gravity near
  the jump apex while jump is held (`HalfGravThreshold = 40`);
  `UpwardCornerCorrection = 4` and `DashCornerCorrection = 4` px; wall
  jump from `WallJumpCheckDist = 3` px; hurtbox 2 px shorter than the
  hitbox (8x9 vs 8x11). Every feel value is a named constant in one file.
  The team did not unit-test the player: feel was "constantly being
  refined" [11].
- Assist Mode: game speed, stamina, dashes, invincibility; aim to let
  players "float around between loosely-defined difficulty levels" [12];
  text later reworded after players said "intended" felt othering
  [13].

**Super Mario Bros. World 1-1 (1985).** medium, dev reported.
- Principle: the first level is the tutorial; the player learns
  "gradually and naturally", then plays freely [8].
- How: a slow Goomba first (easy to jump, little lost on death); the
  first block gives a coin, the next a mushroom; some pits have floors so
  a mistake is not a death [9].

**Super Mario 3D Land / 3D World (2011, 2013).** medium, dev; critic
for 3D World.
- Principle: kishotenketsu per mechanic: introduce, develop, twist
  ("something crazy happens"), conclude with mastery [6].
- How: rough stage mock-ups played early; promising ones kept and
  polished [6]. Critic: a mechanic's arc runs about five minutes, then
  is dropped [7].

**Hollow Knight (2017).** medium, dev.
- Principles: an interconnected world for "the joy of getting lost and
  finding your way" [26]; abilities gate lightly.
- How: procedural map dropped as "a headache" [27]; layout "mainly
  intuition" [27]; abilities "lightly" keep players in safe areas; maps
  bought from a cartographer and filled in by exploring; a hit "could
  have been avoided right up until the last second" [26].

**Doom (1993).** medium, dev via secondary.
- Principles: contrast in light, sound and action; the player always
  knows the next goal.
- How (Romero's rules, from *Doom Guy*, via [28]): reuse areas so players
  learn the space; texture changes come with a height change or border;
  at least four secrets; after solving a piece "they should already know
  where to go next".

**Tetris (guideline era).** low for intent, measured for rule.
- Principle (inference): randomness bounded so planning stays possible.
- How: 7-bag generator deals all seven pieces per bag; at most 12 pieces
  between two I pieces; S/Z runs capped at 4 [29].

**Limbo (2010), Inside (2016).** medium, dev.
- Principles: wordless direction; few elements per puzzle; death
  teaches, costs nothing.
- How: too-complex early puzzles cut down to one useful element each;
  right solution easy to execute, wrong ones visibly wrong; "a
  learning-by-dying game"; a staged moment (arms reach out near a
  pullable object) replaces text; a sound cue guides when the object is
  off screen [19]. Inside: environments passed between artists and
  reworked; mediocre ideas "naturally falling away" [20].

**Titanfall 2, "Effect and Cause" (2016).** high, dev.
- Principles: one level, one mechanic; withdraw it before it wears out.
- How: "action blocks": one person, "a few days to a week", unpolished,
  "somewhere between 100 and 200" made, strong ones kept [21]. The time
  switch began as a dirty multiplayer map with puzzles; enemies freeze
  during swaps (more fun); no tutorial; two major revisions; "we take it
  away and leave you wanting more" [22].

**It Takes Two (2021).** high, dev.
- Principles: a new mechanic per level for a story reason; the mechanic
  is the characters' emotion.
- How: "you're playing a mechanic that can make sense for your
  characters' emotions"; magnets that attract the estranged pair; May
  wishes there were two of her, so she clones [24]. Two players get
  different mechanics; "Sometimes we have to change the design,
  sometimes we have to change the story"; length "as long as it needs to
  be" [23].

**Into the Breach (2018).** medium, dev.
- Principles: enemy intent shown on the map before it acts; clarity
  beats cool.
- How: "we would sacrifice cool ideas for the sake of clarity every
  time"; weapons cut that "weren't easy to convey to playtesters";
  animated tooltips over text [25].

**Unpacking (2021).** medium, dev.
- Principles: a game without failure is a full game; story through
  play.
- How: pillars "contemplation, discovery, and expression"; "no scores,
  or fail states"; story conveyed "through the gameplay itself and the
  environment"; subtractive design, "removing anything that isn't serving
  the core ideas"; finished by ages 5 to 75 [30].

## Recurring principles

Ranked by games sharing it, then evidence strength.

1. **Watch play; treat the design as a hypothesis.** Portal, Portal 2,
   Baba, Limbo, Into the Breach, 3D Land, Titanfall 2 (7, high). Agent:
   bots of rising skill log per level time, deaths, retries, unused
   objects; a report flags outliers (a level slower than both
   neighbours, a death cluster). Behaviour decides, not self-report.
   Feel and humour need a human: list what to watch.
2. **One new idea at a time; introduce safely, develop, twist,
   conclude.** Portal, 3D Land/World, World 1-1, Limbo, Titanfall 2,
   It Takes Two, Portal 2 co-op (7, high). Agent: a table `level | idea |
   role (introduce, develop, twist, conclude, test)`; tests: at most one
   new idea per level; an introduce level has no lethal failure; a
   twist only after a develop; every idea reaches conclude.
3. **Cheap prototypes, many cuts.** Titanfall 2, Witness, Inside,
   Unpacking, Portal finale, 3D Land (6, high). Agent: build several
   variants of a level or mechanic with placeholder art, score each
   with bots against the brief, keep the best, record cuts and reasons.
4. **Clarity: what looks important is important; threats are shown
   before they act.** Into the Breach, Portal (clutter, catwalks),
   Witness, Doom, Limbo, Hollow Knight (6, high). Agent: every element
   that looks interactive is interactive (a test lists entities by
   class and checks it); every hostile action has a windup state of
   fixed minimum duration; texture or colour changes mark a real change.
5. **Teach without words.** World 1-1, Witness, Limbo/Inside, Portal
   (self-glimpse), Unpacking, Titanfall 2 (6, medium: mostly reported
   intent). Agent: no tutorial text on the critical path; the first
   encounter is staged so the right action is the obvious one; bots
   with no prior knowledge (random plus greedy) still pass it.
6. **Pace with rests; retire a mechanic before it tires.** Portal,
   Portal 2, Titanfall 2, 3D World, It Takes Two (5, high). Agent: a
   difficulty curve per level from bot solve times shows a rest after
   each peak; each mechanic's span is recorded; no stretch of more than
   N hard levels in a row.
7. **Puzzles: one insight, proven solvable, no shortcut.** Baba, Portal,
   Witness, Limbo (4, high). Agent: a solver (BFS over the state) proves
   each puzzle solvable and finds the shortest solution; a test asserts
   that every solution found uses the level's idea (remove the idea's
   object: unsolvable); count interactive elements and keep it small.
8. **Mechanic carries the story.** It Takes Two, Portal, Unpacking,
   Limbo (death fits the theme) (4, high). Agent: a concept table
   `mechanic | what the player feels | story beat`; reject a mechanic
   whose row is empty.
9. **Forgive in the player's favour.** Celeste, World 1-1 (pits with
   floors), Limbo (free death), Tetris (inference) (4, high for
   Celeste). Agent: named constants with tests: coyote time
   about 0.1 s, input buffer, corner correction a few pixels, hurtbox
   smaller than sprite, respawn near the failure point.
10. **Difficulty is the player's choice; no failure is valid.**
    Celeste Assist, Unpacking, World 1-1 (3, high). Agent: assists as
    rule modifiers (speed, invulnerability) without judgemental text; in
    a game without failure, a test walks every state and finds none that
    blocks progress.
11. **The world is a graph the player learns.** Hollow Knight, Doom (2,
    medium). Agent: a level graph with gates and keys; a reachability
    test proves every key is reachable before its gate and the goal is
    reachable; after each solved step, the next goal is in view (a
    visibility check from the solve point).

## What does not transfer, and how to scale it down

- **Human playtesting at Valve's scale** [4]: an agent has no testers.
  Bots and logs measure what they can; the user gets a short
  observation list (where they stopped, what they tried, what they
  misread) for one or two human sessions.
- **Hand-tuned feel**: Celeste refined feel by hand and skipped player
  unit tests [11]. An agent cannot feel. Keep constants named and
  tested so tuning does not regress, start from published values, and
  mark feel as needing a human.
- **Hundreds of prototypes and cuts** (100-200 action blocks, hundreds
  of Witness cuts): scale to three to five variants per idea.
- **A new mechanic per level across a long game** (It Takes Two): a
  small game takes three to five ideas, each through the full four-step
  arc, plus one closing level that combines them.
- **Art and sound carrying wordless direction** (Inside, Limbo's sound
  cue): placeholder art cannot carry it. Rely on layout and staging
  (only one possible action) until art exists.
- **Open-world maps, cartography** (Hollow Knight): a small game uses a
  linear or hub graph checked by reachability.
- **Puzzles almost nobody solves** (about 1 % of Witness players [18]):
  an agent cannot judge such difficulty; keep optional hard content
  off the critical path.
- **Tuning until nobody struggles**: Valve's playtests aim at fun,
  "DEFINITELY not focus testing" [4]. Inference: bots tuned until no
  level is ever hard erase the puzzle. Test for "stuck forever" and
  "skipped the idea", not "ever stuck".

## What the skill took

In `references/levels-and-puzzles.md`:

- A table of level, idea, and role (introduce, develop, twist,
  conclude) with its checks; three to five ideas through the whole arc,
  a closing level that combines them (principle 2, scaled-down list).
- No tutorial text on the critical path; a bot without prior knowledge
  passes the first encounter (principle 5).
- The level as a graph of gates and keys with a reachability test; the
  next goal in view after each solved step (principle 11).
- A breadth-first solver proves each puzzle solvable, and removing the
  idea's object makes it unsolvable (principle 7).
- A good unintended solution kept as a new level; the hardest puzzles
  off the critical path (Baba Is You, scaled-down list).
- Bots of rising skill log time, deaths, retries, and unused objects;
  flagged outliers (principle 1).
- Intensity alternating with rests; an idea retired before it tires
  (principle 6).
- Three to five variants scored by bots, cuts recorded (principle 3,
  scaled-down list).
- Test for "stuck for good" and "skipped the idea", not "ever stuck"
  (scaled-down list).

In `references/game-feel.md`:

- Forgiveness as named, tested constants: coyote time, buffered jump,
  corner correction, a hurtbox smaller than the sprite, respawn near
  the failure point (principle 9).
- Every threat has a windup of a fixed minimum duration; anything that
  looks interactive is (principle 4).

In `SKILL.md`:

- Checks: a game without failure has no state that blocks progress
  (principle 10).
- Done: what to watch in a human playtest (where the player stopped,
  what they tried, what they misread) (scaled-down list).

## Sources

| # | Title | Author/org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Integrating Narrative and Design: A Portal Post-Mortem (slides) | Kim Swift, Erik Wolpaw, Valve | dev | 2008 | https://cdn.fastly.steamstatic.com/apps/valve/2008/GDC2008_PortalPostMortem.pdf |
| 2 | Portal developer commentary (transcribed) | Valve; Portal Wiki | dev | 2007 | https://theportalwiki.com/wiki/Portal_developer_commentary |
| 3 | Portal 2 developer commentary (transcribed) | Valve; Portal Wiki | dev | 2011 | https://theportalwiki.com/wiki/Portal_2_developer_commentary |
| 4 | Valve's Approach to Playtesting (slides) | Mike Ambinder, Valve | dev | 2009 | https://cdn.fastly.steamstatic.com/apps/valve/2009/GDC2009_ValvesApproachToPlaytesting.pdf |
| 5 | Exclusive: Inside the Making of Portal | Game Developer (Swift, Wolpaw, Barnett) | dev | 2008-01-10 | https://gamedeveloper.com/game-platforms/exclusive-inside-the-making-of-i-portal-i- |
| 6 | The Structure of Fun: Learning from Super Mario 3D Land's Director | Christian Nutt, Game Developer | dev | 2012-04-13 | https://www.gamedeveloper.com/design/the-structure-of-fun-learning-from-i-super-mario-3d-land-i-s-director |
| 7 | This is why 'Mario' levels are brilliant | Timothy J. Seppala, Engadget (on Mark Brown) | critic | 2015-03-17 | https://www.engadget.com/2015/03/17/super-mario-3d-world-design/ |
| 8 | How Miyamoto built Super Mario Bros.' legendary World 1-1 | Chris Kerr, Game Developer | dev | 2015-09-08 | https://gamedeveloper.com/design/how-miyamoto-built-i-super-mario-bros-i-legendary-world-1-1 |
| 9 | World 1-1 (citing Eurogamer 2015, 1UP 2012) | Wikipedia | critic | accessed 2026-11 | https://en.wikipedia.org/wiki/World_1-1 |
| 10 | Celeste & Forgiveness | Maddy Thorson | dev | n.d. | https://maddymakesgames.com/articles/celeste_and_forgiveness/ |
| 11 | Celeste `Player.cs` and Readme | Noel Berry, Maddy Thorson | measured | 2018-03 | https://github.com/NoelFB/Celeste/tree/master/Source/Player |
| 12 | Celeste assist mode | Patrick Klepek, VICE | dev | 2018-02-07 | https://www.vice.com/en/article/celeste-difficulty-assist-mode |
| 13 | Celeste assist mode change and accessibility | Patrick Klepek, VICE | dev | 2019-09-16 | https://www.vice.com/en/article/celeste-assist-mode-change-and-accessibility |
| 14 | Road to the IGF: Hempuli Oy's Baba Is You | Joel Couture, Game Developer | dev | 2018-02-15 | https://www.gamedeveloper.com/disciplines/road-to-the-igf-hempuli-oy-s-i-baba-is-you-i- |
| 15 | When we made Baba Is You | Marie Dealessandri, MCV/Develop | dev | 2019-08-08 | https://mcvuk.com/development-news/when-we-made-baba-is-you/ |
| 16 | IndieCade: Inside Jonathan Blow's puzzle design process | Mathew Kumar, Game Developer | dev | 2011-10-08 | https://gamedeveloper.com/design/indiecade-inside-jonathan-blow-s-puzzle-design-process |
| 17 | Jonathan Blow on designing The Witness | Christian Nutt, Game Developer | dev | 2011-08-08 | https://gamedeveloper.com/design/feature-jonathan-blow-on-designing-i-the-witness-i- |
| 18 | The Witness: Inside one of 2016's most important games | Justin Massongill, PlayStation Blog | dev | 2015-09-21 | https://blog.playstation.com/?p=162465 |
| 19 | GDC Europe: Limbo's Carlsen on making players your worst enemy and your best friend | Brandon Sheffield, Game Developer | dev | 2010-08-16 | https://www.gamedeveloper.com/game-platforms/gdc-europe-i-limbo-i-s-carlsen-on-making-players-your-worst-enemy-and-your-best-friend |
| 20 | The unstructured creative process that brought Inside to life | Alissa McAloon, Game Developer | dev | 2017-05-15 | https://gamedeveloper.com/design/the-unstructured-creative-process-that-brought-i-inside-i-to-life |
| 21 | Understanding Titanfall 2's action block prototyping process | Alex Wawro, Game Developer | dev | 2016-11-16 | https://www.gamedeveloper.com/design/understanding-i-titanfall-2-i-s-action-block-level-prototyping-process |
| 22 | A behind-the-scenes look at the best mission in Titanfall 2 | Patrick Klepek, VICE | dev | 2016-11-28 | https://www.vice.com/en/article/a-behind-the-scenes-look-at-the-best-mission-in-titanfall-2 |
| 23 | We spoke to Josef Fares about It Takes Two | Shannon Grixti, Press Start | dev | 2021-03-03 | https://press-start.com.au/features/2021/03/03/we-spoke-to-josef-fares-about-it-takes-two-and-the-industrys-obsession-with-replayability/ |
| 24 | It Takes Two interview with Josef Fares | Shubhankar Parijat, GamingBolt | dev | 2021-02-21 | https://gamingbolt.com/it-takes-two-interview-with-josef-fares-you-have-never-played-anything-like-it |
| 25 | Into the Breach dev on UI design: sacrifice cool ideas for clarity | Game Developer (Justin Ma via RPS) | dev | 2018-03-05 | https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time- |
| 26 | The Making of Hollow Knight | Game Informer | dev | 2018-10-15 | https://www.gameinformer.com/2018/10/16/the-making-of-hollow-knight |
| 27 | How the Hollow Knight devs mapped out their Metroidvania | Alex Wawro, Game Developer | dev | 2017-08-04 | https://gamedeveloper.com/design/how-the-i-hollow-knight-i-devs-mapped-out-their-metroidvania- |
| 28 | Lessons from Hell: John Romero's level design rules for DOOM | iCastlight (from Romero, *Doom Guy*) | dev via secondary | 2024-01 | https://icastlight.blogspot.com/2024/01/lessons-from-hell-john-romeros-level.html |
| 29 | Bag (Random Generator) | Hard Drop wiki | measured | accessed 2026-11 | https://harddrop.com/wiki/Bag |
| 30 | Unpacking the design pillars of a chill puzzle game | Danielle Riendeau, Game Developer (Wren Brier, GDC 2023) | dev | 2023-04-21 | https://www.gamedeveloper.com/design/unpacking-the-design-pillars-of-a-chill-puzzle-game |
