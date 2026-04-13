import { MessageCircleMore, Siren } from "lucide-react";

import type { Locale } from "@/lib/locales";
import { hospitalMeta } from "@/lib/site-content";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FloatingActions({ locale }: { locale: Locale }) {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`tel:${hospitalMeta.emergencyPhone.replace(/\s+/g, "")}`}
        className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-900/20 transition hover:bg-rose-500"
      >
        <Siren className="h-4 w-4" />
        {locale === "en" ? "Emergency" : "ایمرجنسی"}
      </a>
      <a
        href={buildWhatsAppLink(
          locale === "en"
            ? "Hello Zain Hospital, I need appointment assistance."
            : "السلام علیکم، مجھے اپائنٹمنٹ میں مدد چاہیے۔",
        )}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-teal-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 transition hover:bg-teal-400"
      >
        <MessageCircleMore className="h-4 w-4" />
        WhatsApp
      </a>
    </div>
  );
}
