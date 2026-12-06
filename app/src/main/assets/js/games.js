// Mini-game definitions. Each game renders one round at a time into `g.stage`
// and calls g.correct(el) / g.wrong(el). Difficulty depends on g.age ('small' = 3-4, 'big' = 5-6).
'use strict';

const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const firstLetter = (word) => stripAccents(word)[0].toUpperCase();

// Returns `count` distinct numbers in [min, max] including `answer`, shuffled.
function numberOptions(answer, count, min, max) {
  const set = new Set([answer]);
  while (set.size < count) set.add(rand(Math.max(min, answer - 3), Math.min(max, answer + 3)));
  return shuffle([...set]);
}

function thingsHtml(id, n) {
  return Array.from({ length: n }, () => `<div class="thing">${ART[id]}</div>`).join('');
}

function optionButtons(values, render = (v) => v) {
  return `<div class="options">${values.map((v) => `<button class="option" data-v="${v}">${render(v)}</button>`).join('')}</div>`;
}

// Wires up option buttons: the right one calls g.correct, the others g.wrong.
function bindOptions(g, answer) {
  g.stage.querySelectorAll('.option').forEach((b) => {
    b.addEventListener('click', () => (String(b.dataset.v) === String(answer) ? g.correct(b) : g.wrong(b)));
  });
}

const GAMES = {
  // ---------------- Maths ----------------
  count: {
    area: 'math', icon: () => ART.apple, rounds: 5,
    round(g) {
      const max = g.age === 'small' ? 5 : 10;
      const n = rand(1, max);
      const id = pick(COUNTABLE);
      const opts = numberOptions(n, g.age === 'small' ? 3 : 4, 1, max);
      g.stage.innerHTML = `<div class="scene">${thingsHtml(id, n)}</div>${optionButtons(opts)}`;
      g.prompt(howManyText(g.lang, id));
      // Tapping an object counts it out loud: 1, 2, 3...
      let counted = 0;
      g.stage.querySelectorAll('.thing').forEach((el) => el.addEventListener('click', () => {
        if (el.classList.contains('counted')) return;
        el.classList.add('counted');
        counted += 1;
        Sound.tap();
        g.say(String(counted));
      }));
      bindOptions(g, n);
    },
  },

  more: {
    area: 'math', icon: () => ART.balloon, rounds: 5,
    round(g) {
      const id = pick(COUNTABLE);
      const max = g.age === 'small' ? 6 : 9;
      const minGap = g.age === 'small' ? 2 : 1;
      let a, b;
      do { a = rand(1, max); b = rand(1, max); } while (Math.abs(a - b) < minGap);
      g.stage.innerHTML = `<div class="panels">
        <button class="panel" data-n="${a}">${thingsHtml(id, a)}</button>
        <button class="panel" data-n="${b}">${thingsHtml(id, b)}</button></div>`;
      g.prompt(TEXT[g.lang].whereMore(WORDS[id][g.lang][1]));
      const best = Math.max(a, b);
      g.stage.querySelectorAll('.panel').forEach((p) => p.addEventListener('click', () =>
        (Number(p.dataset.n) === best ? g.correct(p) : g.wrong(p))));
    },
  },

  add: {
    area: 'math', icon: () => ART.star, rounds: 5,
    round(g) {
      const id = pick(COUNTABLE);
      const total = g.age === 'small' ? 5 : MAX_SUM;
      const a = rand(1, total - 1);
      const b = rand(1, total - a);
      g.stage.innerHTML = `<div class="sum">
          <div class="group">${thingsHtml(id, a)}</div><div class="sign">+</div>
          <div class="group">${thingsHtml(id, b)}</div><div class="sign">=</div><div class="sign">?</div>
        </div>${optionButtons(numberOptions(a + b, 3, 1, total))}`;
      g.prompt(TEXT[g.lang].addQ(a, b));
      bindOptions(g, a + b);
    },
  },

  // ---------------- Language ----------------
  vowels: {
    area: 'lang', icon: () => ICONS.letters.replace('#fff', '#ff6b6b'), rounds: 5,
    round(g) {
      const all = ['A', 'E', 'I', 'O', 'U'];
      const target = pick(all);
      const shown = g.age === 'small'
        ? shuffle([target, ...shuffle(all.filter((v) => v !== target)).slice(0, 2)])
        : shuffle(all);
      // Older children also see lowercase letters.
      const lower = g.age === 'big' && Math.random() < 0.5;
      g.stage.innerHTML = `<div class="bubble" style="font-size:16vmin;padding:1vmin 8vmin">${lower ? target + ' ' + target.toLowerCase() : target}</div>
        ${optionButtons(shown, (v) => (lower ? v.toLowerCase() : v))}`;
      g.prompt(TEXT[g.lang].touchLetter(target), TEXT[g.lang].touchLetter(VOWEL_SPOKEN[g.lang][target]));
      bindOptions(g, target);
    },
  },

  first: {
    area: 'lang', icon: () => ART.sun, rounds: 5,
    round(g) {
      const pool = g.age === 'small' ? VOWEL_WORDS[g.lang] : LETTER_WORDS[g.lang];
      const id = pick(pool);
      const word = WORDS[id][g.lang][0];
      const answer = firstLetter(word);
      const letterPool = g.age === 'small'
        ? ['A', 'E', 'I', 'O', 'U']
        : [...new Set(LETTER_WORDS[g.lang].map((w) => firstLetter(WORDS[w][g.lang][0])))];
      const opts = shuffle([answer, ...shuffle(letterPool.filter((l) => l !== answer)).slice(0, 2)]);
      g.stage.innerHTML = `<div class="big-pic">${ART[id]}</div>${optionButtons(opts)}`;
      g.prompt(TEXT[g.lang].firstLetter(word));
      g.stage.querySelector('.big-pic').addEventListener('click', () => g.say(word));
      bindOptions(g, answer);
    },
  },

  // ---------------- Logic ----------------
  pattern: {
    area: 'logic', icon: () => shapeSvg('triangle', 'blue'), rounds: 5,
    round(g) {
      const shapes = shuffle(['circle', 'square', 'triangle', 'star', 'heart']);
      const colors = shuffle(Object.keys(SHAPE_COLORS));
      // Units the pattern is built from: AB for small children; ABC, AAB or ABB for older ones.
      const units = g.age === 'small' ? [[0, 1]] : [[0, 1, 2], [0, 0, 1], [0, 1, 1], [0, 1]];
      const unit = pick(units);
      const parts = [0, 1, 2].map((i) => ({ shape: shapes[i], color: colors[i] }));
      const length = g.age === 'small' ? 5 : 7;
      const seq = Array.from({ length }, (_, i) => parts[unit[i % unit.length]]);
      const answer = parts[unit[length % unit.length]];
      const key = (p) => `${p.shape}-${p.color}`;
      const distractors = parts.filter((p) => key(p) !== key(answer));
      distractors.push({ shape: shapes[3], color: colors[3] });
      const opts = shuffle([answer, ...distractors.slice(0, 2)]);
      g.stage.innerHTML = `<div class="pattern">
          ${seq.map((p) => `<div class="cell">${shapeSvg(p.shape, p.color)}</div>`).join('')}
          <div class="cell missing">?</div></div>
        <div class="options">${opts.map((p) => `<button class="option" data-v="${key(p)}">${shapeSvg(p.shape, p.color)}</button>`).join('')}</div>`;
      g.prompt(TEXT[g.lang].whatNext);
      g.stage.querySelectorAll('.option').forEach((b) => b.addEventListener('click', () => {
        if (b.dataset.v === key(answer)) {
          const missing = g.stage.querySelector('.missing');
          missing.classList.remove('missing');
          missing.innerHTML = shapeSvg(answer.shape, answer.color);
          g.correct(b);
        } else {
          g.wrong(b);
        }
      }));
    },
  },

  memory: {
    area: 'logic', icon: () => ART.heart, rounds: 1,
    round(g) {
      const pairs = g.age === 'small' ? 3 : 6;
      const cols = g.age === 'small' ? 3 : 4;
      const ids = shuffle(Object.keys(ART)).slice(0, pairs);
      const deck = shuffle([...ids, ...ids]);
      g.stage.innerHTML = `<div class="board" style="grid-template-columns:repeat(${cols},auto)">${deck.map((id) => `
        <button class="card" data-id="${id}"><div class="inner">
          <div class="face back">${owlSvg()}</div><div class="face front">${ART[id]}</div>
        </div></button>`).join('')}</div>`;
      g.prompt(TEXT[g.lang].findPairs);
      let open = [];
      let found = 0;
      let busy = false;
      g.stage.querySelectorAll('.card').forEach((card) => card.addEventListener('click', () => {
        if (busy || card.classList.contains('open') || card.classList.contains('matched')) return;
        card.classList.add('open');
        Sound.tap();
        g.say(WORDS[card.dataset.id][g.lang][0]);
        open.push(card);
        if (open.length < 2) return;
        const [a, b] = open;
        open = [];
        if (a.dataset.id === b.dataset.id) {
          a.classList.add('matched'); b.classList.add('matched');
          found += 1;
          if (found === pairs) setTimeout(() => g.correct(null, TEXT[g.lang].doneMemory), 500);
          else setTimeout(() => Sound.good(), 300);
        } else {
          busy = true;
          setTimeout(() => { a.classList.remove('open'); b.classList.remove('open'); busy = false; }, 1100);
        }
      }));
    },
  },
};

// Which games appear in each area, by age group.
const AREA_GAMES = {
  math: { small: ['count', 'more'], big: ['count', 'add'] },
  lang: { small: ['vowels', 'first'], big: ['vowels', 'first'] },
  logic: { small: ['pattern', 'memory'], big: ['pattern', 'memory'] },
};
