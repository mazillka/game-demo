---
name: check-iphone
description: Check the games in WebKit, the engine of Safari on iPhone and iPad, and explain the traps of iOS. Use for anything about iPhone, iPad, iOS or Safari: no sound, lost progress, installing, layout, or after changing sound and page templates.
---

# Check on iPhone

```
npm i --no-save playwright@1.66.1
npx playwright install webkit
node tests/iphone.mjs
```

Every page opens on iPhone 15, iPhone SE and iPad Mini and is started with a touch. Add a part of an address to check one: `node tests/iphone.mjs bible`. To keep Playwright elsewhere, set `PLAYWRIGHT_DIR`.

## Traps

- **Sound** starts only inside a touch (`touchend` or `click`, not `pointerdown`), and only for the player that was started then. So all speech goes through one player, `playerOf()` in `shared/common.js`. Never write `new Audio()` in a game.
- After a call or a locked screen the notes are `interrupted`: `unlock()` wakes them at the next touch.
- Safari may erase saves after 7 days without a visit unless the games are on the home screen. The settings say so.
- There is no install window and no full screen on iPhone: only Share, then Add to Home Screen.
- Every browser on iPhone is Safari inside.
- Older iPhones: check caniuse for anything newer than Safari 16.

WebKit on a computer has no silent switch, notch or real voice. Say so, and ask the owner to try a real phone.
