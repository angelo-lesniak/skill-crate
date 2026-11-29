# SkillCrate

**Agent Skills, pinnable by commit and tree digest.**

SkillCrate holds Agent Skills: directories under `skills/`, each with a
`SKILL.md` whose frontmatter carries `name` and `description`. Any client
that follows the Agent Skills standard can copy a skill directory as it is;
a client that pins a skill by commit and tree digest detects any change to
its files before an agent reads them.

Install a skill into Claude Code:

```bash
git clone --depth=1 https://github.com/angelo-lesniak/skill-crate.git
cp -r skill-crate/skills/documentation-guidelines ~/.claude/skills/
```

## Skills

- **[documentation-guidelines](skills/documentation-guidelines/SKILL.md)**:
  plan, write, and review project documentation. `SKILL.md` is the
  workflow and links to the policy in `references/`; a project's own
  facts, such as which page owns which topic, go in its `CONTRIBUTING.md`.
- **[game-design](skills/game-design/SKILL.md)**: design or build a game
  whose mechanics carry its story: a process from brief to polish with
  keep-or-kill decisions, a play loop that looks at the running game,
  and the checks every game passes. `references/` holds game feel,
  story, levels and puzzles, systems, builders, calm games, survival,
  strategy, platformers, arcade, tower defense, and idle games. The
  evidence behind it is in
  [research/game-design](research/game-design/README.md).
- **[ux-design](skills/ux-design/SKILL.md)**: design, build, or review a
  user interface: a process from tasks to checks scaled to the change,
  a design system of tokens, themes, and contrast, and the browser
  checks an agent runs. `references/` holds hierarchy and layout,
  typography, colour and dark mode, data display, flows and forms,
  interaction, and the defaults behind the generic AI look. The
  evidence behind it is in
  [research/ux-design](research/ux-design/README.md).
- **[orchestrating](skills/orchestrating/SKILL.md)**: run a project that
  outgrows one context by delegating tasks to subagents, with the
  project's state in plain files under `work/`. `references/` holds the
  interview that starts a project, the file formats, one contract per
  role, the mapping onto pi and Claude Code subagents, and two ways to settle open questions (creative
  direction, which uses game-design and ux-design when installed, and
  technical choices); `scripts/work.mjs` (Node.js 18 or
  newer) reads and writes the files. Its tests run with
  `node --test tests/*.test.mjs`. The evidence behind it is in
  [research/orchestrating](research/orchestrating/README.md).

## Skills directories

Copy or link `skills/<name>` into the client's skills directory and keep
the directory name equal to the frontmatter `name`:

| Client | Skills directory |
| --- | --- |
| Claude Code | `~/.claude/skills/` (personal) or `.claude/skills/` in a project; a symbolic link to the checkout is accepted |
| GitHub Copilot | `~/.copilot/skills/` (personal) or `.github/skills/` in a repository; it also reads `.claude/skills/` |
| Clients that use the shared path | `~/.agents/skills/` |

## Add a skill

A skill is one directory `skills/<name>/` with a `SKILL.md`; supporting
files go below it, for example under `references/`. Skills sit directly
under `skills/`, because a consumer pins one path per skill.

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
each consumer must re-pin. Group small edits into one commit.

## License

SkillCrate is available under the [MIT License](LICENSE). Each skill also
states its license in its frontmatter.
