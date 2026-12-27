# Open Questions & Assumptions

## Questions

### Q-001: Should the Southern Dunes sit next to green Etriun, and if so, why?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: medium
- Status: open
- Notes: Open world decision 3 in `map/docs/map-notes.md`. Decided in the Claude project; keep the map as it is until then.

### Q-002: How should the Frostlands meet the plains (currently a thin ridge)?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: medium
- Status: open
- Notes: Open world decision 4 in `map/docs/map-notes.md`.

### Q-003: What single event ties the Scar, the Obsidian Coast and the Cracked Mesa together?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: medium
- Status: open
- Notes: Open world decision 5 in `map/docs/map-notes.md`. Lore question for the Claude project.

### Q-004: Should Vidriun Forest keep its hard edges, or be explained or softened?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: Open world decision 6 in `map/docs/map-notes.md`.

### Q-005: The "Isles" of Drune are mostly mainland: rename, reshape, or explain?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: Open world decision 7 in `map/docs/map-notes.md`. Its ground is settled (D-014).

### Q-006: Where should the coastlines get fjords, deltas and bays?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: medium
- Status: open
- Notes: Open world decision 8 in `map/docs/map-notes.md`. Coastlines are traced from the 2022 map and have not been changed.

### Q-007: Is the realm "Aurau Imperian" (the map) or "The Imperial Expanse" (the guides)?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: medium
- Status: open
- Notes: Rename neither until the owner decides. (source: `map/docs/map-notes.md`)

### Q-008: Why is the spring at Lyra's Well there?
- Raised: 2026-11-12 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: Lore question. The physical layout is settled (D-012).

### Q-009: Where does the Ashlands crater's water go?
- Raised: 2026-11-13 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: `ash-run` flows into the crater lake (D-013); the lake has no outlet yet.

### Q-010: How does the Codex's Encounter roll work (the D10 table)?
- Raised: before 2026-11-11 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: A "Sealed tome" on the Codex home screen; details to come from the owner. (source: `codex/README.md`)

### Q-011: What are the racial language names for Tongue-Forge?
- Raised: before 2026-11-11 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: Still to be written by the owner. (source: `codex/README.md`)

### Q-012: In what order should the backlog be built?
- Raised: 2026-12-08 · Session: S-001
- Priority: high
- Status: open
- Notes: No order is recorded for the map's "not built yet" list, the Codex's Sealed tomes, or shop enchantments (see plan_v1.md). The owner sets it.

### Q-013: Should vira-hold, town-21 and town-34 stay inside Vira's Belt, and should "The Obsidian Coast" label move onto land?
- Raised: 2026-11-13 (imported) · Session: S-001
- Priority: low
- Status: open
- Notes: Noticed in the map logic run and left as on the original map. (source: `map/docs/map-notes.md`)

## Assumptions

### A-001: The humanoid damage modifier is damage stat × (½ per D4 or D6, 1 per D8 to D12, 2 per D20) per die, plus weapon tier on the first strike
- Raised: before 2026-10-17 (imported) · Session: S-001
- Risk if wrong: medium
- Status: unverified
- How to verify: The owner confirms or corrects it. This reading reproduces the scaling workbook's Tier 0 benchmark (8.33 vs 8.32). A failed strike deals 0; fractions round down per strike. (source: `gm/CLAUDE.md`, "please confirm")

### A-002: Every enemy ability is a Standard ability until the NPC data marks Quick or Defensive
- Raised: 2026-10-08 (imported) · Session: S-001
- Risk if wrong: low
- Status: confirmed (D-008)
- How to verify: Already an owner ruling in `gm/docs/rules.md`; revisit when the data gains ability types.

### A-003: Humanoids on a path use the path's Tier 1 basic attack; the "Base Tier 3 upgraded basic attack" falls back to Tier 0
- Raised: before 2026-10-17 (imported) · Session: S-001
- Risk if wrong: low
- Status: unverified
- How to verify: The owner confirms, or the Skill Guide gains a separate entry for the upgraded attack. (source: `gm/CLAUDE.md`)

### A-004: Generated map features are first guesses, not canon
- Raised: 2026-11-13 · Session: S-001
- Risk if wrong: low
- Status: unverified
- How to verify: The owner reviews and names, moves or deletes them. Covers the 170 villages, 122 paths, the streams, tarns and ponds, the hills placements, the inland scrub in Drune, which river leaves Lyra's Well, and the water additions (`aurau-north`, `frost-run`, `kato-tarn`, `dunes-oasis`, `marsh-west-mouth`).

### A-005: The map's folder Save, double-click opening, and phone viewing work in real use
- Raised: 2026-11-13 · Session: S-001
- Risk if wrong: medium
- Status: unverified
- How to verify: In Chrome or Edge, press Save and pick `shared/map`; double-click `map/index.html`; open the published map on a phone. These were never tested by hand; automated tests and the preview browser were used instead.

### A-006: Allies use 5 + Perception initiative, take no XP share, and are defeated at 0 HP
- Raised: 2026-10-09 (imported) · Session: S-001
- Risk if wrong: low
- Status: unverified
- How to verify: The owner confirms. Ties go players, then allies, then enemies; allies are not counted in the difficulty estimate and act in the players' surprise phase. (source: `gm/CLAUDE.md`)

### Q-014: Does "Traits can raise any one stat by at most 2" allow the +3 traits (Sonic, Perfectly Attuned, Politician)?
- Raised: 2026-12-26 · Session: S-002
- Priority: medium
- Status: open
- Notes: The traits intro and those three traits (cost 3) seem to disagree. The guided creation allows them but quotes the rule and says to check with the GM.

### Q-015: What exactly is in the starting gear?
- Raised: 2026-12-26 · Session: S-002
- Priority: medium
- Status: open
- Notes: The guide says "basic Tier 0 gear" at a Condition, not which items or whether armor is included. The guided creation lets the player pick from the gear list and says to agree on it with the GM.

### A-007: The Normal trait ("no skill points") gives 0 starting skill points, and later levels add points as usual
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: low
- Status: unverified
- How to verify: The owner confirms. In `skillPoints()` in `shared/character-rules.js`. What "the build of a standard villager" means for stats is not applied; the guide lists the trait under "Settle with your GM".

### A-008: A trait that starts a skill at Base Tier 1 does not use up a skill point
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: medium
- Status: unverified
- How to verify: The owner confirms. Covers Healer, Conjurer, Illusionist, Alteration Mage and Mage of Destruction. The Skills tab used to show such characters as over budget; it now counts one extra point for each of these traits.

### A-009: The questionnaire's questions and what each answer points to are Claude's first draft
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: medium
- Status: unverified
- How to verify: The owner reads `sheet/creation-data.js` (or answers the questions a few times) and rewords or rebalances them.
