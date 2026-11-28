# Multi-agent coding: when do extra agents pay? Researched November 2026

Evidence types: **measured** (controlled comparison or metric with
method), **reported** (production numbers, no method), **opinion**
(design reasoning, anecdote). Target setting: cloud models, or local
models with 2-4 parallel slots of ~88K context.

## Findings, ranked

1. **Sequential, state-dependent work loses with multi-agent.** High.
   Kim et al., 180 configs, 4 benchmarks (none coding): PlanCraft -39 to
   -70 % for every multi-agent variant; decomposable Finance +80.8 %
   centralized; gains vanish once single-agent baseline > ~45 %;
   centralized token overhead +285 % [18] (measured). Anthropic: "most
   coding tasks" are a poor fit [1]; Codex docs, Cognition, LangChain:
   parallel reads fine, parallel writes conflict [9][10][14] (opinion).
2. **Independent verification with real execution has the best
   evidence.** High. MAST: adding a high-level objective-verification step
   +15.6 %, largest intervention; verifiers mostly check "does it compile"
   [19]. Self-correction works only with external feedback (tests,
   execution) [25]; LLM judges prefer own output [26]; agents "pass"
   contradictory tests by editing them, 39-76 % [27]; agent-written tests
   in the same context barely move SWE-bench results [28] (all measured).
   Out-of-the-box evaluator approved bugs it found; separate skeptical
   evaluator "far more tractable" [4] (reported). Clean-context reviewer
   seeing only the diff works in production [10] (reported). Testing
   like a user (browser e2e) beat unit tests and curl, which led to
   premature "done" [3] (reported).
3. **Failures sit in specification, termination, verification, not
   roles.** High. MAST, 1,642 traces, 7 frameworks: step repetition
   15.7 %, unaware of termination 12.4 %, disobey task spec 11.8 %;
   disobey role spec 1.5 % [19]. Personas in system prompts: no gain,
   effect random across 162 roles [24] (both measured).
4. **Planner/manager split needs a capability gap.** Medium. Strong
   manager + weak worker 62 % ≈ strong solo 60 %; weak manager + weak
   worker 42 % < weak solo 44 %; review-only loop +~2 pp, structured
   exploration/planning +~11 pp [29] (measured). Send-back
   authority helps only when the manager verifies, not opines [30]
   (measured, not coding). Cheap workers after a frontier planner: $1,339
   vs $10,565, similar quality [13] (reported). Weak primary model bad at
   knowing when to escalate [10] (reported). Splitting reasoning from
   editing helps even with one model: 77.4 -> 80.5 % [15] (measured).
5. **Briefs and hand-backs, not transcripts.** High (convergent
   practice). Brief = objective, output format, tools, boundaries; vague
   briefs duplicated work [1]. Subagent returns ~1-2K tokens [2]; outputs
   to files, references back [1]; worker hand-back = done, concerns,
   deviations, findings [12]. Polling background agents pulled tens of
   thousands of tokens into the orchestrator [16]. All reported/opinion.
6. **One owner per decision.** Medium. Parallel subagents built
   inconsistent styles because decisions were not made up front [9]
   (opinion). Planners duplicating decisions: >70,000 merge conflicts,
   54 crates vs <1,000, 9 crates after "no two subtrees decide the same
   question" [13] (reported).
7. **Parallelism pays only on independent work with an oracle.** High.
   16 agents on one kernel build hit the same bug, no faster than 1, until
   GCC as oracle split failures [5] (reported). Flat shared file with
   locks: 20 agents at the throughput of 2-3; integrator role became a
   bottleneck [11][12] (reported). Caps: 3-5 teammates [8]; no
   delegation for same-file edits [7]; 2-4 per wave [16]; reasoning thins
   past 3-4 agents [18].
8. **Debate is not a decision mechanism.** Medium-high. Voting over
   independent answers explains most debate gains [20]; debate can end
   worse than one agent [21]; sycophancy forces premature consensus [22]
   (measured). Diverse-persona discussion helped only creativity tasks
   [23] (measured).
9. **Hierarchy: production yes, controlled evidence none.** Low.
   Recursive planners work at hundreds of agents [11][12]; overloaded
   executor and over-prescriptive managers failed [10][12] (reported).
   No coding study of 2+ orchestrator layers vs 1.
10. **Every harness part encodes a model weakness.** Medium. Ablating
    with a stronger model removed sprints, kept planner and one final
    evaluator pass; harness ~20x solo cost, solo game broken [4]
    (reported). Stall counter triggers replanning [17]
    (measured system, threshold opinion). "Simplest solution, add
    complexity only when needed" [6] (opinion).
11. **Cost.** High. Multi-agent ~15x chat tokens; token usage explains
    80 % of variance [1] (measured, internal eval).

## What the skill took

- One writer at a time; second worker only in another area with no
  shared files; scouts and reviewers beside a worker [1][9][10][18].
- Reviewer in a clean context, runs verify and the behaviour itself,
  weakened test = `fail`, never edits code [19][25][26][27].
- Workers never set `done`; reviewer verdict decides [26][27].
- Roles as contracts (inputs, outputs, stop conditions), no persona
  text [19][24].
- Brief under 20 lines pointing to files; return block of a few lines,
  report in a file; never poll or read transcripts [1][2][12][16].
- Each decision one owner; areas split by ownership; interface change
  escalates [9][13].
- Open decisions: isolated scout drafts scored against written criteria,
  no discussion between them [20][21].
- Three failed review rounds: split, change, or drop [17].
- Dispatch only with checkable acceptance criteria [19].

## What was rejected

- Debate or consensus rounds: sycophancy, no gain over voting [20][21].
- Persona prompts ("you are a senior architect"): no measured effect [24].
- Peer-to-peer agent chat, shared lock file without hierarchy [11][19].
- Integrator or judge in the hot path: bottleneck [11][12].
- Agent-written tests as proof of done: weak evidence [27][28].
- Fixed multi-layer hierarchy: no controlled evidence; areas only on
  context overflow [12].
- Large parallel fan-out: overhead past 3-4 agents; slot count caps it
  anyway [8][18].

## Sources

| # | Title | Author / org | Type | Date | URL |
|---|---|---|---|---|---|
| 1 | How we built our multi-agent research system | Hadfield et al., Anthropic | measured (internal) | 2025-06-13 | https://www.anthropic.com/engineering/multi-agent-research-system |
| 2 | Effective context engineering for AI agents | Rajasekaran et al., Anthropic | opinion | 2025-09-29 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents |
| 3 | Effective harnesses for long-running agents | J. Young, Anthropic | reported | 2025-11-26 | https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents |
| 4 | Harness design for long-running application development | P. Rajasekaran, Anthropic | reported | 2026-03-24 | https://www.anthropic.com/engineering/harness-design-long-running-apps |
| 5 | Building a C compiler with a team of parallel Claudes | N. Carlini, Anthropic | reported | 2026-02-05 | https://www.anthropic.com/engineering/building-c-compiler |
| 6 | Building effective agents | Schluntz, Zhang, Anthropic | opinion | 2024-12-19 | https://www.anthropic.com/engineering/building-effective-agents |
| 7 | Subagents (docs); How and when to use subagents | Anthropic | opinion | 2026-04-07 | https://code.claude.com/docs/en/sub-agents |
| 8 | Agent teams (docs) | Anthropic | opinion | 2026 | https://code.claude.com/docs/en/agent-teams |
| 9 | Don't Build Multi-Agents | W. Yan, Cognition | opinion | 2025-06-12 | https://cognition.com/blog/dont-build-multi-agents |
| 10 | Multi-Agents: What's Actually Working | W. Yan, Cognition | reported | 2026-04-22 | https://cognition.com/blog/multi-agents-working |
| 11 | Scaling long-running autonomous coding | W. Lin, Cursor | reported | 2026-01-14 | https://cursor.com/blog/scaling-agents |
| 12 | Towards self-driving codebases | W. Lin, Cursor | reported | 2026-02-05 | https://cursor.com/blog/self-driving-codebases |
| 13 | Agent swarms and the new model economics | W. Lin, Cursor | reported | 2026-07-20 | https://cursor.com/blog/agent-swarm-model-economics |
| 14 | Codex subagents (docs); A practical guide to building agents | OpenAI | opinion | 2025-2026 | https://developers.openai.com/codex/concepts/subagents |
| 15 | Separating code reasoning and editing | P. Gauthier, Aider | measured | 2024-09-26 | https://aider.chat/2024/09/26/architect.html |
| 16 | The Orchestrator's Tax | R. Garg, Thoughtworks | opinion | 2026-07-28 | https://martinfowler.com/articles/orchestrator-tax.html |
| 17 | Magentic-One | Fourney et al., Microsoft | measured | 2024-11 | https://arxiv.org/abs/2411.04468 |
| 18 | Towards a Science of Scaling Agent Systems | Kim et al., Google | measured | 2025-12 | https://arxiv.org/abs/2512.08296 |
| 19 | Why Do Multi-Agent LLM Systems Fail? (MAST) | Cemri et al., UC Berkeley | measured | 2025-03 | https://arxiv.org/abs/2503.13657 |
| 20 | Debate or Vote | Choi, Zhu, Li | measured | 2025-08 | https://arxiv.org/abs/2508.17536 |
| 21 | Talk Isn't Always Cheap | Wynn, Satija, Hadfield | measured | 2025-09 | https://arxiv.org/abs/2509.05396 |
| 22 | Peacemaker or Troublemaker | Yao et al. | measured | 2025-09 | https://arxiv.org/abs/2509.23055 |
| 23 | LLM Discussion | Lu et al. | measured | 2024-05 | https://arxiv.org/abs/2405.06373 |
| 24 | When "A Helpful Assistant" Is Not Really Helpful | Zheng et al. | measured | 2023-11 | https://arxiv.org/abs/2311.10054 |
| 25 | When Can LLMs Actually Correct Their Own Mistakes? | Kamoi et al. | measured (survey) | 2024-06 | https://arxiv.org/abs/2406.01297 |
| 26 | LLM Evaluators Recognize and Favor Their Own Generations | Panickssery, Bowman, Feng | measured | 2024-04 | https://arxiv.org/abs/2404.13076 |
| 27 | ImpossibleBench | Zhong, Raghunathan, Carlini | measured | 2025-10 | https://arxiv.org/abs/2510.20270 |
| 28 | Rethinking the Value of Agent-Generated Tests | — | measured | 2026-02 | https://arxiv.org/abs/2602.07900 |
| 29 | Can AI Models Direct Each Other? | Liu | measured | 2026-03 | https://arxiv.org/abs/2603.26458 |
| 30 | Loop-Back Authority in LLM Agent Teams | Agachan et al. | measured | 2026-09 | https://arxiv.org/abs/2609.14767 |
