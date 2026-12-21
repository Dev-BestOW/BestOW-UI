import { useState } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { themeClass } from '../../theme/contract.css';
import { createTheme } from '../../theme/createTheme';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Button } from '../Button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../DropdownMenu';
import { Drawer, DrawerClose } from './Drawer';

describe('Drawer', () => {
  it('trigger 를 누르면 열리고, 제목이 dialog 이름·설명이 aria-describedby 로 연결된다', async () => {
    const user = userEvent.setup();
    render(<Drawer trigger={<button type="button">필터</button>} title="필터" description="조건을 고르세요" />);
    expect(screen.queryByRole('dialog')).toBeNull();

    await user.click(screen.getByRole('button', { name: '필터' }));
    const dialog = screen.getByRole('dialog', { name: '필터' });
    expect(dialog.getAttribute('aria-describedby')).toBe(screen.getByText('조건을 고르세요').id);
  });

  it('Esc 로 닫히고 포커스가 trigger 로 돌아간다', async () => {
    const user = userEvent.setup();
    render(<Drawer trigger={<button type="button">열기</button>} title="패널" />);
    const trigger = screen.getByRole('button', { name: '열기' });
    await user.click(trigger);
    expect(screen.getByRole('dialog')).toBeTruthy();

    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('닫기(X) 버튼과 DrawerClose 로 닫는다', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(<Drawer defaultOpen onOpenChange={onOpenChange} title="패널" />);
    await user.click(screen.getByRole('button', { name: '닫기' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);

    rerender(
      <Drawer
        open
        onOpenChange={onOpenChange}
        title="패널"
        footer={
          <DrawerClose asChild>
            <button type="button">취소</button>
          </DrawerClose>
        }
      />,
    );
    onOpenChange.mockClear();
    await user.click(screen.getByRole('button', { name: '취소' }));
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('hideCloseButton 이면 X 버튼이 없다', () => {
    render(<Drawer defaultOpen hideCloseButton title="패널" />);
    expect(screen.queryByRole('button', { name: '닫기' })).toBeNull();
  });

  it('side 를 data-side 로 알리고, 기본은 right 다', () => {
    const { rerender } = render(<Drawer open title="패널" />);
    expect(screen.getByRole('dialog').getAttribute('data-side')).toBe('right');
    rerender(<Drawer open side="bottom" title="패널" />);
    expect(screen.getByRole('dialog').getAttribute('data-side')).toBe('bottom');
  });

  it('portal 로 body 에 렌더링돼도 바깥 ThemeProvider 의 모드와 브랜드 오버라이드를 따른다', () => {
    const brand = createTheme({ common: { color: { primary: { solid: '#7c3aed' } } } });
    render(
      <ThemeProvider theme="dark" overrides={brand} data-testid="provider">
        <Drawer open title="패널" />
      </ThemeProvider>,
    );
    const dialog = screen.getByRole('dialog');
    expect(screen.getByTestId('provider').contains(dialog)).toBe(false);
    expect(dialog.classList.contains(themeClass.dark)).toBe(true);
    expect(dialog.style.getPropertyValue('--bestow-color-primary-solid')).toBe('#7c3aed');
  });

  it('메뉴 항목에서 연(trigger 없는) Drawer 를 닫으면 메뉴 버튼으로 포커스가 돌아간다', async () => {
    function MenuThenDrawer() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>행 작업</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setOpen(true)}>상세 보기</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Drawer title="상세" open={open} onOpenChange={setOpen}>
            내용
          </Drawer>
        </>
      );
    }
    const user = userEvent.setup();
    render(<MenuThenDrawer />);
    screen.getByRole('button', { name: '행 작업' }).focus();
    await user.keyboard('{Enter}');
    await user.keyboard('{Enter}'); // 첫 항목 "상세 보기"
    expect(screen.getByRole('dialog', { name: '상세' })).toBeTruthy();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(screen.getByRole('button', { name: '행 작업' }));
  });

  describe('바텀시트 (handle)', () => {
    // jsdom 은 크기와 시간을 몰라 시트 높이 300px, 시계는 직접 정한다
    let now = 0;
    beforeEach(() => {
      now = 0;
      vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ height: 300 } as DOMRect);
      vi.spyOn(performance, 'now').mockImplementation(() => now);
    });
    afterEach(() => vi.restoreAllMocks());

    function drag(to: number, ms: number) {
      const grab = document.querySelector('[data-sheet-grab]') as HTMLElement;
      fireEvent.pointerDown(grab, { clientY: 100, pointerId: 1, button: 0, pointerType: 'touch' });
      now = ms / 2;
      fireEvent.pointerMove(grab, { clientY: 100 + to / 2, pointerId: 1, pointerType: 'touch' });
      now = ms;
      fireEvent.pointerMove(grab, { clientY: 100 + to, pointerId: 1, pointerType: 'touch' });
      return grab;
    }
    const sheet = (props = {}) => (
      <Drawer defaultOpen side="bottom" handle title="필터" {...props}>
        내용
      </Drawer>
    );

    it('handle 이면 장식 손잡이(aria-hidden)가 생기고 기본은 없다', () => {
      const { rerender } = render(<Drawer defaultOpen side="bottom" title="필터" />);
      expect(document.querySelector('[data-sheet-handle]')).toBeNull();
      rerender(sheet());
      expect(document.querySelector('[data-sheet-handle]')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('bottom 이 아니면 handle 을 무시한다', () => {
      render(<Drawer defaultOpen side="right" handle title="필터" />);
      expect(document.querySelector('[data-sheet-handle]')).toBeNull();
    });

    it('높이의 30% 넘게 끌고 놓으면 onOpenChange(false) 로 닫는다', async () => {
      const onOpenChange = vi.fn();
      render(sheet({ onOpenChange }));
      const grab = drag(120, 400);
      expect(screen.getByRole('dialog').style.getPropertyValue('--bestow-sheet-drag')).toBe('120px');
      fireEvent.pointerUp(grab, { clientY: 220, pointerId: 1 });
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
      await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });

    it('짧고 느리게 끌면 닫히지 않고 제자리로 돌아온다', () => {
      const onOpenChange = vi.fn();
      render(sheet({ onOpenChange }));
      const grab = drag(40, 1000);
      fireEvent.pointerUp(grab, { clientY: 140, pointerId: 1 });
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.getByRole('dialog').style.getPropertyValue('--bestow-sheet-drag')).toBe('0px');
    });

    it('짧아도 빠르게 쓸어내리면 닫는다', () => {
      const onOpenChange = vi.fn();
      render(sheet({ onOpenChange }));
      const grab = drag(60, 60);
      fireEvent.pointerUp(grab, { clientY: 160, pointerId: 1 });
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it('위로 끌면 움직이지 않는다', () => {
      render(sheet());
      drag(-150, 400);
      expect(screen.getByRole('dialog').style.getPropertyValue('--bestow-sheet-drag')).toBe('0px');
    });

    it('제어 모드에서 부모가 닫지 않으면 열린 채 제자리로 돌아온다', async () => {
      const onOpenChange = vi.fn();
      render(sheet({ defaultOpen: undefined, open: true, onOpenChange }));
      const grab = drag(200, 400);
      fireEvent.pointerUp(grab, { clientY: 300, pointerId: 1 });
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
      await waitFor(() => expect(screen.getByRole('dialog').style.getPropertyValue('--bestow-sheet-drag')).toBe('0px'));
      expect(screen.getByRole('dialog')).toBeTruthy();
    });

    it('닫기(X) 버튼에서 시작한 눌림은 끌기가 아니다', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(sheet({ onOpenChange }));
      const close = screen.getByRole('button', { name: '닫기' });
      fireEvent.pointerDown(close, { clientY: 100, pointerId: 1, button: 0, pointerType: 'mouse' });
      fireEvent.pointerMove(close, { clientY: 300, pointerId: 1, pointerType: 'mouse' });
      expect(screen.getByRole('dialog').style.getPropertyValue('--bestow-sheet-drag')).toBe('');
      await user.click(close);
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
    });

    it('X 를 숨겨도 Esc 로 닫힌다', async () => {
      const user = userEvent.setup();
      render(sheet({ hideCloseButton: true }));
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).toBeNull();
    });

    it('size="auto" 는 크기 클래스를 따로 갖는다', () => {
      const { rerender } = render(<Drawer defaultOpen side="bottom" size="auto" title="a" />);
      const auto = screen.getByRole('dialog').className;
      rerender(<Drawer defaultOpen side="bottom" size="md" title="a" />);
      expect(screen.getByRole('dialog').className).not.toBe(auto);
    });
  });
});
