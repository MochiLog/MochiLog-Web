import { Hono } from "hono";
import { renderToStaticMarkup } from "react-dom/server";
import type { ComponentType } from "react";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { GuidePage } from "./pages/GuidePage";
import { PrivacyPolicy } from "./pages/PrivacyPolicy";
import { TermsOfService } from "./pages/TermsOfService";
import { SupportPage } from "./pages/SupportPage";
import { SITE_URL } from "./content";
import { locales, translations, type Locale } from "./i18n";
import { mirrorCatalog } from "./catalog";

function normalizeLocale(tag: string): Locale | undefined {
  const [language, ...subtags] = tag.trim().toLowerCase().split("-");
  if (language === "yue") {
    return subtags.some((part) => ["hans", "cn", "sg"].includes(part)) ? "zh-Hans" : "zh-Hant";
  }
  if (["zh", "cmn", "wuu", "nan"].includes(language)) {
    return subtags.some((part) => ["hant", "tw", "hk", "mo"].includes(part))
      ? "zh-Hant"
      : "zh-Hans";
  }
  if (language === "pt") return "pt-BR";
  return locales.find((locale) => locale === language);
}

const relatedLanguages: [Locale, string[]][] = [
  ["es", ["ca", "gl", "eu", "ast", "an"]],
  ["de", ["gsw", "lb", "bar", "nds", "ksh"]],
  ["fr", ["oc", "br", "co", "wa", "ht"]],
  ["tr", ["az", "tk", "crh", "gag"]],
  ["th", ["lo"]],
  ["ja", ["ryu"]],
];

function fallbackLocale(tag: string): Locale | undefined {
  const [language] = tag.split("-", 1);
  return relatedLanguages.find(([, languages]) => languages.includes(language))?.[0];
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
        tag: tag.trim(),
        weight: q ? Number(q.trim().slice(2)) : 1,
        index,
      };
    })
    .filter(
      ({ tag, weight }) =>
        tag !== "" && tag !== "*" && Number.isFinite(weight) && weight > 0 && weight <= 1,
    )
    .sort((a, b) => b.weight - a.weight || a.index - b.index);

  // 優先度が低くても、直接対応する言語をすべて確認してから近縁言語を探す。
  for (const { tag } of preferred) {
    const locale = normalizeLocale(tag);
    if (locale) return locale;
  }
  for (const { tag } of preferred) {
    const locale = fallbackLocale(tag);
    if (locale) return locale;
  }
  return preferred.length > 0 ? "en" : "ja";
}

type Page = {
  path: string;
  component: ComponentType;
  metadata: (t: (typeof translations)[Locale]) => { title: string; description: string };
};
const pages: Page[] = [
  {
    path: "/",
    component: LandingPage,
    metadata: ({ copy }) => ({ title: `MochiLog — ${copy.title}`, description: copy.description }),
  },
  {
    path: "/guide",
    component: GuidePage,
    metadata: ({ meta }) => ({
      title: `${meta.guide} — MochiLog`,
      description: meta.guideDescription,
    }),
  },
  {
    path: "/privacy",
    component: PrivacyPolicy,
    metadata: ({ common, meta }) => ({
      title: `${common.privacy} — MochiLog`,
      description: meta.privacyDescription,
    }),
  },
  {
    path: "/terms",
    component: TermsOfService,
    metadata: ({ common, meta }) => ({
      title: `${common.terms} — MochiLog`,
      description: meta.termsDescription,
    }),
  },
  {
    path: "/support",
    component: SupportPage,
    metadata: ({ common, meta }) => ({
      title: `${common.support} — MochiLog`,
      description: meta.supportDescription,
    }),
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
            {...page.metadata(translations[locale])}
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
      const variants = [
        ...locales.map((lang) => ({ lang, href: `${base}?lang=${lang}` })),
        { lang: "x-default", href: base },
      ];
      const alternates = variants
        .map(({ lang, href }) => `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`)
        .join("");
      return variants.map(({ href }) => `<url><loc>${href}</loc>${alternates}</url>`).join("");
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
