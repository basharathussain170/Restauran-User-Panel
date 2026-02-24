import Hero from "../components/Hero";
import FeaturesSection from "../components/FeaturesSection";
// import AboutSection from "../components/AboutSection";
import OrderOnlineSection from "../components/OrderOnlineSection";
import Reservation from "../components/Reservation";
import FeaturedDishesh from "../components/FeaturedDishesh";
import LatestNews from "../components/LatestNews";
import Review from "../components/Review";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturesSection />
      <OrderOnlineSection />
      <Reservation />
      <FeaturedDishesh />
      <LatestNews />
      <Review/>
      {/* <AboutSection /> */}
    </>
  );
}
