import Image from "next/image";
import Link from "next/link";
import { Languages, Stethoscope } from "lucide-react";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { getDoctor, copyText, departments } from "@/lib/site-content";
import { isLocale, localizePath } from "@/lib/locales";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const doctor = getDoctor(slug);
  if (!doctor) {
    return {};
  }

  return buildMetadata({
    locale,
    title: doctor.name,
    description: copyText(doctor.biography, locale),
    path: `/doctors/${slug}`,
  });
}

export default async function DoctorDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const doctor = getDoctor(slug);
  if (!doctor) {
    notFound();
  }

  const department = departments.find((item) => item.slug === doctor.departmentSlug);

  return (
    <>
      <PageHero
        locale={locale}
        title={doctor.name}
        description={copyText(doctor.title, locale)}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-lg">
            <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
          </div>
          <div className={locale === "ur" ? "font-arabic text-right" : ""}>
            <div className="surface-card rounded-lg p-8">
              <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                {department ? copyText(department.title, locale) : ""}
              </p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
                {doctor.name}
              </h1>
              <p className="mt-3 text-lg text-slate-600">{copyText(doctor.title, locale)}</p>
              <p className="mt-6 text-base leading-8 text-slate-600">
                {copyText(doctor.biography, locale)}
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-teal-700">
                    <Stethoscope className="h-5 w-5" />
                    <span className="font-semibold">
                      {locale === "en" ? "Experience" : "تجربہ"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{doctor.experience}</p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex items-center gap-2 text-teal-700">
                    <Languages className="h-5 w-5" />
                    <span className="font-semibold">
                      {locale === "en" ? "Languages" : "زبانیں"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{doctor.languages.join(", ")}</p>
                </div>
              </div>
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-slate-950">
                  {locale === "en" ? "Special interests" : "خصوصی مہارت"}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {doctor.expertise[locale].map((item) => (
                    <span key={item} className="chip rounded-full px-3 py-1 text-xs font-semibold">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={localizePath(locale, "appointment")}
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
                >
                  {locale === "en" ? "Request appointment" : "اپائنٹمنٹ درخواست"}
                </Link>
                {department ? (
                  <Link
                    href={localizePath(locale, `departments/${department.slug}`)}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700"
                  >
                    {locale === "en" ? "View department" : "شعبہ دیکھیں"}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
