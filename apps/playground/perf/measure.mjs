// 성능 측정 — 상호작용 반응 시간(INP 에 해당)과 페이지 로딩(LCP·CLS·TBT)을 실험실 조건으로 잰다.
//
//   node perf/measure.mjs --out perf-results.json [--runs 5] [--target pr=<저장소 루트>] [--target base=<다른 루트>]
//
// - 대상(target)마다 그 저장소의 빌드 결과(apps/playground/.next, apps/site/out)를 띄운다 — 먼저 build-playground·build-site.
//   여러 대상을 주면 회차마다 번갈아 재서(pr → base → pr …) 기계 상태 차이가 한쪽에만 쏠리지 않게 한다.
// - 조건: CPU 4배 느리게(CDP), 화면 412×823. 로딩은 느린 모바일 네트워크(지연 150ms·1.6 Mbps)도 건다.
// - 상호작용: playground /perf(큰 목록·표·달력)에서 정해진 조작을 하고, 브라우저 Event Timing 으로 입력부터 다음 화면까지의 시간을 잰다
//   (16ms 미만은 브라우저가 보고하지 않아 16 으로 적는다). 구글 기준 "좋음" 200ms 이하.
// - TBT 는 Lighthouse 와 달리 TTI 까지가 아니라 load 뒤 조용해질 때까지의 긴 작업(50ms 초과분 합)이다 — main 과 비교하는 용도.
// 실험실 값은 실제 사용자 기기와 다르다. 판단은 CI 값(같은 job 에서 main 과 비교)으로 한다.
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const option = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const out = option('out', 'perf-results.json');
const runs = Number(option('runs', 5));
const targets = args
  .flatMap((arg, i) => (arg === '--target' ? [args[i + 1]] : []))
  .map((spec) => {
    const [name, dir] = spec.split('=');
    return { name, root: resolve(dir) };
  });
if (targets.length === 0) targets.push({ name: 'pr', root: resolve(here, '../../..') });

const CPU_SLOWDOWN = 4;
const NETWORK = {
  offline: false,
  latency: 150,
  downloadThroughput: (1.6 * 1024 * 1024) / 8,
  uploadThroughput: (750 * 1024) / 8,
};
const VIEWPORT = { width: 412, height: 823 };

/** 로딩을 잴 쪽 — 앱마다 대표 쪽. 바꾸면 main 과 비교가 어긋나니 README 에 적는다 */
const PAGES = [
  { app: 'site', path: '/' },
  { app: 'site', path: '/components/' },
  { app: 'site', path: '/components/phone-number-input/' },
  { app: 'site', path: '/korean-utils/' },
  { app: 'playground', path: '/' },
  { app: 'playground', path: '/orders' },
];

/** /perf 에서 재는 조작. prepare 는 재지 않고, act 의 입력 하나(또는 몇 개)를 잰다 */
const INTERACTIONS = [
  {
    name: 'Combobox 5,000개 — 목록 열기',
    act: (page) => page.getByRole('button', { name: '목록 열기' }).first().click(),
  },
  {
    name: 'Combobox 5,000개 — 한 글자 입력(거르기)',
    prepare: (page) => page.getByRole('combobox', { name: '큰 목록', exact: true }).focus(),
    act: (page) => page.keyboard.press('1'),
  },
  {
    name: 'Combobox 5,000개 — 열린 목록에서 ↓',
    prepare: async (page) => {
      await page.getByRole('combobox', { name: '큰 목록', exact: true }).focus();
      await page.keyboard.press('ArrowDown');
      await page.getByRole('listbox').waitFor();
    },
    act: (page) => page.keyboard.press('ArrowDown'),
  },
  {
    name: 'MultiCombobox 5,000개 — 한 글자 입력',
    prepare: (page) => page.getByRole('combobox', { name: '큰 목록 여러 개' }).focus(),
    act: (page) => page.keyboard.press('1'),
  },
  {
    name: 'Table 500행 — 모두 선택',
    act: (page) => page.getByRole('checkbox', { name: '모두 선택' }).click(),
  },
  {
    name: 'Table 500행 — 한 행 선택',
    act: (page) => page.getByRole('checkbox', { name: 'ROW-0003 선택' }).click(),
  },
  {
    name: 'DatePicker — 달력 열기',
    act: (page) => page.getByRole('button', { name: '달력 열기' }).click(),
  },
  {
    name: 'TimeSlotPicker 288칸 — 칸 고르기',
    act: (page) => page.getByRole('radio', { name: '오후 2:30' }).click(),
  },
  {
    name: 'List 1,000행 — 한 행 누르기',
    path: '/perf/list', // 큰 쪽(/perf)에 섞으면 다른 조작이 느려져 main 과 비교가 어긋난다
    act: (page) => page.getByRole('button', { name: /^행 0003/ }).click(),
  },
  {
    name: 'AmountInput — 숫자 입력',
    prepare: (page) => page.getByRole('textbox', { name: '금액' }).focus(),
    act: (page) => page.keyboard.press('5'),
  },
];

function serve(command, commandArgs, cwd, url) {
  const child = spawn(command, commandArgs, { cwd, stdio: 'ignore' });
  const ready = (async () => {
    for (let i = 0; i < 120; i += 1) {
      try {
        if ((await fetch(url)).ok) return;
      } catch {
        // 아직 안 떴다
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`서버가 뜨지 않았어요: ${url}`);
  })();
  return { child, ready };
}

/** 페이지가 열리기 전에 심는 관찰자 — LCP·CLS·긴 작업·FCP·상호작용(Event Timing) */
function installObservers() {
  const perf = { lcp: 0, cls: 0, fcp: 0, longtasks: [], events: [] };
  window.__perf = perf;
  const observe = (type, onEntry, extra = {}) => {
    try {
      new PerformanceObserver((list) => list.getEntries().forEach(onEntry)).observe({ type, buffered: true, ...extra });
    } catch {
      // 이 브라우저가 모르는 종류
    }
  };
  observe('largest-contentful-paint', (e) => (perf.lcp = e.startTime));
  observe('layout-shift', (e) => {
    if (!e.hadRecentInput) perf.cls += e.value;
  });
  observe('longtask', (e) => perf.longtasks.push({ start: e.startTime, duration: e.duration }));
  observe('paint', (e) => {
    if (e.name === 'first-contentful-paint') perf.fcp = e.startTime;
  });
  observe(
    'event',
    (e) => {
      if (e.interactionId) perf.events.push({ id: e.interactionId, start: e.startTime, duration: e.duration });
    },
    { durationThreshold: 16 },
  );
}

async function newPage(browser, { throttleNetwork }) {
  const context = await browser.newContext({ viewport: VIEWPORT, locale: 'ko-KR' });
  await context.addInitScript(installObservers);
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  if (throttleNetwork) {
    await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', NETWORK);
  }
  return { context, page, cdp };
}

async function measurePage(browser, url) {
  const { context, page, cdp } = await newPage(browser, { throttleNetwork: true });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
  await page.goto(url, { waitUntil: 'load' });
  // load 뒤 늦게 끝나는 hydration·이미지까지 — 긴 작업이 1.5초 동안 없을 때까지(최대 10초)
  await page.evaluate(async () => {
    const started = performance.now();
    let last = performance.now();
    let count = window.__perf.longtasks.length;
    while (performance.now() - last < 1500 && performance.now() - started < 10000) {
      await new Promise((r) => setTimeout(r, 250));
      if (window.__perf.longtasks.length !== count) {
        count = window.__perf.longtasks.length;
        last = performance.now();
      }
    }
  });
  const result = await page.evaluate(() => {
    const p = window.__perf;
    const tbt = p.longtasks.filter((t) => t.start >= p.fcp).reduce((sum, t) => sum + Math.max(0, t.duration - 50), 0);
    return { lcp: Math.round(p.lcp), cls: Math.round(p.cls * 1000) / 1000, tbt: Math.round(tbt) };
  });
  await context.close();
  return result;
}

async function measureInteraction(browser, url, interaction) {
  const { context, page, cdp } = await newPage(browser, { throttleNetwork: false });
  try {
    return await runInteraction(page, cdp, url, interaction);
  } finally {
    await context.close();
  }
}

async function runInteraction(page, cdp, url, interaction) {
  // 새 조작을 더한 PR 은 base(main) 쪽에 그 요소가 없다 — 오래 기다리지 않고 실패시켜 그 조작만 건너뛴다
  page.setDefaultTimeout(10_000);
  await page.goto(url, { waitUntil: 'load' });
  await page.locator('html[data-hydrated]').waitFor({ state: 'attached' });
  await page.waitForTimeout(300);
  await interaction.prepare?.(page);
  await page.waitForTimeout(300);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: CPU_SLOWDOWN });
  const start = await page.evaluate(() => performance.now());
  await interaction.act(page);
  // 다음 화면이 그려지고 Event Timing 이 보고될 때까지
  await page.waitForTimeout(1000);
  const duration = await page.evaluate((since) => {
    const byInteraction = new Map();
    for (const e of window.__perf.events) {
      if (e.start < since) continue;
      byInteraction.set(e.id, Math.max(byInteraction.get(e.id) ?? 0, e.duration));
    }
    return Math.max(16, ...byInteraction.values());
  }, start);
  return duration;
}

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
};

const browser = await chromium.launch(process.env.CI ? {} : { channel: 'chrome' });
const servers = [];
const results = {
  meta: { runs, cpuSlowdown: CPU_SLOWDOWN, network: NETWORK, viewport: VIEWPORT, date: new Date().toISOString() },
  targets: {},
};

try {
  for (const [index, target] of targets.entries()) {
    const playgroundPort = 3120 + index * 2;
    const sitePort = playgroundPort + 1;
    target.urls = { playground: `http://localhost:${playgroundPort}`, site: `http://localhost:${sitePort}` };
    const playground = serve(
      'pnpm',
      ['exec', 'next', 'start', '-p', String(playgroundPort)],
      join(target.root, 'apps/playground'),
      `${target.urls.playground}/perf`,
    );
    // 사이트 서버는 이 저장소(측정 도구 쪽)의 것으로 대상의 빌드 폴더를 띄운다 — 서버가 바뀌어도(압축 등) 같은 조건으로 비교
    const site = serve(
      'node',
      [join(here, '../../site/e2e/serve.mjs'), String(sitePort), join(target.root, 'apps/site/out')],
      join(target.root, 'apps/site'),
      `${target.urls.site}/`,
    );
    servers.push(playground.child, site.child);
    await Promise.all([playground.ready, site.ready]);
    results.targets[target.name] = { interactions: {}, pages: {} };
  }

  for (let run = 1; run <= runs; run += 1) {
    for (const target of targets) {
      const bucket = results.targets[target.name];
      for (const p of PAGES) {
        const key = `${p.app} ${p.path}`;
        const value = await measurePage(browser, `${target.urls[p.app]}${p.path}`);
        bucket.pages[key] ??= { lcp: [], cls: [], tbt: [] };
        for (const metric of ['lcp', 'cls', 'tbt']) bucket.pages[key][metric].push(value[metric]);
      }
      for (const interaction of INTERACTIONS) {
        let value;
        try {
          value = await measureInteraction(
            browser,
            `${target.urls.playground}${interaction.path ?? '/perf'}`,
            interaction,
          );
        } catch (error) {
          // 그 쪽에 없는 조작(새로 더한 컴포넌트) — 표에는 "—" 로 나온다
          console.log(`${target.name}: "${interaction.name}" 건너뜀 — ${String(error.message).split('\n')[0]}`);
          continue;
        }
        (bucket.interactions[interaction.name] ??= []).push(value);
      }
      console.log(`${target.name} ${run}/${runs} 끝`);
    }
  }

  for (const bucket of Object.values(results.targets)) {
    bucket.summary = {
      interactions: Object.fromEntries(Object.entries(bucket.interactions).map(([k, v]) => [k, median(v)])),
      pages: Object.fromEntries(
        Object.entries(bucket.pages).map(([k, v]) => [
          k,
          { lcp: median(v.lcp), cls: median(v.cls), tbt: median(v.tbt) },
        ]),
      ),
    };
  }
  writeFileSync(out, JSON.stringify(results, null, 2));
  console.log(`결과: ${out}`);
} finally {
  await browser.close();
  for (const child of servers) child.kill();
}
