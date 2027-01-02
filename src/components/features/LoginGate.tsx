"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";
import { sendOtp } from "@/lib/otp-actions";

export default function LoginGate({
  open,
  onClose,
  workerId,
  channel,
}: {
  open: boolean;
  onClose: () => void;
  workerId: string;
  channel: "call" | "whatsapp";
}) {
  const t = useT();
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setError(t("err.phone"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await sendOtp(phone);
      if (!res.ok) {
        setError(t(res.error));
        setBusy(false);
        return;
      }
      try {
        sessionStorage.setItem("mm_phone", phone);
        sessionStorage.setItem(
          "mm_pending_contact",
          JSON.stringify({ workerId, channel })
        );
      } catch {}
      router.push("/login/otp");
    } catch {
      setError(t("err.generic"));
      setBusy(false);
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
                if (error) setError(null);
              }}
              className="min-w-0 flex-1 bg-transparent px-3.5 text-base text-main outline-none placeholder:text-helper"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-red">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="min-h-touch w-full rounded-full bg-orange text-base font-bold text-navy shadow-soft transition hover:brightness-95 disabled:opacity-45"
          >
            {busy ? t("common.loading") : t("login.send")}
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