import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { careerOpenings, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Careers" : "کریئرز",
    description: pageIntroCopy.careers.description[locale],
    path: "/careers",
  });
}

export default async function CareersPage({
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
        title={pageIntroCopy.careers.title[locale]}
        description={pageIntroCopy.careers.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-6">
          {careerOpenings.map((opening) => (
            <div
              key={opening.slug}
              className={["surface-card rounded-lg p-8", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                    {opening.location[locale]} · {opening.type[locale]}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold text-slate-950">
                    {opening.title[locale]}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-8 text-slate-600">
                    {opening.summary[locale]}
                  </p>
                </div>
                <a
                  href="mailto:careers@zainhospital.com"
                  className="inline-flex rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
                >
                  {locale === "en" ? "Apply by email" : "ای میل سے اپلائی کریں"}
                </a>
              </div>
              <ul className="mt-6 grid gap-2 text-sm text-slate-600">
                {opening.requirements[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
