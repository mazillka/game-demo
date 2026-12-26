/* План у картинках: спершу одне, потім друге. Складають дорослі (адреса з #edit), дитина торкається зробленого.
   Для кожної дитини план свій; нового дня він починається спочатку */
const MOST = 4,
  saved = json('veselka-plan');
let list = [saved?.do ?? []]
    .flat()
    .filter((k) => Object.hasOwn(DOINGS, k))
    .slice(0, MOST),
  done = saved?.d == today() && saved.n > 0 ? Math.min(saved.n | 0, list.length) : 0,
  edit = location.hash == '#edit';
const store = () => keep('veselka-plan', JSON.stringify({ do: list, n: done, d: today() }));
const lower = (k) => tr(...DOINGS[k]).toLowerCase();
// що тепер: «Спершу їсти. Потім гуляти.»
function now() {
  if (done >= list.length) return tr('Усе зроблено!', 'All done!');
  const next = list[done + 1];
  return (
    tr(`Спершу ${lower(list[done])}.`, `First: ${lower(list[done])}.`) +
    (next ? tr(` Потім ${lower(next)}.`, ` Then: ${lower(next)}.`) : '')
  );
}
function show() {
  document.body.classList.toggle('edit', edit);
  $('steps').replaceChildren(
    ...list.map((k, i) => {
      const b = tileOf(DOINGS[k]);
      b.className = edit ? '' : i < done ? 'done' : i == done ? 'now' : '';
      b.setAttribute('aria-label', `${i + 1}. ${tr(...DOINGS[k])}${i < done && !edit ? tr(', зроблено', ', done') : ''}`);
      b.onclick = () => (edit ? drop(i) : touch(i));
      return b;
    }),
  );
  $('say').textContent = !list.length
    ? edit
      ? tr(
          'Торкніться картинок: що спершу, що потім. Найбільше чотири.',
          'Tap pictures: what is first, what is next. Up to four.',
        )
      : tr('План складають дорослі в налаштуваннях.', 'Grown-ups make the plan in the settings.')
    : edit
      ? tr('Зайве торкніться в плані, і воно зникне.', 'Tap a picture in the plan to take it out.')
      : now();
  for (const b of $('all').children) b.disabled = list.length >= MOST;
}
function drop(i) {
  list.splice(i, 1);
  done = 0;
  store();
  show();
}
// дитина торкнулася того, що зараз: зроблено. Решту картинок лише називаємо
function touch(i) {
  if (i != done) return say(tr(...DOINGS[list[i]]), true);
  done++;
  store();
  tone(660, 0.2, 'sine', 0.08);
  show();
  $('steps').children[done]?.focus();
  say(now(), true);
}
$('all').append(
  ...Object.entries(DOINGS).map(([k, d]) => {
    const b = tileOf(d);
    b.onclick = () => {
      if (list.length >= MOST) return;
      list.push(k);
      done = 0;
      store();
      show();
    };
    return b;
  }),
);
document.title = document.querySelector('h1').textContent = tr('Мій план', 'My Plan');
$('ready').textContent = tr('Готово', 'Done');
$('ready').onclick = () => {
  edit = false;
  history.replaceState(null, '', './');
  show();
};
$('paper').textContent = tr('Надрукувати', 'Print');
$('paper').onclick = () => print();
$('hub').setAttribute('aria-label', tr('Усі ігри', 'All games'));
$('snd').setAttribute('aria-label', tr('Звук', 'Sound'));
show();
if (!edit && list.length) say(now(), true);
