# Primordium First Session

A guided walkthrough for people playing Primordium 2.0 for the first time. The GM shows it on a laptop while the players make characters on their phones with the character sheet. It takes about 15 minutes, not counting the time on the phones.

## Using it

Open it from the front page, or double-click `index.html`. Everything works without a connection except the phones, which open the published character sheet from the QR code.

- **Next** and **Back**, or the arrow keys, or a presenter remote. **F** fills the screen. The chapter names and the dots jump to any screen; gold squares are the pauses for phones.
- Most screens have something to click: dice, cards, a grid, an attack. Reloading the page starts the examples over but stays on the same screen.

| Chapter | Screens |
|---|---|
| The world | Welcome, the creation poem, the world map, how to play |
| Your character | Stats, trying something, races, *phones*, skills, background, *phones*, marks and gear, *phones* |
| Fighting | Phases, what you can do, moving, cards, dealing damage, rarity, defending, stacks, being downed |
| Practice | A fight against a Wolf, then the conclusion with an **Exit** button |
| Extras (optional) | Sneaking, resting, leveling up, and a closing screen with **Exit** again. Exit goes to the front page |

## How it is built

Plain scripts, loaded in order by `index.html`. Nothing is saved.

- `js/rules.js`: the example hero, defending, stacks, and the practice fight. No screen code; `node tools/test-intro.js` checks it. The combat rules are `../shared/combat-rules.js`, the same the GM tool uses, and every number comes from `../shared/`.
- `js/ui.js`: small pieces of HTML. `js/screens.js`: the world and making a character. `js/combat-screens.js`: fighting and the extras. `js/fight.js`: the practice fight on screen. `js/app.js`: moving between screens and passing on clicks.
- `js/poem.js`: the poem, word for word from `../lore/creation-poem.md` (tested).
- The map is drawn with `draw.js` and `terrain.js` from `../shared/map/`, the same the map app uses.

## Rules for changes

- Players see this screen. No target numbers, nothing about sure results on checks (D-020, D-025), and no GM-only lore. The poem and the map are here because the owner chose them (D-066).
- Quote the guides with `rule(section, term)` where the text fits. Shorter lines must say the same as the guide.
- When a rule changes in `../shared/`, read the matching screen: its short lines are written here. `tools/test-intro.js` fails if the hero's abilities or the Wolf's bite change.
- Each screen should fit a 1280 × 720 window without scrolling (long skill lists scroll in their own box).
