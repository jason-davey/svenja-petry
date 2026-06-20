"use client";

type City = "Sydney" | "Mullumbimby";

interface LocationProps {
  city: City;
  badge: string;
  name: string;
  address: string;
  externalUrl?: string;
  externalLabel?: string;
}

const locations: LocationProps[] = [
  {
    city: "Sydney",
    badge: "Sydney",
    name: "Beattie Street Health",
    address: "Balmain, Sydney NSW",
    externalUrl: "https://beattiestreet.health/",
    externalLabel: "View clinic ↗",
  },
  {
    city: "Mullumbimby",
    badge: "Mullumbimby",
    name: "Mullumbimby NSW",
    address: "Northern Rivers",
  },
];

function LocationTile({ badge, name, address, externalUrl, externalLabel, city }: LocationProps) {
  function handleBook(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const loc = city.toLowerCase() as "sydney" | "mullumbimby";
    // Fire custom event so Booking component switches its tab immediately
    document.dispatchEvent(
      new CustomEvent("selectBookingLocation", { detail: loc })
    );
    // Smooth-scroll to booking section
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="border border-gray-100 rounded-2xl p-8 hover:border-crimson-light transition-colors duration-300 flex flex-col gap-4 bg-white">
      <span className="inline-block self-start bg-sage/10 text-sage rounded-full px-3 py-1 text-xs font-sans font-medium">
        {badge}
      </span>
      <div>
        <h3 className="font-sans font-medium text-lg text-text-dark">{name}</h3>
        <p className="font-sans text-sm text-neutral-grey mt-1">{address}</p>
      </div>
      {externalUrl && (
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-sans text-crimson hover:underline self-start"
        >
          {externalLabel}
        </a>
      )}
      <button
        onClick={handleBook}
        className="mt-auto inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-sans font-medium bg-crimson text-white hover:bg-crimson-light transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson focus-visible:ring-offset-2"
      >
        Book in {badge}
      </button>
    </div>
  );
}

export function Locations() {
  return (
    <section id="locations" className="bg-white py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-sage">
            Where You&apos;ll Find Me
          </p>
          <div className="w-10 h-px bg-crimson-light mx-auto mt-3 mb-4" />
          <h2 className="font-display text-4xl md:text-[42px] font-light text-text-dark">
            Locations
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {locations.map((loc) => (
            <LocationTile key={loc.city} {...loc} />
          ))}
        </div>
      </div>
    </section>
  );
}
