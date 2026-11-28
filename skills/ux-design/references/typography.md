# Typography

- Running text 15 to 25 px; dense app text may go to 14 px, never below
  12. Line height 1.3 to 1.45 for body, 1.1 to 1.25 for large headings.
- Line length 40 to 75 characters for running text; tables and data may
  use the full width.
- One family, two at most and clearly distinct. Body text uses the
  platform stack (`system-ui`) or a face shipped with the app; a
  distinctive face goes on headings, with the reason written down. Never
  a font that exists on one platform only.
- Capitals only for short labels, with added letter spacing.
- `font-variant-numeric: tabular-nums` wherever numbers are compared or
  change in place.
- `text-wrap: balance` on headings, `pretty` on paragraphs.
- Weights: two or three per family (regular, medium or semibold, bold).

Checks: computed characters per line of body paragraphs at 1280 and
1920 px; computed body size and line height; numeric table cells use
tabular figures.
