import type { ReactNode } from "react";
import { BrandLogo } from "@/components/layout/AuthShell";
import Stepper from "@/components/ui/Stepper";

export default function WizardShell({
  children,
  step,
}: {
  children: ReactNode;
  step: number;
}) {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-[#EAF2FB] to-[#F7FAFF] px-4 py-5 md:flex md:items-center md:justify-center md:px-8 md:py-10">
      <div className="mx-auto w-full max-w-[720px]">
        <div className="mb-5 md:absolute md:left-8 md:top-7">
          <BrandLogo compact />
        </div>
        <section className="rounded-card border border-border bg-card p-5 shadow-soft sm:p-8 md:mt-8">
          <Stepper current={step} />
          {children}
        </section>
      </div>
    </main>
  );
}
