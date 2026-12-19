import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Reveal from "../ui/Reveal";

export default function CtaBand() {
  return (
    <section className="bg-sand py-10 md:py-14">
      <Wrap>
        <Reveal className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-2xl bg-brand p-7 text-white md:flex-row md:items-center md:p-10">
          <div className="relative z-10">
            <h2 className="mb-2 max-w-xl text-2xl font-extrabold leading-tight md:text-3xl">
              Have a requirement in mind?
            </h2>
            <p className="max-w-xl text-white/85">
              Tell us a little about it and we’ll take it from there.
            </p>
          </div>
          <Link to="/contact" className="relative z-10 shrink-0 rounded-lg bg-ink px-6 py-3.5 text-center font-bold transition-colors hover:bg-black">
            Contact our team
          </Link>
          <div
            className="pointer-events-none absolute -right-12 -top-16 hidden h-64 w-64 bg-brand-dark md:block"
            style={{ clipPath: "polygon(30% 0,100% 0,100% 100%,0 100%,0 40%)" }}
            aria-hidden="true"
          />
        </Reveal>
      </Wrap>
    </section>
  );
}