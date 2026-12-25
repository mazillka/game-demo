---
name: hide-or-show-game
description: Hide a game from players or bring a hidden one back without losing anyone's progress. Use when asked to hide, remove, return or reveal a game, including the hidden Kitty game.
---

# Hide or show a game

Hiding is not deleting: files and saves stay. Delete only if the user says so.

## Hide

1. Remove its card from `index.html` and its entry from `games/games.js`.
2. Remove its name from descriptions, `manifest.webmanifest`, `README.md`, and the app icon if it shows the game.
3. In `sw.js` take it out of `PAGES`, but keep its address in the page search in `fetch`, as with `kitty.html`.
4. Add `<meta name="robots" content="noindex">` to its page.
5. Settings that exist only in that game must stay reachable elsewhere.
6. Keep its tests running, and add a check that no other page mentions it.

Tell the user it still opens by direct address, and that a public repository shows its code.

## Show again

Reverse the steps. For the Kitty game: page `kitty.html`, icon `kitty-192.png`, stars in `veselka-stars` (at most 36). Commit `7091774` hid it, so `git show 7091774 -- games/games.js` has the old card text. Remove the "hidden game is not shown" checks from `tests/test.html`, and update `AGENTS.md`.
