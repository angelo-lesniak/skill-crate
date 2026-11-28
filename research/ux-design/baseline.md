# Baseline: one app built with and without the skill

Does the ux-design skill change what a capable model builds? Built
with Claude Opus 5.5.

Method: one prompt (an app showing household electricity use, with a
dashboard and a settings screen), built once with the skill and once
without by the same model. Both builds ran under the same
Playwright scripts (image `mcr.microsoft.com/playwright:v1.65.1-noble`)
in Chromium and Firefox. Evidence: measured, one build per arm, so
differences are examples, not rates.

## Without the skill

- Strong unprompted: the system font, no gradients or emoji, tabular
  numerals, a focus ring on all 12 Tab stops, a dark grey (not black)
  background with `color-scheme: dark`, charts headed by takeaways,
  loading and error states, an unsaved-changes guard; no console
  errors.
- axe: `color-contrast` in the light theme (one node on the dashboard,
  two in settings); dark clean.
- Horizontal overflow at 320 px; the header clips the theme switcher at
  390 px.
- Eight distinct font sizes on the dashboard (11 to 32 px).
- Settings as one long page with a sticky save bar.
- Cost: 160k tokens, 16 minutes.

## With the skill

- axe clean in every theme and width; no overflow at 320 px.
- Four font sizes on the dashboard; one primary-filled button.
- Charts headed by their takeaway, each with a "Show as table" option.
- OKLCH ramps with its own dark values, `color-scheme: dark`, 28
  tabular-numeral cells, a focus ring on all 11 Tab stops.
- 20 Node tests, among them 51 token pairs in 8 theme combinations; a
  Playwright spec the builder did not run.
- A narrower scope (one flat tariff, no peak window, no comparison with
  similar homes): a different call, not a defect.
- The first font in its stack exists only on macOS; other systems fall
  back.
- Cost: 210k tokens, 20 minutes.

## Verdict

Both apps are good. The skill's measurable gains are its checks
(contrast, reflow, type scale, one primary action) and chart takeaways.
The plain app showed none of the generic AI-look defaults, so
`references/defaults.md` matters for weaker models, which the benchmark
research shows fail those checks
([method and failures](method-and-failures.md)); it was kept. The
comparison added one rule: `references/typography.md`, the first family
in a stack ships with the app or exists on every target platform.

A comparison with a weaker model is still open.
