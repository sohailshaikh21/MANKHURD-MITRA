"use client";

import Link from "next/link";
import { MapPin, Search } from "lucide-react";
import { BrandLogo } from "@/components/layout/AuthShell";
import { useLanguage, useT } from "@/components/layout/LanguageProvider";

export default function Navbar() {
  const { lang, setLang } = useLanguage();
  const t = useT();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[70px] max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        <BrandLogo compact />
        <label className="hidden h-11 flex-1 items-center gap-3 rounded-input border border-border bg-[#F7FAFF] px-4 text-helper md:flex">
          <Search size={19} />
          <input
            aria-label={t("common.search")}
            placeholder={t("common.search")}
            className="w-full bg-transparent text-sm text-navy outline-none placeholder:text-helper"
          />
        </label>
        <button
          type="button"
          className="hidden min-h-11 items-center gap-2 rounded-input border border-border px-3 text-sm font-medium text-navy lg:flex"
        >
          <MapPin size={17} />
          {t("home.allMankhurd")}
        </button>
        <div className="flex items-center gap-3">
          <div className="flex items-center rounded-full bg-chip p-1">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                lang === "en" ? "bg-navy text-white" : "text-navy"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                lang === "hi" ? "bg-navy text-white" : "text-navy"
              }`}
            >
              HI
            </button>
          </div>
          <Link
            href="/login"
            className="hidden min-h-10 items-center rounded-full bg-orange px-5 text-sm font-semibold text-navy transition hover:brightness-95 md:inline-flex"
          >
            {t("common.login")}
          </Link>
        </div>
      </div>
    </header>
  );
}
