# Work Products

## W-001: Character sheet
- Type: build (phone web app)
- Location: `sheet/`; live at https://theostriche.github.io/primordium-tools/sheet/
- Current version: commit 345fd22 (2026-12-08 import)
- Status: done (maintained)
- Notes: Players' character sheet: HP, stats, effects, gear, skills, dice, the tactical deck, and buying from GM shop links. Installable, offline.
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-26 S-002: guided character creation added (questions, suggested characters, step-by-step choices); offline version primordium-v21.
  - 2026-12-26 S-003: reworked after the owner's review: introduction, skills and background together, trait limits, wealth and equipment apart; Damage bonus and magic focuses added; offline version primordium-v31.
  - 2026-12-27 S-004: skills and background open straight from race; dice and cards fold; way back to the front page.

## W-002: Codex
- Type: build (phone web app)
- Location: `codex/`; live at https://theostriche.github.io/primordium-tools/codex/
- Current version: commit 345fd22
- Status: done (maintained)
- Notes: Rules reference: search, skills, bestiary, rules and tables, dice tray, deck simulator. Installable, offline. Its look is the house style.
- History:
  - 2026-12-08 S-001: registered at import.

## W-003: GM tool
- Type: build (laptop web app)
- Location: `gm/`; live at https://theostriche.github.io/primordium-tools/gm/
- Current version: commit 345fd22
- Status: done (maintained)
- Notes: Encounters, grid map, initiative, enemy turns, HP, stacks, XP, allies, NPC types, sheet import, shops with QR links, undo.
- History:
  - 2026-12-08 S-001: registered at import.

## W-004: World map app
- Type: build (laptop web app)
- Location: `map/`; live at https://theostriche.github.io/primordium-tools/map/
- Current version: commit 345fd22
- Status: done (maintained)
- Notes: Zoomable, painted world map with an editor, undo, saving into the project folder, PNG and SVG export, and handoff copy/apply.
- History:
  - 2026-12-08 S-001: registered at import.

## W-005: World map data
- Type: asset (data)
- Location: `shared/map/primordium-map.json` (source), `shared/map/map-data.js` (generated)
- Current version: commit 345fd22 ("Structure Validation")
- Status: in progress
- Notes: 22 coast outlines, 21 terrain areas, 6 ranges, 51 rivers, 28 lakes, 11 borders, 236 settlements (170 villages), 69 roads, 122 paths, 15 labels. Change history in `map/docs/map-notes.md`. The 2022 original is in `exports/map-original/`.
- History:
  - 2026-12-08 S-001: registered at import.

## W-006: Road-laying tool
- Type: build (script)
- Location: `tools/route-roads.js`
- Current version: commit 345fd22
- Status: done
- Notes: Lays every road and path over the ground by the road rules (D-015). Gives the same result on every run; `--prune` deletes redundant minor roads and runs only when the owner asks. Tested in `tools/test-map.js`.
- History:
  - 2026-12-08 S-001: registered at import.

## W-007: Handoff exports for the Claude project
- Type: document (generated)
- Location: `exports/handoff/` (written by `node tools/export-handoffs.js`)
- Current version: exported 2026-11-13
- Status: done (re-export after any data change)
- Notes: One Markdown file per kind of data (creatures, skills, races and traits, rule tables, rules text, items, map, GM rules and scaling), uploaded to the claude.ai Project as knowledge.
- History:
  - 2026-12-08 S-001: registered at import.

## W-008: claude.ai Project instructions
- Type: document
- Location: `context/claude-ai-instructions.md`
- Current version: v1 (2026-12-08)
- Status: review (the owner pastes it into the claude.ai Project)
- Notes: Paste-ready project instructions so the claude.ai Project reads this context system. Regenerate after a charter change.
- History:
  - 2026-12-08 S-001: created at import.

## W-009: List of changes for the written guides
- Type: document
- Location: `docs/guide-changes.md`
- Current version: 2026-12-26
- Status: ready (the owner brings the changes into the written guides)
- Notes: Every game text that differs from the guides as of 2026-11-13, old beside new, in the order of the Game Guide, Skill Guide, NPC Guide and Game Master's Guide.
- History:
  - 2026-12-26 S-003: created from the data itself.
  - 2026-12-27 S-004: completed to 139 changes (two creatures, the Avichai point, shop stock and other GM notes were missing); `docs/guide-update-brief.md` added.

## W-010: Handoff package for the claude.ai Project
- Type: tool and generated folder
- Location: `tools/pack-claude-project.js` writes `exports/claude-ai/` (not in git)
- Current version: 2026-12-27
- Status: ready (the owner uploads it)
- Notes: The files to upload, the Project instructions to paste, a first message, and steps for the owner. Run it again after any change to rules, data or context.
- History:
  - 2026-12-27 S-004: created for the update of the written guides.
