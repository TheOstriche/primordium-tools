# Current State
Version: 2 · Updated: 2026-12-26 · Session: S-002

## Phase
Building out: all four apps are built. The latest work added guided character creation to the player sheet.

## Summary
The sheet's Create a character now guides new players (D-017): 9 questions with three suggested characters, or choosing for themselves, or a blank sheet. The steps explain each choice with the guides' own text, which moved to `shared/guide-data.js` so the Codex and the sheet share it (D-018). Skill points now count the tiers some traits start with (A-008). `node tools/test.js` passes (11 suites; `tools/test-creation.js` is new). It was tried in the preview browser at 320 and 375px, light and dark, not on a real phone.

## In flight
- The guided creation and this context are finished but not committed. The owner commits with GitHub Desktop.

## Next actions
1. The owner tries the guided creation on a phone and reviews the questions (A-009).
2. The owner answers Q-014 and Q-015 and confirms A-007 and A-008.
3. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository: checked 2026-12-26, the old sheet is still live there, so players on that link will not get the new creation.
4. The owner decides what to build next (Q-012).
5. Check the things never tested by hand (A-005), and paste `context/claude-ai-instructions.md` into the claude.ai Project (W-008).

## Blockers
- None. Several map areas are deliberately left as they are until the owner settles the open world decisions.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-001: the GM tool's humanoid damage modifier reading still awaits the owner's confirmation.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
