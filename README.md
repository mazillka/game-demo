# Ігри для дітей (Games for children)

Безкоштовні ігри українською (є й англійська): «Зорик-копач», «Гараж Гайки», «Лазня Бульки», «Жаб’ячий хор», «Зоряний світлячок», «Дивопарасолька», «Лісовий маляр», «Що за чим?». Без реклами, програти не можна.

Free browser games in Ukrainian and English: digging, building cars, washing animals, singing, joining stars, flying with an umbrella, painting, putting pictures in order, hide-and-seek, looking after a chick, finding flowers, launching a rocket and making a garland. No ads, and you cannot lose.

**Play:** https://mazillka.github.io/game-demo/ (it can be installed on a phone and works offline)

## Files

- `index.html`: the page where a player picks a game, with `games/`. `zoryk/`: Zoryk the Digger. `garage/`: Nutty's Garage. `wash/`, `choir/`, `stars/`, `umbrella/`, `paint/`, `order/`, `hide/`, `nanny/`, `flower/`, `rocket/`, `garland/`: eleven small games built on `shared/levels.js`.
- `kitty.html`, `style.css`, `js/`: an older game, hidden for now: nothing links to it. Its files share their names and load in the order listed in `kitty.html`. Difficulty numbers are in `js/settings.js`, under `НАЛАШТУВАННЯ`.
- `shared/`: what the pages have in common: `common.js` (saving, language, sound, play time), `learn.js` (letters, numbers, colours, difficulty), `parents.js` (settings for parents), `base.js` (drawing, windows, title), `lesson.js` (learning modes), `levels.js` (level flow of the six small games).
- `AGENTS.md`, `CLAUDE.md`, `.claude/skills/`: instructions for AI agents.
- `inline.py`: joins everything into one page. GitHub runs it before publishing, so a phone never mixes files of two versions. You do not need it to run the game.
- `sw.js`: offline support. `manifest.webmanifest`: install settings.
- `tests/`: plays every level and checks saves, heroes, outfits, stickers, the house, two-player, endless and learning modes, the progress code, the certificate, English, all the other games and the main page. `speed.js` measures how heavy each screen is; run it in the page.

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

Saved progress stores level numbers. If you add, remove or reorder levels, convert old saves too: see `veselka-v` in `js/`.
