import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import ImageBox from "../ui/ImageBox";
import SectionHeading from "../ui/SectionHeading";
import { services, images } from "../../data/site";

export default function Services() {
  return (
    <section id="services" className="bg-sand py-20 md:py-28">
      <Wrap>
        <SectionHeading
          eyebrow="What We Do"
          title="Our core services"
          aside="Integrated capabilities across energy, infrastructure and supply — delivered with integrity."
        />

        <div className="grid gap-7 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 140}>
              <article className="h-full bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <ImageBox src={images.services[i]} alt={s.title} className="h-48">
                  <div className="cut absolute bottom-0 left-7 grid h-14 w-14 place-items-center bg-brand text-xl font-extrabold text-white">
                    {s.n}
                  </div>
                </ImageBox>
                <div className="p-7 pt-9">
                  <h3 className="mb-3 text-xl font-bold">{s.title}</h3>
                  <p className="mb-5 text-neutral-600">{s.text}</p>
                  <Link to="/contact" className="text-sm font-bold tracking-wide text-brand">
                    Learn more
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}