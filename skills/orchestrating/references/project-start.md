# Project start

Use this when the human starts a new project in your session. You
interview them, write `work/`, get their approval, and then orchestrate
in the same session.

## Interview

- Facts are yours to find, decisions are the human's. Before the first
  question, list the project's files with one command and read at most
  three (README, manifest, main entry point); look up anything else when
  a question needs it.
- One question per message, then wait for the answer. Word it so that
  "yes" accepts your recommendation:
  - an open topic (marked "propose"): one proposed answer of at most
    five lines; ask the human to confirm or correct it;
  - a choice: two to four numbered options of one line each, and your
    recommendation with its reason.
- Skip a topic the idea already settles; say in one line what you took
  from the idea, so the human can correct it.
- Each answer can change the next question; ask only questions whose
  premises are settled.
- "You decide" takes your recommendation; keep the topic for the
  approval message.
- Stop when every topic below is answered or skipped.

Topics, in this order:

1. Goal (propose): what exists when done, and for whom.
2. Done when (propose): checks someone can observe (a command passes, a
   level plays to the end).
3. Platform (choice): where it runs, such as a browser, a desktop, a
   phone, a server.
4. Size (propose): the ceiling, such as how many screens, levels, or
   features.
5. Out of scope (propose): what the project does not do.
6. Direction (choice), for a game, an interface, or a story: two or
   three one-line directions, each with who it is for, the feeling,
   must-haves, and no-gos. A technical choice with several credible
   options (engine, language, storage) gets the same form. When no
   option fits, one option is "leave it open and settle it after
   approval".
7. Milestones (propose): two to four, the first the smallest version
   that runs, each with an exit criterion a reviewer can check.
8. Areas (choice): see below.
9. Verify (propose): one shell command that proves the whole project
   works, for the chosen stack, such as `npm run verify`.
10. Autopilot (choice): whether you keep working while tasks are ready;
    recommend yes when the human will not watch.
11. Stop conditions (propose): what makes you stop and ask, beyond the
    list in the skill.

Ask about memory only when the session has a memory tool. Ask about
models only when the harness lists models besides the session's
([harnesses](harnesses.md#models)): one choice of which roles run on
which model, the options built from exact ids of that list, never from
memory; recommend every role on the session model unless the human
named another. With an `orchestrator-model`, propose a `reviewer-model`
too: in some harnesses an area's reviewers otherwise run on the
orchestrator's model.

## Areas

Ask in plain words, with the part names you propose, for example: "One
coordinator for everything, or one per part: `engine` (src/engine/) and
`ui` (src/ui/)?" Recommend one, with the reason in terms of the answers:

- One coordinator (`init`): you dispatch every task. Fits when each
  milestone needs about ten tasks or fewer, or the parts share most
  files.
- One per part (`init --areas engine,ui`): two or more parts with
  lowercase-hyphenated names, each run by an area orchestrator. Fits
  when parts own separate files and meet at a few interfaces, and a
  milestone needs more than about ten tasks.

## Write and approve

1. `node <this skill>/scripts/work.mjs init [--areas <a>,<b>]
   [--autopilot] [--memory]`; it refuses an existing `work/`.
2. Replace every `[fill: ...]` in the files it lists with the answers;
   Platform, Size, and Out of scope go on the `Scope:` line; chosen
   models replace their commented `<role>-model` lines. The
   `verify:` line holds the command and nothing else, because agents run
   it as is; what it checks goes under `Done when:`. A direction
   left open: `Direction: open: <the question>; settle via creative
   direction` (or open decisions). With areas: each area's `SCOPE.md`
   and its `## <area>` section of the architecture document, which you
   add when the document existed before `init`.
3. Run `work.mjs check` until it reports no problem.
4. Show `PROJECT.md` and each `SCOPE.md` in full, list each topic the
   human left to you with your choice, and ask: approve, or name what to
   change. Change and show again until approved. Write no task and no
   code before the approval.
5. After the approval: record each choice left to you with `decide`;
   rewrite `work/STATE.md` (`Milestone: M1 <name>; PROJECT.md approved`,
   and `Next:` from Start step 2 or 3); continue with Start step 2 in
   this session.

A later change to `Goal`, `Done when`, `Scope`, or the stop conditions
needs the human's approval: show it and ask before acting on it. Other
changes to `PROJECT.md`, such as a settled direction or a new
milestone, need none.
