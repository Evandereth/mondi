import { Link } from "react-router-dom";
import Story from "../components/about/Story";
import Expertise from "../components/about/Expertise";
import Purpose from "../components/about/Purpose";
import Clients from "../components/sections/Clients";
import Wrap from "../components/ui/Wrap";
import Reveal from "../components/ui/Reveal";
import Eyebrow from "../components/ui/Eyebrow";
import { commitments } from "../data/site";

const highlights = [
  { value: "1992", label: "Established in Nigeria" },
  { value: "30+", label: "Years of experience" },
  { value: "3", label: "Core service areas" },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute -right-36 -top-52 h-[32rem] w-[32rem] rounded-full border-[70px] border-white/[0.03]" aria-hidden="true" />
        <div className="absolute bottom-0 right-0 h-1.5 w-1/3 bg-brand" aria-hidden="true" />
        <Wrap className="relative grid items-center gap-12 py-20 md:grid-cols-[1.1fr_.9fr] md:gap-16 md:py-28">
          <Reveal v="left">
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[0.2em] text-brand">About Mondi Nigeria</p>
            <h1 className="mb-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              Built on trust. <span className="text-brand">Focused on delivery.</span>
            </h1>
            <p className="mb-8 max-w-xl text-lg leading-relaxed text-neutral-300">
              An indigenous Nigerian company bringing decades of experience to oil and gas,
              construction, and procurement.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/services" className="rounded-lg bg-brand px-6 py-3.5 font-bold text-white transition-colors hover:bg-brand-dark">
                Explore our services
              </Link>
              <Link to="/contact" className="rounded-lg border border-white/30 px-6 py-3.5 font-bold text-white transition-colors hover:bg-white hover:text-ink">
                Talk to our team
              </Link>
            </div>
          </Reveal>
          <Reveal v="right" className="relative">
            <div className="absolute -inset-3 rotate-3 rounded-2xl bg-brand/20" aria-hidden="true" />
            <img
              src="/mondi-about-graphic.png"
              alt="Mondi Nigeria Enterprises"
              className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-2xl"
            />
            <div className="absolute -bottom-5 left-5 rounded-xl border border-white/10 bg-white p-4 text-ink shadow-xl md:left-8 md:p-5">
              <span className="block text-2xl font-extrabold">Since 1992</span>
              <span className="text-sm font-semibold text-neutral-500">Proudly Nigerian</span>
            </div>
          </Reveal>
        </Wrap>
      </section>

      <section className="border-b border-neutral-200 bg-white py-8 md:py-10">
        <Wrap className="grid gap-6 sm:grid-cols-3">
          {highlights.map((item, index) => (
            <Reveal key={item.label} delay={index * 100} className="flex items-center gap-4 border-neutral-200 sm:border-r sm:last:border-0 sm:pl-6 sm:first:pl-0">
              <span className="text-3xl font-extrabold tracking-tight text-brand md:text-4xl">{item.value}</span>
              <span className="max-w-28 text-sm font-semibold leading-snug text-neutral-600">{item.label}</span>
            </Reveal>
          ))}
        </Wrap>
      </section>

      <Story />
      <Expertise />
      <Purpose />
      <section className="bg-white py-20 md:py-28">
        <Wrap className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <Reveal v="left">
            <Eyebrow>How We Work</Eyebrow>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
              The principles behind every engagement.
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {commitments.map((item, index) => (
              <Reveal key={item.title} delay={index * 80} className="rounded-xl border border-neutral-200 bg-sand/60 p-6">
                <span className="mb-5 block text-xs font-extrabold tracking-[0.16em] text-brand">{item.n}</span>
                <h3 className="mb-2 text-lg font-bold">{item.title}</h3>
                <p className="text-sm leading-relaxed text-neutral-600">{item.text}</p>
              </Reveal>
            ))}
          </div>
        </Wrap>
      </section>
      <Clients />
    </>
  );
}
