// Original hand-written SVG artwork. Every drawing uses a 100x100 viewBox.
'use strict';

const svg = (body, vb = '0 0 100 100') =>
  `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

const ART = {
  apple: svg(`
    <path d="M50 30 C30 18 10 32 14 56 C18 80 34 92 50 86 C66 92 82 80 86 56 C90 32 70 18 50 30Z" fill="#ff4d4d"/>
    <ellipse cx="32" cy="46" rx="6" ry="10" fill="#ff9a9a" transform="rotate(20 32 46)"/>
    <path d="M50 30 C50 22 52 14 56 8" stroke="#7a4a21" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M54 18 C64 6 80 10 82 14 C72 24 60 24 54 18Z" fill="#46b94a"/>`),
  star: svg(`
    <path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36Z" fill="#ffd23f" stroke="#f0a500" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="42" cy="50" r="4" fill="#3b2f63"/><circle cx="58" cy="50" r="4" fill="#3b2f63"/>
    <path d="M43 60 Q50 66 57 60" stroke="#3b2f63" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  fish: svg(`
    <path d="M76 50 L96 32 L94 68Z" fill="#ff8c42"/>
    <ellipse cx="46" cy="50" rx="36" ry="24" fill="#ffa552"/>
    <path d="M40 30 Q50 40 40 70" stroke="#ff8c42" stroke-width="4" fill="none"/>
    <circle cx="24" cy="44" r="6" fill="#fff"/><circle cx="23" cy="44" r="3" fill="#3b2f63"/>
    <path d="M12 56 Q16 58 20 56" stroke="#3b2f63" stroke-width="2.5" fill="none" stroke-linecap="round"/>`),
  balloon: svg(`
    <path d="M50 72 Q46 84 54 92 Q48 96 50 100" stroke="#888" stroke-width="2" fill="none"/>
    <ellipse cx="50" cy="38" rx="28" ry="33" fill="#b072ff"/>
    <path d="M45 70 L55 70 L50 76Z" fill="#8c4ce6"/>
    <ellipse cx="38" cy="26" rx="6" ry="10" fill="#d9b8ff" transform="rotate(25 38 26)"/>`),
  flower: svg(`
    <path d="M50 58 L50 96" stroke="#46b94a" stroke-width="6" stroke-linecap="round"/>
    <path d="M50 82 Q66 70 74 78 Q62 90 50 82Z" fill="#46b94a"/>
    <g fill="#ff7eb6"><circle cx="50" cy="20" r="14"/><circle cx="72" cy="36" r="14"/><circle cx="64" cy="60" r="14"/><circle cx="36" cy="60" r="14"/><circle cx="28" cy="36" r="14"/></g>
    <circle cx="50" cy="42" r="12" fill="#ffd23f"/>`),
  sun: svg(`
    <g stroke="#ffb703" stroke-width="7" stroke-linecap="round">
      <path d="M50 4 V16 M50 84 V96 M4 50 H16 M84 50 H96 M17 17 L25 25 M75 75 L83 83 M17 83 L25 75 M75 25 L83 17"/></g>
    <circle cx="50" cy="50" r="27" fill="#ffd23f"/>
    <circle cx="41" cy="46" r="3.5" fill="#3b2f63"/><circle cx="59" cy="46" r="3.5" fill="#3b2f63"/>
    <path d="M40 58 Q50 66 60 58" stroke="#3b2f63" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  moon: svg(`
    <path d="M62 8 A42 42 0 1 0 92 70 A34 34 0 1 1 62 8Z" fill="#ffe27a" stroke="#f0c330" stroke-width="3"/>
    <circle cx="38" cy="58" r="4" fill="#f0c330"/><circle cx="30" cy="38" r="3" fill="#f0c330"/>`),
  cloud: svg(`
    <g fill="#fff" stroke="#9cc9e6" stroke-width="3">
      <path d="M22 72 C8 72 6 52 20 50 C18 34 38 28 46 40 C52 24 76 26 76 46 C92 44 96 72 78 72Z"/></g>
    <circle cx="42" cy="58" r="3" fill="#3b2f63"/><circle cx="60" cy="58" r="3" fill="#3b2f63"/>`),
  house: svg(`
    <rect x="18" y="44" width="64" height="48" fill="#ffcf99" stroke="#c98a4b" stroke-width="3"/>
    <path d="M8 48 L50 12 L92 48Z" fill="#e85d5d" stroke="#b03a3a" stroke-width="3" stroke-linejoin="round"/>
    <rect x="42" y="64" width="16" height="28" fill="#8a5a3b"/>
    <rect x="24" y="54" width="12" height="12" fill="#9fdcff" stroke="#c98a4b" stroke-width="2"/>
    <rect x="64" y="54" width="12" height="12" fill="#9fdcff" stroke="#c98a4b" stroke-width="2"/>`),
  grapes: svg(`
    <path d="M50 16 Q52 8 58 4" stroke="#7a4a21" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M52 14 Q68 4 78 14 Q64 24 52 14Z" fill="#46b94a"/>
    <g fill="#8e44ad" stroke="#6c2d8a" stroke-width="2">
      <circle cx="36" cy="28" r="11"/><circle cx="58" cy="28" r="11"/><circle cx="26" cy="46" r="11"/><circle cx="47" cy="46" r="11"/>
      <circle cx="68" cy="46" r="11"/><circle cx="36" cy="64" r="11"/><circle cx="58" cy="64" r="11"/><circle cx="47" cy="82" r="11"/></g>`),
  tree: svg(`
    <rect x="42" y="56" width="16" height="40" rx="4" fill="#8a5a3b"/>
    <g fill="#46b94a"><circle cx="50" cy="28" r="22"/><circle cx="30" cy="46" r="18"/><circle cx="70" cy="46" r="18"/><circle cx="50" cy="52" r="16"/></g>
    <circle cx="36" cy="36" r="4" fill="#ff4d4d"/><circle cx="62" cy="30" r="4" fill="#ff4d4d"/><circle cx="66" cy="54" r="4" fill="#ff4d4d"/>`),
  island: svg(`
    <rect x="0" y="74" width="100" height="26" fill="#5cc8ff"/>
    <ellipse cx="50" cy="76" rx="38" ry="12" fill="#ffe0a3"/>
    <path d="M52 74 Q48 50 58 26" stroke="#8a5a3b" stroke-width="6" fill="none" stroke-linecap="round"/>
    <g fill="#46b94a"><path d="M58 26 Q40 12 24 22 Q42 22 58 26Z"/><path d="M58 26 Q76 10 90 22 Q74 22 58 26Z"/>
    <path d="M58 26 Q50 36 40 48 Q52 30 58 26Z"/><path d="M58 26 Q72 34 78 46 Q66 32 58 26Z"/></g>`),
  bear: svg(`
    <circle cx="24" cy="24" r="14" fill="#a0673a"/><circle cx="76" cy="24" r="14" fill="#a0673a"/>
    <circle cx="24" cy="24" r="7" fill="#e0a878"/><circle cx="76" cy="24" r="7" fill="#e0a878"/>
    <circle cx="50" cy="54" r="38" fill="#b87a47"/>
    <ellipse cx="50" cy="68" rx="18" ry="14" fill="#e0a878"/>
    <ellipse cx="50" cy="61" rx="7" ry="5" fill="#3b2f63"/>
    <circle cx="36" cy="46" r="4.5" fill="#3b2f63"/><circle cx="64" cy="46" r="4.5" fill="#3b2f63"/>
    <path d="M44 72 Q50 77 56 72" stroke="#3b2f63" stroke-width="3" fill="none" stroke-linecap="round"/>`),
  cat: svg(`
    <path d="M18 40 L16 8 L42 26Z" fill="#ffa552"/><path d="M82 40 L84 8 L58 26Z" fill="#ffa552"/>
    <circle cx="50" cy="56" r="36" fill="#ffb26b"/>
    <path d="M50 22 L46 34 M58 22 L56 32 M42 22 L40 32" stroke="#ff8c42" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="36" cy="52" rx="5" ry="7" fill="#3b2f63"/><ellipse cx="64" cy="52" rx="5" ry="7" fill="#3b2f63"/>
    <path d="M46 64 L54 64 L50 69Z" fill="#ff6b9a"/>
    <path d="M50 69 Q44 76 40 72 M50 69 Q56 76 60 72" stroke="#3b2f63" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M8 60 L30 64 M8 72 L30 68 M92 60 L70 64 M92 72 L70 68" stroke="#3b2f63" stroke-width="2" stroke-linecap="round"/>`),
  car: svg(`
    <path d="M10 66 L10 50 Q12 44 20 44 L30 44 L40 28 L70 28 L80 44 L88 46 Q92 48 92 54 L92 66Z" fill="#3d8bfd" stroke="#1f5fc4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M44 32 L54 32 L54 44 L36 44Z M58 32 L68 32 L76 44 L58 44Z" fill="#c8ecff"/>
    <circle cx="28" cy="68" r="11" fill="#3b2f63"/><circle cx="28" cy="68" r="4.5" fill="#ccc"/>
    <circle cx="74" cy="68" r="11" fill="#3b2f63"/><circle cx="74" cy="68" r="4.5" fill="#ccc"/>
    <rect x="84" y="50" width="6" height="5" rx="2" fill="#ffd23f"/>`),
  heart: svg(`
    <path d="M50 88 C20 66 6 50 10 30 C14 12 38 8 50 26 C62 8 86 12 90 30 C94 50 80 66 50 88Z" fill="#ff4d6d" stroke="#d6264a" stroke-width="3"/>
    <ellipse cx="30" cy="32" rx="6" ry="9" fill="#ff9aab" transform="rotate(-30 30 32)"/>`),
  dice: svg(`
    <rect x="12" y="12" width="76" height="76" rx="16" fill="#fff" stroke="#3b2f63" stroke-width="4"/>
    <g fill="#ff4d4d"><circle cx="32" cy="32" r="7"/><circle cx="68" cy="32" r="7"/><circle cx="50" cy="50" r="7"/><circle cx="32" cy="68" r="7"/><circle cx="68" cy="68" r="7"/></g>`),
  egg: svg(`
    <path d="M50 8 C24 8 14 50 18 66 C22 84 36 94 50 94 C64 94 78 84 82 66 C86 50 76 8 50 8Z" fill="#fff6e0" stroke="#e0c896" stroke-width="3"/>
    <ellipse cx="36" cy="40" rx="6" ry="12" fill="#fff" transform="rotate(15 36 40)"/>`),
  umbrella: svg(`
    <path d="M50 50 L50 84 Q50 94 40 92 Q34 90 34 84" stroke="#3b2f63" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M6 52 Q8 14 50 12 Q92 14 94 52 Q84 44 72 52 Q62 42 50 52 Q38 42 28 52 Q16 44 6 52Z" fill="#ff6b6b" stroke="#c94040" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 12 Q36 28 28 52 M50 12 Q64 28 72 52" stroke="#c94040" stroke-width="2.5" fill="none"/>`),
  orange: svg(`
    <circle cx="50" cy="56" r="36" fill="#ff9f1c"/>
    <g fill="#e88700"><circle cx="38" cy="50" r="1.8"/><circle cx="58" cy="44" r="1.8"/><circle cx="64" cy="64" r="1.8"/><circle cx="44" cy="70" r="1.8"/></g>
    <ellipse cx="34" cy="42" rx="6" ry="9" fill="#ffc46b" transform="rotate(30 34 42)"/>
    <path d="M52 22 Q66 8 80 16 Q66 28 52 22Z" fill="#46b94a"/>`),
};

// Simple coloured shapes for the pattern game.
const SHAPE_COLORS = { red: '#ff4d4d', blue: '#3d8bfd', yellow: '#ffd23f', green: '#2fbf71', purple: '#9b5de5' };
function shapeSvg(shape, color) {
  const c = SHAPE_COLORS[color];
  const s = `fill="${c}" stroke="#3b2f63" stroke-width="3" stroke-linejoin="round"`;
  switch (shape) {
    case 'circle': return svg(`<circle cx="50" cy="50" r="40" ${s}/>`);
    case 'square': return svg(`<rect x="12" y="12" width="76" height="76" rx="8" ${s}/>`);
    case 'triangle': return svg(`<path d="M50 8 L92 88 L8 88Z" ${s}/>`);
    case 'star': return svg(`<path d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36Z" ${s}/>`);
    case 'heart': return svg(`<path d="M50 88 C20 66 6 50 10 30 C14 12 38 8 50 26 C62 8 86 12 90 30 C94 50 80 66 50 88Z" ${s}/>`);
  }
  return '';
}

// Lúa, the owl mascot (original character).
function owlSvg() {
  return svg(`
    <path d="M22 30 L16 6 L40 22Z" fill="#7b4fc9"/><path d="M78 30 L84 6 L60 22Z" fill="#7b4fc9"/>
    <ellipse cx="50" cy="58" rx="40" ry="40" fill="#8f63db"/>
    <ellipse cx="50" cy="72" rx="26" ry="24" fill="#e9dcff"/>
    <g stroke="#c9b6ec" stroke-width="2.5" fill="none" stroke-linecap="round">
      <path d="M40 66 q4 4 8 0 M52 66 q4 4 8 0 M36 76 q4 4 8 0 M48 76 q4 4 8 0 M58 76 q4 4 8 0 M44 86 q4 4 8 0"/></g>
    <circle cx="33" cy="42" r="17" fill="#fff"/><circle cx="67" cy="42" r="17" fill="#fff"/>
    <circle cx="35" cy="43" r="8" fill="#3b2f63"/><circle cx="65" cy="43" r="8" fill="#3b2f63"/>
    <circle cx="38" cy="40" r="3" fill="#fff"/><circle cx="68" cy="40" r="3" fill="#fff"/>
    <path d="M44 54 L56 54 L50 64Z" fill="#ff9f1c"/>
    <path d="M10 62 Q2 74 12 84 Q16 72 14 62Z" fill="#7b4fc9"/><path d="M90 62 Q98 74 88 84 Q84 72 86 62Z" fill="#7b4fc9"/>
    <circle cx="20" cy="58" r="5" fill="#ff9ec7" opacity="0.7"/><circle cx="80" cy="58" r="5" fill="#ff9ec7" opacity="0.7"/>`);
}

const ICONS = {
  back: svg(`<path d="M62 16 L28 50 L62 84" stroke="#3b2f63" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`),
  speaker: svg(`<path d="M14 38 H32 L54 18 V82 L32 62 H14Z" fill="#3b2f63"/>
    <path d="M66 34 Q76 50 66 66 M76 24 Q92 50 76 76" stroke="#3b2f63" stroke-width="7" fill="none" stroke-linecap="round"/>`),
  home: svg(`<path d="M10 50 L50 14 L90 50" stroke="#3b2f63" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M22 46 V86 H42 V64 H58 V86 H78 V46" fill="#3b2f63"/>`),
  numbers: svg(`<text x="50" y="72" font-size="62" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">123</text>`, '0 0 100 100'),
  letters: svg(`<text x="50" y="72" font-size="58" font-weight="900" text-anchor="middle" fill="#fff" font-family="sans-serif">Aa</text>`),
  logic: svg(`<g stroke="#fff" stroke-width="5" stroke-linejoin="round">
    <circle cx="28" cy="30" r="18" fill="#ffd23f"/><rect x="56" y="12" width="34" height="34" rx="5" fill="#ff6b6b"/>
    <path d="M28 56 L46 88 L10 88Z" fill="#3d8bfd"/><circle cx="73" cy="72" r="18" fill="#9b5de5"/></g>`),
};
