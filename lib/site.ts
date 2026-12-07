// Single source of truth for business details (NAP). Keep these identical to the
// Google Business Profile, BBB, Angi and every other listing.

export const SITE = {
  name: "Steve Hollar Concrete LLC",
  shortName: "Steve Hollar Concrete",
  // Canonical host. Make sure the host (Vercel/Netlify/etc.) 301-redirects the
  // non-www version to this one.
  url: "https://www.stevehollarconcrete.com",
  phone: "321-229-1012",
  phoneE164: "+13212291012",
  email: "steveh@stevehollarconcretellc.com",
  city: "Apopka",
  state: "FL",
  zip: "32712",
  counties: ["Orange County", "Seminole County", "Lake County"],
  serviceAreaText: "Orange, Seminole & Lake Counties",
  slogan: "When you're done with the rest, Hollar for the best!",
  description:
    "Family-owned, 3rd generation concrete contractor based in Apopka, FL, serving Orlando and all of Orange, Seminole & Lake Counties. Driveways, slabs, patios, sidewalks, block work, retaining walls & grading. Licensed & insured. Free estimates.",
  // Short review link from Google Business Profile ("Ask for reviews").
  reviewUrl: "https://g.page/r/CenHyrNSMhU5EBM/review",
  googleMapsUrl: "https://www.google.com/maps?cid=4113249165457934313",
  angiUrl: "https://angi.com/companylist/us/fl/apopka/steve-hollar-inc-reviews-7595868.htm",
  // Public profiles that describe the same business (used in schema `sameAs`).
  // Add the Google Business Profile, BBB profile, Facebook, etc. when available.
  sameAs: [
    "https://www.google.com/maps?cid=4113249165457934313",
    "https://www.facebook.com/SteveHollarConcreteLLC",
    "https://angi.com/companylist/us/fl/apopka/steve-hollar-inc-reviews-7595868.htm",
  ],
  services: [
    { name: "Concrete Slabs", desc: "Foundations and footers poured right and built to last." },
    { name: "Concrete Driveways", desc: "Durable driveways built to withstand the test of time." },
    { name: "Concrete Patios", desc: "Patios built on a solid, properly prepared base." },
    { name: "Sidewalks & Walkways", desc: "Clean, code-compliant walkways, residential and commercial." },
    { name: "Site Grading", desc: "Site prep, grading and cleanup to get your site right." },
    { name: "Additions", desc: "Concrete work for home and building additions." },
    { name: "Block Work", desc: "Solid block construction for walls and structures." },
    { name: "Retaining Walls", desc: "Built to hold ground and look good doing it." },
    { name: "Pool Decks", desc: "New pool decks and replacement of cracked or root-lifted decking." },
    { name: "Concrete Repair", desc: "Repair and replacement of damaged concrete sections." },
    { name: "Gravel Delivery", desc: "Gravel delivered for driveways, pads and site work." },
  ],
} as const;

export const absoluteUrl = (path = "/") => `${SITE.url}${path === "/" ? "" : path}`;
