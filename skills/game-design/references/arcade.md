# Arcade

A run is short, ends in a death the player caused, and restarts at
once; the score is the goal, not an ending. The design notes state the
run length, the ramp, and the scoring rules that the checks test.

## The run

- From death to control again in about a second: one key, no menu.
- Start from a first run of 90 to 120 seconds for a new player and 2 to
  5 minutes for a good one; no situation lasts more than 15 to 30
  seconds without a change.
- By default 3 lives, the first extra life early in a good first run,
  later ones rarer; a single life is the other common design.
- A local top ten with three initials and the run's seed; optionally a
  daily seed from the date with one counted attempt. A replay is the
  seed plus the input log.
- The title screen can show the competent bot playing and a threat
  catching it.

## Difficulty

- A ramp in data: steep in the first minutes, then a plateau, then
  pressure from speed or density. Within a stage, attack and rest
  alternate, for example 20 seconds of chase and 5 to 7 of retreat, or
  wave sizes that rise and fall.
- The opening is an easy win: the first threat waits or moves slowly.
- Randomness is bounded so patterns can be learned: draws come from a
  bag or a history of recent draws, spawns from authored patterns placed
  by seed.
- Generated obstacles are checked against the current speed and the
  player's physics, not the starting values (start from a look-ahead of
  0.6 s at top speed against a 0.3 s reflex).
- Adaptive difficulty is visible or absent, and dying on purpose never
  pays.

## Threats and deaths

- The cause of every death is visible before it hits and points to a
  different move: no threat appears at point-blank range or where the
  player stands.
- Each enemy type and each mode change has its own look and sound
  before it can hurt.
- The player's hurtbox is smaller than the sprite (start from half its
  width) and shows when precision matters; threats' hitboxes match what
  is drawn.
- Threat colours are reserved: absent from backgrounds and effects, and
  no effect covers a threat. By default fire is slow and dense or fast
  and sparse, never fast and dense.

## Score

- Survival alone scores low; risk scores high. Points rise for
  closeness, timing, or chaining, for example chains that double (200,
  400, 800, 1,600) and twice the points for an enemy hit while it
  attacks.
- A death or a mistake resets the chain; the multiplier is always on
  screen.

## A known game

A clone takes the genre's modern rule set unless the brief says
otherwise. For falling blocks: pieces from a shuffled bag of all seven,
wall kicks, a 0.5 s lock delay reset at most 15 times, auto-repeat
after 167 ms then every 33 ms, hold, a ghost piece, three previews, and
100, 300, 500, 800 × level for one to four lines; gravity starts at one
row per second.

## Checks

- A scripted death, then restart: control returns within the stated
  time.
- Every death in bot runs logs its killer, how long the killer was on
  screen, and its distance at spawn: none was visible for under the
  stated minimum (start from 0.3 s) or spawned inside a safe radius.
- A bot with perfect timing survives every seed to the stated length; a
  bot with 50 ms timing error does not; the random bot scores above
  zero in most runs.
- A cautious bot survives longer but scores less than a risk-taking bot
  of the same skill; every scoring rule fires in a logged run.
- The competent bot earns the first extra life in its first run; the
  random bot does not.
- Threats per 10 seconds both rise and fall; the competent bot's time to
  death grows with skill, not without bound.
- Over 10,000 draws, the longest gap per type stays under the stated
  cap (12 pieces for a bag of seven).
- A replay of a logged run reproduces its score exactly.
- At peak density with effects on, every threat keeps 3:1 contrast
  against what is behind it.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/arcade.md
