# Survival, crafting, and sandbox

## Needs

- A few simple needs that compete for the player's time (start from
  three or four); every solution decays or can fail, so none is solved
  for good. A table `need | decay per day | sources | failure |
  feeling`, and each need cites the fact of the world behind it; a need
  without one is cut.
- Express every need in the clock's unit, by default days of supply: a
  food's value is a fraction of one day's burn.
- Per need, choose and state: reward-only (a full meter gives a buff,
  an empty one only removes it) or lethal (an empty meter costs health
  over minutes; from the first warning to death spans at least one phase
  of the day, and the warning shows and sounds). A stress-free game uses
  reward-only needs.
- A threshold state enters and leaves at different values (insane below
  30, sane again above 35), so it does not flicker.
- A shipped start: a 480 s day (10 parts day, 4 dusk, 2 night); a full
  stomach empties in two days, then health drains over two minutes;
  darkness drains sanity ten times faster than light; a warning below a
  third. For a small game, scale it to a 2 to 5 minute day and a 10 to 20
  minute run.

## The clock and the threat

- Night, season, weather, or a predator set the rhythm; each is announced
  a phase ahead (dusk) and followed by a safe phase.
- For dread, no verb removes a threat for good: the player avoids, lures,
  hides, or lights. A threat shows an off-screen cue before it arrives.

## Crafting and direction

- Tiers have gates, by default a place or a boss through a key item. The
  crafting graph has no cycles from the starting resources, every item
  is reachable, every tier's output is used by the next, and no key item
  can be lost for good. A small game: up to 20 recipes and three tiers,
  one gate item each.
- Point without telling: by default one beacon or landmark is visible at
  all times;
  recipes reveal on touching an ingredient or nearing a station; an
  in-world source answers "how do I make this".
- Simulate only what creates a decision; a row per system names its
  decision, and the rest is faked with meters.

## The world

A fixed handmade world, or handmade pieces placed by seed (up to 10
rooms in a small game). Over many seeds: the spawn is survivable,
required pieces lie within a stated distance and are reachable, at most
5 % of walkable tiles are cut off from the spawn, and generation retries
at most five times.

## Death and co-op

- Choose permadeath (short runs only), a corpse run, or a soft death,
  and state what persists (map, recipes, skills, base).
- Co-op: shared stakes, revival with a crafted item at a cost (start
  from a quarter of maximum health, capped), enemies scaled by a
  constant first; two players survive at least as long as one and
  neither can strand the other.

## Checks

- With lethal needs: a passive bot dies at a stated time; a bot that
  serves only one of several lethal needs also dies; an attentive bot
  survives with the slack the notes state (start from its lowest meter
  above 20 %). With reward-only needs: a
  passive bot survives and reaches no new tier.
- A sweep of each constant over its tuning range leaves every solution
  in use.
- A bot that follows only the game's pointers reaches every tier; every
  recipe's unlock trigger is met.
- A session timeline shows a warning before each threat phase.
- After a death, the persistent state matches the stated rule and a new
  run reaches the first tier.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/survival.md
