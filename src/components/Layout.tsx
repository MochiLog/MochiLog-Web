import type { ReactNode } from "react";
import { LocaleContext, locales, languageNames, translations, type Locale } from "../i18n";
import { APP_STORE, SITE_URL } from "../content";

export function Layout({
  children,
  title,
  locale = "ja",
  description,
  path = "/",
  noIndex = false,
}: {
  children: ReactNode;
  title: string;
  locale?: Locale;
  description?: string;
  path?: string;
  noIndex?: boolean;
}) {
  const t = translations[locale].copy;
  const common = translations[locale].common;
  const canonical = `${SITE_URL}${path}?lang=${locale}`;
  const nav = (
    <>
      <a href={`/?lang=${locale}#features`}>{t.nav[0]}</a>
      <a href={`/guide?lang=${locale}`} aria-current={path === "/guide" ? "page" : undefined}>
        {t.nav[1]}
      </a>
      <a href={`/support?lang=${locale}`} aria-current={path === "/support" ? "page" : undefined}>
        {t.nav[2]}
      </a>
    </>
  );
  const current = languageNames[locale].name;
  return (
    <LocaleContext.Provider value={{ locale, t: translations[locale] }}>
      <html lang={locale}>
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={description ?? t.description} />
          <meta name="theme-color" content="#f6f8f3" />
          <meta name="robots" content={noIndex ? "noindex, follow" : "index, follow"} />
          <link rel="canonical" href={canonical} />
          {locales.map((lang) => (
            <link
              key={lang}
              rel="alternate"
              hrefLang={lang}
              href={`${SITE_URL}${path}?lang=${lang}`}
            />
          ))}
          <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${path}`} />
          <link rel="icon" type="image/png" href="/app-icon.png" />
          <link rel="apple-touch-icon" href="/app-icon.png" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description ?? t.description} />
          <meta property="og:url" content={canonical} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content="MochiLog" />
          <meta property="og:locale" content={languageNames[locale].og} />
          <meta property="og:image" content={`${SITE_URL}/ogp.jpeg`} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:image" content={`${SITE_URL}/ogp.jpeg`} />
          <link rel="stylesheet" href="/styles.css" />
          {path === "/" && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "SoftwareApplication",
                  name: "MochiLog",
                  operatingSystem: "iOS 16+, iPadOS 16+, watchOS 9+",
                  applicationCategory: "UtilitiesApplication",
                  url: SITE_URL,
                  downloadUrl: APP_STORE,
                  description: t.description,
                }).replace(/</g, "\\u003c"),
              }}
            />
          )}
        </head>
        <body>
          <a className="skip-link" href="#main-content">
            {t.skip}
          </a>
          <header className="site-header">
            <div className="wrap header-inner">
              <a className="brand" href={`/?lang=${locale}`}>
                <img src="/app-icon.png" alt="" width="34" height="34" />
                <span>
                  MochiLog<span className="brand-dot">.</span>
                </span>
              </a>
              <nav className="desktop-nav" aria-label={common.mainNav}>
                {nav}
              </nav>
              <details className="lang-menu" name="header">
                <summary aria-label={`${common.language} · ${current}`}>{current}</summary>
                <nav aria-label={common.language}>
                  {locales.map((lang) => (
                    <a
                      key={lang}
                      href={`?lang=${lang}`}
                      lang={lang}
                      hrefLang={lang}
                      aria-label={languageNames[lang].name}
                      aria-current={locale === lang ? "page" : undefined}
                    >
                      {languageNames[lang].name}
                    </a>
                  ))}
                </nav>
              </details>
              <details className="mobile-menu" name="header">
                <summary aria-label={t.menu}>
                  <span aria-hidden="true">☰</span>
                </summary>
                <nav aria-label={common.mobileNav}>{nav}</nav>
              </details>
            </div>
          </header>
          <main
            id="main-content"
            className={path === "/" ? "" : "document-main wrap"}
            tabIndex={-1}
          >
            {children}
          </main>
          <footer className="site-footer wrap">
            <div>
              <a className="brand" href={`/?lang=${locale}`}>
                MochiLog<span className="brand-dot">.</span>
              </a>
              <p>© {new Date().getFullYear()} MochiLog</p>
            </div>
            <nav aria-label={common.footer}>
              <a href={`/privacy?lang=${locale}`}>{common.privacy}</a>
              <a href={`/terms?lang=${locale}`}>{common.terms}</a>
              <a href={`/support?lang=${locale}`}>{common.support}</a>
              <a href="https://github.com/MochiLog/MochiLog">GitHub ↗</a>
            </nav>
          </footer>
        </body>
      </html>
    </LocaleContext.Provider>
  );
}
