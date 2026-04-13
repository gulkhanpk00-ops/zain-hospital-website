import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Clock3,
  HeartHandshake,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";

import { AppointmentForm } from "@/components/site/appointment-form";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { SectionHeading } from "@/components/site/section-heading";
import { buildMetadata } from "@/lib/seo";
import { isLocale, localizePath, type Locale } from "@/lib/locales";
import {
  blogPosts,
  copyText,
  departments,
  doctors,
  faqs,
  homeCopy,
  hospitalMeta,
  insurancePartners,
  services,
  stats,
  testimonials,
} from "@/lib/site-content";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { notFound } from "next/navigation";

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
    title:
      locale === "en"
        ? "General And Surgical Hospital Care"
        : "جنرل اور سرجیکل ہسپتال نگہداشت",
    description: copyText(homeCopy.heroDescription, locale),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <HomeView locale={locale} />;
}

function HomeView({ locale }: { locale: Locale }) {
  const whatsappAppointmentLink = buildWhatsAppLink(
    locale === "en"
      ? "Hello, I want to request an appointment at Zain General And Surgical Hospital Battagram."
      : "السلام علیکم، میں زین جنرل اینڈ سرجیکل ہسپتال بٹگرام میں اپائنٹمنٹ کی درخواست کرنا چاہتا/چاہتی ہوں۔",
  );

  return (
    <>
      <section className="relative min-h-[900px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0b?auto=format&fit=crop&w=1600&q=80"
          alt="Hospital exterior"
          fill
          priority
          className="object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="subtle-grid absolute inset-0 opacity-30" />
        <div className="section-padding relative z-10 flex min-h-[900px] items-end pb-24 pt-44">
          <div className="container-width">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
              <div className={["max-w-3xl", locale === "ur" ? "font-arabic" : ""].join(" ")}>
                <div className="flex flex-wrap items-center gap-3 text-white/90">
                  <span className="eyebrow">{copyText(homeCopy.heroBadge, locale)}</span>
                  <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold">
                    {copyText(hospitalMeta.location, locale)}
                  </span>
                </div>
                <h1 className="mt-6 text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                  {copyText(homeCopy.heroTitle, locale)}
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-100/88 sm:text-lg">
                  {copyText(homeCopy.heroDescription, locale)}
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    href={localizePath(locale, "appointment")}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-slate-950 transition hover:bg-teal-50"
                  >
                    {copyText(homeCopy.appointmentCta, locale)}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={localizePath(locale, "doctors")}
                    className="inline-flex items-center justify-center rounded-full border border-white/18 px-6 py-3 font-semibold text-white transition hover:border-white/35 hover:bg-white/5"
                  >
                    {copyText(homeCopy.doctorCta, locale)}
                  </Link>
                  <a
                    href={buildWhatsAppLink(
                      locale === "en"
                        ? "Hello, I want to request an appointment at Zain General And Surgical Hospital Battagram."
                        : "السلام علیکم، میں اپائنٹمنٹ کی درخواست کرنا چاہتا/چاہتی ہوں۔",
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-teal-200/40 bg-teal-400/20 px-6 py-3 font-semibold text-white transition hover:bg-teal-400/30"
                  >
                    {copyText(homeCopy.whatsappCta, locale)}
                  </a>
                </div>
                <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/82">
                  {[
                    locale === "en"
                      ? "Near Tablighi Markaz Battagram"
                      : "نزد تبلیغی مرکز بٹگرام",
                    locale === "en" ? "General + Surgical care" : "جنرل + سرجیکل کیئر",
                    locale === "en"
                      ? "Phone and WhatsApp support"
                      : "فون اور واٹس ایپ سپورٹ",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 bg-white/8 px-4 py-2"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="brand-panel rounded-lg p-6 text-white sm:p-8">
                <div className={locale === "ur" ? "font-arabic text-right" : ""}>
                  <p className="text-sm font-semibold uppercase tracking-tight text-cyan-100">
                    {locale === "en" ? "Hospital overview" : "فوری رسائی"}
                  </p>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight">
                    {hospitalMeta.name}
                  </h2>
                  <p className="mt-4 text-base leading-8 text-white/78">
                    {copyText(hospitalMeta.tagline, locale)}
                  </p>
                </div>
                <div className="mt-6 grid gap-4">
                  {[
                    {
                      icon: CalendarDays,
                      title:
                        locale === "en"
                          ? "Appointments made simple"
                          : "اپائنٹمنٹ ڈیسک",
                      body:
                        locale === "en"
                          ? "Patients can request appointments by form, phone, or WhatsApp."
                          : "اپنے پسندیدہ اسپیشلسٹ کے ساتھ وزٹ کی درخواست دیں۔",
                    },
                    {
                      icon: Building2,
                      title:
                        locale === "en"
                          ? "Trusted local access"
                          : "24/7 ایمرجنسی",
                      body:
                        locale === "en"
                          ? "Conveniently located near Tablighi Markaz Battagram."
                          : "فوری ٹرائیج اور ٹراما اسٹیبلائزیشن۔",
                    },
                    {
                      icon: Clock3,
                      title: locale === "en" ? "Timely patient support" : "انشورنس سپورٹ",
                      body:
                        locale === "en"
                          ? "Fast response for urgent needs and direct support for visitors."
                          : "پینل چیک اور پری اپروول رہنمائی۔",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-lg border border-white/12 bg-white/7 p-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="rounded-lg bg-white/10 p-3 text-cyan-100">
                          <item.icon className="h-5 w-5" />
                        </div>
                        <div className={locale === "ur" ? "font-arabic text-right" : ""}>
                          <h3 className="font-semibold text-white">{item.title}</h3>
                          <p className="mt-1 text-sm leading-7 text-white/72">{item.body}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 grid gap-3 rounded-lg border border-white/12 bg-slate-950/28 p-5 text-sm text-white/82">
                  <a href={`tel:${hospitalMeta.phone.replace(/\s+/g, "")}`}>{hospitalMeta.phone}</a>
                  <a href={buildWhatsAppLink(`Hello, I need help from ${hospitalMeta.name}.`)}>
                    WhatsApp: {hospitalMeta.phone}
                  </a>
                  <p>{copyText(hospitalMeta.address, locale)}</p>
                  <p>{copyText(hospitalMeta.hours, locale)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding -mt-16 relative z-20">
        <div className="container-width grid gap-4 rounded-lg bg-slate-950 px-6 py-8 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.value}
              className={["rounded-lg border border-white/10 bg-white/5 px-5 py-5", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            >
              <p className="text-3xl font-semibold text-white">{item.value}</p>
              <p className="mt-2 text-sm text-white/70">{copyText(item.label, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width grid gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="surface-card rounded-lg p-8">
            <SectionHeading
              locale={locale}
              eyebrow={locale === "en" ? "Why Choose Us" : "ہمیں کیوں منتخب کریں"}
              title={
                locale === "en"
                  ? "A more polished hospital experience for Battagram families."
                  : "بٹگرام کے خاندانوں کے لیے بہتر ہسپتال تجربہ۔"
              }
              description={
                locale === "en"
                  ? "Built around professional presentation, clearer guidance, and easier access to the care people need most."
                  : "پیشہ ورانہ انداز، واضح رہنمائی اور ضروری نگہداشت تک آسان رسائی کے گرد بنایا گیا۔"
              }
            />
            <div className="mt-8 grid gap-4">
              {[
                {
                  icon: HeartHandshake,
                  title:
                    locale === "en"
                      ? "Respectful patient communication"
                      : "باوقار مریض رابطہ",
                  body:
                    locale === "en"
                      ? "Families get straightforward contact options and a calmer care journey."
                      : "خاندانوں کو واضح رابطہ ذرائع اور زیادہ پُرسکون کیئر جرنی ملتی ہے۔",
                },
                {
                  icon: Building2,
                  title:
                    locale === "en" ? "Local, easy-to-find location" : "مقامی اور آسان مقام",
                  body:
                    locale === "en"
                      ? "The hospital is positioned near Tablighi Markaz Battagram for convenient access."
                      : "ہسپتال تبلیغی مرکز بٹگرام کے قریب واقع ہے تاکہ رسائی آسان رہے۔",
                },
                {
                  icon: Phone,
                  title:
                    locale === "en" ? "Direct contact support" : "براہ راست رابطہ سپورٹ",
                  body:
                    locale === "en"
                      ? "Patients can call or send a WhatsApp message before visiting."
                      : "مریض ہسپتال آنے سے پہلے کال یا واٹس ایپ کے ذریعے رابطہ کر سکتے ہیں۔",
                },
              ].map((item) => (
                <div key={item.title} className="rounded-lg border border-slate-200 bg-white p-5">
                  <div className="flex items-start gap-4">
                    <div className="rounded-lg bg-teal-50 p-3 text-teal-700">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div className={locale === "ur" ? "font-arabic text-right" : ""}>
                      <h3 className="font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-1 text-sm leading-7 text-slate-600">{item.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="brand-panel rounded-lg p-8">
            <div className={locale === "ur" ? "font-arabic text-right" : ""}>
              <p className="text-sm font-semibold uppercase tracking-tight text-cyan-100">
                {locale === "en" ? "Visit the hospital" : "ہسپتال آئیں"}
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-white">
                {locale === "en"
                  ? "Close to the community, ready to help."
                  : "کمیونٹی کے قریب، مدد کے لیے تیار۔"}
              </h2>
              <p className="mt-4 text-base leading-8 text-white/78">
                {locale === "en"
                  ? "Patients can call, send a WhatsApp message, or submit an online appointment request before visiting."
                  : "مریض ہسپتال آنے سے پہلے کال، واٹس ایپ یا آن لائن اپائنٹمنٹ درخواست بھیج سکتے ہیں۔"}
              </p>
            </div>

            <div className="mt-8 grid gap-4">
              {[
                {
                  label: locale === "en" ? "Phone" : "فون",
                  value: hospitalMeta.phone,
                  href: `tel:${hospitalMeta.phone.replace(/\s+/g, "")}`,
                },
                {
                  label: "WhatsApp",
                  value: hospitalMeta.phone,
                  href: whatsappAppointmentLink,
                },
                {
                  label: locale === "en" ? "Address" : "پتہ",
                  value: copyText(hospitalMeta.address, locale),
                  href: hospitalMeta.mapEmbed,
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "WhatsApp" ? "_blank" : undefined}
                  rel={item.label === "WhatsApp" ? "noreferrer" : undefined}
                  className="rounded-lg border border-white/12 bg-white/7 px-5 py-4"
                >
                  <p className="text-sm font-semibold uppercase tracking-tight text-cyan-100">
                    {item.label}
                  </p>
                  <p className="mt-2 text-base text-white">{item.value}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Departments" : "شعبے"}
            title={copyText(homeCopy.specialtyTitle, locale)}
            description={copyText(homeCopy.specialtyText, locale)}
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {departments.map((department) => (
              <Link
                key={department.slug}
                href={localizePath(locale, `departments/${department.slug}`)}
                className="surface-card overflow-hidden rounded-lg transition hover:-translate-y-0.5"
              >
                <div className="relative h-64">
                  <Image src={department.image} alt={copyText(department.title, locale)} fill className="object-cover" />
                </div>
                <div className={["p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                  <div className="flex items-center gap-3 text-teal-700">
                    <department.icon className="h-5 w-5" />
                    <p className="text-sm font-semibold uppercase tracking-tight">
                      {locale === "en" ? "Specialty care" : "اسپیشلٹی کیئر"}
                    </p>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                    {copyText(department.title, locale)}
                  </h3>
                  <p className="mt-3 text-base leading-8 text-slate-600">
                    {copyText(department.summary, locale)}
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
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Consultants" : "کنسلٹنٹس"}
            title={copyText(homeCopy.doctorTitle, locale)}
            description={copyText(homeCopy.doctorText, locale)}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {doctors.slice(0, 4).map((doctor) => (
              <Link
                key={doctor.slug}
                href={localizePath(locale, `doctors/${doctor.slug}`)}
                className="surface-card overflow-hidden rounded-lg"
              >
                <div className="grid md:grid-cols-[220px_1fr]">
                  <div className="relative min-h-72">
                    <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                  </div>
                  <div className={["p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                    <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                      {copyText(
                        departments.find((item) => item.slug === doctor.departmentSlug)!.title,
                        locale,
                      )}
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold text-slate-950">{doctor.name}</h3>
                    <p className="mt-2 text-base text-slate-600">{copyText(doctor.title, locale)}</p>
                    <p className="mt-4 text-sm font-medium text-slate-500">{doctor.experience}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {doctor.expertise[locale].map((item) => (
                        <span key={item} className="chip rounded-full px-3 py-1 text-xs font-semibold">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width rounded-[24px] bg-slate-950 px-6 py-14 sm:px-10">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Services" : "خدمات"}
            title={copyText(homeCopy.serviceTitle, locale)}
            description={copyText(homeCopy.serviceText, locale)}
            light
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.slug}
                className={["rounded-lg border border-white/10 bg-white/5 p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
              >
                <h3 className="text-xl font-semibold text-white">
                  {copyText(service.title, locale)}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/72">
                  {copyText(service.summary, locale)}
                </p>
                <ul className="mt-5 grid gap-2 text-sm text-white/82">
                  {service.points[locale].map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <BadgeCheck className="mt-1 h-4 w-4 shrink-0 text-teal-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <SectionHeading
              locale={locale}
              eyebrow={locale === "en" ? "Appointments" : "اپائنٹمنٹ"}
              title={locale === "en" ? "Request care with the right team." : "صحیح ٹیم کے ساتھ نگہداشت کی درخواست دیں۔"}
              description={locale === "en" ? "Share your preferred specialist, date, and contact details. Our scheduling team follows up quickly and can continue the conversation on WhatsApp." : "اپنا پسندیدہ اسپیشلسٹ، تاریخ اور رابطہ معلومات شیئر کریں۔ ہماری شیڈولنگ ٹیم جلد رابطہ کرے گی اور واٹس ایپ پر بھی بات جاری رکھی جا سکتی ہے۔"}
            />
            <div className={["mt-8 grid gap-4", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
              {[
                {
                  icon: Stethoscope,
                  title: locale === "en" ? "Consultant matching" : "کنسلٹنٹ میچنگ",
                  body: locale === "en" ? "Route your request to the right specialty and doctor." : "آپ کی درخواست کو درست شعبے اور ڈاکٹر تک پہنچایا جاتا ہے۔",
                },
                {
                  icon: Clock3,
                  title: locale === "en" ? "Fast response" : "تیز رسپانس",
                  body: locale === "en" ? "Same-day review during business hours with urgent escalation." : "کاروباری اوقات میں اسی دن جائزہ، اور فوری کیسز میں تیز اسکیلیشن۔",
                },
                {
                  icon: MapPin,
                  title: locale === "en" ? "On-site guidance" : "آن سائٹ رہنمائی",
                  body: locale === "en" ? "Patients receive arrival and contact guidance once scheduled." : "شیڈول ہونے کے بعد مریض کو آمد اور رابطے کی رہنمائی دی جاتی ہے۔",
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
          <AppointmentForm locale={locale} />
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Insurance" : "انشورنس"}
            title={copyText(homeCopy.insuranceTitle, locale)}
            description={copyText(homeCopy.insuranceText, locale)}
            align="center"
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

      <section className="section-padding pt-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Stories" : "آراء"}
            title={copyText(homeCopy.testimonialTitle, locale)}
            description={copyText(homeCopy.testimonialText, locale)}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className={["surface-card rounded-lg p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
              >
                <p className="text-base leading-8 text-slate-700">
                  &quot;{copyText(testimonial.quote, locale)}&quot;
                </p>
                <div className="mt-6">
                  <p className="font-semibold text-slate-950">{testimonial.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{copyText(testimonial.role, locale)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding pt-24">
        <div className="container-width">
          <SectionHeading
            locale={locale}
            eyebrow={locale === "en" ? "Insights" : "مضامین"}
            title={locale === "en" ? "Latest guidance from our teams." : "ہماری ٹیموں کی تازہ رہنمائی۔"}
            description={locale === "en" ? "Health education, preventive advice, and practical guidance for patients and families." : "مریضوں اور خاندانوں کے لیے صحت کی تعلیم، احتیاطی مشورے اور عملی رہنمائی۔"}
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                href={localizePath(locale, `blog/${post.slug}`)}
                className="surface-card overflow-hidden rounded-lg"
              >
                <div className="relative h-64">
                  <Image src={post.image} alt={copyText(post.title, locale)} fill className="object-cover" />
                </div>
                <div className={["p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                  <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                    {copyText(post.category, locale)}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold text-slate-950">
                    {copyText(post.title, locale)}
                  </h3>
                  <p className="mt-3 text-base leading-8 text-slate-600">
                    {copyText(post.excerpt, locale)}
                  </p>
                  <p className="mt-5 text-sm text-slate-500">
                    {post.date} | {copyText(post.readTime, locale)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding py-24">
        <div className="container-width grid gap-10 lg:grid-cols-[1fr_0.95fr]">
          <div>
            <SectionHeading
              locale={locale}
              eyebrow={locale === "en" ? "FAQs" : "سوالات"}
              title={copyText(homeCopy.faqTitle, locale)}
              description={copyText(homeCopy.faqText, locale)}
            />
            <div className="mt-8">
              <FaqAccordion locale={locale} items={faqs} />
            </div>
          </div>
          <div className="surface-card overflow-hidden rounded-lg">
            <div className="relative h-full min-h-[520px]">
              <Image
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=1200&q=80"
                alt="Patient support"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/35 to-transparent" />
              <div className={["absolute inset-x-0 bottom-0 p-8 text-white", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                <p className="text-sm font-semibold uppercase tracking-tight text-teal-200">
                  {locale === "en" ? "Patient support" : "مریض سپورٹ"}
                </p>
                <h3 className="mt-3 text-3xl font-semibold">
                  {locale === "en"
                    ? "Need direct help before your visit?"
                    : "کیا وزٹ سے پہلے براہ راست مدد چاہیے؟"}
                </h3>
                <p className="mt-4 max-w-lg text-base leading-8 text-white/80">
                  {locale === "en"
                    ? "Reach the care team by phone, WhatsApp, or the contact page for admissions, insurance, and specialist guidance."
                    : "داخلہ، انشورنس اور اسپیشلسٹ رہنمائی کے لیے فون، واٹس ایپ یا کانٹیکٹ پیج کے ذریعے کیئر ٹیم سے رابطہ کریں۔"}
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={localizePath(locale, "contact")}
                    className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 font-semibold text-slate-950"
                  >
                    {locale === "en" ? "Contact support" : "سپورٹ سے رابطہ"}
                  </Link>
                  <a
                    href={`tel:${hospitalMeta.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3 font-semibold text-white"
                  >
                    {hospitalMeta.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
