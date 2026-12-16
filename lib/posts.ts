import type { Faq } from "./services";

// Blog posts. Written answer-first so Google and AI assistants can quote the short
// answer directly. No invented prices or statistics; local rules are described as
// "check with your county" rather than stated as fact.

export type PostSection = { h2: string; paras: string[]; list?: string[] };

export type Post = {
  slug: string;
  title: string;
  metaDescription: string;
  datePublished: string;
  dateModified: string;
  excerpt: string;
  shortAnswer: string;
  image: { src: string; alt: string };
  sections: PostSection[];
  faqs: Faq[];
  relatedServices: string[];
};

export const POSTS: Post[] = [
  {
    slug: "how-long-before-driving-on-new-concrete-driveway",
    title: "How Long Before You Can Drive on a New Concrete Driveway?",
    metaDescription:
      "Walk on it after 24–48 hours, drive a car on it after about 7 days, and keep heavy trucks off for about 28 days. Florida curing tips from a 3rd-generation Apopka concrete contractor.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "The short answer, why the 7-day and 28-day marks matter, and how Florida heat changes the way a new driveway should be cured.",
    shortAnswer:
      "As a general rule, you can walk on a new concrete driveway after 24 to 48 hours, drive a normal car on it after about 7 days, and park heavy vehicles (RVs, boat trailers, moving trucks, dumpsters) on it after about 28 days, when the concrete reaches its full design strength. Your contractor may adjust these times for the mix, thickness and weather on your pour.",
    image: { src: "/work/new-concrete-driveway-garage.webp", alt: "New concrete driveway poured by Steve Hollar Concrete" },
    sections: [
      {
        h2: "The timeline, step by step",
        paras: [
          "Concrete doesn't \"dry\" — it cures. A chemical reaction between the cement and water slowly makes the slab harder, and most of that strength builds in the first few weeks.",
        ],
        list: [
          "First 24 hours: keep everyone off it — people, pets and sprinklers aimed at fresh edges.",
          "24–48 hours: light foot traffic is usually fine.",
          "About 7 days: concrete typically reaches roughly 70% of its design strength, enough for normal cars and pickups.",
          "About 28 days: concrete reaches its specified design strength. Heavy loads are safer now.",
        ],
      },
      {
        h2: "What Central Florida weather does to new concrete",
        paras: [
          "Heat and sun pull water out of the surface fast. If the top dries much faster than the rest of the slab, you are more likely to see surface cracking, dusting or a weaker finish.",
          "That is why curing matters so much here. Depending on the job, a crew may apply a curing compound, keep the slab damp, or schedule the pour early in the morning to avoid the hottest part of the day. A summer afternoon storm right after a pour can also mark the finish, so timing around the weather is part of the job.",
        ],
      },
      {
        h2: "Tips for the first month",
        paras: [],
        list: [
          "Drive and park in the center of the slab at first — edges are the most vulnerable part.",
          "Avoid sharp turns of the steering wheel while parked for the first couple of weeks.",
          "Don't let a dumpster, delivery truck or RV onto the driveway until about 28 days.",
          "Hold off on de-greasers and pressure washing for the first month.",
          "Ask your contractor whether and when to apply sealer.",
        ],
      },
      {
        h2: "When to call a pro",
        paras: [
          "Hairline cracks along the control joints are normal — that is what the joints are for. Wide cracks, sections that sink or lift, or cracks where one side is higher than the other are worth having looked at, especially on a new driveway.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I drive on my new concrete driveway after 3 days?",
        a: "It's better to wait about 7 days before driving a normal car on new concrete. At 3 days the slab is still gaining strength and the edges are easy to damage. Ask your contractor if your mix or weather changes that time.",
      },
      {
        q: "When can I park an RV or boat trailer on a new driveway?",
        a: "Wait about 28 days. That is when concrete reaches its full design strength, and heavy, concentrated loads are much less likely to crack the slab.",
      },
      {
        q: "Does rain hurt new concrete?",
        a: "Heavy rain in the first few hours after a pour can damage the surface finish. Once the concrete has set, rain usually helps curing by keeping the slab moist.",
      },
    ],
    relatedServices: ["concrete-driveways", "concrete-repair"],
  },
  {
    slug: "why-concrete-cracks-in-florida",
    title: "Why Does Concrete Crack in Florida? (And Which Cracks to Worry About)",
    metaDescription:
      "Most concrete cracks are normal shrinkage cracks. Learn why concrete cracks in Central Florida, which cracks are cosmetic, which need repair, and how a good install prevents them.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "Shrinkage, soil, roots and heat — what causes cracks in Florida driveways and patios, and how to tell a normal crack from a problem.",
    shortAnswer:
      "Almost all concrete cracks a little, because concrete shrinks as it cures. That is why contractors cut control joints — so the cracks happen in straight lines where you want them. In Central Florida, cracks are also caused by sandy soil that settles or washes out, tree roots, heavy loads, and fast drying in the heat. Thin hairline cracks are usually cosmetic; wide, growing or uneven cracks usually point to a base or drainage problem.",
    image: { src: "/work/cracked-driveway-before-replacement.webp", alt: "Cracked concrete driveway in Central Florida" },
    sections: [
      {
        h2: "The most common causes",
        paras: [],
        list: [
          "Shrinkage: concrete loses volume as it cures. Without control joints, it cracks randomly.",
          "Poor base or compaction: Central Florida's sandy soil has to be graded and compacted well, or the slab can settle unevenly.",
          "Water washing out the base: downspouts or poor drainage that dump water at the edge of a slab can erode the sand underneath.",
          "Tree roots: roots growing under a driveway or sidewalk can lift and crack it.",
          "Heavy loads: trucks, dumpsters or equipment on a slab that wasn't built for them.",
          "Fast drying: hot sun and wind dry the surface too quickly if curing isn't handled properly.",
        ],
      },
      {
        h2: "Which cracks are normal, and which aren't",
        paras: [
          "Normal: thin hairline cracks, especially inside or along control joints, that don't get wider over time.",
          "Worth a look: cracks wider than a credit card's thickness, cracks that keep growing, cracks where one side is higher than the other (a trip hazard), and sections that have sunk or tilted toward the house.",
          "If a slab is tilting toward your home's foundation, have it checked sooner rather than later — water should drain away from the house.",
        ],
      },
      {
        h2: "How a good install prevents cracks",
        paras: [
          "Most of the work that stops cracks happens before the concrete arrives: proper grading and compaction of the base, the right thickness for the use, reinforcement where it's needed, control joints spaced correctly, and proper curing after the pour.",
        ],
      },
      {
        h2: "Repair or replace?",
        paras: [
          "Small, stable cracks can often be cleaned and sealed. When sections have sunk, heaved or broken apart, removing and repouring that section — with the base fixed underneath — is usually the lasting fix. A contractor should look at the base, not just the surface.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is it normal for a new concrete driveway to crack?",
        a: "Small hairline cracks, especially along control joints, are normal as concrete shrinks while it cures. Wide, uneven or growing cracks are not normal and are worth having a contractor inspect.",
      },
      {
        q: "Do sinkholes cause concrete cracks in Central Florida?",
        a: "Sinkhole activity can cause cracking, but most driveway and patio cracks come from ordinary causes like shrinkage, settling of a poorly compacted base, drainage problems or tree roots. If you suspect sinkhole activity, contact your insurer and a qualified engineer.",
      },
      {
        q: "Can cracked concrete be repaired instead of replaced?",
        a: "Yes, if the cracks are small and the slab is stable. If sections have sunk, lifted or broken apart, replacing those sections and fixing the base is usually the long-lasting repair.",
      },
    ],
    relatedServices: ["concrete-repair", "concrete-driveways", "sidewalks-walkways"],
  },
  {
    slug: "concrete-patio-vs-pavers-florida",
    title: "Concrete Patio vs. Pavers in Florida: Which Is Better?",
    metaDescription:
      "Concrete vs. pavers for a Florida patio or pool deck: compare upkeep, weeds and ants, heat, repairs and looks to decide which fits your home in Orange, Seminole or Lake County.",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    excerpt:
      "A plain comparison of poured concrete and pavers for Central Florida patios and pool decks — upkeep, durability, repairs and looks.",
    shortAnswer:
      "Both work well in Florida. A poured concrete patio is one solid surface, so there are no joints for weeds or ants to come through and less to maintain; it usually costs less to install. Pavers can be lifted and replaced one at a time and have no large slab to crack, but the sand joints need upkeep and individual pavers can shift or sink over time. The right choice depends on your budget, the look you want and how much maintenance you'll do.",
    image: { src: "/work/concrete-pool-deck-finished.webp", alt: "Finished concrete patio and pool deck by Steve Hollar Concrete" },
    sections: [
      {
        h2: "Poured concrete: the case for it",
        paras: [],
        list: [
          "One continuous surface — no sand joints for weeds, grass or fire ants to push through.",
          "Easy to sweep, hose and pressure wash.",
          "Usually lower installed cost than pavers for the same area.",
          "Can be finished several ways, including broom finish for grip around pools.",
          "Trade-off: it can crack, and a repair patch may not match the rest exactly.",
        ],
      },
      {
        h2: "Pavers: the case for them",
        paras: [],
        list: [
          "Individual pieces can be lifted and reset if the ground settles or a line needs to be reached.",
          "Joints let the surface flex, so there's no large slab to crack.",
          "Wide choice of shapes and colors.",
          "Trade-offs: joint sand washes out and needs topping up, weeds and ants can come through, and pavers can shift or sink if the base isn't built well.",
        ],
      },
      {
        h2: "What matters most in Central Florida",
        paras: [
          "Whichever you choose, the base is what decides how long it lasts. Our sandy soil needs proper grading and compaction, and the surface needs a slope that carries rainwater away from the house and pool.",
          "Around pools, think about slip resistance and heat on bare feet. Lighter colors and textured finishes help with both.",
        ],
      },
      {
        h2: "Quick way to decide",
        paras: [
          "Pick concrete if you want low maintenance, a clean modern look and a lower upfront cost. Pick pavers if you want a patterned look and the ability to repair small areas without visible patches — and you don't mind maintaining the joints.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is concrete or pavers cheaper in Florida?",
        a: "A poured concrete patio usually costs less to install than pavers for the same area, because it takes less labor. Exact prices depend on size, site prep and finish, so get a written estimate for your project.",
      },
      {
        q: "Which is better for a pool deck in Florida?",
        a: "Both can work. Concrete with a broom or textured finish gives good grip and fewer joints for weeds and ants. Pavers are easier to repair piece by piece. Choose a lighter color either way to keep the surface cooler underfoot.",
      },
      {
        q: "Do pavers or concrete last longer?",
        a: "Both can last for decades when they're installed on a properly graded and compacted base. Concrete may develop cracks; pavers may shift and need re-leveling. Good base prep matters more than the material.",
      },
    ],
    relatedServices: ["concrete-patios", "pool-decks"],
  },
];

export function getPost(slug: string) {
  return POSTS.find((p) => p.slug === slug);
}
