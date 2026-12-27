// Guided character creation, the screens: how to begin, the basics, the questionnaire and its suggested builds, then
// race, background traits, skills, starting gear, and a last look. Every explanation is the guides' own text
// (../shared/guide-data.js); the rules are in creation.js and the questions in ../creation-data.js.
// The draft (making, in store.js) is saved on every tap, so a half-made character waits on the list.
// Buttons carry data-cc (what to do, the CC table) and data-v (with what); typed fields carry data-ccf.
"use strict";

const Make = window.PrimordiumCreation, GUIDE = window.PRIMORDIUM_GUIDE;
const rule = (section, term) => (GUIDE.rules.find(s => s.id === section).entries.find(e => e[0] === term) || ['', ''])[1];
const draftSheet = () => totals(Make.build(making, blank(''), uid));   // live totals for the choices so far
const statList = race => STATS.map((s, i) => [s, race.stats[i]]);
const signed = Core.signed;
const say = v => Core.plural(v, 'point');
let skillGroup = 'Physical', traitGroup = 'Physical';   // the open list on those steps

/* ---------- drawing a step ---------- */
const STEP_NAMES = { start: 'New character', basics: 'The basics', quiz: 'Questions', builds: 'Suggestions', race: 'Race', traits: 'Background', skills: 'Skills', gear: 'Wealth and gear', finish: 'Last look' };
// Redraws the step. A step just opened starts at the top; otherwise the page holds still under the finger:
// the tapped button is found again, keeps its place on screen, and keeps keyboard focus.
function createView(opened = false) {
  const was = document.activeElement, held = !opened && was && was.dataset && was.dataset.cc && $('#view').contains(was)
    ? { q: `[data-cc="${was.dataset.cc}"][data-v="${CSS.escape(was.dataset.v || '')}"]`, top: was.getBoundingClientRect().top } : null;
  const y = window.scrollY;
  current = null; shopVisit = null;
  $('#tabs').hidden = true; $('#backBtn').hidden = false; $('#title').textContent = 'New character';
  $('#view').innerHTML = `<div class="cc">${progressHTML()}${SCREENS[making.step]()}</div>${footHTML()}`;
  if (opened) {
    window.scrollTo(0, 0);
    const h = $('.cc h2'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); }
    return;
  }
  window.scrollTo(0, y);
  const b = held && $(held.q, $('#view'));
  if (b) { b.focus({ preventScroll: true }); window.scrollBy(0, b.getBoundingClientRect().top - held.top); }
}
function progressHTML() {
  const i = Make.MAIN.indexOf(making.step);
  if (making.step === 'quiz') {
    return bar(making.q + 1, Make.QUESTION_COUNT, `Question ${making.q + 1} of ${Make.QUESTION_COUNT}`);
  }
  return i < 0 ? '' : bar(i + 1, Make.MAIN.length, `Step ${i + 1} of ${Make.MAIN.length} · ${STEP_NAMES[making.step]}`);
}
const bar = (at, of, label) => `<div class="ccprog" role="img" aria-label="${esc(label)}"><span>${esc(label)}</span><i>${Array.from({ length: of }, (_, k) => `<b class="${k < at ? 'on' : ''}"></b>`).join('')}</i></div>`;
// Back and Next, always in reach at the bottom of the screen. What still needs choosing is said above them.
function footHTML() {
  const s = making.step;
  if (s === 'start') return '';
  const wait = Make.blocker(making), last = s === 'finish';
  const next = s === 'quiz' ? (making.answers[Make.questions(making)[making.q].id] ? 'Next' : '') : s === 'builds' ? '' : last ? 'Create character' : 'Next';
  return `<div class="ccbar"><div>
    ${wait && !last ? `<p>${esc(wait)}</p>` : ''}
    <button class="btn ghost" data-cc="back" data-v="">Back</button>
    ${next ? `<button class="btn" data-cc="next" data-v="" ${wait && !last ? 'disabled' : ''}>${next}</button>` : `<button class="btn ghost" data-cc="skip" data-v="">Choose for myself</button>`}
  </div></div>`;
}
const fold = (title, html, open = false) => `<details class="fold" ${open ? 'open' : ''}><summary>${esc(title)}</summary><div>${html}</div></details>`;
const terms = pairs => `<dl class="terms">${pairs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
const ruleTerms = (section, ...names) => terms(names.map(x => [x, rule(section, x)]));
const chip = (text, cls = '') => `<span class="tag ${cls}">${esc(text)}</span>`;
const suggested = () => making.route === 'quiz' && making.build != null ? Make.suggest(making)[making.build] : null;

const SCREENS = {
  start: () => `<section><h2>How would you like to begin?</h2>
      <button class="route" data-cc="route" data-v="quiz"><b>Answer some questions</b><span>${Make.QUESTION_COUNT} quick ones. You get three suggested characters, and can change anything.</span></button>
      <button class="route" data-cc="route" data-v="browse"><b>Choose for yourself</b><span>One step at a time, with every race, trait, and skill explained.</span></button>
    </section>
    <section><h3>Already have a character on paper?</h3>
      <form id="newForm" class="newchar"><input id="newName" placeholder="Character name" aria-label="Character name" maxlength="60" required><button class="btn ghost">Start a blank sheet</button></form></section>`,

  basics: () => `<section><h2>The basics</h2>
      <p class="lead">A new character is made of four choices.</p>
      ${terms(GUIDE.rules.find(s => s.id === 'creation').entries)}</section>
    <section><h3>Before you choose</h3>
      ${fold('Your six stats, and HP', terms(GUIDE.rules.find(s => s.id === 'stats').entries))}
      ${fold('Trying something: checks', ruleTerms('checks', 'The check', 'Difficulty', 'Natural rolls'))}
      ${fold('Fighting: abilities and cards', ruleTerms('turns', 'Phase') + ruleTerms('actions', 'Standard', 'Quick', 'Defensive') + ruleTerms('cards', 'Paying', 'Hand', 'Pairs'))}
      ${fold('Growing: levels and skill points', ruleTerms('leveling', 'Start', 'Every level', 'Every 5th level'))}
    </section>`,

  quiz() {
    const q = Make.questions(making)[making.q], now = making.answers[q.id];
    return `<section class="quiz"><h2>${esc(q.ask)}</h2>${q.note ? `<p class="note">${esc(q.note)}</p>` : ''}
      <div class="answers">${q.options.map(o => `<button class="answer" data-cc="answer" data-v="${o.id}" aria-pressed="${now === o.id}">${esc(o.label)}</button>`).join('')}</div></section>`;
  },

  builds: () => `<section><h2>Three characters for you</h2>
      <p class="lead">Pick one to start from. The next steps explain each choice, and you can change any of them.</p>
      ${Make.suggest(making).map(buildCard).join('')}
      <button class="link" data-cc="retake" data-v="">Answer the questions again</button></section>`,

  race() {
    const pick = suggested();
    return `<section><h2>Choose your race</h2><p class="lead">${esc(rule('creation', 'Race'))}</p>
      ${fold('What the stats do', terms(GUIDE.rules.find(s => s.id === 'stats').entries))}</section>
      <div class="pickers">${Object.keys(D.races).map(r => raceCard(r, pick && pick.race === r)).join('')}</div>`;
  },

  traits() {
    const cost = Make.traitCost(making), left = Make.TRAIT_POINTS - cost, over = Make.traitRaises(making), pick = suggested();
    const row = t => {
      const on = making.traits.includes(t.name), hint = pick && pick.traits.includes(t.name);
      return `<button class="pickrow" data-cc="trait" data-v="${esc(t.name)}" aria-pressed="${on}"><span><b>${esc(t.name)}</b>${hint ? ' ' + chip('Suggested', 'gilt') : ''}<small>${esc(t.effect)}</small></span>
        <em class="${t.cost < 0 ? 'gives' : ''}">${t.cost > 0 ? `costs ${t.cost}` : t.cost < 0 ? `gives ${-t.cost}` : 'free'}</em></button>`;
    };
    const list = D.traits.filter(t => t.category === traitGroup);
    return `<section><h2>Your background</h2><p class="lead">${esc(GUIDE.traitsIntro)}</p></section>
      ${tally(left, `${say(Math.max(0, left))} left`, making.traits.length ? making.traits.map(x => `<button class="chosen" data-cc="trait" data-v="${esc(x)}" aria-label="Remove ${esc(x)}">${esc(x)} ×</button>`).join('') : '<span>No traits yet. You can go on without any.</span>')}
      ${making.traits.map(x => pickSkill(x)).join('')}
      ${Object.entries(over).map(([s, v]) => `<p class="warnbox">These traits raise ${esc(STATN[s])} by ${v}. The guide says traits can raise any one stat by at most 2, so check with your GM.</p>`).join('')}
      <div class="seg">${Object.entries(GUIDE.traitGroupNames).map(([k, label]) => `<button data-cc="tgroup" data-v="${k}" aria-pressed="${traitGroup === k}">${esc(label)}</button>`).join('')}</div>
      ${traitGroup === 'Major' ? '<p class="note">These change how you play. Talk to your GM before taking one.</p>' : ''}
      ${list.filter(t => t.cost >= 0).map(row).join('')}
      ${list.some(t => t.cost < 0) ? `<h3>Flaws that give points</h3>${list.filter(t => t.cost < 0).map(row).join('')}` : ''}`;
  },

  skills() {
    const b = Make.budget(making), left = b.left + b.magicLeft, list = Make.trained(making), T = draftSheet(), pick = suggested();
    const notes = Make.skillNotes(making);
    const label = b.left < 0 ? `${say(-b.left)} too many` : b.magicLeft && !b.left ? `${say(b.magicLeft)} left, for magic only` : `${say(b.left)} left${b.magicLeft ? `, plus ${b.magicLeft} for magic` : ''}`;
    const skillRow = s => {
      const t = Make.tierOf(making, s.name), note = GUIDE.skillNotes[s.name] || {}, stat = Make.damageStat(s.name), hint = pick && pick.skills[s.name];
      return `<div class="skillpick ${t ? 'on' : ''}"><button class="skillname" data-cc="about" data-v="${esc(s.name)}"><b>${esc(s.name)}</b>${hint ? ' ' + chip('Suggested', 'gilt') : ''}
          <small>${esc(note.summary || s.intro)}</small><small class="more">${stat ? `Uses ${STATN[stat]} (yours is ${signed(T.st[stat])}) · ` : ''}See what you get</small></button>${stepper(s.name)}</div>`;
    };
    return `<section><h2>Train your skills</h2><p class="lead">${esc(rule('creation', 'Skills'))} Each point trains one tier, and each tier adds abilities or perks. You gain more points as you level up.</p>
        ${making.route !== 'quiz' ? '<p class="note">Not sure? <button class="link inline" data-cc="toquiz" data-v="">Answer some questions instead</button></p>' : ''}</section>
      ${tally(b.left < 0 ? -1 : left, label, list.length ? list.map(s => `<button class="chosen" data-cc="about" data-v="${esc(s)}">${esc(s)} ${Make.tierOf(making, s)}</button>`).join('') : '<span>Nothing trained yet.</span>')}
      ${notes.map(x => `<p class="warnbox soft">${esc(x)}</p>`).join('')}
      <div class="seg">${[...new Set(D.skills.map(s => s.group))].map(g => `<button data-cc="sgroup" data-v="${g}" aria-pressed="${skillGroup === g}">${g === 'Physical' ? 'Weapons' : g === 'Mental' ? 'Magic' : g === 'Attribute' ? 'Attributes' : g}</button>`).join('')}</div>
      ${D.skills.filter(s => s.group === skillGroup).map(skillRow).join('')}`;
  },

  gear() {
    const w = Make.wealthRow(making), good = Make.suggestedGear(making), names = Object.keys(Items.GEAR);
    const ordered = [...good, ...names.filter(x => !good.includes(x))];
    const line = x => { const d = Make.gearItem(making, x, uid); return `<div class="eq"><b>${esc(d.name)}</b><span>${esc([d.kind === 'armor' && d.slot !== 'Shield' ? `${d.armor} armor` : '', d.desc].filter(Boolean).join(' · '))}</span></div>`; };
    return `<section><h2>Starting wealth and gear</h2><p class="lead">${esc(rule('creation', 'Starting wealth'))}</p>
        <div class="d4">${DICE.svg(4)}<output aria-live="polite">${making.wealth || '–'}</output></div>
        <button class="btn ${w ? 'ghost' : ''}" data-cc="rollwealth" data-v="">${w ? 'Roll again' : 'Roll the D4'}</button>
        <p class="note">Rolled at the table? Tap what you got.</p>
        <div class="d4row">${GUIDE.wealth.map(x => `<button class="tog ${making.wealth === x.roll ? 'on' : ''}" data-cc="wealth" data-v="${x.roll}" aria-pressed="${making.wealth === x.roll}">${x.roll}</button>`).join('')}</div>
        ${w ? `<div class="racebox"><b>${w.marks} marks</b><p>${esc(w.gear)}</p></div>` : ''}</section>
      ${w ? `<section><h3>What you carry</h3><p class="note">The roll does not list exact items, so agree on them with your GM.${good.length ? ' Gear for your skills is picked already.' : ''}</p>
        <div class="chips gearpick">${ordered.map(x => `<button class="tog ${making.gear.includes(x) ? 'on' : ''}" data-cc="gear" data-v="${esc(x)}" aria-pressed="${making.gear.includes(x)}">${esc(x)}</button>`).join('')}</div>
        ${Make.maxTier(making) ? `<label class="ccheck"><input type="checkbox" data-ccf="tier" ${making.tier ? 'checked' : ''}> Tier 1 gear, if your GM agrees</label>` : ''}
        ${making.gear.includes('Heavy armor') && draftSheet().st.STR < 3 ? `<p class="warnbox soft">Heavy armor: ${esc(rule('defense', 'Heavy armor'))}</p>` : ''}
        ${making.gear.map(line).join('')}</section>` : '<p class="note">You can also leave this for later and go on.</p>'}`;
  },

  finish() {
    const T = draftSheet(), list = Make.trained(making), b = Make.budget(making), left = Math.max(0, b.left) + b.magicLeft, tleft = Make.TRAIT_POINTS - Make.traitCost(making);
    const settle = Make.settle(making), w = Make.wealthRow(making), row = (title, step, html) => `<section class="look"><div class="listbar"><h3>${title}</h3><button class="link" data-cc="goto" data-v="${step}">Change</button></div>${html}</section>`;
    return `<section><h2>Name your character</h2><form id="createForm"><input data-ccf="name" value="${esc(making.name)}" maxlength="60" placeholder="Character name" aria-label="Character name" autocomplete="off" enterkeyhint="done"></form></section>
      <section><div class="statgrid">${STATS.map(s => `<div class="stat"><span>${STATN[s]}</span><b>${T.st[s]}</b></div>`).join('')}</div>
        <div class="row3">${stat('HP', T.maxhp)}${stat('Armor', T.armor)}${stat('Movement', Core.movement(T.st.SPD) + 'M')}</div></section>
      ${row(making.race || 'Race', 'race', making.race ? `<ul class="plain">${D.races[making.race].traits.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="note">Not chosen yet.</p>')}
      ${row('Background', 'traits', (making.traits.length ? Make.traitsOf(making).map(t => `<div class="eq"><b>${esc(t.name)}</b><span>${esc(t.effect)}</span></div>`).join('') : '<p class="note">No background traits.</p>') + (tleft > 0 ? `<p class="note">${say(tleft)} unspent. Traits can only be chosen now.</p>` : ''))}
      ${row('Skills', 'skills', (list.map(s => `<details class="item"><summary><b>${esc(s)}</b><span>Tier ${Make.tierOf(making, s)}</span></summary>${gains(s, 1, Make.tierOf(making, s))}</details>`).join('') || '<p class="note">Nothing trained.</p>') + (left ? `<p class="note">${say(left)} left to spend. You can also do that later on the Skills tab.</p>` : ''))}
      ${row('Wealth and gear', 'gear', w ? `<p>${w.marks} marks${making.gear.length ? ' · ' + making.gear.map(esc).join(', ') : ''}</p>` : '<p class="note">Not rolled yet. Add marks and gear on the sheet when you do.</p>')}
      ${settle.length ? `<section class="look"><h3>Settle with your GM</h3><p class="note">The sheet does not apply these by itself.</p>${settle.map(t => `<div class="eq"><b>${esc(t.name)}</b><span>${esc(t.effect)}</span></div>`).join('')}</section>` : ''}`;
  }
};

/* ---------- parts ---------- */
// The points left and what is chosen, staying in view while the list scrolls.
const tally = (left, label, html) => `<div class="tally ${left < 0 ? 'over' : left === 0 ? 'done' : ''}"><b>${esc(label)}</b><div>${html}</div></div>`;
const stepper = name => `<div class="mini"><button data-cc="less" data-v="${esc(name)}" aria-label="Lower ${esc(name)}" ${making.skills[name] ? '' : 'disabled'}>−</button><output>${Make.tierOf(making, name)}</output>
  <button data-cc="more" data-v="${esc(name)}" aria-label="Raise ${esc(name)}" ${Make.canRaise(making, name) ? '' : 'disabled'}>+</button></div>`;

function buildCard(b, i) {
  const race = GUIDE.raceLore[b.race] || {}, paths = Object.keys(SK[b.primary].paths);
  const skills = Object.entries(b.skills).map(([s, t]) => `${s} ${t}`);
  return `<article class="build"><h3>${esc(b.race)}${race.common ? ` <small>${esc(race.common)}</small>` : ''}</h3>
    <p class="buildskills">${skills.map(s => chip(s, 'good')).join('')}${b.traits.map(t => chip('Trait: ' + t)).join('')}</p>
    <p>${esc(b.why.race)}. With ${esc(b.primary)} you can later become ${Core.article(paths[0])} ${esc(paths.length > 1 ? paths.slice(0, -1).join(', ') + ' or ' + paths[paths.length - 1] : paths[0])}.</p>
    ${b.why.said.length ? `<p class="note">Because you said: ${b.why.said.map(x => `“${esc(x)}”`).join(', ')}</p>` : ''}
    <button class="btn" data-cc="build" data-v="${i}">Start from this one</button></article>`;
}

function raceCard(r, hint) {
  const R = D.races[r], L = GUIDE.raceLore[r] || {}, on = making.race === r;
  const best = statList(R).filter(([, v]) => v > 0).map(([s, v]) => `${signed(v)} ${STATN[s]}`);
  const more = !on ? '' : `<div class="racemore"><p>${esc(L.desc)}</p>
      <div class="racestats">${statList(R).map(([s, v]) => `<span class="${v > 0 ? 'up' : v < 0 ? 'down' : ''}">${STATN[s]} <b>${signed(v)}</b></span>`).join('')}</div>
      <h3>Special attributes</h3><ul class="plain">${R.traits.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      ${R.choice ? trinHTML() : ''}
      ${fold('Where they come from and how they look', terms([['Home', L.country], ['Known as', L.roles], ['Deity', L.deity], ...Object.entries(L.appearance || {})].filter(([, v]) => v)))}</div>`;
  return `<article class="race ${on ? 'on' : ''}"><button class="racehead" data-cc="race" data-v="${esc(r)}" aria-pressed="${on}"><span><b>${esc(r)}</b> <small>${esc(L.common || '')}</small>${hint ? ' ' + chip('Suggested', 'gilt') : ''}
    <small>${[`${R.hp} HP`, ...best, ...(R.choice ? ['your choice of bonuses'] : [])].map(esc).join(' · ')}</small></span></button>${more}</article>`;
}
function trinHTML() {
  const pick = (key, label, opts) => `<label class="field"><span>${label}</span><select data-ccf="trin.${key}"><option value="">Choose</option>${opts.map(([v, t]) => `<option value="${v}" ${making.trin[key] === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`;
  const rest = [['SPD', '+1 Speed'], ['PER', '+1 Perception'], ['SPE', '+1 Speech'], ['HP', '+5 HP']];
  return `<div class="trin">${pick('dmg', 'First bonus', [['STR', '+1 Strength'], ['AGI', '+1 Agility'], ['KNO', '+1 Knowledge']])}<div class="row2">${pick('a', 'Second bonus', rest)}${pick('b', 'Third bonus', rest)}</div></div>`;
}
// A trait that starts one of several skills asks which.
function pickSkill(name) {
  const list = PrimordiumCharacter.traitSkills(Make.TRAIT[name]);
  return list.length < 2 ? '' : `<label class="field"><span>${esc(name)} starts you with</span><select data-ccf="traitPick.${esc(name)}"><option value="">Choose a skill</option>${list.map(s => `<option ${making.traitPick[name] === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select></label>`;
}
// What a skill's tiers add (Tier 0 comes with Base Tier 1).
const gains = (skill, from, to) => Array.from({ length: Math.max(0, to - from + 1) }, (_, k) => from + k).flatMap(t => [...(t === 1 ? SK[skill].base[0] : []), ...SK[skill].base[t]])
  .map(i => `<div class="gain"><b>${esc(i.name)}</b><small>${i.kind === 'ability' ? `<span class="rarity r-${i.rarity}">${i.rarity}</span> ${esc(i.type)} ability` : 'Perk'}</small><p>${esc(i.usage)}</p></div>`).join('');
// A skill up close, in the bottom sheet, with its own stepper.
function aboutSkill(name) {
  const s = SK[name], stat = Make.damageStat(name), t = Make.tierOf(making, name), y = $('#sheet').open ? $('#sheet').scrollTop : 0;
  const shown = Math.min(4, Math.max(2, t + 1));
  openSheet(`<h2>${esc(name)}</h2><p>${esc(s.intro)}</p>${stat ? `<p class="note">It uses ${STATN[stat]}.</p>` : ''}
    <div class="aboutstep"><span>Tier</span>${stepper(name)}</div>
    ${Array.from({ length: shown }, (_, k) => k + 1).map(k => `<h3>${k === 1 ? 'Your first point' : `Tier ${k}`} ${k <= t ? chip('Yours', 'good') : ''}</h3>${gains(name, k, k)}`).join('')}
    <h3>Later on</h3><p class="note">After Base Tier 4 you choose a path: ${esc(Object.keys(s.paths).join(', '))}.</p>
    <button class="btn" data-act="closesheet">Done</button>`);
  $('#sheet').scrollTop = y;
}

/* ---------- moving between steps ---------- */
function startCreating(fresh = true) {
  if (fresh) making = Make.blankDraft();
  if (!making) return;
  enter();
  saveDraft();
  createView(true);
}
function goStep(step) { making.step = step; saveDraft(); createView(true); }
function moveStep(by) {
  if (making.step === 'quiz') {
    const q = making.q + by;
    if (q >= 0 && q < Make.questions(making).length) { making.q = q; return goStep('quiz'); }
  }
  const list = Make.steps(making), to = list[list.indexOf(making.step) + by];
  if (!to) return leave();
  if (to === 'quiz' && by > 0) making.q = Math.min(making.q, Make.questions(making).length - 1);
  // Open the lists where the chosen things are, and pick gear for the skills the first time.
  if (to === 'skills' && by > 0) { const s = Make.trained(making)[0]; if (s) skillGroup = SK[s].group; }
  if (to === 'gear' && by > 0 && !making.gear.length) making.gear = Make.suggestedGear(making);
  goStep(to);
}
function finishCreating() {
  const c0 = Make.unready(making);
  if (c0) {
    toast([Make.blocker(making, c0)]);
    if (c0 !== 'finish') return goStep(c0);
    const box = $('[data-ccf="name"]'); if (box) box.focus();
    return;
  }
  const c = Make.build(making, blank(''), uid);
  db[c.id] = c;
  making = null;
  saveDraft();
  saveNow();
  const from = FX.lastTap();
  charView(c.id, 'overview');
  toast([`${c.name} is ready`, 'Your sheet is on the tabs below. Turn on Combat when a fight starts.']);
  FX.sparkle(from, '#eab14c', 30);
}

/* ---------- taps and fields ---------- */
const redrawStep = () => { saveDraft(); createView(); };
const CC = {
  back: () => moveStep(-1),
  next: () => making.step === 'finish' ? finishCreating() : moveStep(1),
  skip: () => { making.route = 'browse'; making.build = null; goStep('race'); },
  goto: v => goStep(v),
  route: v => { making.route = v; if (v === 'browse') making.build = null; goStep('basics'); },
  toquiz: () => { making.route = 'quiz'; making.q = 0; goStep('quiz'); },
  retake: () => { making.q = 0; goStep('quiz'); },
  answer(v) {
    const q = Make.questions(making)[making.q];
    if (making.answers[q.id] !== v) making.build = null;
    making.answers[q.id] = v;
    moveStep(1);
  },
  build(v) { Make.applyBuild(making, Number(v)); making.gear = []; goStep('race'); },
  race(v) { making.race = v; redrawStep(); },
  tgroup(v) { traitGroup = v; createView(); },
  sgroup(v) { skillGroup = v; createView(); },
  trait(v) {
    const t = Make.TRAIT[v], on = making.traits.includes(v);
    if (!on && Make.traitCost(making) + t.cost > Make.TRAIT_POINTS) {
      return toast([`${v} costs ${say(t.cost)}`, `You have ${say(Math.max(0, Make.TRAIT_POINTS - Make.traitCost(making)))} left. Flaws give points.`]);
    }
    if (on) { making.traits = making.traits.filter(x => x !== v); delete making.traitPick[v]; } else making.traits.push(v);
    redrawStep();
  },
  about: v => aboutSkill(v),
  more: v => stepDraftSkill(v, 1),
  less: v => stepDraftSkill(v, -1),
  rollwealth() {
    const r = DICE.roll('D4');
    making.wealth = r.total;
    if (making.tier > Make.maxTier(making)) making.tier = 0;
    redrawStep();
    FX.tumble($('.d4 output'), r.total, 4);
  },
  wealth(v) { making.wealth = Number(v); if (making.tier > Make.maxTier(making)) making.tier = 0; redrawStep(); },
  gear(v) { making.gear = making.gear.includes(v) ? making.gear.filter(x => x !== v) : [...making.gear, v]; redrawStep(); }
};
function stepDraftSkill(name, by) {
  if (!Make.step(making, name, by)) return;
  redrawStep();
  if ($('#sheet').open) { aboutSkill(name); const b = $(`#sheet [data-cc="${by > 0 ? 'more' : 'less'}"]`); if (b) b.focus({ preventScroll: true }); }
}
// A typed or chosen field: the name saves as it is typed (no redraw); the others change the screen.
function createField(t) {
  const [key, sub] = t.dataset.ccf.split('.');
  if (key === 'name') { making.name = t.value; return saveDraft(); }
  if (key === 'tier') making.tier = t.checked ? 1 : 0;
  else if (sub) making[key][sub] = t.value;
  redrawStep();
  const again = $(`[data-ccf="${CSS.escape(t.dataset.ccf)}"]`);
  if (again) again.focus({ preventScroll: true });
}
