/**
 * Site-wide constants. Copy for the page lives in lib/content.ts.
 */

// TODO: set NEXT_PUBLIC_SITE_URL to the production domain (for example
// https://park-city.in) in .env.local and in Vercel. It is used for canonical
// URLs, Open Graph tags, sitemap.xml and robots.txt. The localhost fallback
// only exists so local builds work before the domain is decided.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "ParkCity",
  company: "OmnyKaa LLP",
  companyUrl: "https://omnykaa.com",
  companyLabel: "omnykaa.com",
  email: "hello@omnykaa.com",

  // Public legal pages. These are the URLs the mobile app already links to.
  // Set either to "" to hide that link in the footer.
  privacyUrl: "https://park-city.in/privacy",
  termsUrl: "https://park-city.in/terms",
} as const;
