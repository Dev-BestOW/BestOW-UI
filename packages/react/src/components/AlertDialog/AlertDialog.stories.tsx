import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button';
import { Alert } from '../Alert';
import { Stack } from '../Stack';
import { Typography } from '../Typography';
import { AlertDialog } from './AlertDialog';

const meta = {
  title: 'Components/AlertDialog',
  component: AlertDialog,
  tags: ['autodocs'],
  args: {
    title: '주문을 삭제할까요?',
    description: '삭제한 주문은 되돌릴 수 없어요.',
    trigger: <Button color="danger">주문 삭제</Button>,
    color: 'danger',
    confirmLabel: '삭제',
  },
  argTypes: {
    trigger: { control: false },
    children: { control: false },
  },
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** 위험하지 않은 확인 — 확인 버튼이 기본(primary) 색이다 */
export const Primary: Story = {
  args: {
    title: '변경 사항을 저장할까요?',
    description: '저장하면 팀원에게도 바로 보여요.',
    trigger: <Button>저장</Button>,
    color: 'primary',
    confirmLabel: '저장',
  },
};

/** onConfirm 이 Promise 를 돌려주면 끝날 때까지 확인 버튼이 로딩으로 바뀌고 닫히지 않는다. 실패하면 열린 채로 남아 다시 시도할 수 있다 */
export const Async: Story = {
  tags: ['no-visual'],
  render: function AsyncStory(args) {
    const [failed, setFailed] = useState(false);
    const [done, setDone] = useState('');
    return (
      <Stack gap={3}>
        <AlertDialog
          {...args}
          title="결제를 취소할까요?"
          description="취소하면 결제한 수단으로 환불돼요."
          trigger={<Button color="danger">결제 취소</Button>}
          confirmLabel="결제 취소"
          cancelLabel="닫기"
          onConfirm={() =>
            new Promise<void>((resolve, reject) => {
              // 첫 시도는 실패, 두 번째는 성공 — 실패 안내와 다시 시도를 보여 준다
              setTimeout(() => {
                if (!failed) {
                  setFailed(true);
                  reject(new Error('network'));
                } else {
                  setFailed(false);
                  setDone('결제를 취소했어요.');
                  resolve();
                }
              }, 800);
            })
          }
        >
          {failed && (
            <Alert color="danger" role="alert">
              잠시 연결이 끊겼어요. 다시 시도해 주세요.
            </Alert>
          )}
        </AlertDialog>
        <Typography role="status">{done}</Typography>
      </Stack>
    );
  },
};

/** trigger 없이 open 으로 제어 — 메뉴 항목에서 여는 경우. 닫히면 연 버튼으로 포커스가 돌아간다 */
export const Controlled: Story = {
  render: function ControlledStory(args) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button color="danger" onClick={() => setOpen(true)}>
          계정 탈퇴
        </Button>
        <AlertDialog
          {...args}
          trigger={undefined}
          open={open}
          onOpenChange={setOpen}
          title="정말 탈퇴할까요?"
          description="탈퇴하면 주문 내역과 적립금이 모두 사라져요."
          confirmLabel="탈퇴"
        />
      </>
    );
  },
};

/** play 로 연 상태 — 스토리 테스트의 axe 와 시각 회귀가 열린 대화상자까지 확인한다 */
export const Open: Story = {
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('button', { name: '주문 삭제' }));
    const dialog = within(document.body).getByRole('alertdialog', { name: '주문을 삭제할까요?' });
    await expect(dialog).toBeInTheDocument();
    await waitFor(() => expect(within(dialog).getByRole('button', { name: '취소' })).toHaveFocus());
  },
};
