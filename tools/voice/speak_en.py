"""Records new English sentences with Kokoro and adds them to voice/heart/<part>.bin. How to set up: .claude/skills/record-voice

python tools/voice/speak_en.py deeds sentences.txt      one sentence in a line, exactly as the tests print the missing ones
"""
import re, sys
from pathlib import Path

import numpy as np, torch
from kokoro import KModel, KPipeline

from pack import record

HERE = Path(__file__).parent / 'kokoro'


def spoken(s):
    # the letter A, not the article
    s = re.sub(r'(?<=[Ll]etter )A\b|(?<=^This is )A$|(?<=^Where is )A(?=\?)', '[A](/ˈA/)', s)
    return s if re.search(r'[.!?…”]$', s) else s + '.'


if __name__ == '__main__':
    repo = 'hexgrad/Kokoro-82M'
    model = KModel(repo_id=repo, config=str(HERE / 'config.json'), model=str(HERE / 'kokoro-v1_0.pth')).eval()
    line = KPipeline(lang_code='a', repo_id=repo, model=model)
    heart = torch.load(HERE / 'voices/af_heart.pt', weights_only=True)
    voice = lambda s: (np.concatenate([r.audio.numpy() for r in line(spoken(s), voice=heart, speed=0.92)]), 24000)
    record('heart', *sys.argv[1:], voice)
