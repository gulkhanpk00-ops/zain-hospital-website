"use client";

import Link from "next/link";
import { MapPin, Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { LanguageToggle } from "@/components/site/language-toggle";
import type { Locale } from "@/lib/locales";
import { localizePath } from "@/lib/locales";
import { copyText, hospitalMeta, navItems } from "@/lib/site-content";

type SiteHeaderProps = {
  locale: Locale;
  appointmentLabel: string;
};

export function SiteHeader({ locale, appointmentLabel }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="section-padding border-b border-white/10 bg-slate-950/25 text-white backdrop-blur-sm">
        <div className="container-width flex flex-wrap items-center justify-between gap-3 py-3 text-sm">
          <div
            className={[
              "flex flex-wrap items-center gap-4 text-white/85",
              locale === "ur" ? "font-arabic" : "",
            ].join(" ")}
          >
            <span>{hospitalMeta.phone}</span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              {copyText(hospitalMeta.address, locale)}
            </span>
          </div>
          <div
            className={[
              "flex items-center gap-3",
              locale === "ur" ? "font-arabic" : "",
            ].join(" ")}
          >
            <span className="rounded-full bg-amber-300/15 px-3 py-1 text-amber-100">
              {locale === "en" ? "Emergency: " : "ایمرجنسی: "}
              {hospitalMeta.emergencyPhone}
            </span>
            <LanguageToggle locale={locale} />
          </div>
        </div>
      </div>

      <div className="section-padding">
        <div className="container-width mt-4 rounded-lg border border-white/15 bg-slate-950/45 px-4 py-4 text-white backdrop-blur-lg">
          <div className="flex items-center justify-between gap-4">
            <Link href={localizePath(locale)} className="flex min-w-0 items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-teal-400/20 text-sm font-semibold text-white">
                ZG
              </div>
              <div className={["min-w-0", locale === "ur" ? "font-arabic" : ""].join(" ")}>
                <div className="truncate text-base font-semibold tracking-tight sm:text-lg">
                  {hospitalMeta.name}
                </div>
                <div className="truncate text-sm text-white/72">
                  {copyText(hospitalMeta.location, locale)}
                </div>
              </div>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={localizePath(locale, item.key)}
                  className={[
                    "text-sm font-medium text-white/80 transition hover:text-white",
                    locale === "ur" ? "font-arabic" : "",
                  ].join(" ")}
                >
                  {copyText(item.label, locale)}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={`tel:${hospitalMeta.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white/90 transition hover:border-white/30 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                {locale === "en" ? "Call now" : "ابھی کال کریں"}
              </a>
              <Link
                href={localizePath(locale, "appointment")}
                className={[
                  "rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-50",
                  locale === "ur" ? "font-arabic" : "",
                ].join(" ")}
              >
                {appointmentLabel}
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex rounded-lg border border-white/15 p-2 lg:hidden"
              onClick={() => setOpen((current) => !current)}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open ? (
            <div className="mt-4 border-t border-white/10 pt-4 lg:hidden">
              <nav className="grid gap-3">
                {navItems.map((item) => (
                  <Link
                    key={item.key}
                    href={localizePath(locale, item.key)}
                    className={[
                      "rounded-lg border border-white/10 px-4 py-3 text-white/90",
                      locale === "ur" ? "font-arabic text-right" : "",
                    ].join(" ")}
                    onClick={() => setOpen(false)}
                  >
                    {copyText(item.label, locale)}
                  </Link>
                ))}
                <Link
                  href={localizePath(locale, "appointment")}
                  className={[
                    "rounded-lg bg-white px-4 py-3 font-semibold text-slate-950",
                    locale === "ur" ? "font-arabic text-right" : "",
                  ].join(" ")}
                  onClick={() => setOpen(false)}
                >
                  {appointmentLabel}
                </Link>
              </nav>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
