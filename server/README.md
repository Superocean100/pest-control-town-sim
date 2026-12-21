# Multiplayer server

A tiny Cloudflare Worker that passes messages between players' phones. Each multiplayer world is a "room" with a 5-letter join code, up to 4 players. The game itself (and the co-op save) still runs on the players' phones.

## One-time setup (free Cloudflare account)

1. Sign in at dash.cloudflare.com.
2. Go to **Workers & Pages** and choose **Create**, then **Import a repository**.
3. Connect GitHub, then pick **pest-control-town-sim**.
4. Set **Root directory** (under advanced/build settings) to `server`. Leave the build command empty and keep the deploy command as `npx wrangler deploy`.
5. Deploy. Cloudflare shows the address, something like `https://pest-control-mp.<your-name>.workers.dev`.
6. Put that address in `MP_URL` at the top of `src/net/mp.js`.

Every push to `main` redeploys the server automatically.

## Run it locally

```
cd server
npm install
npx wrangler dev
```

Then open the game with `localStorage.setItem("pcs-mpurl","http://localhost:8787")` set in the browser console.
