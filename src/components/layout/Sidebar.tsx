"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  UserRound,
  Star,
  Share2,
  Clock3,
  Users,
  Tags,
  Settings,
  LogOut,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/AuthShell";
import { useLanguage, useT } from "@/components/layout/LanguageProvider";

const workerLinks = [
  { href: "/worker/dashboard", key: "nav.dashboard", icon: LayoutDashboard },
  { href: "/worker/profile", key: "nav.profile", icon: UserRound },
  { href: "/worker/reviews", key: "nav.reviews", icon: Star },
  { href: "/worker/share", key: "nav.share", icon: Share2 },
] as const;

const adminLinks = [
  { href: "/admin", key: "admin.dashboard", icon: LayoutDashboard },
  { href: "/admin/pending", key: "admin.pending", icon: Clock3 },
  { href: "/admin/workers", key: "admin.allWorkers", icon: Users },
  { href: "/admin/reviews", key: "admin.reviewsReports", icon: Star },
  { href: "/admin/categories", key: "admin.catLoc", icon: Tags },
  { href: "/admin/settings", key: "admin.settings", icon: Settings },
] as const;

export default function Sidebar({
  kind = "worker",
}: {
  kind?: "worker" | "admin";
}) {
  const path = usePathname();
  const { lang, setLang } = useLanguage();
  const t = useT();
  const links = kind === "admin" ? adminLinks : workerLinks;
  const rootHref = kind === "admin" ? "/admin" : "/worker/dashboard";

  return (
    <aside
      className={`hidden min-h-screen shrink-0 flex-col bg-[#052562] px-4 py-7 text-white md:flex ${
        kind === "admin" ? "w-[250px]" : "w-[240px]"
      }`}
    >
      <div className="mb-10 px-2">
        <BrandLogo compact inverted />
      </div>
      <nav className="space-y-1.5" aria-label="Sidebar navigation">
        {links.map(({ href, key, icon: Icon }) => {
          const active =
            path === href || (href !== rootHref && path.startsWith(href + "/"));
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-11 items-center gap-3 rounded-xl px-4 text-sm font-medium transition ${
                active
                  ? "bg-[#0A5BDD] text-white"
                  : "text-white/90 hover:bg-white/10"
              }`}
            >
              <Icon size={20} />
              <span>{t(key)}</span>
            </Link>
          );
        })}
      </nav>
      {kind === "worker" && (
        <div className="mt-auto border-t border-white/20 pt-6">
          <div className="mb-5 flex rounded-full bg-white/10 p-1">
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
                lang === "en" ? "bg-white text-navy" : "text-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("hi")}
              aria-pressed={lang === "hi"}
              className={`flex-1 rounded-full py-2 text-xs font-semibold transition ${
                lang === "hi" ? "bg-white text-navy" : "text-white"
              }`}
            >
              HI
            </button>
          </div>
          <Link
            href="#"
            onClick={(e) => e.preventDefault()}
            className="flex min-h-11 items-center gap-3 rounded-xl px-4 text-sm font-medium text-white/90 hover:bg-white/10"
          >
            <LogOut size={19} />
            <span>{t("common.logout")}</span>
          </Link>
        </div>
      )}
    </aside>
  );
}
