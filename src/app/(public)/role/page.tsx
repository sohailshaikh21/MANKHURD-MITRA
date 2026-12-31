"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { UserRound } from "lucide-react";
import AuthShell from "@/components/layout/AuthShell";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { useT } from "@/components/layout/LanguageProvider";

function RolePhoto({
  src,
  alt,
  className = "",
  sizes,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative shrink-0 overflow-hidden bg-chip ${className}`}>
      {failed ? (
        <div className="flex h-full w-full items-center justify-center bg-chip text-helper">
          <UserRound size={56} strokeWidth={1.5} />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          onError={() => setFailed(true)}
          className="object-cover object-top"
          sizes={sizes}
        />
      )}
    </div>
  );
}

export default function RolePage() {
  const router = useRouter();
  const t = useT();

  const choose = (role: "customer" | "worker") => {
    document.cookie = `mm_role=${role}; path=/; max-age=31536000; SameSite=Lax`;
    router.push(role === "customer" ? "/" : "/login");
  };

  return (
    <AuthShell cardlessOnDesktop contentMaxWidth="max-w-[900px]">
      <div className="space-y-5 md:space-y-8">
        <h1 className="text-center text-[28px] font-bold tracking-[-0.02em] text-navy md:text-[34px] lg:text-[42px]">
          {t("role.title")}
        </h1>

        {/* Mobile (<768px): two stacked horizontal cards (photo left, divider, role title + orange button right)
            Desktop (>=768px): matches docs/screens/desktop/S-03_desktop.png — two tall vertical cards up to ~430px wide side by side */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5 xl:gap-8">
          {/* Customer card */}
          <Card className="mx-auto flex w-full flex-row items-center gap-3.5 rounded-[20px] border-[1.5px] border-[#5D90D1] bg-white p-3 md:max-w-[430px] md:flex-col md:justify-between md:gap-2.5 md:rounded-[24px] md:border-[2px] md:border-[#8AB6E8] md:p-4 lg:p-5">
            <h2 className="hidden text-center text-[22px] font-bold text-navy md:block lg:text-[28px]">
              {t("role.customer")}
            </h2>

            <RolePhoto
              src="/images/priya-sharma.jpg"
              alt={t("role.customer")}
              className="h-[112px] w-[112px] rounded-[14px] md:aspect-[4/5] md:h-auto md:w-full md:rounded-[16px]"
              sizes="(min-width:1280px) 380px, (min-width:768px) 280px, 112px"
            />

            <div
              aria-hidden="true"
              className="my-1 w-px self-stretch bg-navy/25 md:hidden"
            />

            <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2.5 md:w-full md:flex-none">
              <h2 className="text-center text-[21px] font-bold leading-tight text-navy md:hidden">
                {t("role.customer")}
              </h2>
              <Button
                fullWidth
                onClick={() => choose("customer")}
                className="min-h-[48px] min-w-0 px-3 text-[15px] font-semibold leading-tight md:min-h-[46px] md:px-2 md:text-[13px] lg:min-h-[52px] lg:text-[16px] xl:text-[18px]"
              >
                {t("role.customerBtn")}
              </Button>
            </div>
          </Card>

          {/* Worker card */}
          <Card className="mx-auto flex w-full flex-row items-center gap-3.5 rounded-[20px] border-[1.5px] border-[#5D90D1] bg-white p-3 md:max-w-[430px] md:flex-col md:justify-between md:gap-2.5 md:rounded-[24px] md:border-[2px] md:border-[#8AB6E8] md:p-4 lg:p-5">
            <h2 className="hidden text-center text-[22px] font-bold text-navy md:block lg:text-[28px]">
              {t("role.worker")}
            </h2>

            <RolePhoto
              src="/images/ramesh-shaikh.jpg"
              alt={t("role.worker")}
              className="h-[112px] w-[112px] rounded-[14px] md:aspect-[4/5] md:h-auto md:w-full md:rounded-[16px]"
              sizes="(min-width:1280px) 380px, (min-width:768px) 280px, 112px"
            />

            <div
              aria-hidden="true"
              className="my-1 w-px self-stretch bg-navy/25 md:hidden"
            />

            <div className="flex min-w-0 flex-1 flex-col items-center justify-center gap-2.5 md:w-full md:flex-none">
              <h2 className="text-center text-[21px] font-bold leading-tight text-navy md:hidden">
                {t("role.worker")}
              </h2>
              <Button
                fullWidth
                onClick={() => choose("worker")}
                className="min-h-[48px] min-w-0 px-3 text-[15px] font-semibold leading-tight md:min-h-[46px] md:px-2 md:text-[13px] lg:min-h-[52px] lg:text-[16px] xl:text-[18px]"
              >
                {t("role.workerBtn")}
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </AuthShell>
  );
}
