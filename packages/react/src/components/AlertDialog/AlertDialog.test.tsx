import { useState } from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from '../Button';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { en } from '../../i18n/en';
import { AlertDialog } from './AlertDialog';

function openDialog(props: Partial<Parameters<typeof AlertDialog>[0]> = {}) {
  render(
    <AlertDialog
      trigger={<Button>삭제</Button>}
      title="주문을 삭제할까요?"
      description="삭제하면 되돌릴 수 없어요."
      {...props}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: '삭제' }));
}

describe('AlertDialog', () => {
  it('trigger 를 누르면 role=alertdialog 로 열리고 제목·설명이 연결된다', () => {
    openDialog();
    const dialog = screen.getByRole('alertdialog', { name: '주문을 삭제할까요?' });
    expect(dialog.getAttribute('aria-describedby')).toBe(screen.getByText('삭제하면 되돌릴 수 없어요.').id);
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('본문에 포커스 가능한 요소가 있어도 처음 포커스는 취소 버튼이다', async () => {
    // Radix 는 처음 포커스에서 링크를 건너뛰므로 버튼으로 확인한다(링크로는 기본 동작과 구별되지 않는다)
    openDialog({ children: <button type="button">환불 규정 보기</button> });
    await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('button', { name: '취소' })));
  });

  it('X 닫기 버튼이 없다', () => {
    openDialog();
    expect(screen.queryByRole('button', { name: '닫기' })).toBeNull();
  });

  it('바깥(오버레이)을 눌러도 닫히지 않는다', async () => {
    openDialog();
    const overlay = screen.getByRole('alertdialog').previousElementSibling as HTMLElement;
    // Radix 는 열린 다음 틱에 바깥 클릭 감지를 붙이고, pointerdown 뒤 click 이 와야 바깥 클릭으로 본다
    await new Promise((resolve) => setTimeout(resolve, 0));
    fireEvent.pointerDown(overlay);
    fireEvent.click(overlay);
    await new Promise((resolve) => setTimeout(resolve, 0));
    expect(screen.getByRole('alertdialog')).toBeTruthy();
  });

  it('Esc·취소는 닫고 onConfirm 을 부르지 않는다', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    openDialog({ onConfirm });
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());

    await user.click(screen.getByRole('button', { name: '삭제' }));
    await user.click(screen.getByRole('button', { name: '취소' }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    expect(onConfirm).not.toHaveBeenCalled();
  });

  it('확인을 누르면 onConfirm 을 부르고 닫힌다', async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    openDialog({ onConfirm });
    await user.click(screen.getByRole('button', { name: '확인' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  });

  it('onConfirm 이 다른 값(null 등)을 돌려줘도 바로 닫힌다', async () => {
    const user = userEvent.setup();
    const ready = false as boolean;
    // 타입도 확인한다: `() => ready && run()` 같은 흔한 함수를 받아야 한다
    openDialog({ onConfirm: () => ready && Promise.resolve() });
    await user.click(screen.getByRole('button', { name: '확인' }));
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
  });

  it('color=danger 면 확인 버튼이 danger 버튼 모양이다', () => {
    render(<Button color="danger">기준</Button>);
    const reference = screen.getByRole('button', { name: '기준' }).className;
    openDialog({ color: 'danger', confirmLabel: '삭제하기' });
    expect(screen.getByRole('button', { name: '삭제하기' }).className).toBe(reference);
  });

  it('confirmLabel·cancelLabel 을 버튼 글자로 쓴다', () => {
    openDialog({ confirmLabel: '삭제하기', cancelLabel: '그만두기' });
    expect(screen.getByRole('button', { name: '삭제하기' })).toBeTruthy();
    expect(screen.getByRole('button', { name: '그만두기' })).toBeTruthy();
  });

  it('LocaleProvider 의 confirm·cancel 문구를 쓴다', () => {
    render(
      <LocaleProvider messages={en}>
        <AlertDialog defaultOpen title="Delete?" />
      </LocaleProvider>,
    );
    expect(screen.getByRole('button', { name: 'Confirm' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeTruthy();
  });

  it('trigger 없이 open 으로 제어해도 닫히면 연 버튼으로 포커스가 돌아간다', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            코드로 열기
          </button>
          <AlertDialog open={open} onOpenChange={setOpen} title="제목" />
        </>
      );
    }
    render(<Controlled />);
    const opener = screen.getByRole('button', { name: '코드로 열기' });
    await user.click(opener);
    expect(screen.getByRole('alertdialog', { name: '제목' })).toBeTruthy();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    await waitFor(() => expect(document.activeElement).toBe(opener));
  });

  describe('onConfirm 이 Promise 를 돌려줄 때', () => {
    function deferred() {
      let resolve!: () => void;
      let reject!: (error: Error) => void;
      const promise = new Promise<void>((res, rej) => {
        resolve = res;
        reject = rej;
      });
      return { promise, resolve, reject };
    }

    it('끝날 때까지 확인은 loading, 취소는 disabled, Esc·바깥 클릭으로 닫히지 않는다', async () => {
      const user = userEvent.setup();
      const job = deferred();
      openDialog({ onConfirm: () => job.promise });
      await user.click(screen.getByRole('button', { name: '확인' }));

      expect(screen.getByRole('button', { name: '확인' }).getAttribute('aria-busy')).toBe('true');
      expect((screen.getByRole('button', { name: '취소' }) as HTMLButtonElement).disabled).toBe(true);
      await user.keyboard('{Escape}');
      const overlay = screen.getByRole('alertdialog').previousElementSibling as HTMLElement;
      fireEvent.pointerDown(overlay);
      fireEvent.click(overlay);
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(screen.getByRole('alertdialog')).toBeTruthy();

      job.resolve();
      await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    });

    it('제어 모드에서 끝나면 onOpenChange(false) 를 한 번만 부르고 닫힌다', async () => {
      const user = userEvent.setup();
      const job = deferred();
      const onOpenChange = vi.fn();
      function Controlled() {
        const [open, setOpen] = useState(true);
        return (
          <AlertDialog
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
            title="결제를 취소할까요?"
            onConfirm={() => job.promise}
          />
        );
      }
      render(<Controlled />);
      await user.click(screen.getByRole('button', { name: '확인' }));
      expect(onOpenChange).not.toHaveBeenCalled();
      job.resolve();
      await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
      expect(onOpenChange.mock.calls).toEqual([[false]]);
    });

    it('거절되면 열린 채로 버튼이 돌아오고 다시 확인할 수 있다', async () => {
      const user = userEvent.setup();
      const onConfirm = vi.fn().mockRejectedValueOnce(new Error('네트워크 오류')).mockResolvedValueOnce(undefined);
      openDialog({ onConfirm });
      await user.click(screen.getByRole('button', { name: '확인' }));
      await waitFor(() => expect(screen.getByRole('button', { name: '확인' }).getAttribute('aria-busy')).toBeNull());
      expect((screen.getByRole('button', { name: '취소' }) as HTMLButtonElement).disabled).toBe(false);
      expect(screen.getByRole('alertdialog')).toBeTruthy();

      await user.click(screen.getByRole('button', { name: '확인' }));
      expect(onConfirm).toHaveBeenCalledTimes(2);
      await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    });

    it('기다리는 동안 언마운트되면 끝나도 onOpenChange 를 부르지 않고 오류도 없다', async () => {
      const user = userEvent.setup();
      const job = deferred();
      const onOpenChange = vi.fn();
      const error = vi.spyOn(console, 'error').mockImplementation(() => {});
      const { unmount } = render(
        <AlertDialog defaultOpen title="행을 지울까요?" onOpenChange={onOpenChange} onConfirm={() => job.promise} />,
      );
      await user.click(screen.getByRole('button', { name: '확인' }));
      unmount();
      job.resolve();
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(error).not.toHaveBeenCalled();
      error.mockRestore();
    });

    it('기다리는 동안 확인을 여러 번 눌러도 onConfirm 은 한 번만 불린다', async () => {
      const user = userEvent.setup();
      const job = deferred();
      const onConfirm = vi.fn(() => job.promise);
      openDialog({ onConfirm });
      const confirm = screen.getByRole('button', { name: '확인' });
      await user.click(confirm);
      await user.click(confirm);
      await user.dblClick(confirm);
      expect(onConfirm).toHaveBeenCalledTimes(1);
      job.resolve();
      await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
    });

    it('기다리는 중에 부모가 닫고 다시 열면 버튼이 원래대로이고, 옛 결과가 새 대화상자를 닫지 않는다', async () => {
      const user = userEvent.setup();
      const first = deferred();
      const onOpenChange = vi.fn();
      let setOpenFromParent!: (open: boolean) => void;
      function Parent() {
        const [open, setOpen] = useState(true);
        setOpenFromParent = setOpen;
        return (
          <AlertDialog
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
            title="주문을 취소할까요?"
            onConfirm={() => first.promise}
          />
        );
      }
      render(<Parent />);
      await user.click(screen.getByRole('button', { name: '확인' }));
      // 화면 이동 등으로 부모가 직접 닫는다
      act(() => setOpenFromParent(false));
      await waitFor(() => expect(screen.queryByRole('alertdialog')).toBeNull());
      act(() => setOpenFromParent(true));
      const confirm = await screen.findByRole('button', { name: '확인' });
      expect(confirm.getAttribute('aria-busy')).toBeNull();
      expect((screen.getByRole('button', { name: '취소' }) as HTMLButtonElement).disabled).toBe(false);

      first.resolve();
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(screen.getByRole('alertdialog')).toBeTruthy();
      expect(onOpenChange).not.toHaveBeenCalled();
    });
  });
});
