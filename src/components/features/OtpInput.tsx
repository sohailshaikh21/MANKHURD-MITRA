"use client";

import React, { useRef } from "react";

export function OtpInput({
  value,
  onChange,
  disabled,
}: {
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);

  const setAt = (idx: number, ch: string) => {
    const arr = value.padEnd(6, " ").split("");
    arr[idx] = ch;
    onChange(arr.join("").replace(/ /g, ""));
  };

  const handleChange = (idx: number, raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;
    if (digits.length > 1) {
      const arr = value.padEnd(6, " ").split("");
      for (let i = 0; i < digits.length && idx + i < 6; i++) arr[idx + i] = digits[i];
      onChange(arr.join("").trim());
      refs.current[Math.min(idx + digits.length, 5)]?.focus();
      return;
    }
    setAt(idx, digits);
    if (idx < 5) refs.current[idx + 1]?.focus();
  };

  const handleKey = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !value[idx] && idx > 0) refs.current[idx - 1]?.focus();
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (digits) {
      onChange(digits);
      refs.current[Math.min(digits.length, 5)]?.focus();
    }
  };

  return (
    <div className="flex gap-2" onPaste={handlePaste}>
      {Array.from({ length: 6 }).map((_, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={value[i] ?? ""}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKey(i, e)}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          disabled={disabled}
          className="w-12 h-14 text-center text-xl font-poppins font-semibold border-[1.5px] border-border rounded-input bg-white text-navy focus:outline-none focus:ring-2 focus:ring-blue"
        />
      ))}
    </div>
  );
}