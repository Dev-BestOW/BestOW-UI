// 성능 한도 — PR 이 base 보다 분명히 느려지면 CI 를 실패시킨다. 근거와 규칙: README.md "한도".
//
//   node perf/gate.mjs perf-results.json      (PERF_ALLOW_REGRESSION=true 면 알리기만 하고 통과)
//
// 러너마다 절대값이 1.7배까지 달라 절대 한도는 두지 않는다. 같은 job 에서 번갈아 잰 base 와만 비교한다.
import { readFileSync } from 'node:fs';

/** 중앙값 차이가 둘 다 넘어야 한다: abs(ms, CLS 는 점수)와 base 대비 비율 */
export const LIMITS = {
  interaction: { abs: 40, ratio: 0.2 },
  lcp: { abs: 200, ratio: 0.2 },
  tbt: { abs: 50, ratio: 0.3 },
  cls: { abs: 0.02, ratio: 0 },
};

export const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

/** 중앙값이 한도를 넘고, PR 의 가장 빠른 회차도 base 의 가장 느린 회차보다 느릴 때만 — 흔들림으로 실패하지 않게 */
export function isRegression(metric, pr, base) {
  const { abs, ratio } = LIMITS[metric];
  const before = median(base);
  const diff = median(pr) - before;
  return diff > abs && diff > before * ratio && Math.min(...pr) > Math.max(...base);
}

function* series(target) {
  for (const [name, values] of Object.entries(target.interactions)) yield [name, 'interaction', values];
  for (const [page, metrics] of Object.entries(target.pages)) {
    for (const [metric, values] of Object.entries(metrics)) yield [page, metric, values];
  }
}

/** 실패 사유 목록. base 가 없거나 base 에만 없는 항목(새 조작)은 비교하지 않는다 */
export function findRegressions(results) {
  const { pr, base } = results.targets;
  if (!base) return [];
  const current = new Map([...series(pr)].map(([name, metric, values]) => [`${name}\n${metric}`, values]));
  const found = [];
  for (const [name, metric, before] of series(base)) {
    const after = current.get(`${name}\n${metric}`);
    // base 에서는 됐는데 PR 에서 못 잰 것은 조작이 깨졌거나 지워진 것
    if (!after) found.push({ name, metric, base: median(before) });
    else if (isRegression(metric, after, before)) found.push({ name, metric, base: median(before), pr: median(after) });
  }
  return found;
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const found = findRegressions(JSON.parse(readFileSync(process.argv[2], 'utf8')));
  if (found.length === 0) console.log('성능 한도 통과');
  for (const r of found) console.log(`${r.name} (${r.metric}): base ${r.base} → PR ${r.pr ?? '측정 못 함'}`);
  if (found.length > 0 && process.env.PERF_ALLOW_REGRESSION !== 'true') process.exit(1);
}
