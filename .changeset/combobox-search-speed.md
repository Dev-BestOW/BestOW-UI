---
'@bestow-ui/korean-utils': patch
'@bestow-ui/react': patch
---

큰 목록 검색이 빨라졌어요. `matchesKorean` 은 한글이 없는 검색어(숫자·영문)를 글자 그대로 찾아 5,000개에서 31 ms → 0.7 ms 가 됐고, Combobox·MultiCombobox 는 한 글자 입력에 거르기를 두 번 돌던 것을 한 번으로 줄였어요(성능 측정에서 입력 반응 시간 약 30% 감소). 검색 결과는 그대로예요.
