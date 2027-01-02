# Primordium Tools

Give Primordium 2.0, the owner's original tabletop RPG, a set of free web tools: a player sheet, a rules Codex, a GM tool, a world map and a first session walkthrough. They share one copy of the game's rules and data, so playing, running and building the world is fast, and the tools always match the owner's guides. This project is also where the owner works out the game's rules and lore: the single source of truth for Primordium.

## Context system

This project is facilitated with the **project-facilitator** skill. Use that skill for all context work in this project. The project's memory lives in `context/`, not in chat history.

**At the start of every session:**
1. Read `context/manifest.md` first. It lists the current version of every context file.
2. Read the current State file, then the Charter. Read the others as needed.
3. Give a short brief: where things stand, the next actions, blockers.

**Versioning: the highest version listed in the manifest is always the one that counts.**
- Never read or rely on a file version the manifest doesn't list, and never read `context/archive/` unless asked about history.
- Snapshot files (charter, state, plan, knowledge, modules) are never edited in place. Write the next version (`state_v1.md` → `state_v2.md`) and promote it with the skill's `context_tool.py`.
- Append files (decisions, questions, work-products, session-log) are only ever added to. Use permanent IDs (D-, Q-, A-, W-, S-) and never renumber.
- Context files point to the repository's sources (rules, data, map notes) rather than copying them; the sources win if they disagree.

**During work:**
- Log decisions in `context/decisions.md` as soon as they're made, with the reasoning.
- Log new questions and assumptions in `context/questions.md`.
- Register anything created in `context/work-products.md`.
- For game text or lore, read `context/modules/style-voice_v3.md` (or the version the manifest lists) first.
- If work drifts outside the charter's scope, say so and ask whether it's a detour or a charter change. The charter changes only with the owner's explicit approval.

**Saving context:** checkpoint at natural breaks and whenever the owner says "checkpoint", "save" or "wrap up": write a new State version, append to the session log, promote changed files, and run `context_tool.py check`. Leave the changes uncommitted in the owner's local folder; the owner commits them (D-046).

## Existing project instructions

One repository (`TheOstriche/primordium-tools`, published with GitHub Pages) holding five static web apps for **Primordium 2.0**, the owner's original tabletop RPG. Read `ARCHITECTURE.md` first: it maps every folder, shared file, saved-data key, and the reasons behind the layout.

- `sheet/`: the player character sheet (phone, installable, offline). Notes in `sheet/README.md`, brief in `sheet/CLAUDE.md`.
- `codex/`: the rules reference (phone, installable, offline). Brief in `codex/CLAUDE.md`.
- `gm/`: the GM tool (laptop): combat, encounters, and shops. Brief in `gm/CLAUDE.md`.
- `map/`: the world map (laptop): a detailed, zoomable map and the editor for building it out. Brief in `map/CLAUDE.md`.
- `intro/`: First Session (laptop): a walkthrough for new players, shown while they make characters on their phones. Players see it: no target numbers or GM-only lore. Notes in `intro/README.md`.
- `shared/`: everything more than one app uses, once: `core.js` (rule tables and helpers), `combat-rules.js` (how a fight works: initiative, damage, stacks, dying), the game data, `items-data.js` and `items.js` (items, prices, shops), `qr.js` (QR codes), `character-rules.js`, `tactics-deck.js`, `dice.js`, `fx.js` (impact effects), `theme.css` and `theme.js` (the look, light and dark), `elements.js` (building screens and toasts, GM tool and map), `offline.js` (service workers), and `map/` (the world map: `primordium-map.json`, its packaged copy `map-data.js`, `map-model.js`, the rules of that data, and `draw.js` and `terrain.js`, which draw it).
- `index.html`: the front page. `tools/serve.js`: local server (port 8080). `tools/test.js`: runs every test. `tools/old-sheet-redirect/`: replaces the old `Primordium-Player-Sheets` repository's contents.

## Rules for changes
- No build step. Plain scripts that set globals, loaded in order by each `index.html`; the GM tool must still open from a double-clicked `gm/index.html` (so no ES modules).
- One copy of everything: a rule table or list goes in `shared/core.js`, a combat rule in `shared/combat-rules.js`, game data in `shared/primordium-data.js` or `shared/npc-data.js`, items in `shared/items-data.js`, a component or color in `shared/theme.css`. Never copy them into an app.
- The apps never read a rule out of a sentence: what a text does to the numbers is stored beside it (`docs/data-formats.md`). After adding or rewording an ability, perk, trait or creature, run `node tools/format-data.js --read` and check the list it prints.
- Styling: the Codex is the house style. Use theme tokens (`var(--glow)`, `var(--r-rare)`, …), never fixed colors, and check light and dark.
- Phone apps: test at about 375–400px wide; nothing may scroll sideways except tables in their own scroll box.
- When anything a phone app loads changes (its own files or `shared/`), run `node tools/stamp-offline.js`: it raises the version in that app's `sw.js` and updates its fingerprint, so installed phones update. Keep each `sw.js` file list matching its `index.html`. `node tools/test.js` fails if either is forgotten.
- The world map is `shared/map/primordium-map.json`. `shared/map/map-data.js` is generated from it (by the map app's Save, or `node tools/build-map.js`): never edit it by hand, and run the build after replacing or hand-editing the JSON. Never invent names or lore for the map; they come from the owner.
- Storage keys must stay distinct (see `ARCHITECTURE.md`); never change the sheet's `primordium.characters.v1` format without an upgrade step in `sheet/js/store.js`.
- Game text and lore come from the owner: the four written guides (Google Docs; names in the knowledge file) and `context/decisions.md`. Propose, but don't invent or reword on your own; when a rule is unclear, ask. A rule change goes into the data, the apps and the matching guide.
- Lore lives in `lore/`, including lore only the GM may know: the owner chose to keep it in this public repository (D-043). Never copy GM-only lore into the player apps or player guides unless the owner asks.
- Run `node tools/test.js` after every change (it also checks that every script parses and every page loads real files).
- Outside input is never trusted: shop links (`PrimordiumItems.decodeShop`), scanned characters (`PrimordiumCharacter.readScan`), imported backups (`adopt()` in `sheet/js/store.js`, `shaped()` in `gm/js/store.js`), map files and pasted map changes (`PrimordiumMap.shaped()`). Validate at that boundary, escape with `esc()` in HTML strings, and keep the phone apps free of inline scripts and handlers (their security policy blocks them).
- The owner reviews, commits and pushes every change with GitHub Desktop (D-046). Claude writes changes into the owner's local copy of this repository and leaves them uncommitted: no commits, pushes, branches or pull requests. Before writing, check that the local copy matches the main branch on GitHub and has no uncommitted changes that would be overwritten; if it is behind, ask the owner to pull first. Git for Windows is at `C:\Program Files\Git\cmd\git.exe`.
