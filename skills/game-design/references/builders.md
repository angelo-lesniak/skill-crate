# Builders, simulations, and economies

## The simulation tells the story

A table `system | feeling | theme`: every resource, meter, and law
names what it carries; a row with an empty cell is cut. Story beats come
from system events and their overlaps, not scripts; where the game wants a
storyteller, a small event deck (up to 20 cards with a tension curve)
can stand in for one.

## Chains as data

Items, recipes with rates, tiers, and consumers live in data files.
Checks:

- every tier is reachable from earlier outputs;
- every product has a consumer;
- no recipe cycle multiplies output;
- a seeded bot simulation keeps every stock within bounds, with no
  runaway and no permanent starvation;
- each unlock answers a need already felt: a chore done by hand, or a
  demand the last tier created.

A small game: up to three tiers and 12 items. Scenario tests
build a tiny world, run N ticks, and compare a state hash per seed.

## Pressure

- Hurt, don't kill: failure is slow, visible, and reversible, and a
  cascading failure has a safety valve; a run-ending failure is a choice
  the notes name. After a loss, pressure eases, by a fixed rest or a
  controller that reads a few statistics.
- From each seeded crisis a scripted bot finds a way out; a neglectful
  bot declines over minutes, not seconds; no cascade crosses the map in
  one step.

## Show the bottleneck

Every hidden variable that can hurt the player has a view: an overlay,
a meter, a named state. A seeded scenario with one bottleneck checks
that the view marks it and nothing else. Needs and moods use a few
named levels, not raw numbers alone.

## Styles

- Split needs that gate progress from needs that only change mood;
  give the "right" choice a real cost.
- One bot per style the design names (for example efficient, generous,
  aesthetic): each finishes,
  none wins on every metric, no text scolds a choice.
- Few verbs; the simulation fills in detail. Every legal placement gives
  a valid result, never a crash or a blocked state.
- Where optimising is the play: accept any solution that meets the goal, score
  it on two or three independent metrics, and show where it falls among
  bot solutions.

## Economy

- Each resource is a chain from source to sink that ends in a need; a
  link nobody uses breaks the chain.
- Unless the game is calm, the player wants slightly more than income
  buys. No stock piles up unused, and none starves for good.
- Cap simulated agents and abstract the rest; the cap is a constant with
  a performance test.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/builders.md
