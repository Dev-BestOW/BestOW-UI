// measure.mjs 결과(JSON)로 PR 코멘트용 마크다운 표를 만든다. 결과에 base 가 있으면 PR 과 나란히 비교한다.
//
//   node perf/report.mjs perf-results.json > perf-report.md
//
// 실패 판정은 gate.mjs 가 한다(README.md "한도"). 표시:
//   ❌ 한도를 넘어 CI 가 실패함
//   ⚠️ 구글 "좋음" 기준을 넘음(상호작용 200ms, LCP 2,500ms, CLS 0.1, TBT 200ms)
//   🔺 base 보다 20% 넘게, 그리고 최소 차이(상호작용·TBT 20ms, LCP 200ms, CLS 0.02) 넘게 나빠짐
import { readFileSync } from 'node:fs';
import { findRegressions } from './gate.mjs';

/** perf.yml 의 코멘트 찾기와 같아야 한다 */
export const MARKER = '<!-- bestow-perf-report -->';

const GOOD = { interaction: 200, lcp: 2500, cls: 0.1, tbt: 200 };
const MIN_DIFF = { interaction: 20, lcp: 200, cls: 0.02, tbt: 20 };

const format = (metric, value) => {
  if (value === undefined) return '—';
  return metric === 'cls' ? value.toFixed(3) : `${Math.round(value).toLocaleString('en-US')} ms`;
};

function cell(metric, pr, base) {
  const marks = [];
  if (pr !== undefined && pr > GOOD[metric]) marks.push('⚠️');
  if (pr !== undefined && base !== undefined && pr - base > MIN_DIFF[metric] && pr > base * 1.2) marks.push('🔺');
  const delta =
    pr !== undefined && base !== undefined && pr !== base
      ? ` (${pr > base ? '+' : '−'}${format(metric, Math.abs(pr - base))})`
      : '';
  return `${format(metric, pr)}${delta} ${marks.join('')}`.trim();
}

export function buildReport(results) {
  const pr = results.targets.pr?.summary;
  const base = results.targets.base?.summary;
  if (!pr) throw new Error('결과에 pr 이 없어요');
  const { runs, cpuSlowdown } = results.meta;
  const lines = [
    MARKER,
    '## ⏱️ 성능 측정',
    '',
    `실험실 조건: CPU ${cpuSlowdown}배 느리게, 412×823, 로딩은 느린 모바일 네트워크. 회차 ${runs}번의 중앙값${base ? ', base 와 같은 기계에서 번갈아 측정' : ' (base 에 측정 도구가 없어 PR 만)'}.`,
    '⚠️ 구글 "좋음" 기준 넘음 · 🔺 base 보다 20% 넘게 나빠짐 · ❌ 한도 초과(Performance limits 실패).',
    '',
    '### 상호작용 (입력 → 다음 화면, 기준 200 ms)',
    '',
    base ? '| 조작 | PR | base |' : '| 조작 | PR |',
    base ? '|---|---|---|' : '|---|---|',
  ];
  for (const [name, value] of Object.entries(pr.interactions)) {
    const before = base?.interactions[name];
    lines.push(
      base
        ? `| ${name} | ${cell('interaction', value, before)} | ${format('interaction', before)} |`
        : `| ${name} | ${cell('interaction', value)} |`,
    );
  }
  const failed = findRegressions(results);
  lines.push(
    '',
    '### 페이지 로딩 (LCP 2,500 ms · CLS 0.1 · TBT 200 ms)',
    '',
    '| 쪽 | LCP | CLS | TBT |',
    '|---|---|---|---|',
  );
  for (const [page, value] of Object.entries(pr.pages)) {
    const before = base?.pages[page];
    lines.push(
      `| ${page} | ${cell('lcp', value.lcp, before?.lcp)} | ${cell('cls', value.cls, before?.cls)} | ${cell('tbt', value.tbt, before?.tbt)} |`,
    );
  }
  if (failed.length > 0) {
    lines.push('', '### ❌ 한도 초과', '');
    for (const r of failed) {
      const after = r.pr === undefined ? '측정 못 함' : format(r.metric, r.pr);
      lines.push(`- ${r.name} (${r.metric}): base ${format(r.metric, r.base)} → PR ${after}`);
    }
    lines.push('', '의도한 변화라면 PR 에 `perf-regression-ok` 라벨을 달고 Performance limits job 을 다시 실행하세요.');
  }
  return `${lines.join('\n')}\n`;
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const file = process.argv[2];
  if (!file) {
    console.error('사용법: node perf/report.mjs <결과.json>');
    process.exit(1);
  }
  process.stdout.write(buildReport(JSON.parse(readFileSync(file, 'utf8'))));
}
