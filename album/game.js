/* Альбом: наліпка за кожен уперше пройдений рівень. Скільки їх, знає earned() зі shared/common.js */
// порядок не міняти: наліпка номер п'ять у дитини має лишитися тією самою; нові дописувати в кінець
const ORDER = `
animals bear
zoo cat
birds chick
garden tomato
clothes hat
toys ball
bugs ladybird
water fish
sea shark
food apple
home cup
transport car
nature sun
animals hare
zoo dog
birds duck
garden cucumber
clothes scarf
toys block
bugs butterfly
water frog
sea dolphin
food banana
home chair
transport bus
nature moon
animals fox
zoo cow
birds owl
garden grapes
clothes mitten
toys stacking rings
bugs bee
water turtle
sea seahorse
food carrot
home lamp
transport plane
nature cloud
animals elephant
zoo horse
birds penguin
garden orange
clothes T-shirt
toys drum
bugs ant
water crab
sea seal
food strawberry
home clock
transport ship
nature tree
animals lion
zoo monkey
birds parrot
garden lemon
clothes trousers
toys spinning top
bugs grasshopper
water whale
sea squid
food watermelon
home key
transport bicycle
nature flower
animals pig
zoo panda
birds flamingo
garden cherry
clothes dress
toys kite
bugs dragonfly
water octopus
sea shrimp
food bread
home umbrella
transport train
nature mushroom
animals sheep
zoo tiger
birds rooster
garden pear
clothes boot
toys balloon
bugs stag beetle
water jellyfish
sea pufferfish
food cheese
home book
transport rocket
nature rainbow
animals mouse
zoo giraffe
birds eagle
garden cabbage
clothes sock
toys robot
bugs caterpillar
water starfish
sea stingray
food ice cream
home bed
transport hot-air balloon
nature snowflake
`
  .trim()
  .split('\n')
  .map((s) => [s.split(' ')[0], s.slice(s.indexOf(' ') + 1)]);
// звичайні зібрано: далі ті самі друзі золоті, а потім веселкові, доки вистачить рівнів
const PLAIN = ORDER.length;
for (let i = 0; ORDER.length < STICKERS; i++) ORDER.push(ORDER[i]);
const have = earned(),
  seen = +read('veselka-seen') || 0;
document.documentElement.lang = tr('uk', 'en');
document.title = document.querySelector('h1').textContent = tr('Мої наліпки', 'My Stickers');
$('hub').setAttribute('aria-label', tr('Усі ігри', 'All games'));
$('snd').setAttribute('aria-label', tr('Звук', 'Sound'));
$('count').textContent = have
  ? tr(`Зібрано ${have} зі ${STICKERS}`, `${have} of ${STICKERS} collected`)
  : tr(
      'Пройди рівень у будь-якій грі, і тут з’явиться перша наліпка!',
      'Finish a level in any game and your first sticker will be here!',
    );
ORDER.forEach(([set, name], i) => {
  const [uk, en, draw] = SETS[set].find((c) => c[1] == name),
    word = tr(uk, en),
    b = document.createElement('button'),
    c = document.createElement('canvas');
  c.width = c.height = 180;
  g = c.getContext('2d');
  g.lineCap = g.lineJoin = 'round';
  const gold = i >= PLAIN,
    bow = i >= PLAIN * 2;
  if (gold) {
    for (let k = 0; k < 12; k++)
      at(
        90,
        90,
        1.5,
        () => P('M-9 0 L0 -58 L9 0Z', bow ? ['#ff6f91', '#ffc62b', '#58b56c', '#6fb6ff'][k % 4] : '#ffd23f'),
        (k * TAU) / 12,
      );
    E(90, 90, 66, 66, bow ? '#c9b3f5' : '#ffe88a');
    E(90, 90, 58, 58, '#fff6cf');
  }
  at(90, 90, gold ? 1.1 : 1.5, draw);
  b.append(c);
  if (i < have) {
    b.setAttribute(
      'aria-label',
      (bow ? tr('веселкова наліпка: ', 'rainbow sticker: ') : gold ? tr('золота наліпка: ', 'golden sticker: ') : '') + word,
    );
    if (i >= seen) b.className = 'new';
    b.onclick = () => {
      if (!calm) c.animate([{ transform: 'none' }, { transform: 'scale(1.2) rotate(-6deg)' }, { transform: 'none' }], 350);
      tone(520, 0.12, 'sine', 0.08, 700);
      $('name').textContent = word[0].toUpperCase() + word.slice(1);
      say(word, true);
    };
  } else {
    b.disabled = true; // лише тінь: видно, що ще попереду
    b.setAttribute('aria-label', tr('ще не зібрано', 'not collected yet'));
  }
  $('page').append(b);
});
keep('veselka-seen', have);
// назад із гри: показуємо й нові наліпки
addEventListener('pageshow', (e) => e.persisted && location.reload());
