# Adding a place

## With the editor

1. In the game, open Menu > **Level editor**.
2. **Places** picks a place to change. A "+" starts a new one next to it.
3. Paint the ground, add trees, rocks, buildings and people, then walk around in it. Work in progress stays in your browser.
4. **Get file** downloads `r_<x>_<y>.js`. Put it in `world/` and upload it.

The editor warns you when a door, person or helipad can't be reached. Missions, crossing lanes and custom items are still written by hand in the file.

## By hand

1. Copy `_template.js` to `r_<x>_<y>.js`. Harrow Green is `r_1_1.js`. One step east is `r_2_1.js`, one step north is `r_1_0.js`. Negative numbers work.
2. Change the key inside the file to the same numbers.
3. Upload it.

Either way, the deploy workflow finds the file and adds it to the index. To check it on your own PC first, run `node tools/build-index.mjs` and open `index.html`.

The game loads the 9 places around the player and drops the far ones, so the world can grow without slowing anyone down. Give a place a helipad and players can reach it even if no road does.

## Why files are named by position and stamped by time

The player needs "what is next to me", which is a position question. The unix time answers a different one: "is my copy old?" So the file name is the position, and the index stores the unix second each file last changed. The game asks for `r_2_1.js?v=1798600000`. Change a level and only that level downloads again.

## Letters in `rows` (48 rows of 48)

| Ground | | Trees | | Rocks | | Other | |
|---|---|---|---|---|---|---|---|
| `.` | grass | `T` | elm | `1` | copper | `b` | berry bush |
| `;` | meadow | `P` | pine | `2` | tin | `u` | mushrooms |
| `,` | lawn to mow | `O` | oak | `3` | iron | `y` | flowers |
| `:` | dirt path | `W` | willow | `4` | coal | `h` | shells |
| `#` | road | `M` | maple | `5` | silver | `$` | red X, dig here |
| `+` | paving | `C` | cherry | `6` | gold | `%` | fishing spot (in water) |
| `s` | sand | `A` | palm | `7` | cobalt | `F` | fence |
| `r` | bare rock | `B` | bluegum | `8` | titanium | `H` | hedge |
| `f` | farm soil | `D` | goldleaf | `9` | tungsten | `K` | cactus |
| `w` | snow | | | `0` | starmetal | `^` | crag, blocks the way |
| `m` | marsh | | | `G` | gems | `i` | lamp |
| `z` | ash | | | `S` | stone | `L` | river with logs (needs `lanes`) |
| `d` | red clay | | | `a` | rock salt | `v` | lava (needs `lanes`) |
| `p` | planks | | | `j` | jade | | |
| `g` | moss | | | `o` | obsidian | | |
| `~` | water | | | `n` | sunstone | | |
| `=` | bridge | | | `x` | meteorite | | |

## Music

`music: "pine"` sets the tune and the background sounds. Choose from `green farm pine meadow snow peaks marsh bay desert cross rail rapids gantry city harbor summit wind sunny falls downs aurora ember lantern jungle fair deep hollow west`. Leave it out for `green`.

## How busy the place is

`crowd: 3` is how many computer players a place usually has, from 0 to 12. A quiet meadow is 1 and the city is 9. The number drifts up and down through the day, falls at night, and rises when a rocket is on the rail or a festival is ending. Leave it out for 3.

## Things that belong to the whole place

| Field | What it does |
|---|---|
| `fish` | what bites: `river sea marsh ice falls`, or `gold` for a creek you pan (add `pan: 1`) |
| `bugs: ["Ladybird", "Paper wasp"]` | which bugs live here. The names are in the `BUGS` list in `index.html` |
| `chat: ["again again again"]` | things the computer players say here |
| `dusk: 1` | always evening. `dusk: 2` is always night, `dusk: 3` is always early morning |
| `aurora: 1` | northern lights |
| `creek: 1` | the water here does not reach the sea, so rockets land on the ground |
| `falls: 1` | the salmon jump every five minutes |
| `ember: 1` | it rains embers every six minutes |
| `fest: [22, 28]` | the top left tile of the ribbon stand, five tiles wide and three deep. Weekly events set up here and set off fireworks |
| `pasture: { x, y, w, h, fold: [x, y, w, h], gate: [x, y] }` | a flock lives inside; put fences round it |

## Things

`x` and `y` count from the top left of the place, starting at 0.

| `t` | Extra fields |
|---|---|
| `house` | `w`, `h`, `roof`, `wall`, `shop` (leave out for a home). The door is bottom centre. |
| `npc` | `id`, `n` name, `look`, `say`, `opts`, `missions`, `shop`, and `fr` for friendship (below) |
| `heli`, `strip` | keep about 6 by 6 tiles clear |
| `plot` | `id`, `name`, `price`, `about`, area `ax ay aw ah`, house `hx hy`, coop `cx cy` |
| `sign`, `statue` | `text`; a sign with `open: "cross"` shows the crossing scoreboard |
| `prop` | `m` model, size `w` `h`, turn `a`, `col`. Models: `x_steam x_diesel x_bullet x_coach x_box x_hop x_tank x_cab x_cart x_snowmo wtower igloo penguin tent b_canoe x_snowman x_flagp x_usflag x_windmill x_balloon x_dish2 x_mast x_volcano x_bigfall x_bigshroom x_totem x_ferris x_carousel x_tent x_pop x_radar x_scale x_turbine x_gtrunk x_treehouse x_mesa x_wagon x_pylon`. `walk: 1` makes a penguin waddle |
| `spot` | something to do: `id` is `sled mill fold scope forge moth stones hop gopher bottle strike prize chair giant dino pan factory scare air cafe`, with size `w` `h`. `giant` also takes `k`: `pine`, `oak` or `first`. `stones` needs five `prop`s with `m: "x_sstone"` and `i` 0 to 4 around it, as in `r_1_3.js` |
| `smelter`, `anvil`, `stove`, `bench`, `board`, `chest`, `well` | none |

## Crossings

A place becomes a crossing with two fields:

`cross: { id: "rapids", name: "Foamback rapids", s: 21, n: 8, mul: 3, par: 6, prize: "river_pearl", tip: "..." }`

`s` is the first safe row on the south bank and `n` the last safe row on the north bank. `mul` scales the pay, `par` is the time in seconds that earns the quick bonus, and `prize` is given for every ten in a row.

`lanes: [{ y: 20, k: "log", d: 1, v: 2, gap: 6, len: 3.6, x0: 3, x1: 39 }]`

Each lane is one row. `d` is 1 for east and -1 for west, `v` is speed in tiles a second, `gap` is the distance from one to the next, `len` is how long each one is. Leave rows out to make safe islands. Use `L` tiles under anything that floats.

| `k` | What it does |
|---|---|
| `car`, `cart`, `sled` | knocks you back |
| `train` | the same, with warning lamps; add `eng: "steam"`, `"diesel"`, `"freight"` or `"bullet"` |
| `log`, `raft` | carries you |
| `stone` | never moves; use `v: 0` |
| `barrel`, `whale` | carries you, then dives; `sink` is seconds between dives |
| `floe` | cracks if you stand on it for two seconds |
| `slab` | carries you over lava, and sinks if you stay |
| `basalt` | never moves; use `v: 0` |
| `ball` | a lava ball; knocks you back |

Leave a way round for players who do not want to cross.

## A city

`city: 1` flattens the ground, turns on traffic and lets the other players window-shop. `folk: 16` is how many people walk about. `hub: 1` halves every fare from the place.

`streets: [{ d: "h", at: 19, a: 0, b: 47 }]` lays a street two tiles wide: `d` is `"h"` or `"v"`, `at` the first of its two rows or columns, `a` and `b` its ends. Paint the same tiles with `#`. Lights, crossings and right-hand traffic follow by themselves. Streets that meet at a place's edge join up; end the others at another street so cars can turn.

| `t` | Extra fields |
|---|---|
| `house` with `fl` | a tall building: `fl` floors, `st` style (`brick glass deco hall ware term hangar`), `col`, and `shop` or `open` (`auction ship parcel hall hangar`) with a name `n` |
| `stall` | two tiles wide; `id` is `relics gems seeds hats food metal flowers fish crops goods` |
| `ship`, `crane`, `jets` | `ship` takes `w` 16, `h` 4 on water; `jets` needs the runway of `r_5_1.js` |

More `prop` models for cities: `fount bench3 lighth ctower wsock x_cont x_bags crate car b_sail b_speed b_skiff`. `n: 3` stacks containers.

## Mines

`{ t: "shaft", id: "copperhook", x, y }` puts a way into a mine, three tiles wide and two deep, with the tile below its middle left clear. The ids are `copperhook frostcap sunscald stonejaw`. The floors are dug by the game itself, new ones each day, so there is nothing to draw. What each mine holds, how deep it goes and its colors are one row in the `MINES` list in `index.html`.

## Rockets

`{ t: "rail", x, y }` is the launch rail and `{ t: "dish", x, y }` the tracking dish, each two tiles square. Put them near a house with `open: "rockets"`, which is the rocket shed. The game uses one launch rail in the whole world, so leave these out of your own places.

Any place can be somewhere to land: `drops: [["the south pasture", 17, 42], ["the west bay", 13, 36, "sea"]]`. Each is a name, a tile, and `"sea"` if it is open water a boat can reach. Names read after "Land it at", so start them with "the" or a person's name.

## Docks, ramps and boat races

`{ t: "dock", n: "Pelican Bay dock", x, y, wx, wy }` puts a dock on the bank at `x`, `y`, reaching out to the water tile `wx`, `wy` next to it. Every dock sells boats, rents a rowboat and lists the races.

A `plot` can have its own ramp: `ramp: { x, y, w: 3, h: 2, wx, wy }`, three tiles wide, with the water just south of it. See Heron Landing in `r_1_2.js`.

A race is an entry in `courses` in the level where it starts: `line` is the route in world tiles (place x 48 plus the tile), `items` holds boosts `["b", x, y, angle]` and driftwood `["l", x, y]`, `lv` is the Boating level it needs and `mul` scales the prize. Keep the line at least two tiles from the bank.

## Homes for the AI players

`{ t: "lot", who: "MossyOak77", x, y, ax, ay, aw, ah, hx, hy, gx, gy, gw, gh, sx, sy }`

`x`, `y` is the mailbox. `a` is the whole lot, `h` the top left of the 4 by 3 house, `g` the garden (use `f` tiles), and `s` a corner that shows what they like. The house and garden grow as that player levels up. `who` is the player's name as it reads in the game. See `r_4_1.js` for fourteen of them.

## Lawn customers

Any patch of lawn (`,` tiles) can belong to someone. List them next to `things`:

`clients: [{ id: "finch", n: "Postmaster Finch", x: 17, y: 38, need: 0, say: "Letters are straight." }]`

`x`, `y` is any tile of their lawn, and the lawn is every `,` tile joined to it. `need` is how many lawns a player must have finished first. Use an npc's `id` and that person also offers the job when you talk to them.

Shops: `general tools tools2 seeds hatchery garage fish gems timber hats diner museum dept furn bank`

## Friendship

Every person has ten hearts, 100 points each. Give someone `fr` and they have favorites, a birthday and more to say:

```
fr: { bd: "03-14", loves: ["honey_cake", "daisy"], likes: ["Food", "Flowers"], hates: ["Ores"],
      day: ["Seven lines, one for each day."], rain: "What they say in the rain.",
      heart: ["What they say at 2 hearts", "4", "6", "8", "10"],
      letter: "What they write to you at 4 hearts.", gift: { honey_cake: 3 } }
```

`loves` is item ids, `likes` and `hates` are kinds of item. `gift` comes with the letter. A birthday present is worth four times as much. Leave `fr` out and the person can still be given presents, with no favorites of their own.

## Weekly events

There are 18, in the `WEEKS` list in `index.html`, one a week from Monday to Sunday by the date. They run in every place at once, so a new place needs nothing extra. The six things to find each day land on open ground that a player can walk to.

## Missions

| Field | What it does |
|---|---|
| `id`, `name`, `giver` | the giver is an npc's `id`, and that npc lists the mission in `missions` |
| `time` | how long it takes, as the player reads it |
| `h` | the same in hours, as a number. The Missions page sorts by it |
| `hearts` | how many hearts the giver must have first |
| `after` | a mission that must be finished first |
| `lv: { mining: 35 }` | levels it needs, shown before the player says yes |
| `intro`, `steps`, `reward` | the story, the steps below, and `{ coins, xp, items, up }` |
| `start: { bug_net: 1 }` | hands something over when it begins |
| `mon` | a landmark that goes up one piece at a time as the steps are done |

A landmark also needs a `prop` in the same place: `{ t: "prop", m: "mon_clock", x, y, w: 4, h: 4, mon: "townclock" }`, where `mon` is the mission's `id`. Models: `mon_clock mon_lighthouse mon_oasis mon_dish mon_loco mon_crystal mon_radio mon_mill mon_glass mon_hen mon_frog mon_marlin mon_dragon mon_fountain`. A small copy goes home with the player.

A player can have five missions on the go and set any of them aside without losing progress.

## Mission steps

Each step is `{ do, what, n, say }`. `say` is what the player reads. `at: "2,1,14,17"` points the arrow at a tile in a place.

| `do` | `what` |
|---|---|
| `gain`, `make`, `sell`, `buy` | an item id, a list of ids, or `"@Crops"` for a whole kind. `gain` also takes `"@new"`, anything you have never had |
| `mine`, `chop`, `fish`, `forage`, `harvest`, `plant`, `egg` | same. `mine` also takes `"gem"` for any gem rock |
| `cross`, `streak` | crossing id: `highway rail rapids floes lava`, or leave out. `streak` is how many in a row |
| `haggle`, `auction`, `consign`, `order`, `parcel` | leave out; `order` is a full ship, `consign` a lot you sold |
| `load` | item id, or leave out |
| `mow`, `dig`, `fly`, `earn`, `tend` (water a neighbor's garden), `visit_home` | leave out |
| `honey`, `milk` | item id, or leave out |
| `depth` | mine id, or leave out for any mine; `n` is the floor to reach |
| `heart`, `vein`, `crate`, `cartload`, `cartrun` | mine id, or leave out; `cartload` counts pieces of ore sent up, `cartrun` finished runaway rides |
| `stack`, `liftoff`, `balloon` | leave out: a rocket built, one launched, a weather balloon sent up |
| `recover`, `onspot`, `cleandata` | payload id: `mail duck cloud seeds dust dough aurora net eye crystal flame kite comet`, or leave out. `onspot` is inside the ring, `cleandata` is 80% of the data or better |
| `catch` | a satellite caught in the space net; leave out |
| `sled`, `medal` | sled run: `nursery_slope the_long_white skyhook_drop`, or leave out. `medal` is a gold time |
| `defend`, `shoo` | `defend` is a cleared level of Defend the Crops, any or one such as `l30`; `shoo` is a thief sent home: `rabbit raccoon crow mole goat`, or leave out |
| `airrace`, `airgold`, `ring` | `airrace` is a medal in an air race, any or one such as `a3`; `airgold` is a gold one; `ring` counts rings flown through, leave out |
| `breakfast`, `dish`, `rush` | `breakfast` is a person served at the breakfast place; `dish` is a dish served: `egg toast coffee bacon cake juice tom hash waffle omel`; `rush` is a breakfast rush survived |
| `herd`, `sheep` | leave out; `herd` is a finished trial, `sheep` counts sheep |
| `chart`, `bug`, `bigfish` | item id, or leave out |
| `stones` | leave out; `n` is how many notes in a row |
| `midway`, `ticket` | game id `gopher bottle strike`, or leave out; `ticket` counts tickets won |
| `giant` | `pine oak first`, or leave out |
| `pan`, `leap`, `bones` | leave out; `leap` is a fish caught while the salmon jump, `bones` how many of the ten you have found |
| `explore` | leave out; `n` is how many places you have set foot in |
| `embark`, `sail`, `salvage` | leave out; `sail` counts tiles |
| `regatta`, `win` | race id: `river up bay dash` |
| `hatch` | breed number, or leave out for any chick |
| `bring` | item id; the giver takes them |
| `talk` | npc id |
| `visit` | place key such as `"1,2"` |
| `enter`, `guest`, `sleep` (at home) | leave out |
| `furnish` | a piece you put in a home: item id, `"@Furniture"`, `"@Trophies"`, or leave out |
| `trophy` | trophy id such as `"coin_trophy"`, or leave out |
| `cozy` | leave out; `n` is the stars one home must reach, 1 to 5 |
| `own`, `build`, `hen`, `ride`, `upgrade` | leave out, or `"house"`, `"coop"`, `"pen"`, `"hive"`, `"glass"`, `"pond"`, `"hpad"` for `build` |
| `upgraded` | leave out; `n` is how many tractor upgrades you own, counting the ones you had before |
| `level` | skill id: `mining smithing wood craft fishing cooking farming lawn eggs forage agility boat trade rocket` |

Item ids are the item name in lower case with underscores: `iron_ore`, `steel_gear`, `strawberry_jam`.

A place can add its own items: `items: [["moon_rock", "Moon rock", 500, "Ores", ["ore", "#cfd9e6", "#ffffff"]]]`.
