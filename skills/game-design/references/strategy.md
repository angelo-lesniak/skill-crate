# Strategy: real time and 4X

Start small: one symmetric side, a second only after the balance check
passes. Turn-based or pausable real time is easier to preview, undo, and
test; real time needs a fixed tick and state maths that gives the same
result on every platform and browser (no built-in trigonometry in the
simulation).

## Units

- A small game: up to 8 unit types per side; past that, a new unit
  replaces one.
- A roster table `unit | role | beats | loses to | flips when`; merge
  rows with the same role. Every unit names at least one counter.
- Something in play (terrain, facing, an upgrade) can reverse a
  matchup, so skill and position matter: for each flip the roster names,
  a bot that uses it wins a matchup a plain bot loses.

## The map and the economy

- By default income comes from places that must be held: spaced sites,
  with at least one contested site between bases. Test on a
  mirrored map with sides swapped.
- Every action costs something: an action budget or upkeep per turn, and
  no action that is always right. An action a bot always takes is
  automated or cut.
- Brake the leader with costs the player chooses to clear (rising
  expansion cost, supply to build, contested sites) before cuts to
  income. Where upkeep cuts income, start from: full income up to 50 %
  of the population cap, 70 % of income up to 80 % of the cap, 40 %
  above.

## Opponents

- The AI sees only what the fog shows; difficulty changes starting
  assets, not hidden income; personalities are data tables; its mood and
  progress toward victory are visible.
- Add no mechanic the scripted opponent cannot use; the balance matches
  depend on it.
- Checks: a test that the AI never reads hidden tiles; personalities
  differ in their build orders; a simple scripted rush beats the lowest
  difficulty.

## Balance

- A round robin of every side pairing × map × starting position, about
  400 games per pairing in total, half from each side. Each pairing wins
  within the band the notes state (start from 45 % to 55 %); with fewer
  games, act only on results beyond 60 %.
- Change one number by 8 % to 20 % per step.
- A bot denied any one unit loses more often; otherwise the unit is dead
  weight.
- An exploiter bot searches for a dominant build.
- The side behind at the midpoint still wins the share of games the
  notes state (start from a quarter); fewer than 5 % of matches stall
  past the time cap.

## Turns and length

- Count decisions per turn: late turns hold no more than mid turns.
- A small 4X to start from: 20 to 40 turns on an 11 × 11 map with a
  scored ending and one crisis; a small real-time game has at most 50
  units a side.
- Same seed and orders give the same result; undo restores the state
  exactly.

## Story

The enemy and the victories come from the fiction; persistent characters
or squads that can die are one way to carry it. Events are data
(trigger, requirements, effects), up to 20 in a small game; each fires
in some seeded run.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/strategy.md
