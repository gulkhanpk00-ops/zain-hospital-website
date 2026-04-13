import { notFound } from "next/navigation";

import { FaqAccordion } from "@/components/site/faq-accordion";
import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { faqs, pageIntroCopy } from "@/lib/site-content";
import { isLocale } from "@/lib/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return buildMetadata({
    locale,
    title: locale === "en" ? "FAQs" : "سوالات",
    description: pageIntroCopy.faq.description[locale],
    path: "/faq",
  });
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <>
      <PageHero
        locale={locale}
        title={pageIntroCopy.faq.title[locale]}
        description={pageIntroCopy.faq.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width max-w-4xl">
          <FaqAccordion locale={locale} items={faqs} />
        </div>
      </section>
    </>
  );
}
