import type { CollectionEntry } from "astro:content";
import { GITHUB, LINKEDIN } from "./site";

export const DESCRIPTION =
  "Victor Catalina is a Principal Software Engineer working across AI systems, software architecture and product design.";

// One stable identity that every page refers to by @id, so search engines
// connect the articles, the site and the external profiles to one person.
const ids = (site: URL) => ({
  person: new URL("/#person", site).href,
  website: new URL("/#website", site).href,
});

const person = (site: URL) => ({
  "@type": "Person",
  "@id": ids(site).person,
  name: "Victor Catalina",
  alternateName: "victorcata",
  url: site.href,
  jobTitle: "Principal Software Engineer",
  description: DESCRIPTION,
  knowsAbout: [
    "AI systems",
    "Multi-agent systems",
    "Software architecture",
    "Product design",
  ],
  sameAs: [LINKEDIN, GITHUB],
});

const website = (site: URL) => ({
  "@type": "WebSite",
  "@id": ids(site).website,
  name: "Victor Catalina",
  alternateName: "victorcata.com",
  url: site.href,
  inLanguage: "en",
  publisher: { "@id": ids(site).person },
});

export const homeSchema = (site: URL) => ({
  "@context": "https://schema.org",
  "@graph": [website(site), person(site)],
});

export const aboutSchema = (site: URL) => ({
  "@context": "https://schema.org",
  "@graph": [
    website(site),
    person(site),
    {
      "@type": "ProfilePage",
      "@id": new URL("/about/#profile", site).href,
      url: new URL("/about/", site).href,
      name: "Victor Catalina",
      isPartOf: { "@id": ids(site).website },
      mainEntity: { "@id": ids(site).person },
    },
  ],
});

export const articleSchema = (
  site: URL,
  url: string,
  { title, description, date, updated }: CollectionEntry<"articles">["data"],
) => ({
  "@context": "https://schema.org",
  "@graph": [
    website(site),
    person(site),
    {
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: title,
      description,
      url,
      mainEntityOfPage: url,
      image: new URL("/og.png", site).href,
      datePublished: date.toISOString(),
      dateModified: (updated ?? date).toISOString(),
      inLanguage: "en",
      isPartOf: { "@id": ids(site).website },
      author: { "@id": ids(site).person },
      publisher: { "@id": ids(site).person },
    },
  ],
});
