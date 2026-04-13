import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { copyText, pageIntroCopy, services } from "@/lib/site-content";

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
    title: locale === "en" ? "Services" : "خدمات",
    description: pageIntroCopy.services.description[locale],
    path: "/services",
  });
}

export default async function ServicesPage({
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
        title={pageIntroCopy.services.title[locale]}
        description={pageIntroCopy.services.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <div
              key={service.slug}
              className={["surface-card rounded-lg p-8", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            >
              <h2 className="text-2xl font-semibold text-slate-950">
                {copyText(service.title, locale)}
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                {copyText(service.summary, locale)}
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-slate-600">
                {service.points[locale].map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
