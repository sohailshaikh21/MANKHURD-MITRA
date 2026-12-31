"use client";

import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";

export type SortMode = "best" | "rating" | "experience";

const LABELS: Record<SortMode, string> = {
  best: "sort.best",
  rating: "sort.rating",
  experience: "sort.experience",
};

export default function SortMenu({
  value,
  onChange,
}: {
  value: SortMode;
  onChange: (v: SortMode) => void;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="inline-flex min-h-10 items-center gap-1 rounded-full border border-border bg-card px-3.5 text-[13px] font-semibold text-navy shadow-soft transition hover:border-blue"
      >
        <span>
          {t("sort.by")}: {t(LABELS[value])}
        </span>
        <ChevronDown size={15} />
      </button>
      {open && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            className="fixed inset-0 z-30 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 z-40 mt-1.5 w-44 rounded-card border border-border bg-card p-1.5 shadow-soft">
            {(["best", "rating", "experience"] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  onChange(v);
                  setOpen(false);
                }}
                className="flex min-h-10 w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-main hover:bg-chip"
              >
                <span>{t(LABELS[v])}</span>
                {value === v && <Check size={15} className="text-blue" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
