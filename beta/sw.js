// Offline cache. Bump VERSION whenever any game file changes so phones pick up the update.
const CH = self.location.pathname.includes("/beta/") || self.location.hostname.includes("-beta.") ? "beta" : "live";
<<<<<<< HEAD
const VERSION = CH + "-pcts-20261224232325";
=======
const VERSION = CH + "-pcts-20261225031241";
>>>>>>> bh-remap
const FILES = [
  "./",
  "css/style.css",
  "icons/icon-1024.png",
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "index.html",
  "lib/planck.min.js",
  "lib/three.min.js",
  "manifest.webmanifest",
  "src/data/ach2.js",
  "src/data/brands.js",
  "src/data/brands2.js",
  "src/data/car_fjord_pocus.js",
  "src/data/car_koa_fortissimo_gt.js",
  "src/data/car_koa_koop.js",
  "src/data/carbase.js",
  "src/data/catalog2.js",
  "src/data/cosmetics.js",
  "src/data/eqbrands.js",
  "src/data/gear.js",
  "src/data/gear2.js",
  "src/data/landscape.js",
  "src/data/levels.js",
  "src/data/mulch.js",
  "src/data/names.js",
  "src/data/news.js",
  "src/data/pests.js",
  "src/data/places.js",
  "src/data/products.js",
  "src/data/properties.js",
  "src/data/rigs.js",
  "src/data/services.js",
  "src/data/trucks.js",
  "src/data/winter.js",
  "src/engine/batch.js",
  "src/engine/channel.js",
  "src/engine/core.js",
  "src/engine/feel.js",
  "src/engine/log.js",
  "src/engine/physics.js",
  "src/engine/sfx.js",
  "src/engine/trailerphys.js",
  "src/game/burn.js",
  "src/game/business.js",
  "src/game/carhaul.js",
  "src/game/cars.js",
  "src/game/carshop.js",
  "src/game/coopfix.js",
  "src/game/finds.js",
  "src/game/fix101.js",
  "src/game/fleet.js",
  "src/game/golf.js",
  "src/game/guard.js",
  "src/game/hauler.js",
  "src/game/hosts.js",
  "src/game/inventory.js",
  "src/game/jobs.js",
  "src/game/landwork.js",
  "src/game/ledger.js",
  "src/game/move.js",
  "src/game/mowing.js",
  "src/game/mulch.js",
  "src/game/nozzles.js",
  "src/game/ownshops.js",
  "src/game/pestlook.js",
  "src/game/pickup.js",
  "src/game/plantlook.js",
  "src/game/player.js",
  "src/game/progress.js",
  "src/game/prunelook.js",
  "src/game/qol.js",
  "src/game/racing.js",
  "src/game/rain.js",
  "src/game/rivalshop.js",
  "src/game/savings.js",
  "src/game/seasongear.js",
  "src/game/shelves.js",
  "src/game/shophand.js",
  "src/game/shrubs.js",
  "src/game/skids.js",
  "src/game/snow.js",
  "src/game/state.js",
  "src/game/tankers.js",
  "src/game/techs.js",
  "src/game/tomorrow.js",
  "src/game/toolmodels.js",
  "src/game/truckgear.js",
  "src/game/upkeep.js",
  "src/game/yard.js",
  "src/main.js",
  "src/net/cloudsync.js",
  "src/net/mp.js",
  "src/ui/access.js",
  "src/ui/backnav.js",
  "src/ui/binds.js",
  "src/ui/clients.js",
  "src/ui/company.js",
  "src/ui/hud.js",
  "src/ui/icons.js",
  "src/ui/input.js",
  "src/ui/itemname.js",
  "src/ui/jobsheet.js",
  "src/ui/labels.js",
  "src/ui/looks.js",
  "src/ui/menus.js",
  "src/ui/settings.js",
  "src/ui/setups.js",
  "src/ui/stores.js",
  "src/ui/title.js",
  "src/ui/toolpics.js",
  "src/ui/wheel.js",
  "src/world/buildings.js",
  "src/world/country.js",
  "src/world/dealerlots.js",
  "src/world/doorfix.js",
  "src/world/fastcache.js",
  "src/world/gen10.js",
  "src/world/gen11.js",
  "src/world/gen12.js",
  "src/world/gen12props.js",
  "src/world/gen13.js",
  "src/world/gen13dirt.js",
  "src/world/gen14golf.js",
  "src/world/gen15.js",
  "src/world/gen16.js",
  "src/world/gen9.js",
  "src/world/newland.js",
  "src/world/npc.js",
  "src/world/shops.js",
  "src/world/sky.js",
  "src/world/town.js",
  "src/world/tracks.js",
  "src/world/treefix.js",
  "src/world/trees.js",
  "src/world/worldmore.js"
];
self.addEventListener("install", e => {
  /* every file must come from this same build (right after an update, Cloudflare can briefly serve a mix).
     A mixed set is thrown away and the update is tried again on the next launch. */
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(FILES.map(f => fetch(f, { cache: "no-store" }).then(r => {
    if (!r.ok) throw new Error("missing " + f);
    const b = r.headers.get("X-Build");
    if (b && VERSION.indexOf(b) < 0) throw new Error("mixed build " + f);
    return [f, r];
  }))).then(rs => Promise.all(rs.map(x => c.put(x[0], x[1]))))).then(() => self.skipWaiting()).catch(err => caches.delete(VERSION).then(() => { throw err; })));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && (k.startsWith(CH + "-") || k.startsWith("pcts-"))).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first (so updates show up right away when online), cache as fallback when offline.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || new URL(e.request.url).origin !== self.location.origin) return; // multiplayer server traffic is never cached
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
