"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Info } from "lucide-react";
import AuthShell from "@/components/layout/AuthShell";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/components/layout/LanguageProvider";
import { t as translate, type Lang } from "@/lib/i18n";

export default function LanguagePage() {
  const router = useRouter();
  const { setLang } = useLanguage();
  // Blueprint: default selected MUST be Hindi regardless of current cookie
  const [selected, setSelected] = useState<Lang>("hi");

  const handleContinue = () => {
    setLang(selected);
    router.push("/role");
  };

  return (
    <AuthShell>
      <div className="space-y-6">
        {/* Only bilingual screen: Hindi title above + (Select Language) below */}
        <div className="text-center">
          <h1 className="font-devanagari text-[32px] font-bold leading-tight text-navy">
            {translate("hi", "lang.title")}
          </h1>
          <p className="mt-1.5 font-poppins text-[20px] font-semibold text-navy">
            ({translate("en", "lang.title")})
          </p>
        </div>

        {/* Two large language option pills */}
        <div className="space-y-3.5 pt-1">
          {(["hi", "en"] as const).map((code) => {
            const active = selected === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => setSelected(code)}
                aria-pressed={active}
                className={`relative flex min-h-[60px] w-full items-center justify-center rounded-[18px] px-6 text-[22px] font-bold transition ${
                  code === "hi" ? "font-devanagari" : "font-poppins"
                } ${
                  active
                    ? "border-[2.5px] border-yellow bg-navy text-white shadow-[0_6px_18px_rgba(10,42,107,0.24)] ring-1 ring-orange/40"
                    : "border-[1.5px] border-navy/65 bg-white text-navy shadow-[0_2px_10px_rgba(10,42,107,0.06)] hover:border-blue"
                }`}
              >
                <span>
                  {translate(code, code === "hi" ? "lang.hindi" : "lang.english")}
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-4 flex h-7 w-7 items-center justify-center rounded-full bg-white text-navy"
                  >
                    <Check size={17} strokeWidth={3} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Info circle icon + helper note */}
        <div className="flex items-center justify-center gap-2 text-center text-[15px] text-navy/90">
          <span
            aria-hidden="true"
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-chip text-navy"
          >
            <Info size={13} strokeWidth={2.6} />
          </span>
          <span
            className={selected === "hi" ? "font-devanagari" : "font-poppins"}
          >
            {translate(selected, "lang.note")}
          </span>
        </div>

        {/* Full-width orange Continue button (navy text) */}
        <div className="pt-1">
          <Button
            fullWidth
            onClick={handleContinue}
            className={`h-[56px] text-[19px] font-bold ${
              selected === "hi" ? "font-devanagari" : "font-poppins"
            }`}
          >
            {translate(selected, "common.continue")}
          </Button>
        </div>
      </div>
    </AuthShell>
  );
}
