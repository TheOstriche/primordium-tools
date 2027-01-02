# Primordium Character Sheet

A phone app for Primordium 2.0 characters. It runs in the browser, installs to the home screen on iPhone and Android, works offline, and saves characters on the device.

## Where it lives

This app is part of the `primordium-tools` repository and is published with it (see the top-level `README.md`). It is live at `https://theostriche.github.io/primordium-tools/sheet/`.

## Install it on a phone

- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **Android (Chrome):** open the link, tap the **⋮** menu, then **Install app** or **Add to Home screen**.

## Using the app

- **Creating a character:** **Create a character** offers three ways to begin. *Answer some questions* asks 9 short questions and suggests three characters, with the reasons. *Choose for yourself* goes straight to the steps. Both walk through race, skills and background traits (on one step, switching freely), starting wealth, equipment with the GM, and a last look, explained in the guides' own words. Skills and traits may be overspent while deciding; both must be back at 0 or more to go on. *Start a blank sheet* is for a character already made on paper. An unfinished character is saved on the phone and waits on the list.
- **Dice and Cards switches:** at the top of the Gameplay tab. Switch off what this session does not use, such as the dice when you roll real ones, and it leaves the screen. The phone remembers.
- **All Primordium tools:** at the top of the ⋯ menu, back to the page where a tool is chosen.
- **Damage bonus:** shown with each equipped weapon, and under Equipped for each magic you have trained: damage stat + equipped tier + path tier + what always applies, already multiplied for each rarity. After rolling, hand it out among your strikes. Equip a Magic focus (a wand, staff, orb, or instrument) for its tier to count toward magic.
- **Gameplay:** everything used during a session, in one scroll. HP, the death clock (with Stabilized and Potion used when you are downed), and temporary stat changes; the dice tray (tap dice to build a roll, plus Initiative, Speed, Out of combat, and Contest rolls with your stats); cards; card assignment (updated by Tactics; choose which cards each promotion moves; tap its heading to fold it); effects (stacks, resources, conditions, and stat effects added with **+ Add**); your abilities and perks; **End combat**, **Take a breather**, and **Full rest**; then equipped items, marks, inventory, and notes.
- **Combat:** the switch beside Cards. Turning it on brings out your hand of 3, with pairs, Re-Evaluate, and every mechanic your Tactics tier and path add. Turning it off ends the combat, the same as **End combat**, and asks first if that would clear something. HP, stats, and effects can be changed at any time.
- **Inventory (Gameplay):** equip an item to set it as armor or a weapon, with its material, tier, Condition, and enchantments.
- **Notes (Gameplay):** give a note a title and its text, then **Add note**. Tap a title to read, edit, or remove it. Notes from before this change are kept as one note called "Earlier notes".
- **Sheet:** name, race (with its description, appearance, and attributes), level, base stats, health and armor, resistances, skills, and background traits.
- **Abilities:** every ability and perk your skills grant, plus what anyone can do without training (an equipped weapon's Tier 0 basic attack, and an unarmed strike) and your own entries. A button at the bottom opens the Codex in a new tab.
- **Skills (Sheet):** raise or lower each skill's tiers. Each change shows what it added or removed. A path tier can not be raised before its level (5, 8, 11, 14); a saved character already above it keeps its tiers, with a warning.
- **Showing a character to the GM:** open the character, then **⋯ → Show QR code**. The GM tool reads it with the laptop's camera. It carries the name, race, level, maximum HP, armor, and stats.
- **Deleting a character:** tap **Edit** on the character list, or use the button at the bottom of the Sheet tab.

## Saving and backups

Characters are stored on each phone. Use **⋯ → Export all characters** to save a backup file, and **Import a backup** to load it on another device.

## Publishing changes

When you change any file here or anything it loads from `../shared/`, run `node tools/stamp-offline.js` from the top folder. It raises the version in `sw.js`, which tells installed phones to download the new version instead of using the saved one. Keep the file list in `sw.js` matching what `index.html` loads (the tests check both).

## Files

- `index.html`: the app shell; it loads the shared files, then the sheet's own scripts in this order:
  - `data.js`: lists only the sheet uses (resources, conditions, what a hand can hold beside a weapon, armor slots)
  - `creation-data.js`: the introduction new players read, the questions they answer, and which skills, stats, and races each answer points to. Reword or rebalance them here; the test checks the names and that every set of answers still gives playable characters.
  - `js/creation.js`: the rules of creating a character (points, traits, starting gear, suggestions), with no screen code
  - `js/store.js`: saving, the unfinished character, new characters, upgrading characters saved by older versions, and what is on screen
  - `js/rules.js`: totals (stats, HP, armor, carrying, warnings), stacks, and the deck
  - `js/ui.js`: toasts, form fields, the dice tray log, impact effects on HP
  - `js/views.js`: the character list and the three tabs (Gameplay, Sheet, Abilities)
  - `js/sheets.js`: bottom sheets (add an effect, equip or edit an item, edit a note, the code for the GM)
  - `js/shop.js`: a shop opened from the GM's link or QR code: pick who is buying, buy (marks come off, the item goes in the pack; Haggler applies itself)
  - `js/creator.js`: the guided creation's screens
  - `js/app.js`: actions, every tap (the `TAPS` table), forms, and the ⋯ menu
- `../shared/core.js` (shared with every app): rarities, stats, XP, movement
- `../shared/combat-rules.js` (shared with the GM tool and First Session): what stacks do, recovery, the death clock
- `../shared/items-data.js` and `../shared/items.js` (shared with every app): materials (the material picker), prices, and what a bought item becomes
- `../shared/qr.js` (shared with the GM tool): draws the QR code for the GM
- `../shared/primordium-data.js` and `../shared/character-rules.js` (shared with the GM tool and the Codex): every skill, race, and trait, and how they add up
- `../shared/guide-data.js` (shared with the Codex): race lore, skill summaries, rules text, and starting wealth, shown while creating a character
- `../shared/tactics-deck.js` and `../shared/dice.js` (shared with the Codex): the tactical deck and dice rolls
- `../shared/fx.js` (shared with the Codex and the GM tool): impact effects for rolls, cards, HP, combat, and rests. Turn them, sound, or vibration on and off in **⋯ → Effects**.
- `style.css`: the sheet's layout. Colors, fonts, buttons, the dice tray, and the deck come from `../shared/theme.css`; light or dark follows the device, or the round button at the top.
- `sw.js`: offline support
- `manifest.webmanifest` and `icons/`: home screen install
