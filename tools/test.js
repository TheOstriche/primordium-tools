// Runs every test in the repository. Run from anywhere:  node tools/test.js
// Each test prints "ok" or "FAIL" lines; this shows only failures and a one-line result per suite.
const { spawn } = require('child_process');
const os = require('os');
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

// Several suites at a time, one for each processor core; the results print in the order above.
const run = ([name, cmd, args]) => new Promise(done => {
  let text = '';
  const p = spawn(cmd, args, { cwd: root });
  p.stdout.on('data', d => { text += d; });
  p.stderr.on('data', d => { text += d; });
  p.on('error', () => done({ name, cmd, missing: true }));
  p.on('close', code => done({ name, text, ok: code === 0 }));
});

(async () => {
  const waiting = suites.map((suite, i) => [suite, i]), results = [];
  await Promise.all(Array.from({ length: Math.max(1, os.cpus().length) }, async () => {
    while (waiting.length) { const [suite, i] = waiting.shift(); results[i] = await run(suite); }
  }));
  let failed = 0;
  for (const r of results) {
    if (r.missing) { console.log(`skip  ${r.name}: ${r.cmd} is not installed`); continue; }
    console.log(`${r.ok ? 'pass' : 'FAIL'}  ${r.name}`);
    if (r.ok) continue;
    failed++;
    r.text.split('\n').filter(l => /FAIL|Error|error|Traceback|assert/i.test(l)).slice(0, 20).forEach(l => console.log('      ' + l));
  }
  console.log(failed ? `\n${failed} suite(s) failed` : '\nEvery suite passed');
  process.exit(failed ? 1 : 0);
})();
