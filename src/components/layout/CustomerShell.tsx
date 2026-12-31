import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";

export function CustomerWaveBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    >
      <defs>
        <linearGradient id="mmCustomerBgGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EAF2FB" />
          <stop offset="52%" stopColor="#F2F7FE" />
          <stop offset="100%" stopColor="#F7FAFF" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#mmCustomerBgGrad)" />
      {/* Faint top wave ribbon */}
      <path
        d="M-80 190C190 55 410 265 730 110C1020 -30 1200 105 1520 -10V-40H-80Z"
        fill="#CFE4FB"
        opacity="0.52"
      />
      {/* Faint mid sweeping wave */}
      <path
        d="M-60 410C260 235 510 475 840 295C1130 135 1295 275 1520 185V455C1210 565 985 400 695 545C425 680 185 520 -60 615Z"
        fill="#D9ECFD"
        opacity="0.46"
      />
      {/* Faint lower wave */}
      <path
        d="M-40 675C275 535 560 735 870 595C1150 470 1325 610 1520 530V940H-40Z"
        fill="#C9E1F9"
        opacity="0.38"
      />
    </svg>
  );
}

export default function CustomerShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
      <CustomerWaveBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar />
        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-28 pt-5 md:px-6 md:pb-12 md:pt-6">
          {children}
        </main>
        <BottomNav kind="customer" />
      </div>
    </div>
  );
}
