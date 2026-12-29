"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogOut } from "lucide-react";
import Sidebar from "@/components/layout/Sidebar";
import { BrandLogo } from "@/components/layout/AuthShell";
import { useT } from "@/components/layout/LanguageProvider";

const ADMIN_DRAWER_LINKS = [
  { href: "/admin", key: "admin.dashboard" },
  { href: "/admin/pending", key: "admin.pending" },
  { href: "/admin/workers", key: "admin.allWorkers" },
  { href: "/admin/reviews", key: "admin.reviewsReports" },
  { href: "/admin/categories", key: "admin.catLoc" },
  { href: "/admin/settings", key: "admin.settings" },
] as const;

export default function AdminShell({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  const [open, setOpen] = useState(false);
  const t = useT();
  const heading = title ?? t("admin.dashboard");

  return (
    <div className="min-h-screen bg-[#F7FAFF] md:flex">
      <Sidebar kind="admin" />
      <div className="min-w-0 flex-1">
        <header className="flex h-[68px] items-center justify-between border-b border-border bg-white px-4 md:px-8">
          <button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-navy md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
          <h1 className="text-xl font-semibold text-navy">{heading}</h1>
          <Link
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex items-center gap-2 text-sm font-medium text-navy hover:text-blue"
          >
            <LogOut size={17} />
            <span>{t("admin.adminUsers")}</span>
          </Link>
        </header>
        <main className="p-4 md:p-8">{children}</main>
      </div>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-navy/50 md:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            className="h-full w-[280px] bg-[#052562] p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-8 flex items-center justify-between">
              <BrandLogo compact inverted />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex min-h-11 min-w-11 items-center justify-center rounded-lg text-white hover:bg-white/10"
              >
                <X size={22} />
              </button>
            </div>
            <nav className="space-y-1.5 text-white" aria-label="Admin navigation">
              {ADMIN_DRAWER_LINKS.map(({ href, key }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl p-3 text-sm font-medium hover:bg-white/10"
                >
                  {t(key)}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
