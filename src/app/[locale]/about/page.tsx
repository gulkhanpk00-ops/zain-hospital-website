import { Activity, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/locales";
import { hospitalMeta, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "About Zain Hospital" : "زین ہسپتال کے بارے میں",
    description: pageIntroCopy.about.description[locale],
    path: "/about",
  });
}

export default async function AboutPage({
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
        title={pageIntroCopy.about.title[locale]}
        description={pageIntroCopy.about.description[locale]}
      />
      <section className="section-padding pt-16">
        <div className="container-width grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div className={locale === "ur" ? "font-arabic text-right" : ""}>
            <SectionHeading
              locale={locale}
              eyebrow={locale === "en" ? "Who we are" : "ہم کون ہیں"}
              title={locale === "en" ? "A modern care environment built around clarity and speed." : "ایک جدید نگہداشت کا ماحول جو وضاحت اور رفتار کے گرد بنایا گیا ہے۔"}
              description={locale === "en" ? "Zain Hospital combines emergency services, specialist clinics, diagnostics, surgery, and preventive care into one coordinated destination for patients and families." : "زین ہسپتال ایمرجنسی سروسز، اسپیشلسٹ کلینکس، ڈائگناسٹکس، سرجری اور احتیاطی نگہداشت کو مریضوں اور خاندانوں کے لیے ایک مربوط مقام میں یکجا کرتا ہے۔"}
            />
            <div className="mt-8 grid gap-4">
              {[
                {
                  icon: HeartHandshake,
                  title: locale === "en" ? "Patient-first communication" : "مریض کو ترجیح دینے والا رابطہ",
                  body: locale === "en" ? "Every touchpoint is designed to reduce confusion for patients and families." : "ہر مرحلہ مریض اور خاندان کے لیے کم سے کم الجھن پیدا کرنے کے لیے ڈیزائن کیا گیا ہے۔",
                },
                {
                  icon: ShieldCheck,
                  title: locale === "en" ? "Safe clinical systems" : "محفوظ کلینیکل نظام",
                  body: locale === "en" ? "Clear escalation pathways, quality controls, and infection-conscious workflows." : "واضح اسکیلیشن، کوالٹی کنٹرول اور انفیکشن سے متعلق محتاط ورک فلو۔",
                },
                {
                  icon: Activity,
                  title: locale === "en" ? "Integrated care journey" : "مربوط کیئر جرنی",
                  body: locale === "en" ? "Diagnostics, consultation, admission, and follow-up work as one experience." : "ڈائگناسٹکس، مشاورت، داخلہ اور فالو اپ ایک ہی تجربے کی طرح کام کرتے ہیں۔",
                },
              ].map((item) => (
                <div key={item.title} className="surface-card rounded-lg p-5">
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-1 text-sm leading-7 text-slate-600">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="surface-card rounded-lg p-8">
            <div className={locale === "ur" ? "font-arabic text-right" : ""}>
              <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                {locale === "en" ? "Hospital facts" : "ہسپتال کی جھلک"}
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">
                {locale === "en" ? "Built to support urgent and routine care." : "فوری اور معمول کی دونوں نگہداشت کے لیے بنایا گیا۔"}
              </h2>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { value: "24/7", label: locale === "en" ? "Emergency coverage" : "ایمرجنسی کوریج" },
                { value: "18", label: locale === "en" ? "Specialty departments" : "اسپیشلٹی شعبے" },
                { value: "45+", label: locale === "en" ? "Consultant-led clinics" : "کنسلٹنٹ کلینکس" },
                { value: "1", label: hospitalMeta.address[locale] },
              ].map((item) => (
                <div key={item.value + item.label} className="rounded-lg border border-slate-200 bg-white p-5">
                  <p className="text-2xl font-semibold text-slate-950">{item.value}</p>
                  <p className="mt-2 text-sm leading-7 text-slate-600">{item.label}</p>
                </div>
              ))}
            </div>
            <div className={["mt-8 rounded-lg bg-slate-950 p-6 text-white", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
              <h3 className="text-xl font-semibold">
                {locale === "en" ? "Our promise" : "ہمارا وعدہ"}
              </h3>
              <p className="mt-3 text-base leading-8 text-white/80">
                {locale === "en" ? "To give every patient faster access to the right specialist, clearer communication at every step, and a hospital experience that feels more organized and humane." : "ہر مریض کو درست اسپیشلسٹ تک تیز رسائی، ہر مرحلے پر واضح رابطہ اور ایک زیادہ منظم اور انسانی ہسپتال تجربہ فراہم کرنا۔"}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-padding py-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Culture" : "کلچر"}
            title={locale === "en" ? "The people behind the care experience." : "نگہداشت کے تجربے کے پیچھے موجود لوگ۔"}
            description={locale === "en" ? "Clinical excellence matters, but so do empathy, family communication, and smoother day-to-day coordination." : "کلینیکل مہارت اہم ہے، لیکن ہمدردی، فیملی کمیونیکیشن اور روزمرہ کی بہتر کوآرڈینیشن بھی اتنی ہی اہم ہیں۔"}
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Users,
                title: locale === "en" ? "Coordinated teams" : "مربوط ٹیمیں",
                body: locale === "en" ? "Doctors, nurses, diagnostics, and patient support work from one shared care picture." : "ڈاکٹرز، نرسز، ڈائگناسٹکس اور مریض سپورٹ ایک مشترکہ کیئر تصویر کے ساتھ کام کرتے ہیں۔",
              },
              {
                icon: HeartHandshake,
                title: locale === "en" ? "Human communication" : "انسانی رابطہ",
                body: locale === "en" ? "Families receive clear updates and next-step guidance during stressful moments." : "مشکل حالات میں خاندانوں کو واضح اپ ڈیٹس اور اگلے مرحلے کی رہنمائی دی جاتی ہے۔",
              },
              {
                icon: ShieldCheck,
                title: locale === "en" ? "Trust through consistency" : "تسلسل کے ذریعے اعتماد",
                body: locale === "en" ? "The goal is not only treatment quality, but a reliable experience from arrival to follow-up." : "ہدف صرف علاج کا معیار نہیں بلکہ آمد سے فالو اپ تک ایک قابل اعتماد تجربہ ہے۔",
              },
            ].map((item) => (
              <div key={item.title} className={["surface-card rounded-lg p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                <div className="inline-flex rounded-lg bg-teal-50 p-3 text-teal-700">
                  <item.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h3>
                <p className="mt-3 text-base leading-8 text-slate-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
