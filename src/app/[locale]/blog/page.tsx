import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { PageHero } from "@/components/site/page-hero";
import { buildMetadata } from "@/lib/seo";
import { isLocale, localizePath } from "@/lib/locales";
import { blogPosts, copyText, pageIntroCopy } from "@/lib/site-content";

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
    title: locale === "en" ? "Health Blog" : "ہیلتھ بلاگ",
    description: pageIntroCopy.blog.description[locale],
    path: "/blog",
  });
}

export default async function BlogPage({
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
        title={pageIntroCopy.blog.title[locale]}
        description={pageIntroCopy.blog.description[locale]}
      />
      <section className="section-padding py-16">
        <div className="container-width grid gap-6 lg:grid-cols-3">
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
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">
                  {copyText(post.title, locale)}
                </h2>
                <p className="mt-3 text-base leading-8 text-slate-600">
                  {copyText(post.excerpt, locale)}
                </p>
                <p className="mt-5 text-sm text-slate-500">
                  {post.date} · {copyText(post.readTime, locale)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
