// Screens, navigation and shared game flow.
'use strict';

const prefs = {
  get(key, fallback) {
    try { const v = localStorage.getItem('edugame.' + key); return v === null ? fallback : JSON.parse(v); } catch (e) { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem('edugame.' + key, JSON.stringify(value)); } catch (e) { /* storage unavailable */ }
  },
};

const state = {
  lang: prefs.get('lang', 'es'),
  age: prefs.get('age', 'small'),
  stars: prefs.get('stars', 0),
  gameStars: prefs.get('gameStars', {}),
};

const app = document.getElementById('app');
const t = () => TEXT[state.lang];
const say = (text) => Sound.speak(text, t().voice);
const starIcon = () => ART.star;

function topbar({ back, repeat, progress }) {
  return `<div class="topbar">
    ${back ? `<button class="round-btn" id="back" aria-label="back">${back === 'home' ? ICONS.home : ICONS.back}</button>` : ''}
    ${repeat ? `<button class="round-btn" id="repeat" aria-label="repeat">${ICONS.speaker}</button>` : ''}
    <div class="spacer"></div>
    ${progress || ''}
    <div class="stars-count">${starIcon()}<span id="star-total">${state.stars}</span></div>
  </div>`;
}

// ---------------- Home ----------------
function showHome() {
  document.documentElement.lang = state.lang;
  document.title = t().appName;
  app.innerHTML = `${topbar({})}
    <div class="screen home">
      <div class="hero">
        <div class="title">${t().appName}</div>
        <button class="mascot" id="mascot" aria-label="Lúa">${owlSvg()}</button>
      </div>
      <div class="controls">
      <div class="chooser">
        <button class="chip ${state.lang === 'es' ? 'on' : ''}" data-lang="es">Español</button>
        <button class="chip ${state.lang === 'en' ? 'on' : ''}" data-lang="en">English</button>
      </div>
      <div class="chooser">
        <button class="chip ${state.age === 'small' ? 'on' : ''}" data-age="small">3-4 ${t().age.toLowerCase()}</button>
        <button class="chip ${state.age === 'big' ? 'on' : ''}" data-age="big">5-6 ${t().age.toLowerCase()}</button>
      </div>
      <div class="areas">
        <button class="area-btn math" data-area="math">${ICONS.numbers}${t().areas.math}</button>
        <button class="area-btn lang" data-area="lang">${ICONS.letters}${t().areas.lang}</button>
        <button class="area-btn logic" data-area="logic">${ICONS.logic}${t().areas.logic}</button>
      </div>
      </div>
    </div>`;
  app.querySelector('#mascot').addEventListener('click', () => say(t().welcome));
  app.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
    state.lang = b.dataset.lang; prefs.set('lang', state.lang); showHome(); say(t().welcome);
  }));
  app.querySelectorAll('[data-age]').forEach((b) => b.addEventListener('click', () => {
    state.age = b.dataset.age; prefs.set('age', state.age); Sound.tap(); showHome();
  }));
  app.querySelectorAll('[data-area]').forEach((b) => b.addEventListener('click', () => showArea(b.dataset.area)));
}

// ---------------- Area menu ----------------
function showArea(area) {
  const ids = AREA_GAMES[area][state.age];
  app.innerHTML = `${topbar({ back: 'home' })}
    <div class="screen menu">
      <div class="bubble">${t().areaIntro[area]}</div>
      ${ids.map((id) => `<button class="game-btn ${area}" data-game="${id}">
        <span class="icon">${GAMES[id].icon()}</span><span class="label">${t().games[id]}</span>
        <span class="mini-stars">${state.gameStars[id] ? '⭐ ' + state.gameStars[id] : ''}</span></button>`).join('')}
    </div>`;
  say(t().areaIntro[area]);
  app.querySelector('#back').addEventListener('click', showHome);
  app.querySelectorAll('[data-game]').forEach((b) => b.addEventListener('click', () => playGame(b.dataset.game)));
}

// ---------------- Game flow ----------------
function playGame(id) {
  const game = GAMES[id];
  let round = 0;
  let lastSpoken = '';
  let locked = false;

  const g = {
    lang: state.lang,
    age: state.age,
    stage: null,
    say,
    // Show `text` in the bubble and say `spoken` (defaults to the same text).
    prompt(text, spoken = text) {
      app.querySelector('#bubble').textContent = text;
      lastSpoken = spoken;
      say(spoken);
    },
    correct(el, message) {
      if (locked) return;
      locked = true;
      if (el) el.classList.add('good');
      Sound.good();
      say(message || pick(t().praise));
      addStar(id);
      round += 1;
      markProgress();
      setTimeout(() => (round >= game.rounds ? showReward(id) : nextRound()), 1600);
    },
    wrong(el) {
      if (locked || el.classList.contains('bad')) return;
      el.classList.add('bad');
      Sound.bad();
      say(pick(t().tryAgain));
    },
  };

  const progressDots = () => game.rounds > 1
    ? `<div class="progress">${Array.from({ length: game.rounds }, (_, i) => `<span class="${i < round ? 'done' : ''}"></span>`).join('')}</div>`
    : '';
  const markProgress = () => {
    const p = app.querySelector('.progress');
    if (p) p.outerHTML = progressDots();
    app.querySelector('#star-total').textContent = state.stars;
  };

  function nextRound() {
    locked = false;
    app.innerHTML = `${topbar({ back: true, repeat: true, progress: progressDots() })}
      <div class="screen game"><div class="bubble" id="bubble"></div><div class="stage" id="stage"></div></div>`;
    app.querySelector('#back').addEventListener('click', () => showArea(game.area));
    app.querySelector('#repeat').addEventListener('click', () => say(lastSpoken));
    g.stage = app.querySelector('#stage');
    game.round(g);
  }

  nextRound();
}

function addStar(gameId) {
  state.stars += 1;
  state.gameStars[gameId] = (state.gameStars[gameId] || 0) + 1;
  prefs.set('stars', state.stars);
  prefs.set('gameStars', state.gameStars);
}

function showReward(id) {
  const game = GAMES[id];
  const earned = game.rounds;
  app.innerHTML = `${topbar({ back: 'home' })}
    <div class="screen reward">
      <div class="mascot">${owlSvg()}</div>
      <div class="bubble">${game.rounds > 1 ? t().done : t().doneMemory}</div>
      <div class="stars-row">${Array.from({ length: Math.max(earned, 1) }, (_, i) => `<span style="animation-delay:${i * 0.15}s">${starIcon()}</span>`).join('')}</div>
      <button class="big-btn" id="again">${t().playAgain}</button>
    </div>`;
  Sound.win();
  setTimeout(() => say(game.rounds > 1 ? t().done : t().doneMemory), 600);
  confetti();
  app.querySelector('#back').addEventListener('click', () => showArea(game.area));
  app.querySelector('#again').addEventListener('click', () => playGame(id));
}

function confetti() {
  const box = document.getElementById('confetti');
  const colors = ['#ff4d4d', '#ffd23f', '#3d8bfd', '#2fbf71', '#9b5de5', '#ff7eb6'];
  for (let i = 0; i < 60; i++) {
    const c = document.createElement('i');
    c.style.left = Math.random() * 100 + 'vw';
    c.style.background = pick(colors);
    c.style.animationDuration = 1.8 + Math.random() * 1.8 + 's';
    c.style.animationDelay = Math.random() * 0.6 + 's';
    box.appendChild(c);
    setTimeout(() => c.remove(), 4500);
  }
}

// Android back button support (called from MainActivity).
window.onAndroidBack = () => {
  const back = app.querySelector('#back');
  if (back) { back.click(); return true; }
  return false;
};

showHome();
