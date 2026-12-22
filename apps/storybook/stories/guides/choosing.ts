/** "언제 무엇을 쓰나" — 헷갈리는 컴포넌트 묶음별 선택 기준 (Choosing.mdx 가 그린다) */
export interface ChoiceGroup {
  group: string;
  /** 묶음을 고르는 한 줄 기준 */
  rule: string;
  items: Array<{ name: string; path: string; when: string; avoid?: string }>;
}

// 표는 문서 iframe(iframe.html) 안에 그려지므로 ./?path= 에 target="_top" 으로 바깥 Storybook 을 이동시킨다(Pages 의 /storybook/ 에서도 맞음)
const docs = (id: string) => `./?path=/docs/${id}--docs`;

export const choosing: ChoiceGroup[] = [
  {
    group: '하나 고르기',
    rule: '선택지가 적고 한눈에 보여야 하면 RadioGroup·SegmentedControl, 많으면 Select(가볍게는 NativeSelect), 아주 많아 찾아야 하면 Combobox.',
    items: [
      {
        name: 'RadioGroup',
        path: docs('components-radiogroup'),
        when: '폼 안에서 2~5개 중 하나. 선택지마다 설명이 필요할 때.',
        avoid: '고르자마자 화면이 바뀌는 보기 전환 (→ SegmentedControl).',
      },
      {
        name: 'SegmentedControl',
        path: docs('components-segmentedcontrol'),
        when: '2~5개 짧은 이름 중 하나를 고르면 바로 반영(기간 일/주/월, 목록·격자 보기).',
        avoid: '아래 내용(패널)이 통째로 바뀜 (→ Tabs). 폼 제출 값 (→ RadioGroup).',
      },
      {
        name: 'Select',
        path: docs('components-select'),
        when: '6개 이상이거나 자리가 좁을 때. 목록이 길지 않아 훑어보면 찾을 수 있을 때.',
        avoid: '20개 넘게 길어 찾기 어려움 (→ Combobox).',
      },
      {
        name: 'NativeSelect',
        path: docs('components-nativeselect'),
        when: 'Select 와 같은 경우인데 번들을 줄이고 싶거나, 모바일 사용자가 많아 운영체제 선택 창이 나을 때. react-hook-form register 를 그대로.',
        avoid: '목록 항목에 아이콘·설명을 넣거나 모양을 꾸며야 함 (→ Select).',
      },
      {
        name: 'Combobox',
        path: docs('components-combobox'),
        when: '선택지가 많아 글자를 입력해 걸러야 할 때(도시·은행·상품).',
        avoid:
          '선택지가 몇 개뿐 (→ Select·RadioGroup). 수천 개면 앞 칸으로 먼저 좁힌다(시·도 → 시군구) — 맞는 항목을 모두 그려 열기·입력이 느려진다.',
      },
      {
        name: 'DropdownMenu (라디오 항목)',
        path: docs('components-dropdownmenu'),
        when: '정렬·간격처럼 화면 보기 설정을 메뉴 안에서.',
        avoid: '폼에 제출하는 값 (→ Select·RadioGroup).',
      },
    ],
  },
  {
    group: '여러 개 고르기 · 켜고 끄기',
    rule: '폼에서 여러 개면 CheckboxGroup(하나뿐이면 Checkbox), 선택지가 많아 찾아야 하면 MultiCombobox, 약관은 AgreementGroup, 표의 행은 useTableSelection. 바로 적용되는 설정은 Switch.',
    items: [
      {
        name: 'CheckboxGroup',
        path: docs('components-checkboxgroup'),
        when: '폼에서 여러 선택지 중 여러 개(관심 분야·받을 알림). 묶음 레이블·오류·"하나 이상" 필수 표시.',
        avoid: '선택지가 많아(10개 넘게) 한눈에 안 들어옴 (→ MultiCombobox).',
      },
      {
        name: 'MultiCombobox',
        path: docs('components-multicombobox'),
        when: '많은 선택지에서 글자를 입력해 찾아 여러 개(업무 지역·담당자·태그). 고른 값은 칸 안의 칩, 최대 개수(maxSelected).',
        avoid:
          '선택지가 몇 개뿐이라 모두 보여 줄 수 있음 (→ CheckboxGroup). 수천 개면 앞 칸으로 먼저 좁힌다(Combobox 와 같음).',
      },
      {
        name: 'Checkbox',
        path: docs('components-checkbox'),
        when: '제출할 때 함께 적용되는 동의·옵션 하나.',
      },
      {
        name: 'AgreementGroup',
        path: docs('korean-kit-agreementgroup'),
        when: '전체 동의 + 필수/선택 약관(보기 펼침 포함).',
      },
      {
        name: 'Switch',
        path: docs('components-switch'),
        when: '누르는 즉시 적용되는 켜기/끄기(알림 받기).',
        avoid: '"저장" 을 눌러야 적용되는 폼 값 (→ Checkbox).',
      },
      {
        name: 'Table + useTableSelection',
        path: docs('components-table'),
        when: '목록의 행을 골라 일괄 작업.',
      },
    ],
  },
  {
    group: '글자 입력',
    rule: '한 줄은 TextField, 여러 줄은 Textarea. 비밀번호·검색처럼 버튼이 붙는 칸은 전용 컴포넌트를 쓴다.',
    items: [
      {
        name: 'TextField',
        path: docs('components-textfield'),
        when: '이름·이메일처럼 한 줄 글자. 레이블·도움말·오류 연결이 들어 있다.',
      },
      {
        name: 'Textarea',
        path: docs('components-textarea'),
        when: '메모·문의처럼 여러 줄(글자 수 표시·자동 높이).',
      },
      {
        name: 'PasswordInput',
        path: docs('components-passwordinput'),
        when: '로그인·회원가입 비밀번호. 보기 버튼과 비밀번호 관리자 자동 완성.',
        avoid: '인증번호(문자로 받는 숫자) (→ VerificationCodeInput).',
      },
      {
        name: 'SearchInput',
        path: docs('components-searchinput'),
        when: '목록을 거르는 검색어, 검색 페이지의 검색창. 지우기 버튼·Escape·Enter 검색.',
        avoid: '정해진 목록에서 하나를 골라야 함 (→ Combobox).',
      },
    ],
  },
  {
    group: '숫자 · 금액 · 날짜',
    rule: '정확한 값은 입력창, 대략적인 값·범위는 Slider. 서식(쉼표·하이픈)은 컴포넌트가 맡는다. 예약 시간 칸은 TimeSlotPicker, 아무 시각은 <input type="time">.',
    items: [
      {
        name: 'NumberInput',
        path: docs('components-numberinput'),
        when: '수량·인원처럼 작은 범위의 정수·소수(−/+, ↑/↓).',
      },
      {
        name: 'AmountInput',
        path: docs('korean-kit-amountinput'),
        when: '금액. 천 단위 쉼표와 "12만 5,000원" 읽기.',
      },
      {
        name: 'Slider',
        path: docs('components-slider'),
        when: '대략적인 값이나 범위(음량·가격대)를 눈으로 고를 때.',
        avoid: '정확한 값이 중요 (→ NumberInput, 또는 함께 둔다).',
      },
      {
        name: 'DateRangePicker',
        path: docs('korean-kit-daterangepicker'),
        when: '조회·예약 기간(시작일~종료일). 오늘·1주일·1개월 같은 빠른 선택.',
      },
      {
        name: 'DatePicker',
        path: docs('korean-kit-datepicker'),
        when: '날짜 하나. 숫자 입력(YYYY-MM-DD)과 달력 둘 다.',
        avoid: '생년월일처럼 먼 날짜 — 숫자 입력이 더 빠르다는 것을 안내.',
      },
      {
        name: 'TimeSlotPicker',
        path: docs('korean-kit-timeslotpicker'),
        when: '정해진 시간 칸 중 하나(예약·방문·배송 시간). 오전/오후 묶음, 마감 칸은 isTimeDisabled. DatePicker 옆에 두고 오늘이면 지난 시각을 막는다.',
        avoid:
          '아무 시각 입력(알림 시각·영업시간 → FormField + <input type="time">), "오전 9~12시" 같은 시간대 몇 개(→ RadioGroup).',
      },
    ],
  },
  {
    group: '위에 띄우기 · 알리기',
    rule: '되돌리기 어려운 일의 확인은 AlertDialog, 그 밖의 결정·짧은 입력은 Modal, 옆에서 길게 보면 Drawer, 짧은 추가 정보는 Popover, 결과 알림은 Toast, 페이지에 남겨야 하면 Alert.',
    items: [
      {
        name: 'AlertDialog',
        path: docs('components-alertdialog'),
        when: '삭제·탈퇴·결제 취소처럼 되돌리기 어려운 일 앞에서 한 번 더 물을 때. 처음 포커스는 취소, 바깥을 눌러도 안 닫힘.',
        avoid: '입력이 필요한 확인(→ Modal), 되돌릴 수 있는 일(→ 바로 하고 Toast 로 되돌리기 안내).',
      },
      {
        name: 'Modal',
        path: docs('components-modal'),
        when: '흐름을 멈추고 결정·짧은 입력이 필요할 때(초대, 등록 폼).',
        avoid: '긴 내용·참고용 상세 (→ Drawer), 단순 삭제 확인 (→ AlertDialog).',
      },
      {
        name: 'Drawer',
        path: docs('components-drawer'),
        when: '목록에서 상세 보기·필터처럼 옆에서 길게 보는 내용. 모바일의 옵션·정렬·필터는 바텀시트 — `side="bottom" size="auto" handle`(손잡이를 끌어 닫음).',
      },
      {
        name: 'Popover',
        path: docs('components-popover'),
        when: '버튼 옆의 짧은 추가 정보·작은 폼(공유 설정). 바깥을 누르면 닫힘.',
      },
      {
        name: 'Tooltip',
        path: docs('components-tooltip'),
        when: '아이콘 버튼 이름 같은 짧은 보조 설명.',
        avoid: '꼭 알아야 할 정보·링크·버튼 (터치 기기에서 보기 어렵다).',
      },
      {
        name: 'DropdownMenu',
        path: docs('components-dropdownmenu'),
        when: '버튼 하나에 모은 동작 목록(편집·복제·삭제).',
        avoid: '페이지 이동 목록 (→ 링크 목록).',
      },
      {
        name: 'Toast',
        path: docs('components-toast'),
        when: '동작 결과를 잠깐 알림(저장했어요).',
        avoid: '되돌리기처럼 놓치면 안 되는 동작만 두기 (사라진다).',
      },
      {
        name: 'Alert',
        path: docs('components-alert'),
        when: '페이지에 남아 있어야 하는 안내·경고. 일반 안내는 color="info"(브랜드 색과 따로 파랑), 브랜드를 드러내는 소개는 primary.',
      },
      {
        name: 'ErrorSummary',
        path: docs('components-errorsummary'),
        when: '폼 제출에 실패했을 때 고칠 곳 모음(포커스·링크).',
      },
    ],
  },
  {
    group: '배치 · 페이지 틀',
    rule: '한 줄(가로·세로)로 늘어놓으면 Stack, 같은 폭 칸을 여러 열로 깔면 Grid, 페이지 본문의 최대 폭·좌우 여백은 Container.',
    items: [
      {
        name: 'Stack',
        path: docs('layout-stack'),
        when: '버튼 줄·폼 칸처럼 한 방향으로 늘어놓음. 좁은 화면은 세로, 넓으면 가로 — direction={{ base: "column", md: "row" }}.',
        avoid: '칸 폭이 같아야 하는 카드 목록 (→ Grid).',
      },
      {
        name: 'Grid',
        path: docs('layout-grid'),
        when: '카드·상품처럼 같은 폭 칸을 여러 열로. 열 수를 구간별로(columns) 또는 칸 최소 폭만(minItemWidth).',
        avoid: '행·열 머리글이 있는 데이터 (→ Table).',
      },
      {
        name: 'Container',
        path: docs('layout-container'),
        when: '페이지 본문을 가운데에 두고 최대 폭(sm~xl)과 좌우 여백(좁은 화면 16px · md 이상 24px)을 맞춤.',
      },
      {
        name: 'List · ListItem',
        path: docs('components-list'),
        when: '설정·내 정보·알림처럼 "아이콘 + 제목(+설명) + 오른쪽 값·화살표·스위치" 행이 줄지은 목록. 행 전체를 링크·버튼으로(as·asChild).',
        avoid:
          '이름–값을 보여 주기만 하는 상세 (→ DescriptionList), 열이 있는 데이터 (→ Table), 링크·버튼 행 안에 버튼·Switch 를 또 넣기.',
      },
      {
        name: 'BottomCTA',
        path: docs('components-bottomcta'),
        when: '모바일 가입·결제처럼 "다음"·"결제하기" 버튼(1~2개)이 화면 아래에 붙어야 하는 화면.',
        avoid: '짧은 데스크톱 폼 (→ 버튼 Stack), 대화상자·서랍의 버튼 (→ Modal·Drawer 의 footer), 화면 이동 탭바.',
      },
    ],
  },
  {
    group: '화면 나누기 · 이동',
    rule: '같은 페이지에서 내용을 바꾸면 Tabs, 세로로 접으면 Accordion, 진행 위치는 Stepper, 다른 페이지로 가면 Link.',
    items: [
      {
        name: 'Tabs',
        path: docs('components-tabs'),
        when: '선택에 따라 아래 패널이 바뀜. 탭이 많거나 이름이 길면 세로.',
        avoid: '값만 고르고 패널이 없음 (→ SegmentedControl).',
      },
      {
        name: 'Accordion',
        path: docs('components-accordion'),
        when: '자주 묻는 질문처럼 여러 섹션을 세로로 펼쳐 봄.',
      },
      {
        name: 'Stepper',
        path: docs('components-stepper'),
        when: '가입·결제처럼 단계가 정해진 흐름의 현재 위치 표시.',
        avoid: '단계 간 자유 이동 (→ Tabs).',
      },
      {
        name: 'Pagination',
        path: docs('components-pagination'),
        when: '긴 목록을 페이지로 나눔.',
      },
      {
        name: 'Link · Button',
        path: docs('components-link'),
        when: '다른 페이지·주소로 가면 Link, 이 화면에서 동작하면 Button. 페이지 이동이 주요 동작이면 Button asChild 로 링크를 감싼다.',
      },
    ],
  },
  {
    group: '기다림 · 상태 표시',
    rule: '얼마나 남았는지 알면 Progress, 모르면 Spinner, 내용 자리를 미리 보여 주면 Skeleton. 상태 라벨은 Badge, 분류·필터는 Tag, 비어 있으면 EmptyState.',
    items: [
      {
        name: 'Progress',
        path: docs('components-progress'),
        when: '업로드처럼 진행률을 알 때(모르면 value 없이).',
      },
      { name: 'Spinner', path: docs('components-spinner'), when: '짧은 대기·버튼 안 로딩(Button loading).' },
      {
        name: 'Skeleton · TableSkeleton',
        path: docs('components-skeleton'),
        when: '불러오는 동안 내용 모양을 미리(aria-busy 와 함께).',
      },
      { name: 'Badge', path: docs('components-badge'), when: '짧은 상태 라벨(결제 완료·배송 중).' },
      {
        name: 'Tag',
        path: docs('components-tag'),
        when: '분류·키워드, 고른 필터를 보여 주고 지우기(onRemove + TagGroup), 바로 켜고 끄는 필터 칩(selected).',
        avoid: '상태 라벨 (→ Badge). 폼에 제출하는 여러 선택 (→ CheckboxGroup).',
      },
      {
        name: 'EmptyState',
        path: docs('components-emptystate'),
        when: '보여 줄 것이 없을 때(검색 결과 없음, 아직 만든 것 없음) — 무엇을 하면 되는지와 행동 버튼. 표 안은 TableEmpty 에 넣는다.',
      },
    ],
  },
];
