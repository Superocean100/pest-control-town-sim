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
- 🏢 Bigger shops: your office holds 16 trucks and 8 techs. Every shop you buy adds more (Small shop +8 trucks and +4 techs, Warehouse +12 and +6, Company compound +16 and +8), and techs have their own limit now.
- 🅿️ Every shop you own has marked parking spots, and your trucks sit in them. Boxed in? It's pulled out front when you get in.
- 🚛 Diesel rigs at every dealer: a day cab and a sleeper from each brand. They only haul (no tanks or jobs), but they pull every trailer.
- 🛻 Car haulers in 6 sizes, for 1, 2, 3, 4, 6 or 8 trucks. Drive a truck to the ramp, press Load, and unload at any of your shops. The store shows what can pull each one. A heavy load is slower and takes longer to stop.
- 🔑 Buying a truck? Choose how it gets home: drive it, load it on your hauler, or have the dealer deliver it by morning.
- 🪝 Tow trucks: a light and a heavy wrecker from every brand. Drive up to one of your trucks, press Tow, and unhook it at your shop. Or call the tow service from the Fleet page.
- Fixed the "undefined" in the pop-up when you reach some new places.
- 🛢️ Liquid tankers for the diesel rigs, in 5 sizes from 1,500 to 5,500 gallons. Fill the compartments with spray mix or de-icer, park, grab the hose and pump it into any truck's tanks.
- 🔩 Real hitches: rigs have a fifth-wheel plate, and the big carriers and tankers lock in with a kingpin. Every trailer now has its own weight, tires and brakes, so it swings on the pin, pushes you when you brake, and can jackknife. Half-full tankers slosh.
- 🟨 Long parking bays for rigs and haulers at every shop you own.
- 🧑‍🔧 Techs pump from a tanker parked at their shop, but only when it holds something today's jobs need. Each tank on their truck gets a different product, so one truck can handle more kinds of work.
