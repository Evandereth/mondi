import Hero from "../components/home/Hero";
import Stats from "../components/home/Stats";
import AboutTeaser from "../components/home/AboutTeaser";
import Services from "../components/home/Services";
import Clients from "../components/sections/Clients";
import WhyMondi from "../components/home/WhyMondi";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutTeaser />
      <Services />
      <Clients />
      <WhyMondi />
    </>
  );
}