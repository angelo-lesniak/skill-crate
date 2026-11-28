# Visual verification

A capture is one frame: what the game drew at that moment, at that
size, under that renderer.

## What a capture proves

- It proves the frame rendered: these entities, these colours, this
  layout, at that window size, in that browser engine or graphics stack.
- It does not prove feel, timing, frame rate, input latency, or sound
  (check sound from the log), nor that another browser, engine, GPU, or
  driver draws the same; a software renderer's (such as Mesa's
  llvmpipe) frame times say nothing about the player's machine.
- Flicker and broken animation need a sequence of frames.

## Capturing

If the harness has a display or browser command (its AGENTS.md names
one), use it instead of these steps.

- Browser game: drive the page with a browser automation tool (for
  example Playwright). Wait for a ready flag the game sets (e.g.
  `window.gameReady`), never a sleep; pause the game's own loop, feed
  input and step to frame N through the harness, then screenshot the
  canvas; keep the console log with the capture. Run every browser
  engine the game targets. If the log shows a WebGL context failure or
  `pointerlockerror`, rerun headed on a virtual display (such as Xvfb).
  Pointer lock needs a click on the canvas first.
- Native game: run it windowed on a virtual display at the target size
  and 24-bit depth (e.g. `Xvfb :99 -screen 0 1920x1080x24`) with
  software OpenGL or Vulkan (Mesa llvmpipe or lavapipe); capture the
  window as PNG. To send keys (e.g. xdotool), focus the window first
  (`xdotool search --sync --name T windowfocus --sync`), then `keydown`,
  wait at least two measured frames (from 50 ms; more on a slow
  software renderer), `keyup`, without `--window`. A window larger than
  the display is cropped. An engine's headless mode may render nothing
  (Godot's does): captures need a real renderer.
- Exact frames: an engine's frame writer works whatever the wall clock
  does. `godot --path . --write-movie frames/f.png --fixed-fps 30
  --quit-after N` writes `frames/f00000000.png`, … (frame n is
  `f%08d`) at a fixed frame rate; feed input from the harness by frame
  number. Without a frame writer, a debug flag saves frame N from the
  harness and exits.

## Deterministic captures

- Fixed simulation step, fixed seed, scripted input. Capture at a frame
  number, never at a wall-clock time: two captures of a running
  animation differ.
- PNG, never JPEG (compression changes the pixels the checks count),
  at 1920×1080 unless the game targets another size, kept under
  `captures/` in the project, not in a temporary directory.

## Checking a capture

In this order, for every capture:

1. **State dump:** at the captured frame the harness writes the state
   as JSON: each entity's screen box in capture pixels (after camera and
   scaling), colour, visibility, and draw layer, the HUD's boxes and
   text, the camera. Check it against the log: an entity missing from
   the state is a logic bug; one in the state but not in the image is a
   drawing bug. HUD boxes that overlap each other, the player, or the
   goal, and visible boxes outside the viewport, fail here.
2. **Blank frame:** count the distinct colours; one or a handful fails.
3. **Colour at points:** the pixel at a point the dump marks as the
   entity's solid colour (the centre of a filled shape) has that colour,
   within a tolerance; where the player overlaps scenery, the player's.
4. **Compare** with the approved image of the same frame, size, seed,
   and input under `captures/approved/`: the harness's compare command
   (e.g. `tokencrate-display compare`) or `magick compare -metric AE
   -fuzz 2% approved.png now.png diff.png` (ImageMagick 6: `compare`;
   the differing-pixel count goes to stderr, exit 1 only means not
   identical); fail above 0.001 × width × height. Capture the frames a
   change affects before and after it: an unintended difference is a
   bug; an intended one is approved anew once the checks above pass on
   it and a human or a model with image input has looked (a compare
   cannot catch an error the approved image already has).
5. **Look**, if the model has image input: open the capture with a tool
   that hands images to the model (such as the file-read tool); name
   what the step expects, describe what is there, then judge. A look
   misses small sprites, exact colours, and offsets of a few pixels, and
   tools shrink large images: crop the region at full size and confirm
   each finding with a number. It catches a cluttered screen, unreadable
   text, a goal that does not read. Without image input, report
   composition, readability, and art as not looked at, and ask the user.

## Capture report

`CAPTURES.md` in the project root (unless the notes name another
place): a first line with the size and renderer, then one line per
checked capture, written when its check runs, so an interrupted session
keeps what it checked:

```
- captures/<name>.png: frame <n>, seed <s>, input <file>; <what> -> pass|fail (by numbers|by image|both)
```

## Visual bugs

- **Blank frame:** the log for renderer or asset errors, then frame 0
  and the frame after the first input.
- **Missing sprite or wrong colour:** asset path, alpha, tint, palette.
- **Broken layout or cropped view:** text out of its box, a capture
  smaller than the window, scaling at another aspect; check every
  target window size.
- **Wrong order:** the dump's draw layers against the draw calls; the
  HUD draws over everything.

## Checks

- At each capture the dump and the image agree, and every capture with
  an approved frame was compared and stays within the threshold.
- Every capture under `captures/` has its line in `CAPTURES.md`, saying
  how it was checked, and every line's file exists; anything else was
  not checked.

The failure modes behind this reference (needs network access):
https://github.com/angelo-lesniak/skill-crate/blob/main/research/game-design/method-and-failures.md
