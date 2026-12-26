"""The files voice/<voice>/<part>.bin: four bytes of length, { sentence: [start, size] }, then the mp3 sounds."""
import json, struct, subprocess, sys
from pathlib import Path

import imageio_ffmpeg, numpy as np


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


def record(folder, part, source, voice):
    """voice(sentence) gives the sound and its rate"""
    path = Path(__file__).parents[2] / 'voice' / folder / f'{part}.bin'
    sounds = read(path)
    for s in Path(source).read_text('utf-8').splitlines():
        if s.strip():
            sounds[s.strip()] = mp3(*voice(s.strip()))
    write(path, sounds)
    print(folder, part, len(sounds), 'sentences', path.stat().st_size // 1024, 'KB')
