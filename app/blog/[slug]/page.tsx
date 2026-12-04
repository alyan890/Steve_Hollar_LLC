import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { POSTS, getPost } from "@/lib/posts";
import { SERVICES } from "@/lib/services";
import { SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.metaDescription,
    alternates: { canonical: `/blog/${p.slug}` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.metaDescription,
      url: `/blog/${p.slug}`,
      images: [p.image.src],
      publishedTime: p.datePublished,
      modifiedTime: p.dateModified,
    },
  };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();

  const related = SERVICES.filter((s) => p.relatedServices.includes(s.slug));
  const more = POSTS.filter((o) => o.slug !== p.slug);
  const dateLabel = new Date(p.dateModified + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

  return (
    <main>
      <PageHeader eyebrow="Concrete Tips & Answers" title={p.title.toUpperCase()} />

      <article className="py-16 bg-charcoal">
        <div className="mx-auto max-w-3xl px-6">
          <p className="font-mono text-xs uppercase tracking-widest text-concrete-light mb-8">
            By Steve Hollar Concrete LLC &middot; Apopka, FL &middot; Updated <time dateTime={p.dateModified}>{dateLabel}</time>
          </p>

          <div className="border-l-4 border-safety-green bg-charcoal-soft p-6 mb-10">
            <p className="font-mono text-safety-green uppercase tracking-widest text-xs mb-2">Short answer</p>
            <p className="text-lg text-off-white leading-relaxed">{p.shortAnswer}</p>
          </div>

          <div className="relative aspect-16/9 overflow-hidden mb-10">
            <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover" priority />
          </div>

          {p.sections.map((sec) => (
            <section key={sec.h2} className="mb-10">
              <h2 className="font-display text-2xl md:text-3xl mb-4">{sec.h2.toUpperCase()}</h2>
              {sec.paras.map((t) => (
                <p key={t.slice(0, 30)} className="text-concrete-light leading-relaxed mb-4">{t}</p>
              ))}
              {sec.list && (
                <ul className="space-y-3">
                  {sec.list.map((it) => (
                    <li key={it} className="flex gap-3 text-concrete-light"><span className="mt-2 w-2 h-2 bg-safety-green shrink-0" />{it}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="border border-concrete/20 p-6 mt-12">
            <h2 className="font-display text-2xl mb-3">NEED A CONCRETE PRO IN CENTRAL FLORIDA?</h2>
            <p className="text-concrete-light mb-4">
              Steve Hollar Concrete is a 3rd-generation, BBB A+ accredited contractor in {SITE.city}, FL serving {SITE.serviceAreaText}. Free estimates.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={`tel:${SITE.phone}`} className="bg-safety-green text-caution-black font-mono font-bold uppercase tracking-wider px-6 py-3">Call {SITE.phone}</a>
              {related.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="border-2 border-off-white font-mono font-bold uppercase tracking-wider px-6 py-3 hover:border-safety-green hover:text-safety-green">
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FaqSection faqs={p.faqs} heading="QUICK ANSWERS" />

      {more.length > 0 && (
        <section className="py-16 bg-charcoal">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-display text-2xl md:text-3xl mb-6">MORE CONCRETE ANSWERS</h2>
            <ul className="space-y-3">
              {more.map((o) => (
                <li key={o.slug}>
                  <Link href={`/blog/${o.slug}`} className="border-b border-safety-green hover:text-safety-green">{o.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.metaDescription,
          image: absoluteUrl(p.image.src),
          datePublished: p.datePublished,
          dateModified: p.dateModified,
          mainEntityOfPage: absoluteUrl(`/blog/${p.slug}`),
          author: { "@id": `${SITE.url}/#business` },
          publisher: { "@id": `${SITE.url}/#business` },
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: p.title, path: `/blog/${p.slug}` },
        ])}
      />
    </main>
  );
}
