import { Slot, Slottable } from '@radix-ui/react-slot';
import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { ChevronRightIcon } from '@bestow-ui/icons';
import { cx } from '../../utils/cx';
import type { PolymorphicComponent } from '../../utils/polymorphic';
import * as styles from './List.css';

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  /** 행 사이 구분선 (기본 true) */
  divided?: boolean;
}

/**
 * 행이 줄지어 있는 목록(설정·내 정보·알림). `<ul>` 안에 {@link ListItem} 을 둔다.
 * 스크린리더가 "목록, N개 항목" 으로 읽으니 화면에서 목록의 이름이 필요하면 `aria-label` 을 준다.
 */
export const List = /* @__PURE__ */ forwardRef<HTMLUListElement, ListProps>(function List(
  { divided = true, className, ...rest },
  ref,
) {
  return <ul ref={ref} className={cx(styles.list, className)} data-undivided={divided ? undefined : ''} {...rest} />;
});

type ListItemBase = Omit<HTMLAttributes<HTMLElement>, 'title'>;

export interface ListItemProps extends ListItemBase {
  /** 제목 */
  title: ReactNode;
  /** 제목 아래 설명 */
  description?: ReactNode;
  /** 왼쪽 아이콘·Avatar. 아이콘은 장식이라 스크린리더에서 숨겨진다 */
  leading?: ReactNode;
  /**
   * 오른쪽 값·Badge·Switch. 행 전체가 눌리는 행(`as`·`asChild`)에서는 **표시만** 둔다 —
   * 링크·버튼 안에 버튼·링크·Switch 를 넣을 수 없다. 켜고 끄는 행은 눌리지 않는 행에 Switch 를 두거나 `as="label"` 로 감싼다
   */
  trailing?: ReactNode;
  /** 오른쪽 화살표(›) — 다른 화면으로 가는 행. 장식이라 스크린리더에서 숨겨진다 */
  chevron?: boolean;
  /**
   * 행을 그릴 요소 (기본 `div` — 눌리지 않음). `a`·`button`·`label`·라우터 링크(`as={NextLink}`)를 주면 눌리는 행이 된다.
   * `button` 은 `type="button"` 이 기본이다. 컴포넌트(함수)를 넘기므로 서버 컴포넌트에서는 쓸 수 없다 → 그때는 asChild 를 쓴다
   */
  as?: ElementType;
  /**
   * 자식 요소(링크 등)를 행으로 쓴다. 자식은 속성만 가진 빈 요소로 준다. 서버 컴포넌트에서도 쓸 수 있다.
   * @example <ListItem asChild title="도움말" chevron><NextLink href="/help" /></ListItem>
   */
  asChild?: boolean;
}

/** {@link List} 의 한 행: leading · 제목(+설명) · trailing · 화살표. `as`·`asChild` 를 주면 링크·버튼처럼 눌린다. */
export const ListItem = /* @__PURE__ */ forwardRef<HTMLElement, ListItemProps>(function ListItem(
  { title, description, leading, trailing, chevron, as, asChild, className, children, ...rest },
  ref,
) {
  const Row: ElementType = as ?? 'div';
  const pressable = Boolean(as || asChild);
  const rowClassName = cx(styles.row({ pressable }), className);
  const content = (
    <>
      {leading && <span className={styles.leading}>{leading}</span>}
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      {trailing && <span className={styles.trailing}>{trailing}</span>}
      {chevron && <ChevronRightIcon size={20} className={styles.chevron} />}
    </>
  );
  return (
    <li className={styles.item}>
      {asChild ? (
        <Slot ref={ref} className={rowClassName} {...rest}>
          <Slottable>{children}</Slottable>
          {content}
        </Slot>
      ) : (
        <Row ref={ref} className={rowClassName} {...(Row === 'button' ? { type: 'button' } : {})} {...rest}>
          {content}
        </Row>
      )}
    </li>
  );
}) as PolymorphicComponent<ListItemProps, HTMLElement, ListItemBase>;
