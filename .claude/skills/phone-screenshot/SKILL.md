---
name: phone-screenshot
description: Work out what is wrong from a screenshot of a real phone, reproduce it and fix it. Use when the user sends a phone picture, often with only a phone name such as "S24" and no explanation.
---

# From a phone screenshot to a fix

A picture without words means "look at this, it is wrong here". Find the problem yourself.

## 1. Find the page width

The picture is in pixels, the page is in points. Measure something of known size, for example a main-page card (428 points inside the page margins, when there is room), and compute:

`page width = known size / its width in the picture × picture width`

| Width | Meaning |
|---|---|
| 320 to 430 | normal phone |
| about 980 | "Desktop site" is on in the browser: everything is tiny |
| 740 to 930, low height | phone held sideways |

The owner has a Galaxy S24: 360 points wide normally, 980×2123 with "Desktop site".

## 2. Reproduce it

Start the `game` server from `.claude/launch.json`. Emulate that size with touch, reload with `ignoreCache`, and compare your picture with theirs. If they differ, the phone may be showing an older saved version: compare the live page with the source, as in `publish-game`.

## 3. Fix the cause

- Everything tiny: `fitUI()` in `shared/common.js` enlarges page elements and sets `U`; `zoomUI()` does it in the hidden game. A fixed size on the canvas needs `* U`.
- Hidden behind the clock or the bottom bar: use `--st`, `--sb`, `--sl`, `--sr`.
- Something overlaps: extend `tests/layout-games.js` first so it reports the problem, then fix it.

Check the other sizes too, using `check-game`. Tell the user what the phone was doing, for example that "Desktop site" is on and can be switched off in the browser menu.
