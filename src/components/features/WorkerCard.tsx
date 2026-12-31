"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BriefcaseBusiness,
  MapPin,
  Star,
  Wrench,
  ShieldCheck,
  MessageCircle,
  Phone,
  UserRound,
} from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";
import type { Worker } from "./mock-customer-data";

function WorkerAvatar({
  src,
  alt,
  className = "",
  sizes,
}: {
  src?: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative shrink-0 overflow-hidden bg-chip ${className}`}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className="object-cover object-top"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-chip text-helper">
          <UserRound size={32} strokeWidth={1.6} />
        </div>
      )}
    </div>
  );
}

export default function WorkerCard({
  worker,
  variant = "grid",
  compact = false,
  onCall,
  onWhatsApp,
}: {
  worker: Worker;
  variant?: "home-mini" | "grid" | "row" | "desktop";
  compact?: boolean;
  onCall?: () => void;
  onWhatsApp?: () => void;
}) {
  const t = useT();
  const localityText = t(`locality.${worker.locality}`);
  const categoryText = t(`category.${worker.category}`);
  const ratingText =
    worker.ratingCount < 3
      ? t("common.newWorker")
      : `${worker.rating.toFixed(1)} (${worker.ratingCount})`;

  const resolvedVariant = compact && variant === "grid" ? "home-mini" : variant;

  // C-01 Mobile compact 2-up card matching C-01.png
  if (resolvedVariant === "home-mini") {
    return (
      <article className="min-w-0 rounded-card border-[1.5px] border-border bg-card p-2 shadow-soft transition hover:border-blue">
        <Link href={`/w/${worker.id}`} className="block">
          <div className="flex items-start gap-2">
            <WorkerAvatar
              src={worker.photo}
              alt={worker.name}
              className="h-[70px] w-[54px] rounded-xl sm:h-[82px] sm:w-[68px]"
              sizes="68px"
            />
            <div className="min-w-0 flex-1 space-y-0.5">
              <h3 className="line-clamp-2 text-[12.5px] font-bold leading-tight text-navy sm:text-sm">
                {worker.name}
              </h3>
              <p className="truncate text-[11px] font-medium text-main sm:text-xs">
                {categoryText}
              </p>
              <p className="flex items-center gap-0.5 truncate text-[10.5px] text-helper sm:text-[11px]">
                <MapPin size={10} className="shrink-0 text-navy" />
                <span className="truncate">{localityText}</span>
              </p>
              <p className="flex items-center gap-1 text-[11px] font-semibold text-navy">
                <Star
                  size={11}
                  className="shrink-0 fill-amber text-amber"
                />
                <span className="truncate">{ratingText}</span>
              </p>
              {worker.verified && (
                <span className="mt-0.5 inline-flex items-center gap-0.5 rounded-full bg-green-light px-1.5 py-0.5 text-[10px] font-semibold text-green">
                  <ShieldCheck size={10} />
                  {t("common.verified")}
                </span>
              )}
            </div>
          </div>
        </Link>
      </article>
    );
  }

  // C-03 compact horizontal row card matching C-03.png
  if (resolvedVariant === "row") {
    return (
      <article className="min-w-0 rounded-card border-[1.5px] border-border bg-card p-3 shadow-soft">
        <Link href={`/w/${worker.id}`} className="flex gap-3">
          <WorkerAvatar
            src={worker.photo}
            alt={worker.name}
            className="h-24 w-24 rounded-xl"
            sizes="96px"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <span className="flex items-center gap-1.5 text-[12px] font-medium text-green">
                <span
                  className={`h-2 w-2 rounded-full ${
                    worker.available ? "bg-green" : "bg-helper"
                  }`}
                />
                {worker.available
                  ? t("common.availableNow")
                  : t("common.availableToday")}
              </span>
              {worker.verified && (
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-green-light px-2 py-0.5 text-[11px] font-semibold text-green">
                  <ShieldCheck size={12} />
                  {t("common.verified")}
                </span>
              )}
            </div>
            <h3 className="mt-1 truncate text-base font-bold text-navy">
              {worker.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-main">
              <Wrench size={13} className="shrink-0 text-navy" />
              <span className="truncate">{categoryText}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-helper">
              <MapPin size={13} className="shrink-0 text-navy" />
              <span className="truncate">{localityText}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-helper">
              <BriefcaseBusiness size={13} className="shrink-0 text-navy" />
              <span>{t("common.yearsExp", { n: worker.years })}</span>
            </p>
            <p className="mt-0.5 flex items-center gap-1 text-[12px] font-semibold text-navy">
              <Star size={13} className="shrink-0 fill-amber text-amber" />
              <span>{ratingText}</span>
            </p>
          </div>
        </Link>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onCall}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-green px-3 text-[13px] font-semibold text-white transition hover:brightness-95"
          >
            <Phone size={14} />
            {t("common.call")}
          </button>
          <button
            type="button"
            onClick={onWhatsApp}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-green px-2 text-[13px] font-semibold text-white transition hover:brightness-95"
          >
            <MessageCircle size={14} />
            {t("common.whatsapp")}
          </button>
        </div>
      </article>
    );
  }

  // Desktop horizontal card matching C-01_desktop.png and C-02_desktop.png
  if (resolvedVariant === "desktop") {
    return (
      <article className="flex min-w-0 flex-col justify-between rounded-card border-[1.5px] border-border bg-card p-4 shadow-soft transition hover:border-blue">
        <Link href={`/w/${worker.id}`} className="flex items-start gap-3">
          <WorkerAvatar
            src={worker.photo}
            alt={worker.name}
            className="h-[96px] w-[80px] rounded-xl border border-border/60"
            sizes="88px"
          />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-start justify-between gap-1.5">
              <h3 className="line-clamp-1 text-[16px] font-bold leading-snug text-navy">
                {worker.name}
              </h3>
              {worker.verified && (
                <span
                  aria-label={t("common.verified")}
                  title={t("common.verified")}
                  className="shrink-0 text-green"
                >
                  <ShieldCheck size={20} className="fill-green text-white" />
                </span>
              )}
            </div>
            <p className="truncate text-[14px] font-medium text-main">
              {categoryText}
            </p>
            <p className="flex items-center gap-1 text-[13px] font-semibold text-navy">
              <Star size={14} className="shrink-0 fill-amber text-amber" />
              <span className="truncate">{ratingText}</span>
            </p>
            <p className="flex items-center gap-1 truncate text-[13px] text-helper">
              <MapPin size={13} className="shrink-0 text-blue" />
              <span className="truncate">{localityText}</span>
            </p>
          </div>
        </Link>
        <div className="mt-3.5 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onCall}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-green px-2 text-[13px] font-semibold text-white transition hover:brightness-95"
          >
            <Phone size={15} />
            {t("common.call")}
          </button>
          <button
            type="button"
            onClick={onWhatsApp}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-green bg-card px-2 text-[13px] font-semibold text-green transition hover:bg-green-light"
          >
            <MessageCircle size={15} />
            {t("common.whatsapp")}
          </button>
        </div>
      </article>
    );
  }

  // C-02 Mobile 2-column vertical card matching C-02.png
  return (
    <article className="flex min-w-0 flex-col rounded-card border-[1.5px] border-border bg-card p-2.5 shadow-soft transition hover:border-blue">
      <Link href={`/w/${worker.id}`} className="block flex-1">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-navy">
          <span
            className={`h-2 w-2 rounded-full ${
              worker.available ? "bg-green" : "bg-helper"
            }`}
          />
          <span className="truncate">
            {worker.available
              ? t("common.availableNow")
              : t("common.availableToday")}
          </span>
        </div>

        <WorkerAvatar
          src={worker.photo}
          alt={worker.name}
          className="aspect-[4/3.6] w-full rounded-xl"
          sizes="(min-width:768px) 220px, 45vw"
        />

        <div className="mt-2.5 space-y-0.5">
          <h3 className="truncate text-[15px] font-bold text-navy">
            {worker.name}
          </h3>
          <p className="flex items-center gap-1 truncate text-[12px] text-main">
            <Wrench size={12} className="shrink-0 text-navy" />
            <span className="truncate">{categoryText}</span>
          </p>
          <p className="flex items-center gap-1 truncate text-[12px] text-helper">
            <MapPin size={12} className="shrink-0 text-navy" />
            <span className="truncate">{localityText}</span>
          </p>
          <p className="flex items-center gap-1 truncate text-[12px] text-helper">
            <BriefcaseBusiness size={12} className="shrink-0 text-navy" />
            <span className="truncate">
              {t("common.yearsExp", { n: worker.years })}
            </span>
          </p>
          <p className="flex items-center gap-1 text-[12px] font-semibold text-navy">
            <Star size={13} className="shrink-0 fill-amber text-amber" />
            <span className="truncate">{ratingText}</span>
          </p>
        </div>

        {worker.verified && (
          <div className="mt-2 flex justify-end">
            <span className="inline-flex items-center gap-1 rounded-full bg-green-light px-2 py-0.5 text-[11px] font-semibold text-green">
              <ShieldCheck size={12} />
              {t("common.verified")}
            </span>
          </div>
        )}
      </Link>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={onCall}
          className="inline-flex min-h-9 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-green px-1.5 text-[11px] font-semibold text-white transition hover:brightness-95"
        >
          <Phone size={11} className="shrink-0" />
          <span>{t("common.call")}</span>
        </button>
        <button
          type="button"
          onClick={onWhatsApp}
          className="inline-flex min-h-9 items-center justify-center gap-0.5 whitespace-nowrap rounded-full bg-green px-1 text-[10.5px] font-semibold text-white transition hover:brightness-95"
        >
          <MessageCircle size={11} className="shrink-0" />
          <span>{t("common.whatsapp")}</span>
        </button>
      </div>
    </article>
  );
}
