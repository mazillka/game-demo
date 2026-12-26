"""Records new Ukrainian sentences with both voices and adds them to voice/<voice>/<part>.bin. How to set up: .claude/skills/record-voice

python tools/voice/speak.py deeds sentences.txt      one sentence in a line, exactly as the tests print the missing ones
"""
import glob, json, re, struct, subprocess, sys
from pathlib import Path

import imageio_ffmpeg, num2words, numpy as np, torch
import liltts.ukrainian as uk
import ukrainian_word_stress as uws
from liltts.checkpoint import load_checkpoint
from liltts.speak import speak

HERE = Path(__file__).parent
VOICES = {'siren': 'Siren', 'boyd': 'Boyd'}
dictionary = uws.Disambiguation.Dictionary
uk._stressifier = uws.Stressifier(stress_symbol=uk.STRESS, on_ambiguity='first', disambiguation=dictionary)
A = '\u0301'
acute = uws.Stressifier(stress_symbol=A, on_ambiguity='first', disambiguation=dictionary)
# stress.txt: words the dictionary does not know or guesses wrong, the stressed letter is a capital
FIX = {}
for w in (HERE / 'stress.txt').read_text('utf-8').split():
    k = next((i for i, c in enumerate(w) if c.isupper()), len(w) - 1)
    FIX[w.lower()] = w[: k + 1].lower() + A + w[k + 1 :]
GEN='нуля одного двох трьох чотирьох п’яти шести семи восьми дев’яти десяти'.split()
def words(t):
    t=t.replace('від зірки 1 до 2, 3 і 4','від зі'+A+'рки один до двох, трьох і чотирьох').replace('1 яблуко','одне яблуко')
    t=re.sub(r'2 (зірки|червоні|сині|жовті|зелені|блакитні)',r'дві \1',t)
    t=re.sub(r'(дві(?: \w+)?|\d(?: \w+)?|від) зірки',lambda m:m[1]+' зі'+A+'рки',t)
    t=t.replace('вистачить місця','вистачить мі'+A+'сця')
    t=re.sub(r'(?<= з )(\d+)',lambda m:GEN[int(m[1])] if int(m[1])<11 else m[1],t)
    return re.sub(r'\d+',lambda m:num2words.num2words(int(m[0]),lang='uk'),t).replace("'","’")
def stressed(t):
    t=words(t)
    def w(m):
        x=m[0]; y=FIX.get(x.lower());
        return x if not y else (y[0].upper()+y[1:] if x[0].isupper() else y)
    t=re.sub(r"[А-Яа-яІіЇїЄєҐґ’']+",w,t)
    return re.sub(r"[А-Яа-яІіЇїЄєҐґ’'\u0301]+",lambda m:m[0] if A in m[0] else acute(m[0]),t)


def mp3(x, rate):
    """cuts the silence, makes every sentence equally loud, leaves a short pause after it"""
    e = np.abs(x)
    on = np.where(e > 0.012)[0]
    if len(on) < rate * 0.08:
        sys.exit('A sentence came out silent')
    x = x[max(0, on[0] - int(0.03 * rate)) : on[-1] + int(0.06 * rate)].copy()
    e = np.abs(x)
    x *= min(0.11 / np.sqrt(np.mean(x[e > 0.02] ** 2)), 0.93 / e.max())
    n = int(0.01 * rate)
    x[-n:] *= np.linspace(1, 0, n)
    x = np.concatenate([x, np.zeros(int(0.17 * rate), 'float32')]).astype('<f4')
    cmd = [imageio_ffmpeg.get_ffmpeg_exe(), '-loglevel', 'error', '-f', 'f32le', '-ar', str(rate), '-ac', '1', '-i', '-']
    cmd += ['-c:a', 'libmp3lame', '-b:a', '32k', '-write_xing', '0', '-id3v2_version', '0', '-f', 'mp3', '-']
    return subprocess.run(cmd, input=x.tobytes(), capture_output=True, check=True).stdout


def read(path):
    if not path.exists():
        return {}
    b = path.read_bytes()
    n = struct.unpack('>I', b[:4])[0]
    return {s: b[4 + n + a : 4 + n + a + size] for s, (a, size) in json.loads(b[4 : 4 + n]).items()}


def write(path, sounds):
    index, at = {}, 0
    for s, x in sounds.items():
        index[s] = [at, len(x)]
        at += len(x)
    head = json.dumps(index, ensure_ascii=False, separators=(',', ':')).encode()
    path.write_bytes(struct.pack('>I', len(head)) + head + b''.join(sounds.values()))


if __name__ == '__main__':
    part, source = sys.argv[1:]
    lines = [s.strip() for s in Path(source).read_text('utf-8').splitlines() if s.strip()]
    model = load_checkpoint(str(HERE / 'liltts.pt'))
    for folder, name in VOICES.items():
        path = HERE.parents[1] / 'voice' / folder / f'{part}.bin'
        sounds = read(path)
        for s in lines:
            x, _ = speak(model, stressed(s if s[-1] in '.!?…»' else s + '.'), name, style='happy')
            sounds[s] = mp3(np.asarray(x, dtype='float32').squeeze(), model.config.sampling_rate_hz)
        write(path, sounds)
        print(folder, part, len(sounds), 'sentences', path.stat().st_size // 1024, 'KB')
