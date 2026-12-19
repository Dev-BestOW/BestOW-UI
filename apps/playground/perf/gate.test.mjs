import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findRegressions, isRegression } from './gate.mjs';

const target = (interactions, pages = {}) => ({ interactions, pages });
const results = (pr, base) => ({ targets: { pr, base } });

test('12/4 Combobox 개선을 거꾸로 돌리면 회귀로 잡는다 (CI 실측값)', () => {
  assert.ok(isRegression('interaction', [288, 272, 272, 280, 288], [232, 216, 208, 208, 216]));
});

test('코드가 같은데 중앙값만 튄 실행은 회차 범위가 겹쳐 통과한다 (12/11 CI 실측값)', () => {
  assert.equal(isRegression('interaction', [264, 272, 280, 216, 256], [216, 216, 256, 216, 232]), false);
});

test('범위가 겹치지 않아도 차이가 작으면 통과한다', () => {
  assert.equal(isRegression('interaction', [96, 96, 96], [72, 72, 72]), false); // 40ms 이하
  assert.equal(isRegression('interaction', [460, 460, 460], [400, 400, 400]), false); // 20% 이하
});

test('지표마다 한도가 다르다', () => {
  assert.ok(isRegression('lcp', [900, 900, 900], [650, 650, 650]));
  assert.equal(isRegression('lcp', [840, 840, 840], [650, 650, 650]), false);
  assert.ok(isRegression('tbt', [110, 110, 110], [40, 40, 40]));
  assert.ok(isRegression('cls', [0.05, 0.05, 0.05], [0, 0, 0]));
});

test('base 가 없거나 새 조작은 비교하지 않고, PR 에서 사라진 조작은 실패다', () => {
  assert.deepEqual(findRegressions({ targets: { pr: target({ a: [100] }) } }), []);
  assert.deepEqual(findRegressions(results(target({ a: [100], new: [900] }), target({ a: [100] }))), []);
  assert.deepEqual(findRegressions(results(target({}), target({ a: [100] }))), [
    { name: 'a', metric: 'interaction', base: 100 },
  ]);
});

test('로딩 지표도 쪽마다 본다', () => {
  const page = (lcp) => target({}, { 'site /': { lcp, cls: [0], tbt: [40] } });
  assert.deepEqual(findRegressions(results(page([900]), page([650]))), [
    { name: 'site /', metric: 'lcp', base: 650, pr: 900 },
  ]);
});
