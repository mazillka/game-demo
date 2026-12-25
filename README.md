# Киця Веселка (Rainbow Kitty)

A free browser game for children, in Ukrainian and English. A unicorn cat shoots rainbows at angry gnomes, frees eleven friends turned to stone, and makes the witch kind.

**Play:** https://mazillka.github.io/game-demo/ (it can be installed on a phone and works offline)

## Files

- `index.html`: the whole game, with no libraries and no build step. The numbers that set difficulty are at the top of the script, under `НАЛАШТУВАННЯ`.
- `sw.js`: offline support. `manifest.webmanifest`: install settings.
- `tests/`: plays every level and checks saves, heroes, outfits, stickers, the house, two-player, endless and learning modes, the progress code, the certificate, and English.

## Run it

```
python -m http.server 8123
```

Then open http://localhost:8123.

## Test it

```
bash tests/run.sh
```

This needs Chrome and Python. The same tests run on GitHub after every push.

Pushing to `main` updates the site only if every test passes. If one fails, players keep the previous version.

## Changing levels

Saved progress stores level numbers. If you add, remove or reorder levels, convert old saves too: see `veselka-v` in `index.html`.
