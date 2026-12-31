"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Clock, Flame, Search, Star, Wrench, X, Zap } from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useT } from "@/components/layout/LanguageProvider";
import WorkerCard from "@/components/features/WorkerCard";
import CategoryTile from "@/components/features/CategoryTile";
import {
  categories,
  mockWorkers,
} from "@/components/features/mock-customer-data";

export default function SearchPage() {
  const t = useT();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [recent, setRecent] = useState<string[]>([
    t("category.plumber"),
    t("category.electrician"),
  ]);

  const suggestions = [
    { key: "search.s1", icon: Wrench },
    { key: "search.s2", icon: Flame },
    { key: "search.s3", icon: Zap },
  ] as const;

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return mockWorkers.filter((w) => w.available).slice(0, 6);
    return mockWorkers.filter((w) => {
      const catLabel = t(`category.${w.category}`).toLowerCase();
      const locLabel = t(`locality.${w.locality}`).toLowerCase();
      return (
        w.name.toLowerCase().includes(q) ||
        w.category.includes(q) ||
        catLabel.includes(q) ||
        w.locality.includes(q) ||
        locLabel.includes(q) ||
        w.about.toLowerCase().includes(q)
      );
    });
  }, [query, t]);

  const runSearch = (val: string) => {
    setQuery(val);
    const clean = val.trim();
    if (clean && !recent.includes(clean)) {
      setRecent((prev) => [clean, ...prev].slice(0, 5));
    }
  };

  return (
    <CustomerShell>
      {/* Search bar matching C-03.png */}
      <div className="mb-5 flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-navy/75 bg-card px-4 shadow-soft">
        <Search size={19} className="shrink-0 text-blue" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("home.search")}
          aria-label={t("home.search")}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-main outline-none placeholder:text-helper"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={t("common.close")}
            className="rounded-full p-1 text-helper hover:bg-chip"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Responsive P3 layout: mobile stacked, desktop left recent/suggestions + right results */}
      <div className="md:grid md:grid-cols-[280px_1fr] md:items-start md:gap-6">
        <div className="space-y-5">
          {recent.length > 0 && (
            <section>
              <div className="mb-2 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-[16px] font-bold text-navy">
                  <Clock size={18} className="text-navy" />
                  {t("search.recent")}
                </h2>
                <button
                  type="button"
                  onClick={() => setRecent([])}
                  className="text-[13px] font-semibold text-blue hover:underline"
                >
                  {t("search.clearAll")}
                </button>
              </div>
              <div className="space-y-2">
                {recent.map((r) => (
                  <div
                    key={r}
                    className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 shadow-soft"
                  >
                    <button
                      type="button"
                      onClick={() => runSearch(r)}
                      className="flex min-w-0 flex-1 items-center gap-2 text-left text-[14px] font-medium text-navy"
                    >
                      <Clock size={15} className="shrink-0 text-helper" />
                      <span className="truncate">{r}</span>
                    </button>
                    <button
                      type="button"
                      aria-label={r}
                      onClick={() =>
                        setRecent((prev) => prev.filter((x) => x !== r))
                      }
                      className="rounded-full p-1 text-helper hover:bg-chip"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="mb-2.5 flex items-center gap-2 text-[16px] font-bold text-navy">
              <Star size={18} className="fill-navy text-navy" />
              {t("search.suggestions")}
            </h2>
            <div className="flex flex-wrap gap-2">
              {suggestions.map(({ key, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => runSearch(t(key))}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-[13px] font-semibold text-navy shadow-soft transition hover:border-blue hover:bg-chip"
                >
                  <Icon size={14} className="text-blue" />
                  <span>{t(key)}</span>
                </button>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-6 min-w-0 md:mt-0">
          <p className="mb-3 text-[14px] font-semibold text-helper">
            {t("results.found", { n: results.length })}
          </p>

          {results.length === 0 ? (
            <div className="space-y-4">
              <div className="rounded-card border border-border bg-card p-6 text-center shadow-soft">
                <p className="text-[15px] font-medium text-helper">
                  {t("search.none")}
                </p>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {categories.slice(0, 10).map((slug, idx) => (
                  <CategoryTile key={slug} slug={slug} index={idx} compact />
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Mobile: compact row cards matching C-03.png */}
              <div className="space-y-3 md:hidden">
                {results.map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    variant="row"
                    onCall={() => router.push(`/w/${w.id}`)}
                    onWhatsApp={() => router.push(`/w/${w.id}`)}
                  />
                ))}
              </div>

              {/* Desktop: 2–3 col grid */}
              <div className="hidden grid-cols-2 gap-4 md:grid xl:grid-cols-3">
                {results.map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    variant="desktop"
                    onCall={() => router.push(`/w/${w.id}`)}
                    onWhatsApp={() => router.push(`/w/${w.id}`)}
                  />
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </CustomerShell>
  );
}
