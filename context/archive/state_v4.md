# Current State
Version: 4 · Updated: 2026-12-26 · Session: S-003

## Phase
Building out: all four apps are built. Current focus is the sheet's guided character creation, in review with the owner.

## Summary
The guided creation (D-017) has been through two rounds of the owner's review (D-019 to D-025): trait limits and costs, skills and background together, separate wealth and equipment, and no target numbers for players anywhere. `node tools/test.js` passes (11 suites). It was tried in the preview browser at 320 and 375px, light and dark.

## In flight
- Both review rounds are finished but not committed. The owner commits with GitHub Desktop.
- The damage modifier's rounding is with the owner (Q-017); nothing is applied.

## Next actions
1. Settle the damage modifier (Q-017), then change the guide text, the GM's rules, and the GM tool's rolls together, and record A-001 as settled.
2. Answer Q-021 (Tier 3 at the start), and confirm A-009 (the questionnaire's wording).
3. The owner carries the trait, equipment, and target number changes into the Game Guide and the claude.ai Project, so the guides and the apps agree.
4. Come back to Bound Spirit (Q-020).
5. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (still the old sheet on 2026-12-26).
6. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-001: the GM tool's humanoid damage modifier reading still awaits the owner's confirmation.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
