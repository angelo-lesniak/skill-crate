# Tower defense

## Choose the path model

A fixed path with build slots gives fewer choices per moment; mazing
(towers are walls) gives more; lanes, or a path the player extends, sit
between. In a maze, a placement that blocks the exit is refused, and
something (flyers, wall-breakers) keeps pure mazing from winning
everything. After every placement, a breadth-first search proves a path
exists and logs its length; a maze whose length ratio wins every level
with one cheap tower is degenerate.

## Towers and enemies

- A tower table `role | damage type | range | cost | strong against |
  fails against` and an enemy table `property | resisted by | beaten
  by`.
- No enemy has a single answer: each has at least two (towers,
  placements, or abilities); start from two towers that beat it.
- Range buys time in range, so it costs: by default less damage per cost
  than a close tower.
- Upgrades change a decision, not only numbers; start from two branches
  per tower that lock each other, each beating a different enemy
  property.
- A small game: up to 5 towers and 8 enemy properties.

## Teaching

- A table `level | new enemy or tower | property | first wave | towers
  that answer it`: at most one or two new entries per level; a new
  enemy's first wave is small and beatable with what the player already
  has.
- By default a hint appears only after a mistake.
- A small game: up to 8 levels, or one escalating map.

## Information and failure

- Exact numbers, or effects readable from the sprite; the range shows
  before placing; the next wave's enemies show before it starts.
- By default the game tests thinking, not reflexes: pause with every
  action available; speeds from 0.25× to 4×.
- Graded failure by default: lives or carried objectives give a partial
  loss and a second chance. The median bot finishes with some loss, an
  expert bot can finish without, no single leak ends a normal level. A
  calm mode counts leaks as score, never as a loss.
- What is protected is visible and loses visibly.
- Between waves the player acts through decisions, never a required
  reflex; an ability on a cooldown (one, or none) is a valve for a weak
  build.

## Economy and waves

- Income from kills, regenerating points, or a unit that takes board
  space. The greedy bot keeps the purchase rhythm the notes state (start
  from a purchase every one or two waves and the board 60 % to 70 % full
  at the end). An interest or sell-refund rule is checked: saving never
  dominates building.
- Waves are data from a few seeded curves: spawn groups with start, end,
  spacing, count growth, a cap, and an HP ramp; tier steps change the
  mix.
- Coverage to start from: tower damage per second × time the wave spends
  in range ≥ count × HP. A basic tower around 20 damage per second over
  3.5 path tiles at 60 coins; a basic enemy at 0.8 tiles per second with
  at most 80 HP, so one tower just kills one enemy; the first kills pay
  for a tower after wave 1; 20 waves take 10 to 15 minutes.

## Balance checks

- Every wave is cleared by at least one strategy bot; after level 1, the
  do-nothing bot clears none.
- A single-tower or single-maze bot loses the campaign, by default by
  level 3.
- A tower with under 5 % or over 50 % of the coins spent in winning bot
  builds is flagged; change one or two numbers per pass and rerun every
  bot.
- The median bot's leaks follow the difficulty curve the notes state
  (start from falling over a level's waves and rising over the
  campaign).

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/tower-defense.md
