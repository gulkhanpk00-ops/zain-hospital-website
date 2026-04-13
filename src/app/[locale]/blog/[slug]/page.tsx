import Image from "next/image";
import { notFound } from "next/navigation";

import { isLocale } from "@/lib/locales";
import { buildMetadata } from "@/lib/seo";
import { copyText, getBlogPost } from "@/lib/site-content";
import { PageHero } from "@/components/site/page-hero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const post = getBlogPost(slug);
  if (!post) {
    return {};
  }

  return buildMetadata({
    locale,
    title: copyText(post.title, locale),
    description: copyText(post.excerpt, locale),
    path: `/blog/${slug}`,
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const post = getBlogPost(slug);
  if (!post) {
    notFound();
  }

  return (
    <>
      <PageHero
        locale={locale}
        title={copyText(post.title, locale)}
        description={copyText(post.excerpt, locale)}
      />
      <section className="section-padding py-16">
        <div className="container-width">
          <div className="relative h-[420px] overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt={copyText(post.title, locale)}
              fill
              className="object-cover"
            />
          </div>
          <article
            className={[
              "surface-card mx-auto mt-8 max-w-4xl rounded-lg p-8",
              locale === "ur" ? "font-arabic text-right" : "",
            ].join(" ")}
          >
            <p className="text-sm font-semibold uppercase tracking-tight text-teal-700">
              {copyText(post.category, locale)} | {post.date}
            </p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950">
              {copyText(post.title, locale)}
            </h1>
            <div className="rich-text mt-6 space-y-5 text-base">
              <p>{copyText(post.excerpt, locale)}</p>
              {(post.content?.[locale] ?? []).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
