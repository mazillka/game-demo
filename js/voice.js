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
const VOICES = [() => PHRASES, ...SAYS, () => HERO.slice(1).map((k) => ['word' + k, word(k), word(k)])];
