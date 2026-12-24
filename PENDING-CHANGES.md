# Changes in beta waiting for the live beta

Both are 1.0. Everything below goes live once it's tested.

- Levels 1 to 60 (src/data/levels.js): every item, pest and license has a level; jobs only include what the company can treat; old saves are converted by total XP (ensure in src/ui/looks.js, CO.l60, CO.l0).
- Look slots (CO.van) and cosmetic clothes (src/data/cosmetics.js, src/ui/looks.js); shared in co-op.
- More work clothes, hand tools, rigs and truck storage upgrades (src/data/gear2.js).
- Wardrobes in the office and every owned shop (src/game/ownshops.js).
- Item name label over an inventory item highlighted for 2 seconds (`src/ui/itemname.js`).
- Savings interest: every 30 days, 2% to 10% of the average cash kept, by reputation (`src/game/savings.js`, save field `CO.sv`). Savings achievements no longer pay cash.
- Supply Store shelves stocked with every product (`src/game/shelves.js`, display only).
- World version 16 (`src/world/gen16.js`): 1 or 2 dealers per town or city, a few in the country, about 350 in the 5 test worlds instead of 1,454. Explored land unchanged.
