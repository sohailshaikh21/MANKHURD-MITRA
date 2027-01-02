"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Calendar,
  ChevronRight,
  Home,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
  UserRound,
  Wrench,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { CustomerWaveBackdrop } from "@/components/layout/CustomerShell";
import { BrandLogo } from "@/components/layout/AuthShell";
import { useLanguage, useT } from "@/components/layout/LanguageProvider";
import ReviewCard from "@/components/features/ReviewCard";
import LoginGate from "@/components/features/LoginGate";
import Skeleton from "@/components/ui/Skeleton";
import ErrorState from "@/components/ui/ErrorState";
import Toast from "@/components/ui/Toast";
import { createClient } from "@/lib/supabase/client";
import {
  type Worker,
  type LaunchCategory,
  type LaunchLocality,
} from "@/components/features/mock-customer-data";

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

type ReviewItem = {
  id: string;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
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

function timeAgo(dateStr: string, lang: "en" | "hi"): string {
  const rtf = new Intl.RelativeTimeFormat(lang === "hi" ? "hi-IN" : "en-IN", {
    numeric: "auto",
  });
  const diff = new Date(dateStr).getTime() - Date.now();
  const absMin = Math.abs(diff / 60000);
  if (absMin < 60) return rtf.format(Math.round(diff / 60000), "minute");
  const absHr = absMin / 60;
  if (absHr < 24) return rtf.format(Math.round(diff / 3600000), "hour");
  const absDay = absHr / 24;
  if (absDay < 7) return rtf.format(Math.round(diff / 86400000), "day");
  const absWeek = absDay / 7;
  if (absWeek < 4) return rtf.format(Math.round(diff / 604800000), "week");
  return rtf.format(Math.round(diff / 2592000000), "month");
}

export default function WorkerProfilePage() {
  const t = useT();
  const { lang } = useLanguage();
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const workerId = String(id);

  const [worker, setWorker] = useState<Worker | null>(null);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [gateChannel, setGateChannel] = useState<"call" | "whatsapp">("call");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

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
  const triggerContact = useCallback(
    async (channel: "call" | "whatsapp") => {
      try {
        const { data, error: rpcErr } = await supabase.rpc("contact_worker", {
          p_worker_id: workerId,
          p_channel: channel,
        });
        if (rpcErr) {
          const msg = (rpcErr.message || "").toLowerCase();
          if (msg.includes("not authenticated")) {
            setGateChannel(channel);
            setGateOpen(true);
            return;
          }
          if (msg.includes("daily contact limit")) {
            setToastMsg(t("err.locked"));
            return;
          }
          if (msg.includes("worker not available")) {
            setError(true);
            return;
          }
          setToastMsg(t("err.generic"));
          return;
        }
        if (typeof data === "string" && data) {
          window.location.href = data;
        }
      } catch {
        setToastMsg(t("err.generic"));
      }
    },
    [supabase, workerId, t]
  );
  
  const handleContactTap = (channel: "call" | "whatsapp") => {
    if (!isLoggedIn) {
      setGateChannel(channel);
      setGateOpen(true);
      return;
    }
    triggerContact(channel);
  };
  
  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setError(false);
      try {
        const [{ data: w, error: wErr }, { data: authData }] = await Promise.all([
          supabase
            .from("public_workers")
            .select("*")
            .eq("id", workerId)
            .maybeSingle(),
          supabase.auth.getUser(),
        ]);
        if (!alive) return;
        if (wErr) throw wErr;
        setIsLoggedIn(!!authData?.user);
  
        if (!w) {
          setWorker(null);
          setLoading(false);
          return;
        }
        const mapped = mapRowToWorker(w as PublicWorkerRow, getPhotoUrl);
        setWorker(mapped);
        setLoading(false);
  
        const { data: revs, error: revErr } = await supabase
          .from("reviews_with_names")
          .select("id, stars, comment, created_at, reviewer_name")
          .eq("worker_id", workerId)
          .order("created_at", { ascending: false })
          .limit(2);
  
        if (!alive) return;
  
        if (revErr) {
          const { data: revs2 } = await supabase
            .from("reviews")
            .select("id, stars, comment, created_at")
            .eq("worker_id", workerId)
            .eq("is_hidden", false)
            .order("created_at", { ascending: false })
            .limit(2);
          if (alive && revs2) {
            setReviews(
              revs2.map((r: any) => ({
                id: String(r.id),
                name: "Customer",
                rating: r.stars,
                comment: r.comment ?? "",
                created_at: r.created_at,
              }))
            );
          }
        } else if (revs) {
          setReviews(
            revs.map((r: any) => ({
              id: String(r.id),
              name: r.reviewer_name ?? "Customer",
              rating: r.stars,
              comment: r.comment ?? "",
              created_at: r.created_at,
            }))
          );
        }
  
        if (authData?.user) {
          const pendingRaw = sessionStorage.getItem("mm_pending_contact");
          if (pendingRaw) {
            try {
              const p = JSON.parse(pendingRaw);
              if (
                String(p.workerId) === workerId &&
                (p.channel === "call" || p.channel === "whatsapp")
              ) {
                sessionStorage.removeItem("mm_pending_contact");
                triggerContact(p.channel);
              }
            } catch {
              sessionStorage.removeItem("mm_pending_contact");
            }
          }
        }
      } catch {
        if (alive) {
          setError(true);
          setLoading(false);
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, [workerId, supabase, getPhotoUrl, triggerContact]);
  // ---- LOADING ----
if (loading) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
      <CustomerWaveBackdrop />
      <div className="relative z-10">
        <div className="hidden md:block">
          <Navbar />
        </div>
        <main className="mx-auto max-w-[1200px] px-4 py-6 md:px-6 md:py-10">
          <div className="md:grid md:grid-cols-[46%_1fr] md:items-start md:gap-6">
            <Skeleton className="h-[440px] rounded-card" />
            <div className="mt-4 space-y-4 md:mt-0">
              <Skeleton className="h-28 rounded-card" />
              <Skeleton className="h-40 rounded-card" />
              <Skeleton className="h-20 rounded-card" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// ---- ERROR ----
if (error) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
      <CustomerWaveBackdrop />
      <div className="relative z-10">
        <div className="hidden md:block">
          <Navbar />
        </div>
        <main className="mx-auto max-w-xl px-5 py-16">
          <ErrorState
            title={t("err.generic")}
            onRetry={() => window.location.reload()}
          />
        </main>
      </div>
    </div>
  );
}

// ---- NOT AVAILABLE (blocked / pending / not found) ----
if (!worker) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
      <div className="hidden md:block">
        <Navbar />
      </div>
      <main className="mx-auto max-w-xl px-5 py-16 text-center">
        <button
          type="button"
          onClick={() => router.back()}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy"
        >
          <ArrowLeft size={18} />
          {t("common.back")}
        </button>
        <div className="rounded-card border border-border bg-card p-8 shadow-soft">
          <p className="text-base font-medium text-helper">
            {t("profile.unavailable")}
          </p>
        </div>
      </main>
    </div>
  );
}
// ---- READY ----
const ratingText =
worker.ratingCount < 3
  ? t("common.newWorker")
  : `${worker.rating.toFixed(1)} (${worker.ratingCount})`;

return (
<div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
  <CustomerWaveBackdrop />
  <div className="relative z-10">
    <div className="hidden md:block">
      <Navbar />
    </div>

    <header className="flex items-center gap-3 px-4 pb-2 pt-4 md:hidden">
      <button
        type="button"
        onClick={() => router.back()}
        aria-label={t("common.back")}
        className="flex min-h-10 min-w-10 items-center justify-center rounded-full text-navy hover:bg-chip"
      >
        <ArrowLeft size={23} />
      </button>
      <BrandLogo compact />
    </header>

    <main className="mx-auto max-w-[1200px] px-4 pb-24 pt-2 md:px-6 md:pb-12 md:pt-7">
      <div className="md:grid md:grid-cols-[46%_1fr] md:items-start md:gap-6">
        <section className="md:rounded-card md:border-[1.5px] md:border-border md:bg-card md:p-5 md:shadow-soft">
          <div className="flex flex-col md:flex-row md:items-start md:gap-5">
            <div className="relative h-[240px] w-full overflow-hidden rounded-card border border-border/60 bg-chip md:h-[235px] md:w-[200px] md:shrink-0">
              {worker.photo ? (
                <Image
                  src={worker.photo}
                  alt={worker.name}
                  fill
                  priority
                  sizes="(min-width:768px) 200px, 100vw"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-blue">
                  <UserRound size={64} strokeWidth={1.5} />
                </div>
              )}
              {worker.verified && (
                <>
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-green px-2.5 py-1 text-[12px] font-semibold text-white shadow md:hidden">
                    <ShieldCheck size={14} />
                    {t("common.verified")}
                  </span>
                  <span
                    aria-label={t("common.verified")}
                    className="absolute right-2.5 top-2.5 hidden text-green md:block"
                  >
                    <ShieldCheck size={24} className="fill-green text-white" />
                  </span>
                </>
              )}
            </div>

            <div className="mt-3.5 space-y-1.5 md:mt-0 md:flex-1 md:space-y-2.5">
              <h1 className="text-[28px] font-bold leading-tight text-navy md:text-[32px]">
                {worker.name}
              </h1>
              <p className="flex items-center gap-2 text-[16px] font-medium text-main md:text-[19px]">
                <Wrench size={17} className="text-navy md:hidden" />
                {t(`category.${worker.category}`)}
              </p>

              {worker.verified && (
                <div className="hidden md:block">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-green px-3 py-1 text-[13px] font-semibold text-white">
                    <ShieldCheck size={14} />
                    {t("common.verified")}
                  </span>
                </div>
              )}

              <p className="flex items-center gap-1.5 text-[15px] text-navy">
                <MapPin size={16} className="shrink-0 text-navy" />
                {t(`locality.${worker.locality}`)}
              </p>

              {worker.available && (
                <p className="flex items-center gap-2 text-[15px] font-semibold text-green md:hidden">
                  <span className="h-2.5 w-2.5 rounded-full bg-green" />
                  {t("common.availableToday")}
                </p>
              )}
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-center gap-3 rounded-full border border-border bg-card px-4 py-2 text-[14px] font-bold text-navy shadow-soft md:hidden">
            <span className="inline-flex items-center gap-1.5">
              <BriefcaseBusiness size={16} className="text-navy" />
              {t("common.years", { n: worker.years })}
            </span>
            <span className="h-4 w-px bg-border" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Star size={16} className="fill-amber text-amber" />
              {ratingText}
            </span>
          </div>

          <div className="mt-5 hidden grid-cols-3 divide-x divide-border border-t border-border pt-4 text-center md:grid">
            <div className="px-2">
              <Calendar size={20} className="mx-auto text-navy" />
              <p className="mt-1 text-[13px] font-semibold text-navy">
                {t("common.availableToday")}
              </p>
            </div>
            <div className="px-2">
              <p className="flex items-center justify-center gap-1 text-[18px] font-bold text-navy">
                <Star size={18} className="fill-amber text-amber" />
                {worker.ratingCount < 3
                  ? t("common.newWorker")
                  : worker.rating.toFixed(1)}
              </p>
              {worker.ratingCount >= 3 && (
                <p className="text-[12px] text-helper">
                  ({t("common.reviewsCount", { n: worker.ratingCount })})
                </p>
              )}
            </div>
            <div className="px-2">
              <BriefcaseBusiness size={20} className="mx-auto text-navy" />
              <p className="mt-1 text-[13px] font-semibold text-navy">
                {t("common.yearsExp", { n: worker.years })}
              </p>
            </div>
          </div>

          <div className="mt-5 hidden grid-cols-2 gap-3 md:grid">
            <button
              type="button"
              onClick={() => handleContactTap("call")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-green text-[16px] font-bold text-white shadow-soft transition hover:brightness-95"
            >
              <Phone size={18} />
              {t("common.call")}
            </button>
            <button
              type="button"
              onClick={() => handleContactTap("whatsapp")}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-green bg-card text-[16px] font-bold text-green transition hover:bg-green-light"
            >
              <MessageCircle size={18} />
              {t("common.whatsapp")}
            </button>
          </div>
        </section>

        <section className="mt-4 space-y-4 md:mt-0">
          <div className="rounded-card border-[1.5px] border-border bg-card p-4 shadow-soft md:p-5">
            <h2 className="flex items-center gap-2 text-[18px] font-bold text-navy md:text-[20px]">
              <Info size={19} className="fill-navy text-white" />
              {t("profile.about")}
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed text-main md:text-[15px]">
              {worker.about}
            </p>
          </div>

          <div className="rounded-card border-[1.5px] border-border bg-card p-4 shadow-soft md:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-[18px] font-bold text-navy md:text-[20px]">
                <Star size={19} className="fill-navy text-navy" />
                {t("profile.reviews")}
              </h2>
              <button
                type="button"
                onClick={() => router.push(`/review/${worker.id}`)}
                className="inline-flex items-center gap-1 text-[13px] font-semibold text-blue hover:underline"
              >
                {t("common.seeAll")}
                <ChevronRight size={15} />
              </button>
            </div>
            {reviews.length === 0 ? (
              <p className="text-sm text-helper">{t("dash.noReviews")}</p>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {reviews.map((rev) => (
                  <ReviewCard
                    key={rev.id}
                    name={rev.name}
                    rating={rev.rating}
                    comment={rev.comment}
                    timeAgo={timeAgo(rev.created_at, lang)}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 rounded-card border-[1.5px] border-amber/70 bg-amber-light p-4 shadow-soft">
            <div className="flex items-start gap-3">
              <ShieldCheck size={24} className="mt-0.5 shrink-0 text-green" />
              <div>
                <h3 className="text-[16px] font-bold text-navy">
                  {t("profile.safetyTitle")}
                </h3>
                <p className="mt-0.5 text-[14px] text-main">
                  {t("profile.safetyText")}
                </p>
              </div>
            </div>
            <Home size={28} className="hidden shrink-0 text-navy md:block" />
          </div>
        </section>
      </div>
    </main>
  </div>

  <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-border bg-card px-4 py-3 shadow-[0_-4px_16px_rgba(10,42,107,0.08)] md:hidden">
    <button
      type="button"
      onClick={() => handleContactTap("call")}
      className="inline-flex min-h-touch items-center justify-center gap-2 rounded-full bg-green text-[16px] font-bold text-white transition hover:brightness-95"
    >
      <Phone size={19} />
      {t("common.call")}
    </button>
    <button
      type="button"
      onClick={() => handleContactTap("whatsapp")}
      className="inline-flex min-h-touch items-center justify-center gap-2 rounded-full bg-green text-[16px] font-bold text-white transition hover:brightness-95"
    >
      <MessageCircle size={19} />
      {t("common.whatsapp")}
    </button>
  </div>

  <LoginGate
    open={gateOpen}
    onClose={() => setGateOpen(false)}
    workerId={workerId}
    channel={gateChannel}
  />

  {toastMsg && (
    <Toast message={toastMsg} onClose={() => setToastMsg(null)} />
  )}
</div>
);
}