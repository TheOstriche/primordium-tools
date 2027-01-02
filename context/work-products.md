# Work Products

## W-001: Character sheet
- Type: build (phone web app)
- Location: `sheet/`; live at https://theostriche.github.io/primordium-tools/sheet/
- Current version: commit 799da79 (2026-12-27)
- Status: done (maintained)
- Notes: Players' character sheet: HP, stats, effects, gear, skills, dice, the tactical deck, and buying from GM shop links. Installable, offline.
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-26 S-002: guided character creation added (questions, suggested characters, step-by-step choices); offline version primordium-v21.
  - 2026-12-26 S-003: reworked after the owner's review: introduction, skills and background together, trait limits, wealth and equipment apart; Damage bonus and magic focuses added; offline version primordium-v31.
  - 2026-12-27 S-004: skills and background open straight from race; dice and cards fold; way back to the front page.
  - 2026-12-28 S-005: version brought up to date; no change to the app.
  - 2027-01-01 S-013: three tabs (Gameplay, Sheet, Abilities), switches for dice and cards, separate notes (D-070); offline version primordium-v41.
  - 2027-01-01 S-014: shows a character as a QR code for the GM tool (D-071); offline version primordium-v42.

## W-002: Codex
- Type: build (phone web app)
- Location: `codex/`; live at https://theostriche.github.io/primordium-tools/codex/
- Current version: commit 799da79 (2026-12-27)
- Status: done (maintained)
- Notes: Rules reference: search, skills, bestiary, rules and tables, dice tray, deck simulator. Installable, offline. Its look is the house style.
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-28 S-005: version brought up to date; no change to the app.

## W-003: GM tool
- Type: build (laptop web app)
- Location: `gm/`; live at https://theostriche.github.io/primordium-tools/gm/
- Current version: commit 799da79 (2026-12-27)
- Status: done (maintained)
- Notes: Encounters, grid map, initiative, enemy turns, HP, stacks, XP, allies, NPC types, sheet import, shops with QR links, undo.
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-28 S-005: version brought up to date; no change to the app.
  - 2027-01-01 S-014: scans characters with the laptop's camera (D-071), using jsQR 1.4.0 (Apache License 2.0).

## W-004: World map app
- Type: build (laptop web app)
- Location: `map/`; live at https://theostriche.github.io/primordium-tools/map/
- Current version: commit 799da79 (2026-12-27)
- Status: done (maintained)
- Notes: Zoomable, painted world map with an editor, undo, saving into the project folder, PNG and SVG export, and handoff copy/apply.
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-28 S-005: version brought up to date; no change to the app.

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

## W-007: Data format reference (handoff exports)
- Type: document (generated)
- Location: `docs/data-formats.md`
- Current version: 2027-01-01
- Status: in use (update it when a format changes)
- Notes: One Markdown file per kind of data (creatures, skills, races and traits, rule tables, rules text, items, map, GM rules and scaling). Documents every data format; no longer uploaded anywhere (D-039).
- History:
  - 2026-12-08 S-001: registered at import.
  - 2026-12-28 S-005: kept as the format reference after D-039.
  - 2027-01-01 S-016: the exporter is retired (D-075); the formats are written down in `docs/data-formats.md`, without copies of the contents.

## W-008: claude.ai Project instructions
- Type: document
- Location: `context/archive/claude-ai-instructions.md`
- Current version: v1 (2026-12-08)
- Status: abandoned (D-039)
- Notes: Paste-ready project instructions so the claude.ai Project reads this context system.
- History:
  - 2026-12-08 S-001: created at import.
  - 2026-12-28 S-005: retired; rules and lore are worked out in this project.

## W-009: List of changes for the written guides
- Type: document
- Location: `docs/guide-changes.md`
- Current version: 2026-12-27
- Status: done (everything in it is in the guides)
- Notes: Every game text that differs from the guides as of 2026-11-13, old beside new, in the order of the Game Guide, Skill Guide, NPC Guide and Game Master's Guide.
- History:
  - 2026-12-26 S-003: created from the data itself.
  - 2026-12-27 S-004: completed to 139 changes (two creatures, the Avichai point, shop stock and other GM notes were missing); `docs/guide-update-brief.md` added.
  - 2026-12-28 S-005: checked against the four guides.

## W-010: Handoff package for the claude.ai Project
- Type: tool and generated folder
- Location: removed; last in commit 799da79 as `tools/pack-claude-project.js`
- Current version: 2026-12-27
- Status: abandoned (D-039)
- Notes: The files to upload, the Project instructions to paste, a first message, and steps for the owner.
- History:
  - 2026-12-27 S-004: created for the update of the written guides.
  - 2026-12-28 S-005: retired with W-008.

## W-011: The four written guides
- Type: document (Google Docs)
- Location: the owner's Google Drive: `Primordium_Game_Guide_2_0`, `Primordium_Skill_Guide_2_0`, `Primordium_NPC_Guide_2_0 (with 68 expansion creatures)`, `Primordium_GM_Guide_2_0`
- Current version: 2.0, as edited on 2026-12-28
- Status: done (maintained)
- Notes: The full rules as players and the GM read them. A second NPC Guide with 97 creatures is out of date (D-041).
- History:
  - 2026-12-28 S-005: registered. Checked against the apps' data: every listed change is in, and all 165 creatures agree on level, role, tactics, HP, armor, XP, size and ability texts.

## W-012: Lore files
- Type: document
- Location: `lore/`
- Current version: 1 (2026-12-28)
- Status: done (maintained)
- Notes: The owner's lore from Google Docs, in their words.
- History:
  - 2026-12-28 S-005: created from four documents (D-044).

## W-013: Night review
- Type: document
- Location: `docs/night-review-2026-12-27.md`
- Current version: 2026-12-27, status table of 2026-12-30
- Status: in progress (the owner is working through it)
- Notes: Claude's review of the game and tools, with the status of each item at the top.
- History:
  - 2026-12-28 S-005: added to the repository; it was only on the owner's computer.
  - 2026-12-30 S-007: status table updated (B1, B6, B7 and D8 settled).
  - 2026-12-30 S-008: status table updated (D2 to D15, M8 and the stack names settled).

## W-014: First Session
- Type: app
- Location: `intro/`
- Current version: 2026-12-31
- Status: in use
- Notes: The walkthrough for new players (D-066). Notes in `intro/README.md`; checked by `tools/test-intro.js`.
- History:
  - 2026-12-30 S-009: created.
  - 2026-12-31 S-011: conclusion and exit buttons (D-068).

## W-015: Ready-made battle maps
- Type: game aid
- Location: `gm/js/maps.js`, `gm/js/map-art.js`
- Current version: 2026-12-31
- Status: in use
- Notes: 69 maps for the GM tool, painted by code (D-069). Checked by `gm/tools/test-maps.js`. Their names only describe the picture; none is a place in the world.
- History:
  - 2026-12-31 S-012: created.
