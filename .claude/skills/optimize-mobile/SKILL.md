---
name: optimize-mobile
description: Measure and improve how the games run on phones - speed, battery, touch, screen sizes, loading and offline. Use when asked to optimize for mobile, when a game feels slow or hot on a phone, or after adding a new game, screen or heavy drawing.
---

# Optimize the games for phones

Measure, change one thing, measure again. Undo a change that does not show up in the numbers.

## 1. Measure speed

Start the `game` server from `.claude/launch.json` (port 8123). With the chrome-devtools tools emulate `412x915x3,mobile,touch` and `cpuThrottlingRate: 6`, open each page, then **reload with `ignoreCache`** (plain navigation can run old files). Run the function in `tests/speed.js` on `/kitty.html` (hidden game), `/zoryk/` and `/garage/`; about 15 seconds each. Do not run the tests at the same time.

- `js`: drawing and logic per frame, in ms. Compare this number; differences under 1 ms are noise.
- `fps` and `slow`: what reached the screen.

Results on 25 December 2026, 6x slower processor, `js` in ms:

| Page | Screens |
|---|---|
| Kitty | title 3, level 1: 5, level 12: 8 |
| Zoryk | title 7 to 8, digging 8, lesson 5 |
| Garage | title 5, building 5, driving 8, lesson 4 |
| Small games | mostly 1 to 4; heaviest is Noah’s Ark, 5 |

Investigate a screen above 10 ms or below 50 fps.

## 2. What has worked

- **Draw once, copy later.** Anything that changes rarely goes to its own canvas: `back` and `digMap()` in `zoryk/game.js`, sprites in Kitty. Rebuild it only when its contents or the screen size change.
- **`still(key, x, y, w, h, f)`** in `shared/levels.js` does this for a picture that does not move: the title fan, a page of the Bible stories (18 ms became under 1).
- **Cache outlines.** `shape(d)` in `shared/learn.js` parses each outline text once. Do not build outline texts from the clock: move a fixed outline with `at()` instead.
- **No page measuring while drawing.** Read `getComputedStyle` and element sizes in `resize()`.
- **Limit pixels.** The canvas uses at most 2 pixels per point (`DPR`), and `{ alpha: false }`.
- **Rest when hidden.** The loop draws nothing while `document.hidden`.
- Avoid `shadowBlur`, `filter` and new gradients on every frame.

Outline caching did not help Kitty: her pictures are already drawn ahead.

## 3. Check touch and screens

Follow `check-game`. Also:

- Anything a child taps is at least 44 px. Dragged parts are caught with a margin, because a finger covers them.
- No text or button under the notch or the home bar: use `--st`, `--sb`, `--sl`, `--sr`.
- Lost touches are normal: handle `pointercancel` like `pointerup`.
- Page zoom, scrolling and the long-press menu stay off inside the games. The page with all games must scroll.
- `prefers-reduced-motion` (`calm`) stops swinging and flashing.

## 4. Check loading

- `python inline.py <page> | wc -c`: Kitty is about 336 KB, the others under 70 KB each. Explain any jump.
- Pictures are `.webp` or `.svg`. No libraries, no outside addresses.
- A new page goes into `PAGES` in `sw.js`, `tests/run.sh` and `.github/workflows/test.yml`, or it will not work offline.

## 5. Finish

Run `check-game`, then update the table above. Tell the user this was a simulated phone: heat, battery and real touch need a real one.
