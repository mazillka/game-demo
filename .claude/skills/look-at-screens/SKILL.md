---
name: look-at-screens
description: Photograph all games side by side and judge whether they are simple for a child who cannot read. Use after changing a shared template, style or button, for a UI review, or when a screen is called confusing, crowded or ugly.
---

# Look at the screens

```
python -m http.server 8123
node tests/screens.mjs title 360x745
```

`title`, `card` or `play`; sizes 360x745, 320x568, 780x340 and 980x2123; names of games after that to take only some. Pictures land in `screens/`. Playwright: see `check-iphone`.

Shared changes reach every game, so look at all of them, not at one.

## What to look for

- One thing to press is clearly the biggest. Everything else is smaller and further away.
- A button makes sense with its words covered: ▶ play, ∞ endless, house for the start, speaker to hear again.
- Nothing decorative looks touchable, and pictures that can be chosen are big. A decoration that hides or pushes away the choice goes.
- The way out is always in the same corner.
- The next step is outlined; what is done is yellow. Closed levels are only dots.
- Buttons do not cover the hero, and nothing is cut at the edge.
- A list of stories fits the screen without scrolling. Use `LEVELS.shelf` in `shared/base.js`.
- Text only for grown-ups may be small; a child hears the task.

Fix the shared template before a single game.
