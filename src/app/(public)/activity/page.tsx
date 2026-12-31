"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar, Clock, Phone, Star, UserRound, Wrench } from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useT } from "@/components/layout/LanguageProvider";
import {
  findMockWorker,
  mockActivity,
} from "@/components/features/mock-customer-data";

export default function ActivityPage() {
  const t = useT();

  return (
    <CustomerShell>
      <div className="mx-auto max-w-[960px]">
        <div className="mb-4 flex items-center gap-2.5 rounded-card border-[1.5px] border-border bg-card px-4 py-3 shadow-soft">
          <Clock size={22} className="text-blue" />
          <h1 className="text-[22px] font-bold text-navy md:text-[26px]">
            {t("activity.title")}
          </h1>
        </div>

        {mockActivity.length === 0 ? (
          <div className="rounded-card border-[1.5px] border-border bg-card px-6 py-12 text-center shadow-soft">
            <p className="text-[15px] font-medium text-helper">
              {t("activity.empty")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 md:gap-4">
            {mockActivity.map((item) => {
              const worker = findMockWorker(item.workerId);
              if (!worker) return null;
              const dt = new Date(item.contactedAt);
              const dateLabel = dt.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              });
              const timeLabel = dt.toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
              });
              const rated = !!item.ratedAt;

              return (
                <article
                  key={`${item.workerId}-${item.contactedAt}`}
                  className="rounded-card border-[1.5px] border-border bg-card p-3.5 shadow-soft"
                >
                  <div className="flex gap-3">
                    <div className="relative h-24 w-[82px] shrink-0 overflow-hidden rounded-xl bg-chip">
                      {worker.photo ? (
                        <Image
                          src={worker.photo}
                          alt={worker.name}
                          fill
                          sizes="82px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-helper">
                          <UserRound size={32} strokeWidth={1.6} />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="truncate text-[17px] font-bold text-navy">
                          {worker.name}
                        </h2>
                        {rated && (
                          <span className="shrink-0 rounded-full bg-green-light px-2.5 py-0.5 text-[11px] font-semibold text-green">
                            {t("activity.rated")}
                          </span>
                        )}
                      </div>
                      <p className="flex items-center gap-1.5 text-[13px] text-main">
                        <Wrench size={13} className="text-navy" />
                        <span>{t(`category.${worker.category}`)}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[12px] text-helper">
                        <Calendar size={13} className="text-navy" />
                        <span>{dateLabel}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-[12px] text-helper">
                        <Clock size={13} className="text-navy" />
                        <span>{timeLabel}</span>
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/w/${worker.id}`}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full border-[1.5px] border-navy/70 bg-card text-[13px] font-bold text-navy hover:bg-chip"
                    >
                      <Phone size={14} />
                      {t("activity.callAgain")}
                    </Link>
                    <Link
                      href={`/review/${worker.id}`}
                      className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-full bg-orange text-[13px] font-bold text-navy transition hover:brightness-95"
                    >
                      <Star size={14} />
                      {t("activity.rate")}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </CustomerShell>
  );
}
