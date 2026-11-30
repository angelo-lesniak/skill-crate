<h1 align="center">
  <img src="assets/brand/skillcrate-banner.svg" width="640" alt="SkillCrate">
</h1>

Agent Skills for long projects, documentation, games, and interfaces,
each built on recorded research.

Each skill gives a coding agent a process and checks for the result.
The details are in references the agent reads only when a step needs
them. The research behind each skill, with its sources, stays in this
repository. Any client that
follows the Agent Skills standard, such as Claude Code, GitHub Copilot,
or pi, installs a skill by copying its directory.

<p align="center">
  <img src="assets/skill-layers.svg" width="640" alt="What an agent reads of a skill, and when. The description in the frontmatter of SKILL.md is in context in every session; SKILL.md, with the process, the checks, and when the work is done, is read when a task matches; files in references/ are read when a step needs one. These three form the installed directory skills/&lt;name&gt;/. The research/ pages are not installed; the skill links to them.">
</p>

| Skill | Use it to | How the agent checks its work | Needs |
| --- | --- | --- | --- |
| [orchestrating](skills/orchestrating/SKILL.md) | Run a project larger than one context with subagents, its state in files under `work/` | A reviewer checks each task against its acceptance criteria | Node.js 18 or newer; pi with pi-subagents, or Claude Code |
| [documentation-guidelines](skills/documentation-guidelines/SKILL.md) | Plan, write, and review project documentation | Every command, default, link, and anchor against its main source, then the review questions | - |
| [game-design](skills/game-design/SKILL.md) | Design, build, or tune a game whose mechanics carry its story | A scripted play loop with bots captures fixed frames and compares them with the last approved ones | Image input to check captures by sight; without it, the agent checks numbers and state |
| [ux-design](skills/ux-design/SKILL.md) | Design, build, or review a web interface, a theme, or a design system | Contrast of every token pair, an accessibility scan with axe in every theme, a Tab loop, and no clipped control at 320 to 1920 px | Playwright and axe (`@axe-core/playwright`) in the project |

## What a skill changes

The same model, Claude Opus 5.5, built one game with and without
game-design ([research](research/game-design/README.md)). The
difference was nothing a player would name at once. The build with the
skill kept the same state at any frame rate, gave every hazard a
windup, and added remapping, captions, a keyboard start, and three
times the sound feedback.

The same model built one app with and without ux-design
([baseline](research/ux-design/baseline.md)). Both apps were good. With
the skill, [axe](https://github.com/dequelabs/axe-core), an automated
accessibility checker, found no violations in any theme or width,
nothing overflowed at 320 px, and the dashboard used four font sizes.
Without it, axe reported `color-contrast` failures in the light theme,
the page overflowed at 320 px, and the dashboard used eight font sizes.
The build with the skill used 210k tokens against 160k.

Each comparison is one build per arm, so the differences are examples,
not rates. What either build missed became a rule of the skill.

## Install a skill

Copy or link `skills/<name>` into the client's skills directory, and
keep the directory name equal to the frontmatter `name`. For Claude
Code:

```bash
git clone --depth=1 https://github.com/angelo-lesniak/skill-crate.git
cp -r skill-crate/skills/ux-design ~/.claude/skills/
```

| Client | Skills directory |
| --- | --- |
| Claude Code | `~/.claude/skills/` (personal) or `.claude/skills/` in a project; a symbolic link to the checkout is accepted |
| GitHub Copilot | `~/.copilot/skills/` (personal) or `.github/skills/` in a repository; it also reads `.claude/skills/` |
| Clients that use the shared path | `~/.agents/skills/` |

A copied skill does not update itself. To pin one instead, record the
commit and a digest of the skill directory, and refuse the skill when
either changes; [TokenCrate](https://github.com/angelo-lesniak/token-crate)
pins skills this way before its agent reads them.

## Add a skill

A skill is one directory `skills/<name>/` with a `SKILL.md`; supporting
files go below it, for example under `references/`, and its research
goes under `research/<name>/`. Skills sit directly under `skills/`,
because a consumer pins one path per skill.

- The frontmatter `name` equals the directory name: lowercase letters,
  digits, and hyphens, at most 64 characters.
- The frontmatter `description` says what the skill does and when an
  agent should load it.
- The frontmatter `license` is an SPDX identifier; skills written here
  use `MIT`.
- Every entry below the skill directory is a regular file. A symbolic
  link or other special file makes a consumer's fetch fail.
- Hard-wrap Markdown near 80 columns.

Every byte changed below a skill directory changes its tree digest, and
each consumer must re-pin. Group small edits into one commit. The tests
of the orchestrating script run with `node --test tests/*.test.mjs`.

## License

SkillCrate is available under the [MIT License](LICENSE). Each skill also
states its license in its frontmatter.

## Other projects

<p align="center">
  <a href="https://github.com/angelo-lesniak/token-crate"><img src="assets/brand/tokencrate-lockup.svg" width="180" alt="TokenCrate"></a>&nbsp;&nbsp;
  <a href="https://github.com/angelo-lesniak/skill-crate"><img src="assets/brand/skillcrate-lockup.svg" width="180" alt="SkillCrate"></a>&nbsp;&nbsp;
  <a href="https://github.com/angelo-lesniak/latent-crate"><img src="assets/brand/latentcrate-lockup.svg" width="180" alt="LatentCrate"></a>
</p>

- [TokenCrate](https://github.com/angelo-lesniak/token-crate): coding
  agents in containers, on a local llama.cpp model, cloud models, or
  both, with skills like these pinned by commit and digest.
- [LatentCrate](https://github.com/angelo-lesniak/latent-crate): ComfyUI
  on your local GPU, in a container that does not break when a custom
  node updates.
