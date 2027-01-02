# Primordium GM Tool

A laptop web app for running combat in **Primordium 2.0**, an original tabletop RPG designed and run by the owner of this project. It is the GM's companion to the player phone app (`../sheet/`) and the Codex (`../codex/`) in the same repository; see the top-level `CLAUDE.md` and `../ARCHITECTURE.md`.

## Decisions already made
- **Platform:** a static web app (HTML, CSS, JavaScript, no build step required) that runs locally by opening it, and is published with **GitHub Pages** like the player app.
- **Laptop first:** designed for a laptop screen with mouse and keyboard; it does not need to work on phones.
- **Players** are entered in the GM tool (name, HP, armor, Speed, Perception, level), or imported from a character sheet backup (see "Added 2026-10-09").
- **Grid:** a plain grid, with an **optional map** underneath it: ready-made, or an image the GM uploads. 1 square = 1M.
- **Saving:** everything is saved locally in the browser (encounters, players, map images). IndexedDB suits map images; include export and import of a backup file.
- **Rules** follow `docs/rules.md` exactly. When something is unclear, ask the owner rather than inventing a rule.

## Features (build in this order)
1. **Encounter setup:** a party roster (players entered manually and reused between sessions) and an enemy picker using all creatures in `../shared/npc-data.js`, searchable and filterable by family, level, and role, with quantity. Show the encounter's total XP and a difficulty estimate.
2. **Grid map:** adjustable size; optional uploaded map image under the grid; drag tokens for players and enemies; size-correct footprints (Large 2 squares, Huge 2x2, Massive 3x3); distance measuring in meters; show a selected token's movement range (5 + Speed).
3. **Initiative and phases:** enemies get 5 + Perception, players' rolls are typed in, ties per the rules, a turn order list with the active combatant highlighted, a phase counter, and Bosses taking two turns per phase.
4. **Enemy turns:** a button rolls the D20 tactics table, chooses an ability respecting cooldowns and the drop-a-rarity rule, rolls its damage dice from the parsed `attack` data (strikes, dice, sides, flat, AP), and lets the GM pick a target. Damage applies per strike after the target's armor and AP. Humanoids show their combat skill text, and the GM types in damage instead.
5. **HP and effects on every token:** HP with quick damage and heal, armor, stacks (with end-of-phase stack damage and recovery rolls), conditions, temporary effects, and death clocks for downed players.
6. **Ending combat:** totals XP per player and clears combat-only effects.
7. **Data browser:** a quick lookup for skills (every tier's abilities and perks from `primordium-data.js`) and enemies (full stat blocks from `npc-data.js`, plus custom creatures), searchable and filterable.
8. **Custom creature builder:** create, edit, and delete new NPC types (including Bosses) saved locally and included in the backup file. Same shape as `npc-data.js` entries. Use `data/scaling.json` to suggest HP, armor, and damage for the chosen role, level, and armor class, and flag stats far off budget. Custom creatures appear in the enemy picker and data browser.

## Status (2026-10-08)
All eight features are built. Tabs: Encounter, Combat (grid map and combat in one screen), Reference, NPC types, Save. Code layout: `js/rules.js` (scaling math), `js/combat-engine.js` (combat rules), and `js/skills.js` (humanoid skill abilities) hold no screen code and are checked by `node tools/test-rules.js` and `node tools/test-combat.js`; each tab has its own file in `js/`, except Combat, which has six (`js/combat-state.js` lists them; they share `CombatScreen`). `js/creature-parts.js` finds creatures and draws their stat block, for the Encounter and Reference tabs.

### Added 2026-10-09 (owner request)
- **Allies:** friendly NPCs (summons, guides, local help) are added to an encounter's party (`enc.allies`, same shape as `enemies`) and fight as combatants of kind `ally` on the players' side. The NPC picker switches between adding to Enemies or Allies; the combat bar's "Add NPC" adds either mid-fight.
- **NPC types tab** (was Creatures): the campaign's own NPC types. The built-in list (`../shared/npc-data.js`) holds game-wide changes.
- **Party bulk changes:** ticked players can have their level set, raised by one, or be removed together.
- **Import from the character sheet:** the sheet's backup file (`{ id: character }`) is read with `../shared/character-rules.js`, the same code the sheet uses, so HP (maximum), armor (total), and stats match the sheet. Imported players keep a `sheetId`; importing again updates them.
- **Humanoid skill attacks:** each humanoid token picks its skill (and path) from the options its stat block allows. Its abilities come from that skill in the Skill Guide up to its tier and the best rarity its tactics can roll; Roll tactics picks among the Standard ones. Strike dice come from the `rules` stored beside the ability's text; where there are none, the GM types damage ("Type damage instead" works for any NPC). Custom humanoid NPC types can store a default `skillSetup`.

### Added 2026-10-18 (owner request): Shops
- **Shops tab** (`js/shops.js`, saved in `state.shops`, included in backups): a shop has a name, kind, party level, and price change in percent. Auto-fill stocks it from `../shared/items-data.js` (`shopTypes`, `gearTiers` by level, `stockQty`, `rareChance`); items are added by guided choice (gear, tier, material; consumable; other) or as custom items. A sell-offer helper uses the selling rules and Haggler. Enchantments are not in shops yet (a later build).
- **Player link:** the whole shop is packed into the link (`../sheet/#shop=…`, `PrimordiumItems.encodeShop`) and shown as a QR code (`../shared/qr.js`, written here with no library). The sheet's `js/shop.js` opens it; buying takes marks and adds the item to the pack, ready to equip. Purchases do not change the GM's stock.
- Tool defaults the owner may change (not guide rules): the shop kinds and what each stocks, quantities, the rare-tier chance, Oak only for bows, shields, and spears, and Condition after a ±50% material rounded down.

### Added 2026-11-11 (code review)
- **Undo:** every combat change goes through `act()` in `js/combat-state.js`, which keeps the combat as it was (up to 50 steps, this visit only). The Undo button and Ctrl+Z restore it. Make new combat changes through `act()` so they can be undone.
- **Saving:** `Store.saveNow()` never rejects; failures reach `Store.onError` listeners (shown as a banner). Loaded and imported state goes through `shaped()`. A backup restore reads everything before it writes anything. A second open tab triggers a warning.

### Added 2027-01-01 (owner request): Scanning characters
- **Scan characters** (Encounter tab) opens `js/scanner.js`, a camera window that reads QR codes with `lib/jsQR.js` (jsQR, Apache License 2.0; do not edit it; it loads when the window first opens). The sheet's ⋯ → Show QR code makes the code. A scan adds the player or updates them at once, and the window stays open for the next one.
- A backup file and a scan both end in `takeIn()` in `js/encounter.js`, with what `PrimordiumCharacter.forGM()` gives. If the GM tool should keep something new about a character, add it to `forGM`, `scanText` and `readScan` together and raise the `PRMCHAR1` mark; `node tools/test-scan.js` checks them.
- A fight in progress keeps the numbers it started with, as with the file import.

### Added 2026-12-31 (owner request): Ready-made maps
- **69 maps** in `js/maps.js`, each a short description (ground, layers, floors, pieces, scatter) that `js/map-art.js` paints on a canvas. No image files, so nothing to license or download. The picture is made when needed and always comes out the same; changing a map's `id` changes where its scattered pieces fall. To add one, add an entry; `node gm/tools/test-maps.js` checks it.
- **Sizes:** standard 30 × 20, large 45 × 30, 1 square = 1M. A new encounter starts at 30 × 20 (was 24 × 16); saved encounters keep their size. Plain grounds (`anySize`) are painted to whatever size is set.
- **Saved data:** `map.imageKey` holds `ready:<id>` for a ready-made map (`GMMaps.find`), or the key of an uploaded image as before; `map.uploadKey` keeps the uploaded image while a ready-made map is in use. Never rename an `id` once published.
- **Lining up:** `GMMaps.placeTokens` starts tokens on open squares (not in walls, trees or deep water). The pictures have no effect on movement or rules.
- Names say only what the picture shows. Do not give them place names or lore unless the owner does.

## Combat screen principles (owner feedback, 2026-10-08)
- Players run their own characters. The GM tool only tracks their HP (and downed/death clock), position, and what it needs for movement and initiative (Speed, Perception, armor, level). Do not add player stacks, conditions, or attack tools.
- Enemy attacks are one flow: pick an ability (or Roll tactics), pick the target (list or click its token), roll, set each target's defense, confirm.
- Prefer fewer, smaller controls over more options.

## Open questions and working assumptions
- **Damage bonus (owner, 2026-12-26):** replaces the modifier per die. Stat + weapon or focus tier + path tier, times the ability's rarity, half for Quick and Defensive (`Core.abilityBonus`). `js/skills.js` works it out for humanoids; `computeDamage()` puts it on the best strike before armor, and an area attack shares it among its targets (`shareBonus()`). Creatures with listed damage are unchanged. The scaling workbook was built on the old modifier; the new rule stays within about 10% of it per turn.
- **Humanoid basic attacks:** on a path, the path's Tier 1 basic attack replaces the Tier 0 one. The "Base Tier 3 upgraded basic attack" in stat blocks has no separate entry in the Skill Guide data, so the Tier 0 attack is used.
- **Allies:** initiative 5 + Perception like other NPCs; ties go players, then allies, then enemies. They are not counted in the difficulty estimate and take no XP share. They are defeated at 0 HP (no death clock), and act in the players' surprise phase.
- **Quick and Defensive enemy abilities:** an ability's optional `type` marks it (the creature builder sets it; six built-in Basic abilities are Quick, owner, 2027-01-01). Without one it is Standard, and only Standard abilities are rolled on the tactics table, as in the Codex.
- The owner's rulings (diagonals, Boss turns, recovery, rounding, defeat at 0 HP, damage order, cooldowns, Boss budgets, race stat order) are in `docs/rules.md` under "GM rulings".
- Arc attacks (180 and 90 degree arcs) are area attacks (owner, 2026-10-15). Stack recovery: the sheet lowers the target after each roll, the GM tool each phase; the owner accepts this. Conditions the GM can mark: Disoriented, Silenced, Immobilized, Calmed, Enraged, Terrified (Entrapped was removed: the guides do not define it).
- (2026-10-17) XP rounds halves up. Boss Resolve: on a Boss's turn the tool offers to end one condition, or let it act despite frozen solid or paralyzed (stacks stay); once per turn (`resolveOptions`/`useResolve` in `js/combat-engine.js`). The Encounter tab also shows the enemies' levels added up (`Rules.encounterLevels`; 2026-12-27, replacing SE per player). A humanoid's combat skill may name its path ("Battle Axe (Executioner's Path)"); `js/skills.js` uses it once the skill is chosen.
- Two humanoid Bosses keep a tactics-rolled Epic ability in `attributes` (Hierophant of the Talon: Talon's Due; Corsair Admiral: Broadside), because humanoids carry no ability list; the GM uses them from the text.

## Data files
- `../shared/npc-data.js` sets `window.PRIMORDIUM_NPCS`: 165 creatures (38 families) with role, level (its power; `Rules.powerLevel`, checked by the test), partyLevel (the party level it was built for: sets budget and XP), tactics, HP, armor, size, stats, XP, attributes, description, and abilities. Each ability has a name, rarity, optional cooldown (phases, or "combat" for once per combat), its text, and where it is a damaging strike an `attack` object (`strikes`, `dice`, `sides`, `flat`, optional `ap`, `area`, `ignoreArmor`). Humanoids have `humanoid: true`, a `combatSkill` text, and the same facts as `combatRules` instead of abilities. Bosses have `turnsPerPhase: 2`. Slimes and bonded mimics have no HP (`specialHp` explains their rule).
- `data/scaling.json` and `docs/scaling.md`: player benchmarks per power step, role and armor-class budgets, and the encounter difficulty formula (section 8 of `scaling.md`, which supersedes the short difficulty note in `rules.md`). Because the app opens without a server, load this data as a `.js` file that sets a global (like the other data files), kept in sync with the JSON.
- `../shared/primordium-data.js` sets `window.PRIMORDIUM_DATA`: every skill (with each tier's abilities and perks), races, and background traits. Shared with the sheet and the Codex: it is the one copy, so edit it there only.
- `../shared/core.js` sets `window.PrimordiumCore`: rarities, the D20 tactics table, cooldowns, movement, roles. `../shared/combat-rules.js` sets `window.PrimordiumCombat`: how initiative, damage, stacks, recovery and the death clock work, shared with the sheet and First Session; `js/combat-engine.js` runs the fight with it, so a combat ruling goes there. `js/rules.js`, `js/combat-engine.js`, and `js/skills.js` read it (in Node through `require`), so the tests check the same tables the apps use.

## Style
- The tool uses the shared house style (`../shared/theme.css`, the Codex's look), in light or dark (`../shared/theme.js`; the round button in the top bar). `css/style.css` holds only the GM tool's layout; use theme tokens, never fixed colors (map tokens excepted).
- Keep it clean and uncluttered for use mid-session.
- Write all text in plain language. Name things the way the guides do (Phase, Tactics, Standard, Elite, stacks, and so on).

## Working with the owner
- They are the game's designer and GM, not a programmer. Explain choices simply, and give clear steps for running the app locally and publishing it to GitHub Pages.
- Build in small, working steps, showing each feature before moving to the next.
