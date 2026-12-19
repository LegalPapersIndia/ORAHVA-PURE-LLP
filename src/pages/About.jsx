import PageHeader from "../components/common/PageHeader";
import AboutStory from "../components/about/AboutStory";
import MissionVision from "../components/about/MissionVision";
import Process from "../components/about/Process";
import CTABanner from "../components/home/CTABanner";

export default function About() {
  return (
    <>
      <PageHeader
        image="/images/header-about.png"
        eyebrow="Our Story"
        title="About Us"
      />
      <AboutStory />
      <MissionVision />
      <Process />
      <CTABanner />
    </>
  );
}
