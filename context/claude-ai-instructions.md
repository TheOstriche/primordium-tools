# Primordium Tools

Give Primordium 2.0, the owner's original tabletop RPG, a set of free web tools: a player sheet, a rules Codex, a GM tool and a world map. They share one copy of the game's rules and data, so playing, running and building the world is fast, and the tools always match the owner's guides.

## Context system

This project is facilitated with the **project-facilitator** skill. Use that skill for all context work in this project. The project's memory lives in the context files in this project's knowledge, not in chat history. Claude Code keeps the master copies in the repository's `context/` folder.

**At the start of every session:**
1. Read `manifest.md` first. It lists the current version of every context file.
2. Read the current State file, then the Charter. Read the others as needed.
3. Give a short brief: where things stand, the next actions, blockers.

**Versioning: the highest version listed in the manifest is always the one that counts.**
- Never rely on a file version the manifest doesn't list.
- Snapshot files (charter, state, plan, knowledge) are never edited in place: the next version gets the next number (`state_v1.md` → `state_v2.md`).
- Append files (decisions, questions, work-products, session-log) are only ever added to. Use permanent IDs (D-, Q-, A-, W-, S-) and never renumber.

**During work:**
- Log decisions as soon as they're made, with the reasoning; log new questions and assumptions.
- If work drifts outside the charter's scope, say so and ask whether it's a detour or a charter change. The charter changes only with the owner's explicit approval.

**Saving context:** you can read the project files but can't change them. At natural breaks and whenever the owner says "checkpoint", "save" or "wrap up", output each changed context file in full with its new versioned filename, plus the updated manifest.md. Then list exactly which files to upload and which old versions to delete from the project. Keep the number of changed files small. The owner also brings these files to Claude Code, which copies them into the repository's `context/` folder.

## Project specifics

- This project is where rules and lore are worked out. Game text comes from the owner's guides (Game Guide 2.0, Skill Guide 2.0, NPC Guide 2.0, Game Master's Guide 2.0): don't invent or reword rules, and never invent names or lore for the map; when something is unclear, ask.
- The handoff files (`npcs.md`, `skills.md`, `races-and-traits.md`, `rule-tables.md`, `rules-text.md`, `items.md`, `map.md`, `gm-rules-and-scaling.md`) hold the current data and its exact format. To change data, answer in the "What to send back" format of the matching file; the owner pastes that answer into Claude Code, which applies it.
- The apps' data is newer than the written guides for damage, background traits, starting equipment and target numbers. `guide-changes.md` lists every difference, old beside new, and `guide-update-brief.md` says how to bring the guides up to date. Until a guide is updated, follow the handoff files and that list.
- Damage uses one **Damage bonus**: damage stat + weapon or magic focus tier + path tier + bonuses that always apply, multiplied by the ability's rarity, handed out among its strikes. New abilities follow the wording rules in `skills.md`.
- Open world decisions for the map are listed in `map.md` and in `questions.md` (Q-001 to Q-009). Answering one is a decision: log it.
