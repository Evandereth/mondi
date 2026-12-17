import Wrap from "./Wrap";
import Reveal from "./Reveal";

export default function PageHero({ crumb, title, sub }) {
  return (
    <header className="relative overflow-hidden bg-ink py-20 text-white md:py-24">
      <div
        className="absolute -top-1/4 right-[-6%] hidden h-[150%] w-1/2 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] md:block"
        style={{ clipPath: "polygon(26% 0,100% 0,100% 100%,0 100%,0 40%)" }}
      />
      <div className="absolute bottom-0 right-0 h-2.5 w-[30%] bg-brand" />
      <Wrap className="relative">
        <Reveal>
          <div className="text-[13px] uppercase tracking-widest text-neutral-400">
            Home / <b className="text-brand">{crumb}</b>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="my-3.5 text-4xl font-extrabold tracking-tight md:text-6xl">{title}</h1>
        </Reveal>
        <Reveal delay={240}>
          <p className="max-w-xl text-lg text-neutral-300">{sub}</p>
        </Reveal>
      </Wrap>
    </header>
  );
}