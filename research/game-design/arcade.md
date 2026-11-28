# Arcade games

Question: what do acclaimed arcade games teach a coding agent that
designs or builds one? Arcade here means short sessions, score attack,
lives or a single life, escalating difficulty, one-more-go restarts and
readable threats. It shaped the skill's
[`references/arcade.md`](../../skills/game-design/references/arcade.md)
(no game names there) and goes past `game-feel.md`
(movement, impact, shake and freeze numbers), `levels-and-puzzles.md`
(authored levels) and `systems.md` (builds, choice health) into the
genre's own decisions: the run, the ramp, the score, the death and the
restart. Researched November 2026 (sources read 2026-11-25).

Confidence: **high** = developer account plus code or a second source;
**medium** = one developer account or code alone; **low** = secondary or
inferred. Evidence: **dev** = developer account (talk, interview,
postmortem, translated developer book); **meas** = measured (disassembly,
emulator or shipped source, or a wiki that documents values read from the
game); **critic** = critic, journalist, encyclopedia or community
commentary; **paper** = peer-reviewed research or a preprint. Inference is
marked *(inference)*. Numbers computed here from read constants are marked
*(computed)*.

Several Japanese developer interviews (Cave, Toaplan, Raizing) are cited
through the translator's own forum postings, because the translation site
refused automated reads. ZUN is translated here from the Japanese
original. GDC Vault recordings were not read; talks are cited through
press reports.

## Per game

### Pac-Man (Namco, Toru Iwatani)
- **Ghosts differ by targeting rule, not by speed.** Blinky targets
  Pac-Man's tile; Pinky 4 tiles ahead (an overflow bug makes it 4 up and
  4 left when facing up); Inky doubles the vector from Blinky to the tile
  2 ahead; Clyde chases beyond 8 tiles and retreats to his corner inside
  8 [1]. Four simple rules give four readable personalities. high, meas.
- **Attacks come in waves with rests.** Scatter/chase on level 1: scatter
  7, chase 20, scatter 7, chase 20, scatter 5, chase 20, scatter 5, then
  chase for good; from level 5 the first scatters shorten to 5 s [1].
  Iwatani: "attack then disperse"; "When a human being is constantly
  under attack like this, he becomes discouraged" [6] (second-hand).
  high, meas + dev.
- **Mode changes are shown.** Ghosts reverse direction on most mode
  switches, "a visual indicator of their behavior changing" [1]; ghost
  eyes look toward a turn before it happens [7]. high, meas + dev.
- **Difficulty is a per-level table, not a curve, and it has breathers.**
  Speeds as % of maximum, Pac-Man/ghost: 80/75 on level 1, 90/85 on 2–4,
  100/95 on 5–20, 90/95 from 21; ghosts in the tunnel 40–50 %; each dot
  stops Pac-Man for one frame, an energizer three [1]. Frightened time
  6, 5, 4, 3, 2 s on levels 1–5, back up to 5 s on levels 6 and 10 and
  3 s on 14, none from 19 [2]. Blinky's "Cruise Elroy" speed-up triggers
  at 20 dots left on level 1, 120 from level 19 [2]. high, meas.
- **A fixed curve fails some players.** Iwatani: "a set difficulty curve
  would not be enough to cover the entire range of people"; he wanted
  real-time adjustment from player mistakes and ran out of time; "we had
  to remind ourselves not to sacrifice the game's simplicity" [4]. The
  power pellet that "turn[s] the tables" was the biggest change in
  development; tuning speeds late "made quite an impact" [5]. high, dev.
- **Patterns work because randomness is reseeded.** Frightened ghosts
  turn by a PRNG reset to the same seed at each level start and each
  lost life, so they "always choos[e] the same paths" [1]. high, meas.
- **Scoring doubles inside a risk window.** Dot 10, energizer 50 (244 per
  maze), ghosts in one energizer 200, 400, 800, 1,600; fruit 100 to 5,000
  by level, after 70 and 170 dots, for 9 to 10 s [1]. high, meas.
- **The level-256 split screen** is a one-byte overflow in the fruit
  drawing routine [1]. Operator settings: lives 1/2/3/5 (default 3),
  bonus life at 10,000/15,000/20,000/none (default 10,000) [3]. The
  attract-mode demo shows which ghost catches Pac-Man per difficulty
  setting [1]. high, meas.

### Space Invaders (Taito, Tomohiro Nishikado)
- **Fewer enemies, faster march.** The code moves one alien per
  interrupt, so the rack moves more often as aliens die; the march-sound
  delay falls with the count (for example 52 at 50 aliens, 5 at 1) [8].
  Midway: the speed-up "was just a function of the way the machine
  worked" [9]. Nishikado: "Making a game that gets harder and harder is
  something I always kept in my mind" [10]; left to him, it "would have
  been a far easier game" [11]. high, meas + dev.
- **Enemy fire scales with the player's score.** Reload delay steps from
  0x30 to 0x08 at score thresholds, shots speed up under 9 aliens, one
  shot type spawns "right over the player" [8]. Each new wave starts
  lower [8]. high, meas.
- **The mystery ship pays a learnable table.** Its score table (50 to
  300) advances per player shot and wraps after 15 entries, so 300
  recurs every 15 shots [8]. Extra ship at 1,500 (1,000 by DIP) [8].
  high, meas.

### Galaga (Namco)
- **Risk pays double.** Enemies score double when diving: bee 50/100,
  butterfly 80/160, boss 150 in formation and 400 to 1,600 diving with
  escorts [12]. The dual fighter: let the boss capture a ship, free it,
  fly two (double fire, double target) [12]. Challenging stages pay 100
  per enemy or 10,000 for all 40; stage 1 enemies do not fire [12].
  medium, meas (reference compilation).
- **Extends are front-loaded.** Factory default 20K, 70K, then every
  70K; 3 lives; with 5 starting ships the thresholds move up [13].
  high, meas.

### Defender and Robotron: 2084 (Williams, Eugene Jarvis)
- **Brutal works only if fast.** Defender averaged "less than 37 seconds"
  per play [15]. A quarter's play is "a buck every two or three minutes"
  for a returning player; "The action has got to hit you in the face"
  [19]. "Simple, hot, and deep", deep meaning "always challenging but
  never impossible" [20]. high, dev.
- **Rescue chains escalate and reset.** Robotron: the first human rescued
  is worth 1,000, each next one 1,000 more up to 5,000; the value resets
  on a lost life or a new board; bonus man every 25,000 on most machines
  [16]. Defender pays a per-humanoid bonus at wave end of ×100 rising to
  ×500 by wave 5; losing all humanoids changes the game (the planet
  explodes) [14]. medium, critic + meas.
- **Confinement and variety of threat.** "Robotron is a game about
  confinement"; a prototype without a fire button "was too
  passive-aggressive... We needed to kill things!" [17]. Early builds were
  too easy, so grunt counts went to about 128, and grunts speed up as
  their numbers fall [18]. Waves alternate types: brains every fifth
  wave, a hundred-grunt wave every ninth [16]. high, dev + critic.

### Asteroids (Atari, Ed Logg)
- **The threat escalates with score.** The large saucer gives way to the
  small one at 30,000; saucer intervals shorten to a floor; rocks per
  wave rise by 2 to a cap of 11; a bonus ship every 10,000 [21].
  high, meas.
- **Exploits get patched by aiming threats at the camper.** Atari's tech
  tip against lurking: the small saucer now "fires immediately in the
  direction of the player" instead of after one-sixth of the screen [22].
  high, meas.
- **The high-score table with initials.** "YOUR SCORE IS ONE OF THE TEN
  BEST / PLEASE ENTER YOUR INITIALS", three letters chosen with rotate
  and confirmed with hyperspace [21]; called "arguably the first" modern
  table, after Sea Wolf's single "high score" (1976) and Star Fire's
  initials (1979) [29]. high, meas + critic.

### Donkey Kong (Nintendo)
- **The kill screen is arithmetic overflow.** Bonus timer = level × 10 +
  40 in one byte; level 22 wraps to 4, too short to finish [23]. Barrel
  jumps 100, 300 or 500 for one, two or three barrels [23]. medium,
  meas (reference).
- **Difficulty plateaus at level 5.** Bonus timer, obstacle speed and
  count and "wild" barrels stop rising at level 5 and hold to 21 [24].
  Default 3 lives, bonus life at 7,000 [25]. medium, critic + meas.

### Missile Command (Atari)
- **A sawtooth ramp and a rising multiplier.** Per wave: ICBM counts 12,
  15, 18, 12, 16, 14, 17, 10, ... (up and down, not a line); smart bombs
  from wave 6; score multiplier 1× on waves 1–2 up to 6× from wave 11;
  ICBM speed stops rising at wave 15; waves 20 on repeat wave 19 [26].
  high, meas.

### Golden-age systems around play
- **A credit buys 90 to 120 seconds.** Logg: "it was expected to get
  90-120 seconds for your play"; Atari field-tested earnings against
  other games [27]. Marble Madness was "a four minute game", the top
  earner for 6 weeks before falling off [28]. high, dev.
- **Mastery ends earnings.** Players "would get really good at the game,
  and play for longer and longer", so revenue dropped; speed-up kits were
  the fix [7]. Nishikado: long sessions would not please sales [10].
  high, dev.
- **Operators tune lives and extends.** Starting lives default to 3 in
  every DIP table read (range 1 to 6); first extends sit at 1,500
  (Space Invaders), 7,000 (Donkey Kong), 10,000 (Pac-Man, Asteroids),
  20,000 (Galaga), 25,000 (Robotron) [3][8][13][16][21][25]. high, meas.
- **Continues came later.** The first arcade continue is credited to
  Fantasy (early 1980s); countdowns of 10 to 20 s; some home ports limit
  credits "as a way of preserving the challenge" [30]. No developer
  account of why found. low, critic.

### Tetris Guideline (The Tetris Company)
- **A modern Tetris is a specification.** 10 × 20 field with a 20-row
  buffer; spawn above the visible field and step down at once; lock
  delay 0.5 s with up to 15 move or rotate resets; recommended DAS
  10 frames (167 ms), ARR 2 frames (33 ms), ARE 6 frames (100 ms); hold
  once per piece; up to 6 next pieces; a ghost piece "at all times";
  fixed colours per piece; Marathon, Sprint and Ultra modes [32].
  high, meas.
- **The 7-bag bounds droughts and floods.** Each bag deals all 7 pieces in
  random order: at most 12 pieces between two I pieces, at most 4 S/Z in
  a row [33]. With memoryless random, a given piece is missing from 12
  draws 15.7 % of the time and from 30 draws 1 % *(computed)*. A long
  S/Z run ends any game without hold or preview [35]. TGM's history
  randomizer prevents floods better and droughts slightly worse [34].
  high, meas.
- **Rotation forgives.** SRS tries 5 positions per rotation (the basic
  one and 4 kicks) and fails only if all are blocked [36]. Infinity
  (unlimited lock resets) "actually breaks Tetris", so most games since
  2007 cap resets at 15 [40]. high, meas + critic.
- **Scoring rewards the hard clear.** Single 100, Double 300, Triple 500,
  Tetris 800, T-spin Double 1,200, T-spin Triple 1,600, all × level;
  back-to-back difficult clears × 1.5; combo 50 × combo × level; soft
  drop 1 per cell, hard drop 2 [37]. A T-spin needs a rotation as the
  last move and 3 of 4 diagonal corners filled [38]. high, meas.
- **Speed is the ramp.** Seconds per row = (0.8 − (level − 1) × 0.007)
  ^ (level − 1): 1 row per second at level 1, 0.26 G at 10, 2.36 G at 15;
  a level every 10 lines; Marathon usually ends at level 15 [39].
  Ultra is 2 or 3 minutes; Sprint is 40 lines against the clock [42].
  high, meas.
- **Why short modes and hold.** Henk Rogers: hold helps "the beginner
  player get into the game"; short modes because "people want to have
  more action in less time... two minutes of intense Tetris play" [53].
  Pajitnov: "There was no scoring, no levels. But I started playing and
  I couldn't stop" [54]. medium, dev.

### NES Tetris (Nintendo)
- **The older rules.** Frames per row 48 at level 0 down to 1 at level
  29; DAS 16 frames then every 6; no lock delay, no wall kick, no hard
  drop, no hold, one next piece; scoring 40/100/300/1,200 × (level + 1)
  [43][44]. The randomizer rerolls once on a repeat, giving 13.8 % to
  14.7 % per piece [44]. high, meas.
- **Level 29 was meant as the end.** Players passed it with hypertapping
  (over 10 taps per second) and rolling (up to 30 shifts per second); the
  game crashes from level 155 because the score routine overruns a frame
  [45][46]. Competitive play gives both players the same piece sequence
  [45]. high, meas + critic.

### Tetris The Grand Master (Arika)
- **Speed, then delays.** Gravity rises to 1 G at level 251 and 20 G
  (a piece lands the frame it spawns) at 500; TGM1 delays: ARE 30, DAS 16,
  lock 30, line clear 41 frames [47]. TGM2 Death starts at 20 G and
  tightens lock delay from 30 to 15 frames and ARE from 18 to 6 [48];
  TGM3 Shirase goes to 8 frames, while NES-era games have no separate
  lock timer at all [41].
  A time gate ends the run with credits if level 500 is reached after
  3:25 [48]. The first piece is never S, Z or O [49]. high, meas.

### Falling-block versus play (Tetris 99, Puyo Puyo, Tetris Effect)
- **Incoming pressure is queued and shown.** Garbage waits in a queue the
  player can cancel with clears; in Tetris 99 pending lines "change
  colour to indicate how close [they are] to appearing" [50]. Puyo shows
  incoming nuisance as icons from 1 to 1,440 [51]. Tetris Effect offers
  a plain skin "for improved visibility" [52]. high, meas.

### Toaplan and Raizing (precursors of Cave)
- **Slow ship, slow bullets, readable.** Tiger Heli: "We wanted beginners
  to be able to see the bullets clearly, so making the bullet speed
  slower was important"; a faster ship forces faster bullets [67]. On
  one more go: "make you want to play it again after you died, and make
  you think you could get just a little further" [67]. high, dev.
- **Unfair deaths stop replays.** Tatsujin's ground enemies do not fire
  at point-blank range: "If the player's deaths weren't satisfying, he
  wouldn't want to play again"; patterns "too easy to learn... become
  boring" [67]. high, dev.
- **The three-minute credit.** "We were told to make our games so that
  'One credit for 3 minutes'"; loops extended the game for experts [67].
  Raizing: a loop takes "about 30 minutes"; human-shaped ships were
  avoided because "the hit box would be hard to understand" [68].
  high, dev.
- **Slow and dense, or fast and few.** Ikeda at Toaplan (1993): "we
  slowed down the bullet speed but increased the onscreen bullet count"
  [67]. Mushihimesama later offered both: an Original mode with fewer,
  fast bullets and a Maniac mode with more [64][65]. high, dev + meas.

### Cave (DonPachi, DoDonPachi, DaiOuJou, Espgaluda, SaiDaiOuJou)
- **The player's hitbox is a few pixels.** DoDonPachi 6 × 7 px at rest,
  4 × 7 moving sideways [58]; DaiOuJou 6 × 7 (White Label), 4 × 6 (Black
  Label) [60]; DonPachi 9 × 10 px in Japan but 11 × 14 to 13 × 18 in other
  regions [59]. high, meas.
- **Backgrounds yield to bullets.** Cave's background artist: "Our games
  use a lot of pink, blue, and colorful bullet patterns, so I try not to
  use those colors in the backgrounds. I also avoid using the orange
  colors of explosions" [63]. high, dev.
- **Difficulty is set on a three-minute slice after a location test**
  [63]. "Analyze the spots where you died", then watch replays of better
  players [63]. high, dev.
- **Chains are kept alive by killing.** A gauge drains when nothing dies;
  a shot kill refills it, a laser kill half; an empty gauge drops the
  chain to 0 [58][60][61]. Extends at 6M and 20M (DoDonPachi), 10M and
  30M (DaiOuJou); bombs refill to a stock on death [58][60]. high, meas.
- **Slow-down as a mode.** Espgaluda's Kakusei turns all bullets pink and
  slows them, paid from a meter; hit while active, an automatic barrier
  costs half the meter [66]. high, meas.
- **Rank, and making it visible.** DonPachi's rank sums stage, loop,
  survival time, lives, power, bombs and best chain, capped at 63 [59].
  DaiOuJou raises rank with each Hyper and lowers it only on bombing in
  Hyper or dying [60]. SaiDaiOuJou aimed at "making the status of the
  rank... transparent to the player", added auto-bomb, and tuned for "if
  I had done just a little better in that spot, I could have made it!"
  [62]. high, meas + dev.
- **A second loop is earned.** Loop 2 opens after a one-credit clear with
  at most 2 deaths, or a max chain, or all hidden bees [58][60].
  high, meas.

### Battle Garegga (Raizing, Shinobu Yagawa)
- **Rank as income.** Yagawa: rank exists "because income at the arcades
  is equivalent with the amount of time one spends playing" [63]. Rank
  rises every frame, per shot fired and per item collected, and falls on
  death, more with fewer lives left (1.92 to 5.77 rank points) [69][70].
  Players learn to die on purpose and avoid power-ups *(inference from
  [70])*. high, dev + meas.

### Ikaruga and Radiant Silvergun (Treasure)
- **Polarity turns dodging into a puzzle.** Same-colour bullets are
  absorbed (100 pts each, every 10 charge one homing laser, up to 12);
  three same-colour kills make a chain whose bonus doubles from 100 to
  25,600 and resets on a wrong colour, a death or a new stage; extends at
  3M then every 5M; most placement is fixed [71]. Maegawa: "if we make it
  too easy then it defeats the whole purpose of it being a fun puzzle to
  solve" [72]. high, meas + dev.
- **Fixed weapons, slow bullets.** Radiant Silvergun chains three kills
  of one colour up to 100,000 [73]; Iuchi fixed each weapon to a finger
  and "slowed the bullets down" so dense fire could be read [74] (a
  translation of a translation). medium, dev + meas.

### Touhou Project (ZUN)
- **The hitbox is shown when precision matters.** About 5 × 5 px; holding
  the focus key slows the ship and draws the hitbox as a dot [75];
  4 × 4 to 7 × 7 px by character later, the same dot for all [77].
  high, meas.
- **A last-moment save window.** A bomb within 6 frames after a hit
  (about 0.1 s) cancels the death; 8 frames (about 0.133 s) in every game
  since 2007 [76][77]. high, meas.
- **Risk is paid in score.** A graze (a bullet passing close) pays 500
  [76], later 2,000 to 4,000 [75], once per bullet; items collected higher
  on screen are worth more, and above a line they auto-collect at full
  value, below it 20 to 50 % [75]. Spell-card bonuses decay each frame
  [75]. Extends at 10M, 20M, 40M, 60M [76] or at item counts [75].
  high, meas.
- **Deaths the player accepts.** ZUN: "at the moment of the miss, every
  player can understand the solution... the goal is deaths the player
  accepts"; a death that does not tell "I moved too much" or "I moved
  too late" is not acceptable; if a pattern makes him angry, it goes
  [78]. high, dev.
- **Randomness with a shape.** Random spreads have set percentages per
  direction and mostly aim at the player; "I don't want them to feel it
  was bad luck"; difficulty "is often misunderstood as more or faster
  bullets" [78]. medium, dev.
- **Hidden rank, then dropped.** Embodiment of Scarlet Devil's rank
  rises with survival time and items and falls 16 on a hit; at maximum
  up to 4× the bullets and 2× the speed [76]; Mountain of Faith leaves it
  effectively unused [77]. high, meas.
- **Session lengths.** Arcades "1 play = 3 minutes"; a Normal clear 30 to
  40 minutes, Extra 15 to 20, "20 minutes is just right" [78].
  medium, dev.

### Geometry Wars (Bizarre Creations)
- **The multiplier is the risk.** It rises with kills and is lost on a
  hit [79]; Geometry Wars 2's geoms (pickups dropped by kills) raise it
  and make players "play a bit more aggressively, taking more chances"
  [80][81]. medium, critic + dev.
- **Modes from one constraint each.** Deadline 3 minutes ("a similar
  amount of time" for everyone), King (fire only inside zones), Pacifism
  (no shooting), Waves, Sequence (20 levels of 30 s) [80][81]. The
  friends ranking shows during play [80]. medium, dev + critic.
- **Readable by sound and shadow.** Each enemy has its own spawn sound;
  shadows under objects keep the eye on game elements [82]. Difficulty
  comes from how and where enemies appear, not from bullets [83].
  medium, dev (paraphrased).

### Pac-Man Championship Edition and DX (Namco Bandai)
- **A five-minute score attack.** Championship mode lasts 5 minutes;
  speed rises with score and falls on a death; clearing one half of the
  maze opens a fruit that replaces it [85]. "We wanted to have the game be
  short and full of action and excitement"; "the only things we should
  be changing are the game tempo and the map design" [86]. medium,
  dev + critic.
- **Help without a menu.** DX slows time automatically when a ghost is
  close, to help beginners while veterans keep tense chases; bombs send
  ghosts home at the cost of multiplier and speed [87]. medium, critic.

### Nex Machina (Housemarque)
- **Spectacle under budget.** "Each effect... needs to be very carefully
  crafted to achieve a balance between spectacle and readability"; "The
  player's attention is a very valuable commodity" [88]. "You need to be
  able to read each situation in less than a second"; no stretch lasts
  more than 15 to 30 seconds without change [89]. medium, dev.

### Super Hexagon (Terry Cavanagh)
- **Restart costs nothing.** "You just go right back into it... it
  doesn't feel like a loss"; the music restarts at a random place [90].
  Survive 60 s to finish a level; the end is one word, "Wonderful" [91].
  medium, dev.
- **A learnable pattern library.** "The whole mode is about training you
  to recognize the things that happen and how to react" [90]. Tuned to
  the designer's own reflexes [92]. medium, dev.

### Super Meat Boy and Trackmania (restart design)
- **Without lives, the penalty is restart time.** "The penalty for death
  basically turned into the amount of time you took to restart"; "Remove
  lives, reduce respawn time, keep the levels short and keep the goal
  always in sight" [93][94]. After a clear, every attempt replays at once
  so players see they are "getting better through their own actions"
  [94]. high, dev.
- **Respawn and a ghost.** Trackmania: "allow easy respawn and
  improvement"; the player races a ghost of their best run [95].
  medium, dev.

### Devil Daggers (Sorath)
- **One life, time as score, a fixed script.** Death on any contact; time
  survived is the score; replays download from the leaderboard [97].
  Spawn times are identical every run; after the script, an end loop
  repeats faster each wave (each tick gains 0.0020833 s per wave); large
  enemies emerge about 3 s after spawning [98]. Each enemy type has a
  continuous sound that locates it off screen [97]. medium, meas + critic.

### Downwell (Ojiro Fumoto)
- **One verb that attacks and moves.** Left, right, jump-and-fire;
  gunboots kill and lift [99]. Ammo refills on landing because a delayed
  refill "broke the tempo"; combos (kills without landing) came from
  playtesters and stayed as optional depth [99][100]. Runs take 5 to 20
  minutes [100]. medium, dev.

### Vlambeer (Nuclear Throne, Super Crate Box)
- **Against camping.** Super Crate Box makes each score point (a crate)
  swap in a random weapon, to "stop players from camping"; skill is
  filtering an overwhelming screen [102]. The screenshake talk includes
  a "33% chance of enemies exploding harmlessly on death" [101].
  medium, dev.

### Vampire Survivors (poncle)
- **The inversion: the player attacks automatically, density is the
  ramp.** Mad Forest's minimum enemies and spawn interval: 15 every 1.0 s
  at 0:00, 100 every 0.1 s at 15:00, 300 at 29:00; a boss every 5 minutes;
  at 30:00 the screen clears and the Reaper ends the run [103]. Level 2
  needs 5 XP, then 10 more per level to 20, each offering 3 or 4 choices
  [104]. Prototyped in an HTML5 engine [105]. medium, meas + dev.

### Canabalt (Adam Saltsman)
- **Difficulty is the player's speed, and generation follows it.** Start
  100 px/s, accelerate 50, 30, 20, 10 px/s² in bands up to 800 px/s;
  max gap about 2/3 of speed; building widths from the gap; a crate costs
  30 % speed [106]. "It always makes sure that jumps are achievable",
  reacting instantly to the speed change [107]. Difficulty moved from
  distance to speed, so crates let players lower it [108]. high, dev.
- **Look-ahead against reaction time.** A 480 px wide view gives 0.6 s of
  sight at 800 px/s against about 0.3 s of reflex; hitbox 12 × 14 in a
  24 × 24 sprite, 8 px of ledge forgiveness [106]. high, dev.
- **One unfair death undoes fairness.** After an update a platform
  vanished on landing: "Before this update Canabalt was fair. After the
  update, it wasn't" [109]. low, critic.

### Flappy Bird (Dong Nguyen) and its clones
- **Hard on purpose, short sessions.** "Designed to play in a few minutes
  when you are relaxed"; an easier version was boring; one point per pipe,
  medals at 10, 20, 30, 40 [110]. medium, dev + critic.
- **Clone constants.** A popular clone using the original sprites: 288 ×
  512 px at 30 fps; flap −9 px/frame, gravity +1, max fall 10, pipes move
  5 px/frame with a 120 px gap, gap centre random in 20 to 80 % of the
  height [111]. The original's constants were not found. medium, meas.

### Jetpack Joyride and Halfbrick
- **Missions give goals beyond distance.** Three missions shown at a
  time, from 30 seconds to over 30 minutes; one tap from results to play
  [112]. One button for players with no experience, built for ad breaks
  and train rides [113]. "Quick retry loops are key"; sessions of three
  minutes or less [96]. medium, dev + critic.

### Peggle and pinball
- **Celebrate the end.** Peggle cut the goal from every peg to 25 because
  "getting the last peg was super frustrating"; Extreme Fever, from
  pachinko, was made "as dramatic as possible"; random elements that were
  "too random" were cut [114]. medium, dev.
- **The replay score adjusts itself.** A pinball patent keeps the last
  128 scores and sets the replay (free game) score so about a target
  share of games earn it (10 % suggested), re-evaluating every 32 or more
  games [115]. medium, meas.

### Daily challenges and leaderboards
- **One seed per day, one attempt.** Spelunky's daily: "if you die at any
  point, then you can't retry"; everyone plays the same levels; players
  treat the main mode as practice and play more carefully [116]. A daily
  needs only "a shared seed, and that it changes every day", "one of the
  easiest 'big' features... to implement" [117]. Variants: unlimited
  attempts keep the best (abusable by watching videos), or practice plus
  one live attempt [117]. Shared boards turn solo games into "shared
  experiences" [118]. medium, dev + critic.
- **Near-me boards.** "Players get lost mid-table"; friends' boards work
  better [84]. A study comparing relative (ranks just above and below)
  and absolute boards found no performance difference; offering the
  choice was appreciated [119]. medium, critic + paper.

## Research

- **Survival analysis of Flappy Bird variants [120][121].** Fixed
  difficulty gives a constant hazard per obstacle, so scores fall off
  exponentially; gap size, gravity and jump speed are playable only in a
  narrow band; impossible variants are culled by running a perfect bot
  first; measured human timing error 36 to 61 ms, reaction 288 ms [120].
  In 175 million plays the hazard falls as players learn; the first pipe
  is easier, producing a score spike at 1; a ramp gives a linear hazard,
  and a gentle start makes a score of 3 to 5 likelier than 0, "a small
  success at the start" [121]. paper.
- **Failing then winning rates highest [31].** 85 players of a Pac-Man and
  Snake hybrid: those who failed some and then finished rated it best;
  players who blamed themselves rated it higher than those who blamed
  the game. paper.
- **Near-misses [122].** A near-miss message gave a stronger urge to
  continue than a plain loss, and more frustration (n = 56). The effect is
  modest and comes from gambling research. paper.
- **Expert Tetris [55][56][57].** Rotating to think rises then falls with
  skill; experts above 100,000 points barely do it [55]. Optimal
  placement is NP-complete even with the sequence known [56]. Falling
  speed 20 squares/s cut performance against 6.7 [57]. paper.
- **What agent-made games get wrong [123]–[129].** Best configuration 76.9 %
  usable but 20.2 % excellent over 111 browser game tasks; unusable games
  failed to start or end, deadlocked, broke core input, or got win and
  loss logic wrong (a Tetris whose target score did not advance the
  level) [123]. UI overlap or off-screen elements in 15.2 % of 1,455 runs;
  of features implemented but failing at runtime, 16 % were wrong state
  transitions and 25 % missing or unclear feedback [124]. Lost global
  state (freezes, games that never end), re-implemented engine systems,
  broken wiring between files [125]. Unresponsive controls, missing state
  transitions and wrong jump arcs are invisible to code inspection and
  found by playing [126]. High code scores, low visual and dynamic play
  scores [127]. A multi-agent Tetris was playable only on the 10th
  attempt and still did not clear rows, from a spec that asked for no
  lock delay [128]; single-prompt Tetris clones had pieces falling at
  full speed after a drop and the down key scrolling the page [129].
  paper + critic.

## Recurring principles

Ranked by games sharing them, then evidence.

1. **Every death is readable and the player's fault.** (Touhou, Toaplan,
   Raizing, Cave, Canabalt, Pac-Man, Nex Machina, Juul's study; high.)
   Rule: the cause of a death is visible in the frame before it and
   points to a different move; no threat fires at point-blank range or
   appears where the player stands; the player's hurtbox is smaller than
   the sprite and shown when precision matters. Check: for each death in
   a bot run, log the killer, its age on screen and its distance at
   spawn; fail if any killer was visible for less than a set minimum
   (start from 0.3 s, a reflex [106][120]) or spawned inside a safe
   radius *(inference)*.
2. **Difficulty rises fast, then plateaus, in waves with rests.**
   (Pac-Man, Donkey Kong, Missile Command, Asteroids, Space Invaders,
   Devil Daggers, Vampire Survivors, Tetris, TGM; high.) Rule: a curve
   per run in data: a steep first few minutes, a plateau, then pressure
   from speed or density; within a stage, attack and rest alternate
   (scatter and chase, sawtooth wave sizes, breather levels). Check: the
   competent bot's time to death grows with skill but not without bound;
   log threat count per 10 s and assert both rises and drops.
3. **Score rewards the risky act; a multiplier is lost on a mistake.**
   (Galaga, Robotron, Defender, Pac-Man, Geometry Wars, Ikaruga, Cave,
   Touhou, Tetris, Downwell, Missile Command; high.) Rule: survival alone
   gives a low score; points double for closeness, timing or chaining
   (diving enemies, graze, items taken high, chains that double, back to
   back); a death or a break resets the chain. Check: a cautious bot
   survives longer but scores less than a risk-taking bot of the same
   skill; every scoring rule fires in a logged run.
4. **The restart is near instant and the run is short.** (Super Hexagon,
   Super Meat Boy, Halfbrick, Trackmania, Tiger Heli, Flappy Bird,
   Golden-age credits; high.) Rule: from death to control again in about
   a second, one key, no menu; a first run lasts 90 to 120 s for a new
   player [27], a full run minutes, not hours. Check: scripted death then
   restart; measure frames from death to accepted input; the median
   random-bot run and the competent-bot run fall in the stated lengths.
5. **Randomness is bounded so patterns can be learned.** (Tetris 7-bag,
   TGM, Pac-Man reseed, ZUN's shaped spreads, Devil Daggers script,
   Super Hexagon patterns, Ikaruga fixed layouts; high.) Rule: random
   draws come from a bag or a history, spreads from set shapes, spawns
   from authored patterns placed by seed; one seed reproduces a run.
   Check: over 10,000 draws, the longest gap per type stays under the
   stated cap; the same seed and input give the same run.
6. **Threats announce themselves; mode changes show.** (Pac-Man reversal
   and eyes, Geometry Wars and Devil Daggers spawn sounds, Tetris 99
   garbage colour, Puyo queue, Jetpack missile warning; high.) Rule:
   each enemy type and each state change has its own look and sound
   before it can hurt. Check: every spawn and mode change logs a cue
   before the first frame it can damage; the SKILL wind-up check covers
   the timing.
7. **Readability beats spectacle.** (Cave, Toaplan, Raizing, Housemarque,
   Geometry Wars, Tetris Effect; high.) Rule: bullet colours are reserved
   and absent from backgrounds and explosions; slow dense fire or fast
   sparse fire, not fast dense; effects never hide threats; a plain mode
   exists. Check: render a frame at peak density with effects on;
   threats keep 3:1 contrast against everything behind them; effects
   never cover a threat's pixels for more than a frame *(inference)*.
8. **Generation guarantees the run can be survived.** (Canabalt, Flappy
   Bird studies, Space Invaders' column shot as counterexample; high.)
   Rule: generated obstacles are checked against current speed and the
   player's physics, not the run's start values. Check: a perfect bot
   (no timing error) survives every seed to the stated length; a bot
   with 50 ms timing error does not [120] *(inference for the threshold)*.
9. **Lives and extends shape the session.** (Pac-Man, Galaga, Space
   Invaders, Donkey Kong, Asteroids, Robotron, Cave, Touhou, Ikaruga;
   high.) Rule: 3 lives by default, a first extend early in a good first
   run, later ones rarer; a death refills defence (bombs) to a floor.
   Check: the competent bot earns the first extend in its first run; the
   random bot does not *(inference)*.
10. **Dynamic difficulty is visible, or absent.** (Cave rank, Garegga,
    Scarlet Devil, Pac-Man CE, Canabalt crates, Iwatani; medium.) Rule:
    hidden rank was an arcade income device and players gamed it; modern
    arcade games show what changes and let the player steer it (speed
    with score, slower after a death, a crate that slows). Check: any
    adaptive value has a meter or a stated rule in the notes; a bot that
    dies on purpose does not score more.
11. **The first moments are an easy win.** (Galaga stage 1, Flappy Bird's
    first pipe, TGM's first piece, Pac-Man level 1 speeds, Juul; medium.)
    Rule: the opening rewards a first try before the ramp starts. Check:
    the random bot scores above zero in most runs [121].
12. **A shared seed and a visible best make the next run matter.**
    (Spelunky daily, Caveblazers, OlliOlli, Devil Daggers replays,
    Trackmania ghosts, Super Meat Boy replay, Asteroids initials,
    Geometry Wars friends; medium.) Rule: a local top-ten with initials
    and the run's seed; optionally a daily seed from the date with one
    counted attempt; a replay is the seed plus the input log. Check: a
    replay of a logged run reproduces its score exactly.
13. **A known genre is a specification.** (Tetris Guideline, NES rules as
    the naive default, agent-made clones [123][128][129]; medium.) Rule:
    a clone of a known game takes the genre's modern rule set (for
    falling blocks: lock delay, kicks, bag, hold, ghost, DAS) unless the
    brief says otherwise. Check: a test per listed rule, run through the
    harness, not only in code.

## Numbers to start from

| Item | Value | Source |
| --- | --- | --- |
| Play per credit (golden age) | 90 to 120 s expected; Defender under 37 s average; a returning player "every two or three minutes" | [27][15][19] |
| Difficulty tuned on | a 3-minute slice of play | [63] |
| Short modes | Ultra 2 or 3 min; Sprint 40 lines; Geometry Wars Deadline 3 min; Pac-Man CE 5 or 10 min; Super Hexagon 60 s per level | [42][80][85][91] |
| Full runs | Downwell 5 to 20 min; shmup loop ~30 min; Touhou 30 to 40 min (Extra 15 to 20); Vampire Survivors 30 min | [100][68][78][103] |
| No change longer than | 15 to 30 s; a situation read in under 1 s | [89] |
| Starting lives | 3 default; operator range 1 to 6 | [3][13][22][25] |
| First extend | 1,500 (Invaders), 7,000 (DK), 10,000 (Pac-Man, Asteroids every 10,000), 20K then 70K and every 70K (Galaga), every 25,000 (Robotron) | [8][25][3][21][13][16] |
| Pac-Man points per maze | 2,600 from dots and energizers, up to 12,000 more from ghosts | [1] *(computed)* |
| Attack and rest | scatter 7, chase 20, 7, 20, 5, 20, 5 s, then chase (Pac-Man L1) | [1] |
| Power window | 6 s on level 1, 1 s by level 9, breathers back to 5 s on levels 6 and 10 | [2] |
| Player vs chaser speed | 80 / 75 % (L1), 100 / 95 % (L5–20); chasers 40 to 50 % in a tunnel | [1] |
| Ramp plateau | Pac-Man and Donkey Kong at level 5; Missile Command speed at wave 15; Asteroids 11 rocks | [1][24][26][21] |
| Score multiplier per wave | 1× to 6× by wave 11 (Missile Command) | [26] |
| Escalating chains | ghosts 200, 400, 800, 1,600; rescues 1,000 to 5,000 reset on death; Ikaruga 100 doubling to 25,600 | [1][16][71] |
| Diving bonus | 2× for an enemy attacking (Galaga) | [12] |
| Graze | 500 per bullet (2002); 2,000 to 4,000 (2004), once per bullet | [76][75] |
| Collection height | full value above a line, 20 to 50 % below | [75] |
| Player hitbox | 6 × 7 px (DoDonPachi), 4 × 6 (DaiOuJou BL), about 5 × 5 (Touhou); 12 × 14 in a 24 × 24 sprite (Canabalt) | [58][60][75][106] |
| Last-moment bomb | 6 frames (0.1 s), later 8 frames (0.133 s) | [76][77] |
| Rank extremes | up to 4× bullets and 2× bullet speed (Scarlet Devil) | [76] |
| Falling blocks: lock delay | 0.5 s, 15 resets | [32][40] |
| Falling blocks: input | DAS 167 ms, ARR 33 ms, ARE 100 ms (Guideline); NES DAS 16 frames then 6 | [32][43] |
| Falling blocks: preview, hold | up to 6 next; hold once per piece; ghost always | [32] |
| Falling blocks: gravity | 1 row/s at level 1; 0.26 G (~16 rows/s) at 10; 2.36 G at 15; 20 G at TGM level 500 | [39][47] *(computed rows/s)* |
| Falling blocks: score | 100 / 300 / 500 / 800 × level; T-spin double 1,200; back-to-back × 1.5; combo 50 × n × level | [37] |
| Falling blocks: randomizer | 7-bag: at most 12 pieces between two of a kind; pure random: missing 12 draws 15.7 % | [33] *(computed)* |
| Runner speed | 100 to 800 px/s, acceleration 50 down to 10 px/s² by band; stumble −30 % | [106] |
| Runner gaps | max gap ≈ 2/3 of speed (px per px/s); look-ahead 0.6 s at top speed against ~0.3 s reflex | [106] |
| Human timing | error 36 to 61 ms; reaction 288 ms | [120] |
| Flappy clone | 30 fps; flap −9, gravity +1, max fall 10 px/frame; pipe 5 px/frame; gap 120 of 512 px | [111] |
| Density ramp | 15 enemies, spawn every 1.0 s at start; every 0.1 s by 15 min; boss every 5 min (Vampire Survivors) | [103] |
| End loop | the same spawn script, each pass faster (Devil Daggers) | [98] |
| Spawn emerge | large enemies emerge ~3 s after the spawn cue | [98] |
| Daily | one shared seed per day; one counted attempt | [116][117] |
| Replay score | set so ~10 % of games earn it, from the last 128 scores | [115] |

## What does not transfer, and how to scale it down

- **Coin economics.** Hidden rank, brutal openings and second loops
  served earnings per minute [7][63][67]. A browser game has no coin: keep
  the 90 to 120 s first run, drop hidden rank, show any adaptive value.
- **Continues and credits.** Drop credit-feeding; a run ends, the restart
  is one key, and progress lives in the high-score table, not in a
  continue *(inference)*.
- **Operator DIP switches.** Become named constants and, at most, an easy
  and a normal setting in a menu (lives and first extend) [3][13].
- **Online leaderboards and daily servers.** A small game: a local
  top-ten with three initials and the seed, kept in browser storage; a
  daily seed from the date, one counted attempt per day stored locally;
  no server. Replays come free from the harness: seed plus input log.
- **Attract mode.** The competent bot plays the demo on the title screen
  and shows a threat catching it, as Pac-Man's demo does [1]
  *(inference)*.
- **30-minute loops and 5 stages of authored bullet patterns.** A small
  game: one escalating arena or 3 to 5 short stages, 3 to 6 enemy types,
  each with its own sound and silhouette, a run of 2 to 5 minutes for a
  good player *(inference, anchored on [27][85][91])*.
- **Pixel hitboxes at 240-pixel resolutions.** Scale by the ratio of the
  player sprite: hurtbox about half the sprite's width, as Canabalt's
  12 of 24 [106] and Cave's few pixels on a larger ship suggest
  *(inference)*.
- **Full Tetris Guideline.** A small clone keeps 7-bag, SRS kicks, 0.5 s
  lock delay with 15 resets, DAS and ARR, hold, ghost, 3 previews and the
  line-clear table; T-spin detection and back-to-back are optional
  depth; versus garbage is out *(inference from [32][37])*.
- **Hundreds of thousands of plays for tuning.** Replace with seeded bot
  runs: a perfect bot proves the run survivable, bots with 0 to 60 ms
  timing error map the difficulty, as Isaksen did [120].

## What the skill took

Recurring principles 1 to 13 as rules and checks in `arcade.md`: the
readable death and its killer log, the ramp with rests, risk-scored
chains, the one-second restart, bounded randomness, announced threats,
reserved threat colours, survivable generation, lives and extends,
visible adaptive difficulty, the easy opening, the local table with
seeds and replays, and the genre's modern rule set for a clone. Numbers
taken as starting values: the 90 to 120 s first run, 3 lives, the attack
and rest timing, doubling chains and the 2× attacking bonus, the
half-width hurtbox, the falling-block constants, the 0.6 s look-ahead,
and the 0.3 s visibility minimum. `game-feel.md` now separates the
player's smaller hurtbox from threats' hitboxes, which match what is
drawn.

## Rejected

- shmuplations.com pages read directly: bot challenge; the same
  translations used from the translator's forum posts.
- Geometry Wars multiplier and extend thresholds, spawn distance from the
  player: only conflicting secondary sources; Eurogamer interview not
  read.
- Super Hexagon rotation speeds, pattern count and restart time: no
  source.
- Flappy Bird's original physics constants: no decompilation found; clone
  values used and labelled.
- Celeste and Super Meat Boy measured respawn times ("<0.5 s"): unsourced
  blogs.
- Downwell combo thresholds, Jetpack Joyride missile warning timing,
  pinball ball-save defaults: search snippets only, pages refused.
- Mobile session length by genre (GameAnalytics 2019): summary snippet
  only.
- "1 to 3 minutes per credit" from a design-skills site: unsourced; Logg
  used instead.
- An Iwatani report saying one ghost moves randomly: contradicts the
  measured Clyde rule [1].
- Space Invaders "23rd shot" mystery-ship trick: offset not verified; only
  the 15-shot wrap.
- Pac-Man intermission placement, Galaga challenging-stage cadence,
  Defender extend interval: not verified.
- Hunicke's dynamic difficulty study, Aponte and colleagues' difficulty
  papers: full text not available.
- Arika developer quotes, Pajitnov's "order out of chaos": pages refused or
  missing.
- A 2026 preprint comparing pure random with 7-bag: page refused.
- Temple Run origin details: snippet only.
- A gamedev forum list of what makes a Tetris clone frustrating: page
  refused.

## Sources

| # | Title | Author/org | Evidence | Date | URL |
| --- | --- | --- | --- | --- | --- |
| 1 | The Pac-Man Dossier | Jamey Pittman, Game Developer | meas | 2009-02-23 | https://www.gamedeveloper.com/design/the-pac-man-dossier |
| 2 | The Pac-Man Dossier (full site, Table A.1) | Jamey Pittman | meas | read 2026-11-25 | https://pacman.holenet.info/ |
| 3 | MAME `pacman.cpp` input ports | MAME team | meas | read 2026-11-25 | https://raw.githubusercontent.com/mamedev/mame/master/src/mame/pacman/pacman.cpp |
| 4 | Postmortem: Pac-Man | Toru Iwatani, Game Developer | dev | 2005 (reprint 2015-05-22) | https://gamedeveloper.com/audio/postmortem-i-pac-man-i-iwatani-s-rhapsody-in-yellow |
| 5 | Pac-Man's creator on the legacy, pizza and the future | Ben Reeves, Game Informer | dev | 2020-06-19 | https://www.gameinformer.com/index.php/classic/2020/06/19/pac-mans-creator-on-the-legacy-pizza-and-the-future |
| 6 | Toru Iwatani, 1986 (Programmers at Work, quoted in a comment) | Susan Lammers | dev (second-hand) | 1986 (comment 2010) | https://programmersatwork.wordpress.com/toru-iwatani-1986-pacman-designer/ |
| 7 | Upgrade kits, lawsuits and Lite-Brite: how Ms. Pac-Man was made | Alex Wawro, Game Developer (Steve Golson GDC talk) | dev | 2016-03-16 | https://gamedeveloper.com/business/upgrade-kits-lawsuits-and-lite-brite-how-i-ms-pac-man-i-was-made |
| 8 | Space Invaders annotated disassembly | Computer Archeology | meas | read 2026-11-25 | https://www.computerarcheology.com/Arcade/SpaceInvaders/Code.html |
| 9 | Space Invaders (IEEE Spectrum, Dec 1982) | Carol Truxal | dev (Midway) | 1982 (2022-01-29) | https://spectrum.ieee.org/space-invaders/particle-3 |
| 10 | How Tomohiro Nishikado created Space Invaders | Dean Takahashi, GamesBeat | dev | 2024-09-24 | https://gamesbeat.com/how-tomohiro-nishikado-created-space-invaders-46-years-ago-exclusive-interview/ |
| 11 | Space Invaders creator says he would have made it far easier | Owen Good, Kotaku | dev (quote) | 2013-10-20 | https://kotaku.com/space-invaders-creator-says-he-would-have-made-it-far-1448706509 |
| 12 | Galaga | Arcade-History | meas (reference) | read 2026-11-25 | https://www.arcade-history.com/game/898/ |
| 13 | MAME `galaga.cpp` | MAME team | meas | read 2026-11-25 | https://raw.githubusercontent.com/mamedev/mame/master/src/mame/namco/galaga.cpp |
| 14 | Defender | Arcade-History | meas (reference) | read 2026-11-25 | https://www.arcade-history.com/game/614/ |
| 15 | Interview: Eugene Jarvis | Arcade Attack | dev | 2016-02-01 | https://www.arcadeattack.co.uk/interview-eugene-jarvis |
| 16 | Mastering Robotron: 2084 | Owen Linzmayer, Creative Computing Video & Arcade Games | critic | 1983 | https://www.atarimagazines.com/cva/v1n1/masteringrobotron.php |
| 17 | The singularity beckons: a classic Robotron: 2084 postmortem | Mike Rose, Game Developer | dev | 2014-03-20 | https://gamedeveloper.com/design/the-singularity-beckons-a-classic-i-robotron-2084-i-postmortem |
| 18 | Robotron: 2084 creator breaks down the arcade classic | Jeff Cork, Game Informer | dev | 2014-03-20 | https://gameinformer.com/b/news/archive/2014/03/20/robotron-2084-creator-eugene-jarvis-breaks-down-the-arcade-classic |
| 19 | Eugeneology: an interview with Eugene Jarvis | Brandon Sheffield, Game Developer | dev | 2007-05-18 | https://www.gamedeveloper.com/production/eugeneology-an-interview-with-eugene-jarvis |
| 20 | Defender dev Eugene Jarvis on the bright future of arcade games | Game Developer | dev | 2016-06-22 | https://www.gamedeveloper.com/business/-i-defender-i-dev-eugene-jarvis-on-the-bright-future-of-arcade-games |
| 21 | Asteroids annotated disassembly | Computer Archeology | meas | read 2026-11-25 | https://www.computerarcheology.com/Arcade/Asteroids/Code.html |
| 22 | MAME `asteroid.cpp` (with Atari tech tip) | MAME team | meas | read 2026-11-25 | https://raw.githubusercontent.com/mamedev/mame/master/src/mame/atari/asteroid.cpp |
| 23 | Donkey Kong easter eggs and kill screen | Atari Compendium | meas (reference) | read 2026-11-25 | https://ataricompendium.com/game_library/easter_eggs/arcade/arcadedonkeykong.html |
| 24 | Understanding pace | Donkey Blog | critic | 2012-11 | https://donkeykongblog.blogspot.com/2012/11/understanding-pace.html |
| 25 | MAME `dkong.cpp` | MAME team | meas | read 2026-11-25 | https://raw.githubusercontent.com/mamedev/mame/master/src/mame/nintendo/dkong.cpp |
| 26 | Missile Command wave guide | Andy McFadden | meas | 2021 | https://6502disassembly.com/va-missile-command/wave-guide.html |
| 27 | Director's Cut: Ed Logg | Matt Helgeson, Game Informer | dev | 2012-08-10 | https://gameinformer.com/b/features/archive/2012/08/10/ed-logg-interview |
| 28 | GDC 2011: Mark Cerny discusses Marble Madness | Kyle Orland, Game Developer | dev | 2011-03-04 | https://www.gamedeveloper.com/game-platforms/gdc-2011-mark-cerny-discusses-i-marble-madness-i-turbulent-development |
| 29 | The history of the first video game high score | Aaron Greenbaum, Den of Geek | critic | 2022-07-12 | https://www.denofgeek.com/games/first-video-game-high-score-invented-history |
| 30 | Continue (video gaming) | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Continue_(video_gaming) |
| 31 | Fear of Failing? The Many Meanings of Difficulty in Video Games | Jesper Juul | paper | 2009 | https://www.jesperjuul.net/text/fearoffailing/ |
| 32 | Tetris Guideline | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Tetris_Guideline |
| 33 | Random Generator | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Random_Generator |
| 34 | Randomizer theory | colour_thief, TetrisConcept forum | meas | 2007-01 | https://tetrisconcept.net/threads/randomizer-theory.512/ |
| 35 | Deadly piece sequence (citing Burgiel 1997) | Hard Drop wiki | meas | read 2026-11-25 | https://harddrop.com/wiki/Deadly_piece_sequence |
| 36 | Super Rotation System | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Super_Rotation_System |
| 37 | Scoring | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Scoring |
| 38 | T-Spin | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/T-Spin |
| 39 | Marathon | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Marathon |
| 40 | Infinity | TetrisWiki | meas, critic | read 2026-11-25 | https://tetris.wiki/Infinity |
| 41 | Lock delay | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Lock_delay |
| 42 | Ultra; Sprint | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Ultra https://tetris.wiki/Sprint |
| 43 | Tetris (NES, Nintendo) | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Tetris_(NES,_Nintendo) |
| 44 | Applying Artificial Intelligence to Nintendo Tetris | meatfighter.com | meas | read 2026-11-25 | https://meatfighter.com/nintendotetrisai/ |
| 45 | Tetris (NES video game) | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Tetris_(NES_video_game) |
| 46 | Nintendo NES Tetris bugs and mechanics explained | negative-seven | meas | read 2026-11-25 | https://negative-seven.github.io/tetris_explained |
| 47 | Tetris The Grand Master | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Tetris_The_Grand_Master |
| 48 | Tetris The Absolute The Grand Master 2 | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Tetris_The_Absolute_The_Grand_Master_2 |
| 49 | TGM randomizer | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/TGM_randomizer |
| 50 | Garbage; Tetris 99 | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Garbage https://tetris.wiki/Tetris_99 |
| 51 | Nuisance queue | Puyo Nexus | meas | read 2026-11-25 | https://puyonexus.com/wiki/Garbage_queue |
| 52 | Tetris Effect | TetrisWiki | meas | read 2026-11-25 | https://tetris.wiki/Tetris_Effect |
| 53 | Tetris from the Top: an interview with Henk Rogers | Jonathan Metts, Nintendo World Report | dev | 2006-04-06 | https://www.nintendoworldreport.com/interview/11267 |
| 54 | Tetris still taunts: the game's legacy 30 years later | Francesca Trianni, TIME | dev (quote) | 2014-06-06 | https://time.com/2833988/tetris-anniversary/ |
| 55 | Use of Complementary Actions Decreases with Expertise (CogSci 33) | Destefano, Lindstedt, Gray | paper | 2011 | https://escholarship.org/uc/item/44k7g3vm |
| 56 | Tetris is Hard, Even to Approximate | Demaine, Hohenberger, Liben-Nowell | paper | 2002 | https://arxiv.org/abs/cs/0210020 |
| 57 | Frontiers in Human Neuroscience 10:223 (Tetris demand) | Ewing, Fairclough, Gilleade | paper | 2016 | https://pmc.ncbi.nlm.nih.gov/articles/PMC4870503 |
| 58 | DoDonPachi | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/DoDonPachi |
| 59 | DonPachi | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Donpachi |
| 60 | DoDonPachi DaiOuJou | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/DoDonPachi_DaiOuJou |
| 61 | DoDonPachi DaiFukkatsu | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/DoDonPachi_DaiFukkatsu |
| 62 | SaiDaiOuJou interview (Arcadia, translated) | Daisuke Koizumi; trans. blackoak | dev | 2012-06 | https://shmups.system11.org/viewtopic.php?p=884904 |
| 63 | Cave Shooting History (translated excerpts) | Cave staff; trans. blackoak | dev | 2010 (posted 2012-06-01) | https://shmups.system11.org/viewtopic.php?t=41649 |
| 64 | Mushihimesama HD and SDOJ Famitsu interview (translated) | Cave staff; trans. blackoak | dev | c. 2011 | https://shmups.system11.org/viewtopic.php?t=41442 |
| 65 | Mushihimesama | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Mushihimesama |
| 66 | Espgaluda | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Espgaluda |
| 67 | Toaplan Shooting Chronicle interviews (translated) | Toaplan staff; trans. blackoak | dev | 2011 (posted 2012-08-09) | https://shmups.system11.org/viewtopic.php?t=42490 |
| 68 | Raizing interview (translated) | Raizing staff; trans. blackoak | dev | posted 2012 | https://shmups.system11.org/viewtopic.php?t=41408 |
| 69 | Battle Garegga | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Battle_Garegga |
| 70 | Battle Garegga: advanced rank | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Battle_Garegga/Advanced_Rank |
| 71 | Ikaruga | shmups.wiki | meas | read 2026-11-25 | https://shmups.wiki/library/Ikaruga |
| 72 | The secrets of Ikaruga and its developer Treasure | Christian Nutt, Game Developer (Maegawa 2001) | dev | 2016-01-05 | https://www.gamedeveloper.com/business/the-secrets-of-i-ikaruga-i-and-its-developer-treasure |
| 73 | Radiant Silvergun | shmups.wiki | meas (WIP page) | read 2026-11-25 | https://shmups.wiki/library/Radiant_Silvergun |
| 74 | Radiant Silvergun developer interview, 1998 (Russian translation) | Hiroshi Iuchi (Gamest); DTF | dev | 1998 | https://dtf.ru/retro/243372-intervyu-s-razrabotchikami-radiant-silvergun-1998 |
| 75 | Imperishable Night/Gameplay | Touhou Wiki | meas | read 2026-11-25 | https://en.touhouwiki.net/wiki/Imperishable_Night/Gameplay |
| 76 | Embodiment of Scarlet Devil/Gameplay | Touhou Wiki | meas | read 2026-11-25 | https://en.touhouwiki.net/wiki/Embodiment_of_Scarlet_Devil/Gameplay |
| 77 | Mountain of Faith/Gameplay | Touhou Wiki | meas | read 2026-11-25 | https://en.touhouwiki.net/wiki/Mountain_of_Faith/Gameplay |
| 78 | シューティングの方法論 (part 2) | ZUN, 4Gamer | dev | c. 2005 | https://www.4gamer.net/specials/shanghai_alice/zone_t.shtml |
| 79 | Geometry Wars: Retro Evolved | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Geometry_Wars:_Retro_Evolved |
| 80 | Geometry Wars: Retro Evolved 2 | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Geometry_Wars:_Retro_Evolved_2 |
| 81 | A bizarre interview about Geometry Wars 2 | Joystiq (Engadget) | dev | 2008-09-05 | https://www.engadget.com/2008-09-05-joystiq-interview-a-bizarre-interview-about-geometry-wars-2.html |
| 82 | The color and the shape: Bizarre Creations on GeoWars' aesthetic | Tom Kim, Game Developer | dev (paraphrase) | 2008-11-11 | https://www.gamedeveloper.com/pc/the-color-and-the-shape-bizarre-creations-on-i-geowars-i-sensible-aesthetic |
| 83 | Interview: Geometry Wars Galaxies | Nintendo of Europe | dev | 2007-09-11 | https://www.nintendo.com/en-gb/News/2007/Interview-Geometry-Wars-Galaxies-Wii-DS--249637.html |
| 84 | Leaderboards: the original and best social feature | John Griffin, Game Developer | critic | 2014-07-28 | https://www.gamedeveloper.com/design/leaderboards---the-original-and-best-social-feature- |
| 85 | Pac-Man Championship Edition | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Pac-Man_Championship_Edition |
| 86 | Reawakening the sleeping giant: the Pac-Man CE interview; small team iteration | Christian Nutt, Game Developer | dev | 2008-12-01 | https://www.gamedeveloper.com/design/reawakening-the-sleeping-giant-the-pac-man-ce-interview https://www.gamedeveloper.com/game-platforms/-i-pac-man-ce-i-creators-small-team-iteration-key-to-success |
| 87 | Pac-Man Championship Edition DX; Game Watch report | Wikipedia; Impress Game Watch | critic | 2010-10-28 | https://en.wikipedia.org/wiki/Pac-Man_Championship_Edition_DX https://game.watch.impress.co.jp/docs/news/402992.html |
| 88 | Nex Machina interview and preview | Engadget (Harry Krueger) | dev | 2016-12-03 | https://www.engadget.com/2016-12-03-nex-machina-housemarque-resogun-sequel-interview-preview.html |
| 89 | Game design deep dive: maintaining tension in Nex Machina | Henri Mustonen, Game Developer | dev | 2017-09-22 | https://www.gamedeveloper.com/design/game-design-deep-dive-maintaining-tension-in-i-nex-machina-i- |
| 90 | Terry Cavanagh goes inside Super Hexagon | JC Fletcher, Engadget | dev | 2012-09-21 | https://www.engadget.com/2012/09/21/terry-cavanagh-goes-inside-super-hexagon/ |
| 91 | Terry Cavanagh and the heart of Super Hexagon | Leigh Alexander, Game Developer | dev, critic | 2012-10-25 | https://www.gamedeveloper.com/design/terry-cavanagh-and-the-heart-of-i-super-hexagon-i- |
| 92 | Super Hexagon, 10 years on | Terry Cavanagh | dev | 2022-09-05 | https://distractionware.com/blog/2022/09/super-hexagon-10-years-on/ |
| 93 | Super Meat Boy's McMillen explains "why so hard?" | Game Developer | dev | 2010-04-21 | https://www.gamedeveloper.com/game-platforms/-i-super-meat-boy-i-s-mcmillen-explains-why-so-hard- |
| 94 | Postmortem: Team Meat's Super Meat Boy | Team Meat, Game Developer | dev | 2011-04-14 | https://gamedeveloper.com/audio/postmortem-team-meat-s-i-super-meat-boy-i- |
| 95 | Trackmania Nations remake revealed | Ubisoft News | dev | 2020-02-28 | https://news.ubisoft.com/en-us/article/2TT6868Gzx9cZpbqOVXCJn/trackmania-nations-remake-revealed |
| 96 | Making PrettyGreat mobile games with the creator of Fruit Ninja | Alex Wawro, Game Developer | dev | 2015-06-17 | https://www.gamedeveloper.com/business/making-prettygreat-mobile-games-with-the-creator-of-i-fruit-ninja-i- |
| 97 | Devil Daggers | Wikipedia | critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Devil_Daggers |
| 98 | DevilDaggersInfo web source (spawn pages) | Noah Stolk | meas | read 2026-11-25 | https://github.com/NoahStolk/ddinfo-web |
| 99 | GDC 2016: Ojiro Fumoto on polishing Downwell's gun boots | Daniel New, Thumbsticks | dev (talk report) | 2016-03-15 | https://www.thumbsticks.com/gdc-2016-ojiro-fumoto-on-polishing-downwells-gun-boots/ |
| 100 | Elegance, not simplicity: devs weigh in on Downwell | Game Developer | dev (peers) | 2015-10-27 | https://gamedeveloper.com/design/elegance-not-simplicity-devs-weigh-in-on-i-downwell-s-i-irresistible-charm |
| 101 | Vlambeer co-founder shares advice on building better action games | Alex Wawro, Game Developer | dev (talk report) | 2014-01-02 | https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games |
| 102 | Handmade Pixels interview: Rami Ismail | Jesper Juul | dev | read 2026-11-25 | https://jesperjuul.net/handmadepixels/interviews/ismail.html |
| 103 | Mad Forest | Vampire Survivors Wiki | meas | read 2026-11-25 | https://vampire.survivors.wiki/w/Mad_Forest |
| 104 | Level up | Vampire Survivors Wiki | meas | read 2026-11-25 | https://vampire.survivors.wiki/w/Level_up |
| 105 | Vampire Survivors development sounds like an open-source-fueled fever dream | Bryant Francis, Game Developer | dev | 2024-08-14 | https://gamedeveloper.com/design/vampire-survivors-development-sounds-like-an-open-source-fueled-fever-dream |
| 106 | Tuning Canabalt | Adam Saltsman, Game Developer | dev | 2010-09-29 | https://www.gamedeveloper.com/design/tuning-canabalt |
| 107 | The tip of the iceberg: reactive design in Canabalt and Capsule | James Dilks, Game Developer | dev | 2012-11-05 | https://gamedeveloper.com/design/the-tip-of-the-iceberg-storytelling-and-reactive-design-in-i-canabalt-i-and-i-capsule-i- |
| 108 | GDC 2010: Canabalt postmortem | Mike Schramm, Engadget | dev (talk report) | 2010-03-11 | https://www.engadget.com/2010/03/11/gdc-2010-canabalt-postmortem/ |
| 109 | The undoing of Canabalt | Rob Solomon, Game Developer | critic | 2010-06-29 | https://gamedeveloper.com/design/the-undoing-of-canabalt |
| 110 | Flappy Bird | Wikipedia (Forbes quote) | dev, critic | read 2026-11-25 | https://en.wikipedia.org/wiki/Flappy_Bird |
| 111 | FlapPyBird source (`player.py`, `pipe.py`) | sourabhv | meas (clone) | read 2026-11-25 | https://github.com/sourabhv/FlapPyBird |
| 112 | Jetpack Joyride missions analysis | Adrian Crook | critic | 2012-06-06 | https://adriancrook.com/?p=4709 |
| 113 | Video: depth in simplicity, the making of Jetpack Joyride | Game Developer (GDC 2012) | dev (talk report) | 2012-07-31 | https://gamedeveloper.com/design/video-depth-in-simplicity-the-making-of-i-jetpack-joyride-i- |
| 114 | The making of Peggle (page 2) | Graham Smith, PC Gamer | dev | 2010-11-04 | https://www.pcgamer.com/the-making-of-peggle/2/ |
| 115 | US5453928: replay score adjustment for pinball | Kaminkow, Martin (Data East / Sega Pinball) | meas (patent) | filed 1994-04-08 | https://patents.google.com/patent/US5453928 |
| 116 | The understated genius of the Spelunky daily challenge | Mike Rose, Game Developer | critic | 2013-08-29 | https://www.gamedeveloper.com/design/the-understated-genius-of-the-i-spelunky-i-daily-challenge |
| 117 | The 24-hour ticket: examining daily runs | Game Developer | dev | 2017-10-23 | https://gamedeveloper.com/design/the-24-hour-ticket-examining-daily-runs- |
| 118 | One cool thing: leaderboards | Ben Wilson, Die Gute Fabrik | dev | 2020-11-17 | https://gutefabrik.com/onecoolthing-ben-wilson-leaderboards/ |
| 119 | Absolute or relative leaderboards? (CHI PLAY '22) | Lessel et al. | paper | 2022 | https://umtl.cs.uni-saarland.de/paper_preprints/Lessel-AbsoluteOrRelative.pdf |
| 120 | Exploring Game Space Using Survival Analysis (FDG 2015) | Isaksen, Gopstein, Nealen | paper | 2015 | http://www.fdg2015.org/papers/fdg2015_paper_02.pdf |
| 121 | Comparing Player Skill, Game Variants, and Learning Rates Using Survival Analysis (AIIDE workshop) | Isaksen, Nealen | paper | 2015 | https://cdn.aaai.org/ojs/12846/12846-52-16362-1-2-20201228.pdf |
| 122 | The effects of near-miss outcomes in a video game (J. Gambling Studies 33:2) | Larche, Musielak, Dixon | paper | 2017 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5445157/ |
| 123 | WebGameBench | Zhang et al. (Baidu) | paper (preprint) | 2026-05 | https://arxiv.org/abs/2605.17637 |
| 124 | GameXpert-Bench | Chen et al. (Tencent) | paper (preprint) | 2026-08-22 | https://arxiv.org/abs/2608.21833 |
| 125 | OpenGame | Jiang et al. (CUHK MMLab) | paper (preprint) | 2026 | https://arxiv.org/abs/2604.18394 |
| 126 | Play2Code | Huang et al. | paper (preprint) | 2026 | https://arxiv.org/abs/2605.28258 |
| 127 | V-GameGym | Zhang et al. | paper | 2025 (ACL Findings 2026) | https://arxiv.org/abs/2509.20136 |
| 128 | LLM-Based Multi-Agent Systems for Software Engineering | He, Treude, Lo | paper | 2024 (v4 2025) | https://arxiv.org/abs/2404.04834 |
| 129 | I asked ChatGPT, Claude and DeepSeek to build Tetris | Natassha Selvaraj, KDnuggets | critic | 2026-01-05 | https://www.kdnuggets.com/i-asked-gpt-claude-and-deepseek-to-build-tetris |
