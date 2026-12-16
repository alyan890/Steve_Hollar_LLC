import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { CITIES, getCity } from "@/lib/cities";
import { SERVICES } from "@/lib/services";
import { SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) return {};
  const title = `Concrete Contractor in ${c.name}, FL`;
  return {
    title,
    description: c.metaDescription,
    alternates: { canonical: `/concrete-contractor/${c.slug}` },
    openGraph: { title, description: c.metaDescription, url: `/concrete-contractor/${c.slug}`, images: ["/work/og-new-concrete-driveway.jpg"] },
  };
}

export default async function CityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCity(slug);
  if (!c) notFound();

  const nearby = CITIES.filter((o) => c.nearby.includes(o.slug));
  const faqs = [
    ...c.faqs,
    {
      q: `Are estimates free in ${c.name}?`,
      a: `Yes. We come out to your ${c.name} property, look at the job and give you a clear, free estimate. Call ${SITE.phone}.`,
    },
    {
      q: "Are you licensed and insured?",
      a: "Yes. Steve Hollar Concrete LLC is licensed and insured and is BBB A+ accredited.",
    },
  ];

  return (
    <main>
      <PageHeader eyebrow={`${c.countyName}, FL`} title={`CONCRETE CONTRACTOR IN ${c.name.toUpperCase()}, FL`} />

      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.3fr_1fr] gap-14">
          <div>
            {c.intro.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg text-concrete-light leading-relaxed mb-6">{p}</p>
            ))}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <a href={`tel:${SITE.phone}`} className="bg-safety-green text-caution-black font-mono font-bold uppercase tracking-wider px-8 py-4 text-center hover:bg-steel-blue-bright hover:text-off-white transition-colors">
                Call {SITE.phone}
              </a>
              <Link href="/contact" className="border-2 border-off-white font-mono font-bold uppercase tracking-wider px-8 py-4 text-center hover:border-safety-green hover:text-safety-green transition-colors">
                Get a Free Estimate
              </Link>
            </div>
          </div>
          <div className="bg-charcoal-soft border border-concrete/20 p-8">
            <h2 className="font-display text-2xl mb-4">WHAT TO KNOW IN {c.name.toUpperCase()}</h2>
            <ul className="space-y-4">
              {c.localNotes.map((n) => (
                <li key={n.slice(0, 24)} className="flex gap-3 text-concrete-light"><span className="mt-2 w-2 h-2 bg-safety-green shrink-0" />{n}</li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-concrete-light">
              Licensed &amp; insured &middot; BBB A+ accredited &middot; Family-owned, 3rd generation &middot; Free estimates
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal-soft">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-5xl mb-10">CONCRETE SERVICES IN {c.name.toUpperCase()}</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-concrete/20">
            {SERVICES.map((s) => (
              <li key={s.slug} className="bg-charcoal-soft p-6">
                <Link href={`/services/${s.slug}`} className="text-lg font-semibold hover:text-safety-green">
                  {s.name} in {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {(c.neighborhoods?.length || c.zips?.length) ? (
        <section className="py-16 bg-charcoal">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="font-display text-3xl md:text-4xl mb-6">{c.name.toUpperCase()} NEIGHBORHOODS WE SERVE</h2>
            {c.neighborhoods?.length ? (
              <ul className="flex flex-wrap gap-3 mb-6">
                {c.neighborhoods.map((n) => (
                  <li key={n} className="border border-concrete/30 px-4 py-2 font-mono text-sm uppercase tracking-wide">{n}</li>
                ))}
              </ul>
            ) : null}
            {c.zips?.length ? (
              <p className="text-concrete-light">ZIP codes: {c.zips.join(", ")} and surrounding areas.</p>
            ) : null}
          </div>
        </section>
      ) : null}

      <FaqSection faqs={faqs} heading={`${c.name.toUpperCase()} CONCRETE FAQ`} />

      <section className="py-16 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-2xl mb-4">NEARBY AREAS WE SERVE</h2>
            <ul className="space-y-2">
              {nearby.map((o) => (
                <li key={o.slug}>
                  <Link href={`/concrete-contractor/${o.slug}`} className="border-b border-safety-green hover:text-safety-green">
                    Concrete contractor in {o.name}, FL
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl mb-4">{c.countyName.toUpperCase()}</h2>
            <p className="text-concrete-light mb-3">
              {c.name} is part of our {c.countyName} service area. Based in {SITE.city}, {SITE.state} {SITE.zip}.
            </p>
            <Link href={`/service-areas/${c.countySlug}`} className="border-b border-safety-green hover:text-safety-green">
              Concrete contractor in {c.countyName}, FL
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: `Concrete contractor in ${c.name}, FL`,
          serviceType: "Concrete contractor",
          url: absoluteUrl(`/concrete-contractor/${c.slug}`),
          provider: { "@id": `${SITE.url}/#business` },
          areaServed: [
            { "@type": "City", name: `${c.name}, FL` },
            ...(c.zips ?? []).map((z) => ({ "@type": "Place", name: `${c.name}, FL ${z}` })),
          ],
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Service Areas", path: "/service-areas" },
          { name: c.name, path: `/concrete-contractor/${c.slug}` },
        ])}
      />
    </main>
  );
}
