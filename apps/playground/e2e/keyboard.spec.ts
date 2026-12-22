import { expect, test } from './fixtures';

test('DropdownMenu: Enter 로 열고 화살표로 이동(비활성 항목 건너뜀), Esc 로 닫으면 트리거로 포커스 복귀', async ({
  page,
}) => {
  await page.goto('/navigation');
  const trigger = page.getByRole('button', { name: '문서 메뉴' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menuitem', { name: '편집' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: '복제' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: '이동' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: '삭제' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('DropdownMenu 하위 메뉴: → 로 열어 첫 항목, ← 로 닫고 돌아오고, Enter 로 고르면 메뉴가 모두 닫힌다', async ({
  page,
}) => {
  await page.goto('/navigation');
  const trigger = page.getByRole('button', { name: '문서 메뉴' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const sub = page.getByRole('menuitem', { name: '이동' });
  await sub.focus();
  await expect(sub).toHaveAttribute('aria-haspopup', 'menu');
  await page.keyboard.press('ArrowRight');
  await expect(sub).toHaveAttribute('aria-expanded', 'true');
  await expect(page.getByRole('menuitem', { name: '받은 문서함' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('menuitem', { name: '받은 문서함' })).toBeHidden();
  await expect(sub).toBeFocused();

  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('menuitem', { name: '보관함' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expect(page.getByText('보관함으로 옮겼어요').first()).toBeVisible();
  await expect(trigger).toBeFocused();
});

test('DropdownMenu 체크·라디오: Space 로 체크를 바꿔도 열려 있고, 라디오를 고르면 닫히며 값이 바뀐다', async ({
  page,
}) => {
  await page.goto('/navigation');
  const trigger = page.getByRole('button', { name: '보기 옵션' });
  await trigger.focus();
  await page.keyboard.press('Enter');
  const hidden = page.getByRole('menuitemcheckbox', { name: '숨긴 파일 표시' });
  await expect(hidden).toBeFocused();
  await expect(hidden).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('Space');
  await expect(hidden).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByRole('menu')).toBeVisible();

  await page.keyboard.press('End');
  const compact = page.getByRole('menuitemradio', { name: '좁게' });
  await expect(compact).toBeFocused();
  await expect(compact).toHaveAttribute('aria-checked', 'false');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('menu')).toBeHidden();
  await expect(page.getByText('보기: 숨긴 파일 표시 · 크기 열 표시 · 간격 좁게')).toBeVisible();
  await expect(trigger).toBeFocused();
});

test('Modal: 포커스가 대화상자 안에서만 돌고, Esc 로 닫으면 트리거로 돌아간다', async ({ page }) => {
  await page.goto('/interactive');
  const trigger = page.getByRole('button', { name: '삭제', exact: true });
  await trigger.click();
  const dialog = page.getByRole('dialog', { name: '프로젝트 삭제' });
  await expect(dialog).toBeVisible();
  for (let i = 0; i < 6; i++) {
    await page.keyboard.press('Tab');
    expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger).toBeFocused();
});

test('Combobox: 입력으로 거르고 Enter 로 고르면 값이 바뀌고 토스트가 뜬다', async ({ page }) => {
  await page.goto('/interactive');
  const input = page.getByRole('combobox', { name: '배송 도시' });
  await input.fill('부');
  await expect(page.getByRole('option', { name: '부산' })).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(input).toHaveValue('부산');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(page.getByText('busan 를 골랐어요', { exact: true })).toBeVisible();
});

test('MultiCombobox: Enter 로 여러 개 고르고, 빈 입력창 Backspace 로 마지막 칩을 지우며 알린다', async ({ page }) => {
  await page.goto('/interactive');
  const input = page.getByRole('combobox', { name: '관심 지역' });
  const chips = page.getByRole('list', { name: '고른 항목' }).getByRole('listitem');
  await input.fill('부');
  await page.keyboard.press('Enter');
  await input.fill('인');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listbox')).toBeVisible(); // 고른 뒤에도 열린 채
  await page.keyboard.press('Escape');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(chips).toHaveText(['부산', '인천']);

  await page.keyboard.press('Backspace');
  await expect(chips).toHaveText(['부산']);
  await expect(input).toBeFocused();
  await expect(page.getByRole('status').filter({ hasText: '인천 삭제됨' })).toBeAttached();

  // 칩 삭제 버튼에서 지우면(마지막 칩) 입력창으로 돌아온다. Tab 순서는 단위 테스트가 본다 — Safari(WebKit)는 Tab 이 버튼을 건너뛸 수 있다
  await page.getByRole('button', { name: '부산 삭제' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('list', { name: '고른 항목' })).toHaveCount(0);
  await expect(input).toBeFocused();
});

test('Combobox: 한글 조합 중 Enter 는 조합만 끝내고, 이어지는 Enter 로 고르며 폼을 제출하지 않는다', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'IME 입력은 Chromium 의 CDP 로만 만들 수 있다');
  await page.goto('/interactive');
  await page.getByRole('textbox', { name: '이메일' }).fill('a@b.co');
  const input = page.getByRole('combobox', { name: '결제 은행' });
  await input.focus();
  await input.evaluate((element) => {
    (window as unknown as { submits: number }).submits = 0;
    element.closest('form')?.addEventListener('submit', () => {
      (window as unknown as { submits: number }).submits += 1;
    });
  });

  // macOS Chrome 의 한글 입력 순서: 조합 중 keydown(229) → 조합 확정 → 일반 Enter keydown
  const cdp = await page.context().newCDPSession(page);
  const enter = { key: 'Enter', code: 'Enter' };
  await cdp.send('Input.imeSetComposition', { text: '국', selectionStart: 1, selectionEnd: 1 });
  await expect(page.getByRole('option', { name: '국민은행' })).toBeVisible();
  await cdp.send('Input.dispatchKeyEvent', {
    type: 'rawKeyDown',
    ...enter,
    windowsVirtualKeyCode: 229,
    nativeVirtualKeyCode: 229,
  });
  await cdp.send('Input.insertText', { text: '국' });
  await expect(input).toHaveValue('국');
  await cdp.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...enter, windowsVirtualKeyCode: 13 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'char', ...enter, text: '\r', windowsVirtualKeyCode: 13 });
  await cdp.send('Input.dispatchKeyEvent', { type: 'keyUp', ...enter, windowsVirtualKeyCode: 13 });

  await expect(input).toHaveValue('국민은행');
  await expect(page.getByRole('listbox')).toBeHidden();
  // 제출은 keydown 뒤에 동기로 일어나므로 위 확인이 끝나면 이미 결과가 나와 있다
  expect(await page.evaluate(() => (window as unknown as { submits: number }).submits)).toBe(0);
});

test('Button asChild: 서버 컴포넌트에서 감싼 NextLink 가 링크로 동작하고 Enter 로 이동한다', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: '회원가입 화면으로' });
  await expect(link).toHaveAttribute('href', /\/signup/);
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/signup/);
});

test('form reset: 비제어 입력이 화면과 내부 상태 모두 처음으로 돌아간다', async ({ page }) => {
  await page.goto('/interactive');
  const email = page.getByRole('textbox', { name: '이메일' });
  const phone = page.getByRole('textbox', { name: '휴대폰 번호' });
  const bank = page.getByRole('combobox', { name: '결제 은행' });
  const marketing = page.getByRole('switch', { name: '마케팅 알림 받기' });

  await email.fill('a@b.co');
  await phone.pressSequentially('01012345678');
  await expect(phone).toHaveValue('010-1234-5678');
  await bank.fill('국');
  await page.keyboard.press('Enter');
  await expect(bank).toHaveValue('국민은행');
  await marketing.click();
  await expect(marketing).toBeChecked();

  await page.getByRole('button', { name: '다시 입력' }).click();
  await expect(email).toHaveValue('');
  await expect(phone).toHaveValue('');
  await expect(bank).toHaveValue('');
  await expect(marketing).not.toBeChecked();

  // 화면만 비고 내부 값이 남으면 같은 값을 다시 넣어도 서식이 붙지 않는다
  await phone.pressSequentially('010');
  await expect(phone).toHaveValue('010');
});

test('Select: 키보드로 열고 글자 입력으로 찾아 고른다', async ({ page }) => {
  await page.goto('/interactive');
  const select = page.getByRole('combobox', { name: '플랜' });
  await select.focus();
  await page.keyboard.press('Enter');
  // 목록이 열리고 포커스가 첫 항목으로 옮겨 간 뒤에 입력해야 한다 (그 전에 누른 키는 트리거가 받는다)
  await expect(page.getByRole('option', { name: 'Free' })).toBeFocused();
  await page.keyboard.type('Te');
  await expect(page.getByRole('option', { name: 'Team' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('listbox')).toBeHidden();
  await expect(select).toHaveText(/Team/);
  await expect(select).toBeFocused();
});

test('NativeSelect: 고르면 값이 반영되고, placeholder 동안은 흐린 글자, 다크 테마에서는 운영체제 목록도 어둡게', async ({
  page,
}) => {
  await page.goto('/interactive');
  const select = page.getByRole('combobox', { name: '배송 지역' });
  const color = () => select.evaluate((el) => getComputedStyle(el).color);
  const placeholderColor = await color();
  await select.selectOption('영남권');
  await expect(page.getByText('선택한 지역: yeongnam', { exact: false })).toBeVisible();
  // :has(option[value=""]:checked) — 실제 브라우저에서만 계산되는 선택자
  expect(await color()).not.toBe(placeholderColor);

  await page.getByRole('button', { name: '다크 모드로 전환' }).click();
  await expect.poll(() => select.evaluate((el) => getComputedStyle(el).colorScheme)).toBe('dark');
});

test('서식 입력: 숫자만 입력하면 하이픈·쉼표가 붙는다 (DatePicker·전화번호·금액)', async ({ page }) => {
  await page.goto('/interactive');
  const date = page.getByRole('textbox', { name: '정산 희망일' });
  await date.pressSequentially('20261016');
  await expect(date).toHaveValue('2026-10-16');
  const phone = page.getByRole('textbox', { name: '휴대폰 번호' });
  await phone.pressSequentially('01012345678');
  await expect(phone).toHaveValue('010-1234-5678');
  const amount = page.getByRole('textbox', { name: '정산 금액' });
  await amount.pressSequentially('1250000');
  await expect(amount).toHaveValue('1,250,000');
});

test('빠른 금액: 키보드로 버튼을 눌러 더하고, 합계를 알린다', async ({ page }) => {
  await page.goto('/interactive');
  const amount = page.getByRole('textbox', { name: '정산 금액' });
  const quick = page.getByRole('group', { name: '빠른 금액' });
  await amount.focus();
  await page.keyboard.press('Tab');
  await expect(quick.getByRole('button', { name: '+1만' })).toBeFocused();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  await expect(quick.getByRole('button', { name: '+10만' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(amount).toHaveValue('110,000');
  await expect(page.getByRole('status').filter({ hasText: '11만원' })).toHaveText('11만원');
});

test('카드·법인·계좌: 카드는 4자리씩 끊고 맞으면 가린 번호, 틀리면 오류 / 계좌는 붙여 넣어도 숫자만 / 은행은 금융결제원 목록', async ({
  page,
}) => {
  await page.goto('/interactive');
  const card = page.getByRole('textbox', { name: '결제 카드' });
  await card.pressSequentially('4111111111111111');
  await expect(card).toHaveValue('4111-1111-1111-1111');
  await expect(page.getByText('입력한 카드 4111-****-****-1111')).toBeVisible();
  await card.press('Backspace');
  await card.pressSequentially('2');
  await expect(card).toHaveAttribute('aria-invalid', 'true');
  await expect(page.getByText('올바른 카드번호가 아니에요. 번호를 다시 확인해 주세요.').first()).toBeVisible();

  const corporate = page.getByRole('textbox', { name: '법인등록번호' });
  await corporate.pressSequentially('1301110006246');
  await expect(corporate).toHaveValue('130111-0006246');
  await expect(corporate).not.toHaveAttribute('aria-invalid', 'true');

  const account = page.getByRole('textbox', { name: '정산 계좌번호' });
  // 은행 앱에서 복사한 하이픈 섞인 번호를 한 번에 넣는다
  await account.fill('110-123-456789');
  await expect(account).toHaveValue('110123456789');

  const bank = page.getByRole('combobox', { name: '정산 은행' });
  await bank.fill('카카');
  await page.keyboard.press('Enter');
  await expect(bank).toHaveValue('카카오뱅크');
});

test('Tabs: 화살표로 탭을 옮기면 패널이 바뀐다', async ({ page }) => {
  await page.goto('/navigation');
  const tablist = page.getByRole('tablist', { name: '계정 설정' });
  await tablist.getByRole('tab', { name: '계정' }).click();
  await page.keyboard.press('ArrowRight');
  await expect(tablist.getByRole('tab', { name: '비밀번호' })).toBeFocused();
  await expect(tablist.getByRole('tab', { name: '비밀번호' })).toHaveAttribute('aria-selected', 'true');
});

test('Tabs 세로: ↑/↓ 로 옮기면 패널이 바뀌고 ←/→ 는 무시한다', async ({ page }) => {
  await page.goto('/navigation');
  const tablist = page.getByRole('tablist', { name: '설정 메뉴' });
  await expect(tablist).toHaveAttribute('aria-orientation', 'vertical');
  await tablist.getByRole('tab', { name: '프로필' }).click();
  await page.keyboard.press('ArrowRight');
  await expect(tablist.getByRole('tab', { name: '프로필' })).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowDown');
  await expect(tablist.getByRole('tab', { name: '알림' })).toBeFocused();
  await expect(page.getByRole('tabpanel', { name: '알림' })).toHaveText('알림 설정');
  // 목록이 내용의 왼쪽에 있다 (세로 레이아웃)
  const listBox = (await tablist.boundingBox())!;
  const panelBox = (await page.getByRole('tabpanel', { name: '알림' }).boundingBox())!;
  expect(panelBox.x).toBeGreaterThan(listBox.x + listBox.width - 1);
  expect(Math.abs(panelBox.y - listBox.y)).toBeLessThan(listBox.height);
});

test('SkipLink: 첫 Tab 에 "본문 바로가기" 가 화면에 나타나고, Enter 로 머리글을 건너뛰어 본문으로 간다', async ({
  page,
}) => {
  await page.goto('/interactive');
  const skip = page.getByRole('link', { name: '본문 바로가기' });
  await expect(skip).not.toBeInViewport();
  // macOS Safari 는 기본 설정에서 Tab 이 링크를 건너뛴다(입력 요소만) — Option+Tab 이 링크까지 간다
  await page.keyboard.press(test.info().project.name === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('main')).toBeFocused();
  // 다음 Tab 은 머리글 링크가 아니라 본문 안의 요소로 간다
  await page.keyboard.press('Tab');
  expect(await page.getByRole('main').evaluate((main) => main.contains(document.activeElement))).toBe(true);
});

test('SegmentedControl: Tab 으로 선택된 칸에 들어가고, 화살표로 옮기면 바로 선택된다(끝에서 처음으로)', async ({
  page,
}) => {
  await page.goto('/navigation');
  const group = page.getByRole('radiogroup', { name: '정렬' });
  await group.getByRole('radio', { name: '최신순' }).click();
  await page.keyboard.press('ArrowRight');
  await expect(group.getByRole('radio', { name: '인기순' })).toBeFocused();
  await expect(group.getByRole('radio', { name: '인기순' })).toHaveAttribute('aria-checked', 'true');
  await expect(page.getByText('정렬: popular')).toBeVisible();
  // 지연 없이 연달아 눌러도 매번 선택돼야 한다 — Radix RadioGroup 을 썼을 때 여기서 약 20% 실패해 직접 구현으로 바꿨다
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(group.getByRole('radio', { name: '최신순' })).toHaveAttribute('aria-checked', 'true');
  await expect(group.getByRole('radio', { name: '최신순' })).toBeFocused();
  await expect(page.getByText('정렬: latest')).toBeVisible();
});

// Radix RadioGroup 을 쓸 때는 키를 바로 떼는 입력에서 포커스만 옮겨지고 선택이 빠졌다(20회 중 19회) — 네이티브 radio 로 바꿨다
test('RadioGroup: 화살표로 옮기면 바로 선택되고, 지연 없이 연달아 눌러도 매번 선택된다', async ({ page }) => {
  await page.goto('/interactive');
  const group = page.getByRole('radiogroup', { name: '결제 주기' });
  const monthly = group.getByRole('radio', { name: '월간' });
  const yearly = group.getByRole('radio', { name: '연간' });
  // macOS Safari 는 라디오를 클릭해도 포커스를 주지 않는다(플랫폼 동작) — 키보드 사용자처럼 포커스부터 준다
  await monthly.click();
  await monthly.focus();
  await expect(monthly).toBeChecked();
  await page.keyboard.press('ArrowRight');
  await expect(yearly).toBeFocused();
  await expect(yearly).toBeChecked();
  // 끝에서 처음으로 도는지는 브라우저마다 다르다(Chrome·Firefox 는 돌고 Safari 는 멈춘다 — 네이티브 동작) → ←/→ 로만 확인
  await page.keyboard.press('ArrowLeft');
  await expect(monthly).toBeChecked();
  // 연달아 세 번: 월간 → 연간 → 월간 → 연간. 마지막 이동에서 선택이 빠지면 월간이 남는다
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowRight');
  await expect(yearly).toBeFocused();
  await expect(yearly).toBeChecked();
});

test('NumberInput: ↑/↓ 로 바꾸고, + 버튼은 포커스를 뺏지 않으며, 범위 밖 입력은 나갈 때 맞춘다', async ({ page }) => {
  await page.goto('/interactive');
  const seats = page.getByRole('spinbutton', { name: '좌석 수' });
  await seats.click();
  await page.keyboard.press('ArrowUp');
  await expect(seats).toHaveValue('2');
  await expect(seats).toHaveAttribute('aria-valuetext', '2석');
  await page.getByRole('button', { name: '늘리기' }).click();
  await expect(seats).toHaveValue('3');
  await expect(seats).toBeFocused();
  await expect(page.getByText('선택한 좌석: 3 (최대 20석)')).toBeVisible();
  // 범위 밖(최대 20) 값을 입력하고 나가면 최대로 맞춘다
  await seats.fill('35');
  await expect(seats).toHaveValue('35');
  await page.keyboard.press('Tab');
  await expect(seats).toHaveValue('20');
  await expect(page.getByText('선택한 좌석: 20 (최대 20석)')).toBeVisible();
  await expect(page.getByRole('button', { name: '늘리기' })).toBeDisabled();
});

test('Stepper: "다음 단계" 를 누르면 현재 단계(aria-current)가 옮겨지고 앞 단계는 "완료" 로 읽힌다', async ({
  page,
}) => {
  await page.goto('/navigation');
  const steps = page.getByRole('list', { name: '회원가입 단계' }).getByRole('listitem');
  await expect(steps.nth(0)).toHaveAttribute('aria-current', 'step');
  await page.getByRole('button', { name: '다음 단계' }).click();
  await expect(steps.nth(1)).toHaveAttribute('aria-current', 'step');
  await expect(steps.nth(0)).not.toHaveAttribute('aria-current', 'step');
  await expect(steps.nth(0)).toContainText('(완료)');
});

test('FileUpload: 고른 파일이 목록에 나오고, 삭제하면 포커스가 다음 삭제 버튼 → "파일 선택" 으로 간다', async ({
  page,
}) => {
  await page.goto('/interactive');
  const group = page.getByRole('group', { name: '통장 사본' });
  const pdf = (name: string) => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-1.4') });
  await group.locator('input[type="file"]').setInputFiles([pdf('a.pdf'), pdf('b.pdf'), pdf('c.pdf')]);
  const list = page.getByRole('list', { name: '선택한 파일' });
  await expect(list.getByRole('listitem')).toHaveCount(2);
  await expect(page.getByText('파일은 2개까지 올릴 수 있어요.', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'a.pdf 삭제' }).focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: 'b.pdf 삭제' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(list).toBeHidden();
  await expect(group.getByRole('button', { name: '파일 선택' })).toBeFocused();
});

test('CheckboxGroup·FormField: 묶음 이름에 "필수", Space 로 켜고 끄면 오류가 생기고 사라진다, 입력에 레이블·도움말 연결', async ({
  page,
}) => {
  await page.goto('/interactive');
  const group = page.getByRole('group', { name: '받을 알림 (필수)' });
  await expect(group).toHaveAccessibleDescription('1개 골랐어요');
  const email = group.getByRole('checkbox', { name: '이메일' });
  await email.focus();
  await page.keyboard.press('Space');
  await expect(email).not.toBeChecked();
  await expect(group).toHaveAccessibleDescription('하나 이상 골라 주세요.');
  await expect(email).toHaveAttribute('aria-invalid', 'true');
  // Safari 는 Tab 이 체크박스를 건너뛴다(기본 설정) — 포커스는 직접 옮긴다
  await group.getByRole('checkbox', { name: '문자' }).focus();
  await page.keyboard.press('Space');
  await expect(group).toHaveAccessibleDescription('1개 골랐어요');
  await expect(email).not.toHaveAttribute('aria-invalid');

  const time = page.getByLabel('알림 받을 시각');
  await expect(time).toHaveAccessibleDescription('밤 9시 이후에는 보내지 않아요');
});

test('ResidentNumberInput: 앞칸을 채워도 포커스는 그대로, 뒷칸은 가려지고, 다 채우면 가린 번호를 보여 주며, 빈 뒷칸의 Backspace 는 앞칸으로', async ({
  page,
}) => {
  await page.goto('/interactive');
  const group = page.getByRole('group', { name: '대표자 주민등록번호' });
  const front = group.getByRole('textbox', { name: '앞 6자리' });
  const back = group.getByLabel('뒤 7자리');
  await front.fill('');
  await front.pressSequentially('9001019');
  await expect(front).toHaveValue('900101'); // 6자리까지
  await expect(front).toBeFocused();
  await expect(back).toHaveAttribute('type', 'password');
  await back.focus();
  await page.keyboard.type('1234567');
  await expect(back).toHaveAccessibleDescription('입력한 번호 900101-1******');
  for (let i = 0; i < 7; i++) await page.keyboard.press('Backspace');
  await expect(back).toHaveValue('');
  await page.keyboard.press('Backspace');
  await expect(front).toBeFocused();
  await expect(front).toHaveValue('900101');
});

test('TimeSlotPicker: Tab 으로 들어와 화살표로 칸을 고르고, 마감 칸은 건너뛴다(오전/오후 묶음을 넘어서도)', async ({
  page,
}) => {
  await page.goto('/interactive');
  const group = page.getByRole('radiogroup', { name: '방문 시간' });
  const first = group.getByRole('radio', { name: '오전 10:00' });
  await first.focus();
  await page.keyboard.press('Space');
  await expect(first).toBeChecked();
  // 11:00 은 마감 — 오전 묶음을 넘어 오후 12:00 으로
  await expect(group.getByRole('radio', { name: '오전 11:00 마감' })).toBeDisabled();
  await page.keyboard.press('ArrowRight');
  const noon = group.getByRole('radio', { name: '오후 12:00' });
  await expect(noon).toBeFocused();
  await expect(noon).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(group.getByRole('radio', { name: '오후 1:00' })).toBeChecked();
  // 2:00 마감 → 3:00
  await page.keyboard.press('ArrowDown');
  await expect(group.getByRole('radio', { name: '오후 3:00' })).toBeChecked();
  await expect(page.getByText('15:00 에 방문해요')).toBeVisible();
  await page.keyboard.press('ArrowUp');
  await expect(group.getByRole('radio', { name: '오후 1:00' })).toBeChecked();
});

test('List: Tab 은 눌리는 행만 하나씩 지나고, 버튼 행은 Enter 로 실행되며, 스위치 행은 Switch 만 포커스를 받는다', async ({
  page,
}) => {
  await page.goto('/navigation');
  const list = page.getByRole('list', { name: '설정 목록' });
  await expect(list.getByRole('listitem')).toHaveCount(4);
  await list.getByRole('link', { name: /내 정보/ }).focus();
  await page.keyboard.press('Tab');
  const clear = list.getByRole('button', { name: '캐시 지우기' });
  await expect(clear).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByText('캐시를 지웠어요').first()).toBeVisible();
  await page.keyboard.press('Tab');
  const toggle = list.getByRole('switch', { name: '알림' });
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Space');
  await expect(toggle).toBeChecked();
  // 눌리지 않는 "앱 버전" 행은 포커스를 받지 않는다 — 다음 Tab 은 목록 밖으로 나간다
  await page.keyboard.press('Tab');
  await expect(list.locator(':focus')).toHaveCount(0);
});
