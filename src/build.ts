// Generates everything that comes from rules.ts:
//   EMyth/                 the EMyth package: .vale.ini, styles/EMyth/*.yml and the EMyth word list
//   EMythSubject/*.yml     rules for email subject lines only (a separate style: the browser extension leaves it out)
//   profile/.vale.ini      the setup people paste into the Vale browser extension or use as their .vale.ini
//   RULES.md               every rule with its examples
//   node src/build.ts          write them
//   node src/build.ts --check  fail if any is out of date
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PACKAGE_RULES, PACKAGES, RULES, type Rule } from './rules.ts';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const RULES_LINK = 'https://github.com/emyth/emyth-vale/blob/main/RULES.md';
const RELEASE = 'https://github.com/emyth/emyth-vale/releases/latest/download';
const LEVEL: Record<Rule['level'], string> = { error: 'Must fix', warning: 'Check', suggestion: 'Suggestion' };
const HEADER = '# Generated from src/rules.ts by npm run build. Edit src/rules.ts, not this file.';
// Brand and product words only. Each project adds its own word list for people's names.
const VOCAB = ['EMyth', 'Calendly', '(?i)TIME'];
const q = (s: string) => JSON.stringify(s);

/** Vale's name for a rule: time.format -> EMyth.TimeFormat, subject rules in EMythSubject. */
export function valeName(rule: Rule): string {
  const name = rule.id.split(/[.-]/).map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join('');
  return `${rule.fields?.every((f) => f === 'subject') ? 'EMythSubject' : 'EMyth'}.${name}`;
}

function valeRule(r: Rule): string {
  const head = [`${HEADER} Rule ${r.id}.`, `# ${r.rule}`, `# Status: ${r.status}. Source: ${r.source}.`];
  const ignorecase = r.pattern.flags.includes('i') ? ['ignorecase: true'] : [];
  if (r.swap) {
    return [...head, 'extends: substitution', `message: ${q(r.message.replaceAll('{swap}', '%s'))}`, `link: ${RULES_LINK}`,
      `level: ${r.level}`, ...ignorecase, 'swap:',
      ...Object.entries(r.swap).map(([from, to]) => `  ${q(from)}: ${q(to)}`), ''].join('\n');
  }
  return [...head, 'extends: existence', `message: ${q(r.message.replaceAll('{match}', '%s'))}`, `link: ${RULES_LINK}`,
    `level: ${r.level}`, ...(r.scope ? [`scope: ${r.scope}`] : []), 'nonword: true', ...ignorecase, 'tokens:', `  - ${q(r.pattern.source)}`, ''].join('\n');
}

// A one-line example sits on its bullet; a longer one (a list) is quoted under it.
function example(label: string, text: string): string[] {
  if (!text.includes('\n')) return [`- ${label}: ${text}`];
  return [`- ${label}:`, '', ...text.split('\n').map((l) => (l ? `  > ${l}` : '  >')), ''];
}

function guide(): string {
  const lines = [
    '# EMyth writing rules',
    '',
    '<!-- Generated from src/rules.ts by `npm run build`. Edit src/rules.ts, not this file. -->',
    '',
    'What each rule in the EMyth Vale style checks, with examples. How to install it is in the [README](README.md).',
    '',
    '- **Must fix**: an error. Fix it before the copy goes out.',
    '- **Check**: a warning. A person decides; some are right in context.',
    '- **Suggestion**: worth a look, often fine as it is.',
    '- **Proposed**: not confirmed yet, so it is never an error.',
    '',
  ];
  for (const topic of new Set(RULES.map((r) => r.topic))) {
    lines.push(`## ${topic}`, '');
    for (const r of RULES.filter((x) => x.topic === topic)) {
      const subject = valeName(r).startsWith('EMythSubject.');
      const tags = [LEVEL[r.level], r.status === 'proposed' ? 'Proposed' : '',
        subject ? 'Email subject lines only (the EMythSubject style, not in the browser profile)' : '']
        .filter(Boolean).join(' · ');
      lines.push(`### ${r.rule}`, '', ...(r.note ? [r.note, ''] : []), `${tags}. Vale rule \`${valeName(r)}\`.`, '');
      for (const g of r.examples.good) lines.push(...example('Do', g));
      for (const b of r.examples.bad) lines.push(...example('Don’t', b));
      lines.push('');
    }
  }
  lines.push('## Rules from Vale packages', '', 'Turned on one at a time where they agree with our guides.', '');
  for (const p of PACKAGE_RULES) lines.push(`- \`${p.name}\` (${LEVEL[p.level]}): ${p.why}`);
  lines.push('');
  return lines.join('\n');
}

function outputs(): Map<string, string> {
  const files = new Map<string, string>([
    ['EMyth/.vale.ini', [HEADER, 'StylesPath = styles', 'MinAlertLevel = suggestion', 'Vocab = EMyth', '',
      '[*]', 'BasedOnStyles = Vale, EMyth', ...PACKAGE_RULES.map((p) => `${p.name} = ${p.level}`), ''].join('\n')],
    ['EMyth/styles/config/vocabularies/EMyth/accept.txt', VOCAB.join('\n') + '\n'],
    ['profile/.vale.ini', [HEADER,
      '# The EMyth profile: paste it into the Vale browser extension, or use it as your .vale.ini.',
      '# It leaves out EMythSubject, which only fits email subject lines.',
      'StylesPath = styles', 'MinAlertLevel = suggestion', `Packages = ${[...PACKAGES, `${RELEASE}/EMyth.zip`].join(', ')}`, '',
      '[*]', 'BasedOnStyles = Vale, EMyth', ''].join('\n')],
    ['RULES.md', guide()],
  ]);
  for (const r of RULES) {
    const [style, name] = valeName(r).split('.');
    files.set(style === 'EMyth' ? `EMyth/styles/EMyth/${name}.yml` : `${style}/${name}.yml`, valeRule(r));
  }
  return files;
}

const walk = (dir: string): string[] => {
  try {
    return readdirSync(join(ROOT, dir), { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
  } catch { return []; }
};

const want = outputs();
const generated = [...walk('EMyth'), ...walk('EMythSubject')];
if (process.argv.includes('--check')) {
  const read = (p: string) => { try { return readFileSync(join(ROOT, p), 'utf8'); } catch { return null; } };
  const stale = [...want].filter(([p, text]) => read(p) !== text).map(([p]) => p);
  const extra = generated.filter((p) => !want.has(p));
  if (stale.length || extra.length) {
    console.error(`Out of date: ${[...stale, ...extra.map((p) => p + ' (no rule)')].join(', ')}. Run npm run build.`);
    process.exit(1);
  }
  console.log(`The packages, profile and RULES.md match src/rules.ts (${RULES.length} rules).`);
} else {
  for (const p of generated) if (!want.has(p)) rmSync(join(ROOT, p));
  for (const [p, text] of want) {
    mkdirSync(dirname(join(ROOT, p)), { recursive: true });
    writeFileSync(join(ROOT, p), text);
  }
  console.log(`Wrote ${RULES.length} rules, the packages, the profile and RULES.md.`);
}
