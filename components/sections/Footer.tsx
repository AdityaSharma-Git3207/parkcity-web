import Image from "next/image";
import { cacheLife } from "next/cache";
import { content } from "@/lib/content";
import { site } from "@/lib/site";
import { contactMailto } from "@/lib/config";

/**
 * The current year, prerendered and refreshed daily. Next 16 with
 * cacheComponents doesn't allow reading the clock during a plain prerender,
 * so this small cached component owns it.
 */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

/** Site footer (night), shared by every page. */
export function Footer() {
  const { footer, nav } = content;

  const contactLinks = [
    { label: site.email, href: contactMailto },
    { label: footer.privacy, href: site.privacyUrl },
    { label: footer.terms, href: site.termsUrl },
  ].filter((link) => link.href); // empty URLs are hidden

  // Page sections (same list as the navbar), then contact and legal.
  const columns = [nav.links, contactLinks];

  return (
    <footer data-nav-theme="night" className="relative overflow-hidden border-t border-night-line bg-night text-night-text">
      <div className="shell">
        <div className="grid gap-10 py-14 md:grid-cols-[1fr_auto] md:items-start md:py-16">
          <div>
            <div className="flex items-center gap-2.5">
              <Image src="/brand/parkcity-mark.png" alt="" width={28} height={28} />
              <span className="font-display text-[1.5rem] leading-none tracking-[0.12em] uppercase">{site.name}</span>
            </div>
            <p className="mt-4 text-small text-night-muted">{footer.tagline}</p>
            <p className="mt-1 text-small text-night-muted">
              {footer.byline}{" "}
              <a
                href={site.companyUrl}
                rel="noopener"
                className="font-semibold text-night-text underline-offset-4 hover:underline"
              >
                {site.company}
              </a>
            </p>
          </div>

          <nav aria-label={nav.footerLabel} className="flex justify-between gap-8 md:gap-20">
            {columns.map((links, index) => (
              <ul key={index} className="flex flex-col gap-3 last:items-end">
                {links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      rel={link.href.startsWith("http") ? "noopener" : undefined}
                      className="text-small text-night-muted transition-colors duration-300 hover:text-night-text"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ))}
          </nav>
        </div>

        {/* The ghost wordmark, as on the OmnyKaa site. Centred in the shell. */}
        <div
          aria-hidden="true"
          data-wordmark=""
          className="bg-gradient-to-b from-night-text/[0.1] to-night-text/[0.015] bg-clip-text text-center font-display text-[24.5vw] leading-[0.8] font-semibold tracking-[-0.01em] whitespace-nowrap text-transparent select-none min-[1440px]:text-[352px]"
        >
          {footer.wordmark}
        </div>

        <div className="flex items-center justify-between gap-6 border-t border-night-line py-6">
          <span className="caps text-night-muted">
            © <CopyrightYear /> {footer.rights}
          </span>
          {/* "#top": the hero on the home page; on other pages the browser
              scrolls to the top because no element has that id. */}
          <a href="#top" className="caps text-night-muted transition-colors duration-300 hover:text-night-text">
            {footer.backToTop} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
