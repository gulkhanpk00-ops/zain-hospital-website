import { notFound } from "next/navigation";

import { DoctorDirectory } from "@/components/site/doctor-directory";
import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { doctors, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Doctors" : "ڈاکٹرز",
    description: pageIntroCopy.doctors.description[locale],
    path: "/doctors",
  });
}

export default async function DoctorsPage({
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
        title={pageIntroCopy.doctors.title[locale]}
        description={pageIntroCopy.doctors.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width">
          <DoctorDirectory doctors={doctors} locale={locale} />
        </div>
      </section>
    </>
  );
}
