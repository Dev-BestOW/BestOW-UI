import { forwardRef, memo, useCallback, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { useMessages } from '../../i18n/LocaleProvider';
import { visuallyHidden } from '../../styles/visuallyHidden.css';
import { cx } from '../../utils/cx';
import { mergeRefs } from '../../utils/mergeRefs';
import { useFormReset } from '../../utils/useFormReset';
import { useIsomorphicLayoutEffect } from '../../utils/useIsomorphicLayoutEffect';
import * as fieldStyles from '../Input/Input.css';
import { buildTimes, formatSlot, groupTimes, toPeriod, type TimePeriod } from './timeSlots';
import * as styles from './TimeSlotPicker.css';

export interface TimeSlotPickerProps {
  /** 고른 시각 'HH:mm'(24시간, 제어 모드). 고르지 않았으면 ''. undefined 를 넘겨도 제어 모드로 본다 */
  value?: string;
  /** 처음 고른 시각 (비제어 모드) */
  defaultValue?: string;
  /** 칸을 고를 때 'HH:mm' 으로 호출된다 */
  onValueChange?: (value: string) => void;
  /** 첫 칸 'HH:mm' (기본 '09:00') */
  min?: string;
  /** 마지막 칸 'HH:mm' (기본 '18:00', 포함). 간격에 맞지 않으면 그 앞 칸까지 */
  max?: string;
  /** 칸 간격(분, 기본 30) */
  step?: number;
  /** 칸을 직접 정한다 ('HH:mm' 목록). 주면 min·max·step 은 무시하고 준 순서대로 그린다 */
  times?: string[];
  /** 고를 수 없는 칸(마감·지난 시각). 'HH:mm' 을 받는다 */
  isTimeDisabled?: (time: string) => boolean;
  /** 12: 오전/오후 + "2:30", 24: "14:30" (기본 12) */
  hourCycle?: 12 | 24;
  /** 오전·오후 두 묶음으로 나눠 그린다 (기본: 12시간이면 true) */
  groupByPeriod?: boolean;
  /** 고를 수 없는 칸에 보이고 읽히는 글자 (기본 "마감") */
  unavailableLabel?: string;
  /** 그룹 위 레이블 */
  label?: ReactNode;
  /** 아래 도움말. error 일 때는 에러 메시지로 표시된다 */
  helperText?: ReactNode;
  error?: boolean;
  /** 크기 */
  size?: 'sm' | 'md';
  disabled?: boolean;
  required?: boolean;
  /** form 제출 시 이름 ('HH:mm' 이 제출된다) */
  name?: string;
  id?: string;
  /** label 이 없을 때 스크린리더용 이름 */
  'aria-label'?: string;
  /** 바깥 래퍼 className */
  className?: string;
}

interface TimeSlotProps {
  time: string;
  id: string;
  name: string;
  form: string | undefined;
  checked: boolean;
  disabled: boolean | undefined;
  required: boolean | undefined;
  size: 'sm' | 'md' | undefined;
  accessibleName: string;
  visible: string;
  /** 마감 칸이면 보일 글자 */
  unavailableLabel: string | undefined;
  onSelect: (time: string) => void;
}

/** 칸 하나. props 가 모두 원시값·같은 함수라 고른 칸이 바뀌면 두 칸만 다시 그린다 */
const TimeSlot = /* @__PURE__ */ memo(function TimeSlot({
  time,
  id,
  name,
  form,
  checked,
  disabled,
  required,
  size,
  accessibleName,
  visible,
  unavailableLabel,
  onSelect,
}: TimeSlotProps) {
  return (
    <div className={styles.slot}>
      <input
        type="radio"
        id={id}
        name={name}
        form={form}
        value={time}
        checked={checked}
        onChange={() => onSelect(time)}
        disabled={disabled}
        required={required}
        data-state={checked ? 'checked' : 'unchecked'}
        className={styles.input}
      />
      <label htmlFor={id} className={styles.button({ size })}>
        <span className={visuallyHidden}>{accessibleName}</span>
        <span aria-hidden>{visible}</span>
        {unavailableLabel && (
          <span aria-hidden className={styles.unavailable}>
            {unavailableLabel}
          </span>
        )}
      </label>
    </div>
  );
});

/**
 * 정해진 시간 칸(예약·배송·방문) 중 하나를 고르는 격자.
 *
 * 칸은 네이티브 `<input type="radio">` 라 화살표 이동(마감 칸은 건너뜀)·Tab·폼 제출·`required` 를 브라우저가 처리한다(RadioGroup 과 같음).
 * 아무 시각이나 입력받을 때(알림 시각·영업시간)는 `<input type="time">` 을 쓴다.
 */
export const TimeSlotPicker = /* @__PURE__ */ forwardRef<HTMLDivElement, TimeSlotPickerProps>(
  function TimeSlotPicker(props, ref) {
    const {
      value,
      defaultValue,
      onValueChange,
      min,
      max,
      step,
      times: timesProp,
      isTimeDisabled,
      hourCycle = 12,
      groupByPeriod = hourCycle === 12,
      unavailableLabel: unavailableLabelProp,
      label,
      helperText,
      error,
      size,
      disabled,
      required,
      name,
      id,
      'aria-label': ariaLabel,
      className,
    } = props;
    const m = useMessages();
    const unavailableLabel = unavailableLabelProp ?? m.timeUnavailable ?? '마감';
    const periodLabel = (period: TimePeriod) => (period === 'am' ? (m.am ?? '오전') : (m.pm ?? '오후'));
    const withPeriod = m.timeWithPeriod ?? ((period: string, time: string) => `${period} ${time}`);

    // RadioGroup 과 같은 이유로, value prop 을 넘겼다면 undefined 여도 제어 모드로 본다.
    const isControlled = 'value' in props;
    const [innerValue, setInnerValue] = useState(defaultValue ?? '');
    const current = isControlled ? (value ?? '') : innerValue;

    const generatedId = useId();
    const baseId = id ?? generatedId;
    const labelId = label ? `${baseId}-label` : undefined;
    const helperId = helperText ? `${baseId}-helper` : undefined;
    // name 이 없으면 만든 이름으로 묶고 없는 form id 를 가리켜 제출에서 뗀다(RadioGroup 참고)
    const groupName = name ?? `${baseId}-time`;
    const detachedForm = name ? undefined : `${baseId}-no-form`;

    // times 배열은 렌더마다 새로 만들어 넘기는 경우가 많아 내용으로 비교한다
    const timesKey = timesProp?.join(',');
    const times = useMemo(
      () =>
        buildTimes({ min, max, step, times: timesKey === undefined ? undefined : timesKey ? timesKey.split(',') : [] }),
      [min, max, step, timesKey],
    );
    const groups = useMemo(
      () => (groupByPeriod ? groupTimes(times) : [{ period: undefined, times }]),
      [groupByPeriod, times],
    );

    const rootRef = useRef<HTMLDivElement>(null);
    useFormReset(rootRef, () => {
      if (isControlled) return;
      const next = defaultValue ?? '';
      setInnerValue(next);
      if (next !== current) onValueChange?.(next);
    });

    const handleChange = (next: string) => {
      if (next === current) return;
      if (!isControlled) setInnerValue(next);
      onValueChange?.(next);
    };
    // 칸(memo)에 늘 같은 함수를 넘겨, 하나를 고를 때 바뀐 두 칸만 다시 그리게 한다(5분 간격 하루처럼 칸이 수백 개일 때를 위해)
    const handleChangeRef = useRef(handleChange);
    useIsomorphicLayoutEffect(() => {
      handleChangeRef.current = handleChange;
    });
    const onSelect = useCallback((next: string) => handleChangeRef.current(next), []);

    const renderSlot = (time: string, grouped: boolean) => {
      const slot = formatSlot(time, hourCycle);
      // 칸 글자와 접근 가능한 이름. 묶음 제목이 보이면 칸에는 숫자만 두고, 이름은 "오전 9:30 마감" 처럼 온전하게
      // 숨긴 글자 하나로 넣는다(조각으로 나누면 조각 끝 공백이 이름 계산에서 잘려 "오전9:30" 이 된다).
      // 화면 글자는 이름에 늘 그대로 들어 있다(label-content-name-mismatch).
      const full = hourCycle === 12 ? withPeriod(periodLabel(toPeriod(time)), slot) : slot;
      const visible = grouped ? slot : full;
      const unavailable = isTimeDisabled?.(time) ?? false;
      return (
        <TimeSlot
          key={time}
          time={time}
          id={`${baseId}-${time}`}
          name={groupName}
          form={detachedForm}
          checked={time === current}
          disabled={disabled || unavailable}
          required={required}
          size={size}
          accessibleName={unavailable ? `${full} ${unavailableLabel}` : full}
          visible={visible}
          unavailableLabel={unavailable ? unavailableLabel : undefined}
          onSelect={onSelect}
        />
      );
    };

    return (
      <div className={cx(fieldStyles.field, className)}>
        {label && (
          <span id={labelId} className={cx(fieldStyles.label, styles.groupLabel)}>
            {label}
            {required && (
              <span className={fieldStyles.requiredMark} aria-hidden>
                *
              </span>
            )}
          </span>
        )}
        <div
          ref={mergeRefs(ref, rootRef)}
          id={baseId}
          role="radiogroup"
          aria-label={ariaLabel}
          aria-labelledby={labelId}
          aria-describedby={helperId}
          aria-invalid={error || undefined}
          aria-required={required || undefined}
          data-disabled={disabled || undefined}
          className={styles.root}
        >
          {groups.map(({ period, times: groupTimesList }) => {
            const headingId = period ? `${baseId}-${period}` : undefined;
            const grid = <div className={styles.grid}>{groupTimesList.map((time) => renderSlot(time, !!period))}</div>;
            if (!period) return <div key="all">{grid}</div>;
            return (
              <div key={period} role="group" aria-labelledby={headingId} className={styles.group}>
                <span id={headingId} className={styles.periodTitle}>
                  {periodLabel(period)}
                </span>
                {grid}
              </div>
            );
          })}
        </div>
        {helperText && (
          <p id={helperId} className={fieldStyles.helperText({ error })}>
            {helperText}
          </p>
        )}
      </div>
    );
  },
);
