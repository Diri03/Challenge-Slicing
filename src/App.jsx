import "./App.css";
import FAQSection from "./components/faq/FAQSection";
import FeaturesSection from "./components/features/FeaturesSection";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/navBar";
import PricingSection from "./components/pricing/PricingSection";
import Stats from "./components/Stats";
import TestimonialsSection from "./components/testimonials/TestimonialsSection";

function App() {
  return (
    <div id="tugas">
      <Navbar />
      <Hero />
      <Stats />
      <FeaturesSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </div>
  );
}

export default App;
