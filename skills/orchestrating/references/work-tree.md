# The work tree

```
work/
  PROJECT.md                 goal and rules; stable; ≤150 lines
  STATE.md                   where the project is now; ≤60 lines
  DECISIONS.md               decisions that cross areas
  BLOCKERS.md                questions only the human can answer
  areas/<area>/SCOPE.md      an area orchestrator's brief; ≤80 lines
  areas/<area>/STATE.md      its STATE.md
  areas/<area>/DECISIONS.md  its decisions
  tasks/T-001-<slug>.md      one per task
  reports/T-001.md           worker report
  reports/T-001.review.md    verdict; M1.review.md for a milestone
  findings/<topic>.md        scout findings
<architecture document>      outside work/, named by PROJECT.md
```

## Commands

`work.mjs` writes a new project's files, statuses, notes, decisions, and
blockers in the right format with the next free id; `check` validates
everything else, including each `[fill: ...]` that `init` left.

```text
init [--areas a,b] [--autopilot] [--memory]
ready | status | check
new <area> <slug> --title "<title>" [--deps T-001,T-002] [--verify "<command>"]
    [--model <role|provider/id>]
set <T-id> <status> [--note "<text>"]
brief <T-id> <worker|reviewer> | brief <M-id> reviewer
note <T-id> "<text>"
decide "<title>" --why "<text>" --rejected "<text>" --owner "<text>"
       --cost "<text>" [--area <area>] [--ruling]
block "<question>" [--blocks T-001,T-002] --recommended "<text>" --default "<text>"
answer <B-id> "<answer>" [--defaulted]
show <T-id|D-id|B-id>
```

All take `--dir <work dir>` (default `./work`) and `--json`; text
arguments are one line. `brief` prints the first lines of a worker or
reviewer brief, with the paths `set` checks; for a milestone (`M1`),
those of its review, with its line under `Milestones:` and `verify`.
`block` sets the named tasks to `blocked`; `answer` prints them, and
you set them back to `todo`. `init --areas` also writes the architecture document at
`docs/architecture.md` unless the project has one.

## PROJECT.md

```markdown
---
autopilot: true
memory: true
verify: npm test
architecture: docs/architecture.md
worker-model: <provider/id[:thinking]>
milestone-model: <provider/id[:thinking]>
---

# <Project name>

Goal: <what exists when done; ≤5 lines>
Done when: <observable checks>
Scope: <ceilings: what is out, sizes, platform>
Direction: <feel, must-haves, no-gos, references; or none>
Milestones:
1. M1 <name>: <exit criterion a reviewer can check>
Areas: <area> -> work/areas/<area>/SCOPE.md, owner
Stop and ask the human only when: <the project's own stop conditions>
```

`verify` proves the whole project works. Optional: `autopilot` lets the
harness keep you going while tasks are ready; `memory` means read
[memory](memory.md); `architecture` is a path from the project root.
`<role>-model` runs a role on a model of the harness's model list:
`worker`, `reviewer`, `scout`, `orchestrator` (area orchestrators), and
`milestone` (the milestone review; also read as `review-model`). A
value is `provider/id`, optionally with a thinking level
`:off|minimal|low|medium|high|xhigh|max`; a role without one keeps the
harness's default. `check` requires a `verify` that parses as a shell
command, each `<role>-model` in that format, text on the `Goal:` and
`Done when:` lines or a list (`- `, `* `, or `1. `) under them, and a
`1. ` line under `Milestones:`.

## The architecture document

The system map, for a project with more than one area: what each area
is for, how areas interact, which tooling exists or gets built. The top
orchestrator writes it before the first area starts; an area changes
only its own section, after its parent's ruling. Each `## ` section is
≤80 lines, so a task points to one (`docs/architecture.md#physics`);
each area in `work/areas/` has a `## <area>` section.

```markdown
## Overview      <parts and main flow; ≤20 lines>
## <area>        Role, Owns (paths, interfaces), Uses, Used by
## Interactions  <who calls whom, events, frame or request order>
## Tooling       <what exists, what the tooling area builds; commands>
## Conventions   <rules every area follows>
```

## STATE.md

Only what `work.mjs status` cannot derive; the top file has one line per
area.

```markdown
Milestone: M1 <name>
Last verified: <commit> `<verify>` pass
Next: 1. <next action> 2. ... (≤3)
Notes: <≤5 lines no other file holds>
```

`init` writes `Milestone: none; PROJECT.md awaits the human's approval`;
`check` reports any task while that line stands.

## Decisions and blockers

A decision goes in its area's `DECISIONS.md` when only that area is
affected, else in `work/DECISIONS.md`; a ruling is a decision taken to
keep work moving. A blocker is a question only the human can answer: a
credential, a package agents cannot install, taste, money. Its default
applies only to a reversible choice, once nothing else is ready.

## areas/<area>/SCOPE.md

```markdown
# Area: physics
Mission: <one sentence>
Owns: src/physics/; `World.step(dt)`, `Body`
Architecture: docs/architecture.md#physics
Decides: <what this area settles alone>
Escalates: interface changes, new dependencies
Out of scope: <neighbouring areas>
Done when: <checks a reviewer can run>
```

## tasks/T-###-<slug>.md

A vertical slice one worker finishes in one fresh session, verifiable on
its own, using well under half of the worker's context. `new` writes the
frontmatter and sections.

```markdown
---
id: T-004
title: Ball bounces off the paddle
status: todo
area: physics
deps: [T-002, T-003]
verify: npm test -- physics
---
## Goal
<≤3 lines>
## Acceptance
- [ ] <checkable criterion>
## Out of scope
- <what the worker must not touch>
## Pointers
- src/physics/world.ts: `World.step` resolves collisions
- docs/architecture.md#physics; D-003
## Notes
<current facts for later tasks>
## Summary
<what landed, written by the worker; ≤3 lines; dependent tasks read it>
```

Boxes stay unticked; the verdict is the record. An optional `model:`
line after `deps` (`new --model`) runs every child dispatched on the
task on that model, such as a strong one for a hard task: a role with a
`<role>-model` in `PROJECT.md`, or one of its values; `check` reports
any other.

Status moves (`set` refuses others):

- todo → doing: the worker, before it changes anything. `doing` is no
  lock: you dispatch one worker per task.
- doing → review: the worker, after its report.
- review → done: the orchestrator, after a `pass` verdict.
- review → doing: after a `fail`, reason in `--note`.
- done → review: the change is not in git.
- any → blocked / dropped, blocked → todo: the orchestrator, with a note.

`set` to the status a task already has succeeds and changes only the
notes (`--note`), so repeating a move another agent made is no error.

Ready: `todo` with every dep `done`. A dispatched task needs at least one
Acceptance criterion. A move back to `doing` or `review` deletes a `pass`
verdict, which belongs to the change it reviewed; a `fail` verdict stays
for the next worker.
