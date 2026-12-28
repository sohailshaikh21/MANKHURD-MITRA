"use client";

import { useLanguage } from "@/components/layout/LanguageProvider";

export function LangTestClient({ keys }: { keys: string[] }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="bg-white border border-border rounded-xl shadow-soft p-6 space-y-4">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <h2 className="font-poppins font-semibold text-navy">
          Client-rendered strings (instant toggle)
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setLang("en")}
            className={`min-h-[48px] px-4 rounded-full font-poppins font-semibold border border-border ${
              lang === "en" ? "bg-navy text-white" : "bg-white text-navy"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang("hi")}
            className={`min-h-[48px] px-4 rounded-full font-poppins font-semibold border border-border ${
              lang === "hi" ? "bg-navy text-white" : "bg-white text-navy"
            }`}
          >
            हिंदी
          </button>
        </div>
      </div>

      <ul className="list-disc pl-5 font-poppins text-text-main space-y-1">
        {keys.map((k) => (
          <li key={k}>
            <code className="text-xs text-helper mr-2">{k}:</code>
            {t(k)}
          </li>
        ))}
      </ul>

      <p className="font-poppins text-sm text-helper">
        Current lang: <strong>{lang}</strong>
      </p>
    </div>
  );
}
