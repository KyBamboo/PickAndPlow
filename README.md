# Pick & Plow

A bright 3D top-down adventure you play in a browser on a phone, tablet or PC. Mine, chop, fish, farm, mow, raise hens, buy land and fly between towns, with computer players working beside you.

**[Play it now at pickandplow.com](https://pickandplow.com/)**

![Harrow Green](screenshot.png)

- The game is one file, `index.html`. The world streams in from small files in `world/`.
- Real 3D, drawn with WebGL 2: hills, rivers, shadows, and a sun that sets and comes back. No server, no accounts, no libraries.
- 17 kinds of rock, 9 trees, 16 fish and 36 crops. Pickaxe, axe, fishing rod, hoe, watering can and sickle each have six levels, and the best pickaxe costs 5 million coins.
- Three save slots in your browser. You can also carry a save as a file or a code.
- Music and nature sounds for each kind of country, made in code, so there are no sound files to download.
- A level editor in the menu: paint a place, walk around in it, and download it as a file for `world/`.
- Installs from the browser and plays offline in every place you have visited.

## Controls

| | Touch | Mouse and keyboard |
|---|---|---|
| Walk or use | Tap | Click, WASD or arrows, `E` |
| Steer | Drag | Drag |
| More choices | Press and hold | Right-click |
| Zoom | Pinch | Wheel |
| Turn the camera | Twist two fingers | Drag the right button, or `Q` and `R` |
| Mower or tractor | Round button | `T` |
| Panels | Bottom bar | `B` bag, `K` skills, `J` missions, `M` map, `Enter` chat, `F` full screen |

## Put it online

1. Upload everything here to a repository, including the `.github` folder.
2. Settings > Pages > Source > **GitHub Actions**.
3. Each upload now indexes the level files and publishes the site. `CNAME` holds the domain; change or delete it in your own copy.

To try it on your own PC, open `index.html`. It needs a browser with WebGL 2, which every current one has. On a slow device the game lowers its resolution and shadows by itself.

## Add to the world

Menu > **Open the level editor**, or write the file by hand. See [world/HOWTO.md](world/HOWTO.md).

## More

- **[kybamboo.github.io](https://kybamboo.github.io/)**: more games and programs
- **[TarazedCad.com](https://TarazedCad.com/)**: free and easy CAD in your browser
- **[Buy me a coffee](https://buymeacoffee.com/kybamboo)** if you had fun

## License

[MIT](LICENSE). Copyright (c) 2026 Kyle Tucker.
