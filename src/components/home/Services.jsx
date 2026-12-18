import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { services } from "../../data/site";

const serviceIcons = {
  energy: (
    <>
      <path d="M12 3s-6.5 7-6.5 12.5a6.5 6.5 0 1 0 13 0C18.5 10 12 3 12 3Z" />
      <path d="M9.5 16a2.5 2.5 0 0 0 2.5 2.5" />
    </>
  ),
  construction: (
    <>
      <path d="M4 21h16M6 21V8l6-4 6 4v13M9 21v-6h6v6" />
      <path d="M9 10h.01M12 10h.01M15 10h.01" />
    </>
  ),
  supply: (
    <>
      <path d="m3 7 9-4 9 4v10l-9 4-9-4V7Z" />
      <path d="m3.5 7.2 8.5 4.3 8.5-4.3M12 11.5V21" />
    </>
  ),
};

export default function Services() {
  return (
    <section id="services" className="bg-sand py-20 md:py-28">
      <Wrap>
        <SectionHeading
          eyebrow="What We Do"
          title="Capabilities built to deliver"
          aside="Practical expertise and dependable delivery for organizations across Nigeria."
        />

        <div className="grid items-stretch gap-5 md:grid-cols-3 md:gap-6">
          {services.map((service, index) => (
            <Reveal key={service.n} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg md:p-8">
                <div className="mb-8 flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-6 w-6"
                      aria-hidden="true"
                    >
                      {serviceIcons[service.icon]}
                    </svg>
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