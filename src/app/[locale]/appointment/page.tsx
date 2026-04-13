import { notFound } from "next/navigation";

import { AppointmentForm } from "@/components/site/appointment-form";
import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Request Appointment" : "اپائنٹمنٹ درخواست",
    description: pageIntroCopy.appointment.description[locale],
    path: "/appointment",
  });
}

export default async function AppointmentPage({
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
        title={pageIntroCopy.appointment.title[locale]}
        description={pageIntroCopy.appointment.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className={locale === "ur" ? "font-arabic text-right" : ""}>
            <div className="surface-card rounded-lg p-8">
              <h2 className="text-2xl font-semibold text-slate-950">
                {locale === "en" ? "What happens next?" : "اگلا مرحلہ کیا ہوگا؟"}
              </h2>
              <div className="mt-6 grid gap-4 text-sm leading-7 text-slate-600">
                <p>{locale === "en" ? "1. Share your preferred department, doctor, and date." : "1. اپنا پسندیدہ شعبہ، ڈاکٹر اور تاریخ شیئر کریں۔"}</p>
                <p>{locale === "en" ? "2. Our scheduling team reviews the request and checks availability." : "2. ہماری شیڈولنگ ٹیم درخواست کا جائزہ لے کر دستیابی چیک کرتی ہے۔"}</p>
                <p>{locale === "en" ? "3. You receive confirmation by phone, email, or WhatsApp." : "3. آپ کو فون، ای میل یا واٹس ایپ پر تصدیق موصول ہوتی ہے۔"}</p>
                <p>{locale === "en" ? "4. Arrival and contact guidance is shared before the visit." : "4. وزٹ سے پہلے آمد اور رابطے کی رہنمائی شیئر کی جاتی ہے۔"}</p>
              </div>
            </div>
          </div>
          <AppointmentForm locale={locale} />
        </div>
      </section>
    </>
  );
}
