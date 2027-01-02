# Session Log

## S-001 · 2026-12-08 · Import
- Summary: Brought the existing project into the project-facilitator context system. Sources imported: root `CLAUDE.md`, `README.md`, `ARCHITECTURE.md`; each app's `CLAUDE.md` and `README.md`; `map/docs/map-notes.md`; `gm/docs/rules.md`; `exports/handoff/README.md`; git history to commit 345fd22; and the map work of the preceding Claude Code session (rivers, roads, villages, small water, road rules, code review). The owner confirmed the charter.
- Decisions: D-001 to D-016 added (D-002 to D-016 imported from the docs).
- Questions: Q-001 to Q-013 and A-001 to A-006 added.
- Files changed: created charter v1, state v1, plan v1, knowledge v1, decisions.md, questions.md, work-products.md, session-log.md, manifest.md, claude-ai-instructions.md; facilitator section added to the top of root `CLAUDE.md`.

## S-002 · 2026-12-26 · Guided character creation
- Summary: Confirmed that this computer, GitHub, and the live site held the same code. Then built guided character creation in the sheet: three ways to begin, a 9-question questionnaire with three suggested characters, and steps for race, traits, skills, wealth and gear, with a saved draft. Moved shared guide text to `shared/guide-data.js`. Skill points now count traits that start a skill.
- Decisions: D-017, D-018 added.
- Questions: Q-014, Q-015, A-007, A-008, A-009 added.
- Files changed: `sheet/` (new `creation-data.js`, `js/creation.js`, `js/creator.js`), `shared/guide-data.js` (new), `shared/character-rules.js`, `codex/codex-data.js`, `codex/js/data.js`, `tools/` (new `test-creation.js`), docs; context: state v2, plan v2, knowledge v2, decisions, questions, work-products, session-log.

## S-003 · 2026-12-26 · Guided creation, first review
- Summary: Applied the owner's review of the guided creation: a player-side introduction, skills and background in either order with overspending allowed until Next, one trait per group, previous jobs at cost 2, the +3 traits removed, and wealth and equipment as separate rolls. The Codex and GM tool show the new trait groups. A cost rebalance was proposed. Second round: applied the owner's rulings on costs, removed four traits, limited traits to 6, kept the Avichai point apart from the player's own, and moved target numbers out of the Codex and the sheet into the GM's rules. Then the damage system: brainstormed, computed against every ability, and replaced the modifier per die with one Damage bonus; added magic focuses; changed nineteen abilities, brought every text to one wording, and wrote `docs/guide-changes.md`.
- Decisions: D-019 to D-031 added.
- Questions: Q-014, Q-015, Q-016, Q-018, Q-019 resolved, A-007, A-008 confirmed; Q-017, Q-021, Q-022 and Q-023 resolved; Q-020, A-010 and A-011 open.
- Files changed: `sheet/`, `shared/primordium-data.js`, `shared/guide-data.js`, `shared/character-rules.js`, `codex/js/`, `gm/js/reference.js`, `tools/`, docs; context: state v3 to v7, plan v3, knowledge v3, decisions, questions, work-products, session-log.

## S-004 · 2026-12-27 · Small changes after the review
- Summary: Removed the "where to begin" screen from the guided creation, put a way back to the front page in every tool's ⋯ menu, and made the sheet's dice and cards fold away. Then prepared the handoff for updating the written guides: a completed change list, a brief, and a packaging tool. The Avichai's special attribute now states D-024 in full.
- Decisions: D-032, D-033 added.
- Questions: A-009 confirmed for now.
- Files changed: `shared/tools-menu.js` (new), `shared/theme.css`, `sheet/`, `codex/index.html`, `codex/style.css`, `gm/index.html`, `gm/css/style.css`, `map/index.html`, `map/js/app.js`, tests and docs; `docs/guide-update-brief.md` and `tools/pack-claude-project.js` (new); context: state v8 and v9, plan v4, decisions, questions, work-products, session-log.

### S-004, continued · 2026-12-27 · Night review and creature levels
- Summary: A read-only review of the whole game and tools, then the owner's rulings on it. Applied: Gravity Shift, falling and phase length; soul vessels and kept Soul Shards; creature levels as power on a condensed scale, with nineteen new ability limits, a stack limit of level + 3, one shard per level, and encounters judged by total enemy levels. The GM tool's builder works out a level, and upgrades NPC types saved before.
- Decisions: D-034 to D-037 added.
- Questions: Q-024 added (one part open), Q-025 added and resolved.
- Files changed: `shared/` (npc-data, primordium-data, guide-data, items-data, items, core), `gm/` (rules, encounter, creatures, reference, store, combat-engine, scaling, docs, tests), `sheet/js/`, `codex/js/views.js`, `tools/`, `docs/guide-changes.md`, `docs/guide-update-brief.md`; context: state v10, decisions, questions, session-log.

## S-005 · 2026-12-28 · Move to the web project
- Summary: The owner moved the project into Claude Code on the web and handed over the context files and data exports. Checked them against the repository (identical to commit 799da79; tests pass) and against the owner's four written guides in Google Drive, which another session finished updating the same day. Then set the context up for one project that holds the apps, the rules and the lore. The lore documents and the night review were added. Guide text the apps lacked went into its own pull request (2). No rule or guide was changed.
- Decisions: D-038 to D-045 added (pull requests; rules and lore worked out here; soul vessel 100 marks; the 165-creature NPC Guide; style-voice module; GM-only lore in the repository; lore from Drive; Mocking Strikes and Dread Presence unchanged). D-006 superseded.
- Questions: Q-026 to Q-034 and A-012 added; Q-026 to Q-031 and Q-033 resolved, A-012 confirmed.
- Files changed: `CLAUDE.md`, `ARCHITECTURE.md`, `map/CLAUDE.md`, `tools/pack-claude-project.js` (removed); `lore/` (new), `docs/night-review-2026-12-27.md` (new); context: charter v2 to v4, plan v5 to v8, knowledge v4 and v5, state v11 to v13, modules/style-voice v1 (new) and v2, decisions, questions, work-products, session-log, manifest; `claude-ai-instructions.md` archived.

## S-006 · 2026-12-28 · Back to GitHub Desktop
- Summary: The owner went back to reviewing, committing and pushing changes with GitHub Desktop instead of merging pull requests. The instructions and context files now say so. The two replaced entries in the decision log (D-006, D-038) were shortened, with the full log kept in the archive. No app, rule or lore was changed.
- Decisions: D-046 added; D-038 superseded.
- Questions: none added; Q-026's status now points to D-046.
- Files changed: `CLAUDE.md`, `README.md`; context: charter v5, plan v9, state v14, decisions (compacted), `archive/decisions_through_D-046.md` (new), questions, session-log, manifest.

## S-007 · 2026-12-30 · First rulings of the one-by-one review
- Summary: Applied the owner's rulings on B1, B6, B7, A-010 and D8. Path tiers open at character levels 5, 8, 11 and 14; the rarity multiplier uses the printed rarity; anyone can use a weapon's Tier 0 basic attack or an unarmed strike. The rules text, the sheet, the Codex and the GM tool's reference follow. Worked out what the path tier levels mean for the encounter table and creature levels (Q-024); neither was changed.
- Decisions: D-047 to D-051 added.
- Questions: A-010 confirmed; A-013 added; Q-024 updated.
- Files changed: `shared/core.js`, `shared/character-rules.js`, `shared/guide-data.js`, `sheet/`, `codex/js/views.js`, `codex/sw.js`, `gm/docs/rules.md`, `gm/data/docs-data.js`, `gm/js/reference.js`, `tools/` (tests, export), `ARCHITECTURE.md`, `docs/guide-changes.md`, `docs/night-review-2026-12-27.md`; context: state v15, decisions, questions, work-products, session-log, manifest.

## S-008 · 2026-12-30 · The missing definitions
- Summary: Applied the owner's rulings on every missing definition in the night review (D2 to D15), M8 and the stack names. The rules text, ability wording, GM rules and guide list follow. The sheet gained an off hand, Stabilized and Potion used, and Held and Stunned. The GM tool tracks the Condition of worn armor and brings downed characters back only by a potion, Deep Healing or a perk. The owner also confirmed the encounter table, the creature levels and A-013.
- Decisions: D-052 to D-065 added.
- Questions: A-014 and Q-035 to Q-037 added; Q-024 resolved; A-013 confirmed.
- Files changed: `shared/` (core, character-rules, guide-data, primordium-data, npc-data), `sheet/`, `codex/sw.js`, `codex/tests/fixtures/skill_sample.md`, `gm/` (combat engine and view, creatures, reference, rules, docs data, tests), `tools/` (tests, export), `docs/guide-changes.md`, `docs/night-review-2026-12-27.md`; context: state v16, decisions, questions, work-products, session-log, manifest.

## S-009 · 2026-12-30 · First Session
- Summary: Built a walkthrough for new players, shown on the GM's laptop while they make characters on their phones: 27 screens with live examples, three pauses for the phones, a practice fight against a Wolf, and three optional extras. No rule, lore or phone app changed.
- Decisions: D-066 added.
- Questions: A-015, Q-038 and Q-039 added.
- Files changed: `intro/` (new), `tools/test-intro.js` (new), `tools/test.js`, `tools/test-project.js`, `index.html`, `README.md`, `ARCHITECTURE.md`, `CLAUDE.md`; context: state v17, decisions, questions, work-products, session-log, manifest.

## S-010 · 2026-12-30 · Answers on First Session
- Summary: Added the owner's ruling on when a dodge or block is declared to the rules text, the GM rules, the guide list and First Session. The poem screen leaves out the unfinished sentence until the continent has a name.
- Decisions: D-067 added.
- Questions: Q-039 reworded (the continent's name is still open); one point of A-015 confirmed.
- Files changed: `shared/guide-data.js`, `sheet/sw.js`, `codex/sw.js`, `gm/docs/rules.md`, `gm/data/docs-data.js`, `intro/`, `docs/guide-changes.md`; context: state v18, decisions, questions, session-log, manifest.

## S-011 · 2026-12-31 · A conclusion for First Session
- Summary: First Session now ends with a conclusion and an Exit button before the extras, and a closing screen with Exit after them. It is in the charter as the fifth app.
- Decisions: D-068 added.
- Questions: Q-038 resolved.
- Files changed: `intro/`, `tools/test-intro.js`, `CLAUDE.md`; context: charter v6, state v19, decisions, questions, work-products, session-log, manifest.

## S-012 · 2026-12-31 · Ready-made battle maps
- Summary: The GM tool gained 69 ready-made battle maps, a picker for them, and a standard size of 30 × 20 squares. Tokens line up on open squares, and Undo takes back a change of map. No rule, lore or phone app changed.
- Decisions: D-069 added.
- Questions: none.
- Files changed: `gm/` (maps, map art, grid, combat view, store comment, style, page, README, brief, tests), `tools/test.js`, `ARCHITECTURE.md`; context: state v20, decisions, work-products, session-log, manifest.

## S-013 · 2027-01-01 · The sheet after the playtest
- Summary: Reworked the character sheet after the owner's playtest: three tabs, with everything used in a session on Gameplay, skills and the race's description on Sheet, and a way to the Codex from Abilities. Notes became a list. Characters saved by the live version were opened in the new one: only the notes change form, and nothing is lost. No rule or lore changed.
- Decisions: D-070 added.
- Questions: none.
- Files changed: `sheet/`, `tools/test-sheet.js` (new), `tools/test.js`, `tools/export-handoffs.js`, `ARCHITECTURE.md`; context: state v21, decisions, work-products, session-log, manifest.

## S-014 · 2027-01-01 · Scanning characters into the GM tool
- Summary: The character sheet shows a character as a QR code, and the GM tool reads it with the laptop's camera to add or update the player. The file import now uses the same code, so both give the same numbers. No rule or lore changed.
- Decisions: D-071 added.
- Questions: A-016 added.
- Files changed: `shared/character-rules.js`, `shared/qr.js`, `shared/theme.css`, `sheet/`, `gm/` (scanner and jsQR new), `codex/sw.js`, `tools/test-scan.js` (new), `tools/test.js`, `ARCHITECTURE.md`, `CLAUDE.md`; context: state v22, decisions, questions, work-products, session-log, manifest.

## S-015 · 2027-01-01 · Structure review, steps 1 and 2
- Summary: Reviewed the structure of the whole project and did the first two steps the owner picked: damaged characters no longer lock the sheet, the perks used by the Damage bonus are guarded by a test, and the skills file has one entry to a line (the contents are identical). No rule, lore or wording changed. S-014 is on GitHub.
- Decisions: D-072 added.
- Questions: Q-040 and Q-041 added.
- Files changed: `sheet/` (store, app, views, sw, brief), `shared/primordium-data.js` (layout only), `shared/tactics-deck.js`, `codex/sw.js`, `tools/` (format-data new; data-links, export-handoffs, tests), `ARCHITECTURE.md`; context: state v23, decisions, questions, session-log, manifest.

## S-016 · 2027-01-01 · Structure review, step 3
- Summary: The apps now use rules stored beside each text instead of reading the text, with a test that compares the two. Every number was the same before and after, except what the owner ruled: the GM tool no longer rolls six creatures' Quick actions as their main action. The handoff exporter is retired. No game text changed. S-015 is on GitHub.
- Decisions: D-073 to D-075 added.
- Questions: Q-040 and Q-041 resolved.
- Files changed: `shared/` (core, character-rules, primordium-data, npc-data, a comment in map-model), `gm/` (skills, combat engine and view, creatures, rules, docs data, tests, brief), `codex/` (data, ui, sw), `sheet/sw.js`, `tools/` (read-rules new; format-data, data-links, build-map comment, tests; export-handoffs removed), `docs/data-formats.md` (new), `map/` (notes, README, brief), `README.md`, `ARCHITECTURE.md`, `CLAUDE.md`, `package.json`; context: charter v7, state v24, knowledge v6, style-voice v3, decisions, questions, work-products, session-log, manifest.

## S-017 · 2027-01-01 · Structure review, step 4
- Summary: The combat rules moved into one shared file that the GM tool, the sheet and First Session use. No rule, number or game text changed. S-016 is on GitHub.
- Decisions: D-076 added.
- Questions: none.
- Files changed: `shared/` (combat-rules new; core), `gm/` (combat engine, rules, reference, page, brief), `sheet/` (rules, app, sheets, views, ui, page, sw, README), `intro/` (rules, combat screens, ui, page, README), `codex/` (app, sw), `tools/` (test-combat-rules new; test, test-core, test-intro), `README.md`, `ARCHITECTURE.md`, `CLAUDE.md`; context: state v25, knowledge v7, decisions, session-log, manifest.

## S-018 · 2027-01-01 · Structure review, step 5
- Summary: Repeated screen code is now shared, the GM tool's Combat tab is split into six files, and its two creature searches and layouts are one. No rule, number or game text changed. S-017 is on GitHub.
- Decisions: D-077 added.
- Questions: none.
- Files changed: `shared/` (elements new; map/draw and map/terrain moved from `map/js/`; character-rules), `gm/` (combat-view split into combat-state, -map, -turns, -attack, -token and -view; creature-parts new; encounter, reference, scanner, ui, style, page, brief), `map/` (ui, page, brief), `intro/` (rules, page, README), `sheet/` (data, creation data, creation, rules, sheets, sw), `tools/` (test-creation, test-deck), `ARCHITECTURE.md`, `CLAUDE.md`; context: state v26, knowledge v8, decisions, session-log, manifest.

## S-019 · 2027-01-01 · Structure review, step 6
- Summary: Corrected out-of-date notes, made the test run about twice as fast, and cleared out superseded context files. The structure review is finished. S-018 is on GitHub.
- Decisions: D-078 added.
- Questions: none.
- Files changed: `tools/test.js`, `README.md`, `ARCHITECTURE.md`, `package.json`, `index.html` (a comment), `gm/CLAUDE.md`, `codex/` (README, brief, sw), `sheet/` (README, sw), `map/` (README, one label, comments), `shared/` (comments in theme.css, theme.js, items.js); context: state v27, knowledge v9, plan v10, decisions, session-log, manifest.
