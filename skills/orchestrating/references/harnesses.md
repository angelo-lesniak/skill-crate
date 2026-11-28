# Harnesses

How the roles map onto your harness's subagents.

## pi with pi-subagents

Use the `subagent` tool; the task text is the brief. With agents named
`scout`, `worker`, `reviewer`, and `orchestrator` whose prompts are the
contracts in `roles/` (TokenCrate's `roles` set ships them), name the
role as the agent. Otherwise use a general agent; the brief's `Role:`
line and `follow <path of this skill>/references/roles/<role>.md` give
it the contract.

Several children at once go in one call's `tasks` list with
`async: false`, one subagent call per turn. A session has as many
parallel requests as its model server has slots, and a child that waits
for its own children holds none: with two slots, run at most two
children at once and one area orchestrator at a time; scouts for a
creative or open decision run in waves of two.

## Claude Code

Use the Agent tool with `general-purpose` for every role, and start each
brief with `Role: <role>; follow <path of this skill>/references/roles/<role>.md`.
Subagents can start their own subagents (three levels by default), so an
area orchestrator is a subagent like the others; tell workers, reviewers,
and scouts in their brief that they start none. To put the state back
after a compaction, a `SessionStart` hook with the matcher `compact` can
print `work/STATE.md`.

## Models

Give the reviewer and area orchestrators a model at least as strong as
the workers': a reviewer on a weaker model approves what it cannot
judge. `review-model` in `PROJECT.md` names a stronger one for a second
review at each milestone.
