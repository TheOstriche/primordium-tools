# Current State
Version: 15 · Updated: 2026-12-30 · Session: S-007

## Phase
The move is finished: the apps, the rules and the lore live in one project, "Primordium" in Claude Code (D-039). All four apps are built. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
The project's context, rules, lore and review now live in this repository. The owner commits and pushes every change with GitHub Desktop (D-046), and rules and lore are worked out here (D-039). The rulings of 2026-12-30 (path tier levels, the printed rarity, fighting untrained and unarmed; D-047 to D-051) are in the apps but not yet in the four written guides; `docs/guide-changes.md` lists what to add. Everything older is in the guides; the 165-creature NPC Guide agrees with the apps' data. The lore from the owner's Google Drive is in `lore/` (D-044), and the night review is in `docs/` with the status of each item. `node tools/test.js` passes (11 suites).

## In flight
- The night review, one question at a time in the project chat. Rulings after D-051 (wards, D2, onward) are not in the repository yet.

## Next actions
1. The owner keeps working through the open items of `docs/night-review-2026-12-27.md` (D2, D3 and the rest of its table).
2. The owner confirms whether the encounter table and creature levels stay as they are after D-047; Claude recommends keeping both (Q-024).
3. Bring the "Not yet in the guides" section of `docs/guide-changes.md` into the Google Docs guides.
4. The owner settles the differences between the older lore and the guides (Q-034).
5. The owner confirms A-011 (wording of the Damage bonus) and A-013 (details of fighting untrained and unarmed).
6. Come back to Bound Spirit (Q-020).
7. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (last pushed 2026-10-08, so not done yet).
8. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- GM-only lore is in the public repository by the owner's choice (D-043); keep it out of the player apps and player guides.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
