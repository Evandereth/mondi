import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { expertise } from "../../data/site";

export default function Expertise() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <Wrap>
        <SectionHeading
          eyebrow="What We Do"
          title="Three areas of expertise"
          aside="Integrated capabilities across energy, infrastructure and supply."
        />
        <div className="grid gap-7 md:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.n} delay={i * 140} className="border-t-4 border-brand bg-white p-8">
              <div className="mb-3 text-[15px] font-extrabold tracking-[2px] text-brand">{e.n}</div>
              <h3 className="mb-2.5 text-xl font-bold">{e.title}</h3>
              <p className="text-neutral-600">{e.text}</p>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}