"use client";

interface Service {
  title: string;
  description: string;
}

const services: Service[] = [
  {
    title: "Massage",
    description:
      "Therapeutic bodywork tailored to your body's needs and the rhythms of your cycle. A space to slow down, feel held, and return to yourself.",
  },
  {
    title: "Massage + Acupuncture",
    description:
      "A combined session weaving intuitive touch with meridian work for deeper integration — balancing the body's energy pathways alongside physical release.",
  },
  {
    title: "Counselling & Doula Support",
    description:
      "Birth preparation, pregnancy support, postnatal integration, and holding space through loss. Presence, empathy, and deep listening at every threshold.",
  },
];

function ServiceCard({ title, description }: Service) {
  function handleBook(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    // Store selected service so Mullumbimby email can pre-populate subject
    sessionStorage.setItem("pendingService", title);
    const target = document.getElementById("booking");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.hash = "booking";
    }
  }

  return (
    <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
      <div className="w-10 h-0.5 bg-crimson-light mb-6" />
      <h3 className="font-display text-2xl text-text-dark">{title}</h3>
      <p className="font-sans text-sm text-neutral-grey leading-relaxed mt-3 flex-1">
        {description}
      </p>
      <a
        href="#booking"
        onClick={handleBook}
        className="mt-6 inline-flex items-center gap-1 text-sm font-sans text-crimson hover:text-crimson-light transition-colors"
      >
        Book this service →
      </a>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="bg-bg py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="text-center mb-12">
          <p className="font-sans text-xs uppercase tracking-[0.15em] text-sage">
            What I Offer
          </p>
          <div className="w-10 h-px bg-crimson-light mx-auto mt-3 mb-4" />
          <h2 className="font-display text-4xl md:text-[42px] font-light text-text-dark">
            Services
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}
