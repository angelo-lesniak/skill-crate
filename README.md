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
