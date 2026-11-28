# Platformer games

Question: what do acclaimed platformer games teach a coding agent that
designs or builds one? Platformer here means a character who runs and
jumps through authored or generated space under gravity: precision
platformers, side-scrolling adventures, momentum platformers, action
platformers, metroidvanias, and the 3D games whose lessons carry over to
2D. It shaped the skill's
[`references/platformer.md`](../../skills/game-design/references/platformer.md)
(no game names there) and goes past `game-feel.md`
(a shipped precision-platformer movement table, forgiveness windows,
impact, readability), `levels-and-puzzles.md` (the
introduce/develop/twist/conclude arc, gates and keys, wayfinding,
solvers), `arcade.md` (runs, deaths, restart) and `systems.md` into the
genre's own decisions: the jump arc and how it is shaped, reach and gap
metrics, the camera, collision, checkpoints and death cost, optional
challenge over a gentle critical path, abilities as keys, assist, and
generated platforming. Researched November 2026 (sources read
2026-11-25).

Confidence: **high** = developer account plus code or a second source;
**medium** = one developer account or code alone; **low** = secondary or
inferred. Evidence: **dev** = developer account (talk, interview,
postmortem, design blog, store text written by the developer);
**meas** = measured (disassembly, shipped source, TAS documentation,
platform statistics); **critic** = critic, journalist, encyclopedia, fan
wiki or forum; **paper** = peer-reviewed research or a preprint;
**guide** = a published accessibility guideline. Inference is marked
*(inference)*. Numbers computed here from read constants are marked
*(computed)*; per-frame values are converted at 60 frames per second
unless stated.

Already known from sibling pages and not repeated: Celeste's feel
constants, the "Celeste & Forgiveness" essay and Assist Mode's wording
([mechanics-and-levels](mechanics-and-levels.md) sources 10 to 13,
[method-and-failures](method-and-failures.md) sources 20 and 21); World 1-1 as the
tutorial, Hayashida's kishōtenketsu for 3D Land, Hollow Knight's
intuition-led map and light gating
([mechanics-and-levels](mechanics-and-levels.md) sources 6 to 9, 26
and 27);
Super Meat Boy's no-lives, short-level, replay-all-deaths restart design
and Isaksen's survival analysis of Flappy Bird
([arcade](arcade.md) sources 93, 94, 120 and 121); agent-made games that run but
are hollow ([method-and-failures](method-and-failures.md) finding 1).

Nintendo's Iwata Asks pages were read on the nintendo.com/en-gb mirror
(the iwataasks.nintendo.com host failed TLS). The Sonic Physics Guide
refused automated reads; Sonic values come from the community
disassembly of the shipped ROM instead. Kitamura (Mega Man) and Naka
(Sonic) are quoted through Game Developer's reprints of Shmuplations
translations, which refused automated reads. GDC Vault recordings were
not read; talks are cited through slides, abstracts or press reports.
Game Maker's Toolkit's Platformer Toolkit refused reads and is not used.

## Per game

### Super Mario Bros. (Nintendo, Shigeru Miyamoto, Takashi Tezuka)
- **Jump height depends on run speed, and release switches gravity.**
  Launch speed is 4 px/frame below 1.56 px/frame of horizontal speed and
  5 px/frame above it; gravity while rising with A held is 0.125, 0.117
  or 0.156 px/frame² by speed band, and once A is released or Mario
  falls it becomes 0.4375, 0.375 or 0.5625 px/frame², about 3.5 times
  stronger [1]. Full jump about 66 px (4.1 tiles of 16 px) from a stand
  and 83 px (5.2 tiles) at a run; a tapped jump 24 to 29 px (1.5 to 1.8
  tiles); airtime 53 to 58 frames *(computed from [1])*. high, meas.
- **Speeds are low, acceleration is slow, and the air keeps momentum.**
  Walk 1.5 px/frame (90 px/s), run 2.5 (150 px/s), units of 1/16 px
  [1][2]. Acceleration 0.056 px/frame² running, 0.037 walking, doubled
  while facing against the motion (the skid); about 0.75 s from a stand
  to run speed and about 0.4 s to stop from it *(computed from [1])*.
  "Running" holds for 10 frames after B is released [1][3]. In the air:
  no mid-air jump, no friction without input, Mario cannot turn to face
  the other way, and a jump started below 1.56 px/frame cannot reach run
  speed [1]. Fall cap 4 px/frame (240 px/s) [1]. high, meas.
- **The camera only moves forward.** No scroll while Mario is left of
  80 px on the 256 px screen, partial scroll to 112 px, full speed
  beyond; moving left never scrolls and the left edge is a wall [1].
  Keren: a "virtual point, around 25% off-center, where the camera
  speeds up to catch up with Mario" [17]. high, meas + dev.
- **Halfway points, a timer, and short levels.** Restart pages (256 px
  each) are 4 to 7 in ordinary levels and absent in castles and all of
  World 8; a death restarts there only if the screen had reached that
  page [1]. Time limits 400, 300 or 200 units at one unit per 24 frames,
  about 160, 120 or 80 s *(computed from [1])*. Miyamoto's brief for the
  team: "Make it so that a single level lasts about one minute"; 20
  screens were planned, about 12 were needed, the longest was 32 [4].
  high, meas + dev.
- **Levels were designed on paper by two people who imagined the
  player.** Tezuka: "As I designed a level, I would anticipate how the
  players would play it"; a working build came "once a day", so "you
  tried to make it as good as possible on paper" [6]. The fun worlds
  were built first and easier features moved to the start for beginners
  [4]. high, dev.
- **The screen explains itself and never betrays.** "Even if you don't
  know the rules of the game, the screen conveys what is going on";
  coins "contain a hidden message of sorts as to how and where you
  should jump"; "you hardly ever think, 'Why did I just lose?'" [7].
  Amano: "having thorns on enemies who do damage and having a platform
  visible up ahead when Mario reaches a drop-off" [8]. The first enemy
  is a Goomba because a Koopa first was "quite tricky"; coins in the air
  promise "there's no way anything bad will happen"; "We can't betray
  the players' expectations" [5]. high, dev.
- **The flagpole turns the end into a skill test.** "The higher you grab
  onto the pole, the more points you get … if it's too long you won't be
  able to jump to the top"; moving right "provides players with a sense
  of relief"; 3D games dropped the pole because "it's hard to grab a pole
  like that in a 3D game" [9]. high, dev.

### Super Mario Bros. 3 and Super Mario World (Nintendo)
- **A run meter rewards committed speed.** Super Mario World: walk 1.25,
  run 2.25, sprint 3.0 px/frame; the P-meter fills +2 per frame while
  running on the ground and drains −1, sprint at 112, so about 0.93 s to
  fill and 1.9 s to drain *(computed from [15][16])*. Super Mario Bros.
  3: walk 1.5, run 2.5, P-speed 3.5 px/frame [14]. high, meas.
- **Gravity follows the button, not the direction.** Super Mario World:
  0.1875 px/frame² while jump is held, rising or falling, 0.375 when not;
  fall cap 4 px/frame; launch 5.0 px/frame from a stand to 5.94 at a
  sprint, about 4.2 to 5.9 tiles high *(computed from [15])*. Spin jump
  launches about 0.4 px/frame lower [15]. high, meas.
- **The camera snaps vertically only on landing and switches its forward
  focus at a threshold.** It does not follow Mario up while he flies;
  it resumes when he touches ground, a wall, a vine or a fence [16].
  Keren: "as soon as he does [land], the camera would immediately snap
  to its position"; "the camera will keep the target point until Mario
  hits a predefined threshold, and only then will it lock to the other
  anchor"; shoulder buttons push the camera [17]. high, meas + dev.

### New Super Mario Bros. Wii and Super Mario Bros. Wonder (Nintendo)
- **Replaying the easy part is better than replaying only the hard
  part.** Miyamoto: "only playing the difficult parts can really take
  it out of you"; arcade continues kept players "at the very limit of
  their abilities … It might be exciting, but it doesn't feel good"; he
  wants "nervous excitement in moderation" [10]. high, dev.
- **A skip is offered after repeated failure, and the player can take
  control back.** Miyamoto: "it just isn't possible to settle on a
  difficulty level that will satisfy everyone"; Super Guide offers "the
  option to skip that course", and "Once it's gone past the tricky part,
  you can press the Pause Button and change the player back to
  yourself" [11]. The trigger is eight failures in a level [13]
  (secondary). The demo runs were recorded to "Play considerately",
  avoiding dashing and wall jumps [12]. high, dev.
- **Assist became chosen equipment in Wonder.** Over 20 badges chosen
  from more than 50 prototypes; a beginner badge "automatically bounces
  your character back out of pits"; challenge badges add constraints;
  "Each course has its difficulty indicated too"; Tezuka: "2D Mario games
  often had the reputation of being unforgiving" [23]. Two characters
  "don't take any damage"; online shadows can only do "things that
  benefit you"; co-op revival "by the count of five" [24]. Ideas: "over
  2,000" sticky notes, prototyped on the spot; Mouri wanted "at least one
  element in each course that would surprise or delight players" [22].
  high, dev.

### Super Mario Galaxy, 3D World and Odyssey (Nintendo; 3D lessons that transfer)
- **The hard content is optional.** Galaxy's extra stages are "painfully
  hard" but "you don't have to clear them to move on in the game";
  simply hard content would have the experts "backing away" [20].
  Koizumi limited Galaxy to two main buttons [21]. high, dev.
- **A fixed camera keeps players from getting lost.** Since 3D Land the
  team focused "on a parallel camera"; Iwata: "a fixed camera from a set
  distance … less chance of getting lost" [19]. Hayashida played every
  build "six or seven times to the ending" alone [19]; idea counts were
  "about three times more than ever before" [18]. Kishōtenketsu is
  already known (see header). high, dev.
- **Density over size.** Odyssey: "sandbox spaces where we have a high
  density of gameplay elements" [25]. medium, dev.

### Super Mario Maker 1 and 2 (Nintendo, and its players)
- **Players reward fair difficulty and punish trolling.** Over about
  26.6 million Mario Maker 2 levels, clear rate versus easy levels falls
  54 % (normal), 84 % (expert) and 98 % (super expert); makers with many
  maker points design easier levels; super-expert comments are more
  negative: "users are frustrated by trolly or gratuitously hard levels,
  they arguably appreciate when the difficulty is fair"; the default
  timer barely matters [26]. paper (preprint).
- **The maker must clear the level first.** "Creators must take on the
  role of the player and beat their own level before they are allowed to
  upload it"; Nintendo's tutorial: "[c]ourses are more enjoyable when
  there's a balance of calm and chaos"; kaizo-style "abusive game design"
  includes invisible blocks that stop a jump and enemies in unfair places
  [27]. Tezuka: "There is a tendency for the courses people make to be a
  little harder than they think they are" [28] (second-hand). medium,
  paper + dev.

### Celeste (Maddy Thorson, Noel Berry)
- **Dash and climb are budgets refilled by safety.** One dash at 240
  px/s for 0.15 s (about 36 px), ending at 160 px/s, a 0.2 s cooldown;
  refilled on landing, by a crystal, and on entering a new room [29].
  Climb stamina 110: climbing up costs 45.5 per second (2.4 s), holding
  still 10 per second (11 s), a climb-jump 27.5 (four per bar); refilled
  on the ground [29] *(computed durations)*. A crystal is not used up
  when neither dash nor stamina is needed [29]. high, meas.
- **Wall jump.** Checked within 3 px of a wall; horizontal speed 130
  px/s, forced for 0.16 s; wall slide starts at 20 px/s for up to 1.2 s;
  super wall jump −160 px/s up, 260 px/s sideways [29]. The essay says
  "2 pixels" [31]: the shipped code differs. high, meas.
- **Every room is a checkpoint, and collectibles demand landing safely.**
  The player respawns at the room's spawn point, "the closest
  checkpoint" where a room has two; a carried strawberry collects after
  9 consecutive frames (0.15 s) on safe ground and is lost on death; a
  dash freezes the game for 3 frames [33]. The respawn tween lasts
  0.6 s [29]. A golden strawberry restarts the chapter from where it was
  taken [29]. high, meas.
- **Optional layers let players choose the challenge.** "Systems like
  the strawberries, b-sides, and assist mode are all there to help
  players find the challenge level"; "a fluid experience where players
  are safe to float around between loosely-defined difficulty levels"
  [37]. "700+ screens"; "Brutal B-side chapters"; "every death is a
  lesson"; "Lightning-fast respawns" [34]; a talk on "designing 300+
  hardcore platformer stages" [38]. high, dev.
- **The players who finish are a minority, and the optional layers
  thinner still.** Steam achievements: chapter 1 70.8 %, 3 50.5 %, 5
  38.6 %, 7 (the summit) 34.6 %; B-side 1 22.6 %; all C-sides 8.3 %;
  Farewell 8.9 % [40]. About half of those who finish chapter 1 reach
  the summit *(computed)*. high, meas.
- **A late chapter opens easy and ends long.** Farewell was planned as
  "30-50 new screens of super-difficult junk" and became 100+; new
  mechanics "lent themselves well to adding easier stages, which became
  the earlier parts of the chapter"; a heart gate splits the spike; its
  final screen is "the longest sequence of challenges in the game without
  a checkpoint" yet "pretty forgiving" [35][36]. Berry: "we added
  multiple levels instead of just one kind of long level"; playtests
  remove what is "almost like bugs" but "keep things that are actual
  challenges" [39]. high, dev.
- **The camera eases toward the player and the room, not ahead.**
  Position closes on the target as 1 − 0.01^dt (about 99 % of the gap per
  second *(computed)*); the target is the player plus a per-room offset
  set by triggers, clamped to the room; velocity look-ahead only in
  special states [29]. medium, meas *(inference that this is the whole
  camera; the level class is unpublished)*.
- **In 3D, a line to the ground shows the landing.** Celeste 64: coyote
  0.12 s, jump hold 0.1 s, a half-gravity threshold, death to control
  about 1.15 s plus loading *(computed from [41])*; "drawing a vertical
  line from your character to the ground" [42]. medium, meas + dev.

### Super Meat Boy and Super Meat Boy Forever (Team Meat)
- **Short levels, instant feel, generous wall jump.** The postmortem
  rule (no lives, short levels, goal in sight) is already known [43].
  "If you remove
  lives, if you keep the levels short, if you give a lot of visual reward
  for even failing"; the replay is "a great reward" for failing; 100
  levels planned, then doubled [44]; "over 300 levels" [45]. Refenes
  (index of a talk): wall-jump "200ms leeway"; feel "instant-on
  instant-off"; air control and air friction permit the S-jump; controls
  tuned "making situations and adjusting variables to permit traversal";
  "The controls and level design complement each other" [46]. medium,
  dev (paraphrased index).
- **Generated levels from authored chunks.** Forever: "A Level is a
  collection of 8 Chunks", chosen from 70 to 100 per level and ordered by
  difficulty; par times sum the chunks' pars; "everything needed to be
  done with two buttons" [47]. medium, dev.

### N and N++ (Metanet Software, Mare Sheppard, Raigan Burns)
- **Levels are short, sorted, and fair.** Five levels per episode,
  "Episodes are ~5 minute challenges", an "8-level scale to measure the
  difficulty", "if you screw up, it's your fault" [50]. "levels are a
  conversation you are having with the player"; "tough but fair … if it
  was unfair, or took cheap shots, it would be infuriating"; open routes
  let "players moderate the difficulty themselves" [51]. "4,690 hand-made
  levels … (NOT procedurally generated)" [52]. high, dev.
- **Momentum is the identity.** "The Ninja has lot of inertia and it
  takes several seconds to change direction and to reach top speed";
  "it's your vertical velocity that determines jump height" [51].
  medium, dev (talk report).
- **Collision by projection, and design around tunnelling.** Separating
  axis tests, push out by "the smallest possible displacement"; "small
  and/or fast-moving objects can produce problems"; "the simplest is to
  constrain your game design so that such objects aren't needed", else
  sweep, or multisample at "distances less than the object's radius"
  [48]. Every dynamic object is smaller than a grid cell [49]. high, dev.

### Sonic the Hedgehog (Sega, Yuji Naka, Hirokazu Yasuhara)
- **Momentum means slow to gain, quick to brake.** Acceleration
  0.046875 px/frame² (about 2.1 s to top speed 6 px/frame, 360 px/s),
  deceleration against motion 0.5 (10.7 times stronger), friction with no
  input equal to acceleration; turning through zero sets speed to 0.5;
  air acceleration twice the ground's; air drag x −= x/32 only while
  rising slower than 4 px/frame [53] *(computed times)*. high, meas.
- **Release caps the rise.** Jump 6.5 px/frame along the ground normal,
  gravity 0.21875; releasing the button caps upward speed at 4 px/frame;
  a full jump about 100 px, a released one about 39 px [53][56]
  *(computed heights)*. Hitbox radii 9 × 19 standing, 7 × 14 rolling
  [55]. high, meas.
- **Slopes add speed and can throw you off.** Walking adds 0.125 × sin
  (angle) per frame; rolling 0.3125 downhill, a quarter of that uphill;
  rolling caps at 16 px/frame, "screen shift speed"; on a wall or
  ceiling below 2.5 px/frame Sonic falls off and left/right are locked
  for 30 frames, "half a second" [53]. high, meas.
- **The camera keeps Sonic near centre with a narrow window and
  vertical snapping.** Horizontal window 144 to 160 px of 320, camera
  speed capped at 16 px/frame; on the ground the target is 96 px from
  the top, scrolled at 6 px/frame (16 at high ground speed); in the air a
  ±32 px window; look up 104 px and down 88 px at 2 px/frame [54].
  Keren: "the player must always maintain a clear vision of what's
  quickly coming ahead" [17]. high, meas + dev.
- **Rings made speed safe.** Testers sprinted start to finish, so rings
  were added: "as long as you had even one ring, you could still play
  recklessly and get through ok" [58]. Yasuhara: short goals "around 30
  seconds each" for normal players; "Keep the basic experience simple,
  and allow players to explore it at their pace" [57]. high, dev.

### Mega Man (Capcom, Akira Kitamura, Keiji Inafune)
- **A short, fast arc with a release cut.** Walk 1.375 px/frame (82.5
  px/s), 1.3125 in the air; jump 4.87 px/frame; gravity 0.25 px/frame²
  (900 px/s²); terminal fall 12 px/frame (7 from Mega Man 3); releasing
  A while rising faster than about 2.1 px/frame sets speed to 1 [59].
  Full jump about 50 px (about 3 tiles) in 40 frames *(computed)*.
  high, meas.
- **Enemies teach in waves of one kind.** Kitamura: "Single, weak little
  enemies would appear in 'waves' of 3 or 4 individuals"; "I'd avoid
  mixing up multiple enemies"; "I would use differences in terrain and
  enemy placement to adjust the difficulty"; "The difficulty of each
  enemy in the wave would gradually rise, but the last enemy to appear
  would be easier"; "all the stages could be cleared in an hour" [60].
  "we did the level design first" [61]. medium, dev (second-hand).

### Castlevania (Konami, 1986)
- **A fixed arc makes every jump a commitment.** Walking, jumping and
  knockback all move 1 px/frame; knockback is a hop that peaks 14 px up;
  invincibility about 100 frames [62]. A critic: "One cannot decide to
  stop or turn back half-way through"; knockback sends players "usually
  into a pit and to their death" [63]. No developer account of the jump
  exists. medium, meas + critic.

### Kirby (HAL Laboratory, Masahiro Sakurai)
- **Any player can reach the goal; skill chooses the route.** Dream
  Land: "as long as you kept flying, anyone could reach the goal"; "we
  debated about whether it was okay to let just anyone reach the goal";
  players "float slowly towards the goal" or topple enemies "depending on
  his or her skill" [65]. Super Star: beginners enjoy "simply inhaling
  and spitting out things", advanced players use "more hardcore
  abilities"; co-op so "seasoned players and inexperienced players could
  play together" [64]. Return to Dream Land: join or quit any time [66].
  high, dev.
- **Landing is buffered and the camera is automatic for beginners.**
  Forgotten Land: what makes 3D hard for beginners "is in the camera
  controls", so "the camera moves for you"; "Fuzzy Landing" treats Kirby
  "as if he's already landed if the A Button is pressed at a close
  distance to the ground"; widened attack ranges [67]. high, dev.

### Shovel Knight and Specter of Torment (Yacht Club Games)
- **Intended jumps sit well inside the maximum, and impossible ones look
  impossible.** "Specter Knight can jump gaps that are up to 5 tiles
  wide, but we avoid building gaps that wide"; challenges "typically
  don't ask the player to jump more than 3 or 4 tiles"; in Super Mario
  Bros. "you can jump anywhere between 4 and 10 tiles", yet "most levels
  … never ask you to jump more than 2 or 3"; "Either we want you to jump
  there, and it's 3 or 4 tiles away, or we don't, and it's 7 or 8 tiles
  away"; "If you can't jump there, it shouldn't look like you can"; "we
  try to avoid making platforms that are only a single tile thick";
  sections laid out on consistent spacings (safe areas on 3s, dangerous
  on 4s) [72]. high, dev.
- **Checkpoints are frequent, free, and breakable for a reward.**
  Mega Man-style checkpoints "almost on every other screen … it was
  getting obsessive"; paying to activate one "punished novice players who
  needed help the most"; breaking one takes three hits and a jump and
  pays gems, so "cocky players could opt for a reward, but would be sent
  waaaaay back if they failed" [68]. A prototype with "like eight
  checkpoints in the level" was "too easy" [70]. high, dev.
- **About 26 screens per level, built densely, one theme each.** "There
  are 26 screens for every level, give or take a screen or two", plus six
  secret screens (Mega Man used 25); the map opens two stages, then
  three, so players are not overwhelmed; ideas are introduced safely
  before being combined [71]. The pogo cannot be used everywhere: "If you
  bounce and there's spikes above you … you're going to get hit" [70].
  high, dev.
- **The constraint is a style, not a limit.** 400 × 240 virtual
  resolution, 16 × 16 tiles, an NES palette plus four colours, no
  flicker, 5 to 6 parallax layers [69]. medium, dev.

### Spelunky (Derek Yu)
- **Generation guarantees a path, then varies the obstacles.** A 4 × 4
  grid of rooms; a path walks from a top-row start, each step 40 % left,
  40 % right, 20 % down, turning down at edges; room types guarantee the
  openings the path needs; off-path rooms are free [73]. Each room is a
  10 × 8 tile template from about 8 to 16 per type, with 5 × 3 obstacle
  chunks and probabilistic tiles, randomly mirrored [74]. Layouts are
  "80 % hand crafted and 20 % randomly generated" by the reverse
  engineer's estimate; traps and monsters are fully procedural [75].
  high, meas (third-party reverse engineering).
- **Destructible terrain and falling make generation safe.** "the
  developer can safely generate areas that are walled off"; "it's easier
  to let the player fall than to generate a path they can climb up"
  [76]. Monster tiers rise from the first level of an area to the fourth
  [77]; "very simple and easy to understand" pieces combine into
  complexity [78]. high, dev.

### Hollow Knight and Silksong (Team Cherry)
- **Death leaves something to retrieve.** The Shade: "leaving behind a
  ghost of your previous life that attacks you"; the dash "completely
  arrests vertical movement" [79]. medium, dev.
- **Gating is submerged in a world.** "Just pick a really interesting
  world, dig through, make it connected and open" [81]; "It's easy to
  underestimate how good people are at finding stuff" [80]; "a specific
  kind of lock-and-key type of progression, and we try to submerge that
  element"; "you can guide them a little bit, and that's enough" [82].
  Silksong's faster heroine needed enemies with "more ways of catching
  her"; difficulty can be mitigated "via exploration, or learning" [83].
  high, dev.

### Ori and the Blind Forest, Will of the Wisps (Moon Studios)
- **Abilities paced, controls tuned for years.** "a new ability every
  20-25 minutes or so" [84] (second-hand); "over a year and a half just
  honing the controls … trying that jump a hundred times" [88]; levels
  start as polygons for the platforms [87]; "We always start with the
  solids" [90]; sequence breaks found by players were "consciously left"
  [89]. medium, dev.
- **Player-placed saves were dropped for automatic checkpoints.** Soul
  Link: "You constantly had to think about too many things at once";
  "Nobody missed it" [85]. "in early experiments with auto checkpointing
  everywhere, we noticed player frustration was just eliminated around
  that particular subject" [86]. high, dev.

### Metroid and Castlevania metroidvanias (Yoshio Sakamoto, Koji Igarashi)
- **Branches need rewards; new skills reopen old space.** Igarashi:
  "there is a limitation to how much exploration can be allowed"; a dead
  end needs "a reward in the form of an item"; items on branches "guide
  the player along the main path"; "moments where the player is
  unlocking new areas through the skills they have acquired" [91]. He
  left stage-based design because stages "were tending to get more and
  more difficult" [92]. high, dev.
- **Gates are designed up front; teachers are creatures.** Sakamoto:
  without "thorough designs, things that should be possible would become
  impossible"; creatures "teach Samus new moves" without text [95].
  Dread: developers "got used to the difficulty", so new players were
  hard to imagine; after a game over players "know what to try"; chase
  zones are separate "Dread Zones" [93][94]; "the idea of elegance is to
  use no more than is needed" [96]. high, dev.

### Donkey Kong Country Returns and Tropical Freeze (Retro Studios)
- **Hard, but readable, with a skip nobody wanted.** "a kind of
  difficulty that made players want to try it again"; "make it so the
  players can clearly understand what they need to do" [97]; "everything
  in that level is there for a reason"; "the tempo necessary for a fun
  level" [98]; rocket-barrel levels are "particularly challenging", built
  on "an ability that wasn't in the series before" [99]. Super Kong offers to play after eight lives lost in a
  level and ignores collectibles [102] (secondary). Tanabe: "not many
  players would want to use the Super Guide … players want to clear
  levels by themselves in the end" [100]. Prototypes over documents; the
  ground pound's input changed to feel better [101]. high, dev.

### Rayman Origins and Legends (Ubisoft Montpellier)
- **Music levels are drawn on a score.** The tool let the team "write
  kind of a music sheet which the level designers would be able to use as
  a grid"; footsteps in Origins snapped to the music's semiquavers [103];
  short breaks work "even better when it restarts" [104]. A critic: "If
  the player doesn't run at full speed, the game is over" [107]. medium,
  dev.
- **Character first, then levels; welcome non-players.** "the 3 Cs … are
  the most important thing to define and maintain"; the prototype
  "resembles the final Rayman by more than 90 percent" [106]. Ancel: "We
  had some levels no one could even play, but the level designer
  himself!"; "We have to always be welcoming to the non-players" [105].
  high, dev.

### Cuphead (Studio MDHR)
- **Tough, fair, no gotchas, no health bars.** "we never set out to make
  Cuphead a difficult game for difficulty's sake"; "avoid patterns and
  level layouts which created unfair 'gotcha' moments" [108]. Boss health
  bars "might risk teaching players the wrong thing … missing key visual
  cues for attacks" [109] (second-hand). A boss built on a song was cut
  because "you wouldn't be able to change the boss' pattern" [110].
  medium, dev.

### Pizza Tower (Tour de Pizza)
- **Low stakes until the escape.** No health in normal play, "until
  Pizza Time starts … as you can now really die, making you lose all
  progress in the level"; states chain into each other (a ground pound
  on a slope becomes a dash); new players use "usually just the Grab and
  the Mach Dash" while experts use the whole move set [111]. "Most people
  won't realize that you need to jump at an exact pixel to move forward,
  they will just quit and refund your game"; "Don't be afraid to water
  down the challenge a lot" [111]. The model was "Wario Land 4 with more
  focus on the R-dash mechanic" [112]. high, dev.

### Getting Over It and Jump King (Bennett Foddy; Nexile)
- **Losing progress is a deliberate, niche design.** "A game I made /
  For a certain kind of person / To hurt them"; "Lose all your progress,
  over and over"; playtester median 5 hours, mean "closer to ∞" [115].
  Falling back is "a more intense frustration than simply starting over"
  [117]; it "adds a sense of importance and high stakes"; "The flavor of
  being sent back gradually disappeared up to the point now where it's
  this boutique thing" [116]. Jump King: "once you are in the air there
  is no turning back"; "a single mistake means a long fall" [118].
  high, dev.

### A Hat in Time and A Short Hike (3D, gentle)
- **Movement is the reward.** A Hat in Time: hats give "new movement
  options and abilities that allow her to enter new ground"; "no dead
  space, no area without a purpose" [113]. A Short Hike: a mountain
  climbed "with limited stamina"; "I tried to make just moving around and
  gliding feel fun too"; races "to get more gameplay out of the player
  movement"; four months [114]. medium, dev.

### Cameras in side-scrollers (Itay Keren, shipped camera code)
- **A camera is a set of named behaviours.** Keren's glossary: camera
  window ("Push camera position as the player hits the window edge"),
  platform snapping ("Camera snaps to the player only as it lands on a
  platform"), lerp smoothing, physics smoothing, speed-up push and pull
  zones, dual forward focus ("Player direction changes switch camera
  focus"), static forward focus ("Extra view space in the principal
  progression direction"), cue focus, region anchors, manual control
  [17]. Values: Rastan Saga's window "as high as a standard jump";
  Rayman's "just over the height of Rayman's jump", and the camera "does
  not move as Rayman jumps, but rather gently snaps when he lands";
  Defender's focus "25% of the screen-width forward"; Pac-Land's speed
  0 → 1 → 2 → 3 px/frame [17]. "conflicting sensory signals (Visual vs.
  Vestibular) may lead to discomfort and nausea" [17]. high, dev.

### Collision and moving platforms (Thorson, Monteiro, Metanet, Catto)
- **Integer boxes moved one pixel at a time never tunnel.** "All
  colliders are axis-aligned bounding boxes"; positions and sizes are
  integers; a float remainder is kept and the actor moves "one pixel at a
  time", stopping and calling a delegate on contact; "Actors and Solids
  will never overlap" [32]. Riding: an actor "immediately above" a solid
  is carried by its full motion; "pushing takes priority over carrying";
  an actor pushed into another solid is squished, by default destroyed
  [32]; Celeste first tries ducking and a small wiggle before death [29].
  One-way platforms are ridden only when not rising [29]. high, dev +
  meas.
- **Tile collision per axis, with the standard special cases.** Move X
  then Y; scan the tiles ahead of the leading edge for the nearest
  obstacle and move the smaller distance; a one-way tile blocks only on Y
  and only "if, prior to the movement, the player was entirely above
  it"; slopes snap the feet to the floor height under the bottom centre;
  moving platforms step first and carry their riders by their delta
  [119]. medium, dev (tutorial repost).
- **Seams between tiles catch sliding boxes.** Box2D: a shape sliding
  over joined edges catches on "internal connections"; fix with chained
  edges that know their neighbours [120]. Tunnelling: bodies
  "incorrectly pass through each other"; continuous collision sweeps
  from old to new position [121]. high, dev.

## Research

- **A better jump [124].** Design the arc on paper and derive the
  constants: v₀ = 2h/tₕ, g = 2h/tₕ², or from distance v₀ = 2h·vₓ/xₕ,
  g = 2h·vₓ²/xₕ²; "Break our path into a series of parabolic arcs" with
  a new gravity per phase (fast fall, variable height, double jump);
  keep horizontal and vertical separate. Integrate with
  pos += vel·Δt + ½·acc·Δt², "100% accurate as long as our acceleration
  is constant". For h = 64 px, tₕ = 0.4 s, explicit Euler peaks at 69.3,
  66.7 and 65.1 px at 30, 60 and 144 fps; semi-implicit Euler at 58.7,
  61.3 and 62.9; Pittman's update at 64.0 every time *(computed)*. dev.
- **Jump success and gap width [125][126][130].** Per-jump difficulty
  from the margin of error between platform edges predicts a regular
  player clears World 1-1 40.8 % of the time and World 3-3 0.5 % at one
  setting [125]. Sampled noisy take-offs estimate success; humans cleared
  every designed jump more than 30 % of the time except a running double
  jump and a jump from a moving platform, 21.6 % [126]. A jump's challenge
  is its distance minus both platforms' footprints; Super Mario Bros.
  levels show a sawtooth of anxiety, calm at start and end, a peak just
  before the end [130]. paper.
- **Rhythm groups [127][128][129].** Levels are short rhythm groups of
  platforms, obstacles, movement aids, collectibles and triggers;
  "Gaps between platforms are also considered obstacles"; a transition
  between groups "marks an area of rest, and could also be a place where
  there is a save point or reward"; "long periods of action with little
  time to pause is more likely to result in player error" [127].
  Launchpad generates rhythms of move and jump (5, 10, 15 or 20 s; regular,
  swing or random beats) first, then geometry from a physics model, so
  every level is playable [128]. Leniency weights gaps and enemies +1,
  springs +0.5, moving platforms −0.5 [129]. paper.
- **What players of generated Mario levels liked [131][132][133].** 480
  sessions: challenge rises with gap width (+0.41), jump difficulty
  (+0.44) and deaths in gaps (+0.45); frustration tracks not completing
  (−0.83) and standing still (+0.52); "no features that signify challenge
  are associated with fun"; fun rose with kills, running and blocks hit;
  more but narrower gaps lowered challenge [131]. Engagement predicted at
  63 % from level features [132]. In the level-generation contest,
  "a negative correlation between the complexity of the approach and
  players' appreciation"; the winner added one item type per pass [133].
  paper.
- **Generators need the path [134][135].** Generators trained with path
  information made 97 % completable levels against 66 % at best before
  [134]. Missions (a lock-and-key graph) are generated before space, and
  coupling stops keys being placed "at random locations instead of behind
  tests or locks"; skills are taught alone, repeated, refined, then
  combined at the boss [135]. paper.
- **Checkpoints and respawn [136][137].** 172 players: with regular
  checkpoints they completed more levels and "reported significantly
  lower frustration and higher perceived competence", but took fewer
  optional rewards than players who restarted the level [136]. Respawn
  rules affect challenge- and goal-oriented players differently [137]
  (abstract only). paper (preprint; abstract).
- **Accessibility [138][139].** "Include an option to adjust the game
  speed"; "Allow difficulty level to be altered during gameplay"; "Offer
  a means to bypass gameplay elements that aren't part of the core
  mechanic"; "Include a means of practicing without failure"; "Do not
  make precise timing essential to gameplay" [138]; Celeste's Assist
  Mode as the example: game speed, infinite stamina, air dashes,
  invincibility [139]. guide.
- **Fixed timestep [122].** Physics "depends on the delta time you pass
  in"; fixed steps with an accumulator, capped steps per frame, and
  interpolated drawing. dev.
- **What agents get wrong in platformers [140][141][142].** Across
  generated games "the same kinds of failures recur, such as incorrect
  jump arcs in platformers"; such failures "are invisible to code- and
  compilation-level inspection, and only surface during play";
  platformer rubric pass rate rose from about 30 % (direct prompting) to
  71–75 % with a play-and-fix agent; agents that play games show their
  largest gap to humans on platformers (pass@10 0.55–0.66 against 0.87)
  because "precise timing of jumps remains a bottleneck", and cannot tell
  "an overly narrow timing window" from their own latency [140]. Base
  models default to single-file HTML5 and re-implement physics instead of
  using the engine's [141]. A platformer run published "fresh,
  well-formed state" and still scored low [142]. No benchmark names
  floaty jumps, sticking to walls, tunnelling, seams or hidden landings;
  those come from developer and engine documentation [32][119]–[121] and
  a forum (friction against walls while holding into them; fix with zero
  side friction) [123]. paper + dev + critic.

## Recurring principles

Ranked by games sharing them, then evidence.

1. **Height is chosen during the jump; the arc is shaped by gravity per
   phase.** (Super Mario Bros., Super Mario World, Sonic, Mega Man,
   Celeste, N++, Pittman; counterpoints Castlevania, Jump King; high.)
   Rule: holding jump gives the full arc and releasing cuts it, by
   stronger gravity (2 to 3.5 times), a cap on upward speed, or a hold
   timer; the shortest hop is 20 to 40 % of the full jump; a fixed arc is
   a stated design choice, not a default. Integrate so the apex does not
   depend on frame rate. Check: scripted full and tapped jumps at 30, 60
   and 144 fps reach the same apexes within 1 px, and the tapped apex is
   20 to 40 % of the full one *(inference for the band, from [1][53][29])*.
2. **Intended jumps sit well inside the maximum; impossible jumps look
   impossible.** (Specter of Torment, Super Mario Bros., Mourato, Aramini,
   Sorenson, Pedersen; high.) Rule: compute the maximum gap and height
   from the constants; intended gaps use 60 to 80 % of the maximum,
   non-intended ones exceed it by at least 40 %; nothing between; no
   one-tile-thick platform on the critical path; consistent spacings per
   section. Check: a reach solver over the level tiles classifies every
   gap as intended (≤ 0.8 × max) or impossible (≥ 1.4 × max) and fails
   anything between [72] *(inference for the thresholds)*.
3. **Death costs little replay: frequent checkpoints, instant respawn.**
   (Celeste, Super Meat Boy, Super Mario Bros., Shovel Knight, Ori,
   NSMB Wii, Huber; high.) Rule: a checkpoint at least per screen or
   rhythm group in a precision game, otherwise roughly mid-level; respawn
   to control in about a second; replaying a short easy stretch before a
   hard one is fine, replaying minutes is not. Check: in bot runs, the
   play repeated after each death (time from checkpoint to the death
   point) stays under a stated cap (start from 30 s *(inference from [4]
   [57][128])*); death to control within the stated time.
4. **Optional challenge is layered over a gentle critical path.**
   (Celeste strawberries and B-sides, Galaxy extra stages, Shovel Knight
   breakable checkpoints, Kirby's float, Igarashi's branches, Super Mario
   Bros. flagpole, Hollow Knight; high.) Rule: the critical path is
   cleared by most players; harder routes, collectibles that must be
   carried to safe ground, and side levels add challenge for those who
   want it; a branch always ends in a reward. Check: the level graph tags
   each node critical or optional; the competent bot clears the critical
   path without entering any optional node; every dead end holds a
   reward.
5. **The camera shows where the player will land.** (Super Mario Bros.,
   Super Mario World, Sonic, Rayman, Rastan, Celeste, Kirby, Celeste 64,
   Keren; high.) Rule: a camera window about a jump high, vertical snap
   on landing rather than following every jump, forward view in the
   direction of travel, rooms clamping the view; or rooms the size of
   the screen. Check: for every jump the competent bot makes, the landing
   surface is on screen at take-off; for every drop-off, the next
   platform is visible from its edge [8] *(inference)*.
6. **Teach one thing at a time, then rest.** (Super Mario Bros., Mega
   Man waves, Shovel Knight, Celeste Farewell, Wonder, Yasuhara's
   30-second goals, Smith's rhythm groups, Sorenson; high; extends
   `levels-and-puzzles.md`.) Rule: a level is a chain of rhythm groups of
   5 to 30 s, each with one new element shown alone first (enemies in
   waves of one type, the last one easier), then rest; a level lasts
   about a minute in a mainstream game. Check: bot traces mark rhythm
   groups by activity; each has a rest after it; each new element first
   appears alone where failing it is not fatal.
7. **Readable hazards and honest affordances.** (Super Mario Bros.,
   Specter of Torment, Cuphead, Pizza Tower, Mario Maker, N++,
   Hollow Knight; high.) Rule: hazards look harmful (spikes, thorns);
   coins and lines of collectibles mark safe arcs; no invisible blocks,
   blind jumps or hidden kills; no pixel-perfect jump on the critical
   path. Check: every block that can stop a jump is visible; every
   collectible is reachable without damage; the critical path is cleared
   by a bot with ±2 px take-off error *(inference)*.
8. **Generation guarantees a path, then varies obstacles inside rooms.**
   (Spelunky, Super Meat Boy Forever, Launchpad, Summerville, Dormans,
   Mario AI contest; high.) Rule: lay out a path first (a grid walk or a
   mission graph), fill rooms from authored templates with random
   chunks; check every room against the player's physics; simpler
   generators beat clever ones. Check: over 1,000 seeds a reach solver
   finds start-to-exit on every level, and every key before its gate.
9. **Collision never tunnels, sticks, or snags.** (Celeste and TowerFall,
   Monteiro, N, Box2D; high.) Rule: axis-separated movement, stepped so
   no step exceeds the thinnest solid (one pixel at a time, or swept);
   no friction from walls; merged or neighbour-aware edges; one-way
   platforms block only from above; moving platforms carry riders and
   push, and a crushed actor dies or is nudged out. Check: drop the
   player at fall cap onto a one-tile platform at 30 and 144 fps; hold
   into a wall in mid-air and see the fall reach its cap (or the stated
   wall-slide speed); run across 20 joined tiles with no speed loss.
10. **Assist is offered, chosen, and reversible.** (Celeste Assist,
    Super Guide, Super Kong, Wonder badges, Kirby, Game Accessibility
    Guidelines; high.) Rule: game speed, invincibility, extra dashes or
    a level skip, without judgement; offered after repeated failure,
    never forced; the player can take control back. Players rarely use
    a skip (Tanabe), so it costs nothing to keep. Check: each assist
    toggles in a menu during play; after N deaths in one level (start
    from eight [13][102]) a skip is offered once.
11. **Abilities are keys that change old space.** (Hollow Knight,
    Igarashi, Super Metroid, Ori, A Hat in Time, A Short Hike, Dormans;
    medium-high.) Rule: each new movement ability opens gates already
    seen; gating is part of the world, not a coloured door; a new ability
    every 20 to 25 minutes in a long game. Check: the reachability test
    from `levels-and-puzzles.md` runs per ability set; each ability opens
    at least one previously seen gate.
12. **Momentum or tight control is chosen and stated.** (Sonic, N++,
    Super Mario Bros., Celeste, Super Meat Boy, Mega Man, Castlevania;
    medium.) Rule: tight control reaches full speed in about 0.1 s
    (Celeste, Super Meat Boy's "instant-on instant-off"); momentum takes
    0.75 to several seconds and brakes far faster than it accelerates
    (Sonic 10.7 times); air control is a stated fraction of ground
    control. Check: the notes state time to top speed, time to stop and
    the air multiplier; a test measures them from scripted input.
13. **Speed is rewarded and made safe.** (Sonic rings, Super Mario
    World P-meter, Pizza Tower, Rayman music levels, Super Mario Bros.
    jump height by run speed; medium.) Rule: running faster gives more
    (height, score, a route), and a buffer (rings, health off until the
    escape) keeps reckless speed from ending the run. Check: the
    competent bot at top speed clears the level's main route; a slower
    bot also clears it.
14. **Losing progress for good is a niche, announced up front.** (Getting
    Over It, Jump King, Pizza Tower escape, Hollow Knight shade, Foddy;
    medium.) Rule: by default nothing is lost on death but time; a game
    that sends players back says so on its store page and title screen,
    and a retrievable loss (a shade, dropped gold) is the middle ground.
    Check: a death never removes an item needed to finish (the SKILL
    check), unless the brief names this design.

## Numbers to start from

| Item | Value | Source |
| --- | --- | --- |
| Jump height, full | 4.1 tiles standing to 5.2 running (Super Mario Bros.); 4.2 to 5.9 (Super Mario World); about 3.1 (Mega Man); about 6.2 tiles of 16 px, 100 px (Sonic); about 3.5 tiles of 8 px, 28 px (Celeste) | [1][15][59][53][29] *(computed)* |
| Jump in character heights | about 2.5 (Celeste, 28 of 11 px); about 2.6 (Sonic, 100 of 39 px) | [29][53][55] *(computed)* |
| Shortest hop, share of full | 35 % (Super Mario Bros.), 39 % (Sonic), about 20 % (Celeste) | [1][53][29] *(computed)* |
| Airtime, full jump | 0.88 to 0.97 s (Super Mario Bros.), about 1.0 s (Sonic), 0.67 s (Mega Man), about 0.63 s (Celeste) | [1][53][59][29] *(computed)* |
| Rise versus fall gravity | 451 held / 1,580 px/s² released or falling, 3.5× (Super Mario Bros.); 676 / 1,352, by button (Super Mario World); one gravity with a release cap at 240 px/s (Sonic) or a cut to 60 px/s (Mega Man); one gravity, half near the apex while held (Celeste) | [1][15][53][59][29] *(computed px/s²)* |
| Run speed and time to reach it | walk 90, run 150 px/s, about 0.75 s (Super Mario Bros.); 75 / 135 / 180 px/s, P-meter 0.93 s (Super Mario World); 360 px/s after 2.1 s (Sonic); 90 px/s after 0.09 s (Celeste); 82.5 px/s (Mega Man); 60 px/s fixed (Castlevania) | [1][15][53][29][59][62] *(computed)* |
| Braking | skid at twice acceleration, about 0.4 s from a run (Super Mario Bros.); deceleration 10.7× acceleration (Sonic) | [1][53] *(computed)* |
| Fall cap | 240 px/s, 15 tiles/s (Super Mario Bros., Super Mario World); 720 px/s (Mega Man 1–2), 420 (3–4); 160, 240 holding down, 20 / 30 tiles/s (Celeste) | [1][15][59][29] *(computed)* |
| Air control | none in facing, speed kept, capped at walk unless already faster (Super Mario Bros.); 0.65× (Celeste); 2× ground acceleration, drag x/32 near the apex (Sonic); none (Castlevania, Jump King) | [1][29][53][62][118] |
| Wall jump | detected within 3 px (code; the essay says 2), 130 px/s out, forced 0.16 s, slide from 20 px/s for 1.2 s (Celeste); 200 ms leeway (Super Meat Boy) | [29][31][46] |
| Dash | 240 px/s for 0.15 s, about 36 px, end 160 px/s, cooldown 0.2 s, refill on landing and room entry; 3-frame freeze | [29][33] |
| Climb stamina | 110; up 2.4 s, still 11 s, four climb-jumps per bar | [29] *(computed)* |
| Collect on safe ground | 9 frames (0.15 s) grounded; lost on death | [33] |
| Slopes | +0.125 × sin per frame walking; rolling 0.3125 down, 0.078 up; below 2.5 px/frame on a wall: fall off, 0.5 s input lock | [53] |
| Camera, Super Mario Bros. | no scroll until 80 of 256 px, full speed past 112; never left | [1] |
| Camera, Sonic | window 144–160 of 320 px; ground target 96 px from the top; air window ±32 px; 6 or 16 px/frame; look 104 up, 88 down | [54] |
| Camera, others | window about one jump high (Rastan, Rayman); speed-up point about 25 % off centre (Super Mario Bros.); forward focus 25 % of screen width (Defender); Celeste closes about 99 % of the gap per second, clamped to the room | [17][29] *(computed Celeste)* |
| Gap widths | Specter Knight max 5 tiles, intended 3–4, never 5–6, "can't" at 7–8; Super Mario Bros. max 4–10, most 2–3 | [72] |
| Platform thickness | avoid single-tile platforms | [72] |
| Level length | about 1 minute, about 12 screens, longest 32 (Super Mario Bros.); 26 ± 2 screens plus 6 secret (Shovel Knight), 25 (Mega Man); timers 160 / 120 / 80 s; 5 levels in about 5 minutes (N++); 8 chunks (Super Meat Boy Forever) | [4][71][1][50][47] *(computed timers)* |
| Rhythm groups and goals | 5, 10, 15 or 20 s (Launchpad); short goals about 30 s (Sonic) | [128][57] |
| Checkpoints | every room (Celeste); halfway page 4–7 (256 px pages), none in castles or World 8 (Super Mario Bros.); "every other screen" judged obsessive, 8 per level too easy (Shovel Knight); break for gems after 3 hits | [33][1][68][70] |
| Respawn | 0.6 s tween (Celeste); about 1.15 s plus loading (Celeste 64) | [29][41] *(computed)* |
| Assist offer | after 8 failures (Super Guide), after 8 lives (Super Kong); badges: over 20 | [13][102][23] (secondary for the counts) |
| Ability pacing | a new ability every 20–25 minutes (Ori) | [84] |
| Generated layout | 4 × 4 rooms of 10 × 8 tiles; path steps 40 / 40 / 20 % left / right / down; 5 × 3 obstacle chunks | [73][74] |
| Completion funnel | chapter 1 70.8 %, summit 34.6 %, first B-side 22.6 %, all C-sides 8.3 % (Celeste, Steam) | [40] |
| Clear rate by difficulty | −54 / −84 / −98 % against easy (Mario Maker 2) | [26] |
| Human jump success | > 30 % for designed jumps; 21.6 % for a running double jump or a moving take-off | [126] |
| Integration error | Euler apex 69.3 / 66.7 / 65.1 px at 30 / 60 / 144 fps for a 64 px design; exact with ½·a·Δt² | [124] *(computed)* |

## What does not transfer, and how to scale it down

- **Hundreds of screens and levels.** 700+ screens (Celeste), 300 levels
  (Super Meat Boy), 4,690 (N++) [34][45][52]. A small game: one screen
  per room, 8 to 15 rooms, three to five ideas through the
  introduce/develop/twist/conclude arc and one room combining them; a
  room takes 10 to 30 s for a good player *(inference, anchored on
  [4][57][128])*.
- **Years of hand-tuned controls.** Ori spent a year and a half [88];
  Celeste tuned by hand without unit tests [30]. Start from a table
  above, keep constants named, test them for regressions, and leave feel
  to a human playtest.
- **Subpixels and per-frame tables.** NES and Genesis values are
  1/16 or 1/256 px per frame. In a browser game use floats in px/s at a
  fixed step, convert once *(computed in the table)*, and scale by
  character size, not by screen size: jump about 2.5 character heights
  is the anchor [29][53] *(inference)*.
- **Scrolling cameras with tuned windows.** A small game uses rooms the
  size of the screen (no camera), or a window about a jump high with
  vertical snap on landing and a forward offset; both pass the landing
  check *(inference from [17][29])*.
- **Metroidvania worlds.** A small game: a hub with two or three
  branches and one or two movement abilities, each opening a gate seen
  earlier; the reachability test per ability set
  [91][135] *(inference for the size)*.
- **Generated platforming.** Keep Spelunky's skeleton at small scale: a
  grid of rooms, a guaranteed path, authored room templates with random
  chunks, a reach solver over every seed [73][74][134].
- **Music levels.** Need a composed track and a level drawn on its grid
  [103]; a small game can place hazards on a fixed tempo with a
  synthesised beat, or skip the idea.
- **Online makers and shared levels.** Out of scope; keep the one rule
  that transfers: a level cannot ship unless a bot (the maker in Mario
  Maker) clears it [27].
- **3D cameras and shadows.** Only two lessons transfer to 2D: the
  camera moves for the player [67], and a landing marker (a shadow or a
  line to the ground) when depth is ambiguous [42].
- **Punishing progress loss.** Only when the brief asks for it [115]
  [116]; never as a side effect of missing checkpoints.

## What the skill took

Recurring principles 1 to 14 as rules and checks in `platformer.md`:
the arc chosen during the jump and frame-rate-independent integration,
reach margins with a reach solver, the camera that shows the landing,
collision that never tunnels, sticks, or snags, cheap deaths with
frequent checkpoints, optional challenge over a gentle critical path,
rhythm groups with one new element and a rest, honest hazards,
generation that lays out a path first, reversible assist, abilities as
keys, momentum or tight control as a stated choice, speed with a
buffer, and progress loss only when announced. Numbers taken as
starting values: 2.5 character heights per jump, a 20 % to 40 % hop,
60 % to 80 % and 1.4 times the maximum gap, a checkpoint per screen,
about a second to respawn, a skip after eight deaths, rhythm groups of
5 to 30 s, and the small-game scale. `game-feel.md` now says releasing
jump cuts the rise, by any of three means, instead of stronger fall
gravity as the default.

## Rejected

- Sonic Physics Guide pages: refused automated reads; the disassembly
  used instead, and its values match the guide's published snippets.
- Game Maker's Toolkit Platformer Toolkit presets: itch.io refused,
  archive rate-limited; not used.
- Celeste's jump-buffer length and 320 × 180 screen size: not in the
  public `Player.cs` (input and engine classes are unpublished); the
  existing `game-feel.md` table relies on the screen size without a
  source here.
- Celeste "strawberries mean nothing" and one mechanic per chapter: fan
  and critic sources only.
- A "131 frames per Celeste death" figure: search summary only.
- N++ physics constants (gravity 6× lower while jump is held, fall damage
  above about 4.67 px/frame): a single-author community reimplementation
  not checked against the game.
- Super Meat Boy level length in seconds, dark-world and bandage
  rationale, and "duct tape physics": no developer page read.
- Data Crystal's Super Mario Bros. gravity values: conflict with the
  disassembly tables.
- Midway-flag position as a fraction for Super Mario World, NSMB and
  Wonder; Super Mario Bros. level lengths in pages; Odyssey moon density;
  "one idea per level" for 3D World: no primary source.
- Yasuhara's high route for experts and low route harder: attributed to
  another developer in an unreadable source.
- Mega Man "teach a hazard before it is dangerous", the Mega Man X intro
  stage and boss-weakness rationale from Inafune or Kitamura: no
  developer source read; critic video not used.
- Castlevania jump table from a ROM address and a developer account of
  the jump: snippets only; none exists for the designer.
- Hollow Knight bench spacing, ability-to-area map, boss telegraphs: no
  developer source; wikis refused.
- Ori's Ginso Tree escape design and a postmortem admitting it was too
  hard: snippet only; the read postmortem does not cover it.
- Shovel Knight's gold loss on death as a fraction: fan wiki only.
- Donkey Kong Country one-hit vehicle levels, KONG letters rationale, one
  gimmick per level: no developer quote found.
- Rayman invasion levels, Murfy, Teensies rationale: no developer source.
- Cuphead's randomised attack order and Simple Mode rationale: no
  developer source read.
- Jump King developer interview: the page was empty.
- Mourato 2014, Shaker AIIDE 2010, the Mario AI 2010 track paper, and the
  statistics of the respawn study [137]: full texts not reachable.
- A frame-rate-dependent jump in a shipped game (the Quake 125 fps
  effect): community wikis only.
- The original Higher-Order Fun site of [119]: TLS failure; an authorised
  repost read instead.

## Sources

| # | Title | Author/org | Evidence | Date | URL |
| --- | --- | --- | --- | --- | --- |
| 1 | SMBDIS.ASM: a comprehensive Super Mario Bros. disassembly | doppelganger | meas | 2012-11 | https://gist.githubusercontent.com/1wErt3r/4048722/raw |
| 2 | Super Mario Bros. game resources | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/NES/SuperMarioBros |
| 3 | smbpedia: movement | simplistic6502 | meas | read 2026-11-25 | https://simplistic6502.github.io/smb1_tll/smbpedia_movement.html |
| 4 | Iwata Asks: New Super Mario Bros. Wii, Vol. 2, 4. Adjusting the Map in a Daily Cycle | Nintendo | dev | 2009 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-2/4-Adjusting-the-Map-in-a-Daily-Cycle/4-Adjusting-the-Map-in-a-Daily-Cycle-233027.html |
| 5 | Iwata Asks: New Super Mario Bros. Wii, Vol. 2, 5. Applying a Single Idea to Both Land and Sky | Nintendo | dev | 2009 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-2/5-Applying-A-Single-Idea-To-Both-Land-And-Sky/5-Applying-A-Single-Idea-To-Both-Land-And-Sky-233080.html |
| 6 | Iwata Asks: Super Mario Bros. 25th Anniversary, Vol. 5, 4. Designing Levels Together | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Super-Mario-Bros-25th-Anniversary/Vol-5-Original-Super-Mario-Developers/4-Designing-Levels-Together/4-Designing-Levels-Together-212908.html |
| 7 | Iwata Asks: Super Mario Bros. 25th Anniversary, Vol. 4, 5. What Hasn't Changed in 25 Years | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Super-Mario-Bros-25th-Anniversary/Vol-4-The-Developers-2-/5-What-Hasn-t-Changed-in-25-Years/5-What-Hasn-t-Changed-in-25-Years-209846.html |
| 8 | Iwata Asks: Super Mario Bros. 25th Anniversary, Vol. 4, 6. Playing and Making Super Mario Bros. | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Super-Mario-Bros-25th-Anniversary/Vol-4-The-Developers-2-/6-Playing-and-Making-Super-Mario-Bros-/6-Playing-and-Making-Super-Mario-Bros-209904.html |
| 9 | Iwata Asks: Super Mario Bros. 25th Anniversary, Vol. 3, 5. Keep Moving Right to Reach the Goal | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Super-Mario-Bros-25th-Anniversary/Vol-3-The-Developers-1-/5-Keep-Moving-Right-to-Reach-the-Goal/5-Keep-Moving-Right-to-Reach-the-Goal-222252.html |
| 10 | Iwata Asks: New Super Mario Bros. Wii, Vol. 1, 9. The Correct Way to Enjoy an Action Game | Nintendo | dev | 2009 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-1/9-The-Correct-Way-to-Enjoy-An-Action-Game/9-The-Correct-Way-to-Enjoy-An-Action-Game-211131.html |
| 11 | Iwata Asks: New Super Mario Bros. Wii, Vol. 1, 5. Allowing Novices to See the Ending Too | Nintendo | dev | 2009 | https://nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-1/5-Allowing-Novices-To-See-the-Ending-Too/5-Allowing-Novices-To-See-the-Ending-Too-210912.html |
| 12 | Iwata Asks: New Super Mario Bros. Wii, Vol. 3, 4. The Peer-Evaluated Super Guide | Nintendo | dev | 2009 | https://nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-New-Super-Mario-Bros-Wii/Volume-3/4-The-Peer-Evaluated-Super-Guide/4-The-Peer-Evaluated-Super-Guide-219590.html |
| 13 | Super Guide | Super Mario Wiki | critic | read 2026-11-25 | https://www.mariowiki.com/Super_Guide |
| 14 | Super Mario Bros. 3 game resources | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/NES/SuperMarioBros3 |
| 15 | SMWDisX `bank_00.asm` | IsoFrieze | meas | read 2026-11-25 | https://raw.githubusercontent.com/IsoFrieze/SMWDisX/master/bank_00.asm |
| 16 | Super Mario World game resources | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/SNES/SuperMarioWorld |
| 17 | Scroll Back: The Theory and Practice of Cameras in Side-Scrollers | Itay Keren, Game Developer | dev | 2015-05-11 | https://www.gamedeveloper.com/design/scroll-back-the-theory-and-practice-of-cameras-in-side-scrollers |
| 18 | Iwata Asks: Super Mario 3D World, 1. Let's Put Everything In | Nintendo | dev | 2013 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Super-Mario-3D-World/Super-Mario-3D-World/1-Let-s-Put-Everything-In-/1-Let-s-Put-Everything-In--829449.html |
| 19 | Iwata Asks: Super Mario 3D World, 3. An Instinctively Good Feeling | Nintendo | dev | 2013 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Super-Mario-3D-World/Super-Mario-3D-World/3-An-Instinctively-Good-Feeling-/3-An-Instinctively-Good-Feeling--829583.html |
| 20 | Iwata Asks: Super Mario Galaxy, Vol. 2, 5. Easy for Beginners, Tough for Pros | Nintendo | dev | 2007 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Super-Mario-Galaxy/Volume-2-The-Developers/5-Easy-for-Beginners-Tough-for-Pros/5-Easy-for-Beginners-Tough-for-Pros-222714.html |
| 21 | Iwata Asks: Super Mario Galaxy, Vol. 1, 3. A Mario Even Beginners Can Play | Nintendo | dev | 2007 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Super-Mario-Galaxy/Volume-1-The-Producer-and-Director/3-A-Mario-Even-Beginners-Can-Play/3-A-Mario-Even-Beginners-Can-Play-230106.html |
| 22 | Ask the Developer Vol. 11: Super Mario Bros. Wonder, part 1 | Nintendo | dev | 2023-10-17 | https://nintendo.com/us/whatsnew/ask-the-developer-vol-11-super-mario-bros-wonder-part-1 |
| 23 | Ask the Developer Vol. 11: Super Mario Bros. Wonder, part 3 | Nintendo | dev | 2023-10 | https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-11-super-mario-bros-wonder-part-3/ |
| 24 | Ask the Developer Vol. 11: Super Mario Bros. Wonder, part 4 | Nintendo | dev | 2023-10 | https://www.nintendo.com/us/whatsnew/ask-the-developer-vol-11-super-mario-bros-wonder-part-4/ |
| 25 | Mario's developers on hat capture | Game Informer | dev | 2017-06-17 | https://www.gameinformer.com/b/news/archive/2017/06/17/marios-developers-on-hat-capture-and-peachs-love-for-mario.aspx |
| 26 | What Makes a Level Hard in Super Mario Maker 2? (arXiv:2507.21078) | Furia, Mocci | paper (preprint) | 2025-06 | https://arxiv.org/html/2507.21078v1 |
| 27 | Creating with (Un)Limited Possibilities: Super Mario Maker (Loading… 10(16)) | I. Lefebvre | paper | c. 2017 | https://loading.journals.publicknowledgeproject.org/index.php/loading/article/download/185/214/1150 |
| 28 | Super Mario Maker creator speaks out about super hard levels (Edge interview) | My Nintendo News | dev (second-hand) | 2015-10-11 | https://mynintendonews.com/2015/10/11/super-mario-maker-creator-speaks-out-about-super-hard-levels/ |
| 29 | Celeste `Player.cs` | Noel Berry, Maddy Thorson | meas | 2018 (read 2026-11-25) | https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Player.cs |
| 30 | Celeste player Readme | Noel Berry, Maddy Thorson | dev | 2018 | https://raw.githubusercontent.com/NoelFB/Celeste/master/Source/Player/Readme.md |
| 31 | Celeste & Forgiveness | Maddy Thorson | dev | n.d. | https://maddymakesgames.com/articles/celeste_and_forgiveness/index.html |
| 32 | Celeste & TowerFall Physics | Maddy Thorson | dev | n.d. | https://maddymakesgames.com/articles/celeste_and_towerfall_physics/index.html |
| 33 | PC Celeste 100% in 1:27:36.117 (submission 6555S) | fishmcmuffins, keylie et al., TASVideos | meas | 2019-12-01 | https://tasvideos.org/6555S |
| 34 | Celeste store page | Maddy Makes Games | dev | read 2026-11-25 | https://store.steampowered.com/app/504230/Celeste/ |
| 35 | Hello, and Farewell | Maddy Thorson, EXOK | dev | 2019-09-05 | https://exok.com/posts/2019-09-05-hello-and-farewell/ |
| 36 | The Making of Celeste Chapter 9 | Maddy Thorson, EXOK | dev | 2019-11-25 | https://exok.com/posts/2019-11-25-chapter-9-design/ |
| 37 | Celeste's assist mode (Thorson by e-mail) | Patrick Klepek, VICE | dev | 2018-02-07 | https://www.vice.com/en/article/d3w887/celeste-difficulty-assist-mode |
| 38 | Level Design Workshop: Designing Celeste (session abstract) | Matt (Maddy) Thorson, GDC | dev | 2017 | https://gdcvault.com/play/1024307/Level-Design-Workshop-Designing-Celeste |
| 39 | Software Engineering Daily 1691: EXOK Games (transcript) | Noel Berry | dev | 2024-06 | https://softwareengineeringdaily.com/wp-content/uploads/2024/06/SED1691-EXOK-Games.txt |
| 40 | Global achievement percentages, app 504230 | Steam Web API | meas | read 2026-11-25 | https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/?gameid=504230&format=json |
| 41 | Celeste 64 `Player.cs` and screen wipes | ExOK | meas | 2024 | https://raw.githubusercontent.com/ExOK/Celeste64/main/Source/Actors/Player.cs |
| 42 | Celeste 64 interview | Joel Couture, Game Developer | dev | 2024-04-25 | https://www.gamedeveloper.com/design/celeste-64-interview |
| 43 | Postmortem: Team Meat's Super Meat Boy | Team Meat, Game Developer | dev | 2011-04-14 | https://www.gamedeveloper.com/audio/postmortem-team-meat-s-i-super-meat-boy-i- |
| 44 | Super Meat Boy afterwords | Bryan Vore, Game Informer | dev | 2011-01-01 | https://gameinformer.com/b/news/archive/2011/01/01/super-meat-boy-afterwords.aspx |
| 45 | Super Meat Boy store page | Team Meat | dev | read 2026-11-25 | https://store.steampowered.com/app/40800/Super_Meat_Boy/ |
| 46 | HandmadeCon 2015: Tommy Refenes (episode guide index) | Handmade Hero | dev (paraphrased index) | 2015 | https://guide.handmadehero.org/hmcon/2015/01 |
| 47 | Super Meat Boy Forever interview | Shubhankar Parijat, GamingBolt | dev | 2021-01-18 | https://gamingbolt.com/super-meat-boy-forever-interview-controls-levels-story-and-more |
| 48 | N Tutorial A: collision detection and response | Metanet Software | dev | 2011 | https://www.metanetsoftware.com/technique/tutorialA.html |
| 49 | N Tutorial B: broad-phase collision | Metanet Software | dev | 2011 | https://www.metanetsoftware.com/technique/tutorialB.html |
| 50 | N++ level design (PlayStation Blog) | Mare Sheppard | dev | 2014-12-04 | https://blog.playstation.com/?p=145712 |
| 51 | GDC 2016: the secret to N++ level design | Daniel New, Thumbsticks | dev (talk report) | 2016-03-26 | https://www.thumbsticks.com/gdc-2016-the-secret-to-nplusplus-level-design/ |
| 52 | N++ store page | Metanet Software | dev | read 2026-11-25 | https://store.steampowered.com/app/230270/N_NPLUSPLUS/ |
| 53 | Sonic 1 disassembly, `_incObj/01 Sonic.asm` | Sonic Retro | meas | read 2026-11-25 | https://raw.githubusercontent.com/sonicretro/s1disasm/HEAD/_incObj/01%20Sonic.asm |
| 54 | Sonic 1 disassembly, `_inc/ScrollHoriz & ScrollVertical.asm` | Sonic Retro | meas | read 2026-11-25 | https://raw.githubusercontent.com/sonicretro/s1disasm/HEAD/_inc/ScrollHoriz%20%26%20ScrollVertical.asm |
| 55 | Sonic 1 disassembly, `_Constants.asm` | Sonic Retro | meas | read 2026-11-25 | https://raw.githubusercontent.com/sonicretro/s1disasm/HEAD/_Constants.asm |
| 56 | Sonic the Hedgehog game resources | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/Genesis/SonicTheHedgehog |
| 57 | Game design psychology: the full Hirokazu Yasuhara interview | Brandon Sheffield, Game Developer | dev | 2008-08-25 | https://www.gamedeveloper.com/design/game-design-psychology-the-full-hirokazu-yasuhara-interview |
| 58 | Sonic devs explain how competing with Mario influenced development | Alissa McAloon, Game Developer | dev (second-hand) | 2018-05-15 | https://gamedeveloper.com/design/-i-sonic-the-hedgehog-i-devs-explain-how-competing-with-mario-influenced-development |
| 59 | Rockman technical data | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/NES/Rockman/Data |
| 60 | Classic Mega Man design secrets that still hold up today | Christian Nutt, Game Developer | dev (second-hand) | 2016-02-10 | https://gamedeveloper.com/design/classic-i-mega-man-i-design-secrets-that-still-hold-up-today |
| 61 | Mega Man 2 director Akira Kitamura (interview report) | Verity Townsend, Automaton | dev (second-hand) | 2025-03-24 | https://automaton-media.com/en/wp-json/wp/v2/posts/46015 |
| 62 | Castlevania game resources | TASVideos | meas | read 2026-11-25 | https://tasvideos.org/GameResources/NES/Castlevania |
| 63 | Bad Controls: Castlevania | NaOH (nstbayless) | critic | 2017-07-26 | https://nstbayless.github.io/game-design/castlevania/2017/07/26/bad-controls-castlevania.html |
| 64 | SNES Classic developer interview Vol. 6: Kirby Super Star | Nintendo UK | dev | 2017-10-26 | https://www.nintendo.com/en-gb/News/2017/October/Nintendo-Classic-Mini-SNES-developer-interview-Volume-6-Kirby-Super-Star-1298937.html |
| 65 | Iwata Asks: Kirby's Epic Yarn, 3. I Want to Make a Fun Game | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Kirby-s-Epic-Yarn/Iwata-Asks-Kirby-s-Epic-Yarn/3-I-Want-to-Make-a-Fun-Game-/3-I-Want-to-Make-a-Fun-Game--207044.html |
| 66 | Iwata Asks: Kirby's Adventure Wii, 6. For Love of Kirby | Nintendo | dev | 2011 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Kirby-s-Adventure-Wii/Iwata-Asks-Kirby-s-Adventure-Wii/6-For-Love-of-Kirby/6-For-Love-of-Kirby-230414.html |
| 67 | Ask the Developer Vol. 4: Kirby and the Forgotten Land, part 2 | Nintendo | dev | 2022 | https://www.nintendo.com/ph/interview/arzg/02.html |
| 68 | Check Point Design | Yacht Club Games | dev | 2014-06-19 | https://www.yachtclubgames.com/blog/check-point-design |
| 69 | Breaking the NES | Yacht Club Games | dev | 2014-07-21 | https://www.yachtclubgames.com/blog/breaking-the-nes/ |
| 70 | Shovel Knight devs discuss co-op, pogo jumping and beyond | Tim Turi, Game Informer | dev | 2014-07-29 | https://www.gameinformer.com/b/features/archive/2014/07/29/shovel-knight-devs-discuss-co-op-pogo-jumping-and-beyond.aspx |
| 71 | How Shovel Knight's developers modernized NES game design (book excerpt) | David L. Craddock, Kotaku | dev | 2018-10-16 | https://kotaku.com/how-shovel-knights-developers-modernized-nes-game-desig-1829767941 |
| 72 | Specter of Torment level design deep dive (5 of 5) | Yacht Club Games | dev | 2020-01-21 | https://www.yachtclubgames.com/blog/specter-of-torment-level-design-deep-dive-5-of-5 |
| 73 | Spelunky Generator Lessons, part 1 | Darius Kazemi | meas | n.d. | https://tinysubversions.com/spelunkyGen/ |
| 74 | Spelunky Generator Lessons, part 2 | Darius Kazemi | meas | n.d. | https://tinysubversions.com/spelunkyGen2/ |
| 75 | Spelunky's procedural space | Darius Kazemi | meas, critic | 2009-09-29 | https://tinysubversions.com/2009/09/spelunkys-procedural-space/index.html |
| 76 | EXPLORER.GMK: an excerpt from the Spelunky book | Derek Yu, Game Developer | dev | 2016-03-23 | https://www.gamedeveloper.com/design/explorer-gmk-an-excerpt-from-the-spelunky-book |
| 77 | How Spelunky went from pixel game to console classic (book excerpt) | Luke Plunkett, Kotaku | dev | 2016-03-21 | https://kotaku.com/how-spelunky-went-from-pixel-game-to-console-classic-1766257956 |
| 78 | How Spelunky's designer set out to create complexity with simplicity | Alissa McAloon, Game Developer | dev | 2017-04-18 | https://www.gamedeveloper.com/design/how-i-spelunky-i-s-designer-set-out-to-create-complexity-with-simplicity |
| 79 | The Making of Hollow Knight | Game Informer | dev | 2018-10-16 | https://www.gameinformer.com/2018/10/16/the-making-of-hollow-knight |
| 80 | The makers of Hollow Knight are fine with players missing stuff | Kirk Hamilton, Kotaku | dev | 2018-09-02 | https://kotaku.com/the-makers-of-hollow-knight-are-fine-with-players-missi-1828721254 |
| 81 | When We Made… Hollow Knight | Marie Dealessandri, MCV/DEVELOP | dev | 2018-07-31 | https://mcvuk.com/when-we-made-hollow-knight/ |
| 82 | From Ludum Dare to Pharloom | Jini Maxwell, ACMI | dev | 2025-09-05 | https://www.acmi.net.au/stories-and-ideas/from-ludum-dare-to-pharloom/ |
| 83 | Silksong devs on difficulty | Ethan Gach, Kotaku | dev | 2025-09-18 | https://kotaku.com/silksong-devs-difficulty-elden-ring-team-cherry-interview-2000626850 |
| 84 | Parallel Modernization of the Metroidvania (quotes Mahler) | Echo Ziemba, Critical Video Game Studies | dev (second-hand) | 2025-12-08 | https://criticalvideogamestudies.com/?p=6246 |
| 85 | Soul Links in Ori and the Will of the Wisps didn't make sense | Imogen Donovan, VideoGamer | dev | 2020-03-09 | https://www.videogamer.com/soul-links-in-ori-and-the-will-of-the-wisps-didnt-make-sense-says-developer |
| 86 | Ori and the Will of the Wisps developer interview | Christopher Teuton, Screen Rant | dev | 2020-02-26 | https://screenrant.com/ori-and-the-will-of-the-wisps-developer-interview/ |
| 87 | Q&A: designing the gorgeous metroidvania Ori and the Will of the Wisps | John Harris, Game Developer | dev | 2020-05-18 | https://www.gamedeveloper.com/design/q-a-designing-the-gorgeous-metroidvania-i-ori-and-the-will-of-the-wisps-i- |
| 88 | Ori and the Will of the Wisps interview | Ian Dransfield, Film Stories | dev | 2020-02-24 | https://filmstories.co.uk/gaming/ori-and-the-will-of-the-wisps-interview-making-a-masterpiece/ |
| 89 | Postmortem: Moon Studios' Ori and the Blind Forest | Thomas Mahler, Game Developer | dev | 2015-05-05 | https://www.gamedeveloper.com/audio/postmortem-moon-studios-heartfelt-i-ori-and-the-blind-forest-i- |
| 90 | A multinational team bands together to create Ori and the Blind Forest | Ben Reeves, Game Informer | dev | 2014-12-22 | https://www.gameinformer.com/games/ori_and_the_blind_forest/b/pc/archive/2014/12/22/a-multinational-team-bands-together-to-create-ori-and-the-blind-forest.aspx |
| 91 | Father and S.O.N.: IGA talks Metroidvania | Leigh Alexander, Game Developer | dev | 2014-03-21 | https://gamedeveloper.com/design/father-and-s-o-n-iga-talks-metroidvania- |
| 92 | Castlevania's Koji Igarashi offers advice to today's Metroidvania devs | Christian Nutt, Game Developer | dev | 2015-03-12 | https://gamedeveloper.com/design/-i-castlevania-i-s-koji-igarashi-offers-advice-to-today-s-metroidvania-devs |
| 93 | Metroid Dread difficulty explained (Famitsu, translated) | Nintendo Everything | dev | 2022-01-22 | https://nintendoeverything.com/metroid-dread-difficulty-explaind-yoshio-sakamoto/ |
| 94 | Metroid Dread E.M.M.I. interview (Famitsu, translated) | Nintendo Everything | dev | 2022-01-30 | https://nintendoeverything.com/metroid-dread-hd-emmi-interview-yoshio-sakamoto/ |
| 95 | SNES Classic developer interview Vol. 3: Super Metroid | Nintendo UK | dev | 2017-09-28 | https://www.nintendo.com/en-gb/News/2017/September/Nintendo-Classic-Mini-SNES-developer-interview-Volume-3-Super-Metroid-1285309.html |
| 96 | The elegance of Metroid: Yoshio Sakamoto speaks | Christian Nutt, Game Developer | dev | 2010-04-23 | https://www.gamedeveloper.com/design/the-elegance-of-i-metroid-i-yoshio-sakamoto-speaks |
| 97 | Iwata Asks: Donkey Kong Country Returns, 4. White-knuckled Action | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Donkey-Kong-Country-Returns/Iwata-Asks-Donkey-Kong-Country-Returns/4-White-knuckled-Action/4-White-knuckled-Action-212480.html |
| 98 | Iwata Asks: Donkey Kong Country Returns, 2. The Magic Moment | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/Iwata-Asks/Iwata-Asks-Donkey-Kong-Country-Returns/Iwata-Asks-Donkey-Kong-Country-Returns/2-The-Magic-Moment/2-The-Magic-Moment-212364.html |
| 99 | Iwata Asks: Donkey Kong Country Returns, 6. Lots of Favourite Levels | Nintendo | dev | 2010 | https://www.nintendo.com/en-gb/en-gb/Iwata-Asks/Iwata-Asks-Donkey-Kong-Country-Returns/Iwata-Asks-Donkey-Kong-Country-Returns/6-Lots-of-Favourite-Levels/6-Lots-of-Favourite-Levels-212581.html |
| 100 | Donkey Kong Country collaborators talk difficulty, surprises | Alex Wawro, Game Developer | dev | 2014-02-20 | https://gamedeveloper.com/design/-i-donkey-kong-country-i-collaborators-talk-difficulty-surprises |
| 101 | GDC 2011: Retro talks moving from Metroid to Donkey Kong Country | Kyle Orland, Game Developer | dev (talk report) | 2011-03-03 | https://gamedeveloper.com/game-platforms/gdc-2011-retro-talks-moving-from-i-metroid-i-to-i-donkey-kong-country-i- |
| 102 | Donkey Kong Country Returns | Wikipedia (citing IGN 2010) | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Donkey_Kong_Country_Returns |
| 103 | Rayman: fun, sound, music — an interview with François Dumas | Wilfried Nass, Designing Sound | dev | 2017-12-06 | https://designingsound.org/2017/12/06/rayman-fun-sound-music-an-interview-with-francois-dumas/ |
| 104 | Rayman Legends Retold audio director on the music levels | Scott McCrae, TechRadar | dev | 2026-06-03 | https://www.techradar.com/gaming/it-instantly-gives-you-a-smile-because-you-know-the-track-rayman-legends-retold-audio-director-breaks-down-iconic-music-levels |
| 105 | The evolutionary process of building Rayman Origins | William Audureau, Game Developer | dev | 2011-12-05 | https://www.gamedeveloper.com/design/the-evolutionary-process-of-building-i-rayman-origins-i- |
| 106 | Remaking Rayman: camera, character, controls | Chris McEntee, Game Developer | dev | 2012-10-09 | https://gamedeveloper.com/design/remaking-i-rayman-i-camera-character-controls |
| 107 | The Musical Box #27: game music level design | Marcelo Martins, Game Developer | critic | 2015-03-09 | https://gamedeveloper.com/audio/the-musical-box-27-game-music-level-design |
| 108 | We spoke to Cuphead's developers | Brodie Gibbons, Press Start | dev | 2023-09-28 | https://press-start.com.au/features/2023/09/28/we-spoke-to-cupheads-developers-about-the-games-success-and-the-xbox-anniversary-update/ |
| 109 | Cuphead: why no boss health bars (Edge quote) | GoNintendo | dev (second-hand) | n.d. | https://gonintendo.com/comments/6169 |
| 110 | Cuphead developers talk cut bosses | Heather Alexandra, Kotaku | dev | 2017-11-03 | https://kotaku.com/cuphead-developers-talk-cut-bosses-and-whats-in-the-cup-1820126327 |
| 111 | How speedy implementation shaped Pizza Tower | Joel Couture, Game Developer | dev | 2023-04-20 | https://www.gamedeveloper.com/design/how-speedy-implementation-high-paced-platformer-pizza-tower |
| 112 | An interview with the developer of Pizza Tower | CM30, Gaming Reinvented | dev | 2019-02-01 | https://gamingreinvented.com/interview/an-interview-with-the-developer-of-wario-land-successor-pizza-tower |
| 113 | Interview: Jonas Kærlev, A Hat in Time | Paul James, Player2 | dev | 2017-03-13 | https://www.player2.net.au/2017/03/interview-jonas-kaerlev-a-hat-in-time/ |
| 114 | Road to the IGF: Adam Robinson-Yu's A Short Hike | Joel Couture, Game Developer | dev | 2020-02-21 | https://www.gamedeveloper.com/disciplines/road-to-the-igf-adam-robinson-yu-s-i-a-short-hike-i- |
| 115 | Getting Over It with Bennett Foddy store page | Bennett Foddy | dev | read 2026-11-25 | https://store.steampowered.com/app/240720/Getting_Over_It_with_Bennett_Foddy/ |
| 116 | Designer interview: the aesthetics of frustration in Getting Over It | Alex Wiltshire, Game Developer | dev | 2018-01-05 | https://www.gamedeveloper.com/design/designer-interview-the-aesthetics-of-frustration-in-i-getting-over-it-i- |
| 117 | Eleven Flavors of Frustration | Bennett Foddy | dev | 2017-01-16 | https://www.foddy.net/2017/01/eleven-flavors-of-frustration/ |
| 118 | Jump King store page | Nexile | dev | read 2026-11-25 | https://store.steampowered.com/app/1061090/Jump_King/ |
| 119 | The guide to implementing 2D platformers (authorised repost) | Rodrigo Monteiro; Emanuele Feronato | dev (tutorial) | 2012-05-24 | https://emanueleferonato.com/?p=5498 |
| 120 | Ghost collisions | Erin Catto, Box2D | dev | 2020-06 | https://box2d.org/posts/2020/06/ghost-collisions/ |
| 121 | Box2D simulation documentation (continuous collision) | Box2D | dev | read 2026-11-25 | https://box2d.org/documentation/md_simulation.html |
| 122 | Fix Your Timestep! | Glenn Fiedler | dev | 2004-06-10 | https://gafferongames.com/post/fix_your_timestep/ |
| 123 | 2D character controller getting stuck on walls | Unity Discussions | critic (forum) | 2014–2018 | https://discussions.unity.com/t/2d-character-controller-getting-stuck-on-walls/117289 |
| 124 | Math for Game Programmers: Building a Better Jump (slides) | J. Kyle Pittman, GDC | dev | 2016 | http://www.mathforgameprogrammers.com/gdc2016/GDC2016_Pittman_Kyle_BuildingABetterJump.pdf |
| 125 | Measuring Difficulty in Platform Videogames (Interacção 2010) | Mourato, dos Santos | paper | 2010 | https://diglib7.eg.org/bitstream/handle/10.2312/pt20101177/173-180.pdf |
| 126 | An Integrated Framework for AI Assisted Level Design in 2D Platformers | Aramini, Lanzi, Loiacono | paper (preprint) | 2018 | https://arxiv.org/pdf/1804.09153 |
| 127 | A Framework for Analysis of 2D Platformer Levels (Sandbox 2008) | Smith, Cha, Whitehead | paper | 2008 | https://expressiveintelligence.github.io/papers/smith-sandbox-08.pdf |
| 128 | Rhythm-Based Level Generation for 2D Platformers (FDG 2009) | Smith, Treanor, Whitehead, Mateas | paper | 2009 | https://expressiveintelligence.github.io/papers/smith-fdg-09.pdf |
| 129 | Analyzing the Expressive Range of a Level Generator (PCG 2010) | Smith, Whitehead | paper | 2010 | https://www.pcgworkshop.com/archive/smith2010analyzing.pdf |
| 130 | The Evolution of Fun: Automatic Level Design through Challenge Modeling (ICCC 2010) | Sorenson, Pasquier | paper | 2010 | https://metacreation.net/s/2010-The_evolution_of_fun_Automatic_level_design_through_challenge_modeling-Sorenson_N_and_Pasquier_.pdf |
| 131 | Modeling Player Experience in Super Mario Bros (CIG 2009) | Pedersen, Togelius, Yannakakis | paper | 2009 | https://www.um.edu.mt/library/oar/bitstream/123456789/22955/1/Modeling_player_experience_in_Super_Mario_Bros.pdf |
| 132 | Feature Analysis for Modeling Game Content Quality (CIG 2011) | Shaker, Yannakakis, Togelius | paper | 2011 | https://www.um.edu.mt/library/oar/bitstream/123456789/22927/1/CIG11-final.pdf |
| 133 | The Mario AI Championship 2009–2012 | Togelius, Shaker, Karakovskiy, Yannakakis | paper | 2013 | https://www.um.edu.mt/library/oar/bitstream/123456789/29888/1/The_Mario_AI_championship_2009-2012_2013.pdf |
| 134 | Super Mario as a String | Summerville, Mateas | paper (preprint) | 2016 | https://arxiv.org/pdf/1603.00930 |
| 135 | Adventures in Level Design: Generating Missions and Spaces (PCG 2010) | Joris Dormans | paper | 2010 | https://www.pcgworkshop.com/archive/dormans2010adventures.pdf |
| 136 | Graceful Failure (checkpoints versus restarts) | Huber, Auer, Gashaj, Moeller, Ninaus | paper (preprint) | 2025-10-27 | https://api.osf.io/v2/preprints/vx6pr_v1/ |
| 137 | Die-r Consequences (IEEE CoG 2021), abstract | Cuerdo, Mahajan, Melcer | paper (abstract) | 2021 | https://api.semanticscholar.org/graph/v1/paper/DOI:10.1109/COG52621.2021.9618894?fields=title,abstract,authors,year,openAccessPdf |
| 138 | Game Accessibility Guidelines, full list | Game Accessibility Guidelines | guide | read 2026-11-25 | https://gameaccessibilityguidelines.com/full-list/ |
| 139 | Celeste assist mode (example) | Game Accessibility Guidelines | guide | read 2026-11-25 | https://gameaccessibilityguidelines.com/celeste-assist-mode |
| 140 | Play2Code: GUI agents for continual game generation | Huang et al. | paper (preprint) | 2026-05 | https://arxiv.org/pdf/2605.28258 |
| 141 | OpenGame | Jiang et al. | paper (preprint) | 2026-04 | https://arxiv.org/pdf/2604.18394 |
| 142 | CEGame-Bench | (arXiv:2610.26098) | paper (preprint) | 2026-10 | https://arxiv.org/pdf/2610.26098 |
