import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { getDepartment, copyText, doctors } from "@/lib/site-content";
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
  const department = getDepartment(slug);
  if (!department) {
    return {};
  }

  return buildMetadata({
    locale,
    title: copyText(department.title, locale),
    description: copyText(department.detail, locale),
    path: `/departments/${slug}`,
  });
}

export default async function DepartmentDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const department = getDepartment(slug);
  if (!department) {
    notFound();
  }

  const departmentDoctors = doctors.filter((doctor) => doctor.departmentSlug === department.slug);

  return (
    <>
      <PageHero
        locale={locale}
        title={copyText(department.title, locale)}
        description={copyText(department.detail, locale)}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="relative h-[420px] overflow-hidden rounded-lg">
              <Image src={department.image} alt={copyText(department.title, locale)} fill className="object-cover" />
            </div>
            <div className={["mt-8 rounded-lg bg-slate-950 p-8 text-white", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
              <h2 className="text-2xl font-semibold">
                {locale === "en" ? "What this department offers" : "یہ شعبہ کیا فراہم کرتا ہے"}
              </h2>
              <ul className="mt-5 grid gap-3 text-base text-white/80">
                {department.highlights[locale].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className={locale === "ur" ? "font-arabic text-right" : ""}>
            <div className="surface-card rounded-lg p-8">
              <h2 className="text-2xl font-semibold text-slate-950">
                {locale === "en" ? "Department overview" : "شعبے کا تعارف"}
              </h2>
              <p className="mt-4 text-base leading-8 text-slate-600">
                {copyText(department.detail, locale)}
              </p>
              <Link
                href={localizePath(locale, "appointment")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
              >
                {locale === "en" ? "Request appointment" : "اپائنٹمنٹ درخواست"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-4">
              {departmentDoctors.map((doctor) => (
                <Link
                  key={doctor.slug}
                  href={localizePath(locale, `doctors/${doctor.slug}`)}
                  className="surface-card rounded-lg p-5"
                >
                  <p className="text-lg font-semibold text-slate-950">{doctor.name}</p>
                  <p className="mt-1 text-sm text-slate-600">{copyText(doctor.title, locale)}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
