import Script from 'next/script';

/**
 * 방문 통계 두 가지(SECURITY.md "웹사이트 방문 통계") — Cloudflare Web Analytics(쿠키 없음)와 Google Analytics 4(쿠키 `_ga` 씀, 광고 기능은 끔).
 * 값은 배포 빌드에서만 GitHub 저장소 변수 CF_WEB_ANALYTICS_TOKEN·GA_MEASUREMENT_ID 로 들어온다(.github/workflows/storybook.yml).
 * 로컬·CI·E2E 빌드에는 값이 없어 스크립트를 넣지 않는다. Storybook 은 .storybook/main.ts, playground 는 apps/playground/app/analytics.tsx(같은 내용).
 */
export function Analytics() {
  return (
    <>
      <CloudflareAnalytics />
      <GoogleAnalytics />
    </>
  );
}

function CloudflareAnalytics() {
  const token = process.env.CF_WEB_ANALYTICS_TOKEN;
  if (!token) return null;
  if (!/^[0-9a-f]{32}$/.test(token)) throw new Error('CF_WEB_ANALYTICS_TOKEN 형식이 아니에요(16진수 32자)');
  return (
    <Script
      id="cf-web-analytics"
      strategy="afterInteractive"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token })}
    />
  );
}

/** 쪽 이동(history)은 GA4 의 "향상된 측정"이 스스로 세므로 page_view 를 따로 보내지 않는다. */
function GoogleAnalytics() {
  const id = process.env.GA_MEASUREMENT_ID;
  if (!id) return null;
  if (!/^G-[A-Z0-9]+$/.test(id)) throw new Error('GA_MEASUREMENT_ID 형식이 아니에요(G- 로 시작)');
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
      </Script>
      <Script id="ga4" strategy="afterInteractive" src={`https://www.googletagmanager.com/gtag/js?id=${id}`} />
    </>
  );
}
