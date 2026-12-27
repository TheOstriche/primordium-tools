# Current State
Version: 3 · Updated: 2026-12-26 · Session: S-003

## Phase
Building out: all four apps are built. Current focus is the sheet's guided character creation, in review with the owner.

## Summary
The guided creation (D-017) was reviewed by the owner and reworked (D-019 to D-022). Race selection was approved as it is. `node tools/test.js` passes (11 suites). It was tried in the preview browser at 320 and 375px, light and dark.

## In flight
- The rework is finished but not committed. The owner commits with GitHub Desktop.
- The background trait cost rebalance is under discussion (Q-016); nothing from it is applied.

## Next actions
1. Settle the rebalance with the owner (Q-016), then change the costs in `shared/primordium-data.js`, run the tests, and re-export the handoffs.
2. Answers to Q-017, Q-018, Q-019, and confirming A-007 and A-009.
3. The owner carries the trait and starting equipment changes into the Game Guide and the claude.ai Project, so the guides and the apps agree.
4. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (still the old sheet on 2026-12-26).
5. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-001: the GM tool's humanoid damage modifier reading still awaits the owner's confirmation.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
