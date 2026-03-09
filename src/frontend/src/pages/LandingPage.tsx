import { useRef } from "react";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import Navbar from "../components/Navbar";
import ServicesSection from "../components/ServicesSection";
import TeamSection from "../components/TeamSection";

export default function LandingPage() {
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="dark min-h-screen bg-background text-foreground">
      <Navbar onContactClick={scrollToContact} />
      <main>
        <HeroSection onContactClick={scrollToContact} />
        <ServicesSection />
        <TeamSection />
        <div ref={contactRef}>
          <ContactSection />
        </div>
      </main>
      <Footer onContactClick={scrollToContact} />
    </div>
  );
}
