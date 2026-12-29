import type { ReactNode } from "react";
import { Inbox } from "lucide-react";

export default function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-card border border-border bg-card px-6 py-12 text-center shadow-soft">
      <Inbox size={36} className="mb-3 text-helper" />
      <h2 className="text-lg font-semibold text-navy">{title}</h2>
      <p className="mt-2 max-w-sm text-sm text-helper">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
