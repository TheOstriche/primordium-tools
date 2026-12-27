// Guided character creation: the questions a new player can answer, and what each answer points to.
// Only these questions are written for the app; every rule and description shown comes from the guides (../shared/).
// The scoring is in js/creation.js. Skill, race, and trait names must match ../shared/primordium-data.js
// (tools/test-creation.js checks them, and that every combination of answers gives playable builds).
//
// A question: { id, ask, note, when, options }. when: only asked if an earlier answer is one of these ({ magic: ['all'] }).
// An option:  { id, label, skills, stats, hp, races }: points toward skills, stats, more HP; races narrows the race.
window.SHEET_CREATION = {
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
      id: 'focus', ask: 'How would you rather begin?', when: { magic: ['all', 'none'] },
      options: [
        { id: 'deep', label: 'Good at one skill' },
        { id: 'two', label: 'Started in two skills' }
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
    'Sword': ['Soldier'], 'Dagger': ['Assassin'], 'One Handed Axe': ['Executioner', 'Rage of Revenge'], 'Mace': ['Soldier'], 'Spear': ['Soldier'],
    'Greatsword': ['Disdain for Magic'], 'Battle Axe': ['Executioner', 'Rage of Revenge'], 'Warhammer': ['Wall of Steel', 'Executioner'],
    'Bow': ['Marksman'], 'Crossbow': ['Marksman'],
    'Fire Magic': ['Fire Attuned'], 'Frost Magic': ['Frost Attuned'], 'Shock Magic': ['Shock Attuned'],
    'Soul Rifting Magic': ['Conjurer', 'Dark Magic'], 'Sensory Magic': ['Illusionist', 'Smooth Talker'],
    'Alteration Magic': ['Alteration Mage', 'Team Oriented'], 'Restoration Magic': ['Healer', 'Team Oriented']
  },

  // Extra points for a race whose special attributes suit a skill (beyond its stats).
  raceFit: {
    'Etherios': { 'Roguery': 2, 'Dagger': 1 }, 'Lyros': { 'Speech': 1.5 }, 'Asrahelm': { 'Shield': 1 }, 'Uundrahelm': { 'Crafting': 1 },
    'Druna': { 'Tactics': 1 }, 'Kled': { 'Shield': 1 }, 'Aquilan': { 'Bow': 1 }
  }
};
