"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import type { WaitlistDialogProps } from "./WaitlistDialog";

/**
 * Opens the "Take a ticket" waitlist form from any link marked data-waitlist
 * (navbar, hero, exit ticket). Rendered only while NEXT_PUBLIC_DOWNLOAD_URL
 * is empty (app/layout.tsx).
 *
 * Progressive enhancement: the links keep their real href (the waitlist
 * mailto, or /#download in the navbar). This tiny component is all that ships
 * up front; the dialog is a separate chunk, fetched on idle after load or on
 * the first hover/focus/touch of a trigger. If that chunk can't load, the
 * click falls back to the link's own href.
 */

type DialogModule = typeof import("./WaitlistDialog");

let dialogModule: Promise<DialogModule> | null = null;
function loadDialog() {
  dialogModule ??= import("./WaitlistDialog").catch((error) => {
    dialogModule = null; // allow a retry on the next click
    throw error;
  });
  return dialogModule;
}

const TRIGGER = "a[data-waitlist]";

export function WaitlistRoot() {
  const [Dialog, setDialog] = useState<ComponentType<WaitlistDialogProps> | null>(null);
  const [open, setOpen] = useState(false);
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ensure = () =>
      loadDialog().then((mod) => {
        setDialog(() => mod.WaitlistDialog);
        return mod;
      });

    // Capture phase on window: runs before SmoothScroll's document-capture
    // anchor handler and next/link, which both step aside for a
    // defaultPrevented click. Propagation is NOT stopped, so the mobile
    // menu's own onClick still closes the menu.
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest<HTMLAnchorElement>(TRIGGER);
      if (!link) return;

      event.preventDefault();
      openerRef.current = link;
      ensure().then(
        () => setOpen(true),
        () => {
          window.location.href = link.href;
        },
      );
    };

    const warm = (event: Event) => {
      if ((event.target as Element | null)?.closest?.(TRIGGER)) ensure().catch(() => {});
    };

    window.addEventListener("click", handleClick, true);
    document.addEventListener("pointerover", warm, { passive: true });
    document.addEventListener("focusin", warm);
    document.addEventListener("touchstart", warm, { passive: true });

    // Idle preload, well after the page has loaded, so first paint and the
    // main thread during load are untouched.
    let idleId: number | undefined;
    let timer: number | undefined;
    const schedule = () => {
      timer = window.setTimeout(() => {
        const preload = () => void ensure().catch(() => {});
        if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(preload, { timeout: 5000 });
        else preload();
      }, 2500);
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });

    return () => {
      window.removeEventListener("click", handleClick, true);
      document.removeEventListener("pointerover", warm);
      document.removeEventListener("focusin", warm);
      document.removeEventListener("touchstart", warm);
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
    };
  }, []);

  // Focus goes back to the button that opened the form. If that button is
  // gone or hidden (the mobile menu closed), use its data-waitlist-return.
  const handleClose = useCallback(() => {
    setOpen(false);
    const opener = openerRef.current;
    if (!opener) return;
    const visible =
      opener.isConnected && opener.checkVisibility({ visibilityProperty: true, opacityProperty: true });
    const fallbackId = opener.dataset.waitlistReturn;
    const target = visible ? opener : fallbackId ? document.getElementById(fallbackId) : null;
    target?.focus({ preventScroll: true });
  }, []);

  return Dialog ? <Dialog open={open} onClose={handleClose} /> : null;
}
