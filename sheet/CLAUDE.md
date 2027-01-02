# Primordium Character Sheet

The players' phone app for Primordium 2.0. Notes in `README.md`; how it fits with the other apps in `../ARCHITECTURE.md`.

## Rules for working here
- No build step. Code is `data.js` and `creation-data.js`, then `js/creation.js` → `js/store.js` → `js/rules.js` → `js/ui.js` → `js/views.js` → `js/sheets.js` → `js/shop.js` → `js/creator.js` → `js/app.js`, loaded in that order and sharing one scope.
- Shared rules come from `../shared/` (core tables, what skills grant, the deck, dice, effects). Don't copy a rule or list into the sheet; add it to `../shared/core.js` if more than one app needs it.
- Characters are saved under localStorage `primordium.characters.v1` as `{ id: character }`. The GM tool imports that same file. If a character's shape changes, add the conversion to `upgrade()` in `js/store.js` so older saves keep working.
- Three tabs (D-070): Gameplay holds what is used during a session, Sheet what makes the character, Abilities what they can do. Keep Gameplay free of repetition. HP, stats, effects and rests work at any time; `mode` (`standard` or `combat`) only decides whether the hand is out. The Dice and Cards switches and the folded card assignment are about the phone (`folded` in `js/store.js`), not the character.
- Notes are `noteList: [{ id, title, text }]`. `upgrade()` moves the old single text (`notes`) into it; never reuse the name `notes`. Fields of an "add" form carry `data-keep`, so a redraw keeps what is half typed.
- Guided creation: the draft (`making`) is saved on every tap under localStorage `primordium.draft.v1` and read back only through `PrimordiumCreation.shaped()`. Rules go in `js/creation.js` (tested by `tools/test-creation.js`), screens in `js/creator.js` (`SCREENS`, and the `CC` table for `data-cc` buttons). Explanations are always the guides' text from `../shared/guide-data.js`; only the questions and the introduction in `creation-data.js` are written for the app. Never show players target numbers or rolls that always pass or fail there (the test checks). Trait limits (one per group) come from each trait's `group`: `takeTrait()` swaps, `PrimordiumCharacter.traitConflicts()` checks.
- Damage bonus: worked out by `PrimordiumCharacter.damageBonus()` (parts) and `Core.abilityBonus()` (rarity and type), shown by `bonusHTML()` with each equipped weapon and each magic. Conditional bonuses are temporary and are never added in.
- Styling follows the shared theme (`../shared/theme.css`, the Codex's look). Use tokens, never fixed colors; check light and dark at about 375–400px wide.
- After changing anything the sheet caches, run `node tools/stamp-offline.js` from the repository root (it raises the version in `sw.js`), and keep the `sw.js` file list matching `index.html`.
- Saving: `save()` waits a moment, `saveNow()` writes; a hidden page writes at once. Anything read from a file or a link goes through `adopt()` (backups) or `PrimordiumItems.decodeShop()` (shop links) first. A character is then put back into shape by `upgrade()`, and an import keeps only those `canOpen()` can show. `index.html` carries a security policy: no inline scripts or `on…=` handlers.
- The phone's Back button returns to the character list (`enter()`/`leave()` in `js/app.js`).
- `tools/test-sheet.js` opens characters saved by older versions; add a case when a character's shape changes.
- Run `node tools/test.js` from the repository root after changing shared rules or the deck.
