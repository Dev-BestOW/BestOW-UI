import type { Metadata } from 'next';
import { ListBench } from './ListBench';

// List 성능 측정용 쪽(perf/measure.mjs 가 연다). 메뉴·사이트맵에 넣지 않는다 — playground 는 전체가 noindex.
export const metadata: Metadata = {
  title: 'List 성능 측정',
  description: '눌리는 행 1,000개 목록에서 한 행을 누르는 반응 시간을 재는 측정용 쪽이에요.',
};

export default function Page() {
  return <ListBench />;
}
