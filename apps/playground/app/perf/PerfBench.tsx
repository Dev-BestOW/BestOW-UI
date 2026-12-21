'use client';

// 성능 측정용 화면. 숫자(항목 수)를 바꾸면 측정값이 바뀌어 main 과 비교가 어긋나니, 바꿀 때는 perf/README 에 적는다.
import { useState } from 'react';
import {
  AmountInput,
  Checkbox,
  Combobox,
  DatePicker,
  List,
  ListItem,
  MultiCombobox,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TimeSlotPicker,
  Typography,
} from '@bestow-ui/react';

const REGIONS = [
  '서울',
  '부산',
  '대구',
  '인천',
  '광주',
  '대전',
  '울산',
  '세종',
  '경기',
  '강원',
  '충북',
  '충남',
  '전북',
  '전남',
  '경북',
  '경남',
  '제주',
];
const WORDS = ['국민', '하나', '우리', '신한', '농협', '기업', '새마을', '우체국', '수협', '카카오', '토스', '케이'];

/** 큰 목록 — 지역 + 낱말 + 번호로 서로 다른 한글 이름 5,000개 (초성 검색이 실제처럼 걸리게) */
const PERF_OPTION_COUNT = 5000;
const options = Array.from({ length: PERF_OPTION_COUNT }, (_, i) => ({
  value: `item-${i}`,
  label: `${REGIONS[i % REGIONS.length]} ${WORDS[Math.floor(i / REGIONS.length) % WORDS.length]} ${String(i).padStart(4, '0')}`,
}));

const PERF_LIST_COUNT = 1000;

const PERF_ROW_COUNT = 500;
const rows = Array.from({ length: PERF_ROW_COUNT }, (_, i) => ({
  id: `ROW-${String(i).padStart(4, '0')}`,
  name: options[i]!.label,
  amount: (i * 7919) % 1000000,
}));

export function PerfBench() {
  const [city, setCity] = useState('');
  const [cities, setCities] = useState<string[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [date, setDate] = useState('');
  const [amount, setAmount] = useState<number | null>(null);
  const [time, setTime] = useState('');
  const [starred, setStarred] = useState<number[]>([]);
  const allSelected = selected.length === rows.length;

  return (
    <Stack gap={6}>
      <Typography variant="h1">성능 측정</Typography>
      <Combobox label="큰 목록" options={options} value={city} onValueChange={setCity} />
      <MultiCombobox label="큰 목록 여러 개" options={options} value={cities} onValueChange={setCities} />
      <DatePicker label="날짜" value={date} onValueChange={setDate} today="2026-12-04" />
      <AmountInput label="금액" value={amount} onValueChange={setAmount} />
      {/* 5분 간격 하루 288칸 — 칸을 아주 많이 쓰는 경우 */}
      <TimeSlotPicker label="시간 288칸" min="00:00" max="23:55" step={5} value={time} onValueChange={setTime} />
      <Table aria-label="큰 표" size="sm">
        <TableHeader>
          <TableRow>
            <TableHead style={{ width: 44 }}>
              <Checkbox
                aria-label="모두 선택"
                checked={allSelected}
                indeterminate={selected.length > 0 && !allSelected}
                onCheckedChange={(checked) => setSelected(checked ? rows.map((r) => r.id) : [])}
              />
            </TableHead>
            <TableHead>번호</TableHead>
            <TableHead>이름</TableHead>
            <TableHead align="right">금액</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell>
                <Checkbox
                  aria-label={`${r.id} 선택`}
                  checked={selected.includes(r.id)}
                  onCheckedChange={(checked) =>
                    setSelected((prev) => (checked ? [...prev, r.id] : prev.filter((id) => id !== r.id)))
                  }
                />
              </TableCell>
              <TableCell>{r.id}</TableCell>
              <TableCell>{r.name}</TableCell>
              <TableCell align="right">{r.amount.toLocaleString('ko-KR')}원</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* 설정 목록처럼 눌리는 행 1,000개 — 한 행을 누르면 부모가 다시 그려 모든 행을 다시 렌더링한다 */}
      <List aria-label="큰 행 목록">
        {Array.from({ length: PERF_LIST_COUNT }, (_, i) => (
          <ListItem
            key={i}
            as="button"
            title={`행 ${String(i).padStart(4, '0')}`}
            description={options[i]!.label}
            trailing={starred.includes(i) ? '즐겨찾기' : undefined}
            chevron
            onClick={() => setStarred((prev) => (prev.includes(i) ? prev.filter((n) => n !== i) : [...prev, i]))}
          />
        ))}
      </List>
    </Stack>
  );
}
