import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";

export default function Story() {
  return (
    <section className="bg-white py-20 md:py-28">
      <Wrap className="grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-20">
        <Reveal v="left">
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="max-w-md text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Experience that moves projects forward.
          </h2>
        </Reveal>

        <Reveal v="right" className="border-l-2 border-brand/30 pl-6 md:pl-10">
          <p className="mb-5 text-lg leading-relaxed text-neutral-600">
            Established in 1992, Mondi Nigeria Enterprises has grown through decades of industry experience, evolving alongside the demands of Nigeria's industrial and construction landscape.
          </p>

          <p className="mb-5 text-lg leading-relaxed text-neutral-600">
            Our journey has been shaped by a commitment to delivering quality projects, dependable supplies, and professional services to organizations across various sectors.
          </p>

          <p className="mb-5 text-lg leading-relaxed text-neutral-600">
            Over the years, we have developed a reputation for understanding client requirements, responding to industry demands, and providing practical solutions that contribute to successful project delivery.
          </p>

          <p className="mb-5 text-lg leading-relaxed text-neutral-600">
            Today, we continue to build on that foundation, strengthening our capabilities and pursuing opportunities that create value for our clients and partners.
          </p>

          






        </Reveal>
      </Wrap>
    </section>
  );
}