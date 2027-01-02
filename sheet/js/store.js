// Character sheet: saving, new characters, upgrading characters saved by older versions, and what is on screen.
// Every character on this phone lives in localStorage under primordium.characters.v1 as { id: character }.
// The GM tool reads the same shape from an exported backup (gm/js/encounter.js).
// Load order: creation.js, store.js, rules.js, ui.js, views.js, sheets.js, shop.js, creator.js, app.js.
"use strict";

const Core = window.PrimordiumCore;   // ../shared/core.js
const { STATS, STAT_NAMES: STATN, RARITIES: RAR, esc } = Core;
const D = window.PRIMORDIUM_DATA, LISTS = window.SHEET_LISTS;
const SK = Object.fromEntries(D.skills.map(s => [s.name, s]));
const n = v => Number(v) || 0;
const uid = () => Math.random().toString(36).slice(2, 9);

/* ---------- saving ---------- */
const KEY = 'primordium.characters.v1', DAMAGED_KEY = 'primordium.characters.damaged';
// Ids end up inside HTML attributes, and a backup file can come from anywhere, so only plain ids are kept.
const safeId = v => (typeof v === 'string' && /^[\w-]{1,40}$/.test(v) ? v : uid());
// Characters from saved text or a backup file: { id: character }, keeping only real characters, each under a plain id.
function adopt(data) {
  const out = {};
  for (const c of Object.values(data && typeof data === 'object' ? data : {})) {
    if (!c || typeof c !== 'object' || typeof c.name !== 'string') continue;
    c.id = safeId(c.id);
    for (const list of [c.items, c.aug, c.noteList]) if (Array.isArray(list)) list.forEach(x => { if (x && typeof x === 'object') x.id = safeId(x.id); });
    out[c.id] = c;
  }
  return out;
}
let saveProblem = '';   // shown once the page has drawn (app.js)
function load() {
  let text = null;
  try { text = localStorage.getItem(KEY); } catch (e) { saveProblem = 'This browser is blocking saved data, so characters will not be kept.'; }
  if (!text) return {};
  try { return adopt(JSON.parse(text)); } catch (e) {
    // Saved characters that can not be read: keep the text aside before anything writes over it.
    try { localStorage.setItem(DAMAGED_KEY, text); } catch (e2) { /* nothing more to do */ }
    saveProblem = 'Your saved characters could not be read. A copy was kept; import a backup to restore them.';
    return {};
  }
}
let db = load();
let saveTimer, saveFailed = false;
// Typing saves a moment later, so a burst of edits is one write.
function save() { clearTimeout(saveTimer); saveTimer = setTimeout(saveNow, 250); }
function saveNow() {
  clearTimeout(saveTimer); saveTimer = null;
  try { localStorage.setItem(KEY, JSON.stringify(db)); saveFailed = false; } catch (e) {
    if (!saveFailed) toast(['Changes are not being saved', 'Storage on this phone is full or blocked. Export a backup from the ⋯ menu.']);
    saveFailed = true;
  }
}
// The phone may close the app without warning: write any waiting change as soon as the page is hidden.
const flushSave = () => { if (saveTimer) saveNow(); };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSave(); });
window.addEventListener('pagehide', flushSave);

/* ---------- the character being created ---------- */
// The guided creation's draft (js/creation.js) is kept under its own key, so an unfinished character never shows up
// in a backup or in the GM tool.
const DRAFT_KEY = 'primordium.draft.v1';
function loadDraft() { try { return PrimordiumCreation.shaped(JSON.parse(localStorage.getItem(DRAFT_KEY))); } catch (e) { return null; } }
function saveDraft() {
  try { if (making) localStorage.setItem(DRAFT_KEY, JSON.stringify(making)); else localStorage.removeItem(DRAFT_KEY); } catch (e) { /* the draft still works until the page closes */ }
}

/* ---------- what is on screen ---------- */
let making = null;               // the draft being created (null when not creating)
let current = null;              // the open character (null on the list)
let tab = 'gameplay';            // its open tab
// Gameplay features switched off ('dice', 'cards') and sections folded away ('assignment'): a choice about this phone's screen, so it is not part of a character.
const FOLD_KEY = 'primordium.sheet.folded.v1';
const folded = new Set((() => { try { return [].concat(JSON.parse(localStorage.getItem(FOLD_KEY)) || []); } catch (e) { return []; } })());
function toggleFold(name) {
  if (!folded.delete(name)) folded.add(name);
  try { localStorage.setItem(FOLD_KEY, JSON.stringify([...folded])); } catch (e) { /* still folded until the page closes */ }
}
let editList = false;            // the character list shows Delete buttons
const openGroups = new Set();    // skill groups, perks, and notes left open
const tray = { pool: [], mod: 0, rolls: [] };   // the dice tray (kept until the page closes)

/* ---------- characters ---------- */
// A character's fields. aug: active effects (stacks, resources, conditions, stat effects).
// noteList: [{ id, title, text }].
// death: phases gone on the death clock; stable: the clock is stopped; potionUsed: brought back by a potion this fight.
// deck and deckPicks: the tactical deck's state and promotion choices (../shared/tactics-deck.js).
function blank(name) {
  const c = {
    id: Date.now().toString(36), name, race: '', level: 1, xp: 0, marks: 0, stats: {},
    hpBase: 40, hpOther: 0, hpCur: 40, hpTemp: 0, armorOther: 0, dmgOther: 0, trin: { dmg: '', a: '', b: '' },
    mode: 'standard', aug: [], death: 0, stable: false, potionUsed: false, breather: false, suit: '',
    items: [], abilities: [], traits: [], resist: '', noteList: [], skills: {}
  };
  STATS.forEach(s => c.stats[s] = 0);
  return c;
}

// Fields that hold a set of named values, and fields that hold a list of entries. A damaged or hand-edited backup can hold
// anything there, and one bad value would stop the whole app, so upgrade() puts each back into its shape.
const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);
const entries = v => (Array.isArray(v) ? v : []).filter(isObj);
// Characters saved by earlier versions: fill in missing fields and move old layouts to the current one. A sound character
// of this version is not changed.
function upgrade(c) {
  for (const k of ['stats', 'skills']) if (!isObj(c[k])) c[k] = {};
  if (!isObj(c.trin)) c.trin = { dmg: '', a: '', b: '' };
  if (c.deckPicks !== undefined && !isObj(c.deckPicks)) delete c.deckPicks;
  for (const k of ['traits', 'abilities']) c[k] = entries(c[k]);
  for (const k of ['items', 'aug']) if (c[k]) c[k] = entries(c[k]);   // missing ones come from version 1, below
  c.armorOther ??= n(c.armor);
  c.dmgOther ??= 0;
  c.mode ??= 'standard';
  // Notes were one text (c.notes) until 2027-01: it becomes the first note. The list has its own name, so a phone that
  // still has the old version can open a newer character without damaging its notes.
  c.noteList = entries(c.noteList);
  if (typeof c.notes === 'string' && c.notes.trim()) c.noteList.push({ id: uid(), title: 'Earlier notes', text: c.notes });
  delete c.notes;
  if (!c.items) {   // version 1 kept equipment, weapons, and a free-text inventory separately
    c.items = [];
    entries(c.equip).forEach((e, i) => e.item && c.items.push({ id: uid(), name: e.item, desc: '', qty: 1, equipped: true, kind: 'armor',
      slot: LISTS.armorSlots[Math.min(i, 3)], weight: 'heavy', material: '', tier: n(e.tier), armor: n(e.armor), cond: e.cond, special: '' }));
    entries(c.weapons).forEach(w => w.item && c.items.push({ id: uid(), name: w.item, desc: '', qty: 1, equipped: true, kind: 'weapon',
      wtype: 'Other', material: '', tier: n(w.tier), ap: n(w.ap), cond: w.cond, special: '' }));
    if (c.inventory) c.items.push({ id: uid(), name: 'Pack (from earlier notes)', desc: c.inventory, qty: 1, equipped: false });
  }
  if (!c.aug) {   // version 1 kept stacks, resources, and conditions as separate maps
    c.aug = [];
    for (const [k, v] of Object.entries(c.stacks || {})) if (n(v)) c.aug.push({ id: uid(), cat: 'stack', type: k, count: n(v) });
    for (const [k, v] of Object.entries(c.resources || {})) if (n(v)) c.aug.push({ id: uid(), cat: 'resource', type: k, count: n(v) });
    for (const [k, v] of Object.entries(c.conditions || {})) if (v) c.aug.push({ id: uid(), cat: 'condition', type: k, count: 1 });
  }
  c.items.forEach(i => { if (i.wtype === 'Staff or Focus') i.wtype = 'Magic focus'; });   // renamed 2026-12
  for (const [k, s] of Object.entries(c.skills)) {
    if (!Object.hasOwn(SK, k) || !isObj(s)) { delete c.skills[k]; continue; }   // a skill that no longer exists
    for (const t of ['base', 'ptier']) if (!(n(s[t]) >= 0 && n(s[t]) <= 4)) s[t] = Math.max(0, Math.min(4, n(s[t])));
  }
  return c;
}

// Read and write a field by its path, e.g. "stats.STR" or "trin.a". Inputs carry it as data-p.
const get = (o, p) => p.split('.').reduce((a, k) => a?.[k], o);
function set(o, p, v) { const k = p.split('.'), last = k.pop(); k.reduce((a, x) => a[x] ??= {}, o)[last] = v; }
