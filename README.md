# Pick & Plow

A bright 3D top-down adventure you play in a browser on a phone, tablet or PC. Mine, chop, fish, farm, mow, raise hens, buy land and fly between towns, with computer players working beside you.

**[Play it now at pickandplow.com](https://pickandplow.com/)**

![Harrow Green](screenshot.png)

![Lantern Week in Harrow Green, beside the finished town clock](festival.png)

![Whirligig Pier](pier.png)

![Gullhaven Market](city.png)

![Inside a furnished manor](home.png)

![The heart of the Sunscald Dig](mine.png)

![The space net opens around an old satellite](rocket.png)

## What there is to do

**Gather and make**
- 17 kinds of rock, 9 kinds of tree, 30 fish, 39 crops, 10 fruit trees and 22 bugs.
- Pickaxe, axe, fishing rod, hoe, watering can and sickle each have six levels. The best pickaxe costs 20 million coins, or a lot of starmetal.
- Four mines to climb down, 65 floors in all, dug fresh every day. One of the ore carts has no brakes.
- 971 items, and each one has a shape of its own.

**Make a home**
- Buy land and fill it: a house, a coop, goats, beehives, a greenhouse, a duck pond, an orchard.
- Walk inside and furnish it: 118 pieces, wallpaper, floors, a cat or a dog, and 58 trophies to win and put on show.

**Meet people**
- 42 people with ten hearts each, a birthday, favorite presents and something new to say every day.
- 190 missions, from five minutes to more than a day of play. Fourteen of them raise a landmark that stays standing.
- A new festival every Monday, 18 in all.
- Fourteen computer players who race you, trade with you, join your crew and have homes of their own on Neighbor Key. They live all over the world, so some towns are busy, some meadows are quiet, and nobody rushes in when you arrive.

**Get around**
- 30 places, each with something you can only do there: sled runs, sheep trials, a telescope, a pier with a prize booth, giant trees, stones that sing.
- Five crossings, from a highway to a lava field. Six boats and four boat races. Your own helicopter and plane.
- Rocket Hop, a cabinet game: tap to fire, fly through the gaps from the launch yard up into space, and beat the other players' scores.
- Gullhaven, a city with market stalls to haggle at, live auctions, ships to fill and parcels to deliver.
- A rocket program: read the wind, launch, track it, then go out and recover the payload.

**Level up**
- 14 skills and 56 perks. Everything is unlocked by level 99, about 40 hours of steady play in each skill.
- After 99 the number keeps climbing, to 200, and every level takes longer than the last.

## How it works

- The game is one file, `index.html`. The world streams in from small files in `world/`.
- Real 3D drawn with WebGL 2. No server, no accounts, no libraries. Even the music is made in code.
- Three save slots in your browser. You can also carry a save as a file or a code.
- Installs from the browser and plays offline in every place you have visited.
- One-hand mode on a phone: every button gathers under your right or left thumb, and a big one uses whatever is near you.
- Three text sizes, and name tags you can turn on for rocks, trees and plants. Nothing you collect is told apart by color alone.
- A level editor in the menu: paint a place, walk around in it, and download it as a file for `world/`.

## Controls

| | Touch | Mouse and keyboard |
|---|---|---|
| Walk or use | Tap | Click, WASD or arrows, `E` |
| Steer | Drag | Drag |
| More choices | Press and hold | Right-click |
| Zoom | Pinch | Wheel |
| Turn the camera | Twist two fingers | Drag the right button, or `Q` and `R` |
| Mower, tractor or boat | Round button | `T` |
| Runaway cart | Swipe, or tap the left or right side | Left and right arrows |
| Sled run | Swipe, or tap the left or right side | Left and right arrows |
| Fighting a big fish | Hold to reel, let go when it runs | Hold the mouse or `Space` |
| Herding sheep | Walk behind them, Bark button | `Space` to bark |
| Singing stones | Tap the stones | Click, or `1` to `5` |
| Aiming a rocket | Drag on the map | Drag on the map |
| Tracking a rocket | Drag anywhere | Drag, or arrows |
| Space net | Fire button | `Space` |
| One hand (Settings) | Big button uses what is near, Next picks another, drag on View to zoom and turn | |
| Decorating: turn, color, place, store | Buttons, or tap the piece to turn it | `R`, `C`, `Enter`, `Delete`, arrows to move |
| Panels | Bottom bar | `B` bag, `K` skills, `J` missions, `M` map, `P` people, `V` this week, `Enter` chat, `F` full screen |

## Privacy

No account, no ads, no tracking. Saves, names and what you type to the computer players stay on your device, and the page loads nothing from anywhere else. The site is hosted by GitHub, which sees a visit the way any web host does.

## Something wrong?

In the game, open Menu > Help > **Report a problem**. It fills in the details and opens an [issue](https://github.com/KyBamboo/PickAndPlow/issues) for you to finish.

## Put it online

1. Upload everything here to a repository, including the `.github` folder.
2. Settings > Pages > Source > **GitHub Actions**.
3. Each upload now indexes the level files and publishes the site. `CNAME` holds the domain; change or delete it in your own copy.

To try it on your own PC, open `index.html`. It needs a browser with WebGL 2, which every current one has. On a slow device the game lowers its resolution and shadows by itself.

## Add to the world

Menu > **Level editor**, or write the file by hand. See [world/HOWTO.md](world/HOWTO.md).

## More

- **[kybamboo.github.io](https://kybamboo.github.io/)**: more games and programs
- **[TarazedCad.com](https://TarazedCad.com/)**: free and easy CAD in your browser
- **[Buy me a coffee](https://buymeacoffee.com/kybamboo)** if you had fun

## License

[MIT](LICENSE). Copyright (c) 2026 Kyle Tucker.

The fonts in `fonts/` are Lilita One and Nunito, under the SIL Open Font License. Their licenses sit next to them.
