import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../public/logic.js';

const ALL = [...L.SMALL_TABLES, ...L.BIG_TABLES, L.SQUARES];

test('단은 2~9, 11~19만 있다', () => {
  assert.deepEqual(L.SMALL_TABLES.concat(L.BIG_TABLES), [2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19]);
});

test('순서대로: ×1부터 차례로, 답이 맞다', () => {
  for (const t of L.SMALL_TABLES.concat(L.BIG_TABLES)) {
    const qs = L.buildQuestions(t, 'order');
    assert.deepEqual(qs.map((q) => q.b), [1,2,3,4,5,6,7,8,9]);
    assert.ok(qs.every((q) => q.a === t && q.answer === t * q.b));
  }
  assert.deepEqual(L.buildQuestions('sq', 'order').map((q) => q.answer), Array.from({ length: 20 }, (_, i) => (i + 1) ** 2));
});

test('섞어서: 항상 10문제, 연달아 같은 문제 없음', () => {
  for (const t of ALL) for (let n = 0; n < 300; n++) {
    const qs = L.buildQuestions(t, 'shuffle');
    assert.equal(qs.length, 10);
    assert.equal(new Set(qs.map((q) => q.b)).size, t === 'sq' ? 10 : 9);
    for (let i = 1; i < 10; i++) assert.notEqual(qs[i].b, qs[i - 1].b);
  }
});

test('보기: 정답 하나, 중복 없음, 모두 양수', () => {
  for (const t of ALL) for (const q of L.tableRows(t)) for (const count of [4, 6]) for (let n = 0; n < 50; n++) {
    const o = L.options(q, count);
    assert.equal(o.length, count);
    assert.equal(new Set(o).size, count);
    assert.equal(o.filter((x) => x === q.answer).length, 1);
    assert.ok(o.every((x) => Number.isInteger(x) && x > 0));
  }
});

test('보기: 정답 위치가 고르게 섞인다', () => {
  const seen = [0, 0, 0, 0];
  const q = L.tableRows(7)[2];
  for (let n = 0; n < 4000; n++) seen[L.options(q, 4).indexOf(21)]++;
  assert.ok(seen.every((c) => c > 800 && c < 1200), seen.join());
});

test('점수와 응원', () => {
  assert.equal(L.scoreOf(8, 9), 89);
  assert.equal(L.scoreOf(0, 10), 0);
  assert.equal(L.scoreOf(20, 20), 100);
  assert.match(L.cheer(0), /다음엔 더 잘할 수 있어!/);
  assert.equal(new Set([0, 50, 80, 100].map(L.cheer)).size, 4);
});
