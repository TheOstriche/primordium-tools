# Current State
Version: 6 · Updated: 2026-12-26 · Session: S-003

## Phase
Building out: all four apps are built. Current focus is the sheet's guided character creation and the new Damage bonus system.

## Summary
The guided creation (D-017) has been through two rounds of the owner's review (D-019 to D-025, D-029). Damage now uses one Damage bonus handed out among an attack's strikes (D-026, D-027, D-030), with magic focuses as items (D-028). It is in the guide text, the Codex, the GM's rules, the GM tool's humanoid attacks, and the sheet's Overview. `node tools/test.js` passes (11 suites).

## In flight
- Everything since commit a48f4e2 is finished but not committed. The owner commits with GitHub Desktop.
- A list of ability changes is with the owner to approve (Q-023); no ability's dice have been changed yet.

## Next actions
1. Get the owner's approval of the list in Q-023 and change those abilities in `shared/primordium-data.js`, then run the tests and re-export the handoffs.
2. Confirm A-010 and A-009 (the questionnaire's wording).
3. The owner carries the Damage, trait, equipment, and target number changes into the Game Guide, Skill Guide and the claude.ai Project, so the guides and the apps agree. The guide parser will list the differences until then.
4. The scaling workbook still uses the old modifier; update it if the owner wants exact enemy budgets.
5. Come back to Bound Spirit (Q-020).
6. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (still the old sheet on 2026-12-26).
7. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
