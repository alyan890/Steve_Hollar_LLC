// Content for the /service-areas/[slug] pages. One page per county Steve serves.
import type { Faq } from "./services";

export type Area = {
  slug: string;
  name: string; // "Orange County"
  title: string;
  metaDescription: string;
  h1: string;
  intro: string[];
  cities: string[];
  faqs: Faq[];
};

export const AREAS: Area[] = [
  {
    slug: "orange-county-fl",
    name: "Orange County",
    title: "Concrete Contractor in Orange County, FL",
    metaDescription:
      "Concrete contractor based in Apopka serving Orange County, FL: driveways, patios, slabs, sidewalks, block work and retaining walls. Family-owned, BBB A+. Free estimates.",
    h1: "Concrete Contractor in Orange County, FL",
    intro: [
      "Steve Hollar Concrete is based in Apopka, right here in Orange County. Our home base means short drive times and quick estimates for homeowners and businesses from Apopka to Orlando and the surrounding cities.",
      "We pour driveways, patios, slabs and sidewalks, and build block walls and retaining walls, for residential and commercial customers across the county.",
    ],
    cities: ["Apopka", "Orlando", "Ocoee", "Winter Garden", "Winter Park", "Windermere", "Maitland", "Zellwood", "Plymouth"],
    faqs: [
      {
        q: "Where in Orange County do you work?",
        a: "We are based in Apopka and work throughout Orange County, including Orlando, Ocoee, Winter Garden, Winter Park and the surrounding areas. Call to confirm your address.",
      },
      {
        q: "Are estimates really free?",
        a: "Yes. We come out, look at the job and give you a free estimate.",
      },
    ],
  },
  {
    slug: "seminole-county-fl",
    name: "Seminole County",
    title: "Concrete Contractor in Seminole County, FL",
    metaDescription:
      "Concrete driveways, patios, slabs, sidewalks, block work and retaining walls in Seminole County, FL. Family-owned Apopka contractor, BBB A+. Free estimates.",
    h1: "Concrete Contractor in Seminole County, FL",
    intro: [
      "Just east of our Apopka home base, Seminole County is a big part of our service area. Steve Hollar Concrete pours driveways, patios, slabs and sidewalks, and builds block and retaining walls, for homes and businesses across the county.",
      "As a father-and-son team with 85+ years of combined experience, we bring the same no-shortcuts approach to every job, from a small walkway repair to a full driveway replacement.",
    ],
    cities: ["Altamonte Springs", "Longwood", "Sanford", "Lake Mary", "Casselberry", "Oviedo", "Winter Springs"],
    faqs: [
      {
        q: "Do you serve all of Seminole County?",
        a: "We work throughout Seminole County, including Altamonte Springs, Longwood, Sanford, Lake Mary and nearby cities. Call to confirm your address.",
      },
      {
        q: "How do I get an estimate?",
        a: "Call 321-229-1012 or request a free estimate online, and we will set up a time to look at your project.",
      },
    ],
  },
  {
    slug: "lake-county-fl",
    name: "Lake County",
    title: "Concrete Contractor in Lake County, FL",
    metaDescription:
      "Concrete contractor serving Lake County, FL: driveways, patios, slabs, sidewalks, block work, retaining walls and grading. Family-owned, BBB A+. Free estimates.",
    h1: "Concrete Contractor in Lake County, FL",
    intro: [
      "From Apopka we serve neighboring Lake County, with homeowners and businesses in Mount Dora, Eustis, Tavares, Clermont and the surrounding communities.",
      "Whether you need a new driveway, a patio, a garage slab or a retaining wall, Steve Hollar Concrete handles it from demolition and grading to the final finish.",
    ],
    cities: ["Mount Dora", "Eustis", "Tavares", "Clermont", "Sorrento", "Leesburg", "Minneola"],
    faqs: [
      {
        q: "Do you travel to Lake County for smaller jobs?",
        a: "Call us at 321-229-1012 and tell us about the project. We serve Lake County regularly and will let you know right away if we can take it on.",
      },
      {
        q: "What concrete work do you do in Lake County?",
        a: "Driveways, patios, slabs and foundations, sidewalks, block work, retaining walls, site grading and concrete for additions.",
      },
    ],
  },
];

export const getArea = (slug: string) => AREAS.find((a) => a.slug === slug);
