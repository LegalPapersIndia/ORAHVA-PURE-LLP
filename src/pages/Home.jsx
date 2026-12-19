import Hero from "../components/home/Hero";
import BrandStory from "../components/home/BrandStory";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowToOrder from "../components/home/HowToOrder";
import FAQ from "../components/home/FAQ";
import CTABanner from "../components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <BrandStory />
      <FeaturedProducts />
      <WhyChooseUs />
      <HowToOrder />
      <FAQ />
      <CTABanner />
    </>
  );
}