---
name: record-voice
description: Record new or changed sentences, Ukrainian and English, with the voices of the games. Use after adding a game, a level or any spoken text, when the tests name sentences the voices do not know, or when a word is stressed wrongly.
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

English needs its own surroundings, about 1.5 GB (`--ignore-requires-python` only for Python 3.13 and newer):

```
python -m venv tools/voice/env_en
tools/voice/env_en/Scripts/pip install torch --index-url https://download.pytorch.org/whl/cpu
tools/voice/env_en/Scripts/pip install --ignore-requires-python --no-deps kokoro==0.9.4 misaki==0.9.4
tools/voice/env_en/Scripts/pip install spacy loguru transformers addict regex phonemizer-fork espeakng-loader num2words imageio-ffmpeg huggingface_hub
tools/voice/env_en/Scripts/hf download hexgrad/Kokoro-82M config.json kokoro-v1_0.pth voices/af_heart.pt --local-dir tools/voice/kokoro
```

It also needs the spaCy model `en_core_web_sm`: `hf download spacy/en_core_web_sm`, then `pip install` the wheel.

## Record

1. `bash tests/run.sh`. The checks "the recorded voice knows every sentence (uk)" and "(en)" print what is missing. Put it into a text file, one sentence in a line, unchanged: the game looks sentences up by their exact text.
2. `tools/voice/env/Scripts/python tools/voice/speak.py <part> <file>` for Ukrainian, `tools/voice/env_en/Scripts/python tools/voice/speak_en.py <part> <file>` for English. The part is the game's folder; `shared` holds phrases of several games, `names` the picture cards, `quiz` questions of the cards, `letters` and `learn` the lessons.
3. Send the owner a few sentences to hear. Words with a wrong stress go to `tools/voice/stress.txt` with the stressed letter as a capital: `крОтик`. Record them again.
4. Raise `VOICE` in `shared/common.js`, or phones keep the old files.
5. Run the tests again.

A sentence that is no longer spoken only takes space; delete the `.bin` and record the whole part when many pile up.
