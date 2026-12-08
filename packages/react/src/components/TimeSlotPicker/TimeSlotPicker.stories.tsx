import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, within } from 'storybook/test';
import { DatePicker } from '../DatePicker';
import { Stack } from '../Stack';
import { Typography } from '../Typography';
import { TimeSlotPicker } from './TimeSlotPicker';

const booked = new Set(['10:30', '13:00', '13:30', '16:00']);

const meta = {
  title: 'Korean Kit/TimeSlotPicker',
  component: TimeSlotPicker,
  tags: ['autodocs'],
  args: { label: '방문 시간' },
  argTypes: { isTimeDisabled: { control: false }, times: { control: false } },
  render: (args) => (
    <div style={{ maxWidth: 480 }}>
      <TimeSlotPicker {...args} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        component:
          '예약·배송·방문처럼 **정해진 시간 칸** 중 하나를 고르는 격자예요(시간 선택, TimePicker). 칸은 `min`~`max` 를 `step` 분 간격으로 만들거나 `times` 로 직접 주고, 마감된 칸은 `isTimeDisabled` 로 막아요 — 화면과 스크린리더에 "마감" 이 함께 나와요. 값은 `"HH:mm"`(24시간) 문자열이에요. 칸은 네이티브 라디오라 화살표로 옮겨 다니며(마감 칸은 건너뜀) 고르고, `name` 이면 폼에 제출돼요. 아무 시각이나 입력받을 때(알림 시각·영업시간)는 `<input type="time">` 을 쓰세요.',
      },
    },
  },
} satisfies Meta<typeof TimeSlotPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Unavailable: Story = {
  name: '마감된 칸',
  args: {
    defaultValue: '11:00',
    isTimeDisabled: (time) => booked.has(time),
    helperText: '마감된 시간은 고를 수 없어요.',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('radio', { name: '오전 10:30 마감' })).toBeDisabled();
    await userEvent.click(canvas.getByRole('radio', { name: '오후 2:00' }));
    await expect(canvas.getByRole('radio', { name: '오후 2:00' })).toBeChecked();
  },
};

export const CustomTimes: Story = {
  name: '칸을 직접 (times)',
  args: { label: '배송 출발 시간', times: ['08:00', '10:30', '13:00', '15:30', '18:00', '20:30'] },
};

export const TwentyFourHour: Story = {
  name: '24시간 표기',
  args: { label: '입차 시간', hourCycle: 24, min: '06:00', max: '22:00', step: 60 },
};

export const Flat: Story = {
  name: '오전·오후 묶음 없이',
  args: { label: '상담 시간', groupByPeriod: false, min: '10:00', max: '15:00', step: 60 },
};

export const Small: Story = { name: '작은 크기', args: { size: 'sm', step: 60 } };

export const Error: Story = {
  name: '오류',
  args: { required: true, error: true, helperText: '방문 시간을 골라 주세요.', step: 60 },
};

export const Disabled: Story = { name: '비활성', args: { disabled: true, defaultValue: '10:00', step: 60 } };

const TODAY = '2026-10-15';
/** 오늘이면 지금보다 이른 칸을 막는다 — 스크린샷이 날마다 바뀌지 않게 "지금" 을 14:10 으로 고정 */
const NOW = '14:10';

export const WithDatePicker: Story = {
  name: 'DatePicker 와 함께 (지난 시각 막기)',
  render: function WithDatePickerStory() {
    const [date, setDate] = useState(TODAY);
    const [time, setTime] = useState('');
    const isPast = (t: string) => date === TODAY && t < NOW;
    return (
      <Stack gap={4} style={{ maxWidth: 480 }}>
        <DatePicker label="방문일" today={TODAY} min={TODAY} value={date} onValueChange={setDate} />
        <TimeSlotPicker
          label="방문 시간"
          value={time}
          onValueChange={setTime}
          isTimeDisabled={(t) => isPast(t) || booked.has(t)}
          helperText="지난 시간과 마감된 시간은 고를 수 없어요."
        />
        <Typography as="p" variant="body-sm" color="muted" role="status">
          {date && time ? `${date} ${time} 에 방문해요.` : '날짜와 시간을 골라 주세요.'}
        </Typography>
      </Stack>
    );
  },
};
