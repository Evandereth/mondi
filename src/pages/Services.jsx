import { Link } from "react-router-dom";
import Wrap from "../components/ui/Wrap";
import Reveal from "../components/ui/Reveal";
import ServiceIcon from "../components/ui/ServiceIcon";
import Clients from "../components/sections/Clients";
import WorkGallery from "../components/sections/WorkGallery";
import { services } from "../data/site";

const steps = [
  { number: "01", title: "Understand the requirement", text: "We begin by understanding your project, supply needs, and expected outcomes." },
  { number: "02", title: "Align the right capability", text: "Your enquiry is matched to the relevant Mondi service area and expertise." },
  { number: "03", title: "Move forward together", text: "We discuss the scope and next steps for a dependable delivery plan." },
];

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute -right-32 -top-48 h-[34rem] w-[34rem] rounded-full border-[70px] border-white/[0.03]" aria-hidden="true" />
        <Wrap className="relative py-20 md:py-28">
          <Reveal>
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand">Our Services</p>
            <h1 className="mb-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              Our Business. Our Expertise.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-neutral-300">
              We understand that every client, project, and business requirement is different. That's why our approach is centred on understanding expectations, identifying the right solutions, and maintaining a commitment to quality throughout the process.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {services.map((service) => (
              <a
                key={service.n}
                href={`#service-${service.n}`}
                className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-brand/60 hover:bg-white/[0.08]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand text-white">
                  <ServiceIcon type={service.icon} className="h-5 w-5" />
                </span>
                <span className="font-bold">{service.title}</span>
                <span className="ml-auto text-brand transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </a>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="bg-white py-20 md:py-28">
        <Wrap>
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-brand">How we can help</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">
              Three capabilities. One dependable partner.
            </h2>
          </div>
          <div className="space-y-5">
            {services.map((service) => (
              <Reveal
                key={service.n}
                id={`service-${service.n}`}
                className="scroll-mt-28 grid overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm md:grid-cols-[.85fr_1.15fr]"
              >
                <div className="group relative aspect-[16/10] overflow-hidden bg-ink md:aspect-auto md:min-h-[320px]">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" aria-hidden="true" />
                  <div className="absolute bottom-5 left-5 flex items-center gap-3 text-white md:bottom-7 md:left-7">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand text-white">
                      <ServiceIcon type={service.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="text-xl font-extrabold leading-tight md:text-2xl">{service.title}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-10">
                  <p className="mb-5 leading-relaxed text-neutral-600">{service.text}</p>
                  <ul className="mb-6 grid gap-2 sm:grid-cols-2">
                    {service.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2 text-sm font-semibold text-neutral-700">
                        <span className="mt-1 text-brand" aria-hidden="true">✓</span>{detail}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className="inline-flex items-center gap-2 font-bold text-brand transition-colors hover:text-brand-dark">
                    Discuss this service <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <WorkGallery />

      <section className="bg-sand py-20 md:py-24">
        <Wrap>
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-brand">A clear way forward</p>
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Start with a conversation.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 100} className="rounded-xl border border-neutral-200 bg-white p-6 md:p-8">
                <span className="mb-6 block text-sm font-extrabold tracking-[0.16em] text-brand">{step.number}</span>
                <h3 className="mb-3 text-xl font-bold">{step.title}</h3>
                <p className="leading-relaxed text-neutral-600">{step.text}</p>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>

      <Clients />
    </>
  );
}
