"use client";

import Link from "next/link";
import AuthShell, {
  BrandLogo,
  BottomWaveBar,
  SkylineArt,
} from "@/components/layout/AuthShell";
import Button from "@/components/ui/Button";
import { useT } from "@/components/layout/LanguageProvider";

export default function WelcomePage() {
  const t = useT();

  return (
    <>
      {/* Mobile (<768px): Exact S-01 full-bleed splash matching docs/screens/S-01.png */}
      <main className="relative min-h-screen w-full overflow-x-clip bg-gradient-to-br from-[#EAF2FB] via-[#F7FAFF] to-[#E6F1FC] md:hidden">
        {/* Soft blue curved wave shapes across backdrop */}
        <svg
          viewBox="0 0 430 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 h-full w-full"
        >
          <path
            d="M-40 165C85 38 188 228 330 85C410 6 450 58 470 16V-20H-40Z"
            fill="#CBE2FA"
            opacity="0.62"
          />
          <path
            d="M-30 395C95 255 215 435 348 285C415 205 450 245 470 225V465C360 550 230 390 120 515C40 595 -10 535 -30 565Z"
            fill="#D6E9FC"
            opacity="0.54"
          />
          <path
            d="M-30 620C100 520 240 670 360 575C420 525 450 555 470 540V920H-30Z"
            fill="#C7E0F8"
            opacity="0.4"
          />
        </svg>

        <div className="relative z-10 flex min-h-screen flex-col items-center justify-between">
          {/* Huge centered logo icon + huge stacked wordmark + tagline + orange swoosh */}
          <div className="flex flex-1 flex-col items-center justify-center px-6 pb-2 pt-14">
            <BrandLogo
              stacked
              size="lg"
              showTagline
              taglineDivider={false}
              swooshBelowTagline
            />
          </div>

          {/* Full-bleed skyline/metro/lake + wave footer + Get Started pill with 24px side margin */}
          <div className="relative mt-auto w-full">
            <SkylineArt variant="hero" className="-mb-12" />
            <div className="absolute inset-x-0 bottom-[62px] z-20 px-6">
              <div className="mx-auto max-w-[310px]">
                <Link href="/language" className="block w-full">
                  <Button
                    fullWidth
                    className="h-[56px] text-[18px] font-bold shadow-[0_10px_24px_rgba(255,163,26,0.45)]"
                  >
                    {t("common.getStarted")}
                  </Button>
                </Link>
              </div>
            </div>
            <BottomWaveBar className="relative z-10 h-14" />
          </div>
        </div>
      </main>

      {/* Desktop (>=768px): Pattern P1 split screen — right card max 440px, NO duplicate skyline */}
      <div className="hidden md:block">
        <AuthShell variant="welcome">
          <div className="flex flex-col items-center space-y-8 py-6 text-center">
            <div className="space-y-3">
              <h1 className="font-poppins text-[32px] font-bold leading-tight tracking-[-0.02em] text-navy">
                Mankhurd <span className="text-orange">Mitra</span>
              </h1>
              <p className="text-[16px] font-medium text-helper">
                {t("app.tagline")}
              </p>
            </div>
            <Link href="/language" className="w-full">
              <Button fullWidth className="h-[52px] text-[18px] font-semibold md:h-[54px]">
                {t("common.getStarted")}
              </Button>
            </Link>
          </div>
        </AuthShell>
      </div>
    </>
  );
}
