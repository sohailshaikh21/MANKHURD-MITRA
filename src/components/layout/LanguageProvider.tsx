"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useTransition,
} from "react";
import { useRouter } from "next/navigation";
import { isLang, LANG_COOKIE, t as translate, type Lang } from "@/lib/i18n";

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  initialLang,
  children,
}: {
  initialLang: Lang;
  children: React.ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);
  const router = useRouter();
  const [, startTransition] = useTransition();

  const applyLang = useCallback(
    (next: Lang) => {
      setLangState(next);
      if (typeof document !== "undefined") {
        document.documentElement.lang = next;
        document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; SameSite=Lax`;
        try {
          window.localStorage.setItem(LANG_COOKIE, next);
        } catch {}
      }
      startTransition(() => {
        router.refresh();
      });
    },
    [router]
  );

  useEffect(() => {
    if (typeof document === "undefined") return;

    const hasCookie = document.cookie
      .split("; ")
      .some((c) => c.startsWith(`${LANG_COOKIE}=`));

    if (!hasCookie) {
      try {
        const saved = window.localStorage.getItem(LANG_COOKIE);
        if (isLang(saved) && saved !== lang) {
          applyLang(saved);
          return;
        }
      } catch {}
    }

    document.documentElement.lang = lang;
  }, [lang, applyLang]);

  const value: LanguageContextValue = {
    lang,
    setLang: applyLang,
    t: (key, vars) => translate(lang, key, vars),
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}

export function useT() {
  return useLanguage().t;
}