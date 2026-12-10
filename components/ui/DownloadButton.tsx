import { Download, Mail } from "lucide-react";
import { content } from "@/lib/content";
import { downloadUrl, hasDownload, waitlistMailto } from "@/lib/config";
import { Magnetic } from "@/components/motion/Magnetic";
import { ButtonLink } from "./ButtonLink";

/**
 * The one place that decides between "download the APK" and "join the
 * waitlist", based on NEXT_PUBLIC_DOWNLOAD_URL (see lib/config.ts).
 */
export function DownloadButton({
  variant = "primary",
  size = "lg",
}: {
  variant?: "primary" | "onDark";
  size?: "md" | "lg";
}) {
  const href = hasDownload ? downloadUrl : waitlistMailto;
  const Icon = hasDownload ? Download : Mail;
  const label = hasDownload ? content.download.available.button : content.download.comingSoon.button;

  return (
    <Magnetic>
      <ButtonLink href={href} variant={variant} size={size} external>
        <Icon aria-hidden="true" size={18} />
        {label}
      </ButtonLink>
    </Magnetic>
  );
}
