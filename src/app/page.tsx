import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Activities from "@/components/sections/Activities";
import Reviews from "@/components/sections/Reviews";
import Gallery from "@/components/sections/Gallery";
import Events from "@/components/sections/Events";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import FloatingEnrollButton from "@/components/sections/FloatingEnrollButton";

import AdmissionOpen from "@/components/sections/AdmissionOpen";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden selection:bg-school-yellow selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <AdmissionOpen />
        <Activities />
        <Reviews />
        <Gallery />
        <Events />
        <Contact />
      </main>
      <Footer />
      <FloatingEnrollButton />
    </div>
  );
}
