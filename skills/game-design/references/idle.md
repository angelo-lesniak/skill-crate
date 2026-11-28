# Idle and incremental games

The gap between rising costs and production is the clock, and new
decisions on a schedule are the story: each unlock widens the world the
theme describes.

## Growth

- Each repeatable purchase costs `base × r^n` (start from r between 1.07
  and 1.15: 1.15 doubles the cost in 5 purchases, 1.07 in 10);
  production grows by count and multipliers.
- Bumps break smooth curves, for example milestone multipliers at round
  counts (×2 at 25 and 50 owned) or a bonus event every 5 to 15
  minutes.
- Old tiers stay relevant: log each generator's share of income and flag
  one below 1 % for the rest of a run, or a top tier that is always the
  best buy.
- Every price shows the time to afford it at the current rate.

## Unlocks

- An unlock table `id | trigger | what it reveals | story beat`;
  triggers are conditions on the state, kept in data. Each unlock
  reveals a verb or a view, not only a percentage.
- A schedule to start from, written in the notes: the first reveal after
  15 to 45 seconds, not sooner; a new decision at least every one to two
  minutes in the first ten minutes and every five to ten in the first
  hour.
- An item shows before it is affordable (start from 30 % of its price);
  a new option appears just before the next purchase on the dominant
  path is affordable.
- An ending or a stated stop point. A small game: up to 90 minutes, 8
  generators, and 30 unlocks.

## Prestige

Optional; a small game has one layer or none.

- A voluntary reset pays a currency that is a fractional power of
  lifetime earnings (start from a square or cube root); the game shows
  the gain before the reset; by default a reset is worth taking when it
  raises the prestige currency by 50 % to 200 %.
- After a reset, the early game replays fast, and the next run passes
  the previous peak in less time.

## Respect

- Leaving costs nothing: no decay or loss while away; offline progress
  equals online progress or a stated ratio, computed by the same step
  function. A hidden tab or minimised window counts as away: on return,
  credit the elapsed time in one step.
- Active play is a bonus, never required: an idle bot and an active bot
  both finish; the best path needs no sustained rapid input.
- No bad state: a bot never reaches zero income with nothing affordable;
  where one can, a rescue unlocks.
- No premium currency, paid skip, or paid random reward.

## Numbers

- Three significant digits and a suffix (k, M, B, T, Qa), scientific
  notation as an option. Plain numbers work up to 1.8e308; beyond that,
  a big-number library.
- Formatter tests at 0, 0.5, 999, 1000, 1e6, 1e15, the largest value,
  Infinity, NaN, and negatives; the display never shows NaN.

## Checks

A seeded simulation with a greedy buyer logs the time between purchases:
the interval grows without jumps over 3× outside designed walls; a
plateau detector flags spans where production barely grows and nothing
new is affordable; every unlock is reached, on the schedule the notes
state; N hours closed equals N hours idle within 1 %, or the stated
ratio; no stock falls across save and reload.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/idle.md
