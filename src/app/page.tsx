import HeroSlider from "@components/sections/HeroSlider/HeroSlider";
import Services from "@components/sections/Services/Services";
import Testimonies from "@components/sections/Testimonies/Testimonies";
import UpcomingPrograms from "@components/sections/UpcomingPrograms/UpcomingPrograms";
import YouTubeServices from "@components/sections/YouTubeServices/YouTubeServices";

export default function Home() {
  return (
    <div>
      <section id="home" className="scroll-mt-16">
        <HeroSlider />
      </section>
      
      <section id="programs" className="scroll-mt-16">
        <UpcomingPrograms />
      </section>
      
      <section id="services" className="scroll-mt-16">
        <Services />
      </section>
      
      <section id="testimonies" className="scroll-mt-16">
        <Testimonies />
      </section>
      
      <section id="media" className="scroll-mt-16">
        <YouTubeServices />
      </section>
    </div>
  );
}