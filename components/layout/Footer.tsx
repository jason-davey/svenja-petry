import Image from "next/image";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Locations", href: "#locations" },
  { label: "Book a Session", href: "#booking" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">

          {/* Col 1 — Brand */}
          <div>
            <Image
              src="/svenja-petry-logo-header.svg"
              alt="Svenja Petry"
              width={480}
              height={120}
              className="h-24 w-auto"
            />
            <p className="font-sans text-xs text-neutral-grey mt-3">
              Holistic Healthcare for Women
            </p>
            <p className="font-sans text-xs text-sage mt-1">
              Sydney · Mullumbimby
            </p>
          </div>

          {/* Col 2 — Navigation */}
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-neutral-grey mb-4">
              Navigate
            </p>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-sans text-sm text-neutral-grey hover:text-crimson transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-neutral-grey mb-4">
              Get in Touch
            </p>
            <a
              href="mailto:hello@svenjapetry.com"
              className="font-sans text-sm text-crimson hover:text-crimson-light transition-colors"
            >
              hello@svenjapetry.com
            </a>
            {/* Social icons — add handles once confirmed */}
            <div className="flex gap-4 mt-4">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/svennipetry?igsh=MWhxZmlmMmVmbzFuMg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-neutral-grey hover:text-crimson transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
              {/* Facebook placeholder */}
              <a
                href="#"
                aria-label="Facebook"
                className="text-neutral-grey hover:text-crimson transition-colors"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-100 mt-10 pt-6 text-center">
          <p className="font-sans text-xs text-neutral-grey">
            © {new Date().getFullYear()} Svenja Petry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
