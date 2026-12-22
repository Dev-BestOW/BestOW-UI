import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import * as styles from './BottomCTA.css';

export interface BottomCTAProps extends HTMLAttributes<HTMLDivElement> {
  /** 버튼 위에 가운데 정렬로 보이는 한 줄 설명 */
  description?: ReactNode;
}

/**
 * 화면 아래에 붙는 버튼 영역(모바일 가입·결제의 "다음"·"결제하기"). 버튼 1~2개를 자식으로 두면 같은 너비가 된다(`size="lg"` 권장).
 * `position: sticky` 라 본문 뒤에 두면 본문을 영구히 덮지 않는다 — 내용이 짧을 때 화면 맨 아래에 두려면 부모를
 * 세로 flex + `min-height: 100dvh` 로 만든다. 부모에 `overflow: hidden` 이 있으면 붙지 않는다.
 * 아이폰 홈 표시줄 여백은 viewport 에 `viewport-fit=cover` 가 있을 때 들어온다. 가상 키보드 위로 따라 올리지는 않는다.
 * hook 이 없어 서버 컴포넌트로도 렌더링된다.
 */
export const BottomCTA = /* @__PURE__ */ forwardRef<HTMLDivElement, BottomCTAProps>(function BottomCTA(
  { description, className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx(styles.root, className)} data-bottom-cta="" {...rest}>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.actions}>{children}</div>
    </div>
  );
});
