import type { Metadata } from 'next';
import { PerfBench } from './PerfBench';

// 성능 측정용 쪽(perf/measure.mjs 가 연다). 메뉴·사이트맵에 넣지 않는다 — playground 는 전체가 noindex.
export const metadata: Metadata = {
  title: '성능 측정',
  description: '큰 목록·표·달력에서 입력 반응 시간을 재는 측정용 쪽이에요.',
};

export default function Page() {
  return <PerfBench />;
}
