// Primordium Codex: tables and creature family notes only the Codex shows, hand-transcribed from Game Guide 2.0 and NPC Guide 2.0.
// Race lore, skill summaries, rules sections, and starting wealth are in ../shared/guide-data.js; skills, races (stats and specials),
// traits, and creatures in the other shared files; rarities, the tactics table, cooldowns, and XP in ../shared/core.js; materials,
// prices, Condition, and consumables in ../shared/items-data.js. Edit game text here only to match the guides.
window.CODEX_DATA = {
 "creatureFamilies": {
  "Boars": {
   "group": "Beasts",
   "flavor": "Bulky wild pigs with sharp tusks that are extremely territorial."
  },
  "Insectoids": {
   "group": "Beasts",
   "flavor": "Various oversized creatures with bug-like exoskeletons."
  },
  "Slimes": {
   "group": "Monsters",
   "flavor": "Masses of slime that travel slowly with no brain but a simple purpose to feed and grow. They can not be killed in a traditional sense but are rather destroyed through their weaknesses."
  },
  "Mimics": {
   "group": "Monsters",
   "flavor": "Parasites that meld themselves to items. They bond with the item thoroughly and can only be destroyed through the destruction of that item. They often meld to common items and lie in wait, sometimes for centuries."
  },
  "Eldren": {
   "group": "Monsters",
   "flavor": "Short humanoid creatures that resemble goblins with nasty temperaments and extremely high levels of greed. They are territorial and solitary, often living in small hovels and going out at night to steal from travelers or small towns."
  },
  "Oglenesh": {
   "group": "Monsters",
   "flavor": "Large bipedal monsters with scaly skin, low hanging arms, and hunched spike covered backs. These spikes are packed with poison and are often torn free for use against prey. They are barbaric to face, though luckily solitary."
  },
  "Citizens": {
   "group": "Humanoids",
   "flavor": "The common people adventurers will see in civilized areas as they travel."
  },
  "Military": {
   "group": "Humanoids",
   "flavor": "Structured soldiers with diverse rank and purpose."
  },
  "Wolves": {
   "group": "Beasts",
   "flavor": "Wolves are a very common enemy in Primordium. They are thick furred pack hunting canines known for prowling at night. Opportunistic, curious, and powerful, wolves can present a variety of situations for adventurers to overcome. One is no trouble, but extremely dangerous in packs."
  },
  "Bears": {
   "group": "Beasts",
   "flavor": "Bears are large opportunistic omnivores that can be found across all of primordium. They are adaptable large hairy beasts that demand respect. Not naturally hostile but like most beasts, survival is all that matters. Generally solitary, though one is more than enough to challenge most adventurers."
  },
  "Spiders": {
   "group": "Beasts",
   "flavor": "Large eight-legged arachnids that hunt in the dark for anything unlucky enough to be marked as prey. Most often ambush hunters, adventurers should tread very carefully if they come across the tell-tale webs of these terrors."
  },
  "Crocodilians": {
   "group": "Beasts",
   "flavor": "Large scaly beasts known for ambushing those who venture too far into their murky waters. Deceptively fast and built to tear chunks out of anything they latch onto, they are the reason most adventurers steer clear of any water they can't clearly see through."
  },
  "Avra Hounds": {
   "group": "Monsters",
   "flavor": "The howl of a wolf may strike fear, but the howl of an Avra hound strikes terror. These monstrous canines have thick leathery skin that is always pitch black, crimson red eyes, and shorter snouts. They are a demonic bastardization of the wolf bred by Avranahn to kill."
  },
  "Night Claws": {
   "group": "Monsters",
   "flavor": "Boney creatures with needle-like teeth and long sharp claws. Many towns are plagued at night by the hellish screams of these foul creatures. They are blind but can sense heat which they use to hunt down prey in the night. Night Claws can grow to enormous sizes if they can survive and continually feed."
  },
  "Werewolves": {
   "group": "Monsters",
   "flavor": "Shapeshifters whose beast form is part wolf and part person. The form grows larger and more dangerous as the shifter gains experience. Silver harms them. Characters with the Lycan trait use these forms."
  },
  "Wraiths": {
   "group": "Undead and Spirits",
   "flavor": "Cursed soulless beings with an eternal hunger for the souls of the living."
  },
  "Skeletons": {
   "group": "Undead and Spirits",
   "flavor": "Bones held together with primordial magic to perform a purpose."
  },
  "Automatons": {
   "group": "Constructs",
   "flavor": "Mechanical creations, from mining picks repurposed for war to clockwork soldiers and the towering Clockwork Titans that guard important artifacts and resources."
  },
  "Golems": {
   "group": "Constructs",
   "flavor": "Constructs bound with soul magic, summoned by Soul Rifting or left to guard places of power."
  },
  "Guards": {
   "group": "Humanoids",
   "flavor": "The various common guards seen defending everything from towns to traveling merchants."
  },
  "Mages": {
   "group": "Humanoids",
   "flavor": "Trained practitioners of magic, from novices to masters."
  },
  "Outlaws": {
   "group": "Humanoids",
   "flavor": "Thieves, deserters, and desperate folk who have taken to the roads. Most outlaw bands are loosely organized around whoever is strongest, and they prefer an easy ambush to a fair fight. Many will flee or surrender once their leader falls."
  },
  "The Dark Harvest": {
   "group": "Monsters",
   "flavor": "When a field's tribute to Meshka is withheld, the harvest turns. Crows gather in numbers no one can count, straw rises from the fields, and the scarecrow in the furthest row begins to walk. A Dark Harvest ends when the Scarecrow falls or when tribute is finally paid."
  },
  "Cult of the Dark Talon": {
   "group": "Humanoids",
   "flavor": "Avranahn rarely acts, but some mortals cannot wait for death to come in its own time. The Cult of the Dark Talon hunts for Avranahn's lost dagger and offers lives to hasten its return. Its shrines hide in crypts and old battlefields, and its members carry hooked knives in imitation of their Nahn."
  },
  "Corsairs of the Isles": {
   "group": "Humanoids",
   "flavor": "Not every Druna crew sails for trade. Corsair ships prowl the waters around the Isles of Drune and the river mouths below Lyra's Well, boarding merchants and holding ports to ransom. They fight with the same coordination that makes the Druna famous, and a corsair crew moves as one."
  },
  "Mesa Beasts": {
   "group": "Beasts",
   "flavor": "The Cracked Mesa is a broken plateau of red rock and dry canyons beneath an open sky. Vira's winds scour it constantly, and the creatures that live there are fast, sharp-eyed, and used to hunting in the open."
  },
  "Falkrin's Masks": {
   "group": "Monsters",
   "flavor": "Falkrin delights in deception and rewards those who deceive in its name. Its servants wear borrowed faces in courts and markets, trading in secrets and turning allies against one another. The truly devoted are given Falkrin's gift: a face that is never their own."
  },
  "Peak Dwellers": {
   "group": "Monsters",
   "flavor": "Kato's Peaks rise sharp and broken along the west of the continent. Kato's stone and Vidrikai's winds meet here, and the creatures of the peaks are as hard as the rock and as quick as the gusts that tear across it."
  },
  "Obsidian Coast Beasts": {
   "group": "Beasts",
   "flavor": "Where the Scar of Primordium meets the northern sea, the shore is black volcanic glass. The tide grinds it to razor sand, and the creatures there have taken on the coast's edges and heat."
  },
  "Ash Corsairs": {
   "group": "Humanoids",
   "flavor": "Magnion raiders who sail from the Obsidian Coast in black-hulled ships. Their axes are cast from the same lava as their homes, and they raid for glory as much as plunder."
  },
  "Dune Beasts": {
   "group": "Beasts",
   "flavor": "The Southern Dunes are a sea of pale sand to the south-east, broken by wind-carved stone. Very little lives on the surface. Most of what lives there waits below it."
  },
  "Dune Nomads": {
   "group": "Humanoids",
   "flavor": "Nomad clans cross the Southern Dunes by the old water roads. Most trade fairly with travelers who respect the desert's laws; some clans raid caravans that do not."
  },
  "Eldrius's Gilded": {
   "group": "Monsters",
   "flavor": "Eldrius gives the Greed Stone to mortals who want more than they have. What it touches turns to gold, and so, slowly, does its keeper. The Gilded are those it has claimed: mortals and makers alike, gleaming, hungry, and never satisfied."
  },
  "The Great Hunts": {
   "group": "Beasts",
   "flavor": "Kled warriors measure their stories by their hunts, and the Frostlands give them prey worth the telling. Glacian's cold shaped these creatures: huge, slow to anger, and terrible once roused."
  },
  "Aubrekian's Chosen": {
   "group": "Monsters",
   "flavor": "Aubrekian gives gifts at random and laughs at what they do. Its chosen are those it has touched: some only giggle and claw, others have stopped being any one thing at all."
  },
  "Scarborn": {
   "group": "Monsters",
   "flavor": "The Scar of Primordium is a black wound across the north where raw Primordium bleeds into the world. Nothing there keeps its shape. The Shattered creatures found across the land began here, and deeper in the Scar are things that were never anything else."
  },
  "The Deep": {
   "group": "Monsters",
   "flavor": "Below Lyra's Well and beyond the Isles of Drune, the water goes down further than any diver has followed. Lyra's waters keep their own creatures, and some of them are older than the ships that sail above."
  },
  "Elementals of the Dahn": {
   "group": "Monsters",
   "flavor": "The Dahn slumber, but they do not sleep soundly. Where a Dahn stirs, its power spills into the world and takes shape for a time: storms that walk, stone that rises, fire with a will. Elementals are fragments of the first six Dahn. Soul Rifting can call lesser ones (GM's call), and greater ones gather wherever a Dahn's power runs strong."
  }
 },
 "tables": {
  "deck": [
   {
    "rarity": "Basic",
    "cards": 22,
    "mapping": "2 through 6, and the black 7s",
    "pip": "2–6"
   },
   {
    "rarity": "Common",
    "cards": 16,
    "mapping": "Red 7s, 8 through 10, and the black Jacks",
    "pip": "8–10"
   },
   {
    "rarity": "Uncommon",
    "cards": 8,
    "mapping": "Red Jacks, Queens, and the black Kings",
    "pip": "Q"
   },
   {
    "rarity": "Rare",
    "cards": 4,
    "mapping": "Red Kings and the black Aces",
    "pip": "K"
   },
   {
    "rarity": "Epic",
    "cards": 2,
    "mapping": "Red Aces",
    "pip": "A"
   },
   {
    "rarity": "Legendary",
    "cards": 1,
    "mapping": "The joker",
    "pip": "★"
   },
   {
    "rarity": "Mythic",
    "cards": 0,
    "mapping": "Two Legendaries paired (a paired card can itself be paired)",
    "pip": "✦"
   }
  ],
  "sizes": [
   [
    "Tiny",
    "4 per grid space",
    "+2 to dodge rolls. -20% accuracy to target."
   ],
   [
    "Small",
    "2 per grid space",
    "+1 to dodge rolls. -10% accuracy to target."
   ],
   [
    "Average",
    "1 grid space",
    "No modifiers."
   ],
   [
    "Large",
    "2 grid spaces",
    "-1 to dodge rolls. +10% accuracy to target."
   ],
   [
    "Huge",
    "4 grid spaces",
    "-2 to dodge rolls. +20% accuracy to target."
   ],
   [
    "Massive",
    "9 grid spaces",
    "-4 to dodge rolls. +40% accuracy to target."
   ]
  ],
  "outOfCombatXP": [
   [
    "Minor",
    "0.5 SE",
    "Solving a puzzle, a tense persuasion, a hard climb"
   ],
   [
    "Significant",
    "1 SE",
    "Surviving a trap gauntlet, an important negotiation, uncovering a key secret"
   ],
   [
    "Major",
    "2 SE",
    "Completing a quest, overcoming a notable foe without a fight, saving a village"
   ],
   [
    "Epic",
    "5 SE",
    "Finishing a story arc"
   ]
  ],
  "enchantments": [
   [
    "Flame Brand",
    "Weapon",
    "Active",
    "One strike of the attack deals +1D6 fire damage per rank and adds a flame stack."
   ],
   [
    "Frost Brand",
    "Weapon",
    "Active",
    "One strike deals +1D6 frost damage per rank and adds a frozen stack."
   ],
   [
    "Storm Brand",
    "Weapon",
    "Active",
    "One strike deals +1D6 shock damage per rank, ignoring metal armor, and adds a static stack."
   ],
   [
    "Keen Edge",
    "Weapon",
    "Passive",
    "+1AP per rank."
   ],
   [
    "Lifedrinker",
    "Weapon",
    "Passive",
    "Once per attack, when a strike deals damage, heal 1 HP per rank."
   ],
   [
    "Returning",
    "Weapon",
    "Passive",
    "Rank 1 only: a thrown weapon returns to your hand after the attack."
   ],
   [
    "Warding",
    "Armor",
    "Passive",
    "10% resistance per rank to one chosen element."
   ],
   [
    "Hardening",
    "Armor or shield",
    "Active",
    "+2 armor per rank until your next turn."
   ],
   [
    "Thorns",
    "Armor",
    "Passive",
    "Enemies that hit you in melee take 2 damage per rank."
   ],
   [
    "Featherweight",
    "Armor",
    "Passive",
    "Rank 1 only: heavy armor never slows you and does not count toward carrying capacity."
   ],
   [
    "Vitality",
    "Trinket",
    "Passive",
    "+5 maximum HP per rank."
   ],
   [
    "Insight",
    "Trinket",
    "Passive",
    "+1 to Perception, Speech, or Speed at rank 2; +2 at rank 4."
   ],
   [
    "Blink",
    "Trinket",
    "Active",
    "Teleport 2M per rank to a space you can see."
   ],
   [
    "Soul Well",
    "Trinket",
    "Passive",
    "Holds 5 soul shards per rank."
   ]
  ]
 }
};
