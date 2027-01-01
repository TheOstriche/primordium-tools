# Primordium GM

The GM's combat companion for Primordium 2.0.

## Opening the app

Double-click `index.html`. It opens in your browser and works offline. Chrome or Edge is recommended, because only they can save to a file in a folder (see the Save tab).

Use the same browser each time: your players and encounters are saved inside that browser. Make a backup from the Save tab at the end of each session.

## Adding players from the character sheet

The quick way is the camera. On the Encounter tab choose **Scan characters** and allow the camera when the browser asks. Each player opens their character, taps **⋯ → Show QR code**, and holds the phone up to the laptop, about a forearm's length away. The character is added at once, or updated if they are already in your party, and ticked for this encounter. The window stays open for the next player; choose **Done** at the end.

- If a code is not read, lower the phone's brightness or tilt it a little to lose a reflection.
- Scan again after someone levels up or changes gear. A fight in progress keeps the numbers it started with.
- The code holds the name, race, level, maximum HP, armor, and stats. Current HP, items, and notes stay on the phone.
- The web address (`https://theostriche.github.io/primordium-tools/gm/`) remembers that the camera is allowed; opened from a file, the browser may ask each time. The two keep separate saved data, so stay with the one you use.

Without a camera, use a file. On the player's phone (or yours), open the character sheet app and use **⋯ → Export all characters**. Get that file to the laptop, then on the Encounter tab choose **Import character sheets** and pick it. Tick the characters to add; anyone imported before is updated instead of added twice.

## Maps

On the Combat tab, **Choose a map** (before the fight, or under **Map** during it) shows 69 ready-made maps: plain grounds, wilds, towns, buildings, dungeons, and a few large ones. 1 square is 1M. A map is 30 × 20 squares and a large map is 45 × 30; the plain grounds take any size you set. While you are setting up, tokens line up on open squares by themselves; once the fight has begun they stay where they are. **Upload your own** still puts your own image under the grid, and it stays in the list while you try others.

The walls, trees and water are only a picture. The tool does not stop a token from crossing them.

## Undo

On the Combat tab, **Undo** (or Ctrl+Z) takes back the last change: damage, a moved token, a stack, even End phase. It also takes back a change of map, and remembers the last 50 changes of the current fight.

## Shops

On the Shops tab, **New shop** makes a shop and fills it from its kind (Blacksmith, Armorer, Alchemist, …) and the party's level. Change the name, kind, level, or prices (a percent up or down), then **Auto-fill** again, or add items yourself: **Gear** (pick the item, tier, and material), **Consumable**, **Other**, or **Custom** for anything not in the guides (your own name, price, and notes). Change quantities and prices in the stock list, or remove items. **Buying from players** works out what the merchant pays (half, more with Haggler).

**Show QR code** puts the shop on a QR code. Players scan it with their phone camera; the shop opens in their character sheet, and what they buy comes off their marks and goes into their pack. Make a new code after changing the stock. When the GM tool is opened from a file, the code points at the published sheet (`https://theostriche.github.io/primordium-tools/sheet/`).

## For later edits

- After changing `data/scaling.json`, `docs/rules.md`, or `docs/scaling.md`, run `node tools/build-data.js` so the app picks up the changes.
- `node tools/test-rules.js` checks the game math against the worked examples in `docs/scaling.md`.
- `node tools/test-combat.js` checks the combat rules (initiative, damage, stacks, death clocks, cooldowns) with fixed dice.
- From the top folder, `node tools/test.js` runs every test in the repository (these two included), and `node tools/serve.js` serves all the apps at http://localhost:8080 (GM tool at `/gm/`; optional, used for testing).
- Light or dark: the tool follows your computer's setting; the round button in the top bar switches it.
