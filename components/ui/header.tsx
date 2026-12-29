"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";

const primaryLinks = [
  { href: "/services", label: "Services", matchPrefix: "/services" },
  { href: "/awareness", label: "Awareness" },
];

const aboutLinks = [
  { href: "/founder", label: "Founder" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const aboutButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileButtonRef = useRef<HTMLButtonElement | null>(null);
  const firstAboutLinkRef = useRef<HTMLAnchorElement | null>(null);

  // Subtle shadow elevation on scroll without layout shift
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMenuOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    if (!aboutOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [aboutOpen]);

  // Close mobile menu and About dropdown on Escape key
  useEffect(() => {
    if (!menuOpen && !aboutOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (aboutOpen) {
          setAboutOpen(false);
          aboutButtonRef.current?.focus();
        }
        if (menuOpen) {
          setMenuOpen(false);
          mobileButtonRef.current?.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, aboutOpen]);

  const isLinkActive = (href: string, matchPrefix?: string) => {
    if (href === "/") return pathname === "/";
    return (
      pathname === href ||
      (matchPrefix ? pathname.startsWith(matchPrefix) : false)
    );
  };

  const isAboutActive = aboutLinks.some((link) => isLinkActive(link.href));

  return (
    <header
      className={`sticky top-0 z-50 border-b py-3.5 px-4 sm:px-8 transition-all duration-300 ${
        scrolled
          ? "bg-white/98 backdrop-blur-md border-[#D6EAF8] shadow-[0_10px_30px_-14px_rgba(11,37,69,0.2)]"
          : "bg-white/95 backdrop-blur border-[#E6F0FA] shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Brand logo & link */}
        <Link
          href="/"
          aria-label="Chill Thrive Home"
          className="inline-flex items-center gap-2.5 shrink-0 text-xl sm:text-2xl font-semibold tracking-tight text-[#0B2545] hover:text-[#1565C0] transition"
        >
          <Image
            src="/images/logo.jpeg"
            alt="Chill Thrive Ice Bath Center logo"
            width={40}
            height={40}
            priority
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-lg object-contain bg-white shrink-0"
          />
          <span>ChillThrive</span>
        </Link>

        {/* Desktop navigation (logically grouped: Services, Awareness, About + Book Now) */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex gap-7 items-center">
            {primaryLinks.map((link) => {
              const active = isLinkActive(link.href, link.matchPrefix);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm font-medium transition ${
                      active
                        ? "text-[#1565C0] font-semibold"
                        : "text-[#1E3A5F] hover:text-[#1565C0]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {/* About Dropdown */}
            <li ref={dropdownRef} className="relative">
              <button
                ref={aboutButtonRef}
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setAboutOpen(true);
                    requestAnimationFrame(() => firstAboutLinkRef.current?.focus());
                  }
                }}
                aria-haspopup="menu"
                aria-expanded={aboutOpen}
                aria-controls="about-dropdown"
                className={`inline-flex items-center gap-1 text-sm font-medium transition ${
                  isAboutActive
                    ? "text-[#1565C0] font-semibold"
                    : "text-[#1E3A5F] hover:text-[#1565C0]"
                }`}
              >
                About
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {aboutOpen && (
                <ul
                  id="about-dropdown"
                  role="menu"
                  aria-label="About Chill Thrive"
                  className="absolute right-0 mt-3 w-48 rounded-2xl bg-white shadow-xl border border-[#E6F0FA] py-2 z-50"
                >
                  {aboutLinks.map((link, index) => {
                    const active = isLinkActive(link.href);
                    return (
                      <li key={link.href} role="none">
                        <Link
                          ref={index === 0 ? firstAboutLinkRef : undefined}
                          role="menuitem"
                          href={link.href}
                          onClick={() => setAboutOpen(false)}
                          aria-current={active ? "page" : undefined}
                          className={`block px-4 py-2.5 text-sm transition ${
                            active
                              ? "bg-[#E6F0FA] text-[#1565C0] font-semibold"
                              : "text-[#1E3A5F] hover:bg-[#EAF2FA] hover:text-[#1565C0]"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>

            <li>
              <Link
                href="/bookings"
                className="btn-primary px-6 py-2.5"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile menu button */}
        <button
          ref={mobileButtonRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-[#1E3A5F] hover:bg-[#EAF2FA]"
        >
          {menuOpen ? (
            <X size={24} aria-hidden="true" />
          ) : (
            <Menu size={24} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="lg:hidden mt-4 border-t border-[#E6F0FA] pt-4 pb-2"
        >
          <ul className="flex flex-col gap-1">
            {primaryLinks.map((link) => {
              const active = isLinkActive(link.href, link.matchPrefix);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-2.5 px-3 rounded-xl text-sm font-medium transition ${
                      active
                        ? "text-[#1565C0] bg-[#E6F0FA] font-semibold"
                        : "text-[#1E3A5F] hover:bg-[#EAF2FA] hover:text-[#1565C0]"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}

            {/* Grouped About section on mobile */}
            <li className="pt-3 mt-2 border-t border-[#E6F0FA]">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-[#2F4F6F]">
                About
              </p>
              <ul className="flex flex-col gap-1">
                {aboutLinks.map((link) => {
                  const active = isLinkActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block py-2.5 px-3 rounded-xl text-sm font-medium transition ${
                          active
                            ? "text-[#1565C0] bg-[#E6F0FA] font-semibold"
                            : "text-[#1E3A5F] hover:bg-[#EAF2FA] hover:text-[#1565C0]"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </li>

            <li className="pt-3">
              <Link
                href="/bookings"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full py-3"
              >
                Book Now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
