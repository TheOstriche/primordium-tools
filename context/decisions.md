# Decision Log

## Replaced decisions, shortened
Full entries: `archive/decisions_through_D-046.md`.
- D-006 (before 2026-11-11): The owner commits; Claude never does. Superseded by D-038, and in effect again through D-046.
- D-038 (2026-12-28): Claude's changes reach the repository as pull requests the owner merges. Resolved Q-026. Superseded by D-046.

## D-001: Adopted the project-facilitator context structure
- Date: 2026-12-08 · Session: S-001
- Status: active
- Decision: The project's memory moves into `context/`, kept with the project-facilitator skill. The charter (charter_v1.md) was drafted from the repository's docs and confirmed by the owner. Context files point to the repository's authoritative sources instead of copying rules or data.
- Why: The owner wants one place that both Claude Code and the claude.ai Project can read to pick up where work left off. Pointing instead of copying keeps the repository's "one copy of everything" rule.
- Alternatives considered: Copying rules and map notes into the knowledge base (rejected: two copies would drift apart).
- Resolves: none

## D-002: Static web apps with no build step and no ES modules
- Date: before 2026-10-08 (imported) · Session: S-001
- Status: active
- Decision: Every app is plain HTML, CSS and scripts that set globals, loaded in order by each `index.html`, published with GitHub Pages.
- Why: The owner edits and publishes with GitHub Desktop, with nothing to install or compile, and the GM tool and map must open from a double-clicked file, which rules out ES modules. (source: `ARCHITECTURE.md`, "Why it is built this way")
- Alternatives considered: none recorded.
- Resolves: none

## D-003: One copy of every rule, table and piece of data
- Date: before 2026-11-11 (imported) · Session: S-001
- Status: active
- Decision: Rule tables live in `shared/core.js`, game data in `shared/primordium-data.js` and `shared/npc-data.js`, items in `shared/items-data.js`, components and colors in `shared/theme.css`. Apps never copy them.
- Why: The rarity list once existed six times and the tactics table twice; now a number changes in one place and every app follows, and the tests check they agree. (source: `ARCHITECTURE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-004: The Codex's look is the house style for every app
- Date: before 2026-11-11 (imported) · Session: S-001
- Status: active
- Decision: Shared colors and components live in `shared/theme.css`; app UIs use theme tokens only and work in light and dark. Map artwork colors are the one exception and live in `PAL` in `map/js/draw.js`.
- Why: One look across the tools, and light mode works everywhere. (source: root `CLAUDE.md`, `ARCHITECTURE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-005: Game text and lore come only from the owner
- Date: before 2026-10-08 (imported) · Session: S-001
- Status: active (where rules and lore are settled: superseded by D-039)
- Decision: Don't invent or reword rules; when a rule is unclear, ask. Never invent names or lore for the map. Rules and lore are settled in the Claude project and arrive as handoff answers.
- Why: The owner is the game's designer; the guides are the source of truth. (source: root `CLAUDE.md`, `map/CLAUDE.md`, `exports/handoff/README.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-007: GM combat screen principles
- Date: 2026-10-08 (imported) · Session: S-001
- Status: active
- Decision: Players run their own characters; the GM tool tracks only their HP (and downed/death clock), position, and what movement and initiative need. Enemy attacks are one flow (pick ability or roll tactics, pick target, roll, set defense, confirm). Prefer fewer, smaller controls.
- Why: Owner feedback after using the combat screen. (source: `gm/CLAUDE.md`)
- Alternatives considered: Tracking player stacks, conditions and attacks in the GM tool (rejected by the owner).
- Resolves: none

## D-008: The owner's GM rulings
- Date: 2026-10-08 and 2026-10-17 (imported) · Session: S-001
- Status: active
- Decision: The owner's rulings on diagonals, Boss turns, stack recovery, rounding, defeat at 0 HP, damage order, cooldowns, Boss budgets, race stat order, XP rounding, Boss Resolve and SE difficulty are recorded in `gm/docs/rules.md` under "GM rulings for the tool". That file is the record; it is not copied here.
- Why: Rulings the guides did not settle, decided by the owner for the GM tool.
- Alternatives considered: none recorded.
- Resolves: none

## D-009: The map is one data file; its detail is generated when drawing
- Date: 2026-11-12 (imported) · Session: S-001
- Status: active
- Decision: The world map is `shared/map/primordium-map.json`, with `map-data.js` generated from it. Stored data stays plain; trees, peaks, coast roughness, bridges, river mouths and fields are drawn from the data, seeded from each feature's id. Every change goes through `MapStore` and every outside input through `PrimordiumMap.shaped()`.
- Why: Changes show clearly in GitHub Desktop (one feature per line), the picture never shifts, and outside data can't break the app. (source: `ARCHITECTURE.md`, `map/CLAUDE.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-010: 1 map unit is 1 mile
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: The map's scale is 1 unit = 1 mile. The mainland is about 1,170 miles wide and 820 tall.
- Why: The owner's decision. (source: `map/docs/map-notes.md`, open world decision 10)
- Alternatives considered: none recorded.
- Resolves: none

## D-011: Borders follow one rule
- Date: 2026-11-12 · Session: S-001
- Status: active
- Decision: A border is a closed loop, or each end reaches the sea or another border, so every territory is outlined by borders and coast. A closed border `scar-line` runs just outside the Scar.
- Why: The owner asked for consistent borders. (source: `map/docs/map-notes.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-012: Lyra's Well is a large spring with one outlet
- Date: 2026-11-12 · Session: S-001
- Status: active
- Decision: Lyra's Well is a spring-fed lake (about 29 by 16 miles) with one feeder from Vira's Belt (`glacier-run`) and one outlet west to the sea (`well-west`), with an uneven shore. Which river leaves the Well was the app side's choice and is easy to change.
- Why: The owner said Lyra's Well is a large spring, and the old river layout wasn't realistic. Why the spring is there is still open (Q-008). (source: `map/docs/map-notes.md`, open world decision 1)
- Alternatives considered: The original layout with four rivers leaving the Well (replaced).
- Resolves: none

## D-013: A river runs into the Ashlands through a volcano gap
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: The Ashlands ring (`ash-ring`) is open on its north side, and `ash-run` flows through the gap into the crater lake. No river crosses Kato's Peaks.
- Why: The owner's wish. Where the crater's water goes is still open (Q-009). (source: `map/docs/map-notes.md`, open world decision 2)
- Alternatives considered: none recorded.
- Resolves: none

## D-014: Drune has sandy beaches over dry scrub
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: Drune is not all sand. `drune-sands` shows only within 22 miles of the sea (`shore: 22`), over `drune-scrub`. Scrub as the inland ground was the app side's choice.
- Why: The owner's decision. (source: `map/docs/map-notes.md`)
- Alternatives considered: All sand (the original; rejected by the owner).
- Resolves: none

## D-015: Roads follow fixed rules in tools/route-roads.js
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: Roads are laid over the ground by rule (round water and ranges, away from the Scar, few river crossings), merge where they head the same way, draw shared stretches once, and keep well away from or join a road within about 15 miles. Paths are offshoots joining the nearest road or path. A minor road exists only where it gives a real shortcut. Running the tool twice gives the same map; `--prune` (which deletes roads) runs only when the owner asks.
- Why: The owner asked for realistic pathways, then for no minor roads running alongside major ones. Minor roads should be path-of-least-resistance shortcuts. (source: `map/docs/map-notes.md`, `tools/route-roads.js`)
- Alternatives considered: Hand-bent roads (replaced by rule-laid ones).
- Resolves: none

## D-016: Villages and side paths populate the map
- Date: 2026-11-13 · Session: S-001
- Status: active
- Decision: A `village` settlement type, shown only from detail level lod2, and a `paths` list for side tracks were added; 170 unnamed villages were placed by rule, thick along rivers and roads, rare in the wastes.
- Why: The owner wanted the world to feel more alive. Their places are first guesses (A-004). (source: `map/docs/map-notes.md`)
- Alternatives considered: none recorded.
- Resolves: none

## D-017: New characters are made through a guided creation, with three ways to begin
- Date: 2026-12-26 · Session: S-002
- Status: active
- Decision: The sheet's Create a character offers three routes: answer questions (9 questions, then three suggested characters), choose for yourself (the same steps, without suggestions), or a blank sheet. Both guided routes share the same steps: race, background traits, skills, wealth and gear, last look. The questionnaire only fills in suggestions; every choice can still be changed.
- Why: The owner asked for a guided, mobile-friendly experience with a Morrowind-style questionnaire beside free browsing. One set of steps means one guide to maintain and no one is locked into a quiz result. The routes and their shape were Claude's proposal, built at the owner's request to get working; the owner has not reviewed the result yet.
- Alternatives considered: A quiz that creates the character outright (rejected: players would not learn why, or could not adjust); separate flows for each route (rejected: two guides to keep in step).
- Resolves: none

## D-018: Guide text both phone apps show moved to shared/guide-data.js
- Date: 2026-12-26 · Session: S-002
- Status: active
- Decision: Rules sections, race lore, skill summaries, the traits intro, and starting wealth moved word for word from `codex/codex-data.js` to `shared/guide-data.js`. The Codex keeps its other tables and the creature family notes.
- Why: The guided creation explains choices in the guides' own words, and D-003 allows one copy only.
- Alternatives considered: The sheet loading the Codex's file (rejected: one app depending on another's folder).
- Resolves: none

## D-019: Background traits are limited by group
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: A character takes at most one trait for each stat (boost or flaw), one age, one previous job, and one gameplay changing trait. Other traits have no limit. Traits that start a skill are "previous jobs" and all cost 2. The +3 Speed, Perception and Speech traits (Sonic, Perfectly Attuned, Politician) are removed. Soldier is now a previous job giving Base Tier 1 in one weapon skill; Gladiator costs 2 and gives +1 with all physical weapons. Each trait's `group` in `shared/primordium-data.js` holds this.
- Why: The owner: these were hard lines in the original design; +3 is too big a boost to start with; you can only have one extra skill point to start.
- Alternatives considered: none recorded.
- Resolves: Q-014

## D-020: Players never see target numbers or sure results
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: The guided creation's introduction (Stats and HP, Attempting an Action, Combat, Progression) gives examples of easier and harder tasks, never the numbers to beat or that a natural roll always passes or fails.
- Why: The owner: that leans into the GM's side.
- Alternatives considered: Showing the guide's Difficulty and Natural rolls entries (the first version; rejected by the owner).
- Resolves: none

## D-021: Starting wealth and starting equipment are separate rolls
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: One D4 sets marks. A separate D4, rolled with the GM, sets the condition of the equipment, and the GM decides what it includes after talking with the player. The app picks nothing for the player.
- Why: The owner: equipment needs the GM's context from talking to the player. This changes the guide's "One D4 roll sets both".
- Alternatives considered: One roll for both (the guide's old rule).
- Resolves: Q-015

## D-022: Skills and background traits are chosen together, in either order
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: One step with both sides. The player picks which to open first and switches freely. Either may be overspent, but both must be at 0 or more to go on.
- Why: The owner: understanding skills affects the choice of traits and the other way round.
- Alternatives considered: Fixed order, with overspending refused (the first version).
- Resolves: none

## D-023: Background trait costs rebalanced, and at most 6 traits
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: Fire, Frost and Shock Attuned cost 1; Dualist 1; Juggernaut 2; Spell Sword 3; Shifter 2; Lycan 4; Patron 2; Chaos Cursed 1; Young 2. Executioner works under 25% health. Liar stays at +1. Disdain for Magic, Disdain for Barbarism, Night Stalker and Bound Spirit are removed (Bound Spirit to be revisited, Q-020). A character has at most 6 traits. Normal rules out every other trait and all starting skill points, so its cost does not matter.
- Why: The owner's rulings on the proposal in Q-016. Chaos Cursed costs 1 because it can randomly make a character very powerful; Liar is a second Speech boost on top of a Speech trait; a total limit replaces a cap on points from flaws, since flaws share the group limits.
- Alternatives considered: Chaos Cursed free, Normal giving 2 points, Liar +3, Night Stalker +4, flaws capped at 4 points (all rejected by the owner).
- Resolves: Q-016

## D-024: The Avichai skill point trains a different magic from the player's own points
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: An Avichai may take a previous job. Their race's point is chosen separately and can not go to a magic the player's own 2 points went into.
- Why: The owner: they have the highest starting ceiling for magic, but should not start with Tier 3 of a magic by stacking.
- Alternatives considered: No previous job for Avichai (rejected by the owner).
- Resolves: Q-018

## D-025: Target numbers are only in the GM's rules, as suggestions
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: Extends D-020 to the Codex and the sheet's Out of combat roll. Difficulty numbers, natural 1 and 10 on checks, climbing, tracking, traps, stabilizing, persuasion margins and out-of-combat ability rolls were taken out of `shared/guide-data.js`. The suggested numbers are in `gm/docs/rules.md` under "Suggested target numbers (GM only)", marked as suggestions.
- Why: The owner: only the GM guide should have numbers that specific, and even there it must be clear they are suggestions.
- Alternatives considered: none recorded.
- Resolves: Q-019

## D-026: One flat Damage bonus, handed out among the strikes by the player
- Date: 2026-12-26 · Session: S-003
- Status: active (written in under D-027)
- Decision: Damage stat, weapon tier, and flat bonuses from traits, allies and enchantments add up to one Damage bonus. After rolling, the player hands it out among the attack's strikes, all on one or split. Armor comes off every strike. The same rule covers magic. It replaces the modifier per die.
- Why: The owner: it can be used in many more ways. It also needs no lookup by die and no rounding, while strikes and heavy armor keep their roles.
- Alternatives considered: the modifier per die with other rounding; one bonus and one armor subtraction per attack (rejected: heavy armor must counter many small hits, and each strike may have its own target); two numbers, full and half.
- Resolves: Q-017 in part (the rarity multiplier and the late-game drop are open, Q-022)

## D-027: How the Damage bonus is built, multiplied and shared
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: Damage bonus = damage stat + weapon or magic focus tier + path tier in the skill + bonuses that always apply. Rarity multiplies it: Rare x1.5, Epic x2, Legendary x3, Mythic x4. Quick abilities, reactions and strikes from perks get half. Temporary bonuses are added once per attack afterwards and are never multiplied; ability and trait texts now say "Damage bonus" or "temporary Damage bonus". An area attack shares the bonus among its targets. A critical hit's extra damage counts the bonus on that strike. The rules are in `shared/guide-data.js` (Damage) and `gm/docs/rules.md`; the numbers in `shared/core.js` (`RARITY_BONUS`, `abilityBonus`).
- Why: The owner's rulings on Claude's computations. The path tier keeps average damage per turn within about 7% of the old rule for weapons at every tier; without it, it fell 15 to 20% on the paths. x1.5 on Rares cut the number of clearly weakened Rares by about half.
- Alternatives considered: x2 for Rares (Rares would outgrow Epics), x2/x2/x3 for the top rarities, the full bonus to every area target (area Mythics would roughly double).
- Resolves: Q-022, and replaces A-001

## D-028: Magic focuses are one kind of item with tiers
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: "Magic focus" is a gear item: a wand, staff, orb, instrument, or anything held that magic can flow through. Its tier counts toward the Damage bonus of every magic. No special bonuses yet; enchantments can improve it.
- Why: The owner wanted casting items following the tiering system, kept simple to start. Casters had no item tier at all before.
- Alternatives considered: none recorded. Claude chose the prices (the same as a Mace), the weapon Condition, the existing materials, and that Mage merchants stock it.
- Resolves: none

## D-029: The two starting skill points go into two different skills
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: Neither starting point can be stacked on the other. A skill can start at Tier 2 at most, through a previous job (or the Avichai point) on top of one point. The questionnaire's "one skill or two" question was replaced with one about evenings in camp, which helps choose the second skill (Claude's wording, A-009).
- Why: The owner's ruling.
- Alternatives considered: a cap at Tier 2 with both points allowed in one skill (Claude's suggestion).
- Resolves: Q-021

## D-030: The rarity multiplier counts in the first phase only, and two texts changed for the Damage bonus
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: An ability that strikes over several phases, or is kept up, uses the multiplied bonus in its first phase and the plain bonus after that. Static Bolt adds static stacks equal to the number rolled on its die. Chain Lightning jumps by the number rolled (2 less each jump) and shares the bonus among its targets. Conductive Discharge adds the bonus once per discharge.
- Why: The owner agreed to Claude's fixes: otherwise Beam of Incineration would add up to +56 every phase without a card, Static Bolt would add about 18 stacks, and Chain Lightning would jump far more often.
- Alternatives considered: none recorded.
- Resolves: Q-023 in part

## D-031: Nineteen abilities changed to fit the Damage bonus
- Date: 2026-12-26 · Session: S-003
- Status: active
- Decision: Stronger: Legacy of War 4D20+30; Overcranked Shot 3D20; Unexpected Blade D8+3; Arc of Destruction, Sweeping Whirlwind and Fortified Siege Engine D20+5; World Cleaver's arc D20+20; Blood Reckoning D12+2; Battlefield Sweep D8+2; Aggressive Parry D20+10; Barbarian's Gambit and Stone Lance 2D20+5; Ground Pound D12; Piercing Shot D10+3; Shard Blast D12+3. Fewer bleeding stacks: Butcher Strike one per 8 damage, Leaping Chop and Cleaving Blows one per 12. Siege Wall counts the crossbow Damage bonus without path tiers.
- Why: The owner approved the whole list. These abilities had lost more than about 15%, or applied far more stacks, under the Damage bonus. Afterwards all of them are within 8% of their old damage except Legacy of War (83% on two targets, 96% on one).
- Alternatives considered: leaving Whistling Dagger and Blade Dash as they are (kept: they lose a point or two to the half bonus on Quick abilities).
- Resolves: Q-023

## D-032: The skills and background step opens straight away
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: Next from race goes straight to the skills and background step, open on skills, with the switch between the two. The "Where do you want to begin?" screen is gone. This refines D-022; the rest of it stands. The owner is happy with the questionnaire for now.
- Why: The owner: the extra screen is not needed.
- Alternatives considered: none recorded.
- Resolves: none

## D-033: Every tool leads back to the front page from its ⋯ menu, and the dice and cards fold away
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: "All Primordium tools" is the first entry of the ⋯ menu in the corner of the sheet, Codex, GM tool and map (`shared/tools-menu.js`). On the sheet's Overview, tapping the Dice or Cards heading folds that section; the phone remembers, and it is not saved with a character.
- Why: The owner wanted an easy way back from any tool, and a way to clear crowded screens.
- Alternatives considered: none recorded.
- Resolves: none

## D-034: Rulings on the night review: healing, Mythics, soul shards, phase length, Gravity Shift's direction
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: (1) A healer mending wounds between fights is intended; review item B3 is closed. (2) Mythics being hard to play without Tactics is intended, to push players toward Tactics; playing doubles burns the deck faster; B2 is closed. (3) Soul shards are not lost after a fight, but are only kept if the character has the right objects to hold them. (4) A phase is 6 to 10 seconds. (5) Gravity Shift moves a limited weight: nothing massive, and smaller things faster, while small things take much less fall damage. Its exact numbers are still open (Q-024).
- Why: The owner's answers to `exports/night-review-2026-12-27.md`.
- Alternatives considered: none recorded.
- Resolves: none

## D-035: Gravity Shift, Punishing Gravity, falling and phase length
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: Gravity Shift needs a won Knowledge contest against the caster, then moves the target by size: Tiny 30M, Small 20M, Average 15M, Large 7.5M, Huge and Massive not at all. Punishing Gravity moves its user by the same distances each phase, and the user takes the falling damage. Falling damage ignores armor and goes by size: Tiny none, Small 1D6 per 5M, Average 1D6, Large 1D8, Huge 1D10, Massive 1D12 per 2.5M; it stops growing at 50M. Hitting a wall counts as a fall for the distance left. A phase is about 6 to 10 seconds.
- Why: The owner approved the numbers and chose Knowledge because it is a spell. At real acceleration one phase was a fall of 180M or more.
- Alternatives considered: a Strength contest to resist.
- Resolves: part of Q-024

## D-036: Soul vessels, kept shards, and levels aligned to power
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: (1) An empty soul vessel costs about 100 marks and holds 15 soul shards (it was 10). (2) End combat and Full rest on the sheet never remove Soul Shards; the sheet shows how many the character has room for and warns above it, without deleting any. (3) Creature levels will be aligned to power, so Elites and Bosses rise. The owner wants to see a condensed scale before that is done (Q-025). (4) Trapping a Boss's soul takes the highest level of trap.
- Why: The owner: level was meant as a clean number that reflects power, and soul shards follow it.
- Alternatives considered: keeping levels and giving Bosses a multiple of the usual shards.
- Resolves: the soul shard part of Q-024

## D-037: Creature levels are power, on a condensed scale
- Date: 2026-12-27 · Session: S-004
- Status: active
- Decision: A creature's level is its power (HP, armor and damage together) divided by 5 on the measured scale, giving 1 to 26, the same for every role. HP, armor, damage and XP do not change; `partyLevel` keeps the party level each creature was built for, which sets its budget and XP. A fight is judged by adding up the enemies' levels (a Boss alone counts 1.5 times) against a table by party level, which replaces the SE budgets. The stack limit is level + 3 for players and creatures, and Chilled is always 3. A trapped soul gives one shard per level. Nineteen abilities have new level limits; only Trap of Unyielding Damnation can trap a Boss, and it executes above twice the level. A Boss raised by Reanimated Revenant has 25% HP and one turn a phase. Nexriad's Wrath rounds up. The Lycan trait names the player level for each Werewolf form.
- Why: The owner: level was meant as one clean number for power, and soul shards follow it. Condensing keeps the level limits in abilities small and loses no accuracy.
- Alternatives considered: the same scale uncondensed (1 to 123); dividing by 3, 4 or 6; keeping levels and giving Bosses extra shards.
- Resolves: Q-025, and the Boss part of Q-024

## D-039: Rules and lore are worked out in this project, the single source of truth
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: The "Primordium" project in Claude Code is where the owner works out rules and lore as well as the apps. The separate claude.ai Project is no longer a place where anything is settled, so nothing has to be carried between the two. Rules and lore still come only from the owner (the rest of D-005 stands). The package and instructions made for the claude.ai Project (W-008, W-010) are retired. `tools/export-handoffs.js` stays, because it documents every data format and the map app's change format.
- Why: The owner: "I want rules and lore to be worked out here as a single project source of truth."
- Alternatives considered: keeping rules and lore in the claude.ai Project, in step through handoff files (the setup until now).
- Resolves: Q-027

## D-040: An empty soul vessel costs 100 marks
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: 100 marks, holding 15 soul shards. The apps already say so, and so do both places in the Game Guide.
- Why: The owner: 100 is better. It settles the "about 100" of D-036 and the 50 that was in the Game Guide's table.
- Alternatives considered: 50 marks (the old price).
- Resolves: Q-029

## D-041: The NPC Guide with 165 creatures is the current one
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: "Primordium_NPC_Guide_2_0 (with 68 expansion creatures)" is the NPC Guide to work from. The copy with 97 creatures is not.
- Why: The owner's answer. It holds every creature the apps use.
- Alternatives considered: the copy with 97 creatures.
- Resolves: Q-030

## D-042: Added a style-voice module
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: `context/modules/style-voice_v1.md` holds how game text is written: exact names, wording rules, and what players are not told. It collects rules already recorded elsewhere and adds none.
- Why: The plan set it aside until lore writing moved into this project, which D-039 does.
- Alternatives considered: none recorded.
- Resolves: none

## D-043: GM-only lore is kept in this public repository
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: Lore that only the GM may know is written into the repository like everything else, in `lore/`. Players could read it there.
- Why: The owner's choice, made knowing that anyone can read the repository. It keeps everything in one place.
- Alternatives considered: the owner's private Google Docs (Claude's recommendation); a second, private repository.
- Resolves: Q-033

## D-044: The lore in the owner's Google Drive is brought in, and the 2.0 guides win over it
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: The newest version of each lore document is in `lore/` in the owner's words (gods, lands, half-races, creation poem). Where it disagrees with the 2.0 guides or the game data, the newer guides and data win until the owner says otherwise; the differences are in Q-034.
- Why: The owner said the Google Drive data is good to pull in, so that this project holds the full source of truth. That the guides win is Claude's reading, because they are four years newer.
- Alternatives considered: leaving the documents in Drive as unconfirmed background.
- Resolves: Q-031

## D-045: Mocking Strikes and Dread Presence stay as they are
- Date: 2026-12-28 · Session: S-005
- Status: active
- Decision: Both keep comparing the creature's level with the user's level. On the power scale of D-037 they now affect most Standards and Elites built for the party's level, and a few Bosses.
- Why: The owner, after seeing how many creatures each option affects: both are fine as is.
- Alternatives considered: only enemies below half the user's level (Claude's recommendation); only creatures built for a weaker party.
- Resolves: Q-028

## D-046: The owner commits every change with GitHub Desktop again
- Date: 2026-12-28 · Session: S-006
- Status: active
- Decision: Claude writes changes, context checkpoints included, into the owner's local copy of the repository and leaves them uncommitted. The owner reviews, commits and pushes them with GitHub Desktop. Claude makes no commits, pushes, branches or pull requests. Before writing, Claude checks that the local copy matches the main branch and that nothing uncommitted would be overwritten.
- Why: The owner prefers how it worked before the move: changes facilitated by the owner through GitHub Desktop. Claude can now reach the owner's local folder from the web project, which was the obstacle behind D-038.
- Alternatives considered: pull requests merged on GitHub (D-038, used for pull requests 1 to 3).
- Resolves: none; replaces D-038

## D-047: Path tiers have minimum character levels
- Date: 2026-12-30 · Session: S-007
- Status: active
- Decision: Path Tier 1 opens at character level 5, Tier 2 at 8, Tier 3 at 11, Tier 4 at 14. The minimum goes by the character's level, not by path, so from level 14 every path is limited only by skill points. Base tiers have no minimum. The levels are `PATH_TIER_LEVELS` in `shared/core.js`; the rule is in `shared/guide-data.js` (Leveling and XP) and `gm/docs/rules.md` (Path tiers). The sheet does not raise a path tier early; a saved character already above its level keeps its tiers and shows a warning.
- Why: The owner: nobody should rush to the end of a path, but later paths should have no limit. Before, a focused character finished a path by level 7, where the enemy budget expects level 15 or 16.
- Alternatives considered: tiers at 8, 11, 14 and 14; path tiers costing 2 points; keeping the pace and rebuilding the enemy budget.
- Resolves: review item B1 (the encounter table and creature levels: Q-024)

## D-048: Sneak and critical damage keep multiplying the dice and the Damage bonus
- Date: 2026-12-30 · Session: S-007
- Status: active
- Decision: No change. The extra damage of a sneak attack or critical hit counts the dice and the Damage bonus given to that strike, as in D-027.
- Why: The owner's choice, made with the numbers in view: the strongest sneak attack averages 307 at level 16, against 200 HP for a budget Elite.
- Alternatives considered: multiplying the dice only (Claude's recommendation); capping the extra at +100%.
- Resolves: review item B6

## D-049: The rarity multiplier uses the printed rarity
- Date: 2026-12-30 · Session: S-007
- Status: active
- Decision: "The multiplier always uses the rarity printed on the ability." An effect that raises or lowers an ability's rarity (Disoriented, Clarity of Mind, Mechanical Savant) changes the card it needs, not its damage.
- Why: The owner agreed. Otherwise being disoriented would make a character hit harder, and the two helpful effects would weaken the ally they help.
- Alternatives considered: multiplying by the changed rarity.
- Resolves: review item B7

## D-050: The five details of the Damage bonus are confirmed
- Date: 2026-12-30 · Session: S-007
- Status: active
- Decision: Defensive abilities count as reactions and get half the bonus. A failed strike can be given none of it. The bonus is never below 0. It rounds down once, at the end. The GM tool puts an NPC's whole bonus on its best strike.
- Why: The owner: all five are right as written.
- Alternatives considered: none recorded.
- Resolves: A-010

## D-051: Fighting without training or without a weapon
- Date: 2026-12-30 · Session: S-007
- Status: active
- Decision: Anyone can use a weapon's Tier 0 basic attack without training, with their normal Damage bonus. Anyone can make an unarmed strike: a Standard attack, one strike with D6, with Strength as its damage stat. The sheet offers the basic attack of each equipped weapon the character has not trained, and the unarmed strike. How the apps fill in the details is in A-013.
- Why: The owner. It uses attacks already written and leaves nobody without an attack. The D6 is the owner's own number.
- Alternatives considered: half the Damage bonus when untrained; training required; an unarmed strike of one or two D4s (Claude's suggestions); no unarmed strike.
- Resolves: review item D8

## D-052: Wards
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: A ward takes damage first; armor reduces what gets through. "Only one ward may exist from a caster at one time unless given a specific capacity through a perk or otherwise. A free or passive ward does not count as being cast from a caster." Wards from different casters stack. Conditions from before the ward stay; new stacks can not be applied while the ward absorbs the damage. Wards block magic, so a newly cast psychic attack has to get through first. Attacks from the side or behind go around a front ward; full-body wards, and wards with no size given, cover every side.
- Why: The owner's rulings, partly in their own words. Stacks come from damage to the actual character, and the ward absorbs that damage.
- Alternatives considered: none recorded.
- Resolves: review item D2 (readings: A-014)

## D-053: Armor an enemy wears has Condition
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: The player rule: 10 + 3 per material tier. At 0 the armor value is gone. Hide, scale and shell can not be broken. In the data, 26 creatures are marked `wornArmor`; the GM tool shows and tracks the Condition.
- Why: The owner's choice. The Mace and Warhammer abilities that damage armor had nothing to hit.
- Alternatives considered: none recorded.
- Resolves: review item D3 (readings: A-014; enemy weapons: Q-037)

## D-054: A strike when someone leaves your melee range
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: When someone leaves your melee range by their own movement, you may use your one reaction for one D6 strike with any melee weapon or bare hands, with half the Damage bonus. You then can not dodge or block that phase. Dangerous Reach stays separate: it triggers when someone enters reach.
- Why: The owner: "Go with option 1." Twelve abilities and creatures avoid movement reactions that nothing defined.
- Alternatives considered: none recorded.
- Resolves: review item D4 (what creatures add: Q-035)

## D-055: Cover
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: Ranged weapons lose 20% accuracy against someone in cover, and they get +2 to dodge spells that need a clear line to them.
- Why: The owner's choice.
- Alternatives considered: none recorded.
- Resolves: review item D6

## D-056: Invisible works like hiding
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: Enemies must win a Perception contest before targeting an invisible character. Its first attack is a sneak attack and ends the invisibility.
- Why: The owner's choice.
- Alternatives considered: none recorded.
- Resolves: review item D7

## D-057: Two weapons and two hands
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: "If the ability is specifically offhand it uses offhand bonus. If the ability uses both weapons and is written clearly as both, take the average rounded down of the two." Everything else uses the main hand. Two hands: Greatsword, Battle Axe, Warhammer (one with a perk), Bow, Crossbow. One hand: Sword, Dagger, One Handed Axe, Mace, Spear. A weapon on the sheet can be marked as held in the off hand; `handOf` in `shared/core.js` reads which hand an ability uses.
- Why: The owner's words for the bonus. The hands list was shown to the owner without objection.
- Alternatives considered: none recorded.
- Resolves: review item D9 (hands: A-014)

## D-058: Gear wears out
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: A failed strike costs the weapon 1 Condition. A critical hit against you costs your armor 1.
- Why: The owner's choice. Before, only three creatures damaged gear, so repairs hardly mattered.
- Alternatives considered: none recorded.
- Resolves: review item D10

## D-059: An entity with knowledge is anything with a mind
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: Animals such as wolves count. Mindless creatures, such as slimes and strawmen, do not. No creature is marked mindless until the owner approves a list (Q-036).
- Why: The owner's choice.
- Alternatives considered: none recorded.
- Resolves: review item D11

## D-060: Ranges of the basic spells
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: 5M: Flames, Unyielding Flames, Frost, Biting Frost, Spark, Surging Spark. 10M: Scorching Blast, Cold Snap, Lightning Bolt, Soul Barrage, Soul Tear. Scorching Blast's description no longer says "melee range", which would contradict its 10M.
- Why: The owner's choice.
- Alternatives considered: none recorded.
- Resolves: review item D12

## D-061: Reach of melee weapons
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: Spear, Greatsword, Battle Axe and Warhammer reach 2M. Every other melee weapon, and an unarmed strike, reach 1M.
- Why: The owner's choice.
- Alternatives considered: none recorded.
- Resolves: review item D13

## D-062: Held, pinned and stunned
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: Held or pinned: "Can fight, can not use channel abilities, can not block. Single strength challenge each phase they are pinned." Stunned: unable to act, as Soul Tear says.
- Why: The owner's words.
- Alternatives considered: none recorded.
- Resolves: review item D14 (readings: A-014)

## D-063: Coming back from being downed
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: 0 HP and below count the same. In a fight, an adjacent ally can use a potion to bring each character back once; Deep Healing works at range with no limit, within the 3 phases. A hit on a stabilized character restarts the clock with the phases that were left. "Outside of combat a healer can revive a character to standard functional status." The sheet has Stabilized and Potion used; the GM tool no longer lets ordinary healing bring someone back.
- Why: The owner: "That works." Before, a downed player sat out the fight until the party had Restoration Base Tier 4.
- Alternatives considered: none recorded.
- Resolves: review items D15 and M8 (readings: A-014)

## D-064: Flame stack and bleed stack are the only names
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: They replace fire stack, bleeding stack and blood stack in all 44 places. Wording only.
- Why: The owner's choice: one name for one thing. The apps already used Flame and Bleed.
- Alternatives considered: none recorded.
- Resolves: the shared stack names in section 2 of the review

## D-065: The encounter table and creature levels stay, and the unarmed details are right
- Date: 2026-12-30 · Session: S-008
- Status: active
- Decision: No change to either after D-047. The four details in A-013 are confirmed.
- Why: The owner chose "Both are fine", knowing that 6 of 165 creatures would drop a level and that fights at party levels 5 to 8 play slightly easier than their label. Calculated, not playtested.
- Alternatives considered: rebuilding the 5 to 8 row and the six levels.
- Resolves: Q-024, A-013

## D-066: A first session walkthrough, shown on the GM's laptop
- Date: 2026-12-30 · Session: S-009
- Status: active
- Decision: A new page, First Session (`intro/`), introduces the game to new players while they make characters on the phone sheet. It teaches a little and then pauses for the phones; its examples are live (dice, cards, a grid); it ends with a practice fight, a Trin with a sword against a Wolf; it opens with the creation poem and the world map; it runs about 15 minutes, with sneaking, resting and leveling up as optional screens at the end.
- Why: The owner asked for it, and chose each point when Claude asked ("Pause as we go. Live works great. That makes sense. Both works. 15 is best."). Showing the poem and the map to players is part of that choice.
- Alternatives considered: teaching everything before anyone makes a character; still pictures; 30 minutes with the extra topics included.

## D-067: A dodge or block is declared when you are told you are the target
- Date: 2026-12-30 · Session: S-010
- Status: active
- Decision: A player declares a dodge or block when told they are being targeted, before any attack or damage is rolled.
- Why: The owner: "They must declare those when they are told they are being targeted." The guides did not say. "Before any attack or damage is rolled" is Claude's reading of that.
- Alternatives considered: choosing after seeing the damage.

## D-068: First Session ends with a conclusion and an exit, and is the fifth app
- Date: 2026-12-31 · Session: S-011
- Status: active
- Decision: First Session has a conclusion with an exit button before the extras, and an exit button again at the end of the extras. It joins the charter as the fifth app (v6).
- Why: The owner: "that first session walk through is really good, but it is missing any conclusion." The owner had been told it would join the charter if they liked it. That the exit leads to the front page, and the words of the two closing screens, are Claude's choice.
- Alternatives considered: none recorded.
- Resolves: Q-038

## D-069: The GM tool has ready-made battle maps, 30 × 20 squares
- Date: 2026-12-31 · Session: S-012
- Status: active
- Decision: The GM tool comes with a large group of ready-made maps with simple backgrounds. 1 square stays 1M. A standard map is 30 × 20 squares, a large one 45 × 30, and a new encounter starts at 30 × 20.
- Why: The owner asked for the maps and for a good standard size based on similar tools. The sizes are Claude's choice from that research, and the owner can change them: printed battle mats are commonly 24 × 30, online maps commonly 20 × 20 to 30 × 20, and about 50 × 50 is the most that stays quick. 30 × 20 also fits a laptop screen and leaves room for 10M spells, the most common range in the game's data.
- Alternatives considered: keeping 24 × 16; 50 × 50 as the standard (too small to read on a laptop); free map pictures from the internet (their licenses rarely allow a public repository).

## D-070: The character sheet has three tabs, and Gameplay holds the whole session
- Date: 2027-01-01 · Session: S-013
- Status: active
- Decision: After a playtest, Overview is renamed Gameplay and the sheet has three tabs: Gameplay, Sheet, Abilities.
  - Gameplay has switches at the top for the dice and the cards, and the cards have the switch that starts combat; the old standard and combat switch is gone. The Damage bonus is shown with the equipped items. Card assignment takes its old place. Under Equipped come marks, then the rest of the inventory, then notes. A note is made and added like an inventory item.
  - Sheet shows the race's description (height and the rest), and its order ends with Health and armor, Resistances, Skills, Background traits. Skills no longer has its own tab.
  - Abilities ends with a short explanation and a link that opens the Codex in a new tab.
- Why: The owner: moving from place to place was difficult in the playtest. The goal is a highly usable phone screen with little clutter, where features are easy to remove and add for each session. Skills belong beside the level, because raising a level means spending a point.
- Claude's details, which the owner can change: HP, stats, effects and rests now work at any time, since a player using real cards has no combat switch. Turning Combat off ends the combat, and asks first if that would clear something. Card assignment stays when Cards is off, and folds away. A trained weapon that is not equipped no longer shows a Damage bonus. Magic is listed by skill under Equipped. Old notes become one note called "Earlier notes".
- Alternatives considered: none recorded.
- Resolves: none. Replaces the folding of the dice and cards in D-033; the rest of D-033 stands.

## D-071: Characters are scanned into the GM tool by QR code
- Date: 2027-01-01 · Session: S-014
- Status: active
- Decision: The character sheet shows a character as a QR code (⋯ → Show QR code), and the GM tool reads it with the laptop's camera (Encounter tab → Scan characters). A scan adds the character to the party and the encounter, or updates it if it is already there. The backup file import stays as a fallback.
- Why: The owner asked whether the sheets could connect to the GM tool this way, and said yes to the plan.
- Claude's details, which the owner can change: the code carries the name, race, level, maximum HP, armor and stats, the same numbers a file import gives; current HP, items and notes stay on the phone. The button is in the ⋯ menu, to keep the tabs uncluttered (D-070). A scan counts at once, without a question first. A player typed in by hand under the same name is taken over. A fight in progress keeps its numbers.
- Alternatives considered: packing the whole character into the code (a much finer code, hard for a laptop camera); the browser's own QR reader (missing in Chrome and Edge on Windows, so the tool brings a small free library, jsQR).
- Resolves: none.

## D-072: Structure review: the safety fixes and the readable data file come first
- Date: 2027-01-01 · Session: S-015
- Status: active
- Decision: Of the six steps in Claude's structure review, steps 1 and 2 are done now. Step 1: a damaged character can no longer stop the sheet from opening the others, and the tests notice when a perk used by the Damage bonus is renamed. Step 2: `shared/primordium-data.js` has one ability, perk, race or trait to a line.
- Why: The owner asked for a senior developer's look at the whole project before other work goes on, and picked these two steps. They protect the players' characters, and they make every later change easy to review in GitHub Desktop.
- Claude's details, which the owner can change: a wrong value in a damaged character is put right and its sound entries are kept. A character that still can not be shown is left out of an import, by name; one already on the phone stays listed as damaged, and stays in backups until the player deletes it. A damaged saved hand of cards is dealt again.
- Steps 3 to 6, not decided yet: rules as data fields, one combat rulebook, shared parts, tidying. The review: https://claude.ai/artifact/MqXCbdYBnfyVbNib6vsegg
- Alternatives considered: all six steps one after another; the safety fixes alone.
- Resolves: none.

## D-073: The apps use stored rules, never the wording
- Date: 2027-01-01 · Session: S-016
- Status: active
- Decision: Step 3 of the structure review. What an ability, perk, trait or humanoid does to the numbers is stored beside its text, and the apps use only that. Rewording a text can not change the math.
- Why: The owner said yes to the step. Before it, a new wording could switch a Damage bonus off without anyone noticing.
- How it was done: the stored rules were filled in from today's texts, and every result for all 660 abilities and perks, 58 traits and 52 humanoids was the same before and after. No game text changed.
- Claude's details, which the owner can change: the tests fail when a text and its stored rules say different things, so a slip is caught on either side. The GM tool now also shows the smaller bonus of an ability that lasts for later phases, as the sheet does. Two texts are still read while running: the combat skill a GM types for a custom creature, and the traits of characters saved before this change, so those characters keep their numbers.
- Alternatives considered: none recorded.
- Resolves: none.

## D-074: Six creatures' Quick actions are not rolled as their main action
- Date: 2027-01-01 · Session: S-016
- Status: active
- Decision: The GM tool stops picking Quick actions in the tactics roll, as the Codex does. Marked Quick in the data: Crocodile (Submerge), Sand Crocodile (Submerge in Sand), Lava Roller (Roll-Up), Rift Stalker (Rift Step), Sky Elemental (Static Charge), Wind Elemental (Updraft).
- Why: The owner's ruling. Their own text says they are Quick actions, and one of them says the creature can not attack that turn.
- Alternatives considered: none recorded.
- Resolves: Q-040. Updates one point of D-008: an enemy ability is Standard unless the data marks it.

## D-075: The handoff exporter is retired
- Date: 2027-01-01 · Session: S-016
- Status: active
- Decision: `tools/export-handoffs.js` is removed. It wrote files for the old claude.ai project, which is no longer used (D-039).
- Why: The owner agreed to retire it.
- Claude's detail: its descriptions of the data formats are kept in `docs/data-formats.md`, and the charter (v7) points there.
- Alternatives considered: none recorded.
- Resolves: Q-041.

## D-076: One shared set of combat rules
- Date: 2027-01-01 · Session: S-017
- Status: active
- Decision: Step 4 of the structure review. Initiative, damage, dodging, stacks, recovery and dying are worked out in one file, `shared/combat-rules.js`, and the GM tool, the sheet and First Session all use it. A new combat ruling is made there once.
- Why: The owner said yes to the step. Each app had its own copy, so a ruling could reach one and miss another.
- How it was done: no rule changed. 400 random fights in the GM tool, 1,500 practice fights and 3,000 characters with stacks gave exactly the same results before and after.
- Claude's details, which the owner can change: the accepted difference stays (the sheet makes recovery easier after each roll, the GM tool after each phase), and perks that bend a rule for one character stay with the sheet. The tests fail if an app gets its own copy of these rules again. The short texts in First Session and the GM tool still say the rules in their own words, so read them when a rule changes.
- Alternatives considered: none recorded.
- Resolves: none.

## D-077: Shared parts for the apps' screens
- Date: 2027-01-01 · Session: S-018
- Status: active
- Decision: Step 5 of the structure review. Code that was written more than once is now written once. The GM tool and the map share the code that builds their screens (`shared/elements.js`); the map drawing moved to `shared/map/`, where the map and First Session both use it; which weapons are two-handed and the stat behind each skill's damage come from one place; the GM tool has one creature search and one stat block (`gm/js/creature-parts.js`); its Combat tab is split into six files; and the QR reader loads only when Scan characters is opened.
- Why: The owner said yes to the step, so that new features are easier to add.
- What the owner can see: the details in the Encounter tab's creature list look like the Reference tab's; the Reference search also finds creatures by ability and looks the same as the other; error messages stay on screen for 7 seconds in the GM tool and the map. No rule, number or game text changed.
- Claude's details, which the owner can change: the 7 seconds. The Codex keeps its own table of the default deck, because it is guide text; a test checks that it agrees with the deck.
- Alternatives considered: none recorded.
- Resolves: none.

## D-078: Tidying, and the structure review is finished
- Date: 2027-01-01 · Session: S-019
- Status: active
- Decision: Step 6, the last of the structure review (D-072). Out-of-date notes are corrected, the tests run several at a time (about 9 seconds instead of 18), and superseded note files in `context/` are removed once their copies are in `context/archive/`. No rule, number or game text changed.
- Why: The owner said to go ahead on tidying up.
- Left alone: the owner's map notes (`map/docs/map-notes.md`), which change only when the owner says so, and `docs/guide-update-brief.md`, kept as a pattern.
- Alternatives considered: none recorded.
- Resolves: none.
