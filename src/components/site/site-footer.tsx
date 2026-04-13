import Link from "next/link";
import { Clock3, MapPin, Phone, Stethoscope } from "lucide-react";

import type { Locale } from "@/lib/locales";
import { localizePath } from "@/lib/locales";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { copyText, hospitalMeta, navItems } from "@/lib/site-content";

export function SiteFooter({ locale }: { locale: Locale }) {
  const whatsappLink = buildWhatsAppLink(
    locale === "en"
      ? "Hello, I need help from Zain General And Surgical Hospital Battagram."
      : "السلام علیکم، مجھے زین جنرل اینڈ سرجیکل ہسپتال بٹگرام سے مدد چاہیے۔",
  );

  return (
    <footer className="mt-24 bg-slate-950 text-white">
      <div className="section-padding">
        <div className="container-width grid gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr_0.9fr]">
          <div className={locale === "ur" ? "font-arabic" : ""}>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-400/20 text-teal-200">
                <Stethoscope className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-semibold">{hospitalMeta.name}</h3>
                <p className="mt-1 text-sm text-white/65">
                  {copyText(hospitalMeta.tagline, locale)}
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-white/72">
              <div className="inline-flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{copyText(hospitalMeta.address, locale)}</span>
              </div>
              <div className="inline-flex items-start gap-2">
                <Clock3 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{copyText(hospitalMeta.hours, locale)}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-400"
              >
                WhatsApp
              </a>
              <a
                href={`tel:${hospitalMeta.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white/90 transition hover:border-white/30"
              >
                <Phone className="h-4 w-4" />
                {hospitalMeta.phone}
              </a>
            </div>
          </div>

          <div>
            <h3 className={["text-base font-semibold", locale === "ur" ? "font-arabic" : ""].join(" ")}>
              {locale === "en" ? "Explore" : "مزید صفحات"}
            </h3>
            <div className="mt-4 grid gap-3">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  href={localizePath(locale, item.key)}
                  className={[
                    "text-sm text-white/70 transition hover:text-white",
                    locale === "ur" ? "font-arabic" : "",
                  ].join(" ")}
                >
                  {copyText(item.label, locale)}
                </Link>
              ))}
            </div>
          </div>

          <div className={locale === "ur" ? "font-arabic" : ""}>
            <h3 className="text-base font-semibold">
              {locale === "en" ? "Reach us" : "ہم سے رابطہ"}
            </h3>
            <div className="mt-4 grid gap-4 text-sm text-white/70">
              <a href={`tel:${hospitalMeta.phone.replace(/\s+/g, "")}`}>
                {locale === "en" ? "Hospital line" : "ہسپتال لائن"}: {hospitalMeta.phone}
              </a>
              <a href={`tel:${hospitalMeta.emergencyPhone.replace(/\s+/g, "")}`}>
                {locale === "en" ? "Emergency support" : "ایمرجنسی سپورٹ"}: {hospitalMeta.emergencyPhone}
              </a>
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                WhatsApp: {hospitalMeta.phone}
              </a>
              <p>{copyText(hospitalMeta.location, locale)}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-6 py-5 text-center text-sm text-white/50">
        {locale === "en"
          ? "(c) 2026 Zain General And Surgical Hospital Battagram. All rights reserved."
          : "(c) 2026 زین جنرل اینڈ سرجیکل ہسپتال بٹگرام۔ تمام حقوق محفوظ ہیں۔"}
      </div>
    </footer>
  );
}
