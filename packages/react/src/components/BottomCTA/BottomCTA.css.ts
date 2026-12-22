import { globalStyle, style } from '@vanilla-extract/css';
import { vars } from '../../theme/contract.css';

// 문서 흐름에 자리를 차지하는 sticky — 본문을 영구히 덮지 않고 JS·빈 여백 요소가 필요 없다.
// margin-top: auto 는 내용이 짧을 때(부모가 세로 flex + min-height) 화면 아래로 내린다
export const root = style({
  position: 'sticky',
  bottom: 0,
  // 오버레이(vars.zIndex.overlay)보다 낮고, 본문의 sticky 요소(Table 머리 1)보다 위
  zIndex: 10,
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[2],
  marginTop: 'auto',
  padding: vars.space[4],
  // 아이폰 홈 표시줄 (viewport-fit=cover 일 때 값이 들어온다)
  paddingBottom: `calc(${vars.space[4]} + env(safe-area-inset-bottom, 0px))`,
  borderTop: `1px solid ${vars.color.border.default}`,
  backgroundColor: vars.color.bg.default,
  fontFamily: vars.font.family.sans,
});

export const description = style({
  margin: 0,
  textAlign: 'center',
  fontSize: vars.font.size.sm,
  lineHeight: vars.font.lineHeight.normal,
  color: vars.color.fg.muted,
});

export const actions = style({
  display: 'flex',
  flexWrap: 'wrap',
  gap: vars.space[2],
});

// 버튼은 같은 너비. 좁거나 글자를 키워 둘 다 못 들어가면 줄을 바꾸고, 긴 글자도 잘리지 않게 줄바꿈한다
// (선택자를 두 단계로 적어 Button 의 white-space: nowrap 보다 우선한다)
globalStyle(`${root} ${actions} > *`, { flex: '1 1 8rem', minWidth: 0, whiteSpace: 'normal' });

// Tab 으로 옮긴 포커스가 버튼 뒤에 가려지지 않게(WCAG 2.4.11). :has 를 모르는 브라우저는 그대로다
// WebKit 은 글자 입력칸을 칸 전체가 아니라 커서 위치로 맞춰 스크롤해 칸 아래가 10px 남짓 더 내려온다 — 버튼 영역(설명 포함 약 7rem)보다 넉넉히
globalStyle('html:has([data-bottom-cta])', { scrollPaddingBottom: 'calc(8rem + env(safe-area-inset-bottom, 0px))' });
