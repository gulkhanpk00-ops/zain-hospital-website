import { MapPin, MessageCircleMore, Phone, ShieldCheck } from "lucide-react";
import { notFound } from "next/navigation";

import { ContactForm } from "@/components/site/contact-form";
import { PageHero } from "@/components/site/page-hero";
import { isLocale } from "@/lib/locales";
import { buildMetadata } from "@/lib/seo";
import { hospitalMeta, pageIntroCopy } from "@/lib/site-content";
import { buildWhatsAppLink } from "@/lib/whatsapp";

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
    title: locale === "en" ? "Contact" : "رابطہ",
    description: pageIntroCopy.contact.description[locale],
    path: "/contact",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const contactCards = [
    {
      icon: Phone,
      title: locale === "en" ? "Hospital helpline" : "ہسپتال ہیلپ لائن",
      value: hospitalMeta.phone,
      href: `tel:${hospitalMeta.phone.replace(/\s+/g, "")}`,
    },
    {
      icon: ShieldCheck,
      title: locale === "en" ? "Emergency support" : "ایمرجنسی سپورٹ",
      value: hospitalMeta.emergencyPhone,
      href: `tel:${hospitalMeta.emergencyPhone.replace(/\s+/g, "")}`,
    },
    {
      icon: MessageCircleMore,
      title: locale === "en" ? "WhatsApp" : "واٹس ایپ",
      value: hospitalMeta.phone,
      href: buildWhatsAppLink(
        locale === "en"
          ? "Hello, I need help from Zain General And Surgical Hospital Battagram."
          : "السلام علیکم، مجھے زین جنرل اینڈ سرجیکل ہسپتال بٹگرام سے مدد چاہیے۔",
      ),
    },
    {
      icon: MapPin,
      title: locale === "en" ? "Address" : "پتہ",
      value: hospitalMeta.address[locale],
      href: hospitalMeta.mapEmbed,
    },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        title={pageIntroCopy.contact.title[locale]}
        description={pageIntroCopy.contact.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="grid gap-4">
            {contactCards.map((item) => (
              <a
                key={item.title}
                href={item.href}
                className={[
                  "surface-card rounded-lg p-6",
                  locale === "ur" ? "font-arabic text-right" : "",
                ].join(" ")}
                target={item.icon === MessageCircleMore ? "_blank" : undefined}
                rel={item.icon === MessageCircleMore ? "noreferrer" : undefined}
              >
                <div className="inline-flex rounded-lg bg-teal-50 p-3 text-teal-700">
                  <item.icon className="h-5 w-5" />
                </div>
                <h2 className="mt-5 text-xl font-semibold text-slate-950">{item.title}</h2>
                <p className="mt-3 text-base leading-8 text-slate-600">{item.value}</p>
              </a>
            ))}
          </div>
          <ContactForm locale={locale} />
        </div>
        <div className="container-width mt-10 overflow-hidden rounded-lg border border-slate-200">
          <iframe
            src={hospitalMeta.mapEmbed}
            title="Hospital location"
            className="h-[420px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
