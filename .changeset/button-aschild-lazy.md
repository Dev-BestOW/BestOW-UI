---
'@bestow-ui/react': patch
---

Button·IconButton 의 `asChild` 를 서버 컴포넌트에서 쓸 때 가끔 `React.Children.only` 오류로 빌드·렌더링이 실패하던 문제를 고쳤어요(서버 데이터가 커지면 React 가 자식을 지연 참조로 보내는데 이를 풀지 못했어요).
