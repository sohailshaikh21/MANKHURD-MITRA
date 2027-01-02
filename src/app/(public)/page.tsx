"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronRight, Search } from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useT } from "@/components/layout/LanguageProvider";
import CategoryTile from "@/components/features/CategoryTile";
import WorkerCard from "@/components/features/WorkerCard";
import LocalityPicker from "@/components/features/LocalityPicker";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import { BrandLogo, BottomWaveBar } from "@/components/layout/AuthShell";
import { createClient } from "@/lib/supabase/client";
import {
  type Worker,
  type LaunchCategory,
  type LaunchLocality,
} from "@/components/features/mock-customer-data";

const MAX_AVAILABLE = 6;

type CategoryRow = {
  slug: string;
  name_en: string;
  name_hi: string;
  sort_order: number;
};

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

export default function CustomerHomePage() {
  const t = useT();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [locality, setLocalityState] = useState("all-mankhurd");
  const [query, setQuery] = useState("");

  const [categories, setCategories] = useState<CategoryRow[]>([]);
  const [catLoading, setCatLoading] = useState(true);
  const [catError, setCatError] = useState(false);

  const [workers, setWorkers] = useState<Worker[]>([]);
  const [workersLoading, setWorkersLoading] = useState(true);
  const [workersError, setWorkersError] = useState(false);

  const reqIdRef = useRef(0);

  // Remember locality choice from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("mm_locality");
      if (saved) setLocalityState(saved);
    } catch {}
  }, []);

  const setLocality = useCallback((v: string) => {
    setLocalityState(v);
    try {
      if (v === "all-mankhurd") window.localStorage.removeItem("mm_locality");
      else window.localStorage.setItem("mm_locality", v);
    } catch {}
  }, []);

  const getPhotoUrl = useCallback(
    (path: string | null | undefined) => {
      if (!path) return undefined;
      if (path.startsWith("http") || path.startsWith("/")) return path;
      const { data } = supabase.storage
        .from("profile-photos")
        .getPublicUrl(path);
      return data.publicUrl || undefined;
    },
    [supabase]
  );

  // Categories from DB
  const loadCategories = useCallback(async () => {
    setCatLoading(true);
    setCatError(false);
    try {
      const { data, error } = await supabase
        .from("categories")
        .select("slug,name_en,name_hi,sort_order")
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      const rows = ((data ?? []) as CategoryRow[])
        .filter((c) => c.slug !== "other")
        .slice(0, 10);
      setCategories(rows);
    } catch {
      setCatError(true);
    } finally {
      setCatLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  // Available today workers from RPC
  const loadWorkers = useCallback(async () => {
    const myId = ++reqIdRef.current;
    setWorkersLoading(true);
    setWorkersError(false);
    try {
      const { data, error } = await supabase.rpc("search_workers", {
        p_category: null,
        p_locality: locality === "all-mankhurd" ? null : locality,
        p_available_today: true,
        p_min_rating: null,
        p_min_exp: null,
        p_sort: "best",
        p_page: 1,
      });
      if (error) throw error;
      if (myId !== reqIdRef.current) return;
      const rows = ((data ?? []) as PublicWorkerRow[])
        .slice(0, MAX_AVAILABLE)
        .map((r) => mapRowToWorker(r, getPhotoUrl));
      setWorkers(rows);
    } catch {
      if (myId === reqIdRef.current) setWorkersError(true);
    } finally {
      if (myId === reqIdRef.current) setWorkersLoading(false);
    }
  }, [supabase, locality, getPhotoUrl]);

  useEffect(() => {
    loadWorkers();
  }, [loadWorkers]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  };

  return (
    <CustomerShell>
      {/* Hide Navbar search box ONLY on C-01 desktop without modifying Navbar.tsx */}
      <style jsx global>{`
        @media (min-width: 768px) {
          header label {
            display: none !important;
          }
        }
      `}</style>

      {/* Mobile greeting + locality chip */}
      <div className="mb-3 flex items-center justify-between gap-2 md:hidden">
        <p className="text-[19px] font-bold leading-tight text-navy">
          {t("home.hello")}
        </p>
        <LocalityPicker value={locality} onChange={setLocality} compact />
      </div>

      {/* Desktop hero search strip */}
      <section className="relative mb-6 hidden overflow-hidden rounded-card border-[1.5px] border-border bg-card shadow-soft md:block">
        <div className="relative h-[196px] w-full lg:h-[224px]">
          <Image
            src="/images/mankhurd-skyline-hero.jpg"
            alt=""
            aria-hidden="true"
            fill
            priority
            sizes="(min-width:1200px) 1152px, 95vw"
            className="object-cover object-[center_42%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#EAF2FB]/65 via-[#F7FAFF]/30 to-[#0A2A6B]/10"
          />
          <div className="absolute inset-0 flex items-center justify-center px-6 pb-8">
            <form
              onSubmit={handleSearch}
              className="flex h-[58px] w-full max-w-[660px] items-center rounded-full border-[1.5px] border-border bg-card/95 pl-6 pr-2 shadow-[0_8px_24px_rgba(10,42,107,0.16)] backdrop-blur-[2px]"
            >
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("home.search")}
                aria-label={t("home.search")}
                className="min-w-0 flex-1 bg-transparent text-[18px] font-medium text-navy outline-none placeholder:font-normal placeholder:text-helper"
              />
              <button
                type="submit"
                aria-label={t("common.search")}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue text-white transition hover:brightness-95"
              >
                <Search size={21} />
              </button>
            </form>
          </div>
          <BottomWaveBar className="pointer-events-none absolute inset-x-0 bottom-0 h-11 lg:h-12" />
        </div>
      </section>

      {/* Mobile search bar */}
      <form
        onSubmit={handleSearch}
        className="mb-4 flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-navy/70 bg-card px-4 shadow-soft md:hidden"
      >
        <Search size={19} className="shrink-0 text-navy" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("home.search")}
          aria-label={t("home.search")}
          className="min-w-0 flex-1 bg-transparent text-[15px] text-main outline-none placeholder:text-helper"
        />
      </form>

      {/* 10 Category tiles */}
      <section aria-label={t("home.search")}>
        {catLoading ? (
          <div className="grid grid-cols-5 gap-2 md:gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-[84px] rounded-card md:h-[104px]" />
            ))}
          </div>
        ) : catError || categories.length === 0 ? (
          <ErrorState
            title={t("err.generic")}
            onRetry={loadCategories}
          />
        ) : (
          <div className="grid grid-cols-5 gap-2 md:gap-4">
            {categories.map((cat, idx) => (
              <CategoryTile
                key={cat.slug}
                slug={cat.slug as LaunchCategory}
                index={idx}
              />
            ))}
          </div>
        )}
      </section>

      {/* Available today */}
      <section className="mt-6 md:mt-8">
        <div className="mb-3.5 flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2.5 text-[20px] font-bold text-navy md:text-[24px]">
            <span
              aria-hidden="true"
              className="h-6 w-1.5 rounded-full bg-orange"
            />
            {t("home.availableToday")}
          </h2>
          <Link
            href="/search"
            className="inline-flex items-center gap-1 text-[14px] font-semibold text-blue hover:underline"
          >
            <span>{t("common.seeAll")}</span>
            <ChevronRight size={16} />
          </Link>
        </div>

        {workersLoading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-[146px] rounded-card" />
            ))}
          </div>
        ) : workersError ? (
          <ErrorState title={t("err.generic")} onRetry={loadWorkers} />
        ) : workers.length === 0 ? (
          <div className="rounded-card border border-border bg-card px-6 py-10 text-center shadow-soft">
            <p className="text-[15px] font-medium text-helper">
              {t("home.empty")}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile: 2 compact cards */}
            <div className="grid grid-cols-2 gap-2.5 md:hidden">
              {workers.slice(0, 2).map((w) => (
                <WorkerCard key={w.id} worker={w} variant="home-mini" />
              ))}
            </div>

            {/* Desktop: 4 cards in a row */}
            <div className="hidden grid-cols-4 gap-4 md:grid">
              {workers.slice(0, 4).map((w) => (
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

      {/* Mobile skyline footer */}
      <div className="relative -mx-4 -mb-10 mt-6 overflow-hidden md:hidden">
        <div className="relative aspect-[16/6.2] w-full">
          <Image
            src="/images/mankhurd-skyline-hero.jpg"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover object-bottom"
            style={{
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 24%, black 52%, black 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 24%, black 52%, black 100%)",
            }}
          />
        </div>
        <BottomWaveBar className="relative z-10 -mt-7 h-11" />
      </div>

      {/* Desktop navy footer */}
      <footer className="mt-10 hidden rounded-card bg-navy px-7 py-5 text-white md:flex md:items-center md:justify-between">
        <div className="flex items-center gap-5">
          <BrandLogo compact inverted />
          <span className="h-6 w-px bg-white/30" aria-hidden="true" />
          <p className="text-sm font-medium text-white/90">
            {t("app.tagline")}
          </p>
        </div>
        <nav className="flex items-center gap-5 text-sm text-white/90">
          <Link href="/account" className="hover:underline">
            {t("footer.about")}
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/account" className="hover:underline">
            {t("account.help")}
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/privacy" className="hover:underline">
            {t("legal.privacy")}
          </Link>
          <span className="text-white/40">|</span>
          <Link href="/terms" className="hover:underline">
            {t("legal.terms")}
          </Link>
        </nav>
      </footer>
    </CustomerShell>
  );
}