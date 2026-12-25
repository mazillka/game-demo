/* ---------- код для перенесення прогресу: 88 бітів даних і 12 контрольних, 20 знаків ----------
   порядок і ширина полів сталі: якщо їх змінити, старі коди перестануть діяти */
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ',
  LOOKALIKE = {
    O: '0',
    I: '1',
    L: '1',
    А: 'A',
    В: 'B',
    С: 'C',
    Е: 'E',
    Н: 'H',
    К: 'K',
    М: 'M',
    Р: 'P',
    Т: 'T',
    Х: 'X',
    О: '0',
    І: '1',
  };
const KINDS = Object.keys(GNOMES),
  HERO = ['cat', ...LV.slice(0, LAST).map((L) => L.k)],
  bitsOf = (a, has) => a.reduce((n, k, i) => n | (has(k) ? 1 << i : 0), 0),
  WIDTH = [4, 4, ...Array(12).fill(2), 7, 8, 12, 3, 2, 4],
  WIDE = [...WIDTH, 4, 16];
const check = (n) => {
  let c = 7;
  for (; n > 0n; n >>= 8n) c = (c * 31 + Number(n & 255n) + 1) % 4093;
  return BigInt(c);
};
function code() {
  const v = [
    saved,
    reach,
    ...Array.from({ length: 12 }, (_, i) => stars[i] || 0),
    bitsOf(KINDS, (k) => met.includes(k)),
    bitsOf(ITEMS, (i) => items.includes(i[0])),
    Math.min(4095, record),
    WEAR.findIndex((w) => w[0] == wear),
    SHOTS.findIndex((w) => w[0] == shot),
    HERO.indexOf(hero),
  ];
  // старі коди мали 16 знаків; у нових після тих самих полів ще подарунки дня (4 біти) і сходинки навчання (16)
  v.push(
    Math.min(15, daily.n),
    Object.keys(LESSONS).reduce((n, k) => n * STEPS + stepOf(k), 0),
  );
  let n = v.reduce((n, x, i) => (n << BigInt(WIDE[i])) | BigInt(x), 0n),
    t = '';
  n = (n << 12n) | check(n);
  for (let i = 0; i < 20; i++) {
    t = (i && i % 4 == 0 ? '-' : '') + t;
    t = B32[Number(n & 31n)] + t;
    n >>= 5n;
  }
  return t;
}
function readCode(t) {
  const a = [...t.toUpperCase().replace(/[^0-9A-ZА-ЯІ]/g, '')].map((c) => B32.indexOf(LOOKALIKE[c] || c)),
    F = { 16: WIDTH, 20: WIDE }[a.length];
  if (!F || a.includes(-1)) return null;
  let n = a.reduce((n, x) => (n << 5n) | BigInt(x), 0n);
  const c = n & 4095n;
  n >>= 12n;
  if (c != check(n)) return null;
  return F.reduceRight((v, w) => {
    v.unshift(Number(n & BigInt((1 << w) - 1)));
    n >>= BigInt(w);
    return v;
  }, []);
}
// нічого не стираємо: береться краще з двох телефонів
function merge(v) {
  const [sv, tp] = v,
    [m, it, rec, w, sh, he, gifts = 0, learned = 0] = v.slice(14),
    has = (a, n) => a.filter((k, i) => (n >> i) & 1);
  keep('veselka2', Math.max(saved, sv));
  keep('veselka-top', Math.max(reach, tp));
  keep('veselka-stars', JSON.stringify(v.slice(2, 14).map((n, i) => Math.max(n, stars[i] || 0))));
  keep('veselka-met', [...new Set([...met, ...has(KINDS, m)])].join(''));
  keep('veselka-house', JSON.stringify([...new Set([...items, ...has(ITEMS, it).map((i) => i[0])])]));
  keep('veselka-best', Math.max(record, rec));
  if (WEAR[w]) keep('veselka-wear', WEAR[w][0]);
  keep('veselka-shot', SHOTS[sh][0]);
  if (HERO[he]) keep('veselka-hero', HERO[he]);
  keep('veselka-daily', JSON.stringify({ d: daily.d, n: Math.max(daily.n, gifts) }));
  Object.keys(LESSONS)
    .reverse()
    .reduce((n, k) => (setStep(k, Math.max(stepOf(k), n % STEPS)), (n / STEPS) | 0), learned);
}
$('moveb').onclick = () => {
  $('code').textContent = code();
  $('codein').value = $('v3').textContent = '';
  $('move').showModal();
  $('vx').focus();
};
$('vx').onclick = () => $('move').close();
$('copy').onclick = async () => {
  try {
    await navigator.clipboard.writeText($('code').textContent);
    $('v3').textContent = tr('Код скопійовано.', 'Code copied.');
  } catch {
    $('v3').textContent = tr('Не вдалося скопіювати. Перепиши код.', 'Could not copy. Please write the code down.');
  }
};
$('apply').onclick = () => {
  const v = readCode($('codein').value);
  if (!v)
    return void ($('v3').textContent = tr(
      'Код не підходить. Перевір, чи всі знаки правильні.',
      'That code does not work. Please check every character.',
    ));
  merge(v);
  $('v3').textContent = tr('Готово! Прогрес додано.', 'Done! Progress added.');
  tune([523, 659, 784, 1047], 0.08);
  setTimeout(() => location.reload(), 1200);
};
