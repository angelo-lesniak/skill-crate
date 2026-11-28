# Hierarchy and layout

- One primary element per view; at most two large elements.
- Emphasise by de-emphasising the rest: secondary text lighter or
  smaller, not the primary louder.
- At most four type sizes per view; adjacent heading steps at least
  1.25 times apart.
- More space above a heading than below it, so it binds to its content.
- Spacing from one scale: tight inside a group, wider between groups,
  widest between page regions (roughly 0-8 px inside compact
  components, 12-24 px between components, 32-80 px for page layout).
- Separate with space first, then background, borders last.
- Start-align text; centre only short isolated items.
- No card inside a card; a card grid is not the page structure.
- Content area largest and highest in contrast; panels fixed beside the
  content, not floating over it; actions in the same place on every
  screen.
- Adjacent controls in a row share their height; typing in a
  single-line input does not change a container's height.

Checks: computed font sizes per view (count, ratio of adjacent heading
steps); margins above and below headings; computed spacing values all
on the scale; the DOM position of header actions is the same across
screens.
