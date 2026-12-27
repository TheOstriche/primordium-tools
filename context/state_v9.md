# Current State
Version: 9 · Updated: 2026-12-27 · Session: S-004

## Phase
Building out: all four apps are built. The damage system is finished; the review of the sheet's guided character creation continues.

## Summary
Damage uses one Damage bonus, handed out among an attack's strikes (D-026 to D-031). It is in the guide text, the ability and trait texts, the Codex, the sheet, the GM's rules and the GM tool, and each ability shows how the bonus applies to it. Average weapon damage per turn is within 7% of the old rule at every tier. The guided creation is approved up to and including background traits (D-019 to D-025, D-029). `node tools/test.js` passes (11 suites).

## In flight
- The damage system and guided creation are committed (1a35690). The changes of session S-004 (D-032, D-033) are finished but not committed. The owner commits with GitHub Desktop.

## Next actions
1. The owner tries the latest version on a phone; no changes were asked for in the wealth, equipment and last look steps. An idea offered and not answered: lock the wealth and equipment rolls after the first.
2. The owner hands `exports/claude-ai/` to the claude.ai Project (steps in its `READ-ME-FIRST.md`), which updates the four written guides from `docs/guide-changes.md`. Afterwards Claude Code checks the exported Skill Guide and NPC Guide with `codex/tools/parse_guides.py`.
3. The owner confirms A-010 and A-011 (details and wording of the Damage bonus).
4. Come back to Bound Spirit (Q-020).
5. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (still the old sheet on 2026-12-26).
6. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
