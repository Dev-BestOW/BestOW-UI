import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { Button } from '../Button';
import { BottomCTA } from './BottomCTA';

describe('BottomCTA', () => {
  it('설명을 버튼보다 먼저 읽게 그리고, 버튼은 그대로 버튼이다', () => {
    render(
      <BottomCTA description="다음 단계에서 인증해요">
        <Button>다음</Button>
      </BottomCTA>,
    );
    const description = screen.getByText('다음 단계에서 인증해요');
    const button = screen.getByRole('button', { name: '다음' });
    expect(description.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });

  it('설명이 없으면 문단을 만들지 않고, 역할을 더하지 않는다', () => {
    const { container } = render(
      <BottomCTA>
        <Button>다음</Button>
      </BottomCTA>,
    );
    expect(container.querySelector('p')).toBeNull();
    expect(container.firstElementChild?.getAttribute('role')).toBeNull();
  });

  it('data-bottom-cta 표시(포커스 여백 선택자가 쓴다)와 ref·className·속성을 루트에 단다', () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(
      <BottomCTA ref={ref} className="custom" id="cta">
        <Button>다음</Button>
      </BottomCTA>,
    );
    const root = container.firstElementChild!;
    expect(ref.current).toBe(root);
    expect(root.hasAttribute('data-bottom-cta')).toBe(true);
    expect(root.classList.contains('custom')).toBe(true);
    expect(root.id).toBe('cta');
  });
});
