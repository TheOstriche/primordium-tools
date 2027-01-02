# The data formats

What every stored field means, for whoever edits the data. The data itself is in the files named below. After a change, run
`node tools/test.js`; it checks most of these rules.

Game text, names and lore come from the owner. Never invent or reword them.

## The `rules` field: what the apps act on

The apps never read a rule out of a sentence. What an ability, perk or trait does to the numbers is stored beside its text as
`rules`, so the text can be reworded without changing the math.

An ability or perk (in `shared/primordium-data.js` → `skills`). Every part is optional; leave out what does not apply.

| Part | What it holds |
|---|---|
| `bonus` | `true` when it strikes with the Damage bonus. A perk has it only when it grants a strike of its own. |
| `attack` | Abilities: the strike dice, `{ "strikes", "dice", "sides", "flat" }`, plus only when they apply `"ap": n`, `"ignoreArmor": true`, and `"area": true` (several targets). The GM tool rolls them. |
| `hand` | `"off"` (uses the off hand's bonus) or `"both"` (the average of both hands). Left out: the main hand. |
| `firstPhaseOnly` | `true` when its rarity multiplier counts in the first phase only. |
| `statTwice` | `true` when its damage stat counts twice in the Damage bonus. |

A trait (in `traits`):

| Part | What it holds |
|---|---|
| `effects` | `[{ "stat": "STR", "add": 1 }]` or `[{ "maxhp": 10 }]`, applied to the sheet. |
| `noSkillPoints` | `true`: the character starts with no skill points and takes no other trait. |
| `startSkills` | Skills it can start at Base Tier 1, `["Fire Magic", …]`; the player picks one. `"weapons"`: any weapon skill. |
| `bonus` | `{ "add": 1, "skills": ["Fire Magic"] }` or `"skills": "weapons"`: always added to the Damage bonus with those skills. |

A humanoid creature has `combatRules` beside its `combatSkill` text: `{ "options", "baseTier", "pathTier", "stat", "weaponTier", "wantPath" }`.
`options` lists skill names, `"weapons"`, or `"magic"`; `wantPath` is the path its text names, if any.

**When you add or change a text:** run `node tools/format-data.js --read`. It fills in the rules from the text, lists every one it
changed, and lays the files out. Check that list. `node tools/test.js` fails when a text and its rules say different things. If the
new wording is right but the reader can not understand it, keep the stored rules and add the text to `CONFIRMED` in `tools/lib/read-rules.js`.

## Skills (`shared/primordium-data.js` → `skills`)

| Field | What it holds |
|---|---|
| `name` | Unique. The GM tool matches humanoid combat skills by this name. |
| `group` | `Physical`, `Mental`, `Attribute`, `Other`. Physical skills are weapons (and Shield); Mental are magic schools. |
| `intro` | One sentence describing the skill. |
| `base` | `{ "0": [...], "1": [...], "2": [...], "3": [...], "4": [...] }`: Tier 0 (free with the skill) and Base Tiers 1–4. All five keys, every skill. |
| `paths` | `{ "<Path name>": { "1": [...], "2": [...], "3": [...], "4": [...] } }`: two to four paths, each with Path Tiers 1–4. A character picks one path after Base Tier 4. |

#### One entry (ability or perk)

| Field | What it holds |
|---|---|
| `kind` | `"ability"` or `"perk"`. |
| `name` | Unique within the skill. Some names are read by the code; renaming those turns their rule off. |
| `desc` | The flavor description. |
| `usage` | What it does, in the Skill Guide's wording. Dice like "2D6+3" become tappable rolls in the Codex; the strike dice and bonuses the apps use are in `rules`. |
| Damage wording in `usage` | Never write the ability's Damage bonus or its rarity multiplier into the text: the apps add both. Say **"+N Damage bonus"** for one that always applies (it is multiplied) and **"+N temporary Damage bonus"** for one with a condition or a time limit (added once per attack, never multiplied). An ability that strikes again in later phases and is Rare or above ends with "The rarity multiplier counts in the first phase only." One that uses no bonus says "(gains no Damage bonus)". The words "attack bonus", "modifier" and "bonus damage" are not used for damage (the test checks). |
| `type` | Abilities only: `Standard`, `Quick`, `Defensive`. |
| `rarity` | Abilities only: `Basic`, `Common`, `Uncommon`, `Rare`, `Epic`, `Legendary`, `Mythic`. |
| `rules` | Optional. What the apps act on (above). |
| `effects` | Optional. Changes the sheet applies automatically when the tier is gained; the text should still say it. Each one of: `{ "stat": "STR", "add": 1 }`, `{ "maxhp": 10 }`, `{ "armor": 1 }`, `{ "maxhpPerStat": "STR", "per": 5 }` (HP per point of a stat). |

Some perks are looked up by name (`tools/lib/data-links.js`); `tools/test-data.js` fails if one of them is renamed.

## Races (`shared/primordium-data.js` → `races`, keyed by name)

| Field | What it holds |
|---|---|
| `hp` | Starting HP (whole number). |
| `stats` | Six starting stats as a list, always in this order: Strength, Agility, Knowledge, Speed, Perception, Speech. |
| `traits` | The racial specials as text lines (shown on the sheet and in the Codex). |
| `armor` | Optional: natural armor (added to the sheet's armor total). |
| `resist` | Optional: resistances as text, e.g. `["Frost 25%"]`. |
| `freeMagicPoint` | Optional `true`: the sheet adds a skill point for a magic skill. |
| `choice` | Optional `true`: the race picks stat bonuses. **Only Trin is handled**: the sheet shows its three +1 choices and `shared/character-rules.js` applies them, both by the name "Trin". A new race with a choice needs code. |

Codex lore for each race, in `raceLore` (keyed by the same name): `id`, `common`, `roles`, `country`, `population`, `deity`, `appearance`, `desc`. Every race needs one (the test checks).

## Background traits (`shared/primordium-data.js` → `traits`)

| Field | What it holds |
|---|---|
| `name` | Unique. |
| `category` | `Physical`, `Mental`, or `Major`. |
| `group` | `Strength`, `Agility`, `Knowledge`, `Speed`, `Perception`, `Speech`, `Age`, `Previous job`, `Other`, `Gameplay changing`. **A character may take only one trait from each group, except "Other"** (no limit). A trait that only changes a stat is in that stat's group; one that only changes HP is "Age"; one that starts a skill is "Previous job" (all cost the same); a `Major` one is "Gameplay changing". No trait raises a stat by more than 2. |
| `cost` | Whole number. Negative costs grant points. A character spends 2 at creation. |
| `effect` | The text players see. |
| `rules` | Optional. What the sheet applies automatically (above). Without it the trait is shown but changes no number. |

## Creatures (`shared/npc-data.js`)

| Field | Required | What it holds |
|---|---|---|
| `name` | yes | Unique across all creatures. Never put numbers in a name; the GM tool numbers copies in combat ("Wolf 2"). |
| `family` | yes | An existing family or a new one. A new family also needs a family note (`creatureFamilies` in `codex/codex-data.js`). |
| `role` | yes | `Minion`, `Standard`, `Elite`, `Boss` |
| `level` | yes | The creature's power as a whole number, 1 or more, worked out from HP, armor and damage (`powerLevel` in `gm/js/rules.js`; section 10 of `gm/docs/scaling.md`). The test fails if it does not match; it prints the right number. |
| `partyLevel` | yes | The party level it was built for, 1 or more. Sets its budget and XP. |
| `tactics` | yes | `Basic`, `Fair`, `Good`, `Great`, `Excellent`, `Mythic`: the row of the D20 tactics table that picks its ability each turn. Elites and Bosses need at least Fair. |
| `hp` | yes | Whole number, or `null` for a creature with no HP (then `specialHp` is required). |
| `armor` | yes | Whole number (0 for none). Subtracted from each strike against it. |
| `wornArmor` | no | `true` when its armor is worn, so it has Condition (10 + 3 per tier of its gear) and can break. Leave it out for hide, scale, shell, and metal or stone bodies. |
| `size` | yes | `Tiny`, `Small`, `Average`, `Large`, `Huge`, `Massive` |
| `alignment` | yes | As the NPC Guide writes it. In use: `Neutral`, `Chaotic-Neutral`, `Lawful-Evil`, `Neutral-Evil`, `Lawful-Neutral`, `Chaotic-Evil`. |
| `stats` | yes | All six, in this order: `{ "STR": 0, "AGI": 0, "KNO": 0, "SPD": 0, "PER": 0, "SPE": 0 }`. Whole numbers. |
| `xp` | yes | Role multiplier × (20 + 6 × partyLevel), rounded to a whole number with halves rounded up (6.5 → 7, 9.5 → 10). Multipliers: Minion 0.25, Standard 1, Elite 3, Boss 10. |
| `attributes` | yes | Passive traits as text, or `"None"`. |
| `description` | yes | What sets it apart, or `"Standard"` for a family's plain version. |
| `abilities` | unless humanoid | A list of abilities (below). |
| `turnsPerPhase` | Bosses only | `2`. Every Boss has it; no one else does. |
| `humanoid` | humanoids only | `true`: fights with player skills instead of fixed attacks; has `combatSkill` and no `abilities`. |
| `combatSkill` | humanoids only | The text shown, in this pattern: `"Combat skill: <skills>. Skill tier: Base Tier <n> (or <Path> Tier <n>). Damage stat: <n> (<Strength, Agility, or Knowledge>). Weapon tier: <n>. Uses that skill's abilities up to <tier>, of rarity up to <rarity> (its tactics), with <Tier 0 basic attack or Base Tier 3 upgraded basic attack>."` Magic schools may be shortened to Fire, Frost, Shock, Restoration, Alteration, Sensory, or Soul Rifting. |
| `combatRules` | humanoids only | The same facts for the GM tool (above). |
| `specialHp` | no-HP creatures only | The rule for destroying it. Repeat the same text in `attributes`. |

#### One ability

| Field | Required | What it holds |
|---|---|---|
| `name` | yes | Unique within this creature. |
| `rarity` | yes | `Basic`, `Common`, `Uncommon`, `Rare`, `Epic`, `Legendary`, `Mythic`. Give it an ability at each rarity its tactics can roll: Basic: Basic; Fair: Basic/Common/Uncommon; Good: Basic/Common/Uncommon/Rare; Great: Basic/Common/Uncommon/Rare/Epic; Excellent: Common/Uncommon/Rare/Epic/Legendary; Mythic: Uncommon/Rare/Epic/Legendary/Mythic. |
| `type` | no | `"Quick"` or `"Defensive"`. Left out: Standard. The tactics roll picks only Standard abilities. |
| `text` | yes | The NPC Guide's wording. Strikes are always written "<n> Strike(s) <dice>D<sides>+<flat>.", for example "1 Strike D10." or "2 Strikes 2D12+9 to all entities within 3M. 2AP." |
| `attack` | for strike damage | `{ "strikes", "dice", "sides", "flat" }` matching the text exactly, plus only when they apply: `"ap": n` (text says "<n>AP"), `"area": true` (more than one target: all entities, within <n>M, up to <n> targets, an arc, a line), `"ignoreArmor": true`. Leave it out when there is no strike. |
| `cooldown` | only if not the default | Phases it waits after use. Defaults: Rare 1 phase, Epic 2 phases, Legendary 3 phases, Mythic once per combat; Basic to Uncommon none. A number, or `"combat"` for once per combat. |

## Items (`shared/items-data.js`)

| Key | What it holds |
|---|---|
| `priceNote` | The note under the Codex's Prices table. |
| `materials` | `{ "name", "tier" (0–7), "kind" ("metal", "wood", "stone", or "glass"), "condition" (optional multiplier: 1.5 or 0.5), "notes" }`. An item made of a material has its tier. Wood (Oak) is offered only for gear marked `wood`. |
| `gear` | `{ "name", "category" ("weapon", "shield", "armor", or "ammo"), "prices": [8 numbers, Tier 0 to Tier 7], "wood" (optional: can be Oak), "weight" ("light" or "heavy", armor only), "set" (armor sold as a full set), "bundle" (ammunition count, e.g. 20) }`. Items with the same prices share a row in the Codex. |
| `condition` | Starting Condition by category: `{ "start", "perTier" }`. Ammunition has none. |
| `armorValue` | Armor a full set gives, by weight: `{ "start", "perTier" }`. |
| `selling` | `rate` (what merchants pay, as a share of value), `hagglerPerk` (the perk name the sheet looks for), `hagglerBuy` and `hagglerSell` (price multipliers with that perk). |
| `consumables` | `{ "name", "effect", "price" }`. Dice in the effect ("2D6") become tappable rolls in the Codex. |
| `other` | Anything else a shop can sell by name: `{ "name", "price", "sell" (optional fixed buy-back price), "notes" }`. |
| `gearTiers` | Which gear tiers shops stock at each party level: `{ "levels": [from, to], "common": [tiers], "rare": [tiers] }` (Game Master's Guide, Rewards). |
| `shopTypes` | `{ "Type": { "stock": [item names from gear, consumables, or other], "maxTier" (optional cap) } }`. What Auto-fill puts in each kind of shop. |
| `stockQty` | How many of each Auto-fill stocks: `[fewest, most]` by gear category, `consumable`, and `other`. |
| `rareChance` | Chance (0–1) that Auto-fill also stocks each item at a rarer tier. |

- Weapon names (`Dagger`, `Spear`, `One Handed Axe`, `Mace`, `Bow`, `Sword`, `Battle Axe`, `Crossbow`, `Greatsword`, `Warhammer`, `Magic focus`) become the sheet's weapon type when bought; they should match the sheet's weapon types (`Sword`, `Dagger`, `One Handed Axe`, `Mace`, `Spear`, `Greatsword`, `Battle Axe`, `Warhammer`, `Bow`, `Crossbow`, `Magic focus`, `Other`).
- Every name in a `shopTypes` stock list must be a gear, consumable, or other item. `tools/test-items.js` checks this.
- `selling.hagglerPerk` (`Haggler`) must be the perk's exact name in the Skill Guide .
- Shop links carry item names, not prices: renaming an item breaks links made before the change (links are made fresh for each visit, so this rarely matters).

## Rules text (`shared/guide-data.js` → `rules`) and tables (`codex/codex-data.js` → `tables`)

| Field | What it holds |
|---|---|
| `id` | Unique short id (letters and dashes); search links to it. |
| `title` | The section heading. |
| `group` | `Character`, `Combat`, `World`: which part of the Rules tab it is under. |
| `entries` | A list of `["Term", "Text"]` pairs. Dice in the text ("2D6") become tappable rolls. |

| Table | Each row |
|---|---|
| `deck` | `{ "rarity", "cards", "mapping", "pip" }`: the default card for each rarity (must match the deck's starting cards in `shared/tactics-deck.js`); `pip` is the short label on the rarity chips. |
| `sizes` | `["Size", "Space", "Effect"]` |
| `wealth` | `{ "roll" (D4), "marks" }`: starting wealth, stored as `wealth` in `shared/guide-data.js`. A separate D4 roll, made with the GM, sets equipment: `equipment` in the same file, `{ "roll", "gear", "condition", "maxTier" }` (`condition` is the share of full Condition the text states; `maxTier` the highest tier it allows). |
| `outOfCombatXP` | `["Event", "Award", "Examples"]` |
| `enchantments` | `["Name", "Slot", "Active or Passive", "Effect"]` (an enchantments build comes later) |

Rarities, the tactics table, cooldowns, and XP are not here: they are in `shared/core.js`. Materials, prices, Condition, and consumables are item data.

## The scaling workbook (`gm/data/scaling.json`)

| Key | What it holds |
|---|---|
| `steps` | Power steps 0–12: the reference player at each (damage stat, item tier, reference armor, damage per turn, HP, armor). |
| `roles` | Minion to Boss: player turns to kill, turns to drop a player, XP multiplier (must match `shared/core.js`), turns per phase, minimum tactics. |
| `armorClasses` | None to Heavy: armor and HP multipliers. |
| `tacticsMultipliers`, `rarityMultipliers`, `areaPerTarget` | How tactics and rarity scale an ability's damage budget; area attacks deal 60% per target. |
| `budgetTable` | HP and damage per turn for each role at each step. |
| `creatureLevel` | How a creature's level is worked out from its power. |
| `encounterLevels` | Total enemy levels per player where Standard, Hard, and Deadly start, by party level, and what a Boss fighting alone counts. Shown on the Encounter tab. |
| `difficultyBands` | Share of party HP lost: Easy, Standard, Hard; above Hard is Deadly. |

Its numbers come from the owner's Enemy Budget workbook. `gm/tools/test-rules.js` checks the GM tool's math against the worked examples in `scaling.md`; change those examples only when the workbook changes.

Run `node gm/tools/build-data.js` after changing it, `gm/docs/rules.md` or `gm/docs/scaling.md`.

## The world map (`shared/map/primordium-map.json`)

Coordinates are map units on a 1600 × 1200 canvas, origin top-left, y down, kept to one decimal place. Every list item has a unique `id` within its list. Any item may carry an optional `notes` string (lore or GM notes). Point lists are `[x, y]` pairs. The file holds one feature per line, so a change is easy to see.

| Key | Each item | Rules |
|---|---|---|
| `meta` | `name`, `version`, `width`, `height`, `scale` `{pxPerUnit, unit, barUnits, note}`, `source` | `pxPerUnit` is map units per unit of distance. While `scale.note` is present the scale is a placeholder and the app measures in map units; the app removes the note when the owner ticks "The scale is decided". |
| `coast` | `id`, `name`, `pts` (closed outline) | `mainland` plus the islands. At least 3 points. Land is the union of these outlines. |
| `biomes` | `id`, `type`, `name`, `pts` (closed), optional `shore` | `shore` (map units) makes an area show only that close to the sea: a beach or coastal strip that gives way to whatever is under it inland. Terrain areas, drawn clipped to land, so their outer edges can run past the coast. Later items draw over earlier ones. Types: `plains-dry`, `sand`, `mesa`, `obsidian`, `scar`, `rock`, `ice`, `darkforest`, `desert`, `ash`, `forest`, `tundra`, `swamp`, `grass`, `hills`, `scrub`, `savanna`, `farmland`, `marsh`, `jungle`, `badlands`, `snow`. Anything not covered is the base plains colour. Trees are drawn in `forest` and `darkforest`. |
| `ranges` | `id`, `name`, `type`, `width`, optional `closed`, `pts` | A ridge line; peaks are generated along it. Types: `mountain`, `snow`, `volcano`, `butte`. `width` is the band's width in map units. |
| `rivers` | `id`, `name`, `width` `[atSource, atMouth]`, `pts` | **Points run from source to mouth.** The drawn width tapers between the two values. The last point must reach the sea, a lake, or another river. |
| `lakes` | `id`, `name`, `pts` (closed) |  |
| `borders` | `id`, optional `closed`, `pts` | Drawn on land as a dash-and-dot boundary line. A border either is `closed` (a loop round a territory) or runs until **each end reaches the sea or another border**, so every territory is fully outlined by borders and coast. Not yet tied to named realms. |
| `settlements` | `id`, `name`, `type`, `x`, `y` | Types: `capital`, `city`, `town`, `port`, `village`, `fort`, `ruin`. Must be on land. Unnamed until the owner names them. Villages show only when zoomed in. |
| `roads` | `id`, `from`, `to` (settlement ids), `major`, optional `via` (points) | Settlement-to-settlement links; `via` points bend the road (through a pass, around a lake). Renaming a settlement's id updates its roads, and deleting a settlement deletes its roads. |
| `paths` | `id`, `name`, `pts` | Side tracks and trails, drawn as fine dotted lines when zoomed in. A free line: one end must start on a road, a settlement, or another path; the other may end anywhere (a pass, a cove, a village). |
| `labels` | `id`, `text`, `x`, `y`, `rot` (degrees), `size`, `kind` | Kinds: `realm`, `feature`, `sea` (`realm`: large capitals; `feature`: italic; `sea`). |

Fields the code does not know are kept when they are plain text, numbers or true/false, so new fields can be added to items without losing them.

### A set of map changes

The map app copies and applies changes in this shape, and so does `node tools/build-map.js --apply changes.json`. Each item under `set` is a **whole** feature: it replaces the one with the same `id`, or is added if the id is new.

```json
{
 "primordiumMapChanges": 1,
 "set": {
  "settlements": [
   {
    "id": "town-12",
    "name": "…",
    "type": "town",
    "x": 512,
    "y": 430
   }
  ],
  "rivers": [
   {
    "id": "drune-run",
    "name": "",
    "width": [
     2,
     5
    ],
    "pts": [
     [
      770,
      520
     ],
     [
      700,
      560
     ],
     [
      620,
      640
     ]
    ]
   }
  ]
 },
 "remove": {
  "roads": [
   "road-17"
  ]
 },
 "order": {
  "biomes": [
   "plains-west",
   "drune-sands",
   "…every biome id, in drawing order"
  ]
 },
 "meta": {
  "version": "map-0.2"
 }
}
```

- `set`, `remove`, `order` and `meta` are each optional. `order` is needed only to change which terrain areas draw over which; `meta` holds only the fields that change.
- Removing a settlement removes its roads; there is no need to list them.
- A large reshaping may come as a full replacement `primordium-map.json` instead.
- The map app's "Copy changes for the Claude project" gives the owner's own edits back in this same shape.
