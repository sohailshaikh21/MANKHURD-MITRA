import type { ReactNode } from "react";
import Navbar from "@/components/layout/Navbar";
import BottomNav from "@/components/layout/BottomNav";

export default function CustomerShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF]">
      <Navbar />
      <main className="mx-auto max-w-[1200px] px-4 pb-28 pt-6 md:px-6 md:pb-12">
        {children}
      </main>
      <BottomNav kind="customer" />
    </div>
  );
}
