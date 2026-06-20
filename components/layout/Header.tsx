"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Locations", href: "#locations" },
  { label: "Book", href: "#booking" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-sm shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1140px] mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" aria-label="Svenja Petry — home">
            <Image
              src="/svenja-petry-logo-header.svg"
              alt="Svenja Petry"
              width={180}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-grey hover:text-crimson transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <Button size="sm" asChild={false}>
              <a href="#booking">Book a Session</a>
            </Button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 text-neutral-grey hover:text-crimson transition-colors"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span className={`block w-6 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-current transition-transform duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 bg-white shadow-xl flex flex-col pt-20 pb-8 px-8 transition-transform duration-300 md:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <nav className="flex flex-col gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-lg text-neutral-grey hover:text-crimson transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="mt-4">
            <a
              href="#booking"
              onClick={closeMenu}
              className="inline-flex items-center justify-center w-full rounded-lg px-6 py-3 text-sm font-medium bg-crimson text-white hover:bg-crimson-light transition-colors"
            >
              Book a Session
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
