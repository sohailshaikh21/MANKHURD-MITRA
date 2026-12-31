"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  FileText,
  Globe,
  HardHat,
  LogIn,
  LogOut,
  MapPin,
  MessageCircle,
  Phone,
  Shield,
  Trash2,
  UserRound,
} from "lucide-react";
import CustomerShell from "@/components/layout/CustomerShell";
import { useLanguage, useT } from "@/components/layout/LanguageProvider";
import LocalityPicker from "@/components/features/LocalityPicker";
import ConfirmDialog from "@/components/features/ConfirmDialog";

export default function AccountPage() {
  const t = useT();
  const { lang, setLang } = useLanguage();
  const [locality, setLocality] = useState("all-mankhurd");
  const [dialog, setDialog] = useState<"logout" | "delete" | null>(null);

  // Mock guest state — consistent with Navbar showing the Login button.
  // Will be replaced with real Supabase session state in the auth wiring step.
  const isLoggedIn = false;

  return (
    <CustomerShell>
      <div className="mx-auto grid max-w-[960px] gap-4 md:grid-cols-[320px_1fr] md:items-start md:gap-6">
        {/* Guest Login state OR logged-in profile summary card */}
        {isLoggedIn ? (
          <section className="rounded-card border-[1.5px] border-border bg-card p-5 shadow-soft">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-chip text-blue">
                <UserRound size={32} strokeWidth={1.7} />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-[20px] font-bold text-navy">
                  {t("account.customerName")}
                </h1>
                <p className="mt-0.5 flex items-center gap-1.5 text-[14px] text-helper">
                  <Phone size={14} className="text-blue" />
                  <span>+91 XXXXX XXXXX</span>
                </p>
              </div>
            </div>
          </section>
        ) : (
          <section className="rounded-card border-[1.5px] border-border bg-card p-6 text-center shadow-soft">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-chip text-blue">
              <UserRound size={32} strokeWidth={1.7} />
            </div>
            <h1 className="mt-3 text-[20px] font-bold text-navy">
              {t("nav.account")}
            </h1>
            <p className="mt-1.5 text-[14px] text-helper">
              {t("gate.title")}
            </p>
            <Link
              href="/login"
              className="mt-4 inline-flex min-h-touch w-full items-center justify-center gap-2 rounded-full bg-orange px-6 text-[16px] font-bold text-navy shadow-soft transition hover:brightness-95"
            >
              <LogIn size={18} />
              {t("common.login")}
            </Link>
          </section>
        )}

        {/* Settings rows matching C-08.png */}
        <section className="space-y-2.5">
          <button
            type="button"
            onClick={() => setLang(lang === "hi" ? "en" : "hi")}
            className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 text-left shadow-soft transition hover:border-blue"
          >
            <Globe size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("common.language")}
            </span>
            <span className="text-[14px] font-semibold text-navy">
              {lang === "hi" ? t("lang.hindi") : t("lang.english")}
            </span>
            <ChevronRight size={18} className="text-navy" />
          </button>

          <div className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 shadow-soft">
            <MapPin size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("account.defaultLocality")}
            </span>
            <LocalityPicker
              value={locality}
              onChange={setLocality}
              compact
            />
          </div>

          <Link
            href="/worker/signup/1"
            className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 shadow-soft transition hover:border-blue"
          >
            <HardHat size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("account.becomeWorker")}
            </span>
            <ChevronRight size={18} className="text-navy" />
          </Link>

          <a
            href="https://wa.me/910000000000"
            target="_blank"
            rel="noreferrer"
            className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 shadow-soft transition hover:border-blue"
          >
            <MessageCircle size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("account.help")}
            </span>
            <ChevronRight size={18} className="text-navy" />
          </a>

          <Link
            href="/privacy"
            className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 shadow-soft transition hover:border-blue"
          >
            <Shield size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("legal.privacy")}
            </span>
            <ChevronRight size={18} className="text-navy" />
          </Link>

          <Link
            href="/terms"
            className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 shadow-soft transition hover:border-blue"
          >
            <FileText size={20} className="shrink-0 text-blue" />
            <span className="flex-1 text-[15px] font-bold text-navy">
              {t("legal.terms")}
            </span>
            <ChevronRight size={18} className="text-navy" />
          </Link>

          {isLoggedIn && (
            <>
              <button
                type="button"
                onClick={() => setDialog("logout")}
                className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-border bg-card px-4 text-left shadow-soft transition hover:border-blue"
              >
                <LogOut size={20} className="shrink-0 text-blue" />
                <span className="flex-1 text-[15px] font-bold text-navy">
                  {t("common.logout")}
                </span>
                <ChevronRight size={18} className="text-navy" />
              </button>

              <button
                type="button"
                onClick={() => setDialog("delete")}
                className="flex min-h-14 w-full items-center gap-3 rounded-card border-[1.5px] border-red/70 bg-red-light px-4 text-left shadow-soft transition hover:brightness-95"
              >
                <Trash2 size={20} className="shrink-0 text-red" />
                <span className="flex-1 text-[15px] font-bold text-red">
                  {t("account.delete")}
                </span>
                <ChevronRight size={18} className="text-red" />
              </button>
            </>
          )}
        </section>
      </div>

      <ConfirmDialog
        open={!!dialog}
        title={
          dialog === "delete"
            ? t("account.deleteTitle")
            : t("account.logoutTitle")
        }
        description={
          dialog === "delete"
            ? t("account.deleteConfirm")
            : t("account.logoutConfirm")
        }
        danger={dialog === "delete"}
        onCancel={() => setDialog(null)}
        onConfirm={() => setDialog(null)}
      />
    </CustomerShell>
  );
}
