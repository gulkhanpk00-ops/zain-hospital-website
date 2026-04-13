import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale, localizePath } from "@/lib/locales";
import { copyText, departments, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Departments" : "شعبے",
    description: pageIntroCopy.departments.description[locale],
    path: "/departments",
  });
}

export default async function DepartmentsPage({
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
        title={pageIntroCopy.departments.title[locale]}
        description={pageIntroCopy.departments.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {departments.map((department) => (
            <Link
              key={department.slug}
              href={localizePath(locale, `departments/${department.slug}`)}
              className="surface-card overflow-hidden rounded-lg"
            >
              <div className="relative h-64">
                <Image src={department.image} alt={copyText(department.title, locale)} fill className="object-cover" />
              </div>
              <div className={["p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                <div className="flex items-center gap-3 text-teal-700">
                  <department.icon className="h-5 w-5" />
                  <p className="text-sm font-semibold uppercase tracking-tight">
                    {locale === "en" ? "Department" : "شعبہ"}
                  </p>
                </div>
                <h2 className="mt-4 text-2xl font-semibold text-slate-950">
                  {copyText(department.title, locale)}
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  {copyText(department.detail, locale)}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {department.highlights[locale].map((highlight) => (
                    <span key={highlight} className="chip rounded-full px-3 py-1 text-xs font-semibold">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
