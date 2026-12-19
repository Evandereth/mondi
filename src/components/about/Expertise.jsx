import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { expertise } from "../../data/site";

export default function Expertise() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <Wrap>
        <SectionHeading
          eyebrow="Our Capabilities"
          title="Three areas of expertise"
          aside="Focused services across energy, infrastructure, and supply."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {expertise.map((e, i) => (
            <Reveal key={e.n} delay={i * 140} className="group rounded-xl border border-neutral-200 bg-white p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8">
              <div className="mb-7 flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand/10 text-brand">
                  <span className="text-sm font-extrabold">{e.n}</span>
                </span>
                <span className="h-px w-12 bg-brand/50" aria-hidden="true" />
              </div>
              <h3 className="mb-3 text-xl font-bold">{e.title}</h3>
              <p className="leading-relaxed text-neutral-600">{e.text}</p>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}