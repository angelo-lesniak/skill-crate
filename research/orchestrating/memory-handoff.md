# Memory and hand-off: how do orchestrator and workers survive their context limit? Researched November 2026

Covers compaction, hand-off documents, memory servers vs plain files,
scope documents. Target setting includes local models with 2-4 parallel
slots of ~88K context, where compaction comes every few minutes.
Evidence types: **measured**, **reported**, **opinion/doc**.

## Findings, ranked

1. **Project state lives in repository files plus git, never only in
   the conversation.** High. Every long run reporting success does it:
   initializer + coding sessions reading progress file, feature list, git
   log [1]; 16 agents, ~2,000 fresh sessions, bare git repo as memory [5];
   25 h Codex run on four files (prompt, plans, runbook, status) [12];
   Ralph loops, fresh process per iteration [14]; `todo.md` recitation,
   file system as memory [8]; lead saves its plan outside the context,
   subagents return file references [4] (all reported). None relies on the
   compaction summary.
2. **Compaction summaries lose the artifact trail.** High. 36K
   production messages, three vendors' compressors: overall 3.35-3.70 of
   5, "which files changed" 2.19-2.45 for all; needs explicit file-state
   tracking [17] (measured, vendor-run). Compaction "doesn't always pass
   perfectly clear instructions to the next agent" [1] (reported).
3. **Mask old tool output before summarizing.** High for SWE-style
   workers. Observation masking halves cost and matches LLM summarization
   on SWE-bench Verified; observations ≈84 % of turn tokens [16]
   (measured). Tool-result clearing is the "lightest touch" compaction
   [2]; context editing alone +29 %, with memory tool +39 % [3]
   (measured, internal). Token-saving policies can take 20-80 % longer;
   tune per model [18] (measured).
4. **Fresh session with a hand-off beats compaction for weaker models.**
   Medium. "Context anxiety" (wrapping up early near the believed limit)
   needed resets for one model, not its successor [6][9] (reported). Amp
   removed compaction for goal-directed hand-off [10] (opinion). No
   controlled head-to-head found.
5. **Repeated LLM rewrites of accumulated context collapse it.** Medium.
   Monolithic rewrites shrink content and drop accuracy; incremental
   grow-and-refine +10.6 % [19] (measured, not coding). Anchored
   incremental summary beat full regeneration [17] (measured).
6. **Context files: short and human-written.** Medium. Context files
   lowered success vs none and raised cost >20 %; LLM-generated hurt,
   developer-written helped slightly; agents obey unnecessary rules [20]
   (measured). Claude Code: CLAUDE.md under 200 lines; root file and
   memory re-read from disk after compaction; hook output added earlier
   is summarized away; `SessionStart` matcher `compact` re-injects state
   [7] (doc).
7. **Hand-off content converges.** Medium (practice). Next goal,
   decisions and why, status with what is verified, blockers, next
   steps, files by path, how to verify [1][10][11][15]. Reference specs,
   plans, decisions, commits; never copy them [15]. Subagent returns
   ~1-2K tokens [2]. Written by the agent at a boundary it chose, not a
   threshold mid-edit [6][9]; structured parts produced by code [17].
8. **Memory servers are benchmarked on chat, not coding.** Medium.
   Hindsight: LongMemEval 39 -> 83.6 % [21]; vendor coding benchmark cut
   corrections per task (0.85 -> 0.36 for one agent) where the decisive
   rule lived only in past conversations, with no baseline holding the
   rule in a repo file [21] (measured, vendor). File-tools-only agent
   74.0 % on LoCoMo vs Mem0's reported 68.5 % [23][22] (measured,
   vendor). Memory also breaks solvable tasks by reuse without checking
   applicability [24]; injected experience did not raise resolution even
   with oracle retrieval, gated storage did (27.6 vs 24.9 %) [25]
   (measured).
9. **Living plan with decision log carries multi-hour runs.** Medium.
   Mandatory progress, surprises, decision log, outcomes; >7 h from one
   prompt [11]; decision notes "to prevent oscillation" [12] (reported).
10. **Context hygiene for tools.** Medium. Print few lines, log to
    files, one-line `ERROR` + reason, sampled fast tests [5]; long tool
    output to files, summary points to full history [13] (reported;
    -46.9 % tokens measured for MCP only).
11. **Harness hooks exist on both harnesses.** High (doc). pi:
    `session_before_compact` replaces or cancels the summary; `turn_end`
    can append a retain-none compaction (in-place reset) and mask old
    results with `context_edit`; context files sit in the system prompt
    and are never summarized [26]. Claude Code: `PreCompact`,
    `SessionStart` `compact`, `Stop`/`SubagentStop` [7].

## What the skill took

- All state in `work/` and git; "Start or resume" ritual identical for
  new session, compaction, crash [1][5][12].
- Resume order: `STATE.md`, status, `git log`, `git status`, verify
  command; failing verify is the next task [1].
- Git wins: `done` without a commit goes back to `review` [1][5].
- Size budgets: `PROJECT.md` ≤150 lines, `STATE.md` ≤60, scope ≤80,
  architecture section ≤80 [7][20].
- `STATE.md` short enough that a rewrite cannot collapse it; rewritten
  before acting on a decision and before stopping [6][19].
- Decisions append-only, referenced by id [11][12].
- Fresh worker per task; task uses well under half the worker's context
  [1][5][14].
- Report in a file, return block of a few lines; point, do not paste
  [2][15].
- Claude Code: `SessionStart` hook with matcher `compact` prints
  `STATE.md` [7].
- Memory opt-in (`memory: true`), only for the human's taste, unrecorded
  rationale, cross-project lessons; never status or decisions; a file
  beats a memory [21][24][25].
- Area scope file: mission, owns, decides, escalates, out of scope, done
  when [11][12].

## What was rejected

- Memory server as project state: chat benchmarks, no file baseline,
  breaks solvable tasks [21][23][24].
- Relying on the harness's compaction summary [1][17].
- Separate hand-off document: `STATE.md` plus task files are the
  hand-off; a copy goes stale [15].
- Append-only journal: git log is the history (design choice).
- JSON state: Markdown read by humans; script-only status writes [1].
- Custom pi compaction extension inside the skill: harness-specific; the
  skill stays portable [26].
- Long generated context files [20].

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | Effective harnesses for long-running agents | J. Young, Anthropic | reported | 2025-11-26 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents |
| 2 | Effective context engineering for AI agents | Rajasekaran et al., Anthropic | opinion | 2025-09-29 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| 3 | Managing context on the Claude Developer Platform | Anthropic | measured (internal) | 2025-09-29 | https://claude.com/blog/context-management |
| 4 | How we built our multi-agent research system | Hadfield et al., Anthropic | measured (internal) | 2025-06-13 | https://www.anthropic.com/engineering/multi-agent-research-system |
| 5 | Building a C compiler with a team of parallel Claudes | N. Carlini, Anthropic | reported | 2026-02-05 | https://www.anthropic.com/engineering/building-c-compiler |
| 6 | Harness design for long-running application development | P. Rajasekaran, Anthropic | reported | 2026-03-24 | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| 7 | Claude Code docs: context window, hooks, memory | Anthropic | doc | 2026-11 | https://code.claude.com/docs/en/context-window |
| 8 | Context Engineering for AI Agents: Lessons from Building Manus | Y. Ji, Manus | reported | 2025-07-18 | https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus |
| 9 | Rebuilding Devin for Claude Sonnet 4.5 | Cognition | reported | 2025-09 | https://cognition.com/blog/devin-sonnet-4-5-lessons-and-challenges |
| 10 | Handoff | Amp | opinion | 2025-10-23 | https://ampcode.com/news/handoff |
| 11 | Using PLANS.md for multi-hour problem solving | OpenAI | reported | 2025 | https://developers.openai.com/cookbook/articles/codex_exec_plans |
| 12 | Run long horizon tasks with Codex | OpenAI | reported | 2026 | https://developers.openai.com/blog/run-long-horizon-tasks-with-codex |
| 13 | Dynamic context discovery | Cursor | measured (MCP A/B) | 2026-01 | https://cursor.com/blog/dynamic-context-discovery |
| 14 | Ralph loop playbook | G. Huntley; C. Farr | reported | 2025-07 onward | https://claytonfarr.github.io/ralph-playbook |
| 15 | `handoff` skill | M. Pocock | opinion | 2026 | https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff |
| 16 | The Complexity Trap | Lindenbauer et al., JetBrains | measured | 2025-08 | https://arxiv.org/abs/2508.21433 |
| 17 | Evaluating context compression | Factory | measured (vendor) | 2025-12-16 | https://factory.com/news/evaluating-compression |
| 18 | Beyond Token Savings | Satish et al. | measured | 2026-09-26 | https://arxiv.org/abs/2609.32961 |
| 19 | ACE: Agentic Context Engineering | Zhang et al. | measured | 2025-10 | https://arxiv.org/abs/2510.04618 |
| 20 | Evaluating AGENTS.md | Gloaguen et al., ETH Zurich | measured | 2026-02 | https://arxiv.org/abs/2602.11988 |
| 21 | Hindsight (paper; 0.9.0 sde-bench post) | vectorize-io | measured (vendor) | 2025-12-14; 2026-08-06 | https://arxiv.org/abs/2512.12818 |
| 22 | Mem0 | Mem0 | measured (vendor) | 2025-04 | https://arxiv.org/abs/2504.19413 |
| 23 | Benchmarking AI agent memory | Letta | measured (vendor) | 2025-08-12 | https://www.letta.com/blog/benchmarking-ai-agent-memory |
| 24 | MemDev-Bench | — | measured | 2026-10-20 | https://arxiv.org/abs/2610.27524 |
| 25 | REM | — | measured | 2026-10-19 | https://arxiv.org/abs/2610.27377 |
| 26 | pi docs: compaction, extensions | Earendil Works | doc | 2026 | https://github.com/earendil-works/pi |
