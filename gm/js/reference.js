// Reference tab: quick lookup for skills, NPCs (stat blocks), races and traits, and the rules docs.
(function () {
  const { h, fill, toast } = UI;
  const DATA = window.PRIMORDIUM_DATA || { skills: [], races: {}, traits: {} };
  const DOCS = window.PRIMORDIUM_DOCS || [];

  const state = {
    section: 'skills',
    skill: DATA.skills.length ? DATA.skills[0].name : null,
    skillSearch: '',
    enemy: null,
    enemyFilter: { text: '', family: '', role: '' },
    traitCategory: '',
    doc: DOCS.length ? DOCS[0].id : null
  };
  let els = {};

  function render(root) {
    els = { nav: h('div.ref-nav'), list: h('div.ref-list'), detail: h('div.ref-detail') };
    fill(root, els.nav, h('div.ref-layout', els.list, els.detail));
    draw();
  }

  function draw() {
    const sections = [['skills', 'Skills'], ['enemies', 'NPCs'], ['races', 'Races and traits'], ['rules', 'Rules']];
    fill(els.nav, sections.map(([id, label]) => h('button.toggle' + (state.section === id ? '.on' : ''), {
      onclick: () => { state.section = id; draw(); }
    }, label)));
    ({ skills: drawSkills, enemies: drawEnemies, races: drawRaces, rules: drawRules })[state.section]();
  }

  // ---------- Skills ----------

  const entries = skill => {
    const out = [];
    for (const [tier, list] of Object.entries(skill.base || {})) list.forEach(e => out.push({ e, where: 'Tier ' + tier }));
    for (const [path, tiers] of Object.entries(skill.paths || {})) {
      for (const [tier, list] of Object.entries(tiers)) list.forEach(e => out.push({ e, where: path + ' ' + tier }));
    }
    return out;
  };

  function drawSkills() {
    const q = state.skillSearch.trim().toLowerCase();
    const search = h('input.search', {
      type: 'search', placeholder: 'Search skills, abilities, perks…', value: state.skillSearch,
      oninput: e => { state.skillSearch = e.target.value; drawSkillList(); }
    });
    const listBody = h('div');
    fill(els.list, search, listBody);
    function drawSkillList() {
      const q2 = state.skillSearch.trim().toLowerCase();
      if (!q2) {
        const groups = [...new Set(DATA.skills.map(s => s.group))];
        fill(listBody, groups.map(g => [
          h('div.list-group', g),
          DATA.skills.filter(s => s.group === g).map(s => h('div.list-item' + (s.name === state.skill ? '.on' : ''), {
            onclick: () => { state.skill = s.name; draw(); }
          }, s.name))
        ]));
        return;
      }
      const hits = [];
      for (const s of DATA.skills) {
        if (s.name.toLowerCase().includes(q2)) hits.push(h('div.list-item' + (s.name === state.skill ? '.on' : ''), { onclick: () => { state.skill = s.name; draw(); } }, s.name, h('span.muted.small', ' skill')));
        for (const { e, where } of entries(s)) {
          if ((e.name + ' ' + e.desc + ' ' + e.usage).toLowerCase().includes(q2)) {
            hits.push(h('div.list-item', { onclick: () => { state.skill = s.name; draw(); scrollToEntry(e.name); } },
              e.name, h('div.muted.small', s.name + ' · ' + where + ' · ' + (e.kind === 'perk' ? 'Perk' : e.rarity + ' ' + e.type))));
          }
        }
      }
      fill(listBody, hits.length ? hits.slice(0, 200) : h('p.muted.small', 'Nothing matches.'));
    }
    drawSkillList();
    if (q) search.focus();

    const skill = DATA.skills.find(s => s.name === state.skill);
    if (!skill) return fill(els.detail, h('p.muted', 'Choose a skill.'));
    const tierBlock = (title, list) => h('div.tier',
      h('h3', title),
      h('div.entry-grid', list.map(entryCard)));
    fill(els.detail,
      h('h1', skill.name), h('p.muted', skill.group + ' skill'), h('p', skill.intro),
      Object.entries(skill.base || {}).map(([tier, list]) => tierBlock(tier === '0' ? 'Tier 0' : 'Base Tier ' + tier, list)),
      Object.entries(skill.paths || {}).map(([path, tiers]) => h('div.path',
        h('h2', path + ' path'),
        Object.entries(tiers).map(([tier, list]) => tierBlock('Path Tier ' + tier + ' (from level ' + PrimordiumCore.PATH_TIER_LEVELS[tier] + ')', list)))));
  }

  function entryCard(e) {
    return h('div.entry', { 'data-name': e.name },
      h('div.entry-head',
        h('strong', e.name),
        e.kind === 'perk' ? h('span.tag', 'Perk')
          : [h('span.rarity.rarity-' + String(e.rarity).toLowerCase(), e.rarity), h('span.chip', e.type)]),
      e.desc ? h('p.small.muted', e.desc) : null,
      e.usage ? h('p.small', e.usage) : null);
  }

  function scrollToEntry(name) {
    const el = [...els.detail.querySelectorAll('.entry')].find(x => x.dataset.name === name);
    if (el) {
      el.scrollIntoView({ block: 'center' });
      el.classList.add('flash');
      setTimeout(() => el.classList.remove('flash'), 1500);
    }
  }

  // ---------- Enemies ----------

  function drawEnemies() {
    const listBody = h('div'), by = CreatureParts.filters(state.enemyFilter, () => drawEnemyList());
    fill(els.list, by.text, h('div.row', by.family, by.role), listBody);
    function drawEnemyList() {
      const list = CreatureParts.search(state.enemyFilter);
      let fam = null;
      fill(listBody, list.map(n => {
        const head = n.family !== fam ? h('div.list-group', (fam = n.family)) : null;
        return [head, h('div.list-item' + (n.name === state.enemy ? '.on' : ''), {
          onclick: () => { state.enemy = n.name; drawEnemyDetail(); drawEnemyList(); }
        }, n.name, n.custom ? h('span.tag', 'custom') : null, h('span.muted.small', ' ' + n.role + ' · Lv ' + n.level))];
      }));
    }
    drawEnemyList();
    drawEnemyDetail();
  }

  function drawEnemyDetail() {
    const n = state.enemy && GameData.find(state.enemy);
    if (!n) return fill(els.detail, h('p.muted', 'Choose an NPC.'));
    fill(els.detail,
      CreatureParts.statBlock(n),
      h('div.row',
        [['enemies', 'Add as enemy'], ['allies', 'Add as ally']].map(([list, label]) => h('button', {
          onclick: () => {
            const s = Store.state;
            let enc = s.encounters.find(e => e.id === s.settings.currentEncounterId);
            if (!enc) return toast('Create an encounter on the Encounter tab first.', 'bad');
            enc[list] = enc[list] || [];
            const row = enc[list].find(e => e.npcName === n.name);
            if (row) row.count++; else enc[list].push({ npcName: n.name, count: 1 });
            Store.changed();
            toast(n.name + ' added to ' + enc.name + (list === 'allies' ? ' as an ally.' : '.'), 'good');
          }
        }, label)),
        h('button.ghost', { onclick: () => { Creatures.editCopyOf(n); App.show('creatures'); } },
          n.custom ? 'Edit' : 'Copy as a new NPC type')));
  }

  // ---------- Races and traits ----------

  function drawRaces() {
    const cats = [...new Set(Object.values(DATA.traits).map(t => t.group))];
    fill(els.list,
      h('div.list-group', 'Races'),
      Object.keys(DATA.races).map(name => h('div.list-item', { onclick: () => scrollTo('race-' + name) }, name)),
      h('div.list-group', 'Traits'),
      h('div.list-item' + (!state.traitCategory ? '.on' : ''), { onclick: () => { state.traitCategory = ''; drawRaces(); } }, 'All traits'),
      cats.map(c => h('div.list-item' + (state.traitCategory === c ? '.on' : ''), { onclick: () => { state.traitCategory = c; drawRaces(); scrollTo('traits'); } }, c)));
    const traits = Object.values(DATA.traits).filter(t => !state.traitCategory || t.group === state.traitCategory);
    fill(els.detail,
      h('h1', 'Races'),
      Object.entries(DATA.races).map(([name, r]) => h('div.entry.race', { id: 'race-' + name },
        h('div.entry-head', h('strong', name), h('span.chip', r.hp + ' HP'), r.armor ? h('span.chip', r.armor + ' armor') : null),
        h('div.sb-stats', (r.stats || []).map((v, i) => h('div', h('span.muted.small', GameData.STATS[i]), h('strong', CreatureParts.signed(v))))),
        h('ul.small', (r.traits || []).map(t => h('li', t))),
        r.resist ? h('p.small.muted', 'Resistances: ' + [].concat(r.resist).join(', ')) : null)),
      h('h1', { id: 'traits' }, 'Background traits'),
      h('div.table-wrap', h('table',
        h('thead', h('tr', h('th', 'Trait'), h('th', 'Group (one of each, except Other)'), h('th', 'Cost'), h('th', 'Effect'))),
        h('tbody', traits.map(t => h('tr', h('td', h('strong', t.name)), h('td', t.group), h('td', String(t.cost)), h('td', t.effect)))))));
  }

  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: 'start' });
  }

  // ---------- Rules ----------

  function drawRules() {
    const doc = DOCS.find(d => d.id === state.doc) || DOCS[0];
    if (!doc) {
      fill(els.list, null);
      return fill(els.detail, h('p.muted', 'Rules docs are missing. Run node tools/build-data.js.'));
    }
    fill(els.list,
      DOCS.map(d => [
        h('div.list-item' + (d.id === doc.id ? '.on' : ''), { onclick: () => { state.doc = d.id; drawRules(); } }, h('strong', d.title)),
        d.id === doc.id ? Markdown.headings(d.markdown).map(x => h('div.list-item.sub' + (x.level > 2 ? '.deep' : ''), { onclick: () => scrollTo(x.id) }, x.text)) : null
      ]));
    fill(els.detail, h('div.markdown', Markdown.render(doc.markdown)));
  }

  App.register('reference', render);})();
