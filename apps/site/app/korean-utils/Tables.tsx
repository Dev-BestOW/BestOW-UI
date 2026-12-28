// 함수 문서 쪽에 붙는 참고 표. 값은 korean-utils 를 불러 만든다 — 함수와 표가 어긋나지 않게(라이브러리에 없는 참고 자료만 값으로 적는다).
import { getChoseong, KOREAN_BANKS, parseResidentNumber } from '@bestow-ui/korean-utils';
import { Link, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Typography } from '@bestow-ui/react';
import { bankCodesCheckedAt } from './guides';

/** 주민·외국인등록번호 뒷자리 첫 숫자 순서(많이 보는 1~4 먼저, 1800년대 9·0 은 끝에) */
const residentCodes = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

export function ResidentCodeTable() {
  const rows = residentCodes.map((code) => {
    // 1월 1일은 모든 세기에 있는 날이라 null 이 되지 않는다
    const info = parseResidentNumber(`000101-${code}`)!;
    return {
      code,
      century: `${info.birthDate.slice(0, 4)}년대`,
      sex: info.sex === 'male' ? '남성' : '여성',
      kind: info.foreigner ? '외국인' : '내국인',
    };
  });
  return (
    <section aria-labelledby="resident-codes-title">
      <Typography id="resident-codes-title" as="h2" variant="h2" className="doc-section-title">
        뒷자리 첫 숫자 표
      </Typography>
      <Typography className="doc-text">
        주민등록번호 앞자리 6자리는 생년월일(YYMMDD)이에요. 성별과 태어난 세기, 내국인·외국인 구분은 뒷자리 첫 숫자로
        정해져요. 예를 들어 2000년 이후에 태어난 여성은 4, 외국인등록번호는 5~8 이에요. parseResidentNumber 가 이 표대로
        읽어요.
      </Typography>
      <Table caption="주민등록번호 뒷자리 첫 숫자" size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>첫 숫자</TableHead>
            <TableHead>태어난 해</TableHead>
            <TableHead>성별</TableHead>
            <TableHead>구분</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.code}>
              <TableCell>{row.code}</TableCell>
              <TableCell>{row.century}</TableCell>
              <TableCell>{row.sex}</TableCell>
              <TableCell>{row.kind}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

/**
 * 사업자등록번호 가운데 두 자리(개인·법인 구분 코드). korean-utils 에는 없는 참고 자료라 여기에 값으로 적는다
 * (국세청 사업자등록 부여 기준 — 2026-11 에 여러 안내 자료가 같은 값을 적은 것을 확인). 범위가 아닌 코드는 하나씩 적는다
 */
const businessCodes = [
  { code: '01~79', kind: '개인 과세사업자' },
  { code: '90~99', kind: '개인 면세사업자' },
  { code: '80', kind: '아파트 관리사무소 같은 단체, 다단계 판매원' },
  { code: '89', kind: '법인이 아닌 종교 단체' },
  { code: '81, 86, 87, 88', kind: '영리법인 본점' },
  { code: '85', kind: '영리법인 지점' },
  { code: '82', kind: '비영리법인(본점·지점)' },
  { code: '83', kind: '국가·지방자치단체' },
  { code: '84', kind: '외국법인(본점·지점·연락사무소)' },
];

export function BusinessCodeTable() {
  return (
    <section aria-labelledby="business-codes-title">
      <Typography id="business-codes-title" as="h2" variant="h2" className="doc-section-title">
        번호 구성과 가운데 두 자리 표
      </Typography>
      <Typography className="doc-text">
        10자리는 세무서 코드 3자리, 개인·법인 구분 코드 2자리, 일련번호 4자리, 검증 숫자 1자리예요. 예를 들어
        124-81-00998 의 81 은 영리법인 본점이라는 뜻이에요. 구분 코드는 번호를 줄 때 정해지고 공식으로는 확인하지
        않아서, isValidBusinessNumber 는 이 표와 관계없이 검증 숫자만 봐요.
      </Typography>
      <Table caption="사업자등록번호 가운데 두 자리" size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>가운데 두 자리</TableHead>
            <TableHead>사업자 구분</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {businessCodes.map((row) => (
            <TableRow key={row.code}>
              <TableCell>{row.code}</TableCell>
              <TableCell>{row.kind}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

/**
 * "○○은행 계좌번호 형식" 으로 들어오는 검색(Search Console 2026-12)에 답하는 절. 은행별 형식 표는 두지 않는다 —
 * 은행이 형식을 공식으로 공개하지 않고, 찾은 자료(2006·2019 정리글, 2017 이데일리 기사)는 오래됐고 서로 어긋나 틀리기 쉽다(2026-12 사용자 결정).
 * 여기에는 자료 여러 곳이 같은 값을 적은 것만 쓴다
 */
export function AccountFormatSection() {
  return (
    <section aria-labelledby="account-format-title">
      <Typography id="account-format-title" as="h2" variant="h2" className="doc-section-title">
        은행마다 계좌번호 형식이 다른 이유
      </Typography>
      <Typography className="doc-text">
        계좌번호는 은행이 정하는 번호라 자릿수와 하이픈 위치가 은행마다 달라요. 보통 앞쪽에 지점이나 상품 종류를
        나타내는 숫자가 오고, 그 뒤에 개설 순서대로 매긴 번호가 붙어요. 은행별 체계는 금융결제원의{' '}
        <Link href="https://www.cmsedi.or.kr/cms/board/workdata/cms">참가기관별 CMS 계좌번호 체계</Link> 문서에서 확인할
        수 있어요. 개설 시기와 상품에 따라 달라서, 입력 칸에서는 형식을 강제하지 않는 편이 안전해요.
      </Typography>
      <ul className="doc-notes">
        <li>
          <Typography>
            같은 은행도 개설 시기와 상품에 따라 달라요. 신한은행의 예전 계좌는 11자리, 지금 계좌는 12자리예요.
            KB국민은행도 예전 12자리에서 지금은 14자리로 바뀌었어요.
          </Typography>
        </li>
        <li>
          <Typography>
            평생계좌번호(휴대전화번호처럼 직접 고른 번호)는 은행의 기본 형식을 따르지 않아요. 그래서 자릿수만으로 은행을
            짐작할 수 없어요.
          </Typography>
        </li>
        <li>
          <Typography>
            내 계좌의 정확한 번호는 통장이나 은행 앱의 계좌 정보에서 확인해요. 서비스에서 받은 계좌가 맞는지는 예금주
            조회나 1원 송금 인증으로 확인해요.
          </Typography>
        </li>
        <li>
          <Typography>
            그래서 입력 칸은 하이픈 위치를 정해 두지 않고 숫자만 받는 편이 안전해요. accountNumberDigits 는 하이픈을
            지운 숫자를, isValidAccountNumber 는 국내 계좌 범위(10~16자리)인지만 확인해요.
          </Typography>
        </li>
      </ul>
    </section>
  );
}

export function BankCodeTable() {
  return (
    <section aria-labelledby="banks-title">
      <Typography id="banks-title" as="h2" variant="h2" className="doc-section-title">
        은행 코드표
      </Typography>
      <Typography className="doc-text">
        KOREAN_BANKS 에 든 {KOREAN_BANKS.length}곳이에요({bankCodesCheckedAt.label} 기준, 토스페이먼츠 기관 코드 문서와
        대조). 금융결제원 표준 코드 3자리이고, 많이 쓰는 은행부터 적었어요.
      </Typography>
      <Table caption="국내 은행 코드(금융결제원)" size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>코드</TableHead>
            <TableHead>은행</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {KOREAN_BANKS.map((bank) => (
            <TableRow key={bank.code}>
              <TableCell>{bank.code}</TableCell>
              <TableCell>{bank.name}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}

/** 초성 계산 표의 예시 글자 — 첫 음절(가)·쌍자음(까)·본문 예시(국민은행)·마지막 음절(힣) */
const choseongExamples = ['가', '까', '국', '민', '은', '행', '힣'];
const SYLLABLE_START = 0xac00;

/**
 * "초성 검색" 으로 들어오는 개발자 검색(Search Console 2026-12)에 답하는 절 — 직접 만들 때의 원리와 놓치기 쉬운 것.
 * 표의 초성은 getChoseong 으로 만든다(계산 칸과 함수가 어긋나면 E2E 가 잡는다)
 */
export function HangulSearchSection() {
  const rows = choseongExamples.map((char) => {
    const code = char.codePointAt(0)!;
    const offset = code - SYLLABLE_START;
    return {
      char,
      code: `U+${code.toString(16).toUpperCase()}`,
      offset: offset.toLocaleString('ko-KR'),
      index: Math.floor(offset / 588),
      choseong: getChoseong(char),
    };
  });
  return (
    <section aria-labelledby="choseong-title">
      <Typography id="choseong-title" as="h2" variant="h2" className="doc-section-title">
        자바스크립트로 초성을 뽑는 원리
      </Typography>
      <Typography className="doc-text">
        완성형 한글 11,172자(가~힣)는 유니코드에 초성 19 × 중성 21 × 종성 28 순서로 놓여 있어요. 그래서 글자 코드에서
        가(U+AC00)를 빼고 588(중성 21 × 종성 28)로 나눈 몫이 초성 번호예요. getChoseong 은 이 번호로 ㄱ·ㄲ·ㄴ…ㅎ 19자
        목록에서 초성을 꺼내요.
      </Typography>
      <Table caption="글자 코드로 초성 구하기" size="sm">
        <TableHeader>
          <TableRow>
            <TableHead>글자</TableHead>
            <TableHead>코드</TableHead>
            <TableHead>가에서 떨어진 거리</TableHead>
            <TableHead>588 로 나눈 몫</TableHead>
            <TableHead>초성</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.char}>
              <TableCell>{row.char}</TableCell>
              <TableCell>{row.code}</TableCell>
              <TableCell>{row.offset}</TableCell>
              <TableCell>{row.index}</TableCell>
              <TableCell>{row.choseong}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <Typography as="h3" variant="h3" className="doc-subsection-title">
        직접 만들 때 놓치기 쉬운 것
      </Typography>
      <ul className="doc-notes">
        <li>
          <Typography>
            초성 목록에는 쌍자음(ㄲ·ㄸ·ㅃ·ㅆ·ㅉ)이 제자리에 끼어 19자예요. ㄱ부터 ㅎ까지 14자로 적으면 번호가 밀려
            엉뚱한 초성이 나와요.
          </Typography>
        </li>
        <li>
          <Typography>
            키보드로 치는 ㄱ은 호환 자모(U+3131)이고, 같은 모양의 첫가끝 자모 ᄀ(U+1100)는 다른 글자예요. 비교할 때는
            같은 범위의 글자를 써야 해요. getChoseong 은 호환 자모를 돌려줘요.
          </Typography>
        </li>
        <li>
          <Typography>
            NFD 로 나뉜 한글(macOS 에서 만든 파일 이름 등)은 음절 하나가 첫가끝 자모 여러 개라 위 계산에 걸리지 않아요.
            matchesKorean 도 이런 글자는 찾지 못하니, 검색 전에 text.normalize(&apos;NFC&apos;) 로 합쳐요.
          </Typography>
        </li>
        <li>
          <Typography>
            초성만 비교하면 입력하는 도중의 글자(국미·한)에서 목록이 깜빡여요. matchesKorean 은 검색어의 마지막 글자만
            받침을 아직 안 친 글자로, 또는 받침을 다음 글자의 첫소리로 보고 비교해요.
          </Typography>
        </li>
      </ul>
    </section>
  );
}
