/* Налаштування для дорослих: спільні для сторінки «Усі ігри» й «Киці Веселки». Сторінка сама має LESSONS і VOICES. */
/* ---------- вхід до налаштувань: кнопку тримають 3 секунди, щоб не відкрила дитина; клавіатура й екранний читач відкривають одразу ---------- */
function grownUps(show) {
  let hold = 0;
  const letGo = () => {
      clearTimeout(hold);
      hold = 0;
      $('gear').className = '';
    },
    open = () => {
      letGo();
      $('tip').hidden = true;
      show();
    };
  $('gear').onpointerdown = () => {
    letGo();
    $('gear').className = 'hold';
    hold = setTimeout(open, 3000);
  };
  for (const n of ['pointerleave', 'pointercancel', 'blur']) $('gear').addEventListener(n, letGo);
  $('gear').onclick = (e) => {
    if (!e.detail) return open();
    letGo();
    if ($('set').open) return;
    $('tip').textContent = tr('Для дорослих: потримай 3 секунди', 'For grown-ups: hold for 3 seconds');
    $('tip').hidden = false;
    setTimeout(() => ($('tip').hidden = true), 3000);
  };
}

/* ---------- успіхи дитини й час гри ---------- */
// сторінка для батьків: що дитина знає, у чому помиляється; складність можна змінити самому
function report() {
  const m = played.d == today() ? Math.floor(played.s / 60) : 0,
    name = (k, x) => (k == 'first' ? word(x) : k == 'hue' ? named(x) : x);
  // «Б і В»: що плутає і з чим найчастіше
  const tangled = (k, x) => name(k, x) + (mixed(k, x) ? tr(' і ', ' and ') + name(k, mixed(k, x)) : ''),
    again = Object.keys(LESSONS)
      .flatMap((k) => everything(k).map((x) => [knows(k, x), k, x]))
      .filter(([n]) => n > 0)
      .sort((a, b) => b[0] - a[0])
      .slice(0, 3)
      .map(([, k, x]) => tr(...LESSONS[k]).toLowerCase() + ': ' + tangled(k, x));
  $('qt').textContent = $('repb').textContent = tr('Успіхи дитини', 'Child’s progress');
  $('qx').textContent = tr('Готово', 'Done');
  $('qp').textContent =
    tr(`Сьогодні гра тривала ${m} хв.`, `Played today: ${m} min.`) +
    ' ' +
    tr(
      'Складність змінюється сама. Кнопками − та + її можна поправити.',
      'Difficulty changes by itself. Use − and + to correct it.',
    ) +
    (again.length ? ' ' + tr(`Варто повторити: ${again.join('; ')}.`, `Worth repeating: ${again.join('; ')}.`) : '');
  $('ql').replaceChildren(
    ...Object.entries(LESSONS).map(([k, L]) => {
      const row = document.createElement('div'),
        h = document.createElement('p'),
        p = document.createElement('p'),
        n = stepOf(k),
        list = (f) =>
          everything(k)
            .filter((x) => f(knows(k, x)))
            .map((x) => tangled(k, x))
            .join(', '),
        good = list((v) => v < 0),
        bad = list((v) => v > 0);
      const b = (t, d, off, say) => {
        const b = document.createElement('button');
        b.textContent = t;
        b.disabled = off;
        b.setAttribute('aria-label', `${tr(L[0], L[1])}: ${say}`);
        b.onclick = () => {
          setStep(k, n + d);
          const i = [...$('ql').children].indexOf(row);
          report();
          const c = $('ql').children[i].querySelectorAll('button');
          (c[d > 0 ? 1 : 0].disabled ? c[d > 0 ? 0 : 1] : c[d > 0 ? 1 : 0]).focus();
        };
        return b;
      };
      h.textContent = tr(`${L[0]}: ${n + 1} з ${STEPS}`, `${L[1]}: ${n + 1} of ${STEPS}`);
      p.textContent =
        (good ? tr('Знає: ', 'Knows: ') + good + '. ' : '') + (bad ? tr('Ще плутає: ', 'Still mixes up: ') + bad + '.' : '') ||
        tr('Ще не грали.', 'Not played yet.');
      row.append(b('−', -1, !n, tr('легше', 'easier')), h, b('+', 1, n == STEPS - 1, tr('важче', 'harder')), p);
      return row;
    }),
  );
}
$('repb').onclick = () => {
  report();
  $('report').showModal();
};
$('qx').onclick = () => $('report').close();
const limitText = () =>
  ($('limit').textContent = tr(
    `Час на день: ${limit ? limit + ' хв' : 'без меж'}`,
    `Play time a day: ${limit ? limit + ' min' : 'no limit'}`,
  ));
$('limit').onclick = () => {
  limit = { 0: 10, 10: 15, 15: 20 }[limit] || 0;
  keep('veselka-limit', limit);
  limitText();
};

/* ---------- читання вголос у налаштуваннях ---------- */
function aloudText() {
  const v = $('who') || voice(); // записаний голос можна завантажити завжди; у грі про кицю його немає
  $('aloud').disabled = !v;
  $('aloud').textContent = v
    ? tr(`Читати вголос: ${aloud ? 'так' : 'ні'}`, `Read aloud: ${aloud ? 'on' : 'off'}`)
    : tr('Читати вголос: немає голосу', 'Read aloud: no voice');
}
const hello = async () => {
  if ($('who') && !pack) {
    await startVoice();
    $('fs').textContent = pack
      ? ''
      : tr(
          'Голос не завантажився. Перевір інтернет і вибери його ще раз.',
          'The voice did not load. Check the internet and choose it again.',
        );
  }
  if (aloud) say(tr('Привіт! Я читатиму тобі вголос.', 'Hello! I will read to you.'));
};
$('aloud').onclick = () => {
  aloud = !aloud;
  keep('veselka-aloud', +aloud);
  aloudText();
  if (aloud) hello();
  else hush();
};
// записаний голос або голос самого телефона
if ($('who')) {
  for (const [k, t] of [
    ['recorded', tr('записаний', 'recorded')],
    ['phone', tr('з телефона', 'from the phone')],
  ])
    $('who').add(new Option(tr('Голос: ', 'Voice: ') + t, k, false, k == who));
  $('who').setAttribute('aria-label', tr('Голос, який читає', 'The voice that reads'));
  $('who').onchange = () => {
    hush();
    who = $('who').value;
    pack = null;
    keep('veselka-voice', who);
    aloud = true; // голос вибирають, щоб його почути
    keep('veselka-aloud', 1);
    aloudText();
    hello();
  };
}
// подія буває раніше, ніж довантажилися інші файли сторінки
window.speechSynthesis?.addEventListener?.('voiceschanged', () => document.readyState != 'loading' && aloudText());

/* ---------- запис рідного голосу: лежить у IndexedDB цього телефона й нікуди не надсилається ---------- */
// що можна озвучити в усіх іграх; повний список VOICES кожна сторінка складає сама
const SAYS = [
  () => [...LETTERS()].sort((a, b) => a.localeCompare(b, eng ? 'en' : 'uk')).map((c) => ['abc' + c, c, c]),
  () => TENS.map((n) => ['num' + n, n, n]),
  () => Object.entries(HUES).map(([c, [uk, en]]) => ['hue' + c, uk, en]),
];
async function saveFile(f) {
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] }))
    try {
      return await navigator.share({ files: [f] });
    } catch (e) {
      if (e.name == 'AbortError') return;
    }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(f);
  a.download = f.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}
let group = 0;
// записи у файл і назад: { veselka: 1, clips: { ключ: data-адреса } }; головна сторінка додає туди й успіхи (savesOut, savesIn)
const fileText = () => {
  $('fsave').textContent = self.savesOut
    ? tr('Зберегти успіхи у файл', 'Save progress to a file')
    : tr('Зберегти записи у файл', 'Save recordings to a file');
  $('fload').textContent = self.savesOut
    ? tr('Додати успіхи з файлу', 'Add progress from a file')
    : tr('Додати записи з файлу', 'Add recordings from a file');
  $('fsave').disabled = !Object.keys(clips).length && !self.savesOut?.();
};
const dataUrl = (b) =>
  new Promise((ok, no) => {
    const f = new FileReader();
    f.onload = () => ok(f.result);
    f.onerror = no;
    f.readAsDataURL(b);
  });
async function saveClips() {
  try {
    const k = await clipStore('readonly', (s) => s.getAllKeys()),
      b = await clipStore('readonly', (s) => s.getAll()),
      out = {};
    for (let i = 0; i < k.length; i++) out[k[i]] = await dataUrl(b[i]);
    const saves = self.savesOut?.();
    await saveFile(
      new File([JSON.stringify({ veselka: 1, clips: out, saves })], self.savesOut ? 'kids-games.json' : 'veselka-voice.json', {
        type: 'application/json',
      }),
    );
    $('fs').textContent =
      (saves ? tr('У файлі успіхи й наліпки. ', 'The file has the progress and stickers. ') : '') +
      tr(`У файлі записів: ${k.length}.`, `Recordings in the file: ${k.length}.`);
  } catch {
    $('fs').textContent = tr('Не вдалося зберегти файл.', 'Could not save the file.');
  }
}
// записи, що вже є на телефоні, не чіпаємо; чужий чи зіпсований файл нічого не змінює
async function loadClips(f) {
  try {
    const d = JSON.parse(await f.text()),
      good = Object.entries(d.clips ?? {})
        .filter(([k, u]) => /^[a-z]+[^\s]{0,20}$/.test(k) && /^data:audio\/[^,]*;base64,./.test(u))
        .slice(0, 200);
    if (d.veselka != 1) throw 0;
    const levels = self.savesIn?.(d.saves);
    if (!good.length && !levels) throw 0;
    const add = [];
    for (const [k, u] of good) if (!clips[k]) add.push([k, await (await fetch(u)).blob()]);
    if (add.length)
      await clipStore('readwrite', (s) => {
        let q;
        for (const [k, b] of add) q = s.put(b, k);
        return q;
      });
    for (const [k, b] of add) setClip(k, b);
    $('fs').textContent =
      (levels ? tr('Успіхи додано, те, що було, лишилося. ', 'Progress added, what was here is kept. ') : '') +
      tr(`Додано записів: ${add.length}.`, `Recordings added: ${add.length}.`) +
      (add.length < good.length ? tr(' Ті, що вже були, лишилися.', ' The ones already here were kept.') : '');
  } catch {
    $('fs').textContent = tr('Цей файл не підходить.', 'This file does not work.');
  }
  fileText();
  recText();
}
$('fsave').onclick = saveClips;
$('fload').onclick = () => $('ffile').click();
$('ffile').onchange = (e) => {
  const f = e.target.files[0];
  e.target.value = '';
  if (f) return loadClips(f);
};
let mic = null,
  micFor = '',
  sure = '';
function recText() {
  $('rt').textContent = $('recb').textContent = tr('Записати свій голос', 'Record your voice');
  $('rp').textContent = tr(
    'Гра говоритиме твоїм голосом. Записи лишаються тільки на цьому телефоні, тож збережи їх у файл.',
    'The game will speak with your voice. Recordings stay on this phone only, so save them to a file.',
  );
  $('rx').textContent = tr('Готово', 'Done');
  [...$('rtabs').children].forEach((b, i) => {
    b.textContent = [
      tr('Фрази', 'Phrases'),
      tr('Літери', 'Letters'),
      tr('Числа', 'Numbers'),
      tr('Кольори', 'Colours'),
      tr('Друзі', 'Friends'),
    ][i];
    b.setAttribute('aria-pressed', i == group);
    b.disabled = !!mic;
    b.onclick = () => {
      group = i;
      sure = '';
      recText();
      $('rl').scrollTop = 0;
    };
  });
  $('rl').className = group && group < 3 ? 'short' : '';
  $('rl').replaceChildren(
    ...VOICES[group]().map(([k, uk, en]) => {
      const row = document.createElement('div'),
        t = document.createElement('p'),
        b = (s, f, off) => {
          const b = document.createElement('button');
          b.textContent = s;
          b.disabled = !!off;
          b.setAttribute('aria-label', `${s}: ${tr(uk, en)}`);
          b.onclick = f;
          return b;
        };
      t.textContent = tr(uk, en);
      const now = mic && micFor == k;
      row.append(
        t,
        b(now ? tr('Стоп', 'Stop') : tr('Запис', 'Record'), () => recordClip(k), mic && !now),
        b(
          tr('Слухати', 'Play'),
          () => {
            const m = mute;
            mute = false;
            speak(k);
            mute = m;
          },
          mic || !clips[k],
        ),
        b(
          sure == k ? tr('Точно?', 'Sure?') : tr('Стерти', 'Delete'),
          async () => {
            if (sure != k) {
              sure = k;
              return recText();
            }
            sure = '';
            try {
              await clipStore('readwrite', (s) => s.delete(k));
              setClip(k);
            } catch {
              $('rs').textContent = tr('Не вдалося стерти.', 'Could not delete it.');
            }
            recText();
          },
          mic || !clips[k],
        ),
      );
      if (now) row.className = 'on';
      return row;
    }),
  );
}
async function recordClip(k) {
  if (mic) return void mic.stop?.();
  hush();
  sure = '';
  mic = {};
  micFor = k;
  $('rs').textContent = '';
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true }),
      off = () => s.getTracks().forEach((t) => t.stop());
    if (!$('rec').open) {
      off();
      mic = null;
      return;
    }
    const r = new MediaRecorder(s),
      parts = [],
      end = setTimeout(() => mic == r && r.stop(), 8000);
    mic = r;
    r.ondataavailable = (e) => parts.push(e.data);
    r.onstop = async () => {
      clearTimeout(end);
      off();
      mic = null;
      const b = new Blob(parts, { type: r.mimeType });
      try {
        if (b.size) {
          await clipStore('readwrite', (s) => s.put(b, k));
          setClip(k, b);
        }
      } catch {
        $('rs').textContent = tr('Не вдалося зберегти запис.', 'Could not save the recording.');
      }
      recText();
    };
    r.start();
  } catch {
    mic = null;
    $('rs').textContent = tr('Немає доступу до мікрофона.', 'No access to the microphone.');
  }
  recText();
}
$('recb').hidden = !(window.MediaRecorder && navigator.mediaDevices?.getUserMedia);
$('recb').onclick = () => {
  $('rs').textContent = '';
  recText();
  $('rec').showModal();
};
$('rx').onclick = () => $('rec').close();
$('rec').onclose = () => {
  mic?.stop?.();
  hush();
  sure = '';
  fileText();
};
