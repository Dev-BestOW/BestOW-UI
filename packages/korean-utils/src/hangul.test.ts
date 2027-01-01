import { getChoseong, matchesKorean } from './hangul';

describe('getChoseong', () => {
  it.each([
    ['국민은행', 'ㄱㅁㅇㅎ'],
    ['KB국민 1', 'KBㄱㅁ 1'], // 한글 음절이 아니면 그대로
    ['까치', 'ㄲㅊ'],
    ['가힣', 'ㄱㅎ'], // 음절 범위의 처음과 끝
    ['ㄱㅏ', 'ㄱㅏ'], // 낱자모는 그대로
    ['', ''],
  ])('%s → %s', (text, expected) => {
    expect(getChoseong(text)).toBe(expected);
  });
});

describe('matchesKorean', () => {
  it.each([
    ['KB국민은행', 'ㄱㅁ', true],
    ['KB국민은행', 'kb', true],
    ['KB국민은행', '국민', true],
    ['KB국민은행', '', true],
    ['KB국민은행', '  ', true], // 공백만 = 모두 맞음
    ['KB국민은행', ' 국민 ', true], // 앞뒤 공백은 지운다
    ['KB국민은행', '국ㅁ', true], // 음절 + 초성 섞기
    ['KB국민은행', '국미', true], // 조합 중: 마지막 음절은 받침 없이 초·중성만 맞으면 됨
    ['KB국민은행', '구', true], // 조합 중: 받침 없는 첫 음절
    ['하나은행', '한', true], // 조합 중: 마지막 음절의 받침이 다음 글자의 초성
    ['하나은행', '한ㅇ', false], // 마지막이 아니면 받침 규칙을 쓰지 않음
    ['하나', '하나ㄴ', false], // target 보다 길면 안 맞음
    ['하', '한', false], // 받침 규칙은 다음 글자가 있어야 함
    ['까치', 'ㄱ', false], // 쌍자음은 따로
    ['신한은행', 'ㅅㅎ', true],
    ['신한은행', 'ㅎㅅ', false],
    ['우리은행', '국민', false],
    ['가나', '구', false], // 조합 중이어도 모음이 다르면 안 맞음
    ['각나', '간', false], // 이미 받침이 있는 글자에는 받침 규칙을 쓰지 않음
    ['국e', '국d', false], // 한글 뒤의 영문·기호는 조합 규칙 없이 정확히 같아야 함
    ['국％', '국＄', false],
    ['국민은행', '구민', false], // 마지막이 아닌 음절은 정확히 같아야 함
    // 한글이 없는 검색어(숫자·영문) — 글자 그대로 찾는다
    ['서울 국민 0003', '0003', true],
    ['서울 국민 0003', '03', true],
    ['서울 국민 0003', '0004', false],
    ['서울 국민 0003', '국민 00', true],
    ['KB국민은행', 'KB국', true],
    ['KB국민은행', 'kbㄱ', true],
    ['KB국민은행', 'b국', true],
    ['KB국민은행', 'nh', false],
    ['하나은행', 'ㅏ', false], // 모음 낱자는 초성이 아니다
  ])('matchesKorean(%s, %s) = %s', (target, query, expected) => {
    expect(matchesKorean(target, query)).toBe(expected);
  });
});

// 빠르게 고치기 전 구현(2026-12-04) — 결과가 바뀌지 않았는지 많은 조합으로 비교한다
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
function referenceDecompose(char: string | undefined) {
  if (!char) return null;
  const code = char.charCodeAt(0);
  if (code < 0xac00 || code > 0xd7a3) return null;
  const offset = code - 0xac00;
  return { cho: Math.floor(offset / 588), jung: Math.floor((offset % 588) / 28), jong: offset % 28 };
}
const referenceCho = (char: string | undefined) => {
  const s = referenceDecompose(char);
  return s ? CHO[s.cho] : undefined;
};
function referenceMatchesAt(target: string, query: string, i: number) {
  let t = i;
  for (let j = 0; j < query.length; j++, t++) {
    const q = query[j]!;
    const c = target[t];
    if (c === undefined) return false;
    if (q === c) continue;
    if (CHO.includes(q) && referenceCho(c) === q) continue;
    const qs = referenceDecompose(q);
    const cs = referenceDecompose(c);
    if (j === query.length - 1 && qs && cs && qs.cho === cs.cho && qs.jung === cs.jung) {
      if (qs.jong === 0) continue;
      if (cs.jong === 0 && referenceCho(target[t + 1]) === JONG[qs.jong]) {
        t++;
        continue;
      }
    }
    return false;
  }
  return true;
}
function referenceMatches(target: string, query: string) {
  const q = query.trim().toLowerCase();
  if (q === '') return true;
  const t = target.toLowerCase();
  for (let i = 0; i < t.length; i++) if (referenceMatchesAt(t, q, i)) return true;
  return false;
}

describe('matchesKorean — 이전 구현과 같은 결과', () => {
  const targets = [
    'KB국민은행',
    '하나은행',
    '신한은행',
    '서울 국민 0003',
    '부산 카카오 1204',
    '케이뱅크',
    'Toss 토스뱅크',
    '까치산역',
    '한국산업은행',
    'IBK기업은행',
  ];
  const queries = [
    ...[
      'ㄱ',
      'ㄱㅁ',
      'ㅎㄴ',
      'ㅅㅎㅇ',
      'ㄲ',
      'ㅏ',
      '국',
      '국미',
      '국민',
      '한',
      '한국',
      '하나',
      '은행',
      '산',
      '삭',
      '토',
      '톳',
    ],
    ...['0', '03', '1204', 'kb', 'K', 'toss', 'ibk', ' ', '국민 0', 'b국', 'kbㄱ', '부산 ㅋ', '역', 'x'],
  ];
  it('모든 조합', () => {
    for (const target of targets)
      for (const query of queries)
        expect([target, query, matchesKorean(target, query)]).toEqual([target, query, referenceMatches(target, query)]);
  });
});
