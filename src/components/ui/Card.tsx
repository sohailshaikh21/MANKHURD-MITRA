import type { HTMLAttributes, ReactNode } from "react";

export default function Card({
  children,
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div
      {...props}
      className={`rounded-card border-[1.5px] border-border bg-card shadow-soft ${className}`}
    >
      {children}
    </div>
  );
}
