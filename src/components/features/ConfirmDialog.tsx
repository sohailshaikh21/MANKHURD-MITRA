"use client";

import { useT } from "@/components/layout/LanguageProvider";

export default function ConfirmDialog({
  open,
  title,
  description,
  onCancel,
  onConfirm,
  danger = false,
}: {
  open: boolean;
  title: string;
  description: string;
  onCancel: () => void;
  onConfirm: () => void;
  danger?: boolean;
}) {
  const t = useT();
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] grid place-items-center bg-navy/50 p-4"
      onClick={onCancel}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-card border border-border bg-card p-6 shadow-soft"
      >
        <h2 className="text-xl font-bold text-navy">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-main">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-full border-[1.5px] border-border px-5 text-sm font-semibold text-navy hover:bg-chip"
          >
            {t("common.cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`min-h-11 rounded-full px-6 text-sm font-semibold text-white transition hover:brightness-95 ${
              danger ? "bg-red" : "bg-navy"
            }`}
          >
            {t("common.confirm")}
          </button>
        </div>
      </section>
    </div>
  );
}
