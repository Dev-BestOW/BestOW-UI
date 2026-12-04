import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePortalProps } from '../../theme/ThemeProvider';
import { useMessages } from '../../i18n/LocaleProvider';
import { cx } from '../../utils/cx';
import { useReturnFocus } from '../../utils/useReturnFocus';
import { Button } from '../Button';
import * as styles from '../Modal/Modal.css';

export interface AlertDialogProps {
  /** 열림 상태 (제어 모드) */
  open?: boolean;
  /** 처음 열림 상태 (비제어 모드) */
  defaultOpen?: boolean;
  /** 열림 상태가 바뀔 때 호출된다 */
  onOpenChange?: (open: boolean) => void;
  /** 클릭하면 대화상자를 여는 요소. 버튼 등 포커스 가능한 요소 하나여야 한다 */
  trigger?: ReactNode;
  /** 묻는 말 (스크린리더가 대화상자 이름으로 읽는다). 예: "주문을 삭제할까요?" */
  title: ReactNode;
  /** 결과 안내. 예: "삭제하면 되돌릴 수 없어요." */
  description?: ReactNode;
  /** 설명 아래 추가 본문 (실패 안내 등) */
  children?: ReactNode;
  /** 확인 버튼 색. 삭제·탈퇴처럼 되돌릴 수 없으면 danger */
  color?: 'primary' | 'danger';
  /** 확인 버튼 글자 — 기본 "확인". "삭제" 처럼 하는 일을 적으면 더 분명하다 */
  confirmLabel?: ReactNode;
  /** 취소 버튼 글자 — 기본 "취소" */
  cancelLabel?: ReactNode;
  /**
   * 확인을 누르면 호출된다. 이 함수가 끝나면 닫힌다.
   * Promise 를 돌려주면 끝날 때까지 확인 버튼이 로딩으로 바뀌고 취소·Esc·바깥 클릭으로 닫히지 않는다.
   * 성공하면 닫히고, 거절되면 열린 채로 남아 다시 시도할 수 있다. 실패 안내는 children 에 `<Alert role="alert">` 로 보여 준다
   * (나중에 나타나는 안내라 role="alert" 를 줘야 스크린리더가 바로 읽는다). 이 함수가 동기로 던진 오류는 잡지 않고 그대로 던져진다.
   */
  // 함수 타입 두 개의 유니온으로 둔다 — `() => void | PromiseLike` 로 쓰면 `() => ok && run()` 처럼 다른 값을 돌려주는 흔한 함수가 타입 오류가 난다
  onConfirm?: (() => void) | (() => PromiseLike<unknown>);
  /** 내용 영역 className */
  className?: string;
  /**
   * 닫힐 때 포커스를 어디로 보낼지 정한다. 기본은 대화상자를 연 요소로 돌아간다.
   * `event.preventDefault()` 후 원하는 요소에 focus() 하면 그쪽으로 보낸다.
   */
  onCloseAutoFocus?: (event: Event) => void;
}

const isThenable = (value: unknown): value is PromiseLike<unknown> =>
  typeof value === 'object' && value !== null && typeof (value as PromiseLike<unknown>).then === 'function';

/**
 * 되돌리기 어려운 일 앞에서 한 번 더 묻는 확인 대화상자. 처음 포커스는 "취소" 이고, 바깥을 눌러도 닫히지 않는다.
 * 그 밖의 결정·입력은 Modal 을 쓴다.
 */
export function AlertDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  color = 'primary',
  confirmLabel,
  cancelLabel,
  onConfirm,
  className,
  onCloseAutoFocus,
}: AlertDialogProps) {
  const portal = usePortalProps();
  const m = useMessages();
  const focus = useReturnFocus(Boolean(trigger), onCloseAutoFocus);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const [innerOpen, setInnerOpen] = useState(defaultOpen ?? false);
  const [pending, setPending] = useState(false);
  const isOpen = open ?? innerOpen;
  // 확인 요청 번호. 닫히거나(부모가 open=false 로 닫는 경우 포함) 사라지면 번호를 올려, 늦게 온 결과가
  // 다음에 연 대화상자를 닫거나 로딩을 풀지 못하게 한다
  const request = useRef(0);
  useEffect(() => {
    if (!isOpen) request.current += 1;
  }, [isOpen]);
  // 닫히면 로딩을 푼다 — effect 가 아니라 열림이 바뀐 렌더에서 맞춘다(React 권장 방식, 한 번 더 그리지 않음)
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (wasOpen !== isOpen) {
    setWasOpen(isOpen);
    if (!isOpen) setPending(false);
  }
  useEffect(
    () => () => {
      request.current += 1;
    },
    [],
  );

  const setOpen = (next: boolean) => {
    // 확인 작업이 끝나기 전에는 Esc·취소·바깥 클릭으로 닫지 않는다 (요청 결과를 놓치지 않게)
    if (pending && !next) return;
    if (open === undefined) setInnerOpen(next);
    onOpenChange?.(next);
  };

  const close = () => {
    if (open === undefined) setInnerOpen(false);
    onOpenChange?.(false);
  };

  const confirm = () => {
    if (pending) return;
    const result: unknown = onConfirm?.();
    if (!isThenable(result)) {
      close();
      return;
    }
    const id = ++request.current;
    setPending(true);
    result.then(
      () => {
        if (request.current !== id) return;
        setPending(false);
        close();
      },
      // 거절은 여기서 받는다(처리되지 않은 rejection 을 남기지 않음). 오류 안내는 앱이 children 으로 보여 준다
      () => {
        if (request.current === id) setPending(false);
      },
    );
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setOpen}>
      {trigger && <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>}
      <Dialog.Portal>
        <Dialog.Overlay className={cx(portal.className, styles.overlay)} style={portal.style} />
        <Dialog.Content
          role="alertdialog"
          className={cx(portal.className, styles.content({ size: 'sm' }), className)}
          style={portal.style}
          // 바깥 클릭·바깥 포커스로 닫히지 않게 한다 (onInteractOutside 가 둘 다 받는다)
          onInteractOutside={(event) => event.preventDefault()}
          onOpenAutoFocus={(event) => {
            focus.onOpenAutoFocus();
            // 실수로 Enter 를 눌러도 확인되지 않게 처음 포커스는 취소에 둔다
            event.preventDefault();
            cancelRef.current?.focus();
          }}
          onCloseAutoFocus={focus.onCloseAutoFocus}
          {...(description ? {} : { 'aria-describedby': undefined })}
        >
          <div className={styles.header}>
            <div className={styles.headings}>
              <Dialog.Title className={styles.title}>{title}</Dialog.Title>
              {description && <Dialog.Description className={styles.description}>{description}</Dialog.Description>}
            </div>
          </div>
          {children && <div className={styles.body}>{children}</div>}
          <div className={styles.footer}>
            <Dialog.Close asChild>
              <Button ref={cancelRef} variant="ghost" color="neutral" disabled={pending}>
                {cancelLabel ?? m.cancel ?? '취소'}
              </Button>
            </Dialog.Close>
            <Button color={color} loading={pending} onClick={confirm}>
              {confirmLabel ?? m.confirm ?? '확인'}
            </Button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
