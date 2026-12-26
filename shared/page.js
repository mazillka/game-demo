/* Шаблон сторінки гри: полотно, кнопки, титул і вікна однакові в усіх іграх. Стоїть першим скриптом у body.
   Своє (наприклад, панель гаража) гра дописує у власний index.html після нього */
document.body.insertAdjacentHTML(
  'beforeend',
  `<canvas id="c" tabindex="0"></canvas>
  <p id="live" aria-live="polite"></p>
  <button id="home" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12L12 5l8 7M7 10v9h10v-9"/></svg></button>
  <button id="snd"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z"/><path id="wave" d="M16 9q2 3 0 6M19 6q4 6 0 12"/></svg></button>
  <main id="title">
    <h1></h1>
    <div id="low"><div id="first"><button class="go" id="play"></button></div><div id="learn"></div><div id="pick"></div></div>
    <a id="hub" href="../"><svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="2.5" fill="#ff6f91"/>
      <rect x="13" y="3" width="8" height="8" rx="2.5" fill="#ffc62b"/>
      <rect x="3" y="13" width="8" height="8" rx="2.5" fill="#58b56c"/>
      <rect x="13" y="13" width="8" height="8" rx="2.5" fill="#6fb6ff"/>
    </svg></a>
  </main>
  <dialog id="card" aria-labelledby="ct">
    <canvas id="pic" width="300" height="200" aria-hidden="true"></canvas>
    <h2 id="ct"></h2><p id="cp"></p><button class="go" id="ok"></button><button id="alt"></button>
  </dialog>
  <dialog id="oops" aria-labelledby="ot"><h2 id="ot"></h2><p id="op"></p><button class="go" id="ob"></button></dialog>`,
);
