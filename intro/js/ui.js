// First Session: the pieces screens are made of. Everything here returns HTML text; anything that comes from data goes through esc().
// A button carries data-do (which action of the screen) and data-v (with what); app.js finds the action and redraws.
"use strict";
const Core = PrimordiumCore, Fight = PrimordiumCombat, { esc, signed, STAT_NAMES } = Core, FX = PrimordiumFX, Dice = PrimordiumDice, Deck = PrimordiumDeck;
const D = PRIMORDIUM_DATA, GUIDE = PRIMORDIUM_GUIDE, R = PrimordiumIntro;
const $ = (q, el = document) => el.querySelector(q);
// The guide's own words for one entry of a rules section.
const rule = (section, term) => GUIDE.rules.find(s => s.id === section).entries.find(e => e[0] === term)[1];

const btn = (act, label, { v = '', on = true, ghost = false } = {}) =>
  `<button type="button" class="btn ${ghost ? 'ghost' : ''}" data-do="${act}" data-v="${esc(v)}" ${on ? '' : 'disabled'}>${label}</button>`;
const choices = (act, list, now) => `<div class="seg wrap">${list.map(([v, label]) =>
  `<button type="button" data-do="${act}" data-v="${esc(v)}" aria-pressed="${String(v) === String(now)}">${esc(label)}</button>`).join('')}</div>`;
// A die with a number on it. fresh: it was just rolled, so app.js spins it before it lands.
const die = (sides, value, { fresh = false, cls = '' } = {}) => `<span class="die-big ${cls}" role="img" aria-label="D${sides}${value ? ' shows ' + value : ''}">${Dice.svg(sides)}<b ${fresh ? `data-tumble="${value}" data-max="${sides}"` : ''}>${value || ''}</b><small>D${sides}</small></span>`;
const plus = (text, label) => `<span class="part"><b>${esc(text)}</b><small>${esc(label)}</small></span>`;
const hpBar = (name, hp, max, side) => `<div class="hp ${side}"><div><b>${esc(name)}</b><span class="num">${Math.max(0, hp)} / ${max} HP</span></div><i><u style="width:${Math.max(0, Math.min(100, hp / max * 100))}%"></u></i></div>`;
const head = (title, lead = '') => `<h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}`;
const facts = list => `<div class="facts">${list.map(([t, x]) => `<div class="panel"><h4>${t}</h4><p>${x}</p></div>`).join('')}</div>`;
const card = (rarity, label = '') => `<span class="mini r-${rarity}">${label || rarity}</span>`;

// The character sheet's address on a QR code. Opened from a file or this computer's own server, phones need the published one.
const SHEET_URL = 'https://theostriche.github.io/primordium-tools/sheet/';
const sheetUrl = () => location.protocol === 'https:' ? new URL('../sheet/', location.href).href : SHEET_URL;
const qr = () => `<div class="qr" role="img" aria-label="QR code for the character sheet">${PrimordiumQR.svg(sheetUrl())}</div>`;
// A pause while the players do a step on their phones.
const phones = (title, steps, note = '') => `<div class="phones"><div class="phone-side">${qr()}<p>Character sheet</p></div>
  <div><p class="eyebrow">On your phones</p><h2>${title}</h2><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol>${note ? `<p class="note">${note}</p>` : ''}</div></div>`;
const roll = sides => 1 + Math.floor(Math.random() * sides);
