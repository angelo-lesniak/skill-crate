# Levels and puzzles

## One idea at a time

A table `level | idea | role`, the role by default introduce, develop,
twist, or conclude. Checks:

- at most one new idea per level;
- an introduce level cannot be failed fatally, and the right action is
  the obvious one;
- a twist comes only after a develop; by default every idea reaches
  conclude, and a closing level combines the ideas.

A small game has up to five ideas.
Retire an idea before it tires.

## Levels

- Block out at player scale before any art; passages and doors by
  default at least twice the player's width.
- Mark the critical path; no dead end the player cannot leave.
- Wayfinding, strongest first: a landmark, light or contrast, leading
  lines; signs only where bots or testers get lost.
- After each solved step, the next goal is in view, unless finding it
  is the play.
- The level is a graph of gates and keys: a reachability test proves
  each key is reachable before its gate and the goal is reachable.
- Teach by staging, not text; a bot without prior knowledge
  (random plus greedy) passes the first encounter.

## Puzzles

- Find puzzles in the rules: explore how two rules interact, then build
  the smallest level that requires the interaction.
- Show the parts alone before combining them.
- Remove pieces that look relevant but do nothing.
- Show why an attempt failed and, unless discovering it is the puzzle,
  the whole puzzle.
- Instant restart; unlimited undo where the state is discrete.
- A solver (breadth-first search over the state) proves each puzzle
  solvable and gives the shortest solution; removing the idea's object
  makes it unsolvable, so no solution skips the idea.
- Keep a good unintended solution as a new level; put the hardest
  puzzles off the critical path.

## Pacing

- Bots of rising skill log time, deaths, retries, and unused objects
  per level; flag a level slower than both neighbours or a cluster of
  deaths.
- Intensity alternates with rests; no more than a few hard levels in a
  row.
- Test for "stuck for good" and "skipped the idea", not "ever stuck":
  tuning away every struggle erases the puzzle.
- For a level the bots flag, build three to five variants, score them
  with bots against the brief, keep the best, and record the cuts.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/mechanics-and-levels.md
