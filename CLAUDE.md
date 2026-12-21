# Pest Control Town Sim: working rules

- The site root is the LIVE game (testers use https://superocean100.github.io/pest-control-town-sim/).
- `beta/` is the BETA game (.../pest-control-town-sim/beta/). **All new changes go in `beta/` only.**
- Only when the owner says "push to live": save the current live commit as a `backup-vN` branch (keep the newest 4), then `python3 tools/release.py promote`, test, commit, push.
- After editing beta files, run `python3 tools/release.py stamp` so phones pick up the update.
- Saves must survive updates: add a migration step in `src/game/inventory.js` (`migrate`) whenever the save format changes.
- `server/` is the multiplayer relay (Cloudflare Worker), shared by live and beta.
