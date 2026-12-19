import { guideContent } from "../guideContent";
import { useLocaleContext } from "../i18n";
import { copy, APP_STORE } from "../content";

export function GuidePage() {
  const { locale } = useLocaleContext();
  const t = copy[locale];
  const guide = guideContent[locale];
  return (
    <article>
      <p className="eyebrow">{t.howKicker}</p>
      <h1>{guide.title}</h1>
      <p className="guide-lead">{t.howIntro}</p>
      <ol className="steps">
        {t.steps.map((step, i) => (
          <li key={step.title}>
            <span className="step-index">0{i + 1}</span>
            <h2>{step.title}</h2>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
      <aside className="guide-callout">
        <strong>{guide.callout}</strong>
        <p>{guide.help}</p>
      </aside>
      {guide.topics.map(({ title, paragraphs }) => (
        <section key={title}>
          <h2>{title}</h2>
          {paragraphs.map((text, index) => (
            <p key={index}>{text}</p>
          ))}
        </section>
      ))}
      {guide.sections.map(([title, text]) => (
        <section className="guide-article" key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <p>
        <a href="https://support.apple.com/101575">{guide.apple} ↗</a>
      </p>
      <a className="button primary" href={APP_STORE}>
        {t.download}
      </a>
    </article>
  );
}
