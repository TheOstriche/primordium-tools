# Current State
Version: 12 · Updated: 2026-12-28 · Session: S-005

## Phase
Moving house: the apps, the rules and the lore now live in one project, "Primordium" in Claude Code (D-039). All four apps are built. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
The project's context, rules, lore and review now live in this repository. Changes arrive as pull requests (D-038), and rules and lore are worked out here (D-039). The four written guides are finished and hold every change in `docs/guide-changes.md`; the 165-creature NPC Guide agrees with the apps' data. The lore from the owner's Google Drive is in `lore/` (D-044), and the night review is in `docs/` with the status of each item. `node tools/test.js` passes (11 suites).

## In flight
- Pull request 1: the project notes, lore and night review. Waiting for the owner to merge.
- Pull request 2: guide text the apps lacked (eight family descriptions, ability keywords, what calmed, enraged and terrified do, kits and workshops). Waiting for the owner to merge.

## Next actions
1. The owner decides what Mocking Strikes and Dread Presence compare with (Q-028).
2. The owner works through the open items of `docs/night-review-2026-12-27.md`: the one-line rulings first (B7, the shared names), then how fast skills reach their last tier (B1, Q-024), which affects the encounter table and creature levels, then B6 and the open definitions (D2, D3, D8).
3. The owner settles the differences between the older lore and the guides (Q-034).
4. The owner confirms A-010 and A-011 (details and wording of the Damage bonus, already written into the guides).
5. Come back to Bound Spirit (Q-020).
6. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (last pushed 2026-10-08, so not done yet).
7. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- GM-only lore is in the public repository by the owner's choice (D-043); keep it out of the player apps and player guides.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
