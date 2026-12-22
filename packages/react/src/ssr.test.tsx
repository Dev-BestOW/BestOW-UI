// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { PlusIcon } from '@bestow-ui/icons';
import {
  Accordion,
  AccordionItem,
  AddressInput,
  AgreementGroup,
  Alert,
  AlertDialog,
  AmountInput,
  Avatar,
  Badge,
  BottomCTA,
  Breadcrumb,
  BusinessNumberInput,
  CardNumberInput,
  CorporateNumberInput,
  AccountNumberInput,
  Button,
  Calendar,
  Card,
  CardBody,
  Checkbox,
  CheckboxGroup,
  Combobox,
  Container,
  createIntentColors,
  createTheme,
  DatePicker,
  DateRangePicker,
  dateRangePresets,
  DescriptionList,
  Divider,
  EmptyState,
  Drawer,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  ErrorSummary,
  FileUpload,
  FormField,
  Grid,
  IconButton,
  Input,
  Link,
  List,
  ListItem,
  LocaleProvider,
  Modal,
  MultiCombobox,
  NumberInput,
  PasswordInput,
  Pagination,
  PhoneNumberInput,
  Popover,
  Progress,
  RadioGroup,
  TimeSlotPicker,
  ResidentNumberInput,
  Tag,
  TagGroup,
  SearchInput,
  SegmentedControl,
  NativeSelect,
  Select,
  Skeleton,
  SkipLink,
  Slider,
  Spinner,
  Stack,
  Stepper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextField,
  ThemeProvider,
  ToastProvider,
  Tooltip,
  Typography,
  VerificationCodeInput,
  VisuallyHidden,
  en,
} from './index';

// 서버 렌더링(SSR) 스모크 테스트 — Node 환경에서 모든 컴포넌트를 renderToString 으로 그려 경고·오류가 없는지 본다.
// CI 는 React 19 와 React 18(ci.yml react18 job) 양쪽으로 돈다 — React 18 SSR 은 useLayoutEffect 경고 등이 다르다.
const options = [
  { value: 'a', label: '가' },
  { value: 'b', label: '나' },
];

function Everything() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <SkipLink />
        <Stack gap={{ base: 2, md: 4 }} direction={{ md: 'row' }}>
          <Container size="sm">
            <Grid columns={{ base: 1, lg: 2 }} gap={2}>
              <span>칸</span>
            </Grid>
          </Container>
          <ResidentNumberInput name="rrn" defaultValue="9001011" />
          <ResidentNumberInput digits={7} />
          <CheckboxGroup label="관심 분야" required options={[{ value: 'a', label: '가' }]} defaultValue={['a']} />
          <FormField label="시각" helperText="24시간">
            {(field) => <input type="time" {...field} />}
          </FormField>
          <ErrorSummary errors={[{ id: 'name', message: '이름을 입력해 주세요.' }]} />
          <VisuallyHidden>숨긴 글자</VisuallyHidden>
          <DescriptionList items={[{ term: '고객', description: '최별' }]} />
          <Typography variant="h1">제목</Typography>
          <Button startIcon={<PlusIcon />}>버튼</Button>
          <Button asChild>
            <a href="/">링크 버튼</a>
          </Button>
          <Button loading>저장</Button>
          <IconButton aria-label="추가">
            <PlusIcon />
          </IconButton>
          <Link href="/">링크</Link>
          <List aria-label="설정">
            <ListItem title="내 정보" description="이름" chevron as="a" href="/me" />
            <ListItem title="알림" trailing="켜짐" />
          </List>
          <Badge>배지</Badge>
          <Avatar name="홍길동" />
          <Divider />
          <BottomCTA description="설명">
            <Button>다음</Button>
          </BottomCTA>
          <Card>
            <CardBody>카드</CardBody>
          </Card>
          <Alert title="알림">내용</Alert>
          <Spinner label="로딩" />
          <Skeleton width={100} />
          <Progress label="진행" value={40} />
          <Input aria-label="입력" />
          <TextField label="이름" helperText="도움말" />
          <Textarea label="메모" autoResize />
          <NumberInput label="수량" defaultValue={1} />
          <PasswordInput helperText="8자 이상" />
          <SearchInput defaultValue="사과" />
          <Tag>표시</Tag>
          <Tag defaultSelected>고르기</Tag>
          <TagGroup aria-label="필터">
            <Tag onRemove={() => {}}>서울</Tag>
          </TagGroup>
          <EmptyState title="결과가 없어요" description="다른 검색어로 찾아보세요." />
          <Select label="선택" options={options} />
          <NativeSelect label="기본 선택" placeholder="선택하세요" options={[{ value: 'a', label: '가' }]} />
          <Combobox label="검색" options={options} />
          <MultiCombobox label="여러 개 검색" options={options} defaultValue={['a']} maxSelected={1} clearable />
          <SegmentedControl aria-label="보기" options={options} defaultValue="a" />
          <RadioGroup label="라디오" options={options} />
          <TimeSlotPicker label="방문 시간" step={60} isTimeDisabled={(t) => t === '12:00'} defaultValue="10:00" />
          <Checkbox label="체크" />
          <Switch label="스위치" />
          <Slider label="음량" defaultValue={[40]} />
          <FileUpload label="첨부" />
          <Stepper steps={[{ label: '하나' }, { label: '둘' }]} current={0} />
          <Tabs defaultValue="a">
            <TabsList aria-label="탭">
              <TabsTrigger value="a">가</TabsTrigger>
            </TabsList>
            <TabsContent value="a">내용</TabsContent>
          </Tabs>
          <Accordion type="single">
            <AccordionItem value="a" title="질문">
              답
            </AccordionItem>
          </Accordion>
          <Pagination totalPages={5} page={1} onPageChange={() => {}} />
          <Breadcrumb items={[{ label: '홈', href: '/' }, { label: '현재' }]} />
          <Table caption="표">
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>값</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <AlertDialog title="삭제할까요?" trigger={<Button>삭제</Button>} />
          <AlertDialog title="열린 확인" defaultOpen description="설명" />
          <Modal title="대화상자" trigger={<Button>열기</Button>}>
            내용
          </Modal>
          <Drawer title="서랍" trigger={<Button>서랍</Button>}>
            내용
          </Drawer>
          <Popover content="팝오버">
            <Button>팝오버</Button>
          </Popover>
          <Tooltip content="툴팁">
            <Button>툴팁</Button>
          </Tooltip>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button>메뉴</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>항목</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <PhoneNumberInput />
          <BusinessNumberInput />
          <CardNumberInput defaultValue="4111111111111111" />
          <CorporateNumberInput />
          <AccountNumberInput defaultValue="110123456789" />
          <AmountInput />
          <AmountInput quickAmounts={[10000]} max={100000} showMaxButton />
          <AddressInput />
          <AgreementGroup items={[{ value: 'terms', label: '이용약관', required: true }]} />
          <AgreementGroup items={[{ value: 'm', label: '마케팅', children: [{ value: 'sms', label: '문자' }] }]} />
          <VerificationCodeInput />
          <Calendar today="2026-10-19" />
          <DatePicker label="날짜" today="2026-10-19" />
          <DateRangePicker label="기간" today="2026-10-19" presets={dateRangePresets} />
        </Stack>
      </ToastProvider>
    </ThemeProvider>
  );
}

describe('서버 렌더링 (renderToString)', () => {
  it('모든 컴포넌트가 경고·오류 없이 HTML 로 그려진다', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const html = renderToString(<Everything />);
    const messages = [...error.mock.calls, ...warn.mock.calls].map((call) => call.map(String).join(' '));
    error.mockRestore();
    warn.mockRestore();
    expect(messages).toEqual([]);
    expect(html).toContain('본문 바로가기');
    expect(html).toContain('role="spinbutton"');
    expect(html).toContain('2026');
    expect(html).toContain('--bestow-grid-columns-lg:repeat(2, minmax(0, 1fr))');
  });

  it('theme="system" + 브랜드 테마도 경고 없이 CSS 미디어쿼리로 그려진다', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const html = renderToString(
      <ThemeProvider theme="system" overrides={createTheme(createIntentColors('primary', '#7c3aed'))}>
        <Everything />
      </ThemeProvider>,
    );
    const messages = [...error.mock.calls, ...warn.mock.calls].map((call) => call.map(String).join(' '));
    error.mockRestore();
    warn.mockRestore();
    expect(messages).toEqual([]);
    expect(html).toContain('data-theme="system"');
    expect(html).toContain('@media (prefers-color-scheme: dark)');
  });

  it('LocaleProvider 문구도 서버에서 적용된다', () => {
    const html = renderToString(
      <LocaleProvider messages={en}>
        <SkipLink />
        <FileUpload label="Files" />
      </LocaleProvider>,
    );
    expect(html).toContain('Skip to main content');
    expect(html).toContain('Choose files');
  });
});
