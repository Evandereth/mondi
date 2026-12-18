import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand py-16 text-white">
      <div
        className="absolute -bottom-16 -right-16 -top-16 hidden w-96 bg-brand-dark md:block"
        style={{ clipPath: "polygon(30% 0,100% 0,100% 100%,0 100%,0 40%)" }}
      />
      <Wrap className="relative">
        <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h2 className="max-w-xl text-3xl font-extrabold leading-tight md:text-4xl">
            Have a project or supply requirement? Let's talk.
          </h2>
          <Link to="/contact" className="rounded bg-ink px-7 py-3.5 font-bold transition-colors hover:bg-black">
            Contact Us
          </Link>
        </Reveal>
      </Wrap>
    </section>
  );
}