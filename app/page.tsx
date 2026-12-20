import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import TechMarquee from "@/components/site/TechMarquee";
import Services from "@/components/site/Services";
import WhyUs from "@/components/site/WhyUs";
import Portfolio from "@/components/site/Portfolio";
import Process from "@/components/site/Process";
import Planner from "@/components/site/Planner";
import FAQ from "@/components/site/FAQ";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import CursorGlow from "@/components/site/CursorGlow";
import WhatsAppButton from "@/components/site/WhatsAppButton";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TechMarquee />
        <Services />
        <WhyUs />
        <Portfolio />
        <Process />
        <Planner />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
