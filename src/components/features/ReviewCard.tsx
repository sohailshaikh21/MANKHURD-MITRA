"use client";

import Image from "next/image";
import { Star, UserRound } from "lucide-react";

export default function ReviewCard({
  name,
  comment,
  rating,
  photo,
  timeAgo,
}: {
  name: string;
  comment: string;
  rating: number;
  photo?: string;
  timeAgo?: string;
}) {
  return (
    <article className="rounded-card border-[1.5px] border-border bg-card p-4 shadow-soft">
      <div className="flex items-start gap-3">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-chip text-blue">
          {photo ? (
            <Image
              src={photo}
              alt={name}
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          ) : (
            <UserRound size={22} strokeWidth={1.7} />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-[15px] font-bold text-navy">{name}</p>
            {timeAgo && (
              <span className="shrink-0 text-[13px] text-helper">
                {timeAgo}
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < Math.round(rating)
                      ? "fill-amber text-amber"
                      : "text-border"
                  }
                />
              ))}
            </div>
            <span className="text-[13px] font-semibold text-navy">
              {rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-2.5 text-[14px] leading-relaxed text-main">{comment}</p>
    </article>
  );
}
