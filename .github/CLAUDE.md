# .github — CI·배포 워크플로

> 루트 [`CLAUDE.md`](../CLAUDE.md) 의 작업 규칙·검증·배포가 함께 적용된다. 여기에는 이 폴더에서만 필요한 것을 둔다.

## 파일

- `actions/setup/` — pnpm + Node(.nvmrc=22) + pnpm install 공통 composite action
- `actions/docs-only/` — 내부 문서만 바뀐 PR 인지 확인(check.sh — `**/CLAUDE.md`·루트 `*.md`·`docs/*.md`·`docs/archive/**`). ci.yml·visual.yml·perf.yml 의 job 은 그대로 시작하고
  checkout 뒤 단계만 건너뛴다(job 을 통째로 건너뛰면 matrix 검사 이름이 안 펼쳐져 필수 검사가 영영 대기). main push 와 size.yml 은 `paths-ignore` 로 시작하지 않는다.
  **목록은 check.sh 와 세 workflow 의 `paths-ignore` 네 곳을 함께 고친다.** `docs/ai/`·`packages/*/README.md`·CHANGELOG·MDX 는 배포물에 들어가니 넣지 않는다.
  ci.yml·visual.yml·perf.yml 의 checkout 뒤에 **새 단계를 더하면 `if: ${{ steps.docs.outputs.result != 'true' }}` 도 붙인다**
- `rulesets/main.json` — main ruleset 정의(PR 필수·squash 만·필수 검사 10개·삭제/force push 금지, 우회: 관리자·release App). GitHub 에는
  `scripts/apply-repo-settings.sh <App ID>` 로 적용(병합 설정 — squash 만·PR 제목·브랜치 자동 삭제·auto-merge — 도 함께). 사용자가 실행한다
- `pull_request_template.md` — PR 제목 = 커밋 제목 안내 + 기여자 확인 + 메인테이너 확인(changeset·시각 회귀·접근성 문서·공개 이름·사이트 문서·검색 메타)
- `workflows/ci.yml` — PR·main, job 8개가 나란히(visual.yml 마지막 job·perf.yml 의 Performance limits 와 합쳐 필수 검사 10개. 2026-11-20 — 한 줄로 돌던 7분 → 약 4분): check(아이콘 생성물 확인 → lint → format:check → build → size → typecheck → test)
  + stories(matrix chromium·webkit·firefox — test:stories 브라우저 렌더링 + axe 라이트·다크, chromium 은 build-storybook 도)
  + e2e(matrix 같은 3개 — build-playground → build-site → test:e2e) + react18(pnpm overrides 로 React 18 만 쓰게 한 뒤 react 패키지 typecheck·test).
  stories·e2e 는 Playwright Docker 이미지(`--user 1001`, 브라우저 설치 없음). 시각 회귀는 Chromium 만(visual.yml).
  **job 이름 = main ruleset 필수 검사** — 바꾸면 .github/rulesets/main.json + 스크립트 재실행
- `workflows/visual.yml` — PR·main: Playwright Docker 이미지에서 모든 스토리 라이트·다크 스크린샷 비교. 봇 커밋은 App 토큰(release.yml 과 같은 App)으로 push.
  - 기계 2대로 나눔(`Screenshots (1/2)`·`(2/2)`, `--shard`) — 새로 찍은 이미지는 shard 마다 artifact, 마지막 job `Storybook screenshots`(필수 검사)가
    모아 한 번에 커밋(update 는 폴더를 비우고 모음 — 지운 스토리 정리). shard 가 하나라도 실패하면 커밋 안 함.
  - **artifact 로 올릴 폴더 이름을 점(.)으로 시작하지 않는다** — upload-artifact 가 숨김으로 보고 건너뛰어, update 가 기준 이미지를 모두 지운 커밋을 만든 적이 있다(2026-11-21)
  - 새 스토리(기준 이미지 없음)는 자동 생성 → main push 면 봇이 커밋(--update-snapshots=missing).
  - 기존 화면이 바뀌면 실패 → 수동 실행 + update 체크 → 기준 이미지 갱신 후 그 브랜치에 봇이 커밋.
  - update 실행은 별도 concurrency 그룹이라 도중에 push 가 와도 취소되지 않고, 커밋 시 브랜치가 앞서 있으면 rebase 후 push
- `workflows/perf.yml` — PR: 성능 측정(apps/playground/perf)을 base 와 같은 기계에서 번갈아 재 PR 코멘트 하나로 보고(push 마다 갱신). 측정은 Playwright 이미지 job,
  판정·코멘트는 일반 러너 job `Performance limits`(필수 검사 — base 보다 분명히 느리거나 측정이 실패하면 실패, `perf-regression-ok` 라벨로 허용). base 폴더는 `perf-base`(점으로 시작하지 않음)
- `workflows/size.yml` — PR: 번들 크기를 base 와 비교해 PR 코멘트 하나로 보고(push 마다 갱신, scripts/size-report.mjs).
  보고만 하고 실패하지 않음(한도 검사는 ci.yml). 포크·Dependabot PR 은 Summary 에만(토큰이 읽기 전용). 버전 PR 은 건너뜀
- `dependabot.yml` — 보안 업데이트 PR 만(npm·github-actions, open-pull-requests-limit 0 으로 버전 올리기 PR 은 끔), 커밋 접두어 ⬆️.
  Settings 의 Dependabot security updates 가 켜져 있어야 한다. **packages/*/package.json 의 dependencies 를 바꾼 PR 은
  changeset(patch)을 더해 머지**(안 하면 npm 에 안 나감). 못 고치는 경고는 pnpm-workspace.yaml 끝 overrides 로
- `workflows/release.yml` — main: changesets/action — 버전 PR 생성 또는 npm 배포 (OIDC)
- `workflows/storybook.yml` — main: 소개 사이트(루트) + Storybook(/storybook/) + playground(/playground/) 를 GitHub Pages 로 배포.
  - 방문 통계(Cloudflare Web Analytics·GA4 — SECURITY.md)는 저장소 변수 CF_WEB_ANALYTICS_TOKEN·GA_MEASUREMENT_ID 가 있을 때만 이 배포 빌드에 들어간다
    (apps/site·playground 의 app/analytics.tsx, .storybook/main.ts managerHead). 로컬·CI·E2E 빌드에는 없다(site E2E 가 확인)
    (scripts/assemble-pages.sh 가 폴더를 모으고 빠진 파일이 있으면 실패)
  - IndexNow(scripts/indexnow.mjs, 의존성 없음): build job 이 배포 전 지금 떠 있는 sitemap 과 새 sitemap 을 비교해 바뀐 주소(새로 생김·없어짐·`lastmod` 바뀜)를 고르고,
    deploy 뒤 네이버·api.indexnow.org 에 보낸다(실패해도 경고만). sitemap `lastmod` 는 문서 쪽의 "마지막 수정"(kit·guides·compare·changelog 날짜 — E2E 가 JSON-LD 와 같은지 확인)이고
    날짜 없는 목록 쪽에는 달지 않는다 — **빌드 날짜를 달면 매 배포 모든 쪽을 보낸다**. 키 파일 `apps/site/public/<KEY>.txt`(공개 값, 바꾸면 스크립트·assemble-pages.sh·uptime-check 도)
    → https://bestow-ui.com/ , …/storybook/ , …/playground/ (사용자 도메인 — `apps/site/CLAUDE.md` "도메인·DNS")
  - /.well-known/security.txt(원본 apps/site/public, RFC 9116 — **Expires 를 해마다 1년 안쪽으로**, site E2E 가 30일 남으면 실패)는 숨김 폴더라
    upload-pages-artifact 의 `include-hidden-files: true` 로 올린다. 다른 숨김 파일이 섞이면 assemble-pages.sh 가 배포를 멈춘다
- `workflows/uptime.yml` — 6시간마다 + 수동: scripts/uptime-check.mjs(의존성 없음)로 배포된 사이트 감시 — 주요 쪽 200·옛 주소·http·www 301·인증서 14일·security.txt 30일.
  실패하면 GitHub 가 메일로 알린다(결과 표는 실행 Summary). 60일 동안 커밋이 없으면 예약 실행이 멈추니 Actions 에서 다시 켠다

## 함정 (실제로 겪은 문제)

- CI 러너는 `ubuntu-26.04` 로 고정했다(2027-01-01, `ubuntu-latest` 를 쓰면 GitHub 가 정한 날 바뀐다). 올릴 때는 모든 workflow 를 같이 바꾸고
  Playwright Docker 이미지도 같은 OS 태그(`-resolute` = Ubuntu 26.04)로 맞춘다 — 기준 이미지를 다시 찍어야 할 수 있다(visual.yml 수동 실행 + `update`).
- **기본 `GITHUB_TOKEN` 으로 push 한 커밋은 다른 워크플로를 실행하지 않는다** — visual.yml 의 기준 이미지 커밋이 main 에 들어가도 release.yml 이
  버전 PR 을 다시 만들지 않아 PR 이 옛 기준 이미지로 실패했다(2026-11-04, PR #28). 봇 커밋은 release.yml 과 같은 GitHub App 토큰으로 push 한다.
- GitHub Actions `pull_request` 의 `branches`/`branches-ignore` 는 **base 브랜치** 기준이다. head 브랜치(예: changeset-release/**)로 거르려면 job 의 `if` 를 쓴다.
