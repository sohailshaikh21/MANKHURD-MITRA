"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Clock } from "lucide-react";
import AuthShell from "@/components/layout/AuthShell";
import Button from "@/components/ui/Button";
import { useT } from "@/components/layout/LanguageProvider";
import { sendOtp, verifyOtp } from "@/lib/otp-actions";

function subscribeStorage() {
  return () => {};
}

function getStoredPhone(): string | null {
  try {
    return sessionStorage.getItem("mm_phone");
  } catch {
    return null;
  }
}

export default function OtpPage() {
  const router = useRouter();
  const t = useT();
  const phone = useSyncExternalStore(
    subscribeStorage,
    getStoredPhone,
    () => undefined
  );
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [seconds, setSeconds] = useState(58);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [shake, setShake] = useState(false);
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (phone === undefined) return;
    if (!phone || !/^[6-9][0-9]{9}$/.test(phone)) {
      router.replace("/login");
    }
  }, [phone, router]);

  useEffect(() => {
    if (seconds <= 0) return;
    const id = window.setInterval(() => {
      setSeconds((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [seconds]);

  const triggerShake = () => {
    setShake(false);
    window.requestAnimationFrame(() => {
      setShake(true);
      window.setTimeout(() => setShake(false), 450);
    });
  };

  const setDigit = (i: number, v: string) => {
    const clean = v.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[i] = clean;
    setDigits(next);
    if (error) setError("");
    if (clean && i < 5) refs.current[i + 1]?.focus();
  };

  const handlePaste = (raw: string) => {
    const arr = raw.replace(/\D/g, "").slice(0, 6).split("");
    if (!arr.length) return;
    setDigits(Array.from({ length: 6 }, (_, i) => arr[i] ?? ""));
    if (error) setError("");
    refs.current[Math.min(arr.length, 5)]?.focus();
  };

  const handleResend = async () => {
    if (!phone || seconds > 0 || resending) return;
    setResending(true);
    setError("");
    try {
      const res = await sendOtp(phone);
      if (!res.ok) {
        setError(t(res.error));
        return;
      }
      setSeconds(30);
      setDigits(["", "", "", "", "", ""]);
      refs.current[0]?.focus();
    } catch {
      setError(t("err.generic"));
    } finally {
      setResending(false);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || submitting) return;
    const otp = digits.join("");
    if (otp.length !== 6) {
      setError(t("err.otpWrong"));
      triggerShake();
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const res = await verifyOtp(phone, otp);
      if (!res.ok) {
        setError(t(res.error));
        if (res.error === "err.otpWrong") {
          triggerShake();
        }
        setSubmitting(false);
        return;
      }

      if (res.role === "worker") {
        if (!res.status || res.status === "draft") {
          router.push("/worker/signup/1");
        } else {
          router.push("/worker/status");
        }
      } else {
        router.push("/");
      }
    } catch {
      setError(t("err.generic"));
      setSubmitting(false);
    }
  };

  // messages/en.json & hi.json already contain "+91 {phone}" so pass without "+91 "
  const maskedPhone = phone ? `${phone.slice(0, 5)} XXXXX` : "XXXXX XXXXX";
  const timeText = `00:${String(seconds).padStart(2, "0")}`;

  return (
    <AuthShell>
      <form onSubmit={handleVerify} noValidate className="space-y-5">
        <h1 className="text-center text-[28px] font-bold tracking-[-0.01em] text-navy md:text-[32px]">
          {t("otp.title")}
        </h1>

        <p className="rounded-full bg-chip px-4 py-2.5 text-center text-[16px] font-semibold text-navy">
          {t("otp.sent", { phone: maskedPhone })}
        </p>

        {/* 6 evenly spaced OTP boxes filling width with navy 1.5px border + shake on wrong OTP */}
        <div
          className={`grid grid-cols-6 gap-2 sm:gap-2.5 ${shake ? "mm-otp-shake" : ""}`}
        >
          {digits.map((d, i) => (
            <input
              key={i}
              ref={(el) => {
                refs.current[i] = el;
              }}
              value={d}
              onChange={(e) => setDigit(i, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Backspace" && !d && i > 0) {
                  refs.current[i - 1]?.focus();
                }
              }}
              onPaste={
                i === 0
                  ? (e) => {
                      e.preventDefault();
                      handlePaste(e.clipboardData.getData("text"));
                    }
                  : undefined
              }
              aria-label={`OTP digit ${i + 1}`}
              inputMode="numeric"
              autoComplete={i === 0 ? "one-time-code" : "off"}
              maxLength={1}
              className={`h-[52px] min-w-0 rounded-[12px] border-[1.5px] bg-white text-center font-poppins text-[22px] font-bold text-navy shadow-[0_2px_8px_rgba(10,42,107,0.05)] outline-none transition sm:h-[56px] ${
                error
                  ? "border-red focus:ring-2 focus:ring-red/30"
                  : "border-navy focus:border-blue focus:ring-2 focus:ring-blue/25"
              }`}
            />
          ))}
        </div>

        {error && (
          <p role="alert" className="text-center text-[14px] font-medium text-red">
            {error}
          </p>
        )}

        {/* Timer row with dark navy clock icon */}
        <div className="flex items-center justify-center gap-2 text-[15px] font-medium text-navy">
          <Clock
            size={20}
            className="shrink-0 fill-navy text-white"
            aria-hidden="true"
          />
          <span>{t("otp.expires", { time: timeText })}</span>
        </div>

        {/* Resend OTP underlined blue link (disabled/grey until timer reaches 00:00) */}
        <button
          type="button"
          disabled={seconds > 0 || resending}
          onClick={handleResend}
          className="block w-full text-center text-[16px] font-semibold text-blue underline underline-offset-2 transition disabled:cursor-not-allowed disabled:text-helper disabled:no-underline"
        >
          {t("otp.resend")}
        </button>

        {/* Full-width orange Verify CTA (navy text) */}
        <Button
          type="submit"
          fullWidth
          disabled={submitting || !phone}
          className="h-[52px] text-[18px] font-bold md:h-[54px]"
        >
          {submitting ? t("common.loading") : t("otp.verify")}
        </Button>

        {/* Change number underlined blue link */}
        <Link
          href="/login"
          className="block text-center text-[16px] font-medium text-blue underline underline-offset-2"
        >
          {t("otp.change")}
        </Link>
      </form>

      <style jsx>{`
        @keyframes mmOtpShake {
          0%,
          100% {
            transform: translateX(0);
          }
          20%,
          60% {
            transform: translateX(-6px);
          }
          40%,
          80% {
            transform: translateX(6px);
          }
        }
        .mm-otp-shake {
          animation: mmOtpShake 0.4s ease-in-out;
        }
      `}</style>
    </AuthShell>
  );
}
