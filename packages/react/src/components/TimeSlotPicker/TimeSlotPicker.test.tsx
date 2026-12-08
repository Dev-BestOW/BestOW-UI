import { createRef } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { en } from '../../i18n/en';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { TimeSlotPicker } from './TimeSlotPicker';

const radio = (name: string) => screen.getByRole('radio', { name }) as HTMLInputElement;

describe('TimeSlotPicker', () => {
  it('label 로 이름 붙은 radiogroup 에 기본 09:00~18:00 30분 칸 19개', () => {
    const ref = createRef<HTMLDivElement>();
    render(<TimeSlotPicker ref={ref} label="방문 시간" />);
    const group = screen.getByRole('radiogroup', { name: '방문 시간' });
    expect(ref.current).toBe(group);
    expect(within(group).getAllByRole('radio')).toHaveLength(19);
  });

  it('오전·오후 묶음으로 나누고, 칸 이름은 "오전 9:30"(화면 글자 9:30 포함)', () => {
    render(<TimeSlotPicker label="방문 시간" />);
    const am = screen.getByRole('group', { name: '오전' });
    const pm = screen.getByRole('group', { name: '오후' });
    expect(within(am).getAllByRole('radio')).toHaveLength(6);
    expect(within(pm).getAllByRole('radio')).toHaveLength(13);
    expect(radio('오전 9:30').value).toBe('09:30');
    expect(radio('오후 12:00').value).toBe('12:00');
    expect(radio('오후 2:30').value).toBe('14:30');
    // 화면에 보이는 칸 글자
    expect(screen.getByText('9:30').getAttribute('aria-hidden')).toBe('true');
  });

  it('칸이 한쪽뿐이면 그 묶음만 그린다', () => {
    render(<TimeSlotPicker label="시간" min="13:00" max="15:00" step={60} />);
    expect(screen.queryByRole('group', { name: '오전' })).toBeNull();
    expect(screen.getByRole('group', { name: '오후' })).toBeTruthy();
  });

  it('groupByPeriod={false} 면 묶음 없이 칸 글자에 "오후 2:30"', () => {
    render(<TimeSlotPicker label="시간" times={['09:00', '14:30']} groupByPeriod={false} />);
    expect(screen.queryByRole('group')).toBeNull();
    // 화면 글자(aria-hidden)에 오전/오후가 함께 보인다
    expect(screen.getAllByText('오후 2:30').some((el) => el.getAttribute('aria-hidden') === 'true')).toBe(true);
    expect(radio('오후 2:30').value).toBe('14:30');
  });

  it('hourCycle={24} 면 "14:30", 묶음 없음', () => {
    render(<TimeSlotPicker label="시간" times={['09:00', '14:30']} hourCycle={24} />);
    expect(screen.queryByRole('group')).toBeNull();
    expect(radio('14:30').value).toBe('14:30');
    expect(radio('09:00').value).toBe('09:00');
  });

  it('isTimeDisabled 칸은 disabled 이고 이름·화면에 "마감"', () => {
    const onValueChange = vi.fn();
    render(
      <TimeSlotPicker
        label="시간"
        times={['10:00', '11:00']}
        isTimeDisabled={(t) => t === '11:00'}
        onValueChange={onValueChange}
      />,
    );
    const closed = radio('오전 11:00 마감');
    expect(closed.disabled).toBe(true);
    expect(radio('오전 10:00').disabled).toBe(false);
    expect(screen.getByText('마감').getAttribute('aria-hidden')).toBe('true');
    // 화면의 칸(label)을 눌러도 고르지 않는다
    fireEvent.click(screen.getByText('11:00'));
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('unavailableLabel 로 마감 글자를 바꾼다', () => {
    render(<TimeSlotPicker label="시간" times={['10:00']} isTimeDisabled={() => true} unavailableLabel="예약 불가" />);
    expect(radio('오전 10:00 예약 불가').disabled).toBe(true);
  });

  it('칸을 누르면 고르고 onValueChange("HH:mm")', () => {
    const onValueChange = vi.fn();
    render(<TimeSlotPicker label="시간" onValueChange={onValueChange} />);
    fireEvent.click(screen.getByText('9:30'));
    expect(onValueChange).toHaveBeenCalledWith('09:30');
    expect(radio('오전 9:30').checked).toBe(true);
  });

  it('비제어 defaultValue', () => {
    render(<TimeSlotPicker label="시간" defaultValue="14:00" />);
    expect(radio('오후 2:00').checked).toBe(true);
  });

  it('제어 value 가 목록에 없거나 마감이어도 다른 칸을 고르지 않고 콜백도 부르지 않는다', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<TimeSlotPicker label="시간" value="08:00" onValueChange={onValueChange} />);
    expect(screen.getAllByRole('radio').some((r) => (r as HTMLInputElement).checked)).toBe(false);
    rerender(
      <TimeSlotPicker label="시간" value="10:00" isTimeDisabled={(t) => t === '10:00'} onValueChange={onValueChange} />,
    );
    expect(radio('오전 10:00 마감').checked).toBe(true);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('value 를 undefined 로 시작해도 제어 모드(경고 없음)', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { rerender } = render(<TimeSlotPicker label="시간" value={undefined} />);
    rerender(<TimeSlotPicker label="시간" value="09:00" />);
    expect(radio('오전 9:00').checked).toBe(true);
    expect(error.mock.calls.flat().join(' ')).not.toMatch(/controlled/);
    error.mockRestore();
  });

  it('name 이 있으면 폼에 "HH:mm" 이 제출되고, 없으면 제출되지 않는다', () => {
    const { container, rerender } = render(
      <form>
        <TimeSlotPicker label="시간" name="visit" defaultValue="09:30" />
      </form>,
    );
    expect(new FormData(container.querySelector('form')!).get('visit')).toBe('09:30');
    rerender(
      <form>
        <TimeSlotPicker label="시간" defaultValue="09:30" />
      </form>,
    );
    expect([...new FormData(container.querySelector('form')!).keys()]).toEqual([]);
  });

  it('error·helperText·required 를 그룹에 연결한다', () => {
    render(<TimeSlotPicker label="시간" error helperText="시간을 골라 주세요" required />);
    const group = screen.getByRole('radiogroup');
    expect(group.getAttribute('aria-invalid')).toBe('true');
    expect(group.getAttribute('aria-required')).toBe('true');
    expect(group.getAttribute('aria-describedby')).toBe(screen.getByText('시간을 골라 주세요').id);
  });

  it('disabled 면 모든 칸이 비활성', () => {
    render(<TimeSlotPicker label="시간" times={['09:00', '10:00']} disabled />);
    expect(screen.getAllByRole('radio').every((r) => (r as HTMLInputElement).disabled)).toBe(true);
  });

  it('영어 문구 묶음이면 "9:30 AM", 묶음 제목 AM·PM, Unavailable', () => {
    render(
      <LocaleProvider messages={en}>
        <TimeSlotPicker label="Time" times={['09:30', '14:00']} isTimeDisabled={(t) => t === '14:00'} />
      </LocaleProvider>,
    );
    expect(screen.getByRole('group', { name: 'AM' })).toBeTruthy();
    expect(radio('9:30 AM').value).toBe('09:30');
    expect(radio('2:00 PM Unavailable').disabled).toBe(true);
  });
});
