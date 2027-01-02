// Runs every test in the repository. Run from anywhere:  node tools/test.js
// Each test prints "ok" or "FAIL" lines; this shows only failures and a one-line result per suite.
const { spawnSync } = require('child_process');
const path = require('path');
const root = path.join(__dirname, '..');

const suites = [
  ['Project (scripts parse, pages load real files, offline lists and versions)', 'node', ['tools/test-project.js']],
  ['Shared core (rule tables, helpers)', 'node', ['tools/test-core.js']],
  ['Shared combat rules (initiative, damage, dodging, stacks, dying)', 'node', ['tools/test-combat-rules.js']],
  ['Character rules (skills granted, HP, armor)', 'node', ['tools/test-character.js']],
  ['Guided character creation (questions, suggested builds, points)', 'node', ['tools/test-creation.js']],
  ['Saved characters (older versions open with everything they had)', 'node', ['tools/test-sheet.js']],
  ['Stored data (names, values, cross-links)', 'node', ['tools/test-data.js']],
  ['Tactical deck', 'node', ['tools/test-deck.js']],
  ['Items and shops', 'node', ['tools/test-items.js']],
  ['Scanning characters (the code carries the same numbers, and the reader reads it)', 'node', ['tools/test-scan.js']],
  ['World map (the stored map, its packaged copy, safe loading, clicking, comparing)', 'node', ['tools/test-map.js']],
  ['First Session (the example hero, defending, the practice fight)', 'node', ['tools/test-intro.js']],
  ['GM game math', 'node', ['gm/tools/test-rules.js']],
  ['GM combat rules', 'node', ['gm/tools/test-combat.js']],
  ['GM battle maps (every map paints, tokens line up on open squares)', 'node', ['gm/tools/test-maps.js']],
  ['Codex guide parser (Python)', process.platform === 'win32' ? 'python' : 'python3', ['-m', 'unittest', 'discover', '-s', 'codex/tests']]
];

let failed = 0;
for (const [name, cmd, args] of suites) {
  const r = spawnSync(cmd, args, { cwd: root, encoding: 'utf8' });
  if (r.error) { console.log(`skip  ${name}: ${cmd} is not installed`); continue; }
  const text = (r.stdout || '') + (r.stderr || '');
  const ok = r.status === 0;
  if (!ok) failed++;
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}`);
  if (!ok) text.split('\n').filter(l => /FAIL|Error|error|Traceback|assert/i.test(l)).slice(0, 20).forEach(l => console.log('      ' + l));
}
console.log(failed ? `\n${failed} suite(s) failed` : '\nEvery suite passed');
process.exit(failed ? 1 : 0);
