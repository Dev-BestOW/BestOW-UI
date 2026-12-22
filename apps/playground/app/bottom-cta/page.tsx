import type { Metadata, Viewport } from 'next';
import { BottomCTA, Button, Stack, TextField, Typography } from '@bestow-ui/react';

export const metadata: Metadata = {
  title: '하단 고정 버튼',
  description: '긴 가입 화면에서 아래에 붙는 버튼 영역(BottomCTA)을 확인하는 쪽이에요.',
};

// viewport-fit=cover 라야 safe-area 값이 들어오고, 안드로이드 Chrome 은 interactiveWidget 으로 키보드 위에 둔다(iOS 미지원)
export const viewport: Viewport = { viewportFit: 'cover', interactiveWidget: 'resizes-content' };

const FIELDS = [
  '이름',
  '닉네임',
  '회사',
  '부서',
  '직책',
  '추천인',
  '관심 분야',
  '가입 경로',
  '소개',
  '홈페이지',
  '지역',
  '메모',
];

// 서버 컴포넌트 — BottomCTA 는 hook 이 없어 그대로 렌더링된다
export default function Page() {
  return (
    <Stack gap={6} style={{ maxWidth: 480, marginInline: 'auto', minHeight: '100dvh' }}>
      <Typography variant="h1">하단 고정 버튼</Typography>
      <Stack gap={4}>
        {FIELDS.map((label) => (
          <TextField key={label} label={label} fullWidth />
        ))}
      </Stack>
      <BottomCTA description="다음 단계에서 본인 인증을 해요">
        <Button size="lg" variant="outline" color="neutral">
          이전
        </Button>
        <Button size="lg">다음</Button>
      </BottomCTA>
    </Stack>
  );
}
