import { warnOnce } from '../../utils/warnOnce';

export type TimePeriod = 'am' | 'pm';

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/;

/** 'HH:mm'(24시간) 이면 자정부터의 분, 아니면 null */
export function parseTime(time: string): number | null {
  const match = TIME_PATTERN.exec(time);
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function toTime(minutes: number): string {
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`;
}

export interface BuildTimesOptions {
  min?: string;
  max?: string;
  step?: number;
  times?: string[];
}

/**
 * 고를 수 있는 칸 목록. `times` 를 주면 그 순서 그대로(잘못된 항목·중복은 뺌),
 * 아니면 min 부터 max 까지(둘 다 포함) step 분 간격. 잘못된 설정은 화면을 깨지 않고 개발 모드에서 경고한다.
 */
export function buildTimes({ min = '09:00', max = '18:00', step = 30, times }: BuildTimesOptions): string[] {
  if (times) {
    const seen = new Set<string>();
    for (const time of times) {
      if (parseTime(time) === null) {
        warnOnce(`TimeSlotPicker: times 의 "${time}" 는 'HH:mm'(24시간) 형식이 아니라 뺐어요.`);
      } else {
        seen.add(time);
      }
    }
    return [...seen];
  }
  const start = parseTime(min);
  const end = parseTime(max);
  if (start === null || end === null || start > end || !Number.isInteger(step) || step < 1) {
    warnOnce(
      `TimeSlotPicker: min="${min}"·max="${max}"·step=${step} 로는 칸을 만들 수 없어요. 'HH:mm'(24시간), min ≤ max, step 은 1 이상 정수(분).`,
    );
    return [];
  }
  const result: string[] = [];
  for (let minutes = start; minutes <= end; minutes += step) result.push(toTime(minutes));
  return result;
}

/** 00:00~11:59 는 오전, 12:00~23:59 는 오후 */
export function toPeriod(time: string): TimePeriod {
  return (parseTime(time) ?? 0) < 12 * 60 ? 'am' : 'pm';
}

/** 칸에 보일 글자. 12시간은 앞 0 없이(00:00·12:00 은 12:00), 24시간은 그대로 */
export function formatSlot(time: string, hourCycle: 12 | 24): string {
  if (hourCycle === 24) return time;
  const [hour, minute] = time.split(':');
  const h12 = Number(hour) % 12 || 12;
  return `${h12}:${minute}`;
}

/** 오전·오후 묶음(빈 묶음은 뺌). 묶음 안은 입력 순서 그대로 */
export function groupTimes(times: string[]): { period: TimePeriod; times: string[] }[] {
  const groups = (['am', 'pm'] as const).map((period) => ({
    period,
    times: times.filter((time) => toPeriod(time) === period),
  }));
  return groups.filter((group) => group.times.length > 0);
}
