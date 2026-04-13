"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { Locale } from "@/lib/locales";
import { locales } from "@/lib/locales";

const labels: Record<Locale, string> = {
  en: "EN",
  ur: "اردو",
};

export function LanguageToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const segments = pathname.split("/");
  const rest = segments.slice(2).join("/");

  return (
    <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 p-1 text-sm font-medium text-white backdrop-blur">
      {locales.map((target) => {
        const href = `/${target}${rest ? `/${rest}` : ""}`;
        const active = target === locale;

        return (
          <Link
            key={target}
            href={href}
            className={[
              "rounded-full px-3 py-1.5 transition",
              active ? "bg-white text-slate-900" : "text-white/80 hover:text-white",
            ].join(" ")}
          >
            {labels[target]}
          </Link>
        );
      })}
    </div>
  );
}
