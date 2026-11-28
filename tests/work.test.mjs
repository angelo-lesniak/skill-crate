// Tests for skills/orchestrating/scripts/work.mjs: each builds a work tree
// in a temporary directory and runs the script as a child process.

import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT = fileURLToPath(new URL('../skills/orchestrating/scripts/work.mjs', import.meta.url));

function task(id, { title = `Task ${id}`, status = 'todo', area = 'core', deps = [], verify = 'npm test' } = {}) {
  return `---\nid: ${id}\ntitle: ${title}\nstatus: ${status}\narea: ${area}\n` +
    `deps: [${deps.join(', ')}]\nverify: ${verify}\n---\n\n## Goal\n\n## Acceptance\n- [ ] it works\n`;
}

// A clean tree: T-001 done, T-002 todo on T-001 (ready), T-003 todo on
// T-002 (waiting), T-004 doing, plus one open and one answered blocker.
function cleanFiles() {
  return {
    'PROJECT.md': '---\nautopilot: true\nverify: npm test\n---\n\n# Game\n',
    'STATE.md': '# State\n',
    'DECISIONS.md': '# Decisions\n\n## D-001: Fixed steps\n- Why: replays\n',
    'BLOCKERS.md': '# Blockers\n\n## B-001: Licence?\n- Status: open\n- Blocks: T-003\n\n' +
      '## B-002: Engine?\n- Status: answered\n',
    'tasks/T-001-setup.md': task('T-001', { status: 'done' }),
    'tasks/T-002-ball.md': task('T-002', { title: 'Ball bounces off the paddle', area: 'physics', deps: ['T-001'] }),
    'tasks/T-003-score.md': task('T-003', { deps: ['T-001', 'T-002'] }),
    'tasks/T-004-menu.md': task('T-004', { status: 'doing' }),
    'reports/T-001.md': 'report\n',
    'reports/T-001.review.md': 'pass\n',
  };
}

const roots = [];
after(() => { for (const root of roots) fs.rmSync(root, { recursive: true, force: true }); });

function makeTree(files) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'work-test-'));
  roots.push(root);
  const dir = path.join(root, 'work');
  fs.mkdirSync(dir);
  for (const [rel, content] of Object.entries(files)) {
    if (content === undefined) continue;
    fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
    fs.writeFileSync(path.join(dir, rel), content);
  }
  return dir;
}

function run(dir, ...args) {
  const res = spawnSync(process.execPath, [SCRIPT, ...args, '--dir', dir], { encoding: 'utf8' });
  return { code: res.status, out: res.stdout, err: res.stderr };
}

// Runs check on the clean tree with `changes` applied (undefined deletes).
function checkWith(changes) {
  return run(makeTree({ ...cleanFiles(), ...changes }), 'check');
}

function assertProblem(changes, pattern) {
  const { code, out } = checkWith(changes);
  assert.equal(code, 1, out);
  assert.match(out, pattern);
}

test('check rejects a dispatched task without acceptance criteria', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004', { status: 'doing' }).replace('- [ ] it works\n', '- [ ] \n') },
    /T-004-menu\.md: status doing but ## Acceptance lists no criterion/);
});

test('check accepts a task file with CRLF line ends', () => {
  const { code, out } = checkWith({ 'tasks/T-004-menu.md': task('T-004', { status: 'doing' }).replace(/\n/g, '\r\n') });
  assert.equal(code, 0, out);
});

test('check passes a clean tree', () => {
  const { code, out } = checkWith({});
  assert.equal(code, 0, out);
  assert.equal(out, 'ok: 4 tasks\n');
});

test('check --json on a clean tree', () => {
  const { code, out } = run(makeTree(cleanFiles()), 'check', '--json');
  assert.equal(code, 0);
  assert.deepEqual(JSON.parse(out), { ok: true, tasks: 4, problems: [] });
});

test('check: frontmatter missing', () => {
  assertProblem({ 'tasks/T-004-menu.md': '# no frontmatter\n' }, /^tasks\/T-004-menu\.md: no frontmatter/m);
});

test('check: frontmatter not closed', () => {
  assertProblem({ 'tasks/T-004-menu.md': '---\nid: T-004\n' }, /T-004-menu\.md: frontmatter is not closed/);
});

test('check: unparseable frontmatter line', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004').replace('area: core', 'area core') },
    /T-004-menu\.md: unparseable frontmatter line: area core/);
});

for (const key of ['id', 'title', 'status', 'area', 'deps', 'verify']) {
  test(`check: frontmatter lacks ${key}`, () => {
    const text = task('T-004').replace(new RegExp(`^${key}:.*\\n`, 'm'), '');
    assertProblem({ 'tasks/T-004-menu.md': text }, new RegExp(`T-004-menu\\.md: frontmatter lacks ${key}`));
  });
}

test('check: deps not a list', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004').replace('deps: []', 'deps: T-001') },
    /T-004-menu\.md: deps is not a list/);
});

test('check: id does not match the file name', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-005') }, /T-004-menu\.md: id T-005 does not match the file name/);
});

test('check: file name is not T-###-<slug>.md', () => {
  assertProblem({ 'tasks/menu.md': task('T-009') }, /tasks\/menu\.md: not a task file/);
});

test('check: duplicate ids', () => {
  assertProblem({ 'tasks/T-004-other.md': task('T-004') }, /T-004-.*\.md: id T-004 is also used by tasks\/T-004-/);
});

test('check: invalid status', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004', { status: 'started' }) },
    /T-004-menu\.md: status is not one of .*: started/);
});

test('check: unknown dep', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004', { deps: ['T-099'] }) }, /T-004-menu\.md: unknown dep T-099/);
});

test('check: dependency cycle', () => {
  assertProblem({
    'tasks/T-005-a.md': task('T-005', { deps: ['T-006'] }),
    'tasks/T-006-b.md': task('T-006', { deps: ['T-005'] }),
  }, /T-005-a\.md: dependency cycle T-005 -> T-006 -> T-005/);
});

test('check: review task without a report', () => {
  assertProblem({ 'tasks/T-004-menu.md': task('T-004', { status: 'review' }) },
    /T-004-menu\.md: status review but reports\/T-004\.md is missing/);
});

test('check: done task without a review', () => {
  assertProblem({ 'reports/T-001.review.md': undefined }, /T-001-setup\.md: status done but reports\/T-001\.review\.md is missing/);
});

test('check: done task with a failing review', () => {
  assertProblem({ 'reports/T-001.review.md': 'fail: tests red\n' }, /T-001-setup\.md: .* does not start with pass/);
});

test('check: review first line is neither pass nor fail', () => {
  assertProblem({ 'reports/T-004.review.md': 'looks good\n' }, /reports\/T-004\.review\.md: first line is neither/);
  assertProblem({ 'reports/T-004.review.md': 'pass.\n' }, /reports\/T-004\.review\.md: first line is neither/);
});

test('check: a fail review with a reason is valid', () => {
  assert.equal(checkWith({ 'reports/T-004.review.md': 'fail: no test\n' }).code, 0);
});

test('check: area without a scope file when areas/ exists', () => {
  assertProblem({ 'areas/core/SCOPE.md': '# Area: core\n' }, /^areas\/physics\/SCOPE\.md: missing$/m);
  assert.equal(checkWith({ 'areas/core/SCOPE.md': 'x\n', 'areas/physics/SCOPE.md': 'x\n' }).code, 0);
});

test('check: scope file longer than 80 lines', () => {
  assertProblem({ 'areas/core/SCOPE.md': 'x\n'.repeat(81), 'areas/physics/SCOPE.md': 'x\n' },
    /areas\/core\/SCOPE\.md: longer than 80 lines/);
});

test('check: PROJECT.md missing', () => {
  assertProblem({ 'PROJECT.md': undefined }, /^PROJECT\.md: missing$/m);
});

test('check: PROJECT.md without frontmatter', () => {
  assertProblem({ 'PROJECT.md': '# Game\n' }, /^PROJECT\.md: no frontmatter/m);
});

test('check: PROJECT.md with empty frontmatter passes', () => {
  assert.equal(checkWith({ 'PROJECT.md': '---\n---\n# Game\n' }).code, 0);
});

test('check: PROJECT.md autopilot not a boolean', () => {
  assertProblem({ 'PROJECT.md': '---\nautopilot: yes\n---\n' }, /PROJECT\.md: autopilot is not true or false/);
});

test('check: PROJECT.md longer than 150 lines', () => {
  assert.equal(checkWith({ 'PROJECT.md': '---\n---\n' + 'x\n'.repeat(148) }).code, 0);
  assertProblem({ 'PROJECT.md': '---\n---\n' + 'x\n'.repeat(149) }, /PROJECT\.md: longer than 150 lines/);
});

test('check: STATE.md longer than 60 lines', () => {
  assert.equal(checkWith({ 'STATE.md': 'x\n'.repeat(60) }).code, 0);
  assertProblem({ 'STATE.md': 'x\n'.repeat(61) }, /STATE\.md: longer than 60 lines/);
});

test('check: duplicate blocker ids', () => {
  assertProblem({ 'BLOCKERS.md': '## B-001: a\n- Status: open\n## B-001: b\n- Status: open\n' },
    /BLOCKERS\.md: duplicate id B-001/);
});

test('check: blocker with an invalid or missing status', () => {
  assertProblem({ 'BLOCKERS.md': '## B-001: a\n- Status: pending\n' }, /BLOCKERS\.md: B-001 status is not one of/);
  assertProblem({ 'BLOCKERS.md': '## B-001: a\n- Blocks: T-003\n' }, /BLOCKERS\.md: B-001 needs exactly one/);
});

test('check: malformed blocker heading', () => {
  assertProblem({ 'BLOCKERS.md': '## B1: a\n- Status: open\n' }, /BLOCKERS\.md: heading is not a B-### entry/);
});

test('check: duplicate decision ids', () => {
  assertProblem({ 'DECISIONS.md': '## D-001: a\n## D-001: Ruling b\n' }, /DECISIONS\.md: duplicate id D-001/);
});

test('check: tolerates quoted values', () => {
  const text = task('T-004').replace('title: Task T-004', 'title: "Menu: start screen"')
    .replace('deps: []', 'deps: ["T-001"]').replace('status: todo', "status: 'todo'");
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-004-menu.md': text });
  assert.equal(run(dir, 'check').code, 0);
  assert.match(run(dir, 'ready').out, /^T-004  core  Menu: start screen$/m);
});

test('ready lists todo tasks whose deps are done', () => {
  const { code, out } = run(makeTree(cleanFiles()), 'ready');
  assert.equal(code, 0);
  assert.equal(out, 'T-002  physics  Ball bounces off the paddle\n');
});

test('ready treats an unknown dep as not ready', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-005-x.md': task('T-005', { deps: ['T-001', 'T-099'] }) });
  assert.doesNotMatch(run(dir, 'ready').out, /T-005/);
});

test('ready prints nothing and exits 0 when none are ready', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-002-ball.md': task('T-002', { status: 'doing' }) });
  assert.deepEqual(run(dir, 'ready'), { code: 0, out: '', err: '' });
  assert.deepEqual(JSON.parse(run(dir, 'ready', '--json').out), []);
});

test('ready --json', () => {
  const { out } = run(makeTree(cleanFiles()), 'ready', '--json');
  assert.deepEqual(JSON.parse(out), [
    { id: 'T-002', area: 'physics', title: 'Ball bounces off the paddle', file: 'tasks/T-002-ball.md' },
  ]);
});

test('status prints counts, open blockers, and ids', () => {
  const dir = makeTree({
    ...cleanFiles(),
    'tasks/T-005-x.md': task('T-005', { status: 'review' }),
    'reports/T-005.md': 'report\n',
    'tasks/T-006-y.md': task('T-006', { status: 'blocked' }),
    'tasks/T-007-z.md': task('T-007', { status: 'dropped' }),
  });
  const { code, out } = run(dir, 'status');
  assert.equal(code, 0);
  assert.equal(out, [
    'done 1/6  todo 2  doing 1  review 1  blocked 1  dropped 1',
    'open blockers: B-001',
    'ready: T-002',
    'doing: T-004',
    'review: T-005',
    'blocked: T-006',
    '',
  ].join('\n'));
});

test('status --json and a problem count', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-009-bad.md': '# broken\n' });
  const status = JSON.parse(run(dir, 'status', '--json').out);
  assert.deepEqual(status, {
    counts: { todo: 2, doing: 1, review: 0, done: 1, blocked: 0, dropped: 0 },
    done: 1, total: 4, blockers: ['B-001'], ready: ['T-002'], doing: ['T-004'], review: [], blocked: [], problems: 1,
  });
  assert.match(run(dir, 'status').out, /^problems: 1 \(run check\)$/m);
});

test('new writes the next id with the skeleton', () => {
  const dir = makeTree(cleanFiles());
  const { code, out } = run(dir, 'new', 'physics', 'paddle-input', '--title', 'Paddle follows the mouse',
    '--deps', 'T-001,T-002', '--verify', 'npm test -- input');
  assert.equal(code, 0);
  const file = path.join(dir, 'tasks/T-005-paddle-input.md');
  assert.equal(out, `${file}\n`);
  const text = fs.readFileSync(file, 'utf8');
  assert.match(text, /^---\nid: T-005\ntitle: Paddle follows the mouse\nstatus: todo\narea: physics\n/);
  assert.match(text, /\ndeps: \[T-001, T-002\]\nverify: npm test -- input\n---\n/);
  for (const section of ['Goal', 'Acceptance', 'Out of scope', 'Pointers', 'Notes', 'Summary']) {
    assert.match(text, new RegExp(`^## ${section}$`, 'm'));
  }
  assert.equal(run(dir, 'check').code, 0);
});

test('new allocates max+1, wider than three digits when needed', () => {
  const dir = makeTree({ 'PROJECT.md': '---\n---\n', 'tasks/T-007-a.md': task('T-007') });
  assert.match(run(dir, 'new', 'core', 'b', '--title', 'B').out, /T-008-b\.md$/m);
  fs.writeFileSync(path.join(dir, 'tasks/T-999-c.md'), task('T-999'));
  assert.match(run(dir, 'new', 'core', 'd', '--title', 'D').out, /T-1000-d\.md$/m);
  assert.equal(run(dir, 'check').code, 0);
});

test('new starts at T-001 in an empty tree and prints --json', () => {
  const dir = makeTree({ 'PROJECT.md': '---\n---\n' });
  const res = JSON.parse(run(dir, 'new', 'core', 'first', '--title', 'First', '--json').out);
  assert.deepEqual(res, { id: 'T-001', path: path.join(dir, 'tasks/T-001-first.md') });
  assert.match(fs.readFileSync(res.path, 'utf8'), /\ndeps: \[\]\nverify:\n/);
});

test('new refuses bad slugs, unknown deps, and a missing title', () => {
  const dir = makeTree(cleanFiles());
  for (const args of [
    ['core', 'Bad_Slug', '--title', 'x'],
    ['core', 'trailing-', '--title', 'x'],
    ['core', 'ok', '--title', 'x', '--deps', 'T-099'],
    ['core', 'ok'],
  ]) {
    const { code, err } = run(dir, 'new', ...args);
    assert.equal(code, 2, args.join(' '));
    assert.match(err, /^work\.mjs: /);
  }
  assert.deepEqual(fs.readdirSync(path.join(dir, 'tasks')).length, 4);
});

test('a missing work directory is a usage error', () => {
  const { code, err } = run(path.join(os.tmpdir(), 'work-test-does-not-exist'), 'check');
  assert.equal(code, 2);
  assert.match(err, /is not a directory/);
});

// The local date the script writes into notes and decisions.
function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

const readWork = (dir, rel) => fs.readFileSync(path.join(dir, rel), 'utf8');

// A refusal exits 1 with one line on stderr and leaves the tree as it was.
function assertRefused(dir, args, pattern) {
  const before = snapshot(dir);
  const { code, out, err } = run(dir, ...args);
  assert.equal(code, 1, `${args.join(' ')}: ${out}${err}`);
  assert.match(err, /^work\.mjs: [^\n]*\n$/);
  assert.match(err, pattern);
  assert.deepEqual(snapshot(dir), before);
}

function snapshot(dir) {
  const files = {};
  const walk = (rel) => {
    for (const name of fs.readdirSync(path.join(dir, rel))) {
      const sub = path.join(rel, name);
      if (fs.statSync(path.join(dir, sub)).isDirectory()) walk(sub);
      else files[sub] = fs.readFileSync(path.join(dir, sub), 'utf8');
    }
  };
  walk('.');
  return files;
}

test('set todo -> doing changes only the status line', () => {
  const dir = makeTree(cleanFiles());
  const before = readWork(dir, 'tasks/T-002-ball.md');
  const { code, out } = run(dir, 'set', 'T-002', 'doing');
  assert.equal(code, 0);
  assert.equal(out, 'T-002: todo -> doing\n');
  assert.equal(readWork(dir, 'tasks/T-002-ball.md'), before.replace('status: todo', 'status: doing'));
  assert.deepEqual(fs.readdirSync(path.join(dir, 'tasks')).filter((n) => n.startsWith('.')), []);
  assert.equal(run(dir, 'check').code, 0);
});

test('set --json', () => {
  const dir = makeTree(cleanFiles());
  assert.deepEqual(JSON.parse(run(dir, 'set', 'T-002', 'doing', '--json').out),
    { id: 'T-002', from: 'todo', to: 'doing', file: 'tasks/T-002-ball.md' });
});

test('set follows the allowed moves', () => {
  const dir = makeTree({ ...cleanFiles(), 'reports/T-004.md': 'report\n' });
  for (const [id, to] of [['T-004', 'review'], ['T-004', 'doing'], ['T-004', 'review'], ['T-001', 'review'],
    ['T-001', 'done'], ['T-003', 'blocked'], ['T-003', 'todo'], ['T-003', 'dropped']]) {
    const args = ['set', id, to, ...(['blocked', 'dropped'].includes(to) ? ['--note', 'why'] : [])];
    // done -> review removed the old verdict; the new review writes one.
    if (id === 'T-001' && to === 'done') fs.writeFileSync(path.join(dir, 'reports/T-001.review.md'), 'pass\n');
    assert.equal(run(dir, ...args).code, 0, args.join(' '));
  }
});

test('set refuses moves outside the table', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-005-x.md': task('T-005', { status: 'dropped' }) });
  assertRefused(dir, ['set', 'T-002', 'done'], /T-002: cannot move todo -> done; allowed: doing, blocked, dropped/);
  assertRefused(dir, ['set', 'T-002', 'review'], /cannot move todo -> review/);
  assertRefused(dir, ['set', 'T-004', 'todo'], /cannot move doing -> todo/);
  assertRefused(dir, ['set', 'T-001', 'todo'], /cannot move done -> todo/);
  assertRefused(dir, ['set', 'T-005', 'todo'], /cannot move dropped -> todo/);
  assertRefused(dir, ['set', 'T-004', 'doing'], /cannot move doing -> doing/);
});

test('set review needs the report', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['set', 'T-004', 'review'], /T-004: review needs reports\/T-004\.md/);
  fs.writeFileSync(path.join(dir, 'reports/T-004.md'), 'report\n');
  assert.equal(run(dir, 'set', 'T-004', 'review').code, 0);
});

test('set done needs a review that starts with pass', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-005-x.md': task('T-005', { status: 'review' }), 'reports/T-005.md': 'r\n' });
  assertRefused(dir, ['set', 'T-005', 'done'], /done needs reports\/T-005\.review\.md starting with pass/);
  fs.writeFileSync(path.join(dir, 'reports/T-005.review.md'), 'fail: no test\n');
  assertRefused(dir, ['set', 'T-005', 'done'], /starting with pass/);
  fs.writeFileSync(path.join(dir, 'reports/T-005.review.md'), 'pass\n');
  assert.equal(run(dir, 'set', 'T-005', 'done').code, 0);
});

test('set to a dispatched status needs an acceptance criterion', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-002-ball.md': task('T-002').replace('- [ ] it works\n', '- [ ] \n') });
  assertRefused(dir, ['set', 'T-002', 'doing'], /T-002: ## Acceptance lists no criterion/);
});

test('set blocked and dropped need --note', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['set', 'T-002', 'blocked'], /T-002: blocked needs --note/);
  assertRefused(dir, ['set', 'T-002', 'dropped'], /T-002: dropped needs --note/);
});

test('set refuses an unknown task with exit 1 and bad input with exit 2', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['set', 'T-099', 'doing'], /unknown task T-099/);
  for (const args of [
    ['set', 'T2', 'doing'],
    ['set', 'T-002', 'started'],
    ['set', 'T-002', 'blocked', '--note', 'two\nlines'],
    ['set', 'T-002', 'blocked', '--note', ' '],
    ['set', 'T-002', 'doing', '--why', 'x'],
    ['set', 'T-002'],
  ]) {
    const { code, err } = run(dir, ...args);
    assert.equal(code, 2, args.join(' '));
    assert.match(err, /^work\.mjs: /);
  }
  assert.deepEqual(readWork(dir, 'tasks/T-002-ball.md'), task('T-002', { title: 'Ball bounces off the paddle', area: 'physics', deps: ['T-001'] }));
});

test('set refuses a task whose frontmatter does not parse', () => {
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-004-menu.md': '# broken\n' });
  assertRefused(dir, ['set', 'T-004', 'review'], /tasks\/T-004-menu\.md: no frontmatter/);
});

test('set --note appends under ## Notes, before the blank line and the next heading', () => {
  const dir = makeTree(cleanFiles());
  run(dir, 'new', 'core', 'menu', '--title', 'Menu');
  const rel = 'tasks/T-005-menu.md';
  const before = readWork(dir, rel);
  assert.equal(run(dir, 'set', 'T-005', 'blocked', '--note', 'B-001 licence').code, 0);
  assert.equal(readWork(dir, rel), before.replace('status: todo', 'status: blocked')
    .replace('## Notes\n\n', `## Notes\n- ${today()} B-001 licence\n\n`));
  assert.equal(run(dir, 'set', 'T-005', 'todo', '--note', 'answered').code, 0);
  assert.match(readWork(dir, rel), new RegExp(`## Notes\\n- ${today()} B-001 licence\\n- ${today()} answered\\n\\n## Summary\\n`));
});

test('set --note creates ## Notes before ## Summary, or at the end', () => {
  const withSummary = task('T-002') + '\n## Summary\nlater\n';
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-002-ball.md': withSummary });
  assert.equal(run(dir, 'set', 'T-002', 'dropped', '--note', 'D-001').code, 0);
  assert.equal(readWork(dir, 'tasks/T-002-ball.md'), withSummary.replace('status: todo', 'status: dropped')
    .replace('## Summary', `## Notes\n- ${today()} D-001\n\n## Summary`));

  assert.equal(run(dir, 'set', 'T-003', 'blocked', '--note', 'B-001').code, 0);
  assert.equal(readWork(dir, 'tasks/T-003-score.md'), task('T-003', { status: 'blocked', deps: ['T-001', 'T-002'] }) +
    `\n## Notes\n- ${today()} B-001\n`);
});

test('set keeps CRLF line ends and every other byte', () => {
  const crlf = (text) => text.replace(/\n/g, '\r\n');
  const original = task('T-004', { status: 'doing' }) + '\n## Notes\nstarted\n\n## Summary\n';
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-004-menu.md': '﻿' + crlf(original), 'reports/T-004.md': 'r\n' });
  assert.equal(run(dir, 'set', 'T-004', 'review', '--note', 'ready').code, 0);
  const expected = original.replace('status: doing', 'status: review').replace('started\n', `started\n- ${today()} ready\n`);
  assert.equal(readWork(dir, 'tasks/T-004-menu.md'), '﻿' + crlf(expected));
  assert.equal(run(dir, 'check').code, 0);
});

test('decide appends the next D-### entry to DECISIONS.md', () => {
  const dir = makeTree(cleanFiles());
  const { code, out } = run(dir, 'decide', 'Sessions expire after 30 minutes', '--why', 'baseline',
    '--rejected', '24 h lifetime', '--owner', 'area auth', '--cost', 'one constant');
  assert.equal(code, 0);
  assert.equal(out, 'D-002\n');
  assert.equal(readWork(dir, 'DECISIONS.md'), '# Decisions\n\n## D-001: Fixed steps\n- Why: replays\n\n' +
    '## D-002: Sessions expire after 30 minutes\n- Why: baseline\n- Rejected: 24 h lifetime\n' +
    `- Owner: area auth\n- Cost if wrong: one constant\n- Date: ${today()}\n`);
  assert.equal(run(dir, 'check').code, 0);
});

test('decide --ruling, a new file, and --json', () => {
  const dir = makeTree({ ...cleanFiles(), 'DECISIONS.md': undefined });
  const res = JSON.parse(run(dir, 'decide', 'Use text labels', '--why', 'w', '--rejected', 'r', '--owner', 'o',
    '--cost', 'c', '--ruling', '--json').out);
  assert.deepEqual(res, { id: 'D-001', file: 'DECISIONS.md' });
  assert.match(readWork(dir, 'DECISIONS.md'), /^# Decisions\n\n## D-001: Ruling: Use text labels\n- Why: w\n/);
});

test('decide --area writes the area file with ids unique across files', () => {
  const dir = makeTree({ ...cleanFiles(), 'areas/core/SCOPE.md': 'x\n', 'areas/physics/SCOPE.md': 'x\n' });
  const args = ['--why', 'w', '--rejected', 'r', '--owner', 'o', '--cost', 'c'];
  assert.equal(run(dir, 'decide', 'Area one', ...args, '--area', 'core').out, 'D-002\n');
  assert.equal(run(dir, 'decide', 'Top', ...args).out, 'D-003\n');
  assert.equal(run(dir, 'decide', 'Area two', ...args, '--area', 'physics').out, 'D-004\n');
  assert.match(readWork(dir, 'areas/core/DECISIONS.md'), /^# Decisions\n\n## D-002: Area one\n/);
  assert.match(readWork(dir, 'DECISIONS.md'), /\n\n## D-003: Top\n/);
  assert.equal(run(dir, 'check').code, 0);
});

test('decide refuses an area without a scope file and bad input', () => {
  const dir = makeTree(cleanFiles());
  const args = ['--why', 'w', '--rejected', 'r', '--owner', 'o', '--cost', 'c'];
  assertRefused(dir, ['decide', 'T', ...args, '--area', 'core'], /area core has no areas\/core\/SCOPE\.md/);
  for (const bad of [
    ['decide', 'T', ...args.slice(2)],
    ['decide', 'T', ...args, '--area', 'Core'],
    ['decide', 'two\nlines', ...args],
    ['decide', 'T', ...args.slice(0, 6), '--cost', 'a\nb'],
    ['decide', 'T', ...args, '--note', 'x'],
  ]) assert.equal(run(dir, ...bad).code, 2, bad.join(' '));
  assert.equal(readWork(dir, 'DECISIONS.md'), cleanFiles()['DECISIONS.md']);
});

test('decide keeps CRLF line ends in an existing file', () => {
  const dir = makeTree({ ...cleanFiles(), 'DECISIONS.md': '# Decisions\r\n\r\n## D-001: a\r\n- Why: b\r\n' });
  run(dir, 'decide', 'T', '--why', 'w', '--rejected', 'r', '--owner', 'o', '--cost', 'c');
  assert.match(readWork(dir, 'DECISIONS.md'), /^# Decisions\r\n\r\n## D-001: a\r\n- Why: b\r\n\r\n## D-002: T\r\n(- [^\r\n]+\r\n){5}$/);
});

test('check validates area decision files and ids across files', () => {
  const scopes = { 'areas/core/SCOPE.md': 'x\n', 'areas/physics/SCOPE.md': 'x\n' };
  assertProblem({ ...scopes, 'areas/core/DECISIONS.md': '# Decisions\n## Fixed steps\n' },
    /^areas\/core\/DECISIONS\.md: heading is not a D-### entry: ## Fixed steps$/m);
  assertProblem({ ...scopes, 'areas/core/DECISIONS.md': '## D-001: again\n' },
    /^areas\/core\/DECISIONS\.md: duplicate id D-001, also in DECISIONS\.md$/m);
  assertProblem({ ...scopes, 'areas/core/DECISIONS.md': '## D-002: a\n## D-002: b\n' },
    /^areas\/core\/DECISIONS\.md: duplicate id D-002$/m);
  assert.equal(checkWith({ ...scopes, 'areas/core/DECISIONS.md': '## D-002: a\n' }).code, 0);
});

test('block appends B-### and blocks the listed open tasks', () => {
  const dir = makeTree(cleanFiles());
  const { code, out } = run(dir, 'block', 'Which licence?', '--blocks', 'T-001,T-002, T-004',
    '--recommended', 'CC0 only', '--default', 'text labels');
  assert.equal(code, 0);
  assert.equal(out, 'B-003\n');
  assert.match(readWork(dir, 'BLOCKERS.md'), /\n- Status: answered\n\n## B-003: Which licence\?\n- Status: open\n- Blocks: T-001, T-002, T-004\n- Recommended: CC0 only\n- If unanswered: text labels\n$/);
  assert.equal(readWork(dir, 'tasks/T-001-setup.md'), cleanFiles()['tasks/T-001-setup.md']);
  for (const rel of ['tasks/T-002-ball.md', 'tasks/T-004-menu.md']) {
    assert.match(readWork(dir, rel), new RegExp(`status: blocked\\n[\\s\\S]*\\n## Notes\\n- ${today()} B-003\\n$`));
  }
  assert.equal(run(dir, 'check').code, 0);
  assert.deepEqual(JSON.parse(run(dir, 'status', '--json').out).blockers, ['B-001', 'B-003']);
});

test('block --json and a new BLOCKERS.md', () => {
  const dir = makeTree({ ...cleanFiles(), 'BLOCKERS.md': undefined });
  const res = JSON.parse(run(dir, 'block', 'Q?', '--blocks', 'T-003', '--recommended', 'r', '--default', 'd', '--json').out);
  assert.deepEqual(res, { id: 'B-001', blocked: ['T-003'] });
  assert.match(readWork(dir, 'BLOCKERS.md'), /^# Blockers\n\n## B-001: Q\?\n- Status: open\n/);
});

test('block refuses unknown tasks and bad input without writing', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['block', 'Q?', '--blocks', 'T-002,T-099', '--recommended', 'r', '--default', 'd'], /unknown task T-099/);
  for (const bad of [
    ['block', 'Q?', '--blocks', 'T-002', '--recommended', 'r'],
    ['block', 'Q?', '--blocks', 'T2', '--recommended', 'r', '--default', 'd'],
    ['block', 'Q?\nmore', '--blocks', 'T-002', '--recommended', 'r', '--default', 'd'],
  ]) assert.equal(run(dir, ...bad).code, 2, bad.join(' '));
  assert.equal(readWork(dir, 'BLOCKERS.md'), cleanFiles()['BLOCKERS.md']);
});

test('answer records the answer and lists, without moving, the tasks it blocked', () => {
  const blocked = (id, note) => task(id, { status: 'blocked' }) + `\n## Notes\n- 2026-11-24 ${note}\n`;
  const dir = makeTree({
    ...cleanFiles(),
    'tasks/T-005-a.md': blocked('T-005', 'B-001'),
    'tasks/T-006-b.md': blocked('T-006', 'B-0010'),
    'tasks/T-007-c.md': blocked('T-007', 'waiting on B-001 and B-002'),
  });
  const before = readWork(dir, 'tasks/T-005-a.md');
  const { code, out } = run(dir, 'answer', 'B-001', 'CC0 only');
  assert.equal(code, 0);
  assert.equal(out, 'T-005\nT-007\n');
  assert.equal(readWork(dir, 'BLOCKERS.md'), '# Blockers\n\n## B-001: Licence?\n- Status: answered\n- Blocks: T-003\n' +
    '- Answer: CC0 only\n\n## B-002: Engine?\n- Status: answered\n');
  assert.equal(readWork(dir, 'tasks/T-005-a.md'), before);
  assert.equal(run(dir, 'check').code, 0);
});

test('answer --defaulted and --json', () => {
  const dir = makeTree(cleanFiles());
  assert.deepEqual(JSON.parse(run(dir, 'answer', 'B-001', 'default applied', '--defaulted', '--json').out),
    { id: 'B-001', status: 'defaulted', tasks: [] });
  assert.match(readWork(dir, 'BLOCKERS.md'), /- Status: defaulted\n- Blocks: T-003\n- Answer: default applied\n/);
});

test('answer refuses an unknown or closed blocker and bad input', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['answer', 'B-099', 'x'], /unknown blocker B-099/);
  assertRefused(dir, ['answer', 'B-002', 'x'], /B-002 is answered, not open/);
  for (const bad of [['answer', 'B1', 'x'], ['answer', 'B-001', 'a\nb'], ['answer', 'B-001'], ['answer', 'B-001', 'x', '--ruling']]) {
    assert.equal(run(dir, ...bad).code, 2, bad.join(' '));
  }
});

test('show prints one entry or a task file', () => {
  const dir = makeTree({ ...cleanFiles(), 'areas/core/SCOPE.md': 'x\n', 'areas/physics/SCOPE.md': 'x\n',
    'areas/core/DECISIONS.md': '# Decisions\r\n\r\n## D-002: Area\r\n- Why: w\r\n' });
  assert.deepEqual(run(dir, 'show', 'B-001'), { code: 0, out: '## B-001: Licence?\n- Status: open\n- Blocks: T-003\n', err: '' });
  assert.equal(run(dir, 'show', 'B-002').out, '## B-002: Engine?\n- Status: answered\n');
  assert.equal(run(dir, 'show', 'D-001').out, '## D-001: Fixed steps\n- Why: replays\n');
  assert.equal(run(dir, 'show', 'D-002').out, '## D-002: Area\n- Why: w\n');
  assert.equal(run(dir, 'show', 'T-002').out, cleanFiles()['tasks/T-002-ball.md']);
  assert.equal(run(dir, 'show', 'T-002', '--note', 'x').code, 2);
  for (const id of ['D-003', 'B-099', 'T-099']) assert.equal(run(dir, 'show', id).code, 1, id);
  assert.equal(run(dir, 'show', 'X-001').code, 2);
});

test('check: architecture file named in PROJECT.md', () => {
  const project = '---\narchitecture: docs/ARCHITECTURE.md\n---\n# Game\n';
  const dir = makeTree({ ...cleanFiles(), 'PROJECT.md': project });
  assert.match(run(dir, 'check').out, /^PROJECT\.md: architecture docs\/ARCHITECTURE\.md does not exist$/m);
  const arch = path.join(path.dirname(dir), 'docs/ARCHITECTURE.md');
  fs.mkdirSync(path.dirname(arch));
  // 80 lines with the heading, then blank lines that do not count.
  fs.writeFileSync(arch, '# Arch\n\n## Data\n' + 'x\n'.repeat(79) + '\n\n## Flow\ny\n');
  assert.equal(run(dir, 'check').code, 0, run(dir, 'check').out);
  fs.writeFileSync(arch, '# Arch\n\n## Data\n' + 'x\n'.repeat(80) + '## Flow\ny\n');
  const { code, out } = run(dir, 'check');
  assert.equal(code, 1);
  assert.equal(out, 'docs/ARCHITECTURE.md: section "## Data" is longer than 80 lines\n');
});

test('set removes a pass verdict, and keeps a fail one, when a task goes back for more work', () => {
  const dir = makeTree({
    'tasks/T-001-a.md': task('T-001', { status: 'done' }),
    'reports/T-001.md': 'report\n',
    'reports/T-001.review.md': 'pass\n',
  });
  const review = path.join(dir, 'reports', 'T-001.review.md');
  assert.equal(run(dir, 'set', 'T-001', 'review').code, 0);
  assert.ok(!fs.existsSync(review));
  fs.writeFileSync(review, 'fail: no test\n');
  assert.equal(run(dir, 'set', 'T-001', 'doing', '--note', 'add the test').code, 0);
  assert.equal(fs.readFileSync(review, 'utf8'), 'fail: no test\n');
  assert.equal(run(dir, 'set', 'T-001', 'review').code, 0);
  fs.writeFileSync(review, 'pass\n');
  assert.equal(run(dir, 'set', 'T-001', 'doing').code, 0);
  assert.ok(!fs.existsSync(review));
});

test('block without --blocks blocks no task and answer handles it', () => {
  const dir = makeTree(cleanFiles());
  const before = snapshot(dir);
  const res = JSON.parse(run(dir, 'block', 'Which engine?', '--recommended', 'r', '--default', 'd', '--json').out);
  assert.deepEqual(res, { id: 'B-003', blocked: [] });
  assert.match(readWork(dir, 'BLOCKERS.md'), /\n## B-003: Which engine\?\n- Status: open\n- Blocks: -\n- Recommended: r\n/);
  for (const [rel, text] of Object.entries(before)) if (rel.startsWith('tasks/')) assert.equal(readWork(dir, rel), text);
  assert.equal(run(dir, 'check').code, 0);
  assert.deepEqual(JSON.parse(run(dir, 'answer', 'B-003', 'Godot', '--json').out), { id: 'B-003', status: 'answered', tasks: [] });
  assert.match(readWork(dir, 'BLOCKERS.md'), /- Status: answered\n- Blocks: -\n- Recommended: r\n- If unanswered: d\n- Answer: Godot\n$/);
  assert.equal(run(dir, 'check').code, 0);
  assert.equal(run(dir, 'block', 'Q?', '--blocks', '', '--recommended', 'r', '--default', 'd').code, 2);
});

test('note appends under ## Notes without changing the status', () => {
  const dir = makeTree(cleanFiles());
  run(dir, 'new', 'core', 'menu', '--title', 'Menu');
  const rel = 'tasks/T-005-menu.md';
  const before = readWork(dir, rel);
  assert.deepEqual(run(dir, 'note', 'T-005', 'scout: see src/menu.ts'), { code: 0, out: 'T-005\n', err: '' });
  assert.equal(readWork(dir, rel), before.replace('## Notes\n\n', `## Notes\n- ${today()} scout: see src/menu.ts\n\n`));
  assert.deepEqual(JSON.parse(run(dir, 'note', 'T-001', 'kept', '--json').out), { id: 'T-001', file: 'tasks/T-001-setup.md' });
  assert.equal(readWork(dir, 'tasks/T-001-setup.md'), cleanFiles()['tasks/T-001-setup.md'] + `\n## Notes\n- ${today()} kept\n`);
  assert.equal(run(dir, 'check').code, 0);
});

test('note refuses an unknown task and bad input', () => {
  const dir = makeTree(cleanFiles());
  assertRefused(dir, ['note', 'T-099', 'x'], /unknown task T-099/);
  for (const bad of [['note', 'T2', 'x'], ['note', 'T-002', 'a\nb'], ['note', 'T-002', ' '], ['note', 'T-002'],
    ['note', 'T-002', 'x', '--note', 'y']]) {
    assert.equal(run(dir, ...bad).code, 2, bad.join(' '));
  }
  assert.equal(readWork(dir, 'tasks/T-002-ball.md'), cleanFiles()['tasks/T-002-ball.md']);
});

test('show --json prints id, file, and text', () => {
  const dir = makeTree({ ...cleanFiles(), 'areas/core/SCOPE.md': 'x\n', 'areas/physics/SCOPE.md': 'x\n',
    'areas/core/DECISIONS.md': '# Decisions\r\n\r\n## D-002: Area\r\n- Why: w\r\n' });
  const show = (id) => JSON.parse(run(dir, 'show', id, '--json').out);
  assert.deepEqual(show('T-002'), { id: 'T-002', file: 'tasks/T-002-ball.md', text: cleanFiles()['tasks/T-002-ball.md'] });
  assert.deepEqual(show('B-001'), { id: 'B-001', file: 'BLOCKERS.md', text: '## B-001: Licence?\n- Status: open\n- Blocks: T-003\n' });
  assert.deepEqual(show('D-002'), { id: 'D-002', file: 'areas/core/DECISIONS.md', text: '## D-002: Area\n- Why: w\n' });
  assert.equal(run(dir, 'show', 'D-009', '--json').code, 1);
});

test('every command takes --json', () => {
  const src = fs.readFileSync(SCRIPT, 'utf8');
  const usage = /const USAGE = \{([\s\S]*?)\n\};/.exec(src)[1];
  const lines = usage.split('\n').filter((l) => /^\s+\w+: /.test(l));
  assert.equal(lines.length, 10);
  for (const line of lines) assert.match(line, /\[--json\]',$/, line);
});

test('check: an ## Acceptance heading with the criterion on the same line is no section', () => {
  const sameLine = (status) => task('T-004', { status }).replace('## Acceptance\n- [ ] it works', '## Acceptance    - [ ] it works');
  assertProblem({ 'tasks/T-004-menu.md': sameLine('doing') }, /T-004-menu\.md: status doing but ## Acceptance lists no criterion/);
  assert.equal(checkWith({ 'tasks/T-004-menu.md': sameLine('todo') }).code, 0);
  const dir = makeTree({ ...cleanFiles(), 'tasks/T-002-ball.md': sameLine('todo').replace(/T-004/g, 'T-002') });
  assertRefused(dir, ['set', 'T-002', 'doing'], /T-002: ## Acceptance lists no criterion/);
});
