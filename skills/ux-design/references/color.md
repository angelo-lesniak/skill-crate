# Colour and dark mode

## Ramps

- Build each ramp in OKLCH: hue fixed, lightness stepped, chroma
  lowered near white and black; check every step is inside the sRGB
  gamut. A published ramp with these steps serves as well; the
  token-pair test decides either way.
- Twelve steps mapped to roles: 1-2 app backgrounds, 3-5 component
  states (normal, hover, pressed), 6-8 borders and focus, 9-10 solid
  fills, 11-12 text.
- Define a step distance that always passes text contrast, so safe
  pairs follow from construction; the token-pair test confirms it.
- On a coloured surface, secondary text takes that surface's hue, not
  grey.
- One accent hue per view for actions; danger, warning, and success
  only where they mean it.

## Dark mode

- Not an inversion: dark grey surfaces, not black.
- Higher surfaces are lighter, because shadows do not read on dark.
- Accents lighter and less saturated than in light mode.
- Contrast tested separately; small custom text aims at 7:1.
- `color-scheme: light dark` (or the active theme) so native controls,
  form fields, and scrollbars follow.
- Light and dark follow the system setting when no choice is stored.

Checks: the token-pair test per theme; computed background of the page
in dark mode is not `#000`; elevated surfaces are lighter than their
base; `color-scheme` is set.
