import type { Locale } from "@/lib/locales";

type SectionHeadingProps = {
  locale: Locale;
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "start" | "center";
  light?: boolean;
};

export function SectionHeading({
  locale,
  eyebrow,
  title,
  description,
  align = "start",
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={[
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "",
        locale === "ur" ? "font-arabic" : "",
      ].join(" ")}
    >
      {eyebrow ? (
        <p
          className={[
            "text-sm font-semibold uppercase tracking-tight",
            light ? "text-teal-100/90" : "text-teal-700",
          ].join(" ")}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={[
          "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
          light ? "text-white" : "text-slate-950",
        ].join(" ")}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={[
            "mt-4 text-base leading-8 sm:text-lg",
            light ? "text-slate-100/80" : "text-slate-600",
          ].join(" ")}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
