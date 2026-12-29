// Whole-project tests with no model: the real CLI, real git repos, registered verifier agents.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { load, mutate, statePath } from '../lib/store.mjs';
import { addScenario, commitFile, fails, fixture, head, ok, record, register, status, trustKit, writeBrief } from './helpers/repo.mjs';
import { stateFiles } from './helpers/recovery.mjs';
import { writeTools } from './helpers/tools.mjs';
import { advance, importScenarios, prove, ready, withProject, writeDoc, writeFeatureMaps, writeFinalReport } from './helpers/lifecycle.mjs';

const IDS = ['S1', 'S2'];
const BUILD = ['design', 'confirm', 'build'];
const proofFile = (dir, id) => path.join(dir, '.ril', 'evidence', id, 'run.txt');

test('happy path: from the idea to done, step by step', () => {
  withProject((dir) => {
    importScenarios(dir, IDS);
    assert.deepEqual(load(dir).scenarios.map((s) => [s.id, s.method, s.status]), [['S1', 'cli', 'unproven'], ['S2', 'cli', 'unproven']]);
    fails(dir, 2, 'scenario', 'coverage'); // no feature maps yet
    writeFeatureMaps(dir, IDS);
    ok(dir, 'unit', 'add', 'P1', '--kind', 'plan', '--title', 'Plan 1: the commands');
    for (const stage of ['shape', 'design', 'confirm', 'build', 'accept']) {
      assert.equal(ok(dir, 'stage', 'set', stage).code, 0);
      assert.equal(load(dir).stage, stage);
    }
    register(dir, 'V1', 'verifier');
    trustKit(dir);
    writeFinalReport(dir);
    ok(dir, 'decision', 'log', '--stage', 'design', '--decision', 'Keep the list in one file', '--why', 'the simplest thing that survives a restart');
    const saved = ok(dir, 'checkpoint').stdout.trim();
    assert.ok(head(dir).startsWith(saved));

    fails(dir, 1, 'stage', 'set', 'done'); // nothing proven yet
    prove(dir, IDS);
    assert.deepEqual(load(dir).scenarios.map((s) => s.status), ['proven', 'proven']);
    for (const state of ['doing', 'built', 'verified']) ok(dir, 'unit', 'set', 'P1', '--state', state);
    ok(dir, 'agent', 'set', 'V1', '--state', 'done', '--result', 'both scenarios proven');
    ok(dir, 'stage', 'set', 'done');
    assert.equal(load(dir).stage, 'done');

    const full = ok(dir, 'status', '--full').stdout;
    assert.match(full, /Done: 2 of 2 scenarios proven/);
    for (const id of IDS) assert.match(full, new RegExp(`^  ${id}  Scenario ${id} - `, 'm'));
    const summary = ok(dir, 'ledger', 'summary').stdout;
    const list = ok(dir, 'scenario', 'list').stdout;
    for (const id of IDS) {
      assert.match(summary, new RegExp(`${id}\\s+proven`));
      assert.match(list, new RegExp(`${id}\\s+proven`));
    }
    assert.match(ok(dir, 'decision', 'list').stdout, /Keep the list in one file/);
    assert.equal(ok(dir, 'doctor', '--fix', '--quiet').stdout, '');
  });
});

test('small change: one builder and one checker take a finished project back to done', () => {
  withProject((dir) => {
    ready(dir, IDS);
    prove(dir, IDS);
    ok(dir, 'stage', 'set', 'done');

    ok(dir, 'stage', 'set', 'shape', '--force', 'fix the total, add a filter');
    ok(dir, 'unit', 'add', 'P2', '--kind', 'plan', '--title', 'Small change');
    ok(dir, 'stage', 'set', 'build', '--force', 'small change');
    importScenarios(dir, [...IDS, 'S3']);
    writeFeatureMaps(dir, [...IDS, 'S3']);
    commitFile(dir, 'app.txt', 'total fixed, filter added\n');
    ok(dir, 'stage', 'set', 'accept');
    fails(dir, 1, 'stage', 'set', 'done'); // the old proofs are of an older version, and S3 has none

    ok(dir, 'agent', 'register', 'C1', '--role', 'verifier', '--task', 'check the small change', '--unit', 'accept', '--brief', fixture('agent-brief-good.md'));
    const byChecker = { verifier: 'C1' };
    prove(dir, [...IDS, 'S3'], byChecker);
    ok(dir, 'unit', 'set', 'P2', '--state', 'verified', '--checkpoint', head(dir));
    ok(dir, 'stage', 'set', 'done');
    assert.equal(load(dir).stage, 'done');
  });
});

test('a request along the way: the builder\'s steps leave every proof alone, a changed promise loses its own and must be proven again', () => {
  withProject((dir) => {
    ready(dir, IDS);
    prove(dir, IDS);
    const saved = head(dir);
    writeDoc(dir, 'progress/P1.md', '- [x] Write a note\n- [ ] Print it\n');
    assert.equal(ok(dir, 'checkpoint').stdout.trim(), saved, 'the steps are never part of a saved version');
    prove(dir, IDS); // the kit is still trusted
    fails(dir, 1, 'scenario', 'update', 'S1', '--criterion', 'Prints its result and the date.');
    ok(dir, 'scenario', 'update', 'S1', '--criterion', 'Prints its result and the date.', '--force', 'show the date too');
    assert.deepEqual(load(dir).scenarios.map((s) => s.status), ['unproven', 'proven']);
    ok(dir, 'stage', 'set', 'build', '--force', 'show the date too');
    commitFile(dir, 'app.txt', 'the date is printed\n');
    ok(dir, 'stage', 'set', 'accept');
    prove(dir, IDS);
    for (const doc of ['README.md', 'docs/guide/start.md', 'docs/screen.png']) commitFile(dir, doc, 'explained\n');
    ok(dir, 'stage', 'set', 'done'); // documentation alone takes no proof back
  });
});

test('small change in a project ril never built: tools approved once, no design stage, the plan ends verified', () => {
  withProject((dir) => {
    ok(dir, 'unit', 'add', 'P1', '--kind', 'plan', '--title', 'Fix the total');
    ok(dir, 'stage', 'set', 'build', '--force', 'small change');
    const allow = ['Bash(node --test *)', 'mcp__claude-in-chrome__*'];
    writeTools(dir, [{ name: 'node', detect: 'node --version', guide: 'install it', reason: 'runs the tests' }], { allow });
    fails(dir, 1, 'allowlist', 'write', '--approved'); // the person has not agreed yet
    const { hash } = JSON.parse(ok(dir, 'preflight', '--json').stdout);
    ok(dir, 'decision', 'log', '--stage', 'build', '--decision', `Approved tools ${hash}`, '--why', 'the person said yes');
    ok(dir, 'allowlist', 'write', '--approved');
    const settings = JSON.parse(fs.readFileSync(path.join(dir, '.claude', 'settings.json'), 'utf8'));
    for (const entry of allow) assert.ok(settings.permissions.allow.includes(entry), entry);

    importScenarios(dir, ['S1']);
    writeFeatureMaps(dir, ['S1']);
    commitFile(dir, 'app.txt', 'total fixed\n');
    ok(dir, 'stage', 'set', 'accept');
    ok(dir, 'agent', 'register', 'C1', '--role', 'verifier', '--task', 'check the fix', '--unit', 'accept', '--brief', fixture('agent-brief-good.md'));
    assert.equal(record(dir, 'S1', head(dir), 'proven-cli', { verifier: 'C1' }).code, 1, 'a new kit needs its self-run first');
    trustKit(dir);
    prove(dir, ['S1'], { verifier: 'C1' });
    ok(dir, 'unit', 'set', 'P1', '--state', 'verified', '--checkpoint', head(dir));
    ok(dir, 'stage', 'set', 'done');
    assert.deepEqual([load(dir).stage, load(dir).units[0].state], ['done', 'verified']);
  });
});

test('cap path: the cap stops the rounds, a skip records the acceptance, the rest finishes', () => {
  withProject((dir) => {
    ready(dir, IDS, { stages: BUILD });
    for (let round = 1; round <= 5; round++) assert.match(ok(dir, 'round', 'bump', 'S1').stdout, new RegExp(`round ${round} of 5`));
    const before = stateFiles(dir);
    const stop = fails(dir, 4, 'round', 'bump', 'S1');
    assert.match(stop.stderr, /all 5 fix rounds/);
    fails(dir, 4, '--force', 'one more try', 'round', 'bump', 'S1');
    assert.deepEqual(stateFiles(dir), before, 'a refused bump stores nothing');
    assert.equal(load(dir).scenarios[0].round, 5);

    prove(dir, ['S2']);
    advance(dir, ['accept']);
    assert.match(fails(dir, 1, 'stage', 'set', 'done').stderr, /S1/);
    const skipped = ok(dir, 'skip', 'S1', '--reason', 'stuck');
    assert.match(skipped.stdout, /accepted without proof/);
    assert.equal(status(dir, 'S1'), 'parked');
    ok(dir, 'stage', 'set', 'done');
    assert.equal(load(dir).stage, 'done');
    assert.match(ok(dir, 'decision', 'list').stdout, /Accepted as unproven: S1 \(stuck\)/);
    assert.match(ok(dir, 'status').stdout, /1 of 2 scenarios proven, 1 set aside/);
    assert.match(ok(dir, 'doctor').stdout, /Set aside \(not counted as proven\): scenario S1/);
  }, { cap: 5 });
});

test('cap path: when every scenario is set aside, done is refused and the project is paused instead', () => {
  withProject((dir) => {
    ready(dir, IDS);
    for (const id of IDS) ok(dir, 'skip', id, '--reason', 'stuck after every fix round');
    const refused = fails(dir, 1, 'stage', 'set', 'done');
    assert.match(refused.stderr, /Nothing has been proven yet, so the project cannot be finished\./);
    assert.match(refused.stderr, /Next: .*stop report.*ril stage set parked/);
    fails(dir, 1, '--force', 'the person wants to stop', 'stage', 'set', 'done');
    assert.equal(load(dir).stage, 'accept');
    ok(dir, 'stage', 'set', 'parked');
    assert.match(ok(dir, 'stage', 'get').stdout, /paused/);
  });
});

test('recovery path: damaged state is restored from the backup and the project goes on to done', () => {
  withProject((dir) => {
    ready(dir, IDS);
    prove(dir, ['S1']);
    ok(dir, 'decision', 'log', '--stage', 'accept', '--decision', 'Keep going', '--why', 'one proof is in');
    const text = fs.readFileSync(statePath(dir), 'utf8');
    fs.writeFileSync(statePath(dir), text.slice(0, Math.floor(text.length / 2)));
    fails(dir, 1, 'status');
    assert.match(ok(dir, 'doctor', '--fix').stdout, /backup/);
    assert.equal(status(dir, 'S1'), 'proven', 'the proof survived');
    assert.equal(load(dir).ledger.length, 1);
    assert.ok(fs.readdirSync(path.join(dir, '.ril')).some((f) => f.startsWith('state.json.damaged-')), 'the damaged file is kept');
    assert.match(ok(dir, 'decision', 'list').stdout, /restored/i);

    prove(dir, ['S2']);
    ok(dir, 'agent', 'set', 'V1', '--state', 'done', '--result', 'both proven');
    ok(dir, 'stage', 'set', 'done');
    assert.equal(load(dir).stage, 'done');
  });
});

test('recovery path: a working agent with no report is stopped in a new session and its unit goes back', () => {
  withProject((dir) => {
    ready(dir, IDS, { stages: BUILD });
    ok(dir, 'unit', 'add', 'U1', '--kind', 'task', '--title', 'Write the add command');
    ok(dir, 'unit', 'set', 'U1', '--state', 'doing');
    ok(dir, 'agent', 'register', 'I1', '--role', 'implementer', '--task', 'build U1', '--unit', 'U1', '--brief', writeBrief(dir, 'implementer'));
    const agent = (id) => load(dir).agents.find((a) => a.id === id);
    const unit = () => load(dir).units.find((u) => u.id === 'U1').state;

    ok(dir, 'doctor', '--fix', '--quiet');
    assert.equal(agent('I1').state, 'registered', 'a young agent is left alone in the same session');
    assert.equal(unit(), 'doing');
    assert.match(ok(dir, 'doctor', '--fix', '--new-session').stdout, /I1/);
    assert.equal(agent('I1').state, 'stopped');
    assert.equal(unit(), 'todo');
    assert.equal(agent('V1').state, 'stopped', 'every working agent without a report is stopped');

    register(dir, 'V2', 'verifier');
    prove(dir, ['S1'], { verifier: 'V2' });
    prove(dir, ['S2']);
    advance(dir, ['accept']);
    ok(dir, 'stage', 'set', 'done');
  });
});

test('recovery path: a proof whose evidence was deleted is demoted, and done waits until it is proven again', () => {
  withProject((dir) => {
    ready(dir, IDS);
    prove(dir, IDS);
    fs.rmSync(proofFile(dir, 'S1'));
    assert.match(ok(dir, 'doctor', '--fix').stdout, /S1/);
    assert.equal(status(dir, 'S1'), 'unproven');
    assert.equal(status(dir, 'S2'), 'proven');
    assert.match(fails(dir, 1, 'stage', 'set', 'done').stderr, /S1 \(unproven\)/);
    prove(dir, ['S1']);
    ok(dir, 'stage', 'set', 'done');
  });
});

test('stale path: a change to saved files after the proof, documentation aside, makes done refuse until it is proven again', () => {
  for (const rel of ['src/app.js', 'docs/site.js', 'src/README.md', 'requirements.txt']) {
    withProject((dir) => {
      ready(dir, IDS);
      prove(dir, IDS);
      fs.mkdirSync(path.dirname(path.join(dir, rel)), { recursive: true });
      fs.writeFileSync(path.join(dir, rel), 'changed\n');
      ok(dir, 'checkpoint');
      assert.equal(ok(dir, 'doctor', '--fix', '--quiet').stdout, '', 'a later saved version is not a repair');
      assert.deepEqual(load(dir).scenarios.map((s) => s.status), ['proven', 'proven'], 'only re-checking moves the proof forward');
      const refused = fails(dir, 1, 'stage', 'set', 'done');
      assert.match(refused.stderr, /older version/, rel);
      assert.match(refused.stderr, /S1[\s\S]*S2/, rel);
      prove(dir, IDS); // a verifier checks the new version
      ok(dir, 'stage', 'set', 'done');
    });
  }
});

test('real accept order: the README is saved before the proofs, the report after, and done goes through', () => {
  withProject((dir) => {
    ready(dir, IDS, { report: false });
    fs.writeFileSync(path.join(dir, 'README.md'), '# demo\n\nHow to use it.\n');
    ok(dir, 'checkpoint');
    prove(dir, IDS);
    const proved = head(dir);
    writeFinalReport(dir);
    ok(dir, 'checkpoint');
    assert.equal(head(dir), proved, 'the report is not part of the saved version');
    ok(dir, 'agent', 'set', 'V1', '--state', 'done', '--result', 'both proven');
    ok(dir, 'stage', 'set', 'done');
  });
});

test('rail 2: done needs every scenario proven at the current saved version, or accepted as unproven in the exact words', () => {
  withProject((dir) => {
    assert.match(fails(dir, 1, 'stage', 'set', 'done').stderr, /no scenarios/);
    addScenario(dir, 'S1');
    addScenario(dir, 'S2');
    register(dir, 'V1', 'verifier');
    trustKit(dir);
    advance(dir, ['design', 'confirm', 'build', 'accept']);
    assert.equal(record(dir, 'S1', head(dir), 'proven-cli').code, 0);
    const refused = fails(dir, 1, 'stage', 'set', 'done');
    assert.match(refused.stderr, /S2/);
    assert.doesNotMatch(refused.stderr, /\bS1\b/);
    assert.match(fails(dir, 1, '--force', 'ship it', 'stage', 'set', 'done').stderr, /force/i);
    assert.equal(load(dir).stage, 'accept');

    mutate(dir, (s) => void (s.scenarios[1].status = 'parked'));
    for (const text of ['Maybe S2 can be accepted as unproven', 'Not yet: Accepted as unproven: S2', 'Accepted as unproven: s2', 'Accepted as unproven: S20']) {
      ok(dir, 'decision', 'log', '--stage', 'accept', '--decision', text, '--why', 'a thought, not an acceptance');
      assert.match(fails(dir, 1, 'stage', 'set', 'done').stderr, /nobody recorded "Accepted as unproven: S2"/, text);
    }
    ok(dir, 'decision', 'log', '--stage', 'accept', '--decision', 'ACCEPTED AS UNPROVEN: S2', '--why', 'the sandbox is down');
    ok(dir, 'stage', 'set', 'done');
  });
});

test('done without a git repository asks for a checkpoint first', () => {
  withProject((dir) => {
    addScenario(dir, 'S1');
    register(dir, 'V1', 'verifier');
    trustKit(dir);
    advance(dir, ['design', 'confirm', 'build', 'accept']);
    assert.equal(record(dir, 'S1', head(dir), 'proven-cli').code, 0);
    fs.rmSync(path.join(dir, '.git'), { recursive: true, force: true });
    const r = fails(dir, 1, 'stage', 'set', 'done');
    assert.match(r.stderr, /ril checkpoint/);
    assert.match(r.stderr, /saved/);
    assert.doesNotMatch(r.stderr, /older version/);
    assert.equal(load(dir).stage, 'accept');
  });
});
