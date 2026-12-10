"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, CalendarCheck, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { bookingHref, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { BookButton } from "@/components/ui/ActionButtons";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Decor";
import { Logo } from "@/components/ui/Logo";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Floating, sticky navigation.
 *  • ≥ lg: logo · six links · appointment button
 *  • < lg: logo · hamburger → slide-down panel
 * The panel closes on link click, outside click, Escape and when resized to
 * desktop, and locks background scrolling while open.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Elevated style after scrolling a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, [open]);

  // Escape + outside click + resize to desktop
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      {/* dimmed backdrop behind the mobile menu */}
      <div
        aria-hidden="true"
        className={cn(
          "fixed inset-0 z-[45] bg-charcoal-900/40 backdrop-blur-sm transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div ref={wrapperRef} className="mx-auto max-w-[1360px]">
          <div
            className={cn(
              "flex items-center justify-between gap-3 rounded-full border bg-white/90 py-2 pl-4 pr-2 backdrop-blur-xl transition-all duration-300 sm:pl-5",
              scrolled
                ? "border-charcoal-100 shadow-[0_18px_40px_-18px_rgb(24_33_37/0.35)]"
                : "border-white shadow-[0_10px_30px_-18px_rgb(24_33_37/0.25)]",
            )}
          >
            <Logo />

            <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
              {siteConfig.nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[0.95rem] font-semibold transition-colors duration-200 xl:px-4",
                      active
                        ? "bg-mint-200 text-charcoal-900"
                        : "text-charcoal-600 hover:bg-mint-100 hover:text-charcoal-900",
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:block">
              <BookButton label="Book Appointment" variant="coral" size="md" />
            </div>

            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative grid h-11 w-11 place-items-center rounded-full bg-charcoal-900 text-white transition-transform duration-300 hover:scale-105 active:scale-95 lg:hidden"
            >
              <Menu
                aria-hidden="true"
                className={cn(
                  "absolute h-5 w-5 transition-all duration-300",
                  open ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100",
                )}
              />
              <X
                aria-hidden="true"
                className={cn(
                  "absolute h-5 w-5 transition-all duration-300",
                  open ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0",
                )}
              />
            </button>
          </div>

          {/* Mobile slide-down panel */}
          <div
            id="mobile-menu"
            className={cn(
              "mt-2 origin-top overflow-hidden rounded-[2rem] border border-white bg-white shadow-[0_30px_70px_-20px_rgb(24_33_37/0.45)] transition-all duration-300 ease-out lg:hidden",
              open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-4 scale-[0.97] opacity-0",
            )}
          >
            <div className="max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain p-3">
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {siteConfig.nav.map((item, index) => {
                    const active = isActive(pathname, item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={close}
                          aria-current={active ? "page" : undefined}
                          tabIndex={open ? 0 : -1}
                          style={{ transitionDelay: open ? `${60 + index * 35}ms` : "0ms" }}
                          className={cn(
                            "group flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[1.35rem] font-bold tracking-tight transition-all duration-300",
                            open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                            active
                              ? "bg-mint-200 text-charcoal-900"
                              : "text-charcoal-800 hover:bg-mint-50",
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span className="w-6 text-sm font-bold text-coral-500">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {item.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-5 w-5 text-charcoal-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="mt-3 grid gap-2.5 rounded-3xl bg-cream p-3">
                <ButtonLink
                  href={bookingHref()}
                  onClick={close}
                  size="lg"
                  variant="coral"
                  className="w-full"
                  icon={<CalendarCheck aria-hidden="true" className="h-5 w-5" />}
                  aria-label="Book Appointment on WhatsApp"
                >
                  Book Appointment
                </ButtonLink>
                <div className="grid grid-cols-2 gap-2.5">
                  <ButtonLink
                    href={telHref}
                    onClick={close}
                    variant="charcoal"
                    icon={<Phone aria-hidden="true" className="h-4 w-4" />}
                    aria-label={`Call ${siteConfig.contact.phoneDisplay}`}
                  >
                    Call
                  </ButtonLink>
                  <ButtonLink
                    href={whatsappHref()}
                    onClick={close}
                    variant="whatsapp"
                    icon={<WhatsAppIcon aria-hidden="true" className="h-4 w-4" />}
                    aria-label="Chat on WhatsApp"
                  >
                    WhatsApp
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
