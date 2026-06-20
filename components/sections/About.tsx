import Image from "next/image";

export function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-[1140px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-[45fr_55fr] gap-16 items-start">

          {/* Photo */}
          <div className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden">
            <Image
              src="/images/Svenja_About.jpeg"
              alt="Svenja Petry"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 45vw"
            />
          </div>

          {/* Text */}
          <div className="pt-2">
            <p className="font-sans text-xs uppercase tracking-[0.15em] text-sage">
              About Svenja
            </p>
            <div className="w-10 h-px bg-crimson-light mt-3 mb-6" />
            <h2 className="font-display text-4xl md:text-[42px] font-light leading-tight text-text-dark mb-8">
              A Practice Rooted in Reverence
            </h2>
            <div className="space-y-5 font-sans text-base text-neutral-grey leading-[1.75]">
              <p>
                With over 20 years of experience as a Holistic Healthcare Practitioner, I have been honoured
                to support women on their journey through the sacred cycles of life. From the first signs of
                menstruation to the initiations of fertility, pregnancy, birth, postpartum, and the powerful
                transitions of perimenopause and menopause, each phase is a rite of passage — a threshold
                into deeper wisdom, deserving of reverence and intentional care.
              </p>
              <p>
                Womanhood unfolds in seasons, carrying its own rhythm, teachings, and medicine. With a deeply
                personalised approach, I draw from a range of holistic therapies and my practice is here to
                support and offer care that meets you where you are. Whether you are beginning to understand
                your cycle, preparing to welcome new life, integrating the transformation of birth, or
                navigating the profound threshold of midlife, you are held with presence, empathy, and deep
                listening.
              </p>
              <p>
                Pregnancy and birth hold a special place within my work. Having moved through the profound
                experiences of pregnancy loss, birth and stillbirth myself, I carry a deep reverence for the
                unseen and often unspoken layers of this journey. I also welcome and support partners as they
                navigate their own emotions alongside the women they love — fostering connection,
                understanding, and resilience through times of change.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
