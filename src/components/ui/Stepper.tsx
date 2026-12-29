"use client";

import { useT } from "@/components/layout/LanguageProvider";

const STEP_KEYS = [
  "w1.title",
  "w2.title",
  "w3.title",
  "w4.title",
  "w5.title",
] as const;

export default function Stepper({ current }: { current: number }) {
  const t = useT();
  return (
    <div className="mb-7">
      <div className="mb-2 flex justify-end text-xs font-semibold text-helper">
        {t("signup.step", { n: current })}
      </div>
      <ol className="grid grid-cols-5 gap-1">
        {STEP_KEYS.map((key, i) => {
          const n = i + 1;
          const active = n === current;
          const done = n < current;
          return (
            <li
              key={key}
              className="relative flex flex-col items-center text-center"
            >
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className={`absolute right-1/2 top-4 z-0 h-[2px] w-full ${
                    done || active ? "bg-orange" : "bg-[#D7E4F6]"
                  }`}
                />
              )}
              <span
                className={`relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold ${
                  active || done
                    ? "bg-orange text-navy"
                    : "bg-chip text-navy"
                }`}
              >
                {n}
              </span>
              <span
                className={`mt-2 hidden text-[11px] leading-tight sm:block ${
                  active ? "font-semibold text-navy" : "text-helper"
                }`}
              >
                {t(key)}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
