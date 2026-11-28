# Memory

Read only when `PROJECT.md` sets `memory: true`. The files stay the
source of truth; memory holds what no file holds.

Store, one fact per entry, dated, with its source:

- the human's preferences and taste from conversations, feedback, and
  blocker answers (tone, style, what they disliked), in their words;
- lessons that hold beyond this project: a tool quirk, an approach that
  failed.

Never store task status, decisions, blockers, architecture, or data: a
file holds them, and a copy in memory goes stale.

Store after a human answer or feedback, and at each milestone review.
Ask the memory before a creative or open decision and before writing a
task that touches the human's taste; put what applies in the task's
Pointers, because subagents get no memory. A file beats a memory; a newer
statement by the human beats an older one, so store the correction.

pi with Hindsight: store with `hindsight_ingest_document`, ask with
`hindsight_reflect`; recall into each turn is automatic.
