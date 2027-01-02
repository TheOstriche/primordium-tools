// The Combat tab, what its parts share. Loaded before them; each part adds its functions to CombatScreen (V in the code):
//   combat-state.js   the fight on screen, what is selected, changing it (act) and undo
//   combat-map.js     the battle map: choosing one, its size and picture, lining up tokens
//   combat-turns.js   the left column: initiative, turn order, the log
//   combat-attack.js  an NPC's attack: pick an ability, aim, roll, confirm
//   combat-token.js   the right column: the selected token's HP, stats, stacks, and effects
//   combat-view.js    the tab itself: setting up, the top bar, drawing everything, ending the fight
// The rules are in combat-engine.js and ../shared/combat-rules.js; nothing here works one out.
// Players run their own characters, so the GM only tracks their HP and position; NPCs get attacks, stacks, and conditions.
(function () {
  const { toast } = UI;
  const S = () => Store.state;
  const V = window.CombatScreen = {
    els: {},             // the tab's areas: bar, left, center, right
    selectedId: null,    // the token shown on the right
    plan: null,          // the selected NPC's attack: { cid, ability, tactic, targets, roll, manual, ap }
    report: null,        // lines from the last end of phase
    ending: false,       // showing the end-combat screen
    ambush: '',          // who ambushes, picked while setting up: '', 'player' or 'enemy'
    openMenu: null       // 'map' or 'add'
  };

  const combat = () => S().combat;
  const encounterOf = cb => S().encounters.find(e => e.id === cb.encounterId);
  function activeCombatant(cb) {
    const e = Combat.activeEntry(cb);
    return e ? Combat.get(cb, e.cid) : null;
  }

  // Run a change, save, and redraw.
  // Impact effects (../shared/fx.js): a defeated enemy or a downed player gets its moment after the redraw.
  const FX = window.PrimordiumFX || null;
  function act(fn) {
    const cb = combat(), was = cb ? new Map(cb.combatants.map(c => [c.id, { dead: !!c.dead, down: Combat.isDowned(c) }])) : new Map();
    const before = cb ? snapshot(cb) : null;
    fn();
    if (before && combat() && snapshot(combat()) !== before) remember(before);
    Store.changed();
    V.refresh();
    if (!FX || !cb) return;
    for (const c of cb.combatants) {
      const w = was.get(c.id); if (!w) continue;
      if (c.dead && !w.dead) FX.banner(c.kind === 'player' ? c.name + ' falls' : 'Defeated', c.kind === 'player' ? '#e0604f' : '#eab14c', .9);
      else if (Combat.isDowned(c) && !w.down) FX.hp('down');
    }
  }

  // ---------- Undo ----------
  // Every change made through act() can be taken back: the combat as it was is kept (as text) before each one.
  // Kept for this visit only; a new or finished combat starts the list again.
  const UNDO_LIMIT = 50;
  let undoStack = [];
  // The map (its size and picture, not the zoom) goes with the tokens standing on it.
  const snapshot = cb => { const { cols, rows, imageKey } = V.mapOf(cb); return JSON.stringify({ combat: cb, map: { cols, rows, imageKey } }); };
  function remember(before) {
    undoStack.push(before);
    if (undoStack.length > UNDO_LIMIT) undoStack.shift();
  }
  function undo() {
    const cb = combat();
    if (!cb || !undoStack.length) return;
    const was = JSON.parse(undoStack.pop());
    if (was.combat.id !== cb.id) { undoStack = []; return; }
    S().combat = was.combat;
    const map = V.mapOf(was.combat);
    if (was.map.imageKey && !GMMaps.find(was.map.imageKey) && !map.uploadKey) was.map.imageKey = null;   // that image has been removed
    const resized = map.cols !== was.map.cols || map.rows !== was.map.rows;
    Object.assign(map, was.map);
    V.plan = null; V.report = null;
    Store.changed();
    V.refresh();
    if (resized) V.fitToScreen();
    toast('Undone.');
  }
  // Ctrl+Z (or Cmd+Z) on the Combat tab, unless a text box is in use (it keeps its own undo).
  document.addEventListener('keydown', e => {
    if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== 'z') return;
    if (!document.getElementById('view-combat').classList.contains('active') || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    e.preventDefault();
    undo();
  });
  const clearUndo = () => { undoStack = []; };

  Object.assign(V, { combat, encounterOf, activeCombatant, act, undo, canUndo: () => undoStack.length > 0, clearUndo });
})();
