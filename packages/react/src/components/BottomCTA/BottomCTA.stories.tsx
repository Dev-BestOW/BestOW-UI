import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Typography } from '../Typography';
import { BottomCTA } from './BottomCTA';

const meta = {
  title: 'Components/BottomCTA',
  component: BottomCTA,
  tags: ['autodocs'],
  args: {},
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof BottomCTA>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: <Button size="lg">다음</Button>,
  },
};

export const TwoButtons: Story = {
  name: '버튼 두 개',
  args: {
    description: '다음 단계에서 본인 인증을 해요',
    children: (
      <>
        <Button size="lg" variant="outline" color="neutral">
          이전
        </Button>
        <Button size="lg">다음</Button>
      </>
    ),
  },
};

/** 긴 내용 안에서 아래에 붙는다 — 끝까지 내리면 본문 뒤에 놓인다 */
export const Scrolling: Story = {
  name: '스크롤해도 아래에',
  render: () => (
    // 스크롤 영역은 키보드로도 스크롤할 수 있어야 한다(axe scrollable-region-focusable)
    <div
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      role="region"
      aria-label="약관 예시"
      style={{ height: 320, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}
    >
      {Array.from({ length: 12 }, (_, i) => (
        <Typography key={i} variant="body-sm">
          제{i + 1}조 — 회사는 서비스 제공에 필요한 최소한의 정보를 수집해요.
        </Typography>
      ))}
      <BottomCTA>
        <Button size="lg">동의하고 계속</Button>
      </BottomCTA>
    </div>
  ),
};
