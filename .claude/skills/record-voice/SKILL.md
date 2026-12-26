---
name: record-voice
description: Record new or changed Ukrainian sentences with the two voices of the games. Use after adding a game, a level or any spoken text, when the tests name sentences the voices do not know, or when a word is stressed wrongly.
---

# Record the voices

The phone reads a sentence itself until it is recorded, and many phones have no Ukrainian voice, so record before publishing.

## Set up once

About 2 GB, kept out of git. Ask the owner before downloading.

```
python -m venv tools/voice/env
tools/voice/env/Scripts/pip install torch --index-url https://download.pytorch.org/whl/cpu
tools/voice/env/Scripts/pip install liltts ukrainian-word-stress num2words imageio-ffmpeg numpy huggingface_hub
tools/voice/env/Scripts/hf download skypro1111/liltts liltts.pt --revision v1 --local-dir tools/voice
```

## Record

1. `bash tests/run.sh`. The check "both recorded voices know every sentence" prints what is missing. Put it into a text file, one sentence in a line, unchanged: the game looks sentences up by their exact text.
2. `tools/voice/env/Scripts/python tools/voice/speak.py <part> <file>`. The part is the game's folder; `shared` holds phrases of several games, `names` the picture cards, `quiz` questions of the cards, `letters` and `learn` the lessons.
3. Send the owner a few sentences to hear. Words with a wrong stress go to `tools/voice/stress.txt` with the stressed letter as a capital: `крОтик`. Record them again.
4. Raise `VOICE` in `shared/common.js`, or phones keep the old files.
5. Run the tests again.

A sentence that is no longer spoken only takes space; delete the `.bin` and record the whole part when many pile up.
