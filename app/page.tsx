import { VerticalNav } from "@/components/layout/VerticalNav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Locations } from "@/components/sections/Locations";
import { Booking } from "@/components/sections/Booking";

export default function Home() {
  return (
    <>
      <VerticalNav />
      <main>
        <Hero />
        <About />
        <Services />
        <Locations />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
