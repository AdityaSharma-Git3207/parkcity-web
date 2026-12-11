import { Download, Mail } from "lucide-react";
import { content } from "@/lib/content";
import { downloadUrl, hasDownload, waitlistMailto } from "@/lib/config";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "./ButtonLink";

/**
 * The one place that decides between "download the APK" and "join the
 * waitlist", based on NEXT_PUBLIC_DOWNLOAD_URL (see lib/config.ts).
 * Waitlist: the mailto stays the real href (works without JavaScript);
 * with JavaScript, WaitlistRoot opens the "Take a ticket" form instead.
 */
export function DownloadButton({
  variant = "primary",
  size = "lg",
  block = false,
  look = "pill",
}: {
  variant?: "primary" | "onDark";
  size?: "md" | "lg";
  /** Full width on phones; the label wraps rather than overflow its container. */
  block?: boolean;
  /** "ticket": the hero's parking-ticket button (stub, notches, two lines). */
  look?: "pill" | "ticket";
}) {
  const href = hasDownload ? downloadUrl : waitlistMailto;
  const Icon = hasDownload ? Download : Mail;
  const state = hasDownload ? content.download.available : content.download.comingSoon;
  const label = state.button;

  if (look === "ticket") {
    // A parking ticket: the stub holds the icon, the perforation (the stub's
    // dashed edge) has two real notches cut by a mask (globals.css,
    // .cta-ticket). The mask would clip a box-shadow and the focus ring, so
    // the shadow is a drop-shadow and the ring sits on the wrapper.
    return (
      <Magnetic
        className={`cta-ticket-wrap drop-shadow-[0_8px_18px_rgb(59_47_21/0.22)] ${block ? "w-full max-w-full sm:w-auto" : ""}`}
      >
        <a
          href={href}
          rel={href.startsWith("http") ? "noopener" : undefined}
          data-waitlist={hasDownload ? undefined : ""}
          className="cta-ticket stub-cut-x group relative flex min-h-16 w-full items-stretch overflow-hidden rounded-[14px] bg-green text-white transition-colors duration-300 hover:bg-green-deep sm:w-auto"
        >
          <span className="flex w-14 shrink-0 items-center justify-center border-r-2 border-dashed border-white/40">
            <Icon
              aria-hidden="true"
              size={20}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6"
            />
          </span>
          <span className="flex min-w-0 flex-1 flex-col justify-center py-2.5 pr-7 pl-5 text-left">
            <span className="caps text-white">{state.ticketKicker}</span>{" "}
            <span className="mt-0.5 font-display text-[1.375rem] leading-tight tracking-[0.06em] uppercase">
              {state.ticketLabel}
            </span>
          </span>
          <span aria-hidden="true" className="cta-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3" />
        </a>
      </Magnetic>
    );
  }

  return (
    <Magnetic className={block ? "w-full max-w-full sm:w-auto" : ""}>
      <ButtonLink href={href} variant={variant} size={size} external waitlist={!hasDownload} block={block}>
        <Icon aria-hidden="true" size={18} className="shrink-0" />
        {label}
      </ButtonLink>
    </Magnetic>
  );
}
