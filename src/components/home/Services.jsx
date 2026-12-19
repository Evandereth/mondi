import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import ServiceIcon from "../ui/ServiceIcon";
import { services } from "../../data/site";

export default function Services() {
  return (
    <section id="services" className="bg-sand py-20 md:py-28">
      <Wrap>
        <SectionHeading
          eyebrow="What We Do"
          title="Our Core Services"
          aside="Practical expertise and dependable delivery for organizations across Nigeria."
        />

        <div className="grid items-stretch gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service, index) => (
            <Reveal key={service.n} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg md:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <span className="text-sm font-bold tracking-[0.16em] text-neutral-400">
                    {service.n}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-bold tracking-tight text-ink">
                  {service.title}
                </h3>
                <p className="flex-1 leading-relaxed text-neutral-600">{service.text}</p>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 self-start font-bold text-brand transition-colors hover:text-brand-dark"
                >
                  Discuss this service
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M3.5 10h13M11 4.5l5.5 5.5-5.5 5.5" />
                  </svg>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}