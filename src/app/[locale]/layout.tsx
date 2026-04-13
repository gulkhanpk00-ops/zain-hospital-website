import { notFound } from "next/navigation";

import { FloatingActions } from "@/components/site/floating-actions";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { getDirection, isLocale } from "@/lib/locales";

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "ur" }];
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div dir={getDirection(locale)} className="site-shell">
      <SiteHeader
        locale={locale}
        appointmentLabel={locale === "en" ? "Request Appointment" : "اپائنٹمنٹ کی درخواست"}
      />
      <main>{children}</main>
      <SiteFooter locale={locale} />
      <FloatingActions locale={locale} />
    </div>
  );
}
