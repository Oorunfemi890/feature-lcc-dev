import HeroSlider from "@components/sections/HeroSlider/HeroSlider";
import Services from "@components/sections/Services/Services";
import Testimonies from "@components/sections/Testimonies/Testimonies";
import UpcomingPrograms from "@components/sections/UpcomingPrograms/UpcomingPrograms";
import YouTubeServices from "@components/sections/YouTubeServices/YouTubeServices";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <UpcomingPrograms />
      <Services />
      <Testimonies />
      <YouTubeServices />
    </div>
  );
}