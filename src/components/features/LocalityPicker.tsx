"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, MapPin } from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";
import { createClient } from "@/lib/supabase/client";
import { launchLocalities } from "./mock-customer-data";

export default function LocalityPicker({
  value,
  onChange,
  fullWidth = false,
  compact = false,
}: {
  value: string;
  onChange: (v: string) => void;
  fullWidth?: boolean;
  compact?: boolean;
}) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [localities, setLocalities] = useState<string[]>([...launchLocalities]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase
          .from("localities")
          .select("slug")
          .eq("is_active", true)
          .order("sort_order");
        if (alive && !error && data && data.length > 0) {
          setLocalities(data.map((l) => l.slug as string));
        }
      } catch {
        // keep mock fallback
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const options = ["all-mankhurd", ...localities];
  const label = (v: string) =>
    v === "all-mankhurd" ? t("home.allMankhurd") : t(`locality.${v}`);

  return (
    <div className={`relative ${fullWidth ? "w-full" : ""}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center justify-between gap-1.5 rounded-full border border-border bg-card font-medium text-navy shadow-soft transition hover:border-blue ${
          fullWidth ? "min-h-11 w-full rounded-input px-3.5 text-sm" : ""
        } ${
          compact
            ? "min-h-8 px-2.5 text-[12px]"
            : !fullWidth
            ? "min-h-10 px-3.5 text-sm"
            : ""
        }`}
      >
        <span className="flex min-w-0 items-center gap-1.5">
          <MapPin size={compact ? 13 : 15} className="shrink-0 text-navy" />
          <span className="truncate">{label(value)}</span>
        </span>
        <ChevronDown size={compact ? 13 : 15} className="shrink-0" />
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label={t("common.close")}
            className="fixed inset-0 z-30 cursor-default"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-full z-40 mt-2 max-h-72 w-60 overflow-auto rounded-card border border-border bg-card p-1.5 shadow-soft md:left-0 md:right-auto">
            {options.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  onChange(v);
                  setOpen(false);
                }}
                className="flex min-h-10 w-full items-center justify-between rounded-lg px-3 text-left text-sm font-medium text-main hover:bg-chip"
              >
                <span className="truncate">{label(v)}</span>
                {value === v && <Check size={16} className="text-blue" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}