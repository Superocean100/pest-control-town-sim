# Discord invites: how to publish

This branch adds "Recommended by" and a search box to the admin page (`server/src/index.js`), and the Discord bot (`discord-bot/bot.js`, version 4). The admin page goes first.

Limits: don't change the game itself (live or beta), and don't edit or delete existing accounts, saves, codes or reports. Never print a secret or ask for one in chat.

## A. Game server
1. Merge `discord-invites` into the latest `main` locally. If `server/src/index.js` conflicts, keep both sets of changes and show the owner.
2. Test locally before pushing (a push to `main` may redeploy the server by itself): codes and accounts without the new `by` field still load, sign-up and sign-in work, and search works. Clean up test data as CLAUDE.md says.
3. Push `main`, then `sh tools/deploy.sh server`.
4. Check that live and beta load and `/admin` opens. If anything is broken, roll the server back and stop.

## B. Discord bot
1. Replace only the code of the Worker `sprayville-playtests` with `discord-bot/bot.js`, unchanged, as an ES module. Keep its bindings, variables and secrets.
2. By name only, check it has the bindings `DB` (its own D1 database, never one of the game's) and `GAME` (service binding to `pest-control-mp`), and the secrets `DISCORD_TOKEN` and `GAME_ADMIN_KEY`. Add `GAME` if it is missing. If a secret is missing, give the owner the link to add it, then wait.
3. Open the Worker's address with `/setup` once. It should say "Setup complete". Report exactly what it says.
