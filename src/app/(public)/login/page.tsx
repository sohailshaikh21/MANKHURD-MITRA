"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthShell from "@/components/layout/AuthShell";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useT } from "@/components/layout/LanguageProvider";
import { sendOtp } from "@/lib/otp-actions";

const TERMS_TOKEN = "__TERMS__";
const PRIVACY_TOKEN = "__PRIVACY__";

export default function LoginPage() {
  const router = useRouter();
  const t = useT();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      setError(t("err.phone"));
      return;
    }

    setError("");
    setSending(true);
    try {
      const res = await sendOtp(phone);
      if (!res.ok) {
        setError(t(res.error));
        setSending(false);
        return;
      }
      sessionStorage.setItem("mm_phone", phone);
      router.push("/login/otp");
    } catch {
      setError(t("err.generic"));
      setSending(false);
    }
  };

  // Single clean sentence using login.terms placeholders (no legal.and key, no duplicate text)
  const termsTemplate = t("login.terms", {
    terms: TERMS_TOKEN,
    privacy: PRIVACY_TOKEN,
  });
  const termsParts = termsTemplate.split(
    new RegExp(`(${TERMS_TOKEN}|${PRIVACY_TOKEN})`)
  );

  return (
    <AuthShell>
      <form onSubmit={submit} noValidate className="space-y-6">
        <h1 className="text-center text-[26px] font-bold tracking-[-0.01em] text-navy md:text-[32px]">
          {t("login.title")}
        </h1>

        <Input
          aria-label={t("login.title")}
          prefix="+91"
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          maxLength={10}
          placeholder={t("login.placeholder")}
          containerClassName={error ? "" : "border-navy/80"}
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value.replace(/\D/g, "").slice(0, 10));
            if (error) setError("");
          }}
          error={error}
        />

        <Button
          type="submit"
          fullWidth
          disabled={sending}
          className="h-[52px] text-[18px] font-bold md:h-[54px]"
        >
          {sending ? t("common.loading") : t("login.send")}
        </Button>

        <p className="mx-auto max-w-[300px] text-center text-[13px] leading-relaxed text-navy/90 sm:text-[14px]">
          {termsParts.map((part, idx) => {
            if (part === TERMS_TOKEN) {
              return (
                <Link
                  key={`terms-${idx}`}
                  href="/terms"
                  className="whitespace-nowrap font-medium text-blue underline underline-offset-2"
                >
                  {t("legal.terms")}
                </Link>
              );
            }
            if (part === PRIVACY_TOKEN) {
              return (
                <Link
                  key={`privacy-${idx}`}
                  href="/privacy"
                  className="whitespace-nowrap font-medium text-blue underline underline-offset-2"
                >
                  {t("legal.privacy")}
                </Link>
              );
            }
            return <span key={`txt-${idx}`}>{part}</span>;
          })}
        </p>
      </form>
    </AuthShell>
  );
}
