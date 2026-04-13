import type { Metadata } from "next";

import type { Locale } from "@/lib/locales";
import { hospitalMeta } from "@/lib/site-content";

export function buildMetadata({
  locale,
  title,
  description,
  path = "",
}: {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const fullTitle = `${title} | ${hospitalMeta.name}`;
  const url = `https://zainhospital.com/${locale}${path}`;

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: `https://zainhospital.com/en${path}`,
        ur: `https://zainhospital.com/ur${path}`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: hospitalMeta.name,
      locale: locale === "ur" ? "ur_PK" : "en_PK",
      type: "website",
      images: [
        {
          url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0b?auto=format&fit=crop&w=1200&q=80",
          width: 1200,
          height: 630,
          alt: hospitalMeta.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0b?auto=format&fit=crop&w=1200&q=80",
      ],
    },
  };
}
