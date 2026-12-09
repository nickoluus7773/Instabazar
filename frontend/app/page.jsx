
import HeroSection from "./components/home/HeroSection";
import CategoriesSection from "./components/home/CategoriesSection";
import FeaturedProducts from "./components/home/FeaturedProducts";
import BroadcastPreview from "./components/home/BroadcastPreview";
import TopVendors from "./components/home/TopVendors";
import CTASection from "./components/home/CTASection";
import Footer from "./components/home/Footer";
import Navbar from "./components/layout/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f7fb]">
      <Navbar />

      <HeroSection />

      
      <BroadcastPreview />
      <FeaturedProducts />


      <TopVendors />

      <CTASection />

      <Footer />
    </main>
  );
}
