# Pest Control Town Sim: working rules

- Hosting is on Cloudflare (account of the game's email). GitHub keeps the code, history and backups.
- The repo root is the LIVE game: https://pest-control-sim.pest-control-mp.workers.dev/
- `beta/` is the BETA game: https://pest-control-sim-beta.pest-control-mp.workers.dev/ (locked with a passcode, the Worker secret PASS). **All new changes go in `beta/` only.**
- Publish beta after changes: `sh tools/deploy.sh beta`. Publish live only on "push to live": `sh tools/deploy.sh live`. Server changes: `sh tools/deploy.sh server`.
- The old GitHub Pages link shows a "The game has moved" box that carries the save over.
- Only when the owner says "push to live": save the current live commit as a `backup-vN` branch (keep the newest 4), then `python3 tools/release.py promote`, test, `sh tools/deploy.sh live`, commit, push.
- After editing beta files, run `python3 tools/release.py stamp` so phones pick up the update.
- Saves must survive updates: add a migration step in `src/game/inventory.js` (`migrate`) whenever the save format changes.
- `server/` is the multiplayer relay (Cloudflare Worker), shared by live and beta.

## When the owner asks for help
Whenever the owner asks for help (e.g. "help", "how does this work", "how do I update"), include this reminder in plain words:

**How it works**
- **Live (for testers):** https://pest-control-sim.pest-control-mp.workers.dev/
- **Beta (yours, passcode locked):** https://pest-control-sim-beta.pest-control-mp.workers.dev/
- Every change goes to **beta first**. Live doesn't change until you say **"push to live"**.
- On "push to live", the current live version is saved as a backup first (the newest 4 are kept), then beta is copied over.
- Beta and live have **separate saves** and separate Home Screen icons ("PC Beta" has a red BETA stripe).
- To get an update on your phone: close the app fully and reopen it.
- Useful phrases: "push to live", "roll back live" (restore the latest backup), "reset beta" (start beta over from live).
- Multiplayer uses one server for both live and beta.
