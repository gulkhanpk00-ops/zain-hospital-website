import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { insurancePartners, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Insurance & Panels" : "انشورنس اور پینلز",
    description: pageIntroCopy.insurance.description[locale],
    path: "/insurance",
  });
}

export default async function InsurancePage({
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
        title={pageIntroCopy.insurance.title[locale]}
        description={pageIntroCopy.insurance.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Coverage" : "کوریج"}
            title={locale === "en" ? "Accepted insurers and support services." : "قبول شدہ انشورنس اور سپورٹ سروسز۔"}
            description={locale === "en" ? "Our panel desk helps with pre-approval, employer coverage checks, and admission coordination." : "ہمارا پینل ڈیسک پری اپروول، ادارہ جاتی کوریج چیک اور داخلہ کوآرڈینیشن میں مدد فراہم کرتا ہے۔"}
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {insurancePartners.map((partner) => (
              <div
                key={partner}
                className={["surface-card rounded-lg px-5 py-5 text-center text-lg font-semibold text-slate-800", locale === "ur" ? "font-arabic" : ""].join(" ")}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
