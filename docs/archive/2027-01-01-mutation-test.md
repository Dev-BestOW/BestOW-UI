# 변이 테스트 시범 — korean-utils (점검 W10, 2027-01-01)

**결론: 빈틈을 찾는 데 쓸모 있었다. 도구는 저장소·CI 에 넣지 않고, korean-utils 를 크게 고칠 때 임시 복사본에서 한 번씩 돌린다.**

변이 테스트는 코드를 조금씩 일부러 망가뜨려(`<` → `<=`, 조건을 `false` 로 …) 테스트가 실패하는지 본다. 커버리지(줄 100%·분기 99.36%)로는 안 보이는 "실행은 되지만 확인하지 않는 곳" 이 나온다.

| | 전 | 후 |
|---|---|---|
| 점수(잡은 변이 비율) | 88.10% | 97.03% |
| 못 잡은 변이 | 64 | 16 |

도구는 Stryker 10.3.0, 유효한 변이 538개(타입 오류로 제외된 96개 별도). 이 Mac 에서 한 번에 2분 43초~3분.

## 찾아서 막은 빈틈 48개 (모두 테스트만 추가, 코드 버그는 없었음)

- **은행 이름 20개**를 아무 테스트도 확인하지 않았다 → 코드·이름·순서 전체를 고정.
- **마스킹**: `010-15` 처럼 가운데에 15 가 있는 미완성 번호를 대표번호로 잘못 보면 가리지 않고 드러나는데, 그 경우의 테스트가 없었다.
- **자릿수**: 공식은 맞지만 길이가 틀린 카드(15자리)·법인(14자리)·사업자(11자리) 번호를 거부하는지 보지 않았다.
- **0 으로 시작하거나 끝나는 올바른 번호**(계좌·카드·법인)를 받는지 보지 않았다.
- 전화번호 경계(가운데 1588, 02 로 끝남, 앞 공백의 +82), 한글 검색의 모음·받침·음절 범위 끝, 법정리 이름 가운데의 "동·로·가".

## 남은 16개는 고치지 않는다

바꿔도 결과가 같아 테스트로 잡을 수 없다(등가 변이). 예: `parseResidentNumber` 의 연·월·일 비교는 셋 중 하나를 빼도 나머지가 같은 날짜를 거른다,
`matchesKorean` 의 `HANGUL` 검사는 속도를 위한 지름길이라 없어도 결과가 같다, Luhn 합을 빼기로 바꿔도 10 으로 나눈 나머지가 0 인지는 같다.

## 저장소에 넣지 않은 이유

- 의존성 120개가 늘고(보안 경고·갱신 부담), 이 패키지는 자주 바뀌지 않는다. 점수를 100% 로 만들 수 없어 CI 합격 기준으로도 맞지 않는다.
- react 패키지에는 권하지 않는다 — 이 시범은 순수 함수만 확인했고, 컴포넌트는 테스트가 훨씬 느리다(시간은 재지 않음).

## 다시 돌리는 방법

저장소를 임시 폴더에 복제해 `pnpm install` 한 뒤 `packages/korean-utils` 에서:

```bash
pnpm add -D @stryker-mutator/core @stryker-mutator/vitest-runner @stryker-mutator/typescript-checker
# stryker.config.json
# { "packageManager": "pnpm", "testRunner": "vitest",
#   "plugins": ["@stryker-mutator/vitest-runner", "@stryker-mutator/typescript-checker"],
#   "checkers": ["typescript"], "tsconfigFile": "tsconfig.json", "coverageAnalysis": "perTest",
#   "mutate": ["src/**/*.ts", "!src/**/*.test.ts", "!src/index.ts"], "reporters": ["clear-text", "json"], "concurrency": 4 }
npx stryker run
```
