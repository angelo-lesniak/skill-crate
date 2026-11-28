# Story and narrative design: what acclaimed games teach

Question: what made the stories of acclaimed games work, as practices a
coding agent (an LLM) can apply when it designs or builds a game? It
shaped the game-design skill's `references/story.md`, whose stance is:
mechanics carry the game; mechanics, story and art are one idea; story is
felt through play, not told; stress-free games are as valid as tense ones.

Researched November 2026. Only pages actually read are cited; GDC Vault
videos were not watched, so talks are known through write-ups that quote
the speaker.

- Confidence: **high** (several developer accounts agree), **medium** (one
  developer account, or a write-up of a talk), **low** (thin or indirect).
- Evidence: **dev** (developer account: interview, talk, blog), **measured**
  (a number the developer reports), **critic** (critic opinion).
- "Inference:" marks my reading, not a source's claim.

## Per game

### Baldur's Gate 3 (Larian) — high

- **The player is the main character; every path stays playable.** Smith:
  the player's story is "the canonical story" [1]. "n+1": assume the player
  kills every antagonist and protagonist; plot items need fallbacks (one
  item had about 24 ways to reach the player) [2].
- How: designers worked as "weird Dungeon Masters", anticipating what
  players try; almost every character can be killed [1]. An edge-case
  checklist for every quest: NPC killed or knocked out; items moved,
  stolen or destroyed; dialogue may fail to start; fights merge; reserve
  NPCs stand in for dead plot characters. An exploit got new companion
  dialogue instead of a block [3]. Ending permutations tracked in a
  spreadsheet "row after row" [1].
- **Companions mirror the protagonist's problem.** Each companion has
  "had something taken from them", echoing the parasite in the hero's
  head [4].

### Cyberpunk 2077 and The Witcher 3 (CD Projekt Red) — high (quests), low (Cyberpunk character writing)

- **Choices are dilemmas with visible, delayed consequences.** Sasko (GDC
  2023): ambiguous dilemmas, stakes set before the choice, choices both
  player and character would expect; "really delayed" consequences
  impress most; an untelegraphed consequence is "mostly not worth it" [5].
- **Emotion over spectacle; unrushed, humanlike moments.** Cool scenes
  without emotion have "no soul"; small gestures (Panam's leg over a knee)
  build bonds cheaply; cut repeated exposition; key information in
  focused moments, chatter while walking ("signal" vs "noise") [5].
- **Morally mixed characters who mirror the hero.** The Bloody Baron was
  built as a parallel to Geralt (two fathers who lost family) and shows
  both sides so the player hesitates; the quest gathers its region's
  problems (war, famine, missing people) [7]. Plot outline ~40 pages
  before any dialogue; a cursed woman's quest resolves by sharing a meal
  with her [8].
- **Many pitches, few kept.** Designers write 5-20 four-sentence pitches a
  day against genre and theme lists; 5-10 % acceptance; players' favourite
  quests often had the smallest budgets [6].

### Disco Elysium (ZA/UM) — high

- **Skills are characters.** Skill checks run constantly and the skills
  speak to the player "as if they're secondary characters" [9]; critics
  call it a party of companions in your head [11, critic].
- **Failure is content, never a lockout.** Kurvitz: never block part of the
  game after a mistake; failures should make the player "embarrassed,
  afraid, regretful" and are written as some of the best scenes [10].
- **Writing that does not feel like reading:** short, quick dialogue
  instead of expository chunks [9]; lore arrives as fragments, as in life
  [10].

### Outer Wilds (Mobius Digital) — high

- **Knowledge is the only progression.** No upgrades or collectibles;
  only memories survive the loop [12]. The time loop exists to make
  replay diegetic [14].
- How: an "emotional prototype" (roast a marshmallow while the sun
  explodes) set the tone before the systems [14]. Narrative structure
  rebuilt as a 2D text adventure to test it faster than in-engine [14].
  Familiarity before intrigue: a meteor-crash opening failed in playtests
  because players did not yet know the village [12]. Biggest hooks are
  physical events (thrown into space by a cyclone), not found text; almost
  every location pays off with knowledge [13]. Lore characters face the
  player's own situation [12].
- Fragility is theme: health and oxygen remind you that you are far from
  home; the ship is the safe house [14].

### What Remains of Edith Finch (Giant Sparrow) — high

- **Ask "what does it feel like to be…", prototype that, write story
  late** [15].
- How: Lewis chops fish with one hand while a daydream grows with the
  other; the goal-oriented task "divides the mind in half", so the
  player's own split attention is the character's state [16]. Short
  vignettes (20-30 min) so players remember everyone; reused locations
  and characters bind the stories [15]. Puzzles in the bedrooms were cut
  because the rooms already said enough; every main area was redone from
  scratch at least three times, as playtests kept proving the team wrong
  [16]. Avoided a manipulative last
  line [15]; mystery left unsolved on purpose [17].

### Journey (thatgamecompany) — high

- **Remove power to create the feeling.** No weapons, arms, names or chat,
  so strangers cooperate; "remove their power, and remove their tasks"
  [19]. Prototyping started from music [20].
- **Design the emotional curve, then build the land from it.** Three acts
  lined up with the Hero's Journey; landscape, colour and mood follow the
  arc. Playtesters wanted the game to end after the mountain, so the low
  was made lower: hundreds of animations make the character weak against
  wind; input slows and the light dims as the climb goes on; the summit
  opened for free movement. After the rework, 3 of 25 playtesters had
  tears at the end [18, measured].
- **Players follow feedback, so give it only to the intended act.**
  Shared dropped resources felt like theft; collision led players to push
  each other. Fix: unlimited resources with a small pocket; no collision,
  and standing close recharges both players [18].

### Undertale (Toby Fox) — high

- **The battle system is the moral.** Fox built the battle engine first;
  "Everything came from that" [22]; the story came after [21, 23]. Asked
  what it would mean if killing in RPGs had consequences [21].
- How: every monster should "feel like an individual" [24];
  pacifism costs more effort because "the 'good path' was sometimes the
  easiest one" [23]; EXP only from killing, so peace is harder [21].
  The world reacts without judging: spared bosses reappear, killing
  empties towns and changes music [21]. Encounters rarely repeat; every
  path should be fun [22].

### Papers, Please (Lucas Pope) — high

- **The job is the story.** Built from the inspector's mechanics up; the
  bureaucratic structure "fits naturally" with rules and regulations [25].
  The player is on the other side of common thriller events: you press
  DETAIN rather than tackle the terrorist [26].
- How: 2-3 scripted immigrants per day, the rest generated from the day's
  rules; scripted people get random faces and names but fixed dialogue
  [25]. Validation code generated thousands of immigrants; the hard
  part was ordering scripted beats, rule changes and arcs into "a
  sensible narrative" over 30 days, weeks of rearranging [25]. World
  written only when a mechanic or motive needed it [26]. Small arcs that
  resolve several ways, never plainly good or bad; Pope credits technical
  simplicity for keeping these nuances cheap [25].

### Hades (Supergiant) — high

- **Failure advances the story.** Premise chosen so the character
  remembers death as the player does; bosses keep a tally [27]. Goal: "take
  the sting of failure" out; the narrative "exists in service of that
  goal" [28].
- How: event lines chosen by the run's state (e.g. low health), weighted
  [29]. ~21,000 voice lines so characters do not repeat soon [30,
  measured]; subplots track arbitrary orders and players who ignore a
  character for a hundred runs [30]. God Mode adds 20 % damage resistance
  plus 2 % per death so stuck players can still see the story [28];
  avoid difficulty walls for story-engaged players [27].
- "Dumb stuff": many unnecessary details, since nobody knows which one a
  player will love [27].

### The Last of Us (Naughty Dog) — high

- **Mechanics carry the characters' emotion.** "A lack of supplies";
  Joel moves like a middle-aged man, not a soldier [32]. Everything,
  story, play, music and art, serves the relationship; "can we make the
  player feel that?" [33].
- How: Ellie must never be resented, so enemies do not notice her when
  she runs ahead; she occasionally throws a bottle or gives a health pack
  ("not an ammo dispenser"); some lines play only when Joel is within a
  metre [31]. Story integrated into the pipeline early, not stitched
  onto set pieces [33]. Part II: unmissable "focal points" plus optional
  beats for lingering players; scenes acted out by the team to test
  rhythm [34].

### Red Dead Redemption 2 (Rockstar) — medium (one long interview)

- **Mandatory content is the character's job; growth is optional.**
  Missions that are Arthur's role stayed mandatory; any mission offering
  growth or reflection became optional so players do not feel "I didn't
  want my Arthur to do that" [35].
- How: at least one or two activities with every gang member, so their
  fates matter; parties that are not missions show the gang caring for
  each other; deep nested options pay off much later; early chapters
  deliberately open, "things have to pause sometimes" [35].

### Unpacking (Witch Beam), added: acclaimed, stress-free — high

- **Objects are the only narrator.** No characters, almost no text; ~1,000
  items; "No item? No trait!" [36]. Seven life stages, each adding a rule
  that is also a metaphor (fixed items = shared housing, a partner's
  home with no room for your diploma = a failing relationship) [36].
- How: one polished core mechanic; subtractive design ("If it tags along
  just because: it's baggage"); no scores or fail states [37]. Branching
  rejected because it brings fear of missing out and a "right" choice,
  against the calm goal [36].

## Recurring principles

Ranked by number of games, then strength of evidence (all developer
accounts unless marked). CD Projekt Red's two games count once, since one
talk covers both. Each is a rule the agent can follow, with what it
produces or checks.

1. **The core verb carries the meaning** (9: Papers Please, Undertale,
   Edith Finch, Journey, Last of Us, Unpacking, Outer Wilds, Hades,
   CDPR). Rule: every story beat names the player action that makes it
   felt; a beat carried only by text is rewritten or cut. Produce a
   table *beat → verb → what the player feels*. For strain, constrain
   the body: slower movement, input that slows as
   effort accumulates, obstacles that behave as they would there
   (Journey's mountain, Joel's movement). Feedback goes only to the act
   the theme wants; unwanted acts get none (Journey).
2. **Prototype the feeling before the story** (6: Outer Wilds, Edith
   Finch, Journey, Undertale, Papers Please, Unpacking). Rule: build one
   "emotional prototype" of the key moment with placeholder art before
   writing plot; write world and backstory only as mechanics need them.
3. **Show through the world, not exposition** (6: Outer Wilds, Last of
   Us, Unpacking, Edith Finch, CDPR, Disco Elysium). Rule: every
   character trait and fact has an in-world carrier (object, behaviour,
   event); produce *trait → carrier*; physical events teach more than
   found text; cut any line that repeats information.
4. **The world remembers, visibly, later** (5: BG3, CDPR, Undertale,
   Hades, RDR2). Rule: a table *choice → later scene(s) where it shows*;
   every major choice has at least one visible echo, some placed far
   later; no echo the player cannot notice. Dialogue does not repeat
   before the player has heard the pool (track seen lines).
5. **Ambiguity without judgment; the good path is not the easy one** (5:
   CDPR, Papers Please, Undertale, Edith Finch, Unpacking). Rule:
   dilemmas where every option costs something; no morality meter or
   narrator verdict; the world reacts, the player judges. In a calm game,
   drop branching instead (Unpacking).
6. **Shape the emotional curve with rests** (5: Journey, CDPR, RDR2,
   Edith Finch, Last of Us; Journey measured). Rule: plot intended
   intensity per section; the lowest low precedes release; place
   unrushed humanlike scenes; mark unmissable focal points so rushing
   players still get the story; prefer short self-contained vignettes.
7. **Generate many, keep few; subtract** (5: CDPR, Journey, Unpacking,
   Edith Finch, RDR2). Rule: write 10-20 four-sentence quest or vignette
   pitches, keep the best 10 %; for each feature ask "does the core need
   it?"; cut puzzles or systems where the space already speaks.
8. **Every path stays completable and failure tells story** (4: BG3,
   Disco Elysium, Hades, Undertale). Rule: scripted tests that kill or
   ignore each plot character and destroy or steal each plot item, then
   reach the end; each failure branch has its own written reaction, never
   just a retry; an optional assist (Hades) keeps stuck players in the
   story. A calm game without failure needs only the reachability test.
9. **Companions earn the bond through play** (4: Last of Us, RDR2,
   Journey, Hades). Rule: a companion never costs the player (no blown
   stealth, no escort failure) and gives small help; every character gets
   one or two interactions before their story event; relationships move
   through repeated short conversations.
10. **Test the narrative structure outside the game** (4: Outer Wilds,
    Papers Please, BG3, Hades). Rule: model story state as data (flags,
    beats, choices) and run it as text or a graph; generate thousands of
    procedural cases; enumerate ending permutations. Inference: this is
    the part an agent does better than a small human team.
11. **Side characters mirror the protagonist's problem** (3: BG3, CDPR,
    Outer Wilds). Rule: for each companion or quest giver, one line
    stating how they echo the hero's situation; reject those who echo
    nothing.

Agent limit: emotional effect is measured by people (Journey's 3 of 25,
Edith Finch's "we're so wrong" after playtests [16, 18]). The agent
reports what needs a human playtest.

## What does not transfer, and the scaled-down version

| Big-game practice | Scaled down for a small agent-built game |
|---|---|
| Voice acting and cinematics (21k lines [30]; 450k words [7]; mocap [4]) | Text, sound cues and animation; Pope credits simplicity for nuance [25]; gesture via pose or timing, not cutscenes [5] |
| Reactivity across 100 hours, tracked by "a small army" [1] | Few choices, each echoed twice or more; state as flags with a test per echo |
| 105 missions, open world [35] | Vignettes of minutes (Edith Finch), one reused location, a 20-minute loop (Outer Wilds) |
| Hand-written crowds | 2-3 scripted beats per day over a generated population (Papers Please) [26] |
| Years of iteration and large playtests [18] | Text-adventure model of the plot [14] and scripted bot runs; human playtest for feeling |
| Mature themes handled by specialists (abuse, grief [7]) | State the theme in the concept; ask the user before heavy subjects |
| n+1 for dozens of killable NPCs [2] | Fewer killable NPCs, or none; every plot item has one fallback carrier |

## What the skill took

All in `references/story.md` unless named:

- A table of beat, player action, and feeling; a beat carried only by
  text is rewritten or cut (principle 1).
- A feeling turned into numbers (strain and calm); feedback only for
  the acts the theme wants (principle 1).
- Prototype the key emotional moment before plot; world and backstory
  only as mechanics need them (principle 2).
- Every trait and fact has a carrier in the world; physical events over
  found text; cut repeated lines (principle 3).
- A table of choices and the later scenes that echo them; dialogue does
  not repeat before its pool is used up (principle 4).
- Dilemmas where every option costs; no morality meter; a calm game may
  drop branching (principle 5).
- Intensity plotted per section, rests after peaks, focal points for
  players who rush, short vignettes (principle 6).
- Many four-sentence pitches, the best tenth kept (principle 7).
- Scripted runs that kill each plot character and destroy each plot
  item; failure branches with their own reaction; an optional assist
  (principle 8).
- A companion never costs the player and earns the bond in short
  repeated scenes (principle 9).
- Story state as data, run as text or a graph (principle 10).
- Each side character echoes the protagonist's problem (principle 11).
- Ask the user before heavy subjects; `SKILL.md` Done: emotional
  effect needs a human playtest (agent limit).

## Sources

| # | Title | Author / org | Evidence | Date | URL |
|---|---|---|---|---|---|
| 1 | Larian gave Baldur's Gate 3 its acclaimed reactivity by approaching it as 'weird Dungeon Masters' | Jody Macgregor, PC Gamer | dev | 2024-06-23 | https://www.pcgamer.com/games/rpg/larian-gave-baldurs-gate-3-its-acclaimed-reactivity-by-approaching-it-as-weird-dungeon-masters/ |
| 2 | Baldur's Gate 3 has at least 24 ways Shadowheart can hurl the main MacGuffin at you | Joshua Wolens, PC Gamer | dev | 2024-03-27 | https://www.pcgamer.com/games/baldurs-gate/baldurs-gate-3-has-at-least-24-ways-shadowheart-can-hurl-the-main-macguffin-at-you-as-part-of-larians-new-vegas-style-n1-system-for-plot-oblivious-players-it-might-be-even-more/ |
| 3 | Baldur's Gate 3 programmer says it's Larian's philosophy to fuel and reward player creativity | Lincoln Carpenter, PC Gamer | dev | 2024-07-23 | https://www.pcgamer.com/games/rpg/baldurs-gate-3-programmer-says-its-larians-philosophy-to-fuel-and-reward-player-creativity-they-found-a-way-to-exploit-the-game-let-them-have-it-its-awesome/ |
| 4 | The making of Baldur's Gate 3 | Jeremy Peel, GamesRadar+ (Edge) | dev | 2025-01-02 | https://www.gamesradar.com/games/rpg/the-making-of-baldurs-gate-3-we-really-wanted-to-make-it-so-that-even-if-you-dont-know-d-and-d-or-baldurs-gate-you-would-still-have-exciting-choices-as-a-player/ |
| 5 | 10 key takeaways from the quest design of Cyberpunk 2077 and The Witcher 3 | Holly Green, Game Developer | dev (GDC 2023) | 2023-03-22 | https://www.gamedeveloper.com/marketing/10-key-takeaways-from-the-quest-design-of-cyberpunk-2077-and-the-witcher-3 |
| 6 | How are CD Projekt's side quests so good? | Jonathan Bolding, PC Gamer | dev | 2024-03-24 | https://www.pcgamer.com/games/rpg/how-are-cd-projekts-side-quests-so-good-cyberpunk-quest-designer-says-they-reject-over-90-of-their-pitches/ |
| 7 | How The Witcher 3's best quest was made | Andy Kelly, PC Gamer | dev | 2015, reposted 2020-05-19 | https://www.pcgamer.com/how-the-witcher-3s-best-quest-was-made/ |
| 8 | The first script for The Witcher 3's best quest was 40 pages long | Dustin Bailey, GamesRadar+ | dev | 2025-02-13 | https://www.gamesradar.com/games/the-witcher/the-first-script-for-the-witcher-3s-best-quest-was-40-pages-long-before-a-single-line-of-dialog-was-even-added/ |
| 9 | The making of Disco Elysium | Alex Wiltshire, GamesRadar+ (Edge) | dev | 2020-01-09 | https://www.gamesradar.com/the-making-of-disco-elysium-how-zaum-created-one-of-the-most-original-rpgs-of-the-decade/ |
| 10 | Choose Your Own Misadventure, Part 2 (Canard PC interview, translated) | Izual / ZA/UM devblog | dev | 2019-07-23 | https://discoelysium.com/devblog/2019/07/23/choose-your-own-misadventure-part-2 |
| 11 | Disco Elysium puts a full party of NPC companions in your head | Jody Macgregor, PC Gamer | critic | 2019-10-21 | https://www.pcgamer.com/disco-elysium-puts-a-full-party-of-npc-companions-in-your-head/ |
| 12 | Live, die, repeat: How Outer Wilds piques curiosity | Kris Graft, Game Developer | dev (GDC 2019) | 2019-06-18 | https://www.gamedeveloper.com/design/live-die-repeat-how-i-outer-wilds-i-piques-curiosity-in-an-ambivalent-solar-system |
| 13 | Explaining the value of show-don't-tell storytelling in Outer Wilds | Chris Kerr, Game Developer | dev (GDC 2021) | 2021-07-19 | https://www.gamedeveloper.com/business/explaining-the-value-of-show-don-t-tell-storytelling-in-i-outer-wilds-i- |
| 14 | Road to the IGF: Alex Beachum's Outer Wilds | Phill Cameron, Game Developer | dev | 2015-01-27 | https://www.gamedeveloper.com/design/road-to-the-igf-alex-beachum-s-i-outer-wilds-i- |
| 15 | The making of What Remains of Edith Finch | Chris Schilling, PC Gamer (Edge) | dev | 2018-06-02 | https://www.pcgamer.com/the-making-of-what-remains-of-edith-finch/ |
| 16 | What's the Story with What Remains of Edith Finch? | PlayStation Blog | dev | 2017-03-29 | https://blog.playstation.com/?p=189932 |
| 17 | Why What Remains of Edith Finch doesn't give players all the answers | Bryant Francis, Game Developer | dev | 2017-05-04 | https://www.gamedeveloper.com/design/why-i-what-remains-of-edith-finch-i-doesn-t-give-players-all-the-answers |
| 18 | Designing Journey (GDC 2013 talk write-up) | Adventure Gamers | dev, measured | 2013-04-05 | https://adventuregamers.com/article/designing_journey |
| 19 | A personal Journey: Jenova Chen's goals for games | Game Developer | dev | 2012-05-18 | https://www.gamedeveloper.com/design/a-personal-journey-jenova-chen-s-goals-for-games |
| 20 | Video: Designing a new emotional experience in Journey | Game Developer | dev | 2013-05-03 | https://www.gamedeveloper.com/audio/video-designing-a-new-emotional-experience-in-i-journey-i- |
| 21 | How Undertale makes you think hard before killing monsters | Joel Couture, Game Developer | dev, critic | 2015-10-27 | https://www.gamedeveloper.com/design/how-i-undertale-i-makes-you-think-hard-before-killing-monsters |
| 22 | Game Design Deep Dive: Undertale's action-based RPG battles | Toby Fox, Game Developer | dev | 2015-10-30 | https://www.gamedeveloper.com/design/game-design-deep-dive-i-undertale-i-s-action-based-rpg-battles |
| 23 | The making of Undertale | Chris Schilling, PC Gamer (Edge) | dev | 2018-05-05 | https://www.pcgamer.com/the-making-of-undertale/ |
| 24 | Undertale dev: "Every monster should feel like an individual" | The Escapist | dev | 2013-06-25 | https://www.escapistmagazine.com/v2/undertale-dev-every-monster-should-feel-like-an-individual/ |
| 25 | Designing the bleak genius of Papers, Please | Leigh Alexander, Game Developer | dev | 2013-09-03 | https://www.gamedeveloper.com/design/designing-the-bleak-genius-of-i-papers-please-i- |
| 26 | Road to the IGF: Lucas Pope's Papers, Please | Leigh Alexander, Game Developer | dev | 2014-02-04 | https://www.gamedeveloper.com/design/road-to-the-igf-lucas-pope-s-i-papers-please-i- |
| 27 | Roguelikes and narrative design with Hades creative director Greg Kasavin (GDC Podcast 16) | Game Developer | dev | 2021-01-28 | https://www.gamedeveloper.com/design/roguelikes-and-narrative-design-with-i-hades-i-creative-director-greg-kasavin |
| 28 | Hades devs reveal how God Mode solves the worst thing about the genre | Inverse | dev, measured | 2021-08-11 | https://www.inverse.com/gaming/hades-god-mode-interview |
| 29 | How Supergiant weaves narrative rewards into Hades' cycle of perpetual death | Alissa McAloon, Game Developer | dev | 2020-02-13 | https://www.gamedeveloper.com/design/how-supergiant-weaves-narrative-rewards-into-i-hades-i-cycle-of-perpetual-death |
| 30 | Supergiant's Hades contains more words than the Iliad and Odyssey combined | Cultured Vultures | dev, measured | 2020-10-05 | https://culturedvultures.com/?p=142587 |
| 31 | How Ellie's pathfinding made you love her (GDC 2014 talk) | Killscreen | dev | 2014-03-21 | https://www.killscreen.com/how-ellies-pathfinding-made-you-love-her/ |
| 32 | The Last of Us interview, part two | Dean Takahashi, GamesBeat | dev | 2013-08-06 | https://gamesbeat.com/the-last-of-us-interview-part-two/ |
| 33 | Interview: Neil Druckmann on 'shooting for the insane' | MCV/Develop | dev | 2014-08-11 | https://www.mcvuk.com/business-news/media-pr/interview-neil-druckmann-on-shooting-for-the-insane-with-the-last-of-us/ |
| 34 | How improv acting and classic Asian storytelling influenced The Last of Us Part 2 | Joseph Knoop, Game Developer | dev (GDC 2022) | 2022-03-22 | https://www.gamedeveloper.com/gdc2022/how-improv-acting-and-classic-asian-storytelling-influenced-the-last-of-us-part-2 |
| 35 | Red Dead Redemption 2: A deep dive into Rockstar's game design (pp. 2-3) | Dean Takahashi, GamesBeat | dev | 2018-12-05 | https://gamesbeat.com/red-dead-redemption-a-deep-dive-into-rockstars-game-design/2 |
| 36 | How the developers of Unpacking told a story with 1,000 items | Holly Green, Game Developer | dev (GDC 2022) | 2022-03-22 | https://www.gamedeveloper.com/gdc2022/gdc-2022-unpacking-a-narrative-through-1-000-household-items |
| 37 | Unpacking the design pillars of a chill puzzle game | Danielle Riendeau, Game Developer | dev (GDC 2023) | 2023-04-21 | https://www.gamedeveloper.com/design/unpacking-the-design-pillars-of-a-chill-puzzle-game |
