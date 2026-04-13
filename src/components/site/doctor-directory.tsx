"use client";

import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import type { Locale } from "@/lib/locales";
import { localizePath } from "@/lib/locales";
import { copyText, departments, type Doctor } from "@/lib/site-content";

export function DoctorDirectory({
  doctors,
  locale,
}: {
  doctors: Doctor[];
  locale: Locale;
}) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("all");

  const filteredDoctors = useMemo(
    () =>
      doctors.filter((doctor) => {
        const matchesQuery =
          doctor.name.toLowerCase().includes(query.toLowerCase()) ||
          copyText(doctor.title, locale).toLowerCase().includes(query.toLowerCase());
        const matchesDepartment =
          department === "all" || doctor.departmentSlug === department;
        return matchesQuery && matchesDepartment;
      }),
    [department, doctors, locale, query],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-lg bg-slate-950 px-5 py-5 sm:grid-cols-[1.1fr_0.9fr]">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={locale === "en" ? "Search by name or specialty" : "نام یا اسپیشلٹی سے تلاش کریں"}
            className={["input-base pl-11", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
          />
        </label>
        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
        >
          <option value="all">{locale === "en" ? "All departments" : "تمام شعبے"}</option>
          {departments.map((item) => (
            <option key={item.slug} value={item.slug}>
              {copyText(item.title, locale)}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {filteredDoctors.map((doctor) => {
          const departmentTitle =
            departments.find((departmentItem) => departmentItem.slug === doctor.departmentSlug)?.title;

          return (
            <Link
              key={doctor.slug}
              href={localizePath(locale, `doctors/${doctor.slug}`)}
              className="surface-card overflow-hidden rounded-lg transition hover:-translate-y-0.5"
            >
              <div className="grid h-full md:grid-cols-[220px_1fr]">
                <div className="relative min-h-64">
                  <Image src={doctor.image} alt={doctor.name} fill className="object-cover" />
                </div>
                <div className={["p-6", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}>
                  <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
                    {departmentTitle ? copyText(departmentTitle, locale) : ""}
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
          );
        })}
      </div>
    </div>
  );
}
