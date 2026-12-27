# Current State
Version: 10 · Updated: 2026-12-27 · Session: S-004

## Phase
Building out: all four apps are built. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
Creature levels now mean power on one scale from 1 to 26, and levels add up in an encounter (D-037). Gravity Shift, falling and the length of a phase are defined (D-035). Soul vessels are for sale, and the sheet never deletes Soul Shards (D-036). Damage uses one Damage bonus (D-026 to D-031). The guided creation is approved up to and including background traits. `node tools/test.js` passes (11 suites).

## In flight
- The changes of D-034 to D-037 are finished but not committed. The owner commits with GitHub Desktop.

## Next actions
1. The owner decides how fast skills should reach their last tier (Q-024). It affects the encounter table and creature levels.
2. The owner works through the rest of `exports/night-review-2026-12-27.md` (not in git): missing definitions first (calmed, enraged, terrified, ward).
3. The owner hands `exports/claude-ai/` to the claude.ai Project again (its files changed on 2026-12-27), which updates the four written guides from `docs/guide-changes.md`. Afterwards Claude Code checks the exported Skill Guide and NPC Guide with `codex/tools/parse_guides.py`.
4. The owner confirms A-010 and A-011 (details and wording of the Damage bonus).
5. Come back to Bound Spirit (Q-020).
6. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (still the old sheet on 2026-12-27).
7. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
