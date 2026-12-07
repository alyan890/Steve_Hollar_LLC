import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/breadcrumbs";

export const metadata: Metadata = {
  title: "Concrete Services in Orlando & Apopka, FL",
  description:
    "Concrete driveways, patios, slabs, foundations, sidewalks, block work, retaining walls, grading and additions in Orlando, Apopka and across Orange, Seminole & Lake Counties.",
  alternates: { canonical: "/services" },
};

export default function ServicesIndex() {
  return (
    <main>
      <PageHeader eyebrow={`Serving ${SITE.serviceAreaText}`} title="OUR CONCRETE SERVICES" />
      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-lg text-concrete-light max-w-3xl mb-12">
            Residential and commercial concrete work from a family-owned, 3rd generation crew based in {SITE.city}, {SITE.state}. Licensed &amp; insured, BBB A+ accredited, free estimates.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="group border border-concrete/30 hover:border-safety-green transition-colors">
                <div className="relative aspect-4/3 overflow-hidden">
                  <Image src={s.images[0].src} alt={s.images[0].alt} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-2xl group-hover:text-safety-green transition-colors">{s.name.toUpperCase()}</h2>
                  <p className="text-sm text-concrete-light mt-2">{s.metaDescription.split(" in Apopka")[0]}.</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
    </main>
  );
}
