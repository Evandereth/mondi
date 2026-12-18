import { Link } from "react-router-dom";
import Wrap from "../ui/Wrap";
import Eyebrow from "../ui/Eyebrow";
import Reveal from "../ui/Reveal";
import ImageBox from "../ui/ImageBox";
import { images } from "../../data/site";

export default function AboutTeaser() {
  return (
    <section className="py-20 md:py-28">
      <Wrap className="grid items-center gap-10 md:grid-cols-2 md:gap-20">
        <Reveal v="left">
          <ImageBox src={images.aboutHome} alt="Mondi project site" className="h-72 md:h-138 rounded-4xl" />
        </Reveal>

        <Reveal v="right">
      
          <h2 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Over Three Decades of Experience. A Legacy of Excellence.
          </h2>
          <p className="mb-4 text-neutral-600">
            <span className="text-brand">Mondi Nigeria Enterprises</span> believes meaningful progress comes from a combination of experience, expertise, and a commitment to excellence. We have been delivering high-quality construction and supply services across Nigeria.
          </p>
          <p className="mb-6 text-neutral-600">
            Our approach is built around understanding our clients' needs, leveraging our extensive industry knowledge, and applying innovative solutions to achieve outstanding results. 
          </p>
          <p className="mb-6 text-neutral-600">
            We are a trusted partner for organizations seeking reliable and efficient project delivery.
          </p>
          <Link to="/about" className="inline-block rounded bg-ink px-7 py-3.5 font-bold text-white transition-colors hover:bg-black">
            Find Out More About Us
          </Link>
        </Reveal>
      </Wrap>
    </section>
  );
}