import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { POSTS } from "@/lib/posts";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Concrete Tips & Answers for Central Florida Homeowners",
  description:
    "Straight answers about concrete driveways, patios, cracks and repairs in Orange, Seminole and Lake County, FL from Steve Hollar Concrete in Apopka.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
  return (
    <main>
      <PageHeader eyebrow="Concrete Tips & Answers" title="THE CONCRETE BLOG" />
      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((p) => (
            <article key={p.slug} className="bg-charcoal-soft border border-concrete/20 flex flex-col">
              <Link href={`/blog/${p.slug}`} className="relative block aspect-16/10 overflow-hidden">
                <Image src={p.image.src} alt={p.image.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
              </Link>
              <div className="p-6 flex flex-col flex-1">
                <time dateTime={p.datePublished} className="font-mono text-xs text-safety-green uppercase tracking-widest">
                  {new Date(p.datePublished + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                </time>
                <h2 className="text-xl font-semibold mt-2 mb-3">
                  <Link href={`/blog/${p.slug}`} className="hover:text-safety-green">{p.title}</Link>
                </h2>
                <p className="text-concrete-light text-sm flex-1">{p.excerpt}</p>
                <Link href={`/blog/${p.slug}`} className="mt-4 font-mono text-sm uppercase tracking-wider text-safety-green">
                  Read the answer &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
    </main>
  );
}
