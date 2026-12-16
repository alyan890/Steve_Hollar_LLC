import Link from "next/link";
import { CITIES } from "@/lib/cities";
import { SITE } from "@/lib/site";

// Homepage section linking to every city page, so Google and visitors can reach them from the top of the site.
export default function AreasStrip() {
  return (
    <section className="py-20 bg-charcoal">
      <div className="mx-auto max-w-7xl px-6">
        <p className="font-mono text-safety-green uppercase tracking-widest text-sm mb-2">Based in {SITE.city}, FL</p>
        <h2 className="font-display text-3xl md:text-5xl mb-4 leading-[1.1]">CONCRETE CONTRACTOR NEAR YOU</h2>
        <p className="text-concrete-light max-w-2xl mb-10">
          We pour driveways, patios, pool decks, slabs and sidewalks across {SITE.serviceAreaText}. Find your city:
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {CITIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/concrete-contractor/${c.slug}`}
                className="block border border-concrete/30 px-4 py-3 hover:border-safety-green hover:text-safety-green transition-colors"
              >
                {c.name}, FL
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
