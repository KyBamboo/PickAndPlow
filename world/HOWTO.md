# Adding a place

## With the editor

1. In the game, open Menu > **Open the level editor**.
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
| `~` | water | | | `S` | stone | `L` | river with logs (needs `lanes`) |
| `=` | bridge | | | `a` | rock salt | | |
| | | | | `j` | jade | | |
| | | | | `o` | obsidian | | |
| | | | | `n` | sunstone | | |
| | | | | `x` | meteorite | | |

## Music

`music: "pine"` sets the tune and the background sounds. Choose from `green farm pine meadow snow peaks marsh bay desert cross gantry`. Leave it out for `green`.

## Things

`x` and `y` count from the top left of the place, starting at 0.

| `t` | Extra fields |
|---|---|
| `house` | `w`, `h`, `roof`, `wall`, `shop` (leave out for a home). The door is bottom centre. |
| `npc` | `id`, `n` name, `look`, `say`, `opts`, `missions`, `shop` |
| `heli`, `strip` | keep about 6 by 6 tiles clear |
| `plot` | `id`, `name`, `price`, `about`, area `ax ay aw ah`, house `hx hy`, coop `cx cy` |
| `sign`, `statue` | `text` |
| `smelter`, `anvil`, `stove`, `bench`, `board`, `chest`, `well` | none |

Shops: `general tools tools2 seeds hatchery garage fish gems timber hats diner museum bank`

## Mission steps

Each step is `{ do, what, n, say }`. `say` is what the player reads. `at: "2,1,14,17"` points the arrow at a tile in a place.

| `do` | `what` |
|---|---|
| `gain`, `make`, `sell`, `buy` | an item id, a list of ids, or `"@Crops"` for a whole kind |
| `mine`, `chop`, `fish`, `forage`, `harvest`, `plant`, `egg` | same |
| `mow`, `dig`, `cross`, `fly`, `earn` | leave out |
| `bring` | item id; the giver takes them |
| `talk` | npc id |
| `visit` | place key such as `"1,2"` |
| `own`, `build`, `hen`, `ride`, `upgrade` | leave out, or `"house"` / `"coop"` for `build` |
| `level` | skill id: `mining smithing wood craft fishing cooking farming lawn eggs forage agility` |

Item ids are the item name in lower case with underscores: `iron_ore`, `steel_gear`, `strawberry_jam`.

A place can add its own items: `items: [["moon_rock", "Moon rock", 500, "Ores", ["ore", "#cfd9e6", "#ffffff"]]]`.
