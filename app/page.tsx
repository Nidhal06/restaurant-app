import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import MenuSection from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Reservation from "@/components/sections/Reservation";
import Location from "@/components/sections/Location";
import Contact from "@/components/sections/Contact";
import { Toaster } from "@/components/ui/Toast";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <Toaster />
      <main>
        <Hero />
        <About />
        <MenuSection />
        <Gallery />
        <Reservation />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
