# Decision Log

## D-001: Adopted the project-facilitator context structure
- Date: 2026-12-08 · Session: S-001
- Status: active
- Decision: The project's memory moves into `context/`, kept with the project-facilitator skill. The charter (charter_v1.md) was drafted from the repository's docs and confirmed by the owner. Context files point to the repository's authoritative sources instead of copying rules or data.
- Why: The owner wants one place that both Claude Code and the claude.ai Project can read to pick up where work left off. Pointing instead of copying keeps the repository's "one copy of everything" rule.
- Alternatives considered: Copying rules and map notes into the knowledge base (rejected: two copies would drift apart).
- Resolves: none

## D-002: Static web apps with no build step and no ES modules
- Date: before 2026-10-08 (imported) · Session: S-001
- Status: active
- Decision: Every app is plain HTML, CSS and scripts that set globals, loaded in order by each `index.html`, published with GitHub Pages.
- Why: The owner edits and publishes with GitHub Desktop, with nothing to install or compile, and the GM tool and map must open from a double-clicked file, which rules out ES modules. (source: `ARCHITECTURE.md`, "Why it is built this way")
- Alternatives considered: none recorded.
- Resolves: none

## D-003: One copy of every rule, table and piece of data
- Date: before 2026-11-11 (imported) · Session: S-001
- Status: active
- Decision: Rule tables live in `shared/core.js`, game data in `shared/primordium-data.js` and `shared/npc-data.js`, items in `shared/items-data.js`, components and colors in `shared/theme.css`. Apps never copy them.
- Why: The rarity list once existed six times and the tactics table twice; now a number changes in one place and every app follows, and the tests check they agree. (source: `ARCHITECTURE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-004: The Codex's look is the house style for every app
- Date: before 2026-11-11 (imported) · Session: S-001
- Status: active
- Decision: Shared colors and components live in `shared/theme.css`; app UIs use theme tokens only and work in light and dark. Map artwork colors are the one exception and live in `PAL` in `map/js/draw.js`.
- Why: One look across the tools, and light mode works everywhere. (source: root `CLAUDE.md`, `ARCHITECTURE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-005: Game text and lore come only from the owner
- Date: before 2026-10-08 (imported) · Session: S-001
- Status: active
- Decision: Don't invent or reword rules; when a rule is unclear, ask. Never invent names or lore for the map. Rules and lore are settled in the Claude project and arrive as handoff answers.
- Why: The owner is the game's designer; the guides are the source of truth. (source: root `CLAUDE.md`, `map/CLAUDE.md`, `exports/handoff/README.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-006: The owner commits; Claude never does
- Date: before 2026-11-11 (imported) · Session: S-001
- Status: active
- Decision: The owner commits and pushes with GitHub Desktop. Claude leaves every change uncommitted, including context checkpoints.
- Why: The owner reviews each change in GitHub Desktop before it goes live. (source: root `CLAUDE.md`, owner's standing instruction)
- Alternatives considered: Committing at each context checkpoint, as the facilitator skill does by default (rejected for this project).
- Resolves: none

## D-007: GM combat screen principles
- Date: 2026-10-08 (imported) · Session: S-001
- Status: active
- Decision: Players run their own characters; the GM tool tracks only their HP (and downed/death clock), position, and what movement and initiative need. Enemy attacks are one flow (pick ability or roll tactics, pick target, roll, set defense, confirm). Prefer fewer, smaller controls.
- Why: Owner feedback after using the combat screen. (source: `gm/CLAUDE.md`)
- Alternatives considered: Tracking player stacks, conditions and attacks in the GM tool (rejected by the owner).
- Resolves: none

## D-008: The owner's GM rulings
- Date: 2026-10-08 and 2026-10-17 (imported) · Session: S-001
- Status: active
- Decision: The owner's rulings on diagonals, Boss turns, stack recovery, rounding, defeat at 0 HP, damage order, cooldowns, Boss budgets, race stat order, XP rounding, Boss Resolve and SE difficulty are recorded in `gm/docs/rules.md` under "GM rulings for the tool". That file is the record; it is not copied here.
- Why: Rulings the guides did not settle, decided by the owner for the GM tool.
- Alternatives considered: none recorded.
- Resolves: none

## D-009: The map is one data file; its detail is generated when drawing
- Date: 2026-11-12 (imported) · Session: S-001
- Status: active
- Decision: The world map is `shared/map/primordium-map.json`, with `map-data.js` generated from it. Stored data stays plain; trees, peaks, coast roughness, bridges, river mouths and fields are drawn from the data, seeded from each feature's id. Every change goes through `MapStore` and every outside input through `PrimordiumMap.shaped()`.
- Why: Changes show clearly in GitHub Desktop (one feature per line), the picture never shifts, and outside data can't break the app. (source: `ARCHITECTURE.md`, `map/CLAUDE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-010: 1 map unit is 1 mile
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: The map's scale is 1 unit = 1 mile. The mainland is about 1,170 miles wide and 820 tall.
- Why: The owner's decision. (source: `map/docs/map-notes.md`, open world decision 10)
- Alternatives considered: none recorded.
- Resolves: none

## D-011: Borders follow one rule
- Date: 2026-11-12 · Session: S-001
- Status: active
- Decision: A border is a closed loop, or each end reaches the sea or another border, so every territory is outlined by borders and coast. A closed border `scar-line` runs just outside the Scar.
- Why: The owner asked for consistent borders. (source: `map/docs/map-notes.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-012: Lyra's Well is a large spring with one outlet
- Date: 2026-11-12 · Session: S-001
- Status: active
- Decision: Lyra's Well is a spring-fed lake (about 29 by 16 miles) with one feeder from Vira's Belt (`glacier-run`) and one outlet west to the sea (`well-west`), with an uneven shore. Which river leaves the Well was the app side's choice and is easy to change.
- Why: The owner said Lyra's Well is a large spring, and the old river layout wasn't realistic. Why the spring is there is still open (Q-008). (source: `map/docs/map-notes.md`, open world decision 1)
- Alternatives considered: The original layout with four rivers leaving the Well (replaced).
- Resolves: none

## D-013: A river runs into the Ashlands through a volcano gap
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: The Ashlands ring (`ash-ring`) is open on its north side, and `ash-run` flows through the gap into the crater lake. No river crosses Kato's Peaks.
- Why: The owner's wish. Where the crater's water goes is still open (Q-009). (source: `map/docs/map-notes.md`, open world decision 2)
- Alternatives considered: none recorded.
- Resolves: none

## D-014: Drune has sandy beaches over dry scrub
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: Drune is not all sand. `drune-sands` shows only within 22 miles of the sea (`shore: 22`), over `drune-scrub`. Scrub as the inland ground was the app side's choice.
- Why: The owner's decision. (source: `map/docs/map-notes.md`)
- Alternatives considered: All sand (the original; rejected by the owner).
- Resolves: none

## D-015: Roads follow fixed rules in tools/route-roads.js
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: Roads are laid over the ground by rule (round water and ranges, away from the Scar, few river crossings), merge where they head the same way, draw shared stretches once, and keep well away from or join a road within about 15 miles. Paths are offshoots joining the nearest road or path. A minor road exists only where it gives a real shortcut. Running the tool twice gives the same map; `--prune` (which deletes roads) runs only when the owner asks.
- Why: The owner asked for realistic pathways, then for no minor roads running alongside major ones. Minor roads should be path-of-least-resistance shortcuts. (source: `map/docs/map-notes.md`, `tools/route-roads.js`)
- Alternatives considered: Hand-bent roads (replaced by rule-laid ones).
- Resolves: none

## D-016: Villages and side paths populate the map
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: A `village` settlement type, shown only from detail level lod2, and a `paths` list for side tracks were added; 170 unnamed villages were placed by rule, thick along rivers and roads, rare in the wastes.
- Why: The owner wanted the world to feel more alive. Their places are first guesses (A-004). (source: `map/docs/map-notes.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-017: New characters are made through a guided creation, with three ways to begin
- Date: 2026-12-26 · Session: S-002
- Status: active
- Decision: The sheet's Create a character offers three routes: answer questions (9 questions, then three suggested characters), choose for yourself (the same steps, without suggestions), or a blank sheet. Both guided routes share the same steps: race, background traits, skills, wealth and gear, last look. The questionnaire only fills in suggestions; every choice can still be changed.
- Why: The owner asked for a guided, mobile-friendly experience with a Morrowind-style questionnaire beside free browsing. One set of steps means one guide to maintain and no one is locked into a quiz result. The routes and their shape were Claude's proposal, built at the owner's request to get working; the owner has not reviewed the result yet.
- Alternatives considered: A quiz that creates the character outright (rejected: players would not learn why, or could not adjust); separate flows for each route (rejected: two guides to keep in step).
- Resolves: none

## D-018: Guide text both phone apps show moved to shared/guide-data.js
- Date: 2026-12-26 · Session: S-002
- Status: active
- Decision: Rules sections, race lore, skill summaries, the traits intro, and starting wealth moved word for word from `codex/codex-data.js` to `shared/guide-data.js`. The Codex keeps its other tables and the creature family notes.
- Why: The guided creation explains choices in the guides' own words, and D-003 allows one copy only.
- Alternatives considered: The sheet loading the Codex's file (rejected: one app depending on another's folder).
- Resolves: none
