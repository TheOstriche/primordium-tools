# Charter: Primordium Tools
Version: 2 · Updated: 2026-12-28 · Session: S-005

## Goal
Give Primordium 2.0, the owner's original tabletop RPG, a set of free web tools: a player sheet, a rules Codex, a GM tool and a world map. They share one copy of the game's rules and data, so playing, running and building the world is fast, and the tools always match the owner's guides.

## Done looks like
- All four apps (`sheet/`, `codex/`, `gm/`, `map/`) are live on GitHub Pages, match the guides, and pass `node tools/test.js`.
- The phone apps (sheet, Codex) install to the home screen and work offline. The GM tool and the map open from a double-clicked `index.html`.
- The world map is built out at high detail, with the owner's open world decisions settled and applied.
- The Claude project (lore and rules) and Claude Code (the apps) stay in step through the handoff files in `exports/handoff/`.

## In scope
- The four apps and the front page (`index.html`).
- The shared rules and data in `shared/` (rule tables, skills, races, traits, creatures, items, the deck, dice, effects, the look, the world map).
- The map's tools (`tools/build-map.js`, `tools/route-roads.js`) and the test suite (`tools/test.js`).
- The handoff exports for the Claude project (`tools/export-handoffs.js`).
- This context system (`context/`).

## Out of scope
- Inventing or rewording game rules, names or lore. These come from the owner's guides (Game Guide 2.0, Skill Guide 2.0, NPC Guide 2.0) and the owner's decisions.
- Servers, user accounts, uploads, or a build step.
- GM-tool tracking of player stacks, conditions or attacks: players run their own characters, and the GM tool tracks only their HP, position, and what movement and initiative need.
- Editing the map on a phone (looking works on a phone; editing is laptop-first).

## Constraints
- Plain scripts that set globals, loaded in order by each `index.html`. No build step and no ES modules, so the apps open from `file://`.
- Published with GitHub Pages from the `TheOstriche/primordium-tools` repository.
- Claude puts each change on its own branch and opens a pull request; the owner reviews and merges it. Claude never merges and never commits to the main branch (D-038). The owner's own changes can still go through GitHub Desktop.
- Saving the map into the project folder needs Chrome or Edge (the File System Access API).
- The owner is a game designer, not a programmer: explain choices simply and build in small, working steps.

## Audience / stakeholders
- The owner: designer of Primordium 2.0 and its GM. The owner decides everything about rules, lore and priorities.
- The owner's players, who use the sheet and the Codex on their phones.
- The owner's Claude project (claude.ai), where lore and rules are worked out and sent back as handoff answers.

## Change history
- v1: Written at import from the repository's docs and confirmed by the owner (see D-001).
- v2: Changes reach the repository as pull requests the owner merges, instead of the owner committing Claude's work (D-038).
