# Changes in beta waiting for the live beta

Both are 1.0. Everything below goes live once it's tested.

## For the next patch notes
(Bug hunt 2026-12-24. The number stays 1.0, owner's rule.)

- 🤝 Co-op: when two players tapped Accept on the same call, Sign on the same lead or Hire on the same tech at the same moment, the host could take a different one than the one tapped. Now the host always takes the exact one you tapped, and the second player gets "Someone already took that one".
- 📶 Multiplayer: phones that lost their connection without noticing (Wi-Fi to cellular, waking from sleep) stayed "Connected" but stopped syncing. The game now checks the connection every 10 seconds and reconnects by itself.
- 👻 Multiplayer: a player who reconnected could vanish for everyone else (their "left" message arrived after their "joined" one). Players now only disappear if nothing more comes from them.
- 👷 Bot techs: a tech who couldn't finish a job (one product missing) still used up the products for the other pests on that job. Now nothing is used unless the whole job can be done.
- 💾 A damaged save no longer shows "Day undefined · $NaN" with a Continue button that does nothing. It's set aside (not deleted) and the slot shows as empty.
- Sports cars: Koa Fortissimo GT, Koa Koop and Fjord Pocus (nitrous with its Laughing Gas kit), with real engines and gears.
- Boost & Body tuning shop beside every racetrack: showroom, upgrades, tuning computer, dyno and body kits.
- Cars tab, sports-car rivals in races.
- Steering wheels and pedals (Logitech G29 and others) for driving, with a controller for walking (`src/ui/wheel.js`).
- Racetrack bends have no gaps between the pieces.
