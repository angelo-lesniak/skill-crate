# User experience: what is core, and what an agent can check

Which user-experience practices are core for an app, and which can
agents without human eyes verify with a browser, axe, linters and
screenshots? Researched November 2026.

Confidence: high = normative standard or primary documentation;
medium = practitioner research or guidance, widely cited; low = single
or vendor claim. Evidence type per source in [Sources](#sources).

## Findings, ranked

1. **Seven major design systems share one core** [1-10]. High (primary
   docs). All seven: colour roles, typography
   scale, spacing and layout, accessibility, content and writing. All
   but GOV.UK (single theme on purpose): light and dark themes, motion.
   Elevation, icons, density vary. Increased contrast exists in M3
   (contrast level -1 to 1 in the reference code [2]), Apple HIG
   (Increase Contrast [4]), Fluent and Atlassian (high-contrast themes).

2. **Tokens in tiers; roles never change between themes** [5-7][11-13].
   High. Primitive (raw values) → semantic (`color.text.danger`) →
   optional component tokens. Carbon: "Roles cannot change between
   themes" [5]. Atlassian: choose tokens by meaning, not look; picking by
   look breaks other themes [7]. W3C Design Tokens spec 2025.10: first
   stable version, a Community Group report, not a W3C Standard [11];
   its Resolver module selects themes by modifiers [12]. Plain CSS
   custom properties suffice for one web app (opinion).

3. **WCAG 2.2 AA maps onto checkable rules** [14]. High (normative).
   Text 4.5:1, large text (24 px, or 18.66 px bold) 3:1, non-text 3:1;
   reflow at 320 CSS px; 200 % zoom; new in 2.2: focus not obscured
   (2.4.11), 24x24 CSS px targets (2.5.8), drag alternative (2.5.7).
   Apple HIG: 44x44 pt touch target [4].

4. **APCA and WCAG 3 contrast are undecided** [15][16]. High. WCAG 3
   Working Draft March 2026; April 2026 Editor's Draft: contrast
   algorithm "yet to be determined". APCA left the drafts in 2023.
   WCAG 3 not expected before about 2030 (practitioner estimate [16]).

5. **Automated checks find part of the problems** [26-29]. High that
   coverage is partial; medium for the numbers. Deque vendor study,
   13,000+ pages (2021): 57 % of issues by volume found automatically
   [28]; by success criteria the commonly cited figure is 20-30 %
   (reported). Playwright: automated tests "cannot detect all types of
   WCAG violations" [27]. Lighthouse score excludes manual audits, so
   100 is not "accessible" [29]. axe `color-contrast` covers rendered
   text only; a token-pair unit test covers unrendered states
   (inference).

6. **Feedback timing; undo over confirmation** [18][19][21][22].
   Medium (NN/g guidance). No indicator under ~1 s, loading state
   1-10 s, progress and cancel over 10 s; motion 100-500 ms; an empty
   state says why and offers the next action; confirm only
   irreversible actions, since overuse trains users to click through.

7. **Forms: errors in text next to the field, plus a focused summary**
   [8][20]. High for GOV.UK (patterns tested with the UK public,
   reported): summary at top, receives focus, links to each field, same
   wording as inline. NN/g: keep input, validate on leaving a field or
   submit, not per keystroke.

8. **Content: buttons name the outcome, one term per concept, errors
   say how to fix** [9][17]. Medium; all writing pages agree.

9. **Short labels grow most in translation** [24]. Medium (W3C i18n
   article on IBM data): up to 10 characters 200-300 %, ~130 % above
   70. Right-to-left via CSS logical properties [25].

10. **Browsers emulate every preference an agent needs** [30]. High
    (docs). Playwright sets `colorScheme`, `contrast: 'more'`,
    `forcedColors: 'active'`, `reducedMotion: 'reduce'`. Forced colours
    replace author colours, so borders and focus drawn by background or
    shadow alone vanish [25].

11. **Off-scale values can be linted** [7][31][32]. High (tools exist,
    maintained): `stylelint-declaration-strict-value` on colour,
    spacing, radius, type, duration; `stylelint-use-logical` for RTL;
    Atlassian's ESLint rule for CSS-in-JS.

## What the skill took

- `SKILL.md` process: frequent tasks, what must never be missed, states
  per component; before changing an interface, a scripted walk-through
  counts steps [17].
- `SKILL.md` system: tokens in three tiers, components on semantic
  tokens, themes swap values not roles [5-7][11].
- `SKILL.md` system: light, dark, increased contrast [1][2][4].
- `SKILL.md` system and checks: WCAG 2.2 AA ratios, colour never the
  only signal, focus, targets, drag alternative, reflow, zoom; forced
  colours; `references/flows-and-forms.md`: visible labels,
  `autocomplete` [4][14][25].
- `SKILL.md` system: rem type, 100-500 ms motion, reduced motion
  [14][22].
- `SKILL.md` system: feedback at 1 s and 10 s; status announced; undo
  over confirm [18][19][21].
- `references/flows-and-forms.md`: inline error, focused summary,
  input kept [8][20].
- `SKILL.md` principles and system: content rules, a glossary [9][17].
- `SKILL.md` system: 300 % label growth, logical properties, `Intl`
  [24][25].
- `SKILL.md` checks: viewports 320-1600 px, after M3 window size
  classes [3].
- `SKILL.md` checks: token-pair contrast test, `@axe-core/playwright`
  (WCAG 2.2 A/AA tags) in every state, Tab loop, screenshots, emulated
  preferences, `page.route` delayed, failed, and empty responses,
  stylelint on scale values [26][27][30][31].

## What was rejected

- Full WCAG list and AAA criteria: too long; reduced motion kept as
  practice.
- APCA: non-normative; WCAG 3 contrast undecided.
- System-specific values (M3 state-layer opacities, Carbon theme
  names, grids, palettes): taste, decided per product.
- User research with humans (personas, journey maps, usability
  tests): agents cannot run them; brief and prototype walk-through
  stand in.
- Nielsen's heuristics verbatim: covered rule by rule.
- DTCG JSON and resolver: pays off only for several platforms or a
  design-tool sync.
- Lighthouse score as target: excludes manual audits.
- Core Web Vitals (LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at p75 [23]):
  need field data from real users.
- Iconography, illustration, density: only for data-dense apps.
- Polaris as token reference: React library deprecated; web components
  expose no CSS tokens [10].

## Sources

| # | Title | Author or organisation | Evidence type | Date | URL |
|---|---|---|---|---|---|
| 1 | Material Design 3: colour roles | Google | Design system docs | living, read 2026-11 | https://m3.material.io/styles/color/roles |
| 2 | material-color-utilities (`dynamic_scheme.ts`) | Google | Reference code | pushed 2026-11-24 | https://github.com/material-foundation/material-color-utilities |
| 3 | Use window size classes | Google (Android) | Platform docs | living | https://developer.android.com/develop/adaptive-apps/guides/use-window-size-classes |
| 4 | HIG: Accessibility; Dark Mode | Apple | Design system docs | living | https://developer.apple.com/design/human-interface-guidelines/accessibility |
| 5 | Carbon: Themes; colour tokens | IBM | Design system docs | living | https://carbondesignsystem.com/elements/themes/overview/ |
| 6 | Fluent 2: Design tokens | Microsoft | Design system docs | living | https://fluent2.microsoft.design/design-tokens |
| 7 | Design tokens; `ensure-design-token-usage` | Atlassian | Design system docs, lint rule | living | https://atlassian.design/foundations/tokens/design-tokens |
| 8 | GOV.UK Design System: styles, focus states, error summary, question pages | UK Government Digital Service | Design system, user-tested patterns | living | https://design-system.service.gov.uk/components/error-summary/ |
| 9 | Content design: writing for GOV.UK | UK Government Digital Service | Content guidance | living | https://www.gov.uk/guidance/content-design/writing-for-gov-uk |
| 10 | Migrate from Polaris React | Shopify | Platform docs | 2025-10 | https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react |
| 11 | Design Tokens Specification 2025.10 | W3C Design Tokens Community Group | Community Group report | 2025-10-28 | https://www.designtokens.org/tr/2025.10/ |
| 12 | Design Tokens Resolver module | W3C Design Tokens Community Group | Community Group report | 2025-10-28 | https://www.w3.org/community/reports/design-tokens/CG-FINAL-resolver-20251028/ |
| 13 | Naming Tokens in Design Systems | Nathan Curtis (EightShapes) | Practitioner essay | 2020 | https://nathanacurtis.substack.com/p/naming-tokens-in-design-systems-9e86c7444676 |
| 14 | WCAG 2.2 quick reference; Understanding docs | W3C WAI | Normative standard | 2023-10 | https://www.w3.org/WAI/WCAG22/quickref/ |
| 15 | WCAG 3 Working Draft | W3C WAI | Draft standard | 2026-03-03 | https://www.w3.org/WAI/news/2026-03-03/wcag3 |
| 16 | WCAG 3 contrast as of April 2026 | Adrian Roselli | Practitioner analysis | 2026-04 | https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html |
| 17 | 10 Usability Heuristics | Jakob Nielsen (NN/g) | Practitioner guidance | 1994, upd. 2024 | https://www.nngroup.com/articles/ten-usability-heuristics/ |
| 18 | Response Times: 3 Important Limits | Jakob Nielsen (NN/g) | Practitioner guidance | 1993 | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 19 | Confirmation dialogs | NN/g | Practitioner guidance | n/a | https://www.nngroup.com/articles/confirmation-dialog/ |
| 20 | Errors in forms | NN/g | Practitioner guidance | n/a | https://www.nngroup.com/articles/errors-forms-design-guidelines/ |
| 21 | Empty states | NN/g | Practitioner guidance | n/a | https://www.nngroup.com/articles/empty-state-interface-design/ |
| 22 | Animation duration | NN/g | Practitioner guidance | n/a | https://nngroup.com/articles/animation-duration |
| 23 | Defining Core Web Vitals thresholds | Google (web.dev) | Measured thresholds | living | https://web.dev/articles/defining-core-web-vitals-thresholds |
| 24 | Text size in translation | W3C Internationalization | Article on IBM data | n/a | https://w3.org/International/articles/article-text-size |
| 25 | `forced-colors`; CSS logical properties | MDN | Reference docs | living | https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors |
| 26 | axe-core | Deque | Open-source engine (MPL-2.0) | living | https://github.com/dequelabs/axe-core |
| 27 | Accessibility testing | Playwright (Microsoft) | Tool docs | living | https://playwright.dev/docs/accessibility-testing |
| 28 | Automated testing identifies 57 % of issues | Deque | Vendor study | 2021 | https://www.deque.com/blog/automated-testing-study-identifies-57-percent-of-digital-accessibility-issues |
| 29 | Lighthouse accessibility scoring | Google (Chrome) | Tool docs | living | https://developer.chrome.com/docs/lighthouse/accessibility/scoring |
| 30 | Emulation | Playwright (Microsoft) | Tool docs | living | https://playwright.dev/docs/emulation |
| 31 | stylelint-declaration-strict-value | AndyOGo | Lint plugin | pushed 2026-11-11 | https://github.com/AndyOGo/stylelint-declaration-strict-value |
| 32 | stylelint-use-logical | csstools | Lint plugin | pushed 2026-10-30 | https://github.com/csstools/stylelint-use-logical |
