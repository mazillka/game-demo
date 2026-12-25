# Киця Веселка (Rainbow Kitty)

A free browser game for children, in Ukrainian and English. A unicorn cat shoots rainbows at angry gnomes, frees eleven friends turned to stone, and makes the witch kind.

**Play:** https://mazillka.github.io/game-demo/ (it can be installed on a phone and works offline)

## Files

- `index.html`: the page. `style.css`: how it looks. `cat-front.webp`, `cat-back.webp`: the kitty.
- `js/`: the game, with no libraries. The files share their names and load in the order listed in `index.html`. Difficulty numbers are in `js/settings.js`, under `НАЛАШТУВАННЯ`.
- `games/`: the page where a player picks a game. `zoryk/`: Zoryk the Digger. `garage/`: Nutty's Garage.
- `shared/`: what the games have in common. `learn.js` (letters, numbers, colours, difficulty) serves all three; the rest serves the two new ones.
- `inline.py`: joins everything into one page. GitHub runs it before publishing, so a phone never mixes files of two versions. You do not need it to run the game.
- `sw.js`: offline support. `manifest.webmanifest`: install settings.
- `tests/`: plays every level and checks saves, heroes, outfits, stickers, the house, two-player, endless and learning modes, the progress code, the certificate, English, both new games and the page with all games. `speed.js` measures how heavy each screen is; run it in the page.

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
