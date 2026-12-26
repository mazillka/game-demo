---
name: check-game
description: Test the game after any change to its code, texts or styles. Runs the automatic tests, checks every window on four screen sizes, and explains the traps. Use before publishing or when asked whether the game works.
---

# Check the game

## 1. Automatic tests

```
bash tests/run.sh
```

It joins the page with `inline.py` and plays the whole game in headless Chrome, one and a half minutes, up to five on a busy computer. Success is `RESULT: ALL PASSED`.

- Run one copy at a time. Two at once time out with empty output.
- No `RESULT` line means a test hung. The clock in the tests is virtual, so never wait for disk or IndexedDB with a bare promise: use the `later(() => condition)` helper.
- New behaviour needs a check in `tests/test.html`. A save with `'veselka-v': '2'` is a returning player who sees the whole menu; `open()` with no save is a new player who sees only "Грати".

Two more checks, also run on GitHub before publishing:

```
npx -y -p typescript@5.9.3 node tests/types.mjs
node tests/iphone.mjs
```

The first finds unknown names, wrong numbers of arguments and names declared twice, without running the game. A false alarm is cured with a short `/** @type {any} */`, not by loosening the check. The second is in the `check-iphone` skill.

## 2. Screens

Needed when texts, styles or windows change. Start the `game` server from `.claude/launch.json` (port 8123). In a browser with touch emulation, load the page fresh at each size and run the function in `tests/layout.js`:

| Size | Why |
|---|---|
| 360×745 | usual phone |
| 320×568, Ukrainian and English | smallest phone, longest words |
| 780×340 | phone held sideways |
| 980×2030 | "desktop site" mode |

For `/`, `/zoryk/` and `/garage/` run `tests/layout-games.js` instead. On `/` it also opens the parents' windows. The Kitty game is hidden at `/kitty.html`; `tests/layout.js` is for it.

`problems` must be empty. Set `veselka-v` to `2` in localStorage first, so every window opens. Then look at a screenshot of each window you changed.

- A tab in the background runs slowly. Move the game by hand with `game.step(.05)` before a screenshot.
- Changing touch emulation reloads the page.

## Rules for the code

- Files in `js/` share one set of names and run in the order listed in `kitty.html`. Do not reuse a name, and do not call `top`, `window` or `location` your own variables.
- Every text needs both languages: `tr('українською', 'in English')`.
- Players' saves must survive. Never rename a `veselka-…` key, and never change the order or width of the fields in `js/progress-code.js`: old codes would stop working.
- Reading aloud is on by default (off only in the hidden Kitty game), and every sentence needs a recording in both languages.
