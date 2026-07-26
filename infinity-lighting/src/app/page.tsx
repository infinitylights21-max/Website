import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";

import HeroSection from "@/app/components/sections/HeroSection";
import GallerySection from "@/app/components/sections/ReviewsSection";
import WhyChooseSection from "@/app/components/sections/WhyChooseSection";
import ServicesSection from "@/app/components/sections/ServicesSection";
// import EstimateSection from "@/app/components/sections/EstimateSection";
import InquiryForm from "@/app/components/sections/InquiryForm";
import ReviewsSection from "@/app/components/sections/ReviewsSection";
// import FAQSection from "@/components/sections/FAQSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <HeroSection />
      
      {/* <WhyChooseSection /> */}
      <ServicesSection />
      {/* <EstimateSection /> */}
      <ReviewsSection/>
      <InquiryForm />
      {/* <FAQSection /> */}
      <Footer />
    </main>
  );
}