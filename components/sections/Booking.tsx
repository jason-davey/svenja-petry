"use client";

import { useState, useEffect } from "react";

type Location = "sydney" | "mullumbimby";

const CLINIKO_URL =
  "https://beattie-street-health.au1.cliniko.com/bookings?business_id=62796&practitioner_id=1965585951950374074#service";

function CalendarIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-crimson-light mx-auto mb-6"
      aria-hidden="true"
    >
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

export function Booking() {
  const [location, setLocation] = useState<Location>("sydney");
  const [pendingService, setPendingService] = useState<string | null>(null);

  // Pick up any stored service on mount
  useEffect(() => {
    const stored = sessionStorage.getItem("pendingService");
    if (stored) setPendingService(stored);
  }, []);

  // Listen for location selection from the Locations section
  useEffect(() => {
    const handler = (e: Event) => {
      const loc = (e as CustomEvent<Location>).detail;
      if (loc === "sydney" || loc === "mullumbimby") {
        setLocation(loc);
      }
      // Re-check sessionStorage in case "Book this service" was clicked first
      const stored = sessionStorage.getItem("pendingService");
      if (stored) setPendingService(stored);
    };
    document.addEventListener("selectBookingLocation", handler);
    return () => document.removeEventListener("selectBookingLocation", handler);
  }, []);

  return (
    <section id="booking" className="bg-bg py-24">
      <div className="max-w-[1140px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-sage">
            Ready to Begin
          </p>
          <div className="w-10 h-px bg-crimson-light mx-auto mt-3 mb-4" />
          <h2 className="font-display text-4xl md:text-[42px] font-light text-text-dark">
            Book a Session
          </h2>
        </div>

        {/* Toggle tabs */}
        <div className="max-w-4xl mx-auto">
          <div className="flex border-b border-gray-200 mb-0" role="tablist" aria-label="Select location">
            {(["sydney", "mullumbimby"] as Location[]).map((loc) => (
              <button
                key={loc}
                role="tab"
                aria-selected={location === loc}
                onClick={() => setLocation(loc)}
                className={`px-6 py-3 text-sm font-sans font-medium capitalize transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-inset ${
                  location === loc
                    ? "border-b-2 border-crimson text-crimson -mb-px"
                    : "text-neutral-grey hover:text-crimson-light"
                }`}
              >
                {loc === "sydney" ? "Sydney" : "Mullumbimby"}
              </button>
            ))}
          </div>

          {/* Sydney — Cliniko */}
          {location === "sydney" && (
            <div className="rounded-b-2xl rounded-tr-2xl overflow-hidden bg-white shadow-sm mt-0">
              <iframe
                src={CLINIKO_URL}
                width="100%"
                height="800"
                frameBorder="0"
                title="Book a session with Svenja Petry — Sydney"
                className="block"
              />
            </div>
          )}

          {/* Mullumbimby — email enquiry */}
          {location === "mullumbimby" && (
            <div className="bg-white rounded-b-2xl rounded-tr-2xl p-16 text-center shadow-sm mt-0">
              <CalendarIcon />
              <h3 className="font-display text-2xl md:text-3xl font-light text-text-dark mb-4">
                Mullumbimby Bookings
              </h3>
              <p className="font-sans text-sm text-neutral-grey max-w-sm mx-auto mb-2">
                To book a session in Mullumbimby, please reach out directly and I&apos;ll be
                in touch to arrange a time that works for you.
              </p>
              {pendingService && (
                <p className="font-sans text-xs text-crimson/70 mb-6">
                  Selected service: <span className="font-medium">{pendingService}</span>
                </p>
              )}
              {!pendingService && <div className="mb-6" />}
              <a
                href={
                  pendingService
                    ? `mailto:hello@svenjapetry.com?subject=${encodeURIComponent(
                        `Booking enquiry — ${pendingService} (Mullumbimby)`
                      )}`
                    : "mailto:hello@svenjapetry.com?subject=Booking enquiry — Mullumbimby"
                }
                className="inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-sans font-medium bg-crimson text-white hover:bg-crimson-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
              >
                Email Svenja
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
