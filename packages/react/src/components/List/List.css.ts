import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { vars } from '../../theme/contract.css';

export const list = style({
  listStyle: 'none',
  margin: 0,
  padding: 0,
  fontFamily: vars.font.family.sans,
});

// 행 사이 구분선(마지막 행 아래는 없음). List 의 divided={false} 는 ul 의 data-undivided 로 끈다 — hook·컨텍스트 없이
export const item = style({
  margin: 0,
  padding: 0,
  selectors: {
    '&:not(:last-child)': { borderBottom: `1px solid ${vars.color.border.default}` },
    '[data-undivided] > &:not(:last-child)': { borderBottomWidth: 0 },
  },
});

export const row = recipe({
  base: {
    boxSizing: 'border-box',
    display: 'flex',
    alignItems: 'center',
    gap: vars.space[4],
    width: '100%',
    // 글자가 든 행이라 height 가 아니라 minHeight(글꼴 크기를 키워도 넘치지 않게, 터치 높이 44px 이상)
    minHeight: '3.5rem',
    margin: 0,
    padding: `${vars.space[3]} ${vars.space[3]}`,
    borderRadius: vars.radius.md,
    color: vars.color.fg.default,
    fontFamily: 'inherit',
    fontSize: vars.font.size.md,
    lineHeight: vars.font.lineHeight.normal,
    textAlign: 'left',
    textDecoration: 'none',
  },
  variants: {
    // 링크·버튼·라벨 — 눌렀을 때 모양을 갖는다
    pressable: {
      true: {
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        transition: `background-color ${vars.duration.fast}`,
        selectors: {
          '&:hover': { backgroundColor: vars.color.bg.subtle },
          '&:active': { backgroundColor: vars.color.bg.muted },
          // 목록이 가장자리를 잘라도 보이게 안쪽에 그린다
          '&:focus-visible': { outline: `2px solid ${vars.color.border.focus}`, outlineOffset: '-2px' },
        },
      },
    },
  },
});

export const leading = style({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  color: vars.color.fg.muted,
});

export const text = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[1],
  flex: 1,
  minWidth: 0,
  // 긴 제목은 말줄임 없이 줄바꿈한다(가려지는 글자가 없게)
  overflowWrap: 'anywhere',
});

export const title = style({ fontWeight: vars.font.weight.medium });

export const description = style({
  fontSize: vars.font.size.sm,
  color: vars.color.fg.muted,
});

export const trailing = style({
  display: 'flex',
  flexShrink: 0,
  alignItems: 'center',
  gap: vars.space[2],
  fontSize: vars.font.size.sm,
  color: vars.color.fg.muted,
  whiteSpace: 'nowrap',
});

export const chevron = style({
  flexShrink: 0,
  color: vars.color.fg.subtle,
});
