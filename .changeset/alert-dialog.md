---
'@bestow-ui/react': minor
---

AlertDialog(확인 대화상자)를 추가했어요. "주문을 삭제할까요?" 처럼 되돌리기 어려운 일 앞에서 한 번 더 묻고, 처음 포커스는 "취소", 바깥을 눌러도 닫히지 않아요(`role="alertdialog"`). `onConfirm` 이 Promise 를 돌려주면 끝날 때까지 확인 버튼이 로딩으로 바뀌고, 실패하면 열린 채로 남아 다시 시도할 수 있어요. 기본 문구 키 `confirm`·`cancel` 도 더했어요.
