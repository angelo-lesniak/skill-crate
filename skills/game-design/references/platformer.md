# Platformers

Read with `game-feel.md`, whose movement table is the start for the
constants. The design notes state the control style, the arc, the
reach, and the checkpoint spacing that the checks test.

## The run and the jump

- Choose and state the control style: tight (full speed in about 0.1 s)
  or momentum (full speed after 0.75 to 2 s, braking several times
  faster than it accelerates); air control is a stated share of ground
  control.
- By default the height is chosen during the jump: holding gives the
  full arc, releasing cuts it (stronger gravity, a cap on upward speed,
  or a hold timer), and the shortest hop is 20 % to 40 % of the full
  jump. A fixed arc is the other design.
- Scale by the character, not the screen: start from a full jump of
  about 2.5 character heights.
- The apex does not depend on frame rate: step the position with
  ½·a·Δt².
- Where speed pays, a buffer keeps reckless speed from ending the run.

## Reach and honest space

- Compute the maximum gap and height from the constants. Intended gaps
  sit well inside the maximum (start from 60 % to 80 % of it), gaps not
  meant to be jumped clearly beyond (start from 1.4 times), and none in
  between.
- Hazards look harmful, and a line of collectibles marks a safe arc. The
  critical path has no invisible blocks, no blind jumps, and no jump
  that needs an exact pixel; by default its platforms are thicker than
  one tile.

## Camera

The landing is on screen before the jump: by default rooms the size of
the screen; when it scrolls, a window about a jump high that snaps
vertically on landing, a forward offset in the direction of travel, and
the view clamped to the room. Where depth is ambiguous, a shadow or a
line to the ground marks the landing.

## Collision

- Move per axis, in steps no longer than the thinnest solid (one pixel
  at a time, or swept).
- Walls add no friction unless a wall slide is designed; joined tiles
  form one surface, so nothing snags on their seams.
- One-way platforms block only from above; moving platforms carry their
  riders, and a crushed actor dies or is pushed out.

## Deaths and checkpoints

- A death costs little replay: start from a checkpoint per screen in a
  precision game and one mid-level otherwise, and about a second from
  death to control.
- By default a death costs only time; a game that sends the player
  further back says so on its title screen.

## Levels

- A level is a chain of rhythm groups of 5 to 30 seconds: each shows one
  new element alone first and ends in a rest; enemies come in waves of
  one type, the last one easier.
- Optional challenge over a gentle critical path: harder routes,
  collectibles that count only once carried to safe ground, side rooms;
  every branch ends in a reward.
- With abilities, each one opens gates already seen, shaped as part of
  the world.
- Assist (game speed, invincibility, a skip) comes without judgement
  and switches off again; by default a skip is offered once after eight
  deaths in one place.
- Generated levels lay out a path first, as a grid of rooms, then fill
  each room from authored templates.
- A small game: up to 15 rooms of one screen each and five ideas, a room
  taking 10 to 30 seconds for a good player; with abilities, a hub with
  up to three branches and two abilities.

## Checks

- Full and tapped jumps at 30, 60, and 144 fps reach the same apexes
  within 1 px; the hop, time to top speed, time to stop, and the air
  share, measured from scripted input, match the notes.
- A reach solver over the tiles classifies every gap as intended or out
  of reach by the stated margins and fails anything in between.
- For every jump the competent bot makes, the landing is on screen at
  take-off; from every drop-off, the next platform is visible.
- A drop at the fall cap onto a one-tile platform lands at 30 and 144
  fps; a held move into a wall in mid-air falls at the cap or the stated
  slide speed; a run across 20 joined tiles keeps its speed.
- In bot runs, the play repeated after each death stays under the
  stated cap (start from 30 seconds).
- The critical path is cleared by a bot with ±2 px take-off error, and
  by the competent bot without entering an optional room; every dead end
  holds a reward.
- With generation, a reach solver finds start to exit and every key
  before its gate over 1,000 seeds; with abilities, it runs per ability
  set, and each ability opens a gate seen before.

Research with sources and the games behind these rules (needs network
access): https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/platformer.md
