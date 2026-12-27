// Guided character creation, the screens: how to begin, the basics, the questionnaire and its suggested builds, then
// race, skills and background traits together, starting wealth, equipment with the GM, and a last look. Explanations are
// the guides' own text (../shared/guide-data.js); the rules are in creation.js, and the introduction and questions in
// ../creation-data.js.
// The draft (making, in store.js) is saved on every tap, so a half-made character waits on the list.
// Buttons carry data-cc (what to do, the CC table) and data-v (with what); typed fields carry data-ccf.
"use strict";

const Make = window.PrimordiumCreation, GUIDE = window.PRIMORDIUM_GUIDE, BASICS = window.SHEET_CREATION.basics;
const rule = (section, term) => (GUIDE.rules.find(s => s.id === section).entries.find(e => e[0] === term) || ['', ''])[1];
const draftSheet = () => totals(Make.build(making, blank(''), uid));   // live totals for the choices so far
const statList = race => STATS.map((s, i) => [s, race.stats[i]]);
const signed = Core.signed;
const say = v => Core.plural(v, 'point');
let skillGroup = 'Physical', traitSection = 'stats';   // the open list on each side of the kit step

/* ---------- drawing a step ---------- */
const STEP_NAMES = { start: 'New character', basics: 'The basics', quiz: 'Questions', builds: 'Suggestions', race: 'Race', kit: 'Skills and background', wealth: 'Wealth', gear: 'Equipment', finish: 'Last look' };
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
  const wait = s === 'kit' && !making.side ? 'Pick either one. You can switch at any time.' : Make.blocker(making), last = s === 'finish';
  const next = s === 'quiz' ? (making.answers[Make.questions(making)[making.q].id] ? 'Next' : '') : s === 'builds' ? '' : last ? 'Create character' : 'Next';
  return `<div class="ccbar"><div>
    ${wait && !last ? `<p>${esc(wait)}</p>` : ''}
    <button class="btn ghost" data-cc="back" data-v="">Back</button>
    ${next ? `<button class="btn" data-cc="next" data-v="" ${wait && !last ? 'disabled' : ''}>${next}</button>` : `<button class="btn ghost" data-cc="skip" data-v="">Choose for myself</button>`}
  </div></div>`;
}
const fold = (title, html, open = false) => `<details class="fold" ${open ? 'open' : ''}><summary>${esc(title)}</summary><div>${html}</div></details>`;
const terms = pairs => `<dl class="terms">${pairs.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>`;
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
      <p class="lead">Here is what you will decide.</p>
      ${terms(GUIDE.rules.find(s => s.id === 'creation').entries)}</section>
    <section><h3>Before you choose</h3>
      ${BASICS.map(b => fold(b.title, terms(b.entries.map(e => e.rule ? [e.rule[1], rule(...e.rule)] : e)))).join('')}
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

  // Skills and background traits on one step, because each changes what the other is worth. The player picks which to
  // open first and switches freely; both balances stay in view, and either may be overspent until it is time to go on.
  kit() {
    const lead = 'Your skills are what you can do. Your background is who you were before. Each can change what you want from the other, so switch between them as often as you like.';
    if (!making.side) {
      return `<section><h2>Skills and background</h2><p class="lead">${lead}</p><h3>Where do you want to begin?</h3>
        <button class="route" data-cc="side" data-v="skills"><b>Skills first</b><span>Decide what you can do, then choose a background that supports it.</span></button>
        <button class="route" data-cc="side" data-v="traits"><b>Background first</b><span>Decide who you were, then choose skills that fit.</span></button></section>`;
    }
    const b = Make.budget(making), tleft = Make.traitsLeft(making), on = making.side;
    const tab = (side, title, left) => `<button role="tab" aria-selected="${on === side}" data-cc="side" data-v="${side}" class="${left < 0 ? 'over' : left === 0 ? 'done' : ''}"><b>${title}</b><span>${left < 0 ? `${-left} over` : `${left} left`}</span></button>`;
    const chosen = on === 'skills'
      ? Make.trained(making).map(s => `<button class="chosen" data-cc="about" data-v="${esc(s)}">${esc(s)} ${Make.tierOf(making, s)}</button>`)
      : making.traits.map(x => `<button class="chosen" data-cc="trait" data-v="${esc(x)}" aria-label="Remove ${esc(x)}">${esc(x)} ×</button>`);
    return `<section class="kithead"><h2>Skills and background</h2></section>
      <div class="tally"><div class="kittabs" role="tablist">${tab('skills', 'Skills', b.left)}${tab('traits', 'Background', tleft)}</div>
        <div>${chosen.join('') || `<span>${on === 'skills' ? 'Nothing trained yet.' : `No traits yet. Up to ${PrimordiumCharacter.TRAIT_MAX}, or none.`}</span>`}${on === 'traits' && chosen.length ? `<span class="count">${chosen.length} of ${PrimordiumCharacter.TRAIT_MAX}</span>` : ''}</div></div>
      ${on === 'skills' ? skillsHTML() : traitsHTML()}`;
  },

  wealth() {
    const w = Make.wealthRow(making);
    return `<section><h2>Starting wealth</h2><p class="lead">${esc(rule('creation', 'Starting wealth'))}</p>${d4HTML('wealth')}
        ${w ? `<div class="racebox marksbox"><b>${w.marks} marks</b></div>` : ''}</section>
      ${w ? '' : '<p class="note">You can also leave this for later and go on.</p>'}`;
  },

  // The equipment roll belongs to the conversation with the GM, so nothing here is picked for the player.
  gear() {
    const w = Make.gearRow(making), good = Make.suggestedGear(making), names = Object.keys(Items.GEAR);
    const pick = x => `<button class="tog ${making.gear.includes(x) ? 'on' : ''}" data-cc="gear" data-v="${esc(x)}" aria-pressed="${making.gear.includes(x)}">${esc(x)}</button>`;
    const line = x => { const d = Make.gearItem(making, x, uid); return `<div class="eq"><b>${esc(d.name)}</b><span>${esc([d.kind === 'armor' && d.slot !== 'Shield' ? `${d.armor} armor` : '', d.desc].filter(Boolean).join(' · '))}</span></div>`; };
    return `<section><h2>Equipment, with your GM</h2><p class="lead">${esc(rule('creation', 'Starting equipment'))}</p>
        <p class="warnbox soft">Do this part together. Tell your GM about your character first. If you are not with your GM now, go on without it: you can add equipment later on the Inventory tab.</p>
        ${d4HTML('gearRoll')}
        ${w ? `<div class="racebox"><p>${esc(w.gear)}</p></div>` : ''}</section>
      ${w ? `<section><h3>What your GM gives you</h3>
        ${good.length ? `<p class="note">Fits your skills</p><div class="chips gearpick">${good.map(pick).join('')}</div><p class="note">Everything else</p>` : ''}
        <div class="chips gearpick">${names.filter(x => !good.includes(x)).map(pick).join('')}</div>
        ${Make.maxTier(making) ? `<label class="ccheck"><input type="checkbox" data-ccf="tier" ${making.tier ? 'checked' : ''}> Tier 1 gear, if your GM agrees</label>` : ''}
        ${making.gear.includes('Heavy armor') && draftSheet().st.STR < 3 ? `<p class="warnbox soft">Heavy armor: ${esc(rule('defense', 'Heavy armor'))}</p>` : ''}
        ${making.gear.map(line).join('')}</section>` : ''}`;
  },

  finish() {
    const made = Make.build(making, blank(''), uid), T = totals(made), list = Make.trained(making), b = Make.budget(making), left = Math.max(0, b.left), tleft = Make.traitsLeft(making);
    const settle = Make.settle(making), w = Make.wealthRow(making), g = Make.gearRow(making), row = (title, step, html) => `<section class="look"><div class="listbar"><h3>${title}</h3><button class="link" data-cc="goto" data-v="${step}">Change</button></div>${html}</section>`;
    return `<section><h2>Name your character</h2><form id="createForm"><input data-ccf="name" value="${esc(making.name)}" maxlength="60" placeholder="Character name" aria-label="Character name" autocomplete="off" enterkeyhint="done"></form></section>
      <section><div class="statgrid">${STATS.map(s => `<div class="stat"><span>${STATN[s]}</span><b>${T.st[s]}</b></div>`).join('')}</div>
        <div class="row3">${stat('HP', T.maxhp)}${stat('Armor', T.armor)}${stat('Movement', Core.movement(T.st.SPD) + 'M')}</div></section>
      ${row(making.race || 'Race', 'race', making.race ? `<ul class="plain">${D.races[making.race].traits.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '<p class="note">Not chosen yet.</p>')}
      ${row('Background', 'kit.traits', (making.traits.length ? Make.traitsOf(making).map(t => `<div class="eq"><b>${esc(t.name)}</b><span>${esc(t.effect)}</span></div>`).join('') : '<p class="note">No background traits.</p>') + (tleft > 0 ? `<p class="note">${say(tleft)} unspent. Traits can only be chosen now.</p>` : ''))}
      ${row('Skills', 'kit.skills', (list.map(s => `<details class="item"><summary><b>${esc(s)}</b><span>Tier ${Make.tierOf(making, s)}</span></summary>${gains(s, 1, Make.tierOf(making, s))}</details>`).join('') || '<p class="note">Nothing trained.</p>') + (left ? `<p class="note">${say(left)} left to spend. You can also do that later on the Skills tab.</p>` : ''))}
      ${damageRows(made, T).length ? `<section class="look"><h3>Damage bonus</h3><p class="note">${esc(rule('damage', 'Using your bonus'))}</p>${damageRows(made, T).map(r => `<div class="dmghead"><b>${esc(r.skill)}</b><strong>+${Core.abilityBonus(r.total, {})}</strong></div>`).join('')}</section>` : ''}
      ${row('Wealth', 'wealth', w ? `<p>${w.marks} marks</p>` : '<p class="note">Not rolled yet. Add your marks on the Sheet tab when you do.</p>')}
      ${row('Equipment', 'gear', g && making.gear.length ? `<p>${making.gear.map(esc).join(', ')}</p>` : '<p class="note">Still to settle with your GM. Add it on the Inventory tab when you do.</p>')}
      ${settle.length ? `<section class="look"><h3>Settle with your GM</h3><p class="note">The sheet does not apply these by itself.</p>${settle.map(t => `<div class="eq"><b>${esc(t.name)}</b><span>${esc(t.effect)}</span></div>`).join('')}</section>` : ''}`;
  }
};

/* ---------- the two sides of the kit step ---------- */
function traitsHTML() {
  const pick = suggested(), S = GUIDE.traitSections.find(s => s.id === traitSection), inGroup = g => D.traits.filter(t => t.group === g);
  // One button per trait. In a group that allows one, choosing another swaps it.
  const tile = t => `<button class="trait" data-cc="trait" data-v="${esc(t.name)}" aria-pressed="${making.traits.includes(t.name)}"><span><b>${esc(t.name)}</b><em class="${t.cost < 0 ? 'gives' : ''}">${t.cost > 0 ? `costs ${t.cost}` : t.cost < 0 ? `gives ${-t.cost}` : 'free'}</em></span><small>${esc(t.effect)}</small>${pick && pick.traits.includes(t.name) ? chip('Suggested', 'gilt') : ''}</button>`;
  const short = S.id === 'stats' || S.id === 'age';   // a scale from lowest to highest, two to a row
  const count = s => making.traits.filter(x => s.groups.includes(Make.TRAIT[x].group)).length;
  return `<p class="note">${esc(GUIDE.traitsIntro)}</p>
    <div class="seg">${GUIDE.traitSections.map(s => `<button data-cc="tsection" data-v="${s.id}" aria-pressed="${traitSection === s.id}">${esc(s.title)}${count(s) ? ` · ${count(s)}` : ''}</button>`).join('')}</div>
    <p class="lead sectionnote">${esc(S.note)}</p>
    ${S.groups.map(g => {
      const list = inGroup(g); if (short) list.sort((a, b) => a.cost - b.cost);
      return `${S.groups.length > 1 ? `<h3>${esc(g)}</h3>` : ''}<div class="traits ${short ? 'two' : ''}">${list.map(t => tile(t) + (making.traits.includes(t.name) ? pickSkill(t.name) : '')).join('')}</div>`;
    }).join('')}`;
}
function skillsHTML() {
  const lock = Make.lockedBy(making);
  if (lock) return `<p class="warnbox soft">${esc(lock)}: ${esc(Make.TRAIT[lock].effect)} You will gain skill points as you level up.</p>`;
  const T = draftSheet(), pick = suggested();
  const skillRow = s => {
    const t = Make.tierOf(making, s.name), note = GUIDE.skillNotes[s.name] || {}, stat = Make.damageStat(s.name), hint = pick && (pick.skills[s.name] || pick.magicPick === s.name), job = Make.freeSkills(making)[s.name] - (Make.raceSkill(making) === s.name ? 1 : 0);
    return `<div class="skillpick ${t ? 'on' : ''}"><button class="skillname" data-cc="about" data-v="${esc(s.name)}"><b>${esc(s.name)}</b>${hint ? ' ' + chip('Suggested', 'gilt') : ''}${job > 0 ? ' ' + chip('1 from your background', 'good') : ''}${Make.raceSkill(making) === s.name ? ' ' + chip(`1 from ${making.race}`, 'good') : ''}
        <small>${esc(note.summary || s.intro)}</small><small class="more">${stat ? `Uses ${STATN[stat]} (yours is ${signed(T.st[stat])}) · ` : ''}See what you get</small></button>${stepper(s.name)}</div>`;
  };
  return `<p class="note">${esc(rule('creation', 'Skills'))} A point trains the first tier, which gives you abilities or perks. You gain more points as you level up, and can raise the same skill then.${making.route !== 'quiz' ? ' Not sure? <button class="link inline" data-cc="toquiz" data-v="">Answer some questions instead</button>' : ''}</p>
    ${Make.hasRacePoint(making) ? `<label class="field racepoint"><span>Your ${esc(making.race)} skill point trains</span><select data-ccf="magicPick"><option value="">Choose a magic</option>${D.skills.filter(s => Make.isMagic(s.name)).map(s => `<option value="${esc(s.name)}" ${making.magicPick === s.name ? 'selected' : ''} ${making.skills[s.name] ? 'disabled' : ''}>${esc(s.name)}${making.skills[s.name] ? ' (has your own point)' : ''}</option>`).join('')}</select><small class="note">It is separate from your 2 points, and goes to a magic you have not spent one on.</small></label>` : ''}
    ${Make.skillNotes(making).map(x => `<p class="warnbox soft">${esc(x)}</p>`).join('')}
    <div class="seg">${[...new Set(D.skills.map(s => s.group))].map(g => `<button data-cc="sgroup" data-v="${g}" aria-pressed="${skillGroup === g}">${g === 'Physical' ? 'Weapons' : g === 'Mental' ? 'Magic' : g === 'Attribute' ? 'Attributes' : g}</button>`).join('')}</div>
    ${D.skills.filter(s => s.group === skillGroup).map(skillRow).join('')}`;
}

/* ---------- parts ---------- */
// A D4 to roll here, or to enter from the table. key: the draft's field, 'wealth' or 'gearRoll'.
const d4HTML = key => `<div class="d4">${DICE.svg(4)}<output aria-live="polite">${making[key] || '–'}</output></div>
  <button class="btn ${making[key] ? 'ghost' : ''}" data-cc="roll" data-v="${key}">${making[key] ? 'Roll again' : 'Roll the D4'}</button>
  <p class="note">Rolled at the table? Tap what you got.</p>
  <div class="d4row">${[1, 2, 3, 4].map(r => `<button class="tog ${making[key] === r ? 'on' : ''}" data-cc="rolled" data-v="${key}.${r}" aria-pressed="${making[key] === r}">${r}</button>`).join('')}</div>`;
const stepper = name => `<div class="mini"><button data-cc="less" data-v="${esc(name)}" aria-label="Lower ${esc(name)}" ${making.skills[name] ? '' : 'disabled'}>−</button><output>${Make.tierOf(making, name)}</output>
  <button data-cc="more" data-v="${esc(name)}" aria-label="Raise ${esc(name)}" ${Make.canRaise(making, name) ? '' : 'disabled'}>+</button></div>`;

function buildCard(b, i) {
  const race = GUIDE.raceLore[b.race] || {}, paths = Object.keys(SK[b.primary].paths);
  const skills = [...Object.entries(b.skills), ...(b.magicPick ? [[b.magicPick, 1]] : [])].map(([s, t]) => `${s} ${t}`);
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
  .map(i => `<div class="gain"><b>${esc(i.name)}</b><small>${i.kind === 'ability' ? `<span class="rarity r-${i.rarity}">${i.rarity}</span> ${esc(i.type)} ability` : 'Perk'}</small><p>${esc(i.usage)}</p>${['Physical', 'Mental'].includes(SK[skill].group) && Core.bonusNote(i) ? `<p class="dmgline">${Core.bonusNote(i)}</p>` : ''}</div>`).join('');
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
  // Open the lists where the chosen things are.
  if (to === 'kit' && by > 0) {
    const s = Make.trained(making)[0], t = making.traits[0];
    if (s) skillGroup = SK[s].group;
    if (t) traitSection = GUIDE.traitSections.find(x => x.groups.includes(Make.TRAIT[t].group)).id;
  }
  goStep(to);
}
function finishCreating() {
  const c0 = Make.unready(making);
  if (c0) {
    toast([Make.blocker(making, c0)]);
    if (c0 === 'kit' && !making.side) making.side = 'skills';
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
  goto(v) { const [step, side] = v.split('.'); if (side) making.side = side; goStep(step); },
  side(v) { making.side = v; saveDraft(); createView(true); },
  route: v => { making.route = v; if (v === 'browse') making.build = null; goStep('basics'); },
  toquiz: () => { making.route = 'quiz'; making.q = 0; goStep('quiz'); },
  retake: () => { making.q = 0; goStep('quiz'); },
  answer(v) {
    const q = Make.questions(making)[making.q];
    if (making.answers[q.id] !== v) making.build = null;
    making.answers[q.id] = v;
    moveStep(1);
  },
  build(v) { Make.applyBuild(making, Number(v)); making.side = ''; goStep('race'); },
  race(v) { making.race = v; redrawStep(); },
  tsection(v) { traitSection = v; createView(); },
  sgroup(v) { skillGroup = v; createView(); },
  trait(v) {
    if (making.traits.includes(v)) { Make.dropTrait(making, v); return redrawStep(); }
    const { no, old } = Make.takeTrait(making, v);
    if (no) return toast([`${v} not added`, no]);
    redrawStep();
    if (Make.lockedBy(making)) toast([`${v} chosen`, 'It rules out every other trait, and all starting skills.']);
    else if (old.length) toast([`${v} replaces ${old.join(', ')}`, Make.TRAIT[v].group === 'Age' ? 'You can only be one age.' : `Only one ${Make.TRAIT[v].group} trait at a time.`]);
  },
  about: v => aboutSkill(v),
  more: v => stepDraftSkill(v, 1),
  less: v => stepDraftSkill(v, -1),
  roll(key) { const r = DICE.roll('D4'); CC.rolled(`${key}.${r.total}`); FX.tumble($('.d4 output'), r.total, 4); },
  rolled(v) {
    const [key, r] = v.split('.');
    making[key] = Number(r);
    if (making.tier > Make.maxTier(making)) making.tier = 0;
    redrawStep();
  },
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
  if (key === 'magicPick') making.magicPick = t.value;
  else if (key === 'tier') making.tier = t.checked ? 1 : 0;
  else if (sub) making[key][sub] = t.value;
  redrawStep();
  const again = $(`[data-ccf="${CSS.escape(t.dataset.ccf)}"]`);
  if (again) again.focus({ preventScroll: true });
}
