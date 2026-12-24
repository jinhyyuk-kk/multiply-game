// 직접 그린 SVG 그림들. 모두 장식이라 읽어 주는 기능에서는 숨깁니다.
const INK = '#3a2618';
const svg = (w, h, body, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${body}</svg>`;
const line = (d, color = INK, width = 5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const num = (x, y, text, size = 26, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" fill="${INK}" ${extra}>${text}</text>`;
const paper = (d, fill) => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;

export const times = svg(40, 40, line('M9 10C16 17 24 24 31 32M31 9C25 16 15 25 8 31', INK, 6.5), 'times');
export const ring = svg(40, 40, line('M22 5C10 4 4 13 5 22C6 32 16 36 25 34C35 31 37 20 33 12C30 7 24 4 17 6', '#c92f1d', 5), 'mark');
export const triangle = svg(40, 40, line('M20 6C15 15 9 25 5 34C15 33 26 34 36 33C31 24 26 15 19 6', '#a45a00', 5), 'mark');
export const back = svg(40, 40, line('M24 8C19 12 14 16 10 21C14 25 19 29 25 33M11 21C18 20 25 21 32 20', INK, 5.5));
export const erase = svg(48, 40, line('M16 7C27 6 35 7 43 7C44 16 43 25 43 33C34 34 25 33 16 33C11 29 7 24 4 20C8 15 12 11 16 7M23 14C27 18 31 22 35 27M35 14C31 18 27 22 23 27', INK, 4));
export const speaker = (on) => svg(48, 40,
  paper('M5 15L14 14L25 6L26 34L14 26L5 26Z', '#fffaf0') +
  (on ? line('M32 14C35 18 35 23 32 27M38 9C44 16 44 26 38 32', INK, 4) : line('M33 15C36 18 40 22 43 26M43 15C40 18 36 22 33 26', INK, 4)));

// 등에 사과를 지고 다니는 고슴도치
export function hedgehog(mood = 'plain') {
  const eye = mood === 'happy' ? line('M112 66C115 60 121 60 124 66', INK, 4.5) : `<ellipse cx="118" cy="65" rx="4.5" ry="5.5" fill="${INK}"/>`;
  const mouth = mood === 'happy'
    ? `<path d="M120 86C126 88 133 87 137 84C136 94 124 97 120 86Z" fill="#c92f1d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`
    : line('M122 88C127 92 133 91 137 87', INK, 4);
  return svg(170, 130,
    paper('M55 113C54 122 63 124 72 121L71 111ZM104 112C103 122 113 124 122 120L119 109Z', '#f3a85c') +
    `<path d="M100 32L88 34L84 18L73 32L58 20L55 37L38 31L41 48L22 48L32 62L13 69L29 77L15 91L33 93L28 109L46 105L52 116L102 113L118 50Z" fill="#8a4b25" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    line('M58 48L52 58M78 46L73 57M46 74L41 84M67 71L62 82M86 72L82 83M58 95L55 104M78 95L75 105', '#5d2f14', 4) +
    paper('M103 38C122 36 133 50 139 65C147 69 155 72 157 76C155 84 146 86 141 90C136 106 121 115 101 113C89 96 88 56 103 38Z', '#ffe0ad') +
    paper('M98 38C93 28 108 23 112 33C113 41 103 45 98 38Z', '#f3a85c') +
    `<ellipse cx="156" cy="75" rx="7" ry="6" fill="${INK}"/><ellipse cx="108" cy="82" rx="7" ry="5" fill="#ef7f5a"/>` + eye + mouth +
    paper('M54 25C44 19 38 5 50 3C56 2 58 5 60 5C64 2 74 2 74 12C74 21 66 28 54 25Z', '#e2492f') + line('M61 5C61 1 63 -1 66 -2', INK, 3.5), 'hedgehog');
}

export const modeIcon = {
  study: svg(110, 80,
    paper('M8 14L48 11L50 38L9 40Z', '#ffcb45') + paper('M58 12L101 14L99 39L59 37Z', '#fffaf0') +
    paper('M10 46L49 45L48 71L8 70Z', '#fffaf0') + paper('M58 44L100 46L102 71L59 72Z', '#a9cb6b') +
    num(29, 34, '2') + num(79, 35, '4') + num(29, 67, '6') + num(80, 68, '8')),
  order: svg(110, 80,
    paper('M4 47L34 45L35 74L5 75Z', '#fffaf0') + paper('M39 29L70 27L71 57L40 58Z', '#fffaf0') + paper('M75 9L105 8L106 38L76 39Z', '#fffaf0') +
    num(19, 70, '1') + num(55, 52, '2') + num(91, 33, '3')),
  shuffle: svg(110, 80,
    paper('M8 20L36 8L48 36L20 48Z', '#fffaf0') + paper('M66 5L98 14L89 44L59 35Z', '#fffaf0') + paper('M39 45L71 42L74 73L42 76Z', '#fffaf0') +
    num(28, 37, '3', 26, 'transform="rotate(-22 28 28)"') + num(78, 34, '1', 26, 'transform="rotate(16 78 25)"') + num(57, 68, '2', 26, 'transform="rotate(-5 57 60)"')),
};

const hand = paper('M72 42C70 36 78 33 81 39L87 53L99 51C106 51 108 57 106 63L103 77L81 78C76 72 70 66 67 61C67 56 73 55 77 60Z', '#ffe0ad');
export const styleIcon = {
  keypad: svg(110, 80, [1, 2, 3, 4, 5, 6].map((n, i) => {
    const x = 7 + (i % 3) * 34, y = 6 + Math.floor(i / 3) * 36;
    return paper(`M${x} ${y}L${x + 28} ${y + 1}L${x + 27} ${y + 31}L${x + 1} ${y + 30}Z`, '#fffaf0') + num(x + 14, y + 25, n);
  }).join('')),
  choice: svg(110, 80,
    paper('M5 7L50 8L49 35L6 36Z', '#fffaf0') + paper('M59 8L104 6L105 35L60 35Z', '#ffcb45') +
    paper('M6 44L50 43L49 73L5 72Z', '#fffaf0') + paper('M60 43L104 44L103 73L59 74Z', '#fffaf0') +
    num(28, 31, '12') + num(82, 31, '14') + num(28, 67, '16') + num(82, 67, '21') + hand),
  drag: svg(110, 80,
    `<path d="M62 6L104 5L105 36L61 37Z" fill="none" stroke="${INK}" stroke-width="3.5" stroke-dasharray="7 6"/>` +
    line('M34 34C38 22 46 18 55 20M48 14L56 20L49 27', INK, 4) +
    paper('M8 42L50 39L53 69L10 72Z', '#ffcb45') + num(28, 65, '14') + `<g transform="translate(-28 2)">${hand}</g>`),
};

// 선생님 도장
export function stamp() {
  let d = '';
  for (let i = 0; i <= 96; i++) {
    const t = (i / 96) * Math.PI * 2;
    const r = 104 + Math.abs(Math.sin(t * 8)) * 12;
    d += `${i ? 'L' : 'M'}${(120 + Math.cos(t) * r).toFixed(1)} ${(120 + Math.sin(t) * r).toFixed(1)}`;
  }
  const red = '#c92f1d';
  return `<svg class="stamp" viewBox="0 0 240 240" role="img" aria-label="참 잘했어요!">
    <filter id="ink" filterUnits="userSpaceOnUse" x="0" y="0" width="240" height="240"><feTurbulence type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="4" result="n"/>
      <feColorMatrix in="n" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -9 6.1" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in" result="s"/>
      <feDisplacementMap in="s" in2="n" scale="4"/></filter>
    <g filter="url(#ink)" fill="none" stroke="${red}"><path d="${d}Z" stroke-width="8" stroke-linejoin="round"/><circle cx="120" cy="120" r="92" stroke-width="3.5"/>
      <g fill="${red}" stroke="none" text-anchor="middle"><text x="120" y="112" font-size="66">참</text><text x="120" y="164" font-size="42">잘했어요!</text>
      <path d="M62 86l5 9 10 2-7 7 1 10-9-4-9 4 1-10-7-7 10-2zM178 86l5 9 10 2-7 7 1 10-9-4-9 4 1-10-7-7 10-2z"/></g></g></svg>`;
}
