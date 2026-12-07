// City landing pages (/concrete-contractor/[slug]). Each page targets
// "concrete contractor [city] fl" style searches. Content is specific to each city
// so the pages aren't near-duplicates. No invented projects, prices or reviews.
import type { Faq } from "./services";

export type City = {
  slug: string;
  name: string;
  countySlug: string; // matches AREAS slug
  countyName: string;
  metaDescription: string;
  intro: string[];
  localNotes: string[];
  nearby: string[]; // other city slugs
  neighborhoods?: string[];
  zips?: string[];
  faqs: Faq[];
};

export const CITIES: City[] = [
  {
    slug: "orlando-fl",
    neighborhoods: ["College Park", "Lake Nona", "Baldwin Park", "Dr. Phillips", "MetroWest", "Audubon Park", "Conway", "Rosemont", "Pine Hills", "Thornton Park"],
    name: "Orlando",
    countySlug: "orange-county-fl",
    countyName: "Orange County",
    metaDescription:
      "Concrete contractor serving Orlando, FL: driveways, driveway replacement, patios, slabs, sidewalks, pool decks, block walls and concrete repair. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Steve Hollar Concrete is a family-owned, 3rd-generation concrete company based in Apopka, just northwest of Orlando. We pour new driveways, replace cracked and sunken ones, and build patios, slabs, sidewalks, pool decks and block walls for homes and businesses across Orlando.",
      "From older neighborhoods like College Park and the area around Lake Ivanhoe to newer communities in Lake Nona and southwest Orlando, we handle the full job: demo and haul-away, base prep, forming, the pour and cleanup.",
    ],
    localNotes: [
      "Many older Orlando driveways have been lifted or cracked by mature oak roots. When we replace a section, we deal with the roots and the base underneath so the problem doesn't come straight back.",
      "Inside Orlando city limits, permits go through the City of Orlando; addresses outside city limits usually go through Orange County. We'll tell you what your job needs.",
    ],
    nearby: ["apopka-fl", "winter-park-fl", "ocoee-fl", "winter-garden-fl", "altamonte-springs-fl"],
    faqs: [
      {
        q: "Do you replace old driveways in Orlando?",
        a: "Yes. We break out and haul away the old concrete, fix the base, and pour a new driveway. We can also replace just the damaged sections when the rest is in good shape.",
      },
      {
        q: "Do you do commercial concrete work in Orlando?",
        a: "Yes. We do commercial sidewalks, slabs, pads and block work as well as residential jobs. Call 321-229-1012 to talk about your project.",
      },
    ],
  },
  {
    slug: "apopka-fl",
    neighborhoods: ["Errol Estate", "Rock Springs Ridge", "Emerson Park", "Wekiva Springs area", "Kelly Park area", "Zellwood", "Plymouth", "Lockhart", "Downtown Apopka"],
    zips: ["32703", "32712", "32798", "32768"],
    name: "Apopka",
    countySlug: "orange-county-fl",
    countyName: "Orange County",
    metaDescription:
      "Apopka's local concrete contractor: driveways, patios, slabs, sidewalks, pool decks, block work, retaining walls and repair. Family-owned, 3rd generation, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Apopka is home base for Steve Hollar Concrete. We're a family-owned, 3rd-generation concrete contractor, so when you call, you're talking to a local crew that lives and works here.",
      "We pour driveways, patios, slabs and sidewalks, build block walls and retaining walls, and repair cracked or sunken concrete for homes, farms and businesses all over Apopka, from the older streets near downtown to the newer neighborhoods off SR 429.",
    ],
    localNotes: [
      "Being based in Apopka means fast estimates and short drive times for local jobs.",
      "Much of the land around Apopka is sandy, and some properties are larger and rural. Good grading and compaction before the pour is what keeps a slab from settling, so we treat base prep as part of every job.",
    ],
    nearby: ["orlando-fl", "ocoee-fl", "altamonte-springs-fl", "winter-garden-fl", "mount-dora-fl"],
    faqs: [
      {
        q: "Are you actually based in Apopka?",
        a: "Yes. Steve Hollar Concrete LLC is based in Apopka, FL 32712 and serves Orange, Seminole and Lake Counties.",
      },
      {
        q: "Do you work on rural and larger properties around Apopka?",
        a: "Yes. We do slabs for barns, sheds and garages, long driveways, site grading and gravel delivery as well as typical residential work.",
      },
    ],
  },
  {
    slug: "winter-garden-fl",
    neighborhoods: ["Horizon West", "Hamlin", "Downtown / Plant Street", "Stoneybrook West"],
    zips: ["34787"],
    name: "Winter Garden",
    countySlug: "orange-county-fl",
    countyName: "Orange County",
    metaDescription:
      "Concrete contractor for Winter Garden, FL and Horizon West: driveways, driveway extensions, patios, pool decks, slabs and repair. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Steve Hollar Concrete pours driveways, patios, pool decks and slabs for homeowners in Winter Garden, from the historic streets near Plant Street to the newer neighborhoods in Horizon West.",
      "We're a family-owned, 3rd-generation company based in nearby Apopka, and we handle every step ourselves: prep, forming, the pour, finishing and cleanup.",
    ],
    localNotes: [
      "A lot of newer Winter Garden homes have HOA rules for driveways and patios. Get your HOA's approval first; we're happy to provide the measurements and details they ask for.",
      "Driveway extensions and larger back patios are some of the most common requests we get on newer lots.",
    ],
    nearby: ["ocoee-fl", "orlando-fl", "apopka-fl", "clermont-fl"],
    faqs: [
      {
        q: "Can you extend my driveway in Winter Garden?",
        a: "Yes. We can widen or extend an existing driveway so it ties in cleanly with the old concrete. If you're in an HOA, get their approval before we schedule the pour.",
      },
      {
        q: "Do you pour pool decks in Winter Garden?",
        a: "Yes. We install new pool decks and replace cracked or root-damaged ones, with a finish that gives good grip when wet.",
      },
    ],
  },
  {
    slug: "ocoee-fl",
    zips: ["34761"],
    name: "Ocoee",
    countySlug: "orange-county-fl",
    countyName: "Orange County",
    metaDescription:
      "Concrete contractor serving Ocoee, FL: new driveways, driveway replacement, patios, sidewalks, slabs and concrete repair. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Ocoee sits right between Apopka and Winter Garden, so it's one of the closest areas we serve. Steve Hollar Concrete pours driveways, patios, sidewalks and slabs and repairs damaged concrete for Ocoee homes and businesses.",
      "We're a family-owned, 3rd-generation crew. We come out, measure, give you a clear free estimate, and do the work ourselves.",
    ],
    localNotes: [
      "Many Ocoee homes have driveways and walkways from the 1980s and '90s that are now cracked or sunken. Replacing just the bad sections is often an option.",
    ],
    nearby: ["winter-garden-fl", "apopka-fl", "orlando-fl"],
    faqs: [
      {
        q: "How fast can you give an estimate in Ocoee?",
        a: "Ocoee is close to our Apopka base, so we can usually get out for an estimate quickly. Call 321-229-1012 to set a time.",
      },
      {
        q: "Can you replace only part of my driveway?",
        a: "Often, yes. If the damage is limited to a few sections, we can cut those out at the joints and pour new sections. We'll tell you honestly if full replacement makes more sense.",
      },
    ],
  },
  {
    slug: "winter-park-fl",
    neighborhoods: ["Park Avenue area", "Aloma", "Lake Sue area"],
    zips: ["32789", "32792"],
    name: "Winter Park",
    countySlug: "orange-county-fl",
    countyName: "Orange County",
    metaDescription:
      "Concrete contractor for Winter Park, FL: driveway replacement, walkways, patios, pool decks and concrete repair around mature trees. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Winter Park's older homes, brick streets and big oak trees give the city its character, and they also create a lot of cracked, lifted driveways and walkways. Steve Hollar Concrete replaces and repairs concrete for Winter Park homeowners.",
      "We're a family-owned, 3rd-generation company from Apopka. We pour new driveways, walkways, patios and pool decks, and fix damaged sections so they match the look of the home.",
    ],
    localNotes: [
      "Tree roots are the number-one cause of lifted concrete we see in Winter Park. We plan the repair around the trees and the base so the new concrete lasts.",
      "Inside Winter Park city limits, permits go through the City of Winter Park. We'll check what your project needs.",
    ],
    nearby: ["orlando-fl", "altamonte-springs-fl", "apopka-fl"],
    faqs: [
      {
        q: "Can you fix a walkway lifted by tree roots in Winter Park?",
        a: "Yes. We remove the damaged section, deal with the roots and the base, and pour a new section. Larger root decisions should involve an arborist so the tree stays healthy.",
      },
      {
        q: "Do you work on older homes?",
        a: "Yes. We regularly replace old driveways, walkways and patios at older homes and keep the new work in step with the home's look.",
      },
    ],
  },
  {
    slug: "sanford-fl",
    neighborhoods: ["Historic Downtown Sanford", "Lake Monroe area"],
    zips: ["32771", "32773"],
    name: "Sanford",
    countySlug: "seminole-county-fl",
    countyName: "Seminole County",
    metaDescription:
      "Concrete contractor serving Sanford, FL: driveways, patios, slabs, sidewalks, block walls and concrete repair for homes and businesses. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Steve Hollar Concrete serves Sanford and the rest of Seminole County. We pour driveways, patios, sidewalks and slabs, build block walls, and repair cracked and sunken concrete.",
      "From the historic homes near downtown and Lake Monroe to newer subdivisions and commercial properties, we're a family-owned, 3rd-generation crew that handles the job from demo to cleanup.",
    ],
    localNotes: [
      "Properties near Lake Monroe and low-lying areas can hold water. Getting the slope right so water drains away from the house is a big part of a good driveway or patio here.",
      "Sanford also has a lot of commercial and light-industrial property; we do commercial slabs, pads and sidewalks too.",
    ],
    nearby: ["lake-mary-fl", "altamonte-springs-fl", "winter-park-fl"],
    faqs: [
      {
        q: "Do you serve all of Sanford?",
        a: "Yes. We work throughout Sanford and Seminole County. Call 321-229-1012 to confirm your address and set up a free estimate.",
      },
      {
        q: "Do you do commercial concrete in Sanford?",
        a: "Yes. We pour commercial slabs, equipment pads and sidewalks and do block work for businesses as well as homes.",
      },
    ],
  },
  {
    slug: "altamonte-springs-fl",
    neighborhoods: ["Cranes Roost area", "Forest City"],
    zips: ["32701", "32714"],
    name: "Altamonte Springs",
    countySlug: "seminole-county-fl",
    countyName: "Seminole County",
    metaDescription:
      "Concrete contractor for Altamonte Springs, FL: driveways, patios, walkways, pool decks, slabs and concrete repair. Family-owned, 3rd generation, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Altamonte Springs is a short drive east of our Apopka base along SR 436. Steve Hollar Concrete pours driveways, patios, walkways, pool decks and slabs and repairs damaged concrete for homes and businesses here.",
      "We're family-owned and 3rd generation, and we do the work ourselves: prep, forming, the pour, finishing and cleanup.",
    ],
    localNotes: [
      "Many homes in Altamonte Springs have older driveways and pool decks that are cracked or uneven. Section replacement is often possible instead of tearing out everything.",
    ],
    nearby: ["apopka-fl", "lake-mary-fl", "winter-park-fl", "sanford-fl"],
    faqs: [
      {
        q: "Do you replace pool decks in Altamonte Springs?",
        a: "Yes. We remove cracked or uneven pool decks and pour new ones with a finish that gives good grip when wet.",
      },
      {
        q: "How do I get a free estimate in Altamonte Springs?",
        a: "Call 321-229-1012 or use the contact form. We'll come out, measure and give you a clear price.",
      },
    ],
  },
  {
    slug: "lake-mary-fl",
    zips: ["32746"],
    name: "Lake Mary",
    countySlug: "seminole-county-fl",
    countyName: "Seminole County",
    metaDescription:
      "Concrete contractor serving Lake Mary, FL: driveways, driveway extensions, patios, pool decks, walkways and repair. HOA-friendly, family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Steve Hollar Concrete pours driveways, patios, pool decks and walkways for homeowners in Lake Mary and the rest of Seminole County.",
      "We're a family-owned, 3rd-generation concrete company. We give clear free estimates, show up when we say we will, and leave the site clean.",
    ],
    localNotes: [
      "Most Lake Mary neighborhoods have HOAs with rules on driveway width, finish and color. Get HOA approval first; we'll give you the measurements and details they need for the application.",
    ],
    nearby: ["sanford-fl", "altamonte-springs-fl", "winter-park-fl"],
    faqs: [
      {
        q: "Will you help with my HOA approval in Lake Mary?",
        a: "We can provide the measurements, layout and finish details your HOA asks for. The approval itself comes from your HOA, so get it before we schedule the pour.",
      },
      {
        q: "Do you pour patio extensions in Lake Mary?",
        a: "Yes. We extend existing patios and pour new ones, tied in cleanly with the old concrete and sloped to drain away from the house.",
      },
    ],
  },
  {
    slug: "clermont-fl",
    neighborhoods: ["Downtown Clermont", "South Lake"],
    zips: ["34711", "34714", "34715"],
    name: "Clermont",
    countySlug: "lake-county-fl",
    countyName: "Lake County",
    metaDescription:
      "Concrete contractor for Clermont, FL: driveways on sloped lots, retaining walls, patios, pool decks, slabs and repair. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Clermont's rolling hills set it apart from most of Florida, and they change how concrete should be built. Steve Hollar Concrete pours driveways, patios, pool decks and slabs and builds retaining walls for Clermont homeowners.",
      "We're a family-owned, 3rd-generation company based in Apopka, serving Clermont and the rest of Lake County.",
    ],
    localNotes: [
      "On sloped lots, drainage and grading matter even more. We plan the slope, joints and edges so water runs off without washing out the base.",
      "Retaining walls are a common need on Clermont's hillside properties, whether to level a yard, hold back soil or make room for a patio.",
    ],
    nearby: ["winter-garden-fl", "mount-dora-fl", "ocoee-fl"],
    faqs: [
      {
        q: "Can you pour a driveway on a steep lot in Clermont?",
        a: "Yes. Sloped driveways need careful grading, a broom finish for grip and attention to drainage. We'll look at your lot and recommend the right approach.",
      },
      {
        q: "Do you build retaining walls in Clermont?",
        a: "Yes. We build concrete and block retaining walls to hold back soil, level yards and control erosion.",
      },
    ],
  },
  {
    slug: "mount-dora-fl",
    neighborhoods: ["Downtown Mount Dora"],
    zips: ["32757"],
    name: "Mount Dora",
    countySlug: "lake-county-fl",
    countyName: "Lake County",
    metaDescription:
      "Concrete contractor serving Mount Dora, FL: driveways, walkways, patios, slabs, retaining walls and repair for historic and new homes. Family-owned, BBB A+. Free estimates: 321-229-1012.",
    intro: [
      "Mount Dora mixes historic homes near downtown and Lake Dora with newer neighborhoods around town. Steve Hollar Concrete pours driveways, walkways, patios and slabs and builds retaining walls for homeowners across the area.",
      "We're a family-owned, 3rd-generation company from Apopka, serving Mount Dora, Eustis, Tavares and the rest of Lake County.",
    ],
    localNotes: [
      "Some Mount Dora properties have hills and lakefront slopes, so grading and drainage get extra attention on every job.",
      "On older homes, we can replace worn walkways and driveways in a way that fits the home's character.",
    ],
    nearby: ["apopka-fl", "clermont-fl"],
    faqs: [
      {
        q: "Do you serve Eustis and Tavares too?",
        a: "Yes. We work in Mount Dora, Eustis, Tavares, Leesburg and across Lake County. Call 321-229-1012 to confirm your address.",
      },
      {
        q: "Can you replace a walkway at an older home in Mount Dora?",
        a: "Yes. We remove the old walkway, fix the base and pour a new one sized and finished to suit the home.",
      },
    ],
  },
];

export function getCity(slug: string) {
  return CITIES.find((c) => c.slug === slug);
}
