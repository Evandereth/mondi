import DarkFeatures from "../sections/DarkFeatures";
import { whyMondi } from "../../data/site";

export default function WhyMondi() {
  return (
    <DarkFeatures
      eyebrow="Why Mondi Nigeria"
      title="Experience you can build on."
      text="From fuel supply to full-scale construction, we combine decades of know-how with the capacity to deliver anywhere in the country."
      items={whyMondi}
      cta={{ to: "/contact", label: "Work With Us" }}
    />
  );
}