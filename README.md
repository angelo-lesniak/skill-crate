# SkillCrate

**Agent Skills shared by TokenCrate and LatentCrate.**

SkillCrate holds the Agent Skills shared by
[TokenCrate](https://github.com/angelo-lesniak/token-crate), which runs
local language models and coding agents, and
[LatentCrate](https://github.com/angelo-lesniak/latent-crate), which runs
ComfyUI. A skill is a directory under `skills/` with a `SKILL.md` whose
frontmatter carries `name` and `description`; agents read the description
at start and load the body only when a task matches. Keeping the skills
here instead of as a copy in each project gives every fact one source, and
a consumer that pins a skill by commit and tree digest detects any change
to its files before an agent reads them. Any other Agent Skills client can
copy a skill directory as it is.

Both crates followed the documentation policy from a copy in each
repository. SkillCrate is the source of that policy; the crates keep only
their repository-specific checklists.

## Skills

- **[documentation-guidelines](skills/documentation-guidelines/SKILL.md)**:
  Plan, write, and review project documentation (README, docs, guides,
  references, troubleshooting, validation records). Use whenever a task
  adds or changes user-visible behavior or documentation.

`SKILL.md` provides the workflow and links to relevant sections of
`references/documentation-guidelines.md` to read at each step; the reference
is the complete policy with the conditions, examples, and reasons. A project can
keep its own checklist of repository facts (navigation file, page ownership,
changelog rules, verification commands); the skill follows it when present.

## Use a skill from a crate

TokenCrate pins a skill set by repository, full commit, path, and tree
digest, fetches it with `skills fetch`, and mounts it into its agent
containers below `~/.agents/skills`, where pi and oh-my-pi read it. The
manifest format, the digest helper, and the `.env` setting are documented
in TokenCrate's
[agents guide](https://github.com/angelo-lesniak/token-crate/blob/main/docs/agents.md#skills)
and [CONTRIBUTING](https://github.com/angelo-lesniak/token-crate/blob/main/CONTRIBUTING.md).
LatentCrate does not fetch skill sets yet.

## Use a skill in another client

Any client that follows the Agent Skills standard reads a skill from a
directory named after the skill. Clone this repository and copy or link
`skills/<name>` into the client's skills directory:

| Client | Skills directory |
| --- | --- |
| Claude Code | `~/.claude/skills/` (personal) or `.claude/skills/` in a project; a symbolic link to the checkout is accepted |
| GitHub Copilot | `~/.copilot/skills/` (personal) or `.github/skills/` in a repository; it also reads `.claude/skills/` |
| Clients that use the shared path | `~/.agents/skills/` |

```bash
git clone --depth=1 https://github.com/angelo-lesniak/skill-crate.git
cp -r skill-crate/skills/documentation-guidelines ~/.claude/skills/
```

Keep the directory name equal to the frontmatter `name`; clients match the
two.

## Add a skill

A skill is one directory `skills/<name>/` with a `SKILL.md`; supporting
files go below it, for example under `references/`. Skills live directly
under `skills/` without category directories: a consumer pins one path per
skill, and a category would only lengthen that path. Rules:

- The frontmatter `name` must equal the directory name and use lowercase
  letters, digits, and hyphens (at most 64 characters). TokenCrate's fetch
  checks this.
- The frontmatter must carry a `description` that says what the skill does
  and when an agent should load it. TokenCrate's fetch checks that the
  field exists.
- The frontmatter must carry a `license` with an SPDX identifier; skills
  written here use `MIT`.
- Every entry below the skill directory must be a regular file. A symbolic
  link or other special file makes the consumer's fetch fail.
- Hard-wrap Markdown near 80 columns.

Every byte changed below a skill directory changes its tree digest, and
each consumer must re-pin after the change. Group small edits into one
commit.

## License

SkillCrate is available under the [MIT License](LICENSE). Each skill also
states its license in its frontmatter.
