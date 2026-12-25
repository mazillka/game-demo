---
name: new-game
description: Create a whole new game beside Zoryk and the garage, from idea to a card on the main page. Use when asked for a new or similar game, or a game based on a story, video or cartoon.
---

# Make a new game

For one more level, car or letter use `add-to-game` instead.

## 1. Idea

- A request like "a game based on this cartoon" means its mood and kind of play. Invent your own hero, name, plot and look, and tell the user so in one sentence.
- One simple action with one finger: drag, tap or draw a path. No timers, no losing.
- 6 to 8 short levels, each a small story: a friend asks, the child helps, the friend is happy.

## 2. Files

Make a folder with `index.html`, `game.js` and `icon.svg`.

**A small game with levels** (the usual case): copy `order/`. `shared/levels.js` does the title, request, joy, thank-you card, saving and play time. `game.js` gives it `REST`, `LEVELS` (`name`, `ask`, `end`, each in Ukrainian and English), `start(i)`, `place()`, `play(dt)`, `scene()`, `portrait(i, done)`, `look()` (what tests can see), calls `win()`, and ends with `keys(...)`, `titled(...)`, `levels('folder')`. Add how a finger plays it to `PLAY` in `six()` in `tests/test.html`.

**Something bigger:** copy the page from `garage/index.html`: it has the canvas, title, card and buttons that the shared scripts expect.

In that case `game.js` must define `home()`, `step(dt)`, `draw()` and `resize()`, and call `run()` last. Take the rest from `shared/base.js`:

- `P(path, fill, line, width)`, `E(x, y, rx, ry, fill)`, `at(x, y, scale, draw)`: paper cut-out drawing.
- `card(...)`, `picker(...)`, `titled(uk, en)`, `burst(...)`: windows, level buttons, name, confetti.
- `asleep()` before a level starts and `tick(dt)` while playing: the daily play time.

Keep the save in one key named after the folder, `{ done: [...] }`, cleaned with `numbers()`.

A learning mode is a `lesson.js` like `garage/lesson.js`, on top of `shared/lesson.js`. Load it before `game.js`.

## 3. Connect it

- a card in one of the three groups in `index.html`, an entry in `games/games.js` and the number of levels in `STAGES` in `shared/common.js` (the sticker album counts by it)
- the `og:` lines in its page and a picture 1200×630 in `shots/og/`
- recorded voices: the tests list the sentences missing from `voice/*.bin`; tell the user if they cannot be recorded
- `PAGES` in `sw.js`
- the lists in `tests/run.sh` and `.github/workflows/test.yml`
- `README.md`, `AGENTS.md`, `CHANGELOG.md`

Take a picture for the README and the install window at 540×1170 if the game is worth showing (`shots/`), and add a row to the table of games in `README.md`.

## 4. Check it

Put a small object on `window` (like `window.garage`) so tests can play. Test every level with real pointer events, a damaged save, keyboard play and English. Then follow `check-game` and `optimize-mobile`. A pause of 5 seconds or more should show the child a hint.
