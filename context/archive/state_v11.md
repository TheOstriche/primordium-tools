# Current State
Version: 11 · Updated: 2026-12-28 · Session: S-005

## Phase
Moving house: the apps, the rules and the lore now live in one project, "Primordium" in Claude Code (D-039). All four apps are built. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
The handoff was checked against the repository at commit 799da79 and is complete for the apps and rules; `node tools/test.js` passes (11 suites). The context files were brought in line with the owner's answers: changes arrive as pull requests (D-038), and rules and lore are worked out here (D-039). All four written guides now hold every change in `docs/guide-changes.md`, and the 165-creature NPC Guide agrees with the apps' data. Lore is the thin spot: the older lore documents were not part of the handoff, and which of them are canon is open (Q-031).

## In flight
- None. Nothing is half built.

## Next actions
1. The owner says which lore documents are canon (Q-031) and where GM-only lore is kept (Q-033). Then the lore can be brought in.
2. The owner supplies `exports/night-review-2026-12-27.md` from their computer (it is not in git), then works through the rest of it: missing definitions first (calmed, enraged, terrified, ward).
3. Come back to Mocking Strikes and Dread Presence, which the level change made much stronger (Q-028).
4. The owner decides how fast skills should reach their last tier (Q-024). It affects the encounter table and creature levels.
5. The owner confirms A-010 and A-011 (details and wording of the Damage bonus, already written into the guides) and A-012 (the guide update is finished).
6. Come back to Bound Spirit (Q-020).
7. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (last pushed 2026-10-08, so not done yet).
8. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- The night review can not continue here without its file (action 2).

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- Q-033: the repository is public; write no GM-only lore into it.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
