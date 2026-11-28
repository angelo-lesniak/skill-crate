# Game feel

Start from shipped numbers, keep each in a named constant, and tune by
playing. Tests on the constants catch regressions; whether the result
feels right needs a human.

## Movement

A shipped precision platformer at a 320 × 180 px screen with an 8 px
wide character; scale every px value to the game's screen.

| Constant | Value |
| --- | --- |
| Gravity, jump speed | 900 px/s², 105 px/s |
| Coyote time (jump after leaving a ledge) | 0.1 s |
| Variable jump (hold to jump higher) | 0.2 s |
| Gravity near the apex while jump is held | × 0.5 while vertical speed < 40 px/s |
| Run speed | 90 px/s (the screen in 3.6 s) |
| Acceleration and stopping | 1000 px/s²; 400 px/s² only when slowing from above run speed |
| Air control | × 0.65 |
| Fall speed cap | 160 px/s, 240 holding down |
| Corner correction | about half the character's width |
| Hurtbox | smaller than the sprite |

- Derive a jump from apex height h and time to apex t: v₀ = 2h/t,
  g = 2h/t²; releasing jump cuts the rise (stronger gravity, a cap on
  upward speed, or a hold timer; `platformer.md`).
- Buffer a jump pressed shortly before landing, in a named window.
- Every duration is in seconds, not frames.

## Impact

- Freeze 0.05 s on a strong hit or a dash start.
- Screen shake from trauma: trauma 0 to 1, +0.4 per hit, decays 0.5 per
  second; offset = max × trauma² × noise, max 20 px and 10°.
- An impact's layers (sound, shake, freeze) fire together, and each
  tells the player which act caused which result; a layer that adds only
  intensity is cut. Each layer switches off on its own to find it.

## Sound

A frequent sound has several variants with a small random pitch shift;
a chain of hits can rise a semitone each.

## Readability

- Every entity is recognisable as a solid silhouette.
- Actors stand out from the background (by default a muted background,
  saturated actors high in value contrast); visual intensity matches how
  much the thing matters.
- Threats' hitboxes match what is drawn; the player's hurtbox is
  smaller than its sprite.
- The same cue always means the same outcome; anything that looks
  interactive is.

## Checks

- A scripted jump at half the coyote time after leaving a ledge and one
  pressed at half the buffer window before landing both jump.
- Input changes the state in the next simulation step.

Research with sources and the games behind these rules (needs network
access):
https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/method-and-failures.md
and
https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/mechanics-and-levels.md
