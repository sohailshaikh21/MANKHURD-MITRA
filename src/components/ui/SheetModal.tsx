"use client";

import type { ReactNode } from "react";
import { X } from "lucide-react";

export default function SheetModal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy/55 p-0 md:items-center md:p-5"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title ?? "Dialog"}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] rounded-t-sheet bg-card p-6 shadow-2xl md:rounded-card"
      >
        <div className="mb-4 flex items-center justify-between">
          {title && (
            <h2 className="text-lg font-semibold text-navy">{title}</h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto rounded-full p-2 text-helper hover:bg-chip"
          >
            <X size={20} />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
