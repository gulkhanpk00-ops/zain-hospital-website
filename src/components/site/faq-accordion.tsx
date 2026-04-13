"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import type { Locale } from "@/lib/locales";
import { copyText, type FaqItem } from "@/lib/site-content";

export function FaqAccordion({
  locale,
  items,
}: {
  locale: Locale;
  items: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <div className="grid gap-4">
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        return (
          <div key={copyText(item.question, locale)} className="surface-card rounded-lg">
            <button
              type="button"
              className={[
                "flex w-full items-center justify-between gap-4 px-5 py-5 text-left",
                locale === "ur" ? "font-arabic text-right" : "",
              ].join(" ")}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className="text-lg font-semibold text-slate-950">
                {copyText(item.question, locale)}
              </span>
              <ChevronDown
                className={[
                  "h-5 w-5 shrink-0 text-slate-500 transition-transform",
                  isOpen ? "rotate-180" : "",
                ].join(" ")}
              />
            </button>
            {isOpen ? (
              <div
                className={[
                  "border-t border-slate-200 px-5 py-5 text-base leading-8 text-slate-600",
                  locale === "ur" ? "font-arabic text-right" : "",
                ].join(" ")}
              >
                {copyText(item.answer, locale)}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
