# GEO 점검 (AI 답변·검색에 얼마나 나오는지)

> 검색 엔진과 AI 답변(ChatGPT·Perplexity·Gemini)이 BestOW UI 를 찾아 보여 주는지 **한 달에 한 번** 같은 방법으로 재서 아래 표에 한 줄씩 남긴다.
> 무엇을 했는지는 [`archive/SEO-GEO-PLAN.md`](archive/SEO-GEO-PLAN.md). 숫자가 늘지 않으면 무엇을 바꿀지 ROADMAP 에서 정한다.

## 재는 방법

### 1. AI 답변 — 같은 질문 5개

각 서비스에서 **로그인하지 않은 새 창**(또는 기록·개인화를 끈 상태)으로 아래 질문을 그대로 넣는다. 답이 날마다 달라지므로 한 번씩만 묻고 그대로 적는다.
**질문마다 새 대화**로 묻는다 — 한 대화에 이어 묻거나 여러 질문을 한 번에 넣으면 앞 답이 뒤 답에 섞인다(2026-12-01 첫 기록에서 그랬다).
결과는 공유 링크로 받는다(Claude 가 시스템 Chrome 으로 열어 읽음). Perplexity 는 공유 버튼에서 "링크가 있는 사람" 으로 바꿔야 보이고, 출처는 "링크" 탭에 있다.
**Claude 가 사용자의 Chrome 으로 대신 물을 때**(2027-01-01 부터): 로그인 상태이므로 임시 대화로 묻는다 — ChatGPT `?temporary-chat=true` + 오른쪽 위 "개인화되지 않음", Perplexity 시크릿 모드, Gemini 임시 채팅(질문마다 다시 켠다). 임시 대화라 공유 링크는 남지 않는다. Gemini·ChatGPT 의 출처 칩 "+1" 은 눌러야 나머지가 보이니 탭을 옮기기 전에 펼친다.

| # | 질문 |
|---|---|
| Q1 | React 에서 전화번호 하이픈 자동 입력 컴포넌트 추천해 줘 |
| Q2 | 사업자등록번호 검증 React |
| Q3 | 한국 서비스용 React 디자인 시스템 |
| Q4 | KWCAG 접근성 지킨 React 컴포넌트 라이브러리 |
| Q5 | 약관 전체 동의 체크박스 React 접근성 |

질문마다 서비스별로 하나를 적는다.

- **인용** — 답의 출처 링크에 bestow-ui.com·GitHub·npm 쪽이 있다(어느 쪽인지도 적는다: `/components/…`, `/korean-utils/…`, `/compare/` 등)
- **언급** — 이름(BestOW UI, `@bestow-ui/*`)은 나오지만 링크는 없다
- **없음** — 나오지 않는다

답이 틀린 설명(없는 prop, 옛 API)을 하면 따로 적는다 — llms.txt·README·문서 쪽을 고칠 단서다.

### 2. 검색 — Search Console

Search Console › 실적(지난 28일): 노출·클릭 합계, 노출이 많은 검색어 상위 3개, `/components/`·`/korean-utils/`·`/compare/` 쪽의 노출.
Search Console › 페이지: 색인된 쪽 수(sitemap 주소 가운데 몇 개 — 왼쪽 위 목록에서 `sitemap.xml` 을 고른다).
Search Console › 실적 › 생성형 AI(베타, 2027-01 부터 기록): Google 검색의 AI 답변에 나온 노출·클릭과 쪽. 검색어는 보여 주지 않고, Gemini 앱의 답이 들어가는지는 보고서에 안 적혀 있다.

### 3. AI 유입 — Cloudflare Web Analytics

Cloudflare Web Analytics › `dev-bestow.github.io`(옛 이름 그대로 — bestow-ui.com 방문이 여기 모인다) › Visits › Referers(지난 30일): `chatgpt.com`·`perplexity.ai`·`gemini.google.com`·`copilot.microsoft.com` 방문 수.
AI 앱은 referrer 를 보내지 않을 때가 많아 실제보다 적게 잡힌다 — 늘어나는 흐름만 본다.

## 기록

표 칸: 질문마다 `ChatGPT / Perplexity / Gemini` 순으로 `인`(인용)·`언`(언급)·`-`(없음). 예: `인 / 언 / -`.

| 날짜 | Q1 | Q2 | Q3 | Q4 | Q5 | Search Console(노출·클릭·색인) | AI 유입(Cloudflare) | 메모 |
|---|---|---|---|---|---|---|---|---|
| 2026-12-01 | - / - / - | - / - / - | - / 인 / - | - / 인 / - | ? / 인 / - | 지난 28일(데이터 11/29 까지): 노출 160·클릭 3(`/storybook/` 2·`/components/` 1) · 상위 검색어 `bestow` 5·`부산은행 계좌번호 형식` 5·`생년월일 성별` 4 · 노출 많은 쪽 bank-account 48·`/components/resident-number-input/` 43·resident-number 32 · 색인(11/27, 알려진 모든 페이지) 30·안 됨 15 — 표준 없는 중복 5(유효성 검사 시작됨)·대체 페이지(표준 태그 있음) 4·리디렉션 3·발견됨 2·크롤링됨 1. sitemap 은 30쪽 | 0 (11/14~12/1 표본 47건, 바깥 유입 google 2·github 1·bing 1) | 첫 기록. Perplexity 인용: 첫 화면·GitHub·Context7 `llms.txt`·GeekNews(news.hada.io 36655) — 문서 쪽(`/components/`·`/korean-utils/`·`/compare/`)은 아직 없음. Q3 "일반 민간 서비스는 BestOW UI, 공공은 HANUI". 틀린 설명: AgreementGroup 항목 키를 `id` 로 씀(실제 `value` — 우리 문서는 맞음, 답 안의 직접 구현 코드와 섞인 것으로 봄). 잡음: 출처에 bestow.com(Bestow Inc). ChatGPT 는 직접 구현·react-imask·React Aria, Gemini 는 KRDS·SEED·TDS·HANUI(Q4 1순위, hanui.io 인용) — 한국 자료는 Gemini·Perplexity 만 인용. 조건: 세 서비스 모두 한 대화에 이어 물었고 Perplexity 는 Q3~Q5 를 한 번에, ChatGPT 는 Q5 안 물음 |
| 2026-12-15 | 안 잼 | 안 잼 | 안 잼 | 안 잼 | 안 잼 | 지난 28일(데이터 12/12 까지, 3개월과 같음 — 11/16 부터 집계): 노출 458·클릭 9(`/compare/` 2·`/storybook/` 2·corporate-number-input 2·bank-account 1·`/` 1·`/components/` 1) · 상위 검색어 `bestow` 60(8.9위)·`부산은행 계좌번호 형식` 15·`기업은행 계좌번호 형식` 12 · 노출 많은 쪽 bank-account 152(15.1위)·resident-number 113(10.5위)·`/` 73·resident-number-input 49(4.8위)·`/compare/` 11(3위)·`/components/` 8 · 색인 32(sitemap 30 중 30) | Cloudflare 표본 44건 중 AI 0 | Search Console 칸만 중간 기록(질문 5개는 1월 초). "○○은행 계좌번호 형식" 11개 은행 55회 9~11위·클릭 0 |
| 2027-01-01 | - / 인 / - | - / 인 / - | - / 인 / - | - / 인 / - | - / 인 / - | 지난 28일(12/4~12/31, 1/2 에 읽음): 노출 686·클릭 9·평균 9.1위 · 상위 검색어 `bestow` 53·`생년월일 6자리` 38·`새마을금고 계좌번호 형식` 17(표에 보이는 검색어는 모두 클릭 0) · 노출 많은 쪽 resident-number 279·bank-account 236·`/` 65·hangul-search 31·`/compare/` 13 · 클릭 corporate-number-input 4·`/compare/` 2·resident-number 1·bank-account 1·corporate-number 1·phone-number 1 · 색인 32, sitemap 은 32쪽 중 30(12/28 기준, 2쪽은 "발견됨 - 색인 안 됨") · **생성형 AI 기능(베타 보고서): 노출 66·클릭 0** — resident-number 30·bank-account 16·`/compare/` 7·`/` 4 | AI 0 (지난 30일 방문 240 = 표본 약 24건 × 10: 직접 170·google 50·네이버 모바일 검색 10·github 10) | Claude 가 임시 대화로 질문마다 새로 물음(모두 무료 요금제, 자동 모드). **Perplexity 3/5 → 5/5, 문서 쪽이 처음 인용됨:** Q1 `/components/phone-number-input/`·`/components/`·`/korean-utils/`(PhoneNumberInput 1순위 추천), Q2 `/korean-utils/business-number/`·`/korean-utils/`·npm korean-utils, Q3 `/compare/`·첫 화면·npm·GitHub(민간 서비스 1순위), Q4 npm·GitHub(첫 번째로 소개), Q5 는 출처 목록에 GitHub 만 있고 본문에는 이름 없음 — 대신 velog `@dev-bestow/agreement-checkbox-a11y` 를 여러 번 인용(Q2 출처에도 velog `business-number-checksum`). ChatGPT 는 0/5: Q1 react-imask, Q3 TDS·HANUI·KRDS, Q4 HANUI·dak-krds·k-ui, Q2·Q5 직접 구현. Gemini 도 0/5: Q1·Q2·Q5 직접 구현, Q3 KRDS·headless + 토큰, Q4 HANUI·krds-react — 단 Q4 출처에 블로그 jiwon-seok.com. 틀린 설명: Perplexity 가 react 버전을 2.3.1 로 적음(실제 2.4.0, 옛 npm 쪽). 한계: Gemini Q2·Q4 와 ChatGPT Q2 의 "+1" 로 접힌 출처는 펼쳐 보지 못함(본문에는 이름 없음). 12/1 은 한 대화에 이어 물어 조건이 다름 |

## 진단: ChatGPT·Gemini 는 왜 인용하지 않나 (2027-01-02)

두 회사 모두 출처를 고르는 기준을 공개하지 않는다. 확인한 것과 추정을 나눠 적는다.

### 확인한 것

- **크롤러는 막혀 있지 않다.** `robots.txt` 는 모두 허용. OAI-SearchBot·GPTBot·ChatGPT-User·bingbot·Googlebot·PerplexityBot 이름으로 4쪽(`/`·`/components/phone-number-input/`·`/korean-utils/business-number/`·`/compare/`)을 열어 모두 200(이름만 바꿔 본 것 — 봇의 실제 IP 로는 안 봄).
- **Google 검색에는 이미 나온다.** 질문 그대로 검색한 첫 쪽의 순서(1/2, 로그인된 Chrome·`pws=0`, 한 번 봄):

| 질문 | bestow-ui.com | 그 밖의 우리 글 |
|---|---|---|
| Q1 | 1위 `/components/phone-number-input/`, 5위 `/components/` | 4위 블로그, 10위 GitHub 의 이 문서(`GEO-CHECK.md`) |
| Q2 | 2위 사업자등록번호 입력, 7위 법인등록번호 입력 | 5위 블로그 |
| Q3 | 4위 `/compare/` | 2위 GeekNews, 6위 GitHub |
| Q4 | **없음** | 3위 블로그 |
| Q5 | 5위 약관 동의 묶음 | 1위 블로그 |

- **Q4 는 색인되는 쪽이 없다.** KWCAG 2.2 항목별 대응 근거는 Storybook 문서에만 있고, 그 본문이 들어 있는 `iframe.html` 은 `noindex` 다. sitemap 에도 KWCAG 를 주제로 한 쪽이 없다.
- **ChatGPT 는 질문마다 출처를 쓰는 정도가 다르다**(1/1 답): Q5 는 출처 0개, Q2 는 공공데이터포털, Q3·Q4 는 TDS·HANUI·KRDS·GitHub 저장소. [OpenAI 도움말](https://help.openai.com/en/articles/9237897-chatgpt-search): 필요할 때만 검색하고, 질문을 바꿔 외부 검색 업체에도 보내며, 노출 위치는 보장하지 않는다.
- **Google 검색의 AI 답변에는 이미 나온다**(Search Console 생성형 AI 보고서, 12/4~12/31): 노출 66·클릭 0. 주민등록번호·계좌번호 형식 쪽이 46 이고 `/compare/` 는 7 — 위 질문 5개와는 다른 검색에서 주로 나온 것으로 보인다(보고서에 검색어가 없어 추정).
- **Bing 은 sitemap 32쪽 중 23쪽만 색인했다**(1/2, Bing Webmaster Tools 의 URL Inspection 으로 하나씩 봄 — 등록 직후라 Site Explorer 는 비어 있었다).
  - 색인됨: `/`·`/compare/`·`/components/`·`/korean-utils/`·`/storybook/`, 약관 동의 묶음, 함수 쪽 대부분
  - 주소만 알고 아직 읽지 않음 8: `/components/` 의 phone-number-input·business-number-input·resident-number-input·verification-code-input·calendar(모두 11/18 에 발견), `/korean-utils/corporate-number/`, `/design-system/`, `/changelog/`
  - 읽었지만 "색인 허용: 아니요" 1: `/korean-utils/masking/` — 우리 쪽에는 막는 설정이 없다(robots meta·헤더 없음, canonical 정상). 이유는 모른다.
  - IndexNow 는 11/24 도입 뒤 **바뀐 쪽만** 보내므로 그 뒤로 안 바뀐 쪽은 보낸 적이 없다.

### 추정 (확인 안 됨)

- Gemini: Google 1위인 Q1 에서도 안 나왔으니 순위만의 문제는 아니다. 코드로 풀 수 있는 질문(Q1·Q2·Q5)에는 라이브러리보다 직접 구현을 답하는 것으로 보인다.
- ChatGPT: Q3·Q4 는 다른 라이브러리를 골랐으니 후보에 못 든 것이다. Bing 색인은 일부만 설명한다 — Q1 의 전화번호 입력 쪽은 Bing 에 없지만, Q3 의 `/compare/`·첫 화면과 Q5 의 약관 동의 쪽은 색인돼 있는데도 안 나왔다(ChatGPT 가 Bing 결과를 얼마나 쓰는지도 공개되지 않았다).
- 공통: 11월 중순에 연 새 사이트라 모델이 이미 아는 이름이 아닐 것이다.

### 할 일

| # | 할 일 | 누가·언제 | 끝났다고 보는 기준 |
|---|---|---|---|
| 1 | ✅ Bing Webmaster Tools 등록(사이트맵·주요 9쪽 URL 제출, 1/2 사용자)과 색인된 쪽 수 읽기(1/2 Claude — 32쪽 중 23) | 끝 | — |
| 2 | IndexNow 로 전체를 보내지 않기로 함(1/2) — 23쪽은 이미 색인돼 있어 빠진 9쪽만 URL 제출. 3쪽(phone-number-input·business-number-input·design-system)은 제출됨, **남은 6쪽: resident-number-input·verification-code-input·calendar·`/korean-utils/corporate-number/`·`/korean-utils/masking/`·`/changelog/`** | 제출은 사용자, 확인은 Claude(1월 중순) | 빠진 9쪽이 색인됐는지 적음 |
| 3 | 사이트에 KWCAG 2.2 대응 쪽 만들기(Q4) — Storybook 의 표를 그대로 복사하지 않고 33개 항목 요약·검사 방법·한계를 담고 원문으로 링크 | Claude, 1/14~1/28 스프린트 후보 | 색인되고 Q4 로 Google 첫 쪽에 나오는지 배포 4주 뒤 확인 |
| 4 | 외부 글에서 언급 늘리기(다른 사람이 쓴 소개·비교) | 사용자, 기회가 될 때 | Q3 출처에 우리가 쓰지 않은 글이 생김 |
| 5 | 2월 초 같은 질문 5개로 다시 재기 + 위 Google 순서 표도 함께 | Claude, 2월 초 | 기록 표에 2월 줄 |

**하지 않는 것:** Gemini 답을 노리고 제목·본문을 고치기(기준이 공개되지 않았고 Google 순위는 이미 높다), 질문마다 쪽 만들기(스팸 정책 대상). 측정이 아직 두 번뿐이라 2월 결과까지 보고 다시 판단한다.

**잴 때 조심할 것:** 이 문서와 블로그의 GEO 글에 질문 문장이 그대로 있어 Q1 의 Google 결과에 둘 다 나온다. 인용된 쪽이 이 둘이면 제품 쪽 인용과 나눠 적는다.
