# Current State
Version: 11 · Updated: 2026-12-28 · Session: S-005

## Phase
Moving house: the project's work is moving into the "Primordium" project in Claude Code on the web. All four apps are built. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
The handoff was checked and is complete for the apps: the context files, rules and data the owner uploaded match the repository at commit 799da79 ("Level adjustments", 2026-12-27), which includes the changes of D-034 to D-037. `node tools/test.js` passes there (11 suites). The handoff exports regenerate from the repository with no difference but the date.

The written guides are being brought up to date outside this project. Checked against `docs/guide-changes.md` on 2026-12-28 at about 17:19 UTC, while edits were still arriving:
- Skill Guide: all 97 listed changes are in.
- NPC Guide: every creature level matches the apps, in both copies (97 creatures in the main file, all 165 in the copy "with 68 expansion creatures").
- Game Guide: damage, traits, falling and soul shards are in; the level changes were arriving during the check, and the soul vessel's price disagreed with itself (Q-029).
- Game Master's Guide: damage and target numbers are in; encounter building and soul shards still have the old rules.

## In flight
- The guide update, in another Claude session. Do not edit the guides from here until the owner says it has finished.

## Next actions
1. The owner decides where rules and lore are worked out from now on (Q-027). If they move into this project, the charter changes.
2. The owner supplies `exports/night-review-2026-12-27.md` from their computer (it is not in git), then works through the rest of it: missing definitions first (calmed, enraged, terrified, ward).
3. The owner decides how fast skills should reach their last tier (Q-024). It affects the encounter table and creature levels.
4. The owner rules on two abilities the level change made much stronger (Q-028).
5. When the guide update is finished, check all four guides against the apps' data (`codex/tools/parse_guides.py` for the Skill Guide and NPC Guide).
6. The owner confirms A-010 and A-011 (details and wording of the Damage bonus).
7. Come back to Bound Spirit (Q-020).
8. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (last pushed 2026-10-08, so not done yet).
9. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- The night review can not continue here without its file (action 2).

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
