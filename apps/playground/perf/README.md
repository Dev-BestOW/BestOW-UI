# 성능 측정 (실험실)

PR 마다 상호작용 반응 시간과 페이지 로딩을 재서 main 과 비교한다. CI 는 `.github/workflows/perf.yml`(PR 코멘트 "⏱️ 성능 측정"), 로컬은 `pnpm test:perf`
(먼저 `pnpm build && pnpm build-playground && pnpm build-site`, 로컬은 시스템 Chrome, 3회).

- `measure.mjs` — 측정. 조건: CPU 4배 느리게, 412×823, 로딩은 느린 모바일 네트워크(150ms·1.6 Mbps). `--target 이름=저장소 루트` 를 여러 개 주면 회차마다 번갈아 잰다.
- `report.mjs` — 결과 JSON → 마크다운 표. ⚠️ 구글 "좋음" 기준 넘음(상호작용 200ms·LCP 2.5초·CLS 0.1·TBT 200ms), 🔺 base 보다 20% 넘게(그리고 최소 차이 넘게) 나빠짐.
- `../app/perf` — 측정용 쪽(Combobox·MultiCombobox 5,000개, Table 500행, DatePicker, AmountInput, TimeSlotPicker 288칸 — 12/8 더함, List 눌리는 행 1,000개 — 12/21 더함). 메뉴에 없다.

## 규칙

- 아래 "한도" 를 넘으면 `Performance limits` 가 실패한다(필수 검사).
- 항목 수·쪽·조작을 바꾸면 그 PR 은 main 과 비교가 어긋난다 — PR 설명에 적는다. 측정은 PR 쪽 도구로 base 도 잰다.
  base 쪽에 없는 조작(새 컴포넌트)은 10초 기다린 뒤 건너뛰어 표에 "—" 로 나온다.
- 새 컴포넌트·큰 목록을 다루는 컴포넌트는 `/perf` 에 넣고 `INTERACTIONS` 에 조작을 더한다.
- 실험실 값은 실제 사용자 기기와 다르다. 실제 방문자 값(Cloudflare Web Analytics 의 Web Vitals)은 따로 본다.

## 한도 (2026-12-19)

`gate.mjs` 가 판정한다. 아래 셋을 모두 만족해야 실패다.

1. 중앙값 차이가 절대 한도를 넘음 — 상호작용 40ms, LCP 200ms, TBT 50ms, CLS 0.02
2. base 대비 비율도 넘음 — 상호작용·LCP 20%, TBT 30%
3. PR 의 **가장 빠른** 회차가 base 의 **가장 느린** 회차보다 느림

base 에는 있는데 PR 에서 재지 못한 항목도 실패다. 의도한 변화(기능 추가로 무거워짐, `/perf` 쪽 구성 변경, 조작 삭제)는 PR 에 `perf-regression-ok` 라벨을 달고 그 job 을 다시 실행한다.

근거(12/4~12/16 CI 실행 11회의 아티팩트):

- 러너에 따라 절대값이 크게 다르다(Combobox 열기 408~696ms) → 절대 한도는 두지 않고 같은 job 의 base 와만 비교.
- 코드가 같아도 중앙값이 +48ms(22%) 튄 실행이 있었다(12/11 MultiCombobox 입력) → 1·2 만으로는 오탐, 3 을 더하면 통과.
- 이 규칙을 지난 10회(base 있음)에 적용하면 실패 0. 12/4 Combobox 개선(약 −64ms, −23%)을 거꾸로 돌린 값은 잡힌다.
- 한계: 20% 아래의 느려짐과, 조금씩 쌓이는 느려짐은 잡지 못한다(코멘트 표의 값으로 본다).

## 처음 측정 (2026-12-04, 로컬 Mac·시스템 Chrome, 5회 중앙값)

| 조작 | 값 | 회차 범위 |
|---|---|---|
| Combobox 5,000개 — 목록 열기 | 608 ms ⚠️ | 584~632 |
| Combobox 5,000개 — 한 글자 입력 | 416 ms ⚠️ | 408~432 |
| Combobox 5,000개 — 열린 목록에서 ↓ | 88 ms | 72~96 |
| MultiCombobox 5,000개 — 한 글자 입력 | 408 ms ⚠️ | 400~432 |
| Table 500행 — 모두 선택 | 464 ms ⚠️ | 440~464 |
| Table 500행 — 한 행 선택 | 176 ms | 176~192 |
| DatePicker — 달력 열기 | 296 ms ⚠️ | 280~304 |
| AmountInput — 숫자 입력 | 152 ms | 144~152 |

로딩: 소개 사이트 LCP 2.74~2.96초 ⚠️(4쪽 모두) — **측정 서버가 압축하지 않아 부푼 값**(아래), playground 0.75~0.82초, CLS 0, TBT 60~100ms(가끔 한 회차만 130~520ms — 중앙값을 쓴다, 3회로는 튄 값이 중앙값이 될 수 있다).

## ⑧ 고친 뒤 (2026-12-04, main 과 같은 측정 안에서 번갈아 5회)

| 조작 | main | 고친 뒤 |
|---|---|---|
| Combobox 5,000개 — 한 글자 입력 | 424 ms | 280 ms |
| MultiCombobox 5,000개 — 한 글자 입력 | 424 ms | 288 ms |
| 나머지 | 같음(±16 ms) | |

- `matchesKorean`: 한글이 없는 검색어는 `includes` 로(5,000개 "1" 거르기 31 → 0.7 ms, 느리게 하지 않은 CPU). Combobox 는 한 글자 입력에 거르기 두 번 → 한 번.
- 사이트 LCP: `apps/site/e2e/serve.mjs` 가 압축하지 않아 CSS 를 104 KB(실제 Pages gzip 14 KB)로 받았다 → gzip 을 더하니 0.86~1.0초. 측정은 PR 쪽 서버로 base 의 out 도 띄운다.
- 남은 ⚠️ 는 원인을 확인하고 "알려진 동작"으로 둠(ROADMAP): Combobox 열기·입력은 맞는 항목 수에 비례(그리기·레이아웃), DatePicker 열기는 같은 쪽의 500행 표 때문에 모달 오버레이의 스타일 계산이 커짐(표를 빼면 ~180 ms), Table 모두 선택은 행 500개 다시 그리기.
