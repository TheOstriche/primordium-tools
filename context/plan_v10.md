# Plan
Version: 10 · Updated: 2027-01-01 · Session: S-019

## Approach
Work in small, working steps on the owner's requests, one app or area at a time. Every change keeps the repository's rules (one copy of each rule in `shared/`, no build step, tests pass after each change). Rules and lore are worked out with the owner in this project (D-039). Claude records each decision, applies it to the data and the apps, runs `node tools/test.js`, leaves the change uncommitted in the owner's local folder for the owner to commit with GitHub Desktop (D-046), and brings the change into the written guides.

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
| 8 | Guided character creation in the sheet | done (first version approved by the owner; small changes as they come) | — |
| 9 | One Damage bonus in the rules, the data and every app | done (D-026 to D-031) | — |
| 10 | Bring the changes into the written guides (`docs/guide-changes.md`) | done (2026-12-28) | — |
| 11 | Move the whole project into Claude Code, with one source of truth | done (2026-12-28) | — |
| 12 | First Session walkthrough | done (D-066, D-068) | — |
| 13 | Ready-made battle maps, the sheet's three tabs, scanning characters | done (D-069 to D-071) | — |
| 14 | Structure review, six steps | done (D-072 to D-078) | — |
| 15 | The night review's open items | in progress, one question at a time | — |

The order of milestone 7 and the backlog has not been set. The owner sets it.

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

**GM tool**
- Enchantments in shops (a later build).

## Parking lot
- None yet.
