import type { ButtonHTMLAttributes } from "react";
import { Check } from "lucide-react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  selected?: boolean;
};

export default function Chip({
  selected = false,
  children,
  className = "",
  ...props
}: Props) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      {...props}
      className={`inline-flex min-h-9 items-center gap-1 rounded-full px-4 text-sm font-medium transition ${
        selected ? "bg-navy text-white" : "bg-chip text-navy hover:bg-border/60"
      } ${className}`}
    >
      {selected && <Check size={14} />}
      {children}
    </button>
  );
}
