#!/usr/bin/env bash
# 바뀐 파일이 모두 "빌드·테스트·배포에 안 쓰이는 문서" 면 true, 아니면 false 를 출력한다.
# 사용: check.sh <앞 커밋> <뒤 커밋>
#
# 목록은 ci.yml·visual.yml 의 push `paths-ignore`, size.yml 의 `paths-ignore` 와 같아야 한다.
# 넣으면 안 되는 문서: docs/ai/**(규칙 파일 배포·이름 검사)·packages/*/README.md(llms-full.txt)·CHANGELOG.md(사이트 /changelog/)·*.mdx(스토리).
# 모르는 파일은 모두 코드로 본다(검사를 돌리는 쪽이 안전).
set -euo pipefail

is_doc() {
  case "$1" in
    CLAUDE.md | */CLAUDE.md) return 0 ;;
    docs/archive/*) return 0 ;;
    docs/*/*) return 1 ;;
    docs/*.md) return 0 ;;
    */*) return 1 ;;
    *.md) return 0 ;;
    *) return 1 ;;
  esac
}

# --no-renames: 코드 파일을 문서로 옮긴 것도 지운 코드 파일이 목록에 나오게 한다. -z: 한글 파일 이름을 그대로 읽는다
list=$(mktemp)
trap 'rm -f "$list"' EXIT
git diff --name-only --no-renames -z "$1" "$2" > "$list"

count=0
while IFS= read -r -d '' file; do
  count=$((count + 1))
  if ! is_doc "$file"; then
    echo "문서가 아닌 파일: $file" >&2
    echo false
    exit 0
  fi
done < "$list"

# 바뀐 파일이 없으면 판단할 근거가 없으니 검사를 돌린다
if [ "$count" -eq 0 ]; then echo false; else echo true; fi
