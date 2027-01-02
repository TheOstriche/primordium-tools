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

### Q-024: Night review items waiting on the owner
- Raised: 2026-12-27 · Session: S-004
- Priority: high
- Status: resolved (D-065 closed the last part: the encounter table and creature levels stay)
- Notes: B1 is settled (D-047), and so are B6, B7 and D8 (D-048, D-049, D-051). Left for the owner to confirm: whether the encounter table and creature levels stay as they are. Worked out on 2026-12-30; nothing was changed. Claude recommends keeping both.
  - Pace, in tiers of one skill (without a previous job), against the budget: level 5 has 5 against 3 (6 before the ruling), level 7 has 5 against 4 (was 8), level 10 has 6 against 5 (was 8), level 14 has 8 against 7 (was 8), and from level 15 they match.
  - Damage a turn of such a specialist, against the budget: about 23% more at levels 5 and 6 (was 31 to 38%), 21 to 27% more at 7 and 8 (was 41%), about 6% more at 9 to 12 (was 10 to 17%), 0 to 5% more at 13 and 14, the same from 15. Levels 3 and 4 stay about 21% ahead, because base tiers have no minimum.
  - Creature levels: if they were worked out again for a party of such specialists, 6 of 165 would drop by one (Acid Spider, Shattered Spider, Alpha Boar, Captain of the Guard, Bandit Lord, Rock Troll). The rest stay the same.
  - Encounter table: only the row for party levels 5 to 8 would move. For four such specialists its 7 / 12 / 14 would become about 7.5 / 12.5 / 16.5, so fights there play a little easier than their label. A party that spreads its points is closer to the table as it is.
  - Method: average basic attacks of the ten weapons under the Damage bonus, used to scale the workbook's own numbers, then the difficulty estimate (`gm/docs/scaling.md`, section 8) on 1,500 random fights per party level. Calculated, not playtested; the averages are estimates.
  - Settled earlier: Bosses and levels (D-037), Gravity Shift and falling (D-035), soul shards (D-036). The status of every other item is at the top of `docs/night-review-2026-12-27.md`.

### Q-025: Which condensed level scale, and which new limits for the abilities that name a level?
- Raised: 2026-12-27 · Session: S-004
- Priority: high
- Status: resolved (D-037)
- Notes: Proposed to the owner: creature level = power / 5, giving levels 1 to 26, where levels simply add up in an encounter. Nothing is applied. The proposal and every ability limit are in `exports/level-proposal.md`.

## Assumptions

### A-001: The humanoid damage modifier is damage stat × (½ per D4 or D6, 1 per D8 to D12, 2 per D20) per die, plus weapon tier on the first strike
- Raised: before 2026-10-17 (imported) · Session: S-001
- Risk if wrong: medium
- Status: replaced (D-027)
- How to verify: The owner confirms or corrects it. This reading reproduces the scaling workbook's Tier 0 benchmark (8.33 vs 8.32). A failed strike deals 0; fractions round down per strike. (source: `gm/CLAUDE.md`, "please confirm")

### A-002: Every enemy ability is a Standard ability until the NPC data marks Quick or Defensive
- Raised: 2026-10-08 (imported) · Session: S-001
- Risk if wrong: low
- Status: confirmed (D-008); the data marks six Quick abilities since D-074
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
- Status: resolved (D-019)
- Notes: The traits intro and those three traits (cost 3) seem to disagree. The guided creation allows them but quotes the rule and says to check with the GM.

### Q-015: What exactly is in the starting gear?
- Raised: 2026-12-26 · Session: S-002
- Priority: medium
- Status: resolved (D-021)
- Notes: The guide says "basic Tier 0 gear" at a Condition, not which items or whether armor is included. The guided creation lets the player pick from the gear list and says to agree on it with the GM.

### A-007: The Normal trait ("no skill points") gives 0 starting skill points, and later levels add points as usual
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: low
- Status: confirmed (D-023: Normal locks all other choices)
- How to verify: The owner confirms. In `skillPoints()` in `shared/character-rules.js`. What "the build of a standard villager" means for stats is not applied; the guide lists the trait under "Settle with your GM".

### A-008: A trait that starts a skill at Base Tier 1 does not use up a skill point
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: medium
- Status: confirmed (D-019: the owner calls it the one extra skill point)
- How to verify: The owner confirms. Covers Healer, Conjurer, Illusionist, Alteration Mage and Mage of Destruction. The Skills tab used to show such characters as over budget; it now counts one extra point for each of these traits.

### A-009: The questionnaire's questions and what each answer points to are Claude's first draft
- Raised: 2026-12-26 · Session: S-002
- Risk if wrong: medium
- Status: confirmed for now (D-032)
- How to verify: The owner reads `sheet/creation-data.js` (or answers the questions a few times) and rewords or rebalances them.

### Q-016: How should the background trait costs be rebalanced?
- Raised: 2026-12-26 · Session: S-003
- Priority: high
- Status: resolved (D-023)
- Notes: Under discussion; nothing below is applied. Yardstick: 2 trait points = +1 to a damage stat = 1 skill tier = about +10% damage; 1 point = +1 Speed, Perception or Speech. Claude's proposal: Fire, Frost and Shock Attuned 2 → 1; Dualist 3 → 1; Juggernaut 3 → 2; Disdain for Magic and Disdain for Barbarism 2 → 1; Spell Sword 4 → 3; Shifter 4 → 2; Lycan 5 → 4; Patron 3 → 2; Chaos Cursed 2 → 0; Normal 0 → gives 2; Young 1 → 2. Same cost, stronger effect: Liar +1 → +3, Night Stalker +2 → +4, Executioner under 10% → under 25% health. Also open: a cap on points from flaws (10 are possible now; 4 proposed), and Bound Spirit (about three quarters of creatures have no magic to hurt it).

### Q-017: Should +1 attack bonuses help D4 and D6 weapons at even stats?
- Raised: 2026-12-26 · Session: S-003
- Priority: medium
- Status: resolved (D-026; what is left moved to Q-022)
- Notes: Widened by the owner on 2026-12-26: the system must work at the table without the apps, for stats, weapons, traits and enchantments together, whatever dice are rolled. Fixed by the owner: a strike is one swing and may have its own target, strikes must persist, and heavy armor is meant to counter many small hits, so armor stays on every strike. That rules out adding the bonus and subtracting armor once per attack (Claude's first proposal). Current proposal, tested against all 204 damage abilities: one Damage bonus on the sheet (damage stat + weapon tier + flat bonuses from traits, allies and enchantments), handed out among the strikes after rolling, all on one or split; armor still comes off every strike; enchantment dice stay on one strike. The typical ability keeps today's damage up to Path Tier 2 and loses about 20% by Path Tier 4, unless attacks with D20s get the bonus twice. Alternative: two numbers, the full bonus for single-strike attacks and half of it on each strike of a multi-strike attack. Nothing is applied. If adopted it changes `gm/docs/rules.md`, `shared/guide-data.js` (Damage), and `rollAttack()` in the GM tool, and replaces A-001.

### Q-018: May an Avichai also take a previous job?
- Raised: 2026-12-26 · Session: S-003
- Priority: medium
- Status: resolved (D-024)
- Notes: The owner said a character can only have one extra skill point to start. Avichai have one from their race. The app allows both for now but never suggests it.

### Q-019: Should the target numbers also be hidden from players elsewhere?
- Raised: 2026-12-26 · Session: S-003
- Priority: medium
- Status: resolved (D-025)
- Notes: The Codex's Making Checks section gives them, and the sheet's Out of combat roll says what it "succeeds up to". Unchanged for now.

### Q-020: What should the Bound Spirit trait become?
- Raised: 2026-12-26 · Session: S-003
- Priority: low
- Status: open
- Notes: Removed for now (D-023); the owner wants to come back to it. It was: cost 4, "A spirit only damaged by magic. Must have unfinished business. Can't hold items". About three quarters of the creatures have no magic and could not hurt it.

### Q-021: Should any skill be able to start at Tier 3?
- Raised: 2026-12-26 · Session: S-003
- Priority: medium
- Status: resolved (D-029)
- Notes: A previous job plus both starting points in the same skill gives Tier 3, for any race. The owner ruled out reaching Tier 3 through the Avichai point (D-024). The app allows the job route but never suggests it.

### Q-022: How does the Damage bonus scale with ability rarity and in the late game?
- Raised: 2026-12-26 · Session: S-003
- Priority: high
- Status: resolved (D-027)
- Notes: The owner's idea: multiply the bonus by rarity, Epic x2, Legendary x3, Mythic x4, for weapons and magic. Computed over 204 damage abilities, against today's damage at Path Tier 4: Epic +13%, Legendary +21%, Mythic +24% (without a multiplier: -22%, -30%, -37%). It does not fix average damage per turn, which falls about 15% from Path Tier 1 to 20% at Path Tier 4, because path basic attacks with several big dice lose most and most cards are Basic to Uncommon; Claude proposes +1 Damage bonus per path tier. Also open: whether temporary bonuses are multiplied (Claude: no), critical hits with the bonus on the critical strike, a strike that hits an area, perks that strike with no rarity, and that casters have no item tier because no staff or focus exists in the gear list.

### Q-023: Which abilities need changing under the new Damage bonus?
- Raised: 2026-12-26 · Session: S-003
- Priority: high
- Status: resolved (D-030, D-031)
- Notes: The major problems are settled (D-030). Waiting for the owner's approval of these changes; none is applied. Stronger: Legacy of War 4D20+10 to 4D20+30; Overcranked Shot 2D20 to 3D20; Unexpected Blade D8 to D8+3 per strike; Arc of Destruction, Sweeping Whirlwind and Fortified Siege Engine D20 to D20+5; World Cleaver's arc D20+10 to D20+20; Blood Reckoning D12 to D12+2 per strike; Battlefield Sweep D8 to D8+2 per strike; Aggressive Parry D20+5 to D20+10; Barbarian's Gambit and Stone Lance 2D20 to 2D20+5; Ground Pound D8 to D12; Piercing Shot D10 to D10+3; Shard Blast D12 to D12+3. Fewer stacks: Butcher Strike one per 5 damage to one per 8; Leaping Chop and Cleaving Blows one per 8 to one per 12. Siege Wall: count the crossbow Damage bonus before path tiers.

### A-010: Details of the Damage bonus the owner has not ruled on
- Raised: 2026-12-26 · Session: S-003
- Risk if wrong: low
- Status: confirmed (D-050)
- How to verify: The owner confirms: Defensive abilities count as reactions and get half; a failed strike can be given none of the bonus; the bonus is never below 0; it rounds down once at the end; the GM tool puts an NPC's whole share on its best strike.

### A-011: Wording choices made while bringing every text in line with the Damage bonus
- Raised: 2026-12-26 · Session: S-003
- Risk if wrong: low
- Status: unverified
- How to verify: Claude on claude.ai asks the owner before updating the guides (`docs/guide-update-brief.md`), or the owner reads the "Now" lines in `docs/guide-changes.md`. Claude's readings: damage from speed rolls (Charging Impalement, Piercing Lance, Heaven's Fall), Momentum, Ambusher and Executioner's Chop are temporary Damage bonuses, so they are never multiplied; Sundering Hammerfall's doubled Strength counts twice inside the Damage bonus, so it is multiplied by rarity; Soul Tear gains no Damage bonus, as its old text said; "Rolls of 18+ are doubled" and similar lines (Superheated Firebolt, Beam of Incineration) mean the dice only.

### Q-026: How should changes reach the repository from the web project?
- Raised: 2026-12-28 · Session: S-005
- Priority: high
- Status: resolved (D-038, since replaced by D-046)
- Notes: D-006 and the charter say Claude never commits and the owner commits with GitHub Desktop. In the web project Claude works on its own copy, so uncommitted changes never reach the owner's computer. Claude recommends a branch and a pull request for each change, which the owner reviews and merges; nothing goes live before the merge. Answering this changes a charter constraint.

### Q-027: Where are rules and lore worked out from now on?
- Raised: 2026-12-28 · Session: S-005
- Priority: high
- Status: resolved (D-039)
- Notes: The charter keeps lore and rules in a separate claude.ai Project, in step through handoff files. The owner said the project is moving into the web project. If rules and lore move too, the handoff round trip (`exports/handoff/`, `tools/pack-claude-project.js`) is no longer needed for daily work, and the charter changes.

### Q-028: What should Mocking Strikes and Dread Presence compare, now that creature levels are power?
- Raised: 2026-12-28 · Session: S-005
- Priority: high
- Status: resolved (D-045)
- Notes: Mocking Strikes (Sword Base Tier 3) works on "targets below the user's level", and Dread Presence (Speech, Intimidator Tier 4) on "enemies of a lower level than the user". D-037 lowered most creature levels but not player levels, and neither text is in `docs/guide-changes.md`. For a player at the party level a creature was built for, they used to affect none of the 165 creatures; they now affect 13 of 26 Minions, 61 of 65 Standards, 52 of 57 Elites and 5 of 17 Bosses. One possible fix is to compare with the party level the creature was built for. Nothing is applied. The owner is unsure and wants to come back to it once the context is set up (2026-12-28).

### Q-029: What does an empty soul vessel cost, and should the apps have the other kits?
- Raised: 2026-12-28 · Session: S-005
- Priority: medium
- Status: resolved (D-040; the other kits moved to Q-032)
- Notes: D-036 says about 100 marks. On 2026-12-28 the Game Guide's soul shard text said 100, but its Kits and Workshops table still said 50. The same table lists a Field Crafting Kit, Trap Kit, Lockpicks, Forge and Enchanting Circle, which are not in `shared/items-data.js`, so shops can not sell them.

### Q-030: Which NPC Guide is the main one?
- Raised: 2026-12-28 · Session: S-005
- Priority: medium
- Status: resolved (D-041)
- Notes: The owner's Drive has "Primordium_NPC_Guide_2_0" with 97 creatures and "Primordium_NPC_Guide_2_0 (with 68 expansion creatures)" with all 165 the apps use. The 68 are the 17 families from Outlaws to Elementals of the Dahn.

### Q-031: Which of the older lore documents are canon?
- Raised: 2026-12-28 · Session: S-005
- Priority: high
- Status: resolved (D-044)
- Notes: The apps and guides hold little lore: race descriptions, creature family notes and map names. They name gods, artifacts and places (Avranahn's dagger, Eldrius's Greed Stone, a Dark Harvest) whose full descriptions are only in the owner's older Google Docs: "Nahn and Dahn" (several versions, the latest a GM version of 2022-09), "Lands of Primordium" (2022), "Primordium Races" (player and GM versions, 2022) and "Primordium Lore" (2021). None was in the handoff. Until the owner says which count, treat them as background, not canon.

### Q-032: Should the apps sell the other kits and workshops?
- Raised: 2026-12-28 · Session: S-005
- Priority: low
- Status: open
- Notes: The Game Guide's Kits and Workshops table lists a Field Crafting Kit (30 marks), Trap Kit (25), Lockpicks (10), Forge (10 per day, 1,500 to own) and Enchanting Circle (25 per day, 3,000 to own). The Codex table and adding the three kits to a shop by hand are in the apps. Still open: which shop types should stock them automatically.

### Q-033: Where should lore that only the GM may know be kept?
- Raised: 2026-12-28 · Session: S-005
- Priority: high
- Status: resolved (D-043)
- Notes: This repository is public and its files are published with the site, so players can read anything in it, `context/` included. Until the owner decides, no GM-only lore is written into the repository; it stays in the owner's private Google Docs.

### A-012: The guide updates of 2026-12-28 are finished
- Raised: 2026-12-28 · Session: S-005
- Risk if wrong: low
- Status: confirmed (the owner, 2026-12-28)
- How to verify: The owner confirms. The four guides were edited by another session until about 17:22 UTC and were unchanged at 17:37 UTC.

### Q-034: Which version is right where the older lore disagrees with the 2.0 guides?
- Raised: 2026-12-28 · Session: S-005
- Priority: medium
- Status: open
- Notes: Until decided, the guides win (D-044). (1) The realm: "Lands of Primordium" and the map say Aurau Imperian, the race documents and guides say The Imperial Expanse (Q-007). (2) Drune: the lore has rolling hills with small forests, the map has dry scrub inland (D-014). (3) The metal of Drune: Druinian in the lore, Druiniun in the guides. (4) The Scar's resources: Primordian Steel and Glass in the lore, PriSteel and PriGlass in the guides. (5) The Ashlands' resource is Magnion Glass in the lore; the guides have Pitch from the Ashlands, and the lore has Pitch from the Obsidian Coast. (6) Commetriun is "his" in the Kled text and "her" in the Nahn text. (7) Half-races are not in the 2.0 rules: are they still wanted? (8) The 2021 "Primordium Lore" note calls the Nahn of Madness Aushbreak and the Nahn of Art Sesaeteus; the later names Aubrekian and Sensaete are used here.

### A-013: Details of fighting untrained or unarmed that the owner has not ruled on
- Raised: 2026-12-30 · Session: S-007
- Risk if wrong: low
- Status: confirmed (D-065)
- How to verify: The owner confirms Claude's readings of D-051: an unarmed strike is a Basic ability, like every Tier 0 basic attack, so its Damage bonus is not multiplied; bonuses "with all physical weapons" (Gladiator) do not count for it; an untrained bow or crossbow uses its Tier 0 accuracy and can be reloaded; off-hand attacks and blocking with a shield still need training. The wording of the new lines on path tiers, untrained weapons and the unarmed strike in `docs/guide-changes.md` is also Claude's.

### A-014: Claude's readings and details in the rulings of S-008
- Raised: 2026-12-30 · Session: S-008
- Risk if wrong: low
- Status: unverified
- How to verify: The owner confirms or corrects each.
  - Shown to the owner without objection: a second ward from the same caster replaces the first; stacks and effects from before a ward keep hurting the HP behind it; if damage gets through a breaking ward, that hit can add its stacks; held and pinned are the same, stop moving and dodging too, and the Strength contest costs no action; the hands list (Bow, Crossbow, Mace and Spear were guesses).
  - Not shown before: a creature's armor uses the weapon tier in its stat block as its material tier; the bodies of clockwork, golems and the Gilded Thrall count like shell and can not be broken, while the Skeleton of Judgement's armor is worn; healing a downed character counts from 0 HP, so a potion always brings them back; being pushed or thrown out of melee range does not trigger the D6 strike; "revive outside combat" means downed, not dead; Held and Stunned are conditions Boss Resolve can end. The perk that lets a Warhammer be held in one hand is Heavy Grip (Juggernaut Path Tier 2).

### A-015: Claude's details in First Session
- Raised: 2026-12-30 · Session: S-009
- Risk if wrong: low
- Status: unverified
- How to verify: The owner tries `intro/` and confirms or corrects each. The example hero also has a shield, light armor and the Nimble trait (Trin bonuses in Agility, Perception and Speed), so blocking can be shown. The player chooses a defense before the enemy's damage is rolled (confirmed by the owner, D-067). In the practice fight the hero moves before acting, and the Wolf does not dodge. Leaving the Wolf's melee range costs the D6 alone (Q-035). The short lines on each screen and the stat examples are Claude's wording.

### Q-035: What does a creature add to the D6 strike when someone leaves its melee range?
- Raised: 2026-12-30 · Session: S-008
- Priority: high
- Status: open
- Notes: D-054 gives everyone one D6 strike with half the Damage bonus. Humanoids have a Damage bonus; the 113 other creatures have fixed damage instead. Claude's proposal: they add half the flat number of their basic attack, rounded down. It is already in every stat block, so nothing new is needed. Examples: Wolf +0, Dire Wolf +4, Ash Bear +7, Stone Golem +8, Titan of the Deep +7; the average is about +3. Until this is decided the GM rules say to roll the D6 alone.

### Q-036: Which creatures are mindless?
- Raised: 2026-12-30 · Session: S-008
- Priority: medium
- Status: open
- Notes: D-059 leaves mindless creatures out of "entity with knowledge". Nothing is marked in the data until the owner agrees. Claude's proposal, 17 creatures: Green, Purple, Clear and Lava Slime; Chaff Husk, Strawman; Frost, Stone, Storm, Fire and Greed Golem; Steel Pick, Combat Steel Pick; Skeleton, Disassembled Skeleton; Unjoined Mimic; Primordial Wisp. Could go either way, and keep a mind unless the owner says otherwise: Clockwork Warrior, Berserker, Tank and Titan, Forge Lord, Drowned Sailor, Withered Reaper, Scarborn Colossus. Not proposed: elementals ("a simple will"), wraiths, Skeleton Warrior ("some fragment of a warrior soul"), Keeper of Steel (Knowledge 2). The Faceless Prophet, Shifting Thing, Laughing Maw and Heart of the Scar already say they are immune to Calm, Anger and Fear stacks.

### Q-037: Do an enemy's weapon and shield have Condition too?
- Raised: 2026-12-30 · Session: S-008
- Priority: low
- Status: open
- Notes: D-053 covers worn armor only. Gladiator's Attack, Gladiator's Blow, Mocking Deflection and Guard Breaker (all Mace) also damage a target's weapon or shield. Claude's suggestion: the player rule, weapons 12 and shields 14, + 3 per tier. Not in the apps.

### Q-038: Add First Session to the charter?
- Raised: 2026-12-30 · Session: S-009
- Priority: low
- Status: resolved (D-068, charter v6)
- Notes: The charter names four apps, and only the owner changes it. The owner asked for First Session (D-066), so Claude suggests a charter v6 that names five.

### Q-039: What is the continent called?
- Raised: 2026-12-30 · Session: S-009
- Priority: medium
- Status: open
- Notes: The owner has no name for it yet and is still working on it (2026-12-30). The creation poem has a gap for it: "And the People of --- were born". Until there is a name, First Session leaves out that line and the one after it, which finishes its sentence. A name goes into `lore/creation-poem.md` and `intro/js/poem.js`.

### Q-040: Should six creatures' Quick actions stay out of the GM tool's tactics roll?
- Raised: 2027-01-01 · Session: S-015
- Priority: medium
- Status: resolved (D-074)
- Notes: The text of six Basic abilities says they are a Quick action: Crocodile (Submerge), Sand Crocodile (Submerge in Sand), Lava Roller (Roll-Up), Rift Stalker (Rift Step), Sky Elemental (Static Charge) and Wind Elemental (Updraft). The Codex leaves them out of the tactics roll; the GM tool can pick them as the main action, because every enemy ability counts as Standard until the data marks its type (D-008).

### Q-041: Can the handoff exporter be retired?
- Raised: 2027-01-01 · Session: S-015
- Priority: low
- Status: resolved (D-075)
- Notes: `tools/export-handoffs.js` was made for the separate claude.ai project, which is no longer used (D-039). `ARCHITECTURE.md` still calls its output the format reference.

### A-016: A laptop's own camera reads the code from a real phone
- Raised: 2027-01-01 · Session: S-014
- Risk if wrong: medium
- Status: unverified
- How to verify: On the published GM tool, Encounter → Scan characters, and hold up a phone showing ⋯ → Show QR code. Tested only with a made-up camera film (phone tilted, blurred, grainy). Glare, a very bright phone or a camera that can not focus up close could still get in the way; the file import is the fallback.
