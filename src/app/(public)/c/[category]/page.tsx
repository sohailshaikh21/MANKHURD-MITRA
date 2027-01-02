"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Calendar,
  ChevronDown,
  MapPin,
  Search,
  Star,
} from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useT } from "@/components/layout/LanguageProvider";
import WorkerCard from "@/components/features/WorkerCard";
import FilterSheet, { type Filters } from "@/components/features/FilterSheet";
import LocalityPicker from "@/components/features/LocalityPicker";
import SortMenu, { type SortMode } from "@/components/features/SortMenu";
import ErrorState from "@/components/ui/ErrorState";
import Skeleton from "@/components/ui/Skeleton";
import { createClient } from "@/lib/supabase/client";
import {
  categories,
  type Worker,
  type LaunchCategory,
  type LaunchLocality,
} from "@/components/features/mock-customer-data";

const PAGE_SIZE = 12;

type PublicWorkerRow = {
  id: string;
  name: string | null;
  photo: string | null;
  category_slug: string | null;
  home_locality_slug: string | null;
  experience_years: number | null;
  rating: number | string | null;
  rating_count: number | null;
  available_now: boolean | null;
  status: string | null;
  verified: boolean | null;
  about: string | null;
};

function mapRowToWorker(
  row: PublicWorkerRow,
  photoUrl: (p: string | null | undefined) => string | undefined
): Worker {
  return {
    id: String(row.id),
    name: row.name ?? "",
    category: (row.category_slug ?? "other") as LaunchCategory,
    locality: (row.home_locality_slug ?? "mankhurd-east") as LaunchLocality,
    years: Number(row.experience_years ?? 0),
    rating: Number(row.rating ?? 0),
    ratingCount: Number(row.rating_count ?? 0),
    available: !!row.available_now,
    availableNow: !!row.available_now,
    verified: !!row.verified,
    status: (row.status as Worker["status"]) ?? "approved",
    photo: photoUrl(row.photo),
    about: row.about ?? "",
  };
}

export default function CategoryResultsPage() {
  const t = useT();
  const params = useParams<{ category: string }>();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const category = categories.includes(
    params.category as (typeof categories)[number]
  )
    ? (params.category as (typeof categories)[number])
    : "other";

  const [sheetOpen, setSheetOpen] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    locality: "all-mankhurd",
    available: false,
    rating4: false,
    exp5: false,
  });
  const [sort, setSort] = useState<SortMode>("best");

  const [workers, setWorkers] = useState<Worker[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  const reqIdRef = useRef(0);

  const getPhotoUrl = useCallback(
    (path: string | null | undefined) => {
      if (!path) return undefined;
      if (path.startsWith("http") || path.startsWith("/")) return path;
      const { data } = supabase.storage.from("profile-photos").getPublicUrl(path);
      return data.publicUrl || undefined;
    },
    [supabase]
  );

  const callSearchRpc = useCallback(
    async (pageNum: number) => {
      const { data, error: rpcError } = await supabase.rpc("search_workers", {
        p_category: category,
        p_locality:
          filters.locality === "all-mankhurd" ? null : filters.locality,
        p_available_today: filters.available,
        p_min_rating: filters.rating4 ? 4 : null,
        p_min_exp: filters.exp5 ? 5 : null,
        p_sort: sort,
        p_page: pageNum,
      });
      if (rpcError) return { ok: false as const };
      const rows = ((data ?? []) as PublicWorkerRow[]).map((r) =>
        mapRowToWorker(r, getPhotoUrl)
      );
      return { ok: true as const, rows };
    },
    [supabase, category, filters, sort, getPhotoUrl]
  );

  const loadFirstPage = useCallback(async () => {
    const myId = ++reqIdRef.current;
    setLoading(true);
    setError(false);
    setWorkers([]);
    setPage(1);
    setHasMore(false);

    const res = await callSearchRpc(1);
    if (myId !== reqIdRef.current) return;

    if (!res.ok) {
      setError(true);
      setLoading(false);
      return;
    }
    setWorkers(res.rows);
    setHasMore(res.rows.length === PAGE_SIZE);
    setLoading(false);
  }, [callSearchRpc]);

  // Refetch page 1 whenever category, filters, or sort change
  useEffect(() => {
    loadFirstPage();
  }, [loadFirstPage]);

  const loadMore = async () => {
    if (loadingMore || !hasMore) return;
    setLoadingMore(true);
    const nextPage = page + 1;
    const res = await callSearchRpc(nextPage);
    setLoadingMore(false);
    if (!res.ok) {
      setError(true);
      return;
    }
    setWorkers((prev) => [...prev, ...res.rows]);
    setPage(nextPage);
    setHasMore(res.rows.length === PAGE_SIZE);
  };

  const clearFilters = () =>
    setFilters({
      locality: "all-mankhurd",
      available: false,
      rating4: false,
      exp5: false,
    });

  return (
    <CustomerShell>
      {/* Mobile top bar + scrollable filter chips matching C-02.png */}
      <div className="md:hidden">
        <div className="mb-3 flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label={t("common.back")}
            className="flex min-h-10 min-w-10 items-center justify-center rounded-full text-navy hover:bg-chip"
          >
            <ArrowLeft size={22} />
          </button>
          <h1 className="text-[24px] font-bold text-navy">
            {t(`category.${category}`)}
          </h1>
        </div>

        <div className="-mx-4 mb-3 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[12px] font-semibold transition ${
              filters.locality !== "all-mankhurd"
                ? "border-navy bg-navy text-white"
                : "border-border bg-card text-navy"
            }`}
          >
            <MapPin size={14} />
            <span>{t("filter.locality")}</span>
            <ChevronDown size={13} />
          </button>
          <button
            type="button"
            onClick={() =>
              setFilters((f) => ({ ...f, available: !f.available }))
            }
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[12px] font-semibold transition ${
              filters.available
                ? "border-navy bg-navy text-white"
                : "border-border bg-card text-navy"
            }`}
          >
            <Calendar size={14} />
            <span>{t("filter.availableToday")}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, rating4: !f.rating4 }))}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[12px] font-semibold transition ${
              filters.rating4
                ? "border-navy bg-navy text-white"
                : "border-border bg-card text-navy"
            }`}
          >
            <Star size={14} />
            <span>{t("filter.rating4")}</span>
          </button>
          <button
            type="button"
            onClick={() => setFilters((f) => ({ ...f, exp5: !f.exp5 }))}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 text-[12px] font-semibold transition ${
              filters.exp5
                ? "border-navy bg-navy text-white"
                : "border-border bg-card text-navy"
            }`}
          >
            <BriefcaseBusiness size={14} />
            <span>{t("filter.exp5")}</span>
          </button>
        </div>

        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="text-[14px] font-bold text-navy">
            {loading
              ? t("common.loading")
              : t("results.found", { n: workers.length })}
          </p>
          <SortMenu value={sort} onChange={setSort} />
        </div>
      </div>

      {/* Desktop P3 layout */}
      <div className="md:grid md:grid-cols-[260px_minmax(0,1fr)] md:items-start md:gap-6">
        <aside className="hidden overflow-hidden rounded-card border-[1.5px] border-border bg-card shadow-soft md:block">
          <div className="flex items-center gap-2.5 bg-navy px-4 py-4 text-white">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label={t("common.back")}
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
            >
              <ArrowLeft size={19} />
            </button>
            <span className="truncate text-[18px] font-bold">
              {t(`category.${category}`)}
            </span>
          </div>

          <div className="space-y-3 p-3.5">
            <div className="rounded-xl border border-border p-3">
              <p className="mb-2 flex items-center gap-2 text-[14px] font-bold text-navy">
                <MapPin size={16} className="text-blue" />
                {t("filter.locality")}
              </p>
              <LocalityPicker
                value={filters.locality}
                onChange={(v) => setFilters((f) => ({ ...f, locality: v }))}
                fullWidth
              />
            </div>

            <label className="block cursor-pointer rounded-xl border border-border p-3 hover:border-blue">
              <span className="mb-1.5 flex items-center gap-2 text-[14px] font-bold text-navy">
                <Calendar size={16} className="text-blue" />
                {t("filter.availableToday")}
              </span>
              <span className="flex items-center gap-2.5 text-[13px] text-main">
                <input
                  type="checkbox"
                  checked={filters.available}
                  onChange={() =>
                    setFilters((f) => ({ ...f, available: !f.available }))
                  }
                  className="h-4 w-4 accent-blue"
                />
                {t("filter.onlyAvailable")}
              </span>
            </label>

            <label className="block cursor-pointer rounded-xl border border-border p-3 hover:border-blue">
              <span className="mb-1.5 flex items-center gap-2 text-[14px] font-bold text-navy">
                <Star size={16} className="text-blue" />
                {t("filter.rating4")}
              </span>
              <span className="flex items-center gap-2.5 text-[13px] text-main">
                <input
                  type="checkbox"
                  checked={filters.rating4}
                  onChange={() =>
                    setFilters((f) => ({ ...f, rating4: !f.rating4 }))
                  }
                  className="h-4 w-4 accent-blue"
                />
                {t("filter.rating4Sub")}
              </span>
            </label>

            <label className="block cursor-pointer rounded-xl border border-border p-3 hover:border-blue">
              <span className="mb-1.5 flex items-center gap-2 text-[14px] font-bold text-navy">
                <BriefcaseBusiness size={16} className="text-blue" />
                {t("filter.exp5")}
              </span>
              <span className="flex items-center gap-2.5 text-[13px] text-main">
                <input
                  type="checkbox"
                  checked={filters.exp5}
                  onChange={() => setFilters((f) => ({ ...f, exp5: !f.exp5 }))}
                  className="h-4 w-4 accent-blue"
                />
                {t("filter.exp5Sub")}
              </span>
            </label>

            <button
              type="button"
              onClick={loadFirstPage}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-orange text-[15px] font-bold text-navy shadow-soft transition hover:brightness-95"
            >
              <Search size={16} />
              {t("results.apply")}
            </button>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-4 hidden items-end justify-between gap-4 md:flex">
            <div>
              <h1 className="text-[32px] font-bold leading-tight text-navy">
                {t(`category.${category}`)}
              </h1>
              <p className="mt-1 text-[16px] font-semibold text-helper">
                {loading
                  ? t("common.loading")
                  : t("results.found", { n: workers.length })}
              </p>
            </div>
            <SortMenu value={sort} onChange={setSort} />
          </div>

          {loading ? (
            <>
              <div className="grid grid-cols-2 gap-2.5 md:hidden">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} className="h-[300px] rounded-card" />
                ))}
              </div>
              <div className="hidden grid-cols-2 gap-4 md:grid lg:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-[190px] rounded-card" />
                ))}
              </div>
            </>
          ) : error ? (
            <ErrorState title={t("err.generic")} onRetry={loadFirstPage} />
          ) : workers.length === 0 ? (
            <div className="rounded-card border border-border bg-card px-6 py-12 text-center shadow-soft">
              <p className="text-[15px] font-medium text-main">
                {t("results.empty")}
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-4 inline-flex min-h-11 items-center rounded-full bg-orange px-6 text-sm font-bold text-navy hover:brightness-95"
              >
                {t("results.clear")}
              </button>
            </div>
          ) : (
            <>
              {/* Mobile 2-col grid */}
              <div className="grid grid-cols-2 gap-2.5 md:hidden">
                {workers.map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    variant="grid"
                    onCall={() => router.push(`/w/${w.id}`)}
                    onWhatsApp={() => router.push(`/w/${w.id}`)}
                  />
                ))}
              </div>

              {/* Desktop 3-col grid */}
              <div className="hidden grid-cols-2 gap-4 md:grid lg:grid-cols-3">
                {workers.map((w) => (
                  <WorkerCard
                    key={w.id}
                    worker={w}
                    variant="desktop"
                    onCall={() => router.push(`/w/${w.id}`)}
                    onWhatsApp={() => router.push(`/w/${w.id}`)}
                  />
                ))}
              </div>

              {hasMore && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={loadingMore}
                    className="inline-flex min-h-11 items-center rounded-full border-[1.5px] border-blue bg-card px-7 text-sm font-bold text-blue hover:bg-chip disabled:opacity-45"
                  >
                    {loadingMore
                      ? t("common.loading")
                      : t("results.loadMore")}
                  </button>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      <FilterSheet
        open={sheetOpen}
        value={filters}
        onClose={() => setSheetOpen(false)}
        onApply={setFilters}
      />
    </CustomerShell>
  );
}