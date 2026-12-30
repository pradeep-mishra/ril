// RIL's own number: what a project from an older or a newer RIL gets, and that the number moves when RIL does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { repoRoot, ril } from './helpers/ril.mjs';
import { inTmp } from './helpers/tmp.mjs';
import { proveS1 } from './helpers/recovery.mjs';
import { git, head, withRepo } from './helpers/repo.mjs';
import { load, mutate, statePath } from '../lib/store.mjs';
import { rilVersion } from '../lib/safe-fs.mjs';

const GUIDE = 'skills/ril/references/upgrade.md';
const current = rilVersion(repoRoot);
const inProject = (fn) => inTmp((dir) => {
  assert.equal(ril(dir, 'init', '--mode', 'guided').code, 0);
  fn(dir);
});
const run = (dir, code, ...args) => {
  const r = ril(dir, ...args);
  assert.equal(r.code, code, `${args.join(' ')} -> ${r.stdout}${r.stderr}`);
  return r.stdout + r.stderr;
};

test('a new project carries the number and is left alone', () => {
  inProject((dir) => {
    assert.equal(load(dir).ril, current);
    assert.match(run(dir, 0, 'doctor'), /Nothing needed fixing/);
    assert.ok(run(dir, 0, 'status', '--full').includes(`(RIL version ${current})`));
  });
});

test('an older project: told on every start until it is ported, the state from before kept, nothing else changed', () => {
  inProject((dir) => {
    mutate(dir, (s) => { delete s.ril; });
    const before = fs.readFileSync(statePath(dir), 'utf8');
    assert.match(run(dir, 1, 'doctor'), /from RIL version 0/);
    assert.ok(!fs.existsSync(`${statePath(dir)}.v0`), 'only looking changes nothing');
    for (let start = 1; start <= 2; start++) assert.ok(run(dir, 0, 'doctor', '--fix', '--quiet').includes(GUIDE), `start ${start}`);
    assert.equal(fs.readFileSync(statePath(dir), 'utf8'), before);
    run(dir, 0, 'decision', 'log', '--stage', 'shape', '--decision', 'x', '--why', 'halfway through the porting');
    run(dir, 0, 'doctor', '--fix');
    assert.equal(fs.readFileSync(`${statePath(dir)}.v0`, 'utf8'), before, 'the first copy is never overwritten');
    run(dir, 0, 'doctor', '--ported');
    assert.equal(load(dir).ril, current);
    assert.match(load(dir).decisions.at(-1).decision, /ported .* 0 to/);
    assert.equal(run(dir, 0, 'doctor', '--fix', '--quiet'), '');
    const count = load(dir).decisions.length;
    run(dir, 0, 'doctor', '--ported');
    assert.equal(load(dir).decisions.length, count, 'saying it twice logs it once');
  });
});

test('a project from a newer RIL: asks for the update and changes nothing', () => {
  inProject((dir) => {
    mutate(dir, (s) => { s.ril = current + 1; });
    fs.rmSync(path.join(dir, '.ril', 'settings.md'));
    const before = fs.readFileSync(statePath(dir), 'utf8');
    for (const args of [['doctor'], ['doctor', '--fix', '--quiet'], ['doctor', '--ported']]) assert.match(run(dir, 1, ...args), /Next: update the RIL plugin/);
    assert.equal(fs.readFileSync(statePath(dir), 'utf8'), before);
    assert.ok(!fs.existsSync(path.join(dir, '.ril', 'settings.md')));
  });
});

test('a changed permissions file is not a change to the product: proofs stand and it blocks no check', () => {
  withRepo((dir) => {
    proveS1(dir);
    const file = path.join(dir, '.claude', 'settings.json');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, '{}');
    run(dir, 0, 'ledger', 'ready', 'S1', head(dir), '--verifier', 'V1');
    git(dir, 'add', '-A');
    git(dir, 'commit', '-qm', 'permissions');
    run(dir, 0, 'stage', 'set', 'accept', '--force', 'test');
    run(dir, 0, 'stage', 'set', 'done');
  });
});

test('the guide holds porting steps only: Always, then rising numbers up to the current one', () => {
  const titles = [...fs.readFileSync(path.join(repoRoot, GUIDE), 'utf8').matchAll(/^## (.*)$/gm)].map((m) => m[1]);
  assert.equal(titles.shift(), 'Always');
  const steps = titles.map((t) => Number(/^To (\d+)$/.exec(t)?.[1]));
  assert.deepEqual(steps, [...new Set(steps)].filter((n) => n >= 1 && n <= current).sort((a, b) => a - b));
});

test('the number goes up whenever RIL differs from the published one', (t) => {
  const here = (...args) => spawnSync('git', args, { cwd: repoRoot, encoding: 'utf8' });
  if (here('rev-parse', '--verify', '--quiet', 'origin/main').status !== 0) return t.skip('no published version to compare with');
  const same = here('diff', '--quiet', 'origin/main', '--', 'skills', 'templates', 'agents', 'principles.md', 'lib', 'bin').status === 0;
  const published = Number(/^RIL version: (\d+)$/m.exec(here('show', `origin/main:${GUIDE}`).stdout)?.[1] ?? 0);
  assert.ok(same ? current === published : current > published, `RIL changed but its number is still ${current}: raise "RIL version" in ${GUIDE}, adding a "To" section only if an older .ril/ needs a step`);
});
