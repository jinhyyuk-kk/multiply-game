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

// 손으로 그린 작은 별과 하트. 칭찬할 때와 첫 화면 제목 옆에 씁니다.
export const star = svg(40, 40, paper('M20 4C22 10 24 13 26 15C30 15 34 15 37 17C33 20 30 23 29 25C30 29 31 33 31 36C27 34 23 32 20 30C17 32 13 35 9 36C10 32 11 28 11 25C8 22 5 19 3 17C7 15 11 15 14 15C16 12 18 8 20 4Z', '#fffaf0'), 'bit star');
export const heart = svg(40, 40, paper('M20 35C11 28 4 21 5 13C6 5 16 4 20 12C24 4 35 5 35 14C35 22 28 28 20 35Z', '#f07f5f'), 'bit heart');

// 머리에 사과를 이고 다니는 아기 고슴도치. 표정: plain(평소), happy(기쁨), cheer(응원)
export function hedgehog(mood = 'plain') {
  const eye = (x) => `<ellipse cx="${x}" cy="75" rx="7" ry="8.5" fill="${INK}"/><circle cx="${x + 2.4}" cy="71.5" r="2.9" fill="#fff"/><circle cx="${x - 2.4}" cy="78.5" r="1.4" fill="#fff"/>`;
  const eyes = mood === 'happy'
    ? line('M90 77C92 68 101 68 103 77M125 77C127 68 136 68 138 77', INK, 4.5)
    : `<g class="eyes">${eye(97)}${eye(131)}</g>`;
  const brows = mood === 'cheer' ? line('M89 63C92 60 96 59 100 60M128 60C132 59 136 60 139 63', INK, 3.2) : '';
  const mouth = mood === 'plain'
    ? line('M107 92C109 96 113 96 115 92C117 96 121 96 123 92', INK, 3.5)
    : `<path d="M106 92C111 94 119 94 124 92C123 105 107 105 106 92Z" fill="#c92f1d" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
  const skin = '#ffe0ad', pad = '#f3a85c';
  // 기쁠 때는 두 손을, 응원할 때는 한 손을 듭니다.
  const up = paper('M147 92C152 84 157 78 163 81C168 85 162 95 153 102Z', skin);
  const hands = mood === 'plain' ? paper('M93 109C93 102 105 102 105 109C105 117 93 117 93 109Z', skin) + paper('M124 109C124 102 136 102 136 109C136 117 124 117 124 109Z', skin)
    : up + (mood === 'happy' ? paper('M82 98C74 92 66 88 63 94C62 101 72 106 82 107Z', skin) : paper('M93 109C93 102 105 102 105 109C105 117 93 117 93 109Z', skin));
  return svg(170, 130,
    paper('M62 112C58 122 68 126 80 125C90 124 90 116 87 110Z', pad) + paper('M118 112C115 121 121 126 132 125C142 124 145 117 139 109Z', pad) +
    `<path d="M126 34C119 24 114 23 107 27C101 16 93 15 87 23C78 14 70 16 67 26C56 20 49 25 50 35C38 33 33 40 37 49C25 50 22 58 29 65C18 69 18 78 27 83C19 90 22 98 32 99C28 108 35 114 45 111C48 120 58 121 65 116L122 116C146 108 152 88 148 70C152 62 149 55 143 53C144 43 137 36 126 34Z" fill="#8a4b25" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    line('M62 38L57 47M46 54L41 62M61 62L56 70M43 80L38 87M60 87L55 95M52 103L48 108M86 35L82 42', '#5d2f14', 4) +
    paper('M76 52C70 42 82 34 89 42L90 52ZM137 50C139 39 153 42 150 53L144 60Z', pad) +
    paper('M81 58C88 49 96 53 102 47C108 54 115 49 121 47C127 53 135 50 142 57C154 68 155 87 148 98C140 112 126 116 113 116C97 116 82 111 76 97C70 84 72 68 81 58Z', skin) +
    `<ellipse cx="87" cy="91" rx="8" ry="5.5" fill="#f59a7c"/><ellipse cx="141" cy="91" rx="7.5" ry="5.5" fill="#f59a7c"/>` +
    eyes + brows + `<ellipse cx="115" cy="85" rx="6" ry="4.6" fill="${INK}"/><ellipse cx="113.5" cy="83.5" rx="1.8" ry="1.2" fill="#fff"/>` + mouth + hands +
    `<g class="apple">${paper('M97 31C86 27 81 11 93 8C98 6 101 9 103 9C107 7 118 7 118 18C118 27 109 35 97 31Z', '#e2492f') + paper('M106 5C109 -1 116 -2 120 0C118 6 112 8 106 5Z', '#a9cb6b') + line('M103 10C103 6 104 4 106 2', INK, 3.5)}</g>`, `hedgehog ${mood}`);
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
