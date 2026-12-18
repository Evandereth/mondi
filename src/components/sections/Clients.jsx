import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import { clients } from "../../data/site";

export default function Clients() {
  return (
    <section id="clients" className="py-20 text-center">
      <Wrap>
        <Reveal>
          <Eyebrow>Our Clients &amp; Track Record</Eyebrow>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Trusted by leading institutions
          </h2>
        </Reveal>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
          {clients.map((c, i) => (
            <Reveal
              key={c}
              delay={i * 120}
              className="border-b-[3px] border-neutral-200 px-2 py-3 text-2xl font-extrabold tracking-wide text-neutral-400"
            >
              {c}
            </Reveal>
          ))}
          <Reveal delay={clients.length * 120} className="text-lg font-semibold text-neutral-500">
            + other reputable companies
            <br />
            across Nigeria
          </Reveal>
        </div>
      </Wrap>
    </section>
  );
}