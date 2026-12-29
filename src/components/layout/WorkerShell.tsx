"use client";

import type { ReactNode } from "react";
import Sidebar from "@/components/layout/Sidebar";
import BottomNav from "@/components/layout/BottomNav";

export default function WorkerShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF] md:flex">
      <Sidebar kind="worker" />
      <main className="mx-auto w-full max-w-[900px] px-4 pb-28 pt-5 md:mx-0 md:px-8 md:pb-10 md:pt-8">
        {children}
      </main>
      <BottomNav kind="worker" />
    </div>
  );
}
