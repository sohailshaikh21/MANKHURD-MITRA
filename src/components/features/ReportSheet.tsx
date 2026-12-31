"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";

const REASONS = [
  ["unfair", "reviews.reasonUnfair"],
  ["fake", "reviews.reasonFake"],
  ["abusive", "reviews.reasonAbusive"],
  ["other", "reviews.reasonOther"],
] as const;

export default function ReportSheet({
  open,
  onClose,
  onSubmit,
}: {
  open: boolean;
  onClose: () => void;
  onSubmit: (reason: string, note: string) => void;
}) {
  const t = useT();
  const [reason, setReason] = useState("unfair");
  const [note, setNote] = useState("");

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/50"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={t("review.report")}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 rounded-t-sheet bg-card p-5 shadow-2xl md:inset-auto md:left-1/2 md:top-1/2 md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-card"
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-border md:hidden" />
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold text-navy">{t("review.report")}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="rounded-full p-2 text-helper hover:bg-chip"
          >
            <X size={20} />
          </button>
        </div>

        <div className="space-y-1">
          {REASONS.map(([v, k]) => (
            <label
              key={v}
              className="flex min-h-10 cursor-pointer items-center gap-3 text-[15px] text-main"
            >
              <input
                type="radio"
                name="report-reason"
                checked={reason === v}
                onChange={() => setReason(v)}
                className="h-4 w-4 accent-blue"
              />
              <span>{t(k)}</span>
            </label>
          ))}
        </div>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          maxLength={300}
          placeholder={t("review.reportNote")}
          className="mt-4 min-h-24 w-full rounded-input border-[1.5px] border-border bg-card p-3 text-sm text-main outline-none focus:border-blue"
        />

        <div className="mt-4 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-touch rounded-full px-4 text-sm font-semibold text-navy hover:bg-chip"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={() => onSubmit(reason, note)}
            className="min-h-touch rounded-full bg-orange px-6 text-sm font-bold text-navy hover:brightness-95"
          >
            {t("common.submit")}
          </button>
        </div>
      </section>
    </div>
  );
}
