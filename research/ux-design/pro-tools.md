# UX highlights from acclaimed professional tools

Question: what do acclaimed professional and productivity tools teach
about interface design, as principles a coding agent can apply when it
designs or builds an app interface? Complements
[method and failures](method-and-failures.md) (not repeated here).
Researched November 2026.

Confidence: high = several makers' own accounts agree, or measured;
medium = one maker account, or maker plus critic; low = single claim or
inference. Evidence: **maker** (the team describes what it did and
why), **measured** (numbers from a study, benchmark, or usage data),
**critic** (reviewer or practitioner opinion), **marketing** (claims in
promotional material). Inference is marked as such.

Thin primary sources: Stripe Dashboard density (none found; colour
system and Apps guidelines covered instead); Things 3 interaction
details (a critic review stands in).

## Per product

### Linear

- **Principles:** quality as a routine, not a project; chrome recedes so
  the work leads; a command menu as the core control.
- **How:** "Quality Wednesdays": weekly small polish fixes (about 30 min
  each), e.g. equal sizes for adjacent buttons, a composer that does not
  jump in height, one 150 ms fade instead of an instant change; themed
  sweeps of keyboard navigation, accessibility, narrow windows; 1,000+
  fixes in two years [4]. Zero-bug policy: high priority fixed in 48 h,
  low in 7 days, no backlog, rotating triage [5]. Redesign goals "reduce
  visual noise" and raise density and hierarchy; LCH theme generator
  from three inputs (base, accent, contrast), the contrast input also
  gives high-contrast themes; display face for headings only; tested per
  view type (list, board, split); staged rollout with an in-app toggle
  [2]. Design debt grows from module-by-module additions, so reset as a
  whole every 2-3 years [1]. 2026 refresh: navigation recedes, sidebar
  dimmed, dividers softened, fewer and smaller icons, actions placed the
  same in every header; tokens tuned in an internal hue/chroma/lightness
  tool [3]. Command menu runs "any command" and orders groups by the
  current view [6]; `?` opens a searchable shortcut list [7]. Saarinen:
  "start by doing less"; decisions by intuition, not experiments [8].
- **Evidence:** maker [1-8]; counts in [4][5] are self-reported.

### Figma

- **Principles:** the canvas is the work and stays central; speed beats
  novelty; presence without intrusion.
- **How:** UI3 tried floating and hover-only panels; open beta with
  opt-out, measured adoption, performance, feedback; floating panels
  cramped small screens and hid designs, so panels became fixed again
  (resizable); a dropdown that added a click went back to a checkbox;
  "Speed is a feature"; labels revised after a screen-reader check [9].
  Multiplayer: cursors and selections of everyone shown for context;
  following a presenter is opt-in after forced following "felt wrong";
  files private until shared so multiplayer does not distract from solo
  editing [10].
- **Evidence:** maker [9][10]. Medium-high.

### VS Code

- **Principles:** extensibility without clutter by giving extensions
  fixed surfaces, not the DOM; attention is scarce; findability over
  browsing.
- **How:** extensions "have no access to the DOM", run out of process,
  so they cannot hurt performance or block UI changes [14]; native
  surfaces first, webviews only beyond them [11]. Notifications: only
  when "absolutely necessary", one at a time, "Do not show again" on
  each, never promotion; progress shows details link, cancel, timeout
  [12]. Commands: clear names, grouped by category, shortcuts where apt,
  never override existing shortcuts, no emoji [13]. 400+ settings were
  hard to find (issues, Stack Overflow, user studies), so search got
  synonyms, spelling correction, natural-language queries, and an NDCG
  regression suite every six hours [15].
- **Evidence:** maker [11-15]. High for the rules, medium for outcomes
  (none published).

### Raycast

- **Principles:** one shortcut to everything; feel native; no flicker.
- **How:** custom list rows and default behaviours because standard
  components were not built for keyboard-first use; test: would a user
  take it for a regular Mac app; no `cursor: pointer`, few hover
  highlights, settings in a native window, flicker treated as a defect;
  windows prerendered while invisible, fonts prewarmed [17]. Extension
  rules: Title Case actions, `<verb> <noun>` commands, a loading
  indicator instead of an empty list, no empty-state flash before data,
  the platform's navigation stack and preferences, never custom ones
  [18]. Manifesto: fewer context switches, distractions "out of sight"
  [16].
- **Evidence:** maker [17][18]; marketing [16]. Medium.

### Superhuman

- **Principles:** speed as the product; keyboard as the main input,
  taught on purpose.
- **How:** 100 ms is the ceiling, under 50 ms the aim; local database,
  prerendered likely-next threads, minimal animation, continuous
  performance tracking; shortcut hints in the UI; Cmd+K command library
  [19]. The palette shows each command's shortcut so it is learned for
  next time; fuzzy matching with a threshold; synonyms ("archive" finds
  "mark done") with the product's term displayed; commands ranked by
  context, hidden only when irrelevant [20]. Onboarding: 1:1 30-minute
  calls first (about 2x activation, selection bias noted); then in
  product: clicks made buttons jiggle to push the keyboard, practice in
  a synthetic inbox, undo practised with `Z`; focusing on two keys
  raised their use 50 %; unskippable full-screen setup raised completion
  from ~30 % to 98 % [21].
- **Evidence:** marketing [19] (latency targets stated, not shown);
  maker [20]; maker with internal numbers [21]. Medium.

### Things 3

- **Principles:** simplicity as the feature; a model that fits the task.
- **How:** Jainek: "unrivaled simplicity"; requests weighed "very, very
  carefully"; updates make existing concepts "even simpler"; the
  interface models "the true nature" of personal tasks [22]. Critic
  view: mostly white space, colour used sparingly, start date separate
  from deadline, a draggable add button that creates items where it is
  dropped, typing anywhere starts search on Mac, strong Mac keyboard
  support [23]. Apple Design Awards 2009 and 2017 [24].
- **Evidence:** maker/marketing interview [22]; critic [23]. Medium.

### Notion

- **Principles:** one composable unit; power hidden behind something
  familiar; start small.
- **How:** everything is a block; "Turn into" changes type without data
  loss (a checked to-do stays checked through a heading round trip);
  indentation is structure; `/` exposes all block types [25]. Zhao:
  start from one page or a template ("LEGO kits") [26]; hide the vision
  inside something people already understand; simple first, advanced
  features gradually; users want packaged "boxes" as well as "bricks"
  [27].
- **Evidence:** maker [25][26]; maker via podcast summary [27]. Medium.

### Arc (counter-example)

- **Lesson:** novelty has a cost. Miller: Arc was "too different, with
  too many new things to learn, for too little reward" ("novelty tax");
  of daily users 5.52 % used more than one Space, 4.17 % Live Folders,
  ~0.4 % a team-favourite preview feature; successor aims to be a
  "piano" with complexity behind familiar interfaces, and rebuilt for
  speed [28].
- **Evidence:** maker with usage data [28]. High for the lesson.

### Stripe

- **Principles:** contrast guaranteed by the palette's construction;
  brand confined to one slot; context beside content.
- **How:** palette rebuilt in CIELAB with uniform contrast per level:
  any two colours five levels apart pass small-text contrast, four
  levels pass for icons and large text; an internal tool gave live
  accessibility feedback; badges fixed by shifting one level [29]. Apps
  in the Dashboard: custom styling "intentionally limited" for
  consistency and contrast; brand colour only in the app indicator;
  default to a side-by-side view, a blocking focus view only for
  start-to-finish tasks or wider canvases [30].
- **Evidence:** maker [29][30]. High.

### GitHub

- **Principles:** wayfinding that mirrors the information architecture;
  keyboard and assistive tech in the design brief; contrast enforced in
  CI.
- **How:** breadcrumbs reflecting the IA on every page; frequent items
  (issues, pull requests, notifications) one click away; command palette
  in the navigation; opt-in feature preview during beta [31]. Visible
  focus indicator, predictable Tab order, common keyboard patterns [32].
  Primer tokens in base, functional, component tiers; a script checks
  every token pair in every theme (default, dimmed, high contrast,
  colour-vision variants, each light and dark) in seconds and runs on
  every pull request; "hundreds" of contrast issues resolved [33].
- **Evidence:** maker [31-33]. High.

### Slack

- **Principles:** obvious over clever; fewer choices; benchmark with new
  users.
- **How:** 2020: header had over a dozen targets and two search bars;
  throwaway prototypes, a ~100-user pilot channel, and a benchmark in
  which people new to Slack sent a message, searched, joined a channel
  on old and new designs; findings: a compose button at the sidebar
  bottom was ignored (moved to top), collapsed sections hid features
  from newcomers (open by default), one search instead of two; second
  benchmark beat or tied the old design; "go for obvious over clever"
  [34]. 2023: dedicated views (Home, DMs, Activity, Later) and
  notifications moved "deeper" for focus; no evidence published [35].
- **Evidence:** maker with measured comparison [34]; marketing [35].
  High for 2020, low for 2023.

## Recurring principles, ranked

Ranked by products sharing them, then evidence strength. Each rule is
product-agnostic; "Produce/check" is what the agent writes or runs.

1. **Follow convention; spend novelty only where it pays.** Slack,
   Arc, Figma, Raycast, VS Code, Notion, Stripe (7). High (measured in
   [28][34]). Rule: use the platform's controls, navigation, and
   shortcuts; a novel interaction needs a written reason and never sits
   on the most frequent task; when a novel control loses to a plain one
   (a dropdown vs a checkbox), revert. Produce: a "deviations" list,
   one line each with its reason. Check: the top task
   uses only standard controls; no browser or OS shortcut is
   overridden (Playwright: `Ctrl/Cmd+C`, `V`, `A`, `F`, `L` keep their
   default).

2. **The work is the centre; chrome recedes.** Figma, Linear, Slack,
   Raycast, Things, Stripe (6). High. Rule: the content area gets the
   most space and contrast; navigation is quieter but still passes
   4.5:1; panels are fixed, not floating over content; edit beside
   context (side panel) before a blocking modal; actions sit in the
   same place on every screen. Produce: per screen, the primary content
   region named. Check: computed text contrast of navigation is lower
   than of content and at least 4.5:1; a modal is used only for a
   start-to-finish task; header actions share position across screens
   (DOM order test).

3. **Every frequent action has a keyboard path; a palette makes the
   rest findable and teaches shortcuts.** Linear, Superhuman, Raycast,
   VS Code, GitHub (5); NN/g confirms accelerators should be
   optional, subdued, for frequent tasks, and confirmed with undo [37].
   High. Rule: top tasks work keyboard-only; with more commands than
   fit in visible controls (inference: roughly 15+), add a palette
   listing every command, fuzzy-matched, with synonyms, ranked by
   context, showing each shortcut; `?` lists shortcuts; shortcuts shown
   right-aligned and muted in menus and tooltips. Check: a Playwright
   test runs the most frequent task with the keyboard only; a unit test
   that every registered command appears in the palette and no two
   share a key in one scope.

4. **Restraint: fewer choices, features earn their place.** Things,
   Slack, Linear, Notion, Arc (5). Medium-high (Arc usage data
   [28], Slack header count [34]). Rule: one way to do each thing; one
   search field; settings as defaults first, options only for real
   disagreements; a new feature re-checks the whole screen, not its own
   module (design debt [1]). Produce: per screen, the count of
   interactive targets in persistent chrome. Check: the count does not
   rise in a change without a note.

5. **Speed is a feature, with a budget.** Superhuman, Figma, Raycast,
   Arc/Dia (4); NN/g: 0.1 s feels instant, 1 s keeps flow, 10 s
   loses attention [36]. Medium (targets stated, rarely shown). Rule:
   local interactions (open, select, toggle, filter loaded data) update
   in under 100 ms; writes are optimistic with rollback on failure; no
   animation on the critical path; no flash of empty state before data;
   flicker is a bug. Check: Playwright measures key press to DOM change
   for the top task with the network stubbed (`page.route`) and fails
   over 100 ms; a test that the list never renders empty between
   loading and loaded.

6. **Test with tasks, compare old and new, roll out reversibly.** Slack,
   Figma, Linear, GitHub (4). High for Slack's benchmark. Rule: judge a
   redesign by first-time users completing core tasks on both versions,
   not by opinion; ship behind a flag with a way back. Agent version:
   script the top three tasks; count steps, decisions, and failures on
   the old and new build; keep the old path behind a flag until the new
   one ties or wins.

7. **Colour systems built for contrast and checked in CI.** Stripe,
   GitHub, Linear (3). High. Rule: generate ramps in a perceptual space
   from few inputs (base, accent, contrast); define a level-distance
   rule (n steps apart passes text contrast) so pairs are safe by
   construction; add a high-contrast theme from the same generator.
   Check: the skill's token-pair test, run on every change and every
   theme, blending translucent colours over their background first
   [33].

8. **Polish as a routine sweep.** Linear, Figma, Raycast (3). Medium.
   Rule: after building, one pass over a fixed list. Check (each a test
   or computed-style query): adjacent controls in a row share height;
   inputs do not change container height while typing a line; all
   transitions use the motion tokens (no instant change beside a fade);
   a narrow-window sweep at 320 px; a keyboard sweep; same action, same
   label, same place.

9. **Respect attention in notifications and progress.** VS Code,
   Slack, Raycast (3). Medium. Rule: one notification at a time, never
   promotional, each dismissible for good; activity collected in one
   place, not interrupting; long work shows stage, details, cancel, and
   a timeout. Check: `page.route` delays a long task past 10 s: progress
   text changes, cancel works, the notice ends.

10. **Teach by doing; start small.** Superhuman, Notion, Slack (3).
    Medium. Rule: no tour; first run offers a template or sample data
    the user acts on; after a mouse action, show its shortcut once;
    nothing a newcomer needs starts collapsed. Check: first-run state
    has one primary action that creates real content.

11. **Brand in one slot.** Stripe, Linear, VS Code (3). Medium. Confirms
    the earlier "distinctiveness in one place": one expressive device
    (an indicator colour, a heading face); no emoji in command names.

12. **Findability by search and wayfinding.** VS Code, GitHub,
    Superhuman (3). Medium. Rule: settings and commands searchable with
    aliases and typo tolerance; breadcrumbs mirror the hierarchy. Check:
    a table of user words to expected results (e.g. "upgrade" finds the
    update setting) as a unit test.

## What does not transfer, and how to scale it down

- **Local databases, prerendering, renderer work** (Superhuman,
  Raycast): scale to optimistic updates, cached reads, and the 100 ms
  check on local actions.
- **Hundreds of commands and single-key shortcuts:** a small app needs
  Tab, Enter, Escape, `/` for search, and shortcuts for its top two or
  three tasks; a palette only past roughly 15 commands (inference).
- **Human onboarding, synthetic inboxes** (Superhuman): scale to an
  empty state with one action and optional sample data.
- **Open betas, percentage rollouts, benchmark studies, pilot channels:**
  scale to a scripted before/after task walkthrough and screenshots;
  the agent's own critique is weak ([method and
  failures](method-and-failures.md)), so the script decides.
- **Taste over metrics, concept cars, resets every 2-3 years** (Linear
  [1][8]): rely on experienced designers; an agent substitutes checks
  and convention.
- **Many themes and theme generators** (GitHub, Linear): light, dark,
  and forced colours; a generator only if themes are a feature.
- **Plugin surfaces** (VS Code, Raycast): no plugin API, but the same
  idea scales down: components only from the design system, no
  one-off styling.
- **Invented interaction models** (Arc Spaces, Notion blocks, Things'
  drag-to-place button): an agent should not invent one for a small
  app; Arc's numbers show most users never adopt them.
- **Expert density** (Linear, Figma): tuned for people in the tool all
  day; an occasionally used app keeps default density (inference).

## What the skill took

- `SKILL.md` principles: convention wins; a novel interaction needs a
  written reason and never sits on the most frequent task;
  distinctiveness in one place (principles 1 and 11).
- `SKILL.md` principles: the work is the centre, navigation recedes but
  stays readable, editing beside its context before a modal;
  `references/hierarchy-and-layout.md`: panels fixed beside the content,
  actions in the same place on every screen (principle 2).
- `references/interaction.md`, keyboard: frequent tasks keyboard-only,
  shortcuts for the top two or three, no overridden browser shortcut, a
  palette past roughly fifteen commands, `?` for all shortcuts
  (principle 3 and the scaled-down list); searchable settings with an
  alias table as a unit test (principle 12).
- `references/interaction.md`, speed: local actions within 100 ms,
  optimistic writes, no animation on the frequent path, no flash of an
  empty list, flicker as a bug (principle 5).
- `references/interaction.md`, attention: one notification at a time;
  long work with stage, cancel, and timeout (principle 9); no tour, an
  empty state with one action or sample data, nothing a newcomer needs
  collapsed (principle 10).
- `references/interaction.md` polish sweep and
  `references/hierarchy-and-layout.md`: controls in a row share height,
  typing does not change a container's height (principle 8).
- `SKILL.md` process: before changing an interface, script its frequent
  tasks and count steps, decisions, and failures on the old and the new
  build (principle 6).
- `references/color.md`: a step distance that passes text contrast by
  construction; `SKILL.md` checks: the token-pair test with translucent
  colours blended first (principle 7).
- `references/data-display.md`: occasional users keep the default
  density (scaled-down list).

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | A design reset (part I) | Karri Saarinen, Linear | maker | 2024-03-27 | https://linear.app/now/a-design-reset |
| 2 | How we redesigned the Linear UI (part II) | Karri Saarinen et al., Linear | maker | 2024-03-28 | https://linear.app/now/how-we-redesigned-the-linear-ui |
| 3 | Behind the latest design refresh | Charlie Aufmann, Maxime Heckel, Linear | maker | 2026-03-12 | https://linear.app/now/behind-the-latest-design-refresh |
| 4 | Quality Wednesdays | Tuomas Artman, Linear | maker, self-measured | 2025-08-13 | https://linear.app/now/quality-wednesdays |
| 5 | Zero-bugs policy | Tuomas Artman, Sabin Roman, Linear | maker, self-measured | 2025-09-24 | https://linear.app/now/zero-bugs-policy |
| 6 | New command menu (changelog) | Linear | maker | 2019-12-18 | https://linear.app/changelog/2019-12-18-new-command-menu |
| 7 | Keyboard shortcuts help (changelog) | Linear | maker | 2021-03-25 | https://linear.app/changelog/2021-03-25-keyboard-shortcuts-help |
| 8 | Karri Saarinen's 10 rules for crafting products that stand out | Karri Saarinen, Figma blog | maker | 2025-03-18 | https://www.figma.com/blog/karri-saarinens-10-rules-for-crafting-products-that-stand-out/ |
| 9 | Figma on Figma: our approach to designing UI3 | Jenny Xie, Figma | maker | 2024-10-01 | https://www.figma.com/blog/our-approach-to-designing-ui3/ |
| 10 | Multiplayer editing in Figma | Evan Wallace, Figma | maker | 2016-09-28 | https://www.figma.com/blog/multiplayer-editing-in-figma/ |
| 11 | UX guidelines: overview | Microsoft, VS Code | maker | n.d. | https://code.visualstudio.com/api/ux-guidelines/overview |
| 12 | UX guidelines: notifications | Microsoft, VS Code | maker | n.d. | https://code.visualstudio.com/api/ux-guidelines/notifications |
| 13 | UX guidelines: command palette | Microsoft, VS Code | maker | n.d. | https://code.visualstudio.com/api/ux-guidelines/command-palette |
| 14 | Extension capabilities overview | Microsoft, VS Code | maker | n.d. | https://code.visualstudio.com/api/extension-capabilities/overview |
| 15 | Bing-powered settings search in VS Code | Rob Lourens, Ankith Karat | maker | 2018-04-25 | https://code.visualstudio.com/blogs/2018/04/25/bing-settings-search |
| 16 | Manifesto | Raycast | marketing | n.d. | https://raycast.com/manifesto |
| 17 | A technical deep dive into the new Raycast | Raycast | maker | 2026-05-14 | https://www.raycast.com/blog/a-technical-deep-dive-into-the-new-raycast |
| 18 | Prepare an extension for the Store | Raycast | maker | n.d. | https://developers.raycast.com/basics/prepare-an-extension-for-store |
| 19 | Why Superhuman is built for speed | Christina Marfice, Superhuman | marketing | 2022-06-28 | https://blog.superhuman.com/superhuman-is-built-for-speed/ |
| 20 | How to build a remarkable command palette | Tim Boucher, Superhuman | maker | 2021-10-12 | https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/ |
| 21 | Superhuman onboarding playbook | Gaurav Vohra, First Round Review | maker, self-measured | n.d. | https://review.firstround.com/superhuman-onboarding-playbook/ |
| 22 | Meet the developer: Cultured Code | Apple App Store | marketing (maker quotes) | n.d. | https://apps.apple.com/us/story/id1462498106 |
| 23 | Things 3: beauty and delight in a task manager | Ryan Christoffel, MacStories | critic | 2017-05 | https://www.macstories.net/reviews/things-3-beauty-and-delight-in-a-task-manager/ |
| 24 | Things (software): awards | Wikipedia | reference | n.d. | https://en.wikipedia.org/wiki/Things_(software) |
| 25 | The data model behind Notion's flexibility | Jake Teton-Landis, Notion | maker | 2021-05-18 | https://www.notion.com/blog/data-model-behind-notion |
| 26 | Building the world's most customizable workspace (Ivan Zhao) | Ness Labs | maker interview | n.d. | https://nesslabs.com/notion-featured-tool |
| 27 | Inside Notion: Ivan Zhao (episode summary) | Lenny's Newsletter | maker interview, summary | 2025-03-06 | https://www.lennysnewsletter.com/p/inside-notion-ivan-zhao |
| 28 | Letter to Arc members 2025 | Josh Miller, The Browser Company | maker, usage data | 2025-05-26 | https://browsercompany.substack.com/p/letter-to-arc-members-2025 |
| 29 | Designing accessible color systems | Daryl Koopersmith, Wilson Miner, Stripe | maker | 2019-10-15 | https://stripe.com/blog/accessible-color-systems |
| 30 | Design your app (Stripe Apps) | Stripe | maker | n.d. | https://docs.stripe.com/stripe-apps/design |
| 31 | Exploring GitHub with the redesigned navigation | Justin Young, GitHub | maker | 2023-06-15 | https://github.blog/news-insights/product-news/exploring-github-with-the-redesigned-navigation-now-in-public-beta/ |
| 32 | Navigation and search improvements for accessibility | Benjamin Allen, GitHub | maker | 2023-05-11 | https://github.blog/news-insights/product-news/navigation-and-search-improvements-for-accessibility/ |
| 33 | Unlocking inclusive design: Primer's color system | Lukas Oppermann, Natalya Shelburne, GitHub | maker | 2023-05-11 | https://github.blog/engineering/user-experience/unlocking-inclusive-design-how-primers-color-system-is-making-github-com-more-inclusive/ |
| 34 | Designing teamwork: how our customers helped shape the future of Slack | Anna Niess, Zack Sultan, Slack | maker, measured | 2020-03-18 | https://slack.com/blog/collaboration/designing-the-future-of-slack-with-customers |
| 35 | A redesigned Slack, built for focus | Rebecca Walker, Slack | marketing | 2023-08-09 | https://slack.com/blog/productivity/a-redesigned-slack-built-for-focus |
| 36 | Response times: the 3 important limits | Jakob Nielsen, NN/g | research | 1993, upd. 2014 | https://www.nngroup.com/articles/response-times-3-important-limits/ |
| 37 | Accelerators maximize efficiency in user interfaces | Rachel Krause, Aurora Harley, NN/g | research guidance | 2024-10-18 | https://www.nngroup.com/articles/ui-accelerators/ |
