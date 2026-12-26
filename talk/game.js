/* Картки для розмови: торкнись, і телефон скаже за тебе. Звук тут працює, навіть коли в іграх його вимкнено:
   картки торкаються саме для того, щоб почули */
mute = false;
document.title = document.querySelector('h1').textContent = tr('Сказати', 'Tell');
$('hub').setAttribute('aria-label', tr('Усі ігри', 'All games'));
$('all').append(
  ...ASKS.map((a) => {
    const b = tileOf(a);
    b.onclick = () => {
      for (const x of $('all').children) x.classList.toggle('now', x == b);
      say(tr(a[0], a[1]), true);
    };
    return b;
  }),
);
