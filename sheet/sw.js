// Offline support for the character sheet (the shared logic is ../shared/offline.js).
// After changing any file below, run `node tools/stamp-offline.js`: it raises the version and updates the
// fingerprint, so installed phones download the new copy. `node tools/test.js` fails until that is done.
// fingerprint: 42de446d6f27
importScripts('../shared/offline.js');
primordiumOffline('primordium-v46', [
  './', 'index.html', 'style.css', 'data.js', 'creation-data.js', 'js/creation.js', 'js/store.js', 'js/rules.js', 'js/ui.js', 'js/views.js', 'js/sheets.js', 'js/shop.js', 'js/creator.js', 'js/app.js',
  '../shared/theme.css', '../shared/theme.js', '../shared/tools-menu.js', '../shared/core.js', '../shared/combat-rules.js', '../shared/items-data.js', '../shared/items.js', '../shared/qr.js', '../shared/primordium-data.js', '../shared/character-rules.js', '../shared/guide-data.js',
  '../shared/dice.js', '../shared/tactics-deck.js', '../shared/fx.js',
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
]);
