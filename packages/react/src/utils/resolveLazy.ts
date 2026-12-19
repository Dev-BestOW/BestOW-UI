import type { ReactNode } from 'react';

interface LazyNode {
  $$typeof: symbol;
  _payload: unknown;
  _init: (payload: unknown) => ReactNode;
}

/**
 * 서버 컴포넌트가 넘긴 자식은 요소 대신 지연 참조(react.lazy)로 올 수 있다 — React Flight 는 서버 데이터가 3,200바이트를 넘은 뒤의
 * 요소를 따로 보낸다. 자식을 직접 복제하려면 먼저 풀어야 한다. 아직 도착하지 않았으면 React 처럼 thenable 을 던져 Suspense 가 기다린다.
 * (`use()` 는 React 18 에 없어 React 가 내부에서 쓰는 _init 을 부른다)
 */
export function resolveLazy(node: ReactNode): ReactNode {
  const lazy = node as unknown as LazyNode | null | undefined;
  return lazy?.$$typeof === Symbol.for('react.lazy') ? resolveLazy(lazy._init(lazy._payload)) : node;
}
