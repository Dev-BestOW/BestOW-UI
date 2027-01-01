import { accountNumberDigits, isValidAccountNumber, KOREAN_BANKS } from './bank';

describe('KOREAN_BANKS', () => {
  it('코드는 3자리 숫자이고 코드·이름이 겹치지 않는다', () => {
    for (const bank of KOREAN_BANKS) expect(bank.code).toMatch(/^\d{3}$/);
    expect(new Set(KOREAN_BANKS.map((b) => b.code)).size).toBe(KOREAN_BANKS.length);
    expect(new Set(KOREAN_BANKS.map((b) => b.name)).size).toBe(KOREAN_BANKS.length);
  });

  // 이름이 비거나 코드가 뒤바뀌면 사용자가 다른 은행을 고르게 된다 — 전체를 고정한다. 합병·이름 변경 때 함께 고친다
  it('금융결제원 코드와 이름, 순서', () => {
    expect(KOREAN_BANKS.map((bank) => `${bank.code} ${bank.name}`)).toEqual([
      '004 KB국민은행',
      '088 신한은행',
      '020 우리은행',
      '081 하나은행',
      '011 NH농협은행',
      '003 IBK기업은행',
      '090 카카오뱅크',
      '092 토스뱅크',
      '089 케이뱅크',
      '023 SC제일은행',
      '027 한국씨티은행',
      '031 iM뱅크(대구)',
      '032 부산은행',
      '039 경남은행',
      '034 광주은행',
      '037 전북은행',
      '035 제주은행',
      '002 KDB산업은행',
      '007 Sh수협은행',
      '030 수협중앙회',
      '012 지역농·축협',
      '045 새마을금고',
      '048 신협',
      '071 우체국',
      '050 저축은행',
      '064 산림조합',
    ]);
  });
});

describe('accountNumberDigits', () => {
  it.each([
    ['110-123-456789', '110123456789'],
    ['  3333 01 1234567 ', '3333011234567'],
    ['12345678901234567890', '1234567890123456'],
  ])('%s → %s', (input, expected) => {
    expect(accountNumberDigits(input)).toBe(expected);
  });
});

describe('isValidAccountNumber', () => {
  it.each([
    ['10자리', '1234567890', true],
    ['16자리', '1234567890123456', true],
    ['하이픈 포함', '110-123-456789', true],
    ['9자리', '123456789', false],
    ['17자리', '12345678901234567', false],
    ['모두 0', '0000000000', false],
    ['0 으로 시작', '0012345678', true],
  ])('%s', (_, input, expected) => {
    expect(isValidAccountNumber(input)).toBe(expected);
  });
});
