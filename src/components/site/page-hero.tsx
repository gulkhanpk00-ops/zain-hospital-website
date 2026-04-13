import type { Locale } from "@/lib/locales";

type PageHeroProps = {
  locale: Locale;
  title: string;
  description: string;
};

export function PageHero({ locale, title, description }: PageHeroProps) {
  return (
    <section className="section-padding pt-40">
      <div className="container-width">
        <div className="brand-panel overflow-hidden rounded-lg px-6 py-12 sm:px-10">
          <div className={["max-w-3xl", locale === "ur" ? "font-arabic" : ""].join(" ")}>
            <p className="text-sm font-semibold uppercase tracking-tight text-cyan-100">
              {locale === "en"
                ? "Zain General And Surgical Hospital Battagram"
                : "زین جنرل اینڈ سرجیکل ہسپتال بٹگرام"}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-100/84 sm:text-lg">
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
