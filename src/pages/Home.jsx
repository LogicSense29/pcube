import HomeHeader from "../components/home/HomeHeader";
import HomeHero from "../components/home/HomeHero";
import ProjectsGrid from "../components/home/ProjectsGrid";
import ServicesGrid from "../components/home/ServicesGrid";
import BookCall from "../components/home/BookCall";
import Testimonials from "../components/home/Testimonials";
import Team from "../components/home/Team";
import HomeFooter from "../components/home/HomeFooter";

// The home page ships its own header/footer (see layout/Layout.jsx).
function Home() {
  return (
    <>
      <HomeHeader />
      <HomeHero />
      <ProjectsGrid />
      <ServicesGrid />
      <BookCall />
      <Testimonials />
      <Team />
      <HomeFooter />
    </>
  );
}

export default Home;
