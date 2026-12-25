/* ---------- свій голос: записи лежать у IndexedDB цього телефона й нікуди не надсилаються ---------- */
const PHRASES = [
  ['go', 'Прожени злих гномиків!', 'Chase the angry gnomes away!'],
  ['win', 'Молодець! Друг вільний!', 'Well done! Your friend is free!'],
  ['lose', 'Нічого, спробуймо ще раз!', 'Never mind, let’s try again!'],
  ['yes', 'Так, правильно!', 'Yes, that’s right!'],
  ['no', 'Ні, пошукай ще!', 'No, look again!'],
  ['end', 'Ура! Відьма стала доброю!', 'Hooray! The witch is kind now!'],
  ['gift', 'Ось твій подарунок!', 'Here is your present!'],
  ['night', 'На добраніч, сонечко!', 'Good night, sweetheart!'],
  ['find', 'Знайди…', 'Find…'],
  ['count', 'Скільки яблук?', 'How many apples?'],
  ['plus', '…плюс…', '…plus…'],
];
// групи записів: фрази, літери, числа, кольори, друзі (назви для «Першої літери»)
const VOICES = [
  () => PHRASES,
  () => [...LETTERS()].sort((a, b) => a.localeCompare(b, eng ? 'en' : 'uk')).map((c) => ['abc' + c, c, c]),
  () => TENS.map((n) => ['num' + n, n, n]),
  () => Object.entries(HUES).map(([c, [uk, en]]) => ['hue' + c, uk, en]),
  () => HERO.slice(1).map((k) => ['word' + k, word(k), word(k)]),
];
let group = 0;
const clipStore = (m, f) =>
  new Promise((ok, no) => {
    const r = indexedDB.open('veselka', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('clips');
    r.onerror = no;
    r.onsuccess = () => {
      const t = r.result.transaction('clips', m),
        q = f(t.objectStore('clips'));
      t.oncomplete = () => {
        r.result.close();
        ok(q.result);
      };
      t.onerror = t.onabort = no;
    };
  });
// записи у файл і назад: { veselka: 1, clips: { ключ: data-адреса } }
const fileText = () => {
  $('fsave').textContent = tr('Зберегти записи у файл', 'Save recordings to a file');
  $('fload').textContent = tr('Додати записи з файлу', 'Add recordings from a file');
  $('fsave').disabled = !Object.keys(clips).length;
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
    await saveFile(new File([JSON.stringify({ veselka: 1, clips: out })], 'veselka-voice.json', { type: 'application/json' }));
    $('fs').textContent = tr(`У файлі записів: ${k.length}.`, `Recordings in the file: ${k.length}.`);
  } catch {
    $('fs').textContent = tr('Не вдалося зберегти файл.', 'Could not save the file.');
  }
}
// записи, що вже є на телефоні, не чіпаємо; чужий чи зіпсований файл нічого не змінює
async function loadClips(f) {
  try {
    const d = JSON.parse(await f.text()),
      good = Object.entries(d.clips)
        .filter(([k, u]) => /^[a-z]+[^\s]{0,20}$/.test(k) && /^data:audio\/[^,]*;base64,./.test(u))
        .slice(0, 200);
    if (d.veselka != 1 || !good.length) throw 0;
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
const setClip = (k, b) => {
  if (clips[k]) URL.revokeObjectURL(clips[k]);
  if (b) clips[k] = URL.createObjectURL(b);
  else delete clips[k];
};
(async () => {
  try {
    const k = await clipStore('readonly', (s) => s.getAllKeys()),
      b = await clipStore('readonly', (s) => s.getAll());
    k.forEach((k, i) => setClip(k, b[i]));
  } catch {}
})();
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
