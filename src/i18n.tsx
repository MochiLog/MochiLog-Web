import React from "react";
import ja from "./locales/ja";
import en from "./locales/en";
import zhHans from "./locales/zh-Hans";
import zhHant from "./locales/zh-Hant";
import ko from "./locales/ko";
import es from "./locales/es";
import fr from "./locales/fr";
import de from "./locales/de";
import ptBR from "./locales/pt-BR";
import vi from "./locales/vi";
import th from "./locales/th";
import tr from "./locales/tr";

export const languageNames = {
  ja: { name: "日本語", og: "ja_JP" },
  en: { name: "English", og: "en_US" },
  "zh-Hans": { name: "简体中文", og: "zh_CN" },
  "zh-Hant": { name: "繁體中文", og: "zh_TW" },
  ko: { name: "한국어", og: "ko_KR" },
  es: { name: "Español", og: "es_ES" },
  fr: { name: "Français", og: "fr_FR" },
  de: { name: "Deutsch", og: "de_DE" },
  "pt-BR": { name: "Português (Brasil)", og: "pt_BR" },
  vi: { name: "Tiếng Việt", og: "vi_VN" },
  th: { name: "ไทย", og: "th_TH" },
  tr: { name: "Türkçe", og: "tr_TR" },
};
export type Locale = keyof typeof languageNames;
export const locales = Object.keys(languageNames) as Locale[];

type Translation = typeof ja;
export const translations: Record<Locale, Translation> = {
  ja,
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  ko,
  es,
  fr,
  de,
  "pt-BR": ptBR,
  vi,
  th,
  tr,
};

export const LocaleContext = React.createContext<{
  locale: Locale;
  t: Translation;
}>({ locale: "ja", t: translations.ja });

export function useLocaleContext() {
  return React.useContext(LocaleContext);
}
