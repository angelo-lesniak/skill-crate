---
name: game-design
description: Design, build, tune, or review a video game - concepts, mechanics, levels, enemies, waves, economies, balance, game feel. A process from brief to polish with keep-or-kill points, a play loop that runs the game and checks captured frames, checks every game passes, and references for feel, story, levels, systems, builders, calm, survival, strategy, platformer, arcade, tower defense, and idle games. Use whenever the work changes what a player sees or does, even for a genre or a clone ("make Tetris", "add a boss", "add a pause menu", "the jump feels floaty"). Not for engine or tooling work that leaves play unchanged.
license: MIT
metadata:
  source: skill-crate
---

# Game design

Scale:

- Change to an existing game: the play loop and the checks it touches.
- Given design (the user's rules, a known game): a five-line brief, then
  the loop.
- New design or core mechanic: the whole process.

The rules hold for a browser game and a native one alike; a check that
names one platform's detail has its equivalent on the other.

## Principles

Mechanics carry a game. Story or art does not save a game that is not
fun, so mechanics, story, and art are one idea: what the player does
most (the core verb) expresses the theme; the theme explains the verb.

The story is felt, not told. With a character, the player's goal and
what drives or hinders it are the character's; the mechanics make the
player feel what the character feels, from strain to calm. What the
player meets comes from the character's real situation and behaves as
it would there. An abstract game states its feeling instead.

Agent-made games tend to run but feel hollow: unclear goals, missing
rules and end states, silent changes, flat difficulty. Content does not
fix that; the core, the feedback, and looking at the game do.

## Harness and play loop

Before the first mechanic, build a harness in the game's stack: a fixed
simulation step apart from drawing; one random seed; scripted input;
time stepped on demand; the state readable as data; every event (input,
state change, draw and sound call) logged.

A bot maps state to input. Keep at least four: idle, one action
repeated, random, and competent (a few rules that play as intended).
The references name more.

Every build step ends with the loop:

1. Run a scripted session: start, end, restart.
2. Capture the start, the first input, each kind of state change, the
   end, and the restart at fixed frame numbers into `captures/`
   (`references/visual-verification.md`); read the log.
3. Check each capture against the step's output: goal visible? every
   change the player must notice shows and sounds? input responds?
   Compare it with the same frame approved in an earlier passing loop
   (for example `tokencrate-display compare approved.png now.png` or
   ImageMagick's `compare`): a difference the step did not intend is a
   bug.
4. Write each check's line to `CAPTURES.md` when it runs, never in a
   final pass; a capture without a line was not checked.
5. Fix and rerun; a failure still open after two rounds goes into the
   design notes as open and does not block the next step.

Without image input, check captures by numbers and state; with no way
to render, text renders stand in and sight is unchecked: say so. Sound
is checked from the log.

## Process

Each step: its output, and when to go back. From the toy on, every
step ends with the game playable from one page or command (`index.html`,
a binary, a run command); the harness, bots, and checks grow beside it,
never ahead of it. Write the brief, the question and its answer, and
every table to the design notes (`docs/design.md` if none).

1. **Brief.** The fantasy (abstract game: the feeling), core verb, the
   feeling and the mechanic producing it, session length and stop point,
   failure or none, the nearest existing game and how this one differs.
   Heavy subjects (abuse, grief) only with the user's agreement. Back
   when the verb could take another theme without loss.
2. **Question.** One sentence the toy answers, and who answers it: a bot
   ("does steering outlast holding a direction?") or the user ("is
   steering against the wind tense or tedious?"). A user's question goes
   to them with the toy and what to watch; never answer it yourself.
3. **Toy.** One task: the core verb, rectangles, no goal, constants in
   one file, starting from the references' numbers. Pivot when the verb
   does not respond within a step, the competent bot does no better than
   the random one, or the user calls it dull; three pivots kill the
   idea. Content does not save a dull toy.
4. **Loop.** Goal, end or stop point, restart, and feedback for every
   change the player must notice, in the shortest complete run (one to
   three minutes for action). Back when a play capture does not show
   the goal without a paragraph of text.
5. **Slice.** The first five minutes at target quality: teaching through
   play, one new thing at a time, introduced where it cannot hurt; art
   and sound for this slice; the story carried by the verb. Drawn shapes
   and synthesised sound unless the user provides or approves assets;
   never copied. Back to the brief when the theme lives only in text.
   Ask the user to playtest.
6. **Content.** Levels, systems, and data starting from the reference
   tables, with their bots, solvers, and simulations. Back to the loop
   when bots show a flat curve, a dominant choice, or one escape that
   beats every threat.
7. **Polish.** Readability, accessibility, pause, menus. Cut scope before
   checks.

On one task of a design someone else holds: read the design notes and
the references the task touches, run the loop and the checks it touches,
and report go-back conditions as findings; never pivot, kill, or redo an
earlier step. Every "ask the user" or "tell the user" goes into the
report.

Open concept: three to five concepts from different perspectives (a
newcomer, a genre veteran, a minimalist, a contrarian); drop
near-duplicates; give the user the best one or two, each with its toy's
question.

## Checks every game passes

Run those that apply to the current step; the toy needs the first two.

- Starts without error; start, play, end or stop point, and restart work
  from the keyboard without a reload or relaunch; input is ignored
  before start and on end screens.
- The same seed and input at 30 and 144 frames per second give the same
  state; drawing interpolates between steps. Hidden, minimised, or
  unfocused, the game pauses and releases held keys (an idle game
  credits the time away on return). In a browser, game keys do not
  scroll the page and audio starts on the first user gesture.
- Pause stops the whole game through the engine's pause, not a flag
  each script tests (a flag misses timers, physics, tweens, and the
  next script). In Godot 4: `get_tree().paused = true`; the menu node,
  and whatever must run while paused, sets `process_mode =
  Node.PROCESS_MODE_ALWAYS` (or `WHEN_PAUSED`; children inherit it) and
  toggles on an input action (Escape is `ui_cancel`) in its own
  `_unhandled_input`. Paused, the game's step counter, timers, and
  score hold and two captures frames apart compare equal; after resume
  they move.
- Every player action and every state change the player must notice
  shows in the next frame and logs a sound call within 100 ms; a silent
  one has its reason written down. Distinct actions, distinct sounds;
  with failure, win and lose differ in sight and sound.
- Every rule in the design notes fires in a logged run with its stated
  result; one that never fires is fixed or cut.
- Nothing hurts unannounced: a threat winds up for a fixed minimum time;
  a hidden value that can hurt has a meter or view.
- Controls and hints show in play, at most eight words at a time; text
  at least 14 px at 1080p after scaling; the HUD and scenery never
  cover the player, the goal, or each other (a box overlap test).
- Entities differ in silhouette or luminance (3:1), also under
  colour-blindness filters; no emoji as sprites.
- No state blocks progress; nothing needed to finish is lost for good.
  With failure: difficulty rises with a rest after each peak; a retry
  repeats little play unless losing the run is the design; the random
  bot finishes the first level (with no levels, scores above zero); the
  idle and one-action bots fall short of the competent bot. Without
  failure: the idle bot reaches the end or stop point.
- Accessibility (Game Accessibility Guidelines): remappable input,
  toggles for held inputs, subtitles, scalable text, nothing by colour
  alone; shake and flashes follow reduced motion or a switch.
- No paid random rewards or paid skips.

A check counts only when it ran: report the command and result, or "not
run" and why.

Reviewing: run the loop with a seed the builder did not use; report
each failed check with its seed and input; do not rate fun.

## Reference files

In `references/`; read those the game needs. Lines that say "start
from", "by default", "for example", or "a small game" give how acclaimed
games did it, one good design among several: keep it, or choose another
when the brief or the design calls for it and write the choice and why
in the design notes. Checks test what the notes state; the rest are
rules.

- `visual-verification.md`: every play loop; capturing and checking
  frames of a browser or native game, with or without image input.
- `game-feel.md`: anything the player moves or hits.
- `story.md`: a character or a story.
- `levels-and-puzzles.md`: authored levels or puzzles.
- `systems.md`: interacting rules, builds, several solutions per
  obstacle; roguelikes and card games.
- `builders.md`: production chains, colonies, cities, economies.
- `calm.md`: no threat or failure.
- `survival.md`: needs, crafting, generated worlds.
- `strategy.md`: real-time strategy and 4X.
- `platformer.md`: running and jumping through space: the arc, reach,
  camera, collision, checkpoints, abilities as keys.
- `arcade.md`: score attack, short runs with lives, shooters, runners,
  falling blocks.
- `tower-defense.md`, `idle.md`: those genres.

With network access, study how comparable games solved the problem
(developer talks, postmortems, player reviews) and this skill's
research, README first:
https://github.com/angelo-lesniak/skill-crate/tree/main/research/game-design.
Borrow principles, never names, characters, art, or text.

## Done

Every applicable check here and in the references used ran and passes.
Feel, fun, and emotion cannot be measured by an agent: tell the user
what needs a human playtest and what to watch (where they stopped, what
they tried, what they misread).
