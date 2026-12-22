import type { Meta, StoryObj } from '@storybook/react-vite';
import { BellIcon, LockIcon, UserIcon } from '@bestow-ui/icons';
import { Avatar } from '../Avatar';
import { Badge } from '../Badge';
import { Switch } from '../Switch';
import { Typography } from '../Typography';
import { List, ListItem } from './List';

const meta = {
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  args: { 'aria-label': '설정', divided: true },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <List {...args}>
      <ListItem as="a" href="#me" leading={<UserIcon />} title="내 정보" description="이름·연락처" chevron />
      <ListItem
        as="a"
        href="#security"
        leading={<LockIcon />}
        title="보안"
        description="비밀번호·로그인 기기"
        chevron
      />
      <ListItem leading={<BellIcon />} title="알림" trailing={<Switch aria-label="알림" defaultChecked />} />
      <ListItem title="앱 버전" trailing="2.3.1" />
    </List>
  ),
};

/** 링크·버튼 행 — 행 전체가 눌리고 키보드로 하나씩 이동한다. 오른쪽에는 표시만(값·Badge·화살표) 둔다 */
export const Pressable: Story = {
  name: '눌리는 행 (링크·버튼)',
  render: (args) => (
    <List {...args} aria-label="계정">
      <ListItem as="a" href="#plan" title="요금제" trailing={<Badge>Pro</Badge>} chevron />
      <ListItem as="a" href="#help" title="도움말" description="자주 묻는 질문" chevron />
      <ListItem as="button" title="로그아웃" onClick={() => undefined} />
    </List>
  ),
};

/** 켜고 끄는 행 — 행은 눌리지 않고 Switch 에 이름을 준다. `as="label"` 이면 행 어디를 눌러도 토글된다 */
export const Toggles: Story = {
  name: '스위치 행',
  render: (args) => (
    <List {...args} aria-label="알림 설정">
      <ListItem
        title="푸시 알림"
        description="주문·배송 소식"
        trailing={<Switch aria-label="푸시 알림" defaultChecked />}
      />
      <ListItem as="label" title="마케팅 수신" description="행 어디를 눌러도 켜져요" trailing={<Switch />} />
    </List>
  ),
};

export const Values: Story = {
  name: '값 행 (눌리지 않음)',
  render: (args) => (
    <List {...args} aria-label="계정 정보">
      <ListItem leading={<Avatar name="홍길동" />} title="홍길동" description="hong@example.com" />
      <ListItem title="가입일" trailing="2026-12-21" />
      <ListItem title="요금제" trailing={<Badge>Pro</Badge>} />
    </List>
  ),
};

export const NoDivider: Story = {
  name: '구분선 없음',
  args: { divided: false },
  render: (args) => (
    <List {...args}>
      <ListItem title="언어" trailing="한국어" />
      <ListItem title="시간대" trailing="서울" />
    </List>
  ),
};

/** 긴 제목은 말줄임 없이 줄바꿈한다 — 오른쪽 값은 줄어들지 않는다 */
export const LongTitle: Story = {
  name: '긴 제목',
  render: (args) => (
    <List {...args}>
      <ListItem
        as="a"
        href="#long"
        title="개인정보 수집 및 이용, 제3자 제공, 마케팅 정보 수신에 동의하고 이용약관을 확인했어요"
        description="자세히 보기를 누르면 약관 전문을 볼 수 있어요"
        trailing="필수"
        chevron
      />
    </List>
  ),
};

export const Heading: Story = {
  name: '제목과 함께',
  render: (args) => (
    <div>
      <Typography variant="h3" as="h2" id="list-heading">
        알림
      </Typography>
      <List {...args} aria-labelledby="list-heading" aria-label={undefined}>
        <ListItem title="이메일" trailing="켜짐" />
        <ListItem title="문자" trailing="꺼짐" />
      </List>
    </div>
  ),
};
