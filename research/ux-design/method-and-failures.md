# UX design, round 2: method, craft, and what agents get wrong

What turns the `ux-design` skill from a rule list plus checks into a
method an LLM agent can follow, and what do agents get wrong by default
when they build interfaces? Builds on round 1
([core and checks](core-and-checks.md)); nothing from it is repeated.
Researched November 2026.

Confidence: high = normative or primary docs, or measured; medium =
practitioner guidance, widely shared; low = single claim or inference.
Evidence: measured (study, data), reported (vendor or author describes
what it saw), opinion (guidance without data).

## Findings, ranked

1. **An app is not a landing page; the popular skills target landing
   pages.** High (measured parts). Anthropic's skill opens with the
   hero and asks for aesthetic risk [1]; taste-skill is for company
   websites only [6]. Impeccable splits by surface: on "Operate" (app,
   dashboard, settings) "scanability, consistency, native expectations
   ... outrank expression" [3]. Measured costs of breaking convention:
   weak clickability signifiers +22 % task time, +25 % fixations [18];
   hidden desktop navigation used in 27 % of cases vs 48 % visible,
   discoverability down >20 %, task time +39 % [19]. Inference: the
   skill should say that in an app, distinctiveness is spent in one
   place (type, one accent) and everything else follows convention.

2. **The "AI look" is a set of defaults, measurable from computed
   styles.** Medium. Anthropic calls it distributional convergence:
   Inter-like fonts, purple gradients on white, minimal motion,
   predictable layouts [2]; its skill names five clusters (cream and
   terracotta, near-black with one acid accent, broadsheet rules, the
   SaaS-card kit, eyebrow labels and `→` links) [1]. Krebs ran
   Playwright computed-style checks over 1,590 Show HN landing pages:
   22 % carried 4+ patterns, 5-10 % false positives (measured) [8].
   Per pattern (secondary report [9]): gradients 28 %, unmodified
   shadcn/ui 23.5 %, centred title 23.5 %, always-dark with grey text
   20.3 %, icon-card grid 20.1 %, glass panels 17.1 %, accent stripe on
   cards 13 %, indigo CTA 10.7 %, emoji in navigation 3.8 %. Impeccable
   encodes 62 deterministic rules for the same tells [4]. Gap: no
   measurement on app UIs. Tells move: Refactoring UI (2018) taught
   "Add color with accent borders" and "Decorate your backgrounds" [29];
   both are now detector rules (`side-tab`, `codex-grid-background`)
   [4]. Inference: a blocklist ages; the durable rule is Anthropic's
   "visual structure is information" [1]: each device must encode
   something, and the agent writes down why.

3. **Checks in the loop beat rules in the prompt.** High (measured,
   narrow). Naive GPT-4o web code had a lower inaccessibility rate than
   the human originals (0.347 vs 0.425); adding accessibility
   instructions did not help, few-shot made it worse; feeding checker
   reports back was best (0.292); ARIA and landmarks stayed hardest
   [10]. A11yn: top axe violations of a base model were `region`,
   `color-contrast`, `landmark-one-main`, `link-name`; an axe-based
   reward cut the rate 60 % [11]. Supports the skill's existing check
   loop; craft rules should also become checks where possible.

4. **LLM critique of a design is weak where design matters most.**
   Medium (measured). GPT-4 heuristic feedback: 52 % accurate, 39 % in
   later rounds; worst on aesthetic and minimalist design and semantic
   grouping; missed global issues; over-applied guidelines [13].
   Zero-shot critique localised issues at IoU 0.004; few-shot with
   visual prompting +55 % [14]. Models "lag in recalling visual
   elements ... and generating correct layout" [12]. Inference: the
   screenshot critique step should ask fixed, observable questions and
   read computed values, not "does it look good"; stop after two rounds.

5. **Hierarchy rules agree and are mostly mechanical.** Medium. Three
   type sizes, the most important element biggest, at most two large
   elements, colour for the few important items, borders only when
   space is not enough, blur test [17]. De-emphasise to emphasise,
   labels as a last resort, fewer borders [29]. Detector forms: heading
   steps under 1.25x, more space below a heading than above it, one
   spacing value everywhere [4].

6. **Colour is constructed as ramps mapped to roles.** High (docs).
   OKLCH: fix hue and chroma, step lightness; check gamut; P3 override
   in `@media (color-gamut: p3)` [36]; lower chroma near white and
   black [3]. A 12-step scale maps steps to roles: 1-2 app background,
   3-5 component states, 6-8 borders and focus, 9-10 solids, 11-12 text
   [35]. Dark mode is not inversion [38]; dark grey, not black;
   shadows fail on dark, so higher surfaces get lighter [37]; base vs
   elevated backgrounds [38]; 7:1 for small custom text [38]. Light by
   default for general audiences, follow the system setting [23].

7. **Dense data has its own rules.** Medium-high. Tables: human-readable
   first column, frozen header, row tracking, visible filter state,
   batch actions, side panel rather than modal for editing [21]. Density
   as a token: row heights 24/32/40/48/64 px, header and pagination
   match the row [33]; spacing 0-8 px inside compact components, 12-24
   between components, 32-80 for page layout [34]. Dashboards: position
   and length; no pie, donut, gauge, 3D; colour never for magnitude [22].

8. **Structure comes before screens.** Medium. IA first, then navigation;
   choosing navigation by looks compromises the IA [26]. Objects, their
   attributes and relationships, then actions per object [27]: an agent
   can derive this from the data model. Navigation bar 3-5 destinations
   on compact and medium windows, rail on large; the drawer is
   deprecated in favour of the expanded rail [39].

9. **Icons, onboarding, motion: few rules each.** Medium. Few icons are
   universal; labels visible, not in tooltips; no icon if none comes to
   mind in 5 s [20]; one library, one stroke, no emoji [3][5]. Default
   to no onboarding; contextual help instead of card tutorials [24].
   Motion for feedback, state change, navigation; decorative motion
   sours [25]; one orchestrated moment, not an entrance on every card
   [1][3].

10. **Lab performance is a regression signal, not a target.** Medium.
    Lighthouse weights TBT 30 %, LCP 25 %, CLS 25 %; scores vary run to
    run [40]. Lab CLS counts load shifts only; good TBT can hide poor
    INP [41]. Inference: one check is worth it, CLS across a loading to
    loaded transition (skeleton vs content) via `PerformanceObserver`,
    Chromium only.

**Failure modes in an app.** Each is a computed-style or DOM query on
an app screen in light and dark, at a narrow and a wide viewport, with
responses empty, slow, and failed; evidence is cited, the rest is
inference. A default font (Inter, Roboto,
Geist, Space Grotesk, the framework's) or a gradient on text or surfaces
or an indigo or violet primary without a reason [2][4][8]; adjacent
heading steps under 1.25x, spacing off the scale, a heading closer to
the block above than to its own content [4]; more than one
primary-styled button per view [17]; cards in cards, a dashboard of
identical tiles with decorative sparklines [3][4]; emoji as icons,
icon-only controls without a name [3][20]; navigation behind a menu
button at desktop width [19]; missing loading, error, and empty states,
or controls without hover, focus, and disabled styles; a dark theme with
a `#000` background, elevation by shadow only, unchanged saturated
accents, or light native controls (`color-scheme` unset) [7][37][38];
default selection colour and focus ring (screenshot) [3]; tables with
left-aligned or proportional numbers, a header that scrolls away, a raw
ID first [21]; pie, donut, or gauge charts and colour-only legends [22];
`transition: all`, an entrance on every card, motion under reduced
motion [1][7]; long labels that overflow or clip [4]; axe `region`,
`landmark-one-main`, and `link-name` violations [11]; layout shift when
data replaces the loading state.

## Prior art, by adoption

| Skill | Stars / contributors | Take | Noise or conflict |
|---|---|---|---|
| anthropics/skills `frontend-design` [1] | 200k / 17 | plan tokens, review plan against "the generic default", build, screenshot critique; structure encodes information; boldness in one place; copy rules | hero and brand risk for landing pages; aesthetic variety is a goal |
| ui-ux-pro-max [5] | 154k / 126 | priority order with accessibility first; one icon set | CSV catalogues of styles, palettes, font pairings by product type (inference: a new centre to converge on); glassmorphism styles; 2,400-word core |
| taste-skill [6] | 121k / 27 | a gate in a real browser at fixed widths | marketing sites only; mandatory hover and entrance motion |
| impeccable [3][4] | 117k / 68 | surface modes; craft floor (theme selection, caret, scrollbars, focus ring, tabular numerals); layout questions; colour roles; light or dark chosen from the use scene; detector rules | 25 commands; motion beyond transform and opacity conflicts with [7] |
| Vercel web interface guidelines [7] | 1.3k / 12 (shipped in vercel-labs/agent-skills, 35k) | checkable MUSTs: `tabular-nums`, `color-scheme`, no `transition: all`, URL holds state, loading button keeps label, `min-w-0` | mostly engineering hygiene a strong model knows |

## What the skill took

- `SKILL.md` principles: an app is used, not admired; convention wins;
  distinctiveness is spent in one place (finding 1).
- `SKILL.md` process: surface and tasks, objects and navigation,
  greyscale wireframe, system, states, build, check and critique, each
  with an output and when to go back, scaled to the change; "be
  consistent, not uniform" [28] (findings 8 and 4).
- `SKILL.md` step 7: critique with fixed observable questions, at most
  two rounds; the checks decide (findings 3 and 4).
- `references/defaults.md`: the generic AI look as computed-style
  checks; a default stays only with its reason written down (finding 2
  and the failure modes).
- `references/hierarchy-and-layout.md`: one primary element, three
  sizes, heading steps of 1.25x, space above headings, one spacing
  scale, space before borders, no card in a card (finding 5).
- `references/typography.md`: body size and line height, one or two
  families, capitals only for short labels, `tabular-nums`,
  `text-wrap` [4][7][30].
- `references/color.md`: OKLCH ramps mapped to twelve role steps, dark
  mode that is not an inversion, `color-scheme` (finding 6).
- `references/data-display.md`: table rules, row height as a density
  token, charts by position and length, a takeaway per chart, a pointer
  to a data-visualisation skill (finding 7).
- `SKILL.md` system: navigation visible on desktop, three to five bar
  destinations on small windows, icons with labels from one library,
  motion for feedback and state (findings 8 and 9);
  `references/interaction.md`: no tour on first run (finding 9).
- `SKILL.md` checks: no layout shift when data replaces the loading
  state (finding 10).

## Rejected

- Palette and font-pairing catalogues [5]: a new place to converge;
  the method (ramps to roles) is kept instead.
- Absolute bans (eyebrow labels, side stripes) as hard rules: tells
  move [4][29]; listed as defaults needing a reason.
- Landing-page craft (heroes, imagery, scenes, mandatory motion)
  [1][6]: out of scope for an app skill.
- Free-form LLM aesthetic scoring, Nielsen 0-4 heuristic scores [3]:
  unreliable per [13][14].
- Design arenas and UI-Bench as failure evidence: they publish
  preference rankings, not failure taxonomies [15][16].
- Lighthouse score, lab LCP, TBT: variable, cold cache, TBT is not
  INP [40][41]; only the CLS transition check stays.
- Density modes for small apps: one density; a token only where tables
  dominate [33].
- Cognitive-load counts (≤4 options) [3]: opinion stated as law.
- General knowledge any strong model has: semantic HTML, `alt`, no
  `outline: none`, mobile viewport meta, lazy images, React render
  hygiene [5][7].

## Sources

| # | Title | Author / org | Evidence | Date | URL |
|---|---|---|---|---|---|
| 1 | `frontend-design` SKILL.md | Anthropic | opinion, reported | pushed 2026-11-16 | https://github.com/anthropics/skills/tree/main/skills/frontend-design |
| 2 | Improving frontend design through Skills | Anthropic Applied AI | reported | 2025-11-12 | https://claude.com/blog/improving-frontend-design-through-skills |
| 3 | Impeccable 4.11: SKILL.md, craft-floor, layout, colorize, critique-rubric | P. Bakaus et al. | opinion | 2026-11-25 | https://github.com/pbakaus/impeccable |
| 4 | Impeccable detector rules (`antipatterns.json`) | P. Bakaus et al. | opinion as checks | 2026-11-25 | https://github.com/pbakaus/impeccable/blob/main/crates/live/assets/antipatterns.json |
| 5 | ui-ux-pro-max SKILL.md, quick-reference | nextlevelbuilder | opinion | 2026-11-24 | https://github.com/nextlevelbuilder/ui-ux-pro-max-skill |
| 6 | taste-skill SKILL.md | Leonxlnx | opinion | 2026-11-25 | https://github.com/Leonxlnx/taste-skill |
| 7 | Web Interface Guidelines | Vercel | opinion | 2026-10-05 | https://github.com/vercel-labs/web-interface-guidelines |
| 8 | Design slop | A. Krebs | measured | 2026-04-20 | https://www.adriankrebs.ch/blog/design-slop/ |
| 9 | Design slop (summary with per-marker shares) | Gigazine | reported, secondary | 2026-04-23 | https://www.gigazine.net/gsc_news/en/20260423-design-slop |
| 10 | Human or LLM? Accessible code generation | Suh et al., UC Irvine | measured | 2025-03-20 | https://arxiv.org/abs/2503.15885 |
| 11 | A11yn: aligning LLMs for accessible web UI | Yoon et al. | measured | 2025-10-15 | https://arxiv.org/abs/2510.13914 |
| 12 | Design2Code (abstract) | Si et al. | measured | 2024-03, rev. 2025-02 | https://arxiv.org/abs/2403.03163 |
| 13 | Automatic feedback on UI mockups with LLMs | Duan et al. (CHI '24) | measured | 2024-03 | https://arxiv.org/abs/2403.13139 |
| 14 | UICrit (UIST '24) | Duan et al. | measured | 2024-07 | https://arxiv.org/abs/2407.08850 |
| 15 | UI-Bench (abstract) | Jung et al. | measured | 2025-08 | https://arxiv.org/abs/2508.20410 |
| 16 | Design Arena: about | Design Arena | method | living | https://designarena.ai/about |
| 17 | Visual hierarchy in UX | K. Gordon, NN/g | opinion | 2021-01-17 | https://www.nngroup.com/articles/visual-hierarchy-ux-definition/ |
| 18 | Flat UI elements attract less attention | K. Moran, NN/g | measured (n=71) | 2017-09-03 | https://www.nngroup.com/articles/flat-ui-less-attention-cause-uncertainty/ |
| 19 | Hamburger menus and hidden navigation | K. Pernice, R. Budiu, NN/g | measured (n=179) | 2016-06-26 | https://www.nngroup.com/articles/hamburger-menus/ |
| 20 | Icon usability | A. Harley, NN/g | reported | 2014-07-27 | https://www.nngroup.com/articles/icon-usability/ |
| 21 | Data tables: four major user tasks | P. Laubheimer, NN/g | opinion | 2022-04-03 | https://www.nngroup.com/articles/data-tables/ |
| 22 | Dashboards: preattentive attributes | P. Laubheimer, NN/g | opinion on research | 2017-06-18 | https://www.nngroup.com/articles/dashboards-preattentive/ |
| 23 | Dark mode vs light mode | R. Budiu, NN/g | measured (review) | 2020-02-02 | https://www.nngroup.com/articles/dark-mode/ |
| 24 | Mobile-app onboarding | A. Kendrick, NN/g | reported | 2020-06-21 | https://www.nngroup.com/articles/mobile-app-onboarding/ |
| 25 | Animation and motion in UX | P. Laubheimer, NN/g | opinion | 2020-01-12 | https://www.nngroup.com/articles/animation-purpose-ux/ |
| 26 | IA vs navigation | J. Cardello, NN/g | opinion | 2014-06-22 | https://www.nngroup.com/articles/ia-vs-navigation/ |
| 27 | OOUX: a foundation for interaction design | S. Prater, A List Apart | opinion | 2016-04-19 | https://alistapart.com/article/ooux-a-foundation-for-interaction-design/ |
| 28 | Government design principles | GDS | opinion | living | https://www.gov.uk/guidance/government-design-principles |
| 29 | Refactoring UI (table of contents) | A. Wathan, S. Schoger | opinion | 2018 | https://www.refactoringui.com/ |
| 30 | Practical Typography: key rules | M. Butterick | opinion | living | https://practicaltypography.com/summary-of-key-rules.html |
| 31 | Primer typography | GitHub | docs | living | https://primer.style/product/getting-started/foundations/typography/ |
| 32 | Carbon spacing | IBM | docs | living | https://carbondesignsystem.com/elements/spacing/overview/ |
| 33 | Carbon data table style | IBM | docs | living | https://carbondesignsystem.com/components/data-table/style/ |
| 34 | Atlassian spacing | Atlassian | docs | living | https://atlassian.design/foundations/spacing |
| 35 | Radix Colors: understanding the scale | WorkOS | docs | living | https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale |
| 36 | OKLCH in CSS | A. Sitnik, T. Turner, Evil Martians | opinion | 2025-09-17 | https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl |
| 37 | Dark theme (Material Components Android) | Google | docs | living | https://github.com/material-components/material-components-android/blob/master/docs/theming/Dark.md |
| 38 | HIG: Dark Mode | Apple | docs | upd. 2024-08-06 | https://developer.apple.com/design/human-interface-guidelines/dark-mode |
| 39 | Navigation bar, rail, drawer (Material Components Android) | Google | docs | living | https://github.com/material-components/material-components-android/tree/master/docs/components |
| 40 | Lighthouse performance scoring | Google | docs | living | https://developer.chrome.com/docs/lighthouse/performance/performance-scoring |
| 41 | Lab and field data differences | P. Walton, web.dev | docs | living | https://web.dev/articles/lab-and-field-data-differences |
