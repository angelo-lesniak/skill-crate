# Game design, round 2: a method, and what agents get wrong

Question: what turns the game-design skill from a rule list into a method
an LLM agent can follow (process with decision points, craft per field),
and what do LLM agents get wrong by default when they make games? Round 1
([core and checks](core-and-checks.md): core practice and headless
checks) is not repeated. Researched November 2026.

Confidence: high = consistent across sources or read from shipped code;
medium = one strong source or a few practitioners; low = single
anecdote. Evidence: measured (benchmark, study, source code), reported
(practitioner account), opinion (essay). "Inference" marks my own reading.

## Findings, ranked

1. **Agents ship games that run but are hollow.** High, measured [1-3].
   GameXpert-Bench, 15 models: completeness 77.5 against richness 46.1,
   and player experience 61.5 is the lowest human rating. Of 43,081
   events, 5.3 % were in the code but broken at runtime: 56 % load or
   crash, 16 % wrong state transitions, 13.1 % unclear feedback, 11.9 %
   no visual response. UI overlap in 15.2 % of runs. Balance (66.1) and
   level design (66.4) were the weakest refinement dimensions [1].
   Spec2Game, 14 models, 3,330 Pygame projects: game elements 80.8, but
   rules and mechanisms 45.7, goal and termination 44.1. Dynamic
   feedback 32.1, "can the player tell what to do next" 40.7 [2]. Mage:
   compile rate is anti-correlated with mechanism fidelity [3].

2. **Looking at the running game is the lever with the biggest measured
   effect.** High for the measurement, medium for transfer [1][4][9][10].
   GameDevBench: visual feedback raised one model from 41.1 % to 52.0 %
   [4]. GameXpert: weak agents "couldn't runtime-playtest" and stopped
   early or regressed [1]. Both widely adopted prior-art skills are
   built around a play-screenshot-fix loop [9][10].

3. **Agents guess feel constants and do not check them.** High
   [1][20]. GameXpert repair track: one model "guesses but does not
   verify" and recovered 6 of 22 constants [1]. Shipped values are
   public and small. Celeste: 0.1 s coyote time, 0.2 s variable-jump
   window, gravity halved near the apex, 3-frame freeze when a dash
   starts [20][21]. A reference table replaces guessing.

4. **LLM ideas converge.** Medium [6][5][10]. 22 LLMs were less varied
   than 102 humans on all three creativity tasks (AUT 0.459 vs 0.699,
   d = 1.8). Asking for "very creative" raised variety only to 0.551
   [6]. That study measured verbal tasks; that game concepts converge
   too is inference, supported by CreativeGame's motivation (brittle
   one-shot games, mechanics treated as afterthoughts) [5]. The most
   popular game-agent repo makes the agent name the nearest real game
   and how this one differs [10].

5. **Onboarding and legibility are default failures.** Medium [7][2][1].
   Whittle: early versions were "cryptic", the model assumed the player
   knew what to do, defaulted to small fonts and "text-heavy 2D
   designs", and built before the design was settled [7]. Visual
   actionability is 40.7 [2]. Users of GameXpert's games reported win
   and lose screens with no sound, many actions sharing one sound, and
   UI covering the health bars [1].

6. **Fun arrives in a later pass, driven by simulation and critique.**
   Medium, reported [8][1]. Willison's Claude-built RTS was "barely a
   proof of concept" in v1 and still boring in v3. A "fun update" ran
   over 1,200 AI-vs-AI matches to rebalance. Two units went unused until
   the map design gave them a strategic reason [8]. GameXpert: the
   enemies in one game "often come from the same direction", so moving
   one way escaped them [1].

7. **Small-game process: toy first, timebox, kill fast, grow one core,
   cut scope.** Medium-high [13-18]. Experimental Gameplay Project:
   under 7 days per game, "build the toy first" (the core mechanic
   without goals), kill dead ends early, fake it [13]. Global Game Jam
   survey: 67 of 93 teams grew one simple core; 26 tried several
   prototypes first; 138 of 278 conceptualisation answers were
   scope-down [15]. 155 postmortems: design went wrong in 22 %, through
   over-ambition or concepts that confused players [16]. Derek Yu: if
   the response is tepid, finish fast and move on rather than prolong
   development [14]. Counterpoint: open-ended "finding the fun" is
   expensive; prototypes need a stated question [17].

8. **The narrative must be a verb the player performs.** Medium,
   opinion and reported [26-29]. In Brothers, one stick controls each
   brother. Later, the dead brother's input is the one that lets the
   other swim [29]. Florence turns relationship beats into variants of
   one puzzle mechanic [27]. Papers, Please builds its pressure from
   rule changes and choices with no clean win [28]. Environmental
   storytelling stages cause-and-effect scenes and must not contradict
   the game's systems [26].

9. **Cozy has a concrete veto list.** Medium, opinion [31][32].
   Coziness is "the fantasy of safety, abundance, and softness". It is
   negated by threat, mandatory maintenance, time pressure, manufactured
   scarcity, sudden loud stimuli, and notifications [31].

10. **Popular game skills are mostly noise, with three ideas worth
    taking.** Medium [9-12]. The largest are a generic game-design
    primer (Bartle types, flow diagram, GDD sections) [11] and a web
    engine tutorial [12]. Worth taking:
    - The state-as-text and time-step hooks, with screenshots as "the
      source of truth" [9].
    - PROCEED / PIVOT / KILL, where three pivots force a kill, and
      "pass" never means "it feels right" [10].
    - Genre defaults, each with a why and a "break it when" [10].

**Failure modes in a small browser game.** Each is observable with
Playwright, scripted input, and screenshots; evidence is cited, the rest
is inference. A blank canvas or console errors at boot [1]; no way from
start to play, end, and restart without a reload [1][10]; a play
screenshot that does not show the objective, or a wall of text during
play [2][7]; controls shown nowhere or only as text over play [7][9]; a
state change with no visible change or sound within 100 ms, silent win
and lose, distinct actions sharing one sound [1][2]; no coyote time or
jump buffer, constants inline [1]; arrow keys or space scrolling the
page, keys stuck after the window loses focus, input accepted before
start; movement that depends on the frame rate, no pause when the tab is
hidden; constant spawn rate or speed over a run [1]; holding one
direction surviving as long as varied play [1][8]; text under 14 px at
1080p, overlapping HUD [1][7][10]; emoji as sprites, entities alike in
greyscale [10]; a theme that lives only in text; five runs of one prompt
giving the same genre, mechanic, and palette [6]; a state that blocks
progress in a game without failure; audio blocked because it started
before a user gesture.

## What the skill took

- `SKILL.md` principles: agent-made games run but feel hollow; content
  does not fix that (finding 1).
- `SKILL.md` play loop: a scripted session, screenshots and the state
  log looked at after every build step, then fix (finding 2) [9].
- `SKILL.md` process: brief, question, toy, loop, slice, content,
  polish, each with an output and when to go back; a toy within one
  work session, three pivots kill the idea (finding 7) [10][13-17].
- `SKILL.md` brief and brainstorming: name the nearest existing game;
  three to five concepts from different perspectives, drop the alike
  (finding 4) [6][10].
- `SKILL.md` content step: go back when bots show a flat curve, a
  dominant choice, or one escape that beats every threat (finding 6).
- `SKILL.md` checks: boot, keyboard start and restart, frame-rate
  independence, pause when hidden, keys released on blur, no page
  scroll, controls shown in play, text size, no emoji sprites (the
  failure modes above).
- `references/game-feel.md`: shipped platformer constants, jump from
  apex height and time, hit-stop, trauma shake, sound variants and
  rising pitch, audio after the first gesture, readability (finding 3)
  [20-25][38-41].
- `references/story.md`: a feeling turned into numbers; a learned
  control changes meaning at a story beat (finding 8) [27][29].
- `references/calm.md`: the list of what never appears in a calm space
  (finding 9) [31][32].
- `references/levels-and-puzzles.md`: puzzles found in the rules, one
  idea at a time, a solver per puzzle; blockout, critical path, and
  wayfinding [19][33][35].
- `references/builders.md`: resources as chains from source to sink,
  sinks slightly above sources [36].
- `SKILL.md` polish: feedback layers that switch off one at a time
  [24].


## Rejected

- Bartle types, flow diagrams, reward-schedule tables, GDD templates
  [11]: general knowledge.
- Engine tutorials: game loop, collision, sprites [12]: general
  knowledge, and not design.
- A studio of 49 role agents with director gates [10]: orchestration,
  not game design; the verdict and checks are taken instead.
- Long exploratory prototyping [17]: small games use the toy timebox.
- A vertical slice as a funding artefact: kept only as "first five
  minutes at target quality".
- An LLM judge for fun: visual-score agreement with humans is only
  ρ = 0.56 [2]; round 1 already leaves fun to humans.
- Prompting "make it more fun" [8]: an anecdote; the simulation behind
  it is kept.
- Smash hitstop formulas and idle-game prestige math: genre-specific;
  one line each at most.
- Art-direction detail beyond silhouette and value [40][41]: general
  knowledge.
- Studies of AI-made recompiled ports and their criticism: not about
  design.
- Wanderstop (designed discomfort inside cozy) and Pittman's original
  slides: not read, only snippets or a secondary summary.

## Sources

| # | Title | Author/org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | GameXpert-Bench | K. Chen et al. | measured | 2026-08 | https://arxiv.org/html/2608.21833 |
| 2 | Spec2Game | Y. Cai et al. | measured | 2026-10 | https://arxiv.org/abs/2610.04253 |
| 3 | Mage: multi-axis evaluation of generated game scenes | H. X. Liu, K. Tatar | measured | 2026-05 | https://arxiv.org/abs/2605.07342 |
| 4 | GameDevBench | W. Chi et al. | measured | 2026-02 | https://arxiv.org/abs/2602.11103 |
| 5 | CreativeGame | H. Ma et al. | reported (system) | 2026-04 | https://arxiv.org/abs/2604.19926 |
| 6 | Large language models are homogeneously creative | E. Wenger, Y. Kenett (PNAS Nexus) | measured | 2026-03 | https://academic.oup.com/pnasnexus/article/5/3/pgag042/8529001 |
| 7 | How easy is it to vibe-code a game really? | J. Whittle | reported | 2026-07 | https://jonwhittle.substack.com/p/how-easy-is-it-to-vibe-code-a-game |
| 8 | Battle Drones, a vibe coded RTS | S. Willison | reported | 2026-10 | https://simonwillison.net/2026/Oct/20/battledrones/ |
| 9 | develop-web-game skill (removed 2026-04, commit 11c6438) | OpenAI, openai/skills (29k stars) | prior art | 2026-01 | https://github.com/openai/skills/tree/0ed635a/skills/.curated/develop-web-game |
| 10 | Claude-Code-Game-Studios: prototype skill, self-check, genre chipsets | Donchitos (40.9k stars, 1 contributor) | prior art | 2026-11 | https://github.com/Donchitos/Claude-Code-Game-Studios |
| 11 | game-design skill | sickn33/agentic-awesome-skills (50k stars) | prior art | 2026-02 | https://github.com/sickn33/agentic-awesome-skills |
| 12 | game-engine skill | GitHub, awesome-copilot (41.5k stars) | prior art | 2026 | https://github.com/github/awesome-copilot/tree/main/skills/game-engine |
| 13 | How to Prototype a Game in Under 7 Days | Gray, Gabler, Shodhan, Kucic | reported | 2005 | https://www.gamedeveloper.com/game-platforms/how-to-prototype-a-game-in-under-7-days |
| 14 | Spelunky designer: learn to finish games reliably | C. Kerr quoting D. Yu | reported | 2018 | https://gamedeveloper.com/design/-i-spelunky-i-designer-want-to-be-an-indie-then-learn-how-to-finish-games-reliably |
| 15 | Game Conceptualization and Development Processes in the GGJ | A. Zook, M. Riedl | measured (survey) | 2013 | https://faculty.cc.gatech.edu/~riedl/pubs/fdg-ggj13.pdf |
| 16 | What Went Right and What Went Wrong: 155 postmortems | Washburn et al. (ICSE) | measured | 2016 | https://thomas-zimmermann.com/publications/files/washburn-icse-2016.pdf |
| 17 | Prototyping is Often a Waste of Time | J. Margaris | opinion | 2025-01 | https://jmargaris.substack.com/p/prototyping-is-often-a-waste-of-time |
| 18 | Quick and Dirty Prototyping: A Success Story | L. Cruz (Boomzap) | reported | 2010 | https://www.gamedeveloper.com/design/quick-and-dirty-prototyping-a-success-story |
| 19 | The Level Design Book (blockout, pacing, wayfinding) | R. Yang et al. | reported | live | https://book.leveldesignbook.com/ |
| 20 | Celeste Player.cs | Maddy Makes Games | measured (code) | 2018 | https://github.com/NoelFB/Celeste/blob/master/Source/Player/Player.cs |
| 21 | Celeste & Forgiveness | M. Thorson | reported | 2020 | https://maddymakesgames.com/articles/celeste_and_forgiveness/ |
| 22 | Designing platformer player controls (summary of Pittman, GDC 2016) | traversingvirtual | reported (secondary) | 2024 | https://traversingvirtual.blogspot.com/2024/07/designing-platformer-player-controls.html |
| 23 | 2d_screen_shake example (Eiserloh's trauma method) | Bevy | measured (code) | 2025 | https://github.com/bevyengine/bevy/blob/main/examples/camera/2d_screen_shake.rs |
| 24 | juicy-breakout (Juice It or Lose It) | Jonasson, Purho | measured (code) | 2012 | https://github.com/grapefrukt/juicy-breakout |
| 25 | Hitlag | SmashWiki | reported (datamined) | live | https://www.ssbwiki.com/Hitlag |
| 26 | What Happened Here? Environmental Storytelling (slides) | H. Smith, M. Worch | opinion | 2010 | https://slidetodoc.com/level-design-workshop-what-happened-here-environmental-storytelling/ |
| 27 | Sam Crisp on Florence | ACMI | reported | n.d. | https://www.acmi.net.au/stories-and-ideas/sam-crisp-florence/ |
| 28 | Designing the bleak genius of Papers, Please | Game Developer / L. Pope | reported | 2013 | https://www.gamedeveloper.com/design/designing-the-bleak-genius-of-i-papers-please-i- |
| 29 | Game Narrative Review: Brothers | A. Antero (GDC GNR) | opinion | 2019 | https://media.gdcvault.com/gdc2019/GameNarrativeReview/AlbertoAntero-Paper.pdf |
| 30 | Ludonarrative dissonance (Hocking 2007, summary only) | Wikipedia | opinion | live | https://en.wikipedia.org/wiki/Ludonarrative_dissonance |
| 31 | Coziness in Games | Project Horseshoe (Short, Cook et al.) | opinion | 2017 | https://www.projecthorseshoe.com/reports/featured/ph17r3.htm |
| 32 | Crafting a tiny open world: A Short Hike | A. Robinson-Yu | reported | 2021 | https://blog.playstation.com/2021/08/05/crafting-a-tiny-open-world-a-look-behind-the-scenes-at-the-creation-of-a-short-hike/ |
| 33 | How to make a good puzzle | T. Hermans | opinion | 2018 | https://www.gamedeveloper.com/design/how-to-make-a-good-puzzle---an-explorable-explanation |
| 34 | A study into puzzle design | J. Bycer | opinion | 2018 | https://www.gamedeveloper.com/design/a-study-into-puzzle-design |
| 35 | Designing Baba Is You's rule-writing system | J. Harris, A. Teikari | reported | 2019 | https://www.gamedeveloper.com/design/designing-i-baba-is-you-i-s-delightfully-innovative-rule-writing-system |
| 36 | Value chains | D. Cook | reported | 2021 | https://lostgarden.com/2021/12/12/value-chains/ |
| 37 | The Math of Idle Games, Part I | A. Pecorella | measured (formulas) | 2016 | https://www.gamedeveloper.com/design/the-math-of-idle-games-part-i |
| 38 | The power of pitch shifting | G. Prosser | opinion | 2017 | https://www.gamedeveloper.com/audio/the-power-of-pitch-shifting |
| 39 | 10 tips: creation and integration of audio | T. Donovan | reported | 2012 | https://www.gamedeveloper.com/audio/10-tips-the-creation-and-integration-of-audio |
| 40 | Illustrative Rendering in Team Fortress 2 | Mitchell, Francke, Eng (Valve) | reported | 2007 | https://cdn.fastly.steamstatic.com/apps/valve/2007/NPAR07_IllustrativeRenderingInTeamFortress2.pdf |
| 41 | Clarity in League | Riot Games | reported | 2021 | https://www.leagueoflegends.com/en-gb/news/dev/clarity-in-league/ |

Sources 19-41 were read in a second pass and are cited from its notes;
20 (constants) and 31 were checked against the originals.
