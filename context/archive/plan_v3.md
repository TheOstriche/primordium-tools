# Plan
Version: 3 · Updated: 2026-12-26 · Session: S-003

## Approach
Work in small, working steps on the owner's requests, one app or area at a time. Every change keeps the repository's rules (one copy of each rule in `shared/`, no build step, tests pass after each change). Rules and lore are settled in the Claude project and arrive as handoff answers; Claude Code applies them, runs `node tools/test.js`, re-exports the handoffs, and leaves the changes for the owner to commit with GitHub Desktop.

## Phases / milestones
| # | Milestone | Status | Target |
|---|---|---|---|
| 1 | Character sheet (phone, offline, backups, deck, shop links) | done | — |
| 2 | Codex rules reference (phone, offline, search, bestiary, dice, deck simulator) | done | — |
| 3 | GM tool: all eight planned features, plus allies, NPC types, sheet import, shops, undo | done | — |
| 4 | Combine the tools into one repository with shared rules and one look | done | — |
| 5 | World map app: renderer, painted terrain, editor, saving, handoffs, road tool | done | — |
| 6 | World map detail pass: rivers, roads, paths, villages, small water, roughening | done | — |
| 7 | Settle the open world decisions and apply them to the map | not started (owner decides) | — |
| 8 | Guided character creation in the sheet | in review: race, skills and background approved; wealth, equipment and last look next | — |
| 9 | One Damage bonus in the rules, the data and every app | done (D-026 to D-031) | — |
| 10 | Bring the changes into the written guides (`docs/guide-changes.md`) | not started (owner) | — |

The order of everything after milestone 6 has not been set. The owner sets it.

## Backlog
The owner has not ranked these. Grouped by app:

**World map (from map/CLAUDE.md, "Not built yet")**
- Travel times.
- Regional and local maps linked from the world map.
- An elevation layer, with river-runs-downhill checks.
- Wind and rain-shadow overlays.
- Region tags tied to NPC families.
- Using the map inside the GM tool and the Codex.
- Coastlines with fjords, deltas and bays, once the owner decides (Q-006).

**Codex ("Sealed tomes" on its home screen; agreed, not started)**
- Encounter roll: a D10 decides the encounter (details to come from the owner; Q-010).
- Tongue-Forge: names and words for each race's language (racial language names still to be written).
- Quick-Spawn: one-tap NPCs built on the NPC Guide's stat budget.
- Fill in the creature families still missing from `codex-data.js` (Boars, Insectoids, Slimes, Mimics, Eldren, Oglenesh, Military, Citizens) from the NPC Guide.

**GM tool**
- Enchantments in shops (a later build).
- Tag enemy abilities as Quick or Defensive once the NPC data marks them (A-002).

## Parking lot
- A style-voice context module, if lore writing moves into this project.
