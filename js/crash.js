// якщо гра зламалася, показуємо кнопку замість завмерлого екрана; прогрес уже збережено
addEventListener('error', (e) => {
  if (!e.filename?.startsWith(location.origin)) return;
  const d = document.getElementById('oops'),
    en = document.documentElement.lang == 'en',
    t = (i, v) => (document.getElementById(i).textContent = v);
  if (d.open) return;
  t('ot', en ? 'Oops!' : 'Ой!');
  t('op', en ? 'Something went wrong. Your stars are safe.' : 'Щось пішло не так. Твої зірочки на місці.');
  t('ob', en ? 'Start again' : 'Почнемо знову');
  d.showModal();
});
document.getElementById('ob').onclick = () => document.getElementById('oops').close();
document.getElementById('oops').onclose = () => location.reload();
