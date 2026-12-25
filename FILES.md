# File guide

Written by `node tools/check_files.js beta --guide`. One job per file; the order within each part is the order they load.
Players get these joined into a few big files (`tools/build_site.py`). To find a line from an error report: `python3 tools/where.py beta game3.js:812`.

## Engine: drawing, sound, saving, physics

| File | What it does |
|---|---|
| `src/engine/channel.js` | Live or beta? The same game files run in both. The beta copy lives in the /beta/ folder of the site. Beta keeps its own saves (every stored key… |
| `src/engine/log.js` | Debug log: errors, frame-rate and key events |
| `src/engine/core.js` | Renderer, scene, lights, tiny helpers and collision |
| `src/engine/batch.js` | Merges many boxes into ONE mesh (one draw call) |
| `src/engine/sfx.js` | Sound effects (synthesised with Web Audio, no files to download) and vibration |
| `src/engine/physics.js` | Driving physics with planck.js (a JavaScript port of Box2D), seen from above: x stays x, z becomes y |
| `src/engine/physics_marks.js` | Drift points, tire marks and the handbrake slider |
| `src/engine/physics_traffic.js` | Traffic you can bump |
| `src/engine/feel.js` | Driving feel: truck lean, crash shake, engine gears |
| `src/engine/trailerphys.js` | Trailers and towed trucks as real bodies, joined to the truck by a pin |

## Data: lists of things in the game

| File | What it does |
|---|---|
| `src/data/products.js` | Product catalogue: every product you can buy at the Supply Store |
| `src/data/pests.js` | Every problem a customer can have |
| `src/data/services.js` | Services you can sell, the licenses that unlock them, seasons, daily events, emergencies, achievements, daily goal templates and the tutorial |
| `src/data/trucks.js` | Trucks: early-90s work trucks with made-up names |
| `src/data/brands.js` | Truck brands, early 90s, made-up names |
| `src/data/brands2.js` | b-1.0: every brand gets a full early-90s line, compact pickup to medium-duty, and a 4th brand (Tokara, Japanese import style) |
| `src/data/properties.js` | Property types. Local coordinates: the front door faces +z. fl=[width,depth] gap=door width wc/rc/fc=wall/roof/floor color iw=interior walls… |
| `src/data/names.js` | family names for homes |
| `src/data/gear.js` | Tools, clothing, equipment, company properties (bases) and truck problems |
| `src/data/landscape.js` | Landscaping (1.0): mowers, trimmers, blowers, hedge and tree tools, trailers, and the work tasks they do |
| `src/data/winter.js` | 1.0 additions: winter snow work, lawn rodents and exterior stations, aeration and overseeding, bare ground and vegetation management |
| `src/data/eqbrands.js` | Equipment brands (parody names) |
| `src/data/ach2.js` | 100+ more achievements that run deep into the end game |
| `src/data/places.js` | More property types (new towns), city parks you can service, and tree & shrub care |
| `src/data/news.js` | Patch notes for the What's new tab |
| `src/data/cosmetics.js` | Cosmetic clothes ("looks") |
| `src/data/gear2.js` | more work clothes, hand tools, rigs and truck upgrades |
| `src/data/rigs.js` | Diesel rigs, tow trucks and car haulers |
| `src/data/carbase.js` | Custom sports cars: end-game goals, designed in the owner's car chat |
| `src/data/car_koa_fortissimo_gt.js` | Koa Fortissimo GT v4. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_koa_koop.js` | Koa Koop v2. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_fjord_pocus.js` | Fjord Pocus v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_fjord_mustard.js` | Fjord Mustard V8 v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_courgette_85.js` | Courgette Wedge v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_courgette_99.js` | Courgette Winker v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_courgette_58.js` | Courgette Classic v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_courgette_63.js` | Courgette Splitback v1 |
| `src/data/car_courgette_69.js` | Courgette Sharknose v1 |
| `src/data/car_courgette_08.js` | Courgette Wide-Eye v1 |
| `src/data/car_courgette_15.js` | Courgette Scowl v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_courgette_21.js` | Courgette Midship v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_rattler_92.js` | Rattler Roadster v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_rattler_97.js` | Rattler Coupe v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_rattler_04.js` | Rattler Ragtop v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_rattler_08.js` | Rattler Fangback v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/car_rattler_14.js` | Rattler Kingsnake v1. Made by the car designer chat; written by tools/add_car.js, so don't edit by hand. |
| `src/data/catalog2.js` | The wider catalog: turf diseases, lawn weeds and insects, tree and shrub diseases and insects, more household, outdoor, wildlife and bird pests,… |
| `src/data/mulch.js` | Mulch: bags you spread by hand on mulch beds when a client asks for it (src/game/mulch.js) |
| `src/data/levels.js` | 60 levels. Every license, product, pest, tool, truck, trailer, skid, plow, boom and piece of clothing gets its level here (this file loads after… |
| `src/data/carsnd_fjord_mustard.js` | Fjord Mustard V8 sounds, loops cut from two CC0 clips on freesound.org: engine sounds/651534 by overmedium, burnout sounds/71740 by audible-edge |
| `src/data/truck_detail.js` | Extra visual detail for the work trucks |
| `src/data/vehicle_detail.js` | More shapes for everything that rolls, floats or flies besides the player's cars and trucks |
| `src/data/people_detail.js` | More shapes for people |
| `src/data/shop_detail.js` | More shapes for shops, buildings and furniture |
| `src/data/pest_detail.js` | More detail for every pest, weed, lawn disease, nest and sick tree |
| `src/data/item_detail.js` | More detail for every tool, every product container and what you hold |
| `src/data/carsnd_courgette.js` | Courgette sounds, loops cut from CC0 clips on freesound.org: Galarne/360451, Angel_soto/712593, Quold/711565, tubbers/570800, DigPro120/432638 |
| `src/data/carsnd_rattler.js` | Rattler sounds: a stand-in (no free V10 recording was found), cut from a CC0 clip on freesound.org, richwise/478756, with a slow uneven idle made… |

## World: land, towns, buildings

| File | What it does |
|---|---|
| `src/world/buildings.js` | One building = shell + walls + roof (3 draw calls) + a door |
| `src/world/town.js` | Procedural town. Every company gets its own seed, so its town is random but always the same when you come back. Roads form an uneven grid; each… |
| `src/world/town_lots.js` | Placing a property |
| `src/world/town_houses.js` | House variety |
| `src/world/town_build.js` | Building the town |
| `src/world/shops.js` | Shopping district: Workwear, Equipment, Truck dealer and Real Estate along the front street, and the three company properties (bases) with garages… |
| `src/world/country.js` | The countryside around town (world type 4) and endless worlds (world type 5) |
| `src/world/country_lots.js` | Drawing helpers and where lots go |
| `src/world/country_chunks.js` | Building a piece of land |
| `src/world/country_run.js` | Loading land around you, ground height |
| `src/world/country_map.js` | The map and places out of town |
| `src/world/worldmore.js` | Always-endless worlds: more biomes and property types, shops you discover as you explore |
| `src/world/tracks.js` | Racetracks: rare properties out in the countryside |
| `src/world/npc.js` | Pedestrians on sidewalks, traffic on the roads, and the rival company's red vans |
| `src/world/sky.js` | Day / night. The work day runs 8am-10pm. Dusk from 5pm, dark by 7:30pm. At night: darker lights, glowing windows and street lamps, light pools on… |
| `src/world/gen9.js` | b-1.0, world version 9 (new worlds only; older worlds are untouched): towns and cities out in the endless world, rivers with bridges, docks and… |
| `src/world/gen9_towns.js` | Towns and cities |
| `src/world/gen9_rivers.js` | Rivers |
| `src/world/gen9_power.js` | Power lines and substations |
| `src/world/gen9_airports.js` | Regional airports |
| `src/world/gen9_draw.js` | Drawing bridges, signs, towers, airports and docks |
| `src/world/gen10.js` | b-1.0, world version 10 (new worlds only; versions 1-9 are untouched) |
| `src/world/gen10_places.js` | Shops and recreation areas |
| `src/world/gen10_branches.js` | Branch offices |
| `src/world/gen10_signs.js` | Signposts to the nearest town |
| `src/world/gen10_map.js` | Town names on the map |
| `src/world/gen10_homes.js` | Furnished homes |
| `src/world/gen11.js` | b-1.0, world version 11 (new worlds only; versions 1-10 are untouched) |
| `src/world/gen11_highways.js` | Highways and winding country roads |
| `src/world/gen11_downtown.js` | Traffic lights and one-way streets |
| `src/world/gen11_rest.js` | Rest areas and weigh stations |
| `src/world/gen11_map.js` | Highways on the map |
| `src/world/gen11_traffic.js` | Traffic everywhere |
| `src/world/gen12.js` | World version 12 (new worlds only; versions 1-11 are unchanged) |
| `src/world/gen12_drive.js` | The airport drive |
| `src/world/gen12_rooms.js` | Airport furniture |
| `src/world/gen12props.js` | World version 12: more businesses, public buildings and farms, with real business rooms and furniture |
| `src/world/gen12props_rooms.js` | Business rooms |
| `src/world/gen12props_list.js` | The new properties |
| `src/world/gen12props_place.js` | Where they appear and their layouts |
| `src/world/gen12props_fields.js` | Farm fields |
| `src/world/gen12props_farms.js` | Farmsteads in three sizes |
| `src/world/gen13.js` | World version 13: roads that connect |
| `src/world/gen13dirt.js` | Road surfaces by place, version 13 worlds only |
| `src/world/gen14golf.js` | World version 14: real 9-hole golf courses |
| `src/world/gen14golf_ground.js` | The course's ground |
| `src/world/gen14golf_club.js` | The clubhouse |
| `src/world/gen14golf_draw.js` | Drawing the course |
| `src/world/gen15.js` | World version 15: all four truck brands turn up evenly |
| `src/world/gen16.js` | World version 16: fewer truck dealers, so finding another brand means exploring |
| `src/world/dealerlots.js` | Display trucks at every truck dealer, in every world: the brand's whole line-up parked behind the store (beside it when there's no room), so you… |
| `src/world/trees.js` | World version 17: 40 kinds of trees, 13 shrubs and things on the forest floor |
| `src/world/trees_kinds.js` | The kinds of trees |
| `src/world/trees_draw.js` | Drawing one tree |
| `src/world/trees_seasons.js` | Trees through the seasons |
| `src/world/trees_where.js` | Which tree stands where |
| `src/world/trees_shrubs.js` | Shrubs |
| `src/world/trees_floor.js` | Forest floor, meadows and water's edge |
| `src/world/doorfix.js` | Every front door can be walked through (every world version) |
| `src/world/treefix.js` | No trees inside buildings (every world version) |
| `src/world/newland.js` | New content in worlds people already have |
| `src/world/fastcache.js` | Speed only, no change to what any world version generates: a numeric front cache for the town lookup |
| `src/world/landahead.js` | New land on a second core |
| `src/world/landworker.js` | Runs on a second core (a Web Worker): works out slow facts about land nobody has reached yet, using the game's own world files unchanged, so the… |

## Game: jobs, techs, trucks, tools

| File | What it does |
|---|---|
| `src/game/state.js` | Company state, save/load, small helpers |
| `src/game/inventory.js` | Inventory: hotbar, pockets, off hand, trucks and the storage room |
| `src/game/progress.js` | XP & levels, achievements, daily goals and the tutorial |
| `src/game/business.js` | Customers, daily stops, job generation, staff, rival, shop purchases and the end of the day |
| `src/game/business_stops.js` | What's wrong at a stop today |
| `src/game/business_finish.js` | Finishing a stop, emergencies |
| `src/game/business_staff.js` | Techs and the rival |
| `src/game/business_buying.js` | Buying in stores |
| `src/game/business_endday.js` | The end of the day |
| `src/game/player.js` | Player model (dressed by your outfit, holding your main-hand item), fleet meshes, walking + driving |
| `src/game/player_trucks.js` | Trucks near you |
| `src/game/player_floors.js` | Stairs and elevators |
| `src/game/player_act.js` | Riding along and the action button |
| `src/game/player_walk.js` | Walking and driving |
| `src/game/player_camera.js` | The camera |
| `src/game/racing.js` | Racing: a side activity at racetracks |
| `src/game/pestlook.js` | A model for every pest, weed and disease |
| `src/game/pestlook_critters.js` | Insects and animals |
| `src/game/plantlook.js` | Models for weeds, lawn diseases, mounds, nests and sick trees (uses the shape builder and critters in pestlook.js) |
| `src/game/plantlook_lawn.js` | Lawn diseases and insect damage |
| `src/game/plantlook_mounds.js` | Mounds and nests |
| `src/game/plantlook_trees.js` | Sick trees and shrubs |
| `src/game/plantlook_place.js` | Putting the models in the world and in pictures |
| `src/game/jobs.js` | Hotspots: what you inspect and treat at a stop |
| `src/game/jobs_spray.js` | Spray effects |
| `src/game/jobs_treat.js` | Treating a spot |
| `src/game/fleet.js` | Truck wear and breakdowns, repair mini-games, techs loading up at the storage room, and the warning system |
| `src/game/fleet_games.js` | Repair mini-games |
| `src/game/fleet_techs.js` | Techs loading up and sending the mechanic |
| `src/game/fleet_warn.js` | Warnings |
| `src/game/truckgear.js` | Trucks, part 2: early-90s truck models, things bouncing out of open beds, spray tanks with hose reels, and lawn swaths (6 ft passes) for full-lawn… |
| `src/game/truckgear_bed.js` | Things falling out of an open bed |
| `src/game/truckgear_tanks.js` | Spray tanks and hoses |
| `src/game/truckgear_swaths.js` | Lawn passes |
| `src/game/skids.js` | b-1.0: interchangeable spray skids |
| `src/game/nozzles.js` | b-1.0: spray nozzles and spray use based on what you cover |
| `src/game/landwork.js` | Landscaping work (1.0): mowing, trimming, edging, blowing, hedges and tree pruning, yard-waste piles, trailers, the four dumps at the edge of… |
| `src/game/landwork_work.js` | Doing yard work |
| `src/game/landwork_waste.js` | Yard-waste piles |
| `src/game/landwork_trailers.js` | Trailers and loads |
| `src/game/landwork_dumps.js` | Dumps |
| `src/game/landwork_tools.js` | Fuel, blades and owning tools |
| `src/game/hauler.js` | b-1.0: de-icer haulers |
| `src/game/snow.js` | Winter (1.0): snow days, plowing (truck plows, snow blowers, shovels), brine booms on tank trucks, ice melt, the snowy look, and the winter-only gear |
| `src/game/snow_job.js` | Winter jobs |
| `src/game/snow_gear.js` | Winter gear on trucks |
| `src/game/snow_plow.js` | Plowing and spraying while you drive |
| `src/game/snow_look.js` | The snowy look |
| `src/game/snow_hooks.js` | How winter joins the rest of the game |
| `src/game/techs.js` | Techs: a 1-5 star rating for every service, a daily stop limit you can upgrade (5 → 20), and a crew size set by your garage space |
| `src/game/upkeep.js` | Rental properties: they cost 5-10x the old price and pay 2-3x the old rent, and each one has an upkeep level |
| `src/game/rain.js` | Rain: some days have showers (more in spring and fall, most in a "Rainy week") |
| `src/game/seasongear.js` | b-1.0: seasonal gear, handled by your shop crew |
| `src/game/seasongear_plows.js` | Plows and the season change |
| `src/game/seasongear_page.js` | The equipment pages |
| `src/game/move.js` | Jump and sprint (walking only) |
| `src/game/ledger.js` | Daily money ledger: every purchase and payment is recorded by category so the end-of-day summary can show income, expenses and profit |
| `src/game/golf.js` | Golf: play the 9 holes of any golf course (world version 13), alone or against friends |
| `src/game/qol.js` | Quality of life: 1. Undo for 10 seconds after firing a tech or selling a spray skid. 2. 🧭 Plan route: orders today's stops into the shortest… |
| `src/game/ownshops.js` | The shops you own: your office, the company properties you bought and the branches out in the world |
| `src/game/savings.js` | Savings interest: every 30 days the bank pays a share of the cash you kept, from 2% (0 reputation) to 10% (100 reputation) |
| `src/game/shelves.js` | Stocked shelves: every Supply Store shows the real products on its shelves, in aisle order, as small 3D containers in each product's own colour,… |
| `src/game/yard.js` | Truck and tech slots, and the parking you can see at every shop you own |
| `src/game/guard.js` | Safety net: money must always be a real number |
| `src/game/fix101.js` | Fixes from the hands-on playthrough after 1.0 |
| `src/game/coopfix.js` | Co-op: everything a guest does for the company has to run on the host's phone, or the next update from the host wipes it |
| `src/game/carhaul.js` | Diesel rigs, car haulers, tow trucks, and how a new truck gets home |
| `src/game/carhaul_rules.js` | What fits on what, weights |
| `src/game/carhaul_load.js` | Loading, unloading and towing |
| `src/game/carhaul_follow.js` | Carried and towed trucks follow |
| `src/game/carhaul_buy.js` | The three ways a new truck gets home |
| `src/game/carhaul_night.js` | Overnight and the tow service |
| `src/game/finds.js` | Extra finds: on a property you sometimes spot something that isn't on the order: a lawn disease, bugs in the turf, or a pest on one of the trees… |
| `src/game/tankers.js` | Liquid tankers behind the diesel rigs, and the long parking bays for rigs and haulers |
| `src/game/tankers_fill.js` | Filling and pumping |
| `src/game/tankers_bays.js` | Long parking bays |
| `src/game/tankers_techs.js` | Techs pump too |
| `src/game/burn.js` | Summer fertilizer burn: in summer, liquid fertilizer (and liquid weed & feed) spread over a hot lawn burns it: no feeding, −12 lawn health and −8… |
| `src/game/mowing.js` | Mowing you can see. - Every mowing client's lawn has real grass standing on it, as tall as it has grown (c.gh, in inches). It drops to short… |
| `src/game/mowing_mower.js` | The mower |
| `src/game/mowing_trimmer.js` | The trimmer |
| `src/game/mowing_models.js` | Machine models |
| `src/game/mowing_trailer.js` | On and off the trailer |
| `src/game/toolmodels.js` | A real model for every tool: what you hold, push or wear is what the picture in your bag and the store shows (toolpics.js) |
| `src/game/toolmodels_hold.js` | Tools in your hands |
| `src/game/toolmodels_bag.js` | Bagging or mulching |
| `src/game/hosts.js` | Which trees get which pest |
| `src/game/prunelook.js` | What pruning and blowing look like: a real tree with the limbs that need to go (bushes: shrubs.js) |
| `src/game/mulch.js` | "While you're here, could you freshen up the mulch?" Now and then a client with mulch beds asks for it when you stop by |
| `src/game/shrubs.js` | Shaping bushes: every bush (boxwood, yew, holly, photinia, azalea, gardenia, rose) grows shaggy, and a hedge trimmer cuts it back to a clean square |
| `src/game/pickup.js` | Pickup tables and the shop computer |
| `src/game/pickup_page.js` | The pickup page |
| `src/game/pickup_computer.js` | The shop computer |
| `src/game/pickup_models.js` | The table and the desk |
| `src/game/tomorrow.js` | The Tomorrow tab: who is due the next day and what the work takes |
| `src/game/shophand.js` | Shop hands: every shop you own (the office, company properties, branches) can have one helper with a company van |
| `src/game/shophand_hire.js` | Hiring, training and upgrades |
| `src/game/shophand_jobs.js` | Asking for jobs and what each job needs |
| `src/game/shophand_work.js` | Doing the jobs |
| `src/game/shophand_auto.js` | Jobs they start on their own, old saves |
| `src/game/shophand_models.js` | The van, trailer, person and workshop |
| `src/game/shophand_places.js` | Where they stand and drive |
| `src/game/shophand_page.js` | Their page in the menu |
| `src/game/rivalshop.js` | See the note in CLAUDE.md |
| `src/game/rivalshop_models.js` | See the note in CLAUDE.md |
| `src/game/rivalshop_place.js` | See the note in CLAUDE.md |
| `src/game/rivalshop_run.js` | See the note in CLAUDE.md |
| `src/game/cars.js` | Custom sports cars: how they look, drive and sound |
| `src/game/cars_upgrades.js` | Upgrades and tuning |
| `src/game/cars_engine.js` | The engine and the road |
| `src/game/cars_drive.js` | Driving |
| `src/game/cars_model.js` | The car's model |
| `src/game/cars_gauges.js` | Gauges, rivals and nitrous |
| `src/game/carpop.js` | Pop-up headlights: the hood lids of four Courgettes are drawn closed (car_*.js) |
| `src/game/carshop.js` | "Boost & Body", the tuning shop at every racetrack: car showroom, body kits, upgrades, a tuning computer and a rolling-road dyno |
| `src/game/carshop_buy.js` | Buying a car |
| `src/game/carshop_tune.js` | Kits, upgrades and tuning |
| `src/game/carshop_pages.js` | The shop's pages |
| `src/game/carshop_dyno.js` | The dyno |
| `src/game/carsound.js` | Recorded engine and tire sounds for sports cars |
| `src/game/vlooks.js` | The detailed looks for every vehicle, from src/data/truck_detail.js and src/data/vehicle_detail.js (pure shape lists) |
| `src/game/worldlooks.js` | New looks for people, buildings, furniture, pests, products and tools (looks only) |
| `src/game/truckbake.js` | Parked trucks are drawn as one piece instead of 30 to 60 (speed only, they look the same) |

## Screens and controls

| File | What it does |
|---|---|
| `src/ui/menus.js` | In-game phone + Office + Shop menus (plain DOM, only rebuilt when opened or changed) |
| `src/ui/menus_tabs.js` | Every tab of the menu |
| `src/ui/menus_share.js` | Lists, sharing and ending the day early |
| `src/ui/stores.js` | Store pages, shared: small tables and helpers used by the stores_*.js files after this one |
| `src/ui/stores_bag.js` | The inventory panel |
| `src/ui/stores_supply.js` | The Supply Store |
| `src/ui/stores_gear.js` | Workwear and equipment |
| `src/ui/stores_dealer.js` | The truck dealer |
| `src/ui/stores_realty.js` | Real estate |
| `src/ui/stores_truck.js` | Truck cabinets and tanks |
| `src/ui/hud.js` | The HUD: money, clock, hotbar, map and messages on top of the game |
| `src/ui/input.js` | Touch (iPhone) + keyboard input |
| `src/ui/settings.js` | Settings: sound levels, movable on-screen controls, game controller (Xbox etc.) and keyboard remapping, camera and display options |
| `src/ui/settings_apply.js` | Applying settings |
| `src/ui/settings_pages.js` | The settings pages |
| `src/ui/settings_leave.js` | Leaving the game |
| `src/ui/settings_layout.js` | Moving the on-screen buttons |
| `src/ui/settings_pad.js` | Menu keys, controller and frame rate |
| `src/ui/binds.js` | Every action can sit on any keyboard key, mouse button, scroll wheel, controller button, stick, trigger, wheel paddle or pedal |
| `src/ui/binds_pages.js` | The two settings pages |
| `src/ui/binds_press.js` | Pressing keys and mouse buttons |
| `src/ui/binds_pads.js` | Controllers, wheels and pedals |
| `src/ui/wheel.js` | Steering wheel and pedals (Logitech G29, G920, G923 and others) |
| `src/ui/setups.js` | Control setups you switch between in one tap, and the live button test screen (Settings → Button test) |
| `src/ui/access.js` | Accessibility and safety: text size, colour-blind colours, reduce motion, Spanish menus, and asking the phone to keep save data |
| `src/ui/labels.js` | 📄 Labels: a searchable book of every product label and every pest, like a field guide you fill in as you play |
| `src/ui/icons.js` | Product pictures: a small low-poly drawing of each product's container (jug, bag, aerosol can, gel syringe, bait station, trap...) in the… |
| `src/ui/clients.js` | b-1.0: 👥 Clients tab |
| `src/ui/jobsheet.js` | 📋 Job sheet: tap any customer (new clients, today's stops, upcoming visits) to see their info in three sections: customer & property, job… |
| `src/ui/company.js` | b-1.0: company profile and a pixel-art logo editor |
| `src/ui/title.js` | b-1.0: title screen. A camera slowly circles one of the nicer trucks parked at a shop at golden hour, with a column of big buttons over it. Each… |
| `src/ui/looks.js` | Dressing a character: yours, the preview in the store, and other players in multiplayer |
| `src/ui/itemname.js` | Inventory: an item that stays highlighted for 2 seconds (tapped, held, or under the mouse) shows its name right above it, so you don't have to… |
| `src/ui/backnav.js` | Going back, the same way everywhere: - a "Back" button stays next to Close while a page inside a tab is open (truck, tech, client, label, product,… |
| `src/ui/toolpics.js` | Pictures of the real models for the bag, the stores, the dealers and the Fleet page |

## Multiplayer, accounts and cloud saves

| File | What it does |
|---|---|
| `src/net/mp.js` | Multiplayer: up to 4 players in one town |
| `src/net/mp_messages.js` | Messages between phones |
| `src/net/mp_coop.js` | Co-op: the host runs guests' actions; versus scores |
| `src/net/mp_players.js` | The other players in the world |
| `src/net/mp_screens.js` | Multiplayer screens |
| `src/net/mp_cloud.js` | Your account and cloud saves |
| `src/net/cloudsync.js` | ☁️ Cloud sync for solo companies |

## Start

| File | What it does |
|---|---|
| `src/main.js` | Boot + main loop |
