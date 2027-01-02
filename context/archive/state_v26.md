# Current State
Version: 26 · Updated: 2027-01-01 · Session: S-018

## Phase
The move is finished: the apps, the rules and the lore live in one project, "Primordium" in Claude Code (D-039). All five apps are built; First Session (`intro/`) is the newest. The owner is working through a review of the game's weak points, one ruling at a time.

## Summary
The project's context, rules, lore and review now live in this repository. The owner commits and pushes every change with GitHub Desktop (D-046), and rules and lore are worked out here (D-039). The rulings of 2026-12-30 (path tier levels, untrained and unarmed fighting, then every missing definition in the night review: wards, enemy armor, leaving melee range, cover, invisibility, two weapons, wear, ranges, reach, held and stunned, coming back from being downed, stack names, declaring a dodge or block; D-047 to D-065, D-067) are in the apps but not yet in the four written guides; `docs/guide-changes.md` lists what to add. Everything older is in the guides; the 165-creature NPC Guide agrees with the apps' data. The lore from the owner's Google Drive is in `lore/` (D-044), and the night review is in `docs/` with the status of each item. First Session walks new players through the game on the GM's laptop while they make characters on their phones, and ends with a practice fight (D-066). The GM tool has 69 ready-made battle maps, 30 × 20 squares as standard (D-069). After the first playtest the character sheet has three tabs, Gameplay, Sheet and Abilities (D-070). The GM tool scans characters from the players' phones with the laptop's camera (D-071). A structure review found the project sound; its first five steps are done: damaged characters can not lock the sheet, the skills file has one entry to a line (D-072), the apps use rules stored beside each text, never the wording (D-073), the GM tool, the sheet and First Session share one set of combat rules (D-076), and repeated screen code is shared, with the GM tool's Combat tab split into smaller files (D-077). `node tools/test.js` passes (16 suites).

## In flight
- The night review, one question at a time in the project chat. Section 2 (missing definitions) is done; M1 is next. Its rulings from M1 on are not in this folder yet.

## Next actions
1. The owner commits S-018 in GitHub Desktop (everything through S-017 is on GitHub), deletes `map/js/draw.js` and `map/js/terrain.js` (moved to `shared/map/`) and the old note files in `context/` (Claude can not delete files there; copies are in `context/archive/`), tries scanning a phone with the real laptop camera (A-016), and says whether step 6 of the structure review, tidying, goes ahead (D-072).
2. The owner decides what creatures add to the leave-melee strike (Q-035), which creatures are mindless (Q-036), and checks Claude's readings (A-014). Then mark the mindless creatures in `shared/npc-data.js`.
3. The owner keeps working through the open items of `docs/night-review-2026-12-27.md`, from M1.
4. Bring the "Not yet in the guides" section of `docs/guide-changes.md` into the Google Docs guides.
5. The owner settles the differences between the older lore and the guides (Q-034).
6. The owner confirms A-011 (wording of the Damage bonus) and decides whether enemy weapons have Condition (Q-037).
7. Come back to Bound Spirit (Q-020).
8. Upload `tools/old-sheet-redirect/` to the old `Primordium-Player-Sheets` repository (last pushed 2026-10-08, so not done yet).
9. The owner decides what to build next (Q-012); check the things never tested by hand (A-005).

## Blockers
- None.

## Watch items
- Q-001 to Q-006: open world decisions; keep those parts of the map unchanged until decided.
- Q-007: Aurau Imperian vs. The Imperial Expanse; rename neither.
- GM-only lore is in the public repository by the owner's choice (D-043); keep it out of the player apps and player guides.
- A-004: the generated villages, paths, streams and small lakes are first guesses, not canon.
- Levels of 53 creatures rest partly on budget damage, because their stat blocks have no fixed damage (humanoids, special HP). The encounter table is calculated, not playtested.
