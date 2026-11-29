import Cases from "@/components/Cases";
import AboutGroup from "@/components/AboutGroup";
import ContactSection from "@/components/ContactSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Navbar from "@/components/Navbar";
import Products from "@/components/Products";
import UseCases from "@/components/UseCases";
import VideoSection from "@/components/VideoSection";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Cases />
      <VideoSection />
      <AboutGroup />
      <Products />
      <HowItWorks />
      <UseCases />
      <FAQ />
      <ContactSection />
      <Footer />
    </div>
  );
}
