import type { Metadata } from "next";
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
      </section>
      <CtaBand />
    </main>
  );
}
