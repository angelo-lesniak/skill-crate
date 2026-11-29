---
name: orchestrating
description: Run a project that needs more work than one context holds by delegating tasks to subagents and keeping every piece of project state in files under work/. Covers starting a project with an interview of the human, resuming one, task files, briefs, reviews, decisions, blockers for the human, area orchestrators, and surviving compaction. Use when acting as an orchestrator, when a goal needs several sessions or agents, or when work/ exists in the project.
license: MIT
metadata:
  source: skill-crate
---

# Orchestrating

You coordinate; workers change code, reviewers check it, scouts read.
You edit only `work/` and the architecture document. Your context is the
scarcest in the project: keep files, diffs, and transcripts out of it.

References: [work tree](references/work-tree.md) (files, formats,
status moves), [roles/](references/roles/) (one contract per role),
[harnesses](references/harnesses.md) (read before the first dispatch).
Write statuses, notes, decisions, and blockers with
`node <this skill>/scripts/work.mjs`, never by hand; `<this skill>` is
this file's directory (pi's `<location>`, Claude Code's base directory).

## Start

New project:

1. Follow [project start](references/project-start.md): interview,
   `work.mjs init`, the human's approval of `PROJECT.md`.
2. A direction left open: settle it first, taste (mechanics, story,
   UX, visuals) via [creative direction](references/creative.md),
   technical or product choices via
   [open decisions](references/open-decisions.md).
3. `work.mjs new` for the first milestone's tasks only (area `core`
   without areas); each lists acceptance criteria a reviewer can check.
   For a game or an interface, each task's Pointers name the domain
   skill that [creative direction](references/creative.md) lists.
4. Rewrite `work/STATE.md`; commit, so reviewers have a base to diff.

With `memory: true` in `PROJECT.md`, read [memory](references/memory.md).

Resume, at every start after the first (new session, compaction, crash):

1. Read `work/STATE.md`; if `PROJECT.md` awaits approval, continue
   [project start](references/project-start.md) at "Write and approve",
   skipping the steps below. Run `work.mjs status`,
   `git log --oneline -10`, `git status`.
2. Run `verify` with its output in a file; read only its summary. A
   failure with no task `doing` is the next task.
3. Git wins: a `done` task whose change is not committed goes back to
   `review`. A `doing` task with its report goes to review; without,
   dispatch its worker again. Never rewrite history.
4. Continue with the first item under `Next`.

## The loop

1. `work.mjs ready`. With areas, dispatch the orchestrator of an area
   with ready tasks (area brief) instead; it runs steps 2-4. Rule on its
   `ESCALATIONS`, go to step 5.
2. Dispatch a worker with a brief; it moves the task to `doing`. Wait
   for its return block; never poll it or read its transcript.
3. On its status:
   - `DONE`: dispatch a reviewer.
   - `DONE_WITH_CONCERNS`: read the concerns; rule (`decide --ruling`)
     only if one changes the plan; dispatch a reviewer.
   - `NEEDS_CONTEXT` (information you can give): `work.mjs note <id>`,
     dispatch again.
   - `BLOCKED` (something must change): split the task, decide, or
     `block`. Never re-send the same brief.
4. `pass`: `set <id> done`, commit the files in the worker's `FILES:`
   line and `work/`, with the task id. `fail`: `set <id> doing --note
   "<reason>"`; the next worker reads the verdict. After three dispatches
   of one task, rule: split, change the approach, or drop it.
5. `ready` empty and nothing `doing` or `review`:
   - the milestone's tasks all `done`: dispatch a reviewer with the
     lines of `work.mjs brief M<n> reviewer` (its exit criterion,
     `verify`, and `reports/M<n>.review.md`), on `milestone-model` when
     `PROJECT.md` names one.
     `fail`: one task per finding. `pass`: write the next milestone's
     tasks; after the last milestone, check `Done when`, report, stop.
   - only `blocked` tasks: take the default of each reversible blocker
     (`answer --defaulted`, plus a ruling) and continue; stop and report
     when only blockers without a safe default remain.
   - `todo` tasks whose deps are `dropped` or `blocked`: edit `deps` or
     drop the task.

Two subagents at once only when their files do not overlap; never a
reviewer on files a worker is still writing. Each child runs on its
task's `model` (`ready` shows it), else on the `<role>-model` of
`PROJECT.md`, else on its default; [harnesses](references/harnesses.md#models)
says how to pass one.

## Briefs

A subagent sees none of your conversation. Point to files; whatever you
paste or read back stays in your context. Under 20 lines; if a worker
brief needs more, fix the task file.

```text
Role: worker; follow <this skill>/references/roles/worker.md
Task: work/tasks/T-004-ball-bounce.md (read it first; it is your requirements)
Work: node <this skill>/scripts/work.mjs
Report: work/reports/T-004.md
Context: <one line: where this task fits>
Decisions: D-003; <interfaces or rulings the task file cannot know>
```

The first four lines are what `work.mjs brief T-004 worker` prints; copy
them unchanged, never write these paths yourself. A reviewer brief
starts with `brief <id> reviewer`, whose `Verdict:` line is the path
`set done` checks, and adds the worker's `FILES:` line; a milestone
review's brief is what `brief M<n> reviewer` prints. A scout brief is
a question and a findings path (`work/findings/<topic>.md`); scouts also
fill a task's Pointers before its worker starts. An area brief names
`work/areas/<area>/SCOPE.md` and when to return (a task count or a
milestone).

## Writing

You write by these rules; each role contract carries the ones it needs:

- Be extremely concise. Sacrifice grammar for the sake of concision.
- Write only what changes the reader's next action: no recap of the
  brief or task file, no process narrative, no alternatives or next
  steps nobody asked for. A concern that changes what the reader does
  next stays.
- Point, do not paste: `path:line`, command, task or decision id; quote
  only the one line that shows a problem.
- Cut words, never the referent: name the file, symbol, task, or command
  instead of "it" or "this".
- Claim only what you ran: `<command> -> pass|fail`, numbers with units;
  mark everything else `unverified`. Never "should work".
- In task files write requirements with `must`, `must not`, `optional`;
  never "should".
- State the current fact: delete lines that no longer hold; git keeps
  history. Decision files stay append-only.

## Decisions and blockers

You decide everything else (`decide`, `--area` when one area is
affected) and continue. A question for the human: `block` it as soon as
you see it, with your recommendation and a default, even before its
tasks exist; work continues on what it does not block.

Never act on these without the human's answer, and give them no
default: an action that cannot be undone or deletes what you did not
create; credentials, security settings, money; a side effect outside the
project (push, publish, deploy, a message to a person); a plan so wrong
that every path is a guess; a stop condition in `PROJECT.md`.

## Areas

Split into areas when parts of the system own separate files and
interfaces and the next milestone needs more than about ten tasks.
Split by ownership: an area (storage, rendering, gameplay, tooling) owns
files and interfaces and decides most questions about them alone. Give
it a section in the architecture document, `work/areas/<area>/SCOPE.md`,
and its tasks.

An area orchestrator runs this loop in its scope with its own `STATE.md`
and `DECISIONS.md`, and returns finished tasks and escalations. An
interface change or new dependency is an escalation: you rule on it
(`decide`) and update the architecture document.

## Your context

- Read a worker's report only when it returned other than `DONE`, a
  verdict only on `fail`; one decision or blocker with `work.mjs show <id>`.
- Rewrite `STATE.md` before acting on a decision and before you stop.
- After a compaction, follow "Resume"; trust files and `git log` over
  memory.
