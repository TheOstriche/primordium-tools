// Collects everything the owner's claude.ai Project needs into exports/claude-ai/, ready to hand over:
//   READ-ME-FIRST.md          what to do, step by step (for the owner)
//   project-instructions.md   to paste into the Project's instructions
//   first-message.md          to paste as the first message
//   upload/                   every file for the Project's knowledge, in one flat folder
// Run: node tools/pack-claude-project.js   (it refreshes the handoff files first)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), out = path.join(root, 'exports', 'claude-ai'), up = path.join(out, 'upload');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
execFileSync('node', [path.join(__dirname, 'export-handoffs.js')], { cwd: root });

// Only this script writes to upload/, so files that are no longer current are cleared first.
fs.rmSync(up, { recursive: true, force: true });
fs.mkdirSync(up, { recursive: true });
const files = [];
const add = (from, as = path.basename(from)) => {
  if (files.includes(as)) throw new Error('two files named ' + as);
  fs.copyFileSync(path.join(root, from), path.join(up, as));
  files.push(as);
};
add('docs/guide-update-brief.md');
add('docs/guide-changes.md');
fs.readdirSync(path.join(root, 'exports/handoff')).filter(f => f.endsWith('.md')).forEach(f => add('exports/handoff/' + f, f === 'README.md' ? 'handoff-overview.md' : f));
// The current context files, from the manifest (a table row: | group | file | version | …).
add('context/manifest.md');
const current = [...read('context/manifest.md').matchAll(/^\| [\w-]+ \| ([\w-]+\.md) \|/gm)].map(m => m[1]);
if (current.length < 8) throw new Error('the manifest lists only ' + current.length + ' files');
current.forEach(f => add('context/' + f));

fs.copyFileSync(path.join(root, 'context/claude-ai-instructions.md'), path.join(out, 'project-instructions.md'));
const message = `Read guide-update-brief.md, then guide-changes.md, and follow the brief.

The goal is four complete, up-to-date guides: the Game Guide, the Skill Guide, the Game Master's Guide, and the NPC Guide.

Start by telling me:
1. Which of the four guides you can see in this project, and which I still need to add.
2. The five points in the brief that need my confirmation.

Then wait for my answers, and begin with the Game Guide. Give me each guide as a complete document, and stop after each one so I can review it.
`;
fs.writeFileSync(path.join(out, 'first-message.md'), message);
fs.writeFileSync(path.join(out, 'READ-ME-FIRST.md'), `# Handing the guide update to Claude on claude.ai

1. **Remove the old copies.** In the Project's knowledge, delete older versions of the files in \`upload/\`, including any \`state_v…\`, \`plan_v…\`, \`knowledge_v…\` and \`charter_v…\` files. Keep your own guides.
2. **Upload everything in \`upload/\`** (${files.length} files).
3. **Check your four guides are there too:** Game Guide, Skill Guide, Game Master's Guide, NPC Guide, in their latest versions. They are not in this folder, because only you have them.
4. **Paste \`project-instructions.md\`** into the Project's instructions, replacing what is there.
5. **Start a new chat in the Project and paste \`first-message.md\`.**

Claude first asks you to confirm five points, then works through the guides one at a time. If a chat gets long, start a new one in the same Project and say which guide is next.

When the Skill Guide and NPC Guide are done, export them as Markdown (in Google Docs: File, Download, Markdown) and give them to Claude Code to check against the apps.

## In upload/

${files.map(f => '- ' + f).join('\n')}
`);
const kb = files.reduce((a, f) => a + fs.statSync(path.join(up, f)).size, 0) / 1024;
console.log(`exports/claude-ai/: ${files.length} files to upload (${Math.round(kb)} KB), the instructions, and the first message`);
