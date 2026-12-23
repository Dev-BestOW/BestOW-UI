import {
  Breadcrumb,
  Link,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Typography,
} from '@bestow-ui/react';
import { CopyCommand } from '../CopyCommand';
import { DocDates } from '../DocDates';
import { links } from '../links';
import { pageMetadata } from '../seo';
import { breadcrumbItems, docArticle, JsonLd } from '../structured-data';
import { checks, choices, designSystemDates, differences, parts } from './data';

const path = '/design-system/';
const title = '디자인 시스템이란 — 구성 요소와 고르는 기준';
const description =
  '디자인 시스템의 뜻과 구성 요소, UI 라이브러리와 다른 점, 직접 만들지 가져다 쓸지 고르는 기준이에요.';
const crumbs = [
  { name: 'BestOW UI', path: '/' },
  { name: '디자인 시스템이란', path },
];

const themeCode = `import { ThemeProvider, createIntentColors, createTheme } from '@bestow-ui/react';

// 대표색 하나로 라이트·다크 색 세트를 만들어요
const brand = createTheme(createIntentColors('primary', '#7c3aed'));

<ThemeProvider theme="system" overrides={brand}>
  {children}
</ThemeProvider>;`;

export const metadata = pageMetadata({ path, title, description });

export default function Page() {
  const dates = designSystemDates;
  return (
    <article className="doc site-inner">
      {docArticle({ path, title, description, crumbs, dates }).map((data) => (
        <JsonLd key={data['@type']} data={data} />
      ))}
      <Breadcrumb items={breadcrumbItems(crumbs)} />
      <header className="doc-header">
        <Typography as="h1" variant="h1">
          {title}
        </Typography>
        <Typography variant="body-lg" color="muted" className="doc-lead">
          디자인 시스템은 제품의 화면을 일관되게 만들기 위해 디자인 토큰, 컴포넌트, 패턴, 문서를 한데 묶은 기준이에요.
          디자이너와 개발자가 같은 이름으로 같은 부품을 쓰게 해 줘요.
        </Typography>
        <DocDates dates={dates} />
      </header>

      <section aria-labelledby="parts-title">
        <Typography id="parts-title" as="h2" variant="h2" className="doc-section-title">
          디자인 시스템은 무엇으로 이루어지나요
        </Typography>
        <Typography>보통 네 가지로 나눠요. 앞의 것이 뒤의 것의 재료가 돼요.</Typography>
        {parts.map((part) => (
          <div key={part.name}>
            <Typography as="h3" variant="h3" className="doc-subsection-title">
              {part.name}
            </Typography>
            <Typography>{part.body}</Typography>
          </div>
        ))}
      </section>

      <section aria-labelledby="difference-title">
        <Typography id="difference-title" as="h2" variant="h2" className="doc-section-title">
          UI 라이브러리와 무엇이 다른가요
        </Typography>
        <Typography className="doc-text">
          UI 라이브러리는 컴포넌트 코드이고, 디자인 시스템은 그 코드를 언제 어떻게 쓸지까지 정한 기준이에요. 그래서 UI
          라이브러리는 디자인 시스템의 한 부분이 될 수 있어요.
        </Typography>
        <Table caption="UI 라이브러리와 디자인 시스템 비교" size="sm">
          <TableHeader>
            <TableRow>
              <TableHead>항목</TableHead>
              <TableHead>UI 라이브러리</TableHead>
              <TableHead>디자인 시스템</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {differences.map((row) => (
              <TableRow key={row.label}>
                <TableHead scope="row" className="compare-row">
                  {row.label}
                </TableHead>
                <TableCell className="compare-cell">{row.library}</TableCell>
                <TableCell className="compare-cell">{row.system}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>

      <section aria-labelledby="choice-title">
        <Typography id="choice-title" as="h2" variant="h2" className="doc-section-title">
          직접 만들까요, 가져다 쓸까요
        </Typography>
        <Typography>
          제품이 하나라면 있는 것을 가져다 쓰고 브랜드만 입히는 편이 부담이 적어요. 만드는 일보다 계속 돌보는 일이 더
          크기 때문이에요.
        </Typography>
        {choices.map((choice) => (
          <div key={choice.title}>
            <Typography as="h3" variant="h3" className="doc-subsection-title">
              {choice.title}
            </Typography>
            <ul className="doc-notes">
              {choice.items.map((item) => (
                <li key={item}>
                  <Typography>{item}</Typography>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section aria-labelledby="check-title">
        <Typography id="check-title" as="h2" variant="h2" className="doc-section-title">
          고를 때 무엇을 확인하나요
        </Typography>
        <ul className="doc-notes">
          {checks.map((check) => (
            <li key={check}>
              <Typography>{check}</Typography>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="bestow-title">
        <Typography id="bestow-title" as="h2" variant="h2" className="doc-section-title">
          BestOW UI 는 어떤 디자인 시스템인가요
        </Typography>
        <Typography className="doc-text">
          BestOW UI 는 한국 서비스를 위한 오픈소스 React 디자인 시스템이에요. 전화번호·사업자등록번호·금액·주소·약관
          동의 입력이 기본으로 들어 있고, MIT 라이선스예요.
        </Typography>
        <ul className="doc-notes">
          <li>
            <Typography>
              토큰 — 색·간격·글자·모서리가 이름이 고정된 CSS 변수(
              <code className="doc-inline-code">--bestow-*</code>)예요. 대표색 하나로 라이트·다크 색을 만들고 글자 대비
              4.5:1 을 지켜요. <Link href={links.themeBuilder}>테마 빌더</Link>
            </Typography>
          </li>
          <li>
            <Typography>
              컴포넌트 — 모든 스토리를 세 브라우저에서 라이트·다크로 axe 검사해야 배포돼요.{' '}
              <Link href={links.components}>한국 입력 컴포넌트 문서</Link>
            </Typography>
          </li>
          <li>
            <Typography>
              패턴과 문서 — 비슷한 컴포넌트를 고르는 기준과 KWCAG 2.2 항목별 대응 근거를 공개해요.{' '}
              <Link href={links.choosing}>언제 무엇을 쓰나</Link> · <Link href={links.kwcag}>KWCAG 2.2 대응 근거</Link>
            </Typography>
          </li>
        </ul>
        <Typography as="h3" variant="h3" className="doc-subsection-title">
          내 브랜드 색으로 시작하기
        </Typography>
        <CopyCommand command="npm install @bestow-ui/react" />
        {/* 좁은 화면에서는 가로로 스크롤된다 — 키보드로도 스크롤하도록 포커스를 받는다(함수 문서와 같은 방식) */}
        <pre
          className="code doc-code"
          // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
          tabIndex={0}
          role="region"
          aria-label="브랜드 테마 코드 예시"
        >
          <code>{themeCode}</code>
        </pre>
        <Typography className="doc-text">
          공공 웹사이트이거나 웹·앱을 함께 만드는 큰 조직이라면 다른 디자인 시스템이 더 맞을 수 있어요.{' '}
          <Link href={links.compare}>한국 서비스용 React UI 라이브러리 비교</Link>에서 차이를 확인해 보세요.
        </Typography>
      </section>
    </article>
  );
}
