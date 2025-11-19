import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WorkShowcase from "@/components/sections/WorkShowcase";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background font-sans selection:bg-primary selection:text-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WorkShowcase />
      <Contact />
      <Footer />
    </main>
  );
}
