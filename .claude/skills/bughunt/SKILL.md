---
name: bughunt
description: Full bug hunt on the Unity version of Sprayville (the web game is frozen). For the web game, only when asked by name: simulates single player and 1-4 player multiplayer, stress tests bot techs, fixes bugs in beta/ only, no version bump, never touches live. Use when the owner says "run bughunt", "run the bug hunt" or "/bughunt".
---

# Sprayville bug hunt (private beta)

> **Owner, 2026-12-25: only check the Unity version from now on.** "Run bughunt" means the section "The Unity port" below, on the newest commit of `sprayville-unity`. The web game is frozen at 5ad661a: don't test, fix or publish it unless the owner asks for the web game by name. It is the reference for how Unity should look and work. Bugs in the driving, trailers and other game code go to the game coder chat; anything about the project on the owner's PC goes to the Unity port chat (through the game coder chat if messages to it are refused).

Run a full bug hunt on whatever is in `beta/` right now and fix everything you find, in single player and multiplayer. Follow CLAUDE.md for everything not covered here. Extra focus from the owner, if any: $ARGUMENTS

## Rules for this run
- Make and test every fix in `beta/` first. Bug fixes then go to all three versions (owner's rule, 2026-12-24): once the 3 suite runs pass, publish the private beta, then put the fixes live (CLAUDE.md: backup slot, `python3 tools/release.py promote`, `sh tools/deploy.sh live`, commit, push), and send the list of fixes to the Unity port chat so they're made there too. Only bug fixes: if beta holds unreleased features, ask the owner before promoting.
- Don't bump the version number (`VER`, stays 1.0). Add every fix to the top of the 1.0 entry in `beta/src/data/news.js` (it reaches live with the promote).
- Run `python3 tools/release.py stamp` after editing beta files (it refreshes the offline file list, not the version number).
- Keep the tests in `tools/tests/` (not the repo root, so they never end up in the game's offline files).
- Test accounts are named `qa_…`. Run `NODE_USE_ENV_PROXY=1 node tools/cleanup_tests.js` after every test batch.
- Test multiplayer through the beta game site's address, never the server's own host.

## How to test
Serve the repo with `python3 -m http.server` and open `/beta/`. Use Playwright (headless Chromium, normal size + iPhone emulation, portrait and landscape). Drive the game through the real controls with scripted bots plus seeded random "monkey" runs. Catch console errors, exceptions and failed requests, and check the debug log.

## What to test
- **Main menu:** every button with no save, a valid save, an old save and a corrupted save. Switch between the menu and the game many times and watch for anything that piles up (duplicate meshes, listeners, timers).
- **Settings:** every setting at every value. Check each one takes effect, saves, survives a reload and can be reset.
- **In-game menus:** every tab and button, including disabled ones and rapid taps. Open and close them while walking, driving and treating; the game should pause and resume cleanly, and no input should leak through.
- **Layout:** screenshot every screen on iPhone sizes (including the notch). Look for cut-off text, overlaps and buttons you can't tap.
- **Gameplay:** long multi-day play-throughs plus edge cases (broke, maxed out, map edges, exiting a truck into a wall). Check every tick that money and reputation never go NaN, stock never goes negative and nothing gets duplicated.
- **Bot techs:** hire 0 up to the max with different numbers of trucks and amounts of stock. Check they actually do their work, get paid correctly, use stock correctly, don't take jobs a player is already doing, and don't get stuck or vanish. Also test them in multiplayer.
- **Bot tech stress test:** once the normal bot tech tests pass, raise the max number of bot techs by 1 and run the game in single player and with 4 players. Count it as unstable if there are errors, crashes or desyncs, the frame rate drops below 30 fps in iPhone emulation, or the techs stop working properly. When it becomes unstable, find out why, fix it, and confirm it's stable again. Then raise the max by 1 again and repeat. Stop when a fix would need a major rewrite, or when you can't get it stable with reasonable changes. Leave the max at the highest number that's stable after your fixes, and report that number and what finally limited it.
- **Save/load:** reload mid-drive, mid-treat and with a menu open. Old saves must still load (see `migrate`).
- **World:** if any fix touches `beta/src/world/`, run the persist test from CLAUDE.md (explored chunks must rebuild identically).
- **Performance and offline:** frame rate and memory leaks over long sessions, and that the game boots offline.
- **Multiplayer:** 1–4 players in separate browser contexts. Test the lobby, join/leave/rejoin, host leaving, two players doing the same thing at once, lag and disconnects, and desyncs between clients.

## The Unity port (owner, 2026-12-25: every bug hunt checks it too)
- The port is the private repo `Superocean100/sprayville-unity`. Attach it with `add_repo` (read access), clone it to `/home/user/sprayville-unity`, or `git pull` if it's there, and read its CLAUDE.md. Install the C# tools once per container: `apt-get install -y dotnet-sdk-8.0`.
- Run `sh tools/tests/unity.sh <out dir>` (about 7 minutes; needs `server/` running on localhost:8787). It checks that the whole game compiles, that the rules, saves, towns and world building match the web game, and that web and Unity players can share a world with either one hosting.
- Look at what the port is missing: compare "Last synced with web beta" in its `docs/PORTING-PLAN.md` with the web's newest commit, and read `docs/WEB-BUGS.md` for web bugs it found that are still open.
- This can't check graphics, menus, sound, controls or speed in Unity itself. Those need Unity on the owner's PC (`Assets/Sprayville/Editor/PlayTest.cs`), run by the Unity port chat. Always say so in the report.
- Don't change the Unity repo from the bug hunt chat. Send Unity bugs to the game coder chat to pass on to the Unity port chat, with how to see it and the cause.

## Fixing
For each bug: reproduce it, fix the root cause, and re-test. Never skip or weaken a test to get it passing. When all fixes are in, do 3 full runs of the whole suite (CLAUDE.md rule).

## Finish
1. Run `python3 tools/release.py stamp`, publish the private beta with `sh tools/deploy.sh beta`, then put the fixes live (see the rules above), commit and push, and send the fix list to the Unity port chat.
2. Clean up test accounts with `tools/cleanup_tests.js`.
3. Tell the owner in plain English: what you fixed, what you didn't fix and why, what couldn't be tested, and the bot tech stress test result. Say which versions got the fixes (beta, live, Unity port chat).
   Also send every fix and every suggestion to the "Sprayville - game coder" chat (owner's rule): what it is, how to see it, the cause, and the branch or commit with the code.
4. **Bonus question:** explain in plain English how the bot techs work: what they do, when they do it, what they need (trucks, stock, tools, money), how they get paid, and how they behave in multiplayer.
