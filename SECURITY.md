# 보안 정책

## 지원하는 버전

| 패키지 | 보안 수정 |
|---|---|
| `@bestow-ui/react`, `@bestow-ui/tokens` | 최신 major. 이전 major 는 새 major 출시 후 6개월 |
| `@bestow-ui/icons`, `@bestow-ui/korean-utils` | 최신 0.x |

자세한 정책은 [SUPPORT.md](SUPPORT.md) 를 보세요.

## 보안 문제 알리기

보안 문제는 **공개 이슈로 올리지 말아 주세요.** 저장소의 **Security → Report a vulnerability**
(GitHub 비공개 취약점 신고)로 알려 주세요. 신고 내용은 관리자에게만 보여요.

같은 연락처를 표준 위치 [`https://bestow-ui.com/.well-known/security.txt`](https://bestow-ui.com/.well-known/security.txt)(RFC 9116)에도 적어 두었어요.

알려 주실 때 다음이 있으면 빨리 확인할 수 있어요.

- 영향을 받는 패키지와 버전
- 재현 방법(가능하면 최소 예제)
- 예상되는 영향(예: 사용자 입력이 HTML 로 렌더링됨)

## 처리 과정

1. 3영업일 안에 받았다고 답해요.
2. 문제를 확인하면 수정 버전을 준비하고, 배포 일정을 신고하신 분과 맞춰요.
3. 수정 버전을 배포한 뒤 GitHub Security Advisory 로 공개해요. 원하시면 신고하신 분을 감사 명단에 적어요.

## 이 라이브러리의 보안 범위

- 컴포넌트는 `dangerouslySetInnerHTML` 을 쓰지 않고, 전달받은 값은 React 가 이스케이프해 그려요.
- 외부 서비스(예: 카카오 우편번호)는 사용자가 넘기는 공급자(provider)로만 불러요. `kakaoPostcodeProvider` 를 쓰면
  `https://t1.kakaocdn.net` 의 스크립트를 불러오니, 서비스의 CSP(콘텐츠 보안 정책) `script-src` 에 이 주소를 허용해야 해요.
- 업로드(FileUpload)는 파일을 고르기만 하고 서버로 보내지 않아요. 형식·크기 검사는 사용 편의를 위한 것이라 **서버에서 다시 검사해야 해요.**
- npm 패키지(`@bestow-ui/*`)에는 사용 통계·원격 전송 코드가 없어요.

## 웹사이트 방문 통계

소개 사이트·Storybook 문서·예제 앱(https://bestow-ui.com/ 아래)에는 어떤 문서가 읽히고 어디서 들어오는지 알기 위해 통계 도구 두 가지를 붙여요.
npm 패키지에는 들어가지 않아요.

**[Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)** (2026-11-14 결정)

- 쿠키·로컬 저장소를 쓰지 않고, 방문자를 따라다니며 식별하지 않아요(Cloudflare 설명 기준).
- 모으는 것: 본 페이지 주소, 들어온 곳(referrer), 브라우저·기기 종류, 국가, 페이지 로딩 시간 같은 집계값.

**[Google Analytics 4](https://support.google.com/analytics/answer/12017362)** (2026-12-31 결정 — 저장소 변수에 측정 ID 를 넣은 배포부터)

- **쿠키를 써요.** 다시 온 방문인지 구분하려고 `_ga` 로 시작하는 쿠키에 임의로 만든 번호를 저장해요.
- 모으는 것: 본 페이지 주소, 들어온 곳, 브라우저·기기 종류, 대략적인 지역, 스크롤·바깥 링크 클릭 같은 사용 기록. 이 기록은 Google 서버로 보내져 처리돼요.
- 광고용 기능(Google 신호 데이터·광고 개인 최적화)은 코드에서 꺼 두었어요.
- 원하지 않으면 브라우저에서 쿠키를 막거나 [Google Analytics 차단 부가기능](https://tools.google.com/dlpage/gaoptout)을 쓰면 돼요.

공통

- 통계는 메인테이너만 봐요. 동의 배너는 없어요.
- 브라우저의 추적 방지·광고 차단 기능으로 막아도 사이트는 똑같이 동작해요.
