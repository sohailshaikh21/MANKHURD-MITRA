"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";
import LocalityPicker from "./LocalityPicker";

export type Filters = {
  locality: string;
  available: boolean;
  rating4: boolean;
  exp5: boolean;
};

export default function FilterSheet({
  open,
  value,
  onClose,
  onApply,
}: {
  open: boolean;
  value: Filters;
  onClose: () => void;
  onApply: (v: Filters) => void;
}) {
  const t = useT();
  const [draft, setDraft] = useState<Filters>(value);

  useEffect(() => {
    if (open) {
      setDraft(value);
    }
  }, [open, value]);

  if (!open) return null;

  const toggle = (k: "available" | "rating4" | "exp5") =>
    setDraft((d) => ({ ...d, [k]: !d[k] }));

  return (
    <div
      className="fixed inset-0 z-50 bg-navy/50"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={t("filter.locality")}
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-0 bottom-0 rounded-t-sheet bg-card p-5 shadow-2xl md:inset-auto md:left-1/2 md:top-1/2 md:w-[440px] md:-translate-x-1/2 md:-translate-y-1/2 md:rounded-card"
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border md:hidden" />
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-navy">
            {t("filter.locality")}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("common.close")}
            className="rounded-full p-2 text-helper hover:bg-chip"
          >
            <X size={20} />
          </button>
        </div>

        <LocalityPicker
          value={draft.locality}
          onChange={(v) => setDraft((d) => ({ ...d, locality: v }))}
          fullWidth
        />

        <div className="mt-4 divide-y divide-border/70">
          {(
            [
              ["available", "filter.availableToday"],
              ["rating4", "filter.rating4"],
              ["exp5", "filter.exp5"],
            ] as const
          ).map(([k, label]) => (
            <label
              key={k}
              className="flex min-h-12 cursor-pointer items-center gap-3 text-[15px] font-medium text-main"
            >
              <input
                type="checkbox"
                checked={draft[k]}
                onChange={() => toggle(k)}
                className="h-5 w-5 accent-blue"
              />
              <span>{t(label)}</span>
            </label>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="min-h-touch flex-1 rounded-full bg-orange text-base font-bold text-navy transition hover:brightness-95"
          >
            {t("results.apply")}
          </button>
          <button
            type="button"
            onClick={() => {
              const clean: Filters = {
                locality: "all-mankhurd",
                available: false,
                rating4: false,
                exp5: false,
              };
              setDraft(clean);
              onApply(clean);
              onClose();
            }}
            className="min-h-touch rounded-full border-[1.5px] border-border px-5 text-sm font-semibold text-navy hover:bg-chip"
          >
            {t("results.clear")}
          </button>
        </div>
      </section>
    </div>
  );
}
