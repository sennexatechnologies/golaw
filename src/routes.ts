import { firm, insights, people, practices } from "./site-content";

const standardPages = [
  {
    path: "/",
    title: "G.A. Okumu & Co. Advocates | Mombasa, Kenya",
    description: firm.homepage.intro,
  },
  {
    path: "/about-us/",
    title: "About the Firm",
    description:
      "Get to know G.A. Okumu & Co. Advocates, a legal practice based in Mombasa, Kenya.",
  },
  {
    path: "/our-people/",
    title: "Our People",
    description: "Find out how to connect with an advocate at G.A. Okumu & Co. Advocates.",
  },
  {
    path: "/practice-areas/",
    title: "Practice Areas",
    description:
      "Explore family, property, corporate, civil, banking and immigration law services.",
  },
  {
    path: "/insights/",
    title: "Insights",
    description: "Practical reading to help you prepare for a conversation with an advocate.",
  },
  {
    path: "/contact-us/",
    title: "Contact the Firm",
    description: "Telephone, email and directions for G.A. Okumu & Co. Advocates in Mombasa.",
  },
  {
    path: "/privacy/",
    title: "Privacy Notice",
    description: "How this website handles contact information and links to other services.",
  },
  {
    path: "/legal-notice/",
    title: "Legal Notice",
    description: "Important information about using this website and making a general enquiry.",
  },
];

export const practicePath = (slug: string) => `/practice-areas/${slug}/`;
export const personPath = (slug: string) => `/our-people/${slug}/`;
export const insightPath = (slug: string) => `/insights/${slug}/`;
export const contactPath = (slug?: string) =>
  `/contact-us/${slug ? `?topic=${encodeURIComponent(slug)}#enquiry` : ""}`;

export const pages = [
  ...standardPages,
  ...practices.map((p) => ({ path: practicePath(p.slug), title: p.name, description: p.summary })),
  ...people.map((p) => ({
    path: personPath(p.slug),
    title: p.name,
    description: `${p.designation} at ${firm.name}.`,
  })),
  ...insights.map((p) => ({ path: insightPath(p.slug), title: p.title, description: p.excerpt })),
];

export const legacyRedirects = { "/blog/": "/insights/" };

export function pagePath(pathname: string) {
  const path = pathname === "/" ? "/" : pathname.replace(/\/+$/, "") + "/";
  return legacyRedirects[path as keyof typeof legacyRedirects] ?? path;
}

export function pageMeta(path: string) {
  const page = pages.find((p) => p.path === path);
  return {
    title: page?.path === "/" ? page.title : `${page?.title ?? "Page not found"} | ${firm.name}`,
    description: page?.description ?? "The requested page could not be found.",
    found: Boolean(page),
  };
}
