import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

export default function DarkFeatures({ eyebrow, title, text, items, cta }) {
  return (
    <section className="bg-ink py-20 text-white md:py-28">
      <Wrap className="grid items-center gap-12 md:grid-cols-[.9fr_1.1fr] md:gap-20">
        <Reveal v="left">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">{title}</h2>
          <p className="mb-8 text-neutral-400">{text}</p>
          {cta && (
            <Link to={cta.to} className="inline-block rounded bg-brand px-7 py-3.5 font-bold transition-colors hover:bg-brand-dark">
              {cta.label}
            </Link>
          )}
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 120} className="border-l-4 border-brand bg-[#1d1d1d] p-7">
              <b className="mb-3 block text-3xl font-extrabold leading-none text-brand">{it.n}</b>
              <h4 className="mb-1.5 font-bold">{it.title}</h4>
              <span className="text-sm text-neutral-400">{it.text}</span>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}