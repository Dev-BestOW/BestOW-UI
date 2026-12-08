import { afterEach, describe, expect, it, vi } from 'vitest';
import { buildTimes, formatSlot, groupTimes, parseTime, toPeriod } from './timeSlots';

describe('parseTime', () => {
  it("'HH:mm' 만 분으로 바꾼다", () => {
    expect(parseTime('00:00')).toBe(0);
    expect(parseTime('09:30')).toBe(570);
    expect(parseTime('23:59')).toBe(1439);
    expect(parseTime('9:00')).toBeNull();
    expect(parseTime('24:00')).toBeNull();
    expect(parseTime('12:60')).toBeNull();
    expect(parseTime('')).toBeNull();
  });
});

describe('buildTimes', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  afterEach(() => warn.mockClear());

  it('기본은 09:00 ~ 18:00, 30분 간격(둘 다 포함)', () => {
    const times = buildTimes({});
    expect(times).toHaveLength(19);
    expect(times[0]).toBe('09:00');
    expect(times.at(-1)).toBe('18:00');
  });

  it('max 가 간격에 맞지 않으면 그 앞 칸까지', () => {
    expect(buildTimes({ min: '09:00', max: '10:45', step: 30 })).toEqual(['09:00', '09:30', '10:00', '10:30']);
  });

  it('5분 간격 하루는 288칸', () => {
    expect(buildTimes({ min: '00:00', max: '23:55', step: 5 })).toHaveLength(288);
  });

  it('times 를 주면 min·max·step 을 무시하고 준 순서대로, 잘못된 항목·중복은 뺀다', () => {
    expect(buildTimes({ min: '09:00', times: ['14:00', '9:00', '10:00', '25:00', '14:00'] })).toEqual([
      '14:00',
      '10:00',
    ]);
    expect(warn).toHaveBeenCalled();
  });

  it('min > max·잘못된 형식·step 이 1 미만이거나 정수가 아니면 빈 목록 + 경고', () => {
    expect(buildTimes({ min: '18:00', max: '09:00' })).toEqual([]);
    expect(buildTimes({ min: '9:00' })).toEqual([]);
    expect(buildTimes({ step: 0 })).toEqual([]);
    expect(buildTimes({ step: 7.5 })).toEqual([]);
    expect(warn).toHaveBeenCalled();
  });
});

describe('오전/오후·칸 글자', () => {
  it('00:00 은 오전 12:00, 12:00 은 오후 12:00', () => {
    expect(toPeriod('00:00')).toBe('am');
    expect(formatSlot('00:00', 12)).toBe('12:00');
    expect(toPeriod('11:59')).toBe('am');
    expect(toPeriod('12:00')).toBe('pm');
    expect(formatSlot('12:00', 12)).toBe('12:00');
  });

  it('12시간은 앞 0 없이, 24시간은 그대로', () => {
    expect(formatSlot('09:30', 12)).toBe('9:30');
    expect(formatSlot('14:30', 12)).toBe('2:30');
    expect(formatSlot('09:30', 24)).toBe('09:30');
    expect(formatSlot('14:30', 24)).toBe('14:30');
  });

  it('groupTimes 는 빈 묶음을 빼고 오전 먼저, 묶음 안은 입력 순서', () => {
    expect(groupTimes(['14:00', '09:00', '10:00'])).toEqual([
      { period: 'am', times: ['09:00', '10:00'] },
      { period: 'pm', times: ['14:00'] },
    ]);
    expect(groupTimes(['13:00'])).toEqual([{ period: 'pm', times: ['13:00'] }]);
    expect(groupTimes([])).toEqual([]);
  });
});
