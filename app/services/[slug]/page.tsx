import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import FaqSection from "@/components/FaqSection";
import JsonLd from "@/components/JsonLd";
import { SERVICES, getService } from "@/lib/services";
import { AREAS } from "@/lib/areas";
import { SITE, absoluteUrl } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.metaDescription,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.title, description: s.metaDescription, url: `/services/${s.slug}`, images: [s.images[0].src] },
  };
}

const STEPS = [
  { t: "Free estimate", d: "We visit the site, take measurements and give you a clear price." },
  { t: "Demo & prep", d: "Old concrete removed and hauled away; the base is graded and compacted." },
  { t: "Form & pour", d: "Proper forming, reinforcement and a controlled pour." },
  { t: "Finish & clean up", d: "Finishing and control joints, then we leave the site clean." },
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = SERVICES.filter((o) => o.slug !== s.slug);

  return (
    <main>
      <PageHeader eyebrow={`Serving ${SITE.serviceAreaText}`} title={s.h1.toUpperCase()} />

      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.2fr_1fr] gap-14">
          <div>
            {s.intro.map((p) => (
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
          <div className="grid grid-cols-2 gap-4 content-start">
            {s.images.slice(0, 3).map((img, i) => (
              <div key={img.src} className={`relative overflow-hidden ${i === 0 ? "col-span-2 aspect-16/10" : "aspect-4/3"}`}>
                <Image src={img.src} alt={img.alt} fill sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" priority={i === 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal-soft">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-6">WHAT&rsquo;S INCLUDED</h2>
            <ul className="space-y-3">
              {s.included.map((it) => (
                <li key={it} className="flex gap-3 text-concrete-light"><span className="mt-2 w-2 h-2 bg-safety-green shrink-0" />{it}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-4xl mb-6">GREAT FOR</h2>
            <ul className="space-y-3">
              {s.idealFor.map((it) => (
                <li key={it} className="flex gap-3 text-concrete-light"><span className="mt-2 w-2 h-2 bg-steel-blue-bright shrink-0" />{it}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl md:text-5xl mb-10">HOW WE WORK</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-concrete/20">
            {STEPS.map((st, i) => (
              <li key={st.t} className="bg-charcoal p-8">
                <span className="font-mono text-safety-green text-sm">STEP {i + 1}</span>
                <h3 className="font-display text-2xl mt-2 mb-2">{st.t.toUpperCase()}</h3>
                <p className="text-sm text-concrete-light">{st.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-concrete-light">
            Licensed &amp; insured &middot; BBB A+ accredited &middot; Family-owned, 3rd generation &middot; Free estimates
          </p>
        </div>
      </section>

      <FaqSection faqs={s.faqs} />

      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="font-display text-3xl mb-6">AREAS WE SERVE</h2>
            <p className="text-concrete-light mb-4">
              Based in {SITE.city}, {SITE.state} {SITE.zip}, serving homes and businesses in:
            </p>
            <ul className="space-y-2">
              {AREAS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/service-areas/${a.slug}`} className="border-b border-safety-green hover:text-safety-green">
                    {s.name} in {a.name}, FL
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-3xl mb-6">OTHER SERVICES</h2>
            <ul className="grid grid-cols-2 gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="text-concrete-light hover:text-safety-green">{o.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.metaDescription,
          url: absoluteUrl(`/services/${s.slug}`),
          image: absoluteUrl(s.images[0].src),
          provider: { "@id": `${SITE.url}/#business` },
          areaServed: SITE.counties.map((c) => ({ "@type": "AdministrativeArea", name: `${c}, FL` })),
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: s.name, path: `/services/${s.slug}` },
        ])}
      />
    </main>
  );
}
