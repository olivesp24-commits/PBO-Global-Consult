"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/content/services";
import { SITE_CONFIG } from "@/content/site";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/who-we-serve", label: "Who We Serve" },
  { href: "/services", label: "Services", hasMegaMenu: true },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export function PboLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <Image
        src="/images/pbo-logo.png"
        alt="PBO Global Consults Logo"
        width={40}
        height={40}
        priority
        className="h-9 w-9 lg:h-10 lg:w-10 object-contain shrink-0"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[20px] font-semibold tracking-[0.01em]",
            inverse ? "text-[var(--ivory-50)]" : "text-[var(--navy-900)]"
          )}
        >
          PBO Global
        </span>
        <span
          className={cn(
            "font-sans text-[10px] font-semibold uppercase tracking-[0.22em] mt-0.5",
            inverse ? "text-[var(--gold-500)]" : "text-[var(--gold-700)]"
          )}
        >
          Consults
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaPath, setMegaPath] = useState<string | null>(null);
  const [mobilePath, setMobilePath] = useState<string | null>(null);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const megaOpen = megaPath === pathname;
  const mobileOpen = mobilePath === pathname;
  const setMobileOpen = (val: boolean) => {
    setMobilePath(val ? pathname : null);
  };

  const megaWrapperRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openMegaMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setMegaPath(pathname);
  };

  const scheduleCloseMegaMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setMegaPath(null);
    }, 150);
  };

  const isTransparent = !scrolled && !megaOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaPath(null);
        setMobilePath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        megaWrapperRef.current &&
        !megaWrapperRef.current.contains(e.target as Node)
      ) {
        setMegaPath(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Focus trap & scroll lock for full-screen mobile drawer
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", handleTab);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleTab);
    };
  }, [mobileOpen]);

  return (
    <header
      ref={megaWrapperRef}
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled ? "pt-3 px-4 lg:px-8" : "pt-0 px-0"
      )}
    >
      {/* Top Executive Corridor Micro-Bar (visible at top of hero, collapses on scroll) */}
      {!scrolled && !megaOpen ? (
        <div className="hidden lg:block border-b border-white/10 bg-[var(--navy-950)]/40 backdrop-blur-xs">
          <div className="pbo-container flex h-9 items-center justify-between text-[11px] font-mono tracking-[0.12em] uppercase text-[var(--text-inverse-muted)]">
            <div className="flex items-center gap-4">
              <span className="text-[var(--gold-400)]">
                Abuja · Dubai · London
              </span>
              <span aria-hidden="true" className="text-white/25">
                |
              </span>
              <span>{SITE_CONFIG.registrationNumber}</span>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-[var(--gold-400)] transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--gold-400)] hover:text-[var(--ivory-50)] transition-colors"
              >
                Executive Desk {SITE_CONFIG.whatsappNumber}
              </a>
            </div>
          </div>
        </div>
      ) : null}

      {/* Main Navigation Bar: Architectural over Hero -> Floating Frosted Frame on Scroll */}
      <div
        className={cn(
          "mx-auto transition-all duration-300",
          scrolled
            ? "max-w-[1240px] rounded-[10px] border border-[var(--border)] bg-[var(--ivory-50)]/95 backdrop-blur-md text-[var(--navy-900)] px-5 lg:px-7"
            : isTransparent
            ? "w-full bg-transparent text-[var(--ivory-50)]"
            : "w-full border-b border-[var(--border)] bg-[var(--ivory-50)] text-[var(--navy-900)]"
        )}
      >
        <div
          className={cn(
            "flex items-center justify-between gap-4",
            scrolled
              ? "h-16 lg:h-[70px]"
              : "pbo-container h-16 lg:h-20"
          )}
        >
          <Link
            href="/"
            aria-label={`${SITE_CONFIG.name} Home`}
            className="py-1 shrink-0"
          >
            <PboLogo inverse={isTransparent} />
          </Link>

          {/* Desktop Segmented Navigation Track */}
          <nav
            aria-label="Primary navigation"
            className={cn(
              "hidden xl:flex items-center gap-1 rounded-[10px] p-1 border transition-colors",
              isTransparent
                ? "border-white/15 bg-[var(--navy-950)]/45 backdrop-blur-sm"
                : "border-[var(--border)] bg-[var(--ivory-100)]/75"
            )}
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.hasMegaMenu) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={openMegaMenu}
                    onMouseLeave={scheduleCloseMegaMenu}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={megaOpen}
                      aria-controls="services-mega-menu"
                      onFocus={openMegaMenu}
                      onClick={() => setMegaPath(null)}
                      className={cn(
                        "inline-flex min-h-[38px] items-center gap-1.5 rounded-[7px] px-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors",
                        active || megaOpen
                          ? isTransparent
                            ? "bg-[var(--gold-500)] text-[var(--navy-950)]"
                            : "bg-[var(--navy-900)] text-[var(--ivory-50)]"
                          : isTransparent
                          ? "text-[var(--ivory-50)]/90 hover:text-[var(--gold-400)] hover:bg-white/5"
                          : "text-[var(--navy-900)] hover:bg-[var(--surface)]"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 stroke-[1.75] transition-transform duration-150",
                          megaOpen && "rotate-180"
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-[38px] items-center rounded-[7px] px-3.5 text-[13px] font-medium tracking-[0.02em] transition-colors",
                    active
                      ? isTransparent
                        ? "bg-[var(--gold-500)] text-[var(--navy-950)]"
                        : "bg-[var(--navy-900)] text-[var(--ivory-50)]"
                      : isTransparent
                      ? "text-[var(--ivory-50)]/90 hover:text-[var(--gold-400)] hover:bg-white/5"
                      : "text-[var(--navy-900)] hover:bg-[var(--surface)]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <ButtonLink
              href="/book-consultation"
              variant={isTransparent ? "primary" : "primary-dark"}
              size="md"
              className="min-h-[44px] px-5 text-[13px]"
            >
              Book a Consultation
            </ButtonLink>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className={cn(
              "xl:hidden flex h-11 w-11 items-center justify-center border rounded-[8px] cursor-pointer",
              isTransparent
                ? "border-[var(--gold-500)]/45 bg-[var(--navy-950)]/50 text-[var(--ivory-50)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--navy-900)]"
            )}
          >
            <Menu className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Hover-Activated 3-Column Services Dropdown */}
      {megaOpen ? (
        <div
          id="services-mega-menu"
          role="region"
          aria-label="Advisory Services"
          onMouseEnter={openMegaMenu}
          onMouseLeave={scheduleCloseMegaMenu}
          className="hidden xl:block pt-2 px-4 lg:px-8"
        >
          <div className="mx-auto max-w-[1160px] rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-10 py-10 text-[var(--navy-900)]">
            <div className="grid grid-cols-3 gap-x-12 gap-y-8">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={() => setMegaPath(null)}
                  className="group block"
                >
                  <p className="font-sans text-[15px] font-bold leading-[22px] text-[var(--navy-900)] transition-colors group-hover:text-[var(--gold-700)]">
                    {service.title}
                  </p>
                  <p className="mt-1.5 text-[13px] leading-[20px] text-[var(--ink-600)] line-clamp-2">
                    {service.shortSummary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Full-Screen Navy Mobile Drawer */}
      {mobileOpen ? (
        <div
          ref={drawerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[var(--navy-950)] text-[var(--ivory-50)] overflow-y-auto xl:hidden"
        >
          <div className="pbo-container flex h-16 items-center justify-between border-b border-[var(--border-inverse)]">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <PboLogo inverse />
            </Link>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-[var(--gold-500)]/40 rounded-[8px] text-[var(--ivory-50)] cursor-pointer"
            >
              <X className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile links" className="pbo-container flex-1 py-8">
            <ul className="divide-y divide-[var(--border-inverse)] border-b border-[var(--border-inverse)]">
              {NAV_LINKS.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <li key={item.href}>
                      <button
                        type="button"
                        aria-expanded={mobileServicesOpen}
                        onClick={() =>
                          setMobileServicesOpen((prev) => !prev)
                        }
                        className="flex w-full min-h-[56px] items-center justify-between py-3 text-left font-display text-[26px] font-medium text-[var(--ivory-50)] cursor-pointer"
                      >
                        <span>Services (9 Practices)</span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 text-[var(--gold-500)] transition-transform duration-150",
                            mobileServicesOpen && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>
                      {mobileServicesOpen ? (
                        <div className="pb-5 pl-3 space-y-2">
                          <Link
                            href="/services"
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 text-[15px] font-medium text-[var(--gold-400)]"
                          >
                            All Services Overview →
                          </Link>
                          {SERVICES.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 py-2 text-[15px] text-[var(--text-inverse-muted)] hover:text-[var(--ivory-50)]"
                            >
                              <span className="font-mono text-[12px] text-[var(--gold-500)]">
                                {s.numeral}
                              </span>
                              <span>{s.title}</span>
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </li>
                  );
                }

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[56px] items-center py-3 font-display text-[26px] font-medium text-[var(--ivory-50)] hover:text-[var(--gold-400)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-4">
              <ButtonLink
                href="/book-consultation"
                variant="primary"
                size="lg"
                className="w-full"
                onClick={() => setMobileOpen(false)}
              >
                Book a Consultation
              </ButtonLink>
              <p className="type-small text-center text-[var(--text-inverse-muted)]">
                Abuja · Dubai · London
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
