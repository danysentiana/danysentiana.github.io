import Hero from "@/components/home-page/Hero";
import Work from "@/components/home-page/Work";
import Experience from "@/components/home-page/Experience";
import Stack from "@/components/home-page/Stack";
import Contact from "@/components/home-page/Contact";
import { usePageTitle } from "@/hooks/usePageTitle";

const Home = () => {
  usePageTitle();

  return (
    <>
        <Hero />
        <Work />
        <Experience />
        <Stack />
        <Contact />
    </>
  );
};

export default Home;
