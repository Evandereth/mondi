import PageHero from "../components/ui/PageHero";
import Story from "../components/about/Story";
import Expertise from "../components/about/Expertise";
import DarkFeatures from "../components/sections/DarkFeatures";
import Clients from "../components/sections/Clients";
import { commitments } from "../data/site";

export default function About() {
  return (
    <>
      <PageHero
        crumb="About Us"
        title="About Mondi Nigeria"
        sub="A trusted indigenous company delivering excellence across Oil & Gas and Construction."
      />
      <Story />
      <Expertise />
      <DarkFeatures
        eyebrow="Our Commitment"
        title="Quality, integrity and timely execution."
        text="Strong operational capacity and a nationwide delivery network let us serve major corporates and government agencies wherever the work is."
        items={commitments}
      />
      <Clients />
    </>
  );
}