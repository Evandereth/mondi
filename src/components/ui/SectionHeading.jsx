import Eyebrow from "./Eyebrow";
import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, aside }) {
  return (
    <Reveal className="mb-12 items-end justify-between md:flex">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">{title}</h2>
      </div>
      {aside && <p className="mt-3 max-w-sm text-neutral-500">{aside}</p>}
    </Reveal>
  );
}