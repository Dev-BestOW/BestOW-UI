import { style } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { forcedColors, systemHighlight } from '../../styles/forcedColors.css';
import { vars } from '../../theme/contract.css';

export const groupLabel = style({
  marginBottom: vars.space[1],
});

export const root = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[3],
});

export const group = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.space[2],
});

export const periodTitle = style({
  fontSize: vars.font.size.sm,
  fontWeight: vars.font.weight.semibold,
  color: vars.color.fg.muted,
});

// 칸 최소폭은 rem — 글자를 키우면 한 줄 칸 수가 줄어든다(가로 스크롤 없음)
export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(5rem, 1fr))',
  gap: vars.space[2],
});

export const slot = style({
  position: 'relative',
  display: 'flex',
});

/**
 * 투명한 radio 를 칸 전체에 덮는다 — 누르는 자리가 곧 radio 라 클릭·터치·테스트 도구(Playwright check())가 그대로 닿는다
 * (1px 로 숨기면 보이는 칸(label)이 가로막아 자동화가 실패했다). 포커스·선택 모양은 바로 뒤 label 이 그린다.
 */
export const input = style({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  margin: 0,
  opacity: 0,
  appearance: 'none',
  cursor: 'pointer',
  zIndex: 1,
  selectors: {
    '&:disabled': { cursor: 'not-allowed' },
  },
});

export const button = recipe({
  base: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    paddingInline: vars.space[2],
    paddingBlock: vars.space[1],
    border: `1px solid ${vars.color.border.control}`,
    borderRadius: vars.radius.md,
    backgroundColor: vars.color.bg.default,
    color: vars.color.fg.default,
    fontVariantNumeric: 'tabular-nums',
    lineHeight: vars.font.lineHeight.normal,
    textAlign: 'center',
    cursor: 'pointer',
    userSelect: 'none',
    transition: `background-color ${vars.duration.fast}, border-color ${vars.duration.fast}`,
    selectors: {
      [`${input}:not(:disabled):hover + &`]: { borderColor: vars.color.primary.solid },
      [`${input}:checked + &`]: {
        borderColor: vars.color.primary.solid,
        backgroundColor: vars.color.primary.solid,
        color: vars.color.primary.contrast,
        fontWeight: vars.font.weight.semibold,
      },
      [`${input}:checked:not(:disabled):hover + &`]: { backgroundColor: vars.color.primary.solidHover },
      [`${input}:focus-visible + &`]: { outline: `2px solid ${vars.color.border.focus}`, outlineOffset: '2px' },
      [`${input}:disabled + &`]: { cursor: 'not-allowed', opacity: vars.opacity.disabled },
      [`[aria-invalid="true"] ${input}:not(:checked) + &`]: { borderColor: vars.color.danger.solid },
    },
    '@media': {
      [forcedColors]: {
        selectors: {
          [`${input}:checked + &, ${input}:checked:not(:disabled):hover + &`]: systemHighlight,
          [`${input}:disabled + &`]: { color: 'GrayText', borderColor: 'GrayText' },
        },
      },
    },
  },
  variants: {
    size: {
      // 터치 칸: md 44px(모바일 권장), sm 36px. 글자 확대에 맞춰 늘어나게 minHeight
      sm: { minHeight: '36px', fontSize: vars.font.size.sm },
      md: { minHeight: '44px', fontSize: vars.font.size.md },
    },
  },
  defaultVariants: { size: 'md' },
});

export const unavailable = style({
  fontSize: vars.font.size.xs,
  fontWeight: vars.font.weight.regular,
});
