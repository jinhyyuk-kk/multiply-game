// 문제 만들기와 채점. 화면과 무관한 순수 함수만 둡니다.
export const SMALL_TABLES = [2, 3, 4, 5, 6, 7, 8, 9];
export const BIG_TABLES = [11, 12, 13, 14, 15, 16, 17, 18, 19];
export const SQUARES = 'sq';
export const LAST_MULTIPLIER = 9;
export const LAST_SQUARE = 20;
export const SHUFFLED_COUNT = 10;

export function shuffle(list, rng = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function tableRows(table) {
  const isSquare = table === SQUARES;
  const last = isSquare ? LAST_SQUARE : LAST_MULTIPLIER;
  return Array.from({ length: last }, (_, i) => {
    const b = i + 1;
    const a = isSquare ? b : table;
    return { a, b, answer: a * b, isSquare };
  });
}

export function buildQuestions(table, mode, rng = Math.random) {
  const rows = tableRows(table);
  if (mode === 'order') return rows;
  const picked = shuffle(rows, rng).slice(0, SHUFFLED_COUNT);
  // 한 단은 9문제라 10문제를 채우려면 하나가 더 필요합니다. 같은 문제가 연달아 나오지는 않게 합니다.
  while (picked.length < SHUFFLED_COUNT) {
    const others = rows.filter((row) => row !== picked[picked.length - 1]);
    picked.push(others[Math.floor(rng() * others.length)]);
  }
  return picked;
}

// 실제로 헷갈릴 만한 오답: 한 칸 앞뒤, 옆 단의 값, 1이나 10 차이, 자리 바꿈.
export function wrongAnswers({ a, b, answer, isSquare }, count, rng = Math.random) {
  const likely = isSquare
    ? [(a - 1) ** 2, (a + 1) ** 2, a * (a - 1), a * (a + 1), a * 2]
    : [a * (b - 1), a * (b + 1), (a - 1) * b, (a + 1) * b];
  const swapped = Number(String(answer).split('').reverse().join(''));
  const possible = [answer - 1, answer + 1, answer - 10, answer + 10, answer + 2, a + b, swapped];
  const usable = (list) => [...new Set(list)].filter((n) => n > 0 && n !== answer);

  const first = shuffle(usable(likely), rng).slice(0, Math.ceil(count * 0.67));
  const rest = shuffle(usable([...likely, ...possible]).filter((n) => !first.includes(n)), rng);
  const out = [...first, ...rest].slice(0, count);
  for (let n = answer + 3; out.length < count; n++) if (!out.includes(n)) out.push(n);
  return out;
}

export function options(question, count, rng = Math.random) {
  return shuffle([question.answer, ...wrongAnswers(question, count - 1, rng)], rng);
}

export const scoreOf = (correct, total) => Math.round((correct / total) * 100);

export function cheer(score) {
  if (score === 100) return '우와, 백 점이야! 정말 대단해!';
  if (score >= 80) return '거의 다 맞았어! 백 점이 코앞이야!';
  if (score >= 50) return '이만큼이나 맞았네! 점점 잘하고 있어!';
  return '끝까지 풀다니 멋지다! 다음엔 더 잘할 수 있어!';
}
