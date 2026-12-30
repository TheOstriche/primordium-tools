// First Session, chapters 1 and 2: the world, and making a character. A screen is
//   { id, chapter, title, state(): its own data, view(s): its HTML, do: { action(s, value, ctx) }, steps: extra presses of Next, shown(s): after drawing }
// Rules shown here are the guides' own text (rule()) or short versions of it. Players see this screen: no target numbers, and nothing only
// the GM should know (D-020, D-025).
"use strict";
const SCREENS = [];
const CHAPTERS = ['The world', 'Your character', 'Fighting', 'Practice', 'Extras'];
const screen = o => SCREENS.push(o);

/* ---------- 1. the world ---------- */
screen({
  id: 'welcome', chapter: 0, title: 'Welcome',
  view: () => `<div class="title-page"><p class="eyebrow">Your first session</p><h2>Primordium</h2>
    <p class="lead">Meet the world, make a character, and win your first fight.</p>
    <div class="join">${qr()}<div><b>Open the character sheet</b><p>Point your phone's camera at the code. You will make your character there as we go.</p></div></div></div>`
});
// A line with a name still to come ("---") is not shown, nor the line after it, which finishes its sentence.
const VERSES = INTRO_POEM.map(v => v.filter((l, i) => !l.includes('---') && !(v[i - 1] || '').includes('---')));
screen({
  id: 'poem', chapter: 0, title: 'The creation', steps: VERSES.length - 1,
  view: s => `<div class="poem" aria-live="polite">${VERSES[s.step].map(l => `<p>${esc(l)}</p>`).join('')}</div>`
});
let mapSvg = null;   // drawn once, then kept
screen({
  id: 'map', chapter: 0, title: 'The world',
  view: () => `<div class="mapbox" id="mapbox" role="img" aria-label="The map of the world">${mapSvg || '<p class="lead">Drawing the map…</p>'}</div>`,
  async shown() {
    if (mapSvg) return;
    const map = PRIMORDIUM_MAP, vis = MapDraw.defaultVis();
    try { mapSvg = MapDraw.full(map, { vis, terrain: await MapTerrain.dataUrl(map, 1.5, { areas: vis.biomes, ranges: vis.ranges }) }); }
    catch (e) { console.error(e); mapSvg = MapDraw.full(map, { vis }); }
    // Closer in: the land and a little sea around it, rather than the whole sheet.
    const pts = map.coast.flatMap(c => c.pts), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = 45;
    const x = Math.max(0, Math.min(...xs) - pad), y = Math.max(0, Math.min(...ys) - pad);
    const w = Math.min(map.meta.width, Math.max(...xs) + pad) - x, h = Math.min(map.meta.height, Math.max(...ys) + pad) - y;
    mapSvg = mapSvg.replace(/viewBox="[^"]*" width="[^"]*" height="[^"]*"/, `viewBox="${[x, y, w, h].map(Math.round).join(' ')}" style="aspect-ratio:${Math.round(w)}/${Math.round(h)}"`);
    const box = $('#mapbox'); if (box) box.innerHTML = mapSvg;
  }
});
screen({
  id: 'how', chapter: 0, title: 'How to play', state: () => ({ sides: 0, value: 0 }),
  view: s => `${head('How you play')}
    <div class="three">
      <div class="panel"><p class="eyebrow">1</p><h4>The GM sets the scene</h4><p>Your Game Master describes the world and plays everyone else in it.</p></div>
      <div class="panel"><p class="eyebrow">2</p><h4>You say what you do</h4><p>Anything your character could try. Describe it in your own words.</p></div>
      <div class="panel"><p class="eyebrow">3</p><h4>Dice and cards</h4><p>Dice settle what you attempt. In a fight, you also play cards from your own deck.</p></div>
    </div>
    <div class="demo"><p class="ask">Six dice, each named for its number of sides. Click one to roll it.</p>
      <div class="dice-row">${[4, 6, 8, 10, 12, 20].map(f => `<button type="button" class="die-btn" data-do="roll" data-v="${f}" aria-label="Roll a D${f}">${die(f, s.sides === f ? s.value : 0, { fresh: s.fresh && s.sides === f })}</button>`).join('')}</div>
      <p class="note"><b>2D6+3</b> means: roll two D6, add them together, then add 3. Your phone has all of these dice too.</p></div>`,
  do: { roll(s, v) { s.sides = +v; s.value = roll(+v); s.fresh = true; } }
});

/* ---------- 2. your character ---------- */
const STAT_EXAMPLE = { Strength: 'Force a door open.', Agility: 'Dodge a falling rock.', Knowledge: 'Work out what a strange device does.', Speed: 'Outrun something.', Perception: 'Hear footsteps behind you.', Speech: 'Talk your way past a guard.' };
screen({
  id: 'stats', chapter: 1, title: 'Stats', state: () => ({ pick: 'Strength' }),
  view: s => `${head('Six stats, and your HP', 'You add a stat to your rolls. A stat can also be below zero, and then it takes away.')}
    <div class="statgrid">${Object.values(STAT_NAMES).map(n => `<button type="button" class="statbtn" data-do="pick" data-v="${n}" aria-pressed="${s.pick === n}">${n}</button>`).join('')}<button type="button" class="statbtn hpb" data-do="pick" data-v="HP" aria-pressed="${s.pick === 'HP'}">HP</button></div>
    <div class="demo big"><h3>${s.pick}</h3><p>${esc(rule('stats', s.pick))}</p>${STAT_EXAMPLE[s.pick] ? `<p class="lead">For example: ${STAT_EXAMPLE[s.pick]}</p>` : ''}</div>`,
  do: { pick(s, v) { s.pick = v; } }
});
const TASKS = [['fresh', 'Follow fresh tracks', 'PER', 'easier'], ['rough', 'Climb a rough wall', 'AGI', 'easier'], ['rain', 'Follow day-old tracks after rain', 'PER', 'harder'], ['sheer', 'Climb a sheer cliff', 'AGI', 'harder']];
screen({
  id: 'try', chapter: 1, title: 'Trying something', state: () => ({ task: 'fresh', help: false, r: 0 }),
  view(s) {
    const t = TASKS.find(x => x[0] === s.task), stat = R.hero.stats[t[2]], total = s.r + stat + (s.help ? 2 : 0);
    return `${head('Trying something', 'Say what your character does. The GM names the stat that fits. Roll a D10 and add it.')}
      <div class="demo"><p class="ask">What does our example hero try?</p>${choices('task', TASKS.map(x => [x[0], x[1]]), s.task)}
        <div class="sum">${die(10, s.r, { fresh: s.fresh })}<i>+</i>${plus(signed(stat), STAT_NAMES[t[2]])}${s.help ? `<i>+</i>${plus('+2', 'a friend helps')}` : ''}<i>=</i><span class="total">${s.r ? total : '?'}</span></div>
        <div class="btns mid">${btn('roll', s.r ? 'Roll again' : 'Roll')}${btn('help', s.help ? 'Without help' : 'A friend helps', { ghost: true })}</div>
        <p class="note mid">This is one of the ${t[3]} ones. ${t[3] === 'harder' ? 'You need a higher roll.' : 'A lower roll may be enough.'} The GM tells you how it goes.</p></div>
      ${facts([['Helping', esc(rule('checks', 'Helping'))], ['Trying again', esc(rule('checks', 'Trying again'))]])}`;
  },
  do: { task(s, v) { s.task = v; s.r = 0; }, help(s) { s.help = !s.help; }, roll(s) { s.r = roll(10); s.fresh = true; } }
});
screen({
  id: 'races', chapter: 1, title: 'Races', state: () => ({ pick: 'Trin' }),
  view(s) {
    const L = GUIDE.raceLore, x = D.races[s.pick], l = L[s.pick];
    const up = x.stats.map((v, i) => [v, STAT_NAMES[Core.STATS[i]]]).filter(([v]) => v);
    return `${head('Eleven races', 'Your race sets your starting HP and stats, and gives you something special.')}
      <div class="split"><div class="racelist">${Object.keys(D.races).map(r => `<button type="button" data-do="pick" data-v="${esc(r)}" aria-pressed="${r === s.pick}"><b>${esc(r)}</b><small>${esc(L[r].common)}</small></button>`).join('')}</div>
      <div class="demo"><h3>${esc(s.pick)} <small>${esc(l.roles)}</small></h3><p>${esc(l.desc)}</p>
        <div class="tags"><span class="tag gilt">${x.hp} HP</span>${up.map(([v, n]) => `<span class="tag ${v > 0 ? 'good' : ''}">${signed(v)} ${n}</span>`).join('')}</div>
        <ul>${x.traits.map(t => `<li>${esc(t)}</li>`).join('')}</ul></div></div>`;
  },
  do: { pick(s, v) { s.pick = v; } }
});
screen({
  id: 'phone-race', chapter: 1, title: 'Phones: race', pause: true,
  view: () => phones('Start your character', ['Tap <b>Create a character</b>.', '<b>Answer some questions</b> and get three suggestions, or <b>Choose for yourself</b>.', 'Read <b>The basics</b> if you like, then go on until you have <b>chosen your race</b>.'],
    'Stop when you reach Skills and background. We explain those next.')
});
screen({
  id: 'skills', chapter: 1, title: 'Skills', state: () => ({ skill: 'Sword', tier: 1 }),
  view(s) {
    const k = D.skills.find(x => x.name === s.skill), paths = Object.keys(k.paths);
    const list = s.tier === 'path' ? [] : [...(s.tier === 1 ? k.base[0] : []), ...k.base[s.tier]];
    const groups = [...new Set(D.skills.map(x => x.group))], label = { Physical: 'Weapons and shield', Mental: 'Magic', Attribute: 'Attributes', Other: 'Other' };
    return `${head('Skills give you abilities', 'You start with 2 skill points, each in a different skill, and earn more as you level up. One point is one tier.')}
      <div class="split skills"><div class="skilllist">${groups.map(g => `<p class="eyebrow">${label[g]}</p><div>${D.skills.filter(x => x.group === g).map(x => `<button type="button" data-do="skill" data-v="${esc(x.name)}" aria-pressed="${x.name === s.skill}">${esc(x.name)}</button>`).join('')}</div>`).join('')}</div>
      <div class="demo"><h3>${esc(s.skill)}</h3><p>${esc(GUIDE.skillNotes[s.skill].summary)}</p>
        <div class="ladder">${[1, 2, 3, 4].map(t => `<button type="button" data-do="tier" data-v="${t}" aria-pressed="${s.tier === t}"><b>${t}</b><small>Tier</small></button>`).join('<i></i>')}<i></i><button type="button" class="path" data-do="tier" data-v="path" aria-pressed="${s.tier === 'path'}"><b>Path</b><small>from level ${Core.PATH_TIER_LEVELS[1]}</small></button></div>
        ${s.tier === 'path' ? `<p>After Tier 4 you choose one path to specialize in:</p><div class="tags">${paths.map(p => `<span class="tag gilt">${esc(p)}</span>`).join('')}</div><p class="note">Each path has four tiers of its own.</p>`
          : `<p class="eyebrow">${s.tier === 1 ? 'Your first point gives you' : `Tier ${s.tier} adds`}</p><ul class="gains">${list.map(i => `<li><b>${esc(i.name)}</b> ${i.kind === 'ability' ? `${card(i.rarity)} <small>${esc(i.type)}</small>` : '<small>Perk, always on</small>'}<span>${esc(i.usage)}</span></li>`).join('')}</ul>`}</div></div>`;
  },
  do: { skill(s, v) { s.skill = v; s.tier = 1; }, tier(s, v) { s.tier = v === 'path' ? v : +v; } }
});
const TRAIT_SHOW = ['Strong', 'Herculean', 'Weak', 'Nimble', 'Keen', 'Slow', 'Nervous Talker', 'Young', 'Old', 'Soldier', 'Healer', 'Light Footed'].map(n => D.traits.find(t => t.name === n));
screen({
  id: 'background', chapter: 1, title: 'Background', state: () => ({ on: ['Strong'] }),
  view(s) {
    const spent = R.sum(s.on.map(n => TRAIT_SHOW.find(t => t.name === n).cost)), left = 2 - spent;
    return `${head('Background traits', 'Who you were before. You have 2 points. A flaw gives points back. Traits <b>never change</b>, so take your time.')}
      <div class="demo"><div class="balance ${left < 0 ? 'over' : ''}"><b class="num">${left < 0 ? -left : left}</b><span>${left < 0 ? 'points over. Take a flaw, or give something up.' : left === 1 ? 'point left' : 'points left'}</span></div>
        <p class="ask">A few of them. Click to take or drop one.</p>
        <div class="traits">${TRAIT_SHOW.map(t => `<button type="button" class="${t.cost < 0 ? 'flaw' : ''}" data-do="toggle" data-v="${esc(t.name)}" aria-pressed="${s.on.includes(t.name)}"><b>${esc(t.name)}</b><span>${esc(t.effect)}</span><small>${t.cost < 0 ? `gives ${-t.cost}` : `costs ${t.cost}`}</small></button>`).join('')}</div></div>
      <p class="note">One trait for each stat, one for age, one previous job, and one that changes how you play. Up to ${PrimordiumCharacter.TRAIT_MAX} in all.</p>`;
  },
  do: { toggle(s, v) {
    if (s.on.includes(v)) { s.on = s.on.filter(x => x !== v); return; }
    const group = n => TRAIT_SHOW.find(t => t.name === n).group, g = group(v);
    s.on = [...(g === 'Other' ? s.on : s.on.filter(x => group(x) !== g)), v];
  } }
});
screen({
  id: 'phone-skills', chapter: 1, title: 'Phones: skills', pause: true,
  view: () => phones('Choose skills and background', ['On <b>Skills</b>, train two different skills. Tap a skill to read what it gives you.', 'On <b>Background</b>, spend your 2 trait points.', 'Switch between the two as often as you like.'],
    'Not sure? Start with one way to attack, and one thing that sounds fun. Stop when you reach Starting wealth.')
});
screen({
  id: 'gear', chapter: 1, title: 'Marks and gear', state: () => ({ marks: 0, gear: 0 }),
  view: s => `${head('Marks and gear', 'Two D4 rolls: one for your money, one for the state of your equipment.')}
    <div class="two gear">
      <div class="demo"><div class="rollrow"><h3>Starting marks</h3>${die(4, s.marks, { fresh: s.fresh === 'marks' })}${btn('roll', 'Roll', { v: 'marks' })}</div>
        <table>${GUIDE.wealth.map(w => `<tr class="${w.roll === s.marks ? 'hit' : ''}"><td class="n">${w.roll}</td><td>${w.marks} marks</td></tr>`).join('')}</table></div>
      <div class="demo"><div class="rollrow"><h3>Starting equipment</h3>${die(4, s.gear, { fresh: s.fresh === 'gear' })}${btn('roll', 'Roll', { v: 'gear' })}</div>
        <table>${GUIDE.equipment.map(w => `<tr class="${w.roll === s.gear ? 'hit' : ''}"><td class="n">${w.roll}</td><td>${esc(w.gear)}</td></tr>`).join('')}</table></div>
    </div>
    ${facts([['Marks', 'Copper is 1 mark, silver is 10, gold is 100. A meal is about 1, and a night at an inn about 3.'], ['Condition', 'Weapons and armor wear down, and break at 0. They can be repaired.'], ['Tier', 'Better materials have a higher tier. Everyone starts at Tier 0, or 1 with luck.']])}`,
  do: { roll(s, v) { s[v] = roll(4); s.fresh = v; } }
});
screen({
  id: 'phone-gear', chapter: 1, title: 'Phones: gear and name', pause: true,
  view: () => phones('Finish your character', ['Roll for your <b>starting wealth</b>.', 'Roll for your <b>equipment</b>, and tell your GM about your character. The GM decides what you have.', 'Look everything over, and <b>give your character a name</b>.'],
    'Then go around the table: who are you, and what are you good at?')
});
