"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { useT } from "@/components/layout/LanguageProvider";

/**
 * Mankhurd Mitra app icon:
 * Navy rounded-square badge, plump orange heart-pin shape,
 * smooth white left silhouette, right white worker silhouette
 * with yellow hard hat, top ridge, wide brim, two dot eyes, and overall strap.
 */
function AppIcon({ className = "h-16 w-16" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="Mankhurd Mitra logo"
    >
      {/* Navy rounded-square badge (#0A2A6B exact token) */}
      <rect x="0" y="0" width="100" height="100" rx="26" fill="#0A2A6B" />

      {/* Plump orange heart-pin shape (#FFA31A exact token) */}
      <path
        d="M50 86.5C50 86.5 18 62 18 41C18 25.5 29.4 16.5 42.8 16.5C46.5 16.5 48.6 17.8 50 19.6C51.4 17.8 53.5 16.5 57.2 16.5C70.6 16.5 82 25.5 82 41C82 62 50 86.5 50 86.5Z"
        fill="#FFA31A"
      />

      <g clipPath="url(#mmPinClip)">
        {/* Left person: clean solid white silhouette (no dark outline) */}
        <circle cx="37.8" cy="41.2" r="9.8" fill="#FFFFFF" />
        <path
          d="M20 65C21.2 53.8 28 49 37.8 49C45.8 49 51.8 52.5 54 59.5V66H20V65Z"
          fill="#FFFFFF"
        />

        {/* Right person (worker): crisp white shoulders with navy outline & overall strap */}
        <path
          d="M44.2 65C45.5 54.5 52.2 50 61.5 50C70.8 50 77.5 54.5 78.8 65V66H44.2V65Z"
          fill="#FFFFFF"
          stroke="#0A2A6B"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M51.4 53.2L56.2 64.5"
          stroke="#0A2A6B"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Worker head */}
        <circle
          cx="61.5"
          cy="41.2"
          r="10.2"
          fill="#FFFFFF"
          stroke="#0A2A6B"
          strokeWidth="2.1"
        />
        {/* Two minimal navy dot eyes */}
        <circle cx="57.9" cy="42.5" r="1.7" fill="#0A2A6B" />
        <circle cx="65.1" cy="42.5" r="1.7" fill="#0A2A6B" />
      </g>

      {/* Worker yellow hard hat (#FFC83D) with curved crown, ridge & brim */}
      <path
        d="M49 35.6C49 27.2 54.5 22.4 61.5 22.4C68.5 22.4 74 27.2 74 35.6H49Z"
        fill="#FFD22E"
        stroke="#0A2A6B"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Top center ridge */}
      <path
        d="M58.6 20.9C58.6 19.9 59.5 19.4 61.5 19.4C63.5 19.4 64.4 19.9 64.4 20.9V27.6H58.6V20.9Z"
        fill="#FFE252"
        stroke="#0A2A6B"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Hat brim */}
      <path
        d="M45.8 35.7H77.2C78.4 35.7 79.1 36.6 78.8 37.8C78.5 38.9 77.6 39.5 76.2 39.5H46.8C45.4 39.5 44.5 38.9 44.2 37.8C43.9 36.6 44.6 35.7 45.8 35.7Z"
        fill="#FFC83D"
        stroke="#0A2A6B"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />

      <defs>
        <clipPath id="mmPinClip">
          <path d="M50 86.5C50 86.5 18 62 18 41C18 25.5 29.4 16.5 42.8 16.5C46.5 16.5 48.6 17.8 50 19.6C51.4 17.8 53.5 16.5 57.2 16.5C70.6 16.5 82 25.5 82 41C82 62 50 86.5 50 86.5Z" />
        </clipPath>
      </defs>
    </svg>
  );
}

function MitraSwoosh({ className = "h-3 w-28" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 20"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M4 15.5C46 3.5 112 2.2 176 11.2C116 7.8 50 10.2 7.5 18.8C3.2 19.6 1.5 16.4 4 15.5Z"
        fill="#FFA31A"
      />
    </svg>
  );
}

export function BrandLogo({
  compact = false,
  inverted = false,
  stacked = false,
  size = "md",
  showTagline = false,
  taglineDivider = true,
  swooshBelowTagline = false,
}: {
  compact?: boolean;
  inverted?: boolean;
  stacked?: boolean;
  size?: "md" | "lg";
  showTagline?: boolean;
  taglineDivider?: boolean;
  swooshBelowTagline?: boolean;
}) {
  const t = useT();

  if (stacked) {
    const iconCls =
      size === "lg"
        ? "h-[176px] w-[176px] drop-shadow-[0_14px_30px_rgba(10,42,107,0.18)] md:h-[146px] md:w-[146px] lg:h-[164px] lg:w-[164px]"
        : "h-[90px] w-[90px] drop-shadow-[0_8px_18px_rgba(10,42,107,0.14)] md:h-[126px] md:w-[126px] lg:h-[154px] lg:w-[154px]";
    const mankhurdCls =
      size === "lg"
        ? "text-[54px] font-bold leading-[0.98] tracking-[-0.025em] md:text-[44px] lg:text-[52px]"
        : "text-[34px] font-bold leading-[1.0] tracking-[-0.02em] md:text-[42px] lg:text-[50px]";
    const mitraCls =
      size === "lg"
        ? "text-[56px] font-bold leading-[0.98] tracking-[-0.02em] md:text-[46px] lg:text-[54px]"
        : "text-[36px] font-bold leading-[1.0] tracking-[-0.02em] md:text-[44px] lg:text-[52px]";

    return (
      <div className="flex w-full flex-col items-center text-center">
        <Link
          href="/welcome"
          aria-label="Mankhurd Mitra"
          className="inline-flex flex-col items-center"
        >
          <AppIcon className={iconCls} />
          <div className={size === "lg" ? "mt-6" : "mt-2.5 md:mt-4"}>
            <span
              className={`block font-poppins ${mankhurdCls} ${
                inverted ? "text-white" : "text-navy"
              }`}
            >
              Mankhurd
            </span>
            <span
              className={`relative mx-auto block w-fit font-poppins ${mitraCls} text-orange`}
            >
              Mitra
              {!swooshBelowTagline && (
                <MitraSwoosh className="pointer-events-none absolute -bottom-2 -right-3 h-2.5 w-[124%]" />
              )}
            </span>
          </div>
        </Link>

        {showTagline && (
          <div
            className={
              swooshBelowTagline
                ? "mt-3.5 flex flex-col items-center"
                : "mt-4 w-full max-w-[360px]"
            }
          >
            {taglineDivider && !swooshBelowTagline ? (
              <div className="flex items-center justify-center gap-3">
                <span
                  className="h-[1px] flex-1 bg-[#4B6B94]/70"
                  aria-hidden="true"
                />
                <p
                  className={`shrink-0 font-poppins text-[15px] font-semibold tracking-[-0.01em] md:text-[16px] lg:text-[18px] ${
                    inverted ? "text-white/95" : "text-navy"
                  }`}
                >
                  {t("app.tagline")}
                </p>
                <span
                  className="h-[1px] flex-1 bg-[#4B6B94]/70"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <p
                className={`font-poppins font-semibold tracking-[-0.01em] ${
                  size === "lg" ? "text-[22px] md:text-[20px]" : "text-[16px]"
                } ${inverted ? "text-white/95" : "text-navy"}`}
              >
                {t("app.tagline")}
              </p>
            )}
            {swooshBelowTagline && (
              <div className="mt-2.5 flex w-full justify-end pr-1">
                <MitraSwoosh className="h-4 w-44 -rotate-3" />
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <Link
      href="/welcome"
      aria-label="Mankhurd Mitra"
      className="inline-flex items-center gap-2.5"
    >
      <AppIcon
        className={compact ? "h-11 w-11 shrink-0" : "h-14 w-14 shrink-0"}
      />
      <span className="leading-none">
        <span
          className={`block font-poppins font-bold ${
            compact ? "text-[18px]" : "text-[22px]"
          } ${inverted ? "text-white" : "text-navy"}`}
        >
          Mankhurd
        </span>
        <span
          className={`relative mt-0.5 block w-fit font-poppins font-bold text-orange ${
            compact ? "text-[20px]" : "text-[24px]"
          }`}
        >
          Mitra
          <MitraSwoosh className="pointer-events-none absolute -bottom-1 left-0 h-1.5 w-full" />
        </span>
      </span>
    </Link>
  );
}

/**
 * Full-bleed Mankhurd skyline illustration anchored edge-to-edge.
 * Deep feathered top mask dissolves the JPEG sky seamlessly into the wavy blue background
 * so there is zero rectangular box, seam, white gap, or horizontal cut.
 */
export function SkylineArt({
  variant = "compact",
  className = "",
}: {
  variant?: "hero" | "compact";
  className?: string;
}) {
  const src =
    variant === "hero"
      ? "/images/mankhurd-skyline-hero.jpg"
      : "/images/mankhurd-skyline.jpg";

  return (
    <div
      className={`relative w-full overflow-hidden ${
        variant === "hero" ? "aspect-[16/9]" : "aspect-[16/5.6]"
      } ${className}`}
    >
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        priority
        sizes="(min-width:768px) 42vw, 100vw"
        className="select-none object-cover object-bottom"
        style={{
          maskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.12) 10%, rgba(0,0,0,0.58) 24%, rgba(0,0,0,0.92) 36%, black 48%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.12) 10%, rgba(0,0,0,0.58) 24%, rgba(0,0,0,0.92) 36%, black 48%, black 100%)",
        }}
      />
    </div>
  );
}

/**
 * Signature curved orange (#FFA31A) + deep navy (#0A2A6B) wave footer bar,
 * flush to left, right, and bottom edges.
 */
export function BottomWaveBar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 900 116"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full ${className}`}
    >
      {/* Golden-orange ribbon rising on the left */}
      <path
        d="M0 0C145 64 300 98 475 94C640 90 768 52 900 68V116H0V0Z"
        fill="#FFA31A"
      />
      {/* Deep navy wave filling the bottom edge */}
      <path
        d="M0 36C155 84 328 102 510 88C680 74 798 46 900 64V116H0V36Z"
        fill="#0A2A6B"
      />
    </svg>
  );
}

function WaveBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="mmBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAF2FB" />
          <stop offset="50%" stopColor="#F7FAFF" />
          <stop offset="100%" stopColor="#E6F1FC" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#mmBgGrad)" />
      {/* Soft top-left diagonal light-blue wave */}
      <path
        d="M-80 220C180 65 370 300 700 120C990 -40 1180 115 1520 -15V-40H-80Z"
        fill="#CBE2FA"
        opacity="0.62"
      />
      {/* Mid curved ribbon blob */}
      <path
        d="M-60 405C240 225 495 480 820 290C1110 125 1280 285 1520 180V465C1220 570 980 395 695 540C420 680 180 515 -60 610Z"
        fill="#D6E9FC"
        opacity="0.56"
      />
      {/* Soft lower wave */}
      <path
        d="M-40 650C275 510 545 720 850 580C1145 445 1320 600 1520 515V940H-40Z"
        fill="#C7E0F8"
        opacity="0.46"
      />
    </svg>
  );
}

export default function AuthShell({
  children,
  showBrandButton,
  variant = "default",
  cardClassName = "",
  cardlessOnDesktop = false,
  contentMaxWidth = "max-w-[440px]",
}: {
  children: ReactNode;
  showBrandButton?: ReactNode;
  variant?: "default" | "welcome";
  cardClassName?: string;
  cardlessOnDesktop?: boolean;
  contentMaxWidth?: string;
}) {
  const isWelcome = variant === "welcome";

  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <WaveBackdrop />

      <div className="relative z-10 flex min-h-screen w-full flex-col md:flex-row">
        {/* Left ~40% brand panel (desktop >=768px P1 split screen; mobile top header)
            NO horizontal padding on this section so SkylineArt + BottomWaveBar are 100% full-bleed! */}
        <section
          className={`relative flex flex-col items-center overflow-hidden md:min-h-screen md:w-[40%] md:shrink-0 md:justify-between md:border-r md:border-[#8BB3E4]/70 ${
            isWelcome
              ? "justify-center pb-4 pt-12 md:pb-0 md:pt-12"
              : "justify-start pb-2 pt-6 md:pb-0 md:pt-12"
          }`}
        >
          <div className="relative z-10 w-full px-6">
            <BrandLogo
              stacked
              size={isWelcome ? "lg" : "md"}
              showTagline
              taglineDivider
              swooshBelowTagline={false}
            />
            {showBrandButton && (
              <div className="mt-5 flex justify-center">{showBrandButton}</div>
            )}
          </div>

          {/* Desktop left-panel full-bleed skyline + wave footer flush edge-to-edge */}
          <div className="relative z-0 mt-auto hidden w-full md:block">
            <SkylineArt variant="hero" className="-mb-14 lg:-mb-16" />
            <BottomWaveBar className="relative z-10 h-16 lg:h-[74px]" />
          </div>
        </section>

        {/* Right ~60% content panel */}
        <section
          className={`relative z-10 flex flex-1 flex-col items-center justify-center px-6 md:min-h-screen md:px-6 md:py-10 lg:px-10 ${
            isWelcome ? "pb-6 pt-2" : "pb-4 pt-2"
          }`}
        >
          <div
            className={`w-full ${contentMaxWidth} ${
              cardlessOnDesktop
                ? ""
                : "md:rounded-card md:border-[1.5px] md:border-border md:bg-card md:p-8 md:shadow-soft lg:p-9"
            } ${cardClassName}`}
          >
            {children}
          </div>
        </section>

        {/* Mobile full-bleed skyline + curved orange/navy wave footer flush edge-to-edge */}
        <div className="relative z-0 mt-auto w-full shrink-0 md:hidden">
          <SkylineArt
            variant={isWelcome ? "hero" : "compact"}
            className={isWelcome ? "-mb-11" : "-mb-10"}
          />
          <BottomWaveBar className="relative z-10 h-14" />
        </div>
      </div>
    </main>
  );
}
