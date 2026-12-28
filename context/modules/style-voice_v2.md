# Style and Voice
Version: 2 · Updated: 2026-12-28 · Session: S-005

Collected from rules already recorded in the repository and the owner's decisions; the source of each group is named. Nothing here is new.

## Tone
- Plain language, short sentences. Explain a rule once and point to it from elsewhere. (source: `docs/guide-update-brief.md`)
- Rules text in the guides is written out in full, in the guide's own voice, with a worked example where it helps. Rules text in the apps is a short summary of the same rule. (source: `docs/guide-update-brief.md`)
- Flavor text and lore stay in the owner's words. Never invent or reword names or lore; propose, and wait for the owner. (D-005, D-039)

## Vocabulary and naming conventions
- Name things the way the guides do: Phase, Tactics, Minion, Standard, Elite, Boss, stacks, Marks. (source: `gm/CLAUDE.md`)
- Place names, spelled exactly: Aurau Imperian, Trinimar, The Dwarven Plains, The Frostlands, Etriun, Isles of Drune, Southern Dunes, Scar of Primordium, The Obsidian Coast, Cracked Mesa, Vira's Belt, Kato's Peaks, Vidriun Forest, Lyra's Well, Ashlands. Gods, spelled exactly: Vira, Lyra, Magnis, Kato, Vidrikai, Glacian, Aurau (the Dahn); Avranahn, Eldrius, Kanen, Falkrin, Venarian, Commetriun, Nexriad, Sensaete, Meshka, Aubrekian, Arofax (the Nahn). (source: `lore/dahn-and-nahn.md`) "Aurau Imperian" and "The Imperial Expanse" both stay until Q-007 is settled. (source: `map/docs/map-notes.md`)
- Races, spelled exactly: Imperios, Etherios, Lyros, Magnion, Asrahelm, Uundrahelm, Trin, Kled, Druna, Avichai, Aquilan. (source: `shared/primordium-data.js`)
- Some ability and perk names are read by the code and must not change spelling without changing the code. (source: `exports/handoff/skills.md`, "Names the code depends on")
- Creature names are unique and hold no numbers. (source: `exports/handoff/npcs.md`)
- Distances are written "10M", dice "2D6+3", armor piercing "4AP".

## Wording of abilities and creatures
- "+N Damage bonus" for a bonus that always applies; "+N temporary Damage bonus" for one with a condition or a time limit. Never "attack bonus", "modifier" or "bonus damage" for damage. (D-027)
- Never write an ability's own Damage bonus or rarity multiplier into its text; the apps add both. (D-027)
- An ability of Rare or above that strikes again in later phases ends with "The rarity multiplier counts in the first phase only." One that uses no bonus says "(gains no Damage bonus)". (D-030)
- Player abilities: "Strike twice with D6." Creature abilities: "2 Strikes 2D12+9 to all entities within 3M. 2AP."

## What players are not told
- Player text never gives the number a check needs, or says that a natural 1 or 10 on a check always fails or succeeds. Use examples of easier and harder tasks. The numbers are in the GM's rules, marked as suggestions. (D-020, D-025)
- GM-only lore is kept in `lore/`, in the public repository (D-043). Do not copy it into the player apps or the player guides unless the owner asks.

## Reference passages
- None chosen yet. The owner can name passages that sound right.
