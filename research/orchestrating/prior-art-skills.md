# Prior art: skill collections for agent orchestration

Which published skill collections help an orchestrator delegate to
subagents on pi and Claude Code, with local models (2-4 parallel slots
of ~88K context) as the tight case? Researched November 2026.

Confidence: high = primary source read, facts checkable; medium =
practice reported from real sessions, not controlled; low = estimate or
opinion without data. Every source is a public repository or paper,
read at the commits in [Sources](#sources).

## Findings, ranked

1. **superpowers states observed failures with numbers and ships an eval
   harness** [2][3]. Medium: reported from real sessions, single
   incidents, no controlled comparison. From
   `subagent-driven-development` (SDD):
   - orchestrator keeps a ledger file (first line names the plan; one
     line per finished task); after compaction "trust the ledger and git
     log over your own recollection". Reason given: controllers that lost
     their place re-dispatched finished tasks, "the single most expensive
     failure observed";
   - worker writes the full report to a file, returns a status enum
     (DONE | DONE_WITH_CONCERNS | BLOCKED | NEEDS_CONTEXT) plus commits,
     test summary, concerns, report path, under 15 lines; each status has
     a defined orchestrator response; BLOCKED means something must change;
   - dispatch = where the task fits, brief file path ("read this first —
     it is your requirements"), interfaces and rulings the brief cannot
     know, report contract. One dispatch reached 42k chars, 99 % pasted
     history;
   - workers and reviewers start no subagents (worker-spawned reviewers
     duplicated the controller's review);
   - reviewer reads brief, report and diff itself ("Do not trust the
     report"), read-only; fix loop capped at five rounds; final-review
     fixes in one subagent (one such wave cost more than all tasks);
   - exactly four stop conditions: irreversible or destructive,
     security-sensitive, side effect outside the worktree, plan so broken
     every path is a guess. Everything else is a ruling `what — why —
     cost if wrong`, and work continues;
   - never parallel implementers on one tree.
   Size: SDD SKILL.md ~2,900 words, ~13,000 with references; loaded by
   branch, so cost falls on the orchestrator, not leaf workers.

2. **mattpocock/skills has the strongest writing guide for agent-facing
   text** (`writing-for-agents`) [1]. Medium: changes require an observed
   failure in a real session (`SCOPE.md`); no eval harness, no published
   measurement. Rules: delete no-ops (identity lines, "be thorough"),
   tested against the default model by running it; leading words the
   model already knows (*tracer bullet*, *frontier*, *fog*); prompt the
   positive, prohibitions only as paired guardrails; each step ends on a
   clear, demanding completion criterion; always-loaded text costs every
   turn, a pointer costs one line; do not restate what `--help` or config
   already says.

3. **mattpocock/skills planning chain** [1]. Medium (practice):
   - `wayfinder`: the map is an index, not a store (one home per
     decision); claim before work; frontier = open, unblocked, unclaimed;
     a question becomes a ticket only when it can be stated precisely,
     else it stays in fog; a human-in-the-loop ticket is never answered
     by the agent;
   - `to-tickets`: vertical slices, each sized to one fresh context,
     with blocking edges; `implement-spec`: task graph, context pointers,
     fresh implementer per ticket, worktree per implementer plus a merger
     subagent;
   - `triage/AGENT-BRIEF.md`: testable acceptance criteria, explicit out
     of scope, behavioural not procedural; no paths or line numbers,
     because the brief may wait for days;
   - `code-review`: two parallel reviewers, each return under 400 words;
   - in-progress `software-factory`: a run never waits for a human (it
     ends; the human's later change triggers a new run); cap every loop
     at a few tries; `retro`: mechanical violations get a deterministic
     check, not prose.

4. **Two brief lifetimes, both sources right** [1][2]. Medium
   (synthesis): a ticket that waits is durable and behavioural; a
   dispatch consumed now carries exact paths, interfaces and values.

5. **icm-architect: useful patterns, no measured evidence** [6][7][8].
   High that no measurement exists: the paper's limitations section
   lists informal conversations, a self-selected community of 52,
   self-reports, two models, no controlled comparison. Low for its
   numbers: "under ~8,000 tokens per step" and "30k-50k monolithic" have
   no counting method. The skill states it suits sequential,
   human-checked pipelines, not real-time multi-agent work. Patterns
   restate known practice (staged pipelines, progressive disclosure)
   and are cited as such by the project: stage contract (inputs split
   working/reference, a "Do NOT load" line, one concrete check), a
   `check.md` verdict file whose first line is `pass` or `fail: <why>`,
   status answerable from disk, and a walk test (a cold agent finds its
   place from the entry file plus two reads).

6. **wshobson/agents: one transferable rule set** [5]. Medium. The
   `agent-teams` plugin: modify only assigned files, interface contracts
   change only with lead approval, stub the other side. Most persona
   files consist of identity and capability lines, which finding 2 counts
   as no-ops.

7. **anthropics/skills: format reference, no orchestration** [4]. High.
   `skill-creator` includes eval and benchmark tooling.

8. **Skill invocation** [1][9]. High (loader source read, pi 1.5.2):
   user-invoked skills (`disable-model-invocation: true`) stay out of the
   system prompt in pi and Claude Code; an agent reaches them only by
   reading the SKILL.md by path. Several Pocock planning skills are
   user-invoked.

## What the skill took

- Return block with status enum, report to file, short return [2].
- Per-status orchestrator response; BLOCKED never re-sends the same
  brief [2].
- `STATE.md` as ledger; files and `git log` over memory after
  compaction [2].
- Rulings recorded with why, rejected options, owner, cost [2].
- Human-wait list built on the four stop conditions plus credentials,
  money and project stop conditions [2].
- Brief by pointer, under 20 lines, "read it first; it is your
  requirements" [2][1].
- Fresh worker per task; reviewer distrusts the report and runs checks
  itself [1][2].
- Fix loop capped (three rounds, then split, change, drop) [2][1].
- Parallel workers only on disjoint files [2].
- Task = vertical slice in one fresh context, well under half the
  window; Acceptance and Out of scope sections [1].
- `set doing` before dispatch (claim); `ready` = deps done
  (frontier) [1].
- Project-start interview from `grilling`: a recommendation with each
  question, worded so that "yes" accepts it; the agent finds facts, the
  human makes decisions [1]. Changed: one question per message instead
  of a numbered round of every open question (maintainer's choice for
  chat with a local model; not measured).
- Blocker with recommendation and default; unblocked work
  continues [1][2].
- Verdict file, first line `pass` or `fail: <reason>` [6].
- Area ownership; interface change or new dependency escalates [5].
- Writing rules: no-ops cut, positive targets, claim only what ran [1].
- Statuses written by script, validated by `check`: rules as checks [1].

## What was rejected

- ICM as a dependency: one committer, no measurement, built for
  sequential single-agent work.
- ICM's ~8K per-step budget as a rule: estimate, unmeasured.
- Pocock's long user-story lists in `to-spec`: too many tokens for an
  ~88K window; acceptance criteria carry the weight.
- "Confirm with the user" steps in `tdd`, `to-spec`, `to-tickets`:
  block an unattended worker; the orchestrator decides and writes it.
- GitHub issue tracker as channel: plain files work offline, no API.
- No paths in tickets: tasks keep Pointers with paths; Notes are
  updated as code moves.
- Worktree per worker plus merger: disjoint areas suffice at 2-4 slots.
- Five fix rounds: three before restructuring.
- Flowcharts, "announce at start", large always-on bodies: no gain for
  small models; skill body kept short, references by branch.
- History-keeping wiki (`chief-of-staff`): state files hold the current
  fact, git keeps history; decisions stay append-only.
- Persona prose (identity, capability lists): no-ops.
- Calling other collections' skills: the skill is self-contained;
  user-invoked skills are hidden from the model.
- Leaf "no subagents" as role prose: depth left to the harness.

## Sources

Adoption as of 2026-11 (GitHub API), kept because collections were
ranked community-first and single-author projects as fallbacks.

| # | Title | Author or organisation | Evidence type | Date | URL |
|---|---|---|---|---|---|
| 1 | mattpocock/skills (17 pinned skills at `4ae2317`; `in-progress/`, `SCOPE.md`, `.out-of-scope/` at `d653911`) | Matt Pocock | Skill collection; field-report driven, no evals. 332k stars, 10 contributors, one main author | pushed 2026-11-24 | https://github.com/mattpocock/skills |
| 2 | obra/superpowers (`subagent-driven-development`, `writing-plans`, `dispatching-parallel-agents`, `writing-skills`, pi tool map at `22f0b46`) | Jesse Vincent (obra) | Skill collection; reported session failures. 326k stars, 44 contributors | pushed 2026-11-24 | https://github.com/obra/superpowers |
| 3 | superpowers-evals | Prime Radiant | Eval harness: drives agent CLIs, grades workflow compliance | 2026-11 | https://github.com/prime-radiant-inc/superpowers-evals |
| 4 | anthropics/skills | Anthropic | Skill collection, format reference. 200k stars, 17 contributors | pushed 2026-11-16 | https://github.com/anthropics/skills |
| 5 | wshobson/agents (`agent-teams` plugin, persona files) | wshobson | Persona and skill catalogue. 43k stars, 100+ contributors | pushed 2026-11-24 | https://github.com/wshobson/agents |
| 6 | icm-architect (whole repo and issues at `8bc2f56`) | RinDig | Skill; single committer, 2.4k stars, 14 open issues | pushed 2026-10-23 | https://github.com/RinDig/icm-architect |
| 7 | Interpretable-Context-Methodology | RinDig | Protocol description, 1.5k stars | 2026-07 | https://github.com/RinDig/Interpretable-Context-Methodology |
| 8 | Interpretable Context Methodology (arXiv 2603.16021 v2) | Van Clief, McDermott | Preprint; qualitative, self-reported, no controlled comparison | 2026-03 | https://arxiv.org/abs/2603.16021 |
| 9 | pi coding agent, skill loader (v1.5.2) | badlogic | Source code | 2026-11 | https://github.com/badlogic/pi-mono |
