# How Primordium Tools fits together

Five static web apps for the Primordium 2.0 tabletop RPG, published together with GitHub Pages. There is **no build step**: every file is served as written, so what you read is what runs. This page explains where things live, how the pieces connect, and why they are arranged this way. For publishing and day-to-day editing, see `README.md`.

## The apps

| Folder | Who uses it | On | What it does |
|---|---|---|---|
| `sheet/` | players | phone, installable, works offline | A character sheet: HP, stats, effects, gear, skills, dice, and the tactical deck. |
| `codex/` | everyone | phone, installable, works offline | A rules reference: search, skills, bestiary, rules and tables, dice tray, deck simulator. |
| `gm/` | the GM | laptop, opens from a double-clicked file | Encounters, a grid map, initiative, enemy turns, HP, stacks, XP, shops. |
| `map/` | the GM (worldbuilding) | laptop, opens from a double-clicked file | The world map: a detailed, zoomable drawing of the map data, and the editor for building it out. |
| `intro/` | the GM, with new players | laptop, opens from a double-clicked file | First Session: a walkthrough of the game with live examples and a practice fight, paced with the sheet's character creation. |
| `index.html` | | | The front page linking all of them. |

Beside the apps: `lore/` holds the world's lore in the owner's words, `docs/` the guide changes and the night review, and `context/` the project's memory (start with `context/manifest.md`). No app loads any of them.

## Shared code (`shared/`)

Everything more than one app needs lives here, once. Each file sets one global (no modules, so the GM tool can open from `file://`). Files marked *Node* also load in the tests.

| File | Global | What it holds | Used by |
|---|---|---|---|
| `core.js` (*Node*) | `PrimordiumCore` | The game's rule tables and small helpers: rarities what they multiply the Damage bonus by and which abilities use it, the level each path tier opens at, the unarmed strike, stats, the D20 tactics table, cooldowns, roles and XP, movement; `esc`, `slug`, `signed`, `plural`. | all |
| `combat-rules.js` (*Node*) | `PrimordiumCombat` | How a fight works: initiative and ties, damage (armor, a failed dodge, resistance, a block, in that order), dodging, what stacks do and how they recover, the death clock. No dice and no screens: the apps roll and pass the results in. `tools/test-combat-rules.js` checks it, and fails if an app gets its own copy of one of these rules. | sheet, GM, First Session |
| `primordium-data.js` | `PRIMORDIUM_DATA` | Every skill (tiers, paths, abilities, perks), race stats and specials, background traits. One entry to a line, kept so by `tools/format-data.js`. Generated from the owner's working sheets. | all |
| `guide-data.js` | `PRIMORDIUM_GUIDE` | Guide text more than one app shows: rules sections, race lore, skill summaries and damage stats, the traits intro and sections, starting wealth and equipment. | sheet, Codex |
| `items-data.js` | `PRIMORDIUM_ITEMS` | Items: materials, gear and its prices by tier, Condition and armor rules, consumables, selling and Haggler, which tiers shops stock by level, and the GM tool's shop defaults (shop types, quantities). | all |
| `items.js` (*Node*) | `PrimordiumItems` | Item rules from that data: names, Condition, armor, prices, sell offers, Auto-fill, a bought item as a sheet item, and packing a shop into a link. Also the Codex's Prices and Condition rows. | all |
| `qr.js` (*Node*) | `PrimordiumQR` | Draws QR codes (written here, no library): the GM tool shows a shop's link as one, and the sheet shows a character as one. Reading them is `gm/lib/jsQR.js`, loaded when the scan window first opens. | sheet, GM |
| `npc-data.js` | `PRIMORDIUM_NPCS` | Every creature from the NPC Guide (165 in 38 families). | Codex, GM |
| `character-rules.js` | `PrimordiumCharacter` | What a character's skills grant, what anyone can do untrained, the skill points they have, which background traits clash, which skills use weapons, the stat each skill's Damage bonus comes from and the bonus itself, and their stats, max HP, and armor. The sheet shows these; the GM tool takes characters in with the same code (`forGM`), from a backup file or from a scanned QR code (`scanText` writes it, `readScan` checks it), so the two always agree. | sheet, GM, First Session |
| `tactics-deck.js` | `PrimordiumDeck` | The tactical deck: builds the 52 cards and jokers from a Tactics level, runs a hand with every Tactics mechanic, and draws it (its HTML is shared too). | sheet, Codex |
| `dice.js` | `PrimordiumDice` | Rolling `2D6+3`-style expressions, and the dice tray buttons. | sheet, Codex |
| `fx.js` | `PrimordiumFX` | Impact effects (purely for feel): card plays from Rare to Mythic, crits and natural 1s, HP, combat, rests; and the effects settings. | all |
| `theme.css` | | The look: color tokens for dark and light, fonts, and shared components (buttons, segmented choices, rarity chips, panels, tables, toasts, dice tray, deck). | all |
| `theme.js` | `PrimordiumTheme` | Light/dark: follows the device by default; any `<button data-theme-toggle>` cycles System → Light → Dark. | all |
| `elements.js` | `PrimordiumElements` | Building screen elements (`h`, `fill`) and the toast line, for the laptop apps. | GM, map |
| `tools-menu.js` | `PrimordiumTools` | The way back to the front page: turns `<button data-tools-menu>` into a ⋯ menu, and fills any `<a data-tools-home>`. | all |
| `map/primordium-map.json` | | The world map as data: coastlines, terrain areas, ranges, rivers, lakes, borders, settlements, roads, paths, labels. The source of truth for the map; its format is in `docs/data-formats.md`. | map (GM and Codex later) |
| `map/map-data.js` | `PRIMORDIUM_MAP` | The same map packaged so a page opened from a file can load it. Generated by the map app's Save or `node tools/build-map.js`; never edited by hand. | map |
| `map/map-model.js` (*Node*) | `PrimordiumMap` | The rules of the map data, with no drawing: the gate for outside data (`shaped`), the checks (`check`), what is under a point (`hit`), comparing and patching maps, and the exact text of the two files above. | map |
| `map/draw.js` | `MapDraw` | The map as layered SVG: generated detail and the artwork's colors. | map, First Session |
| `map/terrain.js` | `MapTerrain` | The land painted as a picture, with terrain areas blended into each other and more detail as you zoom in. | map, First Session |
| `offline.js` | `primordiumOffline()` | The service-worker logic both phone apps use (`sheet/sw.js`, `codex/sw.js` call it). | sheet, Codex |

### How the data flows

```
Owner's guides and working sheets
  ├─ shared/primordium-data.js, shared/npc-data.js   (generated; edit to change game data)
  ├─ shared/core.js                                   (rule tables, hand-written)
  ├─ shared/combat-rules.js                           (how a fight works, hand-written)
  ├─ shared/items-data.js                             (materials, gear, prices, consumables, shop stock)
  ├─ shared/guide-data.js                             (rules text, race lore, skill summaries, trait sections, starting wealth and equipment)
  ├─ codex/codex-data.js                              (other tables, creature family notes: Codex only)
  └─ gm/docs/*.md, gm/data/scaling.json               (GM rulings, scaling workbook: GM only;
                                                        `node gm/tools/build-data.js` turns them into gm/data/*.js)
  └─ shared/map/primordium-map.json                   (the world map; the map app edits it, and its Save or
                                                        `node tools/build-map.js` writes shared/map/map-data.js)
        ↓
  core.js → combat-rules.js → items-data.js → items.js → character-rules.js / tactics-deck.js / dice.js / fx.js → each app's own files
```

## Inside each app

Every app follows the same shape: an `index.html` that loads the theme in `<head>`, then the shared scripts, then its own scripts **in order**. Each app's own files are plain scripts that share one scope, so a name declared in an earlier file (say `state` or `esc`) is available to the later ones. Each file starts with a comment saying what it holds.

| | Codex (`codex/js/`) | Sheet (`sheet/js/`) | GM tool (`gm/js/`) |
|---|---|---|---|
| Data and saving | `data.js`: shapes the shared data, builds the search index | `store.js`: saving, new characters, the unfinished character, upgrading old saves, what is on screen | `store.js` (IndexedDB, backups), `data.js` (creature lookup) |
| Rules | (in the shared files) | `rules.js`: totals, stacks, the deck; `creation.js`: creating a character (no screen code, tested) | `rules.js` (scaling math), `combat-engine.js`, `skills.js`, `maps.js` (the ready-made battle maps, lining up tokens): no screen code, tested |
| Helpers | `ui.js`: chips, dice in text, the roll toast | `ui.js`: toasts, fields, the dice tray log | `ui.js` (number formats, dialogs; `h()` is `shared/elements.js`), `markdown.js`, `map-art.js` (paints the ready-made maps) |
| Screens | `views.js`: one function per screen | `views.js` (tabs), `sheets.js` (bottom sheets), `shop.js` (a shop from the GM's link), `creator.js` (guided character creation) | `scanner.js` (the camera window that reads QR codes), `creature-parts.js` (finding a creature and its stat block), and one file per tab: `encounter.js`, Combat in six (`combat-state.js` lists them) with `grid.js`, `reference.js`, `creatures.js`, `shops.js`, `save-view.js` |
| Events | `app.js`: state, navigation, a table of taps | `app.js`: actions, a table of taps, forms, the ⋯ menu | each tab file wires its own; `app.js` switches tabs |
| Its own look | `style.css` | `style.css` | `css/style.css` |

The map app (`map/js/`) is the newest and wraps each file in its own function that sets one global, loaded in this order: `ui.js` (`MapUI`: menus, dialogs, and the shared elements), then the drawing from `shared/map/` (`draw.js`, `terrain.js`), `view.js` (`MapView`: pan, gliding zoom, level of detail), `store.js` (`MapStore`: the map being edited, undo, drafts, saving into the project folder), `editor.js` (`MapEditor`: looking and editing modes, selecting, reshaping, drawing, measuring), `panels.js` (`MapPanels`: search, the feature list, layers, checks, and the details panel), `app.js` (the floating controls, links to a view, saving, export).

First Session (`intro/js/`) loads `rules.js` (`PrimordiumIntro`: the example hero and the practice fight, no screen code, tested), `poem.js`, `ui.js` (pieces of HTML), `screens.js` and `combat-screens.js` (a list of screens, each with its HTML and its actions), `fight.js`, and `app.js` (moving between screens). A button's `data-do` names an action of its screen. It saves nothing, and draws the map with `shared/map/draw.js` and `terrain.js`.

The Codex and sheet draw screens as HTML strings and redraw on each change; a tap is matched against a table (`TAPS`) of `data-*` attributes, which makes it easy to find what a button does: search for its attribute. The GM tool builds elements with `UI.h()` and wires events where it builds them.

## Saved data

All apps are on one site, so they share browser storage. Each uses its own keys:

| Key | App | Holds |
|---|---|---|
| localStorage `primordium.characters.v1` | sheet | every character, `{ id: character }` (also the backup file format the GM tool imports) |
| localStorage `primordium.draft.v1` | sheet | the character being created, until it is finished (never in backups) |
| localStorage `primordium.sheet.folded.v1` | sheet | which Gameplay features (dice, cards) are switched off and whether card assignment is folded, on this phone |
| localStorage `codex:*` | Codex | last tab, tactics level, roll history, deck (safe to clear) |
| IndexedDB `primordium-gm`, localStorage `gm-tab`, `gm-camera` | GM | players, encounters, custom NPC types, shops, the combat in progress, map images |
| localStorage `primordium.map.draft.v1`, `primordium.map.prefs.v1`; IndexedDB `primordium-map` | map | unsaved map edits (cleared by Save), which layers are shown, and the remembered map folder |
| localStorage `primordium.theme`, `primordium.fx` | all (shared on purpose) | light/dark choice, effects settings |
| caches `primordium-v*`, `codex-v*` | sheet, Codex | offline copies; each app only clears its own |

## Why it is built this way

- **No build step, plain scripts.** The owner edits and publishes with GitHub Desktop; nothing to install or compile, and the GM tool still opens from a double-clicked file (which rules out ES modules).
- **One copy of every rule and table.** Before this review the rarity list existed six times and the tactics table twice. Now a number changes in one place (`shared/core.js` or the data files) and every app follows; `node tools/test.js` checks they still agree (for example, the scaling workbook's XP multipliers against the core).
- **Rules are data, text is text.** What an ability, perk, trait or creature does to the numbers is stored beside its text (`rules`, `combatRules`, `type`), and the apps use only that. Before 2027-01 each app worked it out from the sentence, so a new wording could switch a rule off. `tools/lib/read-rules.js` still reads the sentences, but only to fill the fields in and to let the tests compare the two. Two texts are still read while running: the combat skill a GM types for a custom creature, and the traits of characters saved before the change.
- **One look.** The Codex's styling is the house style. `shared/theme.css` holds the tokens and components; an app's stylesheet only lays out its own screens. Colors are always tokens (`var(--glow)`, `var(--r-rare)`), never fixed values, so light mode works everywhere.
- **Shops travel in the link.** A shop link (`sheet/#shop=…`) carries the whole shop, compressed: item names, tiers, materials, quantities, and custom items. Nothing is uploaded and no server is needed; the sheet works out prices and Condition from `shared/items-data.js`. The GM tool's stock is not changed by purchases (the player tells the GM).
- **Characters travel in a QR code.** The sheet shows one and the GM tool reads it with the laptop's camera. It carries the finished numbers, not the whole character, so the code stays coarse enough for a laptop camera. Chrome and Edge on Windows have no QR reader of their own, so the GM tool brings one: `gm/lib/jsQR.js` (jsQR 1.4.0, Apache License 2.0, unchanged), the only library in the repository. Pictures are read on the laptop and never kept or sent. The remembered camera is localStorage `gm-camera`.
- **Outside input is checked where it comes in.** Four things arrive from outside: shop links, scanned characters, sheet backup files, and GM backup files. Each has one gate (`PrimordiumItems.decodeShop`, `PrimordiumCharacter.readScan`, `adopt()` in `sheet/js/store.js`, `shaped()` in `gm/js/store.js`; map files and pasted map changes go through `PrimordiumMap.shaped()`) that forces every value into a known shape, so the rest of the code can trust what it holds. A character from a backup is then put back into shape field by field (`upgrade()`) and let in only if all of its tabs can be built (`canOpen()` in `sheet/js/views.js`), so a damaged one never stops the others from opening. The phone apps also carry a Content-Security-Policy that only lets this site's own script files run.
- **Saved data is guarded.** Both stores write at once when the page is hidden, report a failed save instead of hiding it, and ask the browser for persistent storage. The sheet keeps unreadable data aside rather than writing over it and follows changes made in another tab; the GM tool restores a backup all-or-nothing and warns when it is open in two tabs.
- **Offline: network first, saved copy as fallback.** `shared/offline.js` takes the network's answer when it comes within a few seconds and the saved copy otherwise; it never saves an error page over a working file.
- **The map is data; its detail is drawn.** The stored map is plain outlines, lines and points. Roughened coasts, shallow-water bands, trees, peaks and tapered rivers are generated when drawing, seeded from each feature's id so the picture never shifts. The drawing is a stack of layers, each redrawn only when the lists it reads change, and it uses no SVG filters (they redraw slowly while panning). The land is the one painted layer: `terrain.js` blends terrain areas along soft, ragged edges using noise anchored to the map, paints the whole map once, and repaints just the part on screen at screen sharpness when zoomed in, in short bursts so the page stays responsive. Clicks are worked out from the data (`PrimordiumMap.hit`), not from the drawing, so they can be tested.
- **The map saves into the project.** A web page cannot write to disk on its own, so the map app asks once for the `shared/map` folder (the File System Access API in Chrome and Edge) and then writes `primordium-map.json` and `map-data.js` there, one feature per line so GitHub Desktop shows exactly what changed. Until Save, edits are kept as a draft in the browser. If the file in the folder is not the one the page started from, Save asks before replacing it.
- **Effects are separate from rules.** `fx.js` never changes a number. The deck engine reports what happened (`act()` returns `{ played, drawn }`) and the apps decide how to show it.

## Changing things safely

- **Game data:** edit `shared/primordium-data.js` or `shared/npc-data.js`; rule tables: `shared/core.js`; how a fight works: `shared/combat-rules.js`. Keep `primordium-data.js` at one ability, perk, race or trait to a line, so GitHub Desktop shows exactly what changed; `node tools/format-data.js` lays it out again and never changes the contents. **After adding or rewording an ability, perk, trait or creature, run `node tools/format-data.js --read`**: it fills in the `rules` the apps use from the text and lists what changed. Run `node tools/test.js`.
- **A phone app's files (or anything in `shared/` it loads):** run `node tools/stamp-offline.js`. It raises the version in the app's `sw.js` and records a fingerprint of the cached files, so installed phones update; keep the file list there matching what its `index.html` loads. The tests fail if the version was not raised or a loaded file is not listed.
- **The world map:** edit it in the map app and press Save, or replace `shared/map/primordium-map.json` and run `node tools/build-map.js`. After moving settlements, rivers or ranges, `node tools/route-roads.js` lays every road and path over the ground again by the road rules in its header. `node tools/test.js` checks the map (unique ids, roads join real settlements, settlements on land, rivers reach water) and that the packaged copy matches.
- **A new screen or button:** follow the app's pattern: a view function in `views.js`, a `data-*` attribute on the button, an entry in `TAPS` in `app.js`.
- **New colors or components:** add tokens or components to `shared/theme.css` if more than one app could use them.
- **Tests:** `node tools/test.js` runs every suite (the project itself: scripts parse, pages load real files, offline lists and versions; shared core, character rules, guided character creation, stored data, tactical deck, items and shops (including QR codes), scanning characters, the world map, First Session, GM game math, GM combat rules, and the Codex guide parser if Python is installed). `tools/test-data.js` checks the data files agree with each other and that every perk the code reads by name (from `tools/lib/data-links.js`) still exists.
- **Data formats:** `docs/data-formats.md` says what every stored field means. Then try the apps with `node tools/serve.js` at http://localhost:8080 on a phone-sized window, in light and dark.
