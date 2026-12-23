# Changes in beta waiting for the live beta

Beta stays numbered **b-1.0** (owner's choice, 2026-12-23). Add these to the top of the 1.0 entry in news.js at the next live push.

- 🌍 Worlds always build the same from their seed. A new game, or a friend joining a multiplayer game, could get some different houses if another world had been open first (`G9T` in `beta/src/world/gen9.js` is now reset at the start of `buildTown`).
