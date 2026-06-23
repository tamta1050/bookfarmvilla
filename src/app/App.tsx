import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { FeaturesBar } from "./components/FeaturesBar";
import { CategorySection } from "./components/CategorySection";
import { FarmhousesSection, VillasSection, WeddingLawnsSection } from "./components/PropertySection";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { PartnerSection } from "./components/PartnerSection";
import { Testimonials } from "./components/Testimonials";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    /* MARKER-MAKE-KIT-INVOKED */
    <div className="min-h-screen bg-[#F8FAFC]" style={{ fontFamily: "'Poppins', sans-serif" }}>
      <Header />
      <main>
        <HeroSection />
        <FeaturesBar />
        <CategorySection />
        <FarmhousesSection />
        <VillasSection />
        <WeddingLawnsSection />
        <WhyChooseUs />
        <PartnerSection />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
