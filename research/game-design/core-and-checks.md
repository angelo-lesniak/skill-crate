# Game design: what is core, and what an agent can check

Which game-design practices are core, and which can agents without
human eyes or hands verify through headless runs, scripted input, bots,
logs and screenshots? Researched November 2026.

Confidence: high = shipped practice or standard, consistent across
sources; medium = small studies or veteran practice; low = no strong
single source. Evidence: measured (study), reported (practitioner
account), opinion (essay, theory).

## Findings, ranked

1. **A testable game first: headless, seeded, scriptable, state
   readable** [1-4]. High; reported (shipped AAA practice) and measured
   (papers). Rare tested Sea of Thieves gameplay automatically from
   the start; Mojang adapted the method. LLM playtesting papers name a
   missing state interface as the main blocker [3][4].

2. **Feel: response within a frame, forgiveness windows, feedback per
   action** [5-10]. Medium. Forgiveness (coyote time, jump buffering,
   corner correction) is reported practice [6]. Juice is opinion [7];
   measured effects are nuanced: juicy feedback motivates through clear
   action-outcome links, not amplification alone (controlled 2x2 study
   [8]; thesis [9]). Latency harm is measured, genre-specific [10].

3. **Teach through play** [11-14]. Medium; veteran theory, skill
   chains used in academic work. Fun is learning patterns [11];
   mechanics build on earlier ones, a broken one blocks the rest [12];
   onboarding is core UX [13]; introduce safely, develop, twist [14].

4. **Difficulty and pacing via bots of several strengths** [15-18].
   Medium; measured, small studies. Flow: challenge tracks skill
   (opinion [15]). LLM agents play below human level, but their results
   correlate with human-rated difficulty (two games [16]): use for
   ranking. MCTS personas matched 38 humans' styles [17]. Strong agents
   play unlike humans [18].

5. **Balance by simulation** [19-23]. Medium-high. A game is balanced
   when many options are viable at expert level (opinion [19]).
   AlphaZero self-play assessed nine chess variants before humans played
   (measured [20]). Economies are loops of sources and drains [21].
   Agents flag balance drift [22], find exploits [23].

6. **Readability: windup before every threat, one cue one outcome,
   shape over colour** [24][25]. Medium; practitioner articles agree
   with each other and with accessibility guidelines.

7. **Accessibility baseline** [25][26]. High; industry guidelines. GAG
   basic tier fits nearly every game (remapping, subtitles, no
   colour-only information); tiers prioritise, not audit. XAG gives
   numbers (console text ≥ 26 px at 1080p).

8. **Rewards confirm mastery and choice; no dark patterns** [27-30].
   Medium. Competence, autonomy, relatedness predict enjoyment
   (measured [27]); most games research applies the theory loosely
   [28]. Dark patterns: grinding, appointments, pay to skip [29];
   framing criticised [30], catalogue still the reference.

9. **Stop points within session length** [12]. Low; no strong single
   source. Player can stop without loss at the end of a session-sized
   loop; save/load restores the same state.

10. **Agents cannot judge fun, feel, tone** [3][4][16][18]. High: the
    papers measure completion, difficulty, coverage, balance, bugs.
    LLM agents are weak at spatial, real-time play; RL agents find
    exploits without saying why. GDC 2026 vendor tools are
    announcements, not evidence [31].

11. **Research venues**, ranked: GDC Vault (sponsored sessions are
    marketing), Game Developer postmortems, canonical books, academic
    venues (check sample size), gamedev.stackexchange for
    implementation, player reviews. Medium (judgement).

## What the skill took

- `SKILL.md` play loop: headless, fixed seed, scripted input, state as
  text, same seed and input give the same state [1-4].
- `references/game-feel.md`: feel in named constants with tests;
  response within a frame; `SKILL.md` checks: a visible change and a
  sound for every state change [5][6][8].
- `references/levels-and-puzzles.md`: a table of ideas per level, at
  most one new idea per level, introduce before twist [12][14].
- `references/levels-and-puzzles.md`: bots of rising skill per level,
  intensity alternating with rests; `SKILL.md` checks: the weakest bot
  finishes the first level [15-18].
- `SKILL.md` checks and `references/calm.md`: no state blocks progress
  in a game without failure [15].
- `references/systems.md` and `references/builders.md`: simulated
  options and economies, no dominant choice, no runaway resource
  [19-23].
- `references/game-feel.md`: a windup per threat, one cue one outcome;
  `SKILL.md` checks: distinct in greyscale and under colour-blindness
  filters [24][25].
- `SKILL.md` checks: GAG basic tier (remapping, hold toggles,
  subtitles, scalable text) [25].
- `SKILL.md` checks: rewards follow acts, nothing lost by not playing,
  no paid random rewards [27][29].
- `SKILL.md` process, brief: session length and stop point [12].
- `SKILL.md` Done: list what needs a human playtest; the slice step
  asks the user for one (finding 10).
- `SKILL.md` process: research venues (finding 11).

## What was rejected

- MDA by name [32]: logic already used; adds words, not checks.
- Player-type taxonomies: the brief covers fit.
- PENS, questionnaires: need humans.
- Game refinement theory [33]: narrow to outcome-uncertainty games, low
  adoption.
- Juice recipes, frame counts, latency numbers: genre-specific;
  rule is "name the constant, test it". Round 2 added shipped starting
  values ([method and failures](method-and-failures.md)).
- Kishotenketsu as level structure: one approach; skill chain covers
  the checkable part. Round 2 took its four roles as a level table
  ([mechanics and levels](mechanics-and-levels.md)).
- Dynamic difficulty adjustment: contested [15]; left to the brief.
- XAG numbers and higher GAG tiers: link, do not copy.
- LLM newcomer probe: LLM agents weak at real-time play; lower bound
  only.
- Monetisation metrics: outside core design.
- Narrative technique: covered by the verb-theme rule in round 1;
  round 2 researched it ([story](story.md)).
- Schell's 100+ lenses: too many for agents.

## Sources

| # | Title | Author or organisation | Evidence type | Date | URL |
|---|---|---|---|---|---|
| 1 | Automated Testing of Gameplay Features in Sea of Thieves | Robert Masella (Rare) | GDC talk, shipped practice | 2019 | https://gdcvault.com/play/1026366/Automated-Testing-of-Gameplay-Features |
| 2 | Adapting Sea of Thieves testing to Minecraft | Henry Golding (Mojang) | GDC talk, shipped practice | n/a | https://gdcvault.com/play/1027345/Lessons-Learned-in-Adapting-the |
| 3 | Towards LLM-Based Automatic Playtest (Lap) | Zhao, Tang | Peer-reviewed short paper, one case | 2025 | https://arxiv.org/abs/2507.09490 |
| 4 | Leveraging LLM Agents for Automated Video Game Testing (TITAN) | Wang et al. | Preprint, self-reported deployment | 2025 | https://arxiv.org/abs/2509.22170 |
| 5 | Game Feel | Steve Swink | Book | 2008 | n/a (Morgan Kaufmann) |
| 6 | Celeste & Forgiveness | Maddy Thorson | Practitioner essay | n/a | https://maddymakesgames.com/articles/celeste_and_forgiveness/ |
| 7 | The Art of Screenshake (coverage) | Jan Willem Nijman (Vlambeer) | Talk | 2013 | https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games |
| 8 | How does juicy game feedback motivate? | Kao et al. | Peer-reviewed, controlled (CHI) | 2024 | https://spiral.imperial.ac.uk/entities/publication/253c32f5-d124-4a23-88b5-9aaaf114608d |
| 9 | Juicy Game Design | Hicks | Thesis | 2013 | https://core.ac.uk/download/492524999.pdf |
| 10 | Latency and Player Actions in Online Games | Claypool, Claypool | Peer-reviewed, measured (CACM) | 2006 | https://web.cs.wpi.edu/~claypool/projects/lag |
| 11 | A Theory of Fun for Game Design | Raph Koster | Book | 2004, 2013 | https://www.raphkoster.com/ |
| 12 | The Chemistry of Game Design; Loops and Arcs | Daniel Cook | Practitioner essays | 2007, 2012 | https://www.gamedeveloper.com/pc/feature-the-chemistry-of-game-design- |
| 13 | The Gamer's Brain | Celia Hodent | Book | 2017, 2nd ed. | https://www.routledge.com/The-Gamers-Brain-How-Neuroscience-and-UX-Can-Impact-Video-Game-Design/Hodent/p/book/9780367638184 |
| 14 | Captain Toad and Nintendo game design | Game Developer | Journalism on interviews | n/a | https://gamedeveloper.com/design/captain-toad-and-the-core-of-nintendo-game-design |
| 15 | Flow in Games | Jenova Chen | MFA thesis | 2006 | https://jenovachen.info/abstract |
| 16 | LLMs May Not Be Human-Level Players, But They Can Be Testers | Xiao, Yang | Measured, two games | 2024 | https://arxiv.org/abs/2410.02829 |
| 17 | Automated Playtesting with Procedural Personas through MCTS | Holmgård et al. | Peer-reviewed (IEEE ToG) | 2019 | https://arxiv.org/abs/1802.06881 |
| 18 | Winning Isn't Everything | Zhao et al. (EA) | Peer-reviewed (IEEE ToG) | 2020 | https://arxiv.org/abs/1903.10545 |
| 19 | Balancing Multiplayer Games | David Sirlin | Practitioner essay | n/a | https://www.sirlin.net/articles/balancing-multiplayer-games-part-1-definitions |
| 20 | Assessing Game Balance with AlphaZero | Tomašev et al. (DeepMind) | Measured | 2020 | https://arxiv.org/abs/2009.04374 |
| 21 | Game Mechanics: Advanced Game Design; AIIDE paper | Adams, Dormans | Book, paper | 2012 | https://ojs.aaai.org/index.php/AIIDE/article/view/12477 |
| 22 | Assessing Video Game Balance using Autonomous Agents | Politowski, Petrillo | Preprint | 2023 | https://arxiv.org/abs/2304.08699 |
| 23 | Augmenting Automated Game Testing with Deep RL | Bergdahl et al. (EA SEED) | Peer-reviewed (CoG) | 2020 | https://arxiv.org/abs/2103.15819 |
| 24 | Enemy Attacks and Telegraphing | Game Developer community blogs | Practitioner | n/a | https://gamedeveloper.com/design/enemy-attacks-and-telegraphing |
| 25 | Game Accessibility Guidelines | GAG contributors | Industry guidelines | 2012, living | https://gameaccessibilityguidelines.com/ |
| 26 | Xbox Accessibility Guidelines (XAG 101) | Microsoft | Platform guidelines | 2026-11-13 | https://learn.microsoft.com/en-us/gaming/accessibility/guidelines |
| 27 | The Motivational Pull of Video Games | Ryan, Rigby, Przybylski | Peer-reviewed, four studies | 2006 | https://www.doi.org/10.1007/S11031-006-9051-8 |
| 28 | SDT and HCI Games Research | Tyack, Mekler | Review of 259 papers (TOCHI) | 2024 | https://arxiv.org/abs/2405.12639 |
| 29 | Dark Patterns in the Design of Games | Zagal, Björk, Lewis | Peer-reviewed (FDG) | 2013 | https://research.chalmers.se/en/publication/177148 |
| 30 | Against "Dark Game Design Patterns" | Deterding, Stenros, Montola | Peer-reviewed (DiGRA) | 2020 | https://eprints.whiterose.ac.uk/156460/1/DiGRA_2020_paper_189.pdf |
| 31 | AI-Augmented PlayTesting (GDC 2026 session) | Softtek | Vendor announcement | 2026 | https://schedule.gdconf.com/session/ai-augmented-playtesting-test-smarter-scale-faster-presented-by-softtek/917973 |
| 32 | MDA: A Formal Approach to Game Design | Hunicke, LeBlanc, Zubek | Paper | 2004 | https://users.cs.northwestern.edu/~hunicke/MDA.pdf |
| 33 | Game refinement theory | Iida et al. | Papers, small group | n/a | https://dspace.jaist.ac.jp/dspace/bitstream/10119/19064/2/paper.pdf |
