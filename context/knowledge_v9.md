# Knowledge Base
Version: 9 · Updated: 2027-01-01 · Session: S-019

This file points to the authoritative sources rather than copying them. The repository's rule is one copy of everything: when this file and a source disagree, the source wins, and this file should be corrected.

## Where the truth lives
| What | Authoritative source |
|---|---|
| How the repository fits together (every folder, shared file, saved-data key, and why) | `ARCHITECTURE.md` |
| Standing rules for changes | `CLAUDE.md` (root) and each app's `CLAUDE.md` |
| Skills, races, background traits | `shared/primordium-data.js` |
| Creatures (165 in 38 families) | `shared/npc-data.js` |
| Rule tables (rarities, D20 tactics table, cooldowns, roles and XP, movement) | `shared/core.js` |
| How a fight works: initiative, damage, dodging, stacks and recovery, dying | `shared/combat-rules.js` |
| Items, prices, Condition, consumables, shop stock | `shared/items-data.js`, `shared/items.js` |
| What a character's skills grant; stats, max HP, armor | `shared/character-rules.js` |
| The tactical deck | `shared/tactics-deck.js` |
| Guide text: rules sections, race lore, skill summaries, trait sections, starting wealth and equipment | `shared/guide-data.js` |
| Damage: the rule in words | `shared/guide-data.js` (Damage) for players, `gm/docs/rules.md` (Damage) for the GM |
| Damage: the numbers and which abilities use the bonus | `RARITY_BONUS`, `abilityBonus()`, `usesBonus()`, `bonusNote()` in `shared/core.js`; a character's own bonus: `damageBonus()` in `shared/character-rules.js` |
| Suggested target numbers (GM only) | `gm/docs/rules.md` |
| What changed in the written guides after 2026-11-13 | `docs/guide-changes.md` (all of it was in the guides on 2026-12-28) |
| Codex-only tables and creature family notes | `codex/codex-data.js` |
| The questions new players answer, and what each answer suggests | `sheet/creation-data.js` (rules in `sheet/js/creation.js`) |
| GM combat rules and the owner's GM rulings | `gm/docs/rules.md` ("GM rulings for the tool") |
| Scaling workbook, encounter difficulty formula | `gm/docs/scaling.md` (section 8 supersedes the difficulty note in rules.md), `gm/data/scaling.json` |
| The world map | `shared/map/primordium-map.json` (`map-data.js` is generated from it) |
| The rules of the map data and its checks | `shared/map/map-model.js` |
| The road rules (in words and numbers) | header and `RULES` in `tools/route-roads.js` |
| The owner's map notes, names, and open world decisions | `map/docs/map-notes.md` |
| The written guides | Google Docs in the owner's Drive: `Primordium_Game_Guide_2_0`, `Primordium_Skill_Guide_2_0`, `Primordium_NPC_Guide_2_0 (with 68 expansion creatures)` (D-041), `Primordium_GM_Guide_2_0` |
| Creature levels: how one is worked out | `gm/docs/scaling.md` section 10, `powerLevel` in `gm/js/rules.js` |
| Lore | `lore/` (gods, lands, half-races, the creation poem; start with its README). Races: `raceLore` in `shared/guide-data.js`, in full in the Game Guide. Creature families: `creatureFamilies` in `codex/codex-data.js` |
| The night review and the status of each item | `docs/night-review-2026-12-27.md` |
| How game text is written | the style-voice module in `context/modules/` (version in the manifest) |
| Every data format | `docs/data-formats.md` |

## Glossary
Short working definitions summarized from the docs (imported, unconfirmed). The guides are authoritative for every game term.

- **Primordium 2.0**: the owner's original tabletop RPG. Its guides are Game Guide 2.0, Skill Guide 2.0, NPC Guide 2.0 and Game Master's Guide 2.0.
- **Phase**: one round of combat.
- **Tactics**: a stat and skill that sets the tactical deck and, for NPCs, the D20 tactics table roll that picks an ability.
- **Standard / Quick / Defensive**: kinds of ability. An enemy ability is Standard unless the data marks it (D-074).
- **Rarity**: an ability or card tier (Common up to Mythic); the drop-a-rarity rule applies when an ability is on cooldown.
- **Roles**: Minion, Standard, Elite, Boss. They set XP multipliers and HP and damage budgets; Bosses take two turns per phase.
- **Stacks**: building effects (for example frozen) that deal damage at the end of a phase and are recovered with D4 rolls.
- **Damage bonus**: damage stat + weapon or magic focus tier + path tier in the skill + bonuses that always apply. Multiplied by the ability's rarity, then handed out among its strikes by the player (D-026, D-027).
- **Temporary Damage bonus**: one with a condition or a time limit. Added once per attack, never multiplied.
- **Magic focus**: any held item magic flows through; its tier counts toward magic (D-028).
- **Previous job**: a background trait that starts one skill at Base Tier 1 (D-019).
- **SE (Standard Encounter)**: the XP of one Standard enemy built for the party's level. Measures XP and rewards only; fights are judged by total enemy levels (D-037).
- **Creature level**: a creature's power (HP, armor and damage together), 1 to 26, the same scale for every role. Levels add up in a fight, and a trapped soul gives one shard per level (D-037).
- **Party level (of a creature)**: the party level it was built for; sets its budget and XP.
- **Stack limit**: level + 3, for players and creatures (D-037).
- **1M**: one meter, one grid square in the GM tool.
- **Marks**: the game's money.
- **Stored rules**: what a text does to the numbers, kept beside it in the data (`rules`, `combatRules`, `type`). The apps use these, never the wording (D-073).
- **"The Claude project"** in the map notes, the map app and older entries: once the separate claude.ai Project, now this project (D-039).
- **Map unit**: 1 mile (see D-010).
- **lod0–lod3**: the map's detail levels, set by zoom.
- **First guess**: a map feature placed by rule or script that the owner has not confirmed (villages, paths, streams, small lakes, hills placements).

## Core facts and rules

### The apps
- `sheet/`: players' character sheet. Phone, installable, offline. Saves under localStorage `primordium.characters.v1`, which is also the backup format the GM tool imports. An unfinished character is kept apart, under `primordium.draft.v1`.
- `codex/`: rules reference. Phone, installable, offline. Its look is the house style for every app.
- `gm/`: GM tool for combat, encounters and shops. Laptop, opens from a double-clicked file, saves in IndexedDB.
- `map/`: world map viewer and editor. Laptop for editing, phone for looking. Opens in looking mode; editing is a separate mode.
- `intro/`: First Session, a walkthrough for new players. Laptop, opens from a double-clicked file, saves nothing.
- Live at `https://theostriche.github.io/primordium-tools/` (`/sheet/`, `/codex/`, `/gm/`, `/map/`, `/intro/`).

### The world (names from the owner's map; spell exactly)
Aurau Imperian, Trinimar, The Dwarven Plains, The Frostlands, Etriun, Isles of Drune, Southern Dunes, Scar of Primordium, The Obsidian Coast, Cracked Mesa, Vira's Belt, Kato's Peaks, Vidriun Forest, Lyra's Well, Ashlands. (source: `map/docs/map-notes.md`)

- The mainland is about 1,170 miles wide and 820 tall at 1 mile per map unit.
- The map currently holds 22 coast outlines, 21 terrain areas, 6 ranges, 51 rivers, 28 lakes, 11 borders, 236 settlements (170 of them villages), 69 roads, 122 paths and 15 labels.
- Settlements are unnamed until the owner names them.

### Map data rules (source: `map/CLAUDE.md`, `shared/map/map-model.js`)
- Stored data stays plain; detail (trees, peaks, coast roughness, bridges, river mouths, fields, ships) is generated when drawing, seeded from each feature's id.
- Rivers run downhill by hand: one outlet per lake, no splits, none crosses a range. The checks catch only "ends in water" and "stays out of the sea".
- Borders are closed loops, or each end reaches the sea or another border.
- A settlement counts as on land, and a river as reaching water, within 5 map units of the shore (`NEAR`).
- A terrain area with `shore: N` shows only within N units of the sea.

## Research findings
- None yet.

## Technical notes
- **Commands** (from the repository root): `node tools/test.js` (every test; run after every change), `node tools/stamp-offline.js` (after changing anything a phone app loads), `node tools/build-map.js` (after editing the map JSON), `node tools/route-roads.js` (re-lay roads and paths; `--prune` only when the owner asks), `node tools/format-data.js --read` (after adding or rewording an ability, perk, trait or creature), `node tools/serve.js` (local server, http://localhost:8080), `node gm/tools/build-data.js` (after changing the GM docs or scaling JSON).
- **Load order** matters: each app's `index.html` loads the theme, the shared scripts, then the app's own scripts in a fixed order (listed in each app's CLAUDE.md).
- **Outside input** is validated at one gate each: `PrimordiumItems.decodeShop` (shop links), `adopt()` in `sheet/js/store.js`, `shaped()` in `gm/js/store.js`, `PrimordiumMap.shaped()` (map files and pasted changes).
- **Colors**: app UI uses theme tokens from `shared/theme.css` only; map artwork colors live in `PAL` in `shared/map/draw.js`.
- **Checking the guides**: export the Skill Guide or NPC Guide as Markdown and run `python codex/tools/parse_guides.py check-skills` or `check-npcs` on the file.
- **On the owner's computer**: Git for Windows is at `C:\Program Files\Git\cmd\git.exe`. GitHub runs the tests on every push (`.github/workflows/test.yml`).
- **Shell quirk (Claude Code on the owner's computer)**: Bash heredocs fail when the content has apostrophes; write scripts to a file and run them instead.
