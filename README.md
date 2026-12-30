# Primordium Tools

Five apps for Primordium 2.0 that share one copy of the game's rules and data, and one look (light or dark).

| Folder | What it is | Live link |
|---|---|---|
| `sheet/` | Player character sheet (phone app, works offline) | https://theostriche.github.io/primordium-tools/sheet/ |
| `gm/` | GM tool: combat, encounters, shops (laptop) | https://theostriche.github.io/primordium-tools/gm/ |
| `codex/` | Rules reference: skills, creatures, rules, dice, and the tactical deck (phone app, works offline) | https://theostriche.github.io/primordium-tools/codex/ |
| `map/` | World map: explore it and build it out (laptop) | https://theostriche.github.io/primordium-tools/map/ |
| `intro/` | First Session: a walkthrough for new players, shown on a laptop while they make characters on their phones | https://theostriche.github.io/primordium-tools/intro/ |
| `shared/` | What all of them use: rule tables, game data, the world map, the deck, dice, effects, and the look | |

The site's front page (`index.html`) links to all of them. How everything fits together, file by file, is in `ARCHITECTURE.md`.

## Light and dark

Every app follows your device's light or dark setting. The round button at the top of each app switches between **System**, **Light**, and **Dark**; the choice is remembered and shared by every app on that device.

## Changing the game data

- Skills, races, and traits: `shared/primordium-data.js`. Creatures: `shared/npc-data.js`.
- Rule tables (rarities, the D20 tactics table, cooldowns, XP, stacks, movement): `shared/core.js`.
- Guide text (rules sections, race lore, skill summaries, trait sections, starting wealth and equipment): `shared/guide-data.js`. Codex-only tables and creature family notes: `codex/codex-data.js`.
- What changed in the written guides, old text beside new: `docs/guide-changes.md` (all of it was in the guides on 2026-12-28). How such an update is done: `docs/guide-update-brief.md`.
- Every tool leads back to the front page from the ⋯ menu in its corner (`shared/tools-menu.js`).
- The questions new players answer, and what each answer suggests: `sheet/creation-data.js`.

Edit once and every app picks it up. Then run `node tools/stamp-offline.js`: it raises the version in `sheet/sw.js` and `codex/sw.js` where needed, so installed phones download the new files.

To change a rule, the lore or the data, ask Claude in the Primordium project in Claude Code: the decision is recorded in `context/`, applied to the data and the apps, and left in this folder for you to review, commit and push with GitHub Desktop. For the exact format of any data, run `node tools/export-handoffs.js`. It writes `exports/handoff/`: one file each for creatures, skills, races and traits, the shared rule tables, items, the world map, the Codex's rules text, and the GM tool's rulings and scaling. Each holds the current data, its exact format and rules, and how Claude Code brings a change in.

## The world map

The map is one data file, `shared/map/primordium-map.json`. Open the map app (`map/index.html`, or the World Map card on the front page), change the map, and press **Save**: the first time it asks you to choose the `shared/map` folder, and from then on it writes the map straight into it. Then commit with GitHub Desktop as usual. More in `map/README.md`.

## Opening the apps on this computer

- **GM tool:** double-click `gm/index.html`. **World map:** double-click `map/index.html`. **First Session:** double-click `intro/index.html`.
- **All apps the way the website serves them:** run `node tools/serve.js` in this folder, then visit http://localhost:8080.

## Checking everything still works

Run `node tools/test.js` (or `npm test`). GitHub also runs it on every push (`.github/workflows/test.yml`) and emails you if something fails. It checks the shared rule tables, the tactical deck at every Tactics level, items, shop links, and QR codes, the world map, the GM tool's game math and combat rules, and (if Python is installed) the Codex's guide parser.

## Publishing

1. Commit and push with GitHub Desktop.
2. One-time setup: on GitHub, open the repository's **Settings → Pages**, set **Source** to *Deploy from a branch*, choose `main` and `/ (root)`, and save.
3. After about a minute the links above are live.

More details for each app are in `gm/README.md`, `map/README.md`, `sheet/README.md`, `codex/README.md`, and `intro/README.md`.

## The old player sheet link

The player sheet used to live in its own repository, `Primordium-Player-Sheets`. The files in `tools/old-sheet-redirect/` replace that repository's contents, so old links and phones that installed the app are sent to the new address. Characters carry over because both addresses are on the same site (`theostriche.github.io`).
