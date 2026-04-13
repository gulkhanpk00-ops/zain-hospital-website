"use client";

import { Download, Plus, Save, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";

import type {
  AdminContent,
  BlogPost,
  CareerOpening,
  DepartmentSeed,
  Doctor,
  FaqItem,
  HospitalMeta,
  Service,
  Testimonial,
} from "@/lib/site-content";
import { departmentIconOptions } from "@/lib/site-content";

type TabKey =
  | "preferences"
  | "departments"
  | "doctors"
  | "services"
  | "insurance"
  | "blog"
  | "careers"
  | "faqs"
  | "testimonials";

const tabs: { key: TabKey; label: string }[] = [
  { key: "preferences", label: "Preferences" },
  { key: "departments", label: "Departments" },
  { key: "doctors", label: "Doctors" },
  { key: "services", label: "Services" },
  { key: "insurance", label: "Insurance" },
  { key: "blog", label: "Blog" },
  { key: "careers", label: "Careers" },
  { key: "faqs", label: "FAQs" },
  { key: "testimonials", label: "Testimonials" },
];

export function AdminPanel() {
  const [password, setPassword] = useState("");
  const [content, setContent] = useState<AdminContent | null>(null);
  const [status, setStatus] = useState<string>("");
  const [activeTab, setActiveTab] = useState<TabKey>("preferences");
  const [loading, setLoading] = useState(false);

  const authorizedHeaders = useMemo(
    () => {
      const headers = new Headers();
      if (password) {
        headers.set("x-admin-password", password);
      }
      return headers;
    },
    [password],
  );

  async function loadContent() {
    setLoading(true);
    setStatus("");

    const response = await fetch("/api/admin/content", {
      headers: authorizedHeaders,
    });

    if (!response.ok) {
      setLoading(false);
      setStatus("Could not open admin content. Check the admin password if one is configured.");
      return;
    }

    const data = (await response.json()) as AdminContent;
    setContent(data);
    setLoading(false);
  }

  async function saveContent() {
    if (!content) {
      return;
    }

    setLoading(true);
    setStatus("");

    const headers = new Headers(authorizedHeaders);
    headers.set("Content-Type", "application/json");

    const response = await fetch("/api/admin/content", {
      method: "PUT",
      headers,
      body: JSON.stringify(content),
    });

    const data = (await response.json()) as { message?: string };

    setLoading(false);
    setStatus(data.message ?? "Saved.");
  }

  function downloadJson() {
    if (!content) {
      return;
    }

    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "content-overrides.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  if (!content) {
    return (
      <div className="section-padding pt-32 pb-20">
        <div className="container-width max-w-3xl">
          <div className="surface-card rounded-lg p-8">
            <h1 className="text-3xl font-semibold text-slate-950">Admin Content Manager</h1>
            <p className="mt-4 text-base leading-8 text-slate-600">
              Use this panel to manage hospital preferences, departments, doctors,
              services, insurance partners, blog posts, career openings, FAQs, and
              testimonials. Save changes locally, then commit and push them so your live
              Vercel website updates too.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-[1fr_auto]">
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Admin password (leave blank if not configured)"
                className="input-base"
              />
              <button
                type="button"
                onClick={loadContent}
                className="rounded-full bg-slate-950 px-6 py-3 font-semibold text-white"
                disabled={loading}
              >
                {loading ? "Opening..." : "Open admin"}
              </button>
            </div>
            {status ? (
              <p className="mt-4 rounded-lg bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {status}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section-padding pt-28 pb-20">
      <div className="container-width">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Admin Content Manager</h1>
            <p className="mt-2 text-sm text-slate-600">
              Full website controls for hospital content, blogs, careers, FAQs, and trust
              sections.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={downloadJson}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700"
            >
              <Download className="h-4 w-4" />
              Download JSON
            </button>
            <button
              type="button"
              onClick={saveContent}
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
              disabled={loading}
            >
              <Save className="h-4 w-4" />
              {loading ? "Saving..." : "Save content"}
            </button>
          </div>
        </div>

        {status ? (
          <p className="mt-4 rounded-lg bg-teal-50 px-4 py-3 text-sm text-teal-800">
            {status}
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={[
                "rounded-full px-4 py-2 text-sm font-semibold",
                activeTab === tab.key
                  ? "bg-slate-950 text-white"
                  : "border border-slate-200 bg-white text-slate-700",
              ].join(" ")}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8">
          {activeTab === "preferences" ? (
            <PreferencesEditor
              value={content.hospitalMeta}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, hospitalMeta: next } : current))
              }
            />
          ) : null}

          {activeTab === "departments" ? (
            <DepartmentsEditor
              value={content.departments}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, departments: next } : current))
              }
            />
          ) : null}

          {activeTab === "doctors" ? (
            <DoctorsEditor
              value={content.doctors}
              departmentOptions={content.departments.map((department) => ({
                slug: department.slug,
                label: department.title.en,
              }))}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, doctors: next } : current))
              }
            />
          ) : null}

          {activeTab === "services" ? (
            <ServicesEditor
              value={content.services}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, services: next } : current))
              }
            />
          ) : null}

          {activeTab === "insurance" ? (
            <InsuranceEditor
              value={content.insurancePartners}
              onChange={(next) =>
                setContent((current) =>
                  current ? { ...current, insurancePartners: next } : current,
                )
              }
            />
          ) : null}

          {activeTab === "blog" ? (
            <BlogPostsEditor
              value={content.blogPosts}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, blogPosts: next } : current))
              }
            />
          ) : null}

          {activeTab === "careers" ? (
            <CareersEditor
              value={content.careerOpenings}
              onChange={(next) =>
                setContent((current) =>
                  current ? { ...current, careerOpenings: next } : current,
                )
              }
            />
          ) : null}

          {activeTab === "faqs" ? (
            <FaqsEditor
              value={content.faqs}
              onChange={(next) =>
                setContent((current) => (current ? { ...current, faqs: next } : current))
              }
            />
          ) : null}

          {activeTab === "testimonials" ? (
            <TestimonialsEditor
              value={content.testimonials}
              onChange={(next) =>
                setContent((current) =>
                  current ? { ...current, testimonials: next } : current,
                )
              }
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

function PreferencesEditor({
  value,
  onChange,
}: {
  value: HospitalMeta;
  onChange: (value: HospitalMeta) => void;
}) {
  return (
    <div className="surface-card rounded-lg p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Hospital name"
          value={value.name}
          onChange={(next) => onChange({ ...value, name: next })}
        />
        <Field
          label="Short name"
          value={value.shortName}
          onChange={(next) => onChange({ ...value, shortName: next })}
        />
        <Field
          label="Phone"
          value={value.phone}
          onChange={(next) => onChange({ ...value, phone: next })}
        />
        <Field
          label="WhatsApp number"
          value={value.whatsappNumber}
          onChange={(next) => onChange({ ...value, whatsappNumber: next })}
        />
        <Field
          label="Emergency number"
          value={value.emergencyPhone}
          onChange={(next) => onChange({ ...value, emergencyPhone: next })}
        />
        <Field
          label="Email"
          value={value.email}
          onChange={(next) => onChange({ ...value, email: next })}
        />
        <Field
          label="Address (EN)"
          value={value.address.en}
          onChange={(next) =>
            onChange({ ...value, address: { ...value.address, en: next } })
          }
        />
        <Field
          label="Address (UR)"
          value={value.address.ur}
          onChange={(next) =>
            onChange({ ...value, address: { ...value.address, ur: next } })
          }
        />
        <Field
          label="Location (EN)"
          value={value.location.en}
          onChange={(next) =>
            onChange({ ...value, location: { ...value.location, en: next } })
          }
        />
        <Field
          label="Location (UR)"
          value={value.location.ur}
          onChange={(next) =>
            onChange({ ...value, location: { ...value.location, ur: next } })
          }
        />
        <Field
          label="Tagline (EN)"
          value={value.tagline.en}
          onChange={(next) =>
            onChange({ ...value, tagline: { ...value.tagline, en: next } })
          }
        />
        <Field
          label="Tagline (UR)"
          value={value.tagline.ur}
          onChange={(next) =>
            onChange({ ...value, tagline: { ...value.tagline, ur: next } })
          }
        />
        <Field
          label="Hours (EN)"
          value={value.hours.en}
          onChange={(next) =>
            onChange({ ...value, hours: { ...value.hours, en: next } })
          }
        />
        <Field
          label="Hours (UR)"
          value={value.hours.ur}
          onChange={(next) =>
            onChange({ ...value, hours: { ...value.hours, ur: next } })
          }
        />
        <Field
          label="Facebook URL"
          value={value.socialLinks.facebook}
          onChange={(next) =>
            onChange({ ...value, socialLinks: { ...value.socialLinks, facebook: next } })
          }
        />
        <Field
          label="Instagram URL"
          value={value.socialLinks.instagram}
          onChange={(next) =>
            onChange({ ...value, socialLinks: { ...value.socialLinks, instagram: next } })
          }
        />
        <Field
          label="LinkedIn URL"
          value={value.socialLinks.linkedin}
          onChange={(next) =>
            onChange({ ...value, socialLinks: { ...value.socialLinks, linkedin: next } })
          }
        />
      </div>

      <div className="mt-4">
        <Field
          label="Google map embed URL"
          value={value.mapEmbed}
          onChange={(next) => onChange({ ...value, mapEmbed: next })}
        />
      </div>
    </div>
  );
}

function DepartmentsEditor({
  value,
  onChange,
}: {
  value: DepartmentSeed[];
  onChange: (value: DepartmentSeed[]) => void;
}) {
  function updateItem(index: number, next: DepartmentSeed) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              slug: `department-${value.length + 1}`,
              iconName: "HeartPulse",
              image: "",
              title: { en: "", ur: "" },
              summary: { en: "", ur: "" },
              detail: { en: "", ur: "" },
              highlights: { en: [""], ur: [""] },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add department
      </button>
      {value.map((item, index) => (
        <div key={`${item.slug}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">
              Department {index + 1}
            </h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Slug"
              value={item.slug}
              onChange={(next) => updateItem(index, { ...item, slug: next })}
            />
            <SelectField
              label="Icon"
              value={item.iconName}
              options={departmentIconOptions.map((icon) => ({ value: icon, label: icon }))}
              onChange={(next) =>
                updateItem(index, { ...item, iconName: next as DepartmentSeed["iconName"] })
              }
            />
            <Field
              label="Image URL"
              value={item.image}
              onChange={(next) => updateItem(index, { ...item, image: next })}
            />
            <Field
              label="Title (EN)"
              value={item.title.en}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, en: next } })
              }
            />
            <Field
              label="Title (UR)"
              value={item.title.ur}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, ur: next } })
              }
            />
            <Field
              label="Summary (EN)"
              value={item.summary.en}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, en: next } })
              }
            />
            <Field
              label="Summary (UR)"
              value={item.summary.ur}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, ur: next } })
              }
            />
          </div>
          <div className="mt-4 grid gap-4">
            <TextAreaField
              label="Detail (EN)"
              value={item.detail.en}
              onChange={(next) =>
                updateItem(index, { ...item, detail: { ...item.detail, en: next } })
              }
            />
            <TextAreaField
              label="Detail (UR)"
              value={item.detail.ur}
              onChange={(next) =>
                updateItem(index, { ...item, detail: { ...item.detail, ur: next } })
              }
            />
            <Field
              label="Highlights (EN, comma separated)"
              value={item.highlights.en.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  highlights: {
                    ...item.highlights,
                    en: commaList(next),
                  },
                })
              }
            />
            <Field
              label="Highlights (UR, comma separated)"
              value={item.highlights.ur.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  highlights: {
                    ...item.highlights,
                    ur: commaList(next),
                  },
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function DoctorsEditor({
  value,
  onChange,
  departmentOptions,
}: {
  value: Doctor[];
  onChange: (value: Doctor[]) => void;
  departmentOptions: { slug: string; label: string }[];
}) {
  function updateItem(index: number, next: Doctor) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              slug: `doctor-${value.length + 1}`,
              name: "",
              title: { en: "", ur: "" },
              departmentSlug: departmentOptions[0]?.slug ?? "",
              image: "",
              languages: [],
              experience: "",
              expertise: { en: [""], ur: [""] },
              biography: { en: "", ur: "" },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add doctor
      </button>
      {value.map((item, index) => (
        <div key={`${item.slug}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">Doctor {index + 1}</h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Slug"
              value={item.slug}
              onChange={(next) => updateItem(index, { ...item, slug: next })}
            />
            <Field
              label="Doctor name"
              value={item.name}
              onChange={(next) => updateItem(index, { ...item, name: next })}
            />
            <Field
              label="Title (EN)"
              value={item.title.en}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, en: next } })
              }
            />
            <Field
              label="Title (UR)"
              value={item.title.ur}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, ur: next } })
              }
            />
            <SelectField
              label="Department"
              value={item.departmentSlug}
              options={departmentOptions.map((department) => ({
                value: department.slug,
                label: department.label,
              }))}
              onChange={(next) => updateItem(index, { ...item, departmentSlug: next })}
            />
            <Field
              label="Experience"
              value={item.experience}
              onChange={(next) => updateItem(index, { ...item, experience: next })}
            />
            <Field
              label="Image URL"
              value={item.image}
              onChange={(next) => updateItem(index, { ...item, image: next })}
            />
            <Field
              label="Languages (comma separated)"
              value={item.languages.join(", ")}
              onChange={(next) =>
                updateItem(index, { ...item, languages: commaList(next) })
              }
            />
            <Field
              label="Expertise (EN, comma separated)"
              value={item.expertise.en.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  expertise: { ...item.expertise, en: commaList(next) },
                })
              }
            />
            <Field
              label="Expertise (UR, comma separated)"
              value={item.expertise.ur.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  expertise: { ...item.expertise, ur: commaList(next) },
                })
              }
            />
          </div>
          <div className="mt-4 grid gap-4">
            <TextAreaField
              label="Biography (EN)"
              value={item.biography.en}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  biography: { ...item.biography, en: next },
                })
              }
            />
            <TextAreaField
              label="Biography (UR)"
              value={item.biography.ur}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  biography: { ...item.biography, ur: next },
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function ServicesEditor({
  value,
  onChange,
}: {
  value: Service[];
  onChange: (value: Service[]) => void;
}) {
  function updateItem(index: number, next: Service) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              slug: `service-${value.length + 1}`,
              title: { en: "", ur: "" },
              summary: { en: "", ur: "" },
              points: { en: [""], ur: [""] },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add service
      </button>
      {value.map((item, index) => (
        <div key={`${item.slug}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">Service {index + 1}</h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Slug"
              value={item.slug}
              onChange={(next) => updateItem(index, { ...item, slug: next })}
            />
            <Field
              label="Title (EN)"
              value={item.title.en}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, en: next } })
              }
            />
            <Field
              label="Title (UR)"
              value={item.title.ur}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, ur: next } })
              }
            />
            <Field
              label="Summary (EN)"
              value={item.summary.en}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, en: next } })
              }
            />
            <Field
              label="Summary (UR)"
              value={item.summary.ur}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, ur: next } })
              }
            />
            <Field
              label="Points (EN, comma separated)"
              value={item.points.en.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  points: { ...item.points, en: commaList(next) },
                })
              }
            />
            <Field
              label="Points (UR, comma separated)"
              value={item.points.ur.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  points: { ...item.points, ur: commaList(next) },
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function InsuranceEditor({
  value,
  onChange,
}: {
  value: string[];
  onChange: (value: string[]) => void;
}) {
  function updateItem(index: number, next: string) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() => onChange([...value, ""])}
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add insurance partner
      </button>
      {value.map((item, index) => (
        <div key={`${item}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">
              Insurance Partner {index + 1}
            </h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6">
            <Field
              label="Partner name"
              value={item}
              onChange={(next) => updateItem(index, next)}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function BlogPostsEditor({
  value,
  onChange,
}: {
  value: BlogPost[];
  onChange: (value: BlogPost[]) => void;
}) {
  function updateItem(index: number, next: BlogPost) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              slug: `blog-post-${value.length + 1}`,
              category: { en: "", ur: "" },
              title: { en: "", ur: "" },
              excerpt: { en: "", ur: "" },
              content: { en: [""], ur: [""] },
              date: new Date().toISOString().slice(0, 10),
              readTime: { en: "5 min read", ur: "5 منٹ مطالعہ" },
              image: "",
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add blog post
      </button>
      {value.map((item, index) => (
        <div key={`${item.slug}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">Blog Post {index + 1}</h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Slug"
              value={item.slug}
              onChange={(next) => updateItem(index, { ...item, slug: next })}
            />
            <Field
              label="Publish date"
              value={item.date}
              onChange={(next) => updateItem(index, { ...item, date: next })}
            />
            <Field
              label="Category (EN)"
              value={item.category.en}
              onChange={(next) =>
                updateItem(index, { ...item, category: { ...item.category, en: next } })
              }
            />
            <Field
              label="Category (UR)"
              value={item.category.ur}
              onChange={(next) =>
                updateItem(index, { ...item, category: { ...item.category, ur: next } })
              }
            />
            <Field
              label="Title (EN)"
              value={item.title.en}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, en: next } })
              }
            />
            <Field
              label="Title (UR)"
              value={item.title.ur}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, ur: next } })
              }
            />
            <Field
              label="Read time (EN)"
              value={item.readTime.en}
              onChange={(next) =>
                updateItem(index, { ...item, readTime: { ...item.readTime, en: next } })
              }
            />
            <Field
              label="Read time (UR)"
              value={item.readTime.ur}
              onChange={(next) =>
                updateItem(index, { ...item, readTime: { ...item.readTime, ur: next } })
              }
            />
            <Field
              label="Image URL"
              value={item.image}
              onChange={(next) => updateItem(index, { ...item, image: next })}
            />
          </div>
          <div className="mt-4 grid gap-4">
            <TextAreaField
              label="Excerpt (EN)"
              value={item.excerpt.en}
              onChange={(next) =>
                updateItem(index, { ...item, excerpt: { ...item.excerpt, en: next } })
              }
            />
            <TextAreaField
              label="Excerpt (UR)"
              value={item.excerpt.ur}
              onChange={(next) =>
                updateItem(index, { ...item, excerpt: { ...item.excerpt, ur: next } })
              }
            />
            <TextAreaField
              label="Article content (EN, separate paragraphs with a blank line)"
              value={paragraphText(item.content?.en ?? [])}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  content: { ...(item.content ?? { en: [], ur: [] }), en: paragraphList(next) },
                })
              }
            />
            <TextAreaField
              label="Article content (UR, separate paragraphs with a blank line)"
              value={paragraphText(item.content?.ur ?? [])}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  content: { ...(item.content ?? { en: [], ur: [] }), ur: paragraphList(next) },
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function CareersEditor({
  value,
  onChange,
}: {
  value: CareerOpening[];
  onChange: (value: CareerOpening[]) => void;
}) {
  function updateItem(index: number, next: CareerOpening) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              slug: `career-${value.length + 1}`,
              title: { en: "", ur: "" },
              location: { en: "", ur: "" },
              type: { en: "", ur: "" },
              summary: { en: "", ur: "" },
              requirements: { en: [""], ur: [""] },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add career opening
      </button>
      {value.map((item, index) => (
        <div key={`${item.slug}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">
              Career Opening {index + 1}
            </h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Slug"
              value={item.slug}
              onChange={(next) => updateItem(index, { ...item, slug: next })}
            />
            <Field
              label="Title (EN)"
              value={item.title.en}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, en: next } })
              }
            />
            <Field
              label="Title (UR)"
              value={item.title.ur}
              onChange={(next) =>
                updateItem(index, { ...item, title: { ...item.title, ur: next } })
              }
            />
            <Field
              label="Location (EN)"
              value={item.location.en}
              onChange={(next) =>
                updateItem(index, { ...item, location: { ...item.location, en: next } })
              }
            />
            <Field
              label="Location (UR)"
              value={item.location.ur}
              onChange={(next) =>
                updateItem(index, { ...item, location: { ...item.location, ur: next } })
              }
            />
            <Field
              label="Type (EN)"
              value={item.type.en}
              onChange={(next) =>
                updateItem(index, { ...item, type: { ...item.type, en: next } })
              }
            />
            <Field
              label="Type (UR)"
              value={item.type.ur}
              onChange={(next) =>
                updateItem(index, { ...item, type: { ...item.type, ur: next } })
              }
            />
          </div>
          <div className="mt-4 grid gap-4">
            <TextAreaField
              label="Summary (EN)"
              value={item.summary.en}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, en: next } })
              }
            />
            <TextAreaField
              label="Summary (UR)"
              value={item.summary.ur}
              onChange={(next) =>
                updateItem(index, { ...item, summary: { ...item.summary, ur: next } })
              }
            />
            <Field
              label="Requirements (EN, comma separated)"
              value={item.requirements.en.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  requirements: { ...item.requirements, en: commaList(next) },
                })
              }
            />
            <Field
              label="Requirements (UR, comma separated)"
              value={item.requirements.ur.join(", ")}
              onChange={(next) =>
                updateItem(index, {
                  ...item,
                  requirements: { ...item.requirements, ur: commaList(next) },
                })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function FaqsEditor({
  value,
  onChange,
}: {
  value: FaqItem[];
  onChange: (value: FaqItem[]) => void;
}) {
  function updateItem(index: number, next: FaqItem) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              question: { en: "", ur: "" },
              answer: { en: "", ur: "" },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add FAQ
      </button>
      {value.map((item, index) => (
        <div key={`${item.question.en}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">FAQ {index + 1}</h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4">
            <TextAreaField
              label="Question (EN)"
              value={item.question.en}
              onChange={(next) =>
                updateItem(index, { ...item, question: { ...item.question, en: next } })
              }
            />
            <TextAreaField
              label="Question (UR)"
              value={item.question.ur}
              onChange={(next) =>
                updateItem(index, { ...item, question: { ...item.question, ur: next } })
              }
            />
            <TextAreaField
              label="Answer (EN)"
              value={item.answer.en}
              onChange={(next) =>
                updateItem(index, { ...item, answer: { ...item.answer, en: next } })
              }
            />
            <TextAreaField
              label="Answer (UR)"
              value={item.answer.ur}
              onChange={(next) =>
                updateItem(index, { ...item, answer: { ...item.answer, ur: next } })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function TestimonialsEditor({
  value,
  onChange,
}: {
  value: Testimonial[];
  onChange: (value: Testimonial[]) => void;
}) {
  function updateItem(index: number, next: Testimonial) {
    const clone = [...value];
    clone[index] = next;
    onChange(clone);
  }

  return (
    <div className="grid gap-6">
      <button
        type="button"
        onClick={() =>
          onChange([
            ...value,
            {
              name: "",
              role: { en: "", ur: "" },
              quote: { en: "", ur: "" },
            },
          ])
        }
        className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 font-semibold text-white"
      >
        <Plus className="h-4 w-4" />
        Add testimonial
      </button>
      {value.map((item, index) => (
        <div key={`${item.name}-${index}`} className="surface-card rounded-lg p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl font-semibold text-slate-950">
              Testimonial {index + 1}
            </h2>
            <button
              type="button"
              onClick={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))}
              className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field
              label="Name"
              value={item.name}
              onChange={(next) => updateItem(index, { ...item, name: next })}
            />
            <Field
              label="Role (EN)"
              value={item.role.en}
              onChange={(next) =>
                updateItem(index, { ...item, role: { ...item.role, en: next } })
              }
            />
            <Field
              label="Role (UR)"
              value={item.role.ur}
              onChange={(next) =>
                updateItem(index, { ...item, role: { ...item.role, ur: next } })
              }
            />
          </div>
          <div className="mt-4 grid gap-4">
            <TextAreaField
              label="Quote (EN)"
              value={item.quote.en}
              onChange={(next) =>
                updateItem(index, { ...item, quote: { ...item.quote, en: next } })
              }
            />
            <TextAreaField
              label="Quote (UR)"
              value={item.quote.ur}
              onChange={(next) =>
                updateItem(index, { ...item, quote: { ...item.quote, ur: next } })
              }
            />
          </div>
        </div>
      ))}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <input
        className="input-base"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        rows={4}
        className="input-base"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-slate-700">{label}</span>
      <select
        className="input-base"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function commaList(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
}

function paragraphList(value: string) {
  return value
    .split(/\r?\n\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function paragraphText(value: string[]) {
  return value.join("\n\n");
}
