import { useLocaleContext, type Locale } from "../i18n";

const support = {
  ja: {
    label: "SUPPORT",
    title: "困ったときは、ここから。",
    intro: "ログの取り込みや表示で困ったとき、改善のアイデアがあるときは、お気軽にご連絡ください。",
    guide: "まずは使い方を確認",
    description: "解析ログの探し方と、表示される数値の読み方をまとめています。",
    read: "ガイドを見る",
    contact: "メールで問い合わせる",
    compose: "メールを作成",
    report: "不具合の報告に添えてほしいこと",
    items: [
      "機種名とOSバージョン",
      "MochiLogのバージョン",
      "問題が起きるまでの操作と、表示されたエラー",
      "必要に応じて、個人情報を隠した画面の画像",
    ],
    note: "最初からログ全体を添付する必要はありません。まずは症状を教えてください。",
  },
  en: {
    label: "SUPPORT",
    title: "A little help, when you need it.",
    intro: "Need help importing a log, understanding a result, or sharing an idea? Get in touch.",
    guide: "Start with the guide",
    description: "Find an analytics log and learn how to read the values MochiLog displays.",
    read: "Read the guide",
    contact: "Contact by email",
    compose: "Compose an email",
    report: "What to include in a bug report",
    items: [
      "Device model and OS version",
      "MochiLog version",
      "Steps to reproduce the issue and any error message",
      "A screenshot with personal information hidden, if useful",
    ],
    note: "You do not need to attach an entire log initially. Start by describing the problem.",
  },
  "zh-Hans": {
    label: "支持",
    title: "需要帮助吗？",
    intro: "如果你在导入日志或查看结果时遇到问题，或有改进建议，欢迎联系我们。",
    guide: "先看看使用指南",
    description: "了解如何查找分析日志，以及如何解读 MochiLog 显示的数值。",
    read: "阅读指南",
    contact: "通过电子邮件联系",
    compose: "撰写邮件",
    report: "反馈问题时，请提供以下信息",
    items: [
      "设备型号和系统版本",
      "MochiLog 版本",
      "问题出现前的操作步骤和错误提示",
      "如有必要，请附上已遮挡个人信息的截图",
    ],
    note: "第一次联系时，请先描述问题，无需附上完整日志。",
  },
  "zh-Hant": {
    label: "支援",
    title: "需要協助嗎？",
    intro: "如果你在匯入日誌或查看結果時遇到問題，或有改善建議，歡迎聯絡我們。",
    guide: "先看看使用指南",
    description: "瞭解如何尋找分析日誌，以及如何解讀 MochiLog 顯示的數值。",
    read: "閱讀指南",
    contact: "透過電子郵件聯絡",
    compose: "撰寫郵件",
    report: "回報問題時，請提供以下資訊",
    items: [
      "裝置型號與系統版本",
      "MochiLog 版本",
      "問題發生前的操作步驟與錯誤訊息",
      "如有需要，請附上已遮住個人資訊的螢幕截圖",
    ],
    note: "第一次聯絡時，請先描述問題，無須附上完整日誌。",
  },
} satisfies Record<Locale, unknown>;

export function SupportPage() {
  const { locale, t } = useLocaleContext();
  const text = support[locale];
  return (
    <article>
      <p className="eyebrow">{text.label}</p>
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
          <p>{t.common.contactEmail}</p>
          <a href={`mailto:${t.common.contactEmail}?subject=MochiLog%20support`}>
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
