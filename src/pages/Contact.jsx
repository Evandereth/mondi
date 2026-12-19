import { Link } from "react-router-dom";
import Wrap from "../components/ui/Wrap";
import Reveal from "../components/ui/Reveal";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import MapBlock from "../components/contact/MapBlock";
import { contactDetails } from "../data/site";

export default function Contact() {
  const whatsappUrl = `https://wa.me/${contactDetails.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    "Hello Mondi Nigeria Enterprises, I would like to discuss a project or supply requirement."
  )}`;

  return (
    <>
      <section className="relative overflow-hidden bg-sand py-16 md:py-24">
        <div className="absolute right-0 top-0 h-full w-[28%] bg-brand/5" aria-hidden="true" />
        <Wrap className="relative grid items-end gap-8 md:grid-cols-[1.2fr_.8fr]">
          <Reveal v="left">
            <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.2em] text-brand">Contact Mondi</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight text-ink md:text-6xl">
              Let’s discuss what you’re building.
            </h1>
          </Reveal>
          <Reveal v="right">
            <p className="max-w-lg text-lg leading-relaxed text-neutral-600">
              Tell us about your project or supply requirement. Our team is ready to understand
              what you need and help you take the next step.
            </p>
            <Link to="/services" className="mt-4 inline-flex items-center gap-2 font-bold text-brand hover:text-brand-dark">
              View our services <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </Wrap>
      </section>

      <section className="bg-[#f8f7f5] py-14 md:py-20">
        <Wrap className="grid items-start gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <div className="space-y-5 lg:sticky lg:top-28">
            <ContactInfo />
            <Reveal className="rounded-2xl bg-ink p-7 text-white md:p-8">
              <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-brand">Across Nigeria</p>
              <h2 className="mb-3 text-2xl font-extrabold">One conversation starts the work.</h2>
              <p className="leading-relaxed text-neutral-300">
                Share your requirements with us, and we’ll direct your enquiry to the right area of our business.
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-5 py-3 font-bold text-ink transition-colors hover:bg-[#20bd5a]"
              >
                Contact us on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </Reveal>
          </div>
          <ContactForm />
        </Wrap>
        <Wrap>
          <MapBlock />
        </Wrap>
      </section>
    </>
  );
}
