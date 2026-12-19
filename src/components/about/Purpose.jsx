import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

const statements = [
  {
    title: "Our Vision",
    text: "To become a leading and trusted Nigerian enterprise, recognized for delivering impactful solutions and contributing to sustainable industrial and infrastructural development.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <path d="M2.5 12s3.4-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.4 6.5-9.5 6.5-9.5-6.5-9.5-6.5Z" />
        <circle cx="12" cy="12" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Our Mission",
    text: "To provide reliable, quality-driven services and supplies through professional expertise, strong partnerships, and a commitment to meeting the evolving needs of our clients.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
      </svg>
    ),
  },
];

export default function Purpose() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border-[56px] border-white/[0.03]" aria-hidden="true" />
      <Wrap className="relative">
        <Reveal className="mb-12 max-w-2xl">
          <Eyebrow>Our Vision &amp; Mission</Eyebrow>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            A clear vision. A practical mission.
          </h2>
          <p className="text-lg leading-relaxed text-neutral-300">
            Our purpose guides how we serve clients and contribute to Nigeria’s growth.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {statements.map((statement, index) => (
            <Reveal
              key={statement.title}
              delay={index * 120}
              className="group rounded-xl border border-white/10 bg-white/[0.04] p-7 transition-colors hover:border-brand/50 hover:bg-white/[0.07] md:p-9"
            >
              <span className="mb-7 grid h-14 w-14 place-items-center rounded-lg bg-brand text-white transition-transform duration-300 group-hover:scale-105">
                {statement.icon}
              </span>
              <h3 className="mb-3 text-xl font-extrabold md:text-2xl">{statement.title}</h3>
              <p className="max-w-xl text-base leading-relaxed text-neutral-300 md:text-lg">
                {statement.text}
              </p>
            </Reveal>
          ))}
        </div>
      </Wrap>
    </section>
  );
}
