// All text shown or spoken to the children, in Spanish and English.
'use strict';

const WORDS = {
  // id: { es: [singular, plural, gender], en: [singular, plural] }
  apple:    { es: ['manzana', 'manzanas', 'f'], en: ['apple', 'apples'] },
  star:     { es: ['estrella', 'estrellas', 'f'], en: ['star', 'stars'] },
  fish:     { es: ['pez', 'peces', 'm'], en: ['fish', 'fish'] },
  balloon:  { es: ['globo', 'globos', 'm'], en: ['balloon', 'balloons'] },
  flower:   { es: ['flor', 'flores', 'f'], en: ['flower', 'flowers'] },
  sun:      { es: ['sol', 'soles', 'm'], en: ['sun', 'suns'] },
  moon:     { es: ['luna', 'lunas', 'f'], en: ['moon', 'moons'] },
  cloud:    { es: ['nube', 'nubes', 'f'], en: ['cloud', 'clouds'] },
  house:    { es: ['casa', 'casas', 'f'], en: ['house', 'houses'] },
  grapes:   { es: ['uva', 'uvas', 'f'], en: ['grapes', 'grapes'] },
  tree:     { es: ['árbol', 'árboles', 'm'], en: ['tree', 'trees'] },
  island:   { es: ['isla', 'islas', 'f'], en: ['island', 'islands'] },
  bear:     { es: ['oso', 'osos', 'm'], en: ['bear', 'bears'] },
  cat:      { es: ['gato', 'gatos', 'm'], en: ['cat', 'cats'] },
  car:      { es: ['coche', 'coches', 'm'], en: ['car', 'cars'] },
  heart:    { es: ['corazón', 'corazones', 'm'], en: ['heart', 'hearts'] },
  dice:     { es: ['dado', 'dados', 'm'], en: ['dice', 'dice'] },
  egg:      { es: ['huevo', 'huevos', 'm'], en: ['egg', 'eggs'] },
  umbrella: { es: ['paraguas', 'paraguas', 'm'], en: ['umbrella', 'umbrellas'] },
  orange:   { es: ['naranja', 'naranjas', 'f'], en: ['orange', 'oranges'] },
};

// Items that can be counted (plural reads naturally in both languages).
const COUNTABLE = ['apple', 'star', 'fish', 'balloon', 'flower', 'heart', 'car', 'cat'];

// Words used in the "first letter" game. The first group starts with a vowel.
const VOWEL_WORDS = {
  es: ['tree', 'star', 'island', 'bear', 'grapes'],       // árbol, estrella, isla, oso, uva
  en: ['apple', 'egg', 'island', 'orange', 'umbrella'],
};
const LETTER_WORDS = {
  es: ['sun', 'moon', 'fish', 'house', 'balloon', 'flower', 'cloud', 'cat', 'apple', 'dice', 'tree', 'star', 'island', 'bear', 'grapes', 'car', 'orange'],
  en: ['sun', 'moon', 'fish', 'house', 'balloon', 'flower', 'cloud', 'cat', 'dice', 'tree', 'bear', 'grapes', 'heart', 'star', 'apple', 'egg', 'umbrella'],
};

// How each vowel should be pronounced by the text-to-speech engine.
const VOWEL_SPOKEN = {
  es: { A: 'a', E: 'e', I: 'i', O: 'o', U: 'u' },
  en: { A: 'ay', E: 'ee', I: 'eye', O: 'oh', U: 'you' },
};

const SHAPE_NAMES = {
  es: { circle: 'círculo', square: 'cuadrado', triangle: 'triángulo', star: 'estrella', heart: 'corazón' },
  en: { circle: 'circle', square: 'square', triangle: 'triangle', star: 'star', heart: 'heart' },
};

const TEXT = {
  es: {
    appName: 'Aprende con Lúa',
    welcome: '¡Hola! Soy Lúa. ¿Jugamos?',
    age: 'Años',
    areas: { math: 'Números', lang: 'Letras', logic: 'Lógica' },
    areaIntro: { math: '¡Vamos a jugar con los números!', lang: '¡Vamos a jugar con las letras!', logic: '¡Vamos a pensar!' },
    games: {
      count: 'Cuenta y toca', more: '¿Dónde hay más?', add: 'Suma con dibujos',
      vowels: 'Las vocales', first: '¿Con qué empieza?',
      pattern: 'Completa la serie', memory: 'Parejas',
    },
    whereMore: (w) => `¿Dónde hay más ${w}?`,
    addQ: (a, b) => `¿Cuánto es ${a} más ${b}?`,
    touchLetter: (l) => `Toca la letra ${l}`,
    firstLetter: (w) => `¿Con qué letra empieza ${w}?`,
    whatNext: '¿Qué va después?',
    findPairs: 'Busca las parejas',
    praise: ['¡Muy bien!', '¡Genial!', '¡Lo has conseguido!', '¡Bravo!', '¡Fantástico!'],
    tryAgain: ['¡Casi! Prueba otra vez', 'Mmm, inténtalo de nuevo'],
    done: '¡Has ganado cinco estrellas! ¿Jugamos otra vez?',
    doneMemory: '¡Has encontrado todas las parejas!',
    playAgain: 'Otra vez',
    voice: 'es-ES',
  },
  en: {
    appName: 'Learn with Lua',
    welcome: "Hi! I'm Lua. Shall we play?",
    age: 'Years',
    areas: { math: 'Numbers', lang: 'Letters', logic: 'Logic' },
    areaIntro: { math: "Let's play with numbers!", lang: "Let's play with letters!", logic: "Let's think!" },
    games: {
      count: 'Count and tap', more: 'Where are there more?', add: 'Picture sums',
      vowels: 'Vowels', first: 'What does it start with?',
      pattern: 'Finish the pattern', memory: 'Pairs',
    },
    howMany: (w) => `How many ${w} are there?`,
    whereMore: (w) => `Where are there more ${w}?`,
    addQ: (a, b) => `What is ${a} plus ${b}?`,
    touchLetter: (l) => `Touch the letter ${l}`,
    firstLetter: (w) => `What letter does ${w} start with?`,
    whatNext: 'What comes next?',
    findPairs: 'Find the pairs',
    praise: ['Well done!', 'Great!', 'You did it!', 'Super!', 'Fantastic!'],
    tryAgain: ['Almost! Try again', 'Hmm, have another go'],
    done: 'You won five stars! Play again?',
    doneMemory: 'You found all the pairs!',
    playAgain: 'Again',
    voice: 'en-US',
  },
};

// Spanish counting questions need the right gender: "¿Cuántas manzanas?" vs "¿Cuántos peces?".
function howManyText(lang, id) {
  if (lang === 'es') {
    const [, plural, gender] = WORDS[id].es;
    return `¿${gender === 'f' ? 'Cuántas' : 'Cuántos'} ${plural} hay?`;
  }
  return TEXT.en.howMany(WORDS[id].en[1]);
}

// ---------------- Recorded voice ----------------
// Every sentence the game says has a recorded clip in assets/audio/<lang>/<key>.ogg,
// where <key> is voiceKey(sentence). voiceLines() lists every sentence, so that
// tools/voice/ can check and generate the clips. Keep it in sync with games.js.

// "¿Cuántas manzanas hay?" -> "cuantas-manzanas-hay"
function voiceKey(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

// Largest sum in the "Picture sums" game.
const MAX_SUM = 10;

function voiceLines(lang) {
  const T = TEXT[lang];
  const lines = [
    T.welcome, T.whatNext, T.findPairs, T.done, T.doneMemory,
    ...Object.values(T.areaIntro), ...T.praise, ...T.tryAgain,
  ];
  for (let n = 1; n <= MAX_SUM; n++) lines.push(String(n));
  for (const id of COUNTABLE) {
    lines.push(howManyText(lang, id));
    lines.push(T.whereMore(WORDS[id][lang][1]));
  }
  for (let a = 1; a < MAX_SUM; a++) {
    for (let b = 1; a + b <= MAX_SUM; b++) lines.push(T.addQ(a, b));
  }
  for (const v of Object.keys(VOWEL_SPOKEN[lang])) lines.push(T.touchLetter(VOWEL_SPOKEN[lang][v]));
  for (const id of Object.keys(WORDS)) lines.push(WORDS[id][lang][0]);
  for (const id of new Set([...VOWEL_WORDS[lang], ...LETTER_WORDS[lang]])) lines.push(T.firstLetter(WORDS[id][lang][0]));
  return [...new Set(lines)];
}
