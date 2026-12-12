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
  // Parent company, linked from the footer line "A product of OmnyKaa".
  company: "OmnyKaa",
  companyUrl: "https://omnykaa.com",
  // Main contact address: footer, waitlist fallback and error messages.
  email: "support@park-city.in",

  // Public legal pages. These are the URLs the mobile app already links to.
  // Set either to "" to hide that link in the footer.
  privacyUrl: "https://park-city.in/privacy",
  termsUrl: "https://park-city.in/terms",
} as const;
