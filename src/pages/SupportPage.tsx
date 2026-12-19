import { useLocaleContext } from "../i18n";
import { CONTACT_EMAIL } from "../content";

export function SupportPage() {
  const { locale, t } = useLocaleContext();
  const text = t.support;
  return (
    <article>
      <p className="eyebrow">{t.common.support}</p>
      <h1>{text.title}</h1>
      <p className="guide-lead">{text.intro}</p>
      <div className="support-options">
        <article>
          <h2>{text.guide}</h2>
          <p>{text.description}</p>
          <a href={`/guide?lang=${locale}`}>{text.read} →</a>
        </article>
        <article>
          <h2>{text.contact}</h2>
          <p>{CONTACT_EMAIL}</p>
          <a
            href={`mailto:${CONTACT_EMAIL}?subject=MochiLog%20${encodeURIComponent(t.common.support)}`}
          >
            {text.compose} ↗
          </a>
        </article>
      </div>
      <h2>{text.report}</h2>
      <ul>
        {text.items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      <p className="contact-note">{text.note}</p>
    </article>
  );
}
