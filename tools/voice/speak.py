"""Records new Ukrainian sentences and adds them to voice/siren/<part>.bin. English ones: speak_en.py. How to set up: .claude/skills/record-voice

python tools/voice/speak.py deeds sentences.txt      one sentence in a line, exactly as the tests print the missing ones
"""
import re, sys
from pathlib import Path

import num2words, numpy as np
import liltts.ukrainian as uk
import ukrainian_word_stress as uws
from liltts.checkpoint import load_checkpoint
from liltts.speak import speak

from pack import record

HERE = Path(__file__).parent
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


if __name__ == '__main__':
    model = load_checkpoint(str(HERE / 'liltts.pt'))

    def voice(s):
        x, _ = speak(model, stressed(s if s[-1] in '.!?…»' else s + '.'), 'Siren', style='happy')
        return np.asarray(x, dtype='float32').squeeze(), model.config.sampling_rate_hz

    record('siren', *sys.argv[1:], voice)
