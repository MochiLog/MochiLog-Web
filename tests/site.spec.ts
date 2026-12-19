import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

import { mirrorCatalog } from "../src/catalog";

const languages = ["ja", "en", "zh-Hans", "zh-Hant"] as const;
const ogLocales = { ja: "ja_JP", en: "en_US", "zh-Hans": "zh_CN", "zh-Hant": "zh_TW" };
const paths = ["/", "/guide", "/privacy", "/terms", "/support"];
const pageHeadings = {
  ja: [
    "今日のバッテリー",
    "ログから始める",
    "プライバシーポリシー",
    "利用規約",
    "困ったときは",
    "ページが見つかりません",
  ],
  en: [
    "Your battery today",
    "Start with a log",
    "Privacy Policy",
    "Terms of Use",
    "A little help",
    "This page could not be found",
  ],
  "zh-Hans": ["记下电池状态", "记录电池变化", "隐私政策", "使用条款", "需要帮助", "找不到这个页面"],
  "zh-Hant": [
    "記下電池狀態",
    "記下電池的變化",
    "隱私權政策",
    "使用條款",
    "需要協助",
    "找不到這個頁面",
  ],
};
const site = "https://mochilog.ryuya-dev.net";
const catalogPath = "/device-catalog/catalog.signed.json";
const cacheControl = "public, max-age=300, stale-while-revalidate=3600";

for (const lang of languages) {
  for (const width of [320, 390, 760, 761, 768, 1024, 1440]) {
    test(`${lang}: all pages fit ${width}px without JavaScript`, async ({ browser }) => {
      const context = await browser.newContext({
        viewport: { width, height: 1000 },
        javaScriptEnabled: false,
        colorScheme: "light",
      });
      const page = await context.newPage();
      for (const [index, path] of [...paths, "/missing"].entries()) {
        const response = await page.goto(`${test.info().project.use.baseURL}${path}?lang=${lang}`);
        expect(response?.status()).toBe(path === "/missing" ? 404 : 200);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("main")).toBeVisible();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
          true,
        );
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
          "href",
          `https://mochilog.ryuya-dev.net${path}?lang=${lang}`,
        );
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
          "content",
          ogLocales[lang],
        );
        if (width === 320) {
          await expect(page.locator("h1")).toContainText(pageHeadings[lang][index]);
          const base = site + path;
          expect(
            await page
              .locator('link[rel="alternate"]')
              .evaluateAll((links) =>
                links.map((link) => [link.getAttribute("hreflang"), link.getAttribute("href")]),
              ),
          ).toEqual([
            ...languages.map((code) => [code, base + "?lang=" + code]),
            ["x-default", base],
          ]);
          if (path === "/privacy") {
            for (const term of [
              "4.3.0",
              "1.0.11",
              "ZIP",
              "iCloud",
              "mochilog.ryuya-dev.net",
              "Cloudflare",
              "GitHub",
              lang === "ja" ? "2026年12月19日" : "2026-12-19",
            ]) {
              await expect(page.locator(".policy-page")).toContainText(term);
            }
          }
        }
        if (path === "/") {
          if (width <= 760) await page.locator(".mobile-menu > summary").click();
          const switcher = page.locator(".locale-nav:visible");
          await expect(switcher.locator('a[aria-current="true"]')).toHaveAttribute("lang", lang);
          expect(
            await switcher.locator("a").evaluateAll((links) =>
              links.map((link) => {
                const rect = link.getBoundingClientRect();
                return [
                  link.getAttribute("lang"),
                  rect.left >= 0 && rect.right <= innerWidth && rect.width > 0,
                ];
              }),
            ),
          ).toEqual(languages.map((code) => [code, true]));
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth),
          ).toBeLessThanOrEqual(width);
        }
      }
      await context.close();
    });
  }
}

test("sample controls and FAQ work without hydration", async ({ page }) => {
  await page.goto("/?lang=ja");
  await expect(page.locator(".health-value .period-six")).toBeVisible();
  await page.locator('label[for="one-year"]').click();
  await expect(page.locator(".health-value .period-year")).toBeVisible();
  await expect(page.locator(".health-value .period-six")).toBeHidden();
  await page.locator('label[for="six-months"]').click();
  await expect(page.locator(".health-value .period-six")).toBeVisible();
  await page.getByLabel("6か月", { exact: true }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByLabel("1年", { exact: true })).toBeChecked();
  const faq = page.locator(".faq-list details").first();
  await faq.locator("summary").click();
  await expect(faq.locator("p")).toBeVisible();
  await page.locator(".desktop-language a[lang=en]").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("mobile menu preserves route when switching languages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/guide?lang=ja");
  await page.locator(".mobile-menu > summary").click();
  await page.locator(".mobile-menu a[lang=en]").click();
  await expect(page).toHaveURL(/\/guide\?lang=en$/);
  await expect(page.locator("h1")).toHaveText("Start with a log. Build a history.");
});

test("locale negotiation, sitemap, status codes and asset delivery", async ({ request }) => {
  for (const [header, lang] of [
    ["fr;q=1,en-US;q=.8,ja;q=.4", "en"],
    ["en;q=0,ja;q=1", "ja"],
    ["ko", "ja"],
    ["zh-CN", "zh-Hans"],
    ["zh-TW", "zh-Hant"],
    ["zh-HK", "zh-Hant"],
    ["zh-Hans", "zh-Hans"],
    ["zh-Hant", "zh-Hant"],
    ["zh-Hant-MO", "zh-Hant"],
    ["zh-MO;q=0,zh-SG;q=0.5", "zh-Hans"],
    ["zh", "zh-Hans"],
    ["zh-HK;q=.7,zh-CN;q=.9,en;q=.8", "zh-Hans"],
    ["zh-Hant;q=.8,ja-JP;q=.8,zh-CN;q=.8", "zh-Hant"],
    ["zh-TW;q=0.4, en-US;q=0.9", "en"],
    ["zh-CN;q=0,en;q=2,zh-TW;q=invalid", "ja"],
  ]) {
    const r = await request.get("/", {
      headers: { "Accept-Language": header },
    });
    expect(await r.text()).toContain(`<html lang="${lang}">`);
    expect(r.headers().vary).toContain("Accept-Language");
  }
  const forced = await request.get("/?lang=ja", {
    headers: { "Accept-Language": "en" },
  });
  expect(await forced.text()).toContain('<html lang="ja">');
  for (const [query, expected] of [
    ["en", "en"],
    ["zh", "zh-Hans"],
    ["ZH-Cn", "zh-Hans"],
    ["zh-SG", "zh-Hans"],
    ["zh-HANS", "zh-Hans"],
    ["zh-Hant", "zh-Hant"],
    ["ZH-tW", "zh-Hant"],
    ["zh-hk", "zh-Hant"],
    ["zh-mo", "zh-Hant"],
    ["unknown", "ja"],
  ]) {
    const response = await request.get("/guide?lang=" + query, {
      headers: { "Accept-Language": "ja" },
    });
    expect(await response.text()).toContain(`<html lang="${expected}">`);
  }
  const missing = await request.get("/missing?lang=en");
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain("noindex, follow");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml.match(/<loc>/g)).toHaveLength(20);
  const urls = xml.match(/<url>.*?<\/url>/gs) ?? [];
  expect(urls).toHaveLength(20);
  for (const path of paths) {
    const base = site + path;
    for (const lang of languages) {
      const url = urls.find((entry) => entry.includes(`<loc>${base}?lang=${lang}</loc>`));
      expect(url?.match(/<xhtml:link /g)).toHaveLength(5);
      for (const code of languages)
        expect(url).toContain(`hreflang="${code}" href="${base}?lang=${code}"`);
      expect(url).toContain(`hreflang="x-default" href="${base}"`);
    }
  }
  for (const asset of ["/styles.css", "/app-icon.png", "/robots.txt", "/ogp.jpeg"])
    expect((await request.get(asset)).status()).toBe(200);
});

test("desktop, mobile and dark screenshots", async ({ page }) => {
  for (const [name, width, height, dark] of [
    ["desktop", 1440, 1000, false],
    ["mobile", 390, 844, false],
    ["dark", 1440, 1000, true],
  ] as const) {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({
      colorScheme: dark ? "dark" : "light",
      reducedMotion: "reduce",
    });
    await page.goto("/?lang=ja");
    await page.screenshot({ path: `test-results/${name}.png`, fullPage: true });
  }
});

for (const lang of languages) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${lang}: accessibility in ${colorScheme} mode`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      for (const width of [1280, 320]) {
        await page.setViewportSize({ width, height: 900 });
        for (const path of [...paths, "/missing"]) {
          await page.goto(`${path}?lang=${lang}`);
          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
          expect(
            results.violations,
            `${path} at ${width}px: ` +
              JSON.stringify(
                results.violations.map((v) => ({
                  id: v.id,
                  nodes: v.nodes.map((n) => n.target),
                })),
              ),
          ).toEqual([]);
        }
      }
      await page.goto(`/guide?lang=${lang}`);
      await page.locator(".mobile-menu > summary").click();
      const menu = await new AxeBuilder({ page })
        .include(".site-header")
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(menu.violations).toEqual([]);
    });
  }
}

test("Chinese language links preserve the route and localize the page", async ({ page }) => {
  await page.goto("/guide?lang=en");
  await page.locator('.desktop-language a[lang="zh-Hans"]').click();
  await expect(page).toHaveURL(/\/guide\?lang=zh-Hans$/);
  await expect(page.locator("h1")).toContainText("记录电池变化");
  await page.setViewportSize({ width: 320, height: 844 });
  await page.locator(".mobile-menu > summary").click();
  await page.locator('.mobile-menu a[lang="zh-Hant"]').click();
  await expect(page).toHaveURL(/\/guide\?lang=zh-Hant$/);
  await expect(page.locator("h1")).toContainText("記下電池的變化");
});

test("catalog GET and HEAD serve JSON or an uncached upstream error", async ({ request }) => {
  for (const method of ["GET", "HEAD"]) {
    const response = await request.fetch(catalogPath, { method });
    const headers = response.headers();
    expect(headers["content-type"]).toMatch(/^application\/json\b/);
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    if (method === "HEAD") expect((await response.body()).length).toBe(0);
    if (response.status() === 502) {
      expect(headers["cache-control"]).toBe("no-store");
      if (method === "GET") expect(await response.json()).toEqual({ error: "Bad Gateway" });
      continue;
    }
    expect(response.status()).toBe(200);
    expect(headers["content-type"]).toBe("application/json; charset=utf-8");
    expect(headers["cache-control"]).toBe(cacheControl);
    if (method === "GET") {
      const body = await response.json();
      expect(body.payload).toBeTruthy();
      expect(body.signature).toBeTruthy();
    }
  }
});

test("catalog preserves the upstream stream and accepts the exact size limit", async () => {
  for (const size of [undefined, 512 * 1024]) {
    const headers = new Headers({ ETag: '"v1"' });
    if (size) headers.set("Content-Length", String(size));
    const bytes = '{"payload":"data", "signature":"example"}\n'.padEnd(size ?? 0);
    const upstream = new Response(bytes, { headers });
    const response = await mirrorCatalog(new Request(site + catalogPath), async () => upstream);
    expect(response.status).toBe(200);
    expect(response.headers.get("ETag")).toBe('"v1"');
    expect(response.headers.get("Cache-Control")).toBe(cacheControl);
    expect(response.headers.get("Content-Type")).toBe("application/json; charset=utf-8");
    expect(response.body).toBe(upstream.body);
    expect(await response.text()).toBe(bytes);
  }
});

test("catalog forwards only the validator and returns a bodyless 304", async () => {
  const etag = 'W/"v2"';
  for (const method of ["GET", "HEAD"]) {
    const client = new Request(site + catalogPath, {
      method,
      headers: { "If-None-Match": etag, "X-Unrelated": "ignored" },
    });
    let options: RequestInit | undefined;
    let url: string | undefined;
    const response = await mirrorCatalog(client, async (input, init) => {
      url = String(input);
      options = init;
      return new Response(null, { status: 304, headers: { ETag: etag } });
    });
    expect(url).toBe(
      "https://raw.githubusercontent.com/MochiLog/MochiLog/main/device-catalog/catalog.signed.json",
    );
    expect(options).toMatchObject({ method, cf: { cacheEverything: true, cacheTtl: 300 } });
    expect(options?.signal).toBeInstanceOf(AbortSignal);
    expect([...new Headers(options?.headers)]).toEqual([["if-none-match", etag]]);
    expect(response.status).toBe(304);
    expect(response.headers.get("ETag")).toBe(etag);
    expect(response.headers.get("Cache-Control")).toBe(cacheControl);
    expect(response.body).toBeNull();
  }
});

test("catalog rejects oversize bodies, unexpected statuses, timeouts and network failures", async () => {
  for (const upstream of [
    new Response("large", { headers: { "Content-Length": String(512 * 1024 + 1) } }),
    new Response("invalid", { headers: { "Content-Length": "abc" } }),
    new Response(null, { status: 204 }),
    new Response(null, { status: 302 }),
    new Response("missing", { status: 404 }),
    new Response("unavailable", { status: 503 }),
    new DOMException("timed out", "TimeoutError"),
    new TypeError("offline"),
  ]) {
    const response = await mirrorCatalog(new Request(site + catalogPath), async () => {
      if (upstream instanceof Response) return upstream;
      throw upstream;
    });
    expect(response.status).toBe(502);
    expect(response.headers.get("Cache-Control")).toBe("no-store");
    expect(response.headers.get("Content-Type")).toContain("application/json");
    expect(await response.json()).toEqual({ error: "Bad Gateway" });
  }
});
