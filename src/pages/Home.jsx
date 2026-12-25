import Hero from "../components/home/Hero";
import BrandStory from "../components/home/BrandStory";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowToOrder from "../components/home/HowToOrder";
import FAQ from "../components/home/FAQ";
import CTABanner from "../components/home/CTABanner";
import TrustStrip from "../components/home/TrustStrip";
import MeetIngredients from "../components/home/MeetIngredients";
import NoteFromUs from "../components/home/NoteFromUs";

export default function Home() {
  return (
    <>
      <Hero />
       <TrustStrip />
      <BrandStory />
      <FeaturedProducts />
       <MeetIngredients />
      <WhyChooseUs />
       <NoteFromUs />
      <HowToOrder />
      <FAQ />
      <CTABanner />
    </>
  );
}