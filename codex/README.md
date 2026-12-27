# Primordium Codex

A phone-first rules reference for Primordium 2.0: search, skills, the bestiary, rules and tables, a dice tray, and a tactical deck simulator. It installs to the home screen and works offline, like the character sheet.

Live at `https://theostriche.github.io/primordium-tools/codex/`.

## Where the data comes from

| File | What it holds |
|---|---|
| `../shared/primordium-data.js` | Every skill (all tiers, paths, abilities, perks), race stats and specials, background traits. Shared with the sheet and the GM tool. |
| `../shared/npc-data.js` | All creatures. Shared with the GM tool. |
| `../shared/tactics-deck.js`, `../shared/dice.js` | The tactical deck (cards, promotions, and every Tactics mechanic) and dice rolls. Shared with the sheet. |
| `../shared/fx.js` | Impact effects: card plays from Rare to Mythic, crits and natural 1s, tactics rolls. Settings are at the bottom of the Dice tab. |
| `../shared/core.js` | Rarities, the D20 tactics table, cooldowns, roles and XP: shared with the other apps. |
| `../shared/items-data.js`, `../shared/items.js` | Materials, prices, Condition, and consumables (the Tables screen). Shared with the sheet and the GM tool's Shops. |
| `../shared/guide-data.js` | Guide text: rules sections, race lore (country, deity, appearance), skill summaries and A/S/K stat, the traits intro and sections, starting wealth and equipment. Shared with the sheet's guided character creation. Hand-transcribed from Game Guide 2.0. |
| `codex-data.js` | What only the Codex shows: tables (deck, enchantments, sizes, out-of-combat XP), creature family groups and descriptions. Hand-transcribed from Game Guide 2.0 and NPC Guide 2.0. |

`app.js` reshapes the shared data for the Codex when the page loads. There is no build step: edit a data file, refresh, done.

Creature families that are not yet in `codex-data.js` → `creatureFamilies` (Boars, Insectoids, Slimes, Mimics, Eldren, Oglenesh, Military, Citizens) show only the family name. Add their group and description from the NPC Guide to fill them in.

## Publishing changes

When you change any file here or anything in `../shared/` that the Codex loads, run `node tools/stamp-offline.js` from the top folder. It raises the version in `sw.js` so installed phones download the new files (the tests check it was done).

## Checking a new guide export

The parser reads the Skill Guide and NPC Guide exported from Google Docs (File > Download > Markdown) and lists anything that differs from the shared data. From the repository root:

```
python codex/tools/parse_guides.py check-skills Primordium_Skill_Guide_2_0.md
python codex/tools/parse_guides.py check-npcs Primordium_NPC_Guide_2_0.md
python -m unittest discover -s codex/tests
```

## Files

- `index.html`: the page; it loads the shared files, then the Codex's own scripts in this order:
  - `js/data.js`: the shared data reshaped for the Codex, and the search index
  - `js/ui.js`: helpers (saving, rarity chips, tappable dice in text, the roll toast)
  - `js/views.js`: every screen, one function each
  - `js/app.js`: what is on screen, moving between screens, and every tap (the `TAPS` table)
- `style.css`: the Codex's layout. Colors, fonts, buttons, chips, tables, the dice tray, and the deck come from `../shared/theme.css` (the house style all three apps use).
- `codex-data.js`: Codex-only rules data (see above)
- `sw.js`: offline support; `manifest.webmanifest` and `icons/`: home screen install
- `tools/parse_guides.py`, `tests/`: guide parser and its tests

Per-phone state (last tab, tactics level, roll history, deck) is kept in `localStorage` under `codex:*` keys and is safe to clear.

## Later (agreed, not started)

These show on the Codex home screen as "Sealed tomes".

- **Encounter roll:** a D10 decides the encounter. Details still to come from the GM.
- **Tongue-Forge:** names and words for each race's language (racial language names still to be written).
- **Quick-Spawn:** one-tap NPCs built on the NPC Guide's stat budget.
