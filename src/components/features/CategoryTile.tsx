"use client";

import Link from "next/link";
import {
  Wrench,
  Lightbulb,
  Flame,
  Hammer,
  PaintRoller,
  BrickWall,
  AirVent,
  Home,
  HardHat,
  Truck,
  MoreHorizontal,
} from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";

const ICON_MAP = {
  plumber: Wrench,
  electrician: Lightbulb,
  welder: Flame,
  carpenter: Hammer,
  painter: PaintRoller,
  mason: BrickWall,
  "ac-repair": AirVent,
  "house-helper": Home,
  labour: HardHat,
  shifting: Truck,
  other: MoreHorizontal,
} as const;

export default function CategoryTile({
  slug,
  compact = false,
}: {
  slug: string;
  index?: number;
  compact?: boolean;
}) {
  const t = useT();
  const Icon =
    ICON_MAP[slug as keyof typeof ICON_MAP] ?? MoreHorizontal;

  return (
    <Link
      href={`/c/${slug}`}
      className={`group flex flex-col items-center justify-center rounded-card border-[1.5px] border-border bg-card text-center shadow-soft transition hover:border-blue hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue ${
        compact
          ? "min-h-[78px] gap-1.5 px-1 py-2 sm:min-h-[88px]"
          : "min-h-[84px] gap-1.5 px-1.5 py-2.5 sm:min-h-[96px] md:min-h-[104px] md:gap-2 md:px-3 md:py-4"
      }`}
    >
      <Icon
        size={compact ? 22 : 28}
        strokeWidth={2}
        className="text-blue transition group-hover:text-navy md:h-8 md:w-8"
      />
      <span
        className={`line-clamp-2 font-semibold leading-tight text-navy ${
          compact ? "text-[11px]" : "text-[11px] sm:text-xs md:text-[15px]"
        }`}
      >
        {t(`category.${slug}`)}
      </span>
    </Link>
  );
}
