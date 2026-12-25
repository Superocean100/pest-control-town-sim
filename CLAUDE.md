# Pest Control Town Sim: working rules

## Unity is the main game (owner, 2026-12-25) - this overrides every rule below that says otherwise
- "Dedicate everything to Unity from here on out since we will be able to port a web version from Unity itself. We will only update the Unity version from here on out."
- **The web game is frozen at 1.0** (live and private beta, same game code, commit 5ad661a). Don't add features or fixes to `src/`, `beta/` or the sites unless the owner asks for that web change. It stays online as it is.
- Web changes made since the freeze, because the owner asked: world version 18, no trees in crop fields, rivers, golf courses, airports or under power lines ("fix it on both", 2026-12-25). Unity has the same version 18, so new worlds can still be shared.
- New features, bug fixes and custom cars go to the Unity project, through the Unity port chat. Bugs found in the web game are only passed on so Unity doesn't have them too.
- **The Unity version is labeled SR 1.0** ("Steam release version 1"). The web game keeps its b-1.0 and LB-1.0 labels.
- The next web version will be exported from Unity.
- This repo is the reference for how the game should look and work (rules, prices, world building, saves, co-op messages). `FILES.md` says where everything is.
- Don't change `server/` in a way that breaks the web game or Unity: both use it for accounts, cloud saves and co-op.

- Hosting is on Cloudflare (account of the game's email). GitHub keeps the code, history and backups.
- The repo root is the LIVE game: https://pest-control-sim.pest-control-mp.workers.dev/
- `beta/` is the BETA game: https://pest-control-sim-beta.pest-control-mp.workers.dev/ (locked with a passcode, the Worker secret PASS). **All new changes go in `beta/` only.**
- Publish beta after changes: `sh tools/deploy.sh beta`. Publish live on "push to live", or right after tested bug fixes (see "Bug fixes go to all three versions"): `sh tools/deploy.sh live`. Server changes: `sh tools/deploy.sh server`.
- The old GitHub Pages link shows a "The game has moved" box that carries the save over.
- When the owner says "push to live", or to release tested bug fixes: back up the current live commit (see Backups below), then `python3 tools/release.py promote`, test, `sh tools/deploy.sh live`, commit, push.
- After editing beta files, run `python3 tools/release.py stamp` so phones pick up the update.
- Saves must survive updates: add a migration step in `src/game/inventory.js` (`migrate`) whenever the save format changes.
- `server/` is the multiplayer relay (Cloudflare Worker), shared by live and beta. The game sites forward `/api/*` to it (service binding), so the game talks to its own address.
- Cloud sessions: this environment's network adds the bug key to requests for the server's own host, which breaks WebSockets there. Test multiplayer through the game sites' addresses, never the server's host.

## Everything is 1.0 (owner, 2026-12-24)
- "Push everything to all games version 1.0 so it's all the same." Beta (b-1.0), live (LB-1.0) and the Unity port all hold the same 1.0 content. The number doesn't change until the Unity release; don't ask.
- New work is still built and tested in `beta/` first, then goes to live with the usual steps (backup, promote, 3 suite runs, deploy, commit, push). Don't hold features back in beta.
- **Bug fixes go to all three versions (owner, 2026-12-24):** the private beta, live and the Unity port. Make and test the fix in `beta/` first (3 suite runs), publish beta, then put it live without waiting for "push to live" (backup slot, promote, deploy live, commit, push), and send the same fix to the Unity port chat so it gets made there too. New features still wait for the owner's "push to live".
- **The bug hunt chat reports to the game coder chat (owner, 2026-12-24):** every bug it fixes and every suggestion or addition goes to the "Sprayville - game coder" chat with what it is, how to see it, the cause, and the branch or commit that holds the code, so it can be put in there.
- Add bullets to the top of the 1.0 entry in both `src/data/news.js` files, and tell the Unity port chat about every live update.

## Code files: one job per file (owner, 2026-12-25)
- `FILES.md` lists every code file and what it does. A big part of the game is split as `name.js` plus `name_part.js` files that load right after it, in the order they stand in `beta/index.html`. Keep that order: later files wrap functions from earlier ones.
- Put new code in the file whose job it is, or in a new small file (up to about 10 KB). Start each file with a one-line comment that says its job, then run `node tools/check_files.js beta --guide` to refresh the guide.
- All files share one set of names. `tools/check_files.js` (part of `tools/deploy.sh`) stops a publish when two files declare the same name, because they'd overwrite each other's data.
- Publishing joins the small files into about 12 (`tools/build_site.py`), same code in the same order. `site/<beta|live>/www` is exactly what players get: test that folder too. `python3 tools/where.py beta game3.js:812` turns a line from an error report back into the real file.
- `src/world/fastcache.js` must come after every world file, and `src/world/landworker.js` must stay beside it: the land helper loads every script up to it. Files not listed in `index.html` (`carsnd_*.js`, `landworker.js`) are published as they are.

## World generation is frozen per world version
- Once a player explores a chunk, its physical world (terrain, biomes, roads, lots and their buildings, trees, decorations) must never change. Jobs, customers, pests, weather, traffic and prices may change.
- Each world stores its generator version (`CO.gen` / `GEN`; 6 = endless with cities, cabins and discovered shops). **Never change what an existing version generates.** Any new or changed land, biome, building or decoration goes behind a new number (`GEN>=7`, used only by new worlds), the same way `CWT6` and the city biome are behind `GEN>=6`.
- **Worlds people already have get new content in unexplored land** (`src/world/newland.js`). The save records which chunks were made and with which version (`CO.ex`); land nobody has reached uses the newest version (`NEWGEN`). For a new version: raise `NEWGEN` and `SETWT` together, and test `chunkGen(cx,cz)>=N` for anything decided per chunk, never `GEN>=N`. If roads or terrain change, join them up at the border with older land. Versus worlds and versions 1 to 13 keep their own version everywhere.
- `src/world/doorfix.js` takes out the inside wall or furniture standing in a front doorway (every version), and skyline towers that would stand inside a building of the next chunk are left out (`boxHitsBuilding`). Neither changes the random numbers.
- `src/world/treefix.js` leaves out trees that would stand inside a building, without changing the random numbers.
- Newest is version 18 (`src/world/trees_where.js`: version 17's trees without the ones in fields, golf courses, rivers, airports and under power lines). Ask `TGC` (the area being built), not where the tree stands: trees reach over the border. Test with `tools/tests/newversion.js`. New worlds use `SETWT=18`.
- Version 15 (`src/world/gen15.js`: dealer brand picked evenly from the four; `buildShops`: the starting town's Tokara store clears the company building behind it).
- Dealer display trucks (`src/world/dealerlots.js`) are store stock, not land: placed when a player comes near, in every world version, never during chunk building. Keep them out of the front, where lots are plowed.
- Chunks use their own seeded random numbers (seed + chunk position), so they rebuild identically in any exploring order. Never use `Math.random` or other changing state in chunk building.
- Before publishing anything that touches `src/world/`, check an explored area rebuilds identically (the persist test: build, leave, return, other order, reload).

## Easter egg (owner, 2026-12-24)
- `src/game/rivalshop.js` is a secret. **Never mention it in What's new, help pages, the map, achievements, PENDING-CHANGES.md or posts for players**, in any version of the game. It's placed at run time on buildings that already exist, so it isn't part of world generation.

## Steering wheels
- One system in three files: `src/ui/binds.js` maps every key, mouse, controller and wheel input (and reads a wheel that hasn't been set up); `src/ui/wheel.js` takes over once the guided setup is done (`whTakes()`), and binds.js then ignores the wheel; `src/ui/setups.js` has the control setups and the button test. Load order: settings, binds, wheel, setups.
- `src/ui/wheel.js`: the owner drives with a Logitech G29 on a Windows PC and walks with a controller plugged in at the same time. Never read `pads()[0]` for the controller, use `ctlPads()`. Wheels number axes and buttons differently, so setup learns them (`OPT.whl`); axes read 0 until the wheel's first report. `WHI` holds steering, gas and brake.

## Custom cars (owner, 2026-12-24)
- **How cars are built in:** `node tools/add_car.js <car.json> [--write]` checks a car (limits, every kit, rolling up the hauler ramp) and writes `beta/src/data/<id>.js` plus its script tag. `src/data/carbase.js` turns it into a TRUCKS entry with `car:1`; `src/game/cars.js` has driving, upgrades, tuning, looks and race rivals; `src/game/carshop.js` has the Boost & Body shop beside every racetrack (placed when you come near, never part of world building), the dyno, kits and the Cars tab. Car settings live in the fleet entry's `cx` {own, kit, up, tn, dy}. New cars need no other code, except specials: nitrous kits are listed in `CNOS` in cars.js, and `wheels.camber` (lean, radians) is applied outside the rolling spin. Limits: 250 parts, 350 with a kit. In co-op, use the car's uid (the fleet list is replaced on every update).
- The owner has another chat that designs custom cars on request, one JSON file per car (parts list plus stats). They bring approved cars here to add to the web game, then they go to the Unity port chat.
- Test every car before publishing it: loads and fits on all 6 car haulers (drives up the ramp, only tires touching), and drives properly on **every kind of racetrack**: a full race and a drift challenge, staying on the ground, no getting stuck on curbs, walls or the start line, and a fair lap time against the rivals. Also normal roads, parking spots, towing, paint, first-person view and co-op.

- **Custom cars are end-game goals (owner): the cheapest costs $3,000,000 and they get more expensive from there** (maximum $15,000,000). They're something to spend money on while techs earn it. Upgrades and tuning are priced to match. They unlock slowly from level 45 (at most one per level up to 59), and the bulk of them unlock together at level 60, the max level.
- **Every vehicle, work trucks included, sells back for 50% of its price (owner).**
- **Body kits (owner):** every custom car has its own body kits, bought at the racetrack tuning shop (the same place as the dyno and tuning computer). They come in the car's JSON under `kits`. Show the kit on the car before buying, keep bought kits so players can switch back, save them with the car, show them to co-op friends, and test every kit on the hauler ramps and all four tracks.
- **When the first car arrives (owner's request, not before):** cars get upgrades, and racetracks get a tuning computer with a dyno you drive onto. It measures the car (power and torque curves) and lets you tune and upgrade it. Do web research first on how dynos, tuning and upgrades really work, so it's realistic. Build it together with the first car, test it on all four tracks, and tell the Unity port chat.

## Backups: only ever 4 previous versions (owner's rule)
- There are exactly 4 backup branches, used as slots. **Never create a new backup branch.** Before a live push, overwrite the slot holding the oldest version: `git push origin <live commit>:refs/heads/<oldest slot>` (a normal fast-forward, no force needed), then update this table.
- Sessions can't delete GitHub branches (403), which is why slots are reused. backup-v1 to backup-v7 are leftovers the owner is deleting on GitHub; don't use them.

| Slot | Holds |
|---|---|
| backup-v8 | LB-1.0 before world version 18, no trees in fields, rivers or golf courses (2026-12-25) |
| backup-v9 | LB-1.0 before the small-phone road name fix (2026-12-25, oldest, overwrite next) |
| backup-v10 | LB-1.0 before the new looks for people, buildings, furniture, pests, products and tools (2026-12-25) |
| backup-v11 | LB-1.0 before the 13 sports cars, the speed-ups and the file split (2026-12-25, newest) |

## Version numbers
- One number, shown as **b-X** in beta and **LB-X** in the live beta (`VER` in `src/engine/log.js`; the prefix comes from the channel).
- Small fixes/patches: +0.01 (b-0.01 → b-0.02). Large updates: next whole number (→ 1.0, 2.0).
- **Before every update, confirm the new version number with the owner.** If anything seems off, ask first.
- The live beta takes the beta's number when pushed (b-0.01 → LB-0.01).
- If the owner says to keep the current number, don't bump it: keep a running tally of the changes in `PENDING-CHANGES.md` ("For the next patch notes") until the owner agrees a new number, then turn the tally into that version's What's new entry.
- **Owner's rule (2026-12-24): beta, live and Unity all stay on 1.0 until the Unity release.** Don't raise it and don't ask before each update. This overrides the +0.01 rules above.
- Current: beta b-1.0, live LB-1.0. PENDING-CHANGES.md lists what is in beta but not live yet. The four backups are in the Backups table.

## Accounts, invite codes, admin
- Accounts (username + password) live in the game server (`server/`). Live sign-ups need a one-time 5-digit invite code; beta sign-ups don't.
- Owner's admin page: https://pest-control-mp.pest-control-mp.workers.dev/admin (needs the admin key, the server secret ADMIN_KEY). It lists accounts, invite codes and bug reports, and can reset passwords and turn accounts off. Passwords are never readable.
- To make invite codes from a session, the admin key is needed (ask the owner to provide it through the secure credential form, header `X-Admin-Key`, host pest-control-mp.pest-control-mp.workers.dev). Never ask for it in chat.

## Clean up after testing (owner's rule)
- Every account a test makes is named `qa_…` (for example `qa_tA1x2`), and every invite code a test makes is labelled "QA test".
- When testing is done, delete everything the tests made: `NODE_USE_ENV_PROXY=1 node tools/cleanup_tests.js`. It removes `qa_` accounts with their cloud saves, "QA test" codes and bug reports from `qa_` accounts. Run it after every test batch, including single test scripts.
- Never delete the owner's account (superocean100), the owner's own codes (70455 Owner, 89515 Brother, 84491 Friend) or real players' accounts and reports. The server has `/api/admin/user/del` and `/api/admin/code/del`, and the admin page has Delete buttons.

## When the owner asks for help
Whenever the owner asks for help (e.g. "help", "how does this work", "how do I update"), include this reminder in plain words:

**How it works**
- **Live (for testers):** https://pest-control-sim.pest-control-mp.workers.dev/
- **Beta (yours, passcode locked):** https://pest-control-sim-beta.pest-control-mp.workers.dev/
- Every change goes to **beta first**. New features reach live when you say **"push to live"**; tested bug fixes go to beta, live and the Unity port right away.
- On "push to live", the current live version is saved as a backup first (only 4 previous versions are ever kept), then beta is copied over.
- Beta and live have **separate saves** and separate Home Screen icons ("PC Beta" has a red BETA stripe).
- To get an update on your phone: close the app fully and reopen it.
- Useful phrases: "push to live", "roll back live" (restore the latest backup), "reset beta" (start beta over from live).
- Multiplayer uses one server for both live and beta.
- Versions: beta is b-X, the live beta is LB-X. Small fixes +0.01, big updates go to the next whole number. You confirm the number before each update.
- Admin page (accounts, invite codes, bug reports): https://pest-control-mp.pest-control-mp.workers.dev/admin

## Bug reports: one list for the game and Discord (owner, 2026-12-25)
- **Everything lands in one list** on the game server, shown on the admin page: reports from inside the game (web or Unity) and from the Discord buttons. Same questions (what happened, how to make it happen again, device, version), same statuses.
- **Statuses** (`RST` in `server/src/index.js`): `new`, `looking`, `fixed`, `owner` (needs the owner's decision), `planned`, `declined`, `closed`. When one becomes `fixed`, the player hears it once: by DM for Discord, in the game for in-game reports. Players never see notes.
- **From the game:** `POST /api/report {tok, text, kind:"bug"|"idea", steps, device, build, ch, log}` (Unity sends `ch:"unity"`, `build:"SR 1.0"`). `POST /api/reports/mine {tok}` → `{reports:[{kind,text,t,st,label,news}]}`: the player's own 20 newest; `news` is true once after a fix. The web game's older form, with only `tok, text, log, build, ch`, still works.
- **From Discord:** `discord-bot/` is the running bot (Worker `sprayville-playtests`): `bot.js` does playtests, `reports.js` does reports. `/reports panel` (staff) posts the buttons in #bug-reports and #suggestions. It reaches the server through its GAME binding and GAME_ADMIN_KEY (`/api/admin/report/add`, `outbox`, `told`). Publish with `sh tools/deploy.sh bot`, then open its `/setup` once if the commands changed (raise `SETUP_VERSION`). The `discord-invites` branch holds an unpublished "Recommended by" version of the bot: merge it into these files, never publish it over them.
- **For the scheduled fixer** (bug key, server secret BUGS_KEY, network secret header `X-Bugs-Key`): `POST /api/bugs/list` `{}` (open ones) or `{all:true}`; `POST /api/bugs/mark` `{id, st, note}`.
- **The "Bug fixer" task fixes the Unity version only**, on the branch `claude/bug-fixer` of `sprayville-unity`, and the Unity side merges it. The "Discord bugs and suggestions" task only picks up what people type in the channels without using the buttons.
- Test: `node tools/tests/reports.js` with `server/` running locally. Never test against the real list without cleaning up.

## Patch notes (What's new tab)
- `beta/src/data/news.js` → `PATCHES`, newest first: `{v, date, title, items:[...]}`. Players see the last 10. Short plain bullets with an emoji each.
- Every version bump adds or updates the entry for that version. The live beta gets the notes when beta is pushed.
- `PENDING-CHANGES.md` (repo root) lists everything in beta that isn't in the live beta yet, as bullets the owner can veto or tweak. Clear it after a push to live.
