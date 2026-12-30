// First Session, chapter 4: the practice fight. The example hero against one Wolf, on a small grid, with a real hand of cards.
// This file only draws it and passes clicks on; what happens is worked out in rules.js.
"use strict";
const COACH = {
  initiative: () => ['Roll for initiative', 'A D10 plus your Perception.'],
  move: () => ['Your turn: move', `You can move up to ${R.hero.move}M. Click a green square, or stay where you are.`],
  act: f => R.inMelee(f) ? ['Your turn: attack', 'Choose cards to pay with, or just pick an ability to play your lowest card that is enough.'] : ['Your turn: act', 'Your sword can not reach the Wolf from here. You can Re-Evaluate your cards, or end your turn.'],
  share: f => { const n = R.left(f.attack.strikes, f.attack.bonus); return ['Hand out your bonus', f.attack.strikes.every(x => x.failed) ? 'Both strikes failed. That happens.' : n ? `Click a strike to give it a point. ${Core.plural(n, 'point')} left.` : 'All handed out. Deal your damage.']; },
  enemy: () => ['The Wolf\'s turn', 'The GM plays the enemies.'],
  defend: () => ['The Wolf targets you', 'It is about to bite, for a D10. Say now, before it rolls: dodge, block, or take the hit?'],
  end: () => ['The phase ends', 'Everyone has had a turn. Stacks would deal their damage now. The next phase goes in the same order.'],
  won: () => ['The Wolf is defeated', 'You won your first fight.'],
  down: () => ['You are downed', 'In a real fight, your friends would have three phases to help you.']
};
screen({
  id: 'fight', chapter: 3, order: 0, title: 'Practice fight', state: () => ({ f: R.newFight(), log: 'You carry a sword and a shield. A Wolf is watching you.' }),
  view(s) {
    const f = s.f, [title, text] = COACH[f.stage](f), acts = {
      initiative: () => btn('init', 'Roll initiative'),
      move: () => btn('stay', 'Stay here', { ghost: true }),
      act: () => `${btn('attack', `Basic Sword Attack ${card('Basic')}`, { v: 'basic', on: R.inMelee(f) })}${btn('attack', `Guarding Slash ${card('Common')}`, { v: 'guard', on: R.inMelee(f) })}${btn('reeval', 'Re-Evaluate', { ghost: true, on: f.cards.sel.length > 0 })}${R.inMelee(f) ? '' : btn('pass', 'End turn', { ghost: true })}`,
      share: () => btn('deal', 'Deal damage'),
      enemy: () => btn('wolf', R.inMelee(f) ? 'The Wolf attacks' : 'The Wolf runs at you'),
      defend: () => `${btn('bite', `Dodge ${card('Basic')}`, { v: 'dodge' })}${btn('bite', `Improved Block ${card('Basic')}`, { v: 'block' })}${btn('bite', 'Take the hit', { v: 'take', ghost: true })}`,
      end: () => btn('phase', 'Next phase'),
      won: () => btn('again', 'Fight again', { ghost: true }), down: () => btn('again', 'Try again')
    }[f.stage]();
    const pickable = ['act', 'defend'].includes(f.stage);
    return `<div class="fight"><div class="field">
        <div class="bars">${hpBar('You', f.hero.hp, f.hero.max, 'hero')}${hpBar('Wolf', f.wolf.hp, f.wolf.max, 'wolf')}</div>
        ${grid(R.COLS, R.ROWS, (x, y) => {
          if (x === f.hero.x && y === f.hero.y) return { inside: TOK.hero };
          if (x === f.wolf.x && y === f.wolf.y) return { inside: f.stage === 'won' ? TOK.wolf.replace('tok ', 'tok gone ') : TOK.wolf };
          const cls = R.far({ x, y }, f.wolf) <= 1 && f.stage !== 'won' ? 'melee' : '';
          return R.canReach(f, x, y) ? { cls: cls + ' reach', act: 'go' } : { cls };
        })}
        <p class="log" role="status">${s.log}</p></div>
      <div class="side"><p class="eyebrow">Phase ${f.phase}${f.init ? ` · Initiative: you ${f.init.you}, Wolf ${f.init.them}` : ''}</p><h2>${title}</h2><p>${text}</p>
        ${f.attack ? `<div class="strikes">${f.attack.strikes.map((x, i) => strikeHTML(x, i, R.dealt(f.attack.strikes, f.wolf.armor)[i], f.wolf.armor, s.fresh, R.left(f.attack.strikes, f.attack.bonus))).join('')}</div>` : ''}
        <div class="btns">${acts}</div>
        <div class="handbox ${pickable ? '' : 'off'}"><p class="eyebrow">Your cards</p><div class="hand">${handHTML(f, pickable)}</div></div>
        ${f.stage === 'act' ? `<p class="note"><b>Basic Sword Attack:</b> ${esc(R.ABILITIES.basic.usage)}<br><b>Guarding Slash:</b> ${esc(R.ABILITIES.guard.usage)}</p>`
          : f.stage === 'defend' ? `<p class="note"><b>Dodge:</b> D10 plus Agility, against the same from the Wolf.<br><b>Improved Block:</b> ${esc(R.ABILITIES.block.usage)}</p>` : ''}</div></div>`;
  },
  do: {
    init(s) { R.rollInitiative(s.f); const i = s.f.init; s.log = `You rolled ${i.roll}, plus ${R.hero.stats.PER} Perception: <b>${i.you}</b>. The Wolf has <b>${i.them}</b>. ${i.you >= i.them ? (i.you === i.them ? 'Players win ties, so you go first.' : 'You go first.') : 'The Wolf goes first.'}`; },
    stay(s) { R.moveHero(s.f, s.f.hero.x, s.f.hero.y); s.log = 'You stay where you are.'; },
    go(s, v) {
      const [x, y] = v.split(',').map(Number), n = R.far(s.f.hero, { x, y }), r = R.moveHero(s.f, x, y);
      if (!r) return;
      s.log = `You move ${n}M.` + (r.leaving ? ` You left the Wolf's melee range, so it strikes: a ${r.roll}, less your armor. You take <b>${r.total}</b>.` : '');
      if (r.leaving && r.total) s.fx = ['hp', 'damage', r.total / R.hero.hp];
    },
    sel(s, v) { Deck.act(s.f.cards, s.f.deck, 'sel', v); },
    attack(s, v) {
      const p = R.attack(s.f, v); if (p.no) { s.log = p.no; return; }
      s.log = `${v === 'basic' ? 'Basic Sword Attack' : 'Guarding Slash'}: ${paid(p)}${s.f.attack.guard ? ` You will deflect up to <b>${s.f.deflect}</b> damage from its next attack (3D6: ${s.f.attack.guard.join(', ')}).` : ''}`; s.fresh = true; s.drawn = p.drawn;
    },
    give(s, v) { if (s.f.attack) R.give(s.f.attack.strikes, +v, s.f.attack.bonus); },
    deal(s) { const r = R.dealDamage(s.f); s.log = r.total ? `You deal <b>${r.total} damage</b> to the Wolf (${r.each.join(' + ')}).` : 'You deal no damage this time.'; if (r.total) s.fx = s.f.stage === 'won' ? ['banner', 'Victory'] : ['sparkle']; },
    reeval(s) { const r = R.reEvaluate(s.f); if (r.no) s.log = r.no; else { s.log = 'You use your Standard action to swap cards.'; s.drawn = r.drawn; } },
    pass(s) { R.endTurn(s.f); s.log = 'You wait for it to come to you.'; },
    wolf(s) { const was = { ...s.f.wolf }; R.wolfMoves(s.f); const n = R.far(was, s.f.wolf); s.log = n ? `The Wolf runs ${n}M and turns on you.` : 'The Wolf turns on you.'; },
    bite(s, v) {
      const r = R.bite(s.f, v); if (r.no) { s.log = r.no; return; }
      const x = r.res;
      s.log = `${r.played ? paid(r).replace('you', 'You') + ' ' : ''}The Wolf rolls <b>${x.roll}</b>${x.roll === 1 ? ', so its bite fails' : ''}. ${defendLine(x)}${x.deflect && !x.dodged ? ` Guarding Slash deflects up to ${x.deflect}.` : ''} You take <b>${x.total} damage</b>.`;
      s.drawn = r.drawn; if (x.total) s.fx = s.f.stage === 'down' ? ['hp', 'down', 1] : ['hp', 'damage', x.total / R.hero.hp];
    },
    phase(s) { R.nextPhase(s.f); s.log = `Phase ${s.f.phase} begins.`; },
    again(s) { s.f = R.newFight(); s.log = 'A new fight, with a fresh deck.'; }
  }
});
const paid = p => p.played ? `you play ${p.played.ids.length > 1 ? 'a pair as ' : ''}${Core.article(p.played.rarity)} <b>${p.played.rarity}</b> card.` : 'no cards left, so this Basic ability is free.';
// The hand, drawn by the shared deck and cut down to its three cards.
function handHTML(f, on) {
  const box = document.createElement('div'); box.innerHTML = Deck.render(f.cards, f.deck);
  box.querySelectorAll('.hand button').forEach(b => { b.dataset.do = 'sel'; b.dataset.v = b.dataset.i; b.removeAttribute('data-deck'); if (!on) b.setAttribute('disabled', ''); });
  return box.querySelector('.hand').innerHTML;
}
