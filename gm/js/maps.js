// The ready-made battle maps: the list the GM picks from, and where tokens line up on them.
// 1 square = 1M. The standard map is 30 × 20 squares; the large ones are 45 × 30.
// Each map is a description that map-art.js paints:
//   ground    what covers it all (GROUND in map-art.js)
//   layers    other grounds on top: { ground, shapes: [{ r: [x, y, w, h] } or { c: [x, y, across, down] } or { l: points, w: width }],
//             outside: true for everything but the shapes, wob: how uneven the edge is }
//   floors    built floors and rooms: { r, kind, wall }
//   things    placed pieces: [type, x, y, { a: degrees, s: size }]
//   scatter   pieces spread at random, the same way every time
//   lines     'light' when the map is dark, so the grid lines show
// The names say only what the picture shows; they are not places in the world.
(function (root) {
  const STANDARD = { cols: 30, rows: 20 }, LARGE = { cols: 45, rows: 30 };
  const GROUPS = ['Plain grounds', 'Wilds', 'Cold and hot lands', 'Roads and towns', 'Buildings', 'Underground', 'Large maps'];

  const plain = (id, name, ground, more) => Object.assign({ id, name, group: GROUPS[0], ground, anySize: true }, STANDARD, more);
  const floorOnly = (id, name, kind, more) => Object.assign({ id, name, group: GROUPS[0], ground: 'stone', anySize: true, allFloor: kind }, STANDARD, more);
  const map = (group, id, name, d) => Object.assign({ id, name, group: GROUPS[group] }, group === 6 ? LARGE : STANDARD, d);
  const room = (x, y, w, h, kind = 'flagstone', wall = 'stone') => ({ r: [x, y, w, h], kind, wall });
  const grid = (xs, ys, type, o) => xs.flatMap(x => ys.map(y => [type, x, y, o]));
  const midOpen = (cx, cy, rx, ry) => (x, y) => Math.hypot((x - cx) / rx, (y - cy) / ry) > 1;
  const stoolsAt = (x, y) => [['stool', x - 1, y], ['stool', x + 1, y], ['stool', x, y - 1], ['stool', x, y + 1]];

  const MAPS = [
    // ---------- Plain grounds: nothing on them, any size ----------
    plain('plain-grass', 'Grass', 'grass'), plain('plain-dry-grass', 'Dry grass', 'dryGrass'), plain('plain-forest', 'Forest floor', 'forest', { lines: 'light' }),
    plain('plain-dirt', 'Dirt', 'dirt'), plain('plain-sand', 'Sand', 'sand'), plain('plain-snow', 'Snow', 'snow'), plain('plain-ice', 'Ice', 'ice'),
    plain('plain-stone', 'Bare rock', 'stone'), plain('plain-cave', 'Cave floor', 'cave', { lines: 'light' }), plain('plain-mud', 'Mud', 'mud', { lines: 'light' }),
    plain('plain-ash', 'Ash', 'ash', { lines: 'light' }), plain('plain-water', 'Open water', 'sea', { lines: 'light' }),
    floorOnly('plain-flagstone', 'Flagstones', 'flagstone'), floorOnly('plain-cobbles', 'Cobblestones', 'cobbles'), floorOnly('plain-planks', 'Wooden floor', 'planks'), floorOnly('plain-tiles', 'Tiled floor', 'tiles'),

    // ---------- Wilds ----------
    map(1, 'open-field', 'Open field', { ground: 'grass', layers: [{ ground: 'dryGrass', shapes: [{ c: [8, 14, 5, 3] }, { c: [22, 5, 5, 2.5] }], shade: 0 }],
      scatter: [{ type: 'tree', n: 5, where: (x, y) => y < 3 || y > 17 }, { type: 'bush', n: 12 }, { type: 'rock', n: 7 }] }),
    map(1, 'forest-clearing', 'Forest clearing', { ground: 'grass', layers: [{ ground: 'forest', outside: true, shapes: [{ c: [15, 10, 12.5, 7] }], shade: 0, wob: 1.6 }],
      things: [['log', 13, 7, { a: 25 }], ['stump', 18, 13], ['boulder', 19, 7.5, { s: .8 }]],
      scatter: [{ type: ['tree', 'tree', 'pine'], n: 46, on: ['forest', 'grass'], where: midOpen(15, 10, 11.5, 6.2), gap: .72 }, { type: 'bush', n: 14, on: ['forest', 'grass'], where: midOpen(15, 10, 9, 5) }] }),
    map(1, 'deep-forest', 'Deep forest', { ground: 'forest', lines: 'light',
      things: [['log', 9, 12, { a: -30 }], ['log', 21, 6, { a: 60 }]],
      scatter: [{ type: ['tree', 'tree', 'tree', 'pine'], n: 42, gap: 1.05 }, { type: 'bush', n: 22 }, { type: 'rock', n: 8 }, { type: 'mushroom', n: 10 }, { type: 'stump', n: 5 }] }),
    map(1, 'forest-path', 'Forest path', { ground: 'forest', lines: 'light', layers: [{ ground: 'path', shapes: [{ l: [[-2, 13], [6, 11.5], [13, 9], [20, 10.5], [32, 7]], w: 3.2 }], wob: .6 }],
      things: [['log', 12, 13, { a: 15 }]],
      scatter: [{ type: ['tree', 'tree', 'pine'], n: 48, clear: 1.1, gap: .85 }, { type: 'bush', n: 20, clear: .4 }, { type: 'rock', n: 8, clear: .2 }] }),
    map(1, 'river-bridge', 'River with a bridge', { ground: 'grass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 10], [32, 10]], w: 2.6 }], wob: .5 }, { ground: 'water', shapes: [{ l: [[13, -2], [14, 5], [15.5, 10], [15, 15], [17, 22]], w: 5 }], deep: 2.4, wob: .9 }],
      things: [['bridge', { r: [11.5, 8.5, 8, 3] }]],
      scatter: [{ type: 'tree', n: 16, where: (x, y) => Math.abs(y - 10) > 3 }, { type: 'bush', n: 14 }, { type: 'rock', n: 9 }, { type: 'reeds', n: 26, clear: .1, where: (x, y) => x > 9 && x < 22 && Math.abs(y - 10) > 2 }] }),
    map(1, 'stream-ford', 'Stream across a path', { ground: 'grass', layers: [{ ground: 'water', shapes: [{ l: [[-2, 6], [7, 8], [13, 12], [21, 11], [32, 15]], w: 2.8 }], deep: 1.8 }, { ground: 'path', shapes: [{ l: [[11, -2], [13, 5], [14, 12], [16, 22]], w: 2.4 }], shade: .1, wob: .6 }],
      scatter: [{ type: ['tree', 'pine'], n: 20 }, { type: 'bush', n: 14 }, { type: 'rock', n: 12, clear: .1 }, { type: 'reeds', n: 18, clear: .1, where: (x, y) => Math.abs(y - 10.5) < 5 }] }),
    map(1, 'lakeshore', 'Lakeshore', { ground: 'grass', layers: [{ ground: 'sand', shapes: [{ c: [15, -1, 18, 9.5] }], shade: 0 }, { ground: 'water', shapes: [{ c: [15, -2, 16, 8.4] }], deep: 4 }],
      things: [['bridge', { r: [20, 1.5, 2, 6], across: true, dock: true }], ['boat', 18, 4.5, { a: 80 }]],
      scatter: [{ type: 'tree', n: 13, on: 'grass', where: (x, y) => y > 13 }, { type: 'bush', n: 10 }, { type: 'reeds', n: 18, on: 'sand' }, { type: 'rock', n: 8, on: ['sand', 'grass'] }] }),
    map(1, 'swamp', 'Swamp', { ground: 'mud', lines: 'light', layers: [{ ground: 'murk', shapes: [{ c: [6, 4, 4, 2.4] }, { c: [16, 3.5, 3.5, 2] }, { c: [23, 9, 4, 3] }, { c: [11, 11, 4, 2.4] }, { c: [6, 17, 4, 2] }, { c: [19, 17, 5, 2.2] }], deep: 2.4, wob: 1.6 }],
      things: [['log', 15, 7.5, { a: 20 }]],
      scatter: [{ type: 'deadTree', n: 16 }, { type: 'reeds', n: 40, clear: .05 }, { type: 'bush', n: 10 }, { type: 'mushroom', n: 8 }] }),
    map(1, 'rocky-hills', 'Rocky hills', { ground: 'dryGrass', layers: [{ ground: 'stone', shapes: [{ c: [9, 6, 4.5, 2.6] }, { c: [21, 13, 5, 3] }, { c: [24, 3, 3, 2] }], shade: .15 }],
      things: [['boulder', 9, 5], ['boulder', 11, 7, { s: .8 }], ['boulder', 21, 12, { s: 1.3 }], ['boulder', 23, 14.5]],
      scatter: [{ type: 'boulder', n: 6, on: ['dryGrass', 'stone'] }, { type: 'rock', n: 26, on: ['dryGrass', 'stone'] }, { type: 'bush', n: 12 }, { type: 'pine', n: 7 }] }),
    map(1, 'cliff-edge', 'Cliff edge', { ground: 'grass', layers: [{ ground: 'cliff', shapes: [{ l: [[-3, 1], [9, 1.5], [17, .5], [25, 2.5], [33, 1]], w: 9 }], wob: 1.2, rim: .5, shade: .4 }, { ground: 'rock', shapes: [{ r: [-3, -6, 36, 8] }], wob: 1.4, shade: .5 }],
      scatter: [{ type: ['tree', 'pine'], n: 11, where: (x, y) => y > 14 }, { type: 'rock', n: 16 }, { type: 'bush', n: 12 }, { type: 'boulder', n: 3 }] }),
    map(1, 'mountain-pass', 'Mountain pass', { ground: 'stone', layers: [{ ground: 'path', shapes: [{ l: [[-2, 11], [8, 9], [16, 11], [32, 9]], w: 2.4 }], shade: .1 }, { ground: 'cliff', outside: true, shapes: [{ l: [[-3, 10.5], [8, 9], [16, 11], [33, 9.5]], w: 11.5 }], wob: 1.8, rim: .5, edge: 1.2, shade: .5 }],
      scatter: [{ type: 'rock', n: 20, clear: .4 }, { type: 'boulder', n: 5 }, { type: 'bush', n: 6 }, { type: 'rubble', n: 5 }] }),
    map(1, 'standing-stones', 'Standing stones', { ground: 'grass', layers: [{ ground: 'dirt', shapes: [{ c: [15, 10, 6.6, 6.2] }], shade: 0 }],
      things: Array.from({ length: 9 }, (_, i) => ['pillar', 15 + Math.cos(i * .698) * 5.6, 10 + Math.sin(i * .698) * 5.6, { a: i * 40, s: 1.15 }]).concat([['altar', 15, 10, { s: .8 }]]),
      scatter: [{ type: 'tree', n: 10, where: midOpen(15, 10, 11, 8) }, { type: 'bush', n: 12 }, { type: 'rock', n: 10 }] }),
    map(1, 'camp', 'Forest camp', { ground: 'grass', layers: [{ ground: 'dirt', shapes: [{ c: [15, 10, 7, 4.8] }], shade: 0 }, { ground: 'forest', outside: true, shapes: [{ c: [15, 10, 13, 8] }], shade: 0, wob: 1.4 }],
      things: [['campfire', 15, 10], ['tent', 10, 6.5, { a: 40 }], ['tent', 20, 6.5, { a: 140, color: '#7f8a63' }], ['tent', 11, 14, { a: -40, color: '#8d7a68' }], ['tent', 20, 13.8, { a: 220 }], ['log', 15, 7.8], ['log', 12.8, 10.4, { a: 85 }], ['crate', 17.5, 12.5], ['crate', 18.4, 11.6], ['barrel', 7.8, 9.5], ['cart', 23, 10, { a: 70 }], ['sack', 8.6, 10.4]],
      scatter: [{ type: ['tree', 'pine'], n: 34, on: ['forest', 'grass'], where: midOpen(15, 10, 12, 7.6), gap: .8 }, { type: 'bush', n: 10, on: ['forest', 'grass'] }] }),

    // ---------- Cold and hot lands ----------
    map(2, 'snowy-forest', 'Snowy forest', { ground: 'snow', scatter: [{ type: 'snowPine', n: 34, gap: 1 }, { type: 'deadTree', n: 6 }, { type: 'rock', n: 12 }, { type: 'log', n: 3 }] }),
    map(2, 'frozen-lake', 'Frozen lake', { ground: 'snow', layers: [{ ground: 'ice', shapes: [{ c: [15, 10, 11, 6.5] }], shade: .15, wob: 1.6 }, { ground: 'water', shapes: [{ c: [18, 8, 1.8, 1.2] }, { c: [11, 12.5, 1.2, .8] }], shade: .2 }],
      scatter: [{ type: 'snowPine', n: 18 }, { type: 'rock', n: 12 }, { type: 'reeds', n: 10, clear: .1 }] }),
    map(2, 'snow-pass', 'Snowy pass', { ground: 'snow', layers: [{ ground: 'cliff', outside: true, shapes: [{ l: [[-3, 9], [9, 11.5], [18, 9], [33, 11]], w: 12 }], wob: 1.8, rim: .6, edge: 1.2, shade: .35 }],
      scatter: [{ type: 'snowPine', n: 8 }, { type: 'boulder', n: 5 }, { type: 'rock', n: 16 }] }),
    map(2, 'desert', 'Desert', { ground: 'sand', layers: [{ ground: 'stone', shapes: [{ c: [22, 6, 3.4, 2] }, { c: [7, 14, 3, 1.8] }], shade: .15 }],
      things: [['boulder', 22, 5.8, { s: 1.2 }], ['boulder', 7, 14]],
      scatter: [{ type: 'cactus', n: 13 }, { type: 'rock', n: 16, on: ['sand', 'stone'] }, { type: 'bones', n: 3 }, { type: 'deadTree', n: 2 }] }),
    map(2, 'oasis', 'Oasis', { ground: 'sand', layers: [{ ground: 'grass', shapes: [{ c: [15, 10, 8.5, 6] }], shade: 0, wob: 1.4 }, { ground: 'water', shapes: [{ c: [15, 10, 4.6, 2.9] }], deep: 2.4 }],
      scatter: [{ type: 'palm', n: 14, on: 'grass', clear: 1 }, { type: 'reeds', n: 14, on: 'grass' }, { type: 'bush', n: 8, on: 'grass' }, { type: 'rock', n: 10 }, { type: 'cactus', n: 5 }] }),
    map(2, 'canyon', 'Canyon', { ground: 'sand', layers: [{ ground: 'cliff', outside: true, shapes: [{ l: [[-3, 12], [8, 11], [15, 8], [22, 9.5], [33, 8]], w: 9 }, { l: [[15, 8], [17, 22]], w: 4.5 }], wob: 1.5, rim: .5, edge: 1.4, shade: .4 }],
      scatter: [{ type: 'rock', n: 18 }, { type: 'boulder', n: 5 }, { type: 'cactus', n: 4 }, { type: 'bones', n: 2 }], tint: 'rgba(170,80,30,.13)' }),
    map(2, 'lava-field', 'Lava field', { ground: 'ash', lines: 'light', layers: [{ ground: 'lava', shapes: [{ l: [[-2, 3], [7, 5], [12, 9], [21, 7], [24, -2]], w: 2.2 }, { l: [[12, 9], [14, 15], [11, 22]], w: 1.8 }, { c: [23, 15, 3, 1.8] }], shade: .6, edge: .5, deep: 1.2 }],
      scatter: [{ type: 'rock', n: 26 }, { type: 'boulder', n: 6 }, { type: 'deadTree', n: 4 }, { type: 'rubble', n: 5 }] }),
    map(2, 'beach', 'Beach', { ground: 'sand', layers: [{ ground: 'sea', shapes: [{ l: [[-3, 19], [10, 20], [20, 18.5], [33, 20]], w: 9 }], deep: 4, shade: .18 }, { ground: 'grass', shapes: [{ l: [[-3, .5], [12, 1.5], [33, 0]], w: 5 }], shade: 0 }],
      things: [['boat', 20, 12, { a: 20 }]],
      scatter: [{ type: 'palm', n: 9, on: 'grass' }, { type: 'bush', n: 8, on: 'grass' }, { type: 'rock', n: 14, clear: .3 }, { type: 'log', n: 3 }] }),

    // ---------- Roads and towns ----------
    map(3, 'crossroads', 'Crossroads', { ground: 'grass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 10], [32, 10]], w: 3 }, { l: [[15, -2], [15, 22]], w: 3 }], wob: .5 }],
      things: [['cart', 19.5, 9.6, { a: 12 }], ['statue', 11.8, 6.8, { s: .8 }]],
      scatter: [{ type: 'tree', n: 18, clear: 1.2 }, { type: 'bush', n: 14 }, { type: 'rock', n: 10 }] }),
    map(3, 'village-street', 'Village street', { ground: 'grass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 10], [32, 10]], w: 4.4 }, { l: [[17, 10], [17, -2]], w: 2.4 }], wob: .4 }],
      things: [['house', 5, 3.5, { size: [6, 5] }], ['house', 12.5, 4, { size: [5, 6], color: '#6d5a42' }], ['house', 23.5, 3.6, { size: [7, 5], color: '#84553b' }], ['house', 6, 16.5, { size: [7, 5], color: '#6d5a42' }], ['house', 15, 16.6, { size: [6, 5] }], ['house', 25, 16.4, { size: [6, 5], color: '#75604a' }],
        ['well', 20, 14], ['cart', 10, 11, { a: 5 }], ['barrel', 9, 6.6], ['barrel', 9, 5.7], ['crate', 19.4, 6.7], ['hay', 28.6, 6.6], ['fence', { l: [10.3, 14.2, 10.3, 19.5] }]],
      scatter: [{ type: 'bush', n: 10 }, { type: 'tree', n: 5, clear: 1 }] }),
    map(3, 'town-square', 'Town square', { ground: 'dirt', floors: [{ r: [0, 3.5, 30, 13], kind: 'cobbles' }, { r: [13, 0, 4, 20], kind: 'cobbles' }],
      things: [['fountain', 15, 10], ['house', 6, 1, { size: [12, 5] }], ['house', 24, 1, { size: [12, 5], color: '#6d5a42' }], ['house', 6, 19, { size: [12, 5], color: '#84553b' }], ['house', 24, 19, { size: [12, 5] }], ['stall', 8, 6.6], ['stall', 22, 6.6, { color: '#3f5f78' }], ['stall', 8.5, 13.6, { a: 180, color: '#5f7040' }], ['crate', 10.3, 6.5], ['barrel', 24.2, 6.4], ['bench', 15, 7], ['bench', 15, 13], ['cart', 22, 13.5, { a: -8 }]] }),
    map(3, 'market', 'Market', { ground: 'dirt', layers: [{ ground: 'path', shapes: [{ r: [-2, 8, 34, 4] }], shade: 0 }],
      things: [...[4, 9.5, 15, 20.5, 26].flatMap((x, i) => [['stall', x, 5.8, { color: ['#8c3f38', '#3f5f78', '#5f7040', '#8a6a35', '#69486f'][i] }], ['stall', x, 14.2, { a: 180, color: ['#5f7040', '#8a6a35', '#8c3f38', '#3f5f78', '#8c3f38'][i] }]]),
        ...[6.4, 12.2, 17.8, 23.2].flatMap(x => [['crate', x, 5.4], ['barrel', x + .3, 14.6]]), ['cart', 4, 1.8], ['cart', 24, 18], ['hay', 26, 17.6], ['sack', 11.6, 6.4], ['sack', 21, 12.6]] }),
    map(3, 'farm', 'Farm', { ground: 'grass', layers: [{ ground: 'dirt', shapes: [{ l: [[-2, 10], [16, 10], [24, 10]], w: 2.4 }, { c: [23, 9.5, 5, 3] }], shade: .1 }],
      things: [['crops', { r: [1, 1, 12, 7] }], ['crops', { r: [1, 12, 12, 7], gold: true }], ['house', 23, 3.8, { size: [8, 5] }], ['house', 23, 15.8, { size: [9, 6], color: '#6d4a35', chimney: false }], ['fence', { l: [.6, 8.4, 13.4, 8.4] }], ['fence', { l: [13.4, .5, 13.4, 8.4] }], ['fence', { l: [.6, 11.6, 13.4, 11.6] }], ['fence', { l: [13.4, 11.6, 13.4, 19.5] }], ['hay', 17.5, 13.6], ['hay', 17.2, 14.6], ['cart', 17, 7, { a: 80 }], ['well', 27.8, 9.6]],
      scatter: [{ type: 'bush', n: 6 }, { type: 'tree', n: 3, clear: 1 }] }),
    map(3, 'graveyard', 'Graveyard', { ground: 'grass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 10], [23, 10]], w: 2 }], wob: .4 }],
      things: [...grid([5, 8, 11, 14, 17], [3.6, 6.8, 13, 16.2], 'grave'), ['lowWall', { l: [2, 1, 28, 1] }], ['lowWall', { l: [2, 19, 28, 19] }], ['lowWall', { l: [28, 1, 28, 19] }], ['lowWall', { l: [2, 1, 2, 8.4] }], ['lowWall', { l: [2, 11.6, 2, 19] }], ['house', 24, 10, { size: [5, 6], color: '#5d5c63', chimney: false }], ['statue', 20, 5]],
      scatter: [{ type: 'deadTree', n: 5, where: (x, y) => x > 3 && x < 27 && y > 2 && y < 18 }, { type: 'bush', n: 6 }], tint: 'rgba(40,55,80,.16)' }),
    map(3, 'harbor', 'Harbor', { ground: 'sea', lines: 'light', layers: [], floors: [{ r: [0, 0, 30, 8], kind: 'cobbles' }],
      things: [['bridge', { r: [5, 8, 3, 10], across: true, dock: true }], ['bridge', { r: [20, 8, 3, 10], across: true, dock: true }], ['house', 6, 1.5, { size: [9, 5] }], ['house', 24, 1.5, { size: [9, 5], color: '#6d5a42' }], ['boat', 10, 13, { a: 90, s: 1.2 }], ['boat', 18, 11.5, { a: 90, s: 1.2 }], ['boat', 25.5, 15, { a: 95, s: 1.3 }], ['crate', 12.5, 6.8], ['crate', 13.4, 6.8], ['crate', 13, 5.9], ['barrel', 16.6, 6.8], ['barrel', 17.4, 6.6], ['cart', 15, 2.5, { a: 90 }], ['crate', 21, 16.8], ['sack', 6, 16.6]] }),
    map(3, 'ship-deck', 'Ship deck', { ground: 'sea', lines: 'light', layers: [{ ground: 'boards', shapes: [{ r: [3.4, 5.6, 17.6, 8.8] }, { c: [20.5, 10, 7.6, 4.4] }], wob: 0, shade: .4, edge: .5 }], floors: [{ r: [4, 6, 18, 8], kind: 'deck' }, { r: [22, 7, 2, 6], kind: 'deck' }, { r: [24, 8, 2, 4], kind: 'deck' }],
      things: [['mast', 9, 10], ['mast', 18, 10], ['hatch', 13.5, 10], ['wall', { l: [7, 6, 7, 8.4], wood: true, w: .3 }], ['wall', { l: [7, 11.6, 7, 14], wood: true, w: .3 }], ['barrel', 11, 6.6], ['barrel', 11.9, 6.6], ['crate', 16, 13.4], ['crate', 15.1, 13.4], ['barrel', 21.4, 7.4]] }),
    map(3, 'road-ambush', 'Road between hills', { ground: 'dryGrass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 9], [9, 10.5], [20, 9.5], [32, 11]], w: 3.2 }], wob: .5 }, { ground: 'stone', shapes: [{ c: [9, 3, 6, 2.2] }, { c: [21, 17, 7, 2.2] }], shade: .4, rim: .35 }],
      things: [['cart', 15, 10, { a: 25 }], ['crate', 16.8, 11.3], ['sack', 13.4, 11.5], ['log', 21, 9.8, { a: 80, s: 1.4 }]],
      scatter: [{ type: ['tree', 'pine'], n: 16, clear: 1.1 }, { type: 'bush', n: 16 }, { type: 'boulder', n: 4 }, { type: 'rock', n: 14 }] }),

    // ---------- Buildings ----------
    map(4, 'tavern', 'Tavern', { ground: 'dirt', floors: [room(2, 2, 20, 16, 'planks', 'wood'), room(23, 2, 5, 7, 'planks', 'wood'), room(23, 10, 5, 8, 'planks', 'wood'), { r: [22, 5, 1, 1], kind: 'planks' }, { r: [22, 13, 1, 1], kind: 'planks' }, { r: [1, 9, 1, 2], kind: 'planks' }],
      things: [['counter', 17.5, 4.6], ['shelf', 17.5, 2.6], ['barrel', 21.2, 2.8], ['barrel', 21.2, 3.7], ['rug', 11, 10, { size: [5, 3.4] }], ...[[5.5, 5.5], [10.5, 5.5], [5.5, 14.5], [11, 14.8], [17, 14]].flatMap(([x, y]) => [['roundTable', x, y], ...stoolsAt(x, y)]), ...[15.5, 16.8, 18.1, 19.4].map(x => ['stool', x, 5.7]),
        ['bed', 24, 3.6], ['bed', 27, 3.6, { color: '#7a4a42' }], ['crate', 27.2, 11], ['crate', 26.3, 11], ['barrel', 24, 17.2], ['barrel', 24.9, 17.2], ['sack', 27.2, 16.6], ['campfire', 11, 10, { s: .9 }], ['door', { l: [1.2, 9, 1.2, 11] }], ['door', { l: [22.5, 5, 22.5, 6] }], ['door', { l: [22.5, 13, 22.5, 14] }]] }),
    map(4, 'great-hall', 'Great hall', { ground: 'rock', floors: [room(2, 2, 26, 16), { r: [1, 9, 1, 2], kind: 'flagstone' }],
      things: [['rug', 14, 10, { size: [22, 2.4] }], ['throne', 26, 10, { a: 90 }], ['longTable', 9, 5.5], ['longTable', 17, 5.5], ['longTable', 9, 14.5], ['longTable', 17, 14.5], ...[6.5, 9, 11.5, 14.5, 17, 19.5].flatMap(x => [4.6, 6.4, 13.6, 15.4].map(y => ['bench', x, y])), ...grid([5, 13, 21], [7.8, 12.2], 'pillar'), ['brazier', 24, 7], ['brazier', 24, 13], ['door', { l: [1.2, 9, 1.2, 11] }]] }),
    map(4, 'temple', 'Temple', { ground: 'grass', floors: [room(4, 3, 23, 14, 'tiles'), { r: [3, 9, 1, 2], kind: 'tiles' }],
      things: [['rug', 13, 10, { size: [17, 2], color: '#3f5470' }], ['altar', 24, 10, { a: 90 }], ['statue', 25.4, 5], ['statue', 25.4, 15], ...grid([8, 12, 16, 20], [5.2, 14.8], 'pillar'), ...[9, 11.5, 14, 16.5].flatMap(x => [['bench', x, 7.4, { a: 90, w: 2.6 }], ['bench', x, 12.6, { a: 90, w: 2.6 }]]), ['brazier', 21.6, 7.4], ['brazier', 21.6, 12.6]],
      scatter: [{ type: 'bush', n: 8 }, { type: 'rock', n: 5 }] }),
    map(4, 'library', 'Library', { ground: 'rock', floors: [room(2, 2, 26, 16, 'planks', 'stone'), { r: [1, 9, 1, 2], kind: 'planks' }],
      things: [...[7, 11, 19, 23].flatMap(x => [4.2, 15.8].map(y => ['shelf', x, y, { a: 90 }])), ...[7, 11, 19, 23].flatMap(x => [7.2, 12.8].map(y => ['shelf', x, y, { a: 90 }])), ['rug', 15, 10, { size: [4, 8], color: '#3f5470' }], ['longTable', 15, 10, { a: 90 }], ...[8, 10, 12].flatMap(y => [['stool', 14.1, y], ['stool', 15.9, y]]), ['table', 25.6, 10, { a: 90 }], ['stool', 26.7, 10], ...[5, 15, 25].map(x => ['shelf', x, 2.45])] }),
    map(4, 'house-inside', 'House, inside', { ground: 'grass', floors: [room(5, 3, 11, 8, 'planks', 'wood'), room(17, 3, 8, 6, 'planks', 'wood'), room(17, 10, 8, 7, 'planks', 'wood'), room(5, 12, 11, 5, 'flagstone', 'wood'), { r: [16, 6, 1, 1], kind: 'planks' }, { r: [16, 13, 1, 1], kind: 'planks' }, { r: [10, 11, 1, 1], kind: 'planks' }, { r: [4, 7, 1, 1], kind: 'planks' }],
      things: [['rug', 10.5, 7, { size: [5, 3] }], ['table', 10.5, 7], ['stool', 9, 7], ['stool', 12, 7], ['stool', 10.5, 5.9], ['stool', 10.5, 8.1], ['shelf', 8, 3.5], ['bed', 18, 4.3], ['bed', 24, 4.3, { color: '#7a4a42' }], ['crate', 24.2, 8.2], ['bed', 24, 11.3], ['bed', 22, 11.3], ['table', 19.5, 16.2], ['counter', 9, 16.4], ['barrel', 15.4, 12.7], ['barrel', 15.4, 13.6], ['sack', 5.7, 12.8], ['campfire', 14.9, 3.8, { s: .9 }], ['door', { l: [4.4, 7, 4.4, 8] }], ['door', { l: [16.5, 6, 16.5, 7] }], ['door', { l: [16.5, 13, 16.5, 14] }], ['door', { l: [10, 11.5, 11, 11.5] }]],
      scatter: [{ type: 'bush', n: 10 }, { type: 'tree', n: 5, clear: 1, where: (x, y) => x > 27 || x < 2.5 || y > 18.6 }] }),
    map(4, 'warehouse', 'Warehouse', { ground: 'dirt', floors: [room(2, 2, 26, 16, 'planks', 'wood'), { r: [1, 8, 1, 4], kind: 'planks' }, { r: [28, 8, 1, 4], kind: 'planks' }],
      things: [...grid([7, 7.9, 8.8, 14, 14.9, 15.8, 21, 21.9, 22.8], [5, 5.9, 14.1, 15], 'crate'), ...grid([11, 11.9, 18, 18.9], [3, 3.9, 16.2, 17.1], 'barrel'), ...grid([10, 20], [9.6, 10.5], 'crate', { s: 1.1 }), ['cart', 15, 10], ['sack', 12, 8], ['sack', 17.6, 12.4], ['hay', 25.8, 3.2], ['hay', 25.8, 4.2]] }),
    map(4, 'castle-courtyard', 'Castle courtyard', { ground: 'dirt', floors: [{ r: [12, 7, 6, 6], kind: 'cobbles' }, { r: [0, 9, 12, 2], kind: 'cobbles' }, { r: [18, 9, 8, 2], kind: 'cobbles' }],
      things: [['wall', { l: [2.5, 2, 27.5, 2], w: 1.2 }], ['wall', { l: [2.5, 18, 27.5, 18], w: 1.2 }], ['wall', { l: [2.5, 2, 2.5, 8], w: 1.2 }], ['wall', { l: [2.5, 12, 2.5, 18], w: 1.2 }], ['wall', { l: [27.5, 2, 27.5, 18], w: 1.2 }], ['tower', 2.5, 2], ['tower', 27.5, 2], ['tower', 2.5, 18], ['tower', 27.5, 18], ['house', 23.6, 5.4, { size: [6, 4], color: '#5d5c63' }], ['stairs', 26, 10, { size: [2, 2], a: 90 }], ['well', 15, 10], ['stall', 8, 4.6, { color: '#6d5a42' }], ['hay', 11, 4], ['hay', 12, 4.3], ['cart', 9, 14.6, { a: 10 }], ['crate', 22, 16], ['crate', 22.9, 16], ['barrel', 21, 16.2], ['barrel', 12.6, 16.2], ['statue', 18.6, 6]] }),
    map(4, 'arena', 'Arena', { ground: 'rock', layers: [{ ground: 'stone', shapes: [{ c: [15, 10, 14.6, 9.7] }], wob: 0 }, { ground: 'cliff', shapes: [{ c: [15, 10, 12.6, 7.9] }], wob: 0, shade: .3 }, { ground: 'sand', shapes: [{ c: [15, 10, 12, 7.4] }], wob: 0, shade: .5, edge: .4 }],
      things: [['pillar', 10.5, 7], ['pillar', 19.5, 7], ['pillar', 10.5, 13], ['pillar', 19.5, 13]], scatter: [{ type: 'bones', n: 2, on: 'sand' }, { type: 'rubble', n: 3, on: 'sand' }] }),
    map(4, 'ruins', 'Ruins', { ground: 'grass', floors: [{ r: [6, 4, 8, 6], kind: 'flagstone' }, { r: [17, 8, 8, 7], kind: 'flagstone' }, { r: [9, 13, 5, 4], kind: 'flagstone' }],
      things: [['wall', { l: [6, 4, 14, 4] }], ['wall', { l: [6, 4, 6, 7.5] }], ['wall', { l: [14, 7, 14, 10] }], ['wall', { l: [17, 8, 20.5, 8] }], ['wall', { l: [25, 8, 25, 15] }], ['wall', { l: [22, 15, 25, 15] }], ['wall', { l: [9, 17, 14, 17] }], ['wall', { l: [9, 14.8, 9, 17] }], ['lowWall', { l: [6, 8, 6, 10] }], ['lowWall', { l: [17, 10, 17, 14] }], ['pillar', 19, 10], ['brokenPillar', 23, 10], ['brokenPillar', 19, 13], ['pillar', 23, 13], ['rubble', 12.5, 9], ['rubble', 21, 9], ['rubble', 11, 14], ['rubble', 8, 9.4], ['statue', 10, 6.4]],
      scatter: [{ type: 'tree', n: 11, clear: 1 }, { type: 'bush', n: 16 }, { type: 'rock', n: 12 }] }),

    // ---------- Underground ----------
    map(5, 'cave', 'Cave', { ground: 'cave', lines: 'light', layers: [{ ground: 'rock', outside: true, shapes: [{ c: [6, 11, 5.4, 4.5] }, { c: [15, 8, 6.4, 5.4] }, { c: [24, 11.5, 5, 5.5] }, { l: [[6, 11], [15, 9], [24, 11]], w: 4 }, { c: [14, 16, 4, 2.6] }, { l: [[14, 10], [14, 16]], w: 3 }], wob: 1.5, rim: .9, edge: 1.1, shade: .5 }],
      scatter: [{ type: 'stalagmite', n: 15 }, { type: 'rock', n: 14 }, { type: 'boulder', n: 3 }, { type: 'mushroom', n: 5 }, { type: 'bones', n: 2 }] }),
    map(5, 'cave-river', 'Cave with a river', { ground: 'cave', lines: 'light', layers: [{ ground: 'water', shapes: [{ l: [[11, -2], [13, 6], [17, 12], [16, 22]], w: 3.4 }], deep: 2 }, { ground: 'rock', outside: true, shapes: [{ c: [6.5, 10, 6, 7] }, { c: [23.5, 10, 6, 7] }, { c: [15, 9.5, 8, 6.5] }, { l: [[11, -2], [13, 6], [17, 12], [16, 22]], w: 5 }], wob: 1.4, rim: .9, edge: 1.1, shade: .5 }],
      things: [['bridge', { r: [11.5, 9, 8, 2] }]],
      scatter: [{ type: 'stalagmite', n: 14 }, { type: 'rock', n: 16 }, { type: 'crystal', n: 5 }, { type: 'mushroom', n: 5 }] }),
    map(5, 'crystal-cave', 'Crystal cave', { ground: 'cave', lines: 'light', layers: [{ ground: 'water', shapes: [{ c: [15, 10, 3.4, 2.2] }], deep: 2 }, { ground: 'rock', outside: true, shapes: [{ c: [15, 10, 12.8, 7.6] }], wob: 2.2, rim: .9, edge: 1.1, shade: .5 }],
      scatter: [{ type: 'crystal', n: 24, s: 1.2 }, { type: 'stalagmite', n: 10 }, { type: 'rock', n: 10 }], tint: 'rgba(50,90,130,.12)' }),
    map(5, 'mine', 'Mine', { ground: 'dirt', lines: 'light', layers: [{ ground: 'rock', outside: true, shapes: [{ l: [[-2, 10], [32, 10]], w: 4 }, { l: [[8, 10], [8, 3], [16, 3]], w: 3 }, { l: [[21, 10], [21, 17], [11, 17]], w: 3 }, { c: [17, 3.6, 3, 2.4] }, { c: [10, 16.6, 3, 2.4] }, { c: [26, 5, 2.6, 2.4] }, { l: [[26, 5], [26, 10]], w: 2.4 }], wob: .6, rim: .9, edge: .9, shade: .5 }],
      things: [['rails', { l: [-.5, 10, 30.5, 10] }], ['cart', 13, 10, { s: .85 }], ['crate', 17, 2.6], ['crate', 17.9, 3], ['barrel', 9.4, 16], ['barrel', 9.6, 17], ['rubble', 11.6, 16.2], ['rubble', 26, 4], ['crystal', 26.8, 4.6], ['brazier', 5, 8.5, { s: .7 }], ['brazier', 23.5, 11.5, { s: .7 }]],
      scatter: [{ type: 'rock', n: 10, where: (x, y) => Math.abs(y - 10) > 1 }] }),
    map(5, 'dungeon-rooms', 'Dungeon rooms', { ground: 'rock', floors: [room(1, 7, 7, 6), room(11, 2, 8, 6), room(11, 12, 8, 6), room(22, 6, 7, 8), room(8, 9, 14, 2), room(14, 8, 2, 4)],
      things: [['door', { l: [8, 9, 8, 11] }], ['door', { l: [22, 9, 22, 11] }], ['door', { l: [14, 8, 16, 8] }], ['door', { l: [14, 12, 16, 12] }], ['table', 15, 4.5], ['stool', 13.6, 4.5], ['stool', 16.4, 4.5], ['shelf', 15, 2.45], ['barrel', 11.6, 17.4], ['barrel', 12.5, 17.4], ['crate', 18.4, 17.3], ['coffin', 25.5, 10], ['pillar', 23.5, 7.5], ['pillar', 27.5, 7.5], ['pillar', 23.5, 12.5], ['pillar', 27.5, 12.5], ['rubble', 2.4, 12], ['bones', 17.5, 13.5], ['brazier', 1.7, 7.7, { s: .8 }]] }),
    map(5, 'dungeon-hall', 'Dungeon hall', { ground: 'rock', floors: [room(3, 4, 24, 12), room(0, 9, 3, 2), room(27, 9, 3, 2)],
      things: [...grid([7, 12, 18, 23], [6.5, 13.5], 'pillar', { s: 1.1 }), ['grate', 15, 10], ['grate', 10, 10], ['grate', 20, 10], ['brazier', 4, 5], ['brazier', 26, 5], ['brazier', 4, 15], ['brazier', 26, 15], ['statue', 15, 5], ['door', { l: [3, 9, 3, 11] }], ['door', { l: [27, 9, 27, 11] }], ['rubble', 9, 14.6], ['bones', 21, 8]] }),
    map(5, 'crypt', 'Crypt', { ground: 'rock', floors: [room(2, 5, 19, 10), room(21, 3, 7, 14), ...[4, 9, 14].flatMap(x => [room(x, 2, 3, 3), room(x, 15, 3, 3)]), room(0, 9, 2, 2)],
      things: [...[5.5, 10.5, 15.5].flatMap(x => [['coffin', x, 3.4], ['coffin', x, 16.6]]), ['coffin', 24.5, 10, { a: 90, s: 1.3 }], ['statue', 24.5, 4.4], ['statue', 24.5, 15.6], ...grid([4, 9, 14, 18.5], [7, 13], 'pillar', { s: .9 }), ['brazier', 22, 7], ['brazier', 22, 13], ['bones', 12, 9], ['rubble', 7, 12]] }),
    map(5, 'sewer', 'Sewer', { ground: 'rock', lines: 'light', layers: [{ ground: 'murk', shapes: [{ r: [-1, 7.5, 32, 5] }], wob: 0, shade: 0 }], floors: [room(0, 5, 30, 3, 'brick', 'brick'), room(0, 12, 30, 3, 'brick', 'brick'), room(10, 0, 2, 5, 'brick', 'brick'), room(19, 15, 2, 5, 'brick', 'brick')],
      things: [['bridge', { r: [6, 7.5, 2, 5], across: true }], ['bridge', { r: [21, 7.5, 2, 5], across: true, stone: true }], ['grate', 14.5, 6.5], ['grate', 11, 1], ['grate', 20, 19], ['barrel', 2.5, 5.5], ['crate', 27.5, 14.5], ['bones', 17, 14], ['rubble', 13, 13.6]] }),
    map(5, 'prison', 'Prison', { ground: 'rock', floors: [room(1, 8, 28, 4), ...[1, 6, 11, 16, 21].flatMap(x => [room(x, 3, 4, 4), room(x, 13, 4, 4)]), ...[1, 6, 11, 16, 21].flatMap(x => [room(x + 1, 7, 2, 1), room(x + 1, 12, 2, 1)])],
      things: [...[1, 6, 11, 16, 21].flatMap((x, i) => [['door', { l: [x + 1, 7.5, x + 3, 7.5], iron: true }], ['door', { l: [x + 1, 12.5, x + 3, 12.5], iron: true }], ['bed', x + .6, 4.1, { s: .9, color: '#7b7362' }], ['bed', x + .6, 15.9, { s: .9, a: 180, color: '#7b7362' }]]), ['table', 27.5, 10, { a: 90 }], ['stool', 26.4, 10], ['brazier', 26.5, 8.6, { s: .7 }], ['bones', 13, 15]] }),

    // ---------- Large maps: 45 × 30 ----------
    map(6, 'large-battlefield', 'Large battlefield', { ground: 'grass', layers: [{ ground: 'dryGrass', shapes: [{ c: [12, 9, 8, 5] }, { c: [33, 21, 9, 5] }], shade: 0 }, { ground: 'mud', shapes: [{ c: [23, 14, 5, 3] }, { c: [14, 23, 4, 2] }], shade: 0 }],
      things: [['lowWall', { l: [15, 8, 15, 14] }], ['lowWall', { l: [30, 15, 30, 21] }], ['boulder', 22, 7], ['boulder', 24, 23], ['cart', 21, 17, { a: 40 }]],
      scatter: [{ type: 'tree', n: 18, where: (x, y) => y < 5 || y > 25 }, { type: 'bush', n: 26 }, { type: 'rock', n: 24 }, { type: 'boulder', n: 5 }, { type: 'stump', n: 5 }] }),
    map(6, 'large-forest', 'Large forest', { ground: 'forest', lines: 'light', layers: [{ ground: 'path', shapes: [{ l: [[-2, 20], [10, 17], [20, 19], [30, 13], [47, 11]], w: 3 }], wob: .6 }, { ground: 'water', shapes: [{ l: [[26, -2], [24, 7], [28, 15], [25, 22], [27, 32]], w: 2.6 }], deep: 1.8 }, { ground: 'grass', shapes: [{ c: [11, 8, 6, 4] }, { c: [37, 22, 5.5, 4] }], shade: 0 }],
      things: [['bridge', { r: [24.6, 12.8, 5.6, 3] }]],
      scatter: [{ type: ['tree', 'tree', 'pine'], n: 95, clear: 1, gap: .95 }, { type: 'bush', n: 34, clear: .4 }, { type: 'rock', n: 20, clear: .2 }, { type: 'log', n: 6 }] }),
    map(6, 'large-village', 'Large village', { ground: 'grass', layers: [{ ground: 'path', shapes: [{ l: [[-2, 15], [47, 15]], w: 4 }, { l: [[22, -2], [22, 32]], w: 3.2 }, { c: [22, 15, 5.5, 5] }], wob: .5 }],
      things: [['well', 22, 15], ...[[6, 8, 7, 5], [15, 8, 6, 5], [30, 8, 7, 5], [39, 8, 6, 6], [6, 22, 6, 5], [14.5, 22, 7, 5], [31, 22, 8, 6], [40, 22, 6, 5]].map(([x, y, w, h], i) => ['house', x, y, { size: [w, h], color: ['#7b4a38', '#6d5a42', '#84553b', '#75604a'][i % 4] }]), ['crops', { r: [2, 26.5, 15, 3] }], ['crops', { r: [28, .6, 15, 3], gold: true }], ['cart', 27, 13.6], ['stall', 18, 11.5], ['stall', 26.5, 19, { a: 180, color: '#3f5f78' }], ['hay', 35.8, 25.2], ['barrel', 11, 6.6], ['crate', 35, 6.4], ['fence', { l: [2, 26, 17, 26] }], ['fence', { l: [28, 4, 43, 4] }]],
      scatter: [{ type: 'tree', n: 18, clear: 1 }, { type: 'bush', n: 20 }] }),
    map(6, 'large-dungeon', 'Large dungeon', { ground: 'rock', floors: [room(1, 11, 7, 8), room(12, 2, 10, 8), room(12, 20, 10, 8), room(26, 11, 9, 8), room(38, 3, 6, 9), room(38, 18, 6, 9), room(8, 14, 18, 2), room(16, 10, 2, 10), room(35, 14, 6, 2), room(40, 12, 2, 6)],
      things: [['door', { l: [8, 14, 8, 16] }], ['door', { l: [26, 14, 26, 16] }], ['door', { l: [16, 10, 18, 10] }], ['door', { l: [16, 20, 18, 20] }], ['door', { l: [35, 14, 35, 16] }], ['door', { l: [40, 12, 42, 12] }], ['door', { l: [40, 18, 42, 18] }], ['longTable', 17, 5.5], ['shelf', 14, 2.45], ['shelf', 20, 2.45], ...grid([13.5, 20.5], [22, 26], 'pillar'), ['altar', 17, 26], ['statue', 30.5, 12.2], ...grid([28, 33], [13, 17], 'pillar'), ['coffin', 41, 24], ['coffin', 39.3, 24], ['coffin', 42.7, 24], ['crate', 39, 4], ['crate', 39.9, 4], ['barrel', 43.2, 4], ['barrel', 43.2, 5], ['brazier', 2, 12], ['brazier', 2, 18], ['rubble', 21, 8.6], ['bones', 31, 17.6]] }),
    map(6, 'large-cavern', 'Large cavern', { ground: 'cave', lines: 'light', layers: [{ ground: 'water', shapes: [{ c: [24, 21, 7, 4] }], deep: 3 }, { ground: 'rock', outside: true, shapes: [{ c: [9, 14, 8, 8] }, { c: [23, 9, 9, 7] }, { c: [24, 20, 11, 7.5] }, { c: [37, 14, 7, 9] }, { l: [[9, 14], [23, 12], [37, 14]], w: 7 }], wob: 2.2, rim: .9, edge: 1.2, shade: .5 }],
      scatter: [{ type: 'stalagmite', n: 32 }, { type: 'rock', n: 30 }, { type: 'boulder', n: 7 }, { type: 'crystal', n: 8 }, { type: 'mushroom', n: 10 }, { type: 'bones', n: 4 }] })
  ];

  const byId = Object.create(null);
  for (const m of MAPS) byId[m.id] = m;

  // A map's picture is remembered by a key like "ready:tavern", saved where the key of an uploaded image goes.
  const PREFIX = 'ready:';
  const find = key => (typeof key === 'string' && key.startsWith(PREFIX) ? byId[key.slice(PREFIX.length)] || null : null);
  const keyOf = m => PREFIX + m.id;

  // ---------- Lining up tokens ----------
  // Players and allies fill in from the left edge, enemies from the right, from the middle row outward, a square
  // apart while there is room. isOpen(x, y) says which squares can be stood on. Placed tokens stay where they are.
  function placeTokens(list, map, footprint, isOpen) {
    const { cols, rows } = map, taken = new Set(), at = (x, y) => y * cols + x;
    const occupy = c => { const [w, h] = footprint(c); for (let y = c.y; y < c.y + h; y++) for (let x = c.x; x < c.x + w; x++) taken.add(at(x, y)); };
    list.filter(c => c.x != null).forEach(occupy);
    const rowOrder = h => Array.from({ length: Math.max(1, rows - h + 1) }, (_, y) => y).sort((a, b) => Math.abs(a + h / 2 - rows / 2) - Math.abs(b + h / 2 - rows / 2) || a - b);
    const fits = (x, y, w, h, pad, strict) => {
      if (pad && (x < 1 || y < 1 || x + w > cols - 1 || y + h > rows - 1)) return false;
      for (let j = y - pad; j < y + h + pad; j++) for (let i = x - pad; i < x + w + pad; i++) {
        const own = i >= x && i < x + w && j >= y && j < y + h;
        if (own && strict && !isOpen(i, j)) return false;
        if (taken.has(at(i, j)) && i >= 0 && i < cols) return false;
      }
      return true;
    };
    for (const c of list) {
      if (c.x != null) continue;
      const [w, h] = footprint(c), fromRight = c.kind === 'enemy', ys = rowOrder(h);
      search: for (const [pad, strict] of [[1, true], [0, true], [0, false]]) {
        for (let i = 0; i <= cols - w; i++) {
          const x = fromRight ? cols - w - i : i;
          for (const y of ys) if (fits(x, y, w, h, pad, strict)) { c.x = x; c.y = y; break search; }
        }
      }
      if (c.x == null) { c.x = fromRight ? Math.max(0, cols - w) : 0; c.y = 0; }
      occupy(c);
    }
  }

  const api = { MAPS, GROUPS, STANDARD, LARGE, find, keyOf, placeTokens };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GMMaps = api;
})(typeof window !== 'undefined' ? window : globalThis);
