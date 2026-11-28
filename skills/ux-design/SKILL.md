---
name: ux-design
description: Design, build, or review a web interface - a page, screen, form, dashboard, component, theme, dark mode, or design system - and make a frontend clearer, less generic, accessible, or responsive. A process scaled to the change, design-system rules (tokens, contrast, focus, layout, feedback, locales), browser checks with Playwright and axe, and references for layout, type, colour, tables and dashboards, forms, interaction, and the defaults behind the generic AI look. Use whenever markup or styles a person sees change, even if the request does not say "design". A game's HUD and menus belong to game-design.
license: MIT
metadata:
  source: skill-crate
---

# User experience design

Scale:

- Fix inside existing patterns (copy, one control, one colour): reuse the
  patterns; run the checks the change can break with the project's own
  tools. Add no test stack or token system for it; name the checks not
  run.
- New screen or flow in an existing interface: steps 1, 3, 5, 6, 7 in
  the project's system. Report where it falls short of System; do not
  rebuild it unasked.
- New app or design system: every step, each output written down.

Written for the web; elsewhere keep the rule and use the platform's
tools.

## Principles

Priority follows the user. The first view answers what users most come
for; the most frequent actions are visible and one step away, never
behind a menu or a scroll; everything else recedes, and navigation stays
readable. Edit beside the context before reaching for a modal.

An app is used, not admired. Convention wins: the platform's controls,
navigation, and shortcuts; native elements (`button`, `a`, `dialog`,
`select`, `details`, labelled inputs) before a `div` with handlers; a
novel interaction needs a written reason and never sits on the most
frequent task. Distinctiveness goes in one place (a heading face or one
accent colour).

Less is the default: one way to do each thing, one search field, a
setting only where users really differ. A control added to persistent
chrome says why.

Words are interface: a button names its outcome, a view states its
takeaway, an error says how to fix it.

Every visual device encodes something. Agents fall back on defaults
(the same fonts, gradients, card grids); keep one only with a written
reason (`references/defaults.md`).

## Process

Each step: its output, and when to go back.

1. **Surface and tasks.** The mode (an app to operate, which these rules
   target, or a page to read or persuade, which keeps System and
   Checks); what users come to see first; tasks by frequency, each with
   a target number of user actions; what must never be missed (errors,
   money, actions that cannot be undone); devices and locales. Ask the user what only they
   know (audience, brand, locales); otherwise assume and write it down.
   Back when a screen cannot name its task.
2. **Objects and navigation.** From the data model: objects with
   attributes, relations, actions; a sitemap; navigation per window
   size. Back when a frequent task needs more than two screen changes or
   an object has no home.
3. **Wireframe.** An HTML page in greys, one font, real content. Per
   screen: one primary element, two or three secondary, the rest muted;
   the reading order. Back to 2 when a screen serves two objects' tasks;
   to 1 when the primary action is unclear.
4. **System.** The tokens below, one line per axis (type, colour,
   spacing, density, motion) on why it fits this product rather than the
   default. Back when hierarchy holds only through colour.
5. **States.** Per component, those that apply: default, hover, focus,
   active, disabled, loading, error, empty, selected, long content. Back
   to 3 when a state needs space the layout lacks.
6. **Build.** Components use semantic tokens only.
7. **Check and critique.** Run the checks, then answer from computed
   values and screenshots: is the primary element the largest and
   highest in contrast in its view? one primary action per view? any
   device that encodes nothing? each frequent task within its target?
   Back to the step that owns each failure; after two rounds, report
   what still fails. A model's free judgement of looks is unreliable;
   checks and questions decide. Without image input, run the checks and
   say the critique was not done.

Redesigning a flow: script its frequent tasks and count user actions on
the old and new build; the new count is not higher; controls keep their
positions.

On one task of a design someone else holds: follow the recorded system,
read the references the task touches, run the checks it touches, and
report go-back conditions as findings instead of redoing earlier steps.
Every "ask the user" or "tell the user" goes into the report.

## System

Written where the project keeps its conventions; every change is checked
against it.

- Tokens in tiers: primitives, then semantic roles (text, surface,
  border, action, danger, warning, success, focus, each with its
  on-colour), then components. Light and dark follow the system setting;
  increased contrast only when the product or user asks. A theme swaps
  values, never roles.
- Contrast in every theme and state: text 4.5:1, large text (24 px, or
  18.66 px bold) 3:1; the focus ring, meaningful icons, and a control's
  edge when nothing else marks it 3:1; dividers and card borders exempt.
  Colour is never the only signal.
- Scales: type roles (size, line height, weight) in rem; spacing, radii,
  elevation; motion 100 to 500 ms, for feedback and state changes, not
  entrances; reduced motion removes the rest.
- Interaction: focus always visible, never covered, in layout order,
  returning to the trigger after a dialog; targets at least 24x24 CSS px
  (44 on touch); a drag has a single-pointer alternative.
- Layout: no page-level horizontal scroll at 320 px (a table or chart may
  scroll in its own container); usable at 200 % text zoom and in forced
  colours (borders and focus not drawn by background or shadow alone).
- Feedback: local actions within 100 ms; a loading state after 1 s,
  progress and cancel after 10 s; status changes announced; undo rather
  than confirm; confirm only the irreversible.
- Content: one term per concept, in a glossary.
- Locales: short labels (up to 10 characters) reach three times their
  English length, sentences about 1.3 times; logical CSS properties for
  right-to-left; `Intl` for dates and numbers.
- Navigation visible on desktop; three to five destinations in a bottom
  bar on small windows. Navigation icons carry visible labels; other
  icon-only controls an accessible name and a tooltip; one icon library.

## Checks

In every theme:

- a unit test over each declared token pair (each role with its
  on-colour, each text role on each surface it sits on), failing below
  its ratio, translucent colours blended first;
- `@axe-core/playwright` with tags `wcag2a`, `wcag2aa`, `wcag21a`,
  `wcag21aa`, `wcag22aa`: no violations, also with a dialog open, errors
  shown, and empty and loading states;
- a Playwright Tab loop: every stop named, visibly focused, uncovered,
  in layout order;
- the most frequent task done with the keyboard only;
- at every width, the most frequent action is visible without scrolling
  or opening a menu;
- at 320, 768, 1280, and 1920 px no control is clipped or covered (its
  box inside the viewport, `elementFromPoint` at its centre returns it);
  screenshot baselines then catch later regressions;
- reduced motion: no animation runs; forced colours: every control keeps
  a boundary and a focus mark;
- delayed, failed, and empty responses (`page.route`): a loading state,
  an error with retry, an empty state with an action, no layout shift
  when data arrives;
- a linter rejecting values off the scales;
- the Checks of each reference file read, and the scripted checks of
  `references/defaults.md`.

One browser per change; a final pass also in Firefox (and WebKit when
Safari users matter).

A check counts only when it ran: report the command and result, or "not
run" and why.

## Reference files

In `references/`:

- `hierarchy-and-layout.md`, `typography.md`, `color.md`: any new screen
  or theme.
- `data-display.md`: tables, charts, dashboards.
- `flows-and-forms.md`: forms, payment, sign-up, multi-step flows.
- `interaction.md`: keyboard use, long-running work, notifications.
- `defaults.md`: always, for its checks.

With network access, this skill's research (findings, numbers, sources)
helps on questions these files do not settle; README first:
https://github.com/angelo-lesniak/skill-crate/tree/main/research/ux-design.

## Done

The checks ran in a browser and pass. Without one: run the token and
scale tests, write the browser checks, say nothing was rendered.
Automated checks find only part of the accessibility problems: tell the
user what stays unchecked (screen-reader use, whether names and
alternative texts make sense, how it looks) and which task to try first.
