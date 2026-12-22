'use client';

// List 측정용 화면. 큰 쪽(/perf)에 섞으면 그 쪽의 다른 조작(부모 상태가 바뀔 때마다 다시 그려짐·DOM 크기)이 느려져 main 과 비교가 어긋나므로 따로 둔다.
// 행 수(1,000)를 바꾸면 측정값이 바뀌니 바꿀 때는 perf/README 에 적는다.
import { useState } from 'react';
import { List, ListItem, Stack, Typography } from '@bestow-ui/react';

const PERF_LIST_COUNT = 1000;

export function ListBench() {
  const [starred, setStarred] = useState<number[]>([]);

  return (
    <Stack gap={6}>
      <Typography variant="h1">List 성능 측정</Typography>
      {/* 설정 목록처럼 눌리는 행 1,000개 — 한 행을 누르면 부모가 다시 그려 모든 행을 다시 렌더링한다 */}
      <List aria-label="큰 행 목록">
        {Array.from({ length: PERF_LIST_COUNT }, (_, i) => (
          <ListItem
            key={i}
            as="button"
            title={`행 ${String(i).padStart(4, '0')}`}
            description={`설명 ${i}`}
            trailing={starred.includes(i) ? '즐겨찾기' : undefined}
            chevron
            onClick={() => setStarred((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]))}
          />
        ))}
      </List>
    </Stack>
  );
}
