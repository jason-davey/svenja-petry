"use client";

import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "about",     label: "About" },
  { id: "services",  label: "Services" },
  { id: "locations", label: "Locations" },
  { id: "booking",   label: "Book a Session" },
];

const TRANSITION = "transition-all duration-500 ease-out";

export function VerticalNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observers = NAV_ITEMS.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((o) => o?.disconnect());
  }, []);

  return (
    <>
      {/* ── Desktop: fixed right side, vertically centred ── */}
      <nav
        className="fixed right-5 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-2.5"
        aria-label="Section navigation"
      >
        {NAV_ITEMS.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={isActive ? "true" : undefined}
              className={[
                // Base pill — generous padding for hit area
                "flex items-center gap-2.5 rounded-full px-4 py-2.5",
                // Glass background
                "backdrop-blur-md border",
                // Animate everything in one sweep
                TRANSITION,
                // State-dependent styles
                isActive
                  ? "bg-crimson/10 border-crimson/25 shadow-sm"
                  : "bg-white/10 border-white/20 hover:bg-white/20 hover:border-white/30",
              ].join(" ")}
            >
              {/* Dot indicator */}
              <span
                className={[
                  "flex-shrink-0 rounded-full",
                  TRANSITION,
                  isActive
                    ? "w-1.5 h-1.5 bg-crimson"
                    : "w-1 h-1 bg-neutral-grey/40",
                ].join(" ")}
              />

              {/* Label */}
              <span
                className={[
                  "font-sans text-[10px] uppercase tracking-[0.18em] whitespace-nowrap select-none",
                  TRANSITION,
                  isActive
                    ? "text-crimson"
                    : "text-neutral-grey/60 group-hover:text-neutral-grey/80",
                ].join(" ")}
              >
                {label}
              </span>

              {/* Active accent line — right edge */}
              <span
                className={[
                  "flex-shrink-0 block h-px rounded-full",
                  TRANSITION,
                  isActive
                    ? "w-5 bg-crimson/50"
                    : "w-0 bg-transparent",
                ].join(" ")}
              />
            </a>
          );
        })}
      </nav>

      {/* ── Mobile: pill strip fixed at bottom centre ── */}
      <nav
        className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 md:hidden
                   flex items-center gap-2.5 px-4 py-2.5 rounded-full
                   bg-white/75 backdrop-blur-md border border-white/40 shadow-sm"
        aria-label="Section navigation"
      >
        {NAV_ITEMS.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-label={label}
              className={[
                "flex items-center gap-1.5 rounded-full px-3 py-1.5",
                TRANSITION,
                isActive
                  ? "bg-crimson/12 border border-crimson/20"
                  : "hover:bg-neutral-grey/10",
              ].join(" ")}
            >
              <span
                className={[
                  "block rounded-full flex-shrink-0",
                  TRANSITION,
                  isActive ? "w-1.5 h-1.5 bg-crimson" : "w-1 h-1 bg-neutral-grey/40",
                ].join(" ")}
              />
              <span
                className={[
                  "font-sans text-[9px] uppercase tracking-[0.15em] whitespace-nowrap",
                  TRANSITION,
                  isActive ? "text-crimson" : "text-neutral-grey/50",
                ].join(" ")}
              >
                {label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
