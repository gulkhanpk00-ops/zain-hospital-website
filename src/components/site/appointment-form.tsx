"use client";

import Link from "next/link";
import { LoaderCircle } from "lucide-react";
import { useState } from "react";

import type { AppointmentPayload } from "@/lib/forms";
import type { Locale } from "@/lib/locales";
import { localizePath } from "@/lib/locales";
import { copyText, departments, doctors } from "@/lib/site-content";

const initialState: AppointmentPayload = {
  fullName: "",
  phone: "",
  whatsapp: "",
  email: "",
  language: "English",
  department: "",
  doctor: "",
  preferredDate: "",
  preferredTime: "",
  visitType: "In-person",
  notes: "",
  consent: true,
};

export function AppointmentForm({ locale }: { locale: Locale }) {
  const [form, setForm] = useState<AppointmentPayload>(initialState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [whatsAppLink, setWhatsAppLink] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const response = await fetch("/api/appointments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    if (!response.ok) {
      setStatus("error");
      setMessage(data.message);
      return;
    }

    setStatus("success");
    setMessage(data.message);
    setWhatsAppLink(data.whatsappLink);
    setForm(initialState);
  }

  return (
    <div className="surface-card rounded-lg p-6 sm:p-8">
      <form className="grid gap-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            placeholder={locale === "en" ? "Full name" : "پورا نام"}
            value={form.fullName}
            onChange={(event) => setForm((current) => ({ ...current, fullName: event.target.value }))}
          />
          <input
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            placeholder={locale === "en" ? "Phone number" : "فون نمبر"}
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            placeholder={locale === "en" ? "WhatsApp number" : "واٹس ایپ نمبر"}
            value={form.whatsapp}
            onChange={(event) => setForm((current) => ({ ...current, whatsapp: event.target.value }))}
          />
          <input
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            placeholder={locale === "en" ? "Email address" : "ای میل ایڈریس"}
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <select
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            value={form.department}
            onChange={(event) => setForm((current) => ({ ...current, department: event.target.value, doctor: "" }))}
          >
            <option value="">{locale === "en" ? "Select department" : "شعبہ منتخب کریں"}</option>
            {departments.map((department) => (
              <option key={department.slug} value={department.slug}>
                {copyText(department.title, locale)}
              </option>
            ))}
          </select>
          <select
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            value={form.doctor}
            onChange={(event) => setForm((current) => ({ ...current, doctor: event.target.value }))}
          >
            <option value="">{locale === "en" ? "Preferred doctor (optional)" : "پسندیدہ ڈاکٹر (اختیاری)"}</option>
            {doctors
              .filter((doctor) => !form.department || doctor.departmentSlug === form.department)
              .map((doctor) => (
                <option key={doctor.slug} value={doctor.slug}>
                  {doctor.name}
                </option>
              ))}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            type="date"
            className="input-base"
            value={form.preferredDate}
            onChange={(event) => setForm((current) => ({ ...current, preferredDate: event.target.value }))}
          />
          <select
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            value={form.preferredTime}
            onChange={(event) => setForm((current) => ({ ...current, preferredTime: event.target.value }))}
          >
            <option value="">{locale === "en" ? "Preferred time" : "پسندیدہ وقت"}</option>
            <option value="09:00 - 12:00">{locale === "en" ? "Morning" : "صبح"}</option>
            <option value="12:00 - 16:00">{locale === "en" ? "Afternoon" : "دوپہر"}</option>
            <option value="16:00 - 20:00">{locale === "en" ? "Evening" : "شام"}</option>
          </select>
          <select
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            value={form.visitType}
            onChange={(event) => setForm((current) => ({ ...current, visitType: event.target.value }))}
          >
            <option value="In-person">{locale === "en" ? "In-person" : "ان-پرسن"}</option>
            <option value="Second opinion">{locale === "en" ? "Second opinion" : "سیکنڈ اوپینین"}</option>
            <option value="Corporate / panel">{locale === "en" ? "Corporate / panel" : "کارپوریٹ / پینل"}</option>
          </select>
        </div>
        <textarea
          rows={4}
          className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
          placeholder={locale === "en" ? "Symptoms or notes" : "علامات یا اضافی نوٹس"}
          value={form.notes}
          onChange={(event) => setForm((current) => ({ ...current, notes: event.target.value }))}
        />
        <label
          className={[
            "flex items-start gap-3 text-sm text-slate-600",
            locale === "ur" ? "font-arabic flex-row-reverse text-right" : "",
          ].join(" ")}
        >
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(event) => setForm((current) => ({ ...current, consent: event.target.checked }))}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600"
          />
          <span>
            {locale === "en"
              ? "I agree to be contacted by phone, email, and WhatsApp regarding this request."
              : "میں اس درخواست کے حوالے سے فون، ای میل اور واٹس ایپ کے ذریعے رابطے کی اجازت دیتا/دیتی ہوں۔"}
          </span>
        </label>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-70"
          >
            {status === "submitting" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {locale === "en" ? "Send appointment request" : "اپائنٹمنٹ درخواست بھیجیں"}
          </button>
          <Link
            href={localizePath(locale, "contact")}
            className={["text-sm font-semibold text-teal-700", locale === "ur" ? "font-arabic" : ""].join(" ")}
          >
            {locale === "en" ? "Need urgent support? Contact us now." : "فوری مدد چاہیے؟ ابھی رابطہ کریں۔"}
          </Link>
        </div>
        {message ? (
          <div
            className={[
              "rounded-lg px-4 py-3 text-sm",
              status === "success" ? "bg-teal-50 text-teal-800" : "bg-rose-50 text-rose-800",
              locale === "ur" ? "font-arabic text-right" : "",
            ].join(" ")}
          >
            <p>{message}</p>
            {status === "success" && whatsAppLink ? (
              <a
                href={whatsAppLink}
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex font-semibold text-teal-700 underline"
              >
                {locale === "en" ? "Continue on WhatsApp" : "واٹس ایپ پر جاری رکھیں"}
              </a>
            ) : null}
          </div>
        ) : null}
      </form>
    </div>
  );
}
