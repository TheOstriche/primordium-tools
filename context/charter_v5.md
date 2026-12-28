# Charter: Primordium Tools
Version: 5 · Updated: 2026-12-28 · Session: S-006

## Goal
Give Primordium 2.0, the owner's original tabletop RPG, a set of free web tools: a player sheet, a rules Codex, a GM tool and a world map. They share one copy of the game's rules and data, so playing, running and building the world is fast, and the tools always match the owner's guides. This project is also where the owner works out the game's rules and lore: the single source of truth for Primordium.

## Done looks like
- All four apps (`sheet/`, `codex/`, `gm/`, `map/`) are live on GitHub Pages, match the guides, and pass `node tools/test.js`.
- The phone apps (sheet, Codex) install to the home screen and work offline. The GM tool and the map open from a double-clicked `index.html`.
- The world map is built out at high detail, with the owner's open world decisions settled and applied.
- Every rule and lore decision is made and recorded in this project, and the apps and the written guides agree with it.

## In scope
- The four apps and the front page (`index.html`).
- The shared rules and data in `shared/` (rule tables, skills, races, traits, creatures, items, the deck, dice, effects, the look, the world map).
- The map's tools (`tools/build-map.js`, `tools/route-roads.js`) and the test suite (`tools/test.js`).
- Working out rules and lore with the owner, and keeping the four written guides in step with the apps (Game Guide, Skill Guide, NPC Guide, Game Master's Guide; Google Docs).
- The data format reference (`tools/export-handoffs.js`).
- The world's lore (`lore/`).
- This context system (`context/`).

## Out of scope
- Claude inventing or rewording game rules, names or lore on its own. These come from the owner's guides and the owner's decisions; Claude may propose, and a proposal counts only once the owner agrees.
- Servers, user accounts, uploads, or a build step.
- GM-tool tracking of player stacks, conditions or attacks: players run their own characters, and the GM tool tracks only their HP, position, and what movement and initiative need.
- Editing the map on a phone (looking works on a phone; editing is laptop-first).

## Constraints
- Plain scripts that set globals, loaded in order by each `index.html`. No build step and no ES modules, so the apps open from `file://`.
- Published with GitHub Pages from the `TheOstriche/primordium-tools` repository, which is public. The owner chose to keep GM-only lore in it too (D-043).
- The owner reviews, commits and pushes every change with GitHub Desktop. Claude writes changes into the owner's local copy of the repository and leaves them uncommitted; Claude never commits, pushes or opens pull requests (D-046).
- Saving the map into the project folder needs Chrome or Edge (the File System Access API).
- The owner is a game designer, not a programmer: explain choices simply and build in small, working steps.

## Audience / stakeholders
- The owner: designer of Primordium 2.0 and its GM. The owner decides everything about rules, lore and priorities.
- The owner's players, who use the sheet and the Codex on their phones.

## Change history
- v1: Written at import from the repository's docs and confirmed by the owner (see D-001).
- v2: Changes reach the repository as pull requests the owner merges, instead of the owner committing Claude's work (D-038).
- v3: Rules and lore are worked out in this project instead of a separate claude.ai Project (D-039).
- v4: Lore, including what only the GM may know, is kept in this repository (D-043, D-044).
- v5: Changes go back to the owner committing them with GitHub Desktop, instead of pull requests (D-046).
