"use client";

import { AlertTriangle } from "lucide-react";
import Button from "@/components/ui/Button";
import { useT } from "@/components/layout/LanguageProvider";

export default function ErrorState({
  title,
  onRetry,
}: {
  title: string;
  onRetry: () => void;
}) {
  const t = useT();
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-red/30 bg-card px-6 py-12 text-center shadow-soft">
      <AlertTriangle size={36} className="mb-3 text-red" />
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <Button className="mt-5" onClick={onRetry}>
        {t("common.retry")}
      </Button>
    </div>
  );
}
