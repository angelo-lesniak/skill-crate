# UX highlights from consumer apps and public services

What do acclaimed consumer apps and public services teach about interface
design, as principles an LLM agent can apply when it designs or builds an
interface? Complements [method and failures](method-and-failures.md)
(method, craft, the "AI look"); nothing from it is repeated. Researched
November 2026.

Confidence: **high** = measured, or several maker accounts agree; **medium**
= one maker account or qualitative research; **low** = press or a single
claim. Evidence type per source: **maker account** (the team describes what
it did), **measured** (experiment, benchmark, study), **critic opinion**
(outside commentary, press, community), **marketing** (vendor material with
self-reported numbers).

Dropped for thin sources: Headspace and Calm (only third-party case
studies, no maker writing found); Apple Design Award citations (none
relevant to Weather or Health). Google Maps kept at low to medium.

## Per product

### GOV.UK (GDS)

- **Principles.** Start from user needs; "do the hard work to make it
  simple"; one thing per page; "be consistent, not uniform" [1].
- **How.** Every form starts as one question, decision, or item per page;
  pages are merged only when research supports it (internal tools with
  frequent task switching are the named exception) [3]. A question
  protocol: a field stays only if the team knows why it needs it, who
  answers it, and how it is checked; eligibility first, branching so people
  see only relevant questions [3]. Check-your-answers page at the end [6].
  Accordion forms dropped: branching made sections grow and vanish;
  removing progress indicators from Carer's Allowance did not change
  completion; users accept many pages if each question is easy and
  relevant [4]. Research and A/B tests together, "not a silver bullet" [5].
- **Evidence.** Measured: DVLA button "Start now" changed to "find contact
  details": clicks +30 % mobile, +14 % desktop; removing a distracting link
  raised the main button's click-through 6 % [5]. Qualitative: lab research
  on Register to Vote and Verify, no published numbers, and GDS says so [2];
  2024 sessions: all participants preferred one-question online forms to
  PDF/Word, including assistive-technology users [6]. Counterpoint in the
  same research: splitting username and password confused low-literacy
  users, so they were rejoined [4]. Confidence: high on direction, medium on
  size.

### Stripe Checkout and Payment Element

- **Principles.** Ask only what the order needs; show the methods this
  customer expects, early; never surprise on cost.
- **How.** Guidance: every field justifies itself; guest checkout by
  default, account after purchase; costs and total before payment; order
  summary stays visible; errors next to the field, input kept, focus to the
  first error; the pay button states the amount; on failure say the customer
  was not charged and keep the basket [9]. Product: payment methods ordered
  by device, location, and amount [8].
- **Evidence.** Holdback experiment over 50+ methods: surfacing at least one
  relevant non-card method gave +7.4 % conversion, +12 % revenue; Apple Pay
  shown earlier roughly doubled its conversion versus at the end; sample
  sizes not disclosed [7]. Observational: 5,000 migrating businesses vs
  5,000 matched non-migrating, +10.5 % revenue, with confounds acknowledged
  [8]. Stripe also quotes 11.9 % for the same products with varying
  attributions: treat as marketing. Confidence: medium (maker-measured,
  methods partly undisclosed).

### Baymard Institute (cross-product e-commerce benchmark)

- **Principles.** Fewer fields; validate at the right moment; labels that
  stay visible.
- **How.** Usability testing plus benchmarks of leading sites [10][11][12].
- **Evidence.** Abandonment reasons (US): extra costs 40 %, distrust with
  card 19 %, forced account 18 %, too long or complicated 17 %; average
  checkout shows 23.48 form elements, ideal 12-14; 35 % conversion gain is
  Baymard's estimate, not a measurement [10]. Inline validation: 31 % of
  sites have none; validating while typing felt like being "yelled at";
  validate on leaving the field (or at full length for fixed-length input),
  remove the error the keystroke it becomes valid, show positive ticks [11].
  Placeholder-only labels: users deleted input to see the label again, some
  abandoned [12]. Confidence: high.

### Duolingo

- **Principles.** Value before sign-up; lower the daily bar to build a habit;
  test everything, but against guardrails.
- **How.** Sign-up moved after a first lesson; soft walls with a quiet
  "Later" replaced a prominent "Discard my progress" [13]. Streak decoupled
  from the daily goal: one lesson extends it [15]. Over 2,000 experiments in
  three years, nightly reports, universal metrics on every test; a launch
  needs at least +1 % on key metrics; at most three arms [13][14].
- **Evidence.** Delayed sign-up about +20 % DAU; later wall refinements
  +8.2 % DAU; personalised "Hi, it's Duo" notification +5 % DAU [13].
  Decoupled streak: D14 retention +3.3 %, new learners on a streak +19 %,
  fewer learners met daily goals (trade-off) [15]. Guardrail in action: an
  offline upsell raised Plus sign-ups and revenue but dipped retention and
  DAU, so it was shut down [14]. Confidence: medium-high (maker-measured, no
  raw data).
- **Criticism.** Qualitative study of nine years of forum data and 15
  interviews: users fixated on gamification at the cost of learning
  [16]. Secondary summary of Silverman et al. (JCR 2023): a streak can
  become worth more than the activity, a broken streak can end use, paid
  repair weakens motivation; guilt notifications ("You made Duo sad") named
  as manufactured engagement [17]. Duolingo's own counterweight: "mission
  trumps metrics", no paywalled lessons tested [13].

### Airbnb

- **Principles.** Trust between strangers is designed, mainly through
  reputation; one component system across platforms.
- **How.** Design Language System: components with required and optional
  elements, behaviour in code and design file alike, platform-agnostic except
  navigation and system icons [18].
- **Evidence.** Experiment with 8,906 users plus 1 million real
  interactions: reputation (ratings, review counts) offset the bias toward
  trusting similar people [19]. The often-quoted "10+ reviews" threshold was
  not in the parts read; unverified. Photography story not verified from a
  maker source. Confidence: high (trust), low (DLS outcomes: no measures).

### Apple Weather and Health (WWDC sessions)

- **Principles.** A chart serves one question; the takeaway is written, not
  left to the reader; detail is revealed progressively without changing the
  picture.
- **How.** Summary text above the chart ("Light Rain Forecasted"); titles
  rewritten as takeaways; small trend previews drop axes and grid lines and
  open full charts with the same shape and values; macro, medium, micro
  levels; fixed axis range when limits are known, dynamic otherwise, bars
  from zero; colour paired with shape; Health greys a day's heart rate and
  colours only min and max; VoiceOver labels context first [20][21].
- **Evidence.** Maker guidance, no published measurements. Confidence: medium.

### Google Maps

- **Principles.** The map stays the context; detail arrives in layers;
  colour encodes meaning.
- **How.** Palette cut from over 700 colours to 25; colours checked against
  satellite imagery; custom tooling tested common pairs (text over green,
  land over water) for accessibility [22]. 2024-25: full-screen place views
  became draggable sheets that leave a sliver of map visible; bottom bar went
  from five tabs to three (press reports; no maker rationale found) [23].
- **Evidence.** None measured. NN/g: progressive disclosure works only if
  the initial/secondary split is right and the way to the secondary level is
  visible and well labelled [24]. Confidence: low to medium.

### Monzo

- **Principles.** Plain, kind words about money; friction where it protects
  the user.
- **How.** Public writing system in Figma: short copy, active voice ("we
  blocked the payment"), consistent terms; errors raise stress, so they are
  written with care [25]. Writing principles: say sorry once when at fault,
  then the fix; no unexplained jargon; money can cause shame, never joke
  about it; operational notifications prioritise clarity [26]. Gambling
  block: card merchant codes blocked; turning it off needs a support chat
  and a 48-hour wait, "friction" chosen deliberately for impulsive
  decisions [27].
- **Evidence.** Maker accounts, no measures read. Confidence: medium.

### Spotify (Wrapped)

- **Principles.** The user's own data, framed as a story about them, in a
  shareable format.
- **How.** Summary and Top-5 share cards; personal signals plus editorial
  input [28].
- **Evidence and criticism.** No usage figures from the maker [28]. 2024:
  users called it underwhelming; top genres missing, detail reduced, an AI
  podcast in their place, playlist hard to find [29]. Inference: the data
  users expect is the product; spectacle does not replace it. Confidence:
  low (marketing and press only).

### Wikipedia (Vector 2022)

- **Principles.** Readability over density; keep navigation context while
  reading; change one feature at a time and measure it.
- **How.** Content width capped at 960 px, citing studies that favour 40-75
  characters per line (old layout: about 170 at 1280 px); a width toggle
  added after objections [31]. Sticky header and persistent table of
  contents so readers need not scroll to the top [32][33]. Each feature
  tested with about 200 editors, then A/B (50/50, two weeks); features with
  significant negative results rolled back [30].
- **Evidence.** Sticky header: 15 % fewer scrolls per session (logged-in
  users); its edit button raised edit completion 2.8 % and 6.8 % in two
  tests [32]. ToC prototype: 110 of 236 positive, 23 negative [33]. No drop
  in pageviews or edits attributed to the skin [30].
- **Criticism.** English Wikipedia RfC (2023): no consensus to roll back,
  but rough consensus for unlimited width by default; whitespace, icon
  overuse, and the ToC were the main complaints [34]. Measured gains for
  logged-in users did not settle a community that saw a familiar tool
  change. Confidence: high (measures), medium (generalising).

## Recurring principles

Ranked by products sharing them, then evidence. Each rule is
product-agnostic; "Check" is what the agent produces or verifies.

1. **Ask only what the task needs, one thing at a time, and never before
   the user has seen value.** GOV.UK, Stripe, Baymard, Duolingo. High.
   - Rule: each field has a written reason; a form for non-experts asks one
     question (or one tightly linked pair) per screen; account creation
     comes after the first useful result.
   - Check: a field table (field, why needed, who answers, how checked);
     count fields per step; no sign-up gate before the main task.

2. **Words carry the interface: an action names its outcome, a view states
   its takeaway.** GOV.UK, Stripe, Monzo, Apple. High.
   - Rule: buttons are verbs naming the result ("Find contact details",
     "Pay €42"); charts and summaries lead with a sentence of what the data
     says; active voice; one term per concept.
   - Check: flag generic labels (Start, Submit, OK, Continue as a primary
     action without object); each chart has a text takeaway.

3. **Errors are timed, specific, and forgiving; failure says what did not
   happen.** Baymard, Stripe, Monzo, GOV.UK. High.
   - Rule: validate when leaving a field (or at full length), clear the
     error as soon as input is valid, keep all input, focus the first error;
     after a failed payment or save, say nothing was charged or lost and
     what to do; apologise once if at fault.
   - Check: Playwright types partial input and asserts no error until blur;
     error vanishes on fix; failure copy names the consequence.

4. **Summary first, detail on request, same picture at every level.** Apple,
   Google Maps, Wikipedia, NN/g, Spotify. Medium-high.
   - Rule: the first view answers the most frequent question; detail opens
     in place (sheet, expand, side panel) while context stays visible; a
     preview and its detail view share shape, scale, and values.
   - Check: list each screen's primary question; the control to more detail
     is visible and labelled with what it reveals.

5. **No surprises about cost or consequence; context stays on screen.**
   Stripe, Baymard, Wikipedia, Google Maps. High.
   - Rule: totals, fees, and irreversible effects show before the commit
     action; a running summary stays visible in multi-step flows; long
     pages keep title and navigation reachable.
   - Check: the commit screen shows the final amount; the summary is in
     the viewport at 320 px and desktop.

6. **Consistent, not uniform: one system, few values, deliberate
   exceptions.** GOV.UK, Airbnb, Google Maps, Monzo. Medium.
   - Rule: tokens and a component set used everywhere; reduce palettes to
     what encodes meaning; departures from a pattern are written down with
     the reason.
   - Check: count distinct colours and type sizes in computed styles; each
     exception has a note.

7. **Readable measure.** Wikipedia (with cited reading research). Medium-high.
   - Rule: running text 40-75 characters per line; tables and data may use
     full width; offer a width toggle only if users need dense reference.
   - Check: computed characters per line of body paragraphs at 1280 and
     1920 px.

8. **Trust comes from evidence, not assertion.** Airbnb, Stripe, Baymard.
   Medium-high.
   - Rule: show real provenance (who, when, how many) and the security or
     refund facts users look for; no invented badges, ratings, or social
     proof.
   - Check: every trust element is backed by data the app actually has.

9. **Measure behaviour with guardrails; mission over metric.** Duolingo,
   GOV.UK, Wikipedia, Stripe. High (as practice).
   - Rule: name the user outcome a change serves and one guardrail it must
     not hurt; roll back what helps a business metric but harms the
     guardrail.
   - Check: the design note states outcome, guardrail, and how each would
     be observed.

10. **Engagement mechanics serve the user's own goal; protective friction
    is allowed, manipulative friction is not.** Duolingo, Monzo, Spotify.
    Medium.
    - Boundary (inference from [13][16][17][27]): streaks, reminders, and
      walls are acceptable when they lower the bar to something the user
      chose, allow slack (freezes, low daily minimum), and are easy to turn
      off; they cross the line with guilt or shame copy, confirmshaming
      ("Discard my progress"), paid repair of loss the design created, or
      counters that displace the real goal. Friction is legitimate when the
      user asked for it to protect themselves (cool-off before re-enabling a
      block).
    - Check: no guilt or shame wording; the decline option is neutral;
      notifications have an off switch in one step.

## What does not transfer, and how to scale it down

- **A/B testing at scale.** Duolingo cites about 100,000 DAU for
  significance [13]; GOV.UK could not quantify one-thing-per-page without
  high volume [2]. Scale down: borrow published results (this page),
  walk the frequent task in the browser, count steps and decisions; state
  outcome and guardrail anyway.
- **Design systems built by dozens of designers** [18]. Scale down: one
  token file and the ten or so components the app uses.
- **ML-ordered payment methods** [7][8]. Scale down: use the provider's
  hosted checkout or element; never hand-build card fields.
- **Reputation systems** [19] need volume. Scale down: show provenance and
  timestamps the app already has.
- **Year-end campaigns (Wrapped)** [28]. Scale down: at most a summary of
  the user's own activity with the numbers they would expect.
- **Streaks and habit loops.** Only when the user's stated goal is a habit;
  then low daily bar, built-in slack, off switch.
- **One thing per page everywhere.** GOV.UK itself merges pages for
  repeat-use internal tools [3]. Scale down: one-per-page for occasional,
  non-expert flows; grouped forms for daily expert use.
- **Community-wide redesigns** [34]. Scale down: when changing an existing
  interface, keep familiar positions and offer the old density as an
  option.

## What the skill took

- `references/flows-and-forms.md`, ask: a field table with a reason per
  field; one question per screen for occasional non-expert users,
  grouped forms for daily experts; no sign-up before the first useful
  result; a provider's hosted checkout (principle 1 and the scaled-down
  list).
- `SKILL.md` principles: a button names its outcome, a view states its
  takeaway, an error says how to fix it (principle 2);
  `references/flows-and-forms.md` checks: generic primary labels
  flagged.
- `references/flows-and-forms.md`, errors: validate on leaving a field,
  clear on a valid fix, keep input, say what did not happen after a
  failed save or payment (principle 3).
- `references/data-display.md`: the first view answers the most
  frequent question; detail opens in place; preview and detail share
  shape, scale, and values; a text takeaway per chart (principles 2
  and 4).
- `references/flows-and-forms.md`, cost: totals and irreversible
  effects before the commit action, a running summary, the amount on
  the commit button (principle 5).
- `references/typography.md`: running text of 45 to 75 characters per
  line, full width for tables (principle 7).
- `references/flows-and-forms.md`, trust and engagement: trust from
  evidence the app has; streaks and nudges only toward the user's own
  goal, with slack and a one-step off switch; no guilt wording;
  protective friction allowed; a change names its outcome and one
  guardrail (principles 8 to 10).
- `SKILL.md` process: keep familiar positions when changing an existing
  interface (scaled-down list).

## Sources

| # | Title | Author / org | Evidence | Date | URL |
|---|---|---|---|---|---|
| 1 | Government design principles | GDS | maker account | 2012, upd. 2025-04-02 | https://www.gov.uk/guidance/government-design-principles |
| 2 | One thing per page (and comments) | Tim Paul, GDS | maker account | 2015-07-03 | https://designnotes.blog.gov.uk/2015/07/03/one-thing-per-page/ |
| 3 | Structuring forms | GDS Service Manual | maker account | 2016, upd. 2018-08-07 | https://www.gov.uk/service-manual/design/form-structure |
| 4 | No more accordions: how to choose a form structure | Caroline Jarrett, GDS | maker account (research) | 2015-08-13 | https://userresearch.blog.gov.uk/2015/08/13/no-more-accordions-how-to-choose-a-form-structure/ |
| 5 | Using A/B testing to measurably improve common user journeys | Mark Mcleod, GOV.UK | measured | 2017-11-14 | https://insidegovuk.blog.gov.uk/2017/11/14/using-ab-testing-to-measurably-improve-common-user-journeys/ |
| 6 | How we're making it easier to access government forms online | Oliver Quinlan, GDS | maker account (qualitative) | 2024-01-12 | https://gds.blog.gov.uk/2024/01/12/how-were-making-it-easier-to-access-government-forms-online/ |
| 7 | Testing the conversion impact of 50+ global payment methods | Sen Zhuang, Parker Zhao, Stripe | measured (maker) | 2025-04-10 | https://stripe.com/blog/testing-the-conversion-impact-of-50-plus-global-payment-methods |
| 8 | Businesses using Stripe's newest checkout optimizations saw 10.5% more revenue | Stripe newsroom | measured (observational) / marketing | 2023-04-28 | https://stripe.com/newsroom/news/payments-revenue-uplift |
| 9 | Checkout screen best practices | Stripe | marketing | upd. 2025-07-03 | https://stripe.com/resources/more/checkout-screen-best-practices |
| 10 | Cart abandonment rate statistics | Baymard Institute | measured | data to 2025 | https://baymard.com/lists/cart-abandonment-rate |
| 11 | Usability testing of inline form validation | Edward Scott, Baymard | measured | 2024-01-09 | https://baymard.com/blog/inline-form-validation |
| 12 | Mobile forms: avoid inline labels | Jamie Holst, Baymard | measured | 2013-06-04 | https://baymard.com/blog/mobile-forms-avoid-inline-labels |
| 13 | The tenets of A/B testing from Duolingo's master growth hacker | First Round Review (Gina Gotthilf, Duolingo) | maker account, measured | 2017-07-17 | https://review.firstround.com/the-tenets-of-a-b-testing-from-duolingos-master-growth-hacker |
| 14 | Improving Duolingo, one experiment at a time | Lavanya Aprameya, Duolingo | maker account | 2020-01-10 | https://blog.duolingo.com/improving-duolingo-one-experiment-at-a-time |
| 15 | Improving the streak | Anton Yu, Duolingo | measured (maker) | 2020-11-19 | https://blog.duolingo.com/improving-the-streak |
| 16 | When gamification spoils your learning (L@S '22) | Hadi Mogavi et al. | critic (qualitative research) | 2022-03-30 | https://arxiv.org/abs/2203.16175 |
| 17 | Streak creep: when gamified engagement mechanics backfire | Zakir Jamal, The Decision Lab | critic opinion (secondary) | 2026-03-02 | https://thedecisionlab.com/insights/consumer-insights/streak-creep-the-perils-of-too-much-gamification |
| 18 | DLS (Airbnb Design Language System) | Karri Saarinen | maker account | undated | https://karrisaarinen.com/dls/ |
| 19 | Reputation offsets trust judgments based on social biases among Airbnb users | Abrahao, Parigi, Gupta, Cook (PNAS) | measured | 2017 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5603987 |
| 20 | Design an effective chart (WWDC22) | Apple | maker account | 2022 | https://developer.apple.com/videos/play/wwdc2022/110340/ |
| 21 | Design app experiences with charts (WWDC22) | Nicholas Felton, Apple | maker account | 2022 | https://developer.apple.com/videos/play/wwdc2022/110342/ |
| 22 | Exploring color in Google Maps | Google Design (Maps team oral history) | maker account | undated | https://design.google/library/exploring-color-google-maps |
| 23 | Google Maps redesign: sheets | Abner Li, 9to5Google | critic (press report) | 2025-01-21 | https://9to5google.com/2025/01/21/google-maps-redesign-sheets/ |
| 24 | Progressive disclosure | Jakob Nielsen, NN/g | critic opinion (expert, cites studies) | 2006-12-03 | https://www.nngroup.com/articles/progressive-disclosure/ |
| 25 | We've made our writing system available to all | Max White, Sam Branter, Monzo | maker account | 2025-02-19 | https://monzo.com/blog/weve-made-our-writing-system-available-to-all |
| 26 | Monzo writing principles | Monzo | maker account | 2018 | https://monzo.com/blog/2018/03/27/tone-of-voice/ |
| 27 | Gambling block and self-exclusion | Natalie Ledward, Monzo | maker account | 2018-06-19 | https://monzo.com/blog/2018/06/19/gambling-block-self-exclusion |
| 28 | The art and science behind Spotify Wrapped | Spotify newsroom | marketing | 2024-12-04 | https://newsroom.spotify.com/2024-12-04/the-art-and-science-behind-spotify-wrapped/ |
| 29 | Spotify users are disappointed by an underwhelming Wrapped | Sarah Perez, TechCrunch | critic (press report) | 2024-12-04 | https://techcrunch.com/2024/12/04/spotify-users-are-disappointed-by-an-underwhelming-wrapped-this-year |
| 30 | Desktop Improvements | Wikimedia Foundation | maker account | ongoing | https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements |
| 31 | Limiting content width | Wikimedia Foundation | maker account (cites studies) | ongoing | https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Limiting_content_width |
| 32 | Sticky header | Wikimedia Foundation | measured | 2022 | https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Sticky_Header |
| 33 | Table of contents | Wikimedia Foundation | maker account (prototype feedback) | 2021-22 | https://www.mediawiki.org/wiki/Reading/Web/Desktop_Improvements/Features/Table_of_contents |
| 34 | Requests for comment/Rollback of Vector 2022 | English Wikipedia community | critic opinion | 2023-01-19 to 03-16 | https://en.wikipedia.org/wiki/Wikipedia:Requests_for_comment/Rollback_of_Vector_2022 |
