#!/usr/bin/env node
// Reads, validates, and writes the work tree described in
// references/work-tree.md. One file, no dependencies: it runs wherever
// Node 18+ runs, inside an agent container as well as next to Claude Code.
//
// Agents call the write commands instead of editing frontmatter or entry
// lists by hand: small models break hand-edited formats, and one command
// costs less than reading and rewriting a file. Every write goes to a temp
// file in the same directory and is renamed over the target.
//
// Usage (every command also takes --dir <work dir>, default ./work):
//   node work.mjs init [--areas a,b] [--autopilot] [--memory] [--json]
//   node work.mjs ready [--json]
//   node work.mjs status [--json]
//   node work.mjs check [--json]
//   node work.mjs new <area> <slug> --title "<title>" [--deps T-001,T-002] [--verify "<command>"] [--model <role|provider/id>] [--json]
//   node work.mjs set <T-id> <status> [--note "<text>"] [--json]
//   node work.mjs brief <T-id> <worker|reviewer> [--json]
//   node work.mjs brief <M-id> reviewer [--json]
//   node work.mjs decide "<title>" --why "<text>" --rejected "<text>" --owner "<text>" --cost "<text>" [--area <area>] [--ruling] [--json]
//   node work.mjs note <T-id> "<text>" [--json]
//   node work.mjs block "<question>" [--blocks T-001,T-002] --recommended "<text>" --default "<text>" [--json]
//   node work.mjs answer <B-id> "<answer>" [--defaulted] [--json]
//   node work.mjs show <T-id|D-id|B-id> [--json]
// Exit 0 on success, 1 when check finds problems or a write is refused,
// 2 on a usage error.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const STATUSES = ['todo', 'doing', 'review', 'done', 'blocked', 'dropped'];
// Moves besides any -> blocked and any -> dropped, which every status allows.
const MOVES = { todo: ['doing'], doing: ['review'], review: ['done', 'doing'], blocked: ['todo'], done: ['review'] };
const DISPATCHED = ['doing', 'review', 'done'];
const TASK_KEYS = ['id', 'title', 'status', 'area', 'deps', 'verify'];
const BLOCKER_STATUSES = ['open', 'answered', 'defaulted'];
const LIMITS = { 'PROJECT.md': 150, 'STATE.md': 60 };
const SCOPE_LIMIT = 80;
const ARCHITECTURE_SECTION_LIMIT = 80;
const TASK_ID = /^T-\d{3,}$/;
const MILESTONE_ID = /^M\d+$/;
const TASK_FILE = /^(T-\d{3,})-([a-z0-9]+(?:-[a-z0-9]+)*)\.md$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
// What `init` leaves for the interview to fill; `check` reports each one
// left. Also `[fill]`, other spacing or case, and one that runs past its
// line, but not an index or attribute in code (`ctx[fill]`), which follows
// a name.
const PLACEHOLDER = /(?<![\w\])])\[\s*fill\s*(?::[^\]]*\]?|\]|$)/i;
const ARCHITECTURE = 'docs/architecture.md';
const AWAITS_APPROVAL = /awaits the human's approval/;
// PROJECT.md's `<role>-model` keys; `review-model` stands for
// `milestone-model`. A value is `provider/id`, optionally `:<thinking level>`.
const ROLES = ['worker', 'reviewer', 'scout', 'orchestrator', 'milestone'];
const THINKING = ['off', 'minimal', 'low', 'medium', 'high', 'xhigh', 'max'];
const MODEL = /^[A-Za-z0-9][\w.-]*\/\S+$/;

// The synopsis of each command; its --options are the ones it accepts.
const USAGE = {
  init: 'init [--areas a,b] [--autopilot] [--memory] [--json]',
  ready: 'ready [--json]',
  status: 'status [--json]',
  check: 'check [--json]',
  new: 'new <area> <slug> --title "<title>" [--deps T-001,T-002] [--verify "<command>"] [--model <role|provider/id>] [--json]',
  set: 'set <T-id> <status> [--note "<text>"] [--json]',
  brief: 'brief <T-id> <worker|reviewer> | brief <M-id> reviewer [--json]',
  decide: 'decide "<title>" --why "<text>" --rejected "<text>" --owner "<text>" --cost "<text>" [--area <area>] [--ruling] [--json]',
  note: 'note <T-id> "<text>" [--json]',
  block: 'block "<question>" [--blocks T-001,T-002] --recommended "<text>" --default "<text>" [--json]',
  answer: 'answer <B-id> "<answer>" [--defaulted] [--json]',
  show: 'show <T-id|D-id|B-id> [--json]',
};
const ARITY = { init: 0, ready: 0, status: 0, check: 0, new: 2, set: 2, brief: 2, note: 2, decide: 1, block: 1, answer: 2, show: 1 };
const FLAGS = new Set(['json', 'ruling', 'defaulted', 'autopilot', 'memory']);

class UsageError extends Error {}
// A well-formed request the tree does not allow; exits 1 like a failed check.
class Refusal extends Error {}

function parseArgs(argv) {
  const opts = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const m = /^--([a-z]+)(?:=(.*))?$/.exec(arg);
    if (!m) { opts._.push(arg); continue; }
    const [, key, inline] = m;
    if (FLAGS.has(key)) { opts[key] = true; continue; }
    const value = inline ?? argv[++i];
    if (value === undefined) throw new UsageError(`--${key} needs a value`);
    opts[key] = value;
  }
  return opts;
}

const read = (file) => fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
const isFile = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isFile() ?? false;
const isDir = (file) => fs.statSync(file, { throwIfNoEntry: false })?.isDirectory() ?? false;
const lineCount = (text) => (text === '' ? 0 : text.replace(/\n$/, '').split('\n').length);
const unquote = (v) => v.replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1');
const idNumber = (id) => Number(id.slice(2));
const formatId = (prefix, n) => `${prefix}-${String(n).padStart(3, '0')}`;
const bare = (line) => line.replace(/\r?\n$/, '');
const eolOf = (line) => /\r?\n$/.exec(line)?.[0] ?? '';
const isHeading = (line) => line.startsWith('## ');

// Lines with their own line ends, so an edit keeps every other byte.
function splitLines(raw) {
  const bom = raw.startsWith('\uFEFF') ? '\uFEFF' : '';
  return { bom, lines: raw.slice(bom.length).split(/(?<=\n)/) };
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// A reader sees the old file or the new one, never half of one.
function writeAtomic(file, text) {
  const tmp = path.join(path.dirname(file), `.${path.basename(file)}.${process.pid}.tmp`);
  try {
    fs.writeFileSync(tmp, text, { flag: 'wx' });
    fs.renameSync(tmp, file);
  } catch (err) {
    fs.rmSync(tmp, { force: true });
    throw err;
  }
}

// Text arguments land after a `- Key: ` prefix on one line, so a single
// line can never start a heading or a field of its own.
function oneLine(value, what) {
  const text = (value ?? '').trim();
  if (!text) throw new UsageError(`${what} needs a value`);
  if (/[\r\n]/.test(text)) throw new UsageError(`${what} must be one line`);
  return text;
}

// The block between the first two `---` lines, which must open the file.
// Anything that is not `key: value` throws: a guess here would let a
// broken task pass `check` and be dispatched.
function parseFrontmatter(text) {
  const lines = text.split(/\r?\n/);
  if (lines[0] !== '---') throw new Error('no frontmatter: the first line is not ---');
  const end = lines.indexOf('---', 1);
  if (end < 0) throw new Error('frontmatter is not closed by a --- line');
  const data = {};
  for (const line of lines.slice(1, end)) {
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const m = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (!m) throw new Error(`unparseable frontmatter line: ${line}`);
    if (m[1] in data) throw new Error(`duplicate frontmatter key ${m[1]}`);
    data[m[1]] = unquote(m[2].trim());
  }
  return data;
}

function parseDeps(value) {
  const m = /^\[(.*)\]$/.exec(value);
  if (!m) throw new Error(`deps is not a list like [T-001, T-002] or []: ${value}`);
  const deps = m[1].trim() === '' ? [] : m[1].split(',').map((d) => unquote(d.trim()));
  for (const dep of deps) if (!TASK_ID.test(dep)) throw new Error(`dep is not a task id: ${dep}`);
  return deps;
}

// `provider/id` without its thinking suffix, or undefined when `value` is
// not one.
function modelRef(value) {
  const colon = value.lastIndexOf(':');
  const ref = colon > 0 && THINKING.includes(value.slice(colon + 1)) ? value.slice(0, colon) : value;
  return MODEL.test(ref) ? ref : undefined;
}

// Role -> value from PROJECT.md's frontmatter.
function projectModels(data) {
  const models = {};
  for (const role of ROLES) {
    const value = data[`${role}-model`] ?? (role === 'milestone' ? data['review-model'] : undefined);
    if (value) models[role] = value;
  }
  return models;
}

// A task's `model` is a role PROJECT.md names a model for, or one of its
// models with any thinking suffix; the problem otherwise.
function taskModelProblem(value, models) {
  if (ROLES.includes(value)) return value in models ? '' : `model ${value}: PROJECT.md has no ${value}-model`;
  const ref = modelRef(value);
  if (ref && Object.values(models).some((model) => modelRef(model) === ref)) return '';
  const named = Object.keys(models);
  return `model ${value || '(empty)'} is none of PROJECT.md's models; use a role with one${named.length ? ` (${named.join(', ')})` : ''} or its value`;
}

// The value a task's `model` stands for: a role's model, or itself.
const taskModel = (value, models) => (ROLES.includes(value) ? models[value] : value);

const entryId = (line, prefix) => new RegExp(`^## (${prefix}-\\d{3,})(?::|\\s|$)`).exec(line)?.[1];

// `## X-001: title` entries with their `- Key: value` lines. Another `## `
// heading is a problem, not something to skip: it may be a mistyped id.
function parseEntries(text, prefix) {
  const entries = [];
  const problems = [];
  for (const line of text.split(/\r?\n/)) {
    if (isHeading(line)) {
      const id = entryId(line, prefix);
      if (id) entries.push({ id, fields: {} });
      else problems.push(`heading is not a ${prefix}-### entry: ${line}`);
      continue;
    }
    const field = /^- ([A-Za-z][\w ]*):\s*(.*)$/.exec(line);
    const entry = entries.at(-1);
    if (field && entry) (entry.fields[field[1]] ??= []).push(field[2].trim());
  }
  return { entries, problems };
}

function listDir(dir) {
  return isDir(dir) ? fs.readdirSync(dir).sort() : [];
}

// The body of `## <name>` up to the next `## ` heading.
function section(text, name) {
  return new RegExp(`^## ${name}[ \\t]*\\r?\\n([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, 'm').exec(text)?.[1];
}

// At least one checklist item with text under `## Acceptance`.
const hasAcceptance = (text) => /^- \[[ xX]\] +\S/m.test(section(text, 'Acceptance') ?? '');

// DECISIONS.md and each area's own, relative to the work dir.
function decisionFiles(dir) {
  const areas = listDir(path.join(dir, 'areas')).map((area) => `areas/${area}/DECISIONS.md`);
  return ['DECISIONS.md', ...areas].filter((rel) => isFile(path.join(dir, rel)));
}

// Loads every file once and collects all problems, so `ready` and `status`
// see exactly the tasks that `check` accepts.
function loadTree(dir) {
  const problems = [];
  const report = (file, problem) => problems.push({ file, problem });
  const tasks = [];

  for (const name of listDir(path.join(dir, 'tasks'))) {
    const rel = `tasks/${name}`;
    const nameMatch = TASK_FILE.exec(name);
    if (!nameMatch || !isFile(path.join(dir, rel))) {
      report(rel, 'not a task file named T-###-<slug>.md');
      continue;
    }
    let data, text;
    try {
      text = read(path.join(dir, rel));
      data = parseFrontmatter(text);
    } catch (err) {
      report(rel, err.message);
      continue;
    }
    const missing = TASK_KEYS.filter((key) => !(key in data));
    if (missing.length) { report(rel, `frontmatter lacks ${missing.join(', ')}`); continue; }
    let deps;
    try { deps = parseDeps(data.deps); } catch (err) { report(rel, err.message); continue; }
    const task = { ...data, deps, file: rel, notes: section(text, 'Notes') ?? '', valid: true };
    const fail = (problem) => { report(rel, problem); task.valid = false; };
    if (!TASK_ID.test(task.id)) fail(`id is not T-###: ${task.id}`);
    else if (task.id !== nameMatch[1]) fail(`id ${task.id} does not match the file name`);
    if (!task.title) fail('title is empty');
    if (!SLUG.test(task.area)) fail(`area is not lowercase-hyphenated: ${task.area}`);
    if (!STATUSES.includes(task.status)) fail(`status is not one of ${STATUSES.join('|')}: ${task.status}`);
    // A dispatched task needs criteria a reviewer can check.
    if (DISPATCHED.includes(task.status) && !hasAcceptance(text)) {
      report(rel, `status ${task.status} but ## Acceptance lists no criterion`);
    }
    tasks.push(task);
  }

  // A duplicated id resolves to nothing, so no task waits on the wrong one.
  const byId = new Map();
  for (const task of tasks) {
    if (byId.has(task.id)) {
      const other = byId.get(task.id);
      report(task.file, `id ${task.id} is also used by ${other ? other.file : 'another task'}`);
      byId.set(task.id, null);
    } else byId.set(task.id, task);
  }

  for (const task of tasks) {
    for (const dep of task.deps) if (!byId.has(dep)) report(task.file, `unknown dep ${dep}`);
  }
  for (const cycle of findCycles(tasks, byId)) {
    report(byId.get(cycle[0]).file, `dependency cycle ${cycle.join(' -> ')}`);
  }

  const reports = path.join(dir, 'reports');
  for (const task of tasks.filter((t) => t.valid)) {
    if (task.status === 'review' && !isFile(path.join(reports, `${task.id}.md`))) {
      report(task.file, `status review but reports/${task.id}.md is missing`);
    }
    if (task.status === 'done') {
      const review = path.join(reports, `${task.id}.review.md`);
      if (!isFile(review)) report(task.file, `status done but reports/${task.id}.review.md is missing`);
      else if (firstLine(read(review)) !== 'pass') {
        report(task.file, `status done but reports/${task.id}.review.md does not start with pass`);
      }
    }
  }
  for (const name of listDir(reports).filter((n) => n.endsWith('.review.md'))) {
    if (!isFile(path.join(reports, name))) { report(`reports/${name}`, 'not a regular file'); continue; }
    const line = firstLine(read(path.join(reports, name)));
    if (line !== 'pass' && !/^fail: \S/.test(line)) {
      report(`reports/${name}`, 'first line is neither "pass" nor "fail: <reason>"');
    }
  }

  if (isDir(path.join(dir, 'areas'))) {
    const areas = new Set(tasks.map((t) => t.area).filter((a) => SLUG.test(a)));
    for (const name of listDir(path.join(dir, 'areas'))) areas.add(name);
    for (const area of areas) {
      const scope = `areas/${area}/SCOPE.md`;
      if (!isFile(path.join(dir, scope))) { report(scope, 'missing'); continue; }
      const text = read(path.join(dir, scope));
      if (lineCount(text) > SCOPE_LIMIT) report(scope, `longer than ${SCOPE_LIMIT} lines`);
      reportPlaceholders(scope, text, report);
    }
  }

  const models = checkProject(dir, report);
  for (const task of tasks) {
    if (!('model' in task)) continue;
    const problem = taskModelProblem(task.model, models);
    if (problem) report(task.file, problem);
  }
  if (isFile(path.join(dir, 'STATE.md'))) {
    const text = read(path.join(dir, 'STATE.md'));
    if (lineCount(text) > LIMITS['STATE.md']) report('STATE.md', `longer than ${LIMITS['STATE.md']} lines`);
    reportPlaceholders('STATE.md', text, report);
    // Tasks come after the approval, which the rewritten STATE.md records.
    if (AWAITS_APPROVAL.test(text) && tasks.length) report('STATE.md', 'PROJECT.md awaits approval, yet tasks exist');
  }
  const blockers = checkEntries(dir, ['BLOCKERS.md'], 'B', report);
  for (const entry of blockers) {
    const status = entry.fields.Status ?? [];
    if (status.length !== 1) report('BLOCKERS.md', `${entry.id} needs exactly one "- Status:" line`);
    else if (!BLOCKER_STATUSES.includes(status[0])) {
      report('BLOCKERS.md', `${entry.id} status is not one of ${BLOCKER_STATUSES.join('|')}: ${status[0]}`);
    }
  }
  // One id space across files, so `D-004` names one decision wherever it lives.
  checkEntries(dir, decisionFiles(dir), 'D', report);

  tasks.sort((a, b) => idNumber(a.id) - idNumber(b.id) || a.file.localeCompare(b.file));
  return { tasks, byId, blockers, problems, models };
}

function firstLine(text) {
  return text.split(/\r?\n/)[0];
}

function reportPlaceholders(file, text, report) {
  text.split(/\r?\n/).forEach((line, i) => {
    const m = PLACEHOLDER.exec(line);
    if (m) report(file, `line ${i + 1} still has ${m[0]}`);
  });
}

// Each cycle once, as the path from its first task back to itself.
function findCycles(tasks, byId) {
  const state = new Map(); // id -> 'active' | 'finished'
  const cycles = [];
  const visit = (id, trail) => {
    const task = byId.get(id);
    if (!task || state.get(id) === 'finished') return;
    if (state.get(id) === 'active') {
      cycles.push([...trail.slice(trail.indexOf(id)), id]);
      return;
    }
    state.set(id, 'active');
    for (const dep of task.deps) visit(dep, [...trail, id]);
    state.set(id, 'finished');
  };
  for (const task of tasks) visit(task.id, []);
  return cycles;
}

// PROJECT.md's problems; returns its models (none when it cannot be read).
function checkProject(dir, report) {
  const file = path.join(dir, 'PROJECT.md');
  if (!isFile(file)) { report('PROJECT.md', 'missing'); return {}; }
  const text = read(file);
  if (lineCount(text) > LIMITS['PROJECT.md']) report('PROJECT.md', `longer than ${LIMITS['PROJECT.md']} lines`);
  reportPlaceholders('PROJECT.md', text, report);
  let data;
  try {
    data = parseFrontmatter(text);
  } catch (err) {
    report('PROJECT.md', err.message);
    return {};
  }
  if ('autopilot' in data && !['true', 'false'].includes(data.autopilot)) {
    report('PROJECT.md', `autopilot is not true or false: ${data.autopilot}`);
  }
  if (!data.verify) report('PROJECT.md', 'verify is missing or empty');
  else {
    const error = shellSyntaxError(data.verify);
    if (error) report('PROJECT.md', `verify is not a valid shell command: ${error}`);
  }
  const lines = text.split(/\r?\n/);
  // The first line after line `at` with text; blank lines between a key
  // and its list are layout.
  const next = (at) => lines.slice(at + 1).find((line) => line.trim()) ?? '';
  // A key has text on its own line, or a list ("- ", "* ", or "1. ", also
  // indented) after it.
  for (const key of ['Goal', 'Done when']) {
    const at = lines.findIndex((line) => line.startsWith(`${key}:`));
    const listed = at >= 0 && /^\s*(?:[-*]|\d+\.)\s+\S/.test(next(at));
    if (at < 0 || !(lines[at].slice(key.length + 1).trim() || listed)) {
      report('PROJECT.md', `"${key}:" line is missing or empty`);
    }
  }
  const milestones = lines.findIndex((line) => line.trimEnd() === 'Milestones:');
  if (milestones < 0 || !/^\s*1\.\s+\S/.test(next(milestones))) {
    report('PROJECT.md', '"Milestones:" line is missing or has no "1. " line after it');
  }
  if (data.architecture) checkArchitecture(dir, data.architecture, report);
  if ('review-model' in data && 'milestone-model' in data) {
    report('PROJECT.md', 'review-model and milestone-model are one key; keep milestone-model');
  }
  for (const key of [...ROLES.map((role) => `${role}-model`), 'review-model'].filter((k) => k in data)) {
    if (!modelRef(data[key])) {
      report('PROJECT.md', `${key} is not provider/id[:${THINKING.join('|')}]: ${data[key] || '(empty)'}`);
    }
  }
  return projectModels(data);
}

// Parses without running (`-n`): agents run verify through bash, so prose
// there fails every run. Without bash, sh parses the POSIX subset. BASH_ENV
// and ENV are dropped so no startup file runs.
function shellSyntaxError(command) {
  const { BASH_ENV, ENV, ...env } = process.env;
  for (const shell of ['bash', 'sh']) {
    const res = spawnSync(shell, ['-n', '-c', command], { encoding: 'utf8', env });
    if (res.error?.code === 'ENOENT') continue;
    if (res.error) throw res.error;
    if (res.status === 0) return '';
    return res.stderr.trim().split('\n')[0].replace(/^\S+: -c: /, '') || `${shell} exited ${res.status}`;
  }
  return 'neither bash nor sh is on PATH';
}

// The architecture file is read one section at a time, so each `## `
// section has to fit the same budget as an area brief.
function checkArchitecture(dir, rel, report) {
  const file = path.resolve(path.dirname(path.resolve(dir)), rel);
  if (!isFile(file)) { report('PROJECT.md', `architecture ${rel} does not exist`); return; }
  const text = read(file);
  reportPlaceholders(rel, text, report);
  const lines = text.split(/\r?\n/);
  // Each area's SCOPE.md points to `<architecture>#<area>`.
  for (const area of listDir(path.join(dir, 'areas')).filter((a) => isDir(path.join(dir, 'areas', a)))) {
    if (!lines.some((line) => line.trimEnd() === `## ${area}`)) report(rel, `no "## ${area}" section for area ${area}`);
  }
  const starts = lines.flatMap((line, i) => (isHeading(line) ? [i] : []));
  starts.forEach((start, n) => {
    let last = (starts[n + 1] ?? lines.length) - 1;
    // Blank lines before the next heading are layout, not content.
    while (last > start && !lines[last].trim()) last--;
    if (last - start + 1 > ARCHITECTURE_SECTION_LIMIT) {
      report(rel, `section "${lines[start]}" is longer than ${ARCHITECTURE_SECTION_LIMIT} lines`);
    }
  });
}

function checkEntries(dir, files, prefix, report) {
  const all = [];
  const seen = new Map(); // id -> file
  for (const name of files) {
    if (!isFile(path.join(dir, name))) continue;
    const { entries, problems } = parseEntries(read(path.join(dir, name)), prefix);
    for (const problem of problems) report(name, problem);
    for (const entry of entries) {
      const other = seen.get(entry.id);
      if (other === name) report(name, `duplicate id ${entry.id}`);
      else if (other) report(name, `duplicate id ${entry.id}, also in ${other}`);
      else seen.set(entry.id, name);
    }
    all.push(...entries);
  }
  return all;
}

function readyTasks({ tasks, byId }) {
  return tasks.filter((t) => t.valid && t.status === 'todo' && byId.get(t.id) === t &&
    t.deps.every((dep) => byId.get(dep)?.status === 'done' && byId.get(dep).valid));
}

// With the model a task names, as the value it stands for.
function cmdReady(tree, opts) {
  const ready = readyTasks(tree).map(({ id, area, title, file, model }) =>
    ({ id, area, title, file, ...(model ? { model: taskModel(model, tree.models) ?? model } : {}) }));
  if (opts.json) return print(ready);
  for (const t of ready) console.log(`${t.id}  ${t.area}  ${t.title}${t.model ? `  model ${t.model}` : ''}`);
}

function cmdStatus(tree, opts) {
  const valid = tree.tasks.filter((t) => t.valid);
  const counts = Object.fromEntries(STATUSES.map((s) => [s, valid.filter((t) => t.status === s).length]));
  // Dropped tasks are out of the plan; they do not count towards the total.
  const total = valid.length - counts.dropped;
  const ids = (status) => valid.filter((t) => t.status === status).map((t) => t.id);
  const status = {
    counts,
    done: counts.done,
    total,
    blockers: tree.blockers.filter((b) => b.fields.Status?.[0] === 'open').map((b) => b.id),
    ready: readyTasks(tree).map((t) => t.id),
    doing: ids('doing'),
    review: ids('review'),
    blocked: ids('blocked'),
    problems: tree.problems.length,
  };
  if (opts.json) return print(status);
  const list = (items) => (items.length ? items.join(' ') : '-');
  console.log(`done ${status.done}/${total}  ` + STATUSES.filter((s) => s !== 'done').map((s) => `${s} ${counts[s]}`).join('  '));
  console.log(`open blockers: ${list(status.blockers)}`);
  for (const key of ['ready', 'doing', 'review', 'blocked']) console.log(`${key}: ${list(status[key])}`);
  if (status.problems) console.log(`problems: ${status.problems} (run check)`);
}

function cmdCheck(tree, opts) {
  const { problems, tasks } = tree;
  if (opts.json) print({ ok: problems.length === 0, tasks: tasks.length, problems });
  else if (problems.length) for (const p of problems) console.log(`${p.file}: ${p.problem}`);
  else console.log(`ok: ${tasks.length} tasks`);
  return problems.length ? 1 : 0;
}

// The files of a new project; each `[fill: ...]` is a prompt the interview
// answers. With areas, also the architecture document outside work/.
function skeleton(areas, opts) {
  const keys = [`autopilot: ${opts.autopilot ? 'true' : 'false'}`];
  if (opts.memory) keys.push('memory: true');
  if (areas.length) keys.push(`architecture: ${ARCHITECTURE}`);
  const files = {
    'PROJECT.md': [
      '---', ...keys,
      'verify: [fill: one command that proves the whole project works]',
      '# Models per role from the harness\'s model list; a role without one keeps its default:',
      ...ROLES.map((role) => `# ${role}-model: <provider/id[:thinking]>`),
      '---', '',
      '# [fill: project name]', '',
      'Goal: [fill: what exists when done, for whom; ≤5 lines]',
      'Done when: [fill: observable checks]',
      'Scope: [fill: ceilings: what is out, sizes, platform]',
      'Direction: [fill: feel, must-haves, no-gos, references; or none]',
      'Milestones:',
      '1. M1 [fill: name]: [fill: exit criterion a reviewer can check]',
      ...(areas.length ? ['Areas:', ...areas.map((a) => `- ${a} -> work/areas/${a}/SCOPE.md, area orchestrator`)] : []),
      'Stop and ask the human only when: [fill: the project\'s own stop conditions]', '',
    ],
    'STATE.md': [
      'Milestone: none; PROJECT.md awaits the human\'s approval',
      'Last verified: none',
      'Next: 1. fill PROJECT.md from the interview 2. the human approves it 3. M1 tasks', '',
    ],
    'DECISIONS.md': ['# Decisions', ''],
    'BLOCKERS.md': ['# Blockers', ''],
  };
  for (const area of areas) {
    files[`areas/${area}/SCOPE.md`] = [
      `# Area: ${area}`,
      'Mission: [fill: one sentence]',
      'Owns: [fill: paths; interfaces]',
      `Architecture: ${ARCHITECTURE}#${area}`,
      'Decides: [fill: what this area settles alone]',
      'Escalates: interface changes, new dependencies',
      `Out of scope: ${areas.filter((a) => a !== area).join(', ')}`,
      'Done when: [fill: checks a reviewer can run]', '',
    ];
    files[`areas/${area}/STATE.md`] = ['Milestone: none', 'Last verified: none', 'Next: 1. wait for the first brief', ''];
  }
  const architecture = areas.length ? [
    '# Architecture', '', '## Overview', '[fill: parts and main flow; ≤20 lines]', '',
    ...areas.flatMap((a) => [`## ${a}`, 'Role: [fill: one line]', 'Owns: [fill: paths, interfaces]',
      'Uses: [fill: areas, libraries]', 'Used by: [fill: areas]', '']),
    '## Interactions', '[fill: who calls whom, events, order]', '',
    '## Tooling', '[fill: what exists, what gets built; commands]', '',
    '## Conventions', '[fill: rules every area follows]', '',
  ] : undefined;
  return { files, architecture };
}

function cmdInit(dir, opts) {
  const areas = opts.areas === undefined ? []
    : oneLine(opts.areas, '--areas').split(',').map((a) => a.trim()).filter(Boolean);
  for (const area of areas) if (!SLUG.test(area)) throw new UsageError(`area is not lowercase-hyphenated: ${area}`);
  if (opts.areas !== undefined && (areas.length < 2 || new Set(areas).size !== areas.length)) {
    throw new UsageError('--areas needs two or more different areas; a project with one has none');
  }
  // An empty directory holds nothing to keep, as after a `mkdir work`.
  if (fs.existsSync(dir) && !(isDir(dir) && fs.readdirSync(dir).length === 0)) {
    throw new Refusal(`${dir} exists and is not empty; init starts a new project only`);
  }
  const { files, architecture } = skeleton(areas, opts);
  const written = [];
  for (const [rel, lines] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), lines.join('\n'), { flag: 'wx' });
    written.push(path.join(dir, rel));
  }
  // An architecture document the project already has stays as it is.
  const file = path.resolve(path.dirname(path.resolve(dir)), ARCHITECTURE);
  if (architecture && !fs.existsSync(file)) {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, architecture.join('\n'), { flag: 'wx' });
    written.push(path.join(path.dirname(dir), ARCHITECTURE));
  }
  if (opts.json) return print({ files: written });
  for (const shown of written) console.log(shown);
}

// The models of PROJECT.md, none without the file.
function readProjectModels(dir) {
  const file = path.join(dir, 'PROJECT.md');
  if (!isFile(file)) return {};
  try {
    return projectModels(parseFrontmatter(read(file)));
  } catch (err) {
    throw new Refusal(`PROJECT.md: ${err.message}`);
  }
}

// Task ids come from file names, which `check` keeps equal to the frontmatter.
function knownTaskIds(dir) {
  return new Set(listDir(path.join(dir, 'tasks')).map((n) => TASK_FILE.exec(n)?.[1]).filter(Boolean));
}

function cmdNew(dir, opts) {
  const [, area, slug] = opts._;
  if (!SLUG.test(area)) throw new UsageError(`area is not lowercase-hyphenated: ${area}`);
  if (!SLUG.test(slug)) throw new UsageError(`slug is not lowercase-hyphenated: ${slug}`);
  const title = oneLine(opts.title, '--title');
  const verify = (opts.verify ?? '').trim();
  if (/[\r\n]/.test(verify)) throw new UsageError('--verify must be one line');
  const deps = opts.deps ? opts.deps.split(',').map((d) => d.trim()).filter(Boolean) : [];
  const model = opts.model === undefined ? undefined : oneLine(opts.model, '--model');
  if (model !== undefined) {
    const problem = taskModelProblem(model, readProjectModels(dir));
    if (problem) throw new UsageError(problem);
  }

  const tasksDir = path.join(dir, 'tasks');
  const known = knownTaskIds(dir);
  for (const dep of deps) {
    if (!TASK_ID.test(dep)) throw new UsageError(`dep is not a task id: ${dep}`);
    if (!known.has(dep)) throw new UsageError(`unknown dep ${dep}`);
  }
  const id = formatId('T', Math.max(0, ...[...known].map(idNumber)) + 1);
  const rel = `tasks/${id}-${slug}.md`;
  const body = [
    '---', `id: ${id}`, `title: ${title}`, 'status: todo', `area: ${area}`,
    `deps: [${deps.join(', ')}]`, ...(model ? [`model: ${model}`] : []), `verify: ${verify}`.trimEnd(), '---', '',
    '## Goal', '', '## Acceptance', '- [ ] ', '', '## Out of scope', '',
    '## Pointers', '', '## Notes', '', '## Summary', '',
  ].join('\n');
  fs.mkdirSync(tasksDir, { recursive: true });
  // 'wx' refuses to overwrite: two writers allocating the same id fail
  // loudly, which a rename over the target would not.
  fs.writeFileSync(path.join(dir, rel), body, { flag: 'wx' });
  const shown = path.join(dir, rel);
  if (opts.json) print({ id, path: shown });
  else console.log(shown);
}

// The task file for `id` with its raw text; throws unless it is the only
// file with that id and its frontmatter parses.
function findTask(dir, id) {
  if (!TASK_ID.test(id ?? '')) throw new UsageError(`not a task id: ${id}`);
  const names = listDir(path.join(dir, 'tasks')).filter((n) => TASK_FILE.exec(n)?.[1] === id);
  if (!names.length) throw new Refusal(`unknown task ${id}`);
  if (names.length > 1) throw new Refusal(`${id} is used by ${names.length} task files; run check`);
  const rel = `tasks/${names[0]}`;
  const file = path.join(dir, rel);
  const raw = fs.readFileSync(file, 'utf8');
  let data;
  try {
    data = parseFrontmatter(raw.replace(/^\uFEFF/, ''));
  } catch (err) {
    throw new Refusal(`${rel}: ${err.message}`);
  }
  if (data.id !== id) throw new Refusal(`${rel}: frontmatter id ${data.id} does not match the file name`);
  if (!('status' in data)) throw new Refusal(`${rel}: frontmatter lacks status`);
  return { id, rel, file, raw, data };
}

// The task file with its new status and note, or a Refusal naming the rule
// it breaks. Checks only what the move needs; the rest is `check`'s job.
function moveTask(dir, task, to, note) {
  const { id, raw, data: { status: from } } = task;
  if (!STATUSES.includes(to)) throw new UsageError(`status is not one of ${STATUSES.join('|')}: ${to}`);
  const allowed = [...(Object.hasOwn(MOVES, from) ? MOVES[from] : []), 'blocked', 'dropped'];
  if (!allowed.includes(to)) throw new Refusal(`${id}: cannot move ${from} -> ${to}; allowed: ${allowed.join(', ')}`);
  if (['blocked', 'dropped'].includes(to) && !note) throw new Refusal(`${id}: ${to} needs --note with the reason`);
  if (DISPATCHED.includes(to) && !hasAcceptance(raw)) throw new Refusal(`${id}: ## Acceptance lists no criterion`);
  // The paths as the caller reaches them, so an agent that wrote a file
  // elsewhere sees where it belongs.
  const report = path.join(dir, 'reports', `${id}.md`);
  if (to === 'review' && !isFile(report)) throw new Refusal(`${id}: review needs ${report}; there is none`);
  if (to === 'done') {
    const review = path.join(dir, 'reports', `${id}.review.md`);
    if (!isFile(review)) throw new Refusal(`${id}: done needs ${review} starting with pass; there is none`);
    const line = firstLine(read(review));
    if (line !== 'pass') throw new Refusal(`${id}: done needs ${review} starting with pass; it starts with "${line}"`);
  }

  return editTask(raw, to, note);
}

// The task text with a new status and/or a dated note; every other byte stays.
function editTask(raw, to, note) {
  const { bom, lines } = splitLines(raw);
  const end = lines.findIndex((line, i) => i > 0 && bare(line) === '---');
  if (to) {
    const at = lines.findIndex((line, i) => i > 0 && i < end && line.startsWith('status:'));
    lines[at] = `status: ${to}${eolOf(lines[at])}`;
  }
  if (note) addNote(lines, end, `- ${today()} ${note}`, eolOf(lines[0]) || '\n');
  return bom + lines.join('');
}

// Appends under `## Notes`; a task without one gets it before `## Summary`,
// or at the end when there is no Summary either.
function addNote(lines, after, note, eol) {
  const find = (name) => lines.findIndex((line, i) => i > after && new RegExp(`^## ${name}[ \\t]*$`).test(bare(line)));
  const notes = find('Notes');
  if (notes >= 0) return appendToSection(lines, notes, note, eol);
  const summary = find('Summary');
  if (summary >= 0) return lines.splice(summary, 0, `## Notes${eol}`, `${note}${eol}`, eol);
  if (lines.at(-1) === '') lines.pop();
  if (lines.length && !eolOf(lines.at(-1))) lines[lines.length - 1] += eol;
  if (lines.length && bare(lines.at(-1)).trim()) lines.push(eol);
  lines.push(`## Notes${eol}`, `${note}${eol}`);
}

// Inserts `line` after the last non-blank line of the section that starts
// at `heading`, so the blank line before the next heading stays put.
function appendToSection(lines, heading, line, eol) {
  let last = heading;
  for (let i = heading + 1; i < lines.length && !isHeading(lines[i]); i++) if (bare(lines[i]).trim()) last = i;
  if (!eolOf(lines[last])) lines[last] += eol;
  lines.splice(last + 1, 0, `${line}${eol}`);
}

function cmdSet(dir, opts) {
  const [, id, to] = opts._;
  const task = findTask(dir, id);
  const note = opts.note === undefined ? undefined : oneLine(opts.note, '--note');
  const from = task.data.status;
  // A move another agent already made (the worker's `set review`, then the
  // orchestrator's) succeeds without a change; a note still lands.
  if (to === from && STATUSES.includes(to)) {
    if (note) writeAtomic(task.file, editTask(task.raw, undefined, note));
    if (opts.json) return print({ id, from, to, file: task.rel });
    console.log(`${id}: already ${to}`);
    return;
  }
  writeAtomic(task.file, moveTask(dir, task, to, note));
  // A `pass` belongs to the change it reviewed: a task that goes back for
  // more work loses it, so it cannot carry the task to done again. A `fail`
  // stays, because the next worker reads it to fix the findings.
  const review = path.join(dir, 'reports', `${id}.review.md`);
  if (((from === 'done' && to === 'review') || (from === 'review' && to === 'doing')) &&
    isFile(review) && firstLine(read(review)) === 'pass') fs.rmSync(review);
  if (opts.json) return print({ id, from, to, file: task.rel });
  console.log(`${id}: ${from} -> ${to}`);
}

// The lines a worker or reviewer brief starts with: the contract, the task
// file, this script, and the file the role writes, as `set` expects them.
// A milestone review's brief has the milestone and verify of PROJECT.md
// instead of the task and script.
function cmdBrief(dir, opts) {
  const [, id, role] = opts._;
  if (!['worker', 'reviewer'].includes(role)) throw new UsageError(`role is not worker or reviewer: ${role}`);
  const script = path.resolve(process.argv[1]);
  const contract = path.join(path.dirname(path.dirname(script)), 'references', 'roles', `${role}.md`);
  if (MILESTONE_ID.test(id ?? '')) return milestoneBrief(dir, id, role, contract, opts);
  const task = path.join(dir, findTask(dir, id).rel);
  const report = path.join(dir, 'reports', role === 'worker' ? `${id}.md` : `${id}.review.md`);
  const text = [
    `Role: ${role}; follow ${contract}`,
    `Task: ${task} (read it first; it is your requirements)`,
    `Work: node ${shellWord(script)}`,
    role === 'worker' ? `Report: ${report}` : `Verdict: ${report} (first line pass or fail: <reason>)`,
  ].join('\n') + '\n';
  if (opts.json) return print({ id, role, task, report, text });
  process.stdout.write(text);
}

function milestoneBrief(dir, id, role, contract, opts) {
  if (role !== 'reviewer') throw new UsageError(`a milestone brief is a reviewer's: ${id} ${role}`);
  const file = path.join(dir, 'PROJECT.md');
  if (!isFile(file)) throw new Refusal(`${id}: there is no ${file}`);
  const text = read(file);
  let data;
  try {
    data = parseFrontmatter(text);
  } catch (err) {
    throw new Refusal(`PROJECT.md: ${err.message}`);
  }
  const lines = text.split(/\r?\n/);
  const start = lines.findIndex((line) => line.trimEnd() === 'Milestones:');
  const entry = new RegExp(`^\\s*\\d+\\.\\s+(${id}\\b.*?)\\s*$`);
  const milestone = start < 0 ? undefined : lines.slice(start + 1).map((line) => entry.exec(line)?.[1]).find(Boolean);
  if (!milestone) throw new Refusal(`${id}: PROJECT.md lists no ${id} under "Milestones:"`);
  if (!data.verify) throw new Refusal(`${id}: PROJECT.md has no verify`);
  const report = path.join(dir, 'reports', `${id}.review.md`);
  const brief = [
    `Role: ${role}; follow ${contract}`,
    `Milestone: ${milestone}`,
    `Verify: ${data.verify}`,
    `Verdict: ${report} (first line pass or fail: <reason>)`,
  ].join('\n') + '\n';
  if (opts.json) return print({ id, role, milestone, verify: data.verify, report, text: brief });
  process.stdout.write(brief);
}

const shellWord = (word) => (/^[\w@%+=:,./-]+$/.test(word) ? word : `'${word.replace(/'/g, "'\\''")}'`);

function cmdNote(dir, opts) {
  const task = findTask(dir, opts._[1]);
  const note = oneLine(opts._[2], 'the note');
  writeAtomic(task.file, editTask(task.raw, undefined, note));
  if (opts.json) return print({ id: task.id, file: task.rel });
  console.log(task.id);
}

function nextId(dir, files, prefix) {
  const ids = files.flatMap((rel) => parseEntries(read(path.join(dir, rel)), prefix).entries.map((e) => idNumber(e.id)));
  return formatId(prefix, Math.max(0, ...ids) + 1);
}

// Appends an entry after one blank line; a new file starts with `title`.
function appendEntry(file, title, entry) {
  const raw = isFile(file) ? fs.readFileSync(file, 'utf8') : '';
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const head = raw.trim() ? raw.trimEnd() : title;
  writeAtomic(file, `${head}${eol}${eol}${entry.join(eol)}${eol}`);
}

function cmdDecide(dir, opts) {
  const title = oneLine(opts._[1], 'the title');
  const fields = [['Why', 'why'], ['Rejected', 'rejected'], ['Owner', 'owner'], ['Cost if wrong', 'cost']]
    .map(([label, key]) => `- ${label}: ${oneLine(opts[key], `--${key}`)}`);
  let rel = 'DECISIONS.md';
  if (opts.area !== undefined) {
    if (!SLUG.test(opts.area)) throw new UsageError(`area is not lowercase-hyphenated: ${opts.area}`);
    if (!isFile(path.join(dir, 'areas', opts.area, 'SCOPE.md'))) {
      throw new Refusal(`area ${opts.area} has no areas/${opts.area}/SCOPE.md`);
    }
    rel = `areas/${opts.area}/DECISIONS.md`;
  }
  const id = nextId(dir, decisionFiles(dir), 'D');
  const heading = `## ${id}: ${opts.ruling ? 'Ruling: ' : ''}${title}`;
  appendEntry(path.join(dir, rel), '# Decisions', [heading, ...fields, `- Date: ${today()}`]);
  if (opts.json) return print({ id, file: rel });
  console.log(id);
}

function cmdBlock(dir, opts) {
  const question = oneLine(opts._[1], 'the question');
  // Without --blocks the blocker waits on a question before its tasks exist.
  const ids = opts.blocks === undefined ? []
    : [...new Set(oneLine(opts.blocks, '--blocks').split(',').map((s) => s.trim()).filter(Boolean))];
  const recommended = oneLine(opts.recommended, '--recommended');
  const fallback = oneLine(opts.default, '--default');
  const tasks = ids.map((id) => findTask(dir, id));
  const rel = 'BLOCKERS.md';
  const id = nextId(dir, [rel].filter((r) => isFile(path.join(dir, r))), 'B');
  // Every task edit is computed before anything is written.
  const moves = tasks.filter((t) => !['done', 'dropped'].includes(t.data.status))
    .map((t) => [t, moveTask(dir, t, 'blocked', id)]);
  appendEntry(path.join(dir, rel), '# Blockers', [
    `## ${id}: ${question}`, '- Status: open', `- Blocks: ${ids.join(', ') || '-'}`,
    `- Recommended: ${recommended}`, `- If unanswered: ${fallback}`,
  ]);
  for (const [task, text] of moves) writeAtomic(task.file, text);
  if (opts.json) return print({ id, blocked: moves.map(([t]) => t.id) });
  console.log(id);
}

// Records the answer and lists the blocked tasks whose Notes name the
// blocker; moving them back is the orchestrator's call.
function cmdAnswer(dir, opts) {
  const [, id, answer] = opts._;
  if (!/^B-\d{3,}$/.test(id)) throw new UsageError(`not a blocker id: ${id}`);
  const text = oneLine(answer, 'the answer');
  const file = path.join(dir, 'BLOCKERS.md');
  const { bom, lines } = splitLines(isFile(file) ? fs.readFileSync(file, 'utf8') : '');
  const start = lines.findIndex((line) => entryId(bare(line), 'B') === id);
  if (start < 0) throw new Refusal(`unknown blocker ${id}`);
  const statusAt = [];
  for (let i = start + 1; i < lines.length && !isHeading(lines[i]); i++) {
    if (/^- Status:/.test(lines[i])) statusAt.push(i);
  }
  if (statusAt.length !== 1) throw new Refusal(`${id} needs exactly one "- Status:" line; run check`);
  const current = bare(lines[statusAt[0]]).replace(/^- Status:/, '').trim();
  if (current !== 'open') throw new Refusal(`${id} is ${current}, not open`);
  const status = opts.defaulted ? 'defaulted' : 'answered';
  lines[statusAt[0]] = `- Status: ${status}${eolOf(lines[statusAt[0]])}`;
  appendToSection(lines, start, `- Answer: ${text}`, eolOf(lines[0]) || '\n');
  writeAtomic(file, bom + lines.join(''));

  const mention = new RegExp(`\\b${id}\\b`);
  const waiting = loadTree(dir).tasks.filter((t) => t.status === 'blocked' && mention.test(t.notes)).map((t) => t.id);
  if (opts.json) return print({ id, status, tasks: waiting });
  for (const taskId of waiting) console.log(taskId);
}

function cmdShow(dir, opts) {
  const id = opts._[1];
  const { file, text } = findShown(dir, id);
  if (opts.json) return print({ id, file, text });
  process.stdout.write(text);
}

// The task file, or the one entry, as LF text ending in one newline.
function findShown(dir, id) {
  if (TASK_ID.test(id)) {
    const names = listDir(path.join(dir, 'tasks')).filter((n) => TASK_FILE.exec(n)?.[1] === id);
    if (!names.length) throw new Refusal(`unknown task ${id}`);
    const text = read(path.join(dir, 'tasks', names[0])).replace(/\r\n/g, '\n');
    return { file: `tasks/${names[0]}`, text: text.endsWith('\n') ? text : `${text}\n` };
  }
  const m = /^([DB])-\d{3,}$/.exec(id);
  if (!m) throw new UsageError(`not a T-###, D-###, or B-### id: ${id}`);
  const files = m[1] === 'D' ? decisionFiles(dir) : ['BLOCKERS.md'].filter((r) => isFile(path.join(dir, r)));
  for (const rel of files) {
    const lines = read(path.join(dir, rel)).split(/\r?\n/);
    const start = lines.findIndex((line) => entryId(line, m[1]) === id);
    if (start < 0) continue;
    let end = start + 1;
    while (end < lines.length && !isHeading(lines[end])) end++;
    while (end > start + 1 && !lines[end - 1].trim()) end--;
    return { file: rel, text: `${lines.slice(start, end).join('\n')}\n` };
  }
  throw new Refusal(`unknown ${m[1] === 'D' ? 'decision' : 'blocker'} ${id}`);
}

function print(value) {
  console.log(JSON.stringify(value, null, 2));
}

function main(argv) {
  const opts = parseArgs(argv);
  const command = opts._[0];
  if (!Object.hasOwn(USAGE, command ?? '')) {
    throw new UsageError(`usage: work.mjs <${Object.keys(USAGE).join('|')}> [--dir <work dir>]`);
  }
  // An option the command does not take is an error, not ignored: a
  // misplaced --note would otherwise vanish without a trace.
  const accepted = new Set(['dir', ...[...USAGE[command].matchAll(/--([a-z]+)/g)].map((m) => m[1])]);
  for (const key of Object.keys(opts)) {
    if (key !== '_' && !accepted.has(key)) throw new UsageError(`${command} does not take --${key}; usage: ${USAGE[command]}`);
  }
  if (opts._.length - 1 !== ARITY[command]) throw new UsageError(`usage: work.mjs ${USAGE[command]}`);
  const dir = opts.dir ?? 'work';
  if (command === 'init') return cmdInit(dir, opts);
  if (!isDir(dir)) throw new UsageError(`${dir} is not a directory`);
  if (command === 'ready') return cmdReady(loadTree(dir), opts);
  if (command === 'status') return cmdStatus(loadTree(dir), opts);
  if (command === 'check') return cmdCheck(loadTree(dir), opts);
  return { new: cmdNew, set: cmdSet, brief: cmdBrief, note: cmdNote, decide: cmdDecide, block: cmdBlock, answer: cmdAnswer, show: cmdShow }[command](dir, opts);
}

try {
  process.exitCode = main(process.argv.slice(2)) ?? 0;
} catch (err) {
  console.error(`work.mjs: ${err.message}`);
  process.exitCode = err instanceof Refusal ? 1 : 2;
}
