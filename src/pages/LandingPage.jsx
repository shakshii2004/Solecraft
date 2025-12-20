import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import WatchWantWear from "../components/WatchWantWear";
import CyberWeek from "../components/CyberWeek";
import ShoeCompare from "../components/ShoeCompare";
import TrendingNow from "../components/TrendingNow";
import Subscribe from "../components/Subscribe";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <WatchWantWear />
      <CyberWeek />
      <ShoeCompare />
      <TrendingNow />
      <Subscribe />
      <Footer />
    </>
  );
};

export default LandingPage;
