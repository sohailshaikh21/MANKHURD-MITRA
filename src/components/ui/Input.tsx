import type { InputHTMLAttributes, ReactNode } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  icon?: ReactNode;
  error?: string;
  prefix?: string;
  containerClassName?: string;
};

export default function Input({
  label,
  icon,
  error,
  prefix,
  className = "",
  containerClassName = "",
  id,
  ...props
}: Props) {
  const inputId = id ?? props.name;
  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-semibold text-navy"
        >
          {label}
        </label>
      )}
      <div
        className={`flex min-h-[56px] items-center overflow-hidden rounded-[18px] border-[1.5px] bg-white shadow-[0_2px_10px_rgba(10,42,107,0.06)] transition ${
          error
            ? "border-red focus-within:ring-2 focus-within:ring-red/30"
            : "border-navy focus-within:border-blue focus-within:ring-2 focus-within:ring-blue/25"
        } ${containerClassName}`}
      >
        {prefix && (
          <span className="flex min-h-[56px] shrink-0 items-center gap-2 border-r border-navy/35 bg-chip px-4 text-[18px] font-bold text-navy">
            {icon}
            {prefix}
          </span>
        )}
        {!prefix && icon && (
          <span className="flex shrink-0 items-center pl-4 text-helper">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          {...props}
          className={`min-w-0 flex-1 bg-transparent px-4 py-3 text-[16px] font-medium text-main outline-none placeholder:font-normal placeholder:text-helper ${className}`}
        />
      </div>
      {error && (
        <p role="alert" className="text-[13px] font-medium text-red">
          {error}
        </p>
      )}
    </div>
  );
}
