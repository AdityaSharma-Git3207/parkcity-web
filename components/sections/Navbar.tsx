"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { content } from "@/lib/content";
import { hasDownload } from "@/lib/config";
import { useMagnetic } from "@/components/motion/useMagnetic";

/**
 * Glass "dynamic island" navbar, the same mechanics as the OmnyKaa site:
 * a CSS intro (ball drops, then stretches open; see globals.css), a glass
 * pill that tightens on scroll, an active-section dot, and a mobile menu.
 * Over sections marked data-nav-theme="night" it switches to dark glass.
 */
export function Navbar() {
  const { nav, download } = content;
  const [scrolled, setScrolled] = useState(false);
  const [night, setNight] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const ctaRef = useRef<HTMLAnchorElement | null>(null);

  // Small drift only: the CTA sits inside the pill.
  useMagnetic(ctaRef, { strength: 0.25, max: 6 });

  // APK state: the CTA scrolls to the exit ticket, which holds the real link
  // (SmoothScroll glides there with Lenis; native jump with reduced motion).
  // Waitlist state: with JavaScript it opens the "Take a ticket" form
  // (WaitlistRoot); without, the same href still lands on the ticket's mailto.
  const ctaHref = "/#download";
  const waitlist = hasDownload ? undefined : "";
  const ctaLabel = hasDownload ? nav.cta : download.navComingSoon;

  // Scroll state, active section and theme, measured once per frame.
  // Positions are read live because sticky scenes move their boxes.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;
      setScrolled(scrollY > 40);

      const probe = innerHeight * 0.4;
      let current: string | null = null;
      for (const link of nav.links) {
        const id = link.href.split("#")[1];
        const rect = id ? document.getElementById(id)?.getBoundingClientRect() : undefined;
        if (rect && rect.top <= probe && rect.bottom > probe) current = link.href;
      }
      setActive(current);

      // Night glass when a dark section sits under the pill (about y = 44).
      let isNight = false;
      document.querySelectorAll<HTMLElement>("[data-nav-theme='night']").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 44 && r.bottom > 44) isNight = true;
      });
      setNight(isNight);
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [nav.links]);

  // Mobile menu: close on Escape, outside tap, or when growing to desktop.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const glass = night
    ? "border-white/10 bg-night/55 text-night-text shadow-[0_8px_40px_rgb(0_0_0/0.35)]"
    : "border-ink/[0.07] bg-cream/60 text-ink shadow-glass";
  const linkIdle = night ? "text-night-text/70 hover:text-night-text" : "text-ink-muted hover:text-ink";
  const linkActive = night ? "text-night-text" : "text-ink";

  return (
    <nav
      ref={navRef}
      aria-label={nav.mainLabel}
      className={`fixed top-4 left-1/2 z-50 -translate-x-1/2 transition-[width,max-width] duration-500 md:top-5 ${
        scrolled ? "w-[calc(100%-2rem)] max-w-5xl" : "w-[calc(100%-2rem)] max-w-6xl md:w-[calc(100%-3rem)]"
      }`}
    >
      <div
        className={`nav-island relative flex items-center justify-between overflow-hidden rounded-full border backdrop-blur-md backdrop-saturate-150 transition-[background-color,border-color,box-shadow,color,padding] duration-500 md:backdrop-blur-2xl ${glass} ${
          scrolled ? "py-2.5 pr-2.5 pl-4 md:pl-5" : "py-3 pr-3 pl-4 md:pl-5"
        }`}
      >
        {/* Intro orb: the P mark shown while the navbar is still a ball. */}
        <span
          aria-hidden="true"
          className="nav-island-orb pointer-events-none absolute inset-0 z-20 flex items-center justify-center opacity-0"
        >
          <Image src="/brand/parkcity-mark.png" alt="" width={26} height={26} loading="eager" />
        </span>

        <div className="nav-island-content relative z-10 flex w-full items-center justify-between gap-3">
          <Link href="/" onClick={closeMenu} aria-label={nav.homeLabel} className="flex items-center gap-2.5 rounded-full">
            <Image src="/brand/parkcity-mark.png" alt="" width={26} height={26} loading="eager" />
            <span className="font-display text-[1.375rem] leading-none tracking-[0.12em] uppercase">
              {nav.brand}
            </span>
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {nav.links.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`caps relative transition-colors duration-300 ${isActive ? linkActive : linkIdle}`}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={`absolute -bottom-2.5 left-1/2 size-1 -translate-x-1/2 rounded-full transition-[opacity,scale] duration-500 motion-reduce:transition-none ${
                        night ? "bg-green-bright" : "bg-green"
                      } ${isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <Link
              ref={ctaRef}
              href={ctaHref}
              data-waitlist={waitlist}
              className="caps hidden h-10 items-center rounded-full bg-green px-5 text-white transition-colors duration-300 hover:bg-green-deep sm:inline-flex"
            >
              {ctaLabel}
            </Link>

            <button
              ref={toggleRef}
              id="nav-menu-toggle"
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.menuClose : nav.menuOpen}
              className="flex size-10 items-center justify-center rounded-full transition-colors md:hidden"
            >
              {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full mt-2 rounded-[28px] border p-2 backdrop-blur-xl transition-[opacity,translate,visibility] duration-300 motion-reduce:transition-none md:hidden ${
          night ? "border-white/10 bg-night/90 text-night-text" : "border-ink/[0.07] bg-cream/95 text-ink shadow-glass"
        } ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
      >
        <ul className="flex flex-col">
          {nav.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={closeMenu}
                className="caps flex items-center justify-between rounded-full px-5 py-4 transition-colors hover:bg-ink/[0.04]"
              >
                {link.label}
                <span aria-hidden="true" className="text-green-deep">
                  →
                </span>
              </Link>
            </li>
          ))}
          <li className="mt-1">
            <Link
              href={ctaHref}
              onClick={closeMenu}
              data-waitlist={waitlist}
              // The menu is closed by the time the form closes, so focus
              // returns to the menu button instead of this hidden link.
              data-waitlist-return={waitlist === undefined ? undefined : "nav-menu-toggle"}
              className="caps flex items-center justify-center rounded-full bg-green px-5 py-4 text-white transition-colors hover:bg-green-deep"
            >
              {ctaLabel}
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
