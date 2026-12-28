import { SMALL_TABLES, BIG_TABLES, SQUARES, tableRows, buildQuestions, options, scoreOf, cheer } from './logic.js';
import { bestOf, saveBest, soundOn, toggleSound } from './store.js';
import { enableDrag } from './drag.js';
import { onTap } from './tap.js';
import { play } from './sound.js';
import * as draw from './drawings.js';

const app = document.getElementById('app');
const live = document.getElementById('live');
const $ = (selector) => app.querySelector(selector);
const $$ = (selector) => [...app.querySelectorAll(selector)];

const MODES = { study: '외우기', order: '차례대로 풀기', shuffle: '섞어서 풀기' };
const STYLES = { keypad: '숫자 누르기', choice: '넷 중에 고르기', drag: '카드 끌어다 놓기' };
const PRAISE = ['딩동댕! 맞았어!', '정답! 잘했어!', '맞았어! 최고야!', '바로 그거야!'];
const COMFORT = ['괜찮아, 정답을 같이 볼까?', '아까워! 정답은 이거야.', '괜찮아, 이렇게 기억하자.'];
const HELLO = ['몇 단을 해 볼까?', '간지러워, 히히!', '오늘도 만나서 반가워!', '천천히 해도 괜찮아!', '사과 먹고 힘내자!'];
const PRAISE_MS = 1400;
const DOUBLE_TAP_MS = 350;

let nextTimer = 0;   // 다음 문제로 넘어가는 예약
let tapTimer = 0;    // 두 번 톡 막기를 푸는 예약
let moreOpen = false; // 11~19단과 제곱수를 펼쳤는지
let onKey = null;    // 키패드 화면에서만 쓰는 자판 입력

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const nameOf = (table) => (table === SQUARES ? '제곱수' : `${table}단`);
const squared = (n) => `${n}<sup>2</sup>`;
const product = (q) => `<span class="sr">${q.a} 곱하기 ${q.b}</span><span class="nowrap" aria-hidden="true">${q.a}${draw.times}${q.b}</span>`;

function topBar(title, backTo) {
  return `<header class="top">
    ${backTo === null ? '<span class="corner"></span>' : `<a class="corner" href="${backTo}" aria-label="뒤로 가기">${draw.back}</a>`}
    <h1>${title}</h1>
    <button class="corner sound" type="button" aria-label="소리" aria-pressed="${soundOn()}">${draw.speaker(soundOn())}<small>${soundOn() ? '켜짐' : '꺼짐'}</small></button>
  </header>`;
}

function show(className, html) {
  clearTimeout(nextTimer);
  onKey = null;
  app.className = className;
  app.innerHTML = html;
  $('.sound')?.addEventListener('click', (event) => {
    toggleSound();
    const button = event.currentTarget;
    button.setAttribute('aria-pressed', soundOn());
    button.innerHTML = `${draw.speaker(soundOn())}<small>${soundOn() ? '켜짐' : '꺼짐'}</small>`;
    play('right');
  });
}

// 축하할 때 흩어지는 별과 하트. 위치와 움직임은 style.css에서 정합니다.
const sprinkle = (count) => `<span class="sprinkle" aria-hidden="true">${Array.from({ length: count }, (_, i) => (i % 2 ? draw.heart : draw.star)).join('')}</span>`;

/* ---------- 고르는 화면 ---------- */

function home() {
  const tile = (table) => {
    const best = bestOf(table);
    return `<a class="tile" href="#/${table}"><span><b>${table}</b>단</span>${best === null ? '' : `<small>최고 ${best}점</small>`}${best === 100 ? draw.star : ''}</a>`;
  };
  const best = bestOf(SQUARES);
  const more = `<section><h2>11~19단</h2><div class="tiles big-tables">${BIG_TABLES.map(tile).join('')}</div></section>
    <section><a class="squares" href="#/${SQUARES}"><span class="squares-name">제곱수${best === null ? '' : `<small>최고 ${best}점</small>`}</span><b>${squared(1)}~${squared(20)}</b></a></section>`;
  show('home', `${topBar(`<span class="cut">구</span><span class="cut">구</span><span class="cut">단</span>`, null)}
    <div class="hello"><button class="pet" type="button" aria-label="고슴도치 톡 누르기">${draw.hedgehog()}</button><p class="bubble">${HELLO[0]}</p></div>
    <section><h2>2~9단</h2><div class="tiles small-tables">${SMALL_TABLES.map(tile).join('')}</div></section>
    <div id="rest">${moreOpen ? more : '<section><button class="button" id="more" type="button">더 보기</button></section>'}</div>`);
  let said = 0;
  $('.pet').addEventListener('click', (event) => {
    said = (said + 1) % HELLO.length;
    $('.bubble').textContent = HELLO[said];
    live.textContent = HELLO[said];
    const pet = event.currentTarget;
    pet.classList.remove('hop');
    void pet.offsetWidth; // 연달아 눌러도 매번 처음부터 뛰게 합니다.
    pet.classList.add('hop');
    play('tap');
  });
  $('#more')?.addEventListener('click', () => {
    moreOpen = true; // 다른 단을 보고 돌아와도 펼쳐 둡니다. 새로 열면 다시 접힙니다.
    $('#rest').innerHTML = more;
    $('#rest .tile').focus({ preventScroll: true });
  });
}

function menu(title, backTo, items, icons, hrefOf) {
  show('menu', `${topBar(title, backTo)}<nav>${Object.entries(items).map(([key, label]) =>
    `<a class="big-choice ${key}" href="${hrefOf(key)}">${icons[key]}<span>${label}</span></a>`).join('')}</nav>`);
}

function study(table) {
  const cards = tableRows(table).map((q) => `<li>${q.isSquare ? `<span class="power">${squared(q.a)}</span>` : ''}
    <span class="sum">${product(q)} = <b>${q.answer}</b></span></li>`).join('');
  show('study', `${topBar(nameOf(table), `#/${table}`)}<ol class="cards ${table === SQUARES ? 'of-squares' : ''}">${cards}</ol>
    <a class="button main" href="#/${table}/order">문제 풀러 가기</a>`);
}

/* ---------- 문제 풀기 ---------- */

// 화면이 바뀐 직후의 두 번째 톡이 새로 나온 버튼까지 누르지 않게 잠깐 막습니다.
function ignoreDoubleTap() {
  const box = $('.answers');
  clearTimeout(tapTimer);
  box.style.pointerEvents = 'none';
  tapTimer = setTimeout(() => { box.style.pointerEvents = ''; }, DOUBLE_TAP_MS);
}

function startQuiz({ table, mode, style, questions = buildQuestions(table, mode), isRetry = false }) {
  const quiz = { table, mode, style, questions, isRetry, marks: [], wrong: [] };
  ask(quiz);
}

function ask(quiz) {
  const index = quiz.marks.length;
  const q = quiz.questions[index];
  const total = quiz.questions.length;
  const marks = quiz.questions.map((_, i) => `<i>${i < index ? (quiz.marks[i] ? draw.ring : draw.triangle) : ''}</i>`).join('');
  const blankTag = quiz.style === 'drag' ? 'button type="button"' : 'span';

  show(`quiz ${quiz.style}`, `${topBar(`${nameOf(quiz.table)} <small>${index + 1} / ${total}</small>`, `#/${quiz.table}/${quiz.mode}`)}
    <div class="marks" aria-hidden="true">${marks}</div>
    <div class="question">
      ${q.isSquare ? `<p class="power">${squared(q.a)}</p>` : ''}
      <p class="sum">${product(q)} = <${blankTag} class="blank" aria-label="빈칸"></${blankTag.split(' ')[0]}></p>
    </div>
    <div class="answers"></div>`);
  live.textContent = `${q.a} 곱하기 ${q.b}는?`;

  let done = false;
  const answer = (value) => {
    if (done) return;
    done = true;
    grade(quiz, q, value);
  };
  ({ keypad: askKeypad, choice: askChoice, drag: askDrag })[quiz.style](q, answer);
  ignoreDoubleTap();
}

function askChoice(q, answer) {
  $('.answers').innerHTML = options(q, 4).map((n) => `<button class="card" type="button">${n}</button>`).join('');
  for (const button of $$('.card')) button.addEventListener('click', () => answer(Number(button.textContent)));
}

function askKeypad(q, answer) {
  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button class="card" type="button" data-key="${n}">${n}</button>`).join('');
  $('.answers').innerHTML = `${digits}<button class="card erase" type="button" data-key="Backspace" aria-label="지우기">${draw.erase}</button>
    <button class="card" type="button" data-key="0">0</button><button class="card ok" type="button" data-key="Enter" disabled>확인</button>`;
  let typed = '';
  const press = (key) => {
    if (/^\d$/.test(key)) { if (typed.length < 3) typed += key; }
    else if (key === 'Backspace') typed = typed.slice(0, -1);
    else if (key === 'Enter') { if (typed) answer(Number(typed)); return; }
    else return;
    play('tap');
    $('.blank').textContent = typed;
    $('.ok').disabled = typed === '';
  };
  for (const button of $$('[data-key]')) button.addEventListener('click', (event) => {
    if (event.detail) button.blur(); // 눌러서 입력한 뒤 자판 Enter를 치면 숫자가 또 들어가지 않게 합니다.
    press(button.dataset.key);
  });
  onKey = (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    // 버튼에 초점이 있을 때의 Enter는 그 버튼을 누르는 것으로 둡니다.
    if (event.key === 'Enter' && document.activeElement?.matches('a, button')) return;
    if (/^\d$/.test(event.key)) document.activeElement?.blur();
    if (event.key === 'Backspace' || event.key === 'Enter') event.preventDefault();
    press(event.key);
  };
}

function askDrag(q, answer) {
  const box = $('.answers');
  box.innerHTML = options(q, 6).map((n) => `<button class="card" type="button" data-value="${n}" aria-pressed="false">${n}</button>`).join('');
  enableDrag({
    cards: $$('.card'),
    blank: $('.blank'),
    onDrop: answer,
    onHint: () => box.animate?.([{ transform: 'none' }, { transform: 'translateY(-10px)' }, { transform: 'none' }], { duration: 300 }),
  });
}

function grade(quiz, q, value) {
  const isRight = value === q.answer;
  onKey = null;
  quiz.marks.push(isRight);
  if (!isRight && !quiz.wrong.includes(q)) quiz.wrong.push(q);
  $$('.marks i')[quiz.marks.length - 1].innerHTML = isRight ? draw.ring : draw.triangle;

  const blank = $('.blank');
  blank.textContent = q.answer;
  blank.classList.add('filled');
  blank.disabled = true;
  const words = pick(isRight ? PRAISE : COMFORT);
  $('.answers').classList.add('covered');
  $('.answers').innerHTML = `<div class="feedback ${isRight ? 'right' : 'wrong'}">
    <div class="who">${draw.hedgehog(isRight ? 'happy' : 'cheer')}${isRight ? draw.ring + sprinkle(6) : draw.triangle}</div>
    <p>${words}</p>
    ${isRight ? '' : `<p class="sum">${product(q)} = <b>${q.answer}</b></p><button class="button main" type="button">다음</button>`}</div>`;
  ignoreDoubleTap();
  live.textContent = `${words} ${q.a} 곱하기 ${q.b}는 ${q.answer}`;
  play(isRight ? 'right' : 'wrong');

  const next = () => (quiz.marks.length < quiz.questions.length ? ask(quiz) : result(quiz));
  if (isRight) nextTimer = setTimeout(next, PRAISE_MS);
  else {
    // 정답을 천천히 볼 수 있게, 틀렸을 때는 아이가 직접 넘깁니다.
    const button = $('.feedback .button');
    onTap(button, next);
    button.focus({ preventScroll: true });
  }
}

/* ---------- 결과 ---------- */

function result(quiz) {
  const total = quiz.questions.length;
  const right = quiz.marks.filter(Boolean).length;
  const score = scoreOf(right, total);
  // 틀린 것만 다시 푼 점수는 전체 점수가 아니므로 최고 점수로 남기지 않습니다.
  const isNewBest = !quiz.isRetry && saveBest(quiz.table, score);
  const best = bestOf(quiz.table);

  show(`result${score === 100 ? ' perfect' : ''}`, `${topBar(quiz.isRetry ? `${nameOf(quiz.table)} 다시 풀기` : nameOf(quiz.table), `#/${quiz.table}/${quiz.mode}`)}
    <div class="sheet">
      ${score === 100 ? sprinkle(8) : ''}${draw.stamp()}
      <p class="score"><b>${score}</b>점<small>100점 만점</small></p>
      <dl><div>${draw.ring}<dt>맞은 개수</dt><dd>${right}</dd></div><div>${draw.triangle}<dt>틀린 개수</dt><dd>${total - right}</dd></div></dl>
      ${best === null ? '' : `<p class="best">${isNewBest ? '새로운 최고 점수!' : `${nameOf(quiz.table)} 최고 점수 ${best}점`}</p>`}
    </div>
    <div class="cheer">${draw.hedgehog('happy')}<p>${cheer(score)}</p></div>
    <div class="actions">
      ${quiz.wrong.length ? '<button class="button main" id="retry" type="button">틀린 것만 다시 풀기</button>' : ''}
      <button class="button" id="again" type="button">처음부터 다시</button>
      <a class="button" href="#/">다른 단 고르기</a>
    </div>`);
  live.textContent = `참 잘했어요! ${score}점. ${cheer(score)}`;
  window.scrollTo(0, 0);
  play('done');
  $('#retry')?.addEventListener('click', () => startQuiz({ ...quiz, questions: quiz.wrong, isRetry: true }));
  $('#again').addEventListener('click', () => startQuiz({ table: quiz.table, mode: quiz.mode, style: quiz.style }));
}

/* ---------- 주소(#/단/모드/방식)에 따라 화면 바꾸기 ---------- */

function route() {
  const [tableText, mode, style] = location.hash.replace(/^#\/?/, '').split('/');
  const table = tableText === SQUARES ? SQUARES : Number(tableText);
  live.textContent = '';
  window.scrollTo(0, 0);
  if (table !== SQUARES && !SMALL_TABLES.includes(table) && !BIG_TABLES.includes(table)) return home();
  if (!Object.hasOwn(MODES, mode ?? '')) return menu(nameOf(table), '#/', MODES, draw.modeIcon, (key) => `#/${table}/${key}`);
  if (mode === 'study') return study(table);
  if (!Object.hasOwn(STYLES, style ?? '')) return menu(`${nameOf(table)} <small>${MODES[mode]}</small>`, `#/${table}`, STYLES, draw.styleIcon, (key) => `#/${table}/${mode}/${key}`);
  startQuiz({ table, mode, style });
}

window.addEventListener('hashchange', route);
window.addEventListener('keydown', (event) => {
  // 꾹 누른 Enter가 정답 화면까지 넘기지 않게 합니다.
  if (event.key === 'Enter' && event.repeat) { event.preventDefault(); return; }
  onKey?.(event);
});
route();
