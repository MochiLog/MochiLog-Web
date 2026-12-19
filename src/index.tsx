import { Hono } from "hono";
import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { GuidePage } from "./pages/GuidePage";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { SupportPage } from "./pages/SupportPage";
import { copy, SITE_URL } from "./content";
import { locales, translations, type Locale } from "./i18n";
import { mirrorCatalog } from "./catalog";

function normalizeLocale(tag: string, allowSubtags = false): Locale | undefined {
  const [language, ...subtags] = tag.toLowerCase().split("-");
  if (language === "ja" || language === "en") {
    return allowSubtags || subtags.length === 0 ? language : undefined;
  }
  if (language !== "zh") return;
  const traditional = subtags.some((part) => ["hant", "tw", "hk", "mo"].includes(part));
  if (!allowSubtags && subtags.length > 0) {
    if (subtags.length !== 1 || (!traditional && !["hans", "cn", "sg"].includes(subtags[0])))
      return;
  }
  return traditional ? "zh-Hant" : "zh-Hans";
}

export function requestLocale(url: URL, acceptLanguage = ""): Locale {
  const explicit = normalizeLocale(url.searchParams.get("lang") ?? "");
  if (explicit) return explicit;
  const preferred = acceptLanguage
    .split(",")
    .map((entry, index) => {
      const [tag, ...params] = entry.trim().toLowerCase().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return {
        locale: normalizeLocale(tag.trim(), true),
        weight: q ? Number(q.trim().slice(2)) : 1,
        index,
      };
    })
    .filter((v) => Number.isFinite(v.weight) && v.weight > 0 && v.weight <= 1)
    .sort((a, b) => b.weight - a.weight || a.index - b.index);
  return preferred.find((v) => v.locale)?.locale ?? "ja";
}

const pages: {
  path: string;
  component: ComponentType;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}[] = [
  {
    path: "/",
    component: LandingPage,
    title: {
      ja: `MochiLog — ${copy.ja.title}`,
      en: `MochiLog — ${copy.en.title}`,
      "zh-Hans": `MochiLog — ${copy["zh-Hans"].title}`,
      "zh-Hant": `MochiLog — ${copy["zh-Hant"].title}`,
    },
    description: {
      ja: copy.ja.description,
      en: copy.en.description,
      "zh-Hans": copy["zh-Hans"].description,
      "zh-Hant": copy["zh-Hant"].description,
    },
  },
  {
    path: "/guide",
    component: GuidePage,
    title: {
      ja: "使い方・ログの読み方 — MochiLog",
      en: "Getting started & understanding your logs — MochiLog",
      "zh-Hans": "入门指南与日志解读 — MochiLog",
      "zh-Hant": "入門指南與日誌解讀 — MochiLog",
    },
    description: {
      ja: "解析ログの探し方、MochiLogへの取り込み方、容量・サイクル数の読み方を紹介します。",
      en: "Find an analytics log, import it into MochiLog, and understand capacity and charge cycles.",
      "zh-Hans": "了解如何查找分析日志、导入 MochiLog，以及如何解读电池容量和循环次数。",
      "zh-Hant": "瞭解如何尋找分析日誌、匯入 MochiLog，以及如何解讀電池容量和循環次數。",
    },
  },
  {
    path: "/privacy",
    component: PrivacyPolicy,
    title: {
      ja: "プライバシーポリシー — MochiLog",
      en: "Privacy Policy — MochiLog",
      "zh-Hans": "隐私政策 — MochiLog",
      "zh-Hant": "隱私權政策 — MochiLog",
    },
    description: {
      ja: "端末内での解析、任意のiCloud同期、Apple Watchへの転送と共有について。",
      en: "On-device analysis, optional iCloud sync, Apple Watch transfers, and sharing.",
      "zh-Hans": "了解设备上的日志分析与存储、可选的 iCloud 同步、Apple Watch 传输和数据共享。",
      "zh-Hant": "瞭解裝置上的日誌分析與儲存、選用的 iCloud 同步、Apple Watch 傳輸與資料共享。",
    },
  },
  {
    path: "/terms",
    component: TermsOfService,
    title: {
      ja: "利用規約 — MochiLog",
      en: "Terms of Service — MochiLog",
      "zh-Hans": "使用条款 — MochiLog",
      "zh-Hant": "使用條款 — MochiLog",
    },
    description: {
      ja: "MochiLogの利用条件と免責事項。",
      en: "Terms and conditions for using MochiLog.",
      "zh-Hans": "MochiLog 的使用条件与免责声明。",
      "zh-Hant": "MochiLog 的使用條件與免責聲明。",
    },
  },
  {
    path: "/support",
    component: SupportPage,
    title: {
      ja: "サポート — MochiLog",
      en: "Support — MochiLog",
      "zh-Hans": "支持 — MochiLog",
      "zh-Hant": "支援 — MochiLog",
    },
    description: {
      ja: "MochiLogのよくある質問、お問い合わせと不具合報告の案内。",
      en: "MochiLog help, contact information, and reporting a problem.",
      "zh-Hans": "查看 MochiLog 使用帮助、联系方式和问题反馈指南。",
      "zh-Hant": "查看 MochiLog 使用說明、聯絡方式與問題回報指南。",
    },
  },
];

const app = new Hono();
app.use("*", async (c, next) => {
  await next();
  c.header("X-Content-Type-Options", "nosniff");
  c.header("Referrer-Policy", "strict-origin-when-cross-origin");
});
// Hono は HEAD も GET のハンドラーに渡し、応答から本文を除く。
app.get("/device-catalog/catalog.signed.json", (c) => mirrorCatalog(c.req.raw));

for (const page of pages)
  app.get(page.path, (c) => {
    const locale = requestLocale(new URL(c.req.url), c.req.header("Accept-Language"));
    c.header("Vary", "Accept-Language");
    const Page = page.component;
    return c.html(
      "<!doctype html>" +
        renderToStaticMarkup(
          <Layout
            locale={locale}
            title={page.title[locale]}
            description={page.description[locale]}
            path={page.path}
            noIndex={new URL(c.req.url).hostname !== new URL(SITE_URL).hostname}
          >
            <Page />
          </Layout>,
        ),
    );
  });
app.get("/sitemap.xml", (c) => {
  const urls = pages
    .map(({ path }) => {
      const base = SITE_URL + path;
      const alternates =
        locales
          .map(
            (lang) =>
              `<xhtml:link rel="alternate" hreflang="${lang}" href="${base}?lang=${lang}"/>`,
          )
          .join("") + `<xhtml:link rel="alternate" hreflang="x-default" href="${base}"/>`;
      return locales
        .map((lang) => `<url><loc>${base}?lang=${lang}</loc>${alternates}</url>`)
        .join("");
    })
    .join("");
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    200,
    { "Content-Type": "application/xml; charset=utf-8" },
  );
});
app.notFound((c) => {
  const locale = requestLocale(new URL(c.req.url), c.req.header("Accept-Language"));
  const { notFound, back } = translations[locale].common;
  c.header("Vary", "Accept-Language");
  return c.html(
    "<!doctype html>" +
      renderToStaticMarkup(
        <Layout
          locale={locale}
          title={`404 — ${notFound} — MochiLog`}
          description={notFound}
          path={c.req.path}
          noIndex
        >
          <p className="eyebrow">404</p>
          <h1>{notFound}</h1>
          <a className="button primary" href={`/?lang=${locale}`}>
            {back}
          </a>
        </Layout>,
      ),
    404,
  );
});
export default app;
