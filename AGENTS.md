# Instructions for AI agents

Free browser games for young children (about 3 to 8), played mostly on phones. Live: https://mazillka.github.io/kids-games/

## The essentials

- **Ukrainian is the main language.** Every page opens in Ukrainian, whatever the phone's language. English is second: every text needs both, `tr('українською', 'in English')`.
- **Original work only.** Heroes, stories, drawings and sounds are our own. Do not copy characters or plots from cartoons, books or other games.
- **A child cannot lose** in Zoryk, the garage or the lessons. A mistake only repeats the question.
- **Saves must survive.** Never rename a storage key (`veselka-…`, `zoryk`, `garage`, and each small game's folder name) or reorder levels or cars: saves keep their numbers. Read every save as if it were damaged.
- **Nothing leaves the phone.** No ads, trackers, accounts, outside addresses or libraries. Voice recordings stay in the phone's own storage.
- **Reading aloud is on by default,** the owner’s wish; grown-ups can turn it off. Names on picture cards (Cards, Noah’s Ark, the Sorter, the album) are always spoken. A child who cannot read must understand every task: the speaker on the task window (`hear` in `shared/base.js`) repeats it when touched, even with reading turned off. Settings for grown-ups sit behind a button held for 3 seconds.
- **Simple and clear everywhere,** the owner’s wish. One big thing to press, and it makes sense with its words covered. The way out is a small house in the corner. Nothing decorative may hide or crowd the choice.
- **`kitty.html` is hidden** on the owner's request: do not link to it, name it on other pages or delete it.

- **Several children share a phone.** `read`, `keep` and `json` add the child’s number to the key (`1/ark`); the first child keeps the old keys, settings for grown-ups are shared. Never use `localStorage` directly in the new games.
- **Calm mode** (`quiet` in `shared/common.js`) must stay calm: no confetti, no swinging, no sound for mistakes. For a mistake always call `nope()`, never a tone of your own. `remind` off means no hints while the child thinks. Both are saved for each child.
- **Difficulty follows the child** in games on `shared/levels.js`: count every mistake with `slips++` and take the number of choices from `amount(n)`. What the child mixes up goes through `learnt(kind, sign, ±1, taken)` in `shared/learn.js`; grown-ups see it in the child’s progress.

## Where things are

| Path | What |
|---|---|
| `index.html`, `games/` | main page: choose a game, settings for parents |
| `zoryk/`, `garage/` | the games: `game.js` is the game, `lesson.js` its learning mode; the garage also has `cars.js` (parts, cars, friends) and `road.js` (the drive) |
| `wash/`, `choir/`, `stars/`, `umbrella/`, `paint/`, `order/`, `hide/`, `nanny/`, `flower/`, `rocket/`, `garland/`, `cards/`, `puzzle/`, `tidy/`, `dress/`, `tales/`, `rainbow/`, `ark/`, `bible/`, `piano/`, `sorter/`, `words/`, `trace/`, `sums/`, `fishing/`, `clock/`, `ears/`, `deeds/` | small games on `shared/levels.js`: `game.js` holds levels, input and drawing |
| `shared/common.js` | saving, language, sound, voice, play time, button size |
| `shared/learn.js` | letters, numbers, colours, difficulty steps, recordings; every page uses it |
| `shared/page.js` | the page template of every game: canvas, buttons, title, windows; a game adds only its own parts to its `index.html` |
| `shared/base.js` | canvas drawing, cards, title screen, main loop |
| `shared/looks.js` | the picture styles chosen in the settings |
| `shared/levels.js` | title → request → play → thank you, saving, keys; used by the small games |
| `shared/choice.js` | a question with answers below, four in a level; `clock/` and `ears/` only supply `deal(level)` |
| `shared/pics.js` | 132 named pictures by topic (`SETS`): cards, jigsaw, tidy room |
| `shared/mole.js` | Zoryk and his friends, for the digging game and the tales |
| `shared/book.js` | the picture book reader for `tales/` and `bible/`: marks the word being read (`sounding` in `shared/common.js`), turns pages itself |
| `shared/people.js` | people, the ark and the dove for `ark/`, `bible/` and `deeds/` |
| `shared/scenes.js` | landscapes for the books, people and things of the Bible stories; `bible/` and `deeds/` share the same eight stories in the same order. God is never drawn, only light |
| `shared/pets.js` | animals shared by several games: `beast('fox', joy, bow)` |
| `shared/lesson.js` | questions of the learning modes |
| `shared/parents.js`, `parents.css` | progress, play time, reading aloud, recording |
| `album/` | sticker album: one sticker per finished level, counted from the saves by `STAGES` in `shared/common.js` |
| `bubble/` | play with no tasks: bubbles, lights, sand; no levels, so not in `STAGES` |
| `plan/`, `talk/` | picture plan and “I want, stop” cards; the pictures are in `shared/doings.js`. Turned on in the settings |
| `print/` | A4 sheets for grown-ups to print, drawn with the game pictures; opened from the settings |
| `voice/` | recorded voices, one for each language, `siren` Ukrainian and `heart` English, `voice/<name>/<part>.bin`: one part per game plus `shared`, `names` and `quiz` (cards), `letters` (letter names) and `learn` (lessons, loaded when a lesson opens). A page loads only its own parts, `restOfVoice` in `shared/common.js` fetches the others later. A new or changed sentence is read by the phone until it is recorded; the tests name the missing ones. After recording raise `VOICE` |
| `shots/` | pictures for the README and for shared links (`og/` has one per game) |
| `kitty.html`, `js/`, `style.css` | the hidden game |
| `seo.py`, `about.html` | address, schema.org data and plain text of every page for search engines and AI; answers for parents. Made from the title and description of each page |
| `tools/voice/` | records sentences: skill `record-voice` |
| `sw.js`, `inline.py` | offline copy; joins each page into one file for publishing |

There is no build step for local work: `python -m http.server 8123`.

## Code

- Plain scripts, no modules: all files of a page share one set of names and load in the order listed in its HTML. A name declared twice stops the page. Do not name anything `top`, `window` or `location`.
- Page code uses the shared `$`, `tr`, `keep`, `json`, `tone`, `say`. Look there before writing a helper.
- Comments are in Ukrainian and say why, not what.
- Format changed files: `npx prettier --write --print-width 130 --single-quote <files>`. Leave `tests/test.html` as it is.
- Animals are stickers: wrap a new one in `sticker(draw, line)` from `shared/base.js`; it adds the white edge and the dark outline. The same wrapper draws the other fifteen styles (`veselka-look`), so draw only with `E` and `P` inside it.
- A new flat style is a row in `FLAT` (`shared/looks.js`), a name in `LOOKS` (`games/games.js` and `sw.js`) and a sample in `games/look/`.
- Wrap a hero in `living(seed, draw)` so it breathes and blinks. Every animation must stop when `calm` is true (or in CSS under `prefers-reduced-motion: no-preference`).
- Keep code simple: repeated markup goes into a template, repeated functions into a table of data.
- On the title count heights from `TH`, not `H`: it keeps the picture above the big button.
- `LEVELS.shelf = true` turns the title into a shelf of big covers with names; then `LEVELS.draw(i)` fills a 360×300 field.
- Speech and recordings go through the one player `playerOf()`: iPhone lets only the player started by a touch speak. No `new Audio()` in games.
- `LEVELS.endless(n)` gives a game on `shared/levels.js` its endless mode; it must return a level like the others.
- Sizes on the canvas come from the screen (`C`, `Z`); fixed ones are multiplied by `U`, so "Desktop site" mode stays readable.

## Before you finish

1. `bash tests/run.sh` must end with `RESULT: ALL PASSED` (about a minute and a half; one copy at a time; `bash tests/run.sh 4` repeats one of its five parts). New behaviour needs a check in `tests/test.html`. Then `npx -y -p typescript@5.9.3 node tests/types.mjs` must find 0 mistakes, and `node tests/iphone.mjs` 0 problems (skill `check-iphone`).
2. Look at the changed screen at 360×745, 320×568, 780×340 and 980×2123.
3. Update `CHANGELOG.md` in plain words and run `python tests/docs.py`; the skill `update-docs` covers all the .md files.
4. Pushing to `main` publishes the site, so push only when asked.

Skills with the details are in `.claude/skills/`: `check-game`, `publish-game`, `add-to-game`, `new-game`, `phone-screenshot`, `hide-or-show-game`, `optimize-mobile`, `separate-commits`, `look-at-screens`, `check-iphone`, `record-voice`, `search-and-ai`, `update-docs`.
