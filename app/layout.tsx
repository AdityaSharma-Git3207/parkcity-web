import type { Metadata, Viewport } from "next";
import { Barlow_Condensed } from "next/font/google";
import { content } from "@/lib/content";
import { site, siteUrl } from "@/lib/site";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { WaitlistRoot } from "@/components/waitlist/WaitlistRoot";
import { hasDownload } from "@/lib/config";
import "./globals.css";

// Display font, self-hosted at build time by next/font. One weight only:
// SemiBold, the same face the app uses for number plates.
const barlow = Barlow_Condensed({
  weight: "600",
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const { meta } = content;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: meta.title, template: meta.titleTemplate },
  description: meta.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: meta.title,
    description: meta.description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#FAF6EE", // tokens.ts colors.background
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={barlow.variable}>
      <body className="flex min-h-dvh flex-col">
        {/* Without JavaScript the held scenes never animate: give them their
            normal height so readers don't scroll past a frozen frame. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.scene-track{height:auto!important}.scene-sticky{position:relative!important;height:auto!important}.scene-inner{padding-block:6rem!important}</style>",
          }}
        />
        <a
          href="#main"
          data-native-scroll=""
          className="sr-only z-[60] rounded-full bg-ink px-5 py-3 text-small font-semibold text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {content.nav.skipLink}
        </a>
        <SmoothScroll />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        {/* "Join waitlist" buttons open the waitlist form. Not rendered when
            the APK link is set: those buttons are plain download links. */}
        {!hasDownload && <WaitlistRoot />}
      </body>
    </html>
  );
}
