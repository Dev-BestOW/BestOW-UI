import { useRef } from 'react';
import type { PointerEvent } from 'react';

/** 시트 높이의 이 비율 넘게 끌고 놓으면 닫는다 */
const DISMISS_RATIO = 0.3;
/** 짧아도 이 속도(px/ms)보다 빠르게 쓸어내리면 닫는다 */
const DISMISS_VELOCITY = 0.5;
/** 속도로 닫으려면 최소한 이만큼은 움직여야 한다(탭이 닫힘으로 번지지 않게) */
const MIN_FLICK = 12;

export const dragVar = '--bestow-sheet-drag';

interface Options {
  enabled: boolean;
  /** 놓을 때 닫아야 하면 부른다 */
  onDismiss: () => void;
}

interface DragState {
  startY: number;
  startAt: number;
  height: number;
  dy: number;
}

/**
 * 바텀시트 끌어 닫기. 손잡이·머리글 영역에서 아래로 끄는 동안 시트 요소의 `--bestow-sheet-drag`(px)를 바꾼다.
 * 포인터(터치·마우스·펜) 전용 보조 동작이고, 키보드·단일 클릭 수단(X 버튼·Esc·바깥 클릭)은 Drawer 가 그대로 둔다.
 */
export function useSheetDrag({ enabled, onDismiss }: Options) {
  const contentRef = useRef<HTMLDivElement>(null);
  const state = useRef<DragState | null>(null);

  const setOffset = (px: number) => contentRef.current?.style.setProperty(dragVar, `${px}px`);

  const finish = (dismiss: boolean) => {
    const drag = state.current;
    const el = contentRef.current;
    state.current = null;
    if (!drag || !el) return;
    delete el.dataset.dragging;
    if (!dismiss) {
      setOffset(0);
      return;
    }
    // 닫는 애니메이션이 끈 자리에서 시작하도록 값은 그대로 둔다
    onDismiss();
    // 제어 모드에서 부모가 닫지 않으면(열린 채면) 제자리로 돌아온다
    requestAnimationFrame(() => {
      if (el.isConnected && el.dataset.state === 'open') setOffset(0);
    });
  };

  const dragProps = enabled
    ? {
        onPointerDown(event: PointerEvent<HTMLElement>) {
          if (event.pointerType === 'mouse' && event.button !== 0) return;
          // 닫기 버튼 등은 눌림을 가져가면 click 이 사라지므로 끌기를 시작하지 않는다
          if ((event.target as HTMLElement).closest('button, a, input, select, textarea')) return;
          const el = contentRef.current;
          if (!el) return;
          state.current = {
            startY: event.clientY,
            startAt: performance.now(),
            height: el.getBoundingClientRect().height,
            dy: 0,
          };
          el.dataset.dragging = '';
          event.currentTarget.setPointerCapture?.(event.pointerId);
        },
        onPointerMove(event: PointerEvent<HTMLElement>) {
          const drag = state.current;
          if (!drag) return;
          drag.dy = Math.max(0, event.clientY - drag.startY);
          setOffset(drag.dy);
        },
        onPointerUp() {
          const drag = state.current;
          if (!drag) return;
          const elapsed = Math.max(performance.now() - drag.startAt, 1);
          const far = drag.dy > drag.height * DISMISS_RATIO;
          const fast = drag.dy >= MIN_FLICK && drag.dy / elapsed > DISMISS_VELOCITY;
          finish(far || fast);
        },
        onPointerCancel() {
          finish(false);
        },
      }
    : undefined;

  return { contentRef, dragProps };
}
