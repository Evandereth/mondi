import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";

export default function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-ink via-ink to-[#24211f] text-white">
      <div className="absolute inset-y-0 left-0 w-1 bg-brand" aria-hidden="true" />
      <Wrap className="relative pb-32 pt-20 md:pb-36 md:pt-28">
        <Reveal>
          <div className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-300">
            <span className="h-px w-8 bg-brand" aria-hidden="true" />
            Mondi Nigeria Enterprises · Established 1992
          </div>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mb-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-7xl">
            Building Nigeria.
            <span className="block text-brand">Driving Industrial Growth.</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mb-9 max-w-2xl text-lg leading-relaxed text-neutral-300 md:text-xl">
            Over three decades of trusted service in construction, we have supported public and private sector organizations with dependable
            project delivery and supply services across Nigeria.
          </p>
        </Reveal>
        <Reveal delay={300}>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link to="/#services" className="rounded bg-brand px-7 py-3.5 text-center font-bold transition-colors hover:bg-brand-dark">
              Explore Our Services
            </Link>
            <Link to="/contact" className="rounded border-2 border-white px-7 py-3 text-center font-bold transition-colors hover:bg-white hover:text-ink">
              Contact Us
            </Link>
          </div>
        </Reveal>
      </Wrap>
    </header>
  );
}