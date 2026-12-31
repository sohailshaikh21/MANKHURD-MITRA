"use client";

import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";

export default function LoginGate({
  open,
  onClose,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  onSend: (phone: string) => void;
}) {
  const t = useT();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState(false);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^[6-9]\d{9}$/.test(phone)) {
      onSend(phone);
    } else {
      setError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[70] bg-navy/55 backdrop-blur-[1px]"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={t("gate.title")}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 rounded-t-sheet bg-card p-6 shadow-2xl md:inset-auto md:left-1/2 md:top-1/2 md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-card"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border md:hidden" />

        {/* Blue shield icon matching C-05.png */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-chip text-navy">
          <ShieldCheck size={34} className="fill-navy text-white" />
        </div>

        <h2 className="mt-3 text-center text-xl font-bold leading-snug text-navy">
          {t("gate.title")}
        </h2>

        <form onSubmit={submit} className="mt-5 space-y-4" noValidate>
          <div
            className={`flex min-h-12 overflow-hidden rounded-input border-[1.5px] bg-card ${
              error
                ? "border-red focus-within:ring-2 focus-within:ring-red/30"
                : "border-navy/70 focus-within:border-blue focus-within:ring-2 focus-within:ring-blue/25"
            }`}
          >
            <span className="flex shrink-0 items-center border-r border-border bg-chip px-3.5 text-base font-bold text-navy">
              +91
            </span>
            <input
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              maxLength={10}
              placeholder={t("gate.phone")}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
                if (error) setError(false);
              }}
              className="min-w-0 flex-1 bg-transparent px-3.5 text-base text-main outline-none placeholder:text-helper"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red">
              {t("err.phone")}
            </p>
          )}

          <button
            type="submit"
            className="min-h-touch w-full rounded-full bg-orange text-base font-bold text-navy shadow-soft transition hover:brightness-95"
          >
            {t("login.send")}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="block w-full py-2 text-center text-sm font-semibold text-blue underline underline-offset-2"
          >
            {t("common.close")}
          </button>
        </form>
      </section>
    </div>
  );
}
