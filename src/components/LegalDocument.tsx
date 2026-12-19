import { useLocaleContext } from "../i18n";

export function LegalDocument({ kind }: { kind: "privacy" | "terms" }) {
  const { locale, t } = useLocaleContext();
  const { title, intro, sections, date } = t[kind];

  return (
    <article className="policy-page card">
      <h1>{title}</h1>
      <p className="intro-text">{intro}</p>
      {sections.map((section, index) => (
        <section className="policy-section" key={section.title}>
          <h2>
            {index + 1}. {section.title}
          </h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </section>
      ))}
      <footer className="policy-footer">
        <p>{date}</p>
        <a href={`/?lang=${locale}`}>{t.common.homeLink}</a>
      </footer>
    </article>
  );
}
