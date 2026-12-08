---
"@bestow-ui/react": minor
---

`TimeSlotPicker` 추가 — 예약·방문·배송처럼 정해진 시간 칸 중 하나를 고르는 격자예요. `min`~`max` 를 `step` 분 간격으로 칸을 만들거나 `times` 로 직접 주고, 오전/오후로 묶고, 마감 칸은 `isTimeDisabled` 로 막아요("마감" 을 화면과 스크린리더에 함께 알림). 값은 `'HH:mm'`(24시간) 문자열이고, 칸은 네이티브 라디오라 화살표 이동·`name` 제출·`required`·`form.reset` 이 다른 폼 컴포넌트와 같아요. 새 선택 문구 키 `am`·`pm`·`timeUnavailable`·`timeWithPeriod`(`en` 에도).
