/**
 * Site-wide constants. Copy for the page lives in lib/content.ts.
 */

// Used for canonical URLs, Open Graph tags, sitemap.xml and robots.txt.
// Defaults to the live domain (park-city.in redirects to the www address).
// NEXT_PUBLIC_SITE_URL overrides it at build time.
const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.park-city.in";

export const siteUrl = rawSiteUrl.replace(/\/+$/, "");

export const site = {
  name: "ParkCity",
  // Parent company, linked from the footer line "A product of OmnyKaa".
  company: "OmnyKaa",
  companyUrl: "https://omnykaa.com",
  // Main contact address: footer, waitlist fallback and error messages.
  email: "support@park-city.in",

  // Legal pages, linked in the footer and from the mobile app. /delete-account is
  // deliberately not in the footer.
  // Set either to "" to hide that link in the footer.
  privacyUrl: "/privacy",
  termsUrl: "/terms",
} as const;
