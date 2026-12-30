// Guided character creation: the questions a new player can answer, and what each answer points to.
// Only the questions and the player's introduction (basics) are written for the app; every other rule and description shown
// comes from the guides (../shared/).
// The scoring is in js/creation.js. Skill, race, and trait names must match ../shared/primordium-data.js
// (tools/test-creation.js checks them, and that every combination of answers gives playable builds).
//
// A question: { id, ask, note, when, options }. when: only asked if an earlier answer is one of these ({ magic: ['all'] }).
// An option:  { id, label, skills, stats, hp, races }: points toward skills, stats, more HP; races narrows the race.
window.SHEET_CREATION = {
  // The introduction before choosing: what a player needs, never what only the GM should know. No target numbers, and
  // nothing about rolls that always pass or fail (owner, 2026-12-27). An entry is ['Term', 'Text'], or { rule: [section, term] }
  // to show that entry of the guide's rules (../shared/guide-data.js).
  basics: [
    {
      title: 'Stats and HP',
      entries: ['HP', 'Strength', 'Agility', 'Knowledge', 'Speed', 'Perception', 'Speech'].map(term => ({ rule: ['stats', term] }))
    },
    {
      title: 'Attempting an Action',
      entries: [
        ['Say what you try', 'Describe what your character does. The GM names the stat that fits. You roll a D10 and add that stat, plus any bonuses from skills, perks, traits, or items.'],
        ['Harder tasks need more', 'The harder something is, the higher you need to roll. The GM decides how hard it is.'],
        ['For example, easier', 'Following fresh tracks, or climbing a rough wall with plenty to hold on to.'],
        ['For example, harder', 'Following day-old tracks after rain, or climbing a sheer cliff.'],
        { rule: ['checks', 'Helping'] }, { rule: ['checks', 'Trying again'] }
      ]
    },
    {
      title: 'Combat',
      entries: [
        ['Phases', 'Combat is played in phases. Everyone takes a turn in each phase, in order of initiative: a D10 plus your Perception.'],
        ['Your abilities', 'Your skills give you abilities, and each is one of three kinds.'],
        { rule: ['actions', 'Standard'] }, { rule: ['actions', 'Quick'] }, { rule: ['actions', 'Defensive'] },
        ['Your cards', 'You play abilities with cards from your own deck. Stronger abilities need rarer cards.'],
        { rule: ['damage', 'Damage bonus'] }, { rule: ['damage', 'Using your bonus'] },
        { rule: ['cards', 'Hand'] }, { rule: ['cards', 'Pairs'] }, { rule: ['death', 'Downed'] }
      ]
    },
    {
      title: 'Progression',
      entries: [
        ['Levels', 'You start at level 1 and earn XP as you play. Each level needs a little more than the last.'],
        { rule: ['leveling', 'Every level'] }, { rule: ['leveling', 'Every 5th level'] },
        ['Skills and paths', 'Each skill point trains one tier. Past a skill\'s fourth base tier, you choose one of its paths to specialize in.'],
        { rule: ['leveling', 'Path tiers'] },
        ['Your background', 'Background traits are the one thing that never changes later, so take your time with them.']
      ]
    }
  ],

  questions: [
    {
      id: 'role', ask: 'A fight breaks out. Where do your companions look for you?',
      options: [
        { id: 'front', label: 'At the front, trading blows', skills: { 'Sword': 2, 'One Handed Axe': 2, 'Mace': 2, 'Greatsword': 2, 'Battle Axe': 2, 'Warhammer': 2, 'Spear': 1, 'Fire Magic': 1 }, stats: { STR: 1, AGI: 1 } },
        { id: 'guard', label: 'Between them and the danger', skills: { 'Shield': 4, 'Spear': 2, 'Mace': 1, 'Sword': 1, 'Endurance': 2, 'Restoration Magic': 1, 'Alteration Magic': 2 }, hp: 2 },
        { id: 'back', label: 'Well back, picking a target', skills: { 'Bow': 4, 'Crossbow': 4, 'Fire Magic': 2, 'Frost Magic': 2, 'Shock Magic': 2 }, stats: { PER: 1 } },
        { id: 'shadow', label: 'Nowhere. I am waiting for the right moment', skills: { 'Dagger': 4, 'Roguery': 3, 'Sensory Magic': 2 }, stats: { AGI: 1, SPD: 1 } },
        { id: 'help', label: 'Beside whoever needs help', skills: { 'Restoration Magic': 4, 'Sensory Magic': 2, 'Alteration Magic': 2, 'Shield': 1, 'Tactics': 1 }, stats: { KNO: 1 } }
      ]
    },
    {
      id: 'win', ask: 'Which would you be proudest of?',
      options: [
        { id: 'exact', label: 'Quick, exact strikes', skills: { 'Sword': 2, 'Dagger': 2, 'Spear': 2, 'Bow': 2, 'Shock Magic': 1 }, stats: { AGI: 1 } },
        { id: 'heavy', label: 'One heavy blow', skills: { 'Warhammer': 3, 'Greatsword': 3, 'Battle Axe': 2, 'Crossbow': 3, 'Fire Magic': 1 }, stats: { STR: 1 } },
        { id: 'linger', label: 'A wound that keeps hurting', skills: { 'One Handed Axe': 3, 'Battle Axe': 3, 'Fire Magic': 3 } },
        { id: 'control', label: 'An enemy slowed down or held at bay', skills: { 'Frost Magic': 3, 'Spear': 3, 'Sensory Magic': 1, 'Mace': 1 } },
        { id: 'armor', label: 'Their armor, useless', skills: { 'Mace': 3, 'Warhammer': 3, 'Crossbow': 2, 'Shock Magic': 2 } },
        { id: 'peace', label: 'A fight that never started', skills: { 'Speech': 3, 'Sensory Magic': 3, 'Roguery': 1, 'Restoration Magic': 1 }, stats: { SPE: 2 } }
      ]
    },
    {
      id: 'magic', ask: 'How much magic do you want?',
      options: [
        { id: 'all', label: 'Magic is the whole point' },
        { id: 'some', label: 'A little, alongside a weapon' },
        { id: 'none', label: 'None. Give me something to hold' }
      ]
    },
    {
      id: 'school', ask: 'Which magic calls to you?', when: { magic: ['all', 'some'] },
      options: [
        { id: 'fire', label: 'Flame', skills: { 'Fire Magic': 6 } },
        { id: 'frost', label: 'Ice and cold', skills: { 'Frost Magic': 6 } },
        { id: 'shock', label: 'Lightning', skills: { 'Shock Magic': 6 } },
        { id: 'soul', label: 'Souls and summoned creatures', skills: { 'Soul Rifting Magic': 6 } },
        { id: 'senses', label: 'Emotions and illusions', skills: { 'Sensory Magic': 6 } },
        { id: 'alter', label: 'Changing the world around me', skills: { 'Alteration Magic': 6 } },
        { id: 'heal', label: 'Healing and protection', skills: { 'Restoration Magic': 6 } }
      ]
    },
    {
      id: 'weapon', ask: 'You can take one thing from the armory wall.', when: { magic: ['some', 'none'] },
      options: [
        { id: 'sword', label: 'A sword', skills: { 'Sword': 6 } },
        { id: 'dagger', label: 'A dagger', skills: { 'Dagger': 6 } },
        { id: 'axe', label: 'An axe', skills: { 'One Handed Axe': 6, 'Battle Axe': 5 } },
        { id: 'blunt', label: 'A mace or a warhammer', skills: { 'Mace': 6, 'Warhammer': 6 } },
        { id: 'spear', label: 'A spear', skills: { 'Spear': 6 } },
        { id: 'great', label: 'A greatsword', skills: { 'Greatsword': 6 } },
        { id: 'bow', label: 'A bow', skills: { 'Bow': 6 } },
        { id: 'crossbow', label: 'A crossbow', skills: { 'Crossbow': 6 } },
        { id: 'shield', label: 'A shield first, then a weapon', skills: { 'Shield': 9, 'Sword': 2, 'Mace': 2, 'Spear': 3, 'One Handed Axe': 1 } }
      ]
    },
    {
      id: 'door', ask: 'A locked door stands in your way.',
      options: [
        { id: 'force', label: 'Break it down', skills: { 'Strength': 3 }, stats: { STR: 2 } },
        { id: 'pick', label: 'Pick the lock', skills: { 'Roguery': 4 }, stats: { AGI: 2 } },
        { id: 'talk', label: 'Talk to whoever has the key', skills: { 'Speech': 4 }, stats: { SPE: 2 } },
        { id: 'look', label: 'Look for another way in', skills: { 'Perception': 4 }, stats: { PER: 2 } },
        { id: 'study', label: 'Work out how it was made', skills: { 'Crafting': 5, 'Knowledge': 3 }, stats: { KNO: 2 } }
      ]
    },
    {
      id: 'worry', ask: 'What worries you most in a fight?',
      options: [
        { id: 'fall', label: 'Being the first to go down', skills: { 'Endurance': 4, 'Shield': 1 }, hp: 3 },
        { id: 'slow', label: 'Arriving too late', skills: { 'Speed': 4 }, stats: { SPD: 2 } },
        { id: 'miss', label: 'Not seeing it coming', skills: { 'Perception': 4 }, stats: { PER: 2 } },
        { id: 'cards', label: 'Having no good options in hand', skills: { 'Tactics': 5 } },
        { id: 'weak', label: 'Not hitting hard enough', skills: { 'Strength': 4, 'Agility': 4, 'Knowledge': 4 } }
      ]
    },
    {
      id: 'camp', ask: 'Camp is made and the day is done. What are you doing?', when: { magic: ['all', 'none'] },
      options: [
        { id: 'mend', label: 'Mending and making things', skills: { 'Crafting': 4 }, stats: { KNO: 1 } },
        { id: 'plan', label: 'Going over tomorrow\'s plan', skills: { 'Tactics': 4 } },
        { id: 'train', label: 'Training until dark', skills: { 'Endurance': 3, 'Strength': 2, 'Agility': 2, 'Speed': 2 }, hp: 1 },
        { id: 'watch', label: 'Walking the edge of camp', skills: { 'Perception': 3, 'Roguery': 2 }, stats: { PER: 1 } },
        { id: 'talk', label: 'Trading stories by the fire', skills: { 'Speech': 4 }, stats: { SPE: 1 } },
        { id: 'read', label: 'Reading by the last of the light', skills: { 'Knowledge': 4 }, stats: { KNO: 1 } }
      ]
    },
    {
      id: 'past', ask: 'What should your background do for you?', note: 'Background traits are chosen once and never change.',
      options: [
        { id: 'steady', label: 'Make me a little better at what I do' },
        { id: 'flaw', label: 'Give me a real strength, and flaws to pay for it' },
        { id: 'special', label: 'Give me something particular to my skill' },
        { id: 'none', label: 'I will choose my own traits' }
      ]
    },
    {
      id: 'home', ask: 'Where did you grow up?',
      options: [
        { id: 'any', label: 'Anywhere. Match me to my skills' },
        { id: 'elves', label: 'Among elves', races: ['Imperios', 'Etherios', 'Lyros'] },
        { id: 'dwarves', label: 'In a dwarven stronghold or underground city', races: ['Asrahelm', 'Uundrahelm'] },
        { id: 'city', label: 'In one of the large cities and towns of the east', races: ['Trin'] },
        { id: 'cold', label: 'With nomads in the cold north-east', races: ['Kled'] },
        { id: 'sea', label: 'In the isles, around ships', races: ['Druna'] },
        { id: 'far', label: 'Somewhere few people have seen', races: ['Magnion', 'Avichai', 'Aquilan'] }
      ]
    }
  ],

  // Weapons that need both hands, so they are never suggested with a shield (Skill Guide and the GM's NPC notes).
  twoHanded: ['Greatsword', 'Battle Axe', 'Warhammer', 'Bow', 'Crossbow'],

  // "Something particular to my skill": traits to suggest for a build's main skill, in order, while points last.
  traitsFor: {
    'Sword': ['Soldier', 'Gladiator'], 'Dagger': ['Assassin'], 'One Handed Axe': ['Executioner', 'Rage of Revenge'], 'Mace': ['Soldier', 'Gladiator'], 'Spear': ['Soldier', 'Gladiator'],
    'Greatsword': ['Soldier', 'Gladiator'], 'Battle Axe': ['Executioner', 'Rage of Revenge'], 'Warhammer': ['Wall of Steel', 'Executioner'],
    'Bow': ['Marksman'], 'Crossbow': ['Marksman'],
    'Fire Magic': ['Mage of Destruction', 'Fire Attuned', 'Dark Magic'], 'Frost Magic': ['Mage of Destruction', 'Frost Attuned', 'Dark Magic'], 'Shock Magic': ['Mage of Destruction', 'Shock Attuned', 'Dark Magic'],
    'Soul Rifting Magic': ['Conjurer', 'Dark Magic'], 'Sensory Magic': ['Illusionist', 'Smooth Talker'],
    'Alteration Magic': ['Alteration Mage', 'Team Oriented'], 'Restoration Magic': ['Healer', 'Team Oriented']
  },

  // Extra points for a race whose special attributes suit a skill (beyond its stats).
  raceFit: {
    'Etherios': { 'Roguery': 2, 'Dagger': 1 }, 'Lyros': { 'Speech': 1.5 }, 'Asrahelm': { 'Shield': 1 }, 'Uundrahelm': { 'Crafting': 1 },
    'Druna': { 'Tactics': 1 }, 'Kled': { 'Shield': 1 }, 'Aquilan': { 'Bow': 1 }
  }
};
