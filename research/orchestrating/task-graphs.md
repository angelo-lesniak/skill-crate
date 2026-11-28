# Task graphs and agent messaging: which tool tracks an agent-run project? Researched November 2026

Requirements: works offline in a container, shared by pi and Claude Code,
"what is ready next", safe against two agents taking one task, progress a
human can verify, survives compaction. Evidence types: **measured**,
**reported**, **opinion/doc**.

## Findings, ranked

1. **Files plus git carry state in every long run that reports
   success.** High. Anthropic's harness (JSON feature list, progress file,
   commits) [15], 16-agent C compiler (lock files in git) [23], Ralph
   (`prd.json` `passes`) [17], OpenAI ExecPlans (living plan, decision
   log, >7 h run) [18]. No messaging in any of them (reported).
2. **Agents must not hand-edit status fields.** Medium. Anthropic chose
   JSON because the model "is less likely to inappropriately change or
   overwrite JSON" than Markdown; agents may only flip `passes`; editing
   tests "unacceptable" [15] (reported).
3. **Return a status and a path; content stays in files.** High
   (convergent practice). Superpowers: implementer writes the full report
   to a file and returns status, commits, one-line test result, concerns;
   four statuses DONE / DONE_WITH_CONCERNS / NEEDS_CONTEXT / BLOCKED.
   Observed failures it guards: one dispatch 42K chars, 99 % pasted
   history; controllers that lost their place re-dispatched completed
   sequences, "the single most expensive failure" [14] (reported).
   Anthropic: subagents store work externally, pass "lightweight
   references" [16] (measured system).
4. **Free-form inter-agent chat is where failures concentrate.** High.
   MAST: inter-agent misalignment ≈32 % of failures, verification ≈24 %;
   MCP/A2A-style formatting does not remove the misalignment class [19]
   (measured). Parallel writers with partial context make conflicting
   implicit decisions [20] (opinion). No source measured mailbox vs files
   head to head.
5. **Verification gate outside the worker.** High. Claude Code
   `TaskCompleted` hook exit 2 refuses completion [6]; Gas Town merge
   queue with gates [5]; per-task and whole-branch review [14]; start-of-
   session e2e smoke test [15]. They answer "declaring victory early"
   [15][19].
6. **Off-the-shelf tools each miss a requirement** (doc and issue
   evidence, high):
   - Backlog.md [1]: best human readability (one Markdown file per task,
     acceptance criteria, Definition of Done, plan/notes/final summary,
     `--ready` fails closed). No atomic claim: "Two users or agents can
     fetch the same task ... and begin duplicate work" [2]. 127 MB
     binary. Author has 1,442 of ~1,500 commits (as of 2026-11).
   - beads `bd` [3]: most complete agent graph (atomic `--claim`,
     `ready`, dependency types, messages). Dolt storage, so no plain
     `git diff`; concurrent writers need a SQL server; usage telemetry on
     by default [4]; 1,064 open issues, 762 open PRs (as of 2026-11).
   - Claude Code Tasks [6]: file-locked claims, persist across
     compaction; Claude Code only, on-disk format undocumented, history
     of deleted/overwritten lists [7]; off by default on newer models.
   - Taskmaster [8]: last release 2026-03-31, MIT + Commons Clause, PRD
     parsing needs LLM API keys; open corruption bugs.
   - spec-kit [9], OpenSpec [10]: planning method (spec, plan,
     `tasks.md`); no readiness, claims, or concurrency.
   - GitHub Issues / Linear via MCP: network and a token inside the agent
     container; GitHub MCP ~3x the `gh` CLI cost per task [21] (vendor
     benchmark).
   - Taskwarrior [11]: `+READY` works, short IDs renumber, start not
     exclusive.
   - pi `rpiv-todo` [12]: per-session only; child sessions can neither
     read nor write it. Private checklist, not a project graph.
   - Vibe Kanban [22]: README announces sunsetting; do not depend on a UI
     product.
7. **Messaging extensions are fragile.** Medium. pi-intercom [13]:
   in-memory broker, 256 messages, lost on restart, 10 min ask timeout.
   Claude Code agent teams mailboxes: "significantly more tokens", task
   status lags, same-file edits overwrite [6] (doc).
8. **Progress practice converges.** Medium. Acceptance criteria per task
   [1][9]; milestones with checkpoints [1][9][18]; decision log with
   reasons [18]; ruling lines "what — why — cost if wrong" [14];
   blockers surfaced with severity [5] (reported/doc).

## What the skill took

- Plain files under `work/` plus one dependency-free Node script
  (`work.mjs`); no external tool, works offline, any harness [1][3][6].
- Task file layout from Backlog.md: frontmatter (id, status, area, deps,
  verify) + Goal, Acceptance, Out of scope, Pointers, Notes, Summary [1].
- `ready` = `todo` with every dep `done`, derived at read time [1][3].
- Only the script writes statuses, decisions, blockers; refuses illegal
  moves [15].
- Workers move `doing -> review` only; `done` needs a reviewer `pass`
  [5][14][15].
- Superpowers' four return statuses and report-in-file, tiny return
  block (~326K stars as of 2026-11, widest-used convention found) [14].
- Decisions with why, rejected alternative, owner, cost if wrong [14][18].
- Blockers with recommendation and default; other tasks continue [5].
- Commit `work/` with the code per task; git is the audit trail [15][17].
- Milestones with exit criteria a reviewer checks [9][18].

## What was rejected

- Backlog.md: no atomic claim, 127 MB binary, single author [1][2].
- beads: Dolt opaque to `git diff`, telemetry default, churn [3][4].
- Claude Code Tasks: one harness only, undocumented format [6][7].
- Taskmaster: stalled, Commons Clause, needs API keys [8].
- GitHub/Linear MCP: network and credential in agent container [21].
- Inter-agent mailboxes (pi-intercom, agent teams): volatile, costly;
  messages carry only status + path [6][13][19].
- Atomic claim files: orchestrator dispatches centrally and sets `doing`
  itself; id allocation uses exclusive create instead (design choice).
- Append-only ledger/journal: git log holds history; files state the
  current fact (design choice).
- JSON task list: Markdown kept for human review; script-only status
  writes give the same protection [15].
- Ticked acceptance checkboxes: boxes stay unticked; the review verdict
  is the record (design choice).

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Backlog.md | MrLesk | doc | 2026-11 (v1.57.4) | https://github.com/MrLesk/Backlog.md |
| 2 | Backlog.md issue #937: task claiming race | Backlog.md contributors | reported | 2026-08-24 | https://github.com/MrLesk/Backlog.md/issues/937 |
| 3 | beads (`bd`) | Gas Town Hall (S. Yegge) | doc | 2026-11 (v1.4.0-rc.4) | https://github.com/gastownhall/beads |
| 4 | beads issue #8020: default telemetry | beads contributors | reported | 2026-10-30 | https://github.com/gastownhall/beads/issues/8020 |
| 5 | Gas Town | Gas Town Hall | doc | 2026 | https://github.com/gastownhall/gastown |
| 6 | Claude Code docs: interactive mode (tasks), agent teams, hooks | Anthropic | doc | 2026 | https://code.claude.com/docs/en/agent-teams |
| 7 | Claude Code issues #78147, #79495, #76844, #78874, #99936 | Claude Code users | reported | 2026 | https://github.com/anthropics/claude-code/issues |
| 8 | Taskmaster | E. Toledano | doc | 2026-03-31 (last release) | https://github.com/eyaltoledano/claude-task-master |
| 9 | spec-kit | GitHub | doc | 2026-11 (v1.4.4) | https://github.com/github/spec-kit |
| 10 | OpenSpec | Fission AI | doc | 2026-11 | https://github.com/Fission-AI/OpenSpec |
| 11 | Taskwarrior | GothenburgBitFactory | doc | mature | https://github.com/GothenburgBitFactory/taskwarrior |
| 12 | rpiv-todo (rpiv-mono) | juicesharp | doc | 2026 | https://github.com/juicesharp/rpiv-mono |
| 13 | pi-intercom | N. Bailon | doc | 2026 | https://github.com/nicobailon/pi-intercom |
| 14 | superpowers: subagent-driven-development | J. Vincent (obra) | reported | 2026 | https://github.com/obra/superpowers |
| 15 | Effective harnesses for long-running agents | J. Young, Anthropic | reported | 2025-11-26 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents |
| 16 | How we built our multi-agent research system | Hadfield et al., Anthropic | measured (internal) | 2025-06-13 | https://www.anthropic.com/engineering/multi-agent-research-system |
| 17 | Ralph | snarktank | reported | 2026 | https://github.com/snarktank/ralph |
| 18 | Using PLANS.md for multi-hour problem solving | OpenAI | reported | 2025 | https://developers.openai.com/cookbook/articles/codex_exec_plans |
| 19 | Why Do Multi-Agent LLM Systems Fail? (MAST) | Cemri et al., UC Berkeley | measured | 2025-03 | https://arxiv.org/abs/2503.13657 |
| 20 | Don't Build Multi-Agents | W. Yan, Cognition | opinion | 2025-06-12 | https://cognition.com/blog/dont-build-multi-agents |
| 21 | AXI benchmark (GitHub MCP vs `gh`) | kunchenguid | measured (self-run) | 2026 | https://github.com/kunchenguid/axi |
| 22 | Vibe Kanban | BloopAI | doc | 2026 | https://github.com/BloopAI/vibe-kanban |
| 23 | Building a C compiler with a team of parallel Claudes | N. Carlini, Anthropic | reported | 2026-02-05 | https://www.anthropic.com/engineering/building-c-compiler |
