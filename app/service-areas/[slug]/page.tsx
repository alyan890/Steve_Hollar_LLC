import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { AREAS, getArea } from "@/lib/areas";
import { SERVICES } from "@/lib/services";
import { CITIES } from "@/lib/cities";
import { SITE } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREAS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.metaDescription,
    alternates: { canonical: `/service-areas/${a.slug}` },
    openGraph: { title: a.title, description: a.metaDescription, url: `/service-areas/${a.slug}` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();

  return (
    <main>
      <PageHeader eyebrow={`Based in ${SITE.city}, ${SITE.state} ${SITE.zip}`} title={a.h1.toUpperCase()} />

      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-4xl px-6">
          {a.intro.map((p) => (
            <p key={p.slice(0, 24)} className="text-lg text-concrete-light leading-relaxed mb-6">{p}</p>
          ))}
          <h2 className="font-display text-3xl mt-10 mb-4">CITIES WE SERVE IN {a.name.toUpperCase()}</h2>
          <ul className="flex flex-wrap gap-3">
            {a.cities.map((c) => {
              const page = CITIES.find((x) => x.name === c);
              return page ? (
                <li key={c}>
                  <Link href={`/concrete-contractor/${page.slug}`} className="block border border-safety-green px-4 py-2 font-mono text-sm uppercase tracking-wide hover:bg-safety-green hover:text-caution-black">{c}</Link>
                </li>
              ) : (
                <li key={c} className="border border-concrete/30 px-4 py-2 font-mono text-sm uppercase tracking-wide">{c}</li>
              );
            })}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4 mt-10">
            <a href={`tel:${SITE.phone}`} className="bg-safety-green text-caution-black font-mono font-bold uppercase tracking-wider px-8 py-4 text-center hover:bg-steel-blue-bright hover:text-off-white transition-colors">
              Call {SITE.phone}
            </a>
            <Link href="/contact" className="border-2 border-off-white font-mono font-bold uppercase tracking-wider px-8 py-4 text-center hover:border-safety-green hover:text-safety-green transition-colors">
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal-soft">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-5xl mb-10">OUR SERVICES IN {a.name.toUpperCase()}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group border border-concrete/30 hover:border-safety-green transition-colors">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image src={s.images[0].src} alt={s.images[0].alt} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                </div>
                <p className="p-5 font-display text-xl group-hover:text-safety-green transition-colors">{s.name.toUpperCase()}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqSection faqs={a.faqs} />
      <CtaBand />

      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: `${a.name}, FL`, path: `/service-areas/${a.slug}` },
        ])}
      />
    </main>
  );
}
