import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import ImageBox from "../ui/ImageBox";
import { images } from "../../data/site";

export default function Story() {
  return (
    <section className="py-20 md:py-28">
      <Wrap className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        <Reveal v="left">
          <Eyebrow>Who We Are</Eyebrow>
          <h2 className="mb-4 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Over three decades of delivering excellence.
          </h2>
          <div className="mb-5 text-sm uppercase tracking-[2px] text-neutral-400">Established 1992</div>
          <p className="mb-4 text-lg text-neutral-600">
            Established in 1992, Mondi Nigeria has over three decades of experience delivering
            excellence across the Oil &amp; Gas and Construction sectors in Nigeria.
          </p>
          <p className="text-lg text-neutral-600">
            We are a trusted indigenous company with a proven track record of executing high-value
            projects and supplies for some of Nigeria's most reputable organizations.
          </p>
        </Reveal>

        <Reveal v="right">
          <ImageBox
            src={images.aboutProfile}
            alt="Mondi Nigeria Enterprises"
            className="aspect-square w-full"
          />
        </Reveal>
      </Wrap>
    </section>
  );
}