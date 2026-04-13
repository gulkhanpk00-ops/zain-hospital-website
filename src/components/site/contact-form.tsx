"use client";

import { LoaderCircle } from "lucide-react";
import { useState } from "react";

import type { ContactPayload } from "@/lib/forms";
import type { Locale } from "@/lib/locales";

const initialContactState: ContactPayload = {
  fullName: "",
  phone: "",
  email: "",
  inquiryType: "General inquiry",
  message: "",
};

export function ContactForm({ locale }: { locale: Locale }) {
  const [form, setForm] = useState<ContactPayload>(initialContactState);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setMessage("");

    const response = await fetch("/api/contact", {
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
    setForm(initialContactState);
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
            placeholder={locale === "en" ? "Email address" : "ای میل ایڈریس"}
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          />
          <select
            className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
            value={form.inquiryType}
            onChange={(event) => setForm((current) => ({ ...current, inquiryType: event.target.value }))}
          >
            <option value="General inquiry">{locale === "en" ? "General inquiry" : "عمومی سوال"}</option>
            <option value="Insurance">{locale === "en" ? "Insurance support" : "انشورنس سپورٹ"}</option>
            <option value="Department">{locale === "en" ? "Department information" : "شعبہ جاتی معلومات"}</option>
            <option value="International">{locale === "en" ? "International patients" : "بین الاقوامی مریض"}</option>
          </select>
        </div>
        <textarea
          rows={5}
          className={["input-base", locale === "ur" ? "font-arabic text-right" : ""].join(" ")}
          placeholder={locale === "en" ? "How can we help?" : "ہم آپ کی کس طرح مدد کر سکتے ہیں؟"}
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-70"
        >
          {status === "submitting" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          {locale === "en" ? "Send message" : "پیغام بھیجیں"}
        </button>
        {message ? (
          <p
            className={[
              "rounded-lg px-4 py-3 text-sm",
              status === "success" ? "bg-teal-50 text-teal-800" : "bg-rose-50 text-rose-800",
              locale === "ur" ? "font-arabic text-right" : "",
            ].join(" ")}
          >
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
