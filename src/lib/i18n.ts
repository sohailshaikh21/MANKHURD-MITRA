import en from "../../messages/en.json";
import hi from "../../messages/hi.json";

export type Lang = "en" | "hi";

export const LANG_COOKIE = "mm_lang";
export const DEFAULT_LANG: Lang = "en";

const dict: Record<Lang, Record<string, string>> = {
  en: en as Record<string, string>,
  hi: hi as Record<string, string>,
};

export function isLang(value: string | undefined | null): value is Lang {
  return value === "en" || value === "hi";
}

export function t(
  lang: Lang,
  key: string,
  vars: Record<string, string | number> = {}
): string {
  const s = dict[lang]?.[key] ?? dict.en?.[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? ""));
}
