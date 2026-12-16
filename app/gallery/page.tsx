"use client";

import Image from "next/image";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import CtaBand from "@/components/CtaBand";

const CATEGORIES = [
  "All",
  "Driveways",
  "Pool Decks",
  "Patios",
  "Sidewalks",
  "Slabs",
  "Block Work",
  "Grading",
  "Repair",
];

const PROJECTS = [
  { title: "New Concrete Driveway", category: "Driveways", tone: "from-steel-blue to-charcoal", image: "/work/new-concrete-driveway-garage.webp" },
  { title: "Concrete Pool Deck", category: "Pool Decks", tone: "from-concrete to-charcoal", image: "/work/new-concrete-pool-deck.webp" },
  { title: "Finished Pool Deck & Patio", category: "Patios", tone: "from-steel-blue-bright to-charcoal", image: "/work/concrete-pool-deck-finished.webp" },
  { title: "Residential Sidewalk", category: "Sidewalks", tone: "from-safety-green/40 to-charcoal", image: "/work/residential-concrete-sidewalk.webp" },
  { title: "Curved Concrete Walkway", category: "Sidewalks", tone: "from-steel-blue to-charcoal", image: "/work/curved-concrete-walkway.webp" },
  { title: "Driveway Apron", category: "Driveways", tone: "from-concrete to-charcoal", image: "/work/new-concrete-driveway-apron.webp" },
  { title: "Slab Prep & Forms", category: "Slabs", tone: "from-steel-blue-bright to-charcoal", image: "/work/concrete-slab-site-prep-forms.webp" },
  { title: "Addition Floor Slab", category: "Slabs", tone: "from-safety-green/40 to-charcoal", image: "/work/home-addition-concrete-floor.webp" },
  { title: "Interior Floor Pour", category: "Slabs", tone: "from-steel-blue to-charcoal", image: "/work/interior-concrete-floor-pour.webp" },
  { title: "Block Wall Opening", category: "Block Work", tone: "from-concrete to-charcoal", image: "/work/block-wall-opening-commercial-slab.webp" },
  { title: "Sidewalk & Curb Install", category: "Grading", tone: "from-steel-blue-bright to-charcoal", image: "/work/concrete-sidewalk-curb-install.webp" },
  { title: "Drainage Flume", category: "Driveways", tone: "from-safety-green/40 to-charcoal", image: "/work/driveway-drainage-flume.webp" },
  { title: "Concrete Ditch Crossing", category: "Grading", tone: "from-steel-blue to-charcoal", image: "/work/concrete-driveway-culvert-crossing.webp" },
  { title: "Commercial Walkway", category: "Sidewalks", tone: "from-concrete to-charcoal", image: "/work/commercial-concrete-walkway.webp" },
  { title: "Landscaped Walkway", category: "Sidewalks", tone: "from-steel-blue-bright to-charcoal", image: "/work/concrete-walkway-commercial-landscape.webp" },
  { title: "New Concrete Path", category: "Sidewalks", tone: "from-safety-green/40 to-charcoal", image: "/work/new-concrete-walkway.webp" },
  { title: "Fresh Patio Pour", category: "Patios", tone: "from-steel-blue to-charcoal", image: "/work/pool-deck-fresh-pour.webp" },
  { title: "Pool Deck Forming", category: "Pool Decks", tone: "from-concrete to-charcoal", image: "/work/pool-deck-forming-3.webp" },
  { title: "Pool Deck Forms Set", category: "Pool Decks", tone: "from-steel-blue-bright to-charcoal", image: "/work/pool-deck-forming-4.webp" },
  { title: "Slab Formed for Pour", category: "Slabs", tone: "from-safety-green/40 to-charcoal", image: "/work/concrete-slab-forms-ready.webp" },
  { title: "Concrete Drain Inlet", category: "Grading", tone: "from-steel-blue to-charcoal", image: "/work/concrete-drain-inlet.webp" },
  { title: "Before: Cracked Driveway", category: "Repair", tone: "from-concrete to-charcoal", image: "/work/cracked-driveway-before-replacement.webp" },
];

export default function GalleryPage() {
  const [active, setActive] = useState("All");
  const filtered =
    active === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === active);

  return (
    <main>
      <PageHeader eyebrow="Our Work" title="PROJECT GALLERY" />

      <section className="py-16 bg-charcoal">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap gap-3 mb-14">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`font-mono text-xs uppercase tracking-widest px-5 py-2.5 border transition-colors ${
                  active === cat
                    ? "bg-safety-green text-caution-black border-safety-green"
                    : "border-concrete/40 text-concrete-light hover:border-safety-green hover:text-safety-green"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <ScrollReveal key={p.title} delay={i * 0.05} y={24}>
                <div
                  className={`relative aspect-4/3 bg-linear-to-br ${p.tone} grain-overlay overflow-hidden group cursor-pointer`}
                >
                  <Image
                    src={p.image}
                    alt={`${p.title} by Steve Hollar Concrete, Central Florida`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-charcoal/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 bg-charcoal/85 px-4 py-3">
                    <p className="font-mono text-[11px] text-safety-green uppercase tracking-widest">
                      {p.category}
                    </p>
                    <p className="font-display text-lg">{p.title.toUpperCase()}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <p className="text-center text-concrete-light font-mono text-sm mt-14">
            Project photos are now featured throughout the gallery as jobs are completed.
          </p>
        </div>
      </section>

      <CtaBand />
    </main>
  );
}
