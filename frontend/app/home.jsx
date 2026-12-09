import HeroSection from "@/components/home/HeroSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import TopVendors from "@/components/home/TopVendors";
import CTASection from "@/components/home/CTASection";
import Footer from "@/components/home/Footer";
import BroadcastPreview from "@/components/home/BroadcastPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedProducts />
      <BroadcastPreview />
      <TopVendors />
      <CTASection />
      <Footer />
    </>
  );
}
