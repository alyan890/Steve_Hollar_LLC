import type { Metadata } from "next";
import { CITIES } from "@/lib/cities";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBand from "@/components/CtaBand";
import { AREAS } from "@/lib/areas";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Service Areas: Orange, Seminole & Lake Counties",
  description:
    "Steve Hollar Concrete is based in Apopka, FL 32712 and serves Orange, Seminole and Lake Counties with driveways, patios, slabs, block work and more.",
  alternates: { canonical: "/service-areas" },
};

export default function AreasIndex() {
  return (
    <main>
      <PageHeader eyebrow={`Based in ${SITE.city}, ${SITE.state} ${SITE.zip}`} title="AREAS WE SERVE" />
      <section className="py-20 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-3 gap-6">
          {AREAS.map((a) => (
            <Link key={a.slug} href={`/service-areas/${a.slug}`} className="group border border-concrete/30 p-8 hover:border-safety-green transition-colors">
              <h2 className="font-display text-3xl group-hover:text-safety-green transition-colors">{a.name.toUpperCase()}, FL</h2>
              <p className="text-concrete-light mt-3 text-sm">{a.cities.join(" · ")}</p>
            </Link>
          ))}
        </div>
        <div className="mx-auto max-w-7xl px-6 mt-16">
          <h2 className="font-display text-3xl md:text-4xl mb-6">CITIES WE SERVE</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {CITIES.map((c) => (
              <li key={c.slug}>
                <Link href={`/concrete-contractor/${c.slug}`} className="block border border-concrete/30 px-4 py-3 hover:border-safety-green hover:text-safety-green">
                  {c.name}, FL
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
