import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "green" | "whatsapp" | "danger";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
  fullWidth?: boolean;
};

const STYLES: Record<Variant, string> = {
  primary:
    "bg-orange text-navy shadow-[0_6px_18px_rgba(255,163,26,0.32)] hover:brightness-95 active:scale-[0.99]",
  outline:
    "border-[1.5px] border-blue bg-white text-blue hover:bg-chip/40",
  green: "bg-green text-white hover:brightness-95",
  whatsapp: "bg-[#25D366] text-white hover:brightness-95",
  danger: "bg-red text-white hover:brightness-95",
};

export default function Button({
  variant = "primary",
  fullWidth = false,
  className = "",
  type = "button",
  children,
  ...props
}: Props) {
  return (
    <button
      type={type}
      {...props}
      className={`inline-flex min-h-touch items-center justify-center gap-2 rounded-full px-6 text-base font-semibold transition disabled:cursor-not-allowed disabled:opacity-45 md:min-h-11 ${STYLES[variant]} ${fullWidth ? "w-full" : "min-w-[160px]"} ${className}`}
    >
      {children}
    </button>
  );
}
