# Interaction

## Keyboard

- The most frequent tasks work with the keyboard only; Tab, Enter,
  Escape, and `/` for search behave as expected; shortcuts for the top
  two or three tasks.
- No browser or system shortcut is overridden (copy, paste, select all,
  find), except Ctrl/Cmd+K for a command palette.
- With more commands than fit in visible controls (roughly fifteen), a
  command palette lists every command, matches typos and synonyms,
  ranks by the current view, and shows each shortcut; `?` lists all
  shortcuts. Shortcuts appear muted in menus and tooltips.
- Settings and commands are searchable with aliases (a table of user
  words and the expected result is a unit test).

## Speed

- Writes that can be undone are optimistic and roll back on failure;
  payments and irreversible actions wait for the server.
- On the frequent task nothing waits for an animation; no flash of an
  empty list between loading and loaded; flicker is a bug.

## Attention

- One notification at a time, never promotional, each dismissible for
  good; activity collects in one place instead of interrupting.
- Long work shows its stage, details, cancel, and a timeout.
- No tour on first run: an empty state with one action that creates real
  content, or sample data to act on; nothing a newcomer needs starts
  collapsed.

Checks: Playwright measures key press to DOM change for the frequent
task with the network stubbed and fails above 100 ms; every registered
command appears in the palette and no two share a key in one scope; a
response delayed past 10 s shows changing progress and a working
cancel.
