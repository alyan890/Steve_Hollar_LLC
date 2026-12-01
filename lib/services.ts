// Content for the /services/[slug] pages. Keep every claim true to how Steve works.
// Photos come from public/optimized (real Steve Hollar Concrete jobs).

export type Faq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string; // short name, e.g. "Concrete Driveways"
  title: string; // <title> (the site name is appended automatically)
  metaDescription: string;
  h1: string;
  intro: string[];
  included: string[];
  idealFor: string[];
  images: { src: string; alt: string }[];
  faqs: Faq[];
};

const P = (f: string) => `/optimized/${f}.webp`;

export const SERVICES: Service[] = [
  {
    slug: "concrete-driveways",
    name: "Concrete Driveways",
    title: "Concrete Driveways in Apopka, FL",
    metaDescription:
      "New concrete driveways and driveway replacement in Apopka, FL and across Orange, Seminole & Lake Counties. Family-owned, licensed & insured, BBB A+. Free estimates.",
    h1: "Concrete Driveways in Apopka, FL",
    intro: [
      "Your driveway takes a beating every day: cars, trucks, Florida heat and heavy summer rain. Steve Hollar Concrete pours new driveways and replaces old, cracked ones for homeowners in Apopka and across Orange, Seminole and Lake Counties.",
      "We are a family-owned, father-and-son crew with 85+ years of combined experience. Every driveway starts with proper demolition, base preparation and reinforcement, because that is what decides whether a driveway lasts for decades or cracks in a few years.",
    ],
    included: [
      "Free on-site estimate and measurements",
      "Removal and haul-away of the old driveway",
      "Grading and compaction of the base",
      "Forming, reinforcement and a controlled pour",
      "Finishing, control joints and full cleanup",
    ],
    idealFor: [
      "Replacing a cracked, sunken or broken driveway",
      "Widening a driveway or adding a parking pad",
      "New driveways for new construction",
    ],
    images: [
      { src: P("20250627_103248"), alt: "New concrete driveway poured by Steve Hollar Concrete" },
      { src: P("WhatsApp Image 2026-08-18 at 10.27.31 PM"), alt: "Residential concrete driveway pour in Central Florida" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.20 AM"), alt: "Concrete driveway project by Steve Hollar Concrete" },
    ],
    faqs: [
      {
        q: "How much does a concrete driveway cost in Apopka?",
        a: "Price depends on the size of the driveway, whether old concrete has to be removed, site access, thickness and finish. We come out, measure and give you a free written estimate, so you know the full cost before any work starts.",
      },
      {
        q: "How soon can I drive on a new concrete driveway?",
        a: "As a general rule, you can walk on new concrete after a day or two and drive a car on it after about a week. Concrete keeps gaining strength for about a month, so heavy trucks should wait longer. We will give you exact timing for your driveway.",
      },
      {
        q: "Do you remove my old driveway?",
        a: "Yes. We break out the old concrete, haul it away and prepare the base before pouring the new driveway.",
      },
      {
        q: "Do I need a permit for a new driveway?",
        a: "Many driveway projects need a permit from the city or county, and the rules differ between jurisdictions. We will tell you what your project needs during the estimate.",
      },
    ],
  },
  {
    slug: "concrete-patios",
    name: "Concrete Patios",
    title: "Concrete Patios in Apopka, FL",
    metaDescription:
      "Concrete patios and patio extensions in Apopka, FL and across Orange, Seminole & Lake Counties. Proper base prep, clean finish, free estimates. BBB A+.",
    h1: "Concrete Patios in Apopka, FL",
    intro: [
      "A concrete patio is one of the simplest ways to get more out of your backyard in Central Florida. Steve Hollar Concrete builds new patios and extends existing ones for homeowners in Apopka and across Orange, Seminole and Lake Counties.",
      "We take care of everything from layout to cleanup. Each patio is poured on a properly prepared, compacted base so it stays level and drains away from your home.",
    ],
    included: [
      "Free on-site estimate and layout",
      "Removal of grass, old pavers or old concrete if needed",
      "Base preparation and compaction",
      "Forming, reinforcement and pour",
      "Finishing, control joints and cleanup",
    ],
    idealFor: [
      "New backyard patios",
      "Extending an existing patio or slab",
      "Front-entry pads and side-yard patios",
    ],
    images: [
      { src: P("20260702_083108"), alt: "Outdoor concrete patio by Steve Hollar Concrete" },
      { src: P("20260605_094536"), alt: "Backyard concrete patio project in Central Florida" },
      { src: P("WhatsApp Image 2026-08-18 at 10.27.31 PM (1)"), alt: "Concrete patio extension" },
    ],
    faqs: [
      {
        q: "How much does a concrete patio cost?",
        a: "It depends on the size, shape, site access, any removal work and the finish. We give free on-site estimates with a clear price before work starts.",
      },
      {
        q: "Can you extend my existing patio?",
        a: "Yes. We can tie a new section into an existing patio or slab and finish it to match as closely as possible.",
      },
      {
        q: "How long does a patio project take?",
        a: "Most residential patios are formed and poured in a few days, weather permitting. We will give you a timeline with your estimate.",
      },
    ],
  },
  {
    slug: "concrete-slabs",
    name: "Concrete Slabs & Foundations",
    title: "Concrete Slabs, Foundations & Footers in Apopka, FL",
    metaDescription:
      "Concrete slabs, foundations and footers in Apopka, FL for homes, garages, sheds and commercial projects. Orange, Seminole & Lake Counties. Free estimates.",
    h1: "Concrete Slabs, Foundations & Footers in Apopka, FL",
    intro: [
      "Everything built on a slab depends on how well that slab was formed and poured. Steve Hollar Concrete pours slabs, foundations and footers for homes, garages, sheds, carports and commercial projects across Orange, Seminole and Lake Counties.",
      "Our process is disciplined: proper forming, subgrade preparation, reinforcement placement and a controlled pour. We coordinate with your builder and other trades to keep the project on schedule.",
    ],
    included: [
      "Free estimate and project scoping",
      "Site preparation and grading",
      "Forming and subgrade preparation",
      "Reinforcement placement",
      "Controlled pour, finishing and cleanup",
    ],
    idealFor: [
      "Garage, shed and carport slabs",
      "Foundations and footers for new construction and additions",
      "Equipment pads and commercial slabs",
    ],
    images: [
      { src: P("20251006_163431"), alt: "Concrete slab installation by Steve Hollar Concrete" },
      { src: P("WhatsApp Image 2026-08-18 at 10.27.32 PM"), alt: "Foundation slab work in Central Florida" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.20 AM (2)"), alt: "Concrete slab pour" },
    ],
    faqs: [
      {
        q: "Do you work with builders and general contractors?",
        a: "Yes. We pour slabs, foundations and footers for both homeowners and builders, and coordinate with other trades on the job.",
      },
      {
        q: "Do you do commercial concrete work?",
        a: "Yes. We handle both residential and commercial projects.",
      },
      {
        q: "How do I get a price for a slab?",
        a: "Call 321-229-1012 or request an estimate online. We will look at the site and your plans and give you a free estimate.",
      },
    ],
  },
  {
    slug: "sidewalks-walkways",
    name: "Sidewalks & Walkways",
    title: "Concrete Sidewalks & Walkways in Apopka, FL",
    metaDescription:
      "Residential and commercial concrete sidewalks and walkways in Apopka, FL and across Orange, Seminole & Lake Counties. Clean, code-compliant work. Free estimates.",
    h1: "Concrete Sidewalks & Walkways in Apopka, FL",
    intro: [
      "Steve Hollar Concrete pours clean, code-compliant sidewalks and walkways for homes and commercial properties in Apopka and across Orange, Seminole and Lake Counties.",
      "From a front walkway to a sidewalk on a commercial property, we prepare the base properly, set the right slope for drainage and leave a clean, even finish.",
    ],
    included: [
      "Free on-site estimate",
      "Removal of old or damaged sections",
      "Base preparation and forming",
      "Pour, finishing and control joints",
      "Cleanup and haul-away",
    ],
    idealFor: [
      "Front walkways and paths to the backyard",
      "Replacing cracked or lifted sidewalk sections",
      "Commercial property sidewalks",
    ],
    images: [
      { src: P("20210922_154818"), alt: "Concrete walkway by Steve Hollar Concrete" },
      { src: P("20250627_103248"), alt: "Concrete flatwork project in Apopka area" },
    ],
    faqs: [
      {
        q: "Can you replace just the damaged sections?",
        a: "Often, yes. We can remove and replace the damaged sections. If tree roots lifted the concrete, we deal with the roots before pouring.",
      },
      {
        q: "Do you work on commercial properties?",
        a: "Yes. We pour sidewalks for residential and commercial properties.",
      },
    ],
  },
  {
    slug: "block-work",
    name: "Block Work",
    title: "Concrete Block Work in Apopka, FL",
    metaDescription:
      "Concrete block walls and block construction in Apopka, FL and across Orange, Seminole & Lake Counties. Residential & commercial. Free estimates.",
    h1: "Concrete Block Work in Apopka, FL",
    intro: [
      "Steve Hollar Concrete builds solid concrete block walls and structures for homes and businesses in Apopka and across Orange, Seminole and Lake Counties.",
      "Block work is only as good as what is under it, so we handle the footers, the layout and the block construction as one job.",
    ],
    included: [
      "Free estimate and layout",
      "Footers poured to support the wall",
      "Block construction",
      "Cleanup when the job is done",
    ],
    idealFor: [
      "Block walls and privacy walls",
      "Block structures for additions and outbuildings",
      "Commercial block work",
    ],
    images: [
      { src: P("20260604_101016"), alt: "Masonry and concrete block work by Steve Hollar Concrete" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.21 AM"), alt: "Concrete block installation" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.23 AM (2)"), alt: "Masonry block project in Central Florida" },
    ],
    faqs: [
      {
        q: "Do you pour the footers for block walls?",
        a: "Yes. We pour the footers and build the block wall, so one crew is responsible for the whole job.",
      },
      {
        q: "Does a block wall need a permit?",
        a: "Many walls do, especially taller or structural walls, and the rules differ between the city and county. We will tell you what your project needs during the estimate.",
      },
    ],
  },
  {
    slug: "retaining-walls",
    name: "Retaining Walls",
    title: "Retaining Walls in Apopka, FL",
    metaDescription:
      "Concrete and block retaining walls in Apopka, FL and across Orange, Seminole & Lake Counties. Built to hold ground and control erosion. Free estimates.",
    h1: "Retaining Walls in Apopka, FL",
    intro: [
      "A retaining wall holds back soil, levels out a sloped yard and helps control erosion during Florida's heavy rains. Steve Hollar Concrete builds retaining walls for homes and businesses across Orange, Seminole and Lake Counties.",
      "We build walls to hold ground and look good doing it, with a proper footer and attention to drainage behind the wall.",
    ],
    included: [
      "Free on-site estimate",
      "Excavation and footer",
      "Wall construction",
      "Backfill and cleanup",
    ],
    idealFor: [
      "Sloped yards and leveling",
      "Erosion control",
      "Raised beds and landscape walls",
    ],
    images: [
      { src: P("20260723_141440"), alt: "Concrete and masonry retaining wall project" },
      { src: P("WhatsApp Image 2026-08-18 at 10.27.32 PM (1)"), alt: "Retaining wall construction by Steve Hollar Concrete" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.21 AM (1)"), alt: "Retaining wall build in Central Florida" },
    ],
    faqs: [
      {
        q: "Do retaining walls need a permit or engineering?",
        a: "Taller walls often need a permit and sometimes an engineered design. Requirements depend on the wall height and where you are, and we will go over this during the estimate.",
      },
      {
        q: "How long does a retaining wall last?",
        a: "A wall with a proper footer and good drainage behind it is built to last for many years. Drainage is the most common reason walls fail, so we plan for it on every wall.",
      },
    ],
  },
  {
    slug: "site-grading",
    name: "Site Grading & Prep",
    title: "Site Grading & Site Prep in Apopka, FL",
    metaDescription:
      "Site grading, site preparation, demolition and cleanup in Apopka, FL and across Orange, Seminole & Lake Counties. Get your site ready for concrete. Free estimates.",
    h1: "Site Grading & Site Prep in Apopka, FL",
    intro: [
      "Good concrete starts with a good site. Steve Hollar Concrete handles site preparation, grading, demolition and cleanup to get properties ready for concrete or construction across Orange, Seminole and Lake Counties.",
      "We remove old slabs and debris, sort and haul it away, and grade the site so water drains the right way.",
    ],
    included: [
      "Demolition of old concrete",
      "Haul-away of debris",
      "Grading for drainage",
      "Site cleanup",
    ],
    idealFor: [
      "Preparing for a new driveway, patio or slab",
      "Fixing drainage problems around concrete",
      "Clearing a site for construction",
    ],
    images: [
      { src: P("20260527_130331"), alt: "Site preparation project by Steve Hollar Concrete" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.22 AM"), alt: "Site grading work in Central Florida" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.24 AM"), alt: "Residential grading" },
    ],
    faqs: [
      {
        q: "Do you remove old concrete?",
        a: "Yes. We break out old slabs, driveways and patios, sort the debris and haul it away so the site is clean and ready.",
      },
      {
        q: "Can grading fix water pooling near my house?",
        a: "Grading the site so water runs away from the home often helps. We will look at the problem during a free estimate and tell you what we recommend.",
      },
    ],
  },
  {
    slug: "home-additions",
    name: "Additions",
    title: "Concrete for Home Additions in Apopka, FL",
    metaDescription:
      "Concrete foundations, slabs and block work for home and building additions in Apopka, FL and across Orange, Seminole & Lake Counties. Free estimates.",
    h1: "Concrete for Home Additions in Apopka, FL",
    intro: [
      "Adding a room, garage or building? Steve Hollar Concrete handles the concrete work for home and building additions across Orange, Seminole and Lake Counties: footers, foundations, slabs and block work.",
      "We coordinate with your builder and other trades, and tie the new work into the existing structure the right way.",
    ],
    included: [
      "Free estimate and scoping with you or your builder",
      "Site prep and grading",
      "Footers and foundation",
      "Slab pour and block work as needed",
      "Cleanup",
    ],
    idealFor: [
      "Room additions",
      "Garage and carport additions",
      "Commercial building additions",
    ],
    images: [
      { src: P("20251006_163431"), alt: "Concrete slab for a building addition" },
      { src: P("WhatsApp Image 2026-08-21 at 4.48.23 AM (1)"), alt: "Concrete slab work by Steve Hollar Concrete" },
    ],
    faqs: [
      {
        q: "Can you work with my builder?",
        a: "Yes. We work directly with homeowners and with builders and other trades on addition projects.",
      },
      {
        q: "What do you need to give me a price?",
        a: "Plans or a sketch of the addition help, but they are not required. Call 321-229-1012 and we will set up a free estimate.",
      },
    ],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
