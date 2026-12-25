---
name: add-to-game
description: Add content to the game without breaking players' saves - an outfit, sticker or present, house item, shot, gnome, animal friend, level, learning game, letter or text. Use whenever new content is requested; it says where each thing lives and which lists are already full.
---

# Add content to the game

## Check the room first

The progress code (`js/progress-code.js`) stores most lists in a fixed number of bits, by position. So add only at the **end** of a list, never reorder or delete, and check the room left:

| What | List | Now / most |
|---|---|---|
| Kitty outfit | `WEAR` in `js/sound.js` | 6 / 8 |
| Daily present | `GIFTS` in `js/album.js` | 12 / 15 |
| Shot | `SHOTS` in `js/sound.js` | 4 / 4, full |
| House item | `ITEMS` in `js/house.js` | 8 / 8, full |
| Gnome | `GNOMES` in `js/album.js` | 7 / 7, full |
| Level and friend | `LV` in `js/settings.js` | 12 / 12, full |
| Learning game | `LESSONS` in `js/learning.js` | 6 / 6, full |

Count the list again: this table can be out of date.

**A full list needs a new code format first.** In `js/progress-code.js` keep `WIDTH` (16 characters) and `WIDE` (20) as they are, add a third layout with its own length, let `readCode` accept all three, and give `merge` defaults for fields missing in old codes. The tests hold a real 16-character code; add a real 20-character one before you change anything. Tell the user this makes the job bigger.

## Where things live

- **Outfit:** a line in `WEAR` (key, stars needed, Ukrainian, English) and its drawing in `dress`.
- **Present:** a line in `GIFTS`: name, English name, fact, English fact, drawing. Facts must be true.
- **Friend:** search `js/` for `frog` and copy every place: level, colours and drawing, scene, fact, power, picnic position, story. The witch must stay the last level: old saves store level numbers, so a level put before her needs a move like the `veselka-v` one in `js/state.js`.
- **Letters, colours, numbers:** `LETTERS`, `HUES`, `TENS` in `js/learning.js`, easiest first. `SIZES` says how many are open on each of the six steps.
- **Text:** always `tr('українською', 'in English')`.
- **Menu tab:** `TABS`, `ICONS` in `js/windows.js`, and `NEED` in `js/state.js`, which says after how many levels a new player sees it.

## Keep it good for a small child

- Say with a picture what the text says; the player may not read.
- Nothing is lost by a mistake in the learning games, and nothing costs money.
- Prefer improving what exists. A new button on the first screen needs a strong reason.

## Finish

Add a check to `tests/test.html`, then use the `check-game` skill. Publish with `publish-game` only if asked.

## Other games

- **Zoryk** (`zoryk/game.js`): a level is one entry in `LEVELS`. Add it at the end, because the save `zoryk` stores level numbers.
- **Garage** (`garage/game.js`): a car is one entry in `CARS`, also at the end. A new kind of part needs a drawing in `PART` and a name in `PARTS`.
- **Letters, numbers, colours** for all games: `shared/learn.js`. Lessons of the two new games: `shared/lesson.js`.
- **A whole new game**: its own folder with `index.html`, `game.js`, `icon.svg`, using `shared/base.css` and `shared/base.js`. Then a card in `index.html`, a line in `games/games.js`, and the page in `sw.js`, `tests/run.sh` and `.github/workflows/test.yml`. If the number of levels or cars changes, change it in `STAGES` in `shared/common.js` too. Changed sentences need a new recording in `voice/`; the tests name them.
- Heroes, stories and drawings are our own. Do not copy characters or plots from cartoons.
