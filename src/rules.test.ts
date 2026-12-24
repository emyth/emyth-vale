// Runs every rule's examples through Vale: each bad example must be flagged by its rule, each good one must not.
// Needs Vale on the PATH (or VALE_BIN). The release workflow installs it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { RULES } from './rules.ts';
import { valeName } from './build.ts';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const VALE = process.env.VALE_BIN || 'vale';

test('rule names are unique, proposed rules are never errors and every rule has examples', () => {
  const names = RULES.map((r) => valeName(r).toLowerCase());
  assert.equal(new Set(names).size, names.length, 'Vale names must differ even on a Mac, where case is ignored');
  for (const r of RULES) {
    assert.match(r.pattern.flags, /^[gi]*$/, `${r.id} flags`);
    assert.doesNotMatch(r.pattern.source, /\(\?<[A-Za-z]/, `${r.id} has a named group`);
    if (r.status === 'proposed') assert.notEqual(r.level, 'error', `${r.id} is proposed, so it can't be an error`);
    assert.ok(r.examples.bad.length && r.examples.good.length, `${r.id} needs a bad and a good example`);
  }
});

test('Vale flags every bad example and none of the good ones', () => {
  const dir = mkdtempSync(join(tmpdir(), 'emyth-vale-test-'));
  try {
    cpSync(join(ROOT, 'EMyth/styles/EMyth'), join(dir, 'styles/EMyth'), { recursive: true });
    cpSync(join(ROOT, 'EMythSubject'), join(dir, 'styles/EMythSubject'), { recursive: true });
    writeFileSync(join(dir, '.vale.ini'), [
      'StylesPath = styles', 'MinAlertLevel = suggestion', '',
      '[*]', 'BasedOnStyles = EMyth', '',
      '[*.subject.md]', 'BasedOnStyles = EMyth, EMythSubject', '',
    ].join('\n'));
    const cases: { file: string; rule: string; kind: 'bad' | 'good'; text: string }[] = [];
    RULES.forEach((r, i) => {
      const subject = r.fields?.every((f) => f === 'subject');
      for (const kind of ['bad', 'good'] as const) {
        r.examples[kind].forEach((text, j) => {
          const file = join(dir, `r${i}-${kind}-${j}.${subject ? 'subject.md' : 'md'}`);
          writeFileSync(file, text + '\n');
          cases.push({ file, rule: valeName(r), kind, text });
        });
      }
    });
    const run = spawnSync(VALE, ['--config', join(dir, '.vale.ini'), '--output', 'JSON', '--no-exit', ...cases.map((c) => c.file)],
      { cwd: dir, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
    assert.ok(run.stdout.trim().startsWith('{'), 'vale failed: ' + (run.stderr || run.stdout || String(run.error)));
    const found = new Map<string, Set<string>>();
    for (const [path, alerts] of Object.entries(JSON.parse(run.stdout) as Record<string, { Check: string }[]>)) {
      found.set(basename(path), new Set(alerts.map((a) => a.Check)));
    }
    const wrong = cases.filter((c) => (found.get(basename(c.file))?.has(c.rule) ?? false) !== (c.kind === 'bad'))
      .map((c) => `${c.rule} ${c.kind === 'bad' ? 'missed' : 'flagged'}: ${c.text}`);
    assert.deepEqual(wrong, []);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
