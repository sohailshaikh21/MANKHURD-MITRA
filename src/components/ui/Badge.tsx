import type { ReactNode } from "react";

type Kind =
  | "approved"
  | "pending"
  | "rejected"
  | "blocked"
  | "under-review"
  | "verified";

const STYLES: Record<Kind, string> = {
  approved: "bg-green-light text-green",
  pending: "bg-amber-light text-[#8A5A00]",
  rejected: "border border-red text-red",
  blocked: "bg-red-dark text-white",
  "under-review": "bg-amber-light text-[#8A5A00]",
  verified: "bg-green-light text-green",
};

export default function Badge({
  kind = "verified",
  children,
}: {
  kind?: Kind;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${STYLES[kind]}`}
    >
      {children}
    </span>
  );
}
