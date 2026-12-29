"use client";

import type { ElementType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  Activity,
  UserRound,
  LayoutDashboard,
  User,
  Star,
  Share2,
} from "lucide-react";
import { useT } from "@/components/layout/LanguageProvider";

type Item = { href: string; key: string; icon: ElementType };

const customerItems: Item[] = [
  { href: "/", key: "nav.home", icon: Home },
  { href: "/search", key: "nav.search", icon: Search },
  { href: "/activity", key: "nav.activity", icon: Activity },
  { href: "/account", key: "nav.account", icon: UserRound },
];

const workerItems: Item[] = [
  { href: "/worker/dashboard", key: "nav.dashboard", icon: LayoutDashboard },
  { href: "/worker/profile", key: "nav.profile", icon: User },
  { href: "/worker/reviews", key: "nav.reviews", icon: Star },
  { href: "/worker/share", key: "nav.share", icon: Share2 },
];

export default function BottomNav({
  kind = "customer",
}: {
  kind?: "customer" | "worker";
}) {
  const path = usePathname();
  const t = useT();
  const items = kind === "worker" ? workerItems : customerItems;

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed inset-x-0 bottom-0 z-40 grid h-[72px] grid-cols-4 border-t border-border bg-white px-2 shadow-[0_-4px_16px_rgba(10,42,107,0.06)] md:hidden"
    >
      {items.map(({ href, key, icon: Icon }) => {
        const active =
          path === href || (href !== "/" && path.startsWith(href + "/"));
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-touch flex-col items-center justify-center gap-1 text-xs font-medium ${
              active ? "text-navy" : "text-helper"
            }`}
          >
            <Icon size={22} />
            <span>{t(key)}</span>
            {active && (
              <span className="absolute bottom-1 h-1 w-10 rounded-full bg-orange" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
