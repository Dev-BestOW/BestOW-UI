import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Badge } from '../Badge';
import { Switch } from '../Switch';
import { List, ListItem } from './List';

describe('List · ListItem', () => {
  it('ul > li 구조라 스크린리더가 목록과 항목 수를 안다', () => {
    render(
      <List aria-label="설정">
        <ListItem title="내 정보" />
        <ListItem title="알림" />
        <ListItem title="앱 버전" />
      </List>,
    );
    const list = screen.getByRole('list', { name: '설정' });
    expect(list.tagName).toBe('UL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
  });

  it('leading · title · description · trailing 순서로 그린다', () => {
    render(
      <List>
        <ListItem leading={<i data-testid="lead" />} title="알림" description="푸시 알림" trailing={<b>켜짐</b>} />
      </List>,
    );
    const text = screen.getByRole('listitem').textContent;
    expect(text).toBe('알림푸시 알림켜짐');
    const order = ['lead', '알림', '푸시 알림', '켜짐'].map((t) =>
      t === 'lead' ? screen.getByTestId('lead') : screen.getByText(t),
    );
    for (let i = 1; i < order.length; i++) {
      expect(order[i - 1]!.compareDocumentPosition(order[i]!) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    }
  });

  it('눌리지 않는 행은 링크·버튼이 아니고 Tab 으로 포커스를 받지 않는다', async () => {
    const user = userEvent.setup();
    render(
      <List>
        <ListItem title="앱 버전" trailing="2.3.1" />
      </List>,
    );
    expect(screen.queryByRole('link')).toBeNull();
    expect(screen.queryByRole('button')).toBeNull();
    await user.tab();
    expect(document.body).toBe(document.activeElement);
  });

  it('as="a" 행은 링크이고 이름에 제목·설명·값이 모두 들어가며 화살표는 숨긴다', () => {
    render(
      <List>
        <ListItem as="a" href="/me" title="내 정보" description="이름·연락처" trailing="완료" chevron />
      </List>,
    );
    const link = screen.getByRole('link', { name: /내 정보.*이름·연락처.*완료/ });
    expect(link.getAttribute('href')).toBe('/me');
    expect(link.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('chevron 이 없으면 화살표를 그리지 않는다', () => {
    render(
      <List>
        <ListItem as="a" href="/me" title="내 정보" />
      </List>,
    );
    expect(screen.getByRole('link').querySelector('svg')).toBeNull();
  });

  it('as="button" 행은 type="button"(폼을 제출하지 않음)이고 클릭·Tab·Enter 로 동작한다', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSubmit = vi.fn((e: { preventDefault(): void }) => e.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <List>
          <ListItem as="button" title="로그아웃" onClick={onClick} />
        </List>
      </form>,
    );
    const button = screen.getByRole('button', { name: '로그아웃' });
    expect(button.getAttribute('type')).toBe('button');
    await user.tab();
    expect(document.activeElement).toBe(button);
    await user.keyboard('{Enter}');
    await user.click(button);
    expect(onClick).toHaveBeenCalledTimes(2);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('asChild 는 자식 요소를 행으로 쓰고 href·onClick 을 그대로 둔다', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((e: { preventDefault(): void }) => e.preventDefault());
    render(
      <List>
        <ListItem asChild title="도움말" description="자주 묻는 질문" chevron>
          {/* ListItem 이 안쪽 내용을 채운다 */}
          {/* eslint-disable-next-line jsx-a11y/anchor-has-content */}
          <a href="/help" onClick={onClick} />
        </ListItem>
      </List>,
    );
    const link = screen.getByRole('link', { name: /도움말.*자주 묻는 질문/ });
    expect(link.getAttribute('href')).toBe('/help');
    expect(link.parentElement?.tagName).toBe('LI');
    await user.click(link);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('스위치 행: 행은 눌리지 않고 Switch 가 이름을 가진 채 토글된다', async () => {
    const user = userEvent.setup();
    render(
      <List>
        <ListItem title="알림" trailing={<Switch aria-label="알림" />} />
      </List>,
    );
    const toggle = screen.getByRole('switch', { name: '알림' });
    await user.click(toggle);
    expect(toggle.getAttribute('aria-checked')).toBe('true');
  });

  it('as="label" 이면 제목을 눌러도 Switch 가 토글되고 이름은 제목이다', async () => {
    const user = userEvent.setup();
    render(
      <List>
        <ListItem as="label" title="마케팅 수신" trailing={<Switch />} />
      </List>,
    );
    const toggle = screen.getByRole('switch', { name: /마케팅 수신/ });
    await user.click(screen.getByText('마케팅 수신'));
    expect(toggle.getAttribute('aria-checked')).toBe('true');
  });

  it('trailing 에 Badge 같은 노드도 그대로 그린다', () => {
    render(
      <List>
        <ListItem title="요금제" trailing={<Badge>Pro</Badge>} />
      </List>,
    );
    expect(screen.getByText('Pro')).toBeTruthy();
  });

  it('divided={false} 는 구분선을 끄는 표시를 ul 에 단다', () => {
    const { rerender } = render(<List aria-label="a" />);
    expect(screen.getByRole('list').hasAttribute('data-undivided')).toBe(false);
    rerender(<List aria-label="a" divided={false} />);
    expect(screen.getByRole('list').hasAttribute('data-undivided')).toBe(true);
  });

  it('ref 는 행 요소로, className·나머지 속성도 행 요소로 간다', () => {
    const ref = createRef<HTMLElement>();
    render(
      <List>
        <ListItem ref={ref} title="행" className="custom" data-x="1" />
      </List>,
    );
    expect(ref.current?.tagName).toBe('DIV');
    expect(ref.current?.classList.contains('custom')).toBe(true);
    expect(ref.current?.getAttribute('data-x')).toBe('1');
    expect(ref.current?.parentElement?.tagName).toBe('LI');
  });
});
