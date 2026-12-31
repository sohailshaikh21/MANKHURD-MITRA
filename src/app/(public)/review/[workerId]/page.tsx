"use client";

import Image from "next/image";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  Clock,
  IndianRupee,
  Pencil,
  Star,
  ThumbsUp,
  UserRound,
} from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useT } from "@/components/layout/LanguageProvider";
import ReportSheet from "@/components/features/ReportSheet";
import { findMockWorker } from "@/components/features/mock-customer-data";

export default function ReviewPage() {
  const t = useT();
  const { workerId } = useParams<{ workerId: string }>();
  const router = useRouter();
  const worker = findMockWorker(workerId);

  const [stars, setStars] = useState(4);
  const [tags, setTags] = useState<string[]>([]);
  const [comment, setComment] = useState("");
  const [error, setError] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const tagOptions = [
    { key: "review.tag1", icon: Clock },
    { key: "review.tag2", icon: ThumbsUp },
    { key: "review.tag3", icon: IndianRupee },
  ] as const;

  const toggleTag = (k: string) =>
    setTags((prev) =>
      prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]
    );

  return (
    <CustomerShell>
      <div className="mx-auto max-w-[500px] py-2 md:py-6">
        <section className="rounded-card border-[1.5px] border-border bg-card p-5 shadow-soft md:p-6">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-border/60 bg-chip">
            {worker?.photo ? (
              <Image
                src={worker.photo}
                alt={worker.name}
                fill
                priority
                sizes="(min-width:640px) 452px, 92vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-blue">
                <UserRound size={64} strokeWidth={1.5} />
              </div>
            )}
          </div>

          <h1 className="mt-4 text-center text-[24px] font-bold text-navy">
            {worker?.name ?? t("review.title")}
          </h1>

          {/* 5 big tappable stars */}
          <div className="mt-4 flex justify-center gap-2.5">
            {Array.from({ length: 5 }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setStars(i + 1);
                  setError(false);
                }}
                aria-label={`${i + 1}`}
                className="p-1 transition hover:scale-110"
              >
                <Star
                  size={36}
                  className={
                    i < stars
                      ? "fill-amber text-amber"
                      : "text-border"
                  }
                />
              </button>
            ))}
          </div>

          {error && (
            <p role="alert" className="mt-2 text-center text-sm font-medium text-red">
              {t("review.chooseStars")}
            </p>
          )}

          {/* Tag chips with icons matching C-06.png */}
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {tagOptions.map(({ key, icon: Icon }) => {
              const active = tags.includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTag(key)}
                  className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold transition ${
                    active
                      ? "bg-navy text-white"
                      : "bg-chip text-navy hover:bg-border/60"
                  }`}
                >
                  <Icon size={14} />
                  <span>{t(key)}</span>
                </button>
              );
            })}
          </div>

          {/* Comment input with pencil icon */}
          <div className="mt-5 flex items-start gap-2.5 rounded-input border-[1.5px] border-border bg-card px-3.5 py-3 focus-within:border-blue">
            <Pencil size={18} className="mt-0.5 shrink-0 text-navy" />
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value.slice(0, 300))}
              maxLength={300}
              placeholder={t("review.comment")}
              aria-label={t("review.comment")}
              rows={2}
              className="min-w-0 flex-1 resize-none bg-transparent text-[15px] text-main outline-none placeholder:text-helper"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (stars < 1) {
                setError(true);
                return;
              }
              router.push("/activity");
            }}
            className="mt-5 min-h-[52px] w-full rounded-full bg-orange text-[17px] font-bold text-navy shadow-soft transition hover:brightness-95"
          >
            {t("common.submit")}
          </button>

          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="mt-3 block w-full py-1.5 text-center text-[14px] font-semibold text-blue underline underline-offset-2"
          >
            {t("review.report")}
          </button>
        </section>
      </div>

      <ReportSheet
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onSubmit={() => setReportOpen(false)}
      />
    </CustomerShell>
  );
}
